export const id = 333;
export const ids = [333];
export const modules = {
  43398: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => JN,
      g: () => mK
    });
    const aZ = "0.9.4",
      sZ = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: aZ
      };
    var GZ = sZ;
    const pZ = "$early_access_features",
      yZ = "$active_feature_flags",
      rZ = "$feature_flag_details",
      NZ = "$feature_flag_errors",
      gZ = "$feature_flag_evaluated_at",
      IZ = "$feature_flag_request_id",
      CZ = "$minimal_flag_called_events",
      KZ = "$enabled_feature_flags",
      vZ = "$stored_group_properties",
      uZ = "$stored_person_properties",
      qZ = "$flag_call_reported",
      zZ = "$flag_call_reported_session_id",
      hZ = "$feature_flag_payloads",
      oZ = "$override_feature_flags",
      nZ = "$override_feature_flag_payloads",
      JZ = "visibilitychange",
      cZ = "$people_distinct_id",
      bZ = "distinct_id",
      AZ = "$device_id",
      WZ = "$device_model",
      SZ = "__alias",
      LZ = "__cmpns",
      eZ = "$fbc",
      MZ = "$fbc_persistence",
      XZ = "$fbp",
      dZ = "$fbp_persistence",
      EZ = "__timers",
      tZ = "$autocapture_disabled_server_side",
      iZ = "$heatmaps_enabled_server_side",
      HZ = "$exception_capture_enabled_server_side",
      PZ = "$error_tracking_suppression_rules",
      UZ = "$error_tracking_capture_extension_exceptions",
      kZ = "$web_vitals_enabled_server_side",
      VZ = "$dead_clicks_enabled_server_side",
      DZ = "$product_tours_enabled_server_side",
      YZ = "$logs_capture_enabled_server_side",
      OZ = "$web_vitals_allowed_metrics",
      FZ = "$session_recording_remote_config",
      TZ = "$session_recording_enabled_server_side",
      RZ = "$replay_sample_rate",
      mZ = "$replay_override_sampling",
      lZ = "$replay_override_linked_flag",
      xZ = "$replay_override_url_trigger",
      wZ = "$replay_override_event_trigger",
      jZ = "$sesid",
      BZ = "$session_is_sampled",
      Zf = "$session_past_minimum_duration",
      ff = "$session_recording_url_trigger_activated_session",
      Qf = "$session_recording_event_trigger_activated_session",
      af = "$debug_first_full_snapshot_timestamp",
      sf = "$sess_rec_flush_size",
      Gf = "$groups",
      pf = "$surveys",
      yf = "$surveys_loaded_at",
      rf = "$surveys_activated",
      Nf = "$surveys_activated_session",
      gf = "$surveys_activated_timestamps",
      If = "ph_product_tours",
      Cf = "$product_tours_activated",
      Kf = "$product_tours_activated_session",
      vf = "$conversations_widget_session_id",
      uf = "$conversations_ticket_id",
      qf = "$conversations_widget_state",
      zf = "$conversations_user_traits",
      hf = "$user_state",
      of = "$client_session_props",
      nf = "$capture_rate_limit",
      Jf = "$initial_campaign_params",
      bf = "$initial_referrer_info",
      Af = "$initial_person_info",
      Wf = "$epp",
      Sf = "$posthog_cookieless",
      Lf = "$cookieless_mode",
      ef = "$sdk_debug_extensions_init_method",
      Mf = "$sdk_debug_extensions_init_time_ms",
      Xf = "$sdk_debug_recording_script_not_loaded",
      df = "$sdk_debug_replay_stale_config",
      Ef = "$sdk_debug_replay_event_trigger_status",
      tf = "$sdk_debug_replay_linked_flag_trigger_status",
      Hf = "$sdk_debug_replay_matched_recording_trigger_groups",
      Pf = "$sdk_debug_replay_pending_trigger_conditions",
      Uf = "$sdk_debug_replay_remote_trigger_matching_config",
      kf = "$sdk_debug_replay_trigger_groups_count",
      Vf = "$sdk_debug_replay_url_trigger_status",
      Df = "$session_recording_start_reason",
      Yf = "PostHog loadExternalDependency extension not found.",
      Of = "anonymous",
      Ff = "identified",
      Tf = "identified_only",
      Rf = "beforeunload",
      mf = "$pageview",
      lf = "$pageleave",
      xf = "$identify",
      wf = "$groupidentify",
      jf = "u" > typeof window ? window : void 0,
      Bf = "u" > typeof globalThis ? globalThis : jf,
      ZQ = null == Bf ? void 0 : Bf.navigator,
      fQ = null == Bf ? void 0 : Bf.document,
      QQ = null == Bf ? void 0 : Bf.location,
      aQ = null == Bf ? void 0 : Bf.fetch,
      sQ = (null == Bf ? void 0 : Bf.XMLHttpRequest) && "withCredentials" in new Bf.XMLHttpRequest ? Bf.XMLHttpRequest : void 0,
      GQ = null == Bf ? void 0 : Bf.AbortController,
      pQ = null == Bf ? void 0 : Bf.CompressionStream,
      yQ = null == ZQ ? void 0 : ZQ.userAgent,
      rQ = "undefined" != typeof globalThis ? globalThis : jf;
    rQ && "undefined" == typeof self && (rQ.self = rQ), rQ && "undefined" == typeof File && (rQ.File = function() {});
    const NQ = null != jf ? jf : {};
    var gQ = function(ZZ) {
        return ZZ.AnonymousId = "anonymous_id", ZZ.DistinctId = "distinct_id", ZZ.Props = "props", ZZ.EnablePersonProcessing = "enable_person_processing", ZZ.PersonMode = "person_mode", ZZ.FeatureFlagDetails = "feature_flag_details", ZZ.FeatureFlags = "feature_flags", ZZ.FeatureFlagPayloads = "feature_flag_payloads", ZZ.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ZZ.BootstrapFeatureFlags = "bootstrap_feature_flags", ZZ.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ZZ.OverrideFeatureFlags = "override_feature_flags", ZZ.Queue = "queue", ZZ.AiQueue = "ai_queue", ZZ.AiCaptureQueue = "ai_capture_queue", ZZ.LogsQueue = "logs_queue", ZZ.OptedOut = "opted_out", ZZ.SessionId = "session_id", ZZ.SessionStartTimestamp = "session_start_timestamp", ZZ.SessionLastTimestamp = "session_timestamp", ZZ.PersonProperties = "person_properties", ZZ.GroupProperties = "group_properties", ZZ.InstalledAppBuild = "installed_app_build", ZZ.InstalledAppVersion = "installed_app_version", ZZ.SessionReplay = "session_replay", ZZ.PushRegistered = "push_registered", ZZ.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ZZ.SurveyLastSeenDate = "survey_last_seen_date", ZZ.SurveysInProgress = "surveys_in_progress", ZZ.SurveysSeen = "surveys_seen", ZZ.Surveys = "surveys", ZZ.RemoteConfig = "remote_config", ZZ.FlagsEndpointWasHit = "flags_endpoint_was_hit", ZZ.DeviceId = "device_id", ZZ
      }({}),
      IQ = function(ZZ) {
        return ZZ.GZipJS = "gzip-js", ZZ.Base64 = "base64", ZZ
      }({});
    const CQ = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      KQ = ["token"];

    function vQ(ZZ, fZ) {
      return -1 !== ZZ.indexOf(fZ)
    }
    const uQ = function(ZZ) {
        return ZZ.trim()
      },
      qQ = function(ZZ) {
        return ZZ.replace(/^\$/, "")
      };

    function zQ(ZZ) {
      var fZ;
      const QZ = [];
      return null !== (fZ = JSON.stringify(ZZ, (function(ZZ, fZ) {
        if ("bigint" == typeof fZ) return fZ.toString();
        if ("function" != typeof fZ && "symbol" != typeof fZ) {
          if (fZ instanceof Error) return {
            name: fZ.name,
            message: fZ.message,
            stack: fZ.stack
          };
          if (fZ && "object" == typeof fZ) {
            for (; QZ.length > 0 && QZ[QZ.length - 1] !== this;) QZ.pop();
            if (QZ.includes(fZ)) return "[Circular]";
            QZ.push(fZ)
          }
          return fZ
        }
      }))) && void 0 !== fZ ? fZ : "null"
    }
    const hQ = Object.prototype,
      oQ = hQ.hasOwnProperty,
      nQ = hQ.toString,
      JQ = Array.isArray || function(ZZ) {
        return "[object Array]" === nQ.call(ZZ)
      },
      cQ = ZZ => "function" == typeof ZZ,
      bQ = ZZ => ZZ === Object(ZZ) && !JQ(ZZ),
      AQ = ZZ => {
        if (bQ(ZZ)) {
          for (const fZ in ZZ)
            if (oQ.call(ZZ, fZ)) return !1;
          return !0
        }
        return !1
      },
      WQ = ZZ => void 0 === ZZ,
      SQ = ZZ => "[object String]" == nQ.call(ZZ),
      LQ = ZZ => SQ(ZZ) && 0 === ZZ.trim().length,
      eQ = ZZ => null === ZZ,
      MQ = ZZ => WQ(ZZ) || eQ(ZZ),
      XQ = ZZ => "[object Number]" == nQ.call(ZZ) && ZZ == ZZ,
      dQ = ZZ => XQ(ZZ) && ZZ > 0,
      EQ = ZZ => "[object Boolean]" === nQ.call(ZZ),
      tQ = ZZ => vQ(CQ, ZZ),
      iQ = ZZ => vQ(KQ, ZZ);

    function HQ(ZZ) {
      return null === ZZ || "object" != typeof ZZ
    }

    function PQ(ZZ, fZ) {
      return {}.toString.call(ZZ) === `[object ${fZ}]`
    }

    function UQ(ZZ) {
      switch ({}.toString.call(ZZ)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return VQ(ZZ, Error)
      }
    }

    function kQ(ZZ) {
      return "u" > typeof Event && VQ(ZZ, Event)
    }

    function VQ(ZZ, fZ) {
      try {
        return ZZ instanceof fZ
      } catch (ZZ) {
        return !1
      }
    }
    const DQ = [!0, "true", 1, "1", "yes"],
      YQ = ZZ => vQ(DQ, ZZ),
      OQ = [!1, "false", 0, "0", "no"];

    function FQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      try {
        var yZ = ZZ[GZ](pZ),
          rZ = yZ.value
      } catch (ZZ) {
        return void QZ(ZZ)
      }
      yZ.done ? fZ(rZ) : Promise.resolve(rZ).then(aZ, sZ)
    }

    function TQ(ZZ) {
      return function() {
        var fZ = this,
          QZ = arguments;
        return new Promise((function(aZ, sZ) {
          var GZ = ZZ.apply(fZ, QZ);

          function pZ(ZZ) {
            FQ(GZ, aZ, sZ, pZ, yZ, "next", ZZ)
          }

          function yZ(ZZ) {
            FQ(GZ, aZ, sZ, pZ, yZ, "throw", ZZ)
          }
          pZ(void 0)
        }))
      }
    }
    const RQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      mQ = new Map,
      lQ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ZZ) return !1;
        const QZ = function(ZZ, fZ) {
            let QZ = "";
            for (let aZ = 0; fZ.length > aZ; aZ++) {
              const ZZ = fZ[aZ];
              QZ += ZZ.length + ":" + ZZ
            }
            return ZZ.length + ":" + ZZ + "|" + fZ.length + ":" + QZ
          }(ZZ, fZ),
          aZ = mQ.get(QZ);
        if (void 0 !== aZ) return aZ;
        const sZ = ZZ.toLowerCase(),
          GZ = RQ.concat(fZ).some((ZZ => -1 !== sZ.indexOf(ZZ.toLowerCase())));
        return 256 > mQ.size || mQ.clear(), mQ.set(QZ, GZ), GZ
      };

    function xQ(ZZ, fZ, QZ, aZ, sZ) {
      return fZ > QZ && (aZ.warn("min cannot be greater than max."), fZ = QZ), XQ(ZZ) ? ZZ > QZ ? (aZ.warn(" cannot be  greater than max: " + QZ + ". Using max value instead."), QZ) : fZ > ZZ ? (aZ.warn(" cannot be less than min: " + fZ + ". Using min value instead."), fZ) : ZZ : (aZ.warn(" must be a number. using max or fallback. max: " + QZ + ", fallback: " + sZ), xQ(null != sZ ? sZ : QZ, fZ, QZ, aZ))
    }
    var wQ = class {
      constructor(ZZ) {
        this._buckets = {}, this._onBucketRateLimited = ZZ._onBucketRateLimited, this._bucketSize = xQ(ZZ.bucketSize, 0, 100, ZZ._logger), this._refillRate = xQ(ZZ.refillRate, 0, this._bucketSize, ZZ._logger), this._refillInterval = xQ(ZZ.refillInterval, 0, 864e5, ZZ._logger)
      }
      _applyRefill(ZZ, fZ) {
        const QZ = Math.floor((fZ - ZZ.lastAccess) / this._refillInterval);
        QZ > 0 && (ZZ.tokens = Math.min(ZZ.tokens + QZ * this._refillRate, this._bucketSize), ZZ.lastAccess = ZZ.lastAccess + QZ * this._refillInterval)
      }
      consumeRateLimit(ZZ) {
        var fZ;
        const QZ = Date.now(),
          aZ = String(ZZ);
        let sZ = this._buckets[aZ];
        return sZ ? this._applyRefill(sZ, QZ) : (sZ = {
          tokens: this._bucketSize,
          lastAccess: QZ
        }, this._buckets[aZ] = sZ), 0 === sZ.tokens || (sZ.tokens--, 0 === sZ.tokens && (null === (fZ = this._onBucketRateLimited) || void 0 === fZ || fZ.call(this, ZZ)), 0 === sZ.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const jQ = "Mobile",
      BQ = "Android",
      Za = "Tablet",
      fa = "Android Tablet",
      Qa = "iPad",
      aa = "Apple Watch",
      sa = "Safari",
      Ga = "BlackBerry",
      pa = "Samsung Internet",
      ya = "Chrome",
      ra = "Chrome iOS",
      Na = "Internet Explorer",
      ga = "Internet Explorer Mobile",
      Ia = "Opera",
      Ca = "Microsoft Edge",
      Ka = "Firefox",
      va = "Firefox iOS",
      ua = "Nintendo",
      qa = "PlayStation",
      za = "Xbox",
      ha = "Android Mobile",
      oa = "Mobile Safari",
      na = "Windows",
      Ja = "Windows Phone",
      ca = "Nokia",
      ba = "Ouya",
      Aa = "Generic " + jQ.toLowerCase(),
      Wa = "Generic " + Za.toLowerCase(),
      Sa = "Konqueror",
      La = "Oculus Browser",
      ea = "Vivaldi",
      Ma = "Yandex",
      Xa = "Whale",
      da = "DuckDuckGo",
      Ea = "Pale Moon",
      ta = "Waterfox",
      ia = "Brave",
      Ha = "Claude",
      Pa = "Codex",
      Ua = "ChatGPT",
      ka = "Google Search App",
      Va = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Da = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Ya = new RegExp(za, "i"),
      Oa = new RegExp("PlayStation \\w+", "i"),
      Fa = new RegExp("Nintendo \\w+", "i"),
      Ta = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Ra = {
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
      ma = function(ZZ, fZ, QZ, aZ) {
        fZ = fZ || "";
        const sZ = function(ZZ) {
          return (null == ZZ ? void 0 : ZZ.brave) ? ia : null
        }(QZ);
        return sZ || ((null == aZ ? void 0 : aZ.detectGoogleSearchApp) && vQ(ZZ, "GSA/") ? ka : vQ(ZZ, " OPR/") && vQ(ZZ, "Mini") ? "Opera Mini" : vQ(ZZ, " OPR/") ? Ia : Ta.test(ZZ) ? Ga : vQ(ZZ, "IEMobile") || vQ(ZZ, "WPDesktop") ? ga : vQ(ZZ, "OculusBrowser") ? La : vQ(ZZ, "SamsungBrowser") ? pa : vQ(ZZ, "Edge") || vQ(ZZ, "Edg/") ? Ca : vQ(ZZ, "Vivaldi/") ? ea : vQ(ZZ, "YaBrowser/") ? Ma : vQ(ZZ, "Whale/") ? Xa : vQ(ZZ, "DuckDuckGo/") || vQ(ZZ, "Ddg/") ? da : vQ(ZZ, "Claude/") ? Ha : vQ(ZZ, "Codex/") ? Pa : vQ(ZZ, "ChatGPT/") ? Ua : vQ(ZZ, "FBIOS") ? "Facebook Mobile" : vQ(ZZ, "UCWEB") || vQ(ZZ, "UCBrowser") ? "UC Browser" : vQ(ZZ, "CriOS") ? ra : vQ(ZZ, "CrMo") || vQ(ZZ, ya) ? ya : vQ(ZZ, BQ) && vQ(ZZ, sa) ? ha : vQ(ZZ, "FxiOS") ? va : vQ(ZZ.toLowerCase(), Sa.toLowerCase()) ? Sa : vQ(ZZ, "Brave/") ? ia : ((ZZ, fZ) => fZ && vQ(fZ, "Apple") || function(ZZ) {
          return vQ(ZZ, sa) && !vQ(ZZ, ya) && !vQ(ZZ, BQ)
        }(ZZ))(ZZ, fZ) ? vQ(ZZ, jQ) ? oa : sa : vQ(ZZ, "PaleMoon/") ? Ea : vQ(ZZ, "Waterfox/") ? ta : vQ(ZZ, Ka) ? Ka : vQ(ZZ, "MSIE") || vQ(ZZ, "Trident/") ? Na : vQ(ZZ, "Gecko") ? Ka : "")
      },
      la = {
        [ga]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Ca]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [ya]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [ra]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [sa]: [Va],
        [oa]: [Va],
        [Ia]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Ka]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [va]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Sa]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Ga]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Va],
        [ha]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [pa]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [La]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [ea]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Ma]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Xa]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [ia]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Ha]: [Da],
        [Pa]: [Da],
        [Ua]: [Da],
        [da]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Ea]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [ta]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [ka]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Na]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      xa = function(ZZ, fZ, QZ, aZ) {
        const sZ = ma(ZZ, fZ, QZ, aZ),
          GZ = la[sZ];
        if (WQ(GZ)) return null;
        for (let pZ = 0; GZ.length > pZ; pZ++) {
          const fZ = ZZ.match(GZ[pZ]);
          if (fZ) return parseFloat(fZ[fZ.length - 2])
        }
        return null
      },
      wa = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ZZ => [za, ZZ && ZZ[1] || ""]],
        [new RegExp(ua, "i"), [ua, ""]],
        [new RegExp(qa, "i"), [qa, ""]],
        [Ta, [Ga, ""]],
        [new RegExp(na, "i"), (ZZ, fZ) => {
          if (/Phone/.test(fZ) || /WPDesktop/.test(fZ)) return [Ja, ""];
          if (new RegExp(jQ).test(fZ) && !/IEMobile\b/.test(fZ)) return ["Windows Mobile", ""];
          const QZ = /Windows NT ([0-9.]+)/i.exec(fZ);
          if (QZ && QZ[1]) {
            let ZZ = Ra[QZ[1]] || "";
            return /arm/i.test(fZ) && (ZZ = "RT"), [na, ZZ]
          }
          return [na, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ZZ => ZZ && ZZ[3] ? ["iOS", [ZZ[3], ZZ[4], ZZ[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ZZ => {
          let fZ = "";
          return ZZ && ZZ.length >= 3 && (fZ = WQ(ZZ[2]) ? ZZ[3] : ZZ[2]), ["watchOS", fZ]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ZZ => ZZ && ZZ[2] ? [BQ, [ZZ[2], ZZ[3], ZZ[4] || "0"].join(".")] : [BQ, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ZZ => {
          const fZ = ["Mac OS X", ""];
          return ZZ && ZZ[1] && (fZ[1] = [ZZ[1], ZZ[2], ZZ[3] || "0"].join(".")), fZ
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      ja = function(ZZ) {
        for (let fZ = 0; wa.length > fZ; fZ++) {
          const [QZ, aZ] = wa[fZ], sZ = QZ.exec(ZZ), GZ = sZ && (cQ(aZ) ? aZ(sZ, ZZ) : aZ);
          if (GZ) return GZ
        }
        return ["", ""]
      },
      Ba = function(ZZ) {
        return Fa.test(ZZ) ? ua : Oa.test(ZZ) ? qa : Ya.test(ZZ) ? za : new RegExp(ba, "i").test(ZZ) ? ba : new RegExp("(Windows Phone|WPDesktop)", "i").test(ZZ) ? Ja : /iPad/.test(ZZ) ? Qa : /iPod/.test(ZZ) ? "iPod Touch" : /iPhone/.test(ZZ) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ZZ) ? aa : Ta.test(ZZ) ? Ga : /(kobo)\s(ereader|touch)/i.test(ZZ) ? "Kobo" : new RegExp(ca, "i").test(ZZ) ? ca : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ZZ) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ZZ) ? "Kindle Fire" : /(Android|ZTE)/i.test(ZZ) ? new RegExp(jQ).test(ZZ) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ZZ) || /pixel[\daxl ]{1,6}/i.test(ZZ) && !/pixel c/i.test(ZZ) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ZZ) || /lmy47v/i.test(ZZ) && !/QTAQZ3/i.test(ZZ) ? BQ : fa : new RegExp("(pda|Mobile)", "i").test(ZZ) ? Aa : new RegExp(Za, "i").test(ZZ) && !new RegExp("Tablet pc", "i").test(ZZ) ? Wa : ""
      },
      Zs = function(ZZ, fZ) {
        var QZ;
        const aZ = Ba(ZZ);
        return aZ === Qa || aZ === fa || "Kobo" === aZ || "Kindle Fire" === aZ || aZ === Wa ? Za : aZ === ua || aZ === za || aZ === qa || aZ === ba ? "Console" : aZ === aa ? "Wearable" : aZ ? jQ : "Android" === (null == fZ ? void 0 : fZ.userAgentDataPlatform) && (null !== (QZ = null == fZ ? void 0 : fZ.maxTouchPoints) && void 0 !== QZ ? QZ : 0) > 0 ? 600 > Math.min(null !== (sZ = null == fZ ? void 0 : fZ.screenWidth) && void 0 !== sZ ? sZ : 0, null !== (GZ = null == fZ ? void 0 : fZ.screenHeight) && void 0 !== GZ ? GZ : 0) / (null !== (pZ = null == fZ ? void 0 : fZ.devicePixelRatio) && void 0 !== pZ ? pZ : 1) ? jQ : Za : "Desktop";
        var sZ, GZ, pZ
      },
      fs = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Qs = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", fs],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", fs],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", fs],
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
      as = "[Truncated]",
      ss = "[Unserializable]";

    function Gs(ZZ) {
      let fZ = "";
      for (let QZ = 0; ZZ.length > QZ; QZ++) {
        const aZ = ZZ.charCodeAt(QZ);
        if (55296 > aZ || aZ > 56319) fZ += 56320 > aZ || aZ > 57343 ? ZZ[QZ] : "\ufffd";
        else {
          const aZ = ZZ.charCodeAt(QZ + 1);
          56320 > aZ || aZ > 57343 ? fZ += "\ufffd" : (fZ += ZZ[QZ] + ZZ[QZ + 1], QZ++)
        }
      }
      return fZ
    }

    function ps(ZZ, fZ) {
      if (!fZ) return ZZ;
      let QZ = [];
      try {
        QZ = Object.keys(fZ)
      } catch (ZZ) {
        QZ = []
      }
      for (const aZ of QZ) {
        let QZ;
        try {
          QZ = fZ[aZ]
        } catch (ZZ) {
          QZ = ss
        }
        Object.defineProperty(ZZ, aZ, {
          value: QZ,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ZZ
    }
    Date, Date;
    const ys = 3e5;
    var rs = class {
      record(ZZ) {
        if ("too-large" === ZZ.kind) return;
        if ("retry-later" !== ZZ.kind) return void this.reset();
        if (!ZZ.retryAfterMs) return;
        const fZ = this.isOpen(),
          QZ = Date.now(),
          aZ = Math.min(ZZ.retryAfterMs, ys);
        if (!fZ) return this._installedAt = QZ, void(this._until = QZ + aZ);
        this._until = Math.max(this._until, Math.min(QZ + aZ, this._installedAt + ys))
      }
      remainingMs() {
        const ZZ = Date.now();
        if (this._installedAt - 5e3 > ZZ) return this.reset(), 0;
        const fZ = Math.min(ys, Math.max(0, this._until - ZZ));
        return 0 === fZ && this.reset(), fZ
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
    const Ns = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function gs(ZZ, fZ) {
      return "string" == typeof(QZ = ZZ) && Ns.test(QZ) ? ZZ : fZ();
      var QZ
    }

    function Is(ZZ, fZ) {
      const QZ = new Error(fZ);
      try {
        Object.defineProperty(QZ, "name", {
          value: ZZ,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ZZ) {}
      return QZ
    }

    function Cs(ZZ) {
      return ZZ ? ZZ.split("#")[0] : ZZ
    }

    function Ks(ZZ) {
      try {
        return ZZ()
      } catch (ZZ) {
        return
      }
    }

    function vs(ZZ, fZ) {
      const QZ = setTimeout(ZZ, fZ);
      return null != QZ && QZ.unref && (null == QZ || QZ.unref()), QZ
    }

    function us(ZZ, fZ, QZ) {
      return qs.apply(this, arguments)
    }

    function qs() {
      return (qs = TQ((function*(ZZ, fZ, QZ) {
        let aZ;
        try {
          return yield Promise.race([ZZ, new Promise(((ZZ, sZ) => {
            aZ = vs((() => {
              try {
                null == QZ || QZ(), ZZ()
              } catch (ZZ) {
                sZ(ZZ)
              }
            }), fZ)
          }))])
        } finally {
          clearTimeout(aZ)
        }
      }))).apply(this, arguments)
    }

    function zs(ZZ) {
      return zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
        return typeof ZZ
      } : function(ZZ) {
        return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
      }, zs(ZZ)
    }

    function hs(ZZ, fZ, QZ) {
      return (fZ = function(ZZ) {
        var fZ = function(ZZ) {
          if ("object" != zs(ZZ) || !ZZ) return ZZ;
          var fZ = ZZ[Symbol.toPrimitive];
          if (void 0 !== fZ) {
            var QZ = fZ.call(ZZ, "string");
            if ("object" != zs(QZ)) return QZ;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ZZ)
        }(ZZ);
        return "symbol" == zs(fZ) ? fZ : fZ + ""
      }(fZ)) in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }

    function os(ZZ, fZ) {
      var QZ = Object.keys(ZZ);
      if (Object.getOwnPropertySymbols) {
        var aZ = Object.getOwnPropertySymbols(ZZ);
        fZ && (aZ = aZ.filter((function(fZ) {
          return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
        }))), QZ.push.apply(QZ, aZ)
      }
      return QZ
    }

    function ns(ZZ) {
      for (var fZ = 1; arguments.length > fZ; fZ++) {
        var QZ = null != arguments[fZ] ? arguments[fZ] : {};
        fZ % 2 ? os(Object(QZ), !0).forEach((function(fZ) {
          hs(ZZ, fZ, QZ[fZ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : os(Object(QZ)).forEach((function(fZ) {
          Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
        }))
      }
      return ZZ
    }
    let cs, bs, As, Ws;

    function Ss(ZZ) {
      var fZ;
      const QZ = globalThis._posthogChunkIds,
        aZ = globalThis._debugIds;
      if (!QZ && !aZ) return;
      const sZ = QZ ? Object.keys(QZ) : [],
        GZ = aZ ? Object.keys(aZ) : [];
      if (Ws && Ls(QZ, sZ, bs) && Ls(aZ, GZ, As)) return Ws;
      bs = QZ ? ns({}, QZ) : void 0, As = aZ ? ns({}, aZ) : void 0, Ws = {}, null !== (fZ = cs) && void 0 !== fZ || (cs = {});
      const pZ = (fZ, QZ) => {
        for (const sZ of fZ) {
          const fZ = QZ[sZ];
          if (!fZ) continue;
          const GZ = null == cs ? void 0 : cs[sZ];
          if (GZ) {
            Ws[GZ] = fZ;
            continue
          }
          const pZ = ZZ(sZ);
          for (let ZZ = pZ.length - 1; ZZ >= 0; ZZ--) {
            var aZ;
            const QZ = null === (aZ = pZ[ZZ]) || void 0 === aZ ? void 0 : aZ.filename;
            if (QZ) {
              Ws[QZ] = fZ, cs[sZ] = QZ;
              break
            }
          }
        }
      };
      return aZ && pZ(GZ, aZ), QZ && pZ(sZ, QZ), Ws
    }

    function Ls(ZZ, fZ, QZ) {
      return ZZ && QZ ? fZ.length === Object.keys(QZ).length && fZ.every((fZ => ZZ[fZ] === QZ[fZ])) : ZZ === QZ
    }
    var es = class {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ZZ, this.stackParser = fZ, this.modifiers = QZ
      }
      buildFromUnknown(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = fZ && fZ.mechanism || {
            handled: !0,
            type: "generic"
          },
          aZ = this.buildCoercingContext(QZ, fZ, 0).apply(ZZ),
          sZ = this.buildParsingContext(fZ),
          GZ = this.parseStacktrace(aZ, sZ);
        return {
          $exception_list: this.convertToExceptionList(GZ, QZ),
          $exception_level: "error"
        }
      }
      modifyFrames(ZZ) {
        var fZ = this;
        return TQ((function*() {
          for (const QZ of ZZ) QZ.stacktrace && QZ.stacktrace.frames && JQ(QZ.stacktrace.frames) && (QZ.stacktrace.frames = yield fZ.applyModifiers(QZ.stacktrace.frames));
          return ZZ
        }))()
      }
      coerceFallback(ZZ) {
        var fZ;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (fZ = ZZ.syntheticException) || void 0 === fZ ? void 0 : fZ.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ZZ, fZ) {
        var QZ;
        let aZ, sZ;
        if (null != ZZ.cause && (aZ = this.parseStacktrace(ZZ.cause, fZ)), "" != ZZ.stack && null != ZZ.stack) try {
          sZ = this.applyChunkIds(this.stackParser(ZZ.stack, ZZ.synthetic ? fZ.skipFirstLines : 0), fZ.chunkIdMap)
        } catch (ZZ) {}
        return ns(ns({}, ZZ), {}, {
          cause: aZ,
          stack: sZ,
          errors: null === (QZ = ZZ.errors) || void 0 === QZ ? void 0 : QZ.map((ZZ => this.parseStacktrace(ZZ, fZ)))
        })
      }
      applyChunkIds(ZZ, fZ) {
        return ZZ.map((ZZ => (ZZ.filename && fZ && (ZZ.chunk_id = fZ[ZZ.filename]), ZZ)))
      }
      applyCoercers(ZZ, fZ) {
        for (const QZ of this.coercers)
          if (QZ.match(ZZ)) return QZ.coerce(ZZ, fZ);
        return this.coerceFallback(fZ)
      }
      applyModifiers(ZZ) {
        var fZ = this;
        return TQ((function*() {
          let QZ = ZZ;
          for (const ZZ of fZ.modifiers) QZ = yield ZZ(QZ);
          return QZ
        }))()
      }
      convertToExceptionList(ZZ, fZ) {
        const QZ = [],
          aZ = (ZZ, sZ, GZ) => {
            var pZ;
            const yZ = QZ.length,
              rZ = void 0 === sZ ? ns(ns({
                type: "string" == typeof fZ.type && fZ.type.length > 0 ? fZ.type : "generic"
              }, "boolean" == typeof fZ.handled ? {
                handled: fZ.handled
              } : void 0 === fZ.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof fZ.synthetic ? fZ.synthetic : ZZ.synthetic,
                exception_id: yZ
              }) : {
                type: "chained",
                source: GZ,
                synthetic: ZZ.synthetic,
                exception_id: yZ,
                parent_id: sZ
              },
              NZ = {
                type: ZZ.type,
                value: ZZ.value,
                mechanism: rZ
              };
            ZZ.stack && (NZ.stacktrace = {
              type: "raw",
              frames: ZZ.stack
            }), QZ.push(NZ), ZZ.cause && aZ(ZZ.cause, yZ, "cause");
            for (const fZ of null !== (pZ = ZZ.errors) && void 0 !== pZ ? pZ : []) aZ(fZ, yZ, "member")
          };
        return aZ(ZZ), QZ
      }
      buildParsingContext(ZZ) {
        var fZ;
        return {
          chunkIdMap: Ss(this.stackParser),
          skipFirstLines: null !== (fZ = ZZ.skipFirstLines) && void 0 !== fZ ? fZ : 1
        }
      }
      getAggregateErrors(ZZ) {
        try {
          if (UQ(ZZ)) {
            let QZ = Object.getPrototypeOf(ZZ);
            for (let aZ = 0; QZ && 100 > aZ; aZ++) {
              var fZ;
              const aZ = null === (fZ = Object.getOwnPropertyDescriptor(QZ, "constructor")) || void 0 === fZ ? void 0 : fZ.value;
              if ("function" == typeof aZ && "AggregateError" === aZ.name) {
                const fZ = ZZ.errors;
                return JQ(fZ) ? fZ : void 0
              }
              QZ = Object.getPrototypeOf(QZ)
            }
          }
        } catch (ZZ) {}
      }
      buildCoercingContext(ZZ, fZ) {
        var QZ = this;
        let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sZ = 0,
          GZ = 0,
          pZ = !1;
        const yZ = new Set,
          rZ = [],
          NZ = {},
          gZ = function(ZZ, fZ) {
            let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const gZ = IZ(fZ, aZ),
              CZ = gZ.apply;
            if (gZ.apply = fZ => {
                rZ.push(ZZ);
                try {
                  return CZ(fZ)
                } finally {
                  rZ.pop()
                }
              }, aZ > 4 || aZ > 0 && -1 !== rZ.indexOf(ZZ)) return QZ.coerceFallback(gZ);
            const KZ = "object" == typeof ZZ && null !== ZZ || "function" == typeof ZZ;
            if (0 === aZ && sZ >= 50 || KZ && yZ.has(ZZ)) return;
            KZ && yZ.add(ZZ), 0 === aZ && sZ++;
            const vZ = QZ.getAggregateErrors(ZZ);
            let uZ, qZ;
            pZ || (pZ = !!vZ);
            try {
              if (uZ = QZ.applyCoercers(ZZ, gZ), !uZ) throw NZ
            } catch (ZZ) {
              if (ZZ === NZ) return void(0 === aZ && sZ--);
              if (!pZ) throw ZZ;
              uZ = QZ.coerceFallback(gZ)
            }
            if (!vZ || sZ >= 50) return uZ;
            try {
              qZ = vZ.length
            } catch (ZZ) {
              return uZ
            }
            if (!Number.isInteger(qZ) || 0 > qZ || qZ > 4294967295) return uZ;
            const zZ = [];
            for (let pZ = 0; 50 > sZ && 1e3 > GZ && qZ > pZ; pZ++) {
              let aZ;
              GZ++;
              try {
                aZ = gZ.next(vZ[pZ])
              } catch (ZZ) {
                sZ++, aZ = QZ.coerceFallback(IZ(fZ + 1))
              }
              aZ && zZ.push(aZ)
            }
            return ns(ns({}, uZ), {}, {
              errors: zZ
            })
          },
          IZ = function(QZ) {
            let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return ns(ns({}, fZ), {}, {
              syntheticException: 0 == QZ ? fZ.syntheticException : void 0,
              mechanism: 0 == QZ ? ZZ : {},
              apply(ZZ) {
                const fZ = gZ(ZZ, QZ, aZ + 1);
                if (!fZ) throw NZ;
                return fZ
              },
              next: ZZ => gZ(ZZ, QZ + 1)
            })
          },
          CZ = IZ(aZ);
        return ns(ns({}, CZ), {}, {
          apply: ZZ => {
            var fZ;
            return null !== (fZ = gZ(ZZ, aZ)) && void 0 !== fZ ? fZ : this.coerceFallback(CZ)
          }
        })
      }
    };
    const Ms = /^([a-z][a-z0-9.+-]+):/i,
      Xs = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function ds(ZZ) {
      if (!ZZ || "<anonymous>" === ZZ) return !1;
      const fZ = Ms.exec(ZZ);
      return !fZ || Xs.includes(fZ[1].toLowerCase())
    }

    function Es(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = {
        platform: ZZ,
        filename: fZ,
        function: "<anonymous>" === QZ ? "?" : QZ,
        in_app: ds(fZ)
      };
      return WQ(aZ) || (GZ.lineno = aZ), WQ(sZ) || (GZ.colno = sZ), GZ
    }
    const ts = (ZZ, fZ) => {
        const QZ = -1 !== ZZ.indexOf("safari-extension"),
          aZ = -1 !== ZZ.indexOf("safari-web-extension");
        return QZ || aZ ? [-1 !== ZZ.indexOf("@") ? ZZ.split("@")[0] : "?", QZ ? `safari-extension:${fZ}` : `safari-web-extension:${fZ}`] : [ZZ, fZ]
      },
      Hs = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Ps = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Us = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      ks = (ZZ, fZ) => {
        const QZ = Hs.exec(ZZ);
        if (QZ) {
          const [, ZZ, aZ, sZ] = QZ;
          return Es(fZ, ZZ, "?", +aZ, +sZ)
        }
        const aZ = Ps.exec(ZZ);
        if (aZ) {
          if (aZ[2] && 0 === aZ[2].indexOf("eval")) {
            const ZZ = Us.exec(aZ[2]);
            ZZ && (aZ[2] = ZZ[1], aZ[3] = ZZ[2], aZ[4] = ZZ[3])
          }
          const [ZZ, QZ] = ts(aZ[1] || "?", aZ[2]);
          return Es(fZ, QZ, ZZ, aZ[3] ? +aZ[3] : void 0, aZ[4] ? +aZ[4] : void 0)
        }
      },
      Vs = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Ds = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ys = (ZZ, fZ) => {
        const QZ = Vs.exec(ZZ);
        if (QZ) {
          if (QZ[3] && QZ[3].indexOf(" > eval") > -1) {
            const ZZ = Ds.exec(QZ[3]);
            ZZ && (QZ[1] = QZ[1] || "eval", QZ[3] = ZZ[1], QZ[4] = ZZ[2], QZ[5] = "")
          }
          let ZZ = QZ[3],
            aZ = QZ[1] || "?";
          return [aZ, ZZ] = ts(aZ, ZZ), Es(fZ, ZZ, aZ, QZ[4] ? +QZ[4] : void 0, QZ[5] ? +QZ[5] : void 0)
        }
      },
      Os = /\(error: (.*)\)/;

    function Fs(ZZ, fZ) {
      return ZZ.filename === fZ.filename && ZZ.function === fZ.function && ZZ.module === fZ.module && ZZ.lineno === fZ.lineno && ZZ.colno === fZ.colno
    }

    function Ts(ZZ) {
      for (let fZ = 1; 10 >= fZ; fZ++) {
        const QZ = ZZ.length - 2 * fZ;
        if (0 > QZ) break;
        let aZ = !0;
        for (let sZ = 0; fZ > sZ; sZ++)
          if (!Fs(ZZ[QZ + sZ], ZZ[QZ + fZ + sZ])) {
            aZ = !1;
            break
          } if (aZ) {
          for (let aZ = 0; fZ > aZ; aZ++) ZZ[QZ + aZ] = ZZ[QZ + fZ + aZ];
          return ZZ.length = QZ + fZ, {
            start: QZ,
            length: fZ
          }
        }
      }
    }

    function Rs(ZZ, fZ) {
      const QZ = fZ.start + fZ.length,
        aZ = ls(ZZ, fZ);
      aZ && ZZ.splice(QZ + aZ === ZZ.length ? QZ : fZ.start, aZ)
    }

    function ms(ZZ, fZ) {
      let QZ = fZ.start;
      for (; QZ > 0 && Fs(ZZ[QZ - 1], ZZ[QZ - 1 + fZ.length]);) QZ--;
      return fZ.start - QZ
    }

    function ls(ZZ, fZ) {
      const QZ = fZ.start + fZ.length;
      let aZ = QZ;
      for (; ZZ.length > aZ && Fs(ZZ[aZ], ZZ[aZ - fZ.length]);) aZ++;
      return aZ - QZ
    }

    function xs(ZZ, fZ) {
      const QZ = fZ[0];
      let aZ = ZZ.length - (QZ ? ms(ZZ, QZ) : 0);
      for (const sZ of fZ) aZ -= ls(ZZ, sZ);
      return aZ
    }

    function ws(ZZ, fZ, QZ) {
      for (let aZ = 0; ZZ.length > aZ; aZ++) {
        const sZ = ZZ[(fZ + aZ) % ZZ.length],
          GZ = ZZ[(QZ + aZ) % ZZ.length];
        if (sZ !== GZ) return GZ > sZ
      }
      return !1
    }
    var Bs = class {
        match(ZZ) {
          return this.isDOMException(ZZ) || this.isDOMError(ZZ)
        }
        coerce(ZZ, fZ) {
          const QZ = SQ(ZZ.stack);
          return {
            type: this.getType(ZZ),
            value: this.getValue(ZZ),
            stack: QZ ? ZZ.stack : void 0,
            cause: ZZ.cause ? fZ.next(ZZ.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ZZ) {
          return this.isDOMError(ZZ) ? "DOMError" : "DOMException"
        }
        getValue(ZZ) {
          const fZ = ZZ.name || (this.isDOMError(ZZ) ? "DOMError" : "DOMException");
          return ZZ.message ? `${fZ}: ${ZZ.message}` : fZ
        }
        isDOMException(ZZ) {
          return PQ(ZZ, "DOMException")
        }
        isDOMError(ZZ) {
          return PQ(ZZ, "DOMError")
        }
      },
      ZG = class {
        match(ZZ) {
          return UQ(ZZ)
        }
        coerce(ZZ, fZ) {
          var QZ;
          const aZ = this.getStack(ZZ),
            sZ = void 0 === aZ ? null === (QZ = fZ.syntheticException) || void 0 === QZ ? void 0 : QZ.stack : void 0,
            GZ = !!sZ;
          return {
            type: this.getType(ZZ),
            value: this.getMessage(ZZ, fZ),
            stack: null != aZ ? aZ : sZ,
            cause: ZZ.cause ? fZ.next(ZZ.cause) : void 0,
            synthetic: GZ
          }
        }
        getType(ZZ) {
          return ZZ.name || ZZ.constructor.name
        }
        getMessage(ZZ, fZ) {
          const QZ = ZZ.message;
          return String(QZ.error && "string" == typeof QZ.error.message ? QZ.error.message : QZ)
        }
        getStack(ZZ) {
          try {
            const fZ = ZZ.stacktrace;
            if ("string" == typeof fZ && fZ.length > 0) return fZ;
            const QZ = ZZ.stack;
            return "string" == typeof QZ && QZ.length > 0 ? QZ : void 0
          } catch (ZZ) {
            return
          }
        }
      },
      fG = class {
        match(ZZ) {
          return !!PQ(ZZ, "ErrorEvent") && (null != ZZ.error || this._hasUsableMessage(ZZ))
        }
        coerce(ZZ, fZ) {
          var QZ;
          if (null != ZZ.error) return fZ.apply(ZZ.error);
          const aZ = fZ.apply(ZZ.message);
          return ns(ns({}, aZ), {}, {
            stack: null !== (QZ = this._buildLocationStack(ZZ)) && void 0 !== QZ ? QZ : aZ.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ZZ) {
          return SQ(ZZ.message) && ZZ.message.length > 0
        }
        _buildLocationStack(ZZ) {
          var fZ, QZ;
          const aZ = ZZ,
            sZ = null !== (fZ = aZ.lineno) && void 0 !== fZ ? fZ : 0,
            GZ = null !== (QZ = aZ.colno) && void 0 !== QZ ? QZ : 0;
          if (SQ(aZ.filename) && 0 !== aZ.filename.length && 0 !== sZ) return `Error\n    at ${aZ.filename}:${sZ}:${GZ}`
        }
      };
    const QG = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var aG = class {
      match(ZZ) {
        return "string" == typeof ZZ
      }
      coerce(ZZ, fZ) {
        var QZ;
        const [aZ, sZ] = this.getInfos(ZZ);
        return {
          type: null != aZ ? aZ : "Error",
          value: null != sZ ? sZ : ZZ,
          stack: null === (QZ = fZ.syntheticException) || void 0 === QZ ? void 0 : QZ.stack,
          synthetic: !0
        }
      }
      getInfos(ZZ) {
        let fZ = "Error",
          QZ = ZZ;
        const aZ = ZZ.match(QG);
        return aZ && (fZ = aZ[1], QZ = aZ[2]), [fZ, QZ]
      }
    };
    const sG = ["fatal", "error", "warning", "log", "info", "debug"];

    function GG(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const QZ = Object.keys(ZZ);
      if (QZ.sort(), !QZ.length) return "[object has no keys]";
      for (let aZ = QZ.length; aZ > 0; aZ--) {
        const ZZ = QZ.slice(0, aZ).join(", ");
        if (fZ >= ZZ.length) return aZ === QZ.length ? ZZ : ZZ.length > fZ ? `${ZZ.slice(0,fZ)}...` : ZZ
      }
      return ""
    }
    var pG = class {
        match(ZZ) {
          return "object" == typeof ZZ && null !== ZZ
        }
        coerce(ZZ, fZ) {
          var QZ, aZ;
          const sZ = this.getErrorPropertyFromObject(ZZ);
          return sZ ? fZ.apply(sZ) : {
            type: this.getType(ZZ),
            value: this.getValue(ZZ),
            stack: null !== (QZ = this.getStack(ZZ)) && void 0 !== QZ ? QZ : null === (aZ = fZ.syntheticException) || void 0 === aZ ? void 0 : aZ.stack,
            level: this.isSeverityLevel(ZZ.level) ? ZZ.level : "error",
            synthetic: !0
          }
        }
        getType(ZZ) {
          if (kQ(ZZ)) return ZZ.constructor.name;
          const fZ = "name" in ZZ ? ZZ.name : void 0;
          return SQ(fZ) && !LQ(fZ) ? fZ : "Error"
        }
        getValue(ZZ) {
          if ("name" in ZZ && "string" == typeof ZZ.name) {
            let fZ = `'${ZZ.name}' captured as exception`;
            return "message" in ZZ && "string" == typeof ZZ.message && (fZ += ` with message: '${ZZ.message}'`), fZ
          }
          if ("message" in ZZ && "string" == typeof ZZ.message) return ZZ.message;
          const fZ = this.getObjectClassName(ZZ);
          return `${fZ&&"Object"!==fZ?`'${fZ}'`:"Object"} captured as exception with keys: ${GG(ZZ)}`
        }
        isSeverityLevel(ZZ) {
          return SQ(ZZ) && !LQ(ZZ) && sG.indexOf(ZZ) >= 0
        }
        getStack(ZZ) {
          try {
            return SQ(ZZ.stacktrace) && ZZ.stacktrace.length > 0 ? ZZ.stacktrace : SQ(ZZ.stack) && ZZ.stack.length > 0 ? ZZ.stack : void 0
          } catch (ZZ) {
            return
          }
        }
        getErrorPropertyFromObject(ZZ) {
          for (const fZ in ZZ)
            if ({}.hasOwnProperty.call(ZZ, fZ)) {
              const QZ = ZZ[fZ];
              if (UQ(QZ)) return QZ
            }
        }
        getObjectClassName(ZZ) {
          try {
            const fZ = Object.getPrototypeOf(ZZ);
            return fZ ? fZ.constructor.name : void 0
          } catch (ZZ) {
            return
          }
        }
      },
      yG = class {
        match(ZZ) {
          return kQ(ZZ)
        }
        coerce(ZZ, fZ) {
          var QZ;
          const aZ = ZZ.constructor.name;
          return {
            type: aZ,
            value: `${aZ} captured as exception with keys: ${GG(ZZ)}`,
            stack: null === (QZ = fZ.syntheticException) || void 0 === QZ ? void 0 : QZ.stack,
            synthetic: !0
          }
        }
      },
      rG = class {
        match(ZZ) {
          return HQ(ZZ)
        }
        coerce(ZZ, fZ) {
          var QZ;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ZZ)}`,
            stack: null === (QZ = fZ.syntheticException) || void 0 === QZ ? void 0 : QZ.stack,
            synthetic: !0
          }
        }
      },
      NG = class {
        match(ZZ) {
          return PQ(ZZ, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ZZ)
        }
        isCustomEventWrappingRejection(ZZ) {
          if (!kQ(ZZ)) return !1;
          try {
            const fZ = ZZ.detail;
            return null != fZ && "object" == typeof fZ && "reason" in fZ
          } catch (ZZ) {
            return !1
          }
        }
        coerce(ZZ, fZ) {
          var QZ;
          const aZ = this.getUnhandledRejectionReason(ZZ);
          return HQ(aZ) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(aZ)}`,
            stack: null === (QZ = fZ.syntheticException) || void 0 === QZ ? void 0 : QZ.stack,
            synthetic: !0
          } : fZ.apply(aZ)
        }
        getUnhandledRejectionReason(ZZ) {
          try {
            if ("reason" in ZZ) return ZZ.reason;
            if ("detail" in ZZ && null != ZZ.detail && "object" == typeof ZZ.detail && "reason" in ZZ.detail) return ZZ.detail.reason
          } catch (ZZ) {}
          return ZZ
        }
      };
    const gG = "$message",
      IG = "$timestamp",
      CG = new Set([gG, IG]),
      KG = {
        enabled: !0,
        max_bytes: 32768
      };

    function vG(ZZ) {
      var fZ;
      return ZZ ? {
        enabled: null !== (fZ = ZZ.enabled) && void 0 !== fZ ? fZ : KG.enabled,
        max_bytes: qG(ZZ.max_bytes, KG.max_bytes)
      } : ns({}, KG)
    }
    var uG = class {
      constructor(ZZ) {
        this._entries = [], this._totalBytes = 0, this._config = vG(ZZ)
      }
      setConfig(ZZ) {
        this._config = vG(ZZ), this._trimToMaxBytes()
      }
      add(ZZ) {
        const fZ = function(ZZ) {
          let fZ;
          try {
            fZ = zQ(ZZ)
          } catch (ZZ) {
            return
          }
          try {
            const ZZ = JSON.parse(fZ);
            if (!bQ(ZZ)) return;
            const QZ = ZZ,
              aZ = QZ[gG],
              sZ = QZ[IG];
            if (!SQ(aZ) || 0 === aZ.trim().length) return;
            if (!SQ(sZ) && !XQ(sZ)) return;
            return {
              step: QZ,
              json: fZ
            }
          } catch (ZZ) {
            return
          }
        }(ZZ);
        if (!fZ) return;
        const QZ = function(ZZ) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ZZ).length;
          const fZ = encodeURIComponent(ZZ);
          let QZ = 0;
          for (let aZ = 0; fZ.length > aZ; aZ++) "%" === fZ[aZ] ? (QZ += 1, aZ += 2) : QZ += 1;
          return QZ
        }(fZ.json);
        QZ > this._config.max_bytes || (this._entries.push({
          step: fZ.step,
          bytes: QZ
        }), this._totalBytes += QZ, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((ZZ => ZZ.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const ZZ = this._entries.shift();
          ZZ && (this._totalBytes -= ZZ.bytes)
        }
      }
    };

    function qG(ZZ, fZ) {
      if (!XQ(ZZ) || 1 / 0 === ZZ || -1 / 0 === ZZ) return fZ;
      const QZ = Math.floor(ZZ);
      return 0 > QZ ? fZ : QZ
    }
    const zG = ZZ => {
      if ("string" != typeof ZZ) return ZZ;
      try {
        return JSON.parse(ZZ)
      } catch (sZ) {
        return ZZ
      }
    };

    function hG(ZZ) {
      return "string" == typeof ZZ || ZZ
    }

    function oG(ZZ) {
      return "string" == typeof ZZ ? ZZ : void 0
    }
    const nG = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      JG = "NativeGzipValidationError",
      cG = ZZ => ZZ.length >= 2 && 31 === ZZ[0] && 139 === ZZ[1],
      bG = (ZZ, fZ) => ZZ === IQ.GZipJS || fZ === IQ.GZipJS || "gzip" === fZ,
      AG = ZZ => !(!ZZ || "object" != typeof ZZ) && "NotReadableError" === ("name" in ZZ ? String(ZZ.name) : "");
    let WG;
    const SG = ZZ => {
        throw Is(JG, `Native gzip produced invalid output: ${ZZ}`)
      },
      LG = (eG = TQ((function*(ZZ, fZ) {
        18 > ZZ.size && SG("too-short");
        const QZ = new Uint8Array(yield ZZ.slice(0, 10).arrayBuffer());
        cG(QZ) && 8 === QZ[2] || SG("invalid-header");
        const aZ = new DataView(yield ZZ.slice(ZZ.size - 8).arrayBuffer());
        aZ.getUint32(0, !0) !== (ZZ => {
          const fZ = (() => {
            if (WG) return WG;
            WG = [];
            for (let ZZ = 0; 256 > ZZ; ZZ++) {
              let fZ = ZZ;
              for (let ZZ = 0; 8 > ZZ; ZZ++) fZ = 1 & fZ ? 3988292384 ^ fZ >>> 1 : fZ >>> 1;
              WG[ZZ] = fZ >>> 0
            }
            return WG
          })();
          let QZ = 4294967295;
          for (let aZ = 0; ZZ.length > aZ; aZ++) QZ = fZ[255 & (QZ ^ ZZ[aZ])] ^ QZ >>> 8;
          return (4294967295 ^ QZ) >>> 0
        })(fZ) && SG("invalid-crc");
        const sZ = fZ.length >>> 0;
        aZ.getUint32(4, !0) !== sZ && SG("invalid-size")
      })), function(ZZ, fZ) {
        return eG.apply(this, arguments)
      });
    var eG;

    function MG() {
      return MG = TQ((function*(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          QZ = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const fZ = (new TextEncoder).encode(ZZ),
            QZ = new globalThis.CompressionStream("gzip"),
            sZ = QZ.writable.getWriter(),
            GZ = sZ.write(fZ).then((() => sZ.close())).catch((aZ = TQ((function*(ZZ) {
              try {
                yield sZ.abort(ZZ)
              } catch (ZZ) {}
              throw ZZ
            })), function(ZZ) {
              return aZ.apply(this, arguments)
            })),
            pZ = new Response(QZ.readable).blob(),
            [yZ] = yield Promise.all([pZ, GZ]);
          return yield LG(yZ, fZ), yZ
        } catch (ZZ) {
          if (null == QZ ? void 0 : QZ.rethrow) throw ZZ;
          return fZ && console.error("Failed to gzip compress data", ZZ), null
        }
        var aZ
      })), MG.apply(this, arguments)
    }

    function XG(ZZ, fZ) {
      if (null == ZZ) return {};
      var QZ, aZ, sZ = function(ZZ, fZ) {
        if (null == ZZ) return {};
        var QZ = {};
        for (var aZ in ZZ)
          if ({}.hasOwnProperty.call(ZZ, aZ)) {
            if (fZ.includes(aZ)) continue;
            QZ[aZ] = ZZ[aZ]
          } return QZ
      }(ZZ, fZ);
      if (Object.getOwnPropertySymbols) {
        var GZ = Object.getOwnPropertySymbols(ZZ);
        for (aZ = 0; GZ.length > aZ; aZ++) fZ.includes(QZ = GZ[aZ]) || {}.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
      }
      return sZ
    }
    const dG = "[redacted]",
      EG = /^[A-Za-z0-9+/\n\r]+=*$/,
      tG = /^[A-Za-z0-9_-]+={0,2}$/,
      iG = /[-_]/,
      HG = /^data:[^,\s]*;base64,/i,
      PG = /^[A-Za-z0-9+/_-]+={0,2}$/,
      UG = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      kG = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      VG = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      DG = /[\s<>"]/,
      YG = new RegExp(VG.source, "i"),
      OG = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      FG = new RegExp(`^${OG.source}`, "i"),
      TG = new RegExp(OG.source, "gi"),
      RG = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      mG = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      lG = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      xG = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      wG = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      jG = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      BG = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Zp = /\b\d(?:[ ./-]?\d){12,}\b/g,
      fp = /\d+/g,
      Qp = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      ap = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function sp(ZZ) {
      return function(ZZ) {
        return kG.test(ZZ)
      }(ZZ) || RG.test(ZZ) || mG.test(ZZ)
    }

    function Gp(ZZ) {
      return ZZ.split("&", 129).length > 128
    }

    function pp(ZZ, fZ, QZ) {
      return sp(ZZ) || fZ.includes(";") && function(ZZ) {
        return ZZ.split(";").some((ZZ => sp(ZZ.split("=", 1)[0])))
      }(fZ) ? dG : YG.test(fZ) ? QZ ? Cp(fZ, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : dG : fZ
    }

    function yp(ZZ, fZ) {
      const QZ = new URLSearchParams;
      let aZ = !1,
        sZ = !1;
      for (const [GZ, pZ] of new URLSearchParams(ZZ)) {
        const ZZ = Kp(GZ),
          yZ = Kp(pZ);
        aZ || (aZ = ZZ !== GZ || yZ !== pZ);
        const rZ = pp(ZZ, yZ, fZ);
        aZ || (aZ = rZ !== yZ), sZ = sp(ZZ) || rZ !== yZ, QZ.append(ZZ, rZ)
      }
      return {
        changed: aZ,
        lastFieldSensitive: sZ,
        serialized: QZ.toString()
      }
    }

    function rp(ZZ, fZ) {
      if (!ZZ.includes("=")) return {
        value: Np(ZZ, fZ),
        lastFieldSensitive: !1
      };
      const QZ = yp(ZZ, fZ);
      return {
        value: QZ.changed ? QZ.serialized : ZZ,
        lastFieldSensitive: QZ.lastFieldSensitive
      }
    }

    function Np(ZZ, fZ) {
      return fZ ? Cp(ZZ, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : YG.test(ZZ) ? dG : ZZ
    }

    function gp(ZZ, fZ, QZ) {
      return "#" === ZZ ? !fZ.fragment && (fZ.fragment = !0) : "?" === ZZ && (fZ.fragment ? "=" !== QZ && !fZ.fragmentQuery && (fZ.fragmentQuery = !0) : !fZ.query && (fZ.query = !0))
    }

    function Ip(ZZ, fZ) {
      var QZ;
      if (ZZ.length > 8192 && FG.test(ZZ)) return dG;
      const {
        address: aZ,
        suffix: sZ
      } = fZ.stripPunctuation ? function(ZZ) {
        let fZ = ZZ.length;
        for (; fZ > 0 && ".,;:!?)]}'".includes(ZZ[fZ - 1]);) fZ--;
        return {
          address: ZZ.slice(0, fZ),
          suffix: ZZ.slice(fZ)
        }
      }(ZZ) : {
        address: ZZ,
        suffix: ""
      };
      let GZ;
      try {
        GZ = new URL(aZ)
      } catch (ZZ) {
        return dG + sZ
      }
      const pZ = GZ.search.slice(1),
        yZ = "" !== GZ.hash,
        rZ = function(ZZ) {
          const fZ = ZZ.slice(1),
            QZ = fZ.indexOf("?");
          return 0 > QZ ? {
            head: fZ,
            tail: null
          } : {
            head: fZ.slice(0, QZ),
            tail: fZ.slice(QZ + 1)
          }
        }(GZ.hash);
      if (Gp(pZ) || Gp(rZ.head) || Gp(null !== (QZ = rZ.tail) && void 0 !== QZ ? QZ : "")) return dG + sZ;
      let NZ = !1;
      (GZ.username || GZ.password) && (GZ.username = dG, GZ.password = "", NZ = !0);
      const gZ = yp(pZ, fZ.allowNestedUrls);
      gZ.changed && (GZ.search = gZ.serialized, NZ = !0);
      const IZ = rp(rZ.head, fZ.allowNestedUrls),
        CZ = null === rZ.tail ? null : (KZ = rZ.tail, IZ.lastFieldSensitive ? {
          value: "" === KZ ? "" : dG,
          lastFieldSensitive: !0
        } : rp(KZ, fZ.allowNestedUrls));
      var KZ;
      const vZ = null === CZ ? IZ.value : `${IZ.value}?${CZ.value}`;
      vZ !== GZ.hash.slice(1) && (GZ.hash = vZ, NZ = !0);
      const uZ = yZ ? null != CZ ? CZ : IZ : gZ;
      return (NZ ? Kp(GZ.toString()) : aZ) + (uZ.lastFieldSensitive ? "" : sZ)
    }

    function Cp(ZZ, fZ) {
      return ZZ.replace(VG, (QZ => function(ZZ, fZ) {
        const QZ = function(ZZ) {
          if (!ZZ.includes("://")) return [];
          const fZ = [...ZZ.matchAll(TG)].map((ZZ => ZZ.index)),
            QZ = [],
            aZ = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let sZ = 0,
            GZ = !1,
            pZ = "";
          for (let yZ = 0; ZZ.length > yZ && fZ.length > sZ; yZ++) {
            fZ[sZ] === yZ && (yZ > 0 && "=" !== pZ && QZ.push(yZ), sZ++);
            const rZ = ZZ[yZ];
            gp(rZ, aZ, pZ) ? (pZ = rZ, GZ = !0) : GZ && "=&".includes(rZ) && (pZ = rZ)
          }
          return QZ
        }(ZZ);
        if (0 === QZ.length) return Ip(ZZ, fZ);
        let aZ = "",
          sZ = 0;
        for (const GZ of QZ) aZ += Ip(ZZ.slice(sZ, GZ), ns(ns({}, fZ), {}, {
          stripPunctuation: !1
        })), sZ = GZ;
        return aZ + Ip(ZZ.slice(sZ), fZ)
      }(QZ, ns(ns({}, fZ), {}, {
        stripPunctuation: fZ.stripPunctuation && QZ.length !== ZZ.length
      }))))
    }

    function Kp(ZZ) {
      return ZZ.replace(UG, dG)
    }

    function vp(ZZ) {
      let fZ = 0,
        QZ = !1;
      for (let aZ = ZZ.length - 1; aZ >= 0; aZ--) {
        let sZ = ZZ.charCodeAt(aZ) - 48;
        if (0 > sZ || sZ > 9) return !1;
        QZ && (sZ *= 2, sZ > 9 && (sZ -= 9)), fZ += sZ, QZ = !QZ
      }
      return fZ % 10 == 0
    }

    function qp(ZZ) {
      const fZ = [];
      for (let GZ = fp.exec(ZZ); null !== GZ; GZ = fp.exec(ZZ)) fZ.push({
        digits: GZ[0],
        start: GZ.index,
        end: GZ.index + GZ[0].length
      });
      let QZ = "",
        aZ = 0,
        sZ = 0;
      for (; fZ.length > sZ;) {
        let GZ = "",
          pZ = -1;
        for (let ZZ = sZ; fZ.length > ZZ && (GZ += fZ[ZZ].digits, 19 >= GZ.length); ZZ++) GZ.length >= 13 && vp(GZ) && (pZ = ZZ);
        0 > pZ ? sZ++ : (QZ += ZZ.slice(aZ, fZ[sZ].start) + dG, aZ = fZ[pZ].end, sZ = pZ + 1)
      }
      return QZ + ZZ.slice(aZ)
    }
    const zp = {}.propertyIsEnumerable;

    function hp(ZZ, fZ) {
      try {
        return Jp(ZZ, fZ, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ZZ) {
        return []
      }
    }

    function op(ZZ, fZ, QZ, aZ) {
      if (0 >= QZ.remainingNodes) return {
        stringValue: as
      };
      if (QZ.remainingNodes--, EQ(ZZ)) return {
        boolValue: ZZ
      };
      if ("bigint" == typeof ZZ) return function(ZZ, fZ) {
        const QZ = ZZ.toString(),
          aZ = BigInt("9223372036854775808");
        return ZZ >= aZ || -aZ > ZZ ? (null == fZ || fZ.debug(`Attribute ${QZ} is outside the int64 range; encoding it as a string`), {
          stringValue: QZ
        }) : {
          intValue: QZ
        }
      }(ZZ, fZ);
      if ("number" == typeof ZZ) {
        if (!Number.isFinite(ZZ)) return {
          stringValue: String(ZZ)
        };
        if (Number.isInteger(ZZ)) {
          if (Number.isSafeInteger(ZZ)) return {
            intValue: String(ZZ)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(ZZ)
          };
          const QZ = BigInt(ZZ).toString();
          return ZZ >= 0x8000000000000000 || -0x8000000000000000 > ZZ ? (null == fZ || fZ.debug(`Attribute ${QZ} is outside the int64 range; encoding it as a string`), {
            stringValue: QZ
          }) : {
            intValue: QZ
          }
        }
        return {
          doubleValue: ZZ
        }
      }
      if ("string" == typeof ZZ) return {
        stringValue: Gs(ZZ)
      };
      if ("function" == typeof ZZ) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ZZ) return {
        stringValue: String(ZZ)
      };
      if ("object" == typeof ZZ && null !== ZZ) {
        if (QZ.ancestors.has(ZZ)) return {
          stringValue: "[Circular]"
        };
        if (aZ >= 20) return {
          stringValue: as
        };
        if (ZZ instanceof Date) {
          const fZ = ZZ.getTime(),
            QZ = Number.isFinite(fZ) ? ZZ.toISOString() : String(ZZ);
          return {
            stringValue: "string" == typeof QZ ? Gs(QZ) : String(QZ)
          }
        }
        QZ.ancestors.add(ZZ);
        try {
          try {
            const sZ = ZZ.toJSON;
            if ("function" == typeof sZ) return op(sZ.call(ZZ), fZ, QZ, aZ + 1)
          } catch (ZZ) {}
          return JQ(ZZ) ? {
            arrayValue: {
              values: np(ZZ, fZ, QZ, aZ + 1)
            }
          } : {
            kvlistValue: {
              values: Jp(ZZ, fZ, QZ, aZ + 1)
            }
          }
        } finally {
          QZ.ancestors.delete(ZZ)
        }
      }
      return {
        stringValue: Gs(String(ZZ))
      }
    }

    function np(ZZ, fZ, QZ, aZ) {
      const sZ = [],
        GZ = Math.min(ZZ.length, 1e3);
      let pZ = 0;
      for (; GZ > pZ && QZ.remainingNodes > 0; pZ++) try {
        const GZ = pZ in ZZ ? ZZ[pZ] : void 0;
        if (MQ(GZ)) continue;
        sZ.push(op(GZ, fZ, QZ, aZ))
      } catch (ZZ) {
        sZ.push({
          stringValue: ss
        })
      }
      return ZZ.length > pZ && sZ.push({
        stringValue: as
      }), sZ
    }

    function Jp(ZZ, fZ, QZ, aZ) {
      const sZ = [];
      for (const GZ in ZZ)
        if (zp.call(ZZ, GZ)) {
          if (!GZ) {
            null == fZ || fZ.debug("Dropping an attribute with an empty key");
            continue
          }
          if (sZ.length >= 1e3 || 0 >= QZ.remainingNodes) {
            null == fZ || fZ.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const pZ = ZZ[GZ];
            if (eQ(pZ) || WQ(pZ)) continue;
            sZ.push({
              key: Gs(GZ),
              value: op(pZ, fZ, QZ, aZ)
            })
          } catch (ZZ) {
            sZ.push({
              key: Gs(GZ),
              value: {
                stringValue: ss
              }
            })
          }
        } return sZ
    }

    function cp(ZZ, fZ, QZ) {
      return ns(ns(ns(ns({}, ps({}, ZZ.resourceAttributes)), {}, {
        "service.name": ZZ.serviceName || "unknown_service"
      }, ZZ.environment && {
        "deployment.environment": ZZ.environment
      }), ZZ.serviceVersion && {
        "service.version": ZZ.serviceVersion
      }), {}, {
        "telemetry.sdk.name": fZ,
        "telemetry.sdk.version": QZ
      })
    }
    const bp = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Ap(ZZ, fZ) {
      const QZ = ps({}, ZZ),
        aZ = {};
      for (const sZ of bp)({}).hasOwnProperty.call(QZ, sZ) && (aZ[sZ] = QZ[sZ], delete QZ[sZ]);
      return [...hp(QZ, fZ), ...hp(aZ, fZ)]
    }
    const Wp = {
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
      Sp = {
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
      Lp = Sp.info;

    function ep(ZZ) {
      try {
        return Gs(String(ZZ))
      } catch (ZZ) {
        return ss
      }
    }

    function Mp(ZZ, fZ, QZ, aZ) {
      const sZ = ZZ.level || "info",
        {
          text: GZ,
          number: pZ
        } = Sp[sZ] || Lp,
        yZ = function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ZZ) + "000000"
        }(XQ(aZ) ? aZ : void 0),
        rZ = {};
      fZ.distinctId && (rZ.posthogDistinctId = fZ.distinctId), fZ.sessionId && (rZ.sessionId = fZ.sessionId), fZ.windowId && (rZ["window.id"] = fZ.windowId), MQ(fZ.sessionStartTimestamp) || (rZ.sessionStartTimestamp = String(fZ.sessionStartTimestamp)), MQ(fZ.lastActivityTimestamp) || (rZ.lastActivityTimestamp = String(fZ.lastActivityTimestamp)), fZ.currentUrl && (rZ["url.full"] = fZ.currentUrl), fZ.screenName && (rZ["screen.name"] = fZ.screenName), fZ.appState && (rZ["app.state"] = fZ.appState), fZ.activeFeatureFlags && fZ.activeFeatureFlags.length > 0 && (rZ.feature_flags = fZ.activeFeatureFlags);
      const NZ = ns({}, rZ),
        gZ = ZZ.attributes;
      if (gZ) {
        let ZZ = [];
        try {
          ZZ = Object.keys(gZ)
        } catch (fZ) {
          ZZ = []
        }
        for (const QZ of ZZ) {
          let ZZ;
          try {
            ZZ = gZ[QZ]
          } catch (fZ) {
            ZZ = ss
          }
          Object.defineProperty(NZ, QZ, {
            value: ZZ,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const IZ = {
        timeUnixNano: yZ,
        observedTimeUnixNano: yZ,
        severityNumber: pZ,
        severityText: GZ,
        body: {
          stringValue: ep(ZZ.body)
        },
        attributes: hp(NZ, QZ)
      };
      return ZZ.trace_id && (IZ.traceId = ZZ.trace_id), ZZ.span_id && (IZ.spanId = ZZ.span_id), WQ(ZZ.trace_flags) || (IZ.flags = ZZ.trace_flags), IZ
    }

    function Xp(ZZ, fZ, QZ) {
      return cp(ZZ, fZ, QZ)
    }

    function dp(ZZ, fZ, QZ, aZ) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Ap(fZ)
          },
          scopeLogs: [{
            scope: {
              name: QZ,
              version: aZ
            },
            logRecords: ZZ
          }]
        }]
      }
    }
    var Ep = class {
      constructor(ZZ) {
        this._onFire = ZZ, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ZZ) {
        this.clear(), this._firesAt = Date.now() + ZZ, this._timer = vs((() => {
          this._timer = void 0, this._onFire()
        }), ZZ)
      }
      armNoEarlierThan(ZZ) {
        this._timer && Date.now() + ZZ <= this._firesAt || this.arm(ZZ)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function tp() {
      return .75 + .5 * Math.random()
    }

    function ip(ZZ, fZ, QZ, aZ) {
      const sZ = Math.min(Math.max(0, fZ - 1), 6),
        GZ = ZZ * Math.pow(2, sZ);
      return Math.round((void 0 === aZ ? GZ : Math.min(GZ, Math.max(aZ, ZZ))) * QZ)
    }
    var Hp = class {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          pZ = arguments.length > 6 ? arguments[6] : void 0;
        var yZ;
        this._instance = ZZ, this._config = fZ, this._logger = QZ, this._getContext = aZ, this._onReady = sZ, this._waitForStoragePersist = GZ, this._scopeName = pZ, this._flushTimer = new Ep((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new rs, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = fZ.maxBufferSize, this._maxQueueSize = Math.max(null !== (yZ = fZ.maxQueueSize) && void 0 !== yZ ? yZ : fZ.maxBufferSize, fZ.maxBufferSize), this._flushIntervalMs = fZ.flushIntervalMs, this._maxBatchRecordsPerPost = fZ.maxBatchRecordsPerPost, this._rateCapWindowMs = fZ.rateCapWindowMs, this._maxLogsPerInterval = fZ.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(gQ.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ZZ, fZ) {
        var QZ;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ZZ ? void 0 : ZZ.body)) return;
        const aZ = this._runBeforeSend(ZZ);
        if (null === aZ) return;
        if (!aZ.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const sZ = {
          record: Mp(aZ, null !== (QZ = null == fZ ? void 0 : fZ.context) && void 0 !== QZ ? QZ : this._getContext(), this._logger, null == fZ ? void 0 : fZ.occurredAtMs)
        };
        this._onReady((() => this._enqueue(sZ)))
      }
      _runBeforeSend(ZZ) {
        const fZ = this._config.beforeSend;
        if (!fZ) return ZZ;
        const QZ = JQ(fZ) ? fZ : [fZ];
        let aZ = ZZ;
        for (const sZ of QZ) try {
          const ZZ = sZ(aZ);
          if (!ZZ) return this._logger.info("Log was rejected in beforeSend function"), null;
          aZ = ZZ
        } catch (ZZ) {
          return this._logger.error("Error in beforeSend function for log:", ZZ), null
        }
        return aZ
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ZZ = Date.now(),
          fZ = ZZ - this._intervalWindowStart;
        return this._rateCapWindowMs > fZ && fZ >= 0 || (this._intervalWindowStart = ZZ, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ZZ = this;
        return TQ((function*() {
          if (!ZZ._instance.isDisabled) return ZZ._flushPromise || (ZZ._flushPromise = ZZ._flushInner().finally((() => {
            ZZ._flushPromise = null
          }))), ZZ._flushPromise
        }))()
      }
      _flushInner() {
        var ZZ = this;
        return TQ((function*() {
          var fZ;
          ZZ._flushTimer.clear();
          let QZ = null !== (fZ = ZZ._instance.getPersistedProperty(gQ.LogsQueue)) && void 0 !== fZ ? fZ : [];
          if (0 === QZ.length) return;
          const aZ = QZ.length;
          let sZ = 0;
          for (; QZ.length > 0 && aZ > sZ;) {
            var GZ, pZ;
            const fZ = ZZ._queueGeneration;
            ZZ._evictedSinceAdvance = 0;
            const aZ = Math.min(QZ.length, ZZ._maxBatchRecordsPerPost),
              yZ = QZ.slice(0, aZ),
              rZ = dp(yZ.map((ZZ => ZZ.record)), ZZ._buildResourceAttributes(), null !== (GZ = ZZ._scopeName) && void 0 !== GZ ? GZ : ZZ._instance.getLibraryId(), ZZ._instance.getLibraryVersion()),
              NZ = yield ZZ._instance._sendLogsBatch(rZ);
            if (ZZ._queueGeneration !== fZ) return;
            if ("too-large" === NZ.kind && yZ.length > 1) ZZ._maxBatchRecordsPerPost = Math.max(1, Math.floor(yZ.length / 2)), ZZ._logger.warn(`Logs batch of size ${yZ.length} was too large for the ingestion endpoint, reducing batch size to ${ZZ._maxBatchRecordsPerPost}`);
            else {
              if (ZZ._retryAfter.record(NZ), ZZ._flushTimer.pending && ZZ._flushTimer.arm(Math.max(ZZ._flushIntervalMs, ZZ._retryAfter.remainingMs())), "retry-later" === NZ.kind) throw NZ.error;
              if ("too-large" === NZ.kind ? ZZ._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === NZ.kind && ZZ._config.maxBatchRecordsPerPost > ZZ._maxBatchRecordsPerPost && (ZZ._maxBatchRecordsPerPost = Math.min(ZZ._config.maxBatchRecordsPerPost, ZZ._maxBatchRecordsPerPost + 1)), yield ZZ._persistQueueAdvance(yZ.length), QZ = null !== (pZ = ZZ._instance.getPersistedProperty(gQ.LogsQueue)) && void 0 !== pZ ? pZ : [], sZ += yZ.length, "fatal" === NZ.kind) throw NZ.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ZZ) {
        var fZ = this;
        return TQ((function*() {
          var QZ;
          const aZ = Math.max(0, ZZ - fZ._evictedSinceAdvance),
            sZ = null !== (QZ = fZ._instance.getPersistedProperty(gQ.LogsQueue)) && void 0 !== QZ ? QZ : [];
          fZ._instance.setPersistedProperty(gQ.LogsQueue, sZ.slice(aZ)), yield fZ._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Xp(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ZZ) {
        var fZ;
        if (this._instance.optedOut) return;
        const QZ = null !== (fZ = this._instance.getPersistedProperty(gQ.LogsQueue)) && void 0 !== fZ ? fZ : [];
        this._maxQueueSize > QZ.length || (QZ.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), QZ.push(ZZ), this._instance.setPersistedProperty(gQ.LogsQueue, QZ), this._maxBufferSize > QZ.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(ip(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ZZ = this._instance.getPersistedProperty(gQ.LogsQueue);
        return !!ZZ && ZZ.length > 0
      }
      shutdown(ZZ) {
        var fZ = this;
        return TQ((function*() {
          fZ._flushTimer.clear();
          const QZ = fZ.flush().catch((() => {}));
          void 0 !== ZZ ? yield us(QZ, ZZ): yield QZ
        }))()
      }
      flushWithTimeout(ZZ) {
        var fZ = this;
        return TQ((function*() {
          const QZ = fZ.flush();
          yield us(QZ, ZZ, (() => {
            QZ.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ZZ => {
          this._consecutiveFlushFailures++, this._flushJitter = tp(), this._logger.error("PostHog logs flush failed:", ZZ)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Pp = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Up(ZZ) {
      return String(ZZ) + "000000"
    }

    function kp(ZZ, fZ, QZ, aZ) {
      let sZ = "";
      return aZ && (sZ = Object.keys(aZ).sort().map((ZZ => `${JSON.stringify(ZZ)}:${JSON.stringify(aZ[ZZ])}`)).join(",")), `${ZZ}\0${fZ}\0${null!=QZ?QZ:""}\0${sZ}`
    }
    var Vp = class {
      constructor(ZZ, fZ, QZ) {
        this._instance = ZZ, this._config = fZ, this._logger = QZ, this._series = new Map, this._flushTimer = new Ep((() => this.flush().catch((ZZ => {
          this._logger.error("Metrics flush failed:", ZZ)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new rs, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          QZ = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ZZ,
          type: "count",
          value: fZ,
          unit: null == QZ ? void 0 : QZ.unit,
          attributes: null == QZ ? void 0 : QZ.attributes
        })
      }
      gauge(ZZ, fZ, QZ) {
        this._capture({
          name: ZZ,
          type: "gauge",
          value: fZ,
          unit: null == QZ ? void 0 : QZ.unit,
          attributes: null == QZ ? void 0 : QZ.attributes
        })
      }
      histogram(ZZ, fZ, QZ) {
        this._capture({
          name: ZZ,
          type: "histogram",
          value: fZ,
          unit: null == QZ ? void 0 : QZ.unit,
          attributes: null == QZ ? void 0 : QZ.attributes
        })
      }
      flush() {
        var ZZ = this;
        const fZ = this._flushPromise,
          QZ = function() {
            var QZ = TQ((function*() {
              fZ && (yield fZ.catch((() => {}))), yield ZZ._doFlush()
            }));
            return function() {
              return QZ.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === QZ && (this._flushPromise = null)
          }));
        return this._flushPromise = QZ, QZ
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const ZZ = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(ZZ)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(ZZ) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const fZ = this._runBeforeSend(ZZ);
        if (null === fZ) return;
        if (!fZ.name || "string" != typeof fZ.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof fZ.value || !Number.isFinite(fZ.value)) return void this._logger.warn(`Dropping metric '${fZ.name}': value must be a finite number`);
        if ("count" === fZ.type && 0 > fZ.value) return void this._logger.warn(`Dropping count '${fZ.name}': counters are monotonic, value must be >= 0`);
        let QZ, aZ;
        try {
          QZ = fZ.attributes ? ns({}, fZ.attributes) : void 0, aZ = kp(fZ.type, fZ.name, fZ.unit, QZ)
        } catch (ZZ) {
          return void this._logger.warn(`Dropping metric '${fZ.name}': attributes could not be serialized`, ZZ)
        }
        let sZ = this._series.get(aZ);
        if (!sZ) {
          if (!this._admitNewSeries()) return;
          sZ = {
            name: fZ.name,
            type: fZ.type,
            unit: fZ.unit,
            attributes: QZ,
            windowStartMs: Date.now()
          }, this._series.set(aZ, sZ)
        }
        const GZ = this._typeByName.get(fZ.name);
        void 0 === GZ ? this._typeByName.set(fZ.name, fZ.type) : GZ === fZ.type || this._typeCollisionWarned.has(fZ.name) || (this._typeCollisionWarned.add(fZ.name), this._logger.warn(`Metric name '${fZ.name}' is already used as a ${GZ}; recording it as a ${fZ.type} too will blend both series in charts. Use a distinct name.`)), this._fold(sZ, fZ.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ZZ, fZ) {
        switch (ZZ.type) {
          case "count":
            var QZ;
            ZZ.total = (null !== (QZ = ZZ.total) && void 0 !== QZ ? QZ : 0) + fZ;
            break;
          case "gauge":
            ZZ.last = fZ;
            break;
          case "histogram": {
            ZZ.hist || (ZZ.hist = {
              count: 0,
              sum: 0,
              min: fZ,
              max: fZ,
              bucketCounts: new Array(Pp.length + 1).fill(0)
            });
            const QZ = ZZ.hist;
            QZ.count += 1, QZ.sum += fZ, QZ.min = Math.min(QZ.min, fZ), QZ.max = Math.max(QZ.max, fZ), QZ.bucketCounts[function(ZZ, fZ) {
              for (let QZ = 0; fZ.length > QZ; QZ++)
                if (fZ[QZ] >= ZZ) return QZ;
              return fZ.length
            }(fZ, Pp)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ZZ) {
        const fZ = this._config.beforeSend;
        if (!fZ) return ZZ;
        const QZ = JQ(fZ) ? fZ : [fZ];
        let aZ = ZZ;
        for (const sZ of QZ) try {
          const ZZ = sZ(aZ);
          if (!ZZ) return this._logger.info("Metric was rejected in beforeSend function"), null;
          aZ = ZZ
        } catch (ZZ) {
          return this._logger.error("Error in beforeSend function for metric:", ZZ), null
        }
        return aZ
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(ip(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ZZ = this;
        return TQ((function*() {
          if (ZZ._flushTimer.clear(), 0 === ZZ._series.size) return;
          const fZ = ZZ._series;
          ZZ._series = new Map, ZZ._seriesCapWarned = !1, ZZ._typeByName = new Map, ZZ._typeCollisionWarned = new Set;
          const QZ = ZZ._generation,
            aZ = yield ZZ._instance._sendMetricsBatch(ZZ._buildPayload(fZ));
          if (QZ === ZZ._generation) switch (ZZ._retryAfter.record(aZ), "retry-later" === aZ.kind ? (ZZ._consecutiveFlushFailures++, ZZ._flushJitter = tp()) : (ZZ._consecutiveFlushFailures = 0, ZZ._flushJitter = 1), ZZ._flushTimer.pending && ZZ._flushTimer.arm(ZZ._nextFlushDelay()), aZ.kind) {
            case "ok":
              return;
            case "retry-later":
              return ZZ._mergeWindowBack(fZ), void ZZ._flushTimer.armNoEarlierThan(ZZ._nextFlushDelay());
            case "too-large":
              return void ZZ._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ZZ._logger.error("Failed to send metrics batch:", aZ.error)
          }
        }))()
      }
      _buildPayload(ZZ) {
        return fZ = this._buildMetrics(ZZ), QZ = function(ZZ, fZ, QZ) {
          return cp(ZZ, fZ, QZ)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), aZ = this._instance.getLibraryId(), sZ = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Ap(QZ)
            },
            scopeMetrics: [{
              scope: {
                name: aZ,
                version: sZ
              },
              metrics: fZ
            }]
          }]
        };
        var fZ, QZ, aZ, sZ
      }
      _buildMetrics(ZZ) {
        const fZ = Up(Date.now()),
          QZ = new Map;
        for (const pZ of ZZ.values()) {
          var aZ;
          const ZZ = kp(pZ.type, pZ.name, pZ.unit, void 0);
          let yZ = QZ.get(ZZ);
          yZ || (yZ = ns({
            name: pZ.name
          }, pZ.unit && {
            unit: pZ.unit
          }), "count" === pZ.type ? yZ.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === pZ.type ? yZ.gauge = {
            dataPoints: []
          } : yZ.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, QZ.set(ZZ, yZ));
          const rZ = hp(null !== (aZ = pZ.attributes) && void 0 !== aZ ? aZ : {}, this._logger),
            NZ = Up(pZ.windowStartMs);
          if ("count" === pZ.type) {
            var sZ;
            const ZZ = {
              attributes: rZ,
              startTimeUnixNano: NZ,
              timeUnixNano: fZ,
              asDouble: null !== (sZ = pZ.total) && void 0 !== sZ ? sZ : 0
            };
            yZ.sum.dataPoints.push(ZZ)
          } else if ("gauge" === pZ.type) {
            var GZ;
            const ZZ = {
              attributes: rZ,
              timeUnixNano: fZ,
              asDouble: null !== (GZ = pZ.last) && void 0 !== GZ ? GZ : 0
            };
            yZ.gauge.dataPoints.push(ZZ)
          } else pZ.hist && yZ.histogram.dataPoints.push({
            attributes: rZ,
            startTimeUnixNano: NZ,
            timeUnixNano: fZ,
            count: pZ.hist.count,
            sum: pZ.hist.sum,
            min: pZ.hist.min,
            max: pZ.hist.max,
            bucketCounts: pZ.hist.bucketCounts,
            explicitBounds: Pp
          })
        }
        return Array.from(QZ.values())
      }
      _mergeWindowBack(ZZ) {
        for (const [aZ, sZ] of ZZ) {
          const ZZ = this._series.get(aZ);
          if (ZZ) switch (ZZ.windowStartMs = Math.min(ZZ.windowStartMs, sZ.windowStartMs), ZZ.type) {
            case "count":
              var fZ, QZ;
              ZZ.total = (null !== (fZ = ZZ.total) && void 0 !== fZ ? fZ : 0) + (null !== (QZ = sZ.total) && void 0 !== QZ ? QZ : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (sZ.hist)
                if (ZZ.hist) {
                  ZZ.hist.count += sZ.hist.count, ZZ.hist.sum += sZ.hist.sum, ZZ.hist.min = Math.min(ZZ.hist.min, sZ.hist.min), ZZ.hist.max = Math.max(ZZ.hist.max, sZ.hist.max);
                  for (let fZ = 0; ZZ.hist.bucketCounts.length > fZ; fZ++) ZZ.hist.bucketCounts[fZ] += sZ.hist.bucketCounts[fZ]
                } else ZZ.hist = sZ.hist
          } else this._admitNewSeries() && this._series.set(aZ, sZ)
        }
      }
    };
    const Dp = function(ZZ) {
        let {
          debugEnabled: fZ
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = {
          _log(QZ) {
            let aZ;
            try {
              aZ = typeof window > "u" ? void 0 : window
            } catch (ZZ) {
              return
            }
            for (var GZ = arguments.length, pZ = new Array(GZ > 1 ? GZ - 1 : 0), yZ = 1; yZ < GZ; yZ++) pZ[yZ - 1] = arguments[yZ];
            aZ && (sZ.DEBUG || aZ.POSTHOG_DEBUG || fZ) && !WQ(aZ.console) && aZ.console && ("__rrweb_original__" in aZ.console[QZ] ? aZ.console[QZ].__rrweb_original__ : aZ.console[QZ])(ZZ, ...pZ)
          },
          debug() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
            QZ._log("debug", ...fZ)
          },
          info() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
            QZ._log("log", ...fZ)
          },
          warn() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
            QZ._log("warn", ...fZ)
          },
          error() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
            QZ._log("error", ...fZ)
          },
          critical() {
            for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
            console.error(ZZ, ...QZ)
          },
          uninitializedWarning(ZZ) {
            QZ.error(`You must initialize PostHog before calling ${ZZ}`)
          },
          createLogger: (fZ, QZ) => Dp(`${ZZ} ${fZ}`, QZ)
        };
        return QZ
      },
      Yp = Dp("[PostHog.js]"),
      Op = Yp.createLogger;

    function Fp(ZZ, fZ) {
      JQ(ZZ) && ZZ.forEach(fZ)
    }

    function Tp(ZZ, fZ) {
      if (!MQ(ZZ))
        if (JQ(ZZ)) ZZ.forEach(fZ);
        else if ((ZZ => ZZ instanceof FormData)(ZZ)) ZZ.forEach(((ZZ, QZ) => fZ(ZZ, QZ)));
      else
        for (const QZ in ZZ) oQ.call(ZZ, QZ) && fZ(ZZ[QZ], QZ)
    }
    const Rp = function(ZZ) {
      for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
      for (const sZ of QZ)
        for (const fZ in sZ) void 0 !== sZ[fZ] && (ZZ[fZ] = sZ[fZ]);
      return ZZ
    };

    function mp(ZZ) {
      const fZ = Object.keys(ZZ);
      let QZ = fZ.length;
      const aZ = new Array(QZ);
      for (; QZ--;) aZ[QZ] = [fZ[QZ], ZZ[fZ[QZ]]];
      return aZ
    }
    const lp = function(ZZ) {
        return function() {
          try {
            for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
            return ZZ.apply(this, QZ)
          } catch (ZZ) {
            Yp.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Yp.critical(ZZ)
          }
        }
      },
      xp = function(ZZ) {
        const fZ = {};
        return Tp(ZZ, (function(ZZ, QZ) {
          (SQ(ZZ) && ZZ.length > 0 || XQ(ZZ)) && (fZ[QZ] = ZZ)
        })), fZ
      };

    function wp(ZZ) {
      const fZ = ns({}, ZZ);
      for (const QZ of ["name", "message", "stack", "cause", "errors"]) try {
        QZ in ZZ && (fZ[QZ] = ZZ[QZ])
      } catch (ZZ) {}
      return fZ
    }
    const jp = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Bp(ZZ) {
      const fZ = null == ZZ ? void 0 : ZZ.hostname;
      if (!SQ(fZ)) return !1;
      const QZ = fZ.split(".").slice(-2).join(".");
      for (const aZ of jp)
        if (QZ === aZ) return !1;
      return !0
    }

    function Zy(ZZ, fZ, QZ, aZ) {
      const {
        capture: sZ = !1,
        passive: GZ = !0
      } = null != aZ ? aZ : {};
      null == ZZ || ZZ.addEventListener(fZ, QZ, {
        capture: sZ,
        passive: GZ
      })
    }

    function fy(ZZ) {
      return "ph_toolbar_internal" === ZZ.name
    }
    const Qy = ZZ => {
      if (fQ) {
        try {
          const fZ = ZZ + "=",
            QZ = fQ.cookie.split(";").filter((ZZ => ZZ.length));
          for (let ZZ = 0; QZ.length > ZZ; ZZ++) {
            let aZ = QZ[ZZ];
            for (;
              " " == aZ.charAt(0);) aZ = aZ.substring(1, aZ.length);
            if (0 === aZ.indexOf(fZ)) return decodeURIComponent(aZ.substring(fZ.length, aZ.length))
          }
        } catch (ZZ) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ZZ) {
      return 0 > ZZ ? Math.ceil(ZZ) : Math.floor(ZZ)
    }), Number.isInteger || (Number.isInteger = function(ZZ) {
      return XQ(ZZ) && isFinite(ZZ) && Math.floor(ZZ) === ZZ
    });
    var ay = class ZZ {
        constructor(ZZ) {
          if (this.bytes = ZZ, 16 !== ZZ.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(fZ, QZ, aZ, sZ) {
          if (!Number.isInteger(fZ) || !Number.isInteger(QZ) || !Number.isInteger(aZ) || !Number.isInteger(sZ) || 0 > fZ || 0 > QZ || 0 > aZ || 0 > sZ || fZ > 0xffffffffffff || QZ > 4095 || aZ > 1073741823 || sZ > 4294967295) throw new RangeError("invalid field value");
          const GZ = new Uint8Array(16);
          return GZ[0] = fZ / Math.pow(2, 40), GZ[1] = fZ / Math.pow(2, 32), GZ[2] = fZ / Math.pow(2, 24), GZ[3] = fZ / Math.pow(2, 16), GZ[4] = fZ / 256, GZ[5] = fZ, GZ[6] = 112 | QZ >>> 8, GZ[7] = QZ, GZ[8] = 128 | aZ >>> 24, GZ[9] = aZ >>> 16, GZ[10] = aZ >>> 8, GZ[11] = aZ, GZ[12] = sZ >>> 24, GZ[13] = sZ >>> 16, GZ[14] = sZ >>> 8, GZ[15] = sZ, new ZZ(GZ)
        }
        toString() {
          let ZZ = "";
          for (let fZ = 0; this.bytes.length > fZ; fZ++) ZZ = ZZ + (this.bytes[fZ] >>> 4).toString(16) + (15 & this.bytes[fZ]).toString(16), 3 !== fZ && 5 !== fZ && 7 !== fZ && 9 !== fZ || (ZZ += "-");
          if (36 !== ZZ.length) throw new Error("Invalid UUIDv7 was generated");
          return ZZ
        }
        clone() {
          return new ZZ(this.bytes.slice(0))
        }
        equals(ZZ) {
          return 0 === this.compareTo(ZZ)
        }
        compareTo(ZZ) {
          for (let fZ = 0; 16 > fZ; fZ++) {
            const QZ = this.bytes[fZ] - ZZ.bytes[fZ];
            if (0 !== QZ) return Math.sign(QZ)
          }
          return 0
        }
      },
      sy = class {
        generate() {
          const ZZ = this.generateOrAbort();
          if (!WQ(ZZ)) return ZZ;
          {
            this._timestamp = 0;
            const ZZ = this.generateOrAbort();
            if (WQ(ZZ)) throw new Error("Could not generate UUID after timestamp reset");
            return ZZ
          }
        }
        generateOrAbort() {
          const ZZ = (() => {
            const ZZ = Date.now();
            return XQ(ZZ) && isFinite(ZZ) ? Math.min(Math.max(Math.floor(ZZ), 0), 0xffffffffffff) : 0
          })();
          if (ZZ > this._timestamp) this._timestamp = ZZ, this._resetCounter();
          else {
            if (this._timestamp >= ZZ + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return ay.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new py
        }
      };
    let Gy = ZZ => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let fZ = 0; ZZ.length > fZ; fZ++) ZZ[fZ] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ZZ
    };
    jf && !WQ(jf.crypto) && crypto.getRandomValues && (Gy = ZZ => crypto.getRandomValues(ZZ));
    var py = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Gy(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let yy;
    const ry = () => Ny().toString(),
      Ny = () => (yy || (yy = new sy)).generate();
    let gy = "";
    const Iy = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Cy = null;
    const Ky = {
      _is_supported() {
        if (!eQ(Cy)) return Cy;
        if (Cy = !1, fQ) try {
          const ZZ = `__ph_cookie_support_${ry()}`;
          Ky._set(ZZ, "xyz"), Cy = '"xyz"' === Qy(ZZ), Ky._remove(ZZ)
        } catch (aZ) {
          Cy = !1
        }
        return Cy
      },
      _error(ZZ) {
        Yp.error("cookieStore error: " + ZZ)
      },
      _get: Qy,
      _parse(ZZ) {
        let fZ;
        try {
          fZ = JSON.parse(Ky._get(ZZ)) || {}
        } catch (ZZ) {}
        return fZ
      },
      _set(ZZ, fZ, QZ, aZ, sZ) {
        if (!fQ) return !1;
        try {
          let GZ = "",
            pZ = "";
          const yZ = function(ZZ, fZ) {
            if (fZ) {
              let fZ = function(ZZ) {
                let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fQ;
                if (gy) return gy;
                if (!fZ) return "";
                if (["localhost", "127.0.0.1"].includes(ZZ)) return "";
                const QZ = ZZ.split(".");
                let aZ = Math.min(QZ.length, 8);
                const sZ = "dmn_chk_" + ry();
                for (; !gy && aZ--;) {
                  const ZZ = QZ.slice(aZ).join("."),
                    GZ = sZ + "=1;domain=." + ZZ + ";path=/";
                  fZ.cookie = GZ + ";max-age=3", fZ.cookie.includes(sZ) && (fZ.cookie = GZ + ";max-age=0", gy = ZZ)
                }
                return gy
              }(ZZ);
              if (!fZ) {
                const QZ = (ZZ => {
                  const fZ = ZZ.match(Iy);
                  return fZ ? fZ[0] : ""
                })(ZZ);
                QZ !== fZ && Yp.info("Warning: cookie subdomain discovery mismatch", QZ, fZ), fZ = QZ
              }
              return fZ ? "; domain=." + fZ : ""
            }
            return ""
          }(fQ.location.hostname, aZ);
          if (QZ) {
            const ZZ = new Date;
            ZZ.setTime(ZZ.getTime() + 864e5 * QZ), GZ = "; expires=" + ZZ.toUTCString()
          }
          sZ && (pZ = "; secure");
          const rZ = ZZ + "=" + encodeURIComponent(JSON.stringify(fZ)) + GZ + "; SameSite=Lax; path=/" + yZ + pZ;
          return rZ.length > 3686.4 && Yp.warn("cookieStore warning: large cookie, len=" + rZ.length), fQ.cookie = rZ, !0
        } catch (ZZ) {
          return !1
        }
      },
      _remove(ZZ, fZ) {
        if ((null == fQ ? void 0 : fQ.cookie) && (!fZ || !eQ(Qy(ZZ)))) try {
          Ky._set(ZZ, "", -1, fZ)
        } catch (ZZ) {
          return
        }
      }
    };
    let vy = null;
    const uy = {
        _is_supported() {
          if (!eQ(vy)) return vy;
          let ZZ = !0;
          if (WQ(jf)) ZZ = !1;
          else try {
            const fZ = "__mplssupport__";
            uy._set(fZ, "xyz"), '"xyz"' !== uy._get(fZ) && (ZZ = !1), uy._remove(fZ)
          } catch (sZ) {
            ZZ = !1
          }
          return ZZ || Yp.error("localStorage unsupported; falling back to cookie store"), vy = ZZ, ZZ
        },
        _error(ZZ) {
          Yp.error("localStorage error: " + ZZ)
        },
        _get(ZZ) {
          try {
            return null == jf ? void 0 : jf.localStorage.getItem(ZZ)
          } catch (ZZ) {
            uy._error(ZZ)
          }
          return null
        },
        _parse(ZZ) {
          try {
            return JSON.parse(uy._get(ZZ)) || {}
          } catch (ZZ) {}
          return null
        },
        _set(ZZ, fZ) {
          try {
            return null == jf || jf.localStorage.setItem(ZZ, JSON.stringify(fZ)), !0
          } catch (ZZ) {
            uy._error(ZZ)
          }
          return !1
        },
        _remove(ZZ) {
          try {
            null == jf || jf.localStorage.removeItem(ZZ)
          } catch (ZZ) {
            uy._error(ZZ)
          }
        }
      },
      qy = [uZ, yZ, KZ, rZ, hZ, IZ, gZ, NZ, qZ],
      zy = [AZ, bZ, jZ, BZ, Wf, Af, MZ, hf],
      hy = ZZ => ZZ + "_cpm",
      oy = ["__proto__", "constructor", "prototype"],
      ny = ZZ => {
        if (!bQ(ZZ)) return {};
        const fZ = {};
        return Object.keys(ZZ).forEach((QZ => {
          -1 === oy.indexOf(QZ) && (fZ[QZ] = ZZ[QZ])
        })), fZ
      },
      Jy = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const QZ = {};
        return [...zy, ...fZ].forEach((fZ => {
          const aZ = ZZ[fZ];
          WQ(aZ) || eQ(aZ) || "" === aZ || (QZ[fZ] = aZ)
        })), QZ
      },
      cy = ZZ => {
        let fZ = 5381,
          QZ = 2166136261;
        for (let aZ = 0; ZZ.length > aZ; aZ++) {
          const sZ = ZZ.charCodeAt(aZ);
          fZ = 33 * fZ ^ sZ, QZ = Math.imul(QZ ^ sZ, 16777619)
        }
        return ZZ.length.toString(36) + "." + (fZ >>> 0).toString(36) + "." + (QZ >>> 0).toString(36)
      },
      by = (ZZ, fZ) => ({
        p: fZ,
        f: cy(JSON.stringify(ZZ))
      }),
      Ay = (ZZ, fZ) => {
        if (!fZ) return {
          properties: [],
          isValid: !1
        };
        try {
          const QZ = Ky._parse(hy(ZZ)),
            aZ = (null == QZ ? void 0 : QZ.f) === cy(fZ) && JQ(QZ.p);
          return {
            properties: aZ ? QZ.p : [],
            isValid: aZ
          }
        } catch (ZZ) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Wy = (ZZ, fZ) => fZ + "|" + (Ky._get(hy(ZZ)) || ""),
      Sy = {},
      Ly = {
        _is_supported: () => !0,
        _error(ZZ) {
          Yp.error("memoryStorage error: " + ZZ)
        },
        _get: ZZ => ZZ in Sy ? Sy[ZZ] : null,
        _parse: ZZ => ZZ in Sy ? Sy[ZZ] : null,
        _set: (ZZ, fZ) => (Sy[ZZ] = fZ, !0),
        _remove(ZZ) {
          delete Sy[ZZ]
        }
      };
    let ey = null;
    const My = {
      _is_supported() {
        if (!eQ(ey)) return ey;
        if (ey = !0, WQ(jf)) ey = !1;
        else try {
          const ZZ = "__support__";
          My._set(ZZ, "xyz"), '"xyz"' !== My._get(ZZ) && (ey = !1), My._remove(ZZ)
        } catch (aZ) {
          ey = !1
        }
        return ey
      },
      _error(ZZ) {
        Yp.error("sessionStorage error: ", ZZ)
      },
      _get(ZZ) {
        try {
          return null == jf ? void 0 : jf.sessionStorage.getItem(ZZ)
        } catch (ZZ) {
          My._error(ZZ)
        }
        return null
      },
      _parse(ZZ) {
        try {
          return JSON.parse(My._get(ZZ)) || null
        } catch (ZZ) {}
        return null
      },
      _set(ZZ, fZ) {
        try {
          return null == jf || jf.sessionStorage.setItem(ZZ, JSON.stringify(fZ)), !0
        } catch (ZZ) {
          My._error(ZZ)
        }
        return !1
      },
      _remove(ZZ) {
        try {
          null == jf || jf.sessionStorage.removeItem(ZZ)
        } catch (ZZ) {
          My._error(ZZ)
        }
      }
    };
    var Xy = class {
      constructor(ZZ) {
        this._instance = ZZ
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
      optInOut(ZZ) {
        this.PfZ._set(this._storageKey, ZZ ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.PfZ._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ZZ,
          opt_out_capturing_cookie_prefix: fZ,
          consent_persistence_name: QZ
        } = this._instance.config;
        return QZ || (fZ ? fZ + ZZ : "__ph_opt_in_out_" + ZZ)
      }
      get _storedConsent() {
        const ZZ = this.PfZ._get(this._storageKey);
        return YQ(ZZ) ? 1 : vQ(OQ, ZZ) ? 0 : -1
      }
      get PfZ() {
        const ZZ = this._config.opt_out_capturing_persistence_type,
          fZ = "localStorage" === ZZ ? uy : Ky,
          QZ = fZ._is_supported() ? fZ : Ly;
        if (!this._persistentStore || this._persistentStore !== QZ) {
          this._persistentStore = QZ;
          const fZ = "localStorage" === ZZ ? Ky : uy;
          fZ._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(YQ(fZ._get(this._storageKey))), fZ._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == ZQ ? void 0 : ZQ.doNotTrack, null == ZQ ? void 0 : ZQ.msDoNotTrack, NQ.doNotTrack, null == ZQ ? void 0 : ZQ.globalPrivacyControl].some((ZZ => YQ(ZZ)))
      }
    };

    function dy(ZZ, fZ) {
      var QZ;
      const aZ = null == ZZ || null === (QZ = ZZ.config) || void 0 === QZ ? void 0 : QZ.get_current_url;
      if (!cQ(aZ)) return fZ;
      try {
        const ZZ = aZ(fZ);
        return SQ(ZZ) && ZZ ? ZZ : fZ
      } catch (ZZ) {
        return Yp.error("Error in get_current_url, falling back to window.location.href", ZZ), fZ
      }
    }

    function Ey(ZZ) {
      var fZ;
      return ZZ instanceof Element && ("__POSTHOG_TOOLBAR__" === ZZ.id || !!(null === (fZ = ZZ.closest) || void 0 === fZ ? void 0 : fZ.call(ZZ, ".toolbar-global-fade-container")))
    }

    function ty(ZZ) {
      return !!ZZ && 1 === ZZ.nodeType
    }

    function iy(ZZ, fZ) {
      return !!ZZ && !!ZZ.tagName && ZZ.tagName.toLowerCase() === fZ.toLowerCase()
    }

    function Hy(ZZ) {
      return !!ZZ && 3 === ZZ.nodeType
    }

    function Py(ZZ) {
      return !!ZZ && 11 === ZZ.nodeType && ty(ZZ.host)
    }

    function Uy(ZZ) {
      return ZZ ? uQ(ZZ).split(/\s+/) : []
    }

    function ky(ZZ, fZ) {
      const QZ = function(ZZ) {
        var fZ;
        const QZ = null == jf || null === (fZ = jf.location) || void 0 === fZ ? void 0 : fZ.href;
        return WQ(QZ) ? void 0 : dy(ZZ, QZ)
      }(fZ);
      return !!(QZ && ZZ && ZZ.some((ZZ => QZ.match(ZZ))))
    }

    function Vy(ZZ) {
      let fZ = "";
      switch (typeof ZZ.className) {
        case "string":
          fZ = ZZ.className;
          break;
        case "object":
          fZ = (ZZ.className && "baseVal" in ZZ.className ? ZZ.className.baseVal : null) || ZZ.getAttribute("class") || "";
          break;
        default:
          fZ = ""
      }
      return Uy(fZ)
    }

    function Dy(ZZ) {
      return MQ(ZZ) ? null : uQ(ZZ).split(/(\s+)/).filter((ZZ => hr(ZZ))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Yy(ZZ) {
      let fZ = "";
      return Nr(ZZ) && !gr(ZZ) && ZZ.childNodes && ZZ.childNodes.length && Tp(ZZ.childNodes, (function(ZZ) {
        var QZ;
        Hy(ZZ) && ZZ.textContent && (fZ += null !== (QZ = Dy(ZZ.textContent)) && void 0 !== QZ ? QZ : "")
      })), uQ(fZ)
    }

    function Oy(ZZ) {
      var fZ;
      return WQ(ZZ.target) ? ZZ.srcElement || null : (null === (fZ = ZZ.target) || void 0 === fZ ? void 0 : fZ.shadowRoot) ? ZZ.composedPath()[0] || null : ZZ.target || null
    }
    const Fy = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Ty(ZZ, fZ) {
      const QZ = ZZ.matches || ZZ.matchesSelector || ZZ.msMatchesSelector || ZZ.mozMatchesSelector || ZZ.webkitMatchesSelector || ZZ.oMatchesSelector;
      try {
        return !!QZ && QZ.call(ZZ, fZ)
      } catch (ZZ) {
        return !1
      }
    }

    function Ry(ZZ, fZ) {
      if (WQ(fZ)) return !0;
      for (const QZ of ZZ)
        if (fZ.some((ZZ => Ty(QZ, ZZ)))) return !0;
      return !1
    }

    function my(ZZ) {
      const fZ = ZZ.parentNode;
      return !(!fZ || !ty(fZ)) && fZ
    }
    const ly = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      xy = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      wy = [...xy, "+", "-", "\u2212", "\u2013"],
      jy = wy.length + 10,
      By = ["button", "a", "input", "select", "textarea", "label"],
      Zr = ["button", "link", "tab", "menuitem", "option"],
      fr = (ZZ, fZ) => /[a-z0-9]/i.test(fZ) ? vQ(wy, fZ) ? new RegExp(`\\b${fZ}\\b`).test(ZZ) : ZZ.includes(fZ) : ZZ === fZ,
      Qr = ZZ => vQ(By, ZZ.tagName.toLowerCase()) || vQ(Zr, (ZZ.getAttribute("role") || "").toLowerCase());

    function ar(ZZ) {
      let fZ = "",
        QZ = "";
      const aZ = ZZ => {
        ty(ZZ) && Nr(ZZ) && !gr(ZZ) && (fZ += ` ${Yy(ZZ)}`, QZ = QZ || ZZ.getAttribute("aria-label") || "", Tp(ZZ.childNodes, aZ))
      };
      aZ(ZZ), fZ = uQ(fZ.replace(/\s+/g, " "));
      const sZ = (hr(fZ) ? fZ : "").toLowerCase(),
        GZ = ZZ.getAttribute("aria-label") || (sZ ? "" : QZ);
      return {
        safeText: sZ,
        ariaLabel: uQ(GZ).toLowerCase()
      }
    }
    const sr = [".ph-no-rageclick", ".ph-no-capture"],
      Gr = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function pr(ZZ, fZ) {
      if (!jf || yr(ZZ)) return !1;
      let QZ, aZ, sZ;
      var GZ, pZ;
      if (EQ(fZ) ? (QZ = !!fZ && sr, aZ = void 0, sZ = !1) : (QZ = null !== (GZ = null == fZ ? void 0 : fZ.css_selector_ignorelist) && void 0 !== GZ ? GZ : sr, aZ = null == fZ ? void 0 : fZ.content_ignorelist, sZ = null !== (pZ = null == fZ ? void 0 : fZ.ignore_text_selection) && void 0 !== pZ && pZ), !1 === QZ) return !1;
      if (sZ && function(ZZ) {
          return !(!ZZ || !ty(ZZ)) && (!!iy(ZZ, "textarea") || (iy(ZZ, "input") ? vQ(Gr, (ZZ.getAttribute("type") || "").toLowerCase()) : function(ZZ) {
            var fZ;
            if (ZZ.isContentEditable) return !0;
            const QZ = null === (fZ = ZZ.getAttribute) || void 0 === fZ ? void 0 : fZ.call(ZZ, "contenteditable");
            return "true" === QZ || "" === QZ
          }(ZZ)))
        }(ZZ)) return !1;
      const {
        targetElementList: yZ
      } = rr(ZZ, !1);
      return !(aZ && function(ZZ, fZ) {
        let QZ, {
          safeText: aZ,
          ariaLabel: sZ
        } = fZ;
        if (!0 === ZZ) QZ = xy;
        else {
          if (!JQ(ZZ)) return !1;
          if (ZZ.length > jy) return Yp.error(`[PostHog] content_ignorelist array cannot exceed ${jy} items. Use css_selector_ignorelist for more complex matching.`), !1;
          QZ = ZZ.map((ZZ => ZZ.toLowerCase()))
        }
        return QZ.some((ZZ => fr(aZ, ZZ) || fr(sZ, ZZ)))
      }(aZ, function(ZZ, fZ) {
        for (const QZ of fZ)
          if (Qr(QZ)) return ar(QZ);
        for (const QZ of fZ) {
          try {
            if ("pointer" !== (null == jf ? void 0 : jf.getComputedStyle(QZ).getPropertyValue("cursor"))) break
          } catch (ZZ) {
            break
          }
          const fZ = ar(QZ);
          if (fZ.safeText || fZ.ariaLabel) return fZ
        }
        return ar(ZZ)
      }(ZZ, yZ)) || Ry(yZ, QZ))
    }
    const yr = ZZ => !ZZ || iy(ZZ, "html") || !ty(ZZ),
      rr = (ZZ, fZ) => {
        if (!jf || yr(ZZ)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let QZ = !1;
        const aZ = [ZZ];
        let sZ = ZZ;
        for (; sZ.parentNode && !iy(sZ, "body");) {
          if (Py(sZ.parentNode)) {
            aZ.push(sZ.parentNode.host), sZ = sZ.parentNode.host;
            continue
          }
          const GZ = my(sZ);
          if (!GZ) break;
          if (fZ || Fy.indexOf(GZ.tagName.toLowerCase()) > -1) QZ = !0;
          else try {
            const ZZ = jf.getComputedStyle(GZ);
            ZZ && "pointer" === ZZ.getPropertyValue("cursor") && (QZ = !0)
          } catch (ZZ) {}
          aZ.push(GZ), sZ = GZ
        }
        return {
          parentIsUsefulElement: QZ,
          targetElementList: aZ
        }
      };

    function Nr(ZZ) {
      const fZ = new Set;
      let QZ = 0;
      for (let GZ = ZZ; GZ.parentNode && !iy(GZ, "body"); GZ = GZ.parentNode) {
        if (QZ++ >= 1e3 || fZ.has(GZ)) return !1;
        fZ.add(GZ);
        const ZZ = Vy(GZ);
        if (vQ(ZZ, "ph-sensitive") || vQ(ZZ, "ph-no-capture")) return !1
      }
      if (vQ(Vy(ZZ), "ph-include")) return !0;
      const aZ = ZZ.type || "";
      if (SQ(aZ)) switch (aZ.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const sZ = ZZ.name || ZZ.id || "";
      return !SQ(sZ) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(sZ.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function gr(ZZ) {
      return !!(iy(ZZ, "input") && !["button", "checkbox", "submit", "reset"].includes(ZZ.type) || iy(ZZ, "select") || iy(ZZ, "textarea") || "true" === ZZ.getAttribute("contenteditable"))
    }
    const Ir = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Cr = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Kr = [16, 15, 14, 13],
      vr = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      ur = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      qr = /[0-9A-Za-z_]/;

    function zr(ZZ) {
      let fZ = 0,
        QZ = !1;
      for (let aZ = ZZ.length - 1; aZ >= 0; aZ--) {
        let sZ = ZZ.charCodeAt(aZ) - 48;
        QZ && (sZ *= 2, sZ > 9 && (sZ -= 9)), fZ += sZ, QZ = !QZ
      }
      return fZ % 10 == 0
    }

    function hr(ZZ) {
      let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (MQ(ZZ)) return !1;
      if (SQ(ZZ)) {
        if (ZZ = uQ(ZZ), fZ ? Ir.test((ZZ || "").replace(/[- ]/g, "")) : function(ZZ) {
            let fZ;
            for (Cr.lastIndex = 0; fZ = Cr.exec(ZZ);) {
              const ZZ = fZ[2];
              if (!ZZ) continue;
              const QZ = ZZ.replace(/[- ]/g, "");
              for (let fZ = 0; QZ.length > fZ; fZ++)
                for (const ZZ of Kr) {
                  const aZ = fZ + ZZ;
                  if (QZ.length >= aZ) {
                    const ZZ = QZ.slice(fZ, aZ);
                    if (Ir.test(ZZ) && zr(ZZ)) return !0
                  }
                }
            }
            return !1
          }(ZZ)) return !1;
        if (fZ ? vr.test(ZZ) : function(ZZ) {
            let fZ;
            for (ur.lastIndex = 0; fZ = ur.exec(ZZ);) {
              const ZZ = fZ[1],
                QZ = fZ[3];
              if (!(ZZ && QZ && qr.test(ZZ) && qr.test(QZ))) return !0
            }
            return !1
          }(ZZ)) return !1
      }
      return !0
    }

    function or(ZZ) {
      let fZ = Yy(ZZ);
      return fZ = `${fZ} ${nr(ZZ)}`.trim(), hr(fZ) ? fZ : ""
    }

    function nr(ZZ) {
      let fZ = "";
      return ZZ && ZZ.childNodes && ZZ.childNodes.length && Tp(ZZ.childNodes, (function(ZZ) {
        var QZ;
        if (ZZ && "span" === (null === (QZ = ZZ.tagName) || void 0 === QZ ? void 0 : QZ.toLowerCase())) try {
          const QZ = Yy(ZZ);
          fZ = `${fZ} ${QZ}`.trim(), ZZ.childNodes && ZZ.childNodes.length && (fZ = `${fZ} ${nr(ZZ)}`.trim())
        } catch (ZZ) {
          Yp.error("[AutoCapture]", ZZ)
        }
      })), fZ
    }

    function Jr(ZZ) {
      return ZZ.replace(/"|\\"/g, '\\"')
    }

    function cr(ZZ) {
      const fZ = ZZ.attr__class;
      if (fZ) return JQ(fZ) ? fZ : Uy(fZ)
    }
    const br = Op("[Dead Clicks]"),
      Ar = () => !0,
      Wr = ZZ => {
        var fZ;
        const QZ = !!(null === (fZ = ZZ.instance.persistence) || void 0 === fZ ? void 0 : fZ.get_property(VZ)),
          aZ = ZZ.instance.config.capture_dead_clicks;
        return EQ(aZ) ? aZ : !!bQ(aZ) || QZ
      };
    var Sr = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ZZ, fZ, QZ) {
        this.instance = ZZ, this.isEnabled = fZ, this.onCapture = QZ, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ZZ) {
        if (!ZZ.ok) return;
        const fZ = ZZ.config;
        "captureDeadClicks" in fZ && (this.instance.persistence && this.instance.persistence.register({
          [VZ]: fZ.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ZZ) {
        var fZ, QZ, aZ;
        (null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ ? void 0 : fZ.initDeadClicksAutocapture) ? ZZ(): null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (aZ = QZ.loadExternalDependency) || void 0 === aZ || aZ.call(QZ, this.instance, "dead-clicks-autocapture", (fZ => {
          fZ ? br.error("failed to load script", fZ) : ZZ()
        }))
      }
      _start() {
        var ZZ;
        if (fQ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ZZ = NQ.__PosthogExtensions__) || void 0 === ZZ ? void 0 : ZZ.initDeadClicksAutocapture)) {
            const ZZ = bQ(this.instance.config.capture_dead_clicks) ? ns({}, this.instance.config.capture_dead_clicks) : {};
            ZZ.__onCapture = this.onCapture, this.onCapture && (ZZ.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = NQ.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ZZ), this._lazyLoadedDeadClicksAutocapture.start(fQ), br.info("starting...")
          }
        } else br.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, br.info("stopping..."))
      }
    };
    const Lr = Op("[SegmentIntegration]");

    function er(ZZ, fZ) {
      let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const aZ = ZZ.config.segment;
      if (!aZ) return fZ();
      const {
        analytics: sZ,
        filterProperties: GZ
      } = (ZZ => cQ(ZZ.register))(pZ = aZ) ? {
        analytics: pZ
      } : pZ;
      var pZ;
      ! function(ZZ, fZ, QZ, aZ) {
        const sZ = fZ => {
            const sZ = () => fZ.anonymousId() || ry();
            ZZ.config.get_device_id = sZ, aZ && fZ.id() && (ZZ.register({
              distinct_id: fZ.id(),
              $device_id: sZ()
            }), ZZ.persistence.set_property(hf, Ff)), QZ(aZ ? void 0 : fZ.anonymousId() || void 0)
          },
          GZ = fZ.user();
        "then" in GZ && cQ(GZ.then) ? GZ.then(sZ) : sZ(GZ)
      }(ZZ, sZ, (QZ => {
        sZ.register(function(ZZ, fZ) {
          let {
            filterProperties: QZ
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Lr.warn("This browser does not have Promise support, and can not use the segment integration");
          const aZ = (aZ, sZ) => {
            if (!sZ) return aZ;
            const GZ = !!fZ && aZ.event.anonymousId === fZ && !aZ.event.userId;
            GZ || aZ.event.userId || aZ.event.anonymousId === ZZ.get_distinct_id() || (Lr.info("No userId set, resetting PostHog"), ZZ.reset()), GZ || (fZ = void 0), aZ.event.userId && aZ.event.userId !== ZZ.get_distinct_id() && (Lr.info("UserId set, identifying with PostHog"), ZZ.identify(aZ.event.userId));
            let pZ = ZZ.calculateEventProperties(sZ, aZ.event.properties);
            if (!MQ(QZ)) {
              const ZZ = aZ.event.properties || {},
                fZ = {};
              for (const QZ of Object.keys(pZ)) oQ.call(ZZ, QZ) || (fZ[QZ] = pZ[QZ]);
              const sZ = ((ZZ, fZ) => {
                const QZ = JQ(ZZ) ? ZZ : [ZZ];
                let aZ = ns({}, fZ);
                for (const sZ of QZ) try {
                  if (aZ = sZ(aZ), MQ(aZ)) return null
                } catch (ZZ) {
                  return Lr.error("Error in Segment filterProperties:", ZZ), null
                }
                return aZ
              })(QZ, fZ);
              if (MQ(sZ)) return aZ;
              pZ = sZ
            }
            return aZ.event.properties = Object.assign({}, pZ, aZ.event.properties), aZ
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ZZ => aZ(ZZ, ZZ.event.event),
            page: ZZ => aZ(ZZ, mf),
            identify: ZZ => aZ(ZZ, xf),
            screen: ZZ => aZ(ZZ, "$screen")
          }
        }(ZZ, QZ, {
          filterProperties: GZ
        })).then((() => {
          fZ()
        }), (ZZ => {
          Lr.error("Failed to register the Segment integration", ZZ), fZ()
        }))
      }), QZ)
    }
    const Mr = "posthog-js";

    function Xr(ZZ) {
      let {
        organization: fZ,
        projectId: QZ,
        prefix: aZ,
        severityAllowList: sZ = ["error"],
        sendExceptionsToPostHog: GZ = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return pZ => {
        var yZ, rZ, NZ, gZ, IZ;
        if ("*" !== sZ && !sZ.includes(pZ.level) || !ZZ.__loaded) return pZ;
        pZ.tags || (pZ.tags = {});
        const CZ = ZZ.requestRouter.endpointFor("ui", `/project/${ZZ.config.token}/person/${ZZ.get_distinct_id()}`);
        pZ.tags["PostHog Person URL"] = CZ, ZZ.sessionRecordingStarted() && (pZ.tags["PostHog Recording URL"] = ZZ.get_session_replay_url({
          withTimestamp: !0
        }));
        const KZ = (null === (yZ = pZ.exception) || void 0 === yZ ? void 0 : yZ.values) || [],
          vZ = KZ.map((ZZ => ns(ns({}, ZZ), {}, {
            stacktrace: ZZ.stacktrace ? ns(ns({}, ZZ.stacktrace), {}, {
              type: "raw",
              frames: (ZZ.stacktrace.frames || []).map((ZZ => ns(ns({}, ZZ), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          uZ = {
            $exception_message: (null === (rZ = KZ[0]) || void 0 === rZ ? void 0 : rZ.value) || pZ.message,
            $exception_type: null === (NZ = KZ[0]) || void 0 === NZ ? void 0 : NZ.type,
            $exception_level: pZ.level,
            $exception_list: vZ,
            $sentry_event_id: pZ.event_id,
            $sentry_exception: pZ.exception,
            $sentry_exception_message: (null === (gZ = KZ[0]) || void 0 === gZ ? void 0 : gZ.value) || pZ.message,
            $sentry_exception_type: null === (IZ = KZ[0]) || void 0 === IZ ? void 0 : IZ.type,
            $sentry_tags: pZ.tags
          };
        var qZ;
        return fZ && QZ && (uZ.$sentry_url = (aZ || "https://sentry.io/organizations/") + fZ + "/issues/?project=" + QZ + "&query=" + pZ.event_id), GZ && (null === (qZ = ZZ.exceptions) || void 0 === qZ || qZ.sendExceptionEvent(uZ)), pZ
      }
    }
    var dr = class {
        constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
          this.name = Mr, this.setupOnce = function(pZ) {
            pZ(Xr(ZZ, {
              organization: fZ,
              projectId: QZ,
              prefix: aZ,
              severityAllowList: sZ,
              sendExceptionsToPostHog: null == GZ || GZ
            }))
          }
        }
      },
      Er = class {
        constructor(ZZ) {
          this._onSessionIdChange = (ZZ, fZ, QZ) => {
            QZ && (QZ.noSessionId || QZ.activityTimeout || QZ.sessionPastMaximumLength || QZ.crossTabAdoption) && (Yp.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ZZ,
              changeReason: QZ
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = ZZ, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var ZZ;
          this._unsubscribeSessionId = null === (ZZ = this._instance.sessionManager) || void 0 === ZZ ? void 0 : ZZ.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var ZZ;
          null === (ZZ = this._unsubscribeSessionId) || void 0 === ZZ || ZZ.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(ZZ, fZ) {
          var QZ;
          const aZ = this._previousPageViewProperties(ZZ, fZ);
          return this._currentPageview = {
            pathname: null !== (QZ = null == jf ? void 0 : jf.location.pathname) && void 0 !== QZ ? QZ : "",
            pageViewId: fZ,
            timestamp: ZZ
          }, this._instance.scrollManager.resetContext(), aZ
        }
        doPageLeave(ZZ) {
          var fZ;
          return this._previousPageViewProperties(ZZ, null === (fZ = this._currentPageview) || void 0 === fZ ? void 0 : fZ.pageViewId)
        }
        doEvent() {
          var ZZ;
          return {
            $pageview_id: null === (ZZ = this._currentPageview) || void 0 === ZZ ? void 0 : ZZ.pageViewId
          }
        }
        _previousPageViewProperties(ZZ, fZ) {
          const QZ = this._currentPageview;
          if (!QZ) return {
            $pageview_id: fZ
          };
          let aZ = {
            $pageview_id: fZ,
            $prev_pageview_id: QZ.pageViewId
          };
          const sZ = this._instance.scrollManager.getContext();
          if (sZ && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ZZ,
              lastScrollY: fZ,
              maxScrollY: QZ,
              maxContentHeight: GZ,
              lastContentY: pZ,
              maxContentY: yZ
            } = sZ;
            if (!(WQ(ZZ) || WQ(fZ) || WQ(QZ) || WQ(GZ) || WQ(pZ) || WQ(yZ))) {
              ZZ = Math.ceil(ZZ), fZ = Math.ceil(fZ), QZ = Math.ceil(QZ), GZ = Math.ceil(GZ), pZ = Math.ceil(pZ), yZ = Math.ceil(yZ);
              const sZ = ZZ > 1 ? xQ(fZ / ZZ, 0, 1, Yp) : 1,
                rZ = ZZ > 1 ? xQ(QZ / ZZ, 0, 1, Yp) : 1,
                NZ = GZ > 1 ? xQ(pZ / GZ, 0, 1, Yp) : 1,
                gZ = GZ > 1 ? xQ(yZ / GZ, 0, 1, Yp) : 1;
              aZ = Rp(aZ, {
                $prev_pageview_last_scroll: fZ,
                $prev_pageview_last_scroll_percentage: sZ,
                $prev_pageview_max_scroll: QZ,
                $prev_pageview_max_scroll_percentage: rZ,
                $prev_pageview_last_content: pZ,
                $prev_pageview_last_content_percentage: NZ,
                $prev_pageview_max_content: yZ,
                $prev_pageview_max_content_percentage: gZ
              })
            }
          }
          return QZ.pathname && (aZ.$prev_pageview_pathname = QZ.pathname), QZ.timestamp && (aZ.$prev_pageview_duration = (ZZ.getTime() - QZ.timestamp.getTime()) / 1e3), aZ
        }
      };
    const tr = ["flags", "surveys"],
      ir = {
        [cZ]: {
          exposure: "hidden"
        },
        [SZ]: {
          exposure: "hidden"
        },
        [LZ]: {
          exposure: "hidden"
        },
        [EZ]: {
          exposure: "hidden"
        },
        [MZ]: {
          exposure: "hidden"
        },
        [dZ]: {
          exposure: "hidden"
        },
        [tZ]: {
          exposure: "event"
        },
        [iZ]: {
          exposure: "hidden"
        },
        [YZ]: {
          exposure: "hidden"
        },
        [HZ]: {
          exposure: "event"
        },
        [PZ]: {
          exposure: "hidden"
        },
        [UZ]: {
          exposure: "event"
        },
        [kZ]: {
          exposure: "event"
        },
        [VZ]: {
          exposure: "event"
        },
        [DZ]: {
          exposure: "hidden"
        },
        [OZ]: {
          exposure: "event"
        },
        [FZ]: {
          exposure: "hidden"
        },
        [TZ]: {
          exposure: "hidden"
        },
        [jZ]: {
          exposure: "hidden"
        },
        [BZ]: {
          exposure: "event"
        },
        [RZ]: {
          exposure: "event",
          shouldSkipFromEventProperties: ZZ => eQ(ZZ)
        },
        [Zf]: {
          exposure: "event"
        },
        [ff]: {
          exposure: "event"
        },
        [Qf]: {
          exposure: "event"
        },
        [af]: {
          exposure: "event"
        },
        [sf]: {
          exposure: "hidden"
        },
        [KZ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [yZ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pZ]: {
          exposure: "hidden"
        },
        [rZ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [hZ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [IZ]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [CZ]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [oZ]: {
          exposure: "hidden"
        },
        [nZ]: {
          exposure: "hidden"
        },
        [uZ]: {
          exposure: "hidden"
        },
        [vZ]: {
          exposure: "hidden"
        },
        [pf]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [yf]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [rf]: {
          exposure: "event"
        },
        [Nf]: {
          exposure: "hidden"
        },
        [gf]: {
          exposure: "hidden"
        },
        [If]: {
          exposure: "hidden"
        },
        [Cf]: {
          exposure: "hidden"
        },
        [Kf]: {
          exposure: "hidden"
        },
        [vf]: {
          exposure: "event"
        },
        [uf]: {
          exposure: "event"
        },
        [qf]: {
          exposure: "event"
        },
        [zf]: {
          exposure: "event"
        },
        [qZ]: {
          exposure: "hidden"
        },
        [zZ]: {
          exposure: "hidden"
        },
        [Gf]: {
          exposure: "event"
        },
        [NZ]: {
          exposure: "hidden"
        },
        [gZ]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [hf]: {
          exposure: "hidden"
        },
        [of]: {
          exposure: "hidden"
        },
        [nf]: {
          exposure: "hidden"
        },
        [Jf]: {
          exposure: "hidden"
        },
        [bf]: {
          exposure: "hidden"
        },
        [Af]: {
          exposure: "hidden"
        },
        [Wf]: {
          exposure: "hidden"
        },
        [mZ]: {
          exposure: "event"
        },
        [lZ]: {
          exposure: "event"
        },
        [xZ]: {
          exposure: "event"
        },
        [wZ]: {
          exposure: "event"
        },
        [ef]: {
          exposure: "event"
        },
        [Mf]: {
          exposure: "event"
        },
        [Xf]: {
          exposure: "hidden"
        },
        [df]: {
          exposure: "hidden"
        },
        [Ef]: {
          exposure: "hidden"
        },
        [tf]: {
          exposure: "hidden"
        },
        [Hf]: {
          exposure: "hidden"
        },
        [Pf]: {
          exposure: "hidden"
        },
        [Uf]: {
          exposure: "hidden"
        },
        [kf]: {
          exposure: "hidden"
        },
        [Vf]: {
          exposure: "hidden"
        },
        [Df]: {
          exposure: "event"
        }
      },
      Hr = [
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
      Pr = ZZ => {
        const fZ = ir[ZZ];
        if (fZ) return fZ;
        for (const [QZ, aZ] of Hr)
          if (0 === ZZ.indexOf(QZ)) return aZ
      };

    function Ur() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (aZ) {
        return
      }
    }
    const kr = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (aZ) {
          return !1
        }
      },
      Vr = (ZZ, fZ) => ZZ >= fZ && kr(),
      Dr = (ZZ, fZ, QZ, aZ) => {
        if (0 === ZZ) {
          if (kr()) {
            const ZZ = fZ + 1;
            return ZZ === QZ && aZ(), ZZ
          }
          return fZ
        }
        return 0
      },
      Yr = (ZZ, fZ) => {
        try {
          let QZ;
          return JSON.stringify(ZZ, ((ZZ, fZ) => {
            var aZ;
            return UQ(fZ) ? (null !== (aZ = QZ) && void 0 !== aZ || (QZ = new WeakMap), QZ.has(fZ) || QZ.set(fZ, wp(fZ)), QZ.get(fZ)) : "bigint" == typeof fZ ? fZ.toString() : fZ
          }), fZ)
        } catch (fZ) {
          return zQ(ZZ)
        }
      },
      Or = ZZ => {
        const fZ = null == fQ ? void 0 : fQ.createElement("a");
        return WQ(fZ) ? null : (fZ.href = ZZ, fZ)
      },
      Fr = function(ZZ, fZ) {
        const QZ = ((ZZ.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let aZ;
        for (let sZ = 0; QZ.length > sZ; sZ++) {
          const ZZ = QZ[sZ].split("=");
          if (ZZ[0] === fZ) {
            aZ = ZZ;
            break
          }
        }
        if (!JQ(aZ) || 2 > aZ.length) return "";
        {
          let ZZ = aZ[1];
          try {
            ZZ = decodeURIComponent(ZZ)
          } catch (fZ) {
            Yp.error("Skipping decoding for malformed query param: " + ZZ)
          }
          return ZZ.replace(/\+/g, " ")
        }
      },
      Tr = function(ZZ, fZ, QZ) {
        if (!ZZ || !fZ || !fZ.length) return ZZ;
        const aZ = ZZ.split("#"),
          sZ = aZ[1],
          GZ = (aZ[0] || "").split("?"),
          pZ = GZ[1],
          yZ = GZ[0],
          rZ = (pZ || "").split("&"),
          NZ = [];
        for (let IZ = 0; rZ.length > IZ; IZ++) {
          const ZZ = rZ[IZ].split("=");
          JQ(ZZ) && (fZ.includes(ZZ[0]) ? NZ.push(ZZ[0] + "=" + QZ) : NZ.push(rZ[IZ]))
        }
        let gZ = yZ;
        return null != pZ && (gZ += "?" + NZ.join("&")), null != sZ && (gZ += "#" + sZ), gZ
      },
      Rr = function(ZZ, fZ) {
        const QZ = ZZ.match(new RegExp(fZ + "=([^&]*)"));
        return QZ ? QZ[1] : null
      },
      mr = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      lr = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...mr],
      xr = "<masked>",
      wr = ["li_fat_id"];

    function jr(ZZ, fZ, QZ) {
      if (!fQ) return {};
      const aZ = fZ ? [...mr, ...QZ || []] : [],
        sZ = Br(Tr(fQ.URL, aZ, xr), ZZ),
        GZ = function() {
          const ZZ = {};
          return Tp(wr, (function(fZ) {
            const QZ = Qy(fZ);
            ZZ[fZ] = QZ || null
          })), ZZ
        }();
      return Rp(GZ, sZ)
    }

    function Br(ZZ, fZ) {
      const QZ = lr.concat(fZ || []),
        aZ = {};
      return Tp(QZ, (function(fZ) {
        const QZ = Fr(ZZ, fZ);
        aZ[fZ] = QZ || null
      })), aZ
    }

    function ZN(ZZ) {
      const fZ = function(ZZ) {
          return ZZ ? 0 === ZZ.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ZZ.search("https?://(.*)bing.com") ? "bing" : 0 === ZZ.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ZZ.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ZZ),
        QZ = "yahoo" != fZ ? "q" : "p",
        aZ = {};
      if (!eQ(fZ)) {
        aZ.$search_engine = fZ;
        const ZZ = fQ ? Fr(fQ.referrer, QZ) : "";
        ZZ.length && (aZ.ph_keyword = ZZ)
      }
      return aZ
    }

    function fN() {
      return navigator.language || navigator.userLanguage
    }

    function QN() {
      const ZZ = fN();
      return "string" == typeof ZZ ? ZZ.split("-")[0] : void 0
    }
    const aN = "$direct";

    function sN() {
      return (null == fQ ? void 0 : fQ.referrer) || aN
    }

    function GN(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aZ = ZZ ? [...mr, ...fZ || []] : [],
        sZ = QZ ? Cs(null == QQ ? void 0 : QQ.href) : null == QQ ? void 0 : QQ.href,
        GZ = null == sZ ? void 0 : sZ.substring(0, 1e3);
      return {
        r: sN().substring(0, 1e3),
        u: GZ ? Tr(GZ, aZ, xr) : void 0
      }
    }

    function pN(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var QZ;
      const {
        r: aZ,
        u: sZ
      } = ZZ, GZ = fZ ? Cs(sZ) : sZ, pZ = {
        $referrer: aZ,
        $referring_domain: null == aZ ? void 0 : aZ == aN ? aN : null === (QZ = Or(aZ)) || void 0 === QZ ? void 0 : QZ.host
      };
      if (GZ) {
        pZ.$current_url = GZ;
        const ZZ = Or(GZ);
        pZ.$host = null == ZZ ? void 0 : ZZ.host, pZ.$pathname = null == ZZ ? void 0 : ZZ.pathname;
        const fZ = Br(GZ);
        Rp(pZ, fZ)
      }
      if (aZ) {
        const ZZ = ZN(aZ);
        Rp(pZ, ZZ)
      }
      return pZ
    }

    function yN() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (aZ) {
        return
      }
    }
    const rN = {
        flags: gZ,
        surveys: yf
      },
      NN = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      gN = ZZ => `${ZZ}_cookie_identity_change_pending`,
      IN = ZZ => {
        let fZ = "",
          QZ = 0;
        for (const aZ of ZZ) {
          const ZZ = encodeURIComponent(JSON.stringify(aZ).slice(1, -1)).length;
          if (QZ + ZZ > 1e3) break;
          fZ += aZ, QZ += ZZ
        }
        return fZ
      },
      CN = "main",
      KN = [KZ, yZ, rZ, hZ, IZ, gZ, CZ, uZ],
      vN = ZZ => -1 !== KN.indexOf(ZZ),
      uN = [MZ, dZ],
      qN = ZZ => -1 !== uN.indexOf(ZZ),
      zN = (ZZ, fZ) => {
        try {
          return JSON.stringify(ZZ) === JSON.stringify(fZ)
        } catch (GZ) {
          return ZZ === fZ
        }
      },
      hN = ZZ => {
        if (!ZZ) return {};
        const fZ = JSON.parse(ZZ);
        return bQ(fZ) ? fZ : {}
      },
      oN = (ZZ, fZ) => {
        Tp(ZZ, ((QZ, aZ) => {
          const sZ = Pr(aZ);
          sZ && "event" !== sZ.exposure || {}.hasOwnProperty.call(fZ, aZ) || delete ZZ[aZ]
        }))
      };
    var nN = class {
      constructor(ZZ, fZ) {
        let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ZZ.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ZZ, this._ownsSplitStorage = QZ, this.props = {}, this._campaign_params_url = void 0, this._name = (ZZ => {
            let fZ = "";
            return ZZ.token && (fZ = ZZ.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ZZ.persistence_name ? "ph_" + ZZ.persistence_name : "ph_" + fZ + "_posthog"
          })(ZZ), this._disabled = ZZ.disable_persistence || !!fZ, this.PfZ = this._buildStorage(ZZ), this._splitStorage = this._resolveSplitStorage(ZZ), this.load(aZ), this._markLoadedCrossTabFeatureFlagChangesPending(), ZZ.debug && Yp.info("Persistence loaded", ZZ.persistence, ns({}, this.props)), this.update_config(ZZ, ZZ, fZ), this.save(), jf) {
          const ZZ = () => this.flush();
          Zy(jf, "beforeunload", ZZ, {
            capture: !1
          }), Zy(jf, "pagehide", ZZ, {
            capture: !1
          }), this._onStorage = ZZ => {
            if (this._splitStorageEligible && (!ZZ.storageArea || ZZ.storageArea === (null == jf ? void 0 : jf.localStorage)) && ZZ.key)
              if (ZZ.key !== this._name) {
                if (this._splitStorage) {
                  const fZ = tr.find((fZ => ZZ.key === this._groupEntryName(fZ)));
                  fZ && this._syncCrossTabFeatureFlagProperties(ZZ.key, fZ)
                }
              } else this._syncCrossTabFeatureFlagProperties(ZZ.key, CN)
          }, Zy(jf, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ZZ) {
        Object.entries(ZZ).forEach((ZZ => {
          let [fZ, QZ] = ZZ;
          const aZ = this._pendingCrossTabFeatureFlagChanges.get(fZ);
          if (!vN(fZ) || !0 === aZ) return;
          if (!0 === QZ) return void this._setCrossTabFeatureFlagChangesPending(fZ, !0);
          const sZ = new Set(aZ || []);
          QZ.forEach((ZZ => sZ.add(ZZ))), sZ.size && this._setCrossTabFeatureFlagChangesPending(fZ, sZ)
        }))
      }
      onCrossTabFeatureFlagChange(ZZ) {
        return this._crossTabFeatureFlagHandlers.add(ZZ), () => this._crossTabFeatureFlagHandlers.delete(ZZ)
      }
      destroy() {
        this._onStorage && jf && (jf.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ZZ, fZ) {
        let QZ, aZ, sZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (aZ = uy._get(ZZ), eQ(aZ)) {
            const ZZ = this._slotWriteState(fZ);
            return ZZ.storageValue = null, fZ !== CN && (ZZ.persisted = !1), !1
          }
          QZ = hN(aZ)
        } catch (ZZ) {
          return !1
        }
        const GZ = fZ === CN ? QZ : uy._parse(this._name);
        if (GZ && this._hasCrossTabFeatureFlagIdentityMismatch(GZ)) return !1;
        const pZ = this._mergeCrossTabFeatureFlagProperties(QZ, fZ, sZ);
        return fZ === CN && this._splitStorage && !zN(this._partitionProps().main, QZ) || this._rememberCrossTabStorageFingerprint(QZ, fZ, !0, aZ), pZ
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ZZ) {
        const fZ = this.props[bZ],
          QZ = ZZ[bZ];
        return !WQ(fZ) && !WQ(QZ) && fZ !== QZ
      }
      _rememberCrossTabStorageFingerprint(ZZ, fZ, QZ, aZ) {
        const sZ = this._slotWriteState(fZ);
        sZ.storageValue = aZ, fZ !== CN && (sZ.persisted = QZ);
        try {
          sZ.fingerprint = this._entryFingerprint(ZZ, fZ)
        } catch (ZZ) {
          sZ.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ZZ, fZ, QZ) {
        let aZ = !1;
        return KN.forEach((QZ => {
          var sZ;
          const GZ = null === (sZ = Pr(QZ)) || void 0 === sZ ? void 0 : sZ.storageGroup;
          if (fZ === CN && this._splitStorage && GZ || fZ !== CN && GZ !== fZ) return;
          const pZ = QZ in ZZ,
            yZ = this._mergePendingCrossTabFeatureFlagChanges(QZ, pZ ? ZZ[QZ] : void 0),
            rZ = this._pendingCrossTabFeatureFlagChanges.has(QZ) ? QZ in this.props : pZ;
          rZ === QZ in this.props && zN(yZ, this.props[QZ]) || (rZ ? this._setProp(QZ, yZ, !1) : this._deleteProp(QZ, !1), aZ = !0)
        })), aZ && QZ && this._crossTabFeatureFlagHandlers.forEach((ZZ => ZZ())), aZ
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ZZ = uy._get(this._name),
            fZ = this._slotWriteState(CN);
          let QZ, aZ = !1,
            sZ = !1;
          if (ZZ !== fZ.storageValue)
            if (eQ(ZZ)) fZ.storageValue = null;
            else {
              if (QZ = hN(ZZ), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(QZ), this._crossTabFeatureFlagIdentityMismatch) return !1;
              sZ = this._mergeCrossTabFeatureFlagProperties(QZ, CN, !1), !this._splitStorage || zN(this._partitionProps().main, QZ) ? this._rememberCrossTabStorageFingerprint(QZ, CN, !0, ZZ) : fZ.storageValue = ZZ, aZ = !0
            } return this._splitStorage && tr.forEach((ZZ => {
            const fZ = uy._get(this._groupEntryName(ZZ)),
              GZ = this._slotWriteState(ZZ),
              pZ = QZ || {},
              yZ = aZ && KN.some((fZ => {
                var QZ;
                return (null === (QZ = Pr(fZ)) || void 0 === QZ ? void 0 : QZ.storageGroup) === ZZ && fZ in pZ
              }));
            if (fZ === GZ.storageValue && !yZ) return;
            if (eQ(fZ)) return GZ.storageValue = null, GZ.persisted = !1, void(yZ && (sZ = this._mergeCrossTabFeatureFlagProperties(pZ, ZZ, !1) || sZ));
            const rZ = hN(fZ);
            sZ = this._mergeCrossTabFeatureFlagProperties(rZ, ZZ, !1) || sZ, this._rememberCrossTabStorageFingerprint(rZ, ZZ, !0, fZ)
          })), sZ
        } catch (aZ) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ZZ, fZ) {
        this._pendingCrossTabFeatureFlagChanges.set(ZZ, fZ);
        const QZ = Pr(ZZ);
        (null == QZ ? void 0 : QZ.volatile) || (this._slotWriteState((this._splitStorage ? null == QZ ? void 0 : QZ.storageGroup : void 0) || CN).fingerprint = void 0, this._markGroupDirty(ZZ))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        KN.forEach((ZZ => this._pendingCrossTabFeatureFlagChanges.set(ZZ, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ZZ = uy._get(this._name),
            fZ = hN(ZZ);
          this._slotWriteState(CN).storageValue = ZZ, KN.forEach((ZZ => {
            var QZ;
            const aZ = this._splitStorage ? null === (QZ = Pr(ZZ)) || void 0 === QZ ? void 0 : QZ.storageGroup : void 0,
              sZ = aZ ? uy._get(this._groupEntryName(aZ)) : null;
            if (aZ) {
              const ZZ = this._slotWriteState(aZ);
              ZZ.storageValue = sZ, ZZ.persisted = !eQ(sZ)
            }
            const GZ = aZ && !eQ(sZ) ? hN(sZ) : fZ;
            ZZ in this.props ? this._markPendingCrossTabFeatureFlagChanges(ZZ, GZ[ZZ], this.props[ZZ]) : ZZ in GZ && this._setCrossTabFeatureFlagChangesPending(ZZ, !0)
          }))
        } catch (aZ) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ZZ, fZ) {
        const QZ = this._pendingCrossTabFeatureFlagChanges.get(ZZ);
        if (!QZ) return fZ;
        if (!0 === QZ) return this.props[ZZ];
        if ("$active_feature_flags" === ZZ) {
          const aZ = new Set(JQ(fZ) ? fZ : []),
            sZ = new Set(JQ(this.props[ZZ]) ? this.props[ZZ] : []);
          return QZ.forEach((ZZ => sZ.has(ZZ) ? aZ.add(ZZ) : aZ.delete(ZZ))), Array.from(aZ)
        }
        const aZ = bQ(fZ) ? ns({}, fZ) : {},
          sZ = bQ(this.props[ZZ]) ? this.props[ZZ] : {};
        return QZ.forEach((ZZ => {
          ZZ in sZ ? aZ[ZZ] = sZ[ZZ] : delete aZ[ZZ]
        })), aZ
      }
      _markPendingCrossTabFeatureFlagChanges(ZZ, fZ, QZ) {
        if (!vN(ZZ)) return;
        const aZ = this._pendingCrossTabFeatureFlagChanges.get(ZZ);
        if (!0 === aZ) return;
        let sZ = fZ;
        if (this._splitStorageEligible) try {
          var GZ;
          const fZ = this._splitStorage ? null === (GZ = Pr(ZZ)) || void 0 === GZ ? void 0 : GZ.storageGroup : void 0,
            QZ = fZ ? this._groupEntryName(fZ) : this._name;
          sZ = hN(uy._get(QZ))[ZZ]
        } catch (ZZ) {}
        const pZ = new Set(aZ || []);
        if ("$active_feature_flags" === ZZ) {
          if (!WQ(fZ) && !JQ(fZ) || !WQ(sZ) && !JQ(sZ) || !JQ(QZ)) return void this._setCrossTabFeatureFlagChangesPending(ZZ, !0);
          const aZ = new Set(fZ || []),
            GZ = new Set(sZ || []),
            yZ = new Set(QZ);
          new Set([...aZ, ...yZ]).forEach((ZZ => {
            aZ.has(ZZ) !== yZ.has(ZZ) && pZ.add(ZZ)
          })), pZ.forEach((ZZ => {
            GZ.has(ZZ) === yZ.has(ZZ) && pZ.delete(ZZ)
          }))
        } else {
          if (!bQ(QZ)) return void(zN(sZ, QZ) ? this._pendingCrossTabFeatureFlagChanges.delete(ZZ) : this._setCrossTabFeatureFlagChangesPending(ZZ, !0));
          {
            if (!WQ(fZ) && !bQ(fZ) || WQ(fZ) && AQ(QZ) && WQ(sZ)) return void this._setCrossTabFeatureFlagChangesPending(ZZ, !0);
            const aZ = bQ(fZ) ? fZ : {},
              GZ = bQ(sZ) ? sZ : {};
            new Set([...Object.keys(aZ), ...Object.keys(QZ)]).forEach((ZZ => {
              ZZ in aZ == ZZ in QZ && zN(aZ[ZZ], QZ[ZZ]) || pZ.add(ZZ)
            })), pZ.forEach((ZZ => {
              ZZ in GZ == ZZ in QZ && zN(GZ[ZZ], QZ[ZZ]) && pZ.delete(ZZ)
            }))
          }
        }
        pZ.size ? this._setCrossTabFeatureFlagChangesPending(ZZ, pZ) : this._pendingCrossTabFeatureFlagChanges.delete(ZZ)
      }
      _saveDebounceMs() {
        var ZZ;
        const fZ = null === (ZZ = this._config) || void 0 === ZZ ? void 0 : ZZ.persistence_save_debounce_ms;
        return XQ(fZ) && fZ > 0 ? fZ : 0
      }
      _rememberCurrentCookieProperties(ZZ) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ZZ) try {
            const fZ = Jy(ZZ, this._config.cookie_persisted_properties || []),
              QZ = by(fZ, this._config.cookie_persisted_properties || []),
              aZ = JSON.stringify(fZ) + "|" + JSON.stringify(QZ),
              sZ = Ky._get(this._name) || void 0;
            sZ && Wy(this._name, sZ) === aZ && (this._lastSeenCookiePropertiesFingerprint = aZ, this._lastSeenMainCookieValue = sZ)
          } catch (ZZ) {} else try {
            const ZZ = Ky._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ZZ ? Wy(this._name, ZZ) : void 0, this._lastSeenMainCookieValue = ZZ
          } catch (ZZ) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ZZ) {
        let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !QZ || this._cookieSyncSuppressed || !ZZ.cookieWinsOnConflict || "localstorage+cookie" !== ZZ.persistence.toLowerCase()) return !1;
        try {
          fZ = Ky._get(this._name) || void 0
        } catch (ZZ) {}
        if (!fZ || fZ === this._lastSeenMainCookieValue) return !1;
        const aZ = Wy(this._name, fZ);
        let sZ;
        try {
          sZ = ny(JSON.parse(fZ))
        } catch (ZZ) {
          return !1
        }
        if ((Ky._get(this._name) || void 0) !== fZ) return !1;
        this._lastSeenCookiePropertiesFingerprint = aZ, this._lastSeenMainCookieValue = fZ;
        const GZ = Ay(this._name, fZ),
          pZ = [...zy, ...GZ.properties],
          CZ = {};
        if (Object.keys(sZ).forEach((ZZ => {
            const fZ = sZ[ZZ];
            (WQ(fZ) || eQ(fZ) || "" === fZ || "$user_state" === ZZ && "anonymous" !== fZ && "identified" !== fZ) && (CZ[ZZ] = !0, delete sZ[ZZ])
          })), AQ(sZ)) return !1;
        const zZ = "distinct_id" in sZ || "anonymous" === sZ.$user_state || "identified" === sZ.$user_state,
          oZ = this.props,
          nZ = oZ[bZ],
          JZ = oZ[hf],
          cZ = Rp({}, oZ);
        [...zy, ...ZZ.cookie_persisted_properties || []].forEach((ZZ => {
          if (-1 !== pZ.indexOf(ZZ) && !(ZZ in sZ) && !CZ[ZZ] && (zZ || "distinct_id" !== ZZ && "$user_state" !== ZZ)) {
            const fZ = cZ[ZZ];
            (GZ.isValid || -1 === zy.indexOf(ZZ) || !1 !== fZ && 0 !== fZ) && delete cZ[ZZ]
          }
        })), this.props = Rp(cZ, sZ), KN.forEach((ZZ => {
          const fZ = ZZ in this.props;
          ZZ in oZ === fZ && zN(oZ[ZZ], this.props[ZZ]) || (fZ ? this._markPendingCrossTabFeatureFlagChanges(ZZ, oZ[ZZ], this.props[ZZ]) : this._setCrossTabFeatureFlagChangesPending(ZZ, !0))
        })), !zZ || "$user_state" in sZ || "$user_state" in this.props || this._setProp(hf, Of);
        const AZ = this.props[bZ],
          WZ = this.props[hf];
        return !zZ || AZ === nZ && WZ === JZ || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, My._set(gN(this._name), !0), this._deleteProp(uZ), this._deleteProp(yZ), this._deleteProp(KZ), this._deleteProp(rZ), this._deleteProp(hZ), this._deleteProp(IZ), this._deleteProp(gZ), this._deleteProp(NZ), this._deleteProp(qZ), "anonymous" !== WZ || "identified" !== JZ && "anonymous" !== sZ.$user_state && (WQ(nZ) || AZ === nZ) || (oN(this.props, sZ), this._deleteProp(vZ)), "identified" === WZ ? this.props.$user_id = AZ : delete this.props.$user_id, this._deleteProp(SZ)), !0
      }
      consumeCookieIdentityChange() {
        const ZZ = gN(this._name),
          fZ = this._cookieIdentityChangePending || !!My._get(ZZ);
        return this._cookieIdentityChangePending = !1, fZ && My._remove(ZZ), fZ
      }
      _beginCookieSyncSuppression() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ZZ || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (WQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[CN], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ZZ ? this._publishSuppressedCookieSnapshot() : WQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ZZ) {
        -1 === NN.indexOf(ZZ.persistence.toLowerCase()) && (Yp.critical("Unknown persistence type " + ZZ.persistence + "; falling back to localStorage+cookie"), ZZ.persistence = "localStorage+cookie");
        const fZ = function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const aZ = [...zy, ...ZZ];
          return ns(ns({}, uy), {}, {
            _parse(ZZ) {
              try {
                let GZ, pZ = {};
                try {
                  GZ = Ky._get(ZZ) || void 0, pZ = GZ ? ny(JSON.parse(GZ)) : {}
                } catch (ZZ) {}
                const yZ = JSON.parse(uy._get(ZZ) || "{}");
                let rZ;
                if (fZ) {
                  const fZ = Ay(ZZ, GZ),
                    QZ = [...zy, ...fZ.properties],
                    NZ = {};
                  Object.keys(pZ).forEach((ZZ => {
                    const fZ = pZ[ZZ];
                    eQ(fZ) || "" === fZ || "$user_state" === ZZ && "anonymous" !== fZ && "identified" !== fZ || (NZ[ZZ] = fZ)
                  }));
                  const gZ = "distinct_id" in NZ || "anonymous" === NZ.$user_state || "identified" === NZ.$user_state;
                  if (Object.keys(NZ).length > 0) {
                    var sZ;
                    const ZZ = yZ[bZ],
                      GZ = null !== (sZ = yZ.$user_state) && void 0 !== sZ ? sZ : Of;
                    aZ.forEach((ZZ => {
                      if (-1 !== QZ.indexOf(ZZ) && !(ZZ in pZ) && (gZ || "distinct_id" !== ZZ && "$user_state" !== ZZ)) {
                        const QZ = yZ[ZZ];
                        (fZ.isValid || -1 === zy.indexOf(ZZ) || !1 !== QZ && 0 !== QZ) && delete yZ[ZZ]
                      }
                    })), !gZ || "$user_state" in pZ || "$user_state" in yZ || (yZ[hf] = Of), !gZ || ("distinct_id" in NZ ? NZ[bZ] : yZ[bZ]) === ZZ && ("$user_state" in NZ ? NZ[hf] : yZ[hf]) === GZ || (qy.forEach((ZZ => delete yZ[ZZ])), "identified" === NZ.$user_state && "distinct_id" in NZ ? yZ.$user_id = NZ[bZ] : delete yZ.$user_id, "identified" !== NZ.$user_state && (delete yZ[Gf], delete yZ[vZ]), delete yZ.__alias)
                  }
                  rZ = Rp(yZ, NZ)
                } else rZ = Rp(pZ, yZ);
                return QZ() || uy._set(ZZ, rZ), rZ
              } catch (ZZ) {}
              return null
            },
            _set(QZ, aZ, sZ, GZ, pZ, yZ) {
              const rZ = uy._set(QZ, aZ, void 0, void 0, yZ);
              try {
                const NZ = Jy(aZ, ZZ);
                if (Object.keys(NZ).length) {
                  if (fZ) {
                    const fZ = hy(QZ),
                      gZ = by(NZ, ZZ);
                    if (Ky._set(fZ, gZ, sZ, GZ, pZ, yZ), Ky._get(fZ) !== JSON.stringify(gZ)) {
                      Ky._remove(fZ, GZ);
                      const ZZ = Jy(aZ);
                      return Ky._set(QZ, ZZ, sZ, GZ, pZ, yZ), rZ
                    }
                  }
                  Ky._set(QZ, NZ, sZ, GZ, pZ, yZ)
                }
              } catch (ZZ) {
                uy._error(ZZ)
              }
              return rZ
            },
            _remove(ZZ, fZ) {
              try {
                null == jf || jf.localStorage.removeItem(ZZ), Ky._remove(ZZ, fZ), Ky._remove(hy(ZZ), fZ)
              } catch (ZZ) {
                uy._error(ZZ)
              }
            }
          })
        }(ZZ.cookie_persisted_properties || [], ZZ.cookieWinsOnConflict, (() => !!this._disabled));
        let QZ, aZ = !1,
          sZ = !1;
        const GZ = ZZ.persistence.toLowerCase();
        return "localstorage" === GZ && uy._is_supported() ? (QZ = uy, sZ = !0) : "localstorage+cookie" === GZ && fZ._is_supported() ? (QZ = fZ, sZ = !0, aZ = !0) : "sessionstorage" === GZ && My._is_supported() ? QZ = My : "memory" === GZ ? QZ = Ly : "cookie" === GZ && Ky._is_supported() ? (QZ = Ky, aZ = !0) : fZ._is_supported() ? (QZ = fZ, sZ = !0, aZ = !0) : Ky._is_supported() ? (QZ = Ky, aZ = !0) : QZ = Ly, this._splitStorageEligible = sZ, this._storesIdentityInCookie = aZ, QZ
      }
      _groupEntryName(ZZ) {
        return `${this._name}__${ZZ}`
      }
      _resolveSplitStorage(ZZ) {
        return this._splitStorageEligible && !!ZZ.split_storage
      }
      properties() {
        const ZZ = {};
        return Tp(this.props, ((fZ, QZ) => {
          const aZ = Pr(QZ);
          if (!aZ || "event" === aZ.exposure) {
            var sZ;
            if (null == aZ || null === (sZ = aZ.shouldSkipFromEventProperties) || void 0 === sZ ? void 0 : sZ.call(aZ, fZ)) return;
            ZZ[QZ] = fZ
          }
        })), ZZ
      }
      load() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ZZ) return;
        const fZ = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          QZ = fZ ? uy._parse(this._name) : null;
        let aZ = {};
        if (fZ) try {
          aZ = ny(Ky._parse(this._name)), Tp(aZ, ((ZZ, fZ) => {
            (WQ(ZZ) || eQ(ZZ) || "" === ZZ) && delete aZ[fZ]
          }))
        } catch (ZZ) {}
        const sZ = this.PfZ._parse(this._name);
        if (sZ && (this.props = Rp({}, sZ)), this._splitStorage && this._loadGroupEntries(), fZ && sZ) {
          var GZ, pZ;
          const ZZ = null == QZ ? void 0 : QZ[bZ],
            fZ = null !== (GZ = null == QZ ? void 0 : QZ.$user_state) && void 0 !== GZ ? GZ : Of,
            yZ = sZ[bZ],
            rZ = null !== (pZ = sZ.$user_state) && void 0 !== pZ ? pZ : Of;
          if (yZ !== ZZ || rZ !== fZ) {
            this._cookieIdentityChangePending = !0, this._disabled || My._set(gN(this._name), !0);
            const QZ = Rp({}, this.props);
            qy.forEach((ZZ => delete QZ[ZZ])), "anonymous" !== rZ || "identified" !== fZ && "anonymous" !== aZ.$user_state && (WQ(ZZ) || yZ === ZZ) || (oN(QZ, aZ), delete QZ[vZ]), this.props = QZ;
            const sZ = new Set;
            qy.forEach((ZZ => {
              var fZ;
              const QZ = null === (fZ = Pr(ZZ)) || void 0 === fZ ? void 0 : fZ.storageGroup;
              QZ && sZ.add(QZ)
            })), sZ.forEach((ZZ => {
              if (this._disabled) return;
              const fZ = {};
              Tp(this.props, ((QZ, aZ) => {
                var sZ;
                (null === (sZ = Pr(aZ)) || void 0 === sZ ? void 0 : sZ.storageGroup) === ZZ && (fZ[aZ] = QZ)
              })), AQ(fZ) ? (uy._remove(this._groupEntryName(ZZ)), this._slotState[ZZ] = {}) : uy._set(this._groupEntryName(ZZ), fZ) && (this._slotState[ZZ] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(fZ, ZZ)
              })
            }))
          }
        }
        My._get(gN(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ZZ of tr) {
          const fZ = uy._parse(this._groupEntryName(ZZ));
          if (fZ && !AQ(fZ)) {
            const QZ = this._slotWriteState(ZZ);
            QZ.persisted = !0, this._mainCarriesGroupKey(ZZ) || (QZ.fingerprint = this._entryFingerprint(fZ, ZZ)), this._groupEntryIsStale(ZZ, fZ) || Rp(this.props, fZ)
          }
        }
      }
      _mainCarriesGroupKey(ZZ) {
        return Object.keys(this.props).some((fZ => {
          var QZ;
          return (null === (QZ = Pr(fZ)) || void 0 === QZ ? void 0 : QZ.storageGroup) === ZZ
        }))
      }
      _groupEntryIsStale(ZZ, fZ) {
        const QZ = rN[ZZ];
        if (!QZ) return !1;
        const aZ = fZ[QZ],
          sZ = this.props[QZ];
        return XQ(aZ) && XQ(sZ) && sZ > aZ
      }
      refreshKey(ZZ) {
        var fZ;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ZZ)) return;
        const QZ = this._splitStorage ? null === (fZ = Pr(ZZ)) || void 0 === fZ ? void 0 : fZ.storageGroup : void 0,
          aZ = QZ ? uy._parse(this._groupEntryName(QZ)) : this.PfZ._parse(this._name);
        if (aZ && ZZ in aZ) this._setProp(ZZ, aZ[ZZ], !1);
        else {
          if (QZ) {
            const fZ = this.PfZ._parse(this._name);
            if (fZ && ZZ in fZ) return void this._setProp(ZZ, fZ[ZZ], !1)
          }
          this._deleteProp(ZZ, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ZZ = this._saveDebounceMs();
        ZZ > 0 ? WQ(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ZZ)) : this._writeNow()
      }
      flush() {
        WQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ZZ) return;
        ZZ || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || uN.forEach((ZZ => this.refreshKey(ZZ))));
        const fZ = !ZZ && !this._storageMigrationInProgress;
        fZ || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const QZ = !!fZ && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Yp.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(QZ && this._crossTabFeatureFlagHandlers.forEach((ZZ => ZZ())));
        const aZ = this._writeEntry(this.PfZ, this._name, this.props, CN);
        "written" === aZ && this._rememberCurrentCookieProperties(this.props), "failed" !== aZ && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), QZ && this._crossTabFeatureFlagHandlers.forEach((ZZ => ZZ()))
      }
      _writeNowSplit() {
        const {
          main: ZZ,
          groups: fZ
        } = this._partitionProps(), QZ = this._writeEntry(this.PfZ, this._name, ZZ, CN);
        "written" === QZ && this._rememberCurrentCookieProperties(ZZ), "failed" !== QZ && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), KN.forEach((ZZ => {
          var fZ;
          (null === (fZ = Pr(ZZ)) || void 0 === fZ ? void 0 : fZ.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ZZ)
        })));
        for (const sZ of tr) {
          var aZ;
          const ZZ = fZ[sZ];
          if (AQ(ZZ) && !(null === (aZ = this._slotState[sZ]) || void 0 === aZ ? void 0 : aZ.persisted)) {
            KN.forEach((ZZ => {
              var fZ;
              (null === (fZ = Pr(ZZ)) || void 0 === fZ ? void 0 : fZ.storageGroup) === sZ && this._pendingCrossTabFeatureFlagChanges.delete(ZZ)
            }));
            continue
          }
          const QZ = this._writeEntry(uy, this._groupEntryName(sZ), ZZ, sZ);
          "failed" !== QZ && KN.forEach((ZZ => {
            const fZ = Pr(ZZ);
            (null == fZ ? void 0 : fZ.storageGroup) !== sZ || "written" !== QZ && fZ.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ZZ)
          }))
        }
      }
      _partitionProps() {
        const ZZ = {},
          fZ = {
            flags: {},
            surveys: {}
          };
        return Tp(this.props, ((QZ, aZ) => {
          var sZ;
          const GZ = null === (sZ = Pr(aZ)) || void 0 === sZ ? void 0 : sZ.storageGroup;
          GZ ? fZ[GZ][aZ] = QZ : ZZ[aZ] = QZ
        })), {
          main: ZZ,
          groups: fZ
        }
      }
      _entryFingerprint(ZZ, fZ) {
        if (fZ === CN) return JSON.stringify(ZZ) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const QZ = {};
        return Tp(ZZ, ((ZZ, fZ) => {
          var aZ;
          QZ[fZ] = (null === (aZ = Pr(fZ)) || void 0 === aZ ? void 0 : aZ.volatile) ? "__volatile__" : ZZ
        })), JSON.stringify(QZ)
      }
      _writeEntry(ZZ, fZ, QZ, aZ) {
        const sZ = this._slotWriteState(aZ);
        if (aZ !== CN && !sZ.WU && !WQ(sZ.fingerprint)) return "skipped";
        let GZ;
        try {
          if (GZ = this._entryFingerprint(QZ, aZ), GZ === sZ.fingerprint) return sZ.WU = !1, "skipped"
        } catch (ZZ) {
          GZ = void 0
        }
        return ZZ._set(fZ, QZ, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (sZ.WU = !1, aZ !== CN && (sZ.persisted = !0), WQ(GZ) || (sZ.fingerprint = GZ), this._splitStorageEligible && (sZ.storageValue = uy._get(fZ)), "written") : (this._config.debug && Yp.warn(`failed to persist storage entry "${fZ}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ZZ = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), WQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.PfZ._remove(this._name, !1), this.PfZ._remove(this._name, !0), !ZZ && this._ownsSplitStorage)
          for (const fZ of tr) uy._remove(this._groupEntryName(fZ));
        ZZ ? delete this._slotState[CN] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ZZ, fZ, QZ) {
        if (bQ(ZZ)) {
          this.syncCookieProperties(), WQ(fZ) && (fZ = "None"), this._expire_days = WQ(QZ) ? this._default_expiry : QZ;
          let aZ = !1;
          if (Tp(ZZ, ((ZZ, QZ) => {
              this.props.hasOwnProperty(QZ) && this.props[QZ] !== fZ || (this._setProp(QZ, ZZ), aZ = !0)
            })), aZ) return this.save(), !0
        }
        return !1
      }
      register(ZZ, fZ) {
        if (bQ(ZZ)) {
          this.syncCookieProperties(), this._expire_days = WQ(fZ) ? this._default_expiry : fZ;
          let QZ = !1;
          if (Tp(ZZ, ((fZ, aZ) => {
              ZZ.hasOwnProperty(aZ) && (this.props[aZ] !== fZ || bQ(fZ) || JQ(fZ)) && (this._setProp(aZ, fZ), QZ = !0)
            })), QZ) return this.save(), !0
        }
        return !1
      }
      unregister(ZZ) {
        this.syncCookieProperties();
        const fZ = "string" == typeof ZZ ? [ZZ] : ZZ;
        let QZ = !1;
        for (const aZ of fZ) aZ in this.props && (this._deleteProp(aZ), QZ = !0);
        QZ && this.save()
      }
      update_campaign_params() {
        const ZZ = null == fQ ? void 0 : fQ.URL;
        if (ZZ === this._campaign_params_url) return;
        const fZ = jr(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          QZ = !AQ(xp(fZ));
        return QZ && this.register(fZ), this._campaign_params_url = ZZ, QZ ? fZ : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ZZ = null == fQ ? void 0 : fQ.referrer;
          return ZZ ? ZN(ZZ) : {}
        }())
      }
      update_referrer_info() {
        var ZZ;
        this.register_once({
          $referrer: sN(),
          $referring_domain: (null == fQ ? void 0 : fQ.referrer) && (null === (ZZ = Or(fQ.referrer)) || void 0 === ZZ ? void 0 : ZZ.host) || aN
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ZZ = GN(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Af]: this._storesIdentityInCookie ? {
            r: IN(ZZ.r),
            u: ZZ.u ? IN(ZZ.u) : void 0
          } : ZZ
        }, void 0)
      }
      get_initial_props() {
        const ZZ = {};
        Tp([bf, Jf], (fZ => {
          const QZ = this.props[fZ];
          QZ && Tp(QZ, (function(fZ, QZ) {
            ZZ["$initial_" + qQ(QZ)] = fZ
          }))
        }));
        const fZ = this.props[Af];
        if (fZ) {
          const QZ = function(ZZ) {
            const fZ = pN(ZZ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              QZ = {};
            return Tp(fZ, (function(ZZ, fZ) {
              QZ[`$initial_${qQ(fZ)}`] = ZZ
            })), QZ
          }(fZ, this._config.disable_capture_url_hashes);
          Rp(ZZ, QZ)
        }
        return ZZ
      }
      safe_merge(ZZ) {
        return Tp(this.props, (function(fZ, QZ) {
          QZ in ZZ || (ZZ[QZ] = fZ)
        })), ZZ
      }
      update_config(ZZ, fZ, QZ) {
        const aZ = ZZ.persistence !== fZ.persistence,
          sZ = !((ZZ, fZ) => {
            if (ZZ.length !== fZ.length) return !1;
            const QZ = [...ZZ].sort(),
              aZ = [...fZ].sort();
            return QZ.every(((ZZ, fZ) => ZZ === aZ[fZ]))
          })(ZZ.cookie_persisted_properties || [], fZ.cookie_persisted_properties || []),
          GZ = aZ || sZ,
          pZ = ZZ.cookieWinsOnConflict !== fZ.cookieWinsOnConflict,
          yZ = ZZ.disable_persistence || !!QZ,
          rZ = !!this._disabled && !yZ;
        yZ || this._syncCookieProperties(fZ, rZ), this._config = ZZ, !yZ && (aZ || sZ || pZ) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(ns(ns({}, ZZ), {}, {
          cookie_persisted_properties: fZ.cookie_persisted_properties
        }), rZ));
        const NZ = GZ || pZ ? this._buildStorage(ZZ) : this.PfZ;
        this._truncateExistingPersonInfoForCookie();
        const gZ = this._resolveSplitStorage(ZZ),
          IZ = GZ || gZ !== this._splitStorage,
          CZ = !yZ && (IZ || ZZ.cross_subdomain_cookie !== this._cross_subdomain || ZZ.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(rZ);
        this._storageMigrationInProgress = IZ;
        try {
          if (this._default_expiry = this._expire_days = ZZ.cookie_expiration, this.set_disabled(yZ), this.set_cross_subdomain(ZZ.cross_subdomain_cookie), this.set_secure(ZZ.secure_cookie), IZ) {
            const ZZ = this.props;
            this.clear(), this.PfZ = NZ, this._splitStorage = gZ, this.props = ZZ, this.save()
          } else pZ && (this.PfZ = NZ, yZ || (delete this._slotState[CN], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, CZ && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ZZ = this.props[Af];
        if (!this._storesIdentityInCookie || !bQ(ZZ) || "string" != typeof ZZ.r) return;
        const fZ = IN(ZZ.r),
          QZ = "string" == typeof ZZ.u ? IN(ZZ.u) : ZZ.u;
        fZ === ZZ.r && QZ === ZZ.u || this._setProp(Af, ns(ns({}, ZZ), {}, {
          r: fZ,
          u: QZ
        }))
      }
      set_disabled(ZZ) {
        this._disabled = ZZ, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(ZZ) {
        ZZ !== this._cross_subdomain && (this._cross_subdomain = ZZ, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(ZZ) {
        ZZ !== this._secure && (this._secure = ZZ, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(ZZ, fZ) {
        const QZ = this.props.__timers || {};
        QZ[ZZ] = fZ, this._setProp(EZ, QZ), this.save()
      }
      remove_event_timer(ZZ) {
        const fZ = this.props.__timers || {},
          QZ = fZ[ZZ];
        return WQ(QZ) || (delete fZ[ZZ], this._setProp(EZ, fZ), this.save()), QZ
      }
      get_property(ZZ) {
        return this.props[ZZ]
      }
      set_property(ZZ, fZ) {
        this._setProp(ZZ, fZ), this.save()
      }
      _setProp(ZZ, fZ) {
        let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var aZ;
        const sZ = this.props[ZZ];
        this.props[ZZ] = fZ, QZ && ("distinct_id" !== ZZ && "$user_state" !== ZZ || sZ === fZ || (this._localIdentityChangePending = !0), qN(ZZ) && !zN(sZ, fZ) && this._metaIdentifierChangePending.add(ZZ), this._markPendingCrossTabFeatureFlagChanges(ZZ, sZ, fZ), (null === (aZ = Pr(ZZ)) || void 0 === aZ ? void 0 : aZ.volatile) || this._markGroupDirty(ZZ))
      }
      _deleteProp(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ZZ], fZ && (vN(ZZ) && this._setCrossTabFeatureFlagChangesPending(ZZ, !0), qN(ZZ) && this._metaIdentifierChangePending.add(ZZ), this._markGroupDirty(ZZ))
      }
      _markGroupDirty(ZZ) {
        var fZ;
        const QZ = null === (fZ = Pr(ZZ)) || void 0 === fZ ? void 0 : fZ.storageGroup;
        QZ && (this._slotWriteState(QZ).WU = !0)
      }
      _slotWriteState(ZZ) {
        return this._slotState[ZZ] || (this._slotState[ZZ] = {})
      }
    };
    const JN = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      cN = "events",
      bN = "cancelEvents",
      AN = "popover",
      WN = "api",
      SN = "widget",
      LN = "survey shown",
      eN = "survey dismissed",
      MN = "survey sent",
      XN = "$survey_id",
      dN = "$survey_iteration",
      EN = "$survey_last_seen_date",
      tN = "popover",
      iN = "inline";

    function HN(ZZ) {
      let fZ = !0;
      return {
        dispose() {
          if (fZ) {
            fZ = !1;
            const QZ = ZZ();
            QZ && cQ(QZ.then) && QZ.then(void 0, (() => {}))
          }
        }
      }
    }
    const PN = "product tour shown",
      UN = "$product_tour_last_seen_date",
      kN = "$product_tour_type",
      VN = Op("[RateLimiter]");
    var DN = class {
      constructor(ZZ) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ZZ => {
          const fZ = ZZ.text;
          if (fZ && fZ.length) try {
            (JSON.parse(fZ).quota_limited || []).forEach((ZZ => {
              VN.info(`${ZZ||"events"} is quota limited.`), this.serverLimits[ZZ] = (new Date).getTime() + 6e4
            }))
          } catch (ZZ) {
            return void VN.warn(`could not rate limit - continuing. Error: "${null==ZZ?void 0:ZZ.message}"`, {
              text: fZ
            })
          }
        }, this.instance = ZZ, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var ZZ;
        return (null === (ZZ = this.instance.config.rate_limiting) || void 0 === ZZ ? void 0 : ZZ.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var ZZ;
        return Math.max((null === (ZZ = this.instance.config.rate_limiting) || void 0 === ZZ ? void 0 : ZZ.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var fZ, QZ, aZ;
        const {
          captureEventsBurstLimit: sZ,
          captureEventsPerSecond: GZ
        } = this, pZ = (new Date).getTime(), yZ = null !== (fZ = null === (QZ = this.instance.persistence) || void 0 === QZ ? void 0 : QZ.get_property("$capture_rate_limit")) && void 0 !== fZ ? fZ : {
          tokens: sZ,
          last: pZ
        };
        yZ.tokens += (pZ - yZ.last) / 1e3 * GZ, yZ.last = pZ, yZ.tokens > sZ && (yZ.tokens = sZ);
        const rZ = 1 > yZ.tokens;
        if (rZ || ZZ || (yZ.tokens = Math.max(0, yZ.tokens - 1)), rZ && !ZZ) {
          const ZZ = (XQ(yZ.dropped) ? yZ.dropped : 0) + 1;
          yZ.dropped = ZZ, !this.lastEventRateLimited && this._captureWarning(ZZ) && (yZ.dropped = 0)
        }
        return this.lastEventRateLimited = rZ, null === (aZ = this.instance.persistence) || void 0 === aZ || aZ.set_property("$capture_rate_limit", yZ), {
          isRateLimited: rZ,
          remainingTokens: yZ.tokens
        }
      }
      _isPropertyAllowed(ZZ) {
        const fZ = this.instance.config.property_denylist;
        return !JQ(fZ) || !fZ.includes(ZZ)
      }
      _triggeringPage() {
        var ZZ;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == QQ ? void 0 : QQ.pathname)) return `${null!==(ZZ=QQ.origin)&&void 0!==ZZ?ZZ:""}${QQ.pathname}`
      }
      _captureWarning(ZZ) {
        var fZ, QZ;
        const {
          captureEventsBurstLimit: aZ,
          captureEventsPerSecond: sZ
        } = this, GZ = this._triggeringPage(), pZ = this._isPropertyAllowed("$session_id") ? null === (fZ = (QZ = this.instance).get_session_id) || void 0 === fZ ? void 0 : fZ.call(QZ) : void 0, yZ = [`${ZZ} event(s) dropped since the last warning`, GZ ? `triggered on ${GZ}` : void 0, pZ ? `session ${pZ}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${yZ}. Config is set to ${sZ} events per second and ${aZ} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ZZ) {
        const fZ = this.serverLimits[ZZ || "events"] || !1;
        return !1 !== fZ && (new Date).getTime() < fZ
      }
    };
    const YN = Op("[RemoteConfig]");
    var ON = class {
      constructor(ZZ) {
        this._instance = ZZ
      }
      get remoteConfig() {
        var ZZ;
        return null === (ZZ = NQ._POSTHOG_REMOTE_CONFIG) || void 0 === ZZ || null === (ZZ = ZZ[this._instance.config.token]) || void 0 === ZZ ? void 0 : ZZ.config
      }
      _loadRemoteConfigJs(ZZ) {
        var fZ, QZ, aZ;
        (null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ ? void 0 : fZ.loadExternalDependency) ? null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (aZ = QZ.loadExternalDependency) || void 0 === aZ || aZ.call(QZ, this._instance, "remote-config", (() => ZZ(this.remoteConfig))): ZZ()
      }
      _loadRemoteConfigJSON(ZZ) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: ZZ
        })
      }
      load() {
        try {
          if (this.remoteConfig) return YN.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void YN.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ZZ => {
            if (!ZZ) return YN.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ZZ => {
              this._onRemoteConfig(ZZ.json, ZZ)
            }));
            this._onRemoteConfig(ZZ)
          }))
        } catch (aZ) {
          YN.error("Error loading remote config", aZ), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ZZ, fZ) {
        !ZZ && fZ && (0 === fZ.statusCode ? fZ.error || YN.warn("Failed to fetch remote config from PostHog.") : YN.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ZZ ? {
            ok: !0,
            config: ZZ
          } : {
            ok: !1
          })
        } catch (ZZ) {
          YN.error("Error applying remote config", ZZ)
        }
        if (!1 !== (null == ZZ ? void 0 : ZZ.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var QZ;
          null === (QZ = this._instance.featureFlags) || void 0 === QZ || QZ.ensureFlagsLoaded()
        } catch (ZZ) {
          YN.error("Error loading feature flags", ZZ)
        }
      }
    };
    var FN = Uint8Array,
      TN = Uint16Array,
      RN = Uint32Array,
      mN = new FN([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      lN = new FN([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      xN = new FN([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      wN = function(ZZ, fZ) {
        for (var QZ = new TN(31), aZ = 0; 31 > aZ; ++aZ) QZ[aZ] = fZ += 1 << ZZ[aZ - 1];
        var sZ = new RN(QZ[30]);
        for (aZ = 1; 30 > aZ; ++aZ)
          for (var GZ = QZ[aZ]; QZ[aZ + 1] > GZ; ++GZ) sZ[GZ] = GZ - QZ[aZ] << 5 | aZ;
        return [QZ, sZ]
      },
      jN = wN(mN, 2),
      BN = jN[1];
    jN[0][28] = 258, BN[258] = 28;
    for (var Zg = wN(lN, 0)[1], fg = new TN(32768), Qg = 0; 32768 > Qg; ++Qg) {
      var ag = (43690 & Qg) >>> 1 | (21845 & Qg) << 1;
      fg[Qg] = ((65280 & (ag = (61680 & (ag = (52428 & ag) >>> 2 | (13107 & ag) << 2)) >>> 4 | (3855 & ag) << 4)) >>> 8 | (255 & ag) << 8) >>> 1
    }
    var sg = function(ZZ, fZ, QZ) {
        for (var aZ = ZZ.length, sZ = 0, GZ = new TN(fZ); aZ > sZ; ++sZ) ++GZ[ZZ[sZ] - 1];
        var pZ, yZ = new TN(fZ);
        for (sZ = 0; fZ > sZ; ++sZ) yZ[sZ] = yZ[sZ - 1] + GZ[sZ - 1] << 1;
        if (QZ) {
          pZ = new TN(1 << fZ);
          var rZ = 15 - fZ;
          for (sZ = 0; aZ > sZ; ++sZ)
            if (ZZ[sZ])
              for (var NZ = sZ << 4 | ZZ[sZ], gZ = fZ - ZZ[sZ], IZ = yZ[ZZ[sZ] - 1]++ << gZ, CZ = IZ | (1 << gZ) - 1; CZ >= IZ; ++IZ) pZ[fg[IZ] >>> rZ] = NZ
        } else
          for (pZ = new TN(aZ), sZ = 0; aZ > sZ; ++sZ) pZ[sZ] = fg[yZ[ZZ[sZ] - 1]++] >>> 15 - ZZ[sZ];
        return pZ
      },
      Gg = new FN(288);
    for (Qg = 0; 144 > Qg; ++Qg) Gg[Qg] = 8;
    for (Qg = 144; 256 > Qg; ++Qg) Gg[Qg] = 9;
    for (Qg = 256; 280 > Qg; ++Qg) Gg[Qg] = 7;
    for (Qg = 280; 288 > Qg; ++Qg) Gg[Qg] = 8;
    var pg = new FN(32);
    for (Qg = 0; 32 > Qg; ++Qg) pg[Qg] = 5;
    var yg = sg(Gg, 9, 0),
      rg = sg(pg, 5, 0),
      Ng = function(ZZ) {
        return (ZZ / 8 | 0) + (7 & ZZ && 1)
      },
      gg = function(ZZ, fZ, QZ) {
        (null == fZ || 0 > fZ) && (fZ = 0), (null == QZ || QZ > ZZ.length) && (QZ = ZZ.length);
        var aZ = new(ZZ instanceof TN ? TN : ZZ instanceof RN ? RN : FN)(QZ - fZ);
        return aZ.set(ZZ.subarray(fZ, QZ)), aZ
      },
      Ig = function(ZZ, fZ, QZ) {
        var aZ = fZ / 8 | 0;
        ZZ[aZ] |= QZ <<= 7 & fZ, ZZ[aZ + 1] |= QZ >>> 8
      },
      Cg = function(ZZ, fZ, QZ) {
        var aZ = fZ / 8 | 0;
        ZZ[aZ] |= QZ <<= 7 & fZ, ZZ[aZ + 1] |= QZ >>> 8, ZZ[aZ + 2] |= QZ >>> 16
      },
      Kg = function(ZZ, fZ) {
        for (var QZ = [], aZ = 0; ZZ.length > aZ; ++aZ) ZZ[aZ] && QZ.push({
          s: aZ,
          f: ZZ[aZ]
        });
        var sZ = QZ.length,
          GZ = QZ.slice();
        if (!sZ) return [new FN(0), 0];
        if (1 == sZ) {
          var pZ = new FN(QZ[0].s + 1);
          return pZ[QZ[0].s] = 1, [pZ, 1]
        }
        QZ.sort((function(ZZ, fZ) {
          return ZZ.f - fZ.f
        })), QZ.push({
          s: -1,
          f: 25001
        });
        var yZ = QZ[0],
          rZ = QZ[1],
          NZ = 0,
          gZ = 1,
          IZ = 2;
        for (QZ[0] = {
            s: -1,
            f: yZ.f + rZ.f,
            l: yZ,
            r: rZ
          }; gZ != sZ - 1;) yZ = QZ[QZ[IZ].f > QZ[NZ].f ? NZ++ : IZ++], rZ = QZ[NZ != gZ && QZ[IZ].f > QZ[NZ].f ? NZ++ : IZ++], QZ[gZ++] = {
          s: -1,
          f: yZ.f + rZ.f,
          l: yZ,
          r: rZ
        };
        var CZ = GZ[0].s;
        for (aZ = 1; sZ > aZ; ++aZ) GZ[aZ].s > CZ && (CZ = GZ[aZ].s);
        var KZ = new TN(CZ + 1),
          vZ = vg(QZ[gZ - 1], KZ, 0);
        if (vZ > fZ) {
          aZ = 0;
          var uZ = 0,
            qZ = vZ - fZ,
            zZ = 1 << qZ;
          for (GZ.sort((function(ZZ, fZ) {
              return KZ[fZ.s] - KZ[ZZ.s] || ZZ.f - fZ.f
            })); sZ > aZ; ++aZ) {
            var hZ = GZ[aZ].s;
            if (fZ >= KZ[hZ]) break;
            uZ += zZ - (1 << vZ - KZ[hZ]), KZ[hZ] = fZ
          }
          for (uZ >>>= qZ; uZ > 0;) {
            var oZ = GZ[aZ].s;
            fZ > KZ[oZ] ? uZ -= 1 << fZ - KZ[oZ]++ - 1 : ++aZ
          }
          for (; aZ >= 0 && uZ; --aZ) {
            var nZ = GZ[aZ].s;
            KZ[nZ] == fZ && (--KZ[nZ], ++uZ)
          }
          vZ = fZ
        }
        return [new FN(KZ), vZ]
      },
      vg = function(ZZ, fZ, QZ) {
        return -1 == ZZ.s ? Math.max(vg(ZZ.l, fZ, QZ + 1), vg(ZZ.r, fZ, QZ + 1)) : fZ[ZZ.s] = QZ
      },
      ug = function(ZZ) {
        for (var fZ = ZZ.length; fZ && !ZZ[--fZ];);
        for (var QZ = new TN(++fZ), aZ = 0, sZ = ZZ[0], GZ = 1, pZ = function(ZZ) {
            QZ[aZ++] = ZZ
          }, yZ = 1; fZ >= yZ; ++yZ)
          if (ZZ[yZ] == sZ && yZ != fZ) ++GZ;
          else {
            if (!sZ && GZ > 2) {
              for (; GZ > 138; GZ -= 138) pZ(32754);
              GZ > 2 && (pZ(GZ > 10 ? GZ - 11 << 5 | 28690 : GZ - 3 << 5 | 12305), GZ = 0)
            } else if (GZ > 3) {
              for (pZ(sZ), --GZ; GZ > 6; GZ -= 6) pZ(8304);
              GZ > 2 && (pZ(GZ - 3 << 5 | 8208), GZ = 0)
            }
            for (; GZ--;) pZ(sZ);
            GZ = 1, sZ = ZZ[yZ]
          } return [QZ.subarray(0, aZ), fZ]
      },
      qg = function(ZZ, fZ) {
        for (var QZ = 0, aZ = 0; fZ.length > aZ; ++aZ) QZ += ZZ[aZ] * fZ[aZ];
        return QZ
      },
      zg = function(ZZ, fZ, QZ) {
        var aZ = QZ.length,
          sZ = Ng(fZ + 2);
        ZZ[sZ] = 255 & aZ, ZZ[sZ + 1] = aZ >>> 8, ZZ[sZ + 2] = 255 ^ ZZ[sZ], ZZ[sZ + 3] = 255 ^ ZZ[sZ + 1];
        for (var GZ = 0; aZ > GZ; ++GZ) ZZ[sZ + GZ + 4] = QZ[GZ];
        return 8 * (sZ + 4 + aZ)
      },
      hg = function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ) {
        Ig(fZ, gZ++, QZ), ++sZ[256];
        for (var IZ = Kg(sZ, 15), CZ = IZ[0], KZ = IZ[1], vZ = Kg(GZ, 15), uZ = vZ[0], qZ = vZ[1], zZ = ug(CZ), hZ = zZ[0], oZ = zZ[1], nZ = ug(uZ), JZ = nZ[0], cZ = nZ[1], bZ = new TN(19), AZ = 0; hZ.length > AZ; ++AZ) bZ[31 & hZ[AZ]]++;
        for (AZ = 0; JZ.length > AZ; ++AZ) bZ[31 & JZ[AZ]]++;
        for (var WZ = Kg(bZ, 7), SZ = WZ[0], LZ = WZ[1], eZ = 19; eZ > 4 && !SZ[xN[eZ - 1]]; --eZ);
        var MZ, XZ, dZ, EZ, tZ = NZ + 5 << 3,
          iZ = qg(sZ, Gg) + qg(GZ, pg) + pZ,
          HZ = qg(sZ, CZ) + qg(GZ, uZ) + pZ + 14 + 3 * eZ + qg(bZ, SZ) + (2 * bZ[16] + 3 * bZ[17] + 7 * bZ[18]);
        if (iZ >= tZ && HZ >= tZ) return zg(fZ, gZ, ZZ.subarray(rZ, rZ + NZ));
        if (Ig(fZ, gZ, 1 + (iZ > HZ)), gZ += 2, iZ > HZ) {
          MZ = sg(CZ, KZ, 0), XZ = CZ, dZ = sg(uZ, qZ, 0), EZ = uZ;
          var PZ = sg(SZ, LZ, 0);
          for (Ig(fZ, gZ, oZ - 257), Ig(fZ, gZ + 5, cZ - 1), Ig(fZ, gZ + 10, eZ - 4), gZ += 14, AZ = 0; eZ > AZ; ++AZ) Ig(fZ, gZ + 3 * AZ, SZ[xN[AZ]]);
          gZ += 3 * eZ;
          for (var UZ = [hZ, JZ], kZ = 0; 2 > kZ; ++kZ) {
            var VZ = UZ[kZ];
            for (AZ = 0; VZ.length > AZ; ++AZ) Ig(fZ, gZ, PZ[DZ = 31 & VZ[AZ]]), gZ += SZ[DZ], DZ > 15 && (Ig(fZ, gZ, VZ[AZ] >>> 5 & 127), gZ += VZ[AZ] >>> 12)
          }
        } else MZ = yg, XZ = Gg, dZ = rg, EZ = pg;
        for (AZ = 0; yZ > AZ; ++AZ)
          if (aZ[AZ] > 255) {
            var DZ;
            Cg(fZ, gZ, MZ[257 + (DZ = aZ[AZ] >>> 18 & 31)]), gZ += XZ[DZ + 257], DZ > 7 && (Ig(fZ, gZ, aZ[AZ] >>> 23 & 31), gZ += mN[DZ]);
            var YZ = 31 & aZ[AZ];
            Cg(fZ, gZ, dZ[YZ]), gZ += EZ[YZ], YZ > 3 && (Cg(fZ, gZ, aZ[AZ] >>> 5 & 8191), gZ += lN[YZ])
          } else Cg(fZ, gZ, MZ[aZ[AZ]]), gZ += XZ[aZ[AZ]];
        return Cg(fZ, gZ, MZ[256]), gZ + XZ[256]
      },
      og = new RN([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      ng = (new FN(0), function() {
        for (var ZZ = new RN(256), fZ = 0; 256 > fZ; ++fZ) {
          for (var QZ = fZ, aZ = 9; --aZ;) QZ = (1 & QZ && 3988292384) ^ QZ >>> 1;
          ZZ[fZ] = QZ
        }
        return ZZ
      }()),
      Jg = function(ZZ, fZ, QZ) {
        for (; QZ; ++fZ) ZZ[fZ] = QZ, QZ >>>= 8
      };
    const cg = !!sQ || !!aQ,
      bg = new WeakMap,
      Ag = "text/plain";
    let Wg = 0,
      Sg = !1;
    const Lg = (ZZ, fZ) => {
        const [QZ, aZ] = ZZ.split("#"), [sZ, GZ] = QZ.split("?");
        if (!GZ) return ZZ;
        const pZ = GZ.split("&").filter((ZZ => ZZ.split("=")[0] !== fZ)).join("&");
        return `${sZ}${pZ?`?${pZ}`:""}${aZ?`#${aZ}`:""}`
      },
      eg = function(ZZ, fZ) {
        let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var aZ;
        const [sZ, GZ] = ZZ.split("?"), pZ = ns({}, fZ), yZ = null !== (aZ = null == GZ ? void 0 : GZ.split("&").map((ZZ => {
          var fZ;
          const [aZ, sZ] = ZZ.split("="), GZ = QZ && null !== (fZ = pZ[aZ]) && void 0 !== fZ ? fZ : sZ;
          return delete pZ[aZ], `${aZ}=${GZ}`
        }))) && void 0 !== aZ ? aZ : [], rZ = function(ZZ) {
          let fZ, QZ, aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sZ = [];
          return Tp(ZZ, (function(ZZ, aZ) {
            WQ(ZZ) || WQ(aZ) || "undefined" === aZ || (fZ = encodeURIComponent((ZZ => ZZ instanceof File)(ZZ) ? ZZ.name : ZZ.toString()), QZ = encodeURIComponent(aZ), sZ[sZ.length] = QZ + "=" + fZ)
          })), sZ.join(aZ)
        }(pZ);
        return rZ && yZ.push(rZ), yZ.length > 0 ? `${sZ}?${yZ.join("&")}` : sZ
      },
      Mg = ZZ => {
        if (ZZ._encodedBody) return ZZ._encodedBody;
        const {
          data: fZ,
          compression: QZ
        } = ZZ;
        if (!fZ) return;
        if (QZ === JN.GZipJS) {
          const ZZ = function(ZZ, fZ) {
            void 0 === fZ && (fZ = {});
            var QZ = function() {
                var ZZ = 4294967295;
                return {
                  p(fZ) {
                    for (var QZ = ZZ, aZ = 0; fZ.length > aZ; ++aZ) QZ = ng[255 & QZ ^ fZ[aZ]] ^ QZ >>> 8;
                    ZZ = QZ
                  },
                  d: () => 4294967295 ^ ZZ
                }
              }(),
              aZ = ZZ.length;
            QZ.p(ZZ);
            var sZ, GZ, pZ, yZ, rZ = (yZ = 10 + ((sZ = fZ).filename && sZ.filename.length + 1 || 0), function(ZZ, fZ, QZ, aZ, sZ, GZ) {
                var pZ = ZZ.length,
                  yZ = new FN(aZ + pZ + 5 * (1 + Math.floor(pZ / 7e3)) + 8),
                  rZ = yZ.subarray(aZ, yZ.length - 8),
                  NZ = 0;
                if (!fZ || 8 > pZ)
                  for (var gZ = 0; pZ >= gZ; gZ += 65535) {
                    var IZ = gZ + 65535;
                    pZ > IZ ? NZ = zg(rZ, NZ, ZZ.subarray(gZ, IZ)) : (rZ[gZ] = GZ, NZ = zg(rZ, NZ, ZZ.subarray(gZ, pZ)))
                  } else {
                    for (var CZ = og[fZ - 1], KZ = CZ >>> 13, vZ = 8191 & CZ, uZ = (1 << QZ) - 1, qZ = new TN(32768), zZ = new TN(uZ + 1), hZ = Math.ceil(QZ / 3), oZ = 2 * hZ, nZ = function(fZ) {
                        return (ZZ[fZ] ^ ZZ[fZ + 1] << hZ ^ ZZ[fZ + 2] << oZ) & uZ
                      }, JZ = new RN(25e3), cZ = new TN(288), bZ = new TN(32), AZ = 0, WZ = 0, SZ = (gZ = 0, 0), LZ = 0, eZ = 0; pZ > gZ; ++gZ) {
                      var MZ = nZ(gZ),
                        XZ = 32767 & gZ,
                        dZ = zZ[MZ];
                      if (qZ[XZ] = dZ, zZ[MZ] = XZ, gZ >= LZ) {
                        var EZ = pZ - gZ;
                        if ((AZ > 7e3 || SZ > 24576) && EZ > 423) {
                          NZ = hg(ZZ, rZ, 0, JZ, cZ, bZ, WZ, SZ, eZ, gZ - eZ, NZ), SZ = AZ = WZ = 0, eZ = gZ;
                          for (var tZ = 0; 286 > tZ; ++tZ) cZ[tZ] = 0;
                          for (tZ = 0; 30 > tZ; ++tZ) bZ[tZ] = 0
                        }
                        var iZ = 2,
                          HZ = 0,
                          PZ = vZ,
                          UZ = XZ - dZ & 32767;
                        if (EZ > 2 && MZ == nZ(gZ - UZ))
                          for (var kZ = Math.min(KZ, EZ) - 1, VZ = Math.min(32767, gZ), DZ = Math.min(258, EZ); VZ >= UZ && --PZ && XZ != dZ;) {
                            if (ZZ[gZ + iZ] == ZZ[gZ + iZ - UZ]) {
                              for (var YZ = 0; DZ > YZ && ZZ[gZ + YZ] == ZZ[gZ + YZ - UZ]; ++YZ);
                              if (YZ > iZ) {
                                if (iZ = YZ, HZ = UZ, YZ > kZ) break;
                                var OZ = Math.min(UZ, YZ - 2),
                                  FZ = 0;
                                for (tZ = 0; OZ > tZ; ++tZ) {
                                  var TZ = gZ - UZ + tZ + 32768 & 32767,
                                    RZ = TZ - qZ[TZ] + 32768 & 32767;
                                  RZ > FZ && (FZ = RZ, dZ = TZ)
                                }
                              }
                            }
                            UZ += (XZ = dZ) - (dZ = qZ[XZ]) + 32768 & 32767
                          }
                        if (HZ) {
                          JZ[SZ++] = 268435456 | BN[iZ] << 18 | Zg[HZ];
                          var mZ = 31 & BN[iZ],
                            lZ = 31 & Zg[HZ];
                          WZ += mN[mZ] + lN[lZ], ++cZ[257 + mZ], ++bZ[lZ], LZ = gZ + iZ, ++AZ
                        } else JZ[SZ++] = ZZ[gZ], ++cZ[ZZ[gZ]]
                      }
                    }
                    NZ = hg(ZZ, rZ, GZ, JZ, cZ, bZ, WZ, SZ, eZ, gZ - eZ, NZ)
                  }
                return gg(yZ, 0, aZ + Ng(NZ) + 8)
              }(GZ = ZZ, null == (pZ = fZ).level ? 6 : pZ.level, null == pZ.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(GZ.length)))) : 12 + pZ.mem, yZ, 0, !0)),
              NZ = rZ.length;
            return function(ZZ, fZ) {
              var QZ = fZ.filename;
              if (ZZ[0] = 31, ZZ[1] = 139, ZZ[2] = 8, ZZ[8] = 2 > fZ.level ? 4 : 9 == fZ.level ? 2 : 0, ZZ[9] = 3, 0 != fZ.mtime && Jg(ZZ, 4, Math.floor(new Date(fZ.mtime || Date.now()) / 1e3)), QZ) {
                ZZ[3] = 8;
                for (var aZ = 0; QZ.length >= aZ; ++aZ) ZZ[aZ + 10] = QZ.charCodeAt(aZ)
              }
            }(rZ, fZ), Jg(rZ, NZ - 8, QZ.d()), Jg(rZ, NZ - 4, aZ), rZ
          }(function(ZZ) {
            var fZ = ZZ.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ZZ);
            for (var QZ = new FN(ZZ.length + (ZZ.length >>> 1)), aZ = 0, sZ = function(ZZ) {
                QZ[aZ++] = ZZ
              }, GZ = 0; fZ > GZ; ++GZ) {
              if (aZ + 5 > QZ.length) {
                var pZ = new FN(aZ + 8 + (fZ - GZ << 1));
                pZ.set(QZ), QZ = pZ
              }
              var yZ = ZZ.charCodeAt(GZ);
              128 > yZ ? sZ(yZ) : 2048 > yZ ? (sZ(192 | yZ >>> 6), sZ(128 | 63 & yZ)) : yZ > 55295 && 57344 > yZ ? (sZ(240 | (yZ = 65536 + (1047552 & yZ) | 1023 & ZZ.charCodeAt(++GZ)) >>> 18), sZ(128 | yZ >>> 12 & 63), sZ(128 | yZ >>> 6 & 63), sZ(128 | 63 & yZ)) : (sZ(224 | yZ >>> 12), sZ(128 | yZ >>> 6 & 63), sZ(128 | 63 & yZ))
            }
            return gg(QZ, 0, aZ)
          }(Yr(fZ)), {
            mtime: 0
          });
          return {
            contentType: Ag,
            body: ZZ.buffer.slice(ZZ.byteOffset, ZZ.byteOffset + ZZ.byteLength),
            estimatedSize: ZZ.byteLength
          }
        }
        if (QZ === JN.Base64) {
          const ZZ = function(ZZ) {
              return ZZ ? btoa(encodeURIComponent(ZZ).replace(/%([0-9A-F]{2})/g, ((ZZ, fZ) => String.fromCharCode(parseInt(fZ, 16))))) : ZZ
            }(Yr(fZ)),
            QZ = (ZZ => "data=" + encodeURIComponent("string" == typeof ZZ ? ZZ : Yr(ZZ)))(ZZ);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: QZ,
            estimatedSize: new Blob([QZ]).size
          }
        }
        const aZ = Yr(fZ);
        return {
          contentType: "application/json",
          body: aZ,
          estimatedSize: new Blob([aZ]).size
        }
      },
      Xg = ZZ => {
        const fZ = () => "sendBeacon" === ZZ.transport ? {
          url: eg(ZZ.url, {
            compression: JN.Base64
          }),
          encodedBody: Mg(ns(ns({}, ZZ), {}, {
            compression: JN.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Lg(ZZ.url, "compression"),
          encodedBody: Mg(ns(ns({}, ZZ), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let QZ;
        try {
          QZ = Mg(ZZ)
        } catch (QZ) {
          if (bG(ZZ.compression, Fr(ZZ.url, "compression"))) return Yp.error("Failed to gzip request body, sending uncompressed payload", QZ), fZ();
          throw QZ
        }
        return QZ && bG(ZZ.compression, Fr(ZZ.url, "compression")) && !((aZ = QZ.body) instanceof ArrayBuffer ? cG(new Uint8Array(aZ)) : ArrayBuffer.isView(aZ) && cG(new Uint8Array(aZ.buffer, aZ.byteOffset, aZ.byteLength))) ? (Sg = !0, fZ()) : {
          url: ZZ.url,
          encodedBody: QZ
        };
        var aZ
      },
      dg = ZZ => {
        try {
          return Xg(ZZ)
        } catch (GZ) {
          var fZ;
          return Yp.error(GZ), void(null === (fZ = ZZ.callback) || void 0 === fZ || fZ.call(ZZ, {
            statusCode: 0,
            error: GZ
          }))
        }
      },
      Eg = function() {
        var ZZ = TQ((function*(ZZ) {
          const fZ = yield function(ZZ) {
            return MG.apply(this, arguments)
          }(Yr(ZZ.data), GZ.DEBUG, {
            rethrow: !0
          });
          if (!fZ) return ZZ;
          const QZ = yield fZ.arrayBuffer();
          return ns(ns({}, ZZ), {}, {
            _encodedBody: {
              contentType: Ag,
              body: QZ,
              estimatedSize: QZ.byteLength
            }
          })
        }));
        return function(fZ) {
          return ZZ.apply(this, arguments)
        }
      }(),
      tg = /Failed to fetch|NetworkError|Load failed/i,
      ig = ZZ => "TypeError" === (null == ZZ ? void 0 : ZZ.name) && tg.test((null == ZZ ? void 0 : ZZ.message) || ""),
      Hg = ZZ => {
        try {
          const fZ = function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ZZ || !ZZ) return;
            const QZ = ZZ.trim(),
              aZ = /^\d+\s*,/.test(QZ) ? QZ.slice(0, QZ.indexOf(",")).trim() : QZ;
            if (/^\d+$/.test(aZ)) {
              const ZZ = 1e3 * Math.min(Number(aZ), 300);
              return ZZ > 0 ? ZZ : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(aZ)) return;
            const sZ = /^\w{3} \w{3} /.test(aZ) ? aZ + " GMT" : aZ,
              GZ = Date.parse(sZ) - fZ;
            return Number.isFinite(GZ) && GZ > 0 ? Math.min(GZ, ys) : void 0
          }(ZZ());
          return WQ(fZ) ? void 0 : Math.min(fZ, 3e4)
        } catch (ZZ) {
          return
        }
      },
      Pg = ZZ => {
        const fZ = dg(ZZ);
        if (!fZ) return;
        const QZ = new sQ;
        bg.set(QZ, !0);
        const {
          url: aZ,
          encodedBody: sZ
        } = fZ;
        QZ.open(ZZ.method || "GET", aZ, !0);
        const {
          contentType: GZ,
          body: pZ
        } = null != sZ ? sZ : {};
        Tp(ZZ.headers, (function(ZZ, fZ) {
          QZ.setRequestHeader(fZ, ZZ)
        })), GZ && QZ.setRequestHeader("Content-Type", GZ), ZZ.timeout && (QZ.timeout = ZZ.timeout), QZ.onreadystatechange = () => {
          if (4 === QZ.readyState) {
            var fZ;
            const aZ = {
              statusCode: QZ.status,
              text: QZ.responseText
            };
            if (200 === QZ.status) try {
              aZ.json = JSON.parse(QZ.responseText)
            } catch (ZZ) {}
            null === (fZ = ZZ.callback) || void 0 === fZ || fZ.call(ZZ, aZ, Hg((() => QZ.getResponseHeader("Retry-After"))))
          }
        }, QZ.send(pZ)
      },
      Ug = ZZ => {
        const fZ = dg(ZZ);
        if (!fZ) return;
        const {
          url: QZ,
          encodedBody: aZ
        } = fZ, {
          contentType: sZ,
          body: GZ,
          estimatedSize: pZ
        } = null != aZ ? aZ : {}, yZ = new Headers;
        Tp(ZZ.headers, (function(ZZ, fZ) {
          yZ.append(fZ, ZZ)
        })), sZ && yZ.append("Content-Type", sZ);
        let rZ = null,
          NZ = !1;
        if (GQ) {
          const fZ = new GQ;
          rZ = {
            signal: fZ.signal,
            timeout: setTimeout((() => {
              NZ = !0;
              try {
                fZ.abort(Is("AbortError", "PostHog request timed out" + ((QZ = ZZ.timeout) ? ` after ${QZ}ms` : "")))
              } catch (ZZ) {
                IZ(ZZ)
              }
              var QZ
            }), ZZ.timeout)
          }
        }
        let gZ = !1;
        const IZ = fZ => {
          var QZ;
          gZ || (gZ = !0, NZ && "AbortError" === (null == fZ ? void 0 : fZ.name) || ig(fZ) ? Yp.warn(fZ) : Yp.error(fZ), null === (QZ = ZZ.callback) || void 0 === QZ || QZ.call(ZZ, {
            statusCode: 0,
            error: fZ
          }))
        };
        let CZ = 0;
        const KZ = () => {
          Wg -= CZ, CZ = 0, rZ && clearTimeout(rZ.timeout)
        };
        try {
          const fZ = ns({
              method: (null == ZZ ? void 0 : ZZ.method) || "GET",
              headers: yZ,
              referrerPolicy: "strict-origin",
              body: GZ,
              signal: null == rZ ? void 0 : rZ.signal
            }, ZZ.fetchOptions),
            aZ = null != pZ ? pZ : WQ(GZ) ? 0 : void 0;
          fZ.keepalive = "POST" === fZ.method && !ZZ._keepaliveDisabled && !1 !== fZ.keepalive && fZ.body === GZ && !WQ(aZ) && aZ >= 0 && 52428.8 > Wg + aZ, fZ.keepalive && (CZ = aZ, Wg += CZ), aQ(QZ, fZ).then((fZ => fZ.text().then((QZ => {
            var aZ;
            if (gZ) return;
            const sZ = {
              statusCode: fZ.status,
              text: QZ
            };
            if (200 === fZ.status) try {
              sZ.json = JSON.parse(QZ)
            } catch (ZZ) {
              Yp.error(ZZ)
            }
            gZ = !0, KZ(), null === (aZ = ZZ.callback) || void 0 === aZ || aZ.call(ZZ, sZ, Hg((() => fZ.headers.get("Retry-After"))))
          })))).catch((ZZ => {
            KZ(), IZ(ZZ)
          })).finally(KZ)
        } catch (ZZ) {
          KZ(), IZ(ZZ)
        }
      },
      kg = ZZ => {
        try {
          var fZ;
          const {
            url: QZ,
            encodedBody: aZ
          } = Xg(ZZ), {
            contentType: sZ,
            body: GZ,
            estimatedSize: pZ
          } = null != aZ ? aZ : {};
          if (!GZ) return;
          const yZ = GZ instanceof Blob ? GZ : new Blob([GZ], {
            type: sZ
          });
          if (ZQ.sendBeacon(QZ, yZ)) return;
          const rZ = JQ(ZZ.data) ? ZZ.data : null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.batch;
          if (JQ(rZ) && rZ.length > 1 && (null != pZ ? pZ : 0) > 16384) {
            const fZ = Math.ceil(rZ.length / 2),
              QZ = fZ => JQ(ZZ.data) ? fZ : ns(ns({}, ZZ.data), {}, {
                batch: fZ
              });
            return kg(ns(ns({}, ZZ), {}, {
              data: QZ(rZ.slice(0, fZ))
            })), void kg(ns(ns({}, ZZ), {}, {
              data: QZ(rZ.slice(fZ))
            }))
          }
          Yp.warn(`Beacon of ~${null!=pZ?pZ:0} bytes was rejected by the browser, falling back to ${aQ?"fetch":"XHR"}`), aQ ? Ug(ns(ns({}, ZZ), {}, {
            _keepaliveDisabled: !0
          })) : Pg(ZZ)
        } catch (ZZ) {
          Yp.warn("Beacon send failed", ZZ)
        }
      },
      Vg = (ZZ, fZ, QZ, aZ) => {
        const sZ = "query" === aZ ? "POST" === fZ ? "sent_at" : "_" : void 0;
        return eg(QZ === JN.GZipJS ? Lg(ZZ, "compression") : ZZ, ns(ns({}, sZ ? {
          [sZ]: Date.now().toString()
        } : {}), QZ === JN.GZipJS ? {} : {
          compression: QZ
        }))
      },
      Dg = (() => {
        const ZZ = [];
        return aQ && ZZ.push({
          transport: "fetch",
          method: Ug
        }), sQ && ZZ.push({
          transport: "XHR",
          method: Pg
        }), (null == ZQ ? void 0 : ZQ.sendBeacon) && ZZ.push({
          transport: "sendBeacon",
          method: kg
        }), ZZ
      })();
    let Yg = !cg && -1 === (null == yQ ? void 0 : yQ.indexOf("MSIE")) && -1 === (null == yQ ? void 0 : yQ.indexOf("Mozilla"));

    function Og(ZZ, fZ, QZ) {
      var aZ, sZ, GZ;
      QZ && (fZ = ns(ns({}, fZ), {}, {
        callback: ZZ => QZ(ZZ)
      })), ZZ.__loaded ? Yg ? ZZ.__request_queue.push(fZ) : ZZ.rateLimiter.isServerRateLimited(fZ.batchKey) ? fZ.fireCallbackOnDrop && (null === (sZ = fZ.callback) || void 0 === sZ || sZ.call(fZ, {
        statusCode: 429
      })) : (fZ.transport = fZ.transport || ZZ.config.api_transport, fZ.headers = ns(ns({}, ZZ.config.request_headers), fZ.headers), fZ.compression = "best-available" === fZ.compression ? null !== (aZ = ZZ.compression) && void 0 !== aZ ? aZ : fZ.compressionFallback : fZ.compression, (WQ(ZZ.config.disable_beacon) ? ZZ.config.__preview_disable_beacon : ZZ.config.disable_beacon) && (fZ.disableTransport = ["sendBeacon"]), fZ.fetchOptions = fZ.fetchOptions || ZZ.config.fetch_options, ((ZZ, fZ) => {
        var QZ, aZ, sZ;
        const GZ = ns(ns({}, ZZ), {}, {
          callback: null != fZ ? fZ : fZ => {
            var QZ;
            return null === (QZ = ZZ.callback) || void 0 === QZ ? void 0 : QZ.call(ZZ, fZ)
          }
        });
        GZ.timeout = GZ.timeout || 6e4;
        const pZ = null !== (QZ = GZ.transport) && void 0 !== QZ ? QZ : "fetch";
        "sendBeacon" === pZ && WQ(GZ.compression) && GZ.data && (GZ.compression = JN.Base64), "POST" === GZ.method && GZ.data && ("capture-body" === GZ.timestampMode ? GZ.data = (ZZ => {
          var fZ, QZ;
          const aZ = (JQ(ZZ) ? ZZ : [ZZ]).map((ZZ => ns(ns({}, ZZ), ZZ.timestamp instanceof Date && !isNaN(ZZ.timestamp.getTime()) ? {
              timestamp: ZZ.timestamp.toISOString()
            } : {}))),
            sZ = aZ[0];
          return {
            api_key: null !== (fZ = null == sZ || null === (QZ = sZ.properties) || void 0 === QZ ? void 0 : QZ.token) && void 0 !== fZ ? fZ : null == sZ ? void 0 : sZ.token,
            batch: aZ,
            sent_at: (new Date).toISOString()
          }
        })(GZ.data) : "body" === GZ.timestampMode && (GZ.data = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return JQ(ZZ) ? ZZ.map((ZZ => ns(ns({}, ZZ), {}, {
            sent_at: fZ
          }))) : ns(ns({}, ZZ), {}, {
            sent_at: fZ
          })
        }(GZ.data))), GZ.url = Vg(GZ.url, GZ.method, GZ.compression, GZ.timestampMode);
        const yZ = Dg.filter((ZZ => !GZ.disableTransport || !ZZ.transport || !GZ.disableTransport.includes(ZZ.transport))),
          rZ = null !== (aZ = null === (sZ = function(ZZ, fZ) {
            for (let QZ = 0; ZZ.length > QZ; QZ++)
              if (fZ(ZZ[QZ])) return ZZ[QZ]
          }(yZ, (ZZ => ZZ.transport === pZ))) || void 0 === sZ ? void 0 : sZ.method) && void 0 !== aZ ? aZ : yZ[0].method;
        if (!rZ) throw new Error("No available transport method");
        const NZ = ZZ => {
          try {
            rZ(ZZ)
          } catch (ZZ) {
            var fZ;
            ig(ZZ) ? Yp.warn(ZZ) : Yp.error(ZZ), null === (fZ = GZ.callback) || void 0 === fZ || fZ.call(GZ, {
              statusCode: 0,
              error: ZZ
            })
          }
        };
        "sendBeacon" !== pZ && !GZ.preferSyncCompression && GZ.data && GZ.compression === JN.GZipJS && pQ && "undefined" != typeof Promise && !Sg ? Eg(GZ).then((ZZ => {
          NZ(ZZ)
        })).catch((fZ => {
          if (AG(fZ)) return Sg = !0, void NZ(ns(ns({}, GZ), {}, {
            compression: void 0,
            url: Vg(ZZ.url, ZZ.method, void 0, ZZ.timestampMode)
          }));
          (ZZ => {
            if (!ZZ || "object" != typeof ZZ) return !1;
            const fZ = "name" in ZZ ? String(ZZ.name) : "";
            return AG(ZZ) || fZ === JG
          })(fZ) && (Sg = !0), NZ(GZ)
        })) : NZ(GZ)
      })(fZ, ((aZ, sZ) => {
        var GZ, pZ, yZ;
        ZZ.rateLimiter.checkForLimiting(aZ), 400 > aZ.statusCode || null === (GZ = (pZ = ZZ.config).on_request_error) || void 0 === GZ || GZ.call(pZ, aZ), QZ ? QZ(aZ, sZ) : null === (yZ = fZ.callback) || void 0 === yZ || yZ.call(fZ, aZ)
      }))) : fZ.fireCallbackOnDrop && (null === (GZ = fZ.callback) || void 0 === GZ || GZ.call(fZ, {
        statusCode: 0
      }))
    }
    var Fg = class {
      constructor(ZZ, fZ) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = xQ((null == fZ ? void 0 : fZ.flush_interval_ms) || 3e3, 250, 5e3, Yp.createLogger("flush interval"), 3e3), this._sendRequest = ZZ
      }
      enqueue(ZZ) {
        this._queue.push(ZZ), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ZZ = this._queue.length > 0 ? this._formatQueue() : {},
          fZ = Object.values(ZZ);
        [...fZ.filter((ZZ => 0 === ZZ.url.indexOf("/e"))), ...fZ.filter((ZZ => 0 !== ZZ.url.indexOf("/e")))].map((ZZ => {
          this._sendRequestSafely(ns(ns({}, ZZ), {}, {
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
          const ZZ = this._formatQueue();
          for (const fZ in ZZ) this._sendRequestSafely(ZZ[fZ])
        }
      }
      _sendRequestSafely(ZZ, fZ) {
        try {
          this._sendRequest(ZZ, fZ)
        } catch (ZZ) {
          Yp.error(ZZ)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ZZ = {},
          fZ = {};
        Tp(this._queue, (QZ => {
          var aZ;
          const sZ = QZ,
            GZ = ((sZ ? sZ.batchKey : null) || sZ.url) + (sZ.batchGroup ? `:${sZ.batchGroup}` : "");
          WQ(ZZ[GZ]) && (ZZ[GZ] = ns(ns({}, sZ), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), fZ[GZ] = []), null === (aZ = ZZ[GZ].data) || void 0 === aZ || aZ.push(sZ.data), sZ.callback && fZ[GZ].push(sZ.callback)
        }));
        for (const QZ in fZ) {
          const aZ = fZ[QZ];
          aZ.length && (ZZ[QZ].callback = ZZ => {
            for (const fZ of aZ) fZ(ZZ)
          })
        }
        return this._queue = [], ZZ
      }
    };
    const Tg = ["retriesPerformedSoFar"];
    var Rg = class {
        constructor(ZZ) {
          this._instance = ZZ, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!WQ(jf) && "onLine" in jf.navigator) {
            if (this._areWeOnline = jf.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Zy(jf, "online", this._onlineListener), Zy(jf, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ZZ, fZ) {
          let {
            retriesPerformedSoFar: QZ
          } = ZZ, aZ = XG(ZZ, Tg);
          dQ(QZ) && (aZ.url = eg(aZ.url, {
            retry_count: QZ
          })), Og(this._instance, fZ ? ns(ns({}, aZ), {}, {
            transport: fZ
          }) : aZ, ((ZZ, fZ) => {
            var sZ;
            if (200 !== ZZ.statusCode && (400 > ZZ.statusCode || ZZ.statusCode >= 500)) {
              if ((0 === ZZ.statusCode ? 3 : 10) > (null != QZ ? QZ : 0)) return void this._enqueue(ns({
                retriesPerformedSoFar: QZ
              }, aZ), fZ);
              0 === ZZ.statusCode && Yp.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=QZ?QZ:0} retries.`)
            }
            null === (sZ = aZ.callback) || void 0 === sZ || sZ.call(aZ, ZZ)
          }))
        }
        _enqueue(ZZ, fZ) {
          const QZ = ZZ.retriesPerformedSoFar || 0;
          ZZ.retriesPerformedSoFar = QZ + 1;
          const aZ = Math.max(function(ZZ) {
              const fZ = 3e3 * Math.pow(2, ZZ),
                QZ = fZ / 2,
                aZ = Math.min(18e5, fZ),
                sZ = (Math.random() - .5) * (aZ - QZ);
              return Math.ceil(aZ + sZ)
            }(QZ), null != fZ ? fZ : 0),
            sZ = Date.now() + aZ;
          this._queue.push({
            retryAt: sZ,
            requestOptions: ZZ
          });
          let GZ = `Enqueued failed request for retry in ${aZ}`;
          navigator.onLine || (GZ += " (Browser is offline)"), Yp.warn(GZ), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ZZ = Date.now(),
            fZ = [],
            QZ = this._queue.filter((QZ => ZZ > QZ.retryAt || (fZ.push(QZ), !1)));
          if (this._queue = fZ, QZ.length > 0)
            for (const {
                requestOptions: aZ
              }
              of QZ) this.retriableRequest(aZ)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, WQ(jf) || (this._onlineListener && (jf.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (jf.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ZZ
            }
            of this._queue) try {
            this._instance._send_request(ns(ns({}, ZZ), {}, {
              callback: JQ(ZZ.data) ? void 0 : ZZ.callback,
              transport: "sendBeacon"
            }))
          } catch (aZ) {
            Yp.error(aZ)
          }
          this._queue = []
        }
      },
      mg = class {
        constructor(ZZ) {
          this._instance = ZZ, this._updateScrollData = () => {
            var ZZ, fZ, QZ, aZ;
            this._context || (this._context = {});
            const sZ = this.scrollElement(),
              GZ = this.scrollY(),
              pZ = sZ ? Math.max(0, sZ.scrollHeight - sZ.clientHeight) : 0,
              yZ = GZ + ((null == sZ ? void 0 : sZ.clientHeight) || 0),
              rZ = (null == sZ ? void 0 : sZ.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(GZ), this._context.maxScrollY = Math.max(GZ, null !== (ZZ = this._context.maxScrollY) && void 0 !== ZZ ? ZZ : 0), this._context.maxScrollHeight = Math.max(pZ, null !== (fZ = this._context.maxScrollHeight) && void 0 !== fZ ? fZ : 0), this._context.lastContentY = yZ, this._context.maxContentY = Math.max(yZ, null !== (QZ = this._context.maxContentY) && void 0 !== QZ ? QZ : 0), this._context.maxContentHeight = Math.max(rZ, null !== (aZ = this._context.maxContentHeight) && void 0 !== aZ ? aZ : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const ZZ = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), ZZ
        }
        startMeasuringScrollPosition() {
          Zy(jf, "scroll", this._updateScrollData, {
            capture: !0
          }), Zy(jf, "scrollend", this._updateScrollData, {
            capture: !0
          }), Zy(jf, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ZZ;
          if (!this._scrollRoot) return null == jf || null === (ZZ = jf.document) || void 0 === ZZ ? void 0 : ZZ.documentElement;
          {
            const ZZ = JQ(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const QZ of ZZ) {
              var fZ;
              const ZZ = null == jf || null === (fZ = jf.document) || void 0 === fZ ? void 0 : fZ.querySelector(QZ);
              if (ZZ) return ZZ
            }
          }
        }
        _scrollPosition(ZZ) {
          var fZ, QZ;
          const aZ = "y" === ZZ ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ZZ = this.scrollElement();
            return ZZ && ZZ[aZ] || 0
          }
          return jf ? "y" === ZZ ? jf.scrollY || jf.pageYOffset || (null === (fZ = jf.document) || void 0 === fZ || null === (fZ = fZ.documentElement) || void 0 === fZ ? void 0 : fZ.scrollTop) || 0 : jf.scrollX || jf.pageXOffset || (null === (QZ = jf.document) || void 0 === QZ || null === (QZ = QZ.documentElement) || void 0 === QZ ? void 0 : QZ.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const lg = ZZ => GN(null == ZZ ? void 0 : ZZ.config.mask_personal_data_properties, null == ZZ ? void 0 : ZZ.config.custom_personal_data_properties, null == ZZ ? void 0 : ZZ.config.disable_capture_url_hashes);
    var xg = class {
        constructor(ZZ, fZ, QZ, aZ) {
          this._onSessionIdCallback = ZZ => {
            const fZ = this._getStored();
            if (fZ && fZ.sessionId === ZZ) return;
            const QZ = {
              sessionId: ZZ,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [of]: QZ
            })
          }, this._instance = ZZ, this._sessionIdManager = fZ, this._persistence = QZ, this._sessionSourceParamGenerator = aZ || lg, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[of]
        }
        getSetOnceProps() {
          var ZZ;
          const fZ = null === (ZZ = this._getStored()) || void 0 === ZZ ? void 0 : ZZ.props;
          return fZ ? "r" in fZ ? pN(fZ, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: fZ.referringDomain,
            $pathname: fZ.initialPathName,
            utm_source: fZ.utm_source,
            utm_campaign: fZ.utm_campaign,
            utm_medium: fZ.utm_medium,
            utm_content: fZ.utm_content,
            utm_term: fZ.utm_term
          } : {}
        }
        getSessionProps() {
          const ZZ = {};
          return Tp(xp(this.getSetOnceProps()), ((fZ, QZ) => {
            "$current_url" === QZ && (QZ = "url"), ZZ[`$session_entry_${qQ(QZ)}`] = fZ
          })), ZZ
        }
      },
      wg = class {
        on(ZZ, fZ) {
          return this._events[ZZ] || (this._events[ZZ] = []), this._events[ZZ].push(fZ), () => {
            this._events[ZZ] = this._events[ZZ].filter((ZZ => ZZ !== fZ))
          }
        }
        emit(ZZ, fZ) {
          for (const QZ of this._events[ZZ] || []) QZ(fZ);
          for (const QZ of this._events["*"] || []) QZ(ZZ, fZ)
        }
        constructor() {
          this._events = {}
        }
      };
    const jg = Op("[SessionId]"),
      Bg = 864e5;
    var ZI = class {
      on(ZZ, fZ) {
        return this._eventEmitter.on(ZZ, fZ)
      }
      constructor(ZZ, fZ, QZ) {
        var aZ;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new wg, this._sessionHasBeenIdleTooLong = (ZZ, fZ) => !(!dQ(ZZ) || !dQ(fZ)) && Math.abs(ZZ - fZ) > this.sessionTimeoutMs, !ZZ.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ZZ.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ZZ.config, this._persistence = ZZ.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = fZ || ry, this._windowIdGenerator = QZ || ry;
        const sZ = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * xQ(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, jg.createLogger("session_idle_timeout_seconds"), 1800), ZZ.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + sZ + "_window_id", this._primary_window_exists_storage_key = "ph_" + sZ + "_primary_window_exists", this._canUseSessionStorage()) {
          const ZZ = My._parse(this._window_id_storage_key),
            fZ = My._parse(this._primary_window_exists_storage_key);
          ZZ && !fZ ? this._windowId = ZZ : My._remove(this._window_id_storage_key), My._set(this._primary_window_exists_storage_key, !0)
        }(null === (aZ = this._config.bootstrap) || void 0 === aZ ? void 0 : aZ.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ZZ) {
        return WQ(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ZZ), this._sessionId && ZZ(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((fZ => fZ !== ZZ))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && My._is_supported()
      }
      _setWindowId(ZZ) {
        ZZ !== this._windowId && (this._windowId = ZZ, this._canUseSessionStorage() && My._set(this._window_id_storage_key, ZZ))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? My._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ZZ) {
        const fZ = this._lastPersistedActivityTimestamp;
        return !eQ(fZ) && !eQ(ZZ) && 5e3 > Math.abs(ZZ - fZ)
      }
      _setSessionId(ZZ, fZ, QZ) {
        const aZ = fZ !== this._sessionActivityTimestamp,
          sZ = !(ZZ !== this._sessionId || QZ !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = QZ, this._sessionActivityTimestamp = fZ, this._sessionId = ZZ, sZ && !aZ || sZ && this._isActivityChangeBelowGranularity(fZ) || (this._lastPersistedActivityTimestamp = fZ, this._persistence.register({
          [jZ]: [fZ, ZZ, QZ]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ZZ;
        const fZ = null === (ZZ = this._config) || void 0 === ZZ ? void 0 : ZZ.persistence_save_debounce_ms;
        return dQ(fZ) && fZ > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(jZ) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ZZ;
        if (eQ(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, fZ, QZ] = this._getSessionId();
        fZ === this._sessionId && QZ === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [jZ]: [this._sessionActivityTimestamp, null !== (ZZ = this._sessionId) && void 0 !== ZZ ? ZZ : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ZZ] = this._getSessionId(), fZ = dQ(ZZ) ? ZZ : 0, QZ = dQ(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(fZ, QZ)
      }
      _isSessionIdleAfterCrossTabRefresh(ZZ) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ZZ, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ZZ = this._persistence.props[jZ];
        return JQ(ZZ) && 2 === ZZ.length && ZZ.push(ZZ[0]), ZZ || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const QZ = (ZZ => {
              const fZ = ZZ.replace(/-/g, "");
              if (32 !== fZ.length) throw new Error("Not a valid UUID");
              if ("7" !== fZ[12]) throw new Error("Not a UUIDv7");
              return parseInt(fZ.substring(0, 12), 16)
            })(ZZ);
            return QZ > fZ + 6e4 ? void jg.error("Bootstrap sessionID cannot be in the future") : QZ
          } catch (ZZ) {
            return void jg.error("Invalid sessionID in bootstrap", ZZ)
          }
        }(ZZ);
        return !WQ(QZ) && (fZ ? this._pendingBootstrapSession = {
          sessionId: ZZ,
          sessionStartTimestamp: QZ
        } : this._setSessionId(ZZ, (new Date).getTime(), QZ), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && jf && (jf.removeEventListener(Rf, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && My._remove(this._primary_window_exists_storage_key)
        }, Zy(jf, Rf, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const aZ = fZ || (new Date).getTime(),
          sZ = this._sessionId;
        if (QZ) this._lastCookieSyncTimestamp = aZ;
        else if (eQ(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > aZ || aZ - this._lastCookieSyncTimestamp >= 1e3) {
          var GZ, pZ;
          null === (GZ = (pZ = this._persistence).syncCookieProperties) || void 0 === GZ || GZ.call(pZ), this._lastCookieSyncTimestamp = aZ
        }
        let [, yZ, rZ] = this._getSessionId();
        const NZ = !WQ(sZ) && yZ !== sZ,
          gZ = this._freshestActivityTimestamp();
        let IZ = this._getWindowId();
        const CZ = this._pendingBootstrapSession,
          KZ = !!CZ && (CZ.sessionStartTimestamp > aZ + 6e4 || aZ - CZ.sessionStartTimestamp > Bg),
          vZ = CZ ? KZ : dQ(rZ) && Math.abs(aZ - rZ) > Bg;
        let uZ = !1,
          qZ = NZ,
          zZ = !yZ || !!CZ;
        const hZ = yZ;
        let oZ = !zZ && !ZZ && this._sessionHasBeenIdleTooLong(aZ, gZ);
        if (oZ && (oZ = this._isSessionIdleAfterCrossTabRefresh(aZ), oZ || jg.info("cross-tab refresh kept the session alive", {
            sessionId: yZ
          }), [, yZ, rZ] = this._getSessionId(), oZ || (zZ = !yZ || !!CZ)), zZ || oZ || vZ) {
          qZ = !1;
          const ZZ = CZ && !KZ;
          yZ = ZZ ? CZ.sessionId : this._sessionIdGenerator(), IZ = this._windowIdGenerator(), jg.info("new session ID assigned", {
            sessionId: yZ,
            windowId: IZ,
            bootstrapped: !!ZZ,
            changeReason: {
              noSessionId: zZ,
              activityTimeout: oZ,
              sessionPastMaximumLength: vZ
            }
          }), rZ = ZZ ? CZ.sessionStartTimestamp : aZ, this._pendingBootstrapSession = void 0, uZ = !0
        } else IZ || (IZ = this._windowIdGenerator(), uZ = !0), qZ = qZ || yZ !== hZ, qZ && (jg.info("adopted cross-tab session id", {
          sessionId: yZ,
          windowId: IZ
        }), uZ = !0);
        const nZ = dQ(gZ) && ZZ && !vZ ? gZ : aZ,
          JZ = dQ(rZ) ? rZ : (new Date).getTime();
        this._setWindowId(IZ), this._setSessionId(yZ, nZ, JZ), ZZ || this._resetIdleTimer();
        const cZ = {
          noSessionId: zZ,
          activityTimeout: oZ,
          sessionPastMaximumLength: vZ,
          crossTabAdoption: qZ
        };
        return uZ && this._sessionIdChangedHandlers.forEach((ZZ => ZZ(yZ, IZ, cZ))), {
          sessionId: yZ,
          windowId: IZ,
          sessionStartTimestamp: JZ,
          changeReason: uZ ? cZ : void 0,
          lastActivityTimestamp: gZ
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const ZZ = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: ZZ
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const fI = function(ZZ, fZ) {
      if (!ZZ) return !1;
      const QZ = ZZ.userAgent;
      if (QZ && lQ(QZ, fZ)) return !0;
      try {
        const QZ = null == ZZ ? void 0 : ZZ.userAgentData;
        if ((null == QZ ? void 0 : QZ.brands) && QZ.brands.some((ZZ => lQ(null == ZZ ? void 0 : ZZ.brand, fZ)))) return !0
      } catch (ZZ) {}
      return !!ZZ.webdriver
    };

    function QI() {
      return (QI = TQ((function*() {
        const ZZ = null == ZQ ? void 0 : ZQ.userAgentData;
        if (null == ZZ ? void 0 : ZZ.getHighEntropyValues) try {
          const fZ = yield ZZ.getHighEntropyValues(["model"]), QZ = null == fZ ? void 0 : fZ.model;
          return SQ(QZ) && QZ.length > 0 ? QZ : void 0
        } catch (ZZ) {
          return void Yp.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ZZ)
        }
      }))).apply(this, arguments)
    }

    function aI(ZZ, fZ) {
      let QZ = `$survey_${fZ}/${ZZ.id}`;
      return ZZ.current_iteration && ZZ.current_iteration > 0 && (QZ = `$survey_${fZ}/${ZZ.id}/${ZZ.current_iteration}`), QZ
    }

    function sI(ZZ) {
      var fZ;
      return !!(null === (fZ = ZZ.conditions) || void 0 === fZ || null === (fZ = fZ.events) || void 0 === fZ || null === (fZ = fZ.values) || void 0 === fZ ? void 0 : fZ.length)
    }
    const GI = (ZZ, fZ) => {
        if (!(ZZ => {
            try {
              new RegExp(ZZ)
            } catch (ZZ) {
              return !1
            }
            return !0
          })(fZ)) return !1;
        try {
          return new RegExp(fZ).test(ZZ)
        } catch (ZZ) {
          return !1
        }
      },
      pI = ZZ => ZZ.toLowerCase(),
      yI = {
        exact: (ZZ, fZ) => fZ.some((fZ => ZZ.some((ZZ => fZ === ZZ)))),
        is_not: (ZZ, fZ) => fZ.every((fZ => ZZ.every((ZZ => fZ !== ZZ)))),
        regex: (ZZ, fZ) => fZ.some((fZ => ZZ.some((ZZ => GI(fZ, ZZ))))),
        not_regex: (ZZ, fZ) => fZ.every((fZ => ZZ.every((ZZ => !GI(fZ, ZZ))))),
        icontains: (ZZ, fZ) => fZ.map(pI).some((fZ => ZZ.map(pI).some((ZZ => fZ.includes(ZZ))))),
        not_icontains: (ZZ, fZ) => fZ.map(pI).every((fZ => ZZ.map(pI).every((ZZ => !fZ.includes(ZZ))))),
        gt: (ZZ, fZ) => fZ.some((fZ => {
          const QZ = parseFloat(fZ);
          return !isNaN(QZ) && ZZ.some((ZZ => QZ > parseFloat(ZZ)))
        })),
        lt: (ZZ, fZ) => fZ.some((fZ => {
          const QZ = parseFloat(fZ);
          return !isNaN(QZ) && ZZ.some((ZZ => QZ < parseFloat(ZZ)))
        }))
      };

    function rI(ZZ, fZ) {
      return !ZZ || Object.entries(ZZ).every((ZZ => {
        let [QZ, aZ] = ZZ;
        const sZ = null == fZ ? void 0 : fZ[QZ];
        if (null == sZ) return !1;
        const GZ = yI[aZ.operator];
        return !!GZ && GZ(aZ.values.map(String), [String(sZ)])
      }))
    }

    function NI(ZZ, fZ, QZ) {
      return Yr({
        distinct_id: ZZ,
        userPropertiesToSet: fZ,
        userPropertiesToSetOnce: QZ
      })
    }
    const gI = "custom",
      II = "i.posthog.com",
      CI = /^\/static\//,
      KI = ["/s/", "/e/", "/i/"];
    var vI = class {
      constructor(ZZ) {
        this._regionCache = {}, this.instance = ZZ
      }
      get apiHost() {
        const ZZ = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === ZZ ? "https://us.i.posthog.com" : ZZ
      }
      get flagsApiHost() {
        const ZZ = this.instance.config.flags_api_host;
        return ZZ ? ZZ.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var ZZ;
        let fZ = null === (ZZ = this.instance.config.ui_host) || void 0 === ZZ ? void 0 : ZZ.replace(/\/$/, "");
        return fZ || (fZ = this.apiHost.replace(`.${II}`, ".posthog.com")), "https://app.posthog.com" === fZ ? "https://us.posthog.com" : fZ
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : gI), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ZZ) {
        if (!CI.test(ZZ)) return;
        const fZ = this.instance.config.asset_host;
        return "string" == typeof fZ && fZ.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ZZ) {
        const fZ = Or(ZZ);
        return fZ ? fZ.protocol + "//" + fZ.host + fZ.pathname : void 0
      }
      _prepareEndpoint(ZZ, fZ, QZ) {
        if ("ui" === ZZ) return QZ;
        let aZ = QZ;
        const sZ = this.instance.config.rewriteRequestPath;
        if (sZ) {
          var GZ;
          const ZZ = (null === (GZ = Or(QZ)) || void 0 === GZ ? void 0 : GZ.href) || QZ;
          aZ = sZ(new URL(ZZ)).toString()
        }
        if (sZ && "api" === ZZ && KI.some((ZZ => 0 === fZ.indexOf(ZZ)))) {
          const ZZ = this._urlKey(aZ);
          if (ZZ) {
            const fZ = this.apiHost;
            let QZ = this._ingestionEndpoints;
            (null == QZ ? void 0 : QZ.apiHost) === fZ && QZ.rewriteRequestPath === sZ || (QZ = {
              apiHost: fZ,
              rewriteRequestPath: sZ,
              urls: new Set
            }, this._ingestionEndpoints = QZ), QZ.urls.add(ZZ)
          }
        }
        return aZ
      }
      isIngestionEndpoint(ZZ) {
        const fZ = this._ingestionEndpoints,
          QZ = this._urlKey(ZZ);
        return (null == fZ ? void 0 : fZ.apiHost) === this.apiHost && fZ.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!QZ && fZ.urls.has(QZ)
      }
      endpointFor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (fZ && (fZ = "/" === fZ[0] ? fZ : `/${fZ}`), "ui" === ZZ) return this._prepareEndpoint(ZZ, fZ, this.uiHost + fZ);
        if ("flags" === ZZ) return this._prepareEndpoint(ZZ, fZ, this.flagsApiHost + fZ);
        if ("assets" === ZZ) {
          const QZ = this._staticAssetHostOverride(fZ);
          if (QZ) return this._prepareEndpoint(ZZ, fZ, `${QZ}${fZ}`)
        }
        if (this.region === gI) return this._prepareEndpoint(ZZ, fZ, this.apiHost + fZ);
        const QZ = II + fZ;
        switch (ZZ) {
          case "assets":
            return this._prepareEndpoint(ZZ, fZ, `https://${this.region}-assets.${QZ}`);
          case "api":
            return this._prepareEndpoint(ZZ, fZ, `https://${this.region}.${QZ}`)
        }
      }
    };
    const uI = Op("[Surveys]"),
      qI = ZZ => {
        try {
          const fZ = (ZZ => ((ZZ, fZ) => `seenSurvey_${function(ZZ){return ZZ.current_iteration&&ZZ.current_iteration>0?`${ZZ.id}_${ZZ.current_iteration}`:ZZ.id}(fZ)}`)(0, ZZ))(ZZ);
          if (localStorage.getItem(fZ)) return;
          localStorage.setItem(fZ, "true")
        } catch (ZZ) {
          uI.error("Failed to persist survey seen state", ZZ)
        }
      },
      zI = [AN, SN, WN],
      hI = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: tN
      },
      oI = Op("[PostHog ExternalIntegrations]"),
      nI = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var JI = class {
      constructor(ZZ) {
        this._instance = ZZ
      }
      _loadScript(ZZ, fZ) {
        var QZ, aZ;
        null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (aZ = QZ.loadExternalDependency) || void 0 === aZ || aZ.call(QZ, this._instance, ZZ, (ZZ => {
          if (ZZ) return oI.error("failed to load script", ZZ);
          fZ()
        }))
      }
      startIfEnabledOrStop() {
        var ZZ;
        for (const [sZ, GZ] of Object.entries(null !== (ZZ = this._instance.config.integrations) && void 0 !== ZZ ? ZZ : {})) {
          var fZ, QZ, aZ;
          GZ && !(null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ || null === (fZ = fZ.integrations) || void 0 === fZ ? void 0 : fZ[sZ]) && this._loadScript(nI[sZ], (() => {
            var ZZ;
            null === (ZZ = NQ.__PosthogExtensions__) || void 0 === ZZ || null === (ZZ = ZZ.integrations) || void 0 === ZZ || null === (ZZ = ZZ[sZ]) || void 0 === ZZ || ZZ.start(this._instance)
          })), !GZ && (null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (QZ = QZ.integrations) || void 0 === QZ ? void 0 : QZ[sZ]) && (null === (aZ = NQ.__PosthogExtensions__) || void 0 === aZ || null === (aZ = aZ.integrations) || void 0 === aZ || null === (aZ = aZ[sZ]) || void 0 === aZ || aZ.stop())
        }
      }
    };
    const cI = "autocapture",
      bI = "featureFlags",
      AI = "logs",
      WI = "surveys";
    var SI = class {
        constructor(ZZ) {
          this._instance = ZZ
        }
        initialize() {}
        get(ZZ) {
          const fZ = this._instance.persistence;
          if ("string" == typeof ZZ) return null == fZ ? void 0 : fZ.get_property(ZZ);
          const QZ = {};
          for (const aZ of ZZ) {
            const ZZ = null == fZ ? void 0 : fZ.get_property(aZ);
            WQ(ZZ) || (QZ[aZ] = ZZ)
          }
          return QZ
        }
        set(ZZ, fZ) {
          var QZ;
          null === (QZ = this._instance.persistence) || void 0 === QZ || QZ.register("string" == typeof ZZ ? {
            [ZZ]: fZ
          } : ZZ)
        }
        remove(ZZ) {
          var fZ;
          null === (fZ = this._instance.persistence) || void 0 === fZ || fZ.unregister(ZZ)
        }
      },
      LI = class {
        constructor(ZZ) {
          this.instance = ZZ, this._logger = Yp, this.kv = new SI(ZZ), this.onEvent = ZZ => HN(this.instance._addCaptureHook(((fZ, QZ) => {
            if (QZ) try {
              ZZ({
                event: fZ,
                properties: QZ.properties
              })
            } catch (ZZ) {
              this._logger.error("Browser extension event listener failed", ZZ)
            }
          }))), this.onRemoteConfig = ZZ => {
            const fZ = fZ => {
                try {
                  ZZ(fZ)
                } catch (ZZ) {
                  this._logger.error("Browser extension remote config listener failed", ZZ)
                }
              },
              QZ = this.instance._internalEventEmitter.on("extensionsRemoteConfig", fZ);
            return this.instance._lastRemoteConfig && fZ(this.instance._lastRemoteConfig), HN(QZ)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var ZZ;
          return null !== (ZZ = this.instance.get_property("$device_id")) && void 0 !== ZZ ? ZZ : this.distinctId
        }
        get deviceId() {
          const ZZ = this.instance.get_property(AZ);
          return "string" == typeof ZZ ? ZZ : void 0
        }
        get library() {
          return {
            name: GZ.LIB_NAME,
            version: GZ.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = this.instance.persistence) || void 0 === fZ ? void 0 : fZ.get_initial_props()) && void 0 !== ZZ ? ZZ : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ZZ, fZ, QZ, aZ, sZ;
            const GZ = null === (ZZ = this.instance.sessionManager) || void 0 === ZZ ? void 0 : ZZ.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (fZ = null == GZ ? void 0 : GZ.sessionId) && void 0 !== fZ ? fZ : "",
              windowId: null !== (QZ = null == GZ ? void 0 : GZ.windowId) && void 0 !== QZ ? QZ : "",
              sessionStartTimestamp: null !== (aZ = null == GZ ? void 0 : GZ.sessionStartTimestamp) && void 0 !== aZ ? aZ : 0,
              lastActivityTimestamp: null !== (sZ = null == GZ ? void 0 : GZ.lastActivityTimestamp) && void 0 !== sZ ? sZ : 0
            }
          } catch (ZZ) {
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
          return cQ(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ZZ) {
          let fZ;
          switch (ZZ) {
            case bI:
            case "featureFlagsCommon":
              fZ = this.instance.featureFlags;
              break;
            case AI:
              fZ = this.instance.logs;
              break;
            case WI:
              fZ = this.instance.surveys;
              break;
            case cI:
              fZ = this.instance.autocapture
          }
          return fZ
        }
        capture(ZZ, fZ, QZ) {
          QZ ? this.instance.capture(ZZ, fZ, {
            timestamp: QZ.timestamp,
            uuid: QZ.uuid,
            $set: QZ.set,
            $set_once: QZ.setOnce
          }) : this.instance.capture(ZZ, fZ)
        }
        registerDynamicEventProperties(ZZ) {
          return HN(this.instance._registerExtensionEventProperties(ZZ))
        }
        sendRequest(ZZ) {
          var fZ = this;
          return TQ((function*(ZZ) {
            let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var aZ;
            const sZ = null !== (aZ = QZ.target) && void 0 !== aZ ? aZ : "api",
              GZ = fZ.instance.requestRouter.endpointFor(sZ, ZZ),
              pZ = "api" === sZ && "/i/v1/logs" === ZZ,
              yZ = {
                method: QZ.method,
                url: QZ.query ? eg(GZ, QZ.query) : GZ,
                data: QZ.body,
                headers: QZ.headers,
                timeout: QZ.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: QZ.transport,
                compression: QZ.compression,
                compressionFallback: "flags" === QZ.target && "best-available" === QZ.compression ? IQ.Base64 : void 0,
                timestampMode: QZ.sentAt
              };
            return pZ && (yZ.batchKey = "logs"), "sendBeacon" === QZ.transport ? (fZ.instance._send_request(yZ), {
              statusCode: 202
            }) : new Promise((ZZ => {
              yZ.callback = ZZ, fZ.instance._send_request(yZ)
            }))
          })).apply(this, arguments)
        }
      };
    const eI = {};
    let MI = 0;
    const XI = () => {},
      dI = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      EI = "Surveys module not available",
      tI = "sanitize_properties is deprecated. Use before_send instead",
      iI = "Invalid value for property_denylist config: ",
      HI = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      PI = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      UI = ZZ => "$" === ZZ.charAt(0) && !vQ(PI, ZZ),
      kI = /^[A-Za-z0-9_-]{1,400}$/,
      VI = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      DI = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      YI = ["token", "distinct_id", Lf],
      OI = "posthog",
      FI = ZZ => {
        const fZ = {};
        return ZZ && "unset" !== ZZ ? ("2025-11-30" > ZZ || (fZ.strictMinimumDuration = !0), "2026-05-30" > ZZ || (fZ.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ZZ || (fZ.streamNetworkBody = !0), "2026-08-30" > ZZ || (fZ.captureJsonLd = !0), fZ) : fZ
      },
      TI = ZZ => {
        var fZ;
        return ns({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Bp(null == fQ ? void 0 : fQ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: XI,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != ZZ ? ZZ : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: QQ && SQ(null == QQ ? void 0 : QQ.search) && -1 !== QQ.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == jf || null === (fZ = jf.location) || void 0 === fZ ? void 0 : fZ.protocol),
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
          on_request_error(ZZ) {
            Yp.error("Bad HTTP status: " + ZZ.statusCode + " " + ZZ.text)
          },
          get_device_id: ZZ => ZZ,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Tf,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: XI
        }, (ZZ => ({
          rageclick: ZZ && ZZ >= "2026-05-30" ? {
            content_ignorelist: wy,
            ignore_text_selection: !0
          } : !ZZ || "2025-11-30" > ZZ || {
            content_ignorelist: !0
          },
          capture_pageview: !ZZ || "2025-05-24" > ZZ || "history_change",
          session_recording: FI(ZZ),
          external_scripts_inject_target: ZZ && ZZ >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ZZ && ZZ >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ZZ && ZZ >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ZZ || "2026-05-30" > ZZ),
          detect_google_search_app: !(!ZZ || "2026-05-30" > ZZ),
          disable_capture_url_hashes: !(!ZZ || "2026-06-25" > ZZ),
          cookieWinsOnConflict: !(!ZZ || "unset" === ZZ || "2026-08-29" > ZZ)
        }))(ZZ))
      },
      RI = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      mI = ZZ => {
        const fZ = {};
        for (const [sZ, GZ] of RI) WQ(ZZ[sZ]) || (fZ[GZ] = ZZ[sZ]);
        const QZ = Rp({}, fZ, ZZ),
          aZ = ZZ.__preview_external_dependency_versioned_paths;
        return WQ(aZ) || (WQ(ZZ.strict_script_versioning) && (QZ.strict_script_versioning = !!aZ), SQ(aZ) && WQ(ZZ.asset_host) && (QZ.asset_host = aZ)), JQ(ZZ.property_blacklist) && (WQ(ZZ.property_denylist) ? QZ.property_denylist = ZZ.property_blacklist : JQ(ZZ.property_denylist) ? QZ.property_denylist = [...ZZ.property_blacklist, ...ZZ.property_denylist] : Yp.error(iI + ZZ.property_denylist)), QZ
      };
    var lI = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ZZ) {
          Yp.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ZZ
        }
      },
      xI = class ZZ {
        _removeExtension(ZZ) {
          if (!ZZ) return;
          const fZ = this._extensions.indexOf(ZZ); - 1 !== fZ && this._extensions.splice(fZ, 1)
        }
        _replaceExtension(ZZ, fZ) {
          var QZ;
          return this._removeExtension(ZZ), this._extensions.push(fZ), null === (QZ = fZ.initialize) || void 0 === QZ || QZ.call(fZ), fZ
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const ZZ = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!ZZ && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let fZ, QZ, aZ;
          ZZ ? (fZ = `persistence is set to '${this.config.persistence}'`, QZ = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", aZ = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (fZ = "persistence is disabled (disable_persistence is true)", QZ = "on every page load", aZ = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${fZ} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${QZ}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${aZ}`)
        }
        _syncCookielessIdentity() {
          const ZZ = this.persistence;
          if (!ZZ || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ZZ.load(!0);
          const fZ = this.get_distinct_id();
          if (!fZ || "$posthog_cookieless" === fZ) {
            const fZ = this.config.get_device_id(ry());
            this.register({
              distinct_id: fZ,
              $device_id: fZ
            }), ZZ.set_property(hf, Of)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = this.featureFlags) || void 0 === fZ ? void 0 : fZ.hasLoadedFlags) && void 0 !== ZZ && ZZ
        }
        get flagsEndpointWasHit() {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = this.featureFlags) || void 0 === fZ ? void 0 : fZ.hasLoadedFlags) && void 0 !== ZZ && ZZ
        }
        constructor() {
          var fZ;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new lI, this._personProcessingSetOncePropertiesSent = !1, this.version = GZ.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new wg, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = TI(), this.SentryIntegration = dr, this.sentryIntegration = ZZ => function(ZZ, fZ) {
            const QZ = Xr(ZZ, fZ);
            return {
              name: Mr,
              processEvent: ZZ => QZ(ZZ)
            }
          }(this, ZZ), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new mg(this), this.pageViewManager = new Er(this), this.rateLimiter = new DN(this), this.requestRouter = new vI(this), this.consent = new Xy(this), this.externalIntegrations = new JI(this);
          const QZ = null !== (fZ = ZZ.__defaultExtensionClasses) && void 0 !== fZ ? fZ : {};
          this.featureFlags = QZ.featureFlags && new QZ.featureFlags(this), this.toolbar = QZ.toolbar && new QZ.toolbar(this), this.surveys = QZ.surveys && new QZ.surveys(this), this.conversations = QZ.conversations && new QZ.conversations(this), this.logs = QZ.logs && new QZ.logs(this), this.metrics = QZ.metrics && new QZ.metrics(this), this.experiments = QZ.experiments && new QZ.experiments(this), this.exceptions = QZ.exceptions && new QZ.exceptions(this), this.people = {
            set: (ZZ, fZ, QZ) => {
              const aZ = SQ(ZZ) ? {
                [ZZ]: fZ
              } : ZZ;
              this.setPersonProperties(aZ), null == QZ || QZ({})
            },
            set_once: (ZZ, fZ, QZ) => {
              const aZ = SQ(ZZ) ? {
                [ZZ]: fZ
              } : ZZ;
              this.setPersonProperties(void 0, aZ), null == QZ || QZ({})
            }
          }, this.on("eventCaptured", (ZZ => Yp.info(`send "${null==ZZ?void 0:ZZ.event}"`, ZZ)))
        }
        init(fZ, QZ, aZ) {
          if (aZ && aZ !== OI) {
            var sZ;
            const GZ = null !== (sZ = eI[aZ]) && void 0 !== sZ ? sZ : new ZZ;
            return GZ._init(fZ, QZ, aZ), eI[aZ] = GZ, eI[OI][aZ] = GZ, GZ
          }
          return this._init(fZ, QZ, aZ)
        }
        _init(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          var aZ, sZ, pZ;
          const yZ = SQ(ZZ) ? ZZ.trim() : "";
          if (!yZ) return Yp.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var rZ;
          if (this.__loaded) return yZ !== (null === (rZ = this.config) || void 0 === rZ ? void 0 : rZ.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${yZ}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = TI(fZ.defaults), fZ.debug = this._checkLocalStorageForDebug(fZ.debug), this._originalUserConfig = fZ, this._triggered_notifs = [], fZ.person_profiles ? this._initialPersonProfilesConfig = fZ.person_profiles : fZ.process_person && (this._initialPersonProfilesConfig = fZ.process_person);
          const NZ = TI(fZ.defaults),
            gZ = mI(fZ),
            IZ = Rp({}, NZ, gZ, {
              name: QZ,
              token: yZ
            });
          bQ(NZ.rageclick) && bQ(gZ.rageclick) && (IZ.rageclick = Rp({}, NZ.rageclick, gZ.rageclick)), bQ(NZ.session_recording) && bQ(gZ.session_recording) && (IZ.session_recording = Rp({}, NZ.session_recording, gZ.session_recording)), this.set_config(IZ), this.config.on_xhr_error && Yp.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = fZ.disable_compression ? void 0 : JN.GZipJS;
          const CZ = this._is_persistence_disabled(),
            KZ = !this._inCookielessMode();
          if (this.persistence = new nN(this.config, CZ, !0, KZ), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new nN(ns(ns({}, this.config), {}, {
              persistence: "sessionStorage"
            }), CZ, !1, KZ), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !CZ && My._is_supported()) {
            const ZZ = My._parse(this._sessionRegisteredPropertiesStorageKey);
            JQ(ZZ) && ZZ.forEach((ZZ => {
              SQ(ZZ) && this._sessionRegisteredPropKeys.add(ZZ)
            }))
          } else My._remove(this._sessionRegisteredPropertiesStorageKey);
          const vZ = ns({}, this.persistence.props),
            uZ = ns({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Fg(((ZZ, fZ) => this._send_retriable_request(ZZ, fZ)), this.config.request_queue_config), this._retryQueue = new Rg(this), this.__request_queue = [];
          const qZ = this._inCookielessMode();
          qZ || (this.sessionManager = new ZI(this), this.sessionPropsManager = new xg(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ZZ, fZ, QZ) => {
            ((null == QZ ? void 0 : QZ.activityTimeout) || (null == QZ ? void 0 : QZ.sessionPastMaximumLength) || (null == QZ ? void 0 : QZ.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Yp.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(qZ)
          }), 0)) : (Yp.info("Initializing extensions synchronously"), this._initExtensions(qZ)), GZ.DEBUG = GZ.DEBUG || this.config.debug, GZ.DEBUG && Yp.info("Starting in debug mode", {
            this: this,
            config: fZ,
            thisC: ns({}, this.config),
            p: vZ,
            s: uZ
          }), this.config.identity_distinct_id && !(null === (aZ = fZ.bootstrap) || void 0 === aZ ? void 0 : aZ.distinctID) && (fZ.bootstrap = ns(ns({}, fZ.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const zZ = null === (sZ = fZ.bootstrap) || void 0 === sZ ? void 0 : sZ.distinctID;
          if (this._hasStableInitialDistinctId = !!zZ && !LQ(zZ), null === (pZ = fZ.bootstrap) || void 0 === pZ ? void 0 : pZ.distinctID) {
            const ZZ = fZ.bootstrap.distinctID,
              QZ = this.get_distinct_id(),
              aZ = this.persistence.get_property(hf);
            if (fZ.bootstrap.isIdentifiedID && null != QZ && QZ !== ZZ && "anonymous" === aZ) this.identify(ZZ);
            else if (fZ.bootstrap.isIdentifiedID && null != QZ && QZ !== ZZ && "identified" === aZ) Yp.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const QZ = this.config.get_device_id(ry()),
                aZ = fZ.bootstrap.isIdentifiedID ? QZ : ZZ;
              this.persistence.set_property(hf, fZ.bootstrap.isIdentifiedID ? Ff : Of), this.register({
                distinct_id: ZZ,
                $device_id: aZ
              })
            }
          }
          if (qZ) this.register_once({
            distinct_id: Sf,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ZZ = this.config.get_device_id(ry());
            this.register_once({
              distinct_id: ZZ,
              $device_id: ZZ
            }, ""), this.persistence.set_property(hf, Of)
          }
          return Zy(jf, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Zy(jf, "pageshow", (() => {
            var ZZ;
            this._isPageUnloading = !1, this._isShutdown || null === (ZZ = this._retryQueue) || void 0 === ZZ || ZZ.resume()
          })), fZ.segment ? er(this, (() => this._loaded())) : this._loaded(), cQ(this.config._onCapture) && this.config._onCapture !== XI && (Yp.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ZZ => this.config._onCapture(ZZ.event, ZZ)))), this.config.ip && Yp.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return QI.apply(this, arguments)
          }().then((ZZ => {
            ZZ && this.register({
              [WZ]: ZZ
            })
          })).catch(XI), this
        }
        _isSharedExtension(ZZ) {
          const fZ = ZZ;
          return SQ(fZ.name) && cQ(fZ.setup)
        }
        _enrollExtension(ZZ, fZ) {
          var QZ = this;
          this._isSharedExtension(ZZ) ? fZ.push(TQ((function*() {
            try {
              yield ZZ.setup(QZ._getBrowserClientAdapter())
            } catch (QZ) {
              Yp.error(`Failed to set up extension "${ZZ.name}"`, QZ);
              try {
                var fZ;
                yield null === (fZ = ZZ.dispose) || void 0 === fZ ? void 0 : fZ.call(ZZ)
              } catch (fZ) {
                Yp.error(`Failed to dispose extension "${ZZ.name}"`, fZ)
              }
            }
          }))) : this._extensions.push(ZZ)
        }
        _enrollFeatureFlags() {
          var fZ, QZ, aZ, sZ = this;
          const GZ = null !== (fZ = null === (QZ = this.config.__extensionClasses) || void 0 === QZ ? void 0 : QZ.featureFlags) && void 0 !== fZ ? fZ : null === (aZ = ZZ.__defaultExtensionClasses) || void 0 === aZ ? void 0 : aZ.featureFlags;
          var pZ, yZ, rZ;
          if (GZ)
            if (this.featureFlags && this.featureFlags instanceof GZ || (null === (pZ = this._featureFlagsReloadingUnsubscribe) || void 0 === pZ || pZ.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new GZ(this)), cQ(this.featureFlags.onReloading) && cQ(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ZZ = this.featureFlags;
                TQ((function*() {
                  try {
                    yield ZZ.setup(sZ._getBrowserClientAdapter())
                  } catch (fZ) {
                    Yp.error("Failed to set up feature flags", fZ);
                    const aZ = sZ._featureFlagsReloadingUnsubscribe;
                    sZ._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == aZ || aZ()
                    } catch (ZZ) {
                      Yp.error("Failed to unsubscribe feature flag reloading", ZZ)
                    }
                    try {
                      yield ZZ.dispose()
                    } catch (ZZ) {
                      Yp.error("Failed to dispose feature flags", ZZ)
                    }
                  }
                }))()
              }
            } else null === (yZ = (rZ = this.featureFlags).initialize) || void 0 === yZ || yZ.call(rZ)
        }
        _initExtensions(fZ) {
          const QZ = performance.now(),
            aZ = ns(ns({}, ZZ.__defaultExtensionClasses), this.config.__extensionClasses),
            sZ = [];
          var GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ;
          aZ.exceptions && this._extensions.push(this.exceptions = null !== (GZ = this.exceptions) && void 0 !== GZ ? GZ : new aZ.exceptions(this)), aZ.historyAutocapture && this._extensions.push(this.historyAutocapture = new aZ.historyAutocapture(this)), aZ.tracingHeaders && this._extensions.push(this.tracingHeaders = new aZ.tracingHeaders(this)), aZ.siteApps && this._extensions.push(this.siteApps = new aZ.siteApps(this)), aZ.sessionRecording && !fZ && this._extensions.push(this.sessionRecording = new aZ.sessionRecording(this)), this.config.disable_scroll_properties || sZ.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), aZ.autocapture && this._enrollExtension(this.autocapture = new aZ.autocapture(this), sZ), aZ.surveys && this._enrollExtension(this.surveys = null !== (pZ = this.surveys) && void 0 !== pZ ? pZ : new aZ.surveys(this), sZ), aZ.logs && this._enrollExtension(this.logs = null !== (yZ = this.logs) && void 0 !== yZ ? yZ : new aZ.logs(this), sZ), aZ.metrics && this._extensions.push(this.metrics = null !== (rZ = this.metrics) && void 0 !== rZ ? rZ : new aZ.metrics(this)), aZ.conversations && this._extensions.push(this.conversations = null !== (NZ = this.conversations) && void 0 !== NZ ? NZ : new aZ.conversations(this)), aZ.productTours && this._extensions.push(this.productTours = new aZ.productTours(this)), aZ.heatmaps && this._extensions.push(this.heatmaps = new aZ.heatmaps(this)), aZ.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new aZ.webVitalsAutocapture(this)), aZ.exceptionObserver && this._extensions.push(this.exceptionObserver = new aZ.exceptionObserver(this)), aZ.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new aZ.deadClicksAutocapture(this, Wr)), aZ.toolbar && this._extensions.push(this.toolbar = null !== (gZ = this.toolbar) && void 0 !== gZ ? gZ : new aZ.toolbar(this)), aZ.experiments && this._extensions.push(this.experiments = null !== (IZ = this.experiments) && void 0 !== IZ ? IZ : new aZ.experiments(this)), aZ.webMCP && this._extensions.push(this.webMCP = null !== (CZ = this.webMCP) && void 0 !== CZ ? CZ : new aZ.webMCP(this)), this._extensions.forEach((ZZ => {
            ZZ.initialize && sZ.push((() => {
              var fZ;
              null === (fZ = ZZ.initialize) || void 0 === fZ || fZ.call(ZZ)
            }))
          })), sZ.push((() => {
            if (this._pendingRemoteConfig) {
              const ZZ = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((fZ => {
                var QZ;
                return null === (QZ = fZ.onRemoteConfig) || void 0 === QZ ? void 0 : QZ.call(fZ, ZZ)
              }))
            }
          })), this._processInitTaskQueue(sZ, QZ)
        }
        _processInitTaskQueue(ZZ, fZ) {
          for (; ZZ.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - fZ >= 30 && ZZ.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ZZ, fZ)
            }), 0));
            const QZ = ZZ.shift();
            if (QZ) try {
              QZ()
            } catch (ZZ) {
              Yp.error("Error initializing extension:", ZZ)
            }
          }
          const QZ = Math.round(performance.now() - fZ);
          this.register_for_session({
            [ef]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Mf]: QZ
          }), this.config.__preview_deferred_init_extensions && Yp.info(`PostHog extensions initialized (${QZ}ms)`)
        }
        _onRemoteConfig(ZZ) {
          if (!fQ || !fQ.body) return Yp.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ZZ)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ZZ), this._lastRemoteConfig = ZZ, this.compression = void 0, ZZ.ok) {
            var fZ;
            const QZ = ZZ.config;
            QZ.supportedCompression && !this.config.disable_compression && (this.compression = vQ(QZ.supportedCompression, JN.GZipJS) ? JN.GZipJS : vQ(QZ.supportedCompression, JN.Base64) ? JN.Base64 : void 0), (null === (fZ = QZ.analytics) || void 0 === fZ ? void 0 : fZ.endpoint) && (this.analyticsDefaultEndpoint = QZ.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Tf
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ZZ), this._extensions.forEach((fZ => {
            var QZ;
            return null === (QZ = fZ.onRemoteConfig) || void 0 === QZ ? void 0 : QZ.call(fZ, ZZ)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ZZ) {
            Yp.critical("`loaded` function failed", ZZ)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == QQ ? void 0 : QQ.hostname)) {
            const ZZ = QQ.hostname,
              fZ = this.config.internal_or_test_user_hostname;
            ("string" == typeof fZ ? ZZ === fZ : fZ.test(ZZ)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new ON(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ZZ;
          this.is_capturing() && this.config.request_batching && (null === (ZZ = this._requestQueue) || void 0 === ZZ || ZZ.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Fp(this.__request_queue, (ZZ => this._send_retriable_request(ZZ))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ZZ, fZ, QZ, aZ, sZ, GZ;
          this._isPageUnloading = !0, null === (ZZ = this.surveys) || void 0 === ZZ || null === (fZ = ZZ.handlePageUnload) || void 0 === fZ || fZ.call(ZZ), null === (QZ = this.metrics) || void 0 === QZ || QZ.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(lf), null === (aZ = this.logs) || void 0 === aZ || aZ.flushLogs("sendBeacon"), null === (sZ = this._requestQueue) || void 0 === sZ || sZ.unload(), null === (GZ = this._retryQueue) || void 0 === GZ || GZ.unload()) : this._shouldCapturePageleave() && this.capture(lf, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ZZ) {
          Og(this, ZZ)
        }
        _send_retriable_request(ZZ, fZ) {
          this._retryQueue ? this._retryQueue.retriableRequest(ZZ, fZ) : this._send_request(fZ ? ns(ns({}, ZZ), {}, {
            transport: fZ
          }) : ZZ)
        }
        _execute_array(ZZ) {
          MI++;
          try {
            let fZ;
            const QZ = [],
              aZ = [],
              sZ = [];
            Fp(ZZ, (ZZ => {
              if (ZZ)
                if (fZ = ZZ[0], JQ(fZ)) sZ.push(ZZ);
                else if (cQ(ZZ)) try {
                ZZ.call(this)
              } catch (fZ) {
                Yp.error("Error executing queued PostHog call", ZZ, fZ)
              } else JQ(ZZ) && "alias" === fZ ? QZ.push(ZZ) : JQ(ZZ) && -1 !== fZ.indexOf("capture") && cQ(this[fZ]) ? sZ.push(ZZ) : aZ.push(ZZ)
            }));
            const GZ = function(ZZ, fZ) {
              Fp(ZZ, (function(ZZ) {
                try {
                  if (JQ(ZZ[0])) {
                    let QZ = fZ;
                    Tp(ZZ, (function(ZZ) {
                      QZ = QZ[ZZ[0]].apply(QZ, ZZ.slice(1))
                    }))
                  } else fZ[ZZ[0]].apply(fZ, ZZ.slice(1))
                } catch (fZ) {
                  Yp.error("Error executing queued PostHog call", ZZ, fZ)
                }
              }))
            };
            GZ(QZ, this), GZ(aZ, this), GZ(sZ, this)
          } finally {
            MI--
          }
        }
        push(fZ) {
          if (MI > 0 && JQ(fZ) && SQ(fZ[0])) {
            const QZ = ZZ.prototype[fZ[0]];
            cQ(QZ) && QZ.apply(this, fZ.slice(1))
          } else this._execute_array([fZ])
        }
        get _facebookClickIdChannel() {
          return {
            property: eZ,
            persistenceKey: MZ,
            cookieName: "_fbc",
            pattern: VI,
            register: (ZZ, fZ) => {
              var QZ;
              return null === (QZ = this.persistence) || void 0 === QZ ? void 0 : QZ.register({
                [MZ]: {
                  value: ZZ,
                  delivered: fZ
                }
              })
            },
            unregister: () => {
              var ZZ;
              return null === (ZZ = this.persistence) || void 0 === ZZ ? void 0 : ZZ.unregister(MZ)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: XZ,
            persistenceKey: dZ,
            cookieName: "_fbp",
            pattern: DI,
            register: (ZZ, fZ) => {
              var QZ;
              return null === (QZ = this.persistence) || void 0 === QZ ? void 0 : QZ.register({
                [dZ]: {
                  value: ZZ,
                  delivered: fZ
                }
              })
            },
            unregister: () => {
              var ZZ;
              return null === (ZZ = this.persistence) || void 0 === ZZ ? void 0 : ZZ.unregister(dZ)
            }
          }
        }
        _getPersistedMetaIdentifier(ZZ) {
          var fZ;
          const QZ = null === (fZ = this.persistence) || void 0 === fZ ? void 0 : fZ.get_property(ZZ.persistenceKey);
          return SQ(QZ) && ZZ.pattern.test(QZ) ? {
            value: QZ,
            delivered: !1
          } : bQ(QZ) && SQ(QZ.value) && ZZ.pattern.test(QZ.value) ? {
            value: QZ.value,
            delivered: !0 === QZ.delivered
          } : void 0
        }
        _storeMetaIdentifier(ZZ, fZ, QZ) {
          return fZ === (null == QZ ? void 0 : QZ.value) ? {
            value: fZ,
            pending: !QZ.delivered
          } : (ZZ.register(fZ, !1), {
            value: fZ,
            pending: !0
          })
        }
        _readMetaCookie(ZZ) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const fZ = Qy(ZZ.cookieName);
          return SQ(fZ) && ZZ.pattern.test(fZ) ? fZ : void 0
        }
        _updateFacebookClickId(ZZ, fZ, QZ, aZ) {
          if (!this.persistence) return;
          const sZ = this._facebookClickIdChannel;
          this.persistence.refreshKey(sZ.persistenceKey);
          const GZ = this._getPersistedMetaIdentifier(sZ);
          if (aZ) return void sZ.unregister();
          if (QZ) return SQ(fZ) && VI.test(fZ) ? this._storeMetaIdentifier(sZ, fZ, GZ) : void sZ.unregister();
          const pZ = SQ(ZZ) && kI.test(ZZ) ? ZZ : void 0,
            yZ = this._readMetaCookie(sZ);
          return yZ && ((ZZ, fZ, QZ) => {
            const aZ = ZZ.split(".");
            if (fZ) return aZ[3] === fZ;
            if (!QZ) return !0;
            const sZ = QZ.value.split(".");
            return aZ[3] === sZ[3] || Number(aZ[2]) > Number(sZ[2])
          })(yZ, pZ, GZ) ? this._storeMetaIdentifier(sZ, yZ, GZ) : pZ ? (null == GZ ? void 0 : GZ.value.split(".")[3]) === pZ ? {
            value: GZ.value,
            pending: !GZ.delivered
          } : this._storeMetaIdentifier(sZ, `fb.1.${Date.now()}.${pZ}`, GZ) : GZ ? {
            value: GZ.value,
            pending: !GZ.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ZZ, fZ, QZ) {
          if (!this.persistence) return;
          const aZ = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(aZ.persistenceKey);
          const sZ = this._getPersistedMetaIdentifier(aZ);
          if (QZ) return void aZ.unregister();
          if (fZ) return SQ(ZZ) && DI.test(ZZ) ? this._storeMetaIdentifier(aZ, ZZ, sZ) : void aZ.unregister();
          const GZ = this._readMetaCookie(aZ);
          return GZ ? this._storeMetaIdentifier(aZ, GZ, sZ) : sZ ? {
            value: sZ.value,
            pending: !sZ.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ZZ, fZ) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ZZ.persistenceKey);
          const QZ = this._getPersistedMetaIdentifier(ZZ);
          (null == QZ ? void 0 : QZ.value) !== fZ || QZ.delivered || ZZ.register(fZ, !0)
        }
        capture(ZZ, fZ, QZ) {
          var aZ, sZ;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Yp.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (WQ(ZZ) || !SQ(ZZ)) return void Yp.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ZZ && this._inCookielessMode()) return;
          const GZ = !this.config.opt_out_useragent_filter && this._is_bot();
          if (GZ && !this.config.__preview_capture_bot_pageviews) return;
          const pZ = (null == QZ ? void 0 : QZ.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == pZ ? void 0 : pZ.isRateLimited) return void Yp.critical("This capture call is ignored due to client rate limiting.");
          let yZ;
          (null == fZ ? void 0 : fZ.$current_url) && !SQ(null == fZ ? void 0 : fZ.$current_url) && (Yp.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == fZ || delete fZ.$current_url), "$exception" !== ZZ || (null == QZ ? void 0 : QZ._originatedFromCaptureException) || Yp.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (yZ = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const rZ = new Date,
            NZ = (null == QZ ? void 0 : QZ.timestamp) || rZ,
            gZ = gs(null == QZ ? void 0 : QZ.uuid, ry);
          let IZ = {
            uuid: gZ,
            event: ZZ,
            properties: this.calculateEventProperties(ZZ, fZ || {}, NZ, gZ)
          };
          "$pageview" === ZZ && this.config.__preview_capture_bot_pageviews && GZ && (IZ.event = "$bot_pageview", IZ.properties.$browser_type = "bot"), pZ && (IZ.properties.$lib_rate_limit_remaining_tokens = pZ.remainingTokens);
          const CZ = "$feature_flag_called" === ZZ && !1 === IZ.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == QZ ? void 0 : QZ.$set) && !CZ && (IZ.$set = null == QZ ? void 0 : QZ.$set);
          const KZ = bQ(null == fZ ? void 0 : fZ.$set) ? fZ.$set : void 0,
            vZ = JQ(null == fZ ? void 0 : fZ.$unset) ? fZ.$unset : [],
            uZ = (null == QZ ? void 0 : QZ.$unset) || [],
            qZ = ZZ => {
              var fZ;
              const aZ = !!(null == QZ ? void 0 : QZ.$set) && ZZ in QZ.$set;
              return {
                hasProvided: aZ || !!KZ && ZZ in KZ,
                provided: aZ ? null == QZ || null === (fZ = QZ.$set) || void 0 === fZ ? void 0 : fZ[ZZ] : null == KZ ? void 0 : KZ[ZZ],
                unset: -1 !== vZ.indexOf(ZZ) || -1 !== uZ.indexOf(ZZ)
              }
            },
            zZ = qZ(eZ),
            hZ = qZ(XZ),
            oZ = [{
              channel: this._facebookClickIdChannel,
              hasProvided: zZ.hasProvided,
              update: this._updateFacebookClickId(null == yZ ? void 0 : yZ.fbclid, zZ.provided, zZ.hasProvided, zZ.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: hZ.hasProvided,
              update: this._updateFacebookBrowserId(hZ.provided, hZ.hasProvided, hZ.unset)
            }];
          for (const {
              channel: eZ,
              hasProvided: XZ,
              update: dZ
            }
            of oZ) dZ && !0 === IZ.properties.$process_person_profile && dZ.pending && !XZ && !CZ && (IZ.$set = ns({
            [eZ.property]: dZ.value
          }, IZ.$set));
          const nZ = null == QZ ? void 0 : QZ.$unset;
          nZ && (IZ.$unset = nZ);
          const JZ = CZ ? void 0 : this._calculate_set_once_properties(null == QZ ? void 0 : QZ.$set_once, ZZ !== wf, ZZ === xf);
          if (JZ && (IZ.$set_once = JZ), (null == QZ ? void 0 : QZ._noTruncate) || (cZ = this.config.properties_string_max_length, IZ = function(ZZ, fZ) {
              const QZ = new Set;
              return function ZZ(aZ, sZ) {
                if (aZ !== Object(aZ)) return fZ ? fZ(aZ) : aZ;
                if (QZ.has(aZ)) return;
                let GZ;
                if (QZ.add(aZ), JQ(aZ)) GZ = [], Fp(aZ, (fZ => {
                  GZ.push(ZZ(fZ))
                }));
                else {
                  const fZ = {};
                  Tp(UQ(aZ) ? wp(aZ) : aZ, ((aZ, sZ) => {
                    QZ.has(aZ) || (fZ[sZ] = ZZ(aZ, sZ))
                  })), GZ = fZ
                }
                return GZ
              }(ZZ)
            }(IZ, (ZZ => SQ(ZZ) ? ZZ.slice(0, cZ) : ZZ))), IZ.timestamp = NZ, WQ(null == QZ ? void 0 : QZ.timestamp) || (IZ.properties.$event_time_override_provided = !0, IZ.properties.$event_time_override_system_time = rZ), CZ && (IZ.properties = function(ZZ) {
              let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const QZ = {},
                aZ = fZ => {
                  void 0 !== ZZ[fZ] && (QZ[fZ] = ZZ[fZ])
                };
              return nG.forEach(aZ), fZ.forEach(aZ), QZ
            }(IZ.properties, YI)), ZZ === eN || ZZ === MN) {
            const QZ = null == fZ ? void 0 : fZ[XN],
              aZ = null == fZ ? void 0 : fZ[dN];
            qI({
              id: QZ,
              current_iteration: aZ
            }), IZ.$set = ns(ns({}, IZ.$set), {}, {
              [aI({
                id: QZ,
                current_iteration: aZ
              }, ZZ === MN ? "responded" : "dismissed")]: !0
            })
          } else ZZ === LN && (IZ.$set = ns(ns({}, IZ.$set), {}, {
            [EN]: (new Date).toISOString()
          }));
          var cZ;
          if (ZZ === PN) {
            const ZZ = null == fZ ? void 0 : fZ[kN];
            ZZ && (IZ.$set = ns(ns({}, IZ.$set), {}, {
              [`${UN}/${ZZ}`]: (new Date).toISOString()
            }))
          }
          const bZ = ns(ns({}, IZ.properties.$set), IZ.$set);
          if (AQ(bZ) || this.setPersonPropertiesForFlags(bZ), !MQ(this.config.before_send)) {
            const ZZ = this._runBeforeSend(IZ);
            if (!ZZ) return;
            IZ = ZZ, IZ.uuid = gs(IZ.uuid, ry)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && UI(ZZ) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const AZ = oZ.filter((ZZ => {
            let {
              channel: fZ,
              update: QZ
            } = ZZ;
            var aZ, sZ, GZ;
            const pZ = null !== (aZ = null === (sZ = IZ.$set) || void 0 === sZ ? void 0 : sZ[fZ.property]) && void 0 !== aZ ? aZ : bQ(null === (GZ = IZ.properties) || void 0 === GZ ? void 0 : GZ.$set) ? IZ.properties.$set[fZ.property] : void 0;
            return (null == QZ ? void 0 : QZ.pending) && pZ === QZ.value
          }));
          this._internalEventEmitter.emit("eventCaptured", IZ);
          const WZ = null !== (aZ = null == QZ ? void 0 : QZ._url) && void 0 !== aZ ? aZ : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            SZ = "recordings" === (null == QZ ? void 0 : QZ._batchKey) || /\/s\/(?:\?|$)/.test(WZ),
            LZ = ns(ns(ns({
              method: "POST",
              url: WZ,
              data: IZ,
              compression: "best-available",
              preferSyncCompression: null == QZ ? void 0 : QZ.send_instantly,
              timestampMode: SZ ? "body" : "capture-body",
              batchKey: null == QZ ? void 0 : QZ._batchKey
            }, SZ && (null === (sZ = IZ.properties) || void 0 === sZ ? void 0 : sZ.$session_id) ? {
              batchGroup: IZ.properties.$session_id + (IZ.properties.$window_id ? `-${IZ.properties.$window_id}` : "")
            } : {}), (null == QZ ? void 0 : QZ.transport) ? {
              transport: QZ.transport
            } : {}), AZ.length ? {
              fireCallbackOnDrop: !0,
              callback: ZZ => {
                if (ZZ.statusCode >= 200 && 300 > ZZ.statusCode)
                  for (const {
                      channel: fZ,
                      update: QZ
                    }
                    of AZ) this._markMetaIdentifierDelivered(fZ, QZ.value)
              }
            } : {});
          if (!this.config.request_batching || QZ && !(null == QZ ? void 0 : QZ._batchKey) || (null == QZ ? void 0 : QZ.send_instantly)) {
            var MZ;
            let ZZ;
            !LZ.transport && !LZ.callback && AQ(null !== (MZ = this.config.request_headers) && void 0 !== MZ ? MZ : {}) && this._isPageUnloading && (ZZ = "sendBeacon"), this._send_retriable_request(LZ, ZZ)
          } else this._requestQueue.enqueue(LZ);
          return IZ
        }
        _addCaptureHook(ZZ) {
          return this.on("eventCaptured", (fZ => ZZ(fZ.event, fZ)))
        }
        getExtension(ZZ) {
          var fZ;
          return null === (fZ = this._browserClientAdapter) || void 0 === fZ ? void 0 : fZ.getExtension(ZZ)
        }
        _getBrowserClientAdapter() {
          var ZZ;
          return null !== (ZZ = this._browserClientAdapter) && void 0 !== ZZ ? ZZ : this._browserClientAdapter = new LI(this)
        }
        _registerExtensionEventProperties(ZZ) {
          this._extensionEventPropertyProducers.push(ZZ);
          let fZ = !0;
          return () => {
            if (!fZ) return;
            fZ = !1;
            const QZ = this._extensionEventPropertyProducers.indexOf(ZZ); - 1 !== QZ && this._extensionEventPropertyProducers.splice(QZ, 1)
          }
        }
        _processCookieIdentityChange() {
          let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var fZ, QZ, aZ;
          return !!(null === (fZ = this.persistence) || void 0 === fZ ? void 0 : fZ.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (aZ = this.sessionPersistence) || void 0 === aZ || aZ.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (QZ = this.featureFlags) || void 0 === QZ || QZ.reset(), ZZ && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ZZ, fZ, QZ, aZ, GZ) {
          if (QZ = QZ || new Date, !this.persistence || !this.sessionPersistence) return fZ;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const pZ = GZ ? void 0 : this.persistence.remove_event_timer(ZZ);
          let yZ = ns({}, fZ);
          if (yZ.token = this.config.token, yZ.$config_defaults = this.config.defaults, this._inCookielessMode() && (yZ[Lf] = !0), "$snapshot" === ZZ) {
            const ZZ = ns(ns({}, this.persistence.properties()), this.sessionPersistence.properties());
            return yZ.distinct_id = ZZ.distinct_id, (!SQ(yZ.distinct_id) && !XQ(yZ.distinct_id) || LQ(yZ.distinct_id)) && Yp.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), yZ
          }
          const rZ = function(ZZ, fZ, QZ) {
            let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var GZ, pZ, yZ, rZ;
            if (!yQ) return {};
            const NZ = ZZ ? [...mr, ...fZ || []] : [],
              [gZ, IZ] = ja(yQ),
              [CZ, KZ] = function(ZZ) {
                for (let fZ = 0; Qs.length > fZ; fZ++) {
                  const [QZ, aZ, sZ] = Qs[fZ], GZ = ZZ.match(QZ);
                  if (GZ) {
                    const fZ = sZ && ZZ.match(sZ) || GZ;
                    return [aZ, (null == fZ ? void 0 : fZ[1]) || ""]
                  }
                }
                return ["", ""]
              }(yQ),
              vZ = function() {
                const ZZ = "u" > typeof navigator ? navigator : void 0;
                return (null == ZZ ? void 0 : ZZ.brave) ? {
                  brave: !0
                } : {}
              }(),
              uZ = {};
            WQ(QZ) || (uZ.detectGoogleSearchApp = QZ);
            const qZ = {},
              zZ = null === (GZ = navigator) || void 0 === GZ || null === (GZ = GZ.userAgentData) || void 0 === GZ ? void 0 : GZ.platform,
              hZ = null === (pZ = navigator) || void 0 === pZ ? void 0 : pZ.maxTouchPoints,
              oZ = null == jf || null === (yZ = jf.screen) || void 0 === yZ ? void 0 : yZ.width,
              nZ = null == jf || null === (rZ = jf.screen) || void 0 === rZ ? void 0 : rZ.height,
              JZ = null == jf ? void 0 : jf.devicePixelRatio;
            WQ(zZ) || (qZ.userAgentDataPlatform = zZ), WQ(hZ) || (qZ.maxTouchPoints = hZ), WQ(oZ) || (qZ.screenWidth = oZ), WQ(nZ) || (qZ.screenHeight = nZ), WQ(JZ) || (qZ.devicePixelRatio = JZ);
            const cZ = Rp(xp({
              $os: gZ,
              $os_version: IZ,
              $browser: ma(yQ, navigator.vendor, vZ, uZ),
              $webview_app: CZ,
              $webview_app_version: KZ,
              $device: Ba(yQ),
              $device_type: Zs(yQ, qZ),
              $timezone: Ur(),
              $timezone_offset: yN()
            }), {
              $current_url: Tr(aZ ? Cs(null == QQ ? void 0 : QQ.href) : null == QQ ? void 0 : QQ.href, NZ, xr),
              $host: null == QQ ? void 0 : QQ.host,
              $pathname: null == QQ ? void 0 : QQ.pathname,
              $raw_user_agent: yQ.length > 1e3 ? yQ.substring(0, 997) + "..." : yQ,
              $browser_version: xa(yQ, navigator.vendor, vZ, uZ),
              $browser_language: fN(),
              $browser_language_prefix: QN(),
              $screen_height: null == jf ? void 0 : jf.screen.height,
              $screen_width: null == jf ? void 0 : jf.screen.width,
              $viewport_height: null == jf ? void 0 : jf.innerHeight,
              $viewport_width: null == jf ? void 0 : jf.innerWidth,
              $lib: sZ.LIB_NAME,
              $lib_version: sZ.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return sZ.SDK_DIST_CHANNEL && (cZ.$sdk_dist_channel = sZ.SDK_DIST_CHANNEL), cZ
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ZZ,
              windowId: fZ
            } = this.sessionManager.checkAndGetSessionAndWindowId(GZ, QZ.getTime(), !0);
            yZ.$session_id = ZZ, yZ.$window_id = fZ
          }
          this.sessionPropsManager && Rp(yZ, this.sessionPropsManager.getSessionProps());
          try {
            var NZ;
            if (this.sessionRecording) {
              const fZ = this.sessionRecording.sdkDebugProperties,
                QZ = !this._replayDebugPropertiesPaused && UI(ZZ);
              for (const ZZ in fZ)(QZ || vQ(HI, ZZ)) && (yZ[ZZ] = fZ[ZZ])
            }
            yZ.$sdk_debug_retry_queue_size = null === (NZ = this._retryQueue) || void 0 === NZ ? void 0 : NZ.length
          } catch (ZZ) {
            yZ.$sdk_debug_error_capturing_properties = String(ZZ)
          }
          let gZ;
          if (this.requestRouter.region === gI && (yZ.$lib_custom_api_host = this.config.api_host), gZ = "$pageview" !== ZZ || GZ ? "$pageleave" !== ZZ || GZ ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(QZ) : this.pageViewManager.doPageView(QZ, aZ), yZ = Rp(yZ, gZ), "$pageview" === ZZ && fQ && (yZ.title = fQ.title), !WQ(pZ)) {
            const ZZ = QZ.getTime() - pZ;
            yZ.$duration = parseFloat((ZZ / 1e3).toFixed(3))
          }
          yQ && this.config.opt_out_useragent_filter && (yZ.$browser_type = this._is_bot() ? "bot" : "browser");
          const IZ = this.persistence.properties(),
            CZ = this.sessionPersistence.properties(),
            KZ = yZ.$groups,
            vZ = IZ.$groups;
          bQ(KZ) && !AQ(KZ) && (yZ.$groups = ns(ns({}, bQ(vZ) ? vZ : {}), KZ)), Tp(["$referrer", "$referring_domain"], (ZZ => {
            ZZ in IZ && delete CZ[ZZ]
          }));
          const uZ = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const sZ of this._extensionEventPropertyProducers.slice()) try {
              Rp(uZ, sZ())
            } catch (ZZ) {
              Yp.error("Failed to produce browser extension event properties", ZZ)
            }
          yZ = Rp({}, rZ, IZ, CZ, ns(ns({}, uZ), yZ)), yZ.$is_identified = this._isIdentified(), JQ(this.config.property_denylist) ? Tp(this.config.property_denylist, (function(ZZ) {
            delete yZ[ZZ]
          })) : Yp.error(iI + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const qZ = this.config.sanitize_properties;
          qZ && (Yp.error(tI), yZ = qZ(yZ, ZZ));
          const zZ = this._hasPersonProcessing();
          return yZ.$process_person_profile = zZ, zZ && !GZ && this._requirePersonProcessing("_calculate_event_properties"), yZ
        }
        _calculate_set_once_properties(ZZ) {
          let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var aZ;
          if (!this.persistence || !this._hasPersonProcessing()) return ZZ;
          if (this._personProcessingSetOncePropertiesSent && !QZ) return ZZ;
          const sZ = this.persistence.get_initial_props(),
            GZ = null === (aZ = this.sessionPropsManager) || void 0 === aZ ? void 0 : aZ.getSetOnceProps();
          let pZ = Rp({}, sZ, GZ || {}, ZZ || {});
          const yZ = this.config.sanitize_properties;
          return yZ && (Yp.error(tI), pZ = yZ(pZ, "$set_once")), fZ && (this._personProcessingSetOncePropertiesSent = !0), AQ(pZ) ? void 0 : pZ
        }
        register(ZZ, fZ) {
          var QZ;
          null === (QZ = this.persistence) || void 0 === QZ || QZ.register(ZZ, fZ)
        }
        register_once(ZZ, fZ, QZ) {
          var aZ;
          null === (aZ = this.persistence) || void 0 === aZ || aZ.register_once(ZZ, fZ, QZ)
        }
        register_for_session(ZZ) {
          var fZ, QZ;
          null === (fZ = this.persistence) || void 0 === fZ || fZ.syncCookieProperties(), this._processCookieIdentityChange(), null === (QZ = this.sessionPersistence) || void 0 === QZ || QZ.register(ZZ), Object.keys(ZZ).forEach((ZZ => this._sessionRegisteredPropKeys.add(ZZ))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ZZ) {
          var fZ;
          null === (fZ = this.persistence) || void 0 === fZ || fZ.unregister(ZZ)
        }
        unregister_for_session(ZZ) {
          var fZ;
          null === (fZ = this.sessionPersistence) || void 0 === fZ || fZ.unregister(ZZ), this._sessionRegisteredPropKeys.delete(ZZ), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ZZ, fZ) {
          this.register({
            [ZZ]: fZ
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ZZ => {
            var fZ;
            null === (fZ = this.sessionPersistence) || void 0 === fZ || fZ.unregister(ZZ)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ZZ;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ZZ = this.sessionPersistence) || void 0 === ZZ ? void 0 : ZZ._disabled) || !My._is_supported()) return void My._remove(this._sessionRegisteredPropertiesStorageKey);
          const fZ = [];
          this._sessionRegisteredPropKeys.forEach((ZZ => fZ.push(ZZ))), fZ.length > 0 ? My._set(this._sessionRegisteredPropertiesStorageKey, fZ) : My._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ZZ, fZ) {
          var QZ;
          return null === (QZ = this.featureFlags) || void 0 === QZ ? void 0 : QZ.getFeatureFlag(ZZ, fZ)
        }
        getFeatureFlagPayload(ZZ) {
          var fZ;
          return null === (fZ = this.featureFlags) || void 0 === fZ ? void 0 : fZ.getFeatureFlagPayload(ZZ)
        }
        getFeatureFlagResult(ZZ, fZ) {
          var QZ;
          return null === (QZ = this.featureFlags) || void 0 === QZ ? void 0 : QZ.getFeatureFlagResult(ZZ, fZ)
        }
        getAllFeatureFlags() {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = this.featureFlags) || void 0 === fZ ? void 0 : fZ.getAllFeatureFlags()) && void 0 !== ZZ ? ZZ : []
        }
        isFeatureEnabled(ZZ, fZ) {
          var QZ, aZ;
          return null !== (QZ = null === (aZ = this.featureFlags) || void 0 === aZ ? void 0 : aZ.isFeatureEnabled(ZZ, fZ)) && void 0 !== QZ ? QZ : null == fZ ? void 0 : fZ.defaultValue
        }
        reloadFeatureFlags() {
          var ZZ;
          null === (ZZ = this.featureFlags) || void 0 === ZZ || ZZ.reloadFeatureFlags()
        }
        updateFlags(ZZ, fZ, QZ) {
          var aZ;
          null === (aZ = this.featureFlags) || void 0 === aZ || aZ.updateFlags(ZZ, fZ, QZ)
        }
        updateEarlyAccessFeatureEnrollment(ZZ, fZ, QZ) {
          var aZ;
          null === (aZ = this.featureFlags) || void 0 === aZ || aZ.updateEarlyAccessFeatureEnrollment(ZZ, fZ, QZ)
        }
        getEarlyAccessFeatures(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          var aZ;
          return null === (aZ = this.featureFlags) || void 0 === aZ ? void 0 : aZ.getEarlyAccessFeatures(ZZ, fZ, QZ)
        }
        on(ZZ, fZ) {
          return this._internalEventEmitter.on(ZZ, fZ)
        }
        onFeatureFlags(ZZ) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ZZ) : (ZZ([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ZZ) {
          return this.surveys ? this.surveys.onSurveysLoaded(ZZ) : (ZZ([], {
            isLoaded: !1,
            error: EI
          }), () => {})
        }
        onSessionId(ZZ) {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = this.sessionManager) || void 0 === QZ ? void 0 : QZ.onSessionId(ZZ)) && void 0 !== fZ ? fZ : () => {}
        }
        getSurveys(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ZZ, fZ) : ZZ([], {
            isLoaded: !1,
            error: EI
          })
        }
        getActiveMatchingSurveys(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ZZ, fZ) : ZZ([], {
            isLoaded: !1,
            error: EI
          })
        }
        onActiveMatchingSurveysChanged(ZZ) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ZZ) : (ZZ([], {
            isLoaded: !1,
            error: EI
          }), () => {})
        }
        renderSurvey(ZZ, fZ) {
          var QZ;
          null === (QZ = this.surveys) || void 0 === QZ || QZ.renderSurvey(ZZ, fZ)
        }
        displaySurvey(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hI;
          var QZ;
          null === (QZ = this.surveys) || void 0 === QZ || QZ.displaySurvey(ZZ, fZ)
        }
        cancelPendingSurvey(ZZ) {
          var fZ;
          null === (fZ = this.surveys) || void 0 === fZ || fZ.cancelPendingSurvey(ZZ)
        }
        canRenderSurvey(ZZ) {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = this.surveys) || void 0 === QZ ? void 0 : QZ.canRenderSurvey(ZZ)) && void 0 !== fZ ? fZ : {
            visible: !1,
            disabledReason: EI
          }
        }
        canRenderSurveyAsync(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var QZ, aZ;
          return null !== (QZ = null === (aZ = this.surveys) || void 0 === aZ ? void 0 : aZ.canRenderSurveyAsync(ZZ, fZ)) && void 0 !== QZ ? QZ : Promise.resolve({
            visible: !1,
            disabledReason: EI
          })
        }
        _validateIdentifyId(ZZ) {
          return !ZZ || LQ(ZZ) ? (Yp.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ZZ ? (Yp.critical(`The string "${ZZ}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ZZ.toLowerCase()) && !["undefined", "null"].includes(ZZ.toLowerCase()) || (Yp.critical(`The string "${ZZ}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ZZ, fZ, QZ) {
          if (!this.__loaded || !this.persistence) return Yp.uninitializedWarning("posthog.identify");
          if (XQ(ZZ) && (ZZ = ZZ.toString(), Yp.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ZZ)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const aZ = this.get_distinct_id(),
            sZ = this.persistence.syncCookieProperties() && this.get_distinct_id() !== aZ,
            GZ = this._processCookieIdentityChange(!1),
            pZ = this.persistence._beginCookieSyncSuppression();
          let yZ = !1;
          try {
            const aZ = this.get_distinct_id();
            this.register({
              $user_id: ZZ
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: aZ
            }, ""), ZZ !== aZ && ZZ !== this.get_property("__alias") && (this.unregister(SZ), this.register({
              distinct_id: ZZ
            }));
            const pZ = (this.persistence.get_property("$user_state") || "anonymous") === Of,
              NZ = ZZ !== aZ,
              gZ = !NZ && pZ;
            if (NZ && pZ) {
              var rZ;
              const sZ = this.config.reuseAnonymousId ? {
                distinct_id: ZZ
              } : {
                distinct_id: ZZ,
                $anon_distinct_id: aZ
              };
              this.persistence.set_property(hf, Ff), this.setPersonPropertiesForFlags({
                $set: fZ || {},
                $set_once: QZ || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", sZ, {
                $set: fZ || {},
                $set_once: QZ || {}
              }) && (this._cachedPersonProperties = NI(ZZ, fZ, QZ)), null === (rZ = this.featureFlags) || void 0 === rZ || rZ.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : aZ)
            } else if (gZ) {
              this.persistence.set_property(hf, Ff);
              const aZ = fZ || {},
                sZ = QZ || {};
              this.setPersonPropertiesForFlags({
                $set: aZ,
                $set_once: sZ
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: aZ,
                $set_once: sZ
              }) && (this._cachedPersonProperties = NI(ZZ, fZ, QZ))
            } else(fZ || QZ) && this.setPersonProperties(fZ, QZ);
            NZ || sZ || GZ ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(qZ)) : gZ && (fZ || QZ) && this.reloadFeatureFlags(), yZ = !0
          } finally {
            pZ && this.persistence._endCookieSyncSuppression(yZ)
          }
        }
        setPersonProperties(ZZ, fZ) {
          if (!ZZ && !fZ) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const QZ = NI(this.get_distinct_id(), ZZ, fZ);
          this._cachedPersonProperties !== QZ ? (this.setPersonPropertiesForFlags({
            $set: ZZ || {},
            $set_once: fZ || {}
          }, !0), this.capture("$set", {
            $set: ZZ || {},
            $set_once: fZ || {}
          }) && (this._cachedPersonProperties = QZ)) : Yp.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ZZ) {
          var fZ;
          const QZ = (JQ(ZZ) ? ZZ : [ZZ]).filter((ZZ => SQ(ZZ) && ZZ.length > 0));
          0 !== QZ.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (fZ = this.featureFlags) || void 0 === fZ || fZ.unsetPersonPropertiesForFlags(QZ, !0), this.capture("$set", {
            $unset: QZ
          }), this._cachedPersonProperties = null)
        }
        group(ZZ, fZ, QZ) {
          var aZ;
          if (!ZZ || !fZ) return void Yp.error("posthog.group requires a group type and group key");
          null === (aZ = this.persistence) || void 0 === aZ || aZ.syncCookieProperties(), this._processCookieIdentityChange();
          const sZ = this.getGroups(),
            GZ = sZ[ZZ] !== fZ;
          if (GZ && this.resetGroupPropertiesForFlags(ZZ), this.register({
              $groups: ns(ns({}, sZ), {}, {
                [ZZ]: fZ
              })
            }), (GZ || QZ) && this._hasPersonProcessing()) {
            const aZ = {
              $group_type: ZZ,
              $group_key: fZ
            };
            QZ && (aZ.$group_set = QZ), this.capture(wf, aZ)
          }
          QZ && this.setGroupPropertiesForFlags({
            [ZZ]: QZ
          }), GZ && !QZ && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ZZ) {
          let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var QZ;
          null === (QZ = this.featureFlags) || void 0 === QZ || QZ.setPersonPropertiesForFlags(ZZ, fZ)
        }
        resetPersonPropertiesForFlags() {
          let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var fZ;
          null === (fZ = this.featureFlags) || void 0 === fZ || fZ.resetPersonPropertiesForFlags(ZZ)
        }
        setGroupPropertiesForFlags(ZZ) {
          let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var QZ;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (QZ = this.featureFlags) || void 0 === QZ || QZ.setGroupPropertiesForFlags(ZZ, fZ))
        }
        resetGroupPropertiesForFlags(ZZ) {
          var fZ;
          null === (fZ = this.featureFlags) || void 0 === fZ || fZ.resetGroupPropertiesForFlags(ZZ)
        }
        reset(ZZ) {
          const fZ = EQ(ZZ) ? ZZ : null == ZZ ? void 0 : ZZ.resetDeviceID,
            QZ = EQ(ZZ) || null == ZZ ? void 0 : ZZ.bootstrap;
          this._reset(fZ, !1, QZ)
        }
        _reset(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          var aZ, sZ, GZ, pZ, yZ, rZ;
          if (Yp.info("reset"), !this.__loaded) return Yp.uninitializedWarning("posthog.reset");
          const NZ = null == QZ ? void 0 : QZ.sessionID;
          this.config.bootstrap = QZ || (null === (aZ = this._originalUserConfig) || void 0 === aZ ? void 0 : aZ.bootstrap) || {}, null === (sZ = this.featureFlags) || void 0 === sZ || null === (GZ = sZ.updateConfig) || void 0 === GZ || GZ.call(sZ, this.config, this._shouldDisableFlags());
          const gZ = this.get_property(AZ),
            IZ = this.get_property(WZ),
            CZ = this.get_property(FZ);
          null === (pZ = this.sessionRecording) || void 0 === pZ || pZ.flushBeforeIdentityReset();
          const KZ = this.is_capturing();
          fZ || this.consent.reset(), fZ || !KZ || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const vZ = null === (yZ = this.persistence) || void 0 === yZ || null === (rZ = yZ._beginCookieSyncSuppression) || void 0 === rZ ? void 0 : rZ.call(yZ),
            uZ = this._isConsentTransition;
          this._isConsentTransition = uZ || fZ;
          let qZ = !1;
          try {
            var zZ, hZ, oZ, nZ, JZ, cZ, bZ, SZ, LZ, eZ, MZ, XZ, dZ;
            if (null === (zZ = this.persistence) || void 0 === zZ || zZ.clear(), null === (hZ = this.sessionPersistence) || void 0 === hZ || hZ.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), WQ(CZ) || null === (eZ = this.persistence) || void 0 === eZ || eZ.register({
                $session_recording_remote_config: CZ
              }), null === (oZ = this.surveys) || void 0 === oZ || oZ.reset(), null === (nZ = this.featureFlags) || void 0 === nZ || nZ.reset(), null === (JZ = this.conversations) || void 0 === JZ || JZ.reset(), null === (cZ = this.logs) || void 0 === cZ || cZ.reset(), null === (bZ = this.metrics) || void 0 === bZ || bZ.reset(), null === (SZ = this.persistence) || void 0 === SZ || SZ.set_property("$user_state", "anonymous"), null === (LZ = this.sessionManager) || void 0 === LZ || LZ.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Sf,
              $device_id: null
            }, "");
            else {
              const fZ = this.config.get_device_id(ry());
              this.register_once({
                distinct_id: fZ,
                $device_id: ZZ ? fZ : gZ
              }, ""), ZZ || WQ(IZ) || this.register({
                [WZ]: IZ
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), QZ && (QZ.distinctID && !this._inCookielessMode() && (null === (dZ = this.persistence) || void 0 === dZ || dZ.set_property("$user_state", QZ.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: QZ.distinctID
              })), null === (MZ = this.featureFlags) || void 0 === MZ || MZ.initialize(), !MQ(NZ) && !(null === (XZ = this.sessionManager) || void 0 === XZ ? void 0 : XZ.setBootstrapSessionId(NZ, !0)))) {
              const ZZ = ns({}, QZ);
              delete ZZ.sessionID, this.config.bootstrap = ZZ
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, qZ = !0
          } finally {
            var EZ, tZ;
            this._isConsentTransition = uZ, vZ && (null === (EZ = this.persistence) || void 0 === EZ || null === (tZ = EZ._endCookieSyncSuppression) || void 0 === tZ || tZ.call(EZ, qZ))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ZZ) {
          var fZ = this;
          return TQ((function*() {
            if (!fZ.__loaded) return void Yp.uninitializedWarning("posthog.shutdown");
            fZ._isShutdown = !0, clearTimeout(fZ._extensionInitTimeout), fZ._extensionInitTimeout = void 0;
            const ZZ = fZ._featureFlagsReloadingUnsubscribe;
            fZ._featureFlagsReloadingUnsubscribe = void 0;
            for (const QZ of [() => {
                var ZZ;
                return null === (ZZ = fZ.sessionRecording) || void 0 === ZZ ? void 0 : ZZ.dispose()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.logs) || void 0 === ZZ ? void 0 : ZZ.flushLogs("sendBeacon")
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.metrics) || void 0 === ZZ ? void 0 : ZZ.flush("sendBeacon")
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.metrics) || void 0 === ZZ ? void 0 : ZZ.dispose()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.logs) || void 0 === ZZ ? void 0 : ZZ.dispose()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.surveys) || void 0 === ZZ ? void 0 : ZZ.dispose()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.autocapture) || void 0 === ZZ ? void 0 : ZZ.dispose()
              }, () => null == ZZ ? void 0 : ZZ(), () => {
                var ZZ;
                return null === (ZZ = fZ._requestQueue) || void 0 === ZZ ? void 0 : ZZ.unload()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ._retryQueue) || void 0 === ZZ ? void 0 : ZZ.unload()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.featureFlags) || void 0 === ZZ ? void 0 : ZZ.destroy()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.persistence) || void 0 === ZZ ? void 0 : ZZ.destroy()
              }, () => {
                var ZZ;
                return null === (ZZ = fZ.sessionPersistence) || void 0 === ZZ ? void 0 : ZZ.destroy()
              }]) try {
              const ZZ = QZ();
              ZZ && cQ(ZZ.then) && ZZ.then(void 0, (ZZ => {
                Yp.error("Error during shutdown", ZZ)
              }))
            } catch (ZZ) {
              Yp.error("Error during shutdown", ZZ)
            }
          }))()
        }
        setIdentity(ZZ, fZ) {
          var QZ;
          delete this.config.identity_claims, this.config.identity_distinct_id = ZZ, this.config.identity_hash = fZ, this.alias(ZZ), null === (QZ = this.conversations) || void 0 === QZ || QZ._onIdentityChanged()
        }
        clearIdentity() {
          var ZZ;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ZZ = this.conversations) || void 0 === ZZ || ZZ._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = this.sessionManager) || void 0 === fZ ? void 0 : fZ.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ZZ ? ZZ : ""
        }
        get_session_replay_url(ZZ) {
          if (!this.sessionManager) return "";
          const {
            sessionId: fZ,
            sessionStartTimestamp: QZ
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let aZ = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${fZ}`);
          if ((null == ZZ ? void 0 : ZZ.withTimestamp) && QZ) {
            var sZ;
            const fZ = null !== (sZ = ZZ.timestampLookBack) && void 0 !== sZ ? sZ : 10;
            if (!QZ) return aZ;
            aZ += `?t=${Math.max(Math.floor(((new Date).getTime()-QZ)/1e3)-fZ,0)}`
          }
          return aZ
        }
        alias(ZZ, fZ) {
          return ZZ === this.get_property("$people_distinct_id") ? (Yp.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (WQ(fZ) && (fZ = this.get_distinct_id()), ZZ !== fZ ? (this._register_single(SZ, ZZ), this.capture("$create_alias", {
            alias: ZZ,
            distinct_id: fZ
          })) : (Yp.warn("alias matches current distinct_id - skipping api call."), this.identify(ZZ), -1)) : void 0
        }
        set_config(ZZ) {
          const fZ = ns({}, this.config);
          if (bQ(ZZ)) {
            var QZ, aZ, sZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ;
            Rp(this.config, mI(ZZ));
            const JZ = this._is_persistence_disabled();
            if (this.persistence) {
              const ZZ = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var zZ, hZ;
              if (ZZ && this.sessionPersistence !== this.persistence && (null === (zZ = this.sessionPersistence) || void 0 === zZ || zZ.remove(), null === (hZ = this.sessionPersistence) || void 0 === hZ || hZ.destroy()), this.persistence.update_config(this.config, fZ, JZ), ZZ) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new nN(ns(ns({}, this.config), {}, {
                persistence: "sessionStorage"
              }), JZ, !1);
              else {
                var oZ;
                null === (oZ = this.sessionPersistence) || void 0 === oZ || oZ.update_config(ns(ns({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), ns(ns({}, fZ), {}, {
                  persistence: "sessionStorage"
                }), JZ)
              }
            }
            const cZ = this._checkLocalStorageForDebug(this.config.debug);
            var nZ;
            EQ(cZ) && (this.config.debug = cZ), EQ(this.config.debug) && (this.config.debug ? (GZ.DEBUG = !0, uy._is_supported() && uy._set("ph_debug", !0), Yp.info("set_config", {
              config: ZZ,
              oldConfig: fZ,
              newConfig: ns({}, this.config)
            })) : (GZ.DEBUG = !1, uy._is_supported() && uy._remove("ph_debug"))), null === (QZ = this.featureFlags) || void 0 === QZ || null === (aZ = QZ.updateConfig) || void 0 === aZ || aZ.call(QZ, this.config, this._shouldDisableFlags()), null === (sZ = this.exceptionObserver) || void 0 === sZ || sZ.onConfigChange(), null === (pZ = this.exceptions) || void 0 === pZ || pZ.onConfigChange(), null === (yZ = this.metrics) || void 0 === yZ || yZ.onConfigChange(), null === (rZ = this.webMCP) || void 0 === rZ || rZ.startIfEnabled(), null === (NZ = this.sessionRecording) || void 0 === NZ || NZ.startIfEnabledOrStop(), null === (gZ = this.tracingHeaders) || void 0 === gZ || gZ.startIfEnabledOrStop(), null === (IZ = this.autocapture) || void 0 === IZ || IZ.startIfEnabled(), null === (CZ = this.heatmaps) || void 0 === CZ || CZ.startIfEnabled(), ("capture_pageview" in ZZ || "disable_capture_url_hashes" in ZZ) && (null === (nZ = this.historyAutocapture) || void 0 === nZ || nZ.startIfEnabledOrStop()), null === (KZ = this.exceptionObserver) || void 0 === KZ || KZ.startIfEnabledOrStop(), null === (vZ = this.deadClicksAutocapture) || void 0 === vZ || vZ.startIfEnabledOrStop(), null === (uZ = this.surveys) || void 0 === uZ || uZ.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (qZ = this.externalIntegrations) || void 0 === qZ || qZ.startIfEnabledOrStop(), !fZ.segment && this.config.segment && this.persistence && er(this, XI, !1)
          }
        }
        _overrideSDKInfo(ZZ, fZ) {
          GZ.LIB_NAME = ZZ, GZ.LIB_VERSION = fZ
        }
        startSessionRecording(ZZ) {
          const fZ = !0 === ZZ,
            QZ = {
              sampling: fZ || !!(null == ZZ ? void 0 : ZZ.sampling),
              linked_flag: fZ || !!(null == ZZ ? void 0 : ZZ.linked_flag),
              url_trigger: fZ || !!(null == ZZ ? void 0 : ZZ.url_trigger),
              event_trigger: fZ || !!(null == ZZ ? void 0 : ZZ.event_trigger)
            };
          var aZ, sZ, GZ, pZ, yZ;
          Object.values(QZ).some(Boolean) && (null === (aZ = this.sessionManager) || void 0 === aZ || aZ.checkAndGetSessionAndWindowId(), QZ.sampling && (null === (sZ = this.sessionRecording) || void 0 === sZ || sZ.overrideSampling()), QZ.linked_flag && (null === (GZ = this.sessionRecording) || void 0 === GZ || GZ.overrideLinkedFlag()), QZ.url_trigger && (null === (pZ = this.sessionRecording) || void 0 === pZ || pZ.overrideTrigger("url")), QZ.event_trigger && (null === (yZ = this.sessionRecording) || void 0 === yZ || yZ.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var ZZ;
          return !!(null === (ZZ = this.sessionRecording) || void 0 === ZZ ? void 0 : ZZ.started)
        }
        captureException(ZZ, fZ) {
          try {
            if (!this.exceptions) return;
            const QZ = this.exceptions.buildProperties(ZZ, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(ns(ns({}, QZ), fZ))
          } catch (ZZ) {
            return
          }
        }
        addExceptionStep(ZZ, fZ) {
          var QZ;
          null === (QZ = this.exceptions) || void 0 === QZ || QZ.addExceptionStep(ZZ, fZ)
        }
        captureLog(ZZ) {
          var fZ;
          null === (fZ = this.logs) || void 0 === fZ || fZ.captureLog(ZZ)
        }
        get logger() {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = this.logs) || void 0 === QZ ? void 0 : QZ.logger) && void 0 !== fZ ? fZ : ZZ._noopLogger
        }
        startExceptionAutocapture(ZZ) {
          this.set_config({
            capture_exceptions: null == ZZ || ZZ
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(ZZ) {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = this.toolbar) || void 0 === QZ ? void 0 : QZ.loadToolbar(ZZ)) && void 0 !== fZ && fZ
        }
        get_property(ZZ) {
          var fZ;
          return null === (fZ = this.persistence) || void 0 === fZ ? void 0 : fZ.props[ZZ]
        }
        getSessionProperty(ZZ) {
          var fZ;
          return null === (fZ = this.sessionPersistence) || void 0 === fZ ? void 0 : fZ.props[ZZ]
        }
        toString() {
          var ZZ;
          let fZ = null !== (ZZ = this.config.name) && void 0 !== ZZ ? ZZ : OI;
          return fZ !== OI && (fZ = "posthog." + fZ), fZ
        }
        _isIdentified() {
          var ZZ, fZ;
          return "identified" === (null === (ZZ = this.persistence) || void 0 === ZZ ? void 0 : ZZ.get_property("$user_state")) || "identified" === (null === (fZ = this.sessionPersistence) || void 0 === fZ ? void 0 : fZ.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ZZ, fZ;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && AQ(this.getGroups()) && !(null === (ZZ = this.persistence) || void 0 === ZZ || null === (ZZ = ZZ.props) || void 0 === ZZ ? void 0 : ZZ.__alias) && !(null === (fZ = this.persistence) || void 0 === fZ || null === (fZ = fZ.props) || void 0 === fZ ? void 0 : fZ.$epp))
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
        _requirePersonProcessing(ZZ) {
          return "never" === this.config.person_profiles ? (Yp.error(ZZ + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Wf, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ZZ = this.consent.isOptedOut();
          return this.config.disable_persistence || ZZ && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ZZ, fZ;
          const QZ = this._is_persistence_disabled();
          var aZ, sZ, GZ;
          return this.is_capturing() || null === (aZ = this.logs) || void 0 === aZ || aZ._onOptOut(), (null === (ZZ = this.persistence) || void 0 === ZZ ? void 0 : ZZ._disabled) !== QZ && (null === (sZ = this.persistence) || void 0 === sZ || sZ.set_disabled(QZ)), (null === (fZ = this.sessionPersistence) || void 0 === fZ ? void 0 : fZ._disabled) !== QZ && (null === (GZ = this.sessionPersistence) || void 0 === GZ || GZ.set_disabled(QZ)), this._persistSessionRegisteredPropKeys(), QZ
        }
        opt_in_capturing(fZ) {
          var QZ;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var aZ, sZ, GZ, pZ, yZ, rZ;
              null === (aZ = this.sessionRecording) || void 0 === aZ || aZ.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (sZ = this.sessionManager) || void 0 === sZ || sZ.destroy(), null === (GZ = this.pageViewManager) || void 0 === GZ || GZ.destroy(), this.sessionManager = new ZI(this), this.pageViewManager = new Er(this), this.persistence && (this.sessionPropsManager = new xg(this, this.sessionManager, this.persistence));
              const fZ = null !== (pZ = null === (yZ = this.config.__extensionClasses) || void 0 === yZ ? void 0 : yZ.sessionRecording) && void 0 !== pZ ? pZ : null === (rZ = ZZ.__defaultExtensionClasses) || void 0 === rZ ? void 0 : rZ.sessionRecording;
              var NZ, gZ;
              fZ && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new fZ(this)), this._lastRemoteConfig && (null === (NZ = this.sessionRecording) || void 0 === NZ || null === (gZ = NZ.onRemoteConfig) || void 0 === gZ || gZ.call(NZ, this._lastRemoteConfig)))
            }
            var IZ, CZ;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (QZ = this.sessionRecording) || void 0 === QZ || QZ.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (IZ = this.surveys) || void 0 === IZ || IZ.loadIfEnabled()), (WQ(null == fZ ? void 0 : fZ.captureEventName) || (null == fZ ? void 0 : fZ.captureEventName)) && this.capture(null !== (CZ = null == fZ ? void 0 : fZ.captureEventName) && void 0 !== CZ ? CZ : "$opt_in", null == fZ ? void 0 : fZ.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Yp.warn(dI)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Yp.warn(dI)
        }
        _enterCookielessMode() {
          var ZZ, fZ;
          const QZ = this.sessionRecording;
          null == QZ || QZ.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Sf,
            $device_id: null
          }), this._removeExtension(QZ), this.sessionRecording = void 0, null === (ZZ = this.sessionManager) || void 0 === ZZ || ZZ.destroy(), null === (fZ = this.pageViewManager) || void 0 === fZ || fZ.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const ZZ = this.consent.consent;
          return 1 === ZZ ? "granted" : 0 === ZZ ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return ZQ ? fI(ZQ, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          fQ && ("visible" === fQ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(mf, {
            title: fQ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (fQ.removeEventListener(JZ, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Zy(fQ, JZ, this._visibilityStateListener)))
        }
        debug(ZZ) {
          !1 === ZZ ? (null == jf || jf.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == jf || jf.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ZZ = this._originalUserConfig || {};
          return "advanced_disable_flags" in ZZ ? !!ZZ.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Yp.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = fZ in ZZ && !MQ(ZZ[fZ]),
              pZ = QZ in ZZ && !MQ(ZZ[QZ]);
            return GZ ? ZZ[fZ] : !!pZ && (sZ && sZ.warn(`Config field '${QZ}' is deprecated. Please use '${fZ}' instead. The old field will be removed in a future major version.`), ZZ[QZ])
          }(ZZ, "advanced_disable_flags", "advanced_disable_decide", 0, Yp)
        }
        _runBeforeSend(ZZ) {
          var fZ;
          if (MQ(this.config.before_send)) return ZZ;
          const QZ = Object.keys(null !== (fZ = ZZ.properties) && void 0 !== fZ ? fZ : {}).filter(iQ),
            aZ = JQ(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let sZ = ZZ;
          for (const GZ of aZ) try {
            if (sZ = GZ(sZ), MQ(sZ)) {
              const fZ = `Event '${ZZ.event}' was rejected in beforeSend function`;
              return tQ(ZZ.event) ? Yp.warn(`${fZ}. This can cause unexpected behavior.`) : Yp.info(fZ), null
            }
            sZ.properties && !AQ(sZ.properties) || Yp.warn(`Event '${ZZ.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (fZ) {
            return Yp.error(`Error in beforeSend function for event '${ZZ.event}':`, fZ), null
          }
          for (const GZ of QZ)
            if (sZ.properties && MQ(sZ.properties[GZ])) return Yp.warn(`Event '${ZZ.event}' had its '${GZ}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return sZ
        }
        getPageViewId() {
          var ZZ;
          return null === (ZZ = this.pageViewManager._currentPageview) || void 0 === ZZ ? void 0 : ZZ.pageViewId
        }
        captureTraceFeedback(ZZ, fZ) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ZZ),
            $ai_feedback_text: fZ
          })
        }
        captureTraceMetric(ZZ, fZ, QZ) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ZZ),
            $ai_metric_name: fZ,
            $ai_metric_value: String(QZ)
          })
        }
        _checkLocalStorageForDebug(ZZ) {
          const fZ = EQ(ZZ) && !ZZ,
            QZ = uy._is_supported() && "true" === uy._get("ph_debug");
          return !fZ && (!!QZ || ZZ)
        }
      };
    xI.__defaultExtensionClasses = {}, xI._noopLogger = (() => {
        const ZZ = () => {};
        return {
          trace: ZZ,
          debug: ZZ,
          info: ZZ,
          warn: ZZ,
          error: ZZ,
          fatal: ZZ
        }
      })(),
      function(ZZ, fZ) {
        for (let QZ = 0; fZ.length > QZ; QZ++) ZZ.prototype[fZ[QZ]] = lp(ZZ.prototype[fZ[QZ]])
      }(xI, ["identify"]);
    var wI = class {
      constructor(ZZ) {
        this.disabled = !1 === ZZ;
        const fZ = bQ(ZZ) ? ZZ : {};
        this.thresholdPx = fZ.threshold_px || 30, this.timeoutMs = fZ.timeout_ms || 1e3, this.clickCount = fZ.click_count || 3, this.clicks = []
      }
      isRageClick(ZZ, fZ, QZ) {
        if (this.disabled) return !1;
        const aZ = this.clicks[this.clicks.length - 1];
        if (aZ && Math.abs(ZZ - aZ.x) + Math.abs(fZ - aZ.y) < this.thresholdPx && this.timeoutMs > QZ - aZ.timestamp) {
          if (this.clicks.push({
              x: ZZ,
              y: fZ,
              timestamp: QZ
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ZZ,
          y: fZ,
          timestamp: QZ
        }];
        return !1
      }
    };
    const jI = "$copy_autocapture",
      BI = Op("[AutoCapture]");

    function ZC(ZZ, fZ) {
      return fZ.length > ZZ ? fZ.slice(0, ZZ) + "..." : fZ
    }

    function fC(ZZ) {
      if (ZZ.previousElementSibling) return ZZ.previousElementSibling;
      let fZ = ZZ;
      do {
        fZ = fZ.previousSibling
      } while (fZ && !ty(fZ));
      return fZ
    }
    var QC = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ZZ) {
          var fZ;
          if (!Nr(ZZ)) return !0;
          const QZ = null !== (fZ = this._refreshConfig().css_selector_ignorelist) && void 0 !== fZ ? fZ : ly,
            aZ = new Set;
          let sZ = ZZ;
          for (; sZ;) {
            if (aZ.size >= 1e3 || aZ.has(sZ)) return !0;
            aZ.add(sZ);
            const ZZ = sZ,
              fZ = Vy(ZZ);
            if (vQ(fZ, "ph-no-capture") || vQ(fZ, "ph-sensitive") || gr(ZZ) || QZ.some((fZ => Ty(ZZ, fZ)))) return !0;
            const GZ = sZ.parentNode;
            sZ = Py(GZ) ? GZ.host : GZ && ty(GZ) ? GZ : null
          }
          return !1
        }
        _trackPointer(ZZ) {
          if (!this.isEnabled || "pointercancel" === ZZ.type) return void this._clearPointer();
          if ("pointerdown" === ZZ.type) {
            this._clearPointer();
            const QZ = Oy(ZZ);
            var fZ;
            return void(ZZ.isPrimary && 0 === ZZ.button && !ZZ.ctrlKey && QZ && ty(QZ) && (this._pointerDown = {
              target: QZ,
              excluded: this._isExcludedPointerTarget(QZ),
              id: ZZ.pointerId,
              x: ZZ.clientX,
              y: ZZ.clientY,
              released: !1,
              distinctId: null === (fZ = this._client) || void 0 === fZ ? void 0 : fZ.distinctId
            }))
          }
          const QZ = this._pointerDown;
          QZ && (ZZ.pointerId !== QZ.id || Math.abs(ZZ.clientX - QZ.x) > 5 || Math.abs(ZZ.clientY - QZ.y) > 5 ? this._clearPointer() : "pointerup" === ZZ.type && (QZ.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ZZ) {
          var fZ;
          const QZ = this._pointerDown;
          this._clearPointer();
          const aZ = Oy(ZZ);
          if ((null == QZ ? void 0 : QZ.released) && QZ.target.isConnected && QZ.distinctId === (null === (fZ = this._client) || void 0 === fZ ? void 0 : fZ.distinctId) && ZZ.pointerId === QZ.id && (ZZ.detail > 0 || "touch" === ZZ.pointerType || "pen" === ZZ.pointerType) && 0 === ZZ.button && 5 >= Math.abs(ZZ.clientX - QZ.x) && 5 >= Math.abs(ZZ.clientY - QZ.y) && aZ && (iy(aZ, "html") || iy(aZ, "body"))) {
            var sZ;
            if (QZ.excluded) return null;
            const ZZ = null !== (sZ = this._refreshConfig().css_selector_ignorelist) && void 0 !== sZ ? sZ : ly;
            return [aZ, null == fQ ? void 0 : fQ.documentElement, null == fQ ? void 0 : fQ.body].some((fZ => {
              if (!fZ) return !1;
              const QZ = Vy(fZ);
              return vQ(QZ, "ph-no-capture") || vQ(QZ, "ph-sensitive") || !Nr(fZ) || gr(fZ) || ZZ.some((ZZ => Ty(fZ, ZZ)))
            })) ? null : QZ.target
          }
        }
        constructor(ZZ) {
          this._configSource = ZZ, this.name = cI, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new wI(this._config.rageclick), this._elementSelectors = null
        }
        setup(ZZ) {
          this._compileUrlPatterns(), this._client = ZZ;
          const fZ = ZZ.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? fZ.dispose() : (this._remoteConfigSubscription = fZ, this.startIfEnabled())
        }
        dispose() {
          var ZZ;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ZZ = this._remoteConfigSubscription) || void 0 === ZZ || ZZ.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ZZ, fZ;
          return this._refreshConfig(), this._config.url_allowlist = null === (ZZ = this._config.url_allowlist) || void 0 === ZZ ? void 0 : ZZ.map((ZZ => new RegExp(ZZ))), this._config.url_ignorelist = null === (fZ = this._config.url_ignorelist) || void 0 === fZ ? void 0 : fZ.map((ZZ => new RegExp(ZZ))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void BI.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!jf || !fQ) return;
          const ZZ = this._domEventHandler = ZZ => {
            ZZ = ZZ || (null == jf ? void 0 : jf.event);
            try {
              if ("blur" === ZZ.type) return void this._clearPointer();
              if (0 === ZZ.type.indexOf("pointer")) return void this._trackPointer(ZZ);
              const fZ = "click" === ZZ.type ? this._recoverClickTarget(ZZ) : void 0;
              if (eQ(fZ)) return;
              this._captureEvent(ZZ, "$autocapture", fZ)
            } catch (ZZ) {
              BI.error("Failed to capture event", ZZ)
            }
          };
          if (Zy(jf, "blur", ZZ), Zy(fQ, "submit", ZZ, {
              capture: !0
            }), Zy(fQ, "change", ZZ, {
              capture: !0
            }), Zy(fQ, "click", ZZ, {
              capture: !0
            }), Tp(["pointerdown", "pointermove", "pointerup", "pointercancel"], (fZ => {
              Zy(fQ, fZ, ZZ, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ZZ = this._copiedTextHandler = ZZ => {
              ZZ = ZZ || (null == jf ? void 0 : jf.event);
              try {
                this._captureEvent(ZZ, jI)
              } catch (ZZ) {
                BI.error("Failed to capture clipboard event", ZZ)
              }
            };
            Zy(fQ, "copy", ZZ, {
              capture: !0
            }), Zy(fQ, "cut", ZZ, {
              capture: !0
            }), Zy(fQ, "paste", ZZ, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == jf || jf.removeEventListener("blur", this._domEventHandler), Tp(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ZZ => {
            null == fQ || fQ.removeEventListener(ZZ, this._domEventHandler, !0)
          })), null == fQ || fQ.removeEventListener("submit", this._domEventHandler, !0), null == fQ || fQ.removeEventListener("change", this._domEventHandler, !0), null == fQ || fQ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == fQ || fQ.removeEventListener("copy", this._copiedTextHandler, !0), null == fQ || fQ.removeEventListener("cut", this._copiedTextHandler, !0), null == fQ || fQ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ZZ) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ZZ.ok) return void this.startIfEnabled();
          const fZ = ZZ.config;
          fZ.elementsChainAsString && (this._elementsChainAsString = fZ.elementsChainAsString);
          const QZ = fZ.autocapture_opt_out;
          var aZ;
          EQ(QZ) && (null === (aZ = this._client) || void 0 === aZ || aZ.kv.set("$autocapture_disabled_server_side", QZ), this._isDisabledServerSide = QZ), this.startIfEnabled()
        }
        setElementSelectors(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ZZ.size ? this._elementSelectorsByOwner.set(fZ, new Set(ZZ)) : this._elementSelectorsByOwner.delete(fZ);
          const QZ = new Set;
          this._elementSelectorsByOwner.forEach((ZZ => {
            ZZ.forEach((ZZ => QZ.add(ZZ)))
          })), this._elementSelectors = QZ
        }
        getElementSelectors(ZZ, fZ) {
          var QZ;
          const aZ = [];
          return null === (QZ = this._elementSelectors) || void 0 === QZ || QZ.forEach((QZ => {
            const sZ = null == fQ ? void 0 : fQ.querySelectorAll(QZ);
            null == sZ || sZ.forEach((sZ => {
              ZZ !== sZ && fZ !== sZ || vQ(aZ, QZ) || aZ.push(QZ)
            }))
          })), aZ
        }
        get isEnabled() {
          var ZZ, fZ;
          if (this._disposed) return !1;
          const QZ = null === (ZZ = this._client) || void 0 === ZZ ? void 0 : ZZ.kv.get(tZ),
            aZ = this._isDisabledServerSide,
            sZ = this._refreshConfig();
          if (!sZ.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const GZ = sZ.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (eQ(aZ) && !EQ(QZ) && !GZ) return !1;
          const pZ = null !== (fZ = this._isDisabledServerSide) && void 0 !== fZ ? fZ : !!QZ;
          return !!sZ.enabled && !pZ
        }
        _captureEvent(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let aZ = QZ || Oy(ZZ);
          Hy(aZ) && (aZ = aZ.parentNode || null);
          const sZ = this._compileUrlPatterns();
          var GZ;
          "$autocapture" === fZ && "click" === ZZ.type && ZZ instanceof MouseEvent && sZ.rageclick && (null === (GZ = this.rageclicks) || void 0 === GZ ? void 0 : GZ.isRageClick(ZZ.clientX, ZZ.clientY, ZZ.timeStamp || (new Date).getTime())) && pr(aZ, sZ.rageclick) && this._captureEvent(ZZ, "$rageclick", QZ);
          const pZ = fZ === jI,
            yZ = pZ ? ns(ns({}, sZ), {}, {
              dom_event_allowlist: void 0
            }) : sZ;
          if (aZ && function(ZZ, fZ, QZ, aZ, sZ, GZ) {
              var pZ;
              if (!jf || yr(ZZ)) return !1;
              if ((null == QZ ? void 0 : QZ.url_allowlist) && !ky(QZ.url_allowlist, GZ)) return !1;
              if ((null == QZ ? void 0 : QZ.url_ignorelist) && ky(QZ.url_ignorelist, GZ)) return !1;
              if (null == QZ ? void 0 : QZ.dom_event_allowlist) {
                const ZZ = QZ.dom_event_allowlist;
                if (ZZ && !ZZ.some((ZZ => fZ.type === ZZ))) return !1
              }
              const {
                parentIsUsefulElement: yZ,
                targetElementList: rZ
              } = rr(ZZ, aZ);
              if (! function(ZZ, fZ) {
                  const QZ = null == fZ ? void 0 : fZ.element_allowlist;
                  if (WQ(QZ)) return !0;
                  for (const aZ of ZZ)
                    if (QZ.some((ZZ => aZ.tagName.toLowerCase() === ZZ))) return !0;
                  return !1
                }(rZ, QZ)) return !1;
              if (!Ry(rZ, null == QZ ? void 0 : QZ.css_selector_allowlist)) return !1;
              if (Ry(rZ, null !== (pZ = null == QZ ? void 0 : QZ.css_selector_ignorelist) && void 0 !== pZ ? pZ : ly)) return !1;
              try {
                const QZ = jf.getComputedStyle(ZZ);
                if (QZ && "pointer" === QZ.getPropertyValue("cursor") && "click" === fZ.type) return !0
              } catch (ZZ) {}
              const NZ = ZZ.tagName.toLowerCase();
              switch (NZ) {
                case "html":
                  return !1;
                case "form":
                  return (sZ || ["submit"]).indexOf(fZ.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (sZ || ["change", "click"]).indexOf(fZ.type) >= 0;
                default:
                  return yZ ? (sZ || ["click"]).indexOf(fZ.type) >= 0 : (sZ || ["click"]).indexOf(fZ.type) >= 0 && (Fy.indexOf(NZ) > -1 || "true" === ZZ.getAttribute("contenteditable"))
              }
            }(aZ, ZZ, yZ, pZ, pZ ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: sZ.getCurrentUrl
              }
            })) {
            var rZ;
            const {
              props: QZ,
              explicitNoCapture: GZ,
              target: pZ
            } = function(ZZ, fZ) {
              let {
                e: QZ,
                maskAllElementAttributes: aZ,
                maskAllText: sZ,
                elementAttributeIgnoreList: GZ,
                elementsChainAsString: pZ,
                disableCaptureUrlHashes: yZ
              } = fZ;
              var rZ, NZ;
              if (!ty(ZZ)) return {
                props: {}
              };
              const gZ = [ZZ],
                IZ = new Set([ZZ]);
              let CZ = ZZ;
              for (; CZ.parentNode && !iy(CZ, "body") && 1e3 > gZ.length;)
                if (Py(CZ.parentNode)) {
                  const ZZ = CZ.parentNode.host;
                  if (IZ.has(ZZ)) break;
                  IZ.add(ZZ), gZ.push(ZZ), CZ = ZZ
                } else {
                  if (!ty(CZ.parentNode)) break;
                  if (IZ.has(CZ.parentNode)) break;
                  IZ.add(CZ.parentNode), gZ.push(CZ.parentNode), CZ = CZ.parentNode
                } const KZ = "click" === QZ.type && "http://www.w3.org/2000/svg" === ZZ.namespaceURI ? gZ.findIndex((ZZ => iy(ZZ, "button") || iy(ZZ, "a"))) : -1;
              KZ > 0 && (sZ = sZ || gZ.slice(0, KZ + 1).some((ZZ => !Nr(ZZ) || gr(ZZ))));
              const vZ = [],
                uZ = {};
              let qZ, zZ = !1,
                hZ = !1;
              if (Tp(gZ, (ZZ => {
                  const fZ = Nr(ZZ);
                  if (iy(ZZ, "a") && !aZ && !(null == GZ ? void 0 : GZ.includes("href"))) {
                    const QZ = ZZ.getAttribute("href");
                    zZ = !!(fZ && QZ && hr(QZ)) && (yZ ? Cs(QZ) : QZ)
                  }
                  vQ(Vy(ZZ), "ph-no-capture") && (hZ = !0), vZ.push(function(ZZ, fZ, QZ, aZ) {
                    let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const GZ = ZZ.tagName.toLowerCase(),
                      pZ = {
                        tag_name: GZ
                      };
                    Fy.indexOf(GZ) > -1 && !QZ && (pZ.$el_text = "a" === GZ.toLowerCase() || "button" === GZ.toLowerCase() ? ZC(1024, or(ZZ)) : ZC(1024, Yy(ZZ)));
                    const yZ = Vy(ZZ);
                    fZ || (null == aZ ? void 0 : aZ.includes("class")) || 0 >= yZ.length || (pZ.classes = yZ.filter((function(ZZ) {
                      return "" !== ZZ
                    }))), Tp(ZZ.attributes, (function(QZ) {
                      var GZ;
                      if ((!gr(ZZ) || -1 !== ["name", "id", "class", "aria-label"].indexOf(QZ.name)) && !(null == aZ ? void 0 : aZ.includes(QZ.name)) && !fZ && hr(QZ.value) && (!SQ(GZ = QZ.name) || "_ngcontent" !== GZ.substring(0, 10) && "_nghost" !== GZ.substring(0, 7))) {
                        let ZZ = QZ.value;
                        "class" === QZ.name && (ZZ = Uy(ZZ).join(" ")), pZ["attr__" + QZ.name] = ZC(1024, "href" === QZ.name && sZ ? Cs(ZZ) : ZZ)
                      }
                    }));
                    let rZ = 1,
                      NZ = 1,
                      gZ = ZZ;
                    for (; gZ = fC(gZ);) rZ++, gZ.tagName === ZZ.tagName && NZ++;
                    return pZ.nth_child = rZ, pZ.nth_of_type = NZ, pZ
                  }(ZZ, aZ, sZ, GZ, yZ)), Tp(function(ZZ) {
                    if (!Nr(ZZ)) return {};
                    const fZ = {};
                    return Tp(ZZ.attributes, (function(ZZ) {
                      if (ZZ.name && 0 === ZZ.name.indexOf("data-ph-capture-attribute")) {
                        const QZ = ZZ.name.replace("data-ph-capture-attribute-", ""),
                          aZ = ZZ.value;
                        QZ && aZ && hr(aZ) && (fZ[QZ] = aZ)
                      }
                    })), fZ
                  }(ZZ), ((ZZ, fZ) => {
                    ({}).hasOwnProperty.call(uZ, fZ) || (uZ[fZ] = ZZ)
                  }))
                })), hZ) return {
                props: {},
                explicitNoCapture: hZ
              };
              if (KZ > 0 && (ZZ = gZ[KZ], vZ.splice(0, KZ)), sZ || (vZ[0].$el_text = iy(ZZ, "a") || iy(ZZ, "button") ? or(ZZ) : Yy(ZZ)), zZ) {
                var oZ, nZ;
                vZ[0].attr__href = zZ;
                const ZZ = null === (oZ = Or(zZ)) || void 0 === oZ ? void 0 : oZ.host,
                  fZ = null == jf || null === (nZ = jf.location) || void 0 === nZ ? void 0 : nZ.host;
                ZZ && fZ && ZZ !== fZ && (qZ = zZ)
              }
              return {
                props: Rp((cZ = QZ.type, {
                  $event_type: cZ,
                  $ce_version: 1
                }), pZ ? {} : {
                  $elements: vZ
                }, {
                  $elements_chain: (JZ = vZ, JQ(JZ) ? function(ZZ) {
                    return ZZ.map((ZZ => {
                      var fZ, QZ;
                      let aZ = "";
                      if (ZZ.tag_name && (aZ += ZZ.tag_name), ZZ.attr_class) {
                        ZZ.attr_class.sort();
                        for (const fZ of ZZ.attr_class) aZ += `.${fZ.replace(/"/g,"")}`
                      }
                      const sZ = ns(ns(ns(ns({}, ZZ.text ? {
                          text: ZZ.text
                        } : {}), {}, {
                          "nth-child": null !== (fZ = ZZ.nth_child) && void 0 !== fZ ? fZ : 0,
                          "nth-of-type": null !== (QZ = ZZ.nth_of_type) && void 0 !== QZ ? QZ : 0
                        }, ZZ.href ? {
                          href: ZZ.href
                        } : {}), ZZ.attr_id ? {
                          attr_id: ZZ.attr_id
                        } : {}), ZZ.attributes),
                        GZ = {};
                      return mp(sZ).sort(((ZZ, fZ) => {
                        let [QZ] = ZZ, [aZ] = fZ;
                        return function(ZZ, fZ) {
                          return fZ > ZZ ? -1 : ZZ > fZ ? 1 : 0
                        }(QZ, aZ)
                      })).forEach((ZZ => {
                        let [fZ, QZ] = ZZ;
                        return GZ[Jr(fZ.toString())] = Jr(QZ.toString())
                      })), aZ += ":", aZ += mp(GZ).map((ZZ => {
                        let [fZ, QZ] = ZZ;
                        return `${fZ}="${QZ}"`
                      })).join(""), aZ
                    })).join(";")
                  }(function(ZZ) {
                    return ZZ.map((ZZ => {
                      var fZ, QZ;
                      const aZ = {
                        text: null === (fZ = ZZ.$el_text) || void 0 === fZ ? void 0 : fZ.slice(0, 400),
                        tag_name: ZZ.tag_name,
                        href: null === (QZ = ZZ.attr__href) || void 0 === QZ ? void 0 : QZ.slice(0, 2048),
                        attr_class: cr(ZZ),
                        attr_id: ZZ.attr__id,
                        nth_child: ZZ.nth_child,
                        nth_of_type: ZZ.nth_of_type,
                        attributes: {}
                      };
                      return mp(ZZ).filter((ZZ => {
                        let [fZ] = ZZ;
                        return 0 === fZ.indexOf("attr__")
                      })).forEach((ZZ => {
                        let [fZ, QZ] = ZZ;
                        return aZ.attributes[fZ] = QZ
                      })), aZ
                    }))
                  }(JZ)) : "")
                }, (null === (rZ = vZ[0]) || void 0 === rZ ? void 0 : rZ.$el_text) ? {
                  $el_text: null === (NZ = vZ[0]) || void 0 === NZ ? void 0 : NZ.$el_text
                } : {}, qZ && "click" === QZ.type ? {
                  $external_click_url: qZ
                } : {}, uZ),
                target: ZZ
              };
              var JZ, cZ
            }(aZ, {
              e: ZZ,
              maskAllElementAttributes: sZ.maskAllElementAttributes,
              maskAllText: sZ.maskAllText,
              elementAttributeIgnoreList: sZ.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: sZ.disableCaptureUrlHashes
            });
            if (GZ) return !1;
            const yZ = this.getElementSelectors(aZ, pZ);
            if (yZ && yZ.length > 0 && (QZ.$element_selectors = yZ), fZ === jI) {
              const fZ = ZZ.type || "clipboard";
              if ("paste" !== fZ) {
                var NZ, gZ;
                const ZZ = null == jf || null === (NZ = jf.getSelection()) || void 0 === NZ ? void 0 : NZ.toString(),
                  fZ = Dy(ZZ);
                if (!fZ) return !1;
                QZ.$selected_content = fZ, QZ.$clipboard_text_length = null !== (gZ = null == ZZ ? void 0 : ZZ.length) && void 0 !== gZ ? gZ : 0
              }
              QZ.$copy_type = fZ
            }
            return null === (rZ = this._client) || void 0 === rZ || rZ.capture(fZ, QZ), !0
          }
        }
        isBrowserSupported() {
          return cQ(null == fQ ? void 0 : fQ.querySelectorAll)
        }
      },
      aC = class {
        constructor(ZZ) {
          this._instance = ZZ
        }
        refresh(ZZ) {
          const fZ = this._instance.config,
            QZ = bQ(fZ.autocapture) ? fZ.autocapture : void 0;
          ZZ.enabled = !!fZ.autocapture, ZZ.rageclick = fZ.rageclick, ZZ.maskAllElementAttributes = fZ.mask_all_element_attributes, ZZ.maskAllText = fZ.mask_all_text, ZZ.disableCaptureUrlHashes = fZ.disable_capture_url_hashes, ZZ.getCurrentUrl = fZ.get_current_url, ZZ.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ZZ.url_allowlist = null == QZ ? void 0 : QZ.url_allowlist, ZZ.url_ignorelist = null == QZ ? void 0 : QZ.url_ignorelist, ZZ.dom_event_allowlist = null == QZ ? void 0 : QZ.dom_event_allowlist, ZZ.element_allowlist = null == QZ ? void 0 : QZ.element_allowlist, ZZ.css_selector_allowlist = null == QZ ? void 0 : QZ.css_selector_allowlist, ZZ.css_selector_ignorelist = null == QZ ? void 0 : QZ.css_selector_ignorelist, ZZ.element_attribute_ignorelist = null == QZ ? void 0 : QZ.element_attribute_ignorelist, ZZ.capture_copied_text = null == QZ ? void 0 : QZ.capture_copied_text
        }
      };
    const sC = Op("[ExceptionAutocapture]"),
      GC = () => {},
      pC = ZZ => {
        var fZ;
        if (cQ(ZZ)) return null !== (fZ = ZZ.__posthog_layer__) && void 0 !== fZ ? fZ : ZZ.__rrweb_layer__
      };

    function yC(ZZ, fZ, QZ) {
      try {
        if (!(fZ in ZZ)) return GC;
        const aZ = {
            next: ZZ[fZ]
          },
          sZ = QZ((function() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
            return aZ.next.apply(this, fZ)
          }));
        return cQ(sZ) && (sZ.prototype = sZ.prototype || {}, Object.defineProperties(sZ, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: aZ
          }
        })), ZZ[fZ] = sZ, () => {
          if (ZZ[fZ] === sZ) return void(ZZ[fZ] = aZ.next);
          let QZ = ZZ[fZ],
            GZ = pC(QZ);
          for (; GZ;) {
            if (GZ.next === sZ) return void(GZ.next = aZ.next);
            QZ = GZ.next, GZ = pC(QZ)
          }
        }
      } catch (ZZ) {
        return GC
      }
    }
    const rC = Op("[TracingHeaders]"),
      NC = Op("[Web Vitals]"),
      gC = 9e5,
      IC = ["CLS", "FCP", "INP", "LCP"],
      CC = ["INP", "LCP"],
      KC = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      vC = "disabled",
      uC = "lazy_loading",
      qC = Op("[SessionRecording]"),
      zC = [Xf, df, Ef, tf, Hf, Pf, Uf, kf, Vf],
      hC = Op("[Heatmaps]");

    function oC(ZZ) {
      return bQ(ZZ) && "clientX" in ZZ && "clientY" in ZZ && XQ(ZZ.clientX) && XQ(ZZ.clientY)
    }
    const nC = Op("[Product Tours]"),
      JC = ZZ => {
        var fZ;
        return !ZZ.config.disable_product_tours && !!(null === (fZ = ZZ.persistence) || void 0 === fZ ? void 0 : fZ.get_property(DZ))
      },
      cC = ["$set_once", "$set"],
      bC = Op("[SiteApps]"),
      AC = "Error while initializing PostHog app with config id ",
      WC = (ZZ, fZ) => (null == ZZ ? void 0 : ZZ.then) ? ZZ.then(fZ) : fZ(ZZ),
      SC = "SDK is not enabled or survey functionality is not yet loaded",
      LC = "Disabled. Not loading surveys.";
    var eC = class {
      constructor(ZZ, fZ) {
        this._configSource = ZZ, this._initialClientState = fZ, this.name = WI, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ZZ => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ZZ.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), uI.warn("Remote config unavailable. Not loading surveys.");
          const fZ = ZZ.config.surveys;
          if (MQ(fZ)) return uI.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = EQ(fZ) ? fZ : fZ.length > 0, uI.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ZZ => {
          this._activeMatchingSurveyCallbacks.slice().forEach((fZ => this._notifyActiveMatchingSurveyCallback(fZ, ZZ)))
        }
      }
      setup(ZZ) {
        if (!this._disposed) return this._initializingClient = ZZ, WC(ZZ.kv.initialize(), (() => {
          if (this._initializingClient !== ZZ || this._disposed) return;
          this._initializingClient = void 0, this._client = ZZ;
          const fZ = ZZ.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? fZ.dispose() : (this._remoteConfigSubscription = fZ, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ZZ, fZ, QZ, aZ, sZ;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ZZ = this._remoteConfigSubscription) || void 0 === ZZ || ZZ.dispose(), this._remoteConfigSubscription = void 0, null === (fZ = this._surveyEventReceiver) || void 0 === fZ || fZ.dispose(), this._surveyEventReceiver = null, null === (QZ = this._surveyManager) || void 0 === QZ || null === (aZ = QZ.dispose) || void 0 === aZ || aZ.call(QZ), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ZZ => {
          ZZ.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (sZ = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === sZ || sZ.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ZZ => clearTimeout(ZZ))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ZZ, fZ;
        null === (ZZ = this._surveyManager) || void 0 === ZZ || null === (fZ = ZZ.clearInMemoryInProgressSurveyState) || void 0 === fZ || fZ.call(ZZ);
        try {
          var QZ;
          null === (QZ = this._surveyEventReceiver) || void 0 === QZ || QZ.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ZZ = [];
          for (let fZ = 0; fZ < localStorage.length; fZ++) {
            const QZ = localStorage.key(fZ);
            ((null == QZ ? void 0 : QZ.startsWith("seenSurvey_")) || (null == QZ ? void 0 : QZ.startsWith("inProgressSurvey_"))) && ZZ.push(QZ)
          }
          ZZ.forEach((ZZ => localStorage.removeItem(ZZ)))
        } catch (ZZ) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ZZ = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void uI.info("Already initializing surveys, skipping...");
        if (ZZ.disableSurveys) return void uI.info(LC);
        if (ZZ.cookielessMode && this._configSource.isOptedOut()) return void uI.info("Not loading surveys in cookieless mode without consent.");
        const fZ = this._configSource.getExtensions();
        if (!fZ) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (WQ(this._isSurveysEnabled) && !ZZ.advancedEnableSurveys) return;
        const QZ = this._isSurveysEnabled || ZZ.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ZZ = fZ.generateSurveys;
          if (ZZ) return this._completeSurveyInitialization(ZZ, QZ), void(this._isInitializingSurveys = !1);
          const aZ = fZ.loadExternalDependency;
          if (!aZ) return this._handleSurveyLoadError(Yf), void(this._isInitializingSurveys = !1);
          aZ((ZZ => {
            try {
              if (this._disposed) return;
              const fZ = this._configSource.getExtensions();
              ZZ || !(null == fZ ? void 0 : fZ.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ZZ) : this._completeSurveyInitialization(fZ.generateSurveys, QZ)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ZZ) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ZZ), ZZ
        }
      }
      _completeSurveyInitialization(ZZ, fZ) {
        var QZ, aZ;
        if (this._disposed) return;
        this._surveyManager = ZZ(fZ), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const sZ = null === (QZ = null !== (aZ = this._client) && void 0 !== aZ ? aZ : this._initialClientState) || void 0 === QZ ? void 0 : QZ.kv.get(pf);
        sZ && this._registerEventOrActionBasedSurveys(sZ), uI.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ZZ, fZ) {
        this._surveyInitializationFailed = !0, uI.error(ZZ, fZ), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: ZZ
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: ZZ
        })
      }
      onSurveysLoaded(ZZ) {
        return this._surveyCallbacks.push(ZZ), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((fZ => fZ !== ZZ))
        }
      }
      getSurveys(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var QZ;
        const aZ = null !== (QZ = this._client) && void 0 !== QZ ? QZ : this._initialClientState;
        if (!aZ || this._disposed) return;
        if (this._config.disableSurveys) return uI.info(LC), ZZ([]);
        const sZ = aZ.kv.get(pf);
        if (sZ && !fZ) return ZZ(sZ, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((fZ => {
          let {
            surveys: QZ,
            context: aZ
          } = fZ;
          this._disposed || ZZ(QZ, aZ)
        })).catch((ZZ => uI.error("Error in survey callback", ZZ)));
        const GZ = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: aZ.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ZZ => {
          try {
            return this._handleSurveyResponse(aZ, ZZ)
          } catch (ZZ) {
            return uI.error("Error processing surveys response", ZZ), this._handleSurveyResponse(aZ, {
              statusCode: 0,
              error: ZZ
            })
          }
        }), (ZZ => this._handleSurveyResponse(aZ, {
          statusCode: 0,
          error: ZZ
        })));
        this._getSurveysInFlightPromise = GZ;
        const pZ = () => {
          this._getSurveysInFlightPromise === GZ && (this._getSurveysInFlightPromise = null)
        };
        GZ.then((fZ => {
          pZ(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(fZ.context), ZZ(fZ.surveys, fZ.context))
        }), pZ).catch((ZZ => uI.error("Error in survey callback", ZZ)))
      }
      _sendSurveysRequest(ZZ, fZ) {
        const QZ = this._client;
        return QZ ? QZ.sendRequest(ZZ, fZ) : new Promise((ZZ => ZZ({
          statusCode: 0,
          error: new Error(SC)
        })))
      }
      _handleSurveyResponse(ZZ, fZ) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: SC
          }
        };
        const QZ = fZ.statusCode;
        if (200 !== QZ || !fZ.json) {
          const ZZ = `Surveys API could not be loaded, status: ${QZ}`;
          return 0 !== QZ ? uI.error(ZZ) : fZ.error || uI.warn(ZZ), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ZZ
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const aZ = fZ.json.surveys || [];
        return ZZ.kv.set({
          [pf]: aZ,
          [yf]: Date.now()
        }), this._registerEventOrActionBasedSurveys(aZ), {
          surveys: aZ,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ZZ) {
        var fZ;
        const QZ = ZZ.filter((ZZ => function(ZZ) {
          return !(!ZZ.start_date || ZZ.end_date)
        }(ZZ) && (sI(ZZ) || function(ZZ) {
          var fZ;
          return !!(null === (fZ = ZZ.conditions) || void 0 === fZ || null === (fZ = fZ.actions) || void 0 === fZ || null === (fZ = fZ.values) || void 0 === fZ ? void 0 : fZ.length)
        }(ZZ))));
        null === (fZ = this._surveyEventReceiver) || void 0 === fZ || fZ.replace(QZ)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ZZ, fZ;
        const QZ = null === (ZZ = null !== (fZ = this._client) && void 0 !== fZ ? fZ : this._initialClientState) || void 0 === ZZ ? void 0 : ZZ.kv.get(yf);
        return XQ(QZ) && Date.now() - QZ > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return XQ(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ZZ, fZ) {
        var QZ;
        const aZ = {
          id: ZZ,
          current_iteration: null !== (QZ = null == fZ ? void 0 : fZ.iteration) && void 0 !== QZ ? QZ : null
        };
        qI(aZ);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ZZ) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ZZ) {
        for (const fZ of this._surveyCallbacks) try {
          if (!ZZ.isLoaded) return fZ([], ZZ);
          this.getSurveys(fZ)
        } catch (ZZ) {
          uI.error("Error in survey callback", ZZ)
        }
      }
      getActiveMatchingSurveys(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!MQ(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ZZ, fZ);
        uI.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ZZ) {
        var fZ, QZ;
        if (this._disposed) return () => {};
        const aZ = {
          callback: ZZ,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(aZ), this._startActiveMatchingSurveyConditions();
        const sZ = null === (fZ = null !== (QZ = this._client) && void 0 !== QZ ? QZ : this._initialClientState) || void 0 === fZ ? void 0 : fZ.kv.get(pf);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !sZ && !MQ(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(aZ, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(aZ), () => {
          var ZZ;
          aZ.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ZZ => ZZ !== aZ)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ZZ = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ZZ || ZZ.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ZZ, fZ, QZ;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ZZ = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ZZ || (this._activeMatchingSurveyConditionsUnsubscribe = null === (fZ = (QZ = this._configSource).onMatchingConditionsChanged) || void 0 === fZ ? void 0 : fZ.call(QZ, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ZZ, fZ) {
        if (this._disposed || !ZZ.active) return;
        const QZ = ++ZZ.revision,
          aZ = aZ => {
            if (!this._disposed && ZZ.active && QZ === ZZ.revision) try {
              const QZ = null != fZ ? fZ : {
                  isLoaded: !0
                },
                sZ = JSON.stringify([aZ, QZ]);
              if (sZ === ZZ.lastResult) return;
              ZZ.lastResult = sZ, ZZ.callback(aZ, QZ)
            } catch (ZZ) {
              uI.error("Error in active matching surveys callback", ZZ)
            }
          };
        try {
          fZ && !fZ.isLoaded ? aZ([]) : this.getActiveMatchingSurveys(aZ)
        } catch (ZZ) {
          uI.error("Error in active matching surveys callback", ZZ)
        }
      }
      _getSurveyById(ZZ) {
        let fZ = null;
        return this.getSurveys((QZ => {
          var aZ;
          fZ = null !== (aZ = QZ.find((fZ => fZ.id === ZZ))) && void 0 !== aZ ? aZ : null
        })), fZ
      }
      _checkSurveyEligibility(ZZ) {
        if (MQ(this._surveyManager)) return {
          eligible: !1,
          reason: SC
        };
        const fZ = "string" == typeof ZZ ? this._getSurveyById(ZZ) : ZZ;
        return fZ ? this._surveyManager.checkSurveyEligibility(fZ) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ZZ) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (MQ(this._surveyManager)) return {
          eligible: !1,
          reason: SC
        };
        const fZ = "string" == typeof ZZ ? this._getSurveyById(ZZ) : ZZ;
        return fZ ? this._surveyManager.checkSurveyRenderability(fZ) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ZZ) {
        if (MQ(this._surveyManager)) return uI.warn("init was not called"), {
          visible: !1,
          disabledReason: SC
        };
        const fZ = this._checkSurveyRenderability(ZZ);
        return {
          visible: fZ.eligible,
          disabledReason: fZ.reason
        }
      }
      canRenderSurveyAsync(ZZ, fZ) {
        return MQ(this._surveyManager) ? (uI.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: SC
        })) : new Promise((QZ => {
          this.getSurveys((fZ => {
            var aZ;
            const sZ = null !== (aZ = fZ.find((fZ => fZ.id === ZZ))) && void 0 !== aZ ? aZ : null;
            if (sZ) {
              const ZZ = this._checkSurveyRenderability(sZ);
              QZ({
                visible: ZZ.eligible,
                disabledReason: ZZ.reason
              })
            } else QZ({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), fZ)
        }))
      }
      renderSurvey(ZZ, fZ, QZ) {
        var aZ;
        if (!this._configSource.isCapturing()) return;
        if (MQ(this._surveyManager)) return void uI.warn("init was not called");
        const sZ = "string" == typeof ZZ ? this._getSurveyById(ZZ) : ZZ;
        if (!(null == sZ ? void 0 : sZ.id)) return void uI.warn("Survey not found");
        if (!zI.includes(sZ.type)) return void uI.warn(`Surveys of type ${sZ.type} cannot be rendered in the app`);
        const GZ = null == fQ ? void 0 : fQ.querySelector(fZ);
        if (GZ) {
          if (null === (aZ = sZ.appearance) || void 0 === aZ ? void 0 : aZ.surveyPopupDelaySeconds) {
            uI.info(`Rendering survey ${sZ.id} with delay of ${sZ.appearance.surveyPopupDelaySeconds} seconds`);
            const ZZ = setTimeout((() => {
              var fZ, aZ;
              this._renderTimeouts.delete(ZZ), !this._disposed && this._configSource.isCapturing() && (uI.info(`Rendering survey ${sZ.id} with delay of ${null===(fZ=sZ.appearance)||void 0===fZ?void 0:fZ.surveyPopupDelaySeconds} seconds`), null === (aZ = this._surveyManager) || void 0 === aZ || aZ.renderSurvey(sZ, GZ, QZ), uI.info(`Survey ${sZ.id} rendered`))
            }), 1e3 * sZ.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ZZ)
          }
          this._surveyManager.renderSurvey(sZ, GZ, QZ)
        } else uI.warn("Survey element not found")
      }
      displaySurvey(ZZ, fZ) {
        var QZ;
        if (!this._configSource.isCapturing()) return;
        if (MQ(this._surveyManager)) return void uI.warn("init was not called");
        const aZ = this._getSurveyById(ZZ);
        if (!aZ) return void uI.warn("Survey not found");
        let sZ = aZ;
        if ((null === (QZ = aZ.appearance) || void 0 === QZ ? void 0 : QZ.surveyPopupDelaySeconds) && fZ.ignoreDelay && (sZ = ns(ns({}, aZ), {}, {
            appearance: ns(ns({}, aZ.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), fZ.displayType !== tN && fZ.initialResponses && uI.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === fZ.ignoreConditions) {
          const ZZ = this._checkSurveyEligibility(aZ);
          if (!ZZ.eligible) return void uI.warn("Survey is not eligible to be displayed: ", ZZ.reason)
        }
        fZ.displayType !== iN ? this._surveyManager.handlePopoverSurvey(sZ, fZ) : this.renderSurvey(sZ, fZ.selector, fZ.properties)
      }
      cancelPendingSurvey(ZZ) {
        MQ(this._surveyManager) ? uI.warn("init was not called") : this._surveyManager.cancelSurvey(ZZ)
      }
      handlePageUnload() {
        var ZZ, fZ;
        null === (ZZ = this._surveyManager) || void 0 === ZZ || null === (fZ = ZZ.handlePageUnload) || void 0 === fZ || fZ.call(ZZ)
      }
    };

    function MC(ZZ, fZ, QZ) {
      if (MQ(ZZ)) return !1;
      switch (QZ) {
        case "exact":
          return ZZ === fZ;
        case "contains": {
          const QZ = fZ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(QZ, "i").test(ZZ)
        }
        case "regex":
          try {
            return new RegExp(fZ).test(ZZ)
          } catch (ZZ) {
            return !1
          }
        default:
          return !1
      }
    }
    var XC = class {
        constructor(ZZ) {
          this._instance = ZZ, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new wg, this._checkStep = (ZZ, fZ) => this._checkStepEvent(ZZ, fZ) && this._checkStepUrl(ZZ, fZ) && this._checkStepElement(ZZ, fZ) && this._checkStepProperties(ZZ, fZ), this._checkStepEvent = (ZZ, fZ) => !(null == fZ ? void 0 : fZ.event) || (null == ZZ ? void 0 : ZZ.event) === (null == fZ ? void 0 : fZ.event)
        }
        init() {
          var ZZ, fZ;
          WQ(null === (ZZ = this._instance) || void 0 === ZZ ? void 0 : ZZ._addCaptureHook) || (this._captureHookUnsubscribe = null === (fZ = this._instance) || void 0 === fZ ? void 0 : fZ._addCaptureHook(((ZZ, fZ) => {
            this.on(ZZ, fZ)
          })))
        }
        dispose() {
          var ZZ, fZ;
          null === (ZZ = this._captureHookUnsubscribe) || void 0 === ZZ || ZZ.call(this), this._captureHookUnsubscribe = void 0, null === (fZ = this._instance) || void 0 === fZ || null === (fZ = fZ.autocapture) || void 0 === fZ || fZ.setElementSelectors(new Set, this), this._debugEventEmitter = new wg
        }
        register(ZZ) {
          var fZ, QZ;
          if (!WQ(null === (fZ = this._instance) || void 0 === fZ ? void 0 : fZ._addCaptureHook) && (ZZ.forEach((ZZ => {
              var fZ;
              this._actionRegistry.add(ZZ), null === (fZ = ZZ.steps) || void 0 === fZ || fZ.forEach((ZZ => {
                this._actionEvents.add((null == ZZ ? void 0 : ZZ.event) || "")
              }))
            })), null === (QZ = this._instance) || void 0 === QZ ? void 0 : QZ.autocapture)) {
            const ZZ = new Set;
            this._actionRegistry.forEach((fZ => {
              var QZ;
              null === (QZ = fZ.steps) || void 0 === QZ || QZ.forEach((fZ => {
                (null == fZ ? void 0 : fZ.selector) && ZZ.add(fZ.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ZZ, this)
          }
        }
        replace(ZZ) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ZZ)
        }
        on(ZZ, fZ) {
          null != fZ && 0 != ZZ.length && (this._actionEvents.has(ZZ) || this._actionEvents.has(fZ.event)) && this._actionRegistry.forEach((ZZ => {
            this._checkAction(fZ, ZZ) && this._debugEventEmitter.emit("actionCaptured", ZZ.name)
          }))
        }
        _addActionHook(ZZ) {
          this.onAction("actionCaptured", (fZ => ZZ(fZ)))
        }
        _checkAction(ZZ, fZ) {
          if (null == (null == fZ ? void 0 : fZ.steps)) return !1;
          for (const QZ of fZ.steps)
            if (this._checkStep(ZZ, QZ)) return !0;
          return !1
        }
        onAction(ZZ, fZ) {
          return this._debugEventEmitter.on(ZZ, fZ)
        }
        _checkStepUrl(ZZ, fZ) {
          if (null == fZ ? void 0 : fZ.url) {
            var QZ;
            const aZ = null == ZZ || null === (QZ = ZZ.properties) || void 0 === QZ ? void 0 : QZ.$current_url;
            if (!aZ || "string" != typeof aZ) return !1;
            if (!MC(aZ, fZ.url, fZ.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ZZ, fZ) {
          return !!this._checkStepHref(ZZ, fZ) && !!this._checkStepText(ZZ, fZ) && !!this._checkStepSelector(ZZ, fZ)
        }
        _checkStepHref(ZZ, fZ) {
          var QZ;
          if (!(null == fZ ? void 0 : fZ.href)) return !0;
          const aZ = this._getElementsList(ZZ);
          if (aZ.length > 0) return aZ.some((ZZ => MC(ZZ.href, fZ.href, fZ.href_matching || "exact")));
          const sZ = (null == ZZ || null === (QZ = ZZ.properties) || void 0 === QZ ? void 0 : QZ.$elements_chain) || "";
          return !!sZ && MC(function(ZZ) {
            const fZ = ZZ.match(/(?::|")href="(.*?)"/);
            return fZ ? fZ[1] : ""
          }(sZ), fZ.href, fZ.href_matching || "exact")
        }
        _checkStepText(ZZ, fZ) {
          var QZ;
          if (!(null == fZ ? void 0 : fZ.text)) return !0;
          const aZ = this._getElementsList(ZZ);
          if (aZ.length > 0) return aZ.some((ZZ => MC(ZZ.text, fZ.text, fZ.text_matching || "exact") || MC(ZZ.$el_text, fZ.text, fZ.text_matching || "exact")));
          const sZ = (null == ZZ || null === (QZ = ZZ.properties) || void 0 === QZ ? void 0 : QZ.$elements_chain) || "";
          return !!sZ && (GZ = function(ZZ) {
            const fZ = [],
              QZ = /(?::|")text="(.*?)"/g;
            let aZ;
            for (; !MQ(aZ = QZ.exec(ZZ));) fZ.includes(aZ[1]) || fZ.push(aZ[1]);
            return fZ
          }(sZ), pZ = fZ.text, yZ = fZ.text_matching || "exact", GZ.some((ZZ => MC(ZZ, pZ, yZ))));
          var GZ, pZ, yZ
        }
        _checkStepSelector(ZZ, fZ) {
          var QZ, aZ;
          if (!(null == fZ ? void 0 : fZ.selector)) return !0;
          const sZ = null == ZZ || null === (QZ = ZZ.properties) || void 0 === QZ ? void 0 : QZ.$element_selectors;
          if (null == sZ ? void 0 : sZ.includes(fZ.selector)) return !0;
          const GZ = (null == ZZ || null === (aZ = ZZ.properties) || void 0 === aZ ? void 0 : aZ.$elements_chain) || "";
          if (fZ.selector_regex && GZ) try {
            return new RegExp(fZ.selector_regex).test(GZ)
          } catch (ZZ) {
            return !1
          }
          return !1
        }
        _getElementsList(ZZ) {
          var fZ;
          return null == (null == ZZ || null === (fZ = ZZ.properties) || void 0 === fZ ? void 0 : fZ.$elements) ? [] : null == ZZ ? void 0 : ZZ.properties.$elements
        }
        _checkStepProperties(ZZ, fZ) {
          return !(null == fZ ? void 0 : fZ.properties) || 0 === fZ.properties.length || rI(fZ.properties.reduce(((ZZ, fZ) => {
            const QZ = JQ(fZ.value) ? fZ.value.map(String) : null != fZ.value ? [String(fZ.value)] : [];
            return ZZ[fZ.key] = {
              values: QZ,
              operator: fZ.operator || "exact"
            }, ZZ
          }), {}), null == ZZ ? void 0 : ZZ.properties)
        }
      },
      dC = class {
        constructor(ZZ, fZ) {
          var QZ, aZ;
          this._pendingActivatedItems = [], this._instance = ZZ, this._onActivationChanged = fZ, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (QZ = this._instance) || void 0 === QZ || null === (aZ = QZ.onSessionId) || void 0 === aZ ? void 0 : aZ.call(QZ, (ZZ => this._onSessionIdChanged(ZZ)))
        }
        _shouldPersistArmedActivation(ZZ) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ZZ) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ZZ, fZ) {
          return !!ZZ && rI(ZZ.propertyFilters, null == fZ ? void 0 : fZ.properties)
        }
        _buildEventToItemMap(ZZ, fZ) {
          const QZ = new Map;
          return ZZ.forEach((ZZ => {
            var aZ;
            null === (aZ = ZZ.conditions) || void 0 === aZ || null === (aZ = aZ[fZ]) || void 0 === aZ || null === (aZ = aZ.values) || void 0 === aZ || aZ.forEach((fZ => {
              if (null == fZ ? void 0 : fZ.name) {
                const aZ = QZ.get(fZ.name) || [];
                aZ.push(ZZ.id), QZ.set(fZ.name, aZ)
              }
            }))
          })), QZ
        }
        _getMatchingItems(ZZ, fZ, QZ) {
          const aZ = (QZ === cN ? this._eventToItems : this._cancelEventToItems).get(ZZ);
          let sZ = [];
          return this._getItems((ZZ => {
            sZ = ZZ.filter((ZZ => null == aZ ? void 0 : aZ.includes(ZZ.id)))
          })), sZ.filter((aZ => {
            var sZ;
            const GZ = null === (sZ = aZ.conditions) || void 0 === sZ || null === (sZ = sZ[QZ]) || void 0 === sZ || null === (sZ = sZ.values) || void 0 === sZ ? void 0 : sZ.find((fZ => fZ.name === ZZ));
            return this._doesEventMatchFilter(GZ, fZ)
          }))
        }
        register(ZZ) {
          this._register(ZZ, !1)
        }
        replace(ZZ) {
          this._register(ZZ, !0)
        }
        _register(ZZ, fZ) {
          var QZ;
          WQ(null === (QZ = this._instance) || void 0 === QZ ? void 0 : QZ._addCaptureHook) || (this._setupEventBasedItems(ZZ, fZ), this._setupActionBasedItems(ZZ, fZ))
        }
        _setupActionBasedItems(ZZ, fZ) {
          const QZ = ZZ.filter((ZZ => {
            var fZ;
            return null === (fZ = ZZ.conditions) || void 0 === fZ || null === (fZ = fZ.actions) || void 0 === fZ || null === (fZ = fZ.values) || void 0 === fZ ? void 0 : fZ.length
          }));
          var aZ;
          if (fZ && this._actionToItems.clear(), 0 === QZ.length) return void(fZ && (null === (aZ = this._actionMatcher) || void 0 === aZ || aZ.replace([])));
          this._actionMatcher || (this._actionMatcher = new XC(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ZZ => this.onAction(ZZ))));
          const sZ = [];
          QZ.forEach((ZZ => {
            var fZ;
            null === (fZ = ZZ.conditions) || void 0 === fZ || null === (fZ = fZ.actions) || void 0 === fZ || fZ.values.forEach((fZ => {
              if (sZ.push(fZ), fZ.name) {
                var QZ;
                const aZ = null !== (QZ = this._actionToItems.get(fZ.name)) && void 0 !== QZ ? QZ : [];
                aZ.includes(ZZ.id) || aZ.push(ZZ.id), this._actionToItems.set(fZ.name, aZ)
              }
            }))
          })), fZ ? this._actionMatcher.replace(sZ) : this._actionMatcher.register(sZ)
        }
        _mergeItemMaps(ZZ, fZ) {
          fZ.forEach(((fZ, QZ) => {
            var aZ;
            const sZ = null !== (aZ = ZZ.get(QZ)) && void 0 !== aZ ? aZ : [];
            fZ.forEach((ZZ => {
              sZ.includes(ZZ) || sZ.push(ZZ)
            })), ZZ.set(QZ, sZ)
          }))
        }
        _setupEventBasedItems(ZZ, fZ) {
          var QZ, aZ;
          const sZ = ZZ.filter((ZZ => {
              var fZ, QZ;
              return (null === (fZ = ZZ.conditions) || void 0 === fZ ? void 0 : fZ.events) && (null === (QZ = ZZ.conditions) || void 0 === QZ || null === (QZ = QZ.events) || void 0 === QZ || null === (QZ = QZ.values) || void 0 === QZ ? void 0 : QZ.length) > 0
            })),
            GZ = ZZ.filter((ZZ => {
              var fZ, QZ;
              return (null === (fZ = ZZ.conditions) || void 0 === fZ ? void 0 : fZ.cancelEvents) && (null === (QZ = ZZ.conditions) || void 0 === QZ || null === (QZ = QZ.cancelEvents) || void 0 === QZ || null === (QZ = QZ.values) || void 0 === QZ ? void 0 : QZ.length) > 0
            })),
            pZ = this._buildEventToItemMap(ZZ, cN),
            yZ = this._buildEventToItemMap(ZZ, bN);
          fZ ? (this._eventToItems = pZ, this._cancelEventToItems = yZ) : (this._mergeItemMaps(this._eventToItems, pZ), this._mergeItemMaps(this._cancelEventToItems, yZ)), (0 !== sZ.length || 0 !== GZ.length || ZZ.some((ZZ => {
            var fZ;
            return null === (fZ = ZZ.conditions) || void 0 === fZ || null === (fZ = fZ.actions) || void 0 === fZ || null === (fZ = fZ.values) || void 0 === fZ ? void 0 : fZ.length
          }))) && (null !== (QZ = this._captureHookUnsubscribe) && void 0 !== QZ || (this._captureHookUnsubscribe = null === (aZ = this._instance) || void 0 === aZ ? void 0 : aZ._addCaptureHook(((ZZ, fZ) => {
            this.onEvent(ZZ, fZ)
          }))))
        }
        onEvent(ZZ, fZ) {
          var QZ, aZ;
          const sZ = this._getLogger(),
            GZ = (null == fZ || null === (QZ = fZ.properties) || void 0 === QZ ? void 0 : QZ.$survey_id) || (null == fZ || null === (aZ = fZ.properties) || void 0 === aZ ? void 0 : aZ.$product_tour_id);
          if (GZ && this.getActivatedIds().includes(GZ)) {
            const QZ = this._activationOutcome(ZZ, GZ, fZ);
            if ("consume" === QZ) return sZ.info("event consumed activated item, removing it", {
              event: ZZ,
              itemId: GZ
            }), void this._deactivateItems([GZ]);
            if ("persist" === QZ) return sZ.info("shown item promoted to persisted activation", {
              event: ZZ,
              itemId: GZ
            }), this._persistActivation(GZ), void this._clearActivationTimestamps([GZ])
          }
          if (this._cancelEventToItems.has(ZZ)) {
            const QZ = this._getMatchingItems(ZZ, fZ, bN);
            QZ.length > 0 && (sZ.info("cancel event matched, cancelling items", {
              event: ZZ,
              itemsToCancel: QZ.map((ZZ => ZZ.id))
            }), this._deactivateItems(QZ.map((ZZ => ZZ.id))), QZ.forEach((ZZ => this._cancelPendingItem(ZZ.id))))
          }
          if (!this._eventToItems.has(ZZ)) return;
          sZ.info("event name matched", {
            event: ZZ,
            eventPayload: fZ,
            items: this._eventToItems.get(ZZ)
          });
          const pZ = this._getMatchingItems(ZZ, fZ, cN);
          this._activateItems(pZ.map((ZZ => ZZ.id)))
        }
        onAction(ZZ) {
          this._actionToItems.has(ZZ) && this._activateItems(this._actionToItems.get(ZZ) || [])
        }
        _activateItems(ZZ) {
          var fZ, QZ;
          if (0 === ZZ.length) return;
          const aZ = !!(null === (fZ = this._instance) || void 0 === fZ || null === (QZ = fZ.get_session_id) || void 0 === QZ ? void 0 : QZ.call(fZ)),
            sZ = [];
          for (const GZ of ZZ) aZ && this._shouldPersistArmedActivation(GZ) ? this._persistActivation(GZ) && this._recordActivationTimestamp(GZ) : sZ.push(GZ);
          sZ.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...sZ])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ZZ) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((fZ => fZ !== ZZ));
          const fZ = this._getPersistedActivatedIds();
          return !fZ.includes(ZZ) && (this._setActivatedItems([...fZ, ZZ]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ZZ) {
          const fZ = new Set(ZZ);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ZZ => !fZ.has(ZZ)));
          const QZ = this._getRawPersistedActivatedIds(),
            aZ = QZ.filter((ZZ => !fZ.has(ZZ)));
          aZ.length !== QZ.length && (this._setActivatedItems(aZ), 0 === aZ.length && this._clearActivationSession()), this._clearActivationTimestamps(ZZ), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var ZZ;
            null === (ZZ = this._onActivationChanged) || void 0 === ZZ || ZZ.call(this)
          } catch (ZZ) {
            this._getLogger().error("Error while handling activated items change", ZZ)
          }
        }
        _getRawActivationTimestamps() {
          var ZZ;
          const fZ = this._getActivationTimestampsKey();
          if (!fZ) return {};
          const QZ = null === (ZZ = this._instance) || void 0 === ZZ || null === (ZZ = ZZ.persistence) || void 0 === ZZ ? void 0 : ZZ.props[fZ];
          return QZ && "object" == typeof QZ ? QZ : {}
        }
        _recordActivationTimestamp(ZZ) {
          if (!this._getActivationTimestampsKey()) return;
          const fZ = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(ns(ns({}, fZ), {}, {
            [ZZ]: Date.now()
          }))
        }
        _clearActivationTimestamps(ZZ) {
          if (!this._getActivationTimestampsKey()) return;
          const fZ = this._getRawActivationTimestamps(),
            QZ = {};
          let aZ = !1;
          for (const [sZ, GZ] of Object.entries(fZ)) ZZ.includes(sZ) ? aZ = !0 : QZ[sZ] = GZ;
          aZ && (AQ(QZ) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(QZ))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ZZ) {
          if (!this._getPersistedActivatedIds().includes(ZZ)) return;
          const fZ = this._getRawActivationTimestamps()[ZZ];
          return XQ(fZ) ? fZ : void 0
        }
        _getRawPersistedActivatedIds() {
          var ZZ;
          const fZ = this._getActivatedKey();
          return (null === (ZZ = this._instance) || void 0 === ZZ || null === (ZZ = ZZ.persistence) || void 0 === ZZ ? void 0 : ZZ.props[fZ]) || []
        }
        _getPersistedActivatedIds() {
          var ZZ, fZ, QZ;
          const aZ = this._getRawPersistedActivatedIds();
          if (0 === aZ.length) return [];
          const sZ = null === (ZZ = this._instance) || void 0 === ZZ || null === (ZZ = ZZ.persistence) || void 0 === ZZ ? void 0 : ZZ.props[this._getActivatedSessionKey()],
            GZ = null === (fZ = this._instance) || void 0 === fZ || null === (QZ = fZ.get_session_id) || void 0 === QZ ? void 0 : QZ.call(fZ);
          return GZ && sZ === GZ ? aZ : []
        }
        _stampActivationSession() {
          var ZZ, fZ;
          const QZ = null === (ZZ = this._instance) || void 0 === ZZ || null === (fZ = ZZ.get_session_id) || void 0 === fZ ? void 0 : fZ.call(ZZ);
          QZ && this._setActivatedSession(QZ)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ZZ) {
          var fZ;
          const QZ = null === (fZ = this._instance) || void 0 === fZ || null === (fZ = fZ.persistence) || void 0 === fZ ? void 0 : fZ.props[this._getActivatedSessionKey()];
          if (QZ && QZ !== ZZ) {
            const ZZ = this._getRawPersistedActivatedIds(),
              fZ = this._getRawActivationTimestamps();
            ZZ.length > 0 && (this._setActivatedItems([]), ZZ.filter((ZZ => XQ(fZ[ZZ]))).forEach((ZZ => this._cancelPendingItem(ZZ)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ZZ.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ZZ => !this._isItemPermanentlyIneligible(ZZ)))
        }
        dispose() {
          var ZZ, fZ, QZ;
          null === (ZZ = this._sessionIdUnsubscribe) || void 0 === ZZ || ZZ.call(this), this._sessionIdUnsubscribe = void 0, null === (fZ = this._captureHookUnsubscribe) || void 0 === fZ || fZ.call(this), this._captureHookUnsubscribe = void 0, null === (QZ = this._actionMatcher) || void 0 === QZ || QZ.dispose(), this._actionMatcher = void 0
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
      EC = class extends dC {
        constructor(ZZ, fZ) {
          super(ZZ, fZ)
        }
        _getActivatedKey() {
          return rf
        }
        _getActivatedSessionKey() {
          return Nf
        }
        _getActivationTimestampsKey() {
          return gf
        }
        _writeActivationTimestamps(ZZ) {
          var fZ;
          null === (fZ = this._instance) || void 0 === fZ || null === (fZ = fZ.persistence) || void 0 === fZ || fZ.register({
            $surveys_activated_timestamps: ZZ
          })
        }
        _clearActivationTimestampsStore() {
          var ZZ;
          null === (ZZ = this._instance) || void 0 === ZZ || null === (ZZ = ZZ.persistence) || void 0 === ZZ || ZZ.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ZZ) {
          var fZ;
          let QZ;
          this._getItems((fZ => {
            QZ = fZ.find((fZ => fZ.id === ZZ))
          }));
          const aZ = null == QZ || null === (fZ = QZ.appearance) || void 0 === fZ ? void 0 : fZ.surveyPopupDelaySeconds;
          return XQ(aZ) && aZ > 0
        }
        _getShownEventName() {
          return LN
        }
        _getItems(ZZ) {
          var fZ;
          null === (fZ = this._instance) || void 0 === fZ || fZ.getSurveys(ZZ)
        }
        _cancelPendingItem(ZZ) {
          var fZ;
          null === (fZ = this._instance) || void 0 === fZ || fZ.cancelPendingSurvey(ZZ)
        }
        _getLogger() {
          return uI
        }
        _setActivatedItems(ZZ) {
          var fZ;
          null === (fZ = this._instance) || void 0 === fZ || null === (fZ = fZ.persistence) || void 0 === fZ || fZ.register({
            $surveys_activated: ZZ
          })
        }
        _setActivatedSession(ZZ) {
          var fZ;
          null === (fZ = this._instance) || void 0 === fZ || null === (fZ = fZ.persistence) || void 0 === fZ || fZ.register({
            $surveys_activated_session: ZZ
          })
        }
        _clearActivatedSession() {
          var ZZ;
          null === (ZZ = this._instance) || void 0 === ZZ || null === (ZZ = ZZ.persistence) || void 0 === ZZ || ZZ.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(ZZ, fZ, QZ) {
          var aZ;
          if (ZZ === MN && !1 === (null == QZ || null === (aZ = QZ.properties) || void 0 === aZ ? void 0 : aZ.$survey_completed)) return "ignore";
          let sZ;
          return this._getItems((ZZ => {
            sZ = ZZ.find((ZZ => ZZ.id === fZ))
          })), !sZ || function(ZZ) {
            var fZ;
            return sI(ZZ) && !!(null === (fZ = ZZ.conditions) || void 0 === fZ || null === (fZ = fZ.events) || void 0 === fZ ? void 0 : fZ.repeatedActivation) || "always" === ZZ.schedule
          }(sZ) ? ZZ === LN ? "consume" : "ignore" : ZZ === LN ? "persist" : ZZ === eN || ZZ === MN ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      tC = class {
        constructor(ZZ) {
          this._instance = ZZ
        }
        initialize() {}
        get(ZZ) {
          if ("string" == typeof ZZ) return this._instance.get_property(ZZ);
          const fZ = {};
          for (const QZ of ZZ) {
            const ZZ = this._instance.get_property(QZ);
            WQ(ZZ) || (fZ[QZ] = ZZ)
          }
          return fZ
        }
        set(ZZ, fZ) {
          this._instance.register("string" == typeof ZZ ? {
            [ZZ]: fZ
          } : ZZ)
        }
        remove(ZZ) {
          "string" != typeof ZZ ? ZZ.forEach((ZZ => this._instance.unregister(ZZ))) : this._instance.unregister(ZZ)
        }
      },
      iC = class {
        constructor(ZZ) {
          this._instance = ZZ
        }
        get() {
          const ZZ = this._instance.config;
          return {
            disableSurveys: ZZ.disable_surveys,
            cookielessMode: !!ZZ.cookieless_mode,
            advancedEnableSurveys: ZZ.advanced_enable_surveys,
            requestTimeoutMs: ZZ.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const ZZ = null == NQ ? void 0 : NQ.__PosthogExtensions__;
          if (!ZZ) return;
          const {
            generateSurveys: fZ,
            loadExternalDependency: QZ
          } = ZZ;
          return {
            generateSurveys: fZ ? ZZ => fZ(this._instance, ZZ) : void 0,
            loadExternalDependency: QZ ? ZZ => QZ(this._instance, "surveys", ZZ) : void 0
          }
        }
        createEventReceiver(ZZ) {
          return new EC(this._instance, ZZ)
        }
        onMatchingConditionsChanged(ZZ) {
          const fZ = this._instance._addCaptureHook((fZ => {
              "$pageview" !== fZ && fZ !== LN && fZ !== eN && fZ !== MN || ZZ()
            })),
            QZ = () => ZZ();
          Zy(jf, "PHSurveyShown", QZ);
          let aZ = !1;
          const sZ = this._instance.onFeatureFlags((() => {
            aZ && ZZ()
          }));
          return aZ = !0, () => {
            aZ = !1, fZ(), sZ(), null == jf || jf.removeEventListener("PHSurveyShown", QZ)
          }
        }
      };
    const HC = (null == jf ? void 0 : jf.location) ? Rr(jf.location.hash, "__posthog") || Rr(location.hash, "state") : null,
      PC = "_postHogToolbarParams",
      UC = Op("[Toolbar]"),
      kC = Op("[FeatureFlags]"),
      VC = Op("[FeatureFlags]", {
        debugEnabled: !0
      }),
      DC = "\" failed. Feature flags didn't load in time.",
      YC = [502, 504],
      OC = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      FC = "connection_error",
      TC = ZZ => {
        const fZ = {};
        for (let QZ = 0; ZZ.length > QZ; QZ++) fZ[ZZ[QZ]] = !0;
        return fZ
      },
      RC = ZZ => {
        const fZ = {};
        for (const [QZ, aZ] of mp(ZZ || {})) aZ && (fZ[QZ] = aZ);
        return fZ
      };
    var mC = class {
      constructor(ZZ) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = kC, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ZZ = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ZZ && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ZZ, fZ;
          const QZ = this._refreshIntervalMs,
            aZ = null !== (ZZ = this._dueRefreshIntervalMs) && void 0 !== ZZ ? ZZ : QZ;
          WQ(QZ) || WQ(aZ) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (fZ = this._lastRefreshAt) && void 0 !== fZ ? fZ : 0) < aZ || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? QZ : Math.min(2 * aZ, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var ZZ;
          "visible" === (null === (ZZ = this._document) || void 0 === ZZ ? void 0 : ZZ.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = ZZ
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(ZZ) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (ZZ) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = ZZ, this._logger = ZZ.logger.createLogger("[FeatureFlags]"), WC(ZZ.kv.initialize(), (() => {
          this._initializingClient === ZZ && (this._initializingClient = void 0, this._client = ZZ, this._finishSetup(ZZ))
        }))
      }
      _finishSetup(ZZ) {
        var fZ;
        if (this._client === ZZ) return this._window && Zy(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ZZ.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (fZ = this._crossTabPersistence) || void 0 === fZ ? void 0 : fZ.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ZZ;
        const fZ = this._config.refreshIntervalMs,
          QZ = !this._config.remoteRequestsDisabled && this._document && !WQ(fZ) && fZ > 0 ? fZ : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = QZ), QZ !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), WQ(QZ) || (this._refreshIntervalMs = QZ, this._dueRefreshIntervalMs = QZ, this._scheduleNextRefresh(), (null === (ZZ = this._document) || void 0 === ZZ ? void 0 : ZZ.addEventListener) && (Zy(this._document, JZ, this._onVisibilityChange), Fp(OC, (ZZ => {
          Zy(this._document, ZZ, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        WQ(this._refreshIntervalMs) || (WQ(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ZZ, fZ;
        WQ(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ZZ = this._document) || void 0 === ZZ || null === (fZ = ZZ.removeEventListener) || void 0 === fZ || fZ.call(ZZ, "visibilitychange", this._onVisibilityChange), Fp(OC, (ZZ => {
          var fZ, QZ;
          null === (fZ = this._document) || void 0 === fZ || null === (QZ = fZ.removeEventListener) || void 0 === QZ || QZ.call(fZ, ZZ, this._onUserInteraction, {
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
        var ZZ, fZ, QZ;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "GZ"), this._settleReloads(this._activeReloads, "GZ"), this._client && (this._clearDebouncer(), null === (ZZ = this._dynamicProperties) || void 0 === ZZ || ZZ.dispose(), this._dynamicProperties = void 0, null === (fZ = this._crossTabPersistenceUnsubscribe) || void 0 === fZ || fZ.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (QZ = this._window) || void 0 === QZ || QZ.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ZZ) {
        var fZ;
        return this._bootstrapState && ZZ in this._bootstrapState ? this._bootstrapState[ZZ] : null === (fZ = this._client) || void 0 === fZ ? void 0 : fZ.kv.get(ZZ)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ZZ;
        return !WQ(null === (ZZ = this._client) || void 0 === ZZ ? void 0 : ZZ.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ZZ) {
        this._persist((() => {
          var fZ;
          return null === (fZ = this._client) || void 0 === fZ ? void 0 : fZ.kv.set(ZZ)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ZZ, fZ, QZ) {
        if (!this._crossTabPersistence || !ZZ.$enabled_feature_flags) return;
        const aZ = this._prop("$enabled_feature_flags") || {},
          sZ = ZZ.$enabled_feature_flags || {},
          GZ = fZ.flags || fZ.featureFlags,
          pZ = fZ.flags ? Object.entries(fZ.flags).filter((ZZ => {
            let [, fZ] = ZZ;
            return !(null == fZ ? void 0 : fZ.failed)
          })).map((ZZ => {
            let [fZ] = ZZ;
            return fZ
          })) : [],
          NZ = !!fZ.errorsWhileComputingFlags && !!fZ.flags,
          vZ = NZ ? pZ : QZ && !JQ(GZ) ? Object.keys(GZ || {}) : Array.from(new Set([...Object.keys(aZ), ...Object.keys(sZ)])),
          uZ = this._prop("$feature_flag_payloads") || {},
          qZ = ZZ.$feature_flag_payloads || {},
          zZ = NZ || QZ ? vZ : Array.from(new Set([...Object.keys(uZ), ...Object.keys(qZ)])),
          oZ = !NZ && !QZ,
          nZ = !!oZ || vZ,
          JZ = !!oZ || zZ,
          cZ = {
            [yZ]: nZ,
            [KZ]: nZ,
            [hZ]: JZ
          };
        ZZ.$feature_flag_details && (cZ[rZ] = nZ);
        for (const yZ of [IZ, gZ, CZ]) WQ(ZZ[yZ]) || (cZ[yZ] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(cZ)
      }
      _remove(ZZ) {
        this._persist((() => {
          var fZ;
          return null === (fZ = this._client) || void 0 === fZ ? void 0 : fZ.kv.remove(ZZ)
        }))
      }
      _persist(ZZ) {
        try {
          ZZ()
        } catch (ZZ) {
          this._logger.error("Failed to update feature flag persistence", ZZ)
        }
      }
      _rebuildEventProperties() {
        const ZZ = {};
        for (const aZ of [yZ, hZ, IZ, oZ]) {
          const fZ = this._prop(aZ);
          WQ(fZ) || (ZZ[aZ] = fZ)
        }
        this._baseEventProperties = ZZ;
        const fZ = ns({}, ZZ),
          QZ = this._prop(KZ);
        if (QZ)
          for (const [aZ, sZ] of Object.entries(QZ)) fZ[`$feature/${aZ}`] = sZ;
        this._eventPropertiesWithFlagValues = fZ
      }
      _isCacheStale() {
        const ZZ = this._config.cacheTtlMs;
        if (!ZZ || 0 >= ZZ) return !1;
        const fZ = this._prop(gZ);
        return "number" != typeof fZ || Date.now() - fZ > ZZ
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ZZ = this._config.evaluationContexts;
        return (null == ZZ ? void 0 : ZZ.length) ? ZZ.filter((ZZ => {
          const fZ = ZZ && "string" == typeof ZZ && ZZ.trim().length > 0;
          return fZ || this._logger.error("Invalid evaluation context found:", ZZ, "Expected non-empty string"), fZ
        })) : []
      }
      _getValidFlagKeys() {
        const ZZ = this._config.flagKeys;
        if (!WQ(ZZ)) return ZZ.filter((ZZ => {
          const fZ = ZZ && "string" == typeof ZZ && ZZ.trim().length > 0;
          return fZ || this._logger.error("Invalid flag key found:", ZZ, "Expected non-empty string"), fZ
        }))
      }
      initialize() {
        var ZZ, fZ;
        const QZ = this._config,
          aZ = null !== (ZZ = null === (fZ = QZ.bootstrap) || void 0 === fZ ? void 0 : fZ.featureFlags) && void 0 !== ZZ ? ZZ : {};
        if (Object.keys(aZ).length) {
          var sZ, GZ;
          const ZZ = null !== (sZ = null === (GZ = QZ.bootstrap) || void 0 === GZ ? void 0 : GZ.featureFlagPayloads) && void 0 !== sZ ? sZ : {},
            fZ = Object.keys(aZ).filter((ZZ => !WQ(aZ[ZZ]))).reduce(((ZZ, fZ) => (ZZ[fZ] = aZ[fZ], ZZ)), {}),
            pZ = Object.keys(ZZ).filter((ZZ => fZ[ZZ])).reduce(((fZ, QZ) => (fZ[QZ] = ZZ[QZ], fZ)), {});
          return this._receivedFeatureFlags({
            featureFlags: fZ,
            featureFlagPayloads: pZ
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ZZ, fZ, QZ) {
        var aZ, sZ;
        const GZ = (null == QZ ? void 0 : QZ.merge) && null !== (aZ = this._prop("$enabled_feature_flags")) && void 0 !== aZ ? aZ : {},
          pZ = (null == QZ ? void 0 : QZ.merge) && null !== (sZ = this._prop("$feature_flag_payloads")) && void 0 !== sZ ? sZ : {},
          yZ = ns(ns({}, GZ), ZZ),
          rZ = ns(ns({}, pZ), fZ),
          NZ = {};
        for (const [gZ, IZ] of Object.entries(yZ)) NZ[gZ] = {
          key: gZ,
          enabled: hG(IZ),
          variant: oG(IZ),
          reason: void 0,
          metadata: WQ(null == rZ ? void 0 : rZ[gZ]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: rZ[gZ]
          }
        };
        this._receivedFeatureFlags({
          flags: NZ
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ZZ = this._prop(rZ),
          fZ = this._prop(oZ),
          QZ = this._prop(nZ);
        if (!QZ && !fZ) return ZZ || {};
        const aZ = Rp({}, ZZ || {}),
          sZ = [...new Set([...Object.keys(QZ || {}), ...Object.keys(fZ || {})])];
        for (const yZ of sZ) {
          var GZ, pZ;
          const ZZ = aZ[yZ],
            sZ = null == fZ ? void 0 : fZ[yZ],
            rZ = WQ(sZ) ? null !== (GZ = null == ZZ ? void 0 : ZZ.enabled) && void 0 !== GZ && GZ : !!sZ,
            NZ = WQ(sZ) ? null == ZZ ? void 0 : ZZ.variant : "string" == typeof sZ ? sZ : void 0,
            gZ = null == QZ ? void 0 : QZ[yZ],
            IZ = ns(ns({}, ZZ), {}, {
              enabled: rZ,
              variant: rZ ? null != NZ ? NZ : null == ZZ ? void 0 : ZZ.variant : void 0
            });
          rZ !== (null == ZZ ? void 0 : ZZ.enabled) && (IZ.original_enabled = null == ZZ ? void 0 : ZZ.enabled), NZ !== (null == ZZ ? void 0 : ZZ.variant) && (IZ.original_variant = null == ZZ ? void 0 : ZZ.variant), gZ && (IZ.metadata = ns(ns({}, null == ZZ ? void 0 : ZZ.metadata), {}, {
            payload: gZ,
            original_payload: null == ZZ || null === (pZ = ZZ.metadata) || void 0 === pZ ? void 0 : pZ.payload
          })), aZ[yZ] = IZ
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ZZ,
          overriddenPayloads: QZ,
          finalDetails: aZ
        }), this._override_warning = !0), aZ
      }
      getAllFeatureFlags() {
        const ZZ = this.getFlagVariants(),
          fZ = this.getFlagPayloads();
        return Object.keys(ZZ).map((QZ => {
          const aZ = ZZ[QZ];
          return {
            key: QZ,
            enabled: hG(aZ),
            variant: oG(aZ),
            payload: zG(fZ[QZ])
          }
        }))
      }
      getFlagVariants() {
        const ZZ = this._prop(KZ),
          fZ = this._prop(oZ);
        if (!fZ) return ZZ || {};
        const QZ = Rp({}, ZZ || {}),
          aZ = Object.keys(fZ);
        for (let sZ = 0; aZ.length > sZ; sZ++) QZ[aZ[sZ]] = fZ[aZ[sZ]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ZZ,
          overriddenFlags: fZ,
          finalFlags: QZ
        }), this._override_warning = !0), QZ
      }
      getFlagPayloads() {
        const ZZ = this._prop(hZ),
          fZ = this._prop(nZ);
        if (!fZ) return ZZ || {};
        const QZ = Rp({}, ZZ || {}),
          aZ = Object.keys(fZ);
        for (let sZ = 0; aZ.length > sZ; sZ++) QZ[aZ[sZ]] = fZ[aZ[sZ]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ZZ,
          overriddenPayloads: fZ,
          finalPayloads: QZ
        }), this._override_warning = !0), QZ
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((ZZ => {
          try {
            ZZ()
          } catch (ZZ) {
            this._logger.error("Error while running feature flags reloading callback", ZZ)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((ZZ => {
          this._pendingReloads.add(ZZ), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(ZZ, fZ) {
        ZZ.forEach((ZZ => ZZ({
          status: fZ
        }))), ZZ.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ZZ) {
        return this._reloadingHandlers.push(ZZ), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((fZ => fZ !== ZZ))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(ZZ) {
        this.$anon_distinct_id = ZZ
      }
      setReloadingPaused(ZZ) {
        this._reloadingDisabled = ZZ
      }
      resetFlagCallReported() {
        this._remove(qZ)
      }
      _callFlagsEndpoint(ZZ) {
        var fZ;
        this._clearDebouncer();
        const QZ = this._client;
        if (!QZ || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const aZ = {
          token: QZ.projectToken,
          distinct_id: QZ.distinctId,
          groups: QZ.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: ns(ns(ns({}, QZ.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: QZ.library.name,
            $lib_version: QZ.library.version
          }),
          group_properties: this._prop(vZ),
          timezone: Ur()
        };
        WQ(QZ.deviceId) || (aZ.$device_id = QZ.deviceId), ((null == ZZ ? void 0 : ZZ.disableFlags) || this._config.featureFlagsDisabled) && (aZ.disable_flags = !0);
        const sZ = this._getValidEvaluationEnvironments();
        sZ.length && (aZ.evaluation_contexts = sZ);
        const GZ = this._getValidFlagKeys();
        WQ(GZ) || (aZ.flag_keys = GZ);
        const pZ = this._config.onlyEvaluateSurveyFeatureFlags,
          yZ = "/flags/?v=2" + (pZ ? "&only_evaluate_survey_feature_flags=true" : ""),
          rZ = this._requestGeneration,
          gZ = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = gZ, this._requestInFlight = !0;
        const IZ = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          CZ = ZZ => {
            var fZ, QZ;
            const sZ = null !== (fZ = ZZ.json) && void 0 !== fZ ? fZ : {},
              GZ = 200 !== ZZ.statusCode;
            if (this._requestInFlight = !1, rZ !== this._requestGeneration) return void IZ();
            if (this._trackStatusZeroReachability(ZZ.statusCode), GZ || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), aZ.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(gZ, "skipped");
            this._flagsLoadedFromRemote = !GZ;
            const yZ = [];
            ZZ.error ? yZ.push(ZZ.error instanceof Error && "AbortError" === ZZ.error.name ? "timeout" : ZZ.error instanceof Error ? FC : "unknown_error") : 200 !== ZZ.statusCode && yZ.push(`api_error_${ZZ.statusCode}`), sZ.errorsWhileComputingFlags && yZ.push("errors_while_computing_flags");
            const CZ = !!(null === (QZ = sZ.quotaLimited) || void 0 === QZ ? void 0 : QZ.includes("feature_flags"));
            CZ && yZ.push("quota_limited"), this._set({
              [NZ]: yZ
            }), CZ ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : aZ.disable_flags || this._receivedFeatureFlags(sZ, GZ, {
              partialResponse: pZ
            }), this._settleReloads(gZ, aZ.disable_flags ? "skipped" : yZ.length || !sZ.flags && !sZ.featureFlags ? "error" : "loaded"), IZ()
          },
          KZ = ZZ => {
            this._requestInFlight = !1, rZ === this._requestGeneration ? (this._set({
              [NZ]: [FC]
            }), this._logger.error("Feature flag request failed", ZZ), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(gZ, "error"), IZ()) : IZ()
          };
        let uZ = null !== (fZ = this._config.requestMaxRetries) && void 0 !== fZ ? fZ : 1;
        const qZ = () => uZ > 0 && rZ === this._requestGeneration,
          zZ = () => {
            if (rZ !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(gZ, "skipped"), void IZ();
            try {
              QZ.sendRequest(yZ, {
                target: "flags",
                method: "POST",
                body: aZ,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ZZ => {
                if ((ZZ => YC.includes(ZZ.statusCode) || (ZZ => 0 === ZZ.statusCode && ZZ.error instanceof Error && "AbortError" === ZZ.error.name)(ZZ))(ZZ) && qZ()) return uZ--, void setTimeout(zZ, 500);
                CZ(ZZ)
              })).catch(KZ)
            } catch (ZZ) {
              KZ(ZZ)
            }
          };
        zZ()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Vr(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ZZ) {
        this._consecutiveStatusZeroFailures = Dr(ZZ, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var QZ;
        if (fZ.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ZZ + DC);
        if (this._checkAndTriggerStaleRefresh()) return;
        const aZ = this.getFeatureFlagResult(ZZ, fZ);
        return null !== (QZ = null == aZ ? void 0 : aZ.variant) && void 0 !== QZ ? QZ : null == aZ ? void 0 : aZ.enabled
      }
      getFeatureFlagDetails(ZZ) {
        return this.getFlagsWithDetails()[ZZ]
      }
      getFeatureFlagPayload(ZZ) {
        const fZ = this.getFeatureFlagResult(ZZ, {
          send_event: !1
        });
        return null == fZ ? void 0 : fZ.payload
      }
      getFeatureFlagResult(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (fZ.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ZZ + DC);
        if (this._checkAndTriggerStaleRefresh()) return;
        const QZ = this.getFlagVariants(),
          aZ = ZZ in QZ,
          sZ = QZ[ZZ],
          GZ = this.getFlagPayloads()[ZZ],
          pZ = String(sZ),
          yZ = this._prop("$feature_flag_request_id") || void 0,
          rZ = this._prop("$feature_flag_evaluated_at") || void 0;
        let NZ, gZ = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var IZ;
          const ZZ = null === (IZ = this._client) || void 0 === IZ || null === (IZ = IZ.session) || void 0 === IZ ? void 0 : IZ.sessionId,
            fZ = this._prop(zZ);
          ZZ && ZZ !== fZ && (gZ = {}, NZ = ZZ)
        }
        if (!fZ.send_event && "send_event" in fZ) NZ && this._set({
          [qZ]: gZ,
          [zZ]: NZ
        });
        else if (ZZ in gZ && gZ[ZZ].includes(pZ)) NZ && this._set({
          [qZ]: gZ,
          [zZ]: NZ
        });
        else {
          var CZ, KZ, vZ, uZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ;
          JQ(gZ[ZZ]) ? gZ[ZZ].push(pZ) : gZ[ZZ] = [pZ], this._set(ns({
            [qZ]: gZ
          }, NZ ? {
            [zZ]: NZ
          } : {}));
          const fZ = this.getFeatureFlagDetails(ZZ),
            QZ = [...null !== (CZ = this._prop("$feature_flag_errors")) && void 0 !== CZ ? CZ : []];
          WQ(sZ) && QZ.push("flag_missing");
          const aZ = {
            $feature_flag: ZZ,
            $feature_flag_response: sZ,
            $feature_flag_payload: null != GZ ? GZ : null,
            $feature_flag_request_id: yZ,
            $feature_flag_evaluated_at: rZ,
            $feature_flag_bootstrapped_response: null !== (KZ = null === (vZ = this._config.bootstrap) || void 0 === vZ || null === (vZ = vZ.featureFlags) || void 0 === vZ ? void 0 : vZ[ZZ]) && void 0 !== KZ ? KZ : null,
            $feature_flag_bootstrapped_payload: null !== (uZ = null === (hZ = this._config.bootstrap) || void 0 === hZ || null === (hZ = hZ.featureFlagPayloads) || void 0 === hZ ? void 0 : hZ[ZZ]) && void 0 !== uZ ? uZ : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          WQ(null == fZ || null === (oZ = fZ.metadata) || void 0 === oZ ? void 0 : oZ.has_experiment) || (aZ.$feature_flag_has_experiment = fZ.metadata.has_experiment), WQ(null == fZ || null === (nZ = fZ.metadata) || void 0 === nZ ? void 0 : nZ.version) || (aZ.$feature_flag_version = fZ.metadata.version);
          const IZ = null !== (JZ = null == fZ || null === (cZ = fZ.reason) || void 0 === cZ ? void 0 : cZ.description) && void 0 !== JZ ? JZ : null == fZ || null === (bZ = fZ.reason) || void 0 === bZ ? void 0 : bZ.code;
          IZ && (aZ.$feature_flag_reason = IZ), (null == fZ || null === (AZ = fZ.metadata) || void 0 === AZ ? void 0 : AZ.id) && (aZ.$feature_flag_id = fZ.metadata.id), WQ(null == fZ ? void 0 : fZ.original_variant) && WQ(null == fZ ? void 0 : fZ.original_enabled) || (aZ.$feature_flag_original_response = WQ(fZ.original_variant) ? fZ.original_enabled : fZ.original_variant), (null == fZ || null === (WZ = fZ.metadata) || void 0 === WZ ? void 0 : WZ.original_payload) && (aZ.$feature_flag_original_payload = null == fZ || null === (SZ = fZ.metadata) || void 0 === SZ ? void 0 : SZ.original_payload), QZ.length && (aZ.$feature_flag_error = QZ.join(",")), this._captureFeatureFlagCalled(aZ)
        }
        return aZ ? {
          key: ZZ,
          enabled: !!sZ,
          variant: "string" == typeof sZ ? sZ : void 0,
          payload: zG(GZ)
        } : void 0
      }
      _captureFeatureFlagCalled(ZZ) {
        try {
          var fZ;
          null === (fZ = this._client) || void 0 === fZ || fZ.capture("$feature_flag_called", ZZ)
        } catch (ZZ) {
          this._logger.error("Failed to capture feature flag call", ZZ)
        }
      }
      getRemoteConfigPayload(ZZ, fZ) {
        this._getRemoteConfigPayload(ZZ, fZ)
      }
      _getRemoteConfigPayload(ZZ, fZ) {
        var QZ = this;
        return TQ((function*() {
          const aZ = QZ._client;
          if (!aZ) return;
          const sZ = {
              distinct_id: aZ.distinctId,
              token: aZ.projectToken,
              person_properties: {
                $lib: aZ.library.name,
                $lib_version: aZ.library.version
              }
            },
            GZ = QZ._getValidEvaluationEnvironments();
          GZ.length && (sZ.evaluation_contexts = GZ);
          const pZ = QZ._getValidFlagKeys();
          let yZ;
          WQ(pZ) || (sZ.flag_keys = pZ);
          try {
            var rZ;
            const fZ = null === (rZ = (yield aZ.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: sZ,
              compression: QZ._config.compression,
              sentAt: "body",
              timeoutMs: QZ._config.requestTimeoutMs
            })).json) || void 0 === rZ ? void 0 : rZ.featureFlagPayloads;
            yZ = (null == fZ ? void 0 : fZ[ZZ]) || void 0
          } catch (ZZ) {
            return void QZ._logger.error("Remote config feature flag request failed", ZZ)
          }
          try {
            fZ(yZ)
          } catch (ZZ) {
            QZ._logger.error("Remote config feature flag callback failed", ZZ)
          }
        }))()
      }
      isFeatureEnabled(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (fZ.fresh && !this._flagsLoadedFromRemote) return fZ.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ZZ + DC), fZ.defaultValue;
        const QZ = this.getFeatureFlag(ZZ, fZ);
        return WQ(QZ) ? fZ.defaultValue : !!QZ
      }
      addFeatureFlagsHandler(ZZ) {
        this.featureFlagEventHandlers.push(ZZ)
      }
      removeFeatureFlagsHandler(ZZ) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((fZ => fZ !== ZZ))
      }
      receivedFeatureFlags(ZZ, fZ, QZ) {
        this._receivedFeatureFlags(ZZ, fZ, QZ)
      }
      _receivedFeatureFlags(ZZ, fZ, QZ) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const aZ = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            sZ = arguments.length > 4 ? arguments[4] : void 0,
            GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kC;
          const pZ = ((ZZ, fZ) => {
              const QZ = ZZ.flags;
              if (QZ) {
                const fZ = Object.fromEntries(Object.keys(QZ).map((ZZ => {
                    var fZ;
                    return [ZZ, null !== (fZ = QZ[ZZ].variant) && void 0 !== fZ ? fZ : QZ[ZZ].enabled]
                  }))),
                  aZ = Object.fromEntries(Object.keys(QZ).filter((ZZ => QZ[ZZ].enabled)).filter((ZZ => {
                    var fZ;
                    return !WQ(null === (fZ = QZ[ZZ].metadata) || void 0 === fZ ? void 0 : fZ.payload)
                  })).map((ZZ => {
                    var fZ;
                    return [ZZ, null === (fZ = QZ[ZZ].metadata) || void 0 === fZ ? void 0 : fZ.payload]
                  })));
                return ns(ns({}, ZZ), {}, {
                  featureFlags: fZ,
                  featureFlagPayloads: aZ
                })
              }
              return ZZ.featureFlags && fZ.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ZZ
            })(ZZ, GZ),
            NZ = pZ.flags,
            vZ = pZ.featureFlags,
            uZ = pZ.featureFlagPayloads;
          if (!vZ) return;
          const qZ = ZZ.requestId,
            zZ = ZZ.evaluatedAt;
          if (JQ(vZ)) {
            GZ.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ZZ = {};
            if (vZ)
              for (let fZ = 0; vZ.length > fZ; fZ++) ZZ[vZ[fZ]] = !0;
            return {
              [yZ]: vZ,
              [KZ]: ZZ,
              [CZ]: !1
            }
          }
          let oZ = vZ,
            nZ = uZ,
            JZ = NZ;
          if (null == sZ ? void 0 : sZ.partialResponse) {
            const ZZ = Object.keys(oZ),
              sZ = nZ || {};
            oZ = ns(ns({}, fZ), oZ), nZ = ns(ns({}, QZ), sZ), ZZ.forEach((ZZ => {
              ZZ in sZ || null == nZ || delete nZ[ZZ]
            })), JZ = ns(ns({}, aZ), JZ)
          } else if (ZZ.errorsWhileComputingFlags)
            if (NZ) {
              const ZZ = new Set(Object.keys(NZ).filter((ZZ => {
                var fZ;
                return !(null === (fZ = NZ[ZZ]) || void 0 === fZ ? void 0 : fZ.failed)
              })));
              oZ = ns(ns({}, fZ), Object.fromEntries(Object.entries(oZ).filter((fZ => {
                let [QZ] = fZ;
                return ZZ.has(QZ)
              }))));
              const sZ = Object.fromEntries(Object.entries(nZ || {}).filter((fZ => {
                let [QZ] = fZ;
                return ZZ.has(QZ)
              })));
              nZ = ns(ns({}, QZ), sZ), ZZ.forEach((ZZ => {
                ZZ in sZ || null == nZ || delete nZ[ZZ]
              })), JZ = ns(ns({}, aZ), Object.fromEntries(Object.entries(JZ || {}).filter((fZ => {
                let [QZ] = fZ;
                return ZZ.has(QZ)
              }))))
            } else oZ = ns(ns({}, fZ), oZ), nZ = ns(ns({}, QZ), nZ), JZ = ns(ns({}, aZ), JZ);
          return ns(ns({
            [yZ]: Object.keys(RC(oZ)),
            [KZ]: oZ || {},
            [hZ]: nZ || {},
            [rZ]: JZ || {},
            [CZ]: !0 === ZZ.minimalFlagCalledEvents
          }, qZ ? {
            [IZ]: qZ
          } : {}), zZ ? {
            [gZ]: zZ
          } : {})
        }(ZZ, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), QZ, this._logger);
        if (aZ)
          if (!1 === (null == QZ ? void 0 : QZ.persist)) {
            const ZZ = !WQ(this._client.kv.get(KZ));
            this._bootstrapState = aZ, ZZ || this._set(aZ)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(aZ, ZZ, !!(null == QZ ? void 0 : QZ.partialResponse)), this._set(aZ);
        else fZ && this._fallBackToPersistedFlags();
        fZ || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(fZ)
      }
      override(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ZZ,
          suppressWarning: fZ
        })
      }
      overrideFeatureFlags(ZZ) {
        this._overrideFeatureFlags(ZZ)
      }
      _overrideFeatureFlags(ZZ) {
        if (this._client) {
          if (!1 === ZZ) return this._remove([oZ, nZ]), this._fireFeatureFlagsCallbacks(), void VC.info("All overrides cleared");
          if (JQ(ZZ)) return this._set({
            [oZ]: TC(ZZ)
          }), this._fireFeatureFlagsCallbacks(), void VC.info("Flag overrides set", {
            flags: ZZ
          });
          if (ZZ && "object" == typeof ZZ && ("flags" in ZZ || "payloads" in ZZ)) {
            var fZ;
            const QZ = ZZ;
            this._override_warning = Boolean(null !== (fZ = QZ.suppressWarning) && void 0 !== fZ && fZ);
            const aZ = {},
              sZ = QZ.flags,
              GZ = QZ.payloads;
            return sZ && (aZ[oZ] = JQ(sZ) ? TC(sZ) : sZ), GZ && (aZ[nZ] = GZ), Object.keys(aZ).length && this._set(aZ), !1 === sZ && !1 === GZ ? this._remove([oZ, nZ]) : !1 === sZ ? this._remove(oZ) : !1 === GZ && this._remove(nZ), this._fireFeatureFlagsCallbacks(), !1 === sZ ? VC.info("Flag overrides cleared") : sZ && VC.info("Flag overrides set", {
              flags: sZ
            }), void(!1 === GZ ? VC.info("Payload overrides cleared") : GZ && VC.info("Payload overrides set", {
              payloads: GZ
            }))
          }
          if (ZZ && "object" == typeof ZZ) return this._set({
            [oZ]: ZZ
          }), this._fireFeatureFlagsCallbacks(), void VC.info("Flag overrides set", {
            flags: ZZ
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: ZZ
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(ZZ) {
        if (this.addFeatureFlagsHandler(ZZ), this._hasLoadedFlags) {
          const {
            flags: fZ,
            flagVariants: QZ
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ZZ(fZ, QZ)
          } catch (ZZ) {
            this._logger.error("Error while running feature flags callback", ZZ)
          }
        }
        return () => this.removeFeatureFlagsHandler(ZZ)
      }
      updateEarlyAccessFeatureEnrollment(ZZ, fZ, QZ) {
        var aZ;
        const sZ = (this._prop("$early_access_features") || []).find((fZ => fZ.flagKey === ZZ)),
          GZ = {
            [`$feature_enrollment/${ZZ}`]: fZ
          },
          pZ = {
            $feature_flag: ZZ,
            $feature_enrollment: fZ,
            $set: GZ
          };
        sZ && (pZ.$early_access_feature_name = sZ.name), QZ && (pZ.$feature_enrollment_stage = QZ);
        const rZ = ns(ns({}, this.getFlagVariants()), {}, {
          [ZZ]: fZ
        });
        null === (aZ = this._crossTabPersistence) || void 0 === aZ || aZ.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ZZ],
          $enabled_feature_flags: [ZZ],
          $stored_person_properties: Object.keys(GZ)
        }), this._set({
          [yZ]: Object.keys(RC(rZ)),
          [KZ]: rZ,
          [uZ]: ns(ns({}, this._prop("$stored_person_properties") || {}), GZ)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var NZ;
          null === (NZ = this._client) || void 0 === NZ || NZ.capture("$feature_enrollment_update", pZ)
        } catch (ZZ) {
          this._logger.error("Failed to capture early access feature enrollment", ZZ)
        }
      }
      getEarlyAccessFeatures(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = arguments.length > 2 ? arguments[2] : void 0;
        const aZ = this._prop(pZ);
        !aZ || fZ ? this._getEarlyAccessFeatures(ZZ, QZ) : ZZ(aZ)
      }
      _getEarlyAccessFeatures(ZZ, fZ) {
        var QZ = this;
        return TQ((function*() {
          const aZ = QZ._client;
          if (!aZ) return;
          const sZ = fZ ? `&${fZ.map((ZZ=>`stage=${ZZ}`)).join("&")}` : "";
          let GZ;
          try {
            const ZZ = yield aZ.sendRequest(`/api/early_access_features/?token=${aZ.projectToken}${sZ}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ZZ.json) return;
            GZ = ZZ.json.earlyAccessFeatures, QZ._set({
              [pZ]: GZ
            })
          } catch (ZZ) {
            return void QZ._logger.error("Early access feature request failed", ZZ)
          }
          try {
            ZZ(GZ)
          } catch (ZZ) {
            QZ._logger.error("Early access feature callback failed", ZZ)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ZZ = this.getFlags(),
          fZ = this.getFlagVariants();
        return {
          flags: ZZ.filter((ZZ => fZ[ZZ])),
          flagVariants: Object.keys(fZ).filter((ZZ => fZ[ZZ])).reduce(((ZZ, QZ) => (ZZ[QZ] = fZ[QZ], ZZ)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ZZ) {
        this._rebuildEventProperties();
        const {
          flags: fZ,
          flagVariants: QZ
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((aZ => {
          try {
            aZ(fZ, QZ, {
              errorsLoading: ZZ
            })
          } catch (ZZ) {
            this._logger.error("Error while running feature flags callback", ZZ)
          }
        }))
      }
      setPersonPropertiesForFlags(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ZZ, fZ)
      }
      _setPersonPropertiesForFlags(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const QZ = this._prop("$stored_person_properties") || {},
          aZ = (null == ZZ ? void 0 : ZZ.$set) || ((null == ZZ ? void 0 : ZZ.$set_once) ? {} : ZZ),
          sZ = null == ZZ ? void 0 : ZZ.$set_once,
          GZ = {};
        if (sZ)
          for (const pZ in sZ)({}).hasOwnProperty.call(sZ, pZ) && (pZ in QZ || (GZ[pZ] = sZ[pZ]));
        this._set({
          [uZ]: ns(ns(ns({}, QZ), GZ), aZ)
        }), fZ && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const QZ = ns({}, this._prop("$stored_person_properties") || {});
        ZZ.forEach((ZZ => {
          delete QZ[ZZ]
        })), this._set({
          [uZ]: QZ
        }), fZ && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(uZ), ZZ && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const QZ = this._prop("$stored_group_properties") || {},
          aZ = ns({}, QZ);
        for (const sZ of Object.keys(ZZ)) aZ[sZ] = ns(ns({}, QZ[sZ]), ZZ[sZ]);
        this._set({
          [vZ]: aZ
        }), fZ && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ZZ) {
        if (ZZ) {
          const fZ = this._prop("$stored_group_properties") || {};
          this._set({
            [vZ]: ns(ns({}, fZ), {}, {
              [ZZ]: {}
            })
          })
        } else this._remove(vZ)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "GZ"), this._settleReloads(this._activeReloads, "GZ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const lC = Op("[FeatureFlags]");
    var xC = class {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ZZ, fZ)
      }
      update(ZZ, fZ) {
        this._snapshot = ((ZZ, fZ) => {
          var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
          return {
            bootstrap: {
              featureFlags: null !== (QZ = null === (aZ = ZZ.bootstrap) || void 0 === aZ ? void 0 : aZ.featureFlags) && void 0 !== QZ ? QZ : void 0,
              featureFlagPayloads: null !== (sZ = null === (GZ = ZZ.bootstrap) || void 0 === GZ ? void 0 : GZ.featureFlagPayloads) && void 0 !== sZ ? sZ : void 0
            },
            remoteRequestsDisabled: fZ,
            featureFlagsDisabled: !!ZZ.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ZZ.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ZZ.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ZZ.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (pZ = ZZ.remote_config_refresh_interval_ms) && void 0 !== pZ ? pZ : 3e5,
            idleRefreshBackoff: WQ(ZZ.remote_config_refresh_interval_ms),
            requestTimeoutMs: ZZ.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (yZ = ZZ.feature_flag_request_max_retries) && void 0 !== yZ ? yZ : 1),
            compression: ZZ.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (rZ = null !== (NZ = ZZ.evaluation_contexts) && void 0 !== NZ ? NZ : ZZ.evaluation_environments) && void 0 !== rZ ? rZ : [],
            flagKeys: JQ(ZZ.flag_keys) ? ZZ.flag_keys : void 0
          }
        })(ZZ, fZ), !ZZ.evaluation_environments || ZZ.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (lC.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), WQ(ZZ.flag_keys) || JQ(ZZ.flag_keys) || lC.error("Invalid flag_keys found:", ZZ.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const wC = ZZ => UQ(ZZ) && ("RangeError" === ZZ.name && 0 === ZZ.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ZZ.name && "too much recursion" === ZZ.message),
      jC = Op("[Error tracking]"),
      BC = "webkit-masked-url:",
      ZK = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      fK = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", BC],
      QK = ["__firefox__", "__gCrWeb"],
      aK = "Refusing to render web experiment since the viewer is a likely bot",
      sK = {
        icontains: (ZZ, fZ) => fZ.toLowerCase().indexOf(ZZ.toLowerCase()) > -1,
        not_icontains: (ZZ, fZ) => -1 === fZ.toLowerCase().indexOf(ZZ.toLowerCase()),
        regex: (ZZ, fZ) => GI(fZ, ZZ),
        not_regex: (ZZ, fZ) => !GI(fZ, ZZ),
        exact: (ZZ, fZ) => fZ === ZZ,
        is_not: (ZZ, fZ) => fZ !== ZZ
      },
      GK = Op("[Conversations]"),
      pK = "Conversations not available yet.";

    function yK(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ, yZ, rZ;
      const NZ = null !== (QZ = null == ZZ ? void 0 : ZZ.flushIntervalMs) && void 0 !== QZ ? QZ : 3e3,
        gZ = null !== (aZ = null == ZZ ? void 0 : ZZ.maxBufferSize) && void 0 !== aZ ? aZ : 100,
        IZ = (null == fZ ? void 0 : fZ.consoleCapture) ? void 0 : null !== (sZ = null == ZZ ? void 0 : ZZ.maxLogsPerInterval) && void 0 !== sZ ? sZ : 1e3,
        CZ = WQ(IZ) ? Math.max(gZ, 2048) : Math.max(gZ, IZ),
        KZ = ns(ns({}, function() {
          let ZZ = "",
            fZ = "";
          try {
            var QZ;
            const aZ = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              sZ = null == aZ || null === (QZ = aZ.navigator) || void 0 === QZ ? void 0 : QZ.userAgent;
            sZ && ([ZZ, fZ] = ja(sZ))
          } catch (ZZ) {}
          return function(ZZ, fZ) {
            const QZ = function(ZZ) {
              if (ZZ) return {}.hasOwnProperty.call(Wp, ZZ) ? Wp[ZZ] : ZZ
            }(ZZ);
            return ns(ns({}, QZ ? {
              "os.name": QZ
            } : {}), fZ ? {
              "os.version": fZ
            } : {})
          }(ZZ, fZ)
        }()), null == ZZ ? void 0 : ZZ.resourceAttributes);
      return {
        serviceName: null !== (GZ = null !== (pZ = null == KZ ? void 0 : KZ["service.name"]) && void 0 !== pZ ? pZ : null == ZZ ? void 0 : ZZ.serviceName) && void 0 !== GZ ? GZ : null == fZ ? void 0 : fZ.serviceNameDefault,
        serviceVersion: null !== (yZ = null == KZ ? void 0 : KZ["service.version"]) && void 0 !== yZ ? yZ : null == ZZ ? void 0 : ZZ.serviceVersion,
        environment: null !== (rZ = null == KZ ? void 0 : KZ["deployment.environment"]) && void 0 !== rZ ? rZ : null == ZZ ? void 0 : ZZ.environment,
        resourceAttributes: KZ,
        beforeSend: null == ZZ ? void 0 : ZZ.beforeSend,
        flushIntervalMs: NZ,
        maxBufferSize: gZ,
        maxQueueSize: CZ,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: NZ,
        maxLogsPerInterval: IZ,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const rK = ["debug", "log", "warn", "error", "info"],
      NK = ZZ => {
        for (; null == ZZ ? void 0 : ZZ.__rrweb_original__;) ZZ = ZZ.__rrweb_original__;
        return ZZ
      },
      gK = "console",
      IK = "__posthogHandledLogsRequestError",
      CK = (ZZ, fZ) => {
        const QZ = ZZ instanceof Error ? ZZ : new Error(fZ);
        return QZ[IK] = !0, QZ
      },
      KK = ZZ => !!ZZ && "object" == typeof ZZ && !0 === ZZ[IK];
    var vK = class {
      get _coreLogger() {
        var ZZ = this;
        return ns(ns({}, this._logger), {}, {
          error: function() {
            for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
            QZ.some(KK) || ZZ._logger.error(...QZ)
          }
        })
      }
      constructor(ZZ, fZ) {
        var QZ;
        this._configSource = ZZ, this._getSdkContext = fZ, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Op("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ZZ, fZ;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ZZ = this._core) || void 0 === ZZ || ZZ.onReconnect(), null === (fZ = this._consoleCore) || void 0 === fZ || fZ.onReconnect())
        }, this._isLogsEnabled = !!(null === (QZ = ZZ.get()) || void 0 === QZ ? void 0 : QZ.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (aZ) {
            this._window = void 0
          }
          this._window && (Zy(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ZZ, fZ, QZ, aZ) {
        this._listenForReconnect();
        const sZ = yK(this._configSource.get(), QZ);
        return [new Hp(this._createHost(ZZ, fZ), sZ, this._coreLogger, (() => this._getSdkContext()), (ZZ => ZZ()), void 0, aZ), sZ]
      }
      _getCore() {
        const ZZ = this._configSource.get();
        var fZ;
        return this._core && this._resolvedFrom === ZZ || (null === (fZ = this._core) || void 0 === fZ || fZ.reset(), this._resolvedFrom = ZZ, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ZZ => {
          this._queue = ZZ
        }))), this._core
      }
      _getConsoleCore() {
        const ZZ = this._configSource.get();
        var fZ;
        return this._consoleCore && this._consoleResolvedFrom === ZZ || (null === (fZ = this._consoleCore) || void 0 === fZ || fZ.reset(), this._consoleResolvedFrom = ZZ, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ZZ => {
          this._consoleQueue = ZZ
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, gK)), this._consoleCore
      }
      setup(ZZ) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ZZ, this._logger = ZZ.logger.createLogger("[logs]"), WC(ZZ.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ZZ)
        }))
      }
      _finishSetup(ZZ) {
        var fZ;
        this._listenForReconnect(), (null === (fZ = this._configSource.get()) || void 0 === fZ ? void 0 : fZ.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ZZ.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let QZ = !1;
        const aZ = ZZ.onRemoteConfig((ZZ => {
          var fZ;
          QZ = ZZ.ok && !0 === (null === (fZ = ZZ.config.logs) || void 0 === fZ ? void 0 : fZ.captureConsoleLogs), this.onRemoteConfig(ZZ)
        }));
        this._disposed ? aZ.dispose() : (this._remoteConfigSubscription = aZ, QZ || this.loadIfEnabled())
      }
      dispose() {
        var ZZ, fZ, QZ, aZ, sZ, GZ, pZ;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ZZ = this._remoteConfigSubscription) || void 0 === ZZ || ZZ.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (fZ = this._window) || void 0 === fZ || fZ.removeEventListener("online", this._onReconnect), null === (QZ = this._consoleLogsDispose) || void 0 === QZ || QZ.call(this), this._consoleLogsDispose = void 0, null === (aZ = this._core) || void 0 === aZ || aZ.clearQueue(), null === (sZ = this._consoleCore) || void 0 === sZ || sZ.clearQueue(), null === (GZ = this._core) || void 0 === GZ || GZ.reset(), null === (pZ = this._consoleCore) || void 0 === pZ || pZ.reset())
      }
      onRemoteConfig(ZZ) {
        var fZ, QZ;
        if (this._disposed) return;
        const aZ = ZZ.ok ? null === (fZ = ZZ.config.logs) || void 0 === fZ ? void 0 : fZ.captureConsoleLogs : void 0;
        MQ(aZ) ? this._stopRecorderStartedByPersistedHint() : (null === (QZ = this._client) || void 0 === QZ || QZ.kv.set(this._configSource.captureHintKey, !!aZ), aZ ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ZZ, fZ, QZ, aZ;
        this._stopConsoleRecorder(), null === (ZZ = this._core) || void 0 === ZZ || ZZ.clearQueue(), this._queue = [], null === (fZ = this._core) || void 0 === fZ || fZ.reset(), null === (QZ = this._consoleCore) || void 0 === QZ || QZ.clearQueue(), this._consoleQueue = [], null === (aZ = this._consoleCore) || void 0 === aZ || aZ.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ZZ) {
        !this._disposed && this._client && this._getCore().captureLog(ZZ)
      }
      captureConsoleLog(ZZ) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ZZ)
      }
      captureBufferedConsoleLog(ZZ, fZ, QZ) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ZZ, {
          context: fZ,
          occurredAtMs: QZ
        })
      }
      _onOptOut() {
        var ZZ;
        this._stopConsoleRecorder(), null === (ZZ = this._consoleCore) || void 0 === ZZ || ZZ.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var ZZ, fZ = this;
        if (this._isRecordingConsole || !(null === (ZZ = this._window) || void 0 === ZZ ? void 0 : ZZ.console)) return;
        const QZ = yK(this._configSource.get()).maxBufferSize;
        let aZ = !0;
        this._consoleRecorderUnpatchers.push((() => {
          aZ = !1
        }));
        for (const sZ of rK) {
          let GZ;
          try {
            GZ = NK(this._window.console[sZ])
          } catch (ZZ) {
            continue
          }
          GZ && this._consoleRecorderUnpatchers.push(yC(this._window.console, sZ, (ZZ => {
            const pZ = function() {
              for (var GZ = arguments.length, pZ = new Array(GZ), yZ = 0; yZ < GZ; yZ++) pZ[yZ] = arguments[yZ];
              try {
                aZ && fZ._recordConsoleEntry(sZ, pZ, QZ)
              } catch (sZ) {}
              return ZZ.apply(fZ._window.console, pZ)
            };
            return pZ.__rrweb_original__ = GZ, pZ
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ZZ, fZ, QZ) {
        var aZ;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== fZ.length)
          if (null === (aZ = this._client) || void 0 === aZ ? void 0 : aZ.canCapture) {
            if (QZ > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ZZ,
                  args: fZ,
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
          for (const ZZ of this._consoleRecorderUnpatchers) ZZ();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const ZZ = this._consoleBuffer;
        return this._stopConsoleRecorder(), ZZ
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (ZZ, fZ) => this.captureLog({
            body: ZZ,
            level: "trace",
            attributes: fZ
          }),
          debug: (ZZ, fZ) => this.captureLog({
            body: ZZ,
            level: "debug",
            attributes: fZ
          }),
          info: (ZZ, fZ) => this.captureLog({
            body: ZZ,
            level: "info",
            attributes: fZ
          }),
          warn: (ZZ, fZ) => this.captureLog({
            body: ZZ,
            level: "warn",
            attributes: fZ
          }),
          error: (ZZ, fZ) => this.captureLog({
            body: ZZ,
            level: "error",
            attributes: fZ
          }),
          fatal: (ZZ, fZ) => this.captureLog({
            body: ZZ,
            level: "fatal",
            attributes: fZ
          })
        }), this._capture_logger
      }
      flushLogs(ZZ) {
        this._client && (ZZ ? this._flushViaTransport(ZZ) : (this._core && this._core.flush().catch((ZZ => this._logFlushError(ZZ))), this._consoleCore && this._consoleCore.flush().catch((ZZ => this._logFlushError(ZZ)))))
      }
      flush() {
        var ZZ = this;
        return TQ((function*() {
          var fZ, QZ;
          const aZ = null === (fZ = ZZ._core) || void 0 === fZ ? void 0 : fZ.flush().catch((fZ => ZZ._logFlushError(fZ))),
            sZ = null === (QZ = ZZ._consoleCore) || void 0 === QZ ? void 0 : QZ.flush().catch((fZ => ZZ._logFlushError(fZ)));
          yield aZ, yield sZ
        }))()
      }
      _logFlushError(ZZ) {
        KK(ZZ) || this._logger.error("PostHog logs flush failed:", ZZ)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ZZ = this._getConsoleLoader();
        if (ZZ) {
          this._isLoading = !0;
          try {
            ZZ(((ZZ, fZ) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ZZ || !fZ) this._logger.error("Could not load logs script", ZZ), this._stopConsoleRecorder();
                else {
                  const ZZ = this._takeConsoleBuffer();
                  this._consoleLogsDispose = fZ.initialize(this._client), this._isLoaded = !0, ZZ.length > 0 && fZ.replay(this._client, ZZ)
                }
            }))
          } catch (ZZ) {
            throw this._isLoading = !1, ZZ
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ZZ, fZ) {
        const QZ = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !QZ.canCapture
          },
          getPersistedProperty: fZ => fZ === gQ.LogsQueue ? ZZ() : void 0,
          setPersistedProperty(ZZ, QZ) {
            ZZ === gQ.LogsQueue && fZ(null != QZ ? QZ : [])
          },
          _sendLogsBatch: ZZ => this._sendLogsBatch(ZZ),
          getLibraryId: () => QZ.library.name,
          getLibraryVersion: () => QZ.library.version
        }
      }
      _sendLogsBatch(ZZ) {
        return new Promise((fZ => {
          if (Vr(this._consecutiveStatusZeroFailures, 3)) return void fZ({
            kind: "fatal",
            error: CK(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let QZ = !1;
          const aZ = ZZ => {
              QZ || (QZ = !0, clearTimeout(sZ), fZ(ZZ))
            },
            sZ = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), aZ({
                kind: "retry-later",
                error: CK(void 0, "logs request timed out")
              })
            }), 9e4),
            GZ = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ZZ,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ZZ => {
            var fZ;
            const QZ = ZZ.statusCode;
            this._trackEndpointReachability(QZ, GZ), QZ >= 200 && 300 > QZ ? aZ({
              kind: "ok"
            }) : 413 === QZ ? aZ({
              kind: "too-large"
            }) : 0 !== QZ && 408 !== QZ && 429 !== QZ && 500 > QZ ? aZ({
              kind: "fatal",
              error: new Error(`logs request failed with status ${QZ}`)
            }) : 0 === QZ ? (ZZ.error || this._logger.warn("Logs request failed before receiving an HTTP response"), aZ({
              kind: "retry-later",
              error: CK(ZZ.error, "logs request failed before receiving an HTTP response")
            })) : aZ({
              kind: "retry-later",
              error: null !== (fZ = ZZ.error) && void 0 !== fZ ? fZ : new Error(`logs request failed with status ${QZ}`)
            })
          }), (ZZ => {
            aZ({
              kind: "retry-later",
              error: ZZ
            })
          }))
        }))
      }
      _trackEndpointReachability(ZZ, fZ) {
        (0 !== ZZ || fZ) && (this._consecutiveStatusZeroFailures = Dr(ZZ, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ZZ) {
        this._queue.length > 0 && this._drainQueueViaTransport(ZZ, this._queue, this._resolvedConfig, this._client.library.name, (ZZ => {
          this._queue = ZZ
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ZZ, this._consoleQueue, this._consoleResolvedConfig, gK, (ZZ => {
          this._consoleQueue = ZZ
        }))
      }
      _drainQueueViaTransport(ZZ, fZ, QZ, aZ, sZ) {
        if (0 === fZ.length) return;
        const GZ = fZ.map((ZZ => ZZ.record));
        sZ([]);
        const pZ = dp(GZ, Xp(QZ, this._client.library.name, this._client.library.version), aZ, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: pZ,
          compression: "best-available",
          transport: ZZ,
          timeoutMs: 6e4
        }).catch((ZZ => this._logFlushError(ZZ)))
      }
    };
    const uK = Op("[NetworkMetrics]"),
      qK = () => {
        var ZZ;
        return (null == jf || null === (ZZ = jf.performance) || void 0 === ZZ ? void 0 : ZZ.now) ? jf.performance.now() : Date.now()
      },
      zK = {
        "http:": 80,
        "https:": 443
      },
      hK = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      oK = (ZZ, fZ) => {
        var QZ;
        const aZ = String(fZ);
        return {
          method: String(ZZ).toUpperCase(),
          url: (null === (QZ = Or(aZ)) || void 0 === QZ ? void 0 : QZ.href) || aZ
        }
      },
      nK = function(ZZ, fZ, QZ, aZ, sZ, GZ) {
        let pZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var yZ, rZ;
          const NZ = sZ();
          if (!NZ) return;
          const gZ = QZ || void 0,
            IZ = qK() - aZ,
            CZ = Or(fZ.url);
          if (CZ && "http:" !== CZ.protocol && "https:" !== CZ.protocol) return;
          const KZ = {
              url: (null == CZ ? void 0 : CZ.href) || fZ.url,
              method: fZ.method
            },
            vZ = cQ(NZ.name) ? NZ.name(KZ) : SQ(NZ.name) ? NZ.name : "http.client.request.duration";
          if (!vZ) return;
          const uZ = pZ && !gZ ? void 0 : ((ZZ, fZ) => ZZ ? 400 > ZZ ? void 0 : String(ZZ) : (null == fZ ? void 0 : fZ.name) || "_OTHER")(gZ, GZ),
            qZ = ns(ns(ns(ns(ns({}, (ZZ => {
              const fZ = hK.has(ZZ) ? ZZ : "_OTHER";
              return ns({
                "http.request.method": fZ
              }, "_OTHER" === fZ && ZZ !== fZ ? {
                "http.request.method_original": ZZ
              } : {})
            })(KZ.method)), CZ ? (ZZ => {
              return {
                "server.address": ZZ.hostname.startsWith("[") && ZZ.hostname.endsWith("]") ? ZZ.hostname.slice(1, -1) : ZZ.hostname,
                "server.port": Number(ZZ.port) || zK[ZZ.protocol],
                "url.scheme": ZZ.protocol.slice(0, -1),
                "url.template": (fZ = ZZ.pathname, fZ.split("/").map((ZZ => (ZZ => /^\d+$/.test(ZZ) || ZZ.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ZZ))(ZZ) ? ":id" : ZZ)).join("/"))
              };
              var fZ
            })(CZ) : {}), gZ ? {
              "http.response.status_code": gZ
            } : {}), uZ ? {
              "error.type": uZ
            } : {}), null === (yZ = NZ.attributes) || void 0 === yZ ? void 0 : yZ.call(NZ, KZ, {
              status: gZ,
              durationMs: IZ
            }));
          null === (rZ = ZZ.metrics) || void 0 === rZ || rZ.histogram(vZ, IZ, {
            unit: "ms",
            attributes: qZ
          })
        } catch (ZZ) {
          uK.error("Failed to record network metric", ZZ)
        }
      },
      JK = () => {},
      cK = (ZZ, fZ) => cQ(null == jf ? void 0 : jf.fetch) ? yC(jf, "fetch", (QZ => function() {
        for (var aZ = arguments.length, sZ = new Array(aZ), GZ = 0; GZ < aZ; GZ++) sZ[GZ] = arguments[GZ];
        const pZ = qK(),
          yZ = QZ.apply(this, sZ);
        if (!fZ()) return yZ;
        try {
          var rZ, NZ, gZ;
          const [QZ, aZ] = sZ, GZ = oK(null !== (rZ = null !== (NZ = null == aZ ? void 0 : aZ.method) && void 0 !== NZ ? NZ : null == QZ ? void 0 : QZ.method) && void 0 !== rZ ? rZ : "GET", null !== (gZ = null == QZ ? void 0 : QZ.url) && void 0 !== gZ ? gZ : QZ);
          return yZ.then((QZ => (nK(ZZ, GZ, null == QZ ? void 0 : QZ.status, pZ, fZ, void 0, !0), QZ)), (QZ => {
            throw nK(ZZ, GZ, void 0, pZ, fZ, QZ), QZ
          }))
        } catch (ZZ) {
          return uK.error("Failed to observe fetch", ZZ), yZ
        }
      })) : JK,
      bK = (ZZ, fZ) => {
        var QZ;
        const aZ = null == jf || null === (QZ = jf.XMLHttpRequest) || void 0 === QZ ? void 0 : QZ.prototype;
        if (!aZ) return JK;
        const sZ = new WeakMap,
          GZ = yC(aZ, "open", (ZZ => function() {
            for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
            try {
              (() => bg.has(this))() || sZ.set(this, oK(QZ[0], QZ[1]))
            } catch (ZZ) {
              uK.error("Failed to observe XHR open", ZZ)
            }
            return ZZ.apply(this, QZ)
          })),
          pZ = yC(aZ, "send", (QZ => function() {
            let aZ;
            try {
              const QZ = sZ.get(this);
              if (QZ && fZ()) {
                const sZ = qK();
                aZ = () => {
                  this.removeEventListener("loadend", aZ), nK(ZZ, QZ, this.status, sZ, fZ)
                }, Zy(this, "loadend", aZ)
              }
            } catch (ZZ) {
              uK.error("Failed to observe XHR send", ZZ)
            }
            try {
              for (var GZ = arguments.length, pZ = new Array(GZ), yZ = 0; yZ < GZ; yZ++) pZ[yZ] = arguments[yZ];
              return QZ.apply(this, pZ)
            } catch (ZZ) {
              throw aZ && this.removeEventListener("loadend", aZ), ZZ
            }
          }));
        return () => {
          GZ(), pZ()
        }
      },
      AK = new WeakMap,
      WK = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      SK = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function LK(ZZ) {
      if (ZZ) return !0 === ZZ ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ZZ.intent,
        model: !1 !== ZZ.model
      }
    }

    function eK(ZZ, fZ) {
      return {}.hasOwnProperty.call(ZZ, fZ)
    }

    function MK(ZZ, fZ) {
      const QZ = Object.create(ZZ);
      return fZ && Object.defineProperty(QZ, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: fZ
      }), QZ
    }

    function XK(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!SQ(ZZ)) return;
      const aZ = ZZ.trim();
      return aZ ? (QZ ? function(ZZ, fZ) {
        return function(ZZ) {
          return ZZ.length >= 10240 && (EG.test(ZZ) || function(ZZ) {
            const fZ = HG.exec(ZZ);
            if (!fZ) return !1;
            let QZ;
            try {
              QZ = decodeURIComponent(ZZ.slice(fZ[0].length))
            } catch (ZZ) {
              return !1
            }
            return PG.test(QZ.replace(/[\r\n]/g, ""))
          }(ZZ) || iG.test(ZZ) && tG.test(ZZ))
        }(ZZ) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ZZ, fZ, QZ) {
          const aZ = 4 * QZ.maxStringLength;
          if (ZZ.length > aZ) {
            const sZ = fZ(ZZ.slice(0, function(ZZ, fZ) {
              let QZ = fZ;
              for (; QZ > 0 && !DG.test(ZZ[QZ - 1]);) QZ--;
              return QZ
            }(ZZ, aZ)));
            if (sZ.length >= 2 * QZ.maxStringLength) return sZ + QZ.truncationSuffix
          }
          return fZ(ZZ)
        }(ZZ, (ZZ => function(ZZ) {
          return Cp(ZZ, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ZZ) {
          let fZ = ZZ.replace(lG, " ");
          return fZ = fZ.replace(xG, dG), fZ = fZ.replace(wG, dG), fZ = fZ.replace(jG, `$1${dG}`), fZ = fZ.replace(Zp, qp), fZ = fZ.replace(BG, dG), fZ = fZ.replace(Qp, `$1${dG}`), fZ = fZ.replace(ap, `$1${dG}`), fZ
        }(Kp(ZZ)))), fZ)
      }(aZ, SK) : aZ).slice(0, fZ) : void 0
    }

    function dK(ZZ) {
      try {
        return bQ(ZZ) && !0 === ZZ.isError
      } catch (ZZ) {
        return !1
      }
    }
    const EK = {
        featureFlags: class extends mC {
          constructor(ZZ) {
            const fZ = new xC(ZZ.config, ZZ._shouldDisableFlags());
            super(fZ), this.name = bI, this._instance = ZZ, this._mutableConfigSource = fZ
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ZZ, fZ) {
            this._mutableConfigSource.update(ZZ, fZ), this._onConfigUpdated()
          }
        }
      },
      tK = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var ZZ;
            return !!(null === (ZZ = this._lazyLoadedSessionRecording) || void 0 === ZZ ? void 0 : ZZ.isStarted)
          }
          get status() {
            var ZZ, fZ;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ZZ = null === (fZ = this._lazyLoadedSessionRecording) || void 0 === fZ ? void 0 : fZ.status) && void 0 !== ZZ ? ZZ : this._recordingStatus
          }
          constructor(ZZ) {
            if (this._instance = ZZ, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = vC, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ZZ, fZ;
                if (!(null == fQ ? void 0 : fQ.visibilityState) || "visible" === fQ.visibilityState) return !0;
                const QZ = null == jf || null === (ZZ = jf.performance) || void 0 === ZZ || null === (fZ = ZZ.getEntriesByType) || void 0 === fZ ? void 0 : fZ.call(ZZ, "visibility-state");
                return !(null == QZ ? void 0 : QZ.length) || QZ.some((ZZ => "visible" === ZZ.name))
              })(), this._onVisibilityChange = () => {
                var ZZ, fZ;
                "visible" === (null == fQ ? void 0 : fQ.visibilityState) && (this._documentWasEverVisible = !0, null === (ZZ = this._lazyLoadedSessionRecording) || void 0 === ZZ || null === (fZ = ZZ.setDocumentWasEverVisible) || void 0 === fZ || fZ.call(ZZ, !0))
              }, !this._instance.sessionManager) throw qC.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == fQ ? void 0 : fQ.addEventListener) && Zy(fQ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ZZ = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var fZ;
            this._sessionRecordingDisposed = !0, null == fQ || null === (fZ = fQ.removeEventListener) || void 0 === fZ || fZ.call(fQ, "visibilitychange", this._onVisibilityChange), ZZ ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ZZ;
            const fZ = !!(null === (ZZ = this._instance.get_property("$session_recording_remote_config")) || void 0 === ZZ ? void 0 : ZZ.enabled),
              QZ = !this._config.disable_session_recording,
              aZ = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return jf && fZ && QZ && !aZ
          }
          startIfEnabledOrStop(ZZ) {
            var fZ;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (fZ = this._lazyLoadedSessionRecording) || void 0 === fZ ? void 0 : fZ.isStarted)) return;
            const QZ = !WQ(Object.assign) && !WQ(Array.from);
            this._isRecordingEnabled && QZ ? (this._lazyLoadAndStart(ZZ), qC.info("starting")) : (this._recordingStatus = vC, this.stopRecording())
          }
          _lazyLoadAndStart(ZZ) {
            var fZ, QZ;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = uC), (null == NQ || null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ || null === (fZ = fZ.rrweb) || void 0 === fZ ? void 0 : fZ.record) && (null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ ? void 0 : QZ.initSessionRecording)) this._onScriptLoaded(ZZ);
              else {
                var aZ, sZ;
                const fZ = this._instance.sessionManager;
                null === (aZ = NQ.__PosthogExtensions__) || void 0 === aZ || null === (sZ = aZ.loadExternalDependency) || void 0 === sZ || sZ.call(aZ, this._instance, this._scriptName, (QZ => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === fZ) return QZ ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), qC.error("could not load recorder", QZ)) : void this._onScriptLoaded(ZZ);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ZZ, fZ;
            null === (ZZ = this._persistFlagsOnSessionListener) || void 0 === ZZ || ZZ.call(this), this._persistFlagsOnSessionListener = void 0, null === (fZ = this._lazyLoadedSessionRecording) || void 0 === fZ || fZ.stop()
          }
          _discardRecording() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var fZ, QZ;
            null === (fZ = this._persistFlagsOnSessionListener) || void 0 === fZ || fZ.call(this), this._persistFlagsOnSessionListener = void 0, null === (QZ = this._lazyLoadedSessionRecording) || void 0 === QZ || QZ.discard({
              discardProducerEvents: ZZ
            })
          }
          _resetSampling() {
            var ZZ, fZ;
            null === (ZZ = this._persistence) || void 0 === ZZ || ZZ.unregister("$session_is_sampled"), null === (fZ = this._persistence) || void 0 === fZ || fZ.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ZZ, fZ) {
            if (MQ(ZZ)) return null;
            const QZ = XQ(ZZ) ? ZZ : parseFloat(ZZ);
            return "number" != typeof(aZ = QZ) || !Number.isFinite(aZ) || 0 > aZ || aZ > 1 ? (qC.warn(`${fZ} must be between 0 and 1. Ignoring invalid value:`, ZZ), null) : QZ;
            var aZ
          }
          _persistRemoteConfig(ZZ) {
            if (this._persistence) {
              var fZ, QZ;
              const aZ = this._persistence,
                sZ = () => {
                  var fZ;
                  const QZ = !1 === ZZ.sessionRecording ? void 0 : ZZ.sessionRecording,
                    sZ = this._validateSampleRate(null === (fZ = this._config.session_recording) || void 0 === fZ ? void 0 : fZ.sampleRate, "session_recording.sampleRate"),
                    GZ = this._validateSampleRate(null == QZ ? void 0 : QZ.sampleRate, "remote config sampleRate"),
                    pZ = null != sZ ? sZ : GZ;
                  MQ(pZ) && this._resetSampling();
                  const yZ = null == QZ ? void 0 : QZ.minimumDurationMilliseconds;
                  aZ.register({
                    [FZ]: ns(ns({
                      cache_timestamp: Date.now(),
                      enabled: !!QZ
                    }, QZ), {}, {
                      networkPayloadCapture: ns({
                        capturePerformance: ZZ.capturePerformance
                      }, null == QZ ? void 0 : QZ.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == QZ ? void 0 : QZ.recordCanvas,
                        fps: null == QZ ? void 0 : QZ.canvasFps,
                        quality: null == QZ ? void 0 : QZ.canvasQuality
                      },
                      sampleRate: pZ,
                      minimumDurationMilliseconds: WQ(yZ) ? null : yZ,
                      endpoint: null == QZ ? void 0 : QZ.endpoint,
                      triggerMatchType: null == QZ ? void 0 : QZ.triggerMatchType,
                      masking: null == QZ ? void 0 : QZ.masking,
                      urlTriggers: null == QZ ? void 0 : QZ.urlTriggers,
                      version: null == QZ ? void 0 : QZ.version,
                      triggerGroups: null == QZ ? void 0 : QZ.triggerGroups
                    })
                  })
                };
              sZ(), null === (fZ = this._persistFlagsOnSessionListener) || void 0 === fZ || fZ.call(this), this._persistFlagsOnSessionListener = null === (QZ = this._instance.sessionManager) || void 0 === QZ ? void 0 : QZ.onSessionId(sZ)
            }
          }
          onRemoteConfig(ZZ) {
            const fZ = ZZ.ok ? ZZ.config : void 0;
            return fZ && "sessionRecording" in fZ ? !1 === fZ.sessionRecording ? (this._persistRemoteConfig(fZ), void this._discardRecording()) : (this._persistRemoteConfig(fZ), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [df]: !0
            }), qC.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var QZ;
            (null === (QZ = this._lazyLoadedSessionRecording) || void 0 === QZ ? void 0 : QZ.log) ? this._lazyLoadedSessionRecording.log(ZZ, fZ): qC.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ZZ, fZ;
            const QZ = null === (ZZ = this._instance) || void 0 === ZZ || null === (ZZ = ZZ.persistence) || void 0 === ZZ ? void 0 : ZZ.get_property(FZ);
            return (null == QZ || null === (fZ = QZ.scriptConfig) || void 0 === fZ ? void 0 : fZ.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ZZ = this._instance.get_property(FZ);
            if (!ZZ) return !1;
            let fZ;
            try {
              fZ = "object" == typeof ZZ ? ZZ : JSON.parse(ZZ)
            } catch (ZZ) {
              return qC.warn("persisted remote config for session recording is invalid and will be ignored", ZZ), !1
            }
            return !MQ(fZ.cache_timestamp) && 36e5 >= Date.now() - fZ.cache_timestamp
          }
          _onScriptLoaded(ZZ) {
            var fZ, QZ, aZ;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ ? void 0 : fZ.initSessionRecording)) return qC.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Xf]: !0
              });
              var sZ;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (sZ = NQ.__PosthogExtensions__) || void 0 === sZ ? void 0 : sZ.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", qC.info("persisted remote config is stale, requesting fresh config before starting"), void new ON(this._instance).load()
              }
              this._recordingStatus = uC, null === (QZ = (aZ = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === QZ || QZ.call(aZ, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ZZ)
            } else this._recordingStatus = vC
          }
          onRRwebEmit(ZZ) {
            var fZ, QZ;
            null === (fZ = this._lazyLoadedSessionRecording) || void 0 === fZ || null === (QZ = fZ.onRRwebEmit) || void 0 === QZ || QZ.call(fZ, ZZ)
          }
          overrideLinkedFlag() {
            var ZZ, fZ;
            this._lazyLoadedSessionRecording || null === (fZ = this._persistence) || void 0 === fZ || fZ.register({
              $replay_override_linked_flag: !0
            }), null === (ZZ = this._lazyLoadedSessionRecording) || void 0 === ZZ || ZZ.overrideLinkedFlag()
          }
          overrideSampling() {
            var ZZ, fZ;
            this._lazyLoadedSessionRecording || null === (fZ = this._persistence) || void 0 === fZ || fZ.register({
              $replay_override_sampling: !0
            }), null === (ZZ = this._lazyLoadedSessionRecording) || void 0 === ZZ || ZZ.overrideSampling()
          }
          overrideTrigger(ZZ) {
            var fZ, QZ;
            this._lazyLoadedSessionRecording || null === (QZ = this._persistence) || void 0 === QZ || QZ.register({
              ["url" === ZZ ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (fZ = this._lazyLoadedSessionRecording) || void 0 === fZ || fZ.overrideTrigger(ZZ)
          }
          get sdkDebugProperties() {
            var ZZ;
            const fZ = {};
            for (const aZ of zC) {
              var QZ;
              const ZZ = null === (QZ = this._instance.sessionPersistence) || void 0 === QZ ? void 0 : QZ.get_property(aZ);
              WQ(ZZ) || (fZ[aZ] = ZZ)
            }
            return ns(ns({}, fZ), (null === (ZZ = this._lazyLoadedSessionRecording) || void 0 === ZZ ? void 0 : ZZ.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ZZ, fZ) {
            var QZ;
            return !!(null === (QZ = this._lazyLoadedSessionRecording) || void 0 === QZ ? void 0 : QZ.tryAddCustomEvent(ZZ, fZ))
          }
          flushBeforeIdentityReset() {
            var ZZ, fZ;
            null === (ZZ = this._lazyLoadedSessionRecording) || void 0 === ZZ || null === (fZ = ZZ.flushBeforeIdentityReset) || void 0 === fZ || fZ.call(ZZ)
          }
        }
      },
      iK = {
        autocapture: class extends QC {
          constructor(ZZ) {
            super(new aC(ZZ)), this.instance = ZZ
          }
        },
        historyAutocapture: class {
          constructor(ZZ) {
            this._isFlushingPageview = !1, this._instance = ZZ, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const ZZ = this._getCaptureOptions();
            return !!(ZZ.path || ZZ.search || this._shouldCaptureHashChanges(ZZ))
          }
          startIfEnabled() {
            this.isEnabled && (Yp.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Yp.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            jf && jf.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ZZ) {
            var fZ;
            if (!jf || (null === (fZ = jf.history[ZZ]) || void 0 === fZ ? void 0 : fZ.__posthog_wrapped__)) return;
            const QZ = this;
            yC(jf.history, ZZ, (fZ => function(aZ, sZ, GZ) {
              var pZ;
              QZ._isUrlChanging(GZ) && QZ._flushPendingPageview(), fZ.call(this, aZ, sZ, GZ), QZ._capturePageview(ZZ, !QZ._isFlushingPageview && "popstate" !== (null == jf || null === (pZ = jf.event) || void 0 === pZ ? void 0 : pZ.type))
            }))
          }
          _getCurrentLocation() {
            const ZZ = null == jf ? void 0 : jf.location;
            if (null == ZZ ? void 0 : ZZ.pathname) return {
              pathname: ZZ.pathname,
              search: ZZ.search,
              hash: ZZ.hash
            }
          }
          _getCaptureOptions() {
            const ZZ = this._instance.config.capture_pageview;
            return "history_change" === ZZ ? {
              path: !0
            } : bQ(ZZ) ? ZZ : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ZZ) {
            const fZ = this._getCaptureOptions(),
              QZ = this._lastLocation;
            return !(!QZ || !(fZ.path && ZZ.pathname !== QZ.pathname || fZ.search && ZZ.search !== QZ.search || this._shouldCaptureHashChanges(fZ) && ZZ.hash !== QZ.hash))
          }
          _capturePageview(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              fZ || this._flushPendingPageview();
              const QZ = this._getCurrentLocation();
              if (!QZ) return;
              if (this._hasLocationChanged(QZ)) {
                const QZ = () => this._instance.capture(mf, {
                  navigation_type: ZZ
                });
                fZ ? (this._pendingPageview = QZ, Promise.resolve().then((() => this._flushPendingPageview()))) : QZ()
              }
              this._lastLocation = QZ
            } catch (fZ) {
              Yp.error(`Error capturing ${ZZ} pageview`, fZ)
            }
          }
          _isUrlChanging(ZZ) {
            var fZ, QZ;
            return !(MQ(ZZ) || !jf) && (null === (fZ = Or(String(ZZ))) || void 0 === fZ ? void 0 : fZ.href) !== (null === (QZ = jf.location) || void 0 === QZ ? void 0 : QZ.href)
          }
          _flushPendingPageview() {
            const ZZ = this._pendingPageview;
            if (ZZ) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ZZ()
              } catch (ZZ) {
                Yp.error("Error capturing deferred pageview", ZZ)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const ZZ = () => {
              this._capturePageview("popstate")
            };
            Zy(jf, "popstate", ZZ), this._popstateListener = () => {
              jf && jf.removeEventListener("popstate", ZZ)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ZZ = () => {
              this._capturePageview("hashchange")
            };
            Zy(jf, "hashchange", ZZ), this._hashchangeListener = () => {
              jf && jf.removeEventListener("hashchange", ZZ)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ZZ) {
            var fZ;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ZZ, this._enabledServerSide = !!(null === (fZ = this.instance.persistence) || void 0 === fZ ? void 0 : fZ.props[iZ]), this.rageclicks = new wI(ZZ.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ZZ = 5e3;
            return bQ(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ZZ = this._config.capture_heatmaps.flush_interval_milliseconds), ZZ
          }
          get isEnabled() {
            return MQ(this._config.capture_heatmaps) ? MQ(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              hC.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ZZ;
              clearInterval(null !== (ZZ = this._flushInterval) && void 0 !== ZZ ? ZZ : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ZZ) {
            if (!ZZ.ok) return;
            const fZ = ZZ.config;
            if (!("heatmaps" in fZ)) return;
            const QZ = !!fZ.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [iZ]: QZ
            }), this._enabledServerSide = QZ, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ZZ = this._buffer;
            return this._buffer = void 0, ZZ
          }
          _onDeadClick(ZZ) {
            oC(ZZ.originalEvent) && this._onClick(ZZ.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == fQ ? void 0 : fQ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            jf && fQ && (this._flushHandler = this._flush.bind(this), Zy(jf, Rf, this._flushHandler), this._onClickHandler = ZZ => this._onClick(ZZ || (null == jf ? void 0 : jf.event)), Zy(fQ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ZZ => this._onMouseMove(ZZ || (null == jf ? void 0 : jf.event)), Zy(fQ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Sr(this.instance, Ar, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Zy(fQ, JZ, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ZZ;
            jf && fQ && (this._flushHandler && jf.removeEventListener(Rf, this._flushHandler), this._onClickHandler && fQ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && fQ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && fQ.removeEventListener(JZ, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ZZ = this._deadClicksCapture) || void 0 === ZZ || ZZ.stop(), this._initialized = !1)
          }
          _getProperties(ZZ, fZ) {
            const QZ = this.instance.scrollManager.scrollY(),
              aZ = this.instance.scrollManager.scrollX(),
              sZ = this.instance.scrollManager.scrollElement(),
              GZ = function(ZZ, fZ, QZ) {
                let aZ = ZZ;
                for (; aZ && ty(aZ) && !iy(aZ, "body");) {
                  if (aZ === QZ) return !1;
                  let yZ;
                  try {
                    var sZ, GZ, pZ;
                    yZ = null === (sZ = null !== (GZ = null === (pZ = aZ.ownerDocument) || void 0 === pZ ? void 0 : pZ.defaultView) && void 0 !== GZ ? GZ : jf) || void 0 === sZ ? void 0 : sZ.getComputedStyle(aZ).position
                  } catch (ZZ) {
                    return !1
                  }
                  if (vQ(fZ, yZ)) return !0;
                  aZ = my(aZ)
                }
                return !1
              }(Oy(ZZ), ["fixed", "sticky"], sZ);
            return {
              x: ZZ.clientX + (GZ ? 0 : aZ),
              y: ZZ.clientY + (GZ ? 0 : QZ),
              target_fixed: GZ,
              type: fZ
            }
          }
          _onClick(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var QZ;
            if (Ey(ZZ.target) || !oC(ZZ)) return;
            const aZ = this._getProperties(ZZ, fZ);
            (null === (QZ = this.rageclicks) || void 0 === QZ ? void 0 : QZ.isRageClick(ZZ.clientX, ZZ.clientY, (new Date).getTime())) && pr(Oy(ZZ), this.instance.config.rageclick) && this._capture(ns(ns({}, aZ), {}, {
              type: "rageclick"
            })), this._capture(aZ)
          }
          _onMouseMove(ZZ) {
            !Ey(ZZ.target) && oC(ZZ) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ZZ, "mousemove"))
            }), 500))
          }
          _capture(ZZ) {
            if (!jf) return;
            const fZ = this._config.disable_capture_url_hashes ? Cs(jf.location.href) : jf.location.href,
              QZ = this._config.custom_personal_data_properties,
              aZ = this._config.mask_personal_data_properties ? [...mr, ...QZ || []] : [],
              sZ = Tr(fZ, aZ, xr);
            this._buffer = this._buffer || {}, this._buffer[sZ] || (this._buffer[sZ] = []), this._buffer[sZ].push(ZZ)
          }
          _flush() {
            this._buffer && !AQ(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Sr,
        webVitalsAutocapture: class {
          constructor(ZZ) {
            var fZ;
            this._instance = ZZ, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", ns({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ZZ, fZ) => ns(ns({}, ZZ), {}, {
                [`$web_vitals_${fZ.name}_event`]: ns({}, fZ),
                [`$web_vitals_${fZ.name}_value`]: fZ.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ZZ => {
              var fZ;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, MQ(null == ZZ ? void 0 : ZZ.name) || MQ(null == ZZ ? void 0 : ZZ.value)) return void NC.error("Invalid metric received", ZZ);
              const QZ = "string" == typeof ZZ.navigationURL ? ZZ.navigationURL : void 0,
                aZ = this._maskedURL(QZ);
              if (WQ(aZ)) return;
              const sZ = XQ(ZZ.navigationId) || "string" == typeof ZZ.navigationId ? `navigation:${ZZ.navigationId}` : `url:${aZ}`;
              if (this._maxAllowedValue && ZZ.value >= this._maxAllowedValue) return void NC.error("Ignoring metric with value >= " + this._maxAllowedValue, ZZ);
              this._buffer.navigationKey !== sZ && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), WQ(this._buffer.navigationKey) && (this._buffer.navigationKey = sZ, this._buffer.url = aZ), this._buffer.firstMetricTimestamp = WQ(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const GZ = null === (fZ = this._instance.sessionManager) || void 0 === fZ ? void 0 : fZ.checkAndGetSessionAndWindowId(!0),
                pZ = ns(ns(ns({}, ZZ), QZ ? {
                  navigationURL: aZ
                } : {}), {}, {
                  $current_url: aZ,
                  timestamp: Date.now()
                });
              if (delete pZ.entries, bQ(ZZ.attribution) && this.attributionMetrics.indexOf(ZZ.name) > -1) {
                const fZ = {};
                for (const QZ of KC) {
                  const aZ = "url" === QZ && "string" == typeof ZZ.attribution[QZ] ? this._maskedURL(ZZ.attribution[QZ]) : ZZ.attribution[QZ];
                  WQ(aZ) || (fZ[QZ] = aZ)
                }
                pZ.attribution = fZ
              } else delete pZ.attribution;
              WQ(GZ) || (pZ.$session_id = GZ.sessionId, pZ.$window_id = GZ.windowId), this._buffer.metrics.push(pZ), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ZZ, fZ, QZ, aZ, sZ = !1;
              const GZ = NQ.__PosthogExtensions__,
                pZ = null == GZ ? void 0 : GZ.postHogWebVitalsCallbacksByFlavor,
                yZ = (null == pZ ? void 0 : pZ[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && WQ(pZ) ? null == GZ ? void 0 : GZ.postHogWebVitalsCallbacks : void 0);
              if (!WQ(yZ)) {
                const GZ = yZ.withoutAttribution,
                  pZ = this.attributionMetrics;
                sZ = !WQ(GZ), ZZ = pZ.indexOf("LCP") > -1 ? yZ.onLCP : (null == GZ ? void 0 : GZ.onLCP) || yZ.onLCP, fZ = pZ.indexOf("CLS") > -1 ? yZ.onCLS : (null == GZ ? void 0 : GZ.onCLS) || yZ.onCLS, QZ = pZ.indexOf("FCP") > -1 ? yZ.onFCP : (null == GZ ? void 0 : GZ.onFCP) || yZ.onFCP, aZ = pZ.indexOf("INP") > -1 ? yZ.onINP : (null == GZ ? void 0 : GZ.onINP) || yZ.onINP
              }
              if (!(ZZ && fZ && QZ && aZ)) return void NC.error("web vitals callbacks not loaded - not starting");
              const rZ = {
                  reportSoftNavs: this.useSoftNavs
                },
                NZ = sZ && this.attributionMetrics.indexOf("INP") > -1 ? ns(ns({}, rZ), {}, {
                  includeProcessedEventEntries: !1
                }) : rZ;
              this.allowedMetrics.indexOf("LCP") > -1 && ZZ(this._addToBuffer.bind(this), rZ), this.allowedMetrics.indexOf("CLS") > -1 && fZ(this._addToBuffer.bind(this), rZ), this.allowedMetrics.indexOf("FCP") > -1 && QZ(this._addToBuffer.bind(this), rZ), this.allowedMetrics.indexOf("INP") > -1 && aZ(this._addToBuffer.bind(this), NZ), this._initialized = !0
            }, this._enabledServerSide = !!(null === (fZ = this._instance.persistence) || void 0 === fZ ? void 0 : fZ.props[kZ]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ZZ, fZ;
            const QZ = bQ(this._perfConfig) ? null === (ZZ = this._perfConfig) || void 0 === ZZ ? void 0 : ZZ.web_vitals_allowed_metrics : void 0;
            return MQ(QZ) ? (null === (fZ = this._instance.persistence) || void 0 === fZ ? void 0 : fZ.props.$web_vitals_allowed_metrics) || IC : QZ
          }
          get flushToCaptureTimeoutMs() {
            return (bQ(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ZZ = bQ(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return EQ(ZZ) ? ZZ ? IC : [] : JQ(ZZ) ? ZZ : CC
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ZZ = bQ(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ZZ && ZZ
          }
          get _maxAllowedValue() {
            const ZZ = bQ(this._perfConfig) && XQ(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : gC;
            return ZZ > 0 && 6e4 >= ZZ ? gC : ZZ
          }
          get isEnabled() {
            const ZZ = null == QQ ? void 0 : QQ.protocol;
            if ("http:" !== ZZ && "https:" !== ZZ) return NC.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const fZ = bQ(this._perfConfig) ? this._perfConfig.web_vitals : EQ(this._perfConfig) ? this._perfConfig : void 0;
            return EQ(fZ) ? fZ : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (NC.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ZZ) {
            if (!ZZ.ok) return;
            const fZ = ZZ.config;
            if (!("capturePerformance" in fZ)) return;
            const QZ = bQ(fZ.capturePerformance) && !!fZ.capturePerformance.web_vitals,
              aZ = bQ(fZ.capturePerformance) ? fZ.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [kZ]: QZ
            }), this._instance.persistence.register({
              [OZ]: aZ
            })), this._enabledServerSide = QZ, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ZZ) {
            var fZ;
            const QZ = NQ.__PosthogExtensions__,
              aZ = this._callbackFlavor,
              sZ = null == QZ ? void 0 : QZ.postHogWebVitalsCallbacksByFlavor;
            (null == sZ ? void 0 : sZ[aZ]) || "web-vitals" === aZ && WQ(sZ) && (null == QZ ? void 0 : QZ.postHogWebVitalsCallbacks) ? ZZ() : null == QZ || null === (fZ = QZ.loadExternalDependency) || void 0 === fZ || fZ.call(QZ, this._instance, aZ, (fZ => {
              fZ ? NC.error("failed to load script", fZ) : ZZ()
            }))
          }
          _maskedURL(ZZ) {
            const fZ = ZZ || (null == jf ? void 0 : jf.location.href);
            if (!fZ) return void NC.error("Could not determine current URL");
            const QZ = this._instance.config.disable_capture_url_hashes ? Cs(fZ) : fZ,
              aZ = this._instance.config.custom_personal_data_properties,
              sZ = this._instance.config.mask_personal_data_properties ? [...mr, ...aZ || []] : [];
            return Tr(QZ, sZ, xr)
          }
        }
      },
      HK = {
        exceptionObserver: class {
          constructor(ZZ) {
            var fZ;
            this._startCapturing = () => {
              var ZZ;
              if (!jf || !this.isEnabled || !(null === (ZZ = NQ.__PosthogExtensions__) || void 0 === ZZ ? void 0 : ZZ.errorWrappingFunctions)) return;
              const fZ = NQ.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                QZ = NQ.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                aZ = NQ.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = fZ(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = QZ(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = aZ(this.captureException.bind(this)))
              } catch (ZZ) {
                sC.error("failed to start", ZZ), this._stopCapturing()
              }
            }, this._instance = ZZ, this._remoteEnabled = !!(null === (fZ = this._instance.persistence) || void 0 === fZ ? void 0 : fZ.props[HZ]), this._rateLimiter = new wQ(ns(ns({}, function() {
              let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var fZ, QZ, aZ, sZ;
              return {
                refillRate: null !== (fZ = null !== (QZ = ZZ.exceptionRateLimiterRefillRate) && void 0 !== QZ ? QZ : ZZ.__exceptionRateLimiterRefillRate) && void 0 !== fZ ? fZ : 1,
                bucketSize: null !== (aZ = null !== (sZ = ZZ.exceptionRateLimiterBucketSize) && void 0 !== sZ ? sZ : ZZ.__exceptionRateLimiterBucketSize) && void 0 !== aZ ? aZ : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: sC
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ZZ = this._instance.config.capture_exceptions;
            let fZ = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return bQ(ZZ) ? fZ = ns(ns({}, fZ), ZZ) : (WQ(ZZ) ? this._remoteEnabled : ZZ) && (fZ = ns(ns({}, fZ), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), fZ
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (sC.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ZZ) {
            var fZ, QZ, aZ;
            (null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ ? void 0 : fZ.errorWrappingFunctions) ? ZZ(): null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (aZ = QZ.loadExternalDependency) || void 0 === aZ || aZ.call(QZ, this._instance, "exception-autocapture", (fZ => {
              if (fZ) return sC.error("failed to load script", fZ);
              ZZ()
            }))
          }
          _stopCapturing() {
            var ZZ, fZ, QZ;
            null === (ZZ = this._unwrapOnError) || void 0 === ZZ || ZZ.call(this), this._unwrapOnError = void 0, null === (fZ = this._unwrapUnhandledRejection) || void 0 === fZ || fZ.call(this), this._unwrapUnhandledRejection = void 0, null === (QZ = this._unwrapConsoleError) || void 0 === QZ || QZ.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ZZ) {
            if (!ZZ.ok) return;
            const fZ = ZZ.config;
            "autocaptureExceptions" in fZ && (this._remoteEnabled = !!fZ.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [HZ]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ZZ) {
            try {
              var fZ, QZ, aZ;
              const sZ = null !== (fZ = null == ZZ || null === (QZ = ZZ.$exception_list) || void 0 === QZ || null === (QZ = QZ[0]) || void 0 === QZ ? void 0 : QZ.type) && void 0 !== fZ ? fZ : "Exception";
              if (this._rateLimiter.consumeRateLimit(sZ)) return void sC.info("Skipping exception capture because of client rate limiting.", {
                exception: sZ
              });
              null === (aZ = this._instance.exceptions) || void 0 === aZ || aZ.sendExceptionEvent(ZZ)
            } catch (ZZ) {}
          }
        },
        exceptions: class {
          constructor(ZZ) {
            var fZ, QZ;
            this._suppressionRules = [], this._errorPropertiesBuilder = new es([new Bs, new NG, new fG, new ZG, new yG, new pG, new aG, new rG], function(ZZ) {
              for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
              return function(fZ) {
                let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const sZ = [],
                  GZ = fZ.split("\n"),
                  pZ = Math.min(GZ.length, aZ + 1e3),
                  yZ = [];
                for (let gZ = aZ; pZ > gZ; gZ++) {
                  const fZ = GZ[gZ];
                  if (fZ.length > 1024) continue;
                  const aZ = Os.test(fZ) ? fZ.replace(Os, "$1") : fZ;
                  if (!aZ.match(/\S*Error: /)) {
                    for (const fZ of QZ) {
                      const QZ = fZ(aZ, ZZ);
                      if (QZ) {
                        sZ.push(QZ);
                        const ZZ = Ts(sZ);
                        if (ZZ) {
                          for (let fZ = yZ.length - 1; fZ >= 0; fZ--) {
                            const QZ = yZ[fZ];
                            if (ZZ.start >= QZ.start + QZ.length) break;
                            yZ.pop()
                          }
                          yZ.push(ZZ)
                        }
                        break
                      }
                    }
                    if (xs(sZ, yZ) >= 50) break
                  }
                }
                const rZ = [...yZ].sort(((ZZ, fZ) => fZ.start - ZZ.start)),
                  NZ = rZ[rZ.length - 1];
                if (NZ) {
                  const ZZ = ms(sZ, NZ);
                  sZ.splice(NZ.start - ZZ, ZZ);
                  for (const fZ of rZ) fZ.start -= ZZ
                }
                for (const ZZ of rZ) Rs(sZ, ZZ);
                return yZ.some((ZZ => 0 === ZZ.start && sZ.length === ZZ.length)) && function(ZZ) {
                    const fZ = ZZ.map((ZZ => `${ZZ.function}|${ZZ.filename}|${ZZ.lineno}|${ZZ.colno}|${ZZ.module}`));
                    let QZ = 0;
                    for (let aZ = 1; fZ.length > aZ; aZ++) ws(fZ, aZ, QZ) && (QZ = aZ);
                    ZZ.push(...ZZ.splice(0, QZ))
                  }(sZ),
                  function(ZZ) {
                    if (!ZZ.length) return [];
                    const fZ = Array.from(ZZ);
                    return fZ.reverse(), fZ.slice(0, 50).map((ZZ => {
                      return ns(ns({}, ZZ), {}, {
                        filename: ZZ.filename || (QZ = fZ, QZ[QZ.length - 1] || {}).filename,
                        function: ZZ.function || "?"
                      });
                      var QZ
                    }))
                  }(sZ)
              }
            }("web:javascript", ks, Ys)), this._instance = ZZ, this._suppressionRules = null !== (fZ = null === (QZ = this._instance.persistence) || void 0 === QZ ? void 0 : QZ.get_property("$error_tracking_suppression_rules")) && void 0 !== fZ ? fZ : [], this._exceptionStepsConfig = vG(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new uG(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = vG(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ZZ) {
            var fZ, QZ, aZ;
            if (!ZZ.ok) return;
            const sZ = ZZ.config;
            if (!("errorTracking" in sZ)) return;
            const GZ = null !== (fZ = null === (QZ = sZ.errorTracking) || void 0 === QZ ? void 0 : QZ.suppressionRules) && void 0 !== fZ ? fZ : [],
              pZ = null === (aZ = sZ.errorTracking) || void 0 === aZ ? void 0 : aZ.captureExtensionExceptions;
            this._suppressionRules = GZ, this._instance.persistence && this._instance.persistence.register({
              [PZ]: this._suppressionRules,
              [UZ]: pZ
            })
          }
          get _captureExtensionExceptions() {
            var ZZ;
            const fZ = !!this._instance.get_property(UZ),
              QZ = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ZZ = null != QZ ? QZ : fZ) && void 0 !== ZZ && ZZ
          }
          buildProperties(ZZ, fZ) {
            return this._errorPropertiesBuilder.buildFromUnknown(ZZ, {
              syntheticException: null == fZ ? void 0 : fZ.syntheticException,
              mechanism: {
                handled: null == fZ ? void 0 : fZ.handled
              }
            })
          }
          addExceptionStep(ZZ, fZ) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!SQ(ZZ) || 0 === ZZ.trim().length) return void jC.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: QZ,
                droppedKeys: aZ
              } = function(ZZ) {
                if (!ZZ) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const fZ = [];
                return {
                  sanitizedProperties: Object.keys(ZZ).reduce(((QZ, aZ) => CG.has(aZ) ? (fZ.push(aZ), QZ) : (QZ[aZ] = ZZ[aZ], QZ)), {}),
                  droppedKeys: fZ
                }
              }(this._coerceExceptionStepProperties(fZ));
              aZ.length > 0 && jC.warn("Ignoring reserved exception step fields", {
                droppedKeys: aZ
              }), this._exceptionStepsBuffer.add(ns({
                [gG]: ZZ,
                [IG]: (new Date).toISOString()
              }, QZ))
            } catch (ZZ) {
              jC.error("Failed to add exception step. Ignoring breadcrumb.", ZZ)
            }
          }
          sendExceptionEvent(ZZ) {
            try {
              const fZ = ZZ.$exception_list;
              if (this._isExceptionList(fZ)) {
                if (this._matchesSuppressionRule(fZ)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void jC.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(fZ)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void jC.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(fZ)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void jC.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(fZ)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void jC.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const QZ = this._exceptionStepsConfig.enabled && MQ(ZZ.$exception_steps) ? this._addBufferedExceptionSteps(ZZ) : ZZ,
                aZ = function() {
                  if ("u" > typeof process) {
                    var ZZ;
                    const fZ = null === (ZZ = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ZZ ? void 0 : ZZ.trim();
                    if (fZ) return fZ
                  }
                  const fZ = globalThis._posthogReleaseId;
                  return "string" == typeof fZ && fZ.length > 0 ? fZ : void 0
                }();
              aZ && (QZ.$release_id = aZ);
              try {
                const ZZ = this._instance.capture("$exception", QZ, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ZZ && this._exceptionStepsBuffer.clear(), ZZ
              } catch (ZZ) {
                return wC(ZZ) || jC.error("Failed to capture exception event. Dropping this exception.", ZZ), void this._exceptionStepsBuffer.clear()
              }
            } catch (ZZ) {
              return void(wC(ZZ) || jC.error("Failed to process exception event. Ignoring this exception.", ZZ))
            }
          }
          _addBufferedExceptionSteps(ZZ) {
            try {
              const fZ = this._exceptionStepsBuffer.getAttachable();
              return 0 === fZ.length ? ZZ : ns(ns({}, ZZ), {}, {
                $exception_steps: fZ
              })
            } catch (sZ) {
              return jC.error("Failed to read buffered exception steps. Capturing exception without steps.", sZ), ZZ
            }
          }
          _addDroppedExceptionStep(ZZ) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [gG]: ZZ,
              [IG]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ZZ) {
            return bQ(ZZ) ? ns({}, ZZ) : {}
          }
          _getExceptionStepsConfig() {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = this._instance.config.error_tracking) || void 0 === fZ ? void 0 : fZ.exception_steps) && void 0 !== ZZ ? ZZ : {}
          }
          _matchesSuppressionRule(ZZ) {
            if (0 === ZZ.length) return !1;
            try {
              const fZ = ZZ.reduce(((ZZ, fZ) => {
                let {
                  type: QZ,
                  value: aZ
                } = fZ;
                return SQ(QZ) && QZ.length > 0 && ZZ.$exception_types.push(QZ), SQ(aZ) && aZ.length > 0 && ZZ.$exception_values.push(aZ), ZZ
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ZZ => {
                const QZ = ZZ.values.map((ZZ => {
                  const QZ = yI[ZZ.operator],
                    aZ = fZ[ZZ.key];
                  if (!QZ || !aZ) return !1;
                  const sZ = JQ(ZZ.value) ? ZZ.value : [ZZ.value];
                  return sZ.length > 0 && QZ(sZ, aZ)
                }));
                return "OR" === ZZ.type ? QZ.some(Boolean) : QZ.every(Boolean)
              }))
            } catch (ZZ) {
              return jC.warn("Failed to evaluate suppression rules. Capturing the exception.", ZZ), !1
            }
          }
          _isExtensionException(ZZ) {
            const fZ = ZZ.flatMap((ZZ => {
                var fZ, QZ;
                return null !== (fZ = null === (QZ = ZZ.stacktrace) || void 0 === QZ ? void 0 : QZ.frames) && void 0 !== fZ ? fZ : []
              })),
              QZ = fZ.filter((ZZ => {
                let {
                  filename: fZ
                } = ZZ;
                return !!fZ && fK.some((ZZ => fZ.startsWith(ZZ)))
              }));
            return 0 !== QZ.length && (!QZ.every((ZZ => {
              let {
                filename: fZ
              } = ZZ;
              return !!fZ && fZ.startsWith(BC)
            })) || ZZ.some((ZZ => {
              let {
                type: fZ,
                value: QZ
              } = ZZ;
              return "NoResponse" === fZ || SQ(QZ) && ZK.some((ZZ => {
                let {
                  value: fZ,
                  exact: aZ
                } = ZZ;
                return aZ ? QZ === fZ : QZ.includes(fZ)
              }))
            })) && !fZ.some((ZZ => {
              let {
                in_app: fZ,
                filename: QZ
              } = ZZ;
              return fZ && !(null == QZ ? void 0 : QZ.startsWith(BC))
            })))
          }
          _isInjectedBrowserScriptException(ZZ) {
            return ZZ.some((ZZ => {
              let {
                value: fZ
              } = ZZ;
              return SQ(fZ) && QK.some((ZZ => fZ.includes(ZZ)))
            }))
          }
          _isPostHogException(ZZ) {
            if (ZZ.length > 0) {
              var fZ, QZ, aZ, sZ;
              const GZ = null !== (fZ = null === (QZ = ZZ[0].stacktrace) || void 0 === QZ ? void 0 : QZ.frames) && void 0 !== fZ ? fZ : [],
                pZ = GZ[GZ.length - 1];
              return null !== (aZ = null == pZ || null === (sZ = pZ.filename) || void 0 === sZ ? void 0 : sZ.includes("posthog.com/static")) && void 0 !== aZ && aZ
            }
            return !1
          }
          _isExceptionList(ZZ) {
            return !MQ(ZZ) && JQ(ZZ)
          }
        }
      },
      PK = ns({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(ZZ) {
            this._productTourManager = null, this._cachedTours = null, this._instance = ZZ
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ZZ) {
            if (!ZZ.ok) return;
            const fZ = ZZ.config;
            if ("productTours" in fZ) {
              var QZ, aZ;
              if (this._persistence && this._persistence.register({
                  [DZ]: !!fZ.productTours
                }), !JC(this._instance)) return !this._productTourManager && MQ(null === (QZ = this._persistence) || void 0 === QZ ? void 0 : QZ.props.ph_product_tours) || nC.info("product tours disabled; stopping and clearing cached tours"), null === (aZ = this._productTourManager) || void 0 === aZ || aZ.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && JC(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ZZ) {
            var fZ, QZ, aZ;
            (null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ ? void 0 : fZ.generateProductTours) ? ZZ(): null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (aZ = QZ.loadExternalDependency) || void 0 === aZ || aZ.call(QZ, this._instance, "product-tours", (fZ => {
              fZ ? nC.error("Could not load product tours script", fZ) : ZZ()
            }))
          }
          _startProductTours() {
            var ZZ;
            !this._productTourManager && (null === (ZZ = NQ.__PosthogExtensions__) || void 0 === ZZ ? void 0 : ZZ.generateProductTours) && (this._productTourManager = NQ.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (JQ(this._cachedTours) && !fZ) return void ZZ(this._cachedTours, {
              isLoaded: !0
            });
            const QZ = this._persistence;
            if (QZ) {
              const aZ = QZ.props[If];
              if (JQ(aZ) && !fZ) return this._cachedTours = aZ, void ZZ(aZ, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: fZ => {
                if (!JC(this._instance)) return void ZZ([], {
                  isLoaded: !0
                });
                const aZ = fZ.statusCode;
                if (200 !== aZ || !fZ.json) {
                  const QZ = `Product Tours API could not be loaded, status: ${aZ}`;
                  return 0 === aZ ? fZ.error || nC.warn(QZ) : nC.error(QZ), void ZZ([], {
                    isLoaded: !1,
                    error: QZ
                  })
                }
                const sZ = JQ(fZ.json.product_tours) ? fZ.json.product_tours : [];
                this._cachedTours = sZ, QZ && QZ.register({
                  [If]: sZ
                }), ZZ(sZ, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ZZ) {
            MQ(this._productTourManager) ? ZZ([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ZZ)
          }
          showProductTour(ZZ) {
            var fZ;
            null === (fZ = this._productTourManager) || void 0 === fZ || fZ.showTourById(ZZ)
          }
          previewTour(ZZ) {
            this._productTourManager ? this._productTourManager.previewTour(ZZ) : this._loadScript((() => {
              var fZ;
              this._startProductTours(), null === (fZ = this._productTourManager) || void 0 === fZ || fZ.previewTour(ZZ)
            }))
          }
          dismissProductTour() {
            var ZZ;
            null === (ZZ = this._productTourManager) || void 0 === ZZ || ZZ.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var ZZ;
            null === (ZZ = this._productTourManager) || void 0 === ZZ || ZZ.nextStep()
          }
          previousStep() {
            var ZZ;
            null === (ZZ = this._productTourManager) || void 0 === ZZ || ZZ.previousStep()
          }
          clearCache() {
            var ZZ;
            this._cachedTours = null, null === (ZZ = this._persistence) || void 0 === ZZ || ZZ.unregister("ph_product_tours")
          }
          resetTour(ZZ) {
            var fZ;
            null === (fZ = this._productTourManager) || void 0 === fZ || fZ.resetTour(ZZ)
          }
          resetAllTours() {
            var ZZ;
            null === (ZZ = this._productTourManager) || void 0 === ZZ || ZZ.resetAllTours()
          }
          cancelPendingTour(ZZ) {
            var fZ;
            null === (fZ = this._productTourManager) || void 0 === fZ || fZ.cancelPendingTour(ZZ)
          }
        }
      }, EK),
      UK = {
        siteApps: class {
          constructor(ZZ) {
            this._instance = ZZ, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ZZ, fZ) {
            if (!fZ) return;
            const QZ = this.globalsForEvent(fZ);
            this._bufferedInvocations.push(QZ), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ZZ;
            return null === (ZZ = NQ._POSTHOG_REMOTE_CONFIG) || void 0 === ZZ || null === (ZZ = ZZ[this._instance.config.token]) || void 0 === ZZ ? void 0 : ZZ.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const ZZ = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                ZZ(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(ZZ) {
            var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
            if (!ZZ) throw new Error("Event payload is required");
            const rZ = {},
              NZ = this._instance.get_property("$groups") || [],
              gZ = this._instance.get_property("$stored_group_properties") || {};
            for (const [KZ, vZ] of Object.entries(gZ)) rZ[KZ] = {
              id: NZ[KZ],
              type: KZ,
              properties: vZ
            };
            const {
              $set_once: IZ,
              $set: CZ
            } = ZZ;
            return {
              event: ns(ns({}, XG(ZZ, cC)), {}, {
                properties: ns(ns(ns({}, ZZ.properties), CZ ? {
                  $set: ns(ns({}, null !== (fZ = null === (QZ = ZZ.properties) || void 0 === QZ ? void 0 : QZ.$set) && void 0 !== fZ ? fZ : {}), CZ)
                } : {}), IZ ? {
                  $set_once: ns(ns({}, null !== (aZ = null === (sZ = ZZ.properties) || void 0 === sZ ? void 0 : sZ.$set_once) && void 0 !== aZ ? aZ : {}), IZ)
                } : {}),
                elements_chain: null !== (GZ = null === (pZ = ZZ.properties) || void 0 === pZ ? void 0 : pZ.$elements_chain) && void 0 !== GZ ? GZ : "",
                distinct_id: null === (yZ = ZZ.properties) || void 0 === yZ ? void 0 : yZ.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: rZ
            }
          }
          _prepareElementForSiteApp(ZZ) {
            var fZ;
            const QZ = null === (fZ = ZZ.tagName) || void 0 === fZ ? void 0 : fZ.toLowerCase();
            return "style" === QZ && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ZZ) || (bC.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === QZ && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ZZ) || (bC.error("prepare_external_dependency_script returned null"), null) : ZZ
          }
          _patchSiteAppElementInsertionMethods() {
            var ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const rZ = null == fQ ? void 0 : fQ.defaultView,
              NZ = null == rZ || null === (ZZ = rZ.Node) || void 0 === ZZ ? void 0 : ZZ.prototype;
            if (!rZ || !NZ) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const gZ = [],
              IZ = this,
              CZ = new WeakSet,
              KZ = (ZZ, fZ, QZ) => {
                if (!(null == ZZ ? void 0 : ZZ[fZ])) return;
                const aZ = ZZ[fZ];
                ZZ[fZ] = QZ(aZ), gZ.push((() => {
                  ZZ[fZ] = aZ
                }))
              },
              vZ = ZZ => {
                if (CZ.has(ZZ)) return ZZ;
                const fZ = IZ._prepareElementForSiteApp(ZZ);
                return fZ && CZ.add(fZ), fZ
              },
              uZ = ZZ => ZZ.map((ZZ => "string" == typeof ZZ ? ZZ : vZ(ZZ))).filter((ZZ => !eQ(ZZ)));
            return KZ(NZ, "appendChild", (ZZ => function(fZ) {
              const QZ = vZ(fZ);
              return QZ ? ZZ.call(this, QZ) : fZ
            })), KZ(NZ, "insertBefore", (ZZ => function(fZ, QZ) {
              const aZ = vZ(fZ);
              return aZ ? ZZ.call(this, aZ, QZ) : fZ
            })), KZ(NZ, "replaceChild", (ZZ => function(fZ, QZ) {
              const aZ = vZ(fZ);
              return aZ ? ZZ.call(this, aZ, QZ) : QZ
            })), [null === (fZ = rZ.Element) || void 0 === fZ ? void 0 : fZ.prototype, null === (QZ = rZ.Document) || void 0 === QZ ? void 0 : QZ.prototype, null === (aZ = rZ.DocumentFragment) || void 0 === aZ ? void 0 : aZ.prototype].forEach((ZZ => {
              KZ(ZZ, "append", (ZZ => function() {
                for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
                return ZZ.apply(this, uZ(QZ))
              })), KZ(ZZ, "prepend", (ZZ => function() {
                for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
                return ZZ.apply(this, uZ(QZ))
              }))
            })), [null === (sZ = rZ.Element) || void 0 === sZ ? void 0 : sZ.prototype, null === (GZ = rZ.CharacterData) || void 0 === GZ ? void 0 : GZ.prototype, null === (pZ = rZ.DocumentType) || void 0 === pZ ? void 0 : pZ.prototype].forEach((ZZ => {
              KZ(ZZ, "before", (ZZ => function() {
                for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
                return ZZ.apply(this, uZ(QZ))
              })), KZ(ZZ, "after", (ZZ => function() {
                for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
                return ZZ.apply(this, uZ(QZ))
              })), KZ(ZZ, "replaceWith", (ZZ => function() {
                for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
                const sZ = uZ(QZ);
                return QZ.length && !sZ.length ? void 0 : ZZ.apply(this, sZ)
              }))
            })), KZ(null === (yZ = rZ.Element) || void 0 === yZ ? void 0 : yZ.prototype, "insertAdjacentElement", (ZZ => function(fZ, QZ) {
              const aZ = vZ(QZ);
              return aZ ? ZZ.call(this, fZ, aZ) : null
            })), this._restoreSiteAppElementPatches = () => {
              gZ.forEach((ZZ => ZZ())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ZZ = !1;
            return () => {
              var fZ;
              ZZ || (ZZ = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (fZ = this._restoreSiteAppElementPatches) || void 0 === fZ || fZ.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ZZ) {
            let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const QZ = this._patchSiteAppElementInsertionMethods();
            try {
              const aZ = ZZ(QZ);
              return fZ && QZ(), aZ
            } catch (ZZ) {
              throw QZ(), ZZ
            }
          }
          setupSiteApp(ZZ) {
            const fZ = this.apps[ZZ.id],
              QZ = () => {
                var QZ;
                !fZ.errored && this._bufferedInvocations.length && (bC.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ZZ.id}`), this._bufferedInvocations.forEach((ZZ => this._runWithPreparedSiteAppElements((() => {
                  var QZ;
                  return null === (QZ = fZ.processEvent) || void 0 === QZ ? void 0 : QZ.call(fZ, ZZ)
                })))), fZ.processedBuffer = !0), Object.values(this.apps).every((ZZ => ZZ.processedBuffer || ZZ.errored)) && (null === (QZ = this._stopBuffering) || void 0 === QZ || QZ.call(this))
              };
            let aZ = !1;
            const sZ = sZ => {
              fZ.errored = !sZ, fZ.loaded = !0, bC.info(`Site app with id ${ZZ.id} ${sZ?"loaded":"errored"}`), aZ && QZ()
            };
            try {
              const {
                processEvent: QZ
              } = this._runWithPreparedSiteAppElements((fZ => ZZ.init({
                posthog: this._instance,
                callback(ZZ) {
                  fZ(), sZ(ZZ)
                }
              })), !1);
              QZ && (fZ.processEvent = QZ), aZ = !0
            } catch (fZ) {
              bC.error(AC + ZZ.id, fZ), sZ(!1)
            }
            if (aZ && fZ.loaded) try {
              QZ()
            } catch (QZ) {
              bC.error(`Error while processing buffered events PostHog app with config id ${ZZ.id}`, QZ), fZ.errored = !0
            }
          }
          _setupSiteApps() {
            const ZZ = this.siteAppLoaders || [];
            for (const fZ of ZZ) this.apps[fZ.id] = {
              id: fZ.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const fZ of ZZ) this.setupSiteApp(fZ)
          }
          _onCapturedEvent(ZZ) {
            if (0 === Object.keys(this.apps).length) return;
            const fZ = this.globalsForEvent(ZZ);
            for (const QZ of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ZZ;
                return null === (ZZ = QZ.processEvent) || void 0 === ZZ ? void 0 : ZZ.call(QZ, fZ)
              }))
            } catch (fZ) {
              bC.error(`Error while processing event ${ZZ.event} for site app ${QZ.id}`, fZ)
            }
          }
          onRemoteConfig(ZZ) {
            var fZ, QZ, aZ;
            if (null === (fZ = this.siteAppLoaders) || void 0 === fZ ? void 0 : fZ.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ZZ => this._onCapturedEvent(ZZ)))) : void bC.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (QZ = this._stopBuffering) || void 0 === QZ || QZ.call(this), !ZZ.ok) return;
            const sZ = ZZ.config;
            if (null === (aZ = sZ.siteApps) || void 0 === aZ ? void 0 : aZ.length)
              if (this.isEnabled)
                for (const {
                    id: yZ,
                    url: rZ
                  }
                  of sZ.siteApps) {
                  var GZ, pZ;
                  NQ[`__$$ph_site_app_${yZ}`] = this._instance, null === (GZ = NQ.__PosthogExtensions__) || void 0 === GZ || null === (pZ = GZ.loadSiteApp) || void 0 === pZ || pZ.call(GZ, this._instance, rZ, (ZZ => {
                    if (ZZ) return bC.error(AC + yZ, ZZ)
                  }))
                } else bC.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      kK = {
        tracingHeaders: class {
          constructor(ZZ) {
            this._instance = ZZ, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ZZ = this._syncHostnamesForPatch();
              var fZ, QZ;
              ZZ ? (WQ(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ || null === (fZ = fZ.tracingHeadersPatchFns) || void 0 === fZ ? void 0 : fZ._patchXHR(ZZ, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), WQ(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (QZ = QZ.tracingHeadersPatchFns) || void 0 === QZ ? void 0 : QZ._patchFetch(ZZ, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ZZ) {
            var fZ, QZ, aZ;
            (null === (fZ = NQ.__PosthogExtensions__) || void 0 === fZ ? void 0 : fZ.tracingHeadersPatchFns) ? ZZ(): null === (QZ = NQ.__PosthogExtensions__) || void 0 === QZ || null === (aZ = QZ.loadExternalDependency) || void 0 === aZ || aZ.call(QZ, this._instance, "tracing-headers", (fZ => {
              if (fZ) return rC.error("failed to load script", fZ);
              ZZ()
            }))
          }
          _getConfiguredHostnames() {
            var ZZ, fZ;
            return null !== (ZZ = null !== (fZ = this._instance.config.tracing_headers) && void 0 !== fZ ? fZ : this._instance.config.addTracingHeaders) && void 0 !== ZZ ? ZZ : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ZZ = this._getConfiguredHostnames();
            return JQ(ZZ) ? (JQ(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ZZ) : this._hostnamesForPatch = [...ZZ], ZZ.length > 0 ? this._hostnamesForPatch : void 0) : (JQ(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ZZ || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ZZ, fZ;
            null === (ZZ = this._restoreXHRPatch) || void 0 === ZZ || ZZ.call(this), null === (fZ = this._restoreFetchPatch) || void 0 === fZ || fZ.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      VK = ns({
        surveys: class extends eC {
          constructor(ZZ) {
            var fZ;
            super(new iC(ZZ), (fZ = ZZ, {
              get projectToken() {
                return fZ.config.token
              },
              kv: new tC(fZ)
            })), this._instance = ZZ
          }
          _sendSurveysRequest(ZZ, fZ) {
            const QZ = fZ.query ? eg(ZZ, fZ.query) : ZZ;
            return new Promise((ZZ => {
              var aZ;
              this._instance._send_request({
                method: fZ.method,
                url: this._instance.requestRouter.endpointFor(null !== (aZ = fZ.target) && void 0 !== aZ ? aZ : "api", QZ),
                data: fZ.body,
                headers: fZ.headers,
                timeout: fZ.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: fZ.transport,
                compression: fZ.compression,
                timestampMode: fZ.sentAt,
                callback: ZZ
              })
            }))
          }
        }
      }, EK),
      DK = {
        toolbar: class {
          constructor(ZZ) {
            this.instance = ZZ
          }
          _setToolbarState(ZZ) {
            NQ.ph_toolbar_state = ZZ
          }
          _getToolbarState() {
            var ZZ;
            return null !== (ZZ = NQ.ph_toolbar_state) && void 0 !== ZZ ? ZZ : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var aZ, sZ;
            if (fy(this.instance.config)) return !1;
            if (!jf || !fQ) return !1;
            ZZ = null !== (aZ = ZZ) && void 0 !== aZ ? aZ : jf.location, QZ = null !== (sZ = QZ) && void 0 !== sZ ? sZ : jf.history;
            try {
              if (!fZ) {
                try {
                  jf.localStorage.setItem("test", "test"), jf.localStorage.removeItem("test")
                } catch (ZZ) {
                  return !1
                }
                fZ = null == jf ? void 0 : jf.localStorage
              }
              const aZ = HC || Rr(ZZ.hash, "__posthog") || Rr(ZZ.hash, "state");
              let sZ;
              const GZ = aZ ? Ks((() => JSON.parse(atob(decodeURIComponent(aZ))))) || Ks((() => JSON.parse(decodeURIComponent(aZ)))) : null;
              return GZ && "ph_authorize" === GZ.action ? (sZ = GZ, sZ.source = "url", sZ && Object.keys(sZ).length > 0 && (GZ.desiredHash ? ZZ.hash = GZ.desiredHash : QZ ? QZ.replaceState(QZ.state, "", ZZ.pathname + ZZ.search) : ZZ.hash = "")) : (sZ = JSON.parse(fZ.getItem(PC) || "{}"), sZ.source = "localstorage", delete sZ.userIntent), !(!sZ.token || this.instance.config.token !== sZ.token || (this.loadToolbar(sZ), 0))
            } catch (ZZ) {
              return !1
            }
          }
          _callLoadToolbar(ZZ) {
            const fZ = NQ.ph_load_toolbar || NQ.ph_load_editor;
            !MQ(fZ) && cQ(fZ) ? fZ(ZZ, this.instance) : UC.warn("No toolbar load function found")
          }
          loadToolbar(ZZ) {
            const fZ = !!(null == fQ ? void 0 : fQ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!jf || fZ) return !1;
            const QZ = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              aZ = ns(ns({
                token: this.instance.config.token
              }, ZZ), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, QZ ? {
                instrument: !1
              } : {});
            if (jf.localStorage.setItem(PC, JSON.stringify(ns(ns({}, aZ), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(aZ);
            else if (0 === this._getToolbarState()) {
              var sZ, GZ;
              this._setToolbarState(1), null === (sZ = NQ.__PosthogExtensions__) || void 0 === sZ || null === (GZ = sZ.loadExternalDependency) || void 0 === GZ || GZ.call(sZ, this.instance, "toolbar", (ZZ => {
                if (ZZ) return UC.error("[Toolbar] Failed to load", ZZ), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(aZ)
              })), Zy(jf, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(aZ)
              }))
            }
            return !0
          }
          _loadEditor(ZZ) {
            return this.loadToolbar(ZZ)
          }
          maybeLoadEditor() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ZZ, fZ, QZ)
          }
        }
      },
      YK = ns({
        experiments: class ZZ {
          get _config() {
            return this._instance.config
          }
          constructor(fZ) {
            var QZ = this;
            this._instance = fZ, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              QZ.getWebExperiments((fZ => {
                ZZ._logInfo("retrieved web experiments from the server"), QZ._flagToExperiments = new Map, fZ.forEach((fZ => {
                  if (fZ.feature_flag_key) {
                    var aZ;
                    QZ._flagToExperiments && (ZZ._logInfo("setting flag key ", fZ.feature_flag_key, " to web experiment ", fZ), null === (aZ = QZ._flagToExperiments) || void 0 === aZ || aZ.set(fZ.feature_flag_key, fZ));
                    const sZ = QZ._instance.getFeatureFlag(fZ.feature_flag_key);
                    SQ(sZ) && fZ.variants[sZ] && QZ._applyTransforms(fZ.name, sZ, fZ.variants[sZ].transforms)
                  } else if (fZ.variants)
                    for (const sZ in fZ.variants) {
                      const aZ = fZ.variants[sZ];
                      ZZ._matchesTestVariant(aZ, QZ._instance) && QZ._applyTransforms(fZ.name, sZ, aZ.transforms)
                    }
                }))
              }), fZ)
            }, this._instance.onFeatureFlags((ZZ => {
              this.onFeatureFlags(ZZ)
            }))
          }
          initialize() {}
          onFeatureFlags(fZ) {
            if (this._is_bot()) ZZ._logInfo(aK);
            else if (!this._config.disable_web_experiments) {
              if (MQ(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ZZ._logInfo("applying feature flags", fZ), fZ.forEach((ZZ => {
                var fZ;
                if (this._flagToExperiments && (null === (fZ = this._flagToExperiments) || void 0 === fZ ? void 0 : fZ.has(ZZ))) {
                  var QZ;
                  const fZ = this._instance.getFeatureFlag(ZZ),
                    aZ = null === (QZ = this._flagToExperiments) || void 0 === QZ ? void 0 : QZ.get(ZZ);
                  fZ && (null == aZ ? void 0 : aZ.variants[fZ]) && this._applyTransforms(aZ.name, fZ, aZ.variants[fZ].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const fZ = ZZ.getWindowLocation();
            if (null == fZ ? void 0 : fZ.search) {
              const QZ = Fr(null == fZ ? void 0 : fZ.search, "__experiment_id"),
                aZ = Fr(null == fZ ? void 0 : fZ.search, "__experiment_variant");
              QZ && aZ && (ZZ._logInfo(`previewing web experiments ${QZ} && ${aZ}`), this.getWebExperiments((ZZ => {
                this._showPreviewWebExperiment(parseInt(QZ), aZ, ZZ)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ZZ, fZ, QZ) {
            if (this._config.disable_web_experiments && !QZ) return ZZ([]);
            const aZ = this._instance.get_property("$web_experiments");
            if (aZ && !fZ) return ZZ(aZ);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: fZ => ZZ(200 === fZ.statusCode && fZ.json && fZ.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(fZ, QZ, aZ) {
            const sZ = aZ.filter((ZZ => ZZ.id === fZ));
            sZ && sZ.length > 0 && (ZZ._logInfo(`Previewing web experiment [${sZ[0].name}] with variant [${QZ}]`), this._applyTransforms(sZ[0].name, QZ, sZ[0].variants[QZ].transforms))
          }
          static _matchesTestVariant(fZ, QZ) {
            return !MQ(fZ.conditions) && ZZ._matchUrlConditions(fZ, QZ) && ZZ._matchUTMConditions(fZ)
          }
          static _matchUrlConditions(fZ, QZ) {
            var aZ;
            if (MQ(fZ.conditions) || MQ(null === (aZ = fZ.conditions) || void 0 === aZ ? void 0 : aZ.url)) return !0;
            const sZ = ZZ.getWindowLocation();
            if (sZ) {
              var GZ, pZ, yZ;
              const ZZ = dy(QZ, sZ.href);
              return !(null === (GZ = fZ.conditions) || void 0 === GZ ? void 0 : GZ.url) || sK[null !== (pZ = null === (yZ = fZ.conditions) || void 0 === yZ ? void 0 : yZ.urlMatchType) && void 0 !== pZ ? pZ : "icontains"](fZ.conditions.url, ZZ)
            }
            return !1
          }
          static getWindowLocation() {
            return null == jf ? void 0 : jf.location
          }
          static _matchUTMConditions(ZZ) {
            var fZ;
            if (MQ(ZZ.conditions) || MQ(null === (fZ = ZZ.conditions) || void 0 === fZ ? void 0 : fZ.utm)) return !0;
            const QZ = jr();
            if (QZ.utm_source) {
              var aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ;
              const fZ = !(null === (aZ = ZZ.conditions) || void 0 === aZ || null === (aZ = aZ.utm) || void 0 === aZ ? void 0 : aZ.utm_campaign) || (null === (sZ = ZZ.conditions) || void 0 === sZ || null === (sZ = sZ.utm) || void 0 === sZ ? void 0 : sZ.utm_campaign) == QZ.utm_campaign,
                IZ = !(null === (GZ = ZZ.conditions) || void 0 === GZ || null === (GZ = GZ.utm) || void 0 === GZ ? void 0 : GZ.utm_source) || (null === (pZ = ZZ.conditions) || void 0 === pZ || null === (pZ = pZ.utm) || void 0 === pZ ? void 0 : pZ.utm_source) == QZ.utm_source,
                CZ = !(null === (yZ = ZZ.conditions) || void 0 === yZ || null === (yZ = yZ.utm) || void 0 === yZ ? void 0 : yZ.utm_medium) || (null === (rZ = ZZ.conditions) || void 0 === rZ || null === (rZ = rZ.utm) || void 0 === rZ ? void 0 : rZ.utm_medium) == QZ.utm_medium,
                KZ = !(null === (NZ = ZZ.conditions) || void 0 === NZ || null === (NZ = NZ.utm) || void 0 === NZ ? void 0 : NZ.utm_term) || (null === (gZ = ZZ.conditions) || void 0 === gZ || null === (gZ = gZ.utm) || void 0 === gZ ? void 0 : gZ.utm_term) == QZ.utm_term;
              return fZ && CZ && KZ && IZ
            }
            return !1
          }
          static _logInfo(ZZ) {
            for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
            Yp.info(`[WebExperiments] ${ZZ}`, QZ)
          }
          _applyTransforms(fZ, QZ, aZ) {
            this._is_bot() ? ZZ._logInfo(aK) : "control" !== QZ ? aZ.forEach((aZ => {
              if (aZ.selector) {
                var sZ;
                ZZ._logInfo(`applying transform of variant ${QZ} for experiment ${fZ} `, aZ);
                const GZ = null === (sZ = document) || void 0 === sZ ? void 0 : sZ.querySelectorAll(aZ.selector);
                null == GZ || GZ.forEach((ZZ => {
                  const fZ = ZZ;
                  aZ.html && (fZ.innerHTML = aZ.html), aZ.css && fZ.setAttribute("style", aZ.css)
                }))
              }
            })) : ZZ._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return ZQ && this._instance ? fI(ZQ, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, EK),
      OK = {
        conversations: class {
          constructor(ZZ) {
            this._instance = ZZ, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ZZ) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = ZZ.ok, !ZZ.ok) return;
            const fZ = ZZ.config.conversations;
            MQ(fZ) || (EQ(fZ) ? this._isConversationsEnabled = fZ : (this._isConversationsEnabled = fZ.enabled, this._remoteConfig = fZ), this.loadIfEnabled())
          }
          reset() {
            var ZZ;
            null === (ZZ = this._conversationsManager) || void 0 === ZZ || ZZ.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (fy(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ZZ = null == NQ ? void 0 : NQ.__PosthogExtensions__;
            if (ZZ && !WQ(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const fZ = ZZ.initConversations;
                  if (fZ) return this._completeInitialization(fZ), void(this._isInitializing = !1);
                  const QZ = ZZ.loadExternalDependency;
                  if (!QZ) return void this._handleLoadError(Yf);
                  QZ(this._instance, "conversations", (fZ => {
                    fZ || !ZZ.initConversations ? this._handleLoadError("Could not load conversations script", fZ) : this._completeInitialization(ZZ.initConversations), this._isInitializing = !1
                  }))
                } catch (ZZ) {
                  this._handleLoadError("Error initializing conversations", ZZ), this._isInitializing = !1
                }
              } else GK.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ZZ) {
            if (this._remoteConfig) try {
              this._conversationsManager = ZZ(this._remoteConfig, this._instance), this._loadFailed = !1, GK.info("Conversations loaded successfully")
            } catch (ZZ) {
              this._handleLoadError("Error completing conversations initialization", ZZ)
            } else GK.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ZZ, fZ) {
            GK.error(ZZ, fZ), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : GK.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !eQ(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : fy(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : WQ(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? MQ(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == NQ ? void 0 : NQ.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = this._conversationsManager) || void 0 === fZ ? void 0 : fZ.isVisible()) && void 0 !== ZZ && ZZ
          }
          sendMessage(ZZ, fZ, QZ) {
            var aZ = this;
            return TQ((function*() {
              return aZ._conversationsManager ? aZ._conversationsManager.sendMessage(ZZ, fZ, QZ) : (GK.warn(pK), null)
            }))()
          }
          getMessages(ZZ, fZ) {
            var QZ = this;
            return TQ((function*() {
              return QZ._conversationsManager ? QZ._conversationsManager.getMessages(ZZ, fZ) : (GK.warn(pK), null)
            }))()
          }
          markAsRead(ZZ) {
            var fZ = this;
            return TQ((function*() {
              return fZ._conversationsManager ? fZ._conversationsManager.markAsRead(ZZ) : (GK.warn(pK), null)
            }))()
          }
          getTickets(ZZ) {
            var fZ = this;
            return TQ((function*() {
              return fZ._conversationsManager ? fZ._conversationsManager.getTickets(ZZ) : (GK.warn(pK), null)
            }))()
          }
          requestRestoreLink(ZZ) {
            var fZ = this;
            return TQ((function*() {
              return fZ._conversationsManager ? fZ._conversationsManager.requestRestoreLink(ZZ) : (GK.warn(pK), null)
            }))()
          }
          restoreFromToken(ZZ) {
            var fZ = this;
            return TQ((function*() {
              return fZ._conversationsManager ? fZ._conversationsManager.restoreFromToken(ZZ) : (GK.warn(pK), null)
            }))()
          }
          restoreFromUrlToken() {
            var ZZ = this;
            return TQ((function*() {
              return ZZ._conversationsManager ? ZZ._conversationsManager.restoreFromUrlToken() : (GK.warn(pK), null)
            }))()
          }
          getCurrentTicketId() {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = this._conversationsManager) || void 0 === fZ ? void 0 : fZ.getCurrentTicketId()) && void 0 !== ZZ ? ZZ : null
          }
          getWidgetSessionId() {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = this._conversationsManager) || void 0 === fZ ? void 0 : fZ.getWidgetSessionId()) && void 0 !== ZZ ? ZZ : null
          }
          _onIdentityChanged() {
            var ZZ;
            null === (ZZ = this._conversationsManager) || void 0 === ZZ || ZZ.setIdentity()
          }
          _onIdentityCleared() {
            var ZZ;
            null === (ZZ = this._conversationsManager) || void 0 === ZZ || ZZ.clearIdentity()
          }
        }
      },
      FK = {
        logs: class extends vK {
          constructor(ZZ) {
            super({
              get() {
                var fZ;
                return null == ZZ || null === (fZ = ZZ.config) || void 0 === fZ ? void 0 : fZ.logs
              },
              captureHintKey: YZ,
              get remoteConfigWillArrive() {
                var fZ, QZ;
                return !(null === (fZ = ZZ._shouldDisableFlags) || void 0 === fZ ? void 0 : fZ.call(ZZ)) || !!(null === (QZ = NQ._POSTHOG_REMOTE_CONFIG) || void 0 === QZ || null === (QZ = QZ[ZZ.config.token]) || void 0 === QZ ? void 0 : QZ.config)
              }
            }, (() => function(ZZ) {
              var fZ;
              const QZ = {};
              if (QZ.distinctId = ZZ.get_distinct_id(), ZZ.sessionManager) {
                const {
                  sessionId: fZ,
                  windowId: aZ,
                  sessionStartTimestamp: sZ,
                  lastActivityTimestamp: GZ
                } = ZZ.sessionManager.checkAndGetSessionAndWindowId(!0);
                QZ.sessionId = fZ, QZ.windowId = aZ, MQ(sZ) || (QZ.sessionStartTimestamp = sZ), MQ(GZ) || (QZ.lastActivityTimestamp = GZ)
              }
              if ((null == NQ || null === (fZ = NQ.location) || void 0 === fZ ? void 0 : fZ.href) && (QZ.currentUrl = ZZ.config.disable_capture_url_hashes ? Cs(NQ.location.href) : NQ.location.href), ZZ.featureFlags) {
                const fZ = ZZ.featureFlags.getFlags();
                fZ && fZ.length > 0 && (QZ.activeFeatureFlags = fZ)
              }
              return QZ
            }(ZZ))), this._instance = ZZ, this.name = AI, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ZZ = Op("[logs]"),
              fZ = null == NQ ? void 0 : NQ.__PosthogExtensions__;
            if (!fZ) return void ZZ.error("PostHog Extensions not found.");
            const QZ = fZ.loadExternalDependency;
            if (QZ) return ZZ => {
              QZ(this._instance, "logs", (QZ => {
                const aZ = fZ.logs;
                ZZ(QZ, (null == aZ ? void 0 : aZ.initializeLogs) ? {
                  initialize: ZZ => aZ.initializeLogs(ZZ),
                  replay(ZZ, fZ) {
                    var QZ;
                    return null === (QZ = aZ.replayConsoleBuffer) || void 0 === QZ ? void 0 : QZ.call(aZ, ZZ, fZ)
                  }
                } : void 0)
              }))
            };
            ZZ.error(Yf)
          }
        }
      },
      TK = {
        metrics: class {
          constructor(ZZ) {
            this._instance = ZZ, this._logger = Op("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ZZ;
            if (this._disposed) return;
            const fZ = !!(null === (ZZ = this._instance.config.metrics) || void 0 === ZZ ? void 0 : ZZ.network);
            fZ && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ZZ => {
              let fZ = !0;
              const QZ = () => fZ ? (ZZ => {
                  var fZ;
                  const QZ = null === (fZ = ZZ.config.metrics) || void 0 === fZ ? void 0 : fZ.network;
                  return !0 === QZ ? {} : QZ || void 0
                })(ZZ) : void 0,
                aZ = cK(ZZ, QZ),
                sZ = bK(ZZ, QZ);
              return () => {
                fZ = !1, aZ(), sZ()
              }
            })(this._instance) : !fZ && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ZZ;
            const fZ = null === (ZZ = this._instance) || void 0 === ZZ || null === (ZZ = ZZ.config) || void 0 === ZZ ? void 0 : ZZ.metrics;
            var QZ;
            return this._core && this._resolvedFrom === fZ || (null === (QZ = this._core) || void 0 === QZ || QZ.reset(), this._resolvedFrom = fZ, this._core = new Vp(this._createHost(), function(ZZ) {
              var fZ, QZ, aZ, sZ, GZ;
              const pZ = null == ZZ ? void 0 : ZZ.resourceAttributes;
              return {
                serviceName: null !== (fZ = null == pZ ? void 0 : pZ["service.name"]) && void 0 !== fZ ? fZ : null == ZZ ? void 0 : ZZ.serviceName,
                serviceVersion: null !== (QZ = null == pZ ? void 0 : pZ["service.version"]) && void 0 !== QZ ? QZ : null == ZZ ? void 0 : ZZ.serviceVersion,
                environment: null !== (aZ = null == pZ ? void 0 : pZ["deployment.environment"]) && void 0 !== aZ ? aZ : null == ZZ ? void 0 : ZZ.environment,
                resourceAttributes: pZ,
                beforeSend: null == ZZ ? void 0 : ZZ.beforeSend,
                flushIntervalMs: null !== (sZ = null == ZZ ? void 0 : ZZ.flushIntervalMs) && void 0 !== sZ ? sZ : 1e4,
                maxSeriesPerFlush: null !== (GZ = null == ZZ ? void 0 : ZZ.maxSeriesPerFlush) && void 0 !== GZ ? GZ : 1e3
              }
            }(fZ), this._logger)), this._core
          }
          count(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              QZ = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ZZ, fZ, QZ)
          }
          gauge(ZZ, fZ, QZ) {
            this._getCore().gauge(ZZ, fZ, QZ)
          }
          histogram(ZZ, fZ, QZ) {
            this._getCore().histogram(ZZ, fZ, QZ)
          }
          flush(ZZ) {
            if (!this._core) return Promise.resolve();
            if (ZZ) {
              const fZ = this._core.drainWindow();
              return fZ && this._sendMetricsBatch(fZ, ZZ), Promise.resolve()
            }
            return this._core.flush().catch((ZZ => this._logger.error("PostHog metrics flush failed:", ZZ)))
          }
          reset() {
            var ZZ;
            null === (ZZ = this._core) || void 0 === ZZ || ZZ.reset()
          }
          dispose() {
            var ZZ, fZ;
            this._disposed = !0, null === (ZZ = this._stopNetworkMetrics) || void 0 === ZZ || ZZ.call(this), this._stopNetworkMetrics = void 0, null === (fZ = this._core) || void 0 === fZ || fZ.reset()
          }
          _createHost() {
            const ZZ = this._instance,
              fZ = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ZZ.is_capturing()
              },
              _sendMetricsBatch: ZZ => fZ._sendMetricsBatch(ZZ),
              getLibraryId: () => GZ.LIB_NAME,
              getLibraryVersion: () => GZ.LIB_VERSION
            }
          }
          _sendMetricsBatch(ZZ, fZ) {
            return new Promise((QZ => {
              let aZ = !1;
              const sZ = ZZ => {
                  aZ || (aZ = !0, clearTimeout(GZ), QZ(ZZ))
                },
                GZ = setTimeout((() => sZ({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(ns(ns({
                method: "POST",
                url: this._metricsUrl(),
                data: ZZ,
                compression: "best-available",
                batchKey: "metrics"
              }, fZ && {
                transport: fZ
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ZZ) {
                  const fZ = ZZ.statusCode;
                  if (fZ >= 200 && 300 > fZ) sZ({
                    kind: "ok"
                  });
                  else if (413 === fZ) sZ({
                    kind: "too-large"
                  });
                  else if (0 !== fZ && 408 !== fZ && 429 !== fZ && 500 > fZ) sZ({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${fZ}`)
                  });
                  else {
                    var QZ;
                    sZ({
                      kind: "retry-later",
                      error: null !== (QZ = ZZ.error) && void 0 !== QZ ? QZ : new Error(`metrics request failed with status ${fZ}`)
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
      RK = {
        webMCP: class {
          constructor(ZZ) {
            this._instance = ZZ, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ZZ = null == fQ ? void 0 : fQ.modelContext;
            if (!ZZ || !cQ(ZZ.registerTool)) return;
            const fZ = AK.get(ZZ);
            if (fZ) return fZ.instances.add(this._instance), void(this._isPatched = !0);
            const QZ = {
                instances: new Set([this._instance])
              },
              aZ = ZZ.registerTool,
              sZ = this;
            yC(ZZ, "registerTool", (ZZ => {
              const fZ = ZZ;
              return function(ZZ) {
                let aZ = ZZ;
                for (var GZ = arguments.length, pZ = new Array(GZ > 1 ? GZ - 1 : 0), yZ = 1; yZ < GZ; yZ++) pZ[yZ - 1] = arguments[yZ];
                try {
                  aZ = sZ._wrapTool(ZZ, QZ)
                } catch (QZ) {
                  return fZ.call(this, ZZ, ...pZ)
                }
                return fZ.call(this, aZ, ...pZ)
              }
            })), ZZ.registerTool !== aZ && (AK.set(ZZ, QZ), this._isPatched = !0)
          }
          _wrapTool(ZZ, fZ) {
            if (!ZZ || !cQ(ZZ.execute)) return ZZ;
            const QZ = ZZ.execute,
              aZ = this,
              {
                tool: sZ,
                injected: GZ
              } = function(ZZ, fZ) {
                const QZ = {
                    intent: !1,
                    model: !1
                  },
                  aZ = ZZ.inputSchema;
                if (! function(ZZ) {
                    return !!WQ(ZZ) || bQ(ZZ) && Object.keys(ZZ).every((ZZ => WK.has(ZZ) || ZZ.startsWith("x-"))) && !0 !== ZZ.additionalProperties && !bQ(ZZ.additionalProperties) && (!ZZ.type || "object" === ZZ.type) && (!ZZ.properties || bQ(ZZ.properties)) && (!ZZ.required || JQ(ZZ.required))
                  }(aZ)) return {
                  tool: MK(ZZ),
                  injected: QZ
                };
                const sZ = (null == aZ ? void 0 : aZ.properties) || {},
                  GZ = ZZ => eK(sZ, ZZ) || JQ(null == aZ ? void 0 : aZ.required) && aZ.required.includes(ZZ);
                if (QZ.intent = fZ.intent && !GZ("context"), QZ.model = fZ.model && !GZ("llm_model"), !QZ.intent && !QZ.model) return {
                  tool: MK(ZZ),
                  injected: QZ
                };
                const pZ = ns({}, sZ),
                  yZ = JQ(null == aZ ? void 0 : aZ.required) ? [...aZ.required] : [];
                return QZ.intent && (pZ.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, yZ.includes("context") || yZ.push("context")), QZ.model && (pZ.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, yZ.includes("llm_model") || yZ.push("llm_model")), {
                  tool: MK(ZZ, ns(ns({}, aZ), {}, {
                    type: (null == aZ ? void 0 : aZ.type) || "object",
                    properties: pZ,
                    required: yZ
                  })),
                  injected: QZ
                }
              }(ZZ, function(ZZ) {
                const fZ = {
                  intent: !1,
                  model: !1
                };
                for (const QZ of ZZ.instances) {
                  const ZZ = LK(QZ.config.capture_webmcp);
                  fZ.intent || (fZ.intent = !0 === (null == ZZ ? void 0 : ZZ.intent)), fZ.model || (fZ.model = !0 === (null == ZZ ? void 0 : ZZ.model))
                }
                return fZ
              }(fZ));
            return Object.defineProperty(sZ, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var pZ = arguments.length, yZ = new Array(pZ), rZ = 0; rZ < pZ; rZ++) yZ[rZ] = arguments[rZ];
                const NZ = new Date,
                  gZ = function(ZZ, fZ) {
                    if (!bQ(ZZ)) return {};
                    try {
                      const QZ = fZ.intent ? XK(ZZ.context, 2048, !0) : void 0,
                        aZ = fZ.model ? XK(ZZ.llm_model, 256) : void 0;
                      return ns(ns({}, QZ && "{}" !== QZ ? {
                        intent: QZ
                      } : {}), aZ && "unknown" !== aZ.toLowerCase() ? {
                        model: aZ
                      } : {})
                    } catch (ZZ) {
                      return {}
                    }
                  }(yZ[0], GZ),
                  IZ = function(ZZ, fZ) {
                    const QZ = ZZ[0];
                    if (!bQ(QZ)) return ZZ;
                    try {
                      const aZ = fZ.intent && eK(QZ, "context"),
                        sZ = fZ.model && eK(QZ, "llm_model");
                      if (!aZ && !sZ) return ZZ;
                      const GZ = ns({}, QZ);
                      return aZ && delete GZ.context, sZ && delete GZ.llm_model, [GZ, ...ZZ.slice(1)]
                    } catch (fZ) {
                      return ZZ
                    }
                  }(yZ, GZ);
                let CZ;
                try {
                  CZ = QZ.apply(this === sZ ? ZZ : this, IZ)
                } catch (ZZ) {
                  throw aZ._captureToolCall(fZ, sZ, NZ, !0, gZ), ZZ
                }
                return (KZ = CZ) && "function" == typeof KZ.then ? Promise.resolve(CZ).then((ZZ => (aZ._captureToolCall(fZ, sZ, NZ, dK(ZZ), gZ), ZZ)), (ZZ => {
                  throw aZ._captureToolCall(fZ, sZ, NZ, !0, gZ), ZZ
                })) : (aZ._captureToolCall(fZ, sZ, NZ, dK(CZ), gZ), CZ);
                var KZ
              }
            }), sZ
          }
          _captureToolCall(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = Date.now() - QZ.getTime();
            for (const pZ of ZZ.instances) {
              const yZ = LK(pZ.config.capture_webmcp);
              if (yZ) try {
                pZ.capture("$mcp_tool_call", ns(ns({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: fZ.name,
                  $mcp_resource_name: fZ.name,
                  $mcp_tool_description: fZ.description,
                  $mcp_server_name: null == QQ ? void 0 : QQ.hostname,
                  $mcp_duration_ms: GZ,
                  $mcp_is_error: aZ
                }, yZ.intent && sZ.intent ? {
                  $mcp_intent: sZ.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), yZ.model && sZ.model ? {
                  $mcp_llm_model: sZ.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: QZ
                })
              } catch (ZZ) {
                continue
              }
            }
          }
        }
      };
    xI.__defaultExtensionClasses = ns({}, ns(ns(ns(ns(ns(ns(ns(ns(ns(ns(ns(ns(ns(ns({}, EK), tK), iK), HK), PK), UK), VK), kK), DK), YK), OK), FK), TK), RK));
    const mK = function() {
      GZ.SDK_DIST_CHANNEL = "npm";
      const ZZ = eI[OI] = new xI;
      return function() {
        function ZZ() {
          ZZ.done || (ZZ.done = !0, Yg = !1, Tp(eI, (function(ZZ) {
            ZZ._dom_loaded()
          })))
        }(null == fQ ? void 0 : fQ.addEventListener) ? "complete" === fQ.readyState ? ZZ() : Zy(fQ, "DOMContentLoaded", ZZ, {
          capture: !1
        }): jf && Yp.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ZZ
    }()
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);