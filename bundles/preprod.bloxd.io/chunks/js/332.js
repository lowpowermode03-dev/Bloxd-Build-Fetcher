export const id = 332;
export const ids = [332];
export const modules = {
  42884: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => gd,
      g: () => yn
    });
    const Qk = "0.9.4",
      hk = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Qk
      };
    var ck = hk;
    const xk = "$early_access_features",
      Hk = "$active_feature_flags",
      Jk = "$feature_flag_details",
      dk = "$feature_flag_errors",
      Zk = "$feature_flag_evaluated_at",
      jk = "$feature_flag_request_id",
      Mk = "$minimal_flag_called_events",
      nk = "$enabled_feature_flags",
      ek = "$stored_group_properties",
      Xk = "$stored_person_properties",
      Uk = "$flag_call_reported",
      gk = "$flag_call_reported_session_id",
      lk = "$feature_flag_payloads",
      pk = "$override_feature_flags",
      qk = "$override_feature_flag_payloads",
      Ck = "visibilitychange",
      Rk = "$people_distinct_id",
      Pk = "distinct_id",
      Lk = "$device_id",
      ik = "$device_model",
      Ik = "__alias",
      Tk = "__cmpns",
      vk = "$fbc",
      Sk = "$fbc_persistence",
      uk = "$fbp",
      Dk = "$fbp_persistence",
      ak = "__timers",
      wk = "$autocapture_disabled_server_side",
      Ek = "$heatmaps_enabled_server_side",
      Yk = "$exception_capture_enabled_server_side",
      Ok = "$error_tracking_suppression_rules",
      Kk = "$error_tracking_capture_extension_exceptions",
      bk = "$web_vitals_enabled_server_side",
      tk = "$dead_clicks_enabled_server_side",
      Bk = "$product_tours_enabled_server_side",
      Nk = "$logs_capture_enabled_server_side",
      Wk = "$web_vitals_allowed_metrics",
      Vk = "$session_recording_remote_config",
      zk = "$session_recording_enabled_server_side",
      Ak = "$replay_sample_rate",
      yk = "$replay_override_sampling",
      Fk = "$replay_override_linked_flag",
      fk = "$replay_override_url_trigger",
      rk = "$replay_override_event_trigger",
      sk = "$sesid",
      km = "$session_is_sampled",
      mm = "$session_past_minimum_duration",
      Gm = "$session_recording_url_trigger_activated_session",
      Qm = "$session_recording_event_trigger_activated_session",
      hm = "$debug_first_full_snapshot_timestamp",
      cm = "$sess_rec_flush_size",
      xm = "$groups",
      Hm = "$surveys",
      Jm = "$surveys_loaded_at",
      dm = "$surveys_activated",
      Zm = "$surveys_activated_session",
      jm = "$surveys_activated_timestamps",
      Mm = "ph_product_tours",
      nm = "$product_tours_activated",
      em = "$product_tours_activated_session",
      Xm = "$conversations_widget_session_id",
      Um = "$conversations_ticket_id",
      gm = "$conversations_widget_state",
      lm = "$conversations_user_traits",
      pm = "$user_state",
      qm = "$client_session_props",
      Cm = "$capture_rate_limit",
      om = "$initial_campaign_params",
      Rm = "$initial_referrer_info",
      Pm = "$initial_person_info",
      Lm = "$epp",
      im = "$posthog_cookieless",
      Im = "$cookieless_mode",
      Tm = "$sdk_debug_extensions_init_method",
      Sm = "$sdk_debug_extensions_init_time_ms",
      um = "$sdk_debug_recording_script_not_loaded",
      Dm = "$sdk_debug_replay_stale_config",
      am = "$sdk_debug_replay_event_trigger_status",
      wm = "$sdk_debug_replay_linked_flag_trigger_status",
      Em = "$sdk_debug_replay_matched_recording_trigger_groups",
      Ym = "$sdk_debug_replay_pending_trigger_conditions",
      Om = "$sdk_debug_replay_remote_trigger_matching_config",
      Km = "$sdk_debug_replay_trigger_groups_count",
      bm = "$sdk_debug_replay_url_trigger_status",
      tm = "$session_recording_start_reason",
      Bm = "PostHog loadExternalDependency extension not found.",
      Nm = "anonymous",
      Wm = "identified",
      Vm = "identified_only",
      zm = "beforeunload",
      Am = "$pageview",
      ym = "$pageleave",
      Fm = "$identify",
      fm = "$groupidentify",
      rm = "u" > typeof window ? window : void 0,
      sm = "u" > typeof globalThis ? globalThis : rm,
      kG = null == sm ? void 0 : sm.navigator,
      mG = null == sm ? void 0 : sm.document,
      GG = null == sm ? void 0 : sm.location,
      QG = null == sm ? void 0 : sm.fetch,
      hG = (null == sm ? void 0 : sm.XMLHttpRequest) && "withCredentials" in new sm.XMLHttpRequest ? sm.XMLHttpRequest : void 0,
      cG = null == sm ? void 0 : sm.AbortController,
      xG = null == sm ? void 0 : sm.CompressionStream,
      HG = null == kG ? void 0 : kG.userAgent,
      JG = "undefined" != typeof globalThis ? globalThis : rm;
    JG && "undefined" == typeof self && (JG.self = JG), JG && "undefined" == typeof File && (JG.File = function() {});
    const dG = null != rm ? rm : {};
    var ZG = function(kk) {
        return kk.AnonymousId = "anonymous_id", kk.DistinctId = "distinct_id", kk.Props = "props", kk.EnablePersonProcessing = "enable_person_processing", kk.PersonMode = "person_mode", kk.FeatureFlagDetails = "feature_flag_details", kk.FeatureFlags = "feature_flags", kk.FeatureFlagPayloads = "feature_flag_payloads", kk.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", kk.BootstrapFeatureFlags = "bootstrap_feature_flags", kk.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", kk.OverrideFeatureFlags = "override_feature_flags", kk.Queue = "queue", kk.AiQueue = "ai_queue", kk.AiCaptureQueue = "ai_capture_queue", kk.LogsQueue = "logs_queue", kk.OptedOut = "opted_out", kk.SessionId = "session_id", kk.SessionStartTimestamp = "session_start_timestamp", kk.SessionLastTimestamp = "session_timestamp", kk.PersonProperties = "person_properties", kk.GroupProperties = "group_properties", kk.InstalledAppBuild = "installed_app_build", kk.InstalledAppVersion = "installed_app_version", kk.SessionReplay = "session_replay", kk.PushRegistered = "push_registered", kk.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", kk.SurveyLastSeenDate = "survey_last_seen_date", kk.SurveysInProgress = "surveys_in_progress", kk.SurveysSeen = "surveys_seen", kk.Surveys = "surveys", kk.RemoteConfig = "remote_config", kk.FlagsEndpointWasHit = "flags_endpoint_was_hit", kk.DeviceId = "device_id", kk
      }({}),
      jG = function(kk) {
        return kk.GZipJS = "gzip-js", kk.Base64 = "base64", kk
      }({});
    const MG = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      nG = ["token"];

    function eG(kk, mk) {
      return -1 !== kk.indexOf(mk)
    }
    const XG = function(kk) {
        return kk.trim()
      },
      UG = function(kk) {
        return kk.replace(/^\$/, "")
      };

    function gG(kk) {
      var mk;
      const Gk = [];
      return null !== (mk = JSON.stringify(kk, (function(kk, mk) {
        if ("bigint" == typeof mk) return mk.toString();
        if ("function" != typeof mk && "symbol" != typeof mk) {
          if (mk instanceof Error) return {
            name: mk.name,
            message: mk.message,
            stack: mk.stack
          };
          if (mk && "object" == typeof mk) {
            for (; Gk.length > 0 && Gk[Gk.length - 1] !== this;) Gk.pop();
            if (Gk.includes(mk)) return "[Circular]";
            Gk.push(mk)
          }
          return mk
        }
      }))) && void 0 !== mk ? mk : "null"
    }
    const lG = Object.prototype,
      pG = lG.hasOwnProperty,
      qG = lG.toString,
      CG = Array.isArray || function(kk) {
        return "[object Array]" === qG.call(kk)
      },
      oG = kk => "function" == typeof kk,
      RG = kk => kk === Object(kk) && !CG(kk),
      PG = kk => {
        if (RG(kk)) {
          for (const mk in kk)
            if (pG.call(kk, mk)) return !1;
          return !0
        }
        return !1
      },
      LG = kk => void 0 === kk,
      iG = kk => "[object String]" == qG.call(kk),
      IG = kk => iG(kk) && 0 === kk.trim().length,
      TG = kk => null === kk,
      vG = kk => LG(kk) || TG(kk),
      SG = kk => "[object Number]" == qG.call(kk) && kk == kk,
      uG = kk => SG(kk) && kk > 0,
      DG = kk => "[object Boolean]" === qG.call(kk),
      aG = kk => eG(MG, kk),
      wG = kk => eG(nG, kk);

    function EG(kk) {
      return null === kk || "object" != typeof kk
    }

    function YG(kk, mk) {
      return {}.toString.call(kk) === `[object ${mk}]`
    }

    function OG(kk) {
      switch ({}.toString.call(kk)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return bG(kk, Error)
      }
    }

    function KG(kk) {
      return "u" > typeof Event && bG(kk, Event)
    }

    function bG(kk, mk) {
      try {
        return kk instanceof mk
      } catch (kk) {
        return !1
      }
    }
    const tG = [!0, "true", 1, "1", "yes"],
      BG = kk => eG(tG, kk),
      NG = [!1, "false", 0, "0", "no"];

    function WG(kk, mk, Gk, Qk, hk, ck, xk) {
      try {
        var Hk = kk[ck](xk),
          Jk = Hk.value
      } catch (kk) {
        return void Gk(kk)
      }
      Hk.done ? mk(Jk) : Promise.resolve(Jk).then(Qk, hk)
    }

    function VG(kk) {
      return function() {
        var mk = this,
          Gk = arguments;
        return new Promise((function(Qk, hk) {
          var ck = kk.apply(mk, Gk);

          function xk(kk) {
            WG(ck, Qk, hk, xk, Hk, "next", kk)
          }

          function Hk(kk) {
            WG(ck, Qk, hk, xk, Hk, "throw", kk)
          }
          xk(void 0)
        }))
      }
    }
    const zG = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      AG = new Map,
      yG = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!kk) return !1;
        const Gk = function(kk, mk) {
            let Gk = "";
            for (let Qk = 0; mk.length > Qk; Qk++) {
              const kk = mk[Qk];
              Gk += kk.length + ":" + kk
            }
            return kk.length + ":" + kk + "|" + mk.length + ":" + Gk
          }(kk, mk),
          Qk = AG.get(Gk);
        if (void 0 !== Qk) return Qk;
        const hk = kk.toLowerCase(),
          ck = zG.concat(mk).some((kk => -1 !== hk.indexOf(kk.toLowerCase())));
        return 256 > AG.size || AG.clear(), AG.set(Gk, ck), ck
      };

    function FG(kk, mk, Gk, Qk, hk) {
      return mk > Gk && (Qk.warn("min cannot be greater than max."), mk = Gk), SG(kk) ? kk > Gk ? (Qk.warn(" cannot be  greater than max: " + Gk + ". Using max value instead."), Gk) : mk > kk ? (Qk.warn(" cannot be less than min: " + mk + ". Using min value instead."), mk) : kk : (Qk.warn(" must be a number. using max or fallback. max: " + Gk + ", fallback: " + hk), FG(null != hk ? hk : Gk, mk, Gk, Qk))
    }
    var fG = class {
      constructor(kk) {
        this._buckets = {}, this._onBucketRateLimited = kk._onBucketRateLimited, this._bucketSize = FG(kk.bucketSize, 0, 100, kk._logger), this._refillRate = FG(kk.refillRate, 0, this._bucketSize, kk._logger), this._refillInterval = FG(kk.refillInterval, 0, 864e5, kk._logger)
      }
      _applyRefill(kk, mk) {
        const Gk = Math.floor((mk - kk.lastAccess) / this._refillInterval);
        Gk > 0 && (kk.tokens = Math.min(kk.tokens + Gk * this._refillRate, this._bucketSize), kk.lastAccess = kk.lastAccess + Gk * this._refillInterval)
      }
      consumeRateLimit(kk) {
        var mk;
        const Gk = Date.now(),
          Qk = String(kk);
        let hk = this._buckets[Qk];
        return hk ? this._applyRefill(hk, Gk) : (hk = {
          tokens: this._bucketSize,
          lastAccess: Gk
        }, this._buckets[Qk] = hk), 0 === hk.tokens || (hk.tokens--, 0 === hk.tokens && (null === (mk = this._onBucketRateLimited) || void 0 === mk || mk.call(this, kk)), 0 === hk.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const rG = "Mobile",
      sG = "Android",
      kQ = "Tablet",
      mQ = "Android Tablet",
      GQ = "iPad",
      QQ = "Apple Watch",
      hQ = "Safari",
      cQ = "BlackBerry",
      xQ = "Samsung Internet",
      HQ = "Chrome",
      JQ = "Chrome iOS",
      dQ = "Internet Explorer",
      ZQ = "Internet Explorer Mobile",
      jQ = "Opera",
      MQ = "Microsoft Edge",
      nQ = "Firefox",
      eQ = "Firefox iOS",
      XQ = "Nintendo",
      UQ = "PlayStation",
      gQ = "Xbox",
      lQ = "Android Mobile",
      pQ = "Mobile Safari",
      qQ = "Windows",
      CQ = "Windows Phone",
      oQ = "Nokia",
      RQ = "Ouya",
      PQ = "Generic " + rG.toLowerCase(),
      LQ = "Generic " + kQ.toLowerCase(),
      iQ = "Konqueror",
      IQ = "Oculus Browser",
      TQ = "Vivaldi",
      vQ = "Yandex",
      SQ = "Whale",
      uQ = "DuckDuckGo",
      DQ = "Pale Moon",
      aQ = "Waterfox",
      wQ = "Brave",
      EQ = "Claude",
      YQ = "Codex",
      OQ = "ChatGPT",
      KQ = "Google Search App",
      bQ = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      tQ = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      BQ = new RegExp(gQ, "i"),
      NQ = new RegExp("PlayStation \\w+", "i"),
      WQ = new RegExp("Nintendo \\w+", "i"),
      VQ = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      zQ = {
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
      AQ = function(kk, mk, Gk, Qk) {
        mk = mk || "";
        const hk = function(kk) {
          return (null == kk ? void 0 : kk.brave) ? wQ : null
        }(Gk);
        return hk || ((null == Qk ? void 0 : Qk.detectGoogleSearchApp) && eG(kk, "GSA/") ? KQ : eG(kk, " OPR/") && eG(kk, "Mini") ? "Opera Mini" : eG(kk, " OPR/") ? jQ : VQ.test(kk) ? cQ : eG(kk, "IEMobile") || eG(kk, "WPDesktop") ? ZQ : eG(kk, "OculusBrowser") ? IQ : eG(kk, "SamsungBrowser") ? xQ : eG(kk, "Edge") || eG(kk, "Edg/") ? MQ : eG(kk, "Vivaldi/") ? TQ : eG(kk, "YaBrowser/") ? vQ : eG(kk, "Whale/") ? SQ : eG(kk, "DuckDuckGo/") || eG(kk, "Ddg/") ? uQ : eG(kk, "Claude/") ? EQ : eG(kk, "Codex/") ? YQ : eG(kk, "ChatGPT/") ? OQ : eG(kk, "FBIOS") ? "Facebook Mobile" : eG(kk, "UCWEB") || eG(kk, "UCBrowser") ? "UC Browser" : eG(kk, "CriOS") ? JQ : eG(kk, "CrMo") || eG(kk, HQ) ? HQ : eG(kk, sG) && eG(kk, hQ) ? lQ : eG(kk, "FxiOS") ? eQ : eG(kk.toLowerCase(), iQ.toLowerCase()) ? iQ : eG(kk, "Brave/") ? wQ : ((kk, mk) => mk && eG(mk, "Apple") || function(kk) {
          return eG(kk, hQ) && !eG(kk, HQ) && !eG(kk, sG)
        }(kk))(kk, mk) ? eG(kk, rG) ? pQ : hQ : eG(kk, "PaleMoon/") ? DQ : eG(kk, "Waterfox/") ? aQ : eG(kk, nQ) ? nQ : eG(kk, "MSIE") || eG(kk, "Trident/") ? dQ : eG(kk, "Gecko") ? nQ : "")
      },
      yQ = {
        [ZQ]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [MQ]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [HQ]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [JQ]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [hQ]: [bQ],
        [pQ]: [bQ],
        [jQ]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [nQ]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [eQ]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [iQ]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [cQ]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), bQ],
        [lQ]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [xQ]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [IQ]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [TQ]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [vQ]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [SQ]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [wQ]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [EQ]: [tQ],
        [YQ]: [tQ],
        [OQ]: [tQ],
        [uQ]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [DQ]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [aQ]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [KQ]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [dQ]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      FQ = function(kk, mk, Gk, Qk) {
        const hk = AQ(kk, mk, Gk, Qk),
          ck = yQ[hk];
        if (LG(ck)) return null;
        for (let xk = 0; ck.length > xk; xk++) {
          const mk = kk.match(ck[xk]);
          if (mk) return parseFloat(mk[mk.length - 2])
        }
        return null
      },
      fQ = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), kk => [gQ, kk && kk[1] || ""]],
        [new RegExp(XQ, "i"), [XQ, ""]],
        [new RegExp(UQ, "i"), [UQ, ""]],
        [VQ, [cQ, ""]],
        [new RegExp(qQ, "i"), (kk, mk) => {
          if (/Phone/.test(mk) || /WPDesktop/.test(mk)) return [CQ, ""];
          if (new RegExp(rG).test(mk) && !/IEMobile\b/.test(mk)) return ["Windows Mobile", ""];
          const Gk = /Windows NT ([0-9.]+)/i.exec(mk);
          if (Gk && Gk[1]) {
            let kk = zQ[Gk[1]] || "";
            return /arm/i.test(mk) && (kk = "RT"), [qQ, kk]
          }
          return [qQ, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, kk => kk && kk[3] ? ["iOS", [kk[3], kk[4], kk[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, kk => {
          let mk = "";
          return kk && kk.length >= 3 && (mk = LG(kk[2]) ? kk[3] : kk[2]), ["watchOS", mk]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), kk => kk && kk[2] ? [sG, [kk[2], kk[3], kk[4] || "0"].join(".")] : [sG, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, kk => {
          const mk = ["Mac OS X", ""];
          return kk && kk[1] && (mk[1] = [kk[1], kk[2], kk[3] || "0"].join(".")), mk
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      rQ = function(kk) {
        for (let mk = 0; fQ.length > mk; mk++) {
          const [Gk, Qk] = fQ[mk], hk = Gk.exec(kk), ck = hk && (oG(Qk) ? Qk(hk, kk) : Qk);
          if (ck) return ck
        }
        return ["", ""]
      },
      sQ = function(kk) {
        return WQ.test(kk) ? XQ : NQ.test(kk) ? UQ : BQ.test(kk) ? gQ : new RegExp(RQ, "i").test(kk) ? RQ : new RegExp("(Windows Phone|WPDesktop)", "i").test(kk) ? CQ : /iPad/.test(kk) ? GQ : /iPod/.test(kk) ? "iPod Touch" : /iPhone/.test(kk) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(kk) ? QQ : VQ.test(kk) ? cQ : /(kobo)\s(ereader|touch)/i.test(kk) ? "Kobo" : new RegExp(oQ, "i").test(kk) ? oQ : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(kk) || /(kf[a-z]+)( bui|\)).+silk\//i.test(kk) ? "Kindle Fire" : /(Android|ZTE)/i.test(kk) ? new RegExp(rG).test(kk) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(kk) || /pixel[\daxl ]{1,6}/i.test(kk) && !/pixel c/i.test(kk) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(kk) || /lmy47v/i.test(kk) && !/QTAQZ3/i.test(kk) ? sG : mQ : new RegExp("(pda|Mobile)", "i").test(kk) ? PQ : new RegExp(kQ, "i").test(kk) && !new RegExp("Tablet pc", "i").test(kk) ? LQ : ""
      },
      kh = function(kk, mk) {
        var Gk;
        const Qk = sQ(kk);
        return Qk === GQ || Qk === mQ || "Kobo" === Qk || "Kindle Fire" === Qk || Qk === LQ ? kQ : Qk === XQ || Qk === gQ || Qk === UQ || Qk === RQ ? "Console" : Qk === QQ ? "Wearable" : Qk ? rG : "Android" === (null == mk ? void 0 : mk.userAgentDataPlatform) && (null !== (Gk = null == mk ? void 0 : mk.maxTouchPoints) && void 0 !== Gk ? Gk : 0) > 0 ? 600 > Math.min(null !== (hk = null == mk ? void 0 : mk.screenWidth) && void 0 !== hk ? hk : 0, null !== (ck = null == mk ? void 0 : mk.screenHeight) && void 0 !== ck ? ck : 0) / (null !== (xk = null == mk ? void 0 : mk.devicePixelRatio) && void 0 !== xk ? xk : 1) ? rG : kQ : "Desktop";
        var hk, ck, xk
      },
      mh = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Gh = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", mh],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", mh],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", mh],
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
      Qh = "[Truncated]",
      hh = "[Unserializable]";

    function ch(kk) {
      let mk = "";
      for (let Gk = 0; kk.length > Gk; Gk++) {
        const Qk = kk.charCodeAt(Gk);
        if (55296 > Qk || Qk > 56319) mk += 56320 > Qk || Qk > 57343 ? kk[Gk] : "\ufffd";
        else {
          const Qk = kk.charCodeAt(Gk + 1);
          56320 > Qk || Qk > 57343 ? mk += "\ufffd" : (mk += kk[Gk] + kk[Gk + 1], Gk++)
        }
      }
      return mk
    }

    function xh(kk, mk) {
      if (!mk) return kk;
      let Gk = [];
      try {
        Gk = Object.keys(mk)
      } catch (kk) {
        Gk = []
      }
      for (const Qk of Gk) {
        let Gk;
        try {
          Gk = mk[Qk]
        } catch (kk) {
          Gk = hh
        }
        Object.defineProperty(kk, Qk, {
          value: Gk,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return kk
    }
    Date, Date;
    const Hh = 3e5;
    var Jh = class {
      record(kk) {
        if ("too-large" === kk.kind) return;
        if ("retry-later" !== kk.kind) return void this.reset();
        if (!kk.retryAfterMs) return;
        const mk = this.isOpen(),
          Gk = Date.now(),
          Qk = Math.min(kk.retryAfterMs, Hh);
        if (!mk) return this._installedAt = Gk, void(this._until = Gk + Qk);
        this._until = Math.max(this._until, Math.min(Gk + Qk, this._installedAt + Hh))
      }
      remainingMs() {
        const kk = Date.now();
        if (this._installedAt - 5e3 > kk) return this.reset(), 0;
        const mk = Math.min(Hh, Math.max(0, this._until - kk));
        return 0 === mk && this.reset(), mk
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
    const dh = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Zh(kk, mk) {
      return "string" == typeof(Gk = kk) && dh.test(Gk) ? kk : mk();
      var Gk
    }

    function jh(kk, mk) {
      const Gk = new Error(mk);
      try {
        Object.defineProperty(Gk, "name", {
          value: kk,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (kk) {}
      return Gk
    }

    function Mh(kk) {
      return kk ? kk.split("#")[0] : kk
    }

    function nh(kk) {
      try {
        return kk()
      } catch (kk) {
        return
      }
    }

    function eh(kk, mk) {
      const Gk = setTimeout(kk, mk);
      return null != Gk && Gk.unref && (null == Gk || Gk.unref()), Gk
    }

    function Xh(kk, mk, Gk) {
      return Uh.apply(this, arguments)
    }

    function Uh() {
      return (Uh = VG((function*(kk, mk, Gk) {
        let Qk;
        try {
          return yield Promise.race([kk, new Promise(((kk, hk) => {
            Qk = eh((() => {
              try {
                null == Gk || Gk(), kk()
              } catch (kk) {
                hk(kk)
              }
            }), mk)
          }))])
        } finally {
          clearTimeout(Qk)
        }
      }))).apply(this, arguments)
    }

    function gh(kk) {
      return gh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, gh(kk)
    }

    function lh(kk, mk, Gk) {
      return (mk = function(kk) {
        var mk = function(kk) {
          if ("object" != gh(kk) || !kk) return kk;
          var mk = kk[Symbol.toPrimitive];
          if (void 0 !== mk) {
            var Gk = mk.call(kk, "string");
            if ("object" != gh(Gk)) return Gk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(kk)
        }(kk);
        return "symbol" == gh(mk) ? mk : mk + ""
      }(mk)) in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }

    function ph(kk, mk) {
      var Gk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        mk && (Qk = Qk.filter((function(mk) {
          return Object.getOwnPropertyDescriptor(kk, mk).enumerable
        }))), Gk.push.apply(Gk, Qk)
      }
      return Gk
    }

    function qh(kk) {
      for (var mk = 1; arguments.length > mk; mk++) {
        var Gk = null != arguments[mk] ? arguments[mk] : {};
        mk % 2 ? ph(Object(Gk), !0).forEach((function(mk) {
          lh(kk, mk, Gk[mk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : ph(Object(Gk)).forEach((function(mk) {
          Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
        }))
      }
      return kk
    }
    let Ch, oh, Rh, Ph;

    function Lh(kk) {
      var mk;
      const Gk = globalThis._posthogChunkIds,
        Qk = globalThis._debugIds;
      if (!Gk && !Qk) return;
      const hk = Gk ? Object.keys(Gk) : [],
        ck = Qk ? Object.keys(Qk) : [];
      if (Ph && ih(Gk, hk, oh) && ih(Qk, ck, Rh)) return Ph;
      oh = Gk ? qh({}, Gk) : void 0, Rh = Qk ? qh({}, Qk) : void 0, Ph = {}, null !== (mk = Ch) && void 0 !== mk || (Ch = {});
      const xk = (mk, Gk) => {
        for (const hk of mk) {
          const mk = Gk[hk];
          if (!mk) continue;
          const ck = null == Ch ? void 0 : Ch[hk];
          if (ck) {
            Ph[ck] = mk;
            continue
          }
          const xk = kk(hk);
          for (let kk = xk.length - 1; kk >= 0; kk--) {
            var Qk;
            const Gk = null === (Qk = xk[kk]) || void 0 === Qk ? void 0 : Qk.filename;
            if (Gk) {
              Ph[Gk] = mk, Ch[hk] = Gk;
              break
            }
          }
        }
      };
      return Qk && xk(ck, Qk), Gk && xk(hk, Gk), Ph
    }

    function ih(kk, mk, Gk) {
      return kk && Gk ? mk.length === Object.keys(Gk).length && mk.every((mk => kk[mk] === Gk[mk])) : kk === Gk
    }
    var Ih = class {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = kk, this.stackParser = mk, this.modifiers = Gk
      }
      buildFromUnknown(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = mk && mk.mechanism || {
            handled: !0,
            type: "generic"
          },
          Qk = this.buildCoercingContext(Gk, mk, 0).apply(kk),
          hk = this.buildParsingContext(mk),
          ck = this.parseStacktrace(Qk, hk);
        return {
          $exception_list: this.convertToExceptionList(ck, Gk),
          $exception_level: "error"
        }
      }
      modifyFrames(kk) {
        var mk = this;
        return VG((function*() {
          for (const Gk of kk) Gk.stacktrace && Gk.stacktrace.frames && CG(Gk.stacktrace.frames) && (Gk.stacktrace.frames = yield mk.applyModifiers(Gk.stacktrace.frames));
          return kk
        }))()
      }
      coerceFallback(kk) {
        var mk;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (mk = kk.syntheticException) || void 0 === mk ? void 0 : mk.stack,
          synthetic: !0
        }
      }
      parseStacktrace(kk, mk) {
        var Gk;
        let Qk, hk;
        if (null != kk.cause && (Qk = this.parseStacktrace(kk.cause, mk)), "" != kk.stack && null != kk.stack) try {
          hk = this.applyChunkIds(this.stackParser(kk.stack, kk.synthetic ? mk.skipFirstLines : 0), mk.chunkIdMap)
        } catch (kk) {}
        return qh(qh({}, kk), {}, {
          cause: Qk,
          stack: hk,
          errors: null === (Gk = kk.errors) || void 0 === Gk ? void 0 : Gk.map((kk => this.parseStacktrace(kk, mk)))
        })
      }
      applyChunkIds(kk, mk) {
        return kk.map((kk => (kk.filename && mk && (kk.chunk_id = mk[kk.filename]), kk)))
      }
      applyCoercers(kk, mk) {
        for (const Gk of this.coercers)
          if (Gk.match(kk)) return Gk.coerce(kk, mk);
        return this.coerceFallback(mk)
      }
      applyModifiers(kk) {
        var mk = this;
        return VG((function*() {
          let Gk = kk;
          for (const kk of mk.modifiers) Gk = yield kk(Gk);
          return Gk
        }))()
      }
      convertToExceptionList(kk, mk) {
        const Gk = [],
          Qk = (kk, hk, ck) => {
            var xk;
            const Hk = Gk.length,
              Jk = void 0 === hk ? qh(qh({
                type: "string" == typeof mk.type && mk.type.length > 0 ? mk.type : "generic"
              }, "boolean" == typeof mk.handled ? {
                handled: mk.handled
              } : void 0 === mk.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof mk.synthetic ? mk.synthetic : kk.synthetic,
                exception_id: Hk
              }) : {
                type: "chained",
                source: ck,
                synthetic: kk.synthetic,
                exception_id: Hk,
                parent_id: hk
              },
              dk = {
                type: kk.type,
                value: kk.value,
                mechanism: Jk
              };
            kk.stack && (dk.stacktrace = {
              type: "raw",
              frames: kk.stack
            }), Gk.push(dk), kk.cause && Qk(kk.cause, Hk, "cause");
            for (const mk of null !== (xk = kk.errors) && void 0 !== xk ? xk : []) Qk(mk, Hk, "member")
          };
        return Qk(kk), Gk
      }
      buildParsingContext(kk) {
        var mk;
        return {
          chunkIdMap: Lh(this.stackParser),
          skipFirstLines: null !== (mk = kk.skipFirstLines) && void 0 !== mk ? mk : 1
        }
      }
      getAggregateErrors(kk) {
        try {
          if (OG(kk)) {
            let Gk = Object.getPrototypeOf(kk);
            for (let Qk = 0; Gk && 100 > Qk; Qk++) {
              var mk;
              const Qk = null === (mk = Object.getOwnPropertyDescriptor(Gk, "constructor")) || void 0 === mk ? void 0 : mk.value;
              if ("function" == typeof Qk && "AggregateError" === Qk.name) {
                const mk = kk.errors;
                return CG(mk) ? mk : void 0
              }
              Gk = Object.getPrototypeOf(Gk)
            }
          }
        } catch (kk) {}
      }
      buildCoercingContext(kk, mk) {
        var Gk = this;
        let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          hk = 0,
          ck = 0,
          xk = !1;
        const Hk = new Set,
          Jk = [],
          dk = {},
          Zk = function(kk, mk) {
            let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Zk = jk(mk, Qk),
              Mk = Zk.apply;
            if (Zk.apply = mk => {
                Jk.push(kk);
                try {
                  return Mk(mk)
                } finally {
                  Jk.pop()
                }
              }, Qk > 4 || Qk > 0 && -1 !== Jk.indexOf(kk)) return Gk.coerceFallback(Zk);
            const nk = "object" == typeof kk && null !== kk || "function" == typeof kk;
            if (0 === Qk && hk >= 50 || nk && Hk.has(kk)) return;
            nk && Hk.add(kk), 0 === Qk && hk++;
            const ek = Gk.getAggregateErrors(kk);
            let Xk, Uk;
            xk || (xk = !!ek);
            try {
              if (Xk = Gk.applyCoercers(kk, Zk), !Xk) throw dk
            } catch (kk) {
              if (kk === dk) return void(0 === Qk && hk--);
              if (!xk) throw kk;
              Xk = Gk.coerceFallback(Zk)
            }
            if (!ek || hk >= 50) return Xk;
            try {
              Uk = ek.length
            } catch (kk) {
              return Xk
            }
            if (!Number.isInteger(Uk) || 0 > Uk || Uk > 4294967295) return Xk;
            const gk = [];
            for (let xk = 0; 50 > hk && 1e3 > ck && Uk > xk; xk++) {
              let Qk;
              ck++;
              try {
                Qk = Zk.next(ek[xk])
              } catch (kk) {
                hk++, Qk = Gk.coerceFallback(jk(mk + 1))
              }
              Qk && gk.push(Qk)
            }
            return qh(qh({}, Xk), {}, {
              errors: gk
            })
          },
          jk = function(Gk) {
            let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return qh(qh({}, mk), {}, {
              syntheticException: 0 == Gk ? mk.syntheticException : void 0,
              mechanism: 0 == Gk ? kk : {},
              apply(kk) {
                const mk = Zk(kk, Gk, Qk + 1);
                if (!mk) throw dk;
                return mk
              },
              next: kk => Zk(kk, Gk + 1)
            })
          },
          Mk = jk(Qk);
        return qh(qh({}, Mk), {}, {
          apply: kk => {
            var mk;
            return null !== (mk = Zk(kk, Qk)) && void 0 !== mk ? mk : this.coerceFallback(Mk)
          }
        })
      }
    };
    const Th = /^([a-z][a-z0-9.+-]+):/i,
      vh = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Sh(kk) {
      if (!kk || "<anonymous>" === kk) return !1;
      const mk = Th.exec(kk);
      return !mk || vh.includes(mk[1].toLowerCase())
    }

    function uh(kk, mk, Gk, Qk, hk) {
      const ck = {
        platform: kk,
        filename: mk,
        function: "<anonymous>" === Gk ? "?" : Gk,
        in_app: Sh(mk)
      };
      return LG(Qk) || (ck.lineno = Qk), LG(hk) || (ck.colno = hk), ck
    }
    const Dh = (kk, mk) => {
        const Gk = -1 !== kk.indexOf("safari-extension"),
          Qk = -1 !== kk.indexOf("safari-web-extension");
        return Gk || Qk ? [-1 !== kk.indexOf("@") ? kk.split("@")[0] : "?", Gk ? `safari-extension:${mk}` : `safari-web-extension:${mk}`] : [kk, mk]
      },
      ah = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      wh = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Eh = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Yh = (kk, mk) => {
        const Gk = ah.exec(kk);
        if (Gk) {
          const [, kk, Qk, hk] = Gk;
          return uh(mk, kk, "?", +Qk, +hk)
        }
        const Qk = wh.exec(kk);
        if (Qk) {
          if (Qk[2] && 0 === Qk[2].indexOf("eval")) {
            const kk = Eh.exec(Qk[2]);
            kk && (Qk[2] = kk[1], Qk[3] = kk[2], Qk[4] = kk[3])
          }
          const [kk, Gk] = Dh(Qk[1] || "?", Qk[2]);
          return uh(mk, Gk, kk, Qk[3] ? +Qk[3] : void 0, Qk[4] ? +Qk[4] : void 0)
        }
      },
      Oh = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Kh = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      bh = (kk, mk) => {
        const Gk = Oh.exec(kk);
        if (Gk) {
          if (Gk[3] && Gk[3].indexOf(" > eval") > -1) {
            const kk = Kh.exec(Gk[3]);
            kk && (Gk[1] = Gk[1] || "eval", Gk[3] = kk[1], Gk[4] = kk[2], Gk[5] = "")
          }
          let kk = Gk[3],
            Qk = Gk[1] || "?";
          return [Qk, kk] = Dh(Qk, kk), uh(mk, kk, Qk, Gk[4] ? +Gk[4] : void 0, Gk[5] ? +Gk[5] : void 0)
        }
      },
      th = /\(error: (.*)\)/;

    function Bh(kk, mk) {
      return kk.filename === mk.filename && kk.function === mk.function && kk.module === mk.module && kk.lineno === mk.lineno && kk.colno === mk.colno
    }

    function Nh(kk) {
      for (let mk = 1; 10 >= mk; mk++) {
        const Gk = kk.length - 2 * mk;
        if (0 > Gk) break;
        let Qk = !0;
        for (let hk = 0; mk > hk; hk++)
          if (!Bh(kk[Gk + hk], kk[Gk + mk + hk])) {
            Qk = !1;
            break
          } if (Qk) {
          for (let Qk = 0; mk > Qk; Qk++) kk[Gk + Qk] = kk[Gk + mk + Qk];
          return kk.length = Gk + mk, {
            start: Gk,
            length: mk
          }
        }
      }
    }

    function Wh(kk, mk) {
      const Gk = mk.start + mk.length,
        Qk = zh(kk, mk);
      Qk && kk.splice(Gk + Qk === kk.length ? Gk : mk.start, Qk)
    }

    function Vh(kk, mk) {
      let Gk = mk.start;
      for (; Gk > 0 && Bh(kk[Gk - 1], kk[Gk - 1 + mk.length]);) Gk--;
      return mk.start - Gk
    }

    function zh(kk, mk) {
      const Gk = mk.start + mk.length;
      let Qk = Gk;
      for (; kk.length > Qk && Bh(kk[Qk], kk[Qk - mk.length]);) Qk++;
      return Qk - Gk
    }

    function Ah(kk, mk) {
      const Gk = mk[0];
      let Qk = kk.length - (Gk ? Vh(kk, Gk) : 0);
      for (const hk of mk) Qk -= zh(kk, hk);
      return Qk
    }

    function yh(kk, mk, Gk) {
      for (let Qk = 0; kk.length > Qk; Qk++) {
        const hk = kk[(mk + Qk) % kk.length],
          ck = kk[(Gk + Qk) % kk.length];
        if (hk !== ck) return ck > hk
      }
      return !1
    }
    var Fh = class {
        match(kk) {
          return this.isDOMException(kk) || this.isDOMError(kk)
        }
        coerce(kk, mk) {
          const Gk = iG(kk.stack);
          return {
            type: this.getType(kk),
            value: this.getValue(kk),
            stack: Gk ? kk.stack : void 0,
            cause: kk.cause ? mk.next(kk.cause) : void 0,
            synthetic: !1
          }
        }
        getType(kk) {
          return this.isDOMError(kk) ? "DOMError" : "DOMException"
        }
        getValue(kk) {
          const mk = kk.name || (this.isDOMError(kk) ? "DOMError" : "DOMException");
          return kk.message ? `${mk}: ${kk.message}` : mk
        }
        isDOMException(kk) {
          return YG(kk, "DOMException")
        }
        isDOMError(kk) {
          return YG(kk, "DOMError")
        }
      },
      fh = class {
        match(kk) {
          return OG(kk)
        }
        coerce(kk, mk) {
          var Gk;
          const Qk = this.getStack(kk),
            hk = void 0 === Qk ? null === (Gk = mk.syntheticException) || void 0 === Gk ? void 0 : Gk.stack : void 0,
            ck = !!hk;
          return {
            type: this.getType(kk),
            value: this.getMessage(kk, mk),
            stack: null != Qk ? Qk : hk,
            cause: kk.cause ? mk.next(kk.cause) : void 0,
            synthetic: ck
          }
        }
        getType(kk) {
          return kk.name || kk.constructor.name
        }
        getMessage(kk, mk) {
          const Gk = kk.message;
          return String(Gk.error && "string" == typeof Gk.error.message ? Gk.error.message : Gk)
        }
        getStack(kk) {
          try {
            const mk = kk.stacktrace;
            if ("string" == typeof mk && mk.length > 0) return mk;
            const Gk = kk.stack;
            return "string" == typeof Gk && Gk.length > 0 ? Gk : void 0
          } catch (kk) {
            return
          }
        }
      },
      rh = class {
        match(kk) {
          return !!YG(kk, "ErrorEvent") && (null != kk.error || this._hasUsableMessage(kk))
        }
        coerce(kk, mk) {
          var Gk;
          if (null != kk.error) return mk.apply(kk.error);
          const Qk = mk.apply(kk.message);
          return qh(qh({}, Qk), {}, {
            stack: null !== (Gk = this._buildLocationStack(kk)) && void 0 !== Gk ? Gk : Qk.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(kk) {
          return iG(kk.message) && kk.message.length > 0
        }
        _buildLocationStack(kk) {
          var mk, Gk;
          const Qk = kk,
            hk = null !== (mk = Qk.lineno) && void 0 !== mk ? mk : 0,
            ck = null !== (Gk = Qk.colno) && void 0 !== Gk ? Gk : 0;
          if (iG(Qk.filename) && 0 !== Qk.filename.length && 0 !== hk) return `Error\n    at ${Qk.filename}:${hk}:${ck}`
        }
      };
    const sh = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var kc = class {
      match(kk) {
        return "string" == typeof kk
      }
      coerce(kk, mk) {
        var Gk;
        const [Qk, hk] = this.getInfos(kk);
        return {
          type: null != Qk ? Qk : "Error",
          value: null != hk ? hk : kk,
          stack: null === (Gk = mk.syntheticException) || void 0 === Gk ? void 0 : Gk.stack,
          synthetic: !0
        }
      }
      getInfos(kk) {
        let mk = "Error",
          Gk = kk;
        const Qk = kk.match(sh);
        return Qk && (mk = Qk[1], Gk = Qk[2]), [mk, Gk]
      }
    };
    const mc = ["fatal", "error", "warning", "log", "info", "debug"];

    function Gc(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Gk = Object.keys(kk);
      if (Gk.sort(), !Gk.length) return "[object has no keys]";
      for (let Qk = Gk.length; Qk > 0; Qk--) {
        const kk = Gk.slice(0, Qk).join(", ");
        if (mk >= kk.length) return Qk === Gk.length ? kk : kk.length > mk ? `${kk.slice(0,mk)}...` : kk
      }
      return ""
    }
    var Qc = class {
        match(kk) {
          return "object" == typeof kk && null !== kk
        }
        coerce(kk, mk) {
          var Gk, Qk;
          const hk = this.getErrorPropertyFromObject(kk);
          return hk ? mk.apply(hk) : {
            type: this.getType(kk),
            value: this.getValue(kk),
            stack: null !== (Gk = this.getStack(kk)) && void 0 !== Gk ? Gk : null === (Qk = mk.syntheticException) || void 0 === Qk ? void 0 : Qk.stack,
            level: this.isSeverityLevel(kk.level) ? kk.level : "error",
            synthetic: !0
          }
        }
        getType(kk) {
          if (KG(kk)) return kk.constructor.name;
          const mk = "name" in kk ? kk.name : void 0;
          return iG(mk) && !IG(mk) ? mk : "Error"
        }
        getValue(kk) {
          if ("name" in kk && "string" == typeof kk.name) {
            let mk = `'${kk.name}' captured as exception`;
            return "message" in kk && "string" == typeof kk.message && (mk += ` with message: '${kk.message}'`), mk
          }
          if ("message" in kk && "string" == typeof kk.message) return kk.message;
          const mk = this.getObjectClassName(kk);
          return `${mk&&"Object"!==mk?`'${mk}'`:"Object"} captured as exception with keys: ${Gc(kk)}`
        }
        isSeverityLevel(kk) {
          return iG(kk) && !IG(kk) && mc.indexOf(kk) >= 0
        }
        getStack(kk) {
          try {
            return iG(kk.stacktrace) && kk.stacktrace.length > 0 ? kk.stacktrace : iG(kk.stack) && kk.stack.length > 0 ? kk.stack : void 0
          } catch (kk) {
            return
          }
        }
        getErrorPropertyFromObject(kk) {
          for (const mk in kk)
            if ({}.hasOwnProperty.call(kk, mk)) {
              const Gk = kk[mk];
              if (OG(Gk)) return Gk
            }
        }
        getObjectClassName(kk) {
          try {
            const mk = Object.getPrototypeOf(kk);
            return mk ? mk.constructor.name : void 0
          } catch (kk) {
            return
          }
        }
      },
      hc = class {
        match(kk) {
          return KG(kk)
        }
        coerce(kk, mk) {
          var Gk;
          const Qk = kk.constructor.name;
          return {
            type: Qk,
            value: `${Qk} captured as exception with keys: ${Gc(kk)}`,
            stack: null === (Gk = mk.syntheticException) || void 0 === Gk ? void 0 : Gk.stack,
            synthetic: !0
          }
        }
      },
      cc = class {
        match(kk) {
          return EG(kk)
        }
        coerce(kk, mk) {
          var Gk;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(kk)}`,
            stack: null === (Gk = mk.syntheticException) || void 0 === Gk ? void 0 : Gk.stack,
            synthetic: !0
          }
        }
      },
      xc = class {
        match(kk) {
          return YG(kk, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(kk)
        }
        isCustomEventWrappingRejection(kk) {
          if (!KG(kk)) return !1;
          try {
            const mk = kk.detail;
            return null != mk && "object" == typeof mk && "reason" in mk
          } catch (kk) {
            return !1
          }
        }
        coerce(kk, mk) {
          var Gk;
          const Qk = this.getUnhandledRejectionReason(kk);
          return EG(Qk) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Qk)}`,
            stack: null === (Gk = mk.syntheticException) || void 0 === Gk ? void 0 : Gk.stack,
            synthetic: !0
          } : mk.apply(Qk)
        }
        getUnhandledRejectionReason(kk) {
          try {
            if ("reason" in kk) return kk.reason;
            if ("detail" in kk && null != kk.detail && "object" == typeof kk.detail && "reason" in kk.detail) return kk.detail.reason
          } catch (kk) {}
          return kk
        }
      };
    const Hc = "$message",
      Jc = "$timestamp",
      dc = new Set([Hc, Jc]),
      Zc = {
        enabled: !0,
        max_bytes: 32768
      };

    function jc(kk) {
      var mk;
      return kk ? {
        enabled: null !== (mk = kk.enabled) && void 0 !== mk ? mk : Zc.enabled,
        max_bytes: nc(kk.max_bytes, Zc.max_bytes)
      } : qh({}, Zc)
    }
    var Mc = class {
      constructor(kk) {
        this._entries = [], this._totalBytes = 0, this._config = jc(kk)
      }
      setConfig(kk) {
        this._config = jc(kk), this._trimToMaxBytes()
      }
      add(kk) {
        const mk = function(kk) {
          let mk;
          try {
            mk = gG(kk)
          } catch (kk) {
            return
          }
          try {
            const kk = JSON.parse(mk);
            if (!RG(kk)) return;
            const Gk = kk,
              Qk = Gk[Hc],
              hk = Gk[Jc];
            if (!iG(Qk) || 0 === Qk.trim().length) return;
            if (!iG(hk) && !SG(hk)) return;
            return {
              step: Gk,
              json: mk
            }
          } catch (kk) {
            return
          }
        }(kk);
        if (!mk) return;
        const Gk = function(kk) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(kk).length;
          const mk = encodeURIComponent(kk);
          let Gk = 0;
          for (let Qk = 0; mk.length > Qk; Qk++) "%" === mk[Qk] ? (Gk += 1, Qk += 2) : Gk += 1;
          return Gk
        }(mk.json);
        Gk > this._config.max_bytes || (this._entries.push({
          step: mk.step,
          bytes: Gk
        }), this._totalBytes += Gk, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((kk => kk.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const kk = this._entries.shift();
          kk && (this._totalBytes -= kk.bytes)
        }
      }
    };

    function nc(kk, mk) {
      if (!SG(kk) || 1 / 0 === kk || -1 / 0 === kk) return mk;
      const Gk = Math.floor(kk);
      return 0 > Gk ? mk : Gk
    }
    const ec = kk => {
      if ("string" != typeof kk) return kk;
      try {
        return JSON.parse(kk)
      } catch (hk) {
        return kk
      }
    };

    function Xc(kk) {
      return "string" == typeof kk || kk
    }

    function Uc(kk) {
      return "string" == typeof kk ? kk : void 0
    }
    const gc = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      lc = "NativeGzipValidationError",
      pc = kk => kk.length >= 2 && 31 === kk[0] && 139 === kk[1],
      qc = (kk, mk) => kk === jG.GZipJS || mk === jG.GZipJS || "gzip" === mk,
      Cc = kk => !(!kk || "object" != typeof kk) && "NotReadableError" === ("name" in kk ? String(kk.name) : "");
    let oc;
    const Rc = kk => {
        throw jh(lc, `Native gzip produced invalid output: ${kk}`)
      },
      Pc = (Lc = VG((function*(kk, mk) {
        18 > kk.size && Rc("too-short");
        const Gk = new Uint8Array(yield kk.slice(0, 10).arrayBuffer());
        pc(Gk) && 8 === Gk[2] || Rc("invalid-header");
        const Qk = new DataView(yield kk.slice(kk.size - 8).arrayBuffer());
        Qk.getUint32(0, !0) !== (kk => {
          const mk = (() => {
            if (oc) return oc;
            oc = [];
            for (let kk = 0; 256 > kk; kk++) {
              let mk = kk;
              for (let kk = 0; 8 > kk; kk++) mk = 1 & mk ? 3988292384 ^ mk >>> 1 : mk >>> 1;
              oc[kk] = mk >>> 0
            }
            return oc
          })();
          let Gk = 4294967295;
          for (let Qk = 0; kk.length > Qk; Qk++) Gk = mk[255 & (Gk ^ kk[Qk])] ^ Gk >>> 8;
          return (4294967295 ^ Gk) >>> 0
        })(mk) && Rc("invalid-crc");
        const hk = mk.length >>> 0;
        Qk.getUint32(4, !0) !== hk && Rc("invalid-size")
      })), function(kk, mk) {
        return Lc.apply(this, arguments)
      });
    var Lc;

    function ic() {
      return ic = VG((function*(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gk = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const mk = (new TextEncoder).encode(kk),
            Gk = new globalThis.CompressionStream("gzip"),
            hk = Gk.writable.getWriter(),
            ck = hk.write(mk).then((() => hk.close())).catch((Qk = VG((function*(kk) {
              try {
                yield hk.abort(kk)
              } catch (kk) {}
              throw kk
            })), function(kk) {
              return Qk.apply(this, arguments)
            })),
            xk = new Response(Gk.readable).blob(),
            [Hk] = yield Promise.all([xk, ck]);
          return yield Pc(Hk, mk), Hk
        } catch (kk) {
          if (null == Gk ? void 0 : Gk.rethrow) throw kk;
          return mk && console.error("Failed to gzip compress data", kk), null
        }
        var Qk
      })), ic.apply(this, arguments)
    }

    function Ic(kk, mk) {
      if (null == kk) return {};
      var Gk, Qk, hk = function(kk, mk) {
        if (null == kk) return {};
        var Gk = {};
        for (var Qk in kk)
          if ({}.hasOwnProperty.call(kk, Qk)) {
            if (mk.includes(Qk)) continue;
            Gk[Qk] = kk[Qk]
          } return Gk
      }(kk, mk);
      if (Object.getOwnPropertySymbols) {
        var ck = Object.getOwnPropertySymbols(kk);
        for (Qk = 0; ck.length > Qk; Qk++) mk.includes(Gk = ck[Qk]) || {}.propertyIsEnumerable.call(kk, Gk) && (hk[Gk] = kk[Gk])
      }
      return hk
    }
    const Tc = "[redacted]",
      vc = /^[A-Za-z0-9+/\n\r]+=*$/,
      Sc = /^[A-Za-z0-9_-]+={0,2}$/,
      uc = /[-_]/,
      Dc = /^data:[^,\s]*;base64,/i,
      ac = /^[A-Za-z0-9+/_-]+={0,2}$/,
      wc = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Ec = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Yc = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Oc = /[\s<>"]/,
      Kc = new RegExp(Yc.source, "i"),
      bc = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      tc = new RegExp(`^${bc.source}`, "i"),
      Bc = new RegExp(bc.source, "gi"),
      Nc = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Wc = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Vc = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      zc = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Ac = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      yc = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Fc = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      fc = /\b\d(?:[ ./-]?\d){12,}\b/g,
      rc = /\d+/g,
      sc = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      kx = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function mx(kk) {
      return function(kk) {
        return Ec.test(kk)
      }(kk) || Nc.test(kk) || Wc.test(kk)
    }

    function Gx(kk) {
      return kk.split("&", 129).length > 128
    }

    function Qx(kk, mk, Gk) {
      return mx(kk) || mk.includes(";") && function(kk) {
        return kk.split(";").some((kk => mx(kk.split("=", 1)[0])))
      }(mk) ? Tc : Kc.test(mk) ? Gk ? dx(mk, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Tc : mk
    }

    function hx(kk, mk) {
      const Gk = new URLSearchParams;
      let Qk = !1,
        hk = !1;
      for (const [ck, xk] of new URLSearchParams(kk)) {
        const kk = Zx(ck),
          Hk = Zx(xk);
        Qk || (Qk = kk !== ck || Hk !== xk);
        const Jk = Qx(kk, Hk, mk);
        Qk || (Qk = Jk !== Hk), hk = mx(kk) || Jk !== Hk, Gk.append(kk, Jk)
      }
      return {
        changed: Qk,
        lastFieldSensitive: hk,
        serialized: Gk.toString()
      }
    }

    function cx(kk, mk) {
      if (!kk.includes("=")) return {
        value: xx(kk, mk),
        lastFieldSensitive: !1
      };
      const Gk = hx(kk, mk);
      return {
        value: Gk.changed ? Gk.serialized : kk,
        lastFieldSensitive: Gk.lastFieldSensitive
      }
    }

    function xx(kk, mk) {
      return mk ? dx(kk, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Kc.test(kk) ? Tc : kk
    }

    function Hx(kk, mk, Gk) {
      return "#" === kk ? !mk.fragment && (mk.fragment = !0) : "?" === kk && (mk.fragment ? "=" !== Gk && !mk.fragmentQuery && (mk.fragmentQuery = !0) : !mk.query && (mk.query = !0))
    }

    function Jx(kk, mk) {
      var Gk;
      if (kk.length > 8192 && tc.test(kk)) return Tc;
      const {
        address: Qk,
        suffix: hk
      } = mk.stripPunctuation ? function(kk) {
        let mk = kk.length;
        for (; mk > 0 && ".,;:!?)]}'".includes(kk[mk - 1]);) mk--;
        return {
          address: kk.slice(0, mk),
          suffix: kk.slice(mk)
        }
      }(kk) : {
        address: kk,
        suffix: ""
      };
      let ck;
      try {
        ck = new URL(Qk)
      } catch (kk) {
        return Tc + hk
      }
      const xk = ck.search.slice(1),
        Hk = "" !== ck.hash,
        Jk = function(kk) {
          const mk = kk.slice(1),
            Gk = mk.indexOf("?");
          return 0 > Gk ? {
            head: mk,
            tail: null
          } : {
            head: mk.slice(0, Gk),
            tail: mk.slice(Gk + 1)
          }
        }(ck.hash);
      if (Gx(xk) || Gx(Jk.head) || Gx(null !== (Gk = Jk.tail) && void 0 !== Gk ? Gk : "")) return Tc + hk;
      let dk = !1;
      (ck.username || ck.password) && (ck.username = Tc, ck.password = "", dk = !0);
      const Zk = hx(xk, mk.allowNestedUrls);
      Zk.changed && (ck.search = Zk.serialized, dk = !0);
      const jk = cx(Jk.head, mk.allowNestedUrls),
        Mk = null === Jk.tail ? null : (nk = Jk.tail, jk.lastFieldSensitive ? {
          value: "" === nk ? "" : Tc,
          lastFieldSensitive: !0
        } : cx(nk, mk.allowNestedUrls));
      var nk;
      const ek = null === Mk ? jk.value : `${jk.value}?${Mk.value}`;
      ek !== ck.hash.slice(1) && (ck.hash = ek, dk = !0);
      const Xk = Hk ? null != Mk ? Mk : jk : Zk;
      return (dk ? Zx(ck.toString()) : Qk) + (Xk.lastFieldSensitive ? "" : hk)
    }

    function dx(kk, mk) {
      return kk.replace(Yc, (Gk => function(kk, mk) {
        const Gk = function(kk) {
          if (!kk.includes("://")) return [];
          const mk = [...kk.matchAll(Bc)].map((kk => kk.index)),
            Gk = [],
            Qk = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let hk = 0,
            ck = !1,
            xk = "";
          for (let Hk = 0; kk.length > Hk && mk.length > hk; Hk++) {
            mk[hk] === Hk && (Hk > 0 && "=" !== xk && Gk.push(Hk), hk++);
            const Jk = kk[Hk];
            Hx(Jk, Qk, xk) ? (xk = Jk, ck = !0) : ck && "=&".includes(Jk) && (xk = Jk)
          }
          return Gk
        }(kk);
        if (0 === Gk.length) return Jx(kk, mk);
        let Qk = "",
          hk = 0;
        for (const ck of Gk) Qk += Jx(kk.slice(hk, ck), qh(qh({}, mk), {}, {
          stripPunctuation: !1
        })), hk = ck;
        return Qk + Jx(kk.slice(hk), mk)
      }(Gk, qh(qh({}, mk), {}, {
        stripPunctuation: mk.stripPunctuation && Gk.length !== kk.length
      }))))
    }

    function Zx(kk) {
      return kk.replace(wc, Tc)
    }

    function jx(kk) {
      let mk = 0,
        Gk = !1;
      for (let Qk = kk.length - 1; Qk >= 0; Qk--) {
        let hk = kk.charCodeAt(Qk) - 48;
        if (0 > hk || hk > 9) return !1;
        Gk && (hk *= 2, hk > 9 && (hk -= 9)), mk += hk, Gk = !Gk
      }
      return mk % 10 == 0
    }

    function Mx(kk) {
      const mk = [];
      for (let ck = rc.exec(kk); null !== ck; ck = rc.exec(kk)) mk.push({
        digits: ck[0],
        start: ck.index,
        end: ck.index + ck[0].length
      });
      let Gk = "",
        Qk = 0,
        hk = 0;
      for (; mk.length > hk;) {
        let ck = "",
          xk = -1;
        for (let kk = hk; mk.length > kk && (ck += mk[kk].digits, 19 >= ck.length); kk++) ck.length >= 13 && jx(ck) && (xk = kk);
        0 > xk ? hk++ : (Gk += kk.slice(Qk, mk[hk].start) + Tc, Qk = mk[xk].end, hk = xk + 1)
      }
      return Gk + kk.slice(Qk)
    }
    const nx = {}.propertyIsEnumerable;

    function ex(kk, mk) {
      try {
        return gx(kk, mk, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (kk) {
        return []
      }
    }

    function Xx(kk, mk, Gk, Qk) {
      if (0 >= Gk.remainingNodes) return {
        stringValue: Qh
      };
      if (Gk.remainingNodes--, DG(kk)) return {
        boolValue: kk
      };
      if ("bigint" == typeof kk) return function(kk, mk) {
        const Gk = kk.toString(),
          Qk = BigInt("9223372036854775808");
        return kk >= Qk || -Qk > kk ? (null == mk || mk.debug(`Attribute ${Gk} is outside the int64 range; encoding it as a string`), {
          stringValue: Gk
        }) : {
          intValue: Gk
        }
      }(kk, mk);
      if ("number" == typeof kk) {
        if (!Number.isFinite(kk)) return {
          stringValue: String(kk)
        };
        if (Number.isInteger(kk)) {
          if (Number.isSafeInteger(kk)) return {
            intValue: String(kk)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(kk)
          };
          const Gk = BigInt(kk).toString();
          return kk >= 0x8000000000000000 || -0x8000000000000000 > kk ? (null == mk || mk.debug(`Attribute ${Gk} is outside the int64 range; encoding it as a string`), {
            stringValue: Gk
          }) : {
            intValue: Gk
          }
        }
        return {
          doubleValue: kk
        }
      }
      if ("string" == typeof kk) return {
        stringValue: ch(kk)
      };
      if ("function" == typeof kk) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof kk) return {
        stringValue: String(kk)
      };
      if ("object" == typeof kk && null !== kk) {
        if (Gk.ancestors.has(kk)) return {
          stringValue: "[Circular]"
        };
        if (Qk >= 20) return {
          stringValue: Qh
        };
        if (kk instanceof Date) {
          const mk = kk.getTime(),
            Gk = Number.isFinite(mk) ? kk.toISOString() : String(kk);
          return {
            stringValue: "string" == typeof Gk ? ch(Gk) : String(Gk)
          }
        }
        Gk.ancestors.add(kk);
        try {
          try {
            const hk = kk.toJSON;
            if ("function" == typeof hk) return Xx(hk.call(kk), mk, Gk, Qk + 1)
          } catch (kk) {}
          return CG(kk) ? {
            arrayValue: {
              values: Ux(kk, mk, Gk, Qk + 1)
            }
          } : {
            kvlistValue: {
              values: gx(kk, mk, Gk, Qk + 1)
            }
          }
        } finally {
          Gk.ancestors.delete(kk)
        }
      }
      return {
        stringValue: ch(String(kk))
      }
    }

    function Ux(kk, mk, Gk, Qk) {
      const hk = [],
        ck = Math.min(kk.length, 1e3);
      let xk = 0;
      for (; ck > xk && Gk.remainingNodes > 0; xk++) try {
        const ck = xk in kk ? kk[xk] : void 0;
        if (vG(ck)) continue;
        hk.push(Xx(ck, mk, Gk, Qk))
      } catch (kk) {
        hk.push({
          stringValue: hh
        })
      }
      return kk.length > xk && hk.push({
        stringValue: Qh
      }), hk
    }

    function gx(kk, mk, Gk, Qk) {
      const hk = [];
      for (const ck in kk)
        if (nx.call(kk, ck)) {
          if (!ck) {
            null == mk || mk.debug("Dropping an attribute with an empty key");
            continue
          }
          if (hk.length >= 1e3 || 0 >= Gk.remainingNodes) {
            null == mk || mk.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const xk = kk[ck];
            if (TG(xk) || LG(xk)) continue;
            hk.push({
              key: ch(ck),
              value: Xx(xk, mk, Gk, Qk)
            })
          } catch (kk) {
            hk.push({
              key: ch(ck),
              value: {
                stringValue: hh
              }
            })
          }
        } return hk
    }

    function lx(kk, mk, Gk) {
      return qh(qh(qh(qh({}, xh({}, kk.resourceAttributes)), {}, {
        "service.name": kk.serviceName || "unknown_service"
      }, kk.environment && {
        "deployment.environment": kk.environment
      }), kk.serviceVersion && {
        "service.version": kk.serviceVersion
      }), {}, {
        "telemetry.sdk.name": mk,
        "telemetry.sdk.version": Gk
      })
    }
    const px = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function qx(kk, mk) {
      const Gk = xh({}, kk),
        Qk = {};
      for (const hk of px)({}).hasOwnProperty.call(Gk, hk) && (Qk[hk] = Gk[hk], delete Gk[hk]);
      return [...ex(Gk, mk), ...ex(Qk, mk)]
    }
    const Cx = {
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
      ox = {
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
      Rx = ox.info;

    function Px(kk) {
      try {
        return ch(String(kk))
      } catch (kk) {
        return hh
      }
    }

    function Lx(kk, mk, Gk, Qk) {
      const hk = kk.level || "info",
        {
          text: ck,
          number: xk
        } = ox[hk] || Rx,
        Hk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(kk) + "000000"
        }(SG(Qk) ? Qk : void 0),
        Jk = {};
      mk.distinctId && (Jk.posthogDistinctId = mk.distinctId), mk.sessionId && (Jk.sessionId = mk.sessionId), mk.windowId && (Jk["window.id"] = mk.windowId), vG(mk.sessionStartTimestamp) || (Jk.sessionStartTimestamp = String(mk.sessionStartTimestamp)), vG(mk.lastActivityTimestamp) || (Jk.lastActivityTimestamp = String(mk.lastActivityTimestamp)), mk.currentUrl && (Jk["url.full"] = mk.currentUrl), mk.screenName && (Jk["screen.name"] = mk.screenName), mk.appState && (Jk["app.state"] = mk.appState), mk.activeFeatureFlags && mk.activeFeatureFlags.length > 0 && (Jk.feature_flags = mk.activeFeatureFlags);
      const dk = qh({}, Jk),
        Zk = kk.attributes;
      if (Zk) {
        let kk = [];
        try {
          kk = Object.keys(Zk)
        } catch (mk) {
          kk = []
        }
        for (const Gk of kk) {
          let kk;
          try {
            kk = Zk[Gk]
          } catch (mk) {
            kk = hh
          }
          Object.defineProperty(dk, Gk, {
            value: kk,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const jk = {
        timeUnixNano: Hk,
        observedTimeUnixNano: Hk,
        severityNumber: xk,
        severityText: ck,
        body: {
          stringValue: Px(kk.body)
        },
        attributes: ex(dk, Gk)
      };
      return kk.trace_id && (jk.traceId = kk.trace_id), kk.span_id && (jk.spanId = kk.span_id), LG(kk.trace_flags) || (jk.flags = kk.trace_flags), jk
    }

    function ix(kk, mk, Gk) {
      return lx(kk, mk, Gk)
    }

    function Ix(kk, mk, Gk, Qk) {
      return {
        resourceLogs: [{
          resource: {
            attributes: qx(mk)
          },
          scopeLogs: [{
            scope: {
              name: Gk,
              version: Qk
            },
            logRecords: kk
          }]
        }]
      }
    }
    var Tx = class {
      constructor(kk) {
        this._onFire = kk, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(kk) {
        this.clear(), this._firesAt = Date.now() + kk, this._timer = eh((() => {
          this._timer = void 0, this._onFire()
        }), kk)
      }
      armNoEarlierThan(kk) {
        this._timer && Date.now() + kk <= this._firesAt || this.arm(kk)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function vx() {
      return .75 + .5 * Math.random()
    }

    function Sx(kk, mk, Gk, Qk) {
      const hk = Math.min(Math.max(0, mk - 1), 6),
        ck = kk * Math.pow(2, hk);
      return Math.round((void 0 === Qk ? ck : Math.min(ck, Math.max(Qk, kk))) * Gk)
    }
    var ux = class {
      constructor(kk, mk, Gk, Qk, hk) {
        let ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          xk = arguments.length > 6 ? arguments[6] : void 0;
        var Hk;
        this._instance = kk, this._config = mk, this._logger = Gk, this._getContext = Qk, this._onReady = hk, this._waitForStoragePersist = ck, this._scopeName = xk, this._flushTimer = new Tx((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Jh, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = mk.maxBufferSize, this._maxQueueSize = Math.max(null !== (Hk = mk.maxQueueSize) && void 0 !== Hk ? Hk : mk.maxBufferSize, mk.maxBufferSize), this._flushIntervalMs = mk.flushIntervalMs, this._maxBatchRecordsPerPost = mk.maxBatchRecordsPerPost, this._rateCapWindowMs = mk.rateCapWindowMs, this._maxLogsPerInterval = mk.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(ZG.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(kk, mk) {
        var Gk;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == kk ? void 0 : kk.body)) return;
        const Qk = this._runBeforeSend(kk);
        if (null === Qk) return;
        if (!Qk.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const hk = {
          record: Lx(Qk, null !== (Gk = null == mk ? void 0 : mk.context) && void 0 !== Gk ? Gk : this._getContext(), this._logger, null == mk ? void 0 : mk.occurredAtMs)
        };
        this._onReady((() => this._enqueue(hk)))
      }
      _runBeforeSend(kk) {
        const mk = this._config.beforeSend;
        if (!mk) return kk;
        const Gk = CG(mk) ? mk : [mk];
        let Qk = kk;
        for (const hk of Gk) try {
          const kk = hk(Qk);
          if (!kk) return this._logger.info("Log was rejected in beforeSend function"), null;
          Qk = kk
        } catch (kk) {
          return this._logger.error("Error in beforeSend function for log:", kk), null
        }
        return Qk
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const kk = Date.now(),
          mk = kk - this._intervalWindowStart;
        return this._rateCapWindowMs > mk && mk >= 0 || (this._intervalWindowStart = kk, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var kk = this;
        return VG((function*() {
          if (!kk._instance.isDisabled) return kk._flushPromise || (kk._flushPromise = kk._flushInner().finally((() => {
            kk._flushPromise = null
          }))), kk._flushPromise
        }))()
      }
      _flushInner() {
        var kk = this;
        return VG((function*() {
          var mk;
          kk._flushTimer.clear();
          let Gk = null !== (mk = kk._instance.getPersistedProperty(ZG.LogsQueue)) && void 0 !== mk ? mk : [];
          if (0 === Gk.length) return;
          const Qk = Gk.length;
          let hk = 0;
          for (; Gk.length > 0 && Qk > hk;) {
            var ck, xk;
            const mk = kk._queueGeneration;
            kk._evictedSinceAdvance = 0;
            const Qk = Math.min(Gk.length, kk._maxBatchRecordsPerPost),
              Hk = Gk.slice(0, Qk),
              Jk = Ix(Hk.map((kk => kk.record)), kk._buildResourceAttributes(), null !== (ck = kk._scopeName) && void 0 !== ck ? ck : kk._instance.getLibraryId(), kk._instance.getLibraryVersion()),
              dk = yield kk._instance._sendLogsBatch(Jk);
            if (kk._queueGeneration !== mk) return;
            if ("too-large" === dk.kind && Hk.length > 1) kk._maxBatchRecordsPerPost = Math.max(1, Math.floor(Hk.length / 2)), kk._logger.warn(`Logs batch of size ${Hk.length} was too large for the ingestion endpoint, reducing batch size to ${kk._maxBatchRecordsPerPost}`);
            else {
              if (kk._retryAfter.record(dk), kk._flushTimer.pending && kk._flushTimer.arm(Math.max(kk._flushIntervalMs, kk._retryAfter.remainingMs())), "retry-later" === dk.kind) throw dk.error;
              if ("too-large" === dk.kind ? kk._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === dk.kind && kk._config.maxBatchRecordsPerPost > kk._maxBatchRecordsPerPost && (kk._maxBatchRecordsPerPost = Math.min(kk._config.maxBatchRecordsPerPost, kk._maxBatchRecordsPerPost + 1)), yield kk._persistQueueAdvance(Hk.length), Gk = null !== (xk = kk._instance.getPersistedProperty(ZG.LogsQueue)) && void 0 !== xk ? xk : [], hk += Hk.length, "fatal" === dk.kind) throw dk.error
            }
          }
        }))()
      }
      _persistQueueAdvance(kk) {
        var mk = this;
        return VG((function*() {
          var Gk;
          const Qk = Math.max(0, kk - mk._evictedSinceAdvance),
            hk = null !== (Gk = mk._instance.getPersistedProperty(ZG.LogsQueue)) && void 0 !== Gk ? Gk : [];
          mk._instance.setPersistedProperty(ZG.LogsQueue, hk.slice(Qk)), yield mk._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return ix(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(kk) {
        var mk;
        if (this._instance.optedOut) return;
        const Gk = null !== (mk = this._instance.getPersistedProperty(ZG.LogsQueue)) && void 0 !== mk ? mk : [];
        this._maxQueueSize > Gk.length || (Gk.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Gk.push(kk), this._instance.setPersistedProperty(ZG.LogsQueue, Gk), this._maxBufferSize > Gk.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Sx(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const kk = this._instance.getPersistedProperty(ZG.LogsQueue);
        return !!kk && kk.length > 0
      }
      shutdown(kk) {
        var mk = this;
        return VG((function*() {
          mk._flushTimer.clear();
          const Gk = mk.flush().catch((() => {}));
          void 0 !== kk ? yield Xh(Gk, kk): yield Gk
        }))()
      }
      flushWithTimeout(kk) {
        var mk = this;
        return VG((function*() {
          const Gk = mk.flush();
          yield Xh(Gk, kk, (() => {
            Gk.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (kk => {
          this._consecutiveFlushFailures++, this._flushJitter = vx(), this._logger.error("PostHog logs flush failed:", kk)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Dx = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function ax(kk) {
      return String(kk) + "000000"
    }

    function wx(kk, mk, Gk, Qk) {
      let hk = "";
      return Qk && (hk = Object.keys(Qk).sort().map((kk => `${JSON.stringify(kk)}:${JSON.stringify(Qk[kk])}`)).join(",")), `${kk}\0${mk}\0${null!=Gk?Gk:""}\0${hk}`
    }
    var Ex = class {
      constructor(kk, mk, Gk) {
        this._instance = kk, this._config = mk, this._logger = Gk, this._series = new Map, this._flushTimer = new Tx((() => this.flush().catch((kk => {
          this._logger.error("Metrics flush failed:", kk)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Jh, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gk = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: kk,
          type: "count",
          value: mk,
          unit: null == Gk ? void 0 : Gk.unit,
          attributes: null == Gk ? void 0 : Gk.attributes
        })
      }
      gauge(kk, mk, Gk) {
        this._capture({
          name: kk,
          type: "gauge",
          value: mk,
          unit: null == Gk ? void 0 : Gk.unit,
          attributes: null == Gk ? void 0 : Gk.attributes
        })
      }
      histogram(kk, mk, Gk) {
        this._capture({
          name: kk,
          type: "histogram",
          value: mk,
          unit: null == Gk ? void 0 : Gk.unit,
          attributes: null == Gk ? void 0 : Gk.attributes
        })
      }
      flush() {
        var kk = this;
        const mk = this._flushPromise,
          Gk = function() {
            var Gk = VG((function*() {
              mk && (yield mk.catch((() => {}))), yield kk._doFlush()
            }));
            return function() {
              return Gk.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Gk && (this._flushPromise = null)
          }));
        return this._flushPromise = Gk, Gk
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const kk = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(kk)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(kk) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const mk = this._runBeforeSend(kk);
        if (null === mk) return;
        if (!mk.name || "string" != typeof mk.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof mk.value || !Number.isFinite(mk.value)) return void this._logger.warn(`Dropping metric '${mk.name}': value must be a finite number`);
        if ("count" === mk.type && 0 > mk.value) return void this._logger.warn(`Dropping count '${mk.name}': counters are monotonic, value must be >= 0`);
        let Gk, Qk;
        try {
          Gk = mk.attributes ? qh({}, mk.attributes) : void 0, Qk = wx(mk.type, mk.name, mk.unit, Gk)
        } catch (kk) {
          return void this._logger.warn(`Dropping metric '${mk.name}': attributes could not be serialized`, kk)
        }
        let hk = this._series.get(Qk);
        if (!hk) {
          if (!this._admitNewSeries()) return;
          hk = {
            name: mk.name,
            type: mk.type,
            unit: mk.unit,
            attributes: Gk,
            windowStartMs: Date.now()
          }, this._series.set(Qk, hk)
        }
        const ck = this._typeByName.get(mk.name);
        void 0 === ck ? this._typeByName.set(mk.name, mk.type) : ck === mk.type || this._typeCollisionWarned.has(mk.name) || (this._typeCollisionWarned.add(mk.name), this._logger.warn(`Metric name '${mk.name}' is already used as a ${ck}; recording it as a ${mk.type} too will blend both series in charts. Use a distinct name.`)), this._fold(hk, mk.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(kk, mk) {
        switch (kk.type) {
          case "count":
            var Gk;
            kk.total = (null !== (Gk = kk.total) && void 0 !== Gk ? Gk : 0) + mk;
            break;
          case "gauge":
            kk.last = mk;
            break;
          case "histogram": {
            kk.hist || (kk.hist = {
              count: 0,
              sum: 0,
              min: mk,
              max: mk,
              bucketCounts: new Array(Dx.length + 1).fill(0)
            });
            const Gk = kk.hist;
            Gk.count += 1, Gk.sum += mk, Gk.min = Math.min(Gk.min, mk), Gk.max = Math.max(Gk.max, mk), Gk.bucketCounts[function(kk, mk) {
              for (let Gk = 0; mk.length > Gk; Gk++)
                if (mk[Gk] >= kk) return Gk;
              return mk.length
            }(mk, Dx)] += 1;
            break
          }
        }
      }
      _runBeforeSend(kk) {
        const mk = this._config.beforeSend;
        if (!mk) return kk;
        const Gk = CG(mk) ? mk : [mk];
        let Qk = kk;
        for (const hk of Gk) try {
          const kk = hk(Qk);
          if (!kk) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Qk = kk
        } catch (kk) {
          return this._logger.error("Error in beforeSend function for metric:", kk), null
        }
        return Qk
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Sx(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var kk = this;
        return VG((function*() {
          if (kk._flushTimer.clear(), 0 === kk._series.size) return;
          const mk = kk._series;
          kk._series = new Map, kk._seriesCapWarned = !1, kk._typeByName = new Map, kk._typeCollisionWarned = new Set;
          const Gk = kk._generation,
            Qk = yield kk._instance._sendMetricsBatch(kk._buildPayload(mk));
          if (Gk === kk._generation) switch (kk._retryAfter.record(Qk), "retry-later" === Qk.kind ? (kk._consecutiveFlushFailures++, kk._flushJitter = vx()) : (kk._consecutiveFlushFailures = 0, kk._flushJitter = 1), kk._flushTimer.pending && kk._flushTimer.arm(kk._nextFlushDelay()), Qk.kind) {
            case "ok":
              return;
            case "retry-later":
              return kk._mergeWindowBack(mk), void kk._flushTimer.armNoEarlierThan(kk._nextFlushDelay());
            case "too-large":
              return void kk._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void kk._logger.error("Failed to send metrics batch:", Qk.error)
          }
        }))()
      }
      _buildPayload(kk) {
        return mk = this._buildMetrics(kk), Gk = function(kk, mk, Gk) {
          return lx(kk, mk, Gk)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Qk = this._instance.getLibraryId(), hk = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: qx(Gk)
            },
            scopeMetrics: [{
              scope: {
                name: Qk,
                version: hk
              },
              metrics: mk
            }]
          }]
        };
        var mk, Gk, Qk, hk
      }
      _buildMetrics(kk) {
        const mk = ax(Date.now()),
          Gk = new Map;
        for (const xk of kk.values()) {
          var Qk;
          const kk = wx(xk.type, xk.name, xk.unit, void 0);
          let Hk = Gk.get(kk);
          Hk || (Hk = qh({
            name: xk.name
          }, xk.unit && {
            unit: xk.unit
          }), "count" === xk.type ? Hk.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === xk.type ? Hk.gauge = {
            dataPoints: []
          } : Hk.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Gk.set(kk, Hk));
          const Jk = ex(null !== (Qk = xk.attributes) && void 0 !== Qk ? Qk : {}, this._logger),
            dk = ax(xk.windowStartMs);
          if ("count" === xk.type) {
            var hk;
            const kk = {
              attributes: Jk,
              startTimeUnixNano: dk,
              timeUnixNano: mk,
              asDouble: null !== (hk = xk.total) && void 0 !== hk ? hk : 0
            };
            Hk.sum.dataPoints.push(kk)
          } else if ("gauge" === xk.type) {
            var ck;
            const kk = {
              attributes: Jk,
              timeUnixNano: mk,
              asDouble: null !== (ck = xk.last) && void 0 !== ck ? ck : 0
            };
            Hk.gauge.dataPoints.push(kk)
          } else xk.hist && Hk.histogram.dataPoints.push({
            attributes: Jk,
            startTimeUnixNano: dk,
            timeUnixNano: mk,
            count: xk.hist.count,
            sum: xk.hist.sum,
            min: xk.hist.min,
            max: xk.hist.max,
            bucketCounts: xk.hist.bucketCounts,
            explicitBounds: Dx
          })
        }
        return Array.from(Gk.values())
      }
      _mergeWindowBack(kk) {
        for (const [Qk, hk] of kk) {
          const kk = this._series.get(Qk);
          if (kk) switch (kk.windowStartMs = Math.min(kk.windowStartMs, hk.windowStartMs), kk.type) {
            case "count":
              var mk, Gk;
              kk.total = (null !== (mk = kk.total) && void 0 !== mk ? mk : 0) + (null !== (Gk = hk.total) && void 0 !== Gk ? Gk : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (hk.hist)
                if (kk.hist) {
                  kk.hist.count += hk.hist.count, kk.hist.sum += hk.hist.sum, kk.hist.min = Math.min(kk.hist.min, hk.hist.min), kk.hist.max = Math.max(kk.hist.max, hk.hist.max);
                  for (let mk = 0; kk.hist.bucketCounts.length > mk; mk++) kk.hist.bucketCounts[mk] += hk.hist.bucketCounts[mk]
                } else kk.hist = hk.hist
          } else this._admitNewSeries() && this._series.set(Qk, hk)
        }
      }
    };
    const Yx = function(kk) {
        let {
          debugEnabled: mk
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = {
          _log(Gk) {
            let Qk;
            try {
              Qk = typeof window > "u" ? void 0 : window
            } catch (kk) {
              return
            }
            for (var ck = arguments.length, xk = new Array(ck > 1 ? ck - 1 : 0), Hk = 1; Hk < ck; Hk++) xk[Hk - 1] = arguments[Hk];
            Qk && (hk.DEBUG || Qk.POSTHOG_DEBUG || mk) && !LG(Qk.console) && Qk.console && ("__rrweb_original__" in Qk.console[Gk] ? Qk.console[Gk].__rrweb_original__ : Qk.console[Gk])(kk, ...xk)
          },
          debug() {
            for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
            Gk._log("debug", ...mk)
          },
          info() {
            for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
            Gk._log("log", ...mk)
          },
          warn() {
            for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
            Gk._log("warn", ...mk)
          },
          error() {
            for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
            Gk._log("error", ...mk)
          },
          critical() {
            for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
            console.error(kk, ...Gk)
          },
          uninitializedWarning(kk) {
            Gk.error(`You must initialize PostHog before calling ${kk}`)
          },
          createLogger: (mk, Gk) => Yx(`${kk} ${mk}`, Gk)
        };
        return Gk
      },
      Ox = Yx("[PostHog.js]"),
      Kx = Ox.createLogger;

    function bx(kk, mk) {
      CG(kk) && kk.forEach(mk)
    }

    function tx(kk, mk) {
      if (!vG(kk))
        if (CG(kk)) kk.forEach(mk);
        else if ((kk => kk instanceof FormData)(kk)) kk.forEach(((kk, Gk) => mk(kk, Gk)));
      else
        for (const Gk in kk) pG.call(kk, Gk) && mk(kk[Gk], Gk)
    }
    const Bx = function(kk) {
      for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
      for (const hk of Gk)
        for (const mk in hk) void 0 !== hk[mk] && (kk[mk] = hk[mk]);
      return kk
    };

    function Nx(kk) {
      const mk = Object.keys(kk);
      let Gk = mk.length;
      const Qk = new Array(Gk);
      for (; Gk--;) Qk[Gk] = [mk[Gk], kk[mk[Gk]]];
      return Qk
    }
    const Wx = function(kk) {
        return function() {
          try {
            for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
            return kk.apply(this, Gk)
          } catch (kk) {
            Ox.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Ox.critical(kk)
          }
        }
      },
      Vx = function(kk) {
        const mk = {};
        return tx(kk, (function(kk, Gk) {
          (iG(kk) && kk.length > 0 || SG(kk)) && (mk[Gk] = kk)
        })), mk
      };

    function zx(kk) {
      const mk = qh({}, kk);
      for (const Gk of ["name", "message", "stack", "cause", "errors"]) try {
        Gk in kk && (mk[Gk] = kk[Gk])
      } catch (kk) {}
      return mk
    }
    const Ax = ["herokuapp.com", "vercel.app", "netlify.app"];

    function yx(kk) {
      const mk = null == kk ? void 0 : kk.hostname;
      if (!iG(mk)) return !1;
      const Gk = mk.split(".").slice(-2).join(".");
      for (const Qk of Ax)
        if (Gk === Qk) return !1;
      return !0
    }

    function Fx(kk, mk, Gk, Qk) {
      const {
        capture: hk = !1,
        passive: ck = !0
      } = null != Qk ? Qk : {};
      null == kk || kk.addEventListener(mk, Gk, {
        capture: hk,
        passive: ck
      })
    }

    function fx(kk) {
      return "ph_toolbar_internal" === kk.name
    }
    const rx = kk => {
      if (mG) {
        try {
          const mk = kk + "=",
            Gk = mG.cookie.split(";").filter((kk => kk.length));
          for (let kk = 0; Gk.length > kk; kk++) {
            let Qk = Gk[kk];
            for (;
              " " == Qk.charAt(0);) Qk = Qk.substring(1, Qk.length);
            if (0 === Qk.indexOf(mk)) return decodeURIComponent(Qk.substring(mk.length, Qk.length))
          }
        } catch (kk) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(kk) {
      return 0 > kk ? Math.ceil(kk) : Math.floor(kk)
    }), Number.isInteger || (Number.isInteger = function(kk) {
      return SG(kk) && isFinite(kk) && Math.floor(kk) === kk
    });
    var sx = class kk {
        constructor(kk) {
          if (this.bytes = kk, 16 !== kk.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(mk, Gk, Qk, hk) {
          if (!Number.isInteger(mk) || !Number.isInteger(Gk) || !Number.isInteger(Qk) || !Number.isInteger(hk) || 0 > mk || 0 > Gk || 0 > Qk || 0 > hk || mk > 0xffffffffffff || Gk > 4095 || Qk > 1073741823 || hk > 4294967295) throw new RangeError("invalid field value");
          const ck = new Uint8Array(16);
          return ck[0] = mk / Math.pow(2, 40), ck[1] = mk / Math.pow(2, 32), ck[2] = mk / Math.pow(2, 24), ck[3] = mk / Math.pow(2, 16), ck[4] = mk / 256, ck[5] = mk, ck[6] = 112 | Gk >>> 8, ck[7] = Gk, ck[8] = 128 | Qk >>> 24, ck[9] = Qk >>> 16, ck[10] = Qk >>> 8, ck[11] = Qk, ck[12] = hk >>> 24, ck[13] = hk >>> 16, ck[14] = hk >>> 8, ck[15] = hk, new kk(ck)
        }
        toString() {
          let kk = "";
          for (let mk = 0; this.bytes.length > mk; mk++) kk = kk + (this.bytes[mk] >>> 4).toString(16) + (15 & this.bytes[mk]).toString(16), 3 !== mk && 5 !== mk && 7 !== mk && 9 !== mk || (kk += "-");
          if (36 !== kk.length) throw new Error("Invalid UUIDv7 was generated");
          return kk
        }
        clone() {
          return new kk(this.bytes.slice(0))
        }
        equals(kk) {
          return 0 === this.compareTo(kk)
        }
        compareTo(kk) {
          for (let mk = 0; 16 > mk; mk++) {
            const Gk = this.bytes[mk] - kk.bytes[mk];
            if (0 !== Gk) return Math.sign(Gk)
          }
          return 0
        }
      },
      kH = class {
        generate() {
          const kk = this.generateOrAbort();
          if (!LG(kk)) return kk;
          {
            this._timestamp = 0;
            const kk = this.generateOrAbort();
            if (LG(kk)) throw new Error("Could not generate UUID after timestamp reset");
            return kk
          }
        }
        generateOrAbort() {
          const kk = (() => {
            const kk = Date.now();
            return SG(kk) && isFinite(kk) ? Math.min(Math.max(Math.floor(kk), 0), 0xffffffffffff) : 0
          })();
          if (kk > this._timestamp) this._timestamp = kk, this._resetCounter();
          else {
            if (this._timestamp >= kk + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return sx.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new GH
        }
      };
    let mH = kk => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let mk = 0; kk.length > mk; mk++) kk[mk] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return kk
    };
    rm && !LG(rm.crypto) && crypto.getRandomValues && (mH = kk => crypto.getRandomValues(kk));
    var GH = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (mH(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let QH;
    const hH = () => cH().toString(),
      cH = () => (QH || (QH = new kH)).generate();
    let xH = "";
    const HH = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let JH = null;
    const dH = {
      _is_supported() {
        if (!TG(JH)) return JH;
        if (JH = !1, mG) try {
          const kk = `__ph_cookie_support_${hH()}`;
          dH._set(kk, "xyz"), JH = '"xyz"' === rx(kk), dH._remove(kk)
        } catch (Qk) {
          JH = !1
        }
        return JH
      },
      _error(kk) {
        Ox.error("cookieStore error: " + kk)
      },
      _get: rx,
      _parse(kk) {
        let mk;
        try {
          mk = JSON.parse(dH._get(kk)) || {}
        } catch (kk) {}
        return mk
      },
      _set(kk, mk, Gk, Qk, hk) {
        if (!mG) return !1;
        try {
          let ck = "",
            xk = "";
          const Hk = function(kk, mk) {
            if (mk) {
              let mk = function(kk) {
                let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mG;
                if (xH) return xH;
                if (!mk) return "";
                if (["localhost", "127.0.0.1"].includes(kk)) return "";
                const Gk = kk.split(".");
                let Qk = Math.min(Gk.length, 8);
                const hk = "dmn_chk_" + hH();
                for (; !xH && Qk--;) {
                  const kk = Gk.slice(Qk).join("."),
                    ck = hk + "=1;domain=." + kk + ";path=/";
                  mk.cookie = ck + ";max-age=3", mk.cookie.includes(hk) && (mk.cookie = ck + ";max-age=0", xH = kk)
                }
                return xH
              }(kk);
              if (!mk) {
                const Gk = (kk => {
                  const mk = kk.match(HH);
                  return mk ? mk[0] : ""
                })(kk);
                Gk !== mk && Ox.info("Warning: cookie subdomain discovery mismatch", Gk, mk), mk = Gk
              }
              return mk ? "; domain=." + mk : ""
            }
            return ""
          }(mG.location.hostname, Qk);
          if (Gk) {
            const kk = new Date;
            kk.setTime(kk.getTime() + 864e5 * Gk), ck = "; expires=" + kk.toUTCString()
          }
          hk && (xk = "; secure");
          const Jk = kk + "=" + encodeURIComponent(JSON.stringify(mk)) + ck + "; SameSite=Lax; path=/" + Hk + xk;
          return Jk.length > 3686.4 && Ox.warn("cookieStore warning: large cookie, len=" + Jk.length), mG.cookie = Jk, !0
        } catch (kk) {
          return !1
        }
      },
      _remove(kk, mk) {
        if ((null == mG ? void 0 : mG.cookie) && (!mk || !TG(rx(kk)))) try {
          dH._set(kk, "", -1, mk)
        } catch (kk) {
          return
        }
      }
    };
    let ZH = null;
    const jH = {
        _is_supported() {
          if (!TG(ZH)) return ZH;
          let kk = !0;
          if (LG(rm)) kk = !1;
          else try {
            const mk = "__mplssupport__";
            jH._set(mk, "xyz"), '"xyz"' !== jH._get(mk) && (kk = !1), jH._remove(mk)
          } catch (hk) {
            kk = !1
          }
          return kk || Ox.error("localStorage unsupported; falling back to cookie store"), ZH = kk, kk
        },
        _error(kk) {
          Ox.error("localStorage error: " + kk)
        },
        _get(kk) {
          try {
            return null == rm ? void 0 : rm.localStorage.getItem(kk)
          } catch (kk) {
            jH._error(kk)
          }
          return null
        },
        _parse(kk) {
          try {
            return JSON.parse(jH._get(kk)) || {}
          } catch (kk) {}
          return null
        },
        _set(kk, mk) {
          try {
            return null == rm || rm.localStorage.setItem(kk, JSON.stringify(mk)), !0
          } catch (kk) {
            jH._error(kk)
          }
          return !1
        },
        _remove(kk) {
          try {
            null == rm || rm.localStorage.removeItem(kk)
          } catch (kk) {
            jH._error(kk)
          }
        }
      },
      MH = [Xk, Hk, nk, Jk, lk, jk, Zk, dk, Uk],
      nH = [Lk, Pk, sk, km, Lm, Pm, Sk, pm],
      eH = kk => kk + "_cpm",
      XH = ["__proto__", "constructor", "prototype"],
      UH = kk => {
        if (!RG(kk)) return {};
        const mk = {};
        return Object.keys(kk).forEach((Gk => {
          -1 === XH.indexOf(Gk) && (mk[Gk] = kk[Gk])
        })), mk
      },
      gH = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Gk = {};
        return [...nH, ...mk].forEach((mk => {
          const Qk = kk[mk];
          LG(Qk) || TG(Qk) || "" === Qk || (Gk[mk] = Qk)
        })), Gk
      },
      lH = kk => {
        let mk = 5381,
          Gk = 2166136261;
        for (let Qk = 0; kk.length > Qk; Qk++) {
          const hk = kk.charCodeAt(Qk);
          mk = 33 * mk ^ hk, Gk = Math.imul(Gk ^ hk, 16777619)
        }
        return kk.length.toString(36) + "." + (mk >>> 0).toString(36) + "." + (Gk >>> 0).toString(36)
      },
      pH = (kk, mk) => ({
        p: mk,
        f: lH(JSON.stringify(kk))
      }),
      qH = (kk, mk) => {
        if (!mk) return {
          properties: [],
          isValid: !1
        };
        try {
          const Gk = dH._parse(eH(kk)),
            Qk = (null == Gk ? void 0 : Gk.f) === lH(mk) && CG(Gk.p);
          return {
            properties: Qk ? Gk.p : [],
            isValid: Qk
          }
        } catch (kk) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      CH = (kk, mk) => mk + "|" + (dH._get(eH(kk)) || ""),
      oH = {},
      RH = {
        _is_supported: () => !0,
        _error(kk) {
          Ox.error("memoryStorage error: " + kk)
        },
        _get: kk => kk in oH ? oH[kk] : null,
        _parse: kk => kk in oH ? oH[kk] : null,
        _set: (kk, mk) => (oH[kk] = mk, !0),
        _remove(kk) {
          delete oH[kk]
        }
      };
    let PH = null;
    const LH = {
      _is_supported() {
        if (!TG(PH)) return PH;
        if (PH = !0, LG(rm)) PH = !1;
        else try {
          const kk = "__support__";
          LH._set(kk, "xyz"), '"xyz"' !== LH._get(kk) && (PH = !1), LH._remove(kk)
        } catch (Qk) {
          PH = !1
        }
        return PH
      },
      _error(kk) {
        Ox.error("sessionStorage error: ", kk)
      },
      _get(kk) {
        try {
          return null == rm ? void 0 : rm.sessionStorage.getItem(kk)
        } catch (kk) {
          LH._error(kk)
        }
        return null
      },
      _parse(kk) {
        try {
          return JSON.parse(LH._get(kk)) || null
        } catch (kk) {}
        return null
      },
      _set(kk, mk) {
        try {
          return null == rm || rm.sessionStorage.setItem(kk, JSON.stringify(mk)), !0
        } catch (kk) {
          LH._error(kk)
        }
        return !1
      },
      _remove(kk) {
        try {
          null == rm || rm.sessionStorage.removeItem(kk)
        } catch (kk) {
          LH._error(kk)
        }
      }
    };
    var iH = class {
      constructor(kk) {
        this._instance = kk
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
      optInOut(kk) {
        this.SGk._set(this._storageKey, kk ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.SGk._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: kk,
          opt_out_capturing_cookie_prefix: mk,
          consent_persistence_name: Gk
        } = this._instance.config;
        return Gk || (mk ? mk + kk : "__ph_opt_in_out_" + kk)
      }
      get _storedConsent() {
        const kk = this.SGk._get(this._storageKey);
        return BG(kk) ? 1 : eG(NG, kk) ? 0 : -1
      }
      get SGk() {
        const kk = this._config.opt_out_capturing_persistence_type,
          mk = "localStorage" === kk ? jH : dH,
          Gk = mk._is_supported() ? mk : RH;
        if (!this._persistentStore || this._persistentStore !== Gk) {
          this._persistentStore = Gk;
          const mk = "localStorage" === kk ? dH : jH;
          mk._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(BG(mk._get(this._storageKey))), mk._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == kG ? void 0 : kG.doNotTrack, null == kG ? void 0 : kG.msDoNotTrack, dG.doNotTrack, null == kG ? void 0 : kG.globalPrivacyControl].some((kk => BG(kk)))
      }
    };

    function IH(kk, mk) {
      var Gk;
      const Qk = null == kk || null === (Gk = kk.config) || void 0 === Gk ? void 0 : Gk.get_current_url;
      if (!oG(Qk)) return mk;
      try {
        const kk = Qk(mk);
        return iG(kk) && kk ? kk : mk
      } catch (kk) {
        return Ox.error("Error in get_current_url, falling back to window.location.href", kk), mk
      }
    }

    function TH(kk) {
      var mk;
      return kk instanceof Element && ("__POSTHOG_TOOLBAR__" === kk.id || !!(null === (mk = kk.closest) || void 0 === mk ? void 0 : mk.call(kk, ".toolbar-global-fade-container")))
    }

    function vH(kk) {
      return !!kk && 1 === kk.nodeType
    }

    function SH(kk, mk) {
      return !!kk && !!kk.tagName && kk.tagName.toLowerCase() === mk.toLowerCase()
    }

    function uH(kk) {
      return !!kk && 3 === kk.nodeType
    }

    function DH(kk) {
      return !!kk && 11 === kk.nodeType && vH(kk.host)
    }

    function aH(kk) {
      return kk ? XG(kk).split(/\s+/) : []
    }

    function wH(kk, mk) {
      const Gk = function(kk) {
        var mk;
        const Gk = null == rm || null === (mk = rm.location) || void 0 === mk ? void 0 : mk.href;
        return LG(Gk) ? void 0 : IH(kk, Gk)
      }(mk);
      return !!(Gk && kk && kk.some((kk => Gk.match(kk))))
    }

    function EH(kk) {
      let mk = "";
      switch (typeof kk.className) {
        case "string":
          mk = kk.className;
          break;
        case "object":
          mk = (kk.className && "baseVal" in kk.className ? kk.className.baseVal : null) || kk.getAttribute("class") || "";
          break;
        default:
          mk = ""
      }
      return aH(mk)
    }

    function YH(kk) {
      return vG(kk) ? null : XG(kk).split(/(\s+)/).filter((kk => eJ(kk))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function OH(kk) {
      let mk = "";
      return cJ(kk) && !xJ(kk) && kk.childNodes && kk.childNodes.length && tx(kk.childNodes, (function(kk) {
        var Gk;
        uH(kk) && kk.textContent && (mk += null !== (Gk = YH(kk.textContent)) && void 0 !== Gk ? Gk : "")
      })), XG(mk)
    }

    function KH(kk) {
      var mk;
      return LG(kk.target) ? kk.srcElement || null : (null === (mk = kk.target) || void 0 === mk ? void 0 : mk.shadowRoot) ? kk.composedPath()[0] || null : kk.target || null
    }
    const bH = ["a", "button", "form", "input", "select", "textarea", "label"];

    function tH(kk, mk) {
      const Gk = kk.matches || kk.matchesSelector || kk.msMatchesSelector || kk.mozMatchesSelector || kk.webkitMatchesSelector || kk.oMatchesSelector;
      try {
        return !!Gk && Gk.call(kk, mk)
      } catch (kk) {
        return !1
      }
    }

    function BH(kk, mk) {
      if (LG(mk)) return !0;
      for (const Gk of kk)
        if (mk.some((kk => tH(Gk, kk)))) return !0;
      return !1
    }

    function NH(kk) {
      const mk = kk.parentNode;
      return !(!mk || !vH(mk)) && mk
    }
    const WH = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      VH = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      zH = [...VH, "+", "-", "\u2212", "\u2013"],
      AH = zH.length + 10,
      yH = ["button", "a", "input", "select", "textarea", "label"],
      FH = ["button", "link", "tab", "menuitem", "option"],
      fH = (kk, mk) => /[a-z0-9]/i.test(mk) ? eG(zH, mk) ? new RegExp(`\\b${mk}\\b`).test(kk) : kk.includes(mk) : kk === mk,
      rH = kk => eG(yH, kk.tagName.toLowerCase()) || eG(FH, (kk.getAttribute("role") || "").toLowerCase());

    function sH(kk) {
      let mk = "",
        Gk = "";
      const Qk = kk => {
        vH(kk) && cJ(kk) && !xJ(kk) && (mk += ` ${OH(kk)}`, Gk = Gk || kk.getAttribute("aria-label") || "", tx(kk.childNodes, Qk))
      };
      Qk(kk), mk = XG(mk.replace(/\s+/g, " "));
      const hk = (eJ(mk) ? mk : "").toLowerCase(),
        ck = kk.getAttribute("aria-label") || (hk ? "" : Gk);
      return {
        safeText: hk,
        ariaLabel: XG(ck).toLowerCase()
      }
    }
    const kJ = [".ph-no-rageclick", ".ph-no-capture"],
      mJ = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function GJ(kk, mk) {
      if (!rm || QJ(kk)) return !1;
      let Gk, Qk, hk;
      var ck, xk;
      if (DG(mk) ? (Gk = !!mk && kJ, Qk = void 0, hk = !1) : (Gk = null !== (ck = null == mk ? void 0 : mk.css_selector_ignorelist) && void 0 !== ck ? ck : kJ, Qk = null == mk ? void 0 : mk.content_ignorelist, hk = null !== (xk = null == mk ? void 0 : mk.ignore_text_selection) && void 0 !== xk && xk), !1 === Gk) return !1;
      if (hk && function(kk) {
          return !(!kk || !vH(kk)) && (!!SH(kk, "textarea") || (SH(kk, "input") ? eG(mJ, (kk.getAttribute("type") || "").toLowerCase()) : function(kk) {
            var mk;
            if (kk.isContentEditable) return !0;
            const Gk = null === (mk = kk.getAttribute) || void 0 === mk ? void 0 : mk.call(kk, "contenteditable");
            return "true" === Gk || "" === Gk
          }(kk)))
        }(kk)) return !1;
      const {
        targetElementList: Hk
      } = hJ(kk, !1);
      return !(Qk && function(kk, mk) {
        let Gk, {
          safeText: Qk,
          ariaLabel: hk
        } = mk;
        if (!0 === kk) Gk = VH;
        else {
          if (!CG(kk)) return !1;
          if (kk.length > AH) return Ox.error(`[PostHog] content_ignorelist array cannot exceed ${AH} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Gk = kk.map((kk => kk.toLowerCase()))
        }
        return Gk.some((kk => fH(Qk, kk) || fH(hk, kk)))
      }(Qk, function(kk, mk) {
        for (const Gk of mk)
          if (rH(Gk)) return sH(Gk);
        for (const Gk of mk) {
          try {
            if ("pointer" !== (null == rm ? void 0 : rm.getComputedStyle(Gk).getPropertyValue("cursor"))) break
          } catch (kk) {
            break
          }
          const mk = sH(Gk);
          if (mk.safeText || mk.ariaLabel) return mk
        }
        return sH(kk)
      }(kk, Hk)) || BH(Hk, Gk))
    }
    const QJ = kk => !kk || SH(kk, "html") || !vH(kk),
      hJ = (kk, mk) => {
        if (!rm || QJ(kk)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Gk = !1;
        const Qk = [kk];
        let hk = kk;
        for (; hk.parentNode && !SH(hk, "body");) {
          if (DH(hk.parentNode)) {
            Qk.push(hk.parentNode.host), hk = hk.parentNode.host;
            continue
          }
          const ck = NH(hk);
          if (!ck) break;
          if (mk || bH.indexOf(ck.tagName.toLowerCase()) > -1) Gk = !0;
          else try {
            const kk = rm.getComputedStyle(ck);
            kk && "pointer" === kk.getPropertyValue("cursor") && (Gk = !0)
          } catch (kk) {}
          Qk.push(ck), hk = ck
        }
        return {
          parentIsUsefulElement: Gk,
          targetElementList: Qk
        }
      };

    function cJ(kk) {
      const mk = new Set;
      let Gk = 0;
      for (let ck = kk; ck.parentNode && !SH(ck, "body"); ck = ck.parentNode) {
        if (Gk++ >= 1e3 || mk.has(ck)) return !1;
        mk.add(ck);
        const kk = EH(ck);
        if (eG(kk, "ph-sensitive") || eG(kk, "ph-no-capture")) return !1
      }
      if (eG(EH(kk), "ph-include")) return !0;
      const Qk = kk.type || "";
      if (iG(Qk)) switch (Qk.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const hk = kk.name || kk.id || "";
      return !iG(hk) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(hk.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function xJ(kk) {
      return !!(SH(kk, "input") && !["button", "checkbox", "submit", "reset"].includes(kk.type) || SH(kk, "select") || SH(kk, "textarea") || "true" === kk.getAttribute("contenteditable"))
    }
    const HJ = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      JJ = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      dJ = [16, 15, 14, 13],
      ZJ = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      jJ = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      MJ = /[0-9A-Za-z_]/;

    function nJ(kk) {
      let mk = 0,
        Gk = !1;
      for (let Qk = kk.length - 1; Qk >= 0; Qk--) {
        let hk = kk.charCodeAt(Qk) - 48;
        Gk && (hk *= 2, hk > 9 && (hk -= 9)), mk += hk, Gk = !Gk
      }
      return mk % 10 == 0
    }

    function eJ(kk) {
      let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (vG(kk)) return !1;
      if (iG(kk)) {
        if (kk = XG(kk), mk ? HJ.test((kk || "").replace(/[- ]/g, "")) : function(kk) {
            let mk;
            for (JJ.lastIndex = 0; mk = JJ.exec(kk);) {
              const kk = mk[2];
              if (!kk) continue;
              const Gk = kk.replace(/[- ]/g, "");
              for (let mk = 0; Gk.length > mk; mk++)
                for (const kk of dJ) {
                  const Qk = mk + kk;
                  if (Gk.length >= Qk) {
                    const kk = Gk.slice(mk, Qk);
                    if (HJ.test(kk) && nJ(kk)) return !0
                  }
                }
            }
            return !1
          }(kk)) return !1;
        if (mk ? ZJ.test(kk) : function(kk) {
            let mk;
            for (jJ.lastIndex = 0; mk = jJ.exec(kk);) {
              const kk = mk[1],
                Gk = mk[3];
              if (!(kk && Gk && MJ.test(kk) && MJ.test(Gk))) return !0
            }
            return !1
          }(kk)) return !1
      }
      return !0
    }

    function XJ(kk) {
      let mk = OH(kk);
      return mk = `${mk} ${UJ(kk)}`.trim(), eJ(mk) ? mk : ""
    }

    function UJ(kk) {
      let mk = "";
      return kk && kk.childNodes && kk.childNodes.length && tx(kk.childNodes, (function(kk) {
        var Gk;
        if (kk && "span" === (null === (Gk = kk.tagName) || void 0 === Gk ? void 0 : Gk.toLowerCase())) try {
          const Gk = OH(kk);
          mk = `${mk} ${Gk}`.trim(), kk.childNodes && kk.childNodes.length && (mk = `${mk} ${UJ(kk)}`.trim())
        } catch (kk) {
          Ox.error("[AutoCapture]", kk)
        }
      })), mk
    }

    function gJ(kk) {
      return kk.replace(/"|\\"/g, '\\"')
    }

    function lJ(kk) {
      const mk = kk.attr__class;
      if (mk) return CG(mk) ? mk : aH(mk)
    }
    const pJ = Kx("[Dead Clicks]"),
      qJ = () => !0,
      CJ = kk => {
        var mk;
        const Gk = !!(null === (mk = kk.instance.persistence) || void 0 === mk ? void 0 : mk.get_property(tk)),
          Qk = kk.instance.config.capture_dead_clicks;
        return DG(Qk) ? Qk : !!RG(Qk) || Gk
      };
    var oJ = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(kk, mk, Gk) {
        this.instance = kk, this.isEnabled = mk, this.onCapture = Gk, this.startIfEnabledOrStop()
      }
      onRemoteConfig(kk) {
        if (!kk.ok) return;
        const mk = kk.config;
        "captureDeadClicks" in mk && (this.instance.persistence && this.instance.persistence.register({
          [tk]: mk.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(kk) {
        var mk, Gk, Qk;
        (null === (mk = dG.__PosthogExtensions__) || void 0 === mk ? void 0 : mk.initDeadClicksAutocapture) ? kk(): null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Qk = Gk.loadExternalDependency) || void 0 === Qk || Qk.call(Gk, this.instance, "dead-clicks-autocapture", (mk => {
          mk ? pJ.error("failed to load script", mk) : kk()
        }))
      }
      _start() {
        var kk;
        if (mG) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (kk = dG.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.initDeadClicksAutocapture)) {
            const kk = RG(this.instance.config.capture_dead_clicks) ? qh({}, this.instance.config.capture_dead_clicks) : {};
            kk.__onCapture = this.onCapture, this.onCapture && (kk.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = dG.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, kk), this._lazyLoadedDeadClicksAutocapture.start(mG), pJ.info("starting...")
          }
        } else pJ.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, pJ.info("stopping..."))
      }
    };
    const RJ = Kx("[SegmentIntegration]");

    function PJ(kk, mk) {
      let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Qk = kk.config.segment;
      if (!Qk) return mk();
      const {
        analytics: hk,
        filterProperties: ck
      } = (kk => oG(kk.register))(xk = Qk) ? {
        analytics: xk
      } : xk;
      var xk;
      ! function(kk, mk, Gk, Qk) {
        const hk = mk => {
            const hk = () => mk.anonymousId() || hH();
            kk.config.get_device_id = hk, Qk && mk.id() && (kk.register({
              distinct_id: mk.id(),
              $device_id: hk()
            }), kk.persistence.set_property(pm, Wm)), Gk(Qk ? void 0 : mk.anonymousId() || void 0)
          },
          ck = mk.user();
        "then" in ck && oG(ck.then) ? ck.then(hk) : hk(ck)
      }(kk, hk, (Gk => {
        hk.register(function(kk, mk) {
          let {
            filterProperties: Gk
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || RJ.warn("This browser does not have Promise support, and can not use the segment integration");
          const Qk = (Qk, hk) => {
            if (!hk) return Qk;
            const ck = !!mk && Qk.event.anonymousId === mk && !Qk.event.userId;
            ck || Qk.event.userId || Qk.event.anonymousId === kk.get_distinct_id() || (RJ.info("No userId set, resetting PostHog"), kk.reset()), ck || (mk = void 0), Qk.event.userId && Qk.event.userId !== kk.get_distinct_id() && (RJ.info("UserId set, identifying with PostHog"), kk.identify(Qk.event.userId));
            let xk = kk.calculateEventProperties(hk, Qk.event.properties);
            if (!vG(Gk)) {
              const kk = Qk.event.properties || {},
                mk = {};
              for (const Gk of Object.keys(xk)) pG.call(kk, Gk) || (mk[Gk] = xk[Gk]);
              const hk = ((kk, mk) => {
                const Gk = CG(kk) ? kk : [kk];
                let Qk = qh({}, mk);
                for (const hk of Gk) try {
                  if (Qk = hk(Qk), vG(Qk)) return null
                } catch (kk) {
                  return RJ.error("Error in Segment filterProperties:", kk), null
                }
                return Qk
              })(Gk, mk);
              if (vG(hk)) return Qk;
              xk = hk
            }
            return Qk.event.properties = Object.assign({}, xk, Qk.event.properties), Qk
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: kk => Qk(kk, kk.event.event),
            page: kk => Qk(kk, Am),
            identify: kk => Qk(kk, Fm),
            screen: kk => Qk(kk, "$screen")
          }
        }(kk, Gk, {
          filterProperties: ck
        })).then((() => {
          mk()
        }), (kk => {
          RJ.error("Failed to register the Segment integration", kk), mk()
        }))
      }), Gk)
    }
    const LJ = "posthog-js";

    function iJ(kk) {
      let {
        organization: mk,
        projectId: Gk,
        prefix: Qk,
        severityAllowList: hk = ["error"],
        sendExceptionsToPostHog: ck = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return xk => {
        var Hk, Jk, dk, Zk, jk;
        if ("*" !== hk && !hk.includes(xk.level) || !kk.__loaded) return xk;
        xk.tags || (xk.tags = {});
        const Mk = kk.requestRouter.endpointFor("ui", `/project/${kk.config.token}/person/${kk.get_distinct_id()}`);
        xk.tags["PostHog Person URL"] = Mk, kk.sessionRecordingStarted() && (xk.tags["PostHog Recording URL"] = kk.get_session_replay_url({
          withTimestamp: !0
        }));
        const nk = (null === (Hk = xk.exception) || void 0 === Hk ? void 0 : Hk.values) || [],
          ek = nk.map((kk => qh(qh({}, kk), {}, {
            stacktrace: kk.stacktrace ? qh(qh({}, kk.stacktrace), {}, {
              type: "raw",
              frames: (kk.stacktrace.frames || []).map((kk => qh(qh({}, kk), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Xk = {
            $exception_message: (null === (Jk = nk[0]) || void 0 === Jk ? void 0 : Jk.value) || xk.message,
            $exception_type: null === (dk = nk[0]) || void 0 === dk ? void 0 : dk.type,
            $exception_level: xk.level,
            $exception_list: ek,
            $sentry_event_id: xk.event_id,
            $sentry_exception: xk.exception,
            $sentry_exception_message: (null === (Zk = nk[0]) || void 0 === Zk ? void 0 : Zk.value) || xk.message,
            $sentry_exception_type: null === (jk = nk[0]) || void 0 === jk ? void 0 : jk.type,
            $sentry_tags: xk.tags
          };
        var Uk;
        return mk && Gk && (Xk.$sentry_url = (Qk || "https://sentry.io/organizations/") + mk + "/issues/?project=" + Gk + "&query=" + xk.event_id), ck && (null === (Uk = kk.exceptions) || void 0 === Uk || Uk.sendExceptionEvent(Xk)), xk
      }
    }
    var IJ = class {
        constructor(kk, mk, Gk, Qk, hk, ck) {
          this.name = LJ, this.setupOnce = function(xk) {
            xk(iJ(kk, {
              organization: mk,
              projectId: Gk,
              prefix: Qk,
              severityAllowList: hk,
              sendExceptionsToPostHog: null == ck || ck
            }))
          }
        }
      },
      TJ = class {
        constructor(kk) {
          this._onSessionIdChange = (kk, mk, Gk) => {
            Gk && (Gk.noSessionId || Gk.activityTimeout || Gk.sessionPastMaximumLength || Gk.crossTabAdoption) && (Ox.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: kk,
              changeReason: Gk
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = kk, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var kk;
          this._unsubscribeSessionId = null === (kk = this._instance.sessionManager) || void 0 === kk ? void 0 : kk.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var kk;
          null === (kk = this._unsubscribeSessionId) || void 0 === kk || kk.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(kk, mk) {
          var Gk;
          const Qk = this._previousPageViewProperties(kk, mk);
          return this._currentPageview = {
            pathname: null !== (Gk = null == rm ? void 0 : rm.location.pathname) && void 0 !== Gk ? Gk : "",
            pageViewId: mk,
            timestamp: kk
          }, this._instance.scrollManager.resetContext(), Qk
        }
        doPageLeave(kk) {
          var mk;
          return this._previousPageViewProperties(kk, null === (mk = this._currentPageview) || void 0 === mk ? void 0 : mk.pageViewId)
        }
        doEvent() {
          var kk;
          return {
            $pageview_id: null === (kk = this._currentPageview) || void 0 === kk ? void 0 : kk.pageViewId
          }
        }
        _previousPageViewProperties(kk, mk) {
          const Gk = this._currentPageview;
          if (!Gk) return {
            $pageview_id: mk
          };
          let Qk = {
            $pageview_id: mk,
            $prev_pageview_id: Gk.pageViewId
          };
          const hk = this._instance.scrollManager.getContext();
          if (hk && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: kk,
              lastScrollY: mk,
              maxScrollY: Gk,
              maxContentHeight: ck,
              lastContentY: xk,
              maxContentY: Hk
            } = hk;
            if (!(LG(kk) || LG(mk) || LG(Gk) || LG(ck) || LG(xk) || LG(Hk))) {
              kk = Math.ceil(kk), mk = Math.ceil(mk), Gk = Math.ceil(Gk), ck = Math.ceil(ck), xk = Math.ceil(xk), Hk = Math.ceil(Hk);
              const hk = kk > 1 ? FG(mk / kk, 0, 1, Ox) : 1,
                Jk = kk > 1 ? FG(Gk / kk, 0, 1, Ox) : 1,
                dk = ck > 1 ? FG(xk / ck, 0, 1, Ox) : 1,
                Zk = ck > 1 ? FG(Hk / ck, 0, 1, Ox) : 1;
              Qk = Bx(Qk, {
                $prev_pageview_last_scroll: mk,
                $prev_pageview_last_scroll_percentage: hk,
                $prev_pageview_max_scroll: Gk,
                $prev_pageview_max_scroll_percentage: Jk,
                $prev_pageview_last_content: xk,
                $prev_pageview_last_content_percentage: dk,
                $prev_pageview_max_content: Hk,
                $prev_pageview_max_content_percentage: Zk
              })
            }
          }
          return Gk.pathname && (Qk.$prev_pageview_pathname = Gk.pathname), Gk.timestamp && (Qk.$prev_pageview_duration = (kk.getTime() - Gk.timestamp.getTime()) / 1e3), Qk
        }
      };
    const vJ = ["flags", "surveys"],
      SJ = {
        [Rk]: {
          exposure: "hidden"
        },
        [Ik]: {
          exposure: "hidden"
        },
        [Tk]: {
          exposure: "hidden"
        },
        [ak]: {
          exposure: "hidden"
        },
        [Sk]: {
          exposure: "hidden"
        },
        [Dk]: {
          exposure: "hidden"
        },
        [wk]: {
          exposure: "event"
        },
        [Ek]: {
          exposure: "hidden"
        },
        [Nk]: {
          exposure: "hidden"
        },
        [Yk]: {
          exposure: "event"
        },
        [Ok]: {
          exposure: "hidden"
        },
        [Kk]: {
          exposure: "event"
        },
        [bk]: {
          exposure: "event"
        },
        [tk]: {
          exposure: "event"
        },
        [Bk]: {
          exposure: "hidden"
        },
        [Wk]: {
          exposure: "event"
        },
        [Vk]: {
          exposure: "hidden"
        },
        [zk]: {
          exposure: "hidden"
        },
        [sk]: {
          exposure: "hidden"
        },
        [km]: {
          exposure: "event"
        },
        [Ak]: {
          exposure: "event",
          shouldSkipFromEventProperties: kk => TG(kk)
        },
        [mm]: {
          exposure: "event"
        },
        [Gm]: {
          exposure: "event"
        },
        [Qm]: {
          exposure: "event"
        },
        [hm]: {
          exposure: "event"
        },
        [cm]: {
          exposure: "hidden"
        },
        [nk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Hk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [xk]: {
          exposure: "hidden"
        },
        [Jk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [lk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [jk]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Mk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pk]: {
          exposure: "hidden"
        },
        [qk]: {
          exposure: "hidden"
        },
        [Xk]: {
          exposure: "hidden"
        },
        [ek]: {
          exposure: "hidden"
        },
        [Hm]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Jm]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [dm]: {
          exposure: "event"
        },
        [Zm]: {
          exposure: "hidden"
        },
        [jm]: {
          exposure: "hidden"
        },
        [Mm]: {
          exposure: "hidden"
        },
        [nm]: {
          exposure: "hidden"
        },
        [em]: {
          exposure: "hidden"
        },
        [Xm]: {
          exposure: "event"
        },
        [Um]: {
          exposure: "event"
        },
        [gm]: {
          exposure: "event"
        },
        [lm]: {
          exposure: "event"
        },
        [Uk]: {
          exposure: "hidden"
        },
        [gk]: {
          exposure: "hidden"
        },
        [xm]: {
          exposure: "event"
        },
        [dk]: {
          exposure: "hidden"
        },
        [Zk]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [pm]: {
          exposure: "hidden"
        },
        [qm]: {
          exposure: "hidden"
        },
        [Cm]: {
          exposure: "hidden"
        },
        [om]: {
          exposure: "hidden"
        },
        [Rm]: {
          exposure: "hidden"
        },
        [Pm]: {
          exposure: "hidden"
        },
        [Lm]: {
          exposure: "hidden"
        },
        [yk]: {
          exposure: "event"
        },
        [Fk]: {
          exposure: "event"
        },
        [fk]: {
          exposure: "event"
        },
        [rk]: {
          exposure: "event"
        },
        [Tm]: {
          exposure: "event"
        },
        [Sm]: {
          exposure: "event"
        },
        [um]: {
          exposure: "hidden"
        },
        [Dm]: {
          exposure: "hidden"
        },
        [am]: {
          exposure: "hidden"
        },
        [wm]: {
          exposure: "hidden"
        },
        [Em]: {
          exposure: "hidden"
        },
        [Ym]: {
          exposure: "hidden"
        },
        [Om]: {
          exposure: "hidden"
        },
        [Km]: {
          exposure: "hidden"
        },
        [bm]: {
          exposure: "hidden"
        },
        [tm]: {
          exposure: "event"
        }
      },
      uJ = [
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
      DJ = kk => {
        const mk = SJ[kk];
        if (mk) return mk;
        for (const [Gk, Qk] of uJ)
          if (0 === kk.indexOf(Gk)) return Qk
      };

    function aJ() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Qk) {
        return
      }
    }
    const wJ = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Qk) {
          return !1
        }
      },
      EJ = (kk, mk) => kk >= mk && wJ(),
      YJ = (kk, mk, Gk, Qk) => {
        if (0 === kk) {
          if (wJ()) {
            const kk = mk + 1;
            return kk === Gk && Qk(), kk
          }
          return mk
        }
        return 0
      },
      OJ = (kk, mk) => {
        try {
          let Gk;
          return JSON.stringify(kk, ((kk, mk) => {
            var Qk;
            return OG(mk) ? (null !== (Qk = Gk) && void 0 !== Qk || (Gk = new WeakMap), Gk.has(mk) || Gk.set(mk, zx(mk)), Gk.get(mk)) : "bigint" == typeof mk ? mk.toString() : mk
          }), mk)
        } catch (mk) {
          return gG(kk)
        }
      },
      KJ = kk => {
        const mk = null == mG ? void 0 : mG.createElement("a");
        return LG(mk) ? null : (mk.href = kk, mk)
      },
      bJ = function(kk, mk) {
        const Gk = ((kk.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Qk;
        for (let hk = 0; Gk.length > hk; hk++) {
          const kk = Gk[hk].split("=");
          if (kk[0] === mk) {
            Qk = kk;
            break
          }
        }
        if (!CG(Qk) || 2 > Qk.length) return "";
        {
          let kk = Qk[1];
          try {
            kk = decodeURIComponent(kk)
          } catch (mk) {
            Ox.error("Skipping decoding for malformed query param: " + kk)
          }
          return kk.replace(/\+/g, " ")
        }
      },
      tJ = function(kk, mk, Gk) {
        if (!kk || !mk || !mk.length) return kk;
        const Qk = kk.split("#"),
          hk = Qk[1],
          ck = (Qk[0] || "").split("?"),
          xk = ck[1],
          Hk = ck[0],
          Jk = (xk || "").split("&"),
          dk = [];
        for (let jk = 0; Jk.length > jk; jk++) {
          const kk = Jk[jk].split("=");
          CG(kk) && (mk.includes(kk[0]) ? dk.push(kk[0] + "=" + Gk) : dk.push(Jk[jk]))
        }
        let Zk = Hk;
        return null != xk && (Zk += "?" + dk.join("&")), null != hk && (Zk += "#" + hk), Zk
      },
      BJ = function(kk, mk) {
        const Gk = kk.match(new RegExp(mk + "=([^&]*)"));
        return Gk ? Gk[1] : null
      },
      NJ = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      WJ = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...NJ],
      VJ = "<masked>",
      zJ = ["li_fat_id"];

    function AJ(kk, mk, Gk) {
      if (!mG) return {};
      const Qk = mk ? [...NJ, ...Gk || []] : [],
        hk = yJ(tJ(mG.URL, Qk, VJ), kk),
        ck = function() {
          const kk = {};
          return tx(zJ, (function(mk) {
            const Gk = rx(mk);
            kk[mk] = Gk || null
          })), kk
        }();
      return Bx(ck, hk)
    }

    function yJ(kk, mk) {
      const Gk = WJ.concat(mk || []),
        Qk = {};
      return tx(Gk, (function(mk) {
        const Gk = bJ(kk, mk);
        Qk[mk] = Gk || null
      })), Qk
    }

    function FJ(kk) {
      const mk = function(kk) {
          return kk ? 0 === kk.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === kk.search("https?://(.*)bing.com") ? "bing" : 0 === kk.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === kk.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(kk),
        Gk = "yahoo" != mk ? "q" : "p",
        Qk = {};
      if (!TG(mk)) {
        Qk.$search_engine = mk;
        const kk = mG ? bJ(mG.referrer, Gk) : "";
        kk.length && (Qk.ph_keyword = kk)
      }
      return Qk
    }

    function fJ() {
      return navigator.language || navigator.userLanguage
    }

    function rJ() {
      const kk = fJ();
      return "string" == typeof kk ? kk.split("-")[0] : void 0
    }
    const sJ = "$direct";

    function kd() {
      return (null == mG ? void 0 : mG.referrer) || sJ
    }

    function md(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Qk = kk ? [...NJ, ...mk || []] : [],
        hk = Gk ? Mh(null == GG ? void 0 : GG.href) : null == GG ? void 0 : GG.href,
        ck = null == hk ? void 0 : hk.substring(0, 1e3);
      return {
        r: kd().substring(0, 1e3),
        u: ck ? tJ(ck, Qk, VJ) : void 0
      }
    }

    function Gd(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Gk;
      const {
        r: Qk,
        u: hk
      } = kk, ck = mk ? Mh(hk) : hk, xk = {
        $referrer: Qk,
        $referring_domain: null == Qk ? void 0 : Qk == sJ ? sJ : null === (Gk = KJ(Qk)) || void 0 === Gk ? void 0 : Gk.host
      };
      if (ck) {
        xk.$current_url = ck;
        const kk = KJ(ck);
        xk.$host = null == kk ? void 0 : kk.host, xk.$pathname = null == kk ? void 0 : kk.pathname;
        const mk = yJ(ck);
        Bx(xk, mk)
      }
      if (Qk) {
        const kk = FJ(Qk);
        Bx(xk, kk)
      }
      return xk
    }

    function Qd() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Qk) {
        return
      }
    }
    const hd = {
        flags: Zk,
        surveys: Jm
      },
      cd = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      xd = kk => `${kk}_cookie_identity_change_pending`,
      Hd = kk => {
        let mk = "",
          Gk = 0;
        for (const Qk of kk) {
          const kk = encodeURIComponent(JSON.stringify(Qk).slice(1, -1)).length;
          if (Gk + kk > 1e3) break;
          mk += Qk, Gk += kk
        }
        return mk
      },
      Jd = "main",
      dd = [nk, Hk, Jk, lk, jk, Zk, Mk, Xk],
      Zd = kk => -1 !== dd.indexOf(kk),
      jd = [Sk, Dk],
      Md = kk => -1 !== jd.indexOf(kk),
      nd = (kk, mk) => {
        try {
          return JSON.stringify(kk) === JSON.stringify(mk)
        } catch (ck) {
          return kk === mk
        }
      },
      ed = kk => {
        if (!kk) return {};
        const mk = JSON.parse(kk);
        return RG(mk) ? mk : {}
      },
      Xd = (kk, mk) => {
        tx(kk, ((Gk, Qk) => {
          const hk = DJ(Qk);
          hk && "event" !== hk.exposure || {}.hasOwnProperty.call(mk, Qk) || delete kk[Qk]
        }))
      };
    var Ud = class {
      constructor(kk, mk) {
        let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !kk.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = kk, this._ownsSplitStorage = Gk, this.props = {}, this._campaign_params_url = void 0, this._name = (kk => {
            let mk = "";
            return kk.token && (mk = kk.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), kk.persistence_name ? "ph_" + kk.persistence_name : "ph_" + mk + "_posthog"
          })(kk), this._disabled = kk.disable_persistence || !!mk, this.SGk = this._buildStorage(kk), this._splitStorage = this._resolveSplitStorage(kk), this.load(Qk), this._markLoadedCrossTabFeatureFlagChangesPending(), kk.debug && Ox.info("Persistence loaded", kk.persistence, qh({}, this.props)), this.update_config(kk, kk, mk), this.save(), rm) {
          const kk = () => this.flush();
          Fx(rm, "beforeunload", kk, {
            capture: !1
          }), Fx(rm, "pagehide", kk, {
            capture: !1
          }), this._onStorage = kk => {
            if (this._splitStorageEligible && (!kk.storageArea || kk.storageArea === (null == rm ? void 0 : rm.localStorage)) && kk.key)
              if (kk.key !== this._name) {
                if (this._splitStorage) {
                  const mk = vJ.find((mk => kk.key === this._groupEntryName(mk)));
                  mk && this._syncCrossTabFeatureFlagProperties(kk.key, mk)
                }
              } else this._syncCrossTabFeatureFlagProperties(kk.key, Jd)
          }, Fx(rm, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(kk) {
        Object.entries(kk).forEach((kk => {
          let [mk, Gk] = kk;
          const Qk = this._pendingCrossTabFeatureFlagChanges.get(mk);
          if (!Zd(mk) || !0 === Qk) return;
          if (!0 === Gk) return void this._setCrossTabFeatureFlagChangesPending(mk, !0);
          const hk = new Set(Qk || []);
          Gk.forEach((kk => hk.add(kk))), hk.size && this._setCrossTabFeatureFlagChangesPending(mk, hk)
        }))
      }
      onCrossTabFeatureFlagChange(kk) {
        return this._crossTabFeatureFlagHandlers.add(kk), () => this._crossTabFeatureFlagHandlers.delete(kk)
      }
      destroy() {
        this._onStorage && rm && (rm.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(kk, mk) {
        let Gk, Qk, hk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Qk = jH._get(kk), TG(Qk)) {
            const kk = this._slotWriteState(mk);
            return kk.storageValue = null, mk !== Jd && (kk.persisted = !1), !1
          }
          Gk = ed(Qk)
        } catch (kk) {
          return !1
        }
        const ck = mk === Jd ? Gk : jH._parse(this._name);
        if (ck && this._hasCrossTabFeatureFlagIdentityMismatch(ck)) return !1;
        const xk = this._mergeCrossTabFeatureFlagProperties(Gk, mk, hk);
        return mk === Jd && this._splitStorage && !nd(this._partitionProps().main, Gk) || this._rememberCrossTabStorageFingerprint(Gk, mk, !0, Qk), xk
      }
      _hasCrossTabFeatureFlagIdentityMismatch(kk) {
        const mk = this.props[Pk],
          Gk = kk[Pk];
        return !LG(mk) && !LG(Gk) && mk !== Gk
      }
      _rememberCrossTabStorageFingerprint(kk, mk, Gk, Qk) {
        const hk = this._slotWriteState(mk);
        hk.storageValue = Qk, mk !== Jd && (hk.persisted = Gk);
        try {
          hk.fingerprint = this._entryFingerprint(kk, mk)
        } catch (kk) {
          hk.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(kk, mk, Gk) {
        let Qk = !1;
        return dd.forEach((Gk => {
          var hk;
          const ck = null === (hk = DJ(Gk)) || void 0 === hk ? void 0 : hk.storageGroup;
          if (mk === Jd && this._splitStorage && ck || mk !== Jd && ck !== mk) return;
          const xk = Gk in kk,
            Hk = this._mergePendingCrossTabFeatureFlagChanges(Gk, xk ? kk[Gk] : void 0),
            Jk = this._pendingCrossTabFeatureFlagChanges.has(Gk) ? Gk in this.props : xk;
          Jk === Gk in this.props && nd(Hk, this.props[Gk]) || (Jk ? this._setProp(Gk, Hk, !1) : this._deleteProp(Gk, !1), Qk = !0)
        })), Qk && Gk && this._crossTabFeatureFlagHandlers.forEach((kk => kk())), Qk
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const kk = jH._get(this._name),
            mk = this._slotWriteState(Jd);
          let Gk, Qk = !1,
            hk = !1;
          if (kk !== mk.storageValue)
            if (TG(kk)) mk.storageValue = null;
            else {
              if (Gk = ed(kk), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Gk), this._crossTabFeatureFlagIdentityMismatch) return !1;
              hk = this._mergeCrossTabFeatureFlagProperties(Gk, Jd, !1), !this._splitStorage || nd(this._partitionProps().main, Gk) ? this._rememberCrossTabStorageFingerprint(Gk, Jd, !0, kk) : mk.storageValue = kk, Qk = !0
            } return this._splitStorage && vJ.forEach((kk => {
            const mk = jH._get(this._groupEntryName(kk)),
              ck = this._slotWriteState(kk),
              xk = Gk || {},
              Hk = Qk && dd.some((mk => {
                var Gk;
                return (null === (Gk = DJ(mk)) || void 0 === Gk ? void 0 : Gk.storageGroup) === kk && mk in xk
              }));
            if (mk === ck.storageValue && !Hk) return;
            if (TG(mk)) return ck.storageValue = null, ck.persisted = !1, void(Hk && (hk = this._mergeCrossTabFeatureFlagProperties(xk, kk, !1) || hk));
            const Jk = ed(mk);
            hk = this._mergeCrossTabFeatureFlagProperties(Jk, kk, !1) || hk, this._rememberCrossTabStorageFingerprint(Jk, kk, !0, mk)
          })), hk
        } catch (Qk) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(kk, mk) {
        this._pendingCrossTabFeatureFlagChanges.set(kk, mk);
        const Gk = DJ(kk);
        (null == Gk ? void 0 : Gk.volatile) || (this._slotWriteState((this._splitStorage ? null == Gk ? void 0 : Gk.storageGroup : void 0) || Jd).fingerprint = void 0, this._markGroupDirty(kk))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        dd.forEach((kk => this._pendingCrossTabFeatureFlagChanges.set(kk, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const kk = jH._get(this._name),
            mk = ed(kk);
          this._slotWriteState(Jd).storageValue = kk, dd.forEach((kk => {
            var Gk;
            const Qk = this._splitStorage ? null === (Gk = DJ(kk)) || void 0 === Gk ? void 0 : Gk.storageGroup : void 0,
              hk = Qk ? jH._get(this._groupEntryName(Qk)) : null;
            if (Qk) {
              const kk = this._slotWriteState(Qk);
              kk.storageValue = hk, kk.persisted = !TG(hk)
            }
            const ck = Qk && !TG(hk) ? ed(hk) : mk;
            kk in this.props ? this._markPendingCrossTabFeatureFlagChanges(kk, ck[kk], this.props[kk]) : kk in ck && this._setCrossTabFeatureFlagChangesPending(kk, !0)
          }))
        } catch (Qk) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(kk, mk) {
        const Gk = this._pendingCrossTabFeatureFlagChanges.get(kk);
        if (!Gk) return mk;
        if (!0 === Gk) return this.props[kk];
        if ("$active_feature_flags" === kk) {
          const Qk = new Set(CG(mk) ? mk : []),
            hk = new Set(CG(this.props[kk]) ? this.props[kk] : []);
          return Gk.forEach((kk => hk.has(kk) ? Qk.add(kk) : Qk.delete(kk))), Array.from(Qk)
        }
        const Qk = RG(mk) ? qh({}, mk) : {},
          hk = RG(this.props[kk]) ? this.props[kk] : {};
        return Gk.forEach((kk => {
          kk in hk ? Qk[kk] = hk[kk] : delete Qk[kk]
        })), Qk
      }
      _markPendingCrossTabFeatureFlagChanges(kk, mk, Gk) {
        if (!Zd(kk)) return;
        const Qk = this._pendingCrossTabFeatureFlagChanges.get(kk);
        if (!0 === Qk) return;
        let hk = mk;
        if (this._splitStorageEligible) try {
          var ck;
          const mk = this._splitStorage ? null === (ck = DJ(kk)) || void 0 === ck ? void 0 : ck.storageGroup : void 0,
            Gk = mk ? this._groupEntryName(mk) : this._name;
          hk = ed(jH._get(Gk))[kk]
        } catch (kk) {}
        const xk = new Set(Qk || []);
        if ("$active_feature_flags" === kk) {
          if (!LG(mk) && !CG(mk) || !LG(hk) && !CG(hk) || !CG(Gk)) return void this._setCrossTabFeatureFlagChangesPending(kk, !0);
          const Qk = new Set(mk || []),
            ck = new Set(hk || []),
            Hk = new Set(Gk);
          new Set([...Qk, ...Hk]).forEach((kk => {
            Qk.has(kk) !== Hk.has(kk) && xk.add(kk)
          })), xk.forEach((kk => {
            ck.has(kk) === Hk.has(kk) && xk.delete(kk)
          }))
        } else {
          if (!RG(Gk)) return void(nd(hk, Gk) ? this._pendingCrossTabFeatureFlagChanges.delete(kk) : this._setCrossTabFeatureFlagChangesPending(kk, !0));
          {
            if (!LG(mk) && !RG(mk) || LG(mk) && PG(Gk) && LG(hk)) return void this._setCrossTabFeatureFlagChangesPending(kk, !0);
            const Qk = RG(mk) ? mk : {},
              ck = RG(hk) ? hk : {};
            new Set([...Object.keys(Qk), ...Object.keys(Gk)]).forEach((kk => {
              kk in Qk == kk in Gk && nd(Qk[kk], Gk[kk]) || xk.add(kk)
            })), xk.forEach((kk => {
              kk in ck == kk in Gk && nd(ck[kk], Gk[kk]) && xk.delete(kk)
            }))
          }
        }
        xk.size ? this._setCrossTabFeatureFlagChangesPending(kk, xk) : this._pendingCrossTabFeatureFlagChanges.delete(kk)
      }
      _saveDebounceMs() {
        var kk;
        const mk = null === (kk = this._config) || void 0 === kk ? void 0 : kk.persistence_save_debounce_ms;
        return SG(mk) && mk > 0 ? mk : 0
      }
      _rememberCurrentCookieProperties(kk) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (kk) try {
            const mk = gH(kk, this._config.cookie_persisted_properties || []),
              Gk = pH(mk, this._config.cookie_persisted_properties || []),
              Qk = JSON.stringify(mk) + "|" + JSON.stringify(Gk),
              hk = dH._get(this._name) || void 0;
            hk && CH(this._name, hk) === Qk && (this._lastSeenCookiePropertiesFingerprint = Qk, this._lastSeenMainCookieValue = hk)
          } catch (kk) {} else try {
            const kk = dH._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = kk ? CH(this._name, kk) : void 0, this._lastSeenMainCookieValue = kk
          } catch (kk) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(kk) {
        let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Gk || this._cookieSyncSuppressed || !kk.cookieWinsOnConflict || "localstorage+cookie" !== kk.persistence.toLowerCase()) return !1;
        try {
          mk = dH._get(this._name) || void 0
        } catch (kk) {}
        if (!mk || mk === this._lastSeenMainCookieValue) return !1;
        const Qk = CH(this._name, mk);
        let hk;
        try {
          hk = UH(JSON.parse(mk))
        } catch (kk) {
          return !1
        }
        if ((dH._get(this._name) || void 0) !== mk) return !1;
        this._lastSeenCookiePropertiesFingerprint = Qk, this._lastSeenMainCookieValue = mk;
        const ck = qH(this._name, mk),
          xk = [...nH, ...ck.properties],
          Mk = {};
        if (Object.keys(hk).forEach((kk => {
            const mk = hk[kk];
            (LG(mk) || TG(mk) || "" === mk || "$user_state" === kk && "anonymous" !== mk && "identified" !== mk) && (Mk[kk] = !0, delete hk[kk])
          })), PG(hk)) return !1;
        const gk = "distinct_id" in hk || "anonymous" === hk.$user_state || "identified" === hk.$user_state,
          pk = this.props,
          qk = pk[Pk],
          Ck = pk[pm],
          Rk = Bx({}, pk);
        [...nH, ...kk.cookie_persisted_properties || []].forEach((kk => {
          if (-1 !== xk.indexOf(kk) && !(kk in hk) && !Mk[kk] && (gk || "distinct_id" !== kk && "$user_state" !== kk)) {
            const mk = Rk[kk];
            (ck.isValid || -1 === nH.indexOf(kk) || !1 !== mk && 0 !== mk) && delete Rk[kk]
          }
        })), this.props = Bx(Rk, hk), dd.forEach((kk => {
          const mk = kk in this.props;
          kk in pk === mk && nd(pk[kk], this.props[kk]) || (mk ? this._markPendingCrossTabFeatureFlagChanges(kk, pk[kk], this.props[kk]) : this._setCrossTabFeatureFlagChangesPending(kk, !0))
        })), !gk || "$user_state" in hk || "$user_state" in this.props || this._setProp(pm, Nm);
        const Lk = this.props[Pk],
          ik = this.props[pm];
        return !gk || Lk === qk && ik === Ck || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, LH._set(xd(this._name), !0), this._deleteProp(Xk), this._deleteProp(Hk), this._deleteProp(nk), this._deleteProp(Jk), this._deleteProp(lk), this._deleteProp(jk), this._deleteProp(Zk), this._deleteProp(dk), this._deleteProp(Uk), "anonymous" !== ik || "identified" !== Ck && "anonymous" !== hk.$user_state && (LG(qk) || Lk === qk) || (Xd(this.props, hk), this._deleteProp(ek)), "identified" === ik ? this.props.$user_id = Lk : delete this.props.$user_id, this._deleteProp(Ik)), !0
      }
      consumeCookieIdentityChange() {
        const kk = xd(this._name),
          mk = this._cookieIdentityChangePending || !!LH._get(kk);
        return this._cookieIdentityChangePending = !1, mk && LH._remove(kk), mk
      }
      _beginCookieSyncSuppression() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !kk || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (LG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Jd], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          kk ? this._publishSuppressedCookieSnapshot() : LG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(kk) {
        -1 === cd.indexOf(kk.persistence.toLowerCase()) && (Ox.critical("Unknown persistence type " + kk.persistence + "; falling back to localStorage+cookie"), kk.persistence = "localStorage+cookie");
        const mk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Qk = [...nH, ...kk];
          return qh(qh({}, jH), {}, {
            _parse(kk) {
              try {
                let ck, xk = {};
                try {
                  ck = dH._get(kk) || void 0, xk = ck ? UH(JSON.parse(ck)) : {}
                } catch (kk) {}
                const Hk = JSON.parse(jH._get(kk) || "{}");
                let Jk;
                if (mk) {
                  const mk = qH(kk, ck),
                    Gk = [...nH, ...mk.properties],
                    dk = {};
                  Object.keys(xk).forEach((kk => {
                    const mk = xk[kk];
                    TG(mk) || "" === mk || "$user_state" === kk && "anonymous" !== mk && "identified" !== mk || (dk[kk] = mk)
                  }));
                  const Zk = "distinct_id" in dk || "anonymous" === dk.$user_state || "identified" === dk.$user_state;
                  if (Object.keys(dk).length > 0) {
                    var hk;
                    const kk = Hk[Pk],
                      ck = null !== (hk = Hk.$user_state) && void 0 !== hk ? hk : Nm;
                    Qk.forEach((kk => {
                      if (-1 !== Gk.indexOf(kk) && !(kk in xk) && (Zk || "distinct_id" !== kk && "$user_state" !== kk)) {
                        const Gk = Hk[kk];
                        (mk.isValid || -1 === nH.indexOf(kk) || !1 !== Gk && 0 !== Gk) && delete Hk[kk]
                      }
                    })), !Zk || "$user_state" in xk || "$user_state" in Hk || (Hk[pm] = Nm), !Zk || ("distinct_id" in dk ? dk[Pk] : Hk[Pk]) === kk && ("$user_state" in dk ? dk[pm] : Hk[pm]) === ck || (MH.forEach((kk => delete Hk[kk])), "identified" === dk.$user_state && "distinct_id" in dk ? Hk.$user_id = dk[Pk] : delete Hk.$user_id, "identified" !== dk.$user_state && (delete Hk[xm], delete Hk[ek]), delete Hk.__alias)
                  }
                  Jk = Bx(Hk, dk)
                } else Jk = Bx(xk, Hk);
                return Gk() || jH._set(kk, Jk), Jk
              } catch (kk) {}
              return null
            },
            _set(Gk, Qk, hk, ck, xk, Hk) {
              const Jk = jH._set(Gk, Qk, void 0, void 0, Hk);
              try {
                const dk = gH(Qk, kk);
                if (Object.keys(dk).length) {
                  if (mk) {
                    const mk = eH(Gk),
                      Zk = pH(dk, kk);
                    if (dH._set(mk, Zk, hk, ck, xk, Hk), dH._get(mk) !== JSON.stringify(Zk)) {
                      dH._remove(mk, ck);
                      const kk = gH(Qk);
                      return dH._set(Gk, kk, hk, ck, xk, Hk), Jk
                    }
                  }
                  dH._set(Gk, dk, hk, ck, xk, Hk)
                }
              } catch (kk) {
                jH._error(kk)
              }
              return Jk
            },
            _remove(kk, mk) {
              try {
                null == rm || rm.localStorage.removeItem(kk), dH._remove(kk, mk), dH._remove(eH(kk), mk)
              } catch (kk) {
                jH._error(kk)
              }
            }
          })
        }(kk.cookie_persisted_properties || [], kk.cookieWinsOnConflict, (() => !!this._disabled));
        let Gk, Qk = !1,
          hk = !1;
        const ck = kk.persistence.toLowerCase();
        return "localstorage" === ck && jH._is_supported() ? (Gk = jH, hk = !0) : "localstorage+cookie" === ck && mk._is_supported() ? (Gk = mk, hk = !0, Qk = !0) : "sessionstorage" === ck && LH._is_supported() ? Gk = LH : "memory" === ck ? Gk = RH : "cookie" === ck && dH._is_supported() ? (Gk = dH, Qk = !0) : mk._is_supported() ? (Gk = mk, hk = !0, Qk = !0) : dH._is_supported() ? (Gk = dH, Qk = !0) : Gk = RH, this._splitStorageEligible = hk, this._storesIdentityInCookie = Qk, Gk
      }
      _groupEntryName(kk) {
        return `${this._name}__${kk}`
      }
      _resolveSplitStorage(kk) {
        return this._splitStorageEligible && !!kk.split_storage
      }
      properties() {
        const kk = {};
        return tx(this.props, ((mk, Gk) => {
          const Qk = DJ(Gk);
          if (!Qk || "event" === Qk.exposure) {
            var hk;
            if (null == Qk || null === (hk = Qk.shouldSkipFromEventProperties) || void 0 === hk ? void 0 : hk.call(Qk, mk)) return;
            kk[Gk] = mk
          }
        })), kk
      }
      load() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !kk) return;
        const mk = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Gk = mk ? jH._parse(this._name) : null;
        let Qk = {};
        if (mk) try {
          Qk = UH(dH._parse(this._name)), tx(Qk, ((kk, mk) => {
            (LG(kk) || TG(kk) || "" === kk) && delete Qk[mk]
          }))
        } catch (kk) {}
        const hk = this.SGk._parse(this._name);
        if (hk && (this.props = Bx({}, hk)), this._splitStorage && this._loadGroupEntries(), mk && hk) {
          var ck, xk;
          const kk = null == Gk ? void 0 : Gk[Pk],
            mk = null !== (ck = null == Gk ? void 0 : Gk.$user_state) && void 0 !== ck ? ck : Nm,
            Hk = hk[Pk],
            Jk = null !== (xk = hk.$user_state) && void 0 !== xk ? xk : Nm;
          if (Hk !== kk || Jk !== mk) {
            this._cookieIdentityChangePending = !0, this._disabled || LH._set(xd(this._name), !0);
            const Gk = Bx({}, this.props);
            MH.forEach((kk => delete Gk[kk])), "anonymous" !== Jk || "identified" !== mk && "anonymous" !== Qk.$user_state && (LG(kk) || Hk === kk) || (Xd(Gk, Qk), delete Gk[ek]), this.props = Gk;
            const hk = new Set;
            MH.forEach((kk => {
              var mk;
              const Gk = null === (mk = DJ(kk)) || void 0 === mk ? void 0 : mk.storageGroup;
              Gk && hk.add(Gk)
            })), hk.forEach((kk => {
              if (this._disabled) return;
              const mk = {};
              tx(this.props, ((Gk, Qk) => {
                var hk;
                (null === (hk = DJ(Qk)) || void 0 === hk ? void 0 : hk.storageGroup) === kk && (mk[Qk] = Gk)
              })), PG(mk) ? (jH._remove(this._groupEntryName(kk)), this._slotState[kk] = {}) : jH._set(this._groupEntryName(kk), mk) && (this._slotState[kk] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(mk, kk)
              })
            }))
          }
        }
        LH._get(xd(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const kk of vJ) {
          const mk = jH._parse(this._groupEntryName(kk));
          if (mk && !PG(mk)) {
            const Gk = this._slotWriteState(kk);
            Gk.persisted = !0, this._mainCarriesGroupKey(kk) || (Gk.fingerprint = this._entryFingerprint(mk, kk)), this._groupEntryIsStale(kk, mk) || Bx(this.props, mk)
          }
        }
      }
      _mainCarriesGroupKey(kk) {
        return Object.keys(this.props).some((mk => {
          var Gk;
          return (null === (Gk = DJ(mk)) || void 0 === Gk ? void 0 : Gk.storageGroup) === kk
        }))
      }
      _groupEntryIsStale(kk, mk) {
        const Gk = hd[kk];
        if (!Gk) return !1;
        const Qk = mk[Gk],
          hk = this.props[Gk];
        return SG(Qk) && SG(hk) && hk > Qk
      }
      refreshKey(kk) {
        var mk;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(kk)) return;
        const Gk = this._splitStorage ? null === (mk = DJ(kk)) || void 0 === mk ? void 0 : mk.storageGroup : void 0,
          Qk = Gk ? jH._parse(this._groupEntryName(Gk)) : this.SGk._parse(this._name);
        if (Qk && kk in Qk) this._setProp(kk, Qk[kk], !1);
        else {
          if (Gk) {
            const mk = this.SGk._parse(this._name);
            if (mk && kk in mk) return void this._setProp(kk, mk[kk], !1)
          }
          this._deleteProp(kk, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const kk = this._saveDebounceMs();
        kk > 0 ? LG(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), kk)) : this._writeNow()
      }
      flush() {
        LG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !kk) return;
        kk || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || jd.forEach((kk => this.refreshKey(kk))));
        const mk = !kk && !this._storageMigrationInProgress;
        mk || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Gk = !!mk && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Ox.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Gk && this._crossTabFeatureFlagHandlers.forEach((kk => kk())));
        const Qk = this._writeEntry(this.SGk, this._name, this.props, Jd);
        "written" === Qk && this._rememberCurrentCookieProperties(this.props), "failed" !== Qk && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Gk && this._crossTabFeatureFlagHandlers.forEach((kk => kk()))
      }
      _writeNowSplit() {
        const {
          main: kk,
          groups: mk
        } = this._partitionProps(), Gk = this._writeEntry(this.SGk, this._name, kk, Jd);
        "written" === Gk && this._rememberCurrentCookieProperties(kk), "failed" !== Gk && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), dd.forEach((kk => {
          var mk;
          (null === (mk = DJ(kk)) || void 0 === mk ? void 0 : mk.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(kk)
        })));
        for (const hk of vJ) {
          var Qk;
          const kk = mk[hk];
          if (PG(kk) && !(null === (Qk = this._slotState[hk]) || void 0 === Qk ? void 0 : Qk.persisted)) {
            dd.forEach((kk => {
              var mk;
              (null === (mk = DJ(kk)) || void 0 === mk ? void 0 : mk.storageGroup) === hk && this._pendingCrossTabFeatureFlagChanges.delete(kk)
            }));
            continue
          }
          const Gk = this._writeEntry(jH, this._groupEntryName(hk), kk, hk);
          "failed" !== Gk && dd.forEach((kk => {
            const mk = DJ(kk);
            (null == mk ? void 0 : mk.storageGroup) !== hk || "written" !== Gk && mk.volatile || this._pendingCrossTabFeatureFlagChanges.delete(kk)
          }))
        }
      }
      _partitionProps() {
        const kk = {},
          mk = {
            flags: {},
            surveys: {}
          };
        return tx(this.props, ((Gk, Qk) => {
          var hk;
          const ck = null === (hk = DJ(Qk)) || void 0 === hk ? void 0 : hk.storageGroup;
          ck ? mk[ck][Qk] = Gk : kk[Qk] = Gk
        })), {
          main: kk,
          groups: mk
        }
      }
      _entryFingerprint(kk, mk) {
        if (mk === Jd) return JSON.stringify(kk) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Gk = {};
        return tx(kk, ((kk, mk) => {
          var Qk;
          Gk[mk] = (null === (Qk = DJ(mk)) || void 0 === Qk ? void 0 : Qk.volatile) ? "__volatile__" : kk
        })), JSON.stringify(Gk)
      }
      _writeEntry(kk, mk, Gk, Qk) {
        const hk = this._slotWriteState(Qk);
        if (Qk !== Jd && !hk.kE && !LG(hk.fingerprint)) return "skipped";
        let ck;
        try {
          if (ck = this._entryFingerprint(Gk, Qk), ck === hk.fingerprint) return hk.kE = !1, "skipped"
        } catch (kk) {
          ck = void 0
        }
        return kk._set(mk, Gk, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (hk.kE = !1, Qk !== Jd && (hk.persisted = !0), LG(ck) || (hk.fingerprint = ck), this._splitStorageEligible && (hk.storageValue = jH._get(mk)), "written") : (this._config.debug && Ox.warn(`failed to persist storage entry "${mk}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: kk = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), LG(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.SGk._remove(this._name, !1), this.SGk._remove(this._name, !0), !kk && this._ownsSplitStorage)
          for (const mk of vJ) jH._remove(this._groupEntryName(mk));
        kk ? delete this._slotState[Jd] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(kk, mk, Gk) {
        if (RG(kk)) {
          this.syncCookieProperties(), LG(mk) && (mk = "None"), this._expire_days = LG(Gk) ? this._default_expiry : Gk;
          let Qk = !1;
          if (tx(kk, ((kk, Gk) => {
              this.props.hasOwnProperty(Gk) && this.props[Gk] !== mk || (this._setProp(Gk, kk), Qk = !0)
            })), Qk) return this.save(), !0
        }
        return !1
      }
      register(kk, mk) {
        if (RG(kk)) {
          this.syncCookieProperties(), this._expire_days = LG(mk) ? this._default_expiry : mk;
          let Gk = !1;
          if (tx(kk, ((mk, Qk) => {
              kk.hasOwnProperty(Qk) && (this.props[Qk] !== mk || RG(mk) || CG(mk)) && (this._setProp(Qk, mk), Gk = !0)
            })), Gk) return this.save(), !0
        }
        return !1
      }
      unregister(kk) {
        this.syncCookieProperties();
        const mk = "string" == typeof kk ? [kk] : kk;
        let Gk = !1;
        for (const Qk of mk) Qk in this.props && (this._deleteProp(Qk), Gk = !0);
        Gk && this.save()
      }
      update_campaign_params() {
        const kk = null == mG ? void 0 : mG.URL;
        if (kk === this._campaign_params_url) return;
        const mk = AJ(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Gk = !PG(Vx(mk));
        return Gk && this.register(mk), this._campaign_params_url = kk, Gk ? mk : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const kk = null == mG ? void 0 : mG.referrer;
          return kk ? FJ(kk) : {}
        }())
      }
      update_referrer_info() {
        var kk;
        this.register_once({
          $referrer: kd(),
          $referring_domain: (null == mG ? void 0 : mG.referrer) && (null === (kk = KJ(mG.referrer)) || void 0 === kk ? void 0 : kk.host) || sJ
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const kk = md(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Pm]: this._storesIdentityInCookie ? {
            r: Hd(kk.r),
            u: kk.u ? Hd(kk.u) : void 0
          } : kk
        }, void 0)
      }
      get_initial_props() {
        const kk = {};
        tx([Rm, om], (mk => {
          const Gk = this.props[mk];
          Gk && tx(Gk, (function(mk, Gk) {
            kk["$initial_" + UG(Gk)] = mk
          }))
        }));
        const mk = this.props[Pm];
        if (mk) {
          const Gk = function(kk) {
            const mk = Gd(kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Gk = {};
            return tx(mk, (function(kk, mk) {
              Gk[`$initial_${UG(mk)}`] = kk
            })), Gk
          }(mk, this._config.disable_capture_url_hashes);
          Bx(kk, Gk)
        }
        return kk
      }
      safe_merge(kk) {
        return tx(this.props, (function(mk, Gk) {
          Gk in kk || (kk[Gk] = mk)
        })), kk
      }
      update_config(kk, mk, Gk) {
        const Qk = kk.persistence !== mk.persistence,
          hk = !((kk, mk) => {
            if (kk.length !== mk.length) return !1;
            const Gk = [...kk].sort(),
              Qk = [...mk].sort();
            return Gk.every(((kk, mk) => kk === Qk[mk]))
          })(kk.cookie_persisted_properties || [], mk.cookie_persisted_properties || []),
          ck = Qk || hk,
          xk = kk.cookieWinsOnConflict !== mk.cookieWinsOnConflict,
          Hk = kk.disable_persistence || !!Gk,
          Jk = !!this._disabled && !Hk;
        Hk || this._syncCookieProperties(mk, Jk), this._config = kk, !Hk && (Qk || hk || xk) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(qh(qh({}, kk), {}, {
          cookie_persisted_properties: mk.cookie_persisted_properties
        }), Jk));
        const dk = ck || xk ? this._buildStorage(kk) : this.SGk;
        this._truncateExistingPersonInfoForCookie();
        const Zk = this._resolveSplitStorage(kk),
          jk = ck || Zk !== this._splitStorage,
          Mk = !Hk && (jk || kk.cross_subdomain_cookie !== this._cross_subdomain || kk.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Jk);
        this._storageMigrationInProgress = jk;
        try {
          if (this._default_expiry = this._expire_days = kk.cookie_expiration, this.set_disabled(Hk), this.set_cross_subdomain(kk.cross_subdomain_cookie), this.set_secure(kk.secure_cookie), jk) {
            const kk = this.props;
            this.clear(), this.SGk = dk, this._splitStorage = Zk, this.props = kk, this.save()
          } else xk && (this.SGk = dk, Hk || (delete this._slotState[Jd], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Mk && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const kk = this.props[Pm];
        if (!this._storesIdentityInCookie || !RG(kk) || "string" != typeof kk.r) return;
        const mk = Hd(kk.r),
          Gk = "string" == typeof kk.u ? Hd(kk.u) : kk.u;
        mk === kk.r && Gk === kk.u || this._setProp(Pm, qh(qh({}, kk), {}, {
          r: mk,
          u: Gk
        }))
      }
      set_disabled(kk) {
        this._disabled = kk, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(kk) {
        kk !== this._cross_subdomain && (this._cross_subdomain = kk, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(kk) {
        kk !== this._secure && (this._secure = kk, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(kk, mk) {
        const Gk = this.props.__timers || {};
        Gk[kk] = mk, this._setProp(ak, Gk), this.save()
      }
      remove_event_timer(kk) {
        const mk = this.props.__timers || {},
          Gk = mk[kk];
        return LG(Gk) || (delete mk[kk], this._setProp(ak, mk), this.save()), Gk
      }
      get_property(kk) {
        return this.props[kk]
      }
      set_property(kk, mk) {
        this._setProp(kk, mk), this.save()
      }
      _setProp(kk, mk) {
        let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Qk;
        const hk = this.props[kk];
        this.props[kk] = mk, Gk && ("distinct_id" !== kk && "$user_state" !== kk || hk === mk || (this._localIdentityChangePending = !0), Md(kk) && !nd(hk, mk) && this._metaIdentifierChangePending.add(kk), this._markPendingCrossTabFeatureFlagChanges(kk, hk, mk), (null === (Qk = DJ(kk)) || void 0 === Qk ? void 0 : Qk.volatile) || this._markGroupDirty(kk))
      }
      _deleteProp(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[kk], mk && (Zd(kk) && this._setCrossTabFeatureFlagChangesPending(kk, !0), Md(kk) && this._metaIdentifierChangePending.add(kk), this._markGroupDirty(kk))
      }
      _markGroupDirty(kk) {
        var mk;
        const Gk = null === (mk = DJ(kk)) || void 0 === mk ? void 0 : mk.storageGroup;
        Gk && (this._slotWriteState(Gk).kE = !0)
      }
      _slotWriteState(kk) {
        return this._slotState[kk] || (this._slotState[kk] = {})
      }
    };
    const gd = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      ld = "events",
      pd = "cancelEvents",
      qd = "popover",
      Cd = "api",
      od = "widget",
      Rd = "survey shown",
      Pd = "survey dismissed",
      Ld = "survey sent",
      Id = "$survey_id",
      Td = "$survey_iteration",
      vd = "$survey_last_seen_date",
      Sd = "popover",
      ud = "inline";

    function Dd(kk) {
      let mk = !0;
      return {
        dispose() {
          if (mk) {
            mk = !1;
            const Gk = kk();
            Gk && oG(Gk.then) && Gk.then(void 0, (() => {}))
          }
        }
      }
    }
    const wd = "product tour shown",
      Ed = "$product_tour_last_seen_date",
      Yd = "$product_tour_type",
      Od = Kx("[RateLimiter]");
    var Kd = class {
      constructor(kk) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = kk => {
          const mk = kk.text;
          if (mk && mk.length) try {
            (JSON.parse(mk).quota_limited || []).forEach((kk => {
              Od.info(`${kk||"events"} is quota limited.`), this.serverLimits[kk] = (new Date).getTime() + 6e4
            }))
          } catch (kk) {
            return void Od.warn(`could not rate limit - continuing. Error: "${null==kk?void 0:kk.message}"`, {
              text: mk
            })
          }
        }, this.instance = kk, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var kk;
        return (null === (kk = this.instance.config.rate_limiting) || void 0 === kk ? void 0 : kk.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var kk;
        return Math.max((null === (kk = this.instance.config.rate_limiting) || void 0 === kk ? void 0 : kk.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var mk, Gk, Qk;
        const {
          captureEventsBurstLimit: hk,
          captureEventsPerSecond: ck
        } = this, xk = (new Date).getTime(), Hk = null !== (mk = null === (Gk = this.instance.persistence) || void 0 === Gk ? void 0 : Gk.get_property("$capture_rate_limit")) && void 0 !== mk ? mk : {
          tokens: hk,
          last: xk
        };
        Hk.tokens += (xk - Hk.last) / 1e3 * ck, Hk.last = xk, Hk.tokens > hk && (Hk.tokens = hk);
        const Jk = 1 > Hk.tokens;
        if (Jk || kk || (Hk.tokens = Math.max(0, Hk.tokens - 1)), Jk && !kk) {
          const kk = (SG(Hk.dropped) ? Hk.dropped : 0) + 1;
          Hk.dropped = kk, !this.lastEventRateLimited && this._captureWarning(kk) && (Hk.dropped = 0)
        }
        return this.lastEventRateLimited = Jk, null === (Qk = this.instance.persistence) || void 0 === Qk || Qk.set_property("$capture_rate_limit", Hk), {
          isRateLimited: Jk,
          remainingTokens: Hk.tokens
        }
      }
      _isPropertyAllowed(kk) {
        const mk = this.instance.config.property_denylist;
        return !CG(mk) || !mk.includes(kk)
      }
      _triggeringPage() {
        var kk;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == GG ? void 0 : GG.pathname)) return `${null!==(kk=GG.origin)&&void 0!==kk?kk:""}${GG.pathname}`
      }
      _captureWarning(kk) {
        var mk, Gk;
        const {
          captureEventsBurstLimit: Qk,
          captureEventsPerSecond: hk
        } = this, ck = this._triggeringPage(), xk = this._isPropertyAllowed("$session_id") ? null === (mk = (Gk = this.instance).get_session_id) || void 0 === mk ? void 0 : mk.call(Gk) : void 0, Hk = [`${kk} event(s) dropped since the last warning`, ck ? `triggered on ${ck}` : void 0, xk ? `session ${xk}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Hk}. Config is set to ${hk} events per second and ${Qk} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(kk) {
        const mk = this.serverLimits[kk || "events"] || !1;
        return !1 !== mk && (new Date).getTime() < mk
      }
    };
    const bd = Kx("[RemoteConfig]");
    var td = class {
      constructor(kk) {
        this._instance = kk
      }
      get remoteConfig() {
        var kk;
        return null === (kk = dG._POSTHOG_REMOTE_CONFIG) || void 0 === kk || null === (kk = kk[this._instance.config.token]) || void 0 === kk ? void 0 : kk.config
      }
      _loadRemoteConfigJs(kk) {
        var mk, Gk, Qk;
        (null === (mk = dG.__PosthogExtensions__) || void 0 === mk ? void 0 : mk.loadExternalDependency) ? null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Qk = Gk.loadExternalDependency) || void 0 === Qk || Qk.call(Gk, this._instance, "remote-config", (() => kk(this.remoteConfig))): kk()
      }
      _loadRemoteConfigJSON(kk) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: kk
        })
      }
      load() {
        try {
          if (this.remoteConfig) return bd.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void bd.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((kk => {
            if (!kk) return bd.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((kk => {
              this._onRemoteConfig(kk.json, kk)
            }));
            this._onRemoteConfig(kk)
          }))
        } catch (Qk) {
          bd.error("Error loading remote config", Qk), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(kk, mk) {
        !kk && mk && (0 === mk.statusCode ? mk.error || bd.warn("Failed to fetch remote config from PostHog.") : bd.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(kk ? {
            ok: !0,
            config: kk
          } : {
            ok: !1
          })
        } catch (kk) {
          bd.error("Error applying remote config", kk)
        }
        if (!1 !== (null == kk ? void 0 : kk.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Gk;
          null === (Gk = this._instance.featureFlags) || void 0 === Gk || Gk.ensureFlagsLoaded()
        } catch (kk) {
          bd.error("Error loading feature flags", kk)
        }
      }
    };
    var Bd = Uint8Array,
      Nd = Uint16Array,
      Wd = Uint32Array,
      Vd = new Bd([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      zd = new Bd([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Ad = new Bd([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      yd = function(kk, mk) {
        for (var Gk = new Nd(31), Qk = 0; 31 > Qk; ++Qk) Gk[Qk] = mk += 1 << kk[Qk - 1];
        var hk = new Wd(Gk[30]);
        for (Qk = 1; 30 > Qk; ++Qk)
          for (var ck = Gk[Qk]; Gk[Qk + 1] > ck; ++ck) hk[ck] = ck - Gk[Qk] << 5 | Qk;
        return [Gk, hk]
      },
      Fd = yd(Vd, 2),
      fd = Fd[1];
    Fd[0][28] = 258, fd[258] = 28;
    for (var rd = yd(zd, 0)[1], sd = new Nd(32768), kZ = 0; 32768 > kZ; ++kZ) {
      var mZ = (43690 & kZ) >>> 1 | (21845 & kZ) << 1;
      sd[kZ] = ((65280 & (mZ = (61680 & (mZ = (52428 & mZ) >>> 2 | (13107 & mZ) << 2)) >>> 4 | (3855 & mZ) << 4)) >>> 8 | (255 & mZ) << 8) >>> 1
    }
    var GZ = function(kk, mk, Gk) {
        for (var Qk = kk.length, hk = 0, ck = new Nd(mk); Qk > hk; ++hk) ++ck[kk[hk] - 1];
        var xk, Hk = new Nd(mk);
        for (hk = 0; mk > hk; ++hk) Hk[hk] = Hk[hk - 1] + ck[hk - 1] << 1;
        if (Gk) {
          xk = new Nd(1 << mk);
          var Jk = 15 - mk;
          for (hk = 0; Qk > hk; ++hk)
            if (kk[hk])
              for (var dk = hk << 4 | kk[hk], Zk = mk - kk[hk], jk = Hk[kk[hk] - 1]++ << Zk, Mk = jk | (1 << Zk) - 1; Mk >= jk; ++jk) xk[sd[jk] >>> Jk] = dk
        } else
          for (xk = new Nd(Qk), hk = 0; Qk > hk; ++hk) xk[hk] = sd[Hk[kk[hk] - 1]++] >>> 15 - kk[hk];
        return xk
      },
      QZ = new Bd(288);
    for (kZ = 0; 144 > kZ; ++kZ) QZ[kZ] = 8;
    for (kZ = 144; 256 > kZ; ++kZ) QZ[kZ] = 9;
    for (kZ = 256; 280 > kZ; ++kZ) QZ[kZ] = 7;
    for (kZ = 280; 288 > kZ; ++kZ) QZ[kZ] = 8;
    var hZ = new Bd(32);
    for (kZ = 0; 32 > kZ; ++kZ) hZ[kZ] = 5;
    var cZ = GZ(QZ, 9, 0),
      xZ = GZ(hZ, 5, 0),
      HZ = function(kk) {
        return (kk / 8 | 0) + (7 & kk && 1)
      },
      JZ = function(kk, mk, Gk) {
        (null == mk || 0 > mk) && (mk = 0), (null == Gk || Gk > kk.length) && (Gk = kk.length);
        var Qk = new(kk instanceof Nd ? Nd : kk instanceof Wd ? Wd : Bd)(Gk - mk);
        return Qk.set(kk.subarray(mk, Gk)), Qk
      },
      dZ = function(kk, mk, Gk) {
        var Qk = mk / 8 | 0;
        kk[Qk] |= Gk <<= 7 & mk, kk[Qk + 1] |= Gk >>> 8
      },
      ZZ = function(kk, mk, Gk) {
        var Qk = mk / 8 | 0;
        kk[Qk] |= Gk <<= 7 & mk, kk[Qk + 1] |= Gk >>> 8, kk[Qk + 2] |= Gk >>> 16
      },
      jZ = function(kk, mk) {
        for (var Gk = [], Qk = 0; kk.length > Qk; ++Qk) kk[Qk] && Gk.push({
          s: Qk,
          f: kk[Qk]
        });
        var hk = Gk.length,
          ck = Gk.slice();
        if (!hk) return [new Bd(0), 0];
        if (1 == hk) {
          var xk = new Bd(Gk[0].s + 1);
          return xk[Gk[0].s] = 1, [xk, 1]
        }
        Gk.sort((function(kk, mk) {
          return kk.f - mk.f
        })), Gk.push({
          s: -1,
          f: 25001
        });
        var Hk = Gk[0],
          Jk = Gk[1],
          dk = 0,
          Zk = 1,
          jk = 2;
        for (Gk[0] = {
            s: -1,
            f: Hk.f + Jk.f,
            l: Hk,
            r: Jk
          }; Zk != hk - 1;) Hk = Gk[Gk[jk].f > Gk[dk].f ? dk++ : jk++], Jk = Gk[dk != Zk && Gk[jk].f > Gk[dk].f ? dk++ : jk++], Gk[Zk++] = {
          s: -1,
          f: Hk.f + Jk.f,
          l: Hk,
          r: Jk
        };
        var Mk = ck[0].s;
        for (Qk = 1; hk > Qk; ++Qk) ck[Qk].s > Mk && (Mk = ck[Qk].s);
        var nk = new Nd(Mk + 1),
          ek = MZ(Gk[Zk - 1], nk, 0);
        if (ek > mk) {
          Qk = 0;
          var Xk = 0,
            Uk = ek - mk,
            gk = 1 << Uk;
          for (ck.sort((function(kk, mk) {
              return nk[mk.s] - nk[kk.s] || kk.f - mk.f
            })); hk > Qk; ++Qk) {
            var lk = ck[Qk].s;
            if (mk >= nk[lk]) break;
            Xk += gk - (1 << ek - nk[lk]), nk[lk] = mk
          }
          for (Xk >>>= Uk; Xk > 0;) {
            var pk = ck[Qk].s;
            mk > nk[pk] ? Xk -= 1 << mk - nk[pk]++ - 1 : ++Qk
          }
          for (; Qk >= 0 && Xk; --Qk) {
            var qk = ck[Qk].s;
            nk[qk] == mk && (--nk[qk], ++Xk)
          }
          ek = mk
        }
        return [new Bd(nk), ek]
      },
      MZ = function(kk, mk, Gk) {
        return -1 == kk.s ? Math.max(MZ(kk.l, mk, Gk + 1), MZ(kk.r, mk, Gk + 1)) : mk[kk.s] = Gk
      },
      nZ = function(kk) {
        for (var mk = kk.length; mk && !kk[--mk];);
        for (var Gk = new Nd(++mk), Qk = 0, hk = kk[0], ck = 1, xk = function(kk) {
            Gk[Qk++] = kk
          }, Hk = 1; mk >= Hk; ++Hk)
          if (kk[Hk] == hk && Hk != mk) ++ck;
          else {
            if (!hk && ck > 2) {
              for (; ck > 138; ck -= 138) xk(32754);
              ck > 2 && (xk(ck > 10 ? ck - 11 << 5 | 28690 : ck - 3 << 5 | 12305), ck = 0)
            } else if (ck > 3) {
              for (xk(hk), --ck; ck > 6; ck -= 6) xk(8304);
              ck > 2 && (xk(ck - 3 << 5 | 8208), ck = 0)
            }
            for (; ck--;) xk(hk);
            ck = 1, hk = kk[Hk]
          } return [Gk.subarray(0, Qk), mk]
      },
      eZ = function(kk, mk) {
        for (var Gk = 0, Qk = 0; mk.length > Qk; ++Qk) Gk += kk[Qk] * mk[Qk];
        return Gk
      },
      XZ = function(kk, mk, Gk) {
        var Qk = Gk.length,
          hk = HZ(mk + 2);
        kk[hk] = 255 & Qk, kk[hk + 1] = Qk >>> 8, kk[hk + 2] = 255 ^ kk[hk], kk[hk + 3] = 255 ^ kk[hk + 1];
        for (var ck = 0; Qk > ck; ++ck) kk[hk + ck + 4] = Gk[ck];
        return 8 * (hk + 4 + Qk)
      },
      UZ = function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk) {
        dZ(mk, Zk++, Gk), ++hk[256];
        for (var jk = jZ(hk, 15), Mk = jk[0], nk = jk[1], ek = jZ(ck, 15), Xk = ek[0], Uk = ek[1], gk = nZ(Mk), lk = gk[0], pk = gk[1], qk = nZ(Xk), Ck = qk[0], Rk = qk[1], Pk = new Nd(19), Lk = 0; lk.length > Lk; ++Lk) Pk[31 & lk[Lk]]++;
        for (Lk = 0; Ck.length > Lk; ++Lk) Pk[31 & Ck[Lk]]++;
        for (var ik = jZ(Pk, 7), Ik = ik[0], Tk = ik[1], vk = 19; vk > 4 && !Ik[Ad[vk - 1]]; --vk);
        var Sk, uk, Dk, ak, wk = dk + 5 << 3,
          Ek = eZ(hk, QZ) + eZ(ck, hZ) + xk,
          Yk = eZ(hk, Mk) + eZ(ck, Xk) + xk + 14 + 3 * vk + eZ(Pk, Ik) + (2 * Pk[16] + 3 * Pk[17] + 7 * Pk[18]);
        if (Ek >= wk && Yk >= wk) return XZ(mk, Zk, kk.subarray(Jk, Jk + dk));
        if (dZ(mk, Zk, 1 + (Ek > Yk)), Zk += 2, Ek > Yk) {
          Sk = GZ(Mk, nk, 0), uk = Mk, Dk = GZ(Xk, Uk, 0), ak = Xk;
          var Ok = GZ(Ik, Tk, 0);
          for (dZ(mk, Zk, pk - 257), dZ(mk, Zk + 5, Rk - 1), dZ(mk, Zk + 10, vk - 4), Zk += 14, Lk = 0; vk > Lk; ++Lk) dZ(mk, Zk + 3 * Lk, Ik[Ad[Lk]]);
          Zk += 3 * vk;
          for (var Kk = [lk, Ck], bk = 0; 2 > bk; ++bk) {
            var tk = Kk[bk];
            for (Lk = 0; tk.length > Lk; ++Lk) dZ(mk, Zk, Ok[Bk = 31 & tk[Lk]]), Zk += Ik[Bk], Bk > 15 && (dZ(mk, Zk, tk[Lk] >>> 5 & 127), Zk += tk[Lk] >>> 12)
          }
        } else Sk = cZ, uk = QZ, Dk = xZ, ak = hZ;
        for (Lk = 0; Hk > Lk; ++Lk)
          if (Qk[Lk] > 255) {
            var Bk;
            ZZ(mk, Zk, Sk[257 + (Bk = Qk[Lk] >>> 18 & 31)]), Zk += uk[Bk + 257], Bk > 7 && (dZ(mk, Zk, Qk[Lk] >>> 23 & 31), Zk += Vd[Bk]);
            var Nk = 31 & Qk[Lk];
            ZZ(mk, Zk, Dk[Nk]), Zk += ak[Nk], Nk > 3 && (ZZ(mk, Zk, Qk[Lk] >>> 5 & 8191), Zk += zd[Nk])
          } else ZZ(mk, Zk, Sk[Qk[Lk]]), Zk += uk[Qk[Lk]];
        return ZZ(mk, Zk, Sk[256]), Zk + uk[256]
      },
      gZ = new Wd([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      lZ = (new Bd(0), function() {
        for (var kk = new Wd(256), mk = 0; 256 > mk; ++mk) {
          for (var Gk = mk, Qk = 9; --Qk;) Gk = (1 & Gk && 3988292384) ^ Gk >>> 1;
          kk[mk] = Gk
        }
        return kk
      }()),
      pZ = function(kk, mk, Gk) {
        for (; Gk; ++mk) kk[mk] = Gk, Gk >>>= 8
      };
    const qZ = !!hG || !!QG,
      CZ = new WeakMap,
      oZ = "text/plain";
    let RZ = 0,
      PZ = !1;
    const LZ = (kk, mk) => {
        const [Gk, Qk] = kk.split("#"), [hk, ck] = Gk.split("?");
        if (!ck) return kk;
        const xk = ck.split("&").filter((kk => kk.split("=")[0] !== mk)).join("&");
        return `${hk}${xk?`?${xk}`:""}${Qk?`#${Qk}`:""}`
      },
      iZ = function(kk, mk) {
        let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Qk;
        const [hk, ck] = kk.split("?"), xk = qh({}, mk), Hk = null !== (Qk = null == ck ? void 0 : ck.split("&").map((kk => {
          var mk;
          const [Qk, hk] = kk.split("="), ck = Gk && null !== (mk = xk[Qk]) && void 0 !== mk ? mk : hk;
          return delete xk[Qk], `${Qk}=${ck}`
        }))) && void 0 !== Qk ? Qk : [], Jk = function(kk) {
          let mk, Gk, Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const hk = [];
          return tx(kk, (function(kk, Qk) {
            LG(kk) || LG(Qk) || "undefined" === Qk || (mk = encodeURIComponent((kk => kk instanceof File)(kk) ? kk.name : kk.toString()), Gk = encodeURIComponent(Qk), hk[hk.length] = Gk + "=" + mk)
          })), hk.join(Qk)
        }(xk);
        return Jk && Hk.push(Jk), Hk.length > 0 ? `${hk}?${Hk.join("&")}` : hk
      },
      IZ = kk => {
        if (kk._encodedBody) return kk._encodedBody;
        const {
          data: mk,
          compression: Gk
        } = kk;
        if (!mk) return;
        if (Gk === gd.GZipJS) {
          const kk = function(kk, mk) {
            void 0 === mk && (mk = {});
            var Gk = function() {
                var kk = 4294967295;
                return {
                  p(mk) {
                    for (var Gk = kk, Qk = 0; mk.length > Qk; ++Qk) Gk = lZ[255 & Gk ^ mk[Qk]] ^ Gk >>> 8;
                    kk = Gk
                  },
                  d: () => 4294967295 ^ kk
                }
              }(),
              Qk = kk.length;
            Gk.p(kk);
            var hk, ck, xk, Hk, Jk = (Hk = 10 + ((hk = mk).filename && hk.filename.length + 1 || 0), function(kk, mk, Gk, Qk, hk, ck) {
                var xk = kk.length,
                  Hk = new Bd(Qk + xk + 5 * (1 + Math.floor(xk / 7e3)) + 8),
                  Jk = Hk.subarray(Qk, Hk.length - 8),
                  dk = 0;
                if (!mk || 8 > xk)
                  for (var Zk = 0; xk >= Zk; Zk += 65535) {
                    var jk = Zk + 65535;
                    xk > jk ? dk = XZ(Jk, dk, kk.subarray(Zk, jk)) : (Jk[Zk] = ck, dk = XZ(Jk, dk, kk.subarray(Zk, xk)))
                  } else {
                    for (var Mk = gZ[mk - 1], nk = Mk >>> 13, ek = 8191 & Mk, Xk = (1 << Gk) - 1, Uk = new Nd(32768), gk = new Nd(Xk + 1), lk = Math.ceil(Gk / 3), pk = 2 * lk, qk = function(mk) {
                        return (kk[mk] ^ kk[mk + 1] << lk ^ kk[mk + 2] << pk) & Xk
                      }, Ck = new Wd(25e3), Rk = new Nd(288), Pk = new Nd(32), Lk = 0, ik = 0, Ik = (Zk = 0, 0), Tk = 0, vk = 0; xk > Zk; ++Zk) {
                      var Sk = qk(Zk),
                        uk = 32767 & Zk,
                        Dk = gk[Sk];
                      if (Uk[uk] = Dk, gk[Sk] = uk, Zk >= Tk) {
                        var ak = xk - Zk;
                        if ((Lk > 7e3 || Ik > 24576) && ak > 423) {
                          dk = UZ(kk, Jk, 0, Ck, Rk, Pk, ik, Ik, vk, Zk - vk, dk), Ik = Lk = ik = 0, vk = Zk;
                          for (var wk = 0; 286 > wk; ++wk) Rk[wk] = 0;
                          for (wk = 0; 30 > wk; ++wk) Pk[wk] = 0
                        }
                        var Ek = 2,
                          Yk = 0,
                          Ok = ek,
                          Kk = uk - Dk & 32767;
                        if (ak > 2 && Sk == qk(Zk - Kk))
                          for (var bk = Math.min(nk, ak) - 1, tk = Math.min(32767, Zk), Bk = Math.min(258, ak); tk >= Kk && --Ok && uk != Dk;) {
                            if (kk[Zk + Ek] == kk[Zk + Ek - Kk]) {
                              for (var Nk = 0; Bk > Nk && kk[Zk + Nk] == kk[Zk + Nk - Kk]; ++Nk);
                              if (Nk > Ek) {
                                if (Ek = Nk, Yk = Kk, Nk > bk) break;
                                var Wk = Math.min(Kk, Nk - 2),
                                  Vk = 0;
                                for (wk = 0; Wk > wk; ++wk) {
                                  var zk = Zk - Kk + wk + 32768 & 32767,
                                    Ak = zk - Uk[zk] + 32768 & 32767;
                                  Ak > Vk && (Vk = Ak, Dk = zk)
                                }
                              }
                            }
                            Kk += (uk = Dk) - (Dk = Uk[uk]) + 32768 & 32767
                          }
                        if (Yk) {
                          Ck[Ik++] = 268435456 | fd[Ek] << 18 | rd[Yk];
                          var yk = 31 & fd[Ek],
                            Fk = 31 & rd[Yk];
                          ik += Vd[yk] + zd[Fk], ++Rk[257 + yk], ++Pk[Fk], Tk = Zk + Ek, ++Lk
                        } else Ck[Ik++] = kk[Zk], ++Rk[kk[Zk]]
                      }
                    }
                    dk = UZ(kk, Jk, ck, Ck, Rk, Pk, ik, Ik, vk, Zk - vk, dk)
                  }
                return JZ(Hk, 0, Qk + HZ(dk) + 8)
              }(ck = kk, null == (xk = mk).level ? 6 : xk.level, null == xk.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ck.length)))) : 12 + xk.mem, Hk, 0, !0)),
              dk = Jk.length;
            return function(kk, mk) {
              var Gk = mk.filename;
              if (kk[0] = 31, kk[1] = 139, kk[2] = 8, kk[8] = 2 > mk.level ? 4 : 9 == mk.level ? 2 : 0, kk[9] = 3, 0 != mk.mtime && pZ(kk, 4, Math.floor(new Date(mk.mtime || Date.now()) / 1e3)), Gk) {
                kk[3] = 8;
                for (var Qk = 0; Gk.length >= Qk; ++Qk) kk[Qk + 10] = Gk.charCodeAt(Qk)
              }
            }(Jk, mk), pZ(Jk, dk - 8, Gk.d()), pZ(Jk, dk - 4, Qk), Jk
          }(function(kk) {
            var mk = kk.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(kk);
            for (var Gk = new Bd(kk.length + (kk.length >>> 1)), Qk = 0, hk = function(kk) {
                Gk[Qk++] = kk
              }, ck = 0; mk > ck; ++ck) {
              if (Qk + 5 > Gk.length) {
                var xk = new Bd(Qk + 8 + (mk - ck << 1));
                xk.set(Gk), Gk = xk
              }
              var Hk = kk.charCodeAt(ck);
              128 > Hk ? hk(Hk) : 2048 > Hk ? (hk(192 | Hk >>> 6), hk(128 | 63 & Hk)) : Hk > 55295 && 57344 > Hk ? (hk(240 | (Hk = 65536 + (1047552 & Hk) | 1023 & kk.charCodeAt(++ck)) >>> 18), hk(128 | Hk >>> 12 & 63), hk(128 | Hk >>> 6 & 63), hk(128 | 63 & Hk)) : (hk(224 | Hk >>> 12), hk(128 | Hk >>> 6 & 63), hk(128 | 63 & Hk))
            }
            return JZ(Gk, 0, Qk)
          }(OJ(mk)), {
            mtime: 0
          });
          return {
            contentType: oZ,
            body: kk.buffer.slice(kk.byteOffset, kk.byteOffset + kk.byteLength),
            estimatedSize: kk.byteLength
          }
        }
        if (Gk === gd.Base64) {
          const kk = function(kk) {
              return kk ? btoa(encodeURIComponent(kk).replace(/%([0-9A-F]{2})/g, ((kk, mk) => String.fromCharCode(parseInt(mk, 16))))) : kk
            }(OJ(mk)),
            Gk = (kk => "data=" + encodeURIComponent("string" == typeof kk ? kk : OJ(kk)))(kk);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Gk,
            estimatedSize: new Blob([Gk]).size
          }
        }
        const Qk = OJ(mk);
        return {
          contentType: "application/json",
          body: Qk,
          estimatedSize: new Blob([Qk]).size
        }
      },
      TZ = kk => {
        const mk = () => "sendBeacon" === kk.transport ? {
          url: iZ(kk.url, {
            compression: gd.Base64
          }),
          encodedBody: IZ(qh(qh({}, kk), {}, {
            compression: gd.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: LZ(kk.url, "compression"),
          encodedBody: IZ(qh(qh({}, kk), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Gk;
        try {
          Gk = IZ(kk)
        } catch (Gk) {
          if (qc(kk.compression, bJ(kk.url, "compression"))) return Ox.error("Failed to gzip request body, sending uncompressed payload", Gk), mk();
          throw Gk
        }
        return Gk && qc(kk.compression, bJ(kk.url, "compression")) && !((Qk = Gk.body) instanceof ArrayBuffer ? pc(new Uint8Array(Qk)) : ArrayBuffer.isView(Qk) && pc(new Uint8Array(Qk.buffer, Qk.byteOffset, Qk.byteLength))) ? (PZ = !0, mk()) : {
          url: kk.url,
          encodedBody: Gk
        };
        var Qk
      },
      vZ = kk => {
        try {
          return TZ(kk)
        } catch (ck) {
          var mk;
          return Ox.error(ck), void(null === (mk = kk.callback) || void 0 === mk || mk.call(kk, {
            statusCode: 0,
            error: ck
          }))
        }
      },
      SZ = function() {
        var kk = VG((function*(kk) {
          const mk = yield function(kk) {
            return ic.apply(this, arguments)
          }(OJ(kk.data), ck.DEBUG, {
            rethrow: !0
          });
          if (!mk) return kk;
          const Gk = yield mk.arrayBuffer();
          return qh(qh({}, kk), {}, {
            _encodedBody: {
              contentType: oZ,
              body: Gk,
              estimatedSize: Gk.byteLength
            }
          })
        }));
        return function(mk) {
          return kk.apply(this, arguments)
        }
      }(),
      uZ = /Failed to fetch|NetworkError|Load failed/i,
      DZ = kk => "TypeError" === (null == kk ? void 0 : kk.name) && uZ.test((null == kk ? void 0 : kk.message) || ""),
      aZ = kk => {
        try {
          const mk = function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof kk || !kk) return;
            const Gk = kk.trim(),
              Qk = /^\d+\s*,/.test(Gk) ? Gk.slice(0, Gk.indexOf(",")).trim() : Gk;
            if (/^\d+$/.test(Qk)) {
              const kk = 1e3 * Math.min(Number(Qk), 300);
              return kk > 0 ? kk : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Qk)) return;
            const hk = /^\w{3} \w{3} /.test(Qk) ? Qk + " GMT" : Qk,
              ck = Date.parse(hk) - mk;
            return Number.isFinite(ck) && ck > 0 ? Math.min(ck, Hh) : void 0
          }(kk());
          return LG(mk) ? void 0 : Math.min(mk, 3e4)
        } catch (kk) {
          return
        }
      },
      wZ = kk => {
        const mk = vZ(kk);
        if (!mk) return;
        const Gk = new hG;
        CZ.set(Gk, !0);
        const {
          url: Qk,
          encodedBody: hk
        } = mk;
        Gk.open(kk.method || "GET", Qk, !0);
        const {
          contentType: ck,
          body: xk
        } = null != hk ? hk : {};
        tx(kk.headers, (function(kk, mk) {
          Gk.setRequestHeader(mk, kk)
        })), ck && Gk.setRequestHeader("Content-Type", ck), kk.timeout && (Gk.timeout = kk.timeout), Gk.onreadystatechange = () => {
          if (4 === Gk.readyState) {
            var mk;
            const Qk = {
              statusCode: Gk.status,
              text: Gk.responseText
            };
            if (200 === Gk.status) try {
              Qk.json = JSON.parse(Gk.responseText)
            } catch (kk) {}
            null === (mk = kk.callback) || void 0 === mk || mk.call(kk, Qk, aZ((() => Gk.getResponseHeader("Retry-After"))))
          }
        }, Gk.send(xk)
      },
      EZ = kk => {
        const mk = vZ(kk);
        if (!mk) return;
        const {
          url: Gk,
          encodedBody: Qk
        } = mk, {
          contentType: hk,
          body: ck,
          estimatedSize: xk
        } = null != Qk ? Qk : {}, Hk = new Headers;
        tx(kk.headers, (function(kk, mk) {
          Hk.append(mk, kk)
        })), hk && Hk.append("Content-Type", hk);
        let Jk = null,
          dk = !1;
        if (cG) {
          const mk = new cG;
          Jk = {
            signal: mk.signal,
            timeout: setTimeout((() => {
              dk = !0;
              try {
                mk.abort(jh("AbortError", "PostHog request timed out" + ((Gk = kk.timeout) ? ` after ${Gk}ms` : "")))
              } catch (kk) {
                jk(kk)
              }
              var Gk
            }), kk.timeout)
          }
        }
        let Zk = !1;
        const jk = mk => {
          var Gk;
          Zk || (Zk = !0, dk && "AbortError" === (null == mk ? void 0 : mk.name) || DZ(mk) ? Ox.warn(mk) : Ox.error(mk), null === (Gk = kk.callback) || void 0 === Gk || Gk.call(kk, {
            statusCode: 0,
            error: mk
          }))
        };
        let Mk = 0;
        const nk = () => {
          RZ -= Mk, Mk = 0, Jk && clearTimeout(Jk.timeout)
        };
        try {
          const mk = qh({
              method: (null == kk ? void 0 : kk.method) || "GET",
              headers: Hk,
              referrerPolicy: "strict-origin",
              body: ck,
              signal: null == Jk ? void 0 : Jk.signal
            }, kk.fetchOptions),
            Qk = null != xk ? xk : LG(ck) ? 0 : void 0;
          mk.keepalive = "POST" === mk.method && !kk._keepaliveDisabled && !1 !== mk.keepalive && mk.body === ck && !LG(Qk) && Qk >= 0 && 52428.8 > RZ + Qk, mk.keepalive && (Mk = Qk, RZ += Mk), QG(Gk, mk).then((mk => mk.text().then((Gk => {
            var Qk;
            if (Zk) return;
            const hk = {
              statusCode: mk.status,
              text: Gk
            };
            if (200 === mk.status) try {
              hk.json = JSON.parse(Gk)
            } catch (kk) {
              Ox.error(kk)
            }
            Zk = !0, nk(), null === (Qk = kk.callback) || void 0 === Qk || Qk.call(kk, hk, aZ((() => mk.headers.get("Retry-After"))))
          })))).catch((kk => {
            nk(), jk(kk)
          })).finally(nk)
        } catch (kk) {
          nk(), jk(kk)
        }
      },
      YZ = kk => {
        try {
          var mk;
          const {
            url: Gk,
            encodedBody: Qk
          } = TZ(kk), {
            contentType: hk,
            body: ck,
            estimatedSize: xk
          } = null != Qk ? Qk : {};
          if (!ck) return;
          const Hk = ck instanceof Blob ? ck : new Blob([ck], {
            type: hk
          });
          if (kG.sendBeacon(Gk, Hk)) return;
          const Jk = CG(kk.data) ? kk.data : null === (mk = kk.data) || void 0 === mk ? void 0 : mk.batch;
          if (CG(Jk) && Jk.length > 1 && (null != xk ? xk : 0) > 16384) {
            const mk = Math.ceil(Jk.length / 2),
              Gk = mk => CG(kk.data) ? mk : qh(qh({}, kk.data), {}, {
                batch: mk
              });
            return YZ(qh(qh({}, kk), {}, {
              data: Gk(Jk.slice(0, mk))
            })), void YZ(qh(qh({}, kk), {}, {
              data: Gk(Jk.slice(mk))
            }))
          }
          Ox.warn(`Beacon of ~${null!=xk?xk:0} bytes was rejected by the browser, falling back to ${QG?"fetch":"XHR"}`), QG ? EZ(qh(qh({}, kk), {}, {
            _keepaliveDisabled: !0
          })) : wZ(kk)
        } catch (kk) {
          Ox.warn("Beacon send failed", kk)
        }
      },
      OZ = (kk, mk, Gk, Qk) => {
        const hk = "query" === Qk ? "POST" === mk ? "sent_at" : "_" : void 0;
        return iZ(Gk === gd.GZipJS ? LZ(kk, "compression") : kk, qh(qh({}, hk ? {
          [hk]: Date.now().toString()
        } : {}), Gk === gd.GZipJS ? {} : {
          compression: Gk
        }))
      },
      KZ = (() => {
        const kk = [];
        return QG && kk.push({
          transport: "fetch",
          method: EZ
        }), hG && kk.push({
          transport: "XHR",
          method: wZ
        }), (null == kG ? void 0 : kG.sendBeacon) && kk.push({
          transport: "sendBeacon",
          method: YZ
        }), kk
      })();
    let bZ = !qZ && -1 === (null == HG ? void 0 : HG.indexOf("MSIE")) && -1 === (null == HG ? void 0 : HG.indexOf("Mozilla"));

    function tZ(kk, mk, Gk) {
      var Qk, hk, ck;
      Gk && (mk = qh(qh({}, mk), {}, {
        callback: kk => Gk(kk)
      })), kk.__loaded ? bZ ? kk.__request_queue.push(mk) : kk.rateLimiter.isServerRateLimited(mk.batchKey) ? mk.fireCallbackOnDrop && (null === (hk = mk.callback) || void 0 === hk || hk.call(mk, {
        statusCode: 429
      })) : (mk.transport = mk.transport || kk.config.api_transport, mk.headers = qh(qh({}, kk.config.request_headers), mk.headers), mk.compression = "best-available" === mk.compression ? null !== (Qk = kk.compression) && void 0 !== Qk ? Qk : mk.compressionFallback : mk.compression, (LG(kk.config.disable_beacon) ? kk.config.__preview_disable_beacon : kk.config.disable_beacon) && (mk.disableTransport = ["sendBeacon"]), mk.fetchOptions = mk.fetchOptions || kk.config.fetch_options, ((kk, mk) => {
        var Gk, Qk, hk;
        const ck = qh(qh({}, kk), {}, {
          callback: null != mk ? mk : mk => {
            var Gk;
            return null === (Gk = kk.callback) || void 0 === Gk ? void 0 : Gk.call(kk, mk)
          }
        });
        ck.timeout = ck.timeout || 6e4;
        const xk = null !== (Gk = ck.transport) && void 0 !== Gk ? Gk : "fetch";
        "sendBeacon" === xk && LG(ck.compression) && ck.data && (ck.compression = gd.Base64), "POST" === ck.method && ck.data && ("capture-body" === ck.timestampMode ? ck.data = (kk => {
          var mk, Gk;
          const Qk = (CG(kk) ? kk : [kk]).map((kk => qh(qh({}, kk), kk.timestamp instanceof Date && !isNaN(kk.timestamp.getTime()) ? {
              timestamp: kk.timestamp.toISOString()
            } : {}))),
            hk = Qk[0];
          return {
            api_key: null !== (mk = null == hk || null === (Gk = hk.properties) || void 0 === Gk ? void 0 : Gk.token) && void 0 !== mk ? mk : null == hk ? void 0 : hk.token,
            batch: Qk,
            sent_at: (new Date).toISOString()
          }
        })(ck.data) : "body" === ck.timestampMode && (ck.data = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return CG(kk) ? kk.map((kk => qh(qh({}, kk), {}, {
            sent_at: mk
          }))) : qh(qh({}, kk), {}, {
            sent_at: mk
          })
        }(ck.data))), ck.url = OZ(ck.url, ck.method, ck.compression, ck.timestampMode);
        const Hk = KZ.filter((kk => !ck.disableTransport || !kk.transport || !ck.disableTransport.includes(kk.transport))),
          Jk = null !== (Qk = null === (hk = function(kk, mk) {
            for (let Gk = 0; kk.length > Gk; Gk++)
              if (mk(kk[Gk])) return kk[Gk]
          }(Hk, (kk => kk.transport === xk))) || void 0 === hk ? void 0 : hk.method) && void 0 !== Qk ? Qk : Hk[0].method;
        if (!Jk) throw new Error("No available transport method");
        const dk = kk => {
          try {
            Jk(kk)
          } catch (kk) {
            var mk;
            DZ(kk) ? Ox.warn(kk) : Ox.error(kk), null === (mk = ck.callback) || void 0 === mk || mk.call(ck, {
              statusCode: 0,
              error: kk
            })
          }
        };
        "sendBeacon" !== xk && !ck.preferSyncCompression && ck.data && ck.compression === gd.GZipJS && xG && "undefined" != typeof Promise && !PZ ? SZ(ck).then((kk => {
          dk(kk)
        })).catch((mk => {
          if (Cc(mk)) return PZ = !0, void dk(qh(qh({}, ck), {}, {
            compression: void 0,
            url: OZ(kk.url, kk.method, void 0, kk.timestampMode)
          }));
          (kk => {
            if (!kk || "object" != typeof kk) return !1;
            const mk = "name" in kk ? String(kk.name) : "";
            return Cc(kk) || mk === lc
          })(mk) && (PZ = !0), dk(ck)
        })) : dk(ck)
      })(mk, ((Qk, hk) => {
        var ck, xk, Hk;
        kk.rateLimiter.checkForLimiting(Qk), 400 > Qk.statusCode || null === (ck = (xk = kk.config).on_request_error) || void 0 === ck || ck.call(xk, Qk), Gk ? Gk(Qk, hk) : null === (Hk = mk.callback) || void 0 === Hk || Hk.call(mk, Qk)
      }))) : mk.fireCallbackOnDrop && (null === (ck = mk.callback) || void 0 === ck || ck.call(mk, {
        statusCode: 0
      }))
    }
    var BZ = class {
      constructor(kk, mk) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = FG((null == mk ? void 0 : mk.flush_interval_ms) || 3e3, 250, 5e3, Ox.createLogger("flush interval"), 3e3), this._sendRequest = kk
      }
      enqueue(kk) {
        this._queue.push(kk), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const kk = this._queue.length > 0 ? this._formatQueue() : {},
          mk = Object.values(kk);
        [...mk.filter((kk => 0 === kk.url.indexOf("/e"))), ...mk.filter((kk => 0 !== kk.url.indexOf("/e")))].map((kk => {
          this._sendRequestSafely(qh(qh({}, kk), {}, {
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
          const kk = this._formatQueue();
          for (const mk in kk) this._sendRequestSafely(kk[mk])
        }
      }
      _sendRequestSafely(kk, mk) {
        try {
          this._sendRequest(kk, mk)
        } catch (kk) {
          Ox.error(kk)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const kk = {},
          mk = {};
        tx(this._queue, (Gk => {
          var Qk;
          const hk = Gk,
            ck = ((hk ? hk.batchKey : null) || hk.url) + (hk.batchGroup ? `:${hk.batchGroup}` : "");
          LG(kk[ck]) && (kk[ck] = qh(qh({}, hk), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), mk[ck] = []), null === (Qk = kk[ck].data) || void 0 === Qk || Qk.push(hk.data), hk.callback && mk[ck].push(hk.callback)
        }));
        for (const Gk in mk) {
          const Qk = mk[Gk];
          Qk.length && (kk[Gk].callback = kk => {
            for (const mk of Qk) mk(kk)
          })
        }
        return this._queue = [], kk
      }
    };
    const NZ = ["retriesPerformedSoFar"];
    var WZ = class {
        constructor(kk) {
          this._instance = kk, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!LG(rm) && "onLine" in rm.navigator) {
            if (this._areWeOnline = rm.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Fx(rm, "online", this._onlineListener), Fx(rm, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(kk, mk) {
          let {
            retriesPerformedSoFar: Gk
          } = kk, Qk = Ic(kk, NZ);
          uG(Gk) && (Qk.url = iZ(Qk.url, {
            retry_count: Gk
          })), tZ(this._instance, mk ? qh(qh({}, Qk), {}, {
            transport: mk
          }) : Qk, ((kk, mk) => {
            var hk;
            if (200 !== kk.statusCode && (400 > kk.statusCode || kk.statusCode >= 500)) {
              if ((0 === kk.statusCode ? 3 : 10) > (null != Gk ? Gk : 0)) return void this._enqueue(qh({
                retriesPerformedSoFar: Gk
              }, Qk), mk);
              0 === kk.statusCode && Ox.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Gk?Gk:0} retries.`)
            }
            null === (hk = Qk.callback) || void 0 === hk || hk.call(Qk, kk)
          }))
        }
        _enqueue(kk, mk) {
          const Gk = kk.retriesPerformedSoFar || 0;
          kk.retriesPerformedSoFar = Gk + 1;
          const Qk = Math.max(function(kk) {
              const mk = 3e3 * Math.pow(2, kk),
                Gk = mk / 2,
                Qk = Math.min(18e5, mk),
                hk = (Math.random() - .5) * (Qk - Gk);
              return Math.ceil(Qk + hk)
            }(Gk), null != mk ? mk : 0),
            hk = Date.now() + Qk;
          this._queue.push({
            retryAt: hk,
            requestOptions: kk
          });
          let ck = `Enqueued failed request for retry in ${Qk}`;
          navigator.onLine || (ck += " (Browser is offline)"), Ox.warn(ck), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const kk = Date.now(),
            mk = [],
            Gk = this._queue.filter((Gk => kk > Gk.retryAt || (mk.push(Gk), !1)));
          if (this._queue = mk, Gk.length > 0)
            for (const {
                requestOptions: Qk
              }
              of Gk) this.retriableRequest(Qk)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, LG(rm) || (this._onlineListener && (rm.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (rm.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: kk
            }
            of this._queue) try {
            this._instance._send_request(qh(qh({}, kk), {}, {
              callback: CG(kk.data) ? void 0 : kk.callback,
              transport: "sendBeacon"
            }))
          } catch (Qk) {
            Ox.error(Qk)
          }
          this._queue = []
        }
      },
      VZ = class {
        constructor(kk) {
          this._instance = kk, this._updateScrollData = () => {
            var kk, mk, Gk, Qk;
            this._context || (this._context = {});
            const hk = this.scrollElement(),
              ck = this.scrollY(),
              xk = hk ? Math.max(0, hk.scrollHeight - hk.clientHeight) : 0,
              Hk = ck + ((null == hk ? void 0 : hk.clientHeight) || 0),
              Jk = (null == hk ? void 0 : hk.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(ck), this._context.maxScrollY = Math.max(ck, null !== (kk = this._context.maxScrollY) && void 0 !== kk ? kk : 0), this._context.maxScrollHeight = Math.max(xk, null !== (mk = this._context.maxScrollHeight) && void 0 !== mk ? mk : 0), this._context.lastContentY = Hk, this._context.maxContentY = Math.max(Hk, null !== (Gk = this._context.maxContentY) && void 0 !== Gk ? Gk : 0), this._context.maxContentHeight = Math.max(Jk, null !== (Qk = this._context.maxContentHeight) && void 0 !== Qk ? Qk : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const kk = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), kk
        }
        startMeasuringScrollPosition() {
          Fx(rm, "scroll", this._updateScrollData, {
            capture: !0
          }), Fx(rm, "scrollend", this._updateScrollData, {
            capture: !0
          }), Fx(rm, "resize", this._updateScrollData)
        }
        scrollElement() {
          var kk;
          if (!this._scrollRoot) return null == rm || null === (kk = rm.document) || void 0 === kk ? void 0 : kk.documentElement;
          {
            const kk = CG(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Gk of kk) {
              var mk;
              const kk = null == rm || null === (mk = rm.document) || void 0 === mk ? void 0 : mk.querySelector(Gk);
              if (kk) return kk
            }
          }
        }
        _scrollPosition(kk) {
          var mk, Gk;
          const Qk = "y" === kk ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const kk = this.scrollElement();
            return kk && kk[Qk] || 0
          }
          return rm ? "y" === kk ? rm.scrollY || rm.pageYOffset || (null === (mk = rm.document) || void 0 === mk || null === (mk = mk.documentElement) || void 0 === mk ? void 0 : mk.scrollTop) || 0 : rm.scrollX || rm.pageXOffset || (null === (Gk = rm.document) || void 0 === Gk || null === (Gk = Gk.documentElement) || void 0 === Gk ? void 0 : Gk.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const zZ = kk => md(null == kk ? void 0 : kk.config.mask_personal_data_properties, null == kk ? void 0 : kk.config.custom_personal_data_properties, null == kk ? void 0 : kk.config.disable_capture_url_hashes);
    var AZ = class {
        constructor(kk, mk, Gk, Qk) {
          this._onSessionIdCallback = kk => {
            const mk = this._getStored();
            if (mk && mk.sessionId === kk) return;
            const Gk = {
              sessionId: kk,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [qm]: Gk
            })
          }, this._instance = kk, this._sessionIdManager = mk, this._persistence = Gk, this._sessionSourceParamGenerator = Qk || zZ, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[qm]
        }
        getSetOnceProps() {
          var kk;
          const mk = null === (kk = this._getStored()) || void 0 === kk ? void 0 : kk.props;
          return mk ? "r" in mk ? Gd(mk, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: mk.referringDomain,
            $pathname: mk.initialPathName,
            utm_source: mk.utm_source,
            utm_campaign: mk.utm_campaign,
            utm_medium: mk.utm_medium,
            utm_content: mk.utm_content,
            utm_term: mk.utm_term
          } : {}
        }
        getSessionProps() {
          const kk = {};
          return tx(Vx(this.getSetOnceProps()), ((mk, Gk) => {
            "$current_url" === Gk && (Gk = "url"), kk[`$session_entry_${UG(Gk)}`] = mk
          })), kk
        }
      },
      yZ = class {
        on(kk, mk) {
          return this._events[kk] || (this._events[kk] = []), this._events[kk].push(mk), () => {
            this._events[kk] = this._events[kk].filter((kk => kk !== mk))
          }
        }
        emit(kk, mk) {
          for (const Gk of this._events[kk] || []) Gk(mk);
          for (const Gk of this._events["*"] || []) Gk(kk, mk)
        }
        constructor() {
          this._events = {}
        }
      };
    const FZ = Kx("[SessionId]"),
      fZ = 864e5;
    var rZ = class {
      on(kk, mk) {
        return this._eventEmitter.on(kk, mk)
      }
      constructor(kk, mk, Gk) {
        var Qk;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new yZ, this._sessionHasBeenIdleTooLong = (kk, mk) => !(!uG(kk) || !uG(mk)) && Math.abs(kk - mk) > this.sessionTimeoutMs, !kk.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === kk.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = kk.config, this._persistence = kk.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = mk || hH, this._windowIdGenerator = Gk || hH;
        const hk = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * FG(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, FZ.createLogger("session_idle_timeout_seconds"), 1800), kk.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + hk + "_window_id", this._primary_window_exists_storage_key = "ph_" + hk + "_primary_window_exists", this._canUseSessionStorage()) {
          const kk = LH._parse(this._window_id_storage_key),
            mk = LH._parse(this._primary_window_exists_storage_key);
          kk && !mk ? this._windowId = kk : LH._remove(this._window_id_storage_key), LH._set(this._primary_window_exists_storage_key, !0)
        }(null === (Qk = this._config.bootstrap) || void 0 === Qk ? void 0 : Qk.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(kk) {
        return LG(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(kk), this._sessionId && kk(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((mk => mk !== kk))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && LH._is_supported()
      }
      _setWindowId(kk) {
        kk !== this._windowId && (this._windowId = kk, this._canUseSessionStorage() && LH._set(this._window_id_storage_key, kk))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? LH._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(kk) {
        const mk = this._lastPersistedActivityTimestamp;
        return !TG(mk) && !TG(kk) && 5e3 > Math.abs(kk - mk)
      }
      _setSessionId(kk, mk, Gk) {
        const Qk = mk !== this._sessionActivityTimestamp,
          hk = !(kk !== this._sessionId || Gk !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Gk, this._sessionActivityTimestamp = mk, this._sessionId = kk, hk && !Qk || hk && this._isActivityChangeBelowGranularity(mk) || (this._lastPersistedActivityTimestamp = mk, this._persistence.register({
          [sk]: [mk, kk, Gk]
        }))
      }
      _useCrossTabRefreshHardening() {
        var kk;
        const mk = null === (kk = this._config) || void 0 === kk ? void 0 : kk.persistence_save_debounce_ms;
        return uG(mk) && mk > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(sk) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var kk;
        if (TG(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, mk, Gk] = this._getSessionId();
        mk === this._sessionId && Gk === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [sk]: [this._sessionActivityTimestamp, null !== (kk = this._sessionId) && void 0 !== kk ? kk : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [kk] = this._getSessionId(), mk = uG(kk) ? kk : 0, Gk = uG(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(mk, Gk)
      }
      _isSessionIdleAfterCrossTabRefresh(kk) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(kk, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const kk = this._persistence.props[sk];
        return CG(kk) && 2 === kk.length && kk.push(kk[0]), kk || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Gk = (kk => {
              const mk = kk.replace(/-/g, "");
              if (32 !== mk.length) throw new Error("Not a valid UUID");
              if ("7" !== mk[12]) throw new Error("Not a UUIDv7");
              return parseInt(mk.substring(0, 12), 16)
            })(kk);
            return Gk > mk + 6e4 ? void FZ.error("Bootstrap sessionID cannot be in the future") : Gk
          } catch (kk) {
            return void FZ.error("Invalid sessionID in bootstrap", kk)
          }
        }(kk);
        return !LG(Gk) && (mk ? this._pendingBootstrapSession = {
          sessionId: kk,
          sessionStartTimestamp: Gk
        } : this._setSessionId(kk, (new Date).getTime(), Gk), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && rm && (rm.removeEventListener(zm, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && LH._remove(this._primary_window_exists_storage_key)
        }, Fx(rm, zm, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Qk = mk || (new Date).getTime(),
          hk = this._sessionId;
        if (Gk) this._lastCookieSyncTimestamp = Qk;
        else if (TG(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Qk || Qk - this._lastCookieSyncTimestamp >= 1e3) {
          var ck, xk;
          null === (ck = (xk = this._persistence).syncCookieProperties) || void 0 === ck || ck.call(xk), this._lastCookieSyncTimestamp = Qk
        }
        let [, Hk, Jk] = this._getSessionId();
        const dk = !LG(hk) && Hk !== hk,
          Zk = this._freshestActivityTimestamp();
        let jk = this._getWindowId();
        const Mk = this._pendingBootstrapSession,
          nk = !!Mk && (Mk.sessionStartTimestamp > Qk + 6e4 || Qk - Mk.sessionStartTimestamp > fZ),
          ek = Mk ? nk : uG(Jk) && Math.abs(Qk - Jk) > fZ;
        let Xk = !1,
          Uk = dk,
          gk = !Hk || !!Mk;
        const lk = Hk;
        let pk = !gk && !kk && this._sessionHasBeenIdleTooLong(Qk, Zk);
        if (pk && (pk = this._isSessionIdleAfterCrossTabRefresh(Qk), pk || FZ.info("cross-tab refresh kept the session alive", {
            sessionId: Hk
          }), [, Hk, Jk] = this._getSessionId(), pk || (gk = !Hk || !!Mk)), gk || pk || ek) {
          Uk = !1;
          const kk = Mk && !nk;
          Hk = kk ? Mk.sessionId : this._sessionIdGenerator(), jk = this._windowIdGenerator(), FZ.info("new session ID assigned", {
            sessionId: Hk,
            windowId: jk,
            bootstrapped: !!kk,
            changeReason: {
              noSessionId: gk,
              activityTimeout: pk,
              sessionPastMaximumLength: ek
            }
          }), Jk = kk ? Mk.sessionStartTimestamp : Qk, this._pendingBootstrapSession = void 0, Xk = !0
        } else jk || (jk = this._windowIdGenerator(), Xk = !0), Uk = Uk || Hk !== lk, Uk && (FZ.info("adopted cross-tab session id", {
          sessionId: Hk,
          windowId: jk
        }), Xk = !0);
        const qk = uG(Zk) && kk && !ek ? Zk : Qk,
          Ck = uG(Jk) ? Jk : (new Date).getTime();
        this._setWindowId(jk), this._setSessionId(Hk, qk, Ck), kk || this._resetIdleTimer();
        const Rk = {
          noSessionId: gk,
          activityTimeout: pk,
          sessionPastMaximumLength: ek,
          crossTabAdoption: Uk
        };
        return Xk && this._sessionIdChangedHandlers.forEach((kk => kk(Hk, jk, Rk))), {
          sessionId: Hk,
          windowId: jk,
          sessionStartTimestamp: Ck,
          changeReason: Xk ? Rk : void 0,
          lastActivityTimestamp: Zk
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const kk = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: kk
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const sZ = function(kk, mk) {
      if (!kk) return !1;
      const Gk = kk.userAgent;
      if (Gk && yG(Gk, mk)) return !0;
      try {
        const Gk = null == kk ? void 0 : kk.userAgentData;
        if ((null == Gk ? void 0 : Gk.brands) && Gk.brands.some((kk => yG(null == kk ? void 0 : kk.brand, mk)))) return !0
      } catch (kk) {}
      return !!kk.webdriver
    };

    function kj() {
      return (kj = VG((function*() {
        const kk = null == kG ? void 0 : kG.userAgentData;
        if (null == kk ? void 0 : kk.getHighEntropyValues) try {
          const mk = yield kk.getHighEntropyValues(["model"]), Gk = null == mk ? void 0 : mk.model;
          return iG(Gk) && Gk.length > 0 ? Gk : void 0
        } catch (kk) {
          return void Ox.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", kk)
        }
      }))).apply(this, arguments)
    }

    function mj(kk, mk) {
      let Gk = `$survey_${mk}/${kk.id}`;
      return kk.current_iteration && kk.current_iteration > 0 && (Gk = `$survey_${mk}/${kk.id}/${kk.current_iteration}`), Gk
    }

    function Gj(kk) {
      var mk;
      return !!(null === (mk = kk.conditions) || void 0 === mk || null === (mk = mk.events) || void 0 === mk || null === (mk = mk.values) || void 0 === mk ? void 0 : mk.length)
    }
    const Qj = (kk, mk) => {
        if (!(kk => {
            try {
              new RegExp(kk)
            } catch (kk) {
              return !1
            }
            return !0
          })(mk)) return !1;
        try {
          return new RegExp(mk).test(kk)
        } catch (kk) {
          return !1
        }
      },
      hj = kk => kk.toLowerCase(),
      cj = {
        exact: (kk, mk) => mk.some((mk => kk.some((kk => mk === kk)))),
        is_not: (kk, mk) => mk.every((mk => kk.every((kk => mk !== kk)))),
        regex: (kk, mk) => mk.some((mk => kk.some((kk => Qj(mk, kk))))),
        not_regex: (kk, mk) => mk.every((mk => kk.every((kk => !Qj(mk, kk))))),
        icontains: (kk, mk) => mk.map(hj).some((mk => kk.map(hj).some((kk => mk.includes(kk))))),
        not_icontains: (kk, mk) => mk.map(hj).every((mk => kk.map(hj).every((kk => !mk.includes(kk))))),
        gt: (kk, mk) => mk.some((mk => {
          const Gk = parseFloat(mk);
          return !isNaN(Gk) && kk.some((kk => Gk > parseFloat(kk)))
        })),
        lt: (kk, mk) => mk.some((mk => {
          const Gk = parseFloat(mk);
          return !isNaN(Gk) && kk.some((kk => Gk < parseFloat(kk)))
        }))
      };

    function xj(kk, mk) {
      return !kk || Object.entries(kk).every((kk => {
        let [Gk, Qk] = kk;
        const hk = null == mk ? void 0 : mk[Gk];
        if (null == hk) return !1;
        const ck = cj[Qk.operator];
        return !!ck && ck(Qk.values.map(String), [String(hk)])
      }))
    }

    function Hj(kk, mk, Gk) {
      return OJ({
        distinct_id: kk,
        userPropertiesToSet: mk,
        userPropertiesToSetOnce: Gk
      })
    }
    const Jj = "custom",
      dj = "i.posthog.com",
      Zj = /^\/static\//,
      jj = ["/s/", "/e/", "/i/"];
    var Mj = class {
      constructor(kk) {
        this._regionCache = {}, this.instance = kk
      }
      get apiHost() {
        const kk = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === kk ? "https://us.i.posthog.com" : kk
      }
      get flagsApiHost() {
        const kk = this.instance.config.flags_api_host;
        return kk ? kk.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var kk;
        let mk = null === (kk = this.instance.config.ui_host) || void 0 === kk ? void 0 : kk.replace(/\/$/, "");
        return mk || (mk = this.apiHost.replace(`.${dj}`, ".posthog.com")), "https://app.posthog.com" === mk ? "https://us.posthog.com" : mk
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Jj), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(kk) {
        if (!Zj.test(kk)) return;
        const mk = this.instance.config.asset_host;
        return "string" == typeof mk && mk.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(kk) {
        const mk = KJ(kk);
        return mk ? mk.protocol + "//" + mk.host + mk.pathname : void 0
      }
      _prepareEndpoint(kk, mk, Gk) {
        if ("ui" === kk) return Gk;
        let Qk = Gk;
        const hk = this.instance.config.rewriteRequestPath;
        if (hk) {
          var ck;
          const kk = (null === (ck = KJ(Gk)) || void 0 === ck ? void 0 : ck.href) || Gk;
          Qk = hk(new URL(kk)).toString()
        }
        if (hk && "api" === kk && jj.some((kk => 0 === mk.indexOf(kk)))) {
          const kk = this._urlKey(Qk);
          if (kk) {
            const mk = this.apiHost;
            let Gk = this._ingestionEndpoints;
            (null == Gk ? void 0 : Gk.apiHost) === mk && Gk.rewriteRequestPath === hk || (Gk = {
              apiHost: mk,
              rewriteRequestPath: hk,
              urls: new Set
            }, this._ingestionEndpoints = Gk), Gk.urls.add(kk)
          }
        }
        return Qk
      }
      isIngestionEndpoint(kk) {
        const mk = this._ingestionEndpoints,
          Gk = this._urlKey(kk);
        return (null == mk ? void 0 : mk.apiHost) === this.apiHost && mk.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Gk && mk.urls.has(Gk)
      }
      endpointFor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (mk && (mk = "/" === mk[0] ? mk : `/${mk}`), "ui" === kk) return this._prepareEndpoint(kk, mk, this.uiHost + mk);
        if ("flags" === kk) return this._prepareEndpoint(kk, mk, this.flagsApiHost + mk);
        if ("assets" === kk) {
          const Gk = this._staticAssetHostOverride(mk);
          if (Gk) return this._prepareEndpoint(kk, mk, `${Gk}${mk}`)
        }
        if (this.region === Jj) return this._prepareEndpoint(kk, mk, this.apiHost + mk);
        const Gk = dj + mk;
        switch (kk) {
          case "assets":
            return this._prepareEndpoint(kk, mk, `https://${this.region}-assets.${Gk}`);
          case "api":
            return this._prepareEndpoint(kk, mk, `https://${this.region}.${Gk}`)
        }
      }
    };
    const nj = Kx("[Surveys]"),
      ej = kk => {
        try {
          const mk = (kk => ((kk, mk) => `seenSurvey_${function(kk){return kk.current_iteration&&kk.current_iteration>0?`${kk.id}_${kk.current_iteration}`:kk.id}(mk)}`)(0, kk))(kk);
          if (localStorage.getItem(mk)) return;
          localStorage.setItem(mk, "true")
        } catch (kk) {
          nj.error("Failed to persist survey seen state", kk)
        }
      },
      Xj = [qd, od, Cd],
      Uj = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Sd
      },
      gj = Kx("[PostHog ExternalIntegrations]"),
      lj = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var pj = class {
      constructor(kk) {
        this._instance = kk
      }
      _loadScript(kk, mk) {
        var Gk, Qk;
        null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Qk = Gk.loadExternalDependency) || void 0 === Qk || Qk.call(Gk, this._instance, kk, (kk => {
          if (kk) return gj.error("failed to load script", kk);
          mk()
        }))
      }
      startIfEnabledOrStop() {
        var kk;
        for (const [hk, ck] of Object.entries(null !== (kk = this._instance.config.integrations) && void 0 !== kk ? kk : {})) {
          var mk, Gk, Qk;
          ck && !(null === (mk = dG.__PosthogExtensions__) || void 0 === mk || null === (mk = mk.integrations) || void 0 === mk ? void 0 : mk[hk]) && this._loadScript(lj[hk], (() => {
            var kk;
            null === (kk = dG.__PosthogExtensions__) || void 0 === kk || null === (kk = kk.integrations) || void 0 === kk || null === (kk = kk[hk]) || void 0 === kk || kk.start(this._instance)
          })), !ck && (null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Gk = Gk.integrations) || void 0 === Gk ? void 0 : Gk[hk]) && (null === (Qk = dG.__PosthogExtensions__) || void 0 === Qk || null === (Qk = Qk.integrations) || void 0 === Qk || null === (Qk = Qk[hk]) || void 0 === Qk || Qk.stop())
        }
      }
    };
    const qj = "autocapture",
      Cj = "featureFlags",
      oj = "logs",
      Rj = "surveys";
    var Pj = class {
        constructor(kk) {
          this._instance = kk
        }
        initialize() {}
        get(kk) {
          const mk = this._instance.persistence;
          if ("string" == typeof kk) return null == mk ? void 0 : mk.get_property(kk);
          const Gk = {};
          for (const Qk of kk) {
            const kk = null == mk ? void 0 : mk.get_property(Qk);
            LG(kk) || (Gk[Qk] = kk)
          }
          return Gk
        }
        set(kk, mk) {
          var Gk;
          null === (Gk = this._instance.persistence) || void 0 === Gk || Gk.register("string" == typeof kk ? {
            [kk]: mk
          } : kk)
        }
        remove(kk) {
          var mk;
          null === (mk = this._instance.persistence) || void 0 === mk || mk.unregister(kk)
        }
      },
      Lj = class {
        constructor(kk) {
          this.instance = kk, this._logger = Ox, this.kv = new Pj(kk), this.onEvent = kk => Dd(this.instance._addCaptureHook(((mk, Gk) => {
            if (Gk) try {
              kk({
                event: mk,
                properties: Gk.properties
              })
            } catch (kk) {
              this._logger.error("Browser extension event listener failed", kk)
            }
          }))), this.onRemoteConfig = kk => {
            const mk = mk => {
                try {
                  kk(mk)
                } catch (kk) {
                  this._logger.error("Browser extension remote config listener failed", kk)
                }
              },
              Gk = this.instance._internalEventEmitter.on("extensionsRemoteConfig", mk);
            return this.instance._lastRemoteConfig && mk(this.instance._lastRemoteConfig), Dd(Gk)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var kk;
          return null !== (kk = this.instance.get_property("$device_id")) && void 0 !== kk ? kk : this.distinctId
        }
        get deviceId() {
          const kk = this.instance.get_property(Lk);
          return "string" == typeof kk ? kk : void 0
        }
        get library() {
          return {
            name: ck.LIB_NAME,
            version: ck.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var kk, mk;
          return null !== (kk = null === (mk = this.instance.persistence) || void 0 === mk ? void 0 : mk.get_initial_props()) && void 0 !== kk ? kk : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var kk, mk, Gk, Qk, hk;
            const ck = null === (kk = this.instance.sessionManager) || void 0 === kk ? void 0 : kk.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (mk = null == ck ? void 0 : ck.sessionId) && void 0 !== mk ? mk : "",
              windowId: null !== (Gk = null == ck ? void 0 : ck.windowId) && void 0 !== Gk ? Gk : "",
              sessionStartTimestamp: null !== (Qk = null == ck ? void 0 : ck.sessionStartTimestamp) && void 0 !== Qk ? Qk : 0,
              lastActivityTimestamp: null !== (hk = null == ck ? void 0 : ck.lastActivityTimestamp) && void 0 !== hk ? hk : 0
            }
          } catch (kk) {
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
          return oG(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(kk) {
          let mk;
          switch (kk) {
            case Cj:
            case "featureFlagsCommon":
              mk = this.instance.featureFlags;
              break;
            case oj:
              mk = this.instance.logs;
              break;
            case Rj:
              mk = this.instance.surveys;
              break;
            case qj:
              mk = this.instance.autocapture
          }
          return mk
        }
        capture(kk, mk, Gk) {
          Gk ? this.instance.capture(kk, mk, {
            timestamp: Gk.timestamp,
            uuid: Gk.uuid,
            $set: Gk.set,
            $set_once: Gk.setOnce
          }) : this.instance.capture(kk, mk)
        }
        registerDynamicEventProperties(kk) {
          return Dd(this.instance._registerExtensionEventProperties(kk))
        }
        sendRequest(kk) {
          var mk = this;
          return VG((function*(kk) {
            let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Qk;
            const hk = null !== (Qk = Gk.target) && void 0 !== Qk ? Qk : "api",
              ck = mk.instance.requestRouter.endpointFor(hk, kk),
              xk = "api" === hk && "/i/v1/logs" === kk,
              Hk = {
                method: Gk.method,
                url: Gk.query ? iZ(ck, Gk.query) : ck,
                data: Gk.body,
                headers: Gk.headers,
                timeout: Gk.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Gk.transport,
                compression: Gk.compression,
                compressionFallback: "flags" === Gk.target && "best-available" === Gk.compression ? jG.Base64 : void 0,
                timestampMode: Gk.sentAt
              };
            return xk && (Hk.batchKey = "logs"), "sendBeacon" === Gk.transport ? (mk.instance._send_request(Hk), {
              statusCode: 202
            }) : new Promise((kk => {
              Hk.callback = kk, mk.instance._send_request(Hk)
            }))
          })).apply(this, arguments)
        }
      };
    const ij = {};
    let Ij = 0;
    const Tj = () => {},
      vj = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Sj = "Surveys module not available",
      uj = "sanitize_properties is deprecated. Use before_send instead",
      Dj = "Invalid value for property_denylist config: ",
      aj = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      wj = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Ej = kk => "$" === kk.charAt(0) && !eG(wj, kk),
      Yj = /^[A-Za-z0-9_-]{1,400}$/,
      Oj = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Kj = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      bj = ["token", "distinct_id", Im],
      tj = "posthog",
      Bj = kk => {
        const mk = {};
        return kk && "unset" !== kk ? ("2025-11-30" > kk || (mk.strictMinimumDuration = !0), "2026-05-30" > kk || (mk.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > kk || (mk.streamNetworkBody = !0), "2026-08-30" > kk || (mk.captureJsonLd = !0), mk) : mk
      },
      Nj = kk => {
        var mk;
        return qh({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: yx(null == mG ? void 0 : mG.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Tj,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != kk ? kk : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: GG && iG(null == GG ? void 0 : GG.search) && -1 !== GG.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == rm || null === (mk = rm.location) || void 0 === mk ? void 0 : mk.protocol),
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
          on_request_error(kk) {
            Ox.error("Bad HTTP status: " + kk.statusCode + " " + kk.text)
          },
          get_device_id: kk => kk,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Vm,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Tj
        }, (kk => ({
          rageclick: kk && kk >= "2026-05-30" ? {
            content_ignorelist: zH,
            ignore_text_selection: !0
          } : !kk || "2025-11-30" > kk || {
            content_ignorelist: !0
          },
          capture_pageview: !kk || "2025-05-24" > kk || "history_change",
          session_recording: Bj(kk),
          external_scripts_inject_target: kk && kk >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: kk && kk >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: kk && kk >= "2026-05-30" ? 250 : 0,
          split_storage: !(!kk || "2026-05-30" > kk),
          detect_google_search_app: !(!kk || "2026-05-30" > kk),
          disable_capture_url_hashes: !(!kk || "2026-06-25" > kk),
          cookieWinsOnConflict: !(!kk || "unset" === kk || "2026-08-29" > kk)
        }))(kk))
      },
      Wj = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Vj = kk => {
        const mk = {};
        for (const [hk, ck] of Wj) LG(kk[hk]) || (mk[ck] = kk[hk]);
        const Gk = Bx({}, mk, kk),
          Qk = kk.__preview_external_dependency_versioned_paths;
        return LG(Qk) || (LG(kk.strict_script_versioning) && (Gk.strict_script_versioning = !!Qk), iG(Qk) && LG(kk.asset_host) && (Gk.asset_host = Qk)), CG(kk.property_blacklist) && (LG(kk.property_denylist) ? Gk.property_denylist = kk.property_blacklist : CG(kk.property_denylist) ? Gk.property_denylist = [...kk.property_blacklist, ...kk.property_denylist] : Ox.error(Dj + kk.property_denylist)), Gk
      };
    var zj = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(kk) {
          Ox.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = kk
        }
      },
      Aj = class kk {
        _removeExtension(kk) {
          if (!kk) return;
          const mk = this._extensions.indexOf(kk); - 1 !== mk && this._extensions.splice(mk, 1)
        }
        _replaceExtension(kk, mk) {
          var Gk;
          return this._removeExtension(kk), this._extensions.push(mk), null === (Gk = mk.initialize) || void 0 === Gk || Gk.call(mk), mk
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const kk = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!kk && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let mk, Gk, Qk;
          kk ? (mk = `persistence is set to '${this.config.persistence}'`, Gk = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Qk = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (mk = "persistence is disabled (disable_persistence is true)", Gk = "on every page load", Qk = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${mk} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Gk}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Qk}`)
        }
        _syncCookielessIdentity() {
          const kk = this.persistence;
          if (!kk || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || kk.load(!0);
          const mk = this.get_distinct_id();
          if (!mk || "$posthog_cookieless" === mk) {
            const mk = this.config.get_device_id(hH());
            this.register({
              distinct_id: mk,
              $device_id: mk
            }), kk.set_property(pm, Nm)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var kk, mk;
          return null !== (kk = null === (mk = this.featureFlags) || void 0 === mk ? void 0 : mk.hasLoadedFlags) && void 0 !== kk && kk
        }
        get flagsEndpointWasHit() {
          var kk, mk;
          return null !== (kk = null === (mk = this.featureFlags) || void 0 === mk ? void 0 : mk.hasLoadedFlags) && void 0 !== kk && kk
        }
        constructor() {
          var mk;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new zj, this._personProcessingSetOncePropertiesSent = !1, this.version = ck.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new yZ, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Nj(), this.SentryIntegration = IJ, this.sentryIntegration = kk => function(kk, mk) {
            const Gk = iJ(kk, mk);
            return {
              name: LJ,
              processEvent: kk => Gk(kk)
            }
          }(this, kk), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new VZ(this), this.pageViewManager = new TJ(this), this.rateLimiter = new Kd(this), this.requestRouter = new Mj(this), this.consent = new iH(this), this.externalIntegrations = new pj(this);
          const Gk = null !== (mk = kk.__defaultExtensionClasses) && void 0 !== mk ? mk : {};
          this.featureFlags = Gk.featureFlags && new Gk.featureFlags(this), this.toolbar = Gk.toolbar && new Gk.toolbar(this), this.surveys = Gk.surveys && new Gk.surveys(this), this.conversations = Gk.conversations && new Gk.conversations(this), this.logs = Gk.logs && new Gk.logs(this), this.metrics = Gk.metrics && new Gk.metrics(this), this.experiments = Gk.experiments && new Gk.experiments(this), this.exceptions = Gk.exceptions && new Gk.exceptions(this), this.people = {
            set: (kk, mk, Gk) => {
              const Qk = iG(kk) ? {
                [kk]: mk
              } : kk;
              this.setPersonProperties(Qk), null == Gk || Gk({})
            },
            set_once: (kk, mk, Gk) => {
              const Qk = iG(kk) ? {
                [kk]: mk
              } : kk;
              this.setPersonProperties(void 0, Qk), null == Gk || Gk({})
            }
          }, this.on("eventCaptured", (kk => Ox.info(`send "${null==kk?void 0:kk.event}"`, kk)))
        }
        init(mk, Gk, Qk) {
          if (Qk && Qk !== tj) {
            var hk;
            const ck = null !== (hk = ij[Qk]) && void 0 !== hk ? hk : new kk;
            return ck._init(mk, Gk, Qk), ij[Qk] = ck, ij[tj][Qk] = ck, ck
          }
          return this._init(mk, Gk, Qk)
        }
        _init(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          var Qk, hk, xk;
          const Hk = iG(kk) ? kk.trim() : "";
          if (!Hk) return Ox.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Jk;
          if (this.__loaded) return Hk !== (null === (Jk = this.config) || void 0 === Jk ? void 0 : Jk.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Hk}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Nj(mk.defaults), mk.debug = this._checkLocalStorageForDebug(mk.debug), this._originalUserConfig = mk, this._triggered_notifs = [], mk.person_profiles ? this._initialPersonProfilesConfig = mk.person_profiles : mk.process_person && (this._initialPersonProfilesConfig = mk.process_person);
          const dk = Nj(mk.defaults),
            Zk = Vj(mk),
            jk = Bx({}, dk, Zk, {
              name: Gk,
              token: Hk
            });
          RG(dk.rageclick) && RG(Zk.rageclick) && (jk.rageclick = Bx({}, dk.rageclick, Zk.rageclick)), RG(dk.session_recording) && RG(Zk.session_recording) && (jk.session_recording = Bx({}, dk.session_recording, Zk.session_recording)), this.set_config(jk), this.config.on_xhr_error && Ox.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = mk.disable_compression ? void 0 : gd.GZipJS;
          const Mk = this._is_persistence_disabled(),
            nk = !this._inCookielessMode();
          if (this.persistence = new Ud(this.config, Mk, !0, nk), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Ud(qh(qh({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Mk, !1, nk), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Mk && LH._is_supported()) {
            const kk = LH._parse(this._sessionRegisteredPropertiesStorageKey);
            CG(kk) && kk.forEach((kk => {
              iG(kk) && this._sessionRegisteredPropKeys.add(kk)
            }))
          } else LH._remove(this._sessionRegisteredPropertiesStorageKey);
          const ek = qh({}, this.persistence.props),
            Xk = qh({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new BZ(((kk, mk) => this._send_retriable_request(kk, mk)), this.config.request_queue_config), this._retryQueue = new WZ(this), this.__request_queue = [];
          const Uk = this._inCookielessMode();
          Uk || (this.sessionManager = new rZ(this), this.sessionPropsManager = new AZ(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((kk, mk, Gk) => {
            ((null == Gk ? void 0 : Gk.activityTimeout) || (null == Gk ? void 0 : Gk.sessionPastMaximumLength) || (null == Gk ? void 0 : Gk.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Ox.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Uk)
          }), 0)) : (Ox.info("Initializing extensions synchronously"), this._initExtensions(Uk)), ck.DEBUG = ck.DEBUG || this.config.debug, ck.DEBUG && Ox.info("Starting in debug mode", {
            this: this,
            config: mk,
            thisC: qh({}, this.config),
            p: ek,
            s: Xk
          }), this.config.identity_distinct_id && !(null === (Qk = mk.bootstrap) || void 0 === Qk ? void 0 : Qk.distinctID) && (mk.bootstrap = qh(qh({}, mk.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const gk = null === (hk = mk.bootstrap) || void 0 === hk ? void 0 : hk.distinctID;
          if (this._hasStableInitialDistinctId = !!gk && !IG(gk), null === (xk = mk.bootstrap) || void 0 === xk ? void 0 : xk.distinctID) {
            const kk = mk.bootstrap.distinctID,
              Gk = this.get_distinct_id(),
              Qk = this.persistence.get_property(pm);
            if (mk.bootstrap.isIdentifiedID && null != Gk && Gk !== kk && "anonymous" === Qk) this.identify(kk);
            else if (mk.bootstrap.isIdentifiedID && null != Gk && Gk !== kk && "identified" === Qk) Ox.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Gk = this.config.get_device_id(hH()),
                Qk = mk.bootstrap.isIdentifiedID ? Gk : kk;
              this.persistence.set_property(pm, mk.bootstrap.isIdentifiedID ? Wm : Nm), this.register({
                distinct_id: kk,
                $device_id: Qk
              })
            }
          }
          if (Uk) this.register_once({
            distinct_id: im,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const kk = this.config.get_device_id(hH());
            this.register_once({
              distinct_id: kk,
              $device_id: kk
            }, ""), this.persistence.set_property(pm, Nm)
          }
          return Fx(rm, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Fx(rm, "pageshow", (() => {
            var kk;
            this._isPageUnloading = !1, this._isShutdown || null === (kk = this._retryQueue) || void 0 === kk || kk.resume()
          })), mk.segment ? PJ(this, (() => this._loaded())) : this._loaded(), oG(this.config._onCapture) && this.config._onCapture !== Tj && (Ox.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (kk => this.config._onCapture(kk.event, kk)))), this.config.ip && Ox.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return kj.apply(this, arguments)
          }().then((kk => {
            kk && this.register({
              [ik]: kk
            })
          })).catch(Tj), this
        }
        _isSharedExtension(kk) {
          const mk = kk;
          return iG(mk.name) && oG(mk.setup)
        }
        _enrollExtension(kk, mk) {
          var Gk = this;
          this._isSharedExtension(kk) ? mk.push(VG((function*() {
            try {
              yield kk.setup(Gk._getBrowserClientAdapter())
            } catch (Gk) {
              Ox.error(`Failed to set up extension "${kk.name}"`, Gk);
              try {
                var mk;
                yield null === (mk = kk.dispose) || void 0 === mk ? void 0 : mk.call(kk)
              } catch (mk) {
                Ox.error(`Failed to dispose extension "${kk.name}"`, mk)
              }
            }
          }))) : this._extensions.push(kk)
        }
        _enrollFeatureFlags() {
          var mk, Gk, Qk, hk = this;
          const ck = null !== (mk = null === (Gk = this.config.__extensionClasses) || void 0 === Gk ? void 0 : Gk.featureFlags) && void 0 !== mk ? mk : null === (Qk = kk.__defaultExtensionClasses) || void 0 === Qk ? void 0 : Qk.featureFlags;
          var xk, Hk, Jk;
          if (ck)
            if (this.featureFlags && this.featureFlags instanceof ck || (null === (xk = this._featureFlagsReloadingUnsubscribe) || void 0 === xk || xk.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new ck(this)), oG(this.featureFlags.onReloading) && oG(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const kk = this.featureFlags;
                VG((function*() {
                  try {
                    yield kk.setup(hk._getBrowserClientAdapter())
                  } catch (mk) {
                    Ox.error("Failed to set up feature flags", mk);
                    const Qk = hk._featureFlagsReloadingUnsubscribe;
                    hk._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Qk || Qk()
                    } catch (kk) {
                      Ox.error("Failed to unsubscribe feature flag reloading", kk)
                    }
                    try {
                      yield kk.dispose()
                    } catch (kk) {
                      Ox.error("Failed to dispose feature flags", kk)
                    }
                  }
                }))()
              }
            } else null === (Hk = (Jk = this.featureFlags).initialize) || void 0 === Hk || Hk.call(Jk)
        }
        _initExtensions(mk) {
          const Gk = performance.now(),
            Qk = qh(qh({}, kk.__defaultExtensionClasses), this.config.__extensionClasses),
            hk = [];
          var ck, xk, Hk, Jk, dk, Zk, jk, Mk;
          Qk.exceptions && this._extensions.push(this.exceptions = null !== (ck = this.exceptions) && void 0 !== ck ? ck : new Qk.exceptions(this)), Qk.historyAutocapture && this._extensions.push(this.historyAutocapture = new Qk.historyAutocapture(this)), Qk.tracingHeaders && this._extensions.push(this.tracingHeaders = new Qk.tracingHeaders(this)), Qk.siteApps && this._extensions.push(this.siteApps = new Qk.siteApps(this)), Qk.sessionRecording && !mk && this._extensions.push(this.sessionRecording = new Qk.sessionRecording(this)), this.config.disable_scroll_properties || hk.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Qk.autocapture && this._enrollExtension(this.autocapture = new Qk.autocapture(this), hk), Qk.surveys && this._enrollExtension(this.surveys = null !== (xk = this.surveys) && void 0 !== xk ? xk : new Qk.surveys(this), hk), Qk.logs && this._enrollExtension(this.logs = null !== (Hk = this.logs) && void 0 !== Hk ? Hk : new Qk.logs(this), hk), Qk.metrics && this._extensions.push(this.metrics = null !== (Jk = this.metrics) && void 0 !== Jk ? Jk : new Qk.metrics(this)), Qk.conversations && this._extensions.push(this.conversations = null !== (dk = this.conversations) && void 0 !== dk ? dk : new Qk.conversations(this)), Qk.productTours && this._extensions.push(this.productTours = new Qk.productTours(this)), Qk.heatmaps && this._extensions.push(this.heatmaps = new Qk.heatmaps(this)), Qk.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Qk.webVitalsAutocapture(this)), Qk.exceptionObserver && this._extensions.push(this.exceptionObserver = new Qk.exceptionObserver(this)), Qk.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Qk.deadClicksAutocapture(this, CJ)), Qk.toolbar && this._extensions.push(this.toolbar = null !== (Zk = this.toolbar) && void 0 !== Zk ? Zk : new Qk.toolbar(this)), Qk.experiments && this._extensions.push(this.experiments = null !== (jk = this.experiments) && void 0 !== jk ? jk : new Qk.experiments(this)), Qk.webMCP && this._extensions.push(this.webMCP = null !== (Mk = this.webMCP) && void 0 !== Mk ? Mk : new Qk.webMCP(this)), this._extensions.forEach((kk => {
            kk.initialize && hk.push((() => {
              var mk;
              null === (mk = kk.initialize) || void 0 === mk || mk.call(kk)
            }))
          })), hk.push((() => {
            if (this._pendingRemoteConfig) {
              const kk = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((mk => {
                var Gk;
                return null === (Gk = mk.onRemoteConfig) || void 0 === Gk ? void 0 : Gk.call(mk, kk)
              }))
            }
          })), this._processInitTaskQueue(hk, Gk)
        }
        _processInitTaskQueue(kk, mk) {
          for (; kk.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - mk >= 30 && kk.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(kk, mk)
            }), 0));
            const Gk = kk.shift();
            if (Gk) try {
              Gk()
            } catch (kk) {
              Ox.error("Error initializing extension:", kk)
            }
          }
          const Gk = Math.round(performance.now() - mk);
          this.register_for_session({
            [Tm]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Sm]: Gk
          }), this.config.__preview_deferred_init_extensions && Ox.info(`PostHog extensions initialized (${Gk}ms)`)
        }
        _onRemoteConfig(kk) {
          if (!mG || !mG.body) return Ox.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(kk)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = kk), this._lastRemoteConfig = kk, this.compression = void 0, kk.ok) {
            var mk;
            const Gk = kk.config;
            Gk.supportedCompression && !this.config.disable_compression && (this.compression = eG(Gk.supportedCompression, gd.GZipJS) ? gd.GZipJS : eG(Gk.supportedCompression, gd.Base64) ? gd.Base64 : void 0), (null === (mk = Gk.analytics) || void 0 === mk ? void 0 : mk.endpoint) && (this.analyticsDefaultEndpoint = Gk.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Vm
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", kk), this._extensions.forEach((mk => {
            var Gk;
            return null === (Gk = mk.onRemoteConfig) || void 0 === Gk ? void 0 : Gk.call(mk, kk)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (kk) {
            Ox.critical("`loaded` function failed", kk)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == GG ? void 0 : GG.hostname)) {
            const kk = GG.hostname,
              mk = this.config.internal_or_test_user_hostname;
            ("string" == typeof mk ? kk === mk : mk.test(kk)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new td(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var kk;
          this.is_capturing() && this.config.request_batching && (null === (kk = this._requestQueue) || void 0 === kk || kk.enable())
        }
        _dom_loaded() {
          this.is_capturing() && bx(this.__request_queue, (kk => this._send_retriable_request(kk))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var kk, mk, Gk, Qk, hk, ck;
          this._isPageUnloading = !0, null === (kk = this.surveys) || void 0 === kk || null === (mk = kk.handlePageUnload) || void 0 === mk || mk.call(kk), null === (Gk = this.metrics) || void 0 === Gk || Gk.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(ym), null === (Qk = this.logs) || void 0 === Qk || Qk.flushLogs("sendBeacon"), null === (hk = this._requestQueue) || void 0 === hk || hk.unload(), null === (ck = this._retryQueue) || void 0 === ck || ck.unload()) : this._shouldCapturePageleave() && this.capture(ym, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(kk) {
          tZ(this, kk)
        }
        _send_retriable_request(kk, mk) {
          this._retryQueue ? this._retryQueue.retriableRequest(kk, mk) : this._send_request(mk ? qh(qh({}, kk), {}, {
            transport: mk
          }) : kk)
        }
        _execute_array(kk) {
          Ij++;
          try {
            let mk;
            const Gk = [],
              Qk = [],
              hk = [];
            bx(kk, (kk => {
              if (kk)
                if (mk = kk[0], CG(mk)) hk.push(kk);
                else if (oG(kk)) try {
                kk.call(this)
              } catch (mk) {
                Ox.error("Error executing queued PostHog call", kk, mk)
              } else CG(kk) && "alias" === mk ? Gk.push(kk) : CG(kk) && -1 !== mk.indexOf("capture") && oG(this[mk]) ? hk.push(kk) : Qk.push(kk)
            }));
            const ck = function(kk, mk) {
              bx(kk, (function(kk) {
                try {
                  if (CG(kk[0])) {
                    let Gk = mk;
                    tx(kk, (function(kk) {
                      Gk = Gk[kk[0]].apply(Gk, kk.slice(1))
                    }))
                  } else mk[kk[0]].apply(mk, kk.slice(1))
                } catch (mk) {
                  Ox.error("Error executing queued PostHog call", kk, mk)
                }
              }))
            };
            ck(Gk, this), ck(Qk, this), ck(hk, this)
          } finally {
            Ij--
          }
        }
        push(mk) {
          if (Ij > 0 && CG(mk) && iG(mk[0])) {
            const Gk = kk.prototype[mk[0]];
            oG(Gk) && Gk.apply(this, mk.slice(1))
          } else this._execute_array([mk])
        }
        get _facebookClickIdChannel() {
          return {
            property: vk,
            persistenceKey: Sk,
            cookieName: "_fbc",
            pattern: Oj,
            register: (kk, mk) => {
              var Gk;
              return null === (Gk = this.persistence) || void 0 === Gk ? void 0 : Gk.register({
                [Sk]: {
                  value: kk,
                  delivered: mk
                }
              })
            },
            unregister: () => {
              var kk;
              return null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.unregister(Sk)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: uk,
            persistenceKey: Dk,
            cookieName: "_fbp",
            pattern: Kj,
            register: (kk, mk) => {
              var Gk;
              return null === (Gk = this.persistence) || void 0 === Gk ? void 0 : Gk.register({
                [Dk]: {
                  value: kk,
                  delivered: mk
                }
              })
            },
            unregister: () => {
              var kk;
              return null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.unregister(Dk)
            }
          }
        }
        _getPersistedMetaIdentifier(kk) {
          var mk;
          const Gk = null === (mk = this.persistence) || void 0 === mk ? void 0 : mk.get_property(kk.persistenceKey);
          return iG(Gk) && kk.pattern.test(Gk) ? {
            value: Gk,
            delivered: !1
          } : RG(Gk) && iG(Gk.value) && kk.pattern.test(Gk.value) ? {
            value: Gk.value,
            delivered: !0 === Gk.delivered
          } : void 0
        }
        _storeMetaIdentifier(kk, mk, Gk) {
          return mk === (null == Gk ? void 0 : Gk.value) ? {
            value: mk,
            pending: !Gk.delivered
          } : (kk.register(mk, !1), {
            value: mk,
            pending: !0
          })
        }
        _readMetaCookie(kk) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const mk = rx(kk.cookieName);
          return iG(mk) && kk.pattern.test(mk) ? mk : void 0
        }
        _updateFacebookClickId(kk, mk, Gk, Qk) {
          if (!this.persistence) return;
          const hk = this._facebookClickIdChannel;
          this.persistence.refreshKey(hk.persistenceKey);
          const ck = this._getPersistedMetaIdentifier(hk);
          if (Qk) return void hk.unregister();
          if (Gk) return iG(mk) && Oj.test(mk) ? this._storeMetaIdentifier(hk, mk, ck) : void hk.unregister();
          const xk = iG(kk) && Yj.test(kk) ? kk : void 0,
            Hk = this._readMetaCookie(hk);
          return Hk && ((kk, mk, Gk) => {
            const Qk = kk.split(".");
            if (mk) return Qk[3] === mk;
            if (!Gk) return !0;
            const hk = Gk.value.split(".");
            return Qk[3] === hk[3] || Number(Qk[2]) > Number(hk[2])
          })(Hk, xk, ck) ? this._storeMetaIdentifier(hk, Hk, ck) : xk ? (null == ck ? void 0 : ck.value.split(".")[3]) === xk ? {
            value: ck.value,
            pending: !ck.delivered
          } : this._storeMetaIdentifier(hk, `fb.1.${Date.now()}.${xk}`, ck) : ck ? {
            value: ck.value,
            pending: !ck.delivered
          } : void 0
        }
        _updateFacebookBrowserId(kk, mk, Gk) {
          if (!this.persistence) return;
          const Qk = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Qk.persistenceKey);
          const hk = this._getPersistedMetaIdentifier(Qk);
          if (Gk) return void Qk.unregister();
          if (mk) return iG(kk) && Kj.test(kk) ? this._storeMetaIdentifier(Qk, kk, hk) : void Qk.unregister();
          const ck = this._readMetaCookie(Qk);
          return ck ? this._storeMetaIdentifier(Qk, ck, hk) : hk ? {
            value: hk.value,
            pending: !hk.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(kk, mk) {
          if (!this.persistence) return;
          this.persistence.refreshKey(kk.persistenceKey);
          const Gk = this._getPersistedMetaIdentifier(kk);
          (null == Gk ? void 0 : Gk.value) !== mk || Gk.delivered || kk.register(mk, !0)
        }
        capture(kk, mk, Gk) {
          var Qk, hk;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Ox.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (LG(kk) || !iG(kk)) return void Ox.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === kk && this._inCookielessMode()) return;
          const ck = !this.config.opt_out_useragent_filter && this._is_bot();
          if (ck && !this.config.__preview_capture_bot_pageviews) return;
          const xk = (null == Gk ? void 0 : Gk.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == xk ? void 0 : xk.isRateLimited) return void Ox.critical("This capture call is ignored due to client rate limiting.");
          let Hk;
          (null == mk ? void 0 : mk.$current_url) && !iG(null == mk ? void 0 : mk.$current_url) && (Ox.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == mk || delete mk.$current_url), "$exception" !== kk || (null == Gk ? void 0 : Gk._originatedFromCaptureException) || Ox.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Hk = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Jk = new Date,
            dk = (null == Gk ? void 0 : Gk.timestamp) || Jk,
            Zk = Zh(null == Gk ? void 0 : Gk.uuid, hH);
          let jk = {
            uuid: Zk,
            event: kk,
            properties: this.calculateEventProperties(kk, mk || {}, dk, Zk)
          };
          "$pageview" === kk && this.config.__preview_capture_bot_pageviews && ck && (jk.event = "$bot_pageview", jk.properties.$browser_type = "bot"), xk && (jk.properties.$lib_rate_limit_remaining_tokens = xk.remainingTokens);
          const Mk = "$feature_flag_called" === kk && !1 === jk.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Gk ? void 0 : Gk.$set) && !Mk && (jk.$set = null == Gk ? void 0 : Gk.$set);
          const nk = RG(null == mk ? void 0 : mk.$set) ? mk.$set : void 0,
            ek = CG(null == mk ? void 0 : mk.$unset) ? mk.$unset : [],
            Xk = (null == Gk ? void 0 : Gk.$unset) || [],
            Uk = kk => {
              var mk;
              const Qk = !!(null == Gk ? void 0 : Gk.$set) && kk in Gk.$set;
              return {
                hasProvided: Qk || !!nk && kk in nk,
                provided: Qk ? null == Gk || null === (mk = Gk.$set) || void 0 === mk ? void 0 : mk[kk] : null == nk ? void 0 : nk[kk],
                unset: -1 !== ek.indexOf(kk) || -1 !== Xk.indexOf(kk)
              }
            },
            gk = Uk(vk),
            lk = Uk(uk),
            pk = [{
              channel: this._facebookClickIdChannel,
              hasProvided: gk.hasProvided,
              update: this._updateFacebookClickId(null == Hk ? void 0 : Hk.fbclid, gk.provided, gk.hasProvided, gk.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: lk.hasProvided,
              update: this._updateFacebookBrowserId(lk.provided, lk.hasProvided, lk.unset)
            }];
          for (const {
              channel: vk,
              hasProvided: uk,
              update: Dk
            }
            of pk) Dk && !0 === jk.properties.$process_person_profile && Dk.pending && !uk && !Mk && (jk.$set = qh({
            [vk.property]: Dk.value
          }, jk.$set));
          const qk = null == Gk ? void 0 : Gk.$unset;
          qk && (jk.$unset = qk);
          const Ck = Mk ? void 0 : this._calculate_set_once_properties(null == Gk ? void 0 : Gk.$set_once, kk !== fm, kk === Fm);
          if (Ck && (jk.$set_once = Ck), (null == Gk ? void 0 : Gk._noTruncate) || (Rk = this.config.properties_string_max_length, jk = function(kk, mk) {
              const Gk = new Set;
              return function kk(Qk, hk) {
                if (Qk !== Object(Qk)) return mk ? mk(Qk) : Qk;
                if (Gk.has(Qk)) return;
                let ck;
                if (Gk.add(Qk), CG(Qk)) ck = [], bx(Qk, (mk => {
                  ck.push(kk(mk))
                }));
                else {
                  const mk = {};
                  tx(OG(Qk) ? zx(Qk) : Qk, ((Qk, hk) => {
                    Gk.has(Qk) || (mk[hk] = kk(Qk, hk))
                  })), ck = mk
                }
                return ck
              }(kk)
            }(jk, (kk => iG(kk) ? kk.slice(0, Rk) : kk))), jk.timestamp = dk, LG(null == Gk ? void 0 : Gk.timestamp) || (jk.properties.$event_time_override_provided = !0, jk.properties.$event_time_override_system_time = Jk), Mk && (jk.properties = function(kk) {
              let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Gk = {},
                Qk = mk => {
                  void 0 !== kk[mk] && (Gk[mk] = kk[mk])
                };
              return gc.forEach(Qk), mk.forEach(Qk), Gk
            }(jk.properties, bj)), kk === Pd || kk === Ld) {
            const Gk = null == mk ? void 0 : mk[Id],
              Qk = null == mk ? void 0 : mk[Td];
            ej({
              id: Gk,
              current_iteration: Qk
            }), jk.$set = qh(qh({}, jk.$set), {}, {
              [mj({
                id: Gk,
                current_iteration: Qk
              }, kk === Ld ? "responded" : "dismissed")]: !0
            })
          } else kk === Rd && (jk.$set = qh(qh({}, jk.$set), {}, {
            [vd]: (new Date).toISOString()
          }));
          var Rk;
          if (kk === wd) {
            const kk = null == mk ? void 0 : mk[Yd];
            kk && (jk.$set = qh(qh({}, jk.$set), {}, {
              [`${Ed}/${kk}`]: (new Date).toISOString()
            }))
          }
          const Pk = qh(qh({}, jk.properties.$set), jk.$set);
          if (PG(Pk) || this.setPersonPropertiesForFlags(Pk), !vG(this.config.before_send)) {
            const kk = this._runBeforeSend(jk);
            if (!kk) return;
            jk = kk, jk.uuid = Zh(jk.uuid, hH)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Ej(kk) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Lk = pk.filter((kk => {
            let {
              channel: mk,
              update: Gk
            } = kk;
            var Qk, hk, ck;
            const xk = null !== (Qk = null === (hk = jk.$set) || void 0 === hk ? void 0 : hk[mk.property]) && void 0 !== Qk ? Qk : RG(null === (ck = jk.properties) || void 0 === ck ? void 0 : ck.$set) ? jk.properties.$set[mk.property] : void 0;
            return (null == Gk ? void 0 : Gk.pending) && xk === Gk.value
          }));
          this._internalEventEmitter.emit("eventCaptured", jk);
          const ik = null !== (Qk = null == Gk ? void 0 : Gk._url) && void 0 !== Qk ? Qk : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Ik = "recordings" === (null == Gk ? void 0 : Gk._batchKey) || /\/s\/(?:\?|$)/.test(ik),
            Tk = qh(qh(qh({
              method: "POST",
              url: ik,
              data: jk,
              compression: "best-available",
              preferSyncCompression: null == Gk ? void 0 : Gk.send_instantly,
              timestampMode: Ik ? "body" : "capture-body",
              batchKey: null == Gk ? void 0 : Gk._batchKey
            }, Ik && (null === (hk = jk.properties) || void 0 === hk ? void 0 : hk.$session_id) ? {
              batchGroup: jk.properties.$session_id + (jk.properties.$window_id ? `-${jk.properties.$window_id}` : "")
            } : {}), (null == Gk ? void 0 : Gk.transport) ? {
              transport: Gk.transport
            } : {}), Lk.length ? {
              fireCallbackOnDrop: !0,
              callback: kk => {
                if (kk.statusCode >= 200 && 300 > kk.statusCode)
                  for (const {
                      channel: mk,
                      update: Gk
                    }
                    of Lk) this._markMetaIdentifierDelivered(mk, Gk.value)
              }
            } : {});
          if (!this.config.request_batching || Gk && !(null == Gk ? void 0 : Gk._batchKey) || (null == Gk ? void 0 : Gk.send_instantly)) {
            var Sk;
            let kk;
            !Tk.transport && !Tk.callback && PG(null !== (Sk = this.config.request_headers) && void 0 !== Sk ? Sk : {}) && this._isPageUnloading && (kk = "sendBeacon"), this._send_retriable_request(Tk, kk)
          } else this._requestQueue.enqueue(Tk);
          return jk
        }
        _addCaptureHook(kk) {
          return this.on("eventCaptured", (mk => kk(mk.event, mk)))
        }
        getExtension(kk) {
          var mk;
          return null === (mk = this._browserClientAdapter) || void 0 === mk ? void 0 : mk.getExtension(kk)
        }
        _getBrowserClientAdapter() {
          var kk;
          return null !== (kk = this._browserClientAdapter) && void 0 !== kk ? kk : this._browserClientAdapter = new Lj(this)
        }
        _registerExtensionEventProperties(kk) {
          this._extensionEventPropertyProducers.push(kk);
          let mk = !0;
          return () => {
            if (!mk) return;
            mk = !1;
            const Gk = this._extensionEventPropertyProducers.indexOf(kk); - 1 !== Gk && this._extensionEventPropertyProducers.splice(Gk, 1)
          }
        }
        _processCookieIdentityChange() {
          let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var mk, Gk, Qk;
          return !!(null === (mk = this.persistence) || void 0 === mk ? void 0 : mk.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Qk = this.sessionPersistence) || void 0 === Qk || Qk.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Gk = this.featureFlags) || void 0 === Gk || Gk.reset(), kk && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(kk, mk, Gk, Qk, ck) {
          if (Gk = Gk || new Date, !this.persistence || !this.sessionPersistence) return mk;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const xk = ck ? void 0 : this.persistence.remove_event_timer(kk);
          let Hk = qh({}, mk);
          if (Hk.token = this.config.token, Hk.$config_defaults = this.config.defaults, this._inCookielessMode() && (Hk[Im] = !0), "$snapshot" === kk) {
            const kk = qh(qh({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Hk.distinct_id = kk.distinct_id, (!iG(Hk.distinct_id) && !SG(Hk.distinct_id) || IG(Hk.distinct_id)) && Ox.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Hk
          }
          const Jk = function(kk, mk, Gk) {
            let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var ck, xk, Hk, Jk;
            if (!HG) return {};
            const dk = kk ? [...NJ, ...mk || []] : [],
              [Zk, jk] = rQ(HG),
              [Mk, nk] = function(kk) {
                for (let mk = 0; Gh.length > mk; mk++) {
                  const [Gk, Qk, hk] = Gh[mk], ck = kk.match(Gk);
                  if (ck) {
                    const mk = hk && kk.match(hk) || ck;
                    return [Qk, (null == mk ? void 0 : mk[1]) || ""]
                  }
                }
                return ["", ""]
              }(HG),
              ek = function() {
                const kk = "u" > typeof navigator ? navigator : void 0;
                return (null == kk ? void 0 : kk.brave) ? {
                  brave: !0
                } : {}
              }(),
              Xk = {};
            LG(Gk) || (Xk.detectGoogleSearchApp = Gk);
            const Uk = {},
              gk = null === (ck = navigator) || void 0 === ck || null === (ck = ck.userAgentData) || void 0 === ck ? void 0 : ck.platform,
              lk = null === (xk = navigator) || void 0 === xk ? void 0 : xk.maxTouchPoints,
              pk = null == rm || null === (Hk = rm.screen) || void 0 === Hk ? void 0 : Hk.width,
              qk = null == rm || null === (Jk = rm.screen) || void 0 === Jk ? void 0 : Jk.height,
              Ck = null == rm ? void 0 : rm.devicePixelRatio;
            LG(gk) || (Uk.userAgentDataPlatform = gk), LG(lk) || (Uk.maxTouchPoints = lk), LG(pk) || (Uk.screenWidth = pk), LG(qk) || (Uk.screenHeight = qk), LG(Ck) || (Uk.devicePixelRatio = Ck);
            const Rk = Bx(Vx({
              $os: Zk,
              $os_version: jk,
              $browser: AQ(HG, navigator.vendor, ek, Xk),
              $webview_app: Mk,
              $webview_app_version: nk,
              $device: sQ(HG),
              $device_type: kh(HG, Uk),
              $timezone: aJ(),
              $timezone_offset: Qd()
            }), {
              $current_url: tJ(Qk ? Mh(null == GG ? void 0 : GG.href) : null == GG ? void 0 : GG.href, dk, VJ),
              $host: null == GG ? void 0 : GG.host,
              $pathname: null == GG ? void 0 : GG.pathname,
              $raw_user_agent: HG.length > 1e3 ? HG.substring(0, 997) + "..." : HG,
              $browser_version: FQ(HG, navigator.vendor, ek, Xk),
              $browser_language: fJ(),
              $browser_language_prefix: rJ(),
              $screen_height: null == rm ? void 0 : rm.screen.height,
              $screen_width: null == rm ? void 0 : rm.screen.width,
              $viewport_height: null == rm ? void 0 : rm.innerHeight,
              $viewport_width: null == rm ? void 0 : rm.innerWidth,
              $lib: hk.LIB_NAME,
              $lib_version: hk.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return hk.SDK_DIST_CHANNEL && (Rk.$sdk_dist_channel = hk.SDK_DIST_CHANNEL), Rk
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: kk,
              windowId: mk
            } = this.sessionManager.checkAndGetSessionAndWindowId(ck, Gk.getTime(), !0);
            Hk.$session_id = kk, Hk.$window_id = mk
          }
          this.sessionPropsManager && Bx(Hk, this.sessionPropsManager.getSessionProps());
          try {
            var dk;
            if (this.sessionRecording) {
              const mk = this.sessionRecording.sdkDebugProperties,
                Gk = !this._replayDebugPropertiesPaused && Ej(kk);
              for (const kk in mk)(Gk || eG(aj, kk)) && (Hk[kk] = mk[kk])
            }
            Hk.$sdk_debug_retry_queue_size = null === (dk = this._retryQueue) || void 0 === dk ? void 0 : dk.length
          } catch (kk) {
            Hk.$sdk_debug_error_capturing_properties = String(kk)
          }
          let Zk;
          if (this.requestRouter.region === Jj && (Hk.$lib_custom_api_host = this.config.api_host), Zk = "$pageview" !== kk || ck ? "$pageleave" !== kk || ck ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Gk) : this.pageViewManager.doPageView(Gk, Qk), Hk = Bx(Hk, Zk), "$pageview" === kk && mG && (Hk.title = mG.title), !LG(xk)) {
            const kk = Gk.getTime() - xk;
            Hk.$duration = parseFloat((kk / 1e3).toFixed(3))
          }
          HG && this.config.opt_out_useragent_filter && (Hk.$browser_type = this._is_bot() ? "bot" : "browser");
          const jk = this.persistence.properties(),
            Mk = this.sessionPersistence.properties(),
            nk = Hk.$groups,
            ek = jk.$groups;
          RG(nk) && !PG(nk) && (Hk.$groups = qh(qh({}, RG(ek) ? ek : {}), nk)), tx(["$referrer", "$referring_domain"], (kk => {
            kk in jk && delete Mk[kk]
          }));
          const Xk = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const hk of this._extensionEventPropertyProducers.slice()) try {
              Bx(Xk, hk())
            } catch (kk) {
              Ox.error("Failed to produce browser extension event properties", kk)
            }
          Hk = Bx({}, Jk, jk, Mk, qh(qh({}, Xk), Hk)), Hk.$is_identified = this._isIdentified(), CG(this.config.property_denylist) ? tx(this.config.property_denylist, (function(kk) {
            delete Hk[kk]
          })) : Ox.error(Dj + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Uk = this.config.sanitize_properties;
          Uk && (Ox.error(uj), Hk = Uk(Hk, kk));
          const gk = this._hasPersonProcessing();
          return Hk.$process_person_profile = gk, gk && !ck && this._requirePersonProcessing("_calculate_event_properties"), Hk
        }
        _calculate_set_once_properties(kk) {
          let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Qk;
          if (!this.persistence || !this._hasPersonProcessing()) return kk;
          if (this._personProcessingSetOncePropertiesSent && !Gk) return kk;
          const hk = this.persistence.get_initial_props(),
            ck = null === (Qk = this.sessionPropsManager) || void 0 === Qk ? void 0 : Qk.getSetOnceProps();
          let xk = Bx({}, hk, ck || {}, kk || {});
          const Hk = this.config.sanitize_properties;
          return Hk && (Ox.error(uj), xk = Hk(xk, "$set_once")), mk && (this._personProcessingSetOncePropertiesSent = !0), PG(xk) ? void 0 : xk
        }
        register(kk, mk) {
          var Gk;
          null === (Gk = this.persistence) || void 0 === Gk || Gk.register(kk, mk)
        }
        register_once(kk, mk, Gk) {
          var Qk;
          null === (Qk = this.persistence) || void 0 === Qk || Qk.register_once(kk, mk, Gk)
        }
        register_for_session(kk) {
          var mk, Gk;
          null === (mk = this.persistence) || void 0 === mk || mk.syncCookieProperties(), this._processCookieIdentityChange(), null === (Gk = this.sessionPersistence) || void 0 === Gk || Gk.register(kk), Object.keys(kk).forEach((kk => this._sessionRegisteredPropKeys.add(kk))), this._persistSessionRegisteredPropKeys()
        }
        unregister(kk) {
          var mk;
          null === (mk = this.persistence) || void 0 === mk || mk.unregister(kk)
        }
        unregister_for_session(kk) {
          var mk;
          null === (mk = this.sessionPersistence) || void 0 === mk || mk.unregister(kk), this._sessionRegisteredPropKeys.delete(kk), this._persistSessionRegisteredPropKeys()
        }
        _register_single(kk, mk) {
          this.register({
            [kk]: mk
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((kk => {
            var mk;
            null === (mk = this.sessionPersistence) || void 0 === mk || mk.unregister(kk)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var kk;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (kk = this.sessionPersistence) || void 0 === kk ? void 0 : kk._disabled) || !LH._is_supported()) return void LH._remove(this._sessionRegisteredPropertiesStorageKey);
          const mk = [];
          this._sessionRegisteredPropKeys.forEach((kk => mk.push(kk))), mk.length > 0 ? LH._set(this._sessionRegisteredPropertiesStorageKey, mk) : LH._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(kk, mk) {
          var Gk;
          return null === (Gk = this.featureFlags) || void 0 === Gk ? void 0 : Gk.getFeatureFlag(kk, mk)
        }
        getFeatureFlagPayload(kk) {
          var mk;
          return null === (mk = this.featureFlags) || void 0 === mk ? void 0 : mk.getFeatureFlagPayload(kk)
        }
        getFeatureFlagResult(kk, mk) {
          var Gk;
          return null === (Gk = this.featureFlags) || void 0 === Gk ? void 0 : Gk.getFeatureFlagResult(kk, mk)
        }
        getAllFeatureFlags() {
          var kk, mk;
          return null !== (kk = null === (mk = this.featureFlags) || void 0 === mk ? void 0 : mk.getAllFeatureFlags()) && void 0 !== kk ? kk : []
        }
        isFeatureEnabled(kk, mk) {
          var Gk, Qk;
          return null !== (Gk = null === (Qk = this.featureFlags) || void 0 === Qk ? void 0 : Qk.isFeatureEnabled(kk, mk)) && void 0 !== Gk ? Gk : null == mk ? void 0 : mk.defaultValue
        }
        reloadFeatureFlags() {
          var kk;
          null === (kk = this.featureFlags) || void 0 === kk || kk.reloadFeatureFlags()
        }
        updateFlags(kk, mk, Gk) {
          var Qk;
          null === (Qk = this.featureFlags) || void 0 === Qk || Qk.updateFlags(kk, mk, Gk)
        }
        updateEarlyAccessFeatureEnrollment(kk, mk, Gk) {
          var Qk;
          null === (Qk = this.featureFlags) || void 0 === Qk || Qk.updateEarlyAccessFeatureEnrollment(kk, mk, Gk)
        }
        getEarlyAccessFeatures(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          var Qk;
          return null === (Qk = this.featureFlags) || void 0 === Qk ? void 0 : Qk.getEarlyAccessFeatures(kk, mk, Gk)
        }
        on(kk, mk) {
          return this._internalEventEmitter.on(kk, mk)
        }
        onFeatureFlags(kk) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(kk) : (kk([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(kk) {
          return this.surveys ? this.surveys.onSurveysLoaded(kk) : (kk([], {
            isLoaded: !1,
            error: Sj
          }), () => {})
        }
        onSessionId(kk) {
          var mk, Gk;
          return null !== (mk = null === (Gk = this.sessionManager) || void 0 === Gk ? void 0 : Gk.onSessionId(kk)) && void 0 !== mk ? mk : () => {}
        }
        getSurveys(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(kk, mk) : kk([], {
            isLoaded: !1,
            error: Sj
          })
        }
        getActiveMatchingSurveys(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(kk, mk) : kk([], {
            isLoaded: !1,
            error: Sj
          })
        }
        onActiveMatchingSurveysChanged(kk) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(kk) : (kk([], {
            isLoaded: !1,
            error: Sj
          }), () => {})
        }
        renderSurvey(kk, mk) {
          var Gk;
          null === (Gk = this.surveys) || void 0 === Gk || Gk.renderSurvey(kk, mk)
        }
        displaySurvey(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uj;
          var Gk;
          null === (Gk = this.surveys) || void 0 === Gk || Gk.displaySurvey(kk, mk)
        }
        cancelPendingSurvey(kk) {
          var mk;
          null === (mk = this.surveys) || void 0 === mk || mk.cancelPendingSurvey(kk)
        }
        canRenderSurvey(kk) {
          var mk, Gk;
          return null !== (mk = null === (Gk = this.surveys) || void 0 === Gk ? void 0 : Gk.canRenderSurvey(kk)) && void 0 !== mk ? mk : {
            visible: !1,
            disabledReason: Sj
          }
        }
        canRenderSurveyAsync(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Gk, Qk;
          return null !== (Gk = null === (Qk = this.surveys) || void 0 === Qk ? void 0 : Qk.canRenderSurveyAsync(kk, mk)) && void 0 !== Gk ? Gk : Promise.resolve({
            visible: !1,
            disabledReason: Sj
          })
        }
        _validateIdentifyId(kk) {
          return !kk || IG(kk) ? (Ox.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === kk ? (Ox.critical(`The string "${kk}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(kk.toLowerCase()) && !["undefined", "null"].includes(kk.toLowerCase()) || (Ox.critical(`The string "${kk}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(kk, mk, Gk) {
          if (!this.__loaded || !this.persistence) return Ox.uninitializedWarning("posthog.identify");
          if (SG(kk) && (kk = kk.toString(), Ox.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(kk)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Qk = this.get_distinct_id(),
            hk = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Qk,
            ck = this._processCookieIdentityChange(!1),
            xk = this.persistence._beginCookieSyncSuppression();
          let Hk = !1;
          try {
            const Qk = this.get_distinct_id();
            this.register({
              $user_id: kk
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Qk
            }, ""), kk !== Qk && kk !== this.get_property("__alias") && (this.unregister(Ik), this.register({
              distinct_id: kk
            }));
            const xk = (this.persistence.get_property("$user_state") || "anonymous") === Nm,
              dk = kk !== Qk,
              Zk = !dk && xk;
            if (dk && xk) {
              var Jk;
              const hk = this.config.reuseAnonymousId ? {
                distinct_id: kk
              } : {
                distinct_id: kk,
                $anon_distinct_id: Qk
              };
              this.persistence.set_property(pm, Wm), this.setPersonPropertiesForFlags({
                $set: mk || {},
                $set_once: Gk || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", hk, {
                $set: mk || {},
                $set_once: Gk || {}
              }) && (this._cachedPersonProperties = Hj(kk, mk, Gk)), null === (Jk = this.featureFlags) || void 0 === Jk || Jk.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Qk)
            } else if (Zk) {
              this.persistence.set_property(pm, Wm);
              const Qk = mk || {},
                hk = Gk || {};
              this.setPersonPropertiesForFlags({
                $set: Qk,
                $set_once: hk
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Qk,
                $set_once: hk
              }) && (this._cachedPersonProperties = Hj(kk, mk, Gk))
            } else(mk || Gk) && this.setPersonProperties(mk, Gk);
            dk || hk || ck ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Uk)) : Zk && (mk || Gk) && this.reloadFeatureFlags(), Hk = !0
          } finally {
            xk && this.persistence._endCookieSyncSuppression(Hk)
          }
        }
        setPersonProperties(kk, mk) {
          if (!kk && !mk) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Gk = Hj(this.get_distinct_id(), kk, mk);
          this._cachedPersonProperties !== Gk ? (this.setPersonPropertiesForFlags({
            $set: kk || {},
            $set_once: mk || {}
          }, !0), this.capture("$set", {
            $set: kk || {},
            $set_once: mk || {}
          }) && (this._cachedPersonProperties = Gk)) : Ox.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(kk) {
          var mk;
          const Gk = (CG(kk) ? kk : [kk]).filter((kk => iG(kk) && kk.length > 0));
          0 !== Gk.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (mk = this.featureFlags) || void 0 === mk || mk.unsetPersonPropertiesForFlags(Gk, !0), this.capture("$set", {
            $unset: Gk
          }), this._cachedPersonProperties = null)
        }
        group(kk, mk, Gk) {
          var Qk;
          if (!kk || !mk) return void Ox.error("posthog.group requires a group type and group key");
          null === (Qk = this.persistence) || void 0 === Qk || Qk.syncCookieProperties(), this._processCookieIdentityChange();
          const hk = this.getGroups(),
            ck = hk[kk] !== mk;
          if (ck && this.resetGroupPropertiesForFlags(kk), this.register({
              $groups: qh(qh({}, hk), {}, {
                [kk]: mk
              })
            }), (ck || Gk) && this._hasPersonProcessing()) {
            const Qk = {
              $group_type: kk,
              $group_key: mk
            };
            Gk && (Qk.$group_set = Gk), this.capture(fm, Qk)
          }
          Gk && this.setGroupPropertiesForFlags({
            [kk]: Gk
          }), ck && !Gk && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(kk) {
          let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Gk;
          null === (Gk = this.featureFlags) || void 0 === Gk || Gk.setPersonPropertiesForFlags(kk, mk)
        }
        resetPersonPropertiesForFlags() {
          let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var mk;
          null === (mk = this.featureFlags) || void 0 === mk || mk.resetPersonPropertiesForFlags(kk)
        }
        setGroupPropertiesForFlags(kk) {
          let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Gk;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Gk = this.featureFlags) || void 0 === Gk || Gk.setGroupPropertiesForFlags(kk, mk))
        }
        resetGroupPropertiesForFlags(kk) {
          var mk;
          null === (mk = this.featureFlags) || void 0 === mk || mk.resetGroupPropertiesForFlags(kk)
        }
        reset(kk) {
          const mk = DG(kk) ? kk : null == kk ? void 0 : kk.resetDeviceID,
            Gk = DG(kk) || null == kk ? void 0 : kk.bootstrap;
          this._reset(mk, !1, Gk)
        }
        _reset(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          var Qk, hk, ck, xk, Hk, Jk;
          if (Ox.info("reset"), !this.__loaded) return Ox.uninitializedWarning("posthog.reset");
          const dk = null == Gk ? void 0 : Gk.sessionID;
          this.config.bootstrap = Gk || (null === (Qk = this._originalUserConfig) || void 0 === Qk ? void 0 : Qk.bootstrap) || {}, null === (hk = this.featureFlags) || void 0 === hk || null === (ck = hk.updateConfig) || void 0 === ck || ck.call(hk, this.config, this._shouldDisableFlags());
          const Zk = this.get_property(Lk),
            jk = this.get_property(ik),
            Mk = this.get_property(Vk);
          null === (xk = this.sessionRecording) || void 0 === xk || xk.flushBeforeIdentityReset();
          const nk = this.is_capturing();
          mk || this.consent.reset(), mk || !nk || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const ek = null === (Hk = this.persistence) || void 0 === Hk || null === (Jk = Hk._beginCookieSyncSuppression) || void 0 === Jk ? void 0 : Jk.call(Hk),
            Xk = this._isConsentTransition;
          this._isConsentTransition = Xk || mk;
          let Uk = !1;
          try {
            var gk, lk, pk, qk, Ck, Rk, Pk, Ik, Tk, vk, Sk, uk, Dk;
            if (null === (gk = this.persistence) || void 0 === gk || gk.clear(), null === (lk = this.sessionPersistence) || void 0 === lk || lk.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), LG(Mk) || null === (vk = this.persistence) || void 0 === vk || vk.register({
                $session_recording_remote_config: Mk
              }), null === (pk = this.surveys) || void 0 === pk || pk.reset(), null === (qk = this.featureFlags) || void 0 === qk || qk.reset(), null === (Ck = this.conversations) || void 0 === Ck || Ck.reset(), null === (Rk = this.logs) || void 0 === Rk || Rk.reset(), null === (Pk = this.metrics) || void 0 === Pk || Pk.reset(), null === (Ik = this.persistence) || void 0 === Ik || Ik.set_property("$user_state", "anonymous"), null === (Tk = this.sessionManager) || void 0 === Tk || Tk.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: im,
              $device_id: null
            }, "");
            else {
              const mk = this.config.get_device_id(hH());
              this.register_once({
                distinct_id: mk,
                $device_id: kk ? mk : Zk
              }, ""), kk || LG(jk) || this.register({
                [ik]: jk
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Gk && (Gk.distinctID && !this._inCookielessMode() && (null === (Dk = this.persistence) || void 0 === Dk || Dk.set_property("$user_state", Gk.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Gk.distinctID
              })), null === (Sk = this.featureFlags) || void 0 === Sk || Sk.initialize(), !vG(dk) && !(null === (uk = this.sessionManager) || void 0 === uk ? void 0 : uk.setBootstrapSessionId(dk, !0)))) {
              const kk = qh({}, Gk);
              delete kk.sessionID, this.config.bootstrap = kk
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Uk = !0
          } finally {
            var ak, wk;
            this._isConsentTransition = Xk, ek && (null === (ak = this.persistence) || void 0 === ak || null === (wk = ak._endCookieSyncSuppression) || void 0 === wk || wk.call(ak, Uk))
          }
          this.reloadFeatureFlags()
        }
        shutdown(kk) {
          var mk = this;
          return VG((function*() {
            if (!mk.__loaded) return void Ox.uninitializedWarning("posthog.shutdown");
            mk._isShutdown = !0, clearTimeout(mk._extensionInitTimeout), mk._extensionInitTimeout = void 0;
            const kk = mk._featureFlagsReloadingUnsubscribe;
            mk._featureFlagsReloadingUnsubscribe = void 0;
            for (const Gk of [() => {
                var kk;
                return null === (kk = mk.sessionRecording) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = mk.logs) || void 0 === kk ? void 0 : kk.flushLogs("sendBeacon")
              }, () => {
                var kk;
                return null === (kk = mk.metrics) || void 0 === kk ? void 0 : kk.flush("sendBeacon")
              }, () => {
                var kk;
                return null === (kk = mk.metrics) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = mk.logs) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = mk.surveys) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = mk.autocapture) || void 0 === kk ? void 0 : kk.dispose()
              }, () => null == kk ? void 0 : kk(), () => {
                var kk;
                return null === (kk = mk._requestQueue) || void 0 === kk ? void 0 : kk.unload()
              }, () => {
                var kk;
                return null === (kk = mk._retryQueue) || void 0 === kk ? void 0 : kk.unload()
              }, () => {
                var kk;
                return null === (kk = mk.featureFlags) || void 0 === kk ? void 0 : kk.destroy()
              }, () => {
                var kk;
                return null === (kk = mk.persistence) || void 0 === kk ? void 0 : kk.destroy()
              }, () => {
                var kk;
                return null === (kk = mk.sessionPersistence) || void 0 === kk ? void 0 : kk.destroy()
              }]) try {
              const kk = Gk();
              kk && oG(kk.then) && kk.then(void 0, (kk => {
                Ox.error("Error during shutdown", kk)
              }))
            } catch (kk) {
              Ox.error("Error during shutdown", kk)
            }
          }))()
        }
        setIdentity(kk, mk) {
          var Gk;
          delete this.config.identity_claims, this.config.identity_distinct_id = kk, this.config.identity_hash = mk, this.alias(kk), null === (Gk = this.conversations) || void 0 === Gk || Gk._onIdentityChanged()
        }
        clearIdentity() {
          var kk;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (kk = this.conversations) || void 0 === kk || kk._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var kk, mk;
          return null !== (kk = null === (mk = this.sessionManager) || void 0 === mk ? void 0 : mk.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== kk ? kk : ""
        }
        get_session_replay_url(kk) {
          if (!this.sessionManager) return "";
          const {
            sessionId: mk,
            sessionStartTimestamp: Gk
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Qk = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${mk}`);
          if ((null == kk ? void 0 : kk.withTimestamp) && Gk) {
            var hk;
            const mk = null !== (hk = kk.timestampLookBack) && void 0 !== hk ? hk : 10;
            if (!Gk) return Qk;
            Qk += `?t=${Math.max(Math.floor(((new Date).getTime()-Gk)/1e3)-mk,0)}`
          }
          return Qk
        }
        alias(kk, mk) {
          return kk === this.get_property("$people_distinct_id") ? (Ox.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (LG(mk) && (mk = this.get_distinct_id()), kk !== mk ? (this._register_single(Ik, kk), this.capture("$create_alias", {
            alias: kk,
            distinct_id: mk
          })) : (Ox.warn("alias matches current distinct_id - skipping api call."), this.identify(kk), -1)) : void 0
        }
        set_config(kk) {
          const mk = qh({}, this.config);
          if (RG(kk)) {
            var Gk, Qk, hk, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk;
            Bx(this.config, Vj(kk));
            const Ck = this._is_persistence_disabled();
            if (this.persistence) {
              const kk = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var gk, lk;
              if (kk && this.sessionPersistence !== this.persistence && (null === (gk = this.sessionPersistence) || void 0 === gk || gk.remove(), null === (lk = this.sessionPersistence) || void 0 === lk || lk.destroy()), this.persistence.update_config(this.config, mk, Ck), kk) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Ud(qh(qh({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Ck, !1);
              else {
                var pk;
                null === (pk = this.sessionPersistence) || void 0 === pk || pk.update_config(qh(qh({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), qh(qh({}, mk), {}, {
                  persistence: "sessionStorage"
                }), Ck)
              }
            }
            const Rk = this._checkLocalStorageForDebug(this.config.debug);
            var qk;
            DG(Rk) && (this.config.debug = Rk), DG(this.config.debug) && (this.config.debug ? (ck.DEBUG = !0, jH._is_supported() && jH._set("ph_debug", !0), Ox.info("set_config", {
              config: kk,
              oldConfig: mk,
              newConfig: qh({}, this.config)
            })) : (ck.DEBUG = !1, jH._is_supported() && jH._remove("ph_debug"))), null === (Gk = this.featureFlags) || void 0 === Gk || null === (Qk = Gk.updateConfig) || void 0 === Qk || Qk.call(Gk, this.config, this._shouldDisableFlags()), null === (hk = this.exceptionObserver) || void 0 === hk || hk.onConfigChange(), null === (xk = this.exceptions) || void 0 === xk || xk.onConfigChange(), null === (Hk = this.metrics) || void 0 === Hk || Hk.onConfigChange(), null === (Jk = this.webMCP) || void 0 === Jk || Jk.startIfEnabled(), null === (dk = this.sessionRecording) || void 0 === dk || dk.startIfEnabledOrStop(), null === (Zk = this.tracingHeaders) || void 0 === Zk || Zk.startIfEnabledOrStop(), null === (jk = this.autocapture) || void 0 === jk || jk.startIfEnabled(), null === (Mk = this.heatmaps) || void 0 === Mk || Mk.startIfEnabled(), ("capture_pageview" in kk || "disable_capture_url_hashes" in kk) && (null === (qk = this.historyAutocapture) || void 0 === qk || qk.startIfEnabledOrStop()), null === (nk = this.exceptionObserver) || void 0 === nk || nk.startIfEnabledOrStop(), null === (ek = this.deadClicksAutocapture) || void 0 === ek || ek.startIfEnabledOrStop(), null === (Xk = this.surveys) || void 0 === Xk || Xk.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Uk = this.externalIntegrations) || void 0 === Uk || Uk.startIfEnabledOrStop(), !mk.segment && this.config.segment && this.persistence && PJ(this, Tj, !1)
          }
        }
        _overrideSDKInfo(kk, mk) {
          ck.LIB_NAME = kk, ck.LIB_VERSION = mk
        }
        startSessionRecording(kk) {
          const mk = !0 === kk,
            Gk = {
              sampling: mk || !!(null == kk ? void 0 : kk.sampling),
              linked_flag: mk || !!(null == kk ? void 0 : kk.linked_flag),
              url_trigger: mk || !!(null == kk ? void 0 : kk.url_trigger),
              event_trigger: mk || !!(null == kk ? void 0 : kk.event_trigger)
            };
          var Qk, hk, ck, xk, Hk;
          Object.values(Gk).some(Boolean) && (null === (Qk = this.sessionManager) || void 0 === Qk || Qk.checkAndGetSessionAndWindowId(), Gk.sampling && (null === (hk = this.sessionRecording) || void 0 === hk || hk.overrideSampling()), Gk.linked_flag && (null === (ck = this.sessionRecording) || void 0 === ck || ck.overrideLinkedFlag()), Gk.url_trigger && (null === (xk = this.sessionRecording) || void 0 === xk || xk.overrideTrigger("url")), Gk.event_trigger && (null === (Hk = this.sessionRecording) || void 0 === Hk || Hk.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var kk;
          return !!(null === (kk = this.sessionRecording) || void 0 === kk ? void 0 : kk.started)
        }
        captureException(kk, mk) {
          try {
            if (!this.exceptions) return;
            const Gk = this.exceptions.buildProperties(kk, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(qh(qh({}, Gk), mk))
          } catch (kk) {
            return
          }
        }
        addExceptionStep(kk, mk) {
          var Gk;
          null === (Gk = this.exceptions) || void 0 === Gk || Gk.addExceptionStep(kk, mk)
        }
        captureLog(kk) {
          var mk;
          null === (mk = this.logs) || void 0 === mk || mk.captureLog(kk)
        }
        get logger() {
          var mk, Gk;
          return null !== (mk = null === (Gk = this.logs) || void 0 === Gk ? void 0 : Gk.logger) && void 0 !== mk ? mk : kk._noopLogger
        }
        startExceptionAutocapture(kk) {
          this.set_config({
            capture_exceptions: null == kk || kk
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(kk) {
          var mk, Gk;
          return null !== (mk = null === (Gk = this.toolbar) || void 0 === Gk ? void 0 : Gk.loadToolbar(kk)) && void 0 !== mk && mk
        }
        get_property(kk) {
          var mk;
          return null === (mk = this.persistence) || void 0 === mk ? void 0 : mk.props[kk]
        }
        getSessionProperty(kk) {
          var mk;
          return null === (mk = this.sessionPersistence) || void 0 === mk ? void 0 : mk.props[kk]
        }
        toString() {
          var kk;
          let mk = null !== (kk = this.config.name) && void 0 !== kk ? kk : tj;
          return mk !== tj && (mk = "posthog." + mk), mk
        }
        _isIdentified() {
          var kk, mk;
          return "identified" === (null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.get_property("$user_state")) || "identified" === (null === (mk = this.sessionPersistence) || void 0 === mk ? void 0 : mk.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var kk, mk;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && PG(this.getGroups()) && !(null === (kk = this.persistence) || void 0 === kk || null === (kk = kk.props) || void 0 === kk ? void 0 : kk.__alias) && !(null === (mk = this.persistence) || void 0 === mk || null === (mk = mk.props) || void 0 === mk ? void 0 : mk.$epp))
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
        _requirePersonProcessing(kk) {
          return "never" === this.config.person_profiles ? (Ox.error(kk + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Lm, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const kk = this.consent.isOptedOut();
          return this.config.disable_persistence || kk && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var kk, mk;
          const Gk = this._is_persistence_disabled();
          var Qk, hk, ck;
          return this.is_capturing() || null === (Qk = this.logs) || void 0 === Qk || Qk._onOptOut(), (null === (kk = this.persistence) || void 0 === kk ? void 0 : kk._disabled) !== Gk && (null === (hk = this.persistence) || void 0 === hk || hk.set_disabled(Gk)), (null === (mk = this.sessionPersistence) || void 0 === mk ? void 0 : mk._disabled) !== Gk && (null === (ck = this.sessionPersistence) || void 0 === ck || ck.set_disabled(Gk)), this._persistSessionRegisteredPropKeys(), Gk
        }
        opt_in_capturing(mk) {
          var Gk;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Qk, hk, ck, xk, Hk, Jk;
              null === (Qk = this.sessionRecording) || void 0 === Qk || Qk.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (hk = this.sessionManager) || void 0 === hk || hk.destroy(), null === (ck = this.pageViewManager) || void 0 === ck || ck.destroy(), this.sessionManager = new rZ(this), this.pageViewManager = new TJ(this), this.persistence && (this.sessionPropsManager = new AZ(this, this.sessionManager, this.persistence));
              const mk = null !== (xk = null === (Hk = this.config.__extensionClasses) || void 0 === Hk ? void 0 : Hk.sessionRecording) && void 0 !== xk ? xk : null === (Jk = kk.__defaultExtensionClasses) || void 0 === Jk ? void 0 : Jk.sessionRecording;
              var dk, Zk;
              mk && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new mk(this)), this._lastRemoteConfig && (null === (dk = this.sessionRecording) || void 0 === dk || null === (Zk = dk.onRemoteConfig) || void 0 === Zk || Zk.call(dk, this._lastRemoteConfig)))
            }
            var jk, Mk;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Gk = this.sessionRecording) || void 0 === Gk || Gk.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (jk = this.surveys) || void 0 === jk || jk.loadIfEnabled()), (LG(null == mk ? void 0 : mk.captureEventName) || (null == mk ? void 0 : mk.captureEventName)) && this.capture(null !== (Mk = null == mk ? void 0 : mk.captureEventName) && void 0 !== Mk ? Mk : "$opt_in", null == mk ? void 0 : mk.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Ox.warn(vj)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Ox.warn(vj)
        }
        _enterCookielessMode() {
          var kk, mk;
          const Gk = this.sessionRecording;
          null == Gk || Gk.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: im,
            $device_id: null
          }), this._removeExtension(Gk), this.sessionRecording = void 0, null === (kk = this.sessionManager) || void 0 === kk || kk.destroy(), null === (mk = this.pageViewManager) || void 0 === mk || mk.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const kk = this.consent.consent;
          return 1 === kk ? "granted" : 0 === kk ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return kG ? sZ(kG, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          mG && ("visible" === mG.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Am, {
            title: mG.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (mG.removeEventListener(Ck, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Fx(mG, Ck, this._visibilityStateListener)))
        }
        debug(kk) {
          !1 === kk ? (null == rm || rm.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == rm || rm.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const kk = this._originalUserConfig || {};
          return "advanced_disable_flags" in kk ? !!kk.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Ox.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(kk, mk, Gk, Qk, hk) {
            const ck = mk in kk && !vG(kk[mk]),
              xk = Gk in kk && !vG(kk[Gk]);
            return ck ? kk[mk] : !!xk && (hk && hk.warn(`Config field '${Gk}' is deprecated. Please use '${mk}' instead. The old field will be removed in a future major version.`), kk[Gk])
          }(kk, "advanced_disable_flags", "advanced_disable_decide", 0, Ox)
        }
        _runBeforeSend(kk) {
          var mk;
          if (vG(this.config.before_send)) return kk;
          const Gk = Object.keys(null !== (mk = kk.properties) && void 0 !== mk ? mk : {}).filter(wG),
            Qk = CG(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let hk = kk;
          for (const ck of Qk) try {
            if (hk = ck(hk), vG(hk)) {
              const mk = `Event '${kk.event}' was rejected in beforeSend function`;
              return aG(kk.event) ? Ox.warn(`${mk}. This can cause unexpected behavior.`) : Ox.info(mk), null
            }
            hk.properties && !PG(hk.properties) || Ox.warn(`Event '${kk.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (mk) {
            return Ox.error(`Error in beforeSend function for event '${kk.event}':`, mk), null
          }
          for (const ck of Gk)
            if (hk.properties && vG(hk.properties[ck])) return Ox.warn(`Event '${kk.event}' had its '${ck}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return hk
        }
        getPageViewId() {
          var kk;
          return null === (kk = this.pageViewManager._currentPageview) || void 0 === kk ? void 0 : kk.pageViewId
        }
        captureTraceFeedback(kk, mk) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(kk),
            $ai_feedback_text: mk
          })
        }
        captureTraceMetric(kk, mk, Gk) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(kk),
            $ai_metric_name: mk,
            $ai_metric_value: String(Gk)
          })
        }
        _checkLocalStorageForDebug(kk) {
          const mk = DG(kk) && !kk,
            Gk = jH._is_supported() && "true" === jH._get("ph_debug");
          return !mk && (!!Gk || kk)
        }
      };
    Aj.__defaultExtensionClasses = {}, Aj._noopLogger = (() => {
        const kk = () => {};
        return {
          trace: kk,
          debug: kk,
          info: kk,
          warn: kk,
          error: kk,
          fatal: kk
        }
      })(),
      function(kk, mk) {
        for (let Gk = 0; mk.length > Gk; Gk++) kk.prototype[mk[Gk]] = Wx(kk.prototype[mk[Gk]])
      }(Aj, ["identify"]);
    var yj = class {
      constructor(kk) {
        this.disabled = !1 === kk;
        const mk = RG(kk) ? kk : {};
        this.thresholdPx = mk.threshold_px || 30, this.timeoutMs = mk.timeout_ms || 1e3, this.clickCount = mk.click_count || 3, this.clicks = []
      }
      isRageClick(kk, mk, Gk) {
        if (this.disabled) return !1;
        const Qk = this.clicks[this.clicks.length - 1];
        if (Qk && Math.abs(kk - Qk.x) + Math.abs(mk - Qk.y) < this.thresholdPx && this.timeoutMs > Gk - Qk.timestamp) {
          if (this.clicks.push({
              x: kk,
              y: mk,
              timestamp: Gk
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: kk,
          y: mk,
          timestamp: Gk
        }];
        return !1
      }
    };
    const Fj = "$copy_autocapture",
      fj = Kx("[AutoCapture]");

    function rj(kk, mk) {
      return mk.length > kk ? mk.slice(0, kk) + "..." : mk
    }

    function sj(kk) {
      if (kk.previousElementSibling) return kk.previousElementSibling;
      let mk = kk;
      do {
        mk = mk.previousSibling
      } while (mk && !vH(mk));
      return mk
    }
    var kM = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(kk) {
          var mk;
          if (!cJ(kk)) return !0;
          const Gk = null !== (mk = this._refreshConfig().css_selector_ignorelist) && void 0 !== mk ? mk : WH,
            Qk = new Set;
          let hk = kk;
          for (; hk;) {
            if (Qk.size >= 1e3 || Qk.has(hk)) return !0;
            Qk.add(hk);
            const kk = hk,
              mk = EH(kk);
            if (eG(mk, "ph-no-capture") || eG(mk, "ph-sensitive") || xJ(kk) || Gk.some((mk => tH(kk, mk)))) return !0;
            const ck = hk.parentNode;
            hk = DH(ck) ? ck.host : ck && vH(ck) ? ck : null
          }
          return !1
        }
        _trackPointer(kk) {
          if (!this.isEnabled || "pointercancel" === kk.type) return void this._clearPointer();
          if ("pointerdown" === kk.type) {
            this._clearPointer();
            const Gk = KH(kk);
            var mk;
            return void(kk.isPrimary && 0 === kk.button && !kk.ctrlKey && Gk && vH(Gk) && (this._pointerDown = {
              target: Gk,
              excluded: this._isExcludedPointerTarget(Gk),
              id: kk.pointerId,
              x: kk.clientX,
              y: kk.clientY,
              released: !1,
              distinctId: null === (mk = this._client) || void 0 === mk ? void 0 : mk.distinctId
            }))
          }
          const Gk = this._pointerDown;
          Gk && (kk.pointerId !== Gk.id || Math.abs(kk.clientX - Gk.x) > 5 || Math.abs(kk.clientY - Gk.y) > 5 ? this._clearPointer() : "pointerup" === kk.type && (Gk.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(kk) {
          var mk;
          const Gk = this._pointerDown;
          this._clearPointer();
          const Qk = KH(kk);
          if ((null == Gk ? void 0 : Gk.released) && Gk.target.isConnected && Gk.distinctId === (null === (mk = this._client) || void 0 === mk ? void 0 : mk.distinctId) && kk.pointerId === Gk.id && (kk.detail > 0 || "touch" === kk.pointerType || "pen" === kk.pointerType) && 0 === kk.button && 5 >= Math.abs(kk.clientX - Gk.x) && 5 >= Math.abs(kk.clientY - Gk.y) && Qk && (SH(Qk, "html") || SH(Qk, "body"))) {
            var hk;
            if (Gk.excluded) return null;
            const kk = null !== (hk = this._refreshConfig().css_selector_ignorelist) && void 0 !== hk ? hk : WH;
            return [Qk, null == mG ? void 0 : mG.documentElement, null == mG ? void 0 : mG.body].some((mk => {
              if (!mk) return !1;
              const Gk = EH(mk);
              return eG(Gk, "ph-no-capture") || eG(Gk, "ph-sensitive") || !cJ(mk) || xJ(mk) || kk.some((kk => tH(mk, kk)))
            })) ? null : Gk.target
          }
        }
        constructor(kk) {
          this._configSource = kk, this.name = qj, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new yj(this._config.rageclick), this._elementSelectors = null
        }
        setup(kk) {
          this._compileUrlPatterns(), this._client = kk;
          const mk = kk.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? mk.dispose() : (this._remoteConfigSubscription = mk, this.startIfEnabled())
        }
        dispose() {
          var kk;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var kk, mk;
          return this._refreshConfig(), this._config.url_allowlist = null === (kk = this._config.url_allowlist) || void 0 === kk ? void 0 : kk.map((kk => new RegExp(kk))), this._config.url_ignorelist = null === (mk = this._config.url_ignorelist) || void 0 === mk ? void 0 : mk.map((kk => new RegExp(kk))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void fj.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!rm || !mG) return;
          const kk = this._domEventHandler = kk => {
            kk = kk || (null == rm ? void 0 : rm.event);
            try {
              if ("blur" === kk.type) return void this._clearPointer();
              if (0 === kk.type.indexOf("pointer")) return void this._trackPointer(kk);
              const mk = "click" === kk.type ? this._recoverClickTarget(kk) : void 0;
              if (TG(mk)) return;
              this._captureEvent(kk, "$autocapture", mk)
            } catch (kk) {
              fj.error("Failed to capture event", kk)
            }
          };
          if (Fx(rm, "blur", kk), Fx(mG, "submit", kk, {
              capture: !0
            }), Fx(mG, "change", kk, {
              capture: !0
            }), Fx(mG, "click", kk, {
              capture: !0
            }), tx(["pointerdown", "pointermove", "pointerup", "pointercancel"], (mk => {
              Fx(mG, mk, kk, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const kk = this._copiedTextHandler = kk => {
              kk = kk || (null == rm ? void 0 : rm.event);
              try {
                this._captureEvent(kk, Fj)
              } catch (kk) {
                fj.error("Failed to capture clipboard event", kk)
              }
            };
            Fx(mG, "copy", kk, {
              capture: !0
            }), Fx(mG, "cut", kk, {
              capture: !0
            }), Fx(mG, "paste", kk, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == rm || rm.removeEventListener("blur", this._domEventHandler), tx(["pointerdown", "pointermove", "pointerup", "pointercancel"], (kk => {
            null == mG || mG.removeEventListener(kk, this._domEventHandler, !0)
          })), null == mG || mG.removeEventListener("submit", this._domEventHandler, !0), null == mG || mG.removeEventListener("change", this._domEventHandler, !0), null == mG || mG.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == mG || mG.removeEventListener("copy", this._copiedTextHandler, !0), null == mG || mG.removeEventListener("cut", this._copiedTextHandler, !0), null == mG || mG.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(kk) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !kk.ok) return void this.startIfEnabled();
          const mk = kk.config;
          mk.elementsChainAsString && (this._elementsChainAsString = mk.elementsChainAsString);
          const Gk = mk.autocapture_opt_out;
          var Qk;
          DG(Gk) && (null === (Qk = this._client) || void 0 === Qk || Qk.kv.set("$autocapture_disabled_server_side", Gk), this._isDisabledServerSide = Gk), this.startIfEnabled()
        }
        setElementSelectors(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          kk.size ? this._elementSelectorsByOwner.set(mk, new Set(kk)) : this._elementSelectorsByOwner.delete(mk);
          const Gk = new Set;
          this._elementSelectorsByOwner.forEach((kk => {
            kk.forEach((kk => Gk.add(kk)))
          })), this._elementSelectors = Gk
        }
        getElementSelectors(kk, mk) {
          var Gk;
          const Qk = [];
          return null === (Gk = this._elementSelectors) || void 0 === Gk || Gk.forEach((Gk => {
            const hk = null == mG ? void 0 : mG.querySelectorAll(Gk);
            null == hk || hk.forEach((hk => {
              kk !== hk && mk !== hk || eG(Qk, Gk) || Qk.push(Gk)
            }))
          })), Qk
        }
        get isEnabled() {
          var kk, mk;
          if (this._disposed) return !1;
          const Gk = null === (kk = this._client) || void 0 === kk ? void 0 : kk.kv.get(wk),
            Qk = this._isDisabledServerSide,
            hk = this._refreshConfig();
          if (!hk.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const ck = hk.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (TG(Qk) && !DG(Gk) && !ck) return !1;
          const xk = null !== (mk = this._isDisabledServerSide) && void 0 !== mk ? mk : !!Gk;
          return !!hk.enabled && !xk
        }
        _captureEvent(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Gk = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Qk = Gk || KH(kk);
          uH(Qk) && (Qk = Qk.parentNode || null);
          const hk = this._compileUrlPatterns();
          var ck;
          "$autocapture" === mk && "click" === kk.type && kk instanceof MouseEvent && hk.rageclick && (null === (ck = this.rageclicks) || void 0 === ck ? void 0 : ck.isRageClick(kk.clientX, kk.clientY, kk.timeStamp || (new Date).getTime())) && GJ(Qk, hk.rageclick) && this._captureEvent(kk, "$rageclick", Gk);
          const xk = mk === Fj,
            Hk = xk ? qh(qh({}, hk), {}, {
              dom_event_allowlist: void 0
            }) : hk;
          if (Qk && function(kk, mk, Gk, Qk, hk, ck) {
              var xk;
              if (!rm || QJ(kk)) return !1;
              if ((null == Gk ? void 0 : Gk.url_allowlist) && !wH(Gk.url_allowlist, ck)) return !1;
              if ((null == Gk ? void 0 : Gk.url_ignorelist) && wH(Gk.url_ignorelist, ck)) return !1;
              if (null == Gk ? void 0 : Gk.dom_event_allowlist) {
                const kk = Gk.dom_event_allowlist;
                if (kk && !kk.some((kk => mk.type === kk))) return !1
              }
              const {
                parentIsUsefulElement: Hk,
                targetElementList: Jk
              } = hJ(kk, Qk);
              if (! function(kk, mk) {
                  const Gk = null == mk ? void 0 : mk.element_allowlist;
                  if (LG(Gk)) return !0;
                  for (const Qk of kk)
                    if (Gk.some((kk => Qk.tagName.toLowerCase() === kk))) return !0;
                  return !1
                }(Jk, Gk)) return !1;
              if (!BH(Jk, null == Gk ? void 0 : Gk.css_selector_allowlist)) return !1;
              if (BH(Jk, null !== (xk = null == Gk ? void 0 : Gk.css_selector_ignorelist) && void 0 !== xk ? xk : WH)) return !1;
              try {
                const Gk = rm.getComputedStyle(kk);
                if (Gk && "pointer" === Gk.getPropertyValue("cursor") && "click" === mk.type) return !0
              } catch (kk) {}
              const dk = kk.tagName.toLowerCase();
              switch (dk) {
                case "html":
                  return !1;
                case "form":
                  return (hk || ["submit"]).indexOf(mk.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (hk || ["change", "click"]).indexOf(mk.type) >= 0;
                default:
                  return Hk ? (hk || ["click"]).indexOf(mk.type) >= 0 : (hk || ["click"]).indexOf(mk.type) >= 0 && (bH.indexOf(dk) > -1 || "true" === kk.getAttribute("contenteditable"))
              }
            }(Qk, kk, Hk, xk, xk ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: hk.getCurrentUrl
              }
            })) {
            var Jk;
            const {
              props: Gk,
              explicitNoCapture: ck,
              target: xk
            } = function(kk, mk) {
              let {
                e: Gk,
                maskAllElementAttributes: Qk,
                maskAllText: hk,
                elementAttributeIgnoreList: ck,
                elementsChainAsString: xk,
                disableCaptureUrlHashes: Hk
              } = mk;
              var Jk, dk;
              if (!vH(kk)) return {
                props: {}
              };
              const Zk = [kk],
                jk = new Set([kk]);
              let Mk = kk;
              for (; Mk.parentNode && !SH(Mk, "body") && 1e3 > Zk.length;)
                if (DH(Mk.parentNode)) {
                  const kk = Mk.parentNode.host;
                  if (jk.has(kk)) break;
                  jk.add(kk), Zk.push(kk), Mk = kk
                } else {
                  if (!vH(Mk.parentNode)) break;
                  if (jk.has(Mk.parentNode)) break;
                  jk.add(Mk.parentNode), Zk.push(Mk.parentNode), Mk = Mk.parentNode
                } const nk = "click" === Gk.type && "http://www.w3.org/2000/svg" === kk.namespaceURI ? Zk.findIndex((kk => SH(kk, "button") || SH(kk, "a"))) : -1;
              nk > 0 && (hk = hk || Zk.slice(0, nk + 1).some((kk => !cJ(kk) || xJ(kk))));
              const ek = [],
                Xk = {};
              let Uk, gk = !1,
                lk = !1;
              if (tx(Zk, (kk => {
                  const mk = cJ(kk);
                  if (SH(kk, "a") && !Qk && !(null == ck ? void 0 : ck.includes("href"))) {
                    const Gk = kk.getAttribute("href");
                    gk = !!(mk && Gk && eJ(Gk)) && (Hk ? Mh(Gk) : Gk)
                  }
                  eG(EH(kk), "ph-no-capture") && (lk = !0), ek.push(function(kk, mk, Gk, Qk) {
                    let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const ck = kk.tagName.toLowerCase(),
                      xk = {
                        tag_name: ck
                      };
                    bH.indexOf(ck) > -1 && !Gk && (xk.$el_text = "a" === ck.toLowerCase() || "button" === ck.toLowerCase() ? rj(1024, XJ(kk)) : rj(1024, OH(kk)));
                    const Hk = EH(kk);
                    mk || (null == Qk ? void 0 : Qk.includes("class")) || 0 >= Hk.length || (xk.classes = Hk.filter((function(kk) {
                      return "" !== kk
                    }))), tx(kk.attributes, (function(Gk) {
                      var ck;
                      if ((!xJ(kk) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Gk.name)) && !(null == Qk ? void 0 : Qk.includes(Gk.name)) && !mk && eJ(Gk.value) && (!iG(ck = Gk.name) || "_ngcontent" !== ck.substring(0, 10) && "_nghost" !== ck.substring(0, 7))) {
                        let kk = Gk.value;
                        "class" === Gk.name && (kk = aH(kk).join(" ")), xk["attr__" + Gk.name] = rj(1024, "href" === Gk.name && hk ? Mh(kk) : kk)
                      }
                    }));
                    let Jk = 1,
                      dk = 1,
                      Zk = kk;
                    for (; Zk = sj(Zk);) Jk++, Zk.tagName === kk.tagName && dk++;
                    return xk.nth_child = Jk, xk.nth_of_type = dk, xk
                  }(kk, Qk, hk, ck, Hk)), tx(function(kk) {
                    if (!cJ(kk)) return {};
                    const mk = {};
                    return tx(kk.attributes, (function(kk) {
                      if (kk.name && 0 === kk.name.indexOf("data-ph-capture-attribute")) {
                        const Gk = kk.name.replace("data-ph-capture-attribute-", ""),
                          Qk = kk.value;
                        Gk && Qk && eJ(Qk) && (mk[Gk] = Qk)
                      }
                    })), mk
                  }(kk), ((kk, mk) => {
                    ({}).hasOwnProperty.call(Xk, mk) || (Xk[mk] = kk)
                  }))
                })), lk) return {
                props: {},
                explicitNoCapture: lk
              };
              if (nk > 0 && (kk = Zk[nk], ek.splice(0, nk)), hk || (ek[0].$el_text = SH(kk, "a") || SH(kk, "button") ? XJ(kk) : OH(kk)), gk) {
                var pk, qk;
                ek[0].attr__href = gk;
                const kk = null === (pk = KJ(gk)) || void 0 === pk ? void 0 : pk.host,
                  mk = null == rm || null === (qk = rm.location) || void 0 === qk ? void 0 : qk.host;
                kk && mk && kk !== mk && (Uk = gk)
              }
              return {
                props: Bx((Rk = Gk.type, {
                  $event_type: Rk,
                  $ce_version: 1
                }), xk ? {} : {
                  $elements: ek
                }, {
                  $elements_chain: (Ck = ek, CG(Ck) ? function(kk) {
                    return kk.map((kk => {
                      var mk, Gk;
                      let Qk = "";
                      if (kk.tag_name && (Qk += kk.tag_name), kk.attr_class) {
                        kk.attr_class.sort();
                        for (const mk of kk.attr_class) Qk += `.${mk.replace(/"/g,"")}`
                      }
                      const hk = qh(qh(qh(qh({}, kk.text ? {
                          text: kk.text
                        } : {}), {}, {
                          "nth-child": null !== (mk = kk.nth_child) && void 0 !== mk ? mk : 0,
                          "nth-of-type": null !== (Gk = kk.nth_of_type) && void 0 !== Gk ? Gk : 0
                        }, kk.href ? {
                          href: kk.href
                        } : {}), kk.attr_id ? {
                          attr_id: kk.attr_id
                        } : {}), kk.attributes),
                        ck = {};
                      return Nx(hk).sort(((kk, mk) => {
                        let [Gk] = kk, [Qk] = mk;
                        return function(kk, mk) {
                          return mk > kk ? -1 : kk > mk ? 1 : 0
                        }(Gk, Qk)
                      })).forEach((kk => {
                        let [mk, Gk] = kk;
                        return ck[gJ(mk.toString())] = gJ(Gk.toString())
                      })), Qk += ":", Qk += Nx(ck).map((kk => {
                        let [mk, Gk] = kk;
                        return `${mk}="${Gk}"`
                      })).join(""), Qk
                    })).join(";")
                  }(function(kk) {
                    return kk.map((kk => {
                      var mk, Gk;
                      const Qk = {
                        text: null === (mk = kk.$el_text) || void 0 === mk ? void 0 : mk.slice(0, 400),
                        tag_name: kk.tag_name,
                        href: null === (Gk = kk.attr__href) || void 0 === Gk ? void 0 : Gk.slice(0, 2048),
                        attr_class: lJ(kk),
                        attr_id: kk.attr__id,
                        nth_child: kk.nth_child,
                        nth_of_type: kk.nth_of_type,
                        attributes: {}
                      };
                      return Nx(kk).filter((kk => {
                        let [mk] = kk;
                        return 0 === mk.indexOf("attr__")
                      })).forEach((kk => {
                        let [mk, Gk] = kk;
                        return Qk.attributes[mk] = Gk
                      })), Qk
                    }))
                  }(Ck)) : "")
                }, (null === (Jk = ek[0]) || void 0 === Jk ? void 0 : Jk.$el_text) ? {
                  $el_text: null === (dk = ek[0]) || void 0 === dk ? void 0 : dk.$el_text
                } : {}, Uk && "click" === Gk.type ? {
                  $external_click_url: Uk
                } : {}, Xk),
                target: kk
              };
              var Ck, Rk
            }(Qk, {
              e: kk,
              maskAllElementAttributes: hk.maskAllElementAttributes,
              maskAllText: hk.maskAllText,
              elementAttributeIgnoreList: hk.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: hk.disableCaptureUrlHashes
            });
            if (ck) return !1;
            const Hk = this.getElementSelectors(Qk, xk);
            if (Hk && Hk.length > 0 && (Gk.$element_selectors = Hk), mk === Fj) {
              const mk = kk.type || "clipboard";
              if ("paste" !== mk) {
                var dk, Zk;
                const kk = null == rm || null === (dk = rm.getSelection()) || void 0 === dk ? void 0 : dk.toString(),
                  mk = YH(kk);
                if (!mk) return !1;
                Gk.$selected_content = mk, Gk.$clipboard_text_length = null !== (Zk = null == kk ? void 0 : kk.length) && void 0 !== Zk ? Zk : 0
              }
              Gk.$copy_type = mk
            }
            return null === (Jk = this._client) || void 0 === Jk || Jk.capture(mk, Gk), !0
          }
        }
        isBrowserSupported() {
          return oG(null == mG ? void 0 : mG.querySelectorAll)
        }
      },
      mM = class {
        constructor(kk) {
          this._instance = kk
        }
        refresh(kk) {
          const mk = this._instance.config,
            Gk = RG(mk.autocapture) ? mk.autocapture : void 0;
          kk.enabled = !!mk.autocapture, kk.rageclick = mk.rageclick, kk.maskAllElementAttributes = mk.mask_all_element_attributes, kk.maskAllText = mk.mask_all_text, kk.disableCaptureUrlHashes = mk.disable_capture_url_hashes, kk.getCurrentUrl = mk.get_current_url, kk.remoteRequestsDisabled = this._instance._shouldDisableFlags(), kk.url_allowlist = null == Gk ? void 0 : Gk.url_allowlist, kk.url_ignorelist = null == Gk ? void 0 : Gk.url_ignorelist, kk.dom_event_allowlist = null == Gk ? void 0 : Gk.dom_event_allowlist, kk.element_allowlist = null == Gk ? void 0 : Gk.element_allowlist, kk.css_selector_allowlist = null == Gk ? void 0 : Gk.css_selector_allowlist, kk.css_selector_ignorelist = null == Gk ? void 0 : Gk.css_selector_ignorelist, kk.element_attribute_ignorelist = null == Gk ? void 0 : Gk.element_attribute_ignorelist, kk.capture_copied_text = null == Gk ? void 0 : Gk.capture_copied_text
        }
      };
    const GM = Kx("[ExceptionAutocapture]"),
      QM = () => {},
      hM = kk => {
        var mk;
        if (oG(kk)) return null !== (mk = kk.__posthog_layer__) && void 0 !== mk ? mk : kk.__rrweb_layer__
      };

    function cM(kk, mk, Gk) {
      try {
        if (!(mk in kk)) return QM;
        const Qk = {
            next: kk[mk]
          },
          hk = Gk((function() {
            for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
            return Qk.next.apply(this, mk)
          }));
        return oG(hk) && (hk.prototype = hk.prototype || {}, Object.defineProperties(hk, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Qk
          }
        })), kk[mk] = hk, () => {
          if (kk[mk] === hk) return void(kk[mk] = Qk.next);
          let Gk = kk[mk],
            ck = hM(Gk);
          for (; ck;) {
            if (ck.next === hk) return void(ck.next = Qk.next);
            Gk = ck.next, ck = hM(Gk)
          }
        }
      } catch (kk) {
        return QM
      }
    }
    const xM = Kx("[TracingHeaders]"),
      HM = Kx("[Web Vitals]"),
      JM = 9e5,
      dM = ["CLS", "FCP", "INP", "LCP"],
      ZM = ["INP", "LCP"],
      jM = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      MM = "disabled",
      nM = "lazy_loading",
      eM = Kx("[SessionRecording]"),
      XM = [um, Dm, am, wm, Em, Ym, Om, Km, bm],
      UM = Kx("[Heatmaps]");

    function gM(kk) {
      return RG(kk) && "clientX" in kk && "clientY" in kk && SG(kk.clientX) && SG(kk.clientY)
    }
    const lM = Kx("[Product Tours]"),
      pM = kk => {
        var mk;
        return !kk.config.disable_product_tours && !!(null === (mk = kk.persistence) || void 0 === mk ? void 0 : mk.get_property(Bk))
      },
      qM = ["$set_once", "$set"],
      CM = Kx("[SiteApps]"),
      oM = "Error while initializing PostHog app with config id ",
      RM = (kk, mk) => (null == kk ? void 0 : kk.then) ? kk.then(mk) : mk(kk),
      PM = "SDK is not enabled or survey functionality is not yet loaded",
      LM = "Disabled. Not loading surveys.";
    var iM = class {
      constructor(kk, mk) {
        this._configSource = kk, this._initialClientState = mk, this.name = Rj, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = kk => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!kk.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), nj.warn("Remote config unavailable. Not loading surveys.");
          const mk = kk.config.surveys;
          if (vG(mk)) return nj.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = DG(mk) ? mk : mk.length > 0, nj.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = kk => {
          this._activeMatchingSurveyCallbacks.slice().forEach((mk => this._notifyActiveMatchingSurveyCallback(mk, kk)))
        }
      }
      setup(kk) {
        if (!this._disposed) return this._initializingClient = kk, RM(kk.kv.initialize(), (() => {
          if (this._initializingClient !== kk || this._disposed) return;
          this._initializingClient = void 0, this._client = kk;
          const mk = kk.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? mk.dispose() : (this._remoteConfigSubscription = mk, this.loadIfEnabled())
        }))
      }
      dispose() {
        var kk, mk, Gk, Qk, hk;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, null === (mk = this._surveyEventReceiver) || void 0 === mk || mk.dispose(), this._surveyEventReceiver = null, null === (Gk = this._surveyManager) || void 0 === Gk || null === (Qk = Gk.dispose) || void 0 === Qk || Qk.call(Gk), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((kk => {
          kk.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (hk = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === hk || hk.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((kk => clearTimeout(kk))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var kk, mk;
        null === (kk = this._surveyManager) || void 0 === kk || null === (mk = kk.clearInMemoryInProgressSurveyState) || void 0 === mk || mk.call(kk);
        try {
          var Gk;
          null === (Gk = this._surveyEventReceiver) || void 0 === Gk || Gk.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const kk = [];
          for (let mk = 0; mk < localStorage.length; mk++) {
            const Gk = localStorage.key(mk);
            ((null == Gk ? void 0 : Gk.startsWith("seenSurvey_")) || (null == Gk ? void 0 : Gk.startsWith("inProgressSurvey_"))) && kk.push(Gk)
          }
          kk.forEach((kk => localStorage.removeItem(kk)))
        } catch (kk) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const kk = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void nj.info("Already initializing surveys, skipping...");
        if (kk.disableSurveys) return void nj.info(LM);
        if (kk.cookielessMode && this._configSource.isOptedOut()) return void nj.info("Not loading surveys in cookieless mode without consent.");
        const mk = this._configSource.getExtensions();
        if (!mk) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (LG(this._isSurveysEnabled) && !kk.advancedEnableSurveys) return;
        const Gk = this._isSurveysEnabled || kk.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const kk = mk.generateSurveys;
          if (kk) return this._completeSurveyInitialization(kk, Gk), void(this._isInitializingSurveys = !1);
          const Qk = mk.loadExternalDependency;
          if (!Qk) return this._handleSurveyLoadError(Bm), void(this._isInitializingSurveys = !1);
          Qk((kk => {
            try {
              if (this._disposed) return;
              const mk = this._configSource.getExtensions();
              kk || !(null == mk ? void 0 : mk.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", kk) : this._completeSurveyInitialization(mk.generateSurveys, Gk)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (kk) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", kk), kk
        }
      }
      _completeSurveyInitialization(kk, mk) {
        var Gk, Qk;
        if (this._disposed) return;
        this._surveyManager = kk(mk), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const hk = null === (Gk = null !== (Qk = this._client) && void 0 !== Qk ? Qk : this._initialClientState) || void 0 === Gk ? void 0 : Gk.kv.get(Hm);
        hk && this._registerEventOrActionBasedSurveys(hk), nj.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(kk, mk) {
        this._surveyInitializationFailed = !0, nj.error(kk, mk), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: kk
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: kk
        })
      }
      onSurveysLoaded(kk) {
        return this._surveyCallbacks.push(kk), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((mk => mk !== kk))
        }
      }
      getSurveys(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Gk;
        const Qk = null !== (Gk = this._client) && void 0 !== Gk ? Gk : this._initialClientState;
        if (!Qk || this._disposed) return;
        if (this._config.disableSurveys) return nj.info(LM), kk([]);
        const hk = Qk.kv.get(Hm);
        if (hk && !mk) return kk(hk, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((mk => {
          let {
            surveys: Gk,
            context: Qk
          } = mk;
          this._disposed || kk(Gk, Qk)
        })).catch((kk => nj.error("Error in survey callback", kk)));
        const ck = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Qk.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((kk => {
          try {
            return this._handleSurveyResponse(Qk, kk)
          } catch (kk) {
            return nj.error("Error processing surveys response", kk), this._handleSurveyResponse(Qk, {
              statusCode: 0,
              error: kk
            })
          }
        }), (kk => this._handleSurveyResponse(Qk, {
          statusCode: 0,
          error: kk
        })));
        this._getSurveysInFlightPromise = ck;
        const xk = () => {
          this._getSurveysInFlightPromise === ck && (this._getSurveysInFlightPromise = null)
        };
        ck.then((mk => {
          xk(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(mk.context), kk(mk.surveys, mk.context))
        }), xk).catch((kk => nj.error("Error in survey callback", kk)))
      }
      _sendSurveysRequest(kk, mk) {
        const Gk = this._client;
        return Gk ? Gk.sendRequest(kk, mk) : new Promise((kk => kk({
          statusCode: 0,
          error: new Error(PM)
        })))
      }
      _handleSurveyResponse(kk, mk) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: PM
          }
        };
        const Gk = mk.statusCode;
        if (200 !== Gk || !mk.json) {
          const kk = `Surveys API could not be loaded, status: ${Gk}`;
          return 0 !== Gk ? nj.error(kk) : mk.error || nj.warn(kk), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: kk
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Qk = mk.json.surveys || [];
        return kk.kv.set({
          [Hm]: Qk,
          [Jm]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Qk), {
          surveys: Qk,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(kk) {
        var mk;
        const Gk = kk.filter((kk => function(kk) {
          return !(!kk.start_date || kk.end_date)
        }(kk) && (Gj(kk) || function(kk) {
          var mk;
          return !!(null === (mk = kk.conditions) || void 0 === mk || null === (mk = mk.actions) || void 0 === mk || null === (mk = mk.values) || void 0 === mk ? void 0 : mk.length)
        }(kk))));
        null === (mk = this._surveyEventReceiver) || void 0 === mk || mk.replace(Gk)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var kk, mk;
        const Gk = null === (kk = null !== (mk = this._client) && void 0 !== mk ? mk : this._initialClientState) || void 0 === kk ? void 0 : kk.kv.get(Jm);
        return SG(Gk) && Date.now() - Gk > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return SG(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(kk, mk) {
        var Gk;
        const Qk = {
          id: kk,
          current_iteration: null !== (Gk = null == mk ? void 0 : mk.iteration) && void 0 !== Gk ? Gk : null
        };
        ej(Qk);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (kk) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(kk) {
        for (const mk of this._surveyCallbacks) try {
          if (!kk.isLoaded) return mk([], kk);
          this.getSurveys(mk)
        } catch (kk) {
          nj.error("Error in survey callback", kk)
        }
      }
      getActiveMatchingSurveys(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!vG(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(kk, mk);
        nj.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(kk) {
        var mk, Gk;
        if (this._disposed) return () => {};
        const Qk = {
          callback: kk,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Qk), this._startActiveMatchingSurveyConditions();
        const hk = null === (mk = null !== (Gk = this._client) && void 0 !== Gk ? Gk : this._initialClientState) || void 0 === mk ? void 0 : mk.kv.get(Hm);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !hk && !vG(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Qk, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Qk), () => {
          var kk;
          Qk.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((kk => kk !== Qk)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (kk = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === kk || kk.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var kk, mk, Gk;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (kk = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== kk || (this._activeMatchingSurveyConditionsUnsubscribe = null === (mk = (Gk = this._configSource).onMatchingConditionsChanged) || void 0 === mk ? void 0 : mk.call(Gk, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(kk, mk) {
        if (this._disposed || !kk.active) return;
        const Gk = ++kk.revision,
          Qk = Qk => {
            if (!this._disposed && kk.active && Gk === kk.revision) try {
              const Gk = null != mk ? mk : {
                  isLoaded: !0
                },
                hk = JSON.stringify([Qk, Gk]);
              if (hk === kk.lastResult) return;
              kk.lastResult = hk, kk.callback(Qk, Gk)
            } catch (kk) {
              nj.error("Error in active matching surveys callback", kk)
            }
          };
        try {
          mk && !mk.isLoaded ? Qk([]) : this.getActiveMatchingSurveys(Qk)
        } catch (kk) {
          nj.error("Error in active matching surveys callback", kk)
        }
      }
      _getSurveyById(kk) {
        let mk = null;
        return this.getSurveys((Gk => {
          var Qk;
          mk = null !== (Qk = Gk.find((mk => mk.id === kk))) && void 0 !== Qk ? Qk : null
        })), mk
      }
      _checkSurveyEligibility(kk) {
        if (vG(this._surveyManager)) return {
          eligible: !1,
          reason: PM
        };
        const mk = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        return mk ? this._surveyManager.checkSurveyEligibility(mk) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(kk) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (vG(this._surveyManager)) return {
          eligible: !1,
          reason: PM
        };
        const mk = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        return mk ? this._surveyManager.checkSurveyRenderability(mk) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(kk) {
        if (vG(this._surveyManager)) return nj.warn("init was not called"), {
          visible: !1,
          disabledReason: PM
        };
        const mk = this._checkSurveyRenderability(kk);
        return {
          visible: mk.eligible,
          disabledReason: mk.reason
        }
      }
      canRenderSurveyAsync(kk, mk) {
        return vG(this._surveyManager) ? (nj.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: PM
        })) : new Promise((Gk => {
          this.getSurveys((mk => {
            var Qk;
            const hk = null !== (Qk = mk.find((mk => mk.id === kk))) && void 0 !== Qk ? Qk : null;
            if (hk) {
              const kk = this._checkSurveyRenderability(hk);
              Gk({
                visible: kk.eligible,
                disabledReason: kk.reason
              })
            } else Gk({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), mk)
        }))
      }
      renderSurvey(kk, mk, Gk) {
        var Qk;
        if (!this._configSource.isCapturing()) return;
        if (vG(this._surveyManager)) return void nj.warn("init was not called");
        const hk = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        if (!(null == hk ? void 0 : hk.id)) return void nj.warn("Survey not found");
        if (!Xj.includes(hk.type)) return void nj.warn(`Surveys of type ${hk.type} cannot be rendered in the app`);
        const ck = null == mG ? void 0 : mG.querySelector(mk);
        if (ck) {
          if (null === (Qk = hk.appearance) || void 0 === Qk ? void 0 : Qk.surveyPopupDelaySeconds) {
            nj.info(`Rendering survey ${hk.id} with delay of ${hk.appearance.surveyPopupDelaySeconds} seconds`);
            const kk = setTimeout((() => {
              var mk, Qk;
              this._renderTimeouts.delete(kk), !this._disposed && this._configSource.isCapturing() && (nj.info(`Rendering survey ${hk.id} with delay of ${null===(mk=hk.appearance)||void 0===mk?void 0:mk.surveyPopupDelaySeconds} seconds`), null === (Qk = this._surveyManager) || void 0 === Qk || Qk.renderSurvey(hk, ck, Gk), nj.info(`Survey ${hk.id} rendered`))
            }), 1e3 * hk.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(kk)
          }
          this._surveyManager.renderSurvey(hk, ck, Gk)
        } else nj.warn("Survey element not found")
      }
      displaySurvey(kk, mk) {
        var Gk;
        if (!this._configSource.isCapturing()) return;
        if (vG(this._surveyManager)) return void nj.warn("init was not called");
        const Qk = this._getSurveyById(kk);
        if (!Qk) return void nj.warn("Survey not found");
        let hk = Qk;
        if ((null === (Gk = Qk.appearance) || void 0 === Gk ? void 0 : Gk.surveyPopupDelaySeconds) && mk.ignoreDelay && (hk = qh(qh({}, Qk), {}, {
            appearance: qh(qh({}, Qk.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), mk.displayType !== Sd && mk.initialResponses && nj.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === mk.ignoreConditions) {
          const kk = this._checkSurveyEligibility(Qk);
          if (!kk.eligible) return void nj.warn("Survey is not eligible to be displayed: ", kk.reason)
        }
        mk.displayType !== ud ? this._surveyManager.handlePopoverSurvey(hk, mk) : this.renderSurvey(hk, mk.selector, mk.properties)
      }
      cancelPendingSurvey(kk) {
        vG(this._surveyManager) ? nj.warn("init was not called") : this._surveyManager.cancelSurvey(kk)
      }
      handlePageUnload() {
        var kk, mk;
        null === (kk = this._surveyManager) || void 0 === kk || null === (mk = kk.handlePageUnload) || void 0 === mk || mk.call(kk)
      }
    };

    function IM(kk, mk, Gk) {
      if (vG(kk)) return !1;
      switch (Gk) {
        case "exact":
          return kk === mk;
        case "contains": {
          const Gk = mk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Gk, "i").test(kk)
        }
        case "regex":
          try {
            return new RegExp(mk).test(kk)
          } catch (kk) {
            return !1
          }
        default:
          return !1
      }
    }
    var TM = class {
        constructor(kk) {
          this._instance = kk, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new yZ, this._checkStep = (kk, mk) => this._checkStepEvent(kk, mk) && this._checkStepUrl(kk, mk) && this._checkStepElement(kk, mk) && this._checkStepProperties(kk, mk), this._checkStepEvent = (kk, mk) => !(null == mk ? void 0 : mk.event) || (null == kk ? void 0 : kk.event) === (null == mk ? void 0 : mk.event)
        }
        init() {
          var kk, mk;
          LG(null === (kk = this._instance) || void 0 === kk ? void 0 : kk._addCaptureHook) || (this._captureHookUnsubscribe = null === (mk = this._instance) || void 0 === mk ? void 0 : mk._addCaptureHook(((kk, mk) => {
            this.on(kk, mk)
          })))
        }
        dispose() {
          var kk, mk;
          null === (kk = this._captureHookUnsubscribe) || void 0 === kk || kk.call(this), this._captureHookUnsubscribe = void 0, null === (mk = this._instance) || void 0 === mk || null === (mk = mk.autocapture) || void 0 === mk || mk.setElementSelectors(new Set, this), this._debugEventEmitter = new yZ
        }
        register(kk) {
          var mk, Gk;
          if (!LG(null === (mk = this._instance) || void 0 === mk ? void 0 : mk._addCaptureHook) && (kk.forEach((kk => {
              var mk;
              this._actionRegistry.add(kk), null === (mk = kk.steps) || void 0 === mk || mk.forEach((kk => {
                this._actionEvents.add((null == kk ? void 0 : kk.event) || "")
              }))
            })), null === (Gk = this._instance) || void 0 === Gk ? void 0 : Gk.autocapture)) {
            const kk = new Set;
            this._actionRegistry.forEach((mk => {
              var Gk;
              null === (Gk = mk.steps) || void 0 === Gk || Gk.forEach((mk => {
                (null == mk ? void 0 : mk.selector) && kk.add(mk.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(kk, this)
          }
        }
        replace(kk) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(kk)
        }
        on(kk, mk) {
          null != mk && 0 != kk.length && (this._actionEvents.has(kk) || this._actionEvents.has(mk.event)) && this._actionRegistry.forEach((kk => {
            this._checkAction(mk, kk) && this._debugEventEmitter.emit("actionCaptured", kk.name)
          }))
        }
        _addActionHook(kk) {
          this.onAction("actionCaptured", (mk => kk(mk)))
        }
        _checkAction(kk, mk) {
          if (null == (null == mk ? void 0 : mk.steps)) return !1;
          for (const Gk of mk.steps)
            if (this._checkStep(kk, Gk)) return !0;
          return !1
        }
        onAction(kk, mk) {
          return this._debugEventEmitter.on(kk, mk)
        }
        _checkStepUrl(kk, mk) {
          if (null == mk ? void 0 : mk.url) {
            var Gk;
            const Qk = null == kk || null === (Gk = kk.properties) || void 0 === Gk ? void 0 : Gk.$current_url;
            if (!Qk || "string" != typeof Qk) return !1;
            if (!IM(Qk, mk.url, mk.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(kk, mk) {
          return !!this._checkStepHref(kk, mk) && !!this._checkStepText(kk, mk) && !!this._checkStepSelector(kk, mk)
        }
        _checkStepHref(kk, mk) {
          var Gk;
          if (!(null == mk ? void 0 : mk.href)) return !0;
          const Qk = this._getElementsList(kk);
          if (Qk.length > 0) return Qk.some((kk => IM(kk.href, mk.href, mk.href_matching || "exact")));
          const hk = (null == kk || null === (Gk = kk.properties) || void 0 === Gk ? void 0 : Gk.$elements_chain) || "";
          return !!hk && IM(function(kk) {
            const mk = kk.match(/(?::|")href="(.*?)"/);
            return mk ? mk[1] : ""
          }(hk), mk.href, mk.href_matching || "exact")
        }
        _checkStepText(kk, mk) {
          var Gk;
          if (!(null == mk ? void 0 : mk.text)) return !0;
          const Qk = this._getElementsList(kk);
          if (Qk.length > 0) return Qk.some((kk => IM(kk.text, mk.text, mk.text_matching || "exact") || IM(kk.$el_text, mk.text, mk.text_matching || "exact")));
          const hk = (null == kk || null === (Gk = kk.properties) || void 0 === Gk ? void 0 : Gk.$elements_chain) || "";
          return !!hk && (ck = function(kk) {
            const mk = [],
              Gk = /(?::|")text="(.*?)"/g;
            let Qk;
            for (; !vG(Qk = Gk.exec(kk));) mk.includes(Qk[1]) || mk.push(Qk[1]);
            return mk
          }(hk), xk = mk.text, Hk = mk.text_matching || "exact", ck.some((kk => IM(kk, xk, Hk))));
          var ck, xk, Hk
        }
        _checkStepSelector(kk, mk) {
          var Gk, Qk;
          if (!(null == mk ? void 0 : mk.selector)) return !0;
          const hk = null == kk || null === (Gk = kk.properties) || void 0 === Gk ? void 0 : Gk.$element_selectors;
          if (null == hk ? void 0 : hk.includes(mk.selector)) return !0;
          const ck = (null == kk || null === (Qk = kk.properties) || void 0 === Qk ? void 0 : Qk.$elements_chain) || "";
          if (mk.selector_regex && ck) try {
            return new RegExp(mk.selector_regex).test(ck)
          } catch (kk) {
            return !1
          }
          return !1
        }
        _getElementsList(kk) {
          var mk;
          return null == (null == kk || null === (mk = kk.properties) || void 0 === mk ? void 0 : mk.$elements) ? [] : null == kk ? void 0 : kk.properties.$elements
        }
        _checkStepProperties(kk, mk) {
          return !(null == mk ? void 0 : mk.properties) || 0 === mk.properties.length || xj(mk.properties.reduce(((kk, mk) => {
            const Gk = CG(mk.value) ? mk.value.map(String) : null != mk.value ? [String(mk.value)] : [];
            return kk[mk.key] = {
              values: Gk,
              operator: mk.operator || "exact"
            }, kk
          }), {}), null == kk ? void 0 : kk.properties)
        }
      },
      vM = class {
        constructor(kk, mk) {
          var Gk, Qk;
          this._pendingActivatedItems = [], this._instance = kk, this._onActivationChanged = mk, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Gk = this._instance) || void 0 === Gk || null === (Qk = Gk.onSessionId) || void 0 === Qk ? void 0 : Qk.call(Gk, (kk => this._onSessionIdChanged(kk)))
        }
        _shouldPersistArmedActivation(kk) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(kk) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(kk, mk) {
          return !!kk && xj(kk.propertyFilters, null == mk ? void 0 : mk.properties)
        }
        _buildEventToItemMap(kk, mk) {
          const Gk = new Map;
          return kk.forEach((kk => {
            var Qk;
            null === (Qk = kk.conditions) || void 0 === Qk || null === (Qk = Qk[mk]) || void 0 === Qk || null === (Qk = Qk.values) || void 0 === Qk || Qk.forEach((mk => {
              if (null == mk ? void 0 : mk.name) {
                const Qk = Gk.get(mk.name) || [];
                Qk.push(kk.id), Gk.set(mk.name, Qk)
              }
            }))
          })), Gk
        }
        _getMatchingItems(kk, mk, Gk) {
          const Qk = (Gk === ld ? this._eventToItems : this._cancelEventToItems).get(kk);
          let hk = [];
          return this._getItems((kk => {
            hk = kk.filter((kk => null == Qk ? void 0 : Qk.includes(kk.id)))
          })), hk.filter((Qk => {
            var hk;
            const ck = null === (hk = Qk.conditions) || void 0 === hk || null === (hk = hk[Gk]) || void 0 === hk || null === (hk = hk.values) || void 0 === hk ? void 0 : hk.find((mk => mk.name === kk));
            return this._doesEventMatchFilter(ck, mk)
          }))
        }
        register(kk) {
          this._register(kk, !1)
        }
        replace(kk) {
          this._register(kk, !0)
        }
        _register(kk, mk) {
          var Gk;
          LG(null === (Gk = this._instance) || void 0 === Gk ? void 0 : Gk._addCaptureHook) || (this._setupEventBasedItems(kk, mk), this._setupActionBasedItems(kk, mk))
        }
        _setupActionBasedItems(kk, mk) {
          const Gk = kk.filter((kk => {
            var mk;
            return null === (mk = kk.conditions) || void 0 === mk || null === (mk = mk.actions) || void 0 === mk || null === (mk = mk.values) || void 0 === mk ? void 0 : mk.length
          }));
          var Qk;
          if (mk && this._actionToItems.clear(), 0 === Gk.length) return void(mk && (null === (Qk = this._actionMatcher) || void 0 === Qk || Qk.replace([])));
          this._actionMatcher || (this._actionMatcher = new TM(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((kk => this.onAction(kk))));
          const hk = [];
          Gk.forEach((kk => {
            var mk;
            null === (mk = kk.conditions) || void 0 === mk || null === (mk = mk.actions) || void 0 === mk || mk.values.forEach((mk => {
              if (hk.push(mk), mk.name) {
                var Gk;
                const Qk = null !== (Gk = this._actionToItems.get(mk.name)) && void 0 !== Gk ? Gk : [];
                Qk.includes(kk.id) || Qk.push(kk.id), this._actionToItems.set(mk.name, Qk)
              }
            }))
          })), mk ? this._actionMatcher.replace(hk) : this._actionMatcher.register(hk)
        }
        _mergeItemMaps(kk, mk) {
          mk.forEach(((mk, Gk) => {
            var Qk;
            const hk = null !== (Qk = kk.get(Gk)) && void 0 !== Qk ? Qk : [];
            mk.forEach((kk => {
              hk.includes(kk) || hk.push(kk)
            })), kk.set(Gk, hk)
          }))
        }
        _setupEventBasedItems(kk, mk) {
          var Gk, Qk;
          const hk = kk.filter((kk => {
              var mk, Gk;
              return (null === (mk = kk.conditions) || void 0 === mk ? void 0 : mk.events) && (null === (Gk = kk.conditions) || void 0 === Gk || null === (Gk = Gk.events) || void 0 === Gk || null === (Gk = Gk.values) || void 0 === Gk ? void 0 : Gk.length) > 0
            })),
            ck = kk.filter((kk => {
              var mk, Gk;
              return (null === (mk = kk.conditions) || void 0 === mk ? void 0 : mk.cancelEvents) && (null === (Gk = kk.conditions) || void 0 === Gk || null === (Gk = Gk.cancelEvents) || void 0 === Gk || null === (Gk = Gk.values) || void 0 === Gk ? void 0 : Gk.length) > 0
            })),
            xk = this._buildEventToItemMap(kk, ld),
            Hk = this._buildEventToItemMap(kk, pd);
          mk ? (this._eventToItems = xk, this._cancelEventToItems = Hk) : (this._mergeItemMaps(this._eventToItems, xk), this._mergeItemMaps(this._cancelEventToItems, Hk)), (0 !== hk.length || 0 !== ck.length || kk.some((kk => {
            var mk;
            return null === (mk = kk.conditions) || void 0 === mk || null === (mk = mk.actions) || void 0 === mk || null === (mk = mk.values) || void 0 === mk ? void 0 : mk.length
          }))) && (null !== (Gk = this._captureHookUnsubscribe) && void 0 !== Gk || (this._captureHookUnsubscribe = null === (Qk = this._instance) || void 0 === Qk ? void 0 : Qk._addCaptureHook(((kk, mk) => {
            this.onEvent(kk, mk)
          }))))
        }
        onEvent(kk, mk) {
          var Gk, Qk;
          const hk = this._getLogger(),
            ck = (null == mk || null === (Gk = mk.properties) || void 0 === Gk ? void 0 : Gk.$survey_id) || (null == mk || null === (Qk = mk.properties) || void 0 === Qk ? void 0 : Qk.$product_tour_id);
          if (ck && this.getActivatedIds().includes(ck)) {
            const Gk = this._activationOutcome(kk, ck, mk);
            if ("consume" === Gk) return hk.info("event consumed activated item, removing it", {
              event: kk,
              itemId: ck
            }), void this._deactivateItems([ck]);
            if ("persist" === Gk) return hk.info("shown item promoted to persisted activation", {
              event: kk,
              itemId: ck
            }), this._persistActivation(ck), void this._clearActivationTimestamps([ck])
          }
          if (this._cancelEventToItems.has(kk)) {
            const Gk = this._getMatchingItems(kk, mk, pd);
            Gk.length > 0 && (hk.info("cancel event matched, cancelling items", {
              event: kk,
              itemsToCancel: Gk.map((kk => kk.id))
            }), this._deactivateItems(Gk.map((kk => kk.id))), Gk.forEach((kk => this._cancelPendingItem(kk.id))))
          }
          if (!this._eventToItems.has(kk)) return;
          hk.info("event name matched", {
            event: kk,
            eventPayload: mk,
            items: this._eventToItems.get(kk)
          });
          const xk = this._getMatchingItems(kk, mk, ld);
          this._activateItems(xk.map((kk => kk.id)))
        }
        onAction(kk) {
          this._actionToItems.has(kk) && this._activateItems(this._actionToItems.get(kk) || [])
        }
        _activateItems(kk) {
          var mk, Gk;
          if (0 === kk.length) return;
          const Qk = !!(null === (mk = this._instance) || void 0 === mk || null === (Gk = mk.get_session_id) || void 0 === Gk ? void 0 : Gk.call(mk)),
            hk = [];
          for (const ck of kk) Qk && this._shouldPersistArmedActivation(ck) ? this._persistActivation(ck) && this._recordActivationTimestamp(ck) : hk.push(ck);
          hk.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...hk])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(kk) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((mk => mk !== kk));
          const mk = this._getPersistedActivatedIds();
          return !mk.includes(kk) && (this._setActivatedItems([...mk, kk]), this._stampActivationSession(), !0)
        }
        _deactivateItems(kk) {
          const mk = new Set(kk);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((kk => !mk.has(kk)));
          const Gk = this._getRawPersistedActivatedIds(),
            Qk = Gk.filter((kk => !mk.has(kk)));
          Qk.length !== Gk.length && (this._setActivatedItems(Qk), 0 === Qk.length && this._clearActivationSession()), this._clearActivationTimestamps(kk), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var kk;
            null === (kk = this._onActivationChanged) || void 0 === kk || kk.call(this)
          } catch (kk) {
            this._getLogger().error("Error while handling activated items change", kk)
          }
        }
        _getRawActivationTimestamps() {
          var kk;
          const mk = this._getActivationTimestampsKey();
          if (!mk) return {};
          const Gk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[mk];
          return Gk && "object" == typeof Gk ? Gk : {}
        }
        _recordActivationTimestamp(kk) {
          if (!this._getActivationTimestampsKey()) return;
          const mk = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(qh(qh({}, mk), {}, {
            [kk]: Date.now()
          }))
        }
        _clearActivationTimestamps(kk) {
          if (!this._getActivationTimestampsKey()) return;
          const mk = this._getRawActivationTimestamps(),
            Gk = {};
          let Qk = !1;
          for (const [hk, ck] of Object.entries(mk)) kk.includes(hk) ? Qk = !0 : Gk[hk] = ck;
          Qk && (PG(Gk) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Gk))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(kk) {
          if (!this._getPersistedActivatedIds().includes(kk)) return;
          const mk = this._getRawActivationTimestamps()[kk];
          return SG(mk) ? mk : void 0
        }
        _getRawPersistedActivatedIds() {
          var kk;
          const mk = this._getActivatedKey();
          return (null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[mk]) || []
        }
        _getPersistedActivatedIds() {
          var kk, mk, Gk;
          const Qk = this._getRawPersistedActivatedIds();
          if (0 === Qk.length) return [];
          const hk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[this._getActivatedSessionKey()],
            ck = null === (mk = this._instance) || void 0 === mk || null === (Gk = mk.get_session_id) || void 0 === Gk ? void 0 : Gk.call(mk);
          return ck && hk === ck ? Qk : []
        }
        _stampActivationSession() {
          var kk, mk;
          const Gk = null === (kk = this._instance) || void 0 === kk || null === (mk = kk.get_session_id) || void 0 === mk ? void 0 : mk.call(kk);
          Gk && this._setActivatedSession(Gk)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(kk) {
          var mk;
          const Gk = null === (mk = this._instance) || void 0 === mk || null === (mk = mk.persistence) || void 0 === mk ? void 0 : mk.props[this._getActivatedSessionKey()];
          if (Gk && Gk !== kk) {
            const kk = this._getRawPersistedActivatedIds(),
              mk = this._getRawActivationTimestamps();
            kk.length > 0 && (this._setActivatedItems([]), kk.filter((kk => SG(mk[kk]))).forEach((kk => this._cancelPendingItem(kk)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), kk.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((kk => !this._isItemPermanentlyIneligible(kk)))
        }
        dispose() {
          var kk, mk, Gk;
          null === (kk = this._sessionIdUnsubscribe) || void 0 === kk || kk.call(this), this._sessionIdUnsubscribe = void 0, null === (mk = this._captureHookUnsubscribe) || void 0 === mk || mk.call(this), this._captureHookUnsubscribe = void 0, null === (Gk = this._actionMatcher) || void 0 === Gk || Gk.dispose(), this._actionMatcher = void 0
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
      SM = class extends vM {
        constructor(kk, mk) {
          super(kk, mk)
        }
        _getActivatedKey() {
          return dm
        }
        _getActivatedSessionKey() {
          return Zm
        }
        _getActivationTimestampsKey() {
          return jm
        }
        _writeActivationTimestamps(kk) {
          var mk;
          null === (mk = this._instance) || void 0 === mk || null === (mk = mk.persistence) || void 0 === mk || mk.register({
            $surveys_activated_timestamps: kk
          })
        }
        _clearActivationTimestampsStore() {
          var kk;
          null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk || kk.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(kk) {
          var mk;
          let Gk;
          this._getItems((mk => {
            Gk = mk.find((mk => mk.id === kk))
          }));
          const Qk = null == Gk || null === (mk = Gk.appearance) || void 0 === mk ? void 0 : mk.surveyPopupDelaySeconds;
          return SG(Qk) && Qk > 0
        }
        _getShownEventName() {
          return Rd
        }
        _getItems(kk) {
          var mk;
          null === (mk = this._instance) || void 0 === mk || mk.getSurveys(kk)
        }
        _cancelPendingItem(kk) {
          var mk;
          null === (mk = this._instance) || void 0 === mk || mk.cancelPendingSurvey(kk)
        }
        _getLogger() {
          return nj
        }
        _setActivatedItems(kk) {
          var mk;
          null === (mk = this._instance) || void 0 === mk || null === (mk = mk.persistence) || void 0 === mk || mk.register({
            $surveys_activated: kk
          })
        }
        _setActivatedSession(kk) {
          var mk;
          null === (mk = this._instance) || void 0 === mk || null === (mk = mk.persistence) || void 0 === mk || mk.register({
            $surveys_activated_session: kk
          })
        }
        _clearActivatedSession() {
          var kk;
          null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk || kk.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(kk, mk, Gk) {
          var Qk;
          if (kk === Ld && !1 === (null == Gk || null === (Qk = Gk.properties) || void 0 === Qk ? void 0 : Qk.$survey_completed)) return "ignore";
          let hk;
          return this._getItems((kk => {
            hk = kk.find((kk => kk.id === mk))
          })), !hk || function(kk) {
            var mk;
            return Gj(kk) && !!(null === (mk = kk.conditions) || void 0 === mk || null === (mk = mk.events) || void 0 === mk ? void 0 : mk.repeatedActivation) || "always" === kk.schedule
          }(hk) ? kk === Rd ? "consume" : "ignore" : kk === Rd ? "persist" : kk === Pd || kk === Ld ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      uM = class {
        constructor(kk) {
          this._instance = kk
        }
        initialize() {}
        get(kk) {
          if ("string" == typeof kk) return this._instance.get_property(kk);
          const mk = {};
          for (const Gk of kk) {
            const kk = this._instance.get_property(Gk);
            LG(kk) || (mk[Gk] = kk)
          }
          return mk
        }
        set(kk, mk) {
          this._instance.register("string" == typeof kk ? {
            [kk]: mk
          } : kk)
        }
        remove(kk) {
          "string" != typeof kk ? kk.forEach((kk => this._instance.unregister(kk))) : this._instance.unregister(kk)
        }
      },
      DM = class {
        constructor(kk) {
          this._instance = kk
        }
        get() {
          const kk = this._instance.config;
          return {
            disableSurveys: kk.disable_surveys,
            cookielessMode: !!kk.cookieless_mode,
            advancedEnableSurveys: kk.advanced_enable_surveys,
            requestTimeoutMs: kk.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const kk = null == dG ? void 0 : dG.__PosthogExtensions__;
          if (!kk) return;
          const {
            generateSurveys: mk,
            loadExternalDependency: Gk
          } = kk;
          return {
            generateSurveys: mk ? kk => mk(this._instance, kk) : void 0,
            loadExternalDependency: Gk ? kk => Gk(this._instance, "surveys", kk) : void 0
          }
        }
        createEventReceiver(kk) {
          return new SM(this._instance, kk)
        }
        onMatchingConditionsChanged(kk) {
          const mk = this._instance._addCaptureHook((mk => {
              "$pageview" !== mk && mk !== Rd && mk !== Pd && mk !== Ld || kk()
            })),
            Gk = () => kk();
          Fx(rm, "PHSurveyShown", Gk);
          let Qk = !1;
          const hk = this._instance.onFeatureFlags((() => {
            Qk && kk()
          }));
          return Qk = !0, () => {
            Qk = !1, mk(), hk(), null == rm || rm.removeEventListener("PHSurveyShown", Gk)
          }
        }
      };
    const aM = (null == rm ? void 0 : rm.location) ? BJ(rm.location.hash, "__posthog") || BJ(location.hash, "state") : null,
      wM = "_postHogToolbarParams",
      EM = Kx("[Toolbar]"),
      YM = Kx("[FeatureFlags]"),
      OM = Kx("[FeatureFlags]", {
        debugEnabled: !0
      }),
      KM = "\" failed. Feature flags didn't load in time.",
      bM = [502, 504],
      tM = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      BM = "connection_error",
      NM = kk => {
        const mk = {};
        for (let Gk = 0; kk.length > Gk; Gk++) mk[kk[Gk]] = !0;
        return mk
      },
      WM = kk => {
        const mk = {};
        for (const [Gk, Qk] of Nx(kk || {})) Qk && (mk[Gk] = Qk);
        return mk
      };
    var VM = class {
      constructor(kk) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = YM, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const kk = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, kk && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var kk, mk;
          const Gk = this._refreshIntervalMs,
            Qk = null !== (kk = this._dueRefreshIntervalMs) && void 0 !== kk ? kk : Gk;
          LG(Gk) || LG(Qk) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (mk = this._lastRefreshAt) && void 0 !== mk ? mk : 0) < Qk || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Gk : Math.min(2 * Qk, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var kk;
          "visible" === (null === (kk = this._document) || void 0 === kk ? void 0 : kk.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = kk
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(kk) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (kk) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = kk, this._logger = kk.logger.createLogger("[FeatureFlags]"), RM(kk.kv.initialize(), (() => {
          this._initializingClient === kk && (this._initializingClient = void 0, this._client = kk, this._finishSetup(kk))
        }))
      }
      _finishSetup(kk) {
        var mk;
        if (this._client === kk) return this._window && Fx(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = kk.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (mk = this._crossTabPersistence) || void 0 === mk ? void 0 : mk.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var kk;
        const mk = this._config.refreshIntervalMs,
          Gk = !this._config.remoteRequestsDisabled && this._document && !LG(mk) && mk > 0 ? mk : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Gk), Gk !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), LG(Gk) || (this._refreshIntervalMs = Gk, this._dueRefreshIntervalMs = Gk, this._scheduleNextRefresh(), (null === (kk = this._document) || void 0 === kk ? void 0 : kk.addEventListener) && (Fx(this._document, Ck, this._onVisibilityChange), bx(tM, (kk => {
          Fx(this._document, kk, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        LG(this._refreshIntervalMs) || (LG(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var kk, mk;
        LG(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (kk = this._document) || void 0 === kk || null === (mk = kk.removeEventListener) || void 0 === mk || mk.call(kk, "visibilitychange", this._onVisibilityChange), bx(tM, (kk => {
          var mk, Gk;
          null === (mk = this._document) || void 0 === mk || null === (Gk = mk.removeEventListener) || void 0 === Gk || Gk.call(mk, kk, this._onUserInteraction, {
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
        var kk, mk, Gk;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Nm"), this._settleReloads(this._activeReloads, "Nm"), this._client && (this._clearDebouncer(), null === (kk = this._dynamicProperties) || void 0 === kk || kk.dispose(), this._dynamicProperties = void 0, null === (mk = this._crossTabPersistenceUnsubscribe) || void 0 === mk || mk.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Gk = this._window) || void 0 === Gk || Gk.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(kk) {
        var mk;
        return this._bootstrapState && kk in this._bootstrapState ? this._bootstrapState[kk] : null === (mk = this._client) || void 0 === mk ? void 0 : mk.kv.get(kk)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var kk;
        return !LG(null === (kk = this._client) || void 0 === kk ? void 0 : kk.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(kk) {
        this._persist((() => {
          var mk;
          return null === (mk = this._client) || void 0 === mk ? void 0 : mk.kv.set(kk)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(kk, mk, Gk) {
        if (!this._crossTabPersistence || !kk.$enabled_feature_flags) return;
        const Qk = this._prop("$enabled_feature_flags") || {},
          hk = kk.$enabled_feature_flags || {},
          ck = mk.flags || mk.featureFlags,
          xk = mk.flags ? Object.entries(mk.flags).filter((kk => {
            let [, mk] = kk;
            return !(null == mk ? void 0 : mk.failed)
          })).map((kk => {
            let [mk] = kk;
            return mk
          })) : [],
          dk = !!mk.errorsWhileComputingFlags && !!mk.flags,
          ek = dk ? xk : Gk && !CG(ck) ? Object.keys(ck || {}) : Array.from(new Set([...Object.keys(Qk), ...Object.keys(hk)])),
          Xk = this._prop("$feature_flag_payloads") || {},
          Uk = kk.$feature_flag_payloads || {},
          gk = dk || Gk ? ek : Array.from(new Set([...Object.keys(Xk), ...Object.keys(Uk)])),
          pk = !dk && !Gk,
          qk = !!pk || ek,
          Ck = !!pk || gk,
          Rk = {
            [Hk]: qk,
            [nk]: qk,
            [lk]: Ck
          };
        kk.$feature_flag_details && (Rk[Jk] = qk);
        for (const Hk of [jk, Zk, Mk]) LG(kk[Hk]) || (Rk[Hk] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Rk)
      }
      _remove(kk) {
        this._persist((() => {
          var mk;
          return null === (mk = this._client) || void 0 === mk ? void 0 : mk.kv.remove(kk)
        }))
      }
      _persist(kk) {
        try {
          kk()
        } catch (kk) {
          this._logger.error("Failed to update feature flag persistence", kk)
        }
      }
      _rebuildEventProperties() {
        const kk = {};
        for (const Qk of [Hk, lk, jk, pk]) {
          const mk = this._prop(Qk);
          LG(mk) || (kk[Qk] = mk)
        }
        this._baseEventProperties = kk;
        const mk = qh({}, kk),
          Gk = this._prop(nk);
        if (Gk)
          for (const [Qk, hk] of Object.entries(Gk)) mk[`$feature/${Qk}`] = hk;
        this._eventPropertiesWithFlagValues = mk
      }
      _isCacheStale() {
        const kk = this._config.cacheTtlMs;
        if (!kk || 0 >= kk) return !1;
        const mk = this._prop(Zk);
        return "number" != typeof mk || Date.now() - mk > kk
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const kk = this._config.evaluationContexts;
        return (null == kk ? void 0 : kk.length) ? kk.filter((kk => {
          const mk = kk && "string" == typeof kk && kk.trim().length > 0;
          return mk || this._logger.error("Invalid evaluation context found:", kk, "Expected non-empty string"), mk
        })) : []
      }
      _getValidFlagKeys() {
        const kk = this._config.flagKeys;
        if (!LG(kk)) return kk.filter((kk => {
          const mk = kk && "string" == typeof kk && kk.trim().length > 0;
          return mk || this._logger.error("Invalid flag key found:", kk, "Expected non-empty string"), mk
        }))
      }
      initialize() {
        var kk, mk;
        const Gk = this._config,
          Qk = null !== (kk = null === (mk = Gk.bootstrap) || void 0 === mk ? void 0 : mk.featureFlags) && void 0 !== kk ? kk : {};
        if (Object.keys(Qk).length) {
          var hk, ck;
          const kk = null !== (hk = null === (ck = Gk.bootstrap) || void 0 === ck ? void 0 : ck.featureFlagPayloads) && void 0 !== hk ? hk : {},
            mk = Object.keys(Qk).filter((kk => !LG(Qk[kk]))).reduce(((kk, mk) => (kk[mk] = Qk[mk], kk)), {}),
            xk = Object.keys(kk).filter((kk => mk[kk])).reduce(((mk, Gk) => (mk[Gk] = kk[Gk], mk)), {});
          return this._receivedFeatureFlags({
            featureFlags: mk,
            featureFlagPayloads: xk
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(kk, mk, Gk) {
        var Qk, hk;
        const ck = (null == Gk ? void 0 : Gk.merge) && null !== (Qk = this._prop("$enabled_feature_flags")) && void 0 !== Qk ? Qk : {},
          xk = (null == Gk ? void 0 : Gk.merge) && null !== (hk = this._prop("$feature_flag_payloads")) && void 0 !== hk ? hk : {},
          Hk = qh(qh({}, ck), kk),
          Jk = qh(qh({}, xk), mk),
          dk = {};
        for (const [Zk, jk] of Object.entries(Hk)) dk[Zk] = {
          key: Zk,
          enabled: Xc(jk),
          variant: Uc(jk),
          reason: void 0,
          metadata: LG(null == Jk ? void 0 : Jk[Zk]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Jk[Zk]
          }
        };
        this._receivedFeatureFlags({
          flags: dk
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const kk = this._prop(Jk),
          mk = this._prop(pk),
          Gk = this._prop(qk);
        if (!Gk && !mk) return kk || {};
        const Qk = Bx({}, kk || {}),
          hk = [...new Set([...Object.keys(Gk || {}), ...Object.keys(mk || {})])];
        for (const Hk of hk) {
          var ck, xk;
          const kk = Qk[Hk],
            hk = null == mk ? void 0 : mk[Hk],
            Jk = LG(hk) ? null !== (ck = null == kk ? void 0 : kk.enabled) && void 0 !== ck && ck : !!hk,
            dk = LG(hk) ? null == kk ? void 0 : kk.variant : "string" == typeof hk ? hk : void 0,
            Zk = null == Gk ? void 0 : Gk[Hk],
            jk = qh(qh({}, kk), {}, {
              enabled: Jk,
              variant: Jk ? null != dk ? dk : null == kk ? void 0 : kk.variant : void 0
            });
          Jk !== (null == kk ? void 0 : kk.enabled) && (jk.original_enabled = null == kk ? void 0 : kk.enabled), dk !== (null == kk ? void 0 : kk.variant) && (jk.original_variant = null == kk ? void 0 : kk.variant), Zk && (jk.metadata = qh(qh({}, null == kk ? void 0 : kk.metadata), {}, {
            payload: Zk,
            original_payload: null == kk || null === (xk = kk.metadata) || void 0 === xk ? void 0 : xk.payload
          })), Qk[Hk] = jk
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: kk,
          overriddenPayloads: Gk,
          finalDetails: Qk
        }), this._override_warning = !0), Qk
      }
      getAllFeatureFlags() {
        const kk = this.getFlagVariants(),
          mk = this.getFlagPayloads();
        return Object.keys(kk).map((Gk => {
          const Qk = kk[Gk];
          return {
            key: Gk,
            enabled: Xc(Qk),
            variant: Uc(Qk),
            payload: ec(mk[Gk])
          }
        }))
      }
      getFlagVariants() {
        const kk = this._prop(nk),
          mk = this._prop(pk);
        if (!mk) return kk || {};
        const Gk = Bx({}, kk || {}),
          Qk = Object.keys(mk);
        for (let hk = 0; Qk.length > hk; hk++) Gk[Qk[hk]] = mk[Qk[hk]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: kk,
          overriddenFlags: mk,
          finalFlags: Gk
        }), this._override_warning = !0), Gk
      }
      getFlagPayloads() {
        const kk = this._prop(lk),
          mk = this._prop(qk);
        if (!mk) return kk || {};
        const Gk = Bx({}, kk || {}),
          Qk = Object.keys(mk);
        for (let hk = 0; Qk.length > hk; hk++) Gk[Qk[hk]] = mk[Qk[hk]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: kk,
          overriddenPayloads: mk,
          finalPayloads: Gk
        }), this._override_warning = !0), Gk
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((kk => {
          try {
            kk()
          } catch (kk) {
            this._logger.error("Error while running feature flags reloading callback", kk)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((kk => {
          this._pendingReloads.add(kk), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(kk, mk) {
        kk.forEach((kk => kk({
          status: mk
        }))), kk.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(kk) {
        return this._reloadingHandlers.push(kk), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((mk => mk !== kk))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(kk) {
        this.$anon_distinct_id = kk
      }
      setReloadingPaused(kk) {
        this._reloadingDisabled = kk
      }
      resetFlagCallReported() {
        this._remove(Uk)
      }
      _callFlagsEndpoint(kk) {
        var mk;
        this._clearDebouncer();
        const Gk = this._client;
        if (!Gk || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Qk = {
          token: Gk.projectToken,
          distinct_id: Gk.distinctId,
          groups: Gk.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: qh(qh(qh({}, Gk.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Gk.library.name,
            $lib_version: Gk.library.version
          }),
          group_properties: this._prop(ek),
          timezone: aJ()
        };
        LG(Gk.deviceId) || (Qk.$device_id = Gk.deviceId), ((null == kk ? void 0 : kk.disableFlags) || this._config.featureFlagsDisabled) && (Qk.disable_flags = !0);
        const hk = this._getValidEvaluationEnvironments();
        hk.length && (Qk.evaluation_contexts = hk);
        const ck = this._getValidFlagKeys();
        LG(ck) || (Qk.flag_keys = ck);
        const xk = this._config.onlyEvaluateSurveyFeatureFlags,
          Hk = "/flags/?v=2" + (xk ? "&only_evaluate_survey_feature_flags=true" : ""),
          Jk = this._requestGeneration,
          Zk = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Zk, this._requestInFlight = !0;
        const jk = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Mk = kk => {
            var mk, Gk;
            const hk = null !== (mk = kk.json) && void 0 !== mk ? mk : {},
              ck = 200 !== kk.statusCode;
            if (this._requestInFlight = !1, Jk !== this._requestGeneration) return void jk();
            if (this._trackStatusZeroReachability(kk.statusCode), ck || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Qk.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Zk, "skipped");
            this._flagsLoadedFromRemote = !ck;
            const Hk = [];
            kk.error ? Hk.push(kk.error instanceof Error && "AbortError" === kk.error.name ? "timeout" : kk.error instanceof Error ? BM : "unknown_error") : 200 !== kk.statusCode && Hk.push(`api_error_${kk.statusCode}`), hk.errorsWhileComputingFlags && Hk.push("errors_while_computing_flags");
            const Mk = !!(null === (Gk = hk.quotaLimited) || void 0 === Gk ? void 0 : Gk.includes("feature_flags"));
            Mk && Hk.push("quota_limited"), this._set({
              [dk]: Hk
            }), Mk ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Qk.disable_flags || this._receivedFeatureFlags(hk, ck, {
              partialResponse: xk
            }), this._settleReloads(Zk, Qk.disable_flags ? "skipped" : Hk.length || !hk.flags && !hk.featureFlags ? "error" : "loaded"), jk()
          },
          nk = kk => {
            this._requestInFlight = !1, Jk === this._requestGeneration ? (this._set({
              [dk]: [BM]
            }), this._logger.error("Feature flag request failed", kk), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Zk, "error"), jk()) : jk()
          };
        let Xk = null !== (mk = this._config.requestMaxRetries) && void 0 !== mk ? mk : 1;
        const Uk = () => Xk > 0 && Jk === this._requestGeneration,
          gk = () => {
            if (Jk !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Zk, "skipped"), void jk();
            try {
              Gk.sendRequest(Hk, {
                target: "flags",
                method: "POST",
                body: Qk,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((kk => {
                if ((kk => bM.includes(kk.statusCode) || (kk => 0 === kk.statusCode && kk.error instanceof Error && "AbortError" === kk.error.name)(kk))(kk) && Uk()) return Xk--, void setTimeout(gk, 500);
                Mk(kk)
              })).catch(nk)
            } catch (kk) {
              nk(kk)
            }
          };
        gk()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return EJ(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(kk) {
        this._consecutiveStatusZeroFailures = YJ(kk, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Gk;
        if (mk.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + kk + KM);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Qk = this.getFeatureFlagResult(kk, mk);
        return null !== (Gk = null == Qk ? void 0 : Qk.variant) && void 0 !== Gk ? Gk : null == Qk ? void 0 : Qk.enabled
      }
      getFeatureFlagDetails(kk) {
        return this.getFlagsWithDetails()[kk]
      }
      getFeatureFlagPayload(kk) {
        const mk = this.getFeatureFlagResult(kk, {
          send_event: !1
        });
        return null == mk ? void 0 : mk.payload
      }
      getFeatureFlagResult(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (mk.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + kk + KM);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Gk = this.getFlagVariants(),
          Qk = kk in Gk,
          hk = Gk[kk],
          ck = this.getFlagPayloads()[kk],
          xk = String(hk),
          Hk = this._prop("$feature_flag_request_id") || void 0,
          Jk = this._prop("$feature_flag_evaluated_at") || void 0;
        let dk, Zk = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var jk;
          const kk = null === (jk = this._client) || void 0 === jk || null === (jk = jk.session) || void 0 === jk ? void 0 : jk.sessionId,
            mk = this._prop(gk);
          kk && kk !== mk && (Zk = {}, dk = kk)
        }
        if (!mk.send_event && "send_event" in mk) dk && this._set({
          [Uk]: Zk,
          [gk]: dk
        });
        else if (kk in Zk && Zk[kk].includes(xk)) dk && this._set({
          [Uk]: Zk,
          [gk]: dk
        });
        else {
          var Mk, nk, ek, Xk, lk, pk, qk, Ck, Rk, Pk, Lk, ik, Ik;
          CG(Zk[kk]) ? Zk[kk].push(xk) : Zk[kk] = [xk], this._set(qh({
            [Uk]: Zk
          }, dk ? {
            [gk]: dk
          } : {}));
          const mk = this.getFeatureFlagDetails(kk),
            Gk = [...null !== (Mk = this._prop("$feature_flag_errors")) && void 0 !== Mk ? Mk : []];
          LG(hk) && Gk.push("flag_missing");
          const Qk = {
            $feature_flag: kk,
            $feature_flag_response: hk,
            $feature_flag_payload: null != ck ? ck : null,
            $feature_flag_request_id: Hk,
            $feature_flag_evaluated_at: Jk,
            $feature_flag_bootstrapped_response: null !== (nk = null === (ek = this._config.bootstrap) || void 0 === ek || null === (ek = ek.featureFlags) || void 0 === ek ? void 0 : ek[kk]) && void 0 !== nk ? nk : null,
            $feature_flag_bootstrapped_payload: null !== (Xk = null === (lk = this._config.bootstrap) || void 0 === lk || null === (lk = lk.featureFlagPayloads) || void 0 === lk ? void 0 : lk[kk]) && void 0 !== Xk ? Xk : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          LG(null == mk || null === (pk = mk.metadata) || void 0 === pk ? void 0 : pk.has_experiment) || (Qk.$feature_flag_has_experiment = mk.metadata.has_experiment), LG(null == mk || null === (qk = mk.metadata) || void 0 === qk ? void 0 : qk.version) || (Qk.$feature_flag_version = mk.metadata.version);
          const jk = null !== (Ck = null == mk || null === (Rk = mk.reason) || void 0 === Rk ? void 0 : Rk.description) && void 0 !== Ck ? Ck : null == mk || null === (Pk = mk.reason) || void 0 === Pk ? void 0 : Pk.code;
          jk && (Qk.$feature_flag_reason = jk), (null == mk || null === (Lk = mk.metadata) || void 0 === Lk ? void 0 : Lk.id) && (Qk.$feature_flag_id = mk.metadata.id), LG(null == mk ? void 0 : mk.original_variant) && LG(null == mk ? void 0 : mk.original_enabled) || (Qk.$feature_flag_original_response = LG(mk.original_variant) ? mk.original_enabled : mk.original_variant), (null == mk || null === (ik = mk.metadata) || void 0 === ik ? void 0 : ik.original_payload) && (Qk.$feature_flag_original_payload = null == mk || null === (Ik = mk.metadata) || void 0 === Ik ? void 0 : Ik.original_payload), Gk.length && (Qk.$feature_flag_error = Gk.join(",")), this._captureFeatureFlagCalled(Qk)
        }
        return Qk ? {
          key: kk,
          enabled: !!hk,
          variant: "string" == typeof hk ? hk : void 0,
          payload: ec(ck)
        } : void 0
      }
      _captureFeatureFlagCalled(kk) {
        try {
          var mk;
          null === (mk = this._client) || void 0 === mk || mk.capture("$feature_flag_called", kk)
        } catch (kk) {
          this._logger.error("Failed to capture feature flag call", kk)
        }
      }
      getRemoteConfigPayload(kk, mk) {
        this._getRemoteConfigPayload(kk, mk)
      }
      _getRemoteConfigPayload(kk, mk) {
        var Gk = this;
        return VG((function*() {
          const Qk = Gk._client;
          if (!Qk) return;
          const hk = {
              distinct_id: Qk.distinctId,
              token: Qk.projectToken,
              person_properties: {
                $lib: Qk.library.name,
                $lib_version: Qk.library.version
              }
            },
            ck = Gk._getValidEvaluationEnvironments();
          ck.length && (hk.evaluation_contexts = ck);
          const xk = Gk._getValidFlagKeys();
          let Hk;
          LG(xk) || (hk.flag_keys = xk);
          try {
            var Jk;
            const mk = null === (Jk = (yield Qk.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: hk,
              compression: Gk._config.compression,
              sentAt: "body",
              timeoutMs: Gk._config.requestTimeoutMs
            })).json) || void 0 === Jk ? void 0 : Jk.featureFlagPayloads;
            Hk = (null == mk ? void 0 : mk[kk]) || void 0
          } catch (kk) {
            return void Gk._logger.error("Remote config feature flag request failed", kk)
          }
          try {
            mk(Hk)
          } catch (kk) {
            Gk._logger.error("Remote config feature flag callback failed", kk)
          }
        }))()
      }
      isFeatureEnabled(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (mk.fresh && !this._flagsLoadedFromRemote) return mk.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + kk + KM), mk.defaultValue;
        const Gk = this.getFeatureFlag(kk, mk);
        return LG(Gk) ? mk.defaultValue : !!Gk
      }
      addFeatureFlagsHandler(kk) {
        this.featureFlagEventHandlers.push(kk)
      }
      removeFeatureFlagsHandler(kk) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((mk => mk !== kk))
      }
      receivedFeatureFlags(kk, mk, Gk) {
        this._receivedFeatureFlags(kk, mk, Gk)
      }
      _receivedFeatureFlags(kk, mk, Gk) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Qk = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            hk = arguments.length > 4 ? arguments[4] : void 0,
            ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : YM;
          const xk = ((kk, mk) => {
              const Gk = kk.flags;
              if (Gk) {
                const mk = Object.fromEntries(Object.keys(Gk).map((kk => {
                    var mk;
                    return [kk, null !== (mk = Gk[kk].variant) && void 0 !== mk ? mk : Gk[kk].enabled]
                  }))),
                  Qk = Object.fromEntries(Object.keys(Gk).filter((kk => Gk[kk].enabled)).filter((kk => {
                    var mk;
                    return !LG(null === (mk = Gk[kk].metadata) || void 0 === mk ? void 0 : mk.payload)
                  })).map((kk => {
                    var mk;
                    return [kk, null === (mk = Gk[kk].metadata) || void 0 === mk ? void 0 : mk.payload]
                  })));
                return qh(qh({}, kk), {}, {
                  featureFlags: mk,
                  featureFlagPayloads: Qk
                })
              }
              return kk.featureFlags && mk.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), kk
            })(kk, ck),
            dk = xk.flags,
            ek = xk.featureFlags,
            Xk = xk.featureFlagPayloads;
          if (!ek) return;
          const Uk = kk.requestId,
            gk = kk.evaluatedAt;
          if (CG(ek)) {
            ck.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const kk = {};
            if (ek)
              for (let mk = 0; ek.length > mk; mk++) kk[ek[mk]] = !0;
            return {
              [Hk]: ek,
              [nk]: kk,
              [Mk]: !1
            }
          }
          let pk = ek,
            qk = Xk,
            Ck = dk;
          if (null == hk ? void 0 : hk.partialResponse) {
            const kk = Object.keys(pk),
              hk = qk || {};
            pk = qh(qh({}, mk), pk), qk = qh(qh({}, Gk), hk), kk.forEach((kk => {
              kk in hk || null == qk || delete qk[kk]
            })), Ck = qh(qh({}, Qk), Ck)
          } else if (kk.errorsWhileComputingFlags)
            if (dk) {
              const kk = new Set(Object.keys(dk).filter((kk => {
                var mk;
                return !(null === (mk = dk[kk]) || void 0 === mk ? void 0 : mk.failed)
              })));
              pk = qh(qh({}, mk), Object.fromEntries(Object.entries(pk).filter((mk => {
                let [Gk] = mk;
                return kk.has(Gk)
              }))));
              const hk = Object.fromEntries(Object.entries(qk || {}).filter((mk => {
                let [Gk] = mk;
                return kk.has(Gk)
              })));
              qk = qh(qh({}, Gk), hk), kk.forEach((kk => {
                kk in hk || null == qk || delete qk[kk]
              })), Ck = qh(qh({}, Qk), Object.fromEntries(Object.entries(Ck || {}).filter((mk => {
                let [Gk] = mk;
                return kk.has(Gk)
              }))))
            } else pk = qh(qh({}, mk), pk), qk = qh(qh({}, Gk), qk), Ck = qh(qh({}, Qk), Ck);
          return qh(qh({
            [Hk]: Object.keys(WM(pk)),
            [nk]: pk || {},
            [lk]: qk || {},
            [Jk]: Ck || {},
            [Mk]: !0 === kk.minimalFlagCalledEvents
          }, Uk ? {
            [jk]: Uk
          } : {}), gk ? {
            [Zk]: gk
          } : {})
        }(kk, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Gk, this._logger);
        if (Qk)
          if (!1 === (null == Gk ? void 0 : Gk.persist)) {
            const kk = !LG(this._client.kv.get(nk));
            this._bootstrapState = Qk, kk || this._set(Qk)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Qk, kk, !!(null == Gk ? void 0 : Gk.partialResponse)), this._set(Qk);
        else mk && this._fallBackToPersistedFlags();
        mk || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(mk)
      }
      override(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: kk,
          suppressWarning: mk
        })
      }
      overrideFeatureFlags(kk) {
        this._overrideFeatureFlags(kk)
      }
      _overrideFeatureFlags(kk) {
        if (this._client) {
          if (!1 === kk) return this._remove([pk, qk]), this._fireFeatureFlagsCallbacks(), void OM.info("All overrides cleared");
          if (CG(kk)) return this._set({
            [pk]: NM(kk)
          }), this._fireFeatureFlagsCallbacks(), void OM.info("Flag overrides set", {
            flags: kk
          });
          if (kk && "object" == typeof kk && ("flags" in kk || "payloads" in kk)) {
            var mk;
            const Gk = kk;
            this._override_warning = Boolean(null !== (mk = Gk.suppressWarning) && void 0 !== mk && mk);
            const Qk = {},
              hk = Gk.flags,
              ck = Gk.payloads;
            return hk && (Qk[pk] = CG(hk) ? NM(hk) : hk), ck && (Qk[qk] = ck), Object.keys(Qk).length && this._set(Qk), !1 === hk && !1 === ck ? this._remove([pk, qk]) : !1 === hk ? this._remove(pk) : !1 === ck && this._remove(qk), this._fireFeatureFlagsCallbacks(), !1 === hk ? OM.info("Flag overrides cleared") : hk && OM.info("Flag overrides set", {
              flags: hk
            }), void(!1 === ck ? OM.info("Payload overrides cleared") : ck && OM.info("Payload overrides set", {
              payloads: ck
            }))
          }
          if (kk && "object" == typeof kk) return this._set({
            [pk]: kk
          }), this._fireFeatureFlagsCallbacks(), void OM.info("Flag overrides set", {
            flags: kk
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: kk
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(kk) {
        if (this.addFeatureFlagsHandler(kk), this._hasLoadedFlags) {
          const {
            flags: mk,
            flagVariants: Gk
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            kk(mk, Gk)
          } catch (kk) {
            this._logger.error("Error while running feature flags callback", kk)
          }
        }
        return () => this.removeFeatureFlagsHandler(kk)
      }
      updateEarlyAccessFeatureEnrollment(kk, mk, Gk) {
        var Qk;
        const hk = (this._prop("$early_access_features") || []).find((mk => mk.flagKey === kk)),
          ck = {
            [`$feature_enrollment/${kk}`]: mk
          },
          xk = {
            $feature_flag: kk,
            $feature_enrollment: mk,
            $set: ck
          };
        hk && (xk.$early_access_feature_name = hk.name), Gk && (xk.$feature_enrollment_stage = Gk);
        const Jk = qh(qh({}, this.getFlagVariants()), {}, {
          [kk]: mk
        });
        null === (Qk = this._crossTabPersistence) || void 0 === Qk || Qk.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [kk],
          $enabled_feature_flags: [kk],
          $stored_person_properties: Object.keys(ck)
        }), this._set({
          [Hk]: Object.keys(WM(Jk)),
          [nk]: Jk,
          [Xk]: qh(qh({}, this._prop("$stored_person_properties") || {}), ck)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var dk;
          null === (dk = this._client) || void 0 === dk || dk.capture("$feature_enrollment_update", xk)
        } catch (kk) {
          this._logger.error("Failed to capture early access feature enrollment", kk)
        }
      }
      getEarlyAccessFeatures(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = arguments.length > 2 ? arguments[2] : void 0;
        const Qk = this._prop(xk);
        !Qk || mk ? this._getEarlyAccessFeatures(kk, Gk) : kk(Qk)
      }
      _getEarlyAccessFeatures(kk, mk) {
        var Gk = this;
        return VG((function*() {
          const Qk = Gk._client;
          if (!Qk) return;
          const hk = mk ? `&${mk.map((kk=>`stage=${kk}`)).join("&")}` : "";
          let ck;
          try {
            const kk = yield Qk.sendRequest(`/api/early_access_features/?token=${Qk.projectToken}${hk}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!kk.json) return;
            ck = kk.json.earlyAccessFeatures, Gk._set({
              [xk]: ck
            })
          } catch (kk) {
            return void Gk._logger.error("Early access feature request failed", kk)
          }
          try {
            kk(ck)
          } catch (kk) {
            Gk._logger.error("Early access feature callback failed", kk)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const kk = this.getFlags(),
          mk = this.getFlagVariants();
        return {
          flags: kk.filter((kk => mk[kk])),
          flagVariants: Object.keys(mk).filter((kk => mk[kk])).reduce(((kk, Gk) => (kk[Gk] = mk[Gk], kk)), {})
        }
      }
      _fireFeatureFlagsCallbacks(kk) {
        this._rebuildEventProperties();
        const {
          flags: mk,
          flagVariants: Gk
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Qk => {
          try {
            Qk(mk, Gk, {
              errorsLoading: kk
            })
          } catch (kk) {
            this._logger.error("Error while running feature flags callback", kk)
          }
        }))
      }
      setPersonPropertiesForFlags(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(kk, mk)
      }
      _setPersonPropertiesForFlags(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gk = this._prop("$stored_person_properties") || {},
          Qk = (null == kk ? void 0 : kk.$set) || ((null == kk ? void 0 : kk.$set_once) ? {} : kk),
          hk = null == kk ? void 0 : kk.$set_once,
          ck = {};
        if (hk)
          for (const xk in hk)({}).hasOwnProperty.call(hk, xk) && (xk in Gk || (ck[xk] = hk[xk]));
        this._set({
          [Xk]: qh(qh(qh({}, Gk), ck), Qk)
        }), mk && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gk = qh({}, this._prop("$stored_person_properties") || {});
        kk.forEach((kk => {
          delete Gk[kk]
        })), this._set({
          [Xk]: Gk
        }), mk && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Xk), kk && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gk = this._prop("$stored_group_properties") || {},
          Qk = qh({}, Gk);
        for (const hk of Object.keys(kk)) Qk[hk] = qh(qh({}, Gk[hk]), kk[hk]);
        this._set({
          [ek]: Qk
        }), mk && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(kk) {
        if (kk) {
          const mk = this._prop("$stored_group_properties") || {};
          this._set({
            [ek]: qh(qh({}, mk), {}, {
              [kk]: {}
            })
          })
        } else this._remove(ek)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Nm"), this._settleReloads(this._activeReloads, "Nm"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const zM = Kx("[FeatureFlags]");
    var AM = class {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(kk, mk)
      }
      update(kk, mk) {
        this._snapshot = ((kk, mk) => {
          var Gk, Qk, hk, ck, xk, Hk, Jk, dk;
          return {
            bootstrap: {
              featureFlags: null !== (Gk = null === (Qk = kk.bootstrap) || void 0 === Qk ? void 0 : Qk.featureFlags) && void 0 !== Gk ? Gk : void 0,
              featureFlagPayloads: null !== (hk = null === (ck = kk.bootstrap) || void 0 === ck ? void 0 : ck.featureFlagPayloads) && void 0 !== hk ? hk : void 0
            },
            remoteRequestsDisabled: mk,
            featureFlagsDisabled: !!kk.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!kk.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!kk.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: kk.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (xk = kk.remote_config_refresh_interval_ms) && void 0 !== xk ? xk : 3e5,
            idleRefreshBackoff: LG(kk.remote_config_refresh_interval_ms),
            requestTimeoutMs: kk.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Hk = kk.feature_flag_request_max_retries) && void 0 !== Hk ? Hk : 1),
            compression: kk.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Jk = null !== (dk = kk.evaluation_contexts) && void 0 !== dk ? dk : kk.evaluation_environments) && void 0 !== Jk ? Jk : [],
            flagKeys: CG(kk.flag_keys) ? kk.flag_keys : void 0
          }
        })(kk, mk), !kk.evaluation_environments || kk.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (zM.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), LG(kk.flag_keys) || CG(kk.flag_keys) || zM.error("Invalid flag_keys found:", kk.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const yM = kk => OG(kk) && ("RangeError" === kk.name && 0 === kk.message.indexOf("Maximum call stack size exceeded") || "InternalError" === kk.name && "too much recursion" === kk.message),
      FM = Kx("[Error tracking]"),
      fM = "webkit-masked-url:",
      rM = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      sM = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", fM],
      kn = ["__firefox__", "__gCrWeb"],
      mn = "Refusing to render web experiment since the viewer is a likely bot",
      Gn = {
        icontains: (kk, mk) => mk.toLowerCase().indexOf(kk.toLowerCase()) > -1,
        not_icontains: (kk, mk) => -1 === mk.toLowerCase().indexOf(kk.toLowerCase()),
        regex: (kk, mk) => Qj(mk, kk),
        not_regex: (kk, mk) => !Qj(mk, kk),
        exact: (kk, mk) => mk === kk,
        is_not: (kk, mk) => mk !== kk
      },
      Qn = Kx("[Conversations]"),
      hn = "Conversations not available yet.";

    function cn(kk, mk) {
      var Gk, Qk, hk, ck, xk, Hk, Jk;
      const dk = null !== (Gk = null == kk ? void 0 : kk.flushIntervalMs) && void 0 !== Gk ? Gk : 3e3,
        Zk = null !== (Qk = null == kk ? void 0 : kk.maxBufferSize) && void 0 !== Qk ? Qk : 100,
        jk = (null == mk ? void 0 : mk.consoleCapture) ? void 0 : null !== (hk = null == kk ? void 0 : kk.maxLogsPerInterval) && void 0 !== hk ? hk : 1e3,
        Mk = LG(jk) ? Math.max(Zk, 2048) : Math.max(Zk, jk),
        nk = qh(qh({}, function() {
          let kk = "",
            mk = "";
          try {
            var Gk;
            const Qk = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              hk = null == Qk || null === (Gk = Qk.navigator) || void 0 === Gk ? void 0 : Gk.userAgent;
            hk && ([kk, mk] = rQ(hk))
          } catch (kk) {}
          return function(kk, mk) {
            const Gk = function(kk) {
              if (kk) return {}.hasOwnProperty.call(Cx, kk) ? Cx[kk] : kk
            }(kk);
            return qh(qh({}, Gk ? {
              "os.name": Gk
            } : {}), mk ? {
              "os.version": mk
            } : {})
          }(kk, mk)
        }()), null == kk ? void 0 : kk.resourceAttributes);
      return {
        serviceName: null !== (ck = null !== (xk = null == nk ? void 0 : nk["service.name"]) && void 0 !== xk ? xk : null == kk ? void 0 : kk.serviceName) && void 0 !== ck ? ck : null == mk ? void 0 : mk.serviceNameDefault,
        serviceVersion: null !== (Hk = null == nk ? void 0 : nk["service.version"]) && void 0 !== Hk ? Hk : null == kk ? void 0 : kk.serviceVersion,
        environment: null !== (Jk = null == nk ? void 0 : nk["deployment.environment"]) && void 0 !== Jk ? Jk : null == kk ? void 0 : kk.environment,
        resourceAttributes: nk,
        beforeSend: null == kk ? void 0 : kk.beforeSend,
        flushIntervalMs: dk,
        maxBufferSize: Zk,
        maxQueueSize: Mk,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: dk,
        maxLogsPerInterval: jk,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const xn = ["debug", "log", "warn", "error", "info"],
      Hn = kk => {
        for (; null == kk ? void 0 : kk.__rrweb_original__;) kk = kk.__rrweb_original__;
        return kk
      },
      Jn = "console",
      dn = "__posthogHandledLogsRequestError",
      Zn = (kk, mk) => {
        const Gk = kk instanceof Error ? kk : new Error(mk);
        return Gk[dn] = !0, Gk
      },
      jn = kk => !!kk && "object" == typeof kk && !0 === kk[dn];
    var Mn = class {
      get _coreLogger() {
        var kk = this;
        return qh(qh({}, this._logger), {}, {
          error: function() {
            for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
            Gk.some(jn) || kk._logger.error(...Gk)
          }
        })
      }
      constructor(kk, mk) {
        var Gk;
        this._configSource = kk, this._getSdkContext = mk, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Kx("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var kk, mk;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (kk = this._core) || void 0 === kk || kk.onReconnect(), null === (mk = this._consoleCore) || void 0 === mk || mk.onReconnect())
        }, this._isLogsEnabled = !!(null === (Gk = kk.get()) || void 0 === Gk ? void 0 : Gk.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Qk) {
            this._window = void 0
          }
          this._window && (Fx(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(kk, mk, Gk, Qk) {
        this._listenForReconnect();
        const hk = cn(this._configSource.get(), Gk);
        return [new ux(this._createHost(kk, mk), hk, this._coreLogger, (() => this._getSdkContext()), (kk => kk()), void 0, Qk), hk]
      }
      _getCore() {
        const kk = this._configSource.get();
        var mk;
        return this._core && this._resolvedFrom === kk || (null === (mk = this._core) || void 0 === mk || mk.reset(), this._resolvedFrom = kk, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (kk => {
          this._queue = kk
        }))), this._core
      }
      _getConsoleCore() {
        const kk = this._configSource.get();
        var mk;
        return this._consoleCore && this._consoleResolvedFrom === kk || (null === (mk = this._consoleCore) || void 0 === mk || mk.reset(), this._consoleResolvedFrom = kk, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (kk => {
          this._consoleQueue = kk
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Jn)), this._consoleCore
      }
      setup(kk) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = kk, this._logger = kk.logger.createLogger("[logs]"), RM(kk.kv.initialize(), (() => {
          this._disposed || this._finishSetup(kk)
        }))
      }
      _finishSetup(kk) {
        var mk;
        this._listenForReconnect(), (null === (mk = this._configSource.get()) || void 0 === mk ? void 0 : mk.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && kk.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Gk = !1;
        const Qk = kk.onRemoteConfig((kk => {
          var mk;
          Gk = kk.ok && !0 === (null === (mk = kk.config.logs) || void 0 === mk ? void 0 : mk.captureConsoleLogs), this.onRemoteConfig(kk)
        }));
        this._disposed ? Qk.dispose() : (this._remoteConfigSubscription = Qk, Gk || this.loadIfEnabled())
      }
      dispose() {
        var kk, mk, Gk, Qk, hk, ck, xk;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (mk = this._window) || void 0 === mk || mk.removeEventListener("online", this._onReconnect), null === (Gk = this._consoleLogsDispose) || void 0 === Gk || Gk.call(this), this._consoleLogsDispose = void 0, null === (Qk = this._core) || void 0 === Qk || Qk.clearQueue(), null === (hk = this._consoleCore) || void 0 === hk || hk.clearQueue(), null === (ck = this._core) || void 0 === ck || ck.reset(), null === (xk = this._consoleCore) || void 0 === xk || xk.reset())
      }
      onRemoteConfig(kk) {
        var mk, Gk;
        if (this._disposed) return;
        const Qk = kk.ok ? null === (mk = kk.config.logs) || void 0 === mk ? void 0 : mk.captureConsoleLogs : void 0;
        vG(Qk) ? this._stopRecorderStartedByPersistedHint() : (null === (Gk = this._client) || void 0 === Gk || Gk.kv.set(this._configSource.captureHintKey, !!Qk), Qk ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var kk, mk, Gk, Qk;
        this._stopConsoleRecorder(), null === (kk = this._core) || void 0 === kk || kk.clearQueue(), this._queue = [], null === (mk = this._core) || void 0 === mk || mk.reset(), null === (Gk = this._consoleCore) || void 0 === Gk || Gk.clearQueue(), this._consoleQueue = [], null === (Qk = this._consoleCore) || void 0 === Qk || Qk.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(kk) {
        !this._disposed && this._client && this._getCore().captureLog(kk)
      }
      captureConsoleLog(kk) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(kk)
      }
      captureBufferedConsoleLog(kk, mk, Gk) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(kk, {
          context: mk,
          occurredAtMs: Gk
        })
      }
      _onOptOut() {
        var kk;
        this._stopConsoleRecorder(), null === (kk = this._consoleCore) || void 0 === kk || kk.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var kk, mk = this;
        if (this._isRecordingConsole || !(null === (kk = this._window) || void 0 === kk ? void 0 : kk.console)) return;
        const Gk = cn(this._configSource.get()).maxBufferSize;
        let Qk = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Qk = !1
        }));
        for (const hk of xn) {
          let ck;
          try {
            ck = Hn(this._window.console[hk])
          } catch (kk) {
            continue
          }
          ck && this._consoleRecorderUnpatchers.push(cM(this._window.console, hk, (kk => {
            const xk = function() {
              for (var ck = arguments.length, xk = new Array(ck), Hk = 0; Hk < ck; Hk++) xk[Hk] = arguments[Hk];
              try {
                Qk && mk._recordConsoleEntry(hk, xk, Gk)
              } catch (hk) {}
              return kk.apply(mk._window.console, xk)
            };
            return xk.__rrweb_original__ = ck, xk
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(kk, mk, Gk) {
        var Qk;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== mk.length)
          if (null === (Qk = this._client) || void 0 === Qk ? void 0 : Qk.canCapture) {
            if (Gk > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: kk,
                  args: mk,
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
          for (const kk of this._consoleRecorderUnpatchers) kk();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const kk = this._consoleBuffer;
        return this._stopConsoleRecorder(), kk
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (kk, mk) => this.captureLog({
            body: kk,
            level: "trace",
            attributes: mk
          }),
          debug: (kk, mk) => this.captureLog({
            body: kk,
            level: "debug",
            attributes: mk
          }),
          info: (kk, mk) => this.captureLog({
            body: kk,
            level: "info",
            attributes: mk
          }),
          warn: (kk, mk) => this.captureLog({
            body: kk,
            level: "warn",
            attributes: mk
          }),
          error: (kk, mk) => this.captureLog({
            body: kk,
            level: "error",
            attributes: mk
          }),
          fatal: (kk, mk) => this.captureLog({
            body: kk,
            level: "fatal",
            attributes: mk
          })
        }), this._capture_logger
      }
      flushLogs(kk) {
        this._client && (kk ? this._flushViaTransport(kk) : (this._core && this._core.flush().catch((kk => this._logFlushError(kk))), this._consoleCore && this._consoleCore.flush().catch((kk => this._logFlushError(kk)))))
      }
      flush() {
        var kk = this;
        return VG((function*() {
          var mk, Gk;
          const Qk = null === (mk = kk._core) || void 0 === mk ? void 0 : mk.flush().catch((mk => kk._logFlushError(mk))),
            hk = null === (Gk = kk._consoleCore) || void 0 === Gk ? void 0 : Gk.flush().catch((mk => kk._logFlushError(mk)));
          yield Qk, yield hk
        }))()
      }
      _logFlushError(kk) {
        jn(kk) || this._logger.error("PostHog logs flush failed:", kk)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const kk = this._getConsoleLoader();
        if (kk) {
          this._isLoading = !0;
          try {
            kk(((kk, mk) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (kk || !mk) this._logger.error("Could not load logs script", kk), this._stopConsoleRecorder();
                else {
                  const kk = this._takeConsoleBuffer();
                  this._consoleLogsDispose = mk.initialize(this._client), this._isLoaded = !0, kk.length > 0 && mk.replay(this._client, kk)
                }
            }))
          } catch (kk) {
            throw this._isLoading = !1, kk
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(kk, mk) {
        const Gk = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Gk.canCapture
          },
          getPersistedProperty: mk => mk === ZG.LogsQueue ? kk() : void 0,
          setPersistedProperty(kk, Gk) {
            kk === ZG.LogsQueue && mk(null != Gk ? Gk : [])
          },
          _sendLogsBatch: kk => this._sendLogsBatch(kk),
          getLibraryId: () => Gk.library.name,
          getLibraryVersion: () => Gk.library.version
        }
      }
      _sendLogsBatch(kk) {
        return new Promise((mk => {
          if (EJ(this._consecutiveStatusZeroFailures, 3)) return void mk({
            kind: "fatal",
            error: Zn(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Gk = !1;
          const Qk = kk => {
              Gk || (Gk = !0, clearTimeout(hk), mk(kk))
            },
            hk = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Qk({
                kind: "retry-later",
                error: Zn(void 0, "logs request timed out")
              })
            }), 9e4),
            ck = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: kk,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((kk => {
            var mk;
            const Gk = kk.statusCode;
            this._trackEndpointReachability(Gk, ck), Gk >= 200 && 300 > Gk ? Qk({
              kind: "ok"
            }) : 413 === Gk ? Qk({
              kind: "too-large"
            }) : 0 !== Gk && 408 !== Gk && 429 !== Gk && 500 > Gk ? Qk({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Gk}`)
            }) : 0 === Gk ? (kk.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Qk({
              kind: "retry-later",
              error: Zn(kk.error, "logs request failed before receiving an HTTP response")
            })) : Qk({
              kind: "retry-later",
              error: null !== (mk = kk.error) && void 0 !== mk ? mk : new Error(`logs request failed with status ${Gk}`)
            })
          }), (kk => {
            Qk({
              kind: "retry-later",
              error: kk
            })
          }))
        }))
      }
      _trackEndpointReachability(kk, mk) {
        (0 !== kk || mk) && (this._consecutiveStatusZeroFailures = YJ(kk, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(kk) {
        this._queue.length > 0 && this._drainQueueViaTransport(kk, this._queue, this._resolvedConfig, this._client.library.name, (kk => {
          this._queue = kk
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(kk, this._consoleQueue, this._consoleResolvedConfig, Jn, (kk => {
          this._consoleQueue = kk
        }))
      }
      _drainQueueViaTransport(kk, mk, Gk, Qk, hk) {
        if (0 === mk.length) return;
        const ck = mk.map((kk => kk.record));
        hk([]);
        const xk = Ix(ck, ix(Gk, this._client.library.name, this._client.library.version), Qk, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: xk,
          compression: "best-available",
          transport: kk,
          timeoutMs: 6e4
        }).catch((kk => this._logFlushError(kk)))
      }
    };
    const nn = Kx("[NetworkMetrics]"),
      en = () => {
        var kk;
        return (null == rm || null === (kk = rm.performance) || void 0 === kk ? void 0 : kk.now) ? rm.performance.now() : Date.now()
      },
      Xn = {
        "http:": 80,
        "https:": 443
      },
      Un = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      gn = (kk, mk) => {
        var Gk;
        const Qk = String(mk);
        return {
          method: String(kk).toUpperCase(),
          url: (null === (Gk = KJ(Qk)) || void 0 === Gk ? void 0 : Gk.href) || Qk
        }
      },
      pn = function(kk, mk, Gk, Qk, hk, ck) {
        let xk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Hk, Jk;
          const dk = hk();
          if (!dk) return;
          const Zk = Gk || void 0,
            jk = en() - Qk,
            Mk = KJ(mk.url);
          if (Mk && "http:" !== Mk.protocol && "https:" !== Mk.protocol) return;
          const nk = {
              url: (null == Mk ? void 0 : Mk.href) || mk.url,
              method: mk.method
            },
            ek = oG(dk.name) ? dk.name(nk) : iG(dk.name) ? dk.name : "http.client.request.duration";
          if (!ek) return;
          const Xk = xk && !Zk ? void 0 : ((kk, mk) => kk ? 400 > kk ? void 0 : String(kk) : (null == mk ? void 0 : mk.name) || "_OTHER")(Zk, ck),
            Uk = qh(qh(qh(qh(qh({}, (kk => {
              const mk = Un.has(kk) ? kk : "_OTHER";
              return qh({
                "http.request.method": mk
              }, "_OTHER" === mk && kk !== mk ? {
                "http.request.method_original": kk
              } : {})
            })(nk.method)), Mk ? (kk => {
              return {
                "server.address": kk.hostname.startsWith("[") && kk.hostname.endsWith("]") ? kk.hostname.slice(1, -1) : kk.hostname,
                "server.port": Number(kk.port) || Xn[kk.protocol],
                "url.scheme": kk.protocol.slice(0, -1),
                "url.template": (mk = kk.pathname, mk.split("/").map((kk => (kk => /^\d+$/.test(kk) || kk.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(kk))(kk) ? ":id" : kk)).join("/"))
              };
              var mk
            })(Mk) : {}), Zk ? {
              "http.response.status_code": Zk
            } : {}), Xk ? {
              "error.type": Xk
            } : {}), null === (Hk = dk.attributes) || void 0 === Hk ? void 0 : Hk.call(dk, nk, {
              status: Zk,
              durationMs: jk
            }));
          null === (Jk = kk.metrics) || void 0 === Jk || Jk.histogram(ek, jk, {
            unit: "ms",
            attributes: Uk
          })
        } catch (kk) {
          nn.error("Failed to record network metric", kk)
        }
      },
      qn = () => {},
      Cn = (kk, mk) => oG(null == rm ? void 0 : rm.fetch) ? cM(rm, "fetch", (Gk => function() {
        for (var Qk = arguments.length, hk = new Array(Qk), ck = 0; ck < Qk; ck++) hk[ck] = arguments[ck];
        const xk = en(),
          Hk = Gk.apply(this, hk);
        if (!mk()) return Hk;
        try {
          var Jk, dk, Zk;
          const [Gk, Qk] = hk, ck = gn(null !== (Jk = null !== (dk = null == Qk ? void 0 : Qk.method) && void 0 !== dk ? dk : null == Gk ? void 0 : Gk.method) && void 0 !== Jk ? Jk : "GET", null !== (Zk = null == Gk ? void 0 : Gk.url) && void 0 !== Zk ? Zk : Gk);
          return Hk.then((Gk => (pn(kk, ck, null == Gk ? void 0 : Gk.status, xk, mk, void 0, !0), Gk)), (Gk => {
            throw pn(kk, ck, void 0, xk, mk, Gk), Gk
          }))
        } catch (kk) {
          return nn.error("Failed to observe fetch", kk), Hk
        }
      })) : qn,
      Rn = (kk, mk) => {
        var Gk;
        const Qk = null == rm || null === (Gk = rm.XMLHttpRequest) || void 0 === Gk ? void 0 : Gk.prototype;
        if (!Qk) return qn;
        const hk = new WeakMap,
          ck = cM(Qk, "open", (kk => function() {
            for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
            try {
              (() => CZ.has(this))() || hk.set(this, gn(Gk[0], Gk[1]))
            } catch (kk) {
              nn.error("Failed to observe XHR open", kk)
            }
            return kk.apply(this, Gk)
          })),
          xk = cM(Qk, "send", (Gk => function() {
            let Qk;
            try {
              const Gk = hk.get(this);
              if (Gk && mk()) {
                const hk = en();
                Qk = () => {
                  this.removeEventListener("loadend", Qk), pn(kk, Gk, this.status, hk, mk)
                }, Fx(this, "loadend", Qk)
              }
            } catch (kk) {
              nn.error("Failed to observe XHR send", kk)
            }
            try {
              for (var ck = arguments.length, xk = new Array(ck), Hk = 0; Hk < ck; Hk++) xk[Hk] = arguments[Hk];
              return Gk.apply(this, xk)
            } catch (kk) {
              throw Qk && this.removeEventListener("loadend", Qk), kk
            }
          }));
        return () => {
          ck(), xk()
        }
      },
      Pn = new WeakMap,
      Ln = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      In = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Tn(kk) {
      if (kk) return !0 === kk ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== kk.intent,
        model: !1 !== kk.model
      }
    }

    function vn(kk, mk) {
      return {}.hasOwnProperty.call(kk, mk)
    }

    function Sn(kk, mk) {
      const Gk = Object.create(kk);
      return mk && Object.defineProperty(Gk, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: mk
      }), Gk
    }

    function un(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!iG(kk)) return;
      const Qk = kk.trim();
      return Qk ? (Gk ? function(kk, mk) {
        return function(kk) {
          return kk.length >= 10240 && (vc.test(kk) || function(kk) {
            const mk = Dc.exec(kk);
            if (!mk) return !1;
            let Gk;
            try {
              Gk = decodeURIComponent(kk.slice(mk[0].length))
            } catch (kk) {
              return !1
            }
            return ac.test(Gk.replace(/[\r\n]/g, ""))
          }(kk) || uc.test(kk) && Sc.test(kk))
        }(kk) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(kk, mk, Gk) {
          const Qk = 4 * Gk.maxStringLength;
          if (kk.length > Qk) {
            const hk = mk(kk.slice(0, function(kk, mk) {
              let Gk = mk;
              for (; Gk > 0 && !Oc.test(kk[Gk - 1]);) Gk--;
              return Gk
            }(kk, Qk)));
            if (hk.length >= 2 * Gk.maxStringLength) return hk + Gk.truncationSuffix
          }
          return mk(kk)
        }(kk, (kk => function(kk) {
          return dx(kk, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(kk) {
          let mk = kk.replace(Vc, " ");
          return mk = mk.replace(zc, Tc), mk = mk.replace(Ac, Tc), mk = mk.replace(yc, `$1${Tc}`), mk = mk.replace(fc, Mx), mk = mk.replace(Fc, Tc), mk = mk.replace(sc, `$1${Tc}`), mk = mk.replace(kx, `$1${Tc}`), mk
        }(Zx(kk)))), mk)
      }(Qk, In) : Qk).slice(0, mk) : void 0
    }

    function Dn(kk) {
      try {
        return RG(kk) && !0 === kk.isError
      } catch (kk) {
        return !1
      }
    }
    const an = {
        featureFlags: class extends VM {
          constructor(kk) {
            const mk = new AM(kk.config, kk._shouldDisableFlags());
            super(mk), this.name = Cj, this._instance = kk, this._mutableConfigSource = mk
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(kk, mk) {
            this._mutableConfigSource.update(kk, mk), this._onConfigUpdated()
          }
        }
      },
      wn = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var kk;
            return !!(null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk ? void 0 : kk.isStarted)
          }
          get status() {
            var kk, mk;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (kk = null === (mk = this._lazyLoadedSessionRecording) || void 0 === mk ? void 0 : mk.status) && void 0 !== kk ? kk : this._recordingStatus
          }
          constructor(kk) {
            if (this._instance = kk, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = MM, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var kk, mk;
                if (!(null == mG ? void 0 : mG.visibilityState) || "visible" === mG.visibilityState) return !0;
                const Gk = null == rm || null === (kk = rm.performance) || void 0 === kk || null === (mk = kk.getEntriesByType) || void 0 === mk ? void 0 : mk.call(kk, "visibility-state");
                return !(null == Gk ? void 0 : Gk.length) || Gk.some((kk => "visible" === kk.name))
              })(), this._onVisibilityChange = () => {
                var kk, mk;
                "visible" === (null == mG ? void 0 : mG.visibilityState) && (this._documentWasEverVisible = !0, null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || null === (mk = kk.setDocumentWasEverVisible) || void 0 === mk || mk.call(kk, !0))
              }, !this._instance.sessionManager) throw eM.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == mG ? void 0 : mG.addEventListener) && Fx(mG, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: kk = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var mk;
            this._sessionRecordingDisposed = !0, null == mG || null === (mk = mG.removeEventListener) || void 0 === mk || mk.call(mG, "visibilitychange", this._onVisibilityChange), kk ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var kk;
            const mk = !!(null === (kk = this._instance.get_property("$session_recording_remote_config")) || void 0 === kk ? void 0 : kk.enabled),
              Gk = !this._config.disable_session_recording,
              Qk = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return rm && mk && Gk && !Qk
          }
          startIfEnabledOrStop(kk) {
            var mk;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (mk = this._lazyLoadedSessionRecording) || void 0 === mk ? void 0 : mk.isStarted)) return;
            const Gk = !LG(Object.assign) && !LG(Array.from);
            this._isRecordingEnabled && Gk ? (this._lazyLoadAndStart(kk), eM.info("starting")) : (this._recordingStatus = MM, this.stopRecording())
          }
          _lazyLoadAndStart(kk) {
            var mk, Gk;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = nM), (null == dG || null === (mk = dG.__PosthogExtensions__) || void 0 === mk || null === (mk = mk.rrweb) || void 0 === mk ? void 0 : mk.record) && (null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk ? void 0 : Gk.initSessionRecording)) this._onScriptLoaded(kk);
              else {
                var Qk, hk;
                const mk = this._instance.sessionManager;
                null === (Qk = dG.__PosthogExtensions__) || void 0 === Qk || null === (hk = Qk.loadExternalDependency) || void 0 === hk || hk.call(Qk, this._instance, this._scriptName, (Gk => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === mk) return Gk ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), eM.error("could not load recorder", Gk)) : void this._onScriptLoaded(kk);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var kk, mk;
            null === (kk = this._persistFlagsOnSessionListener) || void 0 === kk || kk.call(this), this._persistFlagsOnSessionListener = void 0, null === (mk = this._lazyLoadedSessionRecording) || void 0 === mk || mk.stop()
          }
          _discardRecording() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var mk, Gk;
            null === (mk = this._persistFlagsOnSessionListener) || void 0 === mk || mk.call(this), this._persistFlagsOnSessionListener = void 0, null === (Gk = this._lazyLoadedSessionRecording) || void 0 === Gk || Gk.discard({
              discardProducerEvents: kk
            })
          }
          _resetSampling() {
            var kk, mk;
            null === (kk = this._persistence) || void 0 === kk || kk.unregister("$session_is_sampled"), null === (mk = this._persistence) || void 0 === mk || mk.unregister("$replay_sample_rate")
          }
          _validateSampleRate(kk, mk) {
            if (vG(kk)) return null;
            const Gk = SG(kk) ? kk : parseFloat(kk);
            return "number" != typeof(Qk = Gk) || !Number.isFinite(Qk) || 0 > Qk || Qk > 1 ? (eM.warn(`${mk} must be between 0 and 1. Ignoring invalid value:`, kk), null) : Gk;
            var Qk
          }
          _persistRemoteConfig(kk) {
            if (this._persistence) {
              var mk, Gk;
              const Qk = this._persistence,
                hk = () => {
                  var mk;
                  const Gk = !1 === kk.sessionRecording ? void 0 : kk.sessionRecording,
                    hk = this._validateSampleRate(null === (mk = this._config.session_recording) || void 0 === mk ? void 0 : mk.sampleRate, "session_recording.sampleRate"),
                    ck = this._validateSampleRate(null == Gk ? void 0 : Gk.sampleRate, "remote config sampleRate"),
                    xk = null != hk ? hk : ck;
                  vG(xk) && this._resetSampling();
                  const Hk = null == Gk ? void 0 : Gk.minimumDurationMilliseconds;
                  Qk.register({
                    [Vk]: qh(qh({
                      cache_timestamp: Date.now(),
                      enabled: !!Gk
                    }, Gk), {}, {
                      networkPayloadCapture: qh({
                        capturePerformance: kk.capturePerformance
                      }, null == Gk ? void 0 : Gk.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Gk ? void 0 : Gk.recordCanvas,
                        fps: null == Gk ? void 0 : Gk.canvasFps,
                        quality: null == Gk ? void 0 : Gk.canvasQuality
                      },
                      sampleRate: xk,
                      minimumDurationMilliseconds: LG(Hk) ? null : Hk,
                      endpoint: null == Gk ? void 0 : Gk.endpoint,
                      triggerMatchType: null == Gk ? void 0 : Gk.triggerMatchType,
                      masking: null == Gk ? void 0 : Gk.masking,
                      urlTriggers: null == Gk ? void 0 : Gk.urlTriggers,
                      version: null == Gk ? void 0 : Gk.version,
                      triggerGroups: null == Gk ? void 0 : Gk.triggerGroups
                    })
                  })
                };
              hk(), null === (mk = this._persistFlagsOnSessionListener) || void 0 === mk || mk.call(this), this._persistFlagsOnSessionListener = null === (Gk = this._instance.sessionManager) || void 0 === Gk ? void 0 : Gk.onSessionId(hk)
            }
          }
          onRemoteConfig(kk) {
            const mk = kk.ok ? kk.config : void 0;
            return mk && "sessionRecording" in mk ? !1 === mk.sessionRecording ? (this._persistRemoteConfig(mk), void this._discardRecording()) : (this._persistRemoteConfig(mk), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Dm]: !0
            }), eM.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Gk;
            (null === (Gk = this._lazyLoadedSessionRecording) || void 0 === Gk ? void 0 : Gk.log) ? this._lazyLoadedSessionRecording.log(kk, mk): eM.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var kk, mk;
            const Gk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.get_property(Vk);
            return (null == Gk || null === (mk = Gk.scriptConfig) || void 0 === mk ? void 0 : mk.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const kk = this._instance.get_property(Vk);
            if (!kk) return !1;
            let mk;
            try {
              mk = "object" == typeof kk ? kk : JSON.parse(kk)
            } catch (kk) {
              return eM.warn("persisted remote config for session recording is invalid and will be ignored", kk), !1
            }
            return !vG(mk.cache_timestamp) && 36e5 >= Date.now() - mk.cache_timestamp
          }
          _onScriptLoaded(kk) {
            var mk, Gk, Qk;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (mk = dG.__PosthogExtensions__) || void 0 === mk ? void 0 : mk.initSessionRecording)) return eM.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [um]: !0
              });
              var hk;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (hk = dG.__PosthogExtensions__) || void 0 === hk ? void 0 : hk.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", eM.info("persisted remote config is stale, requesting fresh config before starting"), void new td(this._instance).load()
              }
              this._recordingStatus = nM, null === (Gk = (Qk = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Gk || Gk.call(Qk, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(kk)
            } else this._recordingStatus = MM
          }
          onRRwebEmit(kk) {
            var mk, Gk;
            null === (mk = this._lazyLoadedSessionRecording) || void 0 === mk || null === (Gk = mk.onRRwebEmit) || void 0 === Gk || Gk.call(mk, kk)
          }
          overrideLinkedFlag() {
            var kk, mk;
            this._lazyLoadedSessionRecording || null === (mk = this._persistence) || void 0 === mk || mk.register({
              $replay_override_linked_flag: !0
            }), null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || kk.overrideLinkedFlag()
          }
          overrideSampling() {
            var kk, mk;
            this._lazyLoadedSessionRecording || null === (mk = this._persistence) || void 0 === mk || mk.register({
              $replay_override_sampling: !0
            }), null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || kk.overrideSampling()
          }
          overrideTrigger(kk) {
            var mk, Gk;
            this._lazyLoadedSessionRecording || null === (Gk = this._persistence) || void 0 === Gk || Gk.register({
              ["url" === kk ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (mk = this._lazyLoadedSessionRecording) || void 0 === mk || mk.overrideTrigger(kk)
          }
          get sdkDebugProperties() {
            var kk;
            const mk = {};
            for (const Qk of XM) {
              var Gk;
              const kk = null === (Gk = this._instance.sessionPersistence) || void 0 === Gk ? void 0 : Gk.get_property(Qk);
              LG(kk) || (mk[Qk] = kk)
            }
            return qh(qh({}, mk), (null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk ? void 0 : kk.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(kk, mk) {
            var Gk;
            return !!(null === (Gk = this._lazyLoadedSessionRecording) || void 0 === Gk ? void 0 : Gk.tryAddCustomEvent(kk, mk))
          }
          flushBeforeIdentityReset() {
            var kk, mk;
            null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || null === (mk = kk.flushBeforeIdentityReset) || void 0 === mk || mk.call(kk)
          }
        }
      },
      En = {
        autocapture: class extends kM {
          constructor(kk) {
            super(new mM(kk)), this.instance = kk
          }
        },
        historyAutocapture: class {
          constructor(kk) {
            this._isFlushingPageview = !1, this._instance = kk, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const kk = this._getCaptureOptions();
            return !!(kk.path || kk.search || this._shouldCaptureHashChanges(kk))
          }
          startIfEnabled() {
            this.isEnabled && (Ox.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Ox.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            rm && rm.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(kk) {
            var mk;
            if (!rm || (null === (mk = rm.history[kk]) || void 0 === mk ? void 0 : mk.__posthog_wrapped__)) return;
            const Gk = this;
            cM(rm.history, kk, (mk => function(Qk, hk, ck) {
              var xk;
              Gk._isUrlChanging(ck) && Gk._flushPendingPageview(), mk.call(this, Qk, hk, ck), Gk._capturePageview(kk, !Gk._isFlushingPageview && "popstate" !== (null == rm || null === (xk = rm.event) || void 0 === xk ? void 0 : xk.type))
            }))
          }
          _getCurrentLocation() {
            const kk = null == rm ? void 0 : rm.location;
            if (null == kk ? void 0 : kk.pathname) return {
              pathname: kk.pathname,
              search: kk.search,
              hash: kk.hash
            }
          }
          _getCaptureOptions() {
            const kk = this._instance.config.capture_pageview;
            return "history_change" === kk ? {
              path: !0
            } : RG(kk) ? kk : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(kk) {
            const mk = this._getCaptureOptions(),
              Gk = this._lastLocation;
            return !(!Gk || !(mk.path && kk.pathname !== Gk.pathname || mk.search && kk.search !== Gk.search || this._shouldCaptureHashChanges(mk) && kk.hash !== Gk.hash))
          }
          _capturePageview(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              mk || this._flushPendingPageview();
              const Gk = this._getCurrentLocation();
              if (!Gk) return;
              if (this._hasLocationChanged(Gk)) {
                const Gk = () => this._instance.capture(Am, {
                  navigation_type: kk
                });
                mk ? (this._pendingPageview = Gk, Promise.resolve().then((() => this._flushPendingPageview()))) : Gk()
              }
              this._lastLocation = Gk
            } catch (mk) {
              Ox.error(`Error capturing ${kk} pageview`, mk)
            }
          }
          _isUrlChanging(kk) {
            var mk, Gk;
            return !(vG(kk) || !rm) && (null === (mk = KJ(String(kk))) || void 0 === mk ? void 0 : mk.href) !== (null === (Gk = rm.location) || void 0 === Gk ? void 0 : Gk.href)
          }
          _flushPendingPageview() {
            const kk = this._pendingPageview;
            if (kk) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                kk()
              } catch (kk) {
                Ox.error("Error capturing deferred pageview", kk)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const kk = () => {
              this._capturePageview("popstate")
            };
            Fx(rm, "popstate", kk), this._popstateListener = () => {
              rm && rm.removeEventListener("popstate", kk)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const kk = () => {
              this._capturePageview("hashchange")
            };
            Fx(rm, "hashchange", kk), this._hashchangeListener = () => {
              rm && rm.removeEventListener("hashchange", kk)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(kk) {
            var mk;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = kk, this._enabledServerSide = !!(null === (mk = this.instance.persistence) || void 0 === mk ? void 0 : mk.props[Ek]), this.rageclicks = new yj(kk.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let kk = 5e3;
            return RG(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (kk = this._config.capture_heatmaps.flush_interval_milliseconds), kk
          }
          get isEnabled() {
            return vG(this._config.capture_heatmaps) ? vG(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              UM.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var kk;
              clearInterval(null !== (kk = this._flushInterval) && void 0 !== kk ? kk : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const mk = kk.config;
            if (!("heatmaps" in mk)) return;
            const Gk = !!mk.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Ek]: Gk
            }), this._enabledServerSide = Gk, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const kk = this._buffer;
            return this._buffer = void 0, kk
          }
          _onDeadClick(kk) {
            gM(kk.originalEvent) && this._onClick(kk.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == mG ? void 0 : mG.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            rm && mG && (this._flushHandler = this._flush.bind(this), Fx(rm, zm, this._flushHandler), this._onClickHandler = kk => this._onClick(kk || (null == rm ? void 0 : rm.event)), Fx(mG, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = kk => this._onMouseMove(kk || (null == rm ? void 0 : rm.event)), Fx(mG, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new oJ(this.instance, qJ, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Fx(mG, Ck, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var kk;
            rm && mG && (this._flushHandler && rm.removeEventListener(zm, this._flushHandler), this._onClickHandler && mG.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && mG.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && mG.removeEventListener(Ck, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (kk = this._deadClicksCapture) || void 0 === kk || kk.stop(), this._initialized = !1)
          }
          _getProperties(kk, mk) {
            const Gk = this.instance.scrollManager.scrollY(),
              Qk = this.instance.scrollManager.scrollX(),
              hk = this.instance.scrollManager.scrollElement(),
              ck = function(kk, mk, Gk) {
                let Qk = kk;
                for (; Qk && vH(Qk) && !SH(Qk, "body");) {
                  if (Qk === Gk) return !1;
                  let Hk;
                  try {
                    var hk, ck, xk;
                    Hk = null === (hk = null !== (ck = null === (xk = Qk.ownerDocument) || void 0 === xk ? void 0 : xk.defaultView) && void 0 !== ck ? ck : rm) || void 0 === hk ? void 0 : hk.getComputedStyle(Qk).position
                  } catch (kk) {
                    return !1
                  }
                  if (eG(mk, Hk)) return !0;
                  Qk = NH(Qk)
                }
                return !1
              }(KH(kk), ["fixed", "sticky"], hk);
            return {
              x: kk.clientX + (ck ? 0 : Qk),
              y: kk.clientY + (ck ? 0 : Gk),
              target_fixed: ck,
              type: mk
            }
          }
          _onClick(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Gk;
            if (TH(kk.target) || !gM(kk)) return;
            const Qk = this._getProperties(kk, mk);
            (null === (Gk = this.rageclicks) || void 0 === Gk ? void 0 : Gk.isRageClick(kk.clientX, kk.clientY, (new Date).getTime())) && GJ(KH(kk), this.instance.config.rageclick) && this._capture(qh(qh({}, Qk), {}, {
              type: "rageclick"
            })), this._capture(Qk)
          }
          _onMouseMove(kk) {
            !TH(kk.target) && gM(kk) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(kk, "mousemove"))
            }), 500))
          }
          _capture(kk) {
            if (!rm) return;
            const mk = this._config.disable_capture_url_hashes ? Mh(rm.location.href) : rm.location.href,
              Gk = this._config.custom_personal_data_properties,
              Qk = this._config.mask_personal_data_properties ? [...NJ, ...Gk || []] : [],
              hk = tJ(mk, Qk, VJ);
            this._buffer = this._buffer || {}, this._buffer[hk] || (this._buffer[hk] = []), this._buffer[hk].push(kk)
          }
          _flush() {
            this._buffer && !PG(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: oJ,
        webVitalsAutocapture: class {
          constructor(kk) {
            var mk;
            this._instance = kk, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", qh({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((kk, mk) => qh(qh({}, kk), {}, {
                [`$web_vitals_${mk.name}_event`]: qh({}, mk),
                [`$web_vitals_${mk.name}_value`]: mk.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = kk => {
              var mk;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, vG(null == kk ? void 0 : kk.name) || vG(null == kk ? void 0 : kk.value)) return void HM.error("Invalid metric received", kk);
              const Gk = "string" == typeof kk.navigationURL ? kk.navigationURL : void 0,
                Qk = this._maskedURL(Gk);
              if (LG(Qk)) return;
              const hk = SG(kk.navigationId) || "string" == typeof kk.navigationId ? `navigation:${kk.navigationId}` : `url:${Qk}`;
              if (this._maxAllowedValue && kk.value >= this._maxAllowedValue) return void HM.error("Ignoring metric with value >= " + this._maxAllowedValue, kk);
              this._buffer.navigationKey !== hk && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), LG(this._buffer.navigationKey) && (this._buffer.navigationKey = hk, this._buffer.url = Qk), this._buffer.firstMetricTimestamp = LG(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const ck = null === (mk = this._instance.sessionManager) || void 0 === mk ? void 0 : mk.checkAndGetSessionAndWindowId(!0),
                xk = qh(qh(qh({}, kk), Gk ? {
                  navigationURL: Qk
                } : {}), {}, {
                  $current_url: Qk,
                  timestamp: Date.now()
                });
              if (delete xk.entries, RG(kk.attribution) && this.attributionMetrics.indexOf(kk.name) > -1) {
                const mk = {};
                for (const Gk of jM) {
                  const Qk = "url" === Gk && "string" == typeof kk.attribution[Gk] ? this._maskedURL(kk.attribution[Gk]) : kk.attribution[Gk];
                  LG(Qk) || (mk[Gk] = Qk)
                }
                xk.attribution = mk
              } else delete xk.attribution;
              LG(ck) || (xk.$session_id = ck.sessionId, xk.$window_id = ck.windowId), this._buffer.metrics.push(xk), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let kk, mk, Gk, Qk, hk = !1;
              const ck = dG.__PosthogExtensions__,
                xk = null == ck ? void 0 : ck.postHogWebVitalsCallbacksByFlavor,
                Hk = (null == xk ? void 0 : xk[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && LG(xk) ? null == ck ? void 0 : ck.postHogWebVitalsCallbacks : void 0);
              if (!LG(Hk)) {
                const ck = Hk.withoutAttribution,
                  xk = this.attributionMetrics;
                hk = !LG(ck), kk = xk.indexOf("LCP") > -1 ? Hk.onLCP : (null == ck ? void 0 : ck.onLCP) || Hk.onLCP, mk = xk.indexOf("CLS") > -1 ? Hk.onCLS : (null == ck ? void 0 : ck.onCLS) || Hk.onCLS, Gk = xk.indexOf("FCP") > -1 ? Hk.onFCP : (null == ck ? void 0 : ck.onFCP) || Hk.onFCP, Qk = xk.indexOf("INP") > -1 ? Hk.onINP : (null == ck ? void 0 : ck.onINP) || Hk.onINP
              }
              if (!(kk && mk && Gk && Qk)) return void HM.error("web vitals callbacks not loaded - not starting");
              const Jk = {
                  reportSoftNavs: this.useSoftNavs
                },
                dk = hk && this.attributionMetrics.indexOf("INP") > -1 ? qh(qh({}, Jk), {}, {
                  includeProcessedEventEntries: !1
                }) : Jk;
              this.allowedMetrics.indexOf("LCP") > -1 && kk(this._addToBuffer.bind(this), Jk), this.allowedMetrics.indexOf("CLS") > -1 && mk(this._addToBuffer.bind(this), Jk), this.allowedMetrics.indexOf("FCP") > -1 && Gk(this._addToBuffer.bind(this), Jk), this.allowedMetrics.indexOf("INP") > -1 && Qk(this._addToBuffer.bind(this), dk), this._initialized = !0
            }, this._enabledServerSide = !!(null === (mk = this._instance.persistence) || void 0 === mk ? void 0 : mk.props[bk]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var kk, mk;
            const Gk = RG(this._perfConfig) ? null === (kk = this._perfConfig) || void 0 === kk ? void 0 : kk.web_vitals_allowed_metrics : void 0;
            return vG(Gk) ? (null === (mk = this._instance.persistence) || void 0 === mk ? void 0 : mk.props.$web_vitals_allowed_metrics) || dM : Gk
          }
          get flushToCaptureTimeoutMs() {
            return (RG(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const kk = RG(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return DG(kk) ? kk ? dM : [] : CG(kk) ? kk : ZM
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const kk = RG(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != kk && kk
          }
          get _maxAllowedValue() {
            const kk = RG(this._perfConfig) && SG(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : JM;
            return kk > 0 && 6e4 >= kk ? JM : kk
          }
          get isEnabled() {
            const kk = null == GG ? void 0 : GG.protocol;
            if ("http:" !== kk && "https:" !== kk) return HM.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const mk = RG(this._perfConfig) ? this._perfConfig.web_vitals : DG(this._perfConfig) ? this._perfConfig : void 0;
            return DG(mk) ? mk : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (HM.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const mk = kk.config;
            if (!("capturePerformance" in mk)) return;
            const Gk = RG(mk.capturePerformance) && !!mk.capturePerformance.web_vitals,
              Qk = RG(mk.capturePerformance) ? mk.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [bk]: Gk
            }), this._instance.persistence.register({
              [Wk]: Qk
            })), this._enabledServerSide = Gk, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(kk) {
            var mk;
            const Gk = dG.__PosthogExtensions__,
              Qk = this._callbackFlavor,
              hk = null == Gk ? void 0 : Gk.postHogWebVitalsCallbacksByFlavor;
            (null == hk ? void 0 : hk[Qk]) || "web-vitals" === Qk && LG(hk) && (null == Gk ? void 0 : Gk.postHogWebVitalsCallbacks) ? kk() : null == Gk || null === (mk = Gk.loadExternalDependency) || void 0 === mk || mk.call(Gk, this._instance, Qk, (mk => {
              mk ? HM.error("failed to load script", mk) : kk()
            }))
          }
          _maskedURL(kk) {
            const mk = kk || (null == rm ? void 0 : rm.location.href);
            if (!mk) return void HM.error("Could not determine current URL");
            const Gk = this._instance.config.disable_capture_url_hashes ? Mh(mk) : mk,
              Qk = this._instance.config.custom_personal_data_properties,
              hk = this._instance.config.mask_personal_data_properties ? [...NJ, ...Qk || []] : [];
            return tJ(Gk, hk, VJ)
          }
        }
      },
      Yn = {
        exceptionObserver: class {
          constructor(kk) {
            var mk;
            this._startCapturing = () => {
              var kk;
              if (!rm || !this.isEnabled || !(null === (kk = dG.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.errorWrappingFunctions)) return;
              const mk = dG.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Gk = dG.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Qk = dG.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = mk(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Gk(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Qk(this.captureException.bind(this)))
              } catch (kk) {
                GM.error("failed to start", kk), this._stopCapturing()
              }
            }, this._instance = kk, this._remoteEnabled = !!(null === (mk = this._instance.persistence) || void 0 === mk ? void 0 : mk.props[Yk]), this._rateLimiter = new fG(qh(qh({}, function() {
              let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var mk, Gk, Qk, hk;
              return {
                refillRate: null !== (mk = null !== (Gk = kk.exceptionRateLimiterRefillRate) && void 0 !== Gk ? Gk : kk.__exceptionRateLimiterRefillRate) && void 0 !== mk ? mk : 1,
                bucketSize: null !== (Qk = null !== (hk = kk.exceptionRateLimiterBucketSize) && void 0 !== hk ? hk : kk.__exceptionRateLimiterBucketSize) && void 0 !== Qk ? Qk : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: GM
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const kk = this._instance.config.capture_exceptions;
            let mk = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return RG(kk) ? mk = qh(qh({}, mk), kk) : (LG(kk) ? this._remoteEnabled : kk) && (mk = qh(qh({}, mk), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), mk
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (GM.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(kk) {
            var mk, Gk, Qk;
            (null === (mk = dG.__PosthogExtensions__) || void 0 === mk ? void 0 : mk.errorWrappingFunctions) ? kk(): null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Qk = Gk.loadExternalDependency) || void 0 === Qk || Qk.call(Gk, this._instance, "exception-autocapture", (mk => {
              if (mk) return GM.error("failed to load script", mk);
              kk()
            }))
          }
          _stopCapturing() {
            var kk, mk, Gk;
            null === (kk = this._unwrapOnError) || void 0 === kk || kk.call(this), this._unwrapOnError = void 0, null === (mk = this._unwrapUnhandledRejection) || void 0 === mk || mk.call(this), this._unwrapUnhandledRejection = void 0, null === (Gk = this._unwrapConsoleError) || void 0 === Gk || Gk.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const mk = kk.config;
            "autocaptureExceptions" in mk && (this._remoteEnabled = !!mk.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Yk]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(kk) {
            try {
              var mk, Gk, Qk;
              const hk = null !== (mk = null == kk || null === (Gk = kk.$exception_list) || void 0 === Gk || null === (Gk = Gk[0]) || void 0 === Gk ? void 0 : Gk.type) && void 0 !== mk ? mk : "Exception";
              if (this._rateLimiter.consumeRateLimit(hk)) return void GM.info("Skipping exception capture because of client rate limiting.", {
                exception: hk
              });
              null === (Qk = this._instance.exceptions) || void 0 === Qk || Qk.sendExceptionEvent(kk)
            } catch (kk) {}
          }
        },
        exceptions: class {
          constructor(kk) {
            var mk, Gk;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Ih([new Fh, new xc, new rh, new fh, new hc, new Qc, new kc, new cc], function(kk) {
              for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
              return function(mk) {
                let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const hk = [],
                  ck = mk.split("\n"),
                  xk = Math.min(ck.length, Qk + 1e3),
                  Hk = [];
                for (let Zk = Qk; xk > Zk; Zk++) {
                  const mk = ck[Zk];
                  if (mk.length > 1024) continue;
                  const Qk = th.test(mk) ? mk.replace(th, "$1") : mk;
                  if (!Qk.match(/\S*Error: /)) {
                    for (const mk of Gk) {
                      const Gk = mk(Qk, kk);
                      if (Gk) {
                        hk.push(Gk);
                        const kk = Nh(hk);
                        if (kk) {
                          for (let mk = Hk.length - 1; mk >= 0; mk--) {
                            const Gk = Hk[mk];
                            if (kk.start >= Gk.start + Gk.length) break;
                            Hk.pop()
                          }
                          Hk.push(kk)
                        }
                        break
                      }
                    }
                    if (Ah(hk, Hk) >= 50) break
                  }
                }
                const Jk = [...Hk].sort(((kk, mk) => mk.start - kk.start)),
                  dk = Jk[Jk.length - 1];
                if (dk) {
                  const kk = Vh(hk, dk);
                  hk.splice(dk.start - kk, kk);
                  for (const mk of Jk) mk.start -= kk
                }
                for (const kk of Jk) Wh(hk, kk);
                return Hk.some((kk => 0 === kk.start && hk.length === kk.length)) && function(kk) {
                    const mk = kk.map((kk => `${kk.function}|${kk.filename}|${kk.lineno}|${kk.colno}|${kk.module}`));
                    let Gk = 0;
                    for (let Qk = 1; mk.length > Qk; Qk++) yh(mk, Qk, Gk) && (Gk = Qk);
                    kk.push(...kk.splice(0, Gk))
                  }(hk),
                  function(kk) {
                    if (!kk.length) return [];
                    const mk = Array.from(kk);
                    return mk.reverse(), mk.slice(0, 50).map((kk => {
                      return qh(qh({}, kk), {}, {
                        filename: kk.filename || (Gk = mk, Gk[Gk.length - 1] || {}).filename,
                        function: kk.function || "?"
                      });
                      var Gk
                    }))
                  }(hk)
              }
            }("web:javascript", Yh, bh)), this._instance = kk, this._suppressionRules = null !== (mk = null === (Gk = this._instance.persistence) || void 0 === Gk ? void 0 : Gk.get_property("$error_tracking_suppression_rules")) && void 0 !== mk ? mk : [], this._exceptionStepsConfig = jc(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Mc(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = jc(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(kk) {
            var mk, Gk, Qk;
            if (!kk.ok) return;
            const hk = kk.config;
            if (!("errorTracking" in hk)) return;
            const ck = null !== (mk = null === (Gk = hk.errorTracking) || void 0 === Gk ? void 0 : Gk.suppressionRules) && void 0 !== mk ? mk : [],
              xk = null === (Qk = hk.errorTracking) || void 0 === Qk ? void 0 : Qk.captureExtensionExceptions;
            this._suppressionRules = ck, this._instance.persistence && this._instance.persistence.register({
              [Ok]: this._suppressionRules,
              [Kk]: xk
            })
          }
          get _captureExtensionExceptions() {
            var kk;
            const mk = !!this._instance.get_property(Kk),
              Gk = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (kk = null != Gk ? Gk : mk) && void 0 !== kk && kk
          }
          buildProperties(kk, mk) {
            return this._errorPropertiesBuilder.buildFromUnknown(kk, {
              syntheticException: null == mk ? void 0 : mk.syntheticException,
              mechanism: {
                handled: null == mk ? void 0 : mk.handled
              }
            })
          }
          addExceptionStep(kk, mk) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!iG(kk) || 0 === kk.trim().length) return void FM.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Gk,
                droppedKeys: Qk
              } = function(kk) {
                if (!kk) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const mk = [];
                return {
                  sanitizedProperties: Object.keys(kk).reduce(((Gk, Qk) => dc.has(Qk) ? (mk.push(Qk), Gk) : (Gk[Qk] = kk[Qk], Gk)), {}),
                  droppedKeys: mk
                }
              }(this._coerceExceptionStepProperties(mk));
              Qk.length > 0 && FM.warn("Ignoring reserved exception step fields", {
                droppedKeys: Qk
              }), this._exceptionStepsBuffer.add(qh({
                [Hc]: kk,
                [Jc]: (new Date).toISOString()
              }, Gk))
            } catch (kk) {
              FM.error("Failed to add exception step. Ignoring breadcrumb.", kk)
            }
          }
          sendExceptionEvent(kk) {
            try {
              const mk = kk.$exception_list;
              if (this._isExceptionList(mk)) {
                if (this._matchesSuppressionRule(mk)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void FM.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(mk)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void FM.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(mk)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void FM.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(mk)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void FM.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Gk = this._exceptionStepsConfig.enabled && vG(kk.$exception_steps) ? this._addBufferedExceptionSteps(kk) : kk,
                Qk = function() {
                  if ("u" > typeof process) {
                    var kk;
                    const mk = null === (kk = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === kk ? void 0 : kk.trim();
                    if (mk) return mk
                  }
                  const mk = globalThis._posthogReleaseId;
                  return "string" == typeof mk && mk.length > 0 ? mk : void 0
                }();
              Qk && (Gk.$release_id = Qk);
              try {
                const kk = this._instance.capture("$exception", Gk, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return kk && this._exceptionStepsBuffer.clear(), kk
              } catch (kk) {
                return yM(kk) || FM.error("Failed to capture exception event. Dropping this exception.", kk), void this._exceptionStepsBuffer.clear()
              }
            } catch (kk) {
              return void(yM(kk) || FM.error("Failed to process exception event. Ignoring this exception.", kk))
            }
          }
          _addBufferedExceptionSteps(kk) {
            try {
              const mk = this._exceptionStepsBuffer.getAttachable();
              return 0 === mk.length ? kk : qh(qh({}, kk), {}, {
                $exception_steps: mk
              })
            } catch (hk) {
              return FM.error("Failed to read buffered exception steps. Capturing exception without steps.", hk), kk
            }
          }
          _addDroppedExceptionStep(kk) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Hc]: kk,
              [Jc]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(kk) {
            return RG(kk) ? qh({}, kk) : {}
          }
          _getExceptionStepsConfig() {
            var kk, mk;
            return null !== (kk = null === (mk = this._instance.config.error_tracking) || void 0 === mk ? void 0 : mk.exception_steps) && void 0 !== kk ? kk : {}
          }
          _matchesSuppressionRule(kk) {
            if (0 === kk.length) return !1;
            try {
              const mk = kk.reduce(((kk, mk) => {
                let {
                  type: Gk,
                  value: Qk
                } = mk;
                return iG(Gk) && Gk.length > 0 && kk.$exception_types.push(Gk), iG(Qk) && Qk.length > 0 && kk.$exception_values.push(Qk), kk
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((kk => {
                const Gk = kk.values.map((kk => {
                  const Gk = cj[kk.operator],
                    Qk = mk[kk.key];
                  if (!Gk || !Qk) return !1;
                  const hk = CG(kk.value) ? kk.value : [kk.value];
                  return hk.length > 0 && Gk(hk, Qk)
                }));
                return "OR" === kk.type ? Gk.some(Boolean) : Gk.every(Boolean)
              }))
            } catch (kk) {
              return FM.warn("Failed to evaluate suppression rules. Capturing the exception.", kk), !1
            }
          }
          _isExtensionException(kk) {
            const mk = kk.flatMap((kk => {
                var mk, Gk;
                return null !== (mk = null === (Gk = kk.stacktrace) || void 0 === Gk ? void 0 : Gk.frames) && void 0 !== mk ? mk : []
              })),
              Gk = mk.filter((kk => {
                let {
                  filename: mk
                } = kk;
                return !!mk && sM.some((kk => mk.startsWith(kk)))
              }));
            return 0 !== Gk.length && (!Gk.every((kk => {
              let {
                filename: mk
              } = kk;
              return !!mk && mk.startsWith(fM)
            })) || kk.some((kk => {
              let {
                type: mk,
                value: Gk
              } = kk;
              return "NoResponse" === mk || iG(Gk) && rM.some((kk => {
                let {
                  value: mk,
                  exact: Qk
                } = kk;
                return Qk ? Gk === mk : Gk.includes(mk)
              }))
            })) && !mk.some((kk => {
              let {
                in_app: mk,
                filename: Gk
              } = kk;
              return mk && !(null == Gk ? void 0 : Gk.startsWith(fM))
            })))
          }
          _isInjectedBrowserScriptException(kk) {
            return kk.some((kk => {
              let {
                value: mk
              } = kk;
              return iG(mk) && kn.some((kk => mk.includes(kk)))
            }))
          }
          _isPostHogException(kk) {
            if (kk.length > 0) {
              var mk, Gk, Qk, hk;
              const ck = null !== (mk = null === (Gk = kk[0].stacktrace) || void 0 === Gk ? void 0 : Gk.frames) && void 0 !== mk ? mk : [],
                xk = ck[ck.length - 1];
              return null !== (Qk = null == xk || null === (hk = xk.filename) || void 0 === hk ? void 0 : hk.includes("posthog.com/static")) && void 0 !== Qk && Qk
            }
            return !1
          }
          _isExceptionList(kk) {
            return !vG(kk) && CG(kk)
          }
        }
      },
      On = qh({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(kk) {
            this._productTourManager = null, this._cachedTours = null, this._instance = kk
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const mk = kk.config;
            if ("productTours" in mk) {
              var Gk, Qk;
              if (this._persistence && this._persistence.register({
                  [Bk]: !!mk.productTours
                }), !pM(this._instance)) return !this._productTourManager && vG(null === (Gk = this._persistence) || void 0 === Gk ? void 0 : Gk.props.ph_product_tours) || lM.info("product tours disabled; stopping and clearing cached tours"), null === (Qk = this._productTourManager) || void 0 === Qk || Qk.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && pM(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(kk) {
            var mk, Gk, Qk;
            (null === (mk = dG.__PosthogExtensions__) || void 0 === mk ? void 0 : mk.generateProductTours) ? kk(): null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Qk = Gk.loadExternalDependency) || void 0 === Qk || Qk.call(Gk, this._instance, "product-tours", (mk => {
              mk ? lM.error("Could not load product tours script", mk) : kk()
            }))
          }
          _startProductTours() {
            var kk;
            !this._productTourManager && (null === (kk = dG.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.generateProductTours) && (this._productTourManager = dG.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (CG(this._cachedTours) && !mk) return void kk(this._cachedTours, {
              isLoaded: !0
            });
            const Gk = this._persistence;
            if (Gk) {
              const Qk = Gk.props[Mm];
              if (CG(Qk) && !mk) return this._cachedTours = Qk, void kk(Qk, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: mk => {
                if (!pM(this._instance)) return void kk([], {
                  isLoaded: !0
                });
                const Qk = mk.statusCode;
                if (200 !== Qk || !mk.json) {
                  const Gk = `Product Tours API could not be loaded, status: ${Qk}`;
                  return 0 === Qk ? mk.error || lM.warn(Gk) : lM.error(Gk), void kk([], {
                    isLoaded: !1,
                    error: Gk
                  })
                }
                const hk = CG(mk.json.product_tours) ? mk.json.product_tours : [];
                this._cachedTours = hk, Gk && Gk.register({
                  [Mm]: hk
                }), kk(hk, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(kk) {
            vG(this._productTourManager) ? kk([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(kk)
          }
          showProductTour(kk) {
            var mk;
            null === (mk = this._productTourManager) || void 0 === mk || mk.showTourById(kk)
          }
          previewTour(kk) {
            this._productTourManager ? this._productTourManager.previewTour(kk) : this._loadScript((() => {
              var mk;
              this._startProductTours(), null === (mk = this._productTourManager) || void 0 === mk || mk.previewTour(kk)
            }))
          }
          dismissProductTour() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.nextStep()
          }
          previousStep() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.previousStep()
          }
          clearCache() {
            var kk;
            this._cachedTours = null, null === (kk = this._persistence) || void 0 === kk || kk.unregister("ph_product_tours")
          }
          resetTour(kk) {
            var mk;
            null === (mk = this._productTourManager) || void 0 === mk || mk.resetTour(kk)
          }
          resetAllTours() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.resetAllTours()
          }
          cancelPendingTour(kk) {
            var mk;
            null === (mk = this._productTourManager) || void 0 === mk || mk.cancelPendingTour(kk)
          }
        }
      }, an),
      Kn = {
        siteApps: class {
          constructor(kk) {
            this._instance = kk, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(kk, mk) {
            if (!mk) return;
            const Gk = this.globalsForEvent(mk);
            this._bufferedInvocations.push(Gk), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var kk;
            return null === (kk = dG._POSTHOG_REMOTE_CONFIG) || void 0 === kk || null === (kk = kk[this._instance.config.token]) || void 0 === kk ? void 0 : kk.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const kk = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                kk(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(kk) {
            var mk, Gk, Qk, hk, ck, xk, Hk;
            if (!kk) throw new Error("Event payload is required");
            const Jk = {},
              dk = this._instance.get_property("$groups") || [],
              Zk = this._instance.get_property("$stored_group_properties") || {};
            for (const [nk, ek] of Object.entries(Zk)) Jk[nk] = {
              id: dk[nk],
              type: nk,
              properties: ek
            };
            const {
              $set_once: jk,
              $set: Mk
            } = kk;
            return {
              event: qh(qh({}, Ic(kk, qM)), {}, {
                properties: qh(qh(qh({}, kk.properties), Mk ? {
                  $set: qh(qh({}, null !== (mk = null === (Gk = kk.properties) || void 0 === Gk ? void 0 : Gk.$set) && void 0 !== mk ? mk : {}), Mk)
                } : {}), jk ? {
                  $set_once: qh(qh({}, null !== (Qk = null === (hk = kk.properties) || void 0 === hk ? void 0 : hk.$set_once) && void 0 !== Qk ? Qk : {}), jk)
                } : {}),
                elements_chain: null !== (ck = null === (xk = kk.properties) || void 0 === xk ? void 0 : xk.$elements_chain) && void 0 !== ck ? ck : "",
                distinct_id: null === (Hk = kk.properties) || void 0 === Hk ? void 0 : Hk.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Jk
            }
          }
          _prepareElementForSiteApp(kk) {
            var mk;
            const Gk = null === (mk = kk.tagName) || void 0 === mk ? void 0 : mk.toLowerCase();
            return "style" === Gk && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(kk) || (CM.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Gk && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(kk) || (CM.error("prepare_external_dependency_script returned null"), null) : kk
          }
          _patchSiteAppElementInsertionMethods() {
            var kk, mk, Gk, Qk, hk, ck, xk, Hk;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Jk = null == mG ? void 0 : mG.defaultView,
              dk = null == Jk || null === (kk = Jk.Node) || void 0 === kk ? void 0 : kk.prototype;
            if (!Jk || !dk) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Zk = [],
              jk = this,
              Mk = new WeakSet,
              nk = (kk, mk, Gk) => {
                if (!(null == kk ? void 0 : kk[mk])) return;
                const Qk = kk[mk];
                kk[mk] = Gk(Qk), Zk.push((() => {
                  kk[mk] = Qk
                }))
              },
              ek = kk => {
                if (Mk.has(kk)) return kk;
                const mk = jk._prepareElementForSiteApp(kk);
                return mk && Mk.add(mk), mk
              },
              Xk = kk => kk.map((kk => "string" == typeof kk ? kk : ek(kk))).filter((kk => !TG(kk)));
            return nk(dk, "appendChild", (kk => function(mk) {
              const Gk = ek(mk);
              return Gk ? kk.call(this, Gk) : mk
            })), nk(dk, "insertBefore", (kk => function(mk, Gk) {
              const Qk = ek(mk);
              return Qk ? kk.call(this, Qk, Gk) : mk
            })), nk(dk, "replaceChild", (kk => function(mk, Gk) {
              const Qk = ek(mk);
              return Qk ? kk.call(this, Qk, Gk) : Gk
            })), [null === (mk = Jk.Element) || void 0 === mk ? void 0 : mk.prototype, null === (Gk = Jk.Document) || void 0 === Gk ? void 0 : Gk.prototype, null === (Qk = Jk.DocumentFragment) || void 0 === Qk ? void 0 : Qk.prototype].forEach((kk => {
              nk(kk, "append", (kk => function() {
                for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
                return kk.apply(this, Xk(Gk))
              })), nk(kk, "prepend", (kk => function() {
                for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
                return kk.apply(this, Xk(Gk))
              }))
            })), [null === (hk = Jk.Element) || void 0 === hk ? void 0 : hk.prototype, null === (ck = Jk.CharacterData) || void 0 === ck ? void 0 : ck.prototype, null === (xk = Jk.DocumentType) || void 0 === xk ? void 0 : xk.prototype].forEach((kk => {
              nk(kk, "before", (kk => function() {
                for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
                return kk.apply(this, Xk(Gk))
              })), nk(kk, "after", (kk => function() {
                for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
                return kk.apply(this, Xk(Gk))
              })), nk(kk, "replaceWith", (kk => function() {
                for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
                const hk = Xk(Gk);
                return Gk.length && !hk.length ? void 0 : kk.apply(this, hk)
              }))
            })), nk(null === (Hk = Jk.Element) || void 0 === Hk ? void 0 : Hk.prototype, "insertAdjacentElement", (kk => function(mk, Gk) {
              const Qk = ek(Gk);
              return Qk ? kk.call(this, mk, Qk) : null
            })), this._restoreSiteAppElementPatches = () => {
              Zk.forEach((kk => kk())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let kk = !1;
            return () => {
              var mk;
              kk || (kk = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (mk = this._restoreSiteAppElementPatches) || void 0 === mk || mk.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(kk) {
            let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Gk = this._patchSiteAppElementInsertionMethods();
            try {
              const Qk = kk(Gk);
              return mk && Gk(), Qk
            } catch (kk) {
              throw Gk(), kk
            }
          }
          setupSiteApp(kk) {
            const mk = this.apps[kk.id],
              Gk = () => {
                var Gk;
                !mk.errored && this._bufferedInvocations.length && (CM.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${kk.id}`), this._bufferedInvocations.forEach((kk => this._runWithPreparedSiteAppElements((() => {
                  var Gk;
                  return null === (Gk = mk.processEvent) || void 0 === Gk ? void 0 : Gk.call(mk, kk)
                })))), mk.processedBuffer = !0), Object.values(this.apps).every((kk => kk.processedBuffer || kk.errored)) && (null === (Gk = this._stopBuffering) || void 0 === Gk || Gk.call(this))
              };
            let Qk = !1;
            const hk = hk => {
              mk.errored = !hk, mk.loaded = !0, CM.info(`Site app with id ${kk.id} ${hk?"loaded":"errored"}`), Qk && Gk()
            };
            try {
              const {
                processEvent: Gk
              } = this._runWithPreparedSiteAppElements((mk => kk.init({
                posthog: this._instance,
                callback(kk) {
                  mk(), hk(kk)
                }
              })), !1);
              Gk && (mk.processEvent = Gk), Qk = !0
            } catch (mk) {
              CM.error(oM + kk.id, mk), hk(!1)
            }
            if (Qk && mk.loaded) try {
              Gk()
            } catch (Gk) {
              CM.error(`Error while processing buffered events PostHog app with config id ${kk.id}`, Gk), mk.errored = !0
            }
          }
          _setupSiteApps() {
            const kk = this.siteAppLoaders || [];
            for (const mk of kk) this.apps[mk.id] = {
              id: mk.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const mk of kk) this.setupSiteApp(mk)
          }
          _onCapturedEvent(kk) {
            if (0 === Object.keys(this.apps).length) return;
            const mk = this.globalsForEvent(kk);
            for (const Gk of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var kk;
                return null === (kk = Gk.processEvent) || void 0 === kk ? void 0 : kk.call(Gk, mk)
              }))
            } catch (mk) {
              CM.error(`Error while processing event ${kk.event} for site app ${Gk.id}`, mk)
            }
          }
          onRemoteConfig(kk) {
            var mk, Gk, Qk;
            if (null === (mk = this.siteAppLoaders) || void 0 === mk ? void 0 : mk.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (kk => this._onCapturedEvent(kk)))) : void CM.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Gk = this._stopBuffering) || void 0 === Gk || Gk.call(this), !kk.ok) return;
            const hk = kk.config;
            if (null === (Qk = hk.siteApps) || void 0 === Qk ? void 0 : Qk.length)
              if (this.isEnabled)
                for (const {
                    id: Hk,
                    url: Jk
                  }
                  of hk.siteApps) {
                  var ck, xk;
                  dG[`__$$ph_site_app_${Hk}`] = this._instance, null === (ck = dG.__PosthogExtensions__) || void 0 === ck || null === (xk = ck.loadSiteApp) || void 0 === xk || xk.call(ck, this._instance, Jk, (kk => {
                    if (kk) return CM.error(oM + Hk, kk)
                  }))
                } else CM.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      bn = {
        tracingHeaders: class {
          constructor(kk) {
            this._instance = kk, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const kk = this._syncHostnamesForPatch();
              var mk, Gk;
              kk ? (LG(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (mk = dG.__PosthogExtensions__) || void 0 === mk || null === (mk = mk.tracingHeadersPatchFns) || void 0 === mk ? void 0 : mk._patchXHR(kk, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), LG(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Gk = Gk.tracingHeadersPatchFns) || void 0 === Gk ? void 0 : Gk._patchFetch(kk, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(kk) {
            var mk, Gk, Qk;
            (null === (mk = dG.__PosthogExtensions__) || void 0 === mk ? void 0 : mk.tracingHeadersPatchFns) ? kk(): null === (Gk = dG.__PosthogExtensions__) || void 0 === Gk || null === (Qk = Gk.loadExternalDependency) || void 0 === Qk || Qk.call(Gk, this._instance, "tracing-headers", (mk => {
              if (mk) return xM.error("failed to load script", mk);
              kk()
            }))
          }
          _getConfiguredHostnames() {
            var kk, mk;
            return null !== (kk = null !== (mk = this._instance.config.tracing_headers) && void 0 !== mk ? mk : this._instance.config.addTracingHeaders) && void 0 !== kk ? kk : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const kk = this._getConfiguredHostnames();
            return CG(kk) ? (CG(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...kk) : this._hostnamesForPatch = [...kk], kk.length > 0 ? this._hostnamesForPatch : void 0) : (CG(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = kk || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var kk, mk;
            null === (kk = this._restoreXHRPatch) || void 0 === kk || kk.call(this), null === (mk = this._restoreFetchPatch) || void 0 === mk || mk.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      tn = qh({
        surveys: class extends iM {
          constructor(kk) {
            var mk;
            super(new DM(kk), (mk = kk, {
              get projectToken() {
                return mk.config.token
              },
              kv: new uM(mk)
            })), this._instance = kk
          }
          _sendSurveysRequest(kk, mk) {
            const Gk = mk.query ? iZ(kk, mk.query) : kk;
            return new Promise((kk => {
              var Qk;
              this._instance._send_request({
                method: mk.method,
                url: this._instance.requestRouter.endpointFor(null !== (Qk = mk.target) && void 0 !== Qk ? Qk : "api", Gk),
                data: mk.body,
                headers: mk.headers,
                timeout: mk.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: mk.transport,
                compression: mk.compression,
                timestampMode: mk.sentAt,
                callback: kk
              })
            }))
          }
        }
      }, an),
      Bn = {
        toolbar: class {
          constructor(kk) {
            this.instance = kk
          }
          _setToolbarState(kk) {
            dG.ph_toolbar_state = kk
          }
          _getToolbarState() {
            var kk;
            return null !== (kk = dG.ph_toolbar_state) && void 0 !== kk ? kk : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Qk, hk;
            if (fx(this.instance.config)) return !1;
            if (!rm || !mG) return !1;
            kk = null !== (Qk = kk) && void 0 !== Qk ? Qk : rm.location, Gk = null !== (hk = Gk) && void 0 !== hk ? hk : rm.history;
            try {
              if (!mk) {
                try {
                  rm.localStorage.setItem("test", "test"), rm.localStorage.removeItem("test")
                } catch (kk) {
                  return !1
                }
                mk = null == rm ? void 0 : rm.localStorage
              }
              const Qk = aM || BJ(kk.hash, "__posthog") || BJ(kk.hash, "state");
              let hk;
              const ck = Qk ? nh((() => JSON.parse(atob(decodeURIComponent(Qk))))) || nh((() => JSON.parse(decodeURIComponent(Qk)))) : null;
              return ck && "ph_authorize" === ck.action ? (hk = ck, hk.source = "url", hk && Object.keys(hk).length > 0 && (ck.desiredHash ? kk.hash = ck.desiredHash : Gk ? Gk.replaceState(Gk.state, "", kk.pathname + kk.search) : kk.hash = "")) : (hk = JSON.parse(mk.getItem(wM) || "{}"), hk.source = "localstorage", delete hk.userIntent), !(!hk.token || this.instance.config.token !== hk.token || (this.loadToolbar(hk), 0))
            } catch (kk) {
              return !1
            }
          }
          _callLoadToolbar(kk) {
            const mk = dG.ph_load_toolbar || dG.ph_load_editor;
            !vG(mk) && oG(mk) ? mk(kk, this.instance) : EM.warn("No toolbar load function found")
          }
          loadToolbar(kk) {
            const mk = !!(null == mG ? void 0 : mG.getElementById("__POSTHOG_TOOLBAR__"));
            if (!rm || mk) return !1;
            const Gk = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Qk = qh(qh({
                token: this.instance.config.token
              }, kk), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Gk ? {
                instrument: !1
              } : {});
            if (rm.localStorage.setItem(wM, JSON.stringify(qh(qh({}, Qk), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Qk);
            else if (0 === this._getToolbarState()) {
              var hk, ck;
              this._setToolbarState(1), null === (hk = dG.__PosthogExtensions__) || void 0 === hk || null === (ck = hk.loadExternalDependency) || void 0 === ck || ck.call(hk, this.instance, "toolbar", (kk => {
                if (kk) return EM.error("[Toolbar] Failed to load", kk), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Qk)
              })), Fx(rm, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Qk)
              }))
            }
            return !0
          }
          _loadEditor(kk) {
            return this.loadToolbar(kk)
          }
          maybeLoadEditor() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(kk, mk, Gk)
          }
        }
      },
      Nn = qh({
        experiments: class kk {
          get _config() {
            return this._instance.config
          }
          constructor(mk) {
            var Gk = this;
            this._instance = mk, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Gk.getWebExperiments((mk => {
                kk._logInfo("retrieved web experiments from the server"), Gk._flagToExperiments = new Map, mk.forEach((mk => {
                  if (mk.feature_flag_key) {
                    var Qk;
                    Gk._flagToExperiments && (kk._logInfo("setting flag key ", mk.feature_flag_key, " to web experiment ", mk), null === (Qk = Gk._flagToExperiments) || void 0 === Qk || Qk.set(mk.feature_flag_key, mk));
                    const hk = Gk._instance.getFeatureFlag(mk.feature_flag_key);
                    iG(hk) && mk.variants[hk] && Gk._applyTransforms(mk.name, hk, mk.variants[hk].transforms)
                  } else if (mk.variants)
                    for (const hk in mk.variants) {
                      const Qk = mk.variants[hk];
                      kk._matchesTestVariant(Qk, Gk._instance) && Gk._applyTransforms(mk.name, hk, Qk.transforms)
                    }
                }))
              }), mk)
            }, this._instance.onFeatureFlags((kk => {
              this.onFeatureFlags(kk)
            }))
          }
          initialize() {}
          onFeatureFlags(mk) {
            if (this._is_bot()) kk._logInfo(mn);
            else if (!this._config.disable_web_experiments) {
              if (vG(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              kk._logInfo("applying feature flags", mk), mk.forEach((kk => {
                var mk;
                if (this._flagToExperiments && (null === (mk = this._flagToExperiments) || void 0 === mk ? void 0 : mk.has(kk))) {
                  var Gk;
                  const mk = this._instance.getFeatureFlag(kk),
                    Qk = null === (Gk = this._flagToExperiments) || void 0 === Gk ? void 0 : Gk.get(kk);
                  mk && (null == Qk ? void 0 : Qk.variants[mk]) && this._applyTransforms(Qk.name, mk, Qk.variants[mk].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const mk = kk.getWindowLocation();
            if (null == mk ? void 0 : mk.search) {
              const Gk = bJ(null == mk ? void 0 : mk.search, "__experiment_id"),
                Qk = bJ(null == mk ? void 0 : mk.search, "__experiment_variant");
              Gk && Qk && (kk._logInfo(`previewing web experiments ${Gk} && ${Qk}`), this.getWebExperiments((kk => {
                this._showPreviewWebExperiment(parseInt(Gk), Qk, kk)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(kk, mk, Gk) {
            if (this._config.disable_web_experiments && !Gk) return kk([]);
            const Qk = this._instance.get_property("$web_experiments");
            if (Qk && !mk) return kk(Qk);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: mk => kk(200 === mk.statusCode && mk.json && mk.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(mk, Gk, Qk) {
            const hk = Qk.filter((kk => kk.id === mk));
            hk && hk.length > 0 && (kk._logInfo(`Previewing web experiment [${hk[0].name}] with variant [${Gk}]`), this._applyTransforms(hk[0].name, Gk, hk[0].variants[Gk].transforms))
          }
          static _matchesTestVariant(mk, Gk) {
            return !vG(mk.conditions) && kk._matchUrlConditions(mk, Gk) && kk._matchUTMConditions(mk)
          }
          static _matchUrlConditions(mk, Gk) {
            var Qk;
            if (vG(mk.conditions) || vG(null === (Qk = mk.conditions) || void 0 === Qk ? void 0 : Qk.url)) return !0;
            const hk = kk.getWindowLocation();
            if (hk) {
              var ck, xk, Hk;
              const kk = IH(Gk, hk.href);
              return !(null === (ck = mk.conditions) || void 0 === ck ? void 0 : ck.url) || Gn[null !== (xk = null === (Hk = mk.conditions) || void 0 === Hk ? void 0 : Hk.urlMatchType) && void 0 !== xk ? xk : "icontains"](mk.conditions.url, kk)
            }
            return !1
          }
          static getWindowLocation() {
            return null == rm ? void 0 : rm.location
          }
          static _matchUTMConditions(kk) {
            var mk;
            if (vG(kk.conditions) || vG(null === (mk = kk.conditions) || void 0 === mk ? void 0 : mk.utm)) return !0;
            const Gk = AJ();
            if (Gk.utm_source) {
              var Qk, hk, ck, xk, Hk, Jk, dk, Zk;
              const mk = !(null === (Qk = kk.conditions) || void 0 === Qk || null === (Qk = Qk.utm) || void 0 === Qk ? void 0 : Qk.utm_campaign) || (null === (hk = kk.conditions) || void 0 === hk || null === (hk = hk.utm) || void 0 === hk ? void 0 : hk.utm_campaign) == Gk.utm_campaign,
                jk = !(null === (ck = kk.conditions) || void 0 === ck || null === (ck = ck.utm) || void 0 === ck ? void 0 : ck.utm_source) || (null === (xk = kk.conditions) || void 0 === xk || null === (xk = xk.utm) || void 0 === xk ? void 0 : xk.utm_source) == Gk.utm_source,
                Mk = !(null === (Hk = kk.conditions) || void 0 === Hk || null === (Hk = Hk.utm) || void 0 === Hk ? void 0 : Hk.utm_medium) || (null === (Jk = kk.conditions) || void 0 === Jk || null === (Jk = Jk.utm) || void 0 === Jk ? void 0 : Jk.utm_medium) == Gk.utm_medium,
                nk = !(null === (dk = kk.conditions) || void 0 === dk || null === (dk = dk.utm) || void 0 === dk ? void 0 : dk.utm_term) || (null === (Zk = kk.conditions) || void 0 === Zk || null === (Zk = Zk.utm) || void 0 === Zk ? void 0 : Zk.utm_term) == Gk.utm_term;
              return mk && Mk && nk && jk
            }
            return !1
          }
          static _logInfo(kk) {
            for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
            Ox.info(`[WebExperiments] ${kk}`, Gk)
          }
          _applyTransforms(mk, Gk, Qk) {
            this._is_bot() ? kk._logInfo(mn) : "control" !== Gk ? Qk.forEach((Qk => {
              if (Qk.selector) {
                var hk;
                kk._logInfo(`applying transform of variant ${Gk} for experiment ${mk} `, Qk);
                const ck = null === (hk = document) || void 0 === hk ? void 0 : hk.querySelectorAll(Qk.selector);
                null == ck || ck.forEach((kk => {
                  const mk = kk;
                  Qk.html && (mk.innerHTML = Qk.html), Qk.css && mk.setAttribute("style", Qk.css)
                }))
              }
            })) : kk._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return kG && this._instance ? sZ(kG, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, an),
      Wn = {
        conversations: class {
          constructor(kk) {
            this._instance = kk, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(kk) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = kk.ok, !kk.ok) return;
            const mk = kk.config.conversations;
            vG(mk) || (DG(mk) ? this._isConversationsEnabled = mk : (this._isConversationsEnabled = mk.enabled, this._remoteConfig = mk), this.loadIfEnabled())
          }
          reset() {
            var kk;
            null === (kk = this._conversationsManager) || void 0 === kk || kk.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (fx(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const kk = null == dG ? void 0 : dG.__PosthogExtensions__;
            if (kk && !LG(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const mk = kk.initConversations;
                  if (mk) return this._completeInitialization(mk), void(this._isInitializing = !1);
                  const Gk = kk.loadExternalDependency;
                  if (!Gk) return void this._handleLoadError(Bm);
                  Gk(this._instance, "conversations", (mk => {
                    mk || !kk.initConversations ? this._handleLoadError("Could not load conversations script", mk) : this._completeInitialization(kk.initConversations), this._isInitializing = !1
                  }))
                } catch (kk) {
                  this._handleLoadError("Error initializing conversations", kk), this._isInitializing = !1
                }
              } else Qn.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(kk) {
            if (this._remoteConfig) try {
              this._conversationsManager = kk(this._remoteConfig, this._instance), this._loadFailed = !1, Qn.info("Conversations loaded successfully")
            } catch (kk) {
              this._handleLoadError("Error completing conversations initialization", kk)
            } else Qn.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(kk, mk) {
            Qn.error(kk, mk), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Qn.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !TG(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : fx(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : LG(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? vG(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == dG ? void 0 : dG.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var kk, mk;
            return null !== (kk = null === (mk = this._conversationsManager) || void 0 === mk ? void 0 : mk.isVisible()) && void 0 !== kk && kk
          }
          sendMessage(kk, mk, Gk) {
            var Qk = this;
            return VG((function*() {
              return Qk._conversationsManager ? Qk._conversationsManager.sendMessage(kk, mk, Gk) : (Qn.warn(hn), null)
            }))()
          }
          getMessages(kk, mk) {
            var Gk = this;
            return VG((function*() {
              return Gk._conversationsManager ? Gk._conversationsManager.getMessages(kk, mk) : (Qn.warn(hn), null)
            }))()
          }
          markAsRead(kk) {
            var mk = this;
            return VG((function*() {
              return mk._conversationsManager ? mk._conversationsManager.markAsRead(kk) : (Qn.warn(hn), null)
            }))()
          }
          getTickets(kk) {
            var mk = this;
            return VG((function*() {
              return mk._conversationsManager ? mk._conversationsManager.getTickets(kk) : (Qn.warn(hn), null)
            }))()
          }
          requestRestoreLink(kk) {
            var mk = this;
            return VG((function*() {
              return mk._conversationsManager ? mk._conversationsManager.requestRestoreLink(kk) : (Qn.warn(hn), null)
            }))()
          }
          restoreFromToken(kk) {
            var mk = this;
            return VG((function*() {
              return mk._conversationsManager ? mk._conversationsManager.restoreFromToken(kk) : (Qn.warn(hn), null)
            }))()
          }
          restoreFromUrlToken() {
            var kk = this;
            return VG((function*() {
              return kk._conversationsManager ? kk._conversationsManager.restoreFromUrlToken() : (Qn.warn(hn), null)
            }))()
          }
          getCurrentTicketId() {
            var kk, mk;
            return null !== (kk = null === (mk = this._conversationsManager) || void 0 === mk ? void 0 : mk.getCurrentTicketId()) && void 0 !== kk ? kk : null
          }
          getWidgetSessionId() {
            var kk, mk;
            return null !== (kk = null === (mk = this._conversationsManager) || void 0 === mk ? void 0 : mk.getWidgetSessionId()) && void 0 !== kk ? kk : null
          }
          _onIdentityChanged() {
            var kk;
            null === (kk = this._conversationsManager) || void 0 === kk || kk.setIdentity()
          }
          _onIdentityCleared() {
            var kk;
            null === (kk = this._conversationsManager) || void 0 === kk || kk.clearIdentity()
          }
        }
      },
      Vn = {
        logs: class extends Mn {
          constructor(kk) {
            super({
              get() {
                var mk;
                return null == kk || null === (mk = kk.config) || void 0 === mk ? void 0 : mk.logs
              },
              captureHintKey: Nk,
              get remoteConfigWillArrive() {
                var mk, Gk;
                return !(null === (mk = kk._shouldDisableFlags) || void 0 === mk ? void 0 : mk.call(kk)) || !!(null === (Gk = dG._POSTHOG_REMOTE_CONFIG) || void 0 === Gk || null === (Gk = Gk[kk.config.token]) || void 0 === Gk ? void 0 : Gk.config)
              }
            }, (() => function(kk) {
              var mk;
              const Gk = {};
              if (Gk.distinctId = kk.get_distinct_id(), kk.sessionManager) {
                const {
                  sessionId: mk,
                  windowId: Qk,
                  sessionStartTimestamp: hk,
                  lastActivityTimestamp: ck
                } = kk.sessionManager.checkAndGetSessionAndWindowId(!0);
                Gk.sessionId = mk, Gk.windowId = Qk, vG(hk) || (Gk.sessionStartTimestamp = hk), vG(ck) || (Gk.lastActivityTimestamp = ck)
              }
              if ((null == dG || null === (mk = dG.location) || void 0 === mk ? void 0 : mk.href) && (Gk.currentUrl = kk.config.disable_capture_url_hashes ? Mh(dG.location.href) : dG.location.href), kk.featureFlags) {
                const mk = kk.featureFlags.getFlags();
                mk && mk.length > 0 && (Gk.activeFeatureFlags = mk)
              }
              return Gk
            }(kk))), this._instance = kk, this.name = oj, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const kk = Kx("[logs]"),
              mk = null == dG ? void 0 : dG.__PosthogExtensions__;
            if (!mk) return void kk.error("PostHog Extensions not found.");
            const Gk = mk.loadExternalDependency;
            if (Gk) return kk => {
              Gk(this._instance, "logs", (Gk => {
                const Qk = mk.logs;
                kk(Gk, (null == Qk ? void 0 : Qk.initializeLogs) ? {
                  initialize: kk => Qk.initializeLogs(kk),
                  replay(kk, mk) {
                    var Gk;
                    return null === (Gk = Qk.replayConsoleBuffer) || void 0 === Gk ? void 0 : Gk.call(Qk, kk, mk)
                  }
                } : void 0)
              }))
            };
            kk.error(Bm)
          }
        }
      },
      zn = {
        metrics: class {
          constructor(kk) {
            this._instance = kk, this._logger = Kx("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var kk;
            if (this._disposed) return;
            const mk = !!(null === (kk = this._instance.config.metrics) || void 0 === kk ? void 0 : kk.network);
            mk && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (kk => {
              let mk = !0;
              const Gk = () => mk ? (kk => {
                  var mk;
                  const Gk = null === (mk = kk.config.metrics) || void 0 === mk ? void 0 : mk.network;
                  return !0 === Gk ? {} : Gk || void 0
                })(kk) : void 0,
                Qk = Cn(kk, Gk),
                hk = Rn(kk, Gk);
              return () => {
                mk = !1, Qk(), hk()
              }
            })(this._instance) : !mk && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var kk;
            const mk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.config) || void 0 === kk ? void 0 : kk.metrics;
            var Gk;
            return this._core && this._resolvedFrom === mk || (null === (Gk = this._core) || void 0 === Gk || Gk.reset(), this._resolvedFrom = mk, this._core = new Ex(this._createHost(), function(kk) {
              var mk, Gk, Qk, hk, ck;
              const xk = null == kk ? void 0 : kk.resourceAttributes;
              return {
                serviceName: null !== (mk = null == xk ? void 0 : xk["service.name"]) && void 0 !== mk ? mk : null == kk ? void 0 : kk.serviceName,
                serviceVersion: null !== (Gk = null == xk ? void 0 : xk["service.version"]) && void 0 !== Gk ? Gk : null == kk ? void 0 : kk.serviceVersion,
                environment: null !== (Qk = null == xk ? void 0 : xk["deployment.environment"]) && void 0 !== Qk ? Qk : null == kk ? void 0 : kk.environment,
                resourceAttributes: xk,
                beforeSend: null == kk ? void 0 : kk.beforeSend,
                flushIntervalMs: null !== (hk = null == kk ? void 0 : kk.flushIntervalMs) && void 0 !== hk ? hk : 1e4,
                maxSeriesPerFlush: null !== (ck = null == kk ? void 0 : kk.maxSeriesPerFlush) && void 0 !== ck ? ck : 1e3
              }
            }(mk), this._logger)), this._core
          }
          count(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Gk = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(kk, mk, Gk)
          }
          gauge(kk, mk, Gk) {
            this._getCore().gauge(kk, mk, Gk)
          }
          histogram(kk, mk, Gk) {
            this._getCore().histogram(kk, mk, Gk)
          }
          flush(kk) {
            if (!this._core) return Promise.resolve();
            if (kk) {
              const mk = this._core.drainWindow();
              return mk && this._sendMetricsBatch(mk, kk), Promise.resolve()
            }
            return this._core.flush().catch((kk => this._logger.error("PostHog metrics flush failed:", kk)))
          }
          reset() {
            var kk;
            null === (kk = this._core) || void 0 === kk || kk.reset()
          }
          dispose() {
            var kk, mk;
            this._disposed = !0, null === (kk = this._stopNetworkMetrics) || void 0 === kk || kk.call(this), this._stopNetworkMetrics = void 0, null === (mk = this._core) || void 0 === mk || mk.reset()
          }
          _createHost() {
            const kk = this._instance,
              mk = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !kk.is_capturing()
              },
              _sendMetricsBatch: kk => mk._sendMetricsBatch(kk),
              getLibraryId: () => ck.LIB_NAME,
              getLibraryVersion: () => ck.LIB_VERSION
            }
          }
          _sendMetricsBatch(kk, mk) {
            return new Promise((Gk => {
              let Qk = !1;
              const hk = kk => {
                  Qk || (Qk = !0, clearTimeout(ck), Gk(kk))
                },
                ck = setTimeout((() => hk({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(qh(qh({
                method: "POST",
                url: this._metricsUrl(),
                data: kk,
                compression: "best-available",
                batchKey: "metrics"
              }, mk && {
                transport: mk
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(kk) {
                  const mk = kk.statusCode;
                  if (mk >= 200 && 300 > mk) hk({
                    kind: "ok"
                  });
                  else if (413 === mk) hk({
                    kind: "too-large"
                  });
                  else if (0 !== mk && 408 !== mk && 429 !== mk && 500 > mk) hk({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${mk}`)
                  });
                  else {
                    var Gk;
                    hk({
                      kind: "retry-later",
                      error: null !== (Gk = kk.error) && void 0 !== Gk ? Gk : new Error(`metrics request failed with status ${mk}`)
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
      An = {
        webMCP: class {
          constructor(kk) {
            this._instance = kk, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const kk = null == mG ? void 0 : mG.modelContext;
            if (!kk || !oG(kk.registerTool)) return;
            const mk = Pn.get(kk);
            if (mk) return mk.instances.add(this._instance), void(this._isPatched = !0);
            const Gk = {
                instances: new Set([this._instance])
              },
              Qk = kk.registerTool,
              hk = this;
            cM(kk, "registerTool", (kk => {
              const mk = kk;
              return function(kk) {
                let Qk = kk;
                for (var ck = arguments.length, xk = new Array(ck > 1 ? ck - 1 : 0), Hk = 1; Hk < ck; Hk++) xk[Hk - 1] = arguments[Hk];
                try {
                  Qk = hk._wrapTool(kk, Gk)
                } catch (Gk) {
                  return mk.call(this, kk, ...xk)
                }
                return mk.call(this, Qk, ...xk)
              }
            })), kk.registerTool !== Qk && (Pn.set(kk, Gk), this._isPatched = !0)
          }
          _wrapTool(kk, mk) {
            if (!kk || !oG(kk.execute)) return kk;
            const Gk = kk.execute,
              Qk = this,
              {
                tool: hk,
                injected: ck
              } = function(kk, mk) {
                const Gk = {
                    intent: !1,
                    model: !1
                  },
                  Qk = kk.inputSchema;
                if (! function(kk) {
                    return !!LG(kk) || RG(kk) && Object.keys(kk).every((kk => Ln.has(kk) || kk.startsWith("x-"))) && !0 !== kk.additionalProperties && !RG(kk.additionalProperties) && (!kk.type || "object" === kk.type) && (!kk.properties || RG(kk.properties)) && (!kk.required || CG(kk.required))
                  }(Qk)) return {
                  tool: Sn(kk),
                  injected: Gk
                };
                const hk = (null == Qk ? void 0 : Qk.properties) || {},
                  ck = kk => vn(hk, kk) || CG(null == Qk ? void 0 : Qk.required) && Qk.required.includes(kk);
                if (Gk.intent = mk.intent && !ck("context"), Gk.model = mk.model && !ck("llm_model"), !Gk.intent && !Gk.model) return {
                  tool: Sn(kk),
                  injected: Gk
                };
                const xk = qh({}, hk),
                  Hk = CG(null == Qk ? void 0 : Qk.required) ? [...Qk.required] : [];
                return Gk.intent && (xk.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Hk.includes("context") || Hk.push("context")), Gk.model && (xk.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Hk.includes("llm_model") || Hk.push("llm_model")), {
                  tool: Sn(kk, qh(qh({}, Qk), {}, {
                    type: (null == Qk ? void 0 : Qk.type) || "object",
                    properties: xk,
                    required: Hk
                  })),
                  injected: Gk
                }
              }(kk, function(kk) {
                const mk = {
                  intent: !1,
                  model: !1
                };
                for (const Gk of kk.instances) {
                  const kk = Tn(Gk.config.capture_webmcp);
                  mk.intent || (mk.intent = !0 === (null == kk ? void 0 : kk.intent)), mk.model || (mk.model = !0 === (null == kk ? void 0 : kk.model))
                }
                return mk
              }(mk));
            return Object.defineProperty(hk, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var xk = arguments.length, Hk = new Array(xk), Jk = 0; Jk < xk; Jk++) Hk[Jk] = arguments[Jk];
                const dk = new Date,
                  Zk = function(kk, mk) {
                    if (!RG(kk)) return {};
                    try {
                      const Gk = mk.intent ? un(kk.context, 2048, !0) : void 0,
                        Qk = mk.model ? un(kk.llm_model, 256) : void 0;
                      return qh(qh({}, Gk && "{}" !== Gk ? {
                        intent: Gk
                      } : {}), Qk && "unknown" !== Qk.toLowerCase() ? {
                        model: Qk
                      } : {})
                    } catch (kk) {
                      return {}
                    }
                  }(Hk[0], ck),
                  jk = function(kk, mk) {
                    const Gk = kk[0];
                    if (!RG(Gk)) return kk;
                    try {
                      const Qk = mk.intent && vn(Gk, "context"),
                        hk = mk.model && vn(Gk, "llm_model");
                      if (!Qk && !hk) return kk;
                      const ck = qh({}, Gk);
                      return Qk && delete ck.context, hk && delete ck.llm_model, [ck, ...kk.slice(1)]
                    } catch (mk) {
                      return kk
                    }
                  }(Hk, ck);
                let Mk;
                try {
                  Mk = Gk.apply(this === hk ? kk : this, jk)
                } catch (kk) {
                  throw Qk._captureToolCall(mk, hk, dk, !0, Zk), kk
                }
                return (nk = Mk) && "function" == typeof nk.then ? Promise.resolve(Mk).then((kk => (Qk._captureToolCall(mk, hk, dk, Dn(kk), Zk), kk)), (kk => {
                  throw Qk._captureToolCall(mk, hk, dk, !0, Zk), kk
                })) : (Qk._captureToolCall(mk, hk, dk, Dn(Mk), Zk), Mk);
                var nk
              }
            }), hk
          }
          _captureToolCall(kk, mk, Gk, Qk, hk) {
            const ck = Date.now() - Gk.getTime();
            for (const xk of kk.instances) {
              const Hk = Tn(xk.config.capture_webmcp);
              if (Hk) try {
                xk.capture("$mcp_tool_call", qh(qh({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: mk.name,
                  $mcp_resource_name: mk.name,
                  $mcp_tool_description: mk.description,
                  $mcp_server_name: null == GG ? void 0 : GG.hostname,
                  $mcp_duration_ms: ck,
                  $mcp_is_error: Qk
                }, Hk.intent && hk.intent ? {
                  $mcp_intent: hk.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Hk.model && hk.model ? {
                  $mcp_llm_model: hk.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Gk
                })
              } catch (kk) {
                continue
              }
            }
          }
        }
      };
    Aj.__defaultExtensionClasses = qh({}, qh(qh(qh(qh(qh(qh(qh(qh(qh(qh(qh(qh(qh(qh({}, an), wn), En), Yn), On), Kn), tn), bn), Bn), Nn), Wn), Vn), zn), An));
    const yn = function() {
      ck.SDK_DIST_CHANNEL = "npm";
      const kk = ij[tj] = new Aj;
      return function() {
        function kk() {
          kk.done || (kk.done = !0, bZ = !1, tx(ij, (function(kk) {
            kk._dom_loaded()
          })))
        }(null == mG ? void 0 : mG.addEventListener) ? "complete" === mG.readyState ? kk() : Fx(mG, "DOMContentLoaded", kk, {
          capture: !1
        }): rm && Ox.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), kk
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);