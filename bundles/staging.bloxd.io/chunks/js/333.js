export const id = 333;
export const ids = [333];
export const modules = {
  42941: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => fD,
      e: () => vU
    });
    const kt = "0.9.4",
      St = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: kt
      };
    var Nt = St;
    const gt = "$early_access_features",
      Lt = "$active_feature_flags",
      Yt = "$feature_flag_details",
      Dt = "$feature_flag_errors",
      dt = "$feature_flag_evaluated_at",
      xt = "$feature_flag_request_id",
      nt = "$minimal_flag_called_events",
      Ut = "$enabled_feature_flags",
      Mt = "$stored_group_properties",
      it = "$stored_person_properties",
      Wt = "$flag_call_reported",
      ft = "$flag_call_reported_session_id",
      Kt = "$feature_flag_payloads",
      Zt = "$override_feature_flags",
      Xt = "$override_feature_flag_payloads",
      Qt = "visibilitychange",
      wt = "$people_distinct_id",
      ht = "distinct_id",
      Ot = "$device_id",
      jt = "$device_model",
      Pt = "__alias",
      ct = "__cmpns",
      bt = "$fbc",
      mt = "$fbc_persistence",
      yt = "$fbp",
      Ft = "$fbp_persistence",
      pt = "__timers",
      st = "$autocapture_disabled_server_side",
      Ct = "$heatmaps_enabled_server_side",
      Vt = "$exception_capture_enabled_server_side",
      Tt = "$error_tracking_suppression_rules",
      ut = "$error_tracking_capture_extension_exceptions",
      Jt = "$web_vitals_enabled_server_side",
      At = "$dead_clicks_enabled_server_side",
      qt = "$product_tours_enabled_server_side",
      zt = "$logs_capture_enabled_server_side",
      lt = "$web_vitals_allowed_metrics",
      ot = "$session_recording_remote_config",
      et = "$session_recording_enabled_server_side",
      Ht = "$replay_sample_rate",
      vt = "$replay_override_sampling",
      It = "$replay_override_linked_flag",
      Gt = "$replay_override_url_trigger",
      Rt = "$replay_override_event_trigger",
      Et = "$sesid",
      tr = "$session_is_sampled",
      rr = "$session_past_minimum_duration",
      Br = "$session_recording_url_trigger_activated_session",
      kr = "$session_recording_event_trigger_activated_session",
      Sr = "$debug_first_full_snapshot_timestamp",
      Nr = "$sess_rec_flush_size",
      gr = "$groups",
      Lr = "$surveys",
      Yr = "$surveys_loaded_at",
      Dr = "$surveys_activated",
      dr = "$surveys_activated_session",
      xr = "$surveys_activated_timestamps",
      nr = "ph_product_tours",
      Ur = "$product_tours_activated",
      Mr = "$product_tours_activated_session",
      ir = "$conversations_widget_session_id",
      Wr = "$conversations_ticket_id",
      fr = "$conversations_widget_state",
      Kr = "$conversations_user_traits",
      Zr = "$user_state",
      Xr = "$client_session_props",
      Qr = "$capture_rate_limit",
      wr = "$initial_campaign_params",
      hr = "$initial_referrer_info",
      Or = "$initial_person_info",
      jr = "$epp",
      Pr = "$posthog_cookieless",
      cr = "$cookieless_mode",
      br = "$sdk_debug_extensions_init_method",
      mr = "$sdk_debug_extensions_init_time_ms",
      yr = "$sdk_debug_recording_script_not_loaded",
      Fr = "$sdk_debug_replay_stale_config",
      pr = "$sdk_debug_replay_event_trigger_status",
      ar = "$sdk_debug_replay_linked_flag_trigger_status",
      sr = "$sdk_debug_replay_matched_recording_trigger_groups",
      Cr = "$sdk_debug_replay_pending_trigger_conditions",
      Vr = "$sdk_debug_replay_remote_trigger_matching_config",
      Tr = "$sdk_debug_replay_trigger_groups_count",
      ur = "$sdk_debug_replay_url_trigger_status",
      Jr = "$session_recording_start_reason",
      Ar = "PostHog loadExternalDependency extension not found.",
      qr = "anonymous",
      zr = "identified",
      lr = "identified_only",
      or = "beforeunload",
      er = "$pageview",
      Hr = "$pageleave",
      vr = "$identify",
      Ir = "$groupidentify",
      Gr = "u" > typeof window ? window : void 0,
      Rr = "u" > typeof globalThis ? globalThis : Gr,
      Er = null == Rr ? void 0 : Rr.navigator,
      tB = null == Rr ? void 0 : Rr.document,
      rB = null == Rr ? void 0 : Rr.location,
      BB = null == Rr ? void 0 : Rr.fetch,
      kB = (null == Rr ? void 0 : Rr.XMLHttpRequest) && "withCredentials" in new Rr.XMLHttpRequest ? Rr.XMLHttpRequest : void 0,
      SB = null == Rr ? void 0 : Rr.AbortController,
      NB = null == Rr ? void 0 : Rr.CompressionStream,
      gB = null == Er ? void 0 : Er.userAgent,
      LB = "undefined" != typeof globalThis ? globalThis : Gr;
    LB && "undefined" == typeof self && (LB.self = LB), LB && "undefined" == typeof File && (LB.File = function() {});
    const YB = null != Gr ? Gr : {};
    var DB = function(tt) {
        return tt.AnonymousId = "anonymous_id", tt.DistinctId = "distinct_id", tt.Props = "props", tt.EnablePersonProcessing = "enable_person_processing", tt.PersonMode = "person_mode", tt.FeatureFlagDetails = "feature_flag_details", tt.FeatureFlags = "feature_flags", tt.FeatureFlagPayloads = "feature_flag_payloads", tt.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", tt.BootstrapFeatureFlags = "bootstrap_feature_flags", tt.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", tt.OverrideFeatureFlags = "override_feature_flags", tt.Queue = "queue", tt.AiQueue = "ai_queue", tt.AiCaptureQueue = "ai_capture_queue", tt.LogsQueue = "logs_queue", tt.OptedOut = "opted_out", tt.SessionId = "session_id", tt.SessionStartTimestamp = "session_start_timestamp", tt.SessionLastTimestamp = "session_timestamp", tt.PersonProperties = "person_properties", tt.GroupProperties = "group_properties", tt.InstalledAppBuild = "installed_app_build", tt.InstalledAppVersion = "installed_app_version", tt.SessionReplay = "session_replay", tt.PushRegistered = "push_registered", tt.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", tt.SurveyLastSeenDate = "survey_last_seen_date", tt.SurveysInProgress = "surveys_in_progress", tt.SurveysSeen = "surveys_seen", tt.Surveys = "surveys", tt.RemoteConfig = "remote_config", tt.FlagsEndpointWasHit = "flags_endpoint_was_hit", tt.DeviceId = "device_id", tt
      }({}),
      dB = function(tt) {
        return tt.GZipJS = "gzip-js", tt.Base64 = "base64", tt
      }({});
    const xB = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      nB = ["token"];

    function UB(tt, rt) {
      return -1 !== tt.indexOf(rt)
    }
    const MB = function(tt) {
        return tt.trim()
      },
      iB = function(tt) {
        return tt.replace(/^\$/, "")
      };

    function WB(tt) {
      var rt;
      const Bt = [];
      return null !== (rt = JSON.stringify(tt, (function(tt, rt) {
        if ("bigint" == typeof rt) return rt.toString();
        if ("function" != typeof rt && "symbol" != typeof rt) {
          if (rt instanceof Error) return {
            name: rt.name,
            message: rt.message,
            stack: rt.stack
          };
          if (rt && "object" == typeof rt) {
            for (; Bt.length > 0 && Bt[Bt.length - 1] !== this;) Bt.pop();
            if (Bt.includes(rt)) return "[Circular]";
            Bt.push(rt)
          }
          return rt
        }
      }))) && void 0 !== rt ? rt : "null"
    }
    const fB = Object.prototype,
      KB = fB.hasOwnProperty,
      ZB = fB.toString,
      XB = Array.isArray || function(tt) {
        return "[object Array]" === ZB.call(tt)
      },
      QB = tt => "function" == typeof tt,
      wB = tt => tt === Object(tt) && !XB(tt),
      hB = tt => {
        if (wB(tt)) {
          for (const rt in tt)
            if (KB.call(tt, rt)) return !1;
          return !0
        }
        return !1
      },
      OB = tt => void 0 === tt,
      jB = tt => "[object String]" == ZB.call(tt),
      PB = tt => jB(tt) && 0 === tt.trim().length,
      cB = tt => null === tt,
      bB = tt => OB(tt) || cB(tt),
      mB = tt => "[object Number]" == ZB.call(tt) && tt == tt,
      yB = tt => mB(tt) && tt > 0,
      FB = tt => "[object Boolean]" === ZB.call(tt),
      pB = tt => UB(xB, tt),
      aB = tt => UB(nB, tt);

    function sB(tt) {
      return null === tt || "object" != typeof tt
    }

    function CB(tt, rt) {
      return {}.toString.call(tt) === `[object ${rt}]`
    }

    function VB(tt) {
      switch ({}.toString.call(tt)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return uB(tt, Error)
      }
    }

    function TB(tt) {
      return "u" > typeof Event && uB(tt, Event)
    }

    function uB(tt, rt) {
      try {
        return tt instanceof rt
      } catch (tt) {
        return !1
      }
    }
    const JB = [!0, "true", 1, "1", "yes"],
      AB = tt => UB(JB, tt),
      qB = [!1, "false", 0, "0", "no"];

    function zB(tt, rt, Bt, kt, St, Nt, gt) {
      try {
        var Lt = tt[Nt](gt),
          Yt = Lt.value
      } catch (tt) {
        return void Bt(tt)
      }
      Lt.done ? rt(Yt) : Promise.resolve(Yt).then(kt, St)
    }

    function lB(tt) {
      return function() {
        var rt = this,
          Bt = arguments;
        return new Promise((function(kt, St) {
          var Nt = tt.apply(rt, Bt);

          function gt(tt) {
            zB(Nt, kt, St, gt, Lt, "next", tt)
          }

          function Lt(tt) {
            zB(Nt, kt, St, gt, Lt, "throw", tt)
          }
          gt(void 0)
        }))
      }
    }
    const oB = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      eB = new Map,
      HB = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!tt) return !1;
        const Bt = function(tt, rt) {
            let Bt = "";
            for (let kt = 0; rt.length > kt; kt++) {
              const tt = rt[kt];
              Bt += tt.length + ":" + tt
            }
            return tt.length + ":" + tt + "|" + rt.length + ":" + Bt
          }(tt, rt),
          kt = eB.get(Bt);
        if (void 0 !== kt) return kt;
        const St = tt.toLowerCase(),
          Nt = oB.concat(rt).some((tt => -1 !== St.indexOf(tt.toLowerCase())));
        return 256 > eB.size || eB.clear(), eB.set(Bt, Nt), Nt
      };

    function vB(tt, rt, Bt, kt, St) {
      return rt > Bt && (kt.warn("min cannot be greater than max."), rt = Bt), mB(tt) ? tt > Bt ? (kt.warn(" cannot be  greater than max: " + Bt + ". Using max value instead."), Bt) : rt > tt ? (kt.warn(" cannot be less than min: " + rt + ". Using min value instead."), rt) : tt : (kt.warn(" must be a number. using max or fallback. max: " + Bt + ", fallback: " + St), vB(null != St ? St : Bt, rt, Bt, kt))
    }
    var IB = class {
      constructor(tt) {
        this._buckets = {}, this._onBucketRateLimited = tt._onBucketRateLimited, this._bucketSize = vB(tt.bucketSize, 0, 100, tt._logger), this._refillRate = vB(tt.refillRate, 0, this._bucketSize, tt._logger), this._refillInterval = vB(tt.refillInterval, 0, 864e5, tt._logger)
      }
      _applyRefill(tt, rt) {
        const Bt = Math.floor((rt - tt.lastAccess) / this._refillInterval);
        Bt > 0 && (tt.tokens = Math.min(tt.tokens + Bt * this._refillRate, this._bucketSize), tt.lastAccess = tt.lastAccess + Bt * this._refillInterval)
      }
      consumeRateLimit(tt) {
        var rt;
        const Bt = Date.now(),
          kt = String(tt);
        let St = this._buckets[kt];
        return St ? this._applyRefill(St, Bt) : (St = {
          tokens: this._bucketSize,
          lastAccess: Bt
        }, this._buckets[kt] = St), 0 === St.tokens || (St.tokens--, 0 === St.tokens && (null === (rt = this._onBucketRateLimited) || void 0 === rt || rt.call(this, tt)), 0 === St.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const GB = "Mobile",
      RB = "Android",
      EB = "Tablet",
      tk = "Android Tablet",
      rk = "iPad",
      Bk = "Apple Watch",
      kk = "Safari",
      Sk = "BlackBerry",
      Nk = "Samsung Internet",
      gk = "Chrome",
      Lk = "Chrome iOS",
      Yk = "Internet Explorer",
      Dk = "Internet Explorer Mobile",
      dk = "Opera",
      xk = "Microsoft Edge",
      nk = "Firefox",
      Uk = "Firefox iOS",
      Mk = "Nintendo",
      ik = "PlayStation",
      Wk = "Xbox",
      fk = "Android Mobile",
      Kk = "Mobile Safari",
      Zk = "Windows",
      Xk = "Windows Phone",
      Qk = "Nokia",
      wk = "Ouya",
      hk = "Generic " + GB.toLowerCase(),
      Ok = "Generic " + EB.toLowerCase(),
      jk = "Konqueror",
      Pk = "Oculus Browser",
      ck = "Vivaldi",
      bk = "Yandex",
      mk = "Whale",
      yk = "DuckDuckGo",
      Fk = "Pale Moon",
      pk = "Waterfox",
      ak = "Brave",
      sk = "Claude",
      Ck = "Codex",
      Vk = "ChatGPT",
      Tk = "Google Search App",
      uk = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Jk = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Ak = new RegExp(Wk, "i"),
      qk = new RegExp("PlayStation \\w+", "i"),
      zk = new RegExp("Nintendo \\w+", "i"),
      lk = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      ek = {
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
      Hk = function(tt, rt, Bt, kt) {
        rt = rt || "";
        const St = function(tt) {
          return (null == tt ? void 0 : tt.brave) ? ak : null
        }(Bt);
        return St || ((null == kt ? void 0 : kt.detectGoogleSearchApp) && UB(tt, "GSA/") ? Tk : UB(tt, " OPR/") && UB(tt, "Mini") ? "Opera Mini" : UB(tt, " OPR/") ? dk : lk.test(tt) ? Sk : UB(tt, "IEMobile") || UB(tt, "WPDesktop") ? Dk : UB(tt, "OculusBrowser") ? Pk : UB(tt, "SamsungBrowser") ? Nk : UB(tt, "Edge") || UB(tt, "Edg/") ? xk : UB(tt, "Vivaldi/") ? ck : UB(tt, "YaBrowser/") ? bk : UB(tt, "Whale/") ? mk : UB(tt, "DuckDuckGo/") || UB(tt, "Ddg/") ? yk : UB(tt, "Claude/") ? sk : UB(tt, "Codex/") ? Ck : UB(tt, "ChatGPT/") ? Vk : UB(tt, "FBIOS") ? "Facebook Mobile" : UB(tt, "UCWEB") || UB(tt, "UCBrowser") ? "UC Browser" : UB(tt, "CriOS") ? Lk : UB(tt, "CrMo") || UB(tt, gk) ? gk : UB(tt, RB) && UB(tt, kk) ? fk : UB(tt, "FxiOS") ? Uk : UB(tt.toLowerCase(), jk.toLowerCase()) ? jk : UB(tt, "Brave/") ? ak : ((tt, rt) => rt && UB(rt, "Apple") || function(tt) {
          return UB(tt, kk) && !UB(tt, gk) && !UB(tt, RB)
        }(tt))(tt, rt) ? UB(tt, GB) ? Kk : kk : UB(tt, "PaleMoon/") ? Fk : UB(tt, "Waterfox/") ? pk : UB(tt, nk) ? nk : UB(tt, "MSIE") || UB(tt, "Trident/") ? Yk : UB(tt, "Gecko") ? nk : "")
      },
      vk = {
        [Dk]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [xk]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [gk]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Lk]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [kk]: [uk],
        [Kk]: [uk],
        [dk]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [nk]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Uk]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [jk]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Sk]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), uk],
        [fk]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Nk]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Pk]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [ck]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [bk]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [mk]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [ak]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [sk]: [Jk],
        [Ck]: [Jk],
        [Vk]: [Jk],
        [yk]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Fk]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [pk]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Tk]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Yk]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Ik = function(tt, rt, Bt, kt) {
        const St = Hk(tt, rt, Bt, kt),
          Nt = vk[St];
        if (OB(Nt)) return null;
        for (let gt = 0; Nt.length > gt; gt++) {
          const rt = tt.match(Nt[gt]);
          if (rt) return parseFloat(rt[rt.length - 2])
        }
        return null
      },
      Gk = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), tt => [Wk, tt && tt[1] || ""]],
        [new RegExp(Mk, "i"), [Mk, ""]],
        [new RegExp(ik, "i"), [ik, ""]],
        [lk, [Sk, ""]],
        [new RegExp(Zk, "i"), (tt, rt) => {
          if (/Phone/.test(rt) || /WPDesktop/.test(rt)) return [Xk, ""];
          if (new RegExp(GB).test(rt) && !/IEMobile\b/.test(rt)) return ["Windows Mobile", ""];
          const Bt = /Windows NT ([0-9.]+)/i.exec(rt);
          if (Bt && Bt[1]) {
            let tt = ek[Bt[1]] || "";
            return /arm/i.test(rt) && (tt = "RT"), [Zk, tt]
          }
          return [Zk, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, tt => tt && tt[3] ? ["iOS", [tt[3], tt[4], tt[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, tt => {
          let rt = "";
          return tt && tt.length >= 3 && (rt = OB(tt[2]) ? tt[3] : tt[2]), ["watchOS", rt]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), tt => tt && tt[2] ? [RB, [tt[2], tt[3], tt[4] || "0"].join(".")] : [RB, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, tt => {
          const rt = ["Mac OS X", ""];
          return tt && tt[1] && (rt[1] = [tt[1], tt[2], tt[3] || "0"].join(".")), rt
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Rk = function(tt) {
        for (let rt = 0; Gk.length > rt; rt++) {
          const [Bt, kt] = Gk[rt], St = Bt.exec(tt), Nt = St && (QB(kt) ? kt(St, tt) : kt);
          if (Nt) return Nt
        }
        return ["", ""]
      },
      Ek = function(tt) {
        return zk.test(tt) ? Mk : qk.test(tt) ? ik : Ak.test(tt) ? Wk : new RegExp(wk, "i").test(tt) ? wk : new RegExp("(Windows Phone|WPDesktop)", "i").test(tt) ? Xk : /iPad/.test(tt) ? rk : /iPod/.test(tt) ? "iPod Touch" : /iPhone/.test(tt) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(tt) ? Bk : lk.test(tt) ? Sk : /(kobo)\s(ereader|touch)/i.test(tt) ? "Kobo" : new RegExp(Qk, "i").test(tt) ? Qk : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(tt) || /(kf[a-z]+)( bui|\)).+silk\//i.test(tt) ? "Kindle Fire" : /(Android|ZTE)/i.test(tt) ? new RegExp(GB).test(tt) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(tt) || /pixel[\daxl ]{1,6}/i.test(tt) && !/pixel c/i.test(tt) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(tt) || /lmy47v/i.test(tt) && !/QTAQZ3/i.test(tt) ? RB : tk : new RegExp("(pda|Mobile)", "i").test(tt) ? hk : new RegExp(EB, "i").test(tt) && !new RegExp("Tablet pc", "i").test(tt) ? Ok : ""
      },
      tS = function(tt, rt) {
        var Bt;
        const kt = Ek(tt);
        return kt === rk || kt === tk || "Kobo" === kt || "Kindle Fire" === kt || kt === Ok ? EB : kt === Mk || kt === Wk || kt === ik || kt === wk ? "Console" : kt === Bk ? "Wearable" : kt ? GB : "Android" === (null == rt ? void 0 : rt.userAgentDataPlatform) && (null !== (Bt = null == rt ? void 0 : rt.maxTouchPoints) && void 0 !== Bt ? Bt : 0) > 0 ? 600 > Math.min(null !== (St = null == rt ? void 0 : rt.screenWidth) && void 0 !== St ? St : 0, null !== (Nt = null == rt ? void 0 : rt.screenHeight) && void 0 !== Nt ? Nt : 0) / (null !== (gt = null == rt ? void 0 : rt.devicePixelRatio) && void 0 !== gt ? gt : 1) ? GB : EB : "Desktop";
        var St, Nt, gt
      },
      rS = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      BS = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", rS],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", rS],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", rS],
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
      kS = "[Truncated]",
      SS = "[Unserializable]";

    function NS(tt) {
      let rt = "";
      for (let Bt = 0; tt.length > Bt; Bt++) {
        const kt = tt.charCodeAt(Bt);
        if (55296 > kt || kt > 56319) rt += 56320 > kt || kt > 57343 ? tt[Bt] : "\ufffd";
        else {
          const kt = tt.charCodeAt(Bt + 1);
          56320 > kt || kt > 57343 ? rt += "\ufffd" : (rt += tt[Bt] + tt[Bt + 1], Bt++)
        }
      }
      return rt
    }

    function gS(tt, rt) {
      if (!rt) return tt;
      let Bt = [];
      try {
        Bt = Object.keys(rt)
      } catch (tt) {
        Bt = []
      }
      for (const kt of Bt) {
        let Bt;
        try {
          Bt = rt[kt]
        } catch (tt) {
          Bt = SS
        }
        Object.defineProperty(tt, kt, {
          value: Bt,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return tt
    }
    Date, Date;
    const LS = 3e5;
    var YS = class {
      record(tt) {
        if ("too-large" === tt.kind) return;
        if ("retry-later" !== tt.kind) return void this.reset();
        if (!tt.retryAfterMs) return;
        const rt = this.isOpen(),
          Bt = Date.now(),
          kt = Math.min(tt.retryAfterMs, LS);
        if (!rt) return this._installedAt = Bt, void(this._until = Bt + kt);
        this._until = Math.max(this._until, Math.min(Bt + kt, this._installedAt + LS))
      }
      remainingMs() {
        const tt = Date.now();
        if (this._installedAt - 5e3 > tt) return this.reset(), 0;
        const rt = Math.min(LS, Math.max(0, this._until - tt));
        return 0 === rt && this.reset(), rt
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
    const DS = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function dS(tt, rt) {
      return "string" == typeof(Bt = tt) && DS.test(Bt) ? tt : rt();
      var Bt
    }

    function xS(tt, rt) {
      const Bt = new Error(rt);
      try {
        Object.defineProperty(Bt, "name", {
          value: tt,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (tt) {}
      return Bt
    }

    function nS(tt) {
      return tt ? tt.split("#")[0] : tt
    }

    function US(tt) {
      try {
        return tt()
      } catch (tt) {
        return
      }
    }

    function MS(tt, rt) {
      const Bt = setTimeout(tt, rt);
      return null != Bt && Bt.unref && (null == Bt || Bt.unref()), Bt
    }

    function iS(tt, rt, Bt) {
      return WS.apply(this, arguments)
    }

    function WS() {
      return (WS = lB((function*(tt, rt, Bt) {
        let kt;
        try {
          return yield Promise.race([tt, new Promise(((tt, St) => {
            kt = MS((() => {
              try {
                null == Bt || Bt(), tt()
              } catch (tt) {
                St(tt)
              }
            }), rt)
          }))])
        } finally {
          clearTimeout(kt)
        }
      }))).apply(this, arguments)
    }

    function fS(tt) {
      return fS = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, fS(tt)
    }

    function KS(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt) {
          if ("object" != fS(tt) || !tt) return tt;
          var rt = tt[Symbol.toPrimitive];
          if (void 0 !== rt) {
            var Bt = rt.call(tt, "string");
            if ("object" != fS(Bt)) return Bt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(tt)
        }(tt);
        return "symbol" == fS(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function ZS(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function XS(tt) {
      for (var rt = 1; arguments.length > rt; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? ZS(Object(Bt), !0).forEach((function(rt) {
          KS(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : ZS(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }
    let QS, wS, hS, OS;

    function jS(tt) {
      var rt;
      const Bt = globalThis._posthogChunkIds,
        kt = globalThis._debugIds;
      if (!Bt && !kt) return;
      const St = Bt ? Object.keys(Bt) : [],
        Nt = kt ? Object.keys(kt) : [];
      if (OS && PS(Bt, St, wS) && PS(kt, Nt, hS)) return OS;
      wS = Bt ? XS({}, Bt) : void 0, hS = kt ? XS({}, kt) : void 0, OS = {}, null !== (rt = QS) && void 0 !== rt || (QS = {});
      const gt = (rt, Bt) => {
        for (const St of rt) {
          const rt = Bt[St];
          if (!rt) continue;
          const Nt = null == QS ? void 0 : QS[St];
          if (Nt) {
            OS[Nt] = rt;
            continue
          }
          const gt = tt(St);
          for (let tt = gt.length - 1; tt >= 0; tt--) {
            var kt;
            const Bt = null === (kt = gt[tt]) || void 0 === kt ? void 0 : kt.filename;
            if (Bt) {
              OS[Bt] = rt, QS[St] = Bt;
              break
            }
          }
        }
      };
      return kt && gt(Nt, kt), Bt && gt(St, Bt), OS
    }

    function PS(tt, rt, Bt) {
      return tt && Bt ? rt.length === Object.keys(Bt).length && rt.every((rt => tt[rt] === Bt[rt])) : tt === Bt
    }
    var cS = class {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = tt, this.stackParser = rt, this.modifiers = Bt
      }
      buildFromUnknown(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = rt && rt.mechanism || {
            handled: !0,
            type: "generic"
          },
          kt = this.buildCoercingContext(Bt, rt, 0).apply(tt),
          St = this.buildParsingContext(rt),
          Nt = this.parseStacktrace(kt, St);
        return {
          $exception_list: this.convertToExceptionList(Nt, Bt),
          $exception_level: "error"
        }
      }
      modifyFrames(tt) {
        var rt = this;
        return lB((function*() {
          for (const Bt of tt) Bt.stacktrace && Bt.stacktrace.frames && XB(Bt.stacktrace.frames) && (Bt.stacktrace.frames = yield rt.applyModifiers(Bt.stacktrace.frames));
          return tt
        }))()
      }
      coerceFallback(tt) {
        var rt;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (rt = tt.syntheticException) || void 0 === rt ? void 0 : rt.stack,
          synthetic: !0
        }
      }
      parseStacktrace(tt, rt) {
        var Bt;
        let kt, St;
        if (null != tt.cause && (kt = this.parseStacktrace(tt.cause, rt)), "" != tt.stack && null != tt.stack) try {
          St = this.applyChunkIds(this.stackParser(tt.stack, tt.synthetic ? rt.skipFirstLines : 0), rt.chunkIdMap)
        } catch (tt) {}
        return XS(XS({}, tt), {}, {
          cause: kt,
          stack: St,
          errors: null === (Bt = tt.errors) || void 0 === Bt ? void 0 : Bt.map((tt => this.parseStacktrace(tt, rt)))
        })
      }
      applyChunkIds(tt, rt) {
        return tt.map((tt => (tt.filename && rt && (tt.chunk_id = rt[tt.filename]), tt)))
      }
      applyCoercers(tt, rt) {
        for (const Bt of this.coercers)
          if (Bt.match(tt)) return Bt.coerce(tt, rt);
        return this.coerceFallback(rt)
      }
      applyModifiers(tt) {
        var rt = this;
        return lB((function*() {
          let Bt = tt;
          for (const tt of rt.modifiers) Bt = yield tt(Bt);
          return Bt
        }))()
      }
      convertToExceptionList(tt, rt) {
        const Bt = [],
          kt = (tt, St, Nt) => {
            var gt;
            const Lt = Bt.length,
              Yt = void 0 === St ? XS(XS({
                type: "string" == typeof rt.type && rt.type.length > 0 ? rt.type : "generic"
              }, "boolean" == typeof rt.handled ? {
                handled: rt.handled
              } : void 0 === rt.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof rt.synthetic ? rt.synthetic : tt.synthetic,
                exception_id: Lt
              }) : {
                type: "chained",
                source: Nt,
                synthetic: tt.synthetic,
                exception_id: Lt,
                parent_id: St
              },
              Dt = {
                type: tt.type,
                value: tt.value,
                mechanism: Yt
              };
            tt.stack && (Dt.stacktrace = {
              type: "raw",
              frames: tt.stack
            }), Bt.push(Dt), tt.cause && kt(tt.cause, Lt, "cause");
            for (const rt of null !== (gt = tt.errors) && void 0 !== gt ? gt : []) kt(rt, Lt, "member")
          };
        return kt(tt), Bt
      }
      buildParsingContext(tt) {
        var rt;
        return {
          chunkIdMap: jS(this.stackParser),
          skipFirstLines: null !== (rt = tt.skipFirstLines) && void 0 !== rt ? rt : 1
        }
      }
      getAggregateErrors(tt) {
        try {
          if (VB(tt)) {
            let Bt = Object.getPrototypeOf(tt);
            for (let kt = 0; Bt && 100 > kt; kt++) {
              var rt;
              const kt = null === (rt = Object.getOwnPropertyDescriptor(Bt, "constructor")) || void 0 === rt ? void 0 : rt.value;
              if ("function" == typeof kt && "AggregateError" === kt.name) {
                const rt = tt.errors;
                return XB(rt) ? rt : void 0
              }
              Bt = Object.getPrototypeOf(Bt)
            }
          }
        } catch (tt) {}
      }
      buildCoercingContext(tt, rt) {
        var Bt = this;
        let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          St = 0,
          Nt = 0,
          gt = !1;
        const Lt = new Set,
          Yt = [],
          Dt = {},
          dt = function(tt, rt) {
            let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const dt = xt(rt, kt),
              nt = dt.apply;
            if (dt.apply = rt => {
                Yt.push(tt);
                try {
                  return nt(rt)
                } finally {
                  Yt.pop()
                }
              }, kt > 4 || kt > 0 && -1 !== Yt.indexOf(tt)) return Bt.coerceFallback(dt);
            const Ut = "object" == typeof tt && null !== tt || "function" == typeof tt;
            if (0 === kt && St >= 50 || Ut && Lt.has(tt)) return;
            Ut && Lt.add(tt), 0 === kt && St++;
            const Mt = Bt.getAggregateErrors(tt);
            let it, Wt;
            gt || (gt = !!Mt);
            try {
              if (it = Bt.applyCoercers(tt, dt), !it) throw Dt
            } catch (tt) {
              if (tt === Dt) return void(0 === kt && St--);
              if (!gt) throw tt;
              it = Bt.coerceFallback(dt)
            }
            if (!Mt || St >= 50) return it;
            try {
              Wt = Mt.length
            } catch (tt) {
              return it
            }
            if (!Number.isInteger(Wt) || 0 > Wt || Wt > 4294967295) return it;
            const ft = [];
            for (let gt = 0; 50 > St && 1e3 > Nt && Wt > gt; gt++) {
              let kt;
              Nt++;
              try {
                kt = dt.next(Mt[gt])
              } catch (tt) {
                St++, kt = Bt.coerceFallback(xt(rt + 1))
              }
              kt && ft.push(kt)
            }
            return XS(XS({}, it), {}, {
              errors: ft
            })
          },
          xt = function(Bt) {
            let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return XS(XS({}, rt), {}, {
              syntheticException: 0 == Bt ? rt.syntheticException : void 0,
              mechanism: 0 == Bt ? tt : {},
              apply(tt) {
                const rt = dt(tt, Bt, kt + 1);
                if (!rt) throw Dt;
                return rt
              },
              next: tt => dt(tt, Bt + 1)
            })
          },
          nt = xt(kt);
        return XS(XS({}, nt), {}, {
          apply: tt => {
            var rt;
            return null !== (rt = dt(tt, kt)) && void 0 !== rt ? rt : this.coerceFallback(nt)
          }
        })
      }
    };
    const bS = /^([a-z][a-z0-9.+-]+):/i,
      mS = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function yS(tt) {
      if (!tt || "<anonymous>" === tt) return !1;
      const rt = bS.exec(tt);
      return !rt || mS.includes(rt[1].toLowerCase())
    }

    function FS(tt, rt, Bt, kt, St) {
      const Nt = {
        platform: tt,
        filename: rt,
        function: "<anonymous>" === Bt ? "?" : Bt,
        in_app: yS(rt)
      };
      return OB(kt) || (Nt.lineno = kt), OB(St) || (Nt.colno = St), Nt
    }
    const pS = (tt, rt) => {
        const Bt = -1 !== tt.indexOf("safari-extension"),
          kt = -1 !== tt.indexOf("safari-web-extension");
        return Bt || kt ? [-1 !== tt.indexOf("@") ? tt.split("@")[0] : "?", Bt ? `safari-extension:${rt}` : `safari-web-extension:${rt}`] : [tt, rt]
      },
      aS = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      sS = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      CS = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      VS = (tt, rt) => {
        const Bt = aS.exec(tt);
        if (Bt) {
          const [, tt, kt, St] = Bt;
          return FS(rt, tt, "?", +kt, +St)
        }
        const kt = sS.exec(tt);
        if (kt) {
          if (kt[2] && 0 === kt[2].indexOf("eval")) {
            const tt = CS.exec(kt[2]);
            tt && (kt[2] = tt[1], kt[3] = tt[2], kt[4] = tt[3])
          }
          const [tt, Bt] = pS(kt[1] || "?", kt[2]);
          return FS(rt, Bt, tt, kt[3] ? +kt[3] : void 0, kt[4] ? +kt[4] : void 0)
        }
      },
      TS = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      uS = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      JS = (tt, rt) => {
        const Bt = TS.exec(tt);
        if (Bt) {
          if (Bt[3] && Bt[3].indexOf(" > eval") > -1) {
            const tt = uS.exec(Bt[3]);
            tt && (Bt[1] = Bt[1] || "eval", Bt[3] = tt[1], Bt[4] = tt[2], Bt[5] = "")
          }
          let tt = Bt[3],
            kt = Bt[1] || "?";
          return [kt, tt] = pS(kt, tt), FS(rt, tt, kt, Bt[4] ? +Bt[4] : void 0, Bt[5] ? +Bt[5] : void 0)
        }
      },
      AS = /\(error: (.*)\)/;

    function qS(tt, rt) {
      return tt.filename === rt.filename && tt.function === rt.function && tt.module === rt.module && tt.lineno === rt.lineno && tt.colno === rt.colno
    }

    function zS(tt) {
      for (let rt = 1; 10 >= rt; rt++) {
        const Bt = tt.length - 2 * rt;
        if (0 > Bt) break;
        let kt = !0;
        for (let St = 0; rt > St; St++)
          if (!qS(tt[Bt + St], tt[Bt + rt + St])) {
            kt = !1;
            break
          } if (kt) {
          for (let kt = 0; rt > kt; kt++) tt[Bt + kt] = tt[Bt + rt + kt];
          return tt.length = Bt + rt, {
            start: Bt,
            length: rt
          }
        }
      }
    }

    function lS(tt, rt) {
      const Bt = rt.start + rt.length,
        kt = eS(tt, rt);
      kt && tt.splice(Bt + kt === tt.length ? Bt : rt.start, kt)
    }

    function oS(tt, rt) {
      let Bt = rt.start;
      for (; Bt > 0 && qS(tt[Bt - 1], tt[Bt - 1 + rt.length]);) Bt--;
      return rt.start - Bt
    }

    function eS(tt, rt) {
      const Bt = rt.start + rt.length;
      let kt = Bt;
      for (; tt.length > kt && qS(tt[kt], tt[kt - rt.length]);) kt++;
      return kt - Bt
    }

    function HS(tt, rt) {
      const Bt = rt[0];
      let kt = tt.length - (Bt ? oS(tt, Bt) : 0);
      for (const St of rt) kt -= eS(tt, St);
      return kt
    }

    function vS(tt, rt, Bt) {
      for (let kt = 0; tt.length > kt; kt++) {
        const St = tt[(rt + kt) % tt.length],
          Nt = tt[(Bt + kt) % tt.length];
        if (St !== Nt) return Nt > St
      }
      return !1
    }
    var IS = class {
        match(tt) {
          return this.isDOMException(tt) || this.isDOMError(tt)
        }
        coerce(tt, rt) {
          const Bt = jB(tt.stack);
          return {
            type: this.getType(tt),
            value: this.getValue(tt),
            stack: Bt ? tt.stack : void 0,
            cause: tt.cause ? rt.next(tt.cause) : void 0,
            synthetic: !1
          }
        }
        getType(tt) {
          return this.isDOMError(tt) ? "DOMError" : "DOMException"
        }
        getValue(tt) {
          const rt = tt.name || (this.isDOMError(tt) ? "DOMError" : "DOMException");
          return tt.message ? `${rt}: ${tt.message}` : rt
        }
        isDOMException(tt) {
          return CB(tt, "DOMException")
        }
        isDOMError(tt) {
          return CB(tt, "DOMError")
        }
      },
      GS = class {
        match(tt) {
          return VB(tt)
        }
        coerce(tt, rt) {
          var Bt;
          const kt = this.getStack(tt),
            St = void 0 === kt ? null === (Bt = rt.syntheticException) || void 0 === Bt ? void 0 : Bt.stack : void 0,
            Nt = !!St;
          return {
            type: this.getType(tt),
            value: this.getMessage(tt, rt),
            stack: null != kt ? kt : St,
            cause: tt.cause ? rt.next(tt.cause) : void 0,
            synthetic: Nt
          }
        }
        getType(tt) {
          return tt.name || tt.constructor.name
        }
        getMessage(tt, rt) {
          const Bt = tt.message;
          return String(Bt.error && "string" == typeof Bt.error.message ? Bt.error.message : Bt)
        }
        getStack(tt) {
          try {
            const rt = tt.stacktrace;
            if ("string" == typeof rt && rt.length > 0) return rt;
            const Bt = tt.stack;
            return "string" == typeof Bt && Bt.length > 0 ? Bt : void 0
          } catch (tt) {
            return
          }
        }
      },
      RS = class {
        match(tt) {
          return !!CB(tt, "ErrorEvent") && (null != tt.error || this._hasUsableMessage(tt))
        }
        coerce(tt, rt) {
          var Bt;
          if (null != tt.error) return rt.apply(tt.error);
          const kt = rt.apply(tt.message);
          return XS(XS({}, kt), {}, {
            stack: null !== (Bt = this._buildLocationStack(tt)) && void 0 !== Bt ? Bt : kt.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(tt) {
          return jB(tt.message) && tt.message.length > 0
        }
        _buildLocationStack(tt) {
          var rt, Bt;
          const kt = tt,
            St = null !== (rt = kt.lineno) && void 0 !== rt ? rt : 0,
            Nt = null !== (Bt = kt.colno) && void 0 !== Bt ? Bt : 0;
          if (jB(kt.filename) && 0 !== kt.filename.length && 0 !== St) return `Error\n    at ${kt.filename}:${St}:${Nt}`
        }
      };
    const ES = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var tN = class {
      match(tt) {
        return "string" == typeof tt
      }
      coerce(tt, rt) {
        var Bt;
        const [kt, St] = this.getInfos(tt);
        return {
          type: null != kt ? kt : "Error",
          value: null != St ? St : tt,
          stack: null === (Bt = rt.syntheticException) || void 0 === Bt ? void 0 : Bt.stack,
          synthetic: !0
        }
      }
      getInfos(tt) {
        let rt = "Error",
          Bt = tt;
        const kt = tt.match(ES);
        return kt && (rt = kt[1], Bt = kt[2]), [rt, Bt]
      }
    };
    const rN = ["fatal", "error", "warning", "log", "info", "debug"];

    function BN(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Bt = Object.keys(tt);
      if (Bt.sort(), !Bt.length) return "[object has no keys]";
      for (let kt = Bt.length; kt > 0; kt--) {
        const tt = Bt.slice(0, kt).join(", ");
        if (rt >= tt.length) return kt === Bt.length ? tt : tt.length > rt ? `${tt.slice(0,rt)}...` : tt
      }
      return ""
    }
    var kN = class {
        match(tt) {
          return "object" == typeof tt && null !== tt
        }
        coerce(tt, rt) {
          var Bt, kt;
          const St = this.getErrorPropertyFromObject(tt);
          return St ? rt.apply(St) : {
            type: this.getType(tt),
            value: this.getValue(tt),
            stack: null !== (Bt = this.getStack(tt)) && void 0 !== Bt ? Bt : null === (kt = rt.syntheticException) || void 0 === kt ? void 0 : kt.stack,
            level: this.isSeverityLevel(tt.level) ? tt.level : "error",
            synthetic: !0
          }
        }
        getType(tt) {
          if (TB(tt)) return tt.constructor.name;
          const rt = "name" in tt ? tt.name : void 0;
          return jB(rt) && !PB(rt) ? rt : "Error"
        }
        getValue(tt) {
          if ("name" in tt && "string" == typeof tt.name) {
            let rt = `'${tt.name}' captured as exception`;
            return "message" in tt && "string" == typeof tt.message && (rt += ` with message: '${tt.message}'`), rt
          }
          if ("message" in tt && "string" == typeof tt.message) return tt.message;
          const rt = this.getObjectClassName(tt);
          return `${rt&&"Object"!==rt?`'${rt}'`:"Object"} captured as exception with keys: ${BN(tt)}`
        }
        isSeverityLevel(tt) {
          return jB(tt) && !PB(tt) && rN.indexOf(tt) >= 0
        }
        getStack(tt) {
          try {
            return jB(tt.stacktrace) && tt.stacktrace.length > 0 ? tt.stacktrace : jB(tt.stack) && tt.stack.length > 0 ? tt.stack : void 0
          } catch (tt) {
            return
          }
        }
        getErrorPropertyFromObject(tt) {
          for (const rt in tt)
            if ({}.hasOwnProperty.call(tt, rt)) {
              const Bt = tt[rt];
              if (VB(Bt)) return Bt
            }
        }
        getObjectClassName(tt) {
          try {
            const rt = Object.getPrototypeOf(tt);
            return rt ? rt.constructor.name : void 0
          } catch (tt) {
            return
          }
        }
      },
      SN = class {
        match(tt) {
          return TB(tt)
        }
        coerce(tt, rt) {
          var Bt;
          const kt = tt.constructor.name;
          return {
            type: kt,
            value: `${kt} captured as exception with keys: ${BN(tt)}`,
            stack: null === (Bt = rt.syntheticException) || void 0 === Bt ? void 0 : Bt.stack,
            synthetic: !0
          }
        }
      },
      NN = class {
        match(tt) {
          return sB(tt)
        }
        coerce(tt, rt) {
          var Bt;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(tt)}`,
            stack: null === (Bt = rt.syntheticException) || void 0 === Bt ? void 0 : Bt.stack,
            synthetic: !0
          }
        }
      },
      gN = class {
        match(tt) {
          return CB(tt, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(tt)
        }
        isCustomEventWrappingRejection(tt) {
          if (!TB(tt)) return !1;
          try {
            const rt = tt.detail;
            return null != rt && "object" == typeof rt && "reason" in rt
          } catch (tt) {
            return !1
          }
        }
        coerce(tt, rt) {
          var Bt;
          const kt = this.getUnhandledRejectionReason(tt);
          return sB(kt) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(kt)}`,
            stack: null === (Bt = rt.syntheticException) || void 0 === Bt ? void 0 : Bt.stack,
            synthetic: !0
          } : rt.apply(kt)
        }
        getUnhandledRejectionReason(tt) {
          try {
            if ("reason" in tt) return tt.reason;
            if ("detail" in tt && null != tt.detail && "object" == typeof tt.detail && "reason" in tt.detail) return tt.detail.reason
          } catch (tt) {}
          return tt
        }
      };
    const LN = "$message",
      YN = "$timestamp",
      DN = new Set([LN, YN]),
      dN = {
        enabled: !0,
        max_bytes: 32768
      };

    function xN(tt) {
      var rt;
      return tt ? {
        enabled: null !== (rt = tt.enabled) && void 0 !== rt ? rt : dN.enabled,
        max_bytes: UN(tt.max_bytes, dN.max_bytes)
      } : XS({}, dN)
    }
    var nN = class {
      constructor(tt) {
        this._entries = [], this._totalBytes = 0, this._config = xN(tt)
      }
      setConfig(tt) {
        this._config = xN(tt), this._trimToMaxBytes()
      }
      add(tt) {
        const rt = function(tt) {
          let rt;
          try {
            rt = WB(tt)
          } catch (tt) {
            return
          }
          try {
            const tt = JSON.parse(rt);
            if (!wB(tt)) return;
            const Bt = tt,
              kt = Bt[LN],
              St = Bt[YN];
            if (!jB(kt) || 0 === kt.trim().length) return;
            if (!jB(St) && !mB(St)) return;
            return {
              step: Bt,
              json: rt
            }
          } catch (tt) {
            return
          }
        }(tt);
        if (!rt) return;
        const Bt = function(tt) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(tt).length;
          const rt = encodeURIComponent(tt);
          let Bt = 0;
          for (let kt = 0; rt.length > kt; kt++) "%" === rt[kt] ? (Bt += 1, kt += 2) : Bt += 1;
          return Bt
        }(rt.json);
        Bt > this._config.max_bytes || (this._entries.push({
          step: rt.step,
          bytes: Bt
        }), this._totalBytes += Bt, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((tt => tt.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const tt = this._entries.shift();
          tt && (this._totalBytes -= tt.bytes)
        }
      }
    };

    function UN(tt, rt) {
      if (!mB(tt) || 1 / 0 === tt || -1 / 0 === tt) return rt;
      const Bt = Math.floor(tt);
      return 0 > Bt ? rt : Bt
    }
    const MN = tt => {
      if ("string" != typeof tt) return tt;
      try {
        return JSON.parse(tt)
      } catch (St) {
        return tt
      }
    };

    function iN(tt) {
      return "string" == typeof tt || tt
    }

    function WN(tt) {
      return "string" == typeof tt ? tt : void 0
    }
    const fN = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      KN = "NativeGzipValidationError",
      ZN = tt => tt.length >= 2 && 31 === tt[0] && 139 === tt[1],
      XN = (tt, rt) => tt === dB.GZipJS || rt === dB.GZipJS || "gzip" === rt,
      QN = tt => !(!tt || "object" != typeof tt) && "NotReadableError" === ("name" in tt ? String(tt.name) : "");
    let wN;
    const hN = tt => {
        throw xS(KN, `Native gzip produced invalid output: ${tt}`)
      },
      ON = (jN = lB((function*(tt, rt) {
        18 > tt.size && hN("too-short");
        const Bt = new Uint8Array(yield tt.slice(0, 10).arrayBuffer());
        ZN(Bt) && 8 === Bt[2] || hN("invalid-header");
        const kt = new DataView(yield tt.slice(tt.size - 8).arrayBuffer());
        kt.getUint32(0, !0) !== (tt => {
          const rt = (() => {
            if (wN) return wN;
            wN = [];
            for (let tt = 0; 256 > tt; tt++) {
              let rt = tt;
              for (let tt = 0; 8 > tt; tt++) rt = 1 & rt ? 3988292384 ^ rt >>> 1 : rt >>> 1;
              wN[tt] = rt >>> 0
            }
            return wN
          })();
          let Bt = 4294967295;
          for (let kt = 0; tt.length > kt; kt++) Bt = rt[255 & (Bt ^ tt[kt])] ^ Bt >>> 8;
          return (4294967295 ^ Bt) >>> 0
        })(rt) && hN("invalid-crc");
        const St = rt.length >>> 0;
        kt.getUint32(4, !0) !== St && hN("invalid-size")
      })), function(tt, rt) {
        return jN.apply(this, arguments)
      });
    var jN;

    function PN() {
      return PN = lB((function*(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Bt = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const rt = (new TextEncoder).encode(tt),
            Bt = new globalThis.CompressionStream("gzip"),
            St = Bt.writable.getWriter(),
            Nt = St.write(rt).then((() => St.close())).catch((kt = lB((function*(tt) {
              try {
                yield St.abort(tt)
              } catch (tt) {}
              throw tt
            })), function(tt) {
              return kt.apply(this, arguments)
            })),
            gt = new Response(Bt.readable).blob(),
            [Lt] = yield Promise.all([gt, Nt]);
          return yield ON(Lt, rt), Lt
        } catch (tt) {
          if (null == Bt ? void 0 : Bt.rethrow) throw tt;
          return rt && console.error("Failed to gzip compress data", tt), null
        }
        var kt
      })), PN.apply(this, arguments)
    }

    function cN(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if ({}.hasOwnProperty.call(tt, kt)) {
            if (rt.includes(kt)) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; Nt.length > kt; kt++) rt.includes(Bt = Nt[kt]) || {}.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }
    const bN = "[redacted]",
      mN = /^[A-Za-z0-9+/\n\r]+=*$/,
      yN = /^[A-Za-z0-9_-]+={0,2}$/,
      FN = /[-_]/,
      pN = /^data:[^,\s]*;base64,/i,
      aN = /^[A-Za-z0-9+/_-]+={0,2}$/,
      sN = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      CN = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      VN = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      TN = /[\s<>"]/,
      uN = new RegExp(VN.source, "i"),
      JN = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      AN = new RegExp(`^${JN.source}`, "i"),
      qN = new RegExp(JN.source, "gi"),
      zN = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      lN = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      oN = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      eN = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      HN = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      vN = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      IN = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      GN = /\b\d(?:[ ./-]?\d){12,}\b/g,
      RN = /\d+/g,
      EN = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      tg = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function rg(tt) {
      return function(tt) {
        return CN.test(tt)
      }(tt) || zN.test(tt) || lN.test(tt)
    }

    function Bg(tt) {
      return tt.split("&", 129).length > 128
    }

    function kg(tt, rt, Bt) {
      return rg(tt) || rt.includes(";") && function(tt) {
        return tt.split(";").some((tt => rg(tt.split("=", 1)[0])))
      }(rt) ? bN : uN.test(rt) ? Bt ? Dg(rt, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : bN : rt
    }

    function Sg(tt, rt) {
      const Bt = new URLSearchParams;
      let kt = !1,
        St = !1;
      for (const [Nt, gt] of new URLSearchParams(tt)) {
        const tt = dg(Nt),
          Lt = dg(gt);
        kt || (kt = tt !== Nt || Lt !== gt);
        const Yt = kg(tt, Lt, rt);
        kt || (kt = Yt !== Lt), St = rg(tt) || Yt !== Lt, Bt.append(tt, Yt)
      }
      return {
        changed: kt,
        lastFieldSensitive: St,
        serialized: Bt.toString()
      }
    }

    function Ng(tt, rt) {
      if (!tt.includes("=")) return {
        value: gg(tt, rt),
        lastFieldSensitive: !1
      };
      const Bt = Sg(tt, rt);
      return {
        value: Bt.changed ? Bt.serialized : tt,
        lastFieldSensitive: Bt.lastFieldSensitive
      }
    }

    function gg(tt, rt) {
      return rt ? Dg(tt, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : uN.test(tt) ? bN : tt
    }

    function Lg(tt, rt, Bt) {
      return "#" === tt ? !rt.fragment && (rt.fragment = !0) : "?" === tt && (rt.fragment ? "=" !== Bt && !rt.fragmentQuery && (rt.fragmentQuery = !0) : !rt.query && (rt.query = !0))
    }

    function Yg(tt, rt) {
      var Bt;
      if (tt.length > 8192 && AN.test(tt)) return bN;
      const {
        address: kt,
        suffix: St
      } = rt.stripPunctuation ? function(tt) {
        let rt = tt.length;
        for (; rt > 0 && ".,;:!?)]}'".includes(tt[rt - 1]);) rt--;
        return {
          address: tt.slice(0, rt),
          suffix: tt.slice(rt)
        }
      }(tt) : {
        address: tt,
        suffix: ""
      };
      let Nt;
      try {
        Nt = new URL(kt)
      } catch (tt) {
        return bN + St
      }
      const gt = Nt.search.slice(1),
        Lt = "" !== Nt.hash,
        Yt = function(tt) {
          const rt = tt.slice(1),
            Bt = rt.indexOf("?");
          return 0 > Bt ? {
            head: rt,
            tail: null
          } : {
            head: rt.slice(0, Bt),
            tail: rt.slice(Bt + 1)
          }
        }(Nt.hash);
      if (Bg(gt) || Bg(Yt.head) || Bg(null !== (Bt = Yt.tail) && void 0 !== Bt ? Bt : "")) return bN + St;
      let Dt = !1;
      (Nt.username || Nt.password) && (Nt.username = bN, Nt.password = "", Dt = !0);
      const dt = Sg(gt, rt.allowNestedUrls);
      dt.changed && (Nt.search = dt.serialized, Dt = !0);
      const xt = Ng(Yt.head, rt.allowNestedUrls),
        nt = null === Yt.tail ? null : (Ut = Yt.tail, xt.lastFieldSensitive ? {
          value: "" === Ut ? "" : bN,
          lastFieldSensitive: !0
        } : Ng(Ut, rt.allowNestedUrls));
      var Ut;
      const Mt = null === nt ? xt.value : `${xt.value}?${nt.value}`;
      Mt !== Nt.hash.slice(1) && (Nt.hash = Mt, Dt = !0);
      const it = Lt ? null != nt ? nt : xt : dt;
      return (Dt ? dg(Nt.toString()) : kt) + (it.lastFieldSensitive ? "" : St)
    }

    function Dg(tt, rt) {
      return tt.replace(VN, (Bt => function(tt, rt) {
        const Bt = function(tt) {
          if (!tt.includes("://")) return [];
          const rt = [...tt.matchAll(qN)].map((tt => tt.index)),
            Bt = [],
            kt = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let St = 0,
            Nt = !1,
            gt = "";
          for (let Lt = 0; tt.length > Lt && rt.length > St; Lt++) {
            rt[St] === Lt && (Lt > 0 && "=" !== gt && Bt.push(Lt), St++);
            const Yt = tt[Lt];
            Lg(Yt, kt, gt) ? (gt = Yt, Nt = !0) : Nt && "=&".includes(Yt) && (gt = Yt)
          }
          return Bt
        }(tt);
        if (0 === Bt.length) return Yg(tt, rt);
        let kt = "",
          St = 0;
        for (const Nt of Bt) kt += Yg(tt.slice(St, Nt), XS(XS({}, rt), {}, {
          stripPunctuation: !1
        })), St = Nt;
        return kt + Yg(tt.slice(St), rt)
      }(Bt, XS(XS({}, rt), {}, {
        stripPunctuation: rt.stripPunctuation && Bt.length !== tt.length
      }))))
    }

    function dg(tt) {
      return tt.replace(sN, bN)
    }

    function xg(tt) {
      let rt = 0,
        Bt = !1;
      for (let kt = tt.length - 1; kt >= 0; kt--) {
        let St = tt.charCodeAt(kt) - 48;
        if (0 > St || St > 9) return !1;
        Bt && (St *= 2, St > 9 && (St -= 9)), rt += St, Bt = !Bt
      }
      return rt % 10 == 0
    }

    function ng(tt) {
      const rt = [];
      for (let Nt = RN.exec(tt); null !== Nt; Nt = RN.exec(tt)) rt.push({
        digits: Nt[0],
        start: Nt.index,
        end: Nt.index + Nt[0].length
      });
      let Bt = "",
        kt = 0,
        St = 0;
      for (; rt.length > St;) {
        let Nt = "",
          gt = -1;
        for (let tt = St; rt.length > tt && (Nt += rt[tt].digits, 19 >= Nt.length); tt++) Nt.length >= 13 && xg(Nt) && (gt = tt);
        0 > gt ? St++ : (Bt += tt.slice(kt, rt[St].start) + bN, kt = rt[gt].end, St = gt + 1)
      }
      return Bt + tt.slice(kt)
    }
    const Ug = {}.propertyIsEnumerable;

    function Mg(tt, rt) {
      try {
        return fg(tt, rt, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (tt) {
        return []
      }
    }

    function ig(tt, rt, Bt, kt) {
      if (0 >= Bt.remainingNodes) return {
        stringValue: kS
      };
      if (Bt.remainingNodes--, FB(tt)) return {
        boolValue: tt
      };
      if ("bigint" == typeof tt) return function(tt, rt) {
        const Bt = tt.toString(),
          kt = BigInt("9223372036854775808");
        return tt >= kt || -kt > tt ? (null == rt || rt.debug(`Attribute ${Bt} is outside the int64 range; encoding it as a string`), {
          stringValue: Bt
        }) : {
          intValue: Bt
        }
      }(tt, rt);
      if ("number" == typeof tt) {
        if (!Number.isFinite(tt)) return {
          stringValue: String(tt)
        };
        if (Number.isInteger(tt)) {
          if (Number.isSafeInteger(tt)) return {
            intValue: String(tt)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(tt)
          };
          const Bt = BigInt(tt).toString();
          return tt >= 0x8000000000000000 || -0x8000000000000000 > tt ? (null == rt || rt.debug(`Attribute ${Bt} is outside the int64 range; encoding it as a string`), {
            stringValue: Bt
          }) : {
            intValue: Bt
          }
        }
        return {
          doubleValue: tt
        }
      }
      if ("string" == typeof tt) return {
        stringValue: NS(tt)
      };
      if ("function" == typeof tt) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof tt) return {
        stringValue: String(tt)
      };
      if ("object" == typeof tt && null !== tt) {
        if (Bt.ancestors.has(tt)) return {
          stringValue: "[Circular]"
        };
        if (kt >= 20) return {
          stringValue: kS
        };
        if (tt instanceof Date) {
          const rt = tt.getTime(),
            Bt = Number.isFinite(rt) ? tt.toISOString() : String(tt);
          return {
            stringValue: "string" == typeof Bt ? NS(Bt) : String(Bt)
          }
        }
        Bt.ancestors.add(tt);
        try {
          try {
            const St = tt.toJSON;
            if ("function" == typeof St) return ig(St.call(tt), rt, Bt, kt + 1)
          } catch (tt) {}
          return XB(tt) ? {
            arrayValue: {
              values: Wg(tt, rt, Bt, kt + 1)
            }
          } : {
            kvlistValue: {
              values: fg(tt, rt, Bt, kt + 1)
            }
          }
        } finally {
          Bt.ancestors.delete(tt)
        }
      }
      return {
        stringValue: NS(String(tt))
      }
    }

    function Wg(tt, rt, Bt, kt) {
      const St = [],
        Nt = Math.min(tt.length, 1e3);
      let gt = 0;
      for (; Nt > gt && Bt.remainingNodes > 0; gt++) try {
        const Nt = gt in tt ? tt[gt] : void 0;
        if (bB(Nt)) continue;
        St.push(ig(Nt, rt, Bt, kt))
      } catch (tt) {
        St.push({
          stringValue: SS
        })
      }
      return tt.length > gt && St.push({
        stringValue: kS
      }), St
    }

    function fg(tt, rt, Bt, kt) {
      const St = [];
      for (const Nt in tt)
        if (Ug.call(tt, Nt)) {
          if (!Nt) {
            null == rt || rt.debug("Dropping an attribute with an empty key");
            continue
          }
          if (St.length >= 1e3 || 0 >= Bt.remainingNodes) {
            null == rt || rt.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const gt = tt[Nt];
            if (cB(gt) || OB(gt)) continue;
            St.push({
              key: NS(Nt),
              value: ig(gt, rt, Bt, kt)
            })
          } catch (tt) {
            St.push({
              key: NS(Nt),
              value: {
                stringValue: SS
              }
            })
          }
        } return St
    }

    function Kg(tt, rt, Bt) {
      return XS(XS(XS(XS({}, gS({}, tt.resourceAttributes)), {}, {
        "service.name": tt.serviceName || "unknown_service"
      }, tt.environment && {
        "deployment.environment": tt.environment
      }), tt.serviceVersion && {
        "service.version": tt.serviceVersion
      }), {}, {
        "telemetry.sdk.name": rt,
        "telemetry.sdk.version": Bt
      })
    }
    const Zg = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Xg(tt, rt) {
      const Bt = gS({}, tt),
        kt = {};
      for (const St of Zg)({}).hasOwnProperty.call(Bt, St) && (kt[St] = Bt[St], delete Bt[St]);
      return [...Mg(Bt, rt), ...Mg(kt, rt)]
    }
    const Qg = {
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
      wg = {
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
      hg = wg.info;

    function Og(tt) {
      try {
        return NS(String(tt))
      } catch (tt) {
        return SS
      }
    }

    function jg(tt, rt, Bt, kt) {
      const St = tt.level || "info",
        {
          text: Nt,
          number: gt
        } = wg[St] || hg,
        Lt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(tt) + "000000"
        }(mB(kt) ? kt : void 0),
        Yt = {};
      rt.distinctId && (Yt.posthogDistinctId = rt.distinctId), rt.sessionId && (Yt.sessionId = rt.sessionId), rt.windowId && (Yt["window.id"] = rt.windowId), bB(rt.sessionStartTimestamp) || (Yt.sessionStartTimestamp = String(rt.sessionStartTimestamp)), bB(rt.lastActivityTimestamp) || (Yt.lastActivityTimestamp = String(rt.lastActivityTimestamp)), rt.currentUrl && (Yt["url.full"] = rt.currentUrl), rt.screenName && (Yt["screen.name"] = rt.screenName), rt.appState && (Yt["app.state"] = rt.appState), rt.activeFeatureFlags && rt.activeFeatureFlags.length > 0 && (Yt.feature_flags = rt.activeFeatureFlags);
      const Dt = XS({}, Yt),
        dt = tt.attributes;
      if (dt) {
        let tt = [];
        try {
          tt = Object.keys(dt)
        } catch (rt) {
          tt = []
        }
        for (const Bt of tt) {
          let tt;
          try {
            tt = dt[Bt]
          } catch (rt) {
            tt = SS
          }
          Object.defineProperty(Dt, Bt, {
            value: tt,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const xt = {
        timeUnixNano: Lt,
        observedTimeUnixNano: Lt,
        severityNumber: gt,
        severityText: Nt,
        body: {
          stringValue: Og(tt.body)
        },
        attributes: Mg(Dt, Bt)
      };
      return tt.trace_id && (xt.traceId = tt.trace_id), tt.span_id && (xt.spanId = tt.span_id), OB(tt.trace_flags) || (xt.flags = tt.trace_flags), xt
    }

    function Pg(tt, rt, Bt) {
      return Kg(tt, rt, Bt)
    }

    function cg(tt, rt, Bt, kt) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Xg(rt)
          },
          scopeLogs: [{
            scope: {
              name: Bt,
              version: kt
            },
            logRecords: tt
          }]
        }]
      }
    }
    var bg = class {
      constructor(tt) {
        this._onFire = tt, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(tt) {
        this.clear(), this._firesAt = Date.now() + tt, this._timer = MS((() => {
          this._timer = void 0, this._onFire()
        }), tt)
      }
      armNoEarlierThan(tt) {
        this._timer && Date.now() + tt <= this._firesAt || this.arm(tt)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function mg() {
      return .75 + .5 * Math.random()
    }

    function yg(tt, rt, Bt, kt) {
      const St = Math.min(Math.max(0, rt - 1), 6),
        Nt = tt * Math.pow(2, St);
      return Math.round((void 0 === kt ? Nt : Math.min(Nt, Math.max(kt, tt))) * Bt)
    }
    var Fg = class {
      constructor(tt, rt, Bt, kt, St) {
        let Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          gt = arguments.length > 6 ? arguments[6] : void 0;
        var Lt;
        this._instance = tt, this._config = rt, this._logger = Bt, this._getContext = kt, this._onReady = St, this._waitForStoragePersist = Nt, this._scopeName = gt, this._flushTimer = new bg((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new YS, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = rt.maxBufferSize, this._maxQueueSize = Math.max(null !== (Lt = rt.maxQueueSize) && void 0 !== Lt ? Lt : rt.maxBufferSize, rt.maxBufferSize), this._flushIntervalMs = rt.flushIntervalMs, this._maxBatchRecordsPerPost = rt.maxBatchRecordsPerPost, this._rateCapWindowMs = rt.rateCapWindowMs, this._maxLogsPerInterval = rt.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(DB.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(tt, rt) {
        var Bt;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == tt ? void 0 : tt.body)) return;
        const kt = this._runBeforeSend(tt);
        if (null === kt) return;
        if (!kt.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const St = {
          record: jg(kt, null !== (Bt = null == rt ? void 0 : rt.context) && void 0 !== Bt ? Bt : this._getContext(), this._logger, null == rt ? void 0 : rt.occurredAtMs)
        };
        this._onReady((() => this._enqueue(St)))
      }
      _runBeforeSend(tt) {
        const rt = this._config.beforeSend;
        if (!rt) return tt;
        const Bt = XB(rt) ? rt : [rt];
        let kt = tt;
        for (const St of Bt) try {
          const tt = St(kt);
          if (!tt) return this._logger.info("Log was rejected in beforeSend function"), null;
          kt = tt
        } catch (tt) {
          return this._logger.error("Error in beforeSend function for log:", tt), null
        }
        return kt
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const tt = Date.now(),
          rt = tt - this._intervalWindowStart;
        return this._rateCapWindowMs > rt && rt >= 0 || (this._intervalWindowStart = tt, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var tt = this;
        return lB((function*() {
          if (!tt._instance.isDisabled) return tt._flushPromise || (tt._flushPromise = tt._flushInner().finally((() => {
            tt._flushPromise = null
          }))), tt._flushPromise
        }))()
      }
      _flushInner() {
        var tt = this;
        return lB((function*() {
          var rt;
          tt._flushTimer.clear();
          let Bt = null !== (rt = tt._instance.getPersistedProperty(DB.LogsQueue)) && void 0 !== rt ? rt : [];
          if (0 === Bt.length) return;
          const kt = Bt.length;
          let St = 0;
          for (; Bt.length > 0 && kt > St;) {
            var Nt, gt;
            const rt = tt._queueGeneration;
            tt._evictedSinceAdvance = 0;
            const kt = Math.min(Bt.length, tt._maxBatchRecordsPerPost),
              Lt = Bt.slice(0, kt),
              Yt = cg(Lt.map((tt => tt.record)), tt._buildResourceAttributes(), null !== (Nt = tt._scopeName) && void 0 !== Nt ? Nt : tt._instance.getLibraryId(), tt._instance.getLibraryVersion()),
              Dt = yield tt._instance._sendLogsBatch(Yt);
            if (tt._queueGeneration !== rt) return;
            if ("too-large" === Dt.kind && Lt.length > 1) tt._maxBatchRecordsPerPost = Math.max(1, Math.floor(Lt.length / 2)), tt._logger.warn(`Logs batch of size ${Lt.length} was too large for the ingestion endpoint, reducing batch size to ${tt._maxBatchRecordsPerPost}`);
            else {
              if (tt._retryAfter.record(Dt), tt._flushTimer.pending && tt._flushTimer.arm(Math.max(tt._flushIntervalMs, tt._retryAfter.remainingMs())), "retry-later" === Dt.kind) throw Dt.error;
              if ("too-large" === Dt.kind ? tt._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Dt.kind && tt._config.maxBatchRecordsPerPost > tt._maxBatchRecordsPerPost && (tt._maxBatchRecordsPerPost = Math.min(tt._config.maxBatchRecordsPerPost, tt._maxBatchRecordsPerPost + 1)), yield tt._persistQueueAdvance(Lt.length), Bt = null !== (gt = tt._instance.getPersistedProperty(DB.LogsQueue)) && void 0 !== gt ? gt : [], St += Lt.length, "fatal" === Dt.kind) throw Dt.error
            }
          }
        }))()
      }
      _persistQueueAdvance(tt) {
        var rt = this;
        return lB((function*() {
          var Bt;
          const kt = Math.max(0, tt - rt._evictedSinceAdvance),
            St = null !== (Bt = rt._instance.getPersistedProperty(DB.LogsQueue)) && void 0 !== Bt ? Bt : [];
          rt._instance.setPersistedProperty(DB.LogsQueue, St.slice(kt)), yield rt._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Pg(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(tt) {
        var rt;
        if (this._instance.optedOut) return;
        const Bt = null !== (rt = this._instance.getPersistedProperty(DB.LogsQueue)) && void 0 !== rt ? rt : [];
        this._maxQueueSize > Bt.length || (Bt.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Bt.push(tt), this._instance.setPersistedProperty(DB.LogsQueue, Bt), this._maxBufferSize > Bt.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(yg(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const tt = this._instance.getPersistedProperty(DB.LogsQueue);
        return !!tt && tt.length > 0
      }
      shutdown(tt) {
        var rt = this;
        return lB((function*() {
          rt._flushTimer.clear();
          const Bt = rt.flush().catch((() => {}));
          void 0 !== tt ? yield iS(Bt, tt): yield Bt
        }))()
      }
      flushWithTimeout(tt) {
        var rt = this;
        return lB((function*() {
          const Bt = rt.flush();
          yield iS(Bt, tt, (() => {
            Bt.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (tt => {
          this._consecutiveFlushFailures++, this._flushJitter = mg(), this._logger.error("PostHog logs flush failed:", tt)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const pg = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function ag(tt) {
      return String(tt) + "000000"
    }

    function sg(tt, rt, Bt, kt) {
      let St = "";
      return kt && (St = Object.keys(kt).sort().map((tt => `${JSON.stringify(tt)}:${JSON.stringify(kt[tt])}`)).join(",")), `${tt}\0${rt}\0${null!=Bt?Bt:""}\0${St}`
    }
    var Cg = class {
      constructor(tt, rt, Bt) {
        this._instance = tt, this._config = rt, this._logger = Bt, this._series = new Map, this._flushTimer = new bg((() => this.flush().catch((tt => {
          this._logger.error("Metrics flush failed:", tt)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new YS, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Bt = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: tt,
          type: "count",
          value: rt,
          unit: null == Bt ? void 0 : Bt.unit,
          attributes: null == Bt ? void 0 : Bt.attributes
        })
      }
      gauge(tt, rt, Bt) {
        this._capture({
          name: tt,
          type: "gauge",
          value: rt,
          unit: null == Bt ? void 0 : Bt.unit,
          attributes: null == Bt ? void 0 : Bt.attributes
        })
      }
      histogram(tt, rt, Bt) {
        this._capture({
          name: tt,
          type: "histogram",
          value: rt,
          unit: null == Bt ? void 0 : Bt.unit,
          attributes: null == Bt ? void 0 : Bt.attributes
        })
      }
      flush() {
        var tt = this;
        const rt = this._flushPromise,
          Bt = function() {
            var Bt = lB((function*() {
              rt && (yield rt.catch((() => {}))), yield tt._doFlush()
            }));
            return function() {
              return Bt.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Bt && (this._flushPromise = null)
          }));
        return this._flushPromise = Bt, Bt
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const tt = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(tt)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(tt) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const rt = this._runBeforeSend(tt);
        if (null === rt) return;
        if (!rt.name || "string" != typeof rt.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof rt.value || !Number.isFinite(rt.value)) return void this._logger.warn(`Dropping metric '${rt.name}': value must be a finite number`);
        if ("count" === rt.type && 0 > rt.value) return void this._logger.warn(`Dropping count '${rt.name}': counters are monotonic, value must be >= 0`);
        let Bt, kt;
        try {
          Bt = rt.attributes ? XS({}, rt.attributes) : void 0, kt = sg(rt.type, rt.name, rt.unit, Bt)
        } catch (tt) {
          return void this._logger.warn(`Dropping metric '${rt.name}': attributes could not be serialized`, tt)
        }
        let St = this._series.get(kt);
        if (!St) {
          if (!this._admitNewSeries()) return;
          St = {
            name: rt.name,
            type: rt.type,
            unit: rt.unit,
            attributes: Bt,
            windowStartMs: Date.now()
          }, this._series.set(kt, St)
        }
        const Nt = this._typeByName.get(rt.name);
        void 0 === Nt ? this._typeByName.set(rt.name, rt.type) : Nt === rt.type || this._typeCollisionWarned.has(rt.name) || (this._typeCollisionWarned.add(rt.name), this._logger.warn(`Metric name '${rt.name}' is already used as a ${Nt}; recording it as a ${rt.type} too will blend both series in charts. Use a distinct name.`)), this._fold(St, rt.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(tt, rt) {
        switch (tt.type) {
          case "count":
            var Bt;
            tt.total = (null !== (Bt = tt.total) && void 0 !== Bt ? Bt : 0) + rt;
            break;
          case "gauge":
            tt.last = rt;
            break;
          case "histogram": {
            tt.hist || (tt.hist = {
              count: 0,
              sum: 0,
              min: rt,
              max: rt,
              bucketCounts: new Array(pg.length + 1).fill(0)
            });
            const Bt = tt.hist;
            Bt.count += 1, Bt.sum += rt, Bt.min = Math.min(Bt.min, rt), Bt.max = Math.max(Bt.max, rt), Bt.bucketCounts[function(tt, rt) {
              for (let Bt = 0; rt.length > Bt; Bt++)
                if (rt[Bt] >= tt) return Bt;
              return rt.length
            }(rt, pg)] += 1;
            break
          }
        }
      }
      _runBeforeSend(tt) {
        const rt = this._config.beforeSend;
        if (!rt) return tt;
        const Bt = XB(rt) ? rt : [rt];
        let kt = tt;
        for (const St of Bt) try {
          const tt = St(kt);
          if (!tt) return this._logger.info("Metric was rejected in beforeSend function"), null;
          kt = tt
        } catch (tt) {
          return this._logger.error("Error in beforeSend function for metric:", tt), null
        }
        return kt
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(yg(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var tt = this;
        return lB((function*() {
          if (tt._flushTimer.clear(), 0 === tt._series.size) return;
          const rt = tt._series;
          tt._series = new Map, tt._seriesCapWarned = !1, tt._typeByName = new Map, tt._typeCollisionWarned = new Set;
          const Bt = tt._generation,
            kt = yield tt._instance._sendMetricsBatch(tt._buildPayload(rt));
          if (Bt === tt._generation) switch (tt._retryAfter.record(kt), "retry-later" === kt.kind ? (tt._consecutiveFlushFailures++, tt._flushJitter = mg()) : (tt._consecutiveFlushFailures = 0, tt._flushJitter = 1), tt._flushTimer.pending && tt._flushTimer.arm(tt._nextFlushDelay()), kt.kind) {
            case "ok":
              return;
            case "retry-later":
              return tt._mergeWindowBack(rt), void tt._flushTimer.armNoEarlierThan(tt._nextFlushDelay());
            case "too-large":
              return void tt._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void tt._logger.error("Failed to send metrics batch:", kt.error)
          }
        }))()
      }
      _buildPayload(tt) {
        return rt = this._buildMetrics(tt), Bt = function(tt, rt, Bt) {
          return Kg(tt, rt, Bt)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), kt = this._instance.getLibraryId(), St = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Xg(Bt)
            },
            scopeMetrics: [{
              scope: {
                name: kt,
                version: St
              },
              metrics: rt
            }]
          }]
        };
        var rt, Bt, kt, St
      }
      _buildMetrics(tt) {
        const rt = ag(Date.now()),
          Bt = new Map;
        for (const gt of tt.values()) {
          var kt;
          const tt = sg(gt.type, gt.name, gt.unit, void 0);
          let Lt = Bt.get(tt);
          Lt || (Lt = XS({
            name: gt.name
          }, gt.unit && {
            unit: gt.unit
          }), "count" === gt.type ? Lt.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === gt.type ? Lt.gauge = {
            dataPoints: []
          } : Lt.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Bt.set(tt, Lt));
          const Yt = Mg(null !== (kt = gt.attributes) && void 0 !== kt ? kt : {}, this._logger),
            Dt = ag(gt.windowStartMs);
          if ("count" === gt.type) {
            var St;
            const tt = {
              attributes: Yt,
              startTimeUnixNano: Dt,
              timeUnixNano: rt,
              asDouble: null !== (St = gt.total) && void 0 !== St ? St : 0
            };
            Lt.sum.dataPoints.push(tt)
          } else if ("gauge" === gt.type) {
            var Nt;
            const tt = {
              attributes: Yt,
              timeUnixNano: rt,
              asDouble: null !== (Nt = gt.last) && void 0 !== Nt ? Nt : 0
            };
            Lt.gauge.dataPoints.push(tt)
          } else gt.hist && Lt.histogram.dataPoints.push({
            attributes: Yt,
            startTimeUnixNano: Dt,
            timeUnixNano: rt,
            count: gt.hist.count,
            sum: gt.hist.sum,
            min: gt.hist.min,
            max: gt.hist.max,
            bucketCounts: gt.hist.bucketCounts,
            explicitBounds: pg
          })
        }
        return Array.from(Bt.values())
      }
      _mergeWindowBack(tt) {
        for (const [kt, St] of tt) {
          const tt = this._series.get(kt);
          if (tt) switch (tt.windowStartMs = Math.min(tt.windowStartMs, St.windowStartMs), tt.type) {
            case "count":
              var rt, Bt;
              tt.total = (null !== (rt = tt.total) && void 0 !== rt ? rt : 0) + (null !== (Bt = St.total) && void 0 !== Bt ? Bt : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (St.hist)
                if (tt.hist) {
                  tt.hist.count += St.hist.count, tt.hist.sum += St.hist.sum, tt.hist.min = Math.min(tt.hist.min, St.hist.min), tt.hist.max = Math.max(tt.hist.max, St.hist.max);
                  for (let rt = 0; tt.hist.bucketCounts.length > rt; rt++) tt.hist.bucketCounts[rt] += St.hist.bucketCounts[rt]
                } else tt.hist = St.hist
          } else this._admitNewSeries() && this._series.set(kt, St)
        }
      }
    };
    const Vg = function(tt) {
        let {
          debugEnabled: rt
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = {
          _log(Bt) {
            let kt;
            try {
              kt = typeof window > "u" ? void 0 : window
            } catch (tt) {
              return
            }
            for (var Nt = arguments.length, gt = new Array(Nt > 1 ? Nt - 1 : 0), Lt = 1; Lt < Nt; Lt++) gt[Lt - 1] = arguments[Lt];
            kt && (St.DEBUG || kt.POSTHOG_DEBUG || rt) && !OB(kt.console) && kt.console && ("__rrweb_original__" in kt.console[Bt] ? kt.console[Bt].__rrweb_original__ : kt.console[Bt])(tt, ...gt)
          },
          debug() {
            for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
            Bt._log("debug", ...rt)
          },
          info() {
            for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
            Bt._log("log", ...rt)
          },
          warn() {
            for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
            Bt._log("warn", ...rt)
          },
          error() {
            for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
            Bt._log("error", ...rt)
          },
          critical() {
            for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
            console.error(tt, ...Bt)
          },
          uninitializedWarning(tt) {
            Bt.error(`You must initialize PostHog before calling ${tt}`)
          },
          createLogger: (rt, Bt) => Vg(`${tt} ${rt}`, Bt)
        };
        return Bt
      },
      Tg = Vg("[PostHog.js]"),
      ug = Tg.createLogger;

    function Jg(tt, rt) {
      XB(tt) && tt.forEach(rt)
    }

    function Ag(tt, rt) {
      if (!bB(tt))
        if (XB(tt)) tt.forEach(rt);
        else if ((tt => tt instanceof FormData)(tt)) tt.forEach(((tt, Bt) => rt(tt, Bt)));
      else
        for (const Bt in tt) KB.call(tt, Bt) && rt(tt[Bt], Bt)
    }
    const qg = function(tt) {
      for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
      for (const St of Bt)
        for (const rt in St) void 0 !== St[rt] && (tt[rt] = St[rt]);
      return tt
    };

    function zg(tt) {
      const rt = Object.keys(tt);
      let Bt = rt.length;
      const kt = new Array(Bt);
      for (; Bt--;) kt[Bt] = [rt[Bt], tt[rt[Bt]]];
      return kt
    }
    const lg = function(tt) {
        return function() {
          try {
            for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
            return tt.apply(this, Bt)
          } catch (tt) {
            Tg.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Tg.critical(tt)
          }
        }
      },
      og = function(tt) {
        const rt = {};
        return Ag(tt, (function(tt, Bt) {
          (jB(tt) && tt.length > 0 || mB(tt)) && (rt[Bt] = tt)
        })), rt
      };

    function eg(tt) {
      const rt = XS({}, tt);
      for (const Bt of ["name", "message", "stack", "cause", "errors"]) try {
        Bt in tt && (rt[Bt] = tt[Bt])
      } catch (tt) {}
      return rt
    }
    const Hg = ["herokuapp.com", "vercel.app", "netlify.app"];

    function vg(tt) {
      const rt = null == tt ? void 0 : tt.hostname;
      if (!jB(rt)) return !1;
      const Bt = rt.split(".").slice(-2).join(".");
      for (const kt of Hg)
        if (Bt === kt) return !1;
      return !0
    }

    function Ig(tt, rt, Bt, kt) {
      const {
        capture: St = !1,
        passive: Nt = !0
      } = null != kt ? kt : {};
      null == tt || tt.addEventListener(rt, Bt, {
        capture: St,
        passive: Nt
      })
    }

    function Gg(tt) {
      return "ph_toolbar_internal" === tt.name
    }
    const Rg = tt => {
      if (tB) {
        try {
          const rt = tt + "=",
            Bt = tB.cookie.split(";").filter((tt => tt.length));
          for (let tt = 0; Bt.length > tt; tt++) {
            let kt = Bt[tt];
            for (;
              " " == kt.charAt(0);) kt = kt.substring(1, kt.length);
            if (0 === kt.indexOf(rt)) return decodeURIComponent(kt.substring(rt.length, kt.length))
          }
        } catch (tt) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(tt) {
      return 0 > tt ? Math.ceil(tt) : Math.floor(tt)
    }), Number.isInteger || (Number.isInteger = function(tt) {
      return mB(tt) && isFinite(tt) && Math.floor(tt) === tt
    });
    var Eg = class tt {
        constructor(tt) {
          if (this.bytes = tt, 16 !== tt.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(rt, Bt, kt, St) {
          if (!Number.isInteger(rt) || !Number.isInteger(Bt) || !Number.isInteger(kt) || !Number.isInteger(St) || 0 > rt || 0 > Bt || 0 > kt || 0 > St || rt > 0xffffffffffff || Bt > 4095 || kt > 1073741823 || St > 4294967295) throw new RangeError("invalid field value");
          const Nt = new Uint8Array(16);
          return Nt[0] = rt / Math.pow(2, 40), Nt[1] = rt / Math.pow(2, 32), Nt[2] = rt / Math.pow(2, 24), Nt[3] = rt / Math.pow(2, 16), Nt[4] = rt / 256, Nt[5] = rt, Nt[6] = 112 | Bt >>> 8, Nt[7] = Bt, Nt[8] = 128 | kt >>> 24, Nt[9] = kt >>> 16, Nt[10] = kt >>> 8, Nt[11] = kt, Nt[12] = St >>> 24, Nt[13] = St >>> 16, Nt[14] = St >>> 8, Nt[15] = St, new tt(Nt)
        }
        toString() {
          let tt = "";
          for (let rt = 0; this.bytes.length > rt; rt++) tt = tt + (this.bytes[rt] >>> 4).toString(16) + (15 & this.bytes[rt]).toString(16), 3 !== rt && 5 !== rt && 7 !== rt && 9 !== rt || (tt += "-");
          if (36 !== tt.length) throw new Error("Invalid UUIDv7 was generated");
          return tt
        }
        clone() {
          return new tt(this.bytes.slice(0))
        }
        equals(tt) {
          return 0 === this.compareTo(tt)
        }
        compareTo(tt) {
          for (let rt = 0; 16 > rt; rt++) {
            const Bt = this.bytes[rt] - tt.bytes[rt];
            if (0 !== Bt) return Math.sign(Bt)
          }
          return 0
        }
      },
      tL = class {
        generate() {
          const tt = this.generateOrAbort();
          if (!OB(tt)) return tt;
          {
            this._timestamp = 0;
            const tt = this.generateOrAbort();
            if (OB(tt)) throw new Error("Could not generate UUID after timestamp reset");
            return tt
          }
        }
        generateOrAbort() {
          const tt = (() => {
            const tt = Date.now();
            return mB(tt) && isFinite(tt) ? Math.min(Math.max(Math.floor(tt), 0), 0xffffffffffff) : 0
          })();
          if (tt > this._timestamp) this._timestamp = tt, this._resetCounter();
          else {
            if (this._timestamp >= tt + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Eg.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new BL
        }
      };
    let rL = tt => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let rt = 0; tt.length > rt; rt++) tt[rt] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return tt
    };
    Gr && !OB(Gr.crypto) && crypto.getRandomValues && (rL = tt => crypto.getRandomValues(tt));
    var BL = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (rL(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let kL;
    const SL = () => NL().toString(),
      NL = () => (kL || (kL = new tL)).generate();
    let gL = "";
    const LL = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let YL = null;
    const DL = {
      _is_supported() {
        if (!cB(YL)) return YL;
        if (YL = !1, tB) try {
          const tt = `__ph_cookie_support_${SL()}`;
          DL._set(tt, "xyz"), YL = '"xyz"' === Rg(tt), DL._remove(tt)
        } catch (kt) {
          YL = !1
        }
        return YL
      },
      _error(tt) {
        Tg.error("cookieStore error: " + tt)
      },
      _get: Rg,
      _parse(tt) {
        let rt;
        try {
          rt = JSON.parse(DL._get(tt)) || {}
        } catch (tt) {}
        return rt
      },
      _set(tt, rt, Bt, kt, St) {
        if (!tB) return !1;
        try {
          let Nt = "",
            gt = "";
          const Lt = function(tt, rt) {
            if (rt) {
              let rt = function(tt) {
                let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tB;
                if (gL) return gL;
                if (!rt) return "";
                if (["localhost", "127.0.0.1"].includes(tt)) return "";
                const Bt = tt.split(".");
                let kt = Math.min(Bt.length, 8);
                const St = "dmn_chk_" + SL();
                for (; !gL && kt--;) {
                  const tt = Bt.slice(kt).join("."),
                    Nt = St + "=1;domain=." + tt + ";path=/";
                  rt.cookie = Nt + ";max-age=3", rt.cookie.includes(St) && (rt.cookie = Nt + ";max-age=0", gL = tt)
                }
                return gL
              }(tt);
              if (!rt) {
                const Bt = (tt => {
                  const rt = tt.match(LL);
                  return rt ? rt[0] : ""
                })(tt);
                Bt !== rt && Tg.info("Warning: cookie subdomain discovery mismatch", Bt, rt), rt = Bt
              }
              return rt ? "; domain=." + rt : ""
            }
            return ""
          }(tB.location.hostname, kt);
          if (Bt) {
            const tt = new Date;
            tt.setTime(tt.getTime() + 864e5 * Bt), Nt = "; expires=" + tt.toUTCString()
          }
          St && (gt = "; secure");
          const Yt = tt + "=" + encodeURIComponent(JSON.stringify(rt)) + Nt + "; SameSite=Lax; path=/" + Lt + gt;
          return Yt.length > 3686.4 && Tg.warn("cookieStore warning: large cookie, len=" + Yt.length), tB.cookie = Yt, !0
        } catch (tt) {
          return !1
        }
      },
      _remove(tt, rt) {
        if ((null == tB ? void 0 : tB.cookie) && (!rt || !cB(Rg(tt)))) try {
          DL._set(tt, "", -1, rt)
        } catch (tt) {
          return
        }
      }
    };
    let dL = null;
    const xL = {
        _is_supported() {
          if (!cB(dL)) return dL;
          let tt = !0;
          if (OB(Gr)) tt = !1;
          else try {
            const rt = "__mplssupport__";
            xL._set(rt, "xyz"), '"xyz"' !== xL._get(rt) && (tt = !1), xL._remove(rt)
          } catch (St) {
            tt = !1
          }
          return tt || Tg.error("localStorage unsupported; falling back to cookie store"), dL = tt, tt
        },
        _error(tt) {
          Tg.error("localStorage error: " + tt)
        },
        _get(tt) {
          try {
            return null == Gr ? void 0 : Gr.localStorage.getItem(tt)
          } catch (tt) {
            xL._error(tt)
          }
          return null
        },
        _parse(tt) {
          try {
            return JSON.parse(xL._get(tt)) || {}
          } catch (tt) {}
          return null
        },
        _set(tt, rt) {
          try {
            return null == Gr || Gr.localStorage.setItem(tt, JSON.stringify(rt)), !0
          } catch (tt) {
            xL._error(tt)
          }
          return !1
        },
        _remove(tt) {
          try {
            null == Gr || Gr.localStorage.removeItem(tt)
          } catch (tt) {
            xL._error(tt)
          }
        }
      },
      nL = [it, Lt, Ut, Yt, Kt, xt, dt, Dt, Wt],
      UL = [Ot, ht, Et, tr, jr, Or, mt, Zr],
      ML = tt => tt + "_cpm",
      iL = ["__proto__", "constructor", "prototype"],
      WL = tt => {
        if (!wB(tt)) return {};
        const rt = {};
        return Object.keys(tt).forEach((Bt => {
          -1 === iL.indexOf(Bt) && (rt[Bt] = tt[Bt])
        })), rt
      },
      fL = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Bt = {};
        return [...UL, ...rt].forEach((rt => {
          const kt = tt[rt];
          OB(kt) || cB(kt) || "" === kt || (Bt[rt] = kt)
        })), Bt
      },
      KL = tt => {
        let rt = 5381,
          Bt = 2166136261;
        for (let kt = 0; tt.length > kt; kt++) {
          const St = tt.charCodeAt(kt);
          rt = 33 * rt ^ St, Bt = Math.imul(Bt ^ St, 16777619)
        }
        return tt.length.toString(36) + "." + (rt >>> 0).toString(36) + "." + (Bt >>> 0).toString(36)
      },
      ZL = (tt, rt) => ({
        p: rt,
        f: KL(JSON.stringify(tt))
      }),
      XL = (tt, rt) => {
        if (!rt) return {
          properties: [],
          isValid: !1
        };
        try {
          const Bt = DL._parse(ML(tt)),
            kt = (null == Bt ? void 0 : Bt.f) === KL(rt) && XB(Bt.p);
          return {
            properties: kt ? Bt.p : [],
            isValid: kt
          }
        } catch (tt) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      QL = (tt, rt) => rt + "|" + (DL._get(ML(tt)) || ""),
      wL = {},
      hL = {
        _is_supported: () => !0,
        _error(tt) {
          Tg.error("memoryStorage error: " + tt)
        },
        _get: tt => tt in wL ? wL[tt] : null,
        _parse: tt => tt in wL ? wL[tt] : null,
        _set: (tt, rt) => (wL[tt] = rt, !0),
        _remove(tt) {
          delete wL[tt]
        }
      };
    let OL = null;
    const jL = {
      _is_supported() {
        if (!cB(OL)) return OL;
        if (OL = !0, OB(Gr)) OL = !1;
        else try {
          const tt = "__support__";
          jL._set(tt, "xyz"), '"xyz"' !== jL._get(tt) && (OL = !1), jL._remove(tt)
        } catch (kt) {
          OL = !1
        }
        return OL
      },
      _error(tt) {
        Tg.error("sessionStorage error: ", tt)
      },
      _get(tt) {
        try {
          return null == Gr ? void 0 : Gr.sessionStorage.getItem(tt)
        } catch (tt) {
          jL._error(tt)
        }
        return null
      },
      _parse(tt) {
        try {
          return JSON.parse(jL._get(tt)) || null
        } catch (tt) {}
        return null
      },
      _set(tt, rt) {
        try {
          return null == Gr || Gr.sessionStorage.setItem(tt, JSON.stringify(rt)), !0
        } catch (tt) {
          jL._error(tt)
        }
        return !1
      },
      _remove(tt) {
        try {
          null == Gr || Gr.sessionStorage.removeItem(tt)
        } catch (tt) {
          jL._error(tt)
        }
      }
    };
    var PL = class {
      constructor(tt) {
        this._instance = tt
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
      optInOut(tt) {
        this.NBt._set(this._storageKey, tt ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.NBt._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: tt,
          opt_out_capturing_cookie_prefix: rt,
          consent_persistence_name: Bt
        } = this._instance.config;
        return Bt || (rt ? rt + tt : "__ph_opt_in_out_" + tt)
      }
      get _storedConsent() {
        const tt = this.NBt._get(this._storageKey);
        return AB(tt) ? 1 : UB(qB, tt) ? 0 : -1
      }
      get NBt() {
        const tt = this._config.opt_out_capturing_persistence_type,
          rt = "localStorage" === tt ? xL : DL,
          Bt = rt._is_supported() ? rt : hL;
        if (!this._persistentStore || this._persistentStore !== Bt) {
          this._persistentStore = Bt;
          const rt = "localStorage" === tt ? DL : xL;
          rt._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(AB(rt._get(this._storageKey))), rt._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Er ? void 0 : Er.doNotTrack, null == Er ? void 0 : Er.msDoNotTrack, YB.doNotTrack, null == Er ? void 0 : Er.globalPrivacyControl].some((tt => AB(tt)))
      }
    };

    function cL(tt, rt) {
      var Bt;
      const kt = null == tt || null === (Bt = tt.config) || void 0 === Bt ? void 0 : Bt.get_current_url;
      if (!QB(kt)) return rt;
      try {
        const tt = kt(rt);
        return jB(tt) && tt ? tt : rt
      } catch (tt) {
        return Tg.error("Error in get_current_url, falling back to window.location.href", tt), rt
      }
    }

    function bL(tt) {
      var rt;
      return tt instanceof Element && ("__POSTHOG_TOOLBAR__" === tt.id || !!(null === (rt = tt.closest) || void 0 === rt ? void 0 : rt.call(tt, ".toolbar-global-fade-container")))
    }

    function mL(tt) {
      return !!tt && 1 === tt.nodeType
    }

    function yL(tt, rt) {
      return !!tt && !!tt.tagName && tt.tagName.toLowerCase() === rt.toLowerCase()
    }

    function FL(tt) {
      return !!tt && 3 === tt.nodeType
    }

    function pL(tt) {
      return !!tt && 11 === tt.nodeType && mL(tt.host)
    }

    function aL(tt) {
      return tt ? MB(tt).split(/\s+/) : []
    }

    function sL(tt, rt) {
      const Bt = function(tt) {
        var rt;
        const Bt = null == Gr || null === (rt = Gr.location) || void 0 === rt ? void 0 : rt.href;
        return OB(Bt) ? void 0 : cL(tt, Bt)
      }(rt);
      return !!(Bt && tt && tt.some((tt => Bt.match(tt))))
    }

    function CL(tt) {
      let rt = "";
      switch (typeof tt.className) {
        case "string":
          rt = tt.className;
          break;
        case "object":
          rt = (tt.className && "baseVal" in tt.className ? tt.className.baseVal : null) || tt.getAttribute("class") || "";
          break;
        default:
          rt = ""
      }
      return aL(rt)
    }

    function VL(tt) {
      return bB(tt) ? null : MB(tt).split(/(\s+)/).filter((tt => MY(tt))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function TL(tt) {
      let rt = "";
      return NY(tt) && !gY(tt) && tt.childNodes && tt.childNodes.length && Ag(tt.childNodes, (function(tt) {
        var Bt;
        FL(tt) && tt.textContent && (rt += null !== (Bt = VL(tt.textContent)) && void 0 !== Bt ? Bt : "")
      })), MB(rt)
    }

    function uL(tt) {
      var rt;
      return OB(tt.target) ? tt.srcElement || null : (null === (rt = tt.target) || void 0 === rt ? void 0 : rt.shadowRoot) ? tt.composedPath()[0] || null : tt.target || null
    }
    const JL = ["a", "button", "form", "input", "select", "textarea", "label"];

    function AL(tt, rt) {
      const Bt = tt.matches || tt.matchesSelector || tt.msMatchesSelector || tt.mozMatchesSelector || tt.webkitMatchesSelector || tt.oMatchesSelector;
      try {
        return !!Bt && Bt.call(tt, rt)
      } catch (tt) {
        return !1
      }
    }

    function qL(tt, rt) {
      if (OB(rt)) return !0;
      for (const Bt of tt)
        if (rt.some((tt => AL(Bt, tt)))) return !0;
      return !1
    }

    function zL(tt) {
      const rt = tt.parentNode;
      return !(!rt || !mL(rt)) && rt
    }
    const lL = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      oL = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      eL = [...oL, "+", "-", "\u2212", "\u2013"],
      HL = eL.length + 10,
      vL = ["button", "a", "input", "select", "textarea", "label"],
      IL = ["button", "link", "tab", "menuitem", "option"],
      GL = (tt, rt) => /[a-z0-9]/i.test(rt) ? UB(eL, rt) ? new RegExp(`\\b${rt}\\b`).test(tt) : tt.includes(rt) : tt === rt,
      RL = tt => UB(vL, tt.tagName.toLowerCase()) || UB(IL, (tt.getAttribute("role") || "").toLowerCase());

    function EL(tt) {
      let rt = "",
        Bt = "";
      const kt = tt => {
        mL(tt) && NY(tt) && !gY(tt) && (rt += ` ${TL(tt)}`, Bt = Bt || tt.getAttribute("aria-label") || "", Ag(tt.childNodes, kt))
      };
      kt(tt), rt = MB(rt.replace(/\s+/g, " "));
      const St = (MY(rt) ? rt : "").toLowerCase(),
        Nt = tt.getAttribute("aria-label") || (St ? "" : Bt);
      return {
        safeText: St,
        ariaLabel: MB(Nt).toLowerCase()
      }
    }
    const tY = [".ph-no-rageclick", ".ph-no-capture"],
      rY = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function BY(tt, rt) {
      if (!Gr || kY(tt)) return !1;
      let Bt, kt, St;
      var Nt, gt;
      if (FB(rt) ? (Bt = !!rt && tY, kt = void 0, St = !1) : (Bt = null !== (Nt = null == rt ? void 0 : rt.css_selector_ignorelist) && void 0 !== Nt ? Nt : tY, kt = null == rt ? void 0 : rt.content_ignorelist, St = null !== (gt = null == rt ? void 0 : rt.ignore_text_selection) && void 0 !== gt && gt), !1 === Bt) return !1;
      if (St && function(tt) {
          return !(!tt || !mL(tt)) && (!!yL(tt, "textarea") || (yL(tt, "input") ? UB(rY, (tt.getAttribute("type") || "").toLowerCase()) : function(tt) {
            var rt;
            if (tt.isContentEditable) return !0;
            const Bt = null === (rt = tt.getAttribute) || void 0 === rt ? void 0 : rt.call(tt, "contenteditable");
            return "true" === Bt || "" === Bt
          }(tt)))
        }(tt)) return !1;
      const {
        targetElementList: Lt
      } = SY(tt, !1);
      return !(kt && function(tt, rt) {
        let Bt, {
          safeText: kt,
          ariaLabel: St
        } = rt;
        if (!0 === tt) Bt = oL;
        else {
          if (!XB(tt)) return !1;
          if (tt.length > HL) return Tg.error(`[PostHog] content_ignorelist array cannot exceed ${HL} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Bt = tt.map((tt => tt.toLowerCase()))
        }
        return Bt.some((tt => GL(kt, tt) || GL(St, tt)))
      }(kt, function(tt, rt) {
        for (const Bt of rt)
          if (RL(Bt)) return EL(Bt);
        for (const Bt of rt) {
          try {
            if ("pointer" !== (null == Gr ? void 0 : Gr.getComputedStyle(Bt).getPropertyValue("cursor"))) break
          } catch (tt) {
            break
          }
          const rt = EL(Bt);
          if (rt.safeText || rt.ariaLabel) return rt
        }
        return EL(tt)
      }(tt, Lt)) || qL(Lt, Bt))
    }
    const kY = tt => !tt || yL(tt, "html") || !mL(tt),
      SY = (tt, rt) => {
        if (!Gr || kY(tt)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Bt = !1;
        const kt = [tt];
        let St = tt;
        for (; St.parentNode && !yL(St, "body");) {
          if (pL(St.parentNode)) {
            kt.push(St.parentNode.host), St = St.parentNode.host;
            continue
          }
          const Nt = zL(St);
          if (!Nt) break;
          if (rt || JL.indexOf(Nt.tagName.toLowerCase()) > -1) Bt = !0;
          else try {
            const tt = Gr.getComputedStyle(Nt);
            tt && "pointer" === tt.getPropertyValue("cursor") && (Bt = !0)
          } catch (tt) {}
          kt.push(Nt), St = Nt
        }
        return {
          parentIsUsefulElement: Bt,
          targetElementList: kt
        }
      };

    function NY(tt) {
      const rt = new Set;
      let Bt = 0;
      for (let Nt = tt; Nt.parentNode && !yL(Nt, "body"); Nt = Nt.parentNode) {
        if (Bt++ >= 1e3 || rt.has(Nt)) return !1;
        rt.add(Nt);
        const tt = CL(Nt);
        if (UB(tt, "ph-sensitive") || UB(tt, "ph-no-capture")) return !1
      }
      if (UB(CL(tt), "ph-include")) return !0;
      const kt = tt.type || "";
      if (jB(kt)) switch (kt.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const St = tt.name || tt.id || "";
      return !jB(St) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(St.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function gY(tt) {
      return !!(yL(tt, "input") && !["button", "checkbox", "submit", "reset"].includes(tt.type) || yL(tt, "select") || yL(tt, "textarea") || "true" === tt.getAttribute("contenteditable"))
    }
    const LY = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      YY = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      DY = [16, 15, 14, 13],
      dY = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      xY = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      nY = /[0-9A-Za-z_]/;

    function UY(tt) {
      let rt = 0,
        Bt = !1;
      for (let kt = tt.length - 1; kt >= 0; kt--) {
        let St = tt.charCodeAt(kt) - 48;
        Bt && (St *= 2, St > 9 && (St -= 9)), rt += St, Bt = !Bt
      }
      return rt % 10 == 0
    }

    function MY(tt) {
      let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (bB(tt)) return !1;
      if (jB(tt)) {
        if (tt = MB(tt), rt ? LY.test((tt || "").replace(/[- ]/g, "")) : function(tt) {
            let rt;
            for (YY.lastIndex = 0; rt = YY.exec(tt);) {
              const tt = rt[2];
              if (!tt) continue;
              const Bt = tt.replace(/[- ]/g, "");
              for (let rt = 0; Bt.length > rt; rt++)
                for (const tt of DY) {
                  const kt = rt + tt;
                  if (Bt.length >= kt) {
                    const tt = Bt.slice(rt, kt);
                    if (LY.test(tt) && UY(tt)) return !0
                  }
                }
            }
            return !1
          }(tt)) return !1;
        if (rt ? dY.test(tt) : function(tt) {
            let rt;
            for (xY.lastIndex = 0; rt = xY.exec(tt);) {
              const tt = rt[1],
                Bt = rt[3];
              if (!(tt && Bt && nY.test(tt) && nY.test(Bt))) return !0
            }
            return !1
          }(tt)) return !1
      }
      return !0
    }

    function iY(tt) {
      let rt = TL(tt);
      return rt = `${rt} ${WY(tt)}`.trim(), MY(rt) ? rt : ""
    }

    function WY(tt) {
      let rt = "";
      return tt && tt.childNodes && tt.childNodes.length && Ag(tt.childNodes, (function(tt) {
        var Bt;
        if (tt && "span" === (null === (Bt = tt.tagName) || void 0 === Bt ? void 0 : Bt.toLowerCase())) try {
          const Bt = TL(tt);
          rt = `${rt} ${Bt}`.trim(), tt.childNodes && tt.childNodes.length && (rt = `${rt} ${WY(tt)}`.trim())
        } catch (tt) {
          Tg.error("[AutoCapture]", tt)
        }
      })), rt
    }

    function fY(tt) {
      return tt.replace(/"|\\"/g, '\\"')
    }

    function KY(tt) {
      const rt = tt.attr__class;
      if (rt) return XB(rt) ? rt : aL(rt)
    }
    const ZY = ug("[Dead Clicks]"),
      XY = () => !0,
      QY = tt => {
        var rt;
        const Bt = !!(null === (rt = tt.instance.persistence) || void 0 === rt ? void 0 : rt.get_property(At)),
          kt = tt.instance.config.capture_dead_clicks;
        return FB(kt) ? kt : !!wB(kt) || Bt
      };
    var wY = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(tt, rt, Bt) {
        this.instance = tt, this.isEnabled = rt, this.onCapture = Bt, this.startIfEnabledOrStop()
      }
      onRemoteConfig(tt) {
        if (!tt.ok) return;
        const rt = tt.config;
        "captureDeadClicks" in rt && (this.instance.persistence && this.instance.persistence.register({
          [At]: rt.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(tt) {
        var rt, Bt, kt;
        (null === (rt = YB.__PosthogExtensions__) || void 0 === rt ? void 0 : rt.initDeadClicksAutocapture) ? tt(): null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (kt = Bt.loadExternalDependency) || void 0 === kt || kt.call(Bt, this.instance, "dead-clicks-autocapture", (rt => {
          rt ? ZY.error("failed to load script", rt) : tt()
        }))
      }
      _start() {
        var tt;
        if (tB) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (tt = YB.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.initDeadClicksAutocapture)) {
            const tt = wB(this.instance.config.capture_dead_clicks) ? XS({}, this.instance.config.capture_dead_clicks) : {};
            tt.__onCapture = this.onCapture, this.onCapture && (tt.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = YB.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, tt), this._lazyLoadedDeadClicksAutocapture.start(tB), ZY.info("starting...")
          }
        } else ZY.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, ZY.info("stopping..."))
      }
    };
    const hY = ug("[SegmentIntegration]");

    function OY(tt, rt) {
      let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const kt = tt.config.segment;
      if (!kt) return rt();
      const {
        analytics: St,
        filterProperties: Nt
      } = (tt => QB(tt.register))(gt = kt) ? {
        analytics: gt
      } : gt;
      var gt;
      ! function(tt, rt, Bt, kt) {
        const St = rt => {
            const St = () => rt.anonymousId() || SL();
            tt.config.get_device_id = St, kt && rt.id() && (tt.register({
              distinct_id: rt.id(),
              $device_id: St()
            }), tt.persistence.set_property(Zr, zr)), Bt(kt ? void 0 : rt.anonymousId() || void 0)
          },
          Nt = rt.user();
        "then" in Nt && QB(Nt.then) ? Nt.then(St) : St(Nt)
      }(tt, St, (Bt => {
        St.register(function(tt, rt) {
          let {
            filterProperties: Bt
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || hY.warn("This browser does not have Promise support, and can not use the segment integration");
          const kt = (kt, St) => {
            if (!St) return kt;
            const Nt = !!rt && kt.event.anonymousId === rt && !kt.event.userId;
            Nt || kt.event.userId || kt.event.anonymousId === tt.get_distinct_id() || (hY.info("No userId set, resetting PostHog"), tt.reset()), Nt || (rt = void 0), kt.event.userId && kt.event.userId !== tt.get_distinct_id() && (hY.info("UserId set, identifying with PostHog"), tt.identify(kt.event.userId));
            let gt = tt.calculateEventProperties(St, kt.event.properties);
            if (!bB(Bt)) {
              const tt = kt.event.properties || {},
                rt = {};
              for (const Bt of Object.keys(gt)) KB.call(tt, Bt) || (rt[Bt] = gt[Bt]);
              const St = ((tt, rt) => {
                const Bt = XB(tt) ? tt : [tt];
                let kt = XS({}, rt);
                for (const St of Bt) try {
                  if (kt = St(kt), bB(kt)) return null
                } catch (tt) {
                  return hY.error("Error in Segment filterProperties:", tt), null
                }
                return kt
              })(Bt, rt);
              if (bB(St)) return kt;
              gt = St
            }
            return kt.event.properties = Object.assign({}, gt, kt.event.properties), kt
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: tt => kt(tt, tt.event.event),
            page: tt => kt(tt, er),
            identify: tt => kt(tt, vr),
            screen: tt => kt(tt, "$screen")
          }
        }(tt, Bt, {
          filterProperties: Nt
        })).then((() => {
          rt()
        }), (tt => {
          hY.error("Failed to register the Segment integration", tt), rt()
        }))
      }), Bt)
    }
    const jY = "posthog-js";

    function PY(tt) {
      let {
        organization: rt,
        projectId: Bt,
        prefix: kt,
        severityAllowList: St = ["error"],
        sendExceptionsToPostHog: Nt = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return gt => {
        var Lt, Yt, Dt, dt, xt;
        if ("*" !== St && !St.includes(gt.level) || !tt.__loaded) return gt;
        gt.tags || (gt.tags = {});
        const nt = tt.requestRouter.endpointFor("ui", `/project/${tt.config.token}/person/${tt.get_distinct_id()}`);
        gt.tags["PostHog Person URL"] = nt, tt.sessionRecordingStarted() && (gt.tags["PostHog Recording URL"] = tt.get_session_replay_url({
          withTimestamp: !0
        }));
        const Ut = (null === (Lt = gt.exception) || void 0 === Lt ? void 0 : Lt.values) || [],
          Mt = Ut.map((tt => XS(XS({}, tt), {}, {
            stacktrace: tt.stacktrace ? XS(XS({}, tt.stacktrace), {}, {
              type: "raw",
              frames: (tt.stacktrace.frames || []).map((tt => XS(XS({}, tt), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          it = {
            $exception_message: (null === (Yt = Ut[0]) || void 0 === Yt ? void 0 : Yt.value) || gt.message,
            $exception_type: null === (Dt = Ut[0]) || void 0 === Dt ? void 0 : Dt.type,
            $exception_level: gt.level,
            $exception_list: Mt,
            $sentry_event_id: gt.event_id,
            $sentry_exception: gt.exception,
            $sentry_exception_message: (null === (dt = Ut[0]) || void 0 === dt ? void 0 : dt.value) || gt.message,
            $sentry_exception_type: null === (xt = Ut[0]) || void 0 === xt ? void 0 : xt.type,
            $sentry_tags: gt.tags
          };
        var Wt;
        return rt && Bt && (it.$sentry_url = (kt || "https://sentry.io/organizations/") + rt + "/issues/?project=" + Bt + "&query=" + gt.event_id), Nt && (null === (Wt = tt.exceptions) || void 0 === Wt || Wt.sendExceptionEvent(it)), gt
      }
    }
    var cY = class {
        constructor(tt, rt, Bt, kt, St, Nt) {
          this.name = jY, this.setupOnce = function(gt) {
            gt(PY(tt, {
              organization: rt,
              projectId: Bt,
              prefix: kt,
              severityAllowList: St,
              sendExceptionsToPostHog: null == Nt || Nt
            }))
          }
        }
      },
      bY = class {
        constructor(tt) {
          this._onSessionIdChange = (tt, rt, Bt) => {
            Bt && (Bt.noSessionId || Bt.activityTimeout || Bt.sessionPastMaximumLength || Bt.crossTabAdoption) && (Tg.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: tt,
              changeReason: Bt
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = tt, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var tt;
          this._unsubscribeSessionId = null === (tt = this._instance.sessionManager) || void 0 === tt ? void 0 : tt.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var tt;
          null === (tt = this._unsubscribeSessionId) || void 0 === tt || tt.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(tt, rt) {
          var Bt;
          const kt = this._previousPageViewProperties(tt, rt);
          return this._currentPageview = {
            pathname: null !== (Bt = null == Gr ? void 0 : Gr.location.pathname) && void 0 !== Bt ? Bt : "",
            pageViewId: rt,
            timestamp: tt
          }, this._instance.scrollManager.resetContext(), kt
        }
        doPageLeave(tt) {
          var rt;
          return this._previousPageViewProperties(tt, null === (rt = this._currentPageview) || void 0 === rt ? void 0 : rt.pageViewId)
        }
        doEvent() {
          var tt;
          return {
            $pageview_id: null === (tt = this._currentPageview) || void 0 === tt ? void 0 : tt.pageViewId
          }
        }
        _previousPageViewProperties(tt, rt) {
          const Bt = this._currentPageview;
          if (!Bt) return {
            $pageview_id: rt
          };
          let kt = {
            $pageview_id: rt,
            $prev_pageview_id: Bt.pageViewId
          };
          const St = this._instance.scrollManager.getContext();
          if (St && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: tt,
              lastScrollY: rt,
              maxScrollY: Bt,
              maxContentHeight: Nt,
              lastContentY: gt,
              maxContentY: Lt
            } = St;
            if (!(OB(tt) || OB(rt) || OB(Bt) || OB(Nt) || OB(gt) || OB(Lt))) {
              tt = Math.ceil(tt), rt = Math.ceil(rt), Bt = Math.ceil(Bt), Nt = Math.ceil(Nt), gt = Math.ceil(gt), Lt = Math.ceil(Lt);
              const St = tt > 1 ? vB(rt / tt, 0, 1, Tg) : 1,
                Yt = tt > 1 ? vB(Bt / tt, 0, 1, Tg) : 1,
                Dt = Nt > 1 ? vB(gt / Nt, 0, 1, Tg) : 1,
                dt = Nt > 1 ? vB(Lt / Nt, 0, 1, Tg) : 1;
              kt = qg(kt, {
                $prev_pageview_last_scroll: rt,
                $prev_pageview_last_scroll_percentage: St,
                $prev_pageview_max_scroll: Bt,
                $prev_pageview_max_scroll_percentage: Yt,
                $prev_pageview_last_content: gt,
                $prev_pageview_last_content_percentage: Dt,
                $prev_pageview_max_content: Lt,
                $prev_pageview_max_content_percentage: dt
              })
            }
          }
          return Bt.pathname && (kt.$prev_pageview_pathname = Bt.pathname), Bt.timestamp && (kt.$prev_pageview_duration = (tt.getTime() - Bt.timestamp.getTime()) / 1e3), kt
        }
      };
    const mY = ["flags", "surveys"],
      yY = {
        [wt]: {
          exposure: "hidden"
        },
        [Pt]: {
          exposure: "hidden"
        },
        [ct]: {
          exposure: "hidden"
        },
        [pt]: {
          exposure: "hidden"
        },
        [mt]: {
          exposure: "hidden"
        },
        [Ft]: {
          exposure: "hidden"
        },
        [st]: {
          exposure: "event"
        },
        [Ct]: {
          exposure: "hidden"
        },
        [zt]: {
          exposure: "hidden"
        },
        [Vt]: {
          exposure: "event"
        },
        [Tt]: {
          exposure: "hidden"
        },
        [ut]: {
          exposure: "event"
        },
        [Jt]: {
          exposure: "event"
        },
        [At]: {
          exposure: "event"
        },
        [qt]: {
          exposure: "hidden"
        },
        [lt]: {
          exposure: "event"
        },
        [ot]: {
          exposure: "hidden"
        },
        [et]: {
          exposure: "hidden"
        },
        [Et]: {
          exposure: "hidden"
        },
        [tr]: {
          exposure: "event"
        },
        [Ht]: {
          exposure: "event",
          shouldSkipFromEventProperties: tt => cB(tt)
        },
        [rr]: {
          exposure: "event"
        },
        [Br]: {
          exposure: "event"
        },
        [kr]: {
          exposure: "event"
        },
        [Sr]: {
          exposure: "event"
        },
        [Nr]: {
          exposure: "hidden"
        },
        [Ut]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Lt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [gt]: {
          exposure: "hidden"
        },
        [Yt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Kt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [xt]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [nt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Zt]: {
          exposure: "hidden"
        },
        [Xt]: {
          exposure: "hidden"
        },
        [it]: {
          exposure: "hidden"
        },
        [Mt]: {
          exposure: "hidden"
        },
        [Lr]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Yr]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Dr]: {
          exposure: "event"
        },
        [dr]: {
          exposure: "hidden"
        },
        [xr]: {
          exposure: "hidden"
        },
        [nr]: {
          exposure: "hidden"
        },
        [Ur]: {
          exposure: "hidden"
        },
        [Mr]: {
          exposure: "hidden"
        },
        [ir]: {
          exposure: "event"
        },
        [Wr]: {
          exposure: "event"
        },
        [fr]: {
          exposure: "event"
        },
        [Kr]: {
          exposure: "event"
        },
        [Wt]: {
          exposure: "hidden"
        },
        [ft]: {
          exposure: "hidden"
        },
        [gr]: {
          exposure: "event"
        },
        [Dt]: {
          exposure: "hidden"
        },
        [dt]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Zr]: {
          exposure: "hidden"
        },
        [Xr]: {
          exposure: "hidden"
        },
        [Qr]: {
          exposure: "hidden"
        },
        [wr]: {
          exposure: "hidden"
        },
        [hr]: {
          exposure: "hidden"
        },
        [Or]: {
          exposure: "hidden"
        },
        [jr]: {
          exposure: "hidden"
        },
        [vt]: {
          exposure: "event"
        },
        [It]: {
          exposure: "event"
        },
        [Gt]: {
          exposure: "event"
        },
        [Rt]: {
          exposure: "event"
        },
        [br]: {
          exposure: "event"
        },
        [mr]: {
          exposure: "event"
        },
        [yr]: {
          exposure: "hidden"
        },
        [Fr]: {
          exposure: "hidden"
        },
        [pr]: {
          exposure: "hidden"
        },
        [ar]: {
          exposure: "hidden"
        },
        [sr]: {
          exposure: "hidden"
        },
        [Cr]: {
          exposure: "hidden"
        },
        [Vr]: {
          exposure: "hidden"
        },
        [Tr]: {
          exposure: "hidden"
        },
        [ur]: {
          exposure: "hidden"
        },
        [Jr]: {
          exposure: "event"
        }
      },
      FY = [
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
      pY = tt => {
        const rt = yY[tt];
        if (rt) return rt;
        for (const [Bt, kt] of FY)
          if (0 === tt.indexOf(Bt)) return kt
      };

    function aY() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (kt) {
        return
      }
    }
    const sY = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (kt) {
          return !1
        }
      },
      CY = (tt, rt) => tt >= rt && sY(),
      VY = (tt, rt, Bt, kt) => {
        if (0 === tt) {
          if (sY()) {
            const tt = rt + 1;
            return tt === Bt && kt(), tt
          }
          return rt
        }
        return 0
      },
      TY = (tt, rt) => {
        try {
          let Bt;
          return JSON.stringify(tt, ((tt, rt) => {
            var kt;
            return VB(rt) ? (null !== (kt = Bt) && void 0 !== kt || (Bt = new WeakMap), Bt.has(rt) || Bt.set(rt, eg(rt)), Bt.get(rt)) : "bigint" == typeof rt ? rt.toString() : rt
          }), rt)
        } catch (rt) {
          return WB(tt)
        }
      },
      uY = tt => {
        const rt = null == tB ? void 0 : tB.createElement("a");
        return OB(rt) ? null : (rt.href = tt, rt)
      },
      JY = function(tt, rt) {
        const Bt = ((tt.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let kt;
        for (let St = 0; Bt.length > St; St++) {
          const tt = Bt[St].split("=");
          if (tt[0] === rt) {
            kt = tt;
            break
          }
        }
        if (!XB(kt) || 2 > kt.length) return "";
        {
          let tt = kt[1];
          try {
            tt = decodeURIComponent(tt)
          } catch (rt) {
            Tg.error("Skipping decoding for malformed query param: " + tt)
          }
          return tt.replace(/\+/g, " ")
        }
      },
      AY = function(tt, rt, Bt) {
        if (!tt || !rt || !rt.length) return tt;
        const kt = tt.split("#"),
          St = kt[1],
          Nt = (kt[0] || "").split("?"),
          gt = Nt[1],
          Lt = Nt[0],
          Yt = (gt || "").split("&"),
          Dt = [];
        for (let xt = 0; Yt.length > xt; xt++) {
          const tt = Yt[xt].split("=");
          XB(tt) && (rt.includes(tt[0]) ? Dt.push(tt[0] + "=" + Bt) : Dt.push(Yt[xt]))
        }
        let dt = Lt;
        return null != gt && (dt += "?" + Dt.join("&")), null != St && (dt += "#" + St), dt
      },
      qY = function(tt, rt) {
        const Bt = tt.match(new RegExp(rt + "=([^&]*)"));
        return Bt ? Bt[1] : null
      },
      zY = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      lY = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...zY],
      oY = "<masked>",
      eY = ["li_fat_id"];

    function HY(tt, rt, Bt) {
      if (!tB) return {};
      const kt = rt ? [...zY, ...Bt || []] : [],
        St = vY(AY(tB.URL, kt, oY), tt),
        Nt = function() {
          const tt = {};
          return Ag(eY, (function(rt) {
            const Bt = Rg(rt);
            tt[rt] = Bt || null
          })), tt
        }();
      return qg(Nt, St)
    }

    function vY(tt, rt) {
      const Bt = lY.concat(rt || []),
        kt = {};
      return Ag(Bt, (function(rt) {
        const Bt = JY(tt, rt);
        kt[rt] = Bt || null
      })), kt
    }

    function IY(tt) {
      const rt = function(tt) {
          return tt ? 0 === tt.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === tt.search("https?://(.*)bing.com") ? "bing" : 0 === tt.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === tt.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(tt),
        Bt = "yahoo" != rt ? "q" : "p",
        kt = {};
      if (!cB(rt)) {
        kt.$search_engine = rt;
        const tt = tB ? JY(tB.referrer, Bt) : "";
        tt.length && (kt.ph_keyword = tt)
      }
      return kt
    }

    function GY() {
      return navigator.language || navigator.userLanguage
    }

    function RY() {
      const tt = GY();
      return "string" == typeof tt ? tt.split("-")[0] : void 0
    }
    const EY = "$direct";

    function tD() {
      return (null == tB ? void 0 : tB.referrer) || EY
    }

    function rD(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kt = tt ? [...zY, ...rt || []] : [],
        St = Bt ? nS(null == rB ? void 0 : rB.href) : null == rB ? void 0 : rB.href,
        Nt = null == St ? void 0 : St.substring(0, 1e3);
      return {
        r: tD().substring(0, 1e3),
        u: Nt ? AY(Nt, kt, oY) : void 0
      }
    }

    function BD(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Bt;
      const {
        r: kt,
        u: St
      } = tt, Nt = rt ? nS(St) : St, gt = {
        $referrer: kt,
        $referring_domain: null == kt ? void 0 : kt == EY ? EY : null === (Bt = uY(kt)) || void 0 === Bt ? void 0 : Bt.host
      };
      if (Nt) {
        gt.$current_url = Nt;
        const tt = uY(Nt);
        gt.$host = null == tt ? void 0 : tt.host, gt.$pathname = null == tt ? void 0 : tt.pathname;
        const rt = vY(Nt);
        qg(gt, rt)
      }
      if (kt) {
        const tt = IY(kt);
        qg(gt, tt)
      }
      return gt
    }

    function kD() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (kt) {
        return
      }
    }
    const SD = {
        flags: dt,
        surveys: Yr
      },
      ND = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      gD = tt => `${tt}_cookie_identity_change_pending`,
      LD = tt => {
        let rt = "",
          Bt = 0;
        for (const kt of tt) {
          const tt = encodeURIComponent(JSON.stringify(kt).slice(1, -1)).length;
          if (Bt + tt > 1e3) break;
          rt += kt, Bt += tt
        }
        return rt
      },
      YD = "main",
      DD = [Ut, Lt, Yt, Kt, xt, dt, nt, it],
      dD = tt => -1 !== DD.indexOf(tt),
      xD = [mt, Ft],
      nD = tt => -1 !== xD.indexOf(tt),
      UD = (tt, rt) => {
        try {
          return JSON.stringify(tt) === JSON.stringify(rt)
        } catch (Nt) {
          return tt === rt
        }
      },
      MD = tt => {
        if (!tt) return {};
        const rt = JSON.parse(tt);
        return wB(rt) ? rt : {}
      },
      iD = (tt, rt) => {
        Ag(tt, ((Bt, kt) => {
          const St = pY(kt);
          St && "event" !== St.exposure || {}.hasOwnProperty.call(rt, kt) || delete tt[kt]
        }))
      };
    var WD = class {
      constructor(tt, rt) {
        let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !tt.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = tt, this._ownsSplitStorage = Bt, this.props = {}, this._campaign_params_url = void 0, this._name = (tt => {
            let rt = "";
            return tt.token && (rt = tt.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), tt.persistence_name ? "ph_" + tt.persistence_name : "ph_" + rt + "_posthog"
          })(tt), this._disabled = tt.disable_persistence || !!rt, this.NBt = this._buildStorage(tt), this._splitStorage = this._resolveSplitStorage(tt), this.load(kt), this._markLoadedCrossTabFeatureFlagChangesPending(), tt.debug && Tg.info("Persistence loaded", tt.persistence, XS({}, this.props)), this.update_config(tt, tt, rt), this.save(), Gr) {
          const tt = () => this.flush();
          Ig(Gr, "beforeunload", tt, {
            capture: !1
          }), Ig(Gr, "pagehide", tt, {
            capture: !1
          }), this._onStorage = tt => {
            if (this._splitStorageEligible && (!tt.storageArea || tt.storageArea === (null == Gr ? void 0 : Gr.localStorage)) && tt.key)
              if (tt.key !== this._name) {
                if (this._splitStorage) {
                  const rt = mY.find((rt => tt.key === this._groupEntryName(rt)));
                  rt && this._syncCrossTabFeatureFlagProperties(tt.key, rt)
                }
              } else this._syncCrossTabFeatureFlagProperties(tt.key, YD)
          }, Ig(Gr, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(tt) {
        Object.entries(tt).forEach((tt => {
          let [rt, Bt] = tt;
          const kt = this._pendingCrossTabFeatureFlagChanges.get(rt);
          if (!dD(rt) || !0 === kt) return;
          if (!0 === Bt) return void this._setCrossTabFeatureFlagChangesPending(rt, !0);
          const St = new Set(kt || []);
          Bt.forEach((tt => St.add(tt))), St.size && this._setCrossTabFeatureFlagChangesPending(rt, St)
        }))
      }
      onCrossTabFeatureFlagChange(tt) {
        return this._crossTabFeatureFlagHandlers.add(tt), () => this._crossTabFeatureFlagHandlers.delete(tt)
      }
      destroy() {
        this._onStorage && Gr && (Gr.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(tt, rt) {
        let Bt, kt, St = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (kt = xL._get(tt), cB(kt)) {
            const tt = this._slotWriteState(rt);
            return tt.storageValue = null, rt !== YD && (tt.persisted = !1), !1
          }
          Bt = MD(kt)
        } catch (tt) {
          return !1
        }
        const Nt = rt === YD ? Bt : xL._parse(this._name);
        if (Nt && this._hasCrossTabFeatureFlagIdentityMismatch(Nt)) return !1;
        const gt = this._mergeCrossTabFeatureFlagProperties(Bt, rt, St);
        return rt === YD && this._splitStorage && !UD(this._partitionProps().main, Bt) || this._rememberCrossTabStorageFingerprint(Bt, rt, !0, kt), gt
      }
      _hasCrossTabFeatureFlagIdentityMismatch(tt) {
        const rt = this.props[ht],
          Bt = tt[ht];
        return !OB(rt) && !OB(Bt) && rt !== Bt
      }
      _rememberCrossTabStorageFingerprint(tt, rt, Bt, kt) {
        const St = this._slotWriteState(rt);
        St.storageValue = kt, rt !== YD && (St.persisted = Bt);
        try {
          St.fingerprint = this._entryFingerprint(tt, rt)
        } catch (tt) {
          St.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(tt, rt, Bt) {
        let kt = !1;
        return DD.forEach((Bt => {
          var St;
          const Nt = null === (St = pY(Bt)) || void 0 === St ? void 0 : St.storageGroup;
          if (rt === YD && this._splitStorage && Nt || rt !== YD && Nt !== rt) return;
          const gt = Bt in tt,
            Lt = this._mergePendingCrossTabFeatureFlagChanges(Bt, gt ? tt[Bt] : void 0),
            Yt = this._pendingCrossTabFeatureFlagChanges.has(Bt) ? Bt in this.props : gt;
          Yt === Bt in this.props && UD(Lt, this.props[Bt]) || (Yt ? this._setProp(Bt, Lt, !1) : this._deleteProp(Bt, !1), kt = !0)
        })), kt && Bt && this._crossTabFeatureFlagHandlers.forEach((tt => tt())), kt
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const tt = xL._get(this._name),
            rt = this._slotWriteState(YD);
          let Bt, kt = !1,
            St = !1;
          if (tt !== rt.storageValue)
            if (cB(tt)) rt.storageValue = null;
            else {
              if (Bt = MD(tt), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Bt), this._crossTabFeatureFlagIdentityMismatch) return !1;
              St = this._mergeCrossTabFeatureFlagProperties(Bt, YD, !1), !this._splitStorage || UD(this._partitionProps().main, Bt) ? this._rememberCrossTabStorageFingerprint(Bt, YD, !0, tt) : rt.storageValue = tt, kt = !0
            } return this._splitStorage && mY.forEach((tt => {
            const rt = xL._get(this._groupEntryName(tt)),
              Nt = this._slotWriteState(tt),
              gt = Bt || {},
              Lt = kt && DD.some((rt => {
                var Bt;
                return (null === (Bt = pY(rt)) || void 0 === Bt ? void 0 : Bt.storageGroup) === tt && rt in gt
              }));
            if (rt === Nt.storageValue && !Lt) return;
            if (cB(rt)) return Nt.storageValue = null, Nt.persisted = !1, void(Lt && (St = this._mergeCrossTabFeatureFlagProperties(gt, tt, !1) || St));
            const Yt = MD(rt);
            St = this._mergeCrossTabFeatureFlagProperties(Yt, tt, !1) || St, this._rememberCrossTabStorageFingerprint(Yt, tt, !0, rt)
          })), St
        } catch (kt) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(tt, rt) {
        this._pendingCrossTabFeatureFlagChanges.set(tt, rt);
        const Bt = pY(tt);
        (null == Bt ? void 0 : Bt.volatile) || (this._slotWriteState((this._splitStorage ? null == Bt ? void 0 : Bt.storageGroup : void 0) || YD).fingerprint = void 0, this._markGroupDirty(tt))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        DD.forEach((tt => this._pendingCrossTabFeatureFlagChanges.set(tt, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const tt = xL._get(this._name),
            rt = MD(tt);
          this._slotWriteState(YD).storageValue = tt, DD.forEach((tt => {
            var Bt;
            const kt = this._splitStorage ? null === (Bt = pY(tt)) || void 0 === Bt ? void 0 : Bt.storageGroup : void 0,
              St = kt ? xL._get(this._groupEntryName(kt)) : null;
            if (kt) {
              const tt = this._slotWriteState(kt);
              tt.storageValue = St, tt.persisted = !cB(St)
            }
            const Nt = kt && !cB(St) ? MD(St) : rt;
            tt in this.props ? this._markPendingCrossTabFeatureFlagChanges(tt, Nt[tt], this.props[tt]) : tt in Nt && this._setCrossTabFeatureFlagChangesPending(tt, !0)
          }))
        } catch (kt) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(tt, rt) {
        const Bt = this._pendingCrossTabFeatureFlagChanges.get(tt);
        if (!Bt) return rt;
        if (!0 === Bt) return this.props[tt];
        if ("$active_feature_flags" === tt) {
          const kt = new Set(XB(rt) ? rt : []),
            St = new Set(XB(this.props[tt]) ? this.props[tt] : []);
          return Bt.forEach((tt => St.has(tt) ? kt.add(tt) : kt.delete(tt))), Array.from(kt)
        }
        const kt = wB(rt) ? XS({}, rt) : {},
          St = wB(this.props[tt]) ? this.props[tt] : {};
        return Bt.forEach((tt => {
          tt in St ? kt[tt] = St[tt] : delete kt[tt]
        })), kt
      }
      _markPendingCrossTabFeatureFlagChanges(tt, rt, Bt) {
        if (!dD(tt)) return;
        const kt = this._pendingCrossTabFeatureFlagChanges.get(tt);
        if (!0 === kt) return;
        let St = rt;
        if (this._splitStorageEligible) try {
          var Nt;
          const rt = this._splitStorage ? null === (Nt = pY(tt)) || void 0 === Nt ? void 0 : Nt.storageGroup : void 0,
            Bt = rt ? this._groupEntryName(rt) : this._name;
          St = MD(xL._get(Bt))[tt]
        } catch (tt) {}
        const gt = new Set(kt || []);
        if ("$active_feature_flags" === tt) {
          if (!OB(rt) && !XB(rt) || !OB(St) && !XB(St) || !XB(Bt)) return void this._setCrossTabFeatureFlagChangesPending(tt, !0);
          const kt = new Set(rt || []),
            Nt = new Set(St || []),
            Lt = new Set(Bt);
          new Set([...kt, ...Lt]).forEach((tt => {
            kt.has(tt) !== Lt.has(tt) && gt.add(tt)
          })), gt.forEach((tt => {
            Nt.has(tt) === Lt.has(tt) && gt.delete(tt)
          }))
        } else {
          if (!wB(Bt)) return void(UD(St, Bt) ? this._pendingCrossTabFeatureFlagChanges.delete(tt) : this._setCrossTabFeatureFlagChangesPending(tt, !0));
          {
            if (!OB(rt) && !wB(rt) || OB(rt) && hB(Bt) && OB(St)) return void this._setCrossTabFeatureFlagChangesPending(tt, !0);
            const kt = wB(rt) ? rt : {},
              Nt = wB(St) ? St : {};
            new Set([...Object.keys(kt), ...Object.keys(Bt)]).forEach((tt => {
              tt in kt == tt in Bt && UD(kt[tt], Bt[tt]) || gt.add(tt)
            })), gt.forEach((tt => {
              tt in Nt == tt in Bt && UD(Nt[tt], Bt[tt]) && gt.delete(tt)
            }))
          }
        }
        gt.size ? this._setCrossTabFeatureFlagChangesPending(tt, gt) : this._pendingCrossTabFeatureFlagChanges.delete(tt)
      }
      _saveDebounceMs() {
        var tt;
        const rt = null === (tt = this._config) || void 0 === tt ? void 0 : tt.persistence_save_debounce_ms;
        return mB(rt) && rt > 0 ? rt : 0
      }
      _rememberCurrentCookieProperties(tt) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (tt) try {
            const rt = fL(tt, this._config.cookie_persisted_properties || []),
              Bt = ZL(rt, this._config.cookie_persisted_properties || []),
              kt = JSON.stringify(rt) + "|" + JSON.stringify(Bt),
              St = DL._get(this._name) || void 0;
            St && QL(this._name, St) === kt && (this._lastSeenCookiePropertiesFingerprint = kt, this._lastSeenMainCookieValue = St)
          } catch (tt) {} else try {
            const tt = DL._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = tt ? QL(this._name, tt) : void 0, this._lastSeenMainCookieValue = tt
          } catch (tt) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(tt) {
        let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Bt || this._cookieSyncSuppressed || !tt.cookieWinsOnConflict || "localstorage+cookie" !== tt.persistence.toLowerCase()) return !1;
        try {
          rt = DL._get(this._name) || void 0
        } catch (tt) {}
        if (!rt || rt === this._lastSeenMainCookieValue) return !1;
        const kt = QL(this._name, rt);
        let St;
        try {
          St = WL(JSON.parse(rt))
        } catch (tt) {
          return !1
        }
        if ((DL._get(this._name) || void 0) !== rt) return !1;
        this._lastSeenCookiePropertiesFingerprint = kt, this._lastSeenMainCookieValue = rt;
        const Nt = XL(this._name, rt),
          gt = [...UL, ...Nt.properties],
          nt = {};
        if (Object.keys(St).forEach((tt => {
            const rt = St[tt];
            (OB(rt) || cB(rt) || "" === rt || "$user_state" === tt && "anonymous" !== rt && "identified" !== rt) && (nt[tt] = !0, delete St[tt])
          })), hB(St)) return !1;
        const ft = "distinct_id" in St || "anonymous" === St.$user_state || "identified" === St.$user_state,
          Zt = this.props,
          Xt = Zt[ht],
          Qt = Zt[Zr],
          wt = qg({}, Zt);
        [...UL, ...tt.cookie_persisted_properties || []].forEach((tt => {
          if (-1 !== gt.indexOf(tt) && !(tt in St) && !nt[tt] && (ft || "distinct_id" !== tt && "$user_state" !== tt)) {
            const rt = wt[tt];
            (Nt.isValid || -1 === UL.indexOf(tt) || !1 !== rt && 0 !== rt) && delete wt[tt]
          }
        })), this.props = qg(wt, St), DD.forEach((tt => {
          const rt = tt in this.props;
          tt in Zt === rt && UD(Zt[tt], this.props[tt]) || (rt ? this._markPendingCrossTabFeatureFlagChanges(tt, Zt[tt], this.props[tt]) : this._setCrossTabFeatureFlagChangesPending(tt, !0))
        })), !ft || "$user_state" in St || "$user_state" in this.props || this._setProp(Zr, qr);
        const Ot = this.props[ht],
          jt = this.props[Zr];
        return !ft || Ot === Xt && jt === Qt || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, jL._set(gD(this._name), !0), this._deleteProp(it), this._deleteProp(Lt), this._deleteProp(Ut), this._deleteProp(Yt), this._deleteProp(Kt), this._deleteProp(xt), this._deleteProp(dt), this._deleteProp(Dt), this._deleteProp(Wt), "anonymous" !== jt || "identified" !== Qt && "anonymous" !== St.$user_state && (OB(Xt) || Ot === Xt) || (iD(this.props, St), this._deleteProp(Mt)), "identified" === jt ? this.props.$user_id = Ot : delete this.props.$user_id, this._deleteProp(Pt)), !0
      }
      consumeCookieIdentityChange() {
        const tt = gD(this._name),
          rt = this._cookieIdentityChangePending || !!jL._get(tt);
        return this._cookieIdentityChangePending = !1, rt && jL._remove(tt), rt
      }
      _beginCookieSyncSuppression() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !tt || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (OB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[YD], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          tt ? this._publishSuppressedCookieSnapshot() : OB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(tt) {
        -1 === ND.indexOf(tt.persistence.toLowerCase()) && (Tg.critical("Unknown persistence type " + tt.persistence + "; falling back to localStorage+cookie"), tt.persistence = "localStorage+cookie");
        const rt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const kt = [...UL, ...tt];
          return XS(XS({}, xL), {}, {
            _parse(tt) {
              try {
                let Nt, gt = {};
                try {
                  Nt = DL._get(tt) || void 0, gt = Nt ? WL(JSON.parse(Nt)) : {}
                } catch (tt) {}
                const Lt = JSON.parse(xL._get(tt) || "{}");
                let Yt;
                if (rt) {
                  const rt = XL(tt, Nt),
                    Bt = [...UL, ...rt.properties],
                    Dt = {};
                  Object.keys(gt).forEach((tt => {
                    const rt = gt[tt];
                    cB(rt) || "" === rt || "$user_state" === tt && "anonymous" !== rt && "identified" !== rt || (Dt[tt] = rt)
                  }));
                  const dt = "distinct_id" in Dt || "anonymous" === Dt.$user_state || "identified" === Dt.$user_state;
                  if (Object.keys(Dt).length > 0) {
                    var St;
                    const tt = Lt[ht],
                      Nt = null !== (St = Lt.$user_state) && void 0 !== St ? St : qr;
                    kt.forEach((tt => {
                      if (-1 !== Bt.indexOf(tt) && !(tt in gt) && (dt || "distinct_id" !== tt && "$user_state" !== tt)) {
                        const Bt = Lt[tt];
                        (rt.isValid || -1 === UL.indexOf(tt) || !1 !== Bt && 0 !== Bt) && delete Lt[tt]
                      }
                    })), !dt || "$user_state" in gt || "$user_state" in Lt || (Lt[Zr] = qr), !dt || ("distinct_id" in Dt ? Dt[ht] : Lt[ht]) === tt && ("$user_state" in Dt ? Dt[Zr] : Lt[Zr]) === Nt || (nL.forEach((tt => delete Lt[tt])), "identified" === Dt.$user_state && "distinct_id" in Dt ? Lt.$user_id = Dt[ht] : delete Lt.$user_id, "identified" !== Dt.$user_state && (delete Lt[gr], delete Lt[Mt]), delete Lt.__alias)
                  }
                  Yt = qg(Lt, Dt)
                } else Yt = qg(gt, Lt);
                return Bt() || xL._set(tt, Yt), Yt
              } catch (tt) {}
              return null
            },
            _set(Bt, kt, St, Nt, gt, Lt) {
              const Yt = xL._set(Bt, kt, void 0, void 0, Lt);
              try {
                const Dt = fL(kt, tt);
                if (Object.keys(Dt).length) {
                  if (rt) {
                    const rt = ML(Bt),
                      dt = ZL(Dt, tt);
                    if (DL._set(rt, dt, St, Nt, gt, Lt), DL._get(rt) !== JSON.stringify(dt)) {
                      DL._remove(rt, Nt);
                      const tt = fL(kt);
                      return DL._set(Bt, tt, St, Nt, gt, Lt), Yt
                    }
                  }
                  DL._set(Bt, Dt, St, Nt, gt, Lt)
                }
              } catch (tt) {
                xL._error(tt)
              }
              return Yt
            },
            _remove(tt, rt) {
              try {
                null == Gr || Gr.localStorage.removeItem(tt), DL._remove(tt, rt), DL._remove(ML(tt), rt)
              } catch (tt) {
                xL._error(tt)
              }
            }
          })
        }(tt.cookie_persisted_properties || [], tt.cookieWinsOnConflict, (() => !!this._disabled));
        let Bt, kt = !1,
          St = !1;
        const Nt = tt.persistence.toLowerCase();
        return "localstorage" === Nt && xL._is_supported() ? (Bt = xL, St = !0) : "localstorage+cookie" === Nt && rt._is_supported() ? (Bt = rt, St = !0, kt = !0) : "sessionstorage" === Nt && jL._is_supported() ? Bt = jL : "memory" === Nt ? Bt = hL : "cookie" === Nt && DL._is_supported() ? (Bt = DL, kt = !0) : rt._is_supported() ? (Bt = rt, St = !0, kt = !0) : DL._is_supported() ? (Bt = DL, kt = !0) : Bt = hL, this._splitStorageEligible = St, this._storesIdentityInCookie = kt, Bt
      }
      _groupEntryName(tt) {
        return `${this._name}__${tt}`
      }
      _resolveSplitStorage(tt) {
        return this._splitStorageEligible && !!tt.split_storage
      }
      properties() {
        const tt = {};
        return Ag(this.props, ((rt, Bt) => {
          const kt = pY(Bt);
          if (!kt || "event" === kt.exposure) {
            var St;
            if (null == kt || null === (St = kt.shouldSkipFromEventProperties) || void 0 === St ? void 0 : St.call(kt, rt)) return;
            tt[Bt] = rt
          }
        })), tt
      }
      load() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !tt) return;
        const rt = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Bt = rt ? xL._parse(this._name) : null;
        let kt = {};
        if (rt) try {
          kt = WL(DL._parse(this._name)), Ag(kt, ((tt, rt) => {
            (OB(tt) || cB(tt) || "" === tt) && delete kt[rt]
          }))
        } catch (tt) {}
        const St = this.NBt._parse(this._name);
        if (St && (this.props = qg({}, St)), this._splitStorage && this._loadGroupEntries(), rt && St) {
          var Nt, gt;
          const tt = null == Bt ? void 0 : Bt[ht],
            rt = null !== (Nt = null == Bt ? void 0 : Bt.$user_state) && void 0 !== Nt ? Nt : qr,
            Lt = St[ht],
            Yt = null !== (gt = St.$user_state) && void 0 !== gt ? gt : qr;
          if (Lt !== tt || Yt !== rt) {
            this._cookieIdentityChangePending = !0, this._disabled || jL._set(gD(this._name), !0);
            const Bt = qg({}, this.props);
            nL.forEach((tt => delete Bt[tt])), "anonymous" !== Yt || "identified" !== rt && "anonymous" !== kt.$user_state && (OB(tt) || Lt === tt) || (iD(Bt, kt), delete Bt[Mt]), this.props = Bt;
            const St = new Set;
            nL.forEach((tt => {
              var rt;
              const Bt = null === (rt = pY(tt)) || void 0 === rt ? void 0 : rt.storageGroup;
              Bt && St.add(Bt)
            })), St.forEach((tt => {
              if (this._disabled) return;
              const rt = {};
              Ag(this.props, ((Bt, kt) => {
                var St;
                (null === (St = pY(kt)) || void 0 === St ? void 0 : St.storageGroup) === tt && (rt[kt] = Bt)
              })), hB(rt) ? (xL._remove(this._groupEntryName(tt)), this._slotState[tt] = {}) : xL._set(this._groupEntryName(tt), rt) && (this._slotState[tt] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(rt, tt)
              })
            }))
          }
        }
        jL._get(gD(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const tt of mY) {
          const rt = xL._parse(this._groupEntryName(tt));
          if (rt && !hB(rt)) {
            const Bt = this._slotWriteState(tt);
            Bt.persisted = !0, this._mainCarriesGroupKey(tt) || (Bt.fingerprint = this._entryFingerprint(rt, tt)), this._groupEntryIsStale(tt, rt) || qg(this.props, rt)
          }
        }
      }
      _mainCarriesGroupKey(tt) {
        return Object.keys(this.props).some((rt => {
          var Bt;
          return (null === (Bt = pY(rt)) || void 0 === Bt ? void 0 : Bt.storageGroup) === tt
        }))
      }
      _groupEntryIsStale(tt, rt) {
        const Bt = SD[tt];
        if (!Bt) return !1;
        const kt = rt[Bt],
          St = this.props[Bt];
        return mB(kt) && mB(St) && St > kt
      }
      refreshKey(tt) {
        var rt;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(tt)) return;
        const Bt = this._splitStorage ? null === (rt = pY(tt)) || void 0 === rt ? void 0 : rt.storageGroup : void 0,
          kt = Bt ? xL._parse(this._groupEntryName(Bt)) : this.NBt._parse(this._name);
        if (kt && tt in kt) this._setProp(tt, kt[tt], !1);
        else {
          if (Bt) {
            const rt = this.NBt._parse(this._name);
            if (rt && tt in rt) return void this._setProp(tt, rt[tt], !1)
          }
          this._deleteProp(tt, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const tt = this._saveDebounceMs();
        tt > 0 ? OB(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), tt)) : this._writeNow()
      }
      flush() {
        OB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !tt) return;
        tt || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || xD.forEach((tt => this.refreshKey(tt))));
        const rt = !tt && !this._storageMigrationInProgress;
        rt || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Bt = !!rt && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Tg.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Bt && this._crossTabFeatureFlagHandlers.forEach((tt => tt())));
        const kt = this._writeEntry(this.NBt, this._name, this.props, YD);
        "written" === kt && this._rememberCurrentCookieProperties(this.props), "failed" !== kt && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Bt && this._crossTabFeatureFlagHandlers.forEach((tt => tt()))
      }
      _writeNowSplit() {
        const {
          main: tt,
          groups: rt
        } = this._partitionProps(), Bt = this._writeEntry(this.NBt, this._name, tt, YD);
        "written" === Bt && this._rememberCurrentCookieProperties(tt), "failed" !== Bt && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), DD.forEach((tt => {
          var rt;
          (null === (rt = pY(tt)) || void 0 === rt ? void 0 : rt.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(tt)
        })));
        for (const St of mY) {
          var kt;
          const tt = rt[St];
          if (hB(tt) && !(null === (kt = this._slotState[St]) || void 0 === kt ? void 0 : kt.persisted)) {
            DD.forEach((tt => {
              var rt;
              (null === (rt = pY(tt)) || void 0 === rt ? void 0 : rt.storageGroup) === St && this._pendingCrossTabFeatureFlagChanges.delete(tt)
            }));
            continue
          }
          const Bt = this._writeEntry(xL, this._groupEntryName(St), tt, St);
          "failed" !== Bt && DD.forEach((tt => {
            const rt = pY(tt);
            (null == rt ? void 0 : rt.storageGroup) !== St || "written" !== Bt && rt.volatile || this._pendingCrossTabFeatureFlagChanges.delete(tt)
          }))
        }
      }
      _partitionProps() {
        const tt = {},
          rt = {
            flags: {},
            surveys: {}
          };
        return Ag(this.props, ((Bt, kt) => {
          var St;
          const Nt = null === (St = pY(kt)) || void 0 === St ? void 0 : St.storageGroup;
          Nt ? rt[Nt][kt] = Bt : tt[kt] = Bt
        })), {
          main: tt,
          groups: rt
        }
      }
      _entryFingerprint(tt, rt) {
        if (rt === YD) return JSON.stringify(tt) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Bt = {};
        return Ag(tt, ((tt, rt) => {
          var kt;
          Bt[rt] = (null === (kt = pY(rt)) || void 0 === kt ? void 0 : kt.volatile) ? "__volatile__" : tt
        })), JSON.stringify(Bt)
      }
      _writeEntry(tt, rt, Bt, kt) {
        const St = this._slotWriteState(kt);
        if (kt !== YD && !St.gC && !OB(St.fingerprint)) return "skipped";
        let Nt;
        try {
          if (Nt = this._entryFingerprint(Bt, kt), Nt === St.fingerprint) return St.gC = !1, "skipped"
        } catch (tt) {
          Nt = void 0
        }
        return tt._set(rt, Bt, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (St.gC = !1, kt !== YD && (St.persisted = !0), OB(Nt) || (St.fingerprint = Nt), this._splitStorageEligible && (St.storageValue = xL._get(rt)), "written") : (this._config.debug && Tg.warn(`failed to persist storage entry "${rt}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: tt = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), OB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.NBt._remove(this._name, !1), this.NBt._remove(this._name, !0), !tt && this._ownsSplitStorage)
          for (const rt of mY) xL._remove(this._groupEntryName(rt));
        tt ? delete this._slotState[YD] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(tt, rt, Bt) {
        if (wB(tt)) {
          this.syncCookieProperties(), OB(rt) && (rt = "None"), this._expire_days = OB(Bt) ? this._default_expiry : Bt;
          let kt = !1;
          if (Ag(tt, ((tt, Bt) => {
              this.props.hasOwnProperty(Bt) && this.props[Bt] !== rt || (this._setProp(Bt, tt), kt = !0)
            })), kt) return this.save(), !0
        }
        return !1
      }
      register(tt, rt) {
        if (wB(tt)) {
          this.syncCookieProperties(), this._expire_days = OB(rt) ? this._default_expiry : rt;
          let Bt = !1;
          if (Ag(tt, ((rt, kt) => {
              tt.hasOwnProperty(kt) && (this.props[kt] !== rt || wB(rt) || XB(rt)) && (this._setProp(kt, rt), Bt = !0)
            })), Bt) return this.save(), !0
        }
        return !1
      }
      unregister(tt) {
        this.syncCookieProperties();
        const rt = "string" == typeof tt ? [tt] : tt;
        let Bt = !1;
        for (const kt of rt) kt in this.props && (this._deleteProp(kt), Bt = !0);
        Bt && this.save()
      }
      update_campaign_params() {
        const tt = null == tB ? void 0 : tB.URL;
        if (tt === this._campaign_params_url) return;
        const rt = HY(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Bt = !hB(og(rt));
        return Bt && this.register(rt), this._campaign_params_url = tt, Bt ? rt : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const tt = null == tB ? void 0 : tB.referrer;
          return tt ? IY(tt) : {}
        }())
      }
      update_referrer_info() {
        var tt;
        this.register_once({
          $referrer: tD(),
          $referring_domain: (null == tB ? void 0 : tB.referrer) && (null === (tt = uY(tB.referrer)) || void 0 === tt ? void 0 : tt.host) || EY
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const tt = rD(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Or]: this._storesIdentityInCookie ? {
            r: LD(tt.r),
            u: tt.u ? LD(tt.u) : void 0
          } : tt
        }, void 0)
      }
      get_initial_props() {
        const tt = {};
        Ag([hr, wr], (rt => {
          const Bt = this.props[rt];
          Bt && Ag(Bt, (function(rt, Bt) {
            tt["$initial_" + iB(Bt)] = rt
          }))
        }));
        const rt = this.props[Or];
        if (rt) {
          const Bt = function(tt) {
            const rt = BD(tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Bt = {};
            return Ag(rt, (function(tt, rt) {
              Bt[`$initial_${iB(rt)}`] = tt
            })), Bt
          }(rt, this._config.disable_capture_url_hashes);
          qg(tt, Bt)
        }
        return tt
      }
      safe_merge(tt) {
        return Ag(this.props, (function(rt, Bt) {
          Bt in tt || (tt[Bt] = rt)
        })), tt
      }
      update_config(tt, rt, Bt) {
        const kt = tt.persistence !== rt.persistence,
          St = !((tt, rt) => {
            if (tt.length !== rt.length) return !1;
            const Bt = [...tt].sort(),
              kt = [...rt].sort();
            return Bt.every(((tt, rt) => tt === kt[rt]))
          })(tt.cookie_persisted_properties || [], rt.cookie_persisted_properties || []),
          Nt = kt || St,
          gt = tt.cookieWinsOnConflict !== rt.cookieWinsOnConflict,
          Lt = tt.disable_persistence || !!Bt,
          Yt = !!this._disabled && !Lt;
        Lt || this._syncCookieProperties(rt, Yt), this._config = tt, !Lt && (kt || St || gt) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(XS(XS({}, tt), {}, {
          cookie_persisted_properties: rt.cookie_persisted_properties
        }), Yt));
        const Dt = Nt || gt ? this._buildStorage(tt) : this.NBt;
        this._truncateExistingPersonInfoForCookie();
        const dt = this._resolveSplitStorage(tt),
          xt = Nt || dt !== this._splitStorage,
          nt = !Lt && (xt || tt.cross_subdomain_cookie !== this._cross_subdomain || tt.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Yt);
        this._storageMigrationInProgress = xt;
        try {
          if (this._default_expiry = this._expire_days = tt.cookie_expiration, this.set_disabled(Lt), this.set_cross_subdomain(tt.cross_subdomain_cookie), this.set_secure(tt.secure_cookie), xt) {
            const tt = this.props;
            this.clear(), this.NBt = Dt, this._splitStorage = dt, this.props = tt, this.save()
          } else gt && (this.NBt = Dt, Lt || (delete this._slotState[YD], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, nt && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const tt = this.props[Or];
        if (!this._storesIdentityInCookie || !wB(tt) || "string" != typeof tt.r) return;
        const rt = LD(tt.r),
          Bt = "string" == typeof tt.u ? LD(tt.u) : tt.u;
        rt === tt.r && Bt === tt.u || this._setProp(Or, XS(XS({}, tt), {}, {
          r: rt,
          u: Bt
        }))
      }
      set_disabled(tt) {
        this._disabled = tt, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(tt) {
        tt !== this._cross_subdomain && (this._cross_subdomain = tt, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(tt) {
        tt !== this._secure && (this._secure = tt, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(tt, rt) {
        const Bt = this.props.__timers || {};
        Bt[tt] = rt, this._setProp(pt, Bt), this.save()
      }
      remove_event_timer(tt) {
        const rt = this.props.__timers || {},
          Bt = rt[tt];
        return OB(Bt) || (delete rt[tt], this._setProp(pt, rt), this.save()), Bt
      }
      get_property(tt) {
        return this.props[tt]
      }
      set_property(tt, rt) {
        this._setProp(tt, rt), this.save()
      }
      _setProp(tt, rt) {
        let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kt;
        const St = this.props[tt];
        this.props[tt] = rt, Bt && ("distinct_id" !== tt && "$user_state" !== tt || St === rt || (this._localIdentityChangePending = !0), nD(tt) && !UD(St, rt) && this._metaIdentifierChangePending.add(tt), this._markPendingCrossTabFeatureFlagChanges(tt, St, rt), (null === (kt = pY(tt)) || void 0 === kt ? void 0 : kt.volatile) || this._markGroupDirty(tt))
      }
      _deleteProp(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[tt], rt && (dD(tt) && this._setCrossTabFeatureFlagChangesPending(tt, !0), nD(tt) && this._metaIdentifierChangePending.add(tt), this._markGroupDirty(tt))
      }
      _markGroupDirty(tt) {
        var rt;
        const Bt = null === (rt = pY(tt)) || void 0 === rt ? void 0 : rt.storageGroup;
        Bt && (this._slotWriteState(Bt).gC = !0)
      }
      _slotWriteState(tt) {
        return this._slotState[tt] || (this._slotState[tt] = {})
      }
    };
    const fD = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      KD = "events",
      ZD = "cancelEvents",
      XD = "popover",
      QD = "api",
      wD = "widget",
      hD = "survey shown",
      OD = "survey dismissed",
      jD = "survey sent",
      PD = "$survey_id",
      cD = "$survey_iteration",
      bD = "$survey_last_seen_date",
      mD = "popover",
      yD = "inline";

    function FD(tt) {
      let rt = !0;
      return {
        dispose() {
          if (rt) {
            rt = !1;
            const Bt = tt();
            Bt && QB(Bt.then) && Bt.then(void 0, (() => {}))
          }
        }
      }
    }
    const pD = "product tour shown",
      aD = "$product_tour_last_seen_date",
      sD = "$product_tour_type",
      CD = ug("[RateLimiter]");
    var VD = class {
      constructor(tt) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = tt => {
          const rt = tt.text;
          if (rt && rt.length) try {
            (JSON.parse(rt).quota_limited || []).forEach((tt => {
              CD.info(`${tt||"events"} is quota limited.`), this.serverLimits[tt] = (new Date).getTime() + 6e4
            }))
          } catch (tt) {
            return void CD.warn(`could not rate limit - continuing. Error: "${null==tt?void 0:tt.message}"`, {
              text: rt
            })
          }
        }, this.instance = tt, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var tt;
        return (null === (tt = this.instance.config.rate_limiting) || void 0 === tt ? void 0 : tt.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var tt;
        return Math.max((null === (tt = this.instance.config.rate_limiting) || void 0 === tt ? void 0 : tt.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var rt, Bt, kt;
        const {
          captureEventsBurstLimit: St,
          captureEventsPerSecond: Nt
        } = this, gt = (new Date).getTime(), Lt = null !== (rt = null === (Bt = this.instance.persistence) || void 0 === Bt ? void 0 : Bt.get_property("$capture_rate_limit")) && void 0 !== rt ? rt : {
          tokens: St,
          last: gt
        };
        Lt.tokens += (gt - Lt.last) / 1e3 * Nt, Lt.last = gt, Lt.tokens > St && (Lt.tokens = St);
        const Yt = 1 > Lt.tokens;
        if (Yt || tt || (Lt.tokens = Math.max(0, Lt.tokens - 1)), Yt && !tt) {
          const tt = (mB(Lt.dropped) ? Lt.dropped : 0) + 1;
          Lt.dropped = tt, !this.lastEventRateLimited && this._captureWarning(tt) && (Lt.dropped = 0)
        }
        return this.lastEventRateLimited = Yt, null === (kt = this.instance.persistence) || void 0 === kt || kt.set_property("$capture_rate_limit", Lt), {
          isRateLimited: Yt,
          remainingTokens: Lt.tokens
        }
      }
      _isPropertyAllowed(tt) {
        const rt = this.instance.config.property_denylist;
        return !XB(rt) || !rt.includes(tt)
      }
      _triggeringPage() {
        var tt;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == rB ? void 0 : rB.pathname)) return `${null!==(tt=rB.origin)&&void 0!==tt?tt:""}${rB.pathname}`
      }
      _captureWarning(tt) {
        var rt, Bt;
        const {
          captureEventsBurstLimit: kt,
          captureEventsPerSecond: St
        } = this, Nt = this._triggeringPage(), gt = this._isPropertyAllowed("$session_id") ? null === (rt = (Bt = this.instance).get_session_id) || void 0 === rt ? void 0 : rt.call(Bt) : void 0, Lt = [`${tt} event(s) dropped since the last warning`, Nt ? `triggered on ${Nt}` : void 0, gt ? `session ${gt}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Lt}. Config is set to ${St} events per second and ${kt} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(tt) {
        const rt = this.serverLimits[tt || "events"] || !1;
        return !1 !== rt && (new Date).getTime() < rt
      }
    };
    const TD = ug("[RemoteConfig]");
    var uD = class {
      constructor(tt) {
        this._instance = tt
      }
      get remoteConfig() {
        var tt;
        return null === (tt = YB._POSTHOG_REMOTE_CONFIG) || void 0 === tt || null === (tt = tt[this._instance.config.token]) || void 0 === tt ? void 0 : tt.config
      }
      _loadRemoteConfigJs(tt) {
        var rt, Bt, kt;
        (null === (rt = YB.__PosthogExtensions__) || void 0 === rt ? void 0 : rt.loadExternalDependency) ? null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (kt = Bt.loadExternalDependency) || void 0 === kt || kt.call(Bt, this._instance, "remote-config", (() => tt(this.remoteConfig))): tt()
      }
      _loadRemoteConfigJSON(tt) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: tt
        })
      }
      load() {
        try {
          if (this.remoteConfig) return TD.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void TD.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((tt => {
            if (!tt) return TD.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((tt => {
              this._onRemoteConfig(tt.json, tt)
            }));
            this._onRemoteConfig(tt)
          }))
        } catch (kt) {
          TD.error("Error loading remote config", kt), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(tt, rt) {
        !tt && rt && (0 === rt.statusCode ? rt.error || TD.warn("Failed to fetch remote config from PostHog.") : TD.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(tt ? {
            ok: !0,
            config: tt
          } : {
            ok: !1
          })
        } catch (tt) {
          TD.error("Error applying remote config", tt)
        }
        if (!1 !== (null == tt ? void 0 : tt.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Bt;
          null === (Bt = this._instance.featureFlags) || void 0 === Bt || Bt.ensureFlagsLoaded()
        } catch (tt) {
          TD.error("Error loading feature flags", tt)
        }
      }
    };
    var JD = Uint8Array,
      AD = Uint16Array,
      qD = Uint32Array,
      zD = new JD([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      lD = new JD([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      oD = new JD([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      eD = function(tt, rt) {
        for (var Bt = new AD(31), kt = 0; 31 > kt; ++kt) Bt[kt] = rt += 1 << tt[kt - 1];
        var St = new qD(Bt[30]);
        for (kt = 1; 30 > kt; ++kt)
          for (var Nt = Bt[kt]; Bt[kt + 1] > Nt; ++Nt) St[Nt] = Nt - Bt[kt] << 5 | kt;
        return [Bt, St]
      },
      HD = eD(zD, 2),
      vD = HD[1];
    HD[0][28] = 258, vD[258] = 28;
    for (var ID = eD(lD, 0)[1], GD = new AD(32768), RD = 0; 32768 > RD; ++RD) {
      var ED = (43690 & RD) >>> 1 | (21845 & RD) << 1;
      GD[RD] = ((65280 & (ED = (61680 & (ED = (52428 & ED) >>> 2 | (13107 & ED) << 2)) >>> 4 | (3855 & ED) << 4)) >>> 8 | (255 & ED) << 8) >>> 1
    }
    var td = function(tt, rt, Bt) {
        for (var kt = tt.length, St = 0, Nt = new AD(rt); kt > St; ++St) ++Nt[tt[St] - 1];
        var gt, Lt = new AD(rt);
        for (St = 0; rt > St; ++St) Lt[St] = Lt[St - 1] + Nt[St - 1] << 1;
        if (Bt) {
          gt = new AD(1 << rt);
          var Yt = 15 - rt;
          for (St = 0; kt > St; ++St)
            if (tt[St])
              for (var Dt = St << 4 | tt[St], dt = rt - tt[St], xt = Lt[tt[St] - 1]++ << dt, nt = xt | (1 << dt) - 1; nt >= xt; ++xt) gt[GD[xt] >>> Yt] = Dt
        } else
          for (gt = new AD(kt), St = 0; kt > St; ++St) gt[St] = GD[Lt[tt[St] - 1]++] >>> 15 - tt[St];
        return gt
      },
      rd = new JD(288);
    for (RD = 0; 144 > RD; ++RD) rd[RD] = 8;
    for (RD = 144; 256 > RD; ++RD) rd[RD] = 9;
    for (RD = 256; 280 > RD; ++RD) rd[RD] = 7;
    for (RD = 280; 288 > RD; ++RD) rd[RD] = 8;
    var Bd = new JD(32);
    for (RD = 0; 32 > RD; ++RD) Bd[RD] = 5;
    var kd = td(rd, 9, 0),
      Sd = td(Bd, 5, 0),
      Nd = function(tt) {
        return (tt / 8 | 0) + (7 & tt && 1)
      },
      gd = function(tt, rt, Bt) {
        (null == rt || 0 > rt) && (rt = 0), (null == Bt || Bt > tt.length) && (Bt = tt.length);
        var kt = new(tt instanceof AD ? AD : tt instanceof qD ? qD : JD)(Bt - rt);
        return kt.set(tt.subarray(rt, Bt)), kt
      },
      Ld = function(tt, rt, Bt) {
        var kt = rt / 8 | 0;
        tt[kt] |= Bt <<= 7 & rt, tt[kt + 1] |= Bt >>> 8
      },
      Yd = function(tt, rt, Bt) {
        var kt = rt / 8 | 0;
        tt[kt] |= Bt <<= 7 & rt, tt[kt + 1] |= Bt >>> 8, tt[kt + 2] |= Bt >>> 16
      },
      Dd = function(tt, rt) {
        for (var Bt = [], kt = 0; tt.length > kt; ++kt) tt[kt] && Bt.push({
          s: kt,
          f: tt[kt]
        });
        var St = Bt.length,
          Nt = Bt.slice();
        if (!St) return [new JD(0), 0];
        if (1 == St) {
          var gt = new JD(Bt[0].s + 1);
          return gt[Bt[0].s] = 1, [gt, 1]
        }
        Bt.sort((function(tt, rt) {
          return tt.f - rt.f
        })), Bt.push({
          s: -1,
          f: 25001
        });
        var Lt = Bt[0],
          Yt = Bt[1],
          Dt = 0,
          dt = 1,
          xt = 2;
        for (Bt[0] = {
            s: -1,
            f: Lt.f + Yt.f,
            l: Lt,
            r: Yt
          }; dt != St - 1;) Lt = Bt[Bt[xt].f > Bt[Dt].f ? Dt++ : xt++], Yt = Bt[Dt != dt && Bt[xt].f > Bt[Dt].f ? Dt++ : xt++], Bt[dt++] = {
          s: -1,
          f: Lt.f + Yt.f,
          l: Lt,
          r: Yt
        };
        var nt = Nt[0].s;
        for (kt = 1; St > kt; ++kt) Nt[kt].s > nt && (nt = Nt[kt].s);
        var Ut = new AD(nt + 1),
          Mt = dd(Bt[dt - 1], Ut, 0);
        if (Mt > rt) {
          kt = 0;
          var it = 0,
            Wt = Mt - rt,
            ft = 1 << Wt;
          for (Nt.sort((function(tt, rt) {
              return Ut[rt.s] - Ut[tt.s] || tt.f - rt.f
            })); St > kt; ++kt) {
            var Kt = Nt[kt].s;
            if (rt >= Ut[Kt]) break;
            it += ft - (1 << Mt - Ut[Kt]), Ut[Kt] = rt
          }
          for (it >>>= Wt; it > 0;) {
            var Zt = Nt[kt].s;
            rt > Ut[Zt] ? it -= 1 << rt - Ut[Zt]++ - 1 : ++kt
          }
          for (; kt >= 0 && it; --kt) {
            var Xt = Nt[kt].s;
            Ut[Xt] == rt && (--Ut[Xt], ++it)
          }
          Mt = rt
        }
        return [new JD(Ut), Mt]
      },
      dd = function(tt, rt, Bt) {
        return -1 == tt.s ? Math.max(dd(tt.l, rt, Bt + 1), dd(tt.r, rt, Bt + 1)) : rt[tt.s] = Bt
      },
      xd = function(tt) {
        for (var rt = tt.length; rt && !tt[--rt];);
        for (var Bt = new AD(++rt), kt = 0, St = tt[0], Nt = 1, gt = function(tt) {
            Bt[kt++] = tt
          }, Lt = 1; rt >= Lt; ++Lt)
          if (tt[Lt] == St && Lt != rt) ++Nt;
          else {
            if (!St && Nt > 2) {
              for (; Nt > 138; Nt -= 138) gt(32754);
              Nt > 2 && (gt(Nt > 10 ? Nt - 11 << 5 | 28690 : Nt - 3 << 5 | 12305), Nt = 0)
            } else if (Nt > 3) {
              for (gt(St), --Nt; Nt > 6; Nt -= 6) gt(8304);
              Nt > 2 && (gt(Nt - 3 << 5 | 8208), Nt = 0)
            }
            for (; Nt--;) gt(St);
            Nt = 1, St = tt[Lt]
          } return [Bt.subarray(0, kt), rt]
      },
      nd = function(tt, rt) {
        for (var Bt = 0, kt = 0; rt.length > kt; ++kt) Bt += tt[kt] * rt[kt];
        return Bt
      },
      Ud = function(tt, rt, Bt) {
        var kt = Bt.length,
          St = Nd(rt + 2);
        tt[St] = 255 & kt, tt[St + 1] = kt >>> 8, tt[St + 2] = 255 ^ tt[St], tt[St + 3] = 255 ^ tt[St + 1];
        for (var Nt = 0; kt > Nt; ++Nt) tt[St + Nt + 4] = Bt[Nt];
        return 8 * (St + 4 + kt)
      },
      Md = function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt) {
        Ld(rt, dt++, Bt), ++St[256];
        for (var xt = Dd(St, 15), nt = xt[0], Ut = xt[1], Mt = Dd(Nt, 15), it = Mt[0], Wt = Mt[1], ft = xd(nt), Kt = ft[0], Zt = ft[1], Xt = xd(it), Qt = Xt[0], wt = Xt[1], ht = new AD(19), Ot = 0; Kt.length > Ot; ++Ot) ht[31 & Kt[Ot]]++;
        for (Ot = 0; Qt.length > Ot; ++Ot) ht[31 & Qt[Ot]]++;
        for (var jt = Dd(ht, 7), Pt = jt[0], ct = jt[1], bt = 19; bt > 4 && !Pt[oD[bt - 1]]; --bt);
        var mt, yt, Ft, pt, st = Dt + 5 << 3,
          Ct = nd(St, rd) + nd(Nt, Bd) + gt,
          Vt = nd(St, nt) + nd(Nt, it) + gt + 14 + 3 * bt + nd(ht, Pt) + (2 * ht[16] + 3 * ht[17] + 7 * ht[18]);
        if (Ct >= st && Vt >= st) return Ud(rt, dt, tt.subarray(Yt, Yt + Dt));
        if (Ld(rt, dt, 1 + (Ct > Vt)), dt += 2, Ct > Vt) {
          mt = td(nt, Ut, 0), yt = nt, Ft = td(it, Wt, 0), pt = it;
          var Tt = td(Pt, ct, 0);
          for (Ld(rt, dt, Zt - 257), Ld(rt, dt + 5, wt - 1), Ld(rt, dt + 10, bt - 4), dt += 14, Ot = 0; bt > Ot; ++Ot) Ld(rt, dt + 3 * Ot, Pt[oD[Ot]]);
          dt += 3 * bt;
          for (var ut = [Kt, Qt], Jt = 0; 2 > Jt; ++Jt) {
            var At = ut[Jt];
            for (Ot = 0; At.length > Ot; ++Ot) Ld(rt, dt, Tt[qt = 31 & At[Ot]]), dt += Pt[qt], qt > 15 && (Ld(rt, dt, At[Ot] >>> 5 & 127), dt += At[Ot] >>> 12)
          }
        } else mt = kd, yt = rd, Ft = Sd, pt = Bd;
        for (Ot = 0; Lt > Ot; ++Ot)
          if (kt[Ot] > 255) {
            var qt;
            Yd(rt, dt, mt[257 + (qt = kt[Ot] >>> 18 & 31)]), dt += yt[qt + 257], qt > 7 && (Ld(rt, dt, kt[Ot] >>> 23 & 31), dt += zD[qt]);
            var zt = 31 & kt[Ot];
            Yd(rt, dt, Ft[zt]), dt += pt[zt], zt > 3 && (Yd(rt, dt, kt[Ot] >>> 5 & 8191), dt += lD[zt])
          } else Yd(rt, dt, mt[kt[Ot]]), dt += yt[kt[Ot]];
        return Yd(rt, dt, mt[256]), dt + yt[256]
      },
      Wd = new qD([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      fd = (new JD(0), function() {
        for (var tt = new qD(256), rt = 0; 256 > rt; ++rt) {
          for (var Bt = rt, kt = 9; --kt;) Bt = (1 & Bt && 3988292384) ^ Bt >>> 1;
          tt[rt] = Bt
        }
        return tt
      }()),
      Kd = function(tt, rt, Bt) {
        for (; Bt; ++rt) tt[rt] = Bt, Bt >>>= 8
      };
    const Zd = !!kB || !!BB,
      Xd = new WeakMap,
      Qd = "text/plain";
    let wd = 0,
      hd = !1;
    const Od = (tt, rt) => {
        const [Bt, kt] = tt.split("#"), [St, Nt] = Bt.split("?");
        if (!Nt) return tt;
        const gt = Nt.split("&").filter((tt => tt.split("=")[0] !== rt)).join("&");
        return `${St}${gt?`?${gt}`:""}${kt?`#${kt}`:""}`
      },
      jd = function(tt, rt) {
        let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kt;
        const [St, Nt] = tt.split("?"), gt = XS({}, rt), Lt = null !== (kt = null == Nt ? void 0 : Nt.split("&").map((tt => {
          var rt;
          const [kt, St] = tt.split("="), Nt = Bt && null !== (rt = gt[kt]) && void 0 !== rt ? rt : St;
          return delete gt[kt], `${kt}=${Nt}`
        }))) && void 0 !== kt ? kt : [], Yt = function(tt) {
          let rt, Bt, kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const St = [];
          return Ag(tt, (function(tt, kt) {
            OB(tt) || OB(kt) || "undefined" === kt || (rt = encodeURIComponent((tt => tt instanceof File)(tt) ? tt.name : tt.toString()), Bt = encodeURIComponent(kt), St[St.length] = Bt + "=" + rt)
          })), St.join(kt)
        }(gt);
        return Yt && Lt.push(Yt), Lt.length > 0 ? `${St}?${Lt.join("&")}` : St
      },
      Pd = tt => {
        if (tt._encodedBody) return tt._encodedBody;
        const {
          data: rt,
          compression: Bt
        } = tt;
        if (!rt) return;
        if (Bt === fD.GZipJS) {
          const tt = function(tt, rt) {
            void 0 === rt && (rt = {});
            var Bt = function() {
                var tt = 4294967295;
                return {
                  p(rt) {
                    for (var Bt = tt, kt = 0; rt.length > kt; ++kt) Bt = fd[255 & Bt ^ rt[kt]] ^ Bt >>> 8;
                    tt = Bt
                  },
                  d: () => 4294967295 ^ tt
                }
              }(),
              kt = tt.length;
            Bt.p(tt);
            var St, Nt, gt, Lt, Yt = (Lt = 10 + ((St = rt).filename && St.filename.length + 1 || 0), function(tt, rt, Bt, kt, St, Nt) {
                var gt = tt.length,
                  Lt = new JD(kt + gt + 5 * (1 + Math.floor(gt / 7e3)) + 8),
                  Yt = Lt.subarray(kt, Lt.length - 8),
                  Dt = 0;
                if (!rt || 8 > gt)
                  for (var dt = 0; gt >= dt; dt += 65535) {
                    var xt = dt + 65535;
                    gt > xt ? Dt = Ud(Yt, Dt, tt.subarray(dt, xt)) : (Yt[dt] = Nt, Dt = Ud(Yt, Dt, tt.subarray(dt, gt)))
                  } else {
                    for (var nt = Wd[rt - 1], Ut = nt >>> 13, Mt = 8191 & nt, it = (1 << Bt) - 1, Wt = new AD(32768), ft = new AD(it + 1), Kt = Math.ceil(Bt / 3), Zt = 2 * Kt, Xt = function(rt) {
                        return (tt[rt] ^ tt[rt + 1] << Kt ^ tt[rt + 2] << Zt) & it
                      }, Qt = new qD(25e3), wt = new AD(288), ht = new AD(32), Ot = 0, jt = 0, Pt = (dt = 0, 0), ct = 0, bt = 0; gt > dt; ++dt) {
                      var mt = Xt(dt),
                        yt = 32767 & dt,
                        Ft = ft[mt];
                      if (Wt[yt] = Ft, ft[mt] = yt, dt >= ct) {
                        var pt = gt - dt;
                        if ((Ot > 7e3 || Pt > 24576) && pt > 423) {
                          Dt = Md(tt, Yt, 0, Qt, wt, ht, jt, Pt, bt, dt - bt, Dt), Pt = Ot = jt = 0, bt = dt;
                          for (var st = 0; 286 > st; ++st) wt[st] = 0;
                          for (st = 0; 30 > st; ++st) ht[st] = 0
                        }
                        var Ct = 2,
                          Vt = 0,
                          Tt = Mt,
                          ut = yt - Ft & 32767;
                        if (pt > 2 && mt == Xt(dt - ut))
                          for (var Jt = Math.min(Ut, pt) - 1, At = Math.min(32767, dt), qt = Math.min(258, pt); At >= ut && --Tt && yt != Ft;) {
                            if (tt[dt + Ct] == tt[dt + Ct - ut]) {
                              for (var zt = 0; qt > zt && tt[dt + zt] == tt[dt + zt - ut]; ++zt);
                              if (zt > Ct) {
                                if (Ct = zt, Vt = ut, zt > Jt) break;
                                var lt = Math.min(ut, zt - 2),
                                  ot = 0;
                                for (st = 0; lt > st; ++st) {
                                  var et = dt - ut + st + 32768 & 32767,
                                    Ht = et - Wt[et] + 32768 & 32767;
                                  Ht > ot && (ot = Ht, Ft = et)
                                }
                              }
                            }
                            ut += (yt = Ft) - (Ft = Wt[yt]) + 32768 & 32767
                          }
                        if (Vt) {
                          Qt[Pt++] = 268435456 | vD[Ct] << 18 | ID[Vt];
                          var vt = 31 & vD[Ct],
                            It = 31 & ID[Vt];
                          jt += zD[vt] + lD[It], ++wt[257 + vt], ++ht[It], ct = dt + Ct, ++Ot
                        } else Qt[Pt++] = tt[dt], ++wt[tt[dt]]
                      }
                    }
                    Dt = Md(tt, Yt, Nt, Qt, wt, ht, jt, Pt, bt, dt - bt, Dt)
                  }
                return gd(Lt, 0, kt + Nd(Dt) + 8)
              }(Nt = tt, null == (gt = rt).level ? 6 : gt.level, null == gt.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Nt.length)))) : 12 + gt.mem, Lt, 0, !0)),
              Dt = Yt.length;
            return function(tt, rt) {
              var Bt = rt.filename;
              if (tt[0] = 31, tt[1] = 139, tt[2] = 8, tt[8] = 2 > rt.level ? 4 : 9 == rt.level ? 2 : 0, tt[9] = 3, 0 != rt.mtime && Kd(tt, 4, Math.floor(new Date(rt.mtime || Date.now()) / 1e3)), Bt) {
                tt[3] = 8;
                for (var kt = 0; Bt.length >= kt; ++kt) tt[kt + 10] = Bt.charCodeAt(kt)
              }
            }(Yt, rt), Kd(Yt, Dt - 8, Bt.d()), Kd(Yt, Dt - 4, kt), Yt
          }(function(tt) {
            var rt = tt.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(tt);
            for (var Bt = new JD(tt.length + (tt.length >>> 1)), kt = 0, St = function(tt) {
                Bt[kt++] = tt
              }, Nt = 0; rt > Nt; ++Nt) {
              if (kt + 5 > Bt.length) {
                var gt = new JD(kt + 8 + (rt - Nt << 1));
                gt.set(Bt), Bt = gt
              }
              var Lt = tt.charCodeAt(Nt);
              128 > Lt ? St(Lt) : 2048 > Lt ? (St(192 | Lt >>> 6), St(128 | 63 & Lt)) : Lt > 55295 && 57344 > Lt ? (St(240 | (Lt = 65536 + (1047552 & Lt) | 1023 & tt.charCodeAt(++Nt)) >>> 18), St(128 | Lt >>> 12 & 63), St(128 | Lt >>> 6 & 63), St(128 | 63 & Lt)) : (St(224 | Lt >>> 12), St(128 | Lt >>> 6 & 63), St(128 | 63 & Lt))
            }
            return gd(Bt, 0, kt)
          }(TY(rt)), {
            mtime: 0
          });
          return {
            contentType: Qd,
            body: tt.buffer.slice(tt.byteOffset, tt.byteOffset + tt.byteLength),
            estimatedSize: tt.byteLength
          }
        }
        if (Bt === fD.Base64) {
          const tt = function(tt) {
              return tt ? btoa(encodeURIComponent(tt).replace(/%([0-9A-F]{2})/g, ((tt, rt) => String.fromCharCode(parseInt(rt, 16))))) : tt
            }(TY(rt)),
            Bt = (tt => "data=" + encodeURIComponent("string" == typeof tt ? tt : TY(tt)))(tt);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Bt,
            estimatedSize: new Blob([Bt]).size
          }
        }
        const kt = TY(rt);
        return {
          contentType: "application/json",
          body: kt,
          estimatedSize: new Blob([kt]).size
        }
      },
      cd = tt => {
        const rt = () => "sendBeacon" === tt.transport ? {
          url: jd(tt.url, {
            compression: fD.Base64
          }),
          encodedBody: Pd(XS(XS({}, tt), {}, {
            compression: fD.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Od(tt.url, "compression"),
          encodedBody: Pd(XS(XS({}, tt), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Bt;
        try {
          Bt = Pd(tt)
        } catch (Bt) {
          if (XN(tt.compression, JY(tt.url, "compression"))) return Tg.error("Failed to gzip request body, sending uncompressed payload", Bt), rt();
          throw Bt
        }
        return Bt && XN(tt.compression, JY(tt.url, "compression")) && !((kt = Bt.body) instanceof ArrayBuffer ? ZN(new Uint8Array(kt)) : ArrayBuffer.isView(kt) && ZN(new Uint8Array(kt.buffer, kt.byteOffset, kt.byteLength))) ? (hd = !0, rt()) : {
          url: tt.url,
          encodedBody: Bt
        };
        var kt
      },
      bd = tt => {
        try {
          return cd(tt)
        } catch (Nt) {
          var rt;
          return Tg.error(Nt), void(null === (rt = tt.callback) || void 0 === rt || rt.call(tt, {
            statusCode: 0,
            error: Nt
          }))
        }
      },
      md = function() {
        var tt = lB((function*(tt) {
          const rt = yield function(tt) {
            return PN.apply(this, arguments)
          }(TY(tt.data), Nt.DEBUG, {
            rethrow: !0
          });
          if (!rt) return tt;
          const Bt = yield rt.arrayBuffer();
          return XS(XS({}, tt), {}, {
            _encodedBody: {
              contentType: Qd,
              body: Bt,
              estimatedSize: Bt.byteLength
            }
          })
        }));
        return function(rt) {
          return tt.apply(this, arguments)
        }
      }(),
      yd = /Failed to fetch|NetworkError|Load failed/i,
      Fd = tt => "TypeError" === (null == tt ? void 0 : tt.name) && yd.test((null == tt ? void 0 : tt.message) || ""),
      pd = tt => {
        try {
          const rt = function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof tt || !tt) return;
            const Bt = tt.trim(),
              kt = /^\d+\s*,/.test(Bt) ? Bt.slice(0, Bt.indexOf(",")).trim() : Bt;
            if (/^\d+$/.test(kt)) {
              const tt = 1e3 * Math.min(Number(kt), 300);
              return tt > 0 ? tt : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(kt)) return;
            const St = /^\w{3} \w{3} /.test(kt) ? kt + " GMT" : kt,
              Nt = Date.parse(St) - rt;
            return Number.isFinite(Nt) && Nt > 0 ? Math.min(Nt, LS) : void 0
          }(tt());
          return OB(rt) ? void 0 : Math.min(rt, 3e4)
        } catch (tt) {
          return
        }
      },
      sd = tt => {
        const rt = bd(tt);
        if (!rt) return;
        const Bt = new kB;
        Xd.set(Bt, !0);
        const {
          url: kt,
          encodedBody: St
        } = rt;
        Bt.open(tt.method || "GET", kt, !0);
        const {
          contentType: Nt,
          body: gt
        } = null != St ? St : {};
        Ag(tt.headers, (function(tt, rt) {
          Bt.setRequestHeader(rt, tt)
        })), Nt && Bt.setRequestHeader("Content-Type", Nt), tt.timeout && (Bt.timeout = tt.timeout), Bt.onreadystatechange = () => {
          if (4 === Bt.readyState) {
            var rt;
            const kt = {
              statusCode: Bt.status,
              text: Bt.responseText
            };
            if (200 === Bt.status) try {
              kt.json = JSON.parse(Bt.responseText)
            } catch (tt) {}
            null === (rt = tt.callback) || void 0 === rt || rt.call(tt, kt, pd((() => Bt.getResponseHeader("Retry-After"))))
          }
        }, Bt.send(gt)
      },
      Cd = tt => {
        const rt = bd(tt);
        if (!rt) return;
        const {
          url: Bt,
          encodedBody: kt
        } = rt, {
          contentType: St,
          body: Nt,
          estimatedSize: gt
        } = null != kt ? kt : {}, Lt = new Headers;
        Ag(tt.headers, (function(tt, rt) {
          Lt.append(rt, tt)
        })), St && Lt.append("Content-Type", St);
        let Yt = null,
          Dt = !1;
        if (SB) {
          const rt = new SB;
          Yt = {
            signal: rt.signal,
            timeout: setTimeout((() => {
              Dt = !0;
              try {
                rt.abort(xS("AbortError", "PostHog request timed out" + ((Bt = tt.timeout) ? ` after ${Bt}ms` : "")))
              } catch (tt) {
                xt(tt)
              }
              var Bt
            }), tt.timeout)
          }
        }
        let dt = !1;
        const xt = rt => {
          var Bt;
          dt || (dt = !0, Dt && "AbortError" === (null == rt ? void 0 : rt.name) || Fd(rt) ? Tg.warn(rt) : Tg.error(rt), null === (Bt = tt.callback) || void 0 === Bt || Bt.call(tt, {
            statusCode: 0,
            error: rt
          }))
        };
        let nt = 0;
        const Ut = () => {
          wd -= nt, nt = 0, Yt && clearTimeout(Yt.timeout)
        };
        try {
          const rt = XS({
              method: (null == tt ? void 0 : tt.method) || "GET",
              headers: Lt,
              referrerPolicy: "strict-origin",
              body: Nt,
              signal: null == Yt ? void 0 : Yt.signal
            }, tt.fetchOptions),
            kt = null != gt ? gt : OB(Nt) ? 0 : void 0;
          rt.keepalive = "POST" === rt.method && !tt._keepaliveDisabled && !1 !== rt.keepalive && rt.body === Nt && !OB(kt) && kt >= 0 && 52428.8 > wd + kt, rt.keepalive && (nt = kt, wd += nt), BB(Bt, rt).then((rt => rt.text().then((Bt => {
            var kt;
            if (dt) return;
            const St = {
              statusCode: rt.status,
              text: Bt
            };
            if (200 === rt.status) try {
              St.json = JSON.parse(Bt)
            } catch (tt) {
              Tg.error(tt)
            }
            dt = !0, Ut(), null === (kt = tt.callback) || void 0 === kt || kt.call(tt, St, pd((() => rt.headers.get("Retry-After"))))
          })))).catch((tt => {
            Ut(), xt(tt)
          })).finally(Ut)
        } catch (tt) {
          Ut(), xt(tt)
        }
      },
      Vd = tt => {
        try {
          var rt;
          const {
            url: Bt,
            encodedBody: kt
          } = cd(tt), {
            contentType: St,
            body: Nt,
            estimatedSize: gt
          } = null != kt ? kt : {};
          if (!Nt) return;
          const Lt = Nt instanceof Blob ? Nt : new Blob([Nt], {
            type: St
          });
          if (Er.sendBeacon(Bt, Lt)) return;
          const Yt = XB(tt.data) ? tt.data : null === (rt = tt.data) || void 0 === rt ? void 0 : rt.batch;
          if (XB(Yt) && Yt.length > 1 && (null != gt ? gt : 0) > 16384) {
            const rt = Math.ceil(Yt.length / 2),
              Bt = rt => XB(tt.data) ? rt : XS(XS({}, tt.data), {}, {
                batch: rt
              });
            return Vd(XS(XS({}, tt), {}, {
              data: Bt(Yt.slice(0, rt))
            })), void Vd(XS(XS({}, tt), {}, {
              data: Bt(Yt.slice(rt))
            }))
          }
          Tg.warn(`Beacon of ~${null!=gt?gt:0} bytes was rejected by the browser, falling back to ${BB?"fetch":"XHR"}`), BB ? Cd(XS(XS({}, tt), {}, {
            _keepaliveDisabled: !0
          })) : sd(tt)
        } catch (tt) {
          Tg.warn("Beacon send failed", tt)
        }
      },
      Td = (tt, rt, Bt, kt) => {
        const St = "query" === kt ? "POST" === rt ? "sent_at" : "_" : void 0;
        return jd(Bt === fD.GZipJS ? Od(tt, "compression") : tt, XS(XS({}, St ? {
          [St]: Date.now().toString()
        } : {}), Bt === fD.GZipJS ? {} : {
          compression: Bt
        }))
      },
      ud = (() => {
        const tt = [];
        return BB && tt.push({
          transport: "fetch",
          method: Cd
        }), kB && tt.push({
          transport: "XHR",
          method: sd
        }), (null == Er ? void 0 : Er.sendBeacon) && tt.push({
          transport: "sendBeacon",
          method: Vd
        }), tt
      })();
    let Jd = !Zd && -1 === (null == gB ? void 0 : gB.indexOf("MSIE")) && -1 === (null == gB ? void 0 : gB.indexOf("Mozilla"));

    function Ad(tt, rt, Bt) {
      var kt, St, Nt;
      Bt && (rt = XS(XS({}, rt), {}, {
        callback: tt => Bt(tt)
      })), tt.__loaded ? Jd ? tt.__request_queue.push(rt) : tt.rateLimiter.isServerRateLimited(rt.batchKey) ? rt.fireCallbackOnDrop && (null === (St = rt.callback) || void 0 === St || St.call(rt, {
        statusCode: 429
      })) : (rt.transport = rt.transport || tt.config.api_transport, rt.headers = XS(XS({}, tt.config.request_headers), rt.headers), rt.compression = "best-available" === rt.compression ? null !== (kt = tt.compression) && void 0 !== kt ? kt : rt.compressionFallback : rt.compression, (OB(tt.config.disable_beacon) ? tt.config.__preview_disable_beacon : tt.config.disable_beacon) && (rt.disableTransport = ["sendBeacon"]), rt.fetchOptions = rt.fetchOptions || tt.config.fetch_options, ((tt, rt) => {
        var Bt, kt, St;
        const Nt = XS(XS({}, tt), {}, {
          callback: null != rt ? rt : rt => {
            var Bt;
            return null === (Bt = tt.callback) || void 0 === Bt ? void 0 : Bt.call(tt, rt)
          }
        });
        Nt.timeout = Nt.timeout || 6e4;
        const gt = null !== (Bt = Nt.transport) && void 0 !== Bt ? Bt : "fetch";
        "sendBeacon" === gt && OB(Nt.compression) && Nt.data && (Nt.compression = fD.Base64), "POST" === Nt.method && Nt.data && ("capture-body" === Nt.timestampMode ? Nt.data = (tt => {
          var rt, Bt;
          const kt = (XB(tt) ? tt : [tt]).map((tt => XS(XS({}, tt), tt.timestamp instanceof Date && !isNaN(tt.timestamp.getTime()) ? {
              timestamp: tt.timestamp.toISOString()
            } : {}))),
            St = kt[0];
          return {
            api_key: null !== (rt = null == St || null === (Bt = St.properties) || void 0 === Bt ? void 0 : Bt.token) && void 0 !== rt ? rt : null == St ? void 0 : St.token,
            batch: kt,
            sent_at: (new Date).toISOString()
          }
        })(Nt.data) : "body" === Nt.timestampMode && (Nt.data = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return XB(tt) ? tt.map((tt => XS(XS({}, tt), {}, {
            sent_at: rt
          }))) : XS(XS({}, tt), {}, {
            sent_at: rt
          })
        }(Nt.data))), Nt.url = Td(Nt.url, Nt.method, Nt.compression, Nt.timestampMode);
        const Lt = ud.filter((tt => !Nt.disableTransport || !tt.transport || !Nt.disableTransport.includes(tt.transport))),
          Yt = null !== (kt = null === (St = function(tt, rt) {
            for (let Bt = 0; tt.length > Bt; Bt++)
              if (rt(tt[Bt])) return tt[Bt]
          }(Lt, (tt => tt.transport === gt))) || void 0 === St ? void 0 : St.method) && void 0 !== kt ? kt : Lt[0].method;
        if (!Yt) throw new Error("No available transport method");
        const Dt = tt => {
          try {
            Yt(tt)
          } catch (tt) {
            var rt;
            Fd(tt) ? Tg.warn(tt) : Tg.error(tt), null === (rt = Nt.callback) || void 0 === rt || rt.call(Nt, {
              statusCode: 0,
              error: tt
            })
          }
        };
        "sendBeacon" !== gt && !Nt.preferSyncCompression && Nt.data && Nt.compression === fD.GZipJS && NB && "undefined" != typeof Promise && !hd ? md(Nt).then((tt => {
          Dt(tt)
        })).catch((rt => {
          if (QN(rt)) return hd = !0, void Dt(XS(XS({}, Nt), {}, {
            compression: void 0,
            url: Td(tt.url, tt.method, void 0, tt.timestampMode)
          }));
          (tt => {
            if (!tt || "object" != typeof tt) return !1;
            const rt = "name" in tt ? String(tt.name) : "";
            return QN(tt) || rt === KN
          })(rt) && (hd = !0), Dt(Nt)
        })) : Dt(Nt)
      })(rt, ((kt, St) => {
        var Nt, gt, Lt;
        tt.rateLimiter.checkForLimiting(kt), 400 > kt.statusCode || null === (Nt = (gt = tt.config).on_request_error) || void 0 === Nt || Nt.call(gt, kt), Bt ? Bt(kt, St) : null === (Lt = rt.callback) || void 0 === Lt || Lt.call(rt, kt)
      }))) : rt.fireCallbackOnDrop && (null === (Nt = rt.callback) || void 0 === Nt || Nt.call(rt, {
        statusCode: 0
      }))
    }
    var qd = class {
      constructor(tt, rt) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = vB((null == rt ? void 0 : rt.flush_interval_ms) || 3e3, 250, 5e3, Tg.createLogger("flush interval"), 3e3), this._sendRequest = tt
      }
      enqueue(tt) {
        this._queue.push(tt), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const tt = this._queue.length > 0 ? this._formatQueue() : {},
          rt = Object.values(tt);
        [...rt.filter((tt => 0 === tt.url.indexOf("/e"))), ...rt.filter((tt => 0 !== tt.url.indexOf("/e")))].map((tt => {
          this._sendRequestSafely(XS(XS({}, tt), {}, {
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
          const tt = this._formatQueue();
          for (const rt in tt) this._sendRequestSafely(tt[rt])
        }
      }
      _sendRequestSafely(tt, rt) {
        try {
          this._sendRequest(tt, rt)
        } catch (tt) {
          Tg.error(tt)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const tt = {},
          rt = {};
        Ag(this._queue, (Bt => {
          var kt;
          const St = Bt,
            Nt = ((St ? St.batchKey : null) || St.url) + (St.batchGroup ? `:${St.batchGroup}` : "");
          OB(tt[Nt]) && (tt[Nt] = XS(XS({}, St), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), rt[Nt] = []), null === (kt = tt[Nt].data) || void 0 === kt || kt.push(St.data), St.callback && rt[Nt].push(St.callback)
        }));
        for (const Bt in rt) {
          const kt = rt[Bt];
          kt.length && (tt[Bt].callback = tt => {
            for (const rt of kt) rt(tt)
          })
        }
        return this._queue = [], tt
      }
    };
    const zd = ["retriesPerformedSoFar"];
    var ld = class {
        constructor(tt) {
          this._instance = tt, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!OB(Gr) && "onLine" in Gr.navigator) {
            if (this._areWeOnline = Gr.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Ig(Gr, "online", this._onlineListener), Ig(Gr, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(tt, rt) {
          let {
            retriesPerformedSoFar: Bt
          } = tt, kt = cN(tt, zd);
          yB(Bt) && (kt.url = jd(kt.url, {
            retry_count: Bt
          })), Ad(this._instance, rt ? XS(XS({}, kt), {}, {
            transport: rt
          }) : kt, ((tt, rt) => {
            var St;
            if (200 !== tt.statusCode && (400 > tt.statusCode || tt.statusCode >= 500)) {
              if ((0 === tt.statusCode ? 3 : 10) > (null != Bt ? Bt : 0)) return void this._enqueue(XS({
                retriesPerformedSoFar: Bt
              }, kt), rt);
              0 === tt.statusCode && Tg.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Bt?Bt:0} retries.`)
            }
            null === (St = kt.callback) || void 0 === St || St.call(kt, tt)
          }))
        }
        _enqueue(tt, rt) {
          const Bt = tt.retriesPerformedSoFar || 0;
          tt.retriesPerformedSoFar = Bt + 1;
          const kt = Math.max(function(tt) {
              const rt = 3e3 * Math.pow(2, tt),
                Bt = rt / 2,
                kt = Math.min(18e5, rt),
                St = (Math.random() - .5) * (kt - Bt);
              return Math.ceil(kt + St)
            }(Bt), null != rt ? rt : 0),
            St = Date.now() + kt;
          this._queue.push({
            retryAt: St,
            requestOptions: tt
          });
          let Nt = `Enqueued failed request for retry in ${kt}`;
          navigator.onLine || (Nt += " (Browser is offline)"), Tg.warn(Nt), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const tt = Date.now(),
            rt = [],
            Bt = this._queue.filter((Bt => tt > Bt.retryAt || (rt.push(Bt), !1)));
          if (this._queue = rt, Bt.length > 0)
            for (const {
                requestOptions: kt
              }
              of Bt) this.retriableRequest(kt)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, OB(Gr) || (this._onlineListener && (Gr.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Gr.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: tt
            }
            of this._queue) try {
            this._instance._send_request(XS(XS({}, tt), {}, {
              callback: XB(tt.data) ? void 0 : tt.callback,
              transport: "sendBeacon"
            }))
          } catch (kt) {
            Tg.error(kt)
          }
          this._queue = []
        }
      },
      od = class {
        constructor(tt) {
          this._instance = tt, this._updateScrollData = () => {
            var tt, rt, Bt, kt;
            this._context || (this._context = {});
            const St = this.scrollElement(),
              Nt = this.scrollY(),
              gt = St ? Math.max(0, St.scrollHeight - St.clientHeight) : 0,
              Lt = Nt + ((null == St ? void 0 : St.clientHeight) || 0),
              Yt = (null == St ? void 0 : St.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Nt), this._context.maxScrollY = Math.max(Nt, null !== (tt = this._context.maxScrollY) && void 0 !== tt ? tt : 0), this._context.maxScrollHeight = Math.max(gt, null !== (rt = this._context.maxScrollHeight) && void 0 !== rt ? rt : 0), this._context.lastContentY = Lt, this._context.maxContentY = Math.max(Lt, null !== (Bt = this._context.maxContentY) && void 0 !== Bt ? Bt : 0), this._context.maxContentHeight = Math.max(Yt, null !== (kt = this._context.maxContentHeight) && void 0 !== kt ? kt : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const tt = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), tt
        }
        startMeasuringScrollPosition() {
          Ig(Gr, "scroll", this._updateScrollData, {
            capture: !0
          }), Ig(Gr, "scrollend", this._updateScrollData, {
            capture: !0
          }), Ig(Gr, "resize", this._updateScrollData)
        }
        scrollElement() {
          var tt;
          if (!this._scrollRoot) return null == Gr || null === (tt = Gr.document) || void 0 === tt ? void 0 : tt.documentElement;
          {
            const tt = XB(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Bt of tt) {
              var rt;
              const tt = null == Gr || null === (rt = Gr.document) || void 0 === rt ? void 0 : rt.querySelector(Bt);
              if (tt) return tt
            }
          }
        }
        _scrollPosition(tt) {
          var rt, Bt;
          const kt = "y" === tt ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const tt = this.scrollElement();
            return tt && tt[kt] || 0
          }
          return Gr ? "y" === tt ? Gr.scrollY || Gr.pageYOffset || (null === (rt = Gr.document) || void 0 === rt || null === (rt = rt.documentElement) || void 0 === rt ? void 0 : rt.scrollTop) || 0 : Gr.scrollX || Gr.pageXOffset || (null === (Bt = Gr.document) || void 0 === Bt || null === (Bt = Bt.documentElement) || void 0 === Bt ? void 0 : Bt.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const ed = tt => rD(null == tt ? void 0 : tt.config.mask_personal_data_properties, null == tt ? void 0 : tt.config.custom_personal_data_properties, null == tt ? void 0 : tt.config.disable_capture_url_hashes);
    var Hd = class {
        constructor(tt, rt, Bt, kt) {
          this._onSessionIdCallback = tt => {
            const rt = this._getStored();
            if (rt && rt.sessionId === tt) return;
            const Bt = {
              sessionId: tt,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Xr]: Bt
            })
          }, this._instance = tt, this._sessionIdManager = rt, this._persistence = Bt, this._sessionSourceParamGenerator = kt || ed, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Xr]
        }
        getSetOnceProps() {
          var tt;
          const rt = null === (tt = this._getStored()) || void 0 === tt ? void 0 : tt.props;
          return rt ? "r" in rt ? BD(rt, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: rt.referringDomain,
            $pathname: rt.initialPathName,
            utm_source: rt.utm_source,
            utm_campaign: rt.utm_campaign,
            utm_medium: rt.utm_medium,
            utm_content: rt.utm_content,
            utm_term: rt.utm_term
          } : {}
        }
        getSessionProps() {
          const tt = {};
          return Ag(og(this.getSetOnceProps()), ((rt, Bt) => {
            "$current_url" === Bt && (Bt = "url"), tt[`$session_entry_${iB(Bt)}`] = rt
          })), tt
        }
      },
      vd = class {
        on(tt, rt) {
          return this._events[tt] || (this._events[tt] = []), this._events[tt].push(rt), () => {
            this._events[tt] = this._events[tt].filter((tt => tt !== rt))
          }
        }
        emit(tt, rt) {
          for (const Bt of this._events[tt] || []) Bt(rt);
          for (const Bt of this._events["*"] || []) Bt(tt, rt)
        }
        constructor() {
          this._events = {}
        }
      };
    const Id = ug("[SessionId]"),
      Gd = 864e5;
    var Rd = class {
      on(tt, rt) {
        return this._eventEmitter.on(tt, rt)
      }
      constructor(tt, rt, Bt) {
        var kt;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new vd, this._sessionHasBeenIdleTooLong = (tt, rt) => !(!yB(tt) || !yB(rt)) && Math.abs(tt - rt) > this.sessionTimeoutMs, !tt.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === tt.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = tt.config, this._persistence = tt.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = rt || SL, this._windowIdGenerator = Bt || SL;
        const St = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * vB(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Id.createLogger("session_idle_timeout_seconds"), 1800), tt.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + St + "_window_id", this._primary_window_exists_storage_key = "ph_" + St + "_primary_window_exists", this._canUseSessionStorage()) {
          const tt = jL._parse(this._window_id_storage_key),
            rt = jL._parse(this._primary_window_exists_storage_key);
          tt && !rt ? this._windowId = tt : jL._remove(this._window_id_storage_key), jL._set(this._primary_window_exists_storage_key, !0)
        }(null === (kt = this._config.bootstrap) || void 0 === kt ? void 0 : kt.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(tt) {
        return OB(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(tt), this._sessionId && tt(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((rt => rt !== tt))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && jL._is_supported()
      }
      _setWindowId(tt) {
        tt !== this._windowId && (this._windowId = tt, this._canUseSessionStorage() && jL._set(this._window_id_storage_key, tt))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? jL._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(tt) {
        const rt = this._lastPersistedActivityTimestamp;
        return !cB(rt) && !cB(tt) && 5e3 > Math.abs(tt - rt)
      }
      _setSessionId(tt, rt, Bt) {
        const kt = rt !== this._sessionActivityTimestamp,
          St = !(tt !== this._sessionId || Bt !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Bt, this._sessionActivityTimestamp = rt, this._sessionId = tt, St && !kt || St && this._isActivityChangeBelowGranularity(rt) || (this._lastPersistedActivityTimestamp = rt, this._persistence.register({
          [Et]: [rt, tt, Bt]
        }))
      }
      _useCrossTabRefreshHardening() {
        var tt;
        const rt = null === (tt = this._config) || void 0 === tt ? void 0 : tt.persistence_save_debounce_ms;
        return yB(rt) && rt > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Et) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var tt;
        if (cB(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, rt, Bt] = this._getSessionId();
        rt === this._sessionId && Bt === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Et]: [this._sessionActivityTimestamp, null !== (tt = this._sessionId) && void 0 !== tt ? tt : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [tt] = this._getSessionId(), rt = yB(tt) ? tt : 0, Bt = yB(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(rt, Bt)
      }
      _isSessionIdleAfterCrossTabRefresh(tt) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(tt, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const tt = this._persistence.props[Et];
        return XB(tt) && 2 === tt.length && tt.push(tt[0]), tt || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Bt = (tt => {
              const rt = tt.replace(/-/g, "");
              if (32 !== rt.length) throw new Error("Not a valid UUID");
              if ("7" !== rt[12]) throw new Error("Not a UUIDv7");
              return parseInt(rt.substring(0, 12), 16)
            })(tt);
            return Bt > rt + 6e4 ? void Id.error("Bootstrap sessionID cannot be in the future") : Bt
          } catch (tt) {
            return void Id.error("Invalid sessionID in bootstrap", tt)
          }
        }(tt);
        return !OB(Bt) && (rt ? this._pendingBootstrapSession = {
          sessionId: tt,
          sessionStartTimestamp: Bt
        } : this._setSessionId(tt, (new Date).getTime(), Bt), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Gr && (Gr.removeEventListener(or, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && jL._remove(this._primary_window_exists_storage_key)
        }, Ig(Gr, or, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const kt = rt || (new Date).getTime(),
          St = this._sessionId;
        if (Bt) this._lastCookieSyncTimestamp = kt;
        else if (cB(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > kt || kt - this._lastCookieSyncTimestamp >= 1e3) {
          var Nt, gt;
          null === (Nt = (gt = this._persistence).syncCookieProperties) || void 0 === Nt || Nt.call(gt), this._lastCookieSyncTimestamp = kt
        }
        let [, Lt, Yt] = this._getSessionId();
        const Dt = !OB(St) && Lt !== St,
          dt = this._freshestActivityTimestamp();
        let xt = this._getWindowId();
        const nt = this._pendingBootstrapSession,
          Ut = !!nt && (nt.sessionStartTimestamp > kt + 6e4 || kt - nt.sessionStartTimestamp > Gd),
          Mt = nt ? Ut : yB(Yt) && Math.abs(kt - Yt) > Gd;
        let it = !1,
          Wt = Dt,
          ft = !Lt || !!nt;
        const Kt = Lt;
        let Zt = !ft && !tt && this._sessionHasBeenIdleTooLong(kt, dt);
        if (Zt && (Zt = this._isSessionIdleAfterCrossTabRefresh(kt), Zt || Id.info("cross-tab refresh kept the session alive", {
            sessionId: Lt
          }), [, Lt, Yt] = this._getSessionId(), Zt || (ft = !Lt || !!nt)), ft || Zt || Mt) {
          Wt = !1;
          const tt = nt && !Ut;
          Lt = tt ? nt.sessionId : this._sessionIdGenerator(), xt = this._windowIdGenerator(), Id.info("new session ID assigned", {
            sessionId: Lt,
            windowId: xt,
            bootstrapped: !!tt,
            changeReason: {
              noSessionId: ft,
              activityTimeout: Zt,
              sessionPastMaximumLength: Mt
            }
          }), Yt = tt ? nt.sessionStartTimestamp : kt, this._pendingBootstrapSession = void 0, it = !0
        } else xt || (xt = this._windowIdGenerator(), it = !0), Wt = Wt || Lt !== Kt, Wt && (Id.info("adopted cross-tab session id", {
          sessionId: Lt,
          windowId: xt
        }), it = !0);
        const Xt = yB(dt) && tt && !Mt ? dt : kt,
          Qt = yB(Yt) ? Yt : (new Date).getTime();
        this._setWindowId(xt), this._setSessionId(Lt, Xt, Qt), tt || this._resetIdleTimer();
        const wt = {
          noSessionId: ft,
          activityTimeout: Zt,
          sessionPastMaximumLength: Mt,
          crossTabAdoption: Wt
        };
        return it && this._sessionIdChangedHandlers.forEach((tt => tt(Lt, xt, wt))), {
          sessionId: Lt,
          windowId: xt,
          sessionStartTimestamp: Qt,
          changeReason: it ? wt : void 0,
          lastActivityTimestamp: dt
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const tt = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: tt
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Ed = function(tt, rt) {
      if (!tt) return !1;
      const Bt = tt.userAgent;
      if (Bt && HB(Bt, rt)) return !0;
      try {
        const Bt = null == tt ? void 0 : tt.userAgentData;
        if ((null == Bt ? void 0 : Bt.brands) && Bt.brands.some((tt => HB(null == tt ? void 0 : tt.brand, rt)))) return !0
      } catch (tt) {}
      return !!tt.webdriver
    };

    function tx() {
      return (tx = lB((function*() {
        const tt = null == Er ? void 0 : Er.userAgentData;
        if (null == tt ? void 0 : tt.getHighEntropyValues) try {
          const rt = yield tt.getHighEntropyValues(["model"]), Bt = null == rt ? void 0 : rt.model;
          return jB(Bt) && Bt.length > 0 ? Bt : void 0
        } catch (tt) {
          return void Tg.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", tt)
        }
      }))).apply(this, arguments)
    }

    function rx(tt, rt) {
      let Bt = `$survey_${rt}/${tt.id}`;
      return tt.current_iteration && tt.current_iteration > 0 && (Bt = `$survey_${rt}/${tt.id}/${tt.current_iteration}`), Bt
    }

    function Bx(tt) {
      var rt;
      return !!(null === (rt = tt.conditions) || void 0 === rt || null === (rt = rt.events) || void 0 === rt || null === (rt = rt.values) || void 0 === rt ? void 0 : rt.length)
    }
    const kx = (tt, rt) => {
        if (!(tt => {
            try {
              new RegExp(tt)
            } catch (tt) {
              return !1
            }
            return !0
          })(rt)) return !1;
        try {
          return new RegExp(rt).test(tt)
        } catch (tt) {
          return !1
        }
      },
      Sx = tt => tt.toLowerCase(),
      Nx = {
        exact: (tt, rt) => rt.some((rt => tt.some((tt => rt === tt)))),
        is_not: (tt, rt) => rt.every((rt => tt.every((tt => rt !== tt)))),
        regex: (tt, rt) => rt.some((rt => tt.some((tt => kx(rt, tt))))),
        not_regex: (tt, rt) => rt.every((rt => tt.every((tt => !kx(rt, tt))))),
        icontains: (tt, rt) => rt.map(Sx).some((rt => tt.map(Sx).some((tt => rt.includes(tt))))),
        not_icontains: (tt, rt) => rt.map(Sx).every((rt => tt.map(Sx).every((tt => !rt.includes(tt))))),
        gt: (tt, rt) => rt.some((rt => {
          const Bt = parseFloat(rt);
          return !isNaN(Bt) && tt.some((tt => Bt > parseFloat(tt)))
        })),
        lt: (tt, rt) => rt.some((rt => {
          const Bt = parseFloat(rt);
          return !isNaN(Bt) && tt.some((tt => Bt < parseFloat(tt)))
        }))
      };

    function gx(tt, rt) {
      return !tt || Object.entries(tt).every((tt => {
        let [Bt, kt] = tt;
        const St = null == rt ? void 0 : rt[Bt];
        if (null == St) return !1;
        const Nt = Nx[kt.operator];
        return !!Nt && Nt(kt.values.map(String), [String(St)])
      }))
    }

    function Lx(tt, rt, Bt) {
      return TY({
        distinct_id: tt,
        userPropertiesToSet: rt,
        userPropertiesToSetOnce: Bt
      })
    }
    const Yx = "custom",
      Dx = "i.posthog.com",
      dx = /^\/static\//,
      xx = ["/s/", "/e/", "/i/"];
    var nx = class {
      constructor(tt) {
        this._regionCache = {}, this.instance = tt
      }
      get apiHost() {
        const tt = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === tt ? "https://us.i.posthog.com" : tt
      }
      get flagsApiHost() {
        const tt = this.instance.config.flags_api_host;
        return tt ? tt.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var tt;
        let rt = null === (tt = this.instance.config.ui_host) || void 0 === tt ? void 0 : tt.replace(/\/$/, "");
        return rt || (rt = this.apiHost.replace(`.${Dx}`, ".posthog.com")), "https://app.posthog.com" === rt ? "https://us.posthog.com" : rt
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Yx), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(tt) {
        if (!dx.test(tt)) return;
        const rt = this.instance.config.asset_host;
        return "string" == typeof rt && rt.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(tt) {
        const rt = uY(tt);
        return rt ? rt.protocol + "//" + rt.host + rt.pathname : void 0
      }
      _prepareEndpoint(tt, rt, Bt) {
        if ("ui" === tt) return Bt;
        let kt = Bt;
        const St = this.instance.config.rewriteRequestPath;
        if (St) {
          var Nt;
          const tt = (null === (Nt = uY(Bt)) || void 0 === Nt ? void 0 : Nt.href) || Bt;
          kt = St(new URL(tt)).toString()
        }
        if (St && "api" === tt && xx.some((tt => 0 === rt.indexOf(tt)))) {
          const tt = this._urlKey(kt);
          if (tt) {
            const rt = this.apiHost;
            let Bt = this._ingestionEndpoints;
            (null == Bt ? void 0 : Bt.apiHost) === rt && Bt.rewriteRequestPath === St || (Bt = {
              apiHost: rt,
              rewriteRequestPath: St,
              urls: new Set
            }, this._ingestionEndpoints = Bt), Bt.urls.add(tt)
          }
        }
        return kt
      }
      isIngestionEndpoint(tt) {
        const rt = this._ingestionEndpoints,
          Bt = this._urlKey(tt);
        return (null == rt ? void 0 : rt.apiHost) === this.apiHost && rt.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Bt && rt.urls.has(Bt)
      }
      endpointFor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (rt && (rt = "/" === rt[0] ? rt : `/${rt}`), "ui" === tt) return this._prepareEndpoint(tt, rt, this.uiHost + rt);
        if ("flags" === tt) return this._prepareEndpoint(tt, rt, this.flagsApiHost + rt);
        if ("assets" === tt) {
          const Bt = this._staticAssetHostOverride(rt);
          if (Bt) return this._prepareEndpoint(tt, rt, `${Bt}${rt}`)
        }
        if (this.region === Yx) return this._prepareEndpoint(tt, rt, this.apiHost + rt);
        const Bt = Dx + rt;
        switch (tt) {
          case "assets":
            return this._prepareEndpoint(tt, rt, `https://${this.region}-assets.${Bt}`);
          case "api":
            return this._prepareEndpoint(tt, rt, `https://${this.region}.${Bt}`)
        }
      }
    };
    const Ux = ug("[Surveys]"),
      Mx = tt => {
        try {
          const rt = (tt => ((tt, rt) => `seenSurvey_${function(tt){return tt.current_iteration&&tt.current_iteration>0?`${tt.id}_${tt.current_iteration}`:tt.id}(rt)}`)(0, tt))(tt);
          if (localStorage.getItem(rt)) return;
          localStorage.setItem(rt, "true")
        } catch (tt) {
          Ux.error("Failed to persist survey seen state", tt)
        }
      },
      ix = [XD, wD, QD],
      Wx = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: mD
      },
      fx = ug("[PostHog ExternalIntegrations]"),
      Kx = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Zx = class {
      constructor(tt) {
        this._instance = tt
      }
      _loadScript(tt, rt) {
        var Bt, kt;
        null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (kt = Bt.loadExternalDependency) || void 0 === kt || kt.call(Bt, this._instance, tt, (tt => {
          if (tt) return fx.error("failed to load script", tt);
          rt()
        }))
      }
      startIfEnabledOrStop() {
        var tt;
        for (const [St, Nt] of Object.entries(null !== (tt = this._instance.config.integrations) && void 0 !== tt ? tt : {})) {
          var rt, Bt, kt;
          Nt && !(null === (rt = YB.__PosthogExtensions__) || void 0 === rt || null === (rt = rt.integrations) || void 0 === rt ? void 0 : rt[St]) && this._loadScript(Kx[St], (() => {
            var tt;
            null === (tt = YB.__PosthogExtensions__) || void 0 === tt || null === (tt = tt.integrations) || void 0 === tt || null === (tt = tt[St]) || void 0 === tt || tt.start(this._instance)
          })), !Nt && (null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (Bt = Bt.integrations) || void 0 === Bt ? void 0 : Bt[St]) && (null === (kt = YB.__PosthogExtensions__) || void 0 === kt || null === (kt = kt.integrations) || void 0 === kt || null === (kt = kt[St]) || void 0 === kt || kt.stop())
        }
      }
    };
    const Xx = "autocapture",
      Qx = "featureFlags",
      wx = "logs",
      hx = "surveys";
    var Ox = class {
        constructor(tt) {
          this._instance = tt
        }
        initialize() {}
        get(tt) {
          const rt = this._instance.persistence;
          if ("string" == typeof tt) return null == rt ? void 0 : rt.get_property(tt);
          const Bt = {};
          for (const kt of tt) {
            const tt = null == rt ? void 0 : rt.get_property(kt);
            OB(tt) || (Bt[kt] = tt)
          }
          return Bt
        }
        set(tt, rt) {
          var Bt;
          null === (Bt = this._instance.persistence) || void 0 === Bt || Bt.register("string" == typeof tt ? {
            [tt]: rt
          } : tt)
        }
        remove(tt) {
          var rt;
          null === (rt = this._instance.persistence) || void 0 === rt || rt.unregister(tt)
        }
      },
      jx = class {
        constructor(tt) {
          this.instance = tt, this._logger = Tg, this.kv = new Ox(tt), this.onEvent = tt => FD(this.instance._addCaptureHook(((rt, Bt) => {
            if (Bt) try {
              tt({
                event: rt,
                properties: Bt.properties
              })
            } catch (tt) {
              this._logger.error("Browser extension event listener failed", tt)
            }
          }))), this.onRemoteConfig = tt => {
            const rt = rt => {
                try {
                  tt(rt)
                } catch (tt) {
                  this._logger.error("Browser extension remote config listener failed", tt)
                }
              },
              Bt = this.instance._internalEventEmitter.on("extensionsRemoteConfig", rt);
            return this.instance._lastRemoteConfig && rt(this.instance._lastRemoteConfig), FD(Bt)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var tt;
          return null !== (tt = this.instance.get_property("$device_id")) && void 0 !== tt ? tt : this.distinctId
        }
        get deviceId() {
          const tt = this.instance.get_property(Ot);
          return "string" == typeof tt ? tt : void 0
        }
        get library() {
          return {
            name: Nt.LIB_NAME,
            version: Nt.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var tt, rt;
          return null !== (tt = null === (rt = this.instance.persistence) || void 0 === rt ? void 0 : rt.get_initial_props()) && void 0 !== tt ? tt : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var tt, rt, Bt, kt, St;
            const Nt = null === (tt = this.instance.sessionManager) || void 0 === tt ? void 0 : tt.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (rt = null == Nt ? void 0 : Nt.sessionId) && void 0 !== rt ? rt : "",
              windowId: null !== (Bt = null == Nt ? void 0 : Nt.windowId) && void 0 !== Bt ? Bt : "",
              sessionStartTimestamp: null !== (kt = null == Nt ? void 0 : Nt.sessionStartTimestamp) && void 0 !== kt ? kt : 0,
              lastActivityTimestamp: null !== (St = null == Nt ? void 0 : Nt.lastActivityTimestamp) && void 0 !== St ? St : 0
            }
          } catch (tt) {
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
          return QB(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(tt) {
          let rt;
          switch (tt) {
            case Qx:
            case "featureFlagsCommon":
              rt = this.instance.featureFlags;
              break;
            case wx:
              rt = this.instance.logs;
              break;
            case hx:
              rt = this.instance.surveys;
              break;
            case Xx:
              rt = this.instance.autocapture
          }
          return rt
        }
        capture(tt, rt, Bt) {
          Bt ? this.instance.capture(tt, rt, {
            timestamp: Bt.timestamp,
            uuid: Bt.uuid,
            $set: Bt.set,
            $set_once: Bt.setOnce
          }) : this.instance.capture(tt, rt)
        }
        registerDynamicEventProperties(tt) {
          return FD(this.instance._registerExtensionEventProperties(tt))
        }
        sendRequest(tt) {
          var rt = this;
          return lB((function*(tt) {
            let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var kt;
            const St = null !== (kt = Bt.target) && void 0 !== kt ? kt : "api",
              Nt = rt.instance.requestRouter.endpointFor(St, tt),
              gt = "api" === St && "/i/v1/logs" === tt,
              Lt = {
                method: Bt.method,
                url: Bt.query ? jd(Nt, Bt.query) : Nt,
                data: Bt.body,
                headers: Bt.headers,
                timeout: Bt.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Bt.transport,
                compression: Bt.compression,
                compressionFallback: "flags" === Bt.target && "best-available" === Bt.compression ? dB.Base64 : void 0,
                timestampMode: Bt.sentAt
              };
            return gt && (Lt.batchKey = "logs"), "sendBeacon" === Bt.transport ? (rt.instance._send_request(Lt), {
              statusCode: 202
            }) : new Promise((tt => {
              Lt.callback = tt, rt.instance._send_request(Lt)
            }))
          })).apply(this, arguments)
        }
      };
    const Px = {};
    let cx = 0;
    const bx = () => {},
      mx = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      yx = "Surveys module not available",
      Fx = "sanitize_properties is deprecated. Use before_send instead",
      px = "Invalid value for property_denylist config: ",
      ax = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      sx = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Cx = tt => "$" === tt.charAt(0) && !UB(sx, tt),
      Vx = /^[A-Za-z0-9_-]{1,400}$/,
      Tx = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      ux = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Jx = ["token", "distinct_id", cr],
      Ax = "posthog",
      qx = tt => {
        const rt = {};
        return tt && "unset" !== tt ? ("2025-11-30" > tt || (rt.strictMinimumDuration = !0), "2026-05-30" > tt || (rt.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > tt || (rt.streamNetworkBody = !0), "2026-08-30" > tt || (rt.captureJsonLd = !0), rt) : rt
      },
      zx = tt => {
        var rt;
        return XS({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: vg(null == tB ? void 0 : tB.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: bx,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != tt ? tt : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: rB && jB(null == rB ? void 0 : rB.search) && -1 !== rB.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Gr || null === (rt = Gr.location) || void 0 === rt ? void 0 : rt.protocol),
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
          on_request_error(tt) {
            Tg.error("Bad HTTP status: " + tt.statusCode + " " + tt.text)
          },
          get_device_id: tt => tt,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: lr,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: bx
        }, (tt => ({
          rageclick: tt && tt >= "2026-05-30" ? {
            content_ignorelist: eL,
            ignore_text_selection: !0
          } : !tt || "2025-11-30" > tt || {
            content_ignorelist: !0
          },
          capture_pageview: !tt || "2025-05-24" > tt || "history_change",
          session_recording: qx(tt),
          external_scripts_inject_target: tt && tt >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: tt && tt >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: tt && tt >= "2026-05-30" ? 250 : 0,
          split_storage: !(!tt || "2026-05-30" > tt),
          detect_google_search_app: !(!tt || "2026-05-30" > tt),
          disable_capture_url_hashes: !(!tt || "2026-06-25" > tt),
          cookieWinsOnConflict: !(!tt || "unset" === tt || "2026-08-29" > tt)
        }))(tt))
      },
      lx = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      ox = tt => {
        const rt = {};
        for (const [St, Nt] of lx) OB(tt[St]) || (rt[Nt] = tt[St]);
        const Bt = qg({}, rt, tt),
          kt = tt.__preview_external_dependency_versioned_paths;
        return OB(kt) || (OB(tt.strict_script_versioning) && (Bt.strict_script_versioning = !!kt), jB(kt) && OB(tt.asset_host) && (Bt.asset_host = kt)), XB(tt.property_blacklist) && (OB(tt.property_denylist) ? Bt.property_denylist = tt.property_blacklist : XB(tt.property_denylist) ? Bt.property_denylist = [...tt.property_blacklist, ...tt.property_denylist] : Tg.error(px + tt.property_denylist)), Bt
      };
    var ex = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(tt) {
          Tg.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = tt
        }
      },
      Hx = class tt {
        _removeExtension(tt) {
          if (!tt) return;
          const rt = this._extensions.indexOf(tt); - 1 !== rt && this._extensions.splice(rt, 1)
        }
        _replaceExtension(tt, rt) {
          var Bt;
          return this._removeExtension(tt), this._extensions.push(rt), null === (Bt = rt.initialize) || void 0 === Bt || Bt.call(rt), rt
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const tt = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!tt && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let rt, Bt, kt;
          tt ? (rt = `persistence is set to '${this.config.persistence}'`, Bt = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", kt = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (rt = "persistence is disabled (disable_persistence is true)", Bt = "on every page load", kt = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${rt} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Bt}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${kt}`)
        }
        _syncCookielessIdentity() {
          const tt = this.persistence;
          if (!tt || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || tt.load(!0);
          const rt = this.get_distinct_id();
          if (!rt || "$posthog_cookieless" === rt) {
            const rt = this.config.get_device_id(SL());
            this.register({
              distinct_id: rt,
              $device_id: rt
            }), tt.set_property(Zr, qr)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var tt, rt;
          return null !== (tt = null === (rt = this.featureFlags) || void 0 === rt ? void 0 : rt.hasLoadedFlags) && void 0 !== tt && tt
        }
        get flagsEndpointWasHit() {
          var tt, rt;
          return null !== (tt = null === (rt = this.featureFlags) || void 0 === rt ? void 0 : rt.hasLoadedFlags) && void 0 !== tt && tt
        }
        constructor() {
          var rt;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new ex, this._personProcessingSetOncePropertiesSent = !1, this.version = Nt.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new vd, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = zx(), this.SentryIntegration = cY, this.sentryIntegration = tt => function(tt, rt) {
            const Bt = PY(tt, rt);
            return {
              name: jY,
              processEvent: tt => Bt(tt)
            }
          }(this, tt), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new od(this), this.pageViewManager = new bY(this), this.rateLimiter = new VD(this), this.requestRouter = new nx(this), this.consent = new PL(this), this.externalIntegrations = new Zx(this);
          const Bt = null !== (rt = tt.__defaultExtensionClasses) && void 0 !== rt ? rt : {};
          this.featureFlags = Bt.featureFlags && new Bt.featureFlags(this), this.toolbar = Bt.toolbar && new Bt.toolbar(this), this.surveys = Bt.surveys && new Bt.surveys(this), this.conversations = Bt.conversations && new Bt.conversations(this), this.logs = Bt.logs && new Bt.logs(this), this.metrics = Bt.metrics && new Bt.metrics(this), this.experiments = Bt.experiments && new Bt.experiments(this), this.exceptions = Bt.exceptions && new Bt.exceptions(this), this.people = {
            set: (tt, rt, Bt) => {
              const kt = jB(tt) ? {
                [tt]: rt
              } : tt;
              this.setPersonProperties(kt), null == Bt || Bt({})
            },
            set_once: (tt, rt, Bt) => {
              const kt = jB(tt) ? {
                [tt]: rt
              } : tt;
              this.setPersonProperties(void 0, kt), null == Bt || Bt({})
            }
          }, this.on("eventCaptured", (tt => Tg.info(`send "${null==tt?void 0:tt.event}"`, tt)))
        }
        init(rt, Bt, kt) {
          if (kt && kt !== Ax) {
            var St;
            const Nt = null !== (St = Px[kt]) && void 0 !== St ? St : new tt;
            return Nt._init(rt, Bt, kt), Px[kt] = Nt, Px[Ax][kt] = Nt, Nt
          }
          return this._init(rt, Bt, kt)
        }
        _init(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          var kt, St, gt;
          const Lt = jB(tt) ? tt.trim() : "";
          if (!Lt) return Tg.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Yt;
          if (this.__loaded) return Lt !== (null === (Yt = this.config) || void 0 === Yt ? void 0 : Yt.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Lt}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = zx(rt.defaults), rt.debug = this._checkLocalStorageForDebug(rt.debug), this._originalUserConfig = rt, this._triggered_notifs = [], rt.person_profiles ? this._initialPersonProfilesConfig = rt.person_profiles : rt.process_person && (this._initialPersonProfilesConfig = rt.process_person);
          const Dt = zx(rt.defaults),
            dt = ox(rt),
            xt = qg({}, Dt, dt, {
              name: Bt,
              token: Lt
            });
          wB(Dt.rageclick) && wB(dt.rageclick) && (xt.rageclick = qg({}, Dt.rageclick, dt.rageclick)), wB(Dt.session_recording) && wB(dt.session_recording) && (xt.session_recording = qg({}, Dt.session_recording, dt.session_recording)), this.set_config(xt), this.config.on_xhr_error && Tg.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = rt.disable_compression ? void 0 : fD.GZipJS;
          const nt = this._is_persistence_disabled(),
            Ut = !this._inCookielessMode();
          if (this.persistence = new WD(this.config, nt, !0, Ut), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new WD(XS(XS({}, this.config), {}, {
              persistence: "sessionStorage"
            }), nt, !1, Ut), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !nt && jL._is_supported()) {
            const tt = jL._parse(this._sessionRegisteredPropertiesStorageKey);
            XB(tt) && tt.forEach((tt => {
              jB(tt) && this._sessionRegisteredPropKeys.add(tt)
            }))
          } else jL._remove(this._sessionRegisteredPropertiesStorageKey);
          const Mt = XS({}, this.persistence.props),
            it = XS({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new qd(((tt, rt) => this._send_retriable_request(tt, rt)), this.config.request_queue_config), this._retryQueue = new ld(this), this.__request_queue = [];
          const Wt = this._inCookielessMode();
          Wt || (this.sessionManager = new Rd(this), this.sessionPropsManager = new Hd(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((tt, rt, Bt) => {
            ((null == Bt ? void 0 : Bt.activityTimeout) || (null == Bt ? void 0 : Bt.sessionPastMaximumLength) || (null == Bt ? void 0 : Bt.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Tg.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Wt)
          }), 0)) : (Tg.info("Initializing extensions synchronously"), this._initExtensions(Wt)), Nt.DEBUG = Nt.DEBUG || this.config.debug, Nt.DEBUG && Tg.info("Starting in debug mode", {
            this: this,
            config: rt,
            thisC: XS({}, this.config),
            p: Mt,
            s: it
          }), this.config.identity_distinct_id && !(null === (kt = rt.bootstrap) || void 0 === kt ? void 0 : kt.distinctID) && (rt.bootstrap = XS(XS({}, rt.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const ft = null === (St = rt.bootstrap) || void 0 === St ? void 0 : St.distinctID;
          if (this._hasStableInitialDistinctId = !!ft && !PB(ft), null === (gt = rt.bootstrap) || void 0 === gt ? void 0 : gt.distinctID) {
            const tt = rt.bootstrap.distinctID,
              Bt = this.get_distinct_id(),
              kt = this.persistence.get_property(Zr);
            if (rt.bootstrap.isIdentifiedID && null != Bt && Bt !== tt && "anonymous" === kt) this.identify(tt);
            else if (rt.bootstrap.isIdentifiedID && null != Bt && Bt !== tt && "identified" === kt) Tg.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Bt = this.config.get_device_id(SL()),
                kt = rt.bootstrap.isIdentifiedID ? Bt : tt;
              this.persistence.set_property(Zr, rt.bootstrap.isIdentifiedID ? zr : qr), this.register({
                distinct_id: tt,
                $device_id: kt
              })
            }
          }
          if (Wt) this.register_once({
            distinct_id: Pr,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const tt = this.config.get_device_id(SL());
            this.register_once({
              distinct_id: tt,
              $device_id: tt
            }, ""), this.persistence.set_property(Zr, qr)
          }
          return Ig(Gr, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Ig(Gr, "pageshow", (() => {
            var tt;
            this._isPageUnloading = !1, this._isShutdown || null === (tt = this._retryQueue) || void 0 === tt || tt.resume()
          })), rt.segment ? OY(this, (() => this._loaded())) : this._loaded(), QB(this.config._onCapture) && this.config._onCapture !== bx && (Tg.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (tt => this.config._onCapture(tt.event, tt)))), this.config.ip && Tg.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return tx.apply(this, arguments)
          }().then((tt => {
            tt && this.register({
              [jt]: tt
            })
          })).catch(bx), this
        }
        _isSharedExtension(tt) {
          const rt = tt;
          return jB(rt.name) && QB(rt.setup)
        }
        _enrollExtension(tt, rt) {
          var Bt = this;
          this._isSharedExtension(tt) ? rt.push(lB((function*() {
            try {
              yield tt.setup(Bt._getBrowserClientAdapter())
            } catch (Bt) {
              Tg.error(`Failed to set up extension "${tt.name}"`, Bt);
              try {
                var rt;
                yield null === (rt = tt.dispose) || void 0 === rt ? void 0 : rt.call(tt)
              } catch (rt) {
                Tg.error(`Failed to dispose extension "${tt.name}"`, rt)
              }
            }
          }))) : this._extensions.push(tt)
        }
        _enrollFeatureFlags() {
          var rt, Bt, kt, St = this;
          const Nt = null !== (rt = null === (Bt = this.config.__extensionClasses) || void 0 === Bt ? void 0 : Bt.featureFlags) && void 0 !== rt ? rt : null === (kt = tt.__defaultExtensionClasses) || void 0 === kt ? void 0 : kt.featureFlags;
          var gt, Lt, Yt;
          if (Nt)
            if (this.featureFlags && this.featureFlags instanceof Nt || (null === (gt = this._featureFlagsReloadingUnsubscribe) || void 0 === gt || gt.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Nt(this)), QB(this.featureFlags.onReloading) && QB(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const tt = this.featureFlags;
                lB((function*() {
                  try {
                    yield tt.setup(St._getBrowserClientAdapter())
                  } catch (rt) {
                    Tg.error("Failed to set up feature flags", rt);
                    const kt = St._featureFlagsReloadingUnsubscribe;
                    St._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == kt || kt()
                    } catch (tt) {
                      Tg.error("Failed to unsubscribe feature flag reloading", tt)
                    }
                    try {
                      yield tt.dispose()
                    } catch (tt) {
                      Tg.error("Failed to dispose feature flags", tt)
                    }
                  }
                }))()
              }
            } else null === (Lt = (Yt = this.featureFlags).initialize) || void 0 === Lt || Lt.call(Yt)
        }
        _initExtensions(rt) {
          const Bt = performance.now(),
            kt = XS(XS({}, tt.__defaultExtensionClasses), this.config.__extensionClasses),
            St = [];
          var Nt, gt, Lt, Yt, Dt, dt, xt, nt;
          kt.exceptions && this._extensions.push(this.exceptions = null !== (Nt = this.exceptions) && void 0 !== Nt ? Nt : new kt.exceptions(this)), kt.historyAutocapture && this._extensions.push(this.historyAutocapture = new kt.historyAutocapture(this)), kt.tracingHeaders && this._extensions.push(this.tracingHeaders = new kt.tracingHeaders(this)), kt.siteApps && this._extensions.push(this.siteApps = new kt.siteApps(this)), kt.sessionRecording && !rt && this._extensions.push(this.sessionRecording = new kt.sessionRecording(this)), this.config.disable_scroll_properties || St.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), kt.autocapture && this._enrollExtension(this.autocapture = new kt.autocapture(this), St), kt.surveys && this._enrollExtension(this.surveys = null !== (gt = this.surveys) && void 0 !== gt ? gt : new kt.surveys(this), St), kt.logs && this._enrollExtension(this.logs = null !== (Lt = this.logs) && void 0 !== Lt ? Lt : new kt.logs(this), St), kt.metrics && this._extensions.push(this.metrics = null !== (Yt = this.metrics) && void 0 !== Yt ? Yt : new kt.metrics(this)), kt.conversations && this._extensions.push(this.conversations = null !== (Dt = this.conversations) && void 0 !== Dt ? Dt : new kt.conversations(this)), kt.productTours && this._extensions.push(this.productTours = new kt.productTours(this)), kt.heatmaps && this._extensions.push(this.heatmaps = new kt.heatmaps(this)), kt.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new kt.webVitalsAutocapture(this)), kt.exceptionObserver && this._extensions.push(this.exceptionObserver = new kt.exceptionObserver(this)), kt.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new kt.deadClicksAutocapture(this, QY)), kt.toolbar && this._extensions.push(this.toolbar = null !== (dt = this.toolbar) && void 0 !== dt ? dt : new kt.toolbar(this)), kt.experiments && this._extensions.push(this.experiments = null !== (xt = this.experiments) && void 0 !== xt ? xt : new kt.experiments(this)), kt.webMCP && this._extensions.push(this.webMCP = null !== (nt = this.webMCP) && void 0 !== nt ? nt : new kt.webMCP(this)), this._extensions.forEach((tt => {
            tt.initialize && St.push((() => {
              var rt;
              null === (rt = tt.initialize) || void 0 === rt || rt.call(tt)
            }))
          })), St.push((() => {
            if (this._pendingRemoteConfig) {
              const tt = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((rt => {
                var Bt;
                return null === (Bt = rt.onRemoteConfig) || void 0 === Bt ? void 0 : Bt.call(rt, tt)
              }))
            }
          })), this._processInitTaskQueue(St, Bt)
        }
        _processInitTaskQueue(tt, rt) {
          for (; tt.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - rt >= 30 && tt.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(tt, rt)
            }), 0));
            const Bt = tt.shift();
            if (Bt) try {
              Bt()
            } catch (tt) {
              Tg.error("Error initializing extension:", tt)
            }
          }
          const Bt = Math.round(performance.now() - rt);
          this.register_for_session({
            [br]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [mr]: Bt
          }), this.config.__preview_deferred_init_extensions && Tg.info(`PostHog extensions initialized (${Bt}ms)`)
        }
        _onRemoteConfig(tt) {
          if (!tB || !tB.body) return Tg.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(tt)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = tt), this._lastRemoteConfig = tt, this.compression = void 0, tt.ok) {
            var rt;
            const Bt = tt.config;
            Bt.supportedCompression && !this.config.disable_compression && (this.compression = UB(Bt.supportedCompression, fD.GZipJS) ? fD.GZipJS : UB(Bt.supportedCompression, fD.Base64) ? fD.Base64 : void 0), (null === (rt = Bt.analytics) || void 0 === rt ? void 0 : rt.endpoint) && (this.analyticsDefaultEndpoint = Bt.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : lr
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", tt), this._extensions.forEach((rt => {
            var Bt;
            return null === (Bt = rt.onRemoteConfig) || void 0 === Bt ? void 0 : Bt.call(rt, tt)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (tt) {
            Tg.critical("`loaded` function failed", tt)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == rB ? void 0 : rB.hostname)) {
            const tt = rB.hostname,
              rt = this.config.internal_or_test_user_hostname;
            ("string" == typeof rt ? tt === rt : rt.test(tt)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new uD(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var tt;
          this.is_capturing() && this.config.request_batching && (null === (tt = this._requestQueue) || void 0 === tt || tt.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Jg(this.__request_queue, (tt => this._send_retriable_request(tt))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var tt, rt, Bt, kt, St, Nt;
          this._isPageUnloading = !0, null === (tt = this.surveys) || void 0 === tt || null === (rt = tt.handlePageUnload) || void 0 === rt || rt.call(tt), null === (Bt = this.metrics) || void 0 === Bt || Bt.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Hr), null === (kt = this.logs) || void 0 === kt || kt.flushLogs("sendBeacon"), null === (St = this._requestQueue) || void 0 === St || St.unload(), null === (Nt = this._retryQueue) || void 0 === Nt || Nt.unload()) : this._shouldCapturePageleave() && this.capture(Hr, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(tt) {
          Ad(this, tt)
        }
        _send_retriable_request(tt, rt) {
          this._retryQueue ? this._retryQueue.retriableRequest(tt, rt) : this._send_request(rt ? XS(XS({}, tt), {}, {
            transport: rt
          }) : tt)
        }
        _execute_array(tt) {
          cx++;
          try {
            let rt;
            const Bt = [],
              kt = [],
              St = [];
            Jg(tt, (tt => {
              if (tt)
                if (rt = tt[0], XB(rt)) St.push(tt);
                else if (QB(tt)) try {
                tt.call(this)
              } catch (rt) {
                Tg.error("Error executing queued PostHog call", tt, rt)
              } else XB(tt) && "alias" === rt ? Bt.push(tt) : XB(tt) && -1 !== rt.indexOf("capture") && QB(this[rt]) ? St.push(tt) : kt.push(tt)
            }));
            const Nt = function(tt, rt) {
              Jg(tt, (function(tt) {
                try {
                  if (XB(tt[0])) {
                    let Bt = rt;
                    Ag(tt, (function(tt) {
                      Bt = Bt[tt[0]].apply(Bt, tt.slice(1))
                    }))
                  } else rt[tt[0]].apply(rt, tt.slice(1))
                } catch (rt) {
                  Tg.error("Error executing queued PostHog call", tt, rt)
                }
              }))
            };
            Nt(Bt, this), Nt(kt, this), Nt(St, this)
          } finally {
            cx--
          }
        }
        push(rt) {
          if (cx > 0 && XB(rt) && jB(rt[0])) {
            const Bt = tt.prototype[rt[0]];
            QB(Bt) && Bt.apply(this, rt.slice(1))
          } else this._execute_array([rt])
        }
        get _facebookClickIdChannel() {
          return {
            property: bt,
            persistenceKey: mt,
            cookieName: "_fbc",
            pattern: Tx,
            register: (tt, rt) => {
              var Bt;
              return null === (Bt = this.persistence) || void 0 === Bt ? void 0 : Bt.register({
                [mt]: {
                  value: tt,
                  delivered: rt
                }
              })
            },
            unregister: () => {
              var tt;
              return null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.unregister(mt)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: yt,
            persistenceKey: Ft,
            cookieName: "_fbp",
            pattern: ux,
            register: (tt, rt) => {
              var Bt;
              return null === (Bt = this.persistence) || void 0 === Bt ? void 0 : Bt.register({
                [Ft]: {
                  value: tt,
                  delivered: rt
                }
              })
            },
            unregister: () => {
              var tt;
              return null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.unregister(Ft)
            }
          }
        }
        _getPersistedMetaIdentifier(tt) {
          var rt;
          const Bt = null === (rt = this.persistence) || void 0 === rt ? void 0 : rt.get_property(tt.persistenceKey);
          return jB(Bt) && tt.pattern.test(Bt) ? {
            value: Bt,
            delivered: !1
          } : wB(Bt) && jB(Bt.value) && tt.pattern.test(Bt.value) ? {
            value: Bt.value,
            delivered: !0 === Bt.delivered
          } : void 0
        }
        _storeMetaIdentifier(tt, rt, Bt) {
          return rt === (null == Bt ? void 0 : Bt.value) ? {
            value: rt,
            pending: !Bt.delivered
          } : (tt.register(rt, !1), {
            value: rt,
            pending: !0
          })
        }
        _readMetaCookie(tt) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const rt = Rg(tt.cookieName);
          return jB(rt) && tt.pattern.test(rt) ? rt : void 0
        }
        _updateFacebookClickId(tt, rt, Bt, kt) {
          if (!this.persistence) return;
          const St = this._facebookClickIdChannel;
          this.persistence.refreshKey(St.persistenceKey);
          const Nt = this._getPersistedMetaIdentifier(St);
          if (kt) return void St.unregister();
          if (Bt) return jB(rt) && Tx.test(rt) ? this._storeMetaIdentifier(St, rt, Nt) : void St.unregister();
          const gt = jB(tt) && Vx.test(tt) ? tt : void 0,
            Lt = this._readMetaCookie(St);
          return Lt && ((tt, rt, Bt) => {
            const kt = tt.split(".");
            if (rt) return kt[3] === rt;
            if (!Bt) return !0;
            const St = Bt.value.split(".");
            return kt[3] === St[3] || Number(kt[2]) > Number(St[2])
          })(Lt, gt, Nt) ? this._storeMetaIdentifier(St, Lt, Nt) : gt ? (null == Nt ? void 0 : Nt.value.split(".")[3]) === gt ? {
            value: Nt.value,
            pending: !Nt.delivered
          } : this._storeMetaIdentifier(St, `fb.1.${Date.now()}.${gt}`, Nt) : Nt ? {
            value: Nt.value,
            pending: !Nt.delivered
          } : void 0
        }
        _updateFacebookBrowserId(tt, rt, Bt) {
          if (!this.persistence) return;
          const kt = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(kt.persistenceKey);
          const St = this._getPersistedMetaIdentifier(kt);
          if (Bt) return void kt.unregister();
          if (rt) return jB(tt) && ux.test(tt) ? this._storeMetaIdentifier(kt, tt, St) : void kt.unregister();
          const Nt = this._readMetaCookie(kt);
          return Nt ? this._storeMetaIdentifier(kt, Nt, St) : St ? {
            value: St.value,
            pending: !St.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(tt, rt) {
          if (!this.persistence) return;
          this.persistence.refreshKey(tt.persistenceKey);
          const Bt = this._getPersistedMetaIdentifier(tt);
          (null == Bt ? void 0 : Bt.value) !== rt || Bt.delivered || tt.register(rt, !0)
        }
        capture(tt, rt, Bt) {
          var kt, St;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Tg.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (OB(tt) || !jB(tt)) return void Tg.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === tt && this._inCookielessMode()) return;
          const Nt = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Nt && !this.config.__preview_capture_bot_pageviews) return;
          const gt = (null == Bt ? void 0 : Bt.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == gt ? void 0 : gt.isRateLimited) return void Tg.critical("This capture call is ignored due to client rate limiting.");
          let Lt;
          (null == rt ? void 0 : rt.$current_url) && !jB(null == rt ? void 0 : rt.$current_url) && (Tg.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == rt || delete rt.$current_url), "$exception" !== tt || (null == Bt ? void 0 : Bt._originatedFromCaptureException) || Tg.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Lt = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Yt = new Date,
            Dt = (null == Bt ? void 0 : Bt.timestamp) || Yt,
            dt = dS(null == Bt ? void 0 : Bt.uuid, SL);
          let xt = {
            uuid: dt,
            event: tt,
            properties: this.calculateEventProperties(tt, rt || {}, Dt, dt)
          };
          "$pageview" === tt && this.config.__preview_capture_bot_pageviews && Nt && (xt.event = "$bot_pageview", xt.properties.$browser_type = "bot"), gt && (xt.properties.$lib_rate_limit_remaining_tokens = gt.remainingTokens);
          const nt = "$feature_flag_called" === tt && !1 === xt.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Bt ? void 0 : Bt.$set) && !nt && (xt.$set = null == Bt ? void 0 : Bt.$set);
          const Ut = wB(null == rt ? void 0 : rt.$set) ? rt.$set : void 0,
            Mt = XB(null == rt ? void 0 : rt.$unset) ? rt.$unset : [],
            it = (null == Bt ? void 0 : Bt.$unset) || [],
            Wt = tt => {
              var rt;
              const kt = !!(null == Bt ? void 0 : Bt.$set) && tt in Bt.$set;
              return {
                hasProvided: kt || !!Ut && tt in Ut,
                provided: kt ? null == Bt || null === (rt = Bt.$set) || void 0 === rt ? void 0 : rt[tt] : null == Ut ? void 0 : Ut[tt],
                unset: -1 !== Mt.indexOf(tt) || -1 !== it.indexOf(tt)
              }
            },
            ft = Wt(bt),
            Kt = Wt(yt),
            Zt = [{
              channel: this._facebookClickIdChannel,
              hasProvided: ft.hasProvided,
              update: this._updateFacebookClickId(null == Lt ? void 0 : Lt.fbclid, ft.provided, ft.hasProvided, ft.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Kt.hasProvided,
              update: this._updateFacebookBrowserId(Kt.provided, Kt.hasProvided, Kt.unset)
            }];
          for (const {
              channel: bt,
              hasProvided: yt,
              update: Ft
            }
            of Zt) Ft && !0 === xt.properties.$process_person_profile && Ft.pending && !yt && !nt && (xt.$set = XS({
            [bt.property]: Ft.value
          }, xt.$set));
          const Xt = null == Bt ? void 0 : Bt.$unset;
          Xt && (xt.$unset = Xt);
          const Qt = nt ? void 0 : this._calculate_set_once_properties(null == Bt ? void 0 : Bt.$set_once, tt !== Ir, tt === vr);
          if (Qt && (xt.$set_once = Qt), (null == Bt ? void 0 : Bt._noTruncate) || (wt = this.config.properties_string_max_length, xt = function(tt, rt) {
              const Bt = new Set;
              return function tt(kt, St) {
                if (kt !== Object(kt)) return rt ? rt(kt) : kt;
                if (Bt.has(kt)) return;
                let Nt;
                if (Bt.add(kt), XB(kt)) Nt = [], Jg(kt, (rt => {
                  Nt.push(tt(rt))
                }));
                else {
                  const rt = {};
                  Ag(VB(kt) ? eg(kt) : kt, ((kt, St) => {
                    Bt.has(kt) || (rt[St] = tt(kt, St))
                  })), Nt = rt
                }
                return Nt
              }(tt)
            }(xt, (tt => jB(tt) ? tt.slice(0, wt) : tt))), xt.timestamp = Dt, OB(null == Bt ? void 0 : Bt.timestamp) || (xt.properties.$event_time_override_provided = !0, xt.properties.$event_time_override_system_time = Yt), nt && (xt.properties = function(tt) {
              let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Bt = {},
                kt = rt => {
                  void 0 !== tt[rt] && (Bt[rt] = tt[rt])
                };
              return fN.forEach(kt), rt.forEach(kt), Bt
            }(xt.properties, Jx)), tt === OD || tt === jD) {
            const Bt = null == rt ? void 0 : rt[PD],
              kt = null == rt ? void 0 : rt[cD];
            Mx({
              id: Bt,
              current_iteration: kt
            }), xt.$set = XS(XS({}, xt.$set), {}, {
              [rx({
                id: Bt,
                current_iteration: kt
              }, tt === jD ? "responded" : "dismissed")]: !0
            })
          } else tt === hD && (xt.$set = XS(XS({}, xt.$set), {}, {
            [bD]: (new Date).toISOString()
          }));
          var wt;
          if (tt === pD) {
            const tt = null == rt ? void 0 : rt[sD];
            tt && (xt.$set = XS(XS({}, xt.$set), {}, {
              [`${aD}/${tt}`]: (new Date).toISOString()
            }))
          }
          const ht = XS(XS({}, xt.properties.$set), xt.$set);
          if (hB(ht) || this.setPersonPropertiesForFlags(ht), !bB(this.config.before_send)) {
            const tt = this._runBeforeSend(xt);
            if (!tt) return;
            xt = tt, xt.uuid = dS(xt.uuid, SL)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Cx(tt) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Ot = Zt.filter((tt => {
            let {
              channel: rt,
              update: Bt
            } = tt;
            var kt, St, Nt;
            const gt = null !== (kt = null === (St = xt.$set) || void 0 === St ? void 0 : St[rt.property]) && void 0 !== kt ? kt : wB(null === (Nt = xt.properties) || void 0 === Nt ? void 0 : Nt.$set) ? xt.properties.$set[rt.property] : void 0;
            return (null == Bt ? void 0 : Bt.pending) && gt === Bt.value
          }));
          this._internalEventEmitter.emit("eventCaptured", xt);
          const jt = null !== (kt = null == Bt ? void 0 : Bt._url) && void 0 !== kt ? kt : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Pt = "recordings" === (null == Bt ? void 0 : Bt._batchKey) || /\/s\/(?:\?|$)/.test(jt),
            ct = XS(XS(XS({
              method: "POST",
              url: jt,
              data: xt,
              compression: "best-available",
              preferSyncCompression: null == Bt ? void 0 : Bt.send_instantly,
              timestampMode: Pt ? "body" : "capture-body",
              batchKey: null == Bt ? void 0 : Bt._batchKey
            }, Pt && (null === (St = xt.properties) || void 0 === St ? void 0 : St.$session_id) ? {
              batchGroup: xt.properties.$session_id + (xt.properties.$window_id ? `-${xt.properties.$window_id}` : "")
            } : {}), (null == Bt ? void 0 : Bt.transport) ? {
              transport: Bt.transport
            } : {}), Ot.length ? {
              fireCallbackOnDrop: !0,
              callback: tt => {
                if (tt.statusCode >= 200 && 300 > tt.statusCode)
                  for (const {
                      channel: rt,
                      update: Bt
                    }
                    of Ot) this._markMetaIdentifierDelivered(rt, Bt.value)
              }
            } : {});
          if (!this.config.request_batching || Bt && !(null == Bt ? void 0 : Bt._batchKey) || (null == Bt ? void 0 : Bt.send_instantly)) {
            var mt;
            let tt;
            !ct.transport && !ct.callback && hB(null !== (mt = this.config.request_headers) && void 0 !== mt ? mt : {}) && this._isPageUnloading && (tt = "sendBeacon"), this._send_retriable_request(ct, tt)
          } else this._requestQueue.enqueue(ct);
          return xt
        }
        _addCaptureHook(tt) {
          return this.on("eventCaptured", (rt => tt(rt.event, rt)))
        }
        getExtension(tt) {
          var rt;
          return null === (rt = this._browserClientAdapter) || void 0 === rt ? void 0 : rt.getExtension(tt)
        }
        _getBrowserClientAdapter() {
          var tt;
          return null !== (tt = this._browserClientAdapter) && void 0 !== tt ? tt : this._browserClientAdapter = new jx(this)
        }
        _registerExtensionEventProperties(tt) {
          this._extensionEventPropertyProducers.push(tt);
          let rt = !0;
          return () => {
            if (!rt) return;
            rt = !1;
            const Bt = this._extensionEventPropertyProducers.indexOf(tt); - 1 !== Bt && this._extensionEventPropertyProducers.splice(Bt, 1)
          }
        }
        _processCookieIdentityChange() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var rt, Bt, kt;
          return !!(null === (rt = this.persistence) || void 0 === rt ? void 0 : rt.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (kt = this.sessionPersistence) || void 0 === kt || kt.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Bt = this.featureFlags) || void 0 === Bt || Bt.reset(), tt && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(tt, rt, Bt, kt, Nt) {
          if (Bt = Bt || new Date, !this.persistence || !this.sessionPersistence) return rt;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const gt = Nt ? void 0 : this.persistence.remove_event_timer(tt);
          let Lt = XS({}, rt);
          if (Lt.token = this.config.token, Lt.$config_defaults = this.config.defaults, this._inCookielessMode() && (Lt[cr] = !0), "$snapshot" === tt) {
            const tt = XS(XS({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Lt.distinct_id = tt.distinct_id, (!jB(Lt.distinct_id) && !mB(Lt.distinct_id) || PB(Lt.distinct_id)) && Tg.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Lt
          }
          const Yt = function(tt, rt, Bt) {
            let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Nt, gt, Lt, Yt;
            if (!gB) return {};
            const Dt = tt ? [...zY, ...rt || []] : [],
              [dt, xt] = Rk(gB),
              [nt, Ut] = function(tt) {
                for (let rt = 0; BS.length > rt; rt++) {
                  const [Bt, kt, St] = BS[rt], Nt = tt.match(Bt);
                  if (Nt) {
                    const rt = St && tt.match(St) || Nt;
                    return [kt, (null == rt ? void 0 : rt[1]) || ""]
                  }
                }
                return ["", ""]
              }(gB),
              Mt = function() {
                const tt = "u" > typeof navigator ? navigator : void 0;
                return (null == tt ? void 0 : tt.brave) ? {
                  brave: !0
                } : {}
              }(),
              it = {};
            OB(Bt) || (it.detectGoogleSearchApp = Bt);
            const Wt = {},
              ft = null === (Nt = navigator) || void 0 === Nt || null === (Nt = Nt.userAgentData) || void 0 === Nt ? void 0 : Nt.platform,
              Kt = null === (gt = navigator) || void 0 === gt ? void 0 : gt.maxTouchPoints,
              Zt = null == Gr || null === (Lt = Gr.screen) || void 0 === Lt ? void 0 : Lt.width,
              Xt = null == Gr || null === (Yt = Gr.screen) || void 0 === Yt ? void 0 : Yt.height,
              Qt = null == Gr ? void 0 : Gr.devicePixelRatio;
            OB(ft) || (Wt.userAgentDataPlatform = ft), OB(Kt) || (Wt.maxTouchPoints = Kt), OB(Zt) || (Wt.screenWidth = Zt), OB(Xt) || (Wt.screenHeight = Xt), OB(Qt) || (Wt.devicePixelRatio = Qt);
            const wt = qg(og({
              $os: dt,
              $os_version: xt,
              $browser: Hk(gB, navigator.vendor, Mt, it),
              $webview_app: nt,
              $webview_app_version: Ut,
              $device: Ek(gB),
              $device_type: tS(gB, Wt),
              $timezone: aY(),
              $timezone_offset: kD()
            }), {
              $current_url: AY(kt ? nS(null == rB ? void 0 : rB.href) : null == rB ? void 0 : rB.href, Dt, oY),
              $host: null == rB ? void 0 : rB.host,
              $pathname: null == rB ? void 0 : rB.pathname,
              $raw_user_agent: gB.length > 1e3 ? gB.substring(0, 997) + "..." : gB,
              $browser_version: Ik(gB, navigator.vendor, Mt, it),
              $browser_language: GY(),
              $browser_language_prefix: RY(),
              $screen_height: null == Gr ? void 0 : Gr.screen.height,
              $screen_width: null == Gr ? void 0 : Gr.screen.width,
              $viewport_height: null == Gr ? void 0 : Gr.innerHeight,
              $viewport_width: null == Gr ? void 0 : Gr.innerWidth,
              $lib: St.LIB_NAME,
              $lib_version: St.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return St.SDK_DIST_CHANNEL && (wt.$sdk_dist_channel = St.SDK_DIST_CHANNEL), wt
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: tt,
              windowId: rt
            } = this.sessionManager.checkAndGetSessionAndWindowId(Nt, Bt.getTime(), !0);
            Lt.$session_id = tt, Lt.$window_id = rt
          }
          this.sessionPropsManager && qg(Lt, this.sessionPropsManager.getSessionProps());
          try {
            var Dt;
            if (this.sessionRecording) {
              const rt = this.sessionRecording.sdkDebugProperties,
                Bt = !this._replayDebugPropertiesPaused && Cx(tt);
              for (const tt in rt)(Bt || UB(ax, tt)) && (Lt[tt] = rt[tt])
            }
            Lt.$sdk_debug_retry_queue_size = null === (Dt = this._retryQueue) || void 0 === Dt ? void 0 : Dt.length
          } catch (tt) {
            Lt.$sdk_debug_error_capturing_properties = String(tt)
          }
          let dt;
          if (this.requestRouter.region === Yx && (Lt.$lib_custom_api_host = this.config.api_host), dt = "$pageview" !== tt || Nt ? "$pageleave" !== tt || Nt ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Bt) : this.pageViewManager.doPageView(Bt, kt), Lt = qg(Lt, dt), "$pageview" === tt && tB && (Lt.title = tB.title), !OB(gt)) {
            const tt = Bt.getTime() - gt;
            Lt.$duration = parseFloat((tt / 1e3).toFixed(3))
          }
          gB && this.config.opt_out_useragent_filter && (Lt.$browser_type = this._is_bot() ? "bot" : "browser");
          const xt = this.persistence.properties(),
            nt = this.sessionPersistence.properties(),
            Ut = Lt.$groups,
            Mt = xt.$groups;
          wB(Ut) && !hB(Ut) && (Lt.$groups = XS(XS({}, wB(Mt) ? Mt : {}), Ut)), Ag(["$referrer", "$referring_domain"], (tt => {
            tt in xt && delete nt[tt]
          }));
          const it = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const St of this._extensionEventPropertyProducers.slice()) try {
              qg(it, St())
            } catch (tt) {
              Tg.error("Failed to produce browser extension event properties", tt)
            }
          Lt = qg({}, Yt, xt, nt, XS(XS({}, it), Lt)), Lt.$is_identified = this._isIdentified(), XB(this.config.property_denylist) ? Ag(this.config.property_denylist, (function(tt) {
            delete Lt[tt]
          })) : Tg.error(px + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Wt = this.config.sanitize_properties;
          Wt && (Tg.error(Fx), Lt = Wt(Lt, tt));
          const ft = this._hasPersonProcessing();
          return Lt.$process_person_profile = ft, ft && !Nt && this._requirePersonProcessing("_calculate_event_properties"), Lt
        }
        _calculate_set_once_properties(tt) {
          let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var kt;
          if (!this.persistence || !this._hasPersonProcessing()) return tt;
          if (this._personProcessingSetOncePropertiesSent && !Bt) return tt;
          const St = this.persistence.get_initial_props(),
            Nt = null === (kt = this.sessionPropsManager) || void 0 === kt ? void 0 : kt.getSetOnceProps();
          let gt = qg({}, St, Nt || {}, tt || {});
          const Lt = this.config.sanitize_properties;
          return Lt && (Tg.error(Fx), gt = Lt(gt, "$set_once")), rt && (this._personProcessingSetOncePropertiesSent = !0), hB(gt) ? void 0 : gt
        }
        register(tt, rt) {
          var Bt;
          null === (Bt = this.persistence) || void 0 === Bt || Bt.register(tt, rt)
        }
        register_once(tt, rt, Bt) {
          var kt;
          null === (kt = this.persistence) || void 0 === kt || kt.register_once(tt, rt, Bt)
        }
        register_for_session(tt) {
          var rt, Bt;
          null === (rt = this.persistence) || void 0 === rt || rt.syncCookieProperties(), this._processCookieIdentityChange(), null === (Bt = this.sessionPersistence) || void 0 === Bt || Bt.register(tt), Object.keys(tt).forEach((tt => this._sessionRegisteredPropKeys.add(tt))), this._persistSessionRegisteredPropKeys()
        }
        unregister(tt) {
          var rt;
          null === (rt = this.persistence) || void 0 === rt || rt.unregister(tt)
        }
        unregister_for_session(tt) {
          var rt;
          null === (rt = this.sessionPersistence) || void 0 === rt || rt.unregister(tt), this._sessionRegisteredPropKeys.delete(tt), this._persistSessionRegisteredPropKeys()
        }
        _register_single(tt, rt) {
          this.register({
            [tt]: rt
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((tt => {
            var rt;
            null === (rt = this.sessionPersistence) || void 0 === rt || rt.unregister(tt)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var tt;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (tt = this.sessionPersistence) || void 0 === tt ? void 0 : tt._disabled) || !jL._is_supported()) return void jL._remove(this._sessionRegisteredPropertiesStorageKey);
          const rt = [];
          this._sessionRegisteredPropKeys.forEach((tt => rt.push(tt))), rt.length > 0 ? jL._set(this._sessionRegisteredPropertiesStorageKey, rt) : jL._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(tt, rt) {
          var Bt;
          return null === (Bt = this.featureFlags) || void 0 === Bt ? void 0 : Bt.getFeatureFlag(tt, rt)
        }
        getFeatureFlagPayload(tt) {
          var rt;
          return null === (rt = this.featureFlags) || void 0 === rt ? void 0 : rt.getFeatureFlagPayload(tt)
        }
        getFeatureFlagResult(tt, rt) {
          var Bt;
          return null === (Bt = this.featureFlags) || void 0 === Bt ? void 0 : Bt.getFeatureFlagResult(tt, rt)
        }
        getAllFeatureFlags() {
          var tt, rt;
          return null !== (tt = null === (rt = this.featureFlags) || void 0 === rt ? void 0 : rt.getAllFeatureFlags()) && void 0 !== tt ? tt : []
        }
        isFeatureEnabled(tt, rt) {
          var Bt, kt;
          return null !== (Bt = null === (kt = this.featureFlags) || void 0 === kt ? void 0 : kt.isFeatureEnabled(tt, rt)) && void 0 !== Bt ? Bt : null == rt ? void 0 : rt.defaultValue
        }
        reloadFeatureFlags() {
          var tt;
          null === (tt = this.featureFlags) || void 0 === tt || tt.reloadFeatureFlags()
        }
        updateFlags(tt, rt, Bt) {
          var kt;
          null === (kt = this.featureFlags) || void 0 === kt || kt.updateFlags(tt, rt, Bt)
        }
        updateEarlyAccessFeatureEnrollment(tt, rt, Bt) {
          var kt;
          null === (kt = this.featureFlags) || void 0 === kt || kt.updateEarlyAccessFeatureEnrollment(tt, rt, Bt)
        }
        getEarlyAccessFeatures(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          var kt;
          return null === (kt = this.featureFlags) || void 0 === kt ? void 0 : kt.getEarlyAccessFeatures(tt, rt, Bt)
        }
        on(tt, rt) {
          return this._internalEventEmitter.on(tt, rt)
        }
        onFeatureFlags(tt) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(tt) : (tt([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(tt) {
          return this.surveys ? this.surveys.onSurveysLoaded(tt) : (tt([], {
            isLoaded: !1,
            error: yx
          }), () => {})
        }
        onSessionId(tt) {
          var rt, Bt;
          return null !== (rt = null === (Bt = this.sessionManager) || void 0 === Bt ? void 0 : Bt.onSessionId(tt)) && void 0 !== rt ? rt : () => {}
        }
        getSurveys(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(tt, rt) : tt([], {
            isLoaded: !1,
            error: yx
          })
        }
        getActiveMatchingSurveys(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(tt, rt) : tt([], {
            isLoaded: !1,
            error: yx
          })
        }
        onActiveMatchingSurveysChanged(tt) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(tt) : (tt([], {
            isLoaded: !1,
            error: yx
          }), () => {})
        }
        renderSurvey(tt, rt) {
          var Bt;
          null === (Bt = this.surveys) || void 0 === Bt || Bt.renderSurvey(tt, rt)
        }
        displaySurvey(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wx;
          var Bt;
          null === (Bt = this.surveys) || void 0 === Bt || Bt.displaySurvey(tt, rt)
        }
        cancelPendingSurvey(tt) {
          var rt;
          null === (rt = this.surveys) || void 0 === rt || rt.cancelPendingSurvey(tt)
        }
        canRenderSurvey(tt) {
          var rt, Bt;
          return null !== (rt = null === (Bt = this.surveys) || void 0 === Bt ? void 0 : Bt.canRenderSurvey(tt)) && void 0 !== rt ? rt : {
            visible: !1,
            disabledReason: yx
          }
        }
        canRenderSurveyAsync(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Bt, kt;
          return null !== (Bt = null === (kt = this.surveys) || void 0 === kt ? void 0 : kt.canRenderSurveyAsync(tt, rt)) && void 0 !== Bt ? Bt : Promise.resolve({
            visible: !1,
            disabledReason: yx
          })
        }
        _validateIdentifyId(tt) {
          return !tt || PB(tt) ? (Tg.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === tt ? (Tg.critical(`The string "${tt}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(tt.toLowerCase()) && !["undefined", "null"].includes(tt.toLowerCase()) || (Tg.critical(`The string "${tt}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(tt, rt, Bt) {
          if (!this.__loaded || !this.persistence) return Tg.uninitializedWarning("posthog.identify");
          if (mB(tt) && (tt = tt.toString(), Tg.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(tt)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const kt = this.get_distinct_id(),
            St = this.persistence.syncCookieProperties() && this.get_distinct_id() !== kt,
            Nt = this._processCookieIdentityChange(!1),
            gt = this.persistence._beginCookieSyncSuppression();
          let Lt = !1;
          try {
            const kt = this.get_distinct_id();
            this.register({
              $user_id: tt
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: kt
            }, ""), tt !== kt && tt !== this.get_property("__alias") && (this.unregister(Pt), this.register({
              distinct_id: tt
            }));
            const gt = (this.persistence.get_property("$user_state") || "anonymous") === qr,
              Dt = tt !== kt,
              dt = !Dt && gt;
            if (Dt && gt) {
              var Yt;
              const St = this.config.reuseAnonymousId ? {
                distinct_id: tt
              } : {
                distinct_id: tt,
                $anon_distinct_id: kt
              };
              this.persistence.set_property(Zr, zr), this.setPersonPropertiesForFlags({
                $set: rt || {},
                $set_once: Bt || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", St, {
                $set: rt || {},
                $set_once: Bt || {}
              }) && (this._cachedPersonProperties = Lx(tt, rt, Bt)), null === (Yt = this.featureFlags) || void 0 === Yt || Yt.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : kt)
            } else if (dt) {
              this.persistence.set_property(Zr, zr);
              const kt = rt || {},
                St = Bt || {};
              this.setPersonPropertiesForFlags({
                $set: kt,
                $set_once: St
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: kt,
                $set_once: St
              }) && (this._cachedPersonProperties = Lx(tt, rt, Bt))
            } else(rt || Bt) && this.setPersonProperties(rt, Bt);
            Dt || St || Nt ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Wt)) : dt && (rt || Bt) && this.reloadFeatureFlags(), Lt = !0
          } finally {
            gt && this.persistence._endCookieSyncSuppression(Lt)
          }
        }
        setPersonProperties(tt, rt) {
          if (!tt && !rt) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Bt = Lx(this.get_distinct_id(), tt, rt);
          this._cachedPersonProperties !== Bt ? (this.setPersonPropertiesForFlags({
            $set: tt || {},
            $set_once: rt || {}
          }, !0), this.capture("$set", {
            $set: tt || {},
            $set_once: rt || {}
          }) && (this._cachedPersonProperties = Bt)) : Tg.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(tt) {
          var rt;
          const Bt = (XB(tt) ? tt : [tt]).filter((tt => jB(tt) && tt.length > 0));
          0 !== Bt.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (rt = this.featureFlags) || void 0 === rt || rt.unsetPersonPropertiesForFlags(Bt, !0), this.capture("$set", {
            $unset: Bt
          }), this._cachedPersonProperties = null)
        }
        group(tt, rt, Bt) {
          var kt;
          if (!tt || !rt) return void Tg.error("posthog.group requires a group type and group key");
          null === (kt = this.persistence) || void 0 === kt || kt.syncCookieProperties(), this._processCookieIdentityChange();
          const St = this.getGroups(),
            Nt = St[tt] !== rt;
          if (Nt && this.resetGroupPropertiesForFlags(tt), this.register({
              $groups: XS(XS({}, St), {}, {
                [tt]: rt
              })
            }), (Nt || Bt) && this._hasPersonProcessing()) {
            const kt = {
              $group_type: tt,
              $group_key: rt
            };
            Bt && (kt.$group_set = Bt), this.capture(Ir, kt)
          }
          Bt && this.setGroupPropertiesForFlags({
            [tt]: Bt
          }), Nt && !Bt && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(tt) {
          let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Bt;
          null === (Bt = this.featureFlags) || void 0 === Bt || Bt.setPersonPropertiesForFlags(tt, rt)
        }
        resetPersonPropertiesForFlags() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var rt;
          null === (rt = this.featureFlags) || void 0 === rt || rt.resetPersonPropertiesForFlags(tt)
        }
        setGroupPropertiesForFlags(tt) {
          let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Bt;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Bt = this.featureFlags) || void 0 === Bt || Bt.setGroupPropertiesForFlags(tt, rt))
        }
        resetGroupPropertiesForFlags(tt) {
          var rt;
          null === (rt = this.featureFlags) || void 0 === rt || rt.resetGroupPropertiesForFlags(tt)
        }
        reset(tt) {
          const rt = FB(tt) ? tt : null == tt ? void 0 : tt.resetDeviceID,
            Bt = FB(tt) || null == tt ? void 0 : tt.bootstrap;
          this._reset(rt, !1, Bt)
        }
        _reset(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          var kt, St, Nt, gt, Lt, Yt;
          if (Tg.info("reset"), !this.__loaded) return Tg.uninitializedWarning("posthog.reset");
          const Dt = null == Bt ? void 0 : Bt.sessionID;
          this.config.bootstrap = Bt || (null === (kt = this._originalUserConfig) || void 0 === kt ? void 0 : kt.bootstrap) || {}, null === (St = this.featureFlags) || void 0 === St || null === (Nt = St.updateConfig) || void 0 === Nt || Nt.call(St, this.config, this._shouldDisableFlags());
          const dt = this.get_property(Ot),
            xt = this.get_property(jt),
            nt = this.get_property(ot);
          null === (gt = this.sessionRecording) || void 0 === gt || gt.flushBeforeIdentityReset();
          const Ut = this.is_capturing();
          rt || this.consent.reset(), rt || !Ut || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Mt = null === (Lt = this.persistence) || void 0 === Lt || null === (Yt = Lt._beginCookieSyncSuppression) || void 0 === Yt ? void 0 : Yt.call(Lt),
            it = this._isConsentTransition;
          this._isConsentTransition = it || rt;
          let Wt = !1;
          try {
            var ft, Kt, Zt, Xt, Qt, wt, ht, Pt, ct, bt, mt, yt, Ft;
            if (null === (ft = this.persistence) || void 0 === ft || ft.clear(), null === (Kt = this.sessionPersistence) || void 0 === Kt || Kt.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), OB(nt) || null === (bt = this.persistence) || void 0 === bt || bt.register({
                $session_recording_remote_config: nt
              }), null === (Zt = this.surveys) || void 0 === Zt || Zt.reset(), null === (Xt = this.featureFlags) || void 0 === Xt || Xt.reset(), null === (Qt = this.conversations) || void 0 === Qt || Qt.reset(), null === (wt = this.logs) || void 0 === wt || wt.reset(), null === (ht = this.metrics) || void 0 === ht || ht.reset(), null === (Pt = this.persistence) || void 0 === Pt || Pt.set_property("$user_state", "anonymous"), null === (ct = this.sessionManager) || void 0 === ct || ct.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Pr,
              $device_id: null
            }, "");
            else {
              const rt = this.config.get_device_id(SL());
              this.register_once({
                distinct_id: rt,
                $device_id: tt ? rt : dt
              }, ""), tt || OB(xt) || this.register({
                [jt]: xt
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Bt && (Bt.distinctID && !this._inCookielessMode() && (null === (Ft = this.persistence) || void 0 === Ft || Ft.set_property("$user_state", Bt.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Bt.distinctID
              })), null === (mt = this.featureFlags) || void 0 === mt || mt.initialize(), !bB(Dt) && !(null === (yt = this.sessionManager) || void 0 === yt ? void 0 : yt.setBootstrapSessionId(Dt, !0)))) {
              const tt = XS({}, Bt);
              delete tt.sessionID, this.config.bootstrap = tt
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Wt = !0
          } finally {
            var pt, st;
            this._isConsentTransition = it, Mt && (null === (pt = this.persistence) || void 0 === pt || null === (st = pt._endCookieSyncSuppression) || void 0 === st || st.call(pt, Wt))
          }
          this.reloadFeatureFlags()
        }
        shutdown(tt) {
          var rt = this;
          return lB((function*() {
            if (!rt.__loaded) return void Tg.uninitializedWarning("posthog.shutdown");
            rt._isShutdown = !0, clearTimeout(rt._extensionInitTimeout), rt._extensionInitTimeout = void 0;
            const tt = rt._featureFlagsReloadingUnsubscribe;
            rt._featureFlagsReloadingUnsubscribe = void 0;
            for (const Bt of [() => {
                var tt;
                return null === (tt = rt.sessionRecording) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = rt.logs) || void 0 === tt ? void 0 : tt.flushLogs("sendBeacon")
              }, () => {
                var tt;
                return null === (tt = rt.metrics) || void 0 === tt ? void 0 : tt.flush("sendBeacon")
              }, () => {
                var tt;
                return null === (tt = rt.metrics) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = rt.logs) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = rt.surveys) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = rt.autocapture) || void 0 === tt ? void 0 : tt.dispose()
              }, () => null == tt ? void 0 : tt(), () => {
                var tt;
                return null === (tt = rt._requestQueue) || void 0 === tt ? void 0 : tt.unload()
              }, () => {
                var tt;
                return null === (tt = rt._retryQueue) || void 0 === tt ? void 0 : tt.unload()
              }, () => {
                var tt;
                return null === (tt = rt.featureFlags) || void 0 === tt ? void 0 : tt.destroy()
              }, () => {
                var tt;
                return null === (tt = rt.persistence) || void 0 === tt ? void 0 : tt.destroy()
              }, () => {
                var tt;
                return null === (tt = rt.sessionPersistence) || void 0 === tt ? void 0 : tt.destroy()
              }]) try {
              const tt = Bt();
              tt && QB(tt.then) && tt.then(void 0, (tt => {
                Tg.error("Error during shutdown", tt)
              }))
            } catch (tt) {
              Tg.error("Error during shutdown", tt)
            }
          }))()
        }
        setIdentity(tt, rt) {
          var Bt;
          delete this.config.identity_claims, this.config.identity_distinct_id = tt, this.config.identity_hash = rt, this.alias(tt), null === (Bt = this.conversations) || void 0 === Bt || Bt._onIdentityChanged()
        }
        clearIdentity() {
          var tt;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (tt = this.conversations) || void 0 === tt || tt._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var tt, rt;
          return null !== (tt = null === (rt = this.sessionManager) || void 0 === rt ? void 0 : rt.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== tt ? tt : ""
        }
        get_session_replay_url(tt) {
          if (!this.sessionManager) return "";
          const {
            sessionId: rt,
            sessionStartTimestamp: Bt
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let kt = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${rt}`);
          if ((null == tt ? void 0 : tt.withTimestamp) && Bt) {
            var St;
            const rt = null !== (St = tt.timestampLookBack) && void 0 !== St ? St : 10;
            if (!Bt) return kt;
            kt += `?t=${Math.max(Math.floor(((new Date).getTime()-Bt)/1e3)-rt,0)}`
          }
          return kt
        }
        alias(tt, rt) {
          return tt === this.get_property("$people_distinct_id") ? (Tg.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (OB(rt) && (rt = this.get_distinct_id()), tt !== rt ? (this._register_single(Pt, tt), this.capture("$create_alias", {
            alias: tt,
            distinct_id: rt
          })) : (Tg.warn("alias matches current distinct_id - skipping api call."), this.identify(tt), -1)) : void 0
        }
        set_config(tt) {
          const rt = XS({}, this.config);
          if (wB(tt)) {
            var Bt, kt, St, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt;
            qg(this.config, ox(tt));
            const Qt = this._is_persistence_disabled();
            if (this.persistence) {
              const tt = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var ft, Kt;
              if (tt && this.sessionPersistence !== this.persistence && (null === (ft = this.sessionPersistence) || void 0 === ft || ft.remove(), null === (Kt = this.sessionPersistence) || void 0 === Kt || Kt.destroy()), this.persistence.update_config(this.config, rt, Qt), tt) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new WD(XS(XS({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Qt, !1);
              else {
                var Zt;
                null === (Zt = this.sessionPersistence) || void 0 === Zt || Zt.update_config(XS(XS({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), XS(XS({}, rt), {}, {
                  persistence: "sessionStorage"
                }), Qt)
              }
            }
            const wt = this._checkLocalStorageForDebug(this.config.debug);
            var Xt;
            FB(wt) && (this.config.debug = wt), FB(this.config.debug) && (this.config.debug ? (Nt.DEBUG = !0, xL._is_supported() && xL._set("ph_debug", !0), Tg.info("set_config", {
              config: tt,
              oldConfig: rt,
              newConfig: XS({}, this.config)
            })) : (Nt.DEBUG = !1, xL._is_supported() && xL._remove("ph_debug"))), null === (Bt = this.featureFlags) || void 0 === Bt || null === (kt = Bt.updateConfig) || void 0 === kt || kt.call(Bt, this.config, this._shouldDisableFlags()), null === (St = this.exceptionObserver) || void 0 === St || St.onConfigChange(), null === (gt = this.exceptions) || void 0 === gt || gt.onConfigChange(), null === (Lt = this.metrics) || void 0 === Lt || Lt.onConfigChange(), null === (Yt = this.webMCP) || void 0 === Yt || Yt.startIfEnabled(), null === (Dt = this.sessionRecording) || void 0 === Dt || Dt.startIfEnabledOrStop(), null === (dt = this.tracingHeaders) || void 0 === dt || dt.startIfEnabledOrStop(), null === (xt = this.autocapture) || void 0 === xt || xt.startIfEnabled(), null === (nt = this.heatmaps) || void 0 === nt || nt.startIfEnabled(), ("capture_pageview" in tt || "disable_capture_url_hashes" in tt) && (null === (Xt = this.historyAutocapture) || void 0 === Xt || Xt.startIfEnabledOrStop()), null === (Ut = this.exceptionObserver) || void 0 === Ut || Ut.startIfEnabledOrStop(), null === (Mt = this.deadClicksAutocapture) || void 0 === Mt || Mt.startIfEnabledOrStop(), null === (it = this.surveys) || void 0 === it || it.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Wt = this.externalIntegrations) || void 0 === Wt || Wt.startIfEnabledOrStop(), !rt.segment && this.config.segment && this.persistence && OY(this, bx, !1)
          }
        }
        _overrideSDKInfo(tt, rt) {
          Nt.LIB_NAME = tt, Nt.LIB_VERSION = rt
        }
        startSessionRecording(tt) {
          const rt = !0 === tt,
            Bt = {
              sampling: rt || !!(null == tt ? void 0 : tt.sampling),
              linked_flag: rt || !!(null == tt ? void 0 : tt.linked_flag),
              url_trigger: rt || !!(null == tt ? void 0 : tt.url_trigger),
              event_trigger: rt || !!(null == tt ? void 0 : tt.event_trigger)
            };
          var kt, St, Nt, gt, Lt;
          Object.values(Bt).some(Boolean) && (null === (kt = this.sessionManager) || void 0 === kt || kt.checkAndGetSessionAndWindowId(), Bt.sampling && (null === (St = this.sessionRecording) || void 0 === St || St.overrideSampling()), Bt.linked_flag && (null === (Nt = this.sessionRecording) || void 0 === Nt || Nt.overrideLinkedFlag()), Bt.url_trigger && (null === (gt = this.sessionRecording) || void 0 === gt || gt.overrideTrigger("url")), Bt.event_trigger && (null === (Lt = this.sessionRecording) || void 0 === Lt || Lt.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var tt;
          return !!(null === (tt = this.sessionRecording) || void 0 === tt ? void 0 : tt.started)
        }
        captureException(tt, rt) {
          try {
            if (!this.exceptions) return;
            const Bt = this.exceptions.buildProperties(tt, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(XS(XS({}, Bt), rt))
          } catch (tt) {
            return
          }
        }
        addExceptionStep(tt, rt) {
          var Bt;
          null === (Bt = this.exceptions) || void 0 === Bt || Bt.addExceptionStep(tt, rt)
        }
        captureLog(tt) {
          var rt;
          null === (rt = this.logs) || void 0 === rt || rt.captureLog(tt)
        }
        get logger() {
          var rt, Bt;
          return null !== (rt = null === (Bt = this.logs) || void 0 === Bt ? void 0 : Bt.logger) && void 0 !== rt ? rt : tt._noopLogger
        }
        startExceptionAutocapture(tt) {
          this.set_config({
            capture_exceptions: null == tt || tt
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(tt) {
          var rt, Bt;
          return null !== (rt = null === (Bt = this.toolbar) || void 0 === Bt ? void 0 : Bt.loadToolbar(tt)) && void 0 !== rt && rt
        }
        get_property(tt) {
          var rt;
          return null === (rt = this.persistence) || void 0 === rt ? void 0 : rt.props[tt]
        }
        getSessionProperty(tt) {
          var rt;
          return null === (rt = this.sessionPersistence) || void 0 === rt ? void 0 : rt.props[tt]
        }
        toString() {
          var tt;
          let rt = null !== (tt = this.config.name) && void 0 !== tt ? tt : Ax;
          return rt !== Ax && (rt = "posthog." + rt), rt
        }
        _isIdentified() {
          var tt, rt;
          return "identified" === (null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.get_property("$user_state")) || "identified" === (null === (rt = this.sessionPersistence) || void 0 === rt ? void 0 : rt.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var tt, rt;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && hB(this.getGroups()) && !(null === (tt = this.persistence) || void 0 === tt || null === (tt = tt.props) || void 0 === tt ? void 0 : tt.__alias) && !(null === (rt = this.persistence) || void 0 === rt || null === (rt = rt.props) || void 0 === rt ? void 0 : rt.$epp))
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
        _requirePersonProcessing(tt) {
          return "never" === this.config.person_profiles ? (Tg.error(tt + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(jr, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const tt = this.consent.isOptedOut();
          return this.config.disable_persistence || tt && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var tt, rt;
          const Bt = this._is_persistence_disabled();
          var kt, St, Nt;
          return this.is_capturing() || null === (kt = this.logs) || void 0 === kt || kt._onOptOut(), (null === (tt = this.persistence) || void 0 === tt ? void 0 : tt._disabled) !== Bt && (null === (St = this.persistence) || void 0 === St || St.set_disabled(Bt)), (null === (rt = this.sessionPersistence) || void 0 === rt ? void 0 : rt._disabled) !== Bt && (null === (Nt = this.sessionPersistence) || void 0 === Nt || Nt.set_disabled(Bt)), this._persistSessionRegisteredPropKeys(), Bt
        }
        opt_in_capturing(rt) {
          var Bt;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var kt, St, Nt, gt, Lt, Yt;
              null === (kt = this.sessionRecording) || void 0 === kt || kt.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (St = this.sessionManager) || void 0 === St || St.destroy(), null === (Nt = this.pageViewManager) || void 0 === Nt || Nt.destroy(), this.sessionManager = new Rd(this), this.pageViewManager = new bY(this), this.persistence && (this.sessionPropsManager = new Hd(this, this.sessionManager, this.persistence));
              const rt = null !== (gt = null === (Lt = this.config.__extensionClasses) || void 0 === Lt ? void 0 : Lt.sessionRecording) && void 0 !== gt ? gt : null === (Yt = tt.__defaultExtensionClasses) || void 0 === Yt ? void 0 : Yt.sessionRecording;
              var Dt, dt;
              rt && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new rt(this)), this._lastRemoteConfig && (null === (Dt = this.sessionRecording) || void 0 === Dt || null === (dt = Dt.onRemoteConfig) || void 0 === dt || dt.call(Dt, this._lastRemoteConfig)))
            }
            var xt, nt;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Bt = this.sessionRecording) || void 0 === Bt || Bt.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (xt = this.surveys) || void 0 === xt || xt.loadIfEnabled()), (OB(null == rt ? void 0 : rt.captureEventName) || (null == rt ? void 0 : rt.captureEventName)) && this.capture(null !== (nt = null == rt ? void 0 : rt.captureEventName) && void 0 !== nt ? nt : "$opt_in", null == rt ? void 0 : rt.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Tg.warn(mx)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Tg.warn(mx)
        }
        _enterCookielessMode() {
          var tt, rt;
          const Bt = this.sessionRecording;
          null == Bt || Bt.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Pr,
            $device_id: null
          }), this._removeExtension(Bt), this.sessionRecording = void 0, null === (tt = this.sessionManager) || void 0 === tt || tt.destroy(), null === (rt = this.pageViewManager) || void 0 === rt || rt.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const tt = this.consent.consent;
          return 1 === tt ? "granted" : 0 === tt ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Er ? Ed(Er, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          tB && ("visible" === tB.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(er, {
            title: tB.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (tB.removeEventListener(Qt, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Ig(tB, Qt, this._visibilityStateListener)))
        }
        debug(tt) {
          !1 === tt ? (null == Gr || Gr.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Gr || Gr.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const tt = this._originalUserConfig || {};
          return "advanced_disable_flags" in tt ? !!tt.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Tg.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(tt, rt, Bt, kt, St) {
            const Nt = rt in tt && !bB(tt[rt]),
              gt = Bt in tt && !bB(tt[Bt]);
            return Nt ? tt[rt] : !!gt && (St && St.warn(`Config field '${Bt}' is deprecated. Please use '${rt}' instead. The old field will be removed in a future major version.`), tt[Bt])
          }(tt, "advanced_disable_flags", "advanced_disable_decide", 0, Tg)
        }
        _runBeforeSend(tt) {
          var rt;
          if (bB(this.config.before_send)) return tt;
          const Bt = Object.keys(null !== (rt = tt.properties) && void 0 !== rt ? rt : {}).filter(aB),
            kt = XB(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let St = tt;
          for (const Nt of kt) try {
            if (St = Nt(St), bB(St)) {
              const rt = `Event '${tt.event}' was rejected in beforeSend function`;
              return pB(tt.event) ? Tg.warn(`${rt}. This can cause unexpected behavior.`) : Tg.info(rt), null
            }
            St.properties && !hB(St.properties) || Tg.warn(`Event '${tt.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (rt) {
            return Tg.error(`Error in beforeSend function for event '${tt.event}':`, rt), null
          }
          for (const Nt of Bt)
            if (St.properties && bB(St.properties[Nt])) return Tg.warn(`Event '${tt.event}' had its '${Nt}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return St
        }
        getPageViewId() {
          var tt;
          return null === (tt = this.pageViewManager._currentPageview) || void 0 === tt ? void 0 : tt.pageViewId
        }
        captureTraceFeedback(tt, rt) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(tt),
            $ai_feedback_text: rt
          })
        }
        captureTraceMetric(tt, rt, Bt) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(tt),
            $ai_metric_name: rt,
            $ai_metric_value: String(Bt)
          })
        }
        _checkLocalStorageForDebug(tt) {
          const rt = FB(tt) && !tt,
            Bt = xL._is_supported() && "true" === xL._get("ph_debug");
          return !rt && (!!Bt || tt)
        }
      };
    Hx.__defaultExtensionClasses = {}, Hx._noopLogger = (() => {
        const tt = () => {};
        return {
          trace: tt,
          debug: tt,
          info: tt,
          warn: tt,
          error: tt,
          fatal: tt
        }
      })(),
      function(tt, rt) {
        for (let Bt = 0; rt.length > Bt; Bt++) tt.prototype[rt[Bt]] = lg(tt.prototype[rt[Bt]])
      }(Hx, ["identify"]);
    var vx = class {
      constructor(tt) {
        this.disabled = !1 === tt;
        const rt = wB(tt) ? tt : {};
        this.thresholdPx = rt.threshold_px || 30, this.timeoutMs = rt.timeout_ms || 1e3, this.clickCount = rt.click_count || 3, this.clicks = []
      }
      isRageClick(tt, rt, Bt) {
        if (this.disabled) return !1;
        const kt = this.clicks[this.clicks.length - 1];
        if (kt && Math.abs(tt - kt.x) + Math.abs(rt - kt.y) < this.thresholdPx && this.timeoutMs > Bt - kt.timestamp) {
          if (this.clicks.push({
              x: tt,
              y: rt,
              timestamp: Bt
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: tt,
          y: rt,
          timestamp: Bt
        }];
        return !1
      }
    };
    const Ix = "$copy_autocapture",
      Gx = ug("[AutoCapture]");

    function Rx(tt, rt) {
      return rt.length > tt ? rt.slice(0, tt) + "..." : rt
    }

    function Ex(tt) {
      if (tt.previousElementSibling) return tt.previousElementSibling;
      let rt = tt;
      do {
        rt = rt.previousSibling
      } while (rt && !mL(rt));
      return rt
    }
    var tn = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(tt) {
          var rt;
          if (!NY(tt)) return !0;
          const Bt = null !== (rt = this._refreshConfig().css_selector_ignorelist) && void 0 !== rt ? rt : lL,
            kt = new Set;
          let St = tt;
          for (; St;) {
            if (kt.size >= 1e3 || kt.has(St)) return !0;
            kt.add(St);
            const tt = St,
              rt = CL(tt);
            if (UB(rt, "ph-no-capture") || UB(rt, "ph-sensitive") || gY(tt) || Bt.some((rt => AL(tt, rt)))) return !0;
            const Nt = St.parentNode;
            St = pL(Nt) ? Nt.host : Nt && mL(Nt) ? Nt : null
          }
          return !1
        }
        _trackPointer(tt) {
          if (!this.isEnabled || "pointercancel" === tt.type) return void this._clearPointer();
          if ("pointerdown" === tt.type) {
            this._clearPointer();
            const Bt = uL(tt);
            var rt;
            return void(tt.isPrimary && 0 === tt.button && !tt.ctrlKey && Bt && mL(Bt) && (this._pointerDown = {
              target: Bt,
              excluded: this._isExcludedPointerTarget(Bt),
              id: tt.pointerId,
              x: tt.clientX,
              y: tt.clientY,
              released: !1,
              distinctId: null === (rt = this._client) || void 0 === rt ? void 0 : rt.distinctId
            }))
          }
          const Bt = this._pointerDown;
          Bt && (tt.pointerId !== Bt.id || Math.abs(tt.clientX - Bt.x) > 5 || Math.abs(tt.clientY - Bt.y) > 5 ? this._clearPointer() : "pointerup" === tt.type && (Bt.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(tt) {
          var rt;
          const Bt = this._pointerDown;
          this._clearPointer();
          const kt = uL(tt);
          if ((null == Bt ? void 0 : Bt.released) && Bt.target.isConnected && Bt.distinctId === (null === (rt = this._client) || void 0 === rt ? void 0 : rt.distinctId) && tt.pointerId === Bt.id && (tt.detail > 0 || "touch" === tt.pointerType || "pen" === tt.pointerType) && 0 === tt.button && 5 >= Math.abs(tt.clientX - Bt.x) && 5 >= Math.abs(tt.clientY - Bt.y) && kt && (yL(kt, "html") || yL(kt, "body"))) {
            var St;
            if (Bt.excluded) return null;
            const tt = null !== (St = this._refreshConfig().css_selector_ignorelist) && void 0 !== St ? St : lL;
            return [kt, null == tB ? void 0 : tB.documentElement, null == tB ? void 0 : tB.body].some((rt => {
              if (!rt) return !1;
              const Bt = CL(rt);
              return UB(Bt, "ph-no-capture") || UB(Bt, "ph-sensitive") || !NY(rt) || gY(rt) || tt.some((tt => AL(rt, tt)))
            })) ? null : Bt.target
          }
        }
        constructor(tt) {
          this._configSource = tt, this.name = Xx, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new vx(this._config.rageclick), this._elementSelectors = null
        }
        setup(tt) {
          this._compileUrlPatterns(), this._client = tt;
          const rt = tt.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? rt.dispose() : (this._remoteConfigSubscription = rt, this.startIfEnabled())
        }
        dispose() {
          var tt;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var tt, rt;
          return this._refreshConfig(), this._config.url_allowlist = null === (tt = this._config.url_allowlist) || void 0 === tt ? void 0 : tt.map((tt => new RegExp(tt))), this._config.url_ignorelist = null === (rt = this._config.url_ignorelist) || void 0 === rt ? void 0 : rt.map((tt => new RegExp(tt))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Gx.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Gr || !tB) return;
          const tt = this._domEventHandler = tt => {
            tt = tt || (null == Gr ? void 0 : Gr.event);
            try {
              if ("blur" === tt.type) return void this._clearPointer();
              if (0 === tt.type.indexOf("pointer")) return void this._trackPointer(tt);
              const rt = "click" === tt.type ? this._recoverClickTarget(tt) : void 0;
              if (cB(rt)) return;
              this._captureEvent(tt, "$autocapture", rt)
            } catch (tt) {
              Gx.error("Failed to capture event", tt)
            }
          };
          if (Ig(Gr, "blur", tt), Ig(tB, "submit", tt, {
              capture: !0
            }), Ig(tB, "change", tt, {
              capture: !0
            }), Ig(tB, "click", tt, {
              capture: !0
            }), Ag(["pointerdown", "pointermove", "pointerup", "pointercancel"], (rt => {
              Ig(tB, rt, tt, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const tt = this._copiedTextHandler = tt => {
              tt = tt || (null == Gr ? void 0 : Gr.event);
              try {
                this._captureEvent(tt, Ix)
              } catch (tt) {
                Gx.error("Failed to capture clipboard event", tt)
              }
            };
            Ig(tB, "copy", tt, {
              capture: !0
            }), Ig(tB, "cut", tt, {
              capture: !0
            }), Ig(tB, "paste", tt, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Gr || Gr.removeEventListener("blur", this._domEventHandler), Ag(["pointerdown", "pointermove", "pointerup", "pointercancel"], (tt => {
            null == tB || tB.removeEventListener(tt, this._domEventHandler, !0)
          })), null == tB || tB.removeEventListener("submit", this._domEventHandler, !0), null == tB || tB.removeEventListener("change", this._domEventHandler, !0), null == tB || tB.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == tB || tB.removeEventListener("copy", this._copiedTextHandler, !0), null == tB || tB.removeEventListener("cut", this._copiedTextHandler, !0), null == tB || tB.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(tt) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !tt.ok) return void this.startIfEnabled();
          const rt = tt.config;
          rt.elementsChainAsString && (this._elementsChainAsString = rt.elementsChainAsString);
          const Bt = rt.autocapture_opt_out;
          var kt;
          FB(Bt) && (null === (kt = this._client) || void 0 === kt || kt.kv.set("$autocapture_disabled_server_side", Bt), this._isDisabledServerSide = Bt), this.startIfEnabled()
        }
        setElementSelectors(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          tt.size ? this._elementSelectorsByOwner.set(rt, new Set(tt)) : this._elementSelectorsByOwner.delete(rt);
          const Bt = new Set;
          this._elementSelectorsByOwner.forEach((tt => {
            tt.forEach((tt => Bt.add(tt)))
          })), this._elementSelectors = Bt
        }
        getElementSelectors(tt, rt) {
          var Bt;
          const kt = [];
          return null === (Bt = this._elementSelectors) || void 0 === Bt || Bt.forEach((Bt => {
            const St = null == tB ? void 0 : tB.querySelectorAll(Bt);
            null == St || St.forEach((St => {
              tt !== St && rt !== St || UB(kt, Bt) || kt.push(Bt)
            }))
          })), kt
        }
        get isEnabled() {
          var tt, rt;
          if (this._disposed) return !1;
          const Bt = null === (tt = this._client) || void 0 === tt ? void 0 : tt.kv.get(st),
            kt = this._isDisabledServerSide,
            St = this._refreshConfig();
          if (!St.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Nt = St.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (cB(kt) && !FB(Bt) && !Nt) return !1;
          const gt = null !== (rt = this._isDisabledServerSide) && void 0 !== rt ? rt : !!Bt;
          return !!St.enabled && !gt
        }
        _captureEvent(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let kt = Bt || uL(tt);
          FL(kt) && (kt = kt.parentNode || null);
          const St = this._compileUrlPatterns();
          var Nt;
          "$autocapture" === rt && "click" === tt.type && tt instanceof MouseEvent && St.rageclick && (null === (Nt = this.rageclicks) || void 0 === Nt ? void 0 : Nt.isRageClick(tt.clientX, tt.clientY, tt.timeStamp || (new Date).getTime())) && BY(kt, St.rageclick) && this._captureEvent(tt, "$rageclick", Bt);
          const gt = rt === Ix,
            Lt = gt ? XS(XS({}, St), {}, {
              dom_event_allowlist: void 0
            }) : St;
          if (kt && function(tt, rt, Bt, kt, St, Nt) {
              var gt;
              if (!Gr || kY(tt)) return !1;
              if ((null == Bt ? void 0 : Bt.url_allowlist) && !sL(Bt.url_allowlist, Nt)) return !1;
              if ((null == Bt ? void 0 : Bt.url_ignorelist) && sL(Bt.url_ignorelist, Nt)) return !1;
              if (null == Bt ? void 0 : Bt.dom_event_allowlist) {
                const tt = Bt.dom_event_allowlist;
                if (tt && !tt.some((tt => rt.type === tt))) return !1
              }
              const {
                parentIsUsefulElement: Lt,
                targetElementList: Yt
              } = SY(tt, kt);
              if (! function(tt, rt) {
                  const Bt = null == rt ? void 0 : rt.element_allowlist;
                  if (OB(Bt)) return !0;
                  for (const kt of tt)
                    if (Bt.some((tt => kt.tagName.toLowerCase() === tt))) return !0;
                  return !1
                }(Yt, Bt)) return !1;
              if (!qL(Yt, null == Bt ? void 0 : Bt.css_selector_allowlist)) return !1;
              if (qL(Yt, null !== (gt = null == Bt ? void 0 : Bt.css_selector_ignorelist) && void 0 !== gt ? gt : lL)) return !1;
              try {
                const Bt = Gr.getComputedStyle(tt);
                if (Bt && "pointer" === Bt.getPropertyValue("cursor") && "click" === rt.type) return !0
              } catch (tt) {}
              const Dt = tt.tagName.toLowerCase();
              switch (Dt) {
                case "html":
                  return !1;
                case "form":
                  return (St || ["submit"]).indexOf(rt.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (St || ["change", "click"]).indexOf(rt.type) >= 0;
                default:
                  return Lt ? (St || ["click"]).indexOf(rt.type) >= 0 : (St || ["click"]).indexOf(rt.type) >= 0 && (JL.indexOf(Dt) > -1 || "true" === tt.getAttribute("contenteditable"))
              }
            }(kt, tt, Lt, gt, gt ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: St.getCurrentUrl
              }
            })) {
            var Yt;
            const {
              props: Bt,
              explicitNoCapture: Nt,
              target: gt
            } = function(tt, rt) {
              let {
                e: Bt,
                maskAllElementAttributes: kt,
                maskAllText: St,
                elementAttributeIgnoreList: Nt,
                elementsChainAsString: gt,
                disableCaptureUrlHashes: Lt
              } = rt;
              var Yt, Dt;
              if (!mL(tt)) return {
                props: {}
              };
              const dt = [tt],
                xt = new Set([tt]);
              let nt = tt;
              for (; nt.parentNode && !yL(nt, "body") && 1e3 > dt.length;)
                if (pL(nt.parentNode)) {
                  const tt = nt.parentNode.host;
                  if (xt.has(tt)) break;
                  xt.add(tt), dt.push(tt), nt = tt
                } else {
                  if (!mL(nt.parentNode)) break;
                  if (xt.has(nt.parentNode)) break;
                  xt.add(nt.parentNode), dt.push(nt.parentNode), nt = nt.parentNode
                } const Ut = "click" === Bt.type && "http://www.w3.org/2000/svg" === tt.namespaceURI ? dt.findIndex((tt => yL(tt, "button") || yL(tt, "a"))) : -1;
              Ut > 0 && (St = St || dt.slice(0, Ut + 1).some((tt => !NY(tt) || gY(tt))));
              const Mt = [],
                it = {};
              let Wt, ft = !1,
                Kt = !1;
              if (Ag(dt, (tt => {
                  const rt = NY(tt);
                  if (yL(tt, "a") && !kt && !(null == Nt ? void 0 : Nt.includes("href"))) {
                    const Bt = tt.getAttribute("href");
                    ft = !!(rt && Bt && MY(Bt)) && (Lt ? nS(Bt) : Bt)
                  }
                  UB(CL(tt), "ph-no-capture") && (Kt = !0), Mt.push(function(tt, rt, Bt, kt) {
                    let St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Nt = tt.tagName.toLowerCase(),
                      gt = {
                        tag_name: Nt
                      };
                    JL.indexOf(Nt) > -1 && !Bt && (gt.$el_text = "a" === Nt.toLowerCase() || "button" === Nt.toLowerCase() ? Rx(1024, iY(tt)) : Rx(1024, TL(tt)));
                    const Lt = CL(tt);
                    rt || (null == kt ? void 0 : kt.includes("class")) || 0 >= Lt.length || (gt.classes = Lt.filter((function(tt) {
                      return "" !== tt
                    }))), Ag(tt.attributes, (function(Bt) {
                      var Nt;
                      if ((!gY(tt) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Bt.name)) && !(null == kt ? void 0 : kt.includes(Bt.name)) && !rt && MY(Bt.value) && (!jB(Nt = Bt.name) || "_ngcontent" !== Nt.substring(0, 10) && "_nghost" !== Nt.substring(0, 7))) {
                        let tt = Bt.value;
                        "class" === Bt.name && (tt = aL(tt).join(" ")), gt["attr__" + Bt.name] = Rx(1024, "href" === Bt.name && St ? nS(tt) : tt)
                      }
                    }));
                    let Yt = 1,
                      Dt = 1,
                      dt = tt;
                    for (; dt = Ex(dt);) Yt++, dt.tagName === tt.tagName && Dt++;
                    return gt.nth_child = Yt, gt.nth_of_type = Dt, gt
                  }(tt, kt, St, Nt, Lt)), Ag(function(tt) {
                    if (!NY(tt)) return {};
                    const rt = {};
                    return Ag(tt.attributes, (function(tt) {
                      if (tt.name && 0 === tt.name.indexOf("data-ph-capture-attribute")) {
                        const Bt = tt.name.replace("data-ph-capture-attribute-", ""),
                          kt = tt.value;
                        Bt && kt && MY(kt) && (rt[Bt] = kt)
                      }
                    })), rt
                  }(tt), ((tt, rt) => {
                    ({}).hasOwnProperty.call(it, rt) || (it[rt] = tt)
                  }))
                })), Kt) return {
                props: {},
                explicitNoCapture: Kt
              };
              if (Ut > 0 && (tt = dt[Ut], Mt.splice(0, Ut)), St || (Mt[0].$el_text = yL(tt, "a") || yL(tt, "button") ? iY(tt) : TL(tt)), ft) {
                var Zt, Xt;
                Mt[0].attr__href = ft;
                const tt = null === (Zt = uY(ft)) || void 0 === Zt ? void 0 : Zt.host,
                  rt = null == Gr || null === (Xt = Gr.location) || void 0 === Xt ? void 0 : Xt.host;
                tt && rt && tt !== rt && (Wt = ft)
              }
              return {
                props: qg((wt = Bt.type, {
                  $event_type: wt,
                  $ce_version: 1
                }), gt ? {} : {
                  $elements: Mt
                }, {
                  $elements_chain: (Qt = Mt, XB(Qt) ? function(tt) {
                    return tt.map((tt => {
                      var rt, Bt;
                      let kt = "";
                      if (tt.tag_name && (kt += tt.tag_name), tt.attr_class) {
                        tt.attr_class.sort();
                        for (const rt of tt.attr_class) kt += `.${rt.replace(/"/g,"")}`
                      }
                      const St = XS(XS(XS(XS({}, tt.text ? {
                          text: tt.text
                        } : {}), {}, {
                          "nth-child": null !== (rt = tt.nth_child) && void 0 !== rt ? rt : 0,
                          "nth-of-type": null !== (Bt = tt.nth_of_type) && void 0 !== Bt ? Bt : 0
                        }, tt.href ? {
                          href: tt.href
                        } : {}), tt.attr_id ? {
                          attr_id: tt.attr_id
                        } : {}), tt.attributes),
                        Nt = {};
                      return zg(St).sort(((tt, rt) => {
                        let [Bt] = tt, [kt] = rt;
                        return function(tt, rt) {
                          return rt > tt ? -1 : tt > rt ? 1 : 0
                        }(Bt, kt)
                      })).forEach((tt => {
                        let [rt, Bt] = tt;
                        return Nt[fY(rt.toString())] = fY(Bt.toString())
                      })), kt += ":", kt += zg(Nt).map((tt => {
                        let [rt, Bt] = tt;
                        return `${rt}="${Bt}"`
                      })).join(""), kt
                    })).join(";")
                  }(function(tt) {
                    return tt.map((tt => {
                      var rt, Bt;
                      const kt = {
                        text: null === (rt = tt.$el_text) || void 0 === rt ? void 0 : rt.slice(0, 400),
                        tag_name: tt.tag_name,
                        href: null === (Bt = tt.attr__href) || void 0 === Bt ? void 0 : Bt.slice(0, 2048),
                        attr_class: KY(tt),
                        attr_id: tt.attr__id,
                        nth_child: tt.nth_child,
                        nth_of_type: tt.nth_of_type,
                        attributes: {}
                      };
                      return zg(tt).filter((tt => {
                        let [rt] = tt;
                        return 0 === rt.indexOf("attr__")
                      })).forEach((tt => {
                        let [rt, Bt] = tt;
                        return kt.attributes[rt] = Bt
                      })), kt
                    }))
                  }(Qt)) : "")
                }, (null === (Yt = Mt[0]) || void 0 === Yt ? void 0 : Yt.$el_text) ? {
                  $el_text: null === (Dt = Mt[0]) || void 0 === Dt ? void 0 : Dt.$el_text
                } : {}, Wt && "click" === Bt.type ? {
                  $external_click_url: Wt
                } : {}, it),
                target: tt
              };
              var Qt, wt
            }(kt, {
              e: tt,
              maskAllElementAttributes: St.maskAllElementAttributes,
              maskAllText: St.maskAllText,
              elementAttributeIgnoreList: St.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: St.disableCaptureUrlHashes
            });
            if (Nt) return !1;
            const Lt = this.getElementSelectors(kt, gt);
            if (Lt && Lt.length > 0 && (Bt.$element_selectors = Lt), rt === Ix) {
              const rt = tt.type || "clipboard";
              if ("paste" !== rt) {
                var Dt, dt;
                const tt = null == Gr || null === (Dt = Gr.getSelection()) || void 0 === Dt ? void 0 : Dt.toString(),
                  rt = VL(tt);
                if (!rt) return !1;
                Bt.$selected_content = rt, Bt.$clipboard_text_length = null !== (dt = null == tt ? void 0 : tt.length) && void 0 !== dt ? dt : 0
              }
              Bt.$copy_type = rt
            }
            return null === (Yt = this._client) || void 0 === Yt || Yt.capture(rt, Bt), !0
          }
        }
        isBrowserSupported() {
          return QB(null == tB ? void 0 : tB.querySelectorAll)
        }
      },
      rn = class {
        constructor(tt) {
          this._instance = tt
        }
        refresh(tt) {
          const rt = this._instance.config,
            Bt = wB(rt.autocapture) ? rt.autocapture : void 0;
          tt.enabled = !!rt.autocapture, tt.rageclick = rt.rageclick, tt.maskAllElementAttributes = rt.mask_all_element_attributes, tt.maskAllText = rt.mask_all_text, tt.disableCaptureUrlHashes = rt.disable_capture_url_hashes, tt.getCurrentUrl = rt.get_current_url, tt.remoteRequestsDisabled = this._instance._shouldDisableFlags(), tt.url_allowlist = null == Bt ? void 0 : Bt.url_allowlist, tt.url_ignorelist = null == Bt ? void 0 : Bt.url_ignorelist, tt.dom_event_allowlist = null == Bt ? void 0 : Bt.dom_event_allowlist, tt.element_allowlist = null == Bt ? void 0 : Bt.element_allowlist, tt.css_selector_allowlist = null == Bt ? void 0 : Bt.css_selector_allowlist, tt.css_selector_ignorelist = null == Bt ? void 0 : Bt.css_selector_ignorelist, tt.element_attribute_ignorelist = null == Bt ? void 0 : Bt.element_attribute_ignorelist, tt.capture_copied_text = null == Bt ? void 0 : Bt.capture_copied_text
        }
      };
    const Bn = ug("[ExceptionAutocapture]"),
      kn = () => {},
      Sn = tt => {
        var rt;
        if (QB(tt)) return null !== (rt = tt.__posthog_layer__) && void 0 !== rt ? rt : tt.__rrweb_layer__
      };

    function Nn(tt, rt, Bt) {
      try {
        if (!(rt in tt)) return kn;
        const kt = {
            next: tt[rt]
          },
          St = Bt((function() {
            for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
            return kt.next.apply(this, rt)
          }));
        return QB(St) && (St.prototype = St.prototype || {}, Object.defineProperties(St, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: kt
          }
        })), tt[rt] = St, () => {
          if (tt[rt] === St) return void(tt[rt] = kt.next);
          let Bt = tt[rt],
            Nt = Sn(Bt);
          for (; Nt;) {
            if (Nt.next === St) return void(Nt.next = kt.next);
            Bt = Nt.next, Nt = Sn(Bt)
          }
        }
      } catch (tt) {
        return kn
      }
    }
    const gn = ug("[TracingHeaders]"),
      Ln = ug("[Web Vitals]"),
      Yn = 9e5,
      Dn = ["CLS", "FCP", "INP", "LCP"],
      dn = ["INP", "LCP"],
      xn = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      nn = "disabled",
      Un = "lazy_loading",
      Mn = ug("[SessionRecording]"),
      Wn = [yr, Fr, pr, ar, sr, Cr, Vr, Tr, ur],
      fn = ug("[Heatmaps]");

    function Kn(tt) {
      return wB(tt) && "clientX" in tt && "clientY" in tt && mB(tt.clientX) && mB(tt.clientY)
    }
    const Zn = ug("[Product Tours]"),
      Xn = tt => {
        var rt;
        return !tt.config.disable_product_tours && !!(null === (rt = tt.persistence) || void 0 === rt ? void 0 : rt.get_property(qt))
      },
      Qn = ["$set_once", "$set"],
      wn = ug("[SiteApps]"),
      hn = "Error while initializing PostHog app with config id ",
      On = (tt, rt) => (null == tt ? void 0 : tt.then) ? tt.then(rt) : rt(tt),
      jn = "SDK is not enabled or survey functionality is not yet loaded",
      Pn = "Disabled. Not loading surveys.";
    var cn = class {
      constructor(tt, rt) {
        this._configSource = tt, this._initialClientState = rt, this.name = hx, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = tt => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!tt.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Ux.warn("Remote config unavailable. Not loading surveys.");
          const rt = tt.config.surveys;
          if (bB(rt)) return Ux.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = FB(rt) ? rt : rt.length > 0, Ux.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = tt => {
          this._activeMatchingSurveyCallbacks.slice().forEach((rt => this._notifyActiveMatchingSurveyCallback(rt, tt)))
        }
      }
      setup(tt) {
        if (!this._disposed) return this._initializingClient = tt, On(tt.kv.initialize(), (() => {
          if (this._initializingClient !== tt || this._disposed) return;
          this._initializingClient = void 0, this._client = tt;
          const rt = tt.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? rt.dispose() : (this._remoteConfigSubscription = rt, this.loadIfEnabled())
        }))
      }
      dispose() {
        var tt, rt, Bt, kt, St;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, null === (rt = this._surveyEventReceiver) || void 0 === rt || rt.dispose(), this._surveyEventReceiver = null, null === (Bt = this._surveyManager) || void 0 === Bt || null === (kt = Bt.dispose) || void 0 === kt || kt.call(Bt), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((tt => {
          tt.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (St = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === St || St.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((tt => clearTimeout(tt))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var tt, rt;
        null === (tt = this._surveyManager) || void 0 === tt || null === (rt = tt.clearInMemoryInProgressSurveyState) || void 0 === rt || rt.call(tt);
        try {
          var Bt;
          null === (Bt = this._surveyEventReceiver) || void 0 === Bt || Bt.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const tt = [];
          for (let rt = 0; rt < localStorage.length; rt++) {
            const Bt = localStorage.key(rt);
            ((null == Bt ? void 0 : Bt.startsWith("seenSurvey_")) || (null == Bt ? void 0 : Bt.startsWith("inProgressSurvey_"))) && tt.push(Bt)
          }
          tt.forEach((tt => localStorage.removeItem(tt)))
        } catch (tt) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const tt = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Ux.info("Already initializing surveys, skipping...");
        if (tt.disableSurveys) return void Ux.info(Pn);
        if (tt.cookielessMode && this._configSource.isOptedOut()) return void Ux.info("Not loading surveys in cookieless mode without consent.");
        const rt = this._configSource.getExtensions();
        if (!rt) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (OB(this._isSurveysEnabled) && !tt.advancedEnableSurveys) return;
        const Bt = this._isSurveysEnabled || tt.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const tt = rt.generateSurveys;
          if (tt) return this._completeSurveyInitialization(tt, Bt), void(this._isInitializingSurveys = !1);
          const kt = rt.loadExternalDependency;
          if (!kt) return this._handleSurveyLoadError(Ar), void(this._isInitializingSurveys = !1);
          kt((tt => {
            try {
              if (this._disposed) return;
              const rt = this._configSource.getExtensions();
              tt || !(null == rt ? void 0 : rt.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", tt) : this._completeSurveyInitialization(rt.generateSurveys, Bt)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (tt) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", tt), tt
        }
      }
      _completeSurveyInitialization(tt, rt) {
        var Bt, kt;
        if (this._disposed) return;
        this._surveyManager = tt(rt), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const St = null === (Bt = null !== (kt = this._client) && void 0 !== kt ? kt : this._initialClientState) || void 0 === Bt ? void 0 : Bt.kv.get(Lr);
        St && this._registerEventOrActionBasedSurveys(St), Ux.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(tt, rt) {
        this._surveyInitializationFailed = !0, Ux.error(tt, rt), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: tt
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: tt
        })
      }
      onSurveysLoaded(tt) {
        return this._surveyCallbacks.push(tt), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((rt => rt !== tt))
        }
      }
      getSurveys(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Bt;
        const kt = null !== (Bt = this._client) && void 0 !== Bt ? Bt : this._initialClientState;
        if (!kt || this._disposed) return;
        if (this._config.disableSurveys) return Ux.info(Pn), tt([]);
        const St = kt.kv.get(Lr);
        if (St && !rt) return tt(St, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((rt => {
          let {
            surveys: Bt,
            context: kt
          } = rt;
          this._disposed || tt(Bt, kt)
        })).catch((tt => Ux.error("Error in survey callback", tt)));
        const Nt = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: kt.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((tt => {
          try {
            return this._handleSurveyResponse(kt, tt)
          } catch (tt) {
            return Ux.error("Error processing surveys response", tt), this._handleSurveyResponse(kt, {
              statusCode: 0,
              error: tt
            })
          }
        }), (tt => this._handleSurveyResponse(kt, {
          statusCode: 0,
          error: tt
        })));
        this._getSurveysInFlightPromise = Nt;
        const gt = () => {
          this._getSurveysInFlightPromise === Nt && (this._getSurveysInFlightPromise = null)
        };
        Nt.then((rt => {
          gt(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(rt.context), tt(rt.surveys, rt.context))
        }), gt).catch((tt => Ux.error("Error in survey callback", tt)))
      }
      _sendSurveysRequest(tt, rt) {
        const Bt = this._client;
        return Bt ? Bt.sendRequest(tt, rt) : new Promise((tt => tt({
          statusCode: 0,
          error: new Error(jn)
        })))
      }
      _handleSurveyResponse(tt, rt) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: jn
          }
        };
        const Bt = rt.statusCode;
        if (200 !== Bt || !rt.json) {
          const tt = `Surveys API could not be loaded, status: ${Bt}`;
          return 0 !== Bt ? Ux.error(tt) : rt.error || Ux.warn(tt), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: tt
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const kt = rt.json.surveys || [];
        return tt.kv.set({
          [Lr]: kt,
          [Yr]: Date.now()
        }), this._registerEventOrActionBasedSurveys(kt), {
          surveys: kt,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(tt) {
        var rt;
        const Bt = tt.filter((tt => function(tt) {
          return !(!tt.start_date || tt.end_date)
        }(tt) && (Bx(tt) || function(tt) {
          var rt;
          return !!(null === (rt = tt.conditions) || void 0 === rt || null === (rt = rt.actions) || void 0 === rt || null === (rt = rt.values) || void 0 === rt ? void 0 : rt.length)
        }(tt))));
        null === (rt = this._surveyEventReceiver) || void 0 === rt || rt.replace(Bt)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var tt, rt;
        const Bt = null === (tt = null !== (rt = this._client) && void 0 !== rt ? rt : this._initialClientState) || void 0 === tt ? void 0 : tt.kv.get(Yr);
        return mB(Bt) && Date.now() - Bt > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return mB(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(tt, rt) {
        var Bt;
        const kt = {
          id: tt,
          current_iteration: null !== (Bt = null == rt ? void 0 : rt.iteration) && void 0 !== Bt ? Bt : null
        };
        Mx(kt);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (tt) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(tt) {
        for (const rt of this._surveyCallbacks) try {
          if (!tt.isLoaded) return rt([], tt);
          this.getSurveys(rt)
        } catch (tt) {
          Ux.error("Error in survey callback", tt)
        }
      }
      getActiveMatchingSurveys(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!bB(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(tt, rt);
        Ux.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(tt) {
        var rt, Bt;
        if (this._disposed) return () => {};
        const kt = {
          callback: tt,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(kt), this._startActiveMatchingSurveyConditions();
        const St = null === (rt = null !== (Bt = this._client) && void 0 !== Bt ? Bt : this._initialClientState) || void 0 === rt ? void 0 : rt.kv.get(Lr);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !St && !bB(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(kt, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(kt), () => {
          var tt;
          kt.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((tt => tt !== kt)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (tt = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === tt || tt.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var tt, rt, Bt;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (tt = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== tt || (this._activeMatchingSurveyConditionsUnsubscribe = null === (rt = (Bt = this._configSource).onMatchingConditionsChanged) || void 0 === rt ? void 0 : rt.call(Bt, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(tt, rt) {
        if (this._disposed || !tt.active) return;
        const Bt = ++tt.revision,
          kt = kt => {
            if (!this._disposed && tt.active && Bt === tt.revision) try {
              const Bt = null != rt ? rt : {
                  isLoaded: !0
                },
                St = JSON.stringify([kt, Bt]);
              if (St === tt.lastResult) return;
              tt.lastResult = St, tt.callback(kt, Bt)
            } catch (tt) {
              Ux.error("Error in active matching surveys callback", tt)
            }
          };
        try {
          rt && !rt.isLoaded ? kt([]) : this.getActiveMatchingSurveys(kt)
        } catch (tt) {
          Ux.error("Error in active matching surveys callback", tt)
        }
      }
      _getSurveyById(tt) {
        let rt = null;
        return this.getSurveys((Bt => {
          var kt;
          rt = null !== (kt = Bt.find((rt => rt.id === tt))) && void 0 !== kt ? kt : null
        })), rt
      }
      _checkSurveyEligibility(tt) {
        if (bB(this._surveyManager)) return {
          eligible: !1,
          reason: jn
        };
        const rt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        return rt ? this._surveyManager.checkSurveyEligibility(rt) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(tt) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (bB(this._surveyManager)) return {
          eligible: !1,
          reason: jn
        };
        const rt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        return rt ? this._surveyManager.checkSurveyRenderability(rt) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(tt) {
        if (bB(this._surveyManager)) return Ux.warn("init was not called"), {
          visible: !1,
          disabledReason: jn
        };
        const rt = this._checkSurveyRenderability(tt);
        return {
          visible: rt.eligible,
          disabledReason: rt.reason
        }
      }
      canRenderSurveyAsync(tt, rt) {
        return bB(this._surveyManager) ? (Ux.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: jn
        })) : new Promise((Bt => {
          this.getSurveys((rt => {
            var kt;
            const St = null !== (kt = rt.find((rt => rt.id === tt))) && void 0 !== kt ? kt : null;
            if (St) {
              const tt = this._checkSurveyRenderability(St);
              Bt({
                visible: tt.eligible,
                disabledReason: tt.reason
              })
            } else Bt({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), rt)
        }))
      }
      renderSurvey(tt, rt, Bt) {
        var kt;
        if (!this._configSource.isCapturing()) return;
        if (bB(this._surveyManager)) return void Ux.warn("init was not called");
        const St = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        if (!(null == St ? void 0 : St.id)) return void Ux.warn("Survey not found");
        if (!ix.includes(St.type)) return void Ux.warn(`Surveys of type ${St.type} cannot be rendered in the app`);
        const Nt = null == tB ? void 0 : tB.querySelector(rt);
        if (Nt) {
          if (null === (kt = St.appearance) || void 0 === kt ? void 0 : kt.surveyPopupDelaySeconds) {
            Ux.info(`Rendering survey ${St.id} with delay of ${St.appearance.surveyPopupDelaySeconds} seconds`);
            const tt = setTimeout((() => {
              var rt, kt;
              this._renderTimeouts.delete(tt), !this._disposed && this._configSource.isCapturing() && (Ux.info(`Rendering survey ${St.id} with delay of ${null===(rt=St.appearance)||void 0===rt?void 0:rt.surveyPopupDelaySeconds} seconds`), null === (kt = this._surveyManager) || void 0 === kt || kt.renderSurvey(St, Nt, Bt), Ux.info(`Survey ${St.id} rendered`))
            }), 1e3 * St.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(tt)
          }
          this._surveyManager.renderSurvey(St, Nt, Bt)
        } else Ux.warn("Survey element not found")
      }
      displaySurvey(tt, rt) {
        var Bt;
        if (!this._configSource.isCapturing()) return;
        if (bB(this._surveyManager)) return void Ux.warn("init was not called");
        const kt = this._getSurveyById(tt);
        if (!kt) return void Ux.warn("Survey not found");
        let St = kt;
        if ((null === (Bt = kt.appearance) || void 0 === Bt ? void 0 : Bt.surveyPopupDelaySeconds) && rt.ignoreDelay && (St = XS(XS({}, kt), {}, {
            appearance: XS(XS({}, kt.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), rt.displayType !== mD && rt.initialResponses && Ux.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === rt.ignoreConditions) {
          const tt = this._checkSurveyEligibility(kt);
          if (!tt.eligible) return void Ux.warn("Survey is not eligible to be displayed: ", tt.reason)
        }
        rt.displayType !== yD ? this._surveyManager.handlePopoverSurvey(St, rt) : this.renderSurvey(St, rt.selector, rt.properties)
      }
      cancelPendingSurvey(tt) {
        bB(this._surveyManager) ? Ux.warn("init was not called") : this._surveyManager.cancelSurvey(tt)
      }
      handlePageUnload() {
        var tt, rt;
        null === (tt = this._surveyManager) || void 0 === tt || null === (rt = tt.handlePageUnload) || void 0 === rt || rt.call(tt)
      }
    };

    function bn(tt, rt, Bt) {
      if (bB(tt)) return !1;
      switch (Bt) {
        case "exact":
          return tt === rt;
        case "contains": {
          const Bt = rt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Bt, "i").test(tt)
        }
        case "regex":
          try {
            return new RegExp(rt).test(tt)
          } catch (tt) {
            return !1
          }
        default:
          return !1
      }
    }
    var mn = class {
        constructor(tt) {
          this._instance = tt, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new vd, this._checkStep = (tt, rt) => this._checkStepEvent(tt, rt) && this._checkStepUrl(tt, rt) && this._checkStepElement(tt, rt) && this._checkStepProperties(tt, rt), this._checkStepEvent = (tt, rt) => !(null == rt ? void 0 : rt.event) || (null == tt ? void 0 : tt.event) === (null == rt ? void 0 : rt.event)
        }
        init() {
          var tt, rt;
          OB(null === (tt = this._instance) || void 0 === tt ? void 0 : tt._addCaptureHook) || (this._captureHookUnsubscribe = null === (rt = this._instance) || void 0 === rt ? void 0 : rt._addCaptureHook(((tt, rt) => {
            this.on(tt, rt)
          })))
        }
        dispose() {
          var tt, rt;
          null === (tt = this._captureHookUnsubscribe) || void 0 === tt || tt.call(this), this._captureHookUnsubscribe = void 0, null === (rt = this._instance) || void 0 === rt || null === (rt = rt.autocapture) || void 0 === rt || rt.setElementSelectors(new Set, this), this._debugEventEmitter = new vd
        }
        register(tt) {
          var rt, Bt;
          if (!OB(null === (rt = this._instance) || void 0 === rt ? void 0 : rt._addCaptureHook) && (tt.forEach((tt => {
              var rt;
              this._actionRegistry.add(tt), null === (rt = tt.steps) || void 0 === rt || rt.forEach((tt => {
                this._actionEvents.add((null == tt ? void 0 : tt.event) || "")
              }))
            })), null === (Bt = this._instance) || void 0 === Bt ? void 0 : Bt.autocapture)) {
            const tt = new Set;
            this._actionRegistry.forEach((rt => {
              var Bt;
              null === (Bt = rt.steps) || void 0 === Bt || Bt.forEach((rt => {
                (null == rt ? void 0 : rt.selector) && tt.add(rt.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(tt, this)
          }
        }
        replace(tt) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(tt)
        }
        on(tt, rt) {
          null != rt && 0 != tt.length && (this._actionEvents.has(tt) || this._actionEvents.has(rt.event)) && this._actionRegistry.forEach((tt => {
            this._checkAction(rt, tt) && this._debugEventEmitter.emit("actionCaptured", tt.name)
          }))
        }
        _addActionHook(tt) {
          this.onAction("actionCaptured", (rt => tt(rt)))
        }
        _checkAction(tt, rt) {
          if (null == (null == rt ? void 0 : rt.steps)) return !1;
          for (const Bt of rt.steps)
            if (this._checkStep(tt, Bt)) return !0;
          return !1
        }
        onAction(tt, rt) {
          return this._debugEventEmitter.on(tt, rt)
        }
        _checkStepUrl(tt, rt) {
          if (null == rt ? void 0 : rt.url) {
            var Bt;
            const kt = null == tt || null === (Bt = tt.properties) || void 0 === Bt ? void 0 : Bt.$current_url;
            if (!kt || "string" != typeof kt) return !1;
            if (!bn(kt, rt.url, rt.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(tt, rt) {
          return !!this._checkStepHref(tt, rt) && !!this._checkStepText(tt, rt) && !!this._checkStepSelector(tt, rt)
        }
        _checkStepHref(tt, rt) {
          var Bt;
          if (!(null == rt ? void 0 : rt.href)) return !0;
          const kt = this._getElementsList(tt);
          if (kt.length > 0) return kt.some((tt => bn(tt.href, rt.href, rt.href_matching || "exact")));
          const St = (null == tt || null === (Bt = tt.properties) || void 0 === Bt ? void 0 : Bt.$elements_chain) || "";
          return !!St && bn(function(tt) {
            const rt = tt.match(/(?::|")href="(.*?)"/);
            return rt ? rt[1] : ""
          }(St), rt.href, rt.href_matching || "exact")
        }
        _checkStepText(tt, rt) {
          var Bt;
          if (!(null == rt ? void 0 : rt.text)) return !0;
          const kt = this._getElementsList(tt);
          if (kt.length > 0) return kt.some((tt => bn(tt.text, rt.text, rt.text_matching || "exact") || bn(tt.$el_text, rt.text, rt.text_matching || "exact")));
          const St = (null == tt || null === (Bt = tt.properties) || void 0 === Bt ? void 0 : Bt.$elements_chain) || "";
          return !!St && (Nt = function(tt) {
            const rt = [],
              Bt = /(?::|")text="(.*?)"/g;
            let kt;
            for (; !bB(kt = Bt.exec(tt));) rt.includes(kt[1]) || rt.push(kt[1]);
            return rt
          }(St), gt = rt.text, Lt = rt.text_matching || "exact", Nt.some((tt => bn(tt, gt, Lt))));
          var Nt, gt, Lt
        }
        _checkStepSelector(tt, rt) {
          var Bt, kt;
          if (!(null == rt ? void 0 : rt.selector)) return !0;
          const St = null == tt || null === (Bt = tt.properties) || void 0 === Bt ? void 0 : Bt.$element_selectors;
          if (null == St ? void 0 : St.includes(rt.selector)) return !0;
          const Nt = (null == tt || null === (kt = tt.properties) || void 0 === kt ? void 0 : kt.$elements_chain) || "";
          if (rt.selector_regex && Nt) try {
            return new RegExp(rt.selector_regex).test(Nt)
          } catch (tt) {
            return !1
          }
          return !1
        }
        _getElementsList(tt) {
          var rt;
          return null == (null == tt || null === (rt = tt.properties) || void 0 === rt ? void 0 : rt.$elements) ? [] : null == tt ? void 0 : tt.properties.$elements
        }
        _checkStepProperties(tt, rt) {
          return !(null == rt ? void 0 : rt.properties) || 0 === rt.properties.length || gx(rt.properties.reduce(((tt, rt) => {
            const Bt = XB(rt.value) ? rt.value.map(String) : null != rt.value ? [String(rt.value)] : [];
            return tt[rt.key] = {
              values: Bt,
              operator: rt.operator || "exact"
            }, tt
          }), {}), null == tt ? void 0 : tt.properties)
        }
      },
      yn = class {
        constructor(tt, rt) {
          var Bt, kt;
          this._pendingActivatedItems = [], this._instance = tt, this._onActivationChanged = rt, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Bt = this._instance) || void 0 === Bt || null === (kt = Bt.onSessionId) || void 0 === kt ? void 0 : kt.call(Bt, (tt => this._onSessionIdChanged(tt)))
        }
        _shouldPersistArmedActivation(tt) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(tt) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(tt, rt) {
          return !!tt && gx(tt.propertyFilters, null == rt ? void 0 : rt.properties)
        }
        _buildEventToItemMap(tt, rt) {
          const Bt = new Map;
          return tt.forEach((tt => {
            var kt;
            null === (kt = tt.conditions) || void 0 === kt || null === (kt = kt[rt]) || void 0 === kt || null === (kt = kt.values) || void 0 === kt || kt.forEach((rt => {
              if (null == rt ? void 0 : rt.name) {
                const kt = Bt.get(rt.name) || [];
                kt.push(tt.id), Bt.set(rt.name, kt)
              }
            }))
          })), Bt
        }
        _getMatchingItems(tt, rt, Bt) {
          const kt = (Bt === KD ? this._eventToItems : this._cancelEventToItems).get(tt);
          let St = [];
          return this._getItems((tt => {
            St = tt.filter((tt => null == kt ? void 0 : kt.includes(tt.id)))
          })), St.filter((kt => {
            var St;
            const Nt = null === (St = kt.conditions) || void 0 === St || null === (St = St[Bt]) || void 0 === St || null === (St = St.values) || void 0 === St ? void 0 : St.find((rt => rt.name === tt));
            return this._doesEventMatchFilter(Nt, rt)
          }))
        }
        register(tt) {
          this._register(tt, !1)
        }
        replace(tt) {
          this._register(tt, !0)
        }
        _register(tt, rt) {
          var Bt;
          OB(null === (Bt = this._instance) || void 0 === Bt ? void 0 : Bt._addCaptureHook) || (this._setupEventBasedItems(tt, rt), this._setupActionBasedItems(tt, rt))
        }
        _setupActionBasedItems(tt, rt) {
          const Bt = tt.filter((tt => {
            var rt;
            return null === (rt = tt.conditions) || void 0 === rt || null === (rt = rt.actions) || void 0 === rt || null === (rt = rt.values) || void 0 === rt ? void 0 : rt.length
          }));
          var kt;
          if (rt && this._actionToItems.clear(), 0 === Bt.length) return void(rt && (null === (kt = this._actionMatcher) || void 0 === kt || kt.replace([])));
          this._actionMatcher || (this._actionMatcher = new mn(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((tt => this.onAction(tt))));
          const St = [];
          Bt.forEach((tt => {
            var rt;
            null === (rt = tt.conditions) || void 0 === rt || null === (rt = rt.actions) || void 0 === rt || rt.values.forEach((rt => {
              if (St.push(rt), rt.name) {
                var Bt;
                const kt = null !== (Bt = this._actionToItems.get(rt.name)) && void 0 !== Bt ? Bt : [];
                kt.includes(tt.id) || kt.push(tt.id), this._actionToItems.set(rt.name, kt)
              }
            }))
          })), rt ? this._actionMatcher.replace(St) : this._actionMatcher.register(St)
        }
        _mergeItemMaps(tt, rt) {
          rt.forEach(((rt, Bt) => {
            var kt;
            const St = null !== (kt = tt.get(Bt)) && void 0 !== kt ? kt : [];
            rt.forEach((tt => {
              St.includes(tt) || St.push(tt)
            })), tt.set(Bt, St)
          }))
        }
        _setupEventBasedItems(tt, rt) {
          var Bt, kt;
          const St = tt.filter((tt => {
              var rt, Bt;
              return (null === (rt = tt.conditions) || void 0 === rt ? void 0 : rt.events) && (null === (Bt = tt.conditions) || void 0 === Bt || null === (Bt = Bt.events) || void 0 === Bt || null === (Bt = Bt.values) || void 0 === Bt ? void 0 : Bt.length) > 0
            })),
            Nt = tt.filter((tt => {
              var rt, Bt;
              return (null === (rt = tt.conditions) || void 0 === rt ? void 0 : rt.cancelEvents) && (null === (Bt = tt.conditions) || void 0 === Bt || null === (Bt = Bt.cancelEvents) || void 0 === Bt || null === (Bt = Bt.values) || void 0 === Bt ? void 0 : Bt.length) > 0
            })),
            gt = this._buildEventToItemMap(tt, KD),
            Lt = this._buildEventToItemMap(tt, ZD);
          rt ? (this._eventToItems = gt, this._cancelEventToItems = Lt) : (this._mergeItemMaps(this._eventToItems, gt), this._mergeItemMaps(this._cancelEventToItems, Lt)), (0 !== St.length || 0 !== Nt.length || tt.some((tt => {
            var rt;
            return null === (rt = tt.conditions) || void 0 === rt || null === (rt = rt.actions) || void 0 === rt || null === (rt = rt.values) || void 0 === rt ? void 0 : rt.length
          }))) && (null !== (Bt = this._captureHookUnsubscribe) && void 0 !== Bt || (this._captureHookUnsubscribe = null === (kt = this._instance) || void 0 === kt ? void 0 : kt._addCaptureHook(((tt, rt) => {
            this.onEvent(tt, rt)
          }))))
        }
        onEvent(tt, rt) {
          var Bt, kt;
          const St = this._getLogger(),
            Nt = (null == rt || null === (Bt = rt.properties) || void 0 === Bt ? void 0 : Bt.$survey_id) || (null == rt || null === (kt = rt.properties) || void 0 === kt ? void 0 : kt.$product_tour_id);
          if (Nt && this.getActivatedIds().includes(Nt)) {
            const Bt = this._activationOutcome(tt, Nt, rt);
            if ("consume" === Bt) return St.info("event consumed activated item, removing it", {
              event: tt,
              itemId: Nt
            }), void this._deactivateItems([Nt]);
            if ("persist" === Bt) return St.info("shown item promoted to persisted activation", {
              event: tt,
              itemId: Nt
            }), this._persistActivation(Nt), void this._clearActivationTimestamps([Nt])
          }
          if (this._cancelEventToItems.has(tt)) {
            const Bt = this._getMatchingItems(tt, rt, ZD);
            Bt.length > 0 && (St.info("cancel event matched, cancelling items", {
              event: tt,
              itemsToCancel: Bt.map((tt => tt.id))
            }), this._deactivateItems(Bt.map((tt => tt.id))), Bt.forEach((tt => this._cancelPendingItem(tt.id))))
          }
          if (!this._eventToItems.has(tt)) return;
          St.info("event name matched", {
            event: tt,
            eventPayload: rt,
            items: this._eventToItems.get(tt)
          });
          const gt = this._getMatchingItems(tt, rt, KD);
          this._activateItems(gt.map((tt => tt.id)))
        }
        onAction(tt) {
          this._actionToItems.has(tt) && this._activateItems(this._actionToItems.get(tt) || [])
        }
        _activateItems(tt) {
          var rt, Bt;
          if (0 === tt.length) return;
          const kt = !!(null === (rt = this._instance) || void 0 === rt || null === (Bt = rt.get_session_id) || void 0 === Bt ? void 0 : Bt.call(rt)),
            St = [];
          for (const Nt of tt) kt && this._shouldPersistArmedActivation(Nt) ? this._persistActivation(Nt) && this._recordActivationTimestamp(Nt) : St.push(Nt);
          St.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...St])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(tt) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((rt => rt !== tt));
          const rt = this._getPersistedActivatedIds();
          return !rt.includes(tt) && (this._setActivatedItems([...rt, tt]), this._stampActivationSession(), !0)
        }
        _deactivateItems(tt) {
          const rt = new Set(tt);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((tt => !rt.has(tt)));
          const Bt = this._getRawPersistedActivatedIds(),
            kt = Bt.filter((tt => !rt.has(tt)));
          kt.length !== Bt.length && (this._setActivatedItems(kt), 0 === kt.length && this._clearActivationSession()), this._clearActivationTimestamps(tt), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var tt;
            null === (tt = this._onActivationChanged) || void 0 === tt || tt.call(this)
          } catch (tt) {
            this._getLogger().error("Error while handling activated items change", tt)
          }
        }
        _getRawActivationTimestamps() {
          var tt;
          const rt = this._getActivationTimestampsKey();
          if (!rt) return {};
          const Bt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[rt];
          return Bt && "object" == typeof Bt ? Bt : {}
        }
        _recordActivationTimestamp(tt) {
          if (!this._getActivationTimestampsKey()) return;
          const rt = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(XS(XS({}, rt), {}, {
            [tt]: Date.now()
          }))
        }
        _clearActivationTimestamps(tt) {
          if (!this._getActivationTimestampsKey()) return;
          const rt = this._getRawActivationTimestamps(),
            Bt = {};
          let kt = !1;
          for (const [St, Nt] of Object.entries(rt)) tt.includes(St) ? kt = !0 : Bt[St] = Nt;
          kt && (hB(Bt) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Bt))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(tt) {
          if (!this._getPersistedActivatedIds().includes(tt)) return;
          const rt = this._getRawActivationTimestamps()[tt];
          return mB(rt) ? rt : void 0
        }
        _getRawPersistedActivatedIds() {
          var tt;
          const rt = this._getActivatedKey();
          return (null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[rt]) || []
        }
        _getPersistedActivatedIds() {
          var tt, rt, Bt;
          const kt = this._getRawPersistedActivatedIds();
          if (0 === kt.length) return [];
          const St = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[this._getActivatedSessionKey()],
            Nt = null === (rt = this._instance) || void 0 === rt || null === (Bt = rt.get_session_id) || void 0 === Bt ? void 0 : Bt.call(rt);
          return Nt && St === Nt ? kt : []
        }
        _stampActivationSession() {
          var tt, rt;
          const Bt = null === (tt = this._instance) || void 0 === tt || null === (rt = tt.get_session_id) || void 0 === rt ? void 0 : rt.call(tt);
          Bt && this._setActivatedSession(Bt)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(tt) {
          var rt;
          const Bt = null === (rt = this._instance) || void 0 === rt || null === (rt = rt.persistence) || void 0 === rt ? void 0 : rt.props[this._getActivatedSessionKey()];
          if (Bt && Bt !== tt) {
            const tt = this._getRawPersistedActivatedIds(),
              rt = this._getRawActivationTimestamps();
            tt.length > 0 && (this._setActivatedItems([]), tt.filter((tt => mB(rt[tt]))).forEach((tt => this._cancelPendingItem(tt)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), tt.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((tt => !this._isItemPermanentlyIneligible(tt)))
        }
        dispose() {
          var tt, rt, Bt;
          null === (tt = this._sessionIdUnsubscribe) || void 0 === tt || tt.call(this), this._sessionIdUnsubscribe = void 0, null === (rt = this._captureHookUnsubscribe) || void 0 === rt || rt.call(this), this._captureHookUnsubscribe = void 0, null === (Bt = this._actionMatcher) || void 0 === Bt || Bt.dispose(), this._actionMatcher = void 0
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
      Fn = class extends yn {
        constructor(tt, rt) {
          super(tt, rt)
        }
        _getActivatedKey() {
          return Dr
        }
        _getActivatedSessionKey() {
          return dr
        }
        _getActivationTimestampsKey() {
          return xr
        }
        _writeActivationTimestamps(tt) {
          var rt;
          null === (rt = this._instance) || void 0 === rt || null === (rt = rt.persistence) || void 0 === rt || rt.register({
            $surveys_activated_timestamps: tt
          })
        }
        _clearActivationTimestampsStore() {
          var tt;
          null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt || tt.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(tt) {
          var rt;
          let Bt;
          this._getItems((rt => {
            Bt = rt.find((rt => rt.id === tt))
          }));
          const kt = null == Bt || null === (rt = Bt.appearance) || void 0 === rt ? void 0 : rt.surveyPopupDelaySeconds;
          return mB(kt) && kt > 0
        }
        _getShownEventName() {
          return hD
        }
        _getItems(tt) {
          var rt;
          null === (rt = this._instance) || void 0 === rt || rt.getSurveys(tt)
        }
        _cancelPendingItem(tt) {
          var rt;
          null === (rt = this._instance) || void 0 === rt || rt.cancelPendingSurvey(tt)
        }
        _getLogger() {
          return Ux
        }
        _setActivatedItems(tt) {
          var rt;
          null === (rt = this._instance) || void 0 === rt || null === (rt = rt.persistence) || void 0 === rt || rt.register({
            $surveys_activated: tt
          })
        }
        _setActivatedSession(tt) {
          var rt;
          null === (rt = this._instance) || void 0 === rt || null === (rt = rt.persistence) || void 0 === rt || rt.register({
            $surveys_activated_session: tt
          })
        }
        _clearActivatedSession() {
          var tt;
          null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt || tt.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(tt, rt, Bt) {
          var kt;
          if (tt === jD && !1 === (null == Bt || null === (kt = Bt.properties) || void 0 === kt ? void 0 : kt.$survey_completed)) return "ignore";
          let St;
          return this._getItems((tt => {
            St = tt.find((tt => tt.id === rt))
          })), !St || function(tt) {
            var rt;
            return Bx(tt) && !!(null === (rt = tt.conditions) || void 0 === rt || null === (rt = rt.events) || void 0 === rt ? void 0 : rt.repeatedActivation) || "always" === tt.schedule
          }(St) ? tt === hD ? "consume" : "ignore" : tt === hD ? "persist" : tt === OD || tt === jD ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      pn = class {
        constructor(tt) {
          this._instance = tt
        }
        initialize() {}
        get(tt) {
          if ("string" == typeof tt) return this._instance.get_property(tt);
          const rt = {};
          for (const Bt of tt) {
            const tt = this._instance.get_property(Bt);
            OB(tt) || (rt[Bt] = tt)
          }
          return rt
        }
        set(tt, rt) {
          this._instance.register("string" == typeof tt ? {
            [tt]: rt
          } : tt)
        }
        remove(tt) {
          "string" != typeof tt ? tt.forEach((tt => this._instance.unregister(tt))) : this._instance.unregister(tt)
        }
      },
      an = class {
        constructor(tt) {
          this._instance = tt
        }
        get() {
          const tt = this._instance.config;
          return {
            disableSurveys: tt.disable_surveys,
            cookielessMode: !!tt.cookieless_mode,
            advancedEnableSurveys: tt.advanced_enable_surveys,
            requestTimeoutMs: tt.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const tt = null == YB ? void 0 : YB.__PosthogExtensions__;
          if (!tt) return;
          const {
            generateSurveys: rt,
            loadExternalDependency: Bt
          } = tt;
          return {
            generateSurveys: rt ? tt => rt(this._instance, tt) : void 0,
            loadExternalDependency: Bt ? tt => Bt(this._instance, "surveys", tt) : void 0
          }
        }
        createEventReceiver(tt) {
          return new Fn(this._instance, tt)
        }
        onMatchingConditionsChanged(tt) {
          const rt = this._instance._addCaptureHook((rt => {
              "$pageview" !== rt && rt !== hD && rt !== OD && rt !== jD || tt()
            })),
            Bt = () => tt();
          Ig(Gr, "PHSurveyShown", Bt);
          let kt = !1;
          const St = this._instance.onFeatureFlags((() => {
            kt && tt()
          }));
          return kt = !0, () => {
            kt = !1, rt(), St(), null == Gr || Gr.removeEventListener("PHSurveyShown", Bt)
          }
        }
      };
    const sn = (null == Gr ? void 0 : Gr.location) ? qY(Gr.location.hash, "__posthog") || qY(location.hash, "state") : null,
      Cn = "_postHogToolbarParams",
      Vn = ug("[Toolbar]"),
      Tn = ug("[FeatureFlags]"),
      un = ug("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Jn = "\" failed. Feature flags didn't load in time.",
      An = [502, 504],
      qn = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      zn = "connection_error",
      en = tt => {
        const rt = {};
        for (let Bt = 0; tt.length > Bt; Bt++) rt[tt[Bt]] = !0;
        return rt
      },
      Hn = tt => {
        const rt = {};
        for (const [Bt, kt] of zg(tt || {})) kt && (rt[Bt] = kt);
        return rt
      };
    var vn = class {
      constructor(tt) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Tn, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const tt = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, tt && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var tt, rt;
          const Bt = this._refreshIntervalMs,
            kt = null !== (tt = this._dueRefreshIntervalMs) && void 0 !== tt ? tt : Bt;
          OB(Bt) || OB(kt) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (rt = this._lastRefreshAt) && void 0 !== rt ? rt : 0) < kt || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Bt : Math.min(2 * kt, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var tt;
          "visible" === (null === (tt = this._document) || void 0 === tt ? void 0 : tt.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = tt
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(tt) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (tt) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = tt, this._logger = tt.logger.createLogger("[FeatureFlags]"), On(tt.kv.initialize(), (() => {
          this._initializingClient === tt && (this._initializingClient = void 0, this._client = tt, this._finishSetup(tt))
        }))
      }
      _finishSetup(tt) {
        var rt;
        if (this._client === tt) return this._window && Ig(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = tt.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (rt = this._crossTabPersistence) || void 0 === rt ? void 0 : rt.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var tt;
        const rt = this._config.refreshIntervalMs,
          Bt = !this._config.remoteRequestsDisabled && this._document && !OB(rt) && rt > 0 ? rt : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Bt), Bt !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), OB(Bt) || (this._refreshIntervalMs = Bt, this._dueRefreshIntervalMs = Bt, this._scheduleNextRefresh(), (null === (tt = this._document) || void 0 === tt ? void 0 : tt.addEventListener) && (Ig(this._document, Qt, this._onVisibilityChange), Jg(qn, (tt => {
          Ig(this._document, tt, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        OB(this._refreshIntervalMs) || (OB(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var tt, rt;
        OB(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (tt = this._document) || void 0 === tt || null === (rt = tt.removeEventListener) || void 0 === rt || rt.call(tt, "visibilitychange", this._onVisibilityChange), Jg(qn, (tt => {
          var rt, Bt;
          null === (rt = this._document) || void 0 === rt || null === (Bt = rt.removeEventListener) || void 0 === Bt || Bt.call(rt, tt, this._onUserInteraction, {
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
        var tt, rt, Bt;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "PB"), this._settleReloads(this._activeReloads, "PB"), this._client && (this._clearDebouncer(), null === (tt = this._dynamicProperties) || void 0 === tt || tt.dispose(), this._dynamicProperties = void 0, null === (rt = this._crossTabPersistenceUnsubscribe) || void 0 === rt || rt.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Bt = this._window) || void 0 === Bt || Bt.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(tt) {
        var rt;
        return this._bootstrapState && tt in this._bootstrapState ? this._bootstrapState[tt] : null === (rt = this._client) || void 0 === rt ? void 0 : rt.kv.get(tt)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var tt;
        return !OB(null === (tt = this._client) || void 0 === tt ? void 0 : tt.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(tt) {
        this._persist((() => {
          var rt;
          return null === (rt = this._client) || void 0 === rt ? void 0 : rt.kv.set(tt)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(tt, rt, Bt) {
        if (!this._crossTabPersistence || !tt.$enabled_feature_flags) return;
        const kt = this._prop("$enabled_feature_flags") || {},
          St = tt.$enabled_feature_flags || {},
          Nt = rt.flags || rt.featureFlags,
          gt = rt.flags ? Object.entries(rt.flags).filter((tt => {
            let [, rt] = tt;
            return !(null == rt ? void 0 : rt.failed)
          })).map((tt => {
            let [rt] = tt;
            return rt
          })) : [],
          Dt = !!rt.errorsWhileComputingFlags && !!rt.flags,
          Mt = Dt ? gt : Bt && !XB(Nt) ? Object.keys(Nt || {}) : Array.from(new Set([...Object.keys(kt), ...Object.keys(St)])),
          it = this._prop("$feature_flag_payloads") || {},
          Wt = tt.$feature_flag_payloads || {},
          ft = Dt || Bt ? Mt : Array.from(new Set([...Object.keys(it), ...Object.keys(Wt)])),
          Zt = !Dt && !Bt,
          Xt = !!Zt || Mt,
          Qt = !!Zt || ft,
          wt = {
            [Lt]: Xt,
            [Ut]: Xt,
            [Kt]: Qt
          };
        tt.$feature_flag_details && (wt[Yt] = Xt);
        for (const Lt of [xt, dt, nt]) OB(tt[Lt]) || (wt[Lt] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(wt)
      }
      _remove(tt) {
        this._persist((() => {
          var rt;
          return null === (rt = this._client) || void 0 === rt ? void 0 : rt.kv.remove(tt)
        }))
      }
      _persist(tt) {
        try {
          tt()
        } catch (tt) {
          this._logger.error("Failed to update feature flag persistence", tt)
        }
      }
      _rebuildEventProperties() {
        const tt = {};
        for (const kt of [Lt, Kt, xt, Zt]) {
          const rt = this._prop(kt);
          OB(rt) || (tt[kt] = rt)
        }
        this._baseEventProperties = tt;
        const rt = XS({}, tt),
          Bt = this._prop(Ut);
        if (Bt)
          for (const [kt, St] of Object.entries(Bt)) rt[`$feature/${kt}`] = St;
        this._eventPropertiesWithFlagValues = rt
      }
      _isCacheStale() {
        const tt = this._config.cacheTtlMs;
        if (!tt || 0 >= tt) return !1;
        const rt = this._prop(dt);
        return "number" != typeof rt || Date.now() - rt > tt
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const tt = this._config.evaluationContexts;
        return (null == tt ? void 0 : tt.length) ? tt.filter((tt => {
          const rt = tt && "string" == typeof tt && tt.trim().length > 0;
          return rt || this._logger.error("Invalid evaluation context found:", tt, "Expected non-empty string"), rt
        })) : []
      }
      _getValidFlagKeys() {
        const tt = this._config.flagKeys;
        if (!OB(tt)) return tt.filter((tt => {
          const rt = tt && "string" == typeof tt && tt.trim().length > 0;
          return rt || this._logger.error("Invalid flag key found:", tt, "Expected non-empty string"), rt
        }))
      }
      initialize() {
        var tt, rt;
        const Bt = this._config,
          kt = null !== (tt = null === (rt = Bt.bootstrap) || void 0 === rt ? void 0 : rt.featureFlags) && void 0 !== tt ? tt : {};
        if (Object.keys(kt).length) {
          var St, Nt;
          const tt = null !== (St = null === (Nt = Bt.bootstrap) || void 0 === Nt ? void 0 : Nt.featureFlagPayloads) && void 0 !== St ? St : {},
            rt = Object.keys(kt).filter((tt => !OB(kt[tt]))).reduce(((tt, rt) => (tt[rt] = kt[rt], tt)), {}),
            gt = Object.keys(tt).filter((tt => rt[tt])).reduce(((rt, Bt) => (rt[Bt] = tt[Bt], rt)), {});
          return this._receivedFeatureFlags({
            featureFlags: rt,
            featureFlagPayloads: gt
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(tt, rt, Bt) {
        var kt, St;
        const Nt = (null == Bt ? void 0 : Bt.merge) && null !== (kt = this._prop("$enabled_feature_flags")) && void 0 !== kt ? kt : {},
          gt = (null == Bt ? void 0 : Bt.merge) && null !== (St = this._prop("$feature_flag_payloads")) && void 0 !== St ? St : {},
          Lt = XS(XS({}, Nt), tt),
          Yt = XS(XS({}, gt), rt),
          Dt = {};
        for (const [dt, xt] of Object.entries(Lt)) Dt[dt] = {
          key: dt,
          enabled: iN(xt),
          variant: WN(xt),
          reason: void 0,
          metadata: OB(null == Yt ? void 0 : Yt[dt]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Yt[dt]
          }
        };
        this._receivedFeatureFlags({
          flags: Dt
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const tt = this._prop(Yt),
          rt = this._prop(Zt),
          Bt = this._prop(Xt);
        if (!Bt && !rt) return tt || {};
        const kt = qg({}, tt || {}),
          St = [...new Set([...Object.keys(Bt || {}), ...Object.keys(rt || {})])];
        for (const Lt of St) {
          var Nt, gt;
          const tt = kt[Lt],
            St = null == rt ? void 0 : rt[Lt],
            Yt = OB(St) ? null !== (Nt = null == tt ? void 0 : tt.enabled) && void 0 !== Nt && Nt : !!St,
            Dt = OB(St) ? null == tt ? void 0 : tt.variant : "string" == typeof St ? St : void 0,
            dt = null == Bt ? void 0 : Bt[Lt],
            xt = XS(XS({}, tt), {}, {
              enabled: Yt,
              variant: Yt ? null != Dt ? Dt : null == tt ? void 0 : tt.variant : void 0
            });
          Yt !== (null == tt ? void 0 : tt.enabled) && (xt.original_enabled = null == tt ? void 0 : tt.enabled), Dt !== (null == tt ? void 0 : tt.variant) && (xt.original_variant = null == tt ? void 0 : tt.variant), dt && (xt.metadata = XS(XS({}, null == tt ? void 0 : tt.metadata), {}, {
            payload: dt,
            original_payload: null == tt || null === (gt = tt.metadata) || void 0 === gt ? void 0 : gt.payload
          })), kt[Lt] = xt
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: tt,
          overriddenPayloads: Bt,
          finalDetails: kt
        }), this._override_warning = !0), kt
      }
      getAllFeatureFlags() {
        const tt = this.getFlagVariants(),
          rt = this.getFlagPayloads();
        return Object.keys(tt).map((Bt => {
          const kt = tt[Bt];
          return {
            key: Bt,
            enabled: iN(kt),
            variant: WN(kt),
            payload: MN(rt[Bt])
          }
        }))
      }
      getFlagVariants() {
        const tt = this._prop(Ut),
          rt = this._prop(Zt);
        if (!rt) return tt || {};
        const Bt = qg({}, tt || {}),
          kt = Object.keys(rt);
        for (let St = 0; kt.length > St; St++) Bt[kt[St]] = rt[kt[St]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: tt,
          overriddenFlags: rt,
          finalFlags: Bt
        }), this._override_warning = !0), Bt
      }
      getFlagPayloads() {
        const tt = this._prop(Kt),
          rt = this._prop(Xt);
        if (!rt) return tt || {};
        const Bt = qg({}, tt || {}),
          kt = Object.keys(rt);
        for (let St = 0; kt.length > St; St++) Bt[kt[St]] = rt[kt[St]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: tt,
          overriddenPayloads: rt,
          finalPayloads: Bt
        }), this._override_warning = !0), Bt
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((tt => {
          try {
            tt()
          } catch (tt) {
            this._logger.error("Error while running feature flags reloading callback", tt)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((tt => {
          this._pendingReloads.add(tt), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(tt, rt) {
        tt.forEach((tt => tt({
          status: rt
        }))), tt.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(tt) {
        return this._reloadingHandlers.push(tt), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((rt => rt !== tt))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(tt) {
        this.$anon_distinct_id = tt
      }
      setReloadingPaused(tt) {
        this._reloadingDisabled = tt
      }
      resetFlagCallReported() {
        this._remove(Wt)
      }
      _callFlagsEndpoint(tt) {
        var rt;
        this._clearDebouncer();
        const Bt = this._client;
        if (!Bt || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const kt = {
          token: Bt.projectToken,
          distinct_id: Bt.distinctId,
          groups: Bt.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: XS(XS(XS({}, Bt.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Bt.library.name,
            $lib_version: Bt.library.version
          }),
          group_properties: this._prop(Mt),
          timezone: aY()
        };
        OB(Bt.deviceId) || (kt.$device_id = Bt.deviceId), ((null == tt ? void 0 : tt.disableFlags) || this._config.featureFlagsDisabled) && (kt.disable_flags = !0);
        const St = this._getValidEvaluationEnvironments();
        St.length && (kt.evaluation_contexts = St);
        const Nt = this._getValidFlagKeys();
        OB(Nt) || (kt.flag_keys = Nt);
        const gt = this._config.onlyEvaluateSurveyFeatureFlags,
          Lt = "/flags/?v=2" + (gt ? "&only_evaluate_survey_feature_flags=true" : ""),
          Yt = this._requestGeneration,
          dt = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = dt, this._requestInFlight = !0;
        const xt = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          nt = tt => {
            var rt, Bt;
            const St = null !== (rt = tt.json) && void 0 !== rt ? rt : {},
              Nt = 200 !== tt.statusCode;
            if (this._requestInFlight = !1, Yt !== this._requestGeneration) return void xt();
            if (this._trackStatusZeroReachability(tt.statusCode), Nt || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), kt.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(dt, "skipped");
            this._flagsLoadedFromRemote = !Nt;
            const Lt = [];
            tt.error ? Lt.push(tt.error instanceof Error && "AbortError" === tt.error.name ? "timeout" : tt.error instanceof Error ? zn : "unknown_error") : 200 !== tt.statusCode && Lt.push(`api_error_${tt.statusCode}`), St.errorsWhileComputingFlags && Lt.push("errors_while_computing_flags");
            const nt = !!(null === (Bt = St.quotaLimited) || void 0 === Bt ? void 0 : Bt.includes("feature_flags"));
            nt && Lt.push("quota_limited"), this._set({
              [Dt]: Lt
            }), nt ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : kt.disable_flags || this._receivedFeatureFlags(St, Nt, {
              partialResponse: gt
            }), this._settleReloads(dt, kt.disable_flags ? "skipped" : Lt.length || !St.flags && !St.featureFlags ? "error" : "loaded"), xt()
          },
          Ut = tt => {
            this._requestInFlight = !1, Yt === this._requestGeneration ? (this._set({
              [Dt]: [zn]
            }), this._logger.error("Feature flag request failed", tt), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(dt, "error"), xt()) : xt()
          };
        let it = null !== (rt = this._config.requestMaxRetries) && void 0 !== rt ? rt : 1;
        const Wt = () => it > 0 && Yt === this._requestGeneration,
          ft = () => {
            if (Yt !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(dt, "skipped"), void xt();
            try {
              Bt.sendRequest(Lt, {
                target: "flags",
                method: "POST",
                body: kt,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((tt => {
                if ((tt => An.includes(tt.statusCode) || (tt => 0 === tt.statusCode && tt.error instanceof Error && "AbortError" === tt.error.name)(tt))(tt) && Wt()) return it--, void setTimeout(ft, 500);
                nt(tt)
              })).catch(Ut)
            } catch (tt) {
              Ut(tt)
            }
          };
        ft()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return CY(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(tt) {
        this._consecutiveStatusZeroFailures = VY(tt, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Bt;
        if (rt.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + tt + Jn);
        if (this._checkAndTriggerStaleRefresh()) return;
        const kt = this.getFeatureFlagResult(tt, rt);
        return null !== (Bt = null == kt ? void 0 : kt.variant) && void 0 !== Bt ? Bt : null == kt ? void 0 : kt.enabled
      }
      getFeatureFlagDetails(tt) {
        return this.getFlagsWithDetails()[tt]
      }
      getFeatureFlagPayload(tt) {
        const rt = this.getFeatureFlagResult(tt, {
          send_event: !1
        });
        return null == rt ? void 0 : rt.payload
      }
      getFeatureFlagResult(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (rt.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + tt + Jn);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Bt = this.getFlagVariants(),
          kt = tt in Bt,
          St = Bt[tt],
          Nt = this.getFlagPayloads()[tt],
          gt = String(St),
          Lt = this._prop("$feature_flag_request_id") || void 0,
          Yt = this._prop("$feature_flag_evaluated_at") || void 0;
        let Dt, dt = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var xt;
          const tt = null === (xt = this._client) || void 0 === xt || null === (xt = xt.session) || void 0 === xt ? void 0 : xt.sessionId,
            rt = this._prop(ft);
          tt && tt !== rt && (dt = {}, Dt = tt)
        }
        if (!rt.send_event && "send_event" in rt) Dt && this._set({
          [Wt]: dt,
          [ft]: Dt
        });
        else if (tt in dt && dt[tt].includes(gt)) Dt && this._set({
          [Wt]: dt,
          [ft]: Dt
        });
        else {
          var nt, Ut, Mt, it, Kt, Zt, Xt, Qt, wt, ht, Ot, jt, Pt;
          XB(dt[tt]) ? dt[tt].push(gt) : dt[tt] = [gt], this._set(XS({
            [Wt]: dt
          }, Dt ? {
            [ft]: Dt
          } : {}));
          const rt = this.getFeatureFlagDetails(tt),
            Bt = [...null !== (nt = this._prop("$feature_flag_errors")) && void 0 !== nt ? nt : []];
          OB(St) && Bt.push("flag_missing");
          const kt = {
            $feature_flag: tt,
            $feature_flag_response: St,
            $feature_flag_payload: null != Nt ? Nt : null,
            $feature_flag_request_id: Lt,
            $feature_flag_evaluated_at: Yt,
            $feature_flag_bootstrapped_response: null !== (Ut = null === (Mt = this._config.bootstrap) || void 0 === Mt || null === (Mt = Mt.featureFlags) || void 0 === Mt ? void 0 : Mt[tt]) && void 0 !== Ut ? Ut : null,
            $feature_flag_bootstrapped_payload: null !== (it = null === (Kt = this._config.bootstrap) || void 0 === Kt || null === (Kt = Kt.featureFlagPayloads) || void 0 === Kt ? void 0 : Kt[tt]) && void 0 !== it ? it : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          OB(null == rt || null === (Zt = rt.metadata) || void 0 === Zt ? void 0 : Zt.has_experiment) || (kt.$feature_flag_has_experiment = rt.metadata.has_experiment), OB(null == rt || null === (Xt = rt.metadata) || void 0 === Xt ? void 0 : Xt.version) || (kt.$feature_flag_version = rt.metadata.version);
          const xt = null !== (Qt = null == rt || null === (wt = rt.reason) || void 0 === wt ? void 0 : wt.description) && void 0 !== Qt ? Qt : null == rt || null === (ht = rt.reason) || void 0 === ht ? void 0 : ht.code;
          xt && (kt.$feature_flag_reason = xt), (null == rt || null === (Ot = rt.metadata) || void 0 === Ot ? void 0 : Ot.id) && (kt.$feature_flag_id = rt.metadata.id), OB(null == rt ? void 0 : rt.original_variant) && OB(null == rt ? void 0 : rt.original_enabled) || (kt.$feature_flag_original_response = OB(rt.original_variant) ? rt.original_enabled : rt.original_variant), (null == rt || null === (jt = rt.metadata) || void 0 === jt ? void 0 : jt.original_payload) && (kt.$feature_flag_original_payload = null == rt || null === (Pt = rt.metadata) || void 0 === Pt ? void 0 : Pt.original_payload), Bt.length && (kt.$feature_flag_error = Bt.join(",")), this._captureFeatureFlagCalled(kt)
        }
        return kt ? {
          key: tt,
          enabled: !!St,
          variant: "string" == typeof St ? St : void 0,
          payload: MN(Nt)
        } : void 0
      }
      _captureFeatureFlagCalled(tt) {
        try {
          var rt;
          null === (rt = this._client) || void 0 === rt || rt.capture("$feature_flag_called", tt)
        } catch (tt) {
          this._logger.error("Failed to capture feature flag call", tt)
        }
      }
      getRemoteConfigPayload(tt, rt) {
        this._getRemoteConfigPayload(tt, rt)
      }
      _getRemoteConfigPayload(tt, rt) {
        var Bt = this;
        return lB((function*() {
          const kt = Bt._client;
          if (!kt) return;
          const St = {
              distinct_id: kt.distinctId,
              token: kt.projectToken,
              person_properties: {
                $lib: kt.library.name,
                $lib_version: kt.library.version
              }
            },
            Nt = Bt._getValidEvaluationEnvironments();
          Nt.length && (St.evaluation_contexts = Nt);
          const gt = Bt._getValidFlagKeys();
          let Lt;
          OB(gt) || (St.flag_keys = gt);
          try {
            var Yt;
            const rt = null === (Yt = (yield kt.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: St,
              compression: Bt._config.compression,
              sentAt: "body",
              timeoutMs: Bt._config.requestTimeoutMs
            })).json) || void 0 === Yt ? void 0 : Yt.featureFlagPayloads;
            Lt = (null == rt ? void 0 : rt[tt]) || void 0
          } catch (tt) {
            return void Bt._logger.error("Remote config feature flag request failed", tt)
          }
          try {
            rt(Lt)
          } catch (tt) {
            Bt._logger.error("Remote config feature flag callback failed", tt)
          }
        }))()
      }
      isFeatureEnabled(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (rt.fresh && !this._flagsLoadedFromRemote) return rt.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + tt + Jn), rt.defaultValue;
        const Bt = this.getFeatureFlag(tt, rt);
        return OB(Bt) ? rt.defaultValue : !!Bt
      }
      addFeatureFlagsHandler(tt) {
        this.featureFlagEventHandlers.push(tt)
      }
      removeFeatureFlagsHandler(tt) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((rt => rt !== tt))
      }
      receivedFeatureFlags(tt, rt, Bt) {
        this._receivedFeatureFlags(tt, rt, Bt)
      }
      _receivedFeatureFlags(tt, rt, Bt) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const kt = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            St = arguments.length > 4 ? arguments[4] : void 0,
            Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tn;
          const gt = ((tt, rt) => {
              const Bt = tt.flags;
              if (Bt) {
                const rt = Object.fromEntries(Object.keys(Bt).map((tt => {
                    var rt;
                    return [tt, null !== (rt = Bt[tt].variant) && void 0 !== rt ? rt : Bt[tt].enabled]
                  }))),
                  kt = Object.fromEntries(Object.keys(Bt).filter((tt => Bt[tt].enabled)).filter((tt => {
                    var rt;
                    return !OB(null === (rt = Bt[tt].metadata) || void 0 === rt ? void 0 : rt.payload)
                  })).map((tt => {
                    var rt;
                    return [tt, null === (rt = Bt[tt].metadata) || void 0 === rt ? void 0 : rt.payload]
                  })));
                return XS(XS({}, tt), {}, {
                  featureFlags: rt,
                  featureFlagPayloads: kt
                })
              }
              return tt.featureFlags && rt.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), tt
            })(tt, Nt),
            Dt = gt.flags,
            Mt = gt.featureFlags,
            it = gt.featureFlagPayloads;
          if (!Mt) return;
          const Wt = tt.requestId,
            ft = tt.evaluatedAt;
          if (XB(Mt)) {
            Nt.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const tt = {};
            if (Mt)
              for (let rt = 0; Mt.length > rt; rt++) tt[Mt[rt]] = !0;
            return {
              [Lt]: Mt,
              [Ut]: tt,
              [nt]: !1
            }
          }
          let Zt = Mt,
            Xt = it,
            Qt = Dt;
          if (null == St ? void 0 : St.partialResponse) {
            const tt = Object.keys(Zt),
              St = Xt || {};
            Zt = XS(XS({}, rt), Zt), Xt = XS(XS({}, Bt), St), tt.forEach((tt => {
              tt in St || null == Xt || delete Xt[tt]
            })), Qt = XS(XS({}, kt), Qt)
          } else if (tt.errorsWhileComputingFlags)
            if (Dt) {
              const tt = new Set(Object.keys(Dt).filter((tt => {
                var rt;
                return !(null === (rt = Dt[tt]) || void 0 === rt ? void 0 : rt.failed)
              })));
              Zt = XS(XS({}, rt), Object.fromEntries(Object.entries(Zt).filter((rt => {
                let [Bt] = rt;
                return tt.has(Bt)
              }))));
              const St = Object.fromEntries(Object.entries(Xt || {}).filter((rt => {
                let [Bt] = rt;
                return tt.has(Bt)
              })));
              Xt = XS(XS({}, Bt), St), tt.forEach((tt => {
                tt in St || null == Xt || delete Xt[tt]
              })), Qt = XS(XS({}, kt), Object.fromEntries(Object.entries(Qt || {}).filter((rt => {
                let [Bt] = rt;
                return tt.has(Bt)
              }))))
            } else Zt = XS(XS({}, rt), Zt), Xt = XS(XS({}, Bt), Xt), Qt = XS(XS({}, kt), Qt);
          return XS(XS({
            [Lt]: Object.keys(Hn(Zt)),
            [Ut]: Zt || {},
            [Kt]: Xt || {},
            [Yt]: Qt || {},
            [nt]: !0 === tt.minimalFlagCalledEvents
          }, Wt ? {
            [xt]: Wt
          } : {}), ft ? {
            [dt]: ft
          } : {})
        }(tt, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Bt, this._logger);
        if (kt)
          if (!1 === (null == Bt ? void 0 : Bt.persist)) {
            const tt = !OB(this._client.kv.get(Ut));
            this._bootstrapState = kt, tt || this._set(kt)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(kt, tt, !!(null == Bt ? void 0 : Bt.partialResponse)), this._set(kt);
        else rt && this._fallBackToPersistedFlags();
        rt || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(rt)
      }
      override(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: tt,
          suppressWarning: rt
        })
      }
      overrideFeatureFlags(tt) {
        this._overrideFeatureFlags(tt)
      }
      _overrideFeatureFlags(tt) {
        if (this._client) {
          if (!1 === tt) return this._remove([Zt, Xt]), this._fireFeatureFlagsCallbacks(), void un.info("All overrides cleared");
          if (XB(tt)) return this._set({
            [Zt]: en(tt)
          }), this._fireFeatureFlagsCallbacks(), void un.info("Flag overrides set", {
            flags: tt
          });
          if (tt && "object" == typeof tt && ("flags" in tt || "payloads" in tt)) {
            var rt;
            const Bt = tt;
            this._override_warning = Boolean(null !== (rt = Bt.suppressWarning) && void 0 !== rt && rt);
            const kt = {},
              St = Bt.flags,
              Nt = Bt.payloads;
            return St && (kt[Zt] = XB(St) ? en(St) : St), Nt && (kt[Xt] = Nt), Object.keys(kt).length && this._set(kt), !1 === St && !1 === Nt ? this._remove([Zt, Xt]) : !1 === St ? this._remove(Zt) : !1 === Nt && this._remove(Xt), this._fireFeatureFlagsCallbacks(), !1 === St ? un.info("Flag overrides cleared") : St && un.info("Flag overrides set", {
              flags: St
            }), void(!1 === Nt ? un.info("Payload overrides cleared") : Nt && un.info("Payload overrides set", {
              payloads: Nt
            }))
          }
          if (tt && "object" == typeof tt) return this._set({
            [Zt]: tt
          }), this._fireFeatureFlagsCallbacks(), void un.info("Flag overrides set", {
            flags: tt
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: tt
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(tt) {
        if (this.addFeatureFlagsHandler(tt), this._hasLoadedFlags) {
          const {
            flags: rt,
            flagVariants: Bt
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            tt(rt, Bt)
          } catch (tt) {
            this._logger.error("Error while running feature flags callback", tt)
          }
        }
        return () => this.removeFeatureFlagsHandler(tt)
      }
      updateEarlyAccessFeatureEnrollment(tt, rt, Bt) {
        var kt;
        const St = (this._prop("$early_access_features") || []).find((rt => rt.flagKey === tt)),
          Nt = {
            [`$feature_enrollment/${tt}`]: rt
          },
          gt = {
            $feature_flag: tt,
            $feature_enrollment: rt,
            $set: Nt
          };
        St && (gt.$early_access_feature_name = St.name), Bt && (gt.$feature_enrollment_stage = Bt);
        const Yt = XS(XS({}, this.getFlagVariants()), {}, {
          [tt]: rt
        });
        null === (kt = this._crossTabPersistence) || void 0 === kt || kt.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [tt],
          $enabled_feature_flags: [tt],
          $stored_person_properties: Object.keys(Nt)
        }), this._set({
          [Lt]: Object.keys(Hn(Yt)),
          [Ut]: Yt,
          [it]: XS(XS({}, this._prop("$stored_person_properties") || {}), Nt)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Dt;
          null === (Dt = this._client) || void 0 === Dt || Dt.capture("$feature_enrollment_update", gt)
        } catch (tt) {
          this._logger.error("Failed to capture early access feature enrollment", tt)
        }
      }
      getEarlyAccessFeatures(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = arguments.length > 2 ? arguments[2] : void 0;
        const kt = this._prop(gt);
        !kt || rt ? this._getEarlyAccessFeatures(tt, Bt) : tt(kt)
      }
      _getEarlyAccessFeatures(tt, rt) {
        var Bt = this;
        return lB((function*() {
          const kt = Bt._client;
          if (!kt) return;
          const St = rt ? `&${rt.map((tt=>`stage=${tt}`)).join("&")}` : "";
          let Nt;
          try {
            const tt = yield kt.sendRequest(`/api/early_access_features/?token=${kt.projectToken}${St}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!tt.json) return;
            Nt = tt.json.earlyAccessFeatures, Bt._set({
              [gt]: Nt
            })
          } catch (tt) {
            return void Bt._logger.error("Early access feature request failed", tt)
          }
          try {
            tt(Nt)
          } catch (tt) {
            Bt._logger.error("Early access feature callback failed", tt)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const tt = this.getFlags(),
          rt = this.getFlagVariants();
        return {
          flags: tt.filter((tt => rt[tt])),
          flagVariants: Object.keys(rt).filter((tt => rt[tt])).reduce(((tt, Bt) => (tt[Bt] = rt[Bt], tt)), {})
        }
      }
      _fireFeatureFlagsCallbacks(tt) {
        this._rebuildEventProperties();
        const {
          flags: rt,
          flagVariants: Bt
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((kt => {
          try {
            kt(rt, Bt, {
              errorsLoading: tt
            })
          } catch (tt) {
            this._logger.error("Error while running feature flags callback", tt)
          }
        }))
      }
      setPersonPropertiesForFlags(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(tt, rt)
      }
      _setPersonPropertiesForFlags(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bt = this._prop("$stored_person_properties") || {},
          kt = (null == tt ? void 0 : tt.$set) || ((null == tt ? void 0 : tt.$set_once) ? {} : tt),
          St = null == tt ? void 0 : tt.$set_once,
          Nt = {};
        if (St)
          for (const gt in St)({}).hasOwnProperty.call(St, gt) && (gt in Bt || (Nt[gt] = St[gt]));
        this._set({
          [it]: XS(XS(XS({}, Bt), Nt), kt)
        }), rt && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bt = XS({}, this._prop("$stored_person_properties") || {});
        tt.forEach((tt => {
          delete Bt[tt]
        })), this._set({
          [it]: Bt
        }), rt && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(it), tt && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bt = this._prop("$stored_group_properties") || {},
          kt = XS({}, Bt);
        for (const St of Object.keys(tt)) kt[St] = XS(XS({}, Bt[St]), tt[St]);
        this._set({
          [Mt]: kt
        }), rt && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(tt) {
        if (tt) {
          const rt = this._prop("$stored_group_properties") || {};
          this._set({
            [Mt]: XS(XS({}, rt), {}, {
              [tt]: {}
            })
          })
        } else this._remove(Mt)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "PB"), this._settleReloads(this._activeReloads, "PB"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const In = ug("[FeatureFlags]");
    var Gn = class {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(tt, rt)
      }
      update(tt, rt) {
        this._snapshot = ((tt, rt) => {
          var Bt, kt, St, Nt, gt, Lt, Yt, Dt;
          return {
            bootstrap: {
              featureFlags: null !== (Bt = null === (kt = tt.bootstrap) || void 0 === kt ? void 0 : kt.featureFlags) && void 0 !== Bt ? Bt : void 0,
              featureFlagPayloads: null !== (St = null === (Nt = tt.bootstrap) || void 0 === Nt ? void 0 : Nt.featureFlagPayloads) && void 0 !== St ? St : void 0
            },
            remoteRequestsDisabled: rt,
            featureFlagsDisabled: !!tt.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!tt.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!tt.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: tt.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (gt = tt.remote_config_refresh_interval_ms) && void 0 !== gt ? gt : 3e5,
            idleRefreshBackoff: OB(tt.remote_config_refresh_interval_ms),
            requestTimeoutMs: tt.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Lt = tt.feature_flag_request_max_retries) && void 0 !== Lt ? Lt : 1),
            compression: tt.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Yt = null !== (Dt = tt.evaluation_contexts) && void 0 !== Dt ? Dt : tt.evaluation_environments) && void 0 !== Yt ? Yt : [],
            flagKeys: XB(tt.flag_keys) ? tt.flag_keys : void 0
          }
        })(tt, rt), !tt.evaluation_environments || tt.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (In.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), OB(tt.flag_keys) || XB(tt.flag_keys) || In.error("Invalid flag_keys found:", tt.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Rn = tt => VB(tt) && ("RangeError" === tt.name && 0 === tt.message.indexOf("Maximum call stack size exceeded") || "InternalError" === tt.name && "too much recursion" === tt.message),
      En = ug("[Error tracking]"),
      tU = "webkit-masked-url:",
      rU = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      BU = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", tU],
      kU = ["__firefox__", "__gCrWeb"],
      SU = "Refusing to render web experiment since the viewer is a likely bot",
      NU = {
        icontains: (tt, rt) => rt.toLowerCase().indexOf(tt.toLowerCase()) > -1,
        not_icontains: (tt, rt) => -1 === rt.toLowerCase().indexOf(tt.toLowerCase()),
        regex: (tt, rt) => kx(rt, tt),
        not_regex: (tt, rt) => !kx(rt, tt),
        exact: (tt, rt) => rt === tt,
        is_not: (tt, rt) => rt !== tt
      },
      gU = ug("[Conversations]"),
      LU = "Conversations not available yet.";

    function YU(tt, rt) {
      var Bt, kt, St, Nt, gt, Lt, Yt;
      const Dt = null !== (Bt = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== Bt ? Bt : 3e3,
        dt = null !== (kt = null == tt ? void 0 : tt.maxBufferSize) && void 0 !== kt ? kt : 100,
        xt = (null == rt ? void 0 : rt.consoleCapture) ? void 0 : null !== (St = null == tt ? void 0 : tt.maxLogsPerInterval) && void 0 !== St ? St : 1e3,
        nt = OB(xt) ? Math.max(dt, 2048) : Math.max(dt, xt),
        Ut = XS(XS({}, function() {
          let tt = "",
            rt = "";
          try {
            var Bt;
            const kt = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              St = null == kt || null === (Bt = kt.navigator) || void 0 === Bt ? void 0 : Bt.userAgent;
            St && ([tt, rt] = Rk(St))
          } catch (tt) {}
          return function(tt, rt) {
            const Bt = function(tt) {
              if (tt) return {}.hasOwnProperty.call(Qg, tt) ? Qg[tt] : tt
            }(tt);
            return XS(XS({}, Bt ? {
              "os.name": Bt
            } : {}), rt ? {
              "os.version": rt
            } : {})
          }(tt, rt)
        }()), null == tt ? void 0 : tt.resourceAttributes);
      return {
        serviceName: null !== (Nt = null !== (gt = null == Ut ? void 0 : Ut["service.name"]) && void 0 !== gt ? gt : null == tt ? void 0 : tt.serviceName) && void 0 !== Nt ? Nt : null == rt ? void 0 : rt.serviceNameDefault,
        serviceVersion: null !== (Lt = null == Ut ? void 0 : Ut["service.version"]) && void 0 !== Lt ? Lt : null == tt ? void 0 : tt.serviceVersion,
        environment: null !== (Yt = null == Ut ? void 0 : Ut["deployment.environment"]) && void 0 !== Yt ? Yt : null == tt ? void 0 : tt.environment,
        resourceAttributes: Ut,
        beforeSend: null == tt ? void 0 : tt.beforeSend,
        flushIntervalMs: Dt,
        maxBufferSize: dt,
        maxQueueSize: nt,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Dt,
        maxLogsPerInterval: xt,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const DU = ["debug", "log", "warn", "error", "info"],
      dU = tt => {
        for (; null == tt ? void 0 : tt.__rrweb_original__;) tt = tt.__rrweb_original__;
        return tt
      },
      xU = "console",
      nU = "__posthogHandledLogsRequestError",
      UU = (tt, rt) => {
        const Bt = tt instanceof Error ? tt : new Error(rt);
        return Bt[nU] = !0, Bt
      },
      MU = tt => !!tt && "object" == typeof tt && !0 === tt[nU];
    var iU = class {
      get _coreLogger() {
        var tt = this;
        return XS(XS({}, this._logger), {}, {
          error: function() {
            for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
            Bt.some(MU) || tt._logger.error(...Bt)
          }
        })
      }
      constructor(tt, rt) {
        var Bt;
        this._configSource = tt, this._getSdkContext = rt, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = ug("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var tt, rt;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (tt = this._core) || void 0 === tt || tt.onReconnect(), null === (rt = this._consoleCore) || void 0 === rt || rt.onReconnect())
        }, this._isLogsEnabled = !!(null === (Bt = tt.get()) || void 0 === Bt ? void 0 : Bt.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (kt) {
            this._window = void 0
          }
          this._window && (Ig(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(tt, rt, Bt, kt) {
        this._listenForReconnect();
        const St = YU(this._configSource.get(), Bt);
        return [new Fg(this._createHost(tt, rt), St, this._coreLogger, (() => this._getSdkContext()), (tt => tt()), void 0, kt), St]
      }
      _getCore() {
        const tt = this._configSource.get();
        var rt;
        return this._core && this._resolvedFrom === tt || (null === (rt = this._core) || void 0 === rt || rt.reset(), this._resolvedFrom = tt, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (tt => {
          this._queue = tt
        }))), this._core
      }
      _getConsoleCore() {
        const tt = this._configSource.get();
        var rt;
        return this._consoleCore && this._consoleResolvedFrom === tt || (null === (rt = this._consoleCore) || void 0 === rt || rt.reset(), this._consoleResolvedFrom = tt, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (tt => {
          this._consoleQueue = tt
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, xU)), this._consoleCore
      }
      setup(tt) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = tt, this._logger = tt.logger.createLogger("[logs]"), On(tt.kv.initialize(), (() => {
          this._disposed || this._finishSetup(tt)
        }))
      }
      _finishSetup(tt) {
        var rt;
        this._listenForReconnect(), (null === (rt = this._configSource.get()) || void 0 === rt ? void 0 : rt.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && tt.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Bt = !1;
        const kt = tt.onRemoteConfig((tt => {
          var rt;
          Bt = tt.ok && !0 === (null === (rt = tt.config.logs) || void 0 === rt ? void 0 : rt.captureConsoleLogs), this.onRemoteConfig(tt)
        }));
        this._disposed ? kt.dispose() : (this._remoteConfigSubscription = kt, Bt || this.loadIfEnabled())
      }
      dispose() {
        var tt, rt, Bt, kt, St, Nt, gt;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (rt = this._window) || void 0 === rt || rt.removeEventListener("online", this._onReconnect), null === (Bt = this._consoleLogsDispose) || void 0 === Bt || Bt.call(this), this._consoleLogsDispose = void 0, null === (kt = this._core) || void 0 === kt || kt.clearQueue(), null === (St = this._consoleCore) || void 0 === St || St.clearQueue(), null === (Nt = this._core) || void 0 === Nt || Nt.reset(), null === (gt = this._consoleCore) || void 0 === gt || gt.reset())
      }
      onRemoteConfig(tt) {
        var rt, Bt;
        if (this._disposed) return;
        const kt = tt.ok ? null === (rt = tt.config.logs) || void 0 === rt ? void 0 : rt.captureConsoleLogs : void 0;
        bB(kt) ? this._stopRecorderStartedByPersistedHint() : (null === (Bt = this._client) || void 0 === Bt || Bt.kv.set(this._configSource.captureHintKey, !!kt), kt ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var tt, rt, Bt, kt;
        this._stopConsoleRecorder(), null === (tt = this._core) || void 0 === tt || tt.clearQueue(), this._queue = [], null === (rt = this._core) || void 0 === rt || rt.reset(), null === (Bt = this._consoleCore) || void 0 === Bt || Bt.clearQueue(), this._consoleQueue = [], null === (kt = this._consoleCore) || void 0 === kt || kt.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(tt) {
        !this._disposed && this._client && this._getCore().captureLog(tt)
      }
      captureConsoleLog(tt) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(tt)
      }
      captureBufferedConsoleLog(tt, rt, Bt) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(tt, {
          context: rt,
          occurredAtMs: Bt
        })
      }
      _onOptOut() {
        var tt;
        this._stopConsoleRecorder(), null === (tt = this._consoleCore) || void 0 === tt || tt.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var tt, rt = this;
        if (this._isRecordingConsole || !(null === (tt = this._window) || void 0 === tt ? void 0 : tt.console)) return;
        const Bt = YU(this._configSource.get()).maxBufferSize;
        let kt = !0;
        this._consoleRecorderUnpatchers.push((() => {
          kt = !1
        }));
        for (const St of DU) {
          let Nt;
          try {
            Nt = dU(this._window.console[St])
          } catch (tt) {
            continue
          }
          Nt && this._consoleRecorderUnpatchers.push(Nn(this._window.console, St, (tt => {
            const gt = function() {
              for (var Nt = arguments.length, gt = new Array(Nt), Lt = 0; Lt < Nt; Lt++) gt[Lt] = arguments[Lt];
              try {
                kt && rt._recordConsoleEntry(St, gt, Bt)
              } catch (St) {}
              return tt.apply(rt._window.console, gt)
            };
            return gt.__rrweb_original__ = Nt, gt
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(tt, rt, Bt) {
        var kt;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== rt.length)
          if (null === (kt = this._client) || void 0 === kt ? void 0 : kt.canCapture) {
            if (Bt > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: tt,
                  args: rt,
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
          for (const tt of this._consoleRecorderUnpatchers) tt();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const tt = this._consoleBuffer;
        return this._stopConsoleRecorder(), tt
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (tt, rt) => this.captureLog({
            body: tt,
            level: "trace",
            attributes: rt
          }),
          debug: (tt, rt) => this.captureLog({
            body: tt,
            level: "debug",
            attributes: rt
          }),
          info: (tt, rt) => this.captureLog({
            body: tt,
            level: "info",
            attributes: rt
          }),
          warn: (tt, rt) => this.captureLog({
            body: tt,
            level: "warn",
            attributes: rt
          }),
          error: (tt, rt) => this.captureLog({
            body: tt,
            level: "error",
            attributes: rt
          }),
          fatal: (tt, rt) => this.captureLog({
            body: tt,
            level: "fatal",
            attributes: rt
          })
        }), this._capture_logger
      }
      flushLogs(tt) {
        this._client && (tt ? this._flushViaTransport(tt) : (this._core && this._core.flush().catch((tt => this._logFlushError(tt))), this._consoleCore && this._consoleCore.flush().catch((tt => this._logFlushError(tt)))))
      }
      flush() {
        var tt = this;
        return lB((function*() {
          var rt, Bt;
          const kt = null === (rt = tt._core) || void 0 === rt ? void 0 : rt.flush().catch((rt => tt._logFlushError(rt))),
            St = null === (Bt = tt._consoleCore) || void 0 === Bt ? void 0 : Bt.flush().catch((rt => tt._logFlushError(rt)));
          yield kt, yield St
        }))()
      }
      _logFlushError(tt) {
        MU(tt) || this._logger.error("PostHog logs flush failed:", tt)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const tt = this._getConsoleLoader();
        if (tt) {
          this._isLoading = !0;
          try {
            tt(((tt, rt) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (tt || !rt) this._logger.error("Could not load logs script", tt), this._stopConsoleRecorder();
                else {
                  const tt = this._takeConsoleBuffer();
                  this._consoleLogsDispose = rt.initialize(this._client), this._isLoaded = !0, tt.length > 0 && rt.replay(this._client, tt)
                }
            }))
          } catch (tt) {
            throw this._isLoading = !1, tt
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(tt, rt) {
        const Bt = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Bt.canCapture
          },
          getPersistedProperty: rt => rt === DB.LogsQueue ? tt() : void 0,
          setPersistedProperty(tt, Bt) {
            tt === DB.LogsQueue && rt(null != Bt ? Bt : [])
          },
          _sendLogsBatch: tt => this._sendLogsBatch(tt),
          getLibraryId: () => Bt.library.name,
          getLibraryVersion: () => Bt.library.version
        }
      }
      _sendLogsBatch(tt) {
        return new Promise((rt => {
          if (CY(this._consecutiveStatusZeroFailures, 3)) return void rt({
            kind: "fatal",
            error: UU(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Bt = !1;
          const kt = tt => {
              Bt || (Bt = !0, clearTimeout(St), rt(tt))
            },
            St = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), kt({
                kind: "retry-later",
                error: UU(void 0, "logs request timed out")
              })
            }), 9e4),
            Nt = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: tt,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((tt => {
            var rt;
            const Bt = tt.statusCode;
            this._trackEndpointReachability(Bt, Nt), Bt >= 200 && 300 > Bt ? kt({
              kind: "ok"
            }) : 413 === Bt ? kt({
              kind: "too-large"
            }) : 0 !== Bt && 408 !== Bt && 429 !== Bt && 500 > Bt ? kt({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Bt}`)
            }) : 0 === Bt ? (tt.error || this._logger.warn("Logs request failed before receiving an HTTP response"), kt({
              kind: "retry-later",
              error: UU(tt.error, "logs request failed before receiving an HTTP response")
            })) : kt({
              kind: "retry-later",
              error: null !== (rt = tt.error) && void 0 !== rt ? rt : new Error(`logs request failed with status ${Bt}`)
            })
          }), (tt => {
            kt({
              kind: "retry-later",
              error: tt
            })
          }))
        }))
      }
      _trackEndpointReachability(tt, rt) {
        (0 !== tt || rt) && (this._consecutiveStatusZeroFailures = VY(tt, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(tt) {
        this._queue.length > 0 && this._drainQueueViaTransport(tt, this._queue, this._resolvedConfig, this._client.library.name, (tt => {
          this._queue = tt
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(tt, this._consoleQueue, this._consoleResolvedConfig, xU, (tt => {
          this._consoleQueue = tt
        }))
      }
      _drainQueueViaTransport(tt, rt, Bt, kt, St) {
        if (0 === rt.length) return;
        const Nt = rt.map((tt => tt.record));
        St([]);
        const gt = cg(Nt, Pg(Bt, this._client.library.name, this._client.library.version), kt, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: gt,
          compression: "best-available",
          transport: tt,
          timeoutMs: 6e4
        }).catch((tt => this._logFlushError(tt)))
      }
    };
    const WU = ug("[NetworkMetrics]"),
      fU = () => {
        var tt;
        return (null == Gr || null === (tt = Gr.performance) || void 0 === tt ? void 0 : tt.now) ? Gr.performance.now() : Date.now()
      },
      KU = {
        "http:": 80,
        "https:": 443
      },
      ZU = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      XU = (tt, rt) => {
        var Bt;
        const kt = String(rt);
        return {
          method: String(tt).toUpperCase(),
          url: (null === (Bt = uY(kt)) || void 0 === Bt ? void 0 : Bt.href) || kt
        }
      },
      QU = function(tt, rt, Bt, kt, St, Nt) {
        let gt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Lt, Yt;
          const Dt = St();
          if (!Dt) return;
          const dt = Bt || void 0,
            xt = fU() - kt,
            nt = uY(rt.url);
          if (nt && "http:" !== nt.protocol && "https:" !== nt.protocol) return;
          const Ut = {
              url: (null == nt ? void 0 : nt.href) || rt.url,
              method: rt.method
            },
            Mt = QB(Dt.name) ? Dt.name(Ut) : jB(Dt.name) ? Dt.name : "http.client.request.duration";
          if (!Mt) return;
          const it = gt && !dt ? void 0 : ((tt, rt) => tt ? 400 > tt ? void 0 : String(tt) : (null == rt ? void 0 : rt.name) || "_OTHER")(dt, Nt),
            Wt = XS(XS(XS(XS(XS({}, (tt => {
              const rt = ZU.has(tt) ? tt : "_OTHER";
              return XS({
                "http.request.method": rt
              }, "_OTHER" === rt && tt !== rt ? {
                "http.request.method_original": tt
              } : {})
            })(Ut.method)), nt ? (tt => {
              return {
                "server.address": tt.hostname.startsWith("[") && tt.hostname.endsWith("]") ? tt.hostname.slice(1, -1) : tt.hostname,
                "server.port": Number(tt.port) || KU[tt.protocol],
                "url.scheme": tt.protocol.slice(0, -1),
                "url.template": (rt = tt.pathname, rt.split("/").map((tt => (tt => /^\d+$/.test(tt) || tt.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(tt))(tt) ? ":id" : tt)).join("/"))
              };
              var rt
            })(nt) : {}), dt ? {
              "http.response.status_code": dt
            } : {}), it ? {
              "error.type": it
            } : {}), null === (Lt = Dt.attributes) || void 0 === Lt ? void 0 : Lt.call(Dt, Ut, {
              status: dt,
              durationMs: xt
            }));
          null === (Yt = tt.metrics) || void 0 === Yt || Yt.histogram(Mt, xt, {
            unit: "ms",
            attributes: Wt
          })
        } catch (tt) {
          WU.error("Failed to record network metric", tt)
        }
      },
      wU = () => {},
      hU = (tt, rt) => QB(null == Gr ? void 0 : Gr.fetch) ? Nn(Gr, "fetch", (Bt => function() {
        for (var kt = arguments.length, St = new Array(kt), Nt = 0; Nt < kt; Nt++) St[Nt] = arguments[Nt];
        const gt = fU(),
          Lt = Bt.apply(this, St);
        if (!rt()) return Lt;
        try {
          var Yt, Dt, dt;
          const [Bt, kt] = St, Nt = XU(null !== (Yt = null !== (Dt = null == kt ? void 0 : kt.method) && void 0 !== Dt ? Dt : null == Bt ? void 0 : Bt.method) && void 0 !== Yt ? Yt : "GET", null !== (dt = null == Bt ? void 0 : Bt.url) && void 0 !== dt ? dt : Bt);
          return Lt.then((Bt => (QU(tt, Nt, null == Bt ? void 0 : Bt.status, gt, rt, void 0, !0), Bt)), (Bt => {
            throw QU(tt, Nt, void 0, gt, rt, Bt), Bt
          }))
        } catch (tt) {
          return WU.error("Failed to observe fetch", tt), Lt
        }
      })) : wU,
      OU = (tt, rt) => {
        var Bt;
        const kt = null == Gr || null === (Bt = Gr.XMLHttpRequest) || void 0 === Bt ? void 0 : Bt.prototype;
        if (!kt) return wU;
        const St = new WeakMap,
          Nt = Nn(kt, "open", (tt => function() {
            for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
            try {
              (() => Xd.has(this))() || St.set(this, XU(Bt[0], Bt[1]))
            } catch (tt) {
              WU.error("Failed to observe XHR open", tt)
            }
            return tt.apply(this, Bt)
          })),
          gt = Nn(kt, "send", (Bt => function() {
            let kt;
            try {
              const Bt = St.get(this);
              if (Bt && rt()) {
                const St = fU();
                kt = () => {
                  this.removeEventListener("loadend", kt), QU(tt, Bt, this.status, St, rt)
                }, Ig(this, "loadend", kt)
              }
            } catch (tt) {
              WU.error("Failed to observe XHR send", tt)
            }
            try {
              for (var Nt = arguments.length, gt = new Array(Nt), Lt = 0; Lt < Nt; Lt++) gt[Lt] = arguments[Lt];
              return Bt.apply(this, gt)
            } catch (tt) {
              throw kt && this.removeEventListener("loadend", kt), tt
            }
          }));
        return () => {
          Nt(), gt()
        }
      },
      jU = new WeakMap,
      PU = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      cU = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function bU(tt) {
      if (tt) return !0 === tt ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== tt.intent,
        model: !1 !== tt.model
      }
    }

    function mU(tt, rt) {
      return {}.hasOwnProperty.call(tt, rt)
    }

    function yU(tt, rt) {
      const Bt = Object.create(tt);
      return rt && Object.defineProperty(Bt, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: rt
      }), Bt
    }

    function FU(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!jB(tt)) return;
      const kt = tt.trim();
      return kt ? (Bt ? function(tt, rt) {
        return function(tt) {
          return tt.length >= 10240 && (mN.test(tt) || function(tt) {
            const rt = pN.exec(tt);
            if (!rt) return !1;
            let Bt;
            try {
              Bt = decodeURIComponent(tt.slice(rt[0].length))
            } catch (tt) {
              return !1
            }
            return aN.test(Bt.replace(/[\r\n]/g, ""))
          }(tt) || FN.test(tt) && yN.test(tt))
        }(tt) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(tt, rt, Bt) {
          const kt = 4 * Bt.maxStringLength;
          if (tt.length > kt) {
            const St = rt(tt.slice(0, function(tt, rt) {
              let Bt = rt;
              for (; Bt > 0 && !TN.test(tt[Bt - 1]);) Bt--;
              return Bt
            }(tt, kt)));
            if (St.length >= 2 * Bt.maxStringLength) return St + Bt.truncationSuffix
          }
          return rt(tt)
        }(tt, (tt => function(tt) {
          return Dg(tt, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(tt) {
          let rt = tt.replace(oN, " ");
          return rt = rt.replace(eN, bN), rt = rt.replace(HN, bN), rt = rt.replace(vN, `$1${bN}`), rt = rt.replace(GN, ng), rt = rt.replace(IN, bN), rt = rt.replace(EN, `$1${bN}`), rt = rt.replace(tg, `$1${bN}`), rt
        }(dg(tt)))), rt)
      }(kt, cU) : kt).slice(0, rt) : void 0
    }

    function pU(tt) {
      try {
        return wB(tt) && !0 === tt.isError
      } catch (tt) {
        return !1
      }
    }
    const aU = {
        featureFlags: class extends vn {
          constructor(tt) {
            const rt = new Gn(tt.config, tt._shouldDisableFlags());
            super(rt), this.name = Qx, this._instance = tt, this._mutableConfigSource = rt
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(tt, rt) {
            this._mutableConfigSource.update(tt, rt), this._onConfigUpdated()
          }
        }
      },
      sU = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var tt;
            return !!(null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt ? void 0 : tt.isStarted)
          }
          get status() {
            var tt, rt;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (tt = null === (rt = this._lazyLoadedSessionRecording) || void 0 === rt ? void 0 : rt.status) && void 0 !== tt ? tt : this._recordingStatus
          }
          constructor(tt) {
            if (this._instance = tt, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = nn, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var tt, rt;
                if (!(null == tB ? void 0 : tB.visibilityState) || "visible" === tB.visibilityState) return !0;
                const Bt = null == Gr || null === (tt = Gr.performance) || void 0 === tt || null === (rt = tt.getEntriesByType) || void 0 === rt ? void 0 : rt.call(tt, "visibility-state");
                return !(null == Bt ? void 0 : Bt.length) || Bt.some((tt => "visible" === tt.name))
              })(), this._onVisibilityChange = () => {
                var tt, rt;
                "visible" === (null == tB ? void 0 : tB.visibilityState) && (this._documentWasEverVisible = !0, null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || null === (rt = tt.setDocumentWasEverVisible) || void 0 === rt || rt.call(tt, !0))
              }, !this._instance.sessionManager) throw Mn.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == tB ? void 0 : tB.addEventListener) && Ig(tB, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: tt = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var rt;
            this._sessionRecordingDisposed = !0, null == tB || null === (rt = tB.removeEventListener) || void 0 === rt || rt.call(tB, "visibilitychange", this._onVisibilityChange), tt ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var tt;
            const rt = !!(null === (tt = this._instance.get_property("$session_recording_remote_config")) || void 0 === tt ? void 0 : tt.enabled),
              Bt = !this._config.disable_session_recording,
              kt = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Gr && rt && Bt && !kt
          }
          startIfEnabledOrStop(tt) {
            var rt;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (rt = this._lazyLoadedSessionRecording) || void 0 === rt ? void 0 : rt.isStarted)) return;
            const Bt = !OB(Object.assign) && !OB(Array.from);
            this._isRecordingEnabled && Bt ? (this._lazyLoadAndStart(tt), Mn.info("starting")) : (this._recordingStatus = nn, this.stopRecording())
          }
          _lazyLoadAndStart(tt) {
            var rt, Bt;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Un), (null == YB || null === (rt = YB.__PosthogExtensions__) || void 0 === rt || null === (rt = rt.rrweb) || void 0 === rt ? void 0 : rt.record) && (null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt ? void 0 : Bt.initSessionRecording)) this._onScriptLoaded(tt);
              else {
                var kt, St;
                const rt = this._instance.sessionManager;
                null === (kt = YB.__PosthogExtensions__) || void 0 === kt || null === (St = kt.loadExternalDependency) || void 0 === St || St.call(kt, this._instance, this._scriptName, (Bt => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === rt) return Bt ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Mn.error("could not load recorder", Bt)) : void this._onScriptLoaded(tt);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var tt, rt;
            null === (tt = this._persistFlagsOnSessionListener) || void 0 === tt || tt.call(this), this._persistFlagsOnSessionListener = void 0, null === (rt = this._lazyLoadedSessionRecording) || void 0 === rt || rt.stop()
          }
          _discardRecording() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var rt, Bt;
            null === (rt = this._persistFlagsOnSessionListener) || void 0 === rt || rt.call(this), this._persistFlagsOnSessionListener = void 0, null === (Bt = this._lazyLoadedSessionRecording) || void 0 === Bt || Bt.discard({
              discardProducerEvents: tt
            })
          }
          _resetSampling() {
            var tt, rt;
            null === (tt = this._persistence) || void 0 === tt || tt.unregister("$session_is_sampled"), null === (rt = this._persistence) || void 0 === rt || rt.unregister("$replay_sample_rate")
          }
          _validateSampleRate(tt, rt) {
            if (bB(tt)) return null;
            const Bt = mB(tt) ? tt : parseFloat(tt);
            return "number" != typeof(kt = Bt) || !Number.isFinite(kt) || 0 > kt || kt > 1 ? (Mn.warn(`${rt} must be between 0 and 1. Ignoring invalid value:`, tt), null) : Bt;
            var kt
          }
          _persistRemoteConfig(tt) {
            if (this._persistence) {
              var rt, Bt;
              const kt = this._persistence,
                St = () => {
                  var rt;
                  const Bt = !1 === tt.sessionRecording ? void 0 : tt.sessionRecording,
                    St = this._validateSampleRate(null === (rt = this._config.session_recording) || void 0 === rt ? void 0 : rt.sampleRate, "session_recording.sampleRate"),
                    Nt = this._validateSampleRate(null == Bt ? void 0 : Bt.sampleRate, "remote config sampleRate"),
                    gt = null != St ? St : Nt;
                  bB(gt) && this._resetSampling();
                  const Lt = null == Bt ? void 0 : Bt.minimumDurationMilliseconds;
                  kt.register({
                    [ot]: XS(XS({
                      cache_timestamp: Date.now(),
                      enabled: !!Bt
                    }, Bt), {}, {
                      networkPayloadCapture: XS({
                        capturePerformance: tt.capturePerformance
                      }, null == Bt ? void 0 : Bt.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Bt ? void 0 : Bt.recordCanvas,
                        fps: null == Bt ? void 0 : Bt.canvasFps,
                        quality: null == Bt ? void 0 : Bt.canvasQuality
                      },
                      sampleRate: gt,
                      minimumDurationMilliseconds: OB(Lt) ? null : Lt,
                      endpoint: null == Bt ? void 0 : Bt.endpoint,
                      triggerMatchType: null == Bt ? void 0 : Bt.triggerMatchType,
                      masking: null == Bt ? void 0 : Bt.masking,
                      urlTriggers: null == Bt ? void 0 : Bt.urlTriggers,
                      version: null == Bt ? void 0 : Bt.version,
                      triggerGroups: null == Bt ? void 0 : Bt.triggerGroups
                    })
                  })
                };
              St(), null === (rt = this._persistFlagsOnSessionListener) || void 0 === rt || rt.call(this), this._persistFlagsOnSessionListener = null === (Bt = this._instance.sessionManager) || void 0 === Bt ? void 0 : Bt.onSessionId(St)
            }
          }
          onRemoteConfig(tt) {
            const rt = tt.ok ? tt.config : void 0;
            return rt && "sessionRecording" in rt ? !1 === rt.sessionRecording ? (this._persistRemoteConfig(rt), void this._discardRecording()) : (this._persistRemoteConfig(rt), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Fr]: !0
            }), Mn.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Bt;
            (null === (Bt = this._lazyLoadedSessionRecording) || void 0 === Bt ? void 0 : Bt.log) ? this._lazyLoadedSessionRecording.log(tt, rt): Mn.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var tt, rt;
            const Bt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.get_property(ot);
            return (null == Bt || null === (rt = Bt.scriptConfig) || void 0 === rt ? void 0 : rt.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const tt = this._instance.get_property(ot);
            if (!tt) return !1;
            let rt;
            try {
              rt = "object" == typeof tt ? tt : JSON.parse(tt)
            } catch (tt) {
              return Mn.warn("persisted remote config for session recording is invalid and will be ignored", tt), !1
            }
            return !bB(rt.cache_timestamp) && 36e5 >= Date.now() - rt.cache_timestamp
          }
          _onScriptLoaded(tt) {
            var rt, Bt, kt;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (rt = YB.__PosthogExtensions__) || void 0 === rt ? void 0 : rt.initSessionRecording)) return Mn.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [yr]: !0
              });
              var St;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (St = YB.__PosthogExtensions__) || void 0 === St ? void 0 : St.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Mn.info("persisted remote config is stale, requesting fresh config before starting"), void new uD(this._instance).load()
              }
              this._recordingStatus = Un, null === (Bt = (kt = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Bt || Bt.call(kt, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(tt)
            } else this._recordingStatus = nn
          }
          onRRwebEmit(tt) {
            var rt, Bt;
            null === (rt = this._lazyLoadedSessionRecording) || void 0 === rt || null === (Bt = rt.onRRwebEmit) || void 0 === Bt || Bt.call(rt, tt)
          }
          overrideLinkedFlag() {
            var tt, rt;
            this._lazyLoadedSessionRecording || null === (rt = this._persistence) || void 0 === rt || rt.register({
              $replay_override_linked_flag: !0
            }), null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || tt.overrideLinkedFlag()
          }
          overrideSampling() {
            var tt, rt;
            this._lazyLoadedSessionRecording || null === (rt = this._persistence) || void 0 === rt || rt.register({
              $replay_override_sampling: !0
            }), null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || tt.overrideSampling()
          }
          overrideTrigger(tt) {
            var rt, Bt;
            this._lazyLoadedSessionRecording || null === (Bt = this._persistence) || void 0 === Bt || Bt.register({
              ["url" === tt ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (rt = this._lazyLoadedSessionRecording) || void 0 === rt || rt.overrideTrigger(tt)
          }
          get sdkDebugProperties() {
            var tt;
            const rt = {};
            for (const kt of Wn) {
              var Bt;
              const tt = null === (Bt = this._instance.sessionPersistence) || void 0 === Bt ? void 0 : Bt.get_property(kt);
              OB(tt) || (rt[kt] = tt)
            }
            return XS(XS({}, rt), (null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt ? void 0 : tt.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(tt, rt) {
            var Bt;
            return !!(null === (Bt = this._lazyLoadedSessionRecording) || void 0 === Bt ? void 0 : Bt.tryAddCustomEvent(tt, rt))
          }
          flushBeforeIdentityReset() {
            var tt, rt;
            null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || null === (rt = tt.flushBeforeIdentityReset) || void 0 === rt || rt.call(tt)
          }
        }
      },
      CU = {
        autocapture: class extends tn {
          constructor(tt) {
            super(new rn(tt)), this.instance = tt
          }
        },
        historyAutocapture: class {
          constructor(tt) {
            this._isFlushingPageview = !1, this._instance = tt, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const tt = this._getCaptureOptions();
            return !!(tt.path || tt.search || this._shouldCaptureHashChanges(tt))
          }
          startIfEnabled() {
            this.isEnabled && (Tg.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Tg.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Gr && Gr.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(tt) {
            var rt;
            if (!Gr || (null === (rt = Gr.history[tt]) || void 0 === rt ? void 0 : rt.__posthog_wrapped__)) return;
            const Bt = this;
            Nn(Gr.history, tt, (rt => function(kt, St, Nt) {
              var gt;
              Bt._isUrlChanging(Nt) && Bt._flushPendingPageview(), rt.call(this, kt, St, Nt), Bt._capturePageview(tt, !Bt._isFlushingPageview && "popstate" !== (null == Gr || null === (gt = Gr.event) || void 0 === gt ? void 0 : gt.type))
            }))
          }
          _getCurrentLocation() {
            const tt = null == Gr ? void 0 : Gr.location;
            if (null == tt ? void 0 : tt.pathname) return {
              pathname: tt.pathname,
              search: tt.search,
              hash: tt.hash
            }
          }
          _getCaptureOptions() {
            const tt = this._instance.config.capture_pageview;
            return "history_change" === tt ? {
              path: !0
            } : wB(tt) ? tt : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(tt) {
            const rt = this._getCaptureOptions(),
              Bt = this._lastLocation;
            return !(!Bt || !(rt.path && tt.pathname !== Bt.pathname || rt.search && tt.search !== Bt.search || this._shouldCaptureHashChanges(rt) && tt.hash !== Bt.hash))
          }
          _capturePageview(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              rt || this._flushPendingPageview();
              const Bt = this._getCurrentLocation();
              if (!Bt) return;
              if (this._hasLocationChanged(Bt)) {
                const Bt = () => this._instance.capture(er, {
                  navigation_type: tt
                });
                rt ? (this._pendingPageview = Bt, Promise.resolve().then((() => this._flushPendingPageview()))) : Bt()
              }
              this._lastLocation = Bt
            } catch (rt) {
              Tg.error(`Error capturing ${tt} pageview`, rt)
            }
          }
          _isUrlChanging(tt) {
            var rt, Bt;
            return !(bB(tt) || !Gr) && (null === (rt = uY(String(tt))) || void 0 === rt ? void 0 : rt.href) !== (null === (Bt = Gr.location) || void 0 === Bt ? void 0 : Bt.href)
          }
          _flushPendingPageview() {
            const tt = this._pendingPageview;
            if (tt) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                tt()
              } catch (tt) {
                Tg.error("Error capturing deferred pageview", tt)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const tt = () => {
              this._capturePageview("popstate")
            };
            Ig(Gr, "popstate", tt), this._popstateListener = () => {
              Gr && Gr.removeEventListener("popstate", tt)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const tt = () => {
              this._capturePageview("hashchange")
            };
            Ig(Gr, "hashchange", tt), this._hashchangeListener = () => {
              Gr && Gr.removeEventListener("hashchange", tt)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(tt) {
            var rt;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = tt, this._enabledServerSide = !!(null === (rt = this.instance.persistence) || void 0 === rt ? void 0 : rt.props[Ct]), this.rageclicks = new vx(tt.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let tt = 5e3;
            return wB(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (tt = this._config.capture_heatmaps.flush_interval_milliseconds), tt
          }
          get isEnabled() {
            return bB(this._config.capture_heatmaps) ? bB(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              fn.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var tt;
              clearInterval(null !== (tt = this._flushInterval) && void 0 !== tt ? tt : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const rt = tt.config;
            if (!("heatmaps" in rt)) return;
            const Bt = !!rt.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Ct]: Bt
            }), this._enabledServerSide = Bt, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const tt = this._buffer;
            return this._buffer = void 0, tt
          }
          _onDeadClick(tt) {
            Kn(tt.originalEvent) && this._onClick(tt.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == tB ? void 0 : tB.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Gr && tB && (this._flushHandler = this._flush.bind(this), Ig(Gr, or, this._flushHandler), this._onClickHandler = tt => this._onClick(tt || (null == Gr ? void 0 : Gr.event)), Ig(tB, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = tt => this._onMouseMove(tt || (null == Gr ? void 0 : Gr.event)), Ig(tB, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new wY(this.instance, XY, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Ig(tB, Qt, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var tt;
            Gr && tB && (this._flushHandler && Gr.removeEventListener(or, this._flushHandler), this._onClickHandler && tB.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && tB.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && tB.removeEventListener(Qt, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (tt = this._deadClicksCapture) || void 0 === tt || tt.stop(), this._initialized = !1)
          }
          _getProperties(tt, rt) {
            const Bt = this.instance.scrollManager.scrollY(),
              kt = this.instance.scrollManager.scrollX(),
              St = this.instance.scrollManager.scrollElement(),
              Nt = function(tt, rt, Bt) {
                let kt = tt;
                for (; kt && mL(kt) && !yL(kt, "body");) {
                  if (kt === Bt) return !1;
                  let Lt;
                  try {
                    var St, Nt, gt;
                    Lt = null === (St = null !== (Nt = null === (gt = kt.ownerDocument) || void 0 === gt ? void 0 : gt.defaultView) && void 0 !== Nt ? Nt : Gr) || void 0 === St ? void 0 : St.getComputedStyle(kt).position
                  } catch (tt) {
                    return !1
                  }
                  if (UB(rt, Lt)) return !0;
                  kt = zL(kt)
                }
                return !1
              }(uL(tt), ["fixed", "sticky"], St);
            return {
              x: tt.clientX + (Nt ? 0 : kt),
              y: tt.clientY + (Nt ? 0 : Bt),
              target_fixed: Nt,
              type: rt
            }
          }
          _onClick(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Bt;
            if (bL(tt.target) || !Kn(tt)) return;
            const kt = this._getProperties(tt, rt);
            (null === (Bt = this.rageclicks) || void 0 === Bt ? void 0 : Bt.isRageClick(tt.clientX, tt.clientY, (new Date).getTime())) && BY(uL(tt), this.instance.config.rageclick) && this._capture(XS(XS({}, kt), {}, {
              type: "rageclick"
            })), this._capture(kt)
          }
          _onMouseMove(tt) {
            !bL(tt.target) && Kn(tt) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(tt, "mousemove"))
            }), 500))
          }
          _capture(tt) {
            if (!Gr) return;
            const rt = this._config.disable_capture_url_hashes ? nS(Gr.location.href) : Gr.location.href,
              Bt = this._config.custom_personal_data_properties,
              kt = this._config.mask_personal_data_properties ? [...zY, ...Bt || []] : [],
              St = AY(rt, kt, oY);
            this._buffer = this._buffer || {}, this._buffer[St] || (this._buffer[St] = []), this._buffer[St].push(tt)
          }
          _flush() {
            this._buffer && !hB(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: wY,
        webVitalsAutocapture: class {
          constructor(tt) {
            var rt;
            this._instance = tt, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", XS({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((tt, rt) => XS(XS({}, tt), {}, {
                [`$web_vitals_${rt.name}_event`]: XS({}, rt),
                [`$web_vitals_${rt.name}_value`]: rt.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = tt => {
              var rt;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, bB(null == tt ? void 0 : tt.name) || bB(null == tt ? void 0 : tt.value)) return void Ln.error("Invalid metric received", tt);
              const Bt = "string" == typeof tt.navigationURL ? tt.navigationURL : void 0,
                kt = this._maskedURL(Bt);
              if (OB(kt)) return;
              const St = mB(tt.navigationId) || "string" == typeof tt.navigationId ? `navigation:${tt.navigationId}` : `url:${kt}`;
              if (this._maxAllowedValue && tt.value >= this._maxAllowedValue) return void Ln.error("Ignoring metric with value >= " + this._maxAllowedValue, tt);
              this._buffer.navigationKey !== St && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), OB(this._buffer.navigationKey) && (this._buffer.navigationKey = St, this._buffer.url = kt), this._buffer.firstMetricTimestamp = OB(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Nt = null === (rt = this._instance.sessionManager) || void 0 === rt ? void 0 : rt.checkAndGetSessionAndWindowId(!0),
                gt = XS(XS(XS({}, tt), Bt ? {
                  navigationURL: kt
                } : {}), {}, {
                  $current_url: kt,
                  timestamp: Date.now()
                });
              if (delete gt.entries, wB(tt.attribution) && this.attributionMetrics.indexOf(tt.name) > -1) {
                const rt = {};
                for (const Bt of xn) {
                  const kt = "url" === Bt && "string" == typeof tt.attribution[Bt] ? this._maskedURL(tt.attribution[Bt]) : tt.attribution[Bt];
                  OB(kt) || (rt[Bt] = kt)
                }
                gt.attribution = rt
              } else delete gt.attribution;
              OB(Nt) || (gt.$session_id = Nt.sessionId, gt.$window_id = Nt.windowId), this._buffer.metrics.push(gt), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let tt, rt, Bt, kt, St = !1;
              const Nt = YB.__PosthogExtensions__,
                gt = null == Nt ? void 0 : Nt.postHogWebVitalsCallbacksByFlavor,
                Lt = (null == gt ? void 0 : gt[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && OB(gt) ? null == Nt ? void 0 : Nt.postHogWebVitalsCallbacks : void 0);
              if (!OB(Lt)) {
                const Nt = Lt.withoutAttribution,
                  gt = this.attributionMetrics;
                St = !OB(Nt), tt = gt.indexOf("LCP") > -1 ? Lt.onLCP : (null == Nt ? void 0 : Nt.onLCP) || Lt.onLCP, rt = gt.indexOf("CLS") > -1 ? Lt.onCLS : (null == Nt ? void 0 : Nt.onCLS) || Lt.onCLS, Bt = gt.indexOf("FCP") > -1 ? Lt.onFCP : (null == Nt ? void 0 : Nt.onFCP) || Lt.onFCP, kt = gt.indexOf("INP") > -1 ? Lt.onINP : (null == Nt ? void 0 : Nt.onINP) || Lt.onINP
              }
              if (!(tt && rt && Bt && kt)) return void Ln.error("web vitals callbacks not loaded - not starting");
              const Yt = {
                  reportSoftNavs: this.useSoftNavs
                },
                Dt = St && this.attributionMetrics.indexOf("INP") > -1 ? XS(XS({}, Yt), {}, {
                  includeProcessedEventEntries: !1
                }) : Yt;
              this.allowedMetrics.indexOf("LCP") > -1 && tt(this._addToBuffer.bind(this), Yt), this.allowedMetrics.indexOf("CLS") > -1 && rt(this._addToBuffer.bind(this), Yt), this.allowedMetrics.indexOf("FCP") > -1 && Bt(this._addToBuffer.bind(this), Yt), this.allowedMetrics.indexOf("INP") > -1 && kt(this._addToBuffer.bind(this), Dt), this._initialized = !0
            }, this._enabledServerSide = !!(null === (rt = this._instance.persistence) || void 0 === rt ? void 0 : rt.props[Jt]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var tt, rt;
            const Bt = wB(this._perfConfig) ? null === (tt = this._perfConfig) || void 0 === tt ? void 0 : tt.web_vitals_allowed_metrics : void 0;
            return bB(Bt) ? (null === (rt = this._instance.persistence) || void 0 === rt ? void 0 : rt.props.$web_vitals_allowed_metrics) || Dn : Bt
          }
          get flushToCaptureTimeoutMs() {
            return (wB(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const tt = wB(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return FB(tt) ? tt ? Dn : [] : XB(tt) ? tt : dn
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const tt = wB(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != tt && tt
          }
          get _maxAllowedValue() {
            const tt = wB(this._perfConfig) && mB(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Yn;
            return tt > 0 && 6e4 >= tt ? Yn : tt
          }
          get isEnabled() {
            const tt = null == rB ? void 0 : rB.protocol;
            if ("http:" !== tt && "https:" !== tt) return Ln.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const rt = wB(this._perfConfig) ? this._perfConfig.web_vitals : FB(this._perfConfig) ? this._perfConfig : void 0;
            return FB(rt) ? rt : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Ln.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const rt = tt.config;
            if (!("capturePerformance" in rt)) return;
            const Bt = wB(rt.capturePerformance) && !!rt.capturePerformance.web_vitals,
              kt = wB(rt.capturePerformance) ? rt.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Jt]: Bt
            }), this._instance.persistence.register({
              [lt]: kt
            })), this._enabledServerSide = Bt, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(tt) {
            var rt;
            const Bt = YB.__PosthogExtensions__,
              kt = this._callbackFlavor,
              St = null == Bt ? void 0 : Bt.postHogWebVitalsCallbacksByFlavor;
            (null == St ? void 0 : St[kt]) || "web-vitals" === kt && OB(St) && (null == Bt ? void 0 : Bt.postHogWebVitalsCallbacks) ? tt() : null == Bt || null === (rt = Bt.loadExternalDependency) || void 0 === rt || rt.call(Bt, this._instance, kt, (rt => {
              rt ? Ln.error("failed to load script", rt) : tt()
            }))
          }
          _maskedURL(tt) {
            const rt = tt || (null == Gr ? void 0 : Gr.location.href);
            if (!rt) return void Ln.error("Could not determine current URL");
            const Bt = this._instance.config.disable_capture_url_hashes ? nS(rt) : rt,
              kt = this._instance.config.custom_personal_data_properties,
              St = this._instance.config.mask_personal_data_properties ? [...zY, ...kt || []] : [];
            return AY(Bt, St, oY)
          }
        }
      },
      VU = {
        exceptionObserver: class {
          constructor(tt) {
            var rt;
            this._startCapturing = () => {
              var tt;
              if (!Gr || !this.isEnabled || !(null === (tt = YB.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.errorWrappingFunctions)) return;
              const rt = YB.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Bt = YB.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                kt = YB.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = rt(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Bt(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = kt(this.captureException.bind(this)))
              } catch (tt) {
                Bn.error("failed to start", tt), this._stopCapturing()
              }
            }, this._instance = tt, this._remoteEnabled = !!(null === (rt = this._instance.persistence) || void 0 === rt ? void 0 : rt.props[Vt]), this._rateLimiter = new IB(XS(XS({}, function() {
              let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var rt, Bt, kt, St;
              return {
                refillRate: null !== (rt = null !== (Bt = tt.exceptionRateLimiterRefillRate) && void 0 !== Bt ? Bt : tt.__exceptionRateLimiterRefillRate) && void 0 !== rt ? rt : 1,
                bucketSize: null !== (kt = null !== (St = tt.exceptionRateLimiterBucketSize) && void 0 !== St ? St : tt.__exceptionRateLimiterBucketSize) && void 0 !== kt ? kt : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Bn
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const tt = this._instance.config.capture_exceptions;
            let rt = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return wB(tt) ? rt = XS(XS({}, rt), tt) : (OB(tt) ? this._remoteEnabled : tt) && (rt = XS(XS({}, rt), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), rt
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Bn.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(tt) {
            var rt, Bt, kt;
            (null === (rt = YB.__PosthogExtensions__) || void 0 === rt ? void 0 : rt.errorWrappingFunctions) ? tt(): null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (kt = Bt.loadExternalDependency) || void 0 === kt || kt.call(Bt, this._instance, "exception-autocapture", (rt => {
              if (rt) return Bn.error("failed to load script", rt);
              tt()
            }))
          }
          _stopCapturing() {
            var tt, rt, Bt;
            null === (tt = this._unwrapOnError) || void 0 === tt || tt.call(this), this._unwrapOnError = void 0, null === (rt = this._unwrapUnhandledRejection) || void 0 === rt || rt.call(this), this._unwrapUnhandledRejection = void 0, null === (Bt = this._unwrapConsoleError) || void 0 === Bt || Bt.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const rt = tt.config;
            "autocaptureExceptions" in rt && (this._remoteEnabled = !!rt.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Vt]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(tt) {
            try {
              var rt, Bt, kt;
              const St = null !== (rt = null == tt || null === (Bt = tt.$exception_list) || void 0 === Bt || null === (Bt = Bt[0]) || void 0 === Bt ? void 0 : Bt.type) && void 0 !== rt ? rt : "Exception";
              if (this._rateLimiter.consumeRateLimit(St)) return void Bn.info("Skipping exception capture because of client rate limiting.", {
                exception: St
              });
              null === (kt = this._instance.exceptions) || void 0 === kt || kt.sendExceptionEvent(tt)
            } catch (tt) {}
          }
        },
        exceptions: class {
          constructor(tt) {
            var rt, Bt;
            this._suppressionRules = [], this._errorPropertiesBuilder = new cS([new IS, new gN, new RS, new GS, new SN, new kN, new tN, new NN], function(tt) {
              for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
              return function(rt) {
                let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const St = [],
                  Nt = rt.split("\n"),
                  gt = Math.min(Nt.length, kt + 1e3),
                  Lt = [];
                for (let dt = kt; gt > dt; dt++) {
                  const rt = Nt[dt];
                  if (rt.length > 1024) continue;
                  const kt = AS.test(rt) ? rt.replace(AS, "$1") : rt;
                  if (!kt.match(/\S*Error: /)) {
                    for (const rt of Bt) {
                      const Bt = rt(kt, tt);
                      if (Bt) {
                        St.push(Bt);
                        const tt = zS(St);
                        if (tt) {
                          for (let rt = Lt.length - 1; rt >= 0; rt--) {
                            const Bt = Lt[rt];
                            if (tt.start >= Bt.start + Bt.length) break;
                            Lt.pop()
                          }
                          Lt.push(tt)
                        }
                        break
                      }
                    }
                    if (HS(St, Lt) >= 50) break
                  }
                }
                const Yt = [...Lt].sort(((tt, rt) => rt.start - tt.start)),
                  Dt = Yt[Yt.length - 1];
                if (Dt) {
                  const tt = oS(St, Dt);
                  St.splice(Dt.start - tt, tt);
                  for (const rt of Yt) rt.start -= tt
                }
                for (const tt of Yt) lS(St, tt);
                return Lt.some((tt => 0 === tt.start && St.length === tt.length)) && function(tt) {
                    const rt = tt.map((tt => `${tt.function}|${tt.filename}|${tt.lineno}|${tt.colno}|${tt.module}`));
                    let Bt = 0;
                    for (let kt = 1; rt.length > kt; kt++) vS(rt, kt, Bt) && (Bt = kt);
                    tt.push(...tt.splice(0, Bt))
                  }(St),
                  function(tt) {
                    if (!tt.length) return [];
                    const rt = Array.from(tt);
                    return rt.reverse(), rt.slice(0, 50).map((tt => {
                      return XS(XS({}, tt), {}, {
                        filename: tt.filename || (Bt = rt, Bt[Bt.length - 1] || {}).filename,
                        function: tt.function || "?"
                      });
                      var Bt
                    }))
                  }(St)
              }
            }("web:javascript", VS, JS)), this._instance = tt, this._suppressionRules = null !== (rt = null === (Bt = this._instance.persistence) || void 0 === Bt ? void 0 : Bt.get_property("$error_tracking_suppression_rules")) && void 0 !== rt ? rt : [], this._exceptionStepsConfig = xN(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new nN(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = xN(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(tt) {
            var rt, Bt, kt;
            if (!tt.ok) return;
            const St = tt.config;
            if (!("errorTracking" in St)) return;
            const Nt = null !== (rt = null === (Bt = St.errorTracking) || void 0 === Bt ? void 0 : Bt.suppressionRules) && void 0 !== rt ? rt : [],
              gt = null === (kt = St.errorTracking) || void 0 === kt ? void 0 : kt.captureExtensionExceptions;
            this._suppressionRules = Nt, this._instance.persistence && this._instance.persistence.register({
              [Tt]: this._suppressionRules,
              [ut]: gt
            })
          }
          get _captureExtensionExceptions() {
            var tt;
            const rt = !!this._instance.get_property(ut),
              Bt = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (tt = null != Bt ? Bt : rt) && void 0 !== tt && tt
          }
          buildProperties(tt, rt) {
            return this._errorPropertiesBuilder.buildFromUnknown(tt, {
              syntheticException: null == rt ? void 0 : rt.syntheticException,
              mechanism: {
                handled: null == rt ? void 0 : rt.handled
              }
            })
          }
          addExceptionStep(tt, rt) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!jB(tt) || 0 === tt.trim().length) return void En.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Bt,
                droppedKeys: kt
              } = function(tt) {
                if (!tt) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const rt = [];
                return {
                  sanitizedProperties: Object.keys(tt).reduce(((Bt, kt) => DN.has(kt) ? (rt.push(kt), Bt) : (Bt[kt] = tt[kt], Bt)), {}),
                  droppedKeys: rt
                }
              }(this._coerceExceptionStepProperties(rt));
              kt.length > 0 && En.warn("Ignoring reserved exception step fields", {
                droppedKeys: kt
              }), this._exceptionStepsBuffer.add(XS({
                [LN]: tt,
                [YN]: (new Date).toISOString()
              }, Bt))
            } catch (tt) {
              En.error("Failed to add exception step. Ignoring breadcrumb.", tt)
            }
          }
          sendExceptionEvent(tt) {
            try {
              const rt = tt.$exception_list;
              if (this._isExceptionList(rt)) {
                if (this._matchesSuppressionRule(rt)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void En.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(rt)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void En.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(rt)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void En.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(rt)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void En.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Bt = this._exceptionStepsConfig.enabled && bB(tt.$exception_steps) ? this._addBufferedExceptionSteps(tt) : tt,
                kt = function() {
                  if ("u" > typeof process) {
                    var tt;
                    const rt = null === (tt = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === tt ? void 0 : tt.trim();
                    if (rt) return rt
                  }
                  const rt = globalThis._posthogReleaseId;
                  return "string" == typeof rt && rt.length > 0 ? rt : void 0
                }();
              kt && (Bt.$release_id = kt);
              try {
                const tt = this._instance.capture("$exception", Bt, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return tt && this._exceptionStepsBuffer.clear(), tt
              } catch (tt) {
                return Rn(tt) || En.error("Failed to capture exception event. Dropping this exception.", tt), void this._exceptionStepsBuffer.clear()
              }
            } catch (tt) {
              return void(Rn(tt) || En.error("Failed to process exception event. Ignoring this exception.", tt))
            }
          }
          _addBufferedExceptionSteps(tt) {
            try {
              const rt = this._exceptionStepsBuffer.getAttachable();
              return 0 === rt.length ? tt : XS(XS({}, tt), {}, {
                $exception_steps: rt
              })
            } catch (St) {
              return En.error("Failed to read buffered exception steps. Capturing exception without steps.", St), tt
            }
          }
          _addDroppedExceptionStep(tt) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [LN]: tt,
              [YN]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(tt) {
            return wB(tt) ? XS({}, tt) : {}
          }
          _getExceptionStepsConfig() {
            var tt, rt;
            return null !== (tt = null === (rt = this._instance.config.error_tracking) || void 0 === rt ? void 0 : rt.exception_steps) && void 0 !== tt ? tt : {}
          }
          _matchesSuppressionRule(tt) {
            if (0 === tt.length) return !1;
            try {
              const rt = tt.reduce(((tt, rt) => {
                let {
                  type: Bt,
                  value: kt
                } = rt;
                return jB(Bt) && Bt.length > 0 && tt.$exception_types.push(Bt), jB(kt) && kt.length > 0 && tt.$exception_values.push(kt), tt
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((tt => {
                const Bt = tt.values.map((tt => {
                  const Bt = Nx[tt.operator],
                    kt = rt[tt.key];
                  if (!Bt || !kt) return !1;
                  const St = XB(tt.value) ? tt.value : [tt.value];
                  return St.length > 0 && Bt(St, kt)
                }));
                return "OR" === tt.type ? Bt.some(Boolean) : Bt.every(Boolean)
              }))
            } catch (tt) {
              return En.warn("Failed to evaluate suppression rules. Capturing the exception.", tt), !1
            }
          }
          _isExtensionException(tt) {
            const rt = tt.flatMap((tt => {
                var rt, Bt;
                return null !== (rt = null === (Bt = tt.stacktrace) || void 0 === Bt ? void 0 : Bt.frames) && void 0 !== rt ? rt : []
              })),
              Bt = rt.filter((tt => {
                let {
                  filename: rt
                } = tt;
                return !!rt && BU.some((tt => rt.startsWith(tt)))
              }));
            return 0 !== Bt.length && (!Bt.every((tt => {
              let {
                filename: rt
              } = tt;
              return !!rt && rt.startsWith(tU)
            })) || tt.some((tt => {
              let {
                type: rt,
                value: Bt
              } = tt;
              return "NoResponse" === rt || jB(Bt) && rU.some((tt => {
                let {
                  value: rt,
                  exact: kt
                } = tt;
                return kt ? Bt === rt : Bt.includes(rt)
              }))
            })) && !rt.some((tt => {
              let {
                in_app: rt,
                filename: Bt
              } = tt;
              return rt && !(null == Bt ? void 0 : Bt.startsWith(tU))
            })))
          }
          _isInjectedBrowserScriptException(tt) {
            return tt.some((tt => {
              let {
                value: rt
              } = tt;
              return jB(rt) && kU.some((tt => rt.includes(tt)))
            }))
          }
          _isPostHogException(tt) {
            if (tt.length > 0) {
              var rt, Bt, kt, St;
              const Nt = null !== (rt = null === (Bt = tt[0].stacktrace) || void 0 === Bt ? void 0 : Bt.frames) && void 0 !== rt ? rt : [],
                gt = Nt[Nt.length - 1];
              return null !== (kt = null == gt || null === (St = gt.filename) || void 0 === St ? void 0 : St.includes("posthog.com/static")) && void 0 !== kt && kt
            }
            return !1
          }
          _isExceptionList(tt) {
            return !bB(tt) && XB(tt)
          }
        }
      },
      TU = XS({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(tt) {
            this._productTourManager = null, this._cachedTours = null, this._instance = tt
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const rt = tt.config;
            if ("productTours" in rt) {
              var Bt, kt;
              if (this._persistence && this._persistence.register({
                  [qt]: !!rt.productTours
                }), !Xn(this._instance)) return !this._productTourManager && bB(null === (Bt = this._persistence) || void 0 === Bt ? void 0 : Bt.props.ph_product_tours) || Zn.info("product tours disabled; stopping and clearing cached tours"), null === (kt = this._productTourManager) || void 0 === kt || kt.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Xn(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(tt) {
            var rt, Bt, kt;
            (null === (rt = YB.__PosthogExtensions__) || void 0 === rt ? void 0 : rt.generateProductTours) ? tt(): null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (kt = Bt.loadExternalDependency) || void 0 === kt || kt.call(Bt, this._instance, "product-tours", (rt => {
              rt ? Zn.error("Could not load product tours script", rt) : tt()
            }))
          }
          _startProductTours() {
            var tt;
            !this._productTourManager && (null === (tt = YB.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.generateProductTours) && (this._productTourManager = YB.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (XB(this._cachedTours) && !rt) return void tt(this._cachedTours, {
              isLoaded: !0
            });
            const Bt = this._persistence;
            if (Bt) {
              const kt = Bt.props[nr];
              if (XB(kt) && !rt) return this._cachedTours = kt, void tt(kt, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: rt => {
                if (!Xn(this._instance)) return void tt([], {
                  isLoaded: !0
                });
                const kt = rt.statusCode;
                if (200 !== kt || !rt.json) {
                  const Bt = `Product Tours API could not be loaded, status: ${kt}`;
                  return 0 === kt ? rt.error || Zn.warn(Bt) : Zn.error(Bt), void tt([], {
                    isLoaded: !1,
                    error: Bt
                  })
                }
                const St = XB(rt.json.product_tours) ? rt.json.product_tours : [];
                this._cachedTours = St, Bt && Bt.register({
                  [nr]: St
                }), tt(St, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(tt) {
            bB(this._productTourManager) ? tt([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(tt)
          }
          showProductTour(tt) {
            var rt;
            null === (rt = this._productTourManager) || void 0 === rt || rt.showTourById(tt)
          }
          previewTour(tt) {
            this._productTourManager ? this._productTourManager.previewTour(tt) : this._loadScript((() => {
              var rt;
              this._startProductTours(), null === (rt = this._productTourManager) || void 0 === rt || rt.previewTour(tt)
            }))
          }
          dismissProductTour() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.nextStep()
          }
          previousStep() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.previousStep()
          }
          clearCache() {
            var tt;
            this._cachedTours = null, null === (tt = this._persistence) || void 0 === tt || tt.unregister("ph_product_tours")
          }
          resetTour(tt) {
            var rt;
            null === (rt = this._productTourManager) || void 0 === rt || rt.resetTour(tt)
          }
          resetAllTours() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.resetAllTours()
          }
          cancelPendingTour(tt) {
            var rt;
            null === (rt = this._productTourManager) || void 0 === rt || rt.cancelPendingTour(tt)
          }
        }
      }, aU),
      uU = {
        siteApps: class {
          constructor(tt) {
            this._instance = tt, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(tt, rt) {
            if (!rt) return;
            const Bt = this.globalsForEvent(rt);
            this._bufferedInvocations.push(Bt), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var tt;
            return null === (tt = YB._POSTHOG_REMOTE_CONFIG) || void 0 === tt || null === (tt = tt[this._instance.config.token]) || void 0 === tt ? void 0 : tt.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const tt = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                tt(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(tt) {
            var rt, Bt, kt, St, Nt, gt, Lt;
            if (!tt) throw new Error("Event payload is required");
            const Yt = {},
              Dt = this._instance.get_property("$groups") || [],
              dt = this._instance.get_property("$stored_group_properties") || {};
            for (const [Ut, Mt] of Object.entries(dt)) Yt[Ut] = {
              id: Dt[Ut],
              type: Ut,
              properties: Mt
            };
            const {
              $set_once: xt,
              $set: nt
            } = tt;
            return {
              event: XS(XS({}, cN(tt, Qn)), {}, {
                properties: XS(XS(XS({}, tt.properties), nt ? {
                  $set: XS(XS({}, null !== (rt = null === (Bt = tt.properties) || void 0 === Bt ? void 0 : Bt.$set) && void 0 !== rt ? rt : {}), nt)
                } : {}), xt ? {
                  $set_once: XS(XS({}, null !== (kt = null === (St = tt.properties) || void 0 === St ? void 0 : St.$set_once) && void 0 !== kt ? kt : {}), xt)
                } : {}),
                elements_chain: null !== (Nt = null === (gt = tt.properties) || void 0 === gt ? void 0 : gt.$elements_chain) && void 0 !== Nt ? Nt : "",
                distinct_id: null === (Lt = tt.properties) || void 0 === Lt ? void 0 : Lt.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Yt
            }
          }
          _prepareElementForSiteApp(tt) {
            var rt;
            const Bt = null === (rt = tt.tagName) || void 0 === rt ? void 0 : rt.toLowerCase();
            return "style" === Bt && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(tt) || (wn.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Bt && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(tt) || (wn.error("prepare_external_dependency_script returned null"), null) : tt
          }
          _patchSiteAppElementInsertionMethods() {
            var tt, rt, Bt, kt, St, Nt, gt, Lt;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Yt = null == tB ? void 0 : tB.defaultView,
              Dt = null == Yt || null === (tt = Yt.Node) || void 0 === tt ? void 0 : tt.prototype;
            if (!Yt || !Dt) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const dt = [],
              xt = this,
              nt = new WeakSet,
              Ut = (tt, rt, Bt) => {
                if (!(null == tt ? void 0 : tt[rt])) return;
                const kt = tt[rt];
                tt[rt] = Bt(kt), dt.push((() => {
                  tt[rt] = kt
                }))
              },
              Mt = tt => {
                if (nt.has(tt)) return tt;
                const rt = xt._prepareElementForSiteApp(tt);
                return rt && nt.add(rt), rt
              },
              it = tt => tt.map((tt => "string" == typeof tt ? tt : Mt(tt))).filter((tt => !cB(tt)));
            return Ut(Dt, "appendChild", (tt => function(rt) {
              const Bt = Mt(rt);
              return Bt ? tt.call(this, Bt) : rt
            })), Ut(Dt, "insertBefore", (tt => function(rt, Bt) {
              const kt = Mt(rt);
              return kt ? tt.call(this, kt, Bt) : rt
            })), Ut(Dt, "replaceChild", (tt => function(rt, Bt) {
              const kt = Mt(rt);
              return kt ? tt.call(this, kt, Bt) : Bt
            })), [null === (rt = Yt.Element) || void 0 === rt ? void 0 : rt.prototype, null === (Bt = Yt.Document) || void 0 === Bt ? void 0 : Bt.prototype, null === (kt = Yt.DocumentFragment) || void 0 === kt ? void 0 : kt.prototype].forEach((tt => {
              Ut(tt, "append", (tt => function() {
                for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
                return tt.apply(this, it(Bt))
              })), Ut(tt, "prepend", (tt => function() {
                for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
                return tt.apply(this, it(Bt))
              }))
            })), [null === (St = Yt.Element) || void 0 === St ? void 0 : St.prototype, null === (Nt = Yt.CharacterData) || void 0 === Nt ? void 0 : Nt.prototype, null === (gt = Yt.DocumentType) || void 0 === gt ? void 0 : gt.prototype].forEach((tt => {
              Ut(tt, "before", (tt => function() {
                for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
                return tt.apply(this, it(Bt))
              })), Ut(tt, "after", (tt => function() {
                for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
                return tt.apply(this, it(Bt))
              })), Ut(tt, "replaceWith", (tt => function() {
                for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
                const St = it(Bt);
                return Bt.length && !St.length ? void 0 : tt.apply(this, St)
              }))
            })), Ut(null === (Lt = Yt.Element) || void 0 === Lt ? void 0 : Lt.prototype, "insertAdjacentElement", (tt => function(rt, Bt) {
              const kt = Mt(Bt);
              return kt ? tt.call(this, rt, kt) : null
            })), this._restoreSiteAppElementPatches = () => {
              dt.forEach((tt => tt())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let tt = !1;
            return () => {
              var rt;
              tt || (tt = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (rt = this._restoreSiteAppElementPatches) || void 0 === rt || rt.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(tt) {
            let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Bt = this._patchSiteAppElementInsertionMethods();
            try {
              const kt = tt(Bt);
              return rt && Bt(), kt
            } catch (tt) {
              throw Bt(), tt
            }
          }
          setupSiteApp(tt) {
            const rt = this.apps[tt.id],
              Bt = () => {
                var Bt;
                !rt.errored && this._bufferedInvocations.length && (wn.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${tt.id}`), this._bufferedInvocations.forEach((tt => this._runWithPreparedSiteAppElements((() => {
                  var Bt;
                  return null === (Bt = rt.processEvent) || void 0 === Bt ? void 0 : Bt.call(rt, tt)
                })))), rt.processedBuffer = !0), Object.values(this.apps).every((tt => tt.processedBuffer || tt.errored)) && (null === (Bt = this._stopBuffering) || void 0 === Bt || Bt.call(this))
              };
            let kt = !1;
            const St = St => {
              rt.errored = !St, rt.loaded = !0, wn.info(`Site app with id ${tt.id} ${St?"loaded":"errored"}`), kt && Bt()
            };
            try {
              const {
                processEvent: Bt
              } = this._runWithPreparedSiteAppElements((rt => tt.init({
                posthog: this._instance,
                callback(tt) {
                  rt(), St(tt)
                }
              })), !1);
              Bt && (rt.processEvent = Bt), kt = !0
            } catch (rt) {
              wn.error(hn + tt.id, rt), St(!1)
            }
            if (kt && rt.loaded) try {
              Bt()
            } catch (Bt) {
              wn.error(`Error while processing buffered events PostHog app with config id ${tt.id}`, Bt), rt.errored = !0
            }
          }
          _setupSiteApps() {
            const tt = this.siteAppLoaders || [];
            for (const rt of tt) this.apps[rt.id] = {
              id: rt.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const rt of tt) this.setupSiteApp(rt)
          }
          _onCapturedEvent(tt) {
            if (0 === Object.keys(this.apps).length) return;
            const rt = this.globalsForEvent(tt);
            for (const Bt of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var tt;
                return null === (tt = Bt.processEvent) || void 0 === tt ? void 0 : tt.call(Bt, rt)
              }))
            } catch (rt) {
              wn.error(`Error while processing event ${tt.event} for site app ${Bt.id}`, rt)
            }
          }
          onRemoteConfig(tt) {
            var rt, Bt, kt;
            if (null === (rt = this.siteAppLoaders) || void 0 === rt ? void 0 : rt.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (tt => this._onCapturedEvent(tt)))) : void wn.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Bt = this._stopBuffering) || void 0 === Bt || Bt.call(this), !tt.ok) return;
            const St = tt.config;
            if (null === (kt = St.siteApps) || void 0 === kt ? void 0 : kt.length)
              if (this.isEnabled)
                for (const {
                    id: Lt,
                    url: Yt
                  }
                  of St.siteApps) {
                  var Nt, gt;
                  YB[`__$$ph_site_app_${Lt}`] = this._instance, null === (Nt = YB.__PosthogExtensions__) || void 0 === Nt || null === (gt = Nt.loadSiteApp) || void 0 === gt || gt.call(Nt, this._instance, Yt, (tt => {
                    if (tt) return wn.error(hn + Lt, tt)
                  }))
                } else wn.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      JU = {
        tracingHeaders: class {
          constructor(tt) {
            this._instance = tt, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const tt = this._syncHostnamesForPatch();
              var rt, Bt;
              tt ? (OB(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (rt = YB.__PosthogExtensions__) || void 0 === rt || null === (rt = rt.tracingHeadersPatchFns) || void 0 === rt ? void 0 : rt._patchXHR(tt, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), OB(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (Bt = Bt.tracingHeadersPatchFns) || void 0 === Bt ? void 0 : Bt._patchFetch(tt, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(tt) {
            var rt, Bt, kt;
            (null === (rt = YB.__PosthogExtensions__) || void 0 === rt ? void 0 : rt.tracingHeadersPatchFns) ? tt(): null === (Bt = YB.__PosthogExtensions__) || void 0 === Bt || null === (kt = Bt.loadExternalDependency) || void 0 === kt || kt.call(Bt, this._instance, "tracing-headers", (rt => {
              if (rt) return gn.error("failed to load script", rt);
              tt()
            }))
          }
          _getConfiguredHostnames() {
            var tt, rt;
            return null !== (tt = null !== (rt = this._instance.config.tracing_headers) && void 0 !== rt ? rt : this._instance.config.addTracingHeaders) && void 0 !== tt ? tt : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const tt = this._getConfiguredHostnames();
            return XB(tt) ? (XB(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...tt) : this._hostnamesForPatch = [...tt], tt.length > 0 ? this._hostnamesForPatch : void 0) : (XB(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = tt || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var tt, rt;
            null === (tt = this._restoreXHRPatch) || void 0 === tt || tt.call(this), null === (rt = this._restoreFetchPatch) || void 0 === rt || rt.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      AU = XS({
        surveys: class extends cn {
          constructor(tt) {
            var rt;
            super(new an(tt), (rt = tt, {
              get projectToken() {
                return rt.config.token
              },
              kv: new pn(rt)
            })), this._instance = tt
          }
          _sendSurveysRequest(tt, rt) {
            const Bt = rt.query ? jd(tt, rt.query) : tt;
            return new Promise((tt => {
              var kt;
              this._instance._send_request({
                method: rt.method,
                url: this._instance.requestRouter.endpointFor(null !== (kt = rt.target) && void 0 !== kt ? kt : "api", Bt),
                data: rt.body,
                headers: rt.headers,
                timeout: rt.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: rt.transport,
                compression: rt.compression,
                timestampMode: rt.sentAt,
                callback: tt
              })
            }))
          }
        }
      }, aU),
      qU = {
        toolbar: class {
          constructor(tt) {
            this.instance = tt
          }
          _setToolbarState(tt) {
            YB.ph_toolbar_state = tt
          }
          _getToolbarState() {
            var tt;
            return null !== (tt = YB.ph_toolbar_state) && void 0 !== tt ? tt : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var kt, St;
            if (Gg(this.instance.config)) return !1;
            if (!Gr || !tB) return !1;
            tt = null !== (kt = tt) && void 0 !== kt ? kt : Gr.location, Bt = null !== (St = Bt) && void 0 !== St ? St : Gr.history;
            try {
              if (!rt) {
                try {
                  Gr.localStorage.setItem("test", "test"), Gr.localStorage.removeItem("test")
                } catch (tt) {
                  return !1
                }
                rt = null == Gr ? void 0 : Gr.localStorage
              }
              const kt = sn || qY(tt.hash, "__posthog") || qY(tt.hash, "state");
              let St;
              const Nt = kt ? US((() => JSON.parse(atob(decodeURIComponent(kt))))) || US((() => JSON.parse(decodeURIComponent(kt)))) : null;
              return Nt && "ph_authorize" === Nt.action ? (St = Nt, St.source = "url", St && Object.keys(St).length > 0 && (Nt.desiredHash ? tt.hash = Nt.desiredHash : Bt ? Bt.replaceState(Bt.state, "", tt.pathname + tt.search) : tt.hash = "")) : (St = JSON.parse(rt.getItem(Cn) || "{}"), St.source = "localstorage", delete St.userIntent), !(!St.token || this.instance.config.token !== St.token || (this.loadToolbar(St), 0))
            } catch (tt) {
              return !1
            }
          }
          _callLoadToolbar(tt) {
            const rt = YB.ph_load_toolbar || YB.ph_load_editor;
            !bB(rt) && QB(rt) ? rt(tt, this.instance) : Vn.warn("No toolbar load function found")
          }
          loadToolbar(tt) {
            const rt = !!(null == tB ? void 0 : tB.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Gr || rt) return !1;
            const Bt = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              kt = XS(XS({
                token: this.instance.config.token
              }, tt), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Bt ? {
                instrument: !1
              } : {});
            if (Gr.localStorage.setItem(Cn, JSON.stringify(XS(XS({}, kt), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(kt);
            else if (0 === this._getToolbarState()) {
              var St, Nt;
              this._setToolbarState(1), null === (St = YB.__PosthogExtensions__) || void 0 === St || null === (Nt = St.loadExternalDependency) || void 0 === Nt || Nt.call(St, this.instance, "toolbar", (tt => {
                if (tt) return Vn.error("[Toolbar] Failed to load", tt), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(kt)
              })), Ig(Gr, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(kt)
              }))
            }
            return !0
          }
          _loadEditor(tt) {
            return this.loadToolbar(tt)
          }
          maybeLoadEditor() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(tt, rt, Bt)
          }
        }
      },
      zU = XS({
        experiments: class tt {
          get _config() {
            return this._instance.config
          }
          constructor(rt) {
            var Bt = this;
            this._instance = rt, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Bt.getWebExperiments((rt => {
                tt._logInfo("retrieved web experiments from the server"), Bt._flagToExperiments = new Map, rt.forEach((rt => {
                  if (rt.feature_flag_key) {
                    var kt;
                    Bt._flagToExperiments && (tt._logInfo("setting flag key ", rt.feature_flag_key, " to web experiment ", rt), null === (kt = Bt._flagToExperiments) || void 0 === kt || kt.set(rt.feature_flag_key, rt));
                    const St = Bt._instance.getFeatureFlag(rt.feature_flag_key);
                    jB(St) && rt.variants[St] && Bt._applyTransforms(rt.name, St, rt.variants[St].transforms)
                  } else if (rt.variants)
                    for (const St in rt.variants) {
                      const kt = rt.variants[St];
                      tt._matchesTestVariant(kt, Bt._instance) && Bt._applyTransforms(rt.name, St, kt.transforms)
                    }
                }))
              }), rt)
            }, this._instance.onFeatureFlags((tt => {
              this.onFeatureFlags(tt)
            }))
          }
          initialize() {}
          onFeatureFlags(rt) {
            if (this._is_bot()) tt._logInfo(SU);
            else if (!this._config.disable_web_experiments) {
              if (bB(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              tt._logInfo("applying feature flags", rt), rt.forEach((tt => {
                var rt;
                if (this._flagToExperiments && (null === (rt = this._flagToExperiments) || void 0 === rt ? void 0 : rt.has(tt))) {
                  var Bt;
                  const rt = this._instance.getFeatureFlag(tt),
                    kt = null === (Bt = this._flagToExperiments) || void 0 === Bt ? void 0 : Bt.get(tt);
                  rt && (null == kt ? void 0 : kt.variants[rt]) && this._applyTransforms(kt.name, rt, kt.variants[rt].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const rt = tt.getWindowLocation();
            if (null == rt ? void 0 : rt.search) {
              const Bt = JY(null == rt ? void 0 : rt.search, "__experiment_id"),
                kt = JY(null == rt ? void 0 : rt.search, "__experiment_variant");
              Bt && kt && (tt._logInfo(`previewing web experiments ${Bt} && ${kt}`), this.getWebExperiments((tt => {
                this._showPreviewWebExperiment(parseInt(Bt), kt, tt)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(tt, rt, Bt) {
            if (this._config.disable_web_experiments && !Bt) return tt([]);
            const kt = this._instance.get_property("$web_experiments");
            if (kt && !rt) return tt(kt);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: rt => tt(200 === rt.statusCode && rt.json && rt.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(rt, Bt, kt) {
            const St = kt.filter((tt => tt.id === rt));
            St && St.length > 0 && (tt._logInfo(`Previewing web experiment [${St[0].name}] with variant [${Bt}]`), this._applyTransforms(St[0].name, Bt, St[0].variants[Bt].transforms))
          }
          static _matchesTestVariant(rt, Bt) {
            return !bB(rt.conditions) && tt._matchUrlConditions(rt, Bt) && tt._matchUTMConditions(rt)
          }
          static _matchUrlConditions(rt, Bt) {
            var kt;
            if (bB(rt.conditions) || bB(null === (kt = rt.conditions) || void 0 === kt ? void 0 : kt.url)) return !0;
            const St = tt.getWindowLocation();
            if (St) {
              var Nt, gt, Lt;
              const tt = cL(Bt, St.href);
              return !(null === (Nt = rt.conditions) || void 0 === Nt ? void 0 : Nt.url) || NU[null !== (gt = null === (Lt = rt.conditions) || void 0 === Lt ? void 0 : Lt.urlMatchType) && void 0 !== gt ? gt : "icontains"](rt.conditions.url, tt)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Gr ? void 0 : Gr.location
          }
          static _matchUTMConditions(tt) {
            var rt;
            if (bB(tt.conditions) || bB(null === (rt = tt.conditions) || void 0 === rt ? void 0 : rt.utm)) return !0;
            const Bt = HY();
            if (Bt.utm_source) {
              var kt, St, Nt, gt, Lt, Yt, Dt, dt;
              const rt = !(null === (kt = tt.conditions) || void 0 === kt || null === (kt = kt.utm) || void 0 === kt ? void 0 : kt.utm_campaign) || (null === (St = tt.conditions) || void 0 === St || null === (St = St.utm) || void 0 === St ? void 0 : St.utm_campaign) == Bt.utm_campaign,
                xt = !(null === (Nt = tt.conditions) || void 0 === Nt || null === (Nt = Nt.utm) || void 0 === Nt ? void 0 : Nt.utm_source) || (null === (gt = tt.conditions) || void 0 === gt || null === (gt = gt.utm) || void 0 === gt ? void 0 : gt.utm_source) == Bt.utm_source,
                nt = !(null === (Lt = tt.conditions) || void 0 === Lt || null === (Lt = Lt.utm) || void 0 === Lt ? void 0 : Lt.utm_medium) || (null === (Yt = tt.conditions) || void 0 === Yt || null === (Yt = Yt.utm) || void 0 === Yt ? void 0 : Yt.utm_medium) == Bt.utm_medium,
                Ut = !(null === (Dt = tt.conditions) || void 0 === Dt || null === (Dt = Dt.utm) || void 0 === Dt ? void 0 : Dt.utm_term) || (null === (dt = tt.conditions) || void 0 === dt || null === (dt = dt.utm) || void 0 === dt ? void 0 : dt.utm_term) == Bt.utm_term;
              return rt && nt && Ut && xt
            }
            return !1
          }
          static _logInfo(tt) {
            for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
            Tg.info(`[WebExperiments] ${tt}`, Bt)
          }
          _applyTransforms(rt, Bt, kt) {
            this._is_bot() ? tt._logInfo(SU) : "control" !== Bt ? kt.forEach((kt => {
              if (kt.selector) {
                var St;
                tt._logInfo(`applying transform of variant ${Bt} for experiment ${rt} `, kt);
                const Nt = null === (St = document) || void 0 === St ? void 0 : St.querySelectorAll(kt.selector);
                null == Nt || Nt.forEach((tt => {
                  const rt = tt;
                  kt.html && (rt.innerHTML = kt.html), kt.css && rt.setAttribute("style", kt.css)
                }))
              }
            })) : tt._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Er && this._instance ? Ed(Er, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, aU),
      lU = {
        conversations: class {
          constructor(tt) {
            this._instance = tt, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(tt) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = tt.ok, !tt.ok) return;
            const rt = tt.config.conversations;
            bB(rt) || (FB(rt) ? this._isConversationsEnabled = rt : (this._isConversationsEnabled = rt.enabled, this._remoteConfig = rt), this.loadIfEnabled())
          }
          reset() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Gg(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const tt = null == YB ? void 0 : YB.__PosthogExtensions__;
            if (tt && !OB(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const rt = tt.initConversations;
                  if (rt) return this._completeInitialization(rt), void(this._isInitializing = !1);
                  const Bt = tt.loadExternalDependency;
                  if (!Bt) return void this._handleLoadError(Ar);
                  Bt(this._instance, "conversations", (rt => {
                    rt || !tt.initConversations ? this._handleLoadError("Could not load conversations script", rt) : this._completeInitialization(tt.initConversations), this._isInitializing = !1
                  }))
                } catch (tt) {
                  this._handleLoadError("Error initializing conversations", tt), this._isInitializing = !1
                }
              } else gU.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(tt) {
            if (this._remoteConfig) try {
              this._conversationsManager = tt(this._remoteConfig, this._instance), this._loadFailed = !1, gU.info("Conversations loaded successfully")
            } catch (tt) {
              this._handleLoadError("Error completing conversations initialization", tt)
            } else gU.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(tt, rt) {
            gU.error(tt, rt), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : gU.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !cB(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Gg(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : OB(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? bB(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == YB ? void 0 : YB.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var tt, rt;
            return null !== (tt = null === (rt = this._conversationsManager) || void 0 === rt ? void 0 : rt.isVisible()) && void 0 !== tt && tt
          }
          sendMessage(tt, rt, Bt) {
            var kt = this;
            return lB((function*() {
              return kt._conversationsManager ? kt._conversationsManager.sendMessage(tt, rt, Bt) : (gU.warn(LU), null)
            }))()
          }
          getMessages(tt, rt) {
            var Bt = this;
            return lB((function*() {
              return Bt._conversationsManager ? Bt._conversationsManager.getMessages(tt, rt) : (gU.warn(LU), null)
            }))()
          }
          markAsRead(tt) {
            var rt = this;
            return lB((function*() {
              return rt._conversationsManager ? rt._conversationsManager.markAsRead(tt) : (gU.warn(LU), null)
            }))()
          }
          getTickets(tt) {
            var rt = this;
            return lB((function*() {
              return rt._conversationsManager ? rt._conversationsManager.getTickets(tt) : (gU.warn(LU), null)
            }))()
          }
          requestRestoreLink(tt) {
            var rt = this;
            return lB((function*() {
              return rt._conversationsManager ? rt._conversationsManager.requestRestoreLink(tt) : (gU.warn(LU), null)
            }))()
          }
          restoreFromToken(tt) {
            var rt = this;
            return lB((function*() {
              return rt._conversationsManager ? rt._conversationsManager.restoreFromToken(tt) : (gU.warn(LU), null)
            }))()
          }
          restoreFromUrlToken() {
            var tt = this;
            return lB((function*() {
              return tt._conversationsManager ? tt._conversationsManager.restoreFromUrlToken() : (gU.warn(LU), null)
            }))()
          }
          getCurrentTicketId() {
            var tt, rt;
            return null !== (tt = null === (rt = this._conversationsManager) || void 0 === rt ? void 0 : rt.getCurrentTicketId()) && void 0 !== tt ? tt : null
          }
          getWidgetSessionId() {
            var tt, rt;
            return null !== (tt = null === (rt = this._conversationsManager) || void 0 === rt ? void 0 : rt.getWidgetSessionId()) && void 0 !== tt ? tt : null
          }
          _onIdentityChanged() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.setIdentity()
          }
          _onIdentityCleared() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.clearIdentity()
          }
        }
      },
      oU = {
        logs: class extends iU {
          constructor(tt) {
            super({
              get() {
                var rt;
                return null == tt || null === (rt = tt.config) || void 0 === rt ? void 0 : rt.logs
              },
              captureHintKey: zt,
              get remoteConfigWillArrive() {
                var rt, Bt;
                return !(null === (rt = tt._shouldDisableFlags) || void 0 === rt ? void 0 : rt.call(tt)) || !!(null === (Bt = YB._POSTHOG_REMOTE_CONFIG) || void 0 === Bt || null === (Bt = Bt[tt.config.token]) || void 0 === Bt ? void 0 : Bt.config)
              }
            }, (() => function(tt) {
              var rt;
              const Bt = {};
              if (Bt.distinctId = tt.get_distinct_id(), tt.sessionManager) {
                const {
                  sessionId: rt,
                  windowId: kt,
                  sessionStartTimestamp: St,
                  lastActivityTimestamp: Nt
                } = tt.sessionManager.checkAndGetSessionAndWindowId(!0);
                Bt.sessionId = rt, Bt.windowId = kt, bB(St) || (Bt.sessionStartTimestamp = St), bB(Nt) || (Bt.lastActivityTimestamp = Nt)
              }
              if ((null == YB || null === (rt = YB.location) || void 0 === rt ? void 0 : rt.href) && (Bt.currentUrl = tt.config.disable_capture_url_hashes ? nS(YB.location.href) : YB.location.href), tt.featureFlags) {
                const rt = tt.featureFlags.getFlags();
                rt && rt.length > 0 && (Bt.activeFeatureFlags = rt)
              }
              return Bt
            }(tt))), this._instance = tt, this.name = wx, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const tt = ug("[logs]"),
              rt = null == YB ? void 0 : YB.__PosthogExtensions__;
            if (!rt) return void tt.error("PostHog Extensions not found.");
            const Bt = rt.loadExternalDependency;
            if (Bt) return tt => {
              Bt(this._instance, "logs", (Bt => {
                const kt = rt.logs;
                tt(Bt, (null == kt ? void 0 : kt.initializeLogs) ? {
                  initialize: tt => kt.initializeLogs(tt),
                  replay(tt, rt) {
                    var Bt;
                    return null === (Bt = kt.replayConsoleBuffer) || void 0 === Bt ? void 0 : Bt.call(kt, tt, rt)
                  }
                } : void 0)
              }))
            };
            tt.error(Ar)
          }
        }
      },
      eU = {
        metrics: class {
          constructor(tt) {
            this._instance = tt, this._logger = ug("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var tt;
            if (this._disposed) return;
            const rt = !!(null === (tt = this._instance.config.metrics) || void 0 === tt ? void 0 : tt.network);
            rt && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (tt => {
              let rt = !0;
              const Bt = () => rt ? (tt => {
                  var rt;
                  const Bt = null === (rt = tt.config.metrics) || void 0 === rt ? void 0 : rt.network;
                  return !0 === Bt ? {} : Bt || void 0
                })(tt) : void 0,
                kt = hU(tt, Bt),
                St = OU(tt, Bt);
              return () => {
                rt = !1, kt(), St()
              }
            })(this._instance) : !rt && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var tt;
            const rt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.config) || void 0 === tt ? void 0 : tt.metrics;
            var Bt;
            return this._core && this._resolvedFrom === rt || (null === (Bt = this._core) || void 0 === Bt || Bt.reset(), this._resolvedFrom = rt, this._core = new Cg(this._createHost(), function(tt) {
              var rt, Bt, kt, St, Nt;
              const gt = null == tt ? void 0 : tt.resourceAttributes;
              return {
                serviceName: null !== (rt = null == gt ? void 0 : gt["service.name"]) && void 0 !== rt ? rt : null == tt ? void 0 : tt.serviceName,
                serviceVersion: null !== (Bt = null == gt ? void 0 : gt["service.version"]) && void 0 !== Bt ? Bt : null == tt ? void 0 : tt.serviceVersion,
                environment: null !== (kt = null == gt ? void 0 : gt["deployment.environment"]) && void 0 !== kt ? kt : null == tt ? void 0 : tt.environment,
                resourceAttributes: gt,
                beforeSend: null == tt ? void 0 : tt.beforeSend,
                flushIntervalMs: null !== (St = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== St ? St : 1e4,
                maxSeriesPerFlush: null !== (Nt = null == tt ? void 0 : tt.maxSeriesPerFlush) && void 0 !== Nt ? Nt : 1e3
              }
            }(rt), this._logger)), this._core
          }
          count(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Bt = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(tt, rt, Bt)
          }
          gauge(tt, rt, Bt) {
            this._getCore().gauge(tt, rt, Bt)
          }
          histogram(tt, rt, Bt) {
            this._getCore().histogram(tt, rt, Bt)
          }
          flush(tt) {
            if (!this._core) return Promise.resolve();
            if (tt) {
              const rt = this._core.drainWindow();
              return rt && this._sendMetricsBatch(rt, tt), Promise.resolve()
            }
            return this._core.flush().catch((tt => this._logger.error("PostHog metrics flush failed:", tt)))
          }
          reset() {
            var tt;
            null === (tt = this._core) || void 0 === tt || tt.reset()
          }
          dispose() {
            var tt, rt;
            this._disposed = !0, null === (tt = this._stopNetworkMetrics) || void 0 === tt || tt.call(this), this._stopNetworkMetrics = void 0, null === (rt = this._core) || void 0 === rt || rt.reset()
          }
          _createHost() {
            const tt = this._instance,
              rt = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !tt.is_capturing()
              },
              _sendMetricsBatch: tt => rt._sendMetricsBatch(tt),
              getLibraryId: () => Nt.LIB_NAME,
              getLibraryVersion: () => Nt.LIB_VERSION
            }
          }
          _sendMetricsBatch(tt, rt) {
            return new Promise((Bt => {
              let kt = !1;
              const St = tt => {
                  kt || (kt = !0, clearTimeout(Nt), Bt(tt))
                },
                Nt = setTimeout((() => St({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(XS(XS({
                method: "POST",
                url: this._metricsUrl(),
                data: tt,
                compression: "best-available",
                batchKey: "metrics"
              }, rt && {
                transport: rt
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(tt) {
                  const rt = tt.statusCode;
                  if (rt >= 200 && 300 > rt) St({
                    kind: "ok"
                  });
                  else if (413 === rt) St({
                    kind: "too-large"
                  });
                  else if (0 !== rt && 408 !== rt && 429 !== rt && 500 > rt) St({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${rt}`)
                  });
                  else {
                    var Bt;
                    St({
                      kind: "retry-later",
                      error: null !== (Bt = tt.error) && void 0 !== Bt ? Bt : new Error(`metrics request failed with status ${rt}`)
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
      HU = {
        webMCP: class {
          constructor(tt) {
            this._instance = tt, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const tt = null == tB ? void 0 : tB.modelContext;
            if (!tt || !QB(tt.registerTool)) return;
            const rt = jU.get(tt);
            if (rt) return rt.instances.add(this._instance), void(this._isPatched = !0);
            const Bt = {
                instances: new Set([this._instance])
              },
              kt = tt.registerTool,
              St = this;
            Nn(tt, "registerTool", (tt => {
              const rt = tt;
              return function(tt) {
                let kt = tt;
                for (var Nt = arguments.length, gt = new Array(Nt > 1 ? Nt - 1 : 0), Lt = 1; Lt < Nt; Lt++) gt[Lt - 1] = arguments[Lt];
                try {
                  kt = St._wrapTool(tt, Bt)
                } catch (Bt) {
                  return rt.call(this, tt, ...gt)
                }
                return rt.call(this, kt, ...gt)
              }
            })), tt.registerTool !== kt && (jU.set(tt, Bt), this._isPatched = !0)
          }
          _wrapTool(tt, rt) {
            if (!tt || !QB(tt.execute)) return tt;
            const Bt = tt.execute,
              kt = this,
              {
                tool: St,
                injected: Nt
              } = function(tt, rt) {
                const Bt = {
                    intent: !1,
                    model: !1
                  },
                  kt = tt.inputSchema;
                if (! function(tt) {
                    return !!OB(tt) || wB(tt) && Object.keys(tt).every((tt => PU.has(tt) || tt.startsWith("x-"))) && !0 !== tt.additionalProperties && !wB(tt.additionalProperties) && (!tt.type || "object" === tt.type) && (!tt.properties || wB(tt.properties)) && (!tt.required || XB(tt.required))
                  }(kt)) return {
                  tool: yU(tt),
                  injected: Bt
                };
                const St = (null == kt ? void 0 : kt.properties) || {},
                  Nt = tt => mU(St, tt) || XB(null == kt ? void 0 : kt.required) && kt.required.includes(tt);
                if (Bt.intent = rt.intent && !Nt("context"), Bt.model = rt.model && !Nt("llm_model"), !Bt.intent && !Bt.model) return {
                  tool: yU(tt),
                  injected: Bt
                };
                const gt = XS({}, St),
                  Lt = XB(null == kt ? void 0 : kt.required) ? [...kt.required] : [];
                return Bt.intent && (gt.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Lt.includes("context") || Lt.push("context")), Bt.model && (gt.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Lt.includes("llm_model") || Lt.push("llm_model")), {
                  tool: yU(tt, XS(XS({}, kt), {}, {
                    type: (null == kt ? void 0 : kt.type) || "object",
                    properties: gt,
                    required: Lt
                  })),
                  injected: Bt
                }
              }(tt, function(tt) {
                const rt = {
                  intent: !1,
                  model: !1
                };
                for (const Bt of tt.instances) {
                  const tt = bU(Bt.config.capture_webmcp);
                  rt.intent || (rt.intent = !0 === (null == tt ? void 0 : tt.intent)), rt.model || (rt.model = !0 === (null == tt ? void 0 : tt.model))
                }
                return rt
              }(rt));
            return Object.defineProperty(St, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var gt = arguments.length, Lt = new Array(gt), Yt = 0; Yt < gt; Yt++) Lt[Yt] = arguments[Yt];
                const Dt = new Date,
                  dt = function(tt, rt) {
                    if (!wB(tt)) return {};
                    try {
                      const Bt = rt.intent ? FU(tt.context, 2048, !0) : void 0,
                        kt = rt.model ? FU(tt.llm_model, 256) : void 0;
                      return XS(XS({}, Bt && "{}" !== Bt ? {
                        intent: Bt
                      } : {}), kt && "unknown" !== kt.toLowerCase() ? {
                        model: kt
                      } : {})
                    } catch (tt) {
                      return {}
                    }
                  }(Lt[0], Nt),
                  xt = function(tt, rt) {
                    const Bt = tt[0];
                    if (!wB(Bt)) return tt;
                    try {
                      const kt = rt.intent && mU(Bt, "context"),
                        St = rt.model && mU(Bt, "llm_model");
                      if (!kt && !St) return tt;
                      const Nt = XS({}, Bt);
                      return kt && delete Nt.context, St && delete Nt.llm_model, [Nt, ...tt.slice(1)]
                    } catch (rt) {
                      return tt
                    }
                  }(Lt, Nt);
                let nt;
                try {
                  nt = Bt.apply(this === St ? tt : this, xt)
                } catch (tt) {
                  throw kt._captureToolCall(rt, St, Dt, !0, dt), tt
                }
                return (Ut = nt) && "function" == typeof Ut.then ? Promise.resolve(nt).then((tt => (kt._captureToolCall(rt, St, Dt, pU(tt), dt), tt)), (tt => {
                  throw kt._captureToolCall(rt, St, Dt, !0, dt), tt
                })) : (kt._captureToolCall(rt, St, Dt, pU(nt), dt), nt);
                var Ut
              }
            }), St
          }
          _captureToolCall(tt, rt, Bt, kt, St) {
            const Nt = Date.now() - Bt.getTime();
            for (const gt of tt.instances) {
              const Lt = bU(gt.config.capture_webmcp);
              if (Lt) try {
                gt.capture("$mcp_tool_call", XS(XS({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: rt.name,
                  $mcp_resource_name: rt.name,
                  $mcp_tool_description: rt.description,
                  $mcp_server_name: null == rB ? void 0 : rB.hostname,
                  $mcp_duration_ms: Nt,
                  $mcp_is_error: kt
                }, Lt.intent && St.intent ? {
                  $mcp_intent: St.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Lt.model && St.model ? {
                  $mcp_llm_model: St.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Bt
                })
              } catch (tt) {
                continue
              }
            }
          }
        }
      };
    Hx.__defaultExtensionClasses = XS({}, XS(XS(XS(XS(XS(XS(XS(XS(XS(XS(XS(XS(XS(XS({}, aU), sU), CU), VU), TU), uU), AU), JU), qU), zU), lU), oU), eU), HU));
    const vU = function() {
      Nt.SDK_DIST_CHANNEL = "npm";
      const tt = Px[Ax] = new Hx;
      return function() {
        function tt() {
          tt.done || (tt.done = !0, Jd = !1, Ag(Px, (function(tt) {
            tt._dom_loaded()
          })))
        }(null == tB ? void 0 : tB.addEventListener) ? "complete" === tB.readyState ? tt() : Ig(tB, "DOMContentLoaded", tt, {
          capture: !1
        }): Gr && Tg.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), tt
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);