export const id = 331;
export const ids = [331];
export const modules = {
  42846: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => oI,
      g: () => NL
    });
    const kV = "0.9.4",
      iV = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: kV
      };
    var lV = iV;
    const fV = "$early_access_features",
      KV = "$active_feature_flags",
      yV = "$feature_flag_details",
      IV = "$feature_flag_errors",
      dV = "$feature_flag_evaluated_at",
      XV = "$feature_flag_request_id",
      MV = "$minimal_flag_called_events",
      LV = "$enabled_feature_flags",
      jV = "$stored_group_properties",
      RV = "$stored_person_properties",
      eV = "$flag_call_reported",
      gV = "$flag_call_reported_session_id",
      YV = "$feature_flag_payloads",
      wV = "$override_feature_flags",
      oV = "$override_feature_flag_payloads",
      OV = "visibilitychange",
      tV = "$people_distinct_id",
      qV = "distinct_id",
      AV = "$device_id",
      TV = "$device_model",
      cV = "__alias",
      pV = "__cmpns",
      aV = "$fbc",
      BV = "$fbc_persistence",
      mV = "$fbp",
      DV = "$fbp_persistence",
      CV = "__timers",
      UV = "$autocapture_disabled_server_side",
      JV = "$heatmaps_enabled_server_side",
      EV = "$exception_capture_enabled_server_side",
      uV = "$error_tracking_suppression_rules",
      rV = "$error_tracking_capture_extension_exceptions",
      ZV = "$web_vitals_enabled_server_side",
      WV = "$dead_clicks_enabled_server_side",
      vV = "$product_tours_enabled_server_side",
      SV = "$logs_capture_enabled_server_side",
      PV = "$web_vitals_allowed_metrics",
      HV = "$session_recording_remote_config",
      nV = "$session_recording_enabled_server_side",
      xV = "$replay_sample_rate",
      sV = "$replay_override_sampling",
      NV = "$replay_override_linked_flag",
      zV = "$replay_override_url_trigger",
      bV = "$replay_override_event_trigger",
      hV = "$sesid",
      QV = "$session_is_sampled",
      VG = "$session_past_minimum_duration",
      GG = "$session_recording_url_trigger_activated_session",
      FG = "$session_recording_event_trigger_activated_session",
      kG = "$debug_first_full_snapshot_timestamp",
      iG = "$sess_rec_flush_size",
      lG = "$groups",
      fG = "$surveys",
      KG = "$surveys_loaded_at",
      yG = "$surveys_activated",
      IG = "$surveys_activated_session",
      dG = "$surveys_activated_timestamps",
      XG = "ph_product_tours",
      MG = "$product_tours_activated",
      LG = "$product_tours_activated_session",
      jG = "$conversations_widget_session_id",
      RG = "$conversations_ticket_id",
      eG = "$conversations_widget_state",
      gG = "$conversations_user_traits",
      YG = "$user_state",
      wG = "$client_session_props",
      oG = "$capture_rate_limit",
      OG = "$initial_campaign_params",
      tG = "$initial_referrer_info",
      qG = "$initial_person_info",
      AG = "$epp",
      TG = "$posthog_cookieless",
      cG = "$cookieless_mode",
      pG = "$sdk_debug_extensions_init_method",
      aG = "$sdk_debug_extensions_init_time_ms",
      BG = "$sdk_debug_recording_script_not_loaded",
      mG = "$sdk_debug_replay_stale_config",
      DG = "$sdk_debug_replay_event_trigger_status",
      CG = "$sdk_debug_replay_linked_flag_trigger_status",
      UG = "$sdk_debug_replay_matched_recording_trigger_groups",
      JG = "$sdk_debug_replay_pending_trigger_conditions",
      EG = "$sdk_debug_replay_remote_trigger_matching_config",
      uG = "$sdk_debug_replay_trigger_groups_count",
      rG = "$sdk_debug_replay_url_trigger_status",
      ZG = "$session_recording_start_reason",
      WG = "PostHog loadExternalDependency extension not found.",
      vG = "anonymous",
      SG = "identified",
      PG = "identified_only",
      HG = "beforeunload",
      nG = "$pageview",
      xG = "$pageleave",
      sG = "$identify",
      NG = "$groupidentify",
      zG = "u" > typeof window ? window : void 0,
      bG = "u" > typeof globalThis ? globalThis : zG,
      hG = null == bG ? void 0 : bG.navigator,
      QG = null == bG ? void 0 : bG.document,
      VF = null == bG ? void 0 : bG.location,
      GF = null == bG ? void 0 : bG.fetch,
      FF = (null == bG ? void 0 : bG.XMLHttpRequest) && "withCredentials" in new bG.XMLHttpRequest ? bG.XMLHttpRequest : void 0,
      kF = null == bG ? void 0 : bG.AbortController,
      iF = null == bG ? void 0 : bG.CompressionStream,
      lF = null == hG ? void 0 : hG.userAgent,
      fF = "undefined" != typeof globalThis ? globalThis : zG;
    fF && "undefined" == typeof self && (fF.self = fF), fF && "undefined" == typeof File && (fF.File = function() {});
    const KF = null != zG ? zG : {};
    var yF = function(VV) {
        return VV.AnonymousId = "anonymous_id", VV.DistinctId = "distinct_id", VV.Props = "props", VV.EnablePersonProcessing = "enable_person_processing", VV.PersonMode = "person_mode", VV.FeatureFlagDetails = "feature_flag_details", VV.FeatureFlags = "feature_flags", VV.FeatureFlagPayloads = "feature_flag_payloads", VV.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", VV.BootstrapFeatureFlags = "bootstrap_feature_flags", VV.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", VV.OverrideFeatureFlags = "override_feature_flags", VV.Queue = "queue", VV.AiQueue = "ai_queue", VV.AiCaptureQueue = "ai_capture_queue", VV.LogsQueue = "logs_queue", VV.OptedOut = "opted_out", VV.SessionId = "session_id", VV.SessionStartTimestamp = "session_start_timestamp", VV.SessionLastTimestamp = "session_timestamp", VV.PersonProperties = "person_properties", VV.GroupProperties = "group_properties", VV.InstalledAppBuild = "installed_app_build", VV.InstalledAppVersion = "installed_app_version", VV.SessionReplay = "session_replay", VV.PushRegistered = "push_registered", VV.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", VV.SurveyLastSeenDate = "survey_last_seen_date", VV.SurveysInProgress = "surveys_in_progress", VV.SurveysSeen = "surveys_seen", VV.Surveys = "surveys", VV.RemoteConfig = "remote_config", VV.FlagsEndpointWasHit = "flags_endpoint_was_hit", VV.DeviceId = "device_id", VV
      }({}),
      IF = function(VV) {
        return VV.GZipJS = "gzip-js", VV.Base64 = "base64", VV
      }({});
    const dF = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      XF = ["token"];

    function MF(VV, GV) {
      return -1 !== VV.indexOf(GV)
    }
    const LF = function(VV) {
        return VV.trim()
      },
      jF = function(VV) {
        return VV.replace(/^\$/, "")
      };

    function RF(VV) {
      var GV;
      const FV = [];
      return null !== (GV = JSON.stringify(VV, (function(VV, GV) {
        if ("bigint" == typeof GV) return GV.toString();
        if ("function" != typeof GV && "symbol" != typeof GV) {
          if (GV instanceof Error) return {
            name: GV.name,
            message: GV.message,
            stack: GV.stack
          };
          if (GV && "object" == typeof GV) {
            for (; FV.length > 0 && FV[FV.length - 1] !== this;) FV.pop();
            if (FV.includes(GV)) return "[Circular]";
            FV.push(GV)
          }
          return GV
        }
      }))) && void 0 !== GV ? GV : "null"
    }
    const eF = Object.prototype,
      gF = eF.hasOwnProperty,
      YF = eF.toString,
      wF = Array.isArray || function(VV) {
        return "[object Array]" === YF.call(VV)
      },
      oF = VV => "function" == typeof VV,
      OF = VV => VV === Object(VV) && !wF(VV),
      tF = VV => {
        if (OF(VV)) {
          for (const GV in VV)
            if (gF.call(VV, GV)) return !1;
          return !0
        }
        return !1
      },
      qF = VV => void 0 === VV,
      AF = VV => "[object String]" == YF.call(VV),
      TF = VV => AF(VV) && 0 === VV.trim().length,
      cF = VV => null === VV,
      pF = VV => qF(VV) || cF(VV),
      aF = VV => "[object Number]" == YF.call(VV) && VV == VV,
      BF = VV => aF(VV) && VV > 0,
      mF = VV => "[object Boolean]" === YF.call(VV),
      DF = VV => MF(dF, VV),
      CF = VV => MF(XF, VV);

    function UF(VV) {
      return null === VV || "object" != typeof VV
    }

    function JF(VV, GV) {
      return {}.toString.call(VV) === `[object ${GV}]`
    }

    function EF(VV) {
      switch ({}.toString.call(VV)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return rF(VV, Error)
      }
    }

    function uF(VV) {
      return "u" > typeof Event && rF(VV, Event)
    }

    function rF(VV, GV) {
      try {
        return VV instanceof GV
      } catch (VV) {
        return !1
      }
    }
    const ZF = [!0, "true", 1, "1", "yes"],
      WF = VV => MF(ZF, VV),
      vF = [!1, "false", 0, "0", "no"];

    function SF(VV, GV, FV, kV, iV, lV, fV) {
      try {
        var KV = VV[lV](fV),
          yV = KV.value
      } catch (VV) {
        return void FV(VV)
      }
      KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
    }

    function PF(VV) {
      return function() {
        var GV = this,
          FV = arguments;
        return new Promise((function(kV, iV) {
          var lV = VV.apply(GV, FV);

          function fV(VV) {
            SF(lV, kV, iV, fV, KV, "next", VV)
          }

          function KV(VV) {
            SF(lV, kV, iV, fV, KV, "throw", VV)
          }
          fV(void 0)
        }))
      }
    }
    const HF = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      nF = new Map,
      xF = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!VV) return !1;
        const FV = function(VV, GV) {
            let FV = "";
            for (let kV = 0; GV.length > kV; kV++) {
              const VV = GV[kV];
              FV += VV.length + ":" + VV
            }
            return VV.length + ":" + VV + "|" + GV.length + ":" + FV
          }(VV, GV),
          kV = nF.get(FV);
        if (void 0 !== kV) return kV;
        const iV = VV.toLowerCase(),
          lV = HF.concat(GV).some((VV => -1 !== iV.indexOf(VV.toLowerCase())));
        return 256 > nF.size || nF.clear(), nF.set(FV, lV), lV
      };

    function sF(VV, GV, FV, kV, iV) {
      return GV > FV && (kV.warn("min cannot be greater than max."), GV = FV), aF(VV) ? VV > FV ? (kV.warn(" cannot be  greater than max: " + FV + ". Using max value instead."), FV) : GV > VV ? (kV.warn(" cannot be less than min: " + GV + ". Using min value instead."), GV) : VV : (kV.warn(" must be a number. using max or fallback. max: " + FV + ", fallback: " + iV), sF(null != iV ? iV : FV, GV, FV, kV))
    }
    var NF = class {
      constructor(VV) {
        this._buckets = {}, this._onBucketRateLimited = VV._onBucketRateLimited, this._bucketSize = sF(VV.bucketSize, 0, 100, VV._logger), this._refillRate = sF(VV.refillRate, 0, this._bucketSize, VV._logger), this._refillInterval = sF(VV.refillInterval, 0, 864e5, VV._logger)
      }
      _applyRefill(VV, GV) {
        const FV = Math.floor((GV - VV.lastAccess) / this._refillInterval);
        FV > 0 && (VV.tokens = Math.min(VV.tokens + FV * this._refillRate, this._bucketSize), VV.lastAccess = VV.lastAccess + FV * this._refillInterval)
      }
      consumeRateLimit(VV) {
        var GV;
        const FV = Date.now(),
          kV = String(VV);
        let iV = this._buckets[kV];
        return iV ? this._applyRefill(iV, FV) : (iV = {
          tokens: this._bucketSize,
          lastAccess: FV
        }, this._buckets[kV] = iV), 0 === iV.tokens || (iV.tokens--, 0 === iV.tokens && (null === (GV = this._onBucketRateLimited) || void 0 === GV || GV.call(this, VV)), 0 === iV.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const zF = "Mobile",
      bF = "Android",
      hF = "Tablet",
      QF = "Android Tablet",
      Vk = "iPad",
      Gk = "Apple Watch",
      Fk = "Safari",
      kk = "BlackBerry",
      ik = "Samsung Internet",
      lk = "Chrome",
      fk = "Chrome iOS",
      Kk = "Internet Explorer",
      yk = "Internet Explorer Mobile",
      Ik = "Opera",
      dk = "Microsoft Edge",
      Xk = "Firefox",
      Mk = "Firefox iOS",
      Lk = "Nintendo",
      jk = "PlayStation",
      Rk = "Xbox",
      ek = "Android Mobile",
      gk = "Mobile Safari",
      Yk = "Windows",
      wk = "Windows Phone",
      Ok = "Nokia",
      tk = "Ouya",
      qk = "Generic " + zF.toLowerCase(),
      Ak = "Generic " + hF.toLowerCase(),
      Tk = "Konqueror",
      ck = "Oculus Browser",
      pk = "Vivaldi",
      ak = "Yandex",
      Bk = "Whale",
      mk = "DuckDuckGo",
      Dk = "Pale Moon",
      Ck = "Waterfox",
      Uk = "Brave",
      Jk = "Claude",
      Ek = "Codex",
      uk = "ChatGPT",
      rk = "Google Search App",
      Zk = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Wk = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      vk = new RegExp(Rk, "i"),
      Sk = new RegExp("PlayStation \\w+", "i"),
      Pk = new RegExp("Nintendo \\w+", "i"),
      Hk = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      nk = {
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
      xk = function(VV, GV, FV, kV) {
        GV = GV || "";
        const iV = function(VV) {
          return (null == VV ? void 0 : VV.brave) ? Uk : null
        }(FV);
        return iV || ((null == kV ? void 0 : kV.detectGoogleSearchApp) && MF(VV, "GSA/") ? rk : MF(VV, " OPR/") && MF(VV, "Mini") ? "Opera Mini" : MF(VV, " OPR/") ? Ik : Hk.test(VV) ? kk : MF(VV, "IEMobile") || MF(VV, "WPDesktop") ? yk : MF(VV, "OculusBrowser") ? ck : MF(VV, "SamsungBrowser") ? ik : MF(VV, "Edge") || MF(VV, "Edg/") ? dk : MF(VV, "Vivaldi/") ? pk : MF(VV, "YaBrowser/") ? ak : MF(VV, "Whale/") ? Bk : MF(VV, "DuckDuckGo/") || MF(VV, "Ddg/") ? mk : MF(VV, "Claude/") ? Jk : MF(VV, "Codex/") ? Ek : MF(VV, "ChatGPT/") ? uk : MF(VV, "FBIOS") ? "Facebook Mobile" : MF(VV, "UCWEB") || MF(VV, "UCBrowser") ? "UC Browser" : MF(VV, "CriOS") ? fk : MF(VV, "CrMo") || MF(VV, lk) ? lk : MF(VV, bF) && MF(VV, Fk) ? ek : MF(VV, "FxiOS") ? Mk : MF(VV.toLowerCase(), Tk.toLowerCase()) ? Tk : MF(VV, "Brave/") ? Uk : ((VV, GV) => GV && MF(GV, "Apple") || function(VV) {
          return MF(VV, Fk) && !MF(VV, lk) && !MF(VV, bF)
        }(VV))(VV, GV) ? MF(VV, zF) ? gk : Fk : MF(VV, "PaleMoon/") ? Dk : MF(VV, "Waterfox/") ? Ck : MF(VV, Xk) ? Xk : MF(VV, "MSIE") || MF(VV, "Trident/") ? Kk : MF(VV, "Gecko") ? Xk : "")
      },
      sk = {
        [yk]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [dk]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [lk]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [fk]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Fk]: [Zk],
        [gk]: [Zk],
        [Ik]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Xk]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Mk]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Tk]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [kk]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Zk],
        [ek]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [ik]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [ck]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [pk]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [ak]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Bk]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Uk]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Jk]: [Wk],
        [Ek]: [Wk],
        [uk]: [Wk],
        [mk]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Dk]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Ck]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [rk]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Kk]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Nk = function(VV, GV, FV, kV) {
        const iV = xk(VV, GV, FV, kV),
          lV = sk[iV];
        if (qF(lV)) return null;
        for (let fV = 0; lV.length > fV; fV++) {
          const GV = VV.match(lV[fV]);
          if (GV) return parseFloat(GV[GV.length - 2])
        }
        return null
      },
      zk = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), VV => [Rk, VV && VV[1] || ""]],
        [new RegExp(Lk, "i"), [Lk, ""]],
        [new RegExp(jk, "i"), [jk, ""]],
        [Hk, [kk, ""]],
        [new RegExp(Yk, "i"), (VV, GV) => {
          if (/Phone/.test(GV) || /WPDesktop/.test(GV)) return [wk, ""];
          if (new RegExp(zF).test(GV) && !/IEMobile\b/.test(GV)) return ["Windows Mobile", ""];
          const FV = /Windows NT ([0-9.]+)/i.exec(GV);
          if (FV && FV[1]) {
            let VV = nk[FV[1]] || "";
            return /arm/i.test(GV) && (VV = "RT"), [Yk, VV]
          }
          return [Yk, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, VV => VV && VV[3] ? ["iOS", [VV[3], VV[4], VV[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, VV => {
          let GV = "";
          return VV && VV.length >= 3 && (GV = qF(VV[2]) ? VV[3] : VV[2]), ["watchOS", GV]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), VV => VV && VV[2] ? [bF, [VV[2], VV[3], VV[4] || "0"].join(".")] : [bF, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, VV => {
          const GV = ["Mac OS X", ""];
          return VV && VV[1] && (GV[1] = [VV[1], VV[2], VV[3] || "0"].join(".")), GV
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      bk = function(VV) {
        for (let GV = 0; zk.length > GV; GV++) {
          const [FV, kV] = zk[GV], iV = FV.exec(VV), lV = iV && (oF(kV) ? kV(iV, VV) : kV);
          if (lV) return lV
        }
        return ["", ""]
      },
      hk = function(VV) {
        return Pk.test(VV) ? Lk : Sk.test(VV) ? jk : vk.test(VV) ? Rk : new RegExp(tk, "i").test(VV) ? tk : new RegExp("(Windows Phone|WPDesktop)", "i").test(VV) ? wk : /iPad/.test(VV) ? Vk : /iPod/.test(VV) ? "iPod Touch" : /iPhone/.test(VV) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(VV) ? Gk : Hk.test(VV) ? kk : /(kobo)\s(ereader|touch)/i.test(VV) ? "Kobo" : new RegExp(Ok, "i").test(VV) ? Ok : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(VV) || /(kf[a-z]+)( bui|\)).+silk\//i.test(VV) ? "Kindle Fire" : /(Android|ZTE)/i.test(VV) ? new RegExp(zF).test(VV) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(VV) || /pixel[\daxl ]{1,6}/i.test(VV) && !/pixel c/i.test(VV) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(VV) || /lmy47v/i.test(VV) && !/QTAQZ3/i.test(VV) ? bF : QF : new RegExp("(pda|Mobile)", "i").test(VV) ? qk : new RegExp(hF, "i").test(VV) && !new RegExp("Tablet pc", "i").test(VV) ? Ak : ""
      },
      Qk = function(VV, GV) {
        var FV;
        const kV = hk(VV);
        return kV === Vk || kV === QF || "Kobo" === kV || "Kindle Fire" === kV || kV === Ak ? hF : kV === Lk || kV === Rk || kV === jk || kV === tk ? "Console" : kV === Gk ? "Wearable" : kV ? zF : "Android" === (null == GV ? void 0 : GV.userAgentDataPlatform) && (null !== (FV = null == GV ? void 0 : GV.maxTouchPoints) && void 0 !== FV ? FV : 0) > 0 ? 600 > Math.min(null !== (iV = null == GV ? void 0 : GV.screenWidth) && void 0 !== iV ? iV : 0, null !== (lV = null == GV ? void 0 : GV.screenHeight) && void 0 !== lV ? lV : 0) / (null !== (fV = null == GV ? void 0 : GV.devicePixelRatio) && void 0 !== fV ? fV : 1) ? zF : hF : "Desktop";
        var iV, lV, fV
      },
      Vi = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Gi = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Vi],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Vi],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Vi],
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
      Fi = "[Truncated]",
      ki = "[Unserializable]";

    function ii(VV) {
      let GV = "";
      for (let FV = 0; VV.length > FV; FV++) {
        const kV = VV.charCodeAt(FV);
        if (55296 > kV || kV > 56319) GV += 56320 > kV || kV > 57343 ? VV[FV] : "\ufffd";
        else {
          const kV = VV.charCodeAt(FV + 1);
          56320 > kV || kV > 57343 ? GV += "\ufffd" : (GV += VV[FV] + VV[FV + 1], FV++)
        }
      }
      return GV
    }

    function li(VV, GV) {
      if (!GV) return VV;
      let FV = [];
      try {
        FV = Object.keys(GV)
      } catch (VV) {
        FV = []
      }
      for (const kV of FV) {
        let FV;
        try {
          FV = GV[kV]
        } catch (VV) {
          FV = ki
        }
        Object.defineProperty(VV, kV, {
          value: FV,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return VV
    }
    Date, Date;
    const fi = 3e5;
    var Ki = class {
      record(VV) {
        if ("too-large" === VV.kind) return;
        if ("retry-later" !== VV.kind) return void this.reset();
        if (!VV.retryAfterMs) return;
        const GV = this.isOpen(),
          FV = Date.now(),
          kV = Math.min(VV.retryAfterMs, fi);
        if (!GV) return this._installedAt = FV, void(this._until = FV + kV);
        this._until = Math.max(this._until, Math.min(FV + kV, this._installedAt + fi))
      }
      remainingMs() {
        const VV = Date.now();
        if (this._installedAt - 5e3 > VV) return this.reset(), 0;
        const GV = Math.min(fi, Math.max(0, this._until - VV));
        return 0 === GV && this.reset(), GV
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
    const yi = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Ii(VV, GV) {
      return "string" == typeof(FV = VV) && yi.test(FV) ? VV : GV();
      var FV
    }

    function di(VV, GV) {
      const FV = new Error(GV);
      try {
        Object.defineProperty(FV, "name", {
          value: VV,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (VV) {}
      return FV
    }

    function Xi(VV) {
      return VV ? VV.split("#")[0] : VV
    }

    function Mi(VV) {
      try {
        return VV()
      } catch (VV) {
        return
      }
    }

    function Li(VV, GV) {
      const FV = setTimeout(VV, GV);
      return null != FV && FV.unref && (null == FV || FV.unref()), FV
    }

    function ji(VV, GV, FV) {
      return Ri.apply(this, arguments)
    }

    function Ri() {
      return (Ri = PF((function*(VV, GV, FV) {
        let kV;
        try {
          return yield Promise.race([VV, new Promise(((VV, iV) => {
            kV = Li((() => {
              try {
                null == FV || FV(), VV()
              } catch (VV) {
                iV(VV)
              }
            }), GV)
          }))])
        } finally {
          clearTimeout(kV)
        }
      }))).apply(this, arguments)
    }

    function ei(VV) {
      return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, ei(VV)
    }

    function gi(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV) {
          if ("object" != ei(VV) || !VV) return VV;
          var GV = VV[Symbol.toPrimitive];
          if (void 0 !== GV) {
            var FV = GV.call(VV, "string");
            if ("object" != ei(FV)) return FV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(VV)
        }(VV);
        return "symbol" == ei(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function Yi(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function wi(VV) {
      for (var GV = 1; arguments.length > GV; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? Yi(Object(FV), !0).forEach((function(GV) {
          gi(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : Yi(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }
    let oi, Oi, ti, qi;

    function Ai(VV) {
      var GV;
      const FV = globalThis._posthogChunkIds,
        kV = globalThis._debugIds;
      if (!FV && !kV) return;
      const iV = FV ? Object.keys(FV) : [],
        lV = kV ? Object.keys(kV) : [];
      if (qi && Ti(FV, iV, Oi) && Ti(kV, lV, ti)) return qi;
      Oi = FV ? wi({}, FV) : void 0, ti = kV ? wi({}, kV) : void 0, qi = {}, null !== (GV = oi) && void 0 !== GV || (oi = {});
      const fV = (GV, FV) => {
        for (const iV of GV) {
          const GV = FV[iV];
          if (!GV) continue;
          const lV = null == oi ? void 0 : oi[iV];
          if (lV) {
            qi[lV] = GV;
            continue
          }
          const fV = VV(iV);
          for (let VV = fV.length - 1; VV >= 0; VV--) {
            var kV;
            const FV = null === (kV = fV[VV]) || void 0 === kV ? void 0 : kV.filename;
            if (FV) {
              qi[FV] = GV, oi[iV] = FV;
              break
            }
          }
        }
      };
      return kV && fV(lV, kV), FV && fV(iV, FV), qi
    }

    function Ti(VV, GV, FV) {
      return VV && FV ? GV.length === Object.keys(FV).length && GV.every((GV => VV[GV] === FV[GV])) : VV === FV
    }
    var ci = class {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = VV, this.stackParser = GV, this.modifiers = FV
      }
      buildFromUnknown(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = GV && GV.mechanism || {
            handled: !0,
            type: "generic"
          },
          kV = this.buildCoercingContext(FV, GV, 0).apply(VV),
          iV = this.buildParsingContext(GV),
          lV = this.parseStacktrace(kV, iV);
        return {
          $exception_list: this.convertToExceptionList(lV, FV),
          $exception_level: "error"
        }
      }
      modifyFrames(VV) {
        var GV = this;
        return PF((function*() {
          for (const FV of VV) FV.stacktrace && FV.stacktrace.frames && wF(FV.stacktrace.frames) && (FV.stacktrace.frames = yield GV.applyModifiers(FV.stacktrace.frames));
          return VV
        }))()
      }
      coerceFallback(VV) {
        var GV;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (GV = VV.syntheticException) || void 0 === GV ? void 0 : GV.stack,
          synthetic: !0
        }
      }
      parseStacktrace(VV, GV) {
        var FV;
        let kV, iV;
        if (null != VV.cause && (kV = this.parseStacktrace(VV.cause, GV)), "" != VV.stack && null != VV.stack) try {
          iV = this.applyChunkIds(this.stackParser(VV.stack, VV.synthetic ? GV.skipFirstLines : 0), GV.chunkIdMap)
        } catch (VV) {}
        return wi(wi({}, VV), {}, {
          cause: kV,
          stack: iV,
          errors: null === (FV = VV.errors) || void 0 === FV ? void 0 : FV.map((VV => this.parseStacktrace(VV, GV)))
        })
      }
      applyChunkIds(VV, GV) {
        return VV.map((VV => (VV.filename && GV && (VV.chunk_id = GV[VV.filename]), VV)))
      }
      applyCoercers(VV, GV) {
        for (const FV of this.coercers)
          if (FV.match(VV)) return FV.coerce(VV, GV);
        return this.coerceFallback(GV)
      }
      applyModifiers(VV) {
        var GV = this;
        return PF((function*() {
          let FV = VV;
          for (const VV of GV.modifiers) FV = yield VV(FV);
          return FV
        }))()
      }
      convertToExceptionList(VV, GV) {
        const FV = [],
          kV = (VV, iV, lV) => {
            var fV;
            const KV = FV.length,
              yV = void 0 === iV ? wi(wi({
                type: "string" == typeof GV.type && GV.type.length > 0 ? GV.type : "generic"
              }, "boolean" == typeof GV.handled ? {
                handled: GV.handled
              } : void 0 === GV.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof GV.synthetic ? GV.synthetic : VV.synthetic,
                exception_id: KV
              }) : {
                type: "chained",
                source: lV,
                synthetic: VV.synthetic,
                exception_id: KV,
                parent_id: iV
              },
              IV = {
                type: VV.type,
                value: VV.value,
                mechanism: yV
              };
            VV.stack && (IV.stacktrace = {
              type: "raw",
              frames: VV.stack
            }), FV.push(IV), VV.cause && kV(VV.cause, KV, "cause");
            for (const GV of null !== (fV = VV.errors) && void 0 !== fV ? fV : []) kV(GV, KV, "member")
          };
        return kV(VV), FV
      }
      buildParsingContext(VV) {
        var GV;
        return {
          chunkIdMap: Ai(this.stackParser),
          skipFirstLines: null !== (GV = VV.skipFirstLines) && void 0 !== GV ? GV : 1
        }
      }
      getAggregateErrors(VV) {
        try {
          if (EF(VV)) {
            let FV = Object.getPrototypeOf(VV);
            for (let kV = 0; FV && 100 > kV; kV++) {
              var GV;
              const kV = null === (GV = Object.getOwnPropertyDescriptor(FV, "constructor")) || void 0 === GV ? void 0 : GV.value;
              if ("function" == typeof kV && "AggregateError" === kV.name) {
                const GV = VV.errors;
                return wF(GV) ? GV : void 0
              }
              FV = Object.getPrototypeOf(FV)
            }
          }
        } catch (VV) {}
      }
      buildCoercingContext(VV, GV) {
        var FV = this;
        let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          iV = 0,
          lV = 0,
          fV = !1;
        const KV = new Set,
          yV = [],
          IV = {},
          dV = function(VV, GV) {
            let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const dV = XV(GV, kV),
              MV = dV.apply;
            if (dV.apply = GV => {
                yV.push(VV);
                try {
                  return MV(GV)
                } finally {
                  yV.pop()
                }
              }, kV > 4 || kV > 0 && -1 !== yV.indexOf(VV)) return FV.coerceFallback(dV);
            const LV = "object" == typeof VV && null !== VV || "function" == typeof VV;
            if (0 === kV && iV >= 50 || LV && KV.has(VV)) return;
            LV && KV.add(VV), 0 === kV && iV++;
            const jV = FV.getAggregateErrors(VV);
            let RV, eV;
            fV || (fV = !!jV);
            try {
              if (RV = FV.applyCoercers(VV, dV), !RV) throw IV
            } catch (VV) {
              if (VV === IV) return void(0 === kV && iV--);
              if (!fV) throw VV;
              RV = FV.coerceFallback(dV)
            }
            if (!jV || iV >= 50) return RV;
            try {
              eV = jV.length
            } catch (VV) {
              return RV
            }
            if (!Number.isInteger(eV) || 0 > eV || eV > 4294967295) return RV;
            const gV = [];
            for (let fV = 0; 50 > iV && 1e3 > lV && eV > fV; fV++) {
              let kV;
              lV++;
              try {
                kV = dV.next(jV[fV])
              } catch (VV) {
                iV++, kV = FV.coerceFallback(XV(GV + 1))
              }
              kV && gV.push(kV)
            }
            return wi(wi({}, RV), {}, {
              errors: gV
            })
          },
          XV = function(FV) {
            let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return wi(wi({}, GV), {}, {
              syntheticException: 0 == FV ? GV.syntheticException : void 0,
              mechanism: 0 == FV ? VV : {},
              apply(VV) {
                const GV = dV(VV, FV, kV + 1);
                if (!GV) throw IV;
                return GV
              },
              next: VV => dV(VV, FV + 1)
            })
          },
          MV = XV(kV);
        return wi(wi({}, MV), {}, {
          apply: VV => {
            var GV;
            return null !== (GV = dV(VV, kV)) && void 0 !== GV ? GV : this.coerceFallback(MV)
          }
        })
      }
    };
    const ai = /^([a-z][a-z0-9.+-]+):/i,
      Bi = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function mi(VV) {
      if (!VV || "<anonymous>" === VV) return !1;
      const GV = ai.exec(VV);
      return !GV || Bi.includes(GV[1].toLowerCase())
    }

    function Di(VV, GV, FV, kV, iV) {
      const lV = {
        platform: VV,
        filename: GV,
        function: "<anonymous>" === FV ? "?" : FV,
        in_app: mi(GV)
      };
      return qF(kV) || (lV.lineno = kV), qF(iV) || (lV.colno = iV), lV
    }
    const Ci = (VV, GV) => {
        const FV = -1 !== VV.indexOf("safari-extension"),
          kV = -1 !== VV.indexOf("safari-web-extension");
        return FV || kV ? [-1 !== VV.indexOf("@") ? VV.split("@")[0] : "?", FV ? `safari-extension:${GV}` : `safari-web-extension:${GV}`] : [VV, GV]
      },
      Ui = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Ji = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ei = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      ui = (VV, GV) => {
        const FV = Ui.exec(VV);
        if (FV) {
          const [, VV, kV, iV] = FV;
          return Di(GV, VV, "?", +kV, +iV)
        }
        const kV = Ji.exec(VV);
        if (kV) {
          if (kV[2] && 0 === kV[2].indexOf("eval")) {
            const VV = Ei.exec(kV[2]);
            VV && (kV[2] = VV[1], kV[3] = VV[2], kV[4] = VV[3])
          }
          const [VV, FV] = Ci(kV[1] || "?", kV[2]);
          return Di(GV, FV, VV, kV[3] ? +kV[3] : void 0, kV[4] ? +kV[4] : void 0)
        }
      },
      ri = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Zi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Wi = (VV, GV) => {
        const FV = ri.exec(VV);
        if (FV) {
          if (FV[3] && FV[3].indexOf(" > eval") > -1) {
            const VV = Zi.exec(FV[3]);
            VV && (FV[1] = FV[1] || "eval", FV[3] = VV[1], FV[4] = VV[2], FV[5] = "")
          }
          let VV = FV[3],
            kV = FV[1] || "?";
          return [kV, VV] = Ci(kV, VV), Di(GV, VV, kV, FV[4] ? +FV[4] : void 0, FV[5] ? +FV[5] : void 0)
        }
      },
      vi = /\(error: (.*)\)/;

    function Si(VV, GV) {
      return VV.filename === GV.filename && VV.function === GV.function && VV.module === GV.module && VV.lineno === GV.lineno && VV.colno === GV.colno
    }

    function Pi(VV) {
      for (let GV = 1; 10 >= GV; GV++) {
        const FV = VV.length - 2 * GV;
        if (0 > FV) break;
        let kV = !0;
        for (let iV = 0; GV > iV; iV++)
          if (!Si(VV[FV + iV], VV[FV + GV + iV])) {
            kV = !1;
            break
          } if (kV) {
          for (let kV = 0; GV > kV; kV++) VV[FV + kV] = VV[FV + GV + kV];
          return VV.length = FV + GV, {
            start: FV,
            length: GV
          }
        }
      }
    }

    function Hi(VV, GV) {
      const FV = GV.start + GV.length,
        kV = xi(VV, GV);
      kV && VV.splice(FV + kV === VV.length ? FV : GV.start, kV)
    }

    function ni(VV, GV) {
      let FV = GV.start;
      for (; FV > 0 && Si(VV[FV - 1], VV[FV - 1 + GV.length]);) FV--;
      return GV.start - FV
    }

    function xi(VV, GV) {
      const FV = GV.start + GV.length;
      let kV = FV;
      for (; VV.length > kV && Si(VV[kV], VV[kV - GV.length]);) kV++;
      return kV - FV
    }

    function si(VV, GV) {
      const FV = GV[0];
      let kV = VV.length - (FV ? ni(VV, FV) : 0);
      for (const iV of GV) kV -= xi(VV, iV);
      return kV
    }

    function Ni(VV, GV, FV) {
      for (let kV = 0; VV.length > kV; kV++) {
        const iV = VV[(GV + kV) % VV.length],
          lV = VV[(FV + kV) % VV.length];
        if (iV !== lV) return lV > iV
      }
      return !1
    }
    var zi = class {
        match(VV) {
          return this.isDOMException(VV) || this.isDOMError(VV)
        }
        coerce(VV, GV) {
          const FV = AF(VV.stack);
          return {
            type: this.getType(VV),
            value: this.getValue(VV),
            stack: FV ? VV.stack : void 0,
            cause: VV.cause ? GV.next(VV.cause) : void 0,
            synthetic: !1
          }
        }
        getType(VV) {
          return this.isDOMError(VV) ? "DOMError" : "DOMException"
        }
        getValue(VV) {
          const GV = VV.name || (this.isDOMError(VV) ? "DOMError" : "DOMException");
          return VV.message ? `${GV}: ${VV.message}` : GV
        }
        isDOMException(VV) {
          return JF(VV, "DOMException")
        }
        isDOMError(VV) {
          return JF(VV, "DOMError")
        }
      },
      bi = class {
        match(VV) {
          return EF(VV)
        }
        coerce(VV, GV) {
          var FV;
          const kV = this.getStack(VV),
            iV = void 0 === kV ? null === (FV = GV.syntheticException) || void 0 === FV ? void 0 : FV.stack : void 0,
            lV = !!iV;
          return {
            type: this.getType(VV),
            value: this.getMessage(VV, GV),
            stack: null != kV ? kV : iV,
            cause: VV.cause ? GV.next(VV.cause) : void 0,
            synthetic: lV
          }
        }
        getType(VV) {
          return VV.name || VV.constructor.name
        }
        getMessage(VV, GV) {
          const FV = VV.message;
          return String(FV.error && "string" == typeof FV.error.message ? FV.error.message : FV)
        }
        getStack(VV) {
          try {
            const GV = VV.stacktrace;
            if ("string" == typeof GV && GV.length > 0) return GV;
            const FV = VV.stack;
            return "string" == typeof FV && FV.length > 0 ? FV : void 0
          } catch (VV) {
            return
          }
        }
      },
      Qi = class {
        match(VV) {
          return !!JF(VV, "ErrorEvent") && (null != VV.error || this._hasUsableMessage(VV))
        }
        coerce(VV, GV) {
          var FV;
          if (null != VV.error) return GV.apply(VV.error);
          const kV = GV.apply(VV.message);
          return wi(wi({}, kV), {}, {
            stack: null !== (FV = this._buildLocationStack(VV)) && void 0 !== FV ? FV : kV.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(VV) {
          return AF(VV.message) && VV.message.length > 0
        }
        _buildLocationStack(VV) {
          var GV, FV;
          const kV = VV,
            iV = null !== (GV = kV.lineno) && void 0 !== GV ? GV : 0,
            lV = null !== (FV = kV.colno) && void 0 !== FV ? FV : 0;
          if (AF(kV.filename) && 0 !== kV.filename.length && 0 !== iV) return `Error\n    at ${kV.filename}:${iV}:${lV}`
        }
      };
    const Vl = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Gl = class {
      match(VV) {
        return "string" == typeof VV
      }
      coerce(VV, GV) {
        var FV;
        const [kV, iV] = this.getInfos(VV);
        return {
          type: null != kV ? kV : "Error",
          value: null != iV ? iV : VV,
          stack: null === (FV = GV.syntheticException) || void 0 === FV ? void 0 : FV.stack,
          synthetic: !0
        }
      }
      getInfos(VV) {
        let GV = "Error",
          FV = VV;
        const kV = VV.match(Vl);
        return kV && (GV = kV[1], FV = kV[2]), [GV, FV]
      }
    };
    const Fl = ["fatal", "error", "warning", "log", "info", "debug"];

    function kl(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const FV = Object.keys(VV);
      if (FV.sort(), !FV.length) return "[object has no keys]";
      for (let kV = FV.length; kV > 0; kV--) {
        const VV = FV.slice(0, kV).join(", ");
        if (GV >= VV.length) return kV === FV.length ? VV : VV.length > GV ? `${VV.slice(0,GV)}...` : VV
      }
      return ""
    }
    var il = class {
        match(VV) {
          return "object" == typeof VV && null !== VV
        }
        coerce(VV, GV) {
          var FV, kV;
          const iV = this.getErrorPropertyFromObject(VV);
          return iV ? GV.apply(iV) : {
            type: this.getType(VV),
            value: this.getValue(VV),
            stack: null !== (FV = this.getStack(VV)) && void 0 !== FV ? FV : null === (kV = GV.syntheticException) || void 0 === kV ? void 0 : kV.stack,
            level: this.isSeverityLevel(VV.level) ? VV.level : "error",
            synthetic: !0
          }
        }
        getType(VV) {
          if (uF(VV)) return VV.constructor.name;
          const GV = "name" in VV ? VV.name : void 0;
          return AF(GV) && !TF(GV) ? GV : "Error"
        }
        getValue(VV) {
          if ("name" in VV && "string" == typeof VV.name) {
            let GV = `'${VV.name}' captured as exception`;
            return "message" in VV && "string" == typeof VV.message && (GV += ` with message: '${VV.message}'`), GV
          }
          if ("message" in VV && "string" == typeof VV.message) return VV.message;
          const GV = this.getObjectClassName(VV);
          return `${GV&&"Object"!==GV?`'${GV}'`:"Object"} captured as exception with keys: ${kl(VV)}`
        }
        isSeverityLevel(VV) {
          return AF(VV) && !TF(VV) && Fl.indexOf(VV) >= 0
        }
        getStack(VV) {
          try {
            return AF(VV.stacktrace) && VV.stacktrace.length > 0 ? VV.stacktrace : AF(VV.stack) && VV.stack.length > 0 ? VV.stack : void 0
          } catch (VV) {
            return
          }
        }
        getErrorPropertyFromObject(VV) {
          for (const GV in VV)
            if ({}.hasOwnProperty.call(VV, GV)) {
              const FV = VV[GV];
              if (EF(FV)) return FV
            }
        }
        getObjectClassName(VV) {
          try {
            const GV = Object.getPrototypeOf(VV);
            return GV ? GV.constructor.name : void 0
          } catch (VV) {
            return
          }
        }
      },
      ll = class {
        match(VV) {
          return uF(VV)
        }
        coerce(VV, GV) {
          var FV;
          const kV = VV.constructor.name;
          return {
            type: kV,
            value: `${kV} captured as exception with keys: ${kl(VV)}`,
            stack: null === (FV = GV.syntheticException) || void 0 === FV ? void 0 : FV.stack,
            synthetic: !0
          }
        }
      },
      fl = class {
        match(VV) {
          return UF(VV)
        }
        coerce(VV, GV) {
          var FV;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(VV)}`,
            stack: null === (FV = GV.syntheticException) || void 0 === FV ? void 0 : FV.stack,
            synthetic: !0
          }
        }
      },
      Kl = class {
        match(VV) {
          return JF(VV, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(VV)
        }
        isCustomEventWrappingRejection(VV) {
          if (!uF(VV)) return !1;
          try {
            const GV = VV.detail;
            return null != GV && "object" == typeof GV && "reason" in GV
          } catch (VV) {
            return !1
          }
        }
        coerce(VV, GV) {
          var FV;
          const kV = this.getUnhandledRejectionReason(VV);
          return UF(kV) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(kV)}`,
            stack: null === (FV = GV.syntheticException) || void 0 === FV ? void 0 : FV.stack,
            synthetic: !0
          } : GV.apply(kV)
        }
        getUnhandledRejectionReason(VV) {
          try {
            if ("reason" in VV) return VV.reason;
            if ("detail" in VV && null != VV.detail && "object" == typeof VV.detail && "reason" in VV.detail) return VV.detail.reason
          } catch (VV) {}
          return VV
        }
      };
    const yl = "$message",
      Il = "$timestamp",
      dl = new Set([yl, Il]),
      Xl = {
        enabled: !0,
        max_bytes: 32768
      };

    function Ml(VV) {
      var GV;
      return VV ? {
        enabled: null !== (GV = VV.enabled) && void 0 !== GV ? GV : Xl.enabled,
        max_bytes: jl(VV.max_bytes, Xl.max_bytes)
      } : wi({}, Xl)
    }
    var Ll = class {
      constructor(VV) {
        this._entries = [], this._totalBytes = 0, this._config = Ml(VV)
      }
      setConfig(VV) {
        this._config = Ml(VV), this._trimToMaxBytes()
      }
      add(VV) {
        const GV = function(VV) {
          let GV;
          try {
            GV = RF(VV)
          } catch (VV) {
            return
          }
          try {
            const VV = JSON.parse(GV);
            if (!OF(VV)) return;
            const FV = VV,
              kV = FV[yl],
              iV = FV[Il];
            if (!AF(kV) || 0 === kV.trim().length) return;
            if (!AF(iV) && !aF(iV)) return;
            return {
              step: FV,
              json: GV
            }
          } catch (VV) {
            return
          }
        }(VV);
        if (!GV) return;
        const FV = function(VV) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(VV).length;
          const GV = encodeURIComponent(VV);
          let FV = 0;
          for (let kV = 0; GV.length > kV; kV++) "%" === GV[kV] ? (FV += 1, kV += 2) : FV += 1;
          return FV
        }(GV.json);
        FV > this._config.max_bytes || (this._entries.push({
          step: GV.step,
          bytes: FV
        }), this._totalBytes += FV, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((VV => VV.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const VV = this._entries.shift();
          VV && (this._totalBytes -= VV.bytes)
        }
      }
    };

    function jl(VV, GV) {
      if (!aF(VV) || 1 / 0 === VV || -1 / 0 === VV) return GV;
      const FV = Math.floor(VV);
      return 0 > FV ? GV : FV
    }
    const Rl = VV => {
      if ("string" != typeof VV) return VV;
      try {
        return JSON.parse(VV)
      } catch (iV) {
        return VV
      }
    };

    function el(VV) {
      return "string" == typeof VV || VV
    }

    function gl(VV) {
      return "string" == typeof VV ? VV : void 0
    }
    const Yl = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      wl = "NativeGzipValidationError",
      ol = VV => VV.length >= 2 && 31 === VV[0] && 139 === VV[1],
      Ol = (VV, GV) => VV === IF.GZipJS || GV === IF.GZipJS || "gzip" === GV,
      tl = VV => !(!VV || "object" != typeof VV) && "NotReadableError" === ("name" in VV ? String(VV.name) : "");
    let ql;
    const Al = VV => {
        throw di(wl, `Native gzip produced invalid output: ${VV}`)
      },
      Tl = (cl = PF((function*(VV, GV) {
        18 > VV.size && Al("too-short");
        const FV = new Uint8Array(yield VV.slice(0, 10).arrayBuffer());
        ol(FV) && 8 === FV[2] || Al("invalid-header");
        const kV = new DataView(yield VV.slice(VV.size - 8).arrayBuffer());
        kV.getUint32(0, !0) !== (VV => {
          const GV = (() => {
            if (ql) return ql;
            ql = [];
            for (let VV = 0; 256 > VV; VV++) {
              let GV = VV;
              for (let VV = 0; 8 > VV; VV++) GV = 1 & GV ? 3988292384 ^ GV >>> 1 : GV >>> 1;
              ql[VV] = GV >>> 0
            }
            return ql
          })();
          let FV = 4294967295;
          for (let kV = 0; VV.length > kV; kV++) FV = GV[255 & (FV ^ VV[kV])] ^ FV >>> 8;
          return (4294967295 ^ FV) >>> 0
        })(GV) && Al("invalid-crc");
        const iV = GV.length >>> 0;
        kV.getUint32(4, !0) !== iV && Al("invalid-size")
      })), function(VV, GV) {
        return cl.apply(this, arguments)
      });
    var cl;

    function pl() {
      return pl = PF((function*(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FV = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const GV = (new TextEncoder).encode(VV),
            FV = new globalThis.CompressionStream("gzip"),
            iV = FV.writable.getWriter(),
            lV = iV.write(GV).then((() => iV.close())).catch((kV = PF((function*(VV) {
              try {
                yield iV.abort(VV)
              } catch (VV) {}
              throw VV
            })), function(VV) {
              return kV.apply(this, arguments)
            })),
            fV = new Response(FV.readable).blob(),
            [KV] = yield Promise.all([fV, lV]);
          return yield Tl(KV, GV), KV
        } catch (VV) {
          if (null == FV ? void 0 : FV.rethrow) throw VV;
          return GV && console.error("Failed to gzip compress data", VV), null
        }
        var kV
      })), pl.apply(this, arguments)
    }

    function al(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if ({}.hasOwnProperty.call(VV, kV)) {
            if (GV.includes(kV)) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; lV.length > kV; kV++) GV.includes(FV = lV[kV]) || {}.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }
    const Bl = "[redacted]",
      ml = /^[A-Za-z0-9+/\n\r]+=*$/,
      Dl = /^[A-Za-z0-9_-]+={0,2}$/,
      Cl = /[-_]/,
      Ul = /^data:[^,\s]*;base64,/i,
      Jl = /^[A-Za-z0-9+/_-]+={0,2}$/,
      El = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      ul = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      rl = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Zl = /[\s<>"]/,
      Wl = new RegExp(rl.source, "i"),
      vl = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Sl = new RegExp(`^${vl.source}`, "i"),
      Pl = new RegExp(vl.source, "gi"),
      Hl = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      nl = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      xl = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      sl = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Nl = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      zl = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      bl = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      hl = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Ql = /\d+/g,
      Vf = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Gf = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Ff(VV) {
      return function(VV) {
        return ul.test(VV)
      }(VV) || Hl.test(VV) || nl.test(VV)
    }

    function kf(VV) {
      return VV.split("&", 129).length > 128
    }

    function lf(VV, GV, FV) {
      return Ff(VV) || GV.includes(";") && function(VV) {
        return VV.split(";").some((VV => Ff(VV.split("=", 1)[0])))
      }(GV) ? Bl : Wl.test(GV) ? FV ? Xf(GV, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Bl : GV
    }

    function ff(VV, GV) {
      const FV = new URLSearchParams;
      let kV = !1,
        iV = !1;
      for (const [lV, fV] of new URLSearchParams(VV)) {
        const VV = Mf(lV),
          KV = Mf(fV);
        kV || (kV = VV !== lV || KV !== fV);
        const yV = lf(VV, KV, GV);
        kV || (kV = yV !== KV), iV = Ff(VV) || yV !== KV, FV.append(VV, yV)
      }
      return {
        changed: kV,
        lastFieldSensitive: iV,
        serialized: FV.toString()
      }
    }

    function Kf(VV, GV) {
      if (!VV.includes("=")) return {
        value: yf(VV, GV),
        lastFieldSensitive: !1
      };
      const FV = ff(VV, GV);
      return {
        value: FV.changed ? FV.serialized : VV,
        lastFieldSensitive: FV.lastFieldSensitive
      }
    }

    function yf(VV, GV) {
      return GV ? Xf(VV, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Wl.test(VV) ? Bl : VV
    }

    function If(VV, GV, FV) {
      return "#" === VV ? !GV.fragment && (GV.fragment = !0) : "?" === VV && (GV.fragment ? "=" !== FV && !GV.fragmentQuery && (GV.fragmentQuery = !0) : !GV.query && (GV.query = !0))
    }

    function df(VV, GV) {
      var FV;
      if (VV.length > 8192 && Sl.test(VV)) return Bl;
      const {
        address: kV,
        suffix: iV
      } = GV.stripPunctuation ? function(VV) {
        let GV = VV.length;
        for (; GV > 0 && ".,;:!?)]}'".includes(VV[GV - 1]);) GV--;
        return {
          address: VV.slice(0, GV),
          suffix: VV.slice(GV)
        }
      }(VV) : {
        address: VV,
        suffix: ""
      };
      let lV;
      try {
        lV = new URL(kV)
      } catch (VV) {
        return Bl + iV
      }
      const fV = lV.search.slice(1),
        KV = "" !== lV.hash,
        yV = function(VV) {
          const GV = VV.slice(1),
            FV = GV.indexOf("?");
          return 0 > FV ? {
            head: GV,
            tail: null
          } : {
            head: GV.slice(0, FV),
            tail: GV.slice(FV + 1)
          }
        }(lV.hash);
      if (kf(fV) || kf(yV.head) || kf(null !== (FV = yV.tail) && void 0 !== FV ? FV : "")) return Bl + iV;
      let IV = !1;
      (lV.username || lV.password) && (lV.username = Bl, lV.password = "", IV = !0);
      const dV = ff(fV, GV.allowNestedUrls);
      dV.changed && (lV.search = dV.serialized, IV = !0);
      const XV = Kf(yV.head, GV.allowNestedUrls),
        MV = null === yV.tail ? null : (LV = yV.tail, XV.lastFieldSensitive ? {
          value: "" === LV ? "" : Bl,
          lastFieldSensitive: !0
        } : Kf(LV, GV.allowNestedUrls));
      var LV;
      const jV = null === MV ? XV.value : `${XV.value}?${MV.value}`;
      jV !== lV.hash.slice(1) && (lV.hash = jV, IV = !0);
      const RV = KV ? null != MV ? MV : XV : dV;
      return (IV ? Mf(lV.toString()) : kV) + (RV.lastFieldSensitive ? "" : iV)
    }

    function Xf(VV, GV) {
      return VV.replace(rl, (FV => function(VV, GV) {
        const FV = function(VV) {
          if (!VV.includes("://")) return [];
          const GV = [...VV.matchAll(Pl)].map((VV => VV.index)),
            FV = [],
            kV = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let iV = 0,
            lV = !1,
            fV = "";
          for (let KV = 0; VV.length > KV && GV.length > iV; KV++) {
            GV[iV] === KV && (KV > 0 && "=" !== fV && FV.push(KV), iV++);
            const yV = VV[KV];
            If(yV, kV, fV) ? (fV = yV, lV = !0) : lV && "=&".includes(yV) && (fV = yV)
          }
          return FV
        }(VV);
        if (0 === FV.length) return df(VV, GV);
        let kV = "",
          iV = 0;
        for (const lV of FV) kV += df(VV.slice(iV, lV), wi(wi({}, GV), {}, {
          stripPunctuation: !1
        })), iV = lV;
        return kV + df(VV.slice(iV), GV)
      }(FV, wi(wi({}, GV), {}, {
        stripPunctuation: GV.stripPunctuation && FV.length !== VV.length
      }))))
    }

    function Mf(VV) {
      return VV.replace(El, Bl)
    }

    function Lf(VV) {
      let GV = 0,
        FV = !1;
      for (let kV = VV.length - 1; kV >= 0; kV--) {
        let iV = VV.charCodeAt(kV) - 48;
        if (0 > iV || iV > 9) return !1;
        FV && (iV *= 2, iV > 9 && (iV -= 9)), GV += iV, FV = !FV
      }
      return GV % 10 == 0
    }

    function jf(VV) {
      const GV = [];
      for (let lV = Ql.exec(VV); null !== lV; lV = Ql.exec(VV)) GV.push({
        digits: lV[0],
        start: lV.index,
        end: lV.index + lV[0].length
      });
      let FV = "",
        kV = 0,
        iV = 0;
      for (; GV.length > iV;) {
        let lV = "",
          fV = -1;
        for (let VV = iV; GV.length > VV && (lV += GV[VV].digits, 19 >= lV.length); VV++) lV.length >= 13 && Lf(lV) && (fV = VV);
        0 > fV ? iV++ : (FV += VV.slice(kV, GV[iV].start) + Bl, kV = GV[fV].end, iV = fV + 1)
      }
      return FV + VV.slice(kV)
    }
    const Rf = {}.propertyIsEnumerable;

    function ef(VV, GV) {
      try {
        return wf(VV, GV, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (VV) {
        return []
      }
    }

    function gf(VV, GV, FV, kV) {
      if (0 >= FV.remainingNodes) return {
        stringValue: Fi
      };
      if (FV.remainingNodes--, mF(VV)) return {
        boolValue: VV
      };
      if ("bigint" == typeof VV) return function(VV, GV) {
        const FV = VV.toString(),
          kV = BigInt("9223372036854775808");
        return VV >= kV || -kV > VV ? (null == GV || GV.debug(`Attribute ${FV} is outside the int64 range; encoding it as a string`), {
          stringValue: FV
        }) : {
          intValue: FV
        }
      }(VV, GV);
      if ("number" == typeof VV) {
        if (!Number.isFinite(VV)) return {
          stringValue: String(VV)
        };
        if (Number.isInteger(VV)) {
          if (Number.isSafeInteger(VV)) return {
            intValue: String(VV)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(VV)
          };
          const FV = BigInt(VV).toString();
          return VV >= 0x8000000000000000 || -0x8000000000000000 > VV ? (null == GV || GV.debug(`Attribute ${FV} is outside the int64 range; encoding it as a string`), {
            stringValue: FV
          }) : {
            intValue: FV
          }
        }
        return {
          doubleValue: VV
        }
      }
      if ("string" == typeof VV) return {
        stringValue: ii(VV)
      };
      if ("function" == typeof VV) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof VV) return {
        stringValue: String(VV)
      };
      if ("object" == typeof VV && null !== VV) {
        if (FV.ancestors.has(VV)) return {
          stringValue: "[Circular]"
        };
        if (kV >= 20) return {
          stringValue: Fi
        };
        if (VV instanceof Date) {
          const GV = VV.getTime(),
            FV = Number.isFinite(GV) ? VV.toISOString() : String(VV);
          return {
            stringValue: "string" == typeof FV ? ii(FV) : String(FV)
          }
        }
        FV.ancestors.add(VV);
        try {
          try {
            const iV = VV.toJSON;
            if ("function" == typeof iV) return gf(iV.call(VV), GV, FV, kV + 1)
          } catch (VV) {}
          return wF(VV) ? {
            arrayValue: {
              values: Yf(VV, GV, FV, kV + 1)
            }
          } : {
            kvlistValue: {
              values: wf(VV, GV, FV, kV + 1)
            }
          }
        } finally {
          FV.ancestors.delete(VV)
        }
      }
      return {
        stringValue: ii(String(VV))
      }
    }

    function Yf(VV, GV, FV, kV) {
      const iV = [],
        lV = Math.min(VV.length, 1e3);
      let fV = 0;
      for (; lV > fV && FV.remainingNodes > 0; fV++) try {
        const lV = fV in VV ? VV[fV] : void 0;
        if (pF(lV)) continue;
        iV.push(gf(lV, GV, FV, kV))
      } catch (VV) {
        iV.push({
          stringValue: ki
        })
      }
      return VV.length > fV && iV.push({
        stringValue: Fi
      }), iV
    }

    function wf(VV, GV, FV, kV) {
      const iV = [];
      for (const lV in VV)
        if (Rf.call(VV, lV)) {
          if (!lV) {
            null == GV || GV.debug("Dropping an attribute with an empty key");
            continue
          }
          if (iV.length >= 1e3 || 0 >= FV.remainingNodes) {
            null == GV || GV.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const fV = VV[lV];
            if (cF(fV) || qF(fV)) continue;
            iV.push({
              key: ii(lV),
              value: gf(fV, GV, FV, kV)
            })
          } catch (VV) {
            iV.push({
              key: ii(lV),
              value: {
                stringValue: ki
              }
            })
          }
        } return iV
    }

    function of(VV, GV, FV) {
      return wi(wi(wi(wi({}, li({}, VV.resourceAttributes)), {}, {
        "service.name": VV.serviceName || "unknown_service"
      }, VV.environment && {
        "deployment.environment": VV.environment
      }), VV.serviceVersion && {
        "service.version": VV.serviceVersion
      }), {}, {
        "telemetry.sdk.name": GV,
        "telemetry.sdk.version": FV
      })
    }
    const Of = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function tf(VV, GV) {
      const FV = li({}, VV),
        kV = {};
      for (const iV of Of)({}).hasOwnProperty.call(FV, iV) && (kV[iV] = FV[iV], delete FV[iV]);
      return [...ef(FV, GV), ...ef(kV, GV)]
    }
    const qf = {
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
      Af = {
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
      Tf = Af.info;

    function pf(VV) {
      try {
        return ii(String(VV))
      } catch (VV) {
        return ki
      }
    }

    function af(VV, GV, FV, kV) {
      const iV = VV.level || "info",
        {
          text: lV,
          number: fV
        } = Af[iV] || Tf,
        KV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(VV) + "000000"
        }(aF(kV) ? kV : void 0),
        yV = {};
      GV.distinctId && (yV.posthogDistinctId = GV.distinctId), GV.sessionId && (yV.sessionId = GV.sessionId), GV.windowId && (yV["window.id"] = GV.windowId), pF(GV.sessionStartTimestamp) || (yV.sessionStartTimestamp = String(GV.sessionStartTimestamp)), pF(GV.lastActivityTimestamp) || (yV.lastActivityTimestamp = String(GV.lastActivityTimestamp)), GV.currentUrl && (yV["url.full"] = GV.currentUrl), GV.screenName && (yV["screen.name"] = GV.screenName), GV.appState && (yV["app.state"] = GV.appState), GV.activeFeatureFlags && GV.activeFeatureFlags.length > 0 && (yV.feature_flags = GV.activeFeatureFlags);
      const IV = wi({}, yV),
        dV = VV.attributes;
      if (dV) {
        let VV = [];
        try {
          VV = Object.keys(dV)
        } catch (GV) {
          VV = []
        }
        for (const FV of VV) {
          let VV;
          try {
            VV = dV[FV]
          } catch (GV) {
            VV = ki
          }
          Object.defineProperty(IV, FV, {
            value: VV,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const XV = {
        timeUnixNano: KV,
        observedTimeUnixNano: KV,
        severityNumber: fV,
        severityText: lV,
        body: {
          stringValue: pf(VV.body)
        },
        attributes: ef(IV, FV)
      };
      return VV.trace_id && (XV.traceId = VV.trace_id), VV.span_id && (XV.spanId = VV.span_id), qF(VV.trace_flags) || (XV.flags = VV.trace_flags), XV
    }

    function Bf(VV, GV, FV) {
      return of(VV, GV, FV)
    }

    function mf(VV, GV, FV, kV) {
      return {
        resourceLogs: [{
          resource: {
            attributes: tf(GV)
          },
          scopeLogs: [{
            scope: {
              name: FV,
              version: kV
            },
            logRecords: VV
          }]
        }]
      }
    }
    var Df = class {
      constructor(VV) {
        this._onFire = VV, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(VV) {
        this.clear(), this._firesAt = Date.now() + VV, this._timer = Li((() => {
          this._timer = void 0, this._onFire()
        }), VV)
      }
      armNoEarlierThan(VV) {
        this._timer && Date.now() + VV <= this._firesAt || this.arm(VV)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Cf() {
      return .75 + .5 * Math.random()
    }

    function Uf(VV, GV, FV, kV) {
      const iV = Math.min(Math.max(0, GV - 1), 6),
        lV = VV * Math.pow(2, iV);
      return Math.round((void 0 === kV ? lV : Math.min(lV, Math.max(kV, VV))) * FV)
    }
    var Jf = class {
      constructor(VV, GV, FV, kV, iV) {
        let lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          fV = arguments.length > 6 ? arguments[6] : void 0;
        var KV;
        this._instance = VV, this._config = GV, this._logger = FV, this._getContext = kV, this._onReady = iV, this._waitForStoragePersist = lV, this._scopeName = fV, this._flushTimer = new Df((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Ki, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = GV.maxBufferSize, this._maxQueueSize = Math.max(null !== (KV = GV.maxQueueSize) && void 0 !== KV ? KV : GV.maxBufferSize, GV.maxBufferSize), this._flushIntervalMs = GV.flushIntervalMs, this._maxBatchRecordsPerPost = GV.maxBatchRecordsPerPost, this._rateCapWindowMs = GV.rateCapWindowMs, this._maxLogsPerInterval = GV.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(yF.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(VV, GV) {
        var FV;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == VV ? void 0 : VV.body)) return;
        const kV = this._runBeforeSend(VV);
        if (null === kV) return;
        if (!kV.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const iV = {
          record: af(kV, null !== (FV = null == GV ? void 0 : GV.context) && void 0 !== FV ? FV : this._getContext(), this._logger, null == GV ? void 0 : GV.occurredAtMs)
        };
        this._onReady((() => this._enqueue(iV)))
      }
      _runBeforeSend(VV) {
        const GV = this._config.beforeSend;
        if (!GV) return VV;
        const FV = wF(GV) ? GV : [GV];
        let kV = VV;
        for (const iV of FV) try {
          const VV = iV(kV);
          if (!VV) return this._logger.info("Log was rejected in beforeSend function"), null;
          kV = VV
        } catch (VV) {
          return this._logger.error("Error in beforeSend function for log:", VV), null
        }
        return kV
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const VV = Date.now(),
          GV = VV - this._intervalWindowStart;
        return this._rateCapWindowMs > GV && GV >= 0 || (this._intervalWindowStart = VV, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var VV = this;
        return PF((function*() {
          if (!VV._instance.isDisabled) return VV._flushPromise || (VV._flushPromise = VV._flushInner().finally((() => {
            VV._flushPromise = null
          }))), VV._flushPromise
        }))()
      }
      _flushInner() {
        var VV = this;
        return PF((function*() {
          var GV;
          VV._flushTimer.clear();
          let FV = null !== (GV = VV._instance.getPersistedProperty(yF.LogsQueue)) && void 0 !== GV ? GV : [];
          if (0 === FV.length) return;
          const kV = FV.length;
          let iV = 0;
          for (; FV.length > 0 && kV > iV;) {
            var lV, fV;
            const GV = VV._queueGeneration;
            VV._evictedSinceAdvance = 0;
            const kV = Math.min(FV.length, VV._maxBatchRecordsPerPost),
              KV = FV.slice(0, kV),
              yV = mf(KV.map((VV => VV.record)), VV._buildResourceAttributes(), null !== (lV = VV._scopeName) && void 0 !== lV ? lV : VV._instance.getLibraryId(), VV._instance.getLibraryVersion()),
              IV = yield VV._instance._sendLogsBatch(yV);
            if (VV._queueGeneration !== GV) return;
            if ("too-large" === IV.kind && KV.length > 1) VV._maxBatchRecordsPerPost = Math.max(1, Math.floor(KV.length / 2)), VV._logger.warn(`Logs batch of size ${KV.length} was too large for the ingestion endpoint, reducing batch size to ${VV._maxBatchRecordsPerPost}`);
            else {
              if (VV._retryAfter.record(IV), VV._flushTimer.pending && VV._flushTimer.arm(Math.max(VV._flushIntervalMs, VV._retryAfter.remainingMs())), "retry-later" === IV.kind) throw IV.error;
              if ("too-large" === IV.kind ? VV._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === IV.kind && VV._config.maxBatchRecordsPerPost > VV._maxBatchRecordsPerPost && (VV._maxBatchRecordsPerPost = Math.min(VV._config.maxBatchRecordsPerPost, VV._maxBatchRecordsPerPost + 1)), yield VV._persistQueueAdvance(KV.length), FV = null !== (fV = VV._instance.getPersistedProperty(yF.LogsQueue)) && void 0 !== fV ? fV : [], iV += KV.length, "fatal" === IV.kind) throw IV.error
            }
          }
        }))()
      }
      _persistQueueAdvance(VV) {
        var GV = this;
        return PF((function*() {
          var FV;
          const kV = Math.max(0, VV - GV._evictedSinceAdvance),
            iV = null !== (FV = GV._instance.getPersistedProperty(yF.LogsQueue)) && void 0 !== FV ? FV : [];
          GV._instance.setPersistedProperty(yF.LogsQueue, iV.slice(kV)), yield GV._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Bf(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(VV) {
        var GV;
        if (this._instance.optedOut) return;
        const FV = null !== (GV = this._instance.getPersistedProperty(yF.LogsQueue)) && void 0 !== GV ? GV : [];
        this._maxQueueSize > FV.length || (FV.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), FV.push(VV), this._instance.setPersistedProperty(yF.LogsQueue, FV), this._maxBufferSize > FV.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Uf(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const VV = this._instance.getPersistedProperty(yF.LogsQueue);
        return !!VV && VV.length > 0
      }
      shutdown(VV) {
        var GV = this;
        return PF((function*() {
          GV._flushTimer.clear();
          const FV = GV.flush().catch((() => {}));
          void 0 !== VV ? yield ji(FV, VV): yield FV
        }))()
      }
      flushWithTimeout(VV) {
        var GV = this;
        return PF((function*() {
          const FV = GV.flush();
          yield ji(FV, VV, (() => {
            FV.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (VV => {
          this._consecutiveFlushFailures++, this._flushJitter = Cf(), this._logger.error("PostHog logs flush failed:", VV)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Ef = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function uf(VV) {
      return String(VV) + "000000"
    }

    function rf(VV, GV, FV, kV) {
      let iV = "";
      return kV && (iV = Object.keys(kV).sort().map((VV => `${JSON.stringify(VV)}:${JSON.stringify(kV[VV])}`)).join(",")), `${VV}\0${GV}\0${null!=FV?FV:""}\0${iV}`
    }
    var Zf = class {
      constructor(VV, GV, FV) {
        this._instance = VV, this._config = GV, this._logger = FV, this._series = new Map, this._flushTimer = new Df((() => this.flush().catch((VV => {
          this._logger.error("Metrics flush failed:", VV)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Ki, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FV = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: VV,
          type: "count",
          value: GV,
          unit: null == FV ? void 0 : FV.unit,
          attributes: null == FV ? void 0 : FV.attributes
        })
      }
      gauge(VV, GV, FV) {
        this._capture({
          name: VV,
          type: "gauge",
          value: GV,
          unit: null == FV ? void 0 : FV.unit,
          attributes: null == FV ? void 0 : FV.attributes
        })
      }
      histogram(VV, GV, FV) {
        this._capture({
          name: VV,
          type: "histogram",
          value: GV,
          unit: null == FV ? void 0 : FV.unit,
          attributes: null == FV ? void 0 : FV.attributes
        })
      }
      flush() {
        var VV = this;
        const GV = this._flushPromise,
          FV = function() {
            var FV = PF((function*() {
              GV && (yield GV.catch((() => {}))), yield VV._doFlush()
            }));
            return function() {
              return FV.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === FV && (this._flushPromise = null)
          }));
        return this._flushPromise = FV, FV
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const VV = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(VV)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(VV) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const GV = this._runBeforeSend(VV);
        if (null === GV) return;
        if (!GV.name || "string" != typeof GV.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof GV.value || !Number.isFinite(GV.value)) return void this._logger.warn(`Dropping metric '${GV.name}': value must be a finite number`);
        if ("count" === GV.type && 0 > GV.value) return void this._logger.warn(`Dropping count '${GV.name}': counters are monotonic, value must be >= 0`);
        let FV, kV;
        try {
          FV = GV.attributes ? wi({}, GV.attributes) : void 0, kV = rf(GV.type, GV.name, GV.unit, FV)
        } catch (VV) {
          return void this._logger.warn(`Dropping metric '${GV.name}': attributes could not be serialized`, VV)
        }
        let iV = this._series.get(kV);
        if (!iV) {
          if (!this._admitNewSeries()) return;
          iV = {
            name: GV.name,
            type: GV.type,
            unit: GV.unit,
            attributes: FV,
            windowStartMs: Date.now()
          }, this._series.set(kV, iV)
        }
        const lV = this._typeByName.get(GV.name);
        void 0 === lV ? this._typeByName.set(GV.name, GV.type) : lV === GV.type || this._typeCollisionWarned.has(GV.name) || (this._typeCollisionWarned.add(GV.name), this._logger.warn(`Metric name '${GV.name}' is already used as a ${lV}; recording it as a ${GV.type} too will blend both series in charts. Use a distinct name.`)), this._fold(iV, GV.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(VV, GV) {
        switch (VV.type) {
          case "count":
            var FV;
            VV.total = (null !== (FV = VV.total) && void 0 !== FV ? FV : 0) + GV;
            break;
          case "gauge":
            VV.last = GV;
            break;
          case "histogram": {
            VV.hist || (VV.hist = {
              count: 0,
              sum: 0,
              min: GV,
              max: GV,
              bucketCounts: new Array(Ef.length + 1).fill(0)
            });
            const FV = VV.hist;
            FV.count += 1, FV.sum += GV, FV.min = Math.min(FV.min, GV), FV.max = Math.max(FV.max, GV), FV.bucketCounts[function(VV, GV) {
              for (let FV = 0; GV.length > FV; FV++)
                if (GV[FV] >= VV) return FV;
              return GV.length
            }(GV, Ef)] += 1;
            break
          }
        }
      }
      _runBeforeSend(VV) {
        const GV = this._config.beforeSend;
        if (!GV) return VV;
        const FV = wF(GV) ? GV : [GV];
        let kV = VV;
        for (const iV of FV) try {
          const VV = iV(kV);
          if (!VV) return this._logger.info("Metric was rejected in beforeSend function"), null;
          kV = VV
        } catch (VV) {
          return this._logger.error("Error in beforeSend function for metric:", VV), null
        }
        return kV
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Uf(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var VV = this;
        return PF((function*() {
          if (VV._flushTimer.clear(), 0 === VV._series.size) return;
          const GV = VV._series;
          VV._series = new Map, VV._seriesCapWarned = !1, VV._typeByName = new Map, VV._typeCollisionWarned = new Set;
          const FV = VV._generation,
            kV = yield VV._instance._sendMetricsBatch(VV._buildPayload(GV));
          if (FV === VV._generation) switch (VV._retryAfter.record(kV), "retry-later" === kV.kind ? (VV._consecutiveFlushFailures++, VV._flushJitter = Cf()) : (VV._consecutiveFlushFailures = 0, VV._flushJitter = 1), VV._flushTimer.pending && VV._flushTimer.arm(VV._nextFlushDelay()), kV.kind) {
            case "ok":
              return;
            case "retry-later":
              return VV._mergeWindowBack(GV), void VV._flushTimer.armNoEarlierThan(VV._nextFlushDelay());
            case "too-large":
              return void VV._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void VV._logger.error("Failed to send metrics batch:", kV.error)
          }
        }))()
      }
      _buildPayload(VV) {
        return GV = this._buildMetrics(VV), FV = function(VV, GV, FV) {
          return of(VV, GV, FV)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), kV = this._instance.getLibraryId(), iV = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: tf(FV)
            },
            scopeMetrics: [{
              scope: {
                name: kV,
                version: iV
              },
              metrics: GV
            }]
          }]
        };
        var GV, FV, kV, iV
      }
      _buildMetrics(VV) {
        const GV = uf(Date.now()),
          FV = new Map;
        for (const fV of VV.values()) {
          var kV;
          const VV = rf(fV.type, fV.name, fV.unit, void 0);
          let KV = FV.get(VV);
          KV || (KV = wi({
            name: fV.name
          }, fV.unit && {
            unit: fV.unit
          }), "count" === fV.type ? KV.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === fV.type ? KV.gauge = {
            dataPoints: []
          } : KV.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, FV.set(VV, KV));
          const yV = ef(null !== (kV = fV.attributes) && void 0 !== kV ? kV : {}, this._logger),
            IV = uf(fV.windowStartMs);
          if ("count" === fV.type) {
            var iV;
            const VV = {
              attributes: yV,
              startTimeUnixNano: IV,
              timeUnixNano: GV,
              asDouble: null !== (iV = fV.total) && void 0 !== iV ? iV : 0
            };
            KV.sum.dataPoints.push(VV)
          } else if ("gauge" === fV.type) {
            var lV;
            const VV = {
              attributes: yV,
              timeUnixNano: GV,
              asDouble: null !== (lV = fV.last) && void 0 !== lV ? lV : 0
            };
            KV.gauge.dataPoints.push(VV)
          } else fV.hist && KV.histogram.dataPoints.push({
            attributes: yV,
            startTimeUnixNano: IV,
            timeUnixNano: GV,
            count: fV.hist.count,
            sum: fV.hist.sum,
            min: fV.hist.min,
            max: fV.hist.max,
            bucketCounts: fV.hist.bucketCounts,
            explicitBounds: Ef
          })
        }
        return Array.from(FV.values())
      }
      _mergeWindowBack(VV) {
        for (const [kV, iV] of VV) {
          const VV = this._series.get(kV);
          if (VV) switch (VV.windowStartMs = Math.min(VV.windowStartMs, iV.windowStartMs), VV.type) {
            case "count":
              var GV, FV;
              VV.total = (null !== (GV = VV.total) && void 0 !== GV ? GV : 0) + (null !== (FV = iV.total) && void 0 !== FV ? FV : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (iV.hist)
                if (VV.hist) {
                  VV.hist.count += iV.hist.count, VV.hist.sum += iV.hist.sum, VV.hist.min = Math.min(VV.hist.min, iV.hist.min), VV.hist.max = Math.max(VV.hist.max, iV.hist.max);
                  for (let GV = 0; VV.hist.bucketCounts.length > GV; GV++) VV.hist.bucketCounts[GV] += iV.hist.bucketCounts[GV]
                } else VV.hist = iV.hist
          } else this._admitNewSeries() && this._series.set(kV, iV)
        }
      }
    };
    const Wf = function(VV) {
        let {
          debugEnabled: GV
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = {
          _log(FV) {
            let kV;
            try {
              kV = typeof window > "u" ? void 0 : window
            } catch (VV) {
              return
            }
            for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
            kV && (iV.DEBUG || kV.POSTHOG_DEBUG || GV) && !qF(kV.console) && kV.console && ("__rrweb_original__" in kV.console[FV] ? kV.console[FV].__rrweb_original__ : kV.console[FV])(VV, ...fV)
          },
          debug() {
            for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
            FV._log("debug", ...GV)
          },
          info() {
            for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
            FV._log("log", ...GV)
          },
          warn() {
            for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
            FV._log("warn", ...GV)
          },
          error() {
            for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
            FV._log("error", ...GV)
          },
          critical() {
            for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
            console.error(VV, ...FV)
          },
          uninitializedWarning(VV) {
            FV.error(`You must initialize PostHog before calling ${VV}`)
          },
          createLogger: (GV, FV) => Wf(`${VV} ${GV}`, FV)
        };
        return FV
      },
      vf = Wf("[PostHog.js]"),
      Sf = vf.createLogger;

    function Pf(VV, GV) {
      wF(VV) && VV.forEach(GV)
    }

    function Hf(VV, GV) {
      if (!pF(VV))
        if (wF(VV)) VV.forEach(GV);
        else if ((VV => VV instanceof FormData)(VV)) VV.forEach(((VV, FV) => GV(VV, FV)));
      else
        for (const FV in VV) gF.call(VV, FV) && GV(VV[FV], FV)
    }
    const nf = function(VV) {
      for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
      for (const iV of FV)
        for (const GV in iV) void 0 !== iV[GV] && (VV[GV] = iV[GV]);
      return VV
    };

    function xf(VV) {
      const GV = Object.keys(VV);
      let FV = GV.length;
      const kV = new Array(FV);
      for (; FV--;) kV[FV] = [GV[FV], VV[GV[FV]]];
      return kV
    }
    const sf = function(VV) {
        return function() {
          try {
            for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
            return VV.apply(this, FV)
          } catch (VV) {
            vf.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), vf.critical(VV)
          }
        }
      },
      Nf = function(VV) {
        const GV = {};
        return Hf(VV, (function(VV, FV) {
          (AF(VV) && VV.length > 0 || aF(VV)) && (GV[FV] = VV)
        })), GV
      };

    function zf(VV) {
      const GV = wi({}, VV);
      for (const FV of ["name", "message", "stack", "cause", "errors"]) try {
        FV in VV && (GV[FV] = VV[FV])
      } catch (VV) {}
      return GV
    }
    const bf = ["herokuapp.com", "vercel.app", "netlify.app"];

    function hf(VV) {
      const GV = null == VV ? void 0 : VV.hostname;
      if (!AF(GV)) return !1;
      const FV = GV.split(".").slice(-2).join(".");
      for (const kV of bf)
        if (FV === kV) return !1;
      return !0
    }

    function Qf(VV, GV, FV, kV) {
      const {
        capture: iV = !1,
        passive: lV = !0
      } = null != kV ? kV : {};
      null == VV || VV.addEventListener(GV, FV, {
        capture: iV,
        passive: lV
      })
    }

    function VK(VV) {
      return "ph_toolbar_internal" === VV.name
    }
    const GK = VV => {
      if (QG) {
        try {
          const GV = VV + "=",
            FV = QG.cookie.split(";").filter((VV => VV.length));
          for (let VV = 0; FV.length > VV; VV++) {
            let kV = FV[VV];
            for (;
              " " == kV.charAt(0);) kV = kV.substring(1, kV.length);
            if (0 === kV.indexOf(GV)) return decodeURIComponent(kV.substring(GV.length, kV.length))
          }
        } catch (VV) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(VV) {
      return 0 > VV ? Math.ceil(VV) : Math.floor(VV)
    }), Number.isInteger || (Number.isInteger = function(VV) {
      return aF(VV) && isFinite(VV) && Math.floor(VV) === VV
    });
    var FK = class VV {
        constructor(VV) {
          if (this.bytes = VV, 16 !== VV.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(GV, FV, kV, iV) {
          if (!Number.isInteger(GV) || !Number.isInteger(FV) || !Number.isInteger(kV) || !Number.isInteger(iV) || 0 > GV || 0 > FV || 0 > kV || 0 > iV || GV > 0xffffffffffff || FV > 4095 || kV > 1073741823 || iV > 4294967295) throw new RangeError("invalid field value");
          const lV = new Uint8Array(16);
          return lV[0] = GV / Math.pow(2, 40), lV[1] = GV / Math.pow(2, 32), lV[2] = GV / Math.pow(2, 24), lV[3] = GV / Math.pow(2, 16), lV[4] = GV / 256, lV[5] = GV, lV[6] = 112 | FV >>> 8, lV[7] = FV, lV[8] = 128 | kV >>> 24, lV[9] = kV >>> 16, lV[10] = kV >>> 8, lV[11] = kV, lV[12] = iV >>> 24, lV[13] = iV >>> 16, lV[14] = iV >>> 8, lV[15] = iV, new VV(lV)
        }
        toString() {
          let VV = "";
          for (let GV = 0; this.bytes.length > GV; GV++) VV = VV + (this.bytes[GV] >>> 4).toString(16) + (15 & this.bytes[GV]).toString(16), 3 !== GV && 5 !== GV && 7 !== GV && 9 !== GV || (VV += "-");
          if (36 !== VV.length) throw new Error("Invalid UUIDv7 was generated");
          return VV
        }
        clone() {
          return new VV(this.bytes.slice(0))
        }
        equals(VV) {
          return 0 === this.compareTo(VV)
        }
        compareTo(VV) {
          for (let GV = 0; 16 > GV; GV++) {
            const FV = this.bytes[GV] - VV.bytes[GV];
            if (0 !== FV) return Math.sign(FV)
          }
          return 0
        }
      },
      kK = class {
        generate() {
          const VV = this.generateOrAbort();
          if (!qF(VV)) return VV;
          {
            this._timestamp = 0;
            const VV = this.generateOrAbort();
            if (qF(VV)) throw new Error("Could not generate UUID after timestamp reset");
            return VV
          }
        }
        generateOrAbort() {
          const VV = (() => {
            const VV = Date.now();
            return aF(VV) && isFinite(VV) ? Math.min(Math.max(Math.floor(VV), 0), 0xffffffffffff) : 0
          })();
          if (VV > this._timestamp) this._timestamp = VV, this._resetCounter();
          else {
            if (this._timestamp >= VV + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return FK.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new lK
        }
      };
    let iK = VV => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let GV = 0; VV.length > GV; GV++) VV[GV] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return VV
    };
    zG && !qF(zG.crypto) && crypto.getRandomValues && (iK = VV => crypto.getRandomValues(VV));
    var lK = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (iK(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let fK;
    const KK = () => yK().toString(),
      yK = () => (fK || (fK = new kK)).generate();
    let IK = "";
    const dK = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let XK = null;
    const MK = {
      _is_supported() {
        if (!cF(XK)) return XK;
        if (XK = !1, QG) try {
          const VV = `__ph_cookie_support_${KK()}`;
          MK._set(VV, "xyz"), XK = '"xyz"' === GK(VV), MK._remove(VV)
        } catch (kV) {
          XK = !1
        }
        return XK
      },
      _error(VV) {
        vf.error("cookieStore error: " + VV)
      },
      _get: GK,
      _parse(VV) {
        let GV;
        try {
          GV = JSON.parse(MK._get(VV)) || {}
        } catch (VV) {}
        return GV
      },
      _set(VV, GV, FV, kV, iV) {
        if (!QG) return !1;
        try {
          let lV = "",
            fV = "";
          const KV = function(VV, GV) {
            if (GV) {
              let GV = function(VV) {
                let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QG;
                if (IK) return IK;
                if (!GV) return "";
                if (["localhost", "127.0.0.1"].includes(VV)) return "";
                const FV = VV.split(".");
                let kV = Math.min(FV.length, 8);
                const iV = "dmn_chk_" + KK();
                for (; !IK && kV--;) {
                  const VV = FV.slice(kV).join("."),
                    lV = iV + "=1;domain=." + VV + ";path=/";
                  GV.cookie = lV + ";max-age=3", GV.cookie.includes(iV) && (GV.cookie = lV + ";max-age=0", IK = VV)
                }
                return IK
              }(VV);
              if (!GV) {
                const FV = (VV => {
                  const GV = VV.match(dK);
                  return GV ? GV[0] : ""
                })(VV);
                FV !== GV && vf.info("Warning: cookie subdomain discovery mismatch", FV, GV), GV = FV
              }
              return GV ? "; domain=." + GV : ""
            }
            return ""
          }(QG.location.hostname, kV);
          if (FV) {
            const VV = new Date;
            VV.setTime(VV.getTime() + 864e5 * FV), lV = "; expires=" + VV.toUTCString()
          }
          iV && (fV = "; secure");
          const yV = VV + "=" + encodeURIComponent(JSON.stringify(GV)) + lV + "; SameSite=Lax; path=/" + KV + fV;
          return yV.length > 3686.4 && vf.warn("cookieStore warning: large cookie, len=" + yV.length), QG.cookie = yV, !0
        } catch (VV) {
          return !1
        }
      },
      _remove(VV, GV) {
        if ((null == QG ? void 0 : QG.cookie) && (!GV || !cF(GK(VV)))) try {
          MK._set(VV, "", -1, GV)
        } catch (VV) {
          return
        }
      }
    };
    let LK = null;
    const jK = {
        _is_supported() {
          if (!cF(LK)) return LK;
          let VV = !0;
          if (qF(zG)) VV = !1;
          else try {
            const GV = "__mplssupport__";
            jK._set(GV, "xyz"), '"xyz"' !== jK._get(GV) && (VV = !1), jK._remove(GV)
          } catch (iV) {
            VV = !1
          }
          return VV || vf.error("localStorage unsupported; falling back to cookie store"), LK = VV, VV
        },
        _error(VV) {
          vf.error("localStorage error: " + VV)
        },
        _get(VV) {
          try {
            return null == zG ? void 0 : zG.localStorage.getItem(VV)
          } catch (VV) {
            jK._error(VV)
          }
          return null
        },
        _parse(VV) {
          try {
            return JSON.parse(jK._get(VV)) || {}
          } catch (VV) {}
          return null
        },
        _set(VV, GV) {
          try {
            return null == zG || zG.localStorage.setItem(VV, JSON.stringify(GV)), !0
          } catch (VV) {
            jK._error(VV)
          }
          return !1
        },
        _remove(VV) {
          try {
            null == zG || zG.localStorage.removeItem(VV)
          } catch (VV) {
            jK._error(VV)
          }
        }
      },
      RK = [RV, KV, LV, yV, YV, XV, dV, IV, eV],
      eK = [AV, qV, hV, QV, AG, qG, BV, YG],
      gK = VV => VV + "_cpm",
      YK = ["__proto__", "constructor", "prototype"],
      wK = VV => {
        if (!OF(VV)) return {};
        const GV = {};
        return Object.keys(VV).forEach((FV => {
          -1 === YK.indexOf(FV) && (GV[FV] = VV[FV])
        })), GV
      },
      oK = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const FV = {};
        return [...eK, ...GV].forEach((GV => {
          const kV = VV[GV];
          qF(kV) || cF(kV) || "" === kV || (FV[GV] = kV)
        })), FV
      },
      OK = VV => {
        let GV = 5381,
          FV = 2166136261;
        for (let kV = 0; VV.length > kV; kV++) {
          const iV = VV.charCodeAt(kV);
          GV = 33 * GV ^ iV, FV = Math.imul(FV ^ iV, 16777619)
        }
        return VV.length.toString(36) + "." + (GV >>> 0).toString(36) + "." + (FV >>> 0).toString(36)
      },
      tK = (VV, GV) => ({
        p: GV,
        f: OK(JSON.stringify(VV))
      }),
      qK = (VV, GV) => {
        if (!GV) return {
          properties: [],
          isValid: !1
        };
        try {
          const FV = MK._parse(gK(VV)),
            kV = (null == FV ? void 0 : FV.f) === OK(GV) && wF(FV.p);
          return {
            properties: kV ? FV.p : [],
            isValid: kV
          }
        } catch (VV) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      AK = (VV, GV) => GV + "|" + (MK._get(gK(VV)) || ""),
      TK = {},
      cK = {
        _is_supported: () => !0,
        _error(VV) {
          vf.error("memoryStorage error: " + VV)
        },
        _get: VV => VV in TK ? TK[VV] : null,
        _parse: VV => VV in TK ? TK[VV] : null,
        _set: (VV, GV) => (TK[VV] = GV, !0),
        _remove(VV) {
          delete TK[VV]
        }
      };
    let pK = null;
    const aK = {
      _is_supported() {
        if (!cF(pK)) return pK;
        if (pK = !0, qF(zG)) pK = !1;
        else try {
          const VV = "__support__";
          aK._set(VV, "xyz"), '"xyz"' !== aK._get(VV) && (pK = !1), aK._remove(VV)
        } catch (kV) {
          pK = !1
        }
        return pK
      },
      _error(VV) {
        vf.error("sessionStorage error: ", VV)
      },
      _get(VV) {
        try {
          return null == zG ? void 0 : zG.sessionStorage.getItem(VV)
        } catch (VV) {
          aK._error(VV)
        }
        return null
      },
      _parse(VV) {
        try {
          return JSON.parse(aK._get(VV)) || null
        } catch (VV) {}
        return null
      },
      _set(VV, GV) {
        try {
          return null == zG || zG.sessionStorage.setItem(VV, JSON.stringify(GV)), !0
        } catch (VV) {
          aK._error(VV)
        }
        return !1
      },
      _remove(VV) {
        try {
          null == zG || zG.sessionStorage.removeItem(VV)
        } catch (VV) {
          aK._error(VV)
        }
      }
    };
    var BK = class {
      constructor(VV) {
        this._instance = VV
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
      optInOut(VV) {
        this.mFV._set(this._storageKey, VV ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.mFV._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: VV,
          opt_out_capturing_cookie_prefix: GV,
          consent_persistence_name: FV
        } = this._instance.config;
        return FV || (GV ? GV + VV : "__ph_opt_in_out_" + VV)
      }
      get _storedConsent() {
        const VV = this.mFV._get(this._storageKey);
        return WF(VV) ? 1 : MF(vF, VV) ? 0 : -1
      }
      get mFV() {
        const VV = this._config.opt_out_capturing_persistence_type,
          GV = "localStorage" === VV ? jK : MK,
          FV = GV._is_supported() ? GV : cK;
        if (!this._persistentStore || this._persistentStore !== FV) {
          this._persistentStore = FV;
          const GV = "localStorage" === VV ? MK : jK;
          GV._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(WF(GV._get(this._storageKey))), GV._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == hG ? void 0 : hG.doNotTrack, null == hG ? void 0 : hG.msDoNotTrack, KF.doNotTrack, null == hG ? void 0 : hG.globalPrivacyControl].some((VV => WF(VV)))
      }
    };

    function mK(VV, GV) {
      var FV;
      const kV = null == VV || null === (FV = VV.config) || void 0 === FV ? void 0 : FV.get_current_url;
      if (!oF(kV)) return GV;
      try {
        const VV = kV(GV);
        return AF(VV) && VV ? VV : GV
      } catch (VV) {
        return vf.error("Error in get_current_url, falling back to window.location.href", VV), GV
      }
    }

    function DK(VV) {
      var GV;
      return VV instanceof Element && ("__POSTHOG_TOOLBAR__" === VV.id || !!(null === (GV = VV.closest) || void 0 === GV ? void 0 : GV.call(VV, ".toolbar-global-fade-container")))
    }

    function CK(VV) {
      return !!VV && 1 === VV.nodeType
    }

    function UK(VV, GV) {
      return !!VV && !!VV.tagName && VV.tagName.toLowerCase() === GV.toLowerCase()
    }

    function JK(VV) {
      return !!VV && 3 === VV.nodeType
    }

    function EK(VV) {
      return !!VV && 11 === VV.nodeType && CK(VV.host)
    }

    function uK(VV) {
      return VV ? LF(VV).split(/\s+/) : []
    }

    function rK(VV, GV) {
      const FV = function(VV) {
        var GV;
        const FV = null == zG || null === (GV = zG.location) || void 0 === GV ? void 0 : GV.href;
        return qF(FV) ? void 0 : mK(VV, FV)
      }(GV);
      return !!(FV && VV && VV.some((VV => FV.match(VV))))
    }

    function ZK(VV) {
      let GV = "";
      switch (typeof VV.className) {
        case "string":
          GV = VV.className;
          break;
        case "object":
          GV = (VV.className && "baseVal" in VV.className ? VV.className.baseVal : null) || VV.getAttribute("class") || "";
          break;
        default:
          GV = ""
      }
      return uK(GV)
    }

    function WK(VV) {
      return pF(VV) ? null : LF(VV).split(/(\s+)/).filter((VV => gy(VV))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function vK(VV) {
      let GV = "";
      return yy(VV) && !Iy(VV) && VV.childNodes && VV.childNodes.length && Hf(VV.childNodes, (function(VV) {
        var FV;
        JK(VV) && VV.textContent && (GV += null !== (FV = WK(VV.textContent)) && void 0 !== FV ? FV : "")
      })), LF(GV)
    }

    function SK(VV) {
      var GV;
      return qF(VV.target) ? VV.srcElement || null : (null === (GV = VV.target) || void 0 === GV ? void 0 : GV.shadowRoot) ? VV.composedPath()[0] || null : VV.target || null
    }
    const PK = ["a", "button", "form", "input", "select", "textarea", "label"];

    function HK(VV, GV) {
      const FV = VV.matches || VV.matchesSelector || VV.msMatchesSelector || VV.mozMatchesSelector || VV.webkitMatchesSelector || VV.oMatchesSelector;
      try {
        return !!FV && FV.call(VV, GV)
      } catch (VV) {
        return !1
      }
    }

    function nK(VV, GV) {
      if (qF(GV)) return !0;
      for (const FV of VV)
        if (GV.some((VV => HK(FV, VV)))) return !0;
      return !1
    }

    function xK(VV) {
      const GV = VV.parentNode;
      return !(!GV || !CK(GV)) && GV
    }
    const sK = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      NK = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      zK = [...NK, "+", "-", "\u2212", "\u2013"],
      bK = zK.length + 10,
      hK = ["button", "a", "input", "select", "textarea", "label"],
      QK = ["button", "link", "tab", "menuitem", "option"],
      Vy = (VV, GV) => /[a-z0-9]/i.test(GV) ? MF(zK, GV) ? new RegExp(`\\b${GV}\\b`).test(VV) : VV.includes(GV) : VV === GV,
      Gy = VV => MF(hK, VV.tagName.toLowerCase()) || MF(QK, (VV.getAttribute("role") || "").toLowerCase());

    function Fy(VV) {
      let GV = "",
        FV = "";
      const kV = VV => {
        CK(VV) && yy(VV) && !Iy(VV) && (GV += ` ${vK(VV)}`, FV = FV || VV.getAttribute("aria-label") || "", Hf(VV.childNodes, kV))
      };
      kV(VV), GV = LF(GV.replace(/\s+/g, " "));
      const iV = (gy(GV) ? GV : "").toLowerCase(),
        lV = VV.getAttribute("aria-label") || (iV ? "" : FV);
      return {
        safeText: iV,
        ariaLabel: LF(lV).toLowerCase()
      }
    }
    const ky = [".ph-no-rageclick", ".ph-no-capture"],
      iy = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function ly(VV, GV) {
      if (!zG || fy(VV)) return !1;
      let FV, kV, iV;
      var lV, fV;
      if (mF(GV) ? (FV = !!GV && ky, kV = void 0, iV = !1) : (FV = null !== (lV = null == GV ? void 0 : GV.css_selector_ignorelist) && void 0 !== lV ? lV : ky, kV = null == GV ? void 0 : GV.content_ignorelist, iV = null !== (fV = null == GV ? void 0 : GV.ignore_text_selection) && void 0 !== fV && fV), !1 === FV) return !1;
      if (iV && function(VV) {
          return !(!VV || !CK(VV)) && (!!UK(VV, "textarea") || (UK(VV, "input") ? MF(iy, (VV.getAttribute("type") || "").toLowerCase()) : function(VV) {
            var GV;
            if (VV.isContentEditable) return !0;
            const FV = null === (GV = VV.getAttribute) || void 0 === GV ? void 0 : GV.call(VV, "contenteditable");
            return "true" === FV || "" === FV
          }(VV)))
        }(VV)) return !1;
      const {
        targetElementList: KV
      } = Ky(VV, !1);
      return !(kV && function(VV, GV) {
        let FV, {
          safeText: kV,
          ariaLabel: iV
        } = GV;
        if (!0 === VV) FV = NK;
        else {
          if (!wF(VV)) return !1;
          if (VV.length > bK) return vf.error(`[PostHog] content_ignorelist array cannot exceed ${bK} items. Use css_selector_ignorelist for more complex matching.`), !1;
          FV = VV.map((VV => VV.toLowerCase()))
        }
        return FV.some((VV => Vy(kV, VV) || Vy(iV, VV)))
      }(kV, function(VV, GV) {
        for (const FV of GV)
          if (Gy(FV)) return Fy(FV);
        for (const FV of GV) {
          try {
            if ("pointer" !== (null == zG ? void 0 : zG.getComputedStyle(FV).getPropertyValue("cursor"))) break
          } catch (VV) {
            break
          }
          const GV = Fy(FV);
          if (GV.safeText || GV.ariaLabel) return GV
        }
        return Fy(VV)
      }(VV, KV)) || nK(KV, FV))
    }
    const fy = VV => !VV || UK(VV, "html") || !CK(VV),
      Ky = (VV, GV) => {
        if (!zG || fy(VV)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let FV = !1;
        const kV = [VV];
        let iV = VV;
        for (; iV.parentNode && !UK(iV, "body");) {
          if (EK(iV.parentNode)) {
            kV.push(iV.parentNode.host), iV = iV.parentNode.host;
            continue
          }
          const lV = xK(iV);
          if (!lV) break;
          if (GV || PK.indexOf(lV.tagName.toLowerCase()) > -1) FV = !0;
          else try {
            const VV = zG.getComputedStyle(lV);
            VV && "pointer" === VV.getPropertyValue("cursor") && (FV = !0)
          } catch (VV) {}
          kV.push(lV), iV = lV
        }
        return {
          parentIsUsefulElement: FV,
          targetElementList: kV
        }
      };

    function yy(VV) {
      const GV = new Set;
      let FV = 0;
      for (let lV = VV; lV.parentNode && !UK(lV, "body"); lV = lV.parentNode) {
        if (FV++ >= 1e3 || GV.has(lV)) return !1;
        GV.add(lV);
        const VV = ZK(lV);
        if (MF(VV, "ph-sensitive") || MF(VV, "ph-no-capture")) return !1
      }
      if (MF(ZK(VV), "ph-include")) return !0;
      const kV = VV.type || "";
      if (AF(kV)) switch (kV.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const iV = VV.name || VV.id || "";
      return !AF(iV) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(iV.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Iy(VV) {
      return !!(UK(VV, "input") && !["button", "checkbox", "submit", "reset"].includes(VV.type) || UK(VV, "select") || UK(VV, "textarea") || "true" === VV.getAttribute("contenteditable"))
    }
    const dy = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Xy = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      My = [16, 15, 14, 13],
      Ly = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      jy = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Ry = /[0-9A-Za-z_]/;

    function ey(VV) {
      let GV = 0,
        FV = !1;
      for (let kV = VV.length - 1; kV >= 0; kV--) {
        let iV = VV.charCodeAt(kV) - 48;
        FV && (iV *= 2, iV > 9 && (iV -= 9)), GV += iV, FV = !FV
      }
      return GV % 10 == 0
    }

    function gy(VV) {
      let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (pF(VV)) return !1;
      if (AF(VV)) {
        if (VV = LF(VV), GV ? dy.test((VV || "").replace(/[- ]/g, "")) : function(VV) {
            let GV;
            for (Xy.lastIndex = 0; GV = Xy.exec(VV);) {
              const VV = GV[2];
              if (!VV) continue;
              const FV = VV.replace(/[- ]/g, "");
              for (let GV = 0; FV.length > GV; GV++)
                for (const VV of My) {
                  const kV = GV + VV;
                  if (FV.length >= kV) {
                    const VV = FV.slice(GV, kV);
                    if (dy.test(VV) && ey(VV)) return !0
                  }
                }
            }
            return !1
          }(VV)) return !1;
        if (GV ? Ly.test(VV) : function(VV) {
            let GV;
            for (jy.lastIndex = 0; GV = jy.exec(VV);) {
              const VV = GV[1],
                FV = GV[3];
              if (!(VV && FV && Ry.test(VV) && Ry.test(FV))) return !0
            }
            return !1
          }(VV)) return !1
      }
      return !0
    }

    function Yy(VV) {
      let GV = vK(VV);
      return GV = `${GV} ${wy(VV)}`.trim(), gy(GV) ? GV : ""
    }

    function wy(VV) {
      let GV = "";
      return VV && VV.childNodes && VV.childNodes.length && Hf(VV.childNodes, (function(VV) {
        var FV;
        if (VV && "span" === (null === (FV = VV.tagName) || void 0 === FV ? void 0 : FV.toLowerCase())) try {
          const FV = vK(VV);
          GV = `${GV} ${FV}`.trim(), VV.childNodes && VV.childNodes.length && (GV = `${GV} ${wy(VV)}`.trim())
        } catch (VV) {
          vf.error("[AutoCapture]", VV)
        }
      })), GV
    }

    function oy(VV) {
      return VV.replace(/"|\\"/g, '\\"')
    }

    function Oy(VV) {
      const GV = VV.attr__class;
      if (GV) return wF(GV) ? GV : uK(GV)
    }
    const ty = Sf("[Dead Clicks]"),
      qy = () => !0,
      Ay = VV => {
        var GV;
        const FV = !!(null === (GV = VV.instance.persistence) || void 0 === GV ? void 0 : GV.get_property(WV)),
          kV = VV.instance.config.capture_dead_clicks;
        return mF(kV) ? kV : !!OF(kV) || FV
      };
    var Ty = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(VV, GV, FV) {
        this.instance = VV, this.isEnabled = GV, this.onCapture = FV, this.startIfEnabledOrStop()
      }
      onRemoteConfig(VV) {
        if (!VV.ok) return;
        const GV = VV.config;
        "captureDeadClicks" in GV && (this.instance.persistence && this.instance.persistence.register({
          [WV]: GV.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(VV) {
        var GV, FV, kV;
        (null === (GV = KF.__PosthogExtensions__) || void 0 === GV ? void 0 : GV.initDeadClicksAutocapture) ? VV(): null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (kV = FV.loadExternalDependency) || void 0 === kV || kV.call(FV, this.instance, "dead-clicks-autocapture", (GV => {
          GV ? ty.error("failed to load script", GV) : VV()
        }))
      }
      _start() {
        var VV;
        if (QG) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (VV = KF.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.initDeadClicksAutocapture)) {
            const VV = OF(this.instance.config.capture_dead_clicks) ? wi({}, this.instance.config.capture_dead_clicks) : {};
            VV.__onCapture = this.onCapture, this.onCapture && (VV.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = KF.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, VV), this._lazyLoadedDeadClicksAutocapture.start(QG), ty.info("starting...")
          }
        } else ty.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, ty.info("stopping..."))
      }
    };
    const cy = Sf("[SegmentIntegration]");

    function py(VV, GV) {
      let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const kV = VV.config.segment;
      if (!kV) return GV();
      const {
        analytics: iV,
        filterProperties: lV
      } = (VV => oF(VV.register))(fV = kV) ? {
        analytics: fV
      } : fV;
      var fV;
      ! function(VV, GV, FV, kV) {
        const iV = GV => {
            const iV = () => GV.anonymousId() || KK();
            VV.config.get_device_id = iV, kV && GV.id() && (VV.register({
              distinct_id: GV.id(),
              $device_id: iV()
            }), VV.persistence.set_property(YG, SG)), FV(kV ? void 0 : GV.anonymousId() || void 0)
          },
          lV = GV.user();
        "then" in lV && oF(lV.then) ? lV.then(iV) : iV(lV)
      }(VV, iV, (FV => {
        iV.register(function(VV, GV) {
          let {
            filterProperties: FV
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || cy.warn("This browser does not have Promise support, and can not use the segment integration");
          const kV = (kV, iV) => {
            if (!iV) return kV;
            const lV = !!GV && kV.event.anonymousId === GV && !kV.event.userId;
            lV || kV.event.userId || kV.event.anonymousId === VV.get_distinct_id() || (cy.info("No userId set, resetting PostHog"), VV.reset()), lV || (GV = void 0), kV.event.userId && kV.event.userId !== VV.get_distinct_id() && (cy.info("UserId set, identifying with PostHog"), VV.identify(kV.event.userId));
            let fV = VV.calculateEventProperties(iV, kV.event.properties);
            if (!pF(FV)) {
              const VV = kV.event.properties || {},
                GV = {};
              for (const FV of Object.keys(fV)) gF.call(VV, FV) || (GV[FV] = fV[FV]);
              const iV = ((VV, GV) => {
                const FV = wF(VV) ? VV : [VV];
                let kV = wi({}, GV);
                for (const iV of FV) try {
                  if (kV = iV(kV), pF(kV)) return null
                } catch (VV) {
                  return cy.error("Error in Segment filterProperties:", VV), null
                }
                return kV
              })(FV, GV);
              if (pF(iV)) return kV;
              fV = iV
            }
            return kV.event.properties = Object.assign({}, fV, kV.event.properties), kV
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: VV => kV(VV, VV.event.event),
            page: VV => kV(VV, nG),
            identify: VV => kV(VV, sG),
            screen: VV => kV(VV, "$screen")
          }
        }(VV, FV, {
          filterProperties: lV
        })).then((() => {
          GV()
        }), (VV => {
          cy.error("Failed to register the Segment integration", VV), GV()
        }))
      }), FV)
    }
    const ay = "posthog-js";

    function By(VV) {
      let {
        organization: GV,
        projectId: FV,
        prefix: kV,
        severityAllowList: iV = ["error"],
        sendExceptionsToPostHog: lV = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return fV => {
        var KV, yV, IV, dV, XV;
        if ("*" !== iV && !iV.includes(fV.level) || !VV.__loaded) return fV;
        fV.tags || (fV.tags = {});
        const MV = VV.requestRouter.endpointFor("ui", `/project/${VV.config.token}/person/${VV.get_distinct_id()}`);
        fV.tags["PostHog Person URL"] = MV, VV.sessionRecordingStarted() && (fV.tags["PostHog Recording URL"] = VV.get_session_replay_url({
          withTimestamp: !0
        }));
        const LV = (null === (KV = fV.exception) || void 0 === KV ? void 0 : KV.values) || [],
          jV = LV.map((VV => wi(wi({}, VV), {}, {
            stacktrace: VV.stacktrace ? wi(wi({}, VV.stacktrace), {}, {
              type: "raw",
              frames: (VV.stacktrace.frames || []).map((VV => wi(wi({}, VV), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          RV = {
            $exception_message: (null === (yV = LV[0]) || void 0 === yV ? void 0 : yV.value) || fV.message,
            $exception_type: null === (IV = LV[0]) || void 0 === IV ? void 0 : IV.type,
            $exception_level: fV.level,
            $exception_list: jV,
            $sentry_event_id: fV.event_id,
            $sentry_exception: fV.exception,
            $sentry_exception_message: (null === (dV = LV[0]) || void 0 === dV ? void 0 : dV.value) || fV.message,
            $sentry_exception_type: null === (XV = LV[0]) || void 0 === XV ? void 0 : XV.type,
            $sentry_tags: fV.tags
          };
        var eV;
        return GV && FV && (RV.$sentry_url = (kV || "https://sentry.io/organizations/") + GV + "/issues/?project=" + FV + "&query=" + fV.event_id), lV && (null === (eV = VV.exceptions) || void 0 === eV || eV.sendExceptionEvent(RV)), fV
      }
    }
    var my = class {
        constructor(VV, GV, FV, kV, iV, lV) {
          this.name = ay, this.setupOnce = function(fV) {
            fV(By(VV, {
              organization: GV,
              projectId: FV,
              prefix: kV,
              severityAllowList: iV,
              sendExceptionsToPostHog: null == lV || lV
            }))
          }
        }
      },
      Dy = class {
        constructor(VV) {
          this._onSessionIdChange = (VV, GV, FV) => {
            FV && (FV.noSessionId || FV.activityTimeout || FV.sessionPastMaximumLength || FV.crossTabAdoption) && (vf.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: VV,
              changeReason: FV
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = VV, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var VV;
          this._unsubscribeSessionId = null === (VV = this._instance.sessionManager) || void 0 === VV ? void 0 : VV.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var VV;
          null === (VV = this._unsubscribeSessionId) || void 0 === VV || VV.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(VV, GV) {
          var FV;
          const kV = this._previousPageViewProperties(VV, GV);
          return this._currentPageview = {
            pathname: null !== (FV = null == zG ? void 0 : zG.location.pathname) && void 0 !== FV ? FV : "",
            pageViewId: GV,
            timestamp: VV
          }, this._instance.scrollManager.resetContext(), kV
        }
        doPageLeave(VV) {
          var GV;
          return this._previousPageViewProperties(VV, null === (GV = this._currentPageview) || void 0 === GV ? void 0 : GV.pageViewId)
        }
        doEvent() {
          var VV;
          return {
            $pageview_id: null === (VV = this._currentPageview) || void 0 === VV ? void 0 : VV.pageViewId
          }
        }
        _previousPageViewProperties(VV, GV) {
          const FV = this._currentPageview;
          if (!FV) return {
            $pageview_id: GV
          };
          let kV = {
            $pageview_id: GV,
            $prev_pageview_id: FV.pageViewId
          };
          const iV = this._instance.scrollManager.getContext();
          if (iV && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: VV,
              lastScrollY: GV,
              maxScrollY: FV,
              maxContentHeight: lV,
              lastContentY: fV,
              maxContentY: KV
            } = iV;
            if (!(qF(VV) || qF(GV) || qF(FV) || qF(lV) || qF(fV) || qF(KV))) {
              VV = Math.ceil(VV), GV = Math.ceil(GV), FV = Math.ceil(FV), lV = Math.ceil(lV), fV = Math.ceil(fV), KV = Math.ceil(KV);
              const iV = VV > 1 ? sF(GV / VV, 0, 1, vf) : 1,
                yV = VV > 1 ? sF(FV / VV, 0, 1, vf) : 1,
                IV = lV > 1 ? sF(fV / lV, 0, 1, vf) : 1,
                dV = lV > 1 ? sF(KV / lV, 0, 1, vf) : 1;
              kV = nf(kV, {
                $prev_pageview_last_scroll: GV,
                $prev_pageview_last_scroll_percentage: iV,
                $prev_pageview_max_scroll: FV,
                $prev_pageview_max_scroll_percentage: yV,
                $prev_pageview_last_content: fV,
                $prev_pageview_last_content_percentage: IV,
                $prev_pageview_max_content: KV,
                $prev_pageview_max_content_percentage: dV
              })
            }
          }
          return FV.pathname && (kV.$prev_pageview_pathname = FV.pathname), FV.timestamp && (kV.$prev_pageview_duration = (VV.getTime() - FV.timestamp.getTime()) / 1e3), kV
        }
      };
    const Cy = ["flags", "surveys"],
      Uy = {
        [tV]: {
          exposure: "hidden"
        },
        [cV]: {
          exposure: "hidden"
        },
        [pV]: {
          exposure: "hidden"
        },
        [CV]: {
          exposure: "hidden"
        },
        [BV]: {
          exposure: "hidden"
        },
        [DV]: {
          exposure: "hidden"
        },
        [UV]: {
          exposure: "event"
        },
        [JV]: {
          exposure: "hidden"
        },
        [SV]: {
          exposure: "hidden"
        },
        [EV]: {
          exposure: "event"
        },
        [uV]: {
          exposure: "hidden"
        },
        [rV]: {
          exposure: "event"
        },
        [ZV]: {
          exposure: "event"
        },
        [WV]: {
          exposure: "event"
        },
        [vV]: {
          exposure: "hidden"
        },
        [PV]: {
          exposure: "event"
        },
        [HV]: {
          exposure: "hidden"
        },
        [nV]: {
          exposure: "hidden"
        },
        [hV]: {
          exposure: "hidden"
        },
        [QV]: {
          exposure: "event"
        },
        [xV]: {
          exposure: "event",
          shouldSkipFromEventProperties: VV => cF(VV)
        },
        [VG]: {
          exposure: "event"
        },
        [GG]: {
          exposure: "event"
        },
        [FG]: {
          exposure: "event"
        },
        [kG]: {
          exposure: "event"
        },
        [iG]: {
          exposure: "hidden"
        },
        [LV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [KV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [fV]: {
          exposure: "hidden"
        },
        [yV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [YV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [XV]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [MV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [wV]: {
          exposure: "hidden"
        },
        [oV]: {
          exposure: "hidden"
        },
        [RV]: {
          exposure: "hidden"
        },
        [jV]: {
          exposure: "hidden"
        },
        [fG]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [KG]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [yG]: {
          exposure: "event"
        },
        [IG]: {
          exposure: "hidden"
        },
        [dG]: {
          exposure: "hidden"
        },
        [XG]: {
          exposure: "hidden"
        },
        [MG]: {
          exposure: "hidden"
        },
        [LG]: {
          exposure: "hidden"
        },
        [jG]: {
          exposure: "event"
        },
        [RG]: {
          exposure: "event"
        },
        [eG]: {
          exposure: "event"
        },
        [gG]: {
          exposure: "event"
        },
        [eV]: {
          exposure: "hidden"
        },
        [gV]: {
          exposure: "hidden"
        },
        [lG]: {
          exposure: "event"
        },
        [IV]: {
          exposure: "hidden"
        },
        [dV]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [YG]: {
          exposure: "hidden"
        },
        [wG]: {
          exposure: "hidden"
        },
        [oG]: {
          exposure: "hidden"
        },
        [OG]: {
          exposure: "hidden"
        },
        [tG]: {
          exposure: "hidden"
        },
        [qG]: {
          exposure: "hidden"
        },
        [AG]: {
          exposure: "hidden"
        },
        [sV]: {
          exposure: "event"
        },
        [NV]: {
          exposure: "event"
        },
        [zV]: {
          exposure: "event"
        },
        [bV]: {
          exposure: "event"
        },
        [pG]: {
          exposure: "event"
        },
        [aG]: {
          exposure: "event"
        },
        [BG]: {
          exposure: "hidden"
        },
        [mG]: {
          exposure: "hidden"
        },
        [DG]: {
          exposure: "hidden"
        },
        [CG]: {
          exposure: "hidden"
        },
        [UG]: {
          exposure: "hidden"
        },
        [JG]: {
          exposure: "hidden"
        },
        [EG]: {
          exposure: "hidden"
        },
        [uG]: {
          exposure: "hidden"
        },
        [rG]: {
          exposure: "hidden"
        },
        [ZG]: {
          exposure: "event"
        }
      },
      Jy = [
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
      Ey = VV => {
        const GV = Uy[VV];
        if (GV) return GV;
        for (const [FV, kV] of Jy)
          if (0 === VV.indexOf(FV)) return kV
      };

    function uy() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (kV) {
        return
      }
    }
    const ry = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (kV) {
          return !1
        }
      },
      Zy = (VV, GV) => VV >= GV && ry(),
      Wy = (VV, GV, FV, kV) => {
        if (0 === VV) {
          if (ry()) {
            const VV = GV + 1;
            return VV === FV && kV(), VV
          }
          return GV
        }
        return 0
      },
      vy = (VV, GV) => {
        try {
          let FV;
          return JSON.stringify(VV, ((VV, GV) => {
            var kV;
            return EF(GV) ? (null !== (kV = FV) && void 0 !== kV || (FV = new WeakMap), FV.has(GV) || FV.set(GV, zf(GV)), FV.get(GV)) : "bigint" == typeof GV ? GV.toString() : GV
          }), GV)
        } catch (GV) {
          return RF(VV)
        }
      },
      Sy = VV => {
        const GV = null == QG ? void 0 : QG.createElement("a");
        return qF(GV) ? null : (GV.href = VV, GV)
      },
      Py = function(VV, GV) {
        const FV = ((VV.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let kV;
        for (let iV = 0; FV.length > iV; iV++) {
          const VV = FV[iV].split("=");
          if (VV[0] === GV) {
            kV = VV;
            break
          }
        }
        if (!wF(kV) || 2 > kV.length) return "";
        {
          let VV = kV[1];
          try {
            VV = decodeURIComponent(VV)
          } catch (GV) {
            vf.error("Skipping decoding for malformed query param: " + VV)
          }
          return VV.replace(/\+/g, " ")
        }
      },
      Hy = function(VV, GV, FV) {
        if (!VV || !GV || !GV.length) return VV;
        const kV = VV.split("#"),
          iV = kV[1],
          lV = (kV[0] || "").split("?"),
          fV = lV[1],
          KV = lV[0],
          yV = (fV || "").split("&"),
          IV = [];
        for (let XV = 0; yV.length > XV; XV++) {
          const VV = yV[XV].split("=");
          wF(VV) && (GV.includes(VV[0]) ? IV.push(VV[0] + "=" + FV) : IV.push(yV[XV]))
        }
        let dV = KV;
        return null != fV && (dV += "?" + IV.join("&")), null != iV && (dV += "#" + iV), dV
      },
      ny = function(VV, GV) {
        const FV = VV.match(new RegExp(GV + "=([^&]*)"));
        return FV ? FV[1] : null
      },
      xy = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      sy = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...xy],
      Ny = "<masked>",
      zy = ["li_fat_id"];

    function by(VV, GV, FV) {
      if (!QG) return {};
      const kV = GV ? [...xy, ...FV || []] : [],
        iV = hy(Hy(QG.URL, kV, Ny), VV),
        lV = function() {
          const VV = {};
          return Hf(zy, (function(GV) {
            const FV = GK(GV);
            VV[GV] = FV || null
          })), VV
        }();
      return nf(lV, iV)
    }

    function hy(VV, GV) {
      const FV = sy.concat(GV || []),
        kV = {};
      return Hf(FV, (function(GV) {
        const FV = Py(VV, GV);
        kV[GV] = FV || null
      })), kV
    }

    function Qy(VV) {
      const GV = function(VV) {
          return VV ? 0 === VV.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === VV.search("https?://(.*)bing.com") ? "bing" : 0 === VV.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === VV.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(VV),
        FV = "yahoo" != GV ? "q" : "p",
        kV = {};
      if (!cF(GV)) {
        kV.$search_engine = GV;
        const VV = QG ? Py(QG.referrer, FV) : "";
        VV.length && (kV.ph_keyword = VV)
      }
      return kV
    }

    function VI() {
      return navigator.language || navigator.userLanguage
    }

    function GI() {
      const VV = VI();
      return "string" == typeof VV ? VV.split("-")[0] : void 0
    }
    const FI = "$direct";

    function kI() {
      return (null == QG ? void 0 : QG.referrer) || FI
    }

    function iI(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kV = VV ? [...xy, ...GV || []] : [],
        iV = FV ? Xi(null == VF ? void 0 : VF.href) : null == VF ? void 0 : VF.href,
        lV = null == iV ? void 0 : iV.substring(0, 1e3);
      return {
        r: kI().substring(0, 1e3),
        u: lV ? Hy(lV, kV, Ny) : void 0
      }
    }

    function lI(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var FV;
      const {
        r: kV,
        u: iV
      } = VV, lV = GV ? Xi(iV) : iV, fV = {
        $referrer: kV,
        $referring_domain: null == kV ? void 0 : kV == FI ? FI : null === (FV = Sy(kV)) || void 0 === FV ? void 0 : FV.host
      };
      if (lV) {
        fV.$current_url = lV;
        const VV = Sy(lV);
        fV.$host = null == VV ? void 0 : VV.host, fV.$pathname = null == VV ? void 0 : VV.pathname;
        const GV = hy(lV);
        nf(fV, GV)
      }
      if (kV) {
        const VV = Qy(kV);
        nf(fV, VV)
      }
      return fV
    }

    function fI() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (kV) {
        return
      }
    }
    const KI = {
        flags: dV,
        surveys: KG
      },
      yI = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      II = VV => `${VV}_cookie_identity_change_pending`,
      dI = VV => {
        let GV = "",
          FV = 0;
        for (const kV of VV) {
          const VV = encodeURIComponent(JSON.stringify(kV).slice(1, -1)).length;
          if (FV + VV > 1e3) break;
          GV += kV, FV += VV
        }
        return GV
      },
      XI = "main",
      MI = [LV, KV, yV, YV, XV, dV, MV, RV],
      LI = VV => -1 !== MI.indexOf(VV),
      jI = [BV, DV],
      RI = VV => -1 !== jI.indexOf(VV),
      eI = (VV, GV) => {
        try {
          return JSON.stringify(VV) === JSON.stringify(GV)
        } catch (lV) {
          return VV === GV
        }
      },
      gI = VV => {
        if (!VV) return {};
        const GV = JSON.parse(VV);
        return OF(GV) ? GV : {}
      },
      YI = (VV, GV) => {
        Hf(VV, ((FV, kV) => {
          const iV = Ey(kV);
          iV && "event" !== iV.exposure || {}.hasOwnProperty.call(GV, kV) || delete VV[kV]
        }))
      };
    var wI = class {
      constructor(VV, GV) {
        let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !VV.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = VV, this._ownsSplitStorage = FV, this.props = {}, this._campaign_params_url = void 0, this._name = (VV => {
            let GV = "";
            return VV.token && (GV = VV.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), VV.persistence_name ? "ph_" + VV.persistence_name : "ph_" + GV + "_posthog"
          })(VV), this._disabled = VV.disable_persistence || !!GV, this.mFV = this._buildStorage(VV), this._splitStorage = this._resolveSplitStorage(VV), this.load(kV), this._markLoadedCrossTabFeatureFlagChangesPending(), VV.debug && vf.info("Persistence loaded", VV.persistence, wi({}, this.props)), this.update_config(VV, VV, GV), this.save(), zG) {
          const VV = () => this.flush();
          Qf(zG, "beforeunload", VV, {
            capture: !1
          }), Qf(zG, "pagehide", VV, {
            capture: !1
          }), this._onStorage = VV => {
            if (this._splitStorageEligible && (!VV.storageArea || VV.storageArea === (null == zG ? void 0 : zG.localStorage)) && VV.key)
              if (VV.key !== this._name) {
                if (this._splitStorage) {
                  const GV = Cy.find((GV => VV.key === this._groupEntryName(GV)));
                  GV && this._syncCrossTabFeatureFlagProperties(VV.key, GV)
                }
              } else this._syncCrossTabFeatureFlagProperties(VV.key, XI)
          }, Qf(zG, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(VV) {
        Object.entries(VV).forEach((VV => {
          let [GV, FV] = VV;
          const kV = this._pendingCrossTabFeatureFlagChanges.get(GV);
          if (!LI(GV) || !0 === kV) return;
          if (!0 === FV) return void this._setCrossTabFeatureFlagChangesPending(GV, !0);
          const iV = new Set(kV || []);
          FV.forEach((VV => iV.add(VV))), iV.size && this._setCrossTabFeatureFlagChangesPending(GV, iV)
        }))
      }
      onCrossTabFeatureFlagChange(VV) {
        return this._crossTabFeatureFlagHandlers.add(VV), () => this._crossTabFeatureFlagHandlers.delete(VV)
      }
      destroy() {
        this._onStorage && zG && (zG.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(VV, GV) {
        let FV, kV, iV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (kV = jK._get(VV), cF(kV)) {
            const VV = this._slotWriteState(GV);
            return VV.storageValue = null, GV !== XI && (VV.persisted = !1), !1
          }
          FV = gI(kV)
        } catch (VV) {
          return !1
        }
        const lV = GV === XI ? FV : jK._parse(this._name);
        if (lV && this._hasCrossTabFeatureFlagIdentityMismatch(lV)) return !1;
        const fV = this._mergeCrossTabFeatureFlagProperties(FV, GV, iV);
        return GV === XI && this._splitStorage && !eI(this._partitionProps().main, FV) || this._rememberCrossTabStorageFingerprint(FV, GV, !0, kV), fV
      }
      _hasCrossTabFeatureFlagIdentityMismatch(VV) {
        const GV = this.props[qV],
          FV = VV[qV];
        return !qF(GV) && !qF(FV) && GV !== FV
      }
      _rememberCrossTabStorageFingerprint(VV, GV, FV, kV) {
        const iV = this._slotWriteState(GV);
        iV.storageValue = kV, GV !== XI && (iV.persisted = FV);
        try {
          iV.fingerprint = this._entryFingerprint(VV, GV)
        } catch (VV) {
          iV.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(VV, GV, FV) {
        let kV = !1;
        return MI.forEach((FV => {
          var iV;
          const lV = null === (iV = Ey(FV)) || void 0 === iV ? void 0 : iV.storageGroup;
          if (GV === XI && this._splitStorage && lV || GV !== XI && lV !== GV) return;
          const fV = FV in VV,
            KV = this._mergePendingCrossTabFeatureFlagChanges(FV, fV ? VV[FV] : void 0),
            yV = this._pendingCrossTabFeatureFlagChanges.has(FV) ? FV in this.props : fV;
          yV === FV in this.props && eI(KV, this.props[FV]) || (yV ? this._setProp(FV, KV, !1) : this._deleteProp(FV, !1), kV = !0)
        })), kV && FV && this._crossTabFeatureFlagHandlers.forEach((VV => VV())), kV
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const VV = jK._get(this._name),
            GV = this._slotWriteState(XI);
          let FV, kV = !1,
            iV = !1;
          if (VV !== GV.storageValue)
            if (cF(VV)) GV.storageValue = null;
            else {
              if (FV = gI(VV), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(FV), this._crossTabFeatureFlagIdentityMismatch) return !1;
              iV = this._mergeCrossTabFeatureFlagProperties(FV, XI, !1), !this._splitStorage || eI(this._partitionProps().main, FV) ? this._rememberCrossTabStorageFingerprint(FV, XI, !0, VV) : GV.storageValue = VV, kV = !0
            } return this._splitStorage && Cy.forEach((VV => {
            const GV = jK._get(this._groupEntryName(VV)),
              lV = this._slotWriteState(VV),
              fV = FV || {},
              KV = kV && MI.some((GV => {
                var FV;
                return (null === (FV = Ey(GV)) || void 0 === FV ? void 0 : FV.storageGroup) === VV && GV in fV
              }));
            if (GV === lV.storageValue && !KV) return;
            if (cF(GV)) return lV.storageValue = null, lV.persisted = !1, void(KV && (iV = this._mergeCrossTabFeatureFlagProperties(fV, VV, !1) || iV));
            const yV = gI(GV);
            iV = this._mergeCrossTabFeatureFlagProperties(yV, VV, !1) || iV, this._rememberCrossTabStorageFingerprint(yV, VV, !0, GV)
          })), iV
        } catch (kV) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(VV, GV) {
        this._pendingCrossTabFeatureFlagChanges.set(VV, GV);
        const FV = Ey(VV);
        (null == FV ? void 0 : FV.volatile) || (this._slotWriteState((this._splitStorage ? null == FV ? void 0 : FV.storageGroup : void 0) || XI).fingerprint = void 0, this._markGroupDirty(VV))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        MI.forEach((VV => this._pendingCrossTabFeatureFlagChanges.set(VV, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const VV = jK._get(this._name),
            GV = gI(VV);
          this._slotWriteState(XI).storageValue = VV, MI.forEach((VV => {
            var FV;
            const kV = this._splitStorage ? null === (FV = Ey(VV)) || void 0 === FV ? void 0 : FV.storageGroup : void 0,
              iV = kV ? jK._get(this._groupEntryName(kV)) : null;
            if (kV) {
              const VV = this._slotWriteState(kV);
              VV.storageValue = iV, VV.persisted = !cF(iV)
            }
            const lV = kV && !cF(iV) ? gI(iV) : GV;
            VV in this.props ? this._markPendingCrossTabFeatureFlagChanges(VV, lV[VV], this.props[VV]) : VV in lV && this._setCrossTabFeatureFlagChangesPending(VV, !0)
          }))
        } catch (kV) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(VV, GV) {
        const FV = this._pendingCrossTabFeatureFlagChanges.get(VV);
        if (!FV) return GV;
        if (!0 === FV) return this.props[VV];
        if ("$active_feature_flags" === VV) {
          const kV = new Set(wF(GV) ? GV : []),
            iV = new Set(wF(this.props[VV]) ? this.props[VV] : []);
          return FV.forEach((VV => iV.has(VV) ? kV.add(VV) : kV.delete(VV))), Array.from(kV)
        }
        const kV = OF(GV) ? wi({}, GV) : {},
          iV = OF(this.props[VV]) ? this.props[VV] : {};
        return FV.forEach((VV => {
          VV in iV ? kV[VV] = iV[VV] : delete kV[VV]
        })), kV
      }
      _markPendingCrossTabFeatureFlagChanges(VV, GV, FV) {
        if (!LI(VV)) return;
        const kV = this._pendingCrossTabFeatureFlagChanges.get(VV);
        if (!0 === kV) return;
        let iV = GV;
        if (this._splitStorageEligible) try {
          var lV;
          const GV = this._splitStorage ? null === (lV = Ey(VV)) || void 0 === lV ? void 0 : lV.storageGroup : void 0,
            FV = GV ? this._groupEntryName(GV) : this._name;
          iV = gI(jK._get(FV))[VV]
        } catch (VV) {}
        const fV = new Set(kV || []);
        if ("$active_feature_flags" === VV) {
          if (!qF(GV) && !wF(GV) || !qF(iV) && !wF(iV) || !wF(FV)) return void this._setCrossTabFeatureFlagChangesPending(VV, !0);
          const kV = new Set(GV || []),
            lV = new Set(iV || []),
            KV = new Set(FV);
          new Set([...kV, ...KV]).forEach((VV => {
            kV.has(VV) !== KV.has(VV) && fV.add(VV)
          })), fV.forEach((VV => {
            lV.has(VV) === KV.has(VV) && fV.delete(VV)
          }))
        } else {
          if (!OF(FV)) return void(eI(iV, FV) ? this._pendingCrossTabFeatureFlagChanges.delete(VV) : this._setCrossTabFeatureFlagChangesPending(VV, !0));
          {
            if (!qF(GV) && !OF(GV) || qF(GV) && tF(FV) && qF(iV)) return void this._setCrossTabFeatureFlagChangesPending(VV, !0);
            const kV = OF(GV) ? GV : {},
              lV = OF(iV) ? iV : {};
            new Set([...Object.keys(kV), ...Object.keys(FV)]).forEach((VV => {
              VV in kV == VV in FV && eI(kV[VV], FV[VV]) || fV.add(VV)
            })), fV.forEach((VV => {
              VV in lV == VV in FV && eI(lV[VV], FV[VV]) && fV.delete(VV)
            }))
          }
        }
        fV.size ? this._setCrossTabFeatureFlagChangesPending(VV, fV) : this._pendingCrossTabFeatureFlagChanges.delete(VV)
      }
      _saveDebounceMs() {
        var VV;
        const GV = null === (VV = this._config) || void 0 === VV ? void 0 : VV.persistence_save_debounce_ms;
        return aF(GV) && GV > 0 ? GV : 0
      }
      _rememberCurrentCookieProperties(VV) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (VV) try {
            const GV = oK(VV, this._config.cookie_persisted_properties || []),
              FV = tK(GV, this._config.cookie_persisted_properties || []),
              kV = JSON.stringify(GV) + "|" + JSON.stringify(FV),
              iV = MK._get(this._name) || void 0;
            iV && AK(this._name, iV) === kV && (this._lastSeenCookiePropertiesFingerprint = kV, this._lastSeenMainCookieValue = iV)
          } catch (VV) {} else try {
            const VV = MK._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = VV ? AK(this._name, VV) : void 0, this._lastSeenMainCookieValue = VV
          } catch (VV) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(VV) {
        let GV, FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !FV || this._cookieSyncSuppressed || !VV.cookieWinsOnConflict || "localstorage+cookie" !== VV.persistence.toLowerCase()) return !1;
        try {
          GV = MK._get(this._name) || void 0
        } catch (VV) {}
        if (!GV || GV === this._lastSeenMainCookieValue) return !1;
        const kV = AK(this._name, GV);
        let iV;
        try {
          iV = wK(JSON.parse(GV))
        } catch (VV) {
          return !1
        }
        if ((MK._get(this._name) || void 0) !== GV) return !1;
        this._lastSeenCookiePropertiesFingerprint = kV, this._lastSeenMainCookieValue = GV;
        const lV = qK(this._name, GV),
          fV = [...eK, ...lV.properties],
          MV = {};
        if (Object.keys(iV).forEach((VV => {
            const GV = iV[VV];
            (qF(GV) || cF(GV) || "" === GV || "$user_state" === VV && "anonymous" !== GV && "identified" !== GV) && (MV[VV] = !0, delete iV[VV])
          })), tF(iV)) return !1;
        const gV = "distinct_id" in iV || "anonymous" === iV.$user_state || "identified" === iV.$user_state,
          wV = this.props,
          oV = wV[qV],
          OV = wV[YG],
          tV = nf({}, wV);
        [...eK, ...VV.cookie_persisted_properties || []].forEach((VV => {
          if (-1 !== fV.indexOf(VV) && !(VV in iV) && !MV[VV] && (gV || "distinct_id" !== VV && "$user_state" !== VV)) {
            const GV = tV[VV];
            (lV.isValid || -1 === eK.indexOf(VV) || !1 !== GV && 0 !== GV) && delete tV[VV]
          }
        })), this.props = nf(tV, iV), MI.forEach((VV => {
          const GV = VV in this.props;
          VV in wV === GV && eI(wV[VV], this.props[VV]) || (GV ? this._markPendingCrossTabFeatureFlagChanges(VV, wV[VV], this.props[VV]) : this._setCrossTabFeatureFlagChangesPending(VV, !0))
        })), !gV || "$user_state" in iV || "$user_state" in this.props || this._setProp(YG, vG);
        const AV = this.props[qV],
          TV = this.props[YG];
        return !gV || AV === oV && TV === OV || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, aK._set(II(this._name), !0), this._deleteProp(RV), this._deleteProp(KV), this._deleteProp(LV), this._deleteProp(yV), this._deleteProp(YV), this._deleteProp(XV), this._deleteProp(dV), this._deleteProp(IV), this._deleteProp(eV), "anonymous" !== TV || "identified" !== OV && "anonymous" !== iV.$user_state && (qF(oV) || AV === oV) || (YI(this.props, iV), this._deleteProp(jV)), "identified" === TV ? this.props.$user_id = AV : delete this.props.$user_id, this._deleteProp(cV)), !0
      }
      consumeCookieIdentityChange() {
        const VV = II(this._name),
          GV = this._cookieIdentityChangePending || !!aK._get(VV);
        return this._cookieIdentityChangePending = !1, GV && aK._remove(VV), GV
      }
      _beginCookieSyncSuppression() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !VV || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[XI], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          VV ? this._publishSuppressedCookieSnapshot() : qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(VV) {
        -1 === yI.indexOf(VV.persistence.toLowerCase()) && (vf.critical("Unknown persistence type " + VV.persistence + "; falling back to localStorage+cookie"), VV.persistence = "localStorage+cookie");
        const GV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const kV = [...eK, ...VV];
          return wi(wi({}, jK), {}, {
            _parse(VV) {
              try {
                let lV, fV = {};
                try {
                  lV = MK._get(VV) || void 0, fV = lV ? wK(JSON.parse(lV)) : {}
                } catch (VV) {}
                const KV = JSON.parse(jK._get(VV) || "{}");
                let yV;
                if (GV) {
                  const GV = qK(VV, lV),
                    FV = [...eK, ...GV.properties],
                    IV = {};
                  Object.keys(fV).forEach((VV => {
                    const GV = fV[VV];
                    cF(GV) || "" === GV || "$user_state" === VV && "anonymous" !== GV && "identified" !== GV || (IV[VV] = GV)
                  }));
                  const dV = "distinct_id" in IV || "anonymous" === IV.$user_state || "identified" === IV.$user_state;
                  if (Object.keys(IV).length > 0) {
                    var iV;
                    const VV = KV[qV],
                      lV = null !== (iV = KV.$user_state) && void 0 !== iV ? iV : vG;
                    kV.forEach((VV => {
                      if (-1 !== FV.indexOf(VV) && !(VV in fV) && (dV || "distinct_id" !== VV && "$user_state" !== VV)) {
                        const FV = KV[VV];
                        (GV.isValid || -1 === eK.indexOf(VV) || !1 !== FV && 0 !== FV) && delete KV[VV]
                      }
                    })), !dV || "$user_state" in fV || "$user_state" in KV || (KV[YG] = vG), !dV || ("distinct_id" in IV ? IV[qV] : KV[qV]) === VV && ("$user_state" in IV ? IV[YG] : KV[YG]) === lV || (RK.forEach((VV => delete KV[VV])), "identified" === IV.$user_state && "distinct_id" in IV ? KV.$user_id = IV[qV] : delete KV.$user_id, "identified" !== IV.$user_state && (delete KV[lG], delete KV[jV]), delete KV.__alias)
                  }
                  yV = nf(KV, IV)
                } else yV = nf(fV, KV);
                return FV() || jK._set(VV, yV), yV
              } catch (VV) {}
              return null
            },
            _set(FV, kV, iV, lV, fV, KV) {
              const yV = jK._set(FV, kV, void 0, void 0, KV);
              try {
                const IV = oK(kV, VV);
                if (Object.keys(IV).length) {
                  if (GV) {
                    const GV = gK(FV),
                      dV = tK(IV, VV);
                    if (MK._set(GV, dV, iV, lV, fV, KV), MK._get(GV) !== JSON.stringify(dV)) {
                      MK._remove(GV, lV);
                      const VV = oK(kV);
                      return MK._set(FV, VV, iV, lV, fV, KV), yV
                    }
                  }
                  MK._set(FV, IV, iV, lV, fV, KV)
                }
              } catch (VV) {
                jK._error(VV)
              }
              return yV
            },
            _remove(VV, GV) {
              try {
                null == zG || zG.localStorage.removeItem(VV), MK._remove(VV, GV), MK._remove(gK(VV), GV)
              } catch (VV) {
                jK._error(VV)
              }
            }
          })
        }(VV.cookie_persisted_properties || [], VV.cookieWinsOnConflict, (() => !!this._disabled));
        let FV, kV = !1,
          iV = !1;
        const lV = VV.persistence.toLowerCase();
        return "localstorage" === lV && jK._is_supported() ? (FV = jK, iV = !0) : "localstorage+cookie" === lV && GV._is_supported() ? (FV = GV, iV = !0, kV = !0) : "sessionstorage" === lV && aK._is_supported() ? FV = aK : "memory" === lV ? FV = cK : "cookie" === lV && MK._is_supported() ? (FV = MK, kV = !0) : GV._is_supported() ? (FV = GV, iV = !0, kV = !0) : MK._is_supported() ? (FV = MK, kV = !0) : FV = cK, this._splitStorageEligible = iV, this._storesIdentityInCookie = kV, FV
      }
      _groupEntryName(VV) {
        return `${this._name}__${VV}`
      }
      _resolveSplitStorage(VV) {
        return this._splitStorageEligible && !!VV.split_storage
      }
      properties() {
        const VV = {};
        return Hf(this.props, ((GV, FV) => {
          const kV = Ey(FV);
          if (!kV || "event" === kV.exposure) {
            var iV;
            if (null == kV || null === (iV = kV.shouldSkipFromEventProperties) || void 0 === iV ? void 0 : iV.call(kV, GV)) return;
            VV[FV] = GV
          }
        })), VV
      }
      load() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !VV) return;
        const GV = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          FV = GV ? jK._parse(this._name) : null;
        let kV = {};
        if (GV) try {
          kV = wK(MK._parse(this._name)), Hf(kV, ((VV, GV) => {
            (qF(VV) || cF(VV) || "" === VV) && delete kV[GV]
          }))
        } catch (VV) {}
        const iV = this.mFV._parse(this._name);
        if (iV && (this.props = nf({}, iV)), this._splitStorage && this._loadGroupEntries(), GV && iV) {
          var lV, fV;
          const VV = null == FV ? void 0 : FV[qV],
            GV = null !== (lV = null == FV ? void 0 : FV.$user_state) && void 0 !== lV ? lV : vG,
            KV = iV[qV],
            yV = null !== (fV = iV.$user_state) && void 0 !== fV ? fV : vG;
          if (KV !== VV || yV !== GV) {
            this._cookieIdentityChangePending = !0, this._disabled || aK._set(II(this._name), !0);
            const FV = nf({}, this.props);
            RK.forEach((VV => delete FV[VV])), "anonymous" !== yV || "identified" !== GV && "anonymous" !== kV.$user_state && (qF(VV) || KV === VV) || (YI(FV, kV), delete FV[jV]), this.props = FV;
            const iV = new Set;
            RK.forEach((VV => {
              var GV;
              const FV = null === (GV = Ey(VV)) || void 0 === GV ? void 0 : GV.storageGroup;
              FV && iV.add(FV)
            })), iV.forEach((VV => {
              if (this._disabled) return;
              const GV = {};
              Hf(this.props, ((FV, kV) => {
                var iV;
                (null === (iV = Ey(kV)) || void 0 === iV ? void 0 : iV.storageGroup) === VV && (GV[kV] = FV)
              })), tF(GV) ? (jK._remove(this._groupEntryName(VV)), this._slotState[VV] = {}) : jK._set(this._groupEntryName(VV), GV) && (this._slotState[VV] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(GV, VV)
              })
            }))
          }
        }
        aK._get(II(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const VV of Cy) {
          const GV = jK._parse(this._groupEntryName(VV));
          if (GV && !tF(GV)) {
            const FV = this._slotWriteState(VV);
            FV.persisted = !0, this._mainCarriesGroupKey(VV) || (FV.fingerprint = this._entryFingerprint(GV, VV)), this._groupEntryIsStale(VV, GV) || nf(this.props, GV)
          }
        }
      }
      _mainCarriesGroupKey(VV) {
        return Object.keys(this.props).some((GV => {
          var FV;
          return (null === (FV = Ey(GV)) || void 0 === FV ? void 0 : FV.storageGroup) === VV
        }))
      }
      _groupEntryIsStale(VV, GV) {
        const FV = KI[VV];
        if (!FV) return !1;
        const kV = GV[FV],
          iV = this.props[FV];
        return aF(kV) && aF(iV) && iV > kV
      }
      refreshKey(VV) {
        var GV;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(VV)) return;
        const FV = this._splitStorage ? null === (GV = Ey(VV)) || void 0 === GV ? void 0 : GV.storageGroup : void 0,
          kV = FV ? jK._parse(this._groupEntryName(FV)) : this.mFV._parse(this._name);
        if (kV && VV in kV) this._setProp(VV, kV[VV], !1);
        else {
          if (FV) {
            const GV = this.mFV._parse(this._name);
            if (GV && VV in GV) return void this._setProp(VV, GV[VV], !1)
          }
          this._deleteProp(VV, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const VV = this._saveDebounceMs();
        VV > 0 ? qF(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), VV)) : this._writeNow()
      }
      flush() {
        qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !VV) return;
        VV || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || jI.forEach((VV => this.refreshKey(VV))));
        const GV = !VV && !this._storageMigrationInProgress;
        GV || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const FV = !!GV && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && vf.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(FV && this._crossTabFeatureFlagHandlers.forEach((VV => VV())));
        const kV = this._writeEntry(this.mFV, this._name, this.props, XI);
        "written" === kV && this._rememberCurrentCookieProperties(this.props), "failed" !== kV && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), FV && this._crossTabFeatureFlagHandlers.forEach((VV => VV()))
      }
      _writeNowSplit() {
        const {
          main: VV,
          groups: GV
        } = this._partitionProps(), FV = this._writeEntry(this.mFV, this._name, VV, XI);
        "written" === FV && this._rememberCurrentCookieProperties(VV), "failed" !== FV && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), MI.forEach((VV => {
          var GV;
          (null === (GV = Ey(VV)) || void 0 === GV ? void 0 : GV.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(VV)
        })));
        for (const iV of Cy) {
          var kV;
          const VV = GV[iV];
          if (tF(VV) && !(null === (kV = this._slotState[iV]) || void 0 === kV ? void 0 : kV.persisted)) {
            MI.forEach((VV => {
              var GV;
              (null === (GV = Ey(VV)) || void 0 === GV ? void 0 : GV.storageGroup) === iV && this._pendingCrossTabFeatureFlagChanges.delete(VV)
            }));
            continue
          }
          const FV = this._writeEntry(jK, this._groupEntryName(iV), VV, iV);
          "failed" !== FV && MI.forEach((VV => {
            const GV = Ey(VV);
            (null == GV ? void 0 : GV.storageGroup) !== iV || "written" !== FV && GV.volatile || this._pendingCrossTabFeatureFlagChanges.delete(VV)
          }))
        }
      }
      _partitionProps() {
        const VV = {},
          GV = {
            flags: {},
            surveys: {}
          };
        return Hf(this.props, ((FV, kV) => {
          var iV;
          const lV = null === (iV = Ey(kV)) || void 0 === iV ? void 0 : iV.storageGroup;
          lV ? GV[lV][kV] = FV : VV[kV] = FV
        })), {
          main: VV,
          groups: GV
        }
      }
      _entryFingerprint(VV, GV) {
        if (GV === XI) return JSON.stringify(VV) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const FV = {};
        return Hf(VV, ((VV, GV) => {
          var kV;
          FV[GV] = (null === (kV = Ey(GV)) || void 0 === kV ? void 0 : kV.volatile) ? "__volatile__" : VV
        })), JSON.stringify(FV)
      }
      _writeEntry(VV, GV, FV, kV) {
        const iV = this._slotWriteState(kV);
        if (kV !== XI && !iV.bC && !qF(iV.fingerprint)) return "skipped";
        let lV;
        try {
          if (lV = this._entryFingerprint(FV, kV), lV === iV.fingerprint) return iV.bC = !1, "skipped"
        } catch (VV) {
          lV = void 0
        }
        return VV._set(GV, FV, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (iV.bC = !1, kV !== XI && (iV.persisted = !0), qF(lV) || (iV.fingerprint = lV), this._splitStorageEligible && (iV.storageValue = jK._get(GV)), "written") : (this._config.debug && vf.warn(`failed to persist storage entry "${GV}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: VV = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.mFV._remove(this._name, !1), this.mFV._remove(this._name, !0), !VV && this._ownsSplitStorage)
          for (const GV of Cy) jK._remove(this._groupEntryName(GV));
        VV ? delete this._slotState[XI] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(VV, GV, FV) {
        if (OF(VV)) {
          this.syncCookieProperties(), qF(GV) && (GV = "None"), this._expire_days = qF(FV) ? this._default_expiry : FV;
          let kV = !1;
          if (Hf(VV, ((VV, FV) => {
              this.props.hasOwnProperty(FV) && this.props[FV] !== GV || (this._setProp(FV, VV), kV = !0)
            })), kV) return this.save(), !0
        }
        return !1
      }
      register(VV, GV) {
        if (OF(VV)) {
          this.syncCookieProperties(), this._expire_days = qF(GV) ? this._default_expiry : GV;
          let FV = !1;
          if (Hf(VV, ((GV, kV) => {
              VV.hasOwnProperty(kV) && (this.props[kV] !== GV || OF(GV) || wF(GV)) && (this._setProp(kV, GV), FV = !0)
            })), FV) return this.save(), !0
        }
        return !1
      }
      unregister(VV) {
        this.syncCookieProperties();
        const GV = "string" == typeof VV ? [VV] : VV;
        let FV = !1;
        for (const kV of GV) kV in this.props && (this._deleteProp(kV), FV = !0);
        FV && this.save()
      }
      update_campaign_params() {
        const VV = null == QG ? void 0 : QG.URL;
        if (VV === this._campaign_params_url) return;
        const GV = by(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          FV = !tF(Nf(GV));
        return FV && this.register(GV), this._campaign_params_url = VV, FV ? GV : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const VV = null == QG ? void 0 : QG.referrer;
          return VV ? Qy(VV) : {}
        }())
      }
      update_referrer_info() {
        var VV;
        this.register_once({
          $referrer: kI(),
          $referring_domain: (null == QG ? void 0 : QG.referrer) && (null === (VV = Sy(QG.referrer)) || void 0 === VV ? void 0 : VV.host) || FI
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const VV = iI(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [qG]: this._storesIdentityInCookie ? {
            r: dI(VV.r),
            u: VV.u ? dI(VV.u) : void 0
          } : VV
        }, void 0)
      }
      get_initial_props() {
        const VV = {};
        Hf([tG, OG], (GV => {
          const FV = this.props[GV];
          FV && Hf(FV, (function(GV, FV) {
            VV["$initial_" + jF(FV)] = GV
          }))
        }));
        const GV = this.props[qG];
        if (GV) {
          const FV = function(VV) {
            const GV = lI(VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              FV = {};
            return Hf(GV, (function(VV, GV) {
              FV[`$initial_${jF(GV)}`] = VV
            })), FV
          }(GV, this._config.disable_capture_url_hashes);
          nf(VV, FV)
        }
        return VV
      }
      safe_merge(VV) {
        return Hf(this.props, (function(GV, FV) {
          FV in VV || (VV[FV] = GV)
        })), VV
      }
      update_config(VV, GV, FV) {
        const kV = VV.persistence !== GV.persistence,
          iV = !((VV, GV) => {
            if (VV.length !== GV.length) return !1;
            const FV = [...VV].sort(),
              kV = [...GV].sort();
            return FV.every(((VV, GV) => VV === kV[GV]))
          })(VV.cookie_persisted_properties || [], GV.cookie_persisted_properties || []),
          lV = kV || iV,
          fV = VV.cookieWinsOnConflict !== GV.cookieWinsOnConflict,
          KV = VV.disable_persistence || !!FV,
          yV = !!this._disabled && !KV;
        KV || this._syncCookieProperties(GV, yV), this._config = VV, !KV && (kV || iV || fV) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(wi(wi({}, VV), {}, {
          cookie_persisted_properties: GV.cookie_persisted_properties
        }), yV));
        const IV = lV || fV ? this._buildStorage(VV) : this.mFV;
        this._truncateExistingPersonInfoForCookie();
        const dV = this._resolveSplitStorage(VV),
          XV = lV || dV !== this._splitStorage,
          MV = !KV && (XV || VV.cross_subdomain_cookie !== this._cross_subdomain || VV.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(yV);
        this._storageMigrationInProgress = XV;
        try {
          if (this._default_expiry = this._expire_days = VV.cookie_expiration, this.set_disabled(KV), this.set_cross_subdomain(VV.cross_subdomain_cookie), this.set_secure(VV.secure_cookie), XV) {
            const VV = this.props;
            this.clear(), this.mFV = IV, this._splitStorage = dV, this.props = VV, this.save()
          } else fV && (this.mFV = IV, KV || (delete this._slotState[XI], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, MV && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const VV = this.props[qG];
        if (!this._storesIdentityInCookie || !OF(VV) || "string" != typeof VV.r) return;
        const GV = dI(VV.r),
          FV = "string" == typeof VV.u ? dI(VV.u) : VV.u;
        GV === VV.r && FV === VV.u || this._setProp(qG, wi(wi({}, VV), {}, {
          r: GV,
          u: FV
        }))
      }
      set_disabled(VV) {
        this._disabled = VV, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(VV) {
        VV !== this._cross_subdomain && (this._cross_subdomain = VV, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(VV) {
        VV !== this._secure && (this._secure = VV, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(VV, GV) {
        const FV = this.props.__timers || {};
        FV[VV] = GV, this._setProp(CV, FV), this.save()
      }
      remove_event_timer(VV) {
        const GV = this.props.__timers || {},
          FV = GV[VV];
        return qF(FV) || (delete GV[VV], this._setProp(CV, GV), this.save()), FV
      }
      get_property(VV) {
        return this.props[VV]
      }
      set_property(VV, GV) {
        this._setProp(VV, GV), this.save()
      }
      _setProp(VV, GV) {
        let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kV;
        const iV = this.props[VV];
        this.props[VV] = GV, FV && ("distinct_id" !== VV && "$user_state" !== VV || iV === GV || (this._localIdentityChangePending = !0), RI(VV) && !eI(iV, GV) && this._metaIdentifierChangePending.add(VV), this._markPendingCrossTabFeatureFlagChanges(VV, iV, GV), (null === (kV = Ey(VV)) || void 0 === kV ? void 0 : kV.volatile) || this._markGroupDirty(VV))
      }
      _deleteProp(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[VV], GV && (LI(VV) && this._setCrossTabFeatureFlagChangesPending(VV, !0), RI(VV) && this._metaIdentifierChangePending.add(VV), this._markGroupDirty(VV))
      }
      _markGroupDirty(VV) {
        var GV;
        const FV = null === (GV = Ey(VV)) || void 0 === GV ? void 0 : GV.storageGroup;
        FV && (this._slotWriteState(FV).bC = !0)
      }
      _slotWriteState(VV) {
        return this._slotState[VV] || (this._slotState[VV] = {})
      }
    };
    const oI = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      OI = "events",
      tI = "cancelEvents",
      qI = "popover",
      AI = "api",
      TI = "widget",
      cI = "survey shown",
      pI = "survey dismissed",
      aI = "survey sent",
      BI = "$survey_id",
      mI = "$survey_iteration",
      DI = "$survey_last_seen_date",
      CI = "popover",
      UI = "inline";

    function JI(VV) {
      let GV = !0;
      return {
        dispose() {
          if (GV) {
            GV = !1;
            const FV = VV();
            FV && oF(FV.then) && FV.then(void 0, (() => {}))
          }
        }
      }
    }
    const EI = "product tour shown",
      uI = "$product_tour_last_seen_date",
      rI = "$product_tour_type",
      ZI = Sf("[RateLimiter]");
    var WI = class {
      constructor(VV) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = VV => {
          const GV = VV.text;
          if (GV && GV.length) try {
            (JSON.parse(GV).quota_limited || []).forEach((VV => {
              ZI.info(`${VV||"events"} is quota limited.`), this.serverLimits[VV] = (new Date).getTime() + 6e4
            }))
          } catch (VV) {
            return void ZI.warn(`could not rate limit - continuing. Error: "${null==VV?void 0:VV.message}"`, {
              text: GV
            })
          }
        }, this.instance = VV, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var VV;
        return (null === (VV = this.instance.config.rate_limiting) || void 0 === VV ? void 0 : VV.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var VV;
        return Math.max((null === (VV = this.instance.config.rate_limiting) || void 0 === VV ? void 0 : VV.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var GV, FV, kV;
        const {
          captureEventsBurstLimit: iV,
          captureEventsPerSecond: lV
        } = this, fV = (new Date).getTime(), KV = null !== (GV = null === (FV = this.instance.persistence) || void 0 === FV ? void 0 : FV.get_property("$capture_rate_limit")) && void 0 !== GV ? GV : {
          tokens: iV,
          last: fV
        };
        KV.tokens += (fV - KV.last) / 1e3 * lV, KV.last = fV, KV.tokens > iV && (KV.tokens = iV);
        const yV = 1 > KV.tokens;
        if (yV || VV || (KV.tokens = Math.max(0, KV.tokens - 1)), yV && !VV) {
          const VV = (aF(KV.dropped) ? KV.dropped : 0) + 1;
          KV.dropped = VV, !this.lastEventRateLimited && this._captureWarning(VV) && (KV.dropped = 0)
        }
        return this.lastEventRateLimited = yV, null === (kV = this.instance.persistence) || void 0 === kV || kV.set_property("$capture_rate_limit", KV), {
          isRateLimited: yV,
          remainingTokens: KV.tokens
        }
      }
      _isPropertyAllowed(VV) {
        const GV = this.instance.config.property_denylist;
        return !wF(GV) || !GV.includes(VV)
      }
      _triggeringPage() {
        var VV;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == VF ? void 0 : VF.pathname)) return `${null!==(VV=VF.origin)&&void 0!==VV?VV:""}${VF.pathname}`
      }
      _captureWarning(VV) {
        var GV, FV;
        const {
          captureEventsBurstLimit: kV,
          captureEventsPerSecond: iV
        } = this, lV = this._triggeringPage(), fV = this._isPropertyAllowed("$session_id") ? null === (GV = (FV = this.instance).get_session_id) || void 0 === GV ? void 0 : GV.call(FV) : void 0, KV = [`${VV} event(s) dropped since the last warning`, lV ? `triggered on ${lV}` : void 0, fV ? `session ${fV}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${KV}. Config is set to ${iV} events per second and ${kV} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(VV) {
        const GV = this.serverLimits[VV || "events"] || !1;
        return !1 !== GV && (new Date).getTime() < GV
      }
    };
    const vI = Sf("[RemoteConfig]");
    var SI = class {
      constructor(VV) {
        this._instance = VV
      }
      get remoteConfig() {
        var VV;
        return null === (VV = KF._POSTHOG_REMOTE_CONFIG) || void 0 === VV || null === (VV = VV[this._instance.config.token]) || void 0 === VV ? void 0 : VV.config
      }
      _loadRemoteConfigJs(VV) {
        var GV, FV, kV;
        (null === (GV = KF.__PosthogExtensions__) || void 0 === GV ? void 0 : GV.loadExternalDependency) ? null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (kV = FV.loadExternalDependency) || void 0 === kV || kV.call(FV, this._instance, "remote-config", (() => VV(this.remoteConfig))): VV()
      }
      _loadRemoteConfigJSON(VV) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: VV
        })
      }
      load() {
        try {
          if (this.remoteConfig) return vI.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void vI.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((VV => {
            if (!VV) return vI.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((VV => {
              this._onRemoteConfig(VV.json, VV)
            }));
            this._onRemoteConfig(VV)
          }))
        } catch (kV) {
          vI.error("Error loading remote config", kV), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(VV, GV) {
        !VV && GV && (0 === GV.statusCode ? GV.error || vI.warn("Failed to fetch remote config from PostHog.") : vI.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(VV ? {
            ok: !0,
            config: VV
          } : {
            ok: !1
          })
        } catch (VV) {
          vI.error("Error applying remote config", VV)
        }
        if (!1 !== (null == VV ? void 0 : VV.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var FV;
          null === (FV = this._instance.featureFlags) || void 0 === FV || FV.ensureFlagsLoaded()
        } catch (VV) {
          vI.error("Error loading feature flags", VV)
        }
      }
    };
    var PI = Uint8Array,
      HI = Uint16Array,
      nI = Uint32Array,
      xI = new PI([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      sI = new PI([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      NI = new PI([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      zI = function(VV, GV) {
        for (var FV = new HI(31), kV = 0; 31 > kV; ++kV) FV[kV] = GV += 1 << VV[kV - 1];
        var iV = new nI(FV[30]);
        for (kV = 1; 30 > kV; ++kV)
          for (var lV = FV[kV]; FV[kV + 1] > lV; ++lV) iV[lV] = lV - FV[kV] << 5 | kV;
        return [FV, iV]
      },
      bI = zI(xI, 2),
      hI = bI[1];
    bI[0][28] = 258, hI[258] = 28;
    for (var QI = zI(sI, 0)[1], Vd = new HI(32768), Gd = 0; 32768 > Gd; ++Gd) {
      var Fd = (43690 & Gd) >>> 1 | (21845 & Gd) << 1;
      Vd[Gd] = ((65280 & (Fd = (61680 & (Fd = (52428 & Fd) >>> 2 | (13107 & Fd) << 2)) >>> 4 | (3855 & Fd) << 4)) >>> 8 | (255 & Fd) << 8) >>> 1
    }
    var kd = function(VV, GV, FV) {
        for (var kV = VV.length, iV = 0, lV = new HI(GV); kV > iV; ++iV) ++lV[VV[iV] - 1];
        var fV, KV = new HI(GV);
        for (iV = 0; GV > iV; ++iV) KV[iV] = KV[iV - 1] + lV[iV - 1] << 1;
        if (FV) {
          fV = new HI(1 << GV);
          var yV = 15 - GV;
          for (iV = 0; kV > iV; ++iV)
            if (VV[iV])
              for (var IV = iV << 4 | VV[iV], dV = GV - VV[iV], XV = KV[VV[iV] - 1]++ << dV, MV = XV | (1 << dV) - 1; MV >= XV; ++XV) fV[Vd[XV] >>> yV] = IV
        } else
          for (fV = new HI(kV), iV = 0; kV > iV; ++iV) fV[iV] = Vd[KV[VV[iV] - 1]++] >>> 15 - VV[iV];
        return fV
      },
      ld = new PI(288);
    for (Gd = 0; 144 > Gd; ++Gd) ld[Gd] = 8;
    for (Gd = 144; 256 > Gd; ++Gd) ld[Gd] = 9;
    for (Gd = 256; 280 > Gd; ++Gd) ld[Gd] = 7;
    for (Gd = 280; 288 > Gd; ++Gd) ld[Gd] = 8;
    var fd = new PI(32);
    for (Gd = 0; 32 > Gd; ++Gd) fd[Gd] = 5;
    var Kd = kd(ld, 9, 0),
      yd = kd(fd, 5, 0),
      Id = function(VV) {
        return (VV / 8 | 0) + (7 & VV && 1)
      },
      dd = function(VV, GV, FV) {
        (null == GV || 0 > GV) && (GV = 0), (null == FV || FV > VV.length) && (FV = VV.length);
        var kV = new(VV instanceof HI ? HI : VV instanceof nI ? nI : PI)(FV - GV);
        return kV.set(VV.subarray(GV, FV)), kV
      },
      Xd = function(VV, GV, FV) {
        var kV = GV / 8 | 0;
        VV[kV] |= FV <<= 7 & GV, VV[kV + 1] |= FV >>> 8
      },
      Md = function(VV, GV, FV) {
        var kV = GV / 8 | 0;
        VV[kV] |= FV <<= 7 & GV, VV[kV + 1] |= FV >>> 8, VV[kV + 2] |= FV >>> 16
      },
      Ld = function(VV, GV) {
        for (var FV = [], kV = 0; VV.length > kV; ++kV) VV[kV] && FV.push({
          s: kV,
          f: VV[kV]
        });
        var iV = FV.length,
          lV = FV.slice();
        if (!iV) return [new PI(0), 0];
        if (1 == iV) {
          var fV = new PI(FV[0].s + 1);
          return fV[FV[0].s] = 1, [fV, 1]
        }
        FV.sort((function(VV, GV) {
          return VV.f - GV.f
        })), FV.push({
          s: -1,
          f: 25001
        });
        var KV = FV[0],
          yV = FV[1],
          IV = 0,
          dV = 1,
          XV = 2;
        for (FV[0] = {
            s: -1,
            f: KV.f + yV.f,
            l: KV,
            r: yV
          }; dV != iV - 1;) KV = FV[FV[XV].f > FV[IV].f ? IV++ : XV++], yV = FV[IV != dV && FV[XV].f > FV[IV].f ? IV++ : XV++], FV[dV++] = {
          s: -1,
          f: KV.f + yV.f,
          l: KV,
          r: yV
        };
        var MV = lV[0].s;
        for (kV = 1; iV > kV; ++kV) lV[kV].s > MV && (MV = lV[kV].s);
        var LV = new HI(MV + 1),
          jV = jd(FV[dV - 1], LV, 0);
        if (jV > GV) {
          kV = 0;
          var RV = 0,
            eV = jV - GV,
            gV = 1 << eV;
          for (lV.sort((function(VV, GV) {
              return LV[GV.s] - LV[VV.s] || VV.f - GV.f
            })); iV > kV; ++kV) {
            var YV = lV[kV].s;
            if (GV >= LV[YV]) break;
            RV += gV - (1 << jV - LV[YV]), LV[YV] = GV
          }
          for (RV >>>= eV; RV > 0;) {
            var wV = lV[kV].s;
            GV > LV[wV] ? RV -= 1 << GV - LV[wV]++ - 1 : ++kV
          }
          for (; kV >= 0 && RV; --kV) {
            var oV = lV[kV].s;
            LV[oV] == GV && (--LV[oV], ++RV)
          }
          jV = GV
        }
        return [new PI(LV), jV]
      },
      jd = function(VV, GV, FV) {
        return -1 == VV.s ? Math.max(jd(VV.l, GV, FV + 1), jd(VV.r, GV, FV + 1)) : GV[VV.s] = FV
      },
      Rd = function(VV) {
        for (var GV = VV.length; GV && !VV[--GV];);
        for (var FV = new HI(++GV), kV = 0, iV = VV[0], lV = 1, fV = function(VV) {
            FV[kV++] = VV
          }, KV = 1; GV >= KV; ++KV)
          if (VV[KV] == iV && KV != GV) ++lV;
          else {
            if (!iV && lV > 2) {
              for (; lV > 138; lV -= 138) fV(32754);
              lV > 2 && (fV(lV > 10 ? lV - 11 << 5 | 28690 : lV - 3 << 5 | 12305), lV = 0)
            } else if (lV > 3) {
              for (fV(iV), --lV; lV > 6; lV -= 6) fV(8304);
              lV > 2 && (fV(lV - 3 << 5 | 8208), lV = 0)
            }
            for (; lV--;) fV(iV);
            lV = 1, iV = VV[KV]
          } return [FV.subarray(0, kV), GV]
      },
      ed = function(VV, GV) {
        for (var FV = 0, kV = 0; GV.length > kV; ++kV) FV += VV[kV] * GV[kV];
        return FV
      },
      gd = function(VV, GV, FV) {
        var kV = FV.length,
          iV = Id(GV + 2);
        VV[iV] = 255 & kV, VV[iV + 1] = kV >>> 8, VV[iV + 2] = 255 ^ VV[iV], VV[iV + 3] = 255 ^ VV[iV + 1];
        for (var lV = 0; kV > lV; ++lV) VV[iV + lV + 4] = FV[lV];
        return 8 * (iV + 4 + kV)
      },
      Yd = function(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV) {
        Xd(GV, dV++, FV), ++iV[256];
        for (var XV = Ld(iV, 15), MV = XV[0], LV = XV[1], jV = Ld(lV, 15), RV = jV[0], eV = jV[1], gV = Rd(MV), YV = gV[0], wV = gV[1], oV = Rd(RV), OV = oV[0], tV = oV[1], qV = new HI(19), AV = 0; YV.length > AV; ++AV) qV[31 & YV[AV]]++;
        for (AV = 0; OV.length > AV; ++AV) qV[31 & OV[AV]]++;
        for (var TV = Ld(qV, 7), cV = TV[0], pV = TV[1], aV = 19; aV > 4 && !cV[NI[aV - 1]]; --aV);
        var BV, mV, DV, CV, UV = IV + 5 << 3,
          JV = ed(iV, ld) + ed(lV, fd) + fV,
          EV = ed(iV, MV) + ed(lV, RV) + fV + 14 + 3 * aV + ed(qV, cV) + (2 * qV[16] + 3 * qV[17] + 7 * qV[18]);
        if (JV >= UV && EV >= UV) return gd(GV, dV, VV.subarray(yV, yV + IV));
        if (Xd(GV, dV, 1 + (JV > EV)), dV += 2, JV > EV) {
          BV = kd(MV, LV, 0), mV = MV, DV = kd(RV, eV, 0), CV = RV;
          var uV = kd(cV, pV, 0);
          for (Xd(GV, dV, wV - 257), Xd(GV, dV + 5, tV - 1), Xd(GV, dV + 10, aV - 4), dV += 14, AV = 0; aV > AV; ++AV) Xd(GV, dV + 3 * AV, cV[NI[AV]]);
          dV += 3 * aV;
          for (var rV = [YV, OV], ZV = 0; 2 > ZV; ++ZV) {
            var WV = rV[ZV];
            for (AV = 0; WV.length > AV; ++AV) Xd(GV, dV, uV[vV = 31 & WV[AV]]), dV += cV[vV], vV > 15 && (Xd(GV, dV, WV[AV] >>> 5 & 127), dV += WV[AV] >>> 12)
          }
        } else BV = Kd, mV = ld, DV = yd, CV = fd;
        for (AV = 0; KV > AV; ++AV)
          if (kV[AV] > 255) {
            var vV;
            Md(GV, dV, BV[257 + (vV = kV[AV] >>> 18 & 31)]), dV += mV[vV + 257], vV > 7 && (Xd(GV, dV, kV[AV] >>> 23 & 31), dV += xI[vV]);
            var SV = 31 & kV[AV];
            Md(GV, dV, DV[SV]), dV += CV[SV], SV > 3 && (Md(GV, dV, kV[AV] >>> 5 & 8191), dV += sI[SV])
          } else Md(GV, dV, BV[kV[AV]]), dV += mV[kV[AV]];
        return Md(GV, dV, BV[256]), dV + mV[256]
      },
      wd = new nI([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      od = (new PI(0), function() {
        for (var VV = new nI(256), GV = 0; 256 > GV; ++GV) {
          for (var FV = GV, kV = 9; --kV;) FV = (1 & FV && 3988292384) ^ FV >>> 1;
          VV[GV] = FV
        }
        return VV
      }()),
      Od = function(VV, GV, FV) {
        for (; FV; ++GV) VV[GV] = FV, FV >>>= 8
      };
    const td = !!FF || !!GF,
      qd = new WeakMap,
      Ad = "text/plain";
    let Td = 0,
      cd = !1;
    const pd = (VV, GV) => {
        const [FV, kV] = VV.split("#"), [iV, lV] = FV.split("?");
        if (!lV) return VV;
        const fV = lV.split("&").filter((VV => VV.split("=")[0] !== GV)).join("&");
        return `${iV}${fV?`?${fV}`:""}${kV?`#${kV}`:""}`
      },
      Bd = function(VV, GV) {
        let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kV;
        const [iV, lV] = VV.split("?"), fV = wi({}, GV), KV = null !== (kV = null == lV ? void 0 : lV.split("&").map((VV => {
          var GV;
          const [kV, iV] = VV.split("="), lV = FV && null !== (GV = fV[kV]) && void 0 !== GV ? GV : iV;
          return delete fV[kV], `${kV}=${lV}`
        }))) && void 0 !== kV ? kV : [], yV = function(VV) {
          let GV, FV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const iV = [];
          return Hf(VV, (function(VV, kV) {
            qF(VV) || qF(kV) || "undefined" === kV || (GV = encodeURIComponent((VV => VV instanceof File)(VV) ? VV.name : VV.toString()), FV = encodeURIComponent(kV), iV[iV.length] = FV + "=" + GV)
          })), iV.join(kV)
        }(fV);
        return yV && KV.push(yV), KV.length > 0 ? `${iV}?${KV.join("&")}` : iV
      },
      md = VV => {
        if (VV._encodedBody) return VV._encodedBody;
        const {
          data: GV,
          compression: FV
        } = VV;
        if (!GV) return;
        if (FV === oI.GZipJS) {
          const VV = function(VV, GV) {
            void 0 === GV && (GV = {});
            var FV = function() {
                var VV = 4294967295;
                return {
                  p(GV) {
                    for (var FV = VV, kV = 0; GV.length > kV; ++kV) FV = od[255 & FV ^ GV[kV]] ^ FV >>> 8;
                    VV = FV
                  },
                  d: () => 4294967295 ^ VV
                }
              }(),
              kV = VV.length;
            FV.p(VV);
            var iV, lV, fV, KV, yV = (KV = 10 + ((iV = GV).filename && iV.filename.length + 1 || 0), function(VV, GV, FV, kV, iV, lV) {
                var fV = VV.length,
                  KV = new PI(kV + fV + 5 * (1 + Math.floor(fV / 7e3)) + 8),
                  yV = KV.subarray(kV, KV.length - 8),
                  IV = 0;
                if (!GV || 8 > fV)
                  for (var dV = 0; fV >= dV; dV += 65535) {
                    var XV = dV + 65535;
                    fV > XV ? IV = gd(yV, IV, VV.subarray(dV, XV)) : (yV[dV] = lV, IV = gd(yV, IV, VV.subarray(dV, fV)))
                  } else {
                    for (var MV = wd[GV - 1], LV = MV >>> 13, jV = 8191 & MV, RV = (1 << FV) - 1, eV = new HI(32768), gV = new HI(RV + 1), YV = Math.ceil(FV / 3), wV = 2 * YV, oV = function(GV) {
                        return (VV[GV] ^ VV[GV + 1] << YV ^ VV[GV + 2] << wV) & RV
                      }, OV = new nI(25e3), tV = new HI(288), qV = new HI(32), AV = 0, TV = 0, cV = (dV = 0, 0), pV = 0, aV = 0; fV > dV; ++dV) {
                      var BV = oV(dV),
                        mV = 32767 & dV,
                        DV = gV[BV];
                      if (eV[mV] = DV, gV[BV] = mV, dV >= pV) {
                        var CV = fV - dV;
                        if ((AV > 7e3 || cV > 24576) && CV > 423) {
                          IV = Yd(VV, yV, 0, OV, tV, qV, TV, cV, aV, dV - aV, IV), cV = AV = TV = 0, aV = dV;
                          for (var UV = 0; 286 > UV; ++UV) tV[UV] = 0;
                          for (UV = 0; 30 > UV; ++UV) qV[UV] = 0
                        }
                        var JV = 2,
                          EV = 0,
                          uV = jV,
                          rV = mV - DV & 32767;
                        if (CV > 2 && BV == oV(dV - rV))
                          for (var ZV = Math.min(LV, CV) - 1, WV = Math.min(32767, dV), vV = Math.min(258, CV); WV >= rV && --uV && mV != DV;) {
                            if (VV[dV + JV] == VV[dV + JV - rV]) {
                              for (var SV = 0; vV > SV && VV[dV + SV] == VV[dV + SV - rV]; ++SV);
                              if (SV > JV) {
                                if (JV = SV, EV = rV, SV > ZV) break;
                                var PV = Math.min(rV, SV - 2),
                                  HV = 0;
                                for (UV = 0; PV > UV; ++UV) {
                                  var nV = dV - rV + UV + 32768 & 32767,
                                    xV = nV - eV[nV] + 32768 & 32767;
                                  xV > HV && (HV = xV, DV = nV)
                                }
                              }
                            }
                            rV += (mV = DV) - (DV = eV[mV]) + 32768 & 32767
                          }
                        if (EV) {
                          OV[cV++] = 268435456 | hI[JV] << 18 | QI[EV];
                          var sV = 31 & hI[JV],
                            NV = 31 & QI[EV];
                          TV += xI[sV] + sI[NV], ++tV[257 + sV], ++qV[NV], pV = dV + JV, ++AV
                        } else OV[cV++] = VV[dV], ++tV[VV[dV]]
                      }
                    }
                    IV = Yd(VV, yV, lV, OV, tV, qV, TV, cV, aV, dV - aV, IV)
                  }
                return dd(KV, 0, kV + Id(IV) + 8)
              }(lV = VV, null == (fV = GV).level ? 6 : fV.level, null == fV.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(lV.length)))) : 12 + fV.mem, KV, 0, !0)),
              IV = yV.length;
            return function(VV, GV) {
              var FV = GV.filename;
              if (VV[0] = 31, VV[1] = 139, VV[2] = 8, VV[8] = 2 > GV.level ? 4 : 9 == GV.level ? 2 : 0, VV[9] = 3, 0 != GV.mtime && Od(VV, 4, Math.floor(new Date(GV.mtime || Date.now()) / 1e3)), FV) {
                VV[3] = 8;
                for (var kV = 0; FV.length >= kV; ++kV) VV[kV + 10] = FV.charCodeAt(kV)
              }
            }(yV, GV), Od(yV, IV - 8, FV.d()), Od(yV, IV - 4, kV), yV
          }(function(VV) {
            var GV = VV.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(VV);
            for (var FV = new PI(VV.length + (VV.length >>> 1)), kV = 0, iV = function(VV) {
                FV[kV++] = VV
              }, lV = 0; GV > lV; ++lV) {
              if (kV + 5 > FV.length) {
                var fV = new PI(kV + 8 + (GV - lV << 1));
                fV.set(FV), FV = fV
              }
              var KV = VV.charCodeAt(lV);
              128 > KV ? iV(KV) : 2048 > KV ? (iV(192 | KV >>> 6), iV(128 | 63 & KV)) : KV > 55295 && 57344 > KV ? (iV(240 | (KV = 65536 + (1047552 & KV) | 1023 & VV.charCodeAt(++lV)) >>> 18), iV(128 | KV >>> 12 & 63), iV(128 | KV >>> 6 & 63), iV(128 | 63 & KV)) : (iV(224 | KV >>> 12), iV(128 | KV >>> 6 & 63), iV(128 | 63 & KV))
            }
            return dd(FV, 0, kV)
          }(vy(GV)), {
            mtime: 0
          });
          return {
            contentType: Ad,
            body: VV.buffer.slice(VV.byteOffset, VV.byteOffset + VV.byteLength),
            estimatedSize: VV.byteLength
          }
        }
        if (FV === oI.Base64) {
          const VV = function(VV) {
              return VV ? btoa(encodeURIComponent(VV).replace(/%([0-9A-F]{2})/g, ((VV, GV) => String.fromCharCode(parseInt(GV, 16))))) : VV
            }(vy(GV)),
            FV = (VV => "data=" + encodeURIComponent("string" == typeof VV ? VV : vy(VV)))(VV);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: FV,
            estimatedSize: new Blob([FV]).size
          }
        }
        const kV = vy(GV);
        return {
          contentType: "application/json",
          body: kV,
          estimatedSize: new Blob([kV]).size
        }
      },
      Dd = VV => {
        const GV = () => "sendBeacon" === VV.transport ? {
          url: Bd(VV.url, {
            compression: oI.Base64
          }),
          encodedBody: md(wi(wi({}, VV), {}, {
            compression: oI.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: pd(VV.url, "compression"),
          encodedBody: md(wi(wi({}, VV), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let FV;
        try {
          FV = md(VV)
        } catch (FV) {
          if (Ol(VV.compression, Py(VV.url, "compression"))) return vf.error("Failed to gzip request body, sending uncompressed payload", FV), GV();
          throw FV
        }
        return FV && Ol(VV.compression, Py(VV.url, "compression")) && !((kV = FV.body) instanceof ArrayBuffer ? ol(new Uint8Array(kV)) : ArrayBuffer.isView(kV) && ol(new Uint8Array(kV.buffer, kV.byteOffset, kV.byteLength))) ? (cd = !0, GV()) : {
          url: VV.url,
          encodedBody: FV
        };
        var kV
      },
      Cd = VV => {
        try {
          return Dd(VV)
        } catch (lV) {
          var GV;
          return vf.error(lV), void(null === (GV = VV.callback) || void 0 === GV || GV.call(VV, {
            statusCode: 0,
            error: lV
          }))
        }
      },
      Ud = function() {
        var VV = PF((function*(VV) {
          const GV = yield function(VV) {
            return pl.apply(this, arguments)
          }(vy(VV.data), lV.DEBUG, {
            rethrow: !0
          });
          if (!GV) return VV;
          const FV = yield GV.arrayBuffer();
          return wi(wi({}, VV), {}, {
            _encodedBody: {
              contentType: Ad,
              body: FV,
              estimatedSize: FV.byteLength
            }
          })
        }));
        return function(GV) {
          return VV.apply(this, arguments)
        }
      }(),
      Jd = /Failed to fetch|NetworkError|Load failed/i,
      Ed = VV => "TypeError" === (null == VV ? void 0 : VV.name) && Jd.test((null == VV ? void 0 : VV.message) || ""),
      ud = VV => {
        try {
          const GV = function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof VV || !VV) return;
            const FV = VV.trim(),
              kV = /^\d+\s*,/.test(FV) ? FV.slice(0, FV.indexOf(",")).trim() : FV;
            if (/^\d+$/.test(kV)) {
              const VV = 1e3 * Math.min(Number(kV), 300);
              return VV > 0 ? VV : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(kV)) return;
            const iV = /^\w{3} \w{3} /.test(kV) ? kV + " GMT" : kV,
              lV = Date.parse(iV) - GV;
            return Number.isFinite(lV) && lV > 0 ? Math.min(lV, fi) : void 0
          }(VV());
          return qF(GV) ? void 0 : Math.min(GV, 3e4)
        } catch (VV) {
          return
        }
      },
      rd = VV => {
        const GV = Cd(VV);
        if (!GV) return;
        const FV = new FF;
        qd.set(FV, !0);
        const {
          url: kV,
          encodedBody: iV
        } = GV;
        FV.open(VV.method || "GET", kV, !0);
        const {
          contentType: lV,
          body: fV
        } = null != iV ? iV : {};
        Hf(VV.headers, (function(VV, GV) {
          FV.setRequestHeader(GV, VV)
        })), lV && FV.setRequestHeader("Content-Type", lV), VV.timeout && (FV.timeout = VV.timeout), FV.onreadystatechange = () => {
          if (4 === FV.readyState) {
            var GV;
            const kV = {
              statusCode: FV.status,
              text: FV.responseText
            };
            if (200 === FV.status) try {
              kV.json = JSON.parse(FV.responseText)
            } catch (VV) {}
            null === (GV = VV.callback) || void 0 === GV || GV.call(VV, kV, ud((() => FV.getResponseHeader("Retry-After"))))
          }
        }, FV.send(fV)
      },
      Zd = VV => {
        const GV = Cd(VV);
        if (!GV) return;
        const {
          url: FV,
          encodedBody: kV
        } = GV, {
          contentType: iV,
          body: lV,
          estimatedSize: fV
        } = null != kV ? kV : {}, KV = new Headers;
        Hf(VV.headers, (function(VV, GV) {
          KV.append(GV, VV)
        })), iV && KV.append("Content-Type", iV);
        let yV = null,
          IV = !1;
        if (kF) {
          const GV = new kF;
          yV = {
            signal: GV.signal,
            timeout: setTimeout((() => {
              IV = !0;
              try {
                GV.abort(di("AbortError", "PostHog request timed out" + ((FV = VV.timeout) ? ` after ${FV}ms` : "")))
              } catch (VV) {
                XV(VV)
              }
              var FV
            }), VV.timeout)
          }
        }
        let dV = !1;
        const XV = GV => {
          var FV;
          dV || (dV = !0, IV && "AbortError" === (null == GV ? void 0 : GV.name) || Ed(GV) ? vf.warn(GV) : vf.error(GV), null === (FV = VV.callback) || void 0 === FV || FV.call(VV, {
            statusCode: 0,
            error: GV
          }))
        };
        let MV = 0;
        const LV = () => {
          Td -= MV, MV = 0, yV && clearTimeout(yV.timeout)
        };
        try {
          const GV = wi({
              method: (null == VV ? void 0 : VV.method) || "GET",
              headers: KV,
              referrerPolicy: "strict-origin",
              body: lV,
              signal: null == yV ? void 0 : yV.signal
            }, VV.fetchOptions),
            kV = null != fV ? fV : qF(lV) ? 0 : void 0;
          GV.keepalive = "POST" === GV.method && !VV._keepaliveDisabled && !1 !== GV.keepalive && GV.body === lV && !qF(kV) && kV >= 0 && 52428.8 > Td + kV, GV.keepalive && (MV = kV, Td += MV), GF(FV, GV).then((GV => GV.text().then((FV => {
            var kV;
            if (dV) return;
            const iV = {
              statusCode: GV.status,
              text: FV
            };
            if (200 === GV.status) try {
              iV.json = JSON.parse(FV)
            } catch (VV) {
              vf.error(VV)
            }
            dV = !0, LV(), null === (kV = VV.callback) || void 0 === kV || kV.call(VV, iV, ud((() => GV.headers.get("Retry-After"))))
          })))).catch((VV => {
            LV(), XV(VV)
          })).finally(LV)
        } catch (VV) {
          LV(), XV(VV)
        }
      },
      Wd = VV => {
        try {
          var GV;
          const {
            url: FV,
            encodedBody: kV
          } = Dd(VV), {
            contentType: iV,
            body: lV,
            estimatedSize: fV
          } = null != kV ? kV : {};
          if (!lV) return;
          const KV = lV instanceof Blob ? lV : new Blob([lV], {
            type: iV
          });
          if (hG.sendBeacon(FV, KV)) return;
          const yV = wF(VV.data) ? VV.data : null === (GV = VV.data) || void 0 === GV ? void 0 : GV.batch;
          if (wF(yV) && yV.length > 1 && (null != fV ? fV : 0) > 16384) {
            const GV = Math.ceil(yV.length / 2),
              FV = GV => wF(VV.data) ? GV : wi(wi({}, VV.data), {}, {
                batch: GV
              });
            return Wd(wi(wi({}, VV), {}, {
              data: FV(yV.slice(0, GV))
            })), void Wd(wi(wi({}, VV), {}, {
              data: FV(yV.slice(GV))
            }))
          }
          vf.warn(`Beacon of ~${null!=fV?fV:0} bytes was rejected by the browser, falling back to ${GF?"fetch":"XHR"}`), GF ? Zd(wi(wi({}, VV), {}, {
            _keepaliveDisabled: !0
          })) : rd(VV)
        } catch (VV) {
          vf.warn("Beacon send failed", VV)
        }
      },
      vd = (VV, GV, FV, kV) => {
        const iV = "query" === kV ? "POST" === GV ? "sent_at" : "_" : void 0;
        return Bd(FV === oI.GZipJS ? pd(VV, "compression") : VV, wi(wi({}, iV ? {
          [iV]: Date.now().toString()
        } : {}), FV === oI.GZipJS ? {} : {
          compression: FV
        }))
      },
      Sd = (() => {
        const VV = [];
        return GF && VV.push({
          transport: "fetch",
          method: Zd
        }), FF && VV.push({
          transport: "XHR",
          method: rd
        }), (null == hG ? void 0 : hG.sendBeacon) && VV.push({
          transport: "sendBeacon",
          method: Wd
        }), VV
      })();
    let Pd = !td && -1 === (null == lF ? void 0 : lF.indexOf("MSIE")) && -1 === (null == lF ? void 0 : lF.indexOf("Mozilla"));

    function Hd(VV, GV, FV) {
      var kV, iV, lV;
      FV && (GV = wi(wi({}, GV), {}, {
        callback: VV => FV(VV)
      })), VV.__loaded ? Pd ? VV.__request_queue.push(GV) : VV.rateLimiter.isServerRateLimited(GV.batchKey) ? GV.fireCallbackOnDrop && (null === (iV = GV.callback) || void 0 === iV || iV.call(GV, {
        statusCode: 429
      })) : (GV.transport = GV.transport || VV.config.api_transport, GV.headers = wi(wi({}, VV.config.request_headers), GV.headers), GV.compression = "best-available" === GV.compression ? null !== (kV = VV.compression) && void 0 !== kV ? kV : GV.compressionFallback : GV.compression, (qF(VV.config.disable_beacon) ? VV.config.__preview_disable_beacon : VV.config.disable_beacon) && (GV.disableTransport = ["sendBeacon"]), GV.fetchOptions = GV.fetchOptions || VV.config.fetch_options, ((VV, GV) => {
        var FV, kV, iV;
        const lV = wi(wi({}, VV), {}, {
          callback: null != GV ? GV : GV => {
            var FV;
            return null === (FV = VV.callback) || void 0 === FV ? void 0 : FV.call(VV, GV)
          }
        });
        lV.timeout = lV.timeout || 6e4;
        const fV = null !== (FV = lV.transport) && void 0 !== FV ? FV : "fetch";
        "sendBeacon" === fV && qF(lV.compression) && lV.data && (lV.compression = oI.Base64), "POST" === lV.method && lV.data && ("capture-body" === lV.timestampMode ? lV.data = (VV => {
          var GV, FV;
          const kV = (wF(VV) ? VV : [VV]).map((VV => wi(wi({}, VV), VV.timestamp instanceof Date && !isNaN(VV.timestamp.getTime()) ? {
              timestamp: VV.timestamp.toISOString()
            } : {}))),
            iV = kV[0];
          return {
            api_key: null !== (GV = null == iV || null === (FV = iV.properties) || void 0 === FV ? void 0 : FV.token) && void 0 !== GV ? GV : null == iV ? void 0 : iV.token,
            batch: kV,
            sent_at: (new Date).toISOString()
          }
        })(lV.data) : "body" === lV.timestampMode && (lV.data = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return wF(VV) ? VV.map((VV => wi(wi({}, VV), {}, {
            sent_at: GV
          }))) : wi(wi({}, VV), {}, {
            sent_at: GV
          })
        }(lV.data))), lV.url = vd(lV.url, lV.method, lV.compression, lV.timestampMode);
        const KV = Sd.filter((VV => !lV.disableTransport || !VV.transport || !lV.disableTransport.includes(VV.transport))),
          yV = null !== (kV = null === (iV = function(VV, GV) {
            for (let FV = 0; VV.length > FV; FV++)
              if (GV(VV[FV])) return VV[FV]
          }(KV, (VV => VV.transport === fV))) || void 0 === iV ? void 0 : iV.method) && void 0 !== kV ? kV : KV[0].method;
        if (!yV) throw new Error("No available transport method");
        const IV = VV => {
          try {
            yV(VV)
          } catch (VV) {
            var GV;
            Ed(VV) ? vf.warn(VV) : vf.error(VV), null === (GV = lV.callback) || void 0 === GV || GV.call(lV, {
              statusCode: 0,
              error: VV
            })
          }
        };
        "sendBeacon" !== fV && !lV.preferSyncCompression && lV.data && lV.compression === oI.GZipJS && iF && "undefined" != typeof Promise && !cd ? Ud(lV).then((VV => {
          IV(VV)
        })).catch((GV => {
          if (tl(GV)) return cd = !0, void IV(wi(wi({}, lV), {}, {
            compression: void 0,
            url: vd(VV.url, VV.method, void 0, VV.timestampMode)
          }));
          (VV => {
            if (!VV || "object" != typeof VV) return !1;
            const GV = "name" in VV ? String(VV.name) : "";
            return tl(VV) || GV === wl
          })(GV) && (cd = !0), IV(lV)
        })) : IV(lV)
      })(GV, ((kV, iV) => {
        var lV, fV, KV;
        VV.rateLimiter.checkForLimiting(kV), 400 > kV.statusCode || null === (lV = (fV = VV.config).on_request_error) || void 0 === lV || lV.call(fV, kV), FV ? FV(kV, iV) : null === (KV = GV.callback) || void 0 === KV || KV.call(GV, kV)
      }))) : GV.fireCallbackOnDrop && (null === (lV = GV.callback) || void 0 === lV || lV.call(GV, {
        statusCode: 0
      }))
    }
    var nd = class {
      constructor(VV, GV) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = sF((null == GV ? void 0 : GV.flush_interval_ms) || 3e3, 250, 5e3, vf.createLogger("flush interval"), 3e3), this._sendRequest = VV
      }
      enqueue(VV) {
        this._queue.push(VV), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const VV = this._queue.length > 0 ? this._formatQueue() : {},
          GV = Object.values(VV);
        [...GV.filter((VV => 0 === VV.url.indexOf("/e"))), ...GV.filter((VV => 0 !== VV.url.indexOf("/e")))].map((VV => {
          this._sendRequestSafely(wi(wi({}, VV), {}, {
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
          const VV = this._formatQueue();
          for (const GV in VV) this._sendRequestSafely(VV[GV])
        }
      }
      _sendRequestSafely(VV, GV) {
        try {
          this._sendRequest(VV, GV)
        } catch (VV) {
          vf.error(VV)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const VV = {},
          GV = {};
        Hf(this._queue, (FV => {
          var kV;
          const iV = FV,
            lV = ((iV ? iV.batchKey : null) || iV.url) + (iV.batchGroup ? `:${iV.batchGroup}` : "");
          qF(VV[lV]) && (VV[lV] = wi(wi({}, iV), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), GV[lV] = []), null === (kV = VV[lV].data) || void 0 === kV || kV.push(iV.data), iV.callback && GV[lV].push(iV.callback)
        }));
        for (const FV in GV) {
          const kV = GV[FV];
          kV.length && (VV[FV].callback = VV => {
            for (const GV of kV) GV(VV)
          })
        }
        return this._queue = [], VV
      }
    };
    const xd = ["retriesPerformedSoFar"];
    var sd = class {
        constructor(VV) {
          this._instance = VV, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!qF(zG) && "onLine" in zG.navigator) {
            if (this._areWeOnline = zG.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Qf(zG, "online", this._onlineListener), Qf(zG, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(VV, GV) {
          let {
            retriesPerformedSoFar: FV
          } = VV, kV = al(VV, xd);
          BF(FV) && (kV.url = Bd(kV.url, {
            retry_count: FV
          })), Hd(this._instance, GV ? wi(wi({}, kV), {}, {
            transport: GV
          }) : kV, ((VV, GV) => {
            var iV;
            if (200 !== VV.statusCode && (400 > VV.statusCode || VV.statusCode >= 500)) {
              if ((0 === VV.statusCode ? 3 : 10) > (null != FV ? FV : 0)) return void this._enqueue(wi({
                retriesPerformedSoFar: FV
              }, kV), GV);
              0 === VV.statusCode && vf.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=FV?FV:0} retries.`)
            }
            null === (iV = kV.callback) || void 0 === iV || iV.call(kV, VV)
          }))
        }
        _enqueue(VV, GV) {
          const FV = VV.retriesPerformedSoFar || 0;
          VV.retriesPerformedSoFar = FV + 1;
          const kV = Math.max(function(VV) {
              const GV = 3e3 * Math.pow(2, VV),
                FV = GV / 2,
                kV = Math.min(18e5, GV),
                iV = (Math.random() - .5) * (kV - FV);
              return Math.ceil(kV + iV)
            }(FV), null != GV ? GV : 0),
            iV = Date.now() + kV;
          this._queue.push({
            retryAt: iV,
            requestOptions: VV
          });
          let lV = `Enqueued failed request for retry in ${kV}`;
          navigator.onLine || (lV += " (Browser is offline)"), vf.warn(lV), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const VV = Date.now(),
            GV = [],
            FV = this._queue.filter((FV => VV > FV.retryAt || (GV.push(FV), !1)));
          if (this._queue = GV, FV.length > 0)
            for (const {
                requestOptions: kV
              }
              of FV) this.retriableRequest(kV)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, qF(zG) || (this._onlineListener && (zG.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (zG.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: VV
            }
            of this._queue) try {
            this._instance._send_request(wi(wi({}, VV), {}, {
              callback: wF(VV.data) ? void 0 : VV.callback,
              transport: "sendBeacon"
            }))
          } catch (kV) {
            vf.error(kV)
          }
          this._queue = []
        }
      },
      Nd = class {
        constructor(VV) {
          this._instance = VV, this._updateScrollData = () => {
            var VV, GV, FV, kV;
            this._context || (this._context = {});
            const iV = this.scrollElement(),
              lV = this.scrollY(),
              fV = iV ? Math.max(0, iV.scrollHeight - iV.clientHeight) : 0,
              KV = lV + ((null == iV ? void 0 : iV.clientHeight) || 0),
              yV = (null == iV ? void 0 : iV.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(lV), this._context.maxScrollY = Math.max(lV, null !== (VV = this._context.maxScrollY) && void 0 !== VV ? VV : 0), this._context.maxScrollHeight = Math.max(fV, null !== (GV = this._context.maxScrollHeight) && void 0 !== GV ? GV : 0), this._context.lastContentY = KV, this._context.maxContentY = Math.max(KV, null !== (FV = this._context.maxContentY) && void 0 !== FV ? FV : 0), this._context.maxContentHeight = Math.max(yV, null !== (kV = this._context.maxContentHeight) && void 0 !== kV ? kV : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const VV = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), VV
        }
        startMeasuringScrollPosition() {
          Qf(zG, "scroll", this._updateScrollData, {
            capture: !0
          }), Qf(zG, "scrollend", this._updateScrollData, {
            capture: !0
          }), Qf(zG, "resize", this._updateScrollData)
        }
        scrollElement() {
          var VV;
          if (!this._scrollRoot) return null == zG || null === (VV = zG.document) || void 0 === VV ? void 0 : VV.documentElement;
          {
            const VV = wF(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const FV of VV) {
              var GV;
              const VV = null == zG || null === (GV = zG.document) || void 0 === GV ? void 0 : GV.querySelector(FV);
              if (VV) return VV
            }
          }
        }
        _scrollPosition(VV) {
          var GV, FV;
          const kV = "y" === VV ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const VV = this.scrollElement();
            return VV && VV[kV] || 0
          }
          return zG ? "y" === VV ? zG.scrollY || zG.pageYOffset || (null === (GV = zG.document) || void 0 === GV || null === (GV = GV.documentElement) || void 0 === GV ? void 0 : GV.scrollTop) || 0 : zG.scrollX || zG.pageXOffset || (null === (FV = zG.document) || void 0 === FV || null === (FV = FV.documentElement) || void 0 === FV ? void 0 : FV.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const zd = VV => iI(null == VV ? void 0 : VV.config.mask_personal_data_properties, null == VV ? void 0 : VV.config.custom_personal_data_properties, null == VV ? void 0 : VV.config.disable_capture_url_hashes);
    var bd = class {
        constructor(VV, GV, FV, kV) {
          this._onSessionIdCallback = VV => {
            const GV = this._getStored();
            if (GV && GV.sessionId === VV) return;
            const FV = {
              sessionId: VV,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [wG]: FV
            })
          }, this._instance = VV, this._sessionIdManager = GV, this._persistence = FV, this._sessionSourceParamGenerator = kV || zd, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[wG]
        }
        getSetOnceProps() {
          var VV;
          const GV = null === (VV = this._getStored()) || void 0 === VV ? void 0 : VV.props;
          return GV ? "r" in GV ? lI(GV, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: GV.referringDomain,
            $pathname: GV.initialPathName,
            utm_source: GV.utm_source,
            utm_campaign: GV.utm_campaign,
            utm_medium: GV.utm_medium,
            utm_content: GV.utm_content,
            utm_term: GV.utm_term
          } : {}
        }
        getSessionProps() {
          const VV = {};
          return Hf(Nf(this.getSetOnceProps()), ((GV, FV) => {
            "$current_url" === FV && (FV = "url"), VV[`$session_entry_${jF(FV)}`] = GV
          })), VV
        }
      },
      hd = class {
        on(VV, GV) {
          return this._events[VV] || (this._events[VV] = []), this._events[VV].push(GV), () => {
            this._events[VV] = this._events[VV].filter((VV => VV !== GV))
          }
        }
        emit(VV, GV) {
          for (const FV of this._events[VV] || []) FV(GV);
          for (const FV of this._events["*"] || []) FV(VV, GV)
        }
        constructor() {
          this._events = {}
        }
      };
    const Qd = Sf("[SessionId]"),
      VX = 864e5;
    var GX = class {
      on(VV, GV) {
        return this._eventEmitter.on(VV, GV)
      }
      constructor(VV, GV, FV) {
        var kV;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new hd, this._sessionHasBeenIdleTooLong = (VV, GV) => !(!BF(VV) || !BF(GV)) && Math.abs(VV - GV) > this.sessionTimeoutMs, !VV.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === VV.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = VV.config, this._persistence = VV.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = GV || KK, this._windowIdGenerator = FV || KK;
        const iV = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * sF(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Qd.createLogger("session_idle_timeout_seconds"), 1800), VV.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + iV + "_window_id", this._primary_window_exists_storage_key = "ph_" + iV + "_primary_window_exists", this._canUseSessionStorage()) {
          const VV = aK._parse(this._window_id_storage_key),
            GV = aK._parse(this._primary_window_exists_storage_key);
          VV && !GV ? this._windowId = VV : aK._remove(this._window_id_storage_key), aK._set(this._primary_window_exists_storage_key, !0)
        }(null === (kV = this._config.bootstrap) || void 0 === kV ? void 0 : kV.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(VV) {
        return qF(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(VV), this._sessionId && VV(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((GV => GV !== VV))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && aK._is_supported()
      }
      _setWindowId(VV) {
        VV !== this._windowId && (this._windowId = VV, this._canUseSessionStorage() && aK._set(this._window_id_storage_key, VV))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? aK._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(VV) {
        const GV = this._lastPersistedActivityTimestamp;
        return !cF(GV) && !cF(VV) && 5e3 > Math.abs(VV - GV)
      }
      _setSessionId(VV, GV, FV) {
        const kV = GV !== this._sessionActivityTimestamp,
          iV = !(VV !== this._sessionId || FV !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = FV, this._sessionActivityTimestamp = GV, this._sessionId = VV, iV && !kV || iV && this._isActivityChangeBelowGranularity(GV) || (this._lastPersistedActivityTimestamp = GV, this._persistence.register({
          [hV]: [GV, VV, FV]
        }))
      }
      _useCrossTabRefreshHardening() {
        var VV;
        const GV = null === (VV = this._config) || void 0 === VV ? void 0 : VV.persistence_save_debounce_ms;
        return BF(GV) && GV > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(hV) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var VV;
        if (cF(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, GV, FV] = this._getSessionId();
        GV === this._sessionId && FV === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [hV]: [this._sessionActivityTimestamp, null !== (VV = this._sessionId) && void 0 !== VV ? VV : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [VV] = this._getSessionId(), GV = BF(VV) ? VV : 0, FV = BF(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(GV, FV)
      }
      _isSessionIdleAfterCrossTabRefresh(VV) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(VV, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const VV = this._persistence.props[hV];
        return wF(VV) && 2 === VV.length && VV.push(VV[0]), VV || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const FV = (VV => {
              const GV = VV.replace(/-/g, "");
              if (32 !== GV.length) throw new Error("Not a valid UUID");
              if ("7" !== GV[12]) throw new Error("Not a UUIDv7");
              return parseInt(GV.substring(0, 12), 16)
            })(VV);
            return FV > GV + 6e4 ? void Qd.error("Bootstrap sessionID cannot be in the future") : FV
          } catch (VV) {
            return void Qd.error("Invalid sessionID in bootstrap", VV)
          }
        }(VV);
        return !qF(FV) && (GV ? this._pendingBootstrapSession = {
          sessionId: VV,
          sessionStartTimestamp: FV
        } : this._setSessionId(VV, (new Date).getTime(), FV), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && zG && (zG.removeEventListener(HG, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && aK._remove(this._primary_window_exists_storage_key)
        }, Qf(zG, HG, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const kV = GV || (new Date).getTime(),
          iV = this._sessionId;
        if (FV) this._lastCookieSyncTimestamp = kV;
        else if (cF(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > kV || kV - this._lastCookieSyncTimestamp >= 1e3) {
          var lV, fV;
          null === (lV = (fV = this._persistence).syncCookieProperties) || void 0 === lV || lV.call(fV), this._lastCookieSyncTimestamp = kV
        }
        let [, KV, yV] = this._getSessionId();
        const IV = !qF(iV) && KV !== iV,
          dV = this._freshestActivityTimestamp();
        let XV = this._getWindowId();
        const MV = this._pendingBootstrapSession,
          LV = !!MV && (MV.sessionStartTimestamp > kV + 6e4 || kV - MV.sessionStartTimestamp > VX),
          jV = MV ? LV : BF(yV) && Math.abs(kV - yV) > VX;
        let RV = !1,
          eV = IV,
          gV = !KV || !!MV;
        const YV = KV;
        let wV = !gV && !VV && this._sessionHasBeenIdleTooLong(kV, dV);
        if (wV && (wV = this._isSessionIdleAfterCrossTabRefresh(kV), wV || Qd.info("cross-tab refresh kept the session alive", {
            sessionId: KV
          }), [, KV, yV] = this._getSessionId(), wV || (gV = !KV || !!MV)), gV || wV || jV) {
          eV = !1;
          const VV = MV && !LV;
          KV = VV ? MV.sessionId : this._sessionIdGenerator(), XV = this._windowIdGenerator(), Qd.info("new session ID assigned", {
            sessionId: KV,
            windowId: XV,
            bootstrapped: !!VV,
            changeReason: {
              noSessionId: gV,
              activityTimeout: wV,
              sessionPastMaximumLength: jV
            }
          }), yV = VV ? MV.sessionStartTimestamp : kV, this._pendingBootstrapSession = void 0, RV = !0
        } else XV || (XV = this._windowIdGenerator(), RV = !0), eV = eV || KV !== YV, eV && (Qd.info("adopted cross-tab session id", {
          sessionId: KV,
          windowId: XV
        }), RV = !0);
        const oV = BF(dV) && VV && !jV ? dV : kV,
          OV = BF(yV) ? yV : (new Date).getTime();
        this._setWindowId(XV), this._setSessionId(KV, oV, OV), VV || this._resetIdleTimer();
        const tV = {
          noSessionId: gV,
          activityTimeout: wV,
          sessionPastMaximumLength: jV,
          crossTabAdoption: eV
        };
        return RV && this._sessionIdChangedHandlers.forEach((VV => VV(KV, XV, tV))), {
          sessionId: KV,
          windowId: XV,
          sessionStartTimestamp: OV,
          changeReason: RV ? tV : void 0,
          lastActivityTimestamp: dV
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const VV = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: VV
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const FX = function(VV, GV) {
      if (!VV) return !1;
      const FV = VV.userAgent;
      if (FV && xF(FV, GV)) return !0;
      try {
        const FV = null == VV ? void 0 : VV.userAgentData;
        if ((null == FV ? void 0 : FV.brands) && FV.brands.some((VV => xF(null == VV ? void 0 : VV.brand, GV)))) return !0
      } catch (VV) {}
      return !!VV.webdriver
    };

    function kX() {
      return (kX = PF((function*() {
        const VV = null == hG ? void 0 : hG.userAgentData;
        if (null == VV ? void 0 : VV.getHighEntropyValues) try {
          const GV = yield VV.getHighEntropyValues(["model"]), FV = null == GV ? void 0 : GV.model;
          return AF(FV) && FV.length > 0 ? FV : void 0
        } catch (VV) {
          return void vf.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", VV)
        }
      }))).apply(this, arguments)
    }

    function iX(VV, GV) {
      let FV = `$survey_${GV}/${VV.id}`;
      return VV.current_iteration && VV.current_iteration > 0 && (FV = `$survey_${GV}/${VV.id}/${VV.current_iteration}`), FV
    }

    function lX(VV) {
      var GV;
      return !!(null === (GV = VV.conditions) || void 0 === GV || null === (GV = GV.events) || void 0 === GV || null === (GV = GV.values) || void 0 === GV ? void 0 : GV.length)
    }
    const fX = (VV, GV) => {
        if (!(VV => {
            try {
              new RegExp(VV)
            } catch (VV) {
              return !1
            }
            return !0
          })(GV)) return !1;
        try {
          return new RegExp(GV).test(VV)
        } catch (VV) {
          return !1
        }
      },
      KX = VV => VV.toLowerCase(),
      yX = {
        exact: (VV, GV) => GV.some((GV => VV.some((VV => GV === VV)))),
        is_not: (VV, GV) => GV.every((GV => VV.every((VV => GV !== VV)))),
        regex: (VV, GV) => GV.some((GV => VV.some((VV => fX(GV, VV))))),
        not_regex: (VV, GV) => GV.every((GV => VV.every((VV => !fX(GV, VV))))),
        icontains: (VV, GV) => GV.map(KX).some((GV => VV.map(KX).some((VV => GV.includes(VV))))),
        not_icontains: (VV, GV) => GV.map(KX).every((GV => VV.map(KX).every((VV => !GV.includes(VV))))),
        gt: (VV, GV) => GV.some((GV => {
          const FV = parseFloat(GV);
          return !isNaN(FV) && VV.some((VV => FV > parseFloat(VV)))
        })),
        lt: (VV, GV) => GV.some((GV => {
          const FV = parseFloat(GV);
          return !isNaN(FV) && VV.some((VV => FV < parseFloat(VV)))
        }))
      };

    function IX(VV, GV) {
      return !VV || Object.entries(VV).every((VV => {
        let [FV, kV] = VV;
        const iV = null == GV ? void 0 : GV[FV];
        if (null == iV) return !1;
        const lV = yX[kV.operator];
        return !!lV && lV(kV.values.map(String), [String(iV)])
      }))
    }

    function dX(VV, GV, FV) {
      return vy({
        distinct_id: VV,
        userPropertiesToSet: GV,
        userPropertiesToSetOnce: FV
      })
    }
    const XX = "custom",
      MX = "i.posthog.com",
      LX = /^\/static\//,
      jX = ["/s/", "/e/", "/i/"];
    var RX = class {
      constructor(VV) {
        this._regionCache = {}, this.instance = VV
      }
      get apiHost() {
        const VV = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === VV ? "https://us.i.posthog.com" : VV
      }
      get flagsApiHost() {
        const VV = this.instance.config.flags_api_host;
        return VV ? VV.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var VV;
        let GV = null === (VV = this.instance.config.ui_host) || void 0 === VV ? void 0 : VV.replace(/\/$/, "");
        return GV || (GV = this.apiHost.replace(`.${MX}`, ".posthog.com")), "https://app.posthog.com" === GV ? "https://us.posthog.com" : GV
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : XX), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(VV) {
        if (!LX.test(VV)) return;
        const GV = this.instance.config.asset_host;
        return "string" == typeof GV && GV.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(VV) {
        const GV = Sy(VV);
        return GV ? GV.protocol + "//" + GV.host + GV.pathname : void 0
      }
      _prepareEndpoint(VV, GV, FV) {
        if ("ui" === VV) return FV;
        let kV = FV;
        const iV = this.instance.config.rewriteRequestPath;
        if (iV) {
          var lV;
          const VV = (null === (lV = Sy(FV)) || void 0 === lV ? void 0 : lV.href) || FV;
          kV = iV(new URL(VV)).toString()
        }
        if (iV && "api" === VV && jX.some((VV => 0 === GV.indexOf(VV)))) {
          const VV = this._urlKey(kV);
          if (VV) {
            const GV = this.apiHost;
            let FV = this._ingestionEndpoints;
            (null == FV ? void 0 : FV.apiHost) === GV && FV.rewriteRequestPath === iV || (FV = {
              apiHost: GV,
              rewriteRequestPath: iV,
              urls: new Set
            }, this._ingestionEndpoints = FV), FV.urls.add(VV)
          }
        }
        return kV
      }
      isIngestionEndpoint(VV) {
        const GV = this._ingestionEndpoints,
          FV = this._urlKey(VV);
        return (null == GV ? void 0 : GV.apiHost) === this.apiHost && GV.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!FV && GV.urls.has(FV)
      }
      endpointFor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (GV && (GV = "/" === GV[0] ? GV : `/${GV}`), "ui" === VV) return this._prepareEndpoint(VV, GV, this.uiHost + GV);
        if ("flags" === VV) return this._prepareEndpoint(VV, GV, this.flagsApiHost + GV);
        if ("assets" === VV) {
          const FV = this._staticAssetHostOverride(GV);
          if (FV) return this._prepareEndpoint(VV, GV, `${FV}${GV}`)
        }
        if (this.region === XX) return this._prepareEndpoint(VV, GV, this.apiHost + GV);
        const FV = MX + GV;
        switch (VV) {
          case "assets":
            return this._prepareEndpoint(VV, GV, `https://${this.region}-assets.${FV}`);
          case "api":
            return this._prepareEndpoint(VV, GV, `https://${this.region}.${FV}`)
        }
      }
    };
    const eX = Sf("[Surveys]"),
      gX = VV => {
        try {
          const GV = (VV => ((VV, GV) => `seenSurvey_${function(VV){return VV.current_iteration&&VV.current_iteration>0?`${VV.id}_${VV.current_iteration}`:VV.id}(GV)}`)(0, VV))(VV);
          if (localStorage.getItem(GV)) return;
          localStorage.setItem(GV, "true")
        } catch (VV) {
          eX.error("Failed to persist survey seen state", VV)
        }
      },
      YX = [qI, TI, AI],
      wX = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: CI
      },
      oX = Sf("[PostHog ExternalIntegrations]"),
      OX = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var tX = class {
      constructor(VV) {
        this._instance = VV
      }
      _loadScript(VV, GV) {
        var FV, kV;
        null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (kV = FV.loadExternalDependency) || void 0 === kV || kV.call(FV, this._instance, VV, (VV => {
          if (VV) return oX.error("failed to load script", VV);
          GV()
        }))
      }
      startIfEnabledOrStop() {
        var VV;
        for (const [iV, lV] of Object.entries(null !== (VV = this._instance.config.integrations) && void 0 !== VV ? VV : {})) {
          var GV, FV, kV;
          lV && !(null === (GV = KF.__PosthogExtensions__) || void 0 === GV || null === (GV = GV.integrations) || void 0 === GV ? void 0 : GV[iV]) && this._loadScript(OX[iV], (() => {
            var VV;
            null === (VV = KF.__PosthogExtensions__) || void 0 === VV || null === (VV = VV.integrations) || void 0 === VV || null === (VV = VV[iV]) || void 0 === VV || VV.start(this._instance)
          })), !lV && (null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (FV = FV.integrations) || void 0 === FV ? void 0 : FV[iV]) && (null === (kV = KF.__PosthogExtensions__) || void 0 === kV || null === (kV = kV.integrations) || void 0 === kV || null === (kV = kV[iV]) || void 0 === kV || kV.stop())
        }
      }
    };
    const qX = "autocapture",
      AX = "featureFlags",
      TX = "logs",
      cX = "surveys";
    var pX = class {
        constructor(VV) {
          this._instance = VV
        }
        initialize() {}
        get(VV) {
          const GV = this._instance.persistence;
          if ("string" == typeof VV) return null == GV ? void 0 : GV.get_property(VV);
          const FV = {};
          for (const kV of VV) {
            const VV = null == GV ? void 0 : GV.get_property(kV);
            qF(VV) || (FV[kV] = VV)
          }
          return FV
        }
        set(VV, GV) {
          var FV;
          null === (FV = this._instance.persistence) || void 0 === FV || FV.register("string" == typeof VV ? {
            [VV]: GV
          } : VV)
        }
        remove(VV) {
          var GV;
          null === (GV = this._instance.persistence) || void 0 === GV || GV.unregister(VV)
        }
      },
      aX = class {
        constructor(VV) {
          this.instance = VV, this._logger = vf, this.kv = new pX(VV), this.onEvent = VV => JI(this.instance._addCaptureHook(((GV, FV) => {
            if (FV) try {
              VV({
                event: GV,
                properties: FV.properties
              })
            } catch (VV) {
              this._logger.error("Browser extension event listener failed", VV)
            }
          }))), this.onRemoteConfig = VV => {
            const GV = GV => {
                try {
                  VV(GV)
                } catch (VV) {
                  this._logger.error("Browser extension remote config listener failed", VV)
                }
              },
              FV = this.instance._internalEventEmitter.on("extensionsRemoteConfig", GV);
            return this.instance._lastRemoteConfig && GV(this.instance._lastRemoteConfig), JI(FV)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var VV;
          return null !== (VV = this.instance.get_property("$device_id")) && void 0 !== VV ? VV : this.distinctId
        }
        get deviceId() {
          const VV = this.instance.get_property(AV);
          return "string" == typeof VV ? VV : void 0
        }
        get library() {
          return {
            name: lV.LIB_NAME,
            version: lV.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var VV, GV;
          return null !== (VV = null === (GV = this.instance.persistence) || void 0 === GV ? void 0 : GV.get_initial_props()) && void 0 !== VV ? VV : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var VV, GV, FV, kV, iV;
            const lV = null === (VV = this.instance.sessionManager) || void 0 === VV ? void 0 : VV.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (GV = null == lV ? void 0 : lV.sessionId) && void 0 !== GV ? GV : "",
              windowId: null !== (FV = null == lV ? void 0 : lV.windowId) && void 0 !== FV ? FV : "",
              sessionStartTimestamp: null !== (kV = null == lV ? void 0 : lV.sessionStartTimestamp) && void 0 !== kV ? kV : 0,
              lastActivityTimestamp: null !== (iV = null == lV ? void 0 : lV.lastActivityTimestamp) && void 0 !== iV ? iV : 0
            }
          } catch (VV) {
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
          return oF(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(VV) {
          let GV;
          switch (VV) {
            case AX:
            case "featureFlagsCommon":
              GV = this.instance.featureFlags;
              break;
            case TX:
              GV = this.instance.logs;
              break;
            case cX:
              GV = this.instance.surveys;
              break;
            case qX:
              GV = this.instance.autocapture
          }
          return GV
        }
        capture(VV, GV, FV) {
          FV ? this.instance.capture(VV, GV, {
            timestamp: FV.timestamp,
            uuid: FV.uuid,
            $set: FV.set,
            $set_once: FV.setOnce
          }) : this.instance.capture(VV, GV)
        }
        registerDynamicEventProperties(VV) {
          return JI(this.instance._registerExtensionEventProperties(VV))
        }
        sendRequest(VV) {
          var GV = this;
          return PF((function*(VV) {
            let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var kV;
            const iV = null !== (kV = FV.target) && void 0 !== kV ? kV : "api",
              lV = GV.instance.requestRouter.endpointFor(iV, VV),
              fV = "api" === iV && "/i/v1/logs" === VV,
              KV = {
                method: FV.method,
                url: FV.query ? Bd(lV, FV.query) : lV,
                data: FV.body,
                headers: FV.headers,
                timeout: FV.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: FV.transport,
                compression: FV.compression,
                compressionFallback: "flags" === FV.target && "best-available" === FV.compression ? IF.Base64 : void 0,
                timestampMode: FV.sentAt
              };
            return fV && (KV.batchKey = "logs"), "sendBeacon" === FV.transport ? (GV.instance._send_request(KV), {
              statusCode: 202
            }) : new Promise((VV => {
              KV.callback = VV, GV.instance._send_request(KV)
            }))
          })).apply(this, arguments)
        }
      };
    const BX = {};
    let mX = 0;
    const DX = () => {},
      CX = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      UX = "Surveys module not available",
      JX = "sanitize_properties is deprecated. Use before_send instead",
      EX = "Invalid value for property_denylist config: ",
      uX = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      rX = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      ZX = VV => "$" === VV.charAt(0) && !MF(rX, VV),
      WX = /^[A-Za-z0-9_-]{1,400}$/,
      vX = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      SX = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      PX = ["token", "distinct_id", cG],
      HX = "posthog",
      nX = VV => {
        const GV = {};
        return VV && "unset" !== VV ? ("2025-11-30" > VV || (GV.strictMinimumDuration = !0), "2026-05-30" > VV || (GV.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > VV || (GV.streamNetworkBody = !0), "2026-08-30" > VV || (GV.captureJsonLd = !0), GV) : GV
      },
      xX = VV => {
        var GV;
        return wi({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: hf(null == QG ? void 0 : QG.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: DX,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != VV ? VV : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: VF && AF(null == VF ? void 0 : VF.search) && -1 !== VF.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == zG || null === (GV = zG.location) || void 0 === GV ? void 0 : GV.protocol),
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
          on_request_error(VV) {
            vf.error("Bad HTTP status: " + VV.statusCode + " " + VV.text)
          },
          get_device_id: VV => VV,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: PG,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: DX
        }, (VV => ({
          rageclick: VV && VV >= "2026-05-30" ? {
            content_ignorelist: zK,
            ignore_text_selection: !0
          } : !VV || "2025-11-30" > VV || {
            content_ignorelist: !0
          },
          capture_pageview: !VV || "2025-05-24" > VV || "history_change",
          session_recording: nX(VV),
          external_scripts_inject_target: VV && VV >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: VV && VV >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: VV && VV >= "2026-05-30" ? 250 : 0,
          split_storage: !(!VV || "2026-05-30" > VV),
          detect_google_search_app: !(!VV || "2026-05-30" > VV),
          disable_capture_url_hashes: !(!VV || "2026-06-25" > VV),
          cookieWinsOnConflict: !(!VV || "unset" === VV || "2026-08-29" > VV)
        }))(VV))
      },
      sX = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      NX = VV => {
        const GV = {};
        for (const [iV, lV] of sX) qF(VV[iV]) || (GV[lV] = VV[iV]);
        const FV = nf({}, GV, VV),
          kV = VV.__preview_external_dependency_versioned_paths;
        return qF(kV) || (qF(VV.strict_script_versioning) && (FV.strict_script_versioning = !!kV), AF(kV) && qF(VV.asset_host) && (FV.asset_host = kV)), wF(VV.property_blacklist) && (qF(VV.property_denylist) ? FV.property_denylist = VV.property_blacklist : wF(VV.property_denylist) ? FV.property_denylist = [...VV.property_blacklist, ...VV.property_denylist] : vf.error(EX + VV.property_denylist)), FV
      };
    var zX = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(VV) {
          vf.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = VV
        }
      },
      bX = class VV {
        _removeExtension(VV) {
          if (!VV) return;
          const GV = this._extensions.indexOf(VV); - 1 !== GV && this._extensions.splice(GV, 1)
        }
        _replaceExtension(VV, GV) {
          var FV;
          return this._removeExtension(VV), this._extensions.push(GV), null === (FV = GV.initialize) || void 0 === FV || FV.call(GV), GV
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const VV = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!VV && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let GV, FV, kV;
          VV ? (GV = `persistence is set to '${this.config.persistence}'`, FV = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", kV = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (GV = "persistence is disabled (disable_persistence is true)", FV = "on every page load", kV = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${GV} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${FV}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${kV}`)
        }
        _syncCookielessIdentity() {
          const VV = this.persistence;
          if (!VV || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || VV.load(!0);
          const GV = this.get_distinct_id();
          if (!GV || "$posthog_cookieless" === GV) {
            const GV = this.config.get_device_id(KK());
            this.register({
              distinct_id: GV,
              $device_id: GV
            }), VV.set_property(YG, vG)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var VV, GV;
          return null !== (VV = null === (GV = this.featureFlags) || void 0 === GV ? void 0 : GV.hasLoadedFlags) && void 0 !== VV && VV
        }
        get flagsEndpointWasHit() {
          var VV, GV;
          return null !== (VV = null === (GV = this.featureFlags) || void 0 === GV ? void 0 : GV.hasLoadedFlags) && void 0 !== VV && VV
        }
        constructor() {
          var GV;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new zX, this._personProcessingSetOncePropertiesSent = !1, this.version = lV.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new hd, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = xX(), this.SentryIntegration = my, this.sentryIntegration = VV => function(VV, GV) {
            const FV = By(VV, GV);
            return {
              name: ay,
              processEvent: VV => FV(VV)
            }
          }(this, VV), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Nd(this), this.pageViewManager = new Dy(this), this.rateLimiter = new WI(this), this.requestRouter = new RX(this), this.consent = new BK(this), this.externalIntegrations = new tX(this);
          const FV = null !== (GV = VV.__defaultExtensionClasses) && void 0 !== GV ? GV : {};
          this.featureFlags = FV.featureFlags && new FV.featureFlags(this), this.toolbar = FV.toolbar && new FV.toolbar(this), this.surveys = FV.surveys && new FV.surveys(this), this.conversations = FV.conversations && new FV.conversations(this), this.logs = FV.logs && new FV.logs(this), this.metrics = FV.metrics && new FV.metrics(this), this.experiments = FV.experiments && new FV.experiments(this), this.exceptions = FV.exceptions && new FV.exceptions(this), this.people = {
            set: (VV, GV, FV) => {
              const kV = AF(VV) ? {
                [VV]: GV
              } : VV;
              this.setPersonProperties(kV), null == FV || FV({})
            },
            set_once: (VV, GV, FV) => {
              const kV = AF(VV) ? {
                [VV]: GV
              } : VV;
              this.setPersonProperties(void 0, kV), null == FV || FV({})
            }
          }, this.on("eventCaptured", (VV => vf.info(`send "${null==VV?void 0:VV.event}"`, VV)))
        }
        init(GV, FV, kV) {
          if (kV && kV !== HX) {
            var iV;
            const lV = null !== (iV = BX[kV]) && void 0 !== iV ? iV : new VV;
            return lV._init(GV, FV, kV), BX[kV] = lV, BX[HX][kV] = lV, lV
          }
          return this._init(GV, FV, kV)
        }
        _init(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FV = arguments.length > 2 ? arguments[2] : void 0;
          var kV, iV, fV;
          const KV = AF(VV) ? VV.trim() : "";
          if (!KV) return vf.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var yV;
          if (this.__loaded) return KV !== (null === (yV = this.config) || void 0 === yV ? void 0 : yV.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${KV}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = xX(GV.defaults), GV.debug = this._checkLocalStorageForDebug(GV.debug), this._originalUserConfig = GV, this._triggered_notifs = [], GV.person_profiles ? this._initialPersonProfilesConfig = GV.person_profiles : GV.process_person && (this._initialPersonProfilesConfig = GV.process_person);
          const IV = xX(GV.defaults),
            dV = NX(GV),
            XV = nf({}, IV, dV, {
              name: FV,
              token: KV
            });
          OF(IV.rageclick) && OF(dV.rageclick) && (XV.rageclick = nf({}, IV.rageclick, dV.rageclick)), OF(IV.session_recording) && OF(dV.session_recording) && (XV.session_recording = nf({}, IV.session_recording, dV.session_recording)), this.set_config(XV), this.config.on_xhr_error && vf.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = GV.disable_compression ? void 0 : oI.GZipJS;
          const MV = this._is_persistence_disabled(),
            LV = !this._inCookielessMode();
          if (this.persistence = new wI(this.config, MV, !0, LV), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new wI(wi(wi({}, this.config), {}, {
              persistence: "sessionStorage"
            }), MV, !1, LV), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !MV && aK._is_supported()) {
            const VV = aK._parse(this._sessionRegisteredPropertiesStorageKey);
            wF(VV) && VV.forEach((VV => {
              AF(VV) && this._sessionRegisteredPropKeys.add(VV)
            }))
          } else aK._remove(this._sessionRegisteredPropertiesStorageKey);
          const jV = wi({}, this.persistence.props),
            RV = wi({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new nd(((VV, GV) => this._send_retriable_request(VV, GV)), this.config.request_queue_config), this._retryQueue = new sd(this), this.__request_queue = [];
          const eV = this._inCookielessMode();
          eV || (this.sessionManager = new GX(this), this.sessionPropsManager = new bd(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((VV, GV, FV) => {
            ((null == FV ? void 0 : FV.activityTimeout) || (null == FV ? void 0 : FV.sessionPastMaximumLength) || (null == FV ? void 0 : FV.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (vf.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(eV)
          }), 0)) : (vf.info("Initializing extensions synchronously"), this._initExtensions(eV)), lV.DEBUG = lV.DEBUG || this.config.debug, lV.DEBUG && vf.info("Starting in debug mode", {
            this: this,
            config: GV,
            thisC: wi({}, this.config),
            p: jV,
            s: RV
          }), this.config.identity_distinct_id && !(null === (kV = GV.bootstrap) || void 0 === kV ? void 0 : kV.distinctID) && (GV.bootstrap = wi(wi({}, GV.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const gV = null === (iV = GV.bootstrap) || void 0 === iV ? void 0 : iV.distinctID;
          if (this._hasStableInitialDistinctId = !!gV && !TF(gV), null === (fV = GV.bootstrap) || void 0 === fV ? void 0 : fV.distinctID) {
            const VV = GV.bootstrap.distinctID,
              FV = this.get_distinct_id(),
              kV = this.persistence.get_property(YG);
            if (GV.bootstrap.isIdentifiedID && null != FV && FV !== VV && "anonymous" === kV) this.identify(VV);
            else if (GV.bootstrap.isIdentifiedID && null != FV && FV !== VV && "identified" === kV) vf.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const FV = this.config.get_device_id(KK()),
                kV = GV.bootstrap.isIdentifiedID ? FV : VV;
              this.persistence.set_property(YG, GV.bootstrap.isIdentifiedID ? SG : vG), this.register({
                distinct_id: VV,
                $device_id: kV
              })
            }
          }
          if (eV) this.register_once({
            distinct_id: TG,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const VV = this.config.get_device_id(KK());
            this.register_once({
              distinct_id: VV,
              $device_id: VV
            }, ""), this.persistence.set_property(YG, vG)
          }
          return Qf(zG, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Qf(zG, "pageshow", (() => {
            var VV;
            this._isPageUnloading = !1, this._isShutdown || null === (VV = this._retryQueue) || void 0 === VV || VV.resume()
          })), GV.segment ? py(this, (() => this._loaded())) : this._loaded(), oF(this.config._onCapture) && this.config._onCapture !== DX && (vf.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (VV => this.config._onCapture(VV.event, VV)))), this.config.ip && vf.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return kX.apply(this, arguments)
          }().then((VV => {
            VV && this.register({
              [TV]: VV
            })
          })).catch(DX), this
        }
        _isSharedExtension(VV) {
          const GV = VV;
          return AF(GV.name) && oF(GV.setup)
        }
        _enrollExtension(VV, GV) {
          var FV = this;
          this._isSharedExtension(VV) ? GV.push(PF((function*() {
            try {
              yield VV.setup(FV._getBrowserClientAdapter())
            } catch (FV) {
              vf.error(`Failed to set up extension "${VV.name}"`, FV);
              try {
                var GV;
                yield null === (GV = VV.dispose) || void 0 === GV ? void 0 : GV.call(VV)
              } catch (GV) {
                vf.error(`Failed to dispose extension "${VV.name}"`, GV)
              }
            }
          }))) : this._extensions.push(VV)
        }
        _enrollFeatureFlags() {
          var GV, FV, kV, iV = this;
          const lV = null !== (GV = null === (FV = this.config.__extensionClasses) || void 0 === FV ? void 0 : FV.featureFlags) && void 0 !== GV ? GV : null === (kV = VV.__defaultExtensionClasses) || void 0 === kV ? void 0 : kV.featureFlags;
          var fV, KV, yV;
          if (lV)
            if (this.featureFlags && this.featureFlags instanceof lV || (null === (fV = this._featureFlagsReloadingUnsubscribe) || void 0 === fV || fV.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new lV(this)), oF(this.featureFlags.onReloading) && oF(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const VV = this.featureFlags;
                PF((function*() {
                  try {
                    yield VV.setup(iV._getBrowserClientAdapter())
                  } catch (GV) {
                    vf.error("Failed to set up feature flags", GV);
                    const kV = iV._featureFlagsReloadingUnsubscribe;
                    iV._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == kV || kV()
                    } catch (VV) {
                      vf.error("Failed to unsubscribe feature flag reloading", VV)
                    }
                    try {
                      yield VV.dispose()
                    } catch (VV) {
                      vf.error("Failed to dispose feature flags", VV)
                    }
                  }
                }))()
              }
            } else null === (KV = (yV = this.featureFlags).initialize) || void 0 === KV || KV.call(yV)
        }
        _initExtensions(GV) {
          const FV = performance.now(),
            kV = wi(wi({}, VV.__defaultExtensionClasses), this.config.__extensionClasses),
            iV = [];
          var lV, fV, KV, yV, IV, dV, XV, MV;
          kV.exceptions && this._extensions.push(this.exceptions = null !== (lV = this.exceptions) && void 0 !== lV ? lV : new kV.exceptions(this)), kV.historyAutocapture && this._extensions.push(this.historyAutocapture = new kV.historyAutocapture(this)), kV.tracingHeaders && this._extensions.push(this.tracingHeaders = new kV.tracingHeaders(this)), kV.siteApps && this._extensions.push(this.siteApps = new kV.siteApps(this)), kV.sessionRecording && !GV && this._extensions.push(this.sessionRecording = new kV.sessionRecording(this)), this.config.disable_scroll_properties || iV.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), kV.autocapture && this._enrollExtension(this.autocapture = new kV.autocapture(this), iV), kV.surveys && this._enrollExtension(this.surveys = null !== (fV = this.surveys) && void 0 !== fV ? fV : new kV.surveys(this), iV), kV.logs && this._enrollExtension(this.logs = null !== (KV = this.logs) && void 0 !== KV ? KV : new kV.logs(this), iV), kV.metrics && this._extensions.push(this.metrics = null !== (yV = this.metrics) && void 0 !== yV ? yV : new kV.metrics(this)), kV.conversations && this._extensions.push(this.conversations = null !== (IV = this.conversations) && void 0 !== IV ? IV : new kV.conversations(this)), kV.productTours && this._extensions.push(this.productTours = new kV.productTours(this)), kV.heatmaps && this._extensions.push(this.heatmaps = new kV.heatmaps(this)), kV.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new kV.webVitalsAutocapture(this)), kV.exceptionObserver && this._extensions.push(this.exceptionObserver = new kV.exceptionObserver(this)), kV.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new kV.deadClicksAutocapture(this, Ay)), kV.toolbar && this._extensions.push(this.toolbar = null !== (dV = this.toolbar) && void 0 !== dV ? dV : new kV.toolbar(this)), kV.experiments && this._extensions.push(this.experiments = null !== (XV = this.experiments) && void 0 !== XV ? XV : new kV.experiments(this)), kV.webMCP && this._extensions.push(this.webMCP = null !== (MV = this.webMCP) && void 0 !== MV ? MV : new kV.webMCP(this)), this._extensions.forEach((VV => {
            VV.initialize && iV.push((() => {
              var GV;
              null === (GV = VV.initialize) || void 0 === GV || GV.call(VV)
            }))
          })), iV.push((() => {
            if (this._pendingRemoteConfig) {
              const VV = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((GV => {
                var FV;
                return null === (FV = GV.onRemoteConfig) || void 0 === FV ? void 0 : FV.call(GV, VV)
              }))
            }
          })), this._processInitTaskQueue(iV, FV)
        }
        _processInitTaskQueue(VV, GV) {
          for (; VV.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - GV >= 30 && VV.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(VV, GV)
            }), 0));
            const FV = VV.shift();
            if (FV) try {
              FV()
            } catch (VV) {
              vf.error("Error initializing extension:", VV)
            }
          }
          const FV = Math.round(performance.now() - GV);
          this.register_for_session({
            [pG]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [aG]: FV
          }), this.config.__preview_deferred_init_extensions && vf.info(`PostHog extensions initialized (${FV}ms)`)
        }
        _onRemoteConfig(VV) {
          if (!QG || !QG.body) return vf.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(VV)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = VV), this._lastRemoteConfig = VV, this.compression = void 0, VV.ok) {
            var GV;
            const FV = VV.config;
            FV.supportedCompression && !this.config.disable_compression && (this.compression = MF(FV.supportedCompression, oI.GZipJS) ? oI.GZipJS : MF(FV.supportedCompression, oI.Base64) ? oI.Base64 : void 0), (null === (GV = FV.analytics) || void 0 === GV ? void 0 : GV.endpoint) && (this.analyticsDefaultEndpoint = FV.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : PG
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", VV), this._extensions.forEach((GV => {
            var FV;
            return null === (FV = GV.onRemoteConfig) || void 0 === FV ? void 0 : FV.call(GV, VV)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (VV) {
            vf.critical("`loaded` function failed", VV)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == VF ? void 0 : VF.hostname)) {
            const VV = VF.hostname,
              GV = this.config.internal_or_test_user_hostname;
            ("string" == typeof GV ? VV === GV : GV.test(VV)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new SI(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var VV;
          this.is_capturing() && this.config.request_batching && (null === (VV = this._requestQueue) || void 0 === VV || VV.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Pf(this.__request_queue, (VV => this._send_retriable_request(VV))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var VV, GV, FV, kV, iV, lV;
          this._isPageUnloading = !0, null === (VV = this.surveys) || void 0 === VV || null === (GV = VV.handlePageUnload) || void 0 === GV || GV.call(VV), null === (FV = this.metrics) || void 0 === FV || FV.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(xG), null === (kV = this.logs) || void 0 === kV || kV.flushLogs("sendBeacon"), null === (iV = this._requestQueue) || void 0 === iV || iV.unload(), null === (lV = this._retryQueue) || void 0 === lV || lV.unload()) : this._shouldCapturePageleave() && this.capture(xG, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(VV) {
          Hd(this, VV)
        }
        _send_retriable_request(VV, GV) {
          this._retryQueue ? this._retryQueue.retriableRequest(VV, GV) : this._send_request(GV ? wi(wi({}, VV), {}, {
            transport: GV
          }) : VV)
        }
        _execute_array(VV) {
          mX++;
          try {
            let GV;
            const FV = [],
              kV = [],
              iV = [];
            Pf(VV, (VV => {
              if (VV)
                if (GV = VV[0], wF(GV)) iV.push(VV);
                else if (oF(VV)) try {
                VV.call(this)
              } catch (GV) {
                vf.error("Error executing queued PostHog call", VV, GV)
              } else wF(VV) && "alias" === GV ? FV.push(VV) : wF(VV) && -1 !== GV.indexOf("capture") && oF(this[GV]) ? iV.push(VV) : kV.push(VV)
            }));
            const lV = function(VV, GV) {
              Pf(VV, (function(VV) {
                try {
                  if (wF(VV[0])) {
                    let FV = GV;
                    Hf(VV, (function(VV) {
                      FV = FV[VV[0]].apply(FV, VV.slice(1))
                    }))
                  } else GV[VV[0]].apply(GV, VV.slice(1))
                } catch (GV) {
                  vf.error("Error executing queued PostHog call", VV, GV)
                }
              }))
            };
            lV(FV, this), lV(kV, this), lV(iV, this)
          } finally {
            mX--
          }
        }
        push(GV) {
          if (mX > 0 && wF(GV) && AF(GV[0])) {
            const FV = VV.prototype[GV[0]];
            oF(FV) && FV.apply(this, GV.slice(1))
          } else this._execute_array([GV])
        }
        get _facebookClickIdChannel() {
          return {
            property: aV,
            persistenceKey: BV,
            cookieName: "_fbc",
            pattern: vX,
            register: (VV, GV) => {
              var FV;
              return null === (FV = this.persistence) || void 0 === FV ? void 0 : FV.register({
                [BV]: {
                  value: VV,
                  delivered: GV
                }
              })
            },
            unregister: () => {
              var VV;
              return null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.unregister(BV)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: mV,
            persistenceKey: DV,
            cookieName: "_fbp",
            pattern: SX,
            register: (VV, GV) => {
              var FV;
              return null === (FV = this.persistence) || void 0 === FV ? void 0 : FV.register({
                [DV]: {
                  value: VV,
                  delivered: GV
                }
              })
            },
            unregister: () => {
              var VV;
              return null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.unregister(DV)
            }
          }
        }
        _getPersistedMetaIdentifier(VV) {
          var GV;
          const FV = null === (GV = this.persistence) || void 0 === GV ? void 0 : GV.get_property(VV.persistenceKey);
          return AF(FV) && VV.pattern.test(FV) ? {
            value: FV,
            delivered: !1
          } : OF(FV) && AF(FV.value) && VV.pattern.test(FV.value) ? {
            value: FV.value,
            delivered: !0 === FV.delivered
          } : void 0
        }
        _storeMetaIdentifier(VV, GV, FV) {
          return GV === (null == FV ? void 0 : FV.value) ? {
            value: GV,
            pending: !FV.delivered
          } : (VV.register(GV, !1), {
            value: GV,
            pending: !0
          })
        }
        _readMetaCookie(VV) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const GV = GK(VV.cookieName);
          return AF(GV) && VV.pattern.test(GV) ? GV : void 0
        }
        _updateFacebookClickId(VV, GV, FV, kV) {
          if (!this.persistence) return;
          const iV = this._facebookClickIdChannel;
          this.persistence.refreshKey(iV.persistenceKey);
          const lV = this._getPersistedMetaIdentifier(iV);
          if (kV) return void iV.unregister();
          if (FV) return AF(GV) && vX.test(GV) ? this._storeMetaIdentifier(iV, GV, lV) : void iV.unregister();
          const fV = AF(VV) && WX.test(VV) ? VV : void 0,
            KV = this._readMetaCookie(iV);
          return KV && ((VV, GV, FV) => {
            const kV = VV.split(".");
            if (GV) return kV[3] === GV;
            if (!FV) return !0;
            const iV = FV.value.split(".");
            return kV[3] === iV[3] || Number(kV[2]) > Number(iV[2])
          })(KV, fV, lV) ? this._storeMetaIdentifier(iV, KV, lV) : fV ? (null == lV ? void 0 : lV.value.split(".")[3]) === fV ? {
            value: lV.value,
            pending: !lV.delivered
          } : this._storeMetaIdentifier(iV, `fb.1.${Date.now()}.${fV}`, lV) : lV ? {
            value: lV.value,
            pending: !lV.delivered
          } : void 0
        }
        _updateFacebookBrowserId(VV, GV, FV) {
          if (!this.persistence) return;
          const kV = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(kV.persistenceKey);
          const iV = this._getPersistedMetaIdentifier(kV);
          if (FV) return void kV.unregister();
          if (GV) return AF(VV) && SX.test(VV) ? this._storeMetaIdentifier(kV, VV, iV) : void kV.unregister();
          const lV = this._readMetaCookie(kV);
          return lV ? this._storeMetaIdentifier(kV, lV, iV) : iV ? {
            value: iV.value,
            pending: !iV.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(VV, GV) {
          if (!this.persistence) return;
          this.persistence.refreshKey(VV.persistenceKey);
          const FV = this._getPersistedMetaIdentifier(VV);
          (null == FV ? void 0 : FV.value) !== GV || FV.delivered || VV.register(GV, !0)
        }
        capture(VV, GV, FV) {
          var kV, iV;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void vf.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (qF(VV) || !AF(VV)) return void vf.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === VV && this._inCookielessMode()) return;
          const lV = !this.config.opt_out_useragent_filter && this._is_bot();
          if (lV && !this.config.__preview_capture_bot_pageviews) return;
          const fV = (null == FV ? void 0 : FV.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == fV ? void 0 : fV.isRateLimited) return void vf.critical("This capture call is ignored due to client rate limiting.");
          let KV;
          (null == GV ? void 0 : GV.$current_url) && !AF(null == GV ? void 0 : GV.$current_url) && (vf.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == GV || delete GV.$current_url), "$exception" !== VV || (null == FV ? void 0 : FV._originatedFromCaptureException) || vf.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (KV = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const yV = new Date,
            IV = (null == FV ? void 0 : FV.timestamp) || yV,
            dV = Ii(null == FV ? void 0 : FV.uuid, KK);
          let XV = {
            uuid: dV,
            event: VV,
            properties: this.calculateEventProperties(VV, GV || {}, IV, dV)
          };
          "$pageview" === VV && this.config.__preview_capture_bot_pageviews && lV && (XV.event = "$bot_pageview", XV.properties.$browser_type = "bot"), fV && (XV.properties.$lib_rate_limit_remaining_tokens = fV.remainingTokens);
          const MV = "$feature_flag_called" === VV && !1 === XV.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == FV ? void 0 : FV.$set) && !MV && (XV.$set = null == FV ? void 0 : FV.$set);
          const LV = OF(null == GV ? void 0 : GV.$set) ? GV.$set : void 0,
            jV = wF(null == GV ? void 0 : GV.$unset) ? GV.$unset : [],
            RV = (null == FV ? void 0 : FV.$unset) || [],
            eV = VV => {
              var GV;
              const kV = !!(null == FV ? void 0 : FV.$set) && VV in FV.$set;
              return {
                hasProvided: kV || !!LV && VV in LV,
                provided: kV ? null == FV || null === (GV = FV.$set) || void 0 === GV ? void 0 : GV[VV] : null == LV ? void 0 : LV[VV],
                unset: -1 !== jV.indexOf(VV) || -1 !== RV.indexOf(VV)
              }
            },
            gV = eV(aV),
            YV = eV(mV),
            wV = [{
              channel: this._facebookClickIdChannel,
              hasProvided: gV.hasProvided,
              update: this._updateFacebookClickId(null == KV ? void 0 : KV.fbclid, gV.provided, gV.hasProvided, gV.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: YV.hasProvided,
              update: this._updateFacebookBrowserId(YV.provided, YV.hasProvided, YV.unset)
            }];
          for (const {
              channel: aV,
              hasProvided: mV,
              update: DV
            }
            of wV) DV && !0 === XV.properties.$process_person_profile && DV.pending && !mV && !MV && (XV.$set = wi({
            [aV.property]: DV.value
          }, XV.$set));
          const oV = null == FV ? void 0 : FV.$unset;
          oV && (XV.$unset = oV);
          const OV = MV ? void 0 : this._calculate_set_once_properties(null == FV ? void 0 : FV.$set_once, VV !== NG, VV === sG);
          if (OV && (XV.$set_once = OV), (null == FV ? void 0 : FV._noTruncate) || (tV = this.config.properties_string_max_length, XV = function(VV, GV) {
              const FV = new Set;
              return function VV(kV, iV) {
                if (kV !== Object(kV)) return GV ? GV(kV) : kV;
                if (FV.has(kV)) return;
                let lV;
                if (FV.add(kV), wF(kV)) lV = [], Pf(kV, (GV => {
                  lV.push(VV(GV))
                }));
                else {
                  const GV = {};
                  Hf(EF(kV) ? zf(kV) : kV, ((kV, iV) => {
                    FV.has(kV) || (GV[iV] = VV(kV, iV))
                  })), lV = GV
                }
                return lV
              }(VV)
            }(XV, (VV => AF(VV) ? VV.slice(0, tV) : VV))), XV.timestamp = IV, qF(null == FV ? void 0 : FV.timestamp) || (XV.properties.$event_time_override_provided = !0, XV.properties.$event_time_override_system_time = yV), MV && (XV.properties = function(VV) {
              let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const FV = {},
                kV = GV => {
                  void 0 !== VV[GV] && (FV[GV] = VV[GV])
                };
              return Yl.forEach(kV), GV.forEach(kV), FV
            }(XV.properties, PX)), VV === pI || VV === aI) {
            const FV = null == GV ? void 0 : GV[BI],
              kV = null == GV ? void 0 : GV[mI];
            gX({
              id: FV,
              current_iteration: kV
            }), XV.$set = wi(wi({}, XV.$set), {}, {
              [iX({
                id: FV,
                current_iteration: kV
              }, VV === aI ? "responded" : "dismissed")]: !0
            })
          } else VV === cI && (XV.$set = wi(wi({}, XV.$set), {}, {
            [DI]: (new Date).toISOString()
          }));
          var tV;
          if (VV === EI) {
            const VV = null == GV ? void 0 : GV[rI];
            VV && (XV.$set = wi(wi({}, XV.$set), {}, {
              [`${uI}/${VV}`]: (new Date).toISOString()
            }))
          }
          const qV = wi(wi({}, XV.properties.$set), XV.$set);
          if (tF(qV) || this.setPersonPropertiesForFlags(qV), !pF(this.config.before_send)) {
            const VV = this._runBeforeSend(XV);
            if (!VV) return;
            XV = VV, XV.uuid = Ii(XV.uuid, KK)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && ZX(VV) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const AV = wV.filter((VV => {
            let {
              channel: GV,
              update: FV
            } = VV;
            var kV, iV, lV;
            const fV = null !== (kV = null === (iV = XV.$set) || void 0 === iV ? void 0 : iV[GV.property]) && void 0 !== kV ? kV : OF(null === (lV = XV.properties) || void 0 === lV ? void 0 : lV.$set) ? XV.properties.$set[GV.property] : void 0;
            return (null == FV ? void 0 : FV.pending) && fV === FV.value
          }));
          this._internalEventEmitter.emit("eventCaptured", XV);
          const TV = null !== (kV = null == FV ? void 0 : FV._url) && void 0 !== kV ? kV : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            cV = "recordings" === (null == FV ? void 0 : FV._batchKey) || /\/s\/(?:\?|$)/.test(TV),
            pV = wi(wi(wi({
              method: "POST",
              url: TV,
              data: XV,
              compression: "best-available",
              preferSyncCompression: null == FV ? void 0 : FV.send_instantly,
              timestampMode: cV ? "body" : "capture-body",
              batchKey: null == FV ? void 0 : FV._batchKey
            }, cV && (null === (iV = XV.properties) || void 0 === iV ? void 0 : iV.$session_id) ? {
              batchGroup: XV.properties.$session_id + (XV.properties.$window_id ? `-${XV.properties.$window_id}` : "")
            } : {}), (null == FV ? void 0 : FV.transport) ? {
              transport: FV.transport
            } : {}), AV.length ? {
              fireCallbackOnDrop: !0,
              callback: VV => {
                if (VV.statusCode >= 200 && 300 > VV.statusCode)
                  for (const {
                      channel: GV,
                      update: FV
                    }
                    of AV) this._markMetaIdentifierDelivered(GV, FV.value)
              }
            } : {});
          if (!this.config.request_batching || FV && !(null == FV ? void 0 : FV._batchKey) || (null == FV ? void 0 : FV.send_instantly)) {
            var BV;
            let VV;
            !pV.transport && !pV.callback && tF(null !== (BV = this.config.request_headers) && void 0 !== BV ? BV : {}) && this._isPageUnloading && (VV = "sendBeacon"), this._send_retriable_request(pV, VV)
          } else this._requestQueue.enqueue(pV);
          return XV
        }
        _addCaptureHook(VV) {
          return this.on("eventCaptured", (GV => VV(GV.event, GV)))
        }
        getExtension(VV) {
          var GV;
          return null === (GV = this._browserClientAdapter) || void 0 === GV ? void 0 : GV.getExtension(VV)
        }
        _getBrowserClientAdapter() {
          var VV;
          return null !== (VV = this._browserClientAdapter) && void 0 !== VV ? VV : this._browserClientAdapter = new aX(this)
        }
        _registerExtensionEventProperties(VV) {
          this._extensionEventPropertyProducers.push(VV);
          let GV = !0;
          return () => {
            if (!GV) return;
            GV = !1;
            const FV = this._extensionEventPropertyProducers.indexOf(VV); - 1 !== FV && this._extensionEventPropertyProducers.splice(FV, 1)
          }
        }
        _processCookieIdentityChange() {
          let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var GV, FV, kV;
          return !!(null === (GV = this.persistence) || void 0 === GV ? void 0 : GV.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (kV = this.sessionPersistence) || void 0 === kV || kV.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (FV = this.featureFlags) || void 0 === FV || FV.reset(), VV && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(VV, GV, FV, kV, lV) {
          if (FV = FV || new Date, !this.persistence || !this.sessionPersistence) return GV;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const fV = lV ? void 0 : this.persistence.remove_event_timer(VV);
          let KV = wi({}, GV);
          if (KV.token = this.config.token, KV.$config_defaults = this.config.defaults, this._inCookielessMode() && (KV[cG] = !0), "$snapshot" === VV) {
            const VV = wi(wi({}, this.persistence.properties()), this.sessionPersistence.properties());
            return KV.distinct_id = VV.distinct_id, (!AF(KV.distinct_id) && !aF(KV.distinct_id) || TF(KV.distinct_id)) && vf.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), KV
          }
          const yV = function(VV, GV, FV) {
            let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var lV, fV, KV, yV;
            if (!lF) return {};
            const IV = VV ? [...xy, ...GV || []] : [],
              [dV, XV] = bk(lF),
              [MV, LV] = function(VV) {
                for (let GV = 0; Gi.length > GV; GV++) {
                  const [FV, kV, iV] = Gi[GV], lV = VV.match(FV);
                  if (lV) {
                    const GV = iV && VV.match(iV) || lV;
                    return [kV, (null == GV ? void 0 : GV[1]) || ""]
                  }
                }
                return ["", ""]
              }(lF),
              jV = function() {
                const VV = "u" > typeof navigator ? navigator : void 0;
                return (null == VV ? void 0 : VV.brave) ? {
                  brave: !0
                } : {}
              }(),
              RV = {};
            qF(FV) || (RV.detectGoogleSearchApp = FV);
            const eV = {},
              gV = null === (lV = navigator) || void 0 === lV || null === (lV = lV.userAgentData) || void 0 === lV ? void 0 : lV.platform,
              YV = null === (fV = navigator) || void 0 === fV ? void 0 : fV.maxTouchPoints,
              wV = null == zG || null === (KV = zG.screen) || void 0 === KV ? void 0 : KV.width,
              oV = null == zG || null === (yV = zG.screen) || void 0 === yV ? void 0 : yV.height,
              OV = null == zG ? void 0 : zG.devicePixelRatio;
            qF(gV) || (eV.userAgentDataPlatform = gV), qF(YV) || (eV.maxTouchPoints = YV), qF(wV) || (eV.screenWidth = wV), qF(oV) || (eV.screenHeight = oV), qF(OV) || (eV.devicePixelRatio = OV);
            const tV = nf(Nf({
              $os: dV,
              $os_version: XV,
              $browser: xk(lF, navigator.vendor, jV, RV),
              $webview_app: MV,
              $webview_app_version: LV,
              $device: hk(lF),
              $device_type: Qk(lF, eV),
              $timezone: uy(),
              $timezone_offset: fI()
            }), {
              $current_url: Hy(kV ? Xi(null == VF ? void 0 : VF.href) : null == VF ? void 0 : VF.href, IV, Ny),
              $host: null == VF ? void 0 : VF.host,
              $pathname: null == VF ? void 0 : VF.pathname,
              $raw_user_agent: lF.length > 1e3 ? lF.substring(0, 997) + "..." : lF,
              $browser_version: Nk(lF, navigator.vendor, jV, RV),
              $browser_language: VI(),
              $browser_language_prefix: GI(),
              $screen_height: null == zG ? void 0 : zG.screen.height,
              $screen_width: null == zG ? void 0 : zG.screen.width,
              $viewport_height: null == zG ? void 0 : zG.innerHeight,
              $viewport_width: null == zG ? void 0 : zG.innerWidth,
              $lib: iV.LIB_NAME,
              $lib_version: iV.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return iV.SDK_DIST_CHANNEL && (tV.$sdk_dist_channel = iV.SDK_DIST_CHANNEL), tV
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: VV,
              windowId: GV
            } = this.sessionManager.checkAndGetSessionAndWindowId(lV, FV.getTime(), !0);
            KV.$session_id = VV, KV.$window_id = GV
          }
          this.sessionPropsManager && nf(KV, this.sessionPropsManager.getSessionProps());
          try {
            var IV;
            if (this.sessionRecording) {
              const GV = this.sessionRecording.sdkDebugProperties,
                FV = !this._replayDebugPropertiesPaused && ZX(VV);
              for (const VV in GV)(FV || MF(uX, VV)) && (KV[VV] = GV[VV])
            }
            KV.$sdk_debug_retry_queue_size = null === (IV = this._retryQueue) || void 0 === IV ? void 0 : IV.length
          } catch (VV) {
            KV.$sdk_debug_error_capturing_properties = String(VV)
          }
          let dV;
          if (this.requestRouter.region === XX && (KV.$lib_custom_api_host = this.config.api_host), dV = "$pageview" !== VV || lV ? "$pageleave" !== VV || lV ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(FV) : this.pageViewManager.doPageView(FV, kV), KV = nf(KV, dV), "$pageview" === VV && QG && (KV.title = QG.title), !qF(fV)) {
            const VV = FV.getTime() - fV;
            KV.$duration = parseFloat((VV / 1e3).toFixed(3))
          }
          lF && this.config.opt_out_useragent_filter && (KV.$browser_type = this._is_bot() ? "bot" : "browser");
          const XV = this.persistence.properties(),
            MV = this.sessionPersistence.properties(),
            LV = KV.$groups,
            jV = XV.$groups;
          OF(LV) && !tF(LV) && (KV.$groups = wi(wi({}, OF(jV) ? jV : {}), LV)), Hf(["$referrer", "$referring_domain"], (VV => {
            VV in XV && delete MV[VV]
          }));
          const RV = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const iV of this._extensionEventPropertyProducers.slice()) try {
              nf(RV, iV())
            } catch (VV) {
              vf.error("Failed to produce browser extension event properties", VV)
            }
          KV = nf({}, yV, XV, MV, wi(wi({}, RV), KV)), KV.$is_identified = this._isIdentified(), wF(this.config.property_denylist) ? Hf(this.config.property_denylist, (function(VV) {
            delete KV[VV]
          })) : vf.error(EX + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const eV = this.config.sanitize_properties;
          eV && (vf.error(JX), KV = eV(KV, VV));
          const gV = this._hasPersonProcessing();
          return KV.$process_person_profile = gV, gV && !lV && this._requirePersonProcessing("_calculate_event_properties"), KV
        }
        _calculate_set_once_properties(VV) {
          let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var kV;
          if (!this.persistence || !this._hasPersonProcessing()) return VV;
          if (this._personProcessingSetOncePropertiesSent && !FV) return VV;
          const iV = this.persistence.get_initial_props(),
            lV = null === (kV = this.sessionPropsManager) || void 0 === kV ? void 0 : kV.getSetOnceProps();
          let fV = nf({}, iV, lV || {}, VV || {});
          const KV = this.config.sanitize_properties;
          return KV && (vf.error(JX), fV = KV(fV, "$set_once")), GV && (this._personProcessingSetOncePropertiesSent = !0), tF(fV) ? void 0 : fV
        }
        register(VV, GV) {
          var FV;
          null === (FV = this.persistence) || void 0 === FV || FV.register(VV, GV)
        }
        register_once(VV, GV, FV) {
          var kV;
          null === (kV = this.persistence) || void 0 === kV || kV.register_once(VV, GV, FV)
        }
        register_for_session(VV) {
          var GV, FV;
          null === (GV = this.persistence) || void 0 === GV || GV.syncCookieProperties(), this._processCookieIdentityChange(), null === (FV = this.sessionPersistence) || void 0 === FV || FV.register(VV), Object.keys(VV).forEach((VV => this._sessionRegisteredPropKeys.add(VV))), this._persistSessionRegisteredPropKeys()
        }
        unregister(VV) {
          var GV;
          null === (GV = this.persistence) || void 0 === GV || GV.unregister(VV)
        }
        unregister_for_session(VV) {
          var GV;
          null === (GV = this.sessionPersistence) || void 0 === GV || GV.unregister(VV), this._sessionRegisteredPropKeys.delete(VV), this._persistSessionRegisteredPropKeys()
        }
        _register_single(VV, GV) {
          this.register({
            [VV]: GV
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((VV => {
            var GV;
            null === (GV = this.sessionPersistence) || void 0 === GV || GV.unregister(VV)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var VV;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (VV = this.sessionPersistence) || void 0 === VV ? void 0 : VV._disabled) || !aK._is_supported()) return void aK._remove(this._sessionRegisteredPropertiesStorageKey);
          const GV = [];
          this._sessionRegisteredPropKeys.forEach((VV => GV.push(VV))), GV.length > 0 ? aK._set(this._sessionRegisteredPropertiesStorageKey, GV) : aK._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(VV, GV) {
          var FV;
          return null === (FV = this.featureFlags) || void 0 === FV ? void 0 : FV.getFeatureFlag(VV, GV)
        }
        getFeatureFlagPayload(VV) {
          var GV;
          return null === (GV = this.featureFlags) || void 0 === GV ? void 0 : GV.getFeatureFlagPayload(VV)
        }
        getFeatureFlagResult(VV, GV) {
          var FV;
          return null === (FV = this.featureFlags) || void 0 === FV ? void 0 : FV.getFeatureFlagResult(VV, GV)
        }
        getAllFeatureFlags() {
          var VV, GV;
          return null !== (VV = null === (GV = this.featureFlags) || void 0 === GV ? void 0 : GV.getAllFeatureFlags()) && void 0 !== VV ? VV : []
        }
        isFeatureEnabled(VV, GV) {
          var FV, kV;
          return null !== (FV = null === (kV = this.featureFlags) || void 0 === kV ? void 0 : kV.isFeatureEnabled(VV, GV)) && void 0 !== FV ? FV : null == GV ? void 0 : GV.defaultValue
        }
        reloadFeatureFlags() {
          var VV;
          null === (VV = this.featureFlags) || void 0 === VV || VV.reloadFeatureFlags()
        }
        updateFlags(VV, GV, FV) {
          var kV;
          null === (kV = this.featureFlags) || void 0 === kV || kV.updateFlags(VV, GV, FV)
        }
        updateEarlyAccessFeatureEnrollment(VV, GV, FV) {
          var kV;
          null === (kV = this.featureFlags) || void 0 === kV || kV.updateEarlyAccessFeatureEnrollment(VV, GV, FV)
        }
        getEarlyAccessFeatures(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FV = arguments.length > 2 ? arguments[2] : void 0;
          var kV;
          return null === (kV = this.featureFlags) || void 0 === kV ? void 0 : kV.getEarlyAccessFeatures(VV, GV, FV)
        }
        on(VV, GV) {
          return this._internalEventEmitter.on(VV, GV)
        }
        onFeatureFlags(VV) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(VV) : (VV([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(VV) {
          return this.surveys ? this.surveys.onSurveysLoaded(VV) : (VV([], {
            isLoaded: !1,
            error: UX
          }), () => {})
        }
        onSessionId(VV) {
          var GV, FV;
          return null !== (GV = null === (FV = this.sessionManager) || void 0 === FV ? void 0 : FV.onSessionId(VV)) && void 0 !== GV ? GV : () => {}
        }
        getSurveys(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(VV, GV) : VV([], {
            isLoaded: !1,
            error: UX
          })
        }
        getActiveMatchingSurveys(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(VV, GV) : VV([], {
            isLoaded: !1,
            error: UX
          })
        }
        onActiveMatchingSurveysChanged(VV) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(VV) : (VV([], {
            isLoaded: !1,
            error: UX
          }), () => {})
        }
        renderSurvey(VV, GV) {
          var FV;
          null === (FV = this.surveys) || void 0 === FV || FV.renderSurvey(VV, GV)
        }
        displaySurvey(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wX;
          var FV;
          null === (FV = this.surveys) || void 0 === FV || FV.displaySurvey(VV, GV)
        }
        cancelPendingSurvey(VV) {
          var GV;
          null === (GV = this.surveys) || void 0 === GV || GV.cancelPendingSurvey(VV)
        }
        canRenderSurvey(VV) {
          var GV, FV;
          return null !== (GV = null === (FV = this.surveys) || void 0 === FV ? void 0 : FV.canRenderSurvey(VV)) && void 0 !== GV ? GV : {
            visible: !1,
            disabledReason: UX
          }
        }
        canRenderSurveyAsync(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var FV, kV;
          return null !== (FV = null === (kV = this.surveys) || void 0 === kV ? void 0 : kV.canRenderSurveyAsync(VV, GV)) && void 0 !== FV ? FV : Promise.resolve({
            visible: !1,
            disabledReason: UX
          })
        }
        _validateIdentifyId(VV) {
          return !VV || TF(VV) ? (vf.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === VV ? (vf.critical(`The string "${VV}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(VV.toLowerCase()) && !["undefined", "null"].includes(VV.toLowerCase()) || (vf.critical(`The string "${VV}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(VV, GV, FV) {
          if (!this.__loaded || !this.persistence) return vf.uninitializedWarning("posthog.identify");
          if (aF(VV) && (VV = VV.toString(), vf.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(VV)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const kV = this.get_distinct_id(),
            iV = this.persistence.syncCookieProperties() && this.get_distinct_id() !== kV,
            lV = this._processCookieIdentityChange(!1),
            fV = this.persistence._beginCookieSyncSuppression();
          let KV = !1;
          try {
            const kV = this.get_distinct_id();
            this.register({
              $user_id: VV
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: kV
            }, ""), VV !== kV && VV !== this.get_property("__alias") && (this.unregister(cV), this.register({
              distinct_id: VV
            }));
            const fV = (this.persistence.get_property("$user_state") || "anonymous") === vG,
              IV = VV !== kV,
              dV = !IV && fV;
            if (IV && fV) {
              var yV;
              const iV = this.config.reuseAnonymousId ? {
                distinct_id: VV
              } : {
                distinct_id: VV,
                $anon_distinct_id: kV
              };
              this.persistence.set_property(YG, SG), this.setPersonPropertiesForFlags({
                $set: GV || {},
                $set_once: FV || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", iV, {
                $set: GV || {},
                $set_once: FV || {}
              }) && (this._cachedPersonProperties = dX(VV, GV, FV)), null === (yV = this.featureFlags) || void 0 === yV || yV.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : kV)
            } else if (dV) {
              this.persistence.set_property(YG, SG);
              const kV = GV || {},
                iV = FV || {};
              this.setPersonPropertiesForFlags({
                $set: kV,
                $set_once: iV
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: kV,
                $set_once: iV
              }) && (this._cachedPersonProperties = dX(VV, GV, FV))
            } else(GV || FV) && this.setPersonProperties(GV, FV);
            IV || iV || lV ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(eV)) : dV && (GV || FV) && this.reloadFeatureFlags(), KV = !0
          } finally {
            fV && this.persistence._endCookieSyncSuppression(KV)
          }
        }
        setPersonProperties(VV, GV) {
          if (!VV && !GV) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const FV = dX(this.get_distinct_id(), VV, GV);
          this._cachedPersonProperties !== FV ? (this.setPersonPropertiesForFlags({
            $set: VV || {},
            $set_once: GV || {}
          }, !0), this.capture("$set", {
            $set: VV || {},
            $set_once: GV || {}
          }) && (this._cachedPersonProperties = FV)) : vf.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(VV) {
          var GV;
          const FV = (wF(VV) ? VV : [VV]).filter((VV => AF(VV) && VV.length > 0));
          0 !== FV.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (GV = this.featureFlags) || void 0 === GV || GV.unsetPersonPropertiesForFlags(FV, !0), this.capture("$set", {
            $unset: FV
          }), this._cachedPersonProperties = null)
        }
        group(VV, GV, FV) {
          var kV;
          if (!VV || !GV) return void vf.error("posthog.group requires a group type and group key");
          null === (kV = this.persistence) || void 0 === kV || kV.syncCookieProperties(), this._processCookieIdentityChange();
          const iV = this.getGroups(),
            lV = iV[VV] !== GV;
          if (lV && this.resetGroupPropertiesForFlags(VV), this.register({
              $groups: wi(wi({}, iV), {}, {
                [VV]: GV
              })
            }), (lV || FV) && this._hasPersonProcessing()) {
            const kV = {
              $group_type: VV,
              $group_key: GV
            };
            FV && (kV.$group_set = FV), this.capture(NG, kV)
          }
          FV && this.setGroupPropertiesForFlags({
            [VV]: FV
          }), lV && !FV && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(VV) {
          let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var FV;
          null === (FV = this.featureFlags) || void 0 === FV || FV.setPersonPropertiesForFlags(VV, GV)
        }
        resetPersonPropertiesForFlags() {
          let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var GV;
          null === (GV = this.featureFlags) || void 0 === GV || GV.resetPersonPropertiesForFlags(VV)
        }
        setGroupPropertiesForFlags(VV) {
          let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var FV;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (FV = this.featureFlags) || void 0 === FV || FV.setGroupPropertiesForFlags(VV, GV))
        }
        resetGroupPropertiesForFlags(VV) {
          var GV;
          null === (GV = this.featureFlags) || void 0 === GV || GV.resetGroupPropertiesForFlags(VV)
        }
        reset(VV) {
          const GV = mF(VV) ? VV : null == VV ? void 0 : VV.resetDeviceID,
            FV = mF(VV) || null == VV ? void 0 : VV.bootstrap;
          this._reset(GV, !1, FV)
        }
        _reset(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FV = arguments.length > 2 ? arguments[2] : void 0;
          var kV, iV, lV, fV, KV, yV;
          if (vf.info("reset"), !this.__loaded) return vf.uninitializedWarning("posthog.reset");
          const IV = null == FV ? void 0 : FV.sessionID;
          this.config.bootstrap = FV || (null === (kV = this._originalUserConfig) || void 0 === kV ? void 0 : kV.bootstrap) || {}, null === (iV = this.featureFlags) || void 0 === iV || null === (lV = iV.updateConfig) || void 0 === lV || lV.call(iV, this.config, this._shouldDisableFlags());
          const dV = this.get_property(AV),
            XV = this.get_property(TV),
            MV = this.get_property(HV);
          null === (fV = this.sessionRecording) || void 0 === fV || fV.flushBeforeIdentityReset();
          const LV = this.is_capturing();
          GV || this.consent.reset(), GV || !LV || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const jV = null === (KV = this.persistence) || void 0 === KV || null === (yV = KV._beginCookieSyncSuppression) || void 0 === yV ? void 0 : yV.call(KV),
            RV = this._isConsentTransition;
          this._isConsentTransition = RV || GV;
          let eV = !1;
          try {
            var gV, YV, wV, oV, OV, tV, qV, cV, pV, aV, BV, mV, DV;
            if (null === (gV = this.persistence) || void 0 === gV || gV.clear(), null === (YV = this.sessionPersistence) || void 0 === YV || YV.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), qF(MV) || null === (aV = this.persistence) || void 0 === aV || aV.register({
                $session_recording_remote_config: MV
              }), null === (wV = this.surveys) || void 0 === wV || wV.reset(), null === (oV = this.featureFlags) || void 0 === oV || oV.reset(), null === (OV = this.conversations) || void 0 === OV || OV.reset(), null === (tV = this.logs) || void 0 === tV || tV.reset(), null === (qV = this.metrics) || void 0 === qV || qV.reset(), null === (cV = this.persistence) || void 0 === cV || cV.set_property("$user_state", "anonymous"), null === (pV = this.sessionManager) || void 0 === pV || pV.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: TG,
              $device_id: null
            }, "");
            else {
              const GV = this.config.get_device_id(KK());
              this.register_once({
                distinct_id: GV,
                $device_id: VV ? GV : dV
              }, ""), VV || qF(XV) || this.register({
                [TV]: XV
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), FV && (FV.distinctID && !this._inCookielessMode() && (null === (DV = this.persistence) || void 0 === DV || DV.set_property("$user_state", FV.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: FV.distinctID
              })), null === (BV = this.featureFlags) || void 0 === BV || BV.initialize(), !pF(IV) && !(null === (mV = this.sessionManager) || void 0 === mV ? void 0 : mV.setBootstrapSessionId(IV, !0)))) {
              const VV = wi({}, FV);
              delete VV.sessionID, this.config.bootstrap = VV
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, eV = !0
          } finally {
            var CV, UV;
            this._isConsentTransition = RV, jV && (null === (CV = this.persistence) || void 0 === CV || null === (UV = CV._endCookieSyncSuppression) || void 0 === UV || UV.call(CV, eV))
          }
          this.reloadFeatureFlags()
        }
        shutdown(VV) {
          var GV = this;
          return PF((function*() {
            if (!GV.__loaded) return void vf.uninitializedWarning("posthog.shutdown");
            GV._isShutdown = !0, clearTimeout(GV._extensionInitTimeout), GV._extensionInitTimeout = void 0;
            const VV = GV._featureFlagsReloadingUnsubscribe;
            GV._featureFlagsReloadingUnsubscribe = void 0;
            for (const FV of [() => {
                var VV;
                return null === (VV = GV.sessionRecording) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = GV.logs) || void 0 === VV ? void 0 : VV.flushLogs("sendBeacon")
              }, () => {
                var VV;
                return null === (VV = GV.metrics) || void 0 === VV ? void 0 : VV.flush("sendBeacon")
              }, () => {
                var VV;
                return null === (VV = GV.metrics) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = GV.logs) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = GV.surveys) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = GV.autocapture) || void 0 === VV ? void 0 : VV.dispose()
              }, () => null == VV ? void 0 : VV(), () => {
                var VV;
                return null === (VV = GV._requestQueue) || void 0 === VV ? void 0 : VV.unload()
              }, () => {
                var VV;
                return null === (VV = GV._retryQueue) || void 0 === VV ? void 0 : VV.unload()
              }, () => {
                var VV;
                return null === (VV = GV.featureFlags) || void 0 === VV ? void 0 : VV.destroy()
              }, () => {
                var VV;
                return null === (VV = GV.persistence) || void 0 === VV ? void 0 : VV.destroy()
              }, () => {
                var VV;
                return null === (VV = GV.sessionPersistence) || void 0 === VV ? void 0 : VV.destroy()
              }]) try {
              const VV = FV();
              VV && oF(VV.then) && VV.then(void 0, (VV => {
                vf.error("Error during shutdown", VV)
              }))
            } catch (VV) {
              vf.error("Error during shutdown", VV)
            }
          }))()
        }
        setIdentity(VV, GV) {
          var FV;
          delete this.config.identity_claims, this.config.identity_distinct_id = VV, this.config.identity_hash = GV, this.alias(VV), null === (FV = this.conversations) || void 0 === FV || FV._onIdentityChanged()
        }
        clearIdentity() {
          var VV;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (VV = this.conversations) || void 0 === VV || VV._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var VV, GV;
          return null !== (VV = null === (GV = this.sessionManager) || void 0 === GV ? void 0 : GV.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== VV ? VV : ""
        }
        get_session_replay_url(VV) {
          if (!this.sessionManager) return "";
          const {
            sessionId: GV,
            sessionStartTimestamp: FV
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let kV = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${GV}`);
          if ((null == VV ? void 0 : VV.withTimestamp) && FV) {
            var iV;
            const GV = null !== (iV = VV.timestampLookBack) && void 0 !== iV ? iV : 10;
            if (!FV) return kV;
            kV += `?t=${Math.max(Math.floor(((new Date).getTime()-FV)/1e3)-GV,0)}`
          }
          return kV
        }
        alias(VV, GV) {
          return VV === this.get_property("$people_distinct_id") ? (vf.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (qF(GV) && (GV = this.get_distinct_id()), VV !== GV ? (this._register_single(cV, VV), this.capture("$create_alias", {
            alias: VV,
            distinct_id: GV
          })) : (vf.warn("alias matches current distinct_id - skipping api call."), this.identify(VV), -1)) : void 0
        }
        set_config(VV) {
          const GV = wi({}, this.config);
          if (OF(VV)) {
            var FV, kV, iV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV;
            nf(this.config, NX(VV));
            const OV = this._is_persistence_disabled();
            if (this.persistence) {
              const VV = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var gV, YV;
              if (VV && this.sessionPersistence !== this.persistence && (null === (gV = this.sessionPersistence) || void 0 === gV || gV.remove(), null === (YV = this.sessionPersistence) || void 0 === YV || YV.destroy()), this.persistence.update_config(this.config, GV, OV), VV) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new wI(wi(wi({}, this.config), {}, {
                persistence: "sessionStorage"
              }), OV, !1);
              else {
                var wV;
                null === (wV = this.sessionPersistence) || void 0 === wV || wV.update_config(wi(wi({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), wi(wi({}, GV), {}, {
                  persistence: "sessionStorage"
                }), OV)
              }
            }
            const tV = this._checkLocalStorageForDebug(this.config.debug);
            var oV;
            mF(tV) && (this.config.debug = tV), mF(this.config.debug) && (this.config.debug ? (lV.DEBUG = !0, jK._is_supported() && jK._set("ph_debug", !0), vf.info("set_config", {
              config: VV,
              oldConfig: GV,
              newConfig: wi({}, this.config)
            })) : (lV.DEBUG = !1, jK._is_supported() && jK._remove("ph_debug"))), null === (FV = this.featureFlags) || void 0 === FV || null === (kV = FV.updateConfig) || void 0 === kV || kV.call(FV, this.config, this._shouldDisableFlags()), null === (iV = this.exceptionObserver) || void 0 === iV || iV.onConfigChange(), null === (fV = this.exceptions) || void 0 === fV || fV.onConfigChange(), null === (KV = this.metrics) || void 0 === KV || KV.onConfigChange(), null === (yV = this.webMCP) || void 0 === yV || yV.startIfEnabled(), null === (IV = this.sessionRecording) || void 0 === IV || IV.startIfEnabledOrStop(), null === (dV = this.tracingHeaders) || void 0 === dV || dV.startIfEnabledOrStop(), null === (XV = this.autocapture) || void 0 === XV || XV.startIfEnabled(), null === (MV = this.heatmaps) || void 0 === MV || MV.startIfEnabled(), ("capture_pageview" in VV || "disable_capture_url_hashes" in VV) && (null === (oV = this.historyAutocapture) || void 0 === oV || oV.startIfEnabledOrStop()), null === (LV = this.exceptionObserver) || void 0 === LV || LV.startIfEnabledOrStop(), null === (jV = this.deadClicksAutocapture) || void 0 === jV || jV.startIfEnabledOrStop(), null === (RV = this.surveys) || void 0 === RV || RV.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (eV = this.externalIntegrations) || void 0 === eV || eV.startIfEnabledOrStop(), !GV.segment && this.config.segment && this.persistence && py(this, DX, !1)
          }
        }
        _overrideSDKInfo(VV, GV) {
          lV.LIB_NAME = VV, lV.LIB_VERSION = GV
        }
        startSessionRecording(VV) {
          const GV = !0 === VV,
            FV = {
              sampling: GV || !!(null == VV ? void 0 : VV.sampling),
              linked_flag: GV || !!(null == VV ? void 0 : VV.linked_flag),
              url_trigger: GV || !!(null == VV ? void 0 : VV.url_trigger),
              event_trigger: GV || !!(null == VV ? void 0 : VV.event_trigger)
            };
          var kV, iV, lV, fV, KV;
          Object.values(FV).some(Boolean) && (null === (kV = this.sessionManager) || void 0 === kV || kV.checkAndGetSessionAndWindowId(), FV.sampling && (null === (iV = this.sessionRecording) || void 0 === iV || iV.overrideSampling()), FV.linked_flag && (null === (lV = this.sessionRecording) || void 0 === lV || lV.overrideLinkedFlag()), FV.url_trigger && (null === (fV = this.sessionRecording) || void 0 === fV || fV.overrideTrigger("url")), FV.event_trigger && (null === (KV = this.sessionRecording) || void 0 === KV || KV.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var VV;
          return !!(null === (VV = this.sessionRecording) || void 0 === VV ? void 0 : VV.started)
        }
        captureException(VV, GV) {
          try {
            if (!this.exceptions) return;
            const FV = this.exceptions.buildProperties(VV, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(wi(wi({}, FV), GV))
          } catch (VV) {
            return
          }
        }
        addExceptionStep(VV, GV) {
          var FV;
          null === (FV = this.exceptions) || void 0 === FV || FV.addExceptionStep(VV, GV)
        }
        captureLog(VV) {
          var GV;
          null === (GV = this.logs) || void 0 === GV || GV.captureLog(VV)
        }
        get logger() {
          var GV, FV;
          return null !== (GV = null === (FV = this.logs) || void 0 === FV ? void 0 : FV.logger) && void 0 !== GV ? GV : VV._noopLogger
        }
        startExceptionAutocapture(VV) {
          this.set_config({
            capture_exceptions: null == VV || VV
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(VV) {
          var GV, FV;
          return null !== (GV = null === (FV = this.toolbar) || void 0 === FV ? void 0 : FV.loadToolbar(VV)) && void 0 !== GV && GV
        }
        get_property(VV) {
          var GV;
          return null === (GV = this.persistence) || void 0 === GV ? void 0 : GV.props[VV]
        }
        getSessionProperty(VV) {
          var GV;
          return null === (GV = this.sessionPersistence) || void 0 === GV ? void 0 : GV.props[VV]
        }
        toString() {
          var VV;
          let GV = null !== (VV = this.config.name) && void 0 !== VV ? VV : HX;
          return GV !== HX && (GV = "posthog." + GV), GV
        }
        _isIdentified() {
          var VV, GV;
          return "identified" === (null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.get_property("$user_state")) || "identified" === (null === (GV = this.sessionPersistence) || void 0 === GV ? void 0 : GV.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var VV, GV;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && tF(this.getGroups()) && !(null === (VV = this.persistence) || void 0 === VV || null === (VV = VV.props) || void 0 === VV ? void 0 : VV.__alias) && !(null === (GV = this.persistence) || void 0 === GV || null === (GV = GV.props) || void 0 === GV ? void 0 : GV.$epp))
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
        _requirePersonProcessing(VV) {
          return "never" === this.config.person_profiles ? (vf.error(VV + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(AG, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const VV = this.consent.isOptedOut();
          return this.config.disable_persistence || VV && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var VV, GV;
          const FV = this._is_persistence_disabled();
          var kV, iV, lV;
          return this.is_capturing() || null === (kV = this.logs) || void 0 === kV || kV._onOptOut(), (null === (VV = this.persistence) || void 0 === VV ? void 0 : VV._disabled) !== FV && (null === (iV = this.persistence) || void 0 === iV || iV.set_disabled(FV)), (null === (GV = this.sessionPersistence) || void 0 === GV ? void 0 : GV._disabled) !== FV && (null === (lV = this.sessionPersistence) || void 0 === lV || lV.set_disabled(FV)), this._persistSessionRegisteredPropKeys(), FV
        }
        opt_in_capturing(GV) {
          var FV;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var kV, iV, lV, fV, KV, yV;
              null === (kV = this.sessionRecording) || void 0 === kV || kV.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (iV = this.sessionManager) || void 0 === iV || iV.destroy(), null === (lV = this.pageViewManager) || void 0 === lV || lV.destroy(), this.sessionManager = new GX(this), this.pageViewManager = new Dy(this), this.persistence && (this.sessionPropsManager = new bd(this, this.sessionManager, this.persistence));
              const GV = null !== (fV = null === (KV = this.config.__extensionClasses) || void 0 === KV ? void 0 : KV.sessionRecording) && void 0 !== fV ? fV : null === (yV = VV.__defaultExtensionClasses) || void 0 === yV ? void 0 : yV.sessionRecording;
              var IV, dV;
              GV && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new GV(this)), this._lastRemoteConfig && (null === (IV = this.sessionRecording) || void 0 === IV || null === (dV = IV.onRemoteConfig) || void 0 === dV || dV.call(IV, this._lastRemoteConfig)))
            }
            var XV, MV;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (FV = this.sessionRecording) || void 0 === FV || FV.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (XV = this.surveys) || void 0 === XV || XV.loadIfEnabled()), (qF(null == GV ? void 0 : GV.captureEventName) || (null == GV ? void 0 : GV.captureEventName)) && this.capture(null !== (MV = null == GV ? void 0 : GV.captureEventName) && void 0 !== MV ? MV : "$opt_in", null == GV ? void 0 : GV.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else vf.warn(CX)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : vf.warn(CX)
        }
        _enterCookielessMode() {
          var VV, GV;
          const FV = this.sessionRecording;
          null == FV || FV.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: TG,
            $device_id: null
          }), this._removeExtension(FV), this.sessionRecording = void 0, null === (VV = this.sessionManager) || void 0 === VV || VV.destroy(), null === (GV = this.pageViewManager) || void 0 === GV || GV.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const VV = this.consent.consent;
          return 1 === VV ? "granted" : 0 === VV ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return hG ? FX(hG, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          QG && ("visible" === QG.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(nG, {
            title: QG.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (QG.removeEventListener(OV, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Qf(QG, OV, this._visibilityStateListener)))
        }
        debug(VV) {
          !1 === VV ? (null == zG || zG.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == zG || zG.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const VV = this._originalUserConfig || {};
          return "advanced_disable_flags" in VV ? !!VV.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (vf.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(VV, GV, FV, kV, iV) {
            const lV = GV in VV && !pF(VV[GV]),
              fV = FV in VV && !pF(VV[FV]);
            return lV ? VV[GV] : !!fV && (iV && iV.warn(`Config field '${FV}' is deprecated. Please use '${GV}' instead. The old field will be removed in a future major version.`), VV[FV])
          }(VV, "advanced_disable_flags", "advanced_disable_decide", 0, vf)
        }
        _runBeforeSend(VV) {
          var GV;
          if (pF(this.config.before_send)) return VV;
          const FV = Object.keys(null !== (GV = VV.properties) && void 0 !== GV ? GV : {}).filter(CF),
            kV = wF(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let iV = VV;
          for (const lV of kV) try {
            if (iV = lV(iV), pF(iV)) {
              const GV = `Event '${VV.event}' was rejected in beforeSend function`;
              return DF(VV.event) ? vf.warn(`${GV}. This can cause unexpected behavior.`) : vf.info(GV), null
            }
            iV.properties && !tF(iV.properties) || vf.warn(`Event '${VV.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (GV) {
            return vf.error(`Error in beforeSend function for event '${VV.event}':`, GV), null
          }
          for (const lV of FV)
            if (iV.properties && pF(iV.properties[lV])) return vf.warn(`Event '${VV.event}' had its '${lV}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return iV
        }
        getPageViewId() {
          var VV;
          return null === (VV = this.pageViewManager._currentPageview) || void 0 === VV ? void 0 : VV.pageViewId
        }
        captureTraceFeedback(VV, GV) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(VV),
            $ai_feedback_text: GV
          })
        }
        captureTraceMetric(VV, GV, FV) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(VV),
            $ai_metric_name: GV,
            $ai_metric_value: String(FV)
          })
        }
        _checkLocalStorageForDebug(VV) {
          const GV = mF(VV) && !VV,
            FV = jK._is_supported() && "true" === jK._get("ph_debug");
          return !GV && (!!FV || VV)
        }
      };
    bX.__defaultExtensionClasses = {}, bX._noopLogger = (() => {
        const VV = () => {};
        return {
          trace: VV,
          debug: VV,
          info: VV,
          warn: VV,
          error: VV,
          fatal: VV
        }
      })(),
      function(VV, GV) {
        for (let FV = 0; GV.length > FV; FV++) VV.prototype[GV[FV]] = sf(VV.prototype[GV[FV]])
      }(bX, ["identify"]);
    var hX = class {
      constructor(VV) {
        this.disabled = !1 === VV;
        const GV = OF(VV) ? VV : {};
        this.thresholdPx = GV.threshold_px || 30, this.timeoutMs = GV.timeout_ms || 1e3, this.clickCount = GV.click_count || 3, this.clicks = []
      }
      isRageClick(VV, GV, FV) {
        if (this.disabled) return !1;
        const kV = this.clicks[this.clicks.length - 1];
        if (kV && Math.abs(VV - kV.x) + Math.abs(GV - kV.y) < this.thresholdPx && this.timeoutMs > FV - kV.timestamp) {
          if (this.clicks.push({
              x: VV,
              y: GV,
              timestamp: FV
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: VV,
          y: GV,
          timestamp: FV
        }];
        return !1
      }
    };
    const QX = "$copy_autocapture",
      VM = Sf("[AutoCapture]");

    function GM(VV, GV) {
      return GV.length > VV ? GV.slice(0, VV) + "..." : GV
    }

    function FM(VV) {
      if (VV.previousElementSibling) return VV.previousElementSibling;
      let GV = VV;
      do {
        GV = GV.previousSibling
      } while (GV && !CK(GV));
      return GV
    }
    var kM = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(VV) {
          var GV;
          if (!yy(VV)) return !0;
          const FV = null !== (GV = this._refreshConfig().css_selector_ignorelist) && void 0 !== GV ? GV : sK,
            kV = new Set;
          let iV = VV;
          for (; iV;) {
            if (kV.size >= 1e3 || kV.has(iV)) return !0;
            kV.add(iV);
            const VV = iV,
              GV = ZK(VV);
            if (MF(GV, "ph-no-capture") || MF(GV, "ph-sensitive") || Iy(VV) || FV.some((GV => HK(VV, GV)))) return !0;
            const lV = iV.parentNode;
            iV = EK(lV) ? lV.host : lV && CK(lV) ? lV : null
          }
          return !1
        }
        _trackPointer(VV) {
          if (!this.isEnabled || "pointercancel" === VV.type) return void this._clearPointer();
          if ("pointerdown" === VV.type) {
            this._clearPointer();
            const FV = SK(VV);
            var GV;
            return void(VV.isPrimary && 0 === VV.button && !VV.ctrlKey && FV && CK(FV) && (this._pointerDown = {
              target: FV,
              excluded: this._isExcludedPointerTarget(FV),
              id: VV.pointerId,
              x: VV.clientX,
              y: VV.clientY,
              released: !1,
              distinctId: null === (GV = this._client) || void 0 === GV ? void 0 : GV.distinctId
            }))
          }
          const FV = this._pointerDown;
          FV && (VV.pointerId !== FV.id || Math.abs(VV.clientX - FV.x) > 5 || Math.abs(VV.clientY - FV.y) > 5 ? this._clearPointer() : "pointerup" === VV.type && (FV.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(VV) {
          var GV;
          const FV = this._pointerDown;
          this._clearPointer();
          const kV = SK(VV);
          if ((null == FV ? void 0 : FV.released) && FV.target.isConnected && FV.distinctId === (null === (GV = this._client) || void 0 === GV ? void 0 : GV.distinctId) && VV.pointerId === FV.id && (VV.detail > 0 || "touch" === VV.pointerType || "pen" === VV.pointerType) && 0 === VV.button && 5 >= Math.abs(VV.clientX - FV.x) && 5 >= Math.abs(VV.clientY - FV.y) && kV && (UK(kV, "html") || UK(kV, "body"))) {
            var iV;
            if (FV.excluded) return null;
            const VV = null !== (iV = this._refreshConfig().css_selector_ignorelist) && void 0 !== iV ? iV : sK;
            return [kV, null == QG ? void 0 : QG.documentElement, null == QG ? void 0 : QG.body].some((GV => {
              if (!GV) return !1;
              const FV = ZK(GV);
              return MF(FV, "ph-no-capture") || MF(FV, "ph-sensitive") || !yy(GV) || Iy(GV) || VV.some((VV => HK(GV, VV)))
            })) ? null : FV.target
          }
        }
        constructor(VV) {
          this._configSource = VV, this.name = qX, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new hX(this._config.rageclick), this._elementSelectors = null
        }
        setup(VV) {
          this._compileUrlPatterns(), this._client = VV;
          const GV = VV.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? GV.dispose() : (this._remoteConfigSubscription = GV, this.startIfEnabled())
        }
        dispose() {
          var VV;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var VV, GV;
          return this._refreshConfig(), this._config.url_allowlist = null === (VV = this._config.url_allowlist) || void 0 === VV ? void 0 : VV.map((VV => new RegExp(VV))), this._config.url_ignorelist = null === (GV = this._config.url_ignorelist) || void 0 === GV ? void 0 : GV.map((VV => new RegExp(VV))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void VM.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!zG || !QG) return;
          const VV = this._domEventHandler = VV => {
            VV = VV || (null == zG ? void 0 : zG.event);
            try {
              if ("blur" === VV.type) return void this._clearPointer();
              if (0 === VV.type.indexOf("pointer")) return void this._trackPointer(VV);
              const GV = "click" === VV.type ? this._recoverClickTarget(VV) : void 0;
              if (cF(GV)) return;
              this._captureEvent(VV, "$autocapture", GV)
            } catch (VV) {
              VM.error("Failed to capture event", VV)
            }
          };
          if (Qf(zG, "blur", VV), Qf(QG, "submit", VV, {
              capture: !0
            }), Qf(QG, "change", VV, {
              capture: !0
            }), Qf(QG, "click", VV, {
              capture: !0
            }), Hf(["pointerdown", "pointermove", "pointerup", "pointercancel"], (GV => {
              Qf(QG, GV, VV, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const VV = this._copiedTextHandler = VV => {
              VV = VV || (null == zG ? void 0 : zG.event);
              try {
                this._captureEvent(VV, QX)
              } catch (VV) {
                VM.error("Failed to capture clipboard event", VV)
              }
            };
            Qf(QG, "copy", VV, {
              capture: !0
            }), Qf(QG, "cut", VV, {
              capture: !0
            }), Qf(QG, "paste", VV, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == zG || zG.removeEventListener("blur", this._domEventHandler), Hf(["pointerdown", "pointermove", "pointerup", "pointercancel"], (VV => {
            null == QG || QG.removeEventListener(VV, this._domEventHandler, !0)
          })), null == QG || QG.removeEventListener("submit", this._domEventHandler, !0), null == QG || QG.removeEventListener("change", this._domEventHandler, !0), null == QG || QG.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == QG || QG.removeEventListener("copy", this._copiedTextHandler, !0), null == QG || QG.removeEventListener("cut", this._copiedTextHandler, !0), null == QG || QG.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(VV) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !VV.ok) return void this.startIfEnabled();
          const GV = VV.config;
          GV.elementsChainAsString && (this._elementsChainAsString = GV.elementsChainAsString);
          const FV = GV.autocapture_opt_out;
          var kV;
          mF(FV) && (null === (kV = this._client) || void 0 === kV || kV.kv.set("$autocapture_disabled_server_side", FV), this._isDisabledServerSide = FV), this.startIfEnabled()
        }
        setElementSelectors(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          VV.size ? this._elementSelectorsByOwner.set(GV, new Set(VV)) : this._elementSelectorsByOwner.delete(GV);
          const FV = new Set;
          this._elementSelectorsByOwner.forEach((VV => {
            VV.forEach((VV => FV.add(VV)))
          })), this._elementSelectors = FV
        }
        getElementSelectors(VV, GV) {
          var FV;
          const kV = [];
          return null === (FV = this._elementSelectors) || void 0 === FV || FV.forEach((FV => {
            const iV = null == QG ? void 0 : QG.querySelectorAll(FV);
            null == iV || iV.forEach((iV => {
              VV !== iV && GV !== iV || MF(kV, FV) || kV.push(FV)
            }))
          })), kV
        }
        get isEnabled() {
          var VV, GV;
          if (this._disposed) return !1;
          const FV = null === (VV = this._client) || void 0 === VV ? void 0 : VV.kv.get(UV),
            kV = this._isDisabledServerSide,
            iV = this._refreshConfig();
          if (!iV.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const lV = iV.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (cF(kV) && !mF(FV) && !lV) return !1;
          const fV = null !== (GV = this._isDisabledServerSide) && void 0 !== GV ? GV : !!FV;
          return !!iV.enabled && !fV
        }
        _captureEvent(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            FV = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let kV = FV || SK(VV);
          JK(kV) && (kV = kV.parentNode || null);
          const iV = this._compileUrlPatterns();
          var lV;
          "$autocapture" === GV && "click" === VV.type && VV instanceof MouseEvent && iV.rageclick && (null === (lV = this.rageclicks) || void 0 === lV ? void 0 : lV.isRageClick(VV.clientX, VV.clientY, VV.timeStamp || (new Date).getTime())) && ly(kV, iV.rageclick) && this._captureEvent(VV, "$rageclick", FV);
          const fV = GV === QX,
            KV = fV ? wi(wi({}, iV), {}, {
              dom_event_allowlist: void 0
            }) : iV;
          if (kV && function(VV, GV, FV, kV, iV, lV) {
              var fV;
              if (!zG || fy(VV)) return !1;
              if ((null == FV ? void 0 : FV.url_allowlist) && !rK(FV.url_allowlist, lV)) return !1;
              if ((null == FV ? void 0 : FV.url_ignorelist) && rK(FV.url_ignorelist, lV)) return !1;
              if (null == FV ? void 0 : FV.dom_event_allowlist) {
                const VV = FV.dom_event_allowlist;
                if (VV && !VV.some((VV => GV.type === VV))) return !1
              }
              const {
                parentIsUsefulElement: KV,
                targetElementList: yV
              } = Ky(VV, kV);
              if (! function(VV, GV) {
                  const FV = null == GV ? void 0 : GV.element_allowlist;
                  if (qF(FV)) return !0;
                  for (const kV of VV)
                    if (FV.some((VV => kV.tagName.toLowerCase() === VV))) return !0;
                  return !1
                }(yV, FV)) return !1;
              if (!nK(yV, null == FV ? void 0 : FV.css_selector_allowlist)) return !1;
              if (nK(yV, null !== (fV = null == FV ? void 0 : FV.css_selector_ignorelist) && void 0 !== fV ? fV : sK)) return !1;
              try {
                const FV = zG.getComputedStyle(VV);
                if (FV && "pointer" === FV.getPropertyValue("cursor") && "click" === GV.type) return !0
              } catch (VV) {}
              const IV = VV.tagName.toLowerCase();
              switch (IV) {
                case "html":
                  return !1;
                case "form":
                  return (iV || ["submit"]).indexOf(GV.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (iV || ["change", "click"]).indexOf(GV.type) >= 0;
                default:
                  return KV ? (iV || ["click"]).indexOf(GV.type) >= 0 : (iV || ["click"]).indexOf(GV.type) >= 0 && (PK.indexOf(IV) > -1 || "true" === VV.getAttribute("contenteditable"))
              }
            }(kV, VV, KV, fV, fV ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: iV.getCurrentUrl
              }
            })) {
            var yV;
            const {
              props: FV,
              explicitNoCapture: lV,
              target: fV
            } = function(VV, GV) {
              let {
                e: FV,
                maskAllElementAttributes: kV,
                maskAllText: iV,
                elementAttributeIgnoreList: lV,
                elementsChainAsString: fV,
                disableCaptureUrlHashes: KV
              } = GV;
              var yV, IV;
              if (!CK(VV)) return {
                props: {}
              };
              const dV = [VV],
                XV = new Set([VV]);
              let MV = VV;
              for (; MV.parentNode && !UK(MV, "body") && 1e3 > dV.length;)
                if (EK(MV.parentNode)) {
                  const VV = MV.parentNode.host;
                  if (XV.has(VV)) break;
                  XV.add(VV), dV.push(VV), MV = VV
                } else {
                  if (!CK(MV.parentNode)) break;
                  if (XV.has(MV.parentNode)) break;
                  XV.add(MV.parentNode), dV.push(MV.parentNode), MV = MV.parentNode
                } const LV = "click" === FV.type && "http://www.w3.org/2000/svg" === VV.namespaceURI ? dV.findIndex((VV => UK(VV, "button") || UK(VV, "a"))) : -1;
              LV > 0 && (iV = iV || dV.slice(0, LV + 1).some((VV => !yy(VV) || Iy(VV))));
              const jV = [],
                RV = {};
              let eV, gV = !1,
                YV = !1;
              if (Hf(dV, (VV => {
                  const GV = yy(VV);
                  if (UK(VV, "a") && !kV && !(null == lV ? void 0 : lV.includes("href"))) {
                    const FV = VV.getAttribute("href");
                    gV = !!(GV && FV && gy(FV)) && (KV ? Xi(FV) : FV)
                  }
                  MF(ZK(VV), "ph-no-capture") && (YV = !0), jV.push(function(VV, GV, FV, kV) {
                    let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const lV = VV.tagName.toLowerCase(),
                      fV = {
                        tag_name: lV
                      };
                    PK.indexOf(lV) > -1 && !FV && (fV.$el_text = "a" === lV.toLowerCase() || "button" === lV.toLowerCase() ? GM(1024, Yy(VV)) : GM(1024, vK(VV)));
                    const KV = ZK(VV);
                    GV || (null == kV ? void 0 : kV.includes("class")) || 0 >= KV.length || (fV.classes = KV.filter((function(VV) {
                      return "" !== VV
                    }))), Hf(VV.attributes, (function(FV) {
                      var lV;
                      if ((!Iy(VV) || -1 !== ["name", "id", "class", "aria-label"].indexOf(FV.name)) && !(null == kV ? void 0 : kV.includes(FV.name)) && !GV && gy(FV.value) && (!AF(lV = FV.name) || "_ngcontent" !== lV.substring(0, 10) && "_nghost" !== lV.substring(0, 7))) {
                        let VV = FV.value;
                        "class" === FV.name && (VV = uK(VV).join(" ")), fV["attr__" + FV.name] = GM(1024, "href" === FV.name && iV ? Xi(VV) : VV)
                      }
                    }));
                    let yV = 1,
                      IV = 1,
                      dV = VV;
                    for (; dV = FM(dV);) yV++, dV.tagName === VV.tagName && IV++;
                    return fV.nth_child = yV, fV.nth_of_type = IV, fV
                  }(VV, kV, iV, lV, KV)), Hf(function(VV) {
                    if (!yy(VV)) return {};
                    const GV = {};
                    return Hf(VV.attributes, (function(VV) {
                      if (VV.name && 0 === VV.name.indexOf("data-ph-capture-attribute")) {
                        const FV = VV.name.replace("data-ph-capture-attribute-", ""),
                          kV = VV.value;
                        FV && kV && gy(kV) && (GV[FV] = kV)
                      }
                    })), GV
                  }(VV), ((VV, GV) => {
                    ({}).hasOwnProperty.call(RV, GV) || (RV[GV] = VV)
                  }))
                })), YV) return {
                props: {},
                explicitNoCapture: YV
              };
              if (LV > 0 && (VV = dV[LV], jV.splice(0, LV)), iV || (jV[0].$el_text = UK(VV, "a") || UK(VV, "button") ? Yy(VV) : vK(VV)), gV) {
                var wV, oV;
                jV[0].attr__href = gV;
                const VV = null === (wV = Sy(gV)) || void 0 === wV ? void 0 : wV.host,
                  GV = null == zG || null === (oV = zG.location) || void 0 === oV ? void 0 : oV.host;
                VV && GV && VV !== GV && (eV = gV)
              }
              return {
                props: nf((tV = FV.type, {
                  $event_type: tV,
                  $ce_version: 1
                }), fV ? {} : {
                  $elements: jV
                }, {
                  $elements_chain: (OV = jV, wF(OV) ? function(VV) {
                    return VV.map((VV => {
                      var GV, FV;
                      let kV = "";
                      if (VV.tag_name && (kV += VV.tag_name), VV.attr_class) {
                        VV.attr_class.sort();
                        for (const GV of VV.attr_class) kV += `.${GV.replace(/"/g,"")}`
                      }
                      const iV = wi(wi(wi(wi({}, VV.text ? {
                          text: VV.text
                        } : {}), {}, {
                          "nth-child": null !== (GV = VV.nth_child) && void 0 !== GV ? GV : 0,
                          "nth-of-type": null !== (FV = VV.nth_of_type) && void 0 !== FV ? FV : 0
                        }, VV.href ? {
                          href: VV.href
                        } : {}), VV.attr_id ? {
                          attr_id: VV.attr_id
                        } : {}), VV.attributes),
                        lV = {};
                      return xf(iV).sort(((VV, GV) => {
                        let [FV] = VV, [kV] = GV;
                        return function(VV, GV) {
                          return GV > VV ? -1 : VV > GV ? 1 : 0
                        }(FV, kV)
                      })).forEach((VV => {
                        let [GV, FV] = VV;
                        return lV[oy(GV.toString())] = oy(FV.toString())
                      })), kV += ":", kV += xf(lV).map((VV => {
                        let [GV, FV] = VV;
                        return `${GV}="${FV}"`
                      })).join(""), kV
                    })).join(";")
                  }(function(VV) {
                    return VV.map((VV => {
                      var GV, FV;
                      const kV = {
                        text: null === (GV = VV.$el_text) || void 0 === GV ? void 0 : GV.slice(0, 400),
                        tag_name: VV.tag_name,
                        href: null === (FV = VV.attr__href) || void 0 === FV ? void 0 : FV.slice(0, 2048),
                        attr_class: Oy(VV),
                        attr_id: VV.attr__id,
                        nth_child: VV.nth_child,
                        nth_of_type: VV.nth_of_type,
                        attributes: {}
                      };
                      return xf(VV).filter((VV => {
                        let [GV] = VV;
                        return 0 === GV.indexOf("attr__")
                      })).forEach((VV => {
                        let [GV, FV] = VV;
                        return kV.attributes[GV] = FV
                      })), kV
                    }))
                  }(OV)) : "")
                }, (null === (yV = jV[0]) || void 0 === yV ? void 0 : yV.$el_text) ? {
                  $el_text: null === (IV = jV[0]) || void 0 === IV ? void 0 : IV.$el_text
                } : {}, eV && "click" === FV.type ? {
                  $external_click_url: eV
                } : {}, RV),
                target: VV
              };
              var OV, tV
            }(kV, {
              e: VV,
              maskAllElementAttributes: iV.maskAllElementAttributes,
              maskAllText: iV.maskAllText,
              elementAttributeIgnoreList: iV.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: iV.disableCaptureUrlHashes
            });
            if (lV) return !1;
            const KV = this.getElementSelectors(kV, fV);
            if (KV && KV.length > 0 && (FV.$element_selectors = KV), GV === QX) {
              const GV = VV.type || "clipboard";
              if ("paste" !== GV) {
                var IV, dV;
                const VV = null == zG || null === (IV = zG.getSelection()) || void 0 === IV ? void 0 : IV.toString(),
                  GV = WK(VV);
                if (!GV) return !1;
                FV.$selected_content = GV, FV.$clipboard_text_length = null !== (dV = null == VV ? void 0 : VV.length) && void 0 !== dV ? dV : 0
              }
              FV.$copy_type = GV
            }
            return null === (yV = this._client) || void 0 === yV || yV.capture(GV, FV), !0
          }
        }
        isBrowserSupported() {
          return oF(null == QG ? void 0 : QG.querySelectorAll)
        }
      },
      iM = class {
        constructor(VV) {
          this._instance = VV
        }
        refresh(VV) {
          const GV = this._instance.config,
            FV = OF(GV.autocapture) ? GV.autocapture : void 0;
          VV.enabled = !!GV.autocapture, VV.rageclick = GV.rageclick, VV.maskAllElementAttributes = GV.mask_all_element_attributes, VV.maskAllText = GV.mask_all_text, VV.disableCaptureUrlHashes = GV.disable_capture_url_hashes, VV.getCurrentUrl = GV.get_current_url, VV.remoteRequestsDisabled = this._instance._shouldDisableFlags(), VV.url_allowlist = null == FV ? void 0 : FV.url_allowlist, VV.url_ignorelist = null == FV ? void 0 : FV.url_ignorelist, VV.dom_event_allowlist = null == FV ? void 0 : FV.dom_event_allowlist, VV.element_allowlist = null == FV ? void 0 : FV.element_allowlist, VV.css_selector_allowlist = null == FV ? void 0 : FV.css_selector_allowlist, VV.css_selector_ignorelist = null == FV ? void 0 : FV.css_selector_ignorelist, VV.element_attribute_ignorelist = null == FV ? void 0 : FV.element_attribute_ignorelist, VV.capture_copied_text = null == FV ? void 0 : FV.capture_copied_text
        }
      };
    const lM = Sf("[ExceptionAutocapture]"),
      fM = () => {},
      KM = VV => {
        var GV;
        if (oF(VV)) return null !== (GV = VV.__posthog_layer__) && void 0 !== GV ? GV : VV.__rrweb_layer__
      };

    function yM(VV, GV, FV) {
      try {
        if (!(GV in VV)) return fM;
        const kV = {
            next: VV[GV]
          },
          iV = FV((function() {
            for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
            return kV.next.apply(this, GV)
          }));
        return oF(iV) && (iV.prototype = iV.prototype || {}, Object.defineProperties(iV, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: kV
          }
        })), VV[GV] = iV, () => {
          if (VV[GV] === iV) return void(VV[GV] = kV.next);
          let FV = VV[GV],
            lV = KM(FV);
          for (; lV;) {
            if (lV.next === iV) return void(lV.next = kV.next);
            FV = lV.next, lV = KM(FV)
          }
        }
      } catch (VV) {
        return fM
      }
    }
    const IM = Sf("[TracingHeaders]"),
      dM = Sf("[Web Vitals]"),
      XM = 9e5,
      MM = ["CLS", "FCP", "INP", "LCP"],
      LM = ["INP", "LCP"],
      jM = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      RM = "disabled",
      eM = "lazy_loading",
      gM = Sf("[SessionRecording]"),
      YM = [BG, mG, DG, CG, UG, JG, EG, uG, rG],
      wM = Sf("[Heatmaps]");

    function oM(VV) {
      return OF(VV) && "clientX" in VV && "clientY" in VV && aF(VV.clientX) && aF(VV.clientY)
    }
    const OM = Sf("[Product Tours]"),
      tM = VV => {
        var GV;
        return !VV.config.disable_product_tours && !!(null === (GV = VV.persistence) || void 0 === GV ? void 0 : GV.get_property(vV))
      },
      qM = ["$set_once", "$set"],
      AM = Sf("[SiteApps]"),
      TM = "Error while initializing PostHog app with config id ",
      cM = (VV, GV) => (null == VV ? void 0 : VV.then) ? VV.then(GV) : GV(VV),
      pM = "SDK is not enabled or survey functionality is not yet loaded",
      aM = "Disabled. Not loading surveys.";
    var BM = class {
      constructor(VV, GV) {
        this._configSource = VV, this._initialClientState = GV, this.name = cX, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = VV => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!VV.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), eX.warn("Remote config unavailable. Not loading surveys.");
          const GV = VV.config.surveys;
          if (pF(GV)) return eX.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = mF(GV) ? GV : GV.length > 0, eX.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = VV => {
          this._activeMatchingSurveyCallbacks.slice().forEach((GV => this._notifyActiveMatchingSurveyCallback(GV, VV)))
        }
      }
      setup(VV) {
        if (!this._disposed) return this._initializingClient = VV, cM(VV.kv.initialize(), (() => {
          if (this._initializingClient !== VV || this._disposed) return;
          this._initializingClient = void 0, this._client = VV;
          const GV = VV.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? GV.dispose() : (this._remoteConfigSubscription = GV, this.loadIfEnabled())
        }))
      }
      dispose() {
        var VV, GV, FV, kV, iV;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, null === (GV = this._surveyEventReceiver) || void 0 === GV || GV.dispose(), this._surveyEventReceiver = null, null === (FV = this._surveyManager) || void 0 === FV || null === (kV = FV.dispose) || void 0 === kV || kV.call(FV), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((VV => {
          VV.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (iV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === iV || iV.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((VV => clearTimeout(VV))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var VV, GV;
        null === (VV = this._surveyManager) || void 0 === VV || null === (GV = VV.clearInMemoryInProgressSurveyState) || void 0 === GV || GV.call(VV);
        try {
          var FV;
          null === (FV = this._surveyEventReceiver) || void 0 === FV || FV.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const VV = [];
          for (let GV = 0; GV < localStorage.length; GV++) {
            const FV = localStorage.key(GV);
            ((null == FV ? void 0 : FV.startsWith("seenSurvey_")) || (null == FV ? void 0 : FV.startsWith("inProgressSurvey_"))) && VV.push(FV)
          }
          VV.forEach((VV => localStorage.removeItem(VV)))
        } catch (VV) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const VV = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void eX.info("Already initializing surveys, skipping...");
        if (VV.disableSurveys) return void eX.info(aM);
        if (VV.cookielessMode && this._configSource.isOptedOut()) return void eX.info("Not loading surveys in cookieless mode without consent.");
        const GV = this._configSource.getExtensions();
        if (!GV) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (qF(this._isSurveysEnabled) && !VV.advancedEnableSurveys) return;
        const FV = this._isSurveysEnabled || VV.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const VV = GV.generateSurveys;
          if (VV) return this._completeSurveyInitialization(VV, FV), void(this._isInitializingSurveys = !1);
          const kV = GV.loadExternalDependency;
          if (!kV) return this._handleSurveyLoadError(WG), void(this._isInitializingSurveys = !1);
          kV((VV => {
            try {
              if (this._disposed) return;
              const GV = this._configSource.getExtensions();
              VV || !(null == GV ? void 0 : GV.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", VV) : this._completeSurveyInitialization(GV.generateSurveys, FV)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (VV) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", VV), VV
        }
      }
      _completeSurveyInitialization(VV, GV) {
        var FV, kV;
        if (this._disposed) return;
        this._surveyManager = VV(GV), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const iV = null === (FV = null !== (kV = this._client) && void 0 !== kV ? kV : this._initialClientState) || void 0 === FV ? void 0 : FV.kv.get(fG);
        iV && this._registerEventOrActionBasedSurveys(iV), eX.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(VV, GV) {
        this._surveyInitializationFailed = !0, eX.error(VV, GV), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: VV
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: VV
        })
      }
      onSurveysLoaded(VV) {
        return this._surveyCallbacks.push(VV), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((GV => GV !== VV))
        }
      }
      getSurveys(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var FV;
        const kV = null !== (FV = this._client) && void 0 !== FV ? FV : this._initialClientState;
        if (!kV || this._disposed) return;
        if (this._config.disableSurveys) return eX.info(aM), VV([]);
        const iV = kV.kv.get(fG);
        if (iV && !GV) return VV(iV, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((GV => {
          let {
            surveys: FV,
            context: kV
          } = GV;
          this._disposed || VV(FV, kV)
        })).catch((VV => eX.error("Error in survey callback", VV)));
        const lV = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: kV.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((VV => {
          try {
            return this._handleSurveyResponse(kV, VV)
          } catch (VV) {
            return eX.error("Error processing surveys response", VV), this._handleSurveyResponse(kV, {
              statusCode: 0,
              error: VV
            })
          }
        }), (VV => this._handleSurveyResponse(kV, {
          statusCode: 0,
          error: VV
        })));
        this._getSurveysInFlightPromise = lV;
        const fV = () => {
          this._getSurveysInFlightPromise === lV && (this._getSurveysInFlightPromise = null)
        };
        lV.then((GV => {
          fV(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(GV.context), VV(GV.surveys, GV.context))
        }), fV).catch((VV => eX.error("Error in survey callback", VV)))
      }
      _sendSurveysRequest(VV, GV) {
        const FV = this._client;
        return FV ? FV.sendRequest(VV, GV) : new Promise((VV => VV({
          statusCode: 0,
          error: new Error(pM)
        })))
      }
      _handleSurveyResponse(VV, GV) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: pM
          }
        };
        const FV = GV.statusCode;
        if (200 !== FV || !GV.json) {
          const VV = `Surveys API could not be loaded, status: ${FV}`;
          return 0 !== FV ? eX.error(VV) : GV.error || eX.warn(VV), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: VV
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const kV = GV.json.surveys || [];
        return VV.kv.set({
          [fG]: kV,
          [KG]: Date.now()
        }), this._registerEventOrActionBasedSurveys(kV), {
          surveys: kV,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(VV) {
        var GV;
        const FV = VV.filter((VV => function(VV) {
          return !(!VV.start_date || VV.end_date)
        }(VV) && (lX(VV) || function(VV) {
          var GV;
          return !!(null === (GV = VV.conditions) || void 0 === GV || null === (GV = GV.actions) || void 0 === GV || null === (GV = GV.values) || void 0 === GV ? void 0 : GV.length)
        }(VV))));
        null === (GV = this._surveyEventReceiver) || void 0 === GV || GV.replace(FV)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var VV, GV;
        const FV = null === (VV = null !== (GV = this._client) && void 0 !== GV ? GV : this._initialClientState) || void 0 === VV ? void 0 : VV.kv.get(KG);
        return aF(FV) && Date.now() - FV > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return aF(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(VV, GV) {
        var FV;
        const kV = {
          id: VV,
          current_iteration: null !== (FV = null == GV ? void 0 : GV.iteration) && void 0 !== FV ? FV : null
        };
        gX(kV);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (VV) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(VV) {
        for (const GV of this._surveyCallbacks) try {
          if (!VV.isLoaded) return GV([], VV);
          this.getSurveys(GV)
        } catch (VV) {
          eX.error("Error in survey callback", VV)
        }
      }
      getActiveMatchingSurveys(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!pF(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(VV, GV);
        eX.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(VV) {
        var GV, FV;
        if (this._disposed) return () => {};
        const kV = {
          callback: VV,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(kV), this._startActiveMatchingSurveyConditions();
        const iV = null === (GV = null !== (FV = this._client) && void 0 !== FV ? FV : this._initialClientState) || void 0 === GV ? void 0 : GV.kv.get(fG);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !iV && !pF(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(kV, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(kV), () => {
          var VV;
          kV.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((VV => VV !== kV)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (VV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === VV || VV.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var VV, GV, FV;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (VV = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== VV || (this._activeMatchingSurveyConditionsUnsubscribe = null === (GV = (FV = this._configSource).onMatchingConditionsChanged) || void 0 === GV ? void 0 : GV.call(FV, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(VV, GV) {
        if (this._disposed || !VV.active) return;
        const FV = ++VV.revision,
          kV = kV => {
            if (!this._disposed && VV.active && FV === VV.revision) try {
              const FV = null != GV ? GV : {
                  isLoaded: !0
                },
                iV = JSON.stringify([kV, FV]);
              if (iV === VV.lastResult) return;
              VV.lastResult = iV, VV.callback(kV, FV)
            } catch (VV) {
              eX.error("Error in active matching surveys callback", VV)
            }
          };
        try {
          GV && !GV.isLoaded ? kV([]) : this.getActiveMatchingSurveys(kV)
        } catch (VV) {
          eX.error("Error in active matching surveys callback", VV)
        }
      }
      _getSurveyById(VV) {
        let GV = null;
        return this.getSurveys((FV => {
          var kV;
          GV = null !== (kV = FV.find((GV => GV.id === VV))) && void 0 !== kV ? kV : null
        })), GV
      }
      _checkSurveyEligibility(VV) {
        if (pF(this._surveyManager)) return {
          eligible: !1,
          reason: pM
        };
        const GV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
        return GV ? this._surveyManager.checkSurveyEligibility(GV) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(VV) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (pF(this._surveyManager)) return {
          eligible: !1,
          reason: pM
        };
        const GV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
        return GV ? this._surveyManager.checkSurveyRenderability(GV) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(VV) {
        if (pF(this._surveyManager)) return eX.warn("init was not called"), {
          visible: !1,
          disabledReason: pM
        };
        const GV = this._checkSurveyRenderability(VV);
        return {
          visible: GV.eligible,
          disabledReason: GV.reason
        }
      }
      canRenderSurveyAsync(VV, GV) {
        return pF(this._surveyManager) ? (eX.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: pM
        })) : new Promise((FV => {
          this.getSurveys((GV => {
            var kV;
            const iV = null !== (kV = GV.find((GV => GV.id === VV))) && void 0 !== kV ? kV : null;
            if (iV) {
              const VV = this._checkSurveyRenderability(iV);
              FV({
                visible: VV.eligible,
                disabledReason: VV.reason
              })
            } else FV({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), GV)
        }))
      }
      renderSurvey(VV, GV, FV) {
        var kV;
        if (!this._configSource.isCapturing()) return;
        if (pF(this._surveyManager)) return void eX.warn("init was not called");
        const iV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
        if (!(null == iV ? void 0 : iV.id)) return void eX.warn("Survey not found");
        if (!YX.includes(iV.type)) return void eX.warn(`Surveys of type ${iV.type} cannot be rendered in the app`);
        const lV = null == QG ? void 0 : QG.querySelector(GV);
        if (lV) {
          if (null === (kV = iV.appearance) || void 0 === kV ? void 0 : kV.surveyPopupDelaySeconds) {
            eX.info(`Rendering survey ${iV.id} with delay of ${iV.appearance.surveyPopupDelaySeconds} seconds`);
            const VV = setTimeout((() => {
              var GV, kV;
              this._renderTimeouts.delete(VV), !this._disposed && this._configSource.isCapturing() && (eX.info(`Rendering survey ${iV.id} with delay of ${null===(GV=iV.appearance)||void 0===GV?void 0:GV.surveyPopupDelaySeconds} seconds`), null === (kV = this._surveyManager) || void 0 === kV || kV.renderSurvey(iV, lV, FV), eX.info(`Survey ${iV.id} rendered`))
            }), 1e3 * iV.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(VV)
          }
          this._surveyManager.renderSurvey(iV, lV, FV)
        } else eX.warn("Survey element not found")
      }
      displaySurvey(VV, GV) {
        var FV;
        if (!this._configSource.isCapturing()) return;
        if (pF(this._surveyManager)) return void eX.warn("init was not called");
        const kV = this._getSurveyById(VV);
        if (!kV) return void eX.warn("Survey not found");
        let iV = kV;
        if ((null === (FV = kV.appearance) || void 0 === FV ? void 0 : FV.surveyPopupDelaySeconds) && GV.ignoreDelay && (iV = wi(wi({}, kV), {}, {
            appearance: wi(wi({}, kV.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), GV.displayType !== CI && GV.initialResponses && eX.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === GV.ignoreConditions) {
          const VV = this._checkSurveyEligibility(kV);
          if (!VV.eligible) return void eX.warn("Survey is not eligible to be displayed: ", VV.reason)
        }
        GV.displayType !== UI ? this._surveyManager.handlePopoverSurvey(iV, GV) : this.renderSurvey(iV, GV.selector, GV.properties)
      }
      cancelPendingSurvey(VV) {
        pF(this._surveyManager) ? eX.warn("init was not called") : this._surveyManager.cancelSurvey(VV)
      }
      handlePageUnload() {
        var VV, GV;
        null === (VV = this._surveyManager) || void 0 === VV || null === (GV = VV.handlePageUnload) || void 0 === GV || GV.call(VV)
      }
    };

    function mM(VV, GV, FV) {
      if (pF(VV)) return !1;
      switch (FV) {
        case "exact":
          return VV === GV;
        case "contains": {
          const FV = GV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(FV, "i").test(VV)
        }
        case "regex":
          try {
            return new RegExp(GV).test(VV)
          } catch (VV) {
            return !1
          }
        default:
          return !1
      }
    }
    var DM = class {
        constructor(VV) {
          this._instance = VV, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new hd, this._checkStep = (VV, GV) => this._checkStepEvent(VV, GV) && this._checkStepUrl(VV, GV) && this._checkStepElement(VV, GV) && this._checkStepProperties(VV, GV), this._checkStepEvent = (VV, GV) => !(null == GV ? void 0 : GV.event) || (null == VV ? void 0 : VV.event) === (null == GV ? void 0 : GV.event)
        }
        init() {
          var VV, GV;
          qF(null === (VV = this._instance) || void 0 === VV ? void 0 : VV._addCaptureHook) || (this._captureHookUnsubscribe = null === (GV = this._instance) || void 0 === GV ? void 0 : GV._addCaptureHook(((VV, GV) => {
            this.on(VV, GV)
          })))
        }
        dispose() {
          var VV, GV;
          null === (VV = this._captureHookUnsubscribe) || void 0 === VV || VV.call(this), this._captureHookUnsubscribe = void 0, null === (GV = this._instance) || void 0 === GV || null === (GV = GV.autocapture) || void 0 === GV || GV.setElementSelectors(new Set, this), this._debugEventEmitter = new hd
        }
        register(VV) {
          var GV, FV;
          if (!qF(null === (GV = this._instance) || void 0 === GV ? void 0 : GV._addCaptureHook) && (VV.forEach((VV => {
              var GV;
              this._actionRegistry.add(VV), null === (GV = VV.steps) || void 0 === GV || GV.forEach((VV => {
                this._actionEvents.add((null == VV ? void 0 : VV.event) || "")
              }))
            })), null === (FV = this._instance) || void 0 === FV ? void 0 : FV.autocapture)) {
            const VV = new Set;
            this._actionRegistry.forEach((GV => {
              var FV;
              null === (FV = GV.steps) || void 0 === FV || FV.forEach((GV => {
                (null == GV ? void 0 : GV.selector) && VV.add(GV.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(VV, this)
          }
        }
        replace(VV) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(VV)
        }
        on(VV, GV) {
          null != GV && 0 != VV.length && (this._actionEvents.has(VV) || this._actionEvents.has(GV.event)) && this._actionRegistry.forEach((VV => {
            this._checkAction(GV, VV) && this._debugEventEmitter.emit("actionCaptured", VV.name)
          }))
        }
        _addActionHook(VV) {
          this.onAction("actionCaptured", (GV => VV(GV)))
        }
        _checkAction(VV, GV) {
          if (null == (null == GV ? void 0 : GV.steps)) return !1;
          for (const FV of GV.steps)
            if (this._checkStep(VV, FV)) return !0;
          return !1
        }
        onAction(VV, GV) {
          return this._debugEventEmitter.on(VV, GV)
        }
        _checkStepUrl(VV, GV) {
          if (null == GV ? void 0 : GV.url) {
            var FV;
            const kV = null == VV || null === (FV = VV.properties) || void 0 === FV ? void 0 : FV.$current_url;
            if (!kV || "string" != typeof kV) return !1;
            if (!mM(kV, GV.url, GV.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(VV, GV) {
          return !!this._checkStepHref(VV, GV) && !!this._checkStepText(VV, GV) && !!this._checkStepSelector(VV, GV)
        }
        _checkStepHref(VV, GV) {
          var FV;
          if (!(null == GV ? void 0 : GV.href)) return !0;
          const kV = this._getElementsList(VV);
          if (kV.length > 0) return kV.some((VV => mM(VV.href, GV.href, GV.href_matching || "exact")));
          const iV = (null == VV || null === (FV = VV.properties) || void 0 === FV ? void 0 : FV.$elements_chain) || "";
          return !!iV && mM(function(VV) {
            const GV = VV.match(/(?::|")href="(.*?)"/);
            return GV ? GV[1] : ""
          }(iV), GV.href, GV.href_matching || "exact")
        }
        _checkStepText(VV, GV) {
          var FV;
          if (!(null == GV ? void 0 : GV.text)) return !0;
          const kV = this._getElementsList(VV);
          if (kV.length > 0) return kV.some((VV => mM(VV.text, GV.text, GV.text_matching || "exact") || mM(VV.$el_text, GV.text, GV.text_matching || "exact")));
          const iV = (null == VV || null === (FV = VV.properties) || void 0 === FV ? void 0 : FV.$elements_chain) || "";
          return !!iV && (lV = function(VV) {
            const GV = [],
              FV = /(?::|")text="(.*?)"/g;
            let kV;
            for (; !pF(kV = FV.exec(VV));) GV.includes(kV[1]) || GV.push(kV[1]);
            return GV
          }(iV), fV = GV.text, KV = GV.text_matching || "exact", lV.some((VV => mM(VV, fV, KV))));
          var lV, fV, KV
        }
        _checkStepSelector(VV, GV) {
          var FV, kV;
          if (!(null == GV ? void 0 : GV.selector)) return !0;
          const iV = null == VV || null === (FV = VV.properties) || void 0 === FV ? void 0 : FV.$element_selectors;
          if (null == iV ? void 0 : iV.includes(GV.selector)) return !0;
          const lV = (null == VV || null === (kV = VV.properties) || void 0 === kV ? void 0 : kV.$elements_chain) || "";
          if (GV.selector_regex && lV) try {
            return new RegExp(GV.selector_regex).test(lV)
          } catch (VV) {
            return !1
          }
          return !1
        }
        _getElementsList(VV) {
          var GV;
          return null == (null == VV || null === (GV = VV.properties) || void 0 === GV ? void 0 : GV.$elements) ? [] : null == VV ? void 0 : VV.properties.$elements
        }
        _checkStepProperties(VV, GV) {
          return !(null == GV ? void 0 : GV.properties) || 0 === GV.properties.length || IX(GV.properties.reduce(((VV, GV) => {
            const FV = wF(GV.value) ? GV.value.map(String) : null != GV.value ? [String(GV.value)] : [];
            return VV[GV.key] = {
              values: FV,
              operator: GV.operator || "exact"
            }, VV
          }), {}), null == VV ? void 0 : VV.properties)
        }
      },
      CM = class {
        constructor(VV, GV) {
          var FV, kV;
          this._pendingActivatedItems = [], this._instance = VV, this._onActivationChanged = GV, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (FV = this._instance) || void 0 === FV || null === (kV = FV.onSessionId) || void 0 === kV ? void 0 : kV.call(FV, (VV => this._onSessionIdChanged(VV)))
        }
        _shouldPersistArmedActivation(VV) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(VV) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(VV, GV) {
          return !!VV && IX(VV.propertyFilters, null == GV ? void 0 : GV.properties)
        }
        _buildEventToItemMap(VV, GV) {
          const FV = new Map;
          return VV.forEach((VV => {
            var kV;
            null === (kV = VV.conditions) || void 0 === kV || null === (kV = kV[GV]) || void 0 === kV || null === (kV = kV.values) || void 0 === kV || kV.forEach((GV => {
              if (null == GV ? void 0 : GV.name) {
                const kV = FV.get(GV.name) || [];
                kV.push(VV.id), FV.set(GV.name, kV)
              }
            }))
          })), FV
        }
        _getMatchingItems(VV, GV, FV) {
          const kV = (FV === OI ? this._eventToItems : this._cancelEventToItems).get(VV);
          let iV = [];
          return this._getItems((VV => {
            iV = VV.filter((VV => null == kV ? void 0 : kV.includes(VV.id)))
          })), iV.filter((kV => {
            var iV;
            const lV = null === (iV = kV.conditions) || void 0 === iV || null === (iV = iV[FV]) || void 0 === iV || null === (iV = iV.values) || void 0 === iV ? void 0 : iV.find((GV => GV.name === VV));
            return this._doesEventMatchFilter(lV, GV)
          }))
        }
        register(VV) {
          this._register(VV, !1)
        }
        replace(VV) {
          this._register(VV, !0)
        }
        _register(VV, GV) {
          var FV;
          qF(null === (FV = this._instance) || void 0 === FV ? void 0 : FV._addCaptureHook) || (this._setupEventBasedItems(VV, GV), this._setupActionBasedItems(VV, GV))
        }
        _setupActionBasedItems(VV, GV) {
          const FV = VV.filter((VV => {
            var GV;
            return null === (GV = VV.conditions) || void 0 === GV || null === (GV = GV.actions) || void 0 === GV || null === (GV = GV.values) || void 0 === GV ? void 0 : GV.length
          }));
          var kV;
          if (GV && this._actionToItems.clear(), 0 === FV.length) return void(GV && (null === (kV = this._actionMatcher) || void 0 === kV || kV.replace([])));
          this._actionMatcher || (this._actionMatcher = new DM(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((VV => this.onAction(VV))));
          const iV = [];
          FV.forEach((VV => {
            var GV;
            null === (GV = VV.conditions) || void 0 === GV || null === (GV = GV.actions) || void 0 === GV || GV.values.forEach((GV => {
              if (iV.push(GV), GV.name) {
                var FV;
                const kV = null !== (FV = this._actionToItems.get(GV.name)) && void 0 !== FV ? FV : [];
                kV.includes(VV.id) || kV.push(VV.id), this._actionToItems.set(GV.name, kV)
              }
            }))
          })), GV ? this._actionMatcher.replace(iV) : this._actionMatcher.register(iV)
        }
        _mergeItemMaps(VV, GV) {
          GV.forEach(((GV, FV) => {
            var kV;
            const iV = null !== (kV = VV.get(FV)) && void 0 !== kV ? kV : [];
            GV.forEach((VV => {
              iV.includes(VV) || iV.push(VV)
            })), VV.set(FV, iV)
          }))
        }
        _setupEventBasedItems(VV, GV) {
          var FV, kV;
          const iV = VV.filter((VV => {
              var GV, FV;
              return (null === (GV = VV.conditions) || void 0 === GV ? void 0 : GV.events) && (null === (FV = VV.conditions) || void 0 === FV || null === (FV = FV.events) || void 0 === FV || null === (FV = FV.values) || void 0 === FV ? void 0 : FV.length) > 0
            })),
            lV = VV.filter((VV => {
              var GV, FV;
              return (null === (GV = VV.conditions) || void 0 === GV ? void 0 : GV.cancelEvents) && (null === (FV = VV.conditions) || void 0 === FV || null === (FV = FV.cancelEvents) || void 0 === FV || null === (FV = FV.values) || void 0 === FV ? void 0 : FV.length) > 0
            })),
            fV = this._buildEventToItemMap(VV, OI),
            KV = this._buildEventToItemMap(VV, tI);
          GV ? (this._eventToItems = fV, this._cancelEventToItems = KV) : (this._mergeItemMaps(this._eventToItems, fV), this._mergeItemMaps(this._cancelEventToItems, KV)), (0 !== iV.length || 0 !== lV.length || VV.some((VV => {
            var GV;
            return null === (GV = VV.conditions) || void 0 === GV || null === (GV = GV.actions) || void 0 === GV || null === (GV = GV.values) || void 0 === GV ? void 0 : GV.length
          }))) && (null !== (FV = this._captureHookUnsubscribe) && void 0 !== FV || (this._captureHookUnsubscribe = null === (kV = this._instance) || void 0 === kV ? void 0 : kV._addCaptureHook(((VV, GV) => {
            this.onEvent(VV, GV)
          }))))
        }
        onEvent(VV, GV) {
          var FV, kV;
          const iV = this._getLogger(),
            lV = (null == GV || null === (FV = GV.properties) || void 0 === FV ? void 0 : FV.$survey_id) || (null == GV || null === (kV = GV.properties) || void 0 === kV ? void 0 : kV.$product_tour_id);
          if (lV && this.getActivatedIds().includes(lV)) {
            const FV = this._activationOutcome(VV, lV, GV);
            if ("consume" === FV) return iV.info("event consumed activated item, removing it", {
              event: VV,
              itemId: lV
            }), void this._deactivateItems([lV]);
            if ("persist" === FV) return iV.info("shown item promoted to persisted activation", {
              event: VV,
              itemId: lV
            }), this._persistActivation(lV), void this._clearActivationTimestamps([lV])
          }
          if (this._cancelEventToItems.has(VV)) {
            const FV = this._getMatchingItems(VV, GV, tI);
            FV.length > 0 && (iV.info("cancel event matched, cancelling items", {
              event: VV,
              itemsToCancel: FV.map((VV => VV.id))
            }), this._deactivateItems(FV.map((VV => VV.id))), FV.forEach((VV => this._cancelPendingItem(VV.id))))
          }
          if (!this._eventToItems.has(VV)) return;
          iV.info("event name matched", {
            event: VV,
            eventPayload: GV,
            items: this._eventToItems.get(VV)
          });
          const fV = this._getMatchingItems(VV, GV, OI);
          this._activateItems(fV.map((VV => VV.id)))
        }
        onAction(VV) {
          this._actionToItems.has(VV) && this._activateItems(this._actionToItems.get(VV) || [])
        }
        _activateItems(VV) {
          var GV, FV;
          if (0 === VV.length) return;
          const kV = !!(null === (GV = this._instance) || void 0 === GV || null === (FV = GV.get_session_id) || void 0 === FV ? void 0 : FV.call(GV)),
            iV = [];
          for (const lV of VV) kV && this._shouldPersistArmedActivation(lV) ? this._persistActivation(lV) && this._recordActivationTimestamp(lV) : iV.push(lV);
          iV.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...iV])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(VV) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((GV => GV !== VV));
          const GV = this._getPersistedActivatedIds();
          return !GV.includes(VV) && (this._setActivatedItems([...GV, VV]), this._stampActivationSession(), !0)
        }
        _deactivateItems(VV) {
          const GV = new Set(VV);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((VV => !GV.has(VV)));
          const FV = this._getRawPersistedActivatedIds(),
            kV = FV.filter((VV => !GV.has(VV)));
          kV.length !== FV.length && (this._setActivatedItems(kV), 0 === kV.length && this._clearActivationSession()), this._clearActivationTimestamps(VV), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var VV;
            null === (VV = this._onActivationChanged) || void 0 === VV || VV.call(this)
          } catch (VV) {
            this._getLogger().error("Error while handling activated items change", VV)
          }
        }
        _getRawActivationTimestamps() {
          var VV;
          const GV = this._getActivationTimestampsKey();
          if (!GV) return {};
          const FV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.props[GV];
          return FV && "object" == typeof FV ? FV : {}
        }
        _recordActivationTimestamp(VV) {
          if (!this._getActivationTimestampsKey()) return;
          const GV = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(wi(wi({}, GV), {}, {
            [VV]: Date.now()
          }))
        }
        _clearActivationTimestamps(VV) {
          if (!this._getActivationTimestampsKey()) return;
          const GV = this._getRawActivationTimestamps(),
            FV = {};
          let kV = !1;
          for (const [iV, lV] of Object.entries(GV)) VV.includes(iV) ? kV = !0 : FV[iV] = lV;
          kV && (tF(FV) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(FV))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(VV) {
          if (!this._getPersistedActivatedIds().includes(VV)) return;
          const GV = this._getRawActivationTimestamps()[VV];
          return aF(GV) ? GV : void 0
        }
        _getRawPersistedActivatedIds() {
          var VV;
          const GV = this._getActivatedKey();
          return (null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.props[GV]) || []
        }
        _getPersistedActivatedIds() {
          var VV, GV, FV;
          const kV = this._getRawPersistedActivatedIds();
          if (0 === kV.length) return [];
          const iV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.props[this._getActivatedSessionKey()],
            lV = null === (GV = this._instance) || void 0 === GV || null === (FV = GV.get_session_id) || void 0 === FV ? void 0 : FV.call(GV);
          return lV && iV === lV ? kV : []
        }
        _stampActivationSession() {
          var VV, GV;
          const FV = null === (VV = this._instance) || void 0 === VV || null === (GV = VV.get_session_id) || void 0 === GV ? void 0 : GV.call(VV);
          FV && this._setActivatedSession(FV)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(VV) {
          var GV;
          const FV = null === (GV = this._instance) || void 0 === GV || null === (GV = GV.persistence) || void 0 === GV ? void 0 : GV.props[this._getActivatedSessionKey()];
          if (FV && FV !== VV) {
            const VV = this._getRawPersistedActivatedIds(),
              GV = this._getRawActivationTimestamps();
            VV.length > 0 && (this._setActivatedItems([]), VV.filter((VV => aF(GV[VV]))).forEach((VV => this._cancelPendingItem(VV)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), VV.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((VV => !this._isItemPermanentlyIneligible(VV)))
        }
        dispose() {
          var VV, GV, FV;
          null === (VV = this._sessionIdUnsubscribe) || void 0 === VV || VV.call(this), this._sessionIdUnsubscribe = void 0, null === (GV = this._captureHookUnsubscribe) || void 0 === GV || GV.call(this), this._captureHookUnsubscribe = void 0, null === (FV = this._actionMatcher) || void 0 === FV || FV.dispose(), this._actionMatcher = void 0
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
      UM = class extends CM {
        constructor(VV, GV) {
          super(VV, GV)
        }
        _getActivatedKey() {
          return yG
        }
        _getActivatedSessionKey() {
          return IG
        }
        _getActivationTimestampsKey() {
          return dG
        }
        _writeActivationTimestamps(VV) {
          var GV;
          null === (GV = this._instance) || void 0 === GV || null === (GV = GV.persistence) || void 0 === GV || GV.register({
            $surveys_activated_timestamps: VV
          })
        }
        _clearActivationTimestampsStore() {
          var VV;
          null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV || VV.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(VV) {
          var GV;
          let FV;
          this._getItems((GV => {
            FV = GV.find((GV => GV.id === VV))
          }));
          const kV = null == FV || null === (GV = FV.appearance) || void 0 === GV ? void 0 : GV.surveyPopupDelaySeconds;
          return aF(kV) && kV > 0
        }
        _getShownEventName() {
          return cI
        }
        _getItems(VV) {
          var GV;
          null === (GV = this._instance) || void 0 === GV || GV.getSurveys(VV)
        }
        _cancelPendingItem(VV) {
          var GV;
          null === (GV = this._instance) || void 0 === GV || GV.cancelPendingSurvey(VV)
        }
        _getLogger() {
          return eX
        }
        _setActivatedItems(VV) {
          var GV;
          null === (GV = this._instance) || void 0 === GV || null === (GV = GV.persistence) || void 0 === GV || GV.register({
            $surveys_activated: VV
          })
        }
        _setActivatedSession(VV) {
          var GV;
          null === (GV = this._instance) || void 0 === GV || null === (GV = GV.persistence) || void 0 === GV || GV.register({
            $surveys_activated_session: VV
          })
        }
        _clearActivatedSession() {
          var VV;
          null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV || VV.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(VV, GV, FV) {
          var kV;
          if (VV === aI && !1 === (null == FV || null === (kV = FV.properties) || void 0 === kV ? void 0 : kV.$survey_completed)) return "ignore";
          let iV;
          return this._getItems((VV => {
            iV = VV.find((VV => VV.id === GV))
          })), !iV || function(VV) {
            var GV;
            return lX(VV) && !!(null === (GV = VV.conditions) || void 0 === GV || null === (GV = GV.events) || void 0 === GV ? void 0 : GV.repeatedActivation) || "always" === VV.schedule
          }(iV) ? VV === cI ? "consume" : "ignore" : VV === cI ? "persist" : VV === pI || VV === aI ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      JM = class {
        constructor(VV) {
          this._instance = VV
        }
        initialize() {}
        get(VV) {
          if ("string" == typeof VV) return this._instance.get_property(VV);
          const GV = {};
          for (const FV of VV) {
            const VV = this._instance.get_property(FV);
            qF(VV) || (GV[FV] = VV)
          }
          return GV
        }
        set(VV, GV) {
          this._instance.register("string" == typeof VV ? {
            [VV]: GV
          } : VV)
        }
        remove(VV) {
          "string" != typeof VV ? VV.forEach((VV => this._instance.unregister(VV))) : this._instance.unregister(VV)
        }
      },
      EM = class {
        constructor(VV) {
          this._instance = VV
        }
        get() {
          const VV = this._instance.config;
          return {
            disableSurveys: VV.disable_surveys,
            cookielessMode: !!VV.cookieless_mode,
            advancedEnableSurveys: VV.advanced_enable_surveys,
            requestTimeoutMs: VV.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const VV = null == KF ? void 0 : KF.__PosthogExtensions__;
          if (!VV) return;
          const {
            generateSurveys: GV,
            loadExternalDependency: FV
          } = VV;
          return {
            generateSurveys: GV ? VV => GV(this._instance, VV) : void 0,
            loadExternalDependency: FV ? VV => FV(this._instance, "surveys", VV) : void 0
          }
        }
        createEventReceiver(VV) {
          return new UM(this._instance, VV)
        }
        onMatchingConditionsChanged(VV) {
          const GV = this._instance._addCaptureHook((GV => {
              "$pageview" !== GV && GV !== cI && GV !== pI && GV !== aI || VV()
            })),
            FV = () => VV();
          Qf(zG, "PHSurveyShown", FV);
          let kV = !1;
          const iV = this._instance.onFeatureFlags((() => {
            kV && VV()
          }));
          return kV = !0, () => {
            kV = !1, GV(), iV(), null == zG || zG.removeEventListener("PHSurveyShown", FV)
          }
        }
      };
    const uM = (null == zG ? void 0 : zG.location) ? ny(zG.location.hash, "__posthog") || ny(location.hash, "state") : null,
      rM = "_postHogToolbarParams",
      ZM = Sf("[Toolbar]"),
      WM = Sf("[FeatureFlags]"),
      vM = Sf("[FeatureFlags]", {
        debugEnabled: !0
      }),
      SM = "\" failed. Feature flags didn't load in time.",
      PM = [502, 504],
      HM = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      nM = "connection_error",
      xM = VV => {
        const GV = {};
        for (let FV = 0; VV.length > FV; FV++) GV[VV[FV]] = !0;
        return GV
      },
      sM = VV => {
        const GV = {};
        for (const [FV, kV] of xf(VV || {})) kV && (GV[FV] = kV);
        return GV
      };
    var NM = class {
      constructor(VV) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = WM, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const VV = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, VV && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var VV, GV;
          const FV = this._refreshIntervalMs,
            kV = null !== (VV = this._dueRefreshIntervalMs) && void 0 !== VV ? VV : FV;
          qF(FV) || qF(kV) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (GV = this._lastRefreshAt) && void 0 !== GV ? GV : 0) < kV || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? FV : Math.min(2 * kV, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var VV;
          "visible" === (null === (VV = this._document) || void 0 === VV ? void 0 : VV.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = VV
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(VV) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (VV) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = VV, this._logger = VV.logger.createLogger("[FeatureFlags]"), cM(VV.kv.initialize(), (() => {
          this._initializingClient === VV && (this._initializingClient = void 0, this._client = VV, this._finishSetup(VV))
        }))
      }
      _finishSetup(VV) {
        var GV;
        if (this._client === VV) return this._window && Qf(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = VV.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (GV = this._crossTabPersistence) || void 0 === GV ? void 0 : GV.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var VV;
        const GV = this._config.refreshIntervalMs,
          FV = !this._config.remoteRequestsDisabled && this._document && !qF(GV) && GV > 0 ? GV : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = FV), FV !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), qF(FV) || (this._refreshIntervalMs = FV, this._dueRefreshIntervalMs = FV, this._scheduleNextRefresh(), (null === (VV = this._document) || void 0 === VV ? void 0 : VV.addEventListener) && (Qf(this._document, OV, this._onVisibilityChange), Pf(HM, (VV => {
          Qf(this._document, VV, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        qF(this._refreshIntervalMs) || (qF(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var VV, GV;
        qF(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (VV = this._document) || void 0 === VV || null === (GV = VV.removeEventListener) || void 0 === GV || GV.call(VV, "visibilitychange", this._onVisibilityChange), Pf(HM, (VV => {
          var GV, FV;
          null === (GV = this._document) || void 0 === GV || null === (FV = GV.removeEventListener) || void 0 === FV || FV.call(GV, VV, this._onUserInteraction, {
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
        var VV, GV, FV;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "uG"), this._settleReloads(this._activeReloads, "uG"), this._client && (this._clearDebouncer(), null === (VV = this._dynamicProperties) || void 0 === VV || VV.dispose(), this._dynamicProperties = void 0, null === (GV = this._crossTabPersistenceUnsubscribe) || void 0 === GV || GV.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (FV = this._window) || void 0 === FV || FV.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(VV) {
        var GV;
        return this._bootstrapState && VV in this._bootstrapState ? this._bootstrapState[VV] : null === (GV = this._client) || void 0 === GV ? void 0 : GV.kv.get(VV)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var VV;
        return !qF(null === (VV = this._client) || void 0 === VV ? void 0 : VV.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(VV) {
        this._persist((() => {
          var GV;
          return null === (GV = this._client) || void 0 === GV ? void 0 : GV.kv.set(VV)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(VV, GV, FV) {
        if (!this._crossTabPersistence || !VV.$enabled_feature_flags) return;
        const kV = this._prop("$enabled_feature_flags") || {},
          iV = VV.$enabled_feature_flags || {},
          lV = GV.flags || GV.featureFlags,
          fV = GV.flags ? Object.entries(GV.flags).filter((VV => {
            let [, GV] = VV;
            return !(null == GV ? void 0 : GV.failed)
          })).map((VV => {
            let [GV] = VV;
            return GV
          })) : [],
          IV = !!GV.errorsWhileComputingFlags && !!GV.flags,
          jV = IV ? fV : FV && !wF(lV) ? Object.keys(lV || {}) : Array.from(new Set([...Object.keys(kV), ...Object.keys(iV)])),
          RV = this._prop("$feature_flag_payloads") || {},
          eV = VV.$feature_flag_payloads || {},
          gV = IV || FV ? jV : Array.from(new Set([...Object.keys(RV), ...Object.keys(eV)])),
          wV = !IV && !FV,
          oV = !!wV || jV,
          OV = !!wV || gV,
          tV = {
            [KV]: oV,
            [LV]: oV,
            [YV]: OV
          };
        VV.$feature_flag_details && (tV[yV] = oV);
        for (const KV of [XV, dV, MV]) qF(VV[KV]) || (tV[KV] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(tV)
      }
      _remove(VV) {
        this._persist((() => {
          var GV;
          return null === (GV = this._client) || void 0 === GV ? void 0 : GV.kv.remove(VV)
        }))
      }
      _persist(VV) {
        try {
          VV()
        } catch (VV) {
          this._logger.error("Failed to update feature flag persistence", VV)
        }
      }
      _rebuildEventProperties() {
        const VV = {};
        for (const kV of [KV, YV, XV, wV]) {
          const GV = this._prop(kV);
          qF(GV) || (VV[kV] = GV)
        }
        this._baseEventProperties = VV;
        const GV = wi({}, VV),
          FV = this._prop(LV);
        if (FV)
          for (const [kV, iV] of Object.entries(FV)) GV[`$feature/${kV}`] = iV;
        this._eventPropertiesWithFlagValues = GV
      }
      _isCacheStale() {
        const VV = this._config.cacheTtlMs;
        if (!VV || 0 >= VV) return !1;
        const GV = this._prop(dV);
        return "number" != typeof GV || Date.now() - GV > VV
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const VV = this._config.evaluationContexts;
        return (null == VV ? void 0 : VV.length) ? VV.filter((VV => {
          const GV = VV && "string" == typeof VV && VV.trim().length > 0;
          return GV || this._logger.error("Invalid evaluation context found:", VV, "Expected non-empty string"), GV
        })) : []
      }
      _getValidFlagKeys() {
        const VV = this._config.flagKeys;
        if (!qF(VV)) return VV.filter((VV => {
          const GV = VV && "string" == typeof VV && VV.trim().length > 0;
          return GV || this._logger.error("Invalid flag key found:", VV, "Expected non-empty string"), GV
        }))
      }
      initialize() {
        var VV, GV;
        const FV = this._config,
          kV = null !== (VV = null === (GV = FV.bootstrap) || void 0 === GV ? void 0 : GV.featureFlags) && void 0 !== VV ? VV : {};
        if (Object.keys(kV).length) {
          var iV, lV;
          const VV = null !== (iV = null === (lV = FV.bootstrap) || void 0 === lV ? void 0 : lV.featureFlagPayloads) && void 0 !== iV ? iV : {},
            GV = Object.keys(kV).filter((VV => !qF(kV[VV]))).reduce(((VV, GV) => (VV[GV] = kV[GV], VV)), {}),
            fV = Object.keys(VV).filter((VV => GV[VV])).reduce(((GV, FV) => (GV[FV] = VV[FV], GV)), {});
          return this._receivedFeatureFlags({
            featureFlags: GV,
            featureFlagPayloads: fV
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(VV, GV, FV) {
        var kV, iV;
        const lV = (null == FV ? void 0 : FV.merge) && null !== (kV = this._prop("$enabled_feature_flags")) && void 0 !== kV ? kV : {},
          fV = (null == FV ? void 0 : FV.merge) && null !== (iV = this._prop("$feature_flag_payloads")) && void 0 !== iV ? iV : {},
          KV = wi(wi({}, lV), VV),
          yV = wi(wi({}, fV), GV),
          IV = {};
        for (const [dV, XV] of Object.entries(KV)) IV[dV] = {
          key: dV,
          enabled: el(XV),
          variant: gl(XV),
          reason: void 0,
          metadata: qF(null == yV ? void 0 : yV[dV]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: yV[dV]
          }
        };
        this._receivedFeatureFlags({
          flags: IV
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const VV = this._prop(yV),
          GV = this._prop(wV),
          FV = this._prop(oV);
        if (!FV && !GV) return VV || {};
        const kV = nf({}, VV || {}),
          iV = [...new Set([...Object.keys(FV || {}), ...Object.keys(GV || {})])];
        for (const KV of iV) {
          var lV, fV;
          const VV = kV[KV],
            iV = null == GV ? void 0 : GV[KV],
            yV = qF(iV) ? null !== (lV = null == VV ? void 0 : VV.enabled) && void 0 !== lV && lV : !!iV,
            IV = qF(iV) ? null == VV ? void 0 : VV.variant : "string" == typeof iV ? iV : void 0,
            dV = null == FV ? void 0 : FV[KV],
            XV = wi(wi({}, VV), {}, {
              enabled: yV,
              variant: yV ? null != IV ? IV : null == VV ? void 0 : VV.variant : void 0
            });
          yV !== (null == VV ? void 0 : VV.enabled) && (XV.original_enabled = null == VV ? void 0 : VV.enabled), IV !== (null == VV ? void 0 : VV.variant) && (XV.original_variant = null == VV ? void 0 : VV.variant), dV && (XV.metadata = wi(wi({}, null == VV ? void 0 : VV.metadata), {}, {
            payload: dV,
            original_payload: null == VV || null === (fV = VV.metadata) || void 0 === fV ? void 0 : fV.payload
          })), kV[KV] = XV
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: VV,
          overriddenPayloads: FV,
          finalDetails: kV
        }), this._override_warning = !0), kV
      }
      getAllFeatureFlags() {
        const VV = this.getFlagVariants(),
          GV = this.getFlagPayloads();
        return Object.keys(VV).map((FV => {
          const kV = VV[FV];
          return {
            key: FV,
            enabled: el(kV),
            variant: gl(kV),
            payload: Rl(GV[FV])
          }
        }))
      }
      getFlagVariants() {
        const VV = this._prop(LV),
          GV = this._prop(wV);
        if (!GV) return VV || {};
        const FV = nf({}, VV || {}),
          kV = Object.keys(GV);
        for (let iV = 0; kV.length > iV; iV++) FV[kV[iV]] = GV[kV[iV]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: VV,
          overriddenFlags: GV,
          finalFlags: FV
        }), this._override_warning = !0), FV
      }
      getFlagPayloads() {
        const VV = this._prop(YV),
          GV = this._prop(oV);
        if (!GV) return VV || {};
        const FV = nf({}, VV || {}),
          kV = Object.keys(GV);
        for (let iV = 0; kV.length > iV; iV++) FV[kV[iV]] = GV[kV[iV]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: VV,
          overriddenPayloads: GV,
          finalPayloads: FV
        }), this._override_warning = !0), FV
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((VV => {
          try {
            VV()
          } catch (VV) {
            this._logger.error("Error while running feature flags reloading callback", VV)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((VV => {
          this._pendingReloads.add(VV), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(VV, GV) {
        VV.forEach((VV => VV({
          status: GV
        }))), VV.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(VV) {
        return this._reloadingHandlers.push(VV), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((GV => GV !== VV))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(VV) {
        this.$anon_distinct_id = VV
      }
      setReloadingPaused(VV) {
        this._reloadingDisabled = VV
      }
      resetFlagCallReported() {
        this._remove(eV)
      }
      _callFlagsEndpoint(VV) {
        var GV;
        this._clearDebouncer();
        const FV = this._client;
        if (!FV || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const kV = {
          token: FV.projectToken,
          distinct_id: FV.distinctId,
          groups: FV.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: wi(wi(wi({}, FV.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: FV.library.name,
            $lib_version: FV.library.version
          }),
          group_properties: this._prop(jV),
          timezone: uy()
        };
        qF(FV.deviceId) || (kV.$device_id = FV.deviceId), ((null == VV ? void 0 : VV.disableFlags) || this._config.featureFlagsDisabled) && (kV.disable_flags = !0);
        const iV = this._getValidEvaluationEnvironments();
        iV.length && (kV.evaluation_contexts = iV);
        const lV = this._getValidFlagKeys();
        qF(lV) || (kV.flag_keys = lV);
        const fV = this._config.onlyEvaluateSurveyFeatureFlags,
          KV = "/flags/?v=2" + (fV ? "&only_evaluate_survey_feature_flags=true" : ""),
          yV = this._requestGeneration,
          dV = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = dV, this._requestInFlight = !0;
        const XV = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          MV = VV => {
            var GV, FV;
            const iV = null !== (GV = VV.json) && void 0 !== GV ? GV : {},
              lV = 200 !== VV.statusCode;
            if (this._requestInFlight = !1, yV !== this._requestGeneration) return void XV();
            if (this._trackStatusZeroReachability(VV.statusCode), lV || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), kV.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(dV, "skipped");
            this._flagsLoadedFromRemote = !lV;
            const KV = [];
            VV.error ? KV.push(VV.error instanceof Error && "AbortError" === VV.error.name ? "timeout" : VV.error instanceof Error ? nM : "unknown_error") : 200 !== VV.statusCode && KV.push(`api_error_${VV.statusCode}`), iV.errorsWhileComputingFlags && KV.push("errors_while_computing_flags");
            const MV = !!(null === (FV = iV.quotaLimited) || void 0 === FV ? void 0 : FV.includes("feature_flags"));
            MV && KV.push("quota_limited"), this._set({
              [IV]: KV
            }), MV ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : kV.disable_flags || this._receivedFeatureFlags(iV, lV, {
              partialResponse: fV
            }), this._settleReloads(dV, kV.disable_flags ? "skipped" : KV.length || !iV.flags && !iV.featureFlags ? "error" : "loaded"), XV()
          },
          LV = VV => {
            this._requestInFlight = !1, yV === this._requestGeneration ? (this._set({
              [IV]: [nM]
            }), this._logger.error("Feature flag request failed", VV), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(dV, "error"), XV()) : XV()
          };
        let RV = null !== (GV = this._config.requestMaxRetries) && void 0 !== GV ? GV : 1;
        const eV = () => RV > 0 && yV === this._requestGeneration,
          gV = () => {
            if (yV !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(dV, "skipped"), void XV();
            try {
              FV.sendRequest(KV, {
                target: "flags",
                method: "POST",
                body: kV,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((VV => {
                if ((VV => PM.includes(VV.statusCode) || (VV => 0 === VV.statusCode && VV.error instanceof Error && "AbortError" === VV.error.name)(VV))(VV) && eV()) return RV--, void setTimeout(gV, 500);
                MV(VV)
              })).catch(LV)
            } catch (VV) {
              LV(VV)
            }
          };
        gV()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Zy(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(VV) {
        this._consecutiveStatusZeroFailures = Wy(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var FV;
        if (GV.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + VV + SM);
        if (this._checkAndTriggerStaleRefresh()) return;
        const kV = this.getFeatureFlagResult(VV, GV);
        return null !== (FV = null == kV ? void 0 : kV.variant) && void 0 !== FV ? FV : null == kV ? void 0 : kV.enabled
      }
      getFeatureFlagDetails(VV) {
        return this.getFlagsWithDetails()[VV]
      }
      getFeatureFlagPayload(VV) {
        const GV = this.getFeatureFlagResult(VV, {
          send_event: !1
        });
        return null == GV ? void 0 : GV.payload
      }
      getFeatureFlagResult(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (GV.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + VV + SM);
        if (this._checkAndTriggerStaleRefresh()) return;
        const FV = this.getFlagVariants(),
          kV = VV in FV,
          iV = FV[VV],
          lV = this.getFlagPayloads()[VV],
          fV = String(iV),
          KV = this._prop("$feature_flag_request_id") || void 0,
          yV = this._prop("$feature_flag_evaluated_at") || void 0;
        let IV, dV = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var XV;
          const VV = null === (XV = this._client) || void 0 === XV || null === (XV = XV.session) || void 0 === XV ? void 0 : XV.sessionId,
            GV = this._prop(gV);
          VV && VV !== GV && (dV = {}, IV = VV)
        }
        if (!GV.send_event && "send_event" in GV) IV && this._set({
          [eV]: dV,
          [gV]: IV
        });
        else if (VV in dV && dV[VV].includes(fV)) IV && this._set({
          [eV]: dV,
          [gV]: IV
        });
        else {
          var MV, LV, jV, RV, YV, wV, oV, OV, tV, qV, AV, TV, cV;
          wF(dV[VV]) ? dV[VV].push(fV) : dV[VV] = [fV], this._set(wi({
            [eV]: dV
          }, IV ? {
            [gV]: IV
          } : {}));
          const GV = this.getFeatureFlagDetails(VV),
            FV = [...null !== (MV = this._prop("$feature_flag_errors")) && void 0 !== MV ? MV : []];
          qF(iV) && FV.push("flag_missing");
          const kV = {
            $feature_flag: VV,
            $feature_flag_response: iV,
            $feature_flag_payload: null != lV ? lV : null,
            $feature_flag_request_id: KV,
            $feature_flag_evaluated_at: yV,
            $feature_flag_bootstrapped_response: null !== (LV = null === (jV = this._config.bootstrap) || void 0 === jV || null === (jV = jV.featureFlags) || void 0 === jV ? void 0 : jV[VV]) && void 0 !== LV ? LV : null,
            $feature_flag_bootstrapped_payload: null !== (RV = null === (YV = this._config.bootstrap) || void 0 === YV || null === (YV = YV.featureFlagPayloads) || void 0 === YV ? void 0 : YV[VV]) && void 0 !== RV ? RV : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          qF(null == GV || null === (wV = GV.metadata) || void 0 === wV ? void 0 : wV.has_experiment) || (kV.$feature_flag_has_experiment = GV.metadata.has_experiment), qF(null == GV || null === (oV = GV.metadata) || void 0 === oV ? void 0 : oV.version) || (kV.$feature_flag_version = GV.metadata.version);
          const XV = null !== (OV = null == GV || null === (tV = GV.reason) || void 0 === tV ? void 0 : tV.description) && void 0 !== OV ? OV : null == GV || null === (qV = GV.reason) || void 0 === qV ? void 0 : qV.code;
          XV && (kV.$feature_flag_reason = XV), (null == GV || null === (AV = GV.metadata) || void 0 === AV ? void 0 : AV.id) && (kV.$feature_flag_id = GV.metadata.id), qF(null == GV ? void 0 : GV.original_variant) && qF(null == GV ? void 0 : GV.original_enabled) || (kV.$feature_flag_original_response = qF(GV.original_variant) ? GV.original_enabled : GV.original_variant), (null == GV || null === (TV = GV.metadata) || void 0 === TV ? void 0 : TV.original_payload) && (kV.$feature_flag_original_payload = null == GV || null === (cV = GV.metadata) || void 0 === cV ? void 0 : cV.original_payload), FV.length && (kV.$feature_flag_error = FV.join(",")), this._captureFeatureFlagCalled(kV)
        }
        return kV ? {
          key: VV,
          enabled: !!iV,
          variant: "string" == typeof iV ? iV : void 0,
          payload: Rl(lV)
        } : void 0
      }
      _captureFeatureFlagCalled(VV) {
        try {
          var GV;
          null === (GV = this._client) || void 0 === GV || GV.capture("$feature_flag_called", VV)
        } catch (VV) {
          this._logger.error("Failed to capture feature flag call", VV)
        }
      }
      getRemoteConfigPayload(VV, GV) {
        this._getRemoteConfigPayload(VV, GV)
      }
      _getRemoteConfigPayload(VV, GV) {
        var FV = this;
        return PF((function*() {
          const kV = FV._client;
          if (!kV) return;
          const iV = {
              distinct_id: kV.distinctId,
              token: kV.projectToken,
              person_properties: {
                $lib: kV.library.name,
                $lib_version: kV.library.version
              }
            },
            lV = FV._getValidEvaluationEnvironments();
          lV.length && (iV.evaluation_contexts = lV);
          const fV = FV._getValidFlagKeys();
          let KV;
          qF(fV) || (iV.flag_keys = fV);
          try {
            var yV;
            const GV = null === (yV = (yield kV.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: iV,
              compression: FV._config.compression,
              sentAt: "body",
              timeoutMs: FV._config.requestTimeoutMs
            })).json) || void 0 === yV ? void 0 : yV.featureFlagPayloads;
            KV = (null == GV ? void 0 : GV[VV]) || void 0
          } catch (VV) {
            return void FV._logger.error("Remote config feature flag request failed", VV)
          }
          try {
            GV(KV)
          } catch (VV) {
            FV._logger.error("Remote config feature flag callback failed", VV)
          }
        }))()
      }
      isFeatureEnabled(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (GV.fresh && !this._flagsLoadedFromRemote) return GV.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + VV + SM), GV.defaultValue;
        const FV = this.getFeatureFlag(VV, GV);
        return qF(FV) ? GV.defaultValue : !!FV
      }
      addFeatureFlagsHandler(VV) {
        this.featureFlagEventHandlers.push(VV)
      }
      removeFeatureFlagsHandler(VV) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((GV => GV !== VV))
      }
      receivedFeatureFlags(VV, GV, FV) {
        this._receivedFeatureFlags(VV, GV, FV)
      }
      _receivedFeatureFlags(VV, GV, FV) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const kV = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            iV = arguments.length > 4 ? arguments[4] : void 0,
            lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : WM;
          const fV = ((VV, GV) => {
              const FV = VV.flags;
              if (FV) {
                const GV = Object.fromEntries(Object.keys(FV).map((VV => {
                    var GV;
                    return [VV, null !== (GV = FV[VV].variant) && void 0 !== GV ? GV : FV[VV].enabled]
                  }))),
                  kV = Object.fromEntries(Object.keys(FV).filter((VV => FV[VV].enabled)).filter((VV => {
                    var GV;
                    return !qF(null === (GV = FV[VV].metadata) || void 0 === GV ? void 0 : GV.payload)
                  })).map((VV => {
                    var GV;
                    return [VV, null === (GV = FV[VV].metadata) || void 0 === GV ? void 0 : GV.payload]
                  })));
                return wi(wi({}, VV), {}, {
                  featureFlags: GV,
                  featureFlagPayloads: kV
                })
              }
              return VV.featureFlags && GV.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), VV
            })(VV, lV),
            IV = fV.flags,
            jV = fV.featureFlags,
            RV = fV.featureFlagPayloads;
          if (!jV) return;
          const eV = VV.requestId,
            gV = VV.evaluatedAt;
          if (wF(jV)) {
            lV.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const VV = {};
            if (jV)
              for (let GV = 0; jV.length > GV; GV++) VV[jV[GV]] = !0;
            return {
              [KV]: jV,
              [LV]: VV,
              [MV]: !1
            }
          }
          let wV = jV,
            oV = RV,
            OV = IV;
          if (null == iV ? void 0 : iV.partialResponse) {
            const VV = Object.keys(wV),
              iV = oV || {};
            wV = wi(wi({}, GV), wV), oV = wi(wi({}, FV), iV), VV.forEach((VV => {
              VV in iV || null == oV || delete oV[VV]
            })), OV = wi(wi({}, kV), OV)
          } else if (VV.errorsWhileComputingFlags)
            if (IV) {
              const VV = new Set(Object.keys(IV).filter((VV => {
                var GV;
                return !(null === (GV = IV[VV]) || void 0 === GV ? void 0 : GV.failed)
              })));
              wV = wi(wi({}, GV), Object.fromEntries(Object.entries(wV).filter((GV => {
                let [FV] = GV;
                return VV.has(FV)
              }))));
              const iV = Object.fromEntries(Object.entries(oV || {}).filter((GV => {
                let [FV] = GV;
                return VV.has(FV)
              })));
              oV = wi(wi({}, FV), iV), VV.forEach((VV => {
                VV in iV || null == oV || delete oV[VV]
              })), OV = wi(wi({}, kV), Object.fromEntries(Object.entries(OV || {}).filter((GV => {
                let [FV] = GV;
                return VV.has(FV)
              }))))
            } else wV = wi(wi({}, GV), wV), oV = wi(wi({}, FV), oV), OV = wi(wi({}, kV), OV);
          return wi(wi({
            [KV]: Object.keys(sM(wV)),
            [LV]: wV || {},
            [YV]: oV || {},
            [yV]: OV || {},
            [MV]: !0 === VV.minimalFlagCalledEvents
          }, eV ? {
            [XV]: eV
          } : {}), gV ? {
            [dV]: gV
          } : {})
        }(VV, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), FV, this._logger);
        if (kV)
          if (!1 === (null == FV ? void 0 : FV.persist)) {
            const VV = !qF(this._client.kv.get(LV));
            this._bootstrapState = kV, VV || this._set(kV)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(kV, VV, !!(null == FV ? void 0 : FV.partialResponse)), this._set(kV);
        else GV && this._fallBackToPersistedFlags();
        GV || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(GV)
      }
      override(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: VV,
          suppressWarning: GV
        })
      }
      overrideFeatureFlags(VV) {
        this._overrideFeatureFlags(VV)
      }
      _overrideFeatureFlags(VV) {
        if (this._client) {
          if (!1 === VV) return this._remove([wV, oV]), this._fireFeatureFlagsCallbacks(), void vM.info("All overrides cleared");
          if (wF(VV)) return this._set({
            [wV]: xM(VV)
          }), this._fireFeatureFlagsCallbacks(), void vM.info("Flag overrides set", {
            flags: VV
          });
          if (VV && "object" == typeof VV && ("flags" in VV || "payloads" in VV)) {
            var GV;
            const FV = VV;
            this._override_warning = Boolean(null !== (GV = FV.suppressWarning) && void 0 !== GV && GV);
            const kV = {},
              iV = FV.flags,
              lV = FV.payloads;
            return iV && (kV[wV] = wF(iV) ? xM(iV) : iV), lV && (kV[oV] = lV), Object.keys(kV).length && this._set(kV), !1 === iV && !1 === lV ? this._remove([wV, oV]) : !1 === iV ? this._remove(wV) : !1 === lV && this._remove(oV), this._fireFeatureFlagsCallbacks(), !1 === iV ? vM.info("Flag overrides cleared") : iV && vM.info("Flag overrides set", {
              flags: iV
            }), void(!1 === lV ? vM.info("Payload overrides cleared") : lV && vM.info("Payload overrides set", {
              payloads: lV
            }))
          }
          if (VV && "object" == typeof VV) return this._set({
            [wV]: VV
          }), this._fireFeatureFlagsCallbacks(), void vM.info("Flag overrides set", {
            flags: VV
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: VV
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(VV) {
        if (this.addFeatureFlagsHandler(VV), this._hasLoadedFlags) {
          const {
            flags: GV,
            flagVariants: FV
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            VV(GV, FV)
          } catch (VV) {
            this._logger.error("Error while running feature flags callback", VV)
          }
        }
        return () => this.removeFeatureFlagsHandler(VV)
      }
      updateEarlyAccessFeatureEnrollment(VV, GV, FV) {
        var kV;
        const iV = (this._prop("$early_access_features") || []).find((GV => GV.flagKey === VV)),
          lV = {
            [`$feature_enrollment/${VV}`]: GV
          },
          fV = {
            $feature_flag: VV,
            $feature_enrollment: GV,
            $set: lV
          };
        iV && (fV.$early_access_feature_name = iV.name), FV && (fV.$feature_enrollment_stage = FV);
        const yV = wi(wi({}, this.getFlagVariants()), {}, {
          [VV]: GV
        });
        null === (kV = this._crossTabPersistence) || void 0 === kV || kV.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [VV],
          $enabled_feature_flags: [VV],
          $stored_person_properties: Object.keys(lV)
        }), this._set({
          [KV]: Object.keys(sM(yV)),
          [LV]: yV,
          [RV]: wi(wi({}, this._prop("$stored_person_properties") || {}), lV)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var IV;
          null === (IV = this._client) || void 0 === IV || IV.capture("$feature_enrollment_update", fV)
        } catch (VV) {
          this._logger.error("Failed to capture early access feature enrollment", VV)
        }
      }
      getEarlyAccessFeatures(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = arguments.length > 2 ? arguments[2] : void 0;
        const kV = this._prop(fV);
        !kV || GV ? this._getEarlyAccessFeatures(VV, FV) : VV(kV)
      }
      _getEarlyAccessFeatures(VV, GV) {
        var FV = this;
        return PF((function*() {
          const kV = FV._client;
          if (!kV) return;
          const iV = GV ? `&${GV.map((VV=>`stage=${VV}`)).join("&")}` : "";
          let lV;
          try {
            const VV = yield kV.sendRequest(`/api/early_access_features/?token=${kV.projectToken}${iV}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!VV.json) return;
            lV = VV.json.earlyAccessFeatures, FV._set({
              [fV]: lV
            })
          } catch (VV) {
            return void FV._logger.error("Early access feature request failed", VV)
          }
          try {
            VV(lV)
          } catch (VV) {
            FV._logger.error("Early access feature callback failed", VV)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const VV = this.getFlags(),
          GV = this.getFlagVariants();
        return {
          flags: VV.filter((VV => GV[VV])),
          flagVariants: Object.keys(GV).filter((VV => GV[VV])).reduce(((VV, FV) => (VV[FV] = GV[FV], VV)), {})
        }
      }
      _fireFeatureFlagsCallbacks(VV) {
        this._rebuildEventProperties();
        const {
          flags: GV,
          flagVariants: FV
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((kV => {
          try {
            kV(GV, FV, {
              errorsLoading: VV
            })
          } catch (VV) {
            this._logger.error("Error while running feature flags callback", VV)
          }
        }))
      }
      setPersonPropertiesForFlags(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(VV, GV)
      }
      _setPersonPropertiesForFlags(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FV = this._prop("$stored_person_properties") || {},
          kV = (null == VV ? void 0 : VV.$set) || ((null == VV ? void 0 : VV.$set_once) ? {} : VV),
          iV = null == VV ? void 0 : VV.$set_once,
          lV = {};
        if (iV)
          for (const fV in iV)({}).hasOwnProperty.call(iV, fV) && (fV in FV || (lV[fV] = iV[fV]));
        this._set({
          [RV]: wi(wi(wi({}, FV), lV), kV)
        }), GV && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FV = wi({}, this._prop("$stored_person_properties") || {});
        VV.forEach((VV => {
          delete FV[VV]
        })), this._set({
          [RV]: FV
        }), GV && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(RV), VV && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FV = this._prop("$stored_group_properties") || {},
          kV = wi({}, FV);
        for (const iV of Object.keys(VV)) kV[iV] = wi(wi({}, FV[iV]), VV[iV]);
        this._set({
          [jV]: kV
        }), GV && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(VV) {
        if (VV) {
          const GV = this._prop("$stored_group_properties") || {};
          this._set({
            [jV]: wi(wi({}, GV), {}, {
              [VV]: {}
            })
          })
        } else this._remove(jV)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "uG"), this._settleReloads(this._activeReloads, "uG"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const zM = Sf("[FeatureFlags]");
    var bM = class {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(VV, GV)
      }
      update(VV, GV) {
        this._snapshot = ((VV, GV) => {
          var FV, kV, iV, lV, fV, KV, yV, IV;
          return {
            bootstrap: {
              featureFlags: null !== (FV = null === (kV = VV.bootstrap) || void 0 === kV ? void 0 : kV.featureFlags) && void 0 !== FV ? FV : void 0,
              featureFlagPayloads: null !== (iV = null === (lV = VV.bootstrap) || void 0 === lV ? void 0 : lV.featureFlagPayloads) && void 0 !== iV ? iV : void 0
            },
            remoteRequestsDisabled: GV,
            featureFlagsDisabled: !!VV.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!VV.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!VV.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: VV.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (fV = VV.remote_config_refresh_interval_ms) && void 0 !== fV ? fV : 3e5,
            idleRefreshBackoff: qF(VV.remote_config_refresh_interval_ms),
            requestTimeoutMs: VV.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (KV = VV.feature_flag_request_max_retries) && void 0 !== KV ? KV : 1),
            compression: VV.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (yV = null !== (IV = VV.evaluation_contexts) && void 0 !== IV ? IV : VV.evaluation_environments) && void 0 !== yV ? yV : [],
            flagKeys: wF(VV.flag_keys) ? VV.flag_keys : void 0
          }
        })(VV, GV), !VV.evaluation_environments || VV.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (zM.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), qF(VV.flag_keys) || wF(VV.flag_keys) || zM.error("Invalid flag_keys found:", VV.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const hM = VV => EF(VV) && ("RangeError" === VV.name && 0 === VV.message.indexOf("Maximum call stack size exceeded") || "InternalError" === VV.name && "too much recursion" === VV.message),
      QM = Sf("[Error tracking]"),
      VL = "webkit-masked-url:",
      GL = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      FL = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", VL],
      kL = ["__firefox__", "__gCrWeb"],
      iL = "Refusing to render web experiment since the viewer is a likely bot",
      lL = {
        icontains: (VV, GV) => GV.toLowerCase().indexOf(VV.toLowerCase()) > -1,
        not_icontains: (VV, GV) => -1 === GV.toLowerCase().indexOf(VV.toLowerCase()),
        regex: (VV, GV) => fX(GV, VV),
        not_regex: (VV, GV) => !fX(GV, VV),
        exact: (VV, GV) => GV === VV,
        is_not: (VV, GV) => GV !== VV
      },
      fL = Sf("[Conversations]"),
      KL = "Conversations not available yet.";

    function yL(VV, GV) {
      var FV, kV, iV, lV, fV, KV, yV;
      const IV = null !== (FV = null == VV ? void 0 : VV.flushIntervalMs) && void 0 !== FV ? FV : 3e3,
        dV = null !== (kV = null == VV ? void 0 : VV.maxBufferSize) && void 0 !== kV ? kV : 100,
        XV = (null == GV ? void 0 : GV.consoleCapture) ? void 0 : null !== (iV = null == VV ? void 0 : VV.maxLogsPerInterval) && void 0 !== iV ? iV : 1e3,
        MV = qF(XV) ? Math.max(dV, 2048) : Math.max(dV, XV),
        LV = wi(wi({}, function() {
          let VV = "",
            GV = "";
          try {
            var FV;
            const kV = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              iV = null == kV || null === (FV = kV.navigator) || void 0 === FV ? void 0 : FV.userAgent;
            iV && ([VV, GV] = bk(iV))
          } catch (VV) {}
          return function(VV, GV) {
            const FV = function(VV) {
              if (VV) return {}.hasOwnProperty.call(qf, VV) ? qf[VV] : VV
            }(VV);
            return wi(wi({}, FV ? {
              "os.name": FV
            } : {}), GV ? {
              "os.version": GV
            } : {})
          }(VV, GV)
        }()), null == VV ? void 0 : VV.resourceAttributes);
      return {
        serviceName: null !== (lV = null !== (fV = null == LV ? void 0 : LV["service.name"]) && void 0 !== fV ? fV : null == VV ? void 0 : VV.serviceName) && void 0 !== lV ? lV : null == GV ? void 0 : GV.serviceNameDefault,
        serviceVersion: null !== (KV = null == LV ? void 0 : LV["service.version"]) && void 0 !== KV ? KV : null == VV ? void 0 : VV.serviceVersion,
        environment: null !== (yV = null == LV ? void 0 : LV["deployment.environment"]) && void 0 !== yV ? yV : null == VV ? void 0 : VV.environment,
        resourceAttributes: LV,
        beforeSend: null == VV ? void 0 : VV.beforeSend,
        flushIntervalMs: IV,
        maxBufferSize: dV,
        maxQueueSize: MV,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: IV,
        maxLogsPerInterval: XV,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const IL = ["debug", "log", "warn", "error", "info"],
      dL = VV => {
        for (; null == VV ? void 0 : VV.__rrweb_original__;) VV = VV.__rrweb_original__;
        return VV
      },
      XL = "console",
      ML = "__posthogHandledLogsRequestError",
      LL = (VV, GV) => {
        const FV = VV instanceof Error ? VV : new Error(GV);
        return FV[ML] = !0, FV
      },
      jL = VV => !!VV && "object" == typeof VV && !0 === VV[ML];
    var RL = class {
      get _coreLogger() {
        var VV = this;
        return wi(wi({}, this._logger), {}, {
          error: function() {
            for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
            FV.some(jL) || VV._logger.error(...FV)
          }
        })
      }
      constructor(VV, GV) {
        var FV;
        this._configSource = VV, this._getSdkContext = GV, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Sf("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var VV, GV;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (VV = this._core) || void 0 === VV || VV.onReconnect(), null === (GV = this._consoleCore) || void 0 === GV || GV.onReconnect())
        }, this._isLogsEnabled = !!(null === (FV = VV.get()) || void 0 === FV ? void 0 : FV.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (kV) {
            this._window = void 0
          }
          this._window && (Qf(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(VV, GV, FV, kV) {
        this._listenForReconnect();
        const iV = yL(this._configSource.get(), FV);
        return [new Jf(this._createHost(VV, GV), iV, this._coreLogger, (() => this._getSdkContext()), (VV => VV()), void 0, kV), iV]
      }
      _getCore() {
        const VV = this._configSource.get();
        var GV;
        return this._core && this._resolvedFrom === VV || (null === (GV = this._core) || void 0 === GV || GV.reset(), this._resolvedFrom = VV, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (VV => {
          this._queue = VV
        }))), this._core
      }
      _getConsoleCore() {
        const VV = this._configSource.get();
        var GV;
        return this._consoleCore && this._consoleResolvedFrom === VV || (null === (GV = this._consoleCore) || void 0 === GV || GV.reset(), this._consoleResolvedFrom = VV, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (VV => {
          this._consoleQueue = VV
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, XL)), this._consoleCore
      }
      setup(VV) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = VV, this._logger = VV.logger.createLogger("[logs]"), cM(VV.kv.initialize(), (() => {
          this._disposed || this._finishSetup(VV)
        }))
      }
      _finishSetup(VV) {
        var GV;
        this._listenForReconnect(), (null === (GV = this._configSource.get()) || void 0 === GV ? void 0 : GV.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && VV.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let FV = !1;
        const kV = VV.onRemoteConfig((VV => {
          var GV;
          FV = VV.ok && !0 === (null === (GV = VV.config.logs) || void 0 === GV ? void 0 : GV.captureConsoleLogs), this.onRemoteConfig(VV)
        }));
        this._disposed ? kV.dispose() : (this._remoteConfigSubscription = kV, FV || this.loadIfEnabled())
      }
      dispose() {
        var VV, GV, FV, kV, iV, lV, fV;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (GV = this._window) || void 0 === GV || GV.removeEventListener("online", this._onReconnect), null === (FV = this._consoleLogsDispose) || void 0 === FV || FV.call(this), this._consoleLogsDispose = void 0, null === (kV = this._core) || void 0 === kV || kV.clearQueue(), null === (iV = this._consoleCore) || void 0 === iV || iV.clearQueue(), null === (lV = this._core) || void 0 === lV || lV.reset(), null === (fV = this._consoleCore) || void 0 === fV || fV.reset())
      }
      onRemoteConfig(VV) {
        var GV, FV;
        if (this._disposed) return;
        const kV = VV.ok ? null === (GV = VV.config.logs) || void 0 === GV ? void 0 : GV.captureConsoleLogs : void 0;
        pF(kV) ? this._stopRecorderStartedByPersistedHint() : (null === (FV = this._client) || void 0 === FV || FV.kv.set(this._configSource.captureHintKey, !!kV), kV ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var VV, GV, FV, kV;
        this._stopConsoleRecorder(), null === (VV = this._core) || void 0 === VV || VV.clearQueue(), this._queue = [], null === (GV = this._core) || void 0 === GV || GV.reset(), null === (FV = this._consoleCore) || void 0 === FV || FV.clearQueue(), this._consoleQueue = [], null === (kV = this._consoleCore) || void 0 === kV || kV.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(VV) {
        !this._disposed && this._client && this._getCore().captureLog(VV)
      }
      captureConsoleLog(VV) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(VV)
      }
      captureBufferedConsoleLog(VV, GV, FV) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(VV, {
          context: GV,
          occurredAtMs: FV
        })
      }
      _onOptOut() {
        var VV;
        this._stopConsoleRecorder(), null === (VV = this._consoleCore) || void 0 === VV || VV.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var VV, GV = this;
        if (this._isRecordingConsole || !(null === (VV = this._window) || void 0 === VV ? void 0 : VV.console)) return;
        const FV = yL(this._configSource.get()).maxBufferSize;
        let kV = !0;
        this._consoleRecorderUnpatchers.push((() => {
          kV = !1
        }));
        for (const iV of IL) {
          let lV;
          try {
            lV = dL(this._window.console[iV])
          } catch (VV) {
            continue
          }
          lV && this._consoleRecorderUnpatchers.push(yM(this._window.console, iV, (VV => {
            const fV = function() {
              for (var lV = arguments.length, fV = new Array(lV), KV = 0; KV < lV; KV++) fV[KV] = arguments[KV];
              try {
                kV && GV._recordConsoleEntry(iV, fV, FV)
              } catch (iV) {}
              return VV.apply(GV._window.console, fV)
            };
            return fV.__rrweb_original__ = lV, fV
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(VV, GV, FV) {
        var kV;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== GV.length)
          if (null === (kV = this._client) || void 0 === kV ? void 0 : kV.canCapture) {
            if (FV > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: VV,
                  args: GV,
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
          for (const VV of this._consoleRecorderUnpatchers) VV();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const VV = this._consoleBuffer;
        return this._stopConsoleRecorder(), VV
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (VV, GV) => this.captureLog({
            body: VV,
            level: "trace",
            attributes: GV
          }),
          debug: (VV, GV) => this.captureLog({
            body: VV,
            level: "debug",
            attributes: GV
          }),
          info: (VV, GV) => this.captureLog({
            body: VV,
            level: "info",
            attributes: GV
          }),
          warn: (VV, GV) => this.captureLog({
            body: VV,
            level: "warn",
            attributes: GV
          }),
          error: (VV, GV) => this.captureLog({
            body: VV,
            level: "error",
            attributes: GV
          }),
          fatal: (VV, GV) => this.captureLog({
            body: VV,
            level: "fatal",
            attributes: GV
          })
        }), this._capture_logger
      }
      flushLogs(VV) {
        this._client && (VV ? this._flushViaTransport(VV) : (this._core && this._core.flush().catch((VV => this._logFlushError(VV))), this._consoleCore && this._consoleCore.flush().catch((VV => this._logFlushError(VV)))))
      }
      flush() {
        var VV = this;
        return PF((function*() {
          var GV, FV;
          const kV = null === (GV = VV._core) || void 0 === GV ? void 0 : GV.flush().catch((GV => VV._logFlushError(GV))),
            iV = null === (FV = VV._consoleCore) || void 0 === FV ? void 0 : FV.flush().catch((GV => VV._logFlushError(GV)));
          yield kV, yield iV
        }))()
      }
      _logFlushError(VV) {
        jL(VV) || this._logger.error("PostHog logs flush failed:", VV)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const VV = this._getConsoleLoader();
        if (VV) {
          this._isLoading = !0;
          try {
            VV(((VV, GV) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (VV || !GV) this._logger.error("Could not load logs script", VV), this._stopConsoleRecorder();
                else {
                  const VV = this._takeConsoleBuffer();
                  this._consoleLogsDispose = GV.initialize(this._client), this._isLoaded = !0, VV.length > 0 && GV.replay(this._client, VV)
                }
            }))
          } catch (VV) {
            throw this._isLoading = !1, VV
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(VV, GV) {
        const FV = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !FV.canCapture
          },
          getPersistedProperty: GV => GV === yF.LogsQueue ? VV() : void 0,
          setPersistedProperty(VV, FV) {
            VV === yF.LogsQueue && GV(null != FV ? FV : [])
          },
          _sendLogsBatch: VV => this._sendLogsBatch(VV),
          getLibraryId: () => FV.library.name,
          getLibraryVersion: () => FV.library.version
        }
      }
      _sendLogsBatch(VV) {
        return new Promise((GV => {
          if (Zy(this._consecutiveStatusZeroFailures, 3)) return void GV({
            kind: "fatal",
            error: LL(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let FV = !1;
          const kV = VV => {
              FV || (FV = !0, clearTimeout(iV), GV(VV))
            },
            iV = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), kV({
                kind: "retry-later",
                error: LL(void 0, "logs request timed out")
              })
            }), 9e4),
            lV = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: VV,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((VV => {
            var GV;
            const FV = VV.statusCode;
            this._trackEndpointReachability(FV, lV), FV >= 200 && 300 > FV ? kV({
              kind: "ok"
            }) : 413 === FV ? kV({
              kind: "too-large"
            }) : 0 !== FV && 408 !== FV && 429 !== FV && 500 > FV ? kV({
              kind: "fatal",
              error: new Error(`logs request failed with status ${FV}`)
            }) : 0 === FV ? (VV.error || this._logger.warn("Logs request failed before receiving an HTTP response"), kV({
              kind: "retry-later",
              error: LL(VV.error, "logs request failed before receiving an HTTP response")
            })) : kV({
              kind: "retry-later",
              error: null !== (GV = VV.error) && void 0 !== GV ? GV : new Error(`logs request failed with status ${FV}`)
            })
          }), (VV => {
            kV({
              kind: "retry-later",
              error: VV
            })
          }))
        }))
      }
      _trackEndpointReachability(VV, GV) {
        (0 !== VV || GV) && (this._consecutiveStatusZeroFailures = Wy(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(VV) {
        this._queue.length > 0 && this._drainQueueViaTransport(VV, this._queue, this._resolvedConfig, this._client.library.name, (VV => {
          this._queue = VV
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(VV, this._consoleQueue, this._consoleResolvedConfig, XL, (VV => {
          this._consoleQueue = VV
        }))
      }
      _drainQueueViaTransport(VV, GV, FV, kV, iV) {
        if (0 === GV.length) return;
        const lV = GV.map((VV => VV.record));
        iV([]);
        const fV = mf(lV, Bf(FV, this._client.library.name, this._client.library.version), kV, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: fV,
          compression: "best-available",
          transport: VV,
          timeoutMs: 6e4
        }).catch((VV => this._logFlushError(VV)))
      }
    };
    const eL = Sf("[NetworkMetrics]"),
      gL = () => {
        var VV;
        return (null == zG || null === (VV = zG.performance) || void 0 === VV ? void 0 : VV.now) ? zG.performance.now() : Date.now()
      },
      YL = {
        "http:": 80,
        "https:": 443
      },
      wL = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      oL = (VV, GV) => {
        var FV;
        const kV = String(GV);
        return {
          method: String(VV).toUpperCase(),
          url: (null === (FV = Sy(kV)) || void 0 === FV ? void 0 : FV.href) || kV
        }
      },
      OL = function(VV, GV, FV, kV, iV, lV) {
        let fV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var KV, yV;
          const IV = iV();
          if (!IV) return;
          const dV = FV || void 0,
            XV = gL() - kV,
            MV = Sy(GV.url);
          if (MV && "http:" !== MV.protocol && "https:" !== MV.protocol) return;
          const LV = {
              url: (null == MV ? void 0 : MV.href) || GV.url,
              method: GV.method
            },
            jV = oF(IV.name) ? IV.name(LV) : AF(IV.name) ? IV.name : "http.client.request.duration";
          if (!jV) return;
          const RV = fV && !dV ? void 0 : ((VV, GV) => VV ? 400 > VV ? void 0 : String(VV) : (null == GV ? void 0 : GV.name) || "_OTHER")(dV, lV),
            eV = wi(wi(wi(wi(wi({}, (VV => {
              const GV = wL.has(VV) ? VV : "_OTHER";
              return wi({
                "http.request.method": GV
              }, "_OTHER" === GV && VV !== GV ? {
                "http.request.method_original": VV
              } : {})
            })(LV.method)), MV ? (VV => {
              return {
                "server.address": VV.hostname.startsWith("[") && VV.hostname.endsWith("]") ? VV.hostname.slice(1, -1) : VV.hostname,
                "server.port": Number(VV.port) || YL[VV.protocol],
                "url.scheme": VV.protocol.slice(0, -1),
                "url.template": (GV = VV.pathname, GV.split("/").map((VV => (VV => /^\d+$/.test(VV) || VV.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(VV))(VV) ? ":id" : VV)).join("/"))
              };
              var GV
            })(MV) : {}), dV ? {
              "http.response.status_code": dV
            } : {}), RV ? {
              "error.type": RV
            } : {}), null === (KV = IV.attributes) || void 0 === KV ? void 0 : KV.call(IV, LV, {
              status: dV,
              durationMs: XV
            }));
          null === (yV = VV.metrics) || void 0 === yV || yV.histogram(jV, XV, {
            unit: "ms",
            attributes: eV
          })
        } catch (VV) {
          eL.error("Failed to record network metric", VV)
        }
      },
      tL = () => {},
      qL = (VV, GV) => oF(null == zG ? void 0 : zG.fetch) ? yM(zG, "fetch", (FV => function() {
        for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
        const fV = gL(),
          KV = FV.apply(this, iV);
        if (!GV()) return KV;
        try {
          var yV, IV, dV;
          const [FV, kV] = iV, lV = oL(null !== (yV = null !== (IV = null == kV ? void 0 : kV.method) && void 0 !== IV ? IV : null == FV ? void 0 : FV.method) && void 0 !== yV ? yV : "GET", null !== (dV = null == FV ? void 0 : FV.url) && void 0 !== dV ? dV : FV);
          return KV.then((FV => (OL(VV, lV, null == FV ? void 0 : FV.status, fV, GV, void 0, !0), FV)), (FV => {
            throw OL(VV, lV, void 0, fV, GV, FV), FV
          }))
        } catch (VV) {
          return eL.error("Failed to observe fetch", VV), KV
        }
      })) : tL,
      AL = (VV, GV) => {
        var FV;
        const kV = null == zG || null === (FV = zG.XMLHttpRequest) || void 0 === FV ? void 0 : FV.prototype;
        if (!kV) return tL;
        const iV = new WeakMap,
          lV = yM(kV, "open", (VV => function() {
            for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
            try {
              (() => qd.has(this))() || iV.set(this, oL(FV[0], FV[1]))
            } catch (VV) {
              eL.error("Failed to observe XHR open", VV)
            }
            return VV.apply(this, FV)
          })),
          fV = yM(kV, "send", (FV => function() {
            let kV;
            try {
              const FV = iV.get(this);
              if (FV && GV()) {
                const iV = gL();
                kV = () => {
                  this.removeEventListener("loadend", kV), OL(VV, FV, this.status, iV, GV)
                }, Qf(this, "loadend", kV)
              }
            } catch (VV) {
              eL.error("Failed to observe XHR send", VV)
            }
            try {
              for (var lV = arguments.length, fV = new Array(lV), KV = 0; KV < lV; KV++) fV[KV] = arguments[KV];
              return FV.apply(this, fV)
            } catch (VV) {
              throw kV && this.removeEventListener("loadend", kV), VV
            }
          }));
        return () => {
          lV(), fV()
        }
      },
      TL = new WeakMap,
      cL = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      pL = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function aL(VV) {
      if (VV) return !0 === VV ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== VV.intent,
        model: !1 !== VV.model
      }
    }

    function BL(VV, GV) {
      return {}.hasOwnProperty.call(VV, GV)
    }

    function mL(VV, GV) {
      const FV = Object.create(VV);
      return GV && Object.defineProperty(FV, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: GV
      }), FV
    }

    function DL(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!AF(VV)) return;
      const kV = VV.trim();
      return kV ? (FV ? function(VV, GV) {
        return function(VV) {
          return VV.length >= 10240 && (ml.test(VV) || function(VV) {
            const GV = Ul.exec(VV);
            if (!GV) return !1;
            let FV;
            try {
              FV = decodeURIComponent(VV.slice(GV[0].length))
            } catch (VV) {
              return !1
            }
            return Jl.test(FV.replace(/[\r\n]/g, ""))
          }(VV) || Cl.test(VV) && Dl.test(VV))
        }(VV) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(VV, GV, FV) {
          const kV = 4 * FV.maxStringLength;
          if (VV.length > kV) {
            const iV = GV(VV.slice(0, function(VV, GV) {
              let FV = GV;
              for (; FV > 0 && !Zl.test(VV[FV - 1]);) FV--;
              return FV
            }(VV, kV)));
            if (iV.length >= 2 * FV.maxStringLength) return iV + FV.truncationSuffix
          }
          return GV(VV)
        }(VV, (VV => function(VV) {
          return Xf(VV, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(VV) {
          let GV = VV.replace(xl, " ");
          return GV = GV.replace(sl, Bl), GV = GV.replace(Nl, Bl), GV = GV.replace(zl, `$1${Bl}`), GV = GV.replace(hl, jf), GV = GV.replace(bl, Bl), GV = GV.replace(Vf, `$1${Bl}`), GV = GV.replace(Gf, `$1${Bl}`), GV
        }(Mf(VV)))), GV)
      }(kV, pL) : kV).slice(0, GV) : void 0
    }

    function CL(VV) {
      try {
        return OF(VV) && !0 === VV.isError
      } catch (VV) {
        return !1
      }
    }
    const UL = {
        featureFlags: class extends NM {
          constructor(VV) {
            const GV = new bM(VV.config, VV._shouldDisableFlags());
            super(GV), this.name = AX, this._instance = VV, this._mutableConfigSource = GV
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(VV, GV) {
            this._mutableConfigSource.update(VV, GV), this._onConfigUpdated()
          }
        }
      },
      JL = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var VV;
            return !!(null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV ? void 0 : VV.isStarted)
          }
          get status() {
            var VV, GV;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (VV = null === (GV = this._lazyLoadedSessionRecording) || void 0 === GV ? void 0 : GV.status) && void 0 !== VV ? VV : this._recordingStatus
          }
          constructor(VV) {
            if (this._instance = VV, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = RM, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var VV, GV;
                if (!(null == QG ? void 0 : QG.visibilityState) || "visible" === QG.visibilityState) return !0;
                const FV = null == zG || null === (VV = zG.performance) || void 0 === VV || null === (GV = VV.getEntriesByType) || void 0 === GV ? void 0 : GV.call(VV, "visibility-state");
                return !(null == FV ? void 0 : FV.length) || FV.some((VV => "visible" === VV.name))
              })(), this._onVisibilityChange = () => {
                var VV, GV;
                "visible" === (null == QG ? void 0 : QG.visibilityState) && (this._documentWasEverVisible = !0, null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || null === (GV = VV.setDocumentWasEverVisible) || void 0 === GV || GV.call(VV, !0))
              }, !this._instance.sessionManager) throw gM.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == QG ? void 0 : QG.addEventListener) && Qf(QG, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: VV = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var GV;
            this._sessionRecordingDisposed = !0, null == QG || null === (GV = QG.removeEventListener) || void 0 === GV || GV.call(QG, "visibilitychange", this._onVisibilityChange), VV ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var VV;
            const GV = !!(null === (VV = this._instance.get_property("$session_recording_remote_config")) || void 0 === VV ? void 0 : VV.enabled),
              FV = !this._config.disable_session_recording,
              kV = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return zG && GV && FV && !kV
          }
          startIfEnabledOrStop(VV) {
            var GV;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (GV = this._lazyLoadedSessionRecording) || void 0 === GV ? void 0 : GV.isStarted)) return;
            const FV = !qF(Object.assign) && !qF(Array.from);
            this._isRecordingEnabled && FV ? (this._lazyLoadAndStart(VV), gM.info("starting")) : (this._recordingStatus = RM, this.stopRecording())
          }
          _lazyLoadAndStart(VV) {
            var GV, FV;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = eM), (null == KF || null === (GV = KF.__PosthogExtensions__) || void 0 === GV || null === (GV = GV.rrweb) || void 0 === GV ? void 0 : GV.record) && (null === (FV = KF.__PosthogExtensions__) || void 0 === FV ? void 0 : FV.initSessionRecording)) this._onScriptLoaded(VV);
              else {
                var kV, iV;
                const GV = this._instance.sessionManager;
                null === (kV = KF.__PosthogExtensions__) || void 0 === kV || null === (iV = kV.loadExternalDependency) || void 0 === iV || iV.call(kV, this._instance, this._scriptName, (FV => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === GV) return FV ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), gM.error("could not load recorder", FV)) : void this._onScriptLoaded(VV);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var VV, GV;
            null === (VV = this._persistFlagsOnSessionListener) || void 0 === VV || VV.call(this), this._persistFlagsOnSessionListener = void 0, null === (GV = this._lazyLoadedSessionRecording) || void 0 === GV || GV.stop()
          }
          _discardRecording() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var GV, FV;
            null === (GV = this._persistFlagsOnSessionListener) || void 0 === GV || GV.call(this), this._persistFlagsOnSessionListener = void 0, null === (FV = this._lazyLoadedSessionRecording) || void 0 === FV || FV.discard({
              discardProducerEvents: VV
            })
          }
          _resetSampling() {
            var VV, GV;
            null === (VV = this._persistence) || void 0 === VV || VV.unregister("$session_is_sampled"), null === (GV = this._persistence) || void 0 === GV || GV.unregister("$replay_sample_rate")
          }
          _validateSampleRate(VV, GV) {
            if (pF(VV)) return null;
            const FV = aF(VV) ? VV : parseFloat(VV);
            return "number" != typeof(kV = FV) || !Number.isFinite(kV) || 0 > kV || kV > 1 ? (gM.warn(`${GV} must be between 0 and 1. Ignoring invalid value:`, VV), null) : FV;
            var kV
          }
          _persistRemoteConfig(VV) {
            if (this._persistence) {
              var GV, FV;
              const kV = this._persistence,
                iV = () => {
                  var GV;
                  const FV = !1 === VV.sessionRecording ? void 0 : VV.sessionRecording,
                    iV = this._validateSampleRate(null === (GV = this._config.session_recording) || void 0 === GV ? void 0 : GV.sampleRate, "session_recording.sampleRate"),
                    lV = this._validateSampleRate(null == FV ? void 0 : FV.sampleRate, "remote config sampleRate"),
                    fV = null != iV ? iV : lV;
                  pF(fV) && this._resetSampling();
                  const KV = null == FV ? void 0 : FV.minimumDurationMilliseconds;
                  kV.register({
                    [HV]: wi(wi({
                      cache_timestamp: Date.now(),
                      enabled: !!FV
                    }, FV), {}, {
                      networkPayloadCapture: wi({
                        capturePerformance: VV.capturePerformance
                      }, null == FV ? void 0 : FV.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == FV ? void 0 : FV.recordCanvas,
                        fps: null == FV ? void 0 : FV.canvasFps,
                        quality: null == FV ? void 0 : FV.canvasQuality
                      },
                      sampleRate: fV,
                      minimumDurationMilliseconds: qF(KV) ? null : KV,
                      endpoint: null == FV ? void 0 : FV.endpoint,
                      triggerMatchType: null == FV ? void 0 : FV.triggerMatchType,
                      masking: null == FV ? void 0 : FV.masking,
                      urlTriggers: null == FV ? void 0 : FV.urlTriggers,
                      version: null == FV ? void 0 : FV.version,
                      triggerGroups: null == FV ? void 0 : FV.triggerGroups
                    })
                  })
                };
              iV(), null === (GV = this._persistFlagsOnSessionListener) || void 0 === GV || GV.call(this), this._persistFlagsOnSessionListener = null === (FV = this._instance.sessionManager) || void 0 === FV ? void 0 : FV.onSessionId(iV)
            }
          }
          onRemoteConfig(VV) {
            const GV = VV.ok ? VV.config : void 0;
            return GV && "sessionRecording" in GV ? !1 === GV.sessionRecording ? (this._persistRemoteConfig(GV), void this._discardRecording()) : (this._persistRemoteConfig(GV), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [mG]: !0
            }), gM.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var FV;
            (null === (FV = this._lazyLoadedSessionRecording) || void 0 === FV ? void 0 : FV.log) ? this._lazyLoadedSessionRecording.log(VV, GV): gM.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var VV, GV;
            const FV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.get_property(HV);
            return (null == FV || null === (GV = FV.scriptConfig) || void 0 === GV ? void 0 : GV.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const VV = this._instance.get_property(HV);
            if (!VV) return !1;
            let GV;
            try {
              GV = "object" == typeof VV ? VV : JSON.parse(VV)
            } catch (VV) {
              return gM.warn("persisted remote config for session recording is invalid and will be ignored", VV), !1
            }
            return !pF(GV.cache_timestamp) && 36e5 >= Date.now() - GV.cache_timestamp
          }
          _onScriptLoaded(VV) {
            var GV, FV, kV;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (GV = KF.__PosthogExtensions__) || void 0 === GV ? void 0 : GV.initSessionRecording)) return gM.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [BG]: !0
              });
              var iV;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (iV = KF.__PosthogExtensions__) || void 0 === iV ? void 0 : iV.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", gM.info("persisted remote config is stale, requesting fresh config before starting"), void new SI(this._instance).load()
              }
              this._recordingStatus = eM, null === (FV = (kV = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === FV || FV.call(kV, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(VV)
            } else this._recordingStatus = RM
          }
          onRRwebEmit(VV) {
            var GV, FV;
            null === (GV = this._lazyLoadedSessionRecording) || void 0 === GV || null === (FV = GV.onRRwebEmit) || void 0 === FV || FV.call(GV, VV)
          }
          overrideLinkedFlag() {
            var VV, GV;
            this._lazyLoadedSessionRecording || null === (GV = this._persistence) || void 0 === GV || GV.register({
              $replay_override_linked_flag: !0
            }), null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || VV.overrideLinkedFlag()
          }
          overrideSampling() {
            var VV, GV;
            this._lazyLoadedSessionRecording || null === (GV = this._persistence) || void 0 === GV || GV.register({
              $replay_override_sampling: !0
            }), null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || VV.overrideSampling()
          }
          overrideTrigger(VV) {
            var GV, FV;
            this._lazyLoadedSessionRecording || null === (FV = this._persistence) || void 0 === FV || FV.register({
              ["url" === VV ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (GV = this._lazyLoadedSessionRecording) || void 0 === GV || GV.overrideTrigger(VV)
          }
          get sdkDebugProperties() {
            var VV;
            const GV = {};
            for (const kV of YM) {
              var FV;
              const VV = null === (FV = this._instance.sessionPersistence) || void 0 === FV ? void 0 : FV.get_property(kV);
              qF(VV) || (GV[kV] = VV)
            }
            return wi(wi({}, GV), (null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV ? void 0 : VV.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(VV, GV) {
            var FV;
            return !!(null === (FV = this._lazyLoadedSessionRecording) || void 0 === FV ? void 0 : FV.tryAddCustomEvent(VV, GV))
          }
          flushBeforeIdentityReset() {
            var VV, GV;
            null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || null === (GV = VV.flushBeforeIdentityReset) || void 0 === GV || GV.call(VV)
          }
        }
      },
      EL = {
        autocapture: class extends kM {
          constructor(VV) {
            super(new iM(VV)), this.instance = VV
          }
        },
        historyAutocapture: class {
          constructor(VV) {
            this._isFlushingPageview = !1, this._instance = VV, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const VV = this._getCaptureOptions();
            return !!(VV.path || VV.search || this._shouldCaptureHashChanges(VV))
          }
          startIfEnabled() {
            this.isEnabled && (vf.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, vf.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            zG && zG.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(VV) {
            var GV;
            if (!zG || (null === (GV = zG.history[VV]) || void 0 === GV ? void 0 : GV.__posthog_wrapped__)) return;
            const FV = this;
            yM(zG.history, VV, (GV => function(kV, iV, lV) {
              var fV;
              FV._isUrlChanging(lV) && FV._flushPendingPageview(), GV.call(this, kV, iV, lV), FV._capturePageview(VV, !FV._isFlushingPageview && "popstate" !== (null == zG || null === (fV = zG.event) || void 0 === fV ? void 0 : fV.type))
            }))
          }
          _getCurrentLocation() {
            const VV = null == zG ? void 0 : zG.location;
            if (null == VV ? void 0 : VV.pathname) return {
              pathname: VV.pathname,
              search: VV.search,
              hash: VV.hash
            }
          }
          _getCaptureOptions() {
            const VV = this._instance.config.capture_pageview;
            return "history_change" === VV ? {
              path: !0
            } : OF(VV) ? VV : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(VV) {
            const GV = this._getCaptureOptions(),
              FV = this._lastLocation;
            return !(!FV || !(GV.path && VV.pathname !== FV.pathname || GV.search && VV.search !== FV.search || this._shouldCaptureHashChanges(GV) && VV.hash !== FV.hash))
          }
          _capturePageview(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              GV || this._flushPendingPageview();
              const FV = this._getCurrentLocation();
              if (!FV) return;
              if (this._hasLocationChanged(FV)) {
                const FV = () => this._instance.capture(nG, {
                  navigation_type: VV
                });
                GV ? (this._pendingPageview = FV, Promise.resolve().then((() => this._flushPendingPageview()))) : FV()
              }
              this._lastLocation = FV
            } catch (GV) {
              vf.error(`Error capturing ${VV} pageview`, GV)
            }
          }
          _isUrlChanging(VV) {
            var GV, FV;
            return !(pF(VV) || !zG) && (null === (GV = Sy(String(VV))) || void 0 === GV ? void 0 : GV.href) !== (null === (FV = zG.location) || void 0 === FV ? void 0 : FV.href)
          }
          _flushPendingPageview() {
            const VV = this._pendingPageview;
            if (VV) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                VV()
              } catch (VV) {
                vf.error("Error capturing deferred pageview", VV)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const VV = () => {
              this._capturePageview("popstate")
            };
            Qf(zG, "popstate", VV), this._popstateListener = () => {
              zG && zG.removeEventListener("popstate", VV)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const VV = () => {
              this._capturePageview("hashchange")
            };
            Qf(zG, "hashchange", VV), this._hashchangeListener = () => {
              zG && zG.removeEventListener("hashchange", VV)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(VV) {
            var GV;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = VV, this._enabledServerSide = !!(null === (GV = this.instance.persistence) || void 0 === GV ? void 0 : GV.props[JV]), this.rageclicks = new hX(VV.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let VV = 5e3;
            return OF(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (VV = this._config.capture_heatmaps.flush_interval_milliseconds), VV
          }
          get isEnabled() {
            return pF(this._config.capture_heatmaps) ? pF(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              wM.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var VV;
              clearInterval(null !== (VV = this._flushInterval) && void 0 !== VV ? VV : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const GV = VV.config;
            if (!("heatmaps" in GV)) return;
            const FV = !!GV.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [JV]: FV
            }), this._enabledServerSide = FV, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const VV = this._buffer;
            return this._buffer = void 0, VV
          }
          _onDeadClick(VV) {
            oM(VV.originalEvent) && this._onClick(VV.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == QG ? void 0 : QG.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            zG && QG && (this._flushHandler = this._flush.bind(this), Qf(zG, HG, this._flushHandler), this._onClickHandler = VV => this._onClick(VV || (null == zG ? void 0 : zG.event)), Qf(QG, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = VV => this._onMouseMove(VV || (null == zG ? void 0 : zG.event)), Qf(QG, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Ty(this.instance, qy, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Qf(QG, OV, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var VV;
            zG && QG && (this._flushHandler && zG.removeEventListener(HG, this._flushHandler), this._onClickHandler && QG.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && QG.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && QG.removeEventListener(OV, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (VV = this._deadClicksCapture) || void 0 === VV || VV.stop(), this._initialized = !1)
          }
          _getProperties(VV, GV) {
            const FV = this.instance.scrollManager.scrollY(),
              kV = this.instance.scrollManager.scrollX(),
              iV = this.instance.scrollManager.scrollElement(),
              lV = function(VV, GV, FV) {
                let kV = VV;
                for (; kV && CK(kV) && !UK(kV, "body");) {
                  if (kV === FV) return !1;
                  let KV;
                  try {
                    var iV, lV, fV;
                    KV = null === (iV = null !== (lV = null === (fV = kV.ownerDocument) || void 0 === fV ? void 0 : fV.defaultView) && void 0 !== lV ? lV : zG) || void 0 === iV ? void 0 : iV.getComputedStyle(kV).position
                  } catch (VV) {
                    return !1
                  }
                  if (MF(GV, KV)) return !0;
                  kV = xK(kV)
                }
                return !1
              }(SK(VV), ["fixed", "sticky"], iV);
            return {
              x: VV.clientX + (lV ? 0 : kV),
              y: VV.clientY + (lV ? 0 : FV),
              target_fixed: lV,
              type: GV
            }
          }
          _onClick(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var FV;
            if (DK(VV.target) || !oM(VV)) return;
            const kV = this._getProperties(VV, GV);
            (null === (FV = this.rageclicks) || void 0 === FV ? void 0 : FV.isRageClick(VV.clientX, VV.clientY, (new Date).getTime())) && ly(SK(VV), this.instance.config.rageclick) && this._capture(wi(wi({}, kV), {}, {
              type: "rageclick"
            })), this._capture(kV)
          }
          _onMouseMove(VV) {
            !DK(VV.target) && oM(VV) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(VV, "mousemove"))
            }), 500))
          }
          _capture(VV) {
            if (!zG) return;
            const GV = this._config.disable_capture_url_hashes ? Xi(zG.location.href) : zG.location.href,
              FV = this._config.custom_personal_data_properties,
              kV = this._config.mask_personal_data_properties ? [...xy, ...FV || []] : [],
              iV = Hy(GV, kV, Ny);
            this._buffer = this._buffer || {}, this._buffer[iV] || (this._buffer[iV] = []), this._buffer[iV].push(VV)
          }
          _flush() {
            this._buffer && !tF(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Ty,
        webVitalsAutocapture: class {
          constructor(VV) {
            var GV;
            this._instance = VV, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", wi({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((VV, GV) => wi(wi({}, VV), {}, {
                [`$web_vitals_${GV.name}_event`]: wi({}, GV),
                [`$web_vitals_${GV.name}_value`]: GV.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = VV => {
              var GV;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, pF(null == VV ? void 0 : VV.name) || pF(null == VV ? void 0 : VV.value)) return void dM.error("Invalid metric received", VV);
              const FV = "string" == typeof VV.navigationURL ? VV.navigationURL : void 0,
                kV = this._maskedURL(FV);
              if (qF(kV)) return;
              const iV = aF(VV.navigationId) || "string" == typeof VV.navigationId ? `navigation:${VV.navigationId}` : `url:${kV}`;
              if (this._maxAllowedValue && VV.value >= this._maxAllowedValue) return void dM.error("Ignoring metric with value >= " + this._maxAllowedValue, VV);
              this._buffer.navigationKey !== iV && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), qF(this._buffer.navigationKey) && (this._buffer.navigationKey = iV, this._buffer.url = kV), this._buffer.firstMetricTimestamp = qF(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const lV = null === (GV = this._instance.sessionManager) || void 0 === GV ? void 0 : GV.checkAndGetSessionAndWindowId(!0),
                fV = wi(wi(wi({}, VV), FV ? {
                  navigationURL: kV
                } : {}), {}, {
                  $current_url: kV,
                  timestamp: Date.now()
                });
              if (delete fV.entries, OF(VV.attribution) && this.attributionMetrics.indexOf(VV.name) > -1) {
                const GV = {};
                for (const FV of jM) {
                  const kV = "url" === FV && "string" == typeof VV.attribution[FV] ? this._maskedURL(VV.attribution[FV]) : VV.attribution[FV];
                  qF(kV) || (GV[FV] = kV)
                }
                fV.attribution = GV
              } else delete fV.attribution;
              qF(lV) || (fV.$session_id = lV.sessionId, fV.$window_id = lV.windowId), this._buffer.metrics.push(fV), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let VV, GV, FV, kV, iV = !1;
              const lV = KF.__PosthogExtensions__,
                fV = null == lV ? void 0 : lV.postHogWebVitalsCallbacksByFlavor,
                KV = (null == fV ? void 0 : fV[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && qF(fV) ? null == lV ? void 0 : lV.postHogWebVitalsCallbacks : void 0);
              if (!qF(KV)) {
                const lV = KV.withoutAttribution,
                  fV = this.attributionMetrics;
                iV = !qF(lV), VV = fV.indexOf("LCP") > -1 ? KV.onLCP : (null == lV ? void 0 : lV.onLCP) || KV.onLCP, GV = fV.indexOf("CLS") > -1 ? KV.onCLS : (null == lV ? void 0 : lV.onCLS) || KV.onCLS, FV = fV.indexOf("FCP") > -1 ? KV.onFCP : (null == lV ? void 0 : lV.onFCP) || KV.onFCP, kV = fV.indexOf("INP") > -1 ? KV.onINP : (null == lV ? void 0 : lV.onINP) || KV.onINP
              }
              if (!(VV && GV && FV && kV)) return void dM.error("web vitals callbacks not loaded - not starting");
              const yV = {
                  reportSoftNavs: this.useSoftNavs
                },
                IV = iV && this.attributionMetrics.indexOf("INP") > -1 ? wi(wi({}, yV), {}, {
                  includeProcessedEventEntries: !1
                }) : yV;
              this.allowedMetrics.indexOf("LCP") > -1 && VV(this._addToBuffer.bind(this), yV), this.allowedMetrics.indexOf("CLS") > -1 && GV(this._addToBuffer.bind(this), yV), this.allowedMetrics.indexOf("FCP") > -1 && FV(this._addToBuffer.bind(this), yV), this.allowedMetrics.indexOf("INP") > -1 && kV(this._addToBuffer.bind(this), IV), this._initialized = !0
            }, this._enabledServerSide = !!(null === (GV = this._instance.persistence) || void 0 === GV ? void 0 : GV.props[ZV]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var VV, GV;
            const FV = OF(this._perfConfig) ? null === (VV = this._perfConfig) || void 0 === VV ? void 0 : VV.web_vitals_allowed_metrics : void 0;
            return pF(FV) ? (null === (GV = this._instance.persistence) || void 0 === GV ? void 0 : GV.props.$web_vitals_allowed_metrics) || MM : FV
          }
          get flushToCaptureTimeoutMs() {
            return (OF(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const VV = OF(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return mF(VV) ? VV ? MM : [] : wF(VV) ? VV : LM
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const VV = OF(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != VV && VV
          }
          get _maxAllowedValue() {
            const VV = OF(this._perfConfig) && aF(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : XM;
            return VV > 0 && 6e4 >= VV ? XM : VV
          }
          get isEnabled() {
            const VV = null == VF ? void 0 : VF.protocol;
            if ("http:" !== VV && "https:" !== VV) return dM.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const GV = OF(this._perfConfig) ? this._perfConfig.web_vitals : mF(this._perfConfig) ? this._perfConfig : void 0;
            return mF(GV) ? GV : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (dM.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const GV = VV.config;
            if (!("capturePerformance" in GV)) return;
            const FV = OF(GV.capturePerformance) && !!GV.capturePerformance.web_vitals,
              kV = OF(GV.capturePerformance) ? GV.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [ZV]: FV
            }), this._instance.persistence.register({
              [PV]: kV
            })), this._enabledServerSide = FV, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(VV) {
            var GV;
            const FV = KF.__PosthogExtensions__,
              kV = this._callbackFlavor,
              iV = null == FV ? void 0 : FV.postHogWebVitalsCallbacksByFlavor;
            (null == iV ? void 0 : iV[kV]) || "web-vitals" === kV && qF(iV) && (null == FV ? void 0 : FV.postHogWebVitalsCallbacks) ? VV() : null == FV || null === (GV = FV.loadExternalDependency) || void 0 === GV || GV.call(FV, this._instance, kV, (GV => {
              GV ? dM.error("failed to load script", GV) : VV()
            }))
          }
          _maskedURL(VV) {
            const GV = VV || (null == zG ? void 0 : zG.location.href);
            if (!GV) return void dM.error("Could not determine current URL");
            const FV = this._instance.config.disable_capture_url_hashes ? Xi(GV) : GV,
              kV = this._instance.config.custom_personal_data_properties,
              iV = this._instance.config.mask_personal_data_properties ? [...xy, ...kV || []] : [];
            return Hy(FV, iV, Ny)
          }
        }
      },
      uL = {
        exceptionObserver: class {
          constructor(VV) {
            var GV;
            this._startCapturing = () => {
              var VV;
              if (!zG || !this.isEnabled || !(null === (VV = KF.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.errorWrappingFunctions)) return;
              const GV = KF.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                FV = KF.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                kV = KF.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = GV(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = FV(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = kV(this.captureException.bind(this)))
              } catch (VV) {
                lM.error("failed to start", VV), this._stopCapturing()
              }
            }, this._instance = VV, this._remoteEnabled = !!(null === (GV = this._instance.persistence) || void 0 === GV ? void 0 : GV.props[EV]), this._rateLimiter = new NF(wi(wi({}, function() {
              let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var GV, FV, kV, iV;
              return {
                refillRate: null !== (GV = null !== (FV = VV.exceptionRateLimiterRefillRate) && void 0 !== FV ? FV : VV.__exceptionRateLimiterRefillRate) && void 0 !== GV ? GV : 1,
                bucketSize: null !== (kV = null !== (iV = VV.exceptionRateLimiterBucketSize) && void 0 !== iV ? iV : VV.__exceptionRateLimiterBucketSize) && void 0 !== kV ? kV : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: lM
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const VV = this._instance.config.capture_exceptions;
            let GV = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return OF(VV) ? GV = wi(wi({}, GV), VV) : (qF(VV) ? this._remoteEnabled : VV) && (GV = wi(wi({}, GV), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), GV
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (lM.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(VV) {
            var GV, FV, kV;
            (null === (GV = KF.__PosthogExtensions__) || void 0 === GV ? void 0 : GV.errorWrappingFunctions) ? VV(): null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (kV = FV.loadExternalDependency) || void 0 === kV || kV.call(FV, this._instance, "exception-autocapture", (GV => {
              if (GV) return lM.error("failed to load script", GV);
              VV()
            }))
          }
          _stopCapturing() {
            var VV, GV, FV;
            null === (VV = this._unwrapOnError) || void 0 === VV || VV.call(this), this._unwrapOnError = void 0, null === (GV = this._unwrapUnhandledRejection) || void 0 === GV || GV.call(this), this._unwrapUnhandledRejection = void 0, null === (FV = this._unwrapConsoleError) || void 0 === FV || FV.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const GV = VV.config;
            "autocaptureExceptions" in GV && (this._remoteEnabled = !!GV.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [EV]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(VV) {
            try {
              var GV, FV, kV;
              const iV = null !== (GV = null == VV || null === (FV = VV.$exception_list) || void 0 === FV || null === (FV = FV[0]) || void 0 === FV ? void 0 : FV.type) && void 0 !== GV ? GV : "Exception";
              if (this._rateLimiter.consumeRateLimit(iV)) return void lM.info("Skipping exception capture because of client rate limiting.", {
                exception: iV
              });
              null === (kV = this._instance.exceptions) || void 0 === kV || kV.sendExceptionEvent(VV)
            } catch (VV) {}
          }
        },
        exceptions: class {
          constructor(VV) {
            var GV, FV;
            this._suppressionRules = [], this._errorPropertiesBuilder = new ci([new zi, new Kl, new Qi, new bi, new ll, new il, new Gl, new fl], function(VV) {
              for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
              return function(GV) {
                let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const iV = [],
                  lV = GV.split("\n"),
                  fV = Math.min(lV.length, kV + 1e3),
                  KV = [];
                for (let dV = kV; fV > dV; dV++) {
                  const GV = lV[dV];
                  if (GV.length > 1024) continue;
                  const kV = vi.test(GV) ? GV.replace(vi, "$1") : GV;
                  if (!kV.match(/\S*Error: /)) {
                    for (const GV of FV) {
                      const FV = GV(kV, VV);
                      if (FV) {
                        iV.push(FV);
                        const VV = Pi(iV);
                        if (VV) {
                          for (let GV = KV.length - 1; GV >= 0; GV--) {
                            const FV = KV[GV];
                            if (VV.start >= FV.start + FV.length) break;
                            KV.pop()
                          }
                          KV.push(VV)
                        }
                        break
                      }
                    }
                    if (si(iV, KV) >= 50) break
                  }
                }
                const yV = [...KV].sort(((VV, GV) => GV.start - VV.start)),
                  IV = yV[yV.length - 1];
                if (IV) {
                  const VV = ni(iV, IV);
                  iV.splice(IV.start - VV, VV);
                  for (const GV of yV) GV.start -= VV
                }
                for (const VV of yV) Hi(iV, VV);
                return KV.some((VV => 0 === VV.start && iV.length === VV.length)) && function(VV) {
                    const GV = VV.map((VV => `${VV.function}|${VV.filename}|${VV.lineno}|${VV.colno}|${VV.module}`));
                    let FV = 0;
                    for (let kV = 1; GV.length > kV; kV++) Ni(GV, kV, FV) && (FV = kV);
                    VV.push(...VV.splice(0, FV))
                  }(iV),
                  function(VV) {
                    if (!VV.length) return [];
                    const GV = Array.from(VV);
                    return GV.reverse(), GV.slice(0, 50).map((VV => {
                      return wi(wi({}, VV), {}, {
                        filename: VV.filename || (FV = GV, FV[FV.length - 1] || {}).filename,
                        function: VV.function || "?"
                      });
                      var FV
                    }))
                  }(iV)
              }
            }("web:javascript", ui, Wi)), this._instance = VV, this._suppressionRules = null !== (GV = null === (FV = this._instance.persistence) || void 0 === FV ? void 0 : FV.get_property("$error_tracking_suppression_rules")) && void 0 !== GV ? GV : [], this._exceptionStepsConfig = Ml(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Ll(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Ml(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(VV) {
            var GV, FV, kV;
            if (!VV.ok) return;
            const iV = VV.config;
            if (!("errorTracking" in iV)) return;
            const lV = null !== (GV = null === (FV = iV.errorTracking) || void 0 === FV ? void 0 : FV.suppressionRules) && void 0 !== GV ? GV : [],
              fV = null === (kV = iV.errorTracking) || void 0 === kV ? void 0 : kV.captureExtensionExceptions;
            this._suppressionRules = lV, this._instance.persistence && this._instance.persistence.register({
              [uV]: this._suppressionRules,
              [rV]: fV
            })
          }
          get _captureExtensionExceptions() {
            var VV;
            const GV = !!this._instance.get_property(rV),
              FV = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (VV = null != FV ? FV : GV) && void 0 !== VV && VV
          }
          buildProperties(VV, GV) {
            return this._errorPropertiesBuilder.buildFromUnknown(VV, {
              syntheticException: null == GV ? void 0 : GV.syntheticException,
              mechanism: {
                handled: null == GV ? void 0 : GV.handled
              }
            })
          }
          addExceptionStep(VV, GV) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!AF(VV) || 0 === VV.trim().length) return void QM.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: FV,
                droppedKeys: kV
              } = function(VV) {
                if (!VV) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const GV = [];
                return {
                  sanitizedProperties: Object.keys(VV).reduce(((FV, kV) => dl.has(kV) ? (GV.push(kV), FV) : (FV[kV] = VV[kV], FV)), {}),
                  droppedKeys: GV
                }
              }(this._coerceExceptionStepProperties(GV));
              kV.length > 0 && QM.warn("Ignoring reserved exception step fields", {
                droppedKeys: kV
              }), this._exceptionStepsBuffer.add(wi({
                [yl]: VV,
                [Il]: (new Date).toISOString()
              }, FV))
            } catch (VV) {
              QM.error("Failed to add exception step. Ignoring breadcrumb.", VV)
            }
          }
          sendExceptionEvent(VV) {
            try {
              const GV = VV.$exception_list;
              if (this._isExceptionList(GV)) {
                if (this._matchesSuppressionRule(GV)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void QM.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(GV)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void QM.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(GV)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void QM.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(GV)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void QM.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const FV = this._exceptionStepsConfig.enabled && pF(VV.$exception_steps) ? this._addBufferedExceptionSteps(VV) : VV,
                kV = function() {
                  if ("u" > typeof process) {
                    var VV;
                    const GV = null === (VV = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === VV ? void 0 : VV.trim();
                    if (GV) return GV
                  }
                  const GV = globalThis._posthogReleaseId;
                  return "string" == typeof GV && GV.length > 0 ? GV : void 0
                }();
              kV && (FV.$release_id = kV);
              try {
                const VV = this._instance.capture("$exception", FV, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return VV && this._exceptionStepsBuffer.clear(), VV
              } catch (VV) {
                return hM(VV) || QM.error("Failed to capture exception event. Dropping this exception.", VV), void this._exceptionStepsBuffer.clear()
              }
            } catch (VV) {
              return void(hM(VV) || QM.error("Failed to process exception event. Ignoring this exception.", VV))
            }
          }
          _addBufferedExceptionSteps(VV) {
            try {
              const GV = this._exceptionStepsBuffer.getAttachable();
              return 0 === GV.length ? VV : wi(wi({}, VV), {}, {
                $exception_steps: GV
              })
            } catch (iV) {
              return QM.error("Failed to read buffered exception steps. Capturing exception without steps.", iV), VV
            }
          }
          _addDroppedExceptionStep(VV) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [yl]: VV,
              [Il]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(VV) {
            return OF(VV) ? wi({}, VV) : {}
          }
          _getExceptionStepsConfig() {
            var VV, GV;
            return null !== (VV = null === (GV = this._instance.config.error_tracking) || void 0 === GV ? void 0 : GV.exception_steps) && void 0 !== VV ? VV : {}
          }
          _matchesSuppressionRule(VV) {
            if (0 === VV.length) return !1;
            try {
              const GV = VV.reduce(((VV, GV) => {
                let {
                  type: FV,
                  value: kV
                } = GV;
                return AF(FV) && FV.length > 0 && VV.$exception_types.push(FV), AF(kV) && kV.length > 0 && VV.$exception_values.push(kV), VV
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((VV => {
                const FV = VV.values.map((VV => {
                  const FV = yX[VV.operator],
                    kV = GV[VV.key];
                  if (!FV || !kV) return !1;
                  const iV = wF(VV.value) ? VV.value : [VV.value];
                  return iV.length > 0 && FV(iV, kV)
                }));
                return "OR" === VV.type ? FV.some(Boolean) : FV.every(Boolean)
              }))
            } catch (VV) {
              return QM.warn("Failed to evaluate suppression rules. Capturing the exception.", VV), !1
            }
          }
          _isExtensionException(VV) {
            const GV = VV.flatMap((VV => {
                var GV, FV;
                return null !== (GV = null === (FV = VV.stacktrace) || void 0 === FV ? void 0 : FV.frames) && void 0 !== GV ? GV : []
              })),
              FV = GV.filter((VV => {
                let {
                  filename: GV
                } = VV;
                return !!GV && FL.some((VV => GV.startsWith(VV)))
              }));
            return 0 !== FV.length && (!FV.every((VV => {
              let {
                filename: GV
              } = VV;
              return !!GV && GV.startsWith(VL)
            })) || VV.some((VV => {
              let {
                type: GV,
                value: FV
              } = VV;
              return "NoResponse" === GV || AF(FV) && GL.some((VV => {
                let {
                  value: GV,
                  exact: kV
                } = VV;
                return kV ? FV === GV : FV.includes(GV)
              }))
            })) && !GV.some((VV => {
              let {
                in_app: GV,
                filename: FV
              } = VV;
              return GV && !(null == FV ? void 0 : FV.startsWith(VL))
            })))
          }
          _isInjectedBrowserScriptException(VV) {
            return VV.some((VV => {
              let {
                value: GV
              } = VV;
              return AF(GV) && kL.some((VV => GV.includes(VV)))
            }))
          }
          _isPostHogException(VV) {
            if (VV.length > 0) {
              var GV, FV, kV, iV;
              const lV = null !== (GV = null === (FV = VV[0].stacktrace) || void 0 === FV ? void 0 : FV.frames) && void 0 !== GV ? GV : [],
                fV = lV[lV.length - 1];
              return null !== (kV = null == fV || null === (iV = fV.filename) || void 0 === iV ? void 0 : iV.includes("posthog.com/static")) && void 0 !== kV && kV
            }
            return !1
          }
          _isExceptionList(VV) {
            return !pF(VV) && wF(VV)
          }
        }
      },
      rL = wi({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(VV) {
            this._productTourManager = null, this._cachedTours = null, this._instance = VV
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const GV = VV.config;
            if ("productTours" in GV) {
              var FV, kV;
              if (this._persistence && this._persistence.register({
                  [vV]: !!GV.productTours
                }), !tM(this._instance)) return !this._productTourManager && pF(null === (FV = this._persistence) || void 0 === FV ? void 0 : FV.props.ph_product_tours) || OM.info("product tours disabled; stopping and clearing cached tours"), null === (kV = this._productTourManager) || void 0 === kV || kV.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && tM(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(VV) {
            var GV, FV, kV;
            (null === (GV = KF.__PosthogExtensions__) || void 0 === GV ? void 0 : GV.generateProductTours) ? VV(): null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (kV = FV.loadExternalDependency) || void 0 === kV || kV.call(FV, this._instance, "product-tours", (GV => {
              GV ? OM.error("Could not load product tours script", GV) : VV()
            }))
          }
          _startProductTours() {
            var VV;
            !this._productTourManager && (null === (VV = KF.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.generateProductTours) && (this._productTourManager = KF.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (wF(this._cachedTours) && !GV) return void VV(this._cachedTours, {
              isLoaded: !0
            });
            const FV = this._persistence;
            if (FV) {
              const kV = FV.props[XG];
              if (wF(kV) && !GV) return this._cachedTours = kV, void VV(kV, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: GV => {
                if (!tM(this._instance)) return void VV([], {
                  isLoaded: !0
                });
                const kV = GV.statusCode;
                if (200 !== kV || !GV.json) {
                  const FV = `Product Tours API could not be loaded, status: ${kV}`;
                  return 0 === kV ? GV.error || OM.warn(FV) : OM.error(FV), void VV([], {
                    isLoaded: !1,
                    error: FV
                  })
                }
                const iV = wF(GV.json.product_tours) ? GV.json.product_tours : [];
                this._cachedTours = iV, FV && FV.register({
                  [XG]: iV
                }), VV(iV, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(VV) {
            pF(this._productTourManager) ? VV([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(VV)
          }
          showProductTour(VV) {
            var GV;
            null === (GV = this._productTourManager) || void 0 === GV || GV.showTourById(VV)
          }
          previewTour(VV) {
            this._productTourManager ? this._productTourManager.previewTour(VV) : this._loadScript((() => {
              var GV;
              this._startProductTours(), null === (GV = this._productTourManager) || void 0 === GV || GV.previewTour(VV)
            }))
          }
          dismissProductTour() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.nextStep()
          }
          previousStep() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.previousStep()
          }
          clearCache() {
            var VV;
            this._cachedTours = null, null === (VV = this._persistence) || void 0 === VV || VV.unregister("ph_product_tours")
          }
          resetTour(VV) {
            var GV;
            null === (GV = this._productTourManager) || void 0 === GV || GV.resetTour(VV)
          }
          resetAllTours() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.resetAllTours()
          }
          cancelPendingTour(VV) {
            var GV;
            null === (GV = this._productTourManager) || void 0 === GV || GV.cancelPendingTour(VV)
          }
        }
      }, UL),
      ZL = {
        siteApps: class {
          constructor(VV) {
            this._instance = VV, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(VV, GV) {
            if (!GV) return;
            const FV = this.globalsForEvent(GV);
            this._bufferedInvocations.push(FV), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var VV;
            return null === (VV = KF._POSTHOG_REMOTE_CONFIG) || void 0 === VV || null === (VV = VV[this._instance.config.token]) || void 0 === VV ? void 0 : VV.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const VV = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                VV(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(VV) {
            var GV, FV, kV, iV, lV, fV, KV;
            if (!VV) throw new Error("Event payload is required");
            const yV = {},
              IV = this._instance.get_property("$groups") || [],
              dV = this._instance.get_property("$stored_group_properties") || {};
            for (const [LV, jV] of Object.entries(dV)) yV[LV] = {
              id: IV[LV],
              type: LV,
              properties: jV
            };
            const {
              $set_once: XV,
              $set: MV
            } = VV;
            return {
              event: wi(wi({}, al(VV, qM)), {}, {
                properties: wi(wi(wi({}, VV.properties), MV ? {
                  $set: wi(wi({}, null !== (GV = null === (FV = VV.properties) || void 0 === FV ? void 0 : FV.$set) && void 0 !== GV ? GV : {}), MV)
                } : {}), XV ? {
                  $set_once: wi(wi({}, null !== (kV = null === (iV = VV.properties) || void 0 === iV ? void 0 : iV.$set_once) && void 0 !== kV ? kV : {}), XV)
                } : {}),
                elements_chain: null !== (lV = null === (fV = VV.properties) || void 0 === fV ? void 0 : fV.$elements_chain) && void 0 !== lV ? lV : "",
                distinct_id: null === (KV = VV.properties) || void 0 === KV ? void 0 : KV.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: yV
            }
          }
          _prepareElementForSiteApp(VV) {
            var GV;
            const FV = null === (GV = VV.tagName) || void 0 === GV ? void 0 : GV.toLowerCase();
            return "style" === FV && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(VV) || (AM.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === FV && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(VV) || (AM.error("prepare_external_dependency_script returned null"), null) : VV
          }
          _patchSiteAppElementInsertionMethods() {
            var VV, GV, FV, kV, iV, lV, fV, KV;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const yV = null == QG ? void 0 : QG.defaultView,
              IV = null == yV || null === (VV = yV.Node) || void 0 === VV ? void 0 : VV.prototype;
            if (!yV || !IV) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const dV = [],
              XV = this,
              MV = new WeakSet,
              LV = (VV, GV, FV) => {
                if (!(null == VV ? void 0 : VV[GV])) return;
                const kV = VV[GV];
                VV[GV] = FV(kV), dV.push((() => {
                  VV[GV] = kV
                }))
              },
              jV = VV => {
                if (MV.has(VV)) return VV;
                const GV = XV._prepareElementForSiteApp(VV);
                return GV && MV.add(GV), GV
              },
              RV = VV => VV.map((VV => "string" == typeof VV ? VV : jV(VV))).filter((VV => !cF(VV)));
            return LV(IV, "appendChild", (VV => function(GV) {
              const FV = jV(GV);
              return FV ? VV.call(this, FV) : GV
            })), LV(IV, "insertBefore", (VV => function(GV, FV) {
              const kV = jV(GV);
              return kV ? VV.call(this, kV, FV) : GV
            })), LV(IV, "replaceChild", (VV => function(GV, FV) {
              const kV = jV(GV);
              return kV ? VV.call(this, kV, FV) : FV
            })), [null === (GV = yV.Element) || void 0 === GV ? void 0 : GV.prototype, null === (FV = yV.Document) || void 0 === FV ? void 0 : FV.prototype, null === (kV = yV.DocumentFragment) || void 0 === kV ? void 0 : kV.prototype].forEach((VV => {
              LV(VV, "append", (VV => function() {
                for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
                return VV.apply(this, RV(FV))
              })), LV(VV, "prepend", (VV => function() {
                for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
                return VV.apply(this, RV(FV))
              }))
            })), [null === (iV = yV.Element) || void 0 === iV ? void 0 : iV.prototype, null === (lV = yV.CharacterData) || void 0 === lV ? void 0 : lV.prototype, null === (fV = yV.DocumentType) || void 0 === fV ? void 0 : fV.prototype].forEach((VV => {
              LV(VV, "before", (VV => function() {
                for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
                return VV.apply(this, RV(FV))
              })), LV(VV, "after", (VV => function() {
                for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
                return VV.apply(this, RV(FV))
              })), LV(VV, "replaceWith", (VV => function() {
                for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
                const iV = RV(FV);
                return FV.length && !iV.length ? void 0 : VV.apply(this, iV)
              }))
            })), LV(null === (KV = yV.Element) || void 0 === KV ? void 0 : KV.prototype, "insertAdjacentElement", (VV => function(GV, FV) {
              const kV = jV(FV);
              return kV ? VV.call(this, GV, kV) : null
            })), this._restoreSiteAppElementPatches = () => {
              dV.forEach((VV => VV())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let VV = !1;
            return () => {
              var GV;
              VV || (VV = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (GV = this._restoreSiteAppElementPatches) || void 0 === GV || GV.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(VV) {
            let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const FV = this._patchSiteAppElementInsertionMethods();
            try {
              const kV = VV(FV);
              return GV && FV(), kV
            } catch (VV) {
              throw FV(), VV
            }
          }
          setupSiteApp(VV) {
            const GV = this.apps[VV.id],
              FV = () => {
                var FV;
                !GV.errored && this._bufferedInvocations.length && (AM.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${VV.id}`), this._bufferedInvocations.forEach((VV => this._runWithPreparedSiteAppElements((() => {
                  var FV;
                  return null === (FV = GV.processEvent) || void 0 === FV ? void 0 : FV.call(GV, VV)
                })))), GV.processedBuffer = !0), Object.values(this.apps).every((VV => VV.processedBuffer || VV.errored)) && (null === (FV = this._stopBuffering) || void 0 === FV || FV.call(this))
              };
            let kV = !1;
            const iV = iV => {
              GV.errored = !iV, GV.loaded = !0, AM.info(`Site app with id ${VV.id} ${iV?"loaded":"errored"}`), kV && FV()
            };
            try {
              const {
                processEvent: FV
              } = this._runWithPreparedSiteAppElements((GV => VV.init({
                posthog: this._instance,
                callback(VV) {
                  GV(), iV(VV)
                }
              })), !1);
              FV && (GV.processEvent = FV), kV = !0
            } catch (GV) {
              AM.error(TM + VV.id, GV), iV(!1)
            }
            if (kV && GV.loaded) try {
              FV()
            } catch (FV) {
              AM.error(`Error while processing buffered events PostHog app with config id ${VV.id}`, FV), GV.errored = !0
            }
          }
          _setupSiteApps() {
            const VV = this.siteAppLoaders || [];
            for (const GV of VV) this.apps[GV.id] = {
              id: GV.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const GV of VV) this.setupSiteApp(GV)
          }
          _onCapturedEvent(VV) {
            if (0 === Object.keys(this.apps).length) return;
            const GV = this.globalsForEvent(VV);
            for (const FV of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var VV;
                return null === (VV = FV.processEvent) || void 0 === VV ? void 0 : VV.call(FV, GV)
              }))
            } catch (GV) {
              AM.error(`Error while processing event ${VV.event} for site app ${FV.id}`, GV)
            }
          }
          onRemoteConfig(VV) {
            var GV, FV, kV;
            if (null === (GV = this.siteAppLoaders) || void 0 === GV ? void 0 : GV.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (VV => this._onCapturedEvent(VV)))) : void AM.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (FV = this._stopBuffering) || void 0 === FV || FV.call(this), !VV.ok) return;
            const iV = VV.config;
            if (null === (kV = iV.siteApps) || void 0 === kV ? void 0 : kV.length)
              if (this.isEnabled)
                for (const {
                    id: KV,
                    url: yV
                  }
                  of iV.siteApps) {
                  var lV, fV;
                  KF[`__$$ph_site_app_${KV}`] = this._instance, null === (lV = KF.__PosthogExtensions__) || void 0 === lV || null === (fV = lV.loadSiteApp) || void 0 === fV || fV.call(lV, this._instance, yV, (VV => {
                    if (VV) return AM.error(TM + KV, VV)
                  }))
                } else AM.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      WL = {
        tracingHeaders: class {
          constructor(VV) {
            this._instance = VV, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const VV = this._syncHostnamesForPatch();
              var GV, FV;
              VV ? (qF(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (GV = KF.__PosthogExtensions__) || void 0 === GV || null === (GV = GV.tracingHeadersPatchFns) || void 0 === GV ? void 0 : GV._patchXHR(VV, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), qF(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (FV = FV.tracingHeadersPatchFns) || void 0 === FV ? void 0 : FV._patchFetch(VV, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(VV) {
            var GV, FV, kV;
            (null === (GV = KF.__PosthogExtensions__) || void 0 === GV ? void 0 : GV.tracingHeadersPatchFns) ? VV(): null === (FV = KF.__PosthogExtensions__) || void 0 === FV || null === (kV = FV.loadExternalDependency) || void 0 === kV || kV.call(FV, this._instance, "tracing-headers", (GV => {
              if (GV) return IM.error("failed to load script", GV);
              VV()
            }))
          }
          _getConfiguredHostnames() {
            var VV, GV;
            return null !== (VV = null !== (GV = this._instance.config.tracing_headers) && void 0 !== GV ? GV : this._instance.config.addTracingHeaders) && void 0 !== VV ? VV : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const VV = this._getConfiguredHostnames();
            return wF(VV) ? (wF(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...VV) : this._hostnamesForPatch = [...VV], VV.length > 0 ? this._hostnamesForPatch : void 0) : (wF(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = VV || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var VV, GV;
            null === (VV = this._restoreXHRPatch) || void 0 === VV || VV.call(this), null === (GV = this._restoreFetchPatch) || void 0 === GV || GV.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      vL = wi({
        surveys: class extends BM {
          constructor(VV) {
            var GV;
            super(new EM(VV), (GV = VV, {
              get projectToken() {
                return GV.config.token
              },
              kv: new JM(GV)
            })), this._instance = VV
          }
          _sendSurveysRequest(VV, GV) {
            const FV = GV.query ? Bd(VV, GV.query) : VV;
            return new Promise((VV => {
              var kV;
              this._instance._send_request({
                method: GV.method,
                url: this._instance.requestRouter.endpointFor(null !== (kV = GV.target) && void 0 !== kV ? kV : "api", FV),
                data: GV.body,
                headers: GV.headers,
                timeout: GV.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: GV.transport,
                compression: GV.compression,
                timestampMode: GV.sentAt,
                callback: VV
              })
            }))
          }
        }
      }, UL),
      SL = {
        toolbar: class {
          constructor(VV) {
            this.instance = VV
          }
          _setToolbarState(VV) {
            KF.ph_toolbar_state = VV
          }
          _getToolbarState() {
            var VV;
            return null !== (VV = KF.ph_toolbar_state) && void 0 !== VV ? VV : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var kV, iV;
            if (VK(this.instance.config)) return !1;
            if (!zG || !QG) return !1;
            VV = null !== (kV = VV) && void 0 !== kV ? kV : zG.location, FV = null !== (iV = FV) && void 0 !== iV ? iV : zG.history;
            try {
              if (!GV) {
                try {
                  zG.localStorage.setItem("test", "test"), zG.localStorage.removeItem("test")
                } catch (VV) {
                  return !1
                }
                GV = null == zG ? void 0 : zG.localStorage
              }
              const kV = uM || ny(VV.hash, "__posthog") || ny(VV.hash, "state");
              let iV;
              const lV = kV ? Mi((() => JSON.parse(atob(decodeURIComponent(kV))))) || Mi((() => JSON.parse(decodeURIComponent(kV)))) : null;
              return lV && "ph_authorize" === lV.action ? (iV = lV, iV.source = "url", iV && Object.keys(iV).length > 0 && (lV.desiredHash ? VV.hash = lV.desiredHash : FV ? FV.replaceState(FV.state, "", VV.pathname + VV.search) : VV.hash = "")) : (iV = JSON.parse(GV.getItem(rM) || "{}"), iV.source = "localstorage", delete iV.userIntent), !(!iV.token || this.instance.config.token !== iV.token || (this.loadToolbar(iV), 0))
            } catch (VV) {
              return !1
            }
          }
          _callLoadToolbar(VV) {
            const GV = KF.ph_load_toolbar || KF.ph_load_editor;
            !pF(GV) && oF(GV) ? GV(VV, this.instance) : ZM.warn("No toolbar load function found")
          }
          loadToolbar(VV) {
            const GV = !!(null == QG ? void 0 : QG.getElementById("__POSTHOG_TOOLBAR__"));
            if (!zG || GV) return !1;
            const FV = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              kV = wi(wi({
                token: this.instance.config.token
              }, VV), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, FV ? {
                instrument: !1
              } : {});
            if (zG.localStorage.setItem(rM, JSON.stringify(wi(wi({}, kV), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(kV);
            else if (0 === this._getToolbarState()) {
              var iV, lV;
              this._setToolbarState(1), null === (iV = KF.__PosthogExtensions__) || void 0 === iV || null === (lV = iV.loadExternalDependency) || void 0 === lV || lV.call(iV, this.instance, "toolbar", (VV => {
                if (VV) return ZM.error("[Toolbar] Failed to load", VV), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(kV)
              })), Qf(zG, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(kV)
              }))
            }
            return !0
          }
          _loadEditor(VV) {
            return this.loadToolbar(VV)
          }
          maybeLoadEditor() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(VV, GV, FV)
          }
        }
      },
      PL = wi({
        experiments: class VV {
          get _config() {
            return this._instance.config
          }
          constructor(GV) {
            var FV = this;
            this._instance = GV, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              FV.getWebExperiments((GV => {
                VV._logInfo("retrieved web experiments from the server"), FV._flagToExperiments = new Map, GV.forEach((GV => {
                  if (GV.feature_flag_key) {
                    var kV;
                    FV._flagToExperiments && (VV._logInfo("setting flag key ", GV.feature_flag_key, " to web experiment ", GV), null === (kV = FV._flagToExperiments) || void 0 === kV || kV.set(GV.feature_flag_key, GV));
                    const iV = FV._instance.getFeatureFlag(GV.feature_flag_key);
                    AF(iV) && GV.variants[iV] && FV._applyTransforms(GV.name, iV, GV.variants[iV].transforms)
                  } else if (GV.variants)
                    for (const iV in GV.variants) {
                      const kV = GV.variants[iV];
                      VV._matchesTestVariant(kV, FV._instance) && FV._applyTransforms(GV.name, iV, kV.transforms)
                    }
                }))
              }), GV)
            }, this._instance.onFeatureFlags((VV => {
              this.onFeatureFlags(VV)
            }))
          }
          initialize() {}
          onFeatureFlags(GV) {
            if (this._is_bot()) VV._logInfo(iL);
            else if (!this._config.disable_web_experiments) {
              if (pF(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              VV._logInfo("applying feature flags", GV), GV.forEach((VV => {
                var GV;
                if (this._flagToExperiments && (null === (GV = this._flagToExperiments) || void 0 === GV ? void 0 : GV.has(VV))) {
                  var FV;
                  const GV = this._instance.getFeatureFlag(VV),
                    kV = null === (FV = this._flagToExperiments) || void 0 === FV ? void 0 : FV.get(VV);
                  GV && (null == kV ? void 0 : kV.variants[GV]) && this._applyTransforms(kV.name, GV, kV.variants[GV].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const GV = VV.getWindowLocation();
            if (null == GV ? void 0 : GV.search) {
              const FV = Py(null == GV ? void 0 : GV.search, "__experiment_id"),
                kV = Py(null == GV ? void 0 : GV.search, "__experiment_variant");
              FV && kV && (VV._logInfo(`previewing web experiments ${FV} && ${kV}`), this.getWebExperiments((VV => {
                this._showPreviewWebExperiment(parseInt(FV), kV, VV)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(VV, GV, FV) {
            if (this._config.disable_web_experiments && !FV) return VV([]);
            const kV = this._instance.get_property("$web_experiments");
            if (kV && !GV) return VV(kV);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: GV => VV(200 === GV.statusCode && GV.json && GV.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(GV, FV, kV) {
            const iV = kV.filter((VV => VV.id === GV));
            iV && iV.length > 0 && (VV._logInfo(`Previewing web experiment [${iV[0].name}] with variant [${FV}]`), this._applyTransforms(iV[0].name, FV, iV[0].variants[FV].transforms))
          }
          static _matchesTestVariant(GV, FV) {
            return !pF(GV.conditions) && VV._matchUrlConditions(GV, FV) && VV._matchUTMConditions(GV)
          }
          static _matchUrlConditions(GV, FV) {
            var kV;
            if (pF(GV.conditions) || pF(null === (kV = GV.conditions) || void 0 === kV ? void 0 : kV.url)) return !0;
            const iV = VV.getWindowLocation();
            if (iV) {
              var lV, fV, KV;
              const VV = mK(FV, iV.href);
              return !(null === (lV = GV.conditions) || void 0 === lV ? void 0 : lV.url) || lL[null !== (fV = null === (KV = GV.conditions) || void 0 === KV ? void 0 : KV.urlMatchType) && void 0 !== fV ? fV : "icontains"](GV.conditions.url, VV)
            }
            return !1
          }
          static getWindowLocation() {
            return null == zG ? void 0 : zG.location
          }
          static _matchUTMConditions(VV) {
            var GV;
            if (pF(VV.conditions) || pF(null === (GV = VV.conditions) || void 0 === GV ? void 0 : GV.utm)) return !0;
            const FV = by();
            if (FV.utm_source) {
              var kV, iV, lV, fV, KV, yV, IV, dV;
              const GV = !(null === (kV = VV.conditions) || void 0 === kV || null === (kV = kV.utm) || void 0 === kV ? void 0 : kV.utm_campaign) || (null === (iV = VV.conditions) || void 0 === iV || null === (iV = iV.utm) || void 0 === iV ? void 0 : iV.utm_campaign) == FV.utm_campaign,
                XV = !(null === (lV = VV.conditions) || void 0 === lV || null === (lV = lV.utm) || void 0 === lV ? void 0 : lV.utm_source) || (null === (fV = VV.conditions) || void 0 === fV || null === (fV = fV.utm) || void 0 === fV ? void 0 : fV.utm_source) == FV.utm_source,
                MV = !(null === (KV = VV.conditions) || void 0 === KV || null === (KV = KV.utm) || void 0 === KV ? void 0 : KV.utm_medium) || (null === (yV = VV.conditions) || void 0 === yV || null === (yV = yV.utm) || void 0 === yV ? void 0 : yV.utm_medium) == FV.utm_medium,
                LV = !(null === (IV = VV.conditions) || void 0 === IV || null === (IV = IV.utm) || void 0 === IV ? void 0 : IV.utm_term) || (null === (dV = VV.conditions) || void 0 === dV || null === (dV = dV.utm) || void 0 === dV ? void 0 : dV.utm_term) == FV.utm_term;
              return GV && MV && LV && XV
            }
            return !1
          }
          static _logInfo(VV) {
            for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
            vf.info(`[WebExperiments] ${VV}`, FV)
          }
          _applyTransforms(GV, FV, kV) {
            this._is_bot() ? VV._logInfo(iL) : "control" !== FV ? kV.forEach((kV => {
              if (kV.selector) {
                var iV;
                VV._logInfo(`applying transform of variant ${FV} for experiment ${GV} `, kV);
                const lV = null === (iV = document) || void 0 === iV ? void 0 : iV.querySelectorAll(kV.selector);
                null == lV || lV.forEach((VV => {
                  const GV = VV;
                  kV.html && (GV.innerHTML = kV.html), kV.css && GV.setAttribute("style", kV.css)
                }))
              }
            })) : VV._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return hG && this._instance ? FX(hG, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, UL),
      HL = {
        conversations: class {
          constructor(VV) {
            this._instance = VV, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(VV) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = VV.ok, !VV.ok) return;
            const GV = VV.config.conversations;
            pF(GV) || (mF(GV) ? this._isConversationsEnabled = GV : (this._isConversationsEnabled = GV.enabled, this._remoteConfig = GV), this.loadIfEnabled())
          }
          reset() {
            var VV;
            null === (VV = this._conversationsManager) || void 0 === VV || VV.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (VK(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const VV = null == KF ? void 0 : KF.__PosthogExtensions__;
            if (VV && !qF(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const GV = VV.initConversations;
                  if (GV) return this._completeInitialization(GV), void(this._isInitializing = !1);
                  const FV = VV.loadExternalDependency;
                  if (!FV) return void this._handleLoadError(WG);
                  FV(this._instance, "conversations", (GV => {
                    GV || !VV.initConversations ? this._handleLoadError("Could not load conversations script", GV) : this._completeInitialization(VV.initConversations), this._isInitializing = !1
                  }))
                } catch (VV) {
                  this._handleLoadError("Error initializing conversations", VV), this._isInitializing = !1
                }
              } else fL.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(VV) {
            if (this._remoteConfig) try {
              this._conversationsManager = VV(this._remoteConfig, this._instance), this._loadFailed = !1, fL.info("Conversations loaded successfully")
            } catch (VV) {
              this._handleLoadError("Error completing conversations initialization", VV)
            } else fL.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(VV, GV) {
            fL.error(VV, GV), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : fL.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !cF(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : VK(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : qF(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? pF(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == KF ? void 0 : KF.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var VV, GV;
            return null !== (VV = null === (GV = this._conversationsManager) || void 0 === GV ? void 0 : GV.isVisible()) && void 0 !== VV && VV
          }
          sendMessage(VV, GV, FV) {
            var kV = this;
            return PF((function*() {
              return kV._conversationsManager ? kV._conversationsManager.sendMessage(VV, GV, FV) : (fL.warn(KL), null)
            }))()
          }
          getMessages(VV, GV) {
            var FV = this;
            return PF((function*() {
              return FV._conversationsManager ? FV._conversationsManager.getMessages(VV, GV) : (fL.warn(KL), null)
            }))()
          }
          markAsRead(VV) {
            var GV = this;
            return PF((function*() {
              return GV._conversationsManager ? GV._conversationsManager.markAsRead(VV) : (fL.warn(KL), null)
            }))()
          }
          getTickets(VV) {
            var GV = this;
            return PF((function*() {
              return GV._conversationsManager ? GV._conversationsManager.getTickets(VV) : (fL.warn(KL), null)
            }))()
          }
          requestRestoreLink(VV) {
            var GV = this;
            return PF((function*() {
              return GV._conversationsManager ? GV._conversationsManager.requestRestoreLink(VV) : (fL.warn(KL), null)
            }))()
          }
          restoreFromToken(VV) {
            var GV = this;
            return PF((function*() {
              return GV._conversationsManager ? GV._conversationsManager.restoreFromToken(VV) : (fL.warn(KL), null)
            }))()
          }
          restoreFromUrlToken() {
            var VV = this;
            return PF((function*() {
              return VV._conversationsManager ? VV._conversationsManager.restoreFromUrlToken() : (fL.warn(KL), null)
            }))()
          }
          getCurrentTicketId() {
            var VV, GV;
            return null !== (VV = null === (GV = this._conversationsManager) || void 0 === GV ? void 0 : GV.getCurrentTicketId()) && void 0 !== VV ? VV : null
          }
          getWidgetSessionId() {
            var VV, GV;
            return null !== (VV = null === (GV = this._conversationsManager) || void 0 === GV ? void 0 : GV.getWidgetSessionId()) && void 0 !== VV ? VV : null
          }
          _onIdentityChanged() {
            var VV;
            null === (VV = this._conversationsManager) || void 0 === VV || VV.setIdentity()
          }
          _onIdentityCleared() {
            var VV;
            null === (VV = this._conversationsManager) || void 0 === VV || VV.clearIdentity()
          }
        }
      },
      nL = {
        logs: class extends RL {
          constructor(VV) {
            super({
              get() {
                var GV;
                return null == VV || null === (GV = VV.config) || void 0 === GV ? void 0 : GV.logs
              },
              captureHintKey: SV,
              get remoteConfigWillArrive() {
                var GV, FV;
                return !(null === (GV = VV._shouldDisableFlags) || void 0 === GV ? void 0 : GV.call(VV)) || !!(null === (FV = KF._POSTHOG_REMOTE_CONFIG) || void 0 === FV || null === (FV = FV[VV.config.token]) || void 0 === FV ? void 0 : FV.config)
              }
            }, (() => function(VV) {
              var GV;
              const FV = {};
              if (FV.distinctId = VV.get_distinct_id(), VV.sessionManager) {
                const {
                  sessionId: GV,
                  windowId: kV,
                  sessionStartTimestamp: iV,
                  lastActivityTimestamp: lV
                } = VV.sessionManager.checkAndGetSessionAndWindowId(!0);
                FV.sessionId = GV, FV.windowId = kV, pF(iV) || (FV.sessionStartTimestamp = iV), pF(lV) || (FV.lastActivityTimestamp = lV)
              }
              if ((null == KF || null === (GV = KF.location) || void 0 === GV ? void 0 : GV.href) && (FV.currentUrl = VV.config.disable_capture_url_hashes ? Xi(KF.location.href) : KF.location.href), VV.featureFlags) {
                const GV = VV.featureFlags.getFlags();
                GV && GV.length > 0 && (FV.activeFeatureFlags = GV)
              }
              return FV
            }(VV))), this._instance = VV, this.name = TX, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const VV = Sf("[logs]"),
              GV = null == KF ? void 0 : KF.__PosthogExtensions__;
            if (!GV) return void VV.error("PostHog Extensions not found.");
            const FV = GV.loadExternalDependency;
            if (FV) return VV => {
              FV(this._instance, "logs", (FV => {
                const kV = GV.logs;
                VV(FV, (null == kV ? void 0 : kV.initializeLogs) ? {
                  initialize: VV => kV.initializeLogs(VV),
                  replay(VV, GV) {
                    var FV;
                    return null === (FV = kV.replayConsoleBuffer) || void 0 === FV ? void 0 : FV.call(kV, VV, GV)
                  }
                } : void 0)
              }))
            };
            VV.error(WG)
          }
        }
      },
      xL = {
        metrics: class {
          constructor(VV) {
            this._instance = VV, this._logger = Sf("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var VV;
            if (this._disposed) return;
            const GV = !!(null === (VV = this._instance.config.metrics) || void 0 === VV ? void 0 : VV.network);
            GV && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (VV => {
              let GV = !0;
              const FV = () => GV ? (VV => {
                  var GV;
                  const FV = null === (GV = VV.config.metrics) || void 0 === GV ? void 0 : GV.network;
                  return !0 === FV ? {} : FV || void 0
                })(VV) : void 0,
                kV = qL(VV, FV),
                iV = AL(VV, FV);
              return () => {
                GV = !1, kV(), iV()
              }
            })(this._instance) : !GV && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var VV;
            const GV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.config) || void 0 === VV ? void 0 : VV.metrics;
            var FV;
            return this._core && this._resolvedFrom === GV || (null === (FV = this._core) || void 0 === FV || FV.reset(), this._resolvedFrom = GV, this._core = new Zf(this._createHost(), function(VV) {
              var GV, FV, kV, iV, lV;
              const fV = null == VV ? void 0 : VV.resourceAttributes;
              return {
                serviceName: null !== (GV = null == fV ? void 0 : fV["service.name"]) && void 0 !== GV ? GV : null == VV ? void 0 : VV.serviceName,
                serviceVersion: null !== (FV = null == fV ? void 0 : fV["service.version"]) && void 0 !== FV ? FV : null == VV ? void 0 : VV.serviceVersion,
                environment: null !== (kV = null == fV ? void 0 : fV["deployment.environment"]) && void 0 !== kV ? kV : null == VV ? void 0 : VV.environment,
                resourceAttributes: fV,
                beforeSend: null == VV ? void 0 : VV.beforeSend,
                flushIntervalMs: null !== (iV = null == VV ? void 0 : VV.flushIntervalMs) && void 0 !== iV ? iV : 1e4,
                maxSeriesPerFlush: null !== (lV = null == VV ? void 0 : VV.maxSeriesPerFlush) && void 0 !== lV ? lV : 1e3
              }
            }(GV), this._logger)), this._core
          }
          count(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              FV = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(VV, GV, FV)
          }
          gauge(VV, GV, FV) {
            this._getCore().gauge(VV, GV, FV)
          }
          histogram(VV, GV, FV) {
            this._getCore().histogram(VV, GV, FV)
          }
          flush(VV) {
            if (!this._core) return Promise.resolve();
            if (VV) {
              const GV = this._core.drainWindow();
              return GV && this._sendMetricsBatch(GV, VV), Promise.resolve()
            }
            return this._core.flush().catch((VV => this._logger.error("PostHog metrics flush failed:", VV)))
          }
          reset() {
            var VV;
            null === (VV = this._core) || void 0 === VV || VV.reset()
          }
          dispose() {
            var VV, GV;
            this._disposed = !0, null === (VV = this._stopNetworkMetrics) || void 0 === VV || VV.call(this), this._stopNetworkMetrics = void 0, null === (GV = this._core) || void 0 === GV || GV.reset()
          }
          _createHost() {
            const VV = this._instance,
              GV = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !VV.is_capturing()
              },
              _sendMetricsBatch: VV => GV._sendMetricsBatch(VV),
              getLibraryId: () => lV.LIB_NAME,
              getLibraryVersion: () => lV.LIB_VERSION
            }
          }
          _sendMetricsBatch(VV, GV) {
            return new Promise((FV => {
              let kV = !1;
              const iV = VV => {
                  kV || (kV = !0, clearTimeout(lV), FV(VV))
                },
                lV = setTimeout((() => iV({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(wi(wi({
                method: "POST",
                url: this._metricsUrl(),
                data: VV,
                compression: "best-available",
                batchKey: "metrics"
              }, GV && {
                transport: GV
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(VV) {
                  const GV = VV.statusCode;
                  if (GV >= 200 && 300 > GV) iV({
                    kind: "ok"
                  });
                  else if (413 === GV) iV({
                    kind: "too-large"
                  });
                  else if (0 !== GV && 408 !== GV && 429 !== GV && 500 > GV) iV({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${GV}`)
                  });
                  else {
                    var FV;
                    iV({
                      kind: "retry-later",
                      error: null !== (FV = VV.error) && void 0 !== FV ? FV : new Error(`metrics request failed with status ${GV}`)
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
      sL = {
        webMCP: class {
          constructor(VV) {
            this._instance = VV, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const VV = null == QG ? void 0 : QG.modelContext;
            if (!VV || !oF(VV.registerTool)) return;
            const GV = TL.get(VV);
            if (GV) return GV.instances.add(this._instance), void(this._isPatched = !0);
            const FV = {
                instances: new Set([this._instance])
              },
              kV = VV.registerTool,
              iV = this;
            yM(VV, "registerTool", (VV => {
              const GV = VV;
              return function(VV) {
                let kV = VV;
                for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
                try {
                  kV = iV._wrapTool(VV, FV)
                } catch (FV) {
                  return GV.call(this, VV, ...fV)
                }
                return GV.call(this, kV, ...fV)
              }
            })), VV.registerTool !== kV && (TL.set(VV, FV), this._isPatched = !0)
          }
          _wrapTool(VV, GV) {
            if (!VV || !oF(VV.execute)) return VV;
            const FV = VV.execute,
              kV = this,
              {
                tool: iV,
                injected: lV
              } = function(VV, GV) {
                const FV = {
                    intent: !1,
                    model: !1
                  },
                  kV = VV.inputSchema;
                if (! function(VV) {
                    return !!qF(VV) || OF(VV) && Object.keys(VV).every((VV => cL.has(VV) || VV.startsWith("x-"))) && !0 !== VV.additionalProperties && !OF(VV.additionalProperties) && (!VV.type || "object" === VV.type) && (!VV.properties || OF(VV.properties)) && (!VV.required || wF(VV.required))
                  }(kV)) return {
                  tool: mL(VV),
                  injected: FV
                };
                const iV = (null == kV ? void 0 : kV.properties) || {},
                  lV = VV => BL(iV, VV) || wF(null == kV ? void 0 : kV.required) && kV.required.includes(VV);
                if (FV.intent = GV.intent && !lV("context"), FV.model = GV.model && !lV("llm_model"), !FV.intent && !FV.model) return {
                  tool: mL(VV),
                  injected: FV
                };
                const fV = wi({}, iV),
                  KV = wF(null == kV ? void 0 : kV.required) ? [...kV.required] : [];
                return FV.intent && (fV.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, KV.includes("context") || KV.push("context")), FV.model && (fV.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, KV.includes("llm_model") || KV.push("llm_model")), {
                  tool: mL(VV, wi(wi({}, kV), {}, {
                    type: (null == kV ? void 0 : kV.type) || "object",
                    properties: fV,
                    required: KV
                  })),
                  injected: FV
                }
              }(VV, function(VV) {
                const GV = {
                  intent: !1,
                  model: !1
                };
                for (const FV of VV.instances) {
                  const VV = aL(FV.config.capture_webmcp);
                  GV.intent || (GV.intent = !0 === (null == VV ? void 0 : VV.intent)), GV.model || (GV.model = !0 === (null == VV ? void 0 : VV.model))
                }
                return GV
              }(GV));
            return Object.defineProperty(iV, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var fV = arguments.length, KV = new Array(fV), yV = 0; yV < fV; yV++) KV[yV] = arguments[yV];
                const IV = new Date,
                  dV = function(VV, GV) {
                    if (!OF(VV)) return {};
                    try {
                      const FV = GV.intent ? DL(VV.context, 2048, !0) : void 0,
                        kV = GV.model ? DL(VV.llm_model, 256) : void 0;
                      return wi(wi({}, FV && "{}" !== FV ? {
                        intent: FV
                      } : {}), kV && "unknown" !== kV.toLowerCase() ? {
                        model: kV
                      } : {})
                    } catch (VV) {
                      return {}
                    }
                  }(KV[0], lV),
                  XV = function(VV, GV) {
                    const FV = VV[0];
                    if (!OF(FV)) return VV;
                    try {
                      const kV = GV.intent && BL(FV, "context"),
                        iV = GV.model && BL(FV, "llm_model");
                      if (!kV && !iV) return VV;
                      const lV = wi({}, FV);
                      return kV && delete lV.context, iV && delete lV.llm_model, [lV, ...VV.slice(1)]
                    } catch (GV) {
                      return VV
                    }
                  }(KV, lV);
                let MV;
                try {
                  MV = FV.apply(this === iV ? VV : this, XV)
                } catch (VV) {
                  throw kV._captureToolCall(GV, iV, IV, !0, dV), VV
                }
                return (LV = MV) && "function" == typeof LV.then ? Promise.resolve(MV).then((VV => (kV._captureToolCall(GV, iV, IV, CL(VV), dV), VV)), (VV => {
                  throw kV._captureToolCall(GV, iV, IV, !0, dV), VV
                })) : (kV._captureToolCall(GV, iV, IV, CL(MV), dV), MV);
                var LV
              }
            }), iV
          }
          _captureToolCall(VV, GV, FV, kV, iV) {
            const lV = Date.now() - FV.getTime();
            for (const fV of VV.instances) {
              const KV = aL(fV.config.capture_webmcp);
              if (KV) try {
                fV.capture("$mcp_tool_call", wi(wi({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: GV.name,
                  $mcp_resource_name: GV.name,
                  $mcp_tool_description: GV.description,
                  $mcp_server_name: null == VF ? void 0 : VF.hostname,
                  $mcp_duration_ms: lV,
                  $mcp_is_error: kV
                }, KV.intent && iV.intent ? {
                  $mcp_intent: iV.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), KV.model && iV.model ? {
                  $mcp_llm_model: iV.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: FV
                })
              } catch (VV) {
                continue
              }
            }
          }
        }
      };
    bX.__defaultExtensionClasses = wi({}, wi(wi(wi(wi(wi(wi(wi(wi(wi(wi(wi(wi(wi(wi({}, UL), JL), EL), uL), rL), ZL), vL), WL), SL), PL), HL), nL), xL), sL));
    const NL = function() {
      lV.SDK_DIST_CHANNEL = "npm";
      const VV = BX[HX] = new bX;
      return function() {
        function VV() {
          VV.done || (VV.done = !0, Pd = !1, Hf(BX, (function(VV) {
            VV._dom_loaded()
          })))
        }(null == QG ? void 0 : QG.addEventListener) ? "complete" === QG.readyState ? VV() : Qf(QG, "DOMContentLoaded", VV, {
          capture: !1
        }): zG && vf.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), VV
    }()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);