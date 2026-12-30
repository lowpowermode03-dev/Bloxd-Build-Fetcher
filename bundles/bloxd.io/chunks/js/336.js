export const id = 336;
export const ids = [336];
export const modules = {
  43310: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => uQ,
      i: () => Es
    });
    const pK = "0.9.4",
      aK = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: pK
      };
    var AK = aK;
    const XK = "$early_access_features",
      VK = "$active_feature_flags",
      rK = "$feature_flag_details",
      QK = "$feature_flag_errors",
      WK = "$feature_flag_evaluated_at",
      UK = "$feature_flag_request_id",
      vK = "$minimal_flag_called_events",
      sK = "$enabled_feature_flags",
      jK = "$stored_group_properties",
      tK = "$stored_person_properties",
      RK = "$flag_call_reported",
      cK = "$flag_call_reported_session_id",
      PK = "$feature_flag_payloads",
      uK = "$override_feature_flags",
      YK = "$override_feature_flag_payloads",
      qK = "visibilitychange",
      gK = "$people_distinct_id",
      IK = "distinct_id",
      LK = "$device_id",
      HK = "$device_model",
      hK = "__alias",
      NK = "__cmpns",
      bK = "$fbc",
      CK = "$fbc_persistence",
      DK = "$fbp",
      JK = "$fbp_persistence",
      MK = "__timers",
      OK = "$autocapture_disabled_server_side",
      dK = "$heatmaps_enabled_server_side",
      fK = "$exception_capture_enabled_server_side",
      eK = "$error_tracking_suppression_rules",
      oK = "$error_tracking_capture_extension_exceptions",
      FK = "$web_vitals_enabled_server_side",
      ZK = "$dead_clicks_enabled_server_side",
      xK = "$product_tours_enabled_server_side",
      yK = "$logs_capture_enabled_server_side",
      zK = "$web_vitals_allowed_metrics",
      SK = "$session_recording_remote_config",
      mK = "$session_recording_enabled_server_side",
      TK = "$replay_sample_rate",
      GK = "$replay_override_sampling",
      EK = "$replay_override_linked_flag",
      kK = "$replay_override_url_trigger",
      lK = "$replay_override_event_trigger",
      nK = "$sesid",
      BK = "$session_is_sampled",
      Kw = "$session_past_minimum_duration",
      ww = "$session_recording_url_trigger_activated_session",
      iw = "$session_recording_event_trigger_activated_session",
      pw = "$debug_first_full_snapshot_timestamp",
      aw = "$sess_rec_flush_size",
      Aw = "$groups",
      Xw = "$surveys",
      Vw = "$surveys_loaded_at",
      rw = "$surveys_activated",
      Qw = "$surveys_activated_session",
      Ww = "$surveys_activated_timestamps",
      Uw = "ph_product_tours",
      vw = "$product_tours_activated",
      sw = "$product_tours_activated_session",
      jw = "$conversations_widget_session_id",
      tw = "$conversations_ticket_id",
      Rw = "$conversations_widget_state",
      Pw = "$conversations_user_traits",
      uw = "$user_state",
      Yw = "$client_session_props",
      qw = "$capture_rate_limit",
      gw = "$initial_campaign_params",
      Iw = "$initial_referrer_info",
      Lw = "$initial_person_info",
      Hw = "$epp",
      hw = "$posthog_cookieless",
      Nw = "$cookieless_mode",
      bw = "$sdk_debug_extensions_init_method",
      Cw = "$sdk_debug_extensions_init_time_ms",
      Dw = "$sdk_debug_recording_script_not_loaded",
      Jw = "$sdk_debug_replay_stale_config",
      Mw = "$sdk_debug_replay_event_trigger_status",
      Ow = "$sdk_debug_replay_linked_flag_trigger_status",
      dw = "$sdk_debug_replay_matched_recording_trigger_groups",
      fw = "$sdk_debug_replay_pending_trigger_conditions",
      ew = "$sdk_debug_replay_remote_trigger_matching_config",
      ow = "$sdk_debug_replay_trigger_groups_count",
      Fw = "$sdk_debug_replay_url_trigger_status",
      Zw = "$session_recording_start_reason",
      xw = "PostHog loadExternalDependency extension not found.",
      yw = "anonymous",
      zw = "identified",
      Sw = "identified_only",
      mw = "beforeunload",
      Tw = "$pageview",
      Gw = "$pageleave",
      Ew = "$identify",
      kw = "$groupidentify",
      lw = "u" > typeof window ? window : void 0,
      nw = "u" > typeof globalThis ? globalThis : lw,
      Bw = null == nw ? void 0 : nw.navigator,
      Ki = null == nw ? void 0 : nw.document,
      wi = null == nw ? void 0 : nw.location,
      ii = null == nw ? void 0 : nw.fetch,
      ai = (null == nw ? void 0 : nw.XMLHttpRequest) && "withCredentials" in new nw.XMLHttpRequest ? nw.XMLHttpRequest : void 0,
      Ai = null == nw ? void 0 : nw.AbortController,
      Xi = null == nw ? void 0 : nw.CompressionStream,
      Vi = null == Bw ? void 0 : Bw.userAgent,
      ri = "undefined" != typeof globalThis ? globalThis : lw;
    ri && "undefined" == typeof self && (ri.self = ri), ri && "undefined" == typeof File && (ri.File = function() {});
    const Qi = null != lw ? lw : {};
    var Wi = function(KK) {
        return KK.AnonymousId = "anonymous_id", KK.DistinctId = "distinct_id", KK.Props = "props", KK.EnablePersonProcessing = "enable_person_processing", KK.PersonMode = "person_mode", KK.FeatureFlagDetails = "feature_flag_details", KK.FeatureFlags = "feature_flags", KK.FeatureFlagPayloads = "feature_flag_payloads", KK.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", KK.BootstrapFeatureFlags = "bootstrap_feature_flags", KK.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", KK.OverrideFeatureFlags = "override_feature_flags", KK.Queue = "queue", KK.AiQueue = "ai_queue", KK.AiCaptureQueue = "ai_capture_queue", KK.LogsQueue = "logs_queue", KK.OptedOut = "opted_out", KK.SessionId = "session_id", KK.SessionStartTimestamp = "session_start_timestamp", KK.SessionLastTimestamp = "session_timestamp", KK.PersonProperties = "person_properties", KK.GroupProperties = "group_properties", KK.InstalledAppBuild = "installed_app_build", KK.InstalledAppVersion = "installed_app_version", KK.SessionReplay = "session_replay", KK.PushRegistered = "push_registered", KK.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", KK.SurveyLastSeenDate = "survey_last_seen_date", KK.SurveysInProgress = "surveys_in_progress", KK.SurveysSeen = "surveys_seen", KK.Surveys = "surveys", KK.RemoteConfig = "remote_config", KK.FlagsEndpointWasHit = "flags_endpoint_was_hit", KK.DeviceId = "device_id", KK
      }({}),
      Ui = function(KK) {
        return KK.GZipJS = "gzip-js", KK.Base64 = "base64", KK
      }({});
    const vi = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      si = ["token"];

    function ji(KK, wK) {
      return -1 !== KK.indexOf(wK)
    }
    const ti = function(KK) {
        return KK.trim()
      },
      Ri = function(KK) {
        return KK.replace(/^\$/, "")
      };

    function ci(KK) {
      var wK;
      const iK = [];
      return null !== (wK = JSON.stringify(KK, (function(KK, wK) {
        if ("bigint" == typeof wK) return wK.toString();
        if ("function" != typeof wK && "symbol" != typeof wK) {
          if (wK instanceof Error) return {
            name: wK.name,
            message: wK.message,
            stack: wK.stack
          };
          if (wK && "object" == typeof wK) {
            for (; iK.length > 0 && iK[iK.length - 1] !== this;) iK.pop();
            if (iK.includes(wK)) return "[Circular]";
            iK.push(wK)
          }
          return wK
        }
      }))) && void 0 !== wK ? wK : "null"
    }
    const Pi = Object.prototype,
      ui = Pi.hasOwnProperty,
      Yi = Pi.toString,
      qi = Array.isArray || function(KK) {
        return "[object Array]" === Yi.call(KK)
      },
      gi = KK => "function" == typeof KK,
      Ii = KK => KK === Object(KK) && !qi(KK),
      Li = KK => {
        if (Ii(KK)) {
          for (const wK in KK)
            if (ui.call(KK, wK)) return !1;
          return !0
        }
        return !1
      },
      Hi = KK => void 0 === KK,
      Ni = KK => "[object String]" == Yi.call(KK),
      bi = KK => Ni(KK) && 0 === KK.trim().length,
      Ci = KK => null === KK,
      Di = KK => Hi(KK) || Ci(KK),
      Ji = KK => "[object Number]" == Yi.call(KK) && KK == KK,
      Mi = KK => Ji(KK) && KK > 0,
      Oi = KK => "[object Boolean]" === Yi.call(KK),
      di = KK => ji(vi, KK),
      fi = KK => ji(si, KK);

    function ei(KK) {
      return null === KK || "object" != typeof KK
    }

    function oi(KK, wK) {
      return {}.toString.call(KK) === `[object ${wK}]`
    }

    function Fi(KK) {
      switch ({}.toString.call(KK)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return xi(KK, Error)
      }
    }

    function Zi(KK) {
      return "u" > typeof Event && xi(KK, Event)
    }

    function xi(KK, wK) {
      try {
        return KK instanceof wK
      } catch (KK) {
        return !1
      }
    }
    const yi = [!0, "true", 1, "1", "yes"],
      zi = KK => ji(yi, KK),
      Si = [!1, "false", 0, "0", "no"];

    function mi(KK, wK, iK, pK, aK, AK, XK) {
      try {
        var VK = KK[AK](XK),
          rK = VK.value
      } catch (KK) {
        return void iK(KK)
      }
      VK.done ? wK(rK) : Promise.resolve(rK).then(pK, aK)
    }

    function Ti(KK) {
      return function() {
        var wK = this,
          iK = arguments;
        return new Promise((function(pK, aK) {
          var AK = KK.apply(wK, iK);

          function XK(KK) {
            mi(AK, pK, aK, XK, VK, "next", KK)
          }

          function VK(KK) {
            mi(AK, pK, aK, XK, VK, "throw", KK)
          }
          XK(void 0)
        }))
      }
    }
    const Gi = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Ei = new Map,
      ki = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!KK) return !1;
        const iK = function(KK, wK) {
            let iK = "";
            for (let pK = 0; wK.length > pK; pK++) {
              const KK = wK[pK];
              iK += KK.length + ":" + KK
            }
            return KK.length + ":" + KK + "|" + wK.length + ":" + iK
          }(KK, wK),
          pK = Ei.get(iK);
        if (void 0 !== pK) return pK;
        const aK = KK.toLowerCase(),
          AK = Gi.concat(wK).some((KK => -1 !== aK.indexOf(KK.toLowerCase())));
        return 256 > Ei.size || Ei.clear(), Ei.set(iK, AK), AK
      };

    function li(KK, wK, iK, pK, aK) {
      return wK > iK && (pK.warn("min cannot be greater than max."), wK = iK), Ji(KK) ? KK > iK ? (pK.warn(" cannot be  greater than max: " + iK + ". Using max value instead."), iK) : wK > KK ? (pK.warn(" cannot be less than min: " + wK + ". Using min value instead."), wK) : KK : (pK.warn(" must be a number. using max or fallback. max: " + iK + ", fallback: " + aK), li(null != aK ? aK : iK, wK, iK, pK))
    }
    var ni = class {
      constructor(KK) {
        this._buckets = {}, this._onBucketRateLimited = KK._onBucketRateLimited, this._bucketSize = li(KK.bucketSize, 0, 100, KK._logger), this._refillRate = li(KK.refillRate, 0, this._bucketSize, KK._logger), this._refillInterval = li(KK.refillInterval, 0, 864e5, KK._logger)
      }
      _applyRefill(KK, wK) {
        const iK = Math.floor((wK - KK.lastAccess) / this._refillInterval);
        iK > 0 && (KK.tokens = Math.min(KK.tokens + iK * this._refillRate, this._bucketSize), KK.lastAccess = KK.lastAccess + iK * this._refillInterval)
      }
      consumeRateLimit(KK) {
        var wK;
        const iK = Date.now(),
          pK = String(KK);
        let aK = this._buckets[pK];
        return aK ? this._applyRefill(aK, iK) : (aK = {
          tokens: this._bucketSize,
          lastAccess: iK
        }, this._buckets[pK] = aK), 0 === aK.tokens || (aK.tokens--, 0 === aK.tokens && (null === (wK = this._onBucketRateLimited) || void 0 === wK || wK.call(this, KK)), 0 === aK.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Bi = "Mobile",
      Kp = "Android",
      wp = "Tablet",
      ip = "Android Tablet",
      pp = "iPad",
      ap = "Apple Watch",
      Ap = "Safari",
      Xp = "BlackBerry",
      Vp = "Samsung Internet",
      rp = "Chrome",
      Qp = "Chrome iOS",
      Wp = "Internet Explorer",
      Up = "Internet Explorer Mobile",
      vp = "Opera",
      sp = "Microsoft Edge",
      jp = "Firefox",
      tp = "Firefox iOS",
      Rp = "Nintendo",
      cp = "PlayStation",
      Pp = "Xbox",
      Yp = "Android Mobile",
      qp = "Mobile Safari",
      gp = "Windows",
      Ip = "Windows Phone",
      Lp = "Nokia",
      Hp = "Ouya",
      hp = "Generic " + Bi.toLowerCase(),
      Np = "Generic " + wp.toLowerCase(),
      bp = "Konqueror",
      Cp = "Oculus Browser",
      Dp = "Vivaldi",
      Jp = "Yandex",
      Mp = "Whale",
      Op = "DuckDuckGo",
      dp = "Pale Moon",
      fp = "Waterfox",
      ep = "Brave",
      op = "Claude",
      Fp = "Codex",
      Zp = "ChatGPT",
      xp = "Google Search App",
      yp = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      zp = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Sp = new RegExp(Pp, "i"),
      mp = new RegExp("PlayStation \\w+", "i"),
      Tp = new RegExp("Nintendo \\w+", "i"),
      Gp = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Ep = {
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
      kp = function(KK, wK, iK, pK) {
        wK = wK || "";
        const aK = function(KK) {
          return (null == KK ? void 0 : KK.brave) ? ep : null
        }(iK);
        return aK || ((null == pK ? void 0 : pK.detectGoogleSearchApp) && ji(KK, "GSA/") ? xp : ji(KK, " OPR/") && ji(KK, "Mini") ? "Opera Mini" : ji(KK, " OPR/") ? vp : Gp.test(KK) ? Xp : ji(KK, "IEMobile") || ji(KK, "WPDesktop") ? Up : ji(KK, "OculusBrowser") ? Cp : ji(KK, "SamsungBrowser") ? Vp : ji(KK, "Edge") || ji(KK, "Edg/") ? sp : ji(KK, "Vivaldi/") ? Dp : ji(KK, "YaBrowser/") ? Jp : ji(KK, "Whale/") ? Mp : ji(KK, "DuckDuckGo/") || ji(KK, "Ddg/") ? Op : ji(KK, "Claude/") ? op : ji(KK, "Codex/") ? Fp : ji(KK, "ChatGPT/") ? Zp : ji(KK, "FBIOS") ? "Facebook Mobile" : ji(KK, "UCWEB") || ji(KK, "UCBrowser") ? "UC Browser" : ji(KK, "CriOS") ? Qp : ji(KK, "CrMo") || ji(KK, rp) ? rp : ji(KK, Kp) && ji(KK, Ap) ? Yp : ji(KK, "FxiOS") ? tp : ji(KK.toLowerCase(), bp.toLowerCase()) ? bp : ji(KK, "Brave/") ? ep : ((KK, wK) => wK && ji(wK, "Apple") || function(KK) {
          return ji(KK, Ap) && !ji(KK, rp) && !ji(KK, Kp)
        }(KK))(KK, wK) ? ji(KK, Bi) ? qp : Ap : ji(KK, "PaleMoon/") ? dp : ji(KK, "Waterfox/") ? fp : ji(KK, jp) ? jp : ji(KK, "MSIE") || ji(KK, "Trident/") ? Wp : ji(KK, "Gecko") ? jp : "")
      },
      lp = {
        [Up]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [sp]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [rp]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Qp]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Ap]: [yp],
        [qp]: [yp],
        [vp]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [jp]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [tp]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [bp]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Xp]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), yp],
        [Yp]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Vp]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Cp]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Dp]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Jp]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Mp]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [ep]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [op]: [zp],
        [Fp]: [zp],
        [Zp]: [zp],
        [Op]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [dp]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [fp]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [xp]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Wp]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      np = function(KK, wK, iK, pK) {
        const aK = kp(KK, wK, iK, pK),
          AK = lp[aK];
        if (Hi(AK)) return null;
        for (let XK = 0; AK.length > XK; XK++) {
          const wK = KK.match(AK[XK]);
          if (wK) return parseFloat(wK[wK.length - 2])
        }
        return null
      },
      Bp = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), KK => [Pp, KK && KK[1] || ""]],
        [new RegExp(Rp, "i"), [Rp, ""]],
        [new RegExp(cp, "i"), [cp, ""]],
        [Gp, [Xp, ""]],
        [new RegExp(gp, "i"), (KK, wK) => {
          if (/Phone/.test(wK) || /WPDesktop/.test(wK)) return [Ip, ""];
          if (new RegExp(Bi).test(wK) && !/IEMobile\b/.test(wK)) return ["Windows Mobile", ""];
          const iK = /Windows NT ([0-9.]+)/i.exec(wK);
          if (iK && iK[1]) {
            let KK = Ep[iK[1]] || "";
            return /arm/i.test(wK) && (KK = "RT"), [gp, KK]
          }
          return [gp, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, KK => KK && KK[3] ? ["iOS", [KK[3], KK[4], KK[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, KK => {
          let wK = "";
          return KK && KK.length >= 3 && (wK = Hi(KK[2]) ? KK[3] : KK[2]), ["watchOS", wK]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), KK => KK && KK[2] ? [Kp, [KK[2], KK[3], KK[4] || "0"].join(".")] : [Kp, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, KK => {
          const wK = ["Mac OS X", ""];
          return KK && KK[1] && (wK[1] = [KK[1], KK[2], KK[3] || "0"].join(".")), wK
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Ka = function(KK) {
        for (let wK = 0; Bp.length > wK; wK++) {
          const [iK, pK] = Bp[wK], aK = iK.exec(KK), AK = aK && (gi(pK) ? pK(aK, KK) : pK);
          if (AK) return AK
        }
        return ["", ""]
      },
      wa = function(KK) {
        return Tp.test(KK) ? Rp : mp.test(KK) ? cp : Sp.test(KK) ? Pp : new RegExp(Hp, "i").test(KK) ? Hp : new RegExp("(Windows Phone|WPDesktop)", "i").test(KK) ? Ip : /iPad/.test(KK) ? pp : /iPod/.test(KK) ? "iPod Touch" : /iPhone/.test(KK) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(KK) ? ap : Gp.test(KK) ? Xp : /(kobo)\s(ereader|touch)/i.test(KK) ? "Kobo" : new RegExp(Lp, "i").test(KK) ? Lp : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(KK) || /(kf[a-z]+)( bui|\)).+silk\//i.test(KK) ? "Kindle Fire" : /(Android|ZTE)/i.test(KK) ? new RegExp(Bi).test(KK) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(KK) || /pixel[\daxl ]{1,6}/i.test(KK) && !/pixel c/i.test(KK) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(KK) || /lmy47v/i.test(KK) && !/QTAQZ3/i.test(KK) ? Kp : ip : new RegExp("(pda|Mobile)", "i").test(KK) ? hp : new RegExp(wp, "i").test(KK) && !new RegExp("Tablet pc", "i").test(KK) ? Np : ""
      },
      ia = function(KK, wK) {
        var iK;
        const pK = wa(KK);
        return pK === pp || pK === ip || "Kobo" === pK || "Kindle Fire" === pK || pK === Np ? wp : pK === Rp || pK === Pp || pK === cp || pK === Hp ? "Console" : pK === ap ? "Wearable" : pK ? Bi : "Android" === (null == wK ? void 0 : wK.userAgentDataPlatform) && (null !== (iK = null == wK ? void 0 : wK.maxTouchPoints) && void 0 !== iK ? iK : 0) > 0 ? 600 > Math.min(null !== (aK = null == wK ? void 0 : wK.screenWidth) && void 0 !== aK ? aK : 0, null !== (AK = null == wK ? void 0 : wK.screenHeight) && void 0 !== AK ? AK : 0) / (null !== (XK = null == wK ? void 0 : wK.devicePixelRatio) && void 0 !== XK ? XK : 1) ? Bi : wp : "Desktop";
        var aK, AK, XK
      },
      pa = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      aa = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", pa],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", pa],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", pa],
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
      Aa = "[Truncated]",
      Xa = "[Unserializable]";

    function Va(KK) {
      let wK = "";
      for (let iK = 0; KK.length > iK; iK++) {
        const pK = KK.charCodeAt(iK);
        if (55296 > pK || pK > 56319) wK += 56320 > pK || pK > 57343 ? KK[iK] : "\ufffd";
        else {
          const pK = KK.charCodeAt(iK + 1);
          56320 > pK || pK > 57343 ? wK += "\ufffd" : (wK += KK[iK] + KK[iK + 1], iK++)
        }
      }
      return wK
    }

    function ra(KK, wK) {
      if (!wK) return KK;
      let iK = [];
      try {
        iK = Object.keys(wK)
      } catch (KK) {
        iK = []
      }
      for (const pK of iK) {
        let iK;
        try {
          iK = wK[pK]
        } catch (KK) {
          iK = Xa
        }
        Object.defineProperty(KK, pK, {
          value: iK,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return KK
    }
    Date, Date;
    const Qa = 3e5;
    var Wa = class {
      record(KK) {
        if ("too-large" === KK.kind) return;
        if ("retry-later" !== KK.kind) return void this.reset();
        if (!KK.retryAfterMs) return;
        const wK = this.isOpen(),
          iK = Date.now(),
          pK = Math.min(KK.retryAfterMs, Qa);
        if (!wK) return this._installedAt = iK, void(this._until = iK + pK);
        this._until = Math.max(this._until, Math.min(iK + pK, this._installedAt + Qa))
      }
      remainingMs() {
        const KK = Date.now();
        if (this._installedAt - 5e3 > KK) return this.reset(), 0;
        const wK = Math.min(Qa, Math.max(0, this._until - KK));
        return 0 === wK && this.reset(), wK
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
    const Ua = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function va(KK, wK) {
      return "string" == typeof(iK = KK) && Ua.test(iK) ? KK : wK();
      var iK
    }

    function sa(KK, wK) {
      const iK = new Error(wK);
      try {
        Object.defineProperty(iK, "name", {
          value: KK,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (KK) {}
      return iK
    }

    function ja(KK) {
      return KK ? KK.split("#")[0] : KK
    }

    function ta(KK) {
      try {
        return KK()
      } catch (KK) {
        return
      }
    }

    function Ra(KK, wK) {
      const iK = setTimeout(KK, wK);
      return null != iK && iK.unref && (null == iK || iK.unref()), iK
    }

    function ca(KK, wK, iK) {
      return Pa.apply(this, arguments)
    }

    function Pa() {
      return (Pa = Ti((function*(KK, wK, iK) {
        let pK;
        try {
          return yield Promise.race([KK, new Promise(((KK, aK) => {
            pK = Ra((() => {
              try {
                null == iK || iK(), KK()
              } catch (KK) {
                aK(KK)
              }
            }), wK)
          }))])
        } finally {
          clearTimeout(pK)
        }
      }))).apply(this, arguments)
    }

    function ua(KK) {
      return ua = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
        return typeof KK
      } : function(KK) {
        return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
      }, ua(KK)
    }

    function Ya(KK, wK, iK) {
      return (wK = function(KK) {
        var wK = function(KK) {
          if ("object" != ua(KK) || !KK) return KK;
          var wK = KK[Symbol.toPrimitive];
          if (void 0 !== wK) {
            var iK = wK.call(KK, "string");
            if ("object" != ua(iK)) return iK;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(KK)
        }(KK);
        return "symbol" == ua(wK) ? wK : wK + ""
      }(wK)) in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }

    function qa(KK, wK) {
      var iK = Object.keys(KK);
      if (Object.getOwnPropertySymbols) {
        var pK = Object.getOwnPropertySymbols(KK);
        wK && (pK = pK.filter((function(wK) {
          return Object.getOwnPropertyDescriptor(KK, wK).enumerable
        }))), iK.push.apply(iK, pK)
      }
      return iK
    }

    function ga(KK) {
      for (var wK = 1; arguments.length > wK; wK++) {
        var iK = null != arguments[wK] ? arguments[wK] : {};
        wK % 2 ? qa(Object(iK), !0).forEach((function(wK) {
          Ya(KK, wK, iK[wK])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(iK)) : qa(Object(iK)).forEach((function(wK) {
          Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(iK, wK))
        }))
      }
      return KK
    }
    let Ia, La, Ha, ha;

    function Na(KK) {
      var wK;
      const iK = globalThis._posthogChunkIds,
        pK = globalThis._debugIds;
      if (!iK && !pK) return;
      const aK = iK ? Object.keys(iK) : [],
        AK = pK ? Object.keys(pK) : [];
      if (ha && ba(iK, aK, La) && ba(pK, AK, Ha)) return ha;
      La = iK ? ga({}, iK) : void 0, Ha = pK ? ga({}, pK) : void 0, ha = {}, null !== (wK = Ia) && void 0 !== wK || (Ia = {});
      const XK = (wK, iK) => {
        for (const aK of wK) {
          const wK = iK[aK];
          if (!wK) continue;
          const AK = null == Ia ? void 0 : Ia[aK];
          if (AK) {
            ha[AK] = wK;
            continue
          }
          const XK = KK(aK);
          for (let KK = XK.length - 1; KK >= 0; KK--) {
            var pK;
            const iK = null === (pK = XK[KK]) || void 0 === pK ? void 0 : pK.filename;
            if (iK) {
              ha[iK] = wK, Ia[aK] = iK;
              break
            }
          }
        }
      };
      return pK && XK(AK, pK), iK && XK(aK, iK), ha
    }

    function ba(KK, wK, iK) {
      return KK && iK ? wK.length === Object.keys(iK).length && wK.every((wK => KK[wK] === iK[wK])) : KK === iK
    }
    var Ca = class {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = KK, this.stackParser = wK, this.modifiers = iK
      }
      buildFromUnknown(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = wK && wK.mechanism || {
            handled: !0,
            type: "generic"
          },
          pK = this.buildCoercingContext(iK, wK, 0).apply(KK),
          aK = this.buildParsingContext(wK),
          AK = this.parseStacktrace(pK, aK);
        return {
          $exception_list: this.convertToExceptionList(AK, iK),
          $exception_level: "error"
        }
      }
      modifyFrames(KK) {
        var wK = this;
        return Ti((function*() {
          for (const iK of KK) iK.stacktrace && iK.stacktrace.frames && qi(iK.stacktrace.frames) && (iK.stacktrace.frames = yield wK.applyModifiers(iK.stacktrace.frames));
          return KK
        }))()
      }
      coerceFallback(KK) {
        var wK;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (wK = KK.syntheticException) || void 0 === wK ? void 0 : wK.stack,
          synthetic: !0
        }
      }
      parseStacktrace(KK, wK) {
        var iK;
        let pK, aK;
        if (null != KK.cause && (pK = this.parseStacktrace(KK.cause, wK)), "" != KK.stack && null != KK.stack) try {
          aK = this.applyChunkIds(this.stackParser(KK.stack, KK.synthetic ? wK.skipFirstLines : 0), wK.chunkIdMap)
        } catch (KK) {}
        return ga(ga({}, KK), {}, {
          cause: pK,
          stack: aK,
          errors: null === (iK = KK.errors) || void 0 === iK ? void 0 : iK.map((KK => this.parseStacktrace(KK, wK)))
        })
      }
      applyChunkIds(KK, wK) {
        return KK.map((KK => (KK.filename && wK && (KK.chunk_id = wK[KK.filename]), KK)))
      }
      applyCoercers(KK, wK) {
        for (const iK of this.coercers)
          if (iK.match(KK)) return iK.coerce(KK, wK);
        return this.coerceFallback(wK)
      }
      applyModifiers(KK) {
        var wK = this;
        return Ti((function*() {
          let iK = KK;
          for (const KK of wK.modifiers) iK = yield KK(iK);
          return iK
        }))()
      }
      convertToExceptionList(KK, wK) {
        const iK = [],
          pK = (KK, aK, AK) => {
            var XK;
            const VK = iK.length,
              rK = void 0 === aK ? ga(ga({
                type: "string" == typeof wK.type && wK.type.length > 0 ? wK.type : "generic"
              }, "boolean" == typeof wK.handled ? {
                handled: wK.handled
              } : void 0 === wK.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof wK.synthetic ? wK.synthetic : KK.synthetic,
                exception_id: VK
              }) : {
                type: "chained",
                source: AK,
                synthetic: KK.synthetic,
                exception_id: VK,
                parent_id: aK
              },
              QK = {
                type: KK.type,
                value: KK.value,
                mechanism: rK
              };
            KK.stack && (QK.stacktrace = {
              type: "raw",
              frames: KK.stack
            }), iK.push(QK), KK.cause && pK(KK.cause, VK, "cause");
            for (const wK of null !== (XK = KK.errors) && void 0 !== XK ? XK : []) pK(wK, VK, "member")
          };
        return pK(KK), iK
      }
      buildParsingContext(KK) {
        var wK;
        return {
          chunkIdMap: Na(this.stackParser),
          skipFirstLines: null !== (wK = KK.skipFirstLines) && void 0 !== wK ? wK : 1
        }
      }
      getAggregateErrors(KK) {
        try {
          if (Fi(KK)) {
            let iK = Object.getPrototypeOf(KK);
            for (let pK = 0; iK && 100 > pK; pK++) {
              var wK;
              const pK = null === (wK = Object.getOwnPropertyDescriptor(iK, "constructor")) || void 0 === wK ? void 0 : wK.value;
              if ("function" == typeof pK && "AggregateError" === pK.name) {
                const wK = KK.errors;
                return qi(wK) ? wK : void 0
              }
              iK = Object.getPrototypeOf(iK)
            }
          }
        } catch (KK) {}
      }
      buildCoercingContext(KK, wK) {
        var iK = this;
        let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aK = 0,
          AK = 0,
          XK = !1;
        const VK = new Set,
          rK = [],
          QK = {},
          WK = function(KK, wK) {
            let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const WK = UK(wK, pK),
              vK = WK.apply;
            if (WK.apply = wK => {
                rK.push(KK);
                try {
                  return vK(wK)
                } finally {
                  rK.pop()
                }
              }, pK > 4 || pK > 0 && -1 !== rK.indexOf(KK)) return iK.coerceFallback(WK);
            const sK = "object" == typeof KK && null !== KK || "function" == typeof KK;
            if (0 === pK && aK >= 50 || sK && VK.has(KK)) return;
            sK && VK.add(KK), 0 === pK && aK++;
            const jK = iK.getAggregateErrors(KK);
            let tK, RK;
            XK || (XK = !!jK);
            try {
              if (tK = iK.applyCoercers(KK, WK), !tK) throw QK
            } catch (KK) {
              if (KK === QK) return void(0 === pK && aK--);
              if (!XK) throw KK;
              tK = iK.coerceFallback(WK)
            }
            if (!jK || aK >= 50) return tK;
            try {
              RK = jK.length
            } catch (KK) {
              return tK
            }
            if (!Number.isInteger(RK) || 0 > RK || RK > 4294967295) return tK;
            const cK = [];
            for (let XK = 0; 50 > aK && 1e3 > AK && RK > XK; XK++) {
              let pK;
              AK++;
              try {
                pK = WK.next(jK[XK])
              } catch (KK) {
                aK++, pK = iK.coerceFallback(UK(wK + 1))
              }
              pK && cK.push(pK)
            }
            return ga(ga({}, tK), {}, {
              errors: cK
            })
          },
          UK = function(iK) {
            let pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return ga(ga({}, wK), {}, {
              syntheticException: 0 == iK ? wK.syntheticException : void 0,
              mechanism: 0 == iK ? KK : {},
              apply(KK) {
                const wK = WK(KK, iK, pK + 1);
                if (!wK) throw QK;
                return wK
              },
              next: KK => WK(KK, iK + 1)
            })
          },
          vK = UK(pK);
        return ga(ga({}, vK), {}, {
          apply: KK => {
            var wK;
            return null !== (wK = WK(KK, pK)) && void 0 !== wK ? wK : this.coerceFallback(vK)
          }
        })
      }
    };
    const Da = /^([a-z][a-z0-9.+-]+):/i,
      Ja = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Ma(KK) {
      if (!KK || "<anonymous>" === KK) return !1;
      const wK = Da.exec(KK);
      return !wK || Ja.includes(wK[1].toLowerCase())
    }

    function Oa(KK, wK, iK, pK, aK) {
      const AK = {
        platform: KK,
        filename: wK,
        function: "<anonymous>" === iK ? "?" : iK,
        in_app: Ma(wK)
      };
      return Hi(pK) || (AK.lineno = pK), Hi(aK) || (AK.colno = aK), AK
    }
    const da = (KK, wK) => {
        const iK = -1 !== KK.indexOf("safari-extension"),
          pK = -1 !== KK.indexOf("safari-web-extension");
        return iK || pK ? [-1 !== KK.indexOf("@") ? KK.split("@")[0] : "?", iK ? `safari-extension:${wK}` : `safari-web-extension:${wK}`] : [KK, wK]
      },
      fa = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      ea = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      oa = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Fa = (KK, wK) => {
        const iK = fa.exec(KK);
        if (iK) {
          const [, KK, pK, aK] = iK;
          return Oa(wK, KK, "?", +pK, +aK)
        }
        const pK = ea.exec(KK);
        if (pK) {
          if (pK[2] && 0 === pK[2].indexOf("eval")) {
            const KK = oa.exec(pK[2]);
            KK && (pK[2] = KK[1], pK[3] = KK[2], pK[4] = KK[3])
          }
          const [KK, iK] = da(pK[1] || "?", pK[2]);
          return Oa(wK, iK, KK, pK[3] ? +pK[3] : void 0, pK[4] ? +pK[4] : void 0)
        }
      },
      Za = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      xa = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      ya = (KK, wK) => {
        const iK = Za.exec(KK);
        if (iK) {
          if (iK[3] && iK[3].indexOf(" > eval") > -1) {
            const KK = xa.exec(iK[3]);
            KK && (iK[1] = iK[1] || "eval", iK[3] = KK[1], iK[4] = KK[2], iK[5] = "")
          }
          let KK = iK[3],
            pK = iK[1] || "?";
          return [pK, KK] = da(pK, KK), Oa(wK, KK, pK, iK[4] ? +iK[4] : void 0, iK[5] ? +iK[5] : void 0)
        }
      },
      za = /\(error: (.*)\)/;

    function Sa(KK, wK) {
      return KK.filename === wK.filename && KK.function === wK.function && KK.module === wK.module && KK.lineno === wK.lineno && KK.colno === wK.colno
    }

    function ma(KK) {
      for (let wK = 1; 10 >= wK; wK++) {
        const iK = KK.length - 2 * wK;
        if (0 > iK) break;
        let pK = !0;
        for (let aK = 0; wK > aK; aK++)
          if (!Sa(KK[iK + aK], KK[iK + wK + aK])) {
            pK = !1;
            break
          } if (pK) {
          for (let pK = 0; wK > pK; pK++) KK[iK + pK] = KK[iK + wK + pK];
          return KK.length = iK + wK, {
            start: iK,
            length: wK
          }
        }
      }
    }

    function Ta(KK, wK) {
      const iK = wK.start + wK.length,
        pK = Ea(KK, wK);
      pK && KK.splice(iK + pK === KK.length ? iK : wK.start, pK)
    }

    function Ga(KK, wK) {
      let iK = wK.start;
      for (; iK > 0 && Sa(KK[iK - 1], KK[iK - 1 + wK.length]);) iK--;
      return wK.start - iK
    }

    function Ea(KK, wK) {
      const iK = wK.start + wK.length;
      let pK = iK;
      for (; KK.length > pK && Sa(KK[pK], KK[pK - wK.length]);) pK++;
      return pK - iK
    }

    function ka(KK, wK) {
      const iK = wK[0];
      let pK = KK.length - (iK ? Ga(KK, iK) : 0);
      for (const aK of wK) pK -= Ea(KK, aK);
      return pK
    }

    function la(KK, wK, iK) {
      for (let pK = 0; KK.length > pK; pK++) {
        const aK = KK[(wK + pK) % KK.length],
          AK = KK[(iK + pK) % KK.length];
        if (aK !== AK) return AK > aK
      }
      return !1
    }
    var na = class {
        match(KK) {
          return this.isDOMException(KK) || this.isDOMError(KK)
        }
        coerce(KK, wK) {
          const iK = Ni(KK.stack);
          return {
            type: this.getType(KK),
            value: this.getValue(KK),
            stack: iK ? KK.stack : void 0,
            cause: KK.cause ? wK.next(KK.cause) : void 0,
            synthetic: !1
          }
        }
        getType(KK) {
          return this.isDOMError(KK) ? "DOMError" : "DOMException"
        }
        getValue(KK) {
          const wK = KK.name || (this.isDOMError(KK) ? "DOMError" : "DOMException");
          return KK.message ? `${wK}: ${KK.message}` : wK
        }
        isDOMException(KK) {
          return oi(KK, "DOMException")
        }
        isDOMError(KK) {
          return oi(KK, "DOMError")
        }
      },
      Ba = class {
        match(KK) {
          return Fi(KK)
        }
        coerce(KK, wK) {
          var iK;
          const pK = this.getStack(KK),
            aK = void 0 === pK ? null === (iK = wK.syntheticException) || void 0 === iK ? void 0 : iK.stack : void 0,
            AK = !!aK;
          return {
            type: this.getType(KK),
            value: this.getMessage(KK, wK),
            stack: null != pK ? pK : aK,
            cause: KK.cause ? wK.next(KK.cause) : void 0,
            synthetic: AK
          }
        }
        getType(KK) {
          return KK.name || KK.constructor.name
        }
        getMessage(KK, wK) {
          const iK = KK.message;
          return String(iK.error && "string" == typeof iK.error.message ? iK.error.message : iK)
        }
        getStack(KK) {
          try {
            const wK = KK.stacktrace;
            if ("string" == typeof wK && wK.length > 0) return wK;
            const iK = KK.stack;
            return "string" == typeof iK && iK.length > 0 ? iK : void 0
          } catch (KK) {
            return
          }
        }
      },
      KA = class {
        match(KK) {
          return !!oi(KK, "ErrorEvent") && (null != KK.error || this._hasUsableMessage(KK))
        }
        coerce(KK, wK) {
          var iK;
          if (null != KK.error) return wK.apply(KK.error);
          const pK = wK.apply(KK.message);
          return ga(ga({}, pK), {}, {
            stack: null !== (iK = this._buildLocationStack(KK)) && void 0 !== iK ? iK : pK.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(KK) {
          return Ni(KK.message) && KK.message.length > 0
        }
        _buildLocationStack(KK) {
          var wK, iK;
          const pK = KK,
            aK = null !== (wK = pK.lineno) && void 0 !== wK ? wK : 0,
            AK = null !== (iK = pK.colno) && void 0 !== iK ? iK : 0;
          if (Ni(pK.filename) && 0 !== pK.filename.length && 0 !== aK) return `Error\n    at ${pK.filename}:${aK}:${AK}`
        }
      };
    const wA = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var iA = class {
      match(KK) {
        return "string" == typeof KK
      }
      coerce(KK, wK) {
        var iK;
        const [pK, aK] = this.getInfos(KK);
        return {
          type: null != pK ? pK : "Error",
          value: null != aK ? aK : KK,
          stack: null === (iK = wK.syntheticException) || void 0 === iK ? void 0 : iK.stack,
          synthetic: !0
        }
      }
      getInfos(KK) {
        let wK = "Error",
          iK = KK;
        const pK = KK.match(wA);
        return pK && (wK = pK[1], iK = pK[2]), [wK, iK]
      }
    };
    const pA = ["fatal", "error", "warning", "log", "info", "debug"];

    function aA(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const iK = Object.keys(KK);
      if (iK.sort(), !iK.length) return "[object has no keys]";
      for (let pK = iK.length; pK > 0; pK--) {
        const KK = iK.slice(0, pK).join(", ");
        if (wK >= KK.length) return pK === iK.length ? KK : KK.length > wK ? `${KK.slice(0,wK)}...` : KK
      }
      return ""
    }
    var AA = class {
        match(KK) {
          return "object" == typeof KK && null !== KK
        }
        coerce(KK, wK) {
          var iK, pK;
          const aK = this.getErrorPropertyFromObject(KK);
          return aK ? wK.apply(aK) : {
            type: this.getType(KK),
            value: this.getValue(KK),
            stack: null !== (iK = this.getStack(KK)) && void 0 !== iK ? iK : null === (pK = wK.syntheticException) || void 0 === pK ? void 0 : pK.stack,
            level: this.isSeverityLevel(KK.level) ? KK.level : "error",
            synthetic: !0
          }
        }
        getType(KK) {
          if (Zi(KK)) return KK.constructor.name;
          const wK = "name" in KK ? KK.name : void 0;
          return Ni(wK) && !bi(wK) ? wK : "Error"
        }
        getValue(KK) {
          if ("name" in KK && "string" == typeof KK.name) {
            let wK = `'${KK.name}' captured as exception`;
            return "message" in KK && "string" == typeof KK.message && (wK += ` with message: '${KK.message}'`), wK
          }
          if ("message" in KK && "string" == typeof KK.message) return KK.message;
          const wK = this.getObjectClassName(KK);
          return `${wK&&"Object"!==wK?`'${wK}'`:"Object"} captured as exception with keys: ${aA(KK)}`
        }
        isSeverityLevel(KK) {
          return Ni(KK) && !bi(KK) && pA.indexOf(KK) >= 0
        }
        getStack(KK) {
          try {
            return Ni(KK.stacktrace) && KK.stacktrace.length > 0 ? KK.stacktrace : Ni(KK.stack) && KK.stack.length > 0 ? KK.stack : void 0
          } catch (KK) {
            return
          }
        }
        getErrorPropertyFromObject(KK) {
          for (const wK in KK)
            if ({}.hasOwnProperty.call(KK, wK)) {
              const iK = KK[wK];
              if (Fi(iK)) return iK
            }
        }
        getObjectClassName(KK) {
          try {
            const wK = Object.getPrototypeOf(KK);
            return wK ? wK.constructor.name : void 0
          } catch (KK) {
            return
          }
        }
      },
      XA = class {
        match(KK) {
          return Zi(KK)
        }
        coerce(KK, wK) {
          var iK;
          const pK = KK.constructor.name;
          return {
            type: pK,
            value: `${pK} captured as exception with keys: ${aA(KK)}`,
            stack: null === (iK = wK.syntheticException) || void 0 === iK ? void 0 : iK.stack,
            synthetic: !0
          }
        }
      },
      VA = class {
        match(KK) {
          return ei(KK)
        }
        coerce(KK, wK) {
          var iK;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(KK)}`,
            stack: null === (iK = wK.syntheticException) || void 0 === iK ? void 0 : iK.stack,
            synthetic: !0
          }
        }
      },
      rA = class {
        match(KK) {
          return oi(KK, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(KK)
        }
        isCustomEventWrappingRejection(KK) {
          if (!Zi(KK)) return !1;
          try {
            const wK = KK.detail;
            return null != wK && "object" == typeof wK && "reason" in wK
          } catch (KK) {
            return !1
          }
        }
        coerce(KK, wK) {
          var iK;
          const pK = this.getUnhandledRejectionReason(KK);
          return ei(pK) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(pK)}`,
            stack: null === (iK = wK.syntheticException) || void 0 === iK ? void 0 : iK.stack,
            synthetic: !0
          } : wK.apply(pK)
        }
        getUnhandledRejectionReason(KK) {
          try {
            if ("reason" in KK) return KK.reason;
            if ("detail" in KK && null != KK.detail && "object" == typeof KK.detail && "reason" in KK.detail) return KK.detail.reason
          } catch (KK) {}
          return KK
        }
      };
    const QA = "$message",
      WA = "$timestamp",
      UA = new Set([QA, WA]),
      vA = {
        enabled: !0,
        max_bytes: 32768
      };

    function sA(KK) {
      var wK;
      return KK ? {
        enabled: null !== (wK = KK.enabled) && void 0 !== wK ? wK : vA.enabled,
        max_bytes: tA(KK.max_bytes, vA.max_bytes)
      } : ga({}, vA)
    }
    var jA = class {
      constructor(KK) {
        this._entries = [], this._totalBytes = 0, this._config = sA(KK)
      }
      setConfig(KK) {
        this._config = sA(KK), this._trimToMaxBytes()
      }
      add(KK) {
        const wK = function(KK) {
          let wK;
          try {
            wK = ci(KK)
          } catch (KK) {
            return
          }
          try {
            const KK = JSON.parse(wK);
            if (!Ii(KK)) return;
            const iK = KK,
              pK = iK[QA],
              aK = iK[WA];
            if (!Ni(pK) || 0 === pK.trim().length) return;
            if (!Ni(aK) && !Ji(aK)) return;
            return {
              step: iK,
              json: wK
            }
          } catch (KK) {
            return
          }
        }(KK);
        if (!wK) return;
        const iK = function(KK) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(KK).length;
          const wK = encodeURIComponent(KK);
          let iK = 0;
          for (let pK = 0; wK.length > pK; pK++) "%" === wK[pK] ? (iK += 1, pK += 2) : iK += 1;
          return iK
        }(wK.json);
        iK > this._config.max_bytes || (this._entries.push({
          step: wK.step,
          bytes: iK
        }), this._totalBytes += iK, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((KK => KK.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const KK = this._entries.shift();
          KK && (this._totalBytes -= KK.bytes)
        }
      }
    };

    function tA(KK, wK) {
      if (!Ji(KK) || 1 / 0 === KK || -1 / 0 === KK) return wK;
      const iK = Math.floor(KK);
      return 0 > iK ? wK : iK
    }
    const RA = KK => {
      if ("string" != typeof KK) return KK;
      try {
        return JSON.parse(KK)
      } catch (aK) {
        return KK
      }
    };

    function cA(KK) {
      return "string" == typeof KK || KK
    }

    function PA(KK) {
      return "string" == typeof KK ? KK : void 0
    }
    const uA = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      YA = "NativeGzipValidationError",
      qA = KK => KK.length >= 2 && 31 === KK[0] && 139 === KK[1],
      gA = (KK, wK) => KK === Ui.GZipJS || wK === Ui.GZipJS || "gzip" === wK,
      IA = KK => !(!KK || "object" != typeof KK) && "NotReadableError" === ("name" in KK ? String(KK.name) : "");
    let LA;
    const HA = KK => {
        throw sa(YA, `Native gzip produced invalid output: ${KK}`)
      },
      hA = (NA = Ti((function*(KK, wK) {
        18 > KK.size && HA("too-short");
        const iK = new Uint8Array(yield KK.slice(0, 10).arrayBuffer());
        qA(iK) && 8 === iK[2] || HA("invalid-header");
        const pK = new DataView(yield KK.slice(KK.size - 8).arrayBuffer());
        pK.getUint32(0, !0) !== (KK => {
          const wK = (() => {
            if (LA) return LA;
            LA = [];
            for (let KK = 0; 256 > KK; KK++) {
              let wK = KK;
              for (let KK = 0; 8 > KK; KK++) wK = 1 & wK ? 3988292384 ^ wK >>> 1 : wK >>> 1;
              LA[KK] = wK >>> 0
            }
            return LA
          })();
          let iK = 4294967295;
          for (let pK = 0; KK.length > pK; pK++) iK = wK[255 & (iK ^ KK[pK])] ^ iK >>> 8;
          return (4294967295 ^ iK) >>> 0
        })(wK) && HA("invalid-crc");
        const aK = wK.length >>> 0;
        pK.getUint32(4, !0) !== aK && HA("invalid-size")
      })), function(KK, wK) {
        return NA.apply(this, arguments)
      });
    var NA;

    function bA() {
      return bA = Ti((function*(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          iK = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const wK = (new TextEncoder).encode(KK),
            iK = new globalThis.CompressionStream("gzip"),
            aK = iK.writable.getWriter(),
            AK = aK.write(wK).then((() => aK.close())).catch((pK = Ti((function*(KK) {
              try {
                yield aK.abort(KK)
              } catch (KK) {}
              throw KK
            })), function(KK) {
              return pK.apply(this, arguments)
            })),
            XK = new Response(iK.readable).blob(),
            [VK] = yield Promise.all([XK, AK]);
          return yield hA(VK, wK), VK
        } catch (KK) {
          if (null == iK ? void 0 : iK.rethrow) throw KK;
          return wK && console.error("Failed to gzip compress data", KK), null
        }
        var pK
      })), bA.apply(this, arguments)
    }

    function CA(KK, wK) {
      if (null == KK) return {};
      var iK, pK, aK = function(KK, wK) {
        if (null == KK) return {};
        var iK = {};
        for (var pK in KK)
          if ({}.hasOwnProperty.call(KK, pK)) {
            if (wK.includes(pK)) continue;
            iK[pK] = KK[pK]
          } return iK
      }(KK, wK);
      if (Object.getOwnPropertySymbols) {
        var AK = Object.getOwnPropertySymbols(KK);
        for (pK = 0; AK.length > pK; pK++) wK.includes(iK = AK[pK]) || {}.propertyIsEnumerable.call(KK, iK) && (aK[iK] = KK[iK])
      }
      return aK
    }
    const DA = "[redacted]",
      JA = /^[A-Za-z0-9+/\n\r]+=*$/,
      MA = /^[A-Za-z0-9_-]+={0,2}$/,
      OA = /[-_]/,
      dA = /^data:[^,\s]*;base64,/i,
      fA = /^[A-Za-z0-9+/_-]+={0,2}$/,
      eA = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      oA = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      FA = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      ZA = /[\s<>"]/,
      xA = new RegExp(FA.source, "i"),
      yA = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      zA = new RegExp(`^${yA.source}`, "i"),
      SA = new RegExp(yA.source, "gi"),
      mA = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      TA = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      GA = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      EA = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      kA = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      lA = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      nA = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      BA = /\b\d(?:[ ./-]?\d){12,}\b/g,
      KX = /\d+/g,
      wX = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      iX = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function pX(KK) {
      return function(KK) {
        return oA.test(KK)
      }(KK) || mA.test(KK) || TA.test(KK)
    }

    function aX(KK) {
      return KK.split("&", 129).length > 128
    }

    function AX(KK, wK, iK) {
      return pX(KK) || wK.includes(";") && function(KK) {
        return KK.split(";").some((KK => pX(KK.split("=", 1)[0])))
      }(wK) ? DA : xA.test(wK) ? iK ? UX(wK, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : DA : wK
    }

    function XX(KK, wK) {
      const iK = new URLSearchParams;
      let pK = !1,
        aK = !1;
      for (const [AK, XK] of new URLSearchParams(KK)) {
        const KK = vX(AK),
          VK = vX(XK);
        pK || (pK = KK !== AK || VK !== XK);
        const rK = AX(KK, VK, wK);
        pK || (pK = rK !== VK), aK = pX(KK) || rK !== VK, iK.append(KK, rK)
      }
      return {
        changed: pK,
        lastFieldSensitive: aK,
        serialized: iK.toString()
      }
    }

    function VX(KK, wK) {
      if (!KK.includes("=")) return {
        value: rX(KK, wK),
        lastFieldSensitive: !1
      };
      const iK = XX(KK, wK);
      return {
        value: iK.changed ? iK.serialized : KK,
        lastFieldSensitive: iK.lastFieldSensitive
      }
    }

    function rX(KK, wK) {
      return wK ? UX(KK, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : xA.test(KK) ? DA : KK
    }

    function QX(KK, wK, iK) {
      return "#" === KK ? !wK.fragment && (wK.fragment = !0) : "?" === KK && (wK.fragment ? "=" !== iK && !wK.fragmentQuery && (wK.fragmentQuery = !0) : !wK.query && (wK.query = !0))
    }

    function WX(KK, wK) {
      var iK;
      if (KK.length > 8192 && zA.test(KK)) return DA;
      const {
        address: pK,
        suffix: aK
      } = wK.stripPunctuation ? function(KK) {
        let wK = KK.length;
        for (; wK > 0 && ".,;:!?)]}'".includes(KK[wK - 1]);) wK--;
        return {
          address: KK.slice(0, wK),
          suffix: KK.slice(wK)
        }
      }(KK) : {
        address: KK,
        suffix: ""
      };
      let AK;
      try {
        AK = new URL(pK)
      } catch (KK) {
        return DA + aK
      }
      const XK = AK.search.slice(1),
        VK = "" !== AK.hash,
        rK = function(KK) {
          const wK = KK.slice(1),
            iK = wK.indexOf("?");
          return 0 > iK ? {
            head: wK,
            tail: null
          } : {
            head: wK.slice(0, iK),
            tail: wK.slice(iK + 1)
          }
        }(AK.hash);
      if (aX(XK) || aX(rK.head) || aX(null !== (iK = rK.tail) && void 0 !== iK ? iK : "")) return DA + aK;
      let QK = !1;
      (AK.username || AK.password) && (AK.username = DA, AK.password = "", QK = !0);
      const WK = XX(XK, wK.allowNestedUrls);
      WK.changed && (AK.search = WK.serialized, QK = !0);
      const UK = VX(rK.head, wK.allowNestedUrls),
        vK = null === rK.tail ? null : (sK = rK.tail, UK.lastFieldSensitive ? {
          value: "" === sK ? "" : DA,
          lastFieldSensitive: !0
        } : VX(sK, wK.allowNestedUrls));
      var sK;
      const jK = null === vK ? UK.value : `${UK.value}?${vK.value}`;
      jK !== AK.hash.slice(1) && (AK.hash = jK, QK = !0);
      const tK = VK ? null != vK ? vK : UK : WK;
      return (QK ? vX(AK.toString()) : pK) + (tK.lastFieldSensitive ? "" : aK)
    }

    function UX(KK, wK) {
      return KK.replace(FA, (iK => function(KK, wK) {
        const iK = function(KK) {
          if (!KK.includes("://")) return [];
          const wK = [...KK.matchAll(SA)].map((KK => KK.index)),
            iK = [],
            pK = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let aK = 0,
            AK = !1,
            XK = "";
          for (let VK = 0; KK.length > VK && wK.length > aK; VK++) {
            wK[aK] === VK && (VK > 0 && "=" !== XK && iK.push(VK), aK++);
            const rK = KK[VK];
            QX(rK, pK, XK) ? (XK = rK, AK = !0) : AK && "=&".includes(rK) && (XK = rK)
          }
          return iK
        }(KK);
        if (0 === iK.length) return WX(KK, wK);
        let pK = "",
          aK = 0;
        for (const AK of iK) pK += WX(KK.slice(aK, AK), ga(ga({}, wK), {}, {
          stripPunctuation: !1
        })), aK = AK;
        return pK + WX(KK.slice(aK), wK)
      }(iK, ga(ga({}, wK), {}, {
        stripPunctuation: wK.stripPunctuation && iK.length !== KK.length
      }))))
    }

    function vX(KK) {
      return KK.replace(eA, DA)
    }

    function sX(KK) {
      let wK = 0,
        iK = !1;
      for (let pK = KK.length - 1; pK >= 0; pK--) {
        let aK = KK.charCodeAt(pK) - 48;
        if (0 > aK || aK > 9) return !1;
        iK && (aK *= 2, aK > 9 && (aK -= 9)), wK += aK, iK = !iK
      }
      return wK % 10 == 0
    }

    function jX(KK) {
      const wK = [];
      for (let AK = KX.exec(KK); null !== AK; AK = KX.exec(KK)) wK.push({
        digits: AK[0],
        start: AK.index,
        end: AK.index + AK[0].length
      });
      let iK = "",
        pK = 0,
        aK = 0;
      for (; wK.length > aK;) {
        let AK = "",
          XK = -1;
        for (let KK = aK; wK.length > KK && (AK += wK[KK].digits, 19 >= AK.length); KK++) AK.length >= 13 && sX(AK) && (XK = KK);
        0 > XK ? aK++ : (iK += KK.slice(pK, wK[aK].start) + DA, pK = wK[XK].end, aK = XK + 1)
      }
      return iK + KK.slice(pK)
    }
    const tX = {}.propertyIsEnumerable;

    function RX(KK, wK) {
      try {
        return uX(KK, wK, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (KK) {
        return []
      }
    }

    function cX(KK, wK, iK, pK) {
      if (0 >= iK.remainingNodes) return {
        stringValue: Aa
      };
      if (iK.remainingNodes--, Oi(KK)) return {
        boolValue: KK
      };
      if ("bigint" == typeof KK) return function(KK, wK) {
        const iK = KK.toString(),
          pK = BigInt("9223372036854775808");
        return KK >= pK || -pK > KK ? (null == wK || wK.debug(`Attribute ${iK} is outside the int64 range; encoding it as a string`), {
          stringValue: iK
        }) : {
          intValue: iK
        }
      }(KK, wK);
      if ("number" == typeof KK) {
        if (!Number.isFinite(KK)) return {
          stringValue: String(KK)
        };
        if (Number.isInteger(KK)) {
          if (Number.isSafeInteger(KK)) return {
            intValue: String(KK)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(KK)
          };
          const iK = BigInt(KK).toString();
          return KK >= 0x8000000000000000 || -0x8000000000000000 > KK ? (null == wK || wK.debug(`Attribute ${iK} is outside the int64 range; encoding it as a string`), {
            stringValue: iK
          }) : {
            intValue: iK
          }
        }
        return {
          doubleValue: KK
        }
      }
      if ("string" == typeof KK) return {
        stringValue: Va(KK)
      };
      if ("function" == typeof KK) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof KK) return {
        stringValue: String(KK)
      };
      if ("object" == typeof KK && null !== KK) {
        if (iK.ancestors.has(KK)) return {
          stringValue: "[Circular]"
        };
        if (pK >= 20) return {
          stringValue: Aa
        };
        if (KK instanceof Date) {
          const wK = KK.getTime(),
            iK = Number.isFinite(wK) ? KK.toISOString() : String(KK);
          return {
            stringValue: "string" == typeof iK ? Va(iK) : String(iK)
          }
        }
        iK.ancestors.add(KK);
        try {
          try {
            const aK = KK.toJSON;
            if ("function" == typeof aK) return cX(aK.call(KK), wK, iK, pK + 1)
          } catch (KK) {}
          return qi(KK) ? {
            arrayValue: {
              values: PX(KK, wK, iK, pK + 1)
            }
          } : {
            kvlistValue: {
              values: uX(KK, wK, iK, pK + 1)
            }
          }
        } finally {
          iK.ancestors.delete(KK)
        }
      }
      return {
        stringValue: Va(String(KK))
      }
    }

    function PX(KK, wK, iK, pK) {
      const aK = [],
        AK = Math.min(KK.length, 1e3);
      let XK = 0;
      for (; AK > XK && iK.remainingNodes > 0; XK++) try {
        const AK = XK in KK ? KK[XK] : void 0;
        if (Di(AK)) continue;
        aK.push(cX(AK, wK, iK, pK))
      } catch (KK) {
        aK.push({
          stringValue: Xa
        })
      }
      return KK.length > XK && aK.push({
        stringValue: Aa
      }), aK
    }

    function uX(KK, wK, iK, pK) {
      const aK = [];
      for (const AK in KK)
        if (tX.call(KK, AK)) {
          if (!AK) {
            null == wK || wK.debug("Dropping an attribute with an empty key");
            continue
          }
          if (aK.length >= 1e3 || 0 >= iK.remainingNodes) {
            null == wK || wK.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const XK = KK[AK];
            if (Ci(XK) || Hi(XK)) continue;
            aK.push({
              key: Va(AK),
              value: cX(XK, wK, iK, pK)
            })
          } catch (KK) {
            aK.push({
              key: Va(AK),
              value: {
                stringValue: Xa
              }
            })
          }
        } return aK
    }

    function YX(KK, wK, iK) {
      return ga(ga(ga(ga({}, ra({}, KK.resourceAttributes)), {}, {
        "service.name": KK.serviceName || "unknown_service"
      }, KK.environment && {
        "deployment.environment": KK.environment
      }), KK.serviceVersion && {
        "service.version": KK.serviceVersion
      }), {}, {
        "telemetry.sdk.name": wK,
        "telemetry.sdk.version": iK
      })
    }
    const qX = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function gX(KK, wK) {
      const iK = ra({}, KK),
        pK = {};
      for (const aK of qX)({}).hasOwnProperty.call(iK, aK) && (pK[aK] = iK[aK], delete iK[aK]);
      return [...RX(iK, wK), ...RX(pK, wK)]
    }
    const IX = {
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
      LX = {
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
      HX = LX.info;

    function hX(KK) {
      try {
        return Va(String(KK))
      } catch (KK) {
        return Xa
      }
    }

    function NX(KK, wK, iK, pK) {
      const aK = KK.level || "info",
        {
          text: AK,
          number: XK
        } = LX[aK] || HX,
        VK = function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(KK) + "000000"
        }(Ji(pK) ? pK : void 0),
        rK = {};
      wK.distinctId && (rK.posthogDistinctId = wK.distinctId), wK.sessionId && (rK.sessionId = wK.sessionId), wK.windowId && (rK["window.id"] = wK.windowId), Di(wK.sessionStartTimestamp) || (rK.sessionStartTimestamp = String(wK.sessionStartTimestamp)), Di(wK.lastActivityTimestamp) || (rK.lastActivityTimestamp = String(wK.lastActivityTimestamp)), wK.currentUrl && (rK["url.full"] = wK.currentUrl), wK.screenName && (rK["screen.name"] = wK.screenName), wK.appState && (rK["app.state"] = wK.appState), wK.activeFeatureFlags && wK.activeFeatureFlags.length > 0 && (rK.feature_flags = wK.activeFeatureFlags);
      const QK = ga({}, rK),
        WK = KK.attributes;
      if (WK) {
        let KK = [];
        try {
          KK = Object.keys(WK)
        } catch (wK) {
          KK = []
        }
        for (const iK of KK) {
          let KK;
          try {
            KK = WK[iK]
          } catch (wK) {
            KK = Xa
          }
          Object.defineProperty(QK, iK, {
            value: KK,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const UK = {
        timeUnixNano: VK,
        observedTimeUnixNano: VK,
        severityNumber: XK,
        severityText: AK,
        body: {
          stringValue: hX(KK.body)
        },
        attributes: RX(QK, iK)
      };
      return KK.trace_id && (UK.traceId = KK.trace_id), KK.span_id && (UK.spanId = KK.span_id), Hi(KK.trace_flags) || (UK.flags = KK.trace_flags), UK
    }

    function bX(KK, wK, iK) {
      return YX(KK, wK, iK)
    }

    function CX(KK, wK, iK, pK) {
      return {
        resourceLogs: [{
          resource: {
            attributes: gX(wK)
          },
          scopeLogs: [{
            scope: {
              name: iK,
              version: pK
            },
            logRecords: KK
          }]
        }]
      }
    }
    var DX = class {
      constructor(KK) {
        this._onFire = KK, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(KK) {
        this.clear(), this._firesAt = Date.now() + KK, this._timer = Ra((() => {
          this._timer = void 0, this._onFire()
        }), KK)
      }
      armNoEarlierThan(KK) {
        this._timer && Date.now() + KK <= this._firesAt || this.arm(KK)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function JX() {
      return .75 + .5 * Math.random()
    }

    function MX(KK, wK, iK, pK) {
      const aK = Math.min(Math.max(0, wK - 1), 6),
        AK = KK * Math.pow(2, aK);
      return Math.round((void 0 === pK ? AK : Math.min(AK, Math.max(pK, KK))) * iK)
    }
    var OX = class {
      constructor(KK, wK, iK, pK, aK) {
        let AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          XK = arguments.length > 6 ? arguments[6] : void 0;
        var VK;
        this._instance = KK, this._config = wK, this._logger = iK, this._getContext = pK, this._onReady = aK, this._waitForStoragePersist = AK, this._scopeName = XK, this._flushTimer = new DX((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Wa, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = wK.maxBufferSize, this._maxQueueSize = Math.max(null !== (VK = wK.maxQueueSize) && void 0 !== VK ? VK : wK.maxBufferSize, wK.maxBufferSize), this._flushIntervalMs = wK.flushIntervalMs, this._maxBatchRecordsPerPost = wK.maxBatchRecordsPerPost, this._rateCapWindowMs = wK.rateCapWindowMs, this._maxLogsPerInterval = wK.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Wi.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(KK, wK) {
        var iK;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == KK ? void 0 : KK.body)) return;
        const pK = this._runBeforeSend(KK);
        if (null === pK) return;
        if (!pK.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const aK = {
          record: NX(pK, null !== (iK = null == wK ? void 0 : wK.context) && void 0 !== iK ? iK : this._getContext(), this._logger, null == wK ? void 0 : wK.occurredAtMs)
        };
        this._onReady((() => this._enqueue(aK)))
      }
      _runBeforeSend(KK) {
        const wK = this._config.beforeSend;
        if (!wK) return KK;
        const iK = qi(wK) ? wK : [wK];
        let pK = KK;
        for (const aK of iK) try {
          const KK = aK(pK);
          if (!KK) return this._logger.info("Log was rejected in beforeSend function"), null;
          pK = KK
        } catch (KK) {
          return this._logger.error("Error in beforeSend function for log:", KK), null
        }
        return pK
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const KK = Date.now(),
          wK = KK - this._intervalWindowStart;
        return this._rateCapWindowMs > wK && wK >= 0 || (this._intervalWindowStart = KK, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var KK = this;
        return Ti((function*() {
          if (!KK._instance.isDisabled) return KK._flushPromise || (KK._flushPromise = KK._flushInner().finally((() => {
            KK._flushPromise = null
          }))), KK._flushPromise
        }))()
      }
      _flushInner() {
        var KK = this;
        return Ti((function*() {
          var wK;
          KK._flushTimer.clear();
          let iK = null !== (wK = KK._instance.getPersistedProperty(Wi.LogsQueue)) && void 0 !== wK ? wK : [];
          if (0 === iK.length) return;
          const pK = iK.length;
          let aK = 0;
          for (; iK.length > 0 && pK > aK;) {
            var AK, XK;
            const wK = KK._queueGeneration;
            KK._evictedSinceAdvance = 0;
            const pK = Math.min(iK.length, KK._maxBatchRecordsPerPost),
              VK = iK.slice(0, pK),
              rK = CX(VK.map((KK => KK.record)), KK._buildResourceAttributes(), null !== (AK = KK._scopeName) && void 0 !== AK ? AK : KK._instance.getLibraryId(), KK._instance.getLibraryVersion()),
              QK = yield KK._instance._sendLogsBatch(rK);
            if (KK._queueGeneration !== wK) return;
            if ("too-large" === QK.kind && VK.length > 1) KK._maxBatchRecordsPerPost = Math.max(1, Math.floor(VK.length / 2)), KK._logger.warn(`Logs batch of size ${VK.length} was too large for the ingestion endpoint, reducing batch size to ${KK._maxBatchRecordsPerPost}`);
            else {
              if (KK._retryAfter.record(QK), KK._flushTimer.pending && KK._flushTimer.arm(Math.max(KK._flushIntervalMs, KK._retryAfter.remainingMs())), "retry-later" === QK.kind) throw QK.error;
              if ("too-large" === QK.kind ? KK._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === QK.kind && KK._config.maxBatchRecordsPerPost > KK._maxBatchRecordsPerPost && (KK._maxBatchRecordsPerPost = Math.min(KK._config.maxBatchRecordsPerPost, KK._maxBatchRecordsPerPost + 1)), yield KK._persistQueueAdvance(VK.length), iK = null !== (XK = KK._instance.getPersistedProperty(Wi.LogsQueue)) && void 0 !== XK ? XK : [], aK += VK.length, "fatal" === QK.kind) throw QK.error
            }
          }
        }))()
      }
      _persistQueueAdvance(KK) {
        var wK = this;
        return Ti((function*() {
          var iK;
          const pK = Math.max(0, KK - wK._evictedSinceAdvance),
            aK = null !== (iK = wK._instance.getPersistedProperty(Wi.LogsQueue)) && void 0 !== iK ? iK : [];
          wK._instance.setPersistedProperty(Wi.LogsQueue, aK.slice(pK)), yield wK._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return bX(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(KK) {
        var wK;
        if (this._instance.optedOut) return;
        const iK = null !== (wK = this._instance.getPersistedProperty(Wi.LogsQueue)) && void 0 !== wK ? wK : [];
        this._maxQueueSize > iK.length || (iK.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), iK.push(KK), this._instance.setPersistedProperty(Wi.LogsQueue, iK), this._maxBufferSize > iK.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(MX(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const KK = this._instance.getPersistedProperty(Wi.LogsQueue);
        return !!KK && KK.length > 0
      }
      shutdown(KK) {
        var wK = this;
        return Ti((function*() {
          wK._flushTimer.clear();
          const iK = wK.flush().catch((() => {}));
          void 0 !== KK ? yield ca(iK, KK): yield iK
        }))()
      }
      flushWithTimeout(KK) {
        var wK = this;
        return Ti((function*() {
          const iK = wK.flush();
          yield ca(iK, KK, (() => {
            iK.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (KK => {
          this._consecutiveFlushFailures++, this._flushJitter = JX(), this._logger.error("PostHog logs flush failed:", KK)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const dX = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function fX(KK) {
      return String(KK) + "000000"
    }

    function eX(KK, wK, iK, pK) {
      let aK = "";
      return pK && (aK = Object.keys(pK).sort().map((KK => `${JSON.stringify(KK)}:${JSON.stringify(pK[KK])}`)).join(",")), `${KK}\0${wK}\0${null!=iK?iK:""}\0${aK}`
    }
    var oX = class {
      constructor(KK, wK, iK) {
        this._instance = KK, this._config = wK, this._logger = iK, this._series = new Map, this._flushTimer = new DX((() => this.flush().catch((KK => {
          this._logger.error("Metrics flush failed:", KK)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Wa, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iK = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: KK,
          type: "count",
          value: wK,
          unit: null == iK ? void 0 : iK.unit,
          attributes: null == iK ? void 0 : iK.attributes
        })
      }
      gauge(KK, wK, iK) {
        this._capture({
          name: KK,
          type: "gauge",
          value: wK,
          unit: null == iK ? void 0 : iK.unit,
          attributes: null == iK ? void 0 : iK.attributes
        })
      }
      histogram(KK, wK, iK) {
        this._capture({
          name: KK,
          type: "histogram",
          value: wK,
          unit: null == iK ? void 0 : iK.unit,
          attributes: null == iK ? void 0 : iK.attributes
        })
      }
      flush() {
        var KK = this;
        const wK = this._flushPromise,
          iK = function() {
            var iK = Ti((function*() {
              wK && (yield wK.catch((() => {}))), yield KK._doFlush()
            }));
            return function() {
              return iK.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === iK && (this._flushPromise = null)
          }));
        return this._flushPromise = iK, iK
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const KK = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(KK)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(KK) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const wK = this._runBeforeSend(KK);
        if (null === wK) return;
        if (!wK.name || "string" != typeof wK.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof wK.value || !Number.isFinite(wK.value)) return void this._logger.warn(`Dropping metric '${wK.name}': value must be a finite number`);
        if ("count" === wK.type && 0 > wK.value) return void this._logger.warn(`Dropping count '${wK.name}': counters are monotonic, value must be >= 0`);
        let iK, pK;
        try {
          iK = wK.attributes ? ga({}, wK.attributes) : void 0, pK = eX(wK.type, wK.name, wK.unit, iK)
        } catch (KK) {
          return void this._logger.warn(`Dropping metric '${wK.name}': attributes could not be serialized`, KK)
        }
        let aK = this._series.get(pK);
        if (!aK) {
          if (!this._admitNewSeries()) return;
          aK = {
            name: wK.name,
            type: wK.type,
            unit: wK.unit,
            attributes: iK,
            windowStartMs: Date.now()
          }, this._series.set(pK, aK)
        }
        const AK = this._typeByName.get(wK.name);
        void 0 === AK ? this._typeByName.set(wK.name, wK.type) : AK === wK.type || this._typeCollisionWarned.has(wK.name) || (this._typeCollisionWarned.add(wK.name), this._logger.warn(`Metric name '${wK.name}' is already used as a ${AK}; recording it as a ${wK.type} too will blend both series in charts. Use a distinct name.`)), this._fold(aK, wK.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(KK, wK) {
        switch (KK.type) {
          case "count":
            var iK;
            KK.total = (null !== (iK = KK.total) && void 0 !== iK ? iK : 0) + wK;
            break;
          case "gauge":
            KK.last = wK;
            break;
          case "histogram": {
            KK.hist || (KK.hist = {
              count: 0,
              sum: 0,
              min: wK,
              max: wK,
              bucketCounts: new Array(dX.length + 1).fill(0)
            });
            const iK = KK.hist;
            iK.count += 1, iK.sum += wK, iK.min = Math.min(iK.min, wK), iK.max = Math.max(iK.max, wK), iK.bucketCounts[function(KK, wK) {
              for (let iK = 0; wK.length > iK; iK++)
                if (wK[iK] >= KK) return iK;
              return wK.length
            }(wK, dX)] += 1;
            break
          }
        }
      }
      _runBeforeSend(KK) {
        const wK = this._config.beforeSend;
        if (!wK) return KK;
        const iK = qi(wK) ? wK : [wK];
        let pK = KK;
        for (const aK of iK) try {
          const KK = aK(pK);
          if (!KK) return this._logger.info("Metric was rejected in beforeSend function"), null;
          pK = KK
        } catch (KK) {
          return this._logger.error("Error in beforeSend function for metric:", KK), null
        }
        return pK
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(MX(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var KK = this;
        return Ti((function*() {
          if (KK._flushTimer.clear(), 0 === KK._series.size) return;
          const wK = KK._series;
          KK._series = new Map, KK._seriesCapWarned = !1, KK._typeByName = new Map, KK._typeCollisionWarned = new Set;
          const iK = KK._generation,
            pK = yield KK._instance._sendMetricsBatch(KK._buildPayload(wK));
          if (iK === KK._generation) switch (KK._retryAfter.record(pK), "retry-later" === pK.kind ? (KK._consecutiveFlushFailures++, KK._flushJitter = JX()) : (KK._consecutiveFlushFailures = 0, KK._flushJitter = 1), KK._flushTimer.pending && KK._flushTimer.arm(KK._nextFlushDelay()), pK.kind) {
            case "ok":
              return;
            case "retry-later":
              return KK._mergeWindowBack(wK), void KK._flushTimer.armNoEarlierThan(KK._nextFlushDelay());
            case "too-large":
              return void KK._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void KK._logger.error("Failed to send metrics batch:", pK.error)
          }
        }))()
      }
      _buildPayload(KK) {
        return wK = this._buildMetrics(KK), iK = function(KK, wK, iK) {
          return YX(KK, wK, iK)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), pK = this._instance.getLibraryId(), aK = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: gX(iK)
            },
            scopeMetrics: [{
              scope: {
                name: pK,
                version: aK
              },
              metrics: wK
            }]
          }]
        };
        var wK, iK, pK, aK
      }
      _buildMetrics(KK) {
        const wK = fX(Date.now()),
          iK = new Map;
        for (const XK of KK.values()) {
          var pK;
          const KK = eX(XK.type, XK.name, XK.unit, void 0);
          let VK = iK.get(KK);
          VK || (VK = ga({
            name: XK.name
          }, XK.unit && {
            unit: XK.unit
          }), "count" === XK.type ? VK.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === XK.type ? VK.gauge = {
            dataPoints: []
          } : VK.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, iK.set(KK, VK));
          const rK = RX(null !== (pK = XK.attributes) && void 0 !== pK ? pK : {}, this._logger),
            QK = fX(XK.windowStartMs);
          if ("count" === XK.type) {
            var aK;
            const KK = {
              attributes: rK,
              startTimeUnixNano: QK,
              timeUnixNano: wK,
              asDouble: null !== (aK = XK.total) && void 0 !== aK ? aK : 0
            };
            VK.sum.dataPoints.push(KK)
          } else if ("gauge" === XK.type) {
            var AK;
            const KK = {
              attributes: rK,
              timeUnixNano: wK,
              asDouble: null !== (AK = XK.last) && void 0 !== AK ? AK : 0
            };
            VK.gauge.dataPoints.push(KK)
          } else XK.hist && VK.histogram.dataPoints.push({
            attributes: rK,
            startTimeUnixNano: QK,
            timeUnixNano: wK,
            count: XK.hist.count,
            sum: XK.hist.sum,
            min: XK.hist.min,
            max: XK.hist.max,
            bucketCounts: XK.hist.bucketCounts,
            explicitBounds: dX
          })
        }
        return Array.from(iK.values())
      }
      _mergeWindowBack(KK) {
        for (const [pK, aK] of KK) {
          const KK = this._series.get(pK);
          if (KK) switch (KK.windowStartMs = Math.min(KK.windowStartMs, aK.windowStartMs), KK.type) {
            case "count":
              var wK, iK;
              KK.total = (null !== (wK = KK.total) && void 0 !== wK ? wK : 0) + (null !== (iK = aK.total) && void 0 !== iK ? iK : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (aK.hist)
                if (KK.hist) {
                  KK.hist.count += aK.hist.count, KK.hist.sum += aK.hist.sum, KK.hist.min = Math.min(KK.hist.min, aK.hist.min), KK.hist.max = Math.max(KK.hist.max, aK.hist.max);
                  for (let wK = 0; KK.hist.bucketCounts.length > wK; wK++) KK.hist.bucketCounts[wK] += aK.hist.bucketCounts[wK]
                } else KK.hist = aK.hist
          } else this._admitNewSeries() && this._series.set(pK, aK)
        }
      }
    };
    const FX = function(KK) {
        let {
          debugEnabled: wK
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = {
          _log(iK) {
            let pK;
            try {
              pK = typeof window > "u" ? void 0 : window
            } catch (KK) {
              return
            }
            for (var AK = arguments.length, XK = new Array(AK > 1 ? AK - 1 : 0), VK = 1; VK < AK; VK++) XK[VK - 1] = arguments[VK];
            pK && (aK.DEBUG || pK.POSTHOG_DEBUG || wK) && !Hi(pK.console) && pK.console && ("__rrweb_original__" in pK.console[iK] ? pK.console[iK].__rrweb_original__ : pK.console[iK])(KK, ...XK)
          },
          debug() {
            for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
            iK._log("debug", ...wK)
          },
          info() {
            for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
            iK._log("log", ...wK)
          },
          warn() {
            for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
            iK._log("warn", ...wK)
          },
          error() {
            for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
            iK._log("error", ...wK)
          },
          critical() {
            for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
            console.error(KK, ...iK)
          },
          uninitializedWarning(KK) {
            iK.error(`You must initialize PostHog before calling ${KK}`)
          },
          createLogger: (wK, iK) => FX(`${KK} ${wK}`, iK)
        };
        return iK
      },
      ZX = FX("[PostHog.js]"),
      xX = ZX.createLogger;

    function yX(KK, wK) {
      qi(KK) && KK.forEach(wK)
    }

    function zX(KK, wK) {
      if (!Di(KK))
        if (qi(KK)) KK.forEach(wK);
        else if ((KK => KK instanceof FormData)(KK)) KK.forEach(((KK, iK) => wK(KK, iK)));
      else
        for (const iK in KK) ui.call(KK, iK) && wK(KK[iK], iK)
    }
    const SX = function(KK) {
      for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
      for (const aK of iK)
        for (const wK in aK) void 0 !== aK[wK] && (KK[wK] = aK[wK]);
      return KK
    };

    function mX(KK) {
      const wK = Object.keys(KK);
      let iK = wK.length;
      const pK = new Array(iK);
      for (; iK--;) pK[iK] = [wK[iK], KK[wK[iK]]];
      return pK
    }
    const TX = function(KK) {
        return function() {
          try {
            for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
            return KK.apply(this, iK)
          } catch (KK) {
            ZX.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ZX.critical(KK)
          }
        }
      },
      GX = function(KK) {
        const wK = {};
        return zX(KK, (function(KK, iK) {
          (Ni(KK) && KK.length > 0 || Ji(KK)) && (wK[iK] = KK)
        })), wK
      };

    function EX(KK) {
      const wK = ga({}, KK);
      for (const iK of ["name", "message", "stack", "cause", "errors"]) try {
        iK in KK && (wK[iK] = KK[iK])
      } catch (KK) {}
      return wK
    }
    const kX = ["herokuapp.com", "vercel.app", "netlify.app"];

    function lX(KK) {
      const wK = null == KK ? void 0 : KK.hostname;
      if (!Ni(wK)) return !1;
      const iK = wK.split(".").slice(-2).join(".");
      for (const pK of kX)
        if (iK === pK) return !1;
      return !0
    }

    function nX(KK, wK, iK, pK) {
      const {
        capture: aK = !1,
        passive: AK = !0
      } = null != pK ? pK : {};
      null == KK || KK.addEventListener(wK, iK, {
        capture: aK,
        passive: AK
      })
    }

    function BX(KK) {
      return "ph_toolbar_internal" === KK.name
    }
    const KV = KK => {
      if (Ki) {
        try {
          const wK = KK + "=",
            iK = Ki.cookie.split(";").filter((KK => KK.length));
          for (let KK = 0; iK.length > KK; KK++) {
            let pK = iK[KK];
            for (;
              " " == pK.charAt(0);) pK = pK.substring(1, pK.length);
            if (0 === pK.indexOf(wK)) return decodeURIComponent(pK.substring(wK.length, pK.length))
          }
        } catch (KK) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(KK) {
      return 0 > KK ? Math.ceil(KK) : Math.floor(KK)
    }), Number.isInteger || (Number.isInteger = function(KK) {
      return Ji(KK) && isFinite(KK) && Math.floor(KK) === KK
    });
    var wV = class KK {
        constructor(KK) {
          if (this.bytes = KK, 16 !== KK.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(wK, iK, pK, aK) {
          if (!Number.isInteger(wK) || !Number.isInteger(iK) || !Number.isInteger(pK) || !Number.isInteger(aK) || 0 > wK || 0 > iK || 0 > pK || 0 > aK || wK > 0xffffffffffff || iK > 4095 || pK > 1073741823 || aK > 4294967295) throw new RangeError("invalid field value");
          const AK = new Uint8Array(16);
          return AK[0] = wK / Math.pow(2, 40), AK[1] = wK / Math.pow(2, 32), AK[2] = wK / Math.pow(2, 24), AK[3] = wK / Math.pow(2, 16), AK[4] = wK / 256, AK[5] = wK, AK[6] = 112 | iK >>> 8, AK[7] = iK, AK[8] = 128 | pK >>> 24, AK[9] = pK >>> 16, AK[10] = pK >>> 8, AK[11] = pK, AK[12] = aK >>> 24, AK[13] = aK >>> 16, AK[14] = aK >>> 8, AK[15] = aK, new KK(AK)
        }
        toString() {
          let KK = "";
          for (let wK = 0; this.bytes.length > wK; wK++) KK = KK + (this.bytes[wK] >>> 4).toString(16) + (15 & this.bytes[wK]).toString(16), 3 !== wK && 5 !== wK && 7 !== wK && 9 !== wK || (KK += "-");
          if (36 !== KK.length) throw new Error("Invalid UUIDv7 was generated");
          return KK
        }
        clone() {
          return new KK(this.bytes.slice(0))
        }
        equals(KK) {
          return 0 === this.compareTo(KK)
        }
        compareTo(KK) {
          for (let wK = 0; 16 > wK; wK++) {
            const iK = this.bytes[wK] - KK.bytes[wK];
            if (0 !== iK) return Math.sign(iK)
          }
          return 0
        }
      },
      iV = class {
        generate() {
          const KK = this.generateOrAbort();
          if (!Hi(KK)) return KK;
          {
            this._timestamp = 0;
            const KK = this.generateOrAbort();
            if (Hi(KK)) throw new Error("Could not generate UUID after timestamp reset");
            return KK
          }
        }
        generateOrAbort() {
          const KK = (() => {
            const KK = Date.now();
            return Ji(KK) && isFinite(KK) ? Math.min(Math.max(Math.floor(KK), 0), 0xffffffffffff) : 0
          })();
          if (KK > this._timestamp) this._timestamp = KK, this._resetCounter();
          else {
            if (this._timestamp >= KK + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return wV.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new aV
        }
      };
    let pV = KK => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let wK = 0; KK.length > wK; wK++) KK[wK] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return KK
    };
    lw && !Hi(lw.crypto) && crypto.getRandomValues && (pV = KK => crypto.getRandomValues(KK));
    var aV = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (pV(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let AV;
    const XV = () => VV().toString(),
      VV = () => (AV || (AV = new iV)).generate();
    let rV = "";
    const QV = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let WV = null;
    const UV = {
      _is_supported() {
        if (!Ci(WV)) return WV;
        if (WV = !1, Ki) try {
          const KK = `__ph_cookie_support_${XV()}`;
          UV._set(KK, "xyz"), WV = '"xyz"' === KV(KK), UV._remove(KK)
        } catch (pK) {
          WV = !1
        }
        return WV
      },
      _error(KK) {
        ZX.error("cookieStore error: " + KK)
      },
      _get: KV,
      _parse(KK) {
        let wK;
        try {
          wK = JSON.parse(UV._get(KK)) || {}
        } catch (KK) {}
        return wK
      },
      _set(KK, wK, iK, pK, aK) {
        if (!Ki) return !1;
        try {
          let AK = "",
            XK = "";
          const VK = function(KK, wK) {
            if (wK) {
              let wK = function(KK) {
                let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ki;
                if (rV) return rV;
                if (!wK) return "";
                if (["localhost", "127.0.0.1"].includes(KK)) return "";
                const iK = KK.split(".");
                let pK = Math.min(iK.length, 8);
                const aK = "dmn_chk_" + XV();
                for (; !rV && pK--;) {
                  const KK = iK.slice(pK).join("."),
                    AK = aK + "=1;domain=." + KK + ";path=/";
                  wK.cookie = AK + ";max-age=3", wK.cookie.includes(aK) && (wK.cookie = AK + ";max-age=0", rV = KK)
                }
                return rV
              }(KK);
              if (!wK) {
                const iK = (KK => {
                  const wK = KK.match(QV);
                  return wK ? wK[0] : ""
                })(KK);
                iK !== wK && ZX.info("Warning: cookie subdomain discovery mismatch", iK, wK), wK = iK
              }
              return wK ? "; domain=." + wK : ""
            }
            return ""
          }(Ki.location.hostname, pK);
          if (iK) {
            const KK = new Date;
            KK.setTime(KK.getTime() + 864e5 * iK), AK = "; expires=" + KK.toUTCString()
          }
          aK && (XK = "; secure");
          const rK = KK + "=" + encodeURIComponent(JSON.stringify(wK)) + AK + "; SameSite=Lax; path=/" + VK + XK;
          return rK.length > 3686.4 && ZX.warn("cookieStore warning: large cookie, len=" + rK.length), Ki.cookie = rK, !0
        } catch (KK) {
          return !1
        }
      },
      _remove(KK, wK) {
        if ((null == Ki ? void 0 : Ki.cookie) && (!wK || !Ci(KV(KK)))) try {
          UV._set(KK, "", -1, wK)
        } catch (KK) {
          return
        }
      }
    };
    let vV = null;
    const sV = {
        _is_supported() {
          if (!Ci(vV)) return vV;
          let KK = !0;
          if (Hi(lw)) KK = !1;
          else try {
            const wK = "__mplssupport__";
            sV._set(wK, "xyz"), '"xyz"' !== sV._get(wK) && (KK = !1), sV._remove(wK)
          } catch (aK) {
            KK = !1
          }
          return KK || ZX.error("localStorage unsupported; falling back to cookie store"), vV = KK, KK
        },
        _error(KK) {
          ZX.error("localStorage error: " + KK)
        },
        _get(KK) {
          try {
            return null == lw ? void 0 : lw.localStorage.getItem(KK)
          } catch (KK) {
            sV._error(KK)
          }
          return null
        },
        _parse(KK) {
          try {
            return JSON.parse(sV._get(KK)) || {}
          } catch (KK) {}
          return null
        },
        _set(KK, wK) {
          try {
            return null == lw || lw.localStorage.setItem(KK, JSON.stringify(wK)), !0
          } catch (KK) {
            sV._error(KK)
          }
          return !1
        },
        _remove(KK) {
          try {
            null == lw || lw.localStorage.removeItem(KK)
          } catch (KK) {
            sV._error(KK)
          }
        }
      },
      jV = [tK, VK, sK, rK, PK, UK, WK, QK, RK],
      tV = [LK, IK, nK, BK, Hw, Lw, CK, uw],
      RV = KK => KK + "_cpm",
      cV = ["__proto__", "constructor", "prototype"],
      PV = KK => {
        if (!Ii(KK)) return {};
        const wK = {};
        return Object.keys(KK).forEach((iK => {
          -1 === cV.indexOf(iK) && (wK[iK] = KK[iK])
        })), wK
      },
      uV = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const iK = {};
        return [...tV, ...wK].forEach((wK => {
          const pK = KK[wK];
          Hi(pK) || Ci(pK) || "" === pK || (iK[wK] = pK)
        })), iK
      },
      YV = KK => {
        let wK = 5381,
          iK = 2166136261;
        for (let pK = 0; KK.length > pK; pK++) {
          const aK = KK.charCodeAt(pK);
          wK = 33 * wK ^ aK, iK = Math.imul(iK ^ aK, 16777619)
        }
        return KK.length.toString(36) + "." + (wK >>> 0).toString(36) + "." + (iK >>> 0).toString(36)
      },
      qV = (KK, wK) => ({
        p: wK,
        f: YV(JSON.stringify(KK))
      }),
      gV = (KK, wK) => {
        if (!wK) return {
          properties: [],
          isValid: !1
        };
        try {
          const iK = UV._parse(RV(KK)),
            pK = (null == iK ? void 0 : iK.f) === YV(wK) && qi(iK.p);
          return {
            properties: pK ? iK.p : [],
            isValid: pK
          }
        } catch (KK) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      IV = (KK, wK) => wK + "|" + (UV._get(RV(KK)) || ""),
      LV = {},
      HV = {
        _is_supported: () => !0,
        _error(KK) {
          ZX.error("memoryStorage error: " + KK)
        },
        _get: KK => KK in LV ? LV[KK] : null,
        _parse: KK => KK in LV ? LV[KK] : null,
        _set: (KK, wK) => (LV[KK] = wK, !0),
        _remove(KK) {
          delete LV[KK]
        }
      };
    let hV = null;
    const NV = {
      _is_supported() {
        if (!Ci(hV)) return hV;
        if (hV = !0, Hi(lw)) hV = !1;
        else try {
          const KK = "__support__";
          NV._set(KK, "xyz"), '"xyz"' !== NV._get(KK) && (hV = !1), NV._remove(KK)
        } catch (pK) {
          hV = !1
        }
        return hV
      },
      _error(KK) {
        ZX.error("sessionStorage error: ", KK)
      },
      _get(KK) {
        try {
          return null == lw ? void 0 : lw.sessionStorage.getItem(KK)
        } catch (KK) {
          NV._error(KK)
        }
        return null
      },
      _parse(KK) {
        try {
          return JSON.parse(NV._get(KK)) || null
        } catch (KK) {}
        return null
      },
      _set(KK, wK) {
        try {
          return null == lw || lw.sessionStorage.setItem(KK, JSON.stringify(wK)), !0
        } catch (KK) {
          NV._error(KK)
        }
        return !1
      },
      _remove(KK) {
        try {
          null == lw || lw.sessionStorage.removeItem(KK)
        } catch (KK) {
          NV._error(KK)
        }
      }
    };
    var bV = class {
      constructor(KK) {
        this._instance = KK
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
      optInOut(KK) {
        this.viK._set(this._storageKey, KK ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.viK._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: KK,
          opt_out_capturing_cookie_prefix: wK,
          consent_persistence_name: iK
        } = this._instance.config;
        return iK || (wK ? wK + KK : "__ph_opt_in_out_" + KK)
      }
      get _storedConsent() {
        const KK = this.viK._get(this._storageKey);
        return zi(KK) ? 1 : ji(Si, KK) ? 0 : -1
      }
      get viK() {
        const KK = this._config.opt_out_capturing_persistence_type,
          wK = "localStorage" === KK ? sV : UV,
          iK = wK._is_supported() ? wK : HV;
        if (!this._persistentStore || this._persistentStore !== iK) {
          this._persistentStore = iK;
          const wK = "localStorage" === KK ? UV : sV;
          wK._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(zi(wK._get(this._storageKey))), wK._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Bw ? void 0 : Bw.doNotTrack, null == Bw ? void 0 : Bw.msDoNotTrack, Qi.doNotTrack, null == Bw ? void 0 : Bw.globalPrivacyControl].some((KK => zi(KK)))
      }
    };

    function CV(KK, wK) {
      var iK;
      const pK = null == KK || null === (iK = KK.config) || void 0 === iK ? void 0 : iK.get_current_url;
      if (!gi(pK)) return wK;
      try {
        const KK = pK(wK);
        return Ni(KK) && KK ? KK : wK
      } catch (KK) {
        return ZX.error("Error in get_current_url, falling back to window.location.href", KK), wK
      }
    }

    function DV(KK) {
      var wK;
      return KK instanceof Element && ("__POSTHOG_TOOLBAR__" === KK.id || !!(null === (wK = KK.closest) || void 0 === wK ? void 0 : wK.call(KK, ".toolbar-global-fade-container")))
    }

    function JV(KK) {
      return !!KK && 1 === KK.nodeType
    }

    function MV(KK, wK) {
      return !!KK && !!KK.tagName && KK.tagName.toLowerCase() === wK.toLowerCase()
    }

    function OV(KK) {
      return !!KK && 3 === KK.nodeType
    }

    function dV(KK) {
      return !!KK && 11 === KK.nodeType && JV(KK.host)
    }

    function fV(KK) {
      return KK ? ti(KK).split(/\s+/) : []
    }

    function eV(KK, wK) {
      const iK = function(KK) {
        var wK;
        const iK = null == lw || null === (wK = lw.location) || void 0 === wK ? void 0 : wK.href;
        return Hi(iK) ? void 0 : CV(KK, iK)
      }(wK);
      return !!(iK && KK && KK.some((KK => iK.match(KK))))
    }

    function oV(KK) {
      let wK = "";
      switch (typeof KK.className) {
        case "string":
          wK = KK.className;
          break;
        case "object":
          wK = (KK.className && "baseVal" in KK.className ? KK.className.baseVal : null) || KK.getAttribute("class") || "";
          break;
        default:
          wK = ""
      }
      return fV(wK)
    }

    function FV(KK) {
      return Di(KK) ? null : ti(KK).split(/(\s+)/).filter((KK => Rr(KK))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function ZV(KK) {
      let wK = "";
      return Vr(KK) && !rr(KK) && KK.childNodes && KK.childNodes.length && zX(KK.childNodes, (function(KK) {
        var iK;
        OV(KK) && KK.textContent && (wK += null !== (iK = FV(KK.textContent)) && void 0 !== iK ? iK : "")
      })), ti(wK)
    }

    function xV(KK) {
      var wK;
      return Hi(KK.target) ? KK.srcElement || null : (null === (wK = KK.target) || void 0 === wK ? void 0 : wK.shadowRoot) ? KK.composedPath()[0] || null : KK.target || null
    }
    const yV = ["a", "button", "form", "input", "select", "textarea", "label"];

    function zV(KK, wK) {
      const iK = KK.matches || KK.matchesSelector || KK.msMatchesSelector || KK.mozMatchesSelector || KK.webkitMatchesSelector || KK.oMatchesSelector;
      try {
        return !!iK && iK.call(KK, wK)
      } catch (KK) {
        return !1
      }
    }

    function SV(KK, wK) {
      if (Hi(wK)) return !0;
      for (const iK of KK)
        if (wK.some((KK => zV(iK, KK)))) return !0;
      return !1
    }

    function mV(KK) {
      const wK = KK.parentNode;
      return !(!wK || !JV(wK)) && wK
    }
    const TV = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      GV = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      EV = [...GV, "+", "-", "\u2212", "\u2013"],
      kV = EV.length + 10,
      lV = ["button", "a", "input", "select", "textarea", "label"],
      nV = ["button", "link", "tab", "menuitem", "option"],
      BV = (KK, wK) => /[a-z0-9]/i.test(wK) ? ji(EV, wK) ? new RegExp(`\\b${wK}\\b`).test(KK) : KK.includes(wK) : KK === wK,
      Kr = KK => ji(lV, KK.tagName.toLowerCase()) || ji(nV, (KK.getAttribute("role") || "").toLowerCase());

    function wr(KK) {
      let wK = "",
        iK = "";
      const pK = KK => {
        JV(KK) && Vr(KK) && !rr(KK) && (wK += ` ${ZV(KK)}`, iK = iK || KK.getAttribute("aria-label") || "", zX(KK.childNodes, pK))
      };
      pK(KK), wK = ti(wK.replace(/\s+/g, " "));
      const aK = (Rr(wK) ? wK : "").toLowerCase(),
        AK = KK.getAttribute("aria-label") || (aK ? "" : iK);
      return {
        safeText: aK,
        ariaLabel: ti(AK).toLowerCase()
      }
    }
    const ir = [".ph-no-rageclick", ".ph-no-capture"],
      pr = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function ar(KK, wK) {
      if (!lw || Ar(KK)) return !1;
      let iK, pK, aK;
      var AK, XK;
      if (Oi(wK) ? (iK = !!wK && ir, pK = void 0, aK = !1) : (iK = null !== (AK = null == wK ? void 0 : wK.css_selector_ignorelist) && void 0 !== AK ? AK : ir, pK = null == wK ? void 0 : wK.content_ignorelist, aK = null !== (XK = null == wK ? void 0 : wK.ignore_text_selection) && void 0 !== XK && XK), !1 === iK) return !1;
      if (aK && function(KK) {
          return !(!KK || !JV(KK)) && (!!MV(KK, "textarea") || (MV(KK, "input") ? ji(pr, (KK.getAttribute("type") || "").toLowerCase()) : function(KK) {
            var wK;
            if (KK.isContentEditable) return !0;
            const iK = null === (wK = KK.getAttribute) || void 0 === wK ? void 0 : wK.call(KK, "contenteditable");
            return "true" === iK || "" === iK
          }(KK)))
        }(KK)) return !1;
      const {
        targetElementList: VK
      } = Xr(KK, !1);
      return !(pK && function(KK, wK) {
        let iK, {
          safeText: pK,
          ariaLabel: aK
        } = wK;
        if (!0 === KK) iK = GV;
        else {
          if (!qi(KK)) return !1;
          if (KK.length > kV) return ZX.error(`[PostHog] content_ignorelist array cannot exceed ${kV} items. Use css_selector_ignorelist for more complex matching.`), !1;
          iK = KK.map((KK => KK.toLowerCase()))
        }
        return iK.some((KK => BV(pK, KK) || BV(aK, KK)))
      }(pK, function(KK, wK) {
        for (const iK of wK)
          if (Kr(iK)) return wr(iK);
        for (const iK of wK) {
          try {
            if ("pointer" !== (null == lw ? void 0 : lw.getComputedStyle(iK).getPropertyValue("cursor"))) break
          } catch (KK) {
            break
          }
          const wK = wr(iK);
          if (wK.safeText || wK.ariaLabel) return wK
        }
        return wr(KK)
      }(KK, VK)) || SV(VK, iK))
    }
    const Ar = KK => !KK || MV(KK, "html") || !JV(KK),
      Xr = (KK, wK) => {
        if (!lw || Ar(KK)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let iK = !1;
        const pK = [KK];
        let aK = KK;
        for (; aK.parentNode && !MV(aK, "body");) {
          if (dV(aK.parentNode)) {
            pK.push(aK.parentNode.host), aK = aK.parentNode.host;
            continue
          }
          const AK = mV(aK);
          if (!AK) break;
          if (wK || yV.indexOf(AK.tagName.toLowerCase()) > -1) iK = !0;
          else try {
            const KK = lw.getComputedStyle(AK);
            KK && "pointer" === KK.getPropertyValue("cursor") && (iK = !0)
          } catch (KK) {}
          pK.push(AK), aK = AK
        }
        return {
          parentIsUsefulElement: iK,
          targetElementList: pK
        }
      };

    function Vr(KK) {
      const wK = new Set;
      let iK = 0;
      for (let AK = KK; AK.parentNode && !MV(AK, "body"); AK = AK.parentNode) {
        if (iK++ >= 1e3 || wK.has(AK)) return !1;
        wK.add(AK);
        const KK = oV(AK);
        if (ji(KK, "ph-sensitive") || ji(KK, "ph-no-capture")) return !1
      }
      if (ji(oV(KK), "ph-include")) return !0;
      const pK = KK.type || "";
      if (Ni(pK)) switch (pK.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const aK = KK.name || KK.id || "";
      return !Ni(aK) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(aK.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function rr(KK) {
      return !!(MV(KK, "input") && !["button", "checkbox", "submit", "reset"].includes(KK.type) || MV(KK, "select") || MV(KK, "textarea") || "true" === KK.getAttribute("contenteditable"))
    }
    const Qr = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Wr = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Ur = [16, 15, 14, 13],
      vr = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      sr = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      jr = /[0-9A-Za-z_]/;

    function tr(KK) {
      let wK = 0,
        iK = !1;
      for (let pK = KK.length - 1; pK >= 0; pK--) {
        let aK = KK.charCodeAt(pK) - 48;
        iK && (aK *= 2, aK > 9 && (aK -= 9)), wK += aK, iK = !iK
      }
      return wK % 10 == 0
    }

    function Rr(KK) {
      let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Di(KK)) return !1;
      if (Ni(KK)) {
        if (KK = ti(KK), wK ? Qr.test((KK || "").replace(/[- ]/g, "")) : function(KK) {
            let wK;
            for (Wr.lastIndex = 0; wK = Wr.exec(KK);) {
              const KK = wK[2];
              if (!KK) continue;
              const iK = KK.replace(/[- ]/g, "");
              for (let wK = 0; iK.length > wK; wK++)
                for (const KK of Ur) {
                  const pK = wK + KK;
                  if (iK.length >= pK) {
                    const KK = iK.slice(wK, pK);
                    if (Qr.test(KK) && tr(KK)) return !0
                  }
                }
            }
            return !1
          }(KK)) return !1;
        if (wK ? vr.test(KK) : function(KK) {
            let wK;
            for (sr.lastIndex = 0; wK = sr.exec(KK);) {
              const KK = wK[1],
                iK = wK[3];
              if (!(KK && iK && jr.test(KK) && jr.test(iK))) return !0
            }
            return !1
          }(KK)) return !1
      }
      return !0
    }

    function cr(KK) {
      let wK = ZV(KK);
      return wK = `${wK} ${Pr(KK)}`.trim(), Rr(wK) ? wK : ""
    }

    function Pr(KK) {
      let wK = "";
      return KK && KK.childNodes && KK.childNodes.length && zX(KK.childNodes, (function(KK) {
        var iK;
        if (KK && "span" === (null === (iK = KK.tagName) || void 0 === iK ? void 0 : iK.toLowerCase())) try {
          const iK = ZV(KK);
          wK = `${wK} ${iK}`.trim(), KK.childNodes && KK.childNodes.length && (wK = `${wK} ${Pr(KK)}`.trim())
        } catch (KK) {
          ZX.error("[AutoCapture]", KK)
        }
      })), wK
    }

    function ur(KK) {
      return KK.replace(/"|\\"/g, '\\"')
    }

    function Yr(KK) {
      const wK = KK.attr__class;
      if (wK) return qi(wK) ? wK : fV(wK)
    }
    const qr = xX("[Dead Clicks]"),
      gr = () => !0,
      Ir = KK => {
        var wK;
        const iK = !!(null === (wK = KK.instance.persistence) || void 0 === wK ? void 0 : wK.get_property(ZK)),
          pK = KK.instance.config.capture_dead_clicks;
        return Oi(pK) ? pK : !!Ii(pK) || iK
      };
    var Lr = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(KK, wK, iK) {
        this.instance = KK, this.isEnabled = wK, this.onCapture = iK, this.startIfEnabledOrStop()
      }
      onRemoteConfig(KK) {
        if (!KK.ok) return;
        const wK = KK.config;
        "captureDeadClicks" in wK && (this.instance.persistence && this.instance.persistence.register({
          [ZK]: wK.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(KK) {
        var wK, iK, pK;
        (null === (wK = Qi.__PosthogExtensions__) || void 0 === wK ? void 0 : wK.initDeadClicksAutocapture) ? KK(): null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (pK = iK.loadExternalDependency) || void 0 === pK || pK.call(iK, this.instance, "dead-clicks-autocapture", (wK => {
          wK ? qr.error("failed to load script", wK) : KK()
        }))
      }
      _start() {
        var KK;
        if (Ki) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (KK = Qi.__PosthogExtensions__) || void 0 === KK ? void 0 : KK.initDeadClicksAutocapture)) {
            const KK = Ii(this.instance.config.capture_dead_clicks) ? ga({}, this.instance.config.capture_dead_clicks) : {};
            KK.__onCapture = this.onCapture, this.onCapture && (KK.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Qi.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, KK), this._lazyLoadedDeadClicksAutocapture.start(Ki), qr.info("starting...")
          }
        } else qr.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, qr.info("stopping..."))
      }
    };
    const Hr = xX("[SegmentIntegration]");

    function hr(KK, wK) {
      let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const pK = KK.config.segment;
      if (!pK) return wK();
      const {
        analytics: aK,
        filterProperties: AK
      } = (KK => gi(KK.register))(XK = pK) ? {
        analytics: XK
      } : XK;
      var XK;
      ! function(KK, wK, iK, pK) {
        const aK = wK => {
            const aK = () => wK.anonymousId() || XV();
            KK.config.get_device_id = aK, pK && wK.id() && (KK.register({
              distinct_id: wK.id(),
              $device_id: aK()
            }), KK.persistence.set_property(uw, zw)), iK(pK ? void 0 : wK.anonymousId() || void 0)
          },
          AK = wK.user();
        "then" in AK && gi(AK.then) ? AK.then(aK) : aK(AK)
      }(KK, aK, (iK => {
        aK.register(function(KK, wK) {
          let {
            filterProperties: iK
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Hr.warn("This browser does not have Promise support, and can not use the segment integration");
          const pK = (pK, aK) => {
            if (!aK) return pK;
            const AK = !!wK && pK.event.anonymousId === wK && !pK.event.userId;
            AK || pK.event.userId || pK.event.anonymousId === KK.get_distinct_id() || (Hr.info("No userId set, resetting PostHog"), KK.reset()), AK || (wK = void 0), pK.event.userId && pK.event.userId !== KK.get_distinct_id() && (Hr.info("UserId set, identifying with PostHog"), KK.identify(pK.event.userId));
            let XK = KK.calculateEventProperties(aK, pK.event.properties);
            if (!Di(iK)) {
              const KK = pK.event.properties || {},
                wK = {};
              for (const iK of Object.keys(XK)) ui.call(KK, iK) || (wK[iK] = XK[iK]);
              const aK = ((KK, wK) => {
                const iK = qi(KK) ? KK : [KK];
                let pK = ga({}, wK);
                for (const aK of iK) try {
                  if (pK = aK(pK), Di(pK)) return null
                } catch (KK) {
                  return Hr.error("Error in Segment filterProperties:", KK), null
                }
                return pK
              })(iK, wK);
              if (Di(aK)) return pK;
              XK = aK
            }
            return pK.event.properties = Object.assign({}, XK, pK.event.properties), pK
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: KK => pK(KK, KK.event.event),
            page: KK => pK(KK, Tw),
            identify: KK => pK(KK, Ew),
            screen: KK => pK(KK, "$screen")
          }
        }(KK, iK, {
          filterProperties: AK
        })).then((() => {
          wK()
        }), (KK => {
          Hr.error("Failed to register the Segment integration", KK), wK()
        }))
      }), iK)
    }
    const Nr = "posthog-js";

    function br(KK) {
      let {
        organization: wK,
        projectId: iK,
        prefix: pK,
        severityAllowList: aK = ["error"],
        sendExceptionsToPostHog: AK = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return XK => {
        var VK, rK, QK, WK, UK;
        if ("*" !== aK && !aK.includes(XK.level) || !KK.__loaded) return XK;
        XK.tags || (XK.tags = {});
        const vK = KK.requestRouter.endpointFor("ui", `/project/${KK.config.token}/person/${KK.get_distinct_id()}`);
        XK.tags["PostHog Person URL"] = vK, KK.sessionRecordingStarted() && (XK.tags["PostHog Recording URL"] = KK.get_session_replay_url({
          withTimestamp: !0
        }));
        const sK = (null === (VK = XK.exception) || void 0 === VK ? void 0 : VK.values) || [],
          jK = sK.map((KK => ga(ga({}, KK), {}, {
            stacktrace: KK.stacktrace ? ga(ga({}, KK.stacktrace), {}, {
              type: "raw",
              frames: (KK.stacktrace.frames || []).map((KK => ga(ga({}, KK), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          tK = {
            $exception_message: (null === (rK = sK[0]) || void 0 === rK ? void 0 : rK.value) || XK.message,
            $exception_type: null === (QK = sK[0]) || void 0 === QK ? void 0 : QK.type,
            $exception_level: XK.level,
            $exception_list: jK,
            $sentry_event_id: XK.event_id,
            $sentry_exception: XK.exception,
            $sentry_exception_message: (null === (WK = sK[0]) || void 0 === WK ? void 0 : WK.value) || XK.message,
            $sentry_exception_type: null === (UK = sK[0]) || void 0 === UK ? void 0 : UK.type,
            $sentry_tags: XK.tags
          };
        var RK;
        return wK && iK && (tK.$sentry_url = (pK || "https://sentry.io/organizations/") + wK + "/issues/?project=" + iK + "&query=" + XK.event_id), AK && (null === (RK = KK.exceptions) || void 0 === RK || RK.sendExceptionEvent(tK)), XK
      }
    }
    var Cr = class {
        constructor(KK, wK, iK, pK, aK, AK) {
          this.name = Nr, this.setupOnce = function(XK) {
            XK(br(KK, {
              organization: wK,
              projectId: iK,
              prefix: pK,
              severityAllowList: aK,
              sendExceptionsToPostHog: null == AK || AK
            }))
          }
        }
      },
      Dr = class {
        constructor(KK) {
          this._onSessionIdChange = (KK, wK, iK) => {
            iK && (iK.noSessionId || iK.activityTimeout || iK.sessionPastMaximumLength || iK.crossTabAdoption) && (ZX.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: KK,
              changeReason: iK
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = KK, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var KK;
          this._unsubscribeSessionId = null === (KK = this._instance.sessionManager) || void 0 === KK ? void 0 : KK.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var KK;
          null === (KK = this._unsubscribeSessionId) || void 0 === KK || KK.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(KK, wK) {
          var iK;
          const pK = this._previousPageViewProperties(KK, wK);
          return this._currentPageview = {
            pathname: null !== (iK = null == lw ? void 0 : lw.location.pathname) && void 0 !== iK ? iK : "",
            pageViewId: wK,
            timestamp: KK
          }, this._instance.scrollManager.resetContext(), pK
        }
        doPageLeave(KK) {
          var wK;
          return this._previousPageViewProperties(KK, null === (wK = this._currentPageview) || void 0 === wK ? void 0 : wK.pageViewId)
        }
        doEvent() {
          var KK;
          return {
            $pageview_id: null === (KK = this._currentPageview) || void 0 === KK ? void 0 : KK.pageViewId
          }
        }
        _previousPageViewProperties(KK, wK) {
          const iK = this._currentPageview;
          if (!iK) return {
            $pageview_id: wK
          };
          let pK = {
            $pageview_id: wK,
            $prev_pageview_id: iK.pageViewId
          };
          const aK = this._instance.scrollManager.getContext();
          if (aK && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: KK,
              lastScrollY: wK,
              maxScrollY: iK,
              maxContentHeight: AK,
              lastContentY: XK,
              maxContentY: VK
            } = aK;
            if (!(Hi(KK) || Hi(wK) || Hi(iK) || Hi(AK) || Hi(XK) || Hi(VK))) {
              KK = Math.ceil(KK), wK = Math.ceil(wK), iK = Math.ceil(iK), AK = Math.ceil(AK), XK = Math.ceil(XK), VK = Math.ceil(VK);
              const aK = KK > 1 ? li(wK / KK, 0, 1, ZX) : 1,
                rK = KK > 1 ? li(iK / KK, 0, 1, ZX) : 1,
                QK = AK > 1 ? li(XK / AK, 0, 1, ZX) : 1,
                WK = AK > 1 ? li(VK / AK, 0, 1, ZX) : 1;
              pK = SX(pK, {
                $prev_pageview_last_scroll: wK,
                $prev_pageview_last_scroll_percentage: aK,
                $prev_pageview_max_scroll: iK,
                $prev_pageview_max_scroll_percentage: rK,
                $prev_pageview_last_content: XK,
                $prev_pageview_last_content_percentage: QK,
                $prev_pageview_max_content: VK,
                $prev_pageview_max_content_percentage: WK
              })
            }
          }
          return iK.pathname && (pK.$prev_pageview_pathname = iK.pathname), iK.timestamp && (pK.$prev_pageview_duration = (KK.getTime() - iK.timestamp.getTime()) / 1e3), pK
        }
      };
    const Jr = ["flags", "surveys"],
      Mr = {
        [gK]: {
          exposure: "hidden"
        },
        [hK]: {
          exposure: "hidden"
        },
        [NK]: {
          exposure: "hidden"
        },
        [MK]: {
          exposure: "hidden"
        },
        [CK]: {
          exposure: "hidden"
        },
        [JK]: {
          exposure: "hidden"
        },
        [OK]: {
          exposure: "event"
        },
        [dK]: {
          exposure: "hidden"
        },
        [yK]: {
          exposure: "hidden"
        },
        [fK]: {
          exposure: "event"
        },
        [eK]: {
          exposure: "hidden"
        },
        [oK]: {
          exposure: "event"
        },
        [FK]: {
          exposure: "event"
        },
        [ZK]: {
          exposure: "event"
        },
        [xK]: {
          exposure: "hidden"
        },
        [zK]: {
          exposure: "event"
        },
        [SK]: {
          exposure: "hidden"
        },
        [mK]: {
          exposure: "hidden"
        },
        [nK]: {
          exposure: "hidden"
        },
        [BK]: {
          exposure: "event"
        },
        [TK]: {
          exposure: "event",
          shouldSkipFromEventProperties: KK => Ci(KK)
        },
        [Kw]: {
          exposure: "event"
        },
        [ww]: {
          exposure: "event"
        },
        [iw]: {
          exposure: "event"
        },
        [pw]: {
          exposure: "event"
        },
        [aw]: {
          exposure: "hidden"
        },
        [sK]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [VK]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [XK]: {
          exposure: "hidden"
        },
        [rK]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [PK]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [UK]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [vK]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [uK]: {
          exposure: "hidden"
        },
        [YK]: {
          exposure: "hidden"
        },
        [tK]: {
          exposure: "hidden"
        },
        [jK]: {
          exposure: "hidden"
        },
        [Xw]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Vw]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [rw]: {
          exposure: "event"
        },
        [Qw]: {
          exposure: "hidden"
        },
        [Ww]: {
          exposure: "hidden"
        },
        [Uw]: {
          exposure: "hidden"
        },
        [vw]: {
          exposure: "hidden"
        },
        [sw]: {
          exposure: "hidden"
        },
        [jw]: {
          exposure: "event"
        },
        [tw]: {
          exposure: "event"
        },
        [Rw]: {
          exposure: "event"
        },
        [Pw]: {
          exposure: "event"
        },
        [RK]: {
          exposure: "hidden"
        },
        [cK]: {
          exposure: "hidden"
        },
        [Aw]: {
          exposure: "event"
        },
        [QK]: {
          exposure: "hidden"
        },
        [WK]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [uw]: {
          exposure: "hidden"
        },
        [Yw]: {
          exposure: "hidden"
        },
        [qw]: {
          exposure: "hidden"
        },
        [gw]: {
          exposure: "hidden"
        },
        [Iw]: {
          exposure: "hidden"
        },
        [Lw]: {
          exposure: "hidden"
        },
        [Hw]: {
          exposure: "hidden"
        },
        [GK]: {
          exposure: "event"
        },
        [EK]: {
          exposure: "event"
        },
        [kK]: {
          exposure: "event"
        },
        [lK]: {
          exposure: "event"
        },
        [bw]: {
          exposure: "event"
        },
        [Cw]: {
          exposure: "event"
        },
        [Dw]: {
          exposure: "hidden"
        },
        [Jw]: {
          exposure: "hidden"
        },
        [Mw]: {
          exposure: "hidden"
        },
        [Ow]: {
          exposure: "hidden"
        },
        [dw]: {
          exposure: "hidden"
        },
        [fw]: {
          exposure: "hidden"
        },
        [ew]: {
          exposure: "hidden"
        },
        [ow]: {
          exposure: "hidden"
        },
        [Fw]: {
          exposure: "hidden"
        },
        [Zw]: {
          exposure: "event"
        }
      },
      Or = [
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
      dr = KK => {
        const wK = Mr[KK];
        if (wK) return wK;
        for (const [iK, pK] of Or)
          if (0 === KK.indexOf(iK)) return pK
      };

    function fr() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (pK) {
        return
      }
    }
    const er = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (pK) {
          return !1
        }
      },
      or = (KK, wK) => KK >= wK && er(),
      Fr = (KK, wK, iK, pK) => {
        if (0 === KK) {
          if (er()) {
            const KK = wK + 1;
            return KK === iK && pK(), KK
          }
          return wK
        }
        return 0
      },
      Zr = (KK, wK) => {
        try {
          let iK;
          return JSON.stringify(KK, ((KK, wK) => {
            var pK;
            return Fi(wK) ? (null !== (pK = iK) && void 0 !== pK || (iK = new WeakMap), iK.has(wK) || iK.set(wK, EX(wK)), iK.get(wK)) : "bigint" == typeof wK ? wK.toString() : wK
          }), wK)
        } catch (wK) {
          return ci(KK)
        }
      },
      xr = KK => {
        const wK = null == Ki ? void 0 : Ki.createElement("a");
        return Hi(wK) ? null : (wK.href = KK, wK)
      },
      yr = function(KK, wK) {
        const iK = ((KK.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let pK;
        for (let aK = 0; iK.length > aK; aK++) {
          const KK = iK[aK].split("=");
          if (KK[0] === wK) {
            pK = KK;
            break
          }
        }
        if (!qi(pK) || 2 > pK.length) return "";
        {
          let KK = pK[1];
          try {
            KK = decodeURIComponent(KK)
          } catch (wK) {
            ZX.error("Skipping decoding for malformed query param: " + KK)
          }
          return KK.replace(/\+/g, " ")
        }
      },
      zr = function(KK, wK, iK) {
        if (!KK || !wK || !wK.length) return KK;
        const pK = KK.split("#"),
          aK = pK[1],
          AK = (pK[0] || "").split("?"),
          XK = AK[1],
          VK = AK[0],
          rK = (XK || "").split("&"),
          QK = [];
        for (let UK = 0; rK.length > UK; UK++) {
          const KK = rK[UK].split("=");
          qi(KK) && (wK.includes(KK[0]) ? QK.push(KK[0] + "=" + iK) : QK.push(rK[UK]))
        }
        let WK = VK;
        return null != XK && (WK += "?" + QK.join("&")), null != aK && (WK += "#" + aK), WK
      },
      Sr = function(KK, wK) {
        const iK = KK.match(new RegExp(wK + "=([^&]*)"));
        return iK ? iK[1] : null
      },
      mr = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Tr = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...mr],
      Gr = "<masked>",
      Er = ["li_fat_id"];

    function kr(KK, wK, iK) {
      if (!Ki) return {};
      const pK = wK ? [...mr, ...iK || []] : [],
        aK = lr(zr(Ki.URL, pK, Gr), KK),
        AK = function() {
          const KK = {};
          return zX(Er, (function(wK) {
            const iK = KV(wK);
            KK[wK] = iK || null
          })), KK
        }();
      return SX(AK, aK)
    }

    function lr(KK, wK) {
      const iK = Tr.concat(wK || []),
        pK = {};
      return zX(iK, (function(wK) {
        const iK = yr(KK, wK);
        pK[wK] = iK || null
      })), pK
    }

    function nr(KK) {
      const wK = function(KK) {
          return KK ? 0 === KK.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === KK.search("https?://(.*)bing.com") ? "bing" : 0 === KK.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === KK.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(KK),
        iK = "yahoo" != wK ? "q" : "p",
        pK = {};
      if (!Ci(wK)) {
        pK.$search_engine = wK;
        const KK = Ki ? yr(Ki.referrer, iK) : "";
        KK.length && (pK.ph_keyword = KK)
      }
      return pK
    }

    function Br() {
      return navigator.language || navigator.userLanguage
    }

    function KQ() {
      const KK = Br();
      return "string" == typeof KK ? KK.split("-")[0] : void 0
    }
    const wQ = "$direct";

    function iQ() {
      return (null == Ki ? void 0 : Ki.referrer) || wQ
    }

    function pQ(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pK = KK ? [...mr, ...wK || []] : [],
        aK = iK ? ja(null == wi ? void 0 : wi.href) : null == wi ? void 0 : wi.href,
        AK = null == aK ? void 0 : aK.substring(0, 1e3);
      return {
        r: iQ().substring(0, 1e3),
        u: AK ? zr(AK, pK, Gr) : void 0
      }
    }

    function aQ(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var iK;
      const {
        r: pK,
        u: aK
      } = KK, AK = wK ? ja(aK) : aK, XK = {
        $referrer: pK,
        $referring_domain: null == pK ? void 0 : pK == wQ ? wQ : null === (iK = xr(pK)) || void 0 === iK ? void 0 : iK.host
      };
      if (AK) {
        XK.$current_url = AK;
        const KK = xr(AK);
        XK.$host = null == KK ? void 0 : KK.host, XK.$pathname = null == KK ? void 0 : KK.pathname;
        const wK = lr(AK);
        SX(XK, wK)
      }
      if (pK) {
        const KK = nr(pK);
        SX(XK, KK)
      }
      return XK
    }

    function AQ() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (pK) {
        return
      }
    }
    const XQ = {
        flags: WK,
        surveys: Vw
      },
      VQ = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      rQ = KK => `${KK}_cookie_identity_change_pending`,
      QQ = KK => {
        let wK = "",
          iK = 0;
        for (const pK of KK) {
          const KK = encodeURIComponent(JSON.stringify(pK).slice(1, -1)).length;
          if (iK + KK > 1e3) break;
          wK += pK, iK += KK
        }
        return wK
      },
      WQ = "main",
      UQ = [sK, VK, rK, PK, UK, WK, vK, tK],
      vQ = KK => -1 !== UQ.indexOf(KK),
      sQ = [CK, JK],
      jQ = KK => -1 !== sQ.indexOf(KK),
      tQ = (KK, wK) => {
        try {
          return JSON.stringify(KK) === JSON.stringify(wK)
        } catch (AK) {
          return KK === wK
        }
      },
      RQ = KK => {
        if (!KK) return {};
        const wK = JSON.parse(KK);
        return Ii(wK) ? wK : {}
      },
      cQ = (KK, wK) => {
        zX(KK, ((iK, pK) => {
          const aK = dr(pK);
          aK && "event" !== aK.exposure || {}.hasOwnProperty.call(wK, pK) || delete KK[pK]
        }))
      };
    var PQ = class {
      constructor(KK, wK) {
        let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !KK.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = KK, this._ownsSplitStorage = iK, this.props = {}, this._campaign_params_url = void 0, this._name = (KK => {
            let wK = "";
            return KK.token && (wK = KK.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), KK.persistence_name ? "ph_" + KK.persistence_name : "ph_" + wK + "_posthog"
          })(KK), this._disabled = KK.disable_persistence || !!wK, this.viK = this._buildStorage(KK), this._splitStorage = this._resolveSplitStorage(KK), this.load(pK), this._markLoadedCrossTabFeatureFlagChangesPending(), KK.debug && ZX.info("Persistence loaded", KK.persistence, ga({}, this.props)), this.update_config(KK, KK, wK), this.save(), lw) {
          const KK = () => this.flush();
          nX(lw, "beforeunload", KK, {
            capture: !1
          }), nX(lw, "pagehide", KK, {
            capture: !1
          }), this._onStorage = KK => {
            if (this._splitStorageEligible && (!KK.storageArea || KK.storageArea === (null == lw ? void 0 : lw.localStorage)) && KK.key)
              if (KK.key !== this._name) {
                if (this._splitStorage) {
                  const wK = Jr.find((wK => KK.key === this._groupEntryName(wK)));
                  wK && this._syncCrossTabFeatureFlagProperties(KK.key, wK)
                }
              } else this._syncCrossTabFeatureFlagProperties(KK.key, WQ)
          }, nX(lw, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(KK) {
        Object.entries(KK).forEach((KK => {
          let [wK, iK] = KK;
          const pK = this._pendingCrossTabFeatureFlagChanges.get(wK);
          if (!vQ(wK) || !0 === pK) return;
          if (!0 === iK) return void this._setCrossTabFeatureFlagChangesPending(wK, !0);
          const aK = new Set(pK || []);
          iK.forEach((KK => aK.add(KK))), aK.size && this._setCrossTabFeatureFlagChangesPending(wK, aK)
        }))
      }
      onCrossTabFeatureFlagChange(KK) {
        return this._crossTabFeatureFlagHandlers.add(KK), () => this._crossTabFeatureFlagHandlers.delete(KK)
      }
      destroy() {
        this._onStorage && lw && (lw.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(KK, wK) {
        let iK, pK, aK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (pK = sV._get(KK), Ci(pK)) {
            const KK = this._slotWriteState(wK);
            return KK.storageValue = null, wK !== WQ && (KK.persisted = !1), !1
          }
          iK = RQ(pK)
        } catch (KK) {
          return !1
        }
        const AK = wK === WQ ? iK : sV._parse(this._name);
        if (AK && this._hasCrossTabFeatureFlagIdentityMismatch(AK)) return !1;
        const XK = this._mergeCrossTabFeatureFlagProperties(iK, wK, aK);
        return wK === WQ && this._splitStorage && !tQ(this._partitionProps().main, iK) || this._rememberCrossTabStorageFingerprint(iK, wK, !0, pK), XK
      }
      _hasCrossTabFeatureFlagIdentityMismatch(KK) {
        const wK = this.props[IK],
          iK = KK[IK];
        return !Hi(wK) && !Hi(iK) && wK !== iK
      }
      _rememberCrossTabStorageFingerprint(KK, wK, iK, pK) {
        const aK = this._slotWriteState(wK);
        aK.storageValue = pK, wK !== WQ && (aK.persisted = iK);
        try {
          aK.fingerprint = this._entryFingerprint(KK, wK)
        } catch (KK) {
          aK.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(KK, wK, iK) {
        let pK = !1;
        return UQ.forEach((iK => {
          var aK;
          const AK = null === (aK = dr(iK)) || void 0 === aK ? void 0 : aK.storageGroup;
          if (wK === WQ && this._splitStorage && AK || wK !== WQ && AK !== wK) return;
          const XK = iK in KK,
            VK = this._mergePendingCrossTabFeatureFlagChanges(iK, XK ? KK[iK] : void 0),
            rK = this._pendingCrossTabFeatureFlagChanges.has(iK) ? iK in this.props : XK;
          rK === iK in this.props && tQ(VK, this.props[iK]) || (rK ? this._setProp(iK, VK, !1) : this._deleteProp(iK, !1), pK = !0)
        })), pK && iK && this._crossTabFeatureFlagHandlers.forEach((KK => KK())), pK
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const KK = sV._get(this._name),
            wK = this._slotWriteState(WQ);
          let iK, pK = !1,
            aK = !1;
          if (KK !== wK.storageValue)
            if (Ci(KK)) wK.storageValue = null;
            else {
              if (iK = RQ(KK), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(iK), this._crossTabFeatureFlagIdentityMismatch) return !1;
              aK = this._mergeCrossTabFeatureFlagProperties(iK, WQ, !1), !this._splitStorage || tQ(this._partitionProps().main, iK) ? this._rememberCrossTabStorageFingerprint(iK, WQ, !0, KK) : wK.storageValue = KK, pK = !0
            } return this._splitStorage && Jr.forEach((KK => {
            const wK = sV._get(this._groupEntryName(KK)),
              AK = this._slotWriteState(KK),
              XK = iK || {},
              VK = pK && UQ.some((wK => {
                var iK;
                return (null === (iK = dr(wK)) || void 0 === iK ? void 0 : iK.storageGroup) === KK && wK in XK
              }));
            if (wK === AK.storageValue && !VK) return;
            if (Ci(wK)) return AK.storageValue = null, AK.persisted = !1, void(VK && (aK = this._mergeCrossTabFeatureFlagProperties(XK, KK, !1) || aK));
            const rK = RQ(wK);
            aK = this._mergeCrossTabFeatureFlagProperties(rK, KK, !1) || aK, this._rememberCrossTabStorageFingerprint(rK, KK, !0, wK)
          })), aK
        } catch (pK) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(KK, wK) {
        this._pendingCrossTabFeatureFlagChanges.set(KK, wK);
        const iK = dr(KK);
        (null == iK ? void 0 : iK.volatile) || (this._slotWriteState((this._splitStorage ? null == iK ? void 0 : iK.storageGroup : void 0) || WQ).fingerprint = void 0, this._markGroupDirty(KK))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        UQ.forEach((KK => this._pendingCrossTabFeatureFlagChanges.set(KK, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const KK = sV._get(this._name),
            wK = RQ(KK);
          this._slotWriteState(WQ).storageValue = KK, UQ.forEach((KK => {
            var iK;
            const pK = this._splitStorage ? null === (iK = dr(KK)) || void 0 === iK ? void 0 : iK.storageGroup : void 0,
              aK = pK ? sV._get(this._groupEntryName(pK)) : null;
            if (pK) {
              const KK = this._slotWriteState(pK);
              KK.storageValue = aK, KK.persisted = !Ci(aK)
            }
            const AK = pK && !Ci(aK) ? RQ(aK) : wK;
            KK in this.props ? this._markPendingCrossTabFeatureFlagChanges(KK, AK[KK], this.props[KK]) : KK in AK && this._setCrossTabFeatureFlagChangesPending(KK, !0)
          }))
        } catch (pK) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(KK, wK) {
        const iK = this._pendingCrossTabFeatureFlagChanges.get(KK);
        if (!iK) return wK;
        if (!0 === iK) return this.props[KK];
        if ("$active_feature_flags" === KK) {
          const pK = new Set(qi(wK) ? wK : []),
            aK = new Set(qi(this.props[KK]) ? this.props[KK] : []);
          return iK.forEach((KK => aK.has(KK) ? pK.add(KK) : pK.delete(KK))), Array.from(pK)
        }
        const pK = Ii(wK) ? ga({}, wK) : {},
          aK = Ii(this.props[KK]) ? this.props[KK] : {};
        return iK.forEach((KK => {
          KK in aK ? pK[KK] = aK[KK] : delete pK[KK]
        })), pK
      }
      _markPendingCrossTabFeatureFlagChanges(KK, wK, iK) {
        if (!vQ(KK)) return;
        const pK = this._pendingCrossTabFeatureFlagChanges.get(KK);
        if (!0 === pK) return;
        let aK = wK;
        if (this._splitStorageEligible) try {
          var AK;
          const wK = this._splitStorage ? null === (AK = dr(KK)) || void 0 === AK ? void 0 : AK.storageGroup : void 0,
            iK = wK ? this._groupEntryName(wK) : this._name;
          aK = RQ(sV._get(iK))[KK]
        } catch (KK) {}
        const XK = new Set(pK || []);
        if ("$active_feature_flags" === KK) {
          if (!Hi(wK) && !qi(wK) || !Hi(aK) && !qi(aK) || !qi(iK)) return void this._setCrossTabFeatureFlagChangesPending(KK, !0);
          const pK = new Set(wK || []),
            AK = new Set(aK || []),
            VK = new Set(iK);
          new Set([...pK, ...VK]).forEach((KK => {
            pK.has(KK) !== VK.has(KK) && XK.add(KK)
          })), XK.forEach((KK => {
            AK.has(KK) === VK.has(KK) && XK.delete(KK)
          }))
        } else {
          if (!Ii(iK)) return void(tQ(aK, iK) ? this._pendingCrossTabFeatureFlagChanges.delete(KK) : this._setCrossTabFeatureFlagChangesPending(KK, !0));
          {
            if (!Hi(wK) && !Ii(wK) || Hi(wK) && Li(iK) && Hi(aK)) return void this._setCrossTabFeatureFlagChangesPending(KK, !0);
            const pK = Ii(wK) ? wK : {},
              AK = Ii(aK) ? aK : {};
            new Set([...Object.keys(pK), ...Object.keys(iK)]).forEach((KK => {
              KK in pK == KK in iK && tQ(pK[KK], iK[KK]) || XK.add(KK)
            })), XK.forEach((KK => {
              KK in AK == KK in iK && tQ(AK[KK], iK[KK]) && XK.delete(KK)
            }))
          }
        }
        XK.size ? this._setCrossTabFeatureFlagChangesPending(KK, XK) : this._pendingCrossTabFeatureFlagChanges.delete(KK)
      }
      _saveDebounceMs() {
        var KK;
        const wK = null === (KK = this._config) || void 0 === KK ? void 0 : KK.persistence_save_debounce_ms;
        return Ji(wK) && wK > 0 ? wK : 0
      }
      _rememberCurrentCookieProperties(KK) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (KK) try {
            const wK = uV(KK, this._config.cookie_persisted_properties || []),
              iK = qV(wK, this._config.cookie_persisted_properties || []),
              pK = JSON.stringify(wK) + "|" + JSON.stringify(iK),
              aK = UV._get(this._name) || void 0;
            aK && IV(this._name, aK) === pK && (this._lastSeenCookiePropertiesFingerprint = pK, this._lastSeenMainCookieValue = aK)
          } catch (KK) {} else try {
            const KK = UV._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = KK ? IV(this._name, KK) : void 0, this._lastSeenMainCookieValue = KK
          } catch (KK) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(KK) {
        let wK, iK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !iK || this._cookieSyncSuppressed || !KK.cookieWinsOnConflict || "localstorage+cookie" !== KK.persistence.toLowerCase()) return !1;
        try {
          wK = UV._get(this._name) || void 0
        } catch (KK) {}
        if (!wK || wK === this._lastSeenMainCookieValue) return !1;
        const pK = IV(this._name, wK);
        let aK;
        try {
          aK = PV(JSON.parse(wK))
        } catch (KK) {
          return !1
        }
        if ((UV._get(this._name) || void 0) !== wK) return !1;
        this._lastSeenCookiePropertiesFingerprint = pK, this._lastSeenMainCookieValue = wK;
        const AK = gV(this._name, wK),
          XK = [...tV, ...AK.properties],
          vK = {};
        if (Object.keys(aK).forEach((KK => {
            const wK = aK[KK];
            (Hi(wK) || Ci(wK) || "" === wK || "$user_state" === KK && "anonymous" !== wK && "identified" !== wK) && (vK[KK] = !0, delete aK[KK])
          })), Li(aK)) return !1;
        const cK = "distinct_id" in aK || "anonymous" === aK.$user_state || "identified" === aK.$user_state,
          uK = this.props,
          YK = uK[IK],
          qK = uK[uw],
          gK = SX({}, uK);
        [...tV, ...KK.cookie_persisted_properties || []].forEach((KK => {
          if (-1 !== XK.indexOf(KK) && !(KK in aK) && !vK[KK] && (cK || "distinct_id" !== KK && "$user_state" !== KK)) {
            const wK = gK[KK];
            (AK.isValid || -1 === tV.indexOf(KK) || !1 !== wK && 0 !== wK) && delete gK[KK]
          }
        })), this.props = SX(gK, aK), UQ.forEach((KK => {
          const wK = KK in this.props;
          KK in uK === wK && tQ(uK[KK], this.props[KK]) || (wK ? this._markPendingCrossTabFeatureFlagChanges(KK, uK[KK], this.props[KK]) : this._setCrossTabFeatureFlagChangesPending(KK, !0))
        })), !cK || "$user_state" in aK || "$user_state" in this.props || this._setProp(uw, yw);
        const LK = this.props[IK],
          HK = this.props[uw];
        return !cK || LK === YK && HK === qK || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, NV._set(rQ(this._name), !0), this._deleteProp(tK), this._deleteProp(VK), this._deleteProp(sK), this._deleteProp(rK), this._deleteProp(PK), this._deleteProp(UK), this._deleteProp(WK), this._deleteProp(QK), this._deleteProp(RK), "anonymous" !== HK || "identified" !== qK && "anonymous" !== aK.$user_state && (Hi(YK) || LK === YK) || (cQ(this.props, aK), this._deleteProp(jK)), "identified" === HK ? this.props.$user_id = LK : delete this.props.$user_id, this._deleteProp(hK)), !0
      }
      consumeCookieIdentityChange() {
        const KK = rQ(this._name),
          wK = this._cookieIdentityChangePending || !!NV._get(KK);
        return this._cookieIdentityChangePending = !1, wK && NV._remove(KK), wK
      }
      _beginCookieSyncSuppression() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !KK || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Hi(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[WQ], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          KK ? this._publishSuppressedCookieSnapshot() : Hi(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(KK) {
        -1 === VQ.indexOf(KK.persistence.toLowerCase()) && (ZX.critical("Unknown persistence type " + KK.persistence + "; falling back to localStorage+cookie"), KK.persistence = "localStorage+cookie");
        const wK = function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const pK = [...tV, ...KK];
          return ga(ga({}, sV), {}, {
            _parse(KK) {
              try {
                let AK, XK = {};
                try {
                  AK = UV._get(KK) || void 0, XK = AK ? PV(JSON.parse(AK)) : {}
                } catch (KK) {}
                const VK = JSON.parse(sV._get(KK) || "{}");
                let rK;
                if (wK) {
                  const wK = gV(KK, AK),
                    iK = [...tV, ...wK.properties],
                    QK = {};
                  Object.keys(XK).forEach((KK => {
                    const wK = XK[KK];
                    Ci(wK) || "" === wK || "$user_state" === KK && "anonymous" !== wK && "identified" !== wK || (QK[KK] = wK)
                  }));
                  const WK = "distinct_id" in QK || "anonymous" === QK.$user_state || "identified" === QK.$user_state;
                  if (Object.keys(QK).length > 0) {
                    var aK;
                    const KK = VK[IK],
                      AK = null !== (aK = VK.$user_state) && void 0 !== aK ? aK : yw;
                    pK.forEach((KK => {
                      if (-1 !== iK.indexOf(KK) && !(KK in XK) && (WK || "distinct_id" !== KK && "$user_state" !== KK)) {
                        const iK = VK[KK];
                        (wK.isValid || -1 === tV.indexOf(KK) || !1 !== iK && 0 !== iK) && delete VK[KK]
                      }
                    })), !WK || "$user_state" in XK || "$user_state" in VK || (VK[uw] = yw), !WK || ("distinct_id" in QK ? QK[IK] : VK[IK]) === KK && ("$user_state" in QK ? QK[uw] : VK[uw]) === AK || (jV.forEach((KK => delete VK[KK])), "identified" === QK.$user_state && "distinct_id" in QK ? VK.$user_id = QK[IK] : delete VK.$user_id, "identified" !== QK.$user_state && (delete VK[Aw], delete VK[jK]), delete VK.__alias)
                  }
                  rK = SX(VK, QK)
                } else rK = SX(XK, VK);
                return iK() || sV._set(KK, rK), rK
              } catch (KK) {}
              return null
            },
            _set(iK, pK, aK, AK, XK, VK) {
              const rK = sV._set(iK, pK, void 0, void 0, VK);
              try {
                const QK = uV(pK, KK);
                if (Object.keys(QK).length) {
                  if (wK) {
                    const wK = RV(iK),
                      WK = qV(QK, KK);
                    if (UV._set(wK, WK, aK, AK, XK, VK), UV._get(wK) !== JSON.stringify(WK)) {
                      UV._remove(wK, AK);
                      const KK = uV(pK);
                      return UV._set(iK, KK, aK, AK, XK, VK), rK
                    }
                  }
                  UV._set(iK, QK, aK, AK, XK, VK)
                }
              } catch (KK) {
                sV._error(KK)
              }
              return rK
            },
            _remove(KK, wK) {
              try {
                null == lw || lw.localStorage.removeItem(KK), UV._remove(KK, wK), UV._remove(RV(KK), wK)
              } catch (KK) {
                sV._error(KK)
              }
            }
          })
        }(KK.cookie_persisted_properties || [], KK.cookieWinsOnConflict, (() => !!this._disabled));
        let iK, pK = !1,
          aK = !1;
        const AK = KK.persistence.toLowerCase();
        return "localstorage" === AK && sV._is_supported() ? (iK = sV, aK = !0) : "localstorage+cookie" === AK && wK._is_supported() ? (iK = wK, aK = !0, pK = !0) : "sessionstorage" === AK && NV._is_supported() ? iK = NV : "memory" === AK ? iK = HV : "cookie" === AK && UV._is_supported() ? (iK = UV, pK = !0) : wK._is_supported() ? (iK = wK, aK = !0, pK = !0) : UV._is_supported() ? (iK = UV, pK = !0) : iK = HV, this._splitStorageEligible = aK, this._storesIdentityInCookie = pK, iK
      }
      _groupEntryName(KK) {
        return `${this._name}__${KK}`
      }
      _resolveSplitStorage(KK) {
        return this._splitStorageEligible && !!KK.split_storage
      }
      properties() {
        const KK = {};
        return zX(this.props, ((wK, iK) => {
          const pK = dr(iK);
          if (!pK || "event" === pK.exposure) {
            var aK;
            if (null == pK || null === (aK = pK.shouldSkipFromEventProperties) || void 0 === aK ? void 0 : aK.call(pK, wK)) return;
            KK[iK] = wK
          }
        })), KK
      }
      load() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !KK) return;
        const wK = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          iK = wK ? sV._parse(this._name) : null;
        let pK = {};
        if (wK) try {
          pK = PV(UV._parse(this._name)), zX(pK, ((KK, wK) => {
            (Hi(KK) || Ci(KK) || "" === KK) && delete pK[wK]
          }))
        } catch (KK) {}
        const aK = this.viK._parse(this._name);
        if (aK && (this.props = SX({}, aK)), this._splitStorage && this._loadGroupEntries(), wK && aK) {
          var AK, XK;
          const KK = null == iK ? void 0 : iK[IK],
            wK = null !== (AK = null == iK ? void 0 : iK.$user_state) && void 0 !== AK ? AK : yw,
            VK = aK[IK],
            rK = null !== (XK = aK.$user_state) && void 0 !== XK ? XK : yw;
          if (VK !== KK || rK !== wK) {
            this._cookieIdentityChangePending = !0, this._disabled || NV._set(rQ(this._name), !0);
            const iK = SX({}, this.props);
            jV.forEach((KK => delete iK[KK])), "anonymous" !== rK || "identified" !== wK && "anonymous" !== pK.$user_state && (Hi(KK) || VK === KK) || (cQ(iK, pK), delete iK[jK]), this.props = iK;
            const aK = new Set;
            jV.forEach((KK => {
              var wK;
              const iK = null === (wK = dr(KK)) || void 0 === wK ? void 0 : wK.storageGroup;
              iK && aK.add(iK)
            })), aK.forEach((KK => {
              if (this._disabled) return;
              const wK = {};
              zX(this.props, ((iK, pK) => {
                var aK;
                (null === (aK = dr(pK)) || void 0 === aK ? void 0 : aK.storageGroup) === KK && (wK[pK] = iK)
              })), Li(wK) ? (sV._remove(this._groupEntryName(KK)), this._slotState[KK] = {}) : sV._set(this._groupEntryName(KK), wK) && (this._slotState[KK] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(wK, KK)
              })
            }))
          }
        }
        NV._get(rQ(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const KK of Jr) {
          const wK = sV._parse(this._groupEntryName(KK));
          if (wK && !Li(wK)) {
            const iK = this._slotWriteState(KK);
            iK.persisted = !0, this._mainCarriesGroupKey(KK) || (iK.fingerprint = this._entryFingerprint(wK, KK)), this._groupEntryIsStale(KK, wK) || SX(this.props, wK)
          }
        }
      }
      _mainCarriesGroupKey(KK) {
        return Object.keys(this.props).some((wK => {
          var iK;
          return (null === (iK = dr(wK)) || void 0 === iK ? void 0 : iK.storageGroup) === KK
        }))
      }
      _groupEntryIsStale(KK, wK) {
        const iK = XQ[KK];
        if (!iK) return !1;
        const pK = wK[iK],
          aK = this.props[iK];
        return Ji(pK) && Ji(aK) && aK > pK
      }
      refreshKey(KK) {
        var wK;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(KK)) return;
        const iK = this._splitStorage ? null === (wK = dr(KK)) || void 0 === wK ? void 0 : wK.storageGroup : void 0,
          pK = iK ? sV._parse(this._groupEntryName(iK)) : this.viK._parse(this._name);
        if (pK && KK in pK) this._setProp(KK, pK[KK], !1);
        else {
          if (iK) {
            const wK = this.viK._parse(this._name);
            if (wK && KK in wK) return void this._setProp(KK, wK[KK], !1)
          }
          this._deleteProp(KK, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const KK = this._saveDebounceMs();
        KK > 0 ? Hi(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), KK)) : this._writeNow()
      }
      flush() {
        Hi(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !KK) return;
        KK || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || sQ.forEach((KK => this.refreshKey(KK))));
        const wK = !KK && !this._storageMigrationInProgress;
        wK || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const iK = !!wK && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && ZX.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(iK && this._crossTabFeatureFlagHandlers.forEach((KK => KK())));
        const pK = this._writeEntry(this.viK, this._name, this.props, WQ);
        "written" === pK && this._rememberCurrentCookieProperties(this.props), "failed" !== pK && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), iK && this._crossTabFeatureFlagHandlers.forEach((KK => KK()))
      }
      _writeNowSplit() {
        const {
          main: KK,
          groups: wK
        } = this._partitionProps(), iK = this._writeEntry(this.viK, this._name, KK, WQ);
        "written" === iK && this._rememberCurrentCookieProperties(KK), "failed" !== iK && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), UQ.forEach((KK => {
          var wK;
          (null === (wK = dr(KK)) || void 0 === wK ? void 0 : wK.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(KK)
        })));
        for (const aK of Jr) {
          var pK;
          const KK = wK[aK];
          if (Li(KK) && !(null === (pK = this._slotState[aK]) || void 0 === pK ? void 0 : pK.persisted)) {
            UQ.forEach((KK => {
              var wK;
              (null === (wK = dr(KK)) || void 0 === wK ? void 0 : wK.storageGroup) === aK && this._pendingCrossTabFeatureFlagChanges.delete(KK)
            }));
            continue
          }
          const iK = this._writeEntry(sV, this._groupEntryName(aK), KK, aK);
          "failed" !== iK && UQ.forEach((KK => {
            const wK = dr(KK);
            (null == wK ? void 0 : wK.storageGroup) !== aK || "written" !== iK && wK.volatile || this._pendingCrossTabFeatureFlagChanges.delete(KK)
          }))
        }
      }
      _partitionProps() {
        const KK = {},
          wK = {
            flags: {},
            surveys: {}
          };
        return zX(this.props, ((iK, pK) => {
          var aK;
          const AK = null === (aK = dr(pK)) || void 0 === aK ? void 0 : aK.storageGroup;
          AK ? wK[AK][pK] = iK : KK[pK] = iK
        })), {
          main: KK,
          groups: wK
        }
      }
      _entryFingerprint(KK, wK) {
        if (wK === WQ) return JSON.stringify(KK) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const iK = {};
        return zX(KK, ((KK, wK) => {
          var pK;
          iK[wK] = (null === (pK = dr(wK)) || void 0 === pK ? void 0 : pK.volatile) ? "__volatile__" : KK
        })), JSON.stringify(iK)
      }
      _writeEntry(KK, wK, iK, pK) {
        const aK = this._slotWriteState(pK);
        if (pK !== WQ && !aK.mD && !Hi(aK.fingerprint)) return "skipped";
        let AK;
        try {
          if (AK = this._entryFingerprint(iK, pK), AK === aK.fingerprint) return aK.mD = !1, "skipped"
        } catch (KK) {
          AK = void 0
        }
        return KK._set(wK, iK, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (aK.mD = !1, pK !== WQ && (aK.persisted = !0), Hi(AK) || (aK.fingerprint = AK), this._splitStorageEligible && (aK.storageValue = sV._get(wK)), "written") : (this._config.debug && ZX.warn(`failed to persist storage entry "${wK}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: KK = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Hi(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.viK._remove(this._name, !1), this.viK._remove(this._name, !0), !KK && this._ownsSplitStorage)
          for (const wK of Jr) sV._remove(this._groupEntryName(wK));
        KK ? delete this._slotState[WQ] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(KK, wK, iK) {
        if (Ii(KK)) {
          this.syncCookieProperties(), Hi(wK) && (wK = "None"), this._expire_days = Hi(iK) ? this._default_expiry : iK;
          let pK = !1;
          if (zX(KK, ((KK, iK) => {
              this.props.hasOwnProperty(iK) && this.props[iK] !== wK || (this._setProp(iK, KK), pK = !0)
            })), pK) return this.save(), !0
        }
        return !1
      }
      register(KK, wK) {
        if (Ii(KK)) {
          this.syncCookieProperties(), this._expire_days = Hi(wK) ? this._default_expiry : wK;
          let iK = !1;
          if (zX(KK, ((wK, pK) => {
              KK.hasOwnProperty(pK) && (this.props[pK] !== wK || Ii(wK) || qi(wK)) && (this._setProp(pK, wK), iK = !0)
            })), iK) return this.save(), !0
        }
        return !1
      }
      unregister(KK) {
        this.syncCookieProperties();
        const wK = "string" == typeof KK ? [KK] : KK;
        let iK = !1;
        for (const pK of wK) pK in this.props && (this._deleteProp(pK), iK = !0);
        iK && this.save()
      }
      update_campaign_params() {
        const KK = null == Ki ? void 0 : Ki.URL;
        if (KK === this._campaign_params_url) return;
        const wK = kr(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          iK = !Li(GX(wK));
        return iK && this.register(wK), this._campaign_params_url = KK, iK ? wK : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const KK = null == Ki ? void 0 : Ki.referrer;
          return KK ? nr(KK) : {}
        }())
      }
      update_referrer_info() {
        var KK;
        this.register_once({
          $referrer: iQ(),
          $referring_domain: (null == Ki ? void 0 : Ki.referrer) && (null === (KK = xr(Ki.referrer)) || void 0 === KK ? void 0 : KK.host) || wQ
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const KK = pQ(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Lw]: this._storesIdentityInCookie ? {
            r: QQ(KK.r),
            u: KK.u ? QQ(KK.u) : void 0
          } : KK
        }, void 0)
      }
      get_initial_props() {
        const KK = {};
        zX([Iw, gw], (wK => {
          const iK = this.props[wK];
          iK && zX(iK, (function(wK, iK) {
            KK["$initial_" + Ri(iK)] = wK
          }))
        }));
        const wK = this.props[Lw];
        if (wK) {
          const iK = function(KK) {
            const wK = aQ(KK, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              iK = {};
            return zX(wK, (function(KK, wK) {
              iK[`$initial_${Ri(wK)}`] = KK
            })), iK
          }(wK, this._config.disable_capture_url_hashes);
          SX(KK, iK)
        }
        return KK
      }
      safe_merge(KK) {
        return zX(this.props, (function(wK, iK) {
          iK in KK || (KK[iK] = wK)
        })), KK
      }
      update_config(KK, wK, iK) {
        const pK = KK.persistence !== wK.persistence,
          aK = !((KK, wK) => {
            if (KK.length !== wK.length) return !1;
            const iK = [...KK].sort(),
              pK = [...wK].sort();
            return iK.every(((KK, wK) => KK === pK[wK]))
          })(KK.cookie_persisted_properties || [], wK.cookie_persisted_properties || []),
          AK = pK || aK,
          XK = KK.cookieWinsOnConflict !== wK.cookieWinsOnConflict,
          VK = KK.disable_persistence || !!iK,
          rK = !!this._disabled && !VK;
        VK || this._syncCookieProperties(wK, rK), this._config = KK, !VK && (pK || aK || XK) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(ga(ga({}, KK), {}, {
          cookie_persisted_properties: wK.cookie_persisted_properties
        }), rK));
        const QK = AK || XK ? this._buildStorage(KK) : this.viK;
        this._truncateExistingPersonInfoForCookie();
        const WK = this._resolveSplitStorage(KK),
          UK = AK || WK !== this._splitStorage,
          vK = !VK && (UK || KK.cross_subdomain_cookie !== this._cross_subdomain || KK.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(rK);
        this._storageMigrationInProgress = UK;
        try {
          if (this._default_expiry = this._expire_days = KK.cookie_expiration, this.set_disabled(VK), this.set_cross_subdomain(KK.cross_subdomain_cookie), this.set_secure(KK.secure_cookie), UK) {
            const KK = this.props;
            this.clear(), this.viK = QK, this._splitStorage = WK, this.props = KK, this.save()
          } else XK && (this.viK = QK, VK || (delete this._slotState[WQ], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, vK && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const KK = this.props[Lw];
        if (!this._storesIdentityInCookie || !Ii(KK) || "string" != typeof KK.r) return;
        const wK = QQ(KK.r),
          iK = "string" == typeof KK.u ? QQ(KK.u) : KK.u;
        wK === KK.r && iK === KK.u || this._setProp(Lw, ga(ga({}, KK), {}, {
          r: wK,
          u: iK
        }))
      }
      set_disabled(KK) {
        this._disabled = KK, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(KK) {
        KK !== this._cross_subdomain && (this._cross_subdomain = KK, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(KK) {
        KK !== this._secure && (this._secure = KK, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(KK, wK) {
        const iK = this.props.__timers || {};
        iK[KK] = wK, this._setProp(MK, iK), this.save()
      }
      remove_event_timer(KK) {
        const wK = this.props.__timers || {},
          iK = wK[KK];
        return Hi(iK) || (delete wK[KK], this._setProp(MK, wK), this.save()), iK
      }
      get_property(KK) {
        return this.props[KK]
      }
      set_property(KK, wK) {
        this._setProp(KK, wK), this.save()
      }
      _setProp(KK, wK) {
        let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var pK;
        const aK = this.props[KK];
        this.props[KK] = wK, iK && ("distinct_id" !== KK && "$user_state" !== KK || aK === wK || (this._localIdentityChangePending = !0), jQ(KK) && !tQ(aK, wK) && this._metaIdentifierChangePending.add(KK), this._markPendingCrossTabFeatureFlagChanges(KK, aK, wK), (null === (pK = dr(KK)) || void 0 === pK ? void 0 : pK.volatile) || this._markGroupDirty(KK))
      }
      _deleteProp(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[KK], wK && (vQ(KK) && this._setCrossTabFeatureFlagChangesPending(KK, !0), jQ(KK) && this._metaIdentifierChangePending.add(KK), this._markGroupDirty(KK))
      }
      _markGroupDirty(KK) {
        var wK;
        const iK = null === (wK = dr(KK)) || void 0 === wK ? void 0 : wK.storageGroup;
        iK && (this._slotWriteState(iK).mD = !0)
      }
      _slotWriteState(KK) {
        return this._slotState[KK] || (this._slotState[KK] = {})
      }
    };
    const uQ = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      YQ = "events",
      qQ = "cancelEvents",
      gQ = "popover",
      IQ = "api",
      LQ = "widget",
      HQ = "survey shown",
      hQ = "survey dismissed",
      NQ = "survey sent",
      bQ = "$survey_id",
      CQ = "$survey_iteration",
      DQ = "$survey_last_seen_date",
      JQ = "popover",
      MQ = "inline";

    function OQ(KK) {
      let wK = !0;
      return {
        dispose() {
          if (wK) {
            wK = !1;
            const iK = KK();
            iK && gi(iK.then) && iK.then(void 0, (() => {}))
          }
        }
      }
    }
    const dQ = "product tour shown",
      fQ = "$product_tour_last_seen_date",
      eQ = "$product_tour_type",
      oQ = xX("[RateLimiter]");
    var FQ = class {
      constructor(KK) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = KK => {
          const wK = KK.text;
          if (wK && wK.length) try {
            (JSON.parse(wK).quota_limited || []).forEach((KK => {
              oQ.info(`${KK||"events"} is quota limited.`), this.serverLimits[KK] = (new Date).getTime() + 6e4
            }))
          } catch (KK) {
            return void oQ.warn(`could not rate limit - continuing. Error: "${null==KK?void 0:KK.message}"`, {
              text: wK
            })
          }
        }, this.instance = KK, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var KK;
        return (null === (KK = this.instance.config.rate_limiting) || void 0 === KK ? void 0 : KK.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var KK;
        return Math.max((null === (KK = this.instance.config.rate_limiting) || void 0 === KK ? void 0 : KK.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var wK, iK, pK;
        const {
          captureEventsBurstLimit: aK,
          captureEventsPerSecond: AK
        } = this, XK = (new Date).getTime(), VK = null !== (wK = null === (iK = this.instance.persistence) || void 0 === iK ? void 0 : iK.get_property("$capture_rate_limit")) && void 0 !== wK ? wK : {
          tokens: aK,
          last: XK
        };
        VK.tokens += (XK - VK.last) / 1e3 * AK, VK.last = XK, VK.tokens > aK && (VK.tokens = aK);
        const rK = 1 > VK.tokens;
        if (rK || KK || (VK.tokens = Math.max(0, VK.tokens - 1)), rK && !KK) {
          const KK = (Ji(VK.dropped) ? VK.dropped : 0) + 1;
          VK.dropped = KK, !this.lastEventRateLimited && this._captureWarning(KK) && (VK.dropped = 0)
        }
        return this.lastEventRateLimited = rK, null === (pK = this.instance.persistence) || void 0 === pK || pK.set_property("$capture_rate_limit", VK), {
          isRateLimited: rK,
          remainingTokens: VK.tokens
        }
      }
      _isPropertyAllowed(KK) {
        const wK = this.instance.config.property_denylist;
        return !qi(wK) || !wK.includes(KK)
      }
      _triggeringPage() {
        var KK;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == wi ? void 0 : wi.pathname)) return `${null!==(KK=wi.origin)&&void 0!==KK?KK:""}${wi.pathname}`
      }
      _captureWarning(KK) {
        var wK, iK;
        const {
          captureEventsBurstLimit: pK,
          captureEventsPerSecond: aK
        } = this, AK = this._triggeringPage(), XK = this._isPropertyAllowed("$session_id") ? null === (wK = (iK = this.instance).get_session_id) || void 0 === wK ? void 0 : wK.call(iK) : void 0, VK = [`${KK} event(s) dropped since the last warning`, AK ? `triggered on ${AK}` : void 0, XK ? `session ${XK}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${VK}. Config is set to ${aK} events per second and ${pK} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(KK) {
        const wK = this.serverLimits[KK || "events"] || !1;
        return !1 !== wK && (new Date).getTime() < wK
      }
    };
    const ZQ = xX("[RemoteConfig]");
    var xQ = class {
      constructor(KK) {
        this._instance = KK
      }
      get remoteConfig() {
        var KK;
        return null === (KK = Qi._POSTHOG_REMOTE_CONFIG) || void 0 === KK || null === (KK = KK[this._instance.config.token]) || void 0 === KK ? void 0 : KK.config
      }
      _loadRemoteConfigJs(KK) {
        var wK, iK, pK;
        (null === (wK = Qi.__PosthogExtensions__) || void 0 === wK ? void 0 : wK.loadExternalDependency) ? null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (pK = iK.loadExternalDependency) || void 0 === pK || pK.call(iK, this._instance, "remote-config", (() => KK(this.remoteConfig))): KK()
      }
      _loadRemoteConfigJSON(KK) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: KK
        })
      }
      load() {
        try {
          if (this.remoteConfig) return ZQ.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void ZQ.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((KK => {
            if (!KK) return ZQ.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((KK => {
              this._onRemoteConfig(KK.json, KK)
            }));
            this._onRemoteConfig(KK)
          }))
        } catch (pK) {
          ZQ.error("Error loading remote config", pK), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(KK, wK) {
        !KK && wK && (0 === wK.statusCode ? wK.error || ZQ.warn("Failed to fetch remote config from PostHog.") : ZQ.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(KK ? {
            ok: !0,
            config: KK
          } : {
            ok: !1
          })
        } catch (KK) {
          ZQ.error("Error applying remote config", KK)
        }
        if (!1 !== (null == KK ? void 0 : KK.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var iK;
          null === (iK = this._instance.featureFlags) || void 0 === iK || iK.ensureFlagsLoaded()
        } catch (KK) {
          ZQ.error("Error loading feature flags", KK)
        }
      }
    };
    var yQ = Uint8Array,
      zQ = Uint16Array,
      SQ = Uint32Array,
      mQ = new yQ([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      TQ = new yQ([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      GQ = new yQ([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      EQ = function(KK, wK) {
        for (var iK = new zQ(31), pK = 0; 31 > pK; ++pK) iK[pK] = wK += 1 << KK[pK - 1];
        var aK = new SQ(iK[30]);
        for (pK = 1; 30 > pK; ++pK)
          for (var AK = iK[pK]; iK[pK + 1] > AK; ++AK) aK[AK] = AK - iK[pK] << 5 | pK;
        return [iK, aK]
      },
      kQ = EQ(mQ, 2),
      lQ = kQ[1];
    kQ[0][28] = 258, lQ[258] = 28;
    for (var nQ = EQ(TQ, 0)[1], BQ = new zQ(32768), KW = 0; 32768 > KW; ++KW) {
      var wW = (43690 & KW) >>> 1 | (21845 & KW) << 1;
      BQ[KW] = ((65280 & (wW = (61680 & (wW = (52428 & wW) >>> 2 | (13107 & wW) << 2)) >>> 4 | (3855 & wW) << 4)) >>> 8 | (255 & wW) << 8) >>> 1
    }
    var iW = function(KK, wK, iK) {
        for (var pK = KK.length, aK = 0, AK = new zQ(wK); pK > aK; ++aK) ++AK[KK[aK] - 1];
        var XK, VK = new zQ(wK);
        for (aK = 0; wK > aK; ++aK) VK[aK] = VK[aK - 1] + AK[aK - 1] << 1;
        if (iK) {
          XK = new zQ(1 << wK);
          var rK = 15 - wK;
          for (aK = 0; pK > aK; ++aK)
            if (KK[aK])
              for (var QK = aK << 4 | KK[aK], WK = wK - KK[aK], UK = VK[KK[aK] - 1]++ << WK, vK = UK | (1 << WK) - 1; vK >= UK; ++UK) XK[BQ[UK] >>> rK] = QK
        } else
          for (XK = new zQ(pK), aK = 0; pK > aK; ++aK) XK[aK] = BQ[VK[KK[aK] - 1]++] >>> 15 - KK[aK];
        return XK
      },
      pW = new yQ(288);
    for (KW = 0; 144 > KW; ++KW) pW[KW] = 8;
    for (KW = 144; 256 > KW; ++KW) pW[KW] = 9;
    for (KW = 256; 280 > KW; ++KW) pW[KW] = 7;
    for (KW = 280; 288 > KW; ++KW) pW[KW] = 8;
    var aW = new yQ(32);
    for (KW = 0; 32 > KW; ++KW) aW[KW] = 5;
    var AW = iW(pW, 9, 0),
      XW = iW(aW, 5, 0),
      VW = function(KK) {
        return (KK / 8 | 0) + (7 & KK && 1)
      },
      rW = function(KK, wK, iK) {
        (null == wK || 0 > wK) && (wK = 0), (null == iK || iK > KK.length) && (iK = KK.length);
        var pK = new(KK instanceof zQ ? zQ : KK instanceof SQ ? SQ : yQ)(iK - wK);
        return pK.set(KK.subarray(wK, iK)), pK
      },
      QW = function(KK, wK, iK) {
        var pK = wK / 8 | 0;
        KK[pK] |= iK <<= 7 & wK, KK[pK + 1] |= iK >>> 8
      },
      WW = function(KK, wK, iK) {
        var pK = wK / 8 | 0;
        KK[pK] |= iK <<= 7 & wK, KK[pK + 1] |= iK >>> 8, KK[pK + 2] |= iK >>> 16
      },
      UW = function(KK, wK) {
        for (var iK = [], pK = 0; KK.length > pK; ++pK) KK[pK] && iK.push({
          s: pK,
          f: KK[pK]
        });
        var aK = iK.length,
          AK = iK.slice();
        if (!aK) return [new yQ(0), 0];
        if (1 == aK) {
          var XK = new yQ(iK[0].s + 1);
          return XK[iK[0].s] = 1, [XK, 1]
        }
        iK.sort((function(KK, wK) {
          return KK.f - wK.f
        })), iK.push({
          s: -1,
          f: 25001
        });
        var VK = iK[0],
          rK = iK[1],
          QK = 0,
          WK = 1,
          UK = 2;
        for (iK[0] = {
            s: -1,
            f: VK.f + rK.f,
            l: VK,
            r: rK
          }; WK != aK - 1;) VK = iK[iK[UK].f > iK[QK].f ? QK++ : UK++], rK = iK[QK != WK && iK[UK].f > iK[QK].f ? QK++ : UK++], iK[WK++] = {
          s: -1,
          f: VK.f + rK.f,
          l: VK,
          r: rK
        };
        var vK = AK[0].s;
        for (pK = 1; aK > pK; ++pK) AK[pK].s > vK && (vK = AK[pK].s);
        var sK = new zQ(vK + 1),
          jK = vW(iK[WK - 1], sK, 0);
        if (jK > wK) {
          pK = 0;
          var tK = 0,
            RK = jK - wK,
            cK = 1 << RK;
          for (AK.sort((function(KK, wK) {
              return sK[wK.s] - sK[KK.s] || KK.f - wK.f
            })); aK > pK; ++pK) {
            var PK = AK[pK].s;
            if (wK >= sK[PK]) break;
            tK += cK - (1 << jK - sK[PK]), sK[PK] = wK
          }
          for (tK >>>= RK; tK > 0;) {
            var uK = AK[pK].s;
            wK > sK[uK] ? tK -= 1 << wK - sK[uK]++ - 1 : ++pK
          }
          for (; pK >= 0 && tK; --pK) {
            var YK = AK[pK].s;
            sK[YK] == wK && (--sK[YK], ++tK)
          }
          jK = wK
        }
        return [new yQ(sK), jK]
      },
      vW = function(KK, wK, iK) {
        return -1 == KK.s ? Math.max(vW(KK.l, wK, iK + 1), vW(KK.r, wK, iK + 1)) : wK[KK.s] = iK
      },
      sW = function(KK) {
        for (var wK = KK.length; wK && !KK[--wK];);
        for (var iK = new zQ(++wK), pK = 0, aK = KK[0], AK = 1, XK = function(KK) {
            iK[pK++] = KK
          }, VK = 1; wK >= VK; ++VK)
          if (KK[VK] == aK && VK != wK) ++AK;
          else {
            if (!aK && AK > 2) {
              for (; AK > 138; AK -= 138) XK(32754);
              AK > 2 && (XK(AK > 10 ? AK - 11 << 5 | 28690 : AK - 3 << 5 | 12305), AK = 0)
            } else if (AK > 3) {
              for (XK(aK), --AK; AK > 6; AK -= 6) XK(8304);
              AK > 2 && (XK(AK - 3 << 5 | 8208), AK = 0)
            }
            for (; AK--;) XK(aK);
            AK = 1, aK = KK[VK]
          } return [iK.subarray(0, pK), wK]
      },
      jW = function(KK, wK) {
        for (var iK = 0, pK = 0; wK.length > pK; ++pK) iK += KK[pK] * wK[pK];
        return iK
      },
      tW = function(KK, wK, iK) {
        var pK = iK.length,
          aK = VW(wK + 2);
        KK[aK] = 255 & pK, KK[aK + 1] = pK >>> 8, KK[aK + 2] = 255 ^ KK[aK], KK[aK + 3] = 255 ^ KK[aK + 1];
        for (var AK = 0; pK > AK; ++AK) KK[aK + AK + 4] = iK[AK];
        return 8 * (aK + 4 + pK)
      },
      RW = function(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK) {
        QW(wK, WK++, iK), ++aK[256];
        for (var UK = UW(aK, 15), vK = UK[0], sK = UK[1], jK = UW(AK, 15), tK = jK[0], RK = jK[1], cK = sW(vK), PK = cK[0], uK = cK[1], YK = sW(tK), qK = YK[0], gK = YK[1], IK = new zQ(19), LK = 0; PK.length > LK; ++LK) IK[31 & PK[LK]]++;
        for (LK = 0; qK.length > LK; ++LK) IK[31 & qK[LK]]++;
        for (var HK = UW(IK, 7), hK = HK[0], NK = HK[1], bK = 19; bK > 4 && !hK[GQ[bK - 1]]; --bK);
        var CK, DK, JK, MK, OK = QK + 5 << 3,
          dK = jW(aK, pW) + jW(AK, aW) + XK,
          fK = jW(aK, vK) + jW(AK, tK) + XK + 14 + 3 * bK + jW(IK, hK) + (2 * IK[16] + 3 * IK[17] + 7 * IK[18]);
        if (dK >= OK && fK >= OK) return tW(wK, WK, KK.subarray(rK, rK + QK));
        if (QW(wK, WK, 1 + (dK > fK)), WK += 2, dK > fK) {
          CK = iW(vK, sK, 0), DK = vK, JK = iW(tK, RK, 0), MK = tK;
          var eK = iW(hK, NK, 0);
          for (QW(wK, WK, uK - 257), QW(wK, WK + 5, gK - 1), QW(wK, WK + 10, bK - 4), WK += 14, LK = 0; bK > LK; ++LK) QW(wK, WK + 3 * LK, hK[GQ[LK]]);
          WK += 3 * bK;
          for (var oK = [PK, qK], FK = 0; 2 > FK; ++FK) {
            var ZK = oK[FK];
            for (LK = 0; ZK.length > LK; ++LK) QW(wK, WK, eK[xK = 31 & ZK[LK]]), WK += hK[xK], xK > 15 && (QW(wK, WK, ZK[LK] >>> 5 & 127), WK += ZK[LK] >>> 12)
          }
        } else CK = AW, DK = pW, JK = XW, MK = aW;
        for (LK = 0; VK > LK; ++LK)
          if (pK[LK] > 255) {
            var xK;
            WW(wK, WK, CK[257 + (xK = pK[LK] >>> 18 & 31)]), WK += DK[xK + 257], xK > 7 && (QW(wK, WK, pK[LK] >>> 23 & 31), WK += mQ[xK]);
            var yK = 31 & pK[LK];
            WW(wK, WK, JK[yK]), WK += MK[yK], yK > 3 && (WW(wK, WK, pK[LK] >>> 5 & 8191), WK += TQ[yK])
          } else WW(wK, WK, CK[pK[LK]]), WK += DK[pK[LK]];
        return WW(wK, WK, CK[256]), WK + DK[256]
      },
      cW = new SQ([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      PW = (new yQ(0), function() {
        for (var KK = new SQ(256), wK = 0; 256 > wK; ++wK) {
          for (var iK = wK, pK = 9; --pK;) iK = (1 & iK && 3988292384) ^ iK >>> 1;
          KK[wK] = iK
        }
        return KK
      }()),
      uW = function(KK, wK, iK) {
        for (; iK; ++wK) KK[wK] = iK, iK >>>= 8
      };
    const YW = !!ai || !!ii,
      qW = new WeakMap,
      gW = "text/plain";
    let IW = 0,
      LW = !1;
    const HW = (KK, wK) => {
        const [iK, pK] = KK.split("#"), [aK, AK] = iK.split("?");
        if (!AK) return KK;
        const XK = AK.split("&").filter((KK => KK.split("=")[0] !== wK)).join("&");
        return `${aK}${XK?`?${XK}`:""}${pK?`#${pK}`:""}`
      },
      hW = function(KK, wK) {
        let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var pK;
        const [aK, AK] = KK.split("?"), XK = ga({}, wK), VK = null !== (pK = null == AK ? void 0 : AK.split("&").map((KK => {
          var wK;
          const [pK, aK] = KK.split("="), AK = iK && null !== (wK = XK[pK]) && void 0 !== wK ? wK : aK;
          return delete XK[pK], `${pK}=${AK}`
        }))) && void 0 !== pK ? pK : [], rK = function(KK) {
          let wK, iK, pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aK = [];
          return zX(KK, (function(KK, pK) {
            Hi(KK) || Hi(pK) || "undefined" === pK || (wK = encodeURIComponent((KK => KK instanceof File)(KK) ? KK.name : KK.toString()), iK = encodeURIComponent(pK), aK[aK.length] = iK + "=" + wK)
          })), aK.join(pK)
        }(XK);
        return rK && VK.push(rK), VK.length > 0 ? `${aK}?${VK.join("&")}` : aK
      },
      NW = KK => {
        if (KK._encodedBody) return KK._encodedBody;
        const {
          data: wK,
          compression: iK
        } = KK;
        if (!wK) return;
        if (iK === uQ.GZipJS) {
          const KK = function(KK, wK) {
            void 0 === wK && (wK = {});
            var iK = function() {
                var KK = 4294967295;
                return {
                  p(wK) {
                    for (var iK = KK, pK = 0; wK.length > pK; ++pK) iK = PW[255 & iK ^ wK[pK]] ^ iK >>> 8;
                    KK = iK
                  },
                  d: () => 4294967295 ^ KK
                }
              }(),
              pK = KK.length;
            iK.p(KK);
            var aK, AK, XK, VK, rK = (VK = 10 + ((aK = wK).filename && aK.filename.length + 1 || 0), function(KK, wK, iK, pK, aK, AK) {
                var XK = KK.length,
                  VK = new yQ(pK + XK + 5 * (1 + Math.floor(XK / 7e3)) + 8),
                  rK = VK.subarray(pK, VK.length - 8),
                  QK = 0;
                if (!wK || 8 > XK)
                  for (var WK = 0; XK >= WK; WK += 65535) {
                    var UK = WK + 65535;
                    XK > UK ? QK = tW(rK, QK, KK.subarray(WK, UK)) : (rK[WK] = AK, QK = tW(rK, QK, KK.subarray(WK, XK)))
                  } else {
                    for (var vK = cW[wK - 1], sK = vK >>> 13, jK = 8191 & vK, tK = (1 << iK) - 1, RK = new zQ(32768), cK = new zQ(tK + 1), PK = Math.ceil(iK / 3), uK = 2 * PK, YK = function(wK) {
                        return (KK[wK] ^ KK[wK + 1] << PK ^ KK[wK + 2] << uK) & tK
                      }, qK = new SQ(25e3), gK = new zQ(288), IK = new zQ(32), LK = 0, HK = 0, hK = (WK = 0, 0), NK = 0, bK = 0; XK > WK; ++WK) {
                      var CK = YK(WK),
                        DK = 32767 & WK,
                        JK = cK[CK];
                      if (RK[DK] = JK, cK[CK] = DK, WK >= NK) {
                        var MK = XK - WK;
                        if ((LK > 7e3 || hK > 24576) && MK > 423) {
                          QK = RW(KK, rK, 0, qK, gK, IK, HK, hK, bK, WK - bK, QK), hK = LK = HK = 0, bK = WK;
                          for (var OK = 0; 286 > OK; ++OK) gK[OK] = 0;
                          for (OK = 0; 30 > OK; ++OK) IK[OK] = 0
                        }
                        var dK = 2,
                          fK = 0,
                          eK = jK,
                          oK = DK - JK & 32767;
                        if (MK > 2 && CK == YK(WK - oK))
                          for (var FK = Math.min(sK, MK) - 1, ZK = Math.min(32767, WK), xK = Math.min(258, MK); ZK >= oK && --eK && DK != JK;) {
                            if (KK[WK + dK] == KK[WK + dK - oK]) {
                              for (var yK = 0; xK > yK && KK[WK + yK] == KK[WK + yK - oK]; ++yK);
                              if (yK > dK) {
                                if (dK = yK, fK = oK, yK > FK) break;
                                var zK = Math.min(oK, yK - 2),
                                  SK = 0;
                                for (OK = 0; zK > OK; ++OK) {
                                  var mK = WK - oK + OK + 32768 & 32767,
                                    TK = mK - RK[mK] + 32768 & 32767;
                                  TK > SK && (SK = TK, JK = mK)
                                }
                              }
                            }
                            oK += (DK = JK) - (JK = RK[DK]) + 32768 & 32767
                          }
                        if (fK) {
                          qK[hK++] = 268435456 | lQ[dK] << 18 | nQ[fK];
                          var GK = 31 & lQ[dK],
                            EK = 31 & nQ[fK];
                          HK += mQ[GK] + TQ[EK], ++gK[257 + GK], ++IK[EK], NK = WK + dK, ++LK
                        } else qK[hK++] = KK[WK], ++gK[KK[WK]]
                      }
                    }
                    QK = RW(KK, rK, AK, qK, gK, IK, HK, hK, bK, WK - bK, QK)
                  }
                return rW(VK, 0, pK + VW(QK) + 8)
              }(AK = KK, null == (XK = wK).level ? 6 : XK.level, null == XK.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(AK.length)))) : 12 + XK.mem, VK, 0, !0)),
              QK = rK.length;
            return function(KK, wK) {
              var iK = wK.filename;
              if (KK[0] = 31, KK[1] = 139, KK[2] = 8, KK[8] = 2 > wK.level ? 4 : 9 == wK.level ? 2 : 0, KK[9] = 3, 0 != wK.mtime && uW(KK, 4, Math.floor(new Date(wK.mtime || Date.now()) / 1e3)), iK) {
                KK[3] = 8;
                for (var pK = 0; iK.length >= pK; ++pK) KK[pK + 10] = iK.charCodeAt(pK)
              }
            }(rK, wK), uW(rK, QK - 8, iK.d()), uW(rK, QK - 4, pK), rK
          }(function(KK) {
            var wK = KK.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(KK);
            for (var iK = new yQ(KK.length + (KK.length >>> 1)), pK = 0, aK = function(KK) {
                iK[pK++] = KK
              }, AK = 0; wK > AK; ++AK) {
              if (pK + 5 > iK.length) {
                var XK = new yQ(pK + 8 + (wK - AK << 1));
                XK.set(iK), iK = XK
              }
              var VK = KK.charCodeAt(AK);
              128 > VK ? aK(VK) : 2048 > VK ? (aK(192 | VK >>> 6), aK(128 | 63 & VK)) : VK > 55295 && 57344 > VK ? (aK(240 | (VK = 65536 + (1047552 & VK) | 1023 & KK.charCodeAt(++AK)) >>> 18), aK(128 | VK >>> 12 & 63), aK(128 | VK >>> 6 & 63), aK(128 | 63 & VK)) : (aK(224 | VK >>> 12), aK(128 | VK >>> 6 & 63), aK(128 | 63 & VK))
            }
            return rW(iK, 0, pK)
          }(Zr(wK)), {
            mtime: 0
          });
          return {
            contentType: gW,
            body: KK.buffer.slice(KK.byteOffset, KK.byteOffset + KK.byteLength),
            estimatedSize: KK.byteLength
          }
        }
        if (iK === uQ.Base64) {
          const KK = function(KK) {
              return KK ? btoa(encodeURIComponent(KK).replace(/%([0-9A-F]{2})/g, ((KK, wK) => String.fromCharCode(parseInt(wK, 16))))) : KK
            }(Zr(wK)),
            iK = (KK => "data=" + encodeURIComponent("string" == typeof KK ? KK : Zr(KK)))(KK);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: iK,
            estimatedSize: new Blob([iK]).size
          }
        }
        const pK = Zr(wK);
        return {
          contentType: "application/json",
          body: pK,
          estimatedSize: new Blob([pK]).size
        }
      },
      bW = KK => {
        const wK = () => "sendBeacon" === KK.transport ? {
          url: hW(KK.url, {
            compression: uQ.Base64
          }),
          encodedBody: NW(ga(ga({}, KK), {}, {
            compression: uQ.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: HW(KK.url, "compression"),
          encodedBody: NW(ga(ga({}, KK), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let iK;
        try {
          iK = NW(KK)
        } catch (iK) {
          if (gA(KK.compression, yr(KK.url, "compression"))) return ZX.error("Failed to gzip request body, sending uncompressed payload", iK), wK();
          throw iK
        }
        return iK && gA(KK.compression, yr(KK.url, "compression")) && !((pK = iK.body) instanceof ArrayBuffer ? qA(new Uint8Array(pK)) : ArrayBuffer.isView(pK) && qA(new Uint8Array(pK.buffer, pK.byteOffset, pK.byteLength))) ? (LW = !0, wK()) : {
          url: KK.url,
          encodedBody: iK
        };
        var pK
      },
      CW = KK => {
        try {
          return bW(KK)
        } catch (AK) {
          var wK;
          return ZX.error(AK), void(null === (wK = KK.callback) || void 0 === wK || wK.call(KK, {
            statusCode: 0,
            error: AK
          }))
        }
      },
      DW = function() {
        var KK = Ti((function*(KK) {
          const wK = yield function(KK) {
            return bA.apply(this, arguments)
          }(Zr(KK.data), AK.DEBUG, {
            rethrow: !0
          });
          if (!wK) return KK;
          const iK = yield wK.arrayBuffer();
          return ga(ga({}, KK), {}, {
            _encodedBody: {
              contentType: gW,
              body: iK,
              estimatedSize: iK.byteLength
            }
          })
        }));
        return function(wK) {
          return KK.apply(this, arguments)
        }
      }(),
      JW = /Failed to fetch|NetworkError|Load failed/i,
      MW = KK => "TypeError" === (null == KK ? void 0 : KK.name) && JW.test((null == KK ? void 0 : KK.message) || ""),
      OW = KK => {
        try {
          const wK = function(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof KK || !KK) return;
            const iK = KK.trim(),
              pK = /^\d+\s*,/.test(iK) ? iK.slice(0, iK.indexOf(",")).trim() : iK;
            if (/^\d+$/.test(pK)) {
              const KK = 1e3 * Math.min(Number(pK), 300);
              return KK > 0 ? KK : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(pK)) return;
            const aK = /^\w{3} \w{3} /.test(pK) ? pK + " GMT" : pK,
              AK = Date.parse(aK) - wK;
            return Number.isFinite(AK) && AK > 0 ? Math.min(AK, Qa) : void 0
          }(KK());
          return Hi(wK) ? void 0 : Math.min(wK, 3e4)
        } catch (KK) {
          return
        }
      },
      dW = KK => {
        const wK = CW(KK);
        if (!wK) return;
        const iK = new ai;
        qW.set(iK, !0);
        const {
          url: pK,
          encodedBody: aK
        } = wK;
        iK.open(KK.method || "GET", pK, !0);
        const {
          contentType: AK,
          body: XK
        } = null != aK ? aK : {};
        zX(KK.headers, (function(KK, wK) {
          iK.setRequestHeader(wK, KK)
        })), AK && iK.setRequestHeader("Content-Type", AK), KK.timeout && (iK.timeout = KK.timeout), iK.onreadystatechange = () => {
          if (4 === iK.readyState) {
            var wK;
            const pK = {
              statusCode: iK.status,
              text: iK.responseText
            };
            if (200 === iK.status) try {
              pK.json = JSON.parse(iK.responseText)
            } catch (KK) {}
            null === (wK = KK.callback) || void 0 === wK || wK.call(KK, pK, OW((() => iK.getResponseHeader("Retry-After"))))
          }
        }, iK.send(XK)
      },
      fW = KK => {
        const wK = CW(KK);
        if (!wK) return;
        const {
          url: iK,
          encodedBody: pK
        } = wK, {
          contentType: aK,
          body: AK,
          estimatedSize: XK
        } = null != pK ? pK : {}, VK = new Headers;
        zX(KK.headers, (function(KK, wK) {
          VK.append(wK, KK)
        })), aK && VK.append("Content-Type", aK);
        let rK = null,
          QK = !1;
        if (Ai) {
          const wK = new Ai;
          rK = {
            signal: wK.signal,
            timeout: setTimeout((() => {
              QK = !0;
              try {
                wK.abort(sa("AbortError", "PostHog request timed out" + ((iK = KK.timeout) ? ` after ${iK}ms` : "")))
              } catch (KK) {
                UK(KK)
              }
              var iK
            }), KK.timeout)
          }
        }
        let WK = !1;
        const UK = wK => {
          var iK;
          WK || (WK = !0, QK && "AbortError" === (null == wK ? void 0 : wK.name) || MW(wK) ? ZX.warn(wK) : ZX.error(wK), null === (iK = KK.callback) || void 0 === iK || iK.call(KK, {
            statusCode: 0,
            error: wK
          }))
        };
        let vK = 0;
        const sK = () => {
          IW -= vK, vK = 0, rK && clearTimeout(rK.timeout)
        };
        try {
          const wK = ga({
              method: (null == KK ? void 0 : KK.method) || "GET",
              headers: VK,
              referrerPolicy: "strict-origin",
              body: AK,
              signal: null == rK ? void 0 : rK.signal
            }, KK.fetchOptions),
            pK = null != XK ? XK : Hi(AK) ? 0 : void 0;
          wK.keepalive = "POST" === wK.method && !KK._keepaliveDisabled && !1 !== wK.keepalive && wK.body === AK && !Hi(pK) && pK >= 0 && 52428.8 > IW + pK, wK.keepalive && (vK = pK, IW += vK), ii(iK, wK).then((wK => wK.text().then((iK => {
            var pK;
            if (WK) return;
            const aK = {
              statusCode: wK.status,
              text: iK
            };
            if (200 === wK.status) try {
              aK.json = JSON.parse(iK)
            } catch (KK) {
              ZX.error(KK)
            }
            WK = !0, sK(), null === (pK = KK.callback) || void 0 === pK || pK.call(KK, aK, OW((() => wK.headers.get("Retry-After"))))
          })))).catch((KK => {
            sK(), UK(KK)
          })).finally(sK)
        } catch (KK) {
          sK(), UK(KK)
        }
      },
      eW = KK => {
        try {
          var wK;
          const {
            url: iK,
            encodedBody: pK
          } = bW(KK), {
            contentType: aK,
            body: AK,
            estimatedSize: XK
          } = null != pK ? pK : {};
          if (!AK) return;
          const VK = AK instanceof Blob ? AK : new Blob([AK], {
            type: aK
          });
          if (Bw.sendBeacon(iK, VK)) return;
          const rK = qi(KK.data) ? KK.data : null === (wK = KK.data) || void 0 === wK ? void 0 : wK.batch;
          if (qi(rK) && rK.length > 1 && (null != XK ? XK : 0) > 16384) {
            const wK = Math.ceil(rK.length / 2),
              iK = wK => qi(KK.data) ? wK : ga(ga({}, KK.data), {}, {
                batch: wK
              });
            return eW(ga(ga({}, KK), {}, {
              data: iK(rK.slice(0, wK))
            })), void eW(ga(ga({}, KK), {}, {
              data: iK(rK.slice(wK))
            }))
          }
          ZX.warn(`Beacon of ~${null!=XK?XK:0} bytes was rejected by the browser, falling back to ${ii?"fetch":"XHR"}`), ii ? fW(ga(ga({}, KK), {}, {
            _keepaliveDisabled: !0
          })) : dW(KK)
        } catch (KK) {
          ZX.warn("Beacon send failed", KK)
        }
      },
      oW = (KK, wK, iK, pK) => {
        const aK = "query" === pK ? "POST" === wK ? "sent_at" : "_" : void 0;
        return hW(iK === uQ.GZipJS ? HW(KK, "compression") : KK, ga(ga({}, aK ? {
          [aK]: Date.now().toString()
        } : {}), iK === uQ.GZipJS ? {} : {
          compression: iK
        }))
      },
      FW = (() => {
        const KK = [];
        return ii && KK.push({
          transport: "fetch",
          method: fW
        }), ai && KK.push({
          transport: "XHR",
          method: dW
        }), (null == Bw ? void 0 : Bw.sendBeacon) && KK.push({
          transport: "sendBeacon",
          method: eW
        }), KK
      })();
    let ZW = !YW && -1 === (null == Vi ? void 0 : Vi.indexOf("MSIE")) && -1 === (null == Vi ? void 0 : Vi.indexOf("Mozilla"));

    function xW(KK, wK, iK) {
      var pK, aK, AK;
      iK && (wK = ga(ga({}, wK), {}, {
        callback: KK => iK(KK)
      })), KK.__loaded ? ZW ? KK.__request_queue.push(wK) : KK.rateLimiter.isServerRateLimited(wK.batchKey) ? wK.fireCallbackOnDrop && (null === (aK = wK.callback) || void 0 === aK || aK.call(wK, {
        statusCode: 429
      })) : (wK.transport = wK.transport || KK.config.api_transport, wK.headers = ga(ga({}, KK.config.request_headers), wK.headers), wK.compression = "best-available" === wK.compression ? null !== (pK = KK.compression) && void 0 !== pK ? pK : wK.compressionFallback : wK.compression, (Hi(KK.config.disable_beacon) ? KK.config.__preview_disable_beacon : KK.config.disable_beacon) && (wK.disableTransport = ["sendBeacon"]), wK.fetchOptions = wK.fetchOptions || KK.config.fetch_options, ((KK, wK) => {
        var iK, pK, aK;
        const AK = ga(ga({}, KK), {}, {
          callback: null != wK ? wK : wK => {
            var iK;
            return null === (iK = KK.callback) || void 0 === iK ? void 0 : iK.call(KK, wK)
          }
        });
        AK.timeout = AK.timeout || 6e4;
        const XK = null !== (iK = AK.transport) && void 0 !== iK ? iK : "fetch";
        "sendBeacon" === XK && Hi(AK.compression) && AK.data && (AK.compression = uQ.Base64), "POST" === AK.method && AK.data && ("capture-body" === AK.timestampMode ? AK.data = (KK => {
          var wK, iK;
          const pK = (qi(KK) ? KK : [KK]).map((KK => ga(ga({}, KK), KK.timestamp instanceof Date && !isNaN(KK.timestamp.getTime()) ? {
              timestamp: KK.timestamp.toISOString()
            } : {}))),
            aK = pK[0];
          return {
            api_key: null !== (wK = null == aK || null === (iK = aK.properties) || void 0 === iK ? void 0 : iK.token) && void 0 !== wK ? wK : null == aK ? void 0 : aK.token,
            batch: pK,
            sent_at: (new Date).toISOString()
          }
        })(AK.data) : "body" === AK.timestampMode && (AK.data = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return qi(KK) ? KK.map((KK => ga(ga({}, KK), {}, {
            sent_at: wK
          }))) : ga(ga({}, KK), {}, {
            sent_at: wK
          })
        }(AK.data))), AK.url = oW(AK.url, AK.method, AK.compression, AK.timestampMode);
        const VK = FW.filter((KK => !AK.disableTransport || !KK.transport || !AK.disableTransport.includes(KK.transport))),
          rK = null !== (pK = null === (aK = function(KK, wK) {
            for (let iK = 0; KK.length > iK; iK++)
              if (wK(KK[iK])) return KK[iK]
          }(VK, (KK => KK.transport === XK))) || void 0 === aK ? void 0 : aK.method) && void 0 !== pK ? pK : VK[0].method;
        if (!rK) throw new Error("No available transport method");
        const QK = KK => {
          try {
            rK(KK)
          } catch (KK) {
            var wK;
            MW(KK) ? ZX.warn(KK) : ZX.error(KK), null === (wK = AK.callback) || void 0 === wK || wK.call(AK, {
              statusCode: 0,
              error: KK
            })
          }
        };
        "sendBeacon" !== XK && !AK.preferSyncCompression && AK.data && AK.compression === uQ.GZipJS && Xi && "undefined" != typeof Promise && !LW ? DW(AK).then((KK => {
          QK(KK)
        })).catch((wK => {
          if (IA(wK)) return LW = !0, void QK(ga(ga({}, AK), {}, {
            compression: void 0,
            url: oW(KK.url, KK.method, void 0, KK.timestampMode)
          }));
          (KK => {
            if (!KK || "object" != typeof KK) return !1;
            const wK = "name" in KK ? String(KK.name) : "";
            return IA(KK) || wK === YA
          })(wK) && (LW = !0), QK(AK)
        })) : QK(AK)
      })(wK, ((pK, aK) => {
        var AK, XK, VK;
        KK.rateLimiter.checkForLimiting(pK), 400 > pK.statusCode || null === (AK = (XK = KK.config).on_request_error) || void 0 === AK || AK.call(XK, pK), iK ? iK(pK, aK) : null === (VK = wK.callback) || void 0 === VK || VK.call(wK, pK)
      }))) : wK.fireCallbackOnDrop && (null === (AK = wK.callback) || void 0 === AK || AK.call(wK, {
        statusCode: 0
      }))
    }
    var yW = class {
      constructor(KK, wK) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = li((null == wK ? void 0 : wK.flush_interval_ms) || 3e3, 250, 5e3, ZX.createLogger("flush interval"), 3e3), this._sendRequest = KK
      }
      enqueue(KK) {
        this._queue.push(KK), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const KK = this._queue.length > 0 ? this._formatQueue() : {},
          wK = Object.values(KK);
        [...wK.filter((KK => 0 === KK.url.indexOf("/e"))), ...wK.filter((KK => 0 !== KK.url.indexOf("/e")))].map((KK => {
          this._sendRequestSafely(ga(ga({}, KK), {}, {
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
          const KK = this._formatQueue();
          for (const wK in KK) this._sendRequestSafely(KK[wK])
        }
      }
      _sendRequestSafely(KK, wK) {
        try {
          this._sendRequest(KK, wK)
        } catch (KK) {
          ZX.error(KK)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const KK = {},
          wK = {};
        zX(this._queue, (iK => {
          var pK;
          const aK = iK,
            AK = ((aK ? aK.batchKey : null) || aK.url) + (aK.batchGroup ? `:${aK.batchGroup}` : "");
          Hi(KK[AK]) && (KK[AK] = ga(ga({}, aK), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), wK[AK] = []), null === (pK = KK[AK].data) || void 0 === pK || pK.push(aK.data), aK.callback && wK[AK].push(aK.callback)
        }));
        for (const iK in wK) {
          const pK = wK[iK];
          pK.length && (KK[iK].callback = KK => {
            for (const wK of pK) wK(KK)
          })
        }
        return this._queue = [], KK
      }
    };
    const zW = ["retriesPerformedSoFar"];
    var SW = class {
        constructor(KK) {
          this._instance = KK, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Hi(lw) && "onLine" in lw.navigator) {
            if (this._areWeOnline = lw.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, nX(lw, "online", this._onlineListener), nX(lw, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(KK, wK) {
          let {
            retriesPerformedSoFar: iK
          } = KK, pK = CA(KK, zW);
          Mi(iK) && (pK.url = hW(pK.url, {
            retry_count: iK
          })), xW(this._instance, wK ? ga(ga({}, pK), {}, {
            transport: wK
          }) : pK, ((KK, wK) => {
            var aK;
            if (200 !== KK.statusCode && (400 > KK.statusCode || KK.statusCode >= 500)) {
              if ((0 === KK.statusCode ? 3 : 10) > (null != iK ? iK : 0)) return void this._enqueue(ga({
                retriesPerformedSoFar: iK
              }, pK), wK);
              0 === KK.statusCode && ZX.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=iK?iK:0} retries.`)
            }
            null === (aK = pK.callback) || void 0 === aK || aK.call(pK, KK)
          }))
        }
        _enqueue(KK, wK) {
          const iK = KK.retriesPerformedSoFar || 0;
          KK.retriesPerformedSoFar = iK + 1;
          const pK = Math.max(function(KK) {
              const wK = 3e3 * Math.pow(2, KK),
                iK = wK / 2,
                pK = Math.min(18e5, wK),
                aK = (Math.random() - .5) * (pK - iK);
              return Math.ceil(pK + aK)
            }(iK), null != wK ? wK : 0),
            aK = Date.now() + pK;
          this._queue.push({
            retryAt: aK,
            requestOptions: KK
          });
          let AK = `Enqueued failed request for retry in ${pK}`;
          navigator.onLine || (AK += " (Browser is offline)"), ZX.warn(AK), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const KK = Date.now(),
            wK = [],
            iK = this._queue.filter((iK => KK > iK.retryAt || (wK.push(iK), !1)));
          if (this._queue = wK, iK.length > 0)
            for (const {
                requestOptions: pK
              }
              of iK) this.retriableRequest(pK)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Hi(lw) || (this._onlineListener && (lw.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (lw.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: KK
            }
            of this._queue) try {
            this._instance._send_request(ga(ga({}, KK), {}, {
              callback: qi(KK.data) ? void 0 : KK.callback,
              transport: "sendBeacon"
            }))
          } catch (pK) {
            ZX.error(pK)
          }
          this._queue = []
        }
      },
      mW = class {
        constructor(KK) {
          this._instance = KK, this._updateScrollData = () => {
            var KK, wK, iK, pK;
            this._context || (this._context = {});
            const aK = this.scrollElement(),
              AK = this.scrollY(),
              XK = aK ? Math.max(0, aK.scrollHeight - aK.clientHeight) : 0,
              VK = AK + ((null == aK ? void 0 : aK.clientHeight) || 0),
              rK = (null == aK ? void 0 : aK.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(AK), this._context.maxScrollY = Math.max(AK, null !== (KK = this._context.maxScrollY) && void 0 !== KK ? KK : 0), this._context.maxScrollHeight = Math.max(XK, null !== (wK = this._context.maxScrollHeight) && void 0 !== wK ? wK : 0), this._context.lastContentY = VK, this._context.maxContentY = Math.max(VK, null !== (iK = this._context.maxContentY) && void 0 !== iK ? iK : 0), this._context.maxContentHeight = Math.max(rK, null !== (pK = this._context.maxContentHeight) && void 0 !== pK ? pK : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const KK = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), KK
        }
        startMeasuringScrollPosition() {
          nX(lw, "scroll", this._updateScrollData, {
            capture: !0
          }), nX(lw, "scrollend", this._updateScrollData, {
            capture: !0
          }), nX(lw, "resize", this._updateScrollData)
        }
        scrollElement() {
          var KK;
          if (!this._scrollRoot) return null == lw || null === (KK = lw.document) || void 0 === KK ? void 0 : KK.documentElement;
          {
            const KK = qi(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const iK of KK) {
              var wK;
              const KK = null == lw || null === (wK = lw.document) || void 0 === wK ? void 0 : wK.querySelector(iK);
              if (KK) return KK
            }
          }
        }
        _scrollPosition(KK) {
          var wK, iK;
          const pK = "y" === KK ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const KK = this.scrollElement();
            return KK && KK[pK] || 0
          }
          return lw ? "y" === KK ? lw.scrollY || lw.pageYOffset || (null === (wK = lw.document) || void 0 === wK || null === (wK = wK.documentElement) || void 0 === wK ? void 0 : wK.scrollTop) || 0 : lw.scrollX || lw.pageXOffset || (null === (iK = lw.document) || void 0 === iK || null === (iK = iK.documentElement) || void 0 === iK ? void 0 : iK.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const TW = KK => pQ(null == KK ? void 0 : KK.config.mask_personal_data_properties, null == KK ? void 0 : KK.config.custom_personal_data_properties, null == KK ? void 0 : KK.config.disable_capture_url_hashes);
    var GW = class {
        constructor(KK, wK, iK, pK) {
          this._onSessionIdCallback = KK => {
            const wK = this._getStored();
            if (wK && wK.sessionId === KK) return;
            const iK = {
              sessionId: KK,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Yw]: iK
            })
          }, this._instance = KK, this._sessionIdManager = wK, this._persistence = iK, this._sessionSourceParamGenerator = pK || TW, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Yw]
        }
        getSetOnceProps() {
          var KK;
          const wK = null === (KK = this._getStored()) || void 0 === KK ? void 0 : KK.props;
          return wK ? "r" in wK ? aQ(wK, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: wK.referringDomain,
            $pathname: wK.initialPathName,
            utm_source: wK.utm_source,
            utm_campaign: wK.utm_campaign,
            utm_medium: wK.utm_medium,
            utm_content: wK.utm_content,
            utm_term: wK.utm_term
          } : {}
        }
        getSessionProps() {
          const KK = {};
          return zX(GX(this.getSetOnceProps()), ((wK, iK) => {
            "$current_url" === iK && (iK = "url"), KK[`$session_entry_${Ri(iK)}`] = wK
          })), KK
        }
      },
      EW = class {
        on(KK, wK) {
          return this._events[KK] || (this._events[KK] = []), this._events[KK].push(wK), () => {
            this._events[KK] = this._events[KK].filter((KK => KK !== wK))
          }
        }
        emit(KK, wK) {
          for (const iK of this._events[KK] || []) iK(wK);
          for (const iK of this._events["*"] || []) iK(KK, wK)
        }
        constructor() {
          this._events = {}
        }
      };
    const kW = xX("[SessionId]"),
      lW = 864e5;
    var nW = class {
      on(KK, wK) {
        return this._eventEmitter.on(KK, wK)
      }
      constructor(KK, wK, iK) {
        var pK;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new EW, this._sessionHasBeenIdleTooLong = (KK, wK) => !(!Mi(KK) || !Mi(wK)) && Math.abs(KK - wK) > this.sessionTimeoutMs, !KK.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === KK.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = KK.config, this._persistence = KK.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = wK || XV, this._windowIdGenerator = iK || XV;
        const aK = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * li(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, kW.createLogger("session_idle_timeout_seconds"), 1800), KK.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + aK + "_window_id", this._primary_window_exists_storage_key = "ph_" + aK + "_primary_window_exists", this._canUseSessionStorage()) {
          const KK = NV._parse(this._window_id_storage_key),
            wK = NV._parse(this._primary_window_exists_storage_key);
          KK && !wK ? this._windowId = KK : NV._remove(this._window_id_storage_key), NV._set(this._primary_window_exists_storage_key, !0)
        }(null === (pK = this._config.bootstrap) || void 0 === pK ? void 0 : pK.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(KK) {
        return Hi(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(KK), this._sessionId && KK(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((wK => wK !== KK))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && NV._is_supported()
      }
      _setWindowId(KK) {
        KK !== this._windowId && (this._windowId = KK, this._canUseSessionStorage() && NV._set(this._window_id_storage_key, KK))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? NV._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(KK) {
        const wK = this._lastPersistedActivityTimestamp;
        return !Ci(wK) && !Ci(KK) && 5e3 > Math.abs(KK - wK)
      }
      _setSessionId(KK, wK, iK) {
        const pK = wK !== this._sessionActivityTimestamp,
          aK = !(KK !== this._sessionId || iK !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = iK, this._sessionActivityTimestamp = wK, this._sessionId = KK, aK && !pK || aK && this._isActivityChangeBelowGranularity(wK) || (this._lastPersistedActivityTimestamp = wK, this._persistence.register({
          [nK]: [wK, KK, iK]
        }))
      }
      _useCrossTabRefreshHardening() {
        var KK;
        const wK = null === (KK = this._config) || void 0 === KK ? void 0 : KK.persistence_save_debounce_ms;
        return Mi(wK) && wK > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(nK) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var KK;
        if (Ci(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, wK, iK] = this._getSessionId();
        wK === this._sessionId && iK === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [nK]: [this._sessionActivityTimestamp, null !== (KK = this._sessionId) && void 0 !== KK ? KK : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [KK] = this._getSessionId(), wK = Mi(KK) ? KK : 0, iK = Mi(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(wK, iK)
      }
      _isSessionIdleAfterCrossTabRefresh(KK) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(KK, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const KK = this._persistence.props[nK];
        return qi(KK) && 2 === KK.length && KK.push(KK[0]), KK || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const iK = (KK => {
              const wK = KK.replace(/-/g, "");
              if (32 !== wK.length) throw new Error("Not a valid UUID");
              if ("7" !== wK[12]) throw new Error("Not a UUIDv7");
              return parseInt(wK.substring(0, 12), 16)
            })(KK);
            return iK > wK + 6e4 ? void kW.error("Bootstrap sessionID cannot be in the future") : iK
          } catch (KK) {
            return void kW.error("Invalid sessionID in bootstrap", KK)
          }
        }(KK);
        return !Hi(iK) && (wK ? this._pendingBootstrapSession = {
          sessionId: KK,
          sessionStartTimestamp: iK
        } : this._setSessionId(KK, (new Date).getTime(), iK), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && lw && (lw.removeEventListener(mw, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && NV._remove(this._primary_window_exists_storage_key)
        }, nX(lw, mw, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const pK = wK || (new Date).getTime(),
          aK = this._sessionId;
        if (iK) this._lastCookieSyncTimestamp = pK;
        else if (Ci(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > pK || pK - this._lastCookieSyncTimestamp >= 1e3) {
          var AK, XK;
          null === (AK = (XK = this._persistence).syncCookieProperties) || void 0 === AK || AK.call(XK), this._lastCookieSyncTimestamp = pK
        }
        let [, VK, rK] = this._getSessionId();
        const QK = !Hi(aK) && VK !== aK,
          WK = this._freshestActivityTimestamp();
        let UK = this._getWindowId();
        const vK = this._pendingBootstrapSession,
          sK = !!vK && (vK.sessionStartTimestamp > pK + 6e4 || pK - vK.sessionStartTimestamp > lW),
          jK = vK ? sK : Mi(rK) && Math.abs(pK - rK) > lW;
        let tK = !1,
          RK = QK,
          cK = !VK || !!vK;
        const PK = VK;
        let uK = !cK && !KK && this._sessionHasBeenIdleTooLong(pK, WK);
        if (uK && (uK = this._isSessionIdleAfterCrossTabRefresh(pK), uK || kW.info("cross-tab refresh kept the session alive", {
            sessionId: VK
          }), [, VK, rK] = this._getSessionId(), uK || (cK = !VK || !!vK)), cK || uK || jK) {
          RK = !1;
          const KK = vK && !sK;
          VK = KK ? vK.sessionId : this._sessionIdGenerator(), UK = this._windowIdGenerator(), kW.info("new session ID assigned", {
            sessionId: VK,
            windowId: UK,
            bootstrapped: !!KK,
            changeReason: {
              noSessionId: cK,
              activityTimeout: uK,
              sessionPastMaximumLength: jK
            }
          }), rK = KK ? vK.sessionStartTimestamp : pK, this._pendingBootstrapSession = void 0, tK = !0
        } else UK || (UK = this._windowIdGenerator(), tK = !0), RK = RK || VK !== PK, RK && (kW.info("adopted cross-tab session id", {
          sessionId: VK,
          windowId: UK
        }), tK = !0);
        const YK = Mi(WK) && KK && !jK ? WK : pK,
          qK = Mi(rK) ? rK : (new Date).getTime();
        this._setWindowId(UK), this._setSessionId(VK, YK, qK), KK || this._resetIdleTimer();
        const gK = {
          noSessionId: cK,
          activityTimeout: uK,
          sessionPastMaximumLength: jK,
          crossTabAdoption: RK
        };
        return tK && this._sessionIdChangedHandlers.forEach((KK => KK(VK, UK, gK))), {
          sessionId: VK,
          windowId: UK,
          sessionStartTimestamp: qK,
          changeReason: tK ? gK : void 0,
          lastActivityTimestamp: WK
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const KK = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: KK
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const BW = function(KK, wK) {
      if (!KK) return !1;
      const iK = KK.userAgent;
      if (iK && ki(iK, wK)) return !0;
      try {
        const iK = null == KK ? void 0 : KK.userAgentData;
        if ((null == iK ? void 0 : iK.brands) && iK.brands.some((KK => ki(null == KK ? void 0 : KK.brand, wK)))) return !0
      } catch (KK) {}
      return !!KK.webdriver
    };

    function KU() {
      return (KU = Ti((function*() {
        const KK = null == Bw ? void 0 : Bw.userAgentData;
        if (null == KK ? void 0 : KK.getHighEntropyValues) try {
          const wK = yield KK.getHighEntropyValues(["model"]), iK = null == wK ? void 0 : wK.model;
          return Ni(iK) && iK.length > 0 ? iK : void 0
        } catch (KK) {
          return void ZX.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", KK)
        }
      }))).apply(this, arguments)
    }

    function wU(KK, wK) {
      let iK = `$survey_${wK}/${KK.id}`;
      return KK.current_iteration && KK.current_iteration > 0 && (iK = `$survey_${wK}/${KK.id}/${KK.current_iteration}`), iK
    }

    function iU(KK) {
      var wK;
      return !!(null === (wK = KK.conditions) || void 0 === wK || null === (wK = wK.events) || void 0 === wK || null === (wK = wK.values) || void 0 === wK ? void 0 : wK.length)
    }
    const pU = (KK, wK) => {
        if (!(KK => {
            try {
              new RegExp(KK)
            } catch (KK) {
              return !1
            }
            return !0
          })(wK)) return !1;
        try {
          return new RegExp(wK).test(KK)
        } catch (KK) {
          return !1
        }
      },
      aU = KK => KK.toLowerCase(),
      AU = {
        exact: (KK, wK) => wK.some((wK => KK.some((KK => wK === KK)))),
        is_not: (KK, wK) => wK.every((wK => KK.every((KK => wK !== KK)))),
        regex: (KK, wK) => wK.some((wK => KK.some((KK => pU(wK, KK))))),
        not_regex: (KK, wK) => wK.every((wK => KK.every((KK => !pU(wK, KK))))),
        icontains: (KK, wK) => wK.map(aU).some((wK => KK.map(aU).some((KK => wK.includes(KK))))),
        not_icontains: (KK, wK) => wK.map(aU).every((wK => KK.map(aU).every((KK => !wK.includes(KK))))),
        gt: (KK, wK) => wK.some((wK => {
          const iK = parseFloat(wK);
          return !isNaN(iK) && KK.some((KK => iK > parseFloat(KK)))
        })),
        lt: (KK, wK) => wK.some((wK => {
          const iK = parseFloat(wK);
          return !isNaN(iK) && KK.some((KK => iK < parseFloat(KK)))
        }))
      };

    function XU(KK, wK) {
      return !KK || Object.entries(KK).every((KK => {
        let [iK, pK] = KK;
        const aK = null == wK ? void 0 : wK[iK];
        if (null == aK) return !1;
        const AK = AU[pK.operator];
        return !!AK && AK(pK.values.map(String), [String(aK)])
      }))
    }

    function VU(KK, wK, iK) {
      return Zr({
        distinct_id: KK,
        userPropertiesToSet: wK,
        userPropertiesToSetOnce: iK
      })
    }
    const rU = "custom",
      QU = "i.posthog.com",
      WU = /^\/static\//,
      UU = ["/s/", "/e/", "/i/"];
    var vU = class {
      constructor(KK) {
        this._regionCache = {}, this.instance = KK
      }
      get apiHost() {
        const KK = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === KK ? "https://us.i.posthog.com" : KK
      }
      get flagsApiHost() {
        const KK = this.instance.config.flags_api_host;
        return KK ? KK.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var KK;
        let wK = null === (KK = this.instance.config.ui_host) || void 0 === KK ? void 0 : KK.replace(/\/$/, "");
        return wK || (wK = this.apiHost.replace(`.${QU}`, ".posthog.com")), "https://app.posthog.com" === wK ? "https://us.posthog.com" : wK
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : rU), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(KK) {
        if (!WU.test(KK)) return;
        const wK = this.instance.config.asset_host;
        return "string" == typeof wK && wK.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(KK) {
        const wK = xr(KK);
        return wK ? wK.protocol + "//" + wK.host + wK.pathname : void 0
      }
      _prepareEndpoint(KK, wK, iK) {
        if ("ui" === KK) return iK;
        let pK = iK;
        const aK = this.instance.config.rewriteRequestPath;
        if (aK) {
          var AK;
          const KK = (null === (AK = xr(iK)) || void 0 === AK ? void 0 : AK.href) || iK;
          pK = aK(new URL(KK)).toString()
        }
        if (aK && "api" === KK && UU.some((KK => 0 === wK.indexOf(KK)))) {
          const KK = this._urlKey(pK);
          if (KK) {
            const wK = this.apiHost;
            let iK = this._ingestionEndpoints;
            (null == iK ? void 0 : iK.apiHost) === wK && iK.rewriteRequestPath === aK || (iK = {
              apiHost: wK,
              rewriteRequestPath: aK,
              urls: new Set
            }, this._ingestionEndpoints = iK), iK.urls.add(KK)
          }
        }
        return pK
      }
      isIngestionEndpoint(KK) {
        const wK = this._ingestionEndpoints,
          iK = this._urlKey(KK);
        return (null == wK ? void 0 : wK.apiHost) === this.apiHost && wK.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!iK && wK.urls.has(iK)
      }
      endpointFor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (wK && (wK = "/" === wK[0] ? wK : `/${wK}`), "ui" === KK) return this._prepareEndpoint(KK, wK, this.uiHost + wK);
        if ("flags" === KK) return this._prepareEndpoint(KK, wK, this.flagsApiHost + wK);
        if ("assets" === KK) {
          const iK = this._staticAssetHostOverride(wK);
          if (iK) return this._prepareEndpoint(KK, wK, `${iK}${wK}`)
        }
        if (this.region === rU) return this._prepareEndpoint(KK, wK, this.apiHost + wK);
        const iK = QU + wK;
        switch (KK) {
          case "assets":
            return this._prepareEndpoint(KK, wK, `https://${this.region}-assets.${iK}`);
          case "api":
            return this._prepareEndpoint(KK, wK, `https://${this.region}.${iK}`)
        }
      }
    };
    const sU = xX("[Surveys]"),
      jU = KK => {
        try {
          const wK = (KK => ((KK, wK) => `seenSurvey_${function(KK){return KK.current_iteration&&KK.current_iteration>0?`${KK.id}_${KK.current_iteration}`:KK.id}(wK)}`)(0, KK))(KK);
          if (localStorage.getItem(wK)) return;
          localStorage.setItem(wK, "true")
        } catch (KK) {
          sU.error("Failed to persist survey seen state", KK)
        }
      },
      tU = [gQ, LQ, IQ],
      RU = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: JQ
      },
      cU = xX("[PostHog ExternalIntegrations]"),
      PU = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var uU = class {
      constructor(KK) {
        this._instance = KK
      }
      _loadScript(KK, wK) {
        var iK, pK;
        null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (pK = iK.loadExternalDependency) || void 0 === pK || pK.call(iK, this._instance, KK, (KK => {
          if (KK) return cU.error("failed to load script", KK);
          wK()
        }))
      }
      startIfEnabledOrStop() {
        var KK;
        for (const [aK, AK] of Object.entries(null !== (KK = this._instance.config.integrations) && void 0 !== KK ? KK : {})) {
          var wK, iK, pK;
          AK && !(null === (wK = Qi.__PosthogExtensions__) || void 0 === wK || null === (wK = wK.integrations) || void 0 === wK ? void 0 : wK[aK]) && this._loadScript(PU[aK], (() => {
            var KK;
            null === (KK = Qi.__PosthogExtensions__) || void 0 === KK || null === (KK = KK.integrations) || void 0 === KK || null === (KK = KK[aK]) || void 0 === KK || KK.start(this._instance)
          })), !AK && (null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (iK = iK.integrations) || void 0 === iK ? void 0 : iK[aK]) && (null === (pK = Qi.__PosthogExtensions__) || void 0 === pK || null === (pK = pK.integrations) || void 0 === pK || null === (pK = pK[aK]) || void 0 === pK || pK.stop())
        }
      }
    };
    const YU = "autocapture",
      qU = "featureFlags",
      gU = "logs",
      IU = "surveys";
    var LU = class {
        constructor(KK) {
          this._instance = KK
        }
        initialize() {}
        get(KK) {
          const wK = this._instance.persistence;
          if ("string" == typeof KK) return null == wK ? void 0 : wK.get_property(KK);
          const iK = {};
          for (const pK of KK) {
            const KK = null == wK ? void 0 : wK.get_property(pK);
            Hi(KK) || (iK[pK] = KK)
          }
          return iK
        }
        set(KK, wK) {
          var iK;
          null === (iK = this._instance.persistence) || void 0 === iK || iK.register("string" == typeof KK ? {
            [KK]: wK
          } : KK)
        }
        remove(KK) {
          var wK;
          null === (wK = this._instance.persistence) || void 0 === wK || wK.unregister(KK)
        }
      },
      HU = class {
        constructor(KK) {
          this.instance = KK, this._logger = ZX, this.kv = new LU(KK), this.onEvent = KK => OQ(this.instance._addCaptureHook(((wK, iK) => {
            if (iK) try {
              KK({
                event: wK,
                properties: iK.properties
              })
            } catch (KK) {
              this._logger.error("Browser extension event listener failed", KK)
            }
          }))), this.onRemoteConfig = KK => {
            const wK = wK => {
                try {
                  KK(wK)
                } catch (KK) {
                  this._logger.error("Browser extension remote config listener failed", KK)
                }
              },
              iK = this.instance._internalEventEmitter.on("extensionsRemoteConfig", wK);
            return this.instance._lastRemoteConfig && wK(this.instance._lastRemoteConfig), OQ(iK)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var KK;
          return null !== (KK = this.instance.get_property("$device_id")) && void 0 !== KK ? KK : this.distinctId
        }
        get deviceId() {
          const KK = this.instance.get_property(LK);
          return "string" == typeof KK ? KK : void 0
        }
        get library() {
          return {
            name: AK.LIB_NAME,
            version: AK.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var KK, wK;
          return null !== (KK = null === (wK = this.instance.persistence) || void 0 === wK ? void 0 : wK.get_initial_props()) && void 0 !== KK ? KK : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var KK, wK, iK, pK, aK;
            const AK = null === (KK = this.instance.sessionManager) || void 0 === KK ? void 0 : KK.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (wK = null == AK ? void 0 : AK.sessionId) && void 0 !== wK ? wK : "",
              windowId: null !== (iK = null == AK ? void 0 : AK.windowId) && void 0 !== iK ? iK : "",
              sessionStartTimestamp: null !== (pK = null == AK ? void 0 : AK.sessionStartTimestamp) && void 0 !== pK ? pK : 0,
              lastActivityTimestamp: null !== (aK = null == AK ? void 0 : AK.lastActivityTimestamp) && void 0 !== aK ? aK : 0
            }
          } catch (KK) {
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
          return gi(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(KK) {
          let wK;
          switch (KK) {
            case qU:
            case "featureFlagsCommon":
              wK = this.instance.featureFlags;
              break;
            case gU:
              wK = this.instance.logs;
              break;
            case IU:
              wK = this.instance.surveys;
              break;
            case YU:
              wK = this.instance.autocapture
          }
          return wK
        }
        capture(KK, wK, iK) {
          iK ? this.instance.capture(KK, wK, {
            timestamp: iK.timestamp,
            uuid: iK.uuid,
            $set: iK.set,
            $set_once: iK.setOnce
          }) : this.instance.capture(KK, wK)
        }
        registerDynamicEventProperties(KK) {
          return OQ(this.instance._registerExtensionEventProperties(KK))
        }
        sendRequest(KK) {
          var wK = this;
          return Ti((function*(KK) {
            let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var pK;
            const aK = null !== (pK = iK.target) && void 0 !== pK ? pK : "api",
              AK = wK.instance.requestRouter.endpointFor(aK, KK),
              XK = "api" === aK && "/i/v1/logs" === KK,
              VK = {
                method: iK.method,
                url: iK.query ? hW(AK, iK.query) : AK,
                data: iK.body,
                headers: iK.headers,
                timeout: iK.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: iK.transport,
                compression: iK.compression,
                compressionFallback: "flags" === iK.target && "best-available" === iK.compression ? Ui.Base64 : void 0,
                timestampMode: iK.sentAt
              };
            return XK && (VK.batchKey = "logs"), "sendBeacon" === iK.transport ? (wK.instance._send_request(VK), {
              statusCode: 202
            }) : new Promise((KK => {
              VK.callback = KK, wK.instance._send_request(VK)
            }))
          })).apply(this, arguments)
        }
      };
    const hU = {};
    let NU = 0;
    const bU = () => {},
      CU = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      DU = "Surveys module not available",
      JU = "sanitize_properties is deprecated. Use before_send instead",
      MU = "Invalid value for property_denylist config: ",
      OU = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      dU = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      fU = KK => "$" === KK.charAt(0) && !ji(dU, KK),
      eU = /^[A-Za-z0-9_-]{1,400}$/,
      oU = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      FU = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      ZU = ["token", "distinct_id", Nw],
      xU = "posthog",
      yU = KK => {
        const wK = {};
        return KK && "unset" !== KK ? ("2025-11-30" > KK || (wK.strictMinimumDuration = !0), "2026-05-30" > KK || (wK.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > KK || (wK.streamNetworkBody = !0), "2026-08-30" > KK || (wK.captureJsonLd = !0), wK) : wK
      },
      zU = KK => {
        var wK;
        return ga({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: lX(null == Ki ? void 0 : Ki.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: bU,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != KK ? KK : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: wi && Ni(null == wi ? void 0 : wi.search) && -1 !== wi.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == lw || null === (wK = lw.location) || void 0 === wK ? void 0 : wK.protocol),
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
          on_request_error(KK) {
            ZX.error("Bad HTTP status: " + KK.statusCode + " " + KK.text)
          },
          get_device_id: KK => KK,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Sw,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: bU
        }, (KK => ({
          rageclick: KK && KK >= "2026-05-30" ? {
            content_ignorelist: EV,
            ignore_text_selection: !0
          } : !KK || "2025-11-30" > KK || {
            content_ignorelist: !0
          },
          capture_pageview: !KK || "2025-05-24" > KK || "history_change",
          session_recording: yU(KK),
          external_scripts_inject_target: KK && KK >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: KK && KK >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: KK && KK >= "2026-05-30" ? 250 : 0,
          split_storage: !(!KK || "2026-05-30" > KK),
          detect_google_search_app: !(!KK || "2026-05-30" > KK),
          disable_capture_url_hashes: !(!KK || "2026-06-25" > KK),
          cookieWinsOnConflict: !(!KK || "unset" === KK || "2026-08-29" > KK)
        }))(KK))
      },
      SU = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      mU = KK => {
        const wK = {};
        for (const [aK, AK] of SU) Hi(KK[aK]) || (wK[AK] = KK[aK]);
        const iK = SX({}, wK, KK),
          pK = KK.__preview_external_dependency_versioned_paths;
        return Hi(pK) || (Hi(KK.strict_script_versioning) && (iK.strict_script_versioning = !!pK), Ni(pK) && Hi(KK.asset_host) && (iK.asset_host = pK)), qi(KK.property_blacklist) && (Hi(KK.property_denylist) ? iK.property_denylist = KK.property_blacklist : qi(KK.property_denylist) ? iK.property_denylist = [...KK.property_blacklist, ...KK.property_denylist] : ZX.error(MU + KK.property_denylist)), iK
      };
    var TU = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(KK) {
          ZX.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = KK
        }
      },
      GU = class KK {
        _removeExtension(KK) {
          if (!KK) return;
          const wK = this._extensions.indexOf(KK); - 1 !== wK && this._extensions.splice(wK, 1)
        }
        _replaceExtension(KK, wK) {
          var iK;
          return this._removeExtension(KK), this._extensions.push(wK), null === (iK = wK.initialize) || void 0 === iK || iK.call(wK), wK
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const KK = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!KK && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let wK, iK, pK;
          KK ? (wK = `persistence is set to '${this.config.persistence}'`, iK = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", pK = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (wK = "persistence is disabled (disable_persistence is true)", iK = "on every page load", pK = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${wK} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${iK}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${pK}`)
        }
        _syncCookielessIdentity() {
          const KK = this.persistence;
          if (!KK || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || KK.load(!0);
          const wK = this.get_distinct_id();
          if (!wK || "$posthog_cookieless" === wK) {
            const wK = this.config.get_device_id(XV());
            this.register({
              distinct_id: wK,
              $device_id: wK
            }), KK.set_property(uw, yw)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var KK, wK;
          return null !== (KK = null === (wK = this.featureFlags) || void 0 === wK ? void 0 : wK.hasLoadedFlags) && void 0 !== KK && KK
        }
        get flagsEndpointWasHit() {
          var KK, wK;
          return null !== (KK = null === (wK = this.featureFlags) || void 0 === wK ? void 0 : wK.hasLoadedFlags) && void 0 !== KK && KK
        }
        constructor() {
          var wK;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new TU, this._personProcessingSetOncePropertiesSent = !1, this.version = AK.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new EW, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = zU(), this.SentryIntegration = Cr, this.sentryIntegration = KK => function(KK, wK) {
            const iK = br(KK, wK);
            return {
              name: Nr,
              processEvent: KK => iK(KK)
            }
          }(this, KK), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new mW(this), this.pageViewManager = new Dr(this), this.rateLimiter = new FQ(this), this.requestRouter = new vU(this), this.consent = new bV(this), this.externalIntegrations = new uU(this);
          const iK = null !== (wK = KK.__defaultExtensionClasses) && void 0 !== wK ? wK : {};
          this.featureFlags = iK.featureFlags && new iK.featureFlags(this), this.toolbar = iK.toolbar && new iK.toolbar(this), this.surveys = iK.surveys && new iK.surveys(this), this.conversations = iK.conversations && new iK.conversations(this), this.logs = iK.logs && new iK.logs(this), this.metrics = iK.metrics && new iK.metrics(this), this.experiments = iK.experiments && new iK.experiments(this), this.exceptions = iK.exceptions && new iK.exceptions(this), this.people = {
            set: (KK, wK, iK) => {
              const pK = Ni(KK) ? {
                [KK]: wK
              } : KK;
              this.setPersonProperties(pK), null == iK || iK({})
            },
            set_once: (KK, wK, iK) => {
              const pK = Ni(KK) ? {
                [KK]: wK
              } : KK;
              this.setPersonProperties(void 0, pK), null == iK || iK({})
            }
          }, this.on("eventCaptured", (KK => ZX.info(`send "${null==KK?void 0:KK.event}"`, KK)))
        }
        init(wK, iK, pK) {
          if (pK && pK !== xU) {
            var aK;
            const AK = null !== (aK = hU[pK]) && void 0 !== aK ? aK : new KK;
            return AK._init(wK, iK, pK), hU[pK] = AK, hU[xU][pK] = AK, AK
          }
          return this._init(wK, iK, pK)
        }
        _init(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iK = arguments.length > 2 ? arguments[2] : void 0;
          var pK, aK, XK;
          const VK = Ni(KK) ? KK.trim() : "";
          if (!VK) return ZX.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var rK;
          if (this.__loaded) return VK !== (null === (rK = this.config) || void 0 === rK ? void 0 : rK.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${VK}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = zU(wK.defaults), wK.debug = this._checkLocalStorageForDebug(wK.debug), this._originalUserConfig = wK, this._triggered_notifs = [], wK.person_profiles ? this._initialPersonProfilesConfig = wK.person_profiles : wK.process_person && (this._initialPersonProfilesConfig = wK.process_person);
          const QK = zU(wK.defaults),
            WK = mU(wK),
            UK = SX({}, QK, WK, {
              name: iK,
              token: VK
            });
          Ii(QK.rageclick) && Ii(WK.rageclick) && (UK.rageclick = SX({}, QK.rageclick, WK.rageclick)), Ii(QK.session_recording) && Ii(WK.session_recording) && (UK.session_recording = SX({}, QK.session_recording, WK.session_recording)), this.set_config(UK), this.config.on_xhr_error && ZX.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = wK.disable_compression ? void 0 : uQ.GZipJS;
          const vK = this._is_persistence_disabled(),
            sK = !this._inCookielessMode();
          if (this.persistence = new PQ(this.config, vK, !0, sK), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new PQ(ga(ga({}, this.config), {}, {
              persistence: "sessionStorage"
            }), vK, !1, sK), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !vK && NV._is_supported()) {
            const KK = NV._parse(this._sessionRegisteredPropertiesStorageKey);
            qi(KK) && KK.forEach((KK => {
              Ni(KK) && this._sessionRegisteredPropKeys.add(KK)
            }))
          } else NV._remove(this._sessionRegisteredPropertiesStorageKey);
          const jK = ga({}, this.persistence.props),
            tK = ga({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new yW(((KK, wK) => this._send_retriable_request(KK, wK)), this.config.request_queue_config), this._retryQueue = new SW(this), this.__request_queue = [];
          const RK = this._inCookielessMode();
          RK || (this.sessionManager = new nW(this), this.sessionPropsManager = new GW(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((KK, wK, iK) => {
            ((null == iK ? void 0 : iK.activityTimeout) || (null == iK ? void 0 : iK.sessionPastMaximumLength) || (null == iK ? void 0 : iK.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (ZX.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(RK)
          }), 0)) : (ZX.info("Initializing extensions synchronously"), this._initExtensions(RK)), AK.DEBUG = AK.DEBUG || this.config.debug, AK.DEBUG && ZX.info("Starting in debug mode", {
            this: this,
            config: wK,
            thisC: ga({}, this.config),
            p: jK,
            s: tK
          }), this.config.identity_distinct_id && !(null === (pK = wK.bootstrap) || void 0 === pK ? void 0 : pK.distinctID) && (wK.bootstrap = ga(ga({}, wK.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const cK = null === (aK = wK.bootstrap) || void 0 === aK ? void 0 : aK.distinctID;
          if (this._hasStableInitialDistinctId = !!cK && !bi(cK), null === (XK = wK.bootstrap) || void 0 === XK ? void 0 : XK.distinctID) {
            const KK = wK.bootstrap.distinctID,
              iK = this.get_distinct_id(),
              pK = this.persistence.get_property(uw);
            if (wK.bootstrap.isIdentifiedID && null != iK && iK !== KK && "anonymous" === pK) this.identify(KK);
            else if (wK.bootstrap.isIdentifiedID && null != iK && iK !== KK && "identified" === pK) ZX.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const iK = this.config.get_device_id(XV()),
                pK = wK.bootstrap.isIdentifiedID ? iK : KK;
              this.persistence.set_property(uw, wK.bootstrap.isIdentifiedID ? zw : yw), this.register({
                distinct_id: KK,
                $device_id: pK
              })
            }
          }
          if (RK) this.register_once({
            distinct_id: hw,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const KK = this.config.get_device_id(XV());
            this.register_once({
              distinct_id: KK,
              $device_id: KK
            }, ""), this.persistence.set_property(uw, yw)
          }
          return nX(lw, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), nX(lw, "pageshow", (() => {
            var KK;
            this._isPageUnloading = !1, this._isShutdown || null === (KK = this._retryQueue) || void 0 === KK || KK.resume()
          })), wK.segment ? hr(this, (() => this._loaded())) : this._loaded(), gi(this.config._onCapture) && this.config._onCapture !== bU && (ZX.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (KK => this.config._onCapture(KK.event, KK)))), this.config.ip && ZX.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return KU.apply(this, arguments)
          }().then((KK => {
            KK && this.register({
              [HK]: KK
            })
          })).catch(bU), this
        }
        _isSharedExtension(KK) {
          const wK = KK;
          return Ni(wK.name) && gi(wK.setup)
        }
        _enrollExtension(KK, wK) {
          var iK = this;
          this._isSharedExtension(KK) ? wK.push(Ti((function*() {
            try {
              yield KK.setup(iK._getBrowserClientAdapter())
            } catch (iK) {
              ZX.error(`Failed to set up extension "${KK.name}"`, iK);
              try {
                var wK;
                yield null === (wK = KK.dispose) || void 0 === wK ? void 0 : wK.call(KK)
              } catch (wK) {
                ZX.error(`Failed to dispose extension "${KK.name}"`, wK)
              }
            }
          }))) : this._extensions.push(KK)
        }
        _enrollFeatureFlags() {
          var wK, iK, pK, aK = this;
          const AK = null !== (wK = null === (iK = this.config.__extensionClasses) || void 0 === iK ? void 0 : iK.featureFlags) && void 0 !== wK ? wK : null === (pK = KK.__defaultExtensionClasses) || void 0 === pK ? void 0 : pK.featureFlags;
          var XK, VK, rK;
          if (AK)
            if (this.featureFlags && this.featureFlags instanceof AK || (null === (XK = this._featureFlagsReloadingUnsubscribe) || void 0 === XK || XK.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new AK(this)), gi(this.featureFlags.onReloading) && gi(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const KK = this.featureFlags;
                Ti((function*() {
                  try {
                    yield KK.setup(aK._getBrowserClientAdapter())
                  } catch (wK) {
                    ZX.error("Failed to set up feature flags", wK);
                    const pK = aK._featureFlagsReloadingUnsubscribe;
                    aK._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == pK || pK()
                    } catch (KK) {
                      ZX.error("Failed to unsubscribe feature flag reloading", KK)
                    }
                    try {
                      yield KK.dispose()
                    } catch (KK) {
                      ZX.error("Failed to dispose feature flags", KK)
                    }
                  }
                }))()
              }
            } else null === (VK = (rK = this.featureFlags).initialize) || void 0 === VK || VK.call(rK)
        }
        _initExtensions(wK) {
          const iK = performance.now(),
            pK = ga(ga({}, KK.__defaultExtensionClasses), this.config.__extensionClasses),
            aK = [];
          var AK, XK, VK, rK, QK, WK, UK, vK;
          pK.exceptions && this._extensions.push(this.exceptions = null !== (AK = this.exceptions) && void 0 !== AK ? AK : new pK.exceptions(this)), pK.historyAutocapture && this._extensions.push(this.historyAutocapture = new pK.historyAutocapture(this)), pK.tracingHeaders && this._extensions.push(this.tracingHeaders = new pK.tracingHeaders(this)), pK.siteApps && this._extensions.push(this.siteApps = new pK.siteApps(this)), pK.sessionRecording && !wK && this._extensions.push(this.sessionRecording = new pK.sessionRecording(this)), this.config.disable_scroll_properties || aK.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), pK.autocapture && this._enrollExtension(this.autocapture = new pK.autocapture(this), aK), pK.surveys && this._enrollExtension(this.surveys = null !== (XK = this.surveys) && void 0 !== XK ? XK : new pK.surveys(this), aK), pK.logs && this._enrollExtension(this.logs = null !== (VK = this.logs) && void 0 !== VK ? VK : new pK.logs(this), aK), pK.metrics && this._extensions.push(this.metrics = null !== (rK = this.metrics) && void 0 !== rK ? rK : new pK.metrics(this)), pK.conversations && this._extensions.push(this.conversations = null !== (QK = this.conversations) && void 0 !== QK ? QK : new pK.conversations(this)), pK.productTours && this._extensions.push(this.productTours = new pK.productTours(this)), pK.heatmaps && this._extensions.push(this.heatmaps = new pK.heatmaps(this)), pK.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new pK.webVitalsAutocapture(this)), pK.exceptionObserver && this._extensions.push(this.exceptionObserver = new pK.exceptionObserver(this)), pK.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new pK.deadClicksAutocapture(this, Ir)), pK.toolbar && this._extensions.push(this.toolbar = null !== (WK = this.toolbar) && void 0 !== WK ? WK : new pK.toolbar(this)), pK.experiments && this._extensions.push(this.experiments = null !== (UK = this.experiments) && void 0 !== UK ? UK : new pK.experiments(this)), pK.webMCP && this._extensions.push(this.webMCP = null !== (vK = this.webMCP) && void 0 !== vK ? vK : new pK.webMCP(this)), this._extensions.forEach((KK => {
            KK.initialize && aK.push((() => {
              var wK;
              null === (wK = KK.initialize) || void 0 === wK || wK.call(KK)
            }))
          })), aK.push((() => {
            if (this._pendingRemoteConfig) {
              const KK = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((wK => {
                var iK;
                return null === (iK = wK.onRemoteConfig) || void 0 === iK ? void 0 : iK.call(wK, KK)
              }))
            }
          })), this._processInitTaskQueue(aK, iK)
        }
        _processInitTaskQueue(KK, wK) {
          for (; KK.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - wK >= 30 && KK.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(KK, wK)
            }), 0));
            const iK = KK.shift();
            if (iK) try {
              iK()
            } catch (KK) {
              ZX.error("Error initializing extension:", KK)
            }
          }
          const iK = Math.round(performance.now() - wK);
          this.register_for_session({
            [bw]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Cw]: iK
          }), this.config.__preview_deferred_init_extensions && ZX.info(`PostHog extensions initialized (${iK}ms)`)
        }
        _onRemoteConfig(KK) {
          if (!Ki || !Ki.body) return ZX.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(KK)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = KK), this._lastRemoteConfig = KK, this.compression = void 0, KK.ok) {
            var wK;
            const iK = KK.config;
            iK.supportedCompression && !this.config.disable_compression && (this.compression = ji(iK.supportedCompression, uQ.GZipJS) ? uQ.GZipJS : ji(iK.supportedCompression, uQ.Base64) ? uQ.Base64 : void 0), (null === (wK = iK.analytics) || void 0 === wK ? void 0 : wK.endpoint) && (this.analyticsDefaultEndpoint = iK.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Sw
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", KK), this._extensions.forEach((wK => {
            var iK;
            return null === (iK = wK.onRemoteConfig) || void 0 === iK ? void 0 : iK.call(wK, KK)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (KK) {
            ZX.critical("`loaded` function failed", KK)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == wi ? void 0 : wi.hostname)) {
            const KK = wi.hostname,
              wK = this.config.internal_or_test_user_hostname;
            ("string" == typeof wK ? KK === wK : wK.test(KK)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new xQ(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var KK;
          this.is_capturing() && this.config.request_batching && (null === (KK = this._requestQueue) || void 0 === KK || KK.enable())
        }
        _dom_loaded() {
          this.is_capturing() && yX(this.__request_queue, (KK => this._send_retriable_request(KK))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var KK, wK, iK, pK, aK, AK;
          this._isPageUnloading = !0, null === (KK = this.surveys) || void 0 === KK || null === (wK = KK.handlePageUnload) || void 0 === wK || wK.call(KK), null === (iK = this.metrics) || void 0 === iK || iK.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Gw), null === (pK = this.logs) || void 0 === pK || pK.flushLogs("sendBeacon"), null === (aK = this._requestQueue) || void 0 === aK || aK.unload(), null === (AK = this._retryQueue) || void 0 === AK || AK.unload()) : this._shouldCapturePageleave() && this.capture(Gw, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(KK) {
          xW(this, KK)
        }
        _send_retriable_request(KK, wK) {
          this._retryQueue ? this._retryQueue.retriableRequest(KK, wK) : this._send_request(wK ? ga(ga({}, KK), {}, {
            transport: wK
          }) : KK)
        }
        _execute_array(KK) {
          NU++;
          try {
            let wK;
            const iK = [],
              pK = [],
              aK = [];
            yX(KK, (KK => {
              if (KK)
                if (wK = KK[0], qi(wK)) aK.push(KK);
                else if (gi(KK)) try {
                KK.call(this)
              } catch (wK) {
                ZX.error("Error executing queued PostHog call", KK, wK)
              } else qi(KK) && "alias" === wK ? iK.push(KK) : qi(KK) && -1 !== wK.indexOf("capture") && gi(this[wK]) ? aK.push(KK) : pK.push(KK)
            }));
            const AK = function(KK, wK) {
              yX(KK, (function(KK) {
                try {
                  if (qi(KK[0])) {
                    let iK = wK;
                    zX(KK, (function(KK) {
                      iK = iK[KK[0]].apply(iK, KK.slice(1))
                    }))
                  } else wK[KK[0]].apply(wK, KK.slice(1))
                } catch (wK) {
                  ZX.error("Error executing queued PostHog call", KK, wK)
                }
              }))
            };
            AK(iK, this), AK(pK, this), AK(aK, this)
          } finally {
            NU--
          }
        }
        push(wK) {
          if (NU > 0 && qi(wK) && Ni(wK[0])) {
            const iK = KK.prototype[wK[0]];
            gi(iK) && iK.apply(this, wK.slice(1))
          } else this._execute_array([wK])
        }
        get _facebookClickIdChannel() {
          return {
            property: bK,
            persistenceKey: CK,
            cookieName: "_fbc",
            pattern: oU,
            register: (KK, wK) => {
              var iK;
              return null === (iK = this.persistence) || void 0 === iK ? void 0 : iK.register({
                [CK]: {
                  value: KK,
                  delivered: wK
                }
              })
            },
            unregister: () => {
              var KK;
              return null === (KK = this.persistence) || void 0 === KK ? void 0 : KK.unregister(CK)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: DK,
            persistenceKey: JK,
            cookieName: "_fbp",
            pattern: FU,
            register: (KK, wK) => {
              var iK;
              return null === (iK = this.persistence) || void 0 === iK ? void 0 : iK.register({
                [JK]: {
                  value: KK,
                  delivered: wK
                }
              })
            },
            unregister: () => {
              var KK;
              return null === (KK = this.persistence) || void 0 === KK ? void 0 : KK.unregister(JK)
            }
          }
        }
        _getPersistedMetaIdentifier(KK) {
          var wK;
          const iK = null === (wK = this.persistence) || void 0 === wK ? void 0 : wK.get_property(KK.persistenceKey);
          return Ni(iK) && KK.pattern.test(iK) ? {
            value: iK,
            delivered: !1
          } : Ii(iK) && Ni(iK.value) && KK.pattern.test(iK.value) ? {
            value: iK.value,
            delivered: !0 === iK.delivered
          } : void 0
        }
        _storeMetaIdentifier(KK, wK, iK) {
          return wK === (null == iK ? void 0 : iK.value) ? {
            value: wK,
            pending: !iK.delivered
          } : (KK.register(wK, !1), {
            value: wK,
            pending: !0
          })
        }
        _readMetaCookie(KK) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const wK = KV(KK.cookieName);
          return Ni(wK) && KK.pattern.test(wK) ? wK : void 0
        }
        _updateFacebookClickId(KK, wK, iK, pK) {
          if (!this.persistence) return;
          const aK = this._facebookClickIdChannel;
          this.persistence.refreshKey(aK.persistenceKey);
          const AK = this._getPersistedMetaIdentifier(aK);
          if (pK) return void aK.unregister();
          if (iK) return Ni(wK) && oU.test(wK) ? this._storeMetaIdentifier(aK, wK, AK) : void aK.unregister();
          const XK = Ni(KK) && eU.test(KK) ? KK : void 0,
            VK = this._readMetaCookie(aK);
          return VK && ((KK, wK, iK) => {
            const pK = KK.split(".");
            if (wK) return pK[3] === wK;
            if (!iK) return !0;
            const aK = iK.value.split(".");
            return pK[3] === aK[3] || Number(pK[2]) > Number(aK[2])
          })(VK, XK, AK) ? this._storeMetaIdentifier(aK, VK, AK) : XK ? (null == AK ? void 0 : AK.value.split(".")[3]) === XK ? {
            value: AK.value,
            pending: !AK.delivered
          } : this._storeMetaIdentifier(aK, `fb.1.${Date.now()}.${XK}`, AK) : AK ? {
            value: AK.value,
            pending: !AK.delivered
          } : void 0
        }
        _updateFacebookBrowserId(KK, wK, iK) {
          if (!this.persistence) return;
          const pK = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(pK.persistenceKey);
          const aK = this._getPersistedMetaIdentifier(pK);
          if (iK) return void pK.unregister();
          if (wK) return Ni(KK) && FU.test(KK) ? this._storeMetaIdentifier(pK, KK, aK) : void pK.unregister();
          const AK = this._readMetaCookie(pK);
          return AK ? this._storeMetaIdentifier(pK, AK, aK) : aK ? {
            value: aK.value,
            pending: !aK.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(KK, wK) {
          if (!this.persistence) return;
          this.persistence.refreshKey(KK.persistenceKey);
          const iK = this._getPersistedMetaIdentifier(KK);
          (null == iK ? void 0 : iK.value) !== wK || iK.delivered || KK.register(wK, !0)
        }
        capture(KK, wK, iK) {
          var pK, aK;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void ZX.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Hi(KK) || !Ni(KK)) return void ZX.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === KK && this._inCookielessMode()) return;
          const AK = !this.config.opt_out_useragent_filter && this._is_bot();
          if (AK && !this.config.__preview_capture_bot_pageviews) return;
          const XK = (null == iK ? void 0 : iK.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == XK ? void 0 : XK.isRateLimited) return void ZX.critical("This capture call is ignored due to client rate limiting.");
          let VK;
          (null == wK ? void 0 : wK.$current_url) && !Ni(null == wK ? void 0 : wK.$current_url) && (ZX.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == wK || delete wK.$current_url), "$exception" !== KK || (null == iK ? void 0 : iK._originatedFromCaptureException) || ZX.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (VK = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const rK = new Date,
            QK = (null == iK ? void 0 : iK.timestamp) || rK,
            WK = va(null == iK ? void 0 : iK.uuid, XV);
          let UK = {
            uuid: WK,
            event: KK,
            properties: this.calculateEventProperties(KK, wK || {}, QK, WK)
          };
          "$pageview" === KK && this.config.__preview_capture_bot_pageviews && AK && (UK.event = "$bot_pageview", UK.properties.$browser_type = "bot"), XK && (UK.properties.$lib_rate_limit_remaining_tokens = XK.remainingTokens);
          const vK = "$feature_flag_called" === KK && !1 === UK.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == iK ? void 0 : iK.$set) && !vK && (UK.$set = null == iK ? void 0 : iK.$set);
          const sK = Ii(null == wK ? void 0 : wK.$set) ? wK.$set : void 0,
            jK = qi(null == wK ? void 0 : wK.$unset) ? wK.$unset : [],
            tK = (null == iK ? void 0 : iK.$unset) || [],
            RK = KK => {
              var wK;
              const pK = !!(null == iK ? void 0 : iK.$set) && KK in iK.$set;
              return {
                hasProvided: pK || !!sK && KK in sK,
                provided: pK ? null == iK || null === (wK = iK.$set) || void 0 === wK ? void 0 : wK[KK] : null == sK ? void 0 : sK[KK],
                unset: -1 !== jK.indexOf(KK) || -1 !== tK.indexOf(KK)
              }
            },
            cK = RK(bK),
            PK = RK(DK),
            uK = [{
              channel: this._facebookClickIdChannel,
              hasProvided: cK.hasProvided,
              update: this._updateFacebookClickId(null == VK ? void 0 : VK.fbclid, cK.provided, cK.hasProvided, cK.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: PK.hasProvided,
              update: this._updateFacebookBrowserId(PK.provided, PK.hasProvided, PK.unset)
            }];
          for (const {
              channel: bK,
              hasProvided: DK,
              update: JK
            }
            of uK) JK && !0 === UK.properties.$process_person_profile && JK.pending && !DK && !vK && (UK.$set = ga({
            [bK.property]: JK.value
          }, UK.$set));
          const YK = null == iK ? void 0 : iK.$unset;
          YK && (UK.$unset = YK);
          const qK = vK ? void 0 : this._calculate_set_once_properties(null == iK ? void 0 : iK.$set_once, KK !== kw, KK === Ew);
          if (qK && (UK.$set_once = qK), (null == iK ? void 0 : iK._noTruncate) || (gK = this.config.properties_string_max_length, UK = function(KK, wK) {
              const iK = new Set;
              return function KK(pK, aK) {
                if (pK !== Object(pK)) return wK ? wK(pK) : pK;
                if (iK.has(pK)) return;
                let AK;
                if (iK.add(pK), qi(pK)) AK = [], yX(pK, (wK => {
                  AK.push(KK(wK))
                }));
                else {
                  const wK = {};
                  zX(Fi(pK) ? EX(pK) : pK, ((pK, aK) => {
                    iK.has(pK) || (wK[aK] = KK(pK, aK))
                  })), AK = wK
                }
                return AK
              }(KK)
            }(UK, (KK => Ni(KK) ? KK.slice(0, gK) : KK))), UK.timestamp = QK, Hi(null == iK ? void 0 : iK.timestamp) || (UK.properties.$event_time_override_provided = !0, UK.properties.$event_time_override_system_time = rK), vK && (UK.properties = function(KK) {
              let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const iK = {},
                pK = wK => {
                  void 0 !== KK[wK] && (iK[wK] = KK[wK])
                };
              return uA.forEach(pK), wK.forEach(pK), iK
            }(UK.properties, ZU)), KK === hQ || KK === NQ) {
            const iK = null == wK ? void 0 : wK[bQ],
              pK = null == wK ? void 0 : wK[CQ];
            jU({
              id: iK,
              current_iteration: pK
            }), UK.$set = ga(ga({}, UK.$set), {}, {
              [wU({
                id: iK,
                current_iteration: pK
              }, KK === NQ ? "responded" : "dismissed")]: !0
            })
          } else KK === HQ && (UK.$set = ga(ga({}, UK.$set), {}, {
            [DQ]: (new Date).toISOString()
          }));
          var gK;
          if (KK === dQ) {
            const KK = null == wK ? void 0 : wK[eQ];
            KK && (UK.$set = ga(ga({}, UK.$set), {}, {
              [`${fQ}/${KK}`]: (new Date).toISOString()
            }))
          }
          const IK = ga(ga({}, UK.properties.$set), UK.$set);
          if (Li(IK) || this.setPersonPropertiesForFlags(IK), !Di(this.config.before_send)) {
            const KK = this._runBeforeSend(UK);
            if (!KK) return;
            UK = KK, UK.uuid = va(UK.uuid, XV)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && fU(KK) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const LK = uK.filter((KK => {
            let {
              channel: wK,
              update: iK
            } = KK;
            var pK, aK, AK;
            const XK = null !== (pK = null === (aK = UK.$set) || void 0 === aK ? void 0 : aK[wK.property]) && void 0 !== pK ? pK : Ii(null === (AK = UK.properties) || void 0 === AK ? void 0 : AK.$set) ? UK.properties.$set[wK.property] : void 0;
            return (null == iK ? void 0 : iK.pending) && XK === iK.value
          }));
          this._internalEventEmitter.emit("eventCaptured", UK);
          const HK = null !== (pK = null == iK ? void 0 : iK._url) && void 0 !== pK ? pK : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            hK = "recordings" === (null == iK ? void 0 : iK._batchKey) || /\/s\/(?:\?|$)/.test(HK),
            NK = ga(ga(ga({
              method: "POST",
              url: HK,
              data: UK,
              compression: "best-available",
              preferSyncCompression: null == iK ? void 0 : iK.send_instantly,
              timestampMode: hK ? "body" : "capture-body",
              batchKey: null == iK ? void 0 : iK._batchKey
            }, hK && (null === (aK = UK.properties) || void 0 === aK ? void 0 : aK.$session_id) ? {
              batchGroup: UK.properties.$session_id + (UK.properties.$window_id ? `-${UK.properties.$window_id}` : "")
            } : {}), (null == iK ? void 0 : iK.transport) ? {
              transport: iK.transport
            } : {}), LK.length ? {
              fireCallbackOnDrop: !0,
              callback: KK => {
                if (KK.statusCode >= 200 && 300 > KK.statusCode)
                  for (const {
                      channel: wK,
                      update: iK
                    }
                    of LK) this._markMetaIdentifierDelivered(wK, iK.value)
              }
            } : {});
          if (!this.config.request_batching || iK && !(null == iK ? void 0 : iK._batchKey) || (null == iK ? void 0 : iK.send_instantly)) {
            var CK;
            let KK;
            !NK.transport && !NK.callback && Li(null !== (CK = this.config.request_headers) && void 0 !== CK ? CK : {}) && this._isPageUnloading && (KK = "sendBeacon"), this._send_retriable_request(NK, KK)
          } else this._requestQueue.enqueue(NK);
          return UK
        }
        _addCaptureHook(KK) {
          return this.on("eventCaptured", (wK => KK(wK.event, wK)))
        }
        getExtension(KK) {
          var wK;
          return null === (wK = this._browserClientAdapter) || void 0 === wK ? void 0 : wK.getExtension(KK)
        }
        _getBrowserClientAdapter() {
          var KK;
          return null !== (KK = this._browserClientAdapter) && void 0 !== KK ? KK : this._browserClientAdapter = new HU(this)
        }
        _registerExtensionEventProperties(KK) {
          this._extensionEventPropertyProducers.push(KK);
          let wK = !0;
          return () => {
            if (!wK) return;
            wK = !1;
            const iK = this._extensionEventPropertyProducers.indexOf(KK); - 1 !== iK && this._extensionEventPropertyProducers.splice(iK, 1)
          }
        }
        _processCookieIdentityChange() {
          let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var wK, iK, pK;
          return !!(null === (wK = this.persistence) || void 0 === wK ? void 0 : wK.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (pK = this.sessionPersistence) || void 0 === pK || pK.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (iK = this.featureFlags) || void 0 === iK || iK.reset(), KK && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(KK, wK, iK, pK, AK) {
          if (iK = iK || new Date, !this.persistence || !this.sessionPersistence) return wK;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const XK = AK ? void 0 : this.persistence.remove_event_timer(KK);
          let VK = ga({}, wK);
          if (VK.token = this.config.token, VK.$config_defaults = this.config.defaults, this._inCookielessMode() && (VK[Nw] = !0), "$snapshot" === KK) {
            const KK = ga(ga({}, this.persistence.properties()), this.sessionPersistence.properties());
            return VK.distinct_id = KK.distinct_id, (!Ni(VK.distinct_id) && !Ji(VK.distinct_id) || bi(VK.distinct_id)) && ZX.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), VK
          }
          const rK = function(KK, wK, iK) {
            let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var AK, XK, VK, rK;
            if (!Vi) return {};
            const QK = KK ? [...mr, ...wK || []] : [],
              [WK, UK] = Ka(Vi),
              [vK, sK] = function(KK) {
                for (let wK = 0; aa.length > wK; wK++) {
                  const [iK, pK, aK] = aa[wK], AK = KK.match(iK);
                  if (AK) {
                    const wK = aK && KK.match(aK) || AK;
                    return [pK, (null == wK ? void 0 : wK[1]) || ""]
                  }
                }
                return ["", ""]
              }(Vi),
              jK = function() {
                const KK = "u" > typeof navigator ? navigator : void 0;
                return (null == KK ? void 0 : KK.brave) ? {
                  brave: !0
                } : {}
              }(),
              tK = {};
            Hi(iK) || (tK.detectGoogleSearchApp = iK);
            const RK = {},
              cK = null === (AK = navigator) || void 0 === AK || null === (AK = AK.userAgentData) || void 0 === AK ? void 0 : AK.platform,
              PK = null === (XK = navigator) || void 0 === XK ? void 0 : XK.maxTouchPoints,
              uK = null == lw || null === (VK = lw.screen) || void 0 === VK ? void 0 : VK.width,
              YK = null == lw || null === (rK = lw.screen) || void 0 === rK ? void 0 : rK.height,
              qK = null == lw ? void 0 : lw.devicePixelRatio;
            Hi(cK) || (RK.userAgentDataPlatform = cK), Hi(PK) || (RK.maxTouchPoints = PK), Hi(uK) || (RK.screenWidth = uK), Hi(YK) || (RK.screenHeight = YK), Hi(qK) || (RK.devicePixelRatio = qK);
            const gK = SX(GX({
              $os: WK,
              $os_version: UK,
              $browser: kp(Vi, navigator.vendor, jK, tK),
              $webview_app: vK,
              $webview_app_version: sK,
              $device: wa(Vi),
              $device_type: ia(Vi, RK),
              $timezone: fr(),
              $timezone_offset: AQ()
            }), {
              $current_url: zr(pK ? ja(null == wi ? void 0 : wi.href) : null == wi ? void 0 : wi.href, QK, Gr),
              $host: null == wi ? void 0 : wi.host,
              $pathname: null == wi ? void 0 : wi.pathname,
              $raw_user_agent: Vi.length > 1e3 ? Vi.substring(0, 997) + "..." : Vi,
              $browser_version: np(Vi, navigator.vendor, jK, tK),
              $browser_language: Br(),
              $browser_language_prefix: KQ(),
              $screen_height: null == lw ? void 0 : lw.screen.height,
              $screen_width: null == lw ? void 0 : lw.screen.width,
              $viewport_height: null == lw ? void 0 : lw.innerHeight,
              $viewport_width: null == lw ? void 0 : lw.innerWidth,
              $lib: aK.LIB_NAME,
              $lib_version: aK.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return aK.SDK_DIST_CHANNEL && (gK.$sdk_dist_channel = aK.SDK_DIST_CHANNEL), gK
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: KK,
              windowId: wK
            } = this.sessionManager.checkAndGetSessionAndWindowId(AK, iK.getTime(), !0);
            VK.$session_id = KK, VK.$window_id = wK
          }
          this.sessionPropsManager && SX(VK, this.sessionPropsManager.getSessionProps());
          try {
            var QK;
            if (this.sessionRecording) {
              const wK = this.sessionRecording.sdkDebugProperties,
                iK = !this._replayDebugPropertiesPaused && fU(KK);
              for (const KK in wK)(iK || ji(OU, KK)) && (VK[KK] = wK[KK])
            }
            VK.$sdk_debug_retry_queue_size = null === (QK = this._retryQueue) || void 0 === QK ? void 0 : QK.length
          } catch (KK) {
            VK.$sdk_debug_error_capturing_properties = String(KK)
          }
          let WK;
          if (this.requestRouter.region === rU && (VK.$lib_custom_api_host = this.config.api_host), WK = "$pageview" !== KK || AK ? "$pageleave" !== KK || AK ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(iK) : this.pageViewManager.doPageView(iK, pK), VK = SX(VK, WK), "$pageview" === KK && Ki && (VK.title = Ki.title), !Hi(XK)) {
            const KK = iK.getTime() - XK;
            VK.$duration = parseFloat((KK / 1e3).toFixed(3))
          }
          Vi && this.config.opt_out_useragent_filter && (VK.$browser_type = this._is_bot() ? "bot" : "browser");
          const UK = this.persistence.properties(),
            vK = this.sessionPersistence.properties(),
            sK = VK.$groups,
            jK = UK.$groups;
          Ii(sK) && !Li(sK) && (VK.$groups = ga(ga({}, Ii(jK) ? jK : {}), sK)), zX(["$referrer", "$referring_domain"], (KK => {
            KK in UK && delete vK[KK]
          }));
          const tK = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const aK of this._extensionEventPropertyProducers.slice()) try {
              SX(tK, aK())
            } catch (KK) {
              ZX.error("Failed to produce browser extension event properties", KK)
            }
          VK = SX({}, rK, UK, vK, ga(ga({}, tK), VK)), VK.$is_identified = this._isIdentified(), qi(this.config.property_denylist) ? zX(this.config.property_denylist, (function(KK) {
            delete VK[KK]
          })) : ZX.error(MU + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const RK = this.config.sanitize_properties;
          RK && (ZX.error(JU), VK = RK(VK, KK));
          const cK = this._hasPersonProcessing();
          return VK.$process_person_profile = cK, cK && !AK && this._requirePersonProcessing("_calculate_event_properties"), VK
        }
        _calculate_set_once_properties(KK) {
          let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var pK;
          if (!this.persistence || !this._hasPersonProcessing()) return KK;
          if (this._personProcessingSetOncePropertiesSent && !iK) return KK;
          const aK = this.persistence.get_initial_props(),
            AK = null === (pK = this.sessionPropsManager) || void 0 === pK ? void 0 : pK.getSetOnceProps();
          let XK = SX({}, aK, AK || {}, KK || {});
          const VK = this.config.sanitize_properties;
          return VK && (ZX.error(JU), XK = VK(XK, "$set_once")), wK && (this._personProcessingSetOncePropertiesSent = !0), Li(XK) ? void 0 : XK
        }
        register(KK, wK) {
          var iK;
          null === (iK = this.persistence) || void 0 === iK || iK.register(KK, wK)
        }
        register_once(KK, wK, iK) {
          var pK;
          null === (pK = this.persistence) || void 0 === pK || pK.register_once(KK, wK, iK)
        }
        register_for_session(KK) {
          var wK, iK;
          null === (wK = this.persistence) || void 0 === wK || wK.syncCookieProperties(), this._processCookieIdentityChange(), null === (iK = this.sessionPersistence) || void 0 === iK || iK.register(KK), Object.keys(KK).forEach((KK => this._sessionRegisteredPropKeys.add(KK))), this._persistSessionRegisteredPropKeys()
        }
        unregister(KK) {
          var wK;
          null === (wK = this.persistence) || void 0 === wK || wK.unregister(KK)
        }
        unregister_for_session(KK) {
          var wK;
          null === (wK = this.sessionPersistence) || void 0 === wK || wK.unregister(KK), this._sessionRegisteredPropKeys.delete(KK), this._persistSessionRegisteredPropKeys()
        }
        _register_single(KK, wK) {
          this.register({
            [KK]: wK
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((KK => {
            var wK;
            null === (wK = this.sessionPersistence) || void 0 === wK || wK.unregister(KK)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var KK;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (KK = this.sessionPersistence) || void 0 === KK ? void 0 : KK._disabled) || !NV._is_supported()) return void NV._remove(this._sessionRegisteredPropertiesStorageKey);
          const wK = [];
          this._sessionRegisteredPropKeys.forEach((KK => wK.push(KK))), wK.length > 0 ? NV._set(this._sessionRegisteredPropertiesStorageKey, wK) : NV._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(KK, wK) {
          var iK;
          return null === (iK = this.featureFlags) || void 0 === iK ? void 0 : iK.getFeatureFlag(KK, wK)
        }
        getFeatureFlagPayload(KK) {
          var wK;
          return null === (wK = this.featureFlags) || void 0 === wK ? void 0 : wK.getFeatureFlagPayload(KK)
        }
        getFeatureFlagResult(KK, wK) {
          var iK;
          return null === (iK = this.featureFlags) || void 0 === iK ? void 0 : iK.getFeatureFlagResult(KK, wK)
        }
        getAllFeatureFlags() {
          var KK, wK;
          return null !== (KK = null === (wK = this.featureFlags) || void 0 === wK ? void 0 : wK.getAllFeatureFlags()) && void 0 !== KK ? KK : []
        }
        isFeatureEnabled(KK, wK) {
          var iK, pK;
          return null !== (iK = null === (pK = this.featureFlags) || void 0 === pK ? void 0 : pK.isFeatureEnabled(KK, wK)) && void 0 !== iK ? iK : null == wK ? void 0 : wK.defaultValue
        }
        reloadFeatureFlags() {
          var KK;
          null === (KK = this.featureFlags) || void 0 === KK || KK.reloadFeatureFlags()
        }
        updateFlags(KK, wK, iK) {
          var pK;
          null === (pK = this.featureFlags) || void 0 === pK || pK.updateFlags(KK, wK, iK)
        }
        updateEarlyAccessFeatureEnrollment(KK, wK, iK) {
          var pK;
          null === (pK = this.featureFlags) || void 0 === pK || pK.updateEarlyAccessFeatureEnrollment(KK, wK, iK)
        }
        getEarlyAccessFeatures(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            iK = arguments.length > 2 ? arguments[2] : void 0;
          var pK;
          return null === (pK = this.featureFlags) || void 0 === pK ? void 0 : pK.getEarlyAccessFeatures(KK, wK, iK)
        }
        on(KK, wK) {
          return this._internalEventEmitter.on(KK, wK)
        }
        onFeatureFlags(KK) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(KK) : (KK([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(KK) {
          return this.surveys ? this.surveys.onSurveysLoaded(KK) : (KK([], {
            isLoaded: !1,
            error: DU
          }), () => {})
        }
        onSessionId(KK) {
          var wK, iK;
          return null !== (wK = null === (iK = this.sessionManager) || void 0 === iK ? void 0 : iK.onSessionId(KK)) && void 0 !== wK ? wK : () => {}
        }
        getSurveys(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(KK, wK) : KK([], {
            isLoaded: !1,
            error: DU
          })
        }
        getActiveMatchingSurveys(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(KK, wK) : KK([], {
            isLoaded: !1,
            error: DU
          })
        }
        onActiveMatchingSurveysChanged(KK) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(KK) : (KK([], {
            isLoaded: !1,
            error: DU
          }), () => {})
        }
        renderSurvey(KK, wK) {
          var iK;
          null === (iK = this.surveys) || void 0 === iK || iK.renderSurvey(KK, wK)
        }
        displaySurvey(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU;
          var iK;
          null === (iK = this.surveys) || void 0 === iK || iK.displaySurvey(KK, wK)
        }
        cancelPendingSurvey(KK) {
          var wK;
          null === (wK = this.surveys) || void 0 === wK || wK.cancelPendingSurvey(KK)
        }
        canRenderSurvey(KK) {
          var wK, iK;
          return null !== (wK = null === (iK = this.surveys) || void 0 === iK ? void 0 : iK.canRenderSurvey(KK)) && void 0 !== wK ? wK : {
            visible: !1,
            disabledReason: DU
          }
        }
        canRenderSurveyAsync(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var iK, pK;
          return null !== (iK = null === (pK = this.surveys) || void 0 === pK ? void 0 : pK.canRenderSurveyAsync(KK, wK)) && void 0 !== iK ? iK : Promise.resolve({
            visible: !1,
            disabledReason: DU
          })
        }
        _validateIdentifyId(KK) {
          return !KK || bi(KK) ? (ZX.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === KK ? (ZX.critical(`The string "${KK}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(KK.toLowerCase()) && !["undefined", "null"].includes(KK.toLowerCase()) || (ZX.critical(`The string "${KK}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(KK, wK, iK) {
          if (!this.__loaded || !this.persistence) return ZX.uninitializedWarning("posthog.identify");
          if (Ji(KK) && (KK = KK.toString(), ZX.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(KK)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const pK = this.get_distinct_id(),
            aK = this.persistence.syncCookieProperties() && this.get_distinct_id() !== pK,
            AK = this._processCookieIdentityChange(!1),
            XK = this.persistence._beginCookieSyncSuppression();
          let VK = !1;
          try {
            const pK = this.get_distinct_id();
            this.register({
              $user_id: KK
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: pK
            }, ""), KK !== pK && KK !== this.get_property("__alias") && (this.unregister(hK), this.register({
              distinct_id: KK
            }));
            const XK = (this.persistence.get_property("$user_state") || "anonymous") === yw,
              QK = KK !== pK,
              WK = !QK && XK;
            if (QK && XK) {
              var rK;
              const aK = this.config.reuseAnonymousId ? {
                distinct_id: KK
              } : {
                distinct_id: KK,
                $anon_distinct_id: pK
              };
              this.persistence.set_property(uw, zw), this.setPersonPropertiesForFlags({
                $set: wK || {},
                $set_once: iK || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", aK, {
                $set: wK || {},
                $set_once: iK || {}
              }) && (this._cachedPersonProperties = VU(KK, wK, iK)), null === (rK = this.featureFlags) || void 0 === rK || rK.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : pK)
            } else if (WK) {
              this.persistence.set_property(uw, zw);
              const pK = wK || {},
                aK = iK || {};
              this.setPersonPropertiesForFlags({
                $set: pK,
                $set_once: aK
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: pK,
                $set_once: aK
              }) && (this._cachedPersonProperties = VU(KK, wK, iK))
            } else(wK || iK) && this.setPersonProperties(wK, iK);
            QK || aK || AK ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(RK)) : WK && (wK || iK) && this.reloadFeatureFlags(), VK = !0
          } finally {
            XK && this.persistence._endCookieSyncSuppression(VK)
          }
        }
        setPersonProperties(KK, wK) {
          if (!KK && !wK) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const iK = VU(this.get_distinct_id(), KK, wK);
          this._cachedPersonProperties !== iK ? (this.setPersonPropertiesForFlags({
            $set: KK || {},
            $set_once: wK || {}
          }, !0), this.capture("$set", {
            $set: KK || {},
            $set_once: wK || {}
          }) && (this._cachedPersonProperties = iK)) : ZX.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(KK) {
          var wK;
          const iK = (qi(KK) ? KK : [KK]).filter((KK => Ni(KK) && KK.length > 0));
          0 !== iK.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (wK = this.featureFlags) || void 0 === wK || wK.unsetPersonPropertiesForFlags(iK, !0), this.capture("$set", {
            $unset: iK
          }), this._cachedPersonProperties = null)
        }
        group(KK, wK, iK) {
          var pK;
          if (!KK || !wK) return void ZX.error("posthog.group requires a group type and group key");
          null === (pK = this.persistence) || void 0 === pK || pK.syncCookieProperties(), this._processCookieIdentityChange();
          const aK = this.getGroups(),
            AK = aK[KK] !== wK;
          if (AK && this.resetGroupPropertiesForFlags(KK), this.register({
              $groups: ga(ga({}, aK), {}, {
                [KK]: wK
              })
            }), (AK || iK) && this._hasPersonProcessing()) {
            const pK = {
              $group_type: KK,
              $group_key: wK
            };
            iK && (pK.$group_set = iK), this.capture(kw, pK)
          }
          iK && this.setGroupPropertiesForFlags({
            [KK]: iK
          }), AK && !iK && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(KK) {
          let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var iK;
          null === (iK = this.featureFlags) || void 0 === iK || iK.setPersonPropertiesForFlags(KK, wK)
        }
        resetPersonPropertiesForFlags() {
          let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var wK;
          null === (wK = this.featureFlags) || void 0 === wK || wK.resetPersonPropertiesForFlags(KK)
        }
        setGroupPropertiesForFlags(KK) {
          let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var iK;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (iK = this.featureFlags) || void 0 === iK || iK.setGroupPropertiesForFlags(KK, wK))
        }
        resetGroupPropertiesForFlags(KK) {
          var wK;
          null === (wK = this.featureFlags) || void 0 === wK || wK.resetGroupPropertiesForFlags(KK)
        }
        reset(KK) {
          const wK = Oi(KK) ? KK : null == KK ? void 0 : KK.resetDeviceID,
            iK = Oi(KK) || null == KK ? void 0 : KK.bootstrap;
          this._reset(wK, !1, iK)
        }
        _reset(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            iK = arguments.length > 2 ? arguments[2] : void 0;
          var pK, aK, AK, XK, VK, rK;
          if (ZX.info("reset"), !this.__loaded) return ZX.uninitializedWarning("posthog.reset");
          const QK = null == iK ? void 0 : iK.sessionID;
          this.config.bootstrap = iK || (null === (pK = this._originalUserConfig) || void 0 === pK ? void 0 : pK.bootstrap) || {}, null === (aK = this.featureFlags) || void 0 === aK || null === (AK = aK.updateConfig) || void 0 === AK || AK.call(aK, this.config, this._shouldDisableFlags());
          const WK = this.get_property(LK),
            UK = this.get_property(HK),
            vK = this.get_property(SK);
          null === (XK = this.sessionRecording) || void 0 === XK || XK.flushBeforeIdentityReset();
          const sK = this.is_capturing();
          wK || this.consent.reset(), wK || !sK || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const jK = null === (VK = this.persistence) || void 0 === VK || null === (rK = VK._beginCookieSyncSuppression) || void 0 === rK ? void 0 : rK.call(VK),
            tK = this._isConsentTransition;
          this._isConsentTransition = tK || wK;
          let RK = !1;
          try {
            var cK, PK, uK, YK, qK, gK, IK, hK, NK, bK, CK, DK, JK;
            if (null === (cK = this.persistence) || void 0 === cK || cK.clear(), null === (PK = this.sessionPersistence) || void 0 === PK || PK.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Hi(vK) || null === (bK = this.persistence) || void 0 === bK || bK.register({
                $session_recording_remote_config: vK
              }), null === (uK = this.surveys) || void 0 === uK || uK.reset(), null === (YK = this.featureFlags) || void 0 === YK || YK.reset(), null === (qK = this.conversations) || void 0 === qK || qK.reset(), null === (gK = this.logs) || void 0 === gK || gK.reset(), null === (IK = this.metrics) || void 0 === IK || IK.reset(), null === (hK = this.persistence) || void 0 === hK || hK.set_property("$user_state", "anonymous"), null === (NK = this.sessionManager) || void 0 === NK || NK.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: hw,
              $device_id: null
            }, "");
            else {
              const wK = this.config.get_device_id(XV());
              this.register_once({
                distinct_id: wK,
                $device_id: KK ? wK : WK
              }, ""), KK || Hi(UK) || this.register({
                [HK]: UK
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), iK && (iK.distinctID && !this._inCookielessMode() && (null === (JK = this.persistence) || void 0 === JK || JK.set_property("$user_state", iK.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: iK.distinctID
              })), null === (CK = this.featureFlags) || void 0 === CK || CK.initialize(), !Di(QK) && !(null === (DK = this.sessionManager) || void 0 === DK ? void 0 : DK.setBootstrapSessionId(QK, !0)))) {
              const KK = ga({}, iK);
              delete KK.sessionID, this.config.bootstrap = KK
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, RK = !0
          } finally {
            var MK, OK;
            this._isConsentTransition = tK, jK && (null === (MK = this.persistence) || void 0 === MK || null === (OK = MK._endCookieSyncSuppression) || void 0 === OK || OK.call(MK, RK))
          }
          this.reloadFeatureFlags()
        }
        shutdown(KK) {
          var wK = this;
          return Ti((function*() {
            if (!wK.__loaded) return void ZX.uninitializedWarning("posthog.shutdown");
            wK._isShutdown = !0, clearTimeout(wK._extensionInitTimeout), wK._extensionInitTimeout = void 0;
            const KK = wK._featureFlagsReloadingUnsubscribe;
            wK._featureFlagsReloadingUnsubscribe = void 0;
            for (const iK of [() => {
                var KK;
                return null === (KK = wK.sessionRecording) || void 0 === KK ? void 0 : KK.dispose()
              }, () => {
                var KK;
                return null === (KK = wK.logs) || void 0 === KK ? void 0 : KK.flushLogs("sendBeacon")
              }, () => {
                var KK;
                return null === (KK = wK.metrics) || void 0 === KK ? void 0 : KK.flush("sendBeacon")
              }, () => {
                var KK;
                return null === (KK = wK.metrics) || void 0 === KK ? void 0 : KK.dispose()
              }, () => {
                var KK;
                return null === (KK = wK.logs) || void 0 === KK ? void 0 : KK.dispose()
              }, () => {
                var KK;
                return null === (KK = wK.surveys) || void 0 === KK ? void 0 : KK.dispose()
              }, () => {
                var KK;
                return null === (KK = wK.autocapture) || void 0 === KK ? void 0 : KK.dispose()
              }, () => null == KK ? void 0 : KK(), () => {
                var KK;
                return null === (KK = wK._requestQueue) || void 0 === KK ? void 0 : KK.unload()
              }, () => {
                var KK;
                return null === (KK = wK._retryQueue) || void 0 === KK ? void 0 : KK.unload()
              }, () => {
                var KK;
                return null === (KK = wK.featureFlags) || void 0 === KK ? void 0 : KK.destroy()
              }, () => {
                var KK;
                return null === (KK = wK.persistence) || void 0 === KK ? void 0 : KK.destroy()
              }, () => {
                var KK;
                return null === (KK = wK.sessionPersistence) || void 0 === KK ? void 0 : KK.destroy()
              }]) try {
              const KK = iK();
              KK && gi(KK.then) && KK.then(void 0, (KK => {
                ZX.error("Error during shutdown", KK)
              }))
            } catch (KK) {
              ZX.error("Error during shutdown", KK)
            }
          }))()
        }
        setIdentity(KK, wK) {
          var iK;
          delete this.config.identity_claims, this.config.identity_distinct_id = KK, this.config.identity_hash = wK, this.alias(KK), null === (iK = this.conversations) || void 0 === iK || iK._onIdentityChanged()
        }
        clearIdentity() {
          var KK;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (KK = this.conversations) || void 0 === KK || KK._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var KK, wK;
          return null !== (KK = null === (wK = this.sessionManager) || void 0 === wK ? void 0 : wK.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== KK ? KK : ""
        }
        get_session_replay_url(KK) {
          if (!this.sessionManager) return "";
          const {
            sessionId: wK,
            sessionStartTimestamp: iK
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let pK = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${wK}`);
          if ((null == KK ? void 0 : KK.withTimestamp) && iK) {
            var aK;
            const wK = null !== (aK = KK.timestampLookBack) && void 0 !== aK ? aK : 10;
            if (!iK) return pK;
            pK += `?t=${Math.max(Math.floor(((new Date).getTime()-iK)/1e3)-wK,0)}`
          }
          return pK
        }
        alias(KK, wK) {
          return KK === this.get_property("$people_distinct_id") ? (ZX.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Hi(wK) && (wK = this.get_distinct_id()), KK !== wK ? (this._register_single(hK, KK), this.capture("$create_alias", {
            alias: KK,
            distinct_id: wK
          })) : (ZX.warn("alias matches current distinct_id - skipping api call."), this.identify(KK), -1)) : void 0
        }
        set_config(KK) {
          const wK = ga({}, this.config);
          if (Ii(KK)) {
            var iK, pK, aK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK;
            SX(this.config, mU(KK));
            const qK = this._is_persistence_disabled();
            if (this.persistence) {
              const KK = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var cK, PK;
              if (KK && this.sessionPersistence !== this.persistence && (null === (cK = this.sessionPersistence) || void 0 === cK || cK.remove(), null === (PK = this.sessionPersistence) || void 0 === PK || PK.destroy()), this.persistence.update_config(this.config, wK, qK), KK) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new PQ(ga(ga({}, this.config), {}, {
                persistence: "sessionStorage"
              }), qK, !1);
              else {
                var uK;
                null === (uK = this.sessionPersistence) || void 0 === uK || uK.update_config(ga(ga({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), ga(ga({}, wK), {}, {
                  persistence: "sessionStorage"
                }), qK)
              }
            }
            const gK = this._checkLocalStorageForDebug(this.config.debug);
            var YK;
            Oi(gK) && (this.config.debug = gK), Oi(this.config.debug) && (this.config.debug ? (AK.DEBUG = !0, sV._is_supported() && sV._set("ph_debug", !0), ZX.info("set_config", {
              config: KK,
              oldConfig: wK,
              newConfig: ga({}, this.config)
            })) : (AK.DEBUG = !1, sV._is_supported() && sV._remove("ph_debug"))), null === (iK = this.featureFlags) || void 0 === iK || null === (pK = iK.updateConfig) || void 0 === pK || pK.call(iK, this.config, this._shouldDisableFlags()), null === (aK = this.exceptionObserver) || void 0 === aK || aK.onConfigChange(), null === (XK = this.exceptions) || void 0 === XK || XK.onConfigChange(), null === (VK = this.metrics) || void 0 === VK || VK.onConfigChange(), null === (rK = this.webMCP) || void 0 === rK || rK.startIfEnabled(), null === (QK = this.sessionRecording) || void 0 === QK || QK.startIfEnabledOrStop(), null === (WK = this.tracingHeaders) || void 0 === WK || WK.startIfEnabledOrStop(), null === (UK = this.autocapture) || void 0 === UK || UK.startIfEnabled(), null === (vK = this.heatmaps) || void 0 === vK || vK.startIfEnabled(), ("capture_pageview" in KK || "disable_capture_url_hashes" in KK) && (null === (YK = this.historyAutocapture) || void 0 === YK || YK.startIfEnabledOrStop()), null === (sK = this.exceptionObserver) || void 0 === sK || sK.startIfEnabledOrStop(), null === (jK = this.deadClicksAutocapture) || void 0 === jK || jK.startIfEnabledOrStop(), null === (tK = this.surveys) || void 0 === tK || tK.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (RK = this.externalIntegrations) || void 0 === RK || RK.startIfEnabledOrStop(), !wK.segment && this.config.segment && this.persistence && hr(this, bU, !1)
          }
        }
        _overrideSDKInfo(KK, wK) {
          AK.LIB_NAME = KK, AK.LIB_VERSION = wK
        }
        startSessionRecording(KK) {
          const wK = !0 === KK,
            iK = {
              sampling: wK || !!(null == KK ? void 0 : KK.sampling),
              linked_flag: wK || !!(null == KK ? void 0 : KK.linked_flag),
              url_trigger: wK || !!(null == KK ? void 0 : KK.url_trigger),
              event_trigger: wK || !!(null == KK ? void 0 : KK.event_trigger)
            };
          var pK, aK, AK, XK, VK;
          Object.values(iK).some(Boolean) && (null === (pK = this.sessionManager) || void 0 === pK || pK.checkAndGetSessionAndWindowId(), iK.sampling && (null === (aK = this.sessionRecording) || void 0 === aK || aK.overrideSampling()), iK.linked_flag && (null === (AK = this.sessionRecording) || void 0 === AK || AK.overrideLinkedFlag()), iK.url_trigger && (null === (XK = this.sessionRecording) || void 0 === XK || XK.overrideTrigger("url")), iK.event_trigger && (null === (VK = this.sessionRecording) || void 0 === VK || VK.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var KK;
          return !!(null === (KK = this.sessionRecording) || void 0 === KK ? void 0 : KK.started)
        }
        captureException(KK, wK) {
          try {
            if (!this.exceptions) return;
            const iK = this.exceptions.buildProperties(KK, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(ga(ga({}, iK), wK))
          } catch (KK) {
            return
          }
        }
        addExceptionStep(KK, wK) {
          var iK;
          null === (iK = this.exceptions) || void 0 === iK || iK.addExceptionStep(KK, wK)
        }
        captureLog(KK) {
          var wK;
          null === (wK = this.logs) || void 0 === wK || wK.captureLog(KK)
        }
        get logger() {
          var wK, iK;
          return null !== (wK = null === (iK = this.logs) || void 0 === iK ? void 0 : iK.logger) && void 0 !== wK ? wK : KK._noopLogger
        }
        startExceptionAutocapture(KK) {
          this.set_config({
            capture_exceptions: null == KK || KK
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(KK) {
          var wK, iK;
          return null !== (wK = null === (iK = this.toolbar) || void 0 === iK ? void 0 : iK.loadToolbar(KK)) && void 0 !== wK && wK
        }
        get_property(KK) {
          var wK;
          return null === (wK = this.persistence) || void 0 === wK ? void 0 : wK.props[KK]
        }
        getSessionProperty(KK) {
          var wK;
          return null === (wK = this.sessionPersistence) || void 0 === wK ? void 0 : wK.props[KK]
        }
        toString() {
          var KK;
          let wK = null !== (KK = this.config.name) && void 0 !== KK ? KK : xU;
          return wK !== xU && (wK = "posthog." + wK), wK
        }
        _isIdentified() {
          var KK, wK;
          return "identified" === (null === (KK = this.persistence) || void 0 === KK ? void 0 : KK.get_property("$user_state")) || "identified" === (null === (wK = this.sessionPersistence) || void 0 === wK ? void 0 : wK.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var KK, wK;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Li(this.getGroups()) && !(null === (KK = this.persistence) || void 0 === KK || null === (KK = KK.props) || void 0 === KK ? void 0 : KK.__alias) && !(null === (wK = this.persistence) || void 0 === wK || null === (wK = wK.props) || void 0 === wK ? void 0 : wK.$epp))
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
        _requirePersonProcessing(KK) {
          return "never" === this.config.person_profiles ? (ZX.error(KK + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Hw, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const KK = this.consent.isOptedOut();
          return this.config.disable_persistence || KK && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var KK, wK;
          const iK = this._is_persistence_disabled();
          var pK, aK, AK;
          return this.is_capturing() || null === (pK = this.logs) || void 0 === pK || pK._onOptOut(), (null === (KK = this.persistence) || void 0 === KK ? void 0 : KK._disabled) !== iK && (null === (aK = this.persistence) || void 0 === aK || aK.set_disabled(iK)), (null === (wK = this.sessionPersistence) || void 0 === wK ? void 0 : wK._disabled) !== iK && (null === (AK = this.sessionPersistence) || void 0 === AK || AK.set_disabled(iK)), this._persistSessionRegisteredPropKeys(), iK
        }
        opt_in_capturing(wK) {
          var iK;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var pK, aK, AK, XK, VK, rK;
              null === (pK = this.sessionRecording) || void 0 === pK || pK.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (aK = this.sessionManager) || void 0 === aK || aK.destroy(), null === (AK = this.pageViewManager) || void 0 === AK || AK.destroy(), this.sessionManager = new nW(this), this.pageViewManager = new Dr(this), this.persistence && (this.sessionPropsManager = new GW(this, this.sessionManager, this.persistence));
              const wK = null !== (XK = null === (VK = this.config.__extensionClasses) || void 0 === VK ? void 0 : VK.sessionRecording) && void 0 !== XK ? XK : null === (rK = KK.__defaultExtensionClasses) || void 0 === rK ? void 0 : rK.sessionRecording;
              var QK, WK;
              wK && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new wK(this)), this._lastRemoteConfig && (null === (QK = this.sessionRecording) || void 0 === QK || null === (WK = QK.onRemoteConfig) || void 0 === WK || WK.call(QK, this._lastRemoteConfig)))
            }
            var UK, vK;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (iK = this.sessionRecording) || void 0 === iK || iK.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (UK = this.surveys) || void 0 === UK || UK.loadIfEnabled()), (Hi(null == wK ? void 0 : wK.captureEventName) || (null == wK ? void 0 : wK.captureEventName)) && this.capture(null !== (vK = null == wK ? void 0 : wK.captureEventName) && void 0 !== vK ? vK : "$opt_in", null == wK ? void 0 : wK.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else ZX.warn(CU)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : ZX.warn(CU)
        }
        _enterCookielessMode() {
          var KK, wK;
          const iK = this.sessionRecording;
          null == iK || iK.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: hw,
            $device_id: null
          }), this._removeExtension(iK), this.sessionRecording = void 0, null === (KK = this.sessionManager) || void 0 === KK || KK.destroy(), null === (wK = this.pageViewManager) || void 0 === wK || wK.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const KK = this.consent.consent;
          return 1 === KK ? "granted" : 0 === KK ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Bw ? BW(Bw, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          Ki && ("visible" === Ki.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Tw, {
            title: Ki.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (Ki.removeEventListener(qK, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), nX(Ki, qK, this._visibilityStateListener)))
        }
        debug(KK) {
          !1 === KK ? (null == lw || lw.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == lw || lw.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const KK = this._originalUserConfig || {};
          return "advanced_disable_flags" in KK ? !!KK.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ZX.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(KK, wK, iK, pK, aK) {
            const AK = wK in KK && !Di(KK[wK]),
              XK = iK in KK && !Di(KK[iK]);
            return AK ? KK[wK] : !!XK && (aK && aK.warn(`Config field '${iK}' is deprecated. Please use '${wK}' instead. The old field will be removed in a future major version.`), KK[iK])
          }(KK, "advanced_disable_flags", "advanced_disable_decide", 0, ZX)
        }
        _runBeforeSend(KK) {
          var wK;
          if (Di(this.config.before_send)) return KK;
          const iK = Object.keys(null !== (wK = KK.properties) && void 0 !== wK ? wK : {}).filter(fi),
            pK = qi(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let aK = KK;
          for (const AK of pK) try {
            if (aK = AK(aK), Di(aK)) {
              const wK = `Event '${KK.event}' was rejected in beforeSend function`;
              return di(KK.event) ? ZX.warn(`${wK}. This can cause unexpected behavior.`) : ZX.info(wK), null
            }
            aK.properties && !Li(aK.properties) || ZX.warn(`Event '${KK.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (wK) {
            return ZX.error(`Error in beforeSend function for event '${KK.event}':`, wK), null
          }
          for (const AK of iK)
            if (aK.properties && Di(aK.properties[AK])) return ZX.warn(`Event '${KK.event}' had its '${AK}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return aK
        }
        getPageViewId() {
          var KK;
          return null === (KK = this.pageViewManager._currentPageview) || void 0 === KK ? void 0 : KK.pageViewId
        }
        captureTraceFeedback(KK, wK) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(KK),
            $ai_feedback_text: wK
          })
        }
        captureTraceMetric(KK, wK, iK) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(KK),
            $ai_metric_name: wK,
            $ai_metric_value: String(iK)
          })
        }
        _checkLocalStorageForDebug(KK) {
          const wK = Oi(KK) && !KK,
            iK = sV._is_supported() && "true" === sV._get("ph_debug");
          return !wK && (!!iK || KK)
        }
      };
    GU.__defaultExtensionClasses = {}, GU._noopLogger = (() => {
        const KK = () => {};
        return {
          trace: KK,
          debug: KK,
          info: KK,
          warn: KK,
          error: KK,
          fatal: KK
        }
      })(),
      function(KK, wK) {
        for (let iK = 0; wK.length > iK; iK++) KK.prototype[wK[iK]] = TX(KK.prototype[wK[iK]])
      }(GU, ["identify"]);
    var EU = class {
      constructor(KK) {
        this.disabled = !1 === KK;
        const wK = Ii(KK) ? KK : {};
        this.thresholdPx = wK.threshold_px || 30, this.timeoutMs = wK.timeout_ms || 1e3, this.clickCount = wK.click_count || 3, this.clicks = []
      }
      isRageClick(KK, wK, iK) {
        if (this.disabled) return !1;
        const pK = this.clicks[this.clicks.length - 1];
        if (pK && Math.abs(KK - pK.x) + Math.abs(wK - pK.y) < this.thresholdPx && this.timeoutMs > iK - pK.timestamp) {
          if (this.clicks.push({
              x: KK,
              y: wK,
              timestamp: iK
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: KK,
          y: wK,
          timestamp: iK
        }];
        return !1
      }
    };
    const kU = "$copy_autocapture",
      lU = xX("[AutoCapture]");

    function nU(KK, wK) {
      return wK.length > KK ? wK.slice(0, KK) + "..." : wK
    }

    function BU(KK) {
      if (KK.previousElementSibling) return KK.previousElementSibling;
      let wK = KK;
      do {
        wK = wK.previousSibling
      } while (wK && !JV(wK));
      return wK
    }
    var Kv = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(KK) {
          var wK;
          if (!Vr(KK)) return !0;
          const iK = null !== (wK = this._refreshConfig().css_selector_ignorelist) && void 0 !== wK ? wK : TV,
            pK = new Set;
          let aK = KK;
          for (; aK;) {
            if (pK.size >= 1e3 || pK.has(aK)) return !0;
            pK.add(aK);
            const KK = aK,
              wK = oV(KK);
            if (ji(wK, "ph-no-capture") || ji(wK, "ph-sensitive") || rr(KK) || iK.some((wK => zV(KK, wK)))) return !0;
            const AK = aK.parentNode;
            aK = dV(AK) ? AK.host : AK && JV(AK) ? AK : null
          }
          return !1
        }
        _trackPointer(KK) {
          if (!this.isEnabled || "pointercancel" === KK.type) return void this._clearPointer();
          if ("pointerdown" === KK.type) {
            this._clearPointer();
            const iK = xV(KK);
            var wK;
            return void(KK.isPrimary && 0 === KK.button && !KK.ctrlKey && iK && JV(iK) && (this._pointerDown = {
              target: iK,
              excluded: this._isExcludedPointerTarget(iK),
              id: KK.pointerId,
              x: KK.clientX,
              y: KK.clientY,
              released: !1,
              distinctId: null === (wK = this._client) || void 0 === wK ? void 0 : wK.distinctId
            }))
          }
          const iK = this._pointerDown;
          iK && (KK.pointerId !== iK.id || Math.abs(KK.clientX - iK.x) > 5 || Math.abs(KK.clientY - iK.y) > 5 ? this._clearPointer() : "pointerup" === KK.type && (iK.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(KK) {
          var wK;
          const iK = this._pointerDown;
          this._clearPointer();
          const pK = xV(KK);
          if ((null == iK ? void 0 : iK.released) && iK.target.isConnected && iK.distinctId === (null === (wK = this._client) || void 0 === wK ? void 0 : wK.distinctId) && KK.pointerId === iK.id && (KK.detail > 0 || "touch" === KK.pointerType || "pen" === KK.pointerType) && 0 === KK.button && 5 >= Math.abs(KK.clientX - iK.x) && 5 >= Math.abs(KK.clientY - iK.y) && pK && (MV(pK, "html") || MV(pK, "body"))) {
            var aK;
            if (iK.excluded) return null;
            const KK = null !== (aK = this._refreshConfig().css_selector_ignorelist) && void 0 !== aK ? aK : TV;
            return [pK, null == Ki ? void 0 : Ki.documentElement, null == Ki ? void 0 : Ki.body].some((wK => {
              if (!wK) return !1;
              const iK = oV(wK);
              return ji(iK, "ph-no-capture") || ji(iK, "ph-sensitive") || !Vr(wK) || rr(wK) || KK.some((KK => zV(wK, KK)))
            })) ? null : iK.target
          }
        }
        constructor(KK) {
          this._configSource = KK, this.name = YU, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new EU(this._config.rageclick), this._elementSelectors = null
        }
        setup(KK) {
          this._compileUrlPatterns(), this._client = KK;
          const wK = KK.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? wK.dispose() : (this._remoteConfigSubscription = wK, this.startIfEnabled())
        }
        dispose() {
          var KK;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (KK = this._remoteConfigSubscription) || void 0 === KK || KK.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var KK, wK;
          return this._refreshConfig(), this._config.url_allowlist = null === (KK = this._config.url_allowlist) || void 0 === KK ? void 0 : KK.map((KK => new RegExp(KK))), this._config.url_ignorelist = null === (wK = this._config.url_ignorelist) || void 0 === wK ? void 0 : wK.map((KK => new RegExp(KK))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void lU.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!lw || !Ki) return;
          const KK = this._domEventHandler = KK => {
            KK = KK || (null == lw ? void 0 : lw.event);
            try {
              if ("blur" === KK.type) return void this._clearPointer();
              if (0 === KK.type.indexOf("pointer")) return void this._trackPointer(KK);
              const wK = "click" === KK.type ? this._recoverClickTarget(KK) : void 0;
              if (Ci(wK)) return;
              this._captureEvent(KK, "$autocapture", wK)
            } catch (KK) {
              lU.error("Failed to capture event", KK)
            }
          };
          if (nX(lw, "blur", KK), nX(Ki, "submit", KK, {
              capture: !0
            }), nX(Ki, "change", KK, {
              capture: !0
            }), nX(Ki, "click", KK, {
              capture: !0
            }), zX(["pointerdown", "pointermove", "pointerup", "pointercancel"], (wK => {
              nX(Ki, wK, KK, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const KK = this._copiedTextHandler = KK => {
              KK = KK || (null == lw ? void 0 : lw.event);
              try {
                this._captureEvent(KK, kU)
              } catch (KK) {
                lU.error("Failed to capture clipboard event", KK)
              }
            };
            nX(Ki, "copy", KK, {
              capture: !0
            }), nX(Ki, "cut", KK, {
              capture: !0
            }), nX(Ki, "paste", KK, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == lw || lw.removeEventListener("blur", this._domEventHandler), zX(["pointerdown", "pointermove", "pointerup", "pointercancel"], (KK => {
            null == Ki || Ki.removeEventListener(KK, this._domEventHandler, !0)
          })), null == Ki || Ki.removeEventListener("submit", this._domEventHandler, !0), null == Ki || Ki.removeEventListener("change", this._domEventHandler, !0), null == Ki || Ki.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == Ki || Ki.removeEventListener("copy", this._copiedTextHandler, !0), null == Ki || Ki.removeEventListener("cut", this._copiedTextHandler, !0), null == Ki || Ki.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(KK) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !KK.ok) return void this.startIfEnabled();
          const wK = KK.config;
          wK.elementsChainAsString && (this._elementsChainAsString = wK.elementsChainAsString);
          const iK = wK.autocapture_opt_out;
          var pK;
          Oi(iK) && (null === (pK = this._client) || void 0 === pK || pK.kv.set("$autocapture_disabled_server_side", iK), this._isDisabledServerSide = iK), this.startIfEnabled()
        }
        setElementSelectors(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          KK.size ? this._elementSelectorsByOwner.set(wK, new Set(KK)) : this._elementSelectorsByOwner.delete(wK);
          const iK = new Set;
          this._elementSelectorsByOwner.forEach((KK => {
            KK.forEach((KK => iK.add(KK)))
          })), this._elementSelectors = iK
        }
        getElementSelectors(KK, wK) {
          var iK;
          const pK = [];
          return null === (iK = this._elementSelectors) || void 0 === iK || iK.forEach((iK => {
            const aK = null == Ki ? void 0 : Ki.querySelectorAll(iK);
            null == aK || aK.forEach((aK => {
              KK !== aK && wK !== aK || ji(pK, iK) || pK.push(iK)
            }))
          })), pK
        }
        get isEnabled() {
          var KK, wK;
          if (this._disposed) return !1;
          const iK = null === (KK = this._client) || void 0 === KK ? void 0 : KK.kv.get(OK),
            pK = this._isDisabledServerSide,
            aK = this._refreshConfig();
          if (!aK.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const AK = aK.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Ci(pK) && !Oi(iK) && !AK) return !1;
          const XK = null !== (wK = this._isDisabledServerSide) && void 0 !== wK ? wK : !!iK;
          return !!aK.enabled && !XK
        }
        _captureEvent(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            iK = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let pK = iK || xV(KK);
          OV(pK) && (pK = pK.parentNode || null);
          const aK = this._compileUrlPatterns();
          var AK;
          "$autocapture" === wK && "click" === KK.type && KK instanceof MouseEvent && aK.rageclick && (null === (AK = this.rageclicks) || void 0 === AK ? void 0 : AK.isRageClick(KK.clientX, KK.clientY, KK.timeStamp || (new Date).getTime())) && ar(pK, aK.rageclick) && this._captureEvent(KK, "$rageclick", iK);
          const XK = wK === kU,
            VK = XK ? ga(ga({}, aK), {}, {
              dom_event_allowlist: void 0
            }) : aK;
          if (pK && function(KK, wK, iK, pK, aK, AK) {
              var XK;
              if (!lw || Ar(KK)) return !1;
              if ((null == iK ? void 0 : iK.url_allowlist) && !eV(iK.url_allowlist, AK)) return !1;
              if ((null == iK ? void 0 : iK.url_ignorelist) && eV(iK.url_ignorelist, AK)) return !1;
              if (null == iK ? void 0 : iK.dom_event_allowlist) {
                const KK = iK.dom_event_allowlist;
                if (KK && !KK.some((KK => wK.type === KK))) return !1
              }
              const {
                parentIsUsefulElement: VK,
                targetElementList: rK
              } = Xr(KK, pK);
              if (! function(KK, wK) {
                  const iK = null == wK ? void 0 : wK.element_allowlist;
                  if (Hi(iK)) return !0;
                  for (const pK of KK)
                    if (iK.some((KK => pK.tagName.toLowerCase() === KK))) return !0;
                  return !1
                }(rK, iK)) return !1;
              if (!SV(rK, null == iK ? void 0 : iK.css_selector_allowlist)) return !1;
              if (SV(rK, null !== (XK = null == iK ? void 0 : iK.css_selector_ignorelist) && void 0 !== XK ? XK : TV)) return !1;
              try {
                const iK = lw.getComputedStyle(KK);
                if (iK && "pointer" === iK.getPropertyValue("cursor") && "click" === wK.type) return !0
              } catch (KK) {}
              const QK = KK.tagName.toLowerCase();
              switch (QK) {
                case "html":
                  return !1;
                case "form":
                  return (aK || ["submit"]).indexOf(wK.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (aK || ["change", "click"]).indexOf(wK.type) >= 0;
                default:
                  return VK ? (aK || ["click"]).indexOf(wK.type) >= 0 : (aK || ["click"]).indexOf(wK.type) >= 0 && (yV.indexOf(QK) > -1 || "true" === KK.getAttribute("contenteditable"))
              }
            }(pK, KK, VK, XK, XK ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: aK.getCurrentUrl
              }
            })) {
            var rK;
            const {
              props: iK,
              explicitNoCapture: AK,
              target: XK
            } = function(KK, wK) {
              let {
                e: iK,
                maskAllElementAttributes: pK,
                maskAllText: aK,
                elementAttributeIgnoreList: AK,
                elementsChainAsString: XK,
                disableCaptureUrlHashes: VK
              } = wK;
              var rK, QK;
              if (!JV(KK)) return {
                props: {}
              };
              const WK = [KK],
                UK = new Set([KK]);
              let vK = KK;
              for (; vK.parentNode && !MV(vK, "body") && 1e3 > WK.length;)
                if (dV(vK.parentNode)) {
                  const KK = vK.parentNode.host;
                  if (UK.has(KK)) break;
                  UK.add(KK), WK.push(KK), vK = KK
                } else {
                  if (!JV(vK.parentNode)) break;
                  if (UK.has(vK.parentNode)) break;
                  UK.add(vK.parentNode), WK.push(vK.parentNode), vK = vK.parentNode
                } const sK = "click" === iK.type && "http://www.w3.org/2000/svg" === KK.namespaceURI ? WK.findIndex((KK => MV(KK, "button") || MV(KK, "a"))) : -1;
              sK > 0 && (aK = aK || WK.slice(0, sK + 1).some((KK => !Vr(KK) || rr(KK))));
              const jK = [],
                tK = {};
              let RK, cK = !1,
                PK = !1;
              if (zX(WK, (KK => {
                  const wK = Vr(KK);
                  if (MV(KK, "a") && !pK && !(null == AK ? void 0 : AK.includes("href"))) {
                    const iK = KK.getAttribute("href");
                    cK = !!(wK && iK && Rr(iK)) && (VK ? ja(iK) : iK)
                  }
                  ji(oV(KK), "ph-no-capture") && (PK = !0), jK.push(function(KK, wK, iK, pK) {
                    let aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const AK = KK.tagName.toLowerCase(),
                      XK = {
                        tag_name: AK
                      };
                    yV.indexOf(AK) > -1 && !iK && (XK.$el_text = "a" === AK.toLowerCase() || "button" === AK.toLowerCase() ? nU(1024, cr(KK)) : nU(1024, ZV(KK)));
                    const VK = oV(KK);
                    wK || (null == pK ? void 0 : pK.includes("class")) || 0 >= VK.length || (XK.classes = VK.filter((function(KK) {
                      return "" !== KK
                    }))), zX(KK.attributes, (function(iK) {
                      var AK;
                      if ((!rr(KK) || -1 !== ["name", "id", "class", "aria-label"].indexOf(iK.name)) && !(null == pK ? void 0 : pK.includes(iK.name)) && !wK && Rr(iK.value) && (!Ni(AK = iK.name) || "_ngcontent" !== AK.substring(0, 10) && "_nghost" !== AK.substring(0, 7))) {
                        let KK = iK.value;
                        "class" === iK.name && (KK = fV(KK).join(" ")), XK["attr__" + iK.name] = nU(1024, "href" === iK.name && aK ? ja(KK) : KK)
                      }
                    }));
                    let rK = 1,
                      QK = 1,
                      WK = KK;
                    for (; WK = BU(WK);) rK++, WK.tagName === KK.tagName && QK++;
                    return XK.nth_child = rK, XK.nth_of_type = QK, XK
                  }(KK, pK, aK, AK, VK)), zX(function(KK) {
                    if (!Vr(KK)) return {};
                    const wK = {};
                    return zX(KK.attributes, (function(KK) {
                      if (KK.name && 0 === KK.name.indexOf("data-ph-capture-attribute")) {
                        const iK = KK.name.replace("data-ph-capture-attribute-", ""),
                          pK = KK.value;
                        iK && pK && Rr(pK) && (wK[iK] = pK)
                      }
                    })), wK
                  }(KK), ((KK, wK) => {
                    ({}).hasOwnProperty.call(tK, wK) || (tK[wK] = KK)
                  }))
                })), PK) return {
                props: {},
                explicitNoCapture: PK
              };
              if (sK > 0 && (KK = WK[sK], jK.splice(0, sK)), aK || (jK[0].$el_text = MV(KK, "a") || MV(KK, "button") ? cr(KK) : ZV(KK)), cK) {
                var uK, YK;
                jK[0].attr__href = cK;
                const KK = null === (uK = xr(cK)) || void 0 === uK ? void 0 : uK.host,
                  wK = null == lw || null === (YK = lw.location) || void 0 === YK ? void 0 : YK.host;
                KK && wK && KK !== wK && (RK = cK)
              }
              return {
                props: SX((gK = iK.type, {
                  $event_type: gK,
                  $ce_version: 1
                }), XK ? {} : {
                  $elements: jK
                }, {
                  $elements_chain: (qK = jK, qi(qK) ? function(KK) {
                    return KK.map((KK => {
                      var wK, iK;
                      let pK = "";
                      if (KK.tag_name && (pK += KK.tag_name), KK.attr_class) {
                        KK.attr_class.sort();
                        for (const wK of KK.attr_class) pK += `.${wK.replace(/"/g,"")}`
                      }
                      const aK = ga(ga(ga(ga({}, KK.text ? {
                          text: KK.text
                        } : {}), {}, {
                          "nth-child": null !== (wK = KK.nth_child) && void 0 !== wK ? wK : 0,
                          "nth-of-type": null !== (iK = KK.nth_of_type) && void 0 !== iK ? iK : 0
                        }, KK.href ? {
                          href: KK.href
                        } : {}), KK.attr_id ? {
                          attr_id: KK.attr_id
                        } : {}), KK.attributes),
                        AK = {};
                      return mX(aK).sort(((KK, wK) => {
                        let [iK] = KK, [pK] = wK;
                        return function(KK, wK) {
                          return wK > KK ? -1 : KK > wK ? 1 : 0
                        }(iK, pK)
                      })).forEach((KK => {
                        let [wK, iK] = KK;
                        return AK[ur(wK.toString())] = ur(iK.toString())
                      })), pK += ":", pK += mX(AK).map((KK => {
                        let [wK, iK] = KK;
                        return `${wK}="${iK}"`
                      })).join(""), pK
                    })).join(";")
                  }(function(KK) {
                    return KK.map((KK => {
                      var wK, iK;
                      const pK = {
                        text: null === (wK = KK.$el_text) || void 0 === wK ? void 0 : wK.slice(0, 400),
                        tag_name: KK.tag_name,
                        href: null === (iK = KK.attr__href) || void 0 === iK ? void 0 : iK.slice(0, 2048),
                        attr_class: Yr(KK),
                        attr_id: KK.attr__id,
                        nth_child: KK.nth_child,
                        nth_of_type: KK.nth_of_type,
                        attributes: {}
                      };
                      return mX(KK).filter((KK => {
                        let [wK] = KK;
                        return 0 === wK.indexOf("attr__")
                      })).forEach((KK => {
                        let [wK, iK] = KK;
                        return pK.attributes[wK] = iK
                      })), pK
                    }))
                  }(qK)) : "")
                }, (null === (rK = jK[0]) || void 0 === rK ? void 0 : rK.$el_text) ? {
                  $el_text: null === (QK = jK[0]) || void 0 === QK ? void 0 : QK.$el_text
                } : {}, RK && "click" === iK.type ? {
                  $external_click_url: RK
                } : {}, tK),
                target: KK
              };
              var qK, gK
            }(pK, {
              e: KK,
              maskAllElementAttributes: aK.maskAllElementAttributes,
              maskAllText: aK.maskAllText,
              elementAttributeIgnoreList: aK.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: aK.disableCaptureUrlHashes
            });
            if (AK) return !1;
            const VK = this.getElementSelectors(pK, XK);
            if (VK && VK.length > 0 && (iK.$element_selectors = VK), wK === kU) {
              const wK = KK.type || "clipboard";
              if ("paste" !== wK) {
                var QK, WK;
                const KK = null == lw || null === (QK = lw.getSelection()) || void 0 === QK ? void 0 : QK.toString(),
                  wK = FV(KK);
                if (!wK) return !1;
                iK.$selected_content = wK, iK.$clipboard_text_length = null !== (WK = null == KK ? void 0 : KK.length) && void 0 !== WK ? WK : 0
              }
              iK.$copy_type = wK
            }
            return null === (rK = this._client) || void 0 === rK || rK.capture(wK, iK), !0
          }
        }
        isBrowserSupported() {
          return gi(null == Ki ? void 0 : Ki.querySelectorAll)
        }
      },
      wv = class {
        constructor(KK) {
          this._instance = KK
        }
        refresh(KK) {
          const wK = this._instance.config,
            iK = Ii(wK.autocapture) ? wK.autocapture : void 0;
          KK.enabled = !!wK.autocapture, KK.rageclick = wK.rageclick, KK.maskAllElementAttributes = wK.mask_all_element_attributes, KK.maskAllText = wK.mask_all_text, KK.disableCaptureUrlHashes = wK.disable_capture_url_hashes, KK.getCurrentUrl = wK.get_current_url, KK.remoteRequestsDisabled = this._instance._shouldDisableFlags(), KK.url_allowlist = null == iK ? void 0 : iK.url_allowlist, KK.url_ignorelist = null == iK ? void 0 : iK.url_ignorelist, KK.dom_event_allowlist = null == iK ? void 0 : iK.dom_event_allowlist, KK.element_allowlist = null == iK ? void 0 : iK.element_allowlist, KK.css_selector_allowlist = null == iK ? void 0 : iK.css_selector_allowlist, KK.css_selector_ignorelist = null == iK ? void 0 : iK.css_selector_ignorelist, KK.element_attribute_ignorelist = null == iK ? void 0 : iK.element_attribute_ignorelist, KK.capture_copied_text = null == iK ? void 0 : iK.capture_copied_text
        }
      };
    const iv = xX("[ExceptionAutocapture]"),
      pv = () => {},
      av = KK => {
        var wK;
        if (gi(KK)) return null !== (wK = KK.__posthog_layer__) && void 0 !== wK ? wK : KK.__rrweb_layer__
      };

    function Av(KK, wK, iK) {
      try {
        if (!(wK in KK)) return pv;
        const pK = {
            next: KK[wK]
          },
          aK = iK((function() {
            for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
            return pK.next.apply(this, wK)
          }));
        return gi(aK) && (aK.prototype = aK.prototype || {}, Object.defineProperties(aK, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: pK
          }
        })), KK[wK] = aK, () => {
          if (KK[wK] === aK) return void(KK[wK] = pK.next);
          let iK = KK[wK],
            AK = av(iK);
          for (; AK;) {
            if (AK.next === aK) return void(AK.next = pK.next);
            iK = AK.next, AK = av(iK)
          }
        }
      } catch (KK) {
        return pv
      }
    }
    const Xv = xX("[TracingHeaders]"),
      Vv = xX("[Web Vitals]"),
      rv = 9e5,
      Qv = ["CLS", "FCP", "INP", "LCP"],
      Wv = ["INP", "LCP"],
      Uv = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      vv = "disabled",
      sv = "lazy_loading",
      jv = xX("[SessionRecording]"),
      tv = [Dw, Jw, Mw, Ow, dw, fw, ew, ow, Fw],
      Rv = xX("[Heatmaps]");

    function cv(KK) {
      return Ii(KK) && "clientX" in KK && "clientY" in KK && Ji(KK.clientX) && Ji(KK.clientY)
    }
    const Pv = xX("[Product Tours]"),
      uv = KK => {
        var wK;
        return !KK.config.disable_product_tours && !!(null === (wK = KK.persistence) || void 0 === wK ? void 0 : wK.get_property(xK))
      },
      Yv = ["$set_once", "$set"],
      qv = xX("[SiteApps]"),
      gv = "Error while initializing PostHog app with config id ",
      Iv = (KK, wK) => (null == KK ? void 0 : KK.then) ? KK.then(wK) : wK(KK),
      Lv = "SDK is not enabled or survey functionality is not yet loaded",
      Hv = "Disabled. Not loading surveys.";
    var hv = class {
      constructor(KK, wK) {
        this._configSource = KK, this._initialClientState = wK, this.name = IU, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = KK => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!KK.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), sU.warn("Remote config unavailable. Not loading surveys.");
          const wK = KK.config.surveys;
          if (Di(wK)) return sU.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Oi(wK) ? wK : wK.length > 0, sU.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = KK => {
          this._activeMatchingSurveyCallbacks.slice().forEach((wK => this._notifyActiveMatchingSurveyCallback(wK, KK)))
        }
      }
      setup(KK) {
        if (!this._disposed) return this._initializingClient = KK, Iv(KK.kv.initialize(), (() => {
          if (this._initializingClient !== KK || this._disposed) return;
          this._initializingClient = void 0, this._client = KK;
          const wK = KK.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? wK.dispose() : (this._remoteConfigSubscription = wK, this.loadIfEnabled())
        }))
      }
      dispose() {
        var KK, wK, iK, pK, aK;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (KK = this._remoteConfigSubscription) || void 0 === KK || KK.dispose(), this._remoteConfigSubscription = void 0, null === (wK = this._surveyEventReceiver) || void 0 === wK || wK.dispose(), this._surveyEventReceiver = null, null === (iK = this._surveyManager) || void 0 === iK || null === (pK = iK.dispose) || void 0 === pK || pK.call(iK), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((KK => {
          KK.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (aK = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === aK || aK.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((KK => clearTimeout(KK))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var KK, wK;
        null === (KK = this._surveyManager) || void 0 === KK || null === (wK = KK.clearInMemoryInProgressSurveyState) || void 0 === wK || wK.call(KK);
        try {
          var iK;
          null === (iK = this._surveyEventReceiver) || void 0 === iK || iK.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const KK = [];
          for (let wK = 0; wK < localStorage.length; wK++) {
            const iK = localStorage.key(wK);
            ((null == iK ? void 0 : iK.startsWith("seenSurvey_")) || (null == iK ? void 0 : iK.startsWith("inProgressSurvey_"))) && KK.push(iK)
          }
          KK.forEach((KK => localStorage.removeItem(KK)))
        } catch (KK) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const KK = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void sU.info("Already initializing surveys, skipping...");
        if (KK.disableSurveys) return void sU.info(Hv);
        if (KK.cookielessMode && this._configSource.isOptedOut()) return void sU.info("Not loading surveys in cookieless mode without consent.");
        const wK = this._configSource.getExtensions();
        if (!wK) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Hi(this._isSurveysEnabled) && !KK.advancedEnableSurveys) return;
        const iK = this._isSurveysEnabled || KK.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const KK = wK.generateSurveys;
          if (KK) return this._completeSurveyInitialization(KK, iK), void(this._isInitializingSurveys = !1);
          const pK = wK.loadExternalDependency;
          if (!pK) return this._handleSurveyLoadError(xw), void(this._isInitializingSurveys = !1);
          pK((KK => {
            try {
              if (this._disposed) return;
              const wK = this._configSource.getExtensions();
              KK || !(null == wK ? void 0 : wK.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", KK) : this._completeSurveyInitialization(wK.generateSurveys, iK)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (KK) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", KK), KK
        }
      }
      _completeSurveyInitialization(KK, wK) {
        var iK, pK;
        if (this._disposed) return;
        this._surveyManager = KK(wK), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const aK = null === (iK = null !== (pK = this._client) && void 0 !== pK ? pK : this._initialClientState) || void 0 === iK ? void 0 : iK.kv.get(Xw);
        aK && this._registerEventOrActionBasedSurveys(aK), sU.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(KK, wK) {
        this._surveyInitializationFailed = !0, sU.error(KK, wK), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: KK
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: KK
        })
      }
      onSurveysLoaded(KK) {
        return this._surveyCallbacks.push(KK), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((wK => wK !== KK))
        }
      }
      getSurveys(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var iK;
        const pK = null !== (iK = this._client) && void 0 !== iK ? iK : this._initialClientState;
        if (!pK || this._disposed) return;
        if (this._config.disableSurveys) return sU.info(Hv), KK([]);
        const aK = pK.kv.get(Xw);
        if (aK && !wK) return KK(aK, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((wK => {
          let {
            surveys: iK,
            context: pK
          } = wK;
          this._disposed || KK(iK, pK)
        })).catch((KK => sU.error("Error in survey callback", KK)));
        const AK = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: pK.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((KK => {
          try {
            return this._handleSurveyResponse(pK, KK)
          } catch (KK) {
            return sU.error("Error processing surveys response", KK), this._handleSurveyResponse(pK, {
              statusCode: 0,
              error: KK
            })
          }
        }), (KK => this._handleSurveyResponse(pK, {
          statusCode: 0,
          error: KK
        })));
        this._getSurveysInFlightPromise = AK;
        const XK = () => {
          this._getSurveysInFlightPromise === AK && (this._getSurveysInFlightPromise = null)
        };
        AK.then((wK => {
          XK(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(wK.context), KK(wK.surveys, wK.context))
        }), XK).catch((KK => sU.error("Error in survey callback", KK)))
      }
      _sendSurveysRequest(KK, wK) {
        const iK = this._client;
        return iK ? iK.sendRequest(KK, wK) : new Promise((KK => KK({
          statusCode: 0,
          error: new Error(Lv)
        })))
      }
      _handleSurveyResponse(KK, wK) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Lv
          }
        };
        const iK = wK.statusCode;
        if (200 !== iK || !wK.json) {
          const KK = `Surveys API could not be loaded, status: ${iK}`;
          return 0 !== iK ? sU.error(KK) : wK.error || sU.warn(KK), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: KK
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const pK = wK.json.surveys || [];
        return KK.kv.set({
          [Xw]: pK,
          [Vw]: Date.now()
        }), this._registerEventOrActionBasedSurveys(pK), {
          surveys: pK,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(KK) {
        var wK;
        const iK = KK.filter((KK => function(KK) {
          return !(!KK.start_date || KK.end_date)
        }(KK) && (iU(KK) || function(KK) {
          var wK;
          return !!(null === (wK = KK.conditions) || void 0 === wK || null === (wK = wK.actions) || void 0 === wK || null === (wK = wK.values) || void 0 === wK ? void 0 : wK.length)
        }(KK))));
        null === (wK = this._surveyEventReceiver) || void 0 === wK || wK.replace(iK)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var KK, wK;
        const iK = null === (KK = null !== (wK = this._client) && void 0 !== wK ? wK : this._initialClientState) || void 0 === KK ? void 0 : KK.kv.get(Vw);
        return Ji(iK) && Date.now() - iK > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Ji(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(KK, wK) {
        var iK;
        const pK = {
          id: KK,
          current_iteration: null !== (iK = null == wK ? void 0 : wK.iteration) && void 0 !== iK ? iK : null
        };
        jU(pK);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (KK) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(KK) {
        for (const wK of this._surveyCallbacks) try {
          if (!KK.isLoaded) return wK([], KK);
          this.getSurveys(wK)
        } catch (KK) {
          sU.error("Error in survey callback", KK)
        }
      }
      getActiveMatchingSurveys(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Di(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(KK, wK);
        sU.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(KK) {
        var wK, iK;
        if (this._disposed) return () => {};
        const pK = {
          callback: KK,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(pK), this._startActiveMatchingSurveyConditions();
        const aK = null === (wK = null !== (iK = this._client) && void 0 !== iK ? iK : this._initialClientState) || void 0 === wK ? void 0 : wK.kv.get(Xw);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !aK && !Di(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(pK, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(pK), () => {
          var KK;
          pK.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((KK => KK !== pK)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (KK = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === KK || KK.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var KK, wK, iK;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (KK = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== KK || (this._activeMatchingSurveyConditionsUnsubscribe = null === (wK = (iK = this._configSource).onMatchingConditionsChanged) || void 0 === wK ? void 0 : wK.call(iK, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(KK, wK) {
        if (this._disposed || !KK.active) return;
        const iK = ++KK.revision,
          pK = pK => {
            if (!this._disposed && KK.active && iK === KK.revision) try {
              const iK = null != wK ? wK : {
                  isLoaded: !0
                },
                aK = JSON.stringify([pK, iK]);
              if (aK === KK.lastResult) return;
              KK.lastResult = aK, KK.callback(pK, iK)
            } catch (KK) {
              sU.error("Error in active matching surveys callback", KK)
            }
          };
        try {
          wK && !wK.isLoaded ? pK([]) : this.getActiveMatchingSurveys(pK)
        } catch (KK) {
          sU.error("Error in active matching surveys callback", KK)
        }
      }
      _getSurveyById(KK) {
        let wK = null;
        return this.getSurveys((iK => {
          var pK;
          wK = null !== (pK = iK.find((wK => wK.id === KK))) && void 0 !== pK ? pK : null
        })), wK
      }
      _checkSurveyEligibility(KK) {
        if (Di(this._surveyManager)) return {
          eligible: !1,
          reason: Lv
        };
        const wK = "string" == typeof KK ? this._getSurveyById(KK) : KK;
        return wK ? this._surveyManager.checkSurveyEligibility(wK) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(KK) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Di(this._surveyManager)) return {
          eligible: !1,
          reason: Lv
        };
        const wK = "string" == typeof KK ? this._getSurveyById(KK) : KK;
        return wK ? this._surveyManager.checkSurveyRenderability(wK) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(KK) {
        if (Di(this._surveyManager)) return sU.warn("init was not called"), {
          visible: !1,
          disabledReason: Lv
        };
        const wK = this._checkSurveyRenderability(KK);
        return {
          visible: wK.eligible,
          disabledReason: wK.reason
        }
      }
      canRenderSurveyAsync(KK, wK) {
        return Di(this._surveyManager) ? (sU.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Lv
        })) : new Promise((iK => {
          this.getSurveys((wK => {
            var pK;
            const aK = null !== (pK = wK.find((wK => wK.id === KK))) && void 0 !== pK ? pK : null;
            if (aK) {
              const KK = this._checkSurveyRenderability(aK);
              iK({
                visible: KK.eligible,
                disabledReason: KK.reason
              })
            } else iK({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), wK)
        }))
      }
      renderSurvey(KK, wK, iK) {
        var pK;
        if (!this._configSource.isCapturing()) return;
        if (Di(this._surveyManager)) return void sU.warn("init was not called");
        const aK = "string" == typeof KK ? this._getSurveyById(KK) : KK;
        if (!(null == aK ? void 0 : aK.id)) return void sU.warn("Survey not found");
        if (!tU.includes(aK.type)) return void sU.warn(`Surveys of type ${aK.type} cannot be rendered in the app`);
        const AK = null == Ki ? void 0 : Ki.querySelector(wK);
        if (AK) {
          if (null === (pK = aK.appearance) || void 0 === pK ? void 0 : pK.surveyPopupDelaySeconds) {
            sU.info(`Rendering survey ${aK.id} with delay of ${aK.appearance.surveyPopupDelaySeconds} seconds`);
            const KK = setTimeout((() => {
              var wK, pK;
              this._renderTimeouts.delete(KK), !this._disposed && this._configSource.isCapturing() && (sU.info(`Rendering survey ${aK.id} with delay of ${null===(wK=aK.appearance)||void 0===wK?void 0:wK.surveyPopupDelaySeconds} seconds`), null === (pK = this._surveyManager) || void 0 === pK || pK.renderSurvey(aK, AK, iK), sU.info(`Survey ${aK.id} rendered`))
            }), 1e3 * aK.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(KK)
          }
          this._surveyManager.renderSurvey(aK, AK, iK)
        } else sU.warn("Survey element not found")
      }
      displaySurvey(KK, wK) {
        var iK;
        if (!this._configSource.isCapturing()) return;
        if (Di(this._surveyManager)) return void sU.warn("init was not called");
        const pK = this._getSurveyById(KK);
        if (!pK) return void sU.warn("Survey not found");
        let aK = pK;
        if ((null === (iK = pK.appearance) || void 0 === iK ? void 0 : iK.surveyPopupDelaySeconds) && wK.ignoreDelay && (aK = ga(ga({}, pK), {}, {
            appearance: ga(ga({}, pK.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), wK.displayType !== JQ && wK.initialResponses && sU.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === wK.ignoreConditions) {
          const KK = this._checkSurveyEligibility(pK);
          if (!KK.eligible) return void sU.warn("Survey is not eligible to be displayed: ", KK.reason)
        }
        wK.displayType !== MQ ? this._surveyManager.handlePopoverSurvey(aK, wK) : this.renderSurvey(aK, wK.selector, wK.properties)
      }
      cancelPendingSurvey(KK) {
        Di(this._surveyManager) ? sU.warn("init was not called") : this._surveyManager.cancelSurvey(KK)
      }
      handlePageUnload() {
        var KK, wK;
        null === (KK = this._surveyManager) || void 0 === KK || null === (wK = KK.handlePageUnload) || void 0 === wK || wK.call(KK)
      }
    };

    function Nv(KK, wK, iK) {
      if (Di(KK)) return !1;
      switch (iK) {
        case "exact":
          return KK === wK;
        case "contains": {
          const iK = wK.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(iK, "i").test(KK)
        }
        case "regex":
          try {
            return new RegExp(wK).test(KK)
          } catch (KK) {
            return !1
          }
        default:
          return !1
      }
    }
    var bv = class {
        constructor(KK) {
          this._instance = KK, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new EW, this._checkStep = (KK, wK) => this._checkStepEvent(KK, wK) && this._checkStepUrl(KK, wK) && this._checkStepElement(KK, wK) && this._checkStepProperties(KK, wK), this._checkStepEvent = (KK, wK) => !(null == wK ? void 0 : wK.event) || (null == KK ? void 0 : KK.event) === (null == wK ? void 0 : wK.event)
        }
        init() {
          var KK, wK;
          Hi(null === (KK = this._instance) || void 0 === KK ? void 0 : KK._addCaptureHook) || (this._captureHookUnsubscribe = null === (wK = this._instance) || void 0 === wK ? void 0 : wK._addCaptureHook(((KK, wK) => {
            this.on(KK, wK)
          })))
        }
        dispose() {
          var KK, wK;
          null === (KK = this._captureHookUnsubscribe) || void 0 === KK || KK.call(this), this._captureHookUnsubscribe = void 0, null === (wK = this._instance) || void 0 === wK || null === (wK = wK.autocapture) || void 0 === wK || wK.setElementSelectors(new Set, this), this._debugEventEmitter = new EW
        }
        register(KK) {
          var wK, iK;
          if (!Hi(null === (wK = this._instance) || void 0 === wK ? void 0 : wK._addCaptureHook) && (KK.forEach((KK => {
              var wK;
              this._actionRegistry.add(KK), null === (wK = KK.steps) || void 0 === wK || wK.forEach((KK => {
                this._actionEvents.add((null == KK ? void 0 : KK.event) || "")
              }))
            })), null === (iK = this._instance) || void 0 === iK ? void 0 : iK.autocapture)) {
            const KK = new Set;
            this._actionRegistry.forEach((wK => {
              var iK;
              null === (iK = wK.steps) || void 0 === iK || iK.forEach((wK => {
                (null == wK ? void 0 : wK.selector) && KK.add(wK.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(KK, this)
          }
        }
        replace(KK) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(KK)
        }
        on(KK, wK) {
          null != wK && 0 != KK.length && (this._actionEvents.has(KK) || this._actionEvents.has(wK.event)) && this._actionRegistry.forEach((KK => {
            this._checkAction(wK, KK) && this._debugEventEmitter.emit("actionCaptured", KK.name)
          }))
        }
        _addActionHook(KK) {
          this.onAction("actionCaptured", (wK => KK(wK)))
        }
        _checkAction(KK, wK) {
          if (null == (null == wK ? void 0 : wK.steps)) return !1;
          for (const iK of wK.steps)
            if (this._checkStep(KK, iK)) return !0;
          return !1
        }
        onAction(KK, wK) {
          return this._debugEventEmitter.on(KK, wK)
        }
        _checkStepUrl(KK, wK) {
          if (null == wK ? void 0 : wK.url) {
            var iK;
            const pK = null == KK || null === (iK = KK.properties) || void 0 === iK ? void 0 : iK.$current_url;
            if (!pK || "string" != typeof pK) return !1;
            if (!Nv(pK, wK.url, wK.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(KK, wK) {
          return !!this._checkStepHref(KK, wK) && !!this._checkStepText(KK, wK) && !!this._checkStepSelector(KK, wK)
        }
        _checkStepHref(KK, wK) {
          var iK;
          if (!(null == wK ? void 0 : wK.href)) return !0;
          const pK = this._getElementsList(KK);
          if (pK.length > 0) return pK.some((KK => Nv(KK.href, wK.href, wK.href_matching || "exact")));
          const aK = (null == KK || null === (iK = KK.properties) || void 0 === iK ? void 0 : iK.$elements_chain) || "";
          return !!aK && Nv(function(KK) {
            const wK = KK.match(/(?::|")href="(.*?)"/);
            return wK ? wK[1] : ""
          }(aK), wK.href, wK.href_matching || "exact")
        }
        _checkStepText(KK, wK) {
          var iK;
          if (!(null == wK ? void 0 : wK.text)) return !0;
          const pK = this._getElementsList(KK);
          if (pK.length > 0) return pK.some((KK => Nv(KK.text, wK.text, wK.text_matching || "exact") || Nv(KK.$el_text, wK.text, wK.text_matching || "exact")));
          const aK = (null == KK || null === (iK = KK.properties) || void 0 === iK ? void 0 : iK.$elements_chain) || "";
          return !!aK && (AK = function(KK) {
            const wK = [],
              iK = /(?::|")text="(.*?)"/g;
            let pK;
            for (; !Di(pK = iK.exec(KK));) wK.includes(pK[1]) || wK.push(pK[1]);
            return wK
          }(aK), XK = wK.text, VK = wK.text_matching || "exact", AK.some((KK => Nv(KK, XK, VK))));
          var AK, XK, VK
        }
        _checkStepSelector(KK, wK) {
          var iK, pK;
          if (!(null == wK ? void 0 : wK.selector)) return !0;
          const aK = null == KK || null === (iK = KK.properties) || void 0 === iK ? void 0 : iK.$element_selectors;
          if (null == aK ? void 0 : aK.includes(wK.selector)) return !0;
          const AK = (null == KK || null === (pK = KK.properties) || void 0 === pK ? void 0 : pK.$elements_chain) || "";
          if (wK.selector_regex && AK) try {
            return new RegExp(wK.selector_regex).test(AK)
          } catch (KK) {
            return !1
          }
          return !1
        }
        _getElementsList(KK) {
          var wK;
          return null == (null == KK || null === (wK = KK.properties) || void 0 === wK ? void 0 : wK.$elements) ? [] : null == KK ? void 0 : KK.properties.$elements
        }
        _checkStepProperties(KK, wK) {
          return !(null == wK ? void 0 : wK.properties) || 0 === wK.properties.length || XU(wK.properties.reduce(((KK, wK) => {
            const iK = qi(wK.value) ? wK.value.map(String) : null != wK.value ? [String(wK.value)] : [];
            return KK[wK.key] = {
              values: iK,
              operator: wK.operator || "exact"
            }, KK
          }), {}), null == KK ? void 0 : KK.properties)
        }
      },
      Cv = class {
        constructor(KK, wK) {
          var iK, pK;
          this._pendingActivatedItems = [], this._instance = KK, this._onActivationChanged = wK, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (iK = this._instance) || void 0 === iK || null === (pK = iK.onSessionId) || void 0 === pK ? void 0 : pK.call(iK, (KK => this._onSessionIdChanged(KK)))
        }
        _shouldPersistArmedActivation(KK) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(KK) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(KK, wK) {
          return !!KK && XU(KK.propertyFilters, null == wK ? void 0 : wK.properties)
        }
        _buildEventToItemMap(KK, wK) {
          const iK = new Map;
          return KK.forEach((KK => {
            var pK;
            null === (pK = KK.conditions) || void 0 === pK || null === (pK = pK[wK]) || void 0 === pK || null === (pK = pK.values) || void 0 === pK || pK.forEach((wK => {
              if (null == wK ? void 0 : wK.name) {
                const pK = iK.get(wK.name) || [];
                pK.push(KK.id), iK.set(wK.name, pK)
              }
            }))
          })), iK
        }
        _getMatchingItems(KK, wK, iK) {
          const pK = (iK === YQ ? this._eventToItems : this._cancelEventToItems).get(KK);
          let aK = [];
          return this._getItems((KK => {
            aK = KK.filter((KK => null == pK ? void 0 : pK.includes(KK.id)))
          })), aK.filter((pK => {
            var aK;
            const AK = null === (aK = pK.conditions) || void 0 === aK || null === (aK = aK[iK]) || void 0 === aK || null === (aK = aK.values) || void 0 === aK ? void 0 : aK.find((wK => wK.name === KK));
            return this._doesEventMatchFilter(AK, wK)
          }))
        }
        register(KK) {
          this._register(KK, !1)
        }
        replace(KK) {
          this._register(KK, !0)
        }
        _register(KK, wK) {
          var iK;
          Hi(null === (iK = this._instance) || void 0 === iK ? void 0 : iK._addCaptureHook) || (this._setupEventBasedItems(KK, wK), this._setupActionBasedItems(KK, wK))
        }
        _setupActionBasedItems(KK, wK) {
          const iK = KK.filter((KK => {
            var wK;
            return null === (wK = KK.conditions) || void 0 === wK || null === (wK = wK.actions) || void 0 === wK || null === (wK = wK.values) || void 0 === wK ? void 0 : wK.length
          }));
          var pK;
          if (wK && this._actionToItems.clear(), 0 === iK.length) return void(wK && (null === (pK = this._actionMatcher) || void 0 === pK || pK.replace([])));
          this._actionMatcher || (this._actionMatcher = new bv(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((KK => this.onAction(KK))));
          const aK = [];
          iK.forEach((KK => {
            var wK;
            null === (wK = KK.conditions) || void 0 === wK || null === (wK = wK.actions) || void 0 === wK || wK.values.forEach((wK => {
              if (aK.push(wK), wK.name) {
                var iK;
                const pK = null !== (iK = this._actionToItems.get(wK.name)) && void 0 !== iK ? iK : [];
                pK.includes(KK.id) || pK.push(KK.id), this._actionToItems.set(wK.name, pK)
              }
            }))
          })), wK ? this._actionMatcher.replace(aK) : this._actionMatcher.register(aK)
        }
        _mergeItemMaps(KK, wK) {
          wK.forEach(((wK, iK) => {
            var pK;
            const aK = null !== (pK = KK.get(iK)) && void 0 !== pK ? pK : [];
            wK.forEach((KK => {
              aK.includes(KK) || aK.push(KK)
            })), KK.set(iK, aK)
          }))
        }
        _setupEventBasedItems(KK, wK) {
          var iK, pK;
          const aK = KK.filter((KK => {
              var wK, iK;
              return (null === (wK = KK.conditions) || void 0 === wK ? void 0 : wK.events) && (null === (iK = KK.conditions) || void 0 === iK || null === (iK = iK.events) || void 0 === iK || null === (iK = iK.values) || void 0 === iK ? void 0 : iK.length) > 0
            })),
            AK = KK.filter((KK => {
              var wK, iK;
              return (null === (wK = KK.conditions) || void 0 === wK ? void 0 : wK.cancelEvents) && (null === (iK = KK.conditions) || void 0 === iK || null === (iK = iK.cancelEvents) || void 0 === iK || null === (iK = iK.values) || void 0 === iK ? void 0 : iK.length) > 0
            })),
            XK = this._buildEventToItemMap(KK, YQ),
            VK = this._buildEventToItemMap(KK, qQ);
          wK ? (this._eventToItems = XK, this._cancelEventToItems = VK) : (this._mergeItemMaps(this._eventToItems, XK), this._mergeItemMaps(this._cancelEventToItems, VK)), (0 !== aK.length || 0 !== AK.length || KK.some((KK => {
            var wK;
            return null === (wK = KK.conditions) || void 0 === wK || null === (wK = wK.actions) || void 0 === wK || null === (wK = wK.values) || void 0 === wK ? void 0 : wK.length
          }))) && (null !== (iK = this._captureHookUnsubscribe) && void 0 !== iK || (this._captureHookUnsubscribe = null === (pK = this._instance) || void 0 === pK ? void 0 : pK._addCaptureHook(((KK, wK) => {
            this.onEvent(KK, wK)
          }))))
        }
        onEvent(KK, wK) {
          var iK, pK;
          const aK = this._getLogger(),
            AK = (null == wK || null === (iK = wK.properties) || void 0 === iK ? void 0 : iK.$survey_id) || (null == wK || null === (pK = wK.properties) || void 0 === pK ? void 0 : pK.$product_tour_id);
          if (AK && this.getActivatedIds().includes(AK)) {
            const iK = this._activationOutcome(KK, AK, wK);
            if ("consume" === iK) return aK.info("event consumed activated item, removing it", {
              event: KK,
              itemId: AK
            }), void this._deactivateItems([AK]);
            if ("persist" === iK) return aK.info("shown item promoted to persisted activation", {
              event: KK,
              itemId: AK
            }), this._persistActivation(AK), void this._clearActivationTimestamps([AK])
          }
          if (this._cancelEventToItems.has(KK)) {
            const iK = this._getMatchingItems(KK, wK, qQ);
            iK.length > 0 && (aK.info("cancel event matched, cancelling items", {
              event: KK,
              itemsToCancel: iK.map((KK => KK.id))
            }), this._deactivateItems(iK.map((KK => KK.id))), iK.forEach((KK => this._cancelPendingItem(KK.id))))
          }
          if (!this._eventToItems.has(KK)) return;
          aK.info("event name matched", {
            event: KK,
            eventPayload: wK,
            items: this._eventToItems.get(KK)
          });
          const XK = this._getMatchingItems(KK, wK, YQ);
          this._activateItems(XK.map((KK => KK.id)))
        }
        onAction(KK) {
          this._actionToItems.has(KK) && this._activateItems(this._actionToItems.get(KK) || [])
        }
        _activateItems(KK) {
          var wK, iK;
          if (0 === KK.length) return;
          const pK = !!(null === (wK = this._instance) || void 0 === wK || null === (iK = wK.get_session_id) || void 0 === iK ? void 0 : iK.call(wK)),
            aK = [];
          for (const AK of KK) pK && this._shouldPersistArmedActivation(AK) ? this._persistActivation(AK) && this._recordActivationTimestamp(AK) : aK.push(AK);
          aK.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...aK])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(KK) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((wK => wK !== KK));
          const wK = this._getPersistedActivatedIds();
          return !wK.includes(KK) && (this._setActivatedItems([...wK, KK]), this._stampActivationSession(), !0)
        }
        _deactivateItems(KK) {
          const wK = new Set(KK);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((KK => !wK.has(KK)));
          const iK = this._getRawPersistedActivatedIds(),
            pK = iK.filter((KK => !wK.has(KK)));
          pK.length !== iK.length && (this._setActivatedItems(pK), 0 === pK.length && this._clearActivationSession()), this._clearActivationTimestamps(KK), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var KK;
            null === (KK = this._onActivationChanged) || void 0 === KK || KK.call(this)
          } catch (KK) {
            this._getLogger().error("Error while handling activated items change", KK)
          }
        }
        _getRawActivationTimestamps() {
          var KK;
          const wK = this._getActivationTimestampsKey();
          if (!wK) return {};
          const iK = null === (KK = this._instance) || void 0 === KK || null === (KK = KK.persistence) || void 0 === KK ? void 0 : KK.props[wK];
          return iK && "object" == typeof iK ? iK : {}
        }
        _recordActivationTimestamp(KK) {
          if (!this._getActivationTimestampsKey()) return;
          const wK = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(ga(ga({}, wK), {}, {
            [KK]: Date.now()
          }))
        }
        _clearActivationTimestamps(KK) {
          if (!this._getActivationTimestampsKey()) return;
          const wK = this._getRawActivationTimestamps(),
            iK = {};
          let pK = !1;
          for (const [aK, AK] of Object.entries(wK)) KK.includes(aK) ? pK = !0 : iK[aK] = AK;
          pK && (Li(iK) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(iK))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(KK) {
          if (!this._getPersistedActivatedIds().includes(KK)) return;
          const wK = this._getRawActivationTimestamps()[KK];
          return Ji(wK) ? wK : void 0
        }
        _getRawPersistedActivatedIds() {
          var KK;
          const wK = this._getActivatedKey();
          return (null === (KK = this._instance) || void 0 === KK || null === (KK = KK.persistence) || void 0 === KK ? void 0 : KK.props[wK]) || []
        }
        _getPersistedActivatedIds() {
          var KK, wK, iK;
          const pK = this._getRawPersistedActivatedIds();
          if (0 === pK.length) return [];
          const aK = null === (KK = this._instance) || void 0 === KK || null === (KK = KK.persistence) || void 0 === KK ? void 0 : KK.props[this._getActivatedSessionKey()],
            AK = null === (wK = this._instance) || void 0 === wK || null === (iK = wK.get_session_id) || void 0 === iK ? void 0 : iK.call(wK);
          return AK && aK === AK ? pK : []
        }
        _stampActivationSession() {
          var KK, wK;
          const iK = null === (KK = this._instance) || void 0 === KK || null === (wK = KK.get_session_id) || void 0 === wK ? void 0 : wK.call(KK);
          iK && this._setActivatedSession(iK)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(KK) {
          var wK;
          const iK = null === (wK = this._instance) || void 0 === wK || null === (wK = wK.persistence) || void 0 === wK ? void 0 : wK.props[this._getActivatedSessionKey()];
          if (iK && iK !== KK) {
            const KK = this._getRawPersistedActivatedIds(),
              wK = this._getRawActivationTimestamps();
            KK.length > 0 && (this._setActivatedItems([]), KK.filter((KK => Ji(wK[KK]))).forEach((KK => this._cancelPendingItem(KK)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), KK.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((KK => !this._isItemPermanentlyIneligible(KK)))
        }
        dispose() {
          var KK, wK, iK;
          null === (KK = this._sessionIdUnsubscribe) || void 0 === KK || KK.call(this), this._sessionIdUnsubscribe = void 0, null === (wK = this._captureHookUnsubscribe) || void 0 === wK || wK.call(this), this._captureHookUnsubscribe = void 0, null === (iK = this._actionMatcher) || void 0 === iK || iK.dispose(), this._actionMatcher = void 0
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
      Dv = class extends Cv {
        constructor(KK, wK) {
          super(KK, wK)
        }
        _getActivatedKey() {
          return rw
        }
        _getActivatedSessionKey() {
          return Qw
        }
        _getActivationTimestampsKey() {
          return Ww
        }
        _writeActivationTimestamps(KK) {
          var wK;
          null === (wK = this._instance) || void 0 === wK || null === (wK = wK.persistence) || void 0 === wK || wK.register({
            $surveys_activated_timestamps: KK
          })
        }
        _clearActivationTimestampsStore() {
          var KK;
          null === (KK = this._instance) || void 0 === KK || null === (KK = KK.persistence) || void 0 === KK || KK.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(KK) {
          var wK;
          let iK;
          this._getItems((wK => {
            iK = wK.find((wK => wK.id === KK))
          }));
          const pK = null == iK || null === (wK = iK.appearance) || void 0 === wK ? void 0 : wK.surveyPopupDelaySeconds;
          return Ji(pK) && pK > 0
        }
        _getShownEventName() {
          return HQ
        }
        _getItems(KK) {
          var wK;
          null === (wK = this._instance) || void 0 === wK || wK.getSurveys(KK)
        }
        _cancelPendingItem(KK) {
          var wK;
          null === (wK = this._instance) || void 0 === wK || wK.cancelPendingSurvey(KK)
        }
        _getLogger() {
          return sU
        }
        _setActivatedItems(KK) {
          var wK;
          null === (wK = this._instance) || void 0 === wK || null === (wK = wK.persistence) || void 0 === wK || wK.register({
            $surveys_activated: KK
          })
        }
        _setActivatedSession(KK) {
          var wK;
          null === (wK = this._instance) || void 0 === wK || null === (wK = wK.persistence) || void 0 === wK || wK.register({
            $surveys_activated_session: KK
          })
        }
        _clearActivatedSession() {
          var KK;
          null === (KK = this._instance) || void 0 === KK || null === (KK = KK.persistence) || void 0 === KK || KK.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(KK, wK, iK) {
          var pK;
          if (KK === NQ && !1 === (null == iK || null === (pK = iK.properties) || void 0 === pK ? void 0 : pK.$survey_completed)) return "ignore";
          let aK;
          return this._getItems((KK => {
            aK = KK.find((KK => KK.id === wK))
          })), !aK || function(KK) {
            var wK;
            return iU(KK) && !!(null === (wK = KK.conditions) || void 0 === wK || null === (wK = wK.events) || void 0 === wK ? void 0 : wK.repeatedActivation) || "always" === KK.schedule
          }(aK) ? KK === HQ ? "consume" : "ignore" : KK === HQ ? "persist" : KK === hQ || KK === NQ ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Jv = class {
        constructor(KK) {
          this._instance = KK
        }
        initialize() {}
        get(KK) {
          if ("string" == typeof KK) return this._instance.get_property(KK);
          const wK = {};
          for (const iK of KK) {
            const KK = this._instance.get_property(iK);
            Hi(KK) || (wK[iK] = KK)
          }
          return wK
        }
        set(KK, wK) {
          this._instance.register("string" == typeof KK ? {
            [KK]: wK
          } : KK)
        }
        remove(KK) {
          "string" != typeof KK ? KK.forEach((KK => this._instance.unregister(KK))) : this._instance.unregister(KK)
        }
      },
      Mv = class {
        constructor(KK) {
          this._instance = KK
        }
        get() {
          const KK = this._instance.config;
          return {
            disableSurveys: KK.disable_surveys,
            cookielessMode: !!KK.cookieless_mode,
            advancedEnableSurveys: KK.advanced_enable_surveys,
            requestTimeoutMs: KK.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const KK = null == Qi ? void 0 : Qi.__PosthogExtensions__;
          if (!KK) return;
          const {
            generateSurveys: wK,
            loadExternalDependency: iK
          } = KK;
          return {
            generateSurveys: wK ? KK => wK(this._instance, KK) : void 0,
            loadExternalDependency: iK ? KK => iK(this._instance, "surveys", KK) : void 0
          }
        }
        createEventReceiver(KK) {
          return new Dv(this._instance, KK)
        }
        onMatchingConditionsChanged(KK) {
          const wK = this._instance._addCaptureHook((wK => {
              "$pageview" !== wK && wK !== HQ && wK !== hQ && wK !== NQ || KK()
            })),
            iK = () => KK();
          nX(lw, "PHSurveyShown", iK);
          let pK = !1;
          const aK = this._instance.onFeatureFlags((() => {
            pK && KK()
          }));
          return pK = !0, () => {
            pK = !1, wK(), aK(), null == lw || lw.removeEventListener("PHSurveyShown", iK)
          }
        }
      };
    const Ov = (null == lw ? void 0 : lw.location) ? Sr(lw.location.hash, "__posthog") || Sr(location.hash, "state") : null,
      dv = "_postHogToolbarParams",
      fv = xX("[Toolbar]"),
      ev = xX("[FeatureFlags]"),
      ov = xX("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Fv = "\" failed. Feature flags didn't load in time.",
      Zv = [502, 504],
      xv = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      yv = "connection_error",
      zv = KK => {
        const wK = {};
        for (let iK = 0; KK.length > iK; iK++) wK[KK[iK]] = !0;
        return wK
      },
      Sv = KK => {
        const wK = {};
        for (const [iK, pK] of mX(KK || {})) pK && (wK[iK] = pK);
        return wK
      };
    var mv = class {
      constructor(KK) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = ev, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const KK = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, KK && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var KK, wK;
          const iK = this._refreshIntervalMs,
            pK = null !== (KK = this._dueRefreshIntervalMs) && void 0 !== KK ? KK : iK;
          Hi(iK) || Hi(pK) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (wK = this._lastRefreshAt) && void 0 !== wK ? wK : 0) < pK || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? iK : Math.min(2 * pK, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var KK;
          "visible" === (null === (KK = this._document) || void 0 === KK ? void 0 : KK.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = KK
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(KK) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (KK) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = KK, this._logger = KK.logger.createLogger("[FeatureFlags]"), Iv(KK.kv.initialize(), (() => {
          this._initializingClient === KK && (this._initializingClient = void 0, this._client = KK, this._finishSetup(KK))
        }))
      }
      _finishSetup(KK) {
        var wK;
        if (this._client === KK) return this._window && nX(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = KK.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (wK = this._crossTabPersistence) || void 0 === wK ? void 0 : wK.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var KK;
        const wK = this._config.refreshIntervalMs,
          iK = !this._config.remoteRequestsDisabled && this._document && !Hi(wK) && wK > 0 ? wK : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = iK), iK !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Hi(iK) || (this._refreshIntervalMs = iK, this._dueRefreshIntervalMs = iK, this._scheduleNextRefresh(), (null === (KK = this._document) || void 0 === KK ? void 0 : KK.addEventListener) && (nX(this._document, qK, this._onVisibilityChange), yX(xv, (KK => {
          nX(this._document, KK, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Hi(this._refreshIntervalMs) || (Hi(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var KK, wK;
        Hi(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (KK = this._document) || void 0 === KK || null === (wK = KK.removeEventListener) || void 0 === wK || wK.call(KK, "visibilitychange", this._onVisibilityChange), yX(xv, (KK => {
          var wK, iK;
          null === (wK = this._document) || void 0 === wK || null === (iK = wK.removeEventListener) || void 0 === iK || iK.call(wK, KK, this._onUserInteraction, {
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
        var KK, wK, iK;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "VK"), this._settleReloads(this._activeReloads, "VK"), this._client && (this._clearDebouncer(), null === (KK = this._dynamicProperties) || void 0 === KK || KK.dispose(), this._dynamicProperties = void 0, null === (wK = this._crossTabPersistenceUnsubscribe) || void 0 === wK || wK.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (iK = this._window) || void 0 === iK || iK.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(KK) {
        var wK;
        return this._bootstrapState && KK in this._bootstrapState ? this._bootstrapState[KK] : null === (wK = this._client) || void 0 === wK ? void 0 : wK.kv.get(KK)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var KK;
        return !Hi(null === (KK = this._client) || void 0 === KK ? void 0 : KK.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(KK) {
        this._persist((() => {
          var wK;
          return null === (wK = this._client) || void 0 === wK ? void 0 : wK.kv.set(KK)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(KK, wK, iK) {
        if (!this._crossTabPersistence || !KK.$enabled_feature_flags) return;
        const pK = this._prop("$enabled_feature_flags") || {},
          aK = KK.$enabled_feature_flags || {},
          AK = wK.flags || wK.featureFlags,
          XK = wK.flags ? Object.entries(wK.flags).filter((KK => {
            let [, wK] = KK;
            return !(null == wK ? void 0 : wK.failed)
          })).map((KK => {
            let [wK] = KK;
            return wK
          })) : [],
          QK = !!wK.errorsWhileComputingFlags && !!wK.flags,
          jK = QK ? XK : iK && !qi(AK) ? Object.keys(AK || {}) : Array.from(new Set([...Object.keys(pK), ...Object.keys(aK)])),
          tK = this._prop("$feature_flag_payloads") || {},
          RK = KK.$feature_flag_payloads || {},
          cK = QK || iK ? jK : Array.from(new Set([...Object.keys(tK), ...Object.keys(RK)])),
          uK = !QK && !iK,
          YK = !!uK || jK,
          qK = !!uK || cK,
          gK = {
            [VK]: YK,
            [sK]: YK,
            [PK]: qK
          };
        KK.$feature_flag_details && (gK[rK] = YK);
        for (const VK of [UK, WK, vK]) Hi(KK[VK]) || (gK[VK] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(gK)
      }
      _remove(KK) {
        this._persist((() => {
          var wK;
          return null === (wK = this._client) || void 0 === wK ? void 0 : wK.kv.remove(KK)
        }))
      }
      _persist(KK) {
        try {
          KK()
        } catch (KK) {
          this._logger.error("Failed to update feature flag persistence", KK)
        }
      }
      _rebuildEventProperties() {
        const KK = {};
        for (const pK of [VK, PK, UK, uK]) {
          const wK = this._prop(pK);
          Hi(wK) || (KK[pK] = wK)
        }
        this._baseEventProperties = KK;
        const wK = ga({}, KK),
          iK = this._prop(sK);
        if (iK)
          for (const [pK, aK] of Object.entries(iK)) wK[`$feature/${pK}`] = aK;
        this._eventPropertiesWithFlagValues = wK
      }
      _isCacheStale() {
        const KK = this._config.cacheTtlMs;
        if (!KK || 0 >= KK) return !1;
        const wK = this._prop(WK);
        return "number" != typeof wK || Date.now() - wK > KK
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const KK = this._config.evaluationContexts;
        return (null == KK ? void 0 : KK.length) ? KK.filter((KK => {
          const wK = KK && "string" == typeof KK && KK.trim().length > 0;
          return wK || this._logger.error("Invalid evaluation context found:", KK, "Expected non-empty string"), wK
        })) : []
      }
      _getValidFlagKeys() {
        const KK = this._config.flagKeys;
        if (!Hi(KK)) return KK.filter((KK => {
          const wK = KK && "string" == typeof KK && KK.trim().length > 0;
          return wK || this._logger.error("Invalid flag key found:", KK, "Expected non-empty string"), wK
        }))
      }
      initialize() {
        var KK, wK;
        const iK = this._config,
          pK = null !== (KK = null === (wK = iK.bootstrap) || void 0 === wK ? void 0 : wK.featureFlags) && void 0 !== KK ? KK : {};
        if (Object.keys(pK).length) {
          var aK, AK;
          const KK = null !== (aK = null === (AK = iK.bootstrap) || void 0 === AK ? void 0 : AK.featureFlagPayloads) && void 0 !== aK ? aK : {},
            wK = Object.keys(pK).filter((KK => !Hi(pK[KK]))).reduce(((KK, wK) => (KK[wK] = pK[wK], KK)), {}),
            XK = Object.keys(KK).filter((KK => wK[KK])).reduce(((wK, iK) => (wK[iK] = KK[iK], wK)), {});
          return this._receivedFeatureFlags({
            featureFlags: wK,
            featureFlagPayloads: XK
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(KK, wK, iK) {
        var pK, aK;
        const AK = (null == iK ? void 0 : iK.merge) && null !== (pK = this._prop("$enabled_feature_flags")) && void 0 !== pK ? pK : {},
          XK = (null == iK ? void 0 : iK.merge) && null !== (aK = this._prop("$feature_flag_payloads")) && void 0 !== aK ? aK : {},
          VK = ga(ga({}, AK), KK),
          rK = ga(ga({}, XK), wK),
          QK = {};
        for (const [WK, UK] of Object.entries(VK)) QK[WK] = {
          key: WK,
          enabled: cA(UK),
          variant: PA(UK),
          reason: void 0,
          metadata: Hi(null == rK ? void 0 : rK[WK]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: rK[WK]
          }
        };
        this._receivedFeatureFlags({
          flags: QK
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const KK = this._prop(rK),
          wK = this._prop(uK),
          iK = this._prop(YK);
        if (!iK && !wK) return KK || {};
        const pK = SX({}, KK || {}),
          aK = [...new Set([...Object.keys(iK || {}), ...Object.keys(wK || {})])];
        for (const VK of aK) {
          var AK, XK;
          const KK = pK[VK],
            aK = null == wK ? void 0 : wK[VK],
            rK = Hi(aK) ? null !== (AK = null == KK ? void 0 : KK.enabled) && void 0 !== AK && AK : !!aK,
            QK = Hi(aK) ? null == KK ? void 0 : KK.variant : "string" == typeof aK ? aK : void 0,
            WK = null == iK ? void 0 : iK[VK],
            UK = ga(ga({}, KK), {}, {
              enabled: rK,
              variant: rK ? null != QK ? QK : null == KK ? void 0 : KK.variant : void 0
            });
          rK !== (null == KK ? void 0 : KK.enabled) && (UK.original_enabled = null == KK ? void 0 : KK.enabled), QK !== (null == KK ? void 0 : KK.variant) && (UK.original_variant = null == KK ? void 0 : KK.variant), WK && (UK.metadata = ga(ga({}, null == KK ? void 0 : KK.metadata), {}, {
            payload: WK,
            original_payload: null == KK || null === (XK = KK.metadata) || void 0 === XK ? void 0 : XK.payload
          })), pK[VK] = UK
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: KK,
          overriddenPayloads: iK,
          finalDetails: pK
        }), this._override_warning = !0), pK
      }
      getAllFeatureFlags() {
        const KK = this.getFlagVariants(),
          wK = this.getFlagPayloads();
        return Object.keys(KK).map((iK => {
          const pK = KK[iK];
          return {
            key: iK,
            enabled: cA(pK),
            variant: PA(pK),
            payload: RA(wK[iK])
          }
        }))
      }
      getFlagVariants() {
        const KK = this._prop(sK),
          wK = this._prop(uK);
        if (!wK) return KK || {};
        const iK = SX({}, KK || {}),
          pK = Object.keys(wK);
        for (let aK = 0; pK.length > aK; aK++) iK[pK[aK]] = wK[pK[aK]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: KK,
          overriddenFlags: wK,
          finalFlags: iK
        }), this._override_warning = !0), iK
      }
      getFlagPayloads() {
        const KK = this._prop(PK),
          wK = this._prop(YK);
        if (!wK) return KK || {};
        const iK = SX({}, KK || {}),
          pK = Object.keys(wK);
        for (let aK = 0; pK.length > aK; aK++) iK[pK[aK]] = wK[pK[aK]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: KK,
          overriddenPayloads: wK,
          finalPayloads: iK
        }), this._override_warning = !0), iK
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((KK => {
          try {
            KK()
          } catch (KK) {
            this._logger.error("Error while running feature flags reloading callback", KK)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((KK => {
          this._pendingReloads.add(KK), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(KK, wK) {
        KK.forEach((KK => KK({
          status: wK
        }))), KK.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(KK) {
        return this._reloadingHandlers.push(KK), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((wK => wK !== KK))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(KK) {
        this.$anon_distinct_id = KK
      }
      setReloadingPaused(KK) {
        this._reloadingDisabled = KK
      }
      resetFlagCallReported() {
        this._remove(RK)
      }
      _callFlagsEndpoint(KK) {
        var wK;
        this._clearDebouncer();
        const iK = this._client;
        if (!iK || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const pK = {
          token: iK.projectToken,
          distinct_id: iK.distinctId,
          groups: iK.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: ga(ga(ga({}, iK.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: iK.library.name,
            $lib_version: iK.library.version
          }),
          group_properties: this._prop(jK),
          timezone: fr()
        };
        Hi(iK.deviceId) || (pK.$device_id = iK.deviceId), ((null == KK ? void 0 : KK.disableFlags) || this._config.featureFlagsDisabled) && (pK.disable_flags = !0);
        const aK = this._getValidEvaluationEnvironments();
        aK.length && (pK.evaluation_contexts = aK);
        const AK = this._getValidFlagKeys();
        Hi(AK) || (pK.flag_keys = AK);
        const XK = this._config.onlyEvaluateSurveyFeatureFlags,
          VK = "/flags/?v=2" + (XK ? "&only_evaluate_survey_feature_flags=true" : ""),
          rK = this._requestGeneration,
          WK = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = WK, this._requestInFlight = !0;
        const UK = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          vK = KK => {
            var wK, iK;
            const aK = null !== (wK = KK.json) && void 0 !== wK ? wK : {},
              AK = 200 !== KK.statusCode;
            if (this._requestInFlight = !1, rK !== this._requestGeneration) return void UK();
            if (this._trackStatusZeroReachability(KK.statusCode), AK || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), pK.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(WK, "skipped");
            this._flagsLoadedFromRemote = !AK;
            const VK = [];
            KK.error ? VK.push(KK.error instanceof Error && "AbortError" === KK.error.name ? "timeout" : KK.error instanceof Error ? yv : "unknown_error") : 200 !== KK.statusCode && VK.push(`api_error_${KK.statusCode}`), aK.errorsWhileComputingFlags && VK.push("errors_while_computing_flags");
            const vK = !!(null === (iK = aK.quotaLimited) || void 0 === iK ? void 0 : iK.includes("feature_flags"));
            vK && VK.push("quota_limited"), this._set({
              [QK]: VK
            }), vK ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : pK.disable_flags || this._receivedFeatureFlags(aK, AK, {
              partialResponse: XK
            }), this._settleReloads(WK, pK.disable_flags ? "skipped" : VK.length || !aK.flags && !aK.featureFlags ? "error" : "loaded"), UK()
          },
          sK = KK => {
            this._requestInFlight = !1, rK === this._requestGeneration ? (this._set({
              [QK]: [yv]
            }), this._logger.error("Feature flag request failed", KK), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(WK, "error"), UK()) : UK()
          };
        let tK = null !== (wK = this._config.requestMaxRetries) && void 0 !== wK ? wK : 1;
        const RK = () => tK > 0 && rK === this._requestGeneration,
          cK = () => {
            if (rK !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(WK, "skipped"), void UK();
            try {
              iK.sendRequest(VK, {
                target: "flags",
                method: "POST",
                body: pK,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((KK => {
                if ((KK => Zv.includes(KK.statusCode) || (KK => 0 === KK.statusCode && KK.error instanceof Error && "AbortError" === KK.error.name)(KK))(KK) && RK()) return tK--, void setTimeout(cK, 500);
                vK(KK)
              })).catch(sK)
            } catch (KK) {
              sK(KK)
            }
          };
        cK()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return or(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(KK) {
        this._consecutiveStatusZeroFailures = Fr(KK, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var iK;
        if (wK.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + KK + Fv);
        if (this._checkAndTriggerStaleRefresh()) return;
        const pK = this.getFeatureFlagResult(KK, wK);
        return null !== (iK = null == pK ? void 0 : pK.variant) && void 0 !== iK ? iK : null == pK ? void 0 : pK.enabled
      }
      getFeatureFlagDetails(KK) {
        return this.getFlagsWithDetails()[KK]
      }
      getFeatureFlagPayload(KK) {
        const wK = this.getFeatureFlagResult(KK, {
          send_event: !1
        });
        return null == wK ? void 0 : wK.payload
      }
      getFeatureFlagResult(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (wK.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + KK + Fv);
        if (this._checkAndTriggerStaleRefresh()) return;
        const iK = this.getFlagVariants(),
          pK = KK in iK,
          aK = iK[KK],
          AK = this.getFlagPayloads()[KK],
          XK = String(aK),
          VK = this._prop("$feature_flag_request_id") || void 0,
          rK = this._prop("$feature_flag_evaluated_at") || void 0;
        let QK, WK = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var UK;
          const KK = null === (UK = this._client) || void 0 === UK || null === (UK = UK.session) || void 0 === UK ? void 0 : UK.sessionId,
            wK = this._prop(cK);
          KK && KK !== wK && (WK = {}, QK = KK)
        }
        if (!wK.send_event && "send_event" in wK) QK && this._set({
          [RK]: WK,
          [cK]: QK
        });
        else if (KK in WK && WK[KK].includes(XK)) QK && this._set({
          [RK]: WK,
          [cK]: QK
        });
        else {
          var vK, sK, jK, tK, PK, uK, YK, qK, gK, IK, LK, HK, hK;
          qi(WK[KK]) ? WK[KK].push(XK) : WK[KK] = [XK], this._set(ga({
            [RK]: WK
          }, QK ? {
            [cK]: QK
          } : {}));
          const wK = this.getFeatureFlagDetails(KK),
            iK = [...null !== (vK = this._prop("$feature_flag_errors")) && void 0 !== vK ? vK : []];
          Hi(aK) && iK.push("flag_missing");
          const pK = {
            $feature_flag: KK,
            $feature_flag_response: aK,
            $feature_flag_payload: null != AK ? AK : null,
            $feature_flag_request_id: VK,
            $feature_flag_evaluated_at: rK,
            $feature_flag_bootstrapped_response: null !== (sK = null === (jK = this._config.bootstrap) || void 0 === jK || null === (jK = jK.featureFlags) || void 0 === jK ? void 0 : jK[KK]) && void 0 !== sK ? sK : null,
            $feature_flag_bootstrapped_payload: null !== (tK = null === (PK = this._config.bootstrap) || void 0 === PK || null === (PK = PK.featureFlagPayloads) || void 0 === PK ? void 0 : PK[KK]) && void 0 !== tK ? tK : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Hi(null == wK || null === (uK = wK.metadata) || void 0 === uK ? void 0 : uK.has_experiment) || (pK.$feature_flag_has_experiment = wK.metadata.has_experiment), Hi(null == wK || null === (YK = wK.metadata) || void 0 === YK ? void 0 : YK.version) || (pK.$feature_flag_version = wK.metadata.version);
          const UK = null !== (qK = null == wK || null === (gK = wK.reason) || void 0 === gK ? void 0 : gK.description) && void 0 !== qK ? qK : null == wK || null === (IK = wK.reason) || void 0 === IK ? void 0 : IK.code;
          UK && (pK.$feature_flag_reason = UK), (null == wK || null === (LK = wK.metadata) || void 0 === LK ? void 0 : LK.id) && (pK.$feature_flag_id = wK.metadata.id), Hi(null == wK ? void 0 : wK.original_variant) && Hi(null == wK ? void 0 : wK.original_enabled) || (pK.$feature_flag_original_response = Hi(wK.original_variant) ? wK.original_enabled : wK.original_variant), (null == wK || null === (HK = wK.metadata) || void 0 === HK ? void 0 : HK.original_payload) && (pK.$feature_flag_original_payload = null == wK || null === (hK = wK.metadata) || void 0 === hK ? void 0 : hK.original_payload), iK.length && (pK.$feature_flag_error = iK.join(",")), this._captureFeatureFlagCalled(pK)
        }
        return pK ? {
          key: KK,
          enabled: !!aK,
          variant: "string" == typeof aK ? aK : void 0,
          payload: RA(AK)
        } : void 0
      }
      _captureFeatureFlagCalled(KK) {
        try {
          var wK;
          null === (wK = this._client) || void 0 === wK || wK.capture("$feature_flag_called", KK)
        } catch (KK) {
          this._logger.error("Failed to capture feature flag call", KK)
        }
      }
      getRemoteConfigPayload(KK, wK) {
        this._getRemoteConfigPayload(KK, wK)
      }
      _getRemoteConfigPayload(KK, wK) {
        var iK = this;
        return Ti((function*() {
          const pK = iK._client;
          if (!pK) return;
          const aK = {
              distinct_id: pK.distinctId,
              token: pK.projectToken,
              person_properties: {
                $lib: pK.library.name,
                $lib_version: pK.library.version
              }
            },
            AK = iK._getValidEvaluationEnvironments();
          AK.length && (aK.evaluation_contexts = AK);
          const XK = iK._getValidFlagKeys();
          let VK;
          Hi(XK) || (aK.flag_keys = XK);
          try {
            var rK;
            const wK = null === (rK = (yield pK.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: aK,
              compression: iK._config.compression,
              sentAt: "body",
              timeoutMs: iK._config.requestTimeoutMs
            })).json) || void 0 === rK ? void 0 : rK.featureFlagPayloads;
            VK = (null == wK ? void 0 : wK[KK]) || void 0
          } catch (KK) {
            return void iK._logger.error("Remote config feature flag request failed", KK)
          }
          try {
            wK(VK)
          } catch (KK) {
            iK._logger.error("Remote config feature flag callback failed", KK)
          }
        }))()
      }
      isFeatureEnabled(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (wK.fresh && !this._flagsLoadedFromRemote) return wK.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + KK + Fv), wK.defaultValue;
        const iK = this.getFeatureFlag(KK, wK);
        return Hi(iK) ? wK.defaultValue : !!iK
      }
      addFeatureFlagsHandler(KK) {
        this.featureFlagEventHandlers.push(KK)
      }
      removeFeatureFlagsHandler(KK) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((wK => wK !== KK))
      }
      receivedFeatureFlags(KK, wK, iK) {
        this._receivedFeatureFlags(KK, wK, iK)
      }
      _receivedFeatureFlags(KK, wK, iK) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const pK = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            aK = arguments.length > 4 ? arguments[4] : void 0,
            AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ev;
          const XK = ((KK, wK) => {
              const iK = KK.flags;
              if (iK) {
                const wK = Object.fromEntries(Object.keys(iK).map((KK => {
                    var wK;
                    return [KK, null !== (wK = iK[KK].variant) && void 0 !== wK ? wK : iK[KK].enabled]
                  }))),
                  pK = Object.fromEntries(Object.keys(iK).filter((KK => iK[KK].enabled)).filter((KK => {
                    var wK;
                    return !Hi(null === (wK = iK[KK].metadata) || void 0 === wK ? void 0 : wK.payload)
                  })).map((KK => {
                    var wK;
                    return [KK, null === (wK = iK[KK].metadata) || void 0 === wK ? void 0 : wK.payload]
                  })));
                return ga(ga({}, KK), {}, {
                  featureFlags: wK,
                  featureFlagPayloads: pK
                })
              }
              return KK.featureFlags && wK.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), KK
            })(KK, AK),
            QK = XK.flags,
            jK = XK.featureFlags,
            tK = XK.featureFlagPayloads;
          if (!jK) return;
          const RK = KK.requestId,
            cK = KK.evaluatedAt;
          if (qi(jK)) {
            AK.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const KK = {};
            if (jK)
              for (let wK = 0; jK.length > wK; wK++) KK[jK[wK]] = !0;
            return {
              [VK]: jK,
              [sK]: KK,
              [vK]: !1
            }
          }
          let uK = jK,
            YK = tK,
            qK = QK;
          if (null == aK ? void 0 : aK.partialResponse) {
            const KK = Object.keys(uK),
              aK = YK || {};
            uK = ga(ga({}, wK), uK), YK = ga(ga({}, iK), aK), KK.forEach((KK => {
              KK in aK || null == YK || delete YK[KK]
            })), qK = ga(ga({}, pK), qK)
          } else if (KK.errorsWhileComputingFlags)
            if (QK) {
              const KK = new Set(Object.keys(QK).filter((KK => {
                var wK;
                return !(null === (wK = QK[KK]) || void 0 === wK ? void 0 : wK.failed)
              })));
              uK = ga(ga({}, wK), Object.fromEntries(Object.entries(uK).filter((wK => {
                let [iK] = wK;
                return KK.has(iK)
              }))));
              const aK = Object.fromEntries(Object.entries(YK || {}).filter((wK => {
                let [iK] = wK;
                return KK.has(iK)
              })));
              YK = ga(ga({}, iK), aK), KK.forEach((KK => {
                KK in aK || null == YK || delete YK[KK]
              })), qK = ga(ga({}, pK), Object.fromEntries(Object.entries(qK || {}).filter((wK => {
                let [iK] = wK;
                return KK.has(iK)
              }))))
            } else uK = ga(ga({}, wK), uK), YK = ga(ga({}, iK), YK), qK = ga(ga({}, pK), qK);
          return ga(ga({
            [VK]: Object.keys(Sv(uK)),
            [sK]: uK || {},
            [PK]: YK || {},
            [rK]: qK || {},
            [vK]: !0 === KK.minimalFlagCalledEvents
          }, RK ? {
            [UK]: RK
          } : {}), cK ? {
            [WK]: cK
          } : {})
        }(KK, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), iK, this._logger);
        if (pK)
          if (!1 === (null == iK ? void 0 : iK.persist)) {
            const KK = !Hi(this._client.kv.get(sK));
            this._bootstrapState = pK, KK || this._set(pK)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(pK, KK, !!(null == iK ? void 0 : iK.partialResponse)), this._set(pK);
        else wK && this._fallBackToPersistedFlags();
        wK || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(wK)
      }
      override(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: KK,
          suppressWarning: wK
        })
      }
      overrideFeatureFlags(KK) {
        this._overrideFeatureFlags(KK)
      }
      _overrideFeatureFlags(KK) {
        if (this._client) {
          if (!1 === KK) return this._remove([uK, YK]), this._fireFeatureFlagsCallbacks(), void ov.info("All overrides cleared");
          if (qi(KK)) return this._set({
            [uK]: zv(KK)
          }), this._fireFeatureFlagsCallbacks(), void ov.info("Flag overrides set", {
            flags: KK
          });
          if (KK && "object" == typeof KK && ("flags" in KK || "payloads" in KK)) {
            var wK;
            const iK = KK;
            this._override_warning = Boolean(null !== (wK = iK.suppressWarning) && void 0 !== wK && wK);
            const pK = {},
              aK = iK.flags,
              AK = iK.payloads;
            return aK && (pK[uK] = qi(aK) ? zv(aK) : aK), AK && (pK[YK] = AK), Object.keys(pK).length && this._set(pK), !1 === aK && !1 === AK ? this._remove([uK, YK]) : !1 === aK ? this._remove(uK) : !1 === AK && this._remove(YK), this._fireFeatureFlagsCallbacks(), !1 === aK ? ov.info("Flag overrides cleared") : aK && ov.info("Flag overrides set", {
              flags: aK
            }), void(!1 === AK ? ov.info("Payload overrides cleared") : AK && ov.info("Payload overrides set", {
              payloads: AK
            }))
          }
          if (KK && "object" == typeof KK) return this._set({
            [uK]: KK
          }), this._fireFeatureFlagsCallbacks(), void ov.info("Flag overrides set", {
            flags: KK
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: KK
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(KK) {
        if (this.addFeatureFlagsHandler(KK), this._hasLoadedFlags) {
          const {
            flags: wK,
            flagVariants: iK
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            KK(wK, iK)
          } catch (KK) {
            this._logger.error("Error while running feature flags callback", KK)
          }
        }
        return () => this.removeFeatureFlagsHandler(KK)
      }
      updateEarlyAccessFeatureEnrollment(KK, wK, iK) {
        var pK;
        const aK = (this._prop("$early_access_features") || []).find((wK => wK.flagKey === KK)),
          AK = {
            [`$feature_enrollment/${KK}`]: wK
          },
          XK = {
            $feature_flag: KK,
            $feature_enrollment: wK,
            $set: AK
          };
        aK && (XK.$early_access_feature_name = aK.name), iK && (XK.$feature_enrollment_stage = iK);
        const rK = ga(ga({}, this.getFlagVariants()), {}, {
          [KK]: wK
        });
        null === (pK = this._crossTabPersistence) || void 0 === pK || pK.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [KK],
          $enabled_feature_flags: [KK],
          $stored_person_properties: Object.keys(AK)
        }), this._set({
          [VK]: Object.keys(Sv(rK)),
          [sK]: rK,
          [tK]: ga(ga({}, this._prop("$stored_person_properties") || {}), AK)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var QK;
          null === (QK = this._client) || void 0 === QK || QK.capture("$feature_enrollment_update", XK)
        } catch (KK) {
          this._logger.error("Failed to capture early access feature enrollment", KK)
        }
      }
      getEarlyAccessFeatures(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = arguments.length > 2 ? arguments[2] : void 0;
        const pK = this._prop(XK);
        !pK || wK ? this._getEarlyAccessFeatures(KK, iK) : KK(pK)
      }
      _getEarlyAccessFeatures(KK, wK) {
        var iK = this;
        return Ti((function*() {
          const pK = iK._client;
          if (!pK) return;
          const aK = wK ? `&${wK.map((KK=>`stage=${KK}`)).join("&")}` : "";
          let AK;
          try {
            const KK = yield pK.sendRequest(`/api/early_access_features/?token=${pK.projectToken}${aK}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!KK.json) return;
            AK = KK.json.earlyAccessFeatures, iK._set({
              [XK]: AK
            })
          } catch (KK) {
            return void iK._logger.error("Early access feature request failed", KK)
          }
          try {
            KK(AK)
          } catch (KK) {
            iK._logger.error("Early access feature callback failed", KK)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const KK = this.getFlags(),
          wK = this.getFlagVariants();
        return {
          flags: KK.filter((KK => wK[KK])),
          flagVariants: Object.keys(wK).filter((KK => wK[KK])).reduce(((KK, iK) => (KK[iK] = wK[iK], KK)), {})
        }
      }
      _fireFeatureFlagsCallbacks(KK) {
        this._rebuildEventProperties();
        const {
          flags: wK,
          flagVariants: iK
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((pK => {
          try {
            pK(wK, iK, {
              errorsLoading: KK
            })
          } catch (KK) {
            this._logger.error("Error while running feature flags callback", KK)
          }
        }))
      }
      setPersonPropertiesForFlags(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(KK, wK)
      }
      _setPersonPropertiesForFlags(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iK = this._prop("$stored_person_properties") || {},
          pK = (null == KK ? void 0 : KK.$set) || ((null == KK ? void 0 : KK.$set_once) ? {} : KK),
          aK = null == KK ? void 0 : KK.$set_once,
          AK = {};
        if (aK)
          for (const XK in aK)({}).hasOwnProperty.call(aK, XK) && (XK in iK || (AK[XK] = aK[XK]));
        this._set({
          [tK]: ga(ga(ga({}, iK), AK), pK)
        }), wK && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iK = ga({}, this._prop("$stored_person_properties") || {});
        KK.forEach((KK => {
          delete iK[KK]
        })), this._set({
          [tK]: iK
        }), wK && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(tK), KK && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iK = this._prop("$stored_group_properties") || {},
          pK = ga({}, iK);
        for (const aK of Object.keys(KK)) pK[aK] = ga(ga({}, iK[aK]), KK[aK]);
        this._set({
          [jK]: pK
        }), wK && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(KK) {
        if (KK) {
          const wK = this._prop("$stored_group_properties") || {};
          this._set({
            [jK]: ga(ga({}, wK), {}, {
              [KK]: {}
            })
          })
        } else this._remove(jK)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "VK"), this._settleReloads(this._activeReloads, "VK"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Tv = xX("[FeatureFlags]");
    var Gv = class {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(KK, wK)
      }
      update(KK, wK) {
        this._snapshot = ((KK, wK) => {
          var iK, pK, aK, AK, XK, VK, rK, QK;
          return {
            bootstrap: {
              featureFlags: null !== (iK = null === (pK = KK.bootstrap) || void 0 === pK ? void 0 : pK.featureFlags) && void 0 !== iK ? iK : void 0,
              featureFlagPayloads: null !== (aK = null === (AK = KK.bootstrap) || void 0 === AK ? void 0 : AK.featureFlagPayloads) && void 0 !== aK ? aK : void 0
            },
            remoteRequestsDisabled: wK,
            featureFlagsDisabled: !!KK.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!KK.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!KK.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: KK.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (XK = KK.remote_config_refresh_interval_ms) && void 0 !== XK ? XK : 3e5,
            idleRefreshBackoff: Hi(KK.remote_config_refresh_interval_ms),
            requestTimeoutMs: KK.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (VK = KK.feature_flag_request_max_retries) && void 0 !== VK ? VK : 1),
            compression: KK.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (rK = null !== (QK = KK.evaluation_contexts) && void 0 !== QK ? QK : KK.evaluation_environments) && void 0 !== rK ? rK : [],
            flagKeys: qi(KK.flag_keys) ? KK.flag_keys : void 0
          }
        })(KK, wK), !KK.evaluation_environments || KK.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Tv.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Hi(KK.flag_keys) || qi(KK.flag_keys) || Tv.error("Invalid flag_keys found:", KK.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Ev = KK => Fi(KK) && ("RangeError" === KK.name && 0 === KK.message.indexOf("Maximum call stack size exceeded") || "InternalError" === KK.name && "too much recursion" === KK.message),
      kv = xX("[Error tracking]"),
      lv = "webkit-masked-url:",
      nv = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Bv = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", lv],
      Ks = ["__firefox__", "__gCrWeb"],
      ws = "Refusing to render web experiment since the viewer is a likely bot",
      ps = {
        icontains: (KK, wK) => wK.toLowerCase().indexOf(KK.toLowerCase()) > -1,
        not_icontains: (KK, wK) => -1 === wK.toLowerCase().indexOf(KK.toLowerCase()),
        regex: (KK, wK) => pU(wK, KK),
        not_regex: (KK, wK) => !pU(wK, KK),
        exact: (KK, wK) => wK === KK,
        is_not: (KK, wK) => wK !== KK
      },
      as = xX("[Conversations]"),
      As = "Conversations not available yet.";

    function Xs(KK, wK) {
      var iK, pK, aK, AK, XK, VK, rK;
      const QK = null !== (iK = null == KK ? void 0 : KK.flushIntervalMs) && void 0 !== iK ? iK : 3e3,
        WK = null !== (pK = null == KK ? void 0 : KK.maxBufferSize) && void 0 !== pK ? pK : 100,
        UK = (null == wK ? void 0 : wK.consoleCapture) ? void 0 : null !== (aK = null == KK ? void 0 : KK.maxLogsPerInterval) && void 0 !== aK ? aK : 1e3,
        vK = Hi(UK) ? Math.max(WK, 2048) : Math.max(WK, UK),
        sK = ga(ga({}, function() {
          let KK = "",
            wK = "";
          try {
            var iK;
            const pK = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              aK = null == pK || null === (iK = pK.navigator) || void 0 === iK ? void 0 : iK.userAgent;
            aK && ([KK, wK] = Ka(aK))
          } catch (KK) {}
          return function(KK, wK) {
            const iK = function(KK) {
              if (KK) return {}.hasOwnProperty.call(IX, KK) ? IX[KK] : KK
            }(KK);
            return ga(ga({}, iK ? {
              "os.name": iK
            } : {}), wK ? {
              "os.version": wK
            } : {})
          }(KK, wK)
        }()), null == KK ? void 0 : KK.resourceAttributes);
      return {
        serviceName: null !== (AK = null !== (XK = null == sK ? void 0 : sK["service.name"]) && void 0 !== XK ? XK : null == KK ? void 0 : KK.serviceName) && void 0 !== AK ? AK : null == wK ? void 0 : wK.serviceNameDefault,
        serviceVersion: null !== (VK = null == sK ? void 0 : sK["service.version"]) && void 0 !== VK ? VK : null == KK ? void 0 : KK.serviceVersion,
        environment: null !== (rK = null == sK ? void 0 : sK["deployment.environment"]) && void 0 !== rK ? rK : null == KK ? void 0 : KK.environment,
        resourceAttributes: sK,
        beforeSend: null == KK ? void 0 : KK.beforeSend,
        flushIntervalMs: QK,
        maxBufferSize: WK,
        maxQueueSize: vK,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: QK,
        maxLogsPerInterval: UK,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Vs = ["debug", "log", "warn", "error", "info"],
      rs = KK => {
        for (; null == KK ? void 0 : KK.__rrweb_original__;) KK = KK.__rrweb_original__;
        return KK
      },
      Qs = "console",
      Ws = "__posthogHandledLogsRequestError",
      Us = (KK, wK) => {
        const iK = KK instanceof Error ? KK : new Error(wK);
        return iK[Ws] = !0, iK
      },
      vs = KK => !!KK && "object" == typeof KK && !0 === KK[Ws];
    var ss = class {
      get _coreLogger() {
        var KK = this;
        return ga(ga({}, this._logger), {}, {
          error: function() {
            for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
            iK.some(vs) || KK._logger.error(...iK)
          }
        })
      }
      constructor(KK, wK) {
        var iK;
        this._configSource = KK, this._getSdkContext = wK, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = xX("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var KK, wK;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (KK = this._core) || void 0 === KK || KK.onReconnect(), null === (wK = this._consoleCore) || void 0 === wK || wK.onReconnect())
        }, this._isLogsEnabled = !!(null === (iK = KK.get()) || void 0 === iK ? void 0 : iK.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (pK) {
            this._window = void 0
          }
          this._window && (nX(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(KK, wK, iK, pK) {
        this._listenForReconnect();
        const aK = Xs(this._configSource.get(), iK);
        return [new OX(this._createHost(KK, wK), aK, this._coreLogger, (() => this._getSdkContext()), (KK => KK()), void 0, pK), aK]
      }
      _getCore() {
        const KK = this._configSource.get();
        var wK;
        return this._core && this._resolvedFrom === KK || (null === (wK = this._core) || void 0 === wK || wK.reset(), this._resolvedFrom = KK, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (KK => {
          this._queue = KK
        }))), this._core
      }
      _getConsoleCore() {
        const KK = this._configSource.get();
        var wK;
        return this._consoleCore && this._consoleResolvedFrom === KK || (null === (wK = this._consoleCore) || void 0 === wK || wK.reset(), this._consoleResolvedFrom = KK, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (KK => {
          this._consoleQueue = KK
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Qs)), this._consoleCore
      }
      setup(KK) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = KK, this._logger = KK.logger.createLogger("[logs]"), Iv(KK.kv.initialize(), (() => {
          this._disposed || this._finishSetup(KK)
        }))
      }
      _finishSetup(KK) {
        var wK;
        this._listenForReconnect(), (null === (wK = this._configSource.get()) || void 0 === wK ? void 0 : wK.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && KK.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let iK = !1;
        const pK = KK.onRemoteConfig((KK => {
          var wK;
          iK = KK.ok && !0 === (null === (wK = KK.config.logs) || void 0 === wK ? void 0 : wK.captureConsoleLogs), this.onRemoteConfig(KK)
        }));
        this._disposed ? pK.dispose() : (this._remoteConfigSubscription = pK, iK || this.loadIfEnabled())
      }
      dispose() {
        var KK, wK, iK, pK, aK, AK, XK;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (KK = this._remoteConfigSubscription) || void 0 === KK || KK.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (wK = this._window) || void 0 === wK || wK.removeEventListener("online", this._onReconnect), null === (iK = this._consoleLogsDispose) || void 0 === iK || iK.call(this), this._consoleLogsDispose = void 0, null === (pK = this._core) || void 0 === pK || pK.clearQueue(), null === (aK = this._consoleCore) || void 0 === aK || aK.clearQueue(), null === (AK = this._core) || void 0 === AK || AK.reset(), null === (XK = this._consoleCore) || void 0 === XK || XK.reset())
      }
      onRemoteConfig(KK) {
        var wK, iK;
        if (this._disposed) return;
        const pK = KK.ok ? null === (wK = KK.config.logs) || void 0 === wK ? void 0 : wK.captureConsoleLogs : void 0;
        Di(pK) ? this._stopRecorderStartedByPersistedHint() : (null === (iK = this._client) || void 0 === iK || iK.kv.set(this._configSource.captureHintKey, !!pK), pK ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var KK, wK, iK, pK;
        this._stopConsoleRecorder(), null === (KK = this._core) || void 0 === KK || KK.clearQueue(), this._queue = [], null === (wK = this._core) || void 0 === wK || wK.reset(), null === (iK = this._consoleCore) || void 0 === iK || iK.clearQueue(), this._consoleQueue = [], null === (pK = this._consoleCore) || void 0 === pK || pK.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(KK) {
        !this._disposed && this._client && this._getCore().captureLog(KK)
      }
      captureConsoleLog(KK) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(KK)
      }
      captureBufferedConsoleLog(KK, wK, iK) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(KK, {
          context: wK,
          occurredAtMs: iK
        })
      }
      _onOptOut() {
        var KK;
        this._stopConsoleRecorder(), null === (KK = this._consoleCore) || void 0 === KK || KK.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var KK, wK = this;
        if (this._isRecordingConsole || !(null === (KK = this._window) || void 0 === KK ? void 0 : KK.console)) return;
        const iK = Xs(this._configSource.get()).maxBufferSize;
        let pK = !0;
        this._consoleRecorderUnpatchers.push((() => {
          pK = !1
        }));
        for (const aK of Vs) {
          let AK;
          try {
            AK = rs(this._window.console[aK])
          } catch (KK) {
            continue
          }
          AK && this._consoleRecorderUnpatchers.push(Av(this._window.console, aK, (KK => {
            const XK = function() {
              for (var AK = arguments.length, XK = new Array(AK), VK = 0; VK < AK; VK++) XK[VK] = arguments[VK];
              try {
                pK && wK._recordConsoleEntry(aK, XK, iK)
              } catch (aK) {}
              return KK.apply(wK._window.console, XK)
            };
            return XK.__rrweb_original__ = AK, XK
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(KK, wK, iK) {
        var pK;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== wK.length)
          if (null === (pK = this._client) || void 0 === pK ? void 0 : pK.canCapture) {
            if (iK > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: KK,
                  args: wK,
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
          for (const KK of this._consoleRecorderUnpatchers) KK();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const KK = this._consoleBuffer;
        return this._stopConsoleRecorder(), KK
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (KK, wK) => this.captureLog({
            body: KK,
            level: "trace",
            attributes: wK
          }),
          debug: (KK, wK) => this.captureLog({
            body: KK,
            level: "debug",
            attributes: wK
          }),
          info: (KK, wK) => this.captureLog({
            body: KK,
            level: "info",
            attributes: wK
          }),
          warn: (KK, wK) => this.captureLog({
            body: KK,
            level: "warn",
            attributes: wK
          }),
          error: (KK, wK) => this.captureLog({
            body: KK,
            level: "error",
            attributes: wK
          }),
          fatal: (KK, wK) => this.captureLog({
            body: KK,
            level: "fatal",
            attributes: wK
          })
        }), this._capture_logger
      }
      flushLogs(KK) {
        this._client && (KK ? this._flushViaTransport(KK) : (this._core && this._core.flush().catch((KK => this._logFlushError(KK))), this._consoleCore && this._consoleCore.flush().catch((KK => this._logFlushError(KK)))))
      }
      flush() {
        var KK = this;
        return Ti((function*() {
          var wK, iK;
          const pK = null === (wK = KK._core) || void 0 === wK ? void 0 : wK.flush().catch((wK => KK._logFlushError(wK))),
            aK = null === (iK = KK._consoleCore) || void 0 === iK ? void 0 : iK.flush().catch((wK => KK._logFlushError(wK)));
          yield pK, yield aK
        }))()
      }
      _logFlushError(KK) {
        vs(KK) || this._logger.error("PostHog logs flush failed:", KK)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const KK = this._getConsoleLoader();
        if (KK) {
          this._isLoading = !0;
          try {
            KK(((KK, wK) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (KK || !wK) this._logger.error("Could not load logs script", KK), this._stopConsoleRecorder();
                else {
                  const KK = this._takeConsoleBuffer();
                  this._consoleLogsDispose = wK.initialize(this._client), this._isLoaded = !0, KK.length > 0 && wK.replay(this._client, KK)
                }
            }))
          } catch (KK) {
            throw this._isLoading = !1, KK
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(KK, wK) {
        const iK = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !iK.canCapture
          },
          getPersistedProperty: wK => wK === Wi.LogsQueue ? KK() : void 0,
          setPersistedProperty(KK, iK) {
            KK === Wi.LogsQueue && wK(null != iK ? iK : [])
          },
          _sendLogsBatch: KK => this._sendLogsBatch(KK),
          getLibraryId: () => iK.library.name,
          getLibraryVersion: () => iK.library.version
        }
      }
      _sendLogsBatch(KK) {
        return new Promise((wK => {
          if (or(this._consecutiveStatusZeroFailures, 3)) return void wK({
            kind: "fatal",
            error: Us(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let iK = !1;
          const pK = KK => {
              iK || (iK = !0, clearTimeout(aK), wK(KK))
            },
            aK = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), pK({
                kind: "retry-later",
                error: Us(void 0, "logs request timed out")
              })
            }), 9e4),
            AK = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: KK,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((KK => {
            var wK;
            const iK = KK.statusCode;
            this._trackEndpointReachability(iK, AK), iK >= 200 && 300 > iK ? pK({
              kind: "ok"
            }) : 413 === iK ? pK({
              kind: "too-large"
            }) : 0 !== iK && 408 !== iK && 429 !== iK && 500 > iK ? pK({
              kind: "fatal",
              error: new Error(`logs request failed with status ${iK}`)
            }) : 0 === iK ? (KK.error || this._logger.warn("Logs request failed before receiving an HTTP response"), pK({
              kind: "retry-later",
              error: Us(KK.error, "logs request failed before receiving an HTTP response")
            })) : pK({
              kind: "retry-later",
              error: null !== (wK = KK.error) && void 0 !== wK ? wK : new Error(`logs request failed with status ${iK}`)
            })
          }), (KK => {
            pK({
              kind: "retry-later",
              error: KK
            })
          }))
        }))
      }
      _trackEndpointReachability(KK, wK) {
        (0 !== KK || wK) && (this._consecutiveStatusZeroFailures = Fr(KK, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(KK) {
        this._queue.length > 0 && this._drainQueueViaTransport(KK, this._queue, this._resolvedConfig, this._client.library.name, (KK => {
          this._queue = KK
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(KK, this._consoleQueue, this._consoleResolvedConfig, Qs, (KK => {
          this._consoleQueue = KK
        }))
      }
      _drainQueueViaTransport(KK, wK, iK, pK, aK) {
        if (0 === wK.length) return;
        const AK = wK.map((KK => KK.record));
        aK([]);
        const XK = CX(AK, bX(iK, this._client.library.name, this._client.library.version), pK, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: XK,
          compression: "best-available",
          transport: KK,
          timeoutMs: 6e4
        }).catch((KK => this._logFlushError(KK)))
      }
    };
    const ts = xX("[NetworkMetrics]"),
      Rs = () => {
        var KK;
        return (null == lw || null === (KK = lw.performance) || void 0 === KK ? void 0 : KK.now) ? lw.performance.now() : Date.now()
      },
      cs = {
        "http:": 80,
        "https:": 443
      },
      Ps = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      us = (KK, wK) => {
        var iK;
        const pK = String(wK);
        return {
          method: String(KK).toUpperCase(),
          url: (null === (iK = xr(pK)) || void 0 === iK ? void 0 : iK.href) || pK
        }
      },
      Ys = function(KK, wK, iK, pK, aK, AK) {
        let XK = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var VK, rK;
          const QK = aK();
          if (!QK) return;
          const WK = iK || void 0,
            UK = Rs() - pK,
            vK = xr(wK.url);
          if (vK && "http:" !== vK.protocol && "https:" !== vK.protocol) return;
          const sK = {
              url: (null == vK ? void 0 : vK.href) || wK.url,
              method: wK.method
            },
            jK = gi(QK.name) ? QK.name(sK) : Ni(QK.name) ? QK.name : "http.client.request.duration";
          if (!jK) return;
          const tK = XK && !WK ? void 0 : ((KK, wK) => KK ? 400 > KK ? void 0 : String(KK) : (null == wK ? void 0 : wK.name) || "_OTHER")(WK, AK),
            RK = ga(ga(ga(ga(ga({}, (KK => {
              const wK = Ps.has(KK) ? KK : "_OTHER";
              return ga({
                "http.request.method": wK
              }, "_OTHER" === wK && KK !== wK ? {
                "http.request.method_original": KK
              } : {})
            })(sK.method)), vK ? (KK => {
              return {
                "server.address": KK.hostname.startsWith("[") && KK.hostname.endsWith("]") ? KK.hostname.slice(1, -1) : KK.hostname,
                "server.port": Number(KK.port) || cs[KK.protocol],
                "url.scheme": KK.protocol.slice(0, -1),
                "url.template": (wK = KK.pathname, wK.split("/").map((KK => (KK => /^\d+$/.test(KK) || KK.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(KK))(KK) ? ":id" : KK)).join("/"))
              };
              var wK
            })(vK) : {}), WK ? {
              "http.response.status_code": WK
            } : {}), tK ? {
              "error.type": tK
            } : {}), null === (VK = QK.attributes) || void 0 === VK ? void 0 : VK.call(QK, sK, {
              status: WK,
              durationMs: UK
            }));
          null === (rK = KK.metrics) || void 0 === rK || rK.histogram(jK, UK, {
            unit: "ms",
            attributes: RK
          })
        } catch (KK) {
          ts.error("Failed to record network metric", KK)
        }
      },
      qs = () => {},
      gs = (KK, wK) => gi(null == lw ? void 0 : lw.fetch) ? Av(lw, "fetch", (iK => function() {
        for (var pK = arguments.length, aK = new Array(pK), AK = 0; AK < pK; AK++) aK[AK] = arguments[AK];
        const XK = Rs(),
          VK = iK.apply(this, aK);
        if (!wK()) return VK;
        try {
          var rK, QK, WK;
          const [iK, pK] = aK, AK = us(null !== (rK = null !== (QK = null == pK ? void 0 : pK.method) && void 0 !== QK ? QK : null == iK ? void 0 : iK.method) && void 0 !== rK ? rK : "GET", null !== (WK = null == iK ? void 0 : iK.url) && void 0 !== WK ? WK : iK);
          return VK.then((iK => (Ys(KK, AK, null == iK ? void 0 : iK.status, XK, wK, void 0, !0), iK)), (iK => {
            throw Ys(KK, AK, void 0, XK, wK, iK), iK
          }))
        } catch (KK) {
          return ts.error("Failed to observe fetch", KK), VK
        }
      })) : qs,
      Is = (KK, wK) => {
        var iK;
        const pK = null == lw || null === (iK = lw.XMLHttpRequest) || void 0 === iK ? void 0 : iK.prototype;
        if (!pK) return qs;
        const aK = new WeakMap,
          AK = Av(pK, "open", (KK => function() {
            for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
            try {
              (() => qW.has(this))() || aK.set(this, us(iK[0], iK[1]))
            } catch (KK) {
              ts.error("Failed to observe XHR open", KK)
            }
            return KK.apply(this, iK)
          })),
          XK = Av(pK, "send", (iK => function() {
            let pK;
            try {
              const iK = aK.get(this);
              if (iK && wK()) {
                const aK = Rs();
                pK = () => {
                  this.removeEventListener("loadend", pK), Ys(KK, iK, this.status, aK, wK)
                }, nX(this, "loadend", pK)
              }
            } catch (KK) {
              ts.error("Failed to observe XHR send", KK)
            }
            try {
              for (var AK = arguments.length, XK = new Array(AK), VK = 0; VK < AK; VK++) XK[VK] = arguments[VK];
              return iK.apply(this, XK)
            } catch (KK) {
              throw pK && this.removeEventListener("loadend", pK), KK
            }
          }));
        return () => {
          AK(), XK()
        }
      },
      Ls = new WeakMap,
      Hs = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      hs = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Ns(KK) {
      if (KK) return !0 === KK ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== KK.intent,
        model: !1 !== KK.model
      }
    }

    function bs(KK, wK) {
      return {}.hasOwnProperty.call(KK, wK)
    }

    function Cs(KK, wK) {
      const iK = Object.create(KK);
      return wK && Object.defineProperty(iK, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: wK
      }), iK
    }

    function Ds(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Ni(KK)) return;
      const pK = KK.trim();
      return pK ? (iK ? function(KK, wK) {
        return function(KK) {
          return KK.length >= 10240 && (JA.test(KK) || function(KK) {
            const wK = dA.exec(KK);
            if (!wK) return !1;
            let iK;
            try {
              iK = decodeURIComponent(KK.slice(wK[0].length))
            } catch (KK) {
              return !1
            }
            return fA.test(iK.replace(/[\r\n]/g, ""))
          }(KK) || OA.test(KK) && MA.test(KK))
        }(KK) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(KK, wK, iK) {
          const pK = 4 * iK.maxStringLength;
          if (KK.length > pK) {
            const aK = wK(KK.slice(0, function(KK, wK) {
              let iK = wK;
              for (; iK > 0 && !ZA.test(KK[iK - 1]);) iK--;
              return iK
            }(KK, pK)));
            if (aK.length >= 2 * iK.maxStringLength) return aK + iK.truncationSuffix
          }
          return wK(KK)
        }(KK, (KK => function(KK) {
          return UX(KK, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(KK) {
          let wK = KK.replace(GA, " ");
          return wK = wK.replace(EA, DA), wK = wK.replace(kA, DA), wK = wK.replace(lA, `$1${DA}`), wK = wK.replace(BA, jX), wK = wK.replace(nA, DA), wK = wK.replace(wX, `$1${DA}`), wK = wK.replace(iX, `$1${DA}`), wK
        }(vX(KK)))), wK)
      }(pK, hs) : pK).slice(0, wK) : void 0
    }

    function Ms(KK) {
      try {
        return Ii(KK) && !0 === KK.isError
      } catch (KK) {
        return !1
      }
    }
    const Os = {
        featureFlags: class extends mv {
          constructor(KK) {
            const wK = new Gv(KK.config, KK._shouldDisableFlags());
            super(wK), this.name = qU, this._instance = KK, this._mutableConfigSource = wK
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(KK, wK) {
            this._mutableConfigSource.update(KK, wK), this._onConfigUpdated()
          }
        }
      },
      ds = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var KK;
            return !!(null === (KK = this._lazyLoadedSessionRecording) || void 0 === KK ? void 0 : KK.isStarted)
          }
          get status() {
            var KK, wK;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (KK = null === (wK = this._lazyLoadedSessionRecording) || void 0 === wK ? void 0 : wK.status) && void 0 !== KK ? KK : this._recordingStatus
          }
          constructor(KK) {
            if (this._instance = KK, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = vv, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var KK, wK;
                if (!(null == Ki ? void 0 : Ki.visibilityState) || "visible" === Ki.visibilityState) return !0;
                const iK = null == lw || null === (KK = lw.performance) || void 0 === KK || null === (wK = KK.getEntriesByType) || void 0 === wK ? void 0 : wK.call(KK, "visibility-state");
                return !(null == iK ? void 0 : iK.length) || iK.some((KK => "visible" === KK.name))
              })(), this._onVisibilityChange = () => {
                var KK, wK;
                "visible" === (null == Ki ? void 0 : Ki.visibilityState) && (this._documentWasEverVisible = !0, null === (KK = this._lazyLoadedSessionRecording) || void 0 === KK || null === (wK = KK.setDocumentWasEverVisible) || void 0 === wK || wK.call(KK, !0))
              }, !this._instance.sessionManager) throw jv.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == Ki ? void 0 : Ki.addEventListener) && nX(Ki, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: KK = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var wK;
            this._sessionRecordingDisposed = !0, null == Ki || null === (wK = Ki.removeEventListener) || void 0 === wK || wK.call(Ki, "visibilitychange", this._onVisibilityChange), KK ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var KK;
            const wK = !!(null === (KK = this._instance.get_property("$session_recording_remote_config")) || void 0 === KK ? void 0 : KK.enabled),
              iK = !this._config.disable_session_recording,
              pK = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return lw && wK && iK && !pK
          }
          startIfEnabledOrStop(KK) {
            var wK;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (wK = this._lazyLoadedSessionRecording) || void 0 === wK ? void 0 : wK.isStarted)) return;
            const iK = !Hi(Object.assign) && !Hi(Array.from);
            this._isRecordingEnabled && iK ? (this._lazyLoadAndStart(KK), jv.info("starting")) : (this._recordingStatus = vv, this.stopRecording())
          }
          _lazyLoadAndStart(KK) {
            var wK, iK;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = sv), (null == Qi || null === (wK = Qi.__PosthogExtensions__) || void 0 === wK || null === (wK = wK.rrweb) || void 0 === wK ? void 0 : wK.record) && (null === (iK = Qi.__PosthogExtensions__) || void 0 === iK ? void 0 : iK.initSessionRecording)) this._onScriptLoaded(KK);
              else {
                var pK, aK;
                const wK = this._instance.sessionManager;
                null === (pK = Qi.__PosthogExtensions__) || void 0 === pK || null === (aK = pK.loadExternalDependency) || void 0 === aK || aK.call(pK, this._instance, this._scriptName, (iK => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === wK) return iK ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), jv.error("could not load recorder", iK)) : void this._onScriptLoaded(KK);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var KK, wK;
            null === (KK = this._persistFlagsOnSessionListener) || void 0 === KK || KK.call(this), this._persistFlagsOnSessionListener = void 0, null === (wK = this._lazyLoadedSessionRecording) || void 0 === wK || wK.stop()
          }
          _discardRecording() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var wK, iK;
            null === (wK = this._persistFlagsOnSessionListener) || void 0 === wK || wK.call(this), this._persistFlagsOnSessionListener = void 0, null === (iK = this._lazyLoadedSessionRecording) || void 0 === iK || iK.discard({
              discardProducerEvents: KK
            })
          }
          _resetSampling() {
            var KK, wK;
            null === (KK = this._persistence) || void 0 === KK || KK.unregister("$session_is_sampled"), null === (wK = this._persistence) || void 0 === wK || wK.unregister("$replay_sample_rate")
          }
          _validateSampleRate(KK, wK) {
            if (Di(KK)) return null;
            const iK = Ji(KK) ? KK : parseFloat(KK);
            return "number" != typeof(pK = iK) || !Number.isFinite(pK) || 0 > pK || pK > 1 ? (jv.warn(`${wK} must be between 0 and 1. Ignoring invalid value:`, KK), null) : iK;
            var pK
          }
          _persistRemoteConfig(KK) {
            if (this._persistence) {
              var wK, iK;
              const pK = this._persistence,
                aK = () => {
                  var wK;
                  const iK = !1 === KK.sessionRecording ? void 0 : KK.sessionRecording,
                    aK = this._validateSampleRate(null === (wK = this._config.session_recording) || void 0 === wK ? void 0 : wK.sampleRate, "session_recording.sampleRate"),
                    AK = this._validateSampleRate(null == iK ? void 0 : iK.sampleRate, "remote config sampleRate"),
                    XK = null != aK ? aK : AK;
                  Di(XK) && this._resetSampling();
                  const VK = null == iK ? void 0 : iK.minimumDurationMilliseconds;
                  pK.register({
                    [SK]: ga(ga({
                      cache_timestamp: Date.now(),
                      enabled: !!iK
                    }, iK), {}, {
                      networkPayloadCapture: ga({
                        capturePerformance: KK.capturePerformance
                      }, null == iK ? void 0 : iK.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == iK ? void 0 : iK.recordCanvas,
                        fps: null == iK ? void 0 : iK.canvasFps,
                        quality: null == iK ? void 0 : iK.canvasQuality
                      },
                      sampleRate: XK,
                      minimumDurationMilliseconds: Hi(VK) ? null : VK,
                      endpoint: null == iK ? void 0 : iK.endpoint,
                      triggerMatchType: null == iK ? void 0 : iK.triggerMatchType,
                      masking: null == iK ? void 0 : iK.masking,
                      urlTriggers: null == iK ? void 0 : iK.urlTriggers,
                      version: null == iK ? void 0 : iK.version,
                      triggerGroups: null == iK ? void 0 : iK.triggerGroups
                    })
                  })
                };
              aK(), null === (wK = this._persistFlagsOnSessionListener) || void 0 === wK || wK.call(this), this._persistFlagsOnSessionListener = null === (iK = this._instance.sessionManager) || void 0 === iK ? void 0 : iK.onSessionId(aK)
            }
          }
          onRemoteConfig(KK) {
            const wK = KK.ok ? KK.config : void 0;
            return wK && "sessionRecording" in wK ? !1 === wK.sessionRecording ? (this._persistRemoteConfig(wK), void this._discardRecording()) : (this._persistRemoteConfig(wK), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Jw]: !0
            }), jv.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var iK;
            (null === (iK = this._lazyLoadedSessionRecording) || void 0 === iK ? void 0 : iK.log) ? this._lazyLoadedSessionRecording.log(KK, wK): jv.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var KK, wK;
            const iK = null === (KK = this._instance) || void 0 === KK || null === (KK = KK.persistence) || void 0 === KK ? void 0 : KK.get_property(SK);
            return (null == iK || null === (wK = iK.scriptConfig) || void 0 === wK ? void 0 : wK.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const KK = this._instance.get_property(SK);
            if (!KK) return !1;
            let wK;
            try {
              wK = "object" == typeof KK ? KK : JSON.parse(KK)
            } catch (KK) {
              return jv.warn("persisted remote config for session recording is invalid and will be ignored", KK), !1
            }
            return !Di(wK.cache_timestamp) && 36e5 >= Date.now() - wK.cache_timestamp
          }
          _onScriptLoaded(KK) {
            var wK, iK, pK;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (wK = Qi.__PosthogExtensions__) || void 0 === wK ? void 0 : wK.initSessionRecording)) return jv.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Dw]: !0
              });
              var aK;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (aK = Qi.__PosthogExtensions__) || void 0 === aK ? void 0 : aK.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", jv.info("persisted remote config is stale, requesting fresh config before starting"), void new xQ(this._instance).load()
              }
              this._recordingStatus = sv, null === (iK = (pK = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === iK || iK.call(pK, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(KK)
            } else this._recordingStatus = vv
          }
          onRRwebEmit(KK) {
            var wK, iK;
            null === (wK = this._lazyLoadedSessionRecording) || void 0 === wK || null === (iK = wK.onRRwebEmit) || void 0 === iK || iK.call(wK, KK)
          }
          overrideLinkedFlag() {
            var KK, wK;
            this._lazyLoadedSessionRecording || null === (wK = this._persistence) || void 0 === wK || wK.register({
              $replay_override_linked_flag: !0
            }), null === (KK = this._lazyLoadedSessionRecording) || void 0 === KK || KK.overrideLinkedFlag()
          }
          overrideSampling() {
            var KK, wK;
            this._lazyLoadedSessionRecording || null === (wK = this._persistence) || void 0 === wK || wK.register({
              $replay_override_sampling: !0
            }), null === (KK = this._lazyLoadedSessionRecording) || void 0 === KK || KK.overrideSampling()
          }
          overrideTrigger(KK) {
            var wK, iK;
            this._lazyLoadedSessionRecording || null === (iK = this._persistence) || void 0 === iK || iK.register({
              ["url" === KK ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (wK = this._lazyLoadedSessionRecording) || void 0 === wK || wK.overrideTrigger(KK)
          }
          get sdkDebugProperties() {
            var KK;
            const wK = {};
            for (const pK of tv) {
              var iK;
              const KK = null === (iK = this._instance.sessionPersistence) || void 0 === iK ? void 0 : iK.get_property(pK);
              Hi(KK) || (wK[pK] = KK)
            }
            return ga(ga({}, wK), (null === (KK = this._lazyLoadedSessionRecording) || void 0 === KK ? void 0 : KK.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(KK, wK) {
            var iK;
            return !!(null === (iK = this._lazyLoadedSessionRecording) || void 0 === iK ? void 0 : iK.tryAddCustomEvent(KK, wK))
          }
          flushBeforeIdentityReset() {
            var KK, wK;
            null === (KK = this._lazyLoadedSessionRecording) || void 0 === KK || null === (wK = KK.flushBeforeIdentityReset) || void 0 === wK || wK.call(KK)
          }
        }
      },
      fs = {
        autocapture: class extends Kv {
          constructor(KK) {
            super(new wv(KK)), this.instance = KK
          }
        },
        historyAutocapture: class {
          constructor(KK) {
            this._isFlushingPageview = !1, this._instance = KK, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const KK = this._getCaptureOptions();
            return !!(KK.path || KK.search || this._shouldCaptureHashChanges(KK))
          }
          startIfEnabled() {
            this.isEnabled && (ZX.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, ZX.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            lw && lw.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(KK) {
            var wK;
            if (!lw || (null === (wK = lw.history[KK]) || void 0 === wK ? void 0 : wK.__posthog_wrapped__)) return;
            const iK = this;
            Av(lw.history, KK, (wK => function(pK, aK, AK) {
              var XK;
              iK._isUrlChanging(AK) && iK._flushPendingPageview(), wK.call(this, pK, aK, AK), iK._capturePageview(KK, !iK._isFlushingPageview && "popstate" !== (null == lw || null === (XK = lw.event) || void 0 === XK ? void 0 : XK.type))
            }))
          }
          _getCurrentLocation() {
            const KK = null == lw ? void 0 : lw.location;
            if (null == KK ? void 0 : KK.pathname) return {
              pathname: KK.pathname,
              search: KK.search,
              hash: KK.hash
            }
          }
          _getCaptureOptions() {
            const KK = this._instance.config.capture_pageview;
            return "history_change" === KK ? {
              path: !0
            } : Ii(KK) ? KK : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(KK) {
            const wK = this._getCaptureOptions(),
              iK = this._lastLocation;
            return !(!iK || !(wK.path && KK.pathname !== iK.pathname || wK.search && KK.search !== iK.search || this._shouldCaptureHashChanges(wK) && KK.hash !== iK.hash))
          }
          _capturePageview(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              wK || this._flushPendingPageview();
              const iK = this._getCurrentLocation();
              if (!iK) return;
              if (this._hasLocationChanged(iK)) {
                const iK = () => this._instance.capture(Tw, {
                  navigation_type: KK
                });
                wK ? (this._pendingPageview = iK, Promise.resolve().then((() => this._flushPendingPageview()))) : iK()
              }
              this._lastLocation = iK
            } catch (wK) {
              ZX.error(`Error capturing ${KK} pageview`, wK)
            }
          }
          _isUrlChanging(KK) {
            var wK, iK;
            return !(Di(KK) || !lw) && (null === (wK = xr(String(KK))) || void 0 === wK ? void 0 : wK.href) !== (null === (iK = lw.location) || void 0 === iK ? void 0 : iK.href)
          }
          _flushPendingPageview() {
            const KK = this._pendingPageview;
            if (KK) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                KK()
              } catch (KK) {
                ZX.error("Error capturing deferred pageview", KK)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const KK = () => {
              this._capturePageview("popstate")
            };
            nX(lw, "popstate", KK), this._popstateListener = () => {
              lw && lw.removeEventListener("popstate", KK)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const KK = () => {
              this._capturePageview("hashchange")
            };
            nX(lw, "hashchange", KK), this._hashchangeListener = () => {
              lw && lw.removeEventListener("hashchange", KK)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(KK) {
            var wK;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = KK, this._enabledServerSide = !!(null === (wK = this.instance.persistence) || void 0 === wK ? void 0 : wK.props[dK]), this.rageclicks = new EU(KK.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let KK = 5e3;
            return Ii(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (KK = this._config.capture_heatmaps.flush_interval_milliseconds), KK
          }
          get isEnabled() {
            return Di(this._config.capture_heatmaps) ? Di(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Rv.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var KK;
              clearInterval(null !== (KK = this._flushInterval) && void 0 !== KK ? KK : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(KK) {
            if (!KK.ok) return;
            const wK = KK.config;
            if (!("heatmaps" in wK)) return;
            const iK = !!wK.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [dK]: iK
            }), this._enabledServerSide = iK, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const KK = this._buffer;
            return this._buffer = void 0, KK
          }
          _onDeadClick(KK) {
            cv(KK.originalEvent) && this._onClick(KK.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Ki ? void 0 : Ki.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            lw && Ki && (this._flushHandler = this._flush.bind(this), nX(lw, mw, this._flushHandler), this._onClickHandler = KK => this._onClick(KK || (null == lw ? void 0 : lw.event)), nX(Ki, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = KK => this._onMouseMove(KK || (null == lw ? void 0 : lw.event)), nX(Ki, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Lr(this.instance, gr, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), nX(Ki, qK, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var KK;
            lw && Ki && (this._flushHandler && lw.removeEventListener(mw, this._flushHandler), this._onClickHandler && Ki.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && Ki.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && Ki.removeEventListener(qK, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (KK = this._deadClicksCapture) || void 0 === KK || KK.stop(), this._initialized = !1)
          }
          _getProperties(KK, wK) {
            const iK = this.instance.scrollManager.scrollY(),
              pK = this.instance.scrollManager.scrollX(),
              aK = this.instance.scrollManager.scrollElement(),
              AK = function(KK, wK, iK) {
                let pK = KK;
                for (; pK && JV(pK) && !MV(pK, "body");) {
                  if (pK === iK) return !1;
                  let VK;
                  try {
                    var aK, AK, XK;
                    VK = null === (aK = null !== (AK = null === (XK = pK.ownerDocument) || void 0 === XK ? void 0 : XK.defaultView) && void 0 !== AK ? AK : lw) || void 0 === aK ? void 0 : aK.getComputedStyle(pK).position
                  } catch (KK) {
                    return !1
                  }
                  if (ji(wK, VK)) return !0;
                  pK = mV(pK)
                }
                return !1
              }(xV(KK), ["fixed", "sticky"], aK);
            return {
              x: KK.clientX + (AK ? 0 : pK),
              y: KK.clientY + (AK ? 0 : iK),
              target_fixed: AK,
              type: wK
            }
          }
          _onClick(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var iK;
            if (DV(KK.target) || !cv(KK)) return;
            const pK = this._getProperties(KK, wK);
            (null === (iK = this.rageclicks) || void 0 === iK ? void 0 : iK.isRageClick(KK.clientX, KK.clientY, (new Date).getTime())) && ar(xV(KK), this.instance.config.rageclick) && this._capture(ga(ga({}, pK), {}, {
              type: "rageclick"
            })), this._capture(pK)
          }
          _onMouseMove(KK) {
            !DV(KK.target) && cv(KK) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(KK, "mousemove"))
            }), 500))
          }
          _capture(KK) {
            if (!lw) return;
            const wK = this._config.disable_capture_url_hashes ? ja(lw.location.href) : lw.location.href,
              iK = this._config.custom_personal_data_properties,
              pK = this._config.mask_personal_data_properties ? [...mr, ...iK || []] : [],
              aK = zr(wK, pK, Gr);
            this._buffer = this._buffer || {}, this._buffer[aK] || (this._buffer[aK] = []), this._buffer[aK].push(KK)
          }
          _flush() {
            this._buffer && !Li(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Lr,
        webVitalsAutocapture: class {
          constructor(KK) {
            var wK;
            this._instance = KK, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", ga({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((KK, wK) => ga(ga({}, KK), {}, {
                [`$web_vitals_${wK.name}_event`]: ga({}, wK),
                [`$web_vitals_${wK.name}_value`]: wK.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = KK => {
              var wK;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Di(null == KK ? void 0 : KK.name) || Di(null == KK ? void 0 : KK.value)) return void Vv.error("Invalid metric received", KK);
              const iK = "string" == typeof KK.navigationURL ? KK.navigationURL : void 0,
                pK = this._maskedURL(iK);
              if (Hi(pK)) return;
              const aK = Ji(KK.navigationId) || "string" == typeof KK.navigationId ? `navigation:${KK.navigationId}` : `url:${pK}`;
              if (this._maxAllowedValue && KK.value >= this._maxAllowedValue) return void Vv.error("Ignoring metric with value >= " + this._maxAllowedValue, KK);
              this._buffer.navigationKey !== aK && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Hi(this._buffer.navigationKey) && (this._buffer.navigationKey = aK, this._buffer.url = pK), this._buffer.firstMetricTimestamp = Hi(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const AK = null === (wK = this._instance.sessionManager) || void 0 === wK ? void 0 : wK.checkAndGetSessionAndWindowId(!0),
                XK = ga(ga(ga({}, KK), iK ? {
                  navigationURL: pK
                } : {}), {}, {
                  $current_url: pK,
                  timestamp: Date.now()
                });
              if (delete XK.entries, Ii(KK.attribution) && this.attributionMetrics.indexOf(KK.name) > -1) {
                const wK = {};
                for (const iK of Uv) {
                  const pK = "url" === iK && "string" == typeof KK.attribution[iK] ? this._maskedURL(KK.attribution[iK]) : KK.attribution[iK];
                  Hi(pK) || (wK[iK] = pK)
                }
                XK.attribution = wK
              } else delete XK.attribution;
              Hi(AK) || (XK.$session_id = AK.sessionId, XK.$window_id = AK.windowId), this._buffer.metrics.push(XK), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let KK, wK, iK, pK, aK = !1;
              const AK = Qi.__PosthogExtensions__,
                XK = null == AK ? void 0 : AK.postHogWebVitalsCallbacksByFlavor,
                VK = (null == XK ? void 0 : XK[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Hi(XK) ? null == AK ? void 0 : AK.postHogWebVitalsCallbacks : void 0);
              if (!Hi(VK)) {
                const AK = VK.withoutAttribution,
                  XK = this.attributionMetrics;
                aK = !Hi(AK), KK = XK.indexOf("LCP") > -1 ? VK.onLCP : (null == AK ? void 0 : AK.onLCP) || VK.onLCP, wK = XK.indexOf("CLS") > -1 ? VK.onCLS : (null == AK ? void 0 : AK.onCLS) || VK.onCLS, iK = XK.indexOf("FCP") > -1 ? VK.onFCP : (null == AK ? void 0 : AK.onFCP) || VK.onFCP, pK = XK.indexOf("INP") > -1 ? VK.onINP : (null == AK ? void 0 : AK.onINP) || VK.onINP
              }
              if (!(KK && wK && iK && pK)) return void Vv.error("web vitals callbacks not loaded - not starting");
              const rK = {
                  reportSoftNavs: this.useSoftNavs
                },
                QK = aK && this.attributionMetrics.indexOf("INP") > -1 ? ga(ga({}, rK), {}, {
                  includeProcessedEventEntries: !1
                }) : rK;
              this.allowedMetrics.indexOf("LCP") > -1 && KK(this._addToBuffer.bind(this), rK), this.allowedMetrics.indexOf("CLS") > -1 && wK(this._addToBuffer.bind(this), rK), this.allowedMetrics.indexOf("FCP") > -1 && iK(this._addToBuffer.bind(this), rK), this.allowedMetrics.indexOf("INP") > -1 && pK(this._addToBuffer.bind(this), QK), this._initialized = !0
            }, this._enabledServerSide = !!(null === (wK = this._instance.persistence) || void 0 === wK ? void 0 : wK.props[FK]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var KK, wK;
            const iK = Ii(this._perfConfig) ? null === (KK = this._perfConfig) || void 0 === KK ? void 0 : KK.web_vitals_allowed_metrics : void 0;
            return Di(iK) ? (null === (wK = this._instance.persistence) || void 0 === wK ? void 0 : wK.props.$web_vitals_allowed_metrics) || Qv : iK
          }
          get flushToCaptureTimeoutMs() {
            return (Ii(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const KK = Ii(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Oi(KK) ? KK ? Qv : [] : qi(KK) ? KK : Wv
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const KK = Ii(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != KK && KK
          }
          get _maxAllowedValue() {
            const KK = Ii(this._perfConfig) && Ji(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : rv;
            return KK > 0 && 6e4 >= KK ? rv : KK
          }
          get isEnabled() {
            const KK = null == wi ? void 0 : wi.protocol;
            if ("http:" !== KK && "https:" !== KK) return Vv.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const wK = Ii(this._perfConfig) ? this._perfConfig.web_vitals : Oi(this._perfConfig) ? this._perfConfig : void 0;
            return Oi(wK) ? wK : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Vv.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(KK) {
            if (!KK.ok) return;
            const wK = KK.config;
            if (!("capturePerformance" in wK)) return;
            const iK = Ii(wK.capturePerformance) && !!wK.capturePerformance.web_vitals,
              pK = Ii(wK.capturePerformance) ? wK.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [FK]: iK
            }), this._instance.persistence.register({
              [zK]: pK
            })), this._enabledServerSide = iK, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(KK) {
            var wK;
            const iK = Qi.__PosthogExtensions__,
              pK = this._callbackFlavor,
              aK = null == iK ? void 0 : iK.postHogWebVitalsCallbacksByFlavor;
            (null == aK ? void 0 : aK[pK]) || "web-vitals" === pK && Hi(aK) && (null == iK ? void 0 : iK.postHogWebVitalsCallbacks) ? KK() : null == iK || null === (wK = iK.loadExternalDependency) || void 0 === wK || wK.call(iK, this._instance, pK, (wK => {
              wK ? Vv.error("failed to load script", wK) : KK()
            }))
          }
          _maskedURL(KK) {
            const wK = KK || (null == lw ? void 0 : lw.location.href);
            if (!wK) return void Vv.error("Could not determine current URL");
            const iK = this._instance.config.disable_capture_url_hashes ? ja(wK) : wK,
              pK = this._instance.config.custom_personal_data_properties,
              aK = this._instance.config.mask_personal_data_properties ? [...mr, ...pK || []] : [];
            return zr(iK, aK, Gr)
          }
        }
      },
      es = {
        exceptionObserver: class {
          constructor(KK) {
            var wK;
            this._startCapturing = () => {
              var KK;
              if (!lw || !this.isEnabled || !(null === (KK = Qi.__PosthogExtensions__) || void 0 === KK ? void 0 : KK.errorWrappingFunctions)) return;
              const wK = Qi.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                iK = Qi.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                pK = Qi.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = wK(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = iK(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = pK(this.captureException.bind(this)))
              } catch (KK) {
                iv.error("failed to start", KK), this._stopCapturing()
              }
            }, this._instance = KK, this._remoteEnabled = !!(null === (wK = this._instance.persistence) || void 0 === wK ? void 0 : wK.props[fK]), this._rateLimiter = new ni(ga(ga({}, function() {
              let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var wK, iK, pK, aK;
              return {
                refillRate: null !== (wK = null !== (iK = KK.exceptionRateLimiterRefillRate) && void 0 !== iK ? iK : KK.__exceptionRateLimiterRefillRate) && void 0 !== wK ? wK : 1,
                bucketSize: null !== (pK = null !== (aK = KK.exceptionRateLimiterBucketSize) && void 0 !== aK ? aK : KK.__exceptionRateLimiterBucketSize) && void 0 !== pK ? pK : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: iv
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const KK = this._instance.config.capture_exceptions;
            let wK = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Ii(KK) ? wK = ga(ga({}, wK), KK) : (Hi(KK) ? this._remoteEnabled : KK) && (wK = ga(ga({}, wK), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), wK
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (iv.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(KK) {
            var wK, iK, pK;
            (null === (wK = Qi.__PosthogExtensions__) || void 0 === wK ? void 0 : wK.errorWrappingFunctions) ? KK(): null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (pK = iK.loadExternalDependency) || void 0 === pK || pK.call(iK, this._instance, "exception-autocapture", (wK => {
              if (wK) return iv.error("failed to load script", wK);
              KK()
            }))
          }
          _stopCapturing() {
            var KK, wK, iK;
            null === (KK = this._unwrapOnError) || void 0 === KK || KK.call(this), this._unwrapOnError = void 0, null === (wK = this._unwrapUnhandledRejection) || void 0 === wK || wK.call(this), this._unwrapUnhandledRejection = void 0, null === (iK = this._unwrapConsoleError) || void 0 === iK || iK.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(KK) {
            if (!KK.ok) return;
            const wK = KK.config;
            "autocaptureExceptions" in wK && (this._remoteEnabled = !!wK.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [fK]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(KK) {
            try {
              var wK, iK, pK;
              const aK = null !== (wK = null == KK || null === (iK = KK.$exception_list) || void 0 === iK || null === (iK = iK[0]) || void 0 === iK ? void 0 : iK.type) && void 0 !== wK ? wK : "Exception";
              if (this._rateLimiter.consumeRateLimit(aK)) return void iv.info("Skipping exception capture because of client rate limiting.", {
                exception: aK
              });
              null === (pK = this._instance.exceptions) || void 0 === pK || pK.sendExceptionEvent(KK)
            } catch (KK) {}
          }
        },
        exceptions: class {
          constructor(KK) {
            var wK, iK;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Ca([new na, new rA, new KA, new Ba, new XA, new AA, new iA, new VA], function(KK) {
              for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
              return function(wK) {
                let pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const aK = [],
                  AK = wK.split("\n"),
                  XK = Math.min(AK.length, pK + 1e3),
                  VK = [];
                for (let WK = pK; XK > WK; WK++) {
                  const wK = AK[WK];
                  if (wK.length > 1024) continue;
                  const pK = za.test(wK) ? wK.replace(za, "$1") : wK;
                  if (!pK.match(/\S*Error: /)) {
                    for (const wK of iK) {
                      const iK = wK(pK, KK);
                      if (iK) {
                        aK.push(iK);
                        const KK = ma(aK);
                        if (KK) {
                          for (let wK = VK.length - 1; wK >= 0; wK--) {
                            const iK = VK[wK];
                            if (KK.start >= iK.start + iK.length) break;
                            VK.pop()
                          }
                          VK.push(KK)
                        }
                        break
                      }
                    }
                    if (ka(aK, VK) >= 50) break
                  }
                }
                const rK = [...VK].sort(((KK, wK) => wK.start - KK.start)),
                  QK = rK[rK.length - 1];
                if (QK) {
                  const KK = Ga(aK, QK);
                  aK.splice(QK.start - KK, KK);
                  for (const wK of rK) wK.start -= KK
                }
                for (const KK of rK) Ta(aK, KK);
                return VK.some((KK => 0 === KK.start && aK.length === KK.length)) && function(KK) {
                    const wK = KK.map((KK => `${KK.function}|${KK.filename}|${KK.lineno}|${KK.colno}|${KK.module}`));
                    let iK = 0;
                    for (let pK = 1; wK.length > pK; pK++) la(wK, pK, iK) && (iK = pK);
                    KK.push(...KK.splice(0, iK))
                  }(aK),
                  function(KK) {
                    if (!KK.length) return [];
                    const wK = Array.from(KK);
                    return wK.reverse(), wK.slice(0, 50).map((KK => {
                      return ga(ga({}, KK), {}, {
                        filename: KK.filename || (iK = wK, iK[iK.length - 1] || {}).filename,
                        function: KK.function || "?"
                      });
                      var iK
                    }))
                  }(aK)
              }
            }("web:javascript", Fa, ya)), this._instance = KK, this._suppressionRules = null !== (wK = null === (iK = this._instance.persistence) || void 0 === iK ? void 0 : iK.get_property("$error_tracking_suppression_rules")) && void 0 !== wK ? wK : [], this._exceptionStepsConfig = sA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new jA(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = sA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(KK) {
            var wK, iK, pK;
            if (!KK.ok) return;
            const aK = KK.config;
            if (!("errorTracking" in aK)) return;
            const AK = null !== (wK = null === (iK = aK.errorTracking) || void 0 === iK ? void 0 : iK.suppressionRules) && void 0 !== wK ? wK : [],
              XK = null === (pK = aK.errorTracking) || void 0 === pK ? void 0 : pK.captureExtensionExceptions;
            this._suppressionRules = AK, this._instance.persistence && this._instance.persistence.register({
              [eK]: this._suppressionRules,
              [oK]: XK
            })
          }
          get _captureExtensionExceptions() {
            var KK;
            const wK = !!this._instance.get_property(oK),
              iK = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (KK = null != iK ? iK : wK) && void 0 !== KK && KK
          }
          buildProperties(KK, wK) {
            return this._errorPropertiesBuilder.buildFromUnknown(KK, {
              syntheticException: null == wK ? void 0 : wK.syntheticException,
              mechanism: {
                handled: null == wK ? void 0 : wK.handled
              }
            })
          }
          addExceptionStep(KK, wK) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Ni(KK) || 0 === KK.trim().length) return void kv.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: iK,
                droppedKeys: pK
              } = function(KK) {
                if (!KK) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const wK = [];
                return {
                  sanitizedProperties: Object.keys(KK).reduce(((iK, pK) => UA.has(pK) ? (wK.push(pK), iK) : (iK[pK] = KK[pK], iK)), {}),
                  droppedKeys: wK
                }
              }(this._coerceExceptionStepProperties(wK));
              pK.length > 0 && kv.warn("Ignoring reserved exception step fields", {
                droppedKeys: pK
              }), this._exceptionStepsBuffer.add(ga({
                [QA]: KK,
                [WA]: (new Date).toISOString()
              }, iK))
            } catch (KK) {
              kv.error("Failed to add exception step. Ignoring breadcrumb.", KK)
            }
          }
          sendExceptionEvent(KK) {
            try {
              const wK = KK.$exception_list;
              if (this._isExceptionList(wK)) {
                if (this._matchesSuppressionRule(wK)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void kv.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(wK)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void kv.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(wK)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void kv.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(wK)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void kv.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const iK = this._exceptionStepsConfig.enabled && Di(KK.$exception_steps) ? this._addBufferedExceptionSteps(KK) : KK,
                pK = function() {
                  if ("u" > typeof process) {
                    var KK;
                    const wK = null === (KK = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === KK ? void 0 : KK.trim();
                    if (wK) return wK
                  }
                  const wK = globalThis._posthogReleaseId;
                  return "string" == typeof wK && wK.length > 0 ? wK : void 0
                }();
              pK && (iK.$release_id = pK);
              try {
                const KK = this._instance.capture("$exception", iK, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return KK && this._exceptionStepsBuffer.clear(), KK
              } catch (KK) {
                return Ev(KK) || kv.error("Failed to capture exception event. Dropping this exception.", KK), void this._exceptionStepsBuffer.clear()
              }
            } catch (KK) {
              return void(Ev(KK) || kv.error("Failed to process exception event. Ignoring this exception.", KK))
            }
          }
          _addBufferedExceptionSteps(KK) {
            try {
              const wK = this._exceptionStepsBuffer.getAttachable();
              return 0 === wK.length ? KK : ga(ga({}, KK), {}, {
                $exception_steps: wK
              })
            } catch (aK) {
              return kv.error("Failed to read buffered exception steps. Capturing exception without steps.", aK), KK
            }
          }
          _addDroppedExceptionStep(KK) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [QA]: KK,
              [WA]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(KK) {
            return Ii(KK) ? ga({}, KK) : {}
          }
          _getExceptionStepsConfig() {
            var KK, wK;
            return null !== (KK = null === (wK = this._instance.config.error_tracking) || void 0 === wK ? void 0 : wK.exception_steps) && void 0 !== KK ? KK : {}
          }
          _matchesSuppressionRule(KK) {
            if (0 === KK.length) return !1;
            try {
              const wK = KK.reduce(((KK, wK) => {
                let {
                  type: iK,
                  value: pK
                } = wK;
                return Ni(iK) && iK.length > 0 && KK.$exception_types.push(iK), Ni(pK) && pK.length > 0 && KK.$exception_values.push(pK), KK
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((KK => {
                const iK = KK.values.map((KK => {
                  const iK = AU[KK.operator],
                    pK = wK[KK.key];
                  if (!iK || !pK) return !1;
                  const aK = qi(KK.value) ? KK.value : [KK.value];
                  return aK.length > 0 && iK(aK, pK)
                }));
                return "OR" === KK.type ? iK.some(Boolean) : iK.every(Boolean)
              }))
            } catch (KK) {
              return kv.warn("Failed to evaluate suppression rules. Capturing the exception.", KK), !1
            }
          }
          _isExtensionException(KK) {
            const wK = KK.flatMap((KK => {
                var wK, iK;
                return null !== (wK = null === (iK = KK.stacktrace) || void 0 === iK ? void 0 : iK.frames) && void 0 !== wK ? wK : []
              })),
              iK = wK.filter((KK => {
                let {
                  filename: wK
                } = KK;
                return !!wK && Bv.some((KK => wK.startsWith(KK)))
              }));
            return 0 !== iK.length && (!iK.every((KK => {
              let {
                filename: wK
              } = KK;
              return !!wK && wK.startsWith(lv)
            })) || KK.some((KK => {
              let {
                type: wK,
                value: iK
              } = KK;
              return "NoResponse" === wK || Ni(iK) && nv.some((KK => {
                let {
                  value: wK,
                  exact: pK
                } = KK;
                return pK ? iK === wK : iK.includes(wK)
              }))
            })) && !wK.some((KK => {
              let {
                in_app: wK,
                filename: iK
              } = KK;
              return wK && !(null == iK ? void 0 : iK.startsWith(lv))
            })))
          }
          _isInjectedBrowserScriptException(KK) {
            return KK.some((KK => {
              let {
                value: wK
              } = KK;
              return Ni(wK) && Ks.some((KK => wK.includes(KK)))
            }))
          }
          _isPostHogException(KK) {
            if (KK.length > 0) {
              var wK, iK, pK, aK;
              const AK = null !== (wK = null === (iK = KK[0].stacktrace) || void 0 === iK ? void 0 : iK.frames) && void 0 !== wK ? wK : [],
                XK = AK[AK.length - 1];
              return null !== (pK = null == XK || null === (aK = XK.filename) || void 0 === aK ? void 0 : aK.includes("posthog.com/static")) && void 0 !== pK && pK
            }
            return !1
          }
          _isExceptionList(KK) {
            return !Di(KK) && qi(KK)
          }
        }
      },
      os = ga({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(KK) {
            this._productTourManager = null, this._cachedTours = null, this._instance = KK
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(KK) {
            if (!KK.ok) return;
            const wK = KK.config;
            if ("productTours" in wK) {
              var iK, pK;
              if (this._persistence && this._persistence.register({
                  [xK]: !!wK.productTours
                }), !uv(this._instance)) return !this._productTourManager && Di(null === (iK = this._persistence) || void 0 === iK ? void 0 : iK.props.ph_product_tours) || Pv.info("product tours disabled; stopping and clearing cached tours"), null === (pK = this._productTourManager) || void 0 === pK || pK.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && uv(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(KK) {
            var wK, iK, pK;
            (null === (wK = Qi.__PosthogExtensions__) || void 0 === wK ? void 0 : wK.generateProductTours) ? KK(): null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (pK = iK.loadExternalDependency) || void 0 === pK || pK.call(iK, this._instance, "product-tours", (wK => {
              wK ? Pv.error("Could not load product tours script", wK) : KK()
            }))
          }
          _startProductTours() {
            var KK;
            !this._productTourManager && (null === (KK = Qi.__PosthogExtensions__) || void 0 === KK ? void 0 : KK.generateProductTours) && (this._productTourManager = Qi.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (qi(this._cachedTours) && !wK) return void KK(this._cachedTours, {
              isLoaded: !0
            });
            const iK = this._persistence;
            if (iK) {
              const pK = iK.props[Uw];
              if (qi(pK) && !wK) return this._cachedTours = pK, void KK(pK, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: wK => {
                if (!uv(this._instance)) return void KK([], {
                  isLoaded: !0
                });
                const pK = wK.statusCode;
                if (200 !== pK || !wK.json) {
                  const iK = `Product Tours API could not be loaded, status: ${pK}`;
                  return 0 === pK ? wK.error || Pv.warn(iK) : Pv.error(iK), void KK([], {
                    isLoaded: !1,
                    error: iK
                  })
                }
                const aK = qi(wK.json.product_tours) ? wK.json.product_tours : [];
                this._cachedTours = aK, iK && iK.register({
                  [Uw]: aK
                }), KK(aK, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(KK) {
            Di(this._productTourManager) ? KK([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(KK)
          }
          showProductTour(KK) {
            var wK;
            null === (wK = this._productTourManager) || void 0 === wK || wK.showTourById(KK)
          }
          previewTour(KK) {
            this._productTourManager ? this._productTourManager.previewTour(KK) : this._loadScript((() => {
              var wK;
              this._startProductTours(), null === (wK = this._productTourManager) || void 0 === wK || wK.previewTour(KK)
            }))
          }
          dismissProductTour() {
            var KK;
            null === (KK = this._productTourManager) || void 0 === KK || KK.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var KK;
            null === (KK = this._productTourManager) || void 0 === KK || KK.nextStep()
          }
          previousStep() {
            var KK;
            null === (KK = this._productTourManager) || void 0 === KK || KK.previousStep()
          }
          clearCache() {
            var KK;
            this._cachedTours = null, null === (KK = this._persistence) || void 0 === KK || KK.unregister("ph_product_tours")
          }
          resetTour(KK) {
            var wK;
            null === (wK = this._productTourManager) || void 0 === wK || wK.resetTour(KK)
          }
          resetAllTours() {
            var KK;
            null === (KK = this._productTourManager) || void 0 === KK || KK.resetAllTours()
          }
          cancelPendingTour(KK) {
            var wK;
            null === (wK = this._productTourManager) || void 0 === wK || wK.cancelPendingTour(KK)
          }
        }
      }, Os),
      Fs = {
        siteApps: class {
          constructor(KK) {
            this._instance = KK, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(KK, wK) {
            if (!wK) return;
            const iK = this.globalsForEvent(wK);
            this._bufferedInvocations.push(iK), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var KK;
            return null === (KK = Qi._POSTHOG_REMOTE_CONFIG) || void 0 === KK || null === (KK = KK[this._instance.config.token]) || void 0 === KK ? void 0 : KK.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const KK = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                KK(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(KK) {
            var wK, iK, pK, aK, AK, XK, VK;
            if (!KK) throw new Error("Event payload is required");
            const rK = {},
              QK = this._instance.get_property("$groups") || [],
              WK = this._instance.get_property("$stored_group_properties") || {};
            for (const [sK, jK] of Object.entries(WK)) rK[sK] = {
              id: QK[sK],
              type: sK,
              properties: jK
            };
            const {
              $set_once: UK,
              $set: vK
            } = KK;
            return {
              event: ga(ga({}, CA(KK, Yv)), {}, {
                properties: ga(ga(ga({}, KK.properties), vK ? {
                  $set: ga(ga({}, null !== (wK = null === (iK = KK.properties) || void 0 === iK ? void 0 : iK.$set) && void 0 !== wK ? wK : {}), vK)
                } : {}), UK ? {
                  $set_once: ga(ga({}, null !== (pK = null === (aK = KK.properties) || void 0 === aK ? void 0 : aK.$set_once) && void 0 !== pK ? pK : {}), UK)
                } : {}),
                elements_chain: null !== (AK = null === (XK = KK.properties) || void 0 === XK ? void 0 : XK.$elements_chain) && void 0 !== AK ? AK : "",
                distinct_id: null === (VK = KK.properties) || void 0 === VK ? void 0 : VK.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: rK
            }
          }
          _prepareElementForSiteApp(KK) {
            var wK;
            const iK = null === (wK = KK.tagName) || void 0 === wK ? void 0 : wK.toLowerCase();
            return "style" === iK && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(KK) || (qv.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === iK && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(KK) || (qv.error("prepare_external_dependency_script returned null"), null) : KK
          }
          _patchSiteAppElementInsertionMethods() {
            var KK, wK, iK, pK, aK, AK, XK, VK;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const rK = null == Ki ? void 0 : Ki.defaultView,
              QK = null == rK || null === (KK = rK.Node) || void 0 === KK ? void 0 : KK.prototype;
            if (!rK || !QK) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const WK = [],
              UK = this,
              vK = new WeakSet,
              sK = (KK, wK, iK) => {
                if (!(null == KK ? void 0 : KK[wK])) return;
                const pK = KK[wK];
                KK[wK] = iK(pK), WK.push((() => {
                  KK[wK] = pK
                }))
              },
              jK = KK => {
                if (vK.has(KK)) return KK;
                const wK = UK._prepareElementForSiteApp(KK);
                return wK && vK.add(wK), wK
              },
              tK = KK => KK.map((KK => "string" == typeof KK ? KK : jK(KK))).filter((KK => !Ci(KK)));
            return sK(QK, "appendChild", (KK => function(wK) {
              const iK = jK(wK);
              return iK ? KK.call(this, iK) : wK
            })), sK(QK, "insertBefore", (KK => function(wK, iK) {
              const pK = jK(wK);
              return pK ? KK.call(this, pK, iK) : wK
            })), sK(QK, "replaceChild", (KK => function(wK, iK) {
              const pK = jK(wK);
              return pK ? KK.call(this, pK, iK) : iK
            })), [null === (wK = rK.Element) || void 0 === wK ? void 0 : wK.prototype, null === (iK = rK.Document) || void 0 === iK ? void 0 : iK.prototype, null === (pK = rK.DocumentFragment) || void 0 === pK ? void 0 : pK.prototype].forEach((KK => {
              sK(KK, "append", (KK => function() {
                for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
                return KK.apply(this, tK(iK))
              })), sK(KK, "prepend", (KK => function() {
                for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
                return KK.apply(this, tK(iK))
              }))
            })), [null === (aK = rK.Element) || void 0 === aK ? void 0 : aK.prototype, null === (AK = rK.CharacterData) || void 0 === AK ? void 0 : AK.prototype, null === (XK = rK.DocumentType) || void 0 === XK ? void 0 : XK.prototype].forEach((KK => {
              sK(KK, "before", (KK => function() {
                for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
                return KK.apply(this, tK(iK))
              })), sK(KK, "after", (KK => function() {
                for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
                return KK.apply(this, tK(iK))
              })), sK(KK, "replaceWith", (KK => function() {
                for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
                const aK = tK(iK);
                return iK.length && !aK.length ? void 0 : KK.apply(this, aK)
              }))
            })), sK(null === (VK = rK.Element) || void 0 === VK ? void 0 : VK.prototype, "insertAdjacentElement", (KK => function(wK, iK) {
              const pK = jK(iK);
              return pK ? KK.call(this, wK, pK) : null
            })), this._restoreSiteAppElementPatches = () => {
              WK.forEach((KK => KK())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let KK = !1;
            return () => {
              var wK;
              KK || (KK = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (wK = this._restoreSiteAppElementPatches) || void 0 === wK || wK.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(KK) {
            let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const iK = this._patchSiteAppElementInsertionMethods();
            try {
              const pK = KK(iK);
              return wK && iK(), pK
            } catch (KK) {
              throw iK(), KK
            }
          }
          setupSiteApp(KK) {
            const wK = this.apps[KK.id],
              iK = () => {
                var iK;
                !wK.errored && this._bufferedInvocations.length && (qv.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${KK.id}`), this._bufferedInvocations.forEach((KK => this._runWithPreparedSiteAppElements((() => {
                  var iK;
                  return null === (iK = wK.processEvent) || void 0 === iK ? void 0 : iK.call(wK, KK)
                })))), wK.processedBuffer = !0), Object.values(this.apps).every((KK => KK.processedBuffer || KK.errored)) && (null === (iK = this._stopBuffering) || void 0 === iK || iK.call(this))
              };
            let pK = !1;
            const aK = aK => {
              wK.errored = !aK, wK.loaded = !0, qv.info(`Site app with id ${KK.id} ${aK?"loaded":"errored"}`), pK && iK()
            };
            try {
              const {
                processEvent: iK
              } = this._runWithPreparedSiteAppElements((wK => KK.init({
                posthog: this._instance,
                callback(KK) {
                  wK(), aK(KK)
                }
              })), !1);
              iK && (wK.processEvent = iK), pK = !0
            } catch (wK) {
              qv.error(gv + KK.id, wK), aK(!1)
            }
            if (pK && wK.loaded) try {
              iK()
            } catch (iK) {
              qv.error(`Error while processing buffered events PostHog app with config id ${KK.id}`, iK), wK.errored = !0
            }
          }
          _setupSiteApps() {
            const KK = this.siteAppLoaders || [];
            for (const wK of KK) this.apps[wK.id] = {
              id: wK.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const wK of KK) this.setupSiteApp(wK)
          }
          _onCapturedEvent(KK) {
            if (0 === Object.keys(this.apps).length) return;
            const wK = this.globalsForEvent(KK);
            for (const iK of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var KK;
                return null === (KK = iK.processEvent) || void 0 === KK ? void 0 : KK.call(iK, wK)
              }))
            } catch (wK) {
              qv.error(`Error while processing event ${KK.event} for site app ${iK.id}`, wK)
            }
          }
          onRemoteConfig(KK) {
            var wK, iK, pK;
            if (null === (wK = this.siteAppLoaders) || void 0 === wK ? void 0 : wK.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (KK => this._onCapturedEvent(KK)))) : void qv.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (iK = this._stopBuffering) || void 0 === iK || iK.call(this), !KK.ok) return;
            const aK = KK.config;
            if (null === (pK = aK.siteApps) || void 0 === pK ? void 0 : pK.length)
              if (this.isEnabled)
                for (const {
                    id: VK,
                    url: rK
                  }
                  of aK.siteApps) {
                  var AK, XK;
                  Qi[`__$$ph_site_app_${VK}`] = this._instance, null === (AK = Qi.__PosthogExtensions__) || void 0 === AK || null === (XK = AK.loadSiteApp) || void 0 === XK || XK.call(AK, this._instance, rK, (KK => {
                    if (KK) return qv.error(gv + VK, KK)
                  }))
                } else qv.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Zs = {
        tracingHeaders: class {
          constructor(KK) {
            this._instance = KK, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const KK = this._syncHostnamesForPatch();
              var wK, iK;
              KK ? (Hi(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (wK = Qi.__PosthogExtensions__) || void 0 === wK || null === (wK = wK.tracingHeadersPatchFns) || void 0 === wK ? void 0 : wK._patchXHR(KK, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Hi(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (iK = iK.tracingHeadersPatchFns) || void 0 === iK ? void 0 : iK._patchFetch(KK, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(KK) {
            var wK, iK, pK;
            (null === (wK = Qi.__PosthogExtensions__) || void 0 === wK ? void 0 : wK.tracingHeadersPatchFns) ? KK(): null === (iK = Qi.__PosthogExtensions__) || void 0 === iK || null === (pK = iK.loadExternalDependency) || void 0 === pK || pK.call(iK, this._instance, "tracing-headers", (wK => {
              if (wK) return Xv.error("failed to load script", wK);
              KK()
            }))
          }
          _getConfiguredHostnames() {
            var KK, wK;
            return null !== (KK = null !== (wK = this._instance.config.tracing_headers) && void 0 !== wK ? wK : this._instance.config.addTracingHeaders) && void 0 !== KK ? KK : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const KK = this._getConfiguredHostnames();
            return qi(KK) ? (qi(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...KK) : this._hostnamesForPatch = [...KK], KK.length > 0 ? this._hostnamesForPatch : void 0) : (qi(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = KK || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var KK, wK;
            null === (KK = this._restoreXHRPatch) || void 0 === KK || KK.call(this), null === (wK = this._restoreFetchPatch) || void 0 === wK || wK.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      xs = ga({
        surveys: class extends hv {
          constructor(KK) {
            var wK;
            super(new Mv(KK), (wK = KK, {
              get projectToken() {
                return wK.config.token
              },
              kv: new Jv(wK)
            })), this._instance = KK
          }
          _sendSurveysRequest(KK, wK) {
            const iK = wK.query ? hW(KK, wK.query) : KK;
            return new Promise((KK => {
              var pK;
              this._instance._send_request({
                method: wK.method,
                url: this._instance.requestRouter.endpointFor(null !== (pK = wK.target) && void 0 !== pK ? pK : "api", iK),
                data: wK.body,
                headers: wK.headers,
                timeout: wK.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: wK.transport,
                compression: wK.compression,
                timestampMode: wK.sentAt,
                callback: KK
              })
            }))
          }
        }
      }, Os),
      ys = {
        toolbar: class {
          constructor(KK) {
            this.instance = KK
          }
          _setToolbarState(KK) {
            Qi.ph_toolbar_state = KK
          }
          _getToolbarState() {
            var KK;
            return null !== (KK = Qi.ph_toolbar_state) && void 0 !== KK ? KK : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var pK, aK;
            if (BX(this.instance.config)) return !1;
            if (!lw || !Ki) return !1;
            KK = null !== (pK = KK) && void 0 !== pK ? pK : lw.location, iK = null !== (aK = iK) && void 0 !== aK ? aK : lw.history;
            try {
              if (!wK) {
                try {
                  lw.localStorage.setItem("test", "test"), lw.localStorage.removeItem("test")
                } catch (KK) {
                  return !1
                }
                wK = null == lw ? void 0 : lw.localStorage
              }
              const pK = Ov || Sr(KK.hash, "__posthog") || Sr(KK.hash, "state");
              let aK;
              const AK = pK ? ta((() => JSON.parse(atob(decodeURIComponent(pK))))) || ta((() => JSON.parse(decodeURIComponent(pK)))) : null;
              return AK && "ph_authorize" === AK.action ? (aK = AK, aK.source = "url", aK && Object.keys(aK).length > 0 && (AK.desiredHash ? KK.hash = AK.desiredHash : iK ? iK.replaceState(iK.state, "", KK.pathname + KK.search) : KK.hash = "")) : (aK = JSON.parse(wK.getItem(dv) || "{}"), aK.source = "localstorage", delete aK.userIntent), !(!aK.token || this.instance.config.token !== aK.token || (this.loadToolbar(aK), 0))
            } catch (KK) {
              return !1
            }
          }
          _callLoadToolbar(KK) {
            const wK = Qi.ph_load_toolbar || Qi.ph_load_editor;
            !Di(wK) && gi(wK) ? wK(KK, this.instance) : fv.warn("No toolbar load function found")
          }
          loadToolbar(KK) {
            const wK = !!(null == Ki ? void 0 : Ki.getElementById("__POSTHOG_TOOLBAR__"));
            if (!lw || wK) return !1;
            const iK = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              pK = ga(ga({
                token: this.instance.config.token
              }, KK), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, iK ? {
                instrument: !1
              } : {});
            if (lw.localStorage.setItem(dv, JSON.stringify(ga(ga({}, pK), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(pK);
            else if (0 === this._getToolbarState()) {
              var aK, AK;
              this._setToolbarState(1), null === (aK = Qi.__PosthogExtensions__) || void 0 === aK || null === (AK = aK.loadExternalDependency) || void 0 === AK || AK.call(aK, this.instance, "toolbar", (KK => {
                if (KK) return fv.error("[Toolbar] Failed to load", KK), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(pK)
              })), nX(lw, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(pK)
              }))
            }
            return !0
          }
          _loadEditor(KK) {
            return this.loadToolbar(KK)
          }
          maybeLoadEditor() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(KK, wK, iK)
          }
        }
      },
      zs = ga({
        experiments: class KK {
          get _config() {
            return this._instance.config
          }
          constructor(wK) {
            var iK = this;
            this._instance = wK, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              iK.getWebExperiments((wK => {
                KK._logInfo("retrieved web experiments from the server"), iK._flagToExperiments = new Map, wK.forEach((wK => {
                  if (wK.feature_flag_key) {
                    var pK;
                    iK._flagToExperiments && (KK._logInfo("setting flag key ", wK.feature_flag_key, " to web experiment ", wK), null === (pK = iK._flagToExperiments) || void 0 === pK || pK.set(wK.feature_flag_key, wK));
                    const aK = iK._instance.getFeatureFlag(wK.feature_flag_key);
                    Ni(aK) && wK.variants[aK] && iK._applyTransforms(wK.name, aK, wK.variants[aK].transforms)
                  } else if (wK.variants)
                    for (const aK in wK.variants) {
                      const pK = wK.variants[aK];
                      KK._matchesTestVariant(pK, iK._instance) && iK._applyTransforms(wK.name, aK, pK.transforms)
                    }
                }))
              }), wK)
            }, this._instance.onFeatureFlags((KK => {
              this.onFeatureFlags(KK)
            }))
          }
          initialize() {}
          onFeatureFlags(wK) {
            if (this._is_bot()) KK._logInfo(ws);
            else if (!this._config.disable_web_experiments) {
              if (Di(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              KK._logInfo("applying feature flags", wK), wK.forEach((KK => {
                var wK;
                if (this._flagToExperiments && (null === (wK = this._flagToExperiments) || void 0 === wK ? void 0 : wK.has(KK))) {
                  var iK;
                  const wK = this._instance.getFeatureFlag(KK),
                    pK = null === (iK = this._flagToExperiments) || void 0 === iK ? void 0 : iK.get(KK);
                  wK && (null == pK ? void 0 : pK.variants[wK]) && this._applyTransforms(pK.name, wK, pK.variants[wK].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const wK = KK.getWindowLocation();
            if (null == wK ? void 0 : wK.search) {
              const iK = yr(null == wK ? void 0 : wK.search, "__experiment_id"),
                pK = yr(null == wK ? void 0 : wK.search, "__experiment_variant");
              iK && pK && (KK._logInfo(`previewing web experiments ${iK} && ${pK}`), this.getWebExperiments((KK => {
                this._showPreviewWebExperiment(parseInt(iK), pK, KK)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(KK, wK, iK) {
            if (this._config.disable_web_experiments && !iK) return KK([]);
            const pK = this._instance.get_property("$web_experiments");
            if (pK && !wK) return KK(pK);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: wK => KK(200 === wK.statusCode && wK.json && wK.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(wK, iK, pK) {
            const aK = pK.filter((KK => KK.id === wK));
            aK && aK.length > 0 && (KK._logInfo(`Previewing web experiment [${aK[0].name}] with variant [${iK}]`), this._applyTransforms(aK[0].name, iK, aK[0].variants[iK].transforms))
          }
          static _matchesTestVariant(wK, iK) {
            return !Di(wK.conditions) && KK._matchUrlConditions(wK, iK) && KK._matchUTMConditions(wK)
          }
          static _matchUrlConditions(wK, iK) {
            var pK;
            if (Di(wK.conditions) || Di(null === (pK = wK.conditions) || void 0 === pK ? void 0 : pK.url)) return !0;
            const aK = KK.getWindowLocation();
            if (aK) {
              var AK, XK, VK;
              const KK = CV(iK, aK.href);
              return !(null === (AK = wK.conditions) || void 0 === AK ? void 0 : AK.url) || ps[null !== (XK = null === (VK = wK.conditions) || void 0 === VK ? void 0 : VK.urlMatchType) && void 0 !== XK ? XK : "icontains"](wK.conditions.url, KK)
            }
            return !1
          }
          static getWindowLocation() {
            return null == lw ? void 0 : lw.location
          }
          static _matchUTMConditions(KK) {
            var wK;
            if (Di(KK.conditions) || Di(null === (wK = KK.conditions) || void 0 === wK ? void 0 : wK.utm)) return !0;
            const iK = kr();
            if (iK.utm_source) {
              var pK, aK, AK, XK, VK, rK, QK, WK;
              const wK = !(null === (pK = KK.conditions) || void 0 === pK || null === (pK = pK.utm) || void 0 === pK ? void 0 : pK.utm_campaign) || (null === (aK = KK.conditions) || void 0 === aK || null === (aK = aK.utm) || void 0 === aK ? void 0 : aK.utm_campaign) == iK.utm_campaign,
                UK = !(null === (AK = KK.conditions) || void 0 === AK || null === (AK = AK.utm) || void 0 === AK ? void 0 : AK.utm_source) || (null === (XK = KK.conditions) || void 0 === XK || null === (XK = XK.utm) || void 0 === XK ? void 0 : XK.utm_source) == iK.utm_source,
                vK = !(null === (VK = KK.conditions) || void 0 === VK || null === (VK = VK.utm) || void 0 === VK ? void 0 : VK.utm_medium) || (null === (rK = KK.conditions) || void 0 === rK || null === (rK = rK.utm) || void 0 === rK ? void 0 : rK.utm_medium) == iK.utm_medium,
                sK = !(null === (QK = KK.conditions) || void 0 === QK || null === (QK = QK.utm) || void 0 === QK ? void 0 : QK.utm_term) || (null === (WK = KK.conditions) || void 0 === WK || null === (WK = WK.utm) || void 0 === WK ? void 0 : WK.utm_term) == iK.utm_term;
              return wK && vK && sK && UK
            }
            return !1
          }
          static _logInfo(KK) {
            for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
            ZX.info(`[WebExperiments] ${KK}`, iK)
          }
          _applyTransforms(wK, iK, pK) {
            this._is_bot() ? KK._logInfo(ws) : "control" !== iK ? pK.forEach((pK => {
              if (pK.selector) {
                var aK;
                KK._logInfo(`applying transform of variant ${iK} for experiment ${wK} `, pK);
                const AK = null === (aK = document) || void 0 === aK ? void 0 : aK.querySelectorAll(pK.selector);
                null == AK || AK.forEach((KK => {
                  const wK = KK;
                  pK.html && (wK.innerHTML = pK.html), pK.css && wK.setAttribute("style", pK.css)
                }))
              }
            })) : KK._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Bw && this._instance ? BW(Bw, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Os),
      Ss = {
        conversations: class {
          constructor(KK) {
            this._instance = KK, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(KK) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = KK.ok, !KK.ok) return;
            const wK = KK.config.conversations;
            Di(wK) || (Oi(wK) ? this._isConversationsEnabled = wK : (this._isConversationsEnabled = wK.enabled, this._remoteConfig = wK), this.loadIfEnabled())
          }
          reset() {
            var KK;
            null === (KK = this._conversationsManager) || void 0 === KK || KK.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (BX(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const KK = null == Qi ? void 0 : Qi.__PosthogExtensions__;
            if (KK && !Hi(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const wK = KK.initConversations;
                  if (wK) return this._completeInitialization(wK), void(this._isInitializing = !1);
                  const iK = KK.loadExternalDependency;
                  if (!iK) return void this._handleLoadError(xw);
                  iK(this._instance, "conversations", (wK => {
                    wK || !KK.initConversations ? this._handleLoadError("Could not load conversations script", wK) : this._completeInitialization(KK.initConversations), this._isInitializing = !1
                  }))
                } catch (KK) {
                  this._handleLoadError("Error initializing conversations", KK), this._isInitializing = !1
                }
              } else as.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(KK) {
            if (this._remoteConfig) try {
              this._conversationsManager = KK(this._remoteConfig, this._instance), this._loadFailed = !1, as.info("Conversations loaded successfully")
            } catch (KK) {
              this._handleLoadError("Error completing conversations initialization", KK)
            } else as.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(KK, wK) {
            as.error(KK, wK), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : as.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Ci(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : BX(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Hi(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Di(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Qi ? void 0 : Qi.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var KK, wK;
            return null !== (KK = null === (wK = this._conversationsManager) || void 0 === wK ? void 0 : wK.isVisible()) && void 0 !== KK && KK
          }
          sendMessage(KK, wK, iK) {
            var pK = this;
            return Ti((function*() {
              return pK._conversationsManager ? pK._conversationsManager.sendMessage(KK, wK, iK) : (as.warn(As), null)
            }))()
          }
          getMessages(KK, wK) {
            var iK = this;
            return Ti((function*() {
              return iK._conversationsManager ? iK._conversationsManager.getMessages(KK, wK) : (as.warn(As), null)
            }))()
          }
          markAsRead(KK) {
            var wK = this;
            return Ti((function*() {
              return wK._conversationsManager ? wK._conversationsManager.markAsRead(KK) : (as.warn(As), null)
            }))()
          }
          getTickets(KK) {
            var wK = this;
            return Ti((function*() {
              return wK._conversationsManager ? wK._conversationsManager.getTickets(KK) : (as.warn(As), null)
            }))()
          }
          requestRestoreLink(KK) {
            var wK = this;
            return Ti((function*() {
              return wK._conversationsManager ? wK._conversationsManager.requestRestoreLink(KK) : (as.warn(As), null)
            }))()
          }
          restoreFromToken(KK) {
            var wK = this;
            return Ti((function*() {
              return wK._conversationsManager ? wK._conversationsManager.restoreFromToken(KK) : (as.warn(As), null)
            }))()
          }
          restoreFromUrlToken() {
            var KK = this;
            return Ti((function*() {
              return KK._conversationsManager ? KK._conversationsManager.restoreFromUrlToken() : (as.warn(As), null)
            }))()
          }
          getCurrentTicketId() {
            var KK, wK;
            return null !== (KK = null === (wK = this._conversationsManager) || void 0 === wK ? void 0 : wK.getCurrentTicketId()) && void 0 !== KK ? KK : null
          }
          getWidgetSessionId() {
            var KK, wK;
            return null !== (KK = null === (wK = this._conversationsManager) || void 0 === wK ? void 0 : wK.getWidgetSessionId()) && void 0 !== KK ? KK : null
          }
          _onIdentityChanged() {
            var KK;
            null === (KK = this._conversationsManager) || void 0 === KK || KK.setIdentity()
          }
          _onIdentityCleared() {
            var KK;
            null === (KK = this._conversationsManager) || void 0 === KK || KK.clearIdentity()
          }
        }
      },
      ms = {
        logs: class extends ss {
          constructor(KK) {
            super({
              get() {
                var wK;
                return null == KK || null === (wK = KK.config) || void 0 === wK ? void 0 : wK.logs
              },
              captureHintKey: yK,
              get remoteConfigWillArrive() {
                var wK, iK;
                return !(null === (wK = KK._shouldDisableFlags) || void 0 === wK ? void 0 : wK.call(KK)) || !!(null === (iK = Qi._POSTHOG_REMOTE_CONFIG) || void 0 === iK || null === (iK = iK[KK.config.token]) || void 0 === iK ? void 0 : iK.config)
              }
            }, (() => function(KK) {
              var wK;
              const iK = {};
              if (iK.distinctId = KK.get_distinct_id(), KK.sessionManager) {
                const {
                  sessionId: wK,
                  windowId: pK,
                  sessionStartTimestamp: aK,
                  lastActivityTimestamp: AK
                } = KK.sessionManager.checkAndGetSessionAndWindowId(!0);
                iK.sessionId = wK, iK.windowId = pK, Di(aK) || (iK.sessionStartTimestamp = aK), Di(AK) || (iK.lastActivityTimestamp = AK)
              }
              if ((null == Qi || null === (wK = Qi.location) || void 0 === wK ? void 0 : wK.href) && (iK.currentUrl = KK.config.disable_capture_url_hashes ? ja(Qi.location.href) : Qi.location.href), KK.featureFlags) {
                const wK = KK.featureFlags.getFlags();
                wK && wK.length > 0 && (iK.activeFeatureFlags = wK)
              }
              return iK
            }(KK))), this._instance = KK, this.name = gU, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const KK = xX("[logs]"),
              wK = null == Qi ? void 0 : Qi.__PosthogExtensions__;
            if (!wK) return void KK.error("PostHog Extensions not found.");
            const iK = wK.loadExternalDependency;
            if (iK) return KK => {
              iK(this._instance, "logs", (iK => {
                const pK = wK.logs;
                KK(iK, (null == pK ? void 0 : pK.initializeLogs) ? {
                  initialize: KK => pK.initializeLogs(KK),
                  replay(KK, wK) {
                    var iK;
                    return null === (iK = pK.replayConsoleBuffer) || void 0 === iK ? void 0 : iK.call(pK, KK, wK)
                  }
                } : void 0)
              }))
            };
            KK.error(xw)
          }
        }
      },
      Ts = {
        metrics: class {
          constructor(KK) {
            this._instance = KK, this._logger = xX("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var KK;
            if (this._disposed) return;
            const wK = !!(null === (KK = this._instance.config.metrics) || void 0 === KK ? void 0 : KK.network);
            wK && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (KK => {
              let wK = !0;
              const iK = () => wK ? (KK => {
                  var wK;
                  const iK = null === (wK = KK.config.metrics) || void 0 === wK ? void 0 : wK.network;
                  return !0 === iK ? {} : iK || void 0
                })(KK) : void 0,
                pK = gs(KK, iK),
                aK = Is(KK, iK);
              return () => {
                wK = !1, pK(), aK()
              }
            })(this._instance) : !wK && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var KK;
            const wK = null === (KK = this._instance) || void 0 === KK || null === (KK = KK.config) || void 0 === KK ? void 0 : KK.metrics;
            var iK;
            return this._core && this._resolvedFrom === wK || (null === (iK = this._core) || void 0 === iK || iK.reset(), this._resolvedFrom = wK, this._core = new oX(this._createHost(), function(KK) {
              var wK, iK, pK, aK, AK;
              const XK = null == KK ? void 0 : KK.resourceAttributes;
              return {
                serviceName: null !== (wK = null == XK ? void 0 : XK["service.name"]) && void 0 !== wK ? wK : null == KK ? void 0 : KK.serviceName,
                serviceVersion: null !== (iK = null == XK ? void 0 : XK["service.version"]) && void 0 !== iK ? iK : null == KK ? void 0 : KK.serviceVersion,
                environment: null !== (pK = null == XK ? void 0 : XK["deployment.environment"]) && void 0 !== pK ? pK : null == KK ? void 0 : KK.environment,
                resourceAttributes: XK,
                beforeSend: null == KK ? void 0 : KK.beforeSend,
                flushIntervalMs: null !== (aK = null == KK ? void 0 : KK.flushIntervalMs) && void 0 !== aK ? aK : 1e4,
                maxSeriesPerFlush: null !== (AK = null == KK ? void 0 : KK.maxSeriesPerFlush) && void 0 !== AK ? AK : 1e3
              }
            }(wK), this._logger)), this._core
          }
          count(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              iK = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(KK, wK, iK)
          }
          gauge(KK, wK, iK) {
            this._getCore().gauge(KK, wK, iK)
          }
          histogram(KK, wK, iK) {
            this._getCore().histogram(KK, wK, iK)
          }
          flush(KK) {
            if (!this._core) return Promise.resolve();
            if (KK) {
              const wK = this._core.drainWindow();
              return wK && this._sendMetricsBatch(wK, KK), Promise.resolve()
            }
            return this._core.flush().catch((KK => this._logger.error("PostHog metrics flush failed:", KK)))
          }
          reset() {
            var KK;
            null === (KK = this._core) || void 0 === KK || KK.reset()
          }
          dispose() {
            var KK, wK;
            this._disposed = !0, null === (KK = this._stopNetworkMetrics) || void 0 === KK || KK.call(this), this._stopNetworkMetrics = void 0, null === (wK = this._core) || void 0 === wK || wK.reset()
          }
          _createHost() {
            const KK = this._instance,
              wK = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !KK.is_capturing()
              },
              _sendMetricsBatch: KK => wK._sendMetricsBatch(KK),
              getLibraryId: () => AK.LIB_NAME,
              getLibraryVersion: () => AK.LIB_VERSION
            }
          }
          _sendMetricsBatch(KK, wK) {
            return new Promise((iK => {
              let pK = !1;
              const aK = KK => {
                  pK || (pK = !0, clearTimeout(AK), iK(KK))
                },
                AK = setTimeout((() => aK({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(ga(ga({
                method: "POST",
                url: this._metricsUrl(),
                data: KK,
                compression: "best-available",
                batchKey: "metrics"
              }, wK && {
                transport: wK
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(KK) {
                  const wK = KK.statusCode;
                  if (wK >= 200 && 300 > wK) aK({
                    kind: "ok"
                  });
                  else if (413 === wK) aK({
                    kind: "too-large"
                  });
                  else if (0 !== wK && 408 !== wK && 429 !== wK && 500 > wK) aK({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${wK}`)
                  });
                  else {
                    var iK;
                    aK({
                      kind: "retry-later",
                      error: null !== (iK = KK.error) && void 0 !== iK ? iK : new Error(`metrics request failed with status ${wK}`)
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
      Gs = {
        webMCP: class {
          constructor(KK) {
            this._instance = KK, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const KK = null == Ki ? void 0 : Ki.modelContext;
            if (!KK || !gi(KK.registerTool)) return;
            const wK = Ls.get(KK);
            if (wK) return wK.instances.add(this._instance), void(this._isPatched = !0);
            const iK = {
                instances: new Set([this._instance])
              },
              pK = KK.registerTool,
              aK = this;
            Av(KK, "registerTool", (KK => {
              const wK = KK;
              return function(KK) {
                let pK = KK;
                for (var AK = arguments.length, XK = new Array(AK > 1 ? AK - 1 : 0), VK = 1; VK < AK; VK++) XK[VK - 1] = arguments[VK];
                try {
                  pK = aK._wrapTool(KK, iK)
                } catch (iK) {
                  return wK.call(this, KK, ...XK)
                }
                return wK.call(this, pK, ...XK)
              }
            })), KK.registerTool !== pK && (Ls.set(KK, iK), this._isPatched = !0)
          }
          _wrapTool(KK, wK) {
            if (!KK || !gi(KK.execute)) return KK;
            const iK = KK.execute,
              pK = this,
              {
                tool: aK,
                injected: AK
              } = function(KK, wK) {
                const iK = {
                    intent: !1,
                    model: !1
                  },
                  pK = KK.inputSchema;
                if (! function(KK) {
                    return !!Hi(KK) || Ii(KK) && Object.keys(KK).every((KK => Hs.has(KK) || KK.startsWith("x-"))) && !0 !== KK.additionalProperties && !Ii(KK.additionalProperties) && (!KK.type || "object" === KK.type) && (!KK.properties || Ii(KK.properties)) && (!KK.required || qi(KK.required))
                  }(pK)) return {
                  tool: Cs(KK),
                  injected: iK
                };
                const aK = (null == pK ? void 0 : pK.properties) || {},
                  AK = KK => bs(aK, KK) || qi(null == pK ? void 0 : pK.required) && pK.required.includes(KK);
                if (iK.intent = wK.intent && !AK("context"), iK.model = wK.model && !AK("llm_model"), !iK.intent && !iK.model) return {
                  tool: Cs(KK),
                  injected: iK
                };
                const XK = ga({}, aK),
                  VK = qi(null == pK ? void 0 : pK.required) ? [...pK.required] : [];
                return iK.intent && (XK.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, VK.includes("context") || VK.push("context")), iK.model && (XK.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, VK.includes("llm_model") || VK.push("llm_model")), {
                  tool: Cs(KK, ga(ga({}, pK), {}, {
                    type: (null == pK ? void 0 : pK.type) || "object",
                    properties: XK,
                    required: VK
                  })),
                  injected: iK
                }
              }(KK, function(KK) {
                const wK = {
                  intent: !1,
                  model: !1
                };
                for (const iK of KK.instances) {
                  const KK = Ns(iK.config.capture_webmcp);
                  wK.intent || (wK.intent = !0 === (null == KK ? void 0 : KK.intent)), wK.model || (wK.model = !0 === (null == KK ? void 0 : KK.model))
                }
                return wK
              }(wK));
            return Object.defineProperty(aK, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var XK = arguments.length, VK = new Array(XK), rK = 0; rK < XK; rK++) VK[rK] = arguments[rK];
                const QK = new Date,
                  WK = function(KK, wK) {
                    if (!Ii(KK)) return {};
                    try {
                      const iK = wK.intent ? Ds(KK.context, 2048, !0) : void 0,
                        pK = wK.model ? Ds(KK.llm_model, 256) : void 0;
                      return ga(ga({}, iK && "{}" !== iK ? {
                        intent: iK
                      } : {}), pK && "unknown" !== pK.toLowerCase() ? {
                        model: pK
                      } : {})
                    } catch (KK) {
                      return {}
                    }
                  }(VK[0], AK),
                  UK = function(KK, wK) {
                    const iK = KK[0];
                    if (!Ii(iK)) return KK;
                    try {
                      const pK = wK.intent && bs(iK, "context"),
                        aK = wK.model && bs(iK, "llm_model");
                      if (!pK && !aK) return KK;
                      const AK = ga({}, iK);
                      return pK && delete AK.context, aK && delete AK.llm_model, [AK, ...KK.slice(1)]
                    } catch (wK) {
                      return KK
                    }
                  }(VK, AK);
                let vK;
                try {
                  vK = iK.apply(this === aK ? KK : this, UK)
                } catch (KK) {
                  throw pK._captureToolCall(wK, aK, QK, !0, WK), KK
                }
                return (sK = vK) && "function" == typeof sK.then ? Promise.resolve(vK).then((KK => (pK._captureToolCall(wK, aK, QK, Ms(KK), WK), KK)), (KK => {
                  throw pK._captureToolCall(wK, aK, QK, !0, WK), KK
                })) : (pK._captureToolCall(wK, aK, QK, Ms(vK), WK), vK);
                var sK
              }
            }), aK
          }
          _captureToolCall(KK, wK, iK, pK, aK) {
            const AK = Date.now() - iK.getTime();
            for (const XK of KK.instances) {
              const VK = Ns(XK.config.capture_webmcp);
              if (VK) try {
                XK.capture("$mcp_tool_call", ga(ga({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: wK.name,
                  $mcp_resource_name: wK.name,
                  $mcp_tool_description: wK.description,
                  $mcp_server_name: null == wi ? void 0 : wi.hostname,
                  $mcp_duration_ms: AK,
                  $mcp_is_error: pK
                }, VK.intent && aK.intent ? {
                  $mcp_intent: aK.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), VK.model && aK.model ? {
                  $mcp_llm_model: aK.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: iK
                })
              } catch (KK) {
                continue
              }
            }
          }
        }
      };
    GU.__defaultExtensionClasses = ga({}, ga(ga(ga(ga(ga(ga(ga(ga(ga(ga(ga(ga(ga(ga({}, Os), ds), fs), es), os), Fs), xs), Zs), ys), zs), Ss), ms), Ts), Gs));
    const Es = function() {
      AK.SDK_DIST_CHANNEL = "npm";
      const KK = hU[xU] = new GU;
      return function() {
        function KK() {
          KK.done || (KK.done = !0, ZW = !1, zX(hU, (function(KK) {
            KK._dom_loaded()
          })))
        }(null == Ki ? void 0 : Ki.addEventListener) ? "complete" === Ki.readyState ? KK() : nX(Ki, "DOMContentLoaded", KK, {
          capture: !1
        }): lw && ZX.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), KK
    }()
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);