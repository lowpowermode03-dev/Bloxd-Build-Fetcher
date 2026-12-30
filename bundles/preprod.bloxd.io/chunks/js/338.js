export const id = 338;
export const ids = [338];
export const modules = {
  43304: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Pv,
      g: () => We
    });
    const am = "0.9.4",
      Xm = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: am
      };
    var Om = Xm;
    const nm = "$early_access_features",
      gm = "$active_feature_flags",
      Ym = "$feature_flag_details",
      cm = "$feature_flag_errors",
      Km = "$feature_flag_evaluated_at",
      ym = "$feature_flag_request_id",
      em = "$minimal_flag_called_events",
      Fm = "$enabled_feature_flags",
      bm = "$stored_group_properties",
      Vm = "$stored_person_properties",
      Dm = "$flag_call_reported",
      um = "$flag_call_reported_session_id",
      Pm = "$feature_flag_payloads",
      tm = "$override_feature_flags",
      Jm = "$override_feature_flag_payloads",
      Am = "visibilitychange",
      Zm = "$people_distinct_id",
      km = "distinct_id",
      om = "$device_id",
      Sm = "$device_model",
      Tm = "__alias",
      rm = "__cmpns",
      dm = "$fbc",
      sm = "$fbc_persistence",
      Gm = "$fbp",
      fm = "$fbp_persistence",
      hm = "__timers",
      Um = "$autocapture_disabled_server_side",
      Nm = "$heatmaps_enabled_server_side",
      wm = "$exception_capture_enabled_server_side",
      Im = "$error_tracking_suppression_rules",
      Em = "$error_tracking_capture_extension_exceptions",
      Bm = "$web_vitals_enabled_server_side",
      pm = "$dead_clicks_enabled_server_side",
      lm = "$product_tours_enabled_server_side",
      Mm = "$logs_capture_enabled_server_side",
      im = "$web_vitals_allowed_metrics",
      Wm = "$session_recording_remote_config",
      jm = "$session_recording_enabled_server_side",
      qm = "$replay_sample_rate",
      zm = "$replay_override_sampling",
      Lm = "$replay_override_linked_flag",
      Cm = "$replay_override_url_trigger",
      Rm = "$replay_override_event_trigger",
      Hm = "$sesid",
      mx = "$session_is_sampled",
      xx = "$session_past_minimum_duration",
      Qx = "$session_recording_url_trigger_activated_session",
      ax = "$session_recording_event_trigger_activated_session",
      Xx = "$debug_first_full_snapshot_timestamp",
      Ox = "$sess_rec_flush_size",
      nx = "$groups",
      gx = "$surveys",
      Yx = "$surveys_loaded_at",
      vx = "$surveys_activated",
      cx = "$surveys_activated_session",
      Kx = "$surveys_activated_timestamps",
      yx = "ph_product_tours",
      ex = "$product_tours_activated",
      Fx = "$product_tours_activated_session",
      bx = "$conversations_widget_session_id",
      Vx = "$conversations_ticket_id",
      Dx = "$conversations_widget_state",
      ux = "$conversations_user_traits",
      Px = "$user_state",
      tx = "$client_session_props",
      Jx = "$capture_rate_limit",
      Ax = "$initial_campaign_params",
      Zx = "$initial_referrer_info",
      kx = "$initial_person_info",
      ox = "$epp",
      Sx = "$posthog_cookieless",
      Tx = "$cookieless_mode",
      rx = "$sdk_debug_extensions_init_method",
      dx = "$sdk_debug_extensions_init_time_ms",
      sx = "$sdk_debug_recording_script_not_loaded",
      Gx = "$sdk_debug_replay_stale_config",
      fx = "$sdk_debug_replay_event_trigger_status",
      hx = "$sdk_debug_replay_linked_flag_trigger_status",
      Ux = "$sdk_debug_replay_matched_recording_trigger_groups",
      Nx = "$sdk_debug_replay_pending_trigger_conditions",
      wx = "$sdk_debug_replay_remote_trigger_matching_config",
      Ix = "$sdk_debug_replay_trigger_groups_count",
      Ex = "$sdk_debug_replay_url_trigger_status",
      Bx = "$session_recording_start_reason",
      px = "PostHog loadExternalDependency extension not found.",
      lx = "anonymous",
      Mx = "identified",
      ix = "identified_only",
      Wx = "beforeunload",
      jx = "$pageview",
      qx = "$pageleave",
      zx = "$identify",
      Lx = "$groupidentify",
      Cx = "u" > typeof window ? window : void 0,
      Rx = "u" > typeof globalThis ? globalThis : Cx,
      Hx = null == Rx ? void 0 : Rx.navigator,
      mQ = null == Rx ? void 0 : Rx.document,
      xQ = null == Rx ? void 0 : Rx.location,
      QQ = null == Rx ? void 0 : Rx.fetch,
      aQ = (null == Rx ? void 0 : Rx.XMLHttpRequest) && "withCredentials" in new Rx.XMLHttpRequest ? Rx.XMLHttpRequest : void 0,
      XQ = null == Rx ? void 0 : Rx.AbortController,
      OQ = null == Rx ? void 0 : Rx.CompressionStream,
      nQ = null == Hx ? void 0 : Hx.userAgent,
      gQ = "undefined" != typeof globalThis ? globalThis : Cx;
    gQ && "undefined" == typeof self && (gQ.self = gQ), gQ && "undefined" == typeof File && (gQ.File = function() {});
    const YQ = null != Cx ? Cx : {};
    var vQ = function(mm) {
        return mm.AnonymousId = "anonymous_id", mm.DistinctId = "distinct_id", mm.Props = "props", mm.EnablePersonProcessing = "enable_person_processing", mm.PersonMode = "person_mode", mm.FeatureFlagDetails = "feature_flag_details", mm.FeatureFlags = "feature_flags", mm.FeatureFlagPayloads = "feature_flag_payloads", mm.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", mm.BootstrapFeatureFlags = "bootstrap_feature_flags", mm.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", mm.OverrideFeatureFlags = "override_feature_flags", mm.Queue = "queue", mm.AiQueue = "ai_queue", mm.AiCaptureQueue = "ai_capture_queue", mm.LogsQueue = "logs_queue", mm.OptedOut = "opted_out", mm.SessionId = "session_id", mm.SessionStartTimestamp = "session_start_timestamp", mm.SessionLastTimestamp = "session_timestamp", mm.PersonProperties = "person_properties", mm.GroupProperties = "group_properties", mm.InstalledAppBuild = "installed_app_build", mm.InstalledAppVersion = "installed_app_version", mm.SessionReplay = "session_replay", mm.PushRegistered = "push_registered", mm.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", mm.SurveyLastSeenDate = "survey_last_seen_date", mm.SurveysInProgress = "surveys_in_progress", mm.SurveysSeen = "surveys_seen", mm.Surveys = "surveys", mm.RemoteConfig = "remote_config", mm.FlagsEndpointWasHit = "flags_endpoint_was_hit", mm.DeviceId = "device_id", mm
      }({}),
      cQ = function(mm) {
        return mm.GZipJS = "gzip-js", mm.Base64 = "base64", mm
      }({});
    const KQ = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      yQ = ["token"];

    function eQ(mm, xm) {
      return -1 !== mm.indexOf(xm)
    }
    const FQ = function(mm) {
        return mm.trim()
      },
      bQ = function(mm) {
        return mm.replace(/^\$/, "")
      };

    function VQ(mm) {
      var xm;
      const Qm = [];
      return null !== (xm = JSON.stringify(mm, (function(mm, xm) {
        if ("bigint" == typeof xm) return xm.toString();
        if ("function" != typeof xm && "symbol" != typeof xm) {
          if (xm instanceof Error) return {
            name: xm.name,
            message: xm.message,
            stack: xm.stack
          };
          if (xm && "object" == typeof xm) {
            for (; Qm.length > 0 && Qm[Qm.length - 1] !== this;) Qm.pop();
            if (Qm.includes(xm)) return "[Circular]";
            Qm.push(xm)
          }
          return xm
        }
      }))) && void 0 !== xm ? xm : "null"
    }
    const DQ = Object.prototype,
      uQ = DQ.hasOwnProperty,
      PQ = DQ.toString,
      tQ = Array.isArray || function(mm) {
        return "[object Array]" === PQ.call(mm)
      },
      JQ = mm => "function" == typeof mm,
      AQ = mm => mm === Object(mm) && !tQ(mm),
      ZQ = mm => {
        if (AQ(mm)) {
          for (const xm in mm)
            if (uQ.call(mm, xm)) return !1;
          return !0
        }
        return !1
      },
      kQ = mm => void 0 === mm,
      oQ = mm => "[object String]" == PQ.call(mm),
      SQ = mm => oQ(mm) && 0 === mm.trim().length,
      TQ = mm => null === mm,
      rQ = mm => kQ(mm) || TQ(mm),
      dQ = mm => "[object Number]" == PQ.call(mm) && mm == mm,
      sQ = mm => dQ(mm) && mm > 0,
      GQ = mm => "[object Boolean]" === PQ.call(mm),
      fQ = mm => eQ(KQ, mm),
      hQ = mm => eQ(yQ, mm);

    function UQ(mm) {
      return null === mm || "object" != typeof mm
    }

    function NQ(mm, xm) {
      return {}.toString.call(mm) === `[object ${xm}]`
    }

    function wQ(mm) {
      switch ({}.toString.call(mm)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return EQ(mm, Error)
      }
    }

    function IQ(mm) {
      return "u" > typeof Event && EQ(mm, Event)
    }

    function EQ(mm, xm) {
      try {
        return mm instanceof xm
      } catch (mm) {
        return !1
      }
    }
    const BQ = [!0, "true", 1, "1", "yes"],
      pQ = mm => eQ(BQ, mm),
      lQ = [!1, "false", 0, "0", "no"];

    function MQ(mm, xm, Qm, am, Xm, Om, nm) {
      try {
        var gm = mm[Om](nm),
          Ym = gm.value
      } catch (mm) {
        return void Qm(mm)
      }
      gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
    }

    function iQ(mm) {
      return function() {
        var xm = this,
          Qm = arguments;
        return new Promise((function(am, Xm) {
          var Om = mm.apply(xm, Qm);

          function nm(mm) {
            MQ(Om, am, Xm, nm, gm, "next", mm)
          }

          function gm(mm) {
            MQ(Om, am, Xm, nm, gm, "throw", mm)
          }
          nm(void 0)
        }))
      }
    }
    const WQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      jQ = new Map,
      qQ = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!mm) return !1;
        const Qm = function(mm, xm) {
            let Qm = "";
            for (let am = 0; xm.length > am; am++) {
              const mm = xm[am];
              Qm += mm.length + ":" + mm
            }
            return mm.length + ":" + mm + "|" + xm.length + ":" + Qm
          }(mm, xm),
          am = jQ.get(Qm);
        if (void 0 !== am) return am;
        const Xm = mm.toLowerCase(),
          Om = WQ.concat(xm).some((mm => -1 !== Xm.indexOf(mm.toLowerCase())));
        return 256 > jQ.size || jQ.clear(), jQ.set(Qm, Om), Om
      };

    function zQ(mm, xm, Qm, am, Xm) {
      return xm > Qm && (am.warn("min cannot be greater than max."), xm = Qm), dQ(mm) ? mm > Qm ? (am.warn(" cannot be  greater than max: " + Qm + ". Using max value instead."), Qm) : xm > mm ? (am.warn(" cannot be less than min: " + xm + ". Using min value instead."), xm) : mm : (am.warn(" must be a number. using max or fallback. max: " + Qm + ", fallback: " + Xm), zQ(null != Xm ? Xm : Qm, xm, Qm, am))
    }
    var LQ = class {
      constructor(mm) {
        this._buckets = {}, this._onBucketRateLimited = mm._onBucketRateLimited, this._bucketSize = zQ(mm.bucketSize, 0, 100, mm._logger), this._refillRate = zQ(mm.refillRate, 0, this._bucketSize, mm._logger), this._refillInterval = zQ(mm.refillInterval, 0, 864e5, mm._logger)
      }
      _applyRefill(mm, xm) {
        const Qm = Math.floor((xm - mm.lastAccess) / this._refillInterval);
        Qm > 0 && (mm.tokens = Math.min(mm.tokens + Qm * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Qm * this._refillInterval)
      }
      consumeRateLimit(mm) {
        var xm;
        const Qm = Date.now(),
          am = String(mm);
        let Xm = this._buckets[am];
        return Xm ? this._applyRefill(Xm, Qm) : (Xm = {
          tokens: this._bucketSize,
          lastAccess: Qm
        }, this._buckets[am] = Xm), 0 === Xm.tokens || (Xm.tokens--, 0 === Xm.tokens && (null === (xm = this._onBucketRateLimited) || void 0 === xm || xm.call(this, mm)), 0 === Xm.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const CQ = "Mobile",
      RQ = "Android",
      HQ = "Tablet",
      ma = "Android Tablet",
      xa = "iPad",
      Qa = "Apple Watch",
      aa = "Safari",
      Xa = "BlackBerry",
      Oa = "Samsung Internet",
      na = "Chrome",
      ga = "Chrome iOS",
      Ya = "Internet Explorer",
      va = "Internet Explorer Mobile",
      ca = "Opera",
      Ka = "Microsoft Edge",
      ya = "Firefox",
      ea = "Firefox iOS",
      Fa = "Nintendo",
      ba = "PlayStation",
      Va = "Xbox",
      Da = "Android Mobile",
      ua = "Mobile Safari",
      Pa = "Windows",
      ta = "Windows Phone",
      Ja = "Nokia",
      Aa = "Ouya",
      Za = "Generic " + CQ.toLowerCase(),
      ka = "Generic " + HQ.toLowerCase(),
      oa = "Konqueror",
      Sa = "Oculus Browser",
      Ta = "Vivaldi",
      ra = "Yandex",
      da = "Whale",
      sa = "DuckDuckGo",
      Ga = "Pale Moon",
      fa = "Waterfox",
      ha = "Brave",
      Ua = "Claude",
      Na = "Codex",
      wa = "ChatGPT",
      Ia = "Google Search App",
      Ea = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Ba = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      pa = new RegExp(Va, "i"),
      la = new RegExp("PlayStation \\w+", "i"),
      Ma = new RegExp("Nintendo \\w+", "i"),
      ia = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Wa = {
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
      ja = function(mm, xm, Qm, am) {
        xm = xm || "";
        const Xm = function(mm) {
          return (null == mm ? void 0 : mm.brave) ? ha : null
        }(Qm);
        return Xm || ((null == am ? void 0 : am.detectGoogleSearchApp) && eQ(mm, "GSA/") ? Ia : eQ(mm, " OPR/") && eQ(mm, "Mini") ? "Opera Mini" : eQ(mm, " OPR/") ? ca : ia.test(mm) ? Xa : eQ(mm, "IEMobile") || eQ(mm, "WPDesktop") ? va : eQ(mm, "OculusBrowser") ? Sa : eQ(mm, "SamsungBrowser") ? Oa : eQ(mm, "Edge") || eQ(mm, "Edg/") ? Ka : eQ(mm, "Vivaldi/") ? Ta : eQ(mm, "YaBrowser/") ? ra : eQ(mm, "Whale/") ? da : eQ(mm, "DuckDuckGo/") || eQ(mm, "Ddg/") ? sa : eQ(mm, "Claude/") ? Ua : eQ(mm, "Codex/") ? Na : eQ(mm, "ChatGPT/") ? wa : eQ(mm, "FBIOS") ? "Facebook Mobile" : eQ(mm, "UCWEB") || eQ(mm, "UCBrowser") ? "UC Browser" : eQ(mm, "CriOS") ? ga : eQ(mm, "CrMo") || eQ(mm, na) ? na : eQ(mm, RQ) && eQ(mm, aa) ? Da : eQ(mm, "FxiOS") ? ea : eQ(mm.toLowerCase(), oa.toLowerCase()) ? oa : eQ(mm, "Brave/") ? ha : ((mm, xm) => xm && eQ(xm, "Apple") || function(mm) {
          return eQ(mm, aa) && !eQ(mm, na) && !eQ(mm, RQ)
        }(mm))(mm, xm) ? eQ(mm, CQ) ? ua : aa : eQ(mm, "PaleMoon/") ? Ga : eQ(mm, "Waterfox/") ? fa : eQ(mm, ya) ? ya : eQ(mm, "MSIE") || eQ(mm, "Trident/") ? Ya : eQ(mm, "Gecko") ? ya : "")
      },
      qa = {
        [va]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Ka]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [na]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [ga]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [aa]: [Ea],
        [ua]: [Ea],
        [ca]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [ya]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [ea]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [oa]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Xa]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Ea],
        [Da]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Oa]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Sa]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ta]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [ra]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [da]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [ha]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Ua]: [Ba],
        [Na]: [Ba],
        [wa]: [Ba],
        [sa]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Ga]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [fa]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Ia]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Ya]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      za = function(mm, xm, Qm, am) {
        const Xm = ja(mm, xm, Qm, am),
          Om = qa[Xm];
        if (kQ(Om)) return null;
        for (let nm = 0; Om.length > nm; nm++) {
          const xm = mm.match(Om[nm]);
          if (xm) return parseFloat(xm[xm.length - 2])
        }
        return null
      },
      La = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), mm => [Va, mm && mm[1] || ""]],
        [new RegExp(Fa, "i"), [Fa, ""]],
        [new RegExp(ba, "i"), [ba, ""]],
        [ia, [Xa, ""]],
        [new RegExp(Pa, "i"), (mm, xm) => {
          if (/Phone/.test(xm) || /WPDesktop/.test(xm)) return [ta, ""];
          if (new RegExp(CQ).test(xm) && !/IEMobile\b/.test(xm)) return ["Windows Mobile", ""];
          const Qm = /Windows NT ([0-9.]+)/i.exec(xm);
          if (Qm && Qm[1]) {
            let mm = Wa[Qm[1]] || "";
            return /arm/i.test(xm) && (mm = "RT"), [Pa, mm]
          }
          return [Pa, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, mm => mm && mm[3] ? ["iOS", [mm[3], mm[4], mm[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, mm => {
          let xm = "";
          return mm && mm.length >= 3 && (xm = kQ(mm[2]) ? mm[3] : mm[2]), ["watchOS", xm]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), mm => mm && mm[2] ? [RQ, [mm[2], mm[3], mm[4] || "0"].join(".")] : [RQ, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, mm => {
          const xm = ["Mac OS X", ""];
          return mm && mm[1] && (xm[1] = [mm[1], mm[2], mm[3] || "0"].join(".")), xm
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Ca = function(mm) {
        for (let xm = 0; La.length > xm; xm++) {
          const [Qm, am] = La[xm], Xm = Qm.exec(mm), Om = Xm && (JQ(am) ? am(Xm, mm) : am);
          if (Om) return Om
        }
        return ["", ""]
      },
      Ra = function(mm) {
        return Ma.test(mm) ? Fa : la.test(mm) ? ba : pa.test(mm) ? Va : new RegExp(Aa, "i").test(mm) ? Aa : new RegExp("(Windows Phone|WPDesktop)", "i").test(mm) ? ta : /iPad/.test(mm) ? xa : /iPod/.test(mm) ? "iPod Touch" : /iPhone/.test(mm) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(mm) ? Qa : ia.test(mm) ? Xa : /(kobo)\s(ereader|touch)/i.test(mm) ? "Kobo" : new RegExp(Ja, "i").test(mm) ? Ja : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(mm) || /(kf[a-z]+)( bui|\)).+silk\//i.test(mm) ? "Kindle Fire" : /(Android|ZTE)/i.test(mm) ? new RegExp(CQ).test(mm) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(mm) || /pixel[\daxl ]{1,6}/i.test(mm) && !/pixel c/i.test(mm) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(mm) || /lmy47v/i.test(mm) && !/QTAQZ3/i.test(mm) ? RQ : ma : new RegExp("(pda|Mobile)", "i").test(mm) ? Za : new RegExp(HQ, "i").test(mm) && !new RegExp("Tablet pc", "i").test(mm) ? ka : ""
      },
      Ha = function(mm, xm) {
        var Qm;
        const am = Ra(mm);
        return am === xa || am === ma || "Kobo" === am || "Kindle Fire" === am || am === ka ? HQ : am === Fa || am === Va || am === ba || am === Aa ? "Console" : am === Qa ? "Wearable" : am ? CQ : "Android" === (null == xm ? void 0 : xm.userAgentDataPlatform) && (null !== (Qm = null == xm ? void 0 : xm.maxTouchPoints) && void 0 !== Qm ? Qm : 0) > 0 ? 600 > Math.min(null !== (Xm = null == xm ? void 0 : xm.screenWidth) && void 0 !== Xm ? Xm : 0, null !== (Om = null == xm ? void 0 : xm.screenHeight) && void 0 !== Om ? Om : 0) / (null !== (nm = null == xm ? void 0 : xm.devicePixelRatio) && void 0 !== nm ? nm : 1) ? CQ : HQ : "Desktop";
        var Xm, Om, nm
      },
      mX = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      xX = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", mX],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", mX],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", mX],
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
      QX = "[Truncated]",
      aX = "[Unserializable]";

    function XX(mm) {
      let xm = "";
      for (let Qm = 0; mm.length > Qm; Qm++) {
        const am = mm.charCodeAt(Qm);
        if (55296 > am || am > 56319) xm += 56320 > am || am > 57343 ? mm[Qm] : "\ufffd";
        else {
          const am = mm.charCodeAt(Qm + 1);
          56320 > am || am > 57343 ? xm += "\ufffd" : (xm += mm[Qm] + mm[Qm + 1], Qm++)
        }
      }
      return xm
    }

    function OX(mm, xm) {
      if (!xm) return mm;
      let Qm = [];
      try {
        Qm = Object.keys(xm)
      } catch (mm) {
        Qm = []
      }
      for (const am of Qm) {
        let Qm;
        try {
          Qm = xm[am]
        } catch (mm) {
          Qm = aX
        }
        Object.defineProperty(mm, am, {
          value: Qm,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return mm
    }
    Date, Date;
    const nX = 3e5;
    var gX = class {
      record(mm) {
        if ("too-large" === mm.kind) return;
        if ("retry-later" !== mm.kind) return void this.reset();
        if (!mm.retryAfterMs) return;
        const xm = this.isOpen(),
          Qm = Date.now(),
          am = Math.min(mm.retryAfterMs, nX);
        if (!xm) return this._installedAt = Qm, void(this._until = Qm + am);
        this._until = Math.max(this._until, Math.min(Qm + am, this._installedAt + nX))
      }
      remainingMs() {
        const mm = Date.now();
        if (this._installedAt - 5e3 > mm) return this.reset(), 0;
        const xm = Math.min(nX, Math.max(0, this._until - mm));
        return 0 === xm && this.reset(), xm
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
    const YX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function vX(mm, xm) {
      return "string" == typeof(Qm = mm) && YX.test(Qm) ? mm : xm();
      var Qm
    }

    function cX(mm, xm) {
      const Qm = new Error(xm);
      try {
        Object.defineProperty(Qm, "name", {
          value: mm,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (mm) {}
      return Qm
    }

    function KX(mm) {
      return mm ? mm.split("#")[0] : mm
    }

    function yX(mm) {
      try {
        return mm()
      } catch (mm) {
        return
      }
    }

    function eX(mm, xm) {
      const Qm = setTimeout(mm, xm);
      return null != Qm && Qm.unref && (null == Qm || Qm.unref()), Qm
    }

    function FX(mm, xm, Qm) {
      return bX.apply(this, arguments)
    }

    function bX() {
      return (bX = iQ((function*(mm, xm, Qm) {
        let am;
        try {
          return yield Promise.race([mm, new Promise(((mm, Xm) => {
            am = eX((() => {
              try {
                null == Qm || Qm(), mm()
              } catch (mm) {
                Xm(mm)
              }
            }), xm)
          }))])
        } finally {
          clearTimeout(am)
        }
      }))).apply(this, arguments)
    }

    function VX(mm) {
      return VX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, VX(mm)
    }

    function DX(mm, xm, Qm) {
      return (xm = function(mm) {
        var xm = function(mm) {
          if ("object" != VX(mm) || !mm) return mm;
          var xm = mm[Symbol.toPrimitive];
          if (void 0 !== xm) {
            var Qm = xm.call(mm, "string");
            if ("object" != VX(Qm)) return Qm;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(mm)
        }(mm);
        return "symbol" == VX(xm) ? xm : xm + ""
      }(xm)) in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }

    function uX(mm, xm) {
      var Qm = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var am = Object.getOwnPropertySymbols(mm);
        xm && (am = am.filter((function(xm) {
          return Object.getOwnPropertyDescriptor(mm, xm).enumerable
        }))), Qm.push.apply(Qm, am)
      }
      return Qm
    }

    function PX(mm) {
      for (var xm = 1; arguments.length > xm; xm++) {
        var Qm = null != arguments[xm] ? arguments[xm] : {};
        xm % 2 ? uX(Object(Qm), !0).forEach((function(xm) {
          DX(mm, xm, Qm[xm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : uX(Object(Qm)).forEach((function(xm) {
          Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
        }))
      }
      return mm
    }
    let tX, JX, AX, ZX;

    function kX(mm) {
      var xm;
      const Qm = globalThis._posthogChunkIds,
        am = globalThis._debugIds;
      if (!Qm && !am) return;
      const Xm = Qm ? Object.keys(Qm) : [],
        Om = am ? Object.keys(am) : [];
      if (ZX && oX(Qm, Xm, JX) && oX(am, Om, AX)) return ZX;
      JX = Qm ? PX({}, Qm) : void 0, AX = am ? PX({}, am) : void 0, ZX = {}, null !== (xm = tX) && void 0 !== xm || (tX = {});
      const nm = (xm, Qm) => {
        for (const Xm of xm) {
          const xm = Qm[Xm];
          if (!xm) continue;
          const Om = null == tX ? void 0 : tX[Xm];
          if (Om) {
            ZX[Om] = xm;
            continue
          }
          const nm = mm(Xm);
          for (let mm = nm.length - 1; mm >= 0; mm--) {
            var am;
            const Qm = null === (am = nm[mm]) || void 0 === am ? void 0 : am.filename;
            if (Qm) {
              ZX[Qm] = xm, tX[Xm] = Qm;
              break
            }
          }
        }
      };
      return am && nm(Om, am), Qm && nm(Xm, Qm), ZX
    }

    function oX(mm, xm, Qm) {
      return mm && Qm ? xm.length === Object.keys(Qm).length && xm.every((xm => mm[xm] === Qm[xm])) : mm === Qm
    }
    var SX = class {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = mm, this.stackParser = xm, this.modifiers = Qm
      }
      buildFromUnknown(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = xm && xm.mechanism || {
            handled: !0,
            type: "generic"
          },
          am = this.buildCoercingContext(Qm, xm, 0).apply(mm),
          Xm = this.buildParsingContext(xm),
          Om = this.parseStacktrace(am, Xm);
        return {
          $exception_list: this.convertToExceptionList(Om, Qm),
          $exception_level: "error"
        }
      }
      modifyFrames(mm) {
        var xm = this;
        return iQ((function*() {
          for (const Qm of mm) Qm.stacktrace && Qm.stacktrace.frames && tQ(Qm.stacktrace.frames) && (Qm.stacktrace.frames = yield xm.applyModifiers(Qm.stacktrace.frames));
          return mm
        }))()
      }
      coerceFallback(mm) {
        var xm;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (xm = mm.syntheticException) || void 0 === xm ? void 0 : xm.stack,
          synthetic: !0
        }
      }
      parseStacktrace(mm, xm) {
        var Qm;
        let am, Xm;
        if (null != mm.cause && (am = this.parseStacktrace(mm.cause, xm)), "" != mm.stack && null != mm.stack) try {
          Xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? xm.skipFirstLines : 0), xm.chunkIdMap)
        } catch (mm) {}
        return PX(PX({}, mm), {}, {
          cause: am,
          stack: Xm,
          errors: null === (Qm = mm.errors) || void 0 === Qm ? void 0 : Qm.map((mm => this.parseStacktrace(mm, xm)))
        })
      }
      applyChunkIds(mm, xm) {
        return mm.map((mm => (mm.filename && xm && (mm.chunk_id = xm[mm.filename]), mm)))
      }
      applyCoercers(mm, xm) {
        for (const Qm of this.coercers)
          if (Qm.match(mm)) return Qm.coerce(mm, xm);
        return this.coerceFallback(xm)
      }
      applyModifiers(mm) {
        var xm = this;
        return iQ((function*() {
          let Qm = mm;
          for (const mm of xm.modifiers) Qm = yield mm(Qm);
          return Qm
        }))()
      }
      convertToExceptionList(mm, xm) {
        const Qm = [],
          am = (mm, Xm, Om) => {
            var nm;
            const gm = Qm.length,
              Ym = void 0 === Xm ? PX(PX({
                type: "string" == typeof xm.type && xm.type.length > 0 ? xm.type : "generic"
              }, "boolean" == typeof xm.handled ? {
                handled: xm.handled
              } : void 0 === xm.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof xm.synthetic ? xm.synthetic : mm.synthetic,
                exception_id: gm
              }) : {
                type: "chained",
                source: Om,
                synthetic: mm.synthetic,
                exception_id: gm,
                parent_id: Xm
              },
              cm = {
                type: mm.type,
                value: mm.value,
                mechanism: Ym
              };
            mm.stack && (cm.stacktrace = {
              type: "raw",
              frames: mm.stack
            }), Qm.push(cm), mm.cause && am(mm.cause, gm, "cause");
            for (const xm of null !== (nm = mm.errors) && void 0 !== nm ? nm : []) am(xm, gm, "member")
          };
        return am(mm), Qm
      }
      buildParsingContext(mm) {
        var xm;
        return {
          chunkIdMap: kX(this.stackParser),
          skipFirstLines: null !== (xm = mm.skipFirstLines) && void 0 !== xm ? xm : 1
        }
      }
      getAggregateErrors(mm) {
        try {
          if (wQ(mm)) {
            let Qm = Object.getPrototypeOf(mm);
            for (let am = 0; Qm && 100 > am; am++) {
              var xm;
              const am = null === (xm = Object.getOwnPropertyDescriptor(Qm, "constructor")) || void 0 === xm ? void 0 : xm.value;
              if ("function" == typeof am && "AggregateError" === am.name) {
                const xm = mm.errors;
                return tQ(xm) ? xm : void 0
              }
              Qm = Object.getPrototypeOf(Qm)
            }
          }
        } catch (mm) {}
      }
      buildCoercingContext(mm, xm) {
        var Qm = this;
        let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Xm = 0,
          Om = 0,
          nm = !1;
        const gm = new Set,
          Ym = [],
          cm = {},
          Km = function(mm, xm) {
            let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Km = ym(xm, am),
              em = Km.apply;
            if (Km.apply = xm => {
                Ym.push(mm);
                try {
                  return em(xm)
                } finally {
                  Ym.pop()
                }
              }, am > 4 || am > 0 && -1 !== Ym.indexOf(mm)) return Qm.coerceFallback(Km);
            const Fm = "object" == typeof mm && null !== mm || "function" == typeof mm;
            if (0 === am && Xm >= 50 || Fm && gm.has(mm)) return;
            Fm && gm.add(mm), 0 === am && Xm++;
            const bm = Qm.getAggregateErrors(mm);
            let Vm, Dm;
            nm || (nm = !!bm);
            try {
              if (Vm = Qm.applyCoercers(mm, Km), !Vm) throw cm
            } catch (mm) {
              if (mm === cm) return void(0 === am && Xm--);
              if (!nm) throw mm;
              Vm = Qm.coerceFallback(Km)
            }
            if (!bm || Xm >= 50) return Vm;
            try {
              Dm = bm.length
            } catch (mm) {
              return Vm
            }
            if (!Number.isInteger(Dm) || 0 > Dm || Dm > 4294967295) return Vm;
            const um = [];
            for (let nm = 0; 50 > Xm && 1e3 > Om && Dm > nm; nm++) {
              let am;
              Om++;
              try {
                am = Km.next(bm[nm])
              } catch (mm) {
                Xm++, am = Qm.coerceFallback(ym(xm + 1))
              }
              am && um.push(am)
            }
            return PX(PX({}, Vm), {}, {
              errors: um
            })
          },
          ym = function(Qm) {
            let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return PX(PX({}, xm), {}, {
              syntheticException: 0 == Qm ? xm.syntheticException : void 0,
              mechanism: 0 == Qm ? mm : {},
              apply(mm) {
                const xm = Km(mm, Qm, am + 1);
                if (!xm) throw cm;
                return xm
              },
              next: mm => Km(mm, Qm + 1)
            })
          },
          em = ym(am);
        return PX(PX({}, em), {}, {
          apply: mm => {
            var xm;
            return null !== (xm = Km(mm, am)) && void 0 !== xm ? xm : this.coerceFallback(em)
          }
        })
      }
    };
    const TX = /^([a-z][a-z0-9.+-]+):/i,
      rX = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function dX(mm) {
      if (!mm || "<anonymous>" === mm) return !1;
      const xm = TX.exec(mm);
      return !xm || rX.includes(xm[1].toLowerCase())
    }

    function sX(mm, xm, Qm, am, Xm) {
      const Om = {
        platform: mm,
        filename: xm,
        function: "<anonymous>" === Qm ? "?" : Qm,
        in_app: dX(xm)
      };
      return kQ(am) || (Om.lineno = am), kQ(Xm) || (Om.colno = Xm), Om
    }
    const GX = (mm, xm) => {
        const Qm = -1 !== mm.indexOf("safari-extension"),
          am = -1 !== mm.indexOf("safari-web-extension");
        return Qm || am ? [-1 !== mm.indexOf("@") ? mm.split("@")[0] : "?", Qm ? `safari-extension:${xm}` : `safari-web-extension:${xm}`] : [mm, xm]
      },
      fX = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      hX = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      UX = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      NX = (mm, xm) => {
        const Qm = fX.exec(mm);
        if (Qm) {
          const [, mm, am, Xm] = Qm;
          return sX(xm, mm, "?", +am, +Xm)
        }
        const am = hX.exec(mm);
        if (am) {
          if (am[2] && 0 === am[2].indexOf("eval")) {
            const mm = UX.exec(am[2]);
            mm && (am[2] = mm[1], am[3] = mm[2], am[4] = mm[3])
          }
          const [mm, Qm] = GX(am[1] || "?", am[2]);
          return sX(xm, Qm, mm, am[3] ? +am[3] : void 0, am[4] ? +am[4] : void 0)
        }
      },
      wX = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      IX = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      EX = (mm, xm) => {
        const Qm = wX.exec(mm);
        if (Qm) {
          if (Qm[3] && Qm[3].indexOf(" > eval") > -1) {
            const mm = IX.exec(Qm[3]);
            mm && (Qm[1] = Qm[1] || "eval", Qm[3] = mm[1], Qm[4] = mm[2], Qm[5] = "")
          }
          let mm = Qm[3],
            am = Qm[1] || "?";
          return [am, mm] = GX(am, mm), sX(xm, mm, am, Qm[4] ? +Qm[4] : void 0, Qm[5] ? +Qm[5] : void 0)
        }
      },
      BX = /\(error: (.*)\)/;

    function pX(mm, xm) {
      return mm.filename === xm.filename && mm.function === xm.function && mm.module === xm.module && mm.lineno === xm.lineno && mm.colno === xm.colno
    }

    function lX(mm) {
      for (let xm = 1; 10 >= xm; xm++) {
        const Qm = mm.length - 2 * xm;
        if (0 > Qm) break;
        let am = !0;
        for (let Xm = 0; xm > Xm; Xm++)
          if (!pX(mm[Qm + Xm], mm[Qm + xm + Xm])) {
            am = !1;
            break
          } if (am) {
          for (let am = 0; xm > am; am++) mm[Qm + am] = mm[Qm + xm + am];
          return mm.length = Qm + xm, {
            start: Qm,
            length: xm
          }
        }
      }
    }

    function MX(mm, xm) {
      const Qm = xm.start + xm.length,
        am = WX(mm, xm);
      am && mm.splice(Qm + am === mm.length ? Qm : xm.start, am)
    }

    function iX(mm, xm) {
      let Qm = xm.start;
      for (; Qm > 0 && pX(mm[Qm - 1], mm[Qm - 1 + xm.length]);) Qm--;
      return xm.start - Qm
    }

    function WX(mm, xm) {
      const Qm = xm.start + xm.length;
      let am = Qm;
      for (; mm.length > am && pX(mm[am], mm[am - xm.length]);) am++;
      return am - Qm
    }

    function jX(mm, xm) {
      const Qm = xm[0];
      let am = mm.length - (Qm ? iX(mm, Qm) : 0);
      for (const Xm of xm) am -= WX(mm, Xm);
      return am
    }

    function qX(mm, xm, Qm) {
      for (let am = 0; mm.length > am; am++) {
        const Xm = mm[(xm + am) % mm.length],
          Om = mm[(Qm + am) % mm.length];
        if (Xm !== Om) return Om > Xm
      }
      return !1
    }
    var zX = class {
        match(mm) {
          return this.isDOMException(mm) || this.isDOMError(mm)
        }
        coerce(mm, xm) {
          const Qm = oQ(mm.stack);
          return {
            type: this.getType(mm),
            value: this.getValue(mm),
            stack: Qm ? mm.stack : void 0,
            cause: mm.cause ? xm.next(mm.cause) : void 0,
            synthetic: !1
          }
        }
        getType(mm) {
          return this.isDOMError(mm) ? "DOMError" : "DOMException"
        }
        getValue(mm) {
          const xm = mm.name || (this.isDOMError(mm) ? "DOMError" : "DOMException");
          return mm.message ? `${xm}: ${mm.message}` : xm
        }
        isDOMException(mm) {
          return NQ(mm, "DOMException")
        }
        isDOMError(mm) {
          return NQ(mm, "DOMError")
        }
      },
      LX = class {
        match(mm) {
          return wQ(mm)
        }
        coerce(mm, xm) {
          var Qm;
          const am = this.getStack(mm),
            Xm = void 0 === am ? null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack : void 0,
            Om = !!Xm;
          return {
            type: this.getType(mm),
            value: this.getMessage(mm, xm),
            stack: null != am ? am : Xm,
            cause: mm.cause ? xm.next(mm.cause) : void 0,
            synthetic: Om
          }
        }
        getType(mm) {
          return mm.name || mm.constructor.name
        }
        getMessage(mm, xm) {
          const Qm = mm.message;
          return String(Qm.error && "string" == typeof Qm.error.message ? Qm.error.message : Qm)
        }
        getStack(mm) {
          try {
            const xm = mm.stacktrace;
            if ("string" == typeof xm && xm.length > 0) return xm;
            const Qm = mm.stack;
            return "string" == typeof Qm && Qm.length > 0 ? Qm : void 0
          } catch (mm) {
            return
          }
        }
      },
      CX = class {
        match(mm) {
          return !!NQ(mm, "ErrorEvent") && (null != mm.error || this._hasUsableMessage(mm))
        }
        coerce(mm, xm) {
          var Qm;
          if (null != mm.error) return xm.apply(mm.error);
          const am = xm.apply(mm.message);
          return PX(PX({}, am), {}, {
            stack: null !== (Qm = this._buildLocationStack(mm)) && void 0 !== Qm ? Qm : am.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(mm) {
          return oQ(mm.message) && mm.message.length > 0
        }
        _buildLocationStack(mm) {
          var xm, Qm;
          const am = mm,
            Xm = null !== (xm = am.lineno) && void 0 !== xm ? xm : 0,
            Om = null !== (Qm = am.colno) && void 0 !== Qm ? Qm : 0;
          if (oQ(am.filename) && 0 !== am.filename.length && 0 !== Xm) return `Error\n    at ${am.filename}:${Xm}:${Om}`
        }
      };
    const RX = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var HX = class {
      match(mm) {
        return "string" == typeof mm
      }
      coerce(mm, xm) {
        var Qm;
        const [am, Xm] = this.getInfos(mm);
        return {
          type: null != am ? am : "Error",
          value: null != Xm ? Xm : mm,
          stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
          synthetic: !0
        }
      }
      getInfos(mm) {
        let xm = "Error",
          Qm = mm;
        const am = mm.match(RX);
        return am && (xm = am[1], Qm = am[2]), [xm, Qm]
      }
    };
    const mO = ["fatal", "error", "warning", "log", "info", "debug"];

    function xO(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Qm = Object.keys(mm);
      if (Qm.sort(), !Qm.length) return "[object has no keys]";
      for (let am = Qm.length; am > 0; am--) {
        const mm = Qm.slice(0, am).join(", ");
        if (xm >= mm.length) return am === Qm.length ? mm : mm.length > xm ? `${mm.slice(0,xm)}...` : mm
      }
      return ""
    }
    var QO = class {
        match(mm) {
          return "object" == typeof mm && null !== mm
        }
        coerce(mm, xm) {
          var Qm, am;
          const Xm = this.getErrorPropertyFromObject(mm);
          return Xm ? xm.apply(Xm) : {
            type: this.getType(mm),
            value: this.getValue(mm),
            stack: null !== (Qm = this.getStack(mm)) && void 0 !== Qm ? Qm : null === (am = xm.syntheticException) || void 0 === am ? void 0 : am.stack,
            level: this.isSeverityLevel(mm.level) ? mm.level : "error",
            synthetic: !0
          }
        }
        getType(mm) {
          if (IQ(mm)) return mm.constructor.name;
          const xm = "name" in mm ? mm.name : void 0;
          return oQ(xm) && !SQ(xm) ? xm : "Error"
        }
        getValue(mm) {
          if ("name" in mm && "string" == typeof mm.name) {
            let xm = `'${mm.name}' captured as exception`;
            return "message" in mm && "string" == typeof mm.message && (xm += ` with message: '${mm.message}'`), xm
          }
          if ("message" in mm && "string" == typeof mm.message) return mm.message;
          const xm = this.getObjectClassName(mm);
          return `${xm&&"Object"!==xm?`'${xm}'`:"Object"} captured as exception with keys: ${xO(mm)}`
        }
        isSeverityLevel(mm) {
          return oQ(mm) && !SQ(mm) && mO.indexOf(mm) >= 0
        }
        getStack(mm) {
          try {
            return oQ(mm.stacktrace) && mm.stacktrace.length > 0 ? mm.stacktrace : oQ(mm.stack) && mm.stack.length > 0 ? mm.stack : void 0
          } catch (mm) {
            return
          }
        }
        getErrorPropertyFromObject(mm) {
          for (const xm in mm)
            if ({}.hasOwnProperty.call(mm, xm)) {
              const Qm = mm[xm];
              if (wQ(Qm)) return Qm
            }
        }
        getObjectClassName(mm) {
          try {
            const xm = Object.getPrototypeOf(mm);
            return xm ? xm.constructor.name : void 0
          } catch (mm) {
            return
          }
        }
      },
      aO = class {
        match(mm) {
          return IQ(mm)
        }
        coerce(mm, xm) {
          var Qm;
          const am = mm.constructor.name;
          return {
            type: am,
            value: `${am} captured as exception with keys: ${xO(mm)}`,
            stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
            synthetic: !0
          }
        }
      },
      XO = class {
        match(mm) {
          return UQ(mm)
        }
        coerce(mm, xm) {
          var Qm;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(mm)}`,
            stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
            synthetic: !0
          }
        }
      },
      OO = class {
        match(mm) {
          return NQ(mm, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(mm)
        }
        isCustomEventWrappingRejection(mm) {
          if (!IQ(mm)) return !1;
          try {
            const xm = mm.detail;
            return null != xm && "object" == typeof xm && "reason" in xm
          } catch (mm) {
            return !1
          }
        }
        coerce(mm, xm) {
          var Qm;
          const am = this.getUnhandledRejectionReason(mm);
          return UQ(am) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(am)}`,
            stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
            synthetic: !0
          } : xm.apply(am)
        }
        getUnhandledRejectionReason(mm) {
          try {
            if ("reason" in mm) return mm.reason;
            if ("detail" in mm && null != mm.detail && "object" == typeof mm.detail && "reason" in mm.detail) return mm.detail.reason
          } catch (mm) {}
          return mm
        }
      };
    const nO = "$message",
      gO = "$timestamp",
      YO = new Set([nO, gO]),
      vO = {
        enabled: !0,
        max_bytes: 32768
      };

    function cO(mm) {
      var xm;
      return mm ? {
        enabled: null !== (xm = mm.enabled) && void 0 !== xm ? xm : vO.enabled,
        max_bytes: yO(mm.max_bytes, vO.max_bytes)
      } : PX({}, vO)
    }
    var KO = class {
      constructor(mm) {
        this._entries = [], this._totalBytes = 0, this._config = cO(mm)
      }
      setConfig(mm) {
        this._config = cO(mm), this._trimToMaxBytes()
      }
      add(mm) {
        const xm = function(mm) {
          let xm;
          try {
            xm = VQ(mm)
          } catch (mm) {
            return
          }
          try {
            const mm = JSON.parse(xm);
            if (!AQ(mm)) return;
            const Qm = mm,
              am = Qm[nO],
              Xm = Qm[gO];
            if (!oQ(am) || 0 === am.trim().length) return;
            if (!oQ(Xm) && !dQ(Xm)) return;
            return {
              step: Qm,
              json: xm
            }
          } catch (mm) {
            return
          }
        }(mm);
        if (!xm) return;
        const Qm = function(mm) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(mm).length;
          const xm = encodeURIComponent(mm);
          let Qm = 0;
          for (let am = 0; xm.length > am; am++) "%" === xm[am] ? (Qm += 1, am += 2) : Qm += 1;
          return Qm
        }(xm.json);
        Qm > this._config.max_bytes || (this._entries.push({
          step: xm.step,
          bytes: Qm
        }), this._totalBytes += Qm, this._trimToMaxBytes())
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

    function yO(mm, xm) {
      if (!dQ(mm) || 1 / 0 === mm || -1 / 0 === mm) return xm;
      const Qm = Math.floor(mm);
      return 0 > Qm ? xm : Qm
    }
    const eO = mm => {
      if ("string" != typeof mm) return mm;
      try {
        return JSON.parse(mm)
      } catch (Xm) {
        return mm
      }
    };

    function FO(mm) {
      return "string" == typeof mm || mm
    }

    function bO(mm) {
      return "string" == typeof mm ? mm : void 0
    }
    const VO = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      DO = "NativeGzipValidationError",
      uO = mm => mm.length >= 2 && 31 === mm[0] && 139 === mm[1],
      PO = (mm, xm) => mm === cQ.GZipJS || xm === cQ.GZipJS || "gzip" === xm,
      tO = mm => !(!mm || "object" != typeof mm) && "NotReadableError" === ("name" in mm ? String(mm.name) : "");
    let JO;
    const AO = mm => {
        throw cX(DO, `Native gzip produced invalid output: ${mm}`)
      },
      ZO = (kO = iQ((function*(mm, xm) {
        18 > mm.size && AO("too-short");
        const Qm = new Uint8Array(yield mm.slice(0, 10).arrayBuffer());
        uO(Qm) && 8 === Qm[2] || AO("invalid-header");
        const am = new DataView(yield mm.slice(mm.size - 8).arrayBuffer());
        am.getUint32(0, !0) !== (mm => {
          const xm = (() => {
            if (JO) return JO;
            JO = [];
            for (let mm = 0; 256 > mm; mm++) {
              let xm = mm;
              for (let mm = 0; 8 > mm; mm++) xm = 1 & xm ? 3988292384 ^ xm >>> 1 : xm >>> 1;
              JO[mm] = xm >>> 0
            }
            return JO
          })();
          let Qm = 4294967295;
          for (let am = 0; mm.length > am; am++) Qm = xm[255 & (Qm ^ mm[am])] ^ Qm >>> 8;
          return (4294967295 ^ Qm) >>> 0
        })(xm) && AO("invalid-crc");
        const Xm = xm.length >>> 0;
        am.getUint32(4, !0) !== Xm && AO("invalid-size")
      })), function(mm, xm) {
        return kO.apply(this, arguments)
      });
    var kO;

    function oO() {
      return oO = iQ((function*(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qm = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const xm = (new TextEncoder).encode(mm),
            Qm = new globalThis.CompressionStream("gzip"),
            Xm = Qm.writable.getWriter(),
            Om = Xm.write(xm).then((() => Xm.close())).catch((am = iQ((function*(mm) {
              try {
                yield Xm.abort(mm)
              } catch (mm) {}
              throw mm
            })), function(mm) {
              return am.apply(this, arguments)
            })),
            nm = new Response(Qm.readable).blob(),
            [gm] = yield Promise.all([nm, Om]);
          return yield ZO(gm, xm), gm
        } catch (mm) {
          if (null == Qm ? void 0 : Qm.rethrow) throw mm;
          return xm && console.error("Failed to gzip compress data", mm), null
        }
        var am
      })), oO.apply(this, arguments)
    }

    function SO(mm, xm) {
      if (null == mm) return {};
      var Qm, am, Xm = function(mm, xm) {
        if (null == mm) return {};
        var Qm = {};
        for (var am in mm)
          if ({}.hasOwnProperty.call(mm, am)) {
            if (xm.includes(am)) continue;
            Qm[am] = mm[am]
          } return Qm
      }(mm, xm);
      if (Object.getOwnPropertySymbols) {
        var Om = Object.getOwnPropertySymbols(mm);
        for (am = 0; Om.length > am; am++) xm.includes(Qm = Om[am]) || {}.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
      }
      return Xm
    }
    const TO = "[redacted]",
      rO = /^[A-Za-z0-9+/\n\r]+=*$/,
      dO = /^[A-Za-z0-9_-]+={0,2}$/,
      sO = /[-_]/,
      GO = /^data:[^,\s]*;base64,/i,
      fO = /^[A-Za-z0-9+/_-]+={0,2}$/,
      hO = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      UO = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      NO = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      wO = /[\s<>"]/,
      IO = new RegExp(NO.source, "i"),
      EO = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      BO = new RegExp(`^${EO.source}`, "i"),
      pO = new RegExp(EO.source, "gi"),
      lO = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      MO = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      iO = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      WO = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      jO = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      qO = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      zO = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      LO = /\b\d(?:[ ./-]?\d){12,}\b/g,
      CO = /\d+/g,
      RO = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      HO = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function mn(mm) {
      return function(mm) {
        return UO.test(mm)
      }(mm) || lO.test(mm) || MO.test(mm)
    }

    function xn(mm) {
      return mm.split("&", 129).length > 128
    }

    function Qn(mm, xm, Qm) {
      return mn(mm) || xm.includes(";") && function(mm) {
        return mm.split(";").some((mm => mn(mm.split("=", 1)[0])))
      }(xm) ? TO : IO.test(xm) ? Qm ? Yn(xm, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : TO : xm
    }

    function an(mm, xm) {
      const Qm = new URLSearchParams;
      let am = !1,
        Xm = !1;
      for (const [Om, nm] of new URLSearchParams(mm)) {
        const mm = vn(Om),
          gm = vn(nm);
        am || (am = mm !== Om || gm !== nm);
        const Ym = Qn(mm, gm, xm);
        am || (am = Ym !== gm), Xm = mn(mm) || Ym !== gm, Qm.append(mm, Ym)
      }
      return {
        changed: am,
        lastFieldSensitive: Xm,
        serialized: Qm.toString()
      }
    }

    function Xn(mm, xm) {
      if (!mm.includes("=")) return {
        value: On(mm, xm),
        lastFieldSensitive: !1
      };
      const Qm = an(mm, xm);
      return {
        value: Qm.changed ? Qm.serialized : mm,
        lastFieldSensitive: Qm.lastFieldSensitive
      }
    }

    function On(mm, xm) {
      return xm ? Yn(mm, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : IO.test(mm) ? TO : mm
    }

    function nn(mm, xm, Qm) {
      return "#" === mm ? !xm.fragment && (xm.fragment = !0) : "?" === mm && (xm.fragment ? "=" !== Qm && !xm.fragmentQuery && (xm.fragmentQuery = !0) : !xm.query && (xm.query = !0))
    }

    function gn(mm, xm) {
      var Qm;
      if (mm.length > 8192 && BO.test(mm)) return TO;
      const {
        address: am,
        suffix: Xm
      } = xm.stripPunctuation ? function(mm) {
        let xm = mm.length;
        for (; xm > 0 && ".,;:!?)]}'".includes(mm[xm - 1]);) xm--;
        return {
          address: mm.slice(0, xm),
          suffix: mm.slice(xm)
        }
      }(mm) : {
        address: mm,
        suffix: ""
      };
      let Om;
      try {
        Om = new URL(am)
      } catch (mm) {
        return TO + Xm
      }
      const nm = Om.search.slice(1),
        gm = "" !== Om.hash,
        Ym = function(mm) {
          const xm = mm.slice(1),
            Qm = xm.indexOf("?");
          return 0 > Qm ? {
            head: xm,
            tail: null
          } : {
            head: xm.slice(0, Qm),
            tail: xm.slice(Qm + 1)
          }
        }(Om.hash);
      if (xn(nm) || xn(Ym.head) || xn(null !== (Qm = Ym.tail) && void 0 !== Qm ? Qm : "")) return TO + Xm;
      let cm = !1;
      (Om.username || Om.password) && (Om.username = TO, Om.password = "", cm = !0);
      const Km = an(nm, xm.allowNestedUrls);
      Km.changed && (Om.search = Km.serialized, cm = !0);
      const ym = Xn(Ym.head, xm.allowNestedUrls),
        em = null === Ym.tail ? null : (Fm = Ym.tail, ym.lastFieldSensitive ? {
          value: "" === Fm ? "" : TO,
          lastFieldSensitive: !0
        } : Xn(Fm, xm.allowNestedUrls));
      var Fm;
      const bm = null === em ? ym.value : `${ym.value}?${em.value}`;
      bm !== Om.hash.slice(1) && (Om.hash = bm, cm = !0);
      const Vm = gm ? null != em ? em : ym : Km;
      return (cm ? vn(Om.toString()) : am) + (Vm.lastFieldSensitive ? "" : Xm)
    }

    function Yn(mm, xm) {
      return mm.replace(NO, (Qm => function(mm, xm) {
        const Qm = function(mm) {
          if (!mm.includes("://")) return [];
          const xm = [...mm.matchAll(pO)].map((mm => mm.index)),
            Qm = [],
            am = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Xm = 0,
            Om = !1,
            nm = "";
          for (let gm = 0; mm.length > gm && xm.length > Xm; gm++) {
            xm[Xm] === gm && (gm > 0 && "=" !== nm && Qm.push(gm), Xm++);
            const Ym = mm[gm];
            nn(Ym, am, nm) ? (nm = Ym, Om = !0) : Om && "=&".includes(Ym) && (nm = Ym)
          }
          return Qm
        }(mm);
        if (0 === Qm.length) return gn(mm, xm);
        let am = "",
          Xm = 0;
        for (const Om of Qm) am += gn(mm.slice(Xm, Om), PX(PX({}, xm), {}, {
          stripPunctuation: !1
        })), Xm = Om;
        return am + gn(mm.slice(Xm), xm)
      }(Qm, PX(PX({}, xm), {}, {
        stripPunctuation: xm.stripPunctuation && Qm.length !== mm.length
      }))))
    }

    function vn(mm) {
      return mm.replace(hO, TO)
    }

    function cn(mm) {
      let xm = 0,
        Qm = !1;
      for (let am = mm.length - 1; am >= 0; am--) {
        let Xm = mm.charCodeAt(am) - 48;
        if (0 > Xm || Xm > 9) return !1;
        Qm && (Xm *= 2, Xm > 9 && (Xm -= 9)), xm += Xm, Qm = !Qm
      }
      return xm % 10 == 0
    }

    function Kn(mm) {
      const xm = [];
      for (let Om = CO.exec(mm); null !== Om; Om = CO.exec(mm)) xm.push({
        digits: Om[0],
        start: Om.index,
        end: Om.index + Om[0].length
      });
      let Qm = "",
        am = 0,
        Xm = 0;
      for (; xm.length > Xm;) {
        let Om = "",
          nm = -1;
        for (let mm = Xm; xm.length > mm && (Om += xm[mm].digits, 19 >= Om.length); mm++) Om.length >= 13 && cn(Om) && (nm = mm);
        0 > nm ? Xm++ : (Qm += mm.slice(am, xm[Xm].start) + TO, am = xm[nm].end, Xm = nm + 1)
      }
      return Qm + mm.slice(am)
    }
    const yn = {}.propertyIsEnumerable;

    function en(mm, xm) {
      try {
        return Vn(mm, xm, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (mm) {
        return []
      }
    }

    function Fn(mm, xm, Qm, am) {
      if (0 >= Qm.remainingNodes) return {
        stringValue: QX
      };
      if (Qm.remainingNodes--, GQ(mm)) return {
        boolValue: mm
      };
      if ("bigint" == typeof mm) return function(mm, xm) {
        const Qm = mm.toString(),
          am = BigInt("9223372036854775808");
        return mm >= am || -am > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
          stringValue: Qm
        }) : {
          intValue: Qm
        }
      }(mm, xm);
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
          const Qm = BigInt(mm).toString();
          return mm >= 0x8000000000000000 || -0x8000000000000000 > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
            stringValue: Qm
          }) : {
            intValue: Qm
          }
        }
        return {
          doubleValue: mm
        }
      }
      if ("string" == typeof mm) return {
        stringValue: XX(mm)
      };
      if ("function" == typeof mm) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof mm) return {
        stringValue: String(mm)
      };
      if ("object" == typeof mm && null !== mm) {
        if (Qm.ancestors.has(mm)) return {
          stringValue: "[Circular]"
        };
        if (am >= 20) return {
          stringValue: QX
        };
        if (mm instanceof Date) {
          const xm = mm.getTime(),
            Qm = Number.isFinite(xm) ? mm.toISOString() : String(mm);
          return {
            stringValue: "string" == typeof Qm ? XX(Qm) : String(Qm)
          }
        }
        Qm.ancestors.add(mm);
        try {
          try {
            const Xm = mm.toJSON;
            if ("function" == typeof Xm) return Fn(Xm.call(mm), xm, Qm, am + 1)
          } catch (mm) {}
          return tQ(mm) ? {
            arrayValue: {
              values: bn(mm, xm, Qm, am + 1)
            }
          } : {
            kvlistValue: {
              values: Vn(mm, xm, Qm, am + 1)
            }
          }
        } finally {
          Qm.ancestors.delete(mm)
        }
      }
      return {
        stringValue: XX(String(mm))
      }
    }

    function bn(mm, xm, Qm, am) {
      const Xm = [],
        Om = Math.min(mm.length, 1e3);
      let nm = 0;
      for (; Om > nm && Qm.remainingNodes > 0; nm++) try {
        const Om = nm in mm ? mm[nm] : void 0;
        if (rQ(Om)) continue;
        Xm.push(Fn(Om, xm, Qm, am))
      } catch (mm) {
        Xm.push({
          stringValue: aX
        })
      }
      return mm.length > nm && Xm.push({
        stringValue: QX
      }), Xm
    }

    function Vn(mm, xm, Qm, am) {
      const Xm = [];
      for (const Om in mm)
        if (yn.call(mm, Om)) {
          if (!Om) {
            null == xm || xm.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Xm.length >= 1e3 || 0 >= Qm.remainingNodes) {
            null == xm || xm.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const nm = mm[Om];
            if (TQ(nm) || kQ(nm)) continue;
            Xm.push({
              key: XX(Om),
              value: Fn(nm, xm, Qm, am)
            })
          } catch (mm) {
            Xm.push({
              key: XX(Om),
              value: {
                stringValue: aX
              }
            })
          }
        } return Xm
    }

    function Dn(mm, xm, Qm) {
      return PX(PX(PX(PX({}, OX({}, mm.resourceAttributes)), {}, {
        "service.name": mm.serviceName || "unknown_service"
      }, mm.environment && {
        "deployment.environment": mm.environment
      }), mm.serviceVersion && {
        "service.version": mm.serviceVersion
      }), {}, {
        "telemetry.sdk.name": xm,
        "telemetry.sdk.version": Qm
      })
    }
    const un = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Pn(mm, xm) {
      const Qm = OX({}, mm),
        am = {};
      for (const Xm of un)({}).hasOwnProperty.call(Qm, Xm) && (am[Xm] = Qm[Xm], delete Qm[Xm]);
      return [...en(Qm, xm), ...en(am, xm)]
    }
    const tn = {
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
      Jn = {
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
      An = Jn.info;

    function Zn(mm) {
      try {
        return XX(String(mm))
      } catch (mm) {
        return aX
      }
    }

    function kn(mm, xm, Qm, am) {
      const Xm = mm.level || "info",
        {
          text: Om,
          number: nm
        } = Jn[Xm] || An,
        gm = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(mm) + "000000"
        }(dQ(am) ? am : void 0),
        Ym = {};
      xm.distinctId && (Ym.posthogDistinctId = xm.distinctId), xm.sessionId && (Ym.sessionId = xm.sessionId), xm.windowId && (Ym["window.id"] = xm.windowId), rQ(xm.sessionStartTimestamp) || (Ym.sessionStartTimestamp = String(xm.sessionStartTimestamp)), rQ(xm.lastActivityTimestamp) || (Ym.lastActivityTimestamp = String(xm.lastActivityTimestamp)), xm.currentUrl && (Ym["url.full"] = xm.currentUrl), xm.screenName && (Ym["screen.name"] = xm.screenName), xm.appState && (Ym["app.state"] = xm.appState), xm.activeFeatureFlags && xm.activeFeatureFlags.length > 0 && (Ym.feature_flags = xm.activeFeatureFlags);
      const cm = PX({}, Ym),
        Km = mm.attributes;
      if (Km) {
        let mm = [];
        try {
          mm = Object.keys(Km)
        } catch (xm) {
          mm = []
        }
        for (const Qm of mm) {
          let mm;
          try {
            mm = Km[Qm]
          } catch (xm) {
            mm = aX
          }
          Object.defineProperty(cm, Qm, {
            value: mm,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const ym = {
        timeUnixNano: gm,
        observedTimeUnixNano: gm,
        severityNumber: nm,
        severityText: Om,
        body: {
          stringValue: Zn(mm.body)
        },
        attributes: en(cm, Qm)
      };
      return mm.trace_id && (ym.traceId = mm.trace_id), mm.span_id && (ym.spanId = mm.span_id), kQ(mm.trace_flags) || (ym.flags = mm.trace_flags), ym
    }

    function Sn(mm, xm, Qm) {
      return Dn(mm, xm, Qm)
    }

    function Tn(mm, xm, Qm, am) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Pn(xm)
          },
          scopeLogs: [{
            scope: {
              name: Qm,
              version: am
            },
            logRecords: mm
          }]
        }]
      }
    }
    var rn = class {
      constructor(mm) {
        this._onFire = mm, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(mm) {
        this.clear(), this._firesAt = Date.now() + mm, this._timer = eX((() => {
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

    function dn() {
      return .75 + .5 * Math.random()
    }

    function sn(mm, xm, Qm, am) {
      const Xm = Math.min(Math.max(0, xm - 1), 6),
        Om = mm * Math.pow(2, Xm);
      return Math.round((void 0 === am ? Om : Math.min(Om, Math.max(am, mm))) * Qm)
    }
    var Gn = class {
      constructor(mm, xm, Qm, am, Xm) {
        let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          nm = arguments.length > 6 ? arguments[6] : void 0;
        var gm;
        this._instance = mm, this._config = xm, this._logger = Qm, this._getContext = am, this._onReady = Xm, this._waitForStoragePersist = Om, this._scopeName = nm, this._flushTimer = new rn((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new gX, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = xm.maxBufferSize, this._maxQueueSize = Math.max(null !== (gm = xm.maxQueueSize) && void 0 !== gm ? gm : xm.maxBufferSize, xm.maxBufferSize), this._flushIntervalMs = xm.flushIntervalMs, this._maxBatchRecordsPerPost = xm.maxBatchRecordsPerPost, this._rateCapWindowMs = xm.rateCapWindowMs, this._maxLogsPerInterval = xm.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(vQ.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(mm, xm) {
        var Qm;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == mm ? void 0 : mm.body)) return;
        const am = this._runBeforeSend(mm);
        if (null === am) return;
        if (!am.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Xm = {
          record: kn(am, null !== (Qm = null == xm ? void 0 : xm.context) && void 0 !== Qm ? Qm : this._getContext(), this._logger, null == xm ? void 0 : xm.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Xm)))
      }
      _runBeforeSend(mm) {
        const xm = this._config.beforeSend;
        if (!xm) return mm;
        const Qm = tQ(xm) ? xm : [xm];
        let am = mm;
        for (const Xm of Qm) try {
          const mm = Xm(am);
          if (!mm) return this._logger.info("Log was rejected in beforeSend function"), null;
          am = mm
        } catch (mm) {
          return this._logger.error("Error in beforeSend function for log:", mm), null
        }
        return am
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const mm = Date.now(),
          xm = mm - this._intervalWindowStart;
        return this._rateCapWindowMs > xm && xm >= 0 || (this._intervalWindowStart = mm, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var mm = this;
        return iQ((function*() {
          if (!mm._instance.isDisabled) return mm._flushPromise || (mm._flushPromise = mm._flushInner().finally((() => {
            mm._flushPromise = null
          }))), mm._flushPromise
        }))()
      }
      _flushInner() {
        var mm = this;
        return iQ((function*() {
          var xm;
          mm._flushTimer.clear();
          let Qm = null !== (xm = mm._instance.getPersistedProperty(vQ.LogsQueue)) && void 0 !== xm ? xm : [];
          if (0 === Qm.length) return;
          const am = Qm.length;
          let Xm = 0;
          for (; Qm.length > 0 && am > Xm;) {
            var Om, nm;
            const xm = mm._queueGeneration;
            mm._evictedSinceAdvance = 0;
            const am = Math.min(Qm.length, mm._maxBatchRecordsPerPost),
              gm = Qm.slice(0, am),
              Ym = Tn(gm.map((mm => mm.record)), mm._buildResourceAttributes(), null !== (Om = mm._scopeName) && void 0 !== Om ? Om : mm._instance.getLibraryId(), mm._instance.getLibraryVersion()),
              cm = yield mm._instance._sendLogsBatch(Ym);
            if (mm._queueGeneration !== xm) return;
            if ("too-large" === cm.kind && gm.length > 1) mm._maxBatchRecordsPerPost = Math.max(1, Math.floor(gm.length / 2)), mm._logger.warn(`Logs batch of size ${gm.length} was too large for the ingestion endpoint, reducing batch size to ${mm._maxBatchRecordsPerPost}`);
            else {
              if (mm._retryAfter.record(cm), mm._flushTimer.pending && mm._flushTimer.arm(Math.max(mm._flushIntervalMs, mm._retryAfter.remainingMs())), "retry-later" === cm.kind) throw cm.error;
              if ("too-large" === cm.kind ? mm._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === cm.kind && mm._config.maxBatchRecordsPerPost > mm._maxBatchRecordsPerPost && (mm._maxBatchRecordsPerPost = Math.min(mm._config.maxBatchRecordsPerPost, mm._maxBatchRecordsPerPost + 1)), yield mm._persistQueueAdvance(gm.length), Qm = null !== (nm = mm._instance.getPersistedProperty(vQ.LogsQueue)) && void 0 !== nm ? nm : [], Xm += gm.length, "fatal" === cm.kind) throw cm.error
            }
          }
        }))()
      }
      _persistQueueAdvance(mm) {
        var xm = this;
        return iQ((function*() {
          var Qm;
          const am = Math.max(0, mm - xm._evictedSinceAdvance),
            Xm = null !== (Qm = xm._instance.getPersistedProperty(vQ.LogsQueue)) && void 0 !== Qm ? Qm : [];
          xm._instance.setPersistedProperty(vQ.LogsQueue, Xm.slice(am)), yield xm._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Sn(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(mm) {
        var xm;
        if (this._instance.optedOut) return;
        const Qm = null !== (xm = this._instance.getPersistedProperty(vQ.LogsQueue)) && void 0 !== xm ? xm : [];
        this._maxQueueSize > Qm.length || (Qm.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Qm.push(mm), this._instance.setPersistedProperty(vQ.LogsQueue, Qm), this._maxBufferSize > Qm.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(sn(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const mm = this._instance.getPersistedProperty(vQ.LogsQueue);
        return !!mm && mm.length > 0
      }
      shutdown(mm) {
        var xm = this;
        return iQ((function*() {
          xm._flushTimer.clear();
          const Qm = xm.flush().catch((() => {}));
          void 0 !== mm ? yield FX(Qm, mm): yield Qm
        }))()
      }
      flushWithTimeout(mm) {
        var xm = this;
        return iQ((function*() {
          const Qm = xm.flush();
          yield FX(Qm, mm, (() => {
            Qm.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (mm => {
          this._consecutiveFlushFailures++, this._flushJitter = dn(), this._logger.error("PostHog logs flush failed:", mm)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const fn = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function hn(mm) {
      return String(mm) + "000000"
    }

    function Un(mm, xm, Qm, am) {
      let Xm = "";
      return am && (Xm = Object.keys(am).sort().map((mm => `${JSON.stringify(mm)}:${JSON.stringify(am[mm])}`)).join(",")), `${mm}\0${xm}\0${null!=Qm?Qm:""}\0${Xm}`
    }
    var Nn = class {
      constructor(mm, xm, Qm) {
        this._instance = mm, this._config = xm, this._logger = Qm, this._series = new Map, this._flushTimer = new rn((() => this.flush().catch((mm => {
          this._logger.error("Metrics flush failed:", mm)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new gX, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qm = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: mm,
          type: "count",
          value: xm,
          unit: null == Qm ? void 0 : Qm.unit,
          attributes: null == Qm ? void 0 : Qm.attributes
        })
      }
      gauge(mm, xm, Qm) {
        this._capture({
          name: mm,
          type: "gauge",
          value: xm,
          unit: null == Qm ? void 0 : Qm.unit,
          attributes: null == Qm ? void 0 : Qm.attributes
        })
      }
      histogram(mm, xm, Qm) {
        this._capture({
          name: mm,
          type: "histogram",
          value: xm,
          unit: null == Qm ? void 0 : Qm.unit,
          attributes: null == Qm ? void 0 : Qm.attributes
        })
      }
      flush() {
        var mm = this;
        const xm = this._flushPromise,
          Qm = function() {
            var Qm = iQ((function*() {
              xm && (yield xm.catch((() => {}))), yield mm._doFlush()
            }));
            return function() {
              return Qm.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Qm && (this._flushPromise = null)
          }));
        return this._flushPromise = Qm, Qm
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
        const xm = this._runBeforeSend(mm);
        if (null === xm) return;
        if (!xm.name || "string" != typeof xm.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof xm.value || !Number.isFinite(xm.value)) return void this._logger.warn(`Dropping metric '${xm.name}': value must be a finite number`);
        if ("count" === xm.type && 0 > xm.value) return void this._logger.warn(`Dropping count '${xm.name}': counters are monotonic, value must be >= 0`);
        let Qm, am;
        try {
          Qm = xm.attributes ? PX({}, xm.attributes) : void 0, am = Un(xm.type, xm.name, xm.unit, Qm)
        } catch (mm) {
          return void this._logger.warn(`Dropping metric '${xm.name}': attributes could not be serialized`, mm)
        }
        let Xm = this._series.get(am);
        if (!Xm) {
          if (!this._admitNewSeries()) return;
          Xm = {
            name: xm.name,
            type: xm.type,
            unit: xm.unit,
            attributes: Qm,
            windowStartMs: Date.now()
          }, this._series.set(am, Xm)
        }
        const Om = this._typeByName.get(xm.name);
        void 0 === Om ? this._typeByName.set(xm.name, xm.type) : Om === xm.type || this._typeCollisionWarned.has(xm.name) || (this._typeCollisionWarned.add(xm.name), this._logger.warn(`Metric name '${xm.name}' is already used as a ${Om}; recording it as a ${xm.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Xm, xm.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(mm, xm) {
        switch (mm.type) {
          case "count":
            var Qm;
            mm.total = (null !== (Qm = mm.total) && void 0 !== Qm ? Qm : 0) + xm;
            break;
          case "gauge":
            mm.last = xm;
            break;
          case "histogram": {
            mm.hist || (mm.hist = {
              count: 0,
              sum: 0,
              min: xm,
              max: xm,
              bucketCounts: new Array(fn.length + 1).fill(0)
            });
            const Qm = mm.hist;
            Qm.count += 1, Qm.sum += xm, Qm.min = Math.min(Qm.min, xm), Qm.max = Math.max(Qm.max, xm), Qm.bucketCounts[function(mm, xm) {
              for (let Qm = 0; xm.length > Qm; Qm++)
                if (xm[Qm] >= mm) return Qm;
              return xm.length
            }(xm, fn)] += 1;
            break
          }
        }
      }
      _runBeforeSend(mm) {
        const xm = this._config.beforeSend;
        if (!xm) return mm;
        const Qm = tQ(xm) ? xm : [xm];
        let am = mm;
        for (const Xm of Qm) try {
          const mm = Xm(am);
          if (!mm) return this._logger.info("Metric was rejected in beforeSend function"), null;
          am = mm
        } catch (mm) {
          return this._logger.error("Error in beforeSend function for metric:", mm), null
        }
        return am
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(sn(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var mm = this;
        return iQ((function*() {
          if (mm._flushTimer.clear(), 0 === mm._series.size) return;
          const xm = mm._series;
          mm._series = new Map, mm._seriesCapWarned = !1, mm._typeByName = new Map, mm._typeCollisionWarned = new Set;
          const Qm = mm._generation,
            am = yield mm._instance._sendMetricsBatch(mm._buildPayload(xm));
          if (Qm === mm._generation) switch (mm._retryAfter.record(am), "retry-later" === am.kind ? (mm._consecutiveFlushFailures++, mm._flushJitter = dn()) : (mm._consecutiveFlushFailures = 0, mm._flushJitter = 1), mm._flushTimer.pending && mm._flushTimer.arm(mm._nextFlushDelay()), am.kind) {
            case "ok":
              return;
            case "retry-later":
              return mm._mergeWindowBack(xm), void mm._flushTimer.armNoEarlierThan(mm._nextFlushDelay());
            case "too-large":
              return void mm._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void mm._logger.error("Failed to send metrics batch:", am.error)
          }
        }))()
      }
      _buildPayload(mm) {
        return xm = this._buildMetrics(mm), Qm = function(mm, xm, Qm) {
          return Dn(mm, xm, Qm)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), am = this._instance.getLibraryId(), Xm = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Pn(Qm)
            },
            scopeMetrics: [{
              scope: {
                name: am,
                version: Xm
              },
              metrics: xm
            }]
          }]
        };
        var xm, Qm, am, Xm
      }
      _buildMetrics(mm) {
        const xm = hn(Date.now()),
          Qm = new Map;
        for (const nm of mm.values()) {
          var am;
          const mm = Un(nm.type, nm.name, nm.unit, void 0);
          let gm = Qm.get(mm);
          gm || (gm = PX({
            name: nm.name
          }, nm.unit && {
            unit: nm.unit
          }), "count" === nm.type ? gm.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === nm.type ? gm.gauge = {
            dataPoints: []
          } : gm.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Qm.set(mm, gm));
          const Ym = en(null !== (am = nm.attributes) && void 0 !== am ? am : {}, this._logger),
            cm = hn(nm.windowStartMs);
          if ("count" === nm.type) {
            var Xm;
            const mm = {
              attributes: Ym,
              startTimeUnixNano: cm,
              timeUnixNano: xm,
              asDouble: null !== (Xm = nm.total) && void 0 !== Xm ? Xm : 0
            };
            gm.sum.dataPoints.push(mm)
          } else if ("gauge" === nm.type) {
            var Om;
            const mm = {
              attributes: Ym,
              timeUnixNano: xm,
              asDouble: null !== (Om = nm.last) && void 0 !== Om ? Om : 0
            };
            gm.gauge.dataPoints.push(mm)
          } else nm.hist && gm.histogram.dataPoints.push({
            attributes: Ym,
            startTimeUnixNano: cm,
            timeUnixNano: xm,
            count: nm.hist.count,
            sum: nm.hist.sum,
            min: nm.hist.min,
            max: nm.hist.max,
            bucketCounts: nm.hist.bucketCounts,
            explicitBounds: fn
          })
        }
        return Array.from(Qm.values())
      }
      _mergeWindowBack(mm) {
        for (const [am, Xm] of mm) {
          const mm = this._series.get(am);
          if (mm) switch (mm.windowStartMs = Math.min(mm.windowStartMs, Xm.windowStartMs), mm.type) {
            case "count":
              var xm, Qm;
              mm.total = (null !== (xm = mm.total) && void 0 !== xm ? xm : 0) + (null !== (Qm = Xm.total) && void 0 !== Qm ? Qm : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Xm.hist)
                if (mm.hist) {
                  mm.hist.count += Xm.hist.count, mm.hist.sum += Xm.hist.sum, mm.hist.min = Math.min(mm.hist.min, Xm.hist.min), mm.hist.max = Math.max(mm.hist.max, Xm.hist.max);
                  for (let xm = 0; mm.hist.bucketCounts.length > xm; xm++) mm.hist.bucketCounts[xm] += Xm.hist.bucketCounts[xm]
                } else mm.hist = Xm.hist
          } else this._admitNewSeries() && this._series.set(am, Xm)
        }
      }
    };
    const wn = function(mm) {
        let {
          debugEnabled: xm
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = {
          _log(Qm) {
            let am;
            try {
              am = typeof window > "u" ? void 0 : window
            } catch (mm) {
              return
            }
            for (var Om = arguments.length, nm = new Array(Om > 1 ? Om - 1 : 0), gm = 1; gm < Om; gm++) nm[gm - 1] = arguments[gm];
            am && (Xm.DEBUG || am.POSTHOG_DEBUG || xm) && !kQ(am.console) && am.console && ("__rrweb_original__" in am.console[Qm] ? am.console[Qm].__rrweb_original__ : am.console[Qm])(mm, ...nm)
          },
          debug() {
            for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
            Qm._log("debug", ...xm)
          },
          info() {
            for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
            Qm._log("log", ...xm)
          },
          warn() {
            for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
            Qm._log("warn", ...xm)
          },
          error() {
            for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
            Qm._log("error", ...xm)
          },
          critical() {
            for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
            console.error(mm, ...Qm)
          },
          uninitializedWarning(mm) {
            Qm.error(`You must initialize PostHog before calling ${mm}`)
          },
          createLogger: (xm, Qm) => wn(`${mm} ${xm}`, Qm)
        };
        return Qm
      },
      In = wn("[PostHog.js]"),
      En = In.createLogger;

    function Bn(mm, xm) {
      tQ(mm) && mm.forEach(xm)
    }

    function pn(mm, xm) {
      if (!rQ(mm))
        if (tQ(mm)) mm.forEach(xm);
        else if ((mm => mm instanceof FormData)(mm)) mm.forEach(((mm, Qm) => xm(mm, Qm)));
      else
        for (const Qm in mm) uQ.call(mm, Qm) && xm(mm[Qm], Qm)
    }
    const Mn = function(mm) {
      for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
      for (const Xm of Qm)
        for (const xm in Xm) void 0 !== Xm[xm] && (mm[xm] = Xm[xm]);
      return mm
    };

    function Wn(mm) {
      const xm = Object.keys(mm);
      let Qm = xm.length;
      const am = new Array(Qm);
      for (; Qm--;) am[Qm] = [xm[Qm], mm[xm[Qm]]];
      return am
    }
    const jn = function(mm) {
        return function() {
          try {
            for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
            return mm.apply(this, Qm)
          } catch (mm) {
            In.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), In.critical(mm)
          }
        }
      },
      qn = function(mm) {
        const xm = {};
        return pn(mm, (function(mm, Qm) {
          (oQ(mm) && mm.length > 0 || dQ(mm)) && (xm[Qm] = mm)
        })), xm
      };

    function zn(mm) {
      const xm = PX({}, mm);
      for (const Qm of ["name", "message", "stack", "cause", "errors"]) try {
        Qm in mm && (xm[Qm] = mm[Qm])
      } catch (mm) {}
      return xm
    }
    const Ln = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Cn(mm) {
      const xm = null == mm ? void 0 : mm.hostname;
      if (!oQ(xm)) return !1;
      const Qm = xm.split(".").slice(-2).join(".");
      for (const am of Ln)
        if (Qm === am) return !1;
      return !0
    }

    function Rn(mm, xm, Qm, am) {
      const {
        capture: Xm = !1,
        passive: Om = !0
      } = null != am ? am : {};
      null == mm || mm.addEventListener(xm, Qm, {
        capture: Xm,
        passive: Om
      })
    }

    function Hn(mm) {
      return "ph_toolbar_internal" === mm.name
    }
    const mg = mm => {
      if (mQ) {
        try {
          const xm = mm + "=",
            Qm = mQ.cookie.split(";").filter((mm => mm.length));
          for (let mm = 0; Qm.length > mm; mm++) {
            let am = Qm[mm];
            for (;
              " " == am.charAt(0);) am = am.substring(1, am.length);
            if (0 === am.indexOf(xm)) return decodeURIComponent(am.substring(xm.length, am.length))
          }
        } catch (mm) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(mm) {
      return 0 > mm ? Math.ceil(mm) : Math.floor(mm)
    }), Number.isInteger || (Number.isInteger = function(mm) {
      return dQ(mm) && isFinite(mm) && Math.floor(mm) === mm
    });
    var xg = class mm {
        constructor(mm) {
          if (this.bytes = mm, 16 !== mm.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(xm, Qm, am, Xm) {
          if (!Number.isInteger(xm) || !Number.isInteger(Qm) || !Number.isInteger(am) || !Number.isInteger(Xm) || 0 > xm || 0 > Qm || 0 > am || 0 > Xm || xm > 0xffffffffffff || Qm > 4095 || am > 1073741823 || Xm > 4294967295) throw new RangeError("invalid field value");
          const Om = new Uint8Array(16);
          return Om[0] = xm / Math.pow(2, 40), Om[1] = xm / Math.pow(2, 32), Om[2] = xm / Math.pow(2, 24), Om[3] = xm / Math.pow(2, 16), Om[4] = xm / 256, Om[5] = xm, Om[6] = 112 | Qm >>> 8, Om[7] = Qm, Om[8] = 128 | am >>> 24, Om[9] = am >>> 16, Om[10] = am >>> 8, Om[11] = am, Om[12] = Xm >>> 24, Om[13] = Xm >>> 16, Om[14] = Xm >>> 8, Om[15] = Xm, new mm(Om)
        }
        toString() {
          let mm = "";
          for (let xm = 0; this.bytes.length > xm; xm++) mm = mm + (this.bytes[xm] >>> 4).toString(16) + (15 & this.bytes[xm]).toString(16), 3 !== xm && 5 !== xm && 7 !== xm && 9 !== xm || (mm += "-");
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
          for (let xm = 0; 16 > xm; xm++) {
            const Qm = this.bytes[xm] - mm.bytes[xm];
            if (0 !== Qm) return Math.sign(Qm)
          }
          return 0
        }
      },
      Qg = class {
        generate() {
          const mm = this.generateOrAbort();
          if (!kQ(mm)) return mm;
          {
            this._timestamp = 0;
            const mm = this.generateOrAbort();
            if (kQ(mm)) throw new Error("Could not generate UUID after timestamp reset");
            return mm
          }
        }
        generateOrAbort() {
          const mm = (() => {
            const mm = Date.now();
            return dQ(mm) && isFinite(mm) ? Math.min(Math.max(Math.floor(mm), 0), 0xffffffffffff) : 0
          })();
          if (mm > this._timestamp) this._timestamp = mm, this._resetCounter();
          else {
            if (this._timestamp >= mm + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return xg.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Xg
        }
      };
    let ag = mm => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let xm = 0; mm.length > xm; xm++) mm[xm] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return mm
    };
    Cx && !kQ(Cx.crypto) && crypto.getRandomValues && (ag = mm => crypto.getRandomValues(mm));
    var Xg = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (ag(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Og;
    const ng = () => gg().toString(),
      gg = () => (Og || (Og = new Qg)).generate();
    let Yg = "";
    const vg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let cg = null;
    const Kg = {
      _is_supported() {
        if (!TQ(cg)) return cg;
        if (cg = !1, mQ) try {
          const mm = `__ph_cookie_support_${ng()}`;
          Kg._set(mm, "xyz"), cg = '"xyz"' === mg(mm), Kg._remove(mm)
        } catch (am) {
          cg = !1
        }
        return cg
      },
      _error(mm) {
        In.error("cookieStore error: " + mm)
      },
      _get: mg,
      _parse(mm) {
        let xm;
        try {
          xm = JSON.parse(Kg._get(mm)) || {}
        } catch (mm) {}
        return xm
      },
      _set(mm, xm, Qm, am, Xm) {
        if (!mQ) return !1;
        try {
          let Om = "",
            nm = "";
          const gm = function(mm, xm) {
            if (xm) {
              let xm = function(mm) {
                let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mQ;
                if (Yg) return Yg;
                if (!xm) return "";
                if (["localhost", "127.0.0.1"].includes(mm)) return "";
                const Qm = mm.split(".");
                let am = Math.min(Qm.length, 8);
                const Xm = "dmn_chk_" + ng();
                for (; !Yg && am--;) {
                  const mm = Qm.slice(am).join("."),
                    Om = Xm + "=1;domain=." + mm + ";path=/";
                  xm.cookie = Om + ";max-age=3", xm.cookie.includes(Xm) && (xm.cookie = Om + ";max-age=0", Yg = mm)
                }
                return Yg
              }(mm);
              if (!xm) {
                const Qm = (mm => {
                  const xm = mm.match(vg);
                  return xm ? xm[0] : ""
                })(mm);
                Qm !== xm && In.info("Warning: cookie subdomain discovery mismatch", Qm, xm), xm = Qm
              }
              return xm ? "; domain=." + xm : ""
            }
            return ""
          }(mQ.location.hostname, am);
          if (Qm) {
            const mm = new Date;
            mm.setTime(mm.getTime() + 864e5 * Qm), Om = "; expires=" + mm.toUTCString()
          }
          Xm && (nm = "; secure");
          const Ym = mm + "=" + encodeURIComponent(JSON.stringify(xm)) + Om + "; SameSite=Lax; path=/" + gm + nm;
          return Ym.length > 3686.4 && In.warn("cookieStore warning: large cookie, len=" + Ym.length), mQ.cookie = Ym, !0
        } catch (mm) {
          return !1
        }
      },
      _remove(mm, xm) {
        if ((null == mQ ? void 0 : mQ.cookie) && (!xm || !TQ(mg(mm)))) try {
          Kg._set(mm, "", -1, xm)
        } catch (mm) {
          return
        }
      }
    };
    let yg = null;
    const eg = {
        _is_supported() {
          if (!TQ(yg)) return yg;
          let mm = !0;
          if (kQ(Cx)) mm = !1;
          else try {
            const xm = "__mplssupport__";
            eg._set(xm, "xyz"), '"xyz"' !== eg._get(xm) && (mm = !1), eg._remove(xm)
          } catch (Xm) {
            mm = !1
          }
          return mm || In.error("localStorage unsupported; falling back to cookie store"), yg = mm, mm
        },
        _error(mm) {
          In.error("localStorage error: " + mm)
        },
        _get(mm) {
          try {
            return null == Cx ? void 0 : Cx.localStorage.getItem(mm)
          } catch (mm) {
            eg._error(mm)
          }
          return null
        },
        _parse(mm) {
          try {
            return JSON.parse(eg._get(mm)) || {}
          } catch (mm) {}
          return null
        },
        _set(mm, xm) {
          try {
            return null == Cx || Cx.localStorage.setItem(mm, JSON.stringify(xm)), !0
          } catch (mm) {
            eg._error(mm)
          }
          return !1
        },
        _remove(mm) {
          try {
            null == Cx || Cx.localStorage.removeItem(mm)
          } catch (mm) {
            eg._error(mm)
          }
        }
      },
      Fg = [Vm, gm, Fm, Ym, Pm, ym, Km, cm, Dm],
      bg = [om, km, Hm, mx, ox, kx, sm, Px],
      Vg = mm => mm + "_cpm",
      Dg = ["__proto__", "constructor", "prototype"],
      ug = mm => {
        if (!AQ(mm)) return {};
        const xm = {};
        return Object.keys(mm).forEach((Qm => {
          -1 === Dg.indexOf(Qm) && (xm[Qm] = mm[Qm])
        })), xm
      },
      Pg = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Qm = {};
        return [...bg, ...xm].forEach((xm => {
          const am = mm[xm];
          kQ(am) || TQ(am) || "" === am || (Qm[xm] = am)
        })), Qm
      },
      tg = mm => {
        let xm = 5381,
          Qm = 2166136261;
        for (let am = 0; mm.length > am; am++) {
          const Xm = mm.charCodeAt(am);
          xm = 33 * xm ^ Xm, Qm = Math.imul(Qm ^ Xm, 16777619)
        }
        return mm.length.toString(36) + "." + (xm >>> 0).toString(36) + "." + (Qm >>> 0).toString(36)
      },
      Jg = (mm, xm) => ({
        p: xm,
        f: tg(JSON.stringify(mm))
      }),
      Ag = (mm, xm) => {
        if (!xm) return {
          properties: [],
          isValid: !1
        };
        try {
          const Qm = Kg._parse(Vg(mm)),
            am = (null == Qm ? void 0 : Qm.f) === tg(xm) && tQ(Qm.p);
          return {
            properties: am ? Qm.p : [],
            isValid: am
          }
        } catch (mm) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Zg = (mm, xm) => xm + "|" + (Kg._get(Vg(mm)) || ""),
      kg = {},
      og = {
        _is_supported: () => !0,
        _error(mm) {
          In.error("memoryStorage error: " + mm)
        },
        _get: mm => mm in kg ? kg[mm] : null,
        _parse: mm => mm in kg ? kg[mm] : null,
        _set: (mm, xm) => (kg[mm] = xm, !0),
        _remove(mm) {
          delete kg[mm]
        }
      };
    let Sg = null;
    const Tg = {
      _is_supported() {
        if (!TQ(Sg)) return Sg;
        if (Sg = !0, kQ(Cx)) Sg = !1;
        else try {
          const mm = "__support__";
          Tg._set(mm, "xyz"), '"xyz"' !== Tg._get(mm) && (Sg = !1), Tg._remove(mm)
        } catch (am) {
          Sg = !1
        }
        return Sg
      },
      _error(mm) {
        In.error("sessionStorage error: ", mm)
      },
      _get(mm) {
        try {
          return null == Cx ? void 0 : Cx.sessionStorage.getItem(mm)
        } catch (mm) {
          Tg._error(mm)
        }
        return null
      },
      _parse(mm) {
        try {
          return JSON.parse(Tg._get(mm)) || null
        } catch (mm) {}
        return null
      },
      _set(mm, xm) {
        try {
          return null == Cx || Cx.sessionStorage.setItem(mm, JSON.stringify(xm)), !0
        } catch (mm) {
          Tg._error(mm)
        }
        return !1
      },
      _remove(mm) {
        try {
          null == Cx || Cx.sessionStorage.removeItem(mm)
        } catch (mm) {
          Tg._error(mm)
        }
      }
    };
    var rg = class {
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
        this.Txm._set(this._storageKey, mm ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Txm._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: mm,
          opt_out_capturing_cookie_prefix: xm,
          consent_persistence_name: Qm
        } = this._instance.config;
        return Qm || (xm ? xm + mm : "__ph_opt_in_out_" + mm)
      }
      get _storedConsent() {
        const mm = this.Txm._get(this._storageKey);
        return pQ(mm) ? 1 : eQ(lQ, mm) ? 0 : -1
      }
      get Txm() {
        const mm = this._config.opt_out_capturing_persistence_type,
          xm = "localStorage" === mm ? eg : Kg,
          Qm = xm._is_supported() ? xm : og;
        if (!this._persistentStore || this._persistentStore !== Qm) {
          this._persistentStore = Qm;
          const xm = "localStorage" === mm ? Kg : eg;
          xm._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(pQ(xm._get(this._storageKey))), xm._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Hx ? void 0 : Hx.doNotTrack, null == Hx ? void 0 : Hx.msDoNotTrack, YQ.doNotTrack, null == Hx ? void 0 : Hx.globalPrivacyControl].some((mm => pQ(mm)))
      }
    };

    function dg(mm, xm) {
      var Qm;
      const am = null == mm || null === (Qm = mm.config) || void 0 === Qm ? void 0 : Qm.get_current_url;
      if (!JQ(am)) return xm;
      try {
        const mm = am(xm);
        return oQ(mm) && mm ? mm : xm
      } catch (mm) {
        return In.error("Error in get_current_url, falling back to window.location.href", mm), xm
      }
    }

    function sg(mm) {
      var xm;
      return mm instanceof Element && ("__POSTHOG_TOOLBAR__" === mm.id || !!(null === (xm = mm.closest) || void 0 === xm ? void 0 : xm.call(mm, ".toolbar-global-fade-container")))
    }

    function Gg(mm) {
      return !!mm && 1 === mm.nodeType
    }

    function fg(mm, xm) {
      return !!mm && !!mm.tagName && mm.tagName.toLowerCase() === xm.toLowerCase()
    }

    function hg(mm) {
      return !!mm && 3 === mm.nodeType
    }

    function Ug(mm) {
      return !!mm && 11 === mm.nodeType && Gg(mm.host)
    }

    function Ng(mm) {
      return mm ? FQ(mm).split(/\s+/) : []
    }

    function wg(mm, xm) {
      const Qm = function(mm) {
        var xm;
        const Qm = null == Cx || null === (xm = Cx.location) || void 0 === xm ? void 0 : xm.href;
        return kQ(Qm) ? void 0 : dg(mm, Qm)
      }(xm);
      return !!(Qm && mm && mm.some((mm => Qm.match(mm))))
    }

    function Ig(mm) {
      let xm = "";
      switch (typeof mm.className) {
        case "string":
          xm = mm.className;
          break;
        case "object":
          xm = (mm.className && "baseVal" in mm.className ? mm.className.baseVal : null) || mm.getAttribute("class") || "";
          break;
        default:
          xm = ""
      }
      return Ng(xm)
    }

    function Eg(mm) {
      return rQ(mm) ? null : FQ(mm).split(/(\s+)/).filter((mm => VY(mm))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Bg(mm) {
      let xm = "";
      return gY(mm) && !YY(mm) && mm.childNodes && mm.childNodes.length && pn(mm.childNodes, (function(mm) {
        var Qm;
        hg(mm) && mm.textContent && (xm += null !== (Qm = Eg(mm.textContent)) && void 0 !== Qm ? Qm : "")
      })), FQ(xm)
    }

    function pg(mm) {
      var xm;
      return kQ(mm.target) ? mm.srcElement || null : (null === (xm = mm.target) || void 0 === xm ? void 0 : xm.shadowRoot) ? mm.composedPath()[0] || null : mm.target || null
    }
    const lg = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Mg(mm, xm) {
      const Qm = mm.matches || mm.matchesSelector || mm.msMatchesSelector || mm.mozMatchesSelector || mm.webkitMatchesSelector || mm.oMatchesSelector;
      try {
        return !!Qm && Qm.call(mm, xm)
      } catch (mm) {
        return !1
      }
    }

    function ig(mm, xm) {
      if (kQ(xm)) return !0;
      for (const Qm of mm)
        if (xm.some((mm => Mg(Qm, mm)))) return !0;
      return !1
    }

    function Wg(mm) {
      const xm = mm.parentNode;
      return !(!xm || !Gg(xm)) && xm
    }
    const jg = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      qg = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      zg = [...qg, "+", "-", "\u2212", "\u2013"],
      Lg = zg.length + 10,
      Cg = ["button", "a", "input", "select", "textarea", "label"],
      Rg = ["button", "link", "tab", "menuitem", "option"],
      Hg = (mm, xm) => /[a-z0-9]/i.test(xm) ? eQ(zg, xm) ? new RegExp(`\\b${xm}\\b`).test(mm) : mm.includes(xm) : mm === xm,
      mY = mm => eQ(Cg, mm.tagName.toLowerCase()) || eQ(Rg, (mm.getAttribute("role") || "").toLowerCase());

    function xY(mm) {
      let xm = "",
        Qm = "";
      const am = mm => {
        Gg(mm) && gY(mm) && !YY(mm) && (xm += ` ${Bg(mm)}`, Qm = Qm || mm.getAttribute("aria-label") || "", pn(mm.childNodes, am))
      };
      am(mm), xm = FQ(xm.replace(/\s+/g, " "));
      const Xm = (VY(xm) ? xm : "").toLowerCase(),
        Om = mm.getAttribute("aria-label") || (Xm ? "" : Qm);
      return {
        safeText: Xm,
        ariaLabel: FQ(Om).toLowerCase()
      }
    }
    const QY = [".ph-no-rageclick", ".ph-no-capture"],
      aY = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function XY(mm, xm) {
      if (!Cx || OY(mm)) return !1;
      let Qm, am, Xm;
      var Om, nm;
      if (GQ(xm) ? (Qm = !!xm && QY, am = void 0, Xm = !1) : (Qm = null !== (Om = null == xm ? void 0 : xm.css_selector_ignorelist) && void 0 !== Om ? Om : QY, am = null == xm ? void 0 : xm.content_ignorelist, Xm = null !== (nm = null == xm ? void 0 : xm.ignore_text_selection) && void 0 !== nm && nm), !1 === Qm) return !1;
      if (Xm && function(mm) {
          return !(!mm || !Gg(mm)) && (!!fg(mm, "textarea") || (fg(mm, "input") ? eQ(aY, (mm.getAttribute("type") || "").toLowerCase()) : function(mm) {
            var xm;
            if (mm.isContentEditable) return !0;
            const Qm = null === (xm = mm.getAttribute) || void 0 === xm ? void 0 : xm.call(mm, "contenteditable");
            return "true" === Qm || "" === Qm
          }(mm)))
        }(mm)) return !1;
      const {
        targetElementList: gm
      } = nY(mm, !1);
      return !(am && function(mm, xm) {
        let Qm, {
          safeText: am,
          ariaLabel: Xm
        } = xm;
        if (!0 === mm) Qm = qg;
        else {
          if (!tQ(mm)) return !1;
          if (mm.length > Lg) return In.error(`[PostHog] content_ignorelist array cannot exceed ${Lg} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Qm = mm.map((mm => mm.toLowerCase()))
        }
        return Qm.some((mm => Hg(am, mm) || Hg(Xm, mm)))
      }(am, function(mm, xm) {
        for (const Qm of xm)
          if (mY(Qm)) return xY(Qm);
        for (const Qm of xm) {
          try {
            if ("pointer" !== (null == Cx ? void 0 : Cx.getComputedStyle(Qm).getPropertyValue("cursor"))) break
          } catch (mm) {
            break
          }
          const xm = xY(Qm);
          if (xm.safeText || xm.ariaLabel) return xm
        }
        return xY(mm)
      }(mm, gm)) || ig(gm, Qm))
    }
    const OY = mm => !mm || fg(mm, "html") || !Gg(mm),
      nY = (mm, xm) => {
        if (!Cx || OY(mm)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Qm = !1;
        const am = [mm];
        let Xm = mm;
        for (; Xm.parentNode && !fg(Xm, "body");) {
          if (Ug(Xm.parentNode)) {
            am.push(Xm.parentNode.host), Xm = Xm.parentNode.host;
            continue
          }
          const Om = Wg(Xm);
          if (!Om) break;
          if (xm || lg.indexOf(Om.tagName.toLowerCase()) > -1) Qm = !0;
          else try {
            const mm = Cx.getComputedStyle(Om);
            mm && "pointer" === mm.getPropertyValue("cursor") && (Qm = !0)
          } catch (mm) {}
          am.push(Om), Xm = Om
        }
        return {
          parentIsUsefulElement: Qm,
          targetElementList: am
        }
      };

    function gY(mm) {
      const xm = new Set;
      let Qm = 0;
      for (let Om = mm; Om.parentNode && !fg(Om, "body"); Om = Om.parentNode) {
        if (Qm++ >= 1e3 || xm.has(Om)) return !1;
        xm.add(Om);
        const mm = Ig(Om);
        if (eQ(mm, "ph-sensitive") || eQ(mm, "ph-no-capture")) return !1
      }
      if (eQ(Ig(mm), "ph-include")) return !0;
      const am = mm.type || "";
      if (oQ(am)) switch (am.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Xm = mm.name || mm.id || "";
      return !oQ(Xm) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Xm.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function YY(mm) {
      return !!(fg(mm, "input") && !["button", "checkbox", "submit", "reset"].includes(mm.type) || fg(mm, "select") || fg(mm, "textarea") || "true" === mm.getAttribute("contenteditable"))
    }
    const vY = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      cY = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      KY = [16, 15, 14, 13],
      yY = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      eY = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      FY = /[0-9A-Za-z_]/;

    function bY(mm) {
      let xm = 0,
        Qm = !1;
      for (let am = mm.length - 1; am >= 0; am--) {
        let Xm = mm.charCodeAt(am) - 48;
        Qm && (Xm *= 2, Xm > 9 && (Xm -= 9)), xm += Xm, Qm = !Qm
      }
      return xm % 10 == 0
    }

    function VY(mm) {
      let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (rQ(mm)) return !1;
      if (oQ(mm)) {
        if (mm = FQ(mm), xm ? vY.test((mm || "").replace(/[- ]/g, "")) : function(mm) {
            let xm;
            for (cY.lastIndex = 0; xm = cY.exec(mm);) {
              const mm = xm[2];
              if (!mm) continue;
              const Qm = mm.replace(/[- ]/g, "");
              for (let xm = 0; Qm.length > xm; xm++)
                for (const mm of KY) {
                  const am = xm + mm;
                  if (Qm.length >= am) {
                    const mm = Qm.slice(xm, am);
                    if (vY.test(mm) && bY(mm)) return !0
                  }
                }
            }
            return !1
          }(mm)) return !1;
        if (xm ? yY.test(mm) : function(mm) {
            let xm;
            for (eY.lastIndex = 0; xm = eY.exec(mm);) {
              const mm = xm[1],
                Qm = xm[3];
              if (!(mm && Qm && FY.test(mm) && FY.test(Qm))) return !0
            }
            return !1
          }(mm)) return !1
      }
      return !0
    }

    function DY(mm) {
      let xm = Bg(mm);
      return xm = `${xm} ${uY(mm)}`.trim(), VY(xm) ? xm : ""
    }

    function uY(mm) {
      let xm = "";
      return mm && mm.childNodes && mm.childNodes.length && pn(mm.childNodes, (function(mm) {
        var Qm;
        if (mm && "span" === (null === (Qm = mm.tagName) || void 0 === Qm ? void 0 : Qm.toLowerCase())) try {
          const Qm = Bg(mm);
          xm = `${xm} ${Qm}`.trim(), mm.childNodes && mm.childNodes.length && (xm = `${xm} ${uY(mm)}`.trim())
        } catch (mm) {
          In.error("[AutoCapture]", mm)
        }
      })), xm
    }

    function PY(mm) {
      return mm.replace(/"|\\"/g, '\\"')
    }

    function tY(mm) {
      const xm = mm.attr__class;
      if (xm) return tQ(xm) ? xm : Ng(xm)
    }
    const JY = En("[Dead Clicks]"),
      AY = () => !0,
      ZY = mm => {
        var xm;
        const Qm = !!(null === (xm = mm.instance.persistence) || void 0 === xm ? void 0 : xm.get_property(pm)),
          am = mm.instance.config.capture_dead_clicks;
        return GQ(am) ? am : !!AQ(am) || Qm
      };
    var kY = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(mm, xm, Qm) {
        this.instance = mm, this.isEnabled = xm, this.onCapture = Qm, this.startIfEnabledOrStop()
      }
      onRemoteConfig(mm) {
        if (!mm.ok) return;
        const xm = mm.config;
        "captureDeadClicks" in xm && (this.instance.persistence && this.instance.persistence.register({
          [pm]: xm.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(mm) {
        var xm, Qm, am;
        (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.initDeadClicksAutocapture) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this.instance, "dead-clicks-autocapture", (xm => {
          xm ? JY.error("failed to load script", xm) : mm()
        }))
      }
      _start() {
        var mm;
        if (mQ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (mm = YQ.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.initDeadClicksAutocapture)) {
            const mm = AQ(this.instance.config.capture_dead_clicks) ? PX({}, this.instance.config.capture_dead_clicks) : {};
            mm.__onCapture = this.onCapture, this.onCapture && (mm.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = YQ.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, mm), this._lazyLoadedDeadClicksAutocapture.start(mQ), JY.info("starting...")
          }
        } else JY.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, JY.info("stopping..."))
      }
    };
    const oY = En("[SegmentIntegration]");

    function SY(mm, xm) {
      let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const am = mm.config.segment;
      if (!am) return xm();
      const {
        analytics: Xm,
        filterProperties: Om
      } = (mm => JQ(mm.register))(nm = am) ? {
        analytics: nm
      } : nm;
      var nm;
      ! function(mm, xm, Qm, am) {
        const Xm = xm => {
            const Xm = () => xm.anonymousId() || ng();
            mm.config.get_device_id = Xm, am && xm.id() && (mm.register({
              distinct_id: xm.id(),
              $device_id: Xm()
            }), mm.persistence.set_property(Px, Mx)), Qm(am ? void 0 : xm.anonymousId() || void 0)
          },
          Om = xm.user();
        "then" in Om && JQ(Om.then) ? Om.then(Xm) : Xm(Om)
      }(mm, Xm, (Qm => {
        Xm.register(function(mm, xm) {
          let {
            filterProperties: Qm
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || oY.warn("This browser does not have Promise support, and can not use the segment integration");
          const am = (am, Xm) => {
            if (!Xm) return am;
            const Om = !!xm && am.event.anonymousId === xm && !am.event.userId;
            Om || am.event.userId || am.event.anonymousId === mm.get_distinct_id() || (oY.info("No userId set, resetting PostHog"), mm.reset()), Om || (xm = void 0), am.event.userId && am.event.userId !== mm.get_distinct_id() && (oY.info("UserId set, identifying with PostHog"), mm.identify(am.event.userId));
            let nm = mm.calculateEventProperties(Xm, am.event.properties);
            if (!rQ(Qm)) {
              const mm = am.event.properties || {},
                xm = {};
              for (const Qm of Object.keys(nm)) uQ.call(mm, Qm) || (xm[Qm] = nm[Qm]);
              const Xm = ((mm, xm) => {
                const Qm = tQ(mm) ? mm : [mm];
                let am = PX({}, xm);
                for (const Xm of Qm) try {
                  if (am = Xm(am), rQ(am)) return null
                } catch (mm) {
                  return oY.error("Error in Segment filterProperties:", mm), null
                }
                return am
              })(Qm, xm);
              if (rQ(Xm)) return am;
              nm = Xm
            }
            return am.event.properties = Object.assign({}, nm, am.event.properties), am
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: mm => am(mm, mm.event.event),
            page: mm => am(mm, jx),
            identify: mm => am(mm, zx),
            screen: mm => am(mm, "$screen")
          }
        }(mm, Qm, {
          filterProperties: Om
        })).then((() => {
          xm()
        }), (mm => {
          oY.error("Failed to register the Segment integration", mm), xm()
        }))
      }), Qm)
    }
    const TY = "posthog-js";

    function rY(mm) {
      let {
        organization: xm,
        projectId: Qm,
        prefix: am,
        severityAllowList: Xm = ["error"],
        sendExceptionsToPostHog: Om = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return nm => {
        var gm, Ym, cm, Km, ym;
        if ("*" !== Xm && !Xm.includes(nm.level) || !mm.__loaded) return nm;
        nm.tags || (nm.tags = {});
        const em = mm.requestRouter.endpointFor("ui", `/project/${mm.config.token}/person/${mm.get_distinct_id()}`);
        nm.tags["PostHog Person URL"] = em, mm.sessionRecordingStarted() && (nm.tags["PostHog Recording URL"] = mm.get_session_replay_url({
          withTimestamp: !0
        }));
        const Fm = (null === (gm = nm.exception) || void 0 === gm ? void 0 : gm.values) || [],
          bm = Fm.map((mm => PX(PX({}, mm), {}, {
            stacktrace: mm.stacktrace ? PX(PX({}, mm.stacktrace), {}, {
              type: "raw",
              frames: (mm.stacktrace.frames || []).map((mm => PX(PX({}, mm), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Vm = {
            $exception_message: (null === (Ym = Fm[0]) || void 0 === Ym ? void 0 : Ym.value) || nm.message,
            $exception_type: null === (cm = Fm[0]) || void 0 === cm ? void 0 : cm.type,
            $exception_level: nm.level,
            $exception_list: bm,
            $sentry_event_id: nm.event_id,
            $sentry_exception: nm.exception,
            $sentry_exception_message: (null === (Km = Fm[0]) || void 0 === Km ? void 0 : Km.value) || nm.message,
            $sentry_exception_type: null === (ym = Fm[0]) || void 0 === ym ? void 0 : ym.type,
            $sentry_tags: nm.tags
          };
        var Dm;
        return xm && Qm && (Vm.$sentry_url = (am || "https://sentry.io/organizations/") + xm + "/issues/?project=" + Qm + "&query=" + nm.event_id), Om && (null === (Dm = mm.exceptions) || void 0 === Dm || Dm.sendExceptionEvent(Vm)), nm
      }
    }
    var dY = class {
        constructor(mm, xm, Qm, am, Xm, Om) {
          this.name = TY, this.setupOnce = function(nm) {
            nm(rY(mm, {
              organization: xm,
              projectId: Qm,
              prefix: am,
              severityAllowList: Xm,
              sendExceptionsToPostHog: null == Om || Om
            }))
          }
        }
      },
      sY = class {
        constructor(mm) {
          this._onSessionIdChange = (mm, xm, Qm) => {
            Qm && (Qm.noSessionId || Qm.activityTimeout || Qm.sessionPastMaximumLength || Qm.crossTabAdoption) && (In.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: mm,
              changeReason: Qm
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
        doPageView(mm, xm) {
          var Qm;
          const am = this._previousPageViewProperties(mm, xm);
          return this._currentPageview = {
            pathname: null !== (Qm = null == Cx ? void 0 : Cx.location.pathname) && void 0 !== Qm ? Qm : "",
            pageViewId: xm,
            timestamp: mm
          }, this._instance.scrollManager.resetContext(), am
        }
        doPageLeave(mm) {
          var xm;
          return this._previousPageViewProperties(mm, null === (xm = this._currentPageview) || void 0 === xm ? void 0 : xm.pageViewId)
        }
        doEvent() {
          var mm;
          return {
            $pageview_id: null === (mm = this._currentPageview) || void 0 === mm ? void 0 : mm.pageViewId
          }
        }
        _previousPageViewProperties(mm, xm) {
          const Qm = this._currentPageview;
          if (!Qm) return {
            $pageview_id: xm
          };
          let am = {
            $pageview_id: xm,
            $prev_pageview_id: Qm.pageViewId
          };
          const Xm = this._instance.scrollManager.getContext();
          if (Xm && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: mm,
              lastScrollY: xm,
              maxScrollY: Qm,
              maxContentHeight: Om,
              lastContentY: nm,
              maxContentY: gm
            } = Xm;
            if (!(kQ(mm) || kQ(xm) || kQ(Qm) || kQ(Om) || kQ(nm) || kQ(gm))) {
              mm = Math.ceil(mm), xm = Math.ceil(xm), Qm = Math.ceil(Qm), Om = Math.ceil(Om), nm = Math.ceil(nm), gm = Math.ceil(gm);
              const Xm = mm > 1 ? zQ(xm / mm, 0, 1, In) : 1,
                Ym = mm > 1 ? zQ(Qm / mm, 0, 1, In) : 1,
                cm = Om > 1 ? zQ(nm / Om, 0, 1, In) : 1,
                Km = Om > 1 ? zQ(gm / Om, 0, 1, In) : 1;
              am = Mn(am, {
                $prev_pageview_last_scroll: xm,
                $prev_pageview_last_scroll_percentage: Xm,
                $prev_pageview_max_scroll: Qm,
                $prev_pageview_max_scroll_percentage: Ym,
                $prev_pageview_last_content: nm,
                $prev_pageview_last_content_percentage: cm,
                $prev_pageview_max_content: gm,
                $prev_pageview_max_content_percentage: Km
              })
            }
          }
          return Qm.pathname && (am.$prev_pageview_pathname = Qm.pathname), Qm.timestamp && (am.$prev_pageview_duration = (mm.getTime() - Qm.timestamp.getTime()) / 1e3), am
        }
      };
    const GY = ["flags", "surveys"],
      fY = {
        [Zm]: {
          exposure: "hidden"
        },
        [Tm]: {
          exposure: "hidden"
        },
        [rm]: {
          exposure: "hidden"
        },
        [hm]: {
          exposure: "hidden"
        },
        [sm]: {
          exposure: "hidden"
        },
        [fm]: {
          exposure: "hidden"
        },
        [Um]: {
          exposure: "event"
        },
        [Nm]: {
          exposure: "hidden"
        },
        [Mm]: {
          exposure: "hidden"
        },
        [wm]: {
          exposure: "event"
        },
        [Im]: {
          exposure: "hidden"
        },
        [Em]: {
          exposure: "event"
        },
        [Bm]: {
          exposure: "event"
        },
        [pm]: {
          exposure: "event"
        },
        [lm]: {
          exposure: "hidden"
        },
        [im]: {
          exposure: "event"
        },
        [Wm]: {
          exposure: "hidden"
        },
        [jm]: {
          exposure: "hidden"
        },
        [Hm]: {
          exposure: "hidden"
        },
        [mx]: {
          exposure: "event"
        },
        [qm]: {
          exposure: "event",
          shouldSkipFromEventProperties: mm => TQ(mm)
        },
        [xx]: {
          exposure: "event"
        },
        [Qx]: {
          exposure: "event"
        },
        [ax]: {
          exposure: "event"
        },
        [Xx]: {
          exposure: "event"
        },
        [Ox]: {
          exposure: "hidden"
        },
        [Fm]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [gm]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [nm]: {
          exposure: "hidden"
        },
        [Ym]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Pm]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ym]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [em]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [tm]: {
          exposure: "hidden"
        },
        [Jm]: {
          exposure: "hidden"
        },
        [Vm]: {
          exposure: "hidden"
        },
        [bm]: {
          exposure: "hidden"
        },
        [gx]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Yx]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [vx]: {
          exposure: "event"
        },
        [cx]: {
          exposure: "hidden"
        },
        [Kx]: {
          exposure: "hidden"
        },
        [yx]: {
          exposure: "hidden"
        },
        [ex]: {
          exposure: "hidden"
        },
        [Fx]: {
          exposure: "hidden"
        },
        [bx]: {
          exposure: "event"
        },
        [Vx]: {
          exposure: "event"
        },
        [Dx]: {
          exposure: "event"
        },
        [ux]: {
          exposure: "event"
        },
        [Dm]: {
          exposure: "hidden"
        },
        [um]: {
          exposure: "hidden"
        },
        [nx]: {
          exposure: "event"
        },
        [cm]: {
          exposure: "hidden"
        },
        [Km]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Px]: {
          exposure: "hidden"
        },
        [tx]: {
          exposure: "hidden"
        },
        [Jx]: {
          exposure: "hidden"
        },
        [Ax]: {
          exposure: "hidden"
        },
        [Zx]: {
          exposure: "hidden"
        },
        [kx]: {
          exposure: "hidden"
        },
        [ox]: {
          exposure: "hidden"
        },
        [zm]: {
          exposure: "event"
        },
        [Lm]: {
          exposure: "event"
        },
        [Cm]: {
          exposure: "event"
        },
        [Rm]: {
          exposure: "event"
        },
        [rx]: {
          exposure: "event"
        },
        [dx]: {
          exposure: "event"
        },
        [sx]: {
          exposure: "hidden"
        },
        [Gx]: {
          exposure: "hidden"
        },
        [fx]: {
          exposure: "hidden"
        },
        [hx]: {
          exposure: "hidden"
        },
        [Ux]: {
          exposure: "hidden"
        },
        [Nx]: {
          exposure: "hidden"
        },
        [wx]: {
          exposure: "hidden"
        },
        [Ix]: {
          exposure: "hidden"
        },
        [Ex]: {
          exposure: "hidden"
        },
        [Bx]: {
          exposure: "event"
        }
      },
      hY = [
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
      UY = mm => {
        const xm = fY[mm];
        if (xm) return xm;
        for (const [Qm, am] of hY)
          if (0 === mm.indexOf(Qm)) return am
      };

    function NY() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (am) {
        return
      }
    }
    const wY = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (am) {
          return !1
        }
      },
      IY = (mm, xm) => mm >= xm && wY(),
      EY = (mm, xm, Qm, am) => {
        if (0 === mm) {
          if (wY()) {
            const mm = xm + 1;
            return mm === Qm && am(), mm
          }
          return xm
        }
        return 0
      },
      BY = (mm, xm) => {
        try {
          let Qm;
          return JSON.stringify(mm, ((mm, xm) => {
            var am;
            return wQ(xm) ? (null !== (am = Qm) && void 0 !== am || (Qm = new WeakMap), Qm.has(xm) || Qm.set(xm, zn(xm)), Qm.get(xm)) : "bigint" == typeof xm ? xm.toString() : xm
          }), xm)
        } catch (xm) {
          return VQ(mm)
        }
      },
      pY = mm => {
        const xm = null == mQ ? void 0 : mQ.createElement("a");
        return kQ(xm) ? null : (xm.href = mm, xm)
      },
      lY = function(mm, xm) {
        const Qm = ((mm.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let am;
        for (let Xm = 0; Qm.length > Xm; Xm++) {
          const mm = Qm[Xm].split("=");
          if (mm[0] === xm) {
            am = mm;
            break
          }
        }
        if (!tQ(am) || 2 > am.length) return "";
        {
          let mm = am[1];
          try {
            mm = decodeURIComponent(mm)
          } catch (xm) {
            In.error("Skipping decoding for malformed query param: " + mm)
          }
          return mm.replace(/\+/g, " ")
        }
      },
      MY = function(mm, xm, Qm) {
        if (!mm || !xm || !xm.length) return mm;
        const am = mm.split("#"),
          Xm = am[1],
          Om = (am[0] || "").split("?"),
          nm = Om[1],
          gm = Om[0],
          Ym = (nm || "").split("&"),
          cm = [];
        for (let ym = 0; Ym.length > ym; ym++) {
          const mm = Ym[ym].split("=");
          tQ(mm) && (xm.includes(mm[0]) ? cm.push(mm[0] + "=" + Qm) : cm.push(Ym[ym]))
        }
        let Km = gm;
        return null != nm && (Km += "?" + cm.join("&")), null != Xm && (Km += "#" + Xm), Km
      },
      iY = function(mm, xm) {
        const Qm = mm.match(new RegExp(xm + "=([^&]*)"));
        return Qm ? Qm[1] : null
      },
      WY = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      jY = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...WY],
      qY = "<masked>",
      zY = ["li_fat_id"];

    function LY(mm, xm, Qm) {
      if (!mQ) return {};
      const am = xm ? [...WY, ...Qm || []] : [],
        Xm = CY(MY(mQ.URL, am, qY), mm),
        Om = function() {
          const mm = {};
          return pn(zY, (function(xm) {
            const Qm = mg(xm);
            mm[xm] = Qm || null
          })), mm
        }();
      return Mn(Om, Xm)
    }

    function CY(mm, xm) {
      const Qm = jY.concat(xm || []),
        am = {};
      return pn(Qm, (function(xm) {
        const Qm = lY(mm, xm);
        am[xm] = Qm || null
      })), am
    }

    function RY(mm) {
      const xm = function(mm) {
          return mm ? 0 === mm.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === mm.search("https?://(.*)bing.com") ? "bing" : 0 === mm.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === mm.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(mm),
        Qm = "yahoo" != xm ? "q" : "p",
        am = {};
      if (!TQ(xm)) {
        am.$search_engine = xm;
        const mm = mQ ? lY(mQ.referrer, Qm) : "";
        mm.length && (am.ph_keyword = mm)
      }
      return am
    }

    function HY() {
      return navigator.language || navigator.userLanguage
    }

    function mv() {
      const mm = HY();
      return "string" == typeof mm ? mm.split("-")[0] : void 0
    }
    const xv = "$direct";

    function Qv() {
      return (null == mQ ? void 0 : mQ.referrer) || xv
    }

    function av(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const am = mm ? [...WY, ...xm || []] : [],
        Xm = Qm ? KX(null == xQ ? void 0 : xQ.href) : null == xQ ? void 0 : xQ.href,
        Om = null == Xm ? void 0 : Xm.substring(0, 1e3);
      return {
        r: Qv().substring(0, 1e3),
        u: Om ? MY(Om, am, qY) : void 0
      }
    }

    function Xv(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Qm;
      const {
        r: am,
        u: Xm
      } = mm, Om = xm ? KX(Xm) : Xm, nm = {
        $referrer: am,
        $referring_domain: null == am ? void 0 : am == xv ? xv : null === (Qm = pY(am)) || void 0 === Qm ? void 0 : Qm.host
      };
      if (Om) {
        nm.$current_url = Om;
        const mm = pY(Om);
        nm.$host = null == mm ? void 0 : mm.host, nm.$pathname = null == mm ? void 0 : mm.pathname;
        const xm = CY(Om);
        Mn(nm, xm)
      }
      if (am) {
        const mm = RY(am);
        Mn(nm, mm)
      }
      return nm
    }

    function Ov() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (am) {
        return
      }
    }
    const nv = {
        flags: Km,
        surveys: Yx
      },
      gv = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Yv = mm => `${mm}_cookie_identity_change_pending`,
      vv = mm => {
        let xm = "",
          Qm = 0;
        for (const am of mm) {
          const mm = encodeURIComponent(JSON.stringify(am).slice(1, -1)).length;
          if (Qm + mm > 1e3) break;
          xm += am, Qm += mm
        }
        return xm
      },
      cv = "main",
      Kv = [Fm, gm, Ym, Pm, ym, Km, em, Vm],
      yv = mm => -1 !== Kv.indexOf(mm),
      ev = [sm, fm],
      Fv = mm => -1 !== ev.indexOf(mm),
      bv = (mm, xm) => {
        try {
          return JSON.stringify(mm) === JSON.stringify(xm)
        } catch (Om) {
          return mm === xm
        }
      },
      Vv = mm => {
        if (!mm) return {};
        const xm = JSON.parse(mm);
        return AQ(xm) ? xm : {}
      },
      Dv = (mm, xm) => {
        pn(mm, ((Qm, am) => {
          const Xm = UY(am);
          Xm && "event" !== Xm.exposure || {}.hasOwnProperty.call(xm, am) || delete mm[am]
        }))
      };
    var uv = class {
      constructor(mm, xm) {
        let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !mm.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = mm, this._ownsSplitStorage = Qm, this.props = {}, this._campaign_params_url = void 0, this._name = (mm => {
            let xm = "";
            return mm.token && (xm = mm.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), mm.persistence_name ? "ph_" + mm.persistence_name : "ph_" + xm + "_posthog"
          })(mm), this._disabled = mm.disable_persistence || !!xm, this.Txm = this._buildStorage(mm), this._splitStorage = this._resolveSplitStorage(mm), this.load(am), this._markLoadedCrossTabFeatureFlagChangesPending(), mm.debug && In.info("Persistence loaded", mm.persistence, PX({}, this.props)), this.update_config(mm, mm, xm), this.save(), Cx) {
          const mm = () => this.flush();
          Rn(Cx, "beforeunload", mm, {
            capture: !1
          }), Rn(Cx, "pagehide", mm, {
            capture: !1
          }), this._onStorage = mm => {
            if (this._splitStorageEligible && (!mm.storageArea || mm.storageArea === (null == Cx ? void 0 : Cx.localStorage)) && mm.key)
              if (mm.key !== this._name) {
                if (this._splitStorage) {
                  const xm = GY.find((xm => mm.key === this._groupEntryName(xm)));
                  xm && this._syncCrossTabFeatureFlagProperties(mm.key, xm)
                }
              } else this._syncCrossTabFeatureFlagProperties(mm.key, cv)
          }, Rn(Cx, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(mm) {
        Object.entries(mm).forEach((mm => {
          let [xm, Qm] = mm;
          const am = this._pendingCrossTabFeatureFlagChanges.get(xm);
          if (!yv(xm) || !0 === am) return;
          if (!0 === Qm) return void this._setCrossTabFeatureFlagChangesPending(xm, !0);
          const Xm = new Set(am || []);
          Qm.forEach((mm => Xm.add(mm))), Xm.size && this._setCrossTabFeatureFlagChangesPending(xm, Xm)
        }))
      }
      onCrossTabFeatureFlagChange(mm) {
        return this._crossTabFeatureFlagHandlers.add(mm), () => this._crossTabFeatureFlagHandlers.delete(mm)
      }
      destroy() {
        this._onStorage && Cx && (Cx.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(mm, xm) {
        let Qm, am, Xm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (am = eg._get(mm), TQ(am)) {
            const mm = this._slotWriteState(xm);
            return mm.storageValue = null, xm !== cv && (mm.persisted = !1), !1
          }
          Qm = Vv(am)
        } catch (mm) {
          return !1
        }
        const Om = xm === cv ? Qm : eg._parse(this._name);
        if (Om && this._hasCrossTabFeatureFlagIdentityMismatch(Om)) return !1;
        const nm = this._mergeCrossTabFeatureFlagProperties(Qm, xm, Xm);
        return xm === cv && this._splitStorage && !bv(this._partitionProps().main, Qm) || this._rememberCrossTabStorageFingerprint(Qm, xm, !0, am), nm
      }
      _hasCrossTabFeatureFlagIdentityMismatch(mm) {
        const xm = this.props[km],
          Qm = mm[km];
        return !kQ(xm) && !kQ(Qm) && xm !== Qm
      }
      _rememberCrossTabStorageFingerprint(mm, xm, Qm, am) {
        const Xm = this._slotWriteState(xm);
        Xm.storageValue = am, xm !== cv && (Xm.persisted = Qm);
        try {
          Xm.fingerprint = this._entryFingerprint(mm, xm)
        } catch (mm) {
          Xm.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(mm, xm, Qm) {
        let am = !1;
        return Kv.forEach((Qm => {
          var Xm;
          const Om = null === (Xm = UY(Qm)) || void 0 === Xm ? void 0 : Xm.storageGroup;
          if (xm === cv && this._splitStorage && Om || xm !== cv && Om !== xm) return;
          const nm = Qm in mm,
            gm = this._mergePendingCrossTabFeatureFlagChanges(Qm, nm ? mm[Qm] : void 0),
            Ym = this._pendingCrossTabFeatureFlagChanges.has(Qm) ? Qm in this.props : nm;
          Ym === Qm in this.props && bv(gm, this.props[Qm]) || (Ym ? this._setProp(Qm, gm, !1) : this._deleteProp(Qm, !1), am = !0)
        })), am && Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm())), am
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const mm = eg._get(this._name),
            xm = this._slotWriteState(cv);
          let Qm, am = !1,
            Xm = !1;
          if (mm !== xm.storageValue)
            if (TQ(mm)) xm.storageValue = null;
            else {
              if (Qm = Vv(mm), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Qm), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Xm = this._mergeCrossTabFeatureFlagProperties(Qm, cv, !1), !this._splitStorage || bv(this._partitionProps().main, Qm) ? this._rememberCrossTabStorageFingerprint(Qm, cv, !0, mm) : xm.storageValue = mm, am = !0
            } return this._splitStorage && GY.forEach((mm => {
            const xm = eg._get(this._groupEntryName(mm)),
              Om = this._slotWriteState(mm),
              nm = Qm || {},
              gm = am && Kv.some((xm => {
                var Qm;
                return (null === (Qm = UY(xm)) || void 0 === Qm ? void 0 : Qm.storageGroup) === mm && xm in nm
              }));
            if (xm === Om.storageValue && !gm) return;
            if (TQ(xm)) return Om.storageValue = null, Om.persisted = !1, void(gm && (Xm = this._mergeCrossTabFeatureFlagProperties(nm, mm, !1) || Xm));
            const Ym = Vv(xm);
            Xm = this._mergeCrossTabFeatureFlagProperties(Ym, mm, !1) || Xm, this._rememberCrossTabStorageFingerprint(Ym, mm, !0, xm)
          })), Xm
        } catch (am) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(mm, xm) {
        this._pendingCrossTabFeatureFlagChanges.set(mm, xm);
        const Qm = UY(mm);
        (null == Qm ? void 0 : Qm.volatile) || (this._slotWriteState((this._splitStorage ? null == Qm ? void 0 : Qm.storageGroup : void 0) || cv).fingerprint = void 0, this._markGroupDirty(mm))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        Kv.forEach((mm => this._pendingCrossTabFeatureFlagChanges.set(mm, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const mm = eg._get(this._name),
            xm = Vv(mm);
          this._slotWriteState(cv).storageValue = mm, Kv.forEach((mm => {
            var Qm;
            const am = this._splitStorage ? null === (Qm = UY(mm)) || void 0 === Qm ? void 0 : Qm.storageGroup : void 0,
              Xm = am ? eg._get(this._groupEntryName(am)) : null;
            if (am) {
              const mm = this._slotWriteState(am);
              mm.storageValue = Xm, mm.persisted = !TQ(Xm)
            }
            const Om = am && !TQ(Xm) ? Vv(Xm) : xm;
            mm in this.props ? this._markPendingCrossTabFeatureFlagChanges(mm, Om[mm], this.props[mm]) : mm in Om && this._setCrossTabFeatureFlagChangesPending(mm, !0)
          }))
        } catch (am) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(mm, xm) {
        const Qm = this._pendingCrossTabFeatureFlagChanges.get(mm);
        if (!Qm) return xm;
        if (!0 === Qm) return this.props[mm];
        if ("$active_feature_flags" === mm) {
          const am = new Set(tQ(xm) ? xm : []),
            Xm = new Set(tQ(this.props[mm]) ? this.props[mm] : []);
          return Qm.forEach((mm => Xm.has(mm) ? am.add(mm) : am.delete(mm))), Array.from(am)
        }
        const am = AQ(xm) ? PX({}, xm) : {},
          Xm = AQ(this.props[mm]) ? this.props[mm] : {};
        return Qm.forEach((mm => {
          mm in Xm ? am[mm] = Xm[mm] : delete am[mm]
        })), am
      }
      _markPendingCrossTabFeatureFlagChanges(mm, xm, Qm) {
        if (!yv(mm)) return;
        const am = this._pendingCrossTabFeatureFlagChanges.get(mm);
        if (!0 === am) return;
        let Xm = xm;
        if (this._splitStorageEligible) try {
          var Om;
          const xm = this._splitStorage ? null === (Om = UY(mm)) || void 0 === Om ? void 0 : Om.storageGroup : void 0,
            Qm = xm ? this._groupEntryName(xm) : this._name;
          Xm = Vv(eg._get(Qm))[mm]
        } catch (mm) {}
        const nm = new Set(am || []);
        if ("$active_feature_flags" === mm) {
          if (!kQ(xm) && !tQ(xm) || !kQ(Xm) && !tQ(Xm) || !tQ(Qm)) return void this._setCrossTabFeatureFlagChangesPending(mm, !0);
          const am = new Set(xm || []),
            Om = new Set(Xm || []),
            gm = new Set(Qm);
          new Set([...am, ...gm]).forEach((mm => {
            am.has(mm) !== gm.has(mm) && nm.add(mm)
          })), nm.forEach((mm => {
            Om.has(mm) === gm.has(mm) && nm.delete(mm)
          }))
        } else {
          if (!AQ(Qm)) return void(bv(Xm, Qm) ? this._pendingCrossTabFeatureFlagChanges.delete(mm) : this._setCrossTabFeatureFlagChangesPending(mm, !0));
          {
            if (!kQ(xm) && !AQ(xm) || kQ(xm) && ZQ(Qm) && kQ(Xm)) return void this._setCrossTabFeatureFlagChangesPending(mm, !0);
            const am = AQ(xm) ? xm : {},
              Om = AQ(Xm) ? Xm : {};
            new Set([...Object.keys(am), ...Object.keys(Qm)]).forEach((mm => {
              mm in am == mm in Qm && bv(am[mm], Qm[mm]) || nm.add(mm)
            })), nm.forEach((mm => {
              mm in Om == mm in Qm && bv(Om[mm], Qm[mm]) && nm.delete(mm)
            }))
          }
        }
        nm.size ? this._setCrossTabFeatureFlagChangesPending(mm, nm) : this._pendingCrossTabFeatureFlagChanges.delete(mm)
      }
      _saveDebounceMs() {
        var mm;
        const xm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
        return dQ(xm) && xm > 0 ? xm : 0
      }
      _rememberCurrentCookieProperties(mm) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (mm) try {
            const xm = Pg(mm, this._config.cookie_persisted_properties || []),
              Qm = Jg(xm, this._config.cookie_persisted_properties || []),
              am = JSON.stringify(xm) + "|" + JSON.stringify(Qm),
              Xm = Kg._get(this._name) || void 0;
            Xm && Zg(this._name, Xm) === am && (this._lastSeenCookiePropertiesFingerprint = am, this._lastSeenMainCookieValue = Xm)
          } catch (mm) {} else try {
            const mm = Kg._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = mm ? Zg(this._name, mm) : void 0, this._lastSeenMainCookieValue = mm
          } catch (mm) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(mm) {
        let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Qm || this._cookieSyncSuppressed || !mm.cookieWinsOnConflict || "localstorage+cookie" !== mm.persistence.toLowerCase()) return !1;
        try {
          xm = Kg._get(this._name) || void 0
        } catch (mm) {}
        if (!xm || xm === this._lastSeenMainCookieValue) return !1;
        const am = Zg(this._name, xm);
        let Xm;
        try {
          Xm = ug(JSON.parse(xm))
        } catch (mm) {
          return !1
        }
        if ((Kg._get(this._name) || void 0) !== xm) return !1;
        this._lastSeenCookiePropertiesFingerprint = am, this._lastSeenMainCookieValue = xm;
        const Om = Ag(this._name, xm),
          nm = [...bg, ...Om.properties],
          em = {};
        if (Object.keys(Xm).forEach((mm => {
            const xm = Xm[mm];
            (kQ(xm) || TQ(xm) || "" === xm || "$user_state" === mm && "anonymous" !== xm && "identified" !== xm) && (em[mm] = !0, delete Xm[mm])
          })), ZQ(Xm)) return !1;
        const um = "distinct_id" in Xm || "anonymous" === Xm.$user_state || "identified" === Xm.$user_state,
          tm = this.props,
          Jm = tm[km],
          Am = tm[Px],
          Zm = Mn({}, tm);
        [...bg, ...mm.cookie_persisted_properties || []].forEach((mm => {
          if (-1 !== nm.indexOf(mm) && !(mm in Xm) && !em[mm] && (um || "distinct_id" !== mm && "$user_state" !== mm)) {
            const xm = Zm[mm];
            (Om.isValid || -1 === bg.indexOf(mm) || !1 !== xm && 0 !== xm) && delete Zm[mm]
          }
        })), this.props = Mn(Zm, Xm), Kv.forEach((mm => {
          const xm = mm in this.props;
          mm in tm === xm && bv(tm[mm], this.props[mm]) || (xm ? this._markPendingCrossTabFeatureFlagChanges(mm, tm[mm], this.props[mm]) : this._setCrossTabFeatureFlagChangesPending(mm, !0))
        })), !um || "$user_state" in Xm || "$user_state" in this.props || this._setProp(Px, lx);
        const om = this.props[km],
          Sm = this.props[Px];
        return !um || om === Jm && Sm === Am || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Tg._set(Yv(this._name), !0), this._deleteProp(Vm), this._deleteProp(gm), this._deleteProp(Fm), this._deleteProp(Ym), this._deleteProp(Pm), this._deleteProp(ym), this._deleteProp(Km), this._deleteProp(cm), this._deleteProp(Dm), "anonymous" !== Sm || "identified" !== Am && "anonymous" !== Xm.$user_state && (kQ(Jm) || om === Jm) || (Dv(this.props, Xm), this._deleteProp(bm)), "identified" === Sm ? this.props.$user_id = om : delete this.props.$user_id, this._deleteProp(Tm)), !0
      }
      consumeCookieIdentityChange() {
        const mm = Yv(this._name),
          xm = this._cookieIdentityChangePending || !!Tg._get(mm);
        return this._cookieIdentityChangePending = !1, xm && Tg._remove(mm), xm
      }
      _beginCookieSyncSuppression() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !mm || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[cv], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          mm ? this._publishSuppressedCookieSnapshot() : kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(mm) {
        -1 === gv.indexOf(mm.persistence.toLowerCase()) && (In.critical("Unknown persistence type " + mm.persistence + "; falling back to localStorage+cookie"), mm.persistence = "localStorage+cookie");
        const xm = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const am = [...bg, ...mm];
          return PX(PX({}, eg), {}, {
            _parse(mm) {
              try {
                let Om, nm = {};
                try {
                  Om = Kg._get(mm) || void 0, nm = Om ? ug(JSON.parse(Om)) : {}
                } catch (mm) {}
                const gm = JSON.parse(eg._get(mm) || "{}");
                let Ym;
                if (xm) {
                  const xm = Ag(mm, Om),
                    Qm = [...bg, ...xm.properties],
                    cm = {};
                  Object.keys(nm).forEach((mm => {
                    const xm = nm[mm];
                    TQ(xm) || "" === xm || "$user_state" === mm && "anonymous" !== xm && "identified" !== xm || (cm[mm] = xm)
                  }));
                  const Km = "distinct_id" in cm || "anonymous" === cm.$user_state || "identified" === cm.$user_state;
                  if (Object.keys(cm).length > 0) {
                    var Xm;
                    const mm = gm[km],
                      Om = null !== (Xm = gm.$user_state) && void 0 !== Xm ? Xm : lx;
                    am.forEach((mm => {
                      if (-1 !== Qm.indexOf(mm) && !(mm in nm) && (Km || "distinct_id" !== mm && "$user_state" !== mm)) {
                        const Qm = gm[mm];
                        (xm.isValid || -1 === bg.indexOf(mm) || !1 !== Qm && 0 !== Qm) && delete gm[mm]
                      }
                    })), !Km || "$user_state" in nm || "$user_state" in gm || (gm[Px] = lx), !Km || ("distinct_id" in cm ? cm[km] : gm[km]) === mm && ("$user_state" in cm ? cm[Px] : gm[Px]) === Om || (Fg.forEach((mm => delete gm[mm])), "identified" === cm.$user_state && "distinct_id" in cm ? gm.$user_id = cm[km] : delete gm.$user_id, "identified" !== cm.$user_state && (delete gm[nx], delete gm[bm]), delete gm.__alias)
                  }
                  Ym = Mn(gm, cm)
                } else Ym = Mn(nm, gm);
                return Qm() || eg._set(mm, Ym), Ym
              } catch (mm) {}
              return null
            },
            _set(Qm, am, Xm, Om, nm, gm) {
              const Ym = eg._set(Qm, am, void 0, void 0, gm);
              try {
                const cm = Pg(am, mm);
                if (Object.keys(cm).length) {
                  if (xm) {
                    const xm = Vg(Qm),
                      Km = Jg(cm, mm);
                    if (Kg._set(xm, Km, Xm, Om, nm, gm), Kg._get(xm) !== JSON.stringify(Km)) {
                      Kg._remove(xm, Om);
                      const mm = Pg(am);
                      return Kg._set(Qm, mm, Xm, Om, nm, gm), Ym
                    }
                  }
                  Kg._set(Qm, cm, Xm, Om, nm, gm)
                }
              } catch (mm) {
                eg._error(mm)
              }
              return Ym
            },
            _remove(mm, xm) {
              try {
                null == Cx || Cx.localStorage.removeItem(mm), Kg._remove(mm, xm), Kg._remove(Vg(mm), xm)
              } catch (mm) {
                eg._error(mm)
              }
            }
          })
        }(mm.cookie_persisted_properties || [], mm.cookieWinsOnConflict, (() => !!this._disabled));
        let Qm, am = !1,
          Xm = !1;
        const Om = mm.persistence.toLowerCase();
        return "localstorage" === Om && eg._is_supported() ? (Qm = eg, Xm = !0) : "localstorage+cookie" === Om && xm._is_supported() ? (Qm = xm, Xm = !0, am = !0) : "sessionstorage" === Om && Tg._is_supported() ? Qm = Tg : "memory" === Om ? Qm = og : "cookie" === Om && Kg._is_supported() ? (Qm = Kg, am = !0) : xm._is_supported() ? (Qm = xm, Xm = !0, am = !0) : Kg._is_supported() ? (Qm = Kg, am = !0) : Qm = og, this._splitStorageEligible = Xm, this._storesIdentityInCookie = am, Qm
      }
      _groupEntryName(mm) {
        return `${this._name}__${mm}`
      }
      _resolveSplitStorage(mm) {
        return this._splitStorageEligible && !!mm.split_storage
      }
      properties() {
        const mm = {};
        return pn(this.props, ((xm, Qm) => {
          const am = UY(Qm);
          if (!am || "event" === am.exposure) {
            var Xm;
            if (null == am || null === (Xm = am.shouldSkipFromEventProperties) || void 0 === Xm ? void 0 : Xm.call(am, xm)) return;
            mm[Qm] = xm
          }
        })), mm
      }
      load() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !mm) return;
        const xm = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Qm = xm ? eg._parse(this._name) : null;
        let am = {};
        if (xm) try {
          am = ug(Kg._parse(this._name)), pn(am, ((mm, xm) => {
            (kQ(mm) || TQ(mm) || "" === mm) && delete am[xm]
          }))
        } catch (mm) {}
        const Xm = this.Txm._parse(this._name);
        if (Xm && (this.props = Mn({}, Xm)), this._splitStorage && this._loadGroupEntries(), xm && Xm) {
          var Om, nm;
          const mm = null == Qm ? void 0 : Qm[km],
            xm = null !== (Om = null == Qm ? void 0 : Qm.$user_state) && void 0 !== Om ? Om : lx,
            gm = Xm[km],
            Ym = null !== (nm = Xm.$user_state) && void 0 !== nm ? nm : lx;
          if (gm !== mm || Ym !== xm) {
            this._cookieIdentityChangePending = !0, this._disabled || Tg._set(Yv(this._name), !0);
            const Qm = Mn({}, this.props);
            Fg.forEach((mm => delete Qm[mm])), "anonymous" !== Ym || "identified" !== xm && "anonymous" !== am.$user_state && (kQ(mm) || gm === mm) || (Dv(Qm, am), delete Qm[bm]), this.props = Qm;
            const Xm = new Set;
            Fg.forEach((mm => {
              var xm;
              const Qm = null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup;
              Qm && Xm.add(Qm)
            })), Xm.forEach((mm => {
              if (this._disabled) return;
              const xm = {};
              pn(this.props, ((Qm, am) => {
                var Xm;
                (null === (Xm = UY(am)) || void 0 === Xm ? void 0 : Xm.storageGroup) === mm && (xm[am] = Qm)
              })), ZQ(xm) ? (eg._remove(this._groupEntryName(mm)), this._slotState[mm] = {}) : eg._set(this._groupEntryName(mm), xm) && (this._slotState[mm] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(xm, mm)
              })
            }))
          }
        }
        Tg._get(Yv(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const mm of GY) {
          const xm = eg._parse(this._groupEntryName(mm));
          if (xm && !ZQ(xm)) {
            const Qm = this._slotWriteState(mm);
            Qm.persisted = !0, this._mainCarriesGroupKey(mm) || (Qm.fingerprint = this._entryFingerprint(xm, mm)), this._groupEntryIsStale(mm, xm) || Mn(this.props, xm)
          }
        }
      }
      _mainCarriesGroupKey(mm) {
        return Object.keys(this.props).some((xm => {
          var Qm;
          return (null === (Qm = UY(xm)) || void 0 === Qm ? void 0 : Qm.storageGroup) === mm
        }))
      }
      _groupEntryIsStale(mm, xm) {
        const Qm = nv[mm];
        if (!Qm) return !1;
        const am = xm[Qm],
          Xm = this.props[Qm];
        return dQ(am) && dQ(Xm) && Xm > am
      }
      refreshKey(mm) {
        var xm;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(mm)) return;
        const Qm = this._splitStorage ? null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup : void 0,
          am = Qm ? eg._parse(this._groupEntryName(Qm)) : this.Txm._parse(this._name);
        if (am && mm in am) this._setProp(mm, am[mm], !1);
        else {
          if (Qm) {
            const xm = this.Txm._parse(this._name);
            if (xm && mm in xm) return void this._setProp(mm, xm[mm], !1)
          }
          this._deleteProp(mm, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const mm = this._saveDebounceMs();
        mm > 0 ? kQ(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), mm)) : this._writeNow()
      }
      flush() {
        kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !mm) return;
        mm || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || ev.forEach((mm => this.refreshKey(mm))));
        const xm = !mm && !this._storageMigrationInProgress;
        xm || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Qm = !!xm && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && In.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm())));
        const am = this._writeEntry(this.Txm, this._name, this.props, cv);
        "written" === am && this._rememberCurrentCookieProperties(this.props), "failed" !== am && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm()))
      }
      _writeNowSplit() {
        const {
          main: mm,
          groups: xm
        } = this._partitionProps(), Qm = this._writeEntry(this.Txm, this._name, mm, cv);
        "written" === Qm && this._rememberCurrentCookieProperties(mm), "failed" !== Qm && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Kv.forEach((mm => {
          var xm;
          (null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(mm)
        })));
        for (const Xm of GY) {
          var am;
          const mm = xm[Xm];
          if (ZQ(mm) && !(null === (am = this._slotState[Xm]) || void 0 === am ? void 0 : am.persisted)) {
            Kv.forEach((mm => {
              var xm;
              (null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup) === Xm && this._pendingCrossTabFeatureFlagChanges.delete(mm)
            }));
            continue
          }
          const Qm = this._writeEntry(eg, this._groupEntryName(Xm), mm, Xm);
          "failed" !== Qm && Kv.forEach((mm => {
            const xm = UY(mm);
            (null == xm ? void 0 : xm.storageGroup) !== Xm || "written" !== Qm && xm.volatile || this._pendingCrossTabFeatureFlagChanges.delete(mm)
          }))
        }
      }
      _partitionProps() {
        const mm = {},
          xm = {
            flags: {},
            surveys: {}
          };
        return pn(this.props, ((Qm, am) => {
          var Xm;
          const Om = null === (Xm = UY(am)) || void 0 === Xm ? void 0 : Xm.storageGroup;
          Om ? xm[Om][am] = Qm : mm[am] = Qm
        })), {
          main: mm,
          groups: xm
        }
      }
      _entryFingerprint(mm, xm) {
        if (xm === cv) return JSON.stringify(mm) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Qm = {};
        return pn(mm, ((mm, xm) => {
          var am;
          Qm[xm] = (null === (am = UY(xm)) || void 0 === am ? void 0 : am.volatile) ? "__volatile__" : mm
        })), JSON.stringify(Qm)
      }
      _writeEntry(mm, xm, Qm, am) {
        const Xm = this._slotWriteState(am);
        if (am !== cv && !Xm.iG && !kQ(Xm.fingerprint)) return "skipped";
        let Om;
        try {
          if (Om = this._entryFingerprint(Qm, am), Om === Xm.fingerprint) return Xm.iG = !1, "skipped"
        } catch (mm) {
          Om = void 0
        }
        return mm._set(xm, Qm, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Xm.iG = !1, am !== cv && (Xm.persisted = !0), kQ(Om) || (Xm.fingerprint = Om), this._splitStorageEligible && (Xm.storageValue = eg._get(xm)), "written") : (this._config.debug && In.warn(`failed to persist storage entry "${xm}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: mm = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Txm._remove(this._name, !1), this.Txm._remove(this._name, !0), !mm && this._ownsSplitStorage)
          for (const xm of GY) eg._remove(this._groupEntryName(xm));
        mm ? delete this._slotState[cv] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(mm, xm, Qm) {
        if (AQ(mm)) {
          this.syncCookieProperties(), kQ(xm) && (xm = "None"), this._expire_days = kQ(Qm) ? this._default_expiry : Qm;
          let am = !1;
          if (pn(mm, ((mm, Qm) => {
              this.props.hasOwnProperty(Qm) && this.props[Qm] !== xm || (this._setProp(Qm, mm), am = !0)
            })), am) return this.save(), !0
        }
        return !1
      }
      register(mm, xm) {
        if (AQ(mm)) {
          this.syncCookieProperties(), this._expire_days = kQ(xm) ? this._default_expiry : xm;
          let Qm = !1;
          if (pn(mm, ((xm, am) => {
              mm.hasOwnProperty(am) && (this.props[am] !== xm || AQ(xm) || tQ(xm)) && (this._setProp(am, xm), Qm = !0)
            })), Qm) return this.save(), !0
        }
        return !1
      }
      unregister(mm) {
        this.syncCookieProperties();
        const xm = "string" == typeof mm ? [mm] : mm;
        let Qm = !1;
        for (const am of xm) am in this.props && (this._deleteProp(am), Qm = !0);
        Qm && this.save()
      }
      update_campaign_params() {
        const mm = null == mQ ? void 0 : mQ.URL;
        if (mm === this._campaign_params_url) return;
        const xm = LY(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Qm = !ZQ(qn(xm));
        return Qm && this.register(xm), this._campaign_params_url = mm, Qm ? xm : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const mm = null == mQ ? void 0 : mQ.referrer;
          return mm ? RY(mm) : {}
        }())
      }
      update_referrer_info() {
        var mm;
        this.register_once({
          $referrer: Qv(),
          $referring_domain: (null == mQ ? void 0 : mQ.referrer) && (null === (mm = pY(mQ.referrer)) || void 0 === mm ? void 0 : mm.host) || xv
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const mm = av(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [kx]: this._storesIdentityInCookie ? {
            r: vv(mm.r),
            u: mm.u ? vv(mm.u) : void 0
          } : mm
        }, void 0)
      }
      get_initial_props() {
        const mm = {};
        pn([Zx, Ax], (xm => {
          const Qm = this.props[xm];
          Qm && pn(Qm, (function(xm, Qm) {
            mm["$initial_" + bQ(Qm)] = xm
          }))
        }));
        const xm = this.props[kx];
        if (xm) {
          const Qm = function(mm) {
            const xm = Xv(mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Qm = {};
            return pn(xm, (function(mm, xm) {
              Qm[`$initial_${bQ(xm)}`] = mm
            })), Qm
          }(xm, this._config.disable_capture_url_hashes);
          Mn(mm, Qm)
        }
        return mm
      }
      safe_merge(mm) {
        return pn(this.props, (function(xm, Qm) {
          Qm in mm || (mm[Qm] = xm)
        })), mm
      }
      update_config(mm, xm, Qm) {
        const am = mm.persistence !== xm.persistence,
          Xm = !((mm, xm) => {
            if (mm.length !== xm.length) return !1;
            const Qm = [...mm].sort(),
              am = [...xm].sort();
            return Qm.every(((mm, xm) => mm === am[xm]))
          })(mm.cookie_persisted_properties || [], xm.cookie_persisted_properties || []),
          Om = am || Xm,
          nm = mm.cookieWinsOnConflict !== xm.cookieWinsOnConflict,
          gm = mm.disable_persistence || !!Qm,
          Ym = !!this._disabled && !gm;
        gm || this._syncCookieProperties(xm, Ym), this._config = mm, !gm && (am || Xm || nm) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(PX(PX({}, mm), {}, {
          cookie_persisted_properties: xm.cookie_persisted_properties
        }), Ym));
        const cm = Om || nm ? this._buildStorage(mm) : this.Txm;
        this._truncateExistingPersonInfoForCookie();
        const Km = this._resolveSplitStorage(mm),
          ym = Om || Km !== this._splitStorage,
          em = !gm && (ym || mm.cross_subdomain_cookie !== this._cross_subdomain || mm.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Ym);
        this._storageMigrationInProgress = ym;
        try {
          if (this._default_expiry = this._expire_days = mm.cookie_expiration, this.set_disabled(gm), this.set_cross_subdomain(mm.cross_subdomain_cookie), this.set_secure(mm.secure_cookie), ym) {
            const mm = this.props;
            this.clear(), this.Txm = cm, this._splitStorage = Km, this.props = mm, this.save()
          } else nm && (this.Txm = cm, gm || (delete this._slotState[cv], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, em && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const mm = this.props[kx];
        if (!this._storesIdentityInCookie || !AQ(mm) || "string" != typeof mm.r) return;
        const xm = vv(mm.r),
          Qm = "string" == typeof mm.u ? vv(mm.u) : mm.u;
        xm === mm.r && Qm === mm.u || this._setProp(kx, PX(PX({}, mm), {}, {
          r: xm,
          u: Qm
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
      set_event_timer(mm, xm) {
        const Qm = this.props.__timers || {};
        Qm[mm] = xm, this._setProp(hm, Qm), this.save()
      }
      remove_event_timer(mm) {
        const xm = this.props.__timers || {},
          Qm = xm[mm];
        return kQ(Qm) || (delete xm[mm], this._setProp(hm, xm), this.save()), Qm
      }
      get_property(mm) {
        return this.props[mm]
      }
      set_property(mm, xm) {
        this._setProp(mm, xm), this.save()
      }
      _setProp(mm, xm) {
        let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var am;
        const Xm = this.props[mm];
        this.props[mm] = xm, Qm && ("distinct_id" !== mm && "$user_state" !== mm || Xm === xm || (this._localIdentityChangePending = !0), Fv(mm) && !bv(Xm, xm) && this._metaIdentifierChangePending.add(mm), this._markPendingCrossTabFeatureFlagChanges(mm, Xm, xm), (null === (am = UY(mm)) || void 0 === am ? void 0 : am.volatile) || this._markGroupDirty(mm))
      }
      _deleteProp(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[mm], xm && (yv(mm) && this._setCrossTabFeatureFlagChangesPending(mm, !0), Fv(mm) && this._metaIdentifierChangePending.add(mm), this._markGroupDirty(mm))
      }
      _markGroupDirty(mm) {
        var xm;
        const Qm = null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup;
        Qm && (this._slotWriteState(Qm).iG = !0)
      }
      _slotWriteState(mm) {
        return this._slotState[mm] || (this._slotState[mm] = {})
      }
    };
    const Pv = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      tv = "events",
      Jv = "cancelEvents",
      Av = "popover",
      Zv = "api",
      kv = "widget",
      ov = "survey shown",
      Sv = "survey dismissed",
      Tv = "survey sent",
      rv = "$survey_id",
      dv = "$survey_iteration",
      sv = "$survey_last_seen_date",
      Gv = "popover",
      fv = "inline";

    function hv(mm) {
      let xm = !0;
      return {
        dispose() {
          if (xm) {
            xm = !1;
            const Qm = mm();
            Qm && JQ(Qm.then) && Qm.then(void 0, (() => {}))
          }
        }
      }
    }
    const Uv = "product tour shown",
      Nv = "$product_tour_last_seen_date",
      wv = "$product_tour_type",
      Iv = En("[RateLimiter]");
    var Ev = class {
      constructor(mm) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = mm => {
          const xm = mm.text;
          if (xm && xm.length) try {
            (JSON.parse(xm).quota_limited || []).forEach((mm => {
              Iv.info(`${mm||"events"} is quota limited.`), this.serverLimits[mm] = (new Date).getTime() + 6e4
            }))
          } catch (mm) {
            return void Iv.warn(`could not rate limit - continuing. Error: "${null==mm?void 0:mm.message}"`, {
              text: xm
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
        var xm, Qm, am;
        const {
          captureEventsBurstLimit: Xm,
          captureEventsPerSecond: Om
        } = this, nm = (new Date).getTime(), gm = null !== (xm = null === (Qm = this.instance.persistence) || void 0 === Qm ? void 0 : Qm.get_property("$capture_rate_limit")) && void 0 !== xm ? xm : {
          tokens: Xm,
          last: nm
        };
        gm.tokens += (nm - gm.last) / 1e3 * Om, gm.last = nm, gm.tokens > Xm && (gm.tokens = Xm);
        const Ym = 1 > gm.tokens;
        if (Ym || mm || (gm.tokens = Math.max(0, gm.tokens - 1)), Ym && !mm) {
          const mm = (dQ(gm.dropped) ? gm.dropped : 0) + 1;
          gm.dropped = mm, !this.lastEventRateLimited && this._captureWarning(mm) && (gm.dropped = 0)
        }
        return this.lastEventRateLimited = Ym, null === (am = this.instance.persistence) || void 0 === am || am.set_property("$capture_rate_limit", gm), {
          isRateLimited: Ym,
          remainingTokens: gm.tokens
        }
      }
      _isPropertyAllowed(mm) {
        const xm = this.instance.config.property_denylist;
        return !tQ(xm) || !xm.includes(mm)
      }
      _triggeringPage() {
        var mm;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == xQ ? void 0 : xQ.pathname)) return `${null!==(mm=xQ.origin)&&void 0!==mm?mm:""}${xQ.pathname}`
      }
      _captureWarning(mm) {
        var xm, Qm;
        const {
          captureEventsBurstLimit: am,
          captureEventsPerSecond: Xm
        } = this, Om = this._triggeringPage(), nm = this._isPropertyAllowed("$session_id") ? null === (xm = (Qm = this.instance).get_session_id) || void 0 === xm ? void 0 : xm.call(Qm) : void 0, gm = [`${mm} event(s) dropped since the last warning`, Om ? `triggered on ${Om}` : void 0, nm ? `session ${nm}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${gm}. Config is set to ${Xm} events per second and ${am} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(mm) {
        const xm = this.serverLimits[mm || "events"] || !1;
        return !1 !== xm && (new Date).getTime() < xm
      }
    };
    const Bv = En("[RemoteConfig]");
    var pv = class {
      constructor(mm) {
        this._instance = mm
      }
      get remoteConfig() {
        var mm;
        return null === (mm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === mm || null === (mm = mm[this._instance.config.token]) || void 0 === mm ? void 0 : mm.config
      }
      _loadRemoteConfigJs(mm) {
        var xm, Qm, am;
        (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.loadExternalDependency) ? null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "remote-config", (() => mm(this.remoteConfig))): mm()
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
          if (this.remoteConfig) return Bv.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Bv.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((mm => {
            if (!mm) return Bv.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((mm => {
              this._onRemoteConfig(mm.json, mm)
            }));
            this._onRemoteConfig(mm)
          }))
        } catch (am) {
          Bv.error("Error loading remote config", am), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(mm, xm) {
        !mm && xm && (0 === xm.statusCode ? xm.error || Bv.warn("Failed to fetch remote config from PostHog.") : Bv.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(mm ? {
            ok: !0,
            config: mm
          } : {
            ok: !1
          })
        } catch (mm) {
          Bv.error("Error applying remote config", mm)
        }
        if (!1 !== (null == mm ? void 0 : mm.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Qm;
          null === (Qm = this._instance.featureFlags) || void 0 === Qm || Qm.ensureFlagsLoaded()
        } catch (mm) {
          Bv.error("Error loading feature flags", mm)
        }
      }
    };
    var lv = Uint8Array,
      Mv = Uint16Array,
      iv = Uint32Array,
      Wv = new lv([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      jv = new lv([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      qv = new lv([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      zv = function(mm, xm) {
        for (var Qm = new Mv(31), am = 0; 31 > am; ++am) Qm[am] = xm += 1 << mm[am - 1];
        var Xm = new iv(Qm[30]);
        for (am = 1; 30 > am; ++am)
          for (var Om = Qm[am]; Qm[am + 1] > Om; ++Om) Xm[Om] = Om - Qm[am] << 5 | am;
        return [Qm, Xm]
      },
      Lv = zv(Wv, 2),
      Cv = Lv[1];
    Lv[0][28] = 258, Cv[258] = 28;
    for (var Rv = zv(jv, 0)[1], Hv = new Mv(32768), mc = 0; 32768 > mc; ++mc) {
      var xc = (43690 & mc) >>> 1 | (21845 & mc) << 1;
      Hv[mc] = ((65280 & (xc = (61680 & (xc = (52428 & xc) >>> 2 | (13107 & xc) << 2)) >>> 4 | (3855 & xc) << 4)) >>> 8 | (255 & xc) << 8) >>> 1
    }
    var Qc = function(mm, xm, Qm) {
        for (var am = mm.length, Xm = 0, Om = new Mv(xm); am > Xm; ++Xm) ++Om[mm[Xm] - 1];
        var nm, gm = new Mv(xm);
        for (Xm = 0; xm > Xm; ++Xm) gm[Xm] = gm[Xm - 1] + Om[Xm - 1] << 1;
        if (Qm) {
          nm = new Mv(1 << xm);
          var Ym = 15 - xm;
          for (Xm = 0; am > Xm; ++Xm)
            if (mm[Xm])
              for (var cm = Xm << 4 | mm[Xm], Km = xm - mm[Xm], ym = gm[mm[Xm] - 1]++ << Km, em = ym | (1 << Km) - 1; em >= ym; ++ym) nm[Hv[ym] >>> Ym] = cm
        } else
          for (nm = new Mv(am), Xm = 0; am > Xm; ++Xm) nm[Xm] = Hv[gm[mm[Xm] - 1]++] >>> 15 - mm[Xm];
        return nm
      },
      ac = new lv(288);
    for (mc = 0; 144 > mc; ++mc) ac[mc] = 8;
    for (mc = 144; 256 > mc; ++mc) ac[mc] = 9;
    for (mc = 256; 280 > mc; ++mc) ac[mc] = 7;
    for (mc = 280; 288 > mc; ++mc) ac[mc] = 8;
    var Xc = new lv(32);
    for (mc = 0; 32 > mc; ++mc) Xc[mc] = 5;
    var Oc = Qc(ac, 9, 0),
      nc = Qc(Xc, 5, 0),
      gc = function(mm) {
        return (mm / 8 | 0) + (7 & mm && 1)
      },
      Yc = function(mm, xm, Qm) {
        (null == xm || 0 > xm) && (xm = 0), (null == Qm || Qm > mm.length) && (Qm = mm.length);
        var am = new(mm instanceof Mv ? Mv : mm instanceof iv ? iv : lv)(Qm - xm);
        return am.set(mm.subarray(xm, Qm)), am
      },
      vc = function(mm, xm, Qm) {
        var am = xm / 8 | 0;
        mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8
      },
      cc = function(mm, xm, Qm) {
        var am = xm / 8 | 0;
        mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8, mm[am + 2] |= Qm >>> 16
      },
      Kc = function(mm, xm) {
        for (var Qm = [], am = 0; mm.length > am; ++am) mm[am] && Qm.push({
          s: am,
          f: mm[am]
        });
        var Xm = Qm.length,
          Om = Qm.slice();
        if (!Xm) return [new lv(0), 0];
        if (1 == Xm) {
          var nm = new lv(Qm[0].s + 1);
          return nm[Qm[0].s] = 1, [nm, 1]
        }
        Qm.sort((function(mm, xm) {
          return mm.f - xm.f
        })), Qm.push({
          s: -1,
          f: 25001
        });
        var gm = Qm[0],
          Ym = Qm[1],
          cm = 0,
          Km = 1,
          ym = 2;
        for (Qm[0] = {
            s: -1,
            f: gm.f + Ym.f,
            l: gm,
            r: Ym
          }; Km != Xm - 1;) gm = Qm[Qm[ym].f > Qm[cm].f ? cm++ : ym++], Ym = Qm[cm != Km && Qm[ym].f > Qm[cm].f ? cm++ : ym++], Qm[Km++] = {
          s: -1,
          f: gm.f + Ym.f,
          l: gm,
          r: Ym
        };
        var em = Om[0].s;
        for (am = 1; Xm > am; ++am) Om[am].s > em && (em = Om[am].s);
        var Fm = new Mv(em + 1),
          bm = yc(Qm[Km - 1], Fm, 0);
        if (bm > xm) {
          am = 0;
          var Vm = 0,
            Dm = bm - xm,
            um = 1 << Dm;
          for (Om.sort((function(mm, xm) {
              return Fm[xm.s] - Fm[mm.s] || mm.f - xm.f
            })); Xm > am; ++am) {
            var Pm = Om[am].s;
            if (xm >= Fm[Pm]) break;
            Vm += um - (1 << bm - Fm[Pm]), Fm[Pm] = xm
          }
          for (Vm >>>= Dm; Vm > 0;) {
            var tm = Om[am].s;
            xm > Fm[tm] ? Vm -= 1 << xm - Fm[tm]++ - 1 : ++am
          }
          for (; am >= 0 && Vm; --am) {
            var Jm = Om[am].s;
            Fm[Jm] == xm && (--Fm[Jm], ++Vm)
          }
          bm = xm
        }
        return [new lv(Fm), bm]
      },
      yc = function(mm, xm, Qm) {
        return -1 == mm.s ? Math.max(yc(mm.l, xm, Qm + 1), yc(mm.r, xm, Qm + 1)) : xm[mm.s] = Qm
      },
      ec = function(mm) {
        for (var xm = mm.length; xm && !mm[--xm];);
        for (var Qm = new Mv(++xm), am = 0, Xm = mm[0], Om = 1, nm = function(mm) {
            Qm[am++] = mm
          }, gm = 1; xm >= gm; ++gm)
          if (mm[gm] == Xm && gm != xm) ++Om;
          else {
            if (!Xm && Om > 2) {
              for (; Om > 138; Om -= 138) nm(32754);
              Om > 2 && (nm(Om > 10 ? Om - 11 << 5 | 28690 : Om - 3 << 5 | 12305), Om = 0)
            } else if (Om > 3) {
              for (nm(Xm), --Om; Om > 6; Om -= 6) nm(8304);
              Om > 2 && (nm(Om - 3 << 5 | 8208), Om = 0)
            }
            for (; Om--;) nm(Xm);
            Om = 1, Xm = mm[gm]
          } return [Qm.subarray(0, am), xm]
      },
      Fc = function(mm, xm) {
        for (var Qm = 0, am = 0; xm.length > am; ++am) Qm += mm[am] * xm[am];
        return Qm
      },
      bc = function(mm, xm, Qm) {
        var am = Qm.length,
          Xm = gc(xm + 2);
        mm[Xm] = 255 & am, mm[Xm + 1] = am >>> 8, mm[Xm + 2] = 255 ^ mm[Xm], mm[Xm + 3] = 255 ^ mm[Xm + 1];
        for (var Om = 0; am > Om; ++Om) mm[Xm + Om + 4] = Qm[Om];
        return 8 * (Xm + 4 + am)
      },
      Vc = function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
        vc(xm, Km++, Qm), ++Xm[256];
        for (var ym = Kc(Xm, 15), em = ym[0], Fm = ym[1], bm = Kc(Om, 15), Vm = bm[0], Dm = bm[1], um = ec(em), Pm = um[0], tm = um[1], Jm = ec(Vm), Am = Jm[0], Zm = Jm[1], km = new Mv(19), om = 0; Pm.length > om; ++om) km[31 & Pm[om]]++;
        for (om = 0; Am.length > om; ++om) km[31 & Am[om]]++;
        for (var Sm = Kc(km, 7), Tm = Sm[0], rm = Sm[1], dm = 19; dm > 4 && !Tm[qv[dm - 1]]; --dm);
        var sm, Gm, fm, hm, Um = cm + 5 << 3,
          Nm = Fc(Xm, ac) + Fc(Om, Xc) + nm,
          wm = Fc(Xm, em) + Fc(Om, Vm) + nm + 14 + 3 * dm + Fc(km, Tm) + (2 * km[16] + 3 * km[17] + 7 * km[18]);
        if (Nm >= Um && wm >= Um) return bc(xm, Km, mm.subarray(Ym, Ym + cm));
        if (vc(xm, Km, 1 + (Nm > wm)), Km += 2, Nm > wm) {
          sm = Qc(em, Fm, 0), Gm = em, fm = Qc(Vm, Dm, 0), hm = Vm;
          var Im = Qc(Tm, rm, 0);
          for (vc(xm, Km, tm - 257), vc(xm, Km + 5, Zm - 1), vc(xm, Km + 10, dm - 4), Km += 14, om = 0; dm > om; ++om) vc(xm, Km + 3 * om, Tm[qv[om]]);
          Km += 3 * dm;
          for (var Em = [Pm, Am], Bm = 0; 2 > Bm; ++Bm) {
            var pm = Em[Bm];
            for (om = 0; pm.length > om; ++om) vc(xm, Km, Im[lm = 31 & pm[om]]), Km += Tm[lm], lm > 15 && (vc(xm, Km, pm[om] >>> 5 & 127), Km += pm[om] >>> 12)
          }
        } else sm = Oc, Gm = ac, fm = nc, hm = Xc;
        for (om = 0; gm > om; ++om)
          if (am[om] > 255) {
            var lm;
            cc(xm, Km, sm[257 + (lm = am[om] >>> 18 & 31)]), Km += Gm[lm + 257], lm > 7 && (vc(xm, Km, am[om] >>> 23 & 31), Km += Wv[lm]);
            var Mm = 31 & am[om];
            cc(xm, Km, fm[Mm]), Km += hm[Mm], Mm > 3 && (cc(xm, Km, am[om] >>> 5 & 8191), Km += jv[Mm])
          } else cc(xm, Km, sm[am[om]]), Km += Gm[am[om]];
        return cc(xm, Km, sm[256]), Km + Gm[256]
      },
      Dc = new iv([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      uc = (new lv(0), function() {
        for (var mm = new iv(256), xm = 0; 256 > xm; ++xm) {
          for (var Qm = xm, am = 9; --am;) Qm = (1 & Qm && 3988292384) ^ Qm >>> 1;
          mm[xm] = Qm
        }
        return mm
      }()),
      Pc = function(mm, xm, Qm) {
        for (; Qm; ++xm) mm[xm] = Qm, Qm >>>= 8
      };
    const tc = !!aQ || !!QQ,
      Jc = new WeakMap,
      Ac = "text/plain";
    let Zc = 0,
      kc = !1;
    const oc = (mm, xm) => {
        const [Qm, am] = mm.split("#"), [Xm, Om] = Qm.split("?");
        if (!Om) return mm;
        const nm = Om.split("&").filter((mm => mm.split("=")[0] !== xm)).join("&");
        return `${Xm}${nm?`?${nm}`:""}${am?`#${am}`:""}`
      },
      Sc = function(mm, xm) {
        let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var am;
        const [Xm, Om] = mm.split("?"), nm = PX({}, xm), gm = null !== (am = null == Om ? void 0 : Om.split("&").map((mm => {
          var xm;
          const [am, Xm] = mm.split("="), Om = Qm && null !== (xm = nm[am]) && void 0 !== xm ? xm : Xm;
          return delete nm[am], `${am}=${Om}`
        }))) && void 0 !== am ? am : [], Ym = function(mm) {
          let xm, Qm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Xm = [];
          return pn(mm, (function(mm, am) {
            kQ(mm) || kQ(am) || "undefined" === am || (xm = encodeURIComponent((mm => mm instanceof File)(mm) ? mm.name : mm.toString()), Qm = encodeURIComponent(am), Xm[Xm.length] = Qm + "=" + xm)
          })), Xm.join(am)
        }(nm);
        return Ym && gm.push(Ym), gm.length > 0 ? `${Xm}?${gm.join("&")}` : Xm
      },
      Tc = mm => {
        if (mm._encodedBody) return mm._encodedBody;
        const {
          data: xm,
          compression: Qm
        } = mm;
        if (!xm) return;
        if (Qm === Pv.GZipJS) {
          const mm = function(mm, xm) {
            void 0 === xm && (xm = {});
            var Qm = function() {
                var mm = 4294967295;
                return {
                  p(xm) {
                    for (var Qm = mm, am = 0; xm.length > am; ++am) Qm = uc[255 & Qm ^ xm[am]] ^ Qm >>> 8;
                    mm = Qm
                  },
                  d: () => 4294967295 ^ mm
                }
              }(),
              am = mm.length;
            Qm.p(mm);
            var Xm, Om, nm, gm, Ym = (gm = 10 + ((Xm = xm).filename && Xm.filename.length + 1 || 0), function(mm, xm, Qm, am, Xm, Om) {
                var nm = mm.length,
                  gm = new lv(am + nm + 5 * (1 + Math.floor(nm / 7e3)) + 8),
                  Ym = gm.subarray(am, gm.length - 8),
                  cm = 0;
                if (!xm || 8 > nm)
                  for (var Km = 0; nm >= Km; Km += 65535) {
                    var ym = Km + 65535;
                    nm > ym ? cm = bc(Ym, cm, mm.subarray(Km, ym)) : (Ym[Km] = Om, cm = bc(Ym, cm, mm.subarray(Km, nm)))
                  } else {
                    for (var em = Dc[xm - 1], Fm = em >>> 13, bm = 8191 & em, Vm = (1 << Qm) - 1, Dm = new Mv(32768), um = new Mv(Vm + 1), Pm = Math.ceil(Qm / 3), tm = 2 * Pm, Jm = function(xm) {
                        return (mm[xm] ^ mm[xm + 1] << Pm ^ mm[xm + 2] << tm) & Vm
                      }, Am = new iv(25e3), Zm = new Mv(288), km = new Mv(32), om = 0, Sm = 0, Tm = (Km = 0, 0), rm = 0, dm = 0; nm > Km; ++Km) {
                      var sm = Jm(Km),
                        Gm = 32767 & Km,
                        fm = um[sm];
                      if (Dm[Gm] = fm, um[sm] = Gm, Km >= rm) {
                        var hm = nm - Km;
                        if ((om > 7e3 || Tm > 24576) && hm > 423) {
                          cm = Vc(mm, Ym, 0, Am, Zm, km, Sm, Tm, dm, Km - dm, cm), Tm = om = Sm = 0, dm = Km;
                          for (var Um = 0; 286 > Um; ++Um) Zm[Um] = 0;
                          for (Um = 0; 30 > Um; ++Um) km[Um] = 0
                        }
                        var Nm = 2,
                          wm = 0,
                          Im = bm,
                          Em = Gm - fm & 32767;
                        if (hm > 2 && sm == Jm(Km - Em))
                          for (var Bm = Math.min(Fm, hm) - 1, pm = Math.min(32767, Km), lm = Math.min(258, hm); pm >= Em && --Im && Gm != fm;) {
                            if (mm[Km + Nm] == mm[Km + Nm - Em]) {
                              for (var Mm = 0; lm > Mm && mm[Km + Mm] == mm[Km + Mm - Em]; ++Mm);
                              if (Mm > Nm) {
                                if (Nm = Mm, wm = Em, Mm > Bm) break;
                                var im = Math.min(Em, Mm - 2),
                                  Wm = 0;
                                for (Um = 0; im > Um; ++Um) {
                                  var jm = Km - Em + Um + 32768 & 32767,
                                    qm = jm - Dm[jm] + 32768 & 32767;
                                  qm > Wm && (Wm = qm, fm = jm)
                                }
                              }
                            }
                            Em += (Gm = fm) - (fm = Dm[Gm]) + 32768 & 32767
                          }
                        if (wm) {
                          Am[Tm++] = 268435456 | Cv[Nm] << 18 | Rv[wm];
                          var zm = 31 & Cv[Nm],
                            Lm = 31 & Rv[wm];
                          Sm += Wv[zm] + jv[Lm], ++Zm[257 + zm], ++km[Lm], rm = Km + Nm, ++om
                        } else Am[Tm++] = mm[Km], ++Zm[mm[Km]]
                      }
                    }
                    cm = Vc(mm, Ym, Om, Am, Zm, km, Sm, Tm, dm, Km - dm, cm)
                  }
                return Yc(gm, 0, am + gc(cm) + 8)
              }(Om = mm, null == (nm = xm).level ? 6 : nm.level, null == nm.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Om.length)))) : 12 + nm.mem, gm, 0, !0)),
              cm = Ym.length;
            return function(mm, xm) {
              var Qm = xm.filename;
              if (mm[0] = 31, mm[1] = 139, mm[2] = 8, mm[8] = 2 > xm.level ? 4 : 9 == xm.level ? 2 : 0, mm[9] = 3, 0 != xm.mtime && Pc(mm, 4, Math.floor(new Date(xm.mtime || Date.now()) / 1e3)), Qm) {
                mm[3] = 8;
                for (var am = 0; Qm.length >= am; ++am) mm[am + 10] = Qm.charCodeAt(am)
              }
            }(Ym, xm), Pc(Ym, cm - 8, Qm.d()), Pc(Ym, cm - 4, am), Ym
          }(function(mm) {
            var xm = mm.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(mm);
            for (var Qm = new lv(mm.length + (mm.length >>> 1)), am = 0, Xm = function(mm) {
                Qm[am++] = mm
              }, Om = 0; xm > Om; ++Om) {
              if (am + 5 > Qm.length) {
                var nm = new lv(am + 8 + (xm - Om << 1));
                nm.set(Qm), Qm = nm
              }
              var gm = mm.charCodeAt(Om);
              128 > gm ? Xm(gm) : 2048 > gm ? (Xm(192 | gm >>> 6), Xm(128 | 63 & gm)) : gm > 55295 && 57344 > gm ? (Xm(240 | (gm = 65536 + (1047552 & gm) | 1023 & mm.charCodeAt(++Om)) >>> 18), Xm(128 | gm >>> 12 & 63), Xm(128 | gm >>> 6 & 63), Xm(128 | 63 & gm)) : (Xm(224 | gm >>> 12), Xm(128 | gm >>> 6 & 63), Xm(128 | 63 & gm))
            }
            return Yc(Qm, 0, am)
          }(BY(xm)), {
            mtime: 0
          });
          return {
            contentType: Ac,
            body: mm.buffer.slice(mm.byteOffset, mm.byteOffset + mm.byteLength),
            estimatedSize: mm.byteLength
          }
        }
        if (Qm === Pv.Base64) {
          const mm = function(mm) {
              return mm ? btoa(encodeURIComponent(mm).replace(/%([0-9A-F]{2})/g, ((mm, xm) => String.fromCharCode(parseInt(xm, 16))))) : mm
            }(BY(xm)),
            Qm = (mm => "data=" + encodeURIComponent("string" == typeof mm ? mm : BY(mm)))(mm);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Qm,
            estimatedSize: new Blob([Qm]).size
          }
        }
        const am = BY(xm);
        return {
          contentType: "application/json",
          body: am,
          estimatedSize: new Blob([am]).size
        }
      },
      rc = mm => {
        const xm = () => "sendBeacon" === mm.transport ? {
          url: Sc(mm.url, {
            compression: Pv.Base64
          }),
          encodedBody: Tc(PX(PX({}, mm), {}, {
            compression: Pv.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: oc(mm.url, "compression"),
          encodedBody: Tc(PX(PX({}, mm), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Qm;
        try {
          Qm = Tc(mm)
        } catch (Qm) {
          if (PO(mm.compression, lY(mm.url, "compression"))) return In.error("Failed to gzip request body, sending uncompressed payload", Qm), xm();
          throw Qm
        }
        return Qm && PO(mm.compression, lY(mm.url, "compression")) && !((am = Qm.body) instanceof ArrayBuffer ? uO(new Uint8Array(am)) : ArrayBuffer.isView(am) && uO(new Uint8Array(am.buffer, am.byteOffset, am.byteLength))) ? (kc = !0, xm()) : {
          url: mm.url,
          encodedBody: Qm
        };
        var am
      },
      dc = mm => {
        try {
          return rc(mm)
        } catch (Om) {
          var xm;
          return In.error(Om), void(null === (xm = mm.callback) || void 0 === xm || xm.call(mm, {
            statusCode: 0,
            error: Om
          }))
        }
      },
      sc = function() {
        var mm = iQ((function*(mm) {
          const xm = yield function(mm) {
            return oO.apply(this, arguments)
          }(BY(mm.data), Om.DEBUG, {
            rethrow: !0
          });
          if (!xm) return mm;
          const Qm = yield xm.arrayBuffer();
          return PX(PX({}, mm), {}, {
            _encodedBody: {
              contentType: Ac,
              body: Qm,
              estimatedSize: Qm.byteLength
            }
          })
        }));
        return function(xm) {
          return mm.apply(this, arguments)
        }
      }(),
      Gc = /Failed to fetch|NetworkError|Load failed/i,
      fc = mm => "TypeError" === (null == mm ? void 0 : mm.name) && Gc.test((null == mm ? void 0 : mm.message) || ""),
      hc = mm => {
        try {
          const xm = function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof mm || !mm) return;
            const Qm = mm.trim(),
              am = /^\d+\s*,/.test(Qm) ? Qm.slice(0, Qm.indexOf(",")).trim() : Qm;
            if (/^\d+$/.test(am)) {
              const mm = 1e3 * Math.min(Number(am), 300);
              return mm > 0 ? mm : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(am)) return;
            const Xm = /^\w{3} \w{3} /.test(am) ? am + " GMT" : am,
              Om = Date.parse(Xm) - xm;
            return Number.isFinite(Om) && Om > 0 ? Math.min(Om, nX) : void 0
          }(mm());
          return kQ(xm) ? void 0 : Math.min(xm, 3e4)
        } catch (mm) {
          return
        }
      },
      Uc = mm => {
        const xm = dc(mm);
        if (!xm) return;
        const Qm = new aQ;
        Jc.set(Qm, !0);
        const {
          url: am,
          encodedBody: Xm
        } = xm;
        Qm.open(mm.method || "GET", am, !0);
        const {
          contentType: Om,
          body: nm
        } = null != Xm ? Xm : {};
        pn(mm.headers, (function(mm, xm) {
          Qm.setRequestHeader(xm, mm)
        })), Om && Qm.setRequestHeader("Content-Type", Om), mm.timeout && (Qm.timeout = mm.timeout), Qm.onreadystatechange = () => {
          if (4 === Qm.readyState) {
            var xm;
            const am = {
              statusCode: Qm.status,
              text: Qm.responseText
            };
            if (200 === Qm.status) try {
              am.json = JSON.parse(Qm.responseText)
            } catch (mm) {}
            null === (xm = mm.callback) || void 0 === xm || xm.call(mm, am, hc((() => Qm.getResponseHeader("Retry-After"))))
          }
        }, Qm.send(nm)
      },
      Nc = mm => {
        const xm = dc(mm);
        if (!xm) return;
        const {
          url: Qm,
          encodedBody: am
        } = xm, {
          contentType: Xm,
          body: Om,
          estimatedSize: nm
        } = null != am ? am : {}, gm = new Headers;
        pn(mm.headers, (function(mm, xm) {
          gm.append(xm, mm)
        })), Xm && gm.append("Content-Type", Xm);
        let Ym = null,
          cm = !1;
        if (XQ) {
          const xm = new XQ;
          Ym = {
            signal: xm.signal,
            timeout: setTimeout((() => {
              cm = !0;
              try {
                xm.abort(cX("AbortError", "PostHog request timed out" + ((Qm = mm.timeout) ? ` after ${Qm}ms` : "")))
              } catch (mm) {
                ym(mm)
              }
              var Qm
            }), mm.timeout)
          }
        }
        let Km = !1;
        const ym = xm => {
          var Qm;
          Km || (Km = !0, cm && "AbortError" === (null == xm ? void 0 : xm.name) || fc(xm) ? In.warn(xm) : In.error(xm), null === (Qm = mm.callback) || void 0 === Qm || Qm.call(mm, {
            statusCode: 0,
            error: xm
          }))
        };
        let em = 0;
        const Fm = () => {
          Zc -= em, em = 0, Ym && clearTimeout(Ym.timeout)
        };
        try {
          const xm = PX({
              method: (null == mm ? void 0 : mm.method) || "GET",
              headers: gm,
              referrerPolicy: "strict-origin",
              body: Om,
              signal: null == Ym ? void 0 : Ym.signal
            }, mm.fetchOptions),
            am = null != nm ? nm : kQ(Om) ? 0 : void 0;
          xm.keepalive = "POST" === xm.method && !mm._keepaliveDisabled && !1 !== xm.keepalive && xm.body === Om && !kQ(am) && am >= 0 && 52428.8 > Zc + am, xm.keepalive && (em = am, Zc += em), QQ(Qm, xm).then((xm => xm.text().then((Qm => {
            var am;
            if (Km) return;
            const Xm = {
              statusCode: xm.status,
              text: Qm
            };
            if (200 === xm.status) try {
              Xm.json = JSON.parse(Qm)
            } catch (mm) {
              In.error(mm)
            }
            Km = !0, Fm(), null === (am = mm.callback) || void 0 === am || am.call(mm, Xm, hc((() => xm.headers.get("Retry-After"))))
          })))).catch((mm => {
            Fm(), ym(mm)
          })).finally(Fm)
        } catch (mm) {
          Fm(), ym(mm)
        }
      },
      wc = mm => {
        try {
          var xm;
          const {
            url: Qm,
            encodedBody: am
          } = rc(mm), {
            contentType: Xm,
            body: Om,
            estimatedSize: nm
          } = null != am ? am : {};
          if (!Om) return;
          const gm = Om instanceof Blob ? Om : new Blob([Om], {
            type: Xm
          });
          if (Hx.sendBeacon(Qm, gm)) return;
          const Ym = tQ(mm.data) ? mm.data : null === (xm = mm.data) || void 0 === xm ? void 0 : xm.batch;
          if (tQ(Ym) && Ym.length > 1 && (null != nm ? nm : 0) > 16384) {
            const xm = Math.ceil(Ym.length / 2),
              Qm = xm => tQ(mm.data) ? xm : PX(PX({}, mm.data), {}, {
                batch: xm
              });
            return wc(PX(PX({}, mm), {}, {
              data: Qm(Ym.slice(0, xm))
            })), void wc(PX(PX({}, mm), {}, {
              data: Qm(Ym.slice(xm))
            }))
          }
          In.warn(`Beacon of ~${null!=nm?nm:0} bytes was rejected by the browser, falling back to ${QQ?"fetch":"XHR"}`), QQ ? Nc(PX(PX({}, mm), {}, {
            _keepaliveDisabled: !0
          })) : Uc(mm)
        } catch (mm) {
          In.warn("Beacon send failed", mm)
        }
      },
      Ic = (mm, xm, Qm, am) => {
        const Xm = "query" === am ? "POST" === xm ? "sent_at" : "_" : void 0;
        return Sc(Qm === Pv.GZipJS ? oc(mm, "compression") : mm, PX(PX({}, Xm ? {
          [Xm]: Date.now().toString()
        } : {}), Qm === Pv.GZipJS ? {} : {
          compression: Qm
        }))
      },
      Ec = (() => {
        const mm = [];
        return QQ && mm.push({
          transport: "fetch",
          method: Nc
        }), aQ && mm.push({
          transport: "XHR",
          method: Uc
        }), (null == Hx ? void 0 : Hx.sendBeacon) && mm.push({
          transport: "sendBeacon",
          method: wc
        }), mm
      })();
    let Bc = !tc && -1 === (null == nQ ? void 0 : nQ.indexOf("MSIE")) && -1 === (null == nQ ? void 0 : nQ.indexOf("Mozilla"));

    function pc(mm, xm, Qm) {
      var am, Xm, Om;
      Qm && (xm = PX(PX({}, xm), {}, {
        callback: mm => Qm(mm)
      })), mm.__loaded ? Bc ? mm.__request_queue.push(xm) : mm.rateLimiter.isServerRateLimited(xm.batchKey) ? xm.fireCallbackOnDrop && (null === (Xm = xm.callback) || void 0 === Xm || Xm.call(xm, {
        statusCode: 429
      })) : (xm.transport = xm.transport || mm.config.api_transport, xm.headers = PX(PX({}, mm.config.request_headers), xm.headers), xm.compression = "best-available" === xm.compression ? null !== (am = mm.compression) && void 0 !== am ? am : xm.compressionFallback : xm.compression, (kQ(mm.config.disable_beacon) ? mm.config.__preview_disable_beacon : mm.config.disable_beacon) && (xm.disableTransport = ["sendBeacon"]), xm.fetchOptions = xm.fetchOptions || mm.config.fetch_options, ((mm, xm) => {
        var Qm, am, Xm;
        const Om = PX(PX({}, mm), {}, {
          callback: null != xm ? xm : xm => {
            var Qm;
            return null === (Qm = mm.callback) || void 0 === Qm ? void 0 : Qm.call(mm, xm)
          }
        });
        Om.timeout = Om.timeout || 6e4;
        const nm = null !== (Qm = Om.transport) && void 0 !== Qm ? Qm : "fetch";
        "sendBeacon" === nm && kQ(Om.compression) && Om.data && (Om.compression = Pv.Base64), "POST" === Om.method && Om.data && ("capture-body" === Om.timestampMode ? Om.data = (mm => {
          var xm, Qm;
          const am = (tQ(mm) ? mm : [mm]).map((mm => PX(PX({}, mm), mm.timestamp instanceof Date && !isNaN(mm.timestamp.getTime()) ? {
              timestamp: mm.timestamp.toISOString()
            } : {}))),
            Xm = am[0];
          return {
            api_key: null !== (xm = null == Xm || null === (Qm = Xm.properties) || void 0 === Qm ? void 0 : Qm.token) && void 0 !== xm ? xm : null == Xm ? void 0 : Xm.token,
            batch: am,
            sent_at: (new Date).toISOString()
          }
        })(Om.data) : "body" === Om.timestampMode && (Om.data = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return tQ(mm) ? mm.map((mm => PX(PX({}, mm), {}, {
            sent_at: xm
          }))) : PX(PX({}, mm), {}, {
            sent_at: xm
          })
        }(Om.data))), Om.url = Ic(Om.url, Om.method, Om.compression, Om.timestampMode);
        const gm = Ec.filter((mm => !Om.disableTransport || !mm.transport || !Om.disableTransport.includes(mm.transport))),
          Ym = null !== (am = null === (Xm = function(mm, xm) {
            for (let Qm = 0; mm.length > Qm; Qm++)
              if (xm(mm[Qm])) return mm[Qm]
          }(gm, (mm => mm.transport === nm))) || void 0 === Xm ? void 0 : Xm.method) && void 0 !== am ? am : gm[0].method;
        if (!Ym) throw new Error("No available transport method");
        const cm = mm => {
          try {
            Ym(mm)
          } catch (mm) {
            var xm;
            fc(mm) ? In.warn(mm) : In.error(mm), null === (xm = Om.callback) || void 0 === xm || xm.call(Om, {
              statusCode: 0,
              error: mm
            })
          }
        };
        "sendBeacon" !== nm && !Om.preferSyncCompression && Om.data && Om.compression === Pv.GZipJS && OQ && "undefined" != typeof Promise && !kc ? sc(Om).then((mm => {
          cm(mm)
        })).catch((xm => {
          if (tO(xm)) return kc = !0, void cm(PX(PX({}, Om), {}, {
            compression: void 0,
            url: Ic(mm.url, mm.method, void 0, mm.timestampMode)
          }));
          (mm => {
            if (!mm || "object" != typeof mm) return !1;
            const xm = "name" in mm ? String(mm.name) : "";
            return tO(mm) || xm === DO
          })(xm) && (kc = !0), cm(Om)
        })) : cm(Om)
      })(xm, ((am, Xm) => {
        var Om, nm, gm;
        mm.rateLimiter.checkForLimiting(am), 400 > am.statusCode || null === (Om = (nm = mm.config).on_request_error) || void 0 === Om || Om.call(nm, am), Qm ? Qm(am, Xm) : null === (gm = xm.callback) || void 0 === gm || gm.call(xm, am)
      }))) : xm.fireCallbackOnDrop && (null === (Om = xm.callback) || void 0 === Om || Om.call(xm, {
        statusCode: 0
      }))
    }
    var lc = class {
      constructor(mm, xm) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = zQ((null == xm ? void 0 : xm.flush_interval_ms) || 3e3, 250, 5e3, In.createLogger("flush interval"), 3e3), this._sendRequest = mm
      }
      enqueue(mm) {
        this._queue.push(mm), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const mm = this._queue.length > 0 ? this._formatQueue() : {},
          xm = Object.values(mm);
        [...xm.filter((mm => 0 === mm.url.indexOf("/e"))), ...xm.filter((mm => 0 !== mm.url.indexOf("/e")))].map((mm => {
          this._sendRequestSafely(PX(PX({}, mm), {}, {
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
          for (const xm in mm) this._sendRequestSafely(mm[xm])
        }
      }
      _sendRequestSafely(mm, xm) {
        try {
          this._sendRequest(mm, xm)
        } catch (mm) {
          In.error(mm)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const mm = {},
          xm = {};
        pn(this._queue, (Qm => {
          var am;
          const Xm = Qm,
            Om = ((Xm ? Xm.batchKey : null) || Xm.url) + (Xm.batchGroup ? `:${Xm.batchGroup}` : "");
          kQ(mm[Om]) && (mm[Om] = PX(PX({}, Xm), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), xm[Om] = []), null === (am = mm[Om].data) || void 0 === am || am.push(Xm.data), Xm.callback && xm[Om].push(Xm.callback)
        }));
        for (const Qm in xm) {
          const am = xm[Qm];
          am.length && (mm[Qm].callback = mm => {
            for (const xm of am) xm(mm)
          })
        }
        return this._queue = [], mm
      }
    };
    const Mc = ["retriesPerformedSoFar"];
    var ic = class {
        constructor(mm) {
          this._instance = mm, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!kQ(Cx) && "onLine" in Cx.navigator) {
            if (this._areWeOnline = Cx.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Rn(Cx, "online", this._onlineListener), Rn(Cx, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(mm, xm) {
          let {
            retriesPerformedSoFar: Qm
          } = mm, am = SO(mm, Mc);
          sQ(Qm) && (am.url = Sc(am.url, {
            retry_count: Qm
          })), pc(this._instance, xm ? PX(PX({}, am), {}, {
            transport: xm
          }) : am, ((mm, xm) => {
            var Xm;
            if (200 !== mm.statusCode && (400 > mm.statusCode || mm.statusCode >= 500)) {
              if ((0 === mm.statusCode ? 3 : 10) > (null != Qm ? Qm : 0)) return void this._enqueue(PX({
                retriesPerformedSoFar: Qm
              }, am), xm);
              0 === mm.statusCode && In.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Qm?Qm:0} retries.`)
            }
            null === (Xm = am.callback) || void 0 === Xm || Xm.call(am, mm)
          }))
        }
        _enqueue(mm, xm) {
          const Qm = mm.retriesPerformedSoFar || 0;
          mm.retriesPerformedSoFar = Qm + 1;
          const am = Math.max(function(mm) {
              const xm = 3e3 * Math.pow(2, mm),
                Qm = xm / 2,
                am = Math.min(18e5, xm),
                Xm = (Math.random() - .5) * (am - Qm);
              return Math.ceil(am + Xm)
            }(Qm), null != xm ? xm : 0),
            Xm = Date.now() + am;
          this._queue.push({
            retryAt: Xm,
            requestOptions: mm
          });
          let Om = `Enqueued failed request for retry in ${am}`;
          navigator.onLine || (Om += " (Browser is offline)"), In.warn(Om), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const mm = Date.now(),
            xm = [],
            Qm = this._queue.filter((Qm => mm > Qm.retryAt || (xm.push(Qm), !1)));
          if (this._queue = xm, Qm.length > 0)
            for (const {
                requestOptions: am
              }
              of Qm) this.retriableRequest(am)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, kQ(Cx) || (this._onlineListener && (Cx.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Cx.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: mm
            }
            of this._queue) try {
            this._instance._send_request(PX(PX({}, mm), {}, {
              callback: tQ(mm.data) ? void 0 : mm.callback,
              transport: "sendBeacon"
            }))
          } catch (am) {
            In.error(am)
          }
          this._queue = []
        }
      },
      Wc = class {
        constructor(mm) {
          this._instance = mm, this._updateScrollData = () => {
            var mm, xm, Qm, am;
            this._context || (this._context = {});
            const Xm = this.scrollElement(),
              Om = this.scrollY(),
              nm = Xm ? Math.max(0, Xm.scrollHeight - Xm.clientHeight) : 0,
              gm = Om + ((null == Xm ? void 0 : Xm.clientHeight) || 0),
              Ym = (null == Xm ? void 0 : Xm.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Om), this._context.maxScrollY = Math.max(Om, null !== (mm = this._context.maxScrollY) && void 0 !== mm ? mm : 0), this._context.maxScrollHeight = Math.max(nm, null !== (xm = this._context.maxScrollHeight) && void 0 !== xm ? xm : 0), this._context.lastContentY = gm, this._context.maxContentY = Math.max(gm, null !== (Qm = this._context.maxContentY) && void 0 !== Qm ? Qm : 0), this._context.maxContentHeight = Math.max(Ym, null !== (am = this._context.maxContentHeight) && void 0 !== am ? am : 0)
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
          Rn(Cx, "scroll", this._updateScrollData, {
            capture: !0
          }), Rn(Cx, "scrollend", this._updateScrollData, {
            capture: !0
          }), Rn(Cx, "resize", this._updateScrollData)
        }
        scrollElement() {
          var mm;
          if (!this._scrollRoot) return null == Cx || null === (mm = Cx.document) || void 0 === mm ? void 0 : mm.documentElement;
          {
            const mm = tQ(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Qm of mm) {
              var xm;
              const mm = null == Cx || null === (xm = Cx.document) || void 0 === xm ? void 0 : xm.querySelector(Qm);
              if (mm) return mm
            }
          }
        }
        _scrollPosition(mm) {
          var xm, Qm;
          const am = "y" === mm ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const mm = this.scrollElement();
            return mm && mm[am] || 0
          }
          return Cx ? "y" === mm ? Cx.scrollY || Cx.pageYOffset || (null === (xm = Cx.document) || void 0 === xm || null === (xm = xm.documentElement) || void 0 === xm ? void 0 : xm.scrollTop) || 0 : Cx.scrollX || Cx.pageXOffset || (null === (Qm = Cx.document) || void 0 === Qm || null === (Qm = Qm.documentElement) || void 0 === Qm ? void 0 : Qm.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const jc = mm => av(null == mm ? void 0 : mm.config.mask_personal_data_properties, null == mm ? void 0 : mm.config.custom_personal_data_properties, null == mm ? void 0 : mm.config.disable_capture_url_hashes);
    var qc = class {
        constructor(mm, xm, Qm, am) {
          this._onSessionIdCallback = mm => {
            const xm = this._getStored();
            if (xm && xm.sessionId === mm) return;
            const Qm = {
              sessionId: mm,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [tx]: Qm
            })
          }, this._instance = mm, this._sessionIdManager = xm, this._persistence = Qm, this._sessionSourceParamGenerator = am || jc, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[tx]
        }
        getSetOnceProps() {
          var mm;
          const xm = null === (mm = this._getStored()) || void 0 === mm ? void 0 : mm.props;
          return xm ? "r" in xm ? Xv(xm, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: xm.referringDomain,
            $pathname: xm.initialPathName,
            utm_source: xm.utm_source,
            utm_campaign: xm.utm_campaign,
            utm_medium: xm.utm_medium,
            utm_content: xm.utm_content,
            utm_term: xm.utm_term
          } : {}
        }
        getSessionProps() {
          const mm = {};
          return pn(qn(this.getSetOnceProps()), ((xm, Qm) => {
            "$current_url" === Qm && (Qm = "url"), mm[`$session_entry_${bQ(Qm)}`] = xm
          })), mm
        }
      },
      zc = class {
        on(mm, xm) {
          return this._events[mm] || (this._events[mm] = []), this._events[mm].push(xm), () => {
            this._events[mm] = this._events[mm].filter((mm => mm !== xm))
          }
        }
        emit(mm, xm) {
          for (const Qm of this._events[mm] || []) Qm(xm);
          for (const Qm of this._events["*"] || []) Qm(mm, xm)
        }
        constructor() {
          this._events = {}
        }
      };
    const Lc = En("[SessionId]"),
      Cc = 864e5;
    var Rc = class {
      on(mm, xm) {
        return this._eventEmitter.on(mm, xm)
      }
      constructor(mm, xm, Qm) {
        var am;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new zc, this._sessionHasBeenIdleTooLong = (mm, xm) => !(!sQ(mm) || !sQ(xm)) && Math.abs(mm - xm) > this.sessionTimeoutMs, !mm.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === mm.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = mm.config, this._persistence = mm.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = xm || ng, this._windowIdGenerator = Qm || ng;
        const Xm = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * zQ(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Lc.createLogger("session_idle_timeout_seconds"), 1800), mm.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Xm + "_window_id", this._primary_window_exists_storage_key = "ph_" + Xm + "_primary_window_exists", this._canUseSessionStorage()) {
          const mm = Tg._parse(this._window_id_storage_key),
            xm = Tg._parse(this._primary_window_exists_storage_key);
          mm && !xm ? this._windowId = mm : Tg._remove(this._window_id_storage_key), Tg._set(this._primary_window_exists_storage_key, !0)
        }(null === (am = this._config.bootstrap) || void 0 === am ? void 0 : am.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(mm) {
        return kQ(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(mm), this._sessionId && mm(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((xm => xm !== mm))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Tg._is_supported()
      }
      _setWindowId(mm) {
        mm !== this._windowId && (this._windowId = mm, this._canUseSessionStorage() && Tg._set(this._window_id_storage_key, mm))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Tg._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(mm) {
        const xm = this._lastPersistedActivityTimestamp;
        return !TQ(xm) && !TQ(mm) && 5e3 > Math.abs(mm - xm)
      }
      _setSessionId(mm, xm, Qm) {
        const am = xm !== this._sessionActivityTimestamp,
          Xm = !(mm !== this._sessionId || Qm !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Qm, this._sessionActivityTimestamp = xm, this._sessionId = mm, Xm && !am || Xm && this._isActivityChangeBelowGranularity(xm) || (this._lastPersistedActivityTimestamp = xm, this._persistence.register({
          [Hm]: [xm, mm, Qm]
        }))
      }
      _useCrossTabRefreshHardening() {
        var mm;
        const xm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
        return sQ(xm) && xm > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Hm) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var mm;
        if (TQ(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, xm, Qm] = this._getSessionId();
        xm === this._sessionId && Qm === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Hm]: [this._sessionActivityTimestamp, null !== (mm = this._sessionId) && void 0 !== mm ? mm : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [mm] = this._getSessionId(), xm = sQ(mm) ? mm : 0, Qm = sQ(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(xm, Qm)
      }
      _isSessionIdleAfterCrossTabRefresh(mm) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(mm, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const mm = this._persistence.props[Hm];
        return tQ(mm) && 2 === mm.length && mm.push(mm[0]), mm || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Qm = (mm => {
              const xm = mm.replace(/-/g, "");
              if (32 !== xm.length) throw new Error("Not a valid UUID");
              if ("7" !== xm[12]) throw new Error("Not a UUIDv7");
              return parseInt(xm.substring(0, 12), 16)
            })(mm);
            return Qm > xm + 6e4 ? void Lc.error("Bootstrap sessionID cannot be in the future") : Qm
          } catch (mm) {
            return void Lc.error("Invalid sessionID in bootstrap", mm)
          }
        }(mm);
        return !kQ(Qm) && (xm ? this._pendingBootstrapSession = {
          sessionId: mm,
          sessionStartTimestamp: Qm
        } : this._setSessionId(mm, (new Date).getTime(), Qm), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Cx && (Cx.removeEventListener(Wx, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Tg._remove(this._primary_window_exists_storage_key)
        }, Rn(Cx, Wx, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const am = xm || (new Date).getTime(),
          Xm = this._sessionId;
        if (Qm) this._lastCookieSyncTimestamp = am;
        else if (TQ(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > am || am - this._lastCookieSyncTimestamp >= 1e3) {
          var Om, nm;
          null === (Om = (nm = this._persistence).syncCookieProperties) || void 0 === Om || Om.call(nm), this._lastCookieSyncTimestamp = am
        }
        let [, gm, Ym] = this._getSessionId();
        const cm = !kQ(Xm) && gm !== Xm,
          Km = this._freshestActivityTimestamp();
        let ym = this._getWindowId();
        const em = this._pendingBootstrapSession,
          Fm = !!em && (em.sessionStartTimestamp > am + 6e4 || am - em.sessionStartTimestamp > Cc),
          bm = em ? Fm : sQ(Ym) && Math.abs(am - Ym) > Cc;
        let Vm = !1,
          Dm = cm,
          um = !gm || !!em;
        const Pm = gm;
        let tm = !um && !mm && this._sessionHasBeenIdleTooLong(am, Km);
        if (tm && (tm = this._isSessionIdleAfterCrossTabRefresh(am), tm || Lc.info("cross-tab refresh kept the session alive", {
            sessionId: gm
          }), [, gm, Ym] = this._getSessionId(), tm || (um = !gm || !!em)), um || tm || bm) {
          Dm = !1;
          const mm = em && !Fm;
          gm = mm ? em.sessionId : this._sessionIdGenerator(), ym = this._windowIdGenerator(), Lc.info("new session ID assigned", {
            sessionId: gm,
            windowId: ym,
            bootstrapped: !!mm,
            changeReason: {
              noSessionId: um,
              activityTimeout: tm,
              sessionPastMaximumLength: bm
            }
          }), Ym = mm ? em.sessionStartTimestamp : am, this._pendingBootstrapSession = void 0, Vm = !0
        } else ym || (ym = this._windowIdGenerator(), Vm = !0), Dm = Dm || gm !== Pm, Dm && (Lc.info("adopted cross-tab session id", {
          sessionId: gm,
          windowId: ym
        }), Vm = !0);
        const Jm = sQ(Km) && mm && !bm ? Km : am,
          Am = sQ(Ym) ? Ym : (new Date).getTime();
        this._setWindowId(ym), this._setSessionId(gm, Jm, Am), mm || this._resetIdleTimer();
        const Zm = {
          noSessionId: um,
          activityTimeout: tm,
          sessionPastMaximumLength: bm,
          crossTabAdoption: Dm
        };
        return Vm && this._sessionIdChangedHandlers.forEach((mm => mm(gm, ym, Zm))), {
          sessionId: gm,
          windowId: ym,
          sessionStartTimestamp: Am,
          changeReason: Vm ? Zm : void 0,
          lastActivityTimestamp: Km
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
    const Hc = function(mm, xm) {
      if (!mm) return !1;
      const Qm = mm.userAgent;
      if (Qm && qQ(Qm, xm)) return !0;
      try {
        const Qm = null == mm ? void 0 : mm.userAgentData;
        if ((null == Qm ? void 0 : Qm.brands) && Qm.brands.some((mm => qQ(null == mm ? void 0 : mm.brand, xm)))) return !0
      } catch (mm) {}
      return !!mm.webdriver
    };

    function mK() {
      return (mK = iQ((function*() {
        const mm = null == Hx ? void 0 : Hx.userAgentData;
        if (null == mm ? void 0 : mm.getHighEntropyValues) try {
          const xm = yield mm.getHighEntropyValues(["model"]), Qm = null == xm ? void 0 : xm.model;
          return oQ(Qm) && Qm.length > 0 ? Qm : void 0
        } catch (mm) {
          return void In.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", mm)
        }
      }))).apply(this, arguments)
    }

    function xK(mm, xm) {
      let Qm = `$survey_${xm}/${mm.id}`;
      return mm.current_iteration && mm.current_iteration > 0 && (Qm = `$survey_${xm}/${mm.id}/${mm.current_iteration}`), Qm
    }

    function QK(mm) {
      var xm;
      return !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.events) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length)
    }
    const aK = (mm, xm) => {
        if (!(mm => {
            try {
              new RegExp(mm)
            } catch (mm) {
              return !1
            }
            return !0
          })(xm)) return !1;
        try {
          return new RegExp(xm).test(mm)
        } catch (mm) {
          return !1
        }
      },
      XK = mm => mm.toLowerCase(),
      OK = {
        exact: (mm, xm) => xm.some((xm => mm.some((mm => xm === mm)))),
        is_not: (mm, xm) => xm.every((xm => mm.every((mm => xm !== mm)))),
        regex: (mm, xm) => xm.some((xm => mm.some((mm => aK(xm, mm))))),
        not_regex: (mm, xm) => xm.every((xm => mm.every((mm => !aK(xm, mm))))),
        icontains: (mm, xm) => xm.map(XK).some((xm => mm.map(XK).some((mm => xm.includes(mm))))),
        not_icontains: (mm, xm) => xm.map(XK).every((xm => mm.map(XK).every((mm => !xm.includes(mm))))),
        gt: (mm, xm) => xm.some((xm => {
          const Qm = parseFloat(xm);
          return !isNaN(Qm) && mm.some((mm => Qm > parseFloat(mm)))
        })),
        lt: (mm, xm) => xm.some((xm => {
          const Qm = parseFloat(xm);
          return !isNaN(Qm) && mm.some((mm => Qm < parseFloat(mm)))
        }))
      };

    function nK(mm, xm) {
      return !mm || Object.entries(mm).every((mm => {
        let [Qm, am] = mm;
        const Xm = null == xm ? void 0 : xm[Qm];
        if (null == Xm) return !1;
        const Om = OK[am.operator];
        return !!Om && Om(am.values.map(String), [String(Xm)])
      }))
    }

    function gK(mm, xm, Qm) {
      return BY({
        distinct_id: mm,
        userPropertiesToSet: xm,
        userPropertiesToSetOnce: Qm
      })
    }
    const YK = "custom",
      vK = "i.posthog.com",
      cK = /^\/static\//,
      KK = ["/s/", "/e/", "/i/"];
    var yK = class {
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
        let xm = null === (mm = this.instance.config.ui_host) || void 0 === mm ? void 0 : mm.replace(/\/$/, "");
        return xm || (xm = this.apiHost.replace(`.${vK}`, ".posthog.com")), "https://app.posthog.com" === xm ? "https://us.posthog.com" : xm
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : YK), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(mm) {
        if (!cK.test(mm)) return;
        const xm = this.instance.config.asset_host;
        return "string" == typeof xm && xm.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(mm) {
        const xm = pY(mm);
        return xm ? xm.protocol + "//" + xm.host + xm.pathname : void 0
      }
      _prepareEndpoint(mm, xm, Qm) {
        if ("ui" === mm) return Qm;
        let am = Qm;
        const Xm = this.instance.config.rewriteRequestPath;
        if (Xm) {
          var Om;
          const mm = (null === (Om = pY(Qm)) || void 0 === Om ? void 0 : Om.href) || Qm;
          am = Xm(new URL(mm)).toString()
        }
        if (Xm && "api" === mm && KK.some((mm => 0 === xm.indexOf(mm)))) {
          const mm = this._urlKey(am);
          if (mm) {
            const xm = this.apiHost;
            let Qm = this._ingestionEndpoints;
            (null == Qm ? void 0 : Qm.apiHost) === xm && Qm.rewriteRequestPath === Xm || (Qm = {
              apiHost: xm,
              rewriteRequestPath: Xm,
              urls: new Set
            }, this._ingestionEndpoints = Qm), Qm.urls.add(mm)
          }
        }
        return am
      }
      isIngestionEndpoint(mm) {
        const xm = this._ingestionEndpoints,
          Qm = this._urlKey(mm);
        return (null == xm ? void 0 : xm.apiHost) === this.apiHost && xm.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Qm && xm.urls.has(Qm)
      }
      endpointFor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (xm && (xm = "/" === xm[0] ? xm : `/${xm}`), "ui" === mm) return this._prepareEndpoint(mm, xm, this.uiHost + xm);
        if ("flags" === mm) return this._prepareEndpoint(mm, xm, this.flagsApiHost + xm);
        if ("assets" === mm) {
          const Qm = this._staticAssetHostOverride(xm);
          if (Qm) return this._prepareEndpoint(mm, xm, `${Qm}${xm}`)
        }
        if (this.region === YK) return this._prepareEndpoint(mm, xm, this.apiHost + xm);
        const Qm = vK + xm;
        switch (mm) {
          case "assets":
            return this._prepareEndpoint(mm, xm, `https://${this.region}-assets.${Qm}`);
          case "api":
            return this._prepareEndpoint(mm, xm, `https://${this.region}.${Qm}`)
        }
      }
    };
    const eK = En("[Surveys]"),
      FK = mm => {
        try {
          const xm = (mm => ((mm, xm) => `seenSurvey_${function(mm){return mm.current_iteration&&mm.current_iteration>0?`${mm.id}_${mm.current_iteration}`:mm.id}(xm)}`)(0, mm))(mm);
          if (localStorage.getItem(xm)) return;
          localStorage.setItem(xm, "true")
        } catch (mm) {
          eK.error("Failed to persist survey seen state", mm)
        }
      },
      bK = [Av, kv, Zv],
      VK = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Gv
      },
      DK = En("[PostHog ExternalIntegrations]"),
      uK = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var PK = class {
      constructor(mm) {
        this._instance = mm
      }
      _loadScript(mm, xm) {
        var Qm, am;
        null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, mm, (mm => {
          if (mm) return DK.error("failed to load script", mm);
          xm()
        }))
      }
      startIfEnabledOrStop() {
        var mm;
        for (const [Xm, Om] of Object.entries(null !== (mm = this._instance.config.integrations) && void 0 !== mm ? mm : {})) {
          var xm, Qm, am;
          Om && !(null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.integrations) || void 0 === xm ? void 0 : xm[Xm]) && this._loadScript(uK[Xm], (() => {
            var mm;
            null === (mm = YQ.__PosthogExtensions__) || void 0 === mm || null === (mm = mm.integrations) || void 0 === mm || null === (mm = mm[Xm]) || void 0 === mm || mm.start(this._instance)
          })), !Om && (null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (Qm = Qm.integrations) || void 0 === Qm ? void 0 : Qm[Xm]) && (null === (am = YQ.__PosthogExtensions__) || void 0 === am || null === (am = am.integrations) || void 0 === am || null === (am = am[Xm]) || void 0 === am || am.stop())
        }
      }
    };
    const tK = "autocapture",
      JK = "featureFlags",
      AK = "logs",
      ZK = "surveys";
    var kK = class {
        constructor(mm) {
          this._instance = mm
        }
        initialize() {}
        get(mm) {
          const xm = this._instance.persistence;
          if ("string" == typeof mm) return null == xm ? void 0 : xm.get_property(mm);
          const Qm = {};
          for (const am of mm) {
            const mm = null == xm ? void 0 : xm.get_property(am);
            kQ(mm) || (Qm[am] = mm)
          }
          return Qm
        }
        set(mm, xm) {
          var Qm;
          null === (Qm = this._instance.persistence) || void 0 === Qm || Qm.register("string" == typeof mm ? {
            [mm]: xm
          } : mm)
        }
        remove(mm) {
          var xm;
          null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister(mm)
        }
      },
      oK = class {
        constructor(mm) {
          this.instance = mm, this._logger = In, this.kv = new kK(mm), this.onEvent = mm => hv(this.instance._addCaptureHook(((xm, Qm) => {
            if (Qm) try {
              mm({
                event: xm,
                properties: Qm.properties
              })
            } catch (mm) {
              this._logger.error("Browser extension event listener failed", mm)
            }
          }))), this.onRemoteConfig = mm => {
            const xm = xm => {
                try {
                  mm(xm)
                } catch (mm) {
                  this._logger.error("Browser extension remote config listener failed", mm)
                }
              },
              Qm = this.instance._internalEventEmitter.on("extensionsRemoteConfig", xm);
            return this.instance._lastRemoteConfig && xm(this.instance._lastRemoteConfig), hv(Qm)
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
          const mm = this.instance.get_property(om);
          return "string" == typeof mm ? mm : void 0
        }
        get library() {
          return {
            name: Om.LIB_NAME,
            version: Om.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var mm, xm;
          return null !== (mm = null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.get_initial_props()) && void 0 !== mm ? mm : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var mm, xm, Qm, am, Xm;
            const Om = null === (mm = this.instance.sessionManager) || void 0 === mm ? void 0 : mm.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (xm = null == Om ? void 0 : Om.sessionId) && void 0 !== xm ? xm : "",
              windowId: null !== (Qm = null == Om ? void 0 : Om.windowId) && void 0 !== Qm ? Qm : "",
              sessionStartTimestamp: null !== (am = null == Om ? void 0 : Om.sessionStartTimestamp) && void 0 !== am ? am : 0,
              lastActivityTimestamp: null !== (Xm = null == Om ? void 0 : Om.lastActivityTimestamp) && void 0 !== Xm ? Xm : 0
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
          return JQ(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(mm) {
          let xm;
          switch (mm) {
            case JK:
            case "featureFlagsCommon":
              xm = this.instance.featureFlags;
              break;
            case AK:
              xm = this.instance.logs;
              break;
            case ZK:
              xm = this.instance.surveys;
              break;
            case tK:
              xm = this.instance.autocapture
          }
          return xm
        }
        capture(mm, xm, Qm) {
          Qm ? this.instance.capture(mm, xm, {
            timestamp: Qm.timestamp,
            uuid: Qm.uuid,
            $set: Qm.set,
            $set_once: Qm.setOnce
          }) : this.instance.capture(mm, xm)
        }
        registerDynamicEventProperties(mm) {
          return hv(this.instance._registerExtensionEventProperties(mm))
        }
        sendRequest(mm) {
          var xm = this;
          return iQ((function*(mm) {
            let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var am;
            const Xm = null !== (am = Qm.target) && void 0 !== am ? am : "api",
              Om = xm.instance.requestRouter.endpointFor(Xm, mm),
              nm = "api" === Xm && "/i/v1/logs" === mm,
              gm = {
                method: Qm.method,
                url: Qm.query ? Sc(Om, Qm.query) : Om,
                data: Qm.body,
                headers: Qm.headers,
                timeout: Qm.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Qm.transport,
                compression: Qm.compression,
                compressionFallback: "flags" === Qm.target && "best-available" === Qm.compression ? cQ.Base64 : void 0,
                timestampMode: Qm.sentAt
              };
            return nm && (gm.batchKey = "logs"), "sendBeacon" === Qm.transport ? (xm.instance._send_request(gm), {
              statusCode: 202
            }) : new Promise((mm => {
              gm.callback = mm, xm.instance._send_request(gm)
            }))
          })).apply(this, arguments)
        }
      };
    const SK = {};
    let TK = 0;
    const rK = () => {},
      dK = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      sK = "Surveys module not available",
      GK = "sanitize_properties is deprecated. Use before_send instead",
      fK = "Invalid value for property_denylist config: ",
      hK = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      UK = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      NK = mm => "$" === mm.charAt(0) && !eQ(UK, mm),
      wK = /^[A-Za-z0-9_-]{1,400}$/,
      IK = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      EK = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      BK = ["token", "distinct_id", Tx],
      pK = "posthog",
      lK = mm => {
        const xm = {};
        return mm && "unset" !== mm ? ("2025-11-30" > mm || (xm.strictMinimumDuration = !0), "2026-05-30" > mm || (xm.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > mm || (xm.streamNetworkBody = !0), "2026-08-30" > mm || (xm.captureJsonLd = !0), xm) : xm
      },
      MK = mm => {
        var xm;
        return PX({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Cn(null == mQ ? void 0 : mQ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: rK,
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
          debug: xQ && oQ(null == xQ ? void 0 : xQ.search) && -1 !== xQ.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Cx || null === (xm = Cx.location) || void 0 === xm ? void 0 : xm.protocol),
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
            In.error("Bad HTTP status: " + mm.statusCode + " " + mm.text)
          },
          get_device_id: mm => mm,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: ix,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: rK
        }, (mm => ({
          rageclick: mm && mm >= "2026-05-30" ? {
            content_ignorelist: zg,
            ignore_text_selection: !0
          } : !mm || "2025-11-30" > mm || {
            content_ignorelist: !0
          },
          capture_pageview: !mm || "2025-05-24" > mm || "history_change",
          session_recording: lK(mm),
          external_scripts_inject_target: mm && mm >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: mm && mm >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: mm && mm >= "2026-05-30" ? 250 : 0,
          split_storage: !(!mm || "2026-05-30" > mm),
          detect_google_search_app: !(!mm || "2026-05-30" > mm),
          disable_capture_url_hashes: !(!mm || "2026-06-25" > mm),
          cookieWinsOnConflict: !(!mm || "unset" === mm || "2026-08-29" > mm)
        }))(mm))
      },
      iK = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      WK = mm => {
        const xm = {};
        for (const [Xm, Om] of iK) kQ(mm[Xm]) || (xm[Om] = mm[Xm]);
        const Qm = Mn({}, xm, mm),
          am = mm.__preview_external_dependency_versioned_paths;
        return kQ(am) || (kQ(mm.strict_script_versioning) && (Qm.strict_script_versioning = !!am), oQ(am) && kQ(mm.asset_host) && (Qm.asset_host = am)), tQ(mm.property_blacklist) && (kQ(mm.property_denylist) ? Qm.property_denylist = mm.property_blacklist : tQ(mm.property_denylist) ? Qm.property_denylist = [...mm.property_blacklist, ...mm.property_denylist] : In.error(fK + mm.property_denylist)), Qm
      };
    var jK = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(mm) {
          In.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = mm
        }
      },
      qK = class mm {
        _removeExtension(mm) {
          if (!mm) return;
          const xm = this._extensions.indexOf(mm); - 1 !== xm && this._extensions.splice(xm, 1)
        }
        _replaceExtension(mm, xm) {
          var Qm;
          return this._removeExtension(mm), this._extensions.push(xm), null === (Qm = xm.initialize) || void 0 === Qm || Qm.call(xm), xm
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
          let xm, Qm, am;
          mm ? (xm = `persistence is set to '${this.config.persistence}'`, Qm = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", am = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (xm = "persistence is disabled (disable_persistence is true)", Qm = "on every page load", am = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${xm} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Qm}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${am}`)
        }
        _syncCookielessIdentity() {
          const mm = this.persistence;
          if (!mm || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || mm.load(!0);
          const xm = this.get_distinct_id();
          if (!xm || "$posthog_cookieless" === xm) {
            const xm = this.config.get_device_id(ng());
            this.register({
              distinct_id: xm,
              $device_id: xm
            }), mm.set_property(Px, lx)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var mm, xm;
          return null !== (mm = null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.hasLoadedFlags) && void 0 !== mm && mm
        }
        get flagsEndpointWasHit() {
          var mm, xm;
          return null !== (mm = null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.hasLoadedFlags) && void 0 !== mm && mm
        }
        constructor() {
          var xm;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new jK, this._personProcessingSetOncePropertiesSent = !1, this.version = Om.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new zc, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = MK(), this.SentryIntegration = dY, this.sentryIntegration = mm => function(mm, xm) {
            const Qm = rY(mm, xm);
            return {
              name: TY,
              processEvent: mm => Qm(mm)
            }
          }(this, mm), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Wc(this), this.pageViewManager = new sY(this), this.rateLimiter = new Ev(this), this.requestRouter = new yK(this), this.consent = new rg(this), this.externalIntegrations = new PK(this);
          const Qm = null !== (xm = mm.__defaultExtensionClasses) && void 0 !== xm ? xm : {};
          this.featureFlags = Qm.featureFlags && new Qm.featureFlags(this), this.toolbar = Qm.toolbar && new Qm.toolbar(this), this.surveys = Qm.surveys && new Qm.surveys(this), this.conversations = Qm.conversations && new Qm.conversations(this), this.logs = Qm.logs && new Qm.logs(this), this.metrics = Qm.metrics && new Qm.metrics(this), this.experiments = Qm.experiments && new Qm.experiments(this), this.exceptions = Qm.exceptions && new Qm.exceptions(this), this.people = {
            set: (mm, xm, Qm) => {
              const am = oQ(mm) ? {
                [mm]: xm
              } : mm;
              this.setPersonProperties(am), null == Qm || Qm({})
            },
            set_once: (mm, xm, Qm) => {
              const am = oQ(mm) ? {
                [mm]: xm
              } : mm;
              this.setPersonProperties(void 0, am), null == Qm || Qm({})
            }
          }, this.on("eventCaptured", (mm => In.info(`send "${null==mm?void 0:mm.event}"`, mm)))
        }
        init(xm, Qm, am) {
          if (am && am !== pK) {
            var Xm;
            const Om = null !== (Xm = SK[am]) && void 0 !== Xm ? Xm : new mm;
            return Om._init(xm, Qm, am), SK[am] = Om, SK[pK][am] = Om, Om
          }
          return this._init(xm, Qm, am)
        }
        _init(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          var am, Xm, nm;
          const gm = oQ(mm) ? mm.trim() : "";
          if (!gm) return In.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Ym;
          if (this.__loaded) return gm !== (null === (Ym = this.config) || void 0 === Ym ? void 0 : Ym.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${gm}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = MK(xm.defaults), xm.debug = this._checkLocalStorageForDebug(xm.debug), this._originalUserConfig = xm, this._triggered_notifs = [], xm.person_profiles ? this._initialPersonProfilesConfig = xm.person_profiles : xm.process_person && (this._initialPersonProfilesConfig = xm.process_person);
          const cm = MK(xm.defaults),
            Km = WK(xm),
            ym = Mn({}, cm, Km, {
              name: Qm,
              token: gm
            });
          AQ(cm.rageclick) && AQ(Km.rageclick) && (ym.rageclick = Mn({}, cm.rageclick, Km.rageclick)), AQ(cm.session_recording) && AQ(Km.session_recording) && (ym.session_recording = Mn({}, cm.session_recording, Km.session_recording)), this.set_config(ym), this.config.on_xhr_error && In.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = xm.disable_compression ? void 0 : Pv.GZipJS;
          const em = this._is_persistence_disabled(),
            Fm = !this._inCookielessMode();
          if (this.persistence = new uv(this.config, em, !0, Fm), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new uv(PX(PX({}, this.config), {}, {
              persistence: "sessionStorage"
            }), em, !1, Fm), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !em && Tg._is_supported()) {
            const mm = Tg._parse(this._sessionRegisteredPropertiesStorageKey);
            tQ(mm) && mm.forEach((mm => {
              oQ(mm) && this._sessionRegisteredPropKeys.add(mm)
            }))
          } else Tg._remove(this._sessionRegisteredPropertiesStorageKey);
          const bm = PX({}, this.persistence.props),
            Vm = PX({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new lc(((mm, xm) => this._send_retriable_request(mm, xm)), this.config.request_queue_config), this._retryQueue = new ic(this), this.__request_queue = [];
          const Dm = this._inCookielessMode();
          Dm || (this.sessionManager = new Rc(this), this.sessionPropsManager = new qc(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((mm, xm, Qm) => {
            ((null == Qm ? void 0 : Qm.activityTimeout) || (null == Qm ? void 0 : Qm.sessionPastMaximumLength) || (null == Qm ? void 0 : Qm.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (In.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Dm)
          }), 0)) : (In.info("Initializing extensions synchronously"), this._initExtensions(Dm)), Om.DEBUG = Om.DEBUG || this.config.debug, Om.DEBUG && In.info("Starting in debug mode", {
            this: this,
            config: xm,
            thisC: PX({}, this.config),
            p: bm,
            s: Vm
          }), this.config.identity_distinct_id && !(null === (am = xm.bootstrap) || void 0 === am ? void 0 : am.distinctID) && (xm.bootstrap = PX(PX({}, xm.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const um = null === (Xm = xm.bootstrap) || void 0 === Xm ? void 0 : Xm.distinctID;
          if (this._hasStableInitialDistinctId = !!um && !SQ(um), null === (nm = xm.bootstrap) || void 0 === nm ? void 0 : nm.distinctID) {
            const mm = xm.bootstrap.distinctID,
              Qm = this.get_distinct_id(),
              am = this.persistence.get_property(Px);
            if (xm.bootstrap.isIdentifiedID && null != Qm && Qm !== mm && "anonymous" === am) this.identify(mm);
            else if (xm.bootstrap.isIdentifiedID && null != Qm && Qm !== mm && "identified" === am) In.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Qm = this.config.get_device_id(ng()),
                am = xm.bootstrap.isIdentifiedID ? Qm : mm;
              this.persistence.set_property(Px, xm.bootstrap.isIdentifiedID ? Mx : lx), this.register({
                distinct_id: mm,
                $device_id: am
              })
            }
          }
          if (Dm) this.register_once({
            distinct_id: Sx,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const mm = this.config.get_device_id(ng());
            this.register_once({
              distinct_id: mm,
              $device_id: mm
            }, ""), this.persistence.set_property(Px, lx)
          }
          return Rn(Cx, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Rn(Cx, "pageshow", (() => {
            var mm;
            this._isPageUnloading = !1, this._isShutdown || null === (mm = this._retryQueue) || void 0 === mm || mm.resume()
          })), xm.segment ? SY(this, (() => this._loaded())) : this._loaded(), JQ(this.config._onCapture) && this.config._onCapture !== rK && (In.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (mm => this.config._onCapture(mm.event, mm)))), this.config.ip && In.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return mK.apply(this, arguments)
          }().then((mm => {
            mm && this.register({
              [Sm]: mm
            })
          })).catch(rK), this
        }
        _isSharedExtension(mm) {
          const xm = mm;
          return oQ(xm.name) && JQ(xm.setup)
        }
        _enrollExtension(mm, xm) {
          var Qm = this;
          this._isSharedExtension(mm) ? xm.push(iQ((function*() {
            try {
              yield mm.setup(Qm._getBrowserClientAdapter())
            } catch (Qm) {
              In.error(`Failed to set up extension "${mm.name}"`, Qm);
              try {
                var xm;
                yield null === (xm = mm.dispose) || void 0 === xm ? void 0 : xm.call(mm)
              } catch (xm) {
                In.error(`Failed to dispose extension "${mm.name}"`, xm)
              }
            }
          }))) : this._extensions.push(mm)
        }
        _enrollFeatureFlags() {
          var xm, Qm, am, Xm = this;
          const Om = null !== (xm = null === (Qm = this.config.__extensionClasses) || void 0 === Qm ? void 0 : Qm.featureFlags) && void 0 !== xm ? xm : null === (am = mm.__defaultExtensionClasses) || void 0 === am ? void 0 : am.featureFlags;
          var nm, gm, Ym;
          if (Om)
            if (this.featureFlags && this.featureFlags instanceof Om || (null === (nm = this._featureFlagsReloadingUnsubscribe) || void 0 === nm || nm.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Om(this)), JQ(this.featureFlags.onReloading) && JQ(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const mm = this.featureFlags;
                iQ((function*() {
                  try {
                    yield mm.setup(Xm._getBrowserClientAdapter())
                  } catch (xm) {
                    In.error("Failed to set up feature flags", xm);
                    const am = Xm._featureFlagsReloadingUnsubscribe;
                    Xm._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == am || am()
                    } catch (mm) {
                      In.error("Failed to unsubscribe feature flag reloading", mm)
                    }
                    try {
                      yield mm.dispose()
                    } catch (mm) {
                      In.error("Failed to dispose feature flags", mm)
                    }
                  }
                }))()
              }
            } else null === (gm = (Ym = this.featureFlags).initialize) || void 0 === gm || gm.call(Ym)
        }
        _initExtensions(xm) {
          const Qm = performance.now(),
            am = PX(PX({}, mm.__defaultExtensionClasses), this.config.__extensionClasses),
            Xm = [];
          var Om, nm, gm, Ym, cm, Km, ym, em;
          am.exceptions && this._extensions.push(this.exceptions = null !== (Om = this.exceptions) && void 0 !== Om ? Om : new am.exceptions(this)), am.historyAutocapture && this._extensions.push(this.historyAutocapture = new am.historyAutocapture(this)), am.tracingHeaders && this._extensions.push(this.tracingHeaders = new am.tracingHeaders(this)), am.siteApps && this._extensions.push(this.siteApps = new am.siteApps(this)), am.sessionRecording && !xm && this._extensions.push(this.sessionRecording = new am.sessionRecording(this)), this.config.disable_scroll_properties || Xm.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), am.autocapture && this._enrollExtension(this.autocapture = new am.autocapture(this), Xm), am.surveys && this._enrollExtension(this.surveys = null !== (nm = this.surveys) && void 0 !== nm ? nm : new am.surveys(this), Xm), am.logs && this._enrollExtension(this.logs = null !== (gm = this.logs) && void 0 !== gm ? gm : new am.logs(this), Xm), am.metrics && this._extensions.push(this.metrics = null !== (Ym = this.metrics) && void 0 !== Ym ? Ym : new am.metrics(this)), am.conversations && this._extensions.push(this.conversations = null !== (cm = this.conversations) && void 0 !== cm ? cm : new am.conversations(this)), am.productTours && this._extensions.push(this.productTours = new am.productTours(this)), am.heatmaps && this._extensions.push(this.heatmaps = new am.heatmaps(this)), am.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new am.webVitalsAutocapture(this)), am.exceptionObserver && this._extensions.push(this.exceptionObserver = new am.exceptionObserver(this)), am.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new am.deadClicksAutocapture(this, ZY)), am.toolbar && this._extensions.push(this.toolbar = null !== (Km = this.toolbar) && void 0 !== Km ? Km : new am.toolbar(this)), am.experiments && this._extensions.push(this.experiments = null !== (ym = this.experiments) && void 0 !== ym ? ym : new am.experiments(this)), am.webMCP && this._extensions.push(this.webMCP = null !== (em = this.webMCP) && void 0 !== em ? em : new am.webMCP(this)), this._extensions.forEach((mm => {
            mm.initialize && Xm.push((() => {
              var xm;
              null === (xm = mm.initialize) || void 0 === xm || xm.call(mm)
            }))
          })), Xm.push((() => {
            if (this._pendingRemoteConfig) {
              const mm = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((xm => {
                var Qm;
                return null === (Qm = xm.onRemoteConfig) || void 0 === Qm ? void 0 : Qm.call(xm, mm)
              }))
            }
          })), this._processInitTaskQueue(Xm, Qm)
        }
        _processInitTaskQueue(mm, xm) {
          for (; mm.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - xm >= 30 && mm.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(mm, xm)
            }), 0));
            const Qm = mm.shift();
            if (Qm) try {
              Qm()
            } catch (mm) {
              In.error("Error initializing extension:", mm)
            }
          }
          const Qm = Math.round(performance.now() - xm);
          this.register_for_session({
            [rx]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [dx]: Qm
          }), this.config.__preview_deferred_init_extensions && In.info(`PostHog extensions initialized (${Qm}ms)`)
        }
        _onRemoteConfig(mm) {
          if (!mQ || !mQ.body) return In.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(mm)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = mm), this._lastRemoteConfig = mm, this.compression = void 0, mm.ok) {
            var xm;
            const Qm = mm.config;
            Qm.supportedCompression && !this.config.disable_compression && (this.compression = eQ(Qm.supportedCompression, Pv.GZipJS) ? Pv.GZipJS : eQ(Qm.supportedCompression, Pv.Base64) ? Pv.Base64 : void 0), (null === (xm = Qm.analytics) || void 0 === xm ? void 0 : xm.endpoint) && (this.analyticsDefaultEndpoint = Qm.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : ix
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", mm), this._extensions.forEach((xm => {
            var Qm;
            return null === (Qm = xm.onRemoteConfig) || void 0 === Qm ? void 0 : Qm.call(xm, mm)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (mm) {
            In.critical("`loaded` function failed", mm)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == xQ ? void 0 : xQ.hostname)) {
            const mm = xQ.hostname,
              xm = this.config.internal_or_test_user_hostname;
            ("string" == typeof xm ? mm === xm : xm.test(mm)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new pv(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var mm;
          this.is_capturing() && this.config.request_batching && (null === (mm = this._requestQueue) || void 0 === mm || mm.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Bn(this.__request_queue, (mm => this._send_retriable_request(mm))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var mm, xm, Qm, am, Xm, Om;
          this._isPageUnloading = !0, null === (mm = this.surveys) || void 0 === mm || null === (xm = mm.handlePageUnload) || void 0 === xm || xm.call(mm), null === (Qm = this.metrics) || void 0 === Qm || Qm.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(qx), null === (am = this.logs) || void 0 === am || am.flushLogs("sendBeacon"), null === (Xm = this._requestQueue) || void 0 === Xm || Xm.unload(), null === (Om = this._retryQueue) || void 0 === Om || Om.unload()) : this._shouldCapturePageleave() && this.capture(qx, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(mm) {
          pc(this, mm)
        }
        _send_retriable_request(mm, xm) {
          this._retryQueue ? this._retryQueue.retriableRequest(mm, xm) : this._send_request(xm ? PX(PX({}, mm), {}, {
            transport: xm
          }) : mm)
        }
        _execute_array(mm) {
          TK++;
          try {
            let xm;
            const Qm = [],
              am = [],
              Xm = [];
            Bn(mm, (mm => {
              if (mm)
                if (xm = mm[0], tQ(xm)) Xm.push(mm);
                else if (JQ(mm)) try {
                mm.call(this)
              } catch (xm) {
                In.error("Error executing queued PostHog call", mm, xm)
              } else tQ(mm) && "alias" === xm ? Qm.push(mm) : tQ(mm) && -1 !== xm.indexOf("capture") && JQ(this[xm]) ? Xm.push(mm) : am.push(mm)
            }));
            const Om = function(mm, xm) {
              Bn(mm, (function(mm) {
                try {
                  if (tQ(mm[0])) {
                    let Qm = xm;
                    pn(mm, (function(mm) {
                      Qm = Qm[mm[0]].apply(Qm, mm.slice(1))
                    }))
                  } else xm[mm[0]].apply(xm, mm.slice(1))
                } catch (xm) {
                  In.error("Error executing queued PostHog call", mm, xm)
                }
              }))
            };
            Om(Qm, this), Om(am, this), Om(Xm, this)
          } finally {
            TK--
          }
        }
        push(xm) {
          if (TK > 0 && tQ(xm) && oQ(xm[0])) {
            const Qm = mm.prototype[xm[0]];
            JQ(Qm) && Qm.apply(this, xm.slice(1))
          } else this._execute_array([xm])
        }
        get _facebookClickIdChannel() {
          return {
            property: dm,
            persistenceKey: sm,
            cookieName: "_fbc",
            pattern: IK,
            register: (mm, xm) => {
              var Qm;
              return null === (Qm = this.persistence) || void 0 === Qm ? void 0 : Qm.register({
                [sm]: {
                  value: mm,
                  delivered: xm
                }
              })
            },
            unregister: () => {
              var mm;
              return null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.unregister(sm)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Gm,
            persistenceKey: fm,
            cookieName: "_fbp",
            pattern: EK,
            register: (mm, xm) => {
              var Qm;
              return null === (Qm = this.persistence) || void 0 === Qm ? void 0 : Qm.register({
                [fm]: {
                  value: mm,
                  delivered: xm
                }
              })
            },
            unregister: () => {
              var mm;
              return null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.unregister(fm)
            }
          }
        }
        _getPersistedMetaIdentifier(mm) {
          var xm;
          const Qm = null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.get_property(mm.persistenceKey);
          return oQ(Qm) && mm.pattern.test(Qm) ? {
            value: Qm,
            delivered: !1
          } : AQ(Qm) && oQ(Qm.value) && mm.pattern.test(Qm.value) ? {
            value: Qm.value,
            delivered: !0 === Qm.delivered
          } : void 0
        }
        _storeMetaIdentifier(mm, xm, Qm) {
          return xm === (null == Qm ? void 0 : Qm.value) ? {
            value: xm,
            pending: !Qm.delivered
          } : (mm.register(xm, !1), {
            value: xm,
            pending: !0
          })
        }
        _readMetaCookie(mm) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const xm = mg(mm.cookieName);
          return oQ(xm) && mm.pattern.test(xm) ? xm : void 0
        }
        _updateFacebookClickId(mm, xm, Qm, am) {
          if (!this.persistence) return;
          const Xm = this._facebookClickIdChannel;
          this.persistence.refreshKey(Xm.persistenceKey);
          const Om = this._getPersistedMetaIdentifier(Xm);
          if (am) return void Xm.unregister();
          if (Qm) return oQ(xm) && IK.test(xm) ? this._storeMetaIdentifier(Xm, xm, Om) : void Xm.unregister();
          const nm = oQ(mm) && wK.test(mm) ? mm : void 0,
            gm = this._readMetaCookie(Xm);
          return gm && ((mm, xm, Qm) => {
            const am = mm.split(".");
            if (xm) return am[3] === xm;
            if (!Qm) return !0;
            const Xm = Qm.value.split(".");
            return am[3] === Xm[3] || Number(am[2]) > Number(Xm[2])
          })(gm, nm, Om) ? this._storeMetaIdentifier(Xm, gm, Om) : nm ? (null == Om ? void 0 : Om.value.split(".")[3]) === nm ? {
            value: Om.value,
            pending: !Om.delivered
          } : this._storeMetaIdentifier(Xm, `fb.1.${Date.now()}.${nm}`, Om) : Om ? {
            value: Om.value,
            pending: !Om.delivered
          } : void 0
        }
        _updateFacebookBrowserId(mm, xm, Qm) {
          if (!this.persistence) return;
          const am = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(am.persistenceKey);
          const Xm = this._getPersistedMetaIdentifier(am);
          if (Qm) return void am.unregister();
          if (xm) return oQ(mm) && EK.test(mm) ? this._storeMetaIdentifier(am, mm, Xm) : void am.unregister();
          const Om = this._readMetaCookie(am);
          return Om ? this._storeMetaIdentifier(am, Om, Xm) : Xm ? {
            value: Xm.value,
            pending: !Xm.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(mm, xm) {
          if (!this.persistence) return;
          this.persistence.refreshKey(mm.persistenceKey);
          const Qm = this._getPersistedMetaIdentifier(mm);
          (null == Qm ? void 0 : Qm.value) !== xm || Qm.delivered || mm.register(xm, !0)
        }
        capture(mm, xm, Qm) {
          var am, Xm;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void In.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (kQ(mm) || !oQ(mm)) return void In.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === mm && this._inCookielessMode()) return;
          const Om = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Om && !this.config.__preview_capture_bot_pageviews) return;
          const nm = (null == Qm ? void 0 : Qm.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == nm ? void 0 : nm.isRateLimited) return void In.critical("This capture call is ignored due to client rate limiting.");
          let gm;
          (null == xm ? void 0 : xm.$current_url) && !oQ(null == xm ? void 0 : xm.$current_url) && (In.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == xm || delete xm.$current_url), "$exception" !== mm || (null == Qm ? void 0 : Qm._originatedFromCaptureException) || In.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (gm = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Ym = new Date,
            cm = (null == Qm ? void 0 : Qm.timestamp) || Ym,
            Km = vX(null == Qm ? void 0 : Qm.uuid, ng);
          let ym = {
            uuid: Km,
            event: mm,
            properties: this.calculateEventProperties(mm, xm || {}, cm, Km)
          };
          "$pageview" === mm && this.config.__preview_capture_bot_pageviews && Om && (ym.event = "$bot_pageview", ym.properties.$browser_type = "bot"), nm && (ym.properties.$lib_rate_limit_remaining_tokens = nm.remainingTokens);
          const em = "$feature_flag_called" === mm && !1 === ym.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Qm ? void 0 : Qm.$set) && !em && (ym.$set = null == Qm ? void 0 : Qm.$set);
          const Fm = AQ(null == xm ? void 0 : xm.$set) ? xm.$set : void 0,
            bm = tQ(null == xm ? void 0 : xm.$unset) ? xm.$unset : [],
            Vm = (null == Qm ? void 0 : Qm.$unset) || [],
            Dm = mm => {
              var xm;
              const am = !!(null == Qm ? void 0 : Qm.$set) && mm in Qm.$set;
              return {
                hasProvided: am || !!Fm && mm in Fm,
                provided: am ? null == Qm || null === (xm = Qm.$set) || void 0 === xm ? void 0 : xm[mm] : null == Fm ? void 0 : Fm[mm],
                unset: -1 !== bm.indexOf(mm) || -1 !== Vm.indexOf(mm)
              }
            },
            um = Dm(dm),
            Pm = Dm(Gm),
            tm = [{
              channel: this._facebookClickIdChannel,
              hasProvided: um.hasProvided,
              update: this._updateFacebookClickId(null == gm ? void 0 : gm.fbclid, um.provided, um.hasProvided, um.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Pm.hasProvided,
              update: this._updateFacebookBrowserId(Pm.provided, Pm.hasProvided, Pm.unset)
            }];
          for (const {
              channel: dm,
              hasProvided: Gm,
              update: fm
            }
            of tm) fm && !0 === ym.properties.$process_person_profile && fm.pending && !Gm && !em && (ym.$set = PX({
            [dm.property]: fm.value
          }, ym.$set));
          const Jm = null == Qm ? void 0 : Qm.$unset;
          Jm && (ym.$unset = Jm);
          const Am = em ? void 0 : this._calculate_set_once_properties(null == Qm ? void 0 : Qm.$set_once, mm !== Lx, mm === zx);
          if (Am && (ym.$set_once = Am), (null == Qm ? void 0 : Qm._noTruncate) || (Zm = this.config.properties_string_max_length, ym = function(mm, xm) {
              const Qm = new Set;
              return function mm(am, Xm) {
                if (am !== Object(am)) return xm ? xm(am) : am;
                if (Qm.has(am)) return;
                let Om;
                if (Qm.add(am), tQ(am)) Om = [], Bn(am, (xm => {
                  Om.push(mm(xm))
                }));
                else {
                  const xm = {};
                  pn(wQ(am) ? zn(am) : am, ((am, Xm) => {
                    Qm.has(am) || (xm[Xm] = mm(am, Xm))
                  })), Om = xm
                }
                return Om
              }(mm)
            }(ym, (mm => oQ(mm) ? mm.slice(0, Zm) : mm))), ym.timestamp = cm, kQ(null == Qm ? void 0 : Qm.timestamp) || (ym.properties.$event_time_override_provided = !0, ym.properties.$event_time_override_system_time = Ym), em && (ym.properties = function(mm) {
              let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Qm = {},
                am = xm => {
                  void 0 !== mm[xm] && (Qm[xm] = mm[xm])
                };
              return VO.forEach(am), xm.forEach(am), Qm
            }(ym.properties, BK)), mm === Sv || mm === Tv) {
            const Qm = null == xm ? void 0 : xm[rv],
              am = null == xm ? void 0 : xm[dv];
            FK({
              id: Qm,
              current_iteration: am
            }), ym.$set = PX(PX({}, ym.$set), {}, {
              [xK({
                id: Qm,
                current_iteration: am
              }, mm === Tv ? "responded" : "dismissed")]: !0
            })
          } else mm === ov && (ym.$set = PX(PX({}, ym.$set), {}, {
            [sv]: (new Date).toISOString()
          }));
          var Zm;
          if (mm === Uv) {
            const mm = null == xm ? void 0 : xm[wv];
            mm && (ym.$set = PX(PX({}, ym.$set), {}, {
              [`${Nv}/${mm}`]: (new Date).toISOString()
            }))
          }
          const km = PX(PX({}, ym.properties.$set), ym.$set);
          if (ZQ(km) || this.setPersonPropertiesForFlags(km), !rQ(this.config.before_send)) {
            const mm = this._runBeforeSend(ym);
            if (!mm) return;
            ym = mm, ym.uuid = vX(ym.uuid, ng)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && NK(mm) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const om = tm.filter((mm => {
            let {
              channel: xm,
              update: Qm
            } = mm;
            var am, Xm, Om;
            const nm = null !== (am = null === (Xm = ym.$set) || void 0 === Xm ? void 0 : Xm[xm.property]) && void 0 !== am ? am : AQ(null === (Om = ym.properties) || void 0 === Om ? void 0 : Om.$set) ? ym.properties.$set[xm.property] : void 0;
            return (null == Qm ? void 0 : Qm.pending) && nm === Qm.value
          }));
          this._internalEventEmitter.emit("eventCaptured", ym);
          const Sm = null !== (am = null == Qm ? void 0 : Qm._url) && void 0 !== am ? am : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Tm = "recordings" === (null == Qm ? void 0 : Qm._batchKey) || /\/s\/(?:\?|$)/.test(Sm),
            rm = PX(PX(PX({
              method: "POST",
              url: Sm,
              data: ym,
              compression: "best-available",
              preferSyncCompression: null == Qm ? void 0 : Qm.send_instantly,
              timestampMode: Tm ? "body" : "capture-body",
              batchKey: null == Qm ? void 0 : Qm._batchKey
            }, Tm && (null === (Xm = ym.properties) || void 0 === Xm ? void 0 : Xm.$session_id) ? {
              batchGroup: ym.properties.$session_id + (ym.properties.$window_id ? `-${ym.properties.$window_id}` : "")
            } : {}), (null == Qm ? void 0 : Qm.transport) ? {
              transport: Qm.transport
            } : {}), om.length ? {
              fireCallbackOnDrop: !0,
              callback: mm => {
                if (mm.statusCode >= 200 && 300 > mm.statusCode)
                  for (const {
                      channel: xm,
                      update: Qm
                    }
                    of om) this._markMetaIdentifierDelivered(xm, Qm.value)
              }
            } : {});
          if (!this.config.request_batching || Qm && !(null == Qm ? void 0 : Qm._batchKey) || (null == Qm ? void 0 : Qm.send_instantly)) {
            var sm;
            let mm;
            !rm.transport && !rm.callback && ZQ(null !== (sm = this.config.request_headers) && void 0 !== sm ? sm : {}) && this._isPageUnloading && (mm = "sendBeacon"), this._send_retriable_request(rm, mm)
          } else this._requestQueue.enqueue(rm);
          return ym
        }
        _addCaptureHook(mm) {
          return this.on("eventCaptured", (xm => mm(xm.event, xm)))
        }
        getExtension(mm) {
          var xm;
          return null === (xm = this._browserClientAdapter) || void 0 === xm ? void 0 : xm.getExtension(mm)
        }
        _getBrowserClientAdapter() {
          var mm;
          return null !== (mm = this._browserClientAdapter) && void 0 !== mm ? mm : this._browserClientAdapter = new oK(this)
        }
        _registerExtensionEventProperties(mm) {
          this._extensionEventPropertyProducers.push(mm);
          let xm = !0;
          return () => {
            if (!xm) return;
            xm = !1;
            const Qm = this._extensionEventPropertyProducers.indexOf(mm); - 1 !== Qm && this._extensionEventPropertyProducers.splice(Qm, 1)
          }
        }
        _processCookieIdentityChange() {
          let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var xm, Qm, am;
          return !!(null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (am = this.sessionPersistence) || void 0 === am || am.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Qm = this.featureFlags) || void 0 === Qm || Qm.reset(), mm && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(mm, xm, Qm, am, Om) {
          if (Qm = Qm || new Date, !this.persistence || !this.sessionPersistence) return xm;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const nm = Om ? void 0 : this.persistence.remove_event_timer(mm);
          let gm = PX({}, xm);
          if (gm.token = this.config.token, gm.$config_defaults = this.config.defaults, this._inCookielessMode() && (gm[Tx] = !0), "$snapshot" === mm) {
            const mm = PX(PX({}, this.persistence.properties()), this.sessionPersistence.properties());
            return gm.distinct_id = mm.distinct_id, (!oQ(gm.distinct_id) && !dQ(gm.distinct_id) || SQ(gm.distinct_id)) && In.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), gm
          }
          const Ym = function(mm, xm, Qm) {
            let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Om, nm, gm, Ym;
            if (!nQ) return {};
            const cm = mm ? [...WY, ...xm || []] : [],
              [Km, ym] = Ca(nQ),
              [em, Fm] = function(mm) {
                for (let xm = 0; xX.length > xm; xm++) {
                  const [Qm, am, Xm] = xX[xm], Om = mm.match(Qm);
                  if (Om) {
                    const xm = Xm && mm.match(Xm) || Om;
                    return [am, (null == xm ? void 0 : xm[1]) || ""]
                  }
                }
                return ["", ""]
              }(nQ),
              bm = function() {
                const mm = "u" > typeof navigator ? navigator : void 0;
                return (null == mm ? void 0 : mm.brave) ? {
                  brave: !0
                } : {}
              }(),
              Vm = {};
            kQ(Qm) || (Vm.detectGoogleSearchApp = Qm);
            const Dm = {},
              um = null === (Om = navigator) || void 0 === Om || null === (Om = Om.userAgentData) || void 0 === Om ? void 0 : Om.platform,
              Pm = null === (nm = navigator) || void 0 === nm ? void 0 : nm.maxTouchPoints,
              tm = null == Cx || null === (gm = Cx.screen) || void 0 === gm ? void 0 : gm.width,
              Jm = null == Cx || null === (Ym = Cx.screen) || void 0 === Ym ? void 0 : Ym.height,
              Am = null == Cx ? void 0 : Cx.devicePixelRatio;
            kQ(um) || (Dm.userAgentDataPlatform = um), kQ(Pm) || (Dm.maxTouchPoints = Pm), kQ(tm) || (Dm.screenWidth = tm), kQ(Jm) || (Dm.screenHeight = Jm), kQ(Am) || (Dm.devicePixelRatio = Am);
            const Zm = Mn(qn({
              $os: Km,
              $os_version: ym,
              $browser: ja(nQ, navigator.vendor, bm, Vm),
              $webview_app: em,
              $webview_app_version: Fm,
              $device: Ra(nQ),
              $device_type: Ha(nQ, Dm),
              $timezone: NY(),
              $timezone_offset: Ov()
            }), {
              $current_url: MY(am ? KX(null == xQ ? void 0 : xQ.href) : null == xQ ? void 0 : xQ.href, cm, qY),
              $host: null == xQ ? void 0 : xQ.host,
              $pathname: null == xQ ? void 0 : xQ.pathname,
              $raw_user_agent: nQ.length > 1e3 ? nQ.substring(0, 997) + "..." : nQ,
              $browser_version: za(nQ, navigator.vendor, bm, Vm),
              $browser_language: HY(),
              $browser_language_prefix: mv(),
              $screen_height: null == Cx ? void 0 : Cx.screen.height,
              $screen_width: null == Cx ? void 0 : Cx.screen.width,
              $viewport_height: null == Cx ? void 0 : Cx.innerHeight,
              $viewport_width: null == Cx ? void 0 : Cx.innerWidth,
              $lib: Xm.LIB_NAME,
              $lib_version: Xm.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Xm.SDK_DIST_CHANNEL && (Zm.$sdk_dist_channel = Xm.SDK_DIST_CHANNEL), Zm
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: mm,
              windowId: xm
            } = this.sessionManager.checkAndGetSessionAndWindowId(Om, Qm.getTime(), !0);
            gm.$session_id = mm, gm.$window_id = xm
          }
          this.sessionPropsManager && Mn(gm, this.sessionPropsManager.getSessionProps());
          try {
            var cm;
            if (this.sessionRecording) {
              const xm = this.sessionRecording.sdkDebugProperties,
                Qm = !this._replayDebugPropertiesPaused && NK(mm);
              for (const mm in xm)(Qm || eQ(hK, mm)) && (gm[mm] = xm[mm])
            }
            gm.$sdk_debug_retry_queue_size = null === (cm = this._retryQueue) || void 0 === cm ? void 0 : cm.length
          } catch (mm) {
            gm.$sdk_debug_error_capturing_properties = String(mm)
          }
          let Km;
          if (this.requestRouter.region === YK && (gm.$lib_custom_api_host = this.config.api_host), Km = "$pageview" !== mm || Om ? "$pageleave" !== mm || Om ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Qm) : this.pageViewManager.doPageView(Qm, am), gm = Mn(gm, Km), "$pageview" === mm && mQ && (gm.title = mQ.title), !kQ(nm)) {
            const mm = Qm.getTime() - nm;
            gm.$duration = parseFloat((mm / 1e3).toFixed(3))
          }
          nQ && this.config.opt_out_useragent_filter && (gm.$browser_type = this._is_bot() ? "bot" : "browser");
          const ym = this.persistence.properties(),
            em = this.sessionPersistence.properties(),
            Fm = gm.$groups,
            bm = ym.$groups;
          AQ(Fm) && !ZQ(Fm) && (gm.$groups = PX(PX({}, AQ(bm) ? bm : {}), Fm)), pn(["$referrer", "$referring_domain"], (mm => {
            mm in ym && delete em[mm]
          }));
          const Vm = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Xm of this._extensionEventPropertyProducers.slice()) try {
              Mn(Vm, Xm())
            } catch (mm) {
              In.error("Failed to produce browser extension event properties", mm)
            }
          gm = Mn({}, Ym, ym, em, PX(PX({}, Vm), gm)), gm.$is_identified = this._isIdentified(), tQ(this.config.property_denylist) ? pn(this.config.property_denylist, (function(mm) {
            delete gm[mm]
          })) : In.error(fK + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Dm = this.config.sanitize_properties;
          Dm && (In.error(GK), gm = Dm(gm, mm));
          const um = this._hasPersonProcessing();
          return gm.$process_person_profile = um, um && !Om && this._requirePersonProcessing("_calculate_event_properties"), gm
        }
        _calculate_set_once_properties(mm) {
          let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var am;
          if (!this.persistence || !this._hasPersonProcessing()) return mm;
          if (this._personProcessingSetOncePropertiesSent && !Qm) return mm;
          const Xm = this.persistence.get_initial_props(),
            Om = null === (am = this.sessionPropsManager) || void 0 === am ? void 0 : am.getSetOnceProps();
          let nm = Mn({}, Xm, Om || {}, mm || {});
          const gm = this.config.sanitize_properties;
          return gm && (In.error(GK), nm = gm(nm, "$set_once")), xm && (this._personProcessingSetOncePropertiesSent = !0), ZQ(nm) ? void 0 : nm
        }
        register(mm, xm) {
          var Qm;
          null === (Qm = this.persistence) || void 0 === Qm || Qm.register(mm, xm)
        }
        register_once(mm, xm, Qm) {
          var am;
          null === (am = this.persistence) || void 0 === am || am.register_once(mm, xm, Qm)
        }
        register_for_session(mm) {
          var xm, Qm;
          null === (xm = this.persistence) || void 0 === xm || xm.syncCookieProperties(), this._processCookieIdentityChange(), null === (Qm = this.sessionPersistence) || void 0 === Qm || Qm.register(mm), Object.keys(mm).forEach((mm => this._sessionRegisteredPropKeys.add(mm))), this._persistSessionRegisteredPropKeys()
        }
        unregister(mm) {
          var xm;
          null === (xm = this.persistence) || void 0 === xm || xm.unregister(mm)
        }
        unregister_for_session(mm) {
          var xm;
          null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm), this._sessionRegisteredPropKeys.delete(mm), this._persistSessionRegisteredPropKeys()
        }
        _register_single(mm, xm) {
          this.register({
            [mm]: xm
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((mm => {
            var xm;
            null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var mm;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (mm = this.sessionPersistence) || void 0 === mm ? void 0 : mm._disabled) || !Tg._is_supported()) return void Tg._remove(this._sessionRegisteredPropertiesStorageKey);
          const xm = [];
          this._sessionRegisteredPropKeys.forEach((mm => xm.push(mm))), xm.length > 0 ? Tg._set(this._sessionRegisteredPropertiesStorageKey, xm) : Tg._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(mm, xm) {
          var Qm;
          return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlag(mm, xm)
        }
        getFeatureFlagPayload(mm) {
          var xm;
          return null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getFeatureFlagPayload(mm)
        }
        getFeatureFlagResult(mm, xm) {
          var Qm;
          return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlagResult(mm, xm)
        }
        getAllFeatureFlags() {
          var mm, xm;
          return null !== (mm = null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getAllFeatureFlags()) && void 0 !== mm ? mm : []
        }
        isFeatureEnabled(mm, xm) {
          var Qm, am;
          return null !== (Qm = null === (am = this.featureFlags) || void 0 === am ? void 0 : am.isFeatureEnabled(mm, xm)) && void 0 !== Qm ? Qm : null == xm ? void 0 : xm.defaultValue
        }
        reloadFeatureFlags() {
          var mm;
          null === (mm = this.featureFlags) || void 0 === mm || mm.reloadFeatureFlags()
        }
        updateFlags(mm, xm, Qm) {
          var am;
          null === (am = this.featureFlags) || void 0 === am || am.updateFlags(mm, xm, Qm)
        }
        updateEarlyAccessFeatureEnrollment(mm, xm, Qm) {
          var am;
          null === (am = this.featureFlags) || void 0 === am || am.updateEarlyAccessFeatureEnrollment(mm, xm, Qm)
        }
        getEarlyAccessFeatures(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          var am;
          return null === (am = this.featureFlags) || void 0 === am ? void 0 : am.getEarlyAccessFeatures(mm, xm, Qm)
        }
        on(mm, xm) {
          return this._internalEventEmitter.on(mm, xm)
        }
        onFeatureFlags(mm) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(mm) : (mm([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(mm) {
          return this.surveys ? this.surveys.onSurveysLoaded(mm) : (mm([], {
            isLoaded: !1,
            error: sK
          }), () => {})
        }
        onSessionId(mm) {
          var xm, Qm;
          return null !== (xm = null === (Qm = this.sessionManager) || void 0 === Qm ? void 0 : Qm.onSessionId(mm)) && void 0 !== xm ? xm : () => {}
        }
        getSurveys(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(mm, xm) : mm([], {
            isLoaded: !1,
            error: sK
          })
        }
        getActiveMatchingSurveys(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(mm, xm) : mm([], {
            isLoaded: !1,
            error: sK
          })
        }
        onActiveMatchingSurveysChanged(mm) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(mm) : (mm([], {
            isLoaded: !1,
            error: sK
          }), () => {})
        }
        renderSurvey(mm, xm) {
          var Qm;
          null === (Qm = this.surveys) || void 0 === Qm || Qm.renderSurvey(mm, xm)
        }
        displaySurvey(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VK;
          var Qm;
          null === (Qm = this.surveys) || void 0 === Qm || Qm.displaySurvey(mm, xm)
        }
        cancelPendingSurvey(mm) {
          var xm;
          null === (xm = this.surveys) || void 0 === xm || xm.cancelPendingSurvey(mm)
        }
        canRenderSurvey(mm) {
          var xm, Qm;
          return null !== (xm = null === (Qm = this.surveys) || void 0 === Qm ? void 0 : Qm.canRenderSurvey(mm)) && void 0 !== xm ? xm : {
            visible: !1,
            disabledReason: sK
          }
        }
        canRenderSurveyAsync(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Qm, am;
          return null !== (Qm = null === (am = this.surveys) || void 0 === am ? void 0 : am.canRenderSurveyAsync(mm, xm)) && void 0 !== Qm ? Qm : Promise.resolve({
            visible: !1,
            disabledReason: sK
          })
        }
        _validateIdentifyId(mm) {
          return !mm || SQ(mm) ? (In.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === mm ? (In.critical(`The string "${mm}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(mm.toLowerCase()) && !["undefined", "null"].includes(mm.toLowerCase()) || (In.critical(`The string "${mm}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(mm, xm, Qm) {
          if (!this.__loaded || !this.persistence) return In.uninitializedWarning("posthog.identify");
          if (dQ(mm) && (mm = mm.toString(), In.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(mm)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const am = this.get_distinct_id(),
            Xm = this.persistence.syncCookieProperties() && this.get_distinct_id() !== am,
            Om = this._processCookieIdentityChange(!1),
            nm = this.persistence._beginCookieSyncSuppression();
          let gm = !1;
          try {
            const am = this.get_distinct_id();
            this.register({
              $user_id: mm
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: am
            }, ""), mm !== am && mm !== this.get_property("__alias") && (this.unregister(Tm), this.register({
              distinct_id: mm
            }));
            const nm = (this.persistence.get_property("$user_state") || "anonymous") === lx,
              cm = mm !== am,
              Km = !cm && nm;
            if (cm && nm) {
              var Ym;
              const Xm = this.config.reuseAnonymousId ? {
                distinct_id: mm
              } : {
                distinct_id: mm,
                $anon_distinct_id: am
              };
              this.persistence.set_property(Px, Mx), this.setPersonPropertiesForFlags({
                $set: xm || {},
                $set_once: Qm || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Xm, {
                $set: xm || {},
                $set_once: Qm || {}
              }) && (this._cachedPersonProperties = gK(mm, xm, Qm)), null === (Ym = this.featureFlags) || void 0 === Ym || Ym.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : am)
            } else if (Km) {
              this.persistence.set_property(Px, Mx);
              const am = xm || {},
                Xm = Qm || {};
              this.setPersonPropertiesForFlags({
                $set: am,
                $set_once: Xm
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: am,
                $set_once: Xm
              }) && (this._cachedPersonProperties = gK(mm, xm, Qm))
            } else(xm || Qm) && this.setPersonProperties(xm, Qm);
            cm || Xm || Om ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Dm)) : Km && (xm || Qm) && this.reloadFeatureFlags(), gm = !0
          } finally {
            nm && this.persistence._endCookieSyncSuppression(gm)
          }
        }
        setPersonProperties(mm, xm) {
          if (!mm && !xm) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Qm = gK(this.get_distinct_id(), mm, xm);
          this._cachedPersonProperties !== Qm ? (this.setPersonPropertiesForFlags({
            $set: mm || {},
            $set_once: xm || {}
          }, !0), this.capture("$set", {
            $set: mm || {},
            $set_once: xm || {}
          }) && (this._cachedPersonProperties = Qm)) : In.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(mm) {
          var xm;
          const Qm = (tQ(mm) ? mm : [mm]).filter((mm => oQ(mm) && mm.length > 0));
          0 !== Qm.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (xm = this.featureFlags) || void 0 === xm || xm.unsetPersonPropertiesForFlags(Qm, !0), this.capture("$set", {
            $unset: Qm
          }), this._cachedPersonProperties = null)
        }
        group(mm, xm, Qm) {
          var am;
          if (!mm || !xm) return void In.error("posthog.group requires a group type and group key");
          null === (am = this.persistence) || void 0 === am || am.syncCookieProperties(), this._processCookieIdentityChange();
          const Xm = this.getGroups(),
            Om = Xm[mm] !== xm;
          if (Om && this.resetGroupPropertiesForFlags(mm), this.register({
              $groups: PX(PX({}, Xm), {}, {
                [mm]: xm
              })
            }), (Om || Qm) && this._hasPersonProcessing()) {
            const am = {
              $group_type: mm,
              $group_key: xm
            };
            Qm && (am.$group_set = Qm), this.capture(Lx, am)
          }
          Qm && this.setGroupPropertiesForFlags({
            [mm]: Qm
          }), Om && !Qm && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(mm) {
          let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Qm;
          null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setPersonPropertiesForFlags(mm, xm)
        }
        resetPersonPropertiesForFlags() {
          let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var xm;
          null === (xm = this.featureFlags) || void 0 === xm || xm.resetPersonPropertiesForFlags(mm)
        }
        setGroupPropertiesForFlags(mm) {
          let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Qm;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setGroupPropertiesForFlags(mm, xm))
        }
        resetGroupPropertiesForFlags(mm) {
          var xm;
          null === (xm = this.featureFlags) || void 0 === xm || xm.resetGroupPropertiesForFlags(mm)
        }
        reset(mm) {
          const xm = GQ(mm) ? mm : null == mm ? void 0 : mm.resetDeviceID,
            Qm = GQ(mm) || null == mm ? void 0 : mm.bootstrap;
          this._reset(xm, !1, Qm)
        }
        _reset(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          var am, Xm, Om, nm, gm, Ym;
          if (In.info("reset"), !this.__loaded) return In.uninitializedWarning("posthog.reset");
          const cm = null == Qm ? void 0 : Qm.sessionID;
          this.config.bootstrap = Qm || (null === (am = this._originalUserConfig) || void 0 === am ? void 0 : am.bootstrap) || {}, null === (Xm = this.featureFlags) || void 0 === Xm || null === (Om = Xm.updateConfig) || void 0 === Om || Om.call(Xm, this.config, this._shouldDisableFlags());
          const Km = this.get_property(om),
            ym = this.get_property(Sm),
            em = this.get_property(Wm);
          null === (nm = this.sessionRecording) || void 0 === nm || nm.flushBeforeIdentityReset();
          const Fm = this.is_capturing();
          xm || this.consent.reset(), xm || !Fm || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const bm = null === (gm = this.persistence) || void 0 === gm || null === (Ym = gm._beginCookieSyncSuppression) || void 0 === Ym ? void 0 : Ym.call(gm),
            Vm = this._isConsentTransition;
          this._isConsentTransition = Vm || xm;
          let Dm = !1;
          try {
            var um, Pm, tm, Jm, Am, Zm, km, Tm, rm, dm, sm, Gm, fm;
            if (null === (um = this.persistence) || void 0 === um || um.clear(), null === (Pm = this.sessionPersistence) || void 0 === Pm || Pm.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), kQ(em) || null === (dm = this.persistence) || void 0 === dm || dm.register({
                $session_recording_remote_config: em
              }), null === (tm = this.surveys) || void 0 === tm || tm.reset(), null === (Jm = this.featureFlags) || void 0 === Jm || Jm.reset(), null === (Am = this.conversations) || void 0 === Am || Am.reset(), null === (Zm = this.logs) || void 0 === Zm || Zm.reset(), null === (km = this.metrics) || void 0 === km || km.reset(), null === (Tm = this.persistence) || void 0 === Tm || Tm.set_property("$user_state", "anonymous"), null === (rm = this.sessionManager) || void 0 === rm || rm.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Sx,
              $device_id: null
            }, "");
            else {
              const xm = this.config.get_device_id(ng());
              this.register_once({
                distinct_id: xm,
                $device_id: mm ? xm : Km
              }, ""), mm || kQ(ym) || this.register({
                [Sm]: ym
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Qm && (Qm.distinctID && !this._inCookielessMode() && (null === (fm = this.persistence) || void 0 === fm || fm.set_property("$user_state", Qm.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Qm.distinctID
              })), null === (sm = this.featureFlags) || void 0 === sm || sm.initialize(), !rQ(cm) && !(null === (Gm = this.sessionManager) || void 0 === Gm ? void 0 : Gm.setBootstrapSessionId(cm, !0)))) {
              const mm = PX({}, Qm);
              delete mm.sessionID, this.config.bootstrap = mm
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Dm = !0
          } finally {
            var hm, Um;
            this._isConsentTransition = Vm, bm && (null === (hm = this.persistence) || void 0 === hm || null === (Um = hm._endCookieSyncSuppression) || void 0 === Um || Um.call(hm, Dm))
          }
          this.reloadFeatureFlags()
        }
        shutdown(mm) {
          var xm = this;
          return iQ((function*() {
            if (!xm.__loaded) return void In.uninitializedWarning("posthog.shutdown");
            xm._isShutdown = !0, clearTimeout(xm._extensionInitTimeout), xm._extensionInitTimeout = void 0;
            const mm = xm._featureFlagsReloadingUnsubscribe;
            xm._featureFlagsReloadingUnsubscribe = void 0;
            for (const Qm of [() => {
                var mm;
                return null === (mm = xm.sessionRecording) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = xm.logs) || void 0 === mm ? void 0 : mm.flushLogs("sendBeacon")
              }, () => {
                var mm;
                return null === (mm = xm.metrics) || void 0 === mm ? void 0 : mm.flush("sendBeacon")
              }, () => {
                var mm;
                return null === (mm = xm.metrics) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = xm.logs) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = xm.surveys) || void 0 === mm ? void 0 : mm.dispose()
              }, () => {
                var mm;
                return null === (mm = xm.autocapture) || void 0 === mm ? void 0 : mm.dispose()
              }, () => null == mm ? void 0 : mm(), () => {
                var mm;
                return null === (mm = xm._requestQueue) || void 0 === mm ? void 0 : mm.unload()
              }, () => {
                var mm;
                return null === (mm = xm._retryQueue) || void 0 === mm ? void 0 : mm.unload()
              }, () => {
                var mm;
                return null === (mm = xm.featureFlags) || void 0 === mm ? void 0 : mm.destroy()
              }, () => {
                var mm;
                return null === (mm = xm.persistence) || void 0 === mm ? void 0 : mm.destroy()
              }, () => {
                var mm;
                return null === (mm = xm.sessionPersistence) || void 0 === mm ? void 0 : mm.destroy()
              }]) try {
              const mm = Qm();
              mm && JQ(mm.then) && mm.then(void 0, (mm => {
                In.error("Error during shutdown", mm)
              }))
            } catch (mm) {
              In.error("Error during shutdown", mm)
            }
          }))()
        }
        setIdentity(mm, xm) {
          var Qm;
          delete this.config.identity_claims, this.config.identity_distinct_id = mm, this.config.identity_hash = xm, this.alias(mm), null === (Qm = this.conversations) || void 0 === Qm || Qm._onIdentityChanged()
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
          var mm, xm;
          return null !== (mm = null === (xm = this.sessionManager) || void 0 === xm ? void 0 : xm.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== mm ? mm : ""
        }
        get_session_replay_url(mm) {
          if (!this.sessionManager) return "";
          const {
            sessionId: xm,
            sessionStartTimestamp: Qm
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let am = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${xm}`);
          if ((null == mm ? void 0 : mm.withTimestamp) && Qm) {
            var Xm;
            const xm = null !== (Xm = mm.timestampLookBack) && void 0 !== Xm ? Xm : 10;
            if (!Qm) return am;
            am += `?t=${Math.max(Math.floor(((new Date).getTime()-Qm)/1e3)-xm,0)}`
          }
          return am
        }
        alias(mm, xm) {
          return mm === this.get_property("$people_distinct_id") ? (In.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (kQ(xm) && (xm = this.get_distinct_id()), mm !== xm ? (this._register_single(Tm, mm), this.capture("$create_alias", {
            alias: mm,
            distinct_id: xm
          })) : (In.warn("alias matches current distinct_id - skipping api call."), this.identify(mm), -1)) : void 0
        }
        set_config(mm) {
          const xm = PX({}, this.config);
          if (AQ(mm)) {
            var Qm, am, Xm, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm;
            Mn(this.config, WK(mm));
            const Am = this._is_persistence_disabled();
            if (this.persistence) {
              const mm = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var um, Pm;
              if (mm && this.sessionPersistence !== this.persistence && (null === (um = this.sessionPersistence) || void 0 === um || um.remove(), null === (Pm = this.sessionPersistence) || void 0 === Pm || Pm.destroy()), this.persistence.update_config(this.config, xm, Am), mm) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new uv(PX(PX({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Am, !1);
              else {
                var tm;
                null === (tm = this.sessionPersistence) || void 0 === tm || tm.update_config(PX(PX({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), PX(PX({}, xm), {}, {
                  persistence: "sessionStorage"
                }), Am)
              }
            }
            const Zm = this._checkLocalStorageForDebug(this.config.debug);
            var Jm;
            GQ(Zm) && (this.config.debug = Zm), GQ(this.config.debug) && (this.config.debug ? (Om.DEBUG = !0, eg._is_supported() && eg._set("ph_debug", !0), In.info("set_config", {
              config: mm,
              oldConfig: xm,
              newConfig: PX({}, this.config)
            })) : (Om.DEBUG = !1, eg._is_supported() && eg._remove("ph_debug"))), null === (Qm = this.featureFlags) || void 0 === Qm || null === (am = Qm.updateConfig) || void 0 === am || am.call(Qm, this.config, this._shouldDisableFlags()), null === (Xm = this.exceptionObserver) || void 0 === Xm || Xm.onConfigChange(), null === (nm = this.exceptions) || void 0 === nm || nm.onConfigChange(), null === (gm = this.metrics) || void 0 === gm || gm.onConfigChange(), null === (Ym = this.webMCP) || void 0 === Ym || Ym.startIfEnabled(), null === (cm = this.sessionRecording) || void 0 === cm || cm.startIfEnabledOrStop(), null === (Km = this.tracingHeaders) || void 0 === Km || Km.startIfEnabledOrStop(), null === (ym = this.autocapture) || void 0 === ym || ym.startIfEnabled(), null === (em = this.heatmaps) || void 0 === em || em.startIfEnabled(), ("capture_pageview" in mm || "disable_capture_url_hashes" in mm) && (null === (Jm = this.historyAutocapture) || void 0 === Jm || Jm.startIfEnabledOrStop()), null === (Fm = this.exceptionObserver) || void 0 === Fm || Fm.startIfEnabledOrStop(), null === (bm = this.deadClicksAutocapture) || void 0 === bm || bm.startIfEnabledOrStop(), null === (Vm = this.surveys) || void 0 === Vm || Vm.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Dm = this.externalIntegrations) || void 0 === Dm || Dm.startIfEnabledOrStop(), !xm.segment && this.config.segment && this.persistence && SY(this, rK, !1)
          }
        }
        _overrideSDKInfo(mm, xm) {
          Om.LIB_NAME = mm, Om.LIB_VERSION = xm
        }
        startSessionRecording(mm) {
          const xm = !0 === mm,
            Qm = {
              sampling: xm || !!(null == mm ? void 0 : mm.sampling),
              linked_flag: xm || !!(null == mm ? void 0 : mm.linked_flag),
              url_trigger: xm || !!(null == mm ? void 0 : mm.url_trigger),
              event_trigger: xm || !!(null == mm ? void 0 : mm.event_trigger)
            };
          var am, Xm, Om, nm, gm;
          Object.values(Qm).some(Boolean) && (null === (am = this.sessionManager) || void 0 === am || am.checkAndGetSessionAndWindowId(), Qm.sampling && (null === (Xm = this.sessionRecording) || void 0 === Xm || Xm.overrideSampling()), Qm.linked_flag && (null === (Om = this.sessionRecording) || void 0 === Om || Om.overrideLinkedFlag()), Qm.url_trigger && (null === (nm = this.sessionRecording) || void 0 === nm || nm.overrideTrigger("url")), Qm.event_trigger && (null === (gm = this.sessionRecording) || void 0 === gm || gm.overrideTrigger("event"))), this.set_config({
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
        captureException(mm, xm) {
          try {
            if (!this.exceptions) return;
            const Qm = this.exceptions.buildProperties(mm, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(PX(PX({}, Qm), xm))
          } catch (mm) {
            return
          }
        }
        addExceptionStep(mm, xm) {
          var Qm;
          null === (Qm = this.exceptions) || void 0 === Qm || Qm.addExceptionStep(mm, xm)
        }
        captureLog(mm) {
          var xm;
          null === (xm = this.logs) || void 0 === xm || xm.captureLog(mm)
        }
        get logger() {
          var xm, Qm;
          return null !== (xm = null === (Qm = this.logs) || void 0 === Qm ? void 0 : Qm.logger) && void 0 !== xm ? xm : mm._noopLogger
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
          var xm, Qm;
          return null !== (xm = null === (Qm = this.toolbar) || void 0 === Qm ? void 0 : Qm.loadToolbar(mm)) && void 0 !== xm && xm
        }
        get_property(mm) {
          var xm;
          return null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.props[mm]
        }
        getSessionProperty(mm) {
          var xm;
          return null === (xm = this.sessionPersistence) || void 0 === xm ? void 0 : xm.props[mm]
        }
        toString() {
          var mm;
          let xm = null !== (mm = this.config.name) && void 0 !== mm ? mm : pK;
          return xm !== pK && (xm = "posthog." + xm), xm
        }
        _isIdentified() {
          var mm, xm;
          return "identified" === (null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.get_property("$user_state")) || "identified" === (null === (xm = this.sessionPersistence) || void 0 === xm ? void 0 : xm.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var mm, xm;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && ZQ(this.getGroups()) && !(null === (mm = this.persistence) || void 0 === mm || null === (mm = mm.props) || void 0 === mm ? void 0 : mm.__alias) && !(null === (xm = this.persistence) || void 0 === xm || null === (xm = xm.props) || void 0 === xm ? void 0 : xm.$epp))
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
          return "never" === this.config.person_profiles ? (In.error(mm + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(ox, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const mm = this.consent.isOptedOut();
          return this.config.disable_persistence || mm && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var mm, xm;
          const Qm = this._is_persistence_disabled();
          var am, Xm, Om;
          return this.is_capturing() || null === (am = this.logs) || void 0 === am || am._onOptOut(), (null === (mm = this.persistence) || void 0 === mm ? void 0 : mm._disabled) !== Qm && (null === (Xm = this.persistence) || void 0 === Xm || Xm.set_disabled(Qm)), (null === (xm = this.sessionPersistence) || void 0 === xm ? void 0 : xm._disabled) !== Qm && (null === (Om = this.sessionPersistence) || void 0 === Om || Om.set_disabled(Qm)), this._persistSessionRegisteredPropKeys(), Qm
        }
        opt_in_capturing(xm) {
          var Qm;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var am, Xm, Om, nm, gm, Ym;
              null === (am = this.sessionRecording) || void 0 === am || am.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Xm = this.sessionManager) || void 0 === Xm || Xm.destroy(), null === (Om = this.pageViewManager) || void 0 === Om || Om.destroy(), this.sessionManager = new Rc(this), this.pageViewManager = new sY(this), this.persistence && (this.sessionPropsManager = new qc(this, this.sessionManager, this.persistence));
              const xm = null !== (nm = null === (gm = this.config.__extensionClasses) || void 0 === gm ? void 0 : gm.sessionRecording) && void 0 !== nm ? nm : null === (Ym = mm.__defaultExtensionClasses) || void 0 === Ym ? void 0 : Ym.sessionRecording;
              var cm, Km;
              xm && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new xm(this)), this._lastRemoteConfig && (null === (cm = this.sessionRecording) || void 0 === cm || null === (Km = cm.onRemoteConfig) || void 0 === Km || Km.call(cm, this._lastRemoteConfig)))
            }
            var ym, em;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Qm = this.sessionRecording) || void 0 === Qm || Qm.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (ym = this.surveys) || void 0 === ym || ym.loadIfEnabled()), (kQ(null == xm ? void 0 : xm.captureEventName) || (null == xm ? void 0 : xm.captureEventName)) && this.capture(null !== (em = null == xm ? void 0 : xm.captureEventName) && void 0 !== em ? em : "$opt_in", null == xm ? void 0 : xm.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else In.warn(dK)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : In.warn(dK)
        }
        _enterCookielessMode() {
          var mm, xm;
          const Qm = this.sessionRecording;
          null == Qm || Qm.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Sx,
            $device_id: null
          }), this._removeExtension(Qm), this.sessionRecording = void 0, null === (mm = this.sessionManager) || void 0 === mm || mm.destroy(), null === (xm = this.pageViewManager) || void 0 === xm || xm.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return Hx ? Hc(Hx, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          mQ && ("visible" === mQ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(jx, {
            title: mQ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (mQ.removeEventListener(Am, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Rn(mQ, Am, this._visibilityStateListener)))
        }
        debug(mm) {
          !1 === mm ? (null == Cx || Cx.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Cx || Cx.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const mm = this._originalUserConfig || {};
          return "advanced_disable_flags" in mm ? !!mm.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (In.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(mm, xm, Qm, am, Xm) {
            const Om = xm in mm && !rQ(mm[xm]),
              nm = Qm in mm && !rQ(mm[Qm]);
            return Om ? mm[xm] : !!nm && (Xm && Xm.warn(`Config field '${Qm}' is deprecated. Please use '${xm}' instead. The old field will be removed in a future major version.`), mm[Qm])
          }(mm, "advanced_disable_flags", "advanced_disable_decide", 0, In)
        }
        _runBeforeSend(mm) {
          var xm;
          if (rQ(this.config.before_send)) return mm;
          const Qm = Object.keys(null !== (xm = mm.properties) && void 0 !== xm ? xm : {}).filter(hQ),
            am = tQ(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Xm = mm;
          for (const Om of am) try {
            if (Xm = Om(Xm), rQ(Xm)) {
              const xm = `Event '${mm.event}' was rejected in beforeSend function`;
              return fQ(mm.event) ? In.warn(`${xm}. This can cause unexpected behavior.`) : In.info(xm), null
            }
            Xm.properties && !ZQ(Xm.properties) || In.warn(`Event '${mm.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (xm) {
            return In.error(`Error in beforeSend function for event '${mm.event}':`, xm), null
          }
          for (const Om of Qm)
            if (Xm.properties && rQ(Xm.properties[Om])) return In.warn(`Event '${mm.event}' had its '${Om}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Xm
        }
        getPageViewId() {
          var mm;
          return null === (mm = this.pageViewManager._currentPageview) || void 0 === mm ? void 0 : mm.pageViewId
        }
        captureTraceFeedback(mm, xm) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(mm),
            $ai_feedback_text: xm
          })
        }
        captureTraceMetric(mm, xm, Qm) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(mm),
            $ai_metric_name: xm,
            $ai_metric_value: String(Qm)
          })
        }
        _checkLocalStorageForDebug(mm) {
          const xm = GQ(mm) && !mm,
            Qm = eg._is_supported() && "true" === eg._get("ph_debug");
          return !xm && (!!Qm || mm)
        }
      };
    qK.__defaultExtensionClasses = {}, qK._noopLogger = (() => {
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
      function(mm, xm) {
        for (let Qm = 0; xm.length > Qm; Qm++) mm.prototype[xm[Qm]] = jn(mm.prototype[xm[Qm]])
      }(qK, ["identify"]);
    var zK = class {
      constructor(mm) {
        this.disabled = !1 === mm;
        const xm = AQ(mm) ? mm : {};
        this.thresholdPx = xm.threshold_px || 30, this.timeoutMs = xm.timeout_ms || 1e3, this.clickCount = xm.click_count || 3, this.clicks = []
      }
      isRageClick(mm, xm, Qm) {
        if (this.disabled) return !1;
        const am = this.clicks[this.clicks.length - 1];
        if (am && Math.abs(mm - am.x) + Math.abs(xm - am.y) < this.thresholdPx && this.timeoutMs > Qm - am.timestamp) {
          if (this.clicks.push({
              x: mm,
              y: xm,
              timestamp: Qm
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: mm,
          y: xm,
          timestamp: Qm
        }];
        return !1
      }
    };
    const LK = "$copy_autocapture",
      CK = En("[AutoCapture]");

    function RK(mm, xm) {
      return xm.length > mm ? xm.slice(0, mm) + "..." : xm
    }

    function HK(mm) {
      if (mm.previousElementSibling) return mm.previousElementSibling;
      let xm = mm;
      do {
        xm = xm.previousSibling
      } while (xm && !Gg(xm));
      return xm
    }
    var my = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(mm) {
          var xm;
          if (!gY(mm)) return !0;
          const Qm = null !== (xm = this._refreshConfig().css_selector_ignorelist) && void 0 !== xm ? xm : jg,
            am = new Set;
          let Xm = mm;
          for (; Xm;) {
            if (am.size >= 1e3 || am.has(Xm)) return !0;
            am.add(Xm);
            const mm = Xm,
              xm = Ig(mm);
            if (eQ(xm, "ph-no-capture") || eQ(xm, "ph-sensitive") || YY(mm) || Qm.some((xm => Mg(mm, xm)))) return !0;
            const Om = Xm.parentNode;
            Xm = Ug(Om) ? Om.host : Om && Gg(Om) ? Om : null
          }
          return !1
        }
        _trackPointer(mm) {
          if (!this.isEnabled || "pointercancel" === mm.type) return void this._clearPointer();
          if ("pointerdown" === mm.type) {
            this._clearPointer();
            const Qm = pg(mm);
            var xm;
            return void(mm.isPrimary && 0 === mm.button && !mm.ctrlKey && Qm && Gg(Qm) && (this._pointerDown = {
              target: Qm,
              excluded: this._isExcludedPointerTarget(Qm),
              id: mm.pointerId,
              x: mm.clientX,
              y: mm.clientY,
              released: !1,
              distinctId: null === (xm = this._client) || void 0 === xm ? void 0 : xm.distinctId
            }))
          }
          const Qm = this._pointerDown;
          Qm && (mm.pointerId !== Qm.id || Math.abs(mm.clientX - Qm.x) > 5 || Math.abs(mm.clientY - Qm.y) > 5 ? this._clearPointer() : "pointerup" === mm.type && (Qm.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(mm) {
          var xm;
          const Qm = this._pointerDown;
          this._clearPointer();
          const am = pg(mm);
          if ((null == Qm ? void 0 : Qm.released) && Qm.target.isConnected && Qm.distinctId === (null === (xm = this._client) || void 0 === xm ? void 0 : xm.distinctId) && mm.pointerId === Qm.id && (mm.detail > 0 || "touch" === mm.pointerType || "pen" === mm.pointerType) && 0 === mm.button && 5 >= Math.abs(mm.clientX - Qm.x) && 5 >= Math.abs(mm.clientY - Qm.y) && am && (fg(am, "html") || fg(am, "body"))) {
            var Xm;
            if (Qm.excluded) return null;
            const mm = null !== (Xm = this._refreshConfig().css_selector_ignorelist) && void 0 !== Xm ? Xm : jg;
            return [am, null == mQ ? void 0 : mQ.documentElement, null == mQ ? void 0 : mQ.body].some((xm => {
              if (!xm) return !1;
              const Qm = Ig(xm);
              return eQ(Qm, "ph-no-capture") || eQ(Qm, "ph-sensitive") || !gY(xm) || YY(xm) || mm.some((mm => Mg(xm, mm)))
            })) ? null : Qm.target
          }
        }
        constructor(mm) {
          this._configSource = mm, this.name = tK, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new zK(this._config.rageclick), this._elementSelectors = null
        }
        setup(mm) {
          this._compileUrlPatterns(), this._client = mm;
          const xm = mm.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? xm.dispose() : (this._remoteConfigSubscription = xm, this.startIfEnabled())
        }
        dispose() {
          var mm;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var mm, xm;
          return this._refreshConfig(), this._config.url_allowlist = null === (mm = this._config.url_allowlist) || void 0 === mm ? void 0 : mm.map((mm => new RegExp(mm))), this._config.url_ignorelist = null === (xm = this._config.url_ignorelist) || void 0 === xm ? void 0 : xm.map((mm => new RegExp(mm))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void CK.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Cx || !mQ) return;
          const mm = this._domEventHandler = mm => {
            mm = mm || (null == Cx ? void 0 : Cx.event);
            try {
              if ("blur" === mm.type) return void this._clearPointer();
              if (0 === mm.type.indexOf("pointer")) return void this._trackPointer(mm);
              const xm = "click" === mm.type ? this._recoverClickTarget(mm) : void 0;
              if (TQ(xm)) return;
              this._captureEvent(mm, "$autocapture", xm)
            } catch (mm) {
              CK.error("Failed to capture event", mm)
            }
          };
          if (Rn(Cx, "blur", mm), Rn(mQ, "submit", mm, {
              capture: !0
            }), Rn(mQ, "change", mm, {
              capture: !0
            }), Rn(mQ, "click", mm, {
              capture: !0
            }), pn(["pointerdown", "pointermove", "pointerup", "pointercancel"], (xm => {
              Rn(mQ, xm, mm, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const mm = this._copiedTextHandler = mm => {
              mm = mm || (null == Cx ? void 0 : Cx.event);
              try {
                this._captureEvent(mm, LK)
              } catch (mm) {
                CK.error("Failed to capture clipboard event", mm)
              }
            };
            Rn(mQ, "copy", mm, {
              capture: !0
            }), Rn(mQ, "cut", mm, {
              capture: !0
            }), Rn(mQ, "paste", mm, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Cx || Cx.removeEventListener("blur", this._domEventHandler), pn(["pointerdown", "pointermove", "pointerup", "pointercancel"], (mm => {
            null == mQ || mQ.removeEventListener(mm, this._domEventHandler, !0)
          })), null == mQ || mQ.removeEventListener("submit", this._domEventHandler, !0), null == mQ || mQ.removeEventListener("change", this._domEventHandler, !0), null == mQ || mQ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == mQ || mQ.removeEventListener("copy", this._copiedTextHandler, !0), null == mQ || mQ.removeEventListener("cut", this._copiedTextHandler, !0), null == mQ || mQ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(mm) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !mm.ok) return void this.startIfEnabled();
          const xm = mm.config;
          xm.elementsChainAsString && (this._elementsChainAsString = xm.elementsChainAsString);
          const Qm = xm.autocapture_opt_out;
          var am;
          GQ(Qm) && (null === (am = this._client) || void 0 === am || am.kv.set("$autocapture_disabled_server_side", Qm), this._isDisabledServerSide = Qm), this.startIfEnabled()
        }
        setElementSelectors(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          mm.size ? this._elementSelectorsByOwner.set(xm, new Set(mm)) : this._elementSelectorsByOwner.delete(xm);
          const Qm = new Set;
          this._elementSelectorsByOwner.forEach((mm => {
            mm.forEach((mm => Qm.add(mm)))
          })), this._elementSelectors = Qm
        }
        getElementSelectors(mm, xm) {
          var Qm;
          const am = [];
          return null === (Qm = this._elementSelectors) || void 0 === Qm || Qm.forEach((Qm => {
            const Xm = null == mQ ? void 0 : mQ.querySelectorAll(Qm);
            null == Xm || Xm.forEach((Xm => {
              mm !== Xm && xm !== Xm || eQ(am, Qm) || am.push(Qm)
            }))
          })), am
        }
        get isEnabled() {
          var mm, xm;
          if (this._disposed) return !1;
          const Qm = null === (mm = this._client) || void 0 === mm ? void 0 : mm.kv.get(Um),
            am = this._isDisabledServerSide,
            Xm = this._refreshConfig();
          if (!Xm.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Om = Xm.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (TQ(am) && !GQ(Qm) && !Om) return !1;
          const nm = null !== (xm = this._isDisabledServerSide) && void 0 !== xm ? xm : !!Qm;
          return !!Xm.enabled && !nm
        }
        _captureEvent(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let am = Qm || pg(mm);
          hg(am) && (am = am.parentNode || null);
          const Xm = this._compileUrlPatterns();
          var Om;
          "$autocapture" === xm && "click" === mm.type && mm instanceof MouseEvent && Xm.rageclick && (null === (Om = this.rageclicks) || void 0 === Om ? void 0 : Om.isRageClick(mm.clientX, mm.clientY, mm.timeStamp || (new Date).getTime())) && XY(am, Xm.rageclick) && this._captureEvent(mm, "$rageclick", Qm);
          const nm = xm === LK,
            gm = nm ? PX(PX({}, Xm), {}, {
              dom_event_allowlist: void 0
            }) : Xm;
          if (am && function(mm, xm, Qm, am, Xm, Om) {
              var nm;
              if (!Cx || OY(mm)) return !1;
              if ((null == Qm ? void 0 : Qm.url_allowlist) && !wg(Qm.url_allowlist, Om)) return !1;
              if ((null == Qm ? void 0 : Qm.url_ignorelist) && wg(Qm.url_ignorelist, Om)) return !1;
              if (null == Qm ? void 0 : Qm.dom_event_allowlist) {
                const mm = Qm.dom_event_allowlist;
                if (mm && !mm.some((mm => xm.type === mm))) return !1
              }
              const {
                parentIsUsefulElement: gm,
                targetElementList: Ym
              } = nY(mm, am);
              if (! function(mm, xm) {
                  const Qm = null == xm ? void 0 : xm.element_allowlist;
                  if (kQ(Qm)) return !0;
                  for (const am of mm)
                    if (Qm.some((mm => am.tagName.toLowerCase() === mm))) return !0;
                  return !1
                }(Ym, Qm)) return !1;
              if (!ig(Ym, null == Qm ? void 0 : Qm.css_selector_allowlist)) return !1;
              if (ig(Ym, null !== (nm = null == Qm ? void 0 : Qm.css_selector_ignorelist) && void 0 !== nm ? nm : jg)) return !1;
              try {
                const Qm = Cx.getComputedStyle(mm);
                if (Qm && "pointer" === Qm.getPropertyValue("cursor") && "click" === xm.type) return !0
              } catch (mm) {}
              const cm = mm.tagName.toLowerCase();
              switch (cm) {
                case "html":
                  return !1;
                case "form":
                  return (Xm || ["submit"]).indexOf(xm.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Xm || ["change", "click"]).indexOf(xm.type) >= 0;
                default:
                  return gm ? (Xm || ["click"]).indexOf(xm.type) >= 0 : (Xm || ["click"]).indexOf(xm.type) >= 0 && (lg.indexOf(cm) > -1 || "true" === mm.getAttribute("contenteditable"))
              }
            }(am, mm, gm, nm, nm ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Xm.getCurrentUrl
              }
            })) {
            var Ym;
            const {
              props: Qm,
              explicitNoCapture: Om,
              target: nm
            } = function(mm, xm) {
              let {
                e: Qm,
                maskAllElementAttributes: am,
                maskAllText: Xm,
                elementAttributeIgnoreList: Om,
                elementsChainAsString: nm,
                disableCaptureUrlHashes: gm
              } = xm;
              var Ym, cm;
              if (!Gg(mm)) return {
                props: {}
              };
              const Km = [mm],
                ym = new Set([mm]);
              let em = mm;
              for (; em.parentNode && !fg(em, "body") && 1e3 > Km.length;)
                if (Ug(em.parentNode)) {
                  const mm = em.parentNode.host;
                  if (ym.has(mm)) break;
                  ym.add(mm), Km.push(mm), em = mm
                } else {
                  if (!Gg(em.parentNode)) break;
                  if (ym.has(em.parentNode)) break;
                  ym.add(em.parentNode), Km.push(em.parentNode), em = em.parentNode
                } const Fm = "click" === Qm.type && "http://www.w3.org/2000/svg" === mm.namespaceURI ? Km.findIndex((mm => fg(mm, "button") || fg(mm, "a"))) : -1;
              Fm > 0 && (Xm = Xm || Km.slice(0, Fm + 1).some((mm => !gY(mm) || YY(mm))));
              const bm = [],
                Vm = {};
              let Dm, um = !1,
                Pm = !1;
              if (pn(Km, (mm => {
                  const xm = gY(mm);
                  if (fg(mm, "a") && !am && !(null == Om ? void 0 : Om.includes("href"))) {
                    const Qm = mm.getAttribute("href");
                    um = !!(xm && Qm && VY(Qm)) && (gm ? KX(Qm) : Qm)
                  }
                  eQ(Ig(mm), "ph-no-capture") && (Pm = !0), bm.push(function(mm, xm, Qm, am) {
                    let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Om = mm.tagName.toLowerCase(),
                      nm = {
                        tag_name: Om
                      };
                    lg.indexOf(Om) > -1 && !Qm && (nm.$el_text = "a" === Om.toLowerCase() || "button" === Om.toLowerCase() ? RK(1024, DY(mm)) : RK(1024, Bg(mm)));
                    const gm = Ig(mm);
                    xm || (null == am ? void 0 : am.includes("class")) || 0 >= gm.length || (nm.classes = gm.filter((function(mm) {
                      return "" !== mm
                    }))), pn(mm.attributes, (function(Qm) {
                      var Om;
                      if ((!YY(mm) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Qm.name)) && !(null == am ? void 0 : am.includes(Qm.name)) && !xm && VY(Qm.value) && (!oQ(Om = Qm.name) || "_ngcontent" !== Om.substring(0, 10) && "_nghost" !== Om.substring(0, 7))) {
                        let mm = Qm.value;
                        "class" === Qm.name && (mm = Ng(mm).join(" ")), nm["attr__" + Qm.name] = RK(1024, "href" === Qm.name && Xm ? KX(mm) : mm)
                      }
                    }));
                    let Ym = 1,
                      cm = 1,
                      Km = mm;
                    for (; Km = HK(Km);) Ym++, Km.tagName === mm.tagName && cm++;
                    return nm.nth_child = Ym, nm.nth_of_type = cm, nm
                  }(mm, am, Xm, Om, gm)), pn(function(mm) {
                    if (!gY(mm)) return {};
                    const xm = {};
                    return pn(mm.attributes, (function(mm) {
                      if (mm.name && 0 === mm.name.indexOf("data-ph-capture-attribute")) {
                        const Qm = mm.name.replace("data-ph-capture-attribute-", ""),
                          am = mm.value;
                        Qm && am && VY(am) && (xm[Qm] = am)
                      }
                    })), xm
                  }(mm), ((mm, xm) => {
                    ({}).hasOwnProperty.call(Vm, xm) || (Vm[xm] = mm)
                  }))
                })), Pm) return {
                props: {},
                explicitNoCapture: Pm
              };
              if (Fm > 0 && (mm = Km[Fm], bm.splice(0, Fm)), Xm || (bm[0].$el_text = fg(mm, "a") || fg(mm, "button") ? DY(mm) : Bg(mm)), um) {
                var tm, Jm;
                bm[0].attr__href = um;
                const mm = null === (tm = pY(um)) || void 0 === tm ? void 0 : tm.host,
                  xm = null == Cx || null === (Jm = Cx.location) || void 0 === Jm ? void 0 : Jm.host;
                mm && xm && mm !== xm && (Dm = um)
              }
              return {
                props: Mn((Zm = Qm.type, {
                  $event_type: Zm,
                  $ce_version: 1
                }), nm ? {} : {
                  $elements: bm
                }, {
                  $elements_chain: (Am = bm, tQ(Am) ? function(mm) {
                    return mm.map((mm => {
                      var xm, Qm;
                      let am = "";
                      if (mm.tag_name && (am += mm.tag_name), mm.attr_class) {
                        mm.attr_class.sort();
                        for (const xm of mm.attr_class) am += `.${xm.replace(/"/g,"")}`
                      }
                      const Xm = PX(PX(PX(PX({}, mm.text ? {
                          text: mm.text
                        } : {}), {}, {
                          "nth-child": null !== (xm = mm.nth_child) && void 0 !== xm ? xm : 0,
                          "nth-of-type": null !== (Qm = mm.nth_of_type) && void 0 !== Qm ? Qm : 0
                        }, mm.href ? {
                          href: mm.href
                        } : {}), mm.attr_id ? {
                          attr_id: mm.attr_id
                        } : {}), mm.attributes),
                        Om = {};
                      return Wn(Xm).sort(((mm, xm) => {
                        let [Qm] = mm, [am] = xm;
                        return function(mm, xm) {
                          return xm > mm ? -1 : mm > xm ? 1 : 0
                        }(Qm, am)
                      })).forEach((mm => {
                        let [xm, Qm] = mm;
                        return Om[PY(xm.toString())] = PY(Qm.toString())
                      })), am += ":", am += Wn(Om).map((mm => {
                        let [xm, Qm] = mm;
                        return `${xm}="${Qm}"`
                      })).join(""), am
                    })).join(";")
                  }(function(mm) {
                    return mm.map((mm => {
                      var xm, Qm;
                      const am = {
                        text: null === (xm = mm.$el_text) || void 0 === xm ? void 0 : xm.slice(0, 400),
                        tag_name: mm.tag_name,
                        href: null === (Qm = mm.attr__href) || void 0 === Qm ? void 0 : Qm.slice(0, 2048),
                        attr_class: tY(mm),
                        attr_id: mm.attr__id,
                        nth_child: mm.nth_child,
                        nth_of_type: mm.nth_of_type,
                        attributes: {}
                      };
                      return Wn(mm).filter((mm => {
                        let [xm] = mm;
                        return 0 === xm.indexOf("attr__")
                      })).forEach((mm => {
                        let [xm, Qm] = mm;
                        return am.attributes[xm] = Qm
                      })), am
                    }))
                  }(Am)) : "")
                }, (null === (Ym = bm[0]) || void 0 === Ym ? void 0 : Ym.$el_text) ? {
                  $el_text: null === (cm = bm[0]) || void 0 === cm ? void 0 : cm.$el_text
                } : {}, Dm && "click" === Qm.type ? {
                  $external_click_url: Dm
                } : {}, Vm),
                target: mm
              };
              var Am, Zm
            }(am, {
              e: mm,
              maskAllElementAttributes: Xm.maskAllElementAttributes,
              maskAllText: Xm.maskAllText,
              elementAttributeIgnoreList: Xm.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Xm.disableCaptureUrlHashes
            });
            if (Om) return !1;
            const gm = this.getElementSelectors(am, nm);
            if (gm && gm.length > 0 && (Qm.$element_selectors = gm), xm === LK) {
              const xm = mm.type || "clipboard";
              if ("paste" !== xm) {
                var cm, Km;
                const mm = null == Cx || null === (cm = Cx.getSelection()) || void 0 === cm ? void 0 : cm.toString(),
                  xm = Eg(mm);
                if (!xm) return !1;
                Qm.$selected_content = xm, Qm.$clipboard_text_length = null !== (Km = null == mm ? void 0 : mm.length) && void 0 !== Km ? Km : 0
              }
              Qm.$copy_type = xm
            }
            return null === (Ym = this._client) || void 0 === Ym || Ym.capture(xm, Qm), !0
          }
        }
        isBrowserSupported() {
          return JQ(null == mQ ? void 0 : mQ.querySelectorAll)
        }
      },
      xy = class {
        constructor(mm) {
          this._instance = mm
        }
        refresh(mm) {
          const xm = this._instance.config,
            Qm = AQ(xm.autocapture) ? xm.autocapture : void 0;
          mm.enabled = !!xm.autocapture, mm.rageclick = xm.rageclick, mm.maskAllElementAttributes = xm.mask_all_element_attributes, mm.maskAllText = xm.mask_all_text, mm.disableCaptureUrlHashes = xm.disable_capture_url_hashes, mm.getCurrentUrl = xm.get_current_url, mm.remoteRequestsDisabled = this._instance._shouldDisableFlags(), mm.url_allowlist = null == Qm ? void 0 : Qm.url_allowlist, mm.url_ignorelist = null == Qm ? void 0 : Qm.url_ignorelist, mm.dom_event_allowlist = null == Qm ? void 0 : Qm.dom_event_allowlist, mm.element_allowlist = null == Qm ? void 0 : Qm.element_allowlist, mm.css_selector_allowlist = null == Qm ? void 0 : Qm.css_selector_allowlist, mm.css_selector_ignorelist = null == Qm ? void 0 : Qm.css_selector_ignorelist, mm.element_attribute_ignorelist = null == Qm ? void 0 : Qm.element_attribute_ignorelist, mm.capture_copied_text = null == Qm ? void 0 : Qm.capture_copied_text
        }
      };
    const Qy = En("[ExceptionAutocapture]"),
      ay = () => {},
      Xy = mm => {
        var xm;
        if (JQ(mm)) return null !== (xm = mm.__posthog_layer__) && void 0 !== xm ? xm : mm.__rrweb_layer__
      };

    function Oy(mm, xm, Qm) {
      try {
        if (!(xm in mm)) return ay;
        const am = {
            next: mm[xm]
          },
          Xm = Qm((function() {
            for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
            return am.next.apply(this, xm)
          }));
        return JQ(Xm) && (Xm.prototype = Xm.prototype || {}, Object.defineProperties(Xm, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: am
          }
        })), mm[xm] = Xm, () => {
          if (mm[xm] === Xm) return void(mm[xm] = am.next);
          let Qm = mm[xm],
            Om = Xy(Qm);
          for (; Om;) {
            if (Om.next === Xm) return void(Om.next = am.next);
            Qm = Om.next, Om = Xy(Qm)
          }
        }
      } catch (mm) {
        return ay
      }
    }
    const ny = En("[TracingHeaders]"),
      gy = En("[Web Vitals]"),
      Yy = 9e5,
      vy = ["CLS", "FCP", "INP", "LCP"],
      cy = ["INP", "LCP"],
      Ky = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      yy = "disabled",
      ey = "lazy_loading",
      Fy = En("[SessionRecording]"),
      by = [sx, Gx, fx, hx, Ux, Nx, wx, Ix, Ex],
      Vy = En("[Heatmaps]");

    function Dy(mm) {
      return AQ(mm) && "clientX" in mm && "clientY" in mm && dQ(mm.clientX) && dQ(mm.clientY)
    }
    const uy = En("[Product Tours]"),
      Py = mm => {
        var xm;
        return !mm.config.disable_product_tours && !!(null === (xm = mm.persistence) || void 0 === xm ? void 0 : xm.get_property(lm))
      },
      ty = ["$set_once", "$set"],
      Jy = En("[SiteApps]"),
      Ay = "Error while initializing PostHog app with config id ",
      Zy = (mm, xm) => (null == mm ? void 0 : mm.then) ? mm.then(xm) : xm(mm),
      ky = "SDK is not enabled or survey functionality is not yet loaded",
      oy = "Disabled. Not loading surveys.";
    var Sy = class {
      constructor(mm, xm) {
        this._configSource = mm, this._initialClientState = xm, this.name = ZK, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = mm => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!mm.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), eK.warn("Remote config unavailable. Not loading surveys.");
          const xm = mm.config.surveys;
          if (rQ(xm)) return eK.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = GQ(xm) ? xm : xm.length > 0, eK.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = mm => {
          this._activeMatchingSurveyCallbacks.slice().forEach((xm => this._notifyActiveMatchingSurveyCallback(xm, mm)))
        }
      }
      setup(mm) {
        if (!this._disposed) return this._initializingClient = mm, Zy(mm.kv.initialize(), (() => {
          if (this._initializingClient !== mm || this._disposed) return;
          this._initializingClient = void 0, this._client = mm;
          const xm = mm.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? xm.dispose() : (this._remoteConfigSubscription = xm, this.loadIfEnabled())
        }))
      }
      dispose() {
        var mm, xm, Qm, am, Xm;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, null === (xm = this._surveyEventReceiver) || void 0 === xm || xm.dispose(), this._surveyEventReceiver = null, null === (Qm = this._surveyManager) || void 0 === Qm || null === (am = Qm.dispose) || void 0 === am || am.call(Qm), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((mm => {
          mm.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Xm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Xm || Xm.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((mm => clearTimeout(mm))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var mm, xm;
        null === (mm = this._surveyManager) || void 0 === mm || null === (xm = mm.clearInMemoryInProgressSurveyState) || void 0 === xm || xm.call(mm);
        try {
          var Qm;
          null === (Qm = this._surveyEventReceiver) || void 0 === Qm || Qm.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const mm = [];
          for (let xm = 0; xm < localStorage.length; xm++) {
            const Qm = localStorage.key(xm);
            ((null == Qm ? void 0 : Qm.startsWith("seenSurvey_")) || (null == Qm ? void 0 : Qm.startsWith("inProgressSurvey_"))) && mm.push(Qm)
          }
          mm.forEach((mm => localStorage.removeItem(mm)))
        } catch (mm) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const mm = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void eK.info("Already initializing surveys, skipping...");
        if (mm.disableSurveys) return void eK.info(oy);
        if (mm.cookielessMode && this._configSource.isOptedOut()) return void eK.info("Not loading surveys in cookieless mode without consent.");
        const xm = this._configSource.getExtensions();
        if (!xm) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (kQ(this._isSurveysEnabled) && !mm.advancedEnableSurveys) return;
        const Qm = this._isSurveysEnabled || mm.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const mm = xm.generateSurveys;
          if (mm) return this._completeSurveyInitialization(mm, Qm), void(this._isInitializingSurveys = !1);
          const am = xm.loadExternalDependency;
          if (!am) return this._handleSurveyLoadError(px), void(this._isInitializingSurveys = !1);
          am((mm => {
            try {
              if (this._disposed) return;
              const xm = this._configSource.getExtensions();
              mm || !(null == xm ? void 0 : xm.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", mm) : this._completeSurveyInitialization(xm.generateSurveys, Qm)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (mm) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", mm), mm
        }
      }
      _completeSurveyInitialization(mm, xm) {
        var Qm, am;
        if (this._disposed) return;
        this._surveyManager = mm(xm), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Xm = null === (Qm = null !== (am = this._client) && void 0 !== am ? am : this._initialClientState) || void 0 === Qm ? void 0 : Qm.kv.get(gx);
        Xm && this._registerEventOrActionBasedSurveys(Xm), eK.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(mm, xm) {
        this._surveyInitializationFailed = !0, eK.error(mm, xm), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((xm => xm !== mm))
        }
      }
      getSurveys(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Qm;
        const am = null !== (Qm = this._client) && void 0 !== Qm ? Qm : this._initialClientState;
        if (!am || this._disposed) return;
        if (this._config.disableSurveys) return eK.info(oy), mm([]);
        const Xm = am.kv.get(gx);
        if (Xm && !xm) return mm(Xm, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((xm => {
          let {
            surveys: Qm,
            context: am
          } = xm;
          this._disposed || mm(Qm, am)
        })).catch((mm => eK.error("Error in survey callback", mm)));
        const Om = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: am.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((mm => {
          try {
            return this._handleSurveyResponse(am, mm)
          } catch (mm) {
            return eK.error("Error processing surveys response", mm), this._handleSurveyResponse(am, {
              statusCode: 0,
              error: mm
            })
          }
        }), (mm => this._handleSurveyResponse(am, {
          statusCode: 0,
          error: mm
        })));
        this._getSurveysInFlightPromise = Om;
        const nm = () => {
          this._getSurveysInFlightPromise === Om && (this._getSurveysInFlightPromise = null)
        };
        Om.then((xm => {
          nm(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(xm.context), mm(xm.surveys, xm.context))
        }), nm).catch((mm => eK.error("Error in survey callback", mm)))
      }
      _sendSurveysRequest(mm, xm) {
        const Qm = this._client;
        return Qm ? Qm.sendRequest(mm, xm) : new Promise((mm => mm({
          statusCode: 0,
          error: new Error(ky)
        })))
      }
      _handleSurveyResponse(mm, xm) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: ky
          }
        };
        const Qm = xm.statusCode;
        if (200 !== Qm || !xm.json) {
          const mm = `Surveys API could not be loaded, status: ${Qm}`;
          return 0 !== Qm ? eK.error(mm) : xm.error || eK.warn(mm), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: mm
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const am = xm.json.surveys || [];
        return mm.kv.set({
          [gx]: am,
          [Yx]: Date.now()
        }), this._registerEventOrActionBasedSurveys(am), {
          surveys: am,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(mm) {
        var xm;
        const Qm = mm.filter((mm => function(mm) {
          return !(!mm.start_date || mm.end_date)
        }(mm) && (QK(mm) || function(mm) {
          var xm;
          return !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.actions) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length)
        }(mm))));
        null === (xm = this._surveyEventReceiver) || void 0 === xm || xm.replace(Qm)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var mm, xm;
        const Qm = null === (mm = null !== (xm = this._client) && void 0 !== xm ? xm : this._initialClientState) || void 0 === mm ? void 0 : mm.kv.get(Yx);
        return dQ(Qm) && Date.now() - Qm > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return dQ(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(mm, xm) {
        var Qm;
        const am = {
          id: mm,
          current_iteration: null !== (Qm = null == xm ? void 0 : xm.iteration) && void 0 !== Qm ? Qm : null
        };
        FK(am);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (mm) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(mm) {
        for (const xm of this._surveyCallbacks) try {
          if (!mm.isLoaded) return xm([], mm);
          this.getSurveys(xm)
        } catch (mm) {
          eK.error("Error in survey callback", mm)
        }
      }
      getActiveMatchingSurveys(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!rQ(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(mm, xm);
        eK.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(mm) {
        var xm, Qm;
        if (this._disposed) return () => {};
        const am = {
          callback: mm,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(am), this._startActiveMatchingSurveyConditions();
        const Xm = null === (xm = null !== (Qm = this._client) && void 0 !== Qm ? Qm : this._initialClientState) || void 0 === xm ? void 0 : xm.kv.get(gx);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Xm && !rQ(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(am, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(am), () => {
          var mm;
          am.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((mm => mm !== am)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (mm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === mm || mm.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var mm, xm, Qm;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (mm = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== mm || (this._activeMatchingSurveyConditionsUnsubscribe = null === (xm = (Qm = this._configSource).onMatchingConditionsChanged) || void 0 === xm ? void 0 : xm.call(Qm, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(mm, xm) {
        if (this._disposed || !mm.active) return;
        const Qm = ++mm.revision,
          am = am => {
            if (!this._disposed && mm.active && Qm === mm.revision) try {
              const Qm = null != xm ? xm : {
                  isLoaded: !0
                },
                Xm = JSON.stringify([am, Qm]);
              if (Xm === mm.lastResult) return;
              mm.lastResult = Xm, mm.callback(am, Qm)
            } catch (mm) {
              eK.error("Error in active matching surveys callback", mm)
            }
          };
        try {
          xm && !xm.isLoaded ? am([]) : this.getActiveMatchingSurveys(am)
        } catch (mm) {
          eK.error("Error in active matching surveys callback", mm)
        }
      }
      _getSurveyById(mm) {
        let xm = null;
        return this.getSurveys((Qm => {
          var am;
          xm = null !== (am = Qm.find((xm => xm.id === mm))) && void 0 !== am ? am : null
        })), xm
      }
      _checkSurveyEligibility(mm) {
        if (rQ(this._surveyManager)) return {
          eligible: !1,
          reason: ky
        };
        const xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
        return xm ? this._surveyManager.checkSurveyEligibility(xm) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(mm) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (rQ(this._surveyManager)) return {
          eligible: !1,
          reason: ky
        };
        const xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
        return xm ? this._surveyManager.checkSurveyRenderability(xm) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(mm) {
        if (rQ(this._surveyManager)) return eK.warn("init was not called"), {
          visible: !1,
          disabledReason: ky
        };
        const xm = this._checkSurveyRenderability(mm);
        return {
          visible: xm.eligible,
          disabledReason: xm.reason
        }
      }
      canRenderSurveyAsync(mm, xm) {
        return rQ(this._surveyManager) ? (eK.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: ky
        })) : new Promise((Qm => {
          this.getSurveys((xm => {
            var am;
            const Xm = null !== (am = xm.find((xm => xm.id === mm))) && void 0 !== am ? am : null;
            if (Xm) {
              const mm = this._checkSurveyRenderability(Xm);
              Qm({
                visible: mm.eligible,
                disabledReason: mm.reason
              })
            } else Qm({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), xm)
        }))
      }
      renderSurvey(mm, xm, Qm) {
        var am;
        if (!this._configSource.isCapturing()) return;
        if (rQ(this._surveyManager)) return void eK.warn("init was not called");
        const Xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
        if (!(null == Xm ? void 0 : Xm.id)) return void eK.warn("Survey not found");
        if (!bK.includes(Xm.type)) return void eK.warn(`Surveys of type ${Xm.type} cannot be rendered in the app`);
        const Om = null == mQ ? void 0 : mQ.querySelector(xm);
        if (Om) {
          if (null === (am = Xm.appearance) || void 0 === am ? void 0 : am.surveyPopupDelaySeconds) {
            eK.info(`Rendering survey ${Xm.id} with delay of ${Xm.appearance.surveyPopupDelaySeconds} seconds`);
            const mm = setTimeout((() => {
              var xm, am;
              this._renderTimeouts.delete(mm), !this._disposed && this._configSource.isCapturing() && (eK.info(`Rendering survey ${Xm.id} with delay of ${null===(xm=Xm.appearance)||void 0===xm?void 0:xm.surveyPopupDelaySeconds} seconds`), null === (am = this._surveyManager) || void 0 === am || am.renderSurvey(Xm, Om, Qm), eK.info(`Survey ${Xm.id} rendered`))
            }), 1e3 * Xm.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(mm)
          }
          this._surveyManager.renderSurvey(Xm, Om, Qm)
        } else eK.warn("Survey element not found")
      }
      displaySurvey(mm, xm) {
        var Qm;
        if (!this._configSource.isCapturing()) return;
        if (rQ(this._surveyManager)) return void eK.warn("init was not called");
        const am = this._getSurveyById(mm);
        if (!am) return void eK.warn("Survey not found");
        let Xm = am;
        if ((null === (Qm = am.appearance) || void 0 === Qm ? void 0 : Qm.surveyPopupDelaySeconds) && xm.ignoreDelay && (Xm = PX(PX({}, am), {}, {
            appearance: PX(PX({}, am.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), xm.displayType !== Gv && xm.initialResponses && eK.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === xm.ignoreConditions) {
          const mm = this._checkSurveyEligibility(am);
          if (!mm.eligible) return void eK.warn("Survey is not eligible to be displayed: ", mm.reason)
        }
        xm.displayType !== fv ? this._surveyManager.handlePopoverSurvey(Xm, xm) : this.renderSurvey(Xm, xm.selector, xm.properties)
      }
      cancelPendingSurvey(mm) {
        rQ(this._surveyManager) ? eK.warn("init was not called") : this._surveyManager.cancelSurvey(mm)
      }
      handlePageUnload() {
        var mm, xm;
        null === (mm = this._surveyManager) || void 0 === mm || null === (xm = mm.handlePageUnload) || void 0 === xm || xm.call(mm)
      }
    };

    function Ty(mm, xm, Qm) {
      if (rQ(mm)) return !1;
      switch (Qm) {
        case "exact":
          return mm === xm;
        case "contains": {
          const Qm = xm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Qm, "i").test(mm)
        }
        case "regex":
          try {
            return new RegExp(xm).test(mm)
          } catch (mm) {
            return !1
          }
        default:
          return !1
      }
    }
    var ry = class {
        constructor(mm) {
          this._instance = mm, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new zc, this._checkStep = (mm, xm) => this._checkStepEvent(mm, xm) && this._checkStepUrl(mm, xm) && this._checkStepElement(mm, xm) && this._checkStepProperties(mm, xm), this._checkStepEvent = (mm, xm) => !(null == xm ? void 0 : xm.event) || (null == mm ? void 0 : mm.event) === (null == xm ? void 0 : xm.event)
        }
        init() {
          var mm, xm;
          kQ(null === (mm = this._instance) || void 0 === mm ? void 0 : mm._addCaptureHook) || (this._captureHookUnsubscribe = null === (xm = this._instance) || void 0 === xm ? void 0 : xm._addCaptureHook(((mm, xm) => {
            this.on(mm, xm)
          })))
        }
        dispose() {
          var mm, xm;
          null === (mm = this._captureHookUnsubscribe) || void 0 === mm || mm.call(this), this._captureHookUnsubscribe = void 0, null === (xm = this._instance) || void 0 === xm || null === (xm = xm.autocapture) || void 0 === xm || xm.setElementSelectors(new Set, this), this._debugEventEmitter = new zc
        }
        register(mm) {
          var xm, Qm;
          if (!kQ(null === (xm = this._instance) || void 0 === xm ? void 0 : xm._addCaptureHook) && (mm.forEach((mm => {
              var xm;
              this._actionRegistry.add(mm), null === (xm = mm.steps) || void 0 === xm || xm.forEach((mm => {
                this._actionEvents.add((null == mm ? void 0 : mm.event) || "")
              }))
            })), null === (Qm = this._instance) || void 0 === Qm ? void 0 : Qm.autocapture)) {
            const mm = new Set;
            this._actionRegistry.forEach((xm => {
              var Qm;
              null === (Qm = xm.steps) || void 0 === Qm || Qm.forEach((xm => {
                (null == xm ? void 0 : xm.selector) && mm.add(xm.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(mm, this)
          }
        }
        replace(mm) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(mm)
        }
        on(mm, xm) {
          null != xm && 0 != mm.length && (this._actionEvents.has(mm) || this._actionEvents.has(xm.event)) && this._actionRegistry.forEach((mm => {
            this._checkAction(xm, mm) && this._debugEventEmitter.emit("actionCaptured", mm.name)
          }))
        }
        _addActionHook(mm) {
          this.onAction("actionCaptured", (xm => mm(xm)))
        }
        _checkAction(mm, xm) {
          if (null == (null == xm ? void 0 : xm.steps)) return !1;
          for (const Qm of xm.steps)
            if (this._checkStep(mm, Qm)) return !0;
          return !1
        }
        onAction(mm, xm) {
          return this._debugEventEmitter.on(mm, xm)
        }
        _checkStepUrl(mm, xm) {
          if (null == xm ? void 0 : xm.url) {
            var Qm;
            const am = null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$current_url;
            if (!am || "string" != typeof am) return !1;
            if (!Ty(am, xm.url, xm.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(mm, xm) {
          return !!this._checkStepHref(mm, xm) && !!this._checkStepText(mm, xm) && !!this._checkStepSelector(mm, xm)
        }
        _checkStepHref(mm, xm) {
          var Qm;
          if (!(null == xm ? void 0 : xm.href)) return !0;
          const am = this._getElementsList(mm);
          if (am.length > 0) return am.some((mm => Ty(mm.href, xm.href, xm.href_matching || "exact")));
          const Xm = (null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$elements_chain) || "";
          return !!Xm && Ty(function(mm) {
            const xm = mm.match(/(?::|")href="(.*?)"/);
            return xm ? xm[1] : ""
          }(Xm), xm.href, xm.href_matching || "exact")
        }
        _checkStepText(mm, xm) {
          var Qm;
          if (!(null == xm ? void 0 : xm.text)) return !0;
          const am = this._getElementsList(mm);
          if (am.length > 0) return am.some((mm => Ty(mm.text, xm.text, xm.text_matching || "exact") || Ty(mm.$el_text, xm.text, xm.text_matching || "exact")));
          const Xm = (null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$elements_chain) || "";
          return !!Xm && (Om = function(mm) {
            const xm = [],
              Qm = /(?::|")text="(.*?)"/g;
            let am;
            for (; !rQ(am = Qm.exec(mm));) xm.includes(am[1]) || xm.push(am[1]);
            return xm
          }(Xm), nm = xm.text, gm = xm.text_matching || "exact", Om.some((mm => Ty(mm, nm, gm))));
          var Om, nm, gm
        }
        _checkStepSelector(mm, xm) {
          var Qm, am;
          if (!(null == xm ? void 0 : xm.selector)) return !0;
          const Xm = null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$element_selectors;
          if (null == Xm ? void 0 : Xm.includes(xm.selector)) return !0;
          const Om = (null == mm || null === (am = mm.properties) || void 0 === am ? void 0 : am.$elements_chain) || "";
          if (xm.selector_regex && Om) try {
            return new RegExp(xm.selector_regex).test(Om)
          } catch (mm) {
            return !1
          }
          return !1
        }
        _getElementsList(mm) {
          var xm;
          return null == (null == mm || null === (xm = mm.properties) || void 0 === xm ? void 0 : xm.$elements) ? [] : null == mm ? void 0 : mm.properties.$elements
        }
        _checkStepProperties(mm, xm) {
          return !(null == xm ? void 0 : xm.properties) || 0 === xm.properties.length || nK(xm.properties.reduce(((mm, xm) => {
            const Qm = tQ(xm.value) ? xm.value.map(String) : null != xm.value ? [String(xm.value)] : [];
            return mm[xm.key] = {
              values: Qm,
              operator: xm.operator || "exact"
            }, mm
          }), {}), null == mm ? void 0 : mm.properties)
        }
      },
      dy = class {
        constructor(mm, xm) {
          var Qm, am;
          this._pendingActivatedItems = [], this._instance = mm, this._onActivationChanged = xm, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Qm = this._instance) || void 0 === Qm || null === (am = Qm.onSessionId) || void 0 === am ? void 0 : am.call(Qm, (mm => this._onSessionIdChanged(mm)))
        }
        _shouldPersistArmedActivation(mm) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(mm) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(mm, xm) {
          return !!mm && nK(mm.propertyFilters, null == xm ? void 0 : xm.properties)
        }
        _buildEventToItemMap(mm, xm) {
          const Qm = new Map;
          return mm.forEach((mm => {
            var am;
            null === (am = mm.conditions) || void 0 === am || null === (am = am[xm]) || void 0 === am || null === (am = am.values) || void 0 === am || am.forEach((xm => {
              if (null == xm ? void 0 : xm.name) {
                const am = Qm.get(xm.name) || [];
                am.push(mm.id), Qm.set(xm.name, am)
              }
            }))
          })), Qm
        }
        _getMatchingItems(mm, xm, Qm) {
          const am = (Qm === tv ? this._eventToItems : this._cancelEventToItems).get(mm);
          let Xm = [];
          return this._getItems((mm => {
            Xm = mm.filter((mm => null == am ? void 0 : am.includes(mm.id)))
          })), Xm.filter((am => {
            var Xm;
            const Om = null === (Xm = am.conditions) || void 0 === Xm || null === (Xm = Xm[Qm]) || void 0 === Xm || null === (Xm = Xm.values) || void 0 === Xm ? void 0 : Xm.find((xm => xm.name === mm));
            return this._doesEventMatchFilter(Om, xm)
          }))
        }
        register(mm) {
          this._register(mm, !1)
        }
        replace(mm) {
          this._register(mm, !0)
        }
        _register(mm, xm) {
          var Qm;
          kQ(null === (Qm = this._instance) || void 0 === Qm ? void 0 : Qm._addCaptureHook) || (this._setupEventBasedItems(mm, xm), this._setupActionBasedItems(mm, xm))
        }
        _setupActionBasedItems(mm, xm) {
          const Qm = mm.filter((mm => {
            var xm;
            return null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.actions) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length
          }));
          var am;
          if (xm && this._actionToItems.clear(), 0 === Qm.length) return void(xm && (null === (am = this._actionMatcher) || void 0 === am || am.replace([])));
          this._actionMatcher || (this._actionMatcher = new ry(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((mm => this.onAction(mm))));
          const Xm = [];
          Qm.forEach((mm => {
            var xm;
            null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.actions) || void 0 === xm || xm.values.forEach((xm => {
              if (Xm.push(xm), xm.name) {
                var Qm;
                const am = null !== (Qm = this._actionToItems.get(xm.name)) && void 0 !== Qm ? Qm : [];
                am.includes(mm.id) || am.push(mm.id), this._actionToItems.set(xm.name, am)
              }
            }))
          })), xm ? this._actionMatcher.replace(Xm) : this._actionMatcher.register(Xm)
        }
        _mergeItemMaps(mm, xm) {
          xm.forEach(((xm, Qm) => {
            var am;
            const Xm = null !== (am = mm.get(Qm)) && void 0 !== am ? am : [];
            xm.forEach((mm => {
              Xm.includes(mm) || Xm.push(mm)
            })), mm.set(Qm, Xm)
          }))
        }
        _setupEventBasedItems(mm, xm) {
          var Qm, am;
          const Xm = mm.filter((mm => {
              var xm, Qm;
              return (null === (xm = mm.conditions) || void 0 === xm ? void 0 : xm.events) && (null === (Qm = mm.conditions) || void 0 === Qm || null === (Qm = Qm.events) || void 0 === Qm || null === (Qm = Qm.values) || void 0 === Qm ? void 0 : Qm.length) > 0
            })),
            Om = mm.filter((mm => {
              var xm, Qm;
              return (null === (xm = mm.conditions) || void 0 === xm ? void 0 : xm.cancelEvents) && (null === (Qm = mm.conditions) || void 0 === Qm || null === (Qm = Qm.cancelEvents) || void 0 === Qm || null === (Qm = Qm.values) || void 0 === Qm ? void 0 : Qm.length) > 0
            })),
            nm = this._buildEventToItemMap(mm, tv),
            gm = this._buildEventToItemMap(mm, Jv);
          xm ? (this._eventToItems = nm, this._cancelEventToItems = gm) : (this._mergeItemMaps(this._eventToItems, nm), this._mergeItemMaps(this._cancelEventToItems, gm)), (0 !== Xm.length || 0 !== Om.length || mm.some((mm => {
            var xm;
            return null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.actions) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length
          }))) && (null !== (Qm = this._captureHookUnsubscribe) && void 0 !== Qm || (this._captureHookUnsubscribe = null === (am = this._instance) || void 0 === am ? void 0 : am._addCaptureHook(((mm, xm) => {
            this.onEvent(mm, xm)
          }))))
        }
        onEvent(mm, xm) {
          var Qm, am;
          const Xm = this._getLogger(),
            Om = (null == xm || null === (Qm = xm.properties) || void 0 === Qm ? void 0 : Qm.$survey_id) || (null == xm || null === (am = xm.properties) || void 0 === am ? void 0 : am.$product_tour_id);
          if (Om && this.getActivatedIds().includes(Om)) {
            const Qm = this._activationOutcome(mm, Om, xm);
            if ("consume" === Qm) return Xm.info("event consumed activated item, removing it", {
              event: mm,
              itemId: Om
            }), void this._deactivateItems([Om]);
            if ("persist" === Qm) return Xm.info("shown item promoted to persisted activation", {
              event: mm,
              itemId: Om
            }), this._persistActivation(Om), void this._clearActivationTimestamps([Om])
          }
          if (this._cancelEventToItems.has(mm)) {
            const Qm = this._getMatchingItems(mm, xm, Jv);
            Qm.length > 0 && (Xm.info("cancel event matched, cancelling items", {
              event: mm,
              itemsToCancel: Qm.map((mm => mm.id))
            }), this._deactivateItems(Qm.map((mm => mm.id))), Qm.forEach((mm => this._cancelPendingItem(mm.id))))
          }
          if (!this._eventToItems.has(mm)) return;
          Xm.info("event name matched", {
            event: mm,
            eventPayload: xm,
            items: this._eventToItems.get(mm)
          });
          const nm = this._getMatchingItems(mm, xm, tv);
          this._activateItems(nm.map((mm => mm.id)))
        }
        onAction(mm) {
          this._actionToItems.has(mm) && this._activateItems(this._actionToItems.get(mm) || [])
        }
        _activateItems(mm) {
          var xm, Qm;
          if (0 === mm.length) return;
          const am = !!(null === (xm = this._instance) || void 0 === xm || null === (Qm = xm.get_session_id) || void 0 === Qm ? void 0 : Qm.call(xm)),
            Xm = [];
          for (const Om of mm) am && this._shouldPersistArmedActivation(Om) ? this._persistActivation(Om) && this._recordActivationTimestamp(Om) : Xm.push(Om);
          Xm.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Xm])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(mm) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((xm => xm !== mm));
          const xm = this._getPersistedActivatedIds();
          return !xm.includes(mm) && (this._setActivatedItems([...xm, mm]), this._stampActivationSession(), !0)
        }
        _deactivateItems(mm) {
          const xm = new Set(mm);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((mm => !xm.has(mm)));
          const Qm = this._getRawPersistedActivatedIds(),
            am = Qm.filter((mm => !xm.has(mm)));
          am.length !== Qm.length && (this._setActivatedItems(am), 0 === am.length && this._clearActivationSession()), this._clearActivationTimestamps(mm), this._notifyActivationChanged()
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
          const xm = this._getActivationTimestampsKey();
          if (!xm) return {};
          const Qm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[xm];
          return Qm && "object" == typeof Qm ? Qm : {}
        }
        _recordActivationTimestamp(mm) {
          if (!this._getActivationTimestampsKey()) return;
          const xm = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(PX(PX({}, xm), {}, {
            [mm]: Date.now()
          }))
        }
        _clearActivationTimestamps(mm) {
          if (!this._getActivationTimestampsKey()) return;
          const xm = this._getRawActivationTimestamps(),
            Qm = {};
          let am = !1;
          for (const [Xm, Om] of Object.entries(xm)) mm.includes(Xm) ? am = !0 : Qm[Xm] = Om;
          am && (ZQ(Qm) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Qm))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(mm) {
          if (!this._getPersistedActivatedIds().includes(mm)) return;
          const xm = this._getRawActivationTimestamps()[mm];
          return dQ(xm) ? xm : void 0
        }
        _getRawPersistedActivatedIds() {
          var mm;
          const xm = this._getActivatedKey();
          return (null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[xm]) || []
        }
        _getPersistedActivatedIds() {
          var mm, xm, Qm;
          const am = this._getRawPersistedActivatedIds();
          if (0 === am.length) return [];
          const Xm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[this._getActivatedSessionKey()],
            Om = null === (xm = this._instance) || void 0 === xm || null === (Qm = xm.get_session_id) || void 0 === Qm ? void 0 : Qm.call(xm);
          return Om && Xm === Om ? am : []
        }
        _stampActivationSession() {
          var mm, xm;
          const Qm = null === (mm = this._instance) || void 0 === mm || null === (xm = mm.get_session_id) || void 0 === xm ? void 0 : xm.call(mm);
          Qm && this._setActivatedSession(Qm)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(mm) {
          var xm;
          const Qm = null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm ? void 0 : xm.props[this._getActivatedSessionKey()];
          if (Qm && Qm !== mm) {
            const mm = this._getRawPersistedActivatedIds(),
              xm = this._getRawActivationTimestamps();
            mm.length > 0 && (this._setActivatedItems([]), mm.filter((mm => dQ(xm[mm]))).forEach((mm => this._cancelPendingItem(mm)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), mm.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((mm => !this._isItemPermanentlyIneligible(mm)))
        }
        dispose() {
          var mm, xm, Qm;
          null === (mm = this._sessionIdUnsubscribe) || void 0 === mm || mm.call(this), this._sessionIdUnsubscribe = void 0, null === (xm = this._captureHookUnsubscribe) || void 0 === xm || xm.call(this), this._captureHookUnsubscribe = void 0, null === (Qm = this._actionMatcher) || void 0 === Qm || Qm.dispose(), this._actionMatcher = void 0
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
      sy = class extends dy {
        constructor(mm, xm) {
          super(mm, xm)
        }
        _getActivatedKey() {
          return vx
        }
        _getActivatedSessionKey() {
          return cx
        }
        _getActivationTimestampsKey() {
          return Kx
        }
        _writeActivationTimestamps(mm) {
          var xm;
          null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
            $surveys_activated_timestamps: mm
          })
        }
        _clearActivationTimestampsStore() {
          var mm;
          null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(mm) {
          var xm;
          let Qm;
          this._getItems((xm => {
            Qm = xm.find((xm => xm.id === mm))
          }));
          const am = null == Qm || null === (xm = Qm.appearance) || void 0 === xm ? void 0 : xm.surveyPopupDelaySeconds;
          return dQ(am) && am > 0
        }
        _getShownEventName() {
          return ov
        }
        _getItems(mm) {
          var xm;
          null === (xm = this._instance) || void 0 === xm || xm.getSurveys(mm)
        }
        _cancelPendingItem(mm) {
          var xm;
          null === (xm = this._instance) || void 0 === xm || xm.cancelPendingSurvey(mm)
        }
        _getLogger() {
          return eK
        }
        _setActivatedItems(mm) {
          var xm;
          null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
            $surveys_activated: mm
          })
        }
        _setActivatedSession(mm) {
          var xm;
          null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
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
        _activationOutcome(mm, xm, Qm) {
          var am;
          if (mm === Tv && !1 === (null == Qm || null === (am = Qm.properties) || void 0 === am ? void 0 : am.$survey_completed)) return "ignore";
          let Xm;
          return this._getItems((mm => {
            Xm = mm.find((mm => mm.id === xm))
          })), !Xm || function(mm) {
            var xm;
            return QK(mm) && !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.events) || void 0 === xm ? void 0 : xm.repeatedActivation) || "always" === mm.schedule
          }(Xm) ? mm === ov ? "consume" : "ignore" : mm === ov ? "persist" : mm === Sv || mm === Tv ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Gy = class {
        constructor(mm) {
          this._instance = mm
        }
        initialize() {}
        get(mm) {
          if ("string" == typeof mm) return this._instance.get_property(mm);
          const xm = {};
          for (const Qm of mm) {
            const mm = this._instance.get_property(Qm);
            kQ(mm) || (xm[Qm] = mm)
          }
          return xm
        }
        set(mm, xm) {
          this._instance.register("string" == typeof mm ? {
            [mm]: xm
          } : mm)
        }
        remove(mm) {
          "string" != typeof mm ? mm.forEach((mm => this._instance.unregister(mm))) : this._instance.unregister(mm)
        }
      },
      fy = class {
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
          const mm = null == YQ ? void 0 : YQ.__PosthogExtensions__;
          if (!mm) return;
          const {
            generateSurveys: xm,
            loadExternalDependency: Qm
          } = mm;
          return {
            generateSurveys: xm ? mm => xm(this._instance, mm) : void 0,
            loadExternalDependency: Qm ? mm => Qm(this._instance, "surveys", mm) : void 0
          }
        }
        createEventReceiver(mm) {
          return new sy(this._instance, mm)
        }
        onMatchingConditionsChanged(mm) {
          const xm = this._instance._addCaptureHook((xm => {
              "$pageview" !== xm && xm !== ov && xm !== Sv && xm !== Tv || mm()
            })),
            Qm = () => mm();
          Rn(Cx, "PHSurveyShown", Qm);
          let am = !1;
          const Xm = this._instance.onFeatureFlags((() => {
            am && mm()
          }));
          return am = !0, () => {
            am = !1, xm(), Xm(), null == Cx || Cx.removeEventListener("PHSurveyShown", Qm)
          }
        }
      };
    const hy = (null == Cx ? void 0 : Cx.location) ? iY(Cx.location.hash, "__posthog") || iY(location.hash, "state") : null,
      Uy = "_postHogToolbarParams",
      Ny = En("[Toolbar]"),
      wy = En("[FeatureFlags]"),
      Iy = En("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Ey = "\" failed. Feature flags didn't load in time.",
      By = [502, 504],
      py = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      ly = "connection_error",
      My = mm => {
        const xm = {};
        for (let Qm = 0; mm.length > Qm; Qm++) xm[mm[Qm]] = !0;
        return xm
      },
      iy = mm => {
        const xm = {};
        for (const [Qm, am] of Wn(mm || {})) am && (xm[Qm] = am);
        return xm
      };
    var Wy = class {
      constructor(mm) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = wy, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const mm = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, mm && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var mm, xm;
          const Qm = this._refreshIntervalMs,
            am = null !== (mm = this._dueRefreshIntervalMs) && void 0 !== mm ? mm : Qm;
          kQ(Qm) || kQ(am) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (xm = this._lastRefreshAt) && void 0 !== xm ? xm : 0) < am || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Qm : Math.min(2 * am, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = mm, this._logger = mm.logger.createLogger("[FeatureFlags]"), Zy(mm.kv.initialize(), (() => {
          this._initializingClient === mm && (this._initializingClient = void 0, this._client = mm, this._finishSetup(mm))
        }))
      }
      _finishSetup(mm) {
        var xm;
        if (this._client === mm) return this._window && Rn(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = mm.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (xm = this._crossTabPersistence) || void 0 === xm ? void 0 : xm.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var mm;
        const xm = this._config.refreshIntervalMs,
          Qm = !this._config.remoteRequestsDisabled && this._document && !kQ(xm) && xm > 0 ? xm : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Qm), Qm !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), kQ(Qm) || (this._refreshIntervalMs = Qm, this._dueRefreshIntervalMs = Qm, this._scheduleNextRefresh(), (null === (mm = this._document) || void 0 === mm ? void 0 : mm.addEventListener) && (Rn(this._document, Am, this._onVisibilityChange), Bn(py, (mm => {
          Rn(this._document, mm, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        kQ(this._refreshIntervalMs) || (kQ(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var mm, xm;
        kQ(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (mm = this._document) || void 0 === mm || null === (xm = mm.removeEventListener) || void 0 === xm || xm.call(mm, "visibilitychange", this._onVisibilityChange), Bn(py, (mm => {
          var xm, Qm;
          null === (xm = this._document) || void 0 === xm || null === (Qm = xm.removeEventListener) || void 0 === Qm || Qm.call(xm, mm, this._onUserInteraction, {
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
        var mm, xm, Qm;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "bQ"), this._settleReloads(this._activeReloads, "bQ"), this._client && (this._clearDebouncer(), null === (mm = this._dynamicProperties) || void 0 === mm || mm.dispose(), this._dynamicProperties = void 0, null === (xm = this._crossTabPersistenceUnsubscribe) || void 0 === xm || xm.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Qm = this._window) || void 0 === Qm || Qm.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(mm) {
        var xm;
        return this._bootstrapState && mm in this._bootstrapState ? this._bootstrapState[mm] : null === (xm = this._client) || void 0 === xm ? void 0 : xm.kv.get(mm)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var mm;
        return !kQ(null === (mm = this._client) || void 0 === mm ? void 0 : mm.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(mm) {
        this._persist((() => {
          var xm;
          return null === (xm = this._client) || void 0 === xm ? void 0 : xm.kv.set(mm)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(mm, xm, Qm) {
        if (!this._crossTabPersistence || !mm.$enabled_feature_flags) return;
        const am = this._prop("$enabled_feature_flags") || {},
          Xm = mm.$enabled_feature_flags || {},
          Om = xm.flags || xm.featureFlags,
          nm = xm.flags ? Object.entries(xm.flags).filter((mm => {
            let [, xm] = mm;
            return !(null == xm ? void 0 : xm.failed)
          })).map((mm => {
            let [xm] = mm;
            return xm
          })) : [],
          cm = !!xm.errorsWhileComputingFlags && !!xm.flags,
          bm = cm ? nm : Qm && !tQ(Om) ? Object.keys(Om || {}) : Array.from(new Set([...Object.keys(am), ...Object.keys(Xm)])),
          Vm = this._prop("$feature_flag_payloads") || {},
          Dm = mm.$feature_flag_payloads || {},
          um = cm || Qm ? bm : Array.from(new Set([...Object.keys(Vm), ...Object.keys(Dm)])),
          tm = !cm && !Qm,
          Jm = !!tm || bm,
          Am = !!tm || um,
          Zm = {
            [gm]: Jm,
            [Fm]: Jm,
            [Pm]: Am
          };
        mm.$feature_flag_details && (Zm[Ym] = Jm);
        for (const gm of [ym, Km, em]) kQ(mm[gm]) || (Zm[gm] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Zm)
      }
      _remove(mm) {
        this._persist((() => {
          var xm;
          return null === (xm = this._client) || void 0 === xm ? void 0 : xm.kv.remove(mm)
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
        for (const am of [gm, Pm, ym, tm]) {
          const xm = this._prop(am);
          kQ(xm) || (mm[am] = xm)
        }
        this._baseEventProperties = mm;
        const xm = PX({}, mm),
          Qm = this._prop(Fm);
        if (Qm)
          for (const [am, Xm] of Object.entries(Qm)) xm[`$feature/${am}`] = Xm;
        this._eventPropertiesWithFlagValues = xm
      }
      _isCacheStale() {
        const mm = this._config.cacheTtlMs;
        if (!mm || 0 >= mm) return !1;
        const xm = this._prop(Km);
        return "number" != typeof xm || Date.now() - xm > mm
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const mm = this._config.evaluationContexts;
        return (null == mm ? void 0 : mm.length) ? mm.filter((mm => {
          const xm = mm && "string" == typeof mm && mm.trim().length > 0;
          return xm || this._logger.error("Invalid evaluation context found:", mm, "Expected non-empty string"), xm
        })) : []
      }
      _getValidFlagKeys() {
        const mm = this._config.flagKeys;
        if (!kQ(mm)) return mm.filter((mm => {
          const xm = mm && "string" == typeof mm && mm.trim().length > 0;
          return xm || this._logger.error("Invalid flag key found:", mm, "Expected non-empty string"), xm
        }))
      }
      initialize() {
        var mm, xm;
        const Qm = this._config,
          am = null !== (mm = null === (xm = Qm.bootstrap) || void 0 === xm ? void 0 : xm.featureFlags) && void 0 !== mm ? mm : {};
        if (Object.keys(am).length) {
          var Xm, Om;
          const mm = null !== (Xm = null === (Om = Qm.bootstrap) || void 0 === Om ? void 0 : Om.featureFlagPayloads) && void 0 !== Xm ? Xm : {},
            xm = Object.keys(am).filter((mm => !kQ(am[mm]))).reduce(((mm, xm) => (mm[xm] = am[xm], mm)), {}),
            nm = Object.keys(mm).filter((mm => xm[mm])).reduce(((xm, Qm) => (xm[Qm] = mm[Qm], xm)), {});
          return this._receivedFeatureFlags({
            featureFlags: xm,
            featureFlagPayloads: nm
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(mm, xm, Qm) {
        var am, Xm;
        const Om = (null == Qm ? void 0 : Qm.merge) && null !== (am = this._prop("$enabled_feature_flags")) && void 0 !== am ? am : {},
          nm = (null == Qm ? void 0 : Qm.merge) && null !== (Xm = this._prop("$feature_flag_payloads")) && void 0 !== Xm ? Xm : {},
          gm = PX(PX({}, Om), mm),
          Ym = PX(PX({}, nm), xm),
          cm = {};
        for (const [Km, ym] of Object.entries(gm)) cm[Km] = {
          key: Km,
          enabled: FO(ym),
          variant: bO(ym),
          reason: void 0,
          metadata: kQ(null == Ym ? void 0 : Ym[Km]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Ym[Km]
          }
        };
        this._receivedFeatureFlags({
          flags: cm
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const mm = this._prop(Ym),
          xm = this._prop(tm),
          Qm = this._prop(Jm);
        if (!Qm && !xm) return mm || {};
        const am = Mn({}, mm || {}),
          Xm = [...new Set([...Object.keys(Qm || {}), ...Object.keys(xm || {})])];
        for (const gm of Xm) {
          var Om, nm;
          const mm = am[gm],
            Xm = null == xm ? void 0 : xm[gm],
            Ym = kQ(Xm) ? null !== (Om = null == mm ? void 0 : mm.enabled) && void 0 !== Om && Om : !!Xm,
            cm = kQ(Xm) ? null == mm ? void 0 : mm.variant : "string" == typeof Xm ? Xm : void 0,
            Km = null == Qm ? void 0 : Qm[gm],
            ym = PX(PX({}, mm), {}, {
              enabled: Ym,
              variant: Ym ? null != cm ? cm : null == mm ? void 0 : mm.variant : void 0
            });
          Ym !== (null == mm ? void 0 : mm.enabled) && (ym.original_enabled = null == mm ? void 0 : mm.enabled), cm !== (null == mm ? void 0 : mm.variant) && (ym.original_variant = null == mm ? void 0 : mm.variant), Km && (ym.metadata = PX(PX({}, null == mm ? void 0 : mm.metadata), {}, {
            payload: Km,
            original_payload: null == mm || null === (nm = mm.metadata) || void 0 === nm ? void 0 : nm.payload
          })), am[gm] = ym
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: mm,
          overriddenPayloads: Qm,
          finalDetails: am
        }), this._override_warning = !0), am
      }
      getAllFeatureFlags() {
        const mm = this.getFlagVariants(),
          xm = this.getFlagPayloads();
        return Object.keys(mm).map((Qm => {
          const am = mm[Qm];
          return {
            key: Qm,
            enabled: FO(am),
            variant: bO(am),
            payload: eO(xm[Qm])
          }
        }))
      }
      getFlagVariants() {
        const mm = this._prop(Fm),
          xm = this._prop(tm);
        if (!xm) return mm || {};
        const Qm = Mn({}, mm || {}),
          am = Object.keys(xm);
        for (let Xm = 0; am.length > Xm; Xm++) Qm[am[Xm]] = xm[am[Xm]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: mm,
          overriddenFlags: xm,
          finalFlags: Qm
        }), this._override_warning = !0), Qm
      }
      getFlagPayloads() {
        const mm = this._prop(Pm),
          xm = this._prop(Jm);
        if (!xm) return mm || {};
        const Qm = Mn({}, mm || {}),
          am = Object.keys(xm);
        for (let Xm = 0; am.length > Xm; Xm++) Qm[am[Xm]] = xm[am[Xm]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: mm,
          overriddenPayloads: xm,
          finalPayloads: Qm
        }), this._override_warning = !0), Qm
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
      _settleReloads(mm, xm) {
        mm.forEach((mm => mm({
          status: xm
        }))), mm.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(mm) {
        return this._reloadingHandlers.push(mm), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((xm => xm !== mm))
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
        this._remove(Dm)
      }
      _callFlagsEndpoint(mm) {
        var xm;
        this._clearDebouncer();
        const Qm = this._client;
        if (!Qm || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const am = {
          token: Qm.projectToken,
          distinct_id: Qm.distinctId,
          groups: Qm.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: PX(PX(PX({}, Qm.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Qm.library.name,
            $lib_version: Qm.library.version
          }),
          group_properties: this._prop(bm),
          timezone: NY()
        };
        kQ(Qm.deviceId) || (am.$device_id = Qm.deviceId), ((null == mm ? void 0 : mm.disableFlags) || this._config.featureFlagsDisabled) && (am.disable_flags = !0);
        const Xm = this._getValidEvaluationEnvironments();
        Xm.length && (am.evaluation_contexts = Xm);
        const Om = this._getValidFlagKeys();
        kQ(Om) || (am.flag_keys = Om);
        const nm = this._config.onlyEvaluateSurveyFeatureFlags,
          gm = "/flags/?v=2" + (nm ? "&only_evaluate_survey_feature_flags=true" : ""),
          Ym = this._requestGeneration,
          Km = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Km, this._requestInFlight = !0;
        const ym = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          em = mm => {
            var xm, Qm;
            const Xm = null !== (xm = mm.json) && void 0 !== xm ? xm : {},
              Om = 200 !== mm.statusCode;
            if (this._requestInFlight = !1, Ym !== this._requestGeneration) return void ym();
            if (this._trackStatusZeroReachability(mm.statusCode), Om || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), am.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Km, "skipped");
            this._flagsLoadedFromRemote = !Om;
            const gm = [];
            mm.error ? gm.push(mm.error instanceof Error && "AbortError" === mm.error.name ? "timeout" : mm.error instanceof Error ? ly : "unknown_error") : 200 !== mm.statusCode && gm.push(`api_error_${mm.statusCode}`), Xm.errorsWhileComputingFlags && gm.push("errors_while_computing_flags");
            const em = !!(null === (Qm = Xm.quotaLimited) || void 0 === Qm ? void 0 : Qm.includes("feature_flags"));
            em && gm.push("quota_limited"), this._set({
              [cm]: gm
            }), em ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : am.disable_flags || this._receivedFeatureFlags(Xm, Om, {
              partialResponse: nm
            }), this._settleReloads(Km, am.disable_flags ? "skipped" : gm.length || !Xm.flags && !Xm.featureFlags ? "error" : "loaded"), ym()
          },
          Fm = mm => {
            this._requestInFlight = !1, Ym === this._requestGeneration ? (this._set({
              [cm]: [ly]
            }), this._logger.error("Feature flag request failed", mm), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Km, "error"), ym()) : ym()
          };
        let Vm = null !== (xm = this._config.requestMaxRetries) && void 0 !== xm ? xm : 1;
        const Dm = () => Vm > 0 && Ym === this._requestGeneration,
          um = () => {
            if (Ym !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Km, "skipped"), void ym();
            try {
              Qm.sendRequest(gm, {
                target: "flags",
                method: "POST",
                body: am,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((mm => {
                if ((mm => By.includes(mm.statusCode) || (mm => 0 === mm.statusCode && mm.error instanceof Error && "AbortError" === mm.error.name)(mm))(mm) && Dm()) return Vm--, void setTimeout(um, 500);
                em(mm)
              })).catch(Fm)
            } catch (mm) {
              Fm(mm)
            }
          };
        um()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return IY(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(mm) {
        this._consecutiveStatusZeroFailures = EY(mm, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Qm;
        if (xm.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + mm + Ey);
        if (this._checkAndTriggerStaleRefresh()) return;
        const am = this.getFeatureFlagResult(mm, xm);
        return null !== (Qm = null == am ? void 0 : am.variant) && void 0 !== Qm ? Qm : null == am ? void 0 : am.enabled
      }
      getFeatureFlagDetails(mm) {
        return this.getFlagsWithDetails()[mm]
      }
      getFeatureFlagPayload(mm) {
        const xm = this.getFeatureFlagResult(mm, {
          send_event: !1
        });
        return null == xm ? void 0 : xm.payload
      }
      getFeatureFlagResult(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (xm.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + mm + Ey);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Qm = this.getFlagVariants(),
          am = mm in Qm,
          Xm = Qm[mm],
          Om = this.getFlagPayloads()[mm],
          nm = String(Xm),
          gm = this._prop("$feature_flag_request_id") || void 0,
          Ym = this._prop("$feature_flag_evaluated_at") || void 0;
        let cm, Km = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var ym;
          const mm = null === (ym = this._client) || void 0 === ym || null === (ym = ym.session) || void 0 === ym ? void 0 : ym.sessionId,
            xm = this._prop(um);
          mm && mm !== xm && (Km = {}, cm = mm)
        }
        if (!xm.send_event && "send_event" in xm) cm && this._set({
          [Dm]: Km,
          [um]: cm
        });
        else if (mm in Km && Km[mm].includes(nm)) cm && this._set({
          [Dm]: Km,
          [um]: cm
        });
        else {
          var em, Fm, bm, Vm, Pm, tm, Jm, Am, Zm, km, om, Sm, Tm;
          tQ(Km[mm]) ? Km[mm].push(nm) : Km[mm] = [nm], this._set(PX({
            [Dm]: Km
          }, cm ? {
            [um]: cm
          } : {}));
          const xm = this.getFeatureFlagDetails(mm),
            Qm = [...null !== (em = this._prop("$feature_flag_errors")) && void 0 !== em ? em : []];
          kQ(Xm) && Qm.push("flag_missing");
          const am = {
            $feature_flag: mm,
            $feature_flag_response: Xm,
            $feature_flag_payload: null != Om ? Om : null,
            $feature_flag_request_id: gm,
            $feature_flag_evaluated_at: Ym,
            $feature_flag_bootstrapped_response: null !== (Fm = null === (bm = this._config.bootstrap) || void 0 === bm || null === (bm = bm.featureFlags) || void 0 === bm ? void 0 : bm[mm]) && void 0 !== Fm ? Fm : null,
            $feature_flag_bootstrapped_payload: null !== (Vm = null === (Pm = this._config.bootstrap) || void 0 === Pm || null === (Pm = Pm.featureFlagPayloads) || void 0 === Pm ? void 0 : Pm[mm]) && void 0 !== Vm ? Vm : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          kQ(null == xm || null === (tm = xm.metadata) || void 0 === tm ? void 0 : tm.has_experiment) || (am.$feature_flag_has_experiment = xm.metadata.has_experiment), kQ(null == xm || null === (Jm = xm.metadata) || void 0 === Jm ? void 0 : Jm.version) || (am.$feature_flag_version = xm.metadata.version);
          const ym = null !== (Am = null == xm || null === (Zm = xm.reason) || void 0 === Zm ? void 0 : Zm.description) && void 0 !== Am ? Am : null == xm || null === (km = xm.reason) || void 0 === km ? void 0 : km.code;
          ym && (am.$feature_flag_reason = ym), (null == xm || null === (om = xm.metadata) || void 0 === om ? void 0 : om.id) && (am.$feature_flag_id = xm.metadata.id), kQ(null == xm ? void 0 : xm.original_variant) && kQ(null == xm ? void 0 : xm.original_enabled) || (am.$feature_flag_original_response = kQ(xm.original_variant) ? xm.original_enabled : xm.original_variant), (null == xm || null === (Sm = xm.metadata) || void 0 === Sm ? void 0 : Sm.original_payload) && (am.$feature_flag_original_payload = null == xm || null === (Tm = xm.metadata) || void 0 === Tm ? void 0 : Tm.original_payload), Qm.length && (am.$feature_flag_error = Qm.join(",")), this._captureFeatureFlagCalled(am)
        }
        return am ? {
          key: mm,
          enabled: !!Xm,
          variant: "string" == typeof Xm ? Xm : void 0,
          payload: eO(Om)
        } : void 0
      }
      _captureFeatureFlagCalled(mm) {
        try {
          var xm;
          null === (xm = this._client) || void 0 === xm || xm.capture("$feature_flag_called", mm)
        } catch (mm) {
          this._logger.error("Failed to capture feature flag call", mm)
        }
      }
      getRemoteConfigPayload(mm, xm) {
        this._getRemoteConfigPayload(mm, xm)
      }
      _getRemoteConfigPayload(mm, xm) {
        var Qm = this;
        return iQ((function*() {
          const am = Qm._client;
          if (!am) return;
          const Xm = {
              distinct_id: am.distinctId,
              token: am.projectToken,
              person_properties: {
                $lib: am.library.name,
                $lib_version: am.library.version
              }
            },
            Om = Qm._getValidEvaluationEnvironments();
          Om.length && (Xm.evaluation_contexts = Om);
          const nm = Qm._getValidFlagKeys();
          let gm;
          kQ(nm) || (Xm.flag_keys = nm);
          try {
            var Ym;
            const xm = null === (Ym = (yield am.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Xm,
              compression: Qm._config.compression,
              sentAt: "body",
              timeoutMs: Qm._config.requestTimeoutMs
            })).json) || void 0 === Ym ? void 0 : Ym.featureFlagPayloads;
            gm = (null == xm ? void 0 : xm[mm]) || void 0
          } catch (mm) {
            return void Qm._logger.error("Remote config feature flag request failed", mm)
          }
          try {
            xm(gm)
          } catch (mm) {
            Qm._logger.error("Remote config feature flag callback failed", mm)
          }
        }))()
      }
      isFeatureEnabled(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (xm.fresh && !this._flagsLoadedFromRemote) return xm.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + mm + Ey), xm.defaultValue;
        const Qm = this.getFeatureFlag(mm, xm);
        return kQ(Qm) ? xm.defaultValue : !!Qm
      }
      addFeatureFlagsHandler(mm) {
        this.featureFlagEventHandlers.push(mm)
      }
      removeFeatureFlagsHandler(mm) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((xm => xm !== mm))
      }
      receivedFeatureFlags(mm, xm, Qm) {
        this._receivedFeatureFlags(mm, xm, Qm)
      }
      _receivedFeatureFlags(mm, xm, Qm) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const am = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Xm = arguments.length > 4 ? arguments[4] : void 0,
            Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : wy;
          const nm = ((mm, xm) => {
              const Qm = mm.flags;
              if (Qm) {
                const xm = Object.fromEntries(Object.keys(Qm).map((mm => {
                    var xm;
                    return [mm, null !== (xm = Qm[mm].variant) && void 0 !== xm ? xm : Qm[mm].enabled]
                  }))),
                  am = Object.fromEntries(Object.keys(Qm).filter((mm => Qm[mm].enabled)).filter((mm => {
                    var xm;
                    return !kQ(null === (xm = Qm[mm].metadata) || void 0 === xm ? void 0 : xm.payload)
                  })).map((mm => {
                    var xm;
                    return [mm, null === (xm = Qm[mm].metadata) || void 0 === xm ? void 0 : xm.payload]
                  })));
                return PX(PX({}, mm), {}, {
                  featureFlags: xm,
                  featureFlagPayloads: am
                })
              }
              return mm.featureFlags && xm.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), mm
            })(mm, Om),
            cm = nm.flags,
            bm = nm.featureFlags,
            Vm = nm.featureFlagPayloads;
          if (!bm) return;
          const Dm = mm.requestId,
            um = mm.evaluatedAt;
          if (tQ(bm)) {
            Om.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const mm = {};
            if (bm)
              for (let xm = 0; bm.length > xm; xm++) mm[bm[xm]] = !0;
            return {
              [gm]: bm,
              [Fm]: mm,
              [em]: !1
            }
          }
          let tm = bm,
            Jm = Vm,
            Am = cm;
          if (null == Xm ? void 0 : Xm.partialResponse) {
            const mm = Object.keys(tm),
              Xm = Jm || {};
            tm = PX(PX({}, xm), tm), Jm = PX(PX({}, Qm), Xm), mm.forEach((mm => {
              mm in Xm || null == Jm || delete Jm[mm]
            })), Am = PX(PX({}, am), Am)
          } else if (mm.errorsWhileComputingFlags)
            if (cm) {
              const mm = new Set(Object.keys(cm).filter((mm => {
                var xm;
                return !(null === (xm = cm[mm]) || void 0 === xm ? void 0 : xm.failed)
              })));
              tm = PX(PX({}, xm), Object.fromEntries(Object.entries(tm).filter((xm => {
                let [Qm] = xm;
                return mm.has(Qm)
              }))));
              const Xm = Object.fromEntries(Object.entries(Jm || {}).filter((xm => {
                let [Qm] = xm;
                return mm.has(Qm)
              })));
              Jm = PX(PX({}, Qm), Xm), mm.forEach((mm => {
                mm in Xm || null == Jm || delete Jm[mm]
              })), Am = PX(PX({}, am), Object.fromEntries(Object.entries(Am || {}).filter((xm => {
                let [Qm] = xm;
                return mm.has(Qm)
              }))))
            } else tm = PX(PX({}, xm), tm), Jm = PX(PX({}, Qm), Jm), Am = PX(PX({}, am), Am);
          return PX(PX({
            [gm]: Object.keys(iy(tm)),
            [Fm]: tm || {},
            [Pm]: Jm || {},
            [Ym]: Am || {},
            [em]: !0 === mm.minimalFlagCalledEvents
          }, Dm ? {
            [ym]: Dm
          } : {}), um ? {
            [Km]: um
          } : {})
        }(mm, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Qm, this._logger);
        if (am)
          if (!1 === (null == Qm ? void 0 : Qm.persist)) {
            const mm = !kQ(this._client.kv.get(Fm));
            this._bootstrapState = am, mm || this._set(am)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(am, mm, !!(null == Qm ? void 0 : Qm.partialResponse)), this._set(am);
        else xm && this._fallBackToPersistedFlags();
        xm || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(xm)
      }
      override(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: mm,
          suppressWarning: xm
        })
      }
      overrideFeatureFlags(mm) {
        this._overrideFeatureFlags(mm)
      }
      _overrideFeatureFlags(mm) {
        if (this._client) {
          if (!1 === mm) return this._remove([tm, Jm]), this._fireFeatureFlagsCallbacks(), void Iy.info("All overrides cleared");
          if (tQ(mm)) return this._set({
            [tm]: My(mm)
          }), this._fireFeatureFlagsCallbacks(), void Iy.info("Flag overrides set", {
            flags: mm
          });
          if (mm && "object" == typeof mm && ("flags" in mm || "payloads" in mm)) {
            var xm;
            const Qm = mm;
            this._override_warning = Boolean(null !== (xm = Qm.suppressWarning) && void 0 !== xm && xm);
            const am = {},
              Xm = Qm.flags,
              Om = Qm.payloads;
            return Xm && (am[tm] = tQ(Xm) ? My(Xm) : Xm), Om && (am[Jm] = Om), Object.keys(am).length && this._set(am), !1 === Xm && !1 === Om ? this._remove([tm, Jm]) : !1 === Xm ? this._remove(tm) : !1 === Om && this._remove(Jm), this._fireFeatureFlagsCallbacks(), !1 === Xm ? Iy.info("Flag overrides cleared") : Xm && Iy.info("Flag overrides set", {
              flags: Xm
            }), void(!1 === Om ? Iy.info("Payload overrides cleared") : Om && Iy.info("Payload overrides set", {
              payloads: Om
            }))
          }
          if (mm && "object" == typeof mm) return this._set({
            [tm]: mm
          }), this._fireFeatureFlagsCallbacks(), void Iy.info("Flag overrides set", {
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
            flags: xm,
            flagVariants: Qm
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            mm(xm, Qm)
          } catch (mm) {
            this._logger.error("Error while running feature flags callback", mm)
          }
        }
        return () => this.removeFeatureFlagsHandler(mm)
      }
      updateEarlyAccessFeatureEnrollment(mm, xm, Qm) {
        var am;
        const Xm = (this._prop("$early_access_features") || []).find((xm => xm.flagKey === mm)),
          Om = {
            [`$feature_enrollment/${mm}`]: xm
          },
          nm = {
            $feature_flag: mm,
            $feature_enrollment: xm,
            $set: Om
          };
        Xm && (nm.$early_access_feature_name = Xm.name), Qm && (nm.$feature_enrollment_stage = Qm);
        const Ym = PX(PX({}, this.getFlagVariants()), {}, {
          [mm]: xm
        });
        null === (am = this._crossTabPersistence) || void 0 === am || am.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [mm],
          $enabled_feature_flags: [mm],
          $stored_person_properties: Object.keys(Om)
        }), this._set({
          [gm]: Object.keys(iy(Ym)),
          [Fm]: Ym,
          [Vm]: PX(PX({}, this._prop("$stored_person_properties") || {}), Om)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var cm;
          null === (cm = this._client) || void 0 === cm || cm.capture("$feature_enrollment_update", nm)
        } catch (mm) {
          this._logger.error("Failed to capture early access feature enrollment", mm)
        }
      }
      getEarlyAccessFeatures(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = arguments.length > 2 ? arguments[2] : void 0;
        const am = this._prop(nm);
        !am || xm ? this._getEarlyAccessFeatures(mm, Qm) : mm(am)
      }
      _getEarlyAccessFeatures(mm, xm) {
        var Qm = this;
        return iQ((function*() {
          const am = Qm._client;
          if (!am) return;
          const Xm = xm ? `&${xm.map((mm=>`stage=${mm}`)).join("&")}` : "";
          let Om;
          try {
            const mm = yield am.sendRequest(`/api/early_access_features/?token=${am.projectToken}${Xm}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!mm.json) return;
            Om = mm.json.earlyAccessFeatures, Qm._set({
              [nm]: Om
            })
          } catch (mm) {
            return void Qm._logger.error("Early access feature request failed", mm)
          }
          try {
            mm(Om)
          } catch (mm) {
            Qm._logger.error("Early access feature callback failed", mm)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const mm = this.getFlags(),
          xm = this.getFlagVariants();
        return {
          flags: mm.filter((mm => xm[mm])),
          flagVariants: Object.keys(xm).filter((mm => xm[mm])).reduce(((mm, Qm) => (mm[Qm] = xm[Qm], mm)), {})
        }
      }
      _fireFeatureFlagsCallbacks(mm) {
        this._rebuildEventProperties();
        const {
          flags: xm,
          flagVariants: Qm
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((am => {
          try {
            am(xm, Qm, {
              errorsLoading: mm
            })
          } catch (mm) {
            this._logger.error("Error while running feature flags callback", mm)
          }
        }))
      }
      setPersonPropertiesForFlags(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(mm, xm)
      }
      _setPersonPropertiesForFlags(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qm = this._prop("$stored_person_properties") || {},
          am = (null == mm ? void 0 : mm.$set) || ((null == mm ? void 0 : mm.$set_once) ? {} : mm),
          Xm = null == mm ? void 0 : mm.$set_once,
          Om = {};
        if (Xm)
          for (const nm in Xm)({}).hasOwnProperty.call(Xm, nm) && (nm in Qm || (Om[nm] = Xm[nm]));
        this._set({
          [Vm]: PX(PX(PX({}, Qm), Om), am)
        }), xm && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qm = PX({}, this._prop("$stored_person_properties") || {});
        mm.forEach((mm => {
          delete Qm[mm]
        })), this._set({
          [Vm]: Qm
        }), xm && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Vm), mm && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qm = this._prop("$stored_group_properties") || {},
          am = PX({}, Qm);
        for (const Xm of Object.keys(mm)) am[Xm] = PX(PX({}, Qm[Xm]), mm[Xm]);
        this._set({
          [bm]: am
        }), xm && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(mm) {
        if (mm) {
          const xm = this._prop("$stored_group_properties") || {};
          this._set({
            [bm]: PX(PX({}, xm), {}, {
              [mm]: {}
            })
          })
        } else this._remove(bm)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "bQ"), this._settleReloads(this._activeReloads, "bQ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const jy = En("[FeatureFlags]");
    var qy = class {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(mm, xm)
      }
      update(mm, xm) {
        this._snapshot = ((mm, xm) => {
          var Qm, am, Xm, Om, nm, gm, Ym, cm;
          return {
            bootstrap: {
              featureFlags: null !== (Qm = null === (am = mm.bootstrap) || void 0 === am ? void 0 : am.featureFlags) && void 0 !== Qm ? Qm : void 0,
              featureFlagPayloads: null !== (Xm = null === (Om = mm.bootstrap) || void 0 === Om ? void 0 : Om.featureFlagPayloads) && void 0 !== Xm ? Xm : void 0
            },
            remoteRequestsDisabled: xm,
            featureFlagsDisabled: !!mm.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!mm.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!mm.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: mm.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (nm = mm.remote_config_refresh_interval_ms) && void 0 !== nm ? nm : 3e5,
            idleRefreshBackoff: kQ(mm.remote_config_refresh_interval_ms),
            requestTimeoutMs: mm.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (gm = mm.feature_flag_request_max_retries) && void 0 !== gm ? gm : 1),
            compression: mm.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Ym = null !== (cm = mm.evaluation_contexts) && void 0 !== cm ? cm : mm.evaluation_environments) && void 0 !== Ym ? Ym : [],
            flagKeys: tQ(mm.flag_keys) ? mm.flag_keys : void 0
          }
        })(mm, xm), !mm.evaluation_environments || mm.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (jy.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), kQ(mm.flag_keys) || tQ(mm.flag_keys) || jy.error("Invalid flag_keys found:", mm.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const zy = mm => wQ(mm) && ("RangeError" === mm.name && 0 === mm.message.indexOf("Maximum call stack size exceeded") || "InternalError" === mm.name && "too much recursion" === mm.message),
      Ly = En("[Error tracking]"),
      Cy = "webkit-masked-url:",
      Ry = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Hy = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Cy],
      me = ["__firefox__", "__gCrWeb"],
      xe = "Refusing to render web experiment since the viewer is a likely bot",
      Qe = {
        icontains: (mm, xm) => xm.toLowerCase().indexOf(mm.toLowerCase()) > -1,
        not_icontains: (mm, xm) => -1 === xm.toLowerCase().indexOf(mm.toLowerCase()),
        regex: (mm, xm) => aK(xm, mm),
        not_regex: (mm, xm) => !aK(xm, mm),
        exact: (mm, xm) => xm === mm,
        is_not: (mm, xm) => xm !== mm
      },
      ae = En("[Conversations]"),
      Xe = "Conversations not available yet.";

    function Oe(mm, xm) {
      var Qm, am, Xm, Om, nm, gm, Ym;
      const cm = null !== (Qm = null == mm ? void 0 : mm.flushIntervalMs) && void 0 !== Qm ? Qm : 3e3,
        Km = null !== (am = null == mm ? void 0 : mm.maxBufferSize) && void 0 !== am ? am : 100,
        ym = (null == xm ? void 0 : xm.consoleCapture) ? void 0 : null !== (Xm = null == mm ? void 0 : mm.maxLogsPerInterval) && void 0 !== Xm ? Xm : 1e3,
        em = kQ(ym) ? Math.max(Km, 2048) : Math.max(Km, ym),
        Fm = PX(PX({}, function() {
          let mm = "",
            xm = "";
          try {
            var Qm;
            const am = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Xm = null == am || null === (Qm = am.navigator) || void 0 === Qm ? void 0 : Qm.userAgent;
            Xm && ([mm, xm] = Ca(Xm))
          } catch (mm) {}
          return function(mm, xm) {
            const Qm = function(mm) {
              if (mm) return {}.hasOwnProperty.call(tn, mm) ? tn[mm] : mm
            }(mm);
            return PX(PX({}, Qm ? {
              "os.name": Qm
            } : {}), xm ? {
              "os.version": xm
            } : {})
          }(mm, xm)
        }()), null == mm ? void 0 : mm.resourceAttributes);
      return {
        serviceName: null !== (Om = null !== (nm = null == Fm ? void 0 : Fm["service.name"]) && void 0 !== nm ? nm : null == mm ? void 0 : mm.serviceName) && void 0 !== Om ? Om : null == xm ? void 0 : xm.serviceNameDefault,
        serviceVersion: null !== (gm = null == Fm ? void 0 : Fm["service.version"]) && void 0 !== gm ? gm : null == mm ? void 0 : mm.serviceVersion,
        environment: null !== (Ym = null == Fm ? void 0 : Fm["deployment.environment"]) && void 0 !== Ym ? Ym : null == mm ? void 0 : mm.environment,
        resourceAttributes: Fm,
        beforeSend: null == mm ? void 0 : mm.beforeSend,
        flushIntervalMs: cm,
        maxBufferSize: Km,
        maxQueueSize: em,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: cm,
        maxLogsPerInterval: ym,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const ne = ["debug", "log", "warn", "error", "info"],
      ge = mm => {
        for (; null == mm ? void 0 : mm.__rrweb_original__;) mm = mm.__rrweb_original__;
        return mm
      },
      Ye = "console",
      ve = "__posthogHandledLogsRequestError",
      ce = (mm, xm) => {
        const Qm = mm instanceof Error ? mm : new Error(xm);
        return Qm[ve] = !0, Qm
      },
      Ke = mm => !!mm && "object" == typeof mm && !0 === mm[ve];
    var ye = class {
      get _coreLogger() {
        var mm = this;
        return PX(PX({}, this._logger), {}, {
          error: function() {
            for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
            Qm.some(Ke) || mm._logger.error(...Qm)
          }
        })
      }
      constructor(mm, xm) {
        var Qm;
        this._configSource = mm, this._getSdkContext = xm, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = En("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var mm, xm;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (mm = this._core) || void 0 === mm || mm.onReconnect(), null === (xm = this._consoleCore) || void 0 === xm || xm.onReconnect())
        }, this._isLogsEnabled = !!(null === (Qm = mm.get()) || void 0 === Qm ? void 0 : Qm.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (am) {
            this._window = void 0
          }
          this._window && (Rn(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(mm, xm, Qm, am) {
        this._listenForReconnect();
        const Xm = Oe(this._configSource.get(), Qm);
        return [new Gn(this._createHost(mm, xm), Xm, this._coreLogger, (() => this._getSdkContext()), (mm => mm()), void 0, am), Xm]
      }
      _getCore() {
        const mm = this._configSource.get();
        var xm;
        return this._core && this._resolvedFrom === mm || (null === (xm = this._core) || void 0 === xm || xm.reset(), this._resolvedFrom = mm, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (mm => {
          this._queue = mm
        }))), this._core
      }
      _getConsoleCore() {
        const mm = this._configSource.get();
        var xm;
        return this._consoleCore && this._consoleResolvedFrom === mm || (null === (xm = this._consoleCore) || void 0 === xm || xm.reset(), this._consoleResolvedFrom = mm, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (mm => {
          this._consoleQueue = mm
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Ye)), this._consoleCore
      }
      setup(mm) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = mm, this._logger = mm.logger.createLogger("[logs]"), Zy(mm.kv.initialize(), (() => {
          this._disposed || this._finishSetup(mm)
        }))
      }
      _finishSetup(mm) {
        var xm;
        this._listenForReconnect(), (null === (xm = this._configSource.get()) || void 0 === xm ? void 0 : xm.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && mm.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Qm = !1;
        const am = mm.onRemoteConfig((mm => {
          var xm;
          Qm = mm.ok && !0 === (null === (xm = mm.config.logs) || void 0 === xm ? void 0 : xm.captureConsoleLogs), this.onRemoteConfig(mm)
        }));
        this._disposed ? am.dispose() : (this._remoteConfigSubscription = am, Qm || this.loadIfEnabled())
      }
      dispose() {
        var mm, xm, Qm, am, Xm, Om, nm;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (xm = this._window) || void 0 === xm || xm.removeEventListener("online", this._onReconnect), null === (Qm = this._consoleLogsDispose) || void 0 === Qm || Qm.call(this), this._consoleLogsDispose = void 0, null === (am = this._core) || void 0 === am || am.clearQueue(), null === (Xm = this._consoleCore) || void 0 === Xm || Xm.clearQueue(), null === (Om = this._core) || void 0 === Om || Om.reset(), null === (nm = this._consoleCore) || void 0 === nm || nm.reset())
      }
      onRemoteConfig(mm) {
        var xm, Qm;
        if (this._disposed) return;
        const am = mm.ok ? null === (xm = mm.config.logs) || void 0 === xm ? void 0 : xm.captureConsoleLogs : void 0;
        rQ(am) ? this._stopRecorderStartedByPersistedHint() : (null === (Qm = this._client) || void 0 === Qm || Qm.kv.set(this._configSource.captureHintKey, !!am), am ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var mm, xm, Qm, am;
        this._stopConsoleRecorder(), null === (mm = this._core) || void 0 === mm || mm.clearQueue(), this._queue = [], null === (xm = this._core) || void 0 === xm || xm.reset(), null === (Qm = this._consoleCore) || void 0 === Qm || Qm.clearQueue(), this._consoleQueue = [], null === (am = this._consoleCore) || void 0 === am || am.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(mm) {
        !this._disposed && this._client && this._getCore().captureLog(mm)
      }
      captureConsoleLog(mm) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(mm)
      }
      captureBufferedConsoleLog(mm, xm, Qm) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(mm, {
          context: xm,
          occurredAtMs: Qm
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
        var mm, xm = this;
        if (this._isRecordingConsole || !(null === (mm = this._window) || void 0 === mm ? void 0 : mm.console)) return;
        const Qm = Oe(this._configSource.get()).maxBufferSize;
        let am = !0;
        this._consoleRecorderUnpatchers.push((() => {
          am = !1
        }));
        for (const Xm of ne) {
          let Om;
          try {
            Om = ge(this._window.console[Xm])
          } catch (mm) {
            continue
          }
          Om && this._consoleRecorderUnpatchers.push(Oy(this._window.console, Xm, (mm => {
            const nm = function() {
              for (var Om = arguments.length, nm = new Array(Om), gm = 0; gm < Om; gm++) nm[gm] = arguments[gm];
              try {
                am && xm._recordConsoleEntry(Xm, nm, Qm)
              } catch (Xm) {}
              return mm.apply(xm._window.console, nm)
            };
            return nm.__rrweb_original__ = Om, nm
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(mm, xm, Qm) {
        var am;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== xm.length)
          if (null === (am = this._client) || void 0 === am ? void 0 : am.canCapture) {
            if (Qm > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: mm,
                  args: xm,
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
          trace: (mm, xm) => this.captureLog({
            body: mm,
            level: "trace",
            attributes: xm
          }),
          debug: (mm, xm) => this.captureLog({
            body: mm,
            level: "debug",
            attributes: xm
          }),
          info: (mm, xm) => this.captureLog({
            body: mm,
            level: "info",
            attributes: xm
          }),
          warn: (mm, xm) => this.captureLog({
            body: mm,
            level: "warn",
            attributes: xm
          }),
          error: (mm, xm) => this.captureLog({
            body: mm,
            level: "error",
            attributes: xm
          }),
          fatal: (mm, xm) => this.captureLog({
            body: mm,
            level: "fatal",
            attributes: xm
          })
        }), this._capture_logger
      }
      flushLogs(mm) {
        this._client && (mm ? this._flushViaTransport(mm) : (this._core && this._core.flush().catch((mm => this._logFlushError(mm))), this._consoleCore && this._consoleCore.flush().catch((mm => this._logFlushError(mm)))))
      }
      flush() {
        var mm = this;
        return iQ((function*() {
          var xm, Qm;
          const am = null === (xm = mm._core) || void 0 === xm ? void 0 : xm.flush().catch((xm => mm._logFlushError(xm))),
            Xm = null === (Qm = mm._consoleCore) || void 0 === Qm ? void 0 : Qm.flush().catch((xm => mm._logFlushError(xm)));
          yield am, yield Xm
        }))()
      }
      _logFlushError(mm) {
        Ke(mm) || this._logger.error("PostHog logs flush failed:", mm)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const mm = this._getConsoleLoader();
        if (mm) {
          this._isLoading = !0;
          try {
            mm(((mm, xm) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (mm || !xm) this._logger.error("Could not load logs script", mm), this._stopConsoleRecorder();
                else {
                  const mm = this._takeConsoleBuffer();
                  this._consoleLogsDispose = xm.initialize(this._client), this._isLoaded = !0, mm.length > 0 && xm.replay(this._client, mm)
                }
            }))
          } catch (mm) {
            throw this._isLoading = !1, mm
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(mm, xm) {
        const Qm = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Qm.canCapture
          },
          getPersistedProperty: xm => xm === vQ.LogsQueue ? mm() : void 0,
          setPersistedProperty(mm, Qm) {
            mm === vQ.LogsQueue && xm(null != Qm ? Qm : [])
          },
          _sendLogsBatch: mm => this._sendLogsBatch(mm),
          getLibraryId: () => Qm.library.name,
          getLibraryVersion: () => Qm.library.version
        }
      }
      _sendLogsBatch(mm) {
        return new Promise((xm => {
          if (IY(this._consecutiveStatusZeroFailures, 3)) return void xm({
            kind: "fatal",
            error: ce(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Qm = !1;
          const am = mm => {
              Qm || (Qm = !0, clearTimeout(Xm), xm(mm))
            },
            Xm = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), am({
                kind: "retry-later",
                error: ce(void 0, "logs request timed out")
              })
            }), 9e4),
            Om = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: mm,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((mm => {
            var xm;
            const Qm = mm.statusCode;
            this._trackEndpointReachability(Qm, Om), Qm >= 200 && 300 > Qm ? am({
              kind: "ok"
            }) : 413 === Qm ? am({
              kind: "too-large"
            }) : 0 !== Qm && 408 !== Qm && 429 !== Qm && 500 > Qm ? am({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Qm}`)
            }) : 0 === Qm ? (mm.error || this._logger.warn("Logs request failed before receiving an HTTP response"), am({
              kind: "retry-later",
              error: ce(mm.error, "logs request failed before receiving an HTTP response")
            })) : am({
              kind: "retry-later",
              error: null !== (xm = mm.error) && void 0 !== xm ? xm : new Error(`logs request failed with status ${Qm}`)
            })
          }), (mm => {
            am({
              kind: "retry-later",
              error: mm
            })
          }))
        }))
      }
      _trackEndpointReachability(mm, xm) {
        (0 !== mm || xm) && (this._consecutiveStatusZeroFailures = EY(mm, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(mm) {
        this._queue.length > 0 && this._drainQueueViaTransport(mm, this._queue, this._resolvedConfig, this._client.library.name, (mm => {
          this._queue = mm
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(mm, this._consoleQueue, this._consoleResolvedConfig, Ye, (mm => {
          this._consoleQueue = mm
        }))
      }
      _drainQueueViaTransport(mm, xm, Qm, am, Xm) {
        if (0 === xm.length) return;
        const Om = xm.map((mm => mm.record));
        Xm([]);
        const nm = Tn(Om, Sn(Qm, this._client.library.name, this._client.library.version), am, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: nm,
          compression: "best-available",
          transport: mm,
          timeoutMs: 6e4
        }).catch((mm => this._logFlushError(mm)))
      }
    };
    const ee = En("[NetworkMetrics]"),
      Fe = () => {
        var mm;
        return (null == Cx || null === (mm = Cx.performance) || void 0 === mm ? void 0 : mm.now) ? Cx.performance.now() : Date.now()
      },
      be = {
        "http:": 80,
        "https:": 443
      },
      Ve = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      De = (mm, xm) => {
        var Qm;
        const am = String(xm);
        return {
          method: String(mm).toUpperCase(),
          url: (null === (Qm = pY(am)) || void 0 === Qm ? void 0 : Qm.href) || am
        }
      },
      ue = function(mm, xm, Qm, am, Xm, Om) {
        let nm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var gm, Ym;
          const cm = Xm();
          if (!cm) return;
          const Km = Qm || void 0,
            ym = Fe() - am,
            em = pY(xm.url);
          if (em && "http:" !== em.protocol && "https:" !== em.protocol) return;
          const Fm = {
              url: (null == em ? void 0 : em.href) || xm.url,
              method: xm.method
            },
            bm = JQ(cm.name) ? cm.name(Fm) : oQ(cm.name) ? cm.name : "http.client.request.duration";
          if (!bm) return;
          const Vm = nm && !Km ? void 0 : ((mm, xm) => mm ? 400 > mm ? void 0 : String(mm) : (null == xm ? void 0 : xm.name) || "_OTHER")(Km, Om),
            Dm = PX(PX(PX(PX(PX({}, (mm => {
              const xm = Ve.has(mm) ? mm : "_OTHER";
              return PX({
                "http.request.method": xm
              }, "_OTHER" === xm && mm !== xm ? {
                "http.request.method_original": mm
              } : {})
            })(Fm.method)), em ? (mm => {
              return {
                "server.address": mm.hostname.startsWith("[") && mm.hostname.endsWith("]") ? mm.hostname.slice(1, -1) : mm.hostname,
                "server.port": Number(mm.port) || be[mm.protocol],
                "url.scheme": mm.protocol.slice(0, -1),
                "url.template": (xm = mm.pathname, xm.split("/").map((mm => (mm => /^\d+$/.test(mm) || mm.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(mm))(mm) ? ":id" : mm)).join("/"))
              };
              var xm
            })(em) : {}), Km ? {
              "http.response.status_code": Km
            } : {}), Vm ? {
              "error.type": Vm
            } : {}), null === (gm = cm.attributes) || void 0 === gm ? void 0 : gm.call(cm, Fm, {
              status: Km,
              durationMs: ym
            }));
          null === (Ym = mm.metrics) || void 0 === Ym || Ym.histogram(bm, ym, {
            unit: "ms",
            attributes: Dm
          })
        } catch (mm) {
          ee.error("Failed to record network metric", mm)
        }
      },
      Pe = () => {},
      te = (mm, xm) => JQ(null == Cx ? void 0 : Cx.fetch) ? Oy(Cx, "fetch", (Qm => function() {
        for (var am = arguments.length, Xm = new Array(am), Om = 0; Om < am; Om++) Xm[Om] = arguments[Om];
        const nm = Fe(),
          gm = Qm.apply(this, Xm);
        if (!xm()) return gm;
        try {
          var Ym, cm, Km;
          const [Qm, am] = Xm, Om = De(null !== (Ym = null !== (cm = null == am ? void 0 : am.method) && void 0 !== cm ? cm : null == Qm ? void 0 : Qm.method) && void 0 !== Ym ? Ym : "GET", null !== (Km = null == Qm ? void 0 : Qm.url) && void 0 !== Km ? Km : Qm);
          return gm.then((Qm => (ue(mm, Om, null == Qm ? void 0 : Qm.status, nm, xm, void 0, !0), Qm)), (Qm => {
            throw ue(mm, Om, void 0, nm, xm, Qm), Qm
          }))
        } catch (mm) {
          return ee.error("Failed to observe fetch", mm), gm
        }
      })) : Pe,
      Je = (mm, xm) => {
        var Qm;
        const am = null == Cx || null === (Qm = Cx.XMLHttpRequest) || void 0 === Qm ? void 0 : Qm.prototype;
        if (!am) return Pe;
        const Xm = new WeakMap,
          Om = Oy(am, "open", (mm => function() {
            for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
            try {
              (() => Jc.has(this))() || Xm.set(this, De(Qm[0], Qm[1]))
            } catch (mm) {
              ee.error("Failed to observe XHR open", mm)
            }
            return mm.apply(this, Qm)
          })),
          nm = Oy(am, "send", (Qm => function() {
            let am;
            try {
              const Qm = Xm.get(this);
              if (Qm && xm()) {
                const Xm = Fe();
                am = () => {
                  this.removeEventListener("loadend", am), ue(mm, Qm, this.status, Xm, xm)
                }, Rn(this, "loadend", am)
              }
            } catch (mm) {
              ee.error("Failed to observe XHR send", mm)
            }
            try {
              for (var Om = arguments.length, nm = new Array(Om), gm = 0; gm < Om; gm++) nm[gm] = arguments[gm];
              return Qm.apply(this, nm)
            } catch (mm) {
              throw am && this.removeEventListener("loadend", am), mm
            }
          }));
        return () => {
          Om(), nm()
        }
      },
      Ae = new WeakMap,
      Ze = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      ke = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function oe(mm) {
      if (mm) return !0 === mm ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== mm.intent,
        model: !1 !== mm.model
      }
    }

    function Se(mm, xm) {
      return {}.hasOwnProperty.call(mm, xm)
    }

    function Te(mm, xm) {
      const Qm = Object.create(mm);
      return xm && Object.defineProperty(Qm, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: xm
      }), Qm
    }

    function re(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!oQ(mm)) return;
      const am = mm.trim();
      return am ? (Qm ? function(mm, xm) {
        return function(mm) {
          return mm.length >= 10240 && (rO.test(mm) || function(mm) {
            const xm = GO.exec(mm);
            if (!xm) return !1;
            let Qm;
            try {
              Qm = decodeURIComponent(mm.slice(xm[0].length))
            } catch (mm) {
              return !1
            }
            return fO.test(Qm.replace(/[\r\n]/g, ""))
          }(mm) || sO.test(mm) && dO.test(mm))
        }(mm) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(mm, xm, Qm) {
          const am = 4 * Qm.maxStringLength;
          if (mm.length > am) {
            const Xm = xm(mm.slice(0, function(mm, xm) {
              let Qm = xm;
              for (; Qm > 0 && !wO.test(mm[Qm - 1]);) Qm--;
              return Qm
            }(mm, am)));
            if (Xm.length >= 2 * Qm.maxStringLength) return Xm + Qm.truncationSuffix
          }
          return xm(mm)
        }(mm, (mm => function(mm) {
          return Yn(mm, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(mm) {
          let xm = mm.replace(iO, " ");
          return xm = xm.replace(WO, TO), xm = xm.replace(jO, TO), xm = xm.replace(qO, `$1${TO}`), xm = xm.replace(LO, Kn), xm = xm.replace(zO, TO), xm = xm.replace(RO, `$1${TO}`), xm = xm.replace(HO, `$1${TO}`), xm
        }(vn(mm)))), xm)
      }(am, ke) : am).slice(0, xm) : void 0
    }

    function de(mm) {
      try {
        return AQ(mm) && !0 === mm.isError
      } catch (mm) {
        return !1
      }
    }
    const se = {
        featureFlags: class extends Wy {
          constructor(mm) {
            const xm = new qy(mm.config, mm._shouldDisableFlags());
            super(xm), this.name = JK, this._instance = mm, this._mutableConfigSource = xm
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(mm, xm) {
            this._mutableConfigSource.update(mm, xm), this._onConfigUpdated()
          }
        }
      },
      Ge = {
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
            var mm, xm;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (mm = null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm ? void 0 : xm.status) && void 0 !== mm ? mm : this._recordingStatus
          }
          constructor(mm) {
            if (this._instance = mm, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = yy, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var mm, xm;
                if (!(null == mQ ? void 0 : mQ.visibilityState) || "visible" === mQ.visibilityState) return !0;
                const Qm = null == Cx || null === (mm = Cx.performance) || void 0 === mm || null === (xm = mm.getEntriesByType) || void 0 === xm ? void 0 : xm.call(mm, "visibility-state");
                return !(null == Qm ? void 0 : Qm.length) || Qm.some((mm => "visible" === mm.name))
              })(), this._onVisibilityChange = () => {
                var mm, xm;
                "visible" === (null == mQ ? void 0 : mQ.visibilityState) && (this._documentWasEverVisible = !0, null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || null === (xm = mm.setDocumentWasEverVisible) || void 0 === xm || xm.call(mm, !0))
              }, !this._instance.sessionManager) throw Fy.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == mQ ? void 0 : mQ.addEventListener) && Rn(mQ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: mm = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var xm;
            this._sessionRecordingDisposed = !0, null == mQ || null === (xm = mQ.removeEventListener) || void 0 === xm || xm.call(mQ, "visibilitychange", this._onVisibilityChange), mm ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var mm;
            const xm = !!(null === (mm = this._instance.get_property("$session_recording_remote_config")) || void 0 === mm ? void 0 : mm.enabled),
              Qm = !this._config.disable_session_recording,
              am = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Cx && xm && Qm && !am
          }
          startIfEnabledOrStop(mm) {
            var xm;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm ? void 0 : xm.isStarted)) return;
            const Qm = !kQ(Object.assign) && !kQ(Array.from);
            this._isRecordingEnabled && Qm ? (this._lazyLoadAndStart(mm), Fy.info("starting")) : (this._recordingStatus = yy, this.stopRecording())
          }
          _lazyLoadAndStart(mm) {
            var xm, Qm;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = ey), (null == YQ || null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.rrweb) || void 0 === xm ? void 0 : xm.record) && (null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm ? void 0 : Qm.initSessionRecording)) this._onScriptLoaded(mm);
              else {
                var am, Xm;
                const xm = this._instance.sessionManager;
                null === (am = YQ.__PosthogExtensions__) || void 0 === am || null === (Xm = am.loadExternalDependency) || void 0 === Xm || Xm.call(am, this._instance, this._scriptName, (Qm => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === xm) return Qm ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Fy.error("could not load recorder", Qm)) : void this._onScriptLoaded(mm);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var mm, xm;
            null === (mm = this._persistFlagsOnSessionListener) || void 0 === mm || mm.call(this), this._persistFlagsOnSessionListener = void 0, null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm || xm.stop()
          }
          _discardRecording() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var xm, Qm;
            null === (xm = this._persistFlagsOnSessionListener) || void 0 === xm || xm.call(this), this._persistFlagsOnSessionListener = void 0, null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm || Qm.discard({
              discardProducerEvents: mm
            })
          }
          _resetSampling() {
            var mm, xm;
            null === (mm = this._persistence) || void 0 === mm || mm.unregister("$session_is_sampled"), null === (xm = this._persistence) || void 0 === xm || xm.unregister("$replay_sample_rate")
          }
          _validateSampleRate(mm, xm) {
            if (rQ(mm)) return null;
            const Qm = dQ(mm) ? mm : parseFloat(mm);
            return "number" != typeof(am = Qm) || !Number.isFinite(am) || 0 > am || am > 1 ? (Fy.warn(`${xm} must be between 0 and 1. Ignoring invalid value:`, mm), null) : Qm;
            var am
          }
          _persistRemoteConfig(mm) {
            if (this._persistence) {
              var xm, Qm;
              const am = this._persistence,
                Xm = () => {
                  var xm;
                  const Qm = !1 === mm.sessionRecording ? void 0 : mm.sessionRecording,
                    Xm = this._validateSampleRate(null === (xm = this._config.session_recording) || void 0 === xm ? void 0 : xm.sampleRate, "session_recording.sampleRate"),
                    Om = this._validateSampleRate(null == Qm ? void 0 : Qm.sampleRate, "remote config sampleRate"),
                    nm = null != Xm ? Xm : Om;
                  rQ(nm) && this._resetSampling();
                  const gm = null == Qm ? void 0 : Qm.minimumDurationMilliseconds;
                  am.register({
                    [Wm]: PX(PX({
                      cache_timestamp: Date.now(),
                      enabled: !!Qm
                    }, Qm), {}, {
                      networkPayloadCapture: PX({
                        capturePerformance: mm.capturePerformance
                      }, null == Qm ? void 0 : Qm.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Qm ? void 0 : Qm.recordCanvas,
                        fps: null == Qm ? void 0 : Qm.canvasFps,
                        quality: null == Qm ? void 0 : Qm.canvasQuality
                      },
                      sampleRate: nm,
                      minimumDurationMilliseconds: kQ(gm) ? null : gm,
                      endpoint: null == Qm ? void 0 : Qm.endpoint,
                      triggerMatchType: null == Qm ? void 0 : Qm.triggerMatchType,
                      masking: null == Qm ? void 0 : Qm.masking,
                      urlTriggers: null == Qm ? void 0 : Qm.urlTriggers,
                      version: null == Qm ? void 0 : Qm.version,
                      triggerGroups: null == Qm ? void 0 : Qm.triggerGroups
                    })
                  })
                };
              Xm(), null === (xm = this._persistFlagsOnSessionListener) || void 0 === xm || xm.call(this), this._persistFlagsOnSessionListener = null === (Qm = this._instance.sessionManager) || void 0 === Qm ? void 0 : Qm.onSessionId(Xm)
            }
          }
          onRemoteConfig(mm) {
            const xm = mm.ok ? mm.config : void 0;
            return xm && "sessionRecording" in xm ? !1 === xm.sessionRecording ? (this._persistRemoteConfig(xm), void this._discardRecording()) : (this._persistRemoteConfig(xm), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Gx]: !0
            }), Fy.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Qm;
            (null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm ? void 0 : Qm.log) ? this._lazyLoadedSessionRecording.log(mm, xm): Fy.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var mm, xm;
            const Qm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.get_property(Wm);
            return (null == Qm || null === (xm = Qm.scriptConfig) || void 0 === xm ? void 0 : xm.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const mm = this._instance.get_property(Wm);
            if (!mm) return !1;
            let xm;
            try {
              xm = "object" == typeof mm ? mm : JSON.parse(mm)
            } catch (mm) {
              return Fy.warn("persisted remote config for session recording is invalid and will be ignored", mm), !1
            }
            return !rQ(xm.cache_timestamp) && 36e5 >= Date.now() - xm.cache_timestamp
          }
          _onScriptLoaded(mm) {
            var xm, Qm, am;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.initSessionRecording)) return Fy.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [sx]: !0
              });
              var Xm;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Xm = YQ.__PosthogExtensions__) || void 0 === Xm ? void 0 : Xm.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Fy.info("persisted remote config is stale, requesting fresh config before starting"), void new pv(this._instance).load()
              }
              this._recordingStatus = ey, null === (Qm = (am = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Qm || Qm.call(am, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(mm)
            } else this._recordingStatus = yy
          }
          onRRwebEmit(mm) {
            var xm, Qm;
            null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm || null === (Qm = xm.onRRwebEmit) || void 0 === Qm || Qm.call(xm, mm)
          }
          overrideLinkedFlag() {
            var mm, xm;
            this._lazyLoadedSessionRecording || null === (xm = this._persistence) || void 0 === xm || xm.register({
              $replay_override_linked_flag: !0
            }), null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || mm.overrideLinkedFlag()
          }
          overrideSampling() {
            var mm, xm;
            this._lazyLoadedSessionRecording || null === (xm = this._persistence) || void 0 === xm || xm.register({
              $replay_override_sampling: !0
            }), null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || mm.overrideSampling()
          }
          overrideTrigger(mm) {
            var xm, Qm;
            this._lazyLoadedSessionRecording || null === (Qm = this._persistence) || void 0 === Qm || Qm.register({
              ["url" === mm ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm || xm.overrideTrigger(mm)
          }
          get sdkDebugProperties() {
            var mm;
            const xm = {};
            for (const am of by) {
              var Qm;
              const mm = null === (Qm = this._instance.sessionPersistence) || void 0 === Qm ? void 0 : Qm.get_property(am);
              kQ(mm) || (xm[am] = mm)
            }
            return PX(PX({}, xm), (null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm ? void 0 : mm.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(mm, xm) {
            var Qm;
            return !!(null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm ? void 0 : Qm.tryAddCustomEvent(mm, xm))
          }
          flushBeforeIdentityReset() {
            var mm, xm;
            null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || null === (xm = mm.flushBeforeIdentityReset) || void 0 === xm || xm.call(mm)
          }
        }
      },
      fe = {
        autocapture: class extends my {
          constructor(mm) {
            super(new xy(mm)), this.instance = mm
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
            this.isEnabled && (In.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, In.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Cx && Cx.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(mm) {
            var xm;
            if (!Cx || (null === (xm = Cx.history[mm]) || void 0 === xm ? void 0 : xm.__posthog_wrapped__)) return;
            const Qm = this;
            Oy(Cx.history, mm, (xm => function(am, Xm, Om) {
              var nm;
              Qm._isUrlChanging(Om) && Qm._flushPendingPageview(), xm.call(this, am, Xm, Om), Qm._capturePageview(mm, !Qm._isFlushingPageview && "popstate" !== (null == Cx || null === (nm = Cx.event) || void 0 === nm ? void 0 : nm.type))
            }))
          }
          _getCurrentLocation() {
            const mm = null == Cx ? void 0 : Cx.location;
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
            } : AQ(mm) ? mm : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(mm) {
            const xm = this._getCaptureOptions(),
              Qm = this._lastLocation;
            return !(!Qm || !(xm.path && mm.pathname !== Qm.pathname || xm.search && mm.search !== Qm.search || this._shouldCaptureHashChanges(xm) && mm.hash !== Qm.hash))
          }
          _capturePageview(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              xm || this._flushPendingPageview();
              const Qm = this._getCurrentLocation();
              if (!Qm) return;
              if (this._hasLocationChanged(Qm)) {
                const Qm = () => this._instance.capture(jx, {
                  navigation_type: mm
                });
                xm ? (this._pendingPageview = Qm, Promise.resolve().then((() => this._flushPendingPageview()))) : Qm()
              }
              this._lastLocation = Qm
            } catch (xm) {
              In.error(`Error capturing ${mm} pageview`, xm)
            }
          }
          _isUrlChanging(mm) {
            var xm, Qm;
            return !(rQ(mm) || !Cx) && (null === (xm = pY(String(mm))) || void 0 === xm ? void 0 : xm.href) !== (null === (Qm = Cx.location) || void 0 === Qm ? void 0 : Qm.href)
          }
          _flushPendingPageview() {
            const mm = this._pendingPageview;
            if (mm) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                mm()
              } catch (mm) {
                In.error("Error capturing deferred pageview", mm)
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
            Rn(Cx, "popstate", mm), this._popstateListener = () => {
              Cx && Cx.removeEventListener("popstate", mm)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const mm = () => {
              this._capturePageview("hashchange")
            };
            Rn(Cx, "hashchange", mm), this._hashchangeListener = () => {
              Cx && Cx.removeEventListener("hashchange", mm)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(mm) {
            var xm;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = mm, this._enabledServerSide = !!(null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.props[Nm]), this.rageclicks = new zK(mm.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let mm = 5e3;
            return AQ(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (mm = this._config.capture_heatmaps.flush_interval_milliseconds), mm
          }
          get isEnabled() {
            return rQ(this._config.capture_heatmaps) ? rQ(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Vy.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var mm;
              clearInterval(null !== (mm = this._flushInterval) && void 0 !== mm ? mm : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(mm) {
            if (!mm.ok) return;
            const xm = mm.config;
            if (!("heatmaps" in xm)) return;
            const Qm = !!xm.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Nm]: Qm
            }), this._enabledServerSide = Qm, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const mm = this._buffer;
            return this._buffer = void 0, mm
          }
          _onDeadClick(mm) {
            Dy(mm.originalEvent) && this._onClick(mm.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == mQ ? void 0 : mQ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Cx && mQ && (this._flushHandler = this._flush.bind(this), Rn(Cx, Wx, this._flushHandler), this._onClickHandler = mm => this._onClick(mm || (null == Cx ? void 0 : Cx.event)), Rn(mQ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = mm => this._onMouseMove(mm || (null == Cx ? void 0 : Cx.event)), Rn(mQ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new kY(this.instance, AY, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Rn(mQ, Am, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var mm;
            Cx && mQ && (this._flushHandler && Cx.removeEventListener(Wx, this._flushHandler), this._onClickHandler && mQ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && mQ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && mQ.removeEventListener(Am, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (mm = this._deadClicksCapture) || void 0 === mm || mm.stop(), this._initialized = !1)
          }
          _getProperties(mm, xm) {
            const Qm = this.instance.scrollManager.scrollY(),
              am = this.instance.scrollManager.scrollX(),
              Xm = this.instance.scrollManager.scrollElement(),
              Om = function(mm, xm, Qm) {
                let am = mm;
                for (; am && Gg(am) && !fg(am, "body");) {
                  if (am === Qm) return !1;
                  let gm;
                  try {
                    var Xm, Om, nm;
                    gm = null === (Xm = null !== (Om = null === (nm = am.ownerDocument) || void 0 === nm ? void 0 : nm.defaultView) && void 0 !== Om ? Om : Cx) || void 0 === Xm ? void 0 : Xm.getComputedStyle(am).position
                  } catch (mm) {
                    return !1
                  }
                  if (eQ(xm, gm)) return !0;
                  am = Wg(am)
                }
                return !1
              }(pg(mm), ["fixed", "sticky"], Xm);
            return {
              x: mm.clientX + (Om ? 0 : am),
              y: mm.clientY + (Om ? 0 : Qm),
              target_fixed: Om,
              type: xm
            }
          }
          _onClick(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Qm;
            if (sg(mm.target) || !Dy(mm)) return;
            const am = this._getProperties(mm, xm);
            (null === (Qm = this.rageclicks) || void 0 === Qm ? void 0 : Qm.isRageClick(mm.clientX, mm.clientY, (new Date).getTime())) && XY(pg(mm), this.instance.config.rageclick) && this._capture(PX(PX({}, am), {}, {
              type: "rageclick"
            })), this._capture(am)
          }
          _onMouseMove(mm) {
            !sg(mm.target) && Dy(mm) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(mm, "mousemove"))
            }), 500))
          }
          _capture(mm) {
            if (!Cx) return;
            const xm = this._config.disable_capture_url_hashes ? KX(Cx.location.href) : Cx.location.href,
              Qm = this._config.custom_personal_data_properties,
              am = this._config.mask_personal_data_properties ? [...WY, ...Qm || []] : [],
              Xm = MY(xm, am, qY);
            this._buffer = this._buffer || {}, this._buffer[Xm] || (this._buffer[Xm] = []), this._buffer[Xm].push(mm)
          }
          _flush() {
            this._buffer && !ZQ(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: kY,
        webVitalsAutocapture: class {
          constructor(mm) {
            var xm;
            this._instance = mm, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", PX({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((mm, xm) => PX(PX({}, mm), {}, {
                [`$web_vitals_${xm.name}_event`]: PX({}, xm),
                [`$web_vitals_${xm.name}_value`]: xm.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = mm => {
              var xm;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, rQ(null == mm ? void 0 : mm.name) || rQ(null == mm ? void 0 : mm.value)) return void gy.error("Invalid metric received", mm);
              const Qm = "string" == typeof mm.navigationURL ? mm.navigationURL : void 0,
                am = this._maskedURL(Qm);
              if (kQ(am)) return;
              const Xm = dQ(mm.navigationId) || "string" == typeof mm.navigationId ? `navigation:${mm.navigationId}` : `url:${am}`;
              if (this._maxAllowedValue && mm.value >= this._maxAllowedValue) return void gy.error("Ignoring metric with value >= " + this._maxAllowedValue, mm);
              this._buffer.navigationKey !== Xm && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), kQ(this._buffer.navigationKey) && (this._buffer.navigationKey = Xm, this._buffer.url = am), this._buffer.firstMetricTimestamp = kQ(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Om = null === (xm = this._instance.sessionManager) || void 0 === xm ? void 0 : xm.checkAndGetSessionAndWindowId(!0),
                nm = PX(PX(PX({}, mm), Qm ? {
                  navigationURL: am
                } : {}), {}, {
                  $current_url: am,
                  timestamp: Date.now()
                });
              if (delete nm.entries, AQ(mm.attribution) && this.attributionMetrics.indexOf(mm.name) > -1) {
                const xm = {};
                for (const Qm of Ky) {
                  const am = "url" === Qm && "string" == typeof mm.attribution[Qm] ? this._maskedURL(mm.attribution[Qm]) : mm.attribution[Qm];
                  kQ(am) || (xm[Qm] = am)
                }
                nm.attribution = xm
              } else delete nm.attribution;
              kQ(Om) || (nm.$session_id = Om.sessionId, nm.$window_id = Om.windowId), this._buffer.metrics.push(nm), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let mm, xm, Qm, am, Xm = !1;
              const Om = YQ.__PosthogExtensions__,
                nm = null == Om ? void 0 : Om.postHogWebVitalsCallbacksByFlavor,
                gm = (null == nm ? void 0 : nm[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && kQ(nm) ? null == Om ? void 0 : Om.postHogWebVitalsCallbacks : void 0);
              if (!kQ(gm)) {
                const Om = gm.withoutAttribution,
                  nm = this.attributionMetrics;
                Xm = !kQ(Om), mm = nm.indexOf("LCP") > -1 ? gm.onLCP : (null == Om ? void 0 : Om.onLCP) || gm.onLCP, xm = nm.indexOf("CLS") > -1 ? gm.onCLS : (null == Om ? void 0 : Om.onCLS) || gm.onCLS, Qm = nm.indexOf("FCP") > -1 ? gm.onFCP : (null == Om ? void 0 : Om.onFCP) || gm.onFCP, am = nm.indexOf("INP") > -1 ? gm.onINP : (null == Om ? void 0 : Om.onINP) || gm.onINP
              }
              if (!(mm && xm && Qm && am)) return void gy.error("web vitals callbacks not loaded - not starting");
              const Ym = {
                  reportSoftNavs: this.useSoftNavs
                },
                cm = Xm && this.attributionMetrics.indexOf("INP") > -1 ? PX(PX({}, Ym), {}, {
                  includeProcessedEventEntries: !1
                }) : Ym;
              this.allowedMetrics.indexOf("LCP") > -1 && mm(this._addToBuffer.bind(this), Ym), this.allowedMetrics.indexOf("CLS") > -1 && xm(this._addToBuffer.bind(this), Ym), this.allowedMetrics.indexOf("FCP") > -1 && Qm(this._addToBuffer.bind(this), Ym), this.allowedMetrics.indexOf("INP") > -1 && am(this._addToBuffer.bind(this), cm), this._initialized = !0
            }, this._enabledServerSide = !!(null === (xm = this._instance.persistence) || void 0 === xm ? void 0 : xm.props[Bm]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var mm, xm;
            const Qm = AQ(this._perfConfig) ? null === (mm = this._perfConfig) || void 0 === mm ? void 0 : mm.web_vitals_allowed_metrics : void 0;
            return rQ(Qm) ? (null === (xm = this._instance.persistence) || void 0 === xm ? void 0 : xm.props.$web_vitals_allowed_metrics) || vy : Qm
          }
          get flushToCaptureTimeoutMs() {
            return (AQ(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const mm = AQ(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return GQ(mm) ? mm ? vy : [] : tQ(mm) ? mm : cy
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const mm = AQ(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != mm && mm
          }
          get _maxAllowedValue() {
            const mm = AQ(this._perfConfig) && dQ(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Yy;
            return mm > 0 && 6e4 >= mm ? Yy : mm
          }
          get isEnabled() {
            const mm = null == xQ ? void 0 : xQ.protocol;
            if ("http:" !== mm && "https:" !== mm) return gy.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const xm = AQ(this._perfConfig) ? this._perfConfig.web_vitals : GQ(this._perfConfig) ? this._perfConfig : void 0;
            return GQ(xm) ? xm : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (gy.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(mm) {
            if (!mm.ok) return;
            const xm = mm.config;
            if (!("capturePerformance" in xm)) return;
            const Qm = AQ(xm.capturePerformance) && !!xm.capturePerformance.web_vitals,
              am = AQ(xm.capturePerformance) ? xm.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Bm]: Qm
            }), this._instance.persistence.register({
              [im]: am
            })), this._enabledServerSide = Qm, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(mm) {
            var xm;
            const Qm = YQ.__PosthogExtensions__,
              am = this._callbackFlavor,
              Xm = null == Qm ? void 0 : Qm.postHogWebVitalsCallbacksByFlavor;
            (null == Xm ? void 0 : Xm[am]) || "web-vitals" === am && kQ(Xm) && (null == Qm ? void 0 : Qm.postHogWebVitalsCallbacks) ? mm() : null == Qm || null === (xm = Qm.loadExternalDependency) || void 0 === xm || xm.call(Qm, this._instance, am, (xm => {
              xm ? gy.error("failed to load script", xm) : mm()
            }))
          }
          _maskedURL(mm) {
            const xm = mm || (null == Cx ? void 0 : Cx.location.href);
            if (!xm) return void gy.error("Could not determine current URL");
            const Qm = this._instance.config.disable_capture_url_hashes ? KX(xm) : xm,
              am = this._instance.config.custom_personal_data_properties,
              Xm = this._instance.config.mask_personal_data_properties ? [...WY, ...am || []] : [];
            return MY(Qm, Xm, qY)
          }
        }
      },
      he = {
        exceptionObserver: class {
          constructor(mm) {
            var xm;
            this._startCapturing = () => {
              var mm;
              if (!Cx || !this.isEnabled || !(null === (mm = YQ.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.errorWrappingFunctions)) return;
              const xm = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Qm = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                am = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = xm(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Qm(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = am(this.captureException.bind(this)))
              } catch (mm) {
                Qy.error("failed to start", mm), this._stopCapturing()
              }
            }, this._instance = mm, this._remoteEnabled = !!(null === (xm = this._instance.persistence) || void 0 === xm ? void 0 : xm.props[wm]), this._rateLimiter = new LQ(PX(PX({}, function() {
              let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var xm, Qm, am, Xm;
              return {
                refillRate: null !== (xm = null !== (Qm = mm.exceptionRateLimiterRefillRate) && void 0 !== Qm ? Qm : mm.__exceptionRateLimiterRefillRate) && void 0 !== xm ? xm : 1,
                bucketSize: null !== (am = null !== (Xm = mm.exceptionRateLimiterBucketSize) && void 0 !== Xm ? Xm : mm.__exceptionRateLimiterBucketSize) && void 0 !== am ? am : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Qy
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const mm = this._instance.config.capture_exceptions;
            let xm = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return AQ(mm) ? xm = PX(PX({}, xm), mm) : (kQ(mm) ? this._remoteEnabled : mm) && (xm = PX(PX({}, xm), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), xm
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Qy.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(mm) {
            var xm, Qm, am;
            (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.errorWrappingFunctions) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "exception-autocapture", (xm => {
              if (xm) return Qy.error("failed to load script", xm);
              mm()
            }))
          }
          _stopCapturing() {
            var mm, xm, Qm;
            null === (mm = this._unwrapOnError) || void 0 === mm || mm.call(this), this._unwrapOnError = void 0, null === (xm = this._unwrapUnhandledRejection) || void 0 === xm || xm.call(this), this._unwrapUnhandledRejection = void 0, null === (Qm = this._unwrapConsoleError) || void 0 === Qm || Qm.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(mm) {
            if (!mm.ok) return;
            const xm = mm.config;
            "autocaptureExceptions" in xm && (this._remoteEnabled = !!xm.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [wm]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(mm) {
            try {
              var xm, Qm, am;
              const Xm = null !== (xm = null == mm || null === (Qm = mm.$exception_list) || void 0 === Qm || null === (Qm = Qm[0]) || void 0 === Qm ? void 0 : Qm.type) && void 0 !== xm ? xm : "Exception";
              if (this._rateLimiter.consumeRateLimit(Xm)) return void Qy.info("Skipping exception capture because of client rate limiting.", {
                exception: Xm
              });
              null === (am = this._instance.exceptions) || void 0 === am || am.sendExceptionEvent(mm)
            } catch (mm) {}
          }
        },
        exceptions: class {
          constructor(mm) {
            var xm, Qm;
            this._suppressionRules = [], this._errorPropertiesBuilder = new SX([new zX, new OO, new CX, new LX, new aO, new QO, new HX, new XO], function(mm) {
              for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
              return function(xm) {
                let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Xm = [],
                  Om = xm.split("\n"),
                  nm = Math.min(Om.length, am + 1e3),
                  gm = [];
                for (let Km = am; nm > Km; Km++) {
                  const xm = Om[Km];
                  if (xm.length > 1024) continue;
                  const am = BX.test(xm) ? xm.replace(BX, "$1") : xm;
                  if (!am.match(/\S*Error: /)) {
                    for (const xm of Qm) {
                      const Qm = xm(am, mm);
                      if (Qm) {
                        Xm.push(Qm);
                        const mm = lX(Xm);
                        if (mm) {
                          for (let xm = gm.length - 1; xm >= 0; xm--) {
                            const Qm = gm[xm];
                            if (mm.start >= Qm.start + Qm.length) break;
                            gm.pop()
                          }
                          gm.push(mm)
                        }
                        break
                      }
                    }
                    if (jX(Xm, gm) >= 50) break
                  }
                }
                const Ym = [...gm].sort(((mm, xm) => xm.start - mm.start)),
                  cm = Ym[Ym.length - 1];
                if (cm) {
                  const mm = iX(Xm, cm);
                  Xm.splice(cm.start - mm, mm);
                  for (const xm of Ym) xm.start -= mm
                }
                for (const mm of Ym) MX(Xm, mm);
                return gm.some((mm => 0 === mm.start && Xm.length === mm.length)) && function(mm) {
                    const xm = mm.map((mm => `${mm.function}|${mm.filename}|${mm.lineno}|${mm.colno}|${mm.module}`));
                    let Qm = 0;
                    for (let am = 1; xm.length > am; am++) qX(xm, am, Qm) && (Qm = am);
                    mm.push(...mm.splice(0, Qm))
                  }(Xm),
                  function(mm) {
                    if (!mm.length) return [];
                    const xm = Array.from(mm);
                    return xm.reverse(), xm.slice(0, 50).map((mm => {
                      return PX(PX({}, mm), {}, {
                        filename: mm.filename || (Qm = xm, Qm[Qm.length - 1] || {}).filename,
                        function: mm.function || "?"
                      });
                      var Qm
                    }))
                  }(Xm)
              }
            }("web:javascript", NX, EX)), this._instance = mm, this._suppressionRules = null !== (xm = null === (Qm = this._instance.persistence) || void 0 === Qm ? void 0 : Qm.get_property("$error_tracking_suppression_rules")) && void 0 !== xm ? xm : [], this._exceptionStepsConfig = cO(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new KO(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = cO(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(mm) {
            var xm, Qm, am;
            if (!mm.ok) return;
            const Xm = mm.config;
            if (!("errorTracking" in Xm)) return;
            const Om = null !== (xm = null === (Qm = Xm.errorTracking) || void 0 === Qm ? void 0 : Qm.suppressionRules) && void 0 !== xm ? xm : [],
              nm = null === (am = Xm.errorTracking) || void 0 === am ? void 0 : am.captureExtensionExceptions;
            this._suppressionRules = Om, this._instance.persistence && this._instance.persistence.register({
              [Im]: this._suppressionRules,
              [Em]: nm
            })
          }
          get _captureExtensionExceptions() {
            var mm;
            const xm = !!this._instance.get_property(Em),
              Qm = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (mm = null != Qm ? Qm : xm) && void 0 !== mm && mm
          }
          buildProperties(mm, xm) {
            return this._errorPropertiesBuilder.buildFromUnknown(mm, {
              syntheticException: null == xm ? void 0 : xm.syntheticException,
              mechanism: {
                handled: null == xm ? void 0 : xm.handled
              }
            })
          }
          addExceptionStep(mm, xm) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!oQ(mm) || 0 === mm.trim().length) return void Ly.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Qm,
                droppedKeys: am
              } = function(mm) {
                if (!mm) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const xm = [];
                return {
                  sanitizedProperties: Object.keys(mm).reduce(((Qm, am) => YO.has(am) ? (xm.push(am), Qm) : (Qm[am] = mm[am], Qm)), {}),
                  droppedKeys: xm
                }
              }(this._coerceExceptionStepProperties(xm));
              am.length > 0 && Ly.warn("Ignoring reserved exception step fields", {
                droppedKeys: am
              }), this._exceptionStepsBuffer.add(PX({
                [nO]: mm,
                [gO]: (new Date).toISOString()
              }, Qm))
            } catch (mm) {
              Ly.error("Failed to add exception step. Ignoring breadcrumb.", mm)
            }
          }
          sendExceptionEvent(mm) {
            try {
              const xm = mm.$exception_list;
              if (this._isExceptionList(xm)) {
                if (this._matchesSuppressionRule(xm)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Ly.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(xm)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Ly.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(xm)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Ly.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(xm)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Ly.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Qm = this._exceptionStepsConfig.enabled && rQ(mm.$exception_steps) ? this._addBufferedExceptionSteps(mm) : mm,
                am = function() {
                  if ("u" > typeof process) {
                    var mm;
                    const xm = null === (mm = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === mm ? void 0 : mm.trim();
                    if (xm) return xm
                  }
                  const xm = globalThis._posthogReleaseId;
                  return "string" == typeof xm && xm.length > 0 ? xm : void 0
                }();
              am && (Qm.$release_id = am);
              try {
                const mm = this._instance.capture("$exception", Qm, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return mm && this._exceptionStepsBuffer.clear(), mm
              } catch (mm) {
                return zy(mm) || Ly.error("Failed to capture exception event. Dropping this exception.", mm), void this._exceptionStepsBuffer.clear()
              }
            } catch (mm) {
              return void(zy(mm) || Ly.error("Failed to process exception event. Ignoring this exception.", mm))
            }
          }
          _addBufferedExceptionSteps(mm) {
            try {
              const xm = this._exceptionStepsBuffer.getAttachable();
              return 0 === xm.length ? mm : PX(PX({}, mm), {}, {
                $exception_steps: xm
              })
            } catch (Xm) {
              return Ly.error("Failed to read buffered exception steps. Capturing exception without steps.", Xm), mm
            }
          }
          _addDroppedExceptionStep(mm) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [nO]: mm,
              [gO]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(mm) {
            return AQ(mm) ? PX({}, mm) : {}
          }
          _getExceptionStepsConfig() {
            var mm, xm;
            return null !== (mm = null === (xm = this._instance.config.error_tracking) || void 0 === xm ? void 0 : xm.exception_steps) && void 0 !== mm ? mm : {}
          }
          _matchesSuppressionRule(mm) {
            if (0 === mm.length) return !1;
            try {
              const xm = mm.reduce(((mm, xm) => {
                let {
                  type: Qm,
                  value: am
                } = xm;
                return oQ(Qm) && Qm.length > 0 && mm.$exception_types.push(Qm), oQ(am) && am.length > 0 && mm.$exception_values.push(am), mm
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((mm => {
                const Qm = mm.values.map((mm => {
                  const Qm = OK[mm.operator],
                    am = xm[mm.key];
                  if (!Qm || !am) return !1;
                  const Xm = tQ(mm.value) ? mm.value : [mm.value];
                  return Xm.length > 0 && Qm(Xm, am)
                }));
                return "OR" === mm.type ? Qm.some(Boolean) : Qm.every(Boolean)
              }))
            } catch (mm) {
              return Ly.warn("Failed to evaluate suppression rules. Capturing the exception.", mm), !1
            }
          }
          _isExtensionException(mm) {
            const xm = mm.flatMap((mm => {
                var xm, Qm;
                return null !== (xm = null === (Qm = mm.stacktrace) || void 0 === Qm ? void 0 : Qm.frames) && void 0 !== xm ? xm : []
              })),
              Qm = xm.filter((mm => {
                let {
                  filename: xm
                } = mm;
                return !!xm && Hy.some((mm => xm.startsWith(mm)))
              }));
            return 0 !== Qm.length && (!Qm.every((mm => {
              let {
                filename: xm
              } = mm;
              return !!xm && xm.startsWith(Cy)
            })) || mm.some((mm => {
              let {
                type: xm,
                value: Qm
              } = mm;
              return "NoResponse" === xm || oQ(Qm) && Ry.some((mm => {
                let {
                  value: xm,
                  exact: am
                } = mm;
                return am ? Qm === xm : Qm.includes(xm)
              }))
            })) && !xm.some((mm => {
              let {
                in_app: xm,
                filename: Qm
              } = mm;
              return xm && !(null == Qm ? void 0 : Qm.startsWith(Cy))
            })))
          }
          _isInjectedBrowserScriptException(mm) {
            return mm.some((mm => {
              let {
                value: xm
              } = mm;
              return oQ(xm) && me.some((mm => xm.includes(mm)))
            }))
          }
          _isPostHogException(mm) {
            if (mm.length > 0) {
              var xm, Qm, am, Xm;
              const Om = null !== (xm = null === (Qm = mm[0].stacktrace) || void 0 === Qm ? void 0 : Qm.frames) && void 0 !== xm ? xm : [],
                nm = Om[Om.length - 1];
              return null !== (am = null == nm || null === (Xm = nm.filename) || void 0 === Xm ? void 0 : Xm.includes("posthog.com/static")) && void 0 !== am && am
            }
            return !1
          }
          _isExceptionList(mm) {
            return !rQ(mm) && tQ(mm)
          }
        }
      },
      Ue = PX({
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
            const xm = mm.config;
            if ("productTours" in xm) {
              var Qm, am;
              if (this._persistence && this._persistence.register({
                  [lm]: !!xm.productTours
                }), !Py(this._instance)) return !this._productTourManager && rQ(null === (Qm = this._persistence) || void 0 === Qm ? void 0 : Qm.props.ph_product_tours) || uy.info("product tours disabled; stopping and clearing cached tours"), null === (am = this._productTourManager) || void 0 === am || am.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Py(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(mm) {
            var xm, Qm, am;
            (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.generateProductTours) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "product-tours", (xm => {
              xm ? uy.error("Could not load product tours script", xm) : mm()
            }))
          }
          _startProductTours() {
            var mm;
            !this._productTourManager && (null === (mm = YQ.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.generateProductTours) && (this._productTourManager = YQ.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (tQ(this._cachedTours) && !xm) return void mm(this._cachedTours, {
              isLoaded: !0
            });
            const Qm = this._persistence;
            if (Qm) {
              const am = Qm.props[yx];
              if (tQ(am) && !xm) return this._cachedTours = am, void mm(am, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: xm => {
                if (!Py(this._instance)) return void mm([], {
                  isLoaded: !0
                });
                const am = xm.statusCode;
                if (200 !== am || !xm.json) {
                  const Qm = `Product Tours API could not be loaded, status: ${am}`;
                  return 0 === am ? xm.error || uy.warn(Qm) : uy.error(Qm), void mm([], {
                    isLoaded: !1,
                    error: Qm
                  })
                }
                const Xm = tQ(xm.json.product_tours) ? xm.json.product_tours : [];
                this._cachedTours = Xm, Qm && Qm.register({
                  [yx]: Xm
                }), mm(Xm, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(mm) {
            rQ(this._productTourManager) ? mm([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(mm)
          }
          showProductTour(mm) {
            var xm;
            null === (xm = this._productTourManager) || void 0 === xm || xm.showTourById(mm)
          }
          previewTour(mm) {
            this._productTourManager ? this._productTourManager.previewTour(mm) : this._loadScript((() => {
              var xm;
              this._startProductTours(), null === (xm = this._productTourManager) || void 0 === xm || xm.previewTour(mm)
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
            var xm;
            null === (xm = this._productTourManager) || void 0 === xm || xm.resetTour(mm)
          }
          resetAllTours() {
            var mm;
            null === (mm = this._productTourManager) || void 0 === mm || mm.resetAllTours()
          }
          cancelPendingTour(mm) {
            var xm;
            null === (xm = this._productTourManager) || void 0 === xm || xm.cancelPendingTour(mm)
          }
        }
      }, se),
      Ne = {
        siteApps: class {
          constructor(mm) {
            this._instance = mm, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(mm, xm) {
            if (!xm) return;
            const Qm = this.globalsForEvent(xm);
            this._bufferedInvocations.push(Qm), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var mm;
            return null === (mm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === mm || null === (mm = mm[this._instance.config.token]) || void 0 === mm ? void 0 : mm.siteApps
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
            var xm, Qm, am, Xm, Om, nm, gm;
            if (!mm) throw new Error("Event payload is required");
            const Ym = {},
              cm = this._instance.get_property("$groups") || [],
              Km = this._instance.get_property("$stored_group_properties") || {};
            for (const [Fm, bm] of Object.entries(Km)) Ym[Fm] = {
              id: cm[Fm],
              type: Fm,
              properties: bm
            };
            const {
              $set_once: ym,
              $set: em
            } = mm;
            return {
              event: PX(PX({}, SO(mm, ty)), {}, {
                properties: PX(PX(PX({}, mm.properties), em ? {
                  $set: PX(PX({}, null !== (xm = null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$set) && void 0 !== xm ? xm : {}), em)
                } : {}), ym ? {
                  $set_once: PX(PX({}, null !== (am = null === (Xm = mm.properties) || void 0 === Xm ? void 0 : Xm.$set_once) && void 0 !== am ? am : {}), ym)
                } : {}),
                elements_chain: null !== (Om = null === (nm = mm.properties) || void 0 === nm ? void 0 : nm.$elements_chain) && void 0 !== Om ? Om : "",
                distinct_id: null === (gm = mm.properties) || void 0 === gm ? void 0 : gm.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Ym
            }
          }
          _prepareElementForSiteApp(mm) {
            var xm;
            const Qm = null === (xm = mm.tagName) || void 0 === xm ? void 0 : xm.toLowerCase();
            return "style" === Qm && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(mm) || (Jy.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Qm && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(mm) || (Jy.error("prepare_external_dependency_script returned null"), null) : mm
          }
          _patchSiteAppElementInsertionMethods() {
            var mm, xm, Qm, am, Xm, Om, nm, gm;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Ym = null == mQ ? void 0 : mQ.defaultView,
              cm = null == Ym || null === (mm = Ym.Node) || void 0 === mm ? void 0 : mm.prototype;
            if (!Ym || !cm) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Km = [],
              ym = this,
              em = new WeakSet,
              Fm = (mm, xm, Qm) => {
                if (!(null == mm ? void 0 : mm[xm])) return;
                const am = mm[xm];
                mm[xm] = Qm(am), Km.push((() => {
                  mm[xm] = am
                }))
              },
              bm = mm => {
                if (em.has(mm)) return mm;
                const xm = ym._prepareElementForSiteApp(mm);
                return xm && em.add(xm), xm
              },
              Vm = mm => mm.map((mm => "string" == typeof mm ? mm : bm(mm))).filter((mm => !TQ(mm)));
            return Fm(cm, "appendChild", (mm => function(xm) {
              const Qm = bm(xm);
              return Qm ? mm.call(this, Qm) : xm
            })), Fm(cm, "insertBefore", (mm => function(xm, Qm) {
              const am = bm(xm);
              return am ? mm.call(this, am, Qm) : xm
            })), Fm(cm, "replaceChild", (mm => function(xm, Qm) {
              const am = bm(xm);
              return am ? mm.call(this, am, Qm) : Qm
            })), [null === (xm = Ym.Element) || void 0 === xm ? void 0 : xm.prototype, null === (Qm = Ym.Document) || void 0 === Qm ? void 0 : Qm.prototype, null === (am = Ym.DocumentFragment) || void 0 === am ? void 0 : am.prototype].forEach((mm => {
              Fm(mm, "append", (mm => function() {
                for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
                return mm.apply(this, Vm(Qm))
              })), Fm(mm, "prepend", (mm => function() {
                for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
                return mm.apply(this, Vm(Qm))
              }))
            })), [null === (Xm = Ym.Element) || void 0 === Xm ? void 0 : Xm.prototype, null === (Om = Ym.CharacterData) || void 0 === Om ? void 0 : Om.prototype, null === (nm = Ym.DocumentType) || void 0 === nm ? void 0 : nm.prototype].forEach((mm => {
              Fm(mm, "before", (mm => function() {
                for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
                return mm.apply(this, Vm(Qm))
              })), Fm(mm, "after", (mm => function() {
                for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
                return mm.apply(this, Vm(Qm))
              })), Fm(mm, "replaceWith", (mm => function() {
                for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
                const Xm = Vm(Qm);
                return Qm.length && !Xm.length ? void 0 : mm.apply(this, Xm)
              }))
            })), Fm(null === (gm = Ym.Element) || void 0 === gm ? void 0 : gm.prototype, "insertAdjacentElement", (mm => function(xm, Qm) {
              const am = bm(Qm);
              return am ? mm.call(this, xm, am) : null
            })), this._restoreSiteAppElementPatches = () => {
              Km.forEach((mm => mm())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let mm = !1;
            return () => {
              var xm;
              mm || (mm = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (xm = this._restoreSiteAppElementPatches) || void 0 === xm || xm.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(mm) {
            let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Qm = this._patchSiteAppElementInsertionMethods();
            try {
              const am = mm(Qm);
              return xm && Qm(), am
            } catch (mm) {
              throw Qm(), mm
            }
          }
          setupSiteApp(mm) {
            const xm = this.apps[mm.id],
              Qm = () => {
                var Qm;
                !xm.errored && this._bufferedInvocations.length && (Jy.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${mm.id}`), this._bufferedInvocations.forEach((mm => this._runWithPreparedSiteAppElements((() => {
                  var Qm;
                  return null === (Qm = xm.processEvent) || void 0 === Qm ? void 0 : Qm.call(xm, mm)
                })))), xm.processedBuffer = !0), Object.values(this.apps).every((mm => mm.processedBuffer || mm.errored)) && (null === (Qm = this._stopBuffering) || void 0 === Qm || Qm.call(this))
              };
            let am = !1;
            const Xm = Xm => {
              xm.errored = !Xm, xm.loaded = !0, Jy.info(`Site app with id ${mm.id} ${Xm?"loaded":"errored"}`), am && Qm()
            };
            try {
              const {
                processEvent: Qm
              } = this._runWithPreparedSiteAppElements((xm => mm.init({
                posthog: this._instance,
                callback(mm) {
                  xm(), Xm(mm)
                }
              })), !1);
              Qm && (xm.processEvent = Qm), am = !0
            } catch (xm) {
              Jy.error(Ay + mm.id, xm), Xm(!1)
            }
            if (am && xm.loaded) try {
              Qm()
            } catch (Qm) {
              Jy.error(`Error while processing buffered events PostHog app with config id ${mm.id}`, Qm), xm.errored = !0
            }
          }
          _setupSiteApps() {
            const mm = this.siteAppLoaders || [];
            for (const xm of mm) this.apps[xm.id] = {
              id: xm.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const xm of mm) this.setupSiteApp(xm)
          }
          _onCapturedEvent(mm) {
            if (0 === Object.keys(this.apps).length) return;
            const xm = this.globalsForEvent(mm);
            for (const Qm of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var mm;
                return null === (mm = Qm.processEvent) || void 0 === mm ? void 0 : mm.call(Qm, xm)
              }))
            } catch (xm) {
              Jy.error(`Error while processing event ${mm.event} for site app ${Qm.id}`, xm)
            }
          }
          onRemoteConfig(mm) {
            var xm, Qm, am;
            if (null === (xm = this.siteAppLoaders) || void 0 === xm ? void 0 : xm.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (mm => this._onCapturedEvent(mm)))) : void Jy.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Qm = this._stopBuffering) || void 0 === Qm || Qm.call(this), !mm.ok) return;
            const Xm = mm.config;
            if (null === (am = Xm.siteApps) || void 0 === am ? void 0 : am.length)
              if (this.isEnabled)
                for (const {
                    id: gm,
                    url: Ym
                  }
                  of Xm.siteApps) {
                  var Om, nm;
                  YQ[`__$$ph_site_app_${gm}`] = this._instance, null === (Om = YQ.__PosthogExtensions__) || void 0 === Om || null === (nm = Om.loadSiteApp) || void 0 === nm || nm.call(Om, this._instance, Ym, (mm => {
                    if (mm) return Jy.error(Ay + gm, mm)
                  }))
                } else Jy.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      we = {
        tracingHeaders: class {
          constructor(mm) {
            this._instance = mm, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const mm = this._syncHostnamesForPatch();
              var xm, Qm;
              mm ? (kQ(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.tracingHeadersPatchFns) || void 0 === xm ? void 0 : xm._patchXHR(mm, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), kQ(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (Qm = Qm.tracingHeadersPatchFns) || void 0 === Qm ? void 0 : Qm._patchFetch(mm, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(mm) {
            var xm, Qm, am;
            (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.tracingHeadersPatchFns) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "tracing-headers", (xm => {
              if (xm) return ny.error("failed to load script", xm);
              mm()
            }))
          }
          _getConfiguredHostnames() {
            var mm, xm;
            return null !== (mm = null !== (xm = this._instance.config.tracing_headers) && void 0 !== xm ? xm : this._instance.config.addTracingHeaders) && void 0 !== mm ? mm : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const mm = this._getConfiguredHostnames();
            return tQ(mm) ? (tQ(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...mm) : this._hostnamesForPatch = [...mm], mm.length > 0 ? this._hostnamesForPatch : void 0) : (tQ(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = mm || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var mm, xm;
            null === (mm = this._restoreXHRPatch) || void 0 === mm || mm.call(this), null === (xm = this._restoreFetchPatch) || void 0 === xm || xm.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Ie = PX({
        surveys: class extends Sy {
          constructor(mm) {
            var xm;
            super(new fy(mm), (xm = mm, {
              get projectToken() {
                return xm.config.token
              },
              kv: new Gy(xm)
            })), this._instance = mm
          }
          _sendSurveysRequest(mm, xm) {
            const Qm = xm.query ? Sc(mm, xm.query) : mm;
            return new Promise((mm => {
              var am;
              this._instance._send_request({
                method: xm.method,
                url: this._instance.requestRouter.endpointFor(null !== (am = xm.target) && void 0 !== am ? am : "api", Qm),
                data: xm.body,
                headers: xm.headers,
                timeout: xm.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: xm.transport,
                compression: xm.compression,
                timestampMode: xm.sentAt,
                callback: mm
              })
            }))
          }
        }
      }, se),
      Ee = {
        toolbar: class {
          constructor(mm) {
            this.instance = mm
          }
          _setToolbarState(mm) {
            YQ.ph_toolbar_state = mm
          }
          _getToolbarState() {
            var mm;
            return null !== (mm = YQ.ph_toolbar_state) && void 0 !== mm ? mm : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var am, Xm;
            if (Hn(this.instance.config)) return !1;
            if (!Cx || !mQ) return !1;
            mm = null !== (am = mm) && void 0 !== am ? am : Cx.location, Qm = null !== (Xm = Qm) && void 0 !== Xm ? Xm : Cx.history;
            try {
              if (!xm) {
                try {
                  Cx.localStorage.setItem("test", "test"), Cx.localStorage.removeItem("test")
                } catch (mm) {
                  return !1
                }
                xm = null == Cx ? void 0 : Cx.localStorage
              }
              const am = hy || iY(mm.hash, "__posthog") || iY(mm.hash, "state");
              let Xm;
              const Om = am ? yX((() => JSON.parse(atob(decodeURIComponent(am))))) || yX((() => JSON.parse(decodeURIComponent(am)))) : null;
              return Om && "ph_authorize" === Om.action ? (Xm = Om, Xm.source = "url", Xm && Object.keys(Xm).length > 0 && (Om.desiredHash ? mm.hash = Om.desiredHash : Qm ? Qm.replaceState(Qm.state, "", mm.pathname + mm.search) : mm.hash = "")) : (Xm = JSON.parse(xm.getItem(Uy) || "{}"), Xm.source = "localstorage", delete Xm.userIntent), !(!Xm.token || this.instance.config.token !== Xm.token || (this.loadToolbar(Xm), 0))
            } catch (mm) {
              return !1
            }
          }
          _callLoadToolbar(mm) {
            const xm = YQ.ph_load_toolbar || YQ.ph_load_editor;
            !rQ(xm) && JQ(xm) ? xm(mm, this.instance) : Ny.warn("No toolbar load function found")
          }
          loadToolbar(mm) {
            const xm = !!(null == mQ ? void 0 : mQ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Cx || xm) return !1;
            const Qm = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              am = PX(PX({
                token: this.instance.config.token
              }, mm), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Qm ? {
                instrument: !1
              } : {});
            if (Cx.localStorage.setItem(Uy, JSON.stringify(PX(PX({}, am), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(am);
            else if (0 === this._getToolbarState()) {
              var Xm, Om;
              this._setToolbarState(1), null === (Xm = YQ.__PosthogExtensions__) || void 0 === Xm || null === (Om = Xm.loadExternalDependency) || void 0 === Om || Om.call(Xm, this.instance, "toolbar", (mm => {
                if (mm) return Ny.error("[Toolbar] Failed to load", mm), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(am)
              })), Rn(Cx, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(am)
              }))
            }
            return !0
          }
          _loadEditor(mm) {
            return this.loadToolbar(mm)
          }
          maybeLoadEditor() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(mm, xm, Qm)
          }
        }
      },
      Be = PX({
        experiments: class mm {
          get _config() {
            return this._instance.config
          }
          constructor(xm) {
            var Qm = this;
            this._instance = xm, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Qm.getWebExperiments((xm => {
                mm._logInfo("retrieved web experiments from the server"), Qm._flagToExperiments = new Map, xm.forEach((xm => {
                  if (xm.feature_flag_key) {
                    var am;
                    Qm._flagToExperiments && (mm._logInfo("setting flag key ", xm.feature_flag_key, " to web experiment ", xm), null === (am = Qm._flagToExperiments) || void 0 === am || am.set(xm.feature_flag_key, xm));
                    const Xm = Qm._instance.getFeatureFlag(xm.feature_flag_key);
                    oQ(Xm) && xm.variants[Xm] && Qm._applyTransforms(xm.name, Xm, xm.variants[Xm].transforms)
                  } else if (xm.variants)
                    for (const Xm in xm.variants) {
                      const am = xm.variants[Xm];
                      mm._matchesTestVariant(am, Qm._instance) && Qm._applyTransforms(xm.name, Xm, am.transforms)
                    }
                }))
              }), xm)
            }, this._instance.onFeatureFlags((mm => {
              this.onFeatureFlags(mm)
            }))
          }
          initialize() {}
          onFeatureFlags(xm) {
            if (this._is_bot()) mm._logInfo(xe);
            else if (!this._config.disable_web_experiments) {
              if (rQ(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              mm._logInfo("applying feature flags", xm), xm.forEach((mm => {
                var xm;
                if (this._flagToExperiments && (null === (xm = this._flagToExperiments) || void 0 === xm ? void 0 : xm.has(mm))) {
                  var Qm;
                  const xm = this._instance.getFeatureFlag(mm),
                    am = null === (Qm = this._flagToExperiments) || void 0 === Qm ? void 0 : Qm.get(mm);
                  xm && (null == am ? void 0 : am.variants[xm]) && this._applyTransforms(am.name, xm, am.variants[xm].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const xm = mm.getWindowLocation();
            if (null == xm ? void 0 : xm.search) {
              const Qm = lY(null == xm ? void 0 : xm.search, "__experiment_id"),
                am = lY(null == xm ? void 0 : xm.search, "__experiment_variant");
              Qm && am && (mm._logInfo(`previewing web experiments ${Qm} && ${am}`), this.getWebExperiments((mm => {
                this._showPreviewWebExperiment(parseInt(Qm), am, mm)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(mm, xm, Qm) {
            if (this._config.disable_web_experiments && !Qm) return mm([]);
            const am = this._instance.get_property("$web_experiments");
            if (am && !xm) return mm(am);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: xm => mm(200 === xm.statusCode && xm.json && xm.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(xm, Qm, am) {
            const Xm = am.filter((mm => mm.id === xm));
            Xm && Xm.length > 0 && (mm._logInfo(`Previewing web experiment [${Xm[0].name}] with variant [${Qm}]`), this._applyTransforms(Xm[0].name, Qm, Xm[0].variants[Qm].transforms))
          }
          static _matchesTestVariant(xm, Qm) {
            return !rQ(xm.conditions) && mm._matchUrlConditions(xm, Qm) && mm._matchUTMConditions(xm)
          }
          static _matchUrlConditions(xm, Qm) {
            var am;
            if (rQ(xm.conditions) || rQ(null === (am = xm.conditions) || void 0 === am ? void 0 : am.url)) return !0;
            const Xm = mm.getWindowLocation();
            if (Xm) {
              var Om, nm, gm;
              const mm = dg(Qm, Xm.href);
              return !(null === (Om = xm.conditions) || void 0 === Om ? void 0 : Om.url) || Qe[null !== (nm = null === (gm = xm.conditions) || void 0 === gm ? void 0 : gm.urlMatchType) && void 0 !== nm ? nm : "icontains"](xm.conditions.url, mm)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Cx ? void 0 : Cx.location
          }
          static _matchUTMConditions(mm) {
            var xm;
            if (rQ(mm.conditions) || rQ(null === (xm = mm.conditions) || void 0 === xm ? void 0 : xm.utm)) return !0;
            const Qm = LY();
            if (Qm.utm_source) {
              var am, Xm, Om, nm, gm, Ym, cm, Km;
              const xm = !(null === (am = mm.conditions) || void 0 === am || null === (am = am.utm) || void 0 === am ? void 0 : am.utm_campaign) || (null === (Xm = mm.conditions) || void 0 === Xm || null === (Xm = Xm.utm) || void 0 === Xm ? void 0 : Xm.utm_campaign) == Qm.utm_campaign,
                ym = !(null === (Om = mm.conditions) || void 0 === Om || null === (Om = Om.utm) || void 0 === Om ? void 0 : Om.utm_source) || (null === (nm = mm.conditions) || void 0 === nm || null === (nm = nm.utm) || void 0 === nm ? void 0 : nm.utm_source) == Qm.utm_source,
                em = !(null === (gm = mm.conditions) || void 0 === gm || null === (gm = gm.utm) || void 0 === gm ? void 0 : gm.utm_medium) || (null === (Ym = mm.conditions) || void 0 === Ym || null === (Ym = Ym.utm) || void 0 === Ym ? void 0 : Ym.utm_medium) == Qm.utm_medium,
                Fm = !(null === (cm = mm.conditions) || void 0 === cm || null === (cm = cm.utm) || void 0 === cm ? void 0 : cm.utm_term) || (null === (Km = mm.conditions) || void 0 === Km || null === (Km = Km.utm) || void 0 === Km ? void 0 : Km.utm_term) == Qm.utm_term;
              return xm && em && Fm && ym
            }
            return !1
          }
          static _logInfo(mm) {
            for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
            In.info(`[WebExperiments] ${mm}`, Qm)
          }
          _applyTransforms(xm, Qm, am) {
            this._is_bot() ? mm._logInfo(xe) : "control" !== Qm ? am.forEach((am => {
              if (am.selector) {
                var Xm;
                mm._logInfo(`applying transform of variant ${Qm} for experiment ${xm} `, am);
                const Om = null === (Xm = document) || void 0 === Xm ? void 0 : Xm.querySelectorAll(am.selector);
                null == Om || Om.forEach((mm => {
                  const xm = mm;
                  am.html && (xm.innerHTML = am.html), am.css && xm.setAttribute("style", am.css)
                }))
              }
            })) : mm._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Hx && this._instance ? Hc(Hx, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, se),
      pe = {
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
            const xm = mm.config.conversations;
            rQ(xm) || (GQ(xm) ? this._isConversationsEnabled = xm : (this._isConversationsEnabled = xm.enabled, this._remoteConfig = xm), this.loadIfEnabled())
          }
          reset() {
            var mm;
            null === (mm = this._conversationsManager) || void 0 === mm || mm.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Hn(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const mm = null == YQ ? void 0 : YQ.__PosthogExtensions__;
            if (mm && !kQ(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const xm = mm.initConversations;
                  if (xm) return this._completeInitialization(xm), void(this._isInitializing = !1);
                  const Qm = mm.loadExternalDependency;
                  if (!Qm) return void this._handleLoadError(px);
                  Qm(this._instance, "conversations", (xm => {
                    xm || !mm.initConversations ? this._handleLoadError("Could not load conversations script", xm) : this._completeInitialization(mm.initConversations), this._isInitializing = !1
                  }))
                } catch (mm) {
                  this._handleLoadError("Error initializing conversations", mm), this._isInitializing = !1
                }
              } else ae.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(mm) {
            if (this._remoteConfig) try {
              this._conversationsManager = mm(this._remoteConfig, this._instance), this._loadFailed = !1, ae.info("Conversations loaded successfully")
            } catch (mm) {
              this._handleLoadError("Error completing conversations initialization", mm)
            } else ae.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(mm, xm) {
            ae.error(mm, xm), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : ae.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !TQ(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Hn(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : kQ(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? rQ(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == YQ ? void 0 : YQ.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var mm, xm;
            return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.isVisible()) && void 0 !== mm && mm
          }
          sendMessage(mm, xm, Qm) {
            var am = this;
            return iQ((function*() {
              return am._conversationsManager ? am._conversationsManager.sendMessage(mm, xm, Qm) : (ae.warn(Xe), null)
            }))()
          }
          getMessages(mm, xm) {
            var Qm = this;
            return iQ((function*() {
              return Qm._conversationsManager ? Qm._conversationsManager.getMessages(mm, xm) : (ae.warn(Xe), null)
            }))()
          }
          markAsRead(mm) {
            var xm = this;
            return iQ((function*() {
              return xm._conversationsManager ? xm._conversationsManager.markAsRead(mm) : (ae.warn(Xe), null)
            }))()
          }
          getTickets(mm) {
            var xm = this;
            return iQ((function*() {
              return xm._conversationsManager ? xm._conversationsManager.getTickets(mm) : (ae.warn(Xe), null)
            }))()
          }
          requestRestoreLink(mm) {
            var xm = this;
            return iQ((function*() {
              return xm._conversationsManager ? xm._conversationsManager.requestRestoreLink(mm) : (ae.warn(Xe), null)
            }))()
          }
          restoreFromToken(mm) {
            var xm = this;
            return iQ((function*() {
              return xm._conversationsManager ? xm._conversationsManager.restoreFromToken(mm) : (ae.warn(Xe), null)
            }))()
          }
          restoreFromUrlToken() {
            var mm = this;
            return iQ((function*() {
              return mm._conversationsManager ? mm._conversationsManager.restoreFromUrlToken() : (ae.warn(Xe), null)
            }))()
          }
          getCurrentTicketId() {
            var mm, xm;
            return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getCurrentTicketId()) && void 0 !== mm ? mm : null
          }
          getWidgetSessionId() {
            var mm, xm;
            return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getWidgetSessionId()) && void 0 !== mm ? mm : null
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
      le = {
        logs: class extends ye {
          constructor(mm) {
            super({
              get() {
                var xm;
                return null == mm || null === (xm = mm.config) || void 0 === xm ? void 0 : xm.logs
              },
              captureHintKey: Mm,
              get remoteConfigWillArrive() {
                var xm, Qm;
                return !(null === (xm = mm._shouldDisableFlags) || void 0 === xm ? void 0 : xm.call(mm)) || !!(null === (Qm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === Qm || null === (Qm = Qm[mm.config.token]) || void 0 === Qm ? void 0 : Qm.config)
              }
            }, (() => function(mm) {
              var xm;
              const Qm = {};
              if (Qm.distinctId = mm.get_distinct_id(), mm.sessionManager) {
                const {
                  sessionId: xm,
                  windowId: am,
                  sessionStartTimestamp: Xm,
                  lastActivityTimestamp: Om
                } = mm.sessionManager.checkAndGetSessionAndWindowId(!0);
                Qm.sessionId = xm, Qm.windowId = am, rQ(Xm) || (Qm.sessionStartTimestamp = Xm), rQ(Om) || (Qm.lastActivityTimestamp = Om)
              }
              if ((null == YQ || null === (xm = YQ.location) || void 0 === xm ? void 0 : xm.href) && (Qm.currentUrl = mm.config.disable_capture_url_hashes ? KX(YQ.location.href) : YQ.location.href), mm.featureFlags) {
                const xm = mm.featureFlags.getFlags();
                xm && xm.length > 0 && (Qm.activeFeatureFlags = xm)
              }
              return Qm
            }(mm))), this._instance = mm, this.name = AK, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const mm = En("[logs]"),
              xm = null == YQ ? void 0 : YQ.__PosthogExtensions__;
            if (!xm) return void mm.error("PostHog Extensions not found.");
            const Qm = xm.loadExternalDependency;
            if (Qm) return mm => {
              Qm(this._instance, "logs", (Qm => {
                const am = xm.logs;
                mm(Qm, (null == am ? void 0 : am.initializeLogs) ? {
                  initialize: mm => am.initializeLogs(mm),
                  replay(mm, xm) {
                    var Qm;
                    return null === (Qm = am.replayConsoleBuffer) || void 0 === Qm ? void 0 : Qm.call(am, mm, xm)
                  }
                } : void 0)
              }))
            };
            mm.error(px)
          }
        }
      },
      Me = {
        metrics: class {
          constructor(mm) {
            this._instance = mm, this._logger = En("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var mm;
            if (this._disposed) return;
            const xm = !!(null === (mm = this._instance.config.metrics) || void 0 === mm ? void 0 : mm.network);
            xm && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (mm => {
              let xm = !0;
              const Qm = () => xm ? (mm => {
                  var xm;
                  const Qm = null === (xm = mm.config.metrics) || void 0 === xm ? void 0 : xm.network;
                  return !0 === Qm ? {} : Qm || void 0
                })(mm) : void 0,
                am = te(mm, Qm),
                Xm = Je(mm, Qm);
              return () => {
                xm = !1, am(), Xm()
              }
            })(this._instance) : !xm && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var mm;
            const xm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.config) || void 0 === mm ? void 0 : mm.metrics;
            var Qm;
            return this._core && this._resolvedFrom === xm || (null === (Qm = this._core) || void 0 === Qm || Qm.reset(), this._resolvedFrom = xm, this._core = new Nn(this._createHost(), function(mm) {
              var xm, Qm, am, Xm, Om;
              const nm = null == mm ? void 0 : mm.resourceAttributes;
              return {
                serviceName: null !== (xm = null == nm ? void 0 : nm["service.name"]) && void 0 !== xm ? xm : null == mm ? void 0 : mm.serviceName,
                serviceVersion: null !== (Qm = null == nm ? void 0 : nm["service.version"]) && void 0 !== Qm ? Qm : null == mm ? void 0 : mm.serviceVersion,
                environment: null !== (am = null == nm ? void 0 : nm["deployment.environment"]) && void 0 !== am ? am : null == mm ? void 0 : mm.environment,
                resourceAttributes: nm,
                beforeSend: null == mm ? void 0 : mm.beforeSend,
                flushIntervalMs: null !== (Xm = null == mm ? void 0 : mm.flushIntervalMs) && void 0 !== Xm ? Xm : 1e4,
                maxSeriesPerFlush: null !== (Om = null == mm ? void 0 : mm.maxSeriesPerFlush) && void 0 !== Om ? Om : 1e3
              }
            }(xm), this._logger)), this._core
          }
          count(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Qm = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(mm, xm, Qm)
          }
          gauge(mm, xm, Qm) {
            this._getCore().gauge(mm, xm, Qm)
          }
          histogram(mm, xm, Qm) {
            this._getCore().histogram(mm, xm, Qm)
          }
          flush(mm) {
            if (!this._core) return Promise.resolve();
            if (mm) {
              const xm = this._core.drainWindow();
              return xm && this._sendMetricsBatch(xm, mm), Promise.resolve()
            }
            return this._core.flush().catch((mm => this._logger.error("PostHog metrics flush failed:", mm)))
          }
          reset() {
            var mm;
            null === (mm = this._core) || void 0 === mm || mm.reset()
          }
          dispose() {
            var mm, xm;
            this._disposed = !0, null === (mm = this._stopNetworkMetrics) || void 0 === mm || mm.call(this), this._stopNetworkMetrics = void 0, null === (xm = this._core) || void 0 === xm || xm.reset()
          }
          _createHost() {
            const mm = this._instance,
              xm = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !mm.is_capturing()
              },
              _sendMetricsBatch: mm => xm._sendMetricsBatch(mm),
              getLibraryId: () => Om.LIB_NAME,
              getLibraryVersion: () => Om.LIB_VERSION
            }
          }
          _sendMetricsBatch(mm, xm) {
            return new Promise((Qm => {
              let am = !1;
              const Xm = mm => {
                  am || (am = !0, clearTimeout(Om), Qm(mm))
                },
                Om = setTimeout((() => Xm({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(PX(PX({
                method: "POST",
                url: this._metricsUrl(),
                data: mm,
                compression: "best-available",
                batchKey: "metrics"
              }, xm && {
                transport: xm
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(mm) {
                  const xm = mm.statusCode;
                  if (xm >= 200 && 300 > xm) Xm({
                    kind: "ok"
                  });
                  else if (413 === xm) Xm({
                    kind: "too-large"
                  });
                  else if (0 !== xm && 408 !== xm && 429 !== xm && 500 > xm) Xm({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${xm}`)
                  });
                  else {
                    var Qm;
                    Xm({
                      kind: "retry-later",
                      error: null !== (Qm = mm.error) && void 0 !== Qm ? Qm : new Error(`metrics request failed with status ${xm}`)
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
      ie = {
        webMCP: class {
          constructor(mm) {
            this._instance = mm, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const mm = null == mQ ? void 0 : mQ.modelContext;
            if (!mm || !JQ(mm.registerTool)) return;
            const xm = Ae.get(mm);
            if (xm) return xm.instances.add(this._instance), void(this._isPatched = !0);
            const Qm = {
                instances: new Set([this._instance])
              },
              am = mm.registerTool,
              Xm = this;
            Oy(mm, "registerTool", (mm => {
              const xm = mm;
              return function(mm) {
                let am = mm;
                for (var Om = arguments.length, nm = new Array(Om > 1 ? Om - 1 : 0), gm = 1; gm < Om; gm++) nm[gm - 1] = arguments[gm];
                try {
                  am = Xm._wrapTool(mm, Qm)
                } catch (Qm) {
                  return xm.call(this, mm, ...nm)
                }
                return xm.call(this, am, ...nm)
              }
            })), mm.registerTool !== am && (Ae.set(mm, Qm), this._isPatched = !0)
          }
          _wrapTool(mm, xm) {
            if (!mm || !JQ(mm.execute)) return mm;
            const Qm = mm.execute,
              am = this,
              {
                tool: Xm,
                injected: Om
              } = function(mm, xm) {
                const Qm = {
                    intent: !1,
                    model: !1
                  },
                  am = mm.inputSchema;
                if (! function(mm) {
                    return !!kQ(mm) || AQ(mm) && Object.keys(mm).every((mm => Ze.has(mm) || mm.startsWith("x-"))) && !0 !== mm.additionalProperties && !AQ(mm.additionalProperties) && (!mm.type || "object" === mm.type) && (!mm.properties || AQ(mm.properties)) && (!mm.required || tQ(mm.required))
                  }(am)) return {
                  tool: Te(mm),
                  injected: Qm
                };
                const Xm = (null == am ? void 0 : am.properties) || {},
                  Om = mm => Se(Xm, mm) || tQ(null == am ? void 0 : am.required) && am.required.includes(mm);
                if (Qm.intent = xm.intent && !Om("context"), Qm.model = xm.model && !Om("llm_model"), !Qm.intent && !Qm.model) return {
                  tool: Te(mm),
                  injected: Qm
                };
                const nm = PX({}, Xm),
                  gm = tQ(null == am ? void 0 : am.required) ? [...am.required] : [];
                return Qm.intent && (nm.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, gm.includes("context") || gm.push("context")), Qm.model && (nm.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, gm.includes("llm_model") || gm.push("llm_model")), {
                  tool: Te(mm, PX(PX({}, am), {}, {
                    type: (null == am ? void 0 : am.type) || "object",
                    properties: nm,
                    required: gm
                  })),
                  injected: Qm
                }
              }(mm, function(mm) {
                const xm = {
                  intent: !1,
                  model: !1
                };
                for (const Qm of mm.instances) {
                  const mm = oe(Qm.config.capture_webmcp);
                  xm.intent || (xm.intent = !0 === (null == mm ? void 0 : mm.intent)), xm.model || (xm.model = !0 === (null == mm ? void 0 : mm.model))
                }
                return xm
              }(xm));
            return Object.defineProperty(Xm, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var nm = arguments.length, gm = new Array(nm), Ym = 0; Ym < nm; Ym++) gm[Ym] = arguments[Ym];
                const cm = new Date,
                  Km = function(mm, xm) {
                    if (!AQ(mm)) return {};
                    try {
                      const Qm = xm.intent ? re(mm.context, 2048, !0) : void 0,
                        am = xm.model ? re(mm.llm_model, 256) : void 0;
                      return PX(PX({}, Qm && "{}" !== Qm ? {
                        intent: Qm
                      } : {}), am && "unknown" !== am.toLowerCase() ? {
                        model: am
                      } : {})
                    } catch (mm) {
                      return {}
                    }
                  }(gm[0], Om),
                  ym = function(mm, xm) {
                    const Qm = mm[0];
                    if (!AQ(Qm)) return mm;
                    try {
                      const am = xm.intent && Se(Qm, "context"),
                        Xm = xm.model && Se(Qm, "llm_model");
                      if (!am && !Xm) return mm;
                      const Om = PX({}, Qm);
                      return am && delete Om.context, Xm && delete Om.llm_model, [Om, ...mm.slice(1)]
                    } catch (xm) {
                      return mm
                    }
                  }(gm, Om);
                let em;
                try {
                  em = Qm.apply(this === Xm ? mm : this, ym)
                } catch (mm) {
                  throw am._captureToolCall(xm, Xm, cm, !0, Km), mm
                }
                return (Fm = em) && "function" == typeof Fm.then ? Promise.resolve(em).then((mm => (am._captureToolCall(xm, Xm, cm, de(mm), Km), mm)), (mm => {
                  throw am._captureToolCall(xm, Xm, cm, !0, Km), mm
                })) : (am._captureToolCall(xm, Xm, cm, de(em), Km), em);
                var Fm
              }
            }), Xm
          }
          _captureToolCall(mm, xm, Qm, am, Xm) {
            const Om = Date.now() - Qm.getTime();
            for (const nm of mm.instances) {
              const gm = oe(nm.config.capture_webmcp);
              if (gm) try {
                nm.capture("$mcp_tool_call", PX(PX({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: xm.name,
                  $mcp_resource_name: xm.name,
                  $mcp_tool_description: xm.description,
                  $mcp_server_name: null == xQ ? void 0 : xQ.hostname,
                  $mcp_duration_ms: Om,
                  $mcp_is_error: am
                }, gm.intent && Xm.intent ? {
                  $mcp_intent: Xm.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), gm.model && Xm.model ? {
                  $mcp_llm_model: Xm.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Qm
                })
              } catch (mm) {
                continue
              }
            }
          }
        }
      };
    qK.__defaultExtensionClasses = PX({}, PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX({}, se), Ge), fe), he), Ue), Ne), Ie), we), Ee), Be), pe), le), Me), ie));
    const We = function() {
      Om.SDK_DIST_CHANNEL = "npm";
      const mm = SK[pK] = new qK;
      return function() {
        function mm() {
          mm.done || (mm.done = !0, Bc = !1, pn(SK, (function(mm) {
            mm._dom_loaded()
          })))
        }(null == mQ ? void 0 : mQ.addEventListener) ? "complete" === mQ.readyState ? mm() : Rn(mQ, "DOMContentLoaded", mm, {
          capture: !1
        }): Cx && In.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), mm
    }()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);