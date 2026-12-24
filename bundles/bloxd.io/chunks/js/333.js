export const id = 333;
export const ids = [333];
export const modules = {
  42838: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => YI,
      e: () => AD
    });
    const ei = "0.9.4",
      Ri = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: ei
      };
    var Wi = Ri;
    const mi = "$early_access_features",
      li = "$active_feature_flags",
      Gi = "$feature_flag_details",
      Ii = "$feature_flag_errors",
      vi = "$feature_flag_evaluated_at",
      Si = "$feature_flag_request_id",
      Pi = "$minimal_flag_called_events",
      Di = "$enabled_feature_flags",
      Zi = "$stored_group_properties",
      Xi = "$stored_person_properties",
      Qi = "$flag_call_reported",
      zi = "$flag_call_reported_session_id",
      Yi = "$feature_flag_payloads",
      di = "$override_feature_flags",
      si = "$override_feature_flag_payloads",
      Oi = "visibilitychange",
      ti = "$people_distinct_id",
      Ti = "distinct_id",
      qi = "$device_id",
      gi = "$device_model",
      ri = "__alias",
      ki = "__cmpns",
      ji = "$fbc",
      ni = "$fbc_persistence",
      Vi = "$fbp",
      Hi = "$fbp_persistence",
      Ei = "__timers",
      fi = "$autocapture_disabled_server_side",
      Ni = "$heatmaps_enabled_server_side",
      yi = "$exception_capture_enabled_server_side",
      Ki = "$error_tracking_suppression_rules",
      ci = "$error_tracking_capture_extension_exceptions",
      oi = "$web_vitals_enabled_server_side",
      Fi = "$dead_clicks_enabled_server_side",
      xi = "$product_tours_enabled_server_side",
      ai = "$logs_capture_enabled_server_side",
      Ai = "$web_vitals_allowed_metrics",
      Mi = "$session_recording_remote_config",
      bi = "$session_recording_enabled_server_side",
      Ji = "$replay_sample_rate",
      wi = "$replay_override_sampling",
      Bi = "$replay_override_linked_flag",
      Li = "$replay_override_url_trigger",
      Ci = "$replay_override_event_trigger",
      iu = "$sesid",
      uu = "$session_is_sampled",
      Uu = "$session_past_minimum_duration",
      eu = "$session_recording_url_trigger_activated_session",
      Ru = "$session_recording_event_trigger_activated_session",
      Wu = "$debug_first_full_snapshot_timestamp",
      mu = "$sess_rec_flush_size",
      lu = "$groups",
      Gu = "$surveys",
      Iu = "$surveys_loaded_at",
      vu = "$surveys_activated",
      Su = "$surveys_activated_session",
      Pu = "$surveys_activated_timestamps",
      Du = "ph_product_tours",
      Zu = "$product_tours_activated",
      Xu = "$product_tours_activated_session",
      Qu = "$conversations_widget_session_id",
      zu = "$conversations_ticket_id",
      Yu = "$conversations_widget_state",
      du = "$conversations_user_traits",
      su = "$user_state",
      Ou = "$client_session_props",
      tu = "$capture_rate_limit",
      Tu = "$initial_campaign_params",
      qu = "$initial_referrer_info",
      hu = "$initial_person_info",
      gu = "$epp",
      ru = "$posthog_cookieless",
      ku = "$cookieless_mode",
      ju = "$sdk_debug_extensions_init_method",
      nu = "$sdk_debug_extensions_init_time_ms",
      Vu = "$sdk_debug_recording_script_not_loaded",
      Hu = "$sdk_debug_replay_stale_config",
      Eu = "$sdk_debug_replay_event_trigger_status",
      fu = "$sdk_debug_replay_linked_flag_trigger_status",
      Nu = "$sdk_debug_replay_matched_recording_trigger_groups",
      yu = "$sdk_debug_replay_pending_trigger_conditions",
      Ku = "$sdk_debug_replay_remote_trigger_matching_config",
      cu = "$sdk_debug_replay_trigger_groups_count",
      ou = "$sdk_debug_replay_url_trigger_status",
      Fu = "$session_recording_start_reason",
      xu = "PostHog loadExternalDependency extension not found.",
      au = "anonymous",
      Au = "identified",
      Mu = "identified_only",
      bu = "beforeunload",
      Ju = "$pageview",
      wu = "$pageleave",
      Bu = "$identify",
      pu = "$groupidentify",
      Lu = "u" > typeof window ? window : void 0,
      Cu = "u" > typeof globalThis ? globalThis : Lu,
      iU = null == Cu ? void 0 : Cu.navigator,
      uU = null == Cu ? void 0 : Cu.document,
      UU = null == Cu ? void 0 : Cu.location,
      eU = null == Cu ? void 0 : Cu.fetch,
      RU = (null == Cu ? void 0 : Cu.XMLHttpRequest) && "withCredentials" in new Cu.XMLHttpRequest ? Cu.XMLHttpRequest : void 0,
      WU = null == Cu ? void 0 : Cu.AbortController,
      mU = null == Cu ? void 0 : Cu.CompressionStream,
      lU = null == iU ? void 0 : iU.userAgent,
      GU = "undefined" != typeof globalThis ? globalThis : Lu;
    GU && "undefined" == typeof self && (GU.self = GU), GU && "undefined" == typeof File && (GU.File = function() {});
    const IU = null != Lu ? Lu : {};
    var vU = function(ii) {
        return ii.AnonymousId = "anonymous_id", ii.DistinctId = "distinct_id", ii.Props = "props", ii.EnablePersonProcessing = "enable_person_processing", ii.PersonMode = "person_mode", ii.FeatureFlagDetails = "feature_flag_details", ii.FeatureFlags = "feature_flags", ii.FeatureFlagPayloads = "feature_flag_payloads", ii.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ii.BootstrapFeatureFlags = "bootstrap_feature_flags", ii.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ii.OverrideFeatureFlags = "override_feature_flags", ii.Queue = "queue", ii.AiQueue = "ai_queue", ii.AiCaptureQueue = "ai_capture_queue", ii.LogsQueue = "logs_queue", ii.OptedOut = "opted_out", ii.SessionId = "session_id", ii.SessionStartTimestamp = "session_start_timestamp", ii.SessionLastTimestamp = "session_timestamp", ii.PersonProperties = "person_properties", ii.GroupProperties = "group_properties", ii.InstalledAppBuild = "installed_app_build", ii.InstalledAppVersion = "installed_app_version", ii.SessionReplay = "session_replay", ii.PushRegistered = "push_registered", ii.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ii.SurveyLastSeenDate = "survey_last_seen_date", ii.SurveysInProgress = "surveys_in_progress", ii.SurveysSeen = "surveys_seen", ii.Surveys = "surveys", ii.RemoteConfig = "remote_config", ii.FlagsEndpointWasHit = "flags_endpoint_was_hit", ii.DeviceId = "device_id", ii
      }({}),
      SU = function(ii) {
        return ii.GZipJS = "gzip-js", ii.Base64 = "base64", ii
      }({});
    const PU = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      DU = ["token"];

    function ZU(ii, ui) {
      return -1 !== ii.indexOf(ui)
    }
    const XU = function(ii) {
        return ii.trim()
      },
      QU = function(ii) {
        return ii.replace(/^\$/, "")
      };

    function zU(ii) {
      var ui;
      const Ui = [];
      return null !== (ui = JSON.stringify(ii, (function(ii, ui) {
        if ("bigint" == typeof ui) return ui.toString();
        if ("function" != typeof ui && "symbol" != typeof ui) {
          if (ui instanceof Error) return {
            name: ui.name,
            message: ui.message,
            stack: ui.stack
          };
          if (ui && "object" == typeof ui) {
            for (; Ui.length > 0 && Ui[Ui.length - 1] !== this;) Ui.pop();
            if (Ui.includes(ui)) return "[Circular]";
            Ui.push(ui)
          }
          return ui
        }
      }))) && void 0 !== ui ? ui : "null"
    }
    const YU = Object.prototype,
      dU = YU.hasOwnProperty,
      sU = YU.toString,
      OU = Array.isArray || function(ii) {
        return "[object Array]" === sU.call(ii)
      },
      tU = ii => "function" == typeof ii,
      TU = ii => ii === Object(ii) && !OU(ii),
      qU = ii => {
        if (TU(ii)) {
          for (const ui in ii)
            if (dU.call(ii, ui)) return !1;
          return !0
        }
        return !1
      },
      hU = ii => void 0 === ii,
      gU = ii => "[object String]" == sU.call(ii),
      rU = ii => gU(ii) && 0 === ii.trim().length,
      kU = ii => null === ii,
      jU = ii => hU(ii) || kU(ii),
      nU = ii => "[object Number]" == sU.call(ii) && ii == ii,
      VU = ii => nU(ii) && ii > 0,
      HU = ii => "[object Boolean]" === sU.call(ii),
      EU = ii => ZU(PU, ii),
      fU = ii => ZU(DU, ii);

    function NU(ii) {
      return null === ii || "object" != typeof ii
    }

    function yU(ii, ui) {
      return {}.toString.call(ii) === `[object ${ui}]`
    }

    function KU(ii) {
      switch ({}.toString.call(ii)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return oU(ii, Error)
      }
    }

    function cU(ii) {
      return "u" > typeof Event && oU(ii, Event)
    }

    function oU(ii, ui) {
      try {
        return ii instanceof ui
      } catch (ii) {
        return !1
      }
    }
    const FU = [!0, "true", 1, "1", "yes"],
      xU = ii => ZU(FU, ii),
      aU = [!1, "false", 0, "0", "no"];

    function AU(ii, ui, Ui, ei, Ri, Wi, mi) {
      try {
        var li = ii[Wi](mi),
          Gi = li.value
      } catch (ii) {
        return void Ui(ii)
      }
      li.done ? ui(Gi) : Promise.resolve(Gi).then(ei, Ri)
    }

    function MU(ii) {
      return function() {
        var ui = this,
          Ui = arguments;
        return new Promise((function(ei, Ri) {
          var Wi = ii.apply(ui, Ui);

          function mi(ii) {
            AU(Wi, ei, Ri, mi, li, "next", ii)
          }

          function li(ii) {
            AU(Wi, ei, Ri, mi, li, "throw", ii)
          }
          mi(void 0)
        }))
      }
    }
    const bU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      JU = new Map,
      wU = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ii) return !1;
        const Ui = function(ii, ui) {
            let Ui = "";
            for (let ei = 0; ui.length > ei; ei++) {
              const ii = ui[ei];
              Ui += ii.length + ":" + ii
            }
            return ii.length + ":" + ii + "|" + ui.length + ":" + Ui
          }(ii, ui),
          ei = JU.get(Ui);
        if (void 0 !== ei) return ei;
        const Ri = ii.toLowerCase(),
          Wi = bU.concat(ui).some((ii => -1 !== Ri.indexOf(ii.toLowerCase())));
        return 256 > JU.size || JU.clear(), JU.set(Ui, Wi), Wi
      };

    function BU(ii, ui, Ui, ei, Ri) {
      return ui > Ui && (ei.warn("min cannot be greater than max."), ui = Ui), nU(ii) ? ii > Ui ? (ei.warn(" cannot be  greater than max: " + Ui + ". Using max value instead."), Ui) : ui > ii ? (ei.warn(" cannot be less than min: " + ui + ". Using min value instead."), ui) : ii : (ei.warn(" must be a number. using max or fallback. max: " + Ui + ", fallback: " + Ri), BU(null != Ri ? Ri : Ui, ui, Ui, ei))
    }
    var pU = class {
      constructor(ii) {
        this._buckets = {}, this._onBucketRateLimited = ii._onBucketRateLimited, this._bucketSize = BU(ii.bucketSize, 0, 100, ii._logger), this._refillRate = BU(ii.refillRate, 0, this._bucketSize, ii._logger), this._refillInterval = BU(ii.refillInterval, 0, 864e5, ii._logger)
      }
      _applyRefill(ii, ui) {
        const Ui = Math.floor((ui - ii.lastAccess) / this._refillInterval);
        Ui > 0 && (ii.tokens = Math.min(ii.tokens + Ui * this._refillRate, this._bucketSize), ii.lastAccess = ii.lastAccess + Ui * this._refillInterval)
      }
      consumeRateLimit(ii) {
        var ui;
        const Ui = Date.now(),
          ei = String(ii);
        let Ri = this._buckets[ei];
        return Ri ? this._applyRefill(Ri, Ui) : (Ri = {
          tokens: this._bucketSize,
          lastAccess: Ui
        }, this._buckets[ei] = Ri), 0 === Ri.tokens || (Ri.tokens--, 0 === Ri.tokens && (null === (ui = this._onBucketRateLimited) || void 0 === ui || ui.call(this, ii)), 0 === Ri.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const LU = "Mobile",
      CU = "Android",
      ie = "Tablet",
      ue = "Android Tablet",
      Ue = "iPad",
      ee = "Apple Watch",
      Re = "Safari",
      We = "BlackBerry",
      me = "Samsung Internet",
      le = "Chrome",
      Ge = "Chrome iOS",
      Ie = "Internet Explorer",
      ve = "Internet Explorer Mobile",
      Se = "Opera",
      Pe = "Microsoft Edge",
      De = "Firefox",
      Ze = "Firefox iOS",
      Xe = "Nintendo",
      Qe = "PlayStation",
      ze = "Xbox",
      Ye = "Android Mobile",
      de = "Mobile Safari",
      se = "Windows",
      Oe = "Windows Phone",
      te = "Nokia",
      Te = "Ouya",
      qe = "Generic " + LU.toLowerCase(),
      he = "Generic " + ie.toLowerCase(),
      ge = "Konqueror",
      re = "Oculus Browser",
      ke = "Vivaldi",
      je = "Yandex",
      ne = "Whale",
      Ve = "DuckDuckGo",
      He = "Pale Moon",
      Ee = "Waterfox",
      fe = "Brave",
      Ne = "Claude",
      ye = "Codex",
      Ke = "ChatGPT",
      ce = "Google Search App",
      oe = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Fe = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      xe = new RegExp(ze, "i"),
      ae = new RegExp("PlayStation \\w+", "i"),
      Ae = new RegExp("Nintendo \\w+", "i"),
      Me = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      be = {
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
      Je = function(ii, ui, Ui, ei) {
        ui = ui || "";
        const Ri = function(ii) {
          return (null == ii ? void 0 : ii.brave) ? fe : null
        }(Ui);
        return Ri || ((null == ei ? void 0 : ei.detectGoogleSearchApp) && ZU(ii, "GSA/") ? ce : ZU(ii, " OPR/") && ZU(ii, "Mini") ? "Opera Mini" : ZU(ii, " OPR/") ? Se : Me.test(ii) ? We : ZU(ii, "IEMobile") || ZU(ii, "WPDesktop") ? ve : ZU(ii, "OculusBrowser") ? re : ZU(ii, "SamsungBrowser") ? me : ZU(ii, "Edge") || ZU(ii, "Edg/") ? Pe : ZU(ii, "Vivaldi/") ? ke : ZU(ii, "YaBrowser/") ? je : ZU(ii, "Whale/") ? ne : ZU(ii, "DuckDuckGo/") || ZU(ii, "Ddg/") ? Ve : ZU(ii, "Claude/") ? Ne : ZU(ii, "Codex/") ? ye : ZU(ii, "ChatGPT/") ? Ke : ZU(ii, "FBIOS") ? "Facebook Mobile" : ZU(ii, "UCWEB") || ZU(ii, "UCBrowser") ? "UC Browser" : ZU(ii, "CriOS") ? Ge : ZU(ii, "CrMo") || ZU(ii, le) ? le : ZU(ii, CU) && ZU(ii, Re) ? Ye : ZU(ii, "FxiOS") ? Ze : ZU(ii.toLowerCase(), ge.toLowerCase()) ? ge : ZU(ii, "Brave/") ? fe : ((ii, ui) => ui && ZU(ui, "Apple") || function(ii) {
          return ZU(ii, Re) && !ZU(ii, le) && !ZU(ii, CU)
        }(ii))(ii, ui) ? ZU(ii, LU) ? de : Re : ZU(ii, "PaleMoon/") ? He : ZU(ii, "Waterfox/") ? Ee : ZU(ii, De) ? De : ZU(ii, "MSIE") || ZU(ii, "Trident/") ? Ie : ZU(ii, "Gecko") ? De : "")
      },
      we = {
        [ve]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Pe]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [le]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Ge]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Re]: [oe],
        [de]: [oe],
        [Se]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [De]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Ze]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [ge]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [We]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), oe],
        [Ye]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [me]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [re]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [ke]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [je]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [ne]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [fe]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Ne]: [Fe],
        [ye]: [Fe],
        [Ke]: [Fe],
        [Ve]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [He]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Ee]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [ce]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Ie]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Be = function(ii, ui, Ui, ei) {
        const Ri = Je(ii, ui, Ui, ei),
          Wi = we[Ri];
        if (hU(Wi)) return null;
        for (let mi = 0; Wi.length > mi; mi++) {
          const ui = ii.match(Wi[mi]);
          if (ui) return parseFloat(ui[ui.length - 2])
        }
        return null
      },
      pe = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ii => [ze, ii && ii[1] || ""]],
        [new RegExp(Xe, "i"), [Xe, ""]],
        [new RegExp(Qe, "i"), [Qe, ""]],
        [Me, [We, ""]],
        [new RegExp(se, "i"), (ii, ui) => {
          if (/Phone/.test(ui) || /WPDesktop/.test(ui)) return [Oe, ""];
          if (new RegExp(LU).test(ui) && !/IEMobile\b/.test(ui)) return ["Windows Mobile", ""];
          const Ui = /Windows NT ([0-9.]+)/i.exec(ui);
          if (Ui && Ui[1]) {
            let ii = be[Ui[1]] || "";
            return /arm/i.test(ui) && (ii = "RT"), [se, ii]
          }
          return [se, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ii => ii && ii[3] ? ["iOS", [ii[3], ii[4], ii[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ii => {
          let ui = "";
          return ii && ii.length >= 3 && (ui = hU(ii[2]) ? ii[3] : ii[2]), ["watchOS", ui]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ii => ii && ii[2] ? [CU, [ii[2], ii[3], ii[4] || "0"].join(".")] : [CU, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ii => {
          const ui = ["Mac OS X", ""];
          return ii && ii[1] && (ui[1] = [ii[1], ii[2], ii[3] || "0"].join(".")), ui
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Le = function(ii) {
        for (let ui = 0; pe.length > ui; ui++) {
          const [Ui, ei] = pe[ui], Ri = Ui.exec(ii), Wi = Ri && (tU(ei) ? ei(Ri, ii) : ei);
          if (Wi) return Wi
        }
        return ["", ""]
      },
      Ce = function(ii) {
        return Ae.test(ii) ? Xe : ae.test(ii) ? Qe : xe.test(ii) ? ze : new RegExp(Te, "i").test(ii) ? Te : new RegExp("(Windows Phone|WPDesktop)", "i").test(ii) ? Oe : /iPad/.test(ii) ? Ue : /iPod/.test(ii) ? "iPod Touch" : /iPhone/.test(ii) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ii) ? ee : Me.test(ii) ? We : /(kobo)\s(ereader|touch)/i.test(ii) ? "Kobo" : new RegExp(te, "i").test(ii) ? te : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ii) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ii) ? "Kindle Fire" : /(Android|ZTE)/i.test(ii) ? new RegExp(LU).test(ii) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ii) || /pixel[\daxl ]{1,6}/i.test(ii) && !/pixel c/i.test(ii) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ii) || /lmy47v/i.test(ii) && !/QTAQZ3/i.test(ii) ? CU : ue : new RegExp("(pda|Mobile)", "i").test(ii) ? qe : new RegExp(ie, "i").test(ii) && !new RegExp("Tablet pc", "i").test(ii) ? he : ""
      },
      iR = function(ii, ui) {
        var Ui;
        const ei = Ce(ii);
        return ei === Ue || ei === ue || "Kobo" === ei || "Kindle Fire" === ei || ei === he ? ie : ei === Xe || ei === ze || ei === Qe || ei === Te ? "Console" : ei === ee ? "Wearable" : ei ? LU : "Android" === (null == ui ? void 0 : ui.userAgentDataPlatform) && (null !== (Ui = null == ui ? void 0 : ui.maxTouchPoints) && void 0 !== Ui ? Ui : 0) > 0 ? 600 > Math.min(null !== (Ri = null == ui ? void 0 : ui.screenWidth) && void 0 !== Ri ? Ri : 0, null !== (Wi = null == ui ? void 0 : ui.screenHeight) && void 0 !== Wi ? Wi : 0) / (null !== (mi = null == ui ? void 0 : ui.devicePixelRatio) && void 0 !== mi ? mi : 1) ? LU : ie : "Desktop";
        var Ri, Wi, mi
      },
      uR = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      UR = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", uR],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", uR],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", uR],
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
      eR = "[Truncated]",
      RR = "[Unserializable]";

    function WR(ii) {
      let ui = "";
      for (let Ui = 0; ii.length > Ui; Ui++) {
        const ei = ii.charCodeAt(Ui);
        if (55296 > ei || ei > 56319) ui += 56320 > ei || ei > 57343 ? ii[Ui] : "\ufffd";
        else {
          const ei = ii.charCodeAt(Ui + 1);
          56320 > ei || ei > 57343 ? ui += "\ufffd" : (ui += ii[Ui] + ii[Ui + 1], Ui++)
        }
      }
      return ui
    }

    function mR(ii, ui) {
      if (!ui) return ii;
      let Ui = [];
      try {
        Ui = Object.keys(ui)
      } catch (ii) {
        Ui = []
      }
      for (const ei of Ui) {
        let Ui;
        try {
          Ui = ui[ei]
        } catch (ii) {
          Ui = RR
        }
        Object.defineProperty(ii, ei, {
          value: Ui,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ii
    }
    Date, Date;
    const lR = 3e5;
    var GR = class {
      record(ii) {
        if ("too-large" === ii.kind) return;
        if ("retry-later" !== ii.kind) return void this.reset();
        if (!ii.retryAfterMs) return;
        const ui = this.isOpen(),
          Ui = Date.now(),
          ei = Math.min(ii.retryAfterMs, lR);
        if (!ui) return this._installedAt = Ui, void(this._until = Ui + ei);
        this._until = Math.max(this._until, Math.min(Ui + ei, this._installedAt + lR))
      }
      remainingMs() {
        const ii = Date.now();
        if (this._installedAt - 5e3 > ii) return this.reset(), 0;
        const ui = Math.min(lR, Math.max(0, this._until - ii));
        return 0 === ui && this.reset(), ui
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
    const IR = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function vR(ii, ui) {
      return "string" == typeof(Ui = ii) && IR.test(Ui) ? ii : ui();
      var Ui
    }

    function SR(ii, ui) {
      const Ui = new Error(ui);
      try {
        Object.defineProperty(Ui, "name", {
          value: ii,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ii) {}
      return Ui
    }

    function PR(ii) {
      return ii ? ii.split("#")[0] : ii
    }

    function DR(ii) {
      try {
        return ii()
      } catch (ii) {
        return
      }
    }

    function ZR(ii, ui) {
      const Ui = setTimeout(ii, ui);
      return null != Ui && Ui.unref && (null == Ui || Ui.unref()), Ui
    }

    function XR(ii, ui, Ui) {
      return QR.apply(this, arguments)
    }

    function QR() {
      return (QR = MU((function*(ii, ui, Ui) {
        let ei;
        try {
          return yield Promise.race([ii, new Promise(((ii, Ri) => {
            ei = ZR((() => {
              try {
                null == Ui || Ui(), ii()
              } catch (ii) {
                Ri(ii)
              }
            }), ui)
          }))])
        } finally {
          clearTimeout(ei)
        }
      }))).apply(this, arguments)
    }

    function zR(ii) {
      return zR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, zR(ii)
    }

    function YR(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii) {
          if ("object" != zR(ii) || !ii) return ii;
          var ui = ii[Symbol.toPrimitive];
          if (void 0 !== ui) {
            var Ui = ui.call(ii, "string");
            if ("object" != zR(Ui)) return Ui;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ii)
        }(ii);
        return "symbol" == zR(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function dR(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function sR(ii) {
      for (var ui = 1; arguments.length > ui; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? dR(Object(Ui), !0).forEach((function(ui) {
          YR(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : dR(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }
    let OR, tR, TR, qR;

    function hR(ii) {
      var ui;
      const Ui = globalThis._posthogChunkIds,
        ei = globalThis._debugIds;
      if (!Ui && !ei) return;
      const Ri = Ui ? Object.keys(Ui) : [],
        Wi = ei ? Object.keys(ei) : [];
      if (qR && gR(Ui, Ri, tR) && gR(ei, Wi, TR)) return qR;
      tR = Ui ? sR({}, Ui) : void 0, TR = ei ? sR({}, ei) : void 0, qR = {}, null !== (ui = OR) && void 0 !== ui || (OR = {});
      const mi = (ui, Ui) => {
        for (const Ri of ui) {
          const ui = Ui[Ri];
          if (!ui) continue;
          const Wi = null == OR ? void 0 : OR[Ri];
          if (Wi) {
            qR[Wi] = ui;
            continue
          }
          const mi = ii(Ri);
          for (let ii = mi.length - 1; ii >= 0; ii--) {
            var ei;
            const Ui = null === (ei = mi[ii]) || void 0 === ei ? void 0 : ei.filename;
            if (Ui) {
              qR[Ui] = ui, OR[Ri] = Ui;
              break
            }
          }
        }
      };
      return ei && mi(Wi, ei), Ui && mi(Ri, Ui), qR
    }

    function gR(ii, ui, Ui) {
      return ii && Ui ? ui.length === Object.keys(Ui).length && ui.every((ui => ii[ui] === Ui[ui])) : ii === Ui
    }
    var rR = class {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ii, this.stackParser = ui, this.modifiers = Ui
      }
      buildFromUnknown(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = ui && ui.mechanism || {
            handled: !0,
            type: "generic"
          },
          ei = this.buildCoercingContext(Ui, ui, 0).apply(ii),
          Ri = this.buildParsingContext(ui),
          Wi = this.parseStacktrace(ei, Ri);
        return {
          $exception_list: this.convertToExceptionList(Wi, Ui),
          $exception_level: "error"
        }
      }
      modifyFrames(ii) {
        var ui = this;
        return MU((function*() {
          for (const Ui of ii) Ui.stacktrace && Ui.stacktrace.frames && OU(Ui.stacktrace.frames) && (Ui.stacktrace.frames = yield ui.applyModifiers(Ui.stacktrace.frames));
          return ii
        }))()
      }
      coerceFallback(ii) {
        var ui;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (ui = ii.syntheticException) || void 0 === ui ? void 0 : ui.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ii, ui) {
        var Ui;
        let ei, Ri;
        if (null != ii.cause && (ei = this.parseStacktrace(ii.cause, ui)), "" != ii.stack && null != ii.stack) try {
          Ri = this.applyChunkIds(this.stackParser(ii.stack, ii.synthetic ? ui.skipFirstLines : 0), ui.chunkIdMap)
        } catch (ii) {}
        return sR(sR({}, ii), {}, {
          cause: ei,
          stack: Ri,
          errors: null === (Ui = ii.errors) || void 0 === Ui ? void 0 : Ui.map((ii => this.parseStacktrace(ii, ui)))
        })
      }
      applyChunkIds(ii, ui) {
        return ii.map((ii => (ii.filename && ui && (ii.chunk_id = ui[ii.filename]), ii)))
      }
      applyCoercers(ii, ui) {
        for (const Ui of this.coercers)
          if (Ui.match(ii)) return Ui.coerce(ii, ui);
        return this.coerceFallback(ui)
      }
      applyModifiers(ii) {
        var ui = this;
        return MU((function*() {
          let Ui = ii;
          for (const ii of ui.modifiers) Ui = yield ii(Ui);
          return Ui
        }))()
      }
      convertToExceptionList(ii, ui) {
        const Ui = [],
          ei = (ii, Ri, Wi) => {
            var mi;
            const li = Ui.length,
              Gi = void 0 === Ri ? sR(sR({
                type: "string" == typeof ui.type && ui.type.length > 0 ? ui.type : "generic"
              }, "boolean" == typeof ui.handled ? {
                handled: ui.handled
              } : void 0 === ui.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof ui.synthetic ? ui.synthetic : ii.synthetic,
                exception_id: li
              }) : {
                type: "chained",
                source: Wi,
                synthetic: ii.synthetic,
                exception_id: li,
                parent_id: Ri
              },
              Ii = {
                type: ii.type,
                value: ii.value,
                mechanism: Gi
              };
            ii.stack && (Ii.stacktrace = {
              type: "raw",
              frames: ii.stack
            }), Ui.push(Ii), ii.cause && ei(ii.cause, li, "cause");
            for (const ui of null !== (mi = ii.errors) && void 0 !== mi ? mi : []) ei(ui, li, "member")
          };
        return ei(ii), Ui
      }
      buildParsingContext(ii) {
        var ui;
        return {
          chunkIdMap: hR(this.stackParser),
          skipFirstLines: null !== (ui = ii.skipFirstLines) && void 0 !== ui ? ui : 1
        }
      }
      getAggregateErrors(ii) {
        try {
          if (KU(ii)) {
            let Ui = Object.getPrototypeOf(ii);
            for (let ei = 0; Ui && 100 > ei; ei++) {
              var ui;
              const ei = null === (ui = Object.getOwnPropertyDescriptor(Ui, "constructor")) || void 0 === ui ? void 0 : ui.value;
              if ("function" == typeof ei && "AggregateError" === ei.name) {
                const ui = ii.errors;
                return OU(ui) ? ui : void 0
              }
              Ui = Object.getPrototypeOf(Ui)
            }
          }
        } catch (ii) {}
      }
      buildCoercingContext(ii, ui) {
        var Ui = this;
        let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ri = 0,
          Wi = 0,
          mi = !1;
        const li = new Set,
          Gi = [],
          Ii = {},
          vi = function(ii, ui) {
            let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vi = Si(ui, ei),
              Pi = vi.apply;
            if (vi.apply = ui => {
                Gi.push(ii);
                try {
                  return Pi(ui)
                } finally {
                  Gi.pop()
                }
              }, ei > 4 || ei > 0 && -1 !== Gi.indexOf(ii)) return Ui.coerceFallback(vi);
            const Di = "object" == typeof ii && null !== ii || "function" == typeof ii;
            if (0 === ei && Ri >= 50 || Di && li.has(ii)) return;
            Di && li.add(ii), 0 === ei && Ri++;
            const Zi = Ui.getAggregateErrors(ii);
            let Xi, Qi;
            mi || (mi = !!Zi);
            try {
              if (Xi = Ui.applyCoercers(ii, vi), !Xi) throw Ii
            } catch (ii) {
              if (ii === Ii) return void(0 === ei && Ri--);
              if (!mi) throw ii;
              Xi = Ui.coerceFallback(vi)
            }
            if (!Zi || Ri >= 50) return Xi;
            try {
              Qi = Zi.length
            } catch (ii) {
              return Xi
            }
            if (!Number.isInteger(Qi) || 0 > Qi || Qi > 4294967295) return Xi;
            const zi = [];
            for (let mi = 0; 50 > Ri && 1e3 > Wi && Qi > mi; mi++) {
              let ei;
              Wi++;
              try {
                ei = vi.next(Zi[mi])
              } catch (ii) {
                Ri++, ei = Ui.coerceFallback(Si(ui + 1))
              }
              ei && zi.push(ei)
            }
            return sR(sR({}, Xi), {}, {
              errors: zi
            })
          },
          Si = function(Ui) {
            let ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return sR(sR({}, ui), {}, {
              syntheticException: 0 == Ui ? ui.syntheticException : void 0,
              mechanism: 0 == Ui ? ii : {},
              apply(ii) {
                const ui = vi(ii, Ui, ei + 1);
                if (!ui) throw Ii;
                return ui
              },
              next: ii => vi(ii, Ui + 1)
            })
          },
          Pi = Si(ei);
        return sR(sR({}, Pi), {}, {
          apply: ii => {
            var ui;
            return null !== (ui = vi(ii, ei)) && void 0 !== ui ? ui : this.coerceFallback(Pi)
          }
        })
      }
    };
    const kR = /^([a-z][a-z0-9.+-]+):/i,
      jR = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function nR(ii) {
      if (!ii || "<anonymous>" === ii) return !1;
      const ui = kR.exec(ii);
      return !ui || jR.includes(ui[1].toLowerCase())
    }

    function VR(ii, ui, Ui, ei, Ri) {
      const Wi = {
        platform: ii,
        filename: ui,
        function: "<anonymous>" === Ui ? "?" : Ui,
        in_app: nR(ui)
      };
      return hU(ei) || (Wi.lineno = ei), hU(Ri) || (Wi.colno = Ri), Wi
    }
    const HR = (ii, ui) => {
        const Ui = -1 !== ii.indexOf("safari-extension"),
          ei = -1 !== ii.indexOf("safari-web-extension");
        return Ui || ei ? [-1 !== ii.indexOf("@") ? ii.split("@")[0] : "?", Ui ? `safari-extension:${ui}` : `safari-web-extension:${ui}`] : [ii, ui]
      },
      ER = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      fR = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      NR = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      yR = (ii, ui) => {
        const Ui = ER.exec(ii);
        if (Ui) {
          const [, ii, ei, Ri] = Ui;
          return VR(ui, ii, "?", +ei, +Ri)
        }
        const ei = fR.exec(ii);
        if (ei) {
          if (ei[2] && 0 === ei[2].indexOf("eval")) {
            const ii = NR.exec(ei[2]);
            ii && (ei[2] = ii[1], ei[3] = ii[2], ei[4] = ii[3])
          }
          const [ii, Ui] = HR(ei[1] || "?", ei[2]);
          return VR(ui, Ui, ii, ei[3] ? +ei[3] : void 0, ei[4] ? +ei[4] : void 0)
        }
      },
      KR = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      cR = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      oR = (ii, ui) => {
        const Ui = KR.exec(ii);
        if (Ui) {
          if (Ui[3] && Ui[3].indexOf(" > eval") > -1) {
            const ii = cR.exec(Ui[3]);
            ii && (Ui[1] = Ui[1] || "eval", Ui[3] = ii[1], Ui[4] = ii[2], Ui[5] = "")
          }
          let ii = Ui[3],
            ei = Ui[1] || "?";
          return [ei, ii] = HR(ei, ii), VR(ui, ii, ei, Ui[4] ? +Ui[4] : void 0, Ui[5] ? +Ui[5] : void 0)
        }
      },
      FR = /\(error: (.*)\)/;

    function xR(ii, ui) {
      return ii.filename === ui.filename && ii.function === ui.function && ii.module === ui.module && ii.lineno === ui.lineno && ii.colno === ui.colno
    }

    function aR(ii) {
      for (let ui = 1; 10 >= ui; ui++) {
        const Ui = ii.length - 2 * ui;
        if (0 > Ui) break;
        let ei = !0;
        for (let Ri = 0; ui > Ri; Ri++)
          if (!xR(ii[Ui + Ri], ii[Ui + ui + Ri])) {
            ei = !1;
            break
          } if (ei) {
          for (let ei = 0; ui > ei; ei++) ii[Ui + ei] = ii[Ui + ui + ei];
          return ii.length = Ui + ui, {
            start: Ui,
            length: ui
          }
        }
      }
    }

    function AR(ii, ui) {
      const Ui = ui.start + ui.length,
        ei = bR(ii, ui);
      ei && ii.splice(Ui + ei === ii.length ? Ui : ui.start, ei)
    }

    function MR(ii, ui) {
      let Ui = ui.start;
      for (; Ui > 0 && xR(ii[Ui - 1], ii[Ui - 1 + ui.length]);) Ui--;
      return ui.start - Ui
    }

    function bR(ii, ui) {
      const Ui = ui.start + ui.length;
      let ei = Ui;
      for (; ii.length > ei && xR(ii[ei], ii[ei - ui.length]);) ei++;
      return ei - Ui
    }

    function JR(ii, ui) {
      const Ui = ui[0];
      let ei = ii.length - (Ui ? MR(ii, Ui) : 0);
      for (const Ri of ui) ei -= bR(ii, Ri);
      return ei
    }

    function wR(ii, ui, Ui) {
      for (let ei = 0; ii.length > ei; ei++) {
        const Ri = ii[(ui + ei) % ii.length],
          Wi = ii[(Ui + ei) % ii.length];
        if (Ri !== Wi) return Wi > Ri
      }
      return !1
    }
    var BR = class {
        match(ii) {
          return this.isDOMException(ii) || this.isDOMError(ii)
        }
        coerce(ii, ui) {
          const Ui = gU(ii.stack);
          return {
            type: this.getType(ii),
            value: this.getValue(ii),
            stack: Ui ? ii.stack : void 0,
            cause: ii.cause ? ui.next(ii.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ii) {
          return this.isDOMError(ii) ? "DOMError" : "DOMException"
        }
        getValue(ii) {
          const ui = ii.name || (this.isDOMError(ii) ? "DOMError" : "DOMException");
          return ii.message ? `${ui}: ${ii.message}` : ui
        }
        isDOMException(ii) {
          return yU(ii, "DOMException")
        }
        isDOMError(ii) {
          return yU(ii, "DOMError")
        }
      },
      pR = class {
        match(ii) {
          return KU(ii)
        }
        coerce(ii, ui) {
          var Ui;
          const ei = this.getStack(ii),
            Ri = void 0 === ei ? null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack : void 0,
            Wi = !!Ri;
          return {
            type: this.getType(ii),
            value: this.getMessage(ii, ui),
            stack: null != ei ? ei : Ri,
            cause: ii.cause ? ui.next(ii.cause) : void 0,
            synthetic: Wi
          }
        }
        getType(ii) {
          return ii.name || ii.constructor.name
        }
        getMessage(ii, ui) {
          const Ui = ii.message;
          return String(Ui.error && "string" == typeof Ui.error.message ? Ui.error.message : Ui)
        }
        getStack(ii) {
          try {
            const ui = ii.stacktrace;
            if ("string" == typeof ui && ui.length > 0) return ui;
            const Ui = ii.stack;
            return "string" == typeof Ui && Ui.length > 0 ? Ui : void 0
          } catch (ii) {
            return
          }
        }
      },
      LR = class {
        match(ii) {
          return !!yU(ii, "ErrorEvent") && (null != ii.error || this._hasUsableMessage(ii))
        }
        coerce(ii, ui) {
          var Ui;
          if (null != ii.error) return ui.apply(ii.error);
          const ei = ui.apply(ii.message);
          return sR(sR({}, ei), {}, {
            stack: null !== (Ui = this._buildLocationStack(ii)) && void 0 !== Ui ? Ui : ei.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ii) {
          return gU(ii.message) && ii.message.length > 0
        }
        _buildLocationStack(ii) {
          var ui, Ui;
          const ei = ii,
            Ri = null !== (ui = ei.lineno) && void 0 !== ui ? ui : 0,
            Wi = null !== (Ui = ei.colno) && void 0 !== Ui ? Ui : 0;
          if (gU(ei.filename) && 0 !== ei.filename.length && 0 !== Ri) return `Error\n    at ${ei.filename}:${Ri}:${Wi}`
        }
      };
    const CR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var iW = class {
      match(ii) {
        return "string" == typeof ii
      }
      coerce(ii, ui) {
        var Ui;
        const [ei, Ri] = this.getInfos(ii);
        return {
          type: null != ei ? ei : "Error",
          value: null != Ri ? Ri : ii,
          stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
          synthetic: !0
        }
      }
      getInfos(ii) {
        let ui = "Error",
          Ui = ii;
        const ei = ii.match(CR);
        return ei && (ui = ei[1], Ui = ei[2]), [ui, Ui]
      }
    };
    const uW = ["fatal", "error", "warning", "log", "info", "debug"];

    function UW(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Ui = Object.keys(ii);
      if (Ui.sort(), !Ui.length) return "[object has no keys]";
      for (let ei = Ui.length; ei > 0; ei--) {
        const ii = Ui.slice(0, ei).join(", ");
        if (ui >= ii.length) return ei === Ui.length ? ii : ii.length > ui ? `${ii.slice(0,ui)}...` : ii
      }
      return ""
    }
    var eW = class {
        match(ii) {
          return "object" == typeof ii && null !== ii
        }
        coerce(ii, ui) {
          var Ui, ei;
          const Ri = this.getErrorPropertyFromObject(ii);
          return Ri ? ui.apply(Ri) : {
            type: this.getType(ii),
            value: this.getValue(ii),
            stack: null !== (Ui = this.getStack(ii)) && void 0 !== Ui ? Ui : null === (ei = ui.syntheticException) || void 0 === ei ? void 0 : ei.stack,
            level: this.isSeverityLevel(ii.level) ? ii.level : "error",
            synthetic: !0
          }
        }
        getType(ii) {
          if (cU(ii)) return ii.constructor.name;
          const ui = "name" in ii ? ii.name : void 0;
          return gU(ui) && !rU(ui) ? ui : "Error"
        }
        getValue(ii) {
          if ("name" in ii && "string" == typeof ii.name) {
            let ui = `'${ii.name}' captured as exception`;
            return "message" in ii && "string" == typeof ii.message && (ui += ` with message: '${ii.message}'`), ui
          }
          if ("message" in ii && "string" == typeof ii.message) return ii.message;
          const ui = this.getObjectClassName(ii);
          return `${ui&&"Object"!==ui?`'${ui}'`:"Object"} captured as exception with keys: ${UW(ii)}`
        }
        isSeverityLevel(ii) {
          return gU(ii) && !rU(ii) && uW.indexOf(ii) >= 0
        }
        getStack(ii) {
          try {
            return gU(ii.stacktrace) && ii.stacktrace.length > 0 ? ii.stacktrace : gU(ii.stack) && ii.stack.length > 0 ? ii.stack : void 0
          } catch (ii) {
            return
          }
        }
        getErrorPropertyFromObject(ii) {
          for (const ui in ii)
            if ({}.hasOwnProperty.call(ii, ui)) {
              const Ui = ii[ui];
              if (KU(Ui)) return Ui
            }
        }
        getObjectClassName(ii) {
          try {
            const ui = Object.getPrototypeOf(ii);
            return ui ? ui.constructor.name : void 0
          } catch (ii) {
            return
          }
        }
      },
      RW = class {
        match(ii) {
          return cU(ii)
        }
        coerce(ii, ui) {
          var Ui;
          const ei = ii.constructor.name;
          return {
            type: ei,
            value: `${ei} captured as exception with keys: ${UW(ii)}`,
            stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
            synthetic: !0
          }
        }
      },
      WW = class {
        match(ii) {
          return NU(ii)
        }
        coerce(ii, ui) {
          var Ui;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ii)}`,
            stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
            synthetic: !0
          }
        }
      },
      mW = class {
        match(ii) {
          return yU(ii, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ii)
        }
        isCustomEventWrappingRejection(ii) {
          if (!cU(ii)) return !1;
          try {
            const ui = ii.detail;
            return null != ui && "object" == typeof ui && "reason" in ui
          } catch (ii) {
            return !1
          }
        }
        coerce(ii, ui) {
          var Ui;
          const ei = this.getUnhandledRejectionReason(ii);
          return NU(ei) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(ei)}`,
            stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
            synthetic: !0
          } : ui.apply(ei)
        }
        getUnhandledRejectionReason(ii) {
          try {
            if ("reason" in ii) return ii.reason;
            if ("detail" in ii && null != ii.detail && "object" == typeof ii.detail && "reason" in ii.detail) return ii.detail.reason
          } catch (ii) {}
          return ii
        }
      };
    const lW = "$message",
      GW = "$timestamp",
      IW = new Set([lW, GW]),
      vW = {
        enabled: !0,
        max_bytes: 32768
      };

    function SW(ii) {
      var ui;
      return ii ? {
        enabled: null !== (ui = ii.enabled) && void 0 !== ui ? ui : vW.enabled,
        max_bytes: DW(ii.max_bytes, vW.max_bytes)
      } : sR({}, vW)
    }
    var PW = class {
      constructor(ii) {
        this._entries = [], this._totalBytes = 0, this._config = SW(ii)
      }
      setConfig(ii) {
        this._config = SW(ii), this._trimToMaxBytes()
      }
      add(ii) {
        const ui = function(ii) {
          let ui;
          try {
            ui = zU(ii)
          } catch (ii) {
            return
          }
          try {
            const ii = JSON.parse(ui);
            if (!TU(ii)) return;
            const Ui = ii,
              ei = Ui[lW],
              Ri = Ui[GW];
            if (!gU(ei) || 0 === ei.trim().length) return;
            if (!gU(Ri) && !nU(Ri)) return;
            return {
              step: Ui,
              json: ui
            }
          } catch (ii) {
            return
          }
        }(ii);
        if (!ui) return;
        const Ui = function(ii) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ii).length;
          const ui = encodeURIComponent(ii);
          let Ui = 0;
          for (let ei = 0; ui.length > ei; ei++) "%" === ui[ei] ? (Ui += 1, ei += 2) : Ui += 1;
          return Ui
        }(ui.json);
        Ui > this._config.max_bytes || (this._entries.push({
          step: ui.step,
          bytes: Ui
        }), this._totalBytes += Ui, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((ii => ii.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const ii = this._entries.shift();
          ii && (this._totalBytes -= ii.bytes)
        }
      }
    };

    function DW(ii, ui) {
      if (!nU(ii) || 1 / 0 === ii || -1 / 0 === ii) return ui;
      const Ui = Math.floor(ii);
      return 0 > Ui ? ui : Ui
    }
    const ZW = ii => {
      if ("string" != typeof ii) return ii;
      try {
        return JSON.parse(ii)
      } catch (Ri) {
        return ii
      }
    };

    function XW(ii) {
      return "string" == typeof ii || ii
    }

    function QW(ii) {
      return "string" == typeof ii ? ii : void 0
    }
    const zW = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      YW = "NativeGzipValidationError",
      dW = ii => ii.length >= 2 && 31 === ii[0] && 139 === ii[1],
      sW = (ii, ui) => ii === SU.GZipJS || ui === SU.GZipJS || "gzip" === ui,
      OW = ii => !(!ii || "object" != typeof ii) && "NotReadableError" === ("name" in ii ? String(ii.name) : "");
    let tW;
    const TW = ii => {
        throw SR(YW, `Native gzip produced invalid output: ${ii}`)
      },
      qW = (hW = MU((function*(ii, ui) {
        18 > ii.size && TW("too-short");
        const Ui = new Uint8Array(yield ii.slice(0, 10).arrayBuffer());
        dW(Ui) && 8 === Ui[2] || TW("invalid-header");
        const ei = new DataView(yield ii.slice(ii.size - 8).arrayBuffer());
        ei.getUint32(0, !0) !== (ii => {
          const ui = (() => {
            if (tW) return tW;
            tW = [];
            for (let ii = 0; 256 > ii; ii++) {
              let ui = ii;
              for (let ii = 0; 8 > ii; ii++) ui = 1 & ui ? 3988292384 ^ ui >>> 1 : ui >>> 1;
              tW[ii] = ui >>> 0
            }
            return tW
          })();
          let Ui = 4294967295;
          for (let ei = 0; ii.length > ei; ei++) Ui = ui[255 & (Ui ^ ii[ei])] ^ Ui >>> 8;
          return (4294967295 ^ Ui) >>> 0
        })(ui) && TW("invalid-crc");
        const Ri = ui.length >>> 0;
        ei.getUint32(4, !0) !== Ri && TW("invalid-size")
      })), function(ii, ui) {
        return hW.apply(this, arguments)
      });
    var hW;

    function gW() {
      return gW = MU((function*(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ui = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ui = (new TextEncoder).encode(ii),
            Ui = new globalThis.CompressionStream("gzip"),
            Ri = Ui.writable.getWriter(),
            Wi = Ri.write(ui).then((() => Ri.close())).catch((ei = MU((function*(ii) {
              try {
                yield Ri.abort(ii)
              } catch (ii) {}
              throw ii
            })), function(ii) {
              return ei.apply(this, arguments)
            })),
            mi = new Response(Ui.readable).blob(),
            [li] = yield Promise.all([mi, Wi]);
          return yield qW(li, ui), li
        } catch (ii) {
          if (null == Ui ? void 0 : Ui.rethrow) throw ii;
          return ui && console.error("Failed to gzip compress data", ii), null
        }
        var ei
      })), gW.apply(this, arguments)
    }

    function rW(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if ({}.hasOwnProperty.call(ii, ei)) {
            if (ui.includes(ei)) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; Wi.length > ei; ei++) ui.includes(Ui = Wi[ei]) || {}.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }
    const kW = "[redacted]",
      jW = /^[A-Za-z0-9+/\n\r]+=*$/,
      nW = /^[A-Za-z0-9_-]+={0,2}$/,
      VW = /[-_]/,
      HW = /^data:[^,\s]*;base64,/i,
      EW = /^[A-Za-z0-9+/_-]+={0,2}$/,
      fW = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      NW = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      yW = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      KW = /[\s<>"]/,
      cW = new RegExp(yW.source, "i"),
      oW = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      FW = new RegExp(`^${oW.source}`, "i"),
      xW = new RegExp(oW.source, "gi"),
      aW = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      AW = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      MW = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      bW = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      JW = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      wW = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      BW = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      pW = /\b\d(?:[ ./-]?\d){12,}\b/g,
      LW = /\d+/g,
      CW = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      im = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function um(ii) {
      return function(ii) {
        return NW.test(ii)
      }(ii) || aW.test(ii) || AW.test(ii)
    }

    function Um(ii) {
      return ii.split("&", 129).length > 128
    }

    function em(ii, ui, Ui) {
      return um(ii) || ui.includes(";") && function(ii) {
        return ii.split(";").some((ii => um(ii.split("=", 1)[0])))
      }(ui) ? kW : cW.test(ui) ? Ui ? Im(ui, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : kW : ui
    }

    function Rm(ii, ui) {
      const Ui = new URLSearchParams;
      let ei = !1,
        Ri = !1;
      for (const [Wi, mi] of new URLSearchParams(ii)) {
        const ii = Sm(Wi),
          li = Sm(mi);
        ei || (ei = ii !== Wi || li !== mi);
        const Gi = em(ii, li, ui);
        ei || (ei = Gi !== li), Ri = um(ii) || Gi !== li, Ui.append(ii, Gi)
      }
      return {
        changed: ei,
        lastFieldSensitive: Ri,
        serialized: Ui.toString()
      }
    }

    function Wm(ii, ui) {
      if (!ii.includes("=")) return {
        value: mm(ii, ui),
        lastFieldSensitive: !1
      };
      const Ui = Rm(ii, ui);
      return {
        value: Ui.changed ? Ui.serialized : ii,
        lastFieldSensitive: Ui.lastFieldSensitive
      }
    }

    function mm(ii, ui) {
      return ui ? Im(ii, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : cW.test(ii) ? kW : ii
    }

    function lm(ii, ui, Ui) {
      return "#" === ii ? !ui.fragment && (ui.fragment = !0) : "?" === ii && (ui.fragment ? "=" !== Ui && !ui.fragmentQuery && (ui.fragmentQuery = !0) : !ui.query && (ui.query = !0))
    }

    function Gm(ii, ui) {
      var Ui;
      if (ii.length > 8192 && FW.test(ii)) return kW;
      const {
        address: ei,
        suffix: Ri
      } = ui.stripPunctuation ? function(ii) {
        let ui = ii.length;
        for (; ui > 0 && ".,;:!?)]}'".includes(ii[ui - 1]);) ui--;
        return {
          address: ii.slice(0, ui),
          suffix: ii.slice(ui)
        }
      }(ii) : {
        address: ii,
        suffix: ""
      };
      let Wi;
      try {
        Wi = new URL(ei)
      } catch (ii) {
        return kW + Ri
      }
      const mi = Wi.search.slice(1),
        li = "" !== Wi.hash,
        Gi = function(ii) {
          const ui = ii.slice(1),
            Ui = ui.indexOf("?");
          return 0 > Ui ? {
            head: ui,
            tail: null
          } : {
            head: ui.slice(0, Ui),
            tail: ui.slice(Ui + 1)
          }
        }(Wi.hash);
      if (Um(mi) || Um(Gi.head) || Um(null !== (Ui = Gi.tail) && void 0 !== Ui ? Ui : "")) return kW + Ri;
      let Ii = !1;
      (Wi.username || Wi.password) && (Wi.username = kW, Wi.password = "", Ii = !0);
      const vi = Rm(mi, ui.allowNestedUrls);
      vi.changed && (Wi.search = vi.serialized, Ii = !0);
      const Si = Wm(Gi.head, ui.allowNestedUrls),
        Pi = null === Gi.tail ? null : (Di = Gi.tail, Si.lastFieldSensitive ? {
          value: "" === Di ? "" : kW,
          lastFieldSensitive: !0
        } : Wm(Di, ui.allowNestedUrls));
      var Di;
      const Zi = null === Pi ? Si.value : `${Si.value}?${Pi.value}`;
      Zi !== Wi.hash.slice(1) && (Wi.hash = Zi, Ii = !0);
      const Xi = li ? null != Pi ? Pi : Si : vi;
      return (Ii ? Sm(Wi.toString()) : ei) + (Xi.lastFieldSensitive ? "" : Ri)
    }

    function Im(ii, ui) {
      return ii.replace(yW, (Ui => function(ii, ui) {
        const Ui = function(ii) {
          if (!ii.includes("://")) return [];
          const ui = [...ii.matchAll(xW)].map((ii => ii.index)),
            Ui = [],
            ei = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Ri = 0,
            Wi = !1,
            mi = "";
          for (let li = 0; ii.length > li && ui.length > Ri; li++) {
            ui[Ri] === li && (li > 0 && "=" !== mi && Ui.push(li), Ri++);
            const Gi = ii[li];
            lm(Gi, ei, mi) ? (mi = Gi, Wi = !0) : Wi && "=&".includes(Gi) && (mi = Gi)
          }
          return Ui
        }(ii);
        if (0 === Ui.length) return Gm(ii, ui);
        let ei = "",
          Ri = 0;
        for (const Wi of Ui) ei += Gm(ii.slice(Ri, Wi), sR(sR({}, ui), {}, {
          stripPunctuation: !1
        })), Ri = Wi;
        return ei + Gm(ii.slice(Ri), ui)
      }(Ui, sR(sR({}, ui), {}, {
        stripPunctuation: ui.stripPunctuation && Ui.length !== ii.length
      }))))
    }

    function Sm(ii) {
      return ii.replace(fW, kW)
    }

    function Pm(ii) {
      let ui = 0,
        Ui = !1;
      for (let ei = ii.length - 1; ei >= 0; ei--) {
        let Ri = ii.charCodeAt(ei) - 48;
        if (0 > Ri || Ri > 9) return !1;
        Ui && (Ri *= 2, Ri > 9 && (Ri -= 9)), ui += Ri, Ui = !Ui
      }
      return ui % 10 == 0
    }

    function Dm(ii) {
      const ui = [];
      for (let Wi = LW.exec(ii); null !== Wi; Wi = LW.exec(ii)) ui.push({
        digits: Wi[0],
        start: Wi.index,
        end: Wi.index + Wi[0].length
      });
      let Ui = "",
        ei = 0,
        Ri = 0;
      for (; ui.length > Ri;) {
        let Wi = "",
          mi = -1;
        for (let ii = Ri; ui.length > ii && (Wi += ui[ii].digits, 19 >= Wi.length); ii++) Wi.length >= 13 && Pm(Wi) && (mi = ii);
        0 > mi ? Ri++ : (Ui += ii.slice(ei, ui[Ri].start) + kW, ei = ui[mi].end, Ri = mi + 1)
      }
      return Ui + ii.slice(ei)
    }
    const Zm = {}.propertyIsEnumerable;

    function Xm(ii, ui) {
      try {
        return Ym(ii, ui, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ii) {
        return []
      }
    }

    function Qm(ii, ui, Ui, ei) {
      if (0 >= Ui.remainingNodes) return {
        stringValue: eR
      };
      if (Ui.remainingNodes--, HU(ii)) return {
        boolValue: ii
      };
      if ("bigint" == typeof ii) return function(ii, ui) {
        const Ui = ii.toString(),
          ei = BigInt("9223372036854775808");
        return ii >= ei || -ei > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
          stringValue: Ui
        }) : {
          intValue: Ui
        }
      }(ii, ui);
      if ("number" == typeof ii) {
        if (!Number.isFinite(ii)) return {
          stringValue: String(ii)
        };
        if (Number.isInteger(ii)) {
          if (Number.isSafeInteger(ii)) return {
            intValue: String(ii)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(ii)
          };
          const Ui = BigInt(ii).toString();
          return ii >= 0x8000000000000000 || -0x8000000000000000 > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
            stringValue: Ui
          }) : {
            intValue: Ui
          }
        }
        return {
          doubleValue: ii
        }
      }
      if ("string" == typeof ii) return {
        stringValue: WR(ii)
      };
      if ("function" == typeof ii) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ii) return {
        stringValue: String(ii)
      };
      if ("object" == typeof ii && null !== ii) {
        if (Ui.ancestors.has(ii)) return {
          stringValue: "[Circular]"
        };
        if (ei >= 20) return {
          stringValue: eR
        };
        if (ii instanceof Date) {
          const ui = ii.getTime(),
            Ui = Number.isFinite(ui) ? ii.toISOString() : String(ii);
          return {
            stringValue: "string" == typeof Ui ? WR(Ui) : String(Ui)
          }
        }
        Ui.ancestors.add(ii);
        try {
          try {
            const Ri = ii.toJSON;
            if ("function" == typeof Ri) return Qm(Ri.call(ii), ui, Ui, ei + 1)
          } catch (ii) {}
          return OU(ii) ? {
            arrayValue: {
              values: zm(ii, ui, Ui, ei + 1)
            }
          } : {
            kvlistValue: {
              values: Ym(ii, ui, Ui, ei + 1)
            }
          }
        } finally {
          Ui.ancestors.delete(ii)
        }
      }
      return {
        stringValue: WR(String(ii))
      }
    }

    function zm(ii, ui, Ui, ei) {
      const Ri = [],
        Wi = Math.min(ii.length, 1e3);
      let mi = 0;
      for (; Wi > mi && Ui.remainingNodes > 0; mi++) try {
        const Wi = mi in ii ? ii[mi] : void 0;
        if (jU(Wi)) continue;
        Ri.push(Qm(Wi, ui, Ui, ei))
      } catch (ii) {
        Ri.push({
          stringValue: RR
        })
      }
      return ii.length > mi && Ri.push({
        stringValue: eR
      }), Ri
    }

    function Ym(ii, ui, Ui, ei) {
      const Ri = [];
      for (const Wi in ii)
        if (Zm.call(ii, Wi)) {
          if (!Wi) {
            null == ui || ui.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Ri.length >= 1e3 || 0 >= Ui.remainingNodes) {
            null == ui || ui.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const mi = ii[Wi];
            if (kU(mi) || hU(mi)) continue;
            Ri.push({
              key: WR(Wi),
              value: Qm(mi, ui, Ui, ei)
            })
          } catch (ii) {
            Ri.push({
              key: WR(Wi),
              value: {
                stringValue: RR
              }
            })
          }
        } return Ri
    }

    function dm(ii, ui, Ui) {
      return sR(sR(sR(sR({}, mR({}, ii.resourceAttributes)), {}, {
        "service.name": ii.serviceName || "unknown_service"
      }, ii.environment && {
        "deployment.environment": ii.environment
      }), ii.serviceVersion && {
        "service.version": ii.serviceVersion
      }), {}, {
        "telemetry.sdk.name": ui,
        "telemetry.sdk.version": Ui
      })
    }
    const sm = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Om(ii, ui) {
      const Ui = mR({}, ii),
        ei = {};
      for (const Ri of sm)({}).hasOwnProperty.call(Ui, Ri) && (ei[Ri] = Ui[Ri], delete Ui[Ri]);
      return [...Xm(Ui, ui), ...Xm(ei, ui)]
    }
    const tm = {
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
      Tm = {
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
      qm = Tm.info;

    function hm(ii) {
      try {
        return WR(String(ii))
      } catch (ii) {
        return RR
      }
    }

    function gm(ii, ui, Ui, ei) {
      const Ri = ii.level || "info",
        {
          text: Wi,
          number: mi
        } = Tm[Ri] || qm,
        li = function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ii) + "000000"
        }(nU(ei) ? ei : void 0),
        Gi = {};
      ui.distinctId && (Gi.posthogDistinctId = ui.distinctId), ui.sessionId && (Gi.sessionId = ui.sessionId), ui.windowId && (Gi["window.id"] = ui.windowId), jU(ui.sessionStartTimestamp) || (Gi.sessionStartTimestamp = String(ui.sessionStartTimestamp)), jU(ui.lastActivityTimestamp) || (Gi.lastActivityTimestamp = String(ui.lastActivityTimestamp)), ui.currentUrl && (Gi["url.full"] = ui.currentUrl), ui.screenName && (Gi["screen.name"] = ui.screenName), ui.appState && (Gi["app.state"] = ui.appState), ui.activeFeatureFlags && ui.activeFeatureFlags.length > 0 && (Gi.feature_flags = ui.activeFeatureFlags);
      const Ii = sR({}, Gi),
        vi = ii.attributes;
      if (vi) {
        let ii = [];
        try {
          ii = Object.keys(vi)
        } catch (ui) {
          ii = []
        }
        for (const Ui of ii) {
          let ii;
          try {
            ii = vi[Ui]
          } catch (ui) {
            ii = RR
          }
          Object.defineProperty(Ii, Ui, {
            value: ii,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Si = {
        timeUnixNano: li,
        observedTimeUnixNano: li,
        severityNumber: mi,
        severityText: Wi,
        body: {
          stringValue: hm(ii.body)
        },
        attributes: Xm(Ii, Ui)
      };
      return ii.trace_id && (Si.traceId = ii.trace_id), ii.span_id && (Si.spanId = ii.span_id), hU(ii.trace_flags) || (Si.flags = ii.trace_flags), Si
    }

    function rm(ii, ui, Ui) {
      return dm(ii, ui, Ui)
    }

    function km(ii, ui, Ui, ei) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Om(ui)
          },
          scopeLogs: [{
            scope: {
              name: Ui,
              version: ei
            },
            logRecords: ii
          }]
        }]
      }
    }
    var jm = class {
      constructor(ii) {
        this._onFire = ii, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ii) {
        this.clear(), this._firesAt = Date.now() + ii, this._timer = ZR((() => {
          this._timer = void 0, this._onFire()
        }), ii)
      }
      armNoEarlierThan(ii) {
        this._timer && Date.now() + ii <= this._firesAt || this.arm(ii)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function nm() {
      return .75 + .5 * Math.random()
    }

    function Vm(ii, ui, Ui, ei) {
      const Ri = Math.min(Math.max(0, ui - 1), 6),
        Wi = ii * Math.pow(2, Ri);
      return Math.round((void 0 === ei ? Wi : Math.min(Wi, Math.max(ei, ii))) * Ui)
    }
    var Hm = class {
      constructor(ii, ui, Ui, ei, Ri) {
        let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          mi = arguments.length > 6 ? arguments[6] : void 0;
        var li;
        this._instance = ii, this._config = ui, this._logger = Ui, this._getContext = ei, this._onReady = Ri, this._waitForStoragePersist = Wi, this._scopeName = mi, this._flushTimer = new jm((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = ui.maxBufferSize, this._maxQueueSize = Math.max(null !== (li = ui.maxQueueSize) && void 0 !== li ? li : ui.maxBufferSize, ui.maxBufferSize), this._flushIntervalMs = ui.flushIntervalMs, this._maxBatchRecordsPerPost = ui.maxBatchRecordsPerPost, this._rateCapWindowMs = ui.rateCapWindowMs, this._maxLogsPerInterval = ui.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(vU.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ii, ui) {
        var Ui;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ii ? void 0 : ii.body)) return;
        const ei = this._runBeforeSend(ii);
        if (null === ei) return;
        if (!ei.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Ri = {
          record: gm(ei, null !== (Ui = null == ui ? void 0 : ui.context) && void 0 !== Ui ? Ui : this._getContext(), this._logger, null == ui ? void 0 : ui.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Ri)))
      }
      _runBeforeSend(ii) {
        const ui = this._config.beforeSend;
        if (!ui) return ii;
        const Ui = OU(ui) ? ui : [ui];
        let ei = ii;
        for (const Ri of Ui) try {
          const ii = Ri(ei);
          if (!ii) return this._logger.info("Log was rejected in beforeSend function"), null;
          ei = ii
        } catch (ii) {
          return this._logger.error("Error in beforeSend function for log:", ii), null
        }
        return ei
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ii = Date.now(),
          ui = ii - this._intervalWindowStart;
        return this._rateCapWindowMs > ui && ui >= 0 || (this._intervalWindowStart = ii, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ii = this;
        return MU((function*() {
          if (!ii._instance.isDisabled) return ii._flushPromise || (ii._flushPromise = ii._flushInner().finally((() => {
            ii._flushPromise = null
          }))), ii._flushPromise
        }))()
      }
      _flushInner() {
        var ii = this;
        return MU((function*() {
          var ui;
          ii._flushTimer.clear();
          let Ui = null !== (ui = ii._instance.getPersistedProperty(vU.LogsQueue)) && void 0 !== ui ? ui : [];
          if (0 === Ui.length) return;
          const ei = Ui.length;
          let Ri = 0;
          for (; Ui.length > 0 && ei > Ri;) {
            var Wi, mi;
            const ui = ii._queueGeneration;
            ii._evictedSinceAdvance = 0;
            const ei = Math.min(Ui.length, ii._maxBatchRecordsPerPost),
              li = Ui.slice(0, ei),
              Gi = km(li.map((ii => ii.record)), ii._buildResourceAttributes(), null !== (Wi = ii._scopeName) && void 0 !== Wi ? Wi : ii._instance.getLibraryId(), ii._instance.getLibraryVersion()),
              Ii = yield ii._instance._sendLogsBatch(Gi);
            if (ii._queueGeneration !== ui) return;
            if ("too-large" === Ii.kind && li.length > 1) ii._maxBatchRecordsPerPost = Math.max(1, Math.floor(li.length / 2)), ii._logger.warn(`Logs batch of size ${li.length} was too large for the ingestion endpoint, reducing batch size to ${ii._maxBatchRecordsPerPost}`);
            else {
              if (ii._retryAfter.record(Ii), ii._flushTimer.pending && ii._flushTimer.arm(Math.max(ii._flushIntervalMs, ii._retryAfter.remainingMs())), "retry-later" === Ii.kind) throw Ii.error;
              if ("too-large" === Ii.kind ? ii._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Ii.kind && ii._config.maxBatchRecordsPerPost > ii._maxBatchRecordsPerPost && (ii._maxBatchRecordsPerPost = Math.min(ii._config.maxBatchRecordsPerPost, ii._maxBatchRecordsPerPost + 1)), yield ii._persistQueueAdvance(li.length), Ui = null !== (mi = ii._instance.getPersistedProperty(vU.LogsQueue)) && void 0 !== mi ? mi : [], Ri += li.length, "fatal" === Ii.kind) throw Ii.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ii) {
        var ui = this;
        return MU((function*() {
          var Ui;
          const ei = Math.max(0, ii - ui._evictedSinceAdvance),
            Ri = null !== (Ui = ui._instance.getPersistedProperty(vU.LogsQueue)) && void 0 !== Ui ? Ui : [];
          ui._instance.setPersistedProperty(vU.LogsQueue, Ri.slice(ei)), yield ui._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return rm(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ii) {
        var ui;
        if (this._instance.optedOut) return;
        const Ui = null !== (ui = this._instance.getPersistedProperty(vU.LogsQueue)) && void 0 !== ui ? ui : [];
        this._maxQueueSize > Ui.length || (Ui.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Ui.push(ii), this._instance.setPersistedProperty(vU.LogsQueue, Ui), this._maxBufferSize > Ui.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Vm(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ii = this._instance.getPersistedProperty(vU.LogsQueue);
        return !!ii && ii.length > 0
      }
      shutdown(ii) {
        var ui = this;
        return MU((function*() {
          ui._flushTimer.clear();
          const Ui = ui.flush().catch((() => {}));
          void 0 !== ii ? yield XR(Ui, ii): yield Ui
        }))()
      }
      flushWithTimeout(ii) {
        var ui = this;
        return MU((function*() {
          const Ui = ui.flush();
          yield XR(Ui, ii, (() => {
            Ui.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ii => {
          this._consecutiveFlushFailures++, this._flushJitter = nm(), this._logger.error("PostHog logs flush failed:", ii)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Em = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function fm(ii) {
      return String(ii) + "000000"
    }

    function Nm(ii, ui, Ui, ei) {
      let Ri = "";
      return ei && (Ri = Object.keys(ei).sort().map((ii => `${JSON.stringify(ii)}:${JSON.stringify(ei[ii])}`)).join(",")), `${ii}\0${ui}\0${null!=Ui?Ui:""}\0${Ri}`
    }
    var ym = class {
      constructor(ii, ui, Ui) {
        this._instance = ii, this._config = ui, this._logger = Ui, this._series = new Map, this._flushTimer = new jm((() => this.flush().catch((ii => {
          this._logger.error("Metrics flush failed:", ii)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ui = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ii,
          type: "count",
          value: ui,
          unit: null == Ui ? void 0 : Ui.unit,
          attributes: null == Ui ? void 0 : Ui.attributes
        })
      }
      gauge(ii, ui, Ui) {
        this._capture({
          name: ii,
          type: "gauge",
          value: ui,
          unit: null == Ui ? void 0 : Ui.unit,
          attributes: null == Ui ? void 0 : Ui.attributes
        })
      }
      histogram(ii, ui, Ui) {
        this._capture({
          name: ii,
          type: "histogram",
          value: ui,
          unit: null == Ui ? void 0 : Ui.unit,
          attributes: null == Ui ? void 0 : Ui.attributes
        })
      }
      flush() {
        var ii = this;
        const ui = this._flushPromise,
          Ui = function() {
            var Ui = MU((function*() {
              ui && (yield ui.catch((() => {}))), yield ii._doFlush()
            }));
            return function() {
              return Ui.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Ui && (this._flushPromise = null)
          }));
        return this._flushPromise = Ui, Ui
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const ii = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(ii)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(ii) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const ui = this._runBeforeSend(ii);
        if (null === ui) return;
        if (!ui.name || "string" != typeof ui.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof ui.value || !Number.isFinite(ui.value)) return void this._logger.warn(`Dropping metric '${ui.name}': value must be a finite number`);
        if ("count" === ui.type && 0 > ui.value) return void this._logger.warn(`Dropping count '${ui.name}': counters are monotonic, value must be >= 0`);
        let Ui, ei;
        try {
          Ui = ui.attributes ? sR({}, ui.attributes) : void 0, ei = Nm(ui.type, ui.name, ui.unit, Ui)
        } catch (ii) {
          return void this._logger.warn(`Dropping metric '${ui.name}': attributes could not be serialized`, ii)
        }
        let Ri = this._series.get(ei);
        if (!Ri) {
          if (!this._admitNewSeries()) return;
          Ri = {
            name: ui.name,
            type: ui.type,
            unit: ui.unit,
            attributes: Ui,
            windowStartMs: Date.now()
          }, this._series.set(ei, Ri)
        }
        const Wi = this._typeByName.get(ui.name);
        void 0 === Wi ? this._typeByName.set(ui.name, ui.type) : Wi === ui.type || this._typeCollisionWarned.has(ui.name) || (this._typeCollisionWarned.add(ui.name), this._logger.warn(`Metric name '${ui.name}' is already used as a ${Wi}; recording it as a ${ui.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Ri, ui.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ii, ui) {
        switch (ii.type) {
          case "count":
            var Ui;
            ii.total = (null !== (Ui = ii.total) && void 0 !== Ui ? Ui : 0) + ui;
            break;
          case "gauge":
            ii.last = ui;
            break;
          case "histogram": {
            ii.hist || (ii.hist = {
              count: 0,
              sum: 0,
              min: ui,
              max: ui,
              bucketCounts: new Array(Em.length + 1).fill(0)
            });
            const Ui = ii.hist;
            Ui.count += 1, Ui.sum += ui, Ui.min = Math.min(Ui.min, ui), Ui.max = Math.max(Ui.max, ui), Ui.bucketCounts[function(ii, ui) {
              for (let Ui = 0; ui.length > Ui; Ui++)
                if (ui[Ui] >= ii) return Ui;
              return ui.length
            }(ui, Em)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ii) {
        const ui = this._config.beforeSend;
        if (!ui) return ii;
        const Ui = OU(ui) ? ui : [ui];
        let ei = ii;
        for (const Ri of Ui) try {
          const ii = Ri(ei);
          if (!ii) return this._logger.info("Metric was rejected in beforeSend function"), null;
          ei = ii
        } catch (ii) {
          return this._logger.error("Error in beforeSend function for metric:", ii), null
        }
        return ei
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Vm(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ii = this;
        return MU((function*() {
          if (ii._flushTimer.clear(), 0 === ii._series.size) return;
          const ui = ii._series;
          ii._series = new Map, ii._seriesCapWarned = !1, ii._typeByName = new Map, ii._typeCollisionWarned = new Set;
          const Ui = ii._generation,
            ei = yield ii._instance._sendMetricsBatch(ii._buildPayload(ui));
          if (Ui === ii._generation) switch (ii._retryAfter.record(ei), "retry-later" === ei.kind ? (ii._consecutiveFlushFailures++, ii._flushJitter = nm()) : (ii._consecutiveFlushFailures = 0, ii._flushJitter = 1), ii._flushTimer.pending && ii._flushTimer.arm(ii._nextFlushDelay()), ei.kind) {
            case "ok":
              return;
            case "retry-later":
              return ii._mergeWindowBack(ui), void ii._flushTimer.armNoEarlierThan(ii._nextFlushDelay());
            case "too-large":
              return void ii._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ii._logger.error("Failed to send metrics batch:", ei.error)
          }
        }))()
      }
      _buildPayload(ii) {
        return ui = this._buildMetrics(ii), Ui = function(ii, ui, Ui) {
          return dm(ii, ui, Ui)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), ei = this._instance.getLibraryId(), Ri = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Om(Ui)
            },
            scopeMetrics: [{
              scope: {
                name: ei,
                version: Ri
              },
              metrics: ui
            }]
          }]
        };
        var ui, Ui, ei, Ri
      }
      _buildMetrics(ii) {
        const ui = fm(Date.now()),
          Ui = new Map;
        for (const mi of ii.values()) {
          var ei;
          const ii = Nm(mi.type, mi.name, mi.unit, void 0);
          let li = Ui.get(ii);
          li || (li = sR({
            name: mi.name
          }, mi.unit && {
            unit: mi.unit
          }), "count" === mi.type ? li.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === mi.type ? li.gauge = {
            dataPoints: []
          } : li.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Ui.set(ii, li));
          const Gi = Xm(null !== (ei = mi.attributes) && void 0 !== ei ? ei : {}, this._logger),
            Ii = fm(mi.windowStartMs);
          if ("count" === mi.type) {
            var Ri;
            const ii = {
              attributes: Gi,
              startTimeUnixNano: Ii,
              timeUnixNano: ui,
              asDouble: null !== (Ri = mi.total) && void 0 !== Ri ? Ri : 0
            };
            li.sum.dataPoints.push(ii)
          } else if ("gauge" === mi.type) {
            var Wi;
            const ii = {
              attributes: Gi,
              timeUnixNano: ui,
              asDouble: null !== (Wi = mi.last) && void 0 !== Wi ? Wi : 0
            };
            li.gauge.dataPoints.push(ii)
          } else mi.hist && li.histogram.dataPoints.push({
            attributes: Gi,
            startTimeUnixNano: Ii,
            timeUnixNano: ui,
            count: mi.hist.count,
            sum: mi.hist.sum,
            min: mi.hist.min,
            max: mi.hist.max,
            bucketCounts: mi.hist.bucketCounts,
            explicitBounds: Em
          })
        }
        return Array.from(Ui.values())
      }
      _mergeWindowBack(ii) {
        for (const [ei, Ri] of ii) {
          const ii = this._series.get(ei);
          if (ii) switch (ii.windowStartMs = Math.min(ii.windowStartMs, Ri.windowStartMs), ii.type) {
            case "count":
              var ui, Ui;
              ii.total = (null !== (ui = ii.total) && void 0 !== ui ? ui : 0) + (null !== (Ui = Ri.total) && void 0 !== Ui ? Ui : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Ri.hist)
                if (ii.hist) {
                  ii.hist.count += Ri.hist.count, ii.hist.sum += Ri.hist.sum, ii.hist.min = Math.min(ii.hist.min, Ri.hist.min), ii.hist.max = Math.max(ii.hist.max, Ri.hist.max);
                  for (let ui = 0; ii.hist.bucketCounts.length > ui; ui++) ii.hist.bucketCounts[ui] += Ri.hist.bucketCounts[ui]
                } else ii.hist = Ri.hist
          } else this._admitNewSeries() && this._series.set(ei, Ri)
        }
      }
    };
    const Km = function(ii) {
        let {
          debugEnabled: ui
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = {
          _log(Ui) {
            let ei;
            try {
              ei = typeof window > "u" ? void 0 : window
            } catch (ii) {
              return
            }
            for (var Wi = arguments.length, mi = new Array(Wi > 1 ? Wi - 1 : 0), li = 1; li < Wi; li++) mi[li - 1] = arguments[li];
            ei && (Ri.DEBUG || ei.POSTHOG_DEBUG || ui) && !hU(ei.console) && ei.console && ("__rrweb_original__" in ei.console[Ui] ? ei.console[Ui].__rrweb_original__ : ei.console[Ui])(ii, ...mi)
          },
          debug() {
            for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
            Ui._log("debug", ...ui)
          },
          info() {
            for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
            Ui._log("log", ...ui)
          },
          warn() {
            for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
            Ui._log("warn", ...ui)
          },
          error() {
            for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
            Ui._log("error", ...ui)
          },
          critical() {
            for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
            console.error(ii, ...Ui)
          },
          uninitializedWarning(ii) {
            Ui.error(`You must initialize PostHog before calling ${ii}`)
          },
          createLogger: (ui, Ui) => Km(`${ii} ${ui}`, Ui)
        };
        return Ui
      },
      cm = Km("[PostHog.js]"),
      om = cm.createLogger;

    function Fm(ii, ui) {
      OU(ii) && ii.forEach(ui)
    }

    function xm(ii, ui) {
      if (!jU(ii))
        if (OU(ii)) ii.forEach(ui);
        else if ((ii => ii instanceof FormData)(ii)) ii.forEach(((ii, Ui) => ui(ii, Ui)));
      else
        for (const Ui in ii) dU.call(ii, Ui) && ui(ii[Ui], Ui)
    }
    const am = function(ii) {
      for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
      for (const Ri of Ui)
        for (const ui in Ri) void 0 !== Ri[ui] && (ii[ui] = Ri[ui]);
      return ii
    };

    function Am(ii) {
      const ui = Object.keys(ii);
      let Ui = ui.length;
      const ei = new Array(Ui);
      for (; Ui--;) ei[Ui] = [ui[Ui], ii[ui[Ui]]];
      return ei
    }
    const Mm = function(ii) {
        return function() {
          try {
            for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
            return ii.apply(this, Ui)
          } catch (ii) {
            cm.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), cm.critical(ii)
          }
        }
      },
      bm = function(ii) {
        const ui = {};
        return xm(ii, (function(ii, Ui) {
          (gU(ii) && ii.length > 0 || nU(ii)) && (ui[Ui] = ii)
        })), ui
      };

    function Jm(ii) {
      const ui = sR({}, ii);
      for (const Ui of ["name", "message", "stack", "cause", "errors"]) try {
        Ui in ii && (ui[Ui] = ii[Ui])
      } catch (ii) {}
      return ui
    }
    const wm = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Bm(ii) {
      const ui = null == ii ? void 0 : ii.hostname;
      if (!gU(ui)) return !1;
      const Ui = ui.split(".").slice(-2).join(".");
      for (const ei of wm)
        if (Ui === ei) return !1;
      return !0
    }

    function pm(ii, ui, Ui, ei) {
      const {
        capture: Ri = !1,
        passive: Wi = !0
      } = null != ei ? ei : {};
      null == ii || ii.addEventListener(ui, Ui, {
        capture: Ri,
        passive: Wi
      })
    }

    function Lm(ii) {
      return "ph_toolbar_internal" === ii.name
    }
    const Cm = ii => {
      if (uU) {
        try {
          const ui = ii + "=",
            Ui = uU.cookie.split(";").filter((ii => ii.length));
          for (let ii = 0; Ui.length > ii; ii++) {
            let ei = Ui[ii];
            for (;
              " " == ei.charAt(0);) ei = ei.substring(1, ei.length);
            if (0 === ei.indexOf(ui)) return decodeURIComponent(ei.substring(ui.length, ei.length))
          }
        } catch (ii) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ii) {
      return 0 > ii ? Math.ceil(ii) : Math.floor(ii)
    }), Number.isInteger || (Number.isInteger = function(ii) {
      return nU(ii) && isFinite(ii) && Math.floor(ii) === ii
    });
    var il = class ii {
        constructor(ii) {
          if (this.bytes = ii, 16 !== ii.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(ui, Ui, ei, Ri) {
          if (!Number.isInteger(ui) || !Number.isInteger(Ui) || !Number.isInteger(ei) || !Number.isInteger(Ri) || 0 > ui || 0 > Ui || 0 > ei || 0 > Ri || ui > 0xffffffffffff || Ui > 4095 || ei > 1073741823 || Ri > 4294967295) throw new RangeError("invalid field value");
          const Wi = new Uint8Array(16);
          return Wi[0] = ui / Math.pow(2, 40), Wi[1] = ui / Math.pow(2, 32), Wi[2] = ui / Math.pow(2, 24), Wi[3] = ui / Math.pow(2, 16), Wi[4] = ui / 256, Wi[5] = ui, Wi[6] = 112 | Ui >>> 8, Wi[7] = Ui, Wi[8] = 128 | ei >>> 24, Wi[9] = ei >>> 16, Wi[10] = ei >>> 8, Wi[11] = ei, Wi[12] = Ri >>> 24, Wi[13] = Ri >>> 16, Wi[14] = Ri >>> 8, Wi[15] = Ri, new ii(Wi)
        }
        toString() {
          let ii = "";
          for (let ui = 0; this.bytes.length > ui; ui++) ii = ii + (this.bytes[ui] >>> 4).toString(16) + (15 & this.bytes[ui]).toString(16), 3 !== ui && 5 !== ui && 7 !== ui && 9 !== ui || (ii += "-");
          if (36 !== ii.length) throw new Error("Invalid UUIDv7 was generated");
          return ii
        }
        clone() {
          return new ii(this.bytes.slice(0))
        }
        equals(ii) {
          return 0 === this.compareTo(ii)
        }
        compareTo(ii) {
          for (let ui = 0; 16 > ui; ui++) {
            const Ui = this.bytes[ui] - ii.bytes[ui];
            if (0 !== Ui) return Math.sign(Ui)
          }
          return 0
        }
      },
      ul = class {
        generate() {
          const ii = this.generateOrAbort();
          if (!hU(ii)) return ii;
          {
            this._timestamp = 0;
            const ii = this.generateOrAbort();
            if (hU(ii)) throw new Error("Could not generate UUID after timestamp reset");
            return ii
          }
        }
        generateOrAbort() {
          const ii = (() => {
            const ii = Date.now();
            return nU(ii) && isFinite(ii) ? Math.min(Math.max(Math.floor(ii), 0), 0xffffffffffff) : 0
          })();
          if (ii > this._timestamp) this._timestamp = ii, this._resetCounter();
          else {
            if (this._timestamp >= ii + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return il.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new el
        }
      };
    let Ul = ii => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let ui = 0; ii.length > ui; ui++) ii[ui] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ii
    };
    Lu && !hU(Lu.crypto) && crypto.getRandomValues && (Ul = ii => crypto.getRandomValues(ii));
    var el = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Ul(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Rl;
    const Wl = () => ml().toString(),
      ml = () => (Rl || (Rl = new ul)).generate();
    let ll = "";
    const Gl = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Il = null;
    const vl = {
      _is_supported() {
        if (!kU(Il)) return Il;
        if (Il = !1, uU) try {
          const ii = `__ph_cookie_support_${Wl()}`;
          vl._set(ii, "xyz"), Il = '"xyz"' === Cm(ii), vl._remove(ii)
        } catch (ei) {
          Il = !1
        }
        return Il
      },
      _error(ii) {
        cm.error("cookieStore error: " + ii)
      },
      _get: Cm,
      _parse(ii) {
        let ui;
        try {
          ui = JSON.parse(vl._get(ii)) || {}
        } catch (ii) {}
        return ui
      },
      _set(ii, ui, Ui, ei, Ri) {
        if (!uU) return !1;
        try {
          let Wi = "",
            mi = "";
          const li = function(ii, ui) {
            if (ui) {
              let ui = function(ii) {
                let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uU;
                if (ll) return ll;
                if (!ui) return "";
                if (["localhost", "127.0.0.1"].includes(ii)) return "";
                const Ui = ii.split(".");
                let ei = Math.min(Ui.length, 8);
                const Ri = "dmn_chk_" + Wl();
                for (; !ll && ei--;) {
                  const ii = Ui.slice(ei).join("."),
                    Wi = Ri + "=1;domain=." + ii + ";path=/";
                  ui.cookie = Wi + ";max-age=3", ui.cookie.includes(Ri) && (ui.cookie = Wi + ";max-age=0", ll = ii)
                }
                return ll
              }(ii);
              if (!ui) {
                const Ui = (ii => {
                  const ui = ii.match(Gl);
                  return ui ? ui[0] : ""
                })(ii);
                Ui !== ui && cm.info("Warning: cookie subdomain discovery mismatch", Ui, ui), ui = Ui
              }
              return ui ? "; domain=." + ui : ""
            }
            return ""
          }(uU.location.hostname, ei);
          if (Ui) {
            const ii = new Date;
            ii.setTime(ii.getTime() + 864e5 * Ui), Wi = "; expires=" + ii.toUTCString()
          }
          Ri && (mi = "; secure");
          const Gi = ii + "=" + encodeURIComponent(JSON.stringify(ui)) + Wi + "; SameSite=Lax; path=/" + li + mi;
          return Gi.length > 3686.4 && cm.warn("cookieStore warning: large cookie, len=" + Gi.length), uU.cookie = Gi, !0
        } catch (ii) {
          return !1
        }
      },
      _remove(ii, ui) {
        if ((null == uU ? void 0 : uU.cookie) && (!ui || !kU(Cm(ii)))) try {
          vl._set(ii, "", -1, ui)
        } catch (ii) {
          return
        }
      }
    };
    let Sl = null;
    const Pl = {
        _is_supported() {
          if (!kU(Sl)) return Sl;
          let ii = !0;
          if (hU(Lu)) ii = !1;
          else try {
            const ui = "__mplssupport__";
            Pl._set(ui, "xyz"), '"xyz"' !== Pl._get(ui) && (ii = !1), Pl._remove(ui)
          } catch (Ri) {
            ii = !1
          }
          return ii || cm.error("localStorage unsupported; falling back to cookie store"), Sl = ii, ii
        },
        _error(ii) {
          cm.error("localStorage error: " + ii)
        },
        _get(ii) {
          try {
            return null == Lu ? void 0 : Lu.localStorage.getItem(ii)
          } catch (ii) {
            Pl._error(ii)
          }
          return null
        },
        _parse(ii) {
          try {
            return JSON.parse(Pl._get(ii)) || {}
          } catch (ii) {}
          return null
        },
        _set(ii, ui) {
          try {
            return null == Lu || Lu.localStorage.setItem(ii, JSON.stringify(ui)), !0
          } catch (ii) {
            Pl._error(ii)
          }
          return !1
        },
        _remove(ii) {
          try {
            null == Lu || Lu.localStorage.removeItem(ii)
          } catch (ii) {
            Pl._error(ii)
          }
        }
      },
      Dl = [Xi, li, Di, Gi, Yi, Si, vi, Ii, Qi],
      Zl = [qi, Ti, iu, uu, gu, hu, ni, su],
      Xl = ii => ii + "_cpm",
      Ql = ["__proto__", "constructor", "prototype"],
      zl = ii => {
        if (!TU(ii)) return {};
        const ui = {};
        return Object.keys(ii).forEach((Ui => {
          -1 === Ql.indexOf(Ui) && (ui[Ui] = ii[Ui])
        })), ui
      },
      Yl = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Ui = {};
        return [...Zl, ...ui].forEach((ui => {
          const ei = ii[ui];
          hU(ei) || kU(ei) || "" === ei || (Ui[ui] = ei)
        })), Ui
      },
      dl = ii => {
        let ui = 5381,
          Ui = 2166136261;
        for (let ei = 0; ii.length > ei; ei++) {
          const Ri = ii.charCodeAt(ei);
          ui = 33 * ui ^ Ri, Ui = Math.imul(Ui ^ Ri, 16777619)
        }
        return ii.length.toString(36) + "." + (ui >>> 0).toString(36) + "." + (Ui >>> 0).toString(36)
      },
      sl = (ii, ui) => ({
        p: ui,
        f: dl(JSON.stringify(ii))
      }),
      Ol = (ii, ui) => {
        if (!ui) return {
          properties: [],
          isValid: !1
        };
        try {
          const Ui = vl._parse(Xl(ii)),
            ei = (null == Ui ? void 0 : Ui.f) === dl(ui) && OU(Ui.p);
          return {
            properties: ei ? Ui.p : [],
            isValid: ei
          }
        } catch (ii) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      tl = (ii, ui) => ui + "|" + (vl._get(Xl(ii)) || ""),
      Tl = {},
      ql = {
        _is_supported: () => !0,
        _error(ii) {
          cm.error("memoryStorage error: " + ii)
        },
        _get: ii => ii in Tl ? Tl[ii] : null,
        _parse: ii => ii in Tl ? Tl[ii] : null,
        _set: (ii, ui) => (Tl[ii] = ui, !0),
        _remove(ii) {
          delete Tl[ii]
        }
      };
    let hl = null;
    const gl = {
      _is_supported() {
        if (!kU(hl)) return hl;
        if (hl = !0, hU(Lu)) hl = !1;
        else try {
          const ii = "__support__";
          gl._set(ii, "xyz"), '"xyz"' !== gl._get(ii) && (hl = !1), gl._remove(ii)
        } catch (ei) {
          hl = !1
        }
        return hl
      },
      _error(ii) {
        cm.error("sessionStorage error: ", ii)
      },
      _get(ii) {
        try {
          return null == Lu ? void 0 : Lu.sessionStorage.getItem(ii)
        } catch (ii) {
          gl._error(ii)
        }
        return null
      },
      _parse(ii) {
        try {
          return JSON.parse(gl._get(ii)) || null
        } catch (ii) {}
        return null
      },
      _set(ii, ui) {
        try {
          return null == Lu || Lu.sessionStorage.setItem(ii, JSON.stringify(ui)), !0
        } catch (ii) {
          gl._error(ii)
        }
        return !1
      },
      _remove(ii) {
        try {
          null == Lu || Lu.sessionStorage.removeItem(ii)
        } catch (ii) {
          gl._error(ii)
        }
      }
    };
    var rl = class {
      constructor(ii) {
        this._instance = ii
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
      optInOut(ii) {
        this.UUi._set(this._storageKey, ii ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.UUi._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ii,
          opt_out_capturing_cookie_prefix: ui,
          consent_persistence_name: Ui
        } = this._instance.config;
        return Ui || (ui ? ui + ii : "__ph_opt_in_out_" + ii)
      }
      get _storedConsent() {
        const ii = this.UUi._get(this._storageKey);
        return xU(ii) ? 1 : ZU(aU, ii) ? 0 : -1
      }
      get UUi() {
        const ii = this._config.opt_out_capturing_persistence_type,
          ui = "localStorage" === ii ? Pl : vl,
          Ui = ui._is_supported() ? ui : ql;
        if (!this._persistentStore || this._persistentStore !== Ui) {
          this._persistentStore = Ui;
          const ui = "localStorage" === ii ? vl : Pl;
          ui._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(xU(ui._get(this._storageKey))), ui._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == iU ? void 0 : iU.doNotTrack, null == iU ? void 0 : iU.msDoNotTrack, IU.doNotTrack, null == iU ? void 0 : iU.globalPrivacyControl].some((ii => xU(ii)))
      }
    };

    function kl(ii, ui) {
      var Ui;
      const ei = null == ii || null === (Ui = ii.config) || void 0 === Ui ? void 0 : Ui.get_current_url;
      if (!tU(ei)) return ui;
      try {
        const ii = ei(ui);
        return gU(ii) && ii ? ii : ui
      } catch (ii) {
        return cm.error("Error in get_current_url, falling back to window.location.href", ii), ui
      }
    }

    function jl(ii) {
      var ui;
      return ii instanceof Element && ("__POSTHOG_TOOLBAR__" === ii.id || !!(null === (ui = ii.closest) || void 0 === ui ? void 0 : ui.call(ii, ".toolbar-global-fade-container")))
    }

    function nl(ii) {
      return !!ii && 1 === ii.nodeType
    }

    function Vl(ii, ui) {
      return !!ii && !!ii.tagName && ii.tagName.toLowerCase() === ui.toLowerCase()
    }

    function Hl(ii) {
      return !!ii && 3 === ii.nodeType
    }

    function El(ii) {
      return !!ii && 11 === ii.nodeType && nl(ii.host)
    }

    function fl(ii) {
      return ii ? XU(ii).split(/\s+/) : []
    }

    function Nl(ii, ui) {
      const Ui = function(ii) {
        var ui;
        const Ui = null == Lu || null === (ui = Lu.location) || void 0 === ui ? void 0 : ui.href;
        return hU(Ui) ? void 0 : kl(ii, Ui)
      }(ui);
      return !!(Ui && ii && ii.some((ii => Ui.match(ii))))
    }

    function yl(ii) {
      let ui = "";
      switch (typeof ii.className) {
        case "string":
          ui = ii.className;
          break;
        case "object":
          ui = (ii.className && "baseVal" in ii.className ? ii.className.baseVal : null) || ii.getAttribute("class") || "";
          break;
        default:
          ui = ""
      }
      return fl(ui)
    }

    function Kl(ii) {
      return jU(ii) ? null : XU(ii).split(/(\s+)/).filter((ii => XG(ii))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function cl(ii) {
      let ui = "";
      return mG(ii) && !lG(ii) && ii.childNodes && ii.childNodes.length && xm(ii.childNodes, (function(ii) {
        var Ui;
        Hl(ii) && ii.textContent && (ui += null !== (Ui = Kl(ii.textContent)) && void 0 !== Ui ? Ui : "")
      })), XU(ui)
    }

    function ol(ii) {
      var ui;
      return hU(ii.target) ? ii.srcElement || null : (null === (ui = ii.target) || void 0 === ui ? void 0 : ui.shadowRoot) ? ii.composedPath()[0] || null : ii.target || null
    }
    const Fl = ["a", "button", "form", "input", "select", "textarea", "label"];

    function xl(ii, ui) {
      const Ui = ii.matches || ii.matchesSelector || ii.msMatchesSelector || ii.mozMatchesSelector || ii.webkitMatchesSelector || ii.oMatchesSelector;
      try {
        return !!Ui && Ui.call(ii, ui)
      } catch (ii) {
        return !1
      }
    }

    function al(ii, ui) {
      if (hU(ui)) return !0;
      for (const Ui of ii)
        if (ui.some((ii => xl(Ui, ii)))) return !0;
      return !1
    }

    function Al(ii) {
      const ui = ii.parentNode;
      return !(!ui || !nl(ui)) && ui
    }
    const Ml = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      bl = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Jl = [...bl, "+", "-", "\u2212", "\u2013"],
      wl = Jl.length + 10,
      Bl = ["button", "a", "input", "select", "textarea", "label"],
      pl = ["button", "link", "tab", "menuitem", "option"],
      Ll = (ii, ui) => /[a-z0-9]/i.test(ui) ? ZU(Jl, ui) ? new RegExp(`\\b${ui}\\b`).test(ii) : ii.includes(ui) : ii === ui,
      Cl = ii => ZU(Bl, ii.tagName.toLowerCase()) || ZU(pl, (ii.getAttribute("role") || "").toLowerCase());

    function iG(ii) {
      let ui = "",
        Ui = "";
      const ei = ii => {
        nl(ii) && mG(ii) && !lG(ii) && (ui += ` ${cl(ii)}`, Ui = Ui || ii.getAttribute("aria-label") || "", xm(ii.childNodes, ei))
      };
      ei(ii), ui = XU(ui.replace(/\s+/g, " "));
      const Ri = (XG(ui) ? ui : "").toLowerCase(),
        Wi = ii.getAttribute("aria-label") || (Ri ? "" : Ui);
      return {
        safeText: Ri,
        ariaLabel: XU(Wi).toLowerCase()
      }
    }
    const uG = [".ph-no-rageclick", ".ph-no-capture"],
      UG = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function eG(ii, ui) {
      if (!Lu || RG(ii)) return !1;
      let Ui, ei, Ri;
      var Wi, mi;
      if (HU(ui) ? (Ui = !!ui && uG, ei = void 0, Ri = !1) : (Ui = null !== (Wi = null == ui ? void 0 : ui.css_selector_ignorelist) && void 0 !== Wi ? Wi : uG, ei = null == ui ? void 0 : ui.content_ignorelist, Ri = null !== (mi = null == ui ? void 0 : ui.ignore_text_selection) && void 0 !== mi && mi), !1 === Ui) return !1;
      if (Ri && function(ii) {
          return !(!ii || !nl(ii)) && (!!Vl(ii, "textarea") || (Vl(ii, "input") ? ZU(UG, (ii.getAttribute("type") || "").toLowerCase()) : function(ii) {
            var ui;
            if (ii.isContentEditable) return !0;
            const Ui = null === (ui = ii.getAttribute) || void 0 === ui ? void 0 : ui.call(ii, "contenteditable");
            return "true" === Ui || "" === Ui
          }(ii)))
        }(ii)) return !1;
      const {
        targetElementList: li
      } = WG(ii, !1);
      return !(ei && function(ii, ui) {
        let Ui, {
          safeText: ei,
          ariaLabel: Ri
        } = ui;
        if (!0 === ii) Ui = bl;
        else {
          if (!OU(ii)) return !1;
          if (ii.length > wl) return cm.error(`[PostHog] content_ignorelist array cannot exceed ${wl} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Ui = ii.map((ii => ii.toLowerCase()))
        }
        return Ui.some((ii => Ll(ei, ii) || Ll(Ri, ii)))
      }(ei, function(ii, ui) {
        for (const Ui of ui)
          if (Cl(Ui)) return iG(Ui);
        for (const Ui of ui) {
          try {
            if ("pointer" !== (null == Lu ? void 0 : Lu.getComputedStyle(Ui).getPropertyValue("cursor"))) break
          } catch (ii) {
            break
          }
          const ui = iG(Ui);
          if (ui.safeText || ui.ariaLabel) return ui
        }
        return iG(ii)
      }(ii, li)) || al(li, Ui))
    }
    const RG = ii => !ii || Vl(ii, "html") || !nl(ii),
      WG = (ii, ui) => {
        if (!Lu || RG(ii)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Ui = !1;
        const ei = [ii];
        let Ri = ii;
        for (; Ri.parentNode && !Vl(Ri, "body");) {
          if (El(Ri.parentNode)) {
            ei.push(Ri.parentNode.host), Ri = Ri.parentNode.host;
            continue
          }
          const Wi = Al(Ri);
          if (!Wi) break;
          if (ui || Fl.indexOf(Wi.tagName.toLowerCase()) > -1) Ui = !0;
          else try {
            const ii = Lu.getComputedStyle(Wi);
            ii && "pointer" === ii.getPropertyValue("cursor") && (Ui = !0)
          } catch (ii) {}
          ei.push(Wi), Ri = Wi
        }
        return {
          parentIsUsefulElement: Ui,
          targetElementList: ei
        }
      };

    function mG(ii) {
      const ui = new Set;
      let Ui = 0;
      for (let Wi = ii; Wi.parentNode && !Vl(Wi, "body"); Wi = Wi.parentNode) {
        if (Ui++ >= 1e3 || ui.has(Wi)) return !1;
        ui.add(Wi);
        const ii = yl(Wi);
        if (ZU(ii, "ph-sensitive") || ZU(ii, "ph-no-capture")) return !1
      }
      if (ZU(yl(ii), "ph-include")) return !0;
      const ei = ii.type || "";
      if (gU(ei)) switch (ei.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Ri = ii.name || ii.id || "";
      return !gU(Ri) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Ri.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function lG(ii) {
      return !!(Vl(ii, "input") && !["button", "checkbox", "submit", "reset"].includes(ii.type) || Vl(ii, "select") || Vl(ii, "textarea") || "true" === ii.getAttribute("contenteditable"))
    }
    const GG = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      IG = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      vG = [16, 15, 14, 13],
      SG = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      PG = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      DG = /[0-9A-Za-z_]/;

    function ZG(ii) {
      let ui = 0,
        Ui = !1;
      for (let ei = ii.length - 1; ei >= 0; ei--) {
        let Ri = ii.charCodeAt(ei) - 48;
        Ui && (Ri *= 2, Ri > 9 && (Ri -= 9)), ui += Ri, Ui = !Ui
      }
      return ui % 10 == 0
    }

    function XG(ii) {
      let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (jU(ii)) return !1;
      if (gU(ii)) {
        if (ii = XU(ii), ui ? GG.test((ii || "").replace(/[- ]/g, "")) : function(ii) {
            let ui;
            for (IG.lastIndex = 0; ui = IG.exec(ii);) {
              const ii = ui[2];
              if (!ii) continue;
              const Ui = ii.replace(/[- ]/g, "");
              for (let ui = 0; Ui.length > ui; ui++)
                for (const ii of vG) {
                  const ei = ui + ii;
                  if (Ui.length >= ei) {
                    const ii = Ui.slice(ui, ei);
                    if (GG.test(ii) && ZG(ii)) return !0
                  }
                }
            }
            return !1
          }(ii)) return !1;
        if (ui ? SG.test(ii) : function(ii) {
            let ui;
            for (PG.lastIndex = 0; ui = PG.exec(ii);) {
              const ii = ui[1],
                Ui = ui[3];
              if (!(ii && Ui && DG.test(ii) && DG.test(Ui))) return !0
            }
            return !1
          }(ii)) return !1
      }
      return !0
    }

    function QG(ii) {
      let ui = cl(ii);
      return ui = `${ui} ${zG(ii)}`.trim(), XG(ui) ? ui : ""
    }

    function zG(ii) {
      let ui = "";
      return ii && ii.childNodes && ii.childNodes.length && xm(ii.childNodes, (function(ii) {
        var Ui;
        if (ii && "span" === (null === (Ui = ii.tagName) || void 0 === Ui ? void 0 : Ui.toLowerCase())) try {
          const Ui = cl(ii);
          ui = `${ui} ${Ui}`.trim(), ii.childNodes && ii.childNodes.length && (ui = `${ui} ${zG(ii)}`.trim())
        } catch (ii) {
          cm.error("[AutoCapture]", ii)
        }
      })), ui
    }

    function YG(ii) {
      return ii.replace(/"|\\"/g, '\\"')
    }

    function dG(ii) {
      const ui = ii.attr__class;
      if (ui) return OU(ui) ? ui : fl(ui)
    }
    const sG = om("[Dead Clicks]"),
      OG = () => !0,
      tG = ii => {
        var ui;
        const Ui = !!(null === (ui = ii.instance.persistence) || void 0 === ui ? void 0 : ui.get_property(Fi)),
          ei = ii.instance.config.capture_dead_clicks;
        return HU(ei) ? ei : !!TU(ei) || Ui
      };
    var TG = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ii, ui, Ui) {
        this.instance = ii, this.isEnabled = ui, this.onCapture = Ui, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ii) {
        if (!ii.ok) return;
        const ui = ii.config;
        "captureDeadClicks" in ui && (this.instance.persistence && this.instance.persistence.register({
          [Fi]: ui.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ii) {
        var ui, Ui, ei;
        (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.initDeadClicksAutocapture) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this.instance, "dead-clicks-autocapture", (ui => {
          ui ? sG.error("failed to load script", ui) : ii()
        }))
      }
      _start() {
        var ii;
        if (uU) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ii = IU.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.initDeadClicksAutocapture)) {
            const ii = TU(this.instance.config.capture_dead_clicks) ? sR({}, this.instance.config.capture_dead_clicks) : {};
            ii.__onCapture = this.onCapture, this.onCapture && (ii.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = IU.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ii), this._lazyLoadedDeadClicksAutocapture.start(uU), sG.info("starting...")
          }
        } else sG.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, sG.info("stopping..."))
      }
    };
    const qG = om("[SegmentIntegration]");

    function hG(ii, ui) {
      let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const ei = ii.config.segment;
      if (!ei) return ui();
      const {
        analytics: Ri,
        filterProperties: Wi
      } = (ii => tU(ii.register))(mi = ei) ? {
        analytics: mi
      } : mi;
      var mi;
      ! function(ii, ui, Ui, ei) {
        const Ri = ui => {
            const Ri = () => ui.anonymousId() || Wl();
            ii.config.get_device_id = Ri, ei && ui.id() && (ii.register({
              distinct_id: ui.id(),
              $device_id: Ri()
            }), ii.persistence.set_property(su, Au)), Ui(ei ? void 0 : ui.anonymousId() || void 0)
          },
          Wi = ui.user();
        "then" in Wi && tU(Wi.then) ? Wi.then(Ri) : Ri(Wi)
      }(ii, Ri, (Ui => {
        Ri.register(function(ii, ui) {
          let {
            filterProperties: Ui
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || qG.warn("This browser does not have Promise support, and can not use the segment integration");
          const ei = (ei, Ri) => {
            if (!Ri) return ei;
            const Wi = !!ui && ei.event.anonymousId === ui && !ei.event.userId;
            Wi || ei.event.userId || ei.event.anonymousId === ii.get_distinct_id() || (qG.info("No userId set, resetting PostHog"), ii.reset()), Wi || (ui = void 0), ei.event.userId && ei.event.userId !== ii.get_distinct_id() && (qG.info("UserId set, identifying with PostHog"), ii.identify(ei.event.userId));
            let mi = ii.calculateEventProperties(Ri, ei.event.properties);
            if (!jU(Ui)) {
              const ii = ei.event.properties || {},
                ui = {};
              for (const Ui of Object.keys(mi)) dU.call(ii, Ui) || (ui[Ui] = mi[Ui]);
              const Ri = ((ii, ui) => {
                const Ui = OU(ii) ? ii : [ii];
                let ei = sR({}, ui);
                for (const Ri of Ui) try {
                  if (ei = Ri(ei), jU(ei)) return null
                } catch (ii) {
                  return qG.error("Error in Segment filterProperties:", ii), null
                }
                return ei
              })(Ui, ui);
              if (jU(Ri)) return ei;
              mi = Ri
            }
            return ei.event.properties = Object.assign({}, mi, ei.event.properties), ei
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ii => ei(ii, ii.event.event),
            page: ii => ei(ii, Ju),
            identify: ii => ei(ii, Bu),
            screen: ii => ei(ii, "$screen")
          }
        }(ii, Ui, {
          filterProperties: Wi
        })).then((() => {
          ui()
        }), (ii => {
          qG.error("Failed to register the Segment integration", ii), ui()
        }))
      }), Ui)
    }
    const gG = "posthog-js";

    function rG(ii) {
      let {
        organization: ui,
        projectId: Ui,
        prefix: ei,
        severityAllowList: Ri = ["error"],
        sendExceptionsToPostHog: Wi = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return mi => {
        var li, Gi, Ii, vi, Si;
        if ("*" !== Ri && !Ri.includes(mi.level) || !ii.__loaded) return mi;
        mi.tags || (mi.tags = {});
        const Pi = ii.requestRouter.endpointFor("ui", `/project/${ii.config.token}/person/${ii.get_distinct_id()}`);
        mi.tags["PostHog Person URL"] = Pi, ii.sessionRecordingStarted() && (mi.tags["PostHog Recording URL"] = ii.get_session_replay_url({
          withTimestamp: !0
        }));
        const Di = (null === (li = mi.exception) || void 0 === li ? void 0 : li.values) || [],
          Zi = Di.map((ii => sR(sR({}, ii), {}, {
            stacktrace: ii.stacktrace ? sR(sR({}, ii.stacktrace), {}, {
              type: "raw",
              frames: (ii.stacktrace.frames || []).map((ii => sR(sR({}, ii), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Xi = {
            $exception_message: (null === (Gi = Di[0]) || void 0 === Gi ? void 0 : Gi.value) || mi.message,
            $exception_type: null === (Ii = Di[0]) || void 0 === Ii ? void 0 : Ii.type,
            $exception_level: mi.level,
            $exception_list: Zi,
            $sentry_event_id: mi.event_id,
            $sentry_exception: mi.exception,
            $sentry_exception_message: (null === (vi = Di[0]) || void 0 === vi ? void 0 : vi.value) || mi.message,
            $sentry_exception_type: null === (Si = Di[0]) || void 0 === Si ? void 0 : Si.type,
            $sentry_tags: mi.tags
          };
        var Qi;
        return ui && Ui && (Xi.$sentry_url = (ei || "https://sentry.io/organizations/") + ui + "/issues/?project=" + Ui + "&query=" + mi.event_id), Wi && (null === (Qi = ii.exceptions) || void 0 === Qi || Qi.sendExceptionEvent(Xi)), mi
      }
    }
    var kG = class {
        constructor(ii, ui, Ui, ei, Ri, Wi) {
          this.name = gG, this.setupOnce = function(mi) {
            mi(rG(ii, {
              organization: ui,
              projectId: Ui,
              prefix: ei,
              severityAllowList: Ri,
              sendExceptionsToPostHog: null == Wi || Wi
            }))
          }
        }
      },
      jG = class {
        constructor(ii) {
          this._onSessionIdChange = (ii, ui, Ui) => {
            Ui && (Ui.noSessionId || Ui.activityTimeout || Ui.sessionPastMaximumLength || Ui.crossTabAdoption) && (cm.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ii,
              changeReason: Ui
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = ii, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var ii;
          this._unsubscribeSessionId = null === (ii = this._instance.sessionManager) || void 0 === ii ? void 0 : ii.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var ii;
          null === (ii = this._unsubscribeSessionId) || void 0 === ii || ii.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(ii, ui) {
          var Ui;
          const ei = this._previousPageViewProperties(ii, ui);
          return this._currentPageview = {
            pathname: null !== (Ui = null == Lu ? void 0 : Lu.location.pathname) && void 0 !== Ui ? Ui : "",
            pageViewId: ui,
            timestamp: ii
          }, this._instance.scrollManager.resetContext(), ei
        }
        doPageLeave(ii) {
          var ui;
          return this._previousPageViewProperties(ii, null === (ui = this._currentPageview) || void 0 === ui ? void 0 : ui.pageViewId)
        }
        doEvent() {
          var ii;
          return {
            $pageview_id: null === (ii = this._currentPageview) || void 0 === ii ? void 0 : ii.pageViewId
          }
        }
        _previousPageViewProperties(ii, ui) {
          const Ui = this._currentPageview;
          if (!Ui) return {
            $pageview_id: ui
          };
          let ei = {
            $pageview_id: ui,
            $prev_pageview_id: Ui.pageViewId
          };
          const Ri = this._instance.scrollManager.getContext();
          if (Ri && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ii,
              lastScrollY: ui,
              maxScrollY: Ui,
              maxContentHeight: Wi,
              lastContentY: mi,
              maxContentY: li
            } = Ri;
            if (!(hU(ii) || hU(ui) || hU(Ui) || hU(Wi) || hU(mi) || hU(li))) {
              ii = Math.ceil(ii), ui = Math.ceil(ui), Ui = Math.ceil(Ui), Wi = Math.ceil(Wi), mi = Math.ceil(mi), li = Math.ceil(li);
              const Ri = ii > 1 ? BU(ui / ii, 0, 1, cm) : 1,
                Gi = ii > 1 ? BU(Ui / ii, 0, 1, cm) : 1,
                Ii = Wi > 1 ? BU(mi / Wi, 0, 1, cm) : 1,
                vi = Wi > 1 ? BU(li / Wi, 0, 1, cm) : 1;
              ei = am(ei, {
                $prev_pageview_last_scroll: ui,
                $prev_pageview_last_scroll_percentage: Ri,
                $prev_pageview_max_scroll: Ui,
                $prev_pageview_max_scroll_percentage: Gi,
                $prev_pageview_last_content: mi,
                $prev_pageview_last_content_percentage: Ii,
                $prev_pageview_max_content: li,
                $prev_pageview_max_content_percentage: vi
              })
            }
          }
          return Ui.pathname && (ei.$prev_pageview_pathname = Ui.pathname), Ui.timestamp && (ei.$prev_pageview_duration = (ii.getTime() - Ui.timestamp.getTime()) / 1e3), ei
        }
      };
    const nG = ["flags", "surveys"],
      VG = {
        [ti]: {
          exposure: "hidden"
        },
        [ri]: {
          exposure: "hidden"
        },
        [ki]: {
          exposure: "hidden"
        },
        [Ei]: {
          exposure: "hidden"
        },
        [ni]: {
          exposure: "hidden"
        },
        [Hi]: {
          exposure: "hidden"
        },
        [fi]: {
          exposure: "event"
        },
        [Ni]: {
          exposure: "hidden"
        },
        [ai]: {
          exposure: "hidden"
        },
        [yi]: {
          exposure: "event"
        },
        [Ki]: {
          exposure: "hidden"
        },
        [ci]: {
          exposure: "event"
        },
        [oi]: {
          exposure: "event"
        },
        [Fi]: {
          exposure: "event"
        },
        [xi]: {
          exposure: "hidden"
        },
        [Ai]: {
          exposure: "event"
        },
        [Mi]: {
          exposure: "hidden"
        },
        [bi]: {
          exposure: "hidden"
        },
        [iu]: {
          exposure: "hidden"
        },
        [uu]: {
          exposure: "event"
        },
        [Ji]: {
          exposure: "event",
          shouldSkipFromEventProperties: ii => kU(ii)
        },
        [Uu]: {
          exposure: "event"
        },
        [eu]: {
          exposure: "event"
        },
        [Ru]: {
          exposure: "event"
        },
        [Wu]: {
          exposure: "event"
        },
        [mu]: {
          exposure: "hidden"
        },
        [Di]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [li]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [mi]: {
          exposure: "hidden"
        },
        [Gi]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Yi]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Si]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Pi]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [di]: {
          exposure: "hidden"
        },
        [si]: {
          exposure: "hidden"
        },
        [Xi]: {
          exposure: "hidden"
        },
        [Zi]: {
          exposure: "hidden"
        },
        [Gu]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Iu]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [vu]: {
          exposure: "event"
        },
        [Su]: {
          exposure: "hidden"
        },
        [Pu]: {
          exposure: "hidden"
        },
        [Du]: {
          exposure: "hidden"
        },
        [Zu]: {
          exposure: "hidden"
        },
        [Xu]: {
          exposure: "hidden"
        },
        [Qu]: {
          exposure: "event"
        },
        [zu]: {
          exposure: "event"
        },
        [Yu]: {
          exposure: "event"
        },
        [du]: {
          exposure: "event"
        },
        [Qi]: {
          exposure: "hidden"
        },
        [zi]: {
          exposure: "hidden"
        },
        [lu]: {
          exposure: "event"
        },
        [Ii]: {
          exposure: "hidden"
        },
        [vi]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [su]: {
          exposure: "hidden"
        },
        [Ou]: {
          exposure: "hidden"
        },
        [tu]: {
          exposure: "hidden"
        },
        [Tu]: {
          exposure: "hidden"
        },
        [qu]: {
          exposure: "hidden"
        },
        [hu]: {
          exposure: "hidden"
        },
        [gu]: {
          exposure: "hidden"
        },
        [wi]: {
          exposure: "event"
        },
        [Bi]: {
          exposure: "event"
        },
        [Li]: {
          exposure: "event"
        },
        [Ci]: {
          exposure: "event"
        },
        [ju]: {
          exposure: "event"
        },
        [nu]: {
          exposure: "event"
        },
        [Vu]: {
          exposure: "hidden"
        },
        [Hu]: {
          exposure: "hidden"
        },
        [Eu]: {
          exposure: "hidden"
        },
        [fu]: {
          exposure: "hidden"
        },
        [Nu]: {
          exposure: "hidden"
        },
        [yu]: {
          exposure: "hidden"
        },
        [Ku]: {
          exposure: "hidden"
        },
        [cu]: {
          exposure: "hidden"
        },
        [ou]: {
          exposure: "hidden"
        },
        [Fu]: {
          exposure: "event"
        }
      },
      HG = [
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
      EG = ii => {
        const ui = VG[ii];
        if (ui) return ui;
        for (const [Ui, ei] of HG)
          if (0 === ii.indexOf(Ui)) return ei
      };

    function fG() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (ei) {
        return
      }
    }
    const NG = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (ei) {
          return !1
        }
      },
      yG = (ii, ui) => ii >= ui && NG(),
      KG = (ii, ui, Ui, ei) => {
        if (0 === ii) {
          if (NG()) {
            const ii = ui + 1;
            return ii === Ui && ei(), ii
          }
          return ui
        }
        return 0
      },
      cG = (ii, ui) => {
        try {
          let Ui;
          return JSON.stringify(ii, ((ii, ui) => {
            var ei;
            return KU(ui) ? (null !== (ei = Ui) && void 0 !== ei || (Ui = new WeakMap), Ui.has(ui) || Ui.set(ui, Jm(ui)), Ui.get(ui)) : "bigint" == typeof ui ? ui.toString() : ui
          }), ui)
        } catch (ui) {
          return zU(ii)
        }
      },
      oG = ii => {
        const ui = null == uU ? void 0 : uU.createElement("a");
        return hU(ui) ? null : (ui.href = ii, ui)
      },
      FG = function(ii, ui) {
        const Ui = ((ii.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let ei;
        for (let Ri = 0; Ui.length > Ri; Ri++) {
          const ii = Ui[Ri].split("=");
          if (ii[0] === ui) {
            ei = ii;
            break
          }
        }
        if (!OU(ei) || 2 > ei.length) return "";
        {
          let ii = ei[1];
          try {
            ii = decodeURIComponent(ii)
          } catch (ui) {
            cm.error("Skipping decoding for malformed query param: " + ii)
          }
          return ii.replace(/\+/g, " ")
        }
      },
      xG = function(ii, ui, Ui) {
        if (!ii || !ui || !ui.length) return ii;
        const ei = ii.split("#"),
          Ri = ei[1],
          Wi = (ei[0] || "").split("?"),
          mi = Wi[1],
          li = Wi[0],
          Gi = (mi || "").split("&"),
          Ii = [];
        for (let Si = 0; Gi.length > Si; Si++) {
          const ii = Gi[Si].split("=");
          OU(ii) && (ui.includes(ii[0]) ? Ii.push(ii[0] + "=" + Ui) : Ii.push(Gi[Si]))
        }
        let vi = li;
        return null != mi && (vi += "?" + Ii.join("&")), null != Ri && (vi += "#" + Ri), vi
      },
      aG = function(ii, ui) {
        const Ui = ii.match(new RegExp(ui + "=([^&]*)"));
        return Ui ? Ui[1] : null
      },
      AG = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      MG = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...AG],
      bG = "<masked>",
      JG = ["li_fat_id"];

    function wG(ii, ui, Ui) {
      if (!uU) return {};
      const ei = ui ? [...AG, ...Ui || []] : [],
        Ri = BG(xG(uU.URL, ei, bG), ii),
        Wi = function() {
          const ii = {};
          return xm(JG, (function(ui) {
            const Ui = Cm(ui);
            ii[ui] = Ui || null
          })), ii
        }();
      return am(Wi, Ri)
    }

    function BG(ii, ui) {
      const Ui = MG.concat(ui || []),
        ei = {};
      return xm(Ui, (function(ui) {
        const Ui = FG(ii, ui);
        ei[ui] = Ui || null
      })), ei
    }

    function pG(ii) {
      const ui = function(ii) {
          return ii ? 0 === ii.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ii.search("https?://(.*)bing.com") ? "bing" : 0 === ii.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ii.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ii),
        Ui = "yahoo" != ui ? "q" : "p",
        ei = {};
      if (!kU(ui)) {
        ei.$search_engine = ui;
        const ii = uU ? FG(uU.referrer, Ui) : "";
        ii.length && (ei.ph_keyword = ii)
      }
      return ei
    }

    function LG() {
      return navigator.language || navigator.userLanguage
    }

    function CG() {
      const ii = LG();
      return "string" == typeof ii ? ii.split("-")[0] : void 0
    }
    const iI = "$direct";

    function uI() {
      return (null == uU ? void 0 : uU.referrer) || iI
    }

    function UI(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ei = ii ? [...AG, ...ui || []] : [],
        Ri = Ui ? PR(null == UU ? void 0 : UU.href) : null == UU ? void 0 : UU.href,
        Wi = null == Ri ? void 0 : Ri.substring(0, 1e3);
      return {
        r: uI().substring(0, 1e3),
        u: Wi ? xG(Wi, ei, bG) : void 0
      }
    }

    function eI(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Ui;
      const {
        r: ei,
        u: Ri
      } = ii, Wi = ui ? PR(Ri) : Ri, mi = {
        $referrer: ei,
        $referring_domain: null == ei ? void 0 : ei == iI ? iI : null === (Ui = oG(ei)) || void 0 === Ui ? void 0 : Ui.host
      };
      if (Wi) {
        mi.$current_url = Wi;
        const ii = oG(Wi);
        mi.$host = null == ii ? void 0 : ii.host, mi.$pathname = null == ii ? void 0 : ii.pathname;
        const ui = BG(Wi);
        am(mi, ui)
      }
      if (ei) {
        const ii = pG(ei);
        am(mi, ii)
      }
      return mi
    }

    function RI() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (ei) {
        return
      }
    }
    const WI = {
        flags: vi,
        surveys: Iu
      },
      mI = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      lI = ii => `${ii}_cookie_identity_change_pending`,
      GI = ii => {
        let ui = "",
          Ui = 0;
        for (const ei of ii) {
          const ii = encodeURIComponent(JSON.stringify(ei).slice(1, -1)).length;
          if (Ui + ii > 1e3) break;
          ui += ei, Ui += ii
        }
        return ui
      },
      II = "main",
      vI = [Di, li, Gi, Yi, Si, vi, Pi, Xi],
      SI = ii => -1 !== vI.indexOf(ii),
      PI = [ni, Hi],
      DI = ii => -1 !== PI.indexOf(ii),
      ZI = (ii, ui) => {
        try {
          return JSON.stringify(ii) === JSON.stringify(ui)
        } catch (Wi) {
          return ii === ui
        }
      },
      XI = ii => {
        if (!ii) return {};
        const ui = JSON.parse(ii);
        return TU(ui) ? ui : {}
      },
      QI = (ii, ui) => {
        xm(ii, ((Ui, ei) => {
          const Ri = EG(ei);
          Ri && "event" !== Ri.exposure || {}.hasOwnProperty.call(ui, ei) || delete ii[ei]
        }))
      };
    var zI = class {
      constructor(ii, ui) {
        let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ii.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ii, this._ownsSplitStorage = Ui, this.props = {}, this._campaign_params_url = void 0, this._name = (ii => {
            let ui = "";
            return ii.token && (ui = ii.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ii.persistence_name ? "ph_" + ii.persistence_name : "ph_" + ui + "_posthog"
          })(ii), this._disabled = ii.disable_persistence || !!ui, this.UUi = this._buildStorage(ii), this._splitStorage = this._resolveSplitStorage(ii), this.load(ei), this._markLoadedCrossTabFeatureFlagChangesPending(), ii.debug && cm.info("Persistence loaded", ii.persistence, sR({}, this.props)), this.update_config(ii, ii, ui), this.save(), Lu) {
          const ii = () => this.flush();
          pm(Lu, "beforeunload", ii, {
            capture: !1
          }), pm(Lu, "pagehide", ii, {
            capture: !1
          }), this._onStorage = ii => {
            if (this._splitStorageEligible && (!ii.storageArea || ii.storageArea === (null == Lu ? void 0 : Lu.localStorage)) && ii.key)
              if (ii.key !== this._name) {
                if (this._splitStorage) {
                  const ui = nG.find((ui => ii.key === this._groupEntryName(ui)));
                  ui && this._syncCrossTabFeatureFlagProperties(ii.key, ui)
                }
              } else this._syncCrossTabFeatureFlagProperties(ii.key, II)
          }, pm(Lu, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ii) {
        Object.entries(ii).forEach((ii => {
          let [ui, Ui] = ii;
          const ei = this._pendingCrossTabFeatureFlagChanges.get(ui);
          if (!SI(ui) || !0 === ei) return;
          if (!0 === Ui) return void this._setCrossTabFeatureFlagChangesPending(ui, !0);
          const Ri = new Set(ei || []);
          Ui.forEach((ii => Ri.add(ii))), Ri.size && this._setCrossTabFeatureFlagChangesPending(ui, Ri)
        }))
      }
      onCrossTabFeatureFlagChange(ii) {
        return this._crossTabFeatureFlagHandlers.add(ii), () => this._crossTabFeatureFlagHandlers.delete(ii)
      }
      destroy() {
        this._onStorage && Lu && (Lu.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ii, ui) {
        let Ui, ei, Ri = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (ei = Pl._get(ii), kU(ei)) {
            const ii = this._slotWriteState(ui);
            return ii.storageValue = null, ui !== II && (ii.persisted = !1), !1
          }
          Ui = XI(ei)
        } catch (ii) {
          return !1
        }
        const Wi = ui === II ? Ui : Pl._parse(this._name);
        if (Wi && this._hasCrossTabFeatureFlagIdentityMismatch(Wi)) return !1;
        const mi = this._mergeCrossTabFeatureFlagProperties(Ui, ui, Ri);
        return ui === II && this._splitStorage && !ZI(this._partitionProps().main, Ui) || this._rememberCrossTabStorageFingerprint(Ui, ui, !0, ei), mi
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ii) {
        const ui = this.props[Ti],
          Ui = ii[Ti];
        return !hU(ui) && !hU(Ui) && ui !== Ui
      }
      _rememberCrossTabStorageFingerprint(ii, ui, Ui, ei) {
        const Ri = this._slotWriteState(ui);
        Ri.storageValue = ei, ui !== II && (Ri.persisted = Ui);
        try {
          Ri.fingerprint = this._entryFingerprint(ii, ui)
        } catch (ii) {
          Ri.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ii, ui, Ui) {
        let ei = !1;
        return vI.forEach((Ui => {
          var Ri;
          const Wi = null === (Ri = EG(Ui)) || void 0 === Ri ? void 0 : Ri.storageGroup;
          if (ui === II && this._splitStorage && Wi || ui !== II && Wi !== ui) return;
          const mi = Ui in ii,
            li = this._mergePendingCrossTabFeatureFlagChanges(Ui, mi ? ii[Ui] : void 0),
            Gi = this._pendingCrossTabFeatureFlagChanges.has(Ui) ? Ui in this.props : mi;
          Gi === Ui in this.props && ZI(li, this.props[Ui]) || (Gi ? this._setProp(Ui, li, !1) : this._deleteProp(Ui, !1), ei = !0)
        })), ei && Ui && this._crossTabFeatureFlagHandlers.forEach((ii => ii())), ei
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ii = Pl._get(this._name),
            ui = this._slotWriteState(II);
          let Ui, ei = !1,
            Ri = !1;
          if (ii !== ui.storageValue)
            if (kU(ii)) ui.storageValue = null;
            else {
              if (Ui = XI(ii), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Ui), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Ri = this._mergeCrossTabFeatureFlagProperties(Ui, II, !1), !this._splitStorage || ZI(this._partitionProps().main, Ui) ? this._rememberCrossTabStorageFingerprint(Ui, II, !0, ii) : ui.storageValue = ii, ei = !0
            } return this._splitStorage && nG.forEach((ii => {
            const ui = Pl._get(this._groupEntryName(ii)),
              Wi = this._slotWriteState(ii),
              mi = Ui || {},
              li = ei && vI.some((ui => {
                var Ui;
                return (null === (Ui = EG(ui)) || void 0 === Ui ? void 0 : Ui.storageGroup) === ii && ui in mi
              }));
            if (ui === Wi.storageValue && !li) return;
            if (kU(ui)) return Wi.storageValue = null, Wi.persisted = !1, void(li && (Ri = this._mergeCrossTabFeatureFlagProperties(mi, ii, !1) || Ri));
            const Gi = XI(ui);
            Ri = this._mergeCrossTabFeatureFlagProperties(Gi, ii, !1) || Ri, this._rememberCrossTabStorageFingerprint(Gi, ii, !0, ui)
          })), Ri
        } catch (ei) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ii, ui) {
        this._pendingCrossTabFeatureFlagChanges.set(ii, ui);
        const Ui = EG(ii);
        (null == Ui ? void 0 : Ui.volatile) || (this._slotWriteState((this._splitStorage ? null == Ui ? void 0 : Ui.storageGroup : void 0) || II).fingerprint = void 0, this._markGroupDirty(ii))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        vI.forEach((ii => this._pendingCrossTabFeatureFlagChanges.set(ii, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ii = Pl._get(this._name),
            ui = XI(ii);
          this._slotWriteState(II).storageValue = ii, vI.forEach((ii => {
            var Ui;
            const ei = this._splitStorage ? null === (Ui = EG(ii)) || void 0 === Ui ? void 0 : Ui.storageGroup : void 0,
              Ri = ei ? Pl._get(this._groupEntryName(ei)) : null;
            if (ei) {
              const ii = this._slotWriteState(ei);
              ii.storageValue = Ri, ii.persisted = !kU(Ri)
            }
            const Wi = ei && !kU(Ri) ? XI(Ri) : ui;
            ii in this.props ? this._markPendingCrossTabFeatureFlagChanges(ii, Wi[ii], this.props[ii]) : ii in Wi && this._setCrossTabFeatureFlagChangesPending(ii, !0)
          }))
        } catch (ei) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ii, ui) {
        const Ui = this._pendingCrossTabFeatureFlagChanges.get(ii);
        if (!Ui) return ui;
        if (!0 === Ui) return this.props[ii];
        if ("$active_feature_flags" === ii) {
          const ei = new Set(OU(ui) ? ui : []),
            Ri = new Set(OU(this.props[ii]) ? this.props[ii] : []);
          return Ui.forEach((ii => Ri.has(ii) ? ei.add(ii) : ei.delete(ii))), Array.from(ei)
        }
        const ei = TU(ui) ? sR({}, ui) : {},
          Ri = TU(this.props[ii]) ? this.props[ii] : {};
        return Ui.forEach((ii => {
          ii in Ri ? ei[ii] = Ri[ii] : delete ei[ii]
        })), ei
      }
      _markPendingCrossTabFeatureFlagChanges(ii, ui, Ui) {
        if (!SI(ii)) return;
        const ei = this._pendingCrossTabFeatureFlagChanges.get(ii);
        if (!0 === ei) return;
        let Ri = ui;
        if (this._splitStorageEligible) try {
          var Wi;
          const ui = this._splitStorage ? null === (Wi = EG(ii)) || void 0 === Wi ? void 0 : Wi.storageGroup : void 0,
            Ui = ui ? this._groupEntryName(ui) : this._name;
          Ri = XI(Pl._get(Ui))[ii]
        } catch (ii) {}
        const mi = new Set(ei || []);
        if ("$active_feature_flags" === ii) {
          if (!hU(ui) && !OU(ui) || !hU(Ri) && !OU(Ri) || !OU(Ui)) return void this._setCrossTabFeatureFlagChangesPending(ii, !0);
          const ei = new Set(ui || []),
            Wi = new Set(Ri || []),
            li = new Set(Ui);
          new Set([...ei, ...li]).forEach((ii => {
            ei.has(ii) !== li.has(ii) && mi.add(ii)
          })), mi.forEach((ii => {
            Wi.has(ii) === li.has(ii) && mi.delete(ii)
          }))
        } else {
          if (!TU(Ui)) return void(ZI(Ri, Ui) ? this._pendingCrossTabFeatureFlagChanges.delete(ii) : this._setCrossTabFeatureFlagChangesPending(ii, !0));
          {
            if (!hU(ui) && !TU(ui) || hU(ui) && qU(Ui) && hU(Ri)) return void this._setCrossTabFeatureFlagChangesPending(ii, !0);
            const ei = TU(ui) ? ui : {},
              Wi = TU(Ri) ? Ri : {};
            new Set([...Object.keys(ei), ...Object.keys(Ui)]).forEach((ii => {
              ii in ei == ii in Ui && ZI(ei[ii], Ui[ii]) || mi.add(ii)
            })), mi.forEach((ii => {
              ii in Wi == ii in Ui && ZI(Wi[ii], Ui[ii]) && mi.delete(ii)
            }))
          }
        }
        mi.size ? this._setCrossTabFeatureFlagChangesPending(ii, mi) : this._pendingCrossTabFeatureFlagChanges.delete(ii)
      }
      _saveDebounceMs() {
        var ii;
        const ui = null === (ii = this._config) || void 0 === ii ? void 0 : ii.persistence_save_debounce_ms;
        return nU(ui) && ui > 0 ? ui : 0
      }
      _rememberCurrentCookieProperties(ii) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ii) try {
            const ui = Yl(ii, this._config.cookie_persisted_properties || []),
              Ui = sl(ui, this._config.cookie_persisted_properties || []),
              ei = JSON.stringify(ui) + "|" + JSON.stringify(Ui),
              Ri = vl._get(this._name) || void 0;
            Ri && tl(this._name, Ri) === ei && (this._lastSeenCookiePropertiesFingerprint = ei, this._lastSeenMainCookieValue = Ri)
          } catch (ii) {} else try {
            const ii = vl._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ii ? tl(this._name, ii) : void 0, this._lastSeenMainCookieValue = ii
          } catch (ii) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ii) {
        let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Ui || this._cookieSyncSuppressed || !ii.cookieWinsOnConflict || "localstorage+cookie" !== ii.persistence.toLowerCase()) return !1;
        try {
          ui = vl._get(this._name) || void 0
        } catch (ii) {}
        if (!ui || ui === this._lastSeenMainCookieValue) return !1;
        const ei = tl(this._name, ui);
        let Ri;
        try {
          Ri = zl(JSON.parse(ui))
        } catch (ii) {
          return !1
        }
        if ((vl._get(this._name) || void 0) !== ui) return !1;
        this._lastSeenCookiePropertiesFingerprint = ei, this._lastSeenMainCookieValue = ui;
        const Wi = Ol(this._name, ui),
          mi = [...Zl, ...Wi.properties],
          Pi = {};
        if (Object.keys(Ri).forEach((ii => {
            const ui = Ri[ii];
            (hU(ui) || kU(ui) || "" === ui || "$user_state" === ii && "anonymous" !== ui && "identified" !== ui) && (Pi[ii] = !0, delete Ri[ii])
          })), qU(Ri)) return !1;
        const zi = "distinct_id" in Ri || "anonymous" === Ri.$user_state || "identified" === Ri.$user_state,
          di = this.props,
          si = di[Ti],
          Oi = di[su],
          ti = am({}, di);
        [...Zl, ...ii.cookie_persisted_properties || []].forEach((ii => {
          if (-1 !== mi.indexOf(ii) && !(ii in Ri) && !Pi[ii] && (zi || "distinct_id" !== ii && "$user_state" !== ii)) {
            const ui = ti[ii];
            (Wi.isValid || -1 === Zl.indexOf(ii) || !1 !== ui && 0 !== ui) && delete ti[ii]
          }
        })), this.props = am(ti, Ri), vI.forEach((ii => {
          const ui = ii in this.props;
          ii in di === ui && ZI(di[ii], this.props[ii]) || (ui ? this._markPendingCrossTabFeatureFlagChanges(ii, di[ii], this.props[ii]) : this._setCrossTabFeatureFlagChangesPending(ii, !0))
        })), !zi || "$user_state" in Ri || "$user_state" in this.props || this._setProp(su, au);
        const qi = this.props[Ti],
          gi = this.props[su];
        return !zi || qi === si && gi === Oi || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, gl._set(lI(this._name), !0), this._deleteProp(Xi), this._deleteProp(li), this._deleteProp(Di), this._deleteProp(Gi), this._deleteProp(Yi), this._deleteProp(Si), this._deleteProp(vi), this._deleteProp(Ii), this._deleteProp(Qi), "anonymous" !== gi || "identified" !== Oi && "anonymous" !== Ri.$user_state && (hU(si) || qi === si) || (QI(this.props, Ri), this._deleteProp(Zi)), "identified" === gi ? this.props.$user_id = qi : delete this.props.$user_id, this._deleteProp(ri)), !0
      }
      consumeCookieIdentityChange() {
        const ii = lI(this._name),
          ui = this._cookieIdentityChangePending || !!gl._get(ii);
        return this._cookieIdentityChangePending = !1, ui && gl._remove(ii), ui
      }
      _beginCookieSyncSuppression() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ii || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[II], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ii ? this._publishSuppressedCookieSnapshot() : hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ii) {
        -1 === mI.indexOf(ii.persistence.toLowerCase()) && (cm.critical("Unknown persistence type " + ii.persistence + "; falling back to localStorage+cookie"), ii.persistence = "localStorage+cookie");
        const ui = function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const ei = [...Zl, ...ii];
          return sR(sR({}, Pl), {}, {
            _parse(ii) {
              try {
                let Wi, mi = {};
                try {
                  Wi = vl._get(ii) || void 0, mi = Wi ? zl(JSON.parse(Wi)) : {}
                } catch (ii) {}
                const li = JSON.parse(Pl._get(ii) || "{}");
                let Gi;
                if (ui) {
                  const ui = Ol(ii, Wi),
                    Ui = [...Zl, ...ui.properties],
                    Ii = {};
                  Object.keys(mi).forEach((ii => {
                    const ui = mi[ii];
                    kU(ui) || "" === ui || "$user_state" === ii && "anonymous" !== ui && "identified" !== ui || (Ii[ii] = ui)
                  }));
                  const vi = "distinct_id" in Ii || "anonymous" === Ii.$user_state || "identified" === Ii.$user_state;
                  if (Object.keys(Ii).length > 0) {
                    var Ri;
                    const ii = li[Ti],
                      Wi = null !== (Ri = li.$user_state) && void 0 !== Ri ? Ri : au;
                    ei.forEach((ii => {
                      if (-1 !== Ui.indexOf(ii) && !(ii in mi) && (vi || "distinct_id" !== ii && "$user_state" !== ii)) {
                        const Ui = li[ii];
                        (ui.isValid || -1 === Zl.indexOf(ii) || !1 !== Ui && 0 !== Ui) && delete li[ii]
                      }
                    })), !vi || "$user_state" in mi || "$user_state" in li || (li[su] = au), !vi || ("distinct_id" in Ii ? Ii[Ti] : li[Ti]) === ii && ("$user_state" in Ii ? Ii[su] : li[su]) === Wi || (Dl.forEach((ii => delete li[ii])), "identified" === Ii.$user_state && "distinct_id" in Ii ? li.$user_id = Ii[Ti] : delete li.$user_id, "identified" !== Ii.$user_state && (delete li[lu], delete li[Zi]), delete li.__alias)
                  }
                  Gi = am(li, Ii)
                } else Gi = am(mi, li);
                return Ui() || Pl._set(ii, Gi), Gi
              } catch (ii) {}
              return null
            },
            _set(Ui, ei, Ri, Wi, mi, li) {
              const Gi = Pl._set(Ui, ei, void 0, void 0, li);
              try {
                const Ii = Yl(ei, ii);
                if (Object.keys(Ii).length) {
                  if (ui) {
                    const ui = Xl(Ui),
                      vi = sl(Ii, ii);
                    if (vl._set(ui, vi, Ri, Wi, mi, li), vl._get(ui) !== JSON.stringify(vi)) {
                      vl._remove(ui, Wi);
                      const ii = Yl(ei);
                      return vl._set(Ui, ii, Ri, Wi, mi, li), Gi
                    }
                  }
                  vl._set(Ui, Ii, Ri, Wi, mi, li)
                }
              } catch (ii) {
                Pl._error(ii)
              }
              return Gi
            },
            _remove(ii, ui) {
              try {
                null == Lu || Lu.localStorage.removeItem(ii), vl._remove(ii, ui), vl._remove(Xl(ii), ui)
              } catch (ii) {
                Pl._error(ii)
              }
            }
          })
        }(ii.cookie_persisted_properties || [], ii.cookieWinsOnConflict, (() => !!this._disabled));
        let Ui, ei = !1,
          Ri = !1;
        const Wi = ii.persistence.toLowerCase();
        return "localstorage" === Wi && Pl._is_supported() ? (Ui = Pl, Ri = !0) : "localstorage+cookie" === Wi && ui._is_supported() ? (Ui = ui, Ri = !0, ei = !0) : "sessionstorage" === Wi && gl._is_supported() ? Ui = gl : "memory" === Wi ? Ui = ql : "cookie" === Wi && vl._is_supported() ? (Ui = vl, ei = !0) : ui._is_supported() ? (Ui = ui, Ri = !0, ei = !0) : vl._is_supported() ? (Ui = vl, ei = !0) : Ui = ql, this._splitStorageEligible = Ri, this._storesIdentityInCookie = ei, Ui
      }
      _groupEntryName(ii) {
        return `${this._name}__${ii}`
      }
      _resolveSplitStorage(ii) {
        return this._splitStorageEligible && !!ii.split_storage
      }
      properties() {
        const ii = {};
        return xm(this.props, ((ui, Ui) => {
          const ei = EG(Ui);
          if (!ei || "event" === ei.exposure) {
            var Ri;
            if (null == ei || null === (Ri = ei.shouldSkipFromEventProperties) || void 0 === Ri ? void 0 : Ri.call(ei, ui)) return;
            ii[Ui] = ui
          }
        })), ii
      }
      load() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ii) return;
        const ui = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Ui = ui ? Pl._parse(this._name) : null;
        let ei = {};
        if (ui) try {
          ei = zl(vl._parse(this._name)), xm(ei, ((ii, ui) => {
            (hU(ii) || kU(ii) || "" === ii) && delete ei[ui]
          }))
        } catch (ii) {}
        const Ri = this.UUi._parse(this._name);
        if (Ri && (this.props = am({}, Ri)), this._splitStorage && this._loadGroupEntries(), ui && Ri) {
          var Wi, mi;
          const ii = null == Ui ? void 0 : Ui[Ti],
            ui = null !== (Wi = null == Ui ? void 0 : Ui.$user_state) && void 0 !== Wi ? Wi : au,
            li = Ri[Ti],
            Gi = null !== (mi = Ri.$user_state) && void 0 !== mi ? mi : au;
          if (li !== ii || Gi !== ui) {
            this._cookieIdentityChangePending = !0, this._disabled || gl._set(lI(this._name), !0);
            const Ui = am({}, this.props);
            Dl.forEach((ii => delete Ui[ii])), "anonymous" !== Gi || "identified" !== ui && "anonymous" !== ei.$user_state && (hU(ii) || li === ii) || (QI(Ui, ei), delete Ui[Zi]), this.props = Ui;
            const Ri = new Set;
            Dl.forEach((ii => {
              var ui;
              const Ui = null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup;
              Ui && Ri.add(Ui)
            })), Ri.forEach((ii => {
              if (this._disabled) return;
              const ui = {};
              xm(this.props, ((Ui, ei) => {
                var Ri;
                (null === (Ri = EG(ei)) || void 0 === Ri ? void 0 : Ri.storageGroup) === ii && (ui[ei] = Ui)
              })), qU(ui) ? (Pl._remove(this._groupEntryName(ii)), this._slotState[ii] = {}) : Pl._set(this._groupEntryName(ii), ui) && (this._slotState[ii] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(ui, ii)
              })
            }))
          }
        }
        gl._get(lI(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ii of nG) {
          const ui = Pl._parse(this._groupEntryName(ii));
          if (ui && !qU(ui)) {
            const Ui = this._slotWriteState(ii);
            Ui.persisted = !0, this._mainCarriesGroupKey(ii) || (Ui.fingerprint = this._entryFingerprint(ui, ii)), this._groupEntryIsStale(ii, ui) || am(this.props, ui)
          }
        }
      }
      _mainCarriesGroupKey(ii) {
        return Object.keys(this.props).some((ui => {
          var Ui;
          return (null === (Ui = EG(ui)) || void 0 === Ui ? void 0 : Ui.storageGroup) === ii
        }))
      }
      _groupEntryIsStale(ii, ui) {
        const Ui = WI[ii];
        if (!Ui) return !1;
        const ei = ui[Ui],
          Ri = this.props[Ui];
        return nU(ei) && nU(Ri) && Ri > ei
      }
      refreshKey(ii) {
        var ui;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ii)) return;
        const Ui = this._splitStorage ? null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup : void 0,
          ei = Ui ? Pl._parse(this._groupEntryName(Ui)) : this.UUi._parse(this._name);
        if (ei && ii in ei) this._setProp(ii, ei[ii], !1);
        else {
          if (Ui) {
            const ui = this.UUi._parse(this._name);
            if (ui && ii in ui) return void this._setProp(ii, ui[ii], !1)
          }
          this._deleteProp(ii, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ii = this._saveDebounceMs();
        ii > 0 ? hU(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ii)) : this._writeNow()
      }
      flush() {
        hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ii) return;
        ii || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || PI.forEach((ii => this.refreshKey(ii))));
        const ui = !ii && !this._storageMigrationInProgress;
        ui || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Ui = !!ui && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && cm.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Ui && this._crossTabFeatureFlagHandlers.forEach((ii => ii())));
        const ei = this._writeEntry(this.UUi, this._name, this.props, II);
        "written" === ei && this._rememberCurrentCookieProperties(this.props), "failed" !== ei && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Ui && this._crossTabFeatureFlagHandlers.forEach((ii => ii()))
      }
      _writeNowSplit() {
        const {
          main: ii,
          groups: ui
        } = this._partitionProps(), Ui = this._writeEntry(this.UUi, this._name, ii, II);
        "written" === Ui && this._rememberCurrentCookieProperties(ii), "failed" !== Ui && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), vI.forEach((ii => {
          var ui;
          (null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ii)
        })));
        for (const Ri of nG) {
          var ei;
          const ii = ui[Ri];
          if (qU(ii) && !(null === (ei = this._slotState[Ri]) || void 0 === ei ? void 0 : ei.persisted)) {
            vI.forEach((ii => {
              var ui;
              (null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup) === Ri && this._pendingCrossTabFeatureFlagChanges.delete(ii)
            }));
            continue
          }
          const Ui = this._writeEntry(Pl, this._groupEntryName(Ri), ii, Ri);
          "failed" !== Ui && vI.forEach((ii => {
            const ui = EG(ii);
            (null == ui ? void 0 : ui.storageGroup) !== Ri || "written" !== Ui && ui.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ii)
          }))
        }
      }
      _partitionProps() {
        const ii = {},
          ui = {
            flags: {},
            surveys: {}
          };
        return xm(this.props, ((Ui, ei) => {
          var Ri;
          const Wi = null === (Ri = EG(ei)) || void 0 === Ri ? void 0 : Ri.storageGroup;
          Wi ? ui[Wi][ei] = Ui : ii[ei] = Ui
        })), {
          main: ii,
          groups: ui
        }
      }
      _entryFingerprint(ii, ui) {
        if (ui === II) return JSON.stringify(ii) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Ui = {};
        return xm(ii, ((ii, ui) => {
          var ei;
          Ui[ui] = (null === (ei = EG(ui)) || void 0 === ei ? void 0 : ei.volatile) ? "__volatile__" : ii
        })), JSON.stringify(Ui)
      }
      _writeEntry(ii, ui, Ui, ei) {
        const Ri = this._slotWriteState(ei);
        if (ei !== II && !Ri.iN && !hU(Ri.fingerprint)) return "skipped";
        let Wi;
        try {
          if (Wi = this._entryFingerprint(Ui, ei), Wi === Ri.fingerprint) return Ri.iN = !1, "skipped"
        } catch (ii) {
          Wi = void 0
        }
        return ii._set(ui, Ui, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Ri.iN = !1, ei !== II && (Ri.persisted = !0), hU(Wi) || (Ri.fingerprint = Wi), this._splitStorageEligible && (Ri.storageValue = Pl._get(ui)), "written") : (this._config.debug && cm.warn(`failed to persist storage entry "${ui}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ii = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.UUi._remove(this._name, !1), this.UUi._remove(this._name, !0), !ii && this._ownsSplitStorage)
          for (const ui of nG) Pl._remove(this._groupEntryName(ui));
        ii ? delete this._slotState[II] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ii, ui, Ui) {
        if (TU(ii)) {
          this.syncCookieProperties(), hU(ui) && (ui = "None"), this._expire_days = hU(Ui) ? this._default_expiry : Ui;
          let ei = !1;
          if (xm(ii, ((ii, Ui) => {
              this.props.hasOwnProperty(Ui) && this.props[Ui] !== ui || (this._setProp(Ui, ii), ei = !0)
            })), ei) return this.save(), !0
        }
        return !1
      }
      register(ii, ui) {
        if (TU(ii)) {
          this.syncCookieProperties(), this._expire_days = hU(ui) ? this._default_expiry : ui;
          let Ui = !1;
          if (xm(ii, ((ui, ei) => {
              ii.hasOwnProperty(ei) && (this.props[ei] !== ui || TU(ui) || OU(ui)) && (this._setProp(ei, ui), Ui = !0)
            })), Ui) return this.save(), !0
        }
        return !1
      }
      unregister(ii) {
        this.syncCookieProperties();
        const ui = "string" == typeof ii ? [ii] : ii;
        let Ui = !1;
        for (const ei of ui) ei in this.props && (this._deleteProp(ei), Ui = !0);
        Ui && this.save()
      }
      update_campaign_params() {
        const ii = null == uU ? void 0 : uU.URL;
        if (ii === this._campaign_params_url) return;
        const ui = wG(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Ui = !qU(bm(ui));
        return Ui && this.register(ui), this._campaign_params_url = ii, Ui ? ui : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ii = null == uU ? void 0 : uU.referrer;
          return ii ? pG(ii) : {}
        }())
      }
      update_referrer_info() {
        var ii;
        this.register_once({
          $referrer: uI(),
          $referring_domain: (null == uU ? void 0 : uU.referrer) && (null === (ii = oG(uU.referrer)) || void 0 === ii ? void 0 : ii.host) || iI
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ii = UI(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [hu]: this._storesIdentityInCookie ? {
            r: GI(ii.r),
            u: ii.u ? GI(ii.u) : void 0
          } : ii
        }, void 0)
      }
      get_initial_props() {
        const ii = {};
        xm([qu, Tu], (ui => {
          const Ui = this.props[ui];
          Ui && xm(Ui, (function(ui, Ui) {
            ii["$initial_" + QU(Ui)] = ui
          }))
        }));
        const ui = this.props[hu];
        if (ui) {
          const Ui = function(ii) {
            const ui = eI(ii, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Ui = {};
            return xm(ui, (function(ii, ui) {
              Ui[`$initial_${QU(ui)}`] = ii
            })), Ui
          }(ui, this._config.disable_capture_url_hashes);
          am(ii, Ui)
        }
        return ii
      }
      safe_merge(ii) {
        return xm(this.props, (function(ui, Ui) {
          Ui in ii || (ii[Ui] = ui)
        })), ii
      }
      update_config(ii, ui, Ui) {
        const ei = ii.persistence !== ui.persistence,
          Ri = !((ii, ui) => {
            if (ii.length !== ui.length) return !1;
            const Ui = [...ii].sort(),
              ei = [...ui].sort();
            return Ui.every(((ii, ui) => ii === ei[ui]))
          })(ii.cookie_persisted_properties || [], ui.cookie_persisted_properties || []),
          Wi = ei || Ri,
          mi = ii.cookieWinsOnConflict !== ui.cookieWinsOnConflict,
          li = ii.disable_persistence || !!Ui,
          Gi = !!this._disabled && !li;
        li || this._syncCookieProperties(ui, Gi), this._config = ii, !li && (ei || Ri || mi) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(sR(sR({}, ii), {}, {
          cookie_persisted_properties: ui.cookie_persisted_properties
        }), Gi));
        const Ii = Wi || mi ? this._buildStorage(ii) : this.UUi;
        this._truncateExistingPersonInfoForCookie();
        const vi = this._resolveSplitStorage(ii),
          Si = Wi || vi !== this._splitStorage,
          Pi = !li && (Si || ii.cross_subdomain_cookie !== this._cross_subdomain || ii.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Gi);
        this._storageMigrationInProgress = Si;
        try {
          if (this._default_expiry = this._expire_days = ii.cookie_expiration, this.set_disabled(li), this.set_cross_subdomain(ii.cross_subdomain_cookie), this.set_secure(ii.secure_cookie), Si) {
            const ii = this.props;
            this.clear(), this.UUi = Ii, this._splitStorage = vi, this.props = ii, this.save()
          } else mi && (this.UUi = Ii, li || (delete this._slotState[II], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Pi && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ii = this.props[hu];
        if (!this._storesIdentityInCookie || !TU(ii) || "string" != typeof ii.r) return;
        const ui = GI(ii.r),
          Ui = "string" == typeof ii.u ? GI(ii.u) : ii.u;
        ui === ii.r && Ui === ii.u || this._setProp(hu, sR(sR({}, ii), {}, {
          r: ui,
          u: Ui
        }))
      }
      set_disabled(ii) {
        this._disabled = ii, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(ii) {
        ii !== this._cross_subdomain && (this._cross_subdomain = ii, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(ii) {
        ii !== this._secure && (this._secure = ii, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(ii, ui) {
        const Ui = this.props.__timers || {};
        Ui[ii] = ui, this._setProp(Ei, Ui), this.save()
      }
      remove_event_timer(ii) {
        const ui = this.props.__timers || {},
          Ui = ui[ii];
        return hU(Ui) || (delete ui[ii], this._setProp(Ei, ui), this.save()), Ui
      }
      get_property(ii) {
        return this.props[ii]
      }
      set_property(ii, ui) {
        this._setProp(ii, ui), this.save()
      }
      _setProp(ii, ui) {
        let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var ei;
        const Ri = this.props[ii];
        this.props[ii] = ui, Ui && ("distinct_id" !== ii && "$user_state" !== ii || Ri === ui || (this._localIdentityChangePending = !0), DI(ii) && !ZI(Ri, ui) && this._metaIdentifierChangePending.add(ii), this._markPendingCrossTabFeatureFlagChanges(ii, Ri, ui), (null === (ei = EG(ii)) || void 0 === ei ? void 0 : ei.volatile) || this._markGroupDirty(ii))
      }
      _deleteProp(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ii], ui && (SI(ii) && this._setCrossTabFeatureFlagChangesPending(ii, !0), DI(ii) && this._metaIdentifierChangePending.add(ii), this._markGroupDirty(ii))
      }
      _markGroupDirty(ii) {
        var ui;
        const Ui = null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup;
        Ui && (this._slotWriteState(Ui).iN = !0)
      }
      _slotWriteState(ii) {
        return this._slotState[ii] || (this._slotState[ii] = {})
      }
    };
    const YI = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      dI = "events",
      sI = "cancelEvents",
      OI = "popover",
      tI = "api",
      TI = "widget",
      qI = "survey shown",
      hI = "survey dismissed",
      gI = "survey sent",
      rI = "$survey_id",
      kI = "$survey_iteration",
      jI = "$survey_last_seen_date",
      nI = "popover",
      VI = "inline";

    function HI(ii) {
      let ui = !0;
      return {
        dispose() {
          if (ui) {
            ui = !1;
            const Ui = ii();
            Ui && tU(Ui.then) && Ui.then(void 0, (() => {}))
          }
        }
      }
    }
    const EI = "product tour shown",
      fI = "$product_tour_last_seen_date",
      NI = "$product_tour_type",
      yI = om("[RateLimiter]");
    var KI = class {
      constructor(ii) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ii => {
          const ui = ii.text;
          if (ui && ui.length) try {
            (JSON.parse(ui).quota_limited || []).forEach((ii => {
              yI.info(`${ii||"events"} is quota limited.`), this.serverLimits[ii] = (new Date).getTime() + 6e4
            }))
          } catch (ii) {
            return void yI.warn(`could not rate limit - continuing. Error: "${null==ii?void 0:ii.message}"`, {
              text: ui
            })
          }
        }, this.instance = ii, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var ii;
        return (null === (ii = this.instance.config.rate_limiting) || void 0 === ii ? void 0 : ii.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var ii;
        return Math.max((null === (ii = this.instance.config.rate_limiting) || void 0 === ii ? void 0 : ii.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var ui, Ui, ei;
        const {
          captureEventsBurstLimit: Ri,
          captureEventsPerSecond: Wi
        } = this, mi = (new Date).getTime(), li = null !== (ui = null === (Ui = this.instance.persistence) || void 0 === Ui ? void 0 : Ui.get_property("$capture_rate_limit")) && void 0 !== ui ? ui : {
          tokens: Ri,
          last: mi
        };
        li.tokens += (mi - li.last) / 1e3 * Wi, li.last = mi, li.tokens > Ri && (li.tokens = Ri);
        const Gi = 1 > li.tokens;
        if (Gi || ii || (li.tokens = Math.max(0, li.tokens - 1)), Gi && !ii) {
          const ii = (nU(li.dropped) ? li.dropped : 0) + 1;
          li.dropped = ii, !this.lastEventRateLimited && this._captureWarning(ii) && (li.dropped = 0)
        }
        return this.lastEventRateLimited = Gi, null === (ei = this.instance.persistence) || void 0 === ei || ei.set_property("$capture_rate_limit", li), {
          isRateLimited: Gi,
          remainingTokens: li.tokens
        }
      }
      _isPropertyAllowed(ii) {
        const ui = this.instance.config.property_denylist;
        return !OU(ui) || !ui.includes(ii)
      }
      _triggeringPage() {
        var ii;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == UU ? void 0 : UU.pathname)) return `${null!==(ii=UU.origin)&&void 0!==ii?ii:""}${UU.pathname}`
      }
      _captureWarning(ii) {
        var ui, Ui;
        const {
          captureEventsBurstLimit: ei,
          captureEventsPerSecond: Ri
        } = this, Wi = this._triggeringPage(), mi = this._isPropertyAllowed("$session_id") ? null === (ui = (Ui = this.instance).get_session_id) || void 0 === ui ? void 0 : ui.call(Ui) : void 0, li = [`${ii} event(s) dropped since the last warning`, Wi ? `triggered on ${Wi}` : void 0, mi ? `session ${mi}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${li}. Config is set to ${Ri} events per second and ${ei} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ii) {
        const ui = this.serverLimits[ii || "events"] || !1;
        return !1 !== ui && (new Date).getTime() < ui
      }
    };
    const cI = om("[RemoteConfig]");
    var oI = class {
      constructor(ii) {
        this._instance = ii
      }
      get remoteConfig() {
        var ii;
        return null === (ii = IU._POSTHOG_REMOTE_CONFIG) || void 0 === ii || null === (ii = ii[this._instance.config.token]) || void 0 === ii ? void 0 : ii.config
      }
      _loadRemoteConfigJs(ii) {
        var ui, Ui, ei;
        (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.loadExternalDependency) ? null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "remote-config", (() => ii(this.remoteConfig))): ii()
      }
      _loadRemoteConfigJSON(ii) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: ii
        })
      }
      load() {
        try {
          if (this.remoteConfig) return cI.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void cI.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ii => {
            if (!ii) return cI.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ii => {
              this._onRemoteConfig(ii.json, ii)
            }));
            this._onRemoteConfig(ii)
          }))
        } catch (ei) {
          cI.error("Error loading remote config", ei), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ii, ui) {
        !ii && ui && (0 === ui.statusCode ? ui.error || cI.warn("Failed to fetch remote config from PostHog.") : cI.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ii ? {
            ok: !0,
            config: ii
          } : {
            ok: !1
          })
        } catch (ii) {
          cI.error("Error applying remote config", ii)
        }
        if (!1 !== (null == ii ? void 0 : ii.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Ui;
          null === (Ui = this._instance.featureFlags) || void 0 === Ui || Ui.ensureFlagsLoaded()
        } catch (ii) {
          cI.error("Error loading feature flags", ii)
        }
      }
    };
    var FI = Uint8Array,
      xI = Uint16Array,
      aI = Uint32Array,
      AI = new FI([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      MI = new FI([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      bI = new FI([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      JI = function(ii, ui) {
        for (var Ui = new xI(31), ei = 0; 31 > ei; ++ei) Ui[ei] = ui += 1 << ii[ei - 1];
        var Ri = new aI(Ui[30]);
        for (ei = 1; 30 > ei; ++ei)
          for (var Wi = Ui[ei]; Ui[ei + 1] > Wi; ++Wi) Ri[Wi] = Wi - Ui[ei] << 5 | ei;
        return [Ui, Ri]
      },
      wI = JI(AI, 2),
      BI = wI[1];
    wI[0][28] = 258, BI[258] = 28;
    for (var pI = JI(MI, 0)[1], LI = new xI(32768), CI = 0; 32768 > CI; ++CI) {
      var iv = (43690 & CI) >>> 1 | (21845 & CI) << 1;
      LI[CI] = ((65280 & (iv = (61680 & (iv = (52428 & iv) >>> 2 | (13107 & iv) << 2)) >>> 4 | (3855 & iv) << 4)) >>> 8 | (255 & iv) << 8) >>> 1
    }
    var uv = function(ii, ui, Ui) {
        for (var ei = ii.length, Ri = 0, Wi = new xI(ui); ei > Ri; ++Ri) ++Wi[ii[Ri] - 1];
        var mi, li = new xI(ui);
        for (Ri = 0; ui > Ri; ++Ri) li[Ri] = li[Ri - 1] + Wi[Ri - 1] << 1;
        if (Ui) {
          mi = new xI(1 << ui);
          var Gi = 15 - ui;
          for (Ri = 0; ei > Ri; ++Ri)
            if (ii[Ri])
              for (var Ii = Ri << 4 | ii[Ri], vi = ui - ii[Ri], Si = li[ii[Ri] - 1]++ << vi, Pi = Si | (1 << vi) - 1; Pi >= Si; ++Si) mi[LI[Si] >>> Gi] = Ii
        } else
          for (mi = new xI(ei), Ri = 0; ei > Ri; ++Ri) mi[Ri] = LI[li[ii[Ri] - 1]++] >>> 15 - ii[Ri];
        return mi
      },
      Uv = new FI(288);
    for (CI = 0; 144 > CI; ++CI) Uv[CI] = 8;
    for (CI = 144; 256 > CI; ++CI) Uv[CI] = 9;
    for (CI = 256; 280 > CI; ++CI) Uv[CI] = 7;
    for (CI = 280; 288 > CI; ++CI) Uv[CI] = 8;
    var ev = new FI(32);
    for (CI = 0; 32 > CI; ++CI) ev[CI] = 5;
    var Rv = uv(Uv, 9, 0),
      Wv = uv(ev, 5, 0),
      mv = function(ii) {
        return (ii / 8 | 0) + (7 & ii && 1)
      },
      lv = function(ii, ui, Ui) {
        (null == ui || 0 > ui) && (ui = 0), (null == Ui || Ui > ii.length) && (Ui = ii.length);
        var ei = new(ii instanceof xI ? xI : ii instanceof aI ? aI : FI)(Ui - ui);
        return ei.set(ii.subarray(ui, Ui)), ei
      },
      Gv = function(ii, ui, Ui) {
        var ei = ui / 8 | 0;
        ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8
      },
      Iv = function(ii, ui, Ui) {
        var ei = ui / 8 | 0;
        ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8, ii[ei + 2] |= Ui >>> 16
      },
      vv = function(ii, ui) {
        for (var Ui = [], ei = 0; ii.length > ei; ++ei) ii[ei] && Ui.push({
          s: ei,
          f: ii[ei]
        });
        var Ri = Ui.length,
          Wi = Ui.slice();
        if (!Ri) return [new FI(0), 0];
        if (1 == Ri) {
          var mi = new FI(Ui[0].s + 1);
          return mi[Ui[0].s] = 1, [mi, 1]
        }
        Ui.sort((function(ii, ui) {
          return ii.f - ui.f
        })), Ui.push({
          s: -1,
          f: 25001
        });
        var li = Ui[0],
          Gi = Ui[1],
          Ii = 0,
          vi = 1,
          Si = 2;
        for (Ui[0] = {
            s: -1,
            f: li.f + Gi.f,
            l: li,
            r: Gi
          }; vi != Ri - 1;) li = Ui[Ui[Si].f > Ui[Ii].f ? Ii++ : Si++], Gi = Ui[Ii != vi && Ui[Si].f > Ui[Ii].f ? Ii++ : Si++], Ui[vi++] = {
          s: -1,
          f: li.f + Gi.f,
          l: li,
          r: Gi
        };
        var Pi = Wi[0].s;
        for (ei = 1; Ri > ei; ++ei) Wi[ei].s > Pi && (Pi = Wi[ei].s);
        var Di = new xI(Pi + 1),
          Zi = Sv(Ui[vi - 1], Di, 0);
        if (Zi > ui) {
          ei = 0;
          var Xi = 0,
            Qi = Zi - ui,
            zi = 1 << Qi;
          for (Wi.sort((function(ii, ui) {
              return Di[ui.s] - Di[ii.s] || ii.f - ui.f
            })); Ri > ei; ++ei) {
            var Yi = Wi[ei].s;
            if (ui >= Di[Yi]) break;
            Xi += zi - (1 << Zi - Di[Yi]), Di[Yi] = ui
          }
          for (Xi >>>= Qi; Xi > 0;) {
            var di = Wi[ei].s;
            ui > Di[di] ? Xi -= 1 << ui - Di[di]++ - 1 : ++ei
          }
          for (; ei >= 0 && Xi; --ei) {
            var si = Wi[ei].s;
            Di[si] == ui && (--Di[si], ++Xi)
          }
          Zi = ui
        }
        return [new FI(Di), Zi]
      },
      Sv = function(ii, ui, Ui) {
        return -1 == ii.s ? Math.max(Sv(ii.l, ui, Ui + 1), Sv(ii.r, ui, Ui + 1)) : ui[ii.s] = Ui
      },
      Pv = function(ii) {
        for (var ui = ii.length; ui && !ii[--ui];);
        for (var Ui = new xI(++ui), ei = 0, Ri = ii[0], Wi = 1, mi = function(ii) {
            Ui[ei++] = ii
          }, li = 1; ui >= li; ++li)
          if (ii[li] == Ri && li != ui) ++Wi;
          else {
            if (!Ri && Wi > 2) {
              for (; Wi > 138; Wi -= 138) mi(32754);
              Wi > 2 && (mi(Wi > 10 ? Wi - 11 << 5 | 28690 : Wi - 3 << 5 | 12305), Wi = 0)
            } else if (Wi > 3) {
              for (mi(Ri), --Wi; Wi > 6; Wi -= 6) mi(8304);
              Wi > 2 && (mi(Wi - 3 << 5 | 8208), Wi = 0)
            }
            for (; Wi--;) mi(Ri);
            Wi = 1, Ri = ii[li]
          } return [Ui.subarray(0, ei), ui]
      },
      Dv = function(ii, ui) {
        for (var Ui = 0, ei = 0; ui.length > ei; ++ei) Ui += ii[ei] * ui[ei];
        return Ui
      },
      Zv = function(ii, ui, Ui) {
        var ei = Ui.length,
          Ri = mv(ui + 2);
        ii[Ri] = 255 & ei, ii[Ri + 1] = ei >>> 8, ii[Ri + 2] = 255 ^ ii[Ri], ii[Ri + 3] = 255 ^ ii[Ri + 1];
        for (var Wi = 0; ei > Wi; ++Wi) ii[Ri + Wi + 4] = Ui[Wi];
        return 8 * (Ri + 4 + ei)
      },
      Xv = function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi) {
        Gv(ui, vi++, Ui), ++Ri[256];
        for (var Si = vv(Ri, 15), Pi = Si[0], Di = Si[1], Zi = vv(Wi, 15), Xi = Zi[0], Qi = Zi[1], zi = Pv(Pi), Yi = zi[0], di = zi[1], si = Pv(Xi), Oi = si[0], ti = si[1], Ti = new xI(19), qi = 0; Yi.length > qi; ++qi) Ti[31 & Yi[qi]]++;
        for (qi = 0; Oi.length > qi; ++qi) Ti[31 & Oi[qi]]++;
        for (var gi = vv(Ti, 7), ri = gi[0], ki = gi[1], ji = 19; ji > 4 && !ri[bI[ji - 1]]; --ji);
        var ni, Vi, Hi, Ei, fi = Ii + 5 << 3,
          Ni = Dv(Ri, Uv) + Dv(Wi, ev) + mi,
          yi = Dv(Ri, Pi) + Dv(Wi, Xi) + mi + 14 + 3 * ji + Dv(Ti, ri) + (2 * Ti[16] + 3 * Ti[17] + 7 * Ti[18]);
        if (Ni >= fi && yi >= fi) return Zv(ui, vi, ii.subarray(Gi, Gi + Ii));
        if (Gv(ui, vi, 1 + (Ni > yi)), vi += 2, Ni > yi) {
          ni = uv(Pi, Di, 0), Vi = Pi, Hi = uv(Xi, Qi, 0), Ei = Xi;
          var Ki = uv(ri, ki, 0);
          for (Gv(ui, vi, di - 257), Gv(ui, vi + 5, ti - 1), Gv(ui, vi + 10, ji - 4), vi += 14, qi = 0; ji > qi; ++qi) Gv(ui, vi + 3 * qi, ri[bI[qi]]);
          vi += 3 * ji;
          for (var ci = [Yi, Oi], oi = 0; 2 > oi; ++oi) {
            var Fi = ci[oi];
            for (qi = 0; Fi.length > qi; ++qi) Gv(ui, vi, Ki[xi = 31 & Fi[qi]]), vi += ri[xi], xi > 15 && (Gv(ui, vi, Fi[qi] >>> 5 & 127), vi += Fi[qi] >>> 12)
          }
        } else ni = Rv, Vi = Uv, Hi = Wv, Ei = ev;
        for (qi = 0; li > qi; ++qi)
          if (ei[qi] > 255) {
            var xi;
            Iv(ui, vi, ni[257 + (xi = ei[qi] >>> 18 & 31)]), vi += Vi[xi + 257], xi > 7 && (Gv(ui, vi, ei[qi] >>> 23 & 31), vi += AI[xi]);
            var ai = 31 & ei[qi];
            Iv(ui, vi, Hi[ai]), vi += Ei[ai], ai > 3 && (Iv(ui, vi, ei[qi] >>> 5 & 8191), vi += MI[ai])
          } else Iv(ui, vi, ni[ei[qi]]), vi += Vi[ei[qi]];
        return Iv(ui, vi, ni[256]), vi + Vi[256]
      },
      Qv = new aI([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      zv = (new FI(0), function() {
        for (var ii = new aI(256), ui = 0; 256 > ui; ++ui) {
          for (var Ui = ui, ei = 9; --ei;) Ui = (1 & Ui && 3988292384) ^ Ui >>> 1;
          ii[ui] = Ui
        }
        return ii
      }()),
      Yv = function(ii, ui, Ui) {
        for (; Ui; ++ui) ii[ui] = Ui, Ui >>>= 8
      };
    const dv = !!RU || !!eU,
      sv = new WeakMap,
      Ov = "text/plain";
    let tv = 0,
      Tv = !1;
    const qv = (ii, ui) => {
        const [Ui, ei] = ii.split("#"), [Ri, Wi] = Ui.split("?");
        if (!Wi) return ii;
        const mi = Wi.split("&").filter((ii => ii.split("=")[0] !== ui)).join("&");
        return `${Ri}${mi?`?${mi}`:""}${ei?`#${ei}`:""}`
      },
      hv = function(ii, ui) {
        let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var ei;
        const [Ri, Wi] = ii.split("?"), mi = sR({}, ui), li = null !== (ei = null == Wi ? void 0 : Wi.split("&").map((ii => {
          var ui;
          const [ei, Ri] = ii.split("="), Wi = Ui && null !== (ui = mi[ei]) && void 0 !== ui ? ui : Ri;
          return delete mi[ei], `${ei}=${Wi}`
        }))) && void 0 !== ei ? ei : [], Gi = function(ii) {
          let ui, Ui, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Ri = [];
          return xm(ii, (function(ii, ei) {
            hU(ii) || hU(ei) || "undefined" === ei || (ui = encodeURIComponent((ii => ii instanceof File)(ii) ? ii.name : ii.toString()), Ui = encodeURIComponent(ei), Ri[Ri.length] = Ui + "=" + ui)
          })), Ri.join(ei)
        }(mi);
        return Gi && li.push(Gi), li.length > 0 ? `${Ri}?${li.join("&")}` : Ri
      },
      gv = ii => {
        if (ii._encodedBody) return ii._encodedBody;
        const {
          data: ui,
          compression: Ui
        } = ii;
        if (!ui) return;
        if (Ui === YI.GZipJS) {
          const ii = function(ii, ui) {
            void 0 === ui && (ui = {});
            var Ui = function() {
                var ii = 4294967295;
                return {
                  p(ui) {
                    for (var Ui = ii, ei = 0; ui.length > ei; ++ei) Ui = zv[255 & Ui ^ ui[ei]] ^ Ui >>> 8;
                    ii = Ui
                  },
                  d: () => 4294967295 ^ ii
                }
              }(),
              ei = ii.length;
            Ui.p(ii);
            var Ri, Wi, mi, li, Gi = (li = 10 + ((Ri = ui).filename && Ri.filename.length + 1 || 0), function(ii, ui, Ui, ei, Ri, Wi) {
                var mi = ii.length,
                  li = new FI(ei + mi + 5 * (1 + Math.floor(mi / 7e3)) + 8),
                  Gi = li.subarray(ei, li.length - 8),
                  Ii = 0;
                if (!ui || 8 > mi)
                  for (var vi = 0; mi >= vi; vi += 65535) {
                    var Si = vi + 65535;
                    mi > Si ? Ii = Zv(Gi, Ii, ii.subarray(vi, Si)) : (Gi[vi] = Wi, Ii = Zv(Gi, Ii, ii.subarray(vi, mi)))
                  } else {
                    for (var Pi = Qv[ui - 1], Di = Pi >>> 13, Zi = 8191 & Pi, Xi = (1 << Ui) - 1, Qi = new xI(32768), zi = new xI(Xi + 1), Yi = Math.ceil(Ui / 3), di = 2 * Yi, si = function(ui) {
                        return (ii[ui] ^ ii[ui + 1] << Yi ^ ii[ui + 2] << di) & Xi
                      }, Oi = new aI(25e3), ti = new xI(288), Ti = new xI(32), qi = 0, gi = 0, ri = (vi = 0, 0), ki = 0, ji = 0; mi > vi; ++vi) {
                      var ni = si(vi),
                        Vi = 32767 & vi,
                        Hi = zi[ni];
                      if (Qi[Vi] = Hi, zi[ni] = Vi, vi >= ki) {
                        var Ei = mi - vi;
                        if ((qi > 7e3 || ri > 24576) && Ei > 423) {
                          Ii = Xv(ii, Gi, 0, Oi, ti, Ti, gi, ri, ji, vi - ji, Ii), ri = qi = gi = 0, ji = vi;
                          for (var fi = 0; 286 > fi; ++fi) ti[fi] = 0;
                          for (fi = 0; 30 > fi; ++fi) Ti[fi] = 0
                        }
                        var Ni = 2,
                          yi = 0,
                          Ki = Zi,
                          ci = Vi - Hi & 32767;
                        if (Ei > 2 && ni == si(vi - ci))
                          for (var oi = Math.min(Di, Ei) - 1, Fi = Math.min(32767, vi), xi = Math.min(258, Ei); Fi >= ci && --Ki && Vi != Hi;) {
                            if (ii[vi + Ni] == ii[vi + Ni - ci]) {
                              for (var ai = 0; xi > ai && ii[vi + ai] == ii[vi + ai - ci]; ++ai);
                              if (ai > Ni) {
                                if (Ni = ai, yi = ci, ai > oi) break;
                                var Ai = Math.min(ci, ai - 2),
                                  Mi = 0;
                                for (fi = 0; Ai > fi; ++fi) {
                                  var bi = vi - ci + fi + 32768 & 32767,
                                    Ji = bi - Qi[bi] + 32768 & 32767;
                                  Ji > Mi && (Mi = Ji, Hi = bi)
                                }
                              }
                            }
                            ci += (Vi = Hi) - (Hi = Qi[Vi]) + 32768 & 32767
                          }
                        if (yi) {
                          Oi[ri++] = 268435456 | BI[Ni] << 18 | pI[yi];
                          var wi = 31 & BI[Ni],
                            Bi = 31 & pI[yi];
                          gi += AI[wi] + MI[Bi], ++ti[257 + wi], ++Ti[Bi], ki = vi + Ni, ++qi
                        } else Oi[ri++] = ii[vi], ++ti[ii[vi]]
                      }
                    }
                    Ii = Xv(ii, Gi, Wi, Oi, ti, Ti, gi, ri, ji, vi - ji, Ii)
                  }
                return lv(li, 0, ei + mv(Ii) + 8)
              }(Wi = ii, null == (mi = ui).level ? 6 : mi.level, null == mi.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Wi.length)))) : 12 + mi.mem, li, 0, !0)),
              Ii = Gi.length;
            return function(ii, ui) {
              var Ui = ui.filename;
              if (ii[0] = 31, ii[1] = 139, ii[2] = 8, ii[8] = 2 > ui.level ? 4 : 9 == ui.level ? 2 : 0, ii[9] = 3, 0 != ui.mtime && Yv(ii, 4, Math.floor(new Date(ui.mtime || Date.now()) / 1e3)), Ui) {
                ii[3] = 8;
                for (var ei = 0; Ui.length >= ei; ++ei) ii[ei + 10] = Ui.charCodeAt(ei)
              }
            }(Gi, ui), Yv(Gi, Ii - 8, Ui.d()), Yv(Gi, Ii - 4, ei), Gi
          }(function(ii) {
            var ui = ii.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ii);
            for (var Ui = new FI(ii.length + (ii.length >>> 1)), ei = 0, Ri = function(ii) {
                Ui[ei++] = ii
              }, Wi = 0; ui > Wi; ++Wi) {
              if (ei + 5 > Ui.length) {
                var mi = new FI(ei + 8 + (ui - Wi << 1));
                mi.set(Ui), Ui = mi
              }
              var li = ii.charCodeAt(Wi);
              128 > li ? Ri(li) : 2048 > li ? (Ri(192 | li >>> 6), Ri(128 | 63 & li)) : li > 55295 && 57344 > li ? (Ri(240 | (li = 65536 + (1047552 & li) | 1023 & ii.charCodeAt(++Wi)) >>> 18), Ri(128 | li >>> 12 & 63), Ri(128 | li >>> 6 & 63), Ri(128 | 63 & li)) : (Ri(224 | li >>> 12), Ri(128 | li >>> 6 & 63), Ri(128 | 63 & li))
            }
            return lv(Ui, 0, ei)
          }(cG(ui)), {
            mtime: 0
          });
          return {
            contentType: Ov,
            body: ii.buffer.slice(ii.byteOffset, ii.byteOffset + ii.byteLength),
            estimatedSize: ii.byteLength
          }
        }
        if (Ui === YI.Base64) {
          const ii = function(ii) {
              return ii ? btoa(encodeURIComponent(ii).replace(/%([0-9A-F]{2})/g, ((ii, ui) => String.fromCharCode(parseInt(ui, 16))))) : ii
            }(cG(ui)),
            Ui = (ii => "data=" + encodeURIComponent("string" == typeof ii ? ii : cG(ii)))(ii);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Ui,
            estimatedSize: new Blob([Ui]).size
          }
        }
        const ei = cG(ui);
        return {
          contentType: "application/json",
          body: ei,
          estimatedSize: new Blob([ei]).size
        }
      },
      rv = ii => {
        const ui = () => "sendBeacon" === ii.transport ? {
          url: hv(ii.url, {
            compression: YI.Base64
          }),
          encodedBody: gv(sR(sR({}, ii), {}, {
            compression: YI.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: qv(ii.url, "compression"),
          encodedBody: gv(sR(sR({}, ii), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Ui;
        try {
          Ui = gv(ii)
        } catch (Ui) {
          if (sW(ii.compression, FG(ii.url, "compression"))) return cm.error("Failed to gzip request body, sending uncompressed payload", Ui), ui();
          throw Ui
        }
        return Ui && sW(ii.compression, FG(ii.url, "compression")) && !((ei = Ui.body) instanceof ArrayBuffer ? dW(new Uint8Array(ei)) : ArrayBuffer.isView(ei) && dW(new Uint8Array(ei.buffer, ei.byteOffset, ei.byteLength))) ? (Tv = !0, ui()) : {
          url: ii.url,
          encodedBody: Ui
        };
        var ei
      },
      kv = ii => {
        try {
          return rv(ii)
        } catch (Wi) {
          var ui;
          return cm.error(Wi), void(null === (ui = ii.callback) || void 0 === ui || ui.call(ii, {
            statusCode: 0,
            error: Wi
          }))
        }
      },
      jv = function() {
        var ii = MU((function*(ii) {
          const ui = yield function(ii) {
            return gW.apply(this, arguments)
          }(cG(ii.data), Wi.DEBUG, {
            rethrow: !0
          });
          if (!ui) return ii;
          const Ui = yield ui.arrayBuffer();
          return sR(sR({}, ii), {}, {
            _encodedBody: {
              contentType: Ov,
              body: Ui,
              estimatedSize: Ui.byteLength
            }
          })
        }));
        return function(ui) {
          return ii.apply(this, arguments)
        }
      }(),
      nv = /Failed to fetch|NetworkError|Load failed/i,
      Vv = ii => "TypeError" === (null == ii ? void 0 : ii.name) && nv.test((null == ii ? void 0 : ii.message) || ""),
      Hv = ii => {
        try {
          const ui = function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ii || !ii) return;
            const Ui = ii.trim(),
              ei = /^\d+\s*,/.test(Ui) ? Ui.slice(0, Ui.indexOf(",")).trim() : Ui;
            if (/^\d+$/.test(ei)) {
              const ii = 1e3 * Math.min(Number(ei), 300);
              return ii > 0 ? ii : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(ei)) return;
            const Ri = /^\w{3} \w{3} /.test(ei) ? ei + " GMT" : ei,
              Wi = Date.parse(Ri) - ui;
            return Number.isFinite(Wi) && Wi > 0 ? Math.min(Wi, lR) : void 0
          }(ii());
          return hU(ui) ? void 0 : Math.min(ui, 3e4)
        } catch (ii) {
          return
        }
      },
      Ev = ii => {
        const ui = kv(ii);
        if (!ui) return;
        const Ui = new RU;
        sv.set(Ui, !0);
        const {
          url: ei,
          encodedBody: Ri
        } = ui;
        Ui.open(ii.method || "GET", ei, !0);
        const {
          contentType: Wi,
          body: mi
        } = null != Ri ? Ri : {};
        xm(ii.headers, (function(ii, ui) {
          Ui.setRequestHeader(ui, ii)
        })), Wi && Ui.setRequestHeader("Content-Type", Wi), ii.timeout && (Ui.timeout = ii.timeout), Ui.onreadystatechange = () => {
          if (4 === Ui.readyState) {
            var ui;
            const ei = {
              statusCode: Ui.status,
              text: Ui.responseText
            };
            if (200 === Ui.status) try {
              ei.json = JSON.parse(Ui.responseText)
            } catch (ii) {}
            null === (ui = ii.callback) || void 0 === ui || ui.call(ii, ei, Hv((() => Ui.getResponseHeader("Retry-After"))))
          }
        }, Ui.send(mi)
      },
      fv = ii => {
        const ui = kv(ii);
        if (!ui) return;
        const {
          url: Ui,
          encodedBody: ei
        } = ui, {
          contentType: Ri,
          body: Wi,
          estimatedSize: mi
        } = null != ei ? ei : {}, li = new Headers;
        xm(ii.headers, (function(ii, ui) {
          li.append(ui, ii)
        })), Ri && li.append("Content-Type", Ri);
        let Gi = null,
          Ii = !1;
        if (WU) {
          const ui = new WU;
          Gi = {
            signal: ui.signal,
            timeout: setTimeout((() => {
              Ii = !0;
              try {
                ui.abort(SR("AbortError", "PostHog request timed out" + ((Ui = ii.timeout) ? ` after ${Ui}ms` : "")))
              } catch (ii) {
                Si(ii)
              }
              var Ui
            }), ii.timeout)
          }
        }
        let vi = !1;
        const Si = ui => {
          var Ui;
          vi || (vi = !0, Ii && "AbortError" === (null == ui ? void 0 : ui.name) || Vv(ui) ? cm.warn(ui) : cm.error(ui), null === (Ui = ii.callback) || void 0 === Ui || Ui.call(ii, {
            statusCode: 0,
            error: ui
          }))
        };
        let Pi = 0;
        const Di = () => {
          tv -= Pi, Pi = 0, Gi && clearTimeout(Gi.timeout)
        };
        try {
          const ui = sR({
              method: (null == ii ? void 0 : ii.method) || "GET",
              headers: li,
              referrerPolicy: "strict-origin",
              body: Wi,
              signal: null == Gi ? void 0 : Gi.signal
            }, ii.fetchOptions),
            ei = null != mi ? mi : hU(Wi) ? 0 : void 0;
          ui.keepalive = "POST" === ui.method && !ii._keepaliveDisabled && !1 !== ui.keepalive && ui.body === Wi && !hU(ei) && ei >= 0 && 52428.8 > tv + ei, ui.keepalive && (Pi = ei, tv += Pi), eU(Ui, ui).then((ui => ui.text().then((Ui => {
            var ei;
            if (vi) return;
            const Ri = {
              statusCode: ui.status,
              text: Ui
            };
            if (200 === ui.status) try {
              Ri.json = JSON.parse(Ui)
            } catch (ii) {
              cm.error(ii)
            }
            vi = !0, Di(), null === (ei = ii.callback) || void 0 === ei || ei.call(ii, Ri, Hv((() => ui.headers.get("Retry-After"))))
          })))).catch((ii => {
            Di(), Si(ii)
          })).finally(Di)
        } catch (ii) {
          Di(), Si(ii)
        }
      },
      Nv = ii => {
        try {
          var ui;
          const {
            url: Ui,
            encodedBody: ei
          } = rv(ii), {
            contentType: Ri,
            body: Wi,
            estimatedSize: mi
          } = null != ei ? ei : {};
          if (!Wi) return;
          const li = Wi instanceof Blob ? Wi : new Blob([Wi], {
            type: Ri
          });
          if (iU.sendBeacon(Ui, li)) return;
          const Gi = OU(ii.data) ? ii.data : null === (ui = ii.data) || void 0 === ui ? void 0 : ui.batch;
          if (OU(Gi) && Gi.length > 1 && (null != mi ? mi : 0) > 16384) {
            const ui = Math.ceil(Gi.length / 2),
              Ui = ui => OU(ii.data) ? ui : sR(sR({}, ii.data), {}, {
                batch: ui
              });
            return Nv(sR(sR({}, ii), {}, {
              data: Ui(Gi.slice(0, ui))
            })), void Nv(sR(sR({}, ii), {}, {
              data: Ui(Gi.slice(ui))
            }))
          }
          cm.warn(`Beacon of ~${null!=mi?mi:0} bytes was rejected by the browser, falling back to ${eU?"fetch":"XHR"}`), eU ? fv(sR(sR({}, ii), {}, {
            _keepaliveDisabled: !0
          })) : Ev(ii)
        } catch (ii) {
          cm.warn("Beacon send failed", ii)
        }
      },
      yv = (ii, ui, Ui, ei) => {
        const Ri = "query" === ei ? "POST" === ui ? "sent_at" : "_" : void 0;
        return hv(Ui === YI.GZipJS ? qv(ii, "compression") : ii, sR(sR({}, Ri ? {
          [Ri]: Date.now().toString()
        } : {}), Ui === YI.GZipJS ? {} : {
          compression: Ui
        }))
      },
      Kv = (() => {
        const ii = [];
        return eU && ii.push({
          transport: "fetch",
          method: fv
        }), RU && ii.push({
          transport: "XHR",
          method: Ev
        }), (null == iU ? void 0 : iU.sendBeacon) && ii.push({
          transport: "sendBeacon",
          method: Nv
        }), ii
      })();
    let cv = !dv && -1 === (null == lU ? void 0 : lU.indexOf("MSIE")) && -1 === (null == lU ? void 0 : lU.indexOf("Mozilla"));

    function ov(ii, ui, Ui) {
      var ei, Ri, Wi;
      Ui && (ui = sR(sR({}, ui), {}, {
        callback: ii => Ui(ii)
      })), ii.__loaded ? cv ? ii.__request_queue.push(ui) : ii.rateLimiter.isServerRateLimited(ui.batchKey) ? ui.fireCallbackOnDrop && (null === (Ri = ui.callback) || void 0 === Ri || Ri.call(ui, {
        statusCode: 429
      })) : (ui.transport = ui.transport || ii.config.api_transport, ui.headers = sR(sR({}, ii.config.request_headers), ui.headers), ui.compression = "best-available" === ui.compression ? null !== (ei = ii.compression) && void 0 !== ei ? ei : ui.compressionFallback : ui.compression, (hU(ii.config.disable_beacon) ? ii.config.__preview_disable_beacon : ii.config.disable_beacon) && (ui.disableTransport = ["sendBeacon"]), ui.fetchOptions = ui.fetchOptions || ii.config.fetch_options, ((ii, ui) => {
        var Ui, ei, Ri;
        const Wi = sR(sR({}, ii), {}, {
          callback: null != ui ? ui : ui => {
            var Ui;
            return null === (Ui = ii.callback) || void 0 === Ui ? void 0 : Ui.call(ii, ui)
          }
        });
        Wi.timeout = Wi.timeout || 6e4;
        const mi = null !== (Ui = Wi.transport) && void 0 !== Ui ? Ui : "fetch";
        "sendBeacon" === mi && hU(Wi.compression) && Wi.data && (Wi.compression = YI.Base64), "POST" === Wi.method && Wi.data && ("capture-body" === Wi.timestampMode ? Wi.data = (ii => {
          var ui, Ui;
          const ei = (OU(ii) ? ii : [ii]).map((ii => sR(sR({}, ii), ii.timestamp instanceof Date && !isNaN(ii.timestamp.getTime()) ? {
              timestamp: ii.timestamp.toISOString()
            } : {}))),
            Ri = ei[0];
          return {
            api_key: null !== (ui = null == Ri || null === (Ui = Ri.properties) || void 0 === Ui ? void 0 : Ui.token) && void 0 !== ui ? ui : null == Ri ? void 0 : Ri.token,
            batch: ei,
            sent_at: (new Date).toISOString()
          }
        })(Wi.data) : "body" === Wi.timestampMode && (Wi.data = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return OU(ii) ? ii.map((ii => sR(sR({}, ii), {}, {
            sent_at: ui
          }))) : sR(sR({}, ii), {}, {
            sent_at: ui
          })
        }(Wi.data))), Wi.url = yv(Wi.url, Wi.method, Wi.compression, Wi.timestampMode);
        const li = Kv.filter((ii => !Wi.disableTransport || !ii.transport || !Wi.disableTransport.includes(ii.transport))),
          Gi = null !== (ei = null === (Ri = function(ii, ui) {
            for (let Ui = 0; ii.length > Ui; Ui++)
              if (ui(ii[Ui])) return ii[Ui]
          }(li, (ii => ii.transport === mi))) || void 0 === Ri ? void 0 : Ri.method) && void 0 !== ei ? ei : li[0].method;
        if (!Gi) throw new Error("No available transport method");
        const Ii = ii => {
          try {
            Gi(ii)
          } catch (ii) {
            var ui;
            Vv(ii) ? cm.warn(ii) : cm.error(ii), null === (ui = Wi.callback) || void 0 === ui || ui.call(Wi, {
              statusCode: 0,
              error: ii
            })
          }
        };
        "sendBeacon" !== mi && !Wi.preferSyncCompression && Wi.data && Wi.compression === YI.GZipJS && mU && "undefined" != typeof Promise && !Tv ? jv(Wi).then((ii => {
          Ii(ii)
        })).catch((ui => {
          if (OW(ui)) return Tv = !0, void Ii(sR(sR({}, Wi), {}, {
            compression: void 0,
            url: yv(ii.url, ii.method, void 0, ii.timestampMode)
          }));
          (ii => {
            if (!ii || "object" != typeof ii) return !1;
            const ui = "name" in ii ? String(ii.name) : "";
            return OW(ii) || ui === YW
          })(ui) && (Tv = !0), Ii(Wi)
        })) : Ii(Wi)
      })(ui, ((ei, Ri) => {
        var Wi, mi, li;
        ii.rateLimiter.checkForLimiting(ei), 400 > ei.statusCode || null === (Wi = (mi = ii.config).on_request_error) || void 0 === Wi || Wi.call(mi, ei), Ui ? Ui(ei, Ri) : null === (li = ui.callback) || void 0 === li || li.call(ui, ei)
      }))) : ui.fireCallbackOnDrop && (null === (Wi = ui.callback) || void 0 === Wi || Wi.call(ui, {
        statusCode: 0
      }))
    }
    var Fv = class {
      constructor(ii, ui) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = BU((null == ui ? void 0 : ui.flush_interval_ms) || 3e3, 250, 5e3, cm.createLogger("flush interval"), 3e3), this._sendRequest = ii
      }
      enqueue(ii) {
        this._queue.push(ii), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ii = this._queue.length > 0 ? this._formatQueue() : {},
          ui = Object.values(ii);
        [...ui.filter((ii => 0 === ii.url.indexOf("/e"))), ...ui.filter((ii => 0 !== ii.url.indexOf("/e")))].map((ii => {
          this._sendRequestSafely(sR(sR({}, ii), {}, {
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
          const ii = this._formatQueue();
          for (const ui in ii) this._sendRequestSafely(ii[ui])
        }
      }
      _sendRequestSafely(ii, ui) {
        try {
          this._sendRequest(ii, ui)
        } catch (ii) {
          cm.error(ii)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ii = {},
          ui = {};
        xm(this._queue, (Ui => {
          var ei;
          const Ri = Ui,
            Wi = ((Ri ? Ri.batchKey : null) || Ri.url) + (Ri.batchGroup ? `:${Ri.batchGroup}` : "");
          hU(ii[Wi]) && (ii[Wi] = sR(sR({}, Ri), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), ui[Wi] = []), null === (ei = ii[Wi].data) || void 0 === ei || ei.push(Ri.data), Ri.callback && ui[Wi].push(Ri.callback)
        }));
        for (const Ui in ui) {
          const ei = ui[Ui];
          ei.length && (ii[Ui].callback = ii => {
            for (const ui of ei) ui(ii)
          })
        }
        return this._queue = [], ii
      }
    };
    const xv = ["retriesPerformedSoFar"];
    var av = class {
        constructor(ii) {
          this._instance = ii, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!hU(Lu) && "onLine" in Lu.navigator) {
            if (this._areWeOnline = Lu.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, pm(Lu, "online", this._onlineListener), pm(Lu, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ii, ui) {
          let {
            retriesPerformedSoFar: Ui
          } = ii, ei = rW(ii, xv);
          VU(Ui) && (ei.url = hv(ei.url, {
            retry_count: Ui
          })), ov(this._instance, ui ? sR(sR({}, ei), {}, {
            transport: ui
          }) : ei, ((ii, ui) => {
            var Ri;
            if (200 !== ii.statusCode && (400 > ii.statusCode || ii.statusCode >= 500)) {
              if ((0 === ii.statusCode ? 3 : 10) > (null != Ui ? Ui : 0)) return void this._enqueue(sR({
                retriesPerformedSoFar: Ui
              }, ei), ui);
              0 === ii.statusCode && cm.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Ui?Ui:0} retries.`)
            }
            null === (Ri = ei.callback) || void 0 === Ri || Ri.call(ei, ii)
          }))
        }
        _enqueue(ii, ui) {
          const Ui = ii.retriesPerformedSoFar || 0;
          ii.retriesPerformedSoFar = Ui + 1;
          const ei = Math.max(function(ii) {
              const ui = 3e3 * Math.pow(2, ii),
                Ui = ui / 2,
                ei = Math.min(18e5, ui),
                Ri = (Math.random() - .5) * (ei - Ui);
              return Math.ceil(ei + Ri)
            }(Ui), null != ui ? ui : 0),
            Ri = Date.now() + ei;
          this._queue.push({
            retryAt: Ri,
            requestOptions: ii
          });
          let Wi = `Enqueued failed request for retry in ${ei}`;
          navigator.onLine || (Wi += " (Browser is offline)"), cm.warn(Wi), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ii = Date.now(),
            ui = [],
            Ui = this._queue.filter((Ui => ii > Ui.retryAt || (ui.push(Ui), !1)));
          if (this._queue = ui, Ui.length > 0)
            for (const {
                requestOptions: ei
              }
              of Ui) this.retriableRequest(ei)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, hU(Lu) || (this._onlineListener && (Lu.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Lu.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ii
            }
            of this._queue) try {
            this._instance._send_request(sR(sR({}, ii), {}, {
              callback: OU(ii.data) ? void 0 : ii.callback,
              transport: "sendBeacon"
            }))
          } catch (ei) {
            cm.error(ei)
          }
          this._queue = []
        }
      },
      Av = class {
        constructor(ii) {
          this._instance = ii, this._updateScrollData = () => {
            var ii, ui, Ui, ei;
            this._context || (this._context = {});
            const Ri = this.scrollElement(),
              Wi = this.scrollY(),
              mi = Ri ? Math.max(0, Ri.scrollHeight - Ri.clientHeight) : 0,
              li = Wi + ((null == Ri ? void 0 : Ri.clientHeight) || 0),
              Gi = (null == Ri ? void 0 : Ri.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Wi), this._context.maxScrollY = Math.max(Wi, null !== (ii = this._context.maxScrollY) && void 0 !== ii ? ii : 0), this._context.maxScrollHeight = Math.max(mi, null !== (ui = this._context.maxScrollHeight) && void 0 !== ui ? ui : 0), this._context.lastContentY = li, this._context.maxContentY = Math.max(li, null !== (Ui = this._context.maxContentY) && void 0 !== Ui ? Ui : 0), this._context.maxContentHeight = Math.max(Gi, null !== (ei = this._context.maxContentHeight) && void 0 !== ei ? ei : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const ii = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), ii
        }
        startMeasuringScrollPosition() {
          pm(Lu, "scroll", this._updateScrollData, {
            capture: !0
          }), pm(Lu, "scrollend", this._updateScrollData, {
            capture: !0
          }), pm(Lu, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ii;
          if (!this._scrollRoot) return null == Lu || null === (ii = Lu.document) || void 0 === ii ? void 0 : ii.documentElement;
          {
            const ii = OU(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Ui of ii) {
              var ui;
              const ii = null == Lu || null === (ui = Lu.document) || void 0 === ui ? void 0 : ui.querySelector(Ui);
              if (ii) return ii
            }
          }
        }
        _scrollPosition(ii) {
          var ui, Ui;
          const ei = "y" === ii ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ii = this.scrollElement();
            return ii && ii[ei] || 0
          }
          return Lu ? "y" === ii ? Lu.scrollY || Lu.pageYOffset || (null === (ui = Lu.document) || void 0 === ui || null === (ui = ui.documentElement) || void 0 === ui ? void 0 : ui.scrollTop) || 0 : Lu.scrollX || Lu.pageXOffset || (null === (Ui = Lu.document) || void 0 === Ui || null === (Ui = Ui.documentElement) || void 0 === Ui ? void 0 : Ui.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Mv = ii => UI(null == ii ? void 0 : ii.config.mask_personal_data_properties, null == ii ? void 0 : ii.config.custom_personal_data_properties, null == ii ? void 0 : ii.config.disable_capture_url_hashes);
    var bv = class {
        constructor(ii, ui, Ui, ei) {
          this._onSessionIdCallback = ii => {
            const ui = this._getStored();
            if (ui && ui.sessionId === ii) return;
            const Ui = {
              sessionId: ii,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Ou]: Ui
            })
          }, this._instance = ii, this._sessionIdManager = ui, this._persistence = Ui, this._sessionSourceParamGenerator = ei || Mv, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Ou]
        }
        getSetOnceProps() {
          var ii;
          const ui = null === (ii = this._getStored()) || void 0 === ii ? void 0 : ii.props;
          return ui ? "r" in ui ? eI(ui, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: ui.referringDomain,
            $pathname: ui.initialPathName,
            utm_source: ui.utm_source,
            utm_campaign: ui.utm_campaign,
            utm_medium: ui.utm_medium,
            utm_content: ui.utm_content,
            utm_term: ui.utm_term
          } : {}
        }
        getSessionProps() {
          const ii = {};
          return xm(bm(this.getSetOnceProps()), ((ui, Ui) => {
            "$current_url" === Ui && (Ui = "url"), ii[`$session_entry_${QU(Ui)}`] = ui
          })), ii
        }
      },
      Jv = class {
        on(ii, ui) {
          return this._events[ii] || (this._events[ii] = []), this._events[ii].push(ui), () => {
            this._events[ii] = this._events[ii].filter((ii => ii !== ui))
          }
        }
        emit(ii, ui) {
          for (const Ui of this._events[ii] || []) Ui(ui);
          for (const Ui of this._events["*"] || []) Ui(ii, ui)
        }
        constructor() {
          this._events = {}
        }
      };
    const wv = om("[SessionId]"),
      Bv = 864e5;
    var pv = class {
      on(ii, ui) {
        return this._eventEmitter.on(ii, ui)
      }
      constructor(ii, ui, Ui) {
        var ei;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Jv, this._sessionHasBeenIdleTooLong = (ii, ui) => !(!VU(ii) || !VU(ui)) && Math.abs(ii - ui) > this.sessionTimeoutMs, !ii.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ii.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ii.config, this._persistence = ii.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ui || Wl, this._windowIdGenerator = Ui || Wl;
        const Ri = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * BU(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, wv.createLogger("session_idle_timeout_seconds"), 1800), ii.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Ri + "_window_id", this._primary_window_exists_storage_key = "ph_" + Ri + "_primary_window_exists", this._canUseSessionStorage()) {
          const ii = gl._parse(this._window_id_storage_key),
            ui = gl._parse(this._primary_window_exists_storage_key);
          ii && !ui ? this._windowId = ii : gl._remove(this._window_id_storage_key), gl._set(this._primary_window_exists_storage_key, !0)
        }(null === (ei = this._config.bootstrap) || void 0 === ei ? void 0 : ei.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ii) {
        return hU(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ii), this._sessionId && ii(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((ui => ui !== ii))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && gl._is_supported()
      }
      _setWindowId(ii) {
        ii !== this._windowId && (this._windowId = ii, this._canUseSessionStorage() && gl._set(this._window_id_storage_key, ii))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? gl._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ii) {
        const ui = this._lastPersistedActivityTimestamp;
        return !kU(ui) && !kU(ii) && 5e3 > Math.abs(ii - ui)
      }
      _setSessionId(ii, ui, Ui) {
        const ei = ui !== this._sessionActivityTimestamp,
          Ri = !(ii !== this._sessionId || Ui !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Ui, this._sessionActivityTimestamp = ui, this._sessionId = ii, Ri && !ei || Ri && this._isActivityChangeBelowGranularity(ui) || (this._lastPersistedActivityTimestamp = ui, this._persistence.register({
          [iu]: [ui, ii, Ui]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ii;
        const ui = null === (ii = this._config) || void 0 === ii ? void 0 : ii.persistence_save_debounce_ms;
        return VU(ui) && ui > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(iu) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ii;
        if (kU(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, ui, Ui] = this._getSessionId();
        ui === this._sessionId && Ui === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [iu]: [this._sessionActivityTimestamp, null !== (ii = this._sessionId) && void 0 !== ii ? ii : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ii] = this._getSessionId(), ui = VU(ii) ? ii : 0, Ui = VU(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(ui, Ui)
      }
      _isSessionIdleAfterCrossTabRefresh(ii) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ii, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ii = this._persistence.props[iu];
        return OU(ii) && 2 === ii.length && ii.push(ii[0]), ii || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Ui = (ii => {
              const ui = ii.replace(/-/g, "");
              if (32 !== ui.length) throw new Error("Not a valid UUID");
              if ("7" !== ui[12]) throw new Error("Not a UUIDv7");
              return parseInt(ui.substring(0, 12), 16)
            })(ii);
            return Ui > ui + 6e4 ? void wv.error("Bootstrap sessionID cannot be in the future") : Ui
          } catch (ii) {
            return void wv.error("Invalid sessionID in bootstrap", ii)
          }
        }(ii);
        return !hU(Ui) && (ui ? this._pendingBootstrapSession = {
          sessionId: ii,
          sessionStartTimestamp: Ui
        } : this._setSessionId(ii, (new Date).getTime(), Ui), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Lu && (Lu.removeEventListener(bu, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && gl._remove(this._primary_window_exists_storage_key)
        }, pm(Lu, bu, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const ei = ui || (new Date).getTime(),
          Ri = this._sessionId;
        if (Ui) this._lastCookieSyncTimestamp = ei;
        else if (kU(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > ei || ei - this._lastCookieSyncTimestamp >= 1e3) {
          var Wi, mi;
          null === (Wi = (mi = this._persistence).syncCookieProperties) || void 0 === Wi || Wi.call(mi), this._lastCookieSyncTimestamp = ei
        }
        let [, li, Gi] = this._getSessionId();
        const Ii = !hU(Ri) && li !== Ri,
          vi = this._freshestActivityTimestamp();
        let Si = this._getWindowId();
        const Pi = this._pendingBootstrapSession,
          Di = !!Pi && (Pi.sessionStartTimestamp > ei + 6e4 || ei - Pi.sessionStartTimestamp > Bv),
          Zi = Pi ? Di : VU(Gi) && Math.abs(ei - Gi) > Bv;
        let Xi = !1,
          Qi = Ii,
          zi = !li || !!Pi;
        const Yi = li;
        let di = !zi && !ii && this._sessionHasBeenIdleTooLong(ei, vi);
        if (di && (di = this._isSessionIdleAfterCrossTabRefresh(ei), di || wv.info("cross-tab refresh kept the session alive", {
            sessionId: li
          }), [, li, Gi] = this._getSessionId(), di || (zi = !li || !!Pi)), zi || di || Zi) {
          Qi = !1;
          const ii = Pi && !Di;
          li = ii ? Pi.sessionId : this._sessionIdGenerator(), Si = this._windowIdGenerator(), wv.info("new session ID assigned", {
            sessionId: li,
            windowId: Si,
            bootstrapped: !!ii,
            changeReason: {
              noSessionId: zi,
              activityTimeout: di,
              sessionPastMaximumLength: Zi
            }
          }), Gi = ii ? Pi.sessionStartTimestamp : ei, this._pendingBootstrapSession = void 0, Xi = !0
        } else Si || (Si = this._windowIdGenerator(), Xi = !0), Qi = Qi || li !== Yi, Qi && (wv.info("adopted cross-tab session id", {
          sessionId: li,
          windowId: Si
        }), Xi = !0);
        const si = VU(vi) && ii && !Zi ? vi : ei,
          Oi = VU(Gi) ? Gi : (new Date).getTime();
        this._setWindowId(Si), this._setSessionId(li, si, Oi), ii || this._resetIdleTimer();
        const ti = {
          noSessionId: zi,
          activityTimeout: di,
          sessionPastMaximumLength: Zi,
          crossTabAdoption: Qi
        };
        return Xi && this._sessionIdChangedHandlers.forEach((ii => ii(li, Si, ti))), {
          sessionId: li,
          windowId: Si,
          sessionStartTimestamp: Oi,
          changeReason: Xi ? ti : void 0,
          lastActivityTimestamp: vi
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const ii = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: ii
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Lv = function(ii, ui) {
      if (!ii) return !1;
      const Ui = ii.userAgent;
      if (Ui && wU(Ui, ui)) return !0;
      try {
        const Ui = null == ii ? void 0 : ii.userAgentData;
        if ((null == Ui ? void 0 : Ui.brands) && Ui.brands.some((ii => wU(null == ii ? void 0 : ii.brand, ui)))) return !0
      } catch (ii) {}
      return !!ii.webdriver
    };

    function Cv() {
      return (Cv = MU((function*() {
        const ii = null == iU ? void 0 : iU.userAgentData;
        if (null == ii ? void 0 : ii.getHighEntropyValues) try {
          const ui = yield ii.getHighEntropyValues(["model"]), Ui = null == ui ? void 0 : ui.model;
          return gU(Ui) && Ui.length > 0 ? Ui : void 0
        } catch (ii) {
          return void cm.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ii)
        }
      }))).apply(this, arguments)
    }

    function iS(ii, ui) {
      let Ui = `$survey_${ui}/${ii.id}`;
      return ii.current_iteration && ii.current_iteration > 0 && (Ui = `$survey_${ui}/${ii.id}/${ii.current_iteration}`), Ui
    }

    function uS(ii) {
      var ui;
      return !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.events) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length)
    }
    const US = (ii, ui) => {
        if (!(ii => {
            try {
              new RegExp(ii)
            } catch (ii) {
              return !1
            }
            return !0
          })(ui)) return !1;
        try {
          return new RegExp(ui).test(ii)
        } catch (ii) {
          return !1
        }
      },
      eS = ii => ii.toLowerCase(),
      RS = {
        exact: (ii, ui) => ui.some((ui => ii.some((ii => ui === ii)))),
        is_not: (ii, ui) => ui.every((ui => ii.every((ii => ui !== ii)))),
        regex: (ii, ui) => ui.some((ui => ii.some((ii => US(ui, ii))))),
        not_regex: (ii, ui) => ui.every((ui => ii.every((ii => !US(ui, ii))))),
        icontains: (ii, ui) => ui.map(eS).some((ui => ii.map(eS).some((ii => ui.includes(ii))))),
        not_icontains: (ii, ui) => ui.map(eS).every((ui => ii.map(eS).every((ii => !ui.includes(ii))))),
        gt: (ii, ui) => ui.some((ui => {
          const Ui = parseFloat(ui);
          return !isNaN(Ui) && ii.some((ii => Ui > parseFloat(ii)))
        })),
        lt: (ii, ui) => ui.some((ui => {
          const Ui = parseFloat(ui);
          return !isNaN(Ui) && ii.some((ii => Ui < parseFloat(ii)))
        }))
      };

    function WS(ii, ui) {
      return !ii || Object.entries(ii).every((ii => {
        let [Ui, ei] = ii;
        const Ri = null == ui ? void 0 : ui[Ui];
        if (null == Ri) return !1;
        const Wi = RS[ei.operator];
        return !!Wi && Wi(ei.values.map(String), [String(Ri)])
      }))
    }

    function mS(ii, ui, Ui) {
      return cG({
        distinct_id: ii,
        userPropertiesToSet: ui,
        userPropertiesToSetOnce: Ui
      })
    }
    const lS = "custom",
      GS = "i.posthog.com",
      IS = /^\/static\//,
      vS = ["/s/", "/e/", "/i/"];
    var SS = class {
      constructor(ii) {
        this._regionCache = {}, this.instance = ii
      }
      get apiHost() {
        const ii = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === ii ? "https://us.i.posthog.com" : ii
      }
      get flagsApiHost() {
        const ii = this.instance.config.flags_api_host;
        return ii ? ii.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var ii;
        let ui = null === (ii = this.instance.config.ui_host) || void 0 === ii ? void 0 : ii.replace(/\/$/, "");
        return ui || (ui = this.apiHost.replace(`.${GS}`, ".posthog.com")), "https://app.posthog.com" === ui ? "https://us.posthog.com" : ui
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : lS), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ii) {
        if (!IS.test(ii)) return;
        const ui = this.instance.config.asset_host;
        return "string" == typeof ui && ui.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ii) {
        const ui = oG(ii);
        return ui ? ui.protocol + "//" + ui.host + ui.pathname : void 0
      }
      _prepareEndpoint(ii, ui, Ui) {
        if ("ui" === ii) return Ui;
        let ei = Ui;
        const Ri = this.instance.config.rewriteRequestPath;
        if (Ri) {
          var Wi;
          const ii = (null === (Wi = oG(Ui)) || void 0 === Wi ? void 0 : Wi.href) || Ui;
          ei = Ri(new URL(ii)).toString()
        }
        if (Ri && "api" === ii && vS.some((ii => 0 === ui.indexOf(ii)))) {
          const ii = this._urlKey(ei);
          if (ii) {
            const ui = this.apiHost;
            let Ui = this._ingestionEndpoints;
            (null == Ui ? void 0 : Ui.apiHost) === ui && Ui.rewriteRequestPath === Ri || (Ui = {
              apiHost: ui,
              rewriteRequestPath: Ri,
              urls: new Set
            }, this._ingestionEndpoints = Ui), Ui.urls.add(ii)
          }
        }
        return ei
      }
      isIngestionEndpoint(ii) {
        const ui = this._ingestionEndpoints,
          Ui = this._urlKey(ii);
        return (null == ui ? void 0 : ui.apiHost) === this.apiHost && ui.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Ui && ui.urls.has(Ui)
      }
      endpointFor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (ui && (ui = "/" === ui[0] ? ui : `/${ui}`), "ui" === ii) return this._prepareEndpoint(ii, ui, this.uiHost + ui);
        if ("flags" === ii) return this._prepareEndpoint(ii, ui, this.flagsApiHost + ui);
        if ("assets" === ii) {
          const Ui = this._staticAssetHostOverride(ui);
          if (Ui) return this._prepareEndpoint(ii, ui, `${Ui}${ui}`)
        }
        if (this.region === lS) return this._prepareEndpoint(ii, ui, this.apiHost + ui);
        const Ui = GS + ui;
        switch (ii) {
          case "assets":
            return this._prepareEndpoint(ii, ui, `https://${this.region}-assets.${Ui}`);
          case "api":
            return this._prepareEndpoint(ii, ui, `https://${this.region}.${Ui}`)
        }
      }
    };
    const PS = om("[Surveys]"),
      DS = ii => {
        try {
          const ui = (ii => ((ii, ui) => `seenSurvey_${function(ii){return ii.current_iteration&&ii.current_iteration>0?`${ii.id}_${ii.current_iteration}`:ii.id}(ui)}`)(0, ii))(ii);
          if (localStorage.getItem(ui)) return;
          localStorage.setItem(ui, "true")
        } catch (ii) {
          PS.error("Failed to persist survey seen state", ii)
        }
      },
      ZS = [OI, TI, tI],
      XS = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: nI
      },
      QS = om("[PostHog ExternalIntegrations]"),
      zS = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var YS = class {
      constructor(ii) {
        this._instance = ii
      }
      _loadScript(ii, ui) {
        var Ui, ei;
        null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, ii, (ii => {
          if (ii) return QS.error("failed to load script", ii);
          ui()
        }))
      }
      startIfEnabledOrStop() {
        var ii;
        for (const [Ri, Wi] of Object.entries(null !== (ii = this._instance.config.integrations) && void 0 !== ii ? ii : {})) {
          var ui, Ui, ei;
          Wi && !(null === (ui = IU.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.integrations) || void 0 === ui ? void 0 : ui[Ri]) && this._loadScript(zS[Ri], (() => {
            var ii;
            null === (ii = IU.__PosthogExtensions__) || void 0 === ii || null === (ii = ii.integrations) || void 0 === ii || null === (ii = ii[Ri]) || void 0 === ii || ii.start(this._instance)
          })), !Wi && (null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (Ui = Ui.integrations) || void 0 === Ui ? void 0 : Ui[Ri]) && (null === (ei = IU.__PosthogExtensions__) || void 0 === ei || null === (ei = ei.integrations) || void 0 === ei || null === (ei = ei[Ri]) || void 0 === ei || ei.stop())
        }
      }
    };
    const dS = "autocapture",
      sS = "featureFlags",
      OS = "logs",
      tS = "surveys";
    var TS = class {
        constructor(ii) {
          this._instance = ii
        }
        initialize() {}
        get(ii) {
          const ui = this._instance.persistence;
          if ("string" == typeof ii) return null == ui ? void 0 : ui.get_property(ii);
          const Ui = {};
          for (const ei of ii) {
            const ii = null == ui ? void 0 : ui.get_property(ei);
            hU(ii) || (Ui[ei] = ii)
          }
          return Ui
        }
        set(ii, ui) {
          var Ui;
          null === (Ui = this._instance.persistence) || void 0 === Ui || Ui.register("string" == typeof ii ? {
            [ii]: ui
          } : ii)
        }
        remove(ii) {
          var ui;
          null === (ui = this._instance.persistence) || void 0 === ui || ui.unregister(ii)
        }
      },
      qS = class {
        constructor(ii) {
          this.instance = ii, this._logger = cm, this.kv = new TS(ii), this.onEvent = ii => HI(this.instance._addCaptureHook(((ui, Ui) => {
            if (Ui) try {
              ii({
                event: ui,
                properties: Ui.properties
              })
            } catch (ii) {
              this._logger.error("Browser extension event listener failed", ii)
            }
          }))), this.onRemoteConfig = ii => {
            const ui = ui => {
                try {
                  ii(ui)
                } catch (ii) {
                  this._logger.error("Browser extension remote config listener failed", ii)
                }
              },
              Ui = this.instance._internalEventEmitter.on("extensionsRemoteConfig", ui);
            return this.instance._lastRemoteConfig && ui(this.instance._lastRemoteConfig), HI(Ui)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var ii;
          return null !== (ii = this.instance.get_property("$device_id")) && void 0 !== ii ? ii : this.distinctId
        }
        get deviceId() {
          const ii = this.instance.get_property(qi);
          return "string" == typeof ii ? ii : void 0
        }
        get library() {
          return {
            name: Wi.LIB_NAME,
            version: Wi.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ii, ui;
          return null !== (ii = null === (ui = this.instance.persistence) || void 0 === ui ? void 0 : ui.get_initial_props()) && void 0 !== ii ? ii : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ii, ui, Ui, ei, Ri;
            const Wi = null === (ii = this.instance.sessionManager) || void 0 === ii ? void 0 : ii.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (ui = null == Wi ? void 0 : Wi.sessionId) && void 0 !== ui ? ui : "",
              windowId: null !== (Ui = null == Wi ? void 0 : Wi.windowId) && void 0 !== Ui ? Ui : "",
              sessionStartTimestamp: null !== (ei = null == Wi ? void 0 : Wi.sessionStartTimestamp) && void 0 !== ei ? ei : 0,
              lastActivityTimestamp: null !== (Ri = null == Wi ? void 0 : Wi.lastActivityTimestamp) && void 0 !== Ri ? Ri : 0
            }
          } catch (ii) {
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
          return tU(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ii) {
          let ui;
          switch (ii) {
            case sS:
            case "featureFlagsCommon":
              ui = this.instance.featureFlags;
              break;
            case OS:
              ui = this.instance.logs;
              break;
            case tS:
              ui = this.instance.surveys;
              break;
            case dS:
              ui = this.instance.autocapture
          }
          return ui
        }
        capture(ii, ui, Ui) {
          Ui ? this.instance.capture(ii, ui, {
            timestamp: Ui.timestamp,
            uuid: Ui.uuid,
            $set: Ui.set,
            $set_once: Ui.setOnce
          }) : this.instance.capture(ii, ui)
        }
        registerDynamicEventProperties(ii) {
          return HI(this.instance._registerExtensionEventProperties(ii))
        }
        sendRequest(ii) {
          var ui = this;
          return MU((function*(ii) {
            let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var ei;
            const Ri = null !== (ei = Ui.target) && void 0 !== ei ? ei : "api",
              Wi = ui.instance.requestRouter.endpointFor(Ri, ii),
              mi = "api" === Ri && "/i/v1/logs" === ii,
              li = {
                method: Ui.method,
                url: Ui.query ? hv(Wi, Ui.query) : Wi,
                data: Ui.body,
                headers: Ui.headers,
                timeout: Ui.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Ui.transport,
                compression: Ui.compression,
                compressionFallback: "flags" === Ui.target && "best-available" === Ui.compression ? SU.Base64 : void 0,
                timestampMode: Ui.sentAt
              };
            return mi && (li.batchKey = "logs"), "sendBeacon" === Ui.transport ? (ui.instance._send_request(li), {
              statusCode: 202
            }) : new Promise((ii => {
              li.callback = ii, ui.instance._send_request(li)
            }))
          })).apply(this, arguments)
        }
      };
    const hS = {};
    let gS = 0;
    const rS = () => {},
      kS = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      jS = "Surveys module not available",
      nS = "sanitize_properties is deprecated. Use before_send instead",
      VS = "Invalid value for property_denylist config: ",
      HS = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      ES = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      fS = ii => "$" === ii.charAt(0) && !ZU(ES, ii),
      NS = /^[A-Za-z0-9_-]{1,400}$/,
      yS = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      KS = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      cS = ["token", "distinct_id", ku],
      oS = "posthog",
      FS = ii => {
        const ui = {};
        return ii && "unset" !== ii ? ("2025-11-30" > ii || (ui.strictMinimumDuration = !0), "2026-05-30" > ii || (ui.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ii || (ui.streamNetworkBody = !0), "2026-08-30" > ii || (ui.captureJsonLd = !0), ui) : ui
      },
      xS = ii => {
        var ui;
        return sR({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Bm(null == uU ? void 0 : uU.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: rS,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != ii ? ii : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: UU && gU(null == UU ? void 0 : UU.search) && -1 !== UU.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Lu || null === (ui = Lu.location) || void 0 === ui ? void 0 : ui.protocol),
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
          on_request_error(ii) {
            cm.error("Bad HTTP status: " + ii.statusCode + " " + ii.text)
          },
          get_device_id: ii => ii,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Mu,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: rS
        }, (ii => ({
          rageclick: ii && ii >= "2026-05-30" ? {
            content_ignorelist: Jl,
            ignore_text_selection: !0
          } : !ii || "2025-11-30" > ii || {
            content_ignorelist: !0
          },
          capture_pageview: !ii || "2025-05-24" > ii || "history_change",
          session_recording: FS(ii),
          external_scripts_inject_target: ii && ii >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ii && ii >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ii && ii >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ii || "2026-05-30" > ii),
          detect_google_search_app: !(!ii || "2026-05-30" > ii),
          disable_capture_url_hashes: !(!ii || "2026-06-25" > ii),
          cookieWinsOnConflict: !(!ii || "unset" === ii || "2026-08-29" > ii)
        }))(ii))
      },
      aS = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      AS = ii => {
        const ui = {};
        for (const [Ri, Wi] of aS) hU(ii[Ri]) || (ui[Wi] = ii[Ri]);
        const Ui = am({}, ui, ii),
          ei = ii.__preview_external_dependency_versioned_paths;
        return hU(ei) || (hU(ii.strict_script_versioning) && (Ui.strict_script_versioning = !!ei), gU(ei) && hU(ii.asset_host) && (Ui.asset_host = ei)), OU(ii.property_blacklist) && (hU(ii.property_denylist) ? Ui.property_denylist = ii.property_blacklist : OU(ii.property_denylist) ? Ui.property_denylist = [...ii.property_blacklist, ...ii.property_denylist] : cm.error(VS + ii.property_denylist)), Ui
      };
    var MS = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ii) {
          cm.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ii
        }
      },
      bS = class ii {
        _removeExtension(ii) {
          if (!ii) return;
          const ui = this._extensions.indexOf(ii); - 1 !== ui && this._extensions.splice(ui, 1)
        }
        _replaceExtension(ii, ui) {
          var Ui;
          return this._removeExtension(ii), this._extensions.push(ui), null === (Ui = ui.initialize) || void 0 === Ui || Ui.call(ui), ui
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const ii = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!ii && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let ui, Ui, ei;
          ii ? (ui = `persistence is set to '${this.config.persistence}'`, Ui = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", ei = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (ui = "persistence is disabled (disable_persistence is true)", Ui = "on every page load", ei = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${ui} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Ui}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${ei}`)
        }
        _syncCookielessIdentity() {
          const ii = this.persistence;
          if (!ii || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ii.load(!0);
          const ui = this.get_distinct_id();
          if (!ui || "$posthog_cookieless" === ui) {
            const ui = this.config.get_device_id(Wl());
            this.register({
              distinct_id: ui,
              $device_id: ui
            }), ii.set_property(su, au)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ii, ui;
          return null !== (ii = null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.hasLoadedFlags) && void 0 !== ii && ii
        }
        get flagsEndpointWasHit() {
          var ii, ui;
          return null !== (ii = null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.hasLoadedFlags) && void 0 !== ii && ii
        }
        constructor() {
          var ui;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new MS, this._personProcessingSetOncePropertiesSent = !1, this.version = Wi.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Jv, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = xS(), this.SentryIntegration = kG, this.sentryIntegration = ii => function(ii, ui) {
            const Ui = rG(ii, ui);
            return {
              name: gG,
              processEvent: ii => Ui(ii)
            }
          }(this, ii), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Av(this), this.pageViewManager = new jG(this), this.rateLimiter = new KI(this), this.requestRouter = new SS(this), this.consent = new rl(this), this.externalIntegrations = new YS(this);
          const Ui = null !== (ui = ii.__defaultExtensionClasses) && void 0 !== ui ? ui : {};
          this.featureFlags = Ui.featureFlags && new Ui.featureFlags(this), this.toolbar = Ui.toolbar && new Ui.toolbar(this), this.surveys = Ui.surveys && new Ui.surveys(this), this.conversations = Ui.conversations && new Ui.conversations(this), this.logs = Ui.logs && new Ui.logs(this), this.metrics = Ui.metrics && new Ui.metrics(this), this.experiments = Ui.experiments && new Ui.experiments(this), this.exceptions = Ui.exceptions && new Ui.exceptions(this), this.people = {
            set: (ii, ui, Ui) => {
              const ei = gU(ii) ? {
                [ii]: ui
              } : ii;
              this.setPersonProperties(ei), null == Ui || Ui({})
            },
            set_once: (ii, ui, Ui) => {
              const ei = gU(ii) ? {
                [ii]: ui
              } : ii;
              this.setPersonProperties(void 0, ei), null == Ui || Ui({})
            }
          }, this.on("eventCaptured", (ii => cm.info(`send "${null==ii?void 0:ii.event}"`, ii)))
        }
        init(ui, Ui, ei) {
          if (ei && ei !== oS) {
            var Ri;
            const Wi = null !== (Ri = hS[ei]) && void 0 !== Ri ? Ri : new ii;
            return Wi._init(ui, Ui, ei), hS[ei] = Wi, hS[oS][ei] = Wi, Wi
          }
          return this._init(ui, Ui, ei)
        }
        _init(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          var ei, Ri, mi;
          const li = gU(ii) ? ii.trim() : "";
          if (!li) return cm.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Gi;
          if (this.__loaded) return li !== (null === (Gi = this.config) || void 0 === Gi ? void 0 : Gi.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${li}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = xS(ui.defaults), ui.debug = this._checkLocalStorageForDebug(ui.debug), this._originalUserConfig = ui, this._triggered_notifs = [], ui.person_profiles ? this._initialPersonProfilesConfig = ui.person_profiles : ui.process_person && (this._initialPersonProfilesConfig = ui.process_person);
          const Ii = xS(ui.defaults),
            vi = AS(ui),
            Si = am({}, Ii, vi, {
              name: Ui,
              token: li
            });
          TU(Ii.rageclick) && TU(vi.rageclick) && (Si.rageclick = am({}, Ii.rageclick, vi.rageclick)), TU(Ii.session_recording) && TU(vi.session_recording) && (Si.session_recording = am({}, Ii.session_recording, vi.session_recording)), this.set_config(Si), this.config.on_xhr_error && cm.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = ui.disable_compression ? void 0 : YI.GZipJS;
          const Pi = this._is_persistence_disabled(),
            Di = !this._inCookielessMode();
          if (this.persistence = new zI(this.config, Pi, !0, Di), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new zI(sR(sR({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Pi, !1, Di), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Pi && gl._is_supported()) {
            const ii = gl._parse(this._sessionRegisteredPropertiesStorageKey);
            OU(ii) && ii.forEach((ii => {
              gU(ii) && this._sessionRegisteredPropKeys.add(ii)
            }))
          } else gl._remove(this._sessionRegisteredPropertiesStorageKey);
          const Zi = sR({}, this.persistence.props),
            Xi = sR({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Fv(((ii, ui) => this._send_retriable_request(ii, ui)), this.config.request_queue_config), this._retryQueue = new av(this), this.__request_queue = [];
          const Qi = this._inCookielessMode();
          Qi || (this.sessionManager = new pv(this), this.sessionPropsManager = new bv(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ii, ui, Ui) => {
            ((null == Ui ? void 0 : Ui.activityTimeout) || (null == Ui ? void 0 : Ui.sessionPastMaximumLength) || (null == Ui ? void 0 : Ui.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (cm.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Qi)
          }), 0)) : (cm.info("Initializing extensions synchronously"), this._initExtensions(Qi)), Wi.DEBUG = Wi.DEBUG || this.config.debug, Wi.DEBUG && cm.info("Starting in debug mode", {
            this: this,
            config: ui,
            thisC: sR({}, this.config),
            p: Zi,
            s: Xi
          }), this.config.identity_distinct_id && !(null === (ei = ui.bootstrap) || void 0 === ei ? void 0 : ei.distinctID) && (ui.bootstrap = sR(sR({}, ui.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const zi = null === (Ri = ui.bootstrap) || void 0 === Ri ? void 0 : Ri.distinctID;
          if (this._hasStableInitialDistinctId = !!zi && !rU(zi), null === (mi = ui.bootstrap) || void 0 === mi ? void 0 : mi.distinctID) {
            const ii = ui.bootstrap.distinctID,
              Ui = this.get_distinct_id(),
              ei = this.persistence.get_property(su);
            if (ui.bootstrap.isIdentifiedID && null != Ui && Ui !== ii && "anonymous" === ei) this.identify(ii);
            else if (ui.bootstrap.isIdentifiedID && null != Ui && Ui !== ii && "identified" === ei) cm.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Ui = this.config.get_device_id(Wl()),
                ei = ui.bootstrap.isIdentifiedID ? Ui : ii;
              this.persistence.set_property(su, ui.bootstrap.isIdentifiedID ? Au : au), this.register({
                distinct_id: ii,
                $device_id: ei
              })
            }
          }
          if (Qi) this.register_once({
            distinct_id: ru,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ii = this.config.get_device_id(Wl());
            this.register_once({
              distinct_id: ii,
              $device_id: ii
            }, ""), this.persistence.set_property(su, au)
          }
          return pm(Lu, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), pm(Lu, "pageshow", (() => {
            var ii;
            this._isPageUnloading = !1, this._isShutdown || null === (ii = this._retryQueue) || void 0 === ii || ii.resume()
          })), ui.segment ? hG(this, (() => this._loaded())) : this._loaded(), tU(this.config._onCapture) && this.config._onCapture !== rS && (cm.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ii => this.config._onCapture(ii.event, ii)))), this.config.ip && cm.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Cv.apply(this, arguments)
          }().then((ii => {
            ii && this.register({
              [gi]: ii
            })
          })).catch(rS), this
        }
        _isSharedExtension(ii) {
          const ui = ii;
          return gU(ui.name) && tU(ui.setup)
        }
        _enrollExtension(ii, ui) {
          var Ui = this;
          this._isSharedExtension(ii) ? ui.push(MU((function*() {
            try {
              yield ii.setup(Ui._getBrowserClientAdapter())
            } catch (Ui) {
              cm.error(`Failed to set up extension "${ii.name}"`, Ui);
              try {
                var ui;
                yield null === (ui = ii.dispose) || void 0 === ui ? void 0 : ui.call(ii)
              } catch (ui) {
                cm.error(`Failed to dispose extension "${ii.name}"`, ui)
              }
            }
          }))) : this._extensions.push(ii)
        }
        _enrollFeatureFlags() {
          var ui, Ui, ei, Ri = this;
          const Wi = null !== (ui = null === (Ui = this.config.__extensionClasses) || void 0 === Ui ? void 0 : Ui.featureFlags) && void 0 !== ui ? ui : null === (ei = ii.__defaultExtensionClasses) || void 0 === ei ? void 0 : ei.featureFlags;
          var mi, li, Gi;
          if (Wi)
            if (this.featureFlags && this.featureFlags instanceof Wi || (null === (mi = this._featureFlagsReloadingUnsubscribe) || void 0 === mi || mi.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Wi(this)), tU(this.featureFlags.onReloading) && tU(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ii = this.featureFlags;
                MU((function*() {
                  try {
                    yield ii.setup(Ri._getBrowserClientAdapter())
                  } catch (ui) {
                    cm.error("Failed to set up feature flags", ui);
                    const ei = Ri._featureFlagsReloadingUnsubscribe;
                    Ri._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == ei || ei()
                    } catch (ii) {
                      cm.error("Failed to unsubscribe feature flag reloading", ii)
                    }
                    try {
                      yield ii.dispose()
                    } catch (ii) {
                      cm.error("Failed to dispose feature flags", ii)
                    }
                  }
                }))()
              }
            } else null === (li = (Gi = this.featureFlags).initialize) || void 0 === li || li.call(Gi)
        }
        _initExtensions(ui) {
          const Ui = performance.now(),
            ei = sR(sR({}, ii.__defaultExtensionClasses), this.config.__extensionClasses),
            Ri = [];
          var Wi, mi, li, Gi, Ii, vi, Si, Pi;
          ei.exceptions && this._extensions.push(this.exceptions = null !== (Wi = this.exceptions) && void 0 !== Wi ? Wi : new ei.exceptions(this)), ei.historyAutocapture && this._extensions.push(this.historyAutocapture = new ei.historyAutocapture(this)), ei.tracingHeaders && this._extensions.push(this.tracingHeaders = new ei.tracingHeaders(this)), ei.siteApps && this._extensions.push(this.siteApps = new ei.siteApps(this)), ei.sessionRecording && !ui && this._extensions.push(this.sessionRecording = new ei.sessionRecording(this)), this.config.disable_scroll_properties || Ri.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), ei.autocapture && this._enrollExtension(this.autocapture = new ei.autocapture(this), Ri), ei.surveys && this._enrollExtension(this.surveys = null !== (mi = this.surveys) && void 0 !== mi ? mi : new ei.surveys(this), Ri), ei.logs && this._enrollExtension(this.logs = null !== (li = this.logs) && void 0 !== li ? li : new ei.logs(this), Ri), ei.metrics && this._extensions.push(this.metrics = null !== (Gi = this.metrics) && void 0 !== Gi ? Gi : new ei.metrics(this)), ei.conversations && this._extensions.push(this.conversations = null !== (Ii = this.conversations) && void 0 !== Ii ? Ii : new ei.conversations(this)), ei.productTours && this._extensions.push(this.productTours = new ei.productTours(this)), ei.heatmaps && this._extensions.push(this.heatmaps = new ei.heatmaps(this)), ei.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new ei.webVitalsAutocapture(this)), ei.exceptionObserver && this._extensions.push(this.exceptionObserver = new ei.exceptionObserver(this)), ei.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new ei.deadClicksAutocapture(this, tG)), ei.toolbar && this._extensions.push(this.toolbar = null !== (vi = this.toolbar) && void 0 !== vi ? vi : new ei.toolbar(this)), ei.experiments && this._extensions.push(this.experiments = null !== (Si = this.experiments) && void 0 !== Si ? Si : new ei.experiments(this)), ei.webMCP && this._extensions.push(this.webMCP = null !== (Pi = this.webMCP) && void 0 !== Pi ? Pi : new ei.webMCP(this)), this._extensions.forEach((ii => {
            ii.initialize && Ri.push((() => {
              var ui;
              null === (ui = ii.initialize) || void 0 === ui || ui.call(ii)
            }))
          })), Ri.push((() => {
            if (this._pendingRemoteConfig) {
              const ii = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((ui => {
                var Ui;
                return null === (Ui = ui.onRemoteConfig) || void 0 === Ui ? void 0 : Ui.call(ui, ii)
              }))
            }
          })), this._processInitTaskQueue(Ri, Ui)
        }
        _processInitTaskQueue(ii, ui) {
          for (; ii.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - ui >= 30 && ii.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ii, ui)
            }), 0));
            const Ui = ii.shift();
            if (Ui) try {
              Ui()
            } catch (ii) {
              cm.error("Error initializing extension:", ii)
            }
          }
          const Ui = Math.round(performance.now() - ui);
          this.register_for_session({
            [ju]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [nu]: Ui
          }), this.config.__preview_deferred_init_extensions && cm.info(`PostHog extensions initialized (${Ui}ms)`)
        }
        _onRemoteConfig(ii) {
          if (!uU || !uU.body) return cm.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ii)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ii), this._lastRemoteConfig = ii, this.compression = void 0, ii.ok) {
            var ui;
            const Ui = ii.config;
            Ui.supportedCompression && !this.config.disable_compression && (this.compression = ZU(Ui.supportedCompression, YI.GZipJS) ? YI.GZipJS : ZU(Ui.supportedCompression, YI.Base64) ? YI.Base64 : void 0), (null === (ui = Ui.analytics) || void 0 === ui ? void 0 : ui.endpoint) && (this.analyticsDefaultEndpoint = Ui.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Mu
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ii), this._extensions.forEach((ui => {
            var Ui;
            return null === (Ui = ui.onRemoteConfig) || void 0 === Ui ? void 0 : Ui.call(ui, ii)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ii) {
            cm.critical("`loaded` function failed", ii)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == UU ? void 0 : UU.hostname)) {
            const ii = UU.hostname,
              ui = this.config.internal_or_test_user_hostname;
            ("string" == typeof ui ? ii === ui : ui.test(ii)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new oI(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ii;
          this.is_capturing() && this.config.request_batching && (null === (ii = this._requestQueue) || void 0 === ii || ii.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Fm(this.__request_queue, (ii => this._send_retriable_request(ii))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ii, ui, Ui, ei, Ri, Wi;
          this._isPageUnloading = !0, null === (ii = this.surveys) || void 0 === ii || null === (ui = ii.handlePageUnload) || void 0 === ui || ui.call(ii), null === (Ui = this.metrics) || void 0 === Ui || Ui.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(wu), null === (ei = this.logs) || void 0 === ei || ei.flushLogs("sendBeacon"), null === (Ri = this._requestQueue) || void 0 === Ri || Ri.unload(), null === (Wi = this._retryQueue) || void 0 === Wi || Wi.unload()) : this._shouldCapturePageleave() && this.capture(wu, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ii) {
          ov(this, ii)
        }
        _send_retriable_request(ii, ui) {
          this._retryQueue ? this._retryQueue.retriableRequest(ii, ui) : this._send_request(ui ? sR(sR({}, ii), {}, {
            transport: ui
          }) : ii)
        }
        _execute_array(ii) {
          gS++;
          try {
            let ui;
            const Ui = [],
              ei = [],
              Ri = [];
            Fm(ii, (ii => {
              if (ii)
                if (ui = ii[0], OU(ui)) Ri.push(ii);
                else if (tU(ii)) try {
                ii.call(this)
              } catch (ui) {
                cm.error("Error executing queued PostHog call", ii, ui)
              } else OU(ii) && "alias" === ui ? Ui.push(ii) : OU(ii) && -1 !== ui.indexOf("capture") && tU(this[ui]) ? Ri.push(ii) : ei.push(ii)
            }));
            const Wi = function(ii, ui) {
              Fm(ii, (function(ii) {
                try {
                  if (OU(ii[0])) {
                    let Ui = ui;
                    xm(ii, (function(ii) {
                      Ui = Ui[ii[0]].apply(Ui, ii.slice(1))
                    }))
                  } else ui[ii[0]].apply(ui, ii.slice(1))
                } catch (ui) {
                  cm.error("Error executing queued PostHog call", ii, ui)
                }
              }))
            };
            Wi(Ui, this), Wi(ei, this), Wi(Ri, this)
          } finally {
            gS--
          }
        }
        push(ui) {
          if (gS > 0 && OU(ui) && gU(ui[0])) {
            const Ui = ii.prototype[ui[0]];
            tU(Ui) && Ui.apply(this, ui.slice(1))
          } else this._execute_array([ui])
        }
        get _facebookClickIdChannel() {
          return {
            property: ji,
            persistenceKey: ni,
            cookieName: "_fbc",
            pattern: yS,
            register: (ii, ui) => {
              var Ui;
              return null === (Ui = this.persistence) || void 0 === Ui ? void 0 : Ui.register({
                [ni]: {
                  value: ii,
                  delivered: ui
                }
              })
            },
            unregister: () => {
              var ii;
              return null === (ii = this.persistence) || void 0 === ii ? void 0 : ii.unregister(ni)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Vi,
            persistenceKey: Hi,
            cookieName: "_fbp",
            pattern: KS,
            register: (ii, ui) => {
              var Ui;
              return null === (Ui = this.persistence) || void 0 === Ui ? void 0 : Ui.register({
                [Hi]: {
                  value: ii,
                  delivered: ui
                }
              })
            },
            unregister: () => {
              var ii;
              return null === (ii = this.persistence) || void 0 === ii ? void 0 : ii.unregister(Hi)
            }
          }
        }
        _getPersistedMetaIdentifier(ii) {
          var ui;
          const Ui = null === (ui = this.persistence) || void 0 === ui ? void 0 : ui.get_property(ii.persistenceKey);
          return gU(Ui) && ii.pattern.test(Ui) ? {
            value: Ui,
            delivered: !1
          } : TU(Ui) && gU(Ui.value) && ii.pattern.test(Ui.value) ? {
            value: Ui.value,
            delivered: !0 === Ui.delivered
          } : void 0
        }
        _storeMetaIdentifier(ii, ui, Ui) {
          return ui === (null == Ui ? void 0 : Ui.value) ? {
            value: ui,
            pending: !Ui.delivered
          } : (ii.register(ui, !1), {
            value: ui,
            pending: !0
          })
        }
        _readMetaCookie(ii) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const ui = Cm(ii.cookieName);
          return gU(ui) && ii.pattern.test(ui) ? ui : void 0
        }
        _updateFacebookClickId(ii, ui, Ui, ei) {
          if (!this.persistence) return;
          const Ri = this._facebookClickIdChannel;
          this.persistence.refreshKey(Ri.persistenceKey);
          const Wi = this._getPersistedMetaIdentifier(Ri);
          if (ei) return void Ri.unregister();
          if (Ui) return gU(ui) && yS.test(ui) ? this._storeMetaIdentifier(Ri, ui, Wi) : void Ri.unregister();
          const mi = gU(ii) && NS.test(ii) ? ii : void 0,
            li = this._readMetaCookie(Ri);
          return li && ((ii, ui, Ui) => {
            const ei = ii.split(".");
            if (ui) return ei[3] === ui;
            if (!Ui) return !0;
            const Ri = Ui.value.split(".");
            return ei[3] === Ri[3] || Number(ei[2]) > Number(Ri[2])
          })(li, mi, Wi) ? this._storeMetaIdentifier(Ri, li, Wi) : mi ? (null == Wi ? void 0 : Wi.value.split(".")[3]) === mi ? {
            value: Wi.value,
            pending: !Wi.delivered
          } : this._storeMetaIdentifier(Ri, `fb.1.${Date.now()}.${mi}`, Wi) : Wi ? {
            value: Wi.value,
            pending: !Wi.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ii, ui, Ui) {
          if (!this.persistence) return;
          const ei = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(ei.persistenceKey);
          const Ri = this._getPersistedMetaIdentifier(ei);
          if (Ui) return void ei.unregister();
          if (ui) return gU(ii) && KS.test(ii) ? this._storeMetaIdentifier(ei, ii, Ri) : void ei.unregister();
          const Wi = this._readMetaCookie(ei);
          return Wi ? this._storeMetaIdentifier(ei, Wi, Ri) : Ri ? {
            value: Ri.value,
            pending: !Ri.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ii, ui) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ii.persistenceKey);
          const Ui = this._getPersistedMetaIdentifier(ii);
          (null == Ui ? void 0 : Ui.value) !== ui || Ui.delivered || ii.register(ui, !0)
        }
        capture(ii, ui, Ui) {
          var ei, Ri;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void cm.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (hU(ii) || !gU(ii)) return void cm.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ii && this._inCookielessMode()) return;
          const Wi = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Wi && !this.config.__preview_capture_bot_pageviews) return;
          const mi = (null == Ui ? void 0 : Ui.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == mi ? void 0 : mi.isRateLimited) return void cm.critical("This capture call is ignored due to client rate limiting.");
          let li;
          (null == ui ? void 0 : ui.$current_url) && !gU(null == ui ? void 0 : ui.$current_url) && (cm.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == ui || delete ui.$current_url), "$exception" !== ii || (null == Ui ? void 0 : Ui._originatedFromCaptureException) || cm.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (li = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Gi = new Date,
            Ii = (null == Ui ? void 0 : Ui.timestamp) || Gi,
            vi = vR(null == Ui ? void 0 : Ui.uuid, Wl);
          let Si = {
            uuid: vi,
            event: ii,
            properties: this.calculateEventProperties(ii, ui || {}, Ii, vi)
          };
          "$pageview" === ii && this.config.__preview_capture_bot_pageviews && Wi && (Si.event = "$bot_pageview", Si.properties.$browser_type = "bot"), mi && (Si.properties.$lib_rate_limit_remaining_tokens = mi.remainingTokens);
          const Pi = "$feature_flag_called" === ii && !1 === Si.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Ui ? void 0 : Ui.$set) && !Pi && (Si.$set = null == Ui ? void 0 : Ui.$set);
          const Di = TU(null == ui ? void 0 : ui.$set) ? ui.$set : void 0,
            Zi = OU(null == ui ? void 0 : ui.$unset) ? ui.$unset : [],
            Xi = (null == Ui ? void 0 : Ui.$unset) || [],
            Qi = ii => {
              var ui;
              const ei = !!(null == Ui ? void 0 : Ui.$set) && ii in Ui.$set;
              return {
                hasProvided: ei || !!Di && ii in Di,
                provided: ei ? null == Ui || null === (ui = Ui.$set) || void 0 === ui ? void 0 : ui[ii] : null == Di ? void 0 : Di[ii],
                unset: -1 !== Zi.indexOf(ii) || -1 !== Xi.indexOf(ii)
              }
            },
            zi = Qi(ji),
            Yi = Qi(Vi),
            di = [{
              channel: this._facebookClickIdChannel,
              hasProvided: zi.hasProvided,
              update: this._updateFacebookClickId(null == li ? void 0 : li.fbclid, zi.provided, zi.hasProvided, zi.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Yi.hasProvided,
              update: this._updateFacebookBrowserId(Yi.provided, Yi.hasProvided, Yi.unset)
            }];
          for (const {
              channel: ji,
              hasProvided: Vi,
              update: Hi
            }
            of di) Hi && !0 === Si.properties.$process_person_profile && Hi.pending && !Vi && !Pi && (Si.$set = sR({
            [ji.property]: Hi.value
          }, Si.$set));
          const si = null == Ui ? void 0 : Ui.$unset;
          si && (Si.$unset = si);
          const Oi = Pi ? void 0 : this._calculate_set_once_properties(null == Ui ? void 0 : Ui.$set_once, ii !== pu, ii === Bu);
          if (Oi && (Si.$set_once = Oi), (null == Ui ? void 0 : Ui._noTruncate) || (ti = this.config.properties_string_max_length, Si = function(ii, ui) {
              const Ui = new Set;
              return function ii(ei, Ri) {
                if (ei !== Object(ei)) return ui ? ui(ei) : ei;
                if (Ui.has(ei)) return;
                let Wi;
                if (Ui.add(ei), OU(ei)) Wi = [], Fm(ei, (ui => {
                  Wi.push(ii(ui))
                }));
                else {
                  const ui = {};
                  xm(KU(ei) ? Jm(ei) : ei, ((ei, Ri) => {
                    Ui.has(ei) || (ui[Ri] = ii(ei, Ri))
                  })), Wi = ui
                }
                return Wi
              }(ii)
            }(Si, (ii => gU(ii) ? ii.slice(0, ti) : ii))), Si.timestamp = Ii, hU(null == Ui ? void 0 : Ui.timestamp) || (Si.properties.$event_time_override_provided = !0, Si.properties.$event_time_override_system_time = Gi), Pi && (Si.properties = function(ii) {
              let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Ui = {},
                ei = ui => {
                  void 0 !== ii[ui] && (Ui[ui] = ii[ui])
                };
              return zW.forEach(ei), ui.forEach(ei), Ui
            }(Si.properties, cS)), ii === hI || ii === gI) {
            const Ui = null == ui ? void 0 : ui[rI],
              ei = null == ui ? void 0 : ui[kI];
            DS({
              id: Ui,
              current_iteration: ei
            }), Si.$set = sR(sR({}, Si.$set), {}, {
              [iS({
                id: Ui,
                current_iteration: ei
              }, ii === gI ? "responded" : "dismissed")]: !0
            })
          } else ii === qI && (Si.$set = sR(sR({}, Si.$set), {}, {
            [jI]: (new Date).toISOString()
          }));
          var ti;
          if (ii === EI) {
            const ii = null == ui ? void 0 : ui[NI];
            ii && (Si.$set = sR(sR({}, Si.$set), {}, {
              [`${fI}/${ii}`]: (new Date).toISOString()
            }))
          }
          const Ti = sR(sR({}, Si.properties.$set), Si.$set);
          if (qU(Ti) || this.setPersonPropertiesForFlags(Ti), !jU(this.config.before_send)) {
            const ii = this._runBeforeSend(Si);
            if (!ii) return;
            Si = ii, Si.uuid = vR(Si.uuid, Wl)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && fS(ii) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const qi = di.filter((ii => {
            let {
              channel: ui,
              update: Ui
            } = ii;
            var ei, Ri, Wi;
            const mi = null !== (ei = null === (Ri = Si.$set) || void 0 === Ri ? void 0 : Ri[ui.property]) && void 0 !== ei ? ei : TU(null === (Wi = Si.properties) || void 0 === Wi ? void 0 : Wi.$set) ? Si.properties.$set[ui.property] : void 0;
            return (null == Ui ? void 0 : Ui.pending) && mi === Ui.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Si);
          const gi = null !== (ei = null == Ui ? void 0 : Ui._url) && void 0 !== ei ? ei : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            ri = "recordings" === (null == Ui ? void 0 : Ui._batchKey) || /\/s\/(?:\?|$)/.test(gi),
            ki = sR(sR(sR({
              method: "POST",
              url: gi,
              data: Si,
              compression: "best-available",
              preferSyncCompression: null == Ui ? void 0 : Ui.send_instantly,
              timestampMode: ri ? "body" : "capture-body",
              batchKey: null == Ui ? void 0 : Ui._batchKey
            }, ri && (null === (Ri = Si.properties) || void 0 === Ri ? void 0 : Ri.$session_id) ? {
              batchGroup: Si.properties.$session_id + (Si.properties.$window_id ? `-${Si.properties.$window_id}` : "")
            } : {}), (null == Ui ? void 0 : Ui.transport) ? {
              transport: Ui.transport
            } : {}), qi.length ? {
              fireCallbackOnDrop: !0,
              callback: ii => {
                if (ii.statusCode >= 200 && 300 > ii.statusCode)
                  for (const {
                      channel: ui,
                      update: Ui
                    }
                    of qi) this._markMetaIdentifierDelivered(ui, Ui.value)
              }
            } : {});
          if (!this.config.request_batching || Ui && !(null == Ui ? void 0 : Ui._batchKey) || (null == Ui ? void 0 : Ui.send_instantly)) {
            var ni;
            let ii;
            !ki.transport && !ki.callback && qU(null !== (ni = this.config.request_headers) && void 0 !== ni ? ni : {}) && this._isPageUnloading && (ii = "sendBeacon"), this._send_retriable_request(ki, ii)
          } else this._requestQueue.enqueue(ki);
          return Si
        }
        _addCaptureHook(ii) {
          return this.on("eventCaptured", (ui => ii(ui.event, ui)))
        }
        getExtension(ii) {
          var ui;
          return null === (ui = this._browserClientAdapter) || void 0 === ui ? void 0 : ui.getExtension(ii)
        }
        _getBrowserClientAdapter() {
          var ii;
          return null !== (ii = this._browserClientAdapter) && void 0 !== ii ? ii : this._browserClientAdapter = new qS(this)
        }
        _registerExtensionEventProperties(ii) {
          this._extensionEventPropertyProducers.push(ii);
          let ui = !0;
          return () => {
            if (!ui) return;
            ui = !1;
            const Ui = this._extensionEventPropertyProducers.indexOf(ii); - 1 !== Ui && this._extensionEventPropertyProducers.splice(Ui, 1)
          }
        }
        _processCookieIdentityChange() {
          let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ui, Ui, ei;
          return !!(null === (ui = this.persistence) || void 0 === ui ? void 0 : ui.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (ei = this.sessionPersistence) || void 0 === ei || ei.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Ui = this.featureFlags) || void 0 === Ui || Ui.reset(), ii && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ii, ui, Ui, ei, Wi) {
          if (Ui = Ui || new Date, !this.persistence || !this.sessionPersistence) return ui;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const mi = Wi ? void 0 : this.persistence.remove_event_timer(ii);
          let li = sR({}, ui);
          if (li.token = this.config.token, li.$config_defaults = this.config.defaults, this._inCookielessMode() && (li[ku] = !0), "$snapshot" === ii) {
            const ii = sR(sR({}, this.persistence.properties()), this.sessionPersistence.properties());
            return li.distinct_id = ii.distinct_id, (!gU(li.distinct_id) && !nU(li.distinct_id) || rU(li.distinct_id)) && cm.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), li
          }
          const Gi = function(ii, ui, Ui) {
            let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Wi, mi, li, Gi;
            if (!lU) return {};
            const Ii = ii ? [...AG, ...ui || []] : [],
              [vi, Si] = Le(lU),
              [Pi, Di] = function(ii) {
                for (let ui = 0; UR.length > ui; ui++) {
                  const [Ui, ei, Ri] = UR[ui], Wi = ii.match(Ui);
                  if (Wi) {
                    const ui = Ri && ii.match(Ri) || Wi;
                    return [ei, (null == ui ? void 0 : ui[1]) || ""]
                  }
                }
                return ["", ""]
              }(lU),
              Zi = function() {
                const ii = "u" > typeof navigator ? navigator : void 0;
                return (null == ii ? void 0 : ii.brave) ? {
                  brave: !0
                } : {}
              }(),
              Xi = {};
            hU(Ui) || (Xi.detectGoogleSearchApp = Ui);
            const Qi = {},
              zi = null === (Wi = navigator) || void 0 === Wi || null === (Wi = Wi.userAgentData) || void 0 === Wi ? void 0 : Wi.platform,
              Yi = null === (mi = navigator) || void 0 === mi ? void 0 : mi.maxTouchPoints,
              di = null == Lu || null === (li = Lu.screen) || void 0 === li ? void 0 : li.width,
              si = null == Lu || null === (Gi = Lu.screen) || void 0 === Gi ? void 0 : Gi.height,
              Oi = null == Lu ? void 0 : Lu.devicePixelRatio;
            hU(zi) || (Qi.userAgentDataPlatform = zi), hU(Yi) || (Qi.maxTouchPoints = Yi), hU(di) || (Qi.screenWidth = di), hU(si) || (Qi.screenHeight = si), hU(Oi) || (Qi.devicePixelRatio = Oi);
            const ti = am(bm({
              $os: vi,
              $os_version: Si,
              $browser: Je(lU, navigator.vendor, Zi, Xi),
              $webview_app: Pi,
              $webview_app_version: Di,
              $device: Ce(lU),
              $device_type: iR(lU, Qi),
              $timezone: fG(),
              $timezone_offset: RI()
            }), {
              $current_url: xG(ei ? PR(null == UU ? void 0 : UU.href) : null == UU ? void 0 : UU.href, Ii, bG),
              $host: null == UU ? void 0 : UU.host,
              $pathname: null == UU ? void 0 : UU.pathname,
              $raw_user_agent: lU.length > 1e3 ? lU.substring(0, 997) + "..." : lU,
              $browser_version: Be(lU, navigator.vendor, Zi, Xi),
              $browser_language: LG(),
              $browser_language_prefix: CG(),
              $screen_height: null == Lu ? void 0 : Lu.screen.height,
              $screen_width: null == Lu ? void 0 : Lu.screen.width,
              $viewport_height: null == Lu ? void 0 : Lu.innerHeight,
              $viewport_width: null == Lu ? void 0 : Lu.innerWidth,
              $lib: Ri.LIB_NAME,
              $lib_version: Ri.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Ri.SDK_DIST_CHANNEL && (ti.$sdk_dist_channel = Ri.SDK_DIST_CHANNEL), ti
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ii,
              windowId: ui
            } = this.sessionManager.checkAndGetSessionAndWindowId(Wi, Ui.getTime(), !0);
            li.$session_id = ii, li.$window_id = ui
          }
          this.sessionPropsManager && am(li, this.sessionPropsManager.getSessionProps());
          try {
            var Ii;
            if (this.sessionRecording) {
              const ui = this.sessionRecording.sdkDebugProperties,
                Ui = !this._replayDebugPropertiesPaused && fS(ii);
              for (const ii in ui)(Ui || ZU(HS, ii)) && (li[ii] = ui[ii])
            }
            li.$sdk_debug_retry_queue_size = null === (Ii = this._retryQueue) || void 0 === Ii ? void 0 : Ii.length
          } catch (ii) {
            li.$sdk_debug_error_capturing_properties = String(ii)
          }
          let vi;
          if (this.requestRouter.region === lS && (li.$lib_custom_api_host = this.config.api_host), vi = "$pageview" !== ii || Wi ? "$pageleave" !== ii || Wi ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Ui) : this.pageViewManager.doPageView(Ui, ei), li = am(li, vi), "$pageview" === ii && uU && (li.title = uU.title), !hU(mi)) {
            const ii = Ui.getTime() - mi;
            li.$duration = parseFloat((ii / 1e3).toFixed(3))
          }
          lU && this.config.opt_out_useragent_filter && (li.$browser_type = this._is_bot() ? "bot" : "browser");
          const Si = this.persistence.properties(),
            Pi = this.sessionPersistence.properties(),
            Di = li.$groups,
            Zi = Si.$groups;
          TU(Di) && !qU(Di) && (li.$groups = sR(sR({}, TU(Zi) ? Zi : {}), Di)), xm(["$referrer", "$referring_domain"], (ii => {
            ii in Si && delete Pi[ii]
          }));
          const Xi = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Ri of this._extensionEventPropertyProducers.slice()) try {
              am(Xi, Ri())
            } catch (ii) {
              cm.error("Failed to produce browser extension event properties", ii)
            }
          li = am({}, Gi, Si, Pi, sR(sR({}, Xi), li)), li.$is_identified = this._isIdentified(), OU(this.config.property_denylist) ? xm(this.config.property_denylist, (function(ii) {
            delete li[ii]
          })) : cm.error(VS + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Qi = this.config.sanitize_properties;
          Qi && (cm.error(nS), li = Qi(li, ii));
          const zi = this._hasPersonProcessing();
          return li.$process_person_profile = zi, zi && !Wi && this._requirePersonProcessing("_calculate_event_properties"), li
        }
        _calculate_set_once_properties(ii) {
          let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var ei;
          if (!this.persistence || !this._hasPersonProcessing()) return ii;
          if (this._personProcessingSetOncePropertiesSent && !Ui) return ii;
          const Ri = this.persistence.get_initial_props(),
            Wi = null === (ei = this.sessionPropsManager) || void 0 === ei ? void 0 : ei.getSetOnceProps();
          let mi = am({}, Ri, Wi || {}, ii || {});
          const li = this.config.sanitize_properties;
          return li && (cm.error(nS), mi = li(mi, "$set_once")), ui && (this._personProcessingSetOncePropertiesSent = !0), qU(mi) ? void 0 : mi
        }
        register(ii, ui) {
          var Ui;
          null === (Ui = this.persistence) || void 0 === Ui || Ui.register(ii, ui)
        }
        register_once(ii, ui, Ui) {
          var ei;
          null === (ei = this.persistence) || void 0 === ei || ei.register_once(ii, ui, Ui)
        }
        register_for_session(ii) {
          var ui, Ui;
          null === (ui = this.persistence) || void 0 === ui || ui.syncCookieProperties(), this._processCookieIdentityChange(), null === (Ui = this.sessionPersistence) || void 0 === Ui || Ui.register(ii), Object.keys(ii).forEach((ii => this._sessionRegisteredPropKeys.add(ii))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ii) {
          var ui;
          null === (ui = this.persistence) || void 0 === ui || ui.unregister(ii)
        }
        unregister_for_session(ii) {
          var ui;
          null === (ui = this.sessionPersistence) || void 0 === ui || ui.unregister(ii), this._sessionRegisteredPropKeys.delete(ii), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ii, ui) {
          this.register({
            [ii]: ui
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ii => {
            var ui;
            null === (ui = this.sessionPersistence) || void 0 === ui || ui.unregister(ii)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ii;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ii = this.sessionPersistence) || void 0 === ii ? void 0 : ii._disabled) || !gl._is_supported()) return void gl._remove(this._sessionRegisteredPropertiesStorageKey);
          const ui = [];
          this._sessionRegisteredPropKeys.forEach((ii => ui.push(ii))), ui.length > 0 ? gl._set(this._sessionRegisteredPropertiesStorageKey, ui) : gl._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ii, ui) {
          var Ui;
          return null === (Ui = this.featureFlags) || void 0 === Ui ? void 0 : Ui.getFeatureFlag(ii, ui)
        }
        getFeatureFlagPayload(ii) {
          var ui;
          return null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.getFeatureFlagPayload(ii)
        }
        getFeatureFlagResult(ii, ui) {
          var Ui;
          return null === (Ui = this.featureFlags) || void 0 === Ui ? void 0 : Ui.getFeatureFlagResult(ii, ui)
        }
        getAllFeatureFlags() {
          var ii, ui;
          return null !== (ii = null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.getAllFeatureFlags()) && void 0 !== ii ? ii : []
        }
        isFeatureEnabled(ii, ui) {
          var Ui, ei;
          return null !== (Ui = null === (ei = this.featureFlags) || void 0 === ei ? void 0 : ei.isFeatureEnabled(ii, ui)) && void 0 !== Ui ? Ui : null == ui ? void 0 : ui.defaultValue
        }
        reloadFeatureFlags() {
          var ii;
          null === (ii = this.featureFlags) || void 0 === ii || ii.reloadFeatureFlags()
        }
        updateFlags(ii, ui, Ui) {
          var ei;
          null === (ei = this.featureFlags) || void 0 === ei || ei.updateFlags(ii, ui, Ui)
        }
        updateEarlyAccessFeatureEnrollment(ii, ui, Ui) {
          var ei;
          null === (ei = this.featureFlags) || void 0 === ei || ei.updateEarlyAccessFeatureEnrollment(ii, ui, Ui)
        }
        getEarlyAccessFeatures(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          var ei;
          return null === (ei = this.featureFlags) || void 0 === ei ? void 0 : ei.getEarlyAccessFeatures(ii, ui, Ui)
        }
        on(ii, ui) {
          return this._internalEventEmitter.on(ii, ui)
        }
        onFeatureFlags(ii) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ii) : (ii([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ii) {
          return this.surveys ? this.surveys.onSurveysLoaded(ii) : (ii([], {
            isLoaded: !1,
            error: jS
          }), () => {})
        }
        onSessionId(ii) {
          var ui, Ui;
          return null !== (ui = null === (Ui = this.sessionManager) || void 0 === Ui ? void 0 : Ui.onSessionId(ii)) && void 0 !== ui ? ui : () => {}
        }
        getSurveys(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ii, ui) : ii([], {
            isLoaded: !1,
            error: jS
          })
        }
        getActiveMatchingSurveys(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ii, ui) : ii([], {
            isLoaded: !1,
            error: jS
          })
        }
        onActiveMatchingSurveysChanged(ii) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ii) : (ii([], {
            isLoaded: !1,
            error: jS
          }), () => {})
        }
        renderSurvey(ii, ui) {
          var Ui;
          null === (Ui = this.surveys) || void 0 === Ui || Ui.renderSurvey(ii, ui)
        }
        displaySurvey(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XS;
          var Ui;
          null === (Ui = this.surveys) || void 0 === Ui || Ui.displaySurvey(ii, ui)
        }
        cancelPendingSurvey(ii) {
          var ui;
          null === (ui = this.surveys) || void 0 === ui || ui.cancelPendingSurvey(ii)
        }
        canRenderSurvey(ii) {
          var ui, Ui;
          return null !== (ui = null === (Ui = this.surveys) || void 0 === Ui ? void 0 : Ui.canRenderSurvey(ii)) && void 0 !== ui ? ui : {
            visible: !1,
            disabledReason: jS
          }
        }
        canRenderSurveyAsync(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Ui, ei;
          return null !== (Ui = null === (ei = this.surveys) || void 0 === ei ? void 0 : ei.canRenderSurveyAsync(ii, ui)) && void 0 !== Ui ? Ui : Promise.resolve({
            visible: !1,
            disabledReason: jS
          })
        }
        _validateIdentifyId(ii) {
          return !ii || rU(ii) ? (cm.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ii ? (cm.critical(`The string "${ii}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ii.toLowerCase()) && !["undefined", "null"].includes(ii.toLowerCase()) || (cm.critical(`The string "${ii}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ii, ui, Ui) {
          if (!this.__loaded || !this.persistence) return cm.uninitializedWarning("posthog.identify");
          if (nU(ii) && (ii = ii.toString(), cm.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ii)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const ei = this.get_distinct_id(),
            Ri = this.persistence.syncCookieProperties() && this.get_distinct_id() !== ei,
            Wi = this._processCookieIdentityChange(!1),
            mi = this.persistence._beginCookieSyncSuppression();
          let li = !1;
          try {
            const ei = this.get_distinct_id();
            this.register({
              $user_id: ii
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: ei
            }, ""), ii !== ei && ii !== this.get_property("__alias") && (this.unregister(ri), this.register({
              distinct_id: ii
            }));
            const mi = (this.persistence.get_property("$user_state") || "anonymous") === au,
              Ii = ii !== ei,
              vi = !Ii && mi;
            if (Ii && mi) {
              var Gi;
              const Ri = this.config.reuseAnonymousId ? {
                distinct_id: ii
              } : {
                distinct_id: ii,
                $anon_distinct_id: ei
              };
              this.persistence.set_property(su, Au), this.setPersonPropertiesForFlags({
                $set: ui || {},
                $set_once: Ui || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Ri, {
                $set: ui || {},
                $set_once: Ui || {}
              }) && (this._cachedPersonProperties = mS(ii, ui, Ui)), null === (Gi = this.featureFlags) || void 0 === Gi || Gi.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : ei)
            } else if (vi) {
              this.persistence.set_property(su, Au);
              const ei = ui || {},
                Ri = Ui || {};
              this.setPersonPropertiesForFlags({
                $set: ei,
                $set_once: Ri
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: ei,
                $set_once: Ri
              }) && (this._cachedPersonProperties = mS(ii, ui, Ui))
            } else(ui || Ui) && this.setPersonProperties(ui, Ui);
            Ii || Ri || Wi ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Qi)) : vi && (ui || Ui) && this.reloadFeatureFlags(), li = !0
          } finally {
            mi && this.persistence._endCookieSyncSuppression(li)
          }
        }
        setPersonProperties(ii, ui) {
          if (!ii && !ui) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Ui = mS(this.get_distinct_id(), ii, ui);
          this._cachedPersonProperties !== Ui ? (this.setPersonPropertiesForFlags({
            $set: ii || {},
            $set_once: ui || {}
          }, !0), this.capture("$set", {
            $set: ii || {},
            $set_once: ui || {}
          }) && (this._cachedPersonProperties = Ui)) : cm.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ii) {
          var ui;
          const Ui = (OU(ii) ? ii : [ii]).filter((ii => gU(ii) && ii.length > 0));
          0 !== Ui.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (ui = this.featureFlags) || void 0 === ui || ui.unsetPersonPropertiesForFlags(Ui, !0), this.capture("$set", {
            $unset: Ui
          }), this._cachedPersonProperties = null)
        }
        group(ii, ui, Ui) {
          var ei;
          if (!ii || !ui) return void cm.error("posthog.group requires a group type and group key");
          null === (ei = this.persistence) || void 0 === ei || ei.syncCookieProperties(), this._processCookieIdentityChange();
          const Ri = this.getGroups(),
            Wi = Ri[ii] !== ui;
          if (Wi && this.resetGroupPropertiesForFlags(ii), this.register({
              $groups: sR(sR({}, Ri), {}, {
                [ii]: ui
              })
            }), (Wi || Ui) && this._hasPersonProcessing()) {
            const ei = {
              $group_type: ii,
              $group_key: ui
            };
            Ui && (ei.$group_set = Ui), this.capture(pu, ei)
          }
          Ui && this.setGroupPropertiesForFlags({
            [ii]: Ui
          }), Wi && !Ui && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ii) {
          let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ui;
          null === (Ui = this.featureFlags) || void 0 === Ui || Ui.setPersonPropertiesForFlags(ii, ui)
        }
        resetPersonPropertiesForFlags() {
          let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ui;
          null === (ui = this.featureFlags) || void 0 === ui || ui.resetPersonPropertiesForFlags(ii)
        }
        setGroupPropertiesForFlags(ii) {
          let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ui;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Ui = this.featureFlags) || void 0 === Ui || Ui.setGroupPropertiesForFlags(ii, ui))
        }
        resetGroupPropertiesForFlags(ii) {
          var ui;
          null === (ui = this.featureFlags) || void 0 === ui || ui.resetGroupPropertiesForFlags(ii)
        }
        reset(ii) {
          const ui = HU(ii) ? ii : null == ii ? void 0 : ii.resetDeviceID,
            Ui = HU(ii) || null == ii ? void 0 : ii.bootstrap;
          this._reset(ui, !1, Ui)
        }
        _reset(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          var ei, Ri, Wi, mi, li, Gi;
          if (cm.info("reset"), !this.__loaded) return cm.uninitializedWarning("posthog.reset");
          const Ii = null == Ui ? void 0 : Ui.sessionID;
          this.config.bootstrap = Ui || (null === (ei = this._originalUserConfig) || void 0 === ei ? void 0 : ei.bootstrap) || {}, null === (Ri = this.featureFlags) || void 0 === Ri || null === (Wi = Ri.updateConfig) || void 0 === Wi || Wi.call(Ri, this.config, this._shouldDisableFlags());
          const vi = this.get_property(qi),
            Si = this.get_property(gi),
            Pi = this.get_property(Mi);
          null === (mi = this.sessionRecording) || void 0 === mi || mi.flushBeforeIdentityReset();
          const Di = this.is_capturing();
          ui || this.consent.reset(), ui || !Di || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Zi = null === (li = this.persistence) || void 0 === li || null === (Gi = li._beginCookieSyncSuppression) || void 0 === Gi ? void 0 : Gi.call(li),
            Xi = this._isConsentTransition;
          this._isConsentTransition = Xi || ui;
          let Qi = !1;
          try {
            var zi, Yi, di, si, Oi, ti, Ti, ri, ki, ji, ni, Vi, Hi;
            if (null === (zi = this.persistence) || void 0 === zi || zi.clear(), null === (Yi = this.sessionPersistence) || void 0 === Yi || Yi.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), hU(Pi) || null === (ji = this.persistence) || void 0 === ji || ji.register({
                $session_recording_remote_config: Pi
              }), null === (di = this.surveys) || void 0 === di || di.reset(), null === (si = this.featureFlags) || void 0 === si || si.reset(), null === (Oi = this.conversations) || void 0 === Oi || Oi.reset(), null === (ti = this.logs) || void 0 === ti || ti.reset(), null === (Ti = this.metrics) || void 0 === Ti || Ti.reset(), null === (ri = this.persistence) || void 0 === ri || ri.set_property("$user_state", "anonymous"), null === (ki = this.sessionManager) || void 0 === ki || ki.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: ru,
              $device_id: null
            }, "");
            else {
              const ui = this.config.get_device_id(Wl());
              this.register_once({
                distinct_id: ui,
                $device_id: ii ? ui : vi
              }, ""), ii || hU(Si) || this.register({
                [gi]: Si
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Ui && (Ui.distinctID && !this._inCookielessMode() && (null === (Hi = this.persistence) || void 0 === Hi || Hi.set_property("$user_state", Ui.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Ui.distinctID
              })), null === (ni = this.featureFlags) || void 0 === ni || ni.initialize(), !jU(Ii) && !(null === (Vi = this.sessionManager) || void 0 === Vi ? void 0 : Vi.setBootstrapSessionId(Ii, !0)))) {
              const ii = sR({}, Ui);
              delete ii.sessionID, this.config.bootstrap = ii
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Qi = !0
          } finally {
            var Ei, fi;
            this._isConsentTransition = Xi, Zi && (null === (Ei = this.persistence) || void 0 === Ei || null === (fi = Ei._endCookieSyncSuppression) || void 0 === fi || fi.call(Ei, Qi))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ii) {
          var ui = this;
          return MU((function*() {
            if (!ui.__loaded) return void cm.uninitializedWarning("posthog.shutdown");
            ui._isShutdown = !0, clearTimeout(ui._extensionInitTimeout), ui._extensionInitTimeout = void 0;
            const ii = ui._featureFlagsReloadingUnsubscribe;
            ui._featureFlagsReloadingUnsubscribe = void 0;
            for (const Ui of [() => {
                var ii;
                return null === (ii = ui.sessionRecording) || void 0 === ii ? void 0 : ii.dispose()
              }, () => {
                var ii;
                return null === (ii = ui.logs) || void 0 === ii ? void 0 : ii.flushLogs("sendBeacon")
              }, () => {
                var ii;
                return null === (ii = ui.metrics) || void 0 === ii ? void 0 : ii.flush("sendBeacon")
              }, () => {
                var ii;
                return null === (ii = ui.metrics) || void 0 === ii ? void 0 : ii.dispose()
              }, () => {
                var ii;
                return null === (ii = ui.logs) || void 0 === ii ? void 0 : ii.dispose()
              }, () => {
                var ii;
                return null === (ii = ui.surveys) || void 0 === ii ? void 0 : ii.dispose()
              }, () => {
                var ii;
                return null === (ii = ui.autocapture) || void 0 === ii ? void 0 : ii.dispose()
              }, () => null == ii ? void 0 : ii(), () => {
                var ii;
                return null === (ii = ui._requestQueue) || void 0 === ii ? void 0 : ii.unload()
              }, () => {
                var ii;
                return null === (ii = ui._retryQueue) || void 0 === ii ? void 0 : ii.unload()
              }, () => {
                var ii;
                return null === (ii = ui.featureFlags) || void 0 === ii ? void 0 : ii.destroy()
              }, () => {
                var ii;
                return null === (ii = ui.persistence) || void 0 === ii ? void 0 : ii.destroy()
              }, () => {
                var ii;
                return null === (ii = ui.sessionPersistence) || void 0 === ii ? void 0 : ii.destroy()
              }]) try {
              const ii = Ui();
              ii && tU(ii.then) && ii.then(void 0, (ii => {
                cm.error("Error during shutdown", ii)
              }))
            } catch (ii) {
              cm.error("Error during shutdown", ii)
            }
          }))()
        }
        setIdentity(ii, ui) {
          var Ui;
          delete this.config.identity_claims, this.config.identity_distinct_id = ii, this.config.identity_hash = ui, this.alias(ii), null === (Ui = this.conversations) || void 0 === Ui || Ui._onIdentityChanged()
        }
        clearIdentity() {
          var ii;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ii = this.conversations) || void 0 === ii || ii._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var ii, ui;
          return null !== (ii = null === (ui = this.sessionManager) || void 0 === ui ? void 0 : ui.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ii ? ii : ""
        }
        get_session_replay_url(ii) {
          if (!this.sessionManager) return "";
          const {
            sessionId: ui,
            sessionStartTimestamp: Ui
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let ei = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${ui}`);
          if ((null == ii ? void 0 : ii.withTimestamp) && Ui) {
            var Ri;
            const ui = null !== (Ri = ii.timestampLookBack) && void 0 !== Ri ? Ri : 10;
            if (!Ui) return ei;
            ei += `?t=${Math.max(Math.floor(((new Date).getTime()-Ui)/1e3)-ui,0)}`
          }
          return ei
        }
        alias(ii, ui) {
          return ii === this.get_property("$people_distinct_id") ? (cm.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (hU(ui) && (ui = this.get_distinct_id()), ii !== ui ? (this._register_single(ri, ii), this.capture("$create_alias", {
            alias: ii,
            distinct_id: ui
          })) : (cm.warn("alias matches current distinct_id - skipping api call."), this.identify(ii), -1)) : void 0
        }
        set_config(ii) {
          const ui = sR({}, this.config);
          if (TU(ii)) {
            var Ui, ei, Ri, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi;
            am(this.config, AS(ii));
            const Oi = this._is_persistence_disabled();
            if (this.persistence) {
              const ii = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var zi, Yi;
              if (ii && this.sessionPersistence !== this.persistence && (null === (zi = this.sessionPersistence) || void 0 === zi || zi.remove(), null === (Yi = this.sessionPersistence) || void 0 === Yi || Yi.destroy()), this.persistence.update_config(this.config, ui, Oi), ii) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new zI(sR(sR({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Oi, !1);
              else {
                var di;
                null === (di = this.sessionPersistence) || void 0 === di || di.update_config(sR(sR({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), sR(sR({}, ui), {}, {
                  persistence: "sessionStorage"
                }), Oi)
              }
            }
            const ti = this._checkLocalStorageForDebug(this.config.debug);
            var si;
            HU(ti) && (this.config.debug = ti), HU(this.config.debug) && (this.config.debug ? (Wi.DEBUG = !0, Pl._is_supported() && Pl._set("ph_debug", !0), cm.info("set_config", {
              config: ii,
              oldConfig: ui,
              newConfig: sR({}, this.config)
            })) : (Wi.DEBUG = !1, Pl._is_supported() && Pl._remove("ph_debug"))), null === (Ui = this.featureFlags) || void 0 === Ui || null === (ei = Ui.updateConfig) || void 0 === ei || ei.call(Ui, this.config, this._shouldDisableFlags()), null === (Ri = this.exceptionObserver) || void 0 === Ri || Ri.onConfigChange(), null === (mi = this.exceptions) || void 0 === mi || mi.onConfigChange(), null === (li = this.metrics) || void 0 === li || li.onConfigChange(), null === (Gi = this.webMCP) || void 0 === Gi || Gi.startIfEnabled(), null === (Ii = this.sessionRecording) || void 0 === Ii || Ii.startIfEnabledOrStop(), null === (vi = this.tracingHeaders) || void 0 === vi || vi.startIfEnabledOrStop(), null === (Si = this.autocapture) || void 0 === Si || Si.startIfEnabled(), null === (Pi = this.heatmaps) || void 0 === Pi || Pi.startIfEnabled(), ("capture_pageview" in ii || "disable_capture_url_hashes" in ii) && (null === (si = this.historyAutocapture) || void 0 === si || si.startIfEnabledOrStop()), null === (Di = this.exceptionObserver) || void 0 === Di || Di.startIfEnabledOrStop(), null === (Zi = this.deadClicksAutocapture) || void 0 === Zi || Zi.startIfEnabledOrStop(), null === (Xi = this.surveys) || void 0 === Xi || Xi.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Qi = this.externalIntegrations) || void 0 === Qi || Qi.startIfEnabledOrStop(), !ui.segment && this.config.segment && this.persistence && hG(this, rS, !1)
          }
        }
        _overrideSDKInfo(ii, ui) {
          Wi.LIB_NAME = ii, Wi.LIB_VERSION = ui
        }
        startSessionRecording(ii) {
          const ui = !0 === ii,
            Ui = {
              sampling: ui || !!(null == ii ? void 0 : ii.sampling),
              linked_flag: ui || !!(null == ii ? void 0 : ii.linked_flag),
              url_trigger: ui || !!(null == ii ? void 0 : ii.url_trigger),
              event_trigger: ui || !!(null == ii ? void 0 : ii.event_trigger)
            };
          var ei, Ri, Wi, mi, li;
          Object.values(Ui).some(Boolean) && (null === (ei = this.sessionManager) || void 0 === ei || ei.checkAndGetSessionAndWindowId(), Ui.sampling && (null === (Ri = this.sessionRecording) || void 0 === Ri || Ri.overrideSampling()), Ui.linked_flag && (null === (Wi = this.sessionRecording) || void 0 === Wi || Wi.overrideLinkedFlag()), Ui.url_trigger && (null === (mi = this.sessionRecording) || void 0 === mi || mi.overrideTrigger("url")), Ui.event_trigger && (null === (li = this.sessionRecording) || void 0 === li || li.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var ii;
          return !!(null === (ii = this.sessionRecording) || void 0 === ii ? void 0 : ii.started)
        }
        captureException(ii, ui) {
          try {
            if (!this.exceptions) return;
            const Ui = this.exceptions.buildProperties(ii, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(sR(sR({}, Ui), ui))
          } catch (ii) {
            return
          }
        }
        addExceptionStep(ii, ui) {
          var Ui;
          null === (Ui = this.exceptions) || void 0 === Ui || Ui.addExceptionStep(ii, ui)
        }
        captureLog(ii) {
          var ui;
          null === (ui = this.logs) || void 0 === ui || ui.captureLog(ii)
        }
        get logger() {
          var ui, Ui;
          return null !== (ui = null === (Ui = this.logs) || void 0 === Ui ? void 0 : Ui.logger) && void 0 !== ui ? ui : ii._noopLogger
        }
        startExceptionAutocapture(ii) {
          this.set_config({
            capture_exceptions: null == ii || ii
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(ii) {
          var ui, Ui;
          return null !== (ui = null === (Ui = this.toolbar) || void 0 === Ui ? void 0 : Ui.loadToolbar(ii)) && void 0 !== ui && ui
        }
        get_property(ii) {
          var ui;
          return null === (ui = this.persistence) || void 0 === ui ? void 0 : ui.props[ii]
        }
        getSessionProperty(ii) {
          var ui;
          return null === (ui = this.sessionPersistence) || void 0 === ui ? void 0 : ui.props[ii]
        }
        toString() {
          var ii;
          let ui = null !== (ii = this.config.name) && void 0 !== ii ? ii : oS;
          return ui !== oS && (ui = "posthog." + ui), ui
        }
        _isIdentified() {
          var ii, ui;
          return "identified" === (null === (ii = this.persistence) || void 0 === ii ? void 0 : ii.get_property("$user_state")) || "identified" === (null === (ui = this.sessionPersistence) || void 0 === ui ? void 0 : ui.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ii, ui;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && qU(this.getGroups()) && !(null === (ii = this.persistence) || void 0 === ii || null === (ii = ii.props) || void 0 === ii ? void 0 : ii.__alias) && !(null === (ui = this.persistence) || void 0 === ui || null === (ui = ui.props) || void 0 === ui ? void 0 : ui.$epp))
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
        _requirePersonProcessing(ii) {
          return "never" === this.config.person_profiles ? (cm.error(ii + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(gu, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ii = this.consent.isOptedOut();
          return this.config.disable_persistence || ii && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ii, ui;
          const Ui = this._is_persistence_disabled();
          var ei, Ri, Wi;
          return this.is_capturing() || null === (ei = this.logs) || void 0 === ei || ei._onOptOut(), (null === (ii = this.persistence) || void 0 === ii ? void 0 : ii._disabled) !== Ui && (null === (Ri = this.persistence) || void 0 === Ri || Ri.set_disabled(Ui)), (null === (ui = this.sessionPersistence) || void 0 === ui ? void 0 : ui._disabled) !== Ui && (null === (Wi = this.sessionPersistence) || void 0 === Wi || Wi.set_disabled(Ui)), this._persistSessionRegisteredPropKeys(), Ui
        }
        opt_in_capturing(ui) {
          var Ui;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var ei, Ri, Wi, mi, li, Gi;
              null === (ei = this.sessionRecording) || void 0 === ei || ei.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Ri = this.sessionManager) || void 0 === Ri || Ri.destroy(), null === (Wi = this.pageViewManager) || void 0 === Wi || Wi.destroy(), this.sessionManager = new pv(this), this.pageViewManager = new jG(this), this.persistence && (this.sessionPropsManager = new bv(this, this.sessionManager, this.persistence));
              const ui = null !== (mi = null === (li = this.config.__extensionClasses) || void 0 === li ? void 0 : li.sessionRecording) && void 0 !== mi ? mi : null === (Gi = ii.__defaultExtensionClasses) || void 0 === Gi ? void 0 : Gi.sessionRecording;
              var Ii, vi;
              ui && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new ui(this)), this._lastRemoteConfig && (null === (Ii = this.sessionRecording) || void 0 === Ii || null === (vi = Ii.onRemoteConfig) || void 0 === vi || vi.call(Ii, this._lastRemoteConfig)))
            }
            var Si, Pi;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Ui = this.sessionRecording) || void 0 === Ui || Ui.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Si = this.surveys) || void 0 === Si || Si.loadIfEnabled()), (hU(null == ui ? void 0 : ui.captureEventName) || (null == ui ? void 0 : ui.captureEventName)) && this.capture(null !== (Pi = null == ui ? void 0 : ui.captureEventName) && void 0 !== Pi ? Pi : "$opt_in", null == ui ? void 0 : ui.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else cm.warn(kS)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : cm.warn(kS)
        }
        _enterCookielessMode() {
          var ii, ui;
          const Ui = this.sessionRecording;
          null == Ui || Ui.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: ru,
            $device_id: null
          }), this._removeExtension(Ui), this.sessionRecording = void 0, null === (ii = this.sessionManager) || void 0 === ii || ii.destroy(), null === (ui = this.pageViewManager) || void 0 === ui || ui.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const ii = this.consent.consent;
          return 1 === ii ? "granted" : 0 === ii ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return iU ? Lv(iU, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          uU && ("visible" === uU.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Ju, {
            title: uU.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (uU.removeEventListener(Oi, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), pm(uU, Oi, this._visibilityStateListener)))
        }
        debug(ii) {
          !1 === ii ? (null == Lu || Lu.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Lu || Lu.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ii = this._originalUserConfig || {};
          return "advanced_disable_flags" in ii ? !!ii.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (cm.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ii, ui, Ui, ei, Ri) {
            const Wi = ui in ii && !jU(ii[ui]),
              mi = Ui in ii && !jU(ii[Ui]);
            return Wi ? ii[ui] : !!mi && (Ri && Ri.warn(`Config field '${Ui}' is deprecated. Please use '${ui}' instead. The old field will be removed in a future major version.`), ii[Ui])
          }(ii, "advanced_disable_flags", "advanced_disable_decide", 0, cm)
        }
        _runBeforeSend(ii) {
          var ui;
          if (jU(this.config.before_send)) return ii;
          const Ui = Object.keys(null !== (ui = ii.properties) && void 0 !== ui ? ui : {}).filter(fU),
            ei = OU(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Ri = ii;
          for (const Wi of ei) try {
            if (Ri = Wi(Ri), jU(Ri)) {
              const ui = `Event '${ii.event}' was rejected in beforeSend function`;
              return EU(ii.event) ? cm.warn(`${ui}. This can cause unexpected behavior.`) : cm.info(ui), null
            }
            Ri.properties && !qU(Ri.properties) || cm.warn(`Event '${ii.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (ui) {
            return cm.error(`Error in beforeSend function for event '${ii.event}':`, ui), null
          }
          for (const Wi of Ui)
            if (Ri.properties && jU(Ri.properties[Wi])) return cm.warn(`Event '${ii.event}' had its '${Wi}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Ri
        }
        getPageViewId() {
          var ii;
          return null === (ii = this.pageViewManager._currentPageview) || void 0 === ii ? void 0 : ii.pageViewId
        }
        captureTraceFeedback(ii, ui) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ii),
            $ai_feedback_text: ui
          })
        }
        captureTraceMetric(ii, ui, Ui) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ii),
            $ai_metric_name: ui,
            $ai_metric_value: String(Ui)
          })
        }
        _checkLocalStorageForDebug(ii) {
          const ui = HU(ii) && !ii,
            Ui = Pl._is_supported() && "true" === Pl._get("ph_debug");
          return !ui && (!!Ui || ii)
        }
      };
    bS.__defaultExtensionClasses = {}, bS._noopLogger = (() => {
        const ii = () => {};
        return {
          trace: ii,
          debug: ii,
          info: ii,
          warn: ii,
          error: ii,
          fatal: ii
        }
      })(),
      function(ii, ui) {
        for (let Ui = 0; ui.length > Ui; Ui++) ii.prototype[ui[Ui]] = Mm(ii.prototype[ui[Ui]])
      }(bS, ["identify"]);
    var JS = class {
      constructor(ii) {
        this.disabled = !1 === ii;
        const ui = TU(ii) ? ii : {};
        this.thresholdPx = ui.threshold_px || 30, this.timeoutMs = ui.timeout_ms || 1e3, this.clickCount = ui.click_count || 3, this.clicks = []
      }
      isRageClick(ii, ui, Ui) {
        if (this.disabled) return !1;
        const ei = this.clicks[this.clicks.length - 1];
        if (ei && Math.abs(ii - ei.x) + Math.abs(ui - ei.y) < this.thresholdPx && this.timeoutMs > Ui - ei.timestamp) {
          if (this.clicks.push({
              x: ii,
              y: ui,
              timestamp: Ui
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ii,
          y: ui,
          timestamp: Ui
        }];
        return !1
      }
    };
    const wS = "$copy_autocapture",
      BS = om("[AutoCapture]");

    function pS(ii, ui) {
      return ui.length > ii ? ui.slice(0, ii) + "..." : ui
    }

    function LS(ii) {
      if (ii.previousElementSibling) return ii.previousElementSibling;
      let ui = ii;
      do {
        ui = ui.previousSibling
      } while (ui && !nl(ui));
      return ui
    }
    var CS = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ii) {
          var ui;
          if (!mG(ii)) return !0;
          const Ui = null !== (ui = this._refreshConfig().css_selector_ignorelist) && void 0 !== ui ? ui : Ml,
            ei = new Set;
          let Ri = ii;
          for (; Ri;) {
            if (ei.size >= 1e3 || ei.has(Ri)) return !0;
            ei.add(Ri);
            const ii = Ri,
              ui = yl(ii);
            if (ZU(ui, "ph-no-capture") || ZU(ui, "ph-sensitive") || lG(ii) || Ui.some((ui => xl(ii, ui)))) return !0;
            const Wi = Ri.parentNode;
            Ri = El(Wi) ? Wi.host : Wi && nl(Wi) ? Wi : null
          }
          return !1
        }
        _trackPointer(ii) {
          if (!this.isEnabled || "pointercancel" === ii.type) return void this._clearPointer();
          if ("pointerdown" === ii.type) {
            this._clearPointer();
            const Ui = ol(ii);
            var ui;
            return void(ii.isPrimary && 0 === ii.button && !ii.ctrlKey && Ui && nl(Ui) && (this._pointerDown = {
              target: Ui,
              excluded: this._isExcludedPointerTarget(Ui),
              id: ii.pointerId,
              x: ii.clientX,
              y: ii.clientY,
              released: !1,
              distinctId: null === (ui = this._client) || void 0 === ui ? void 0 : ui.distinctId
            }))
          }
          const Ui = this._pointerDown;
          Ui && (ii.pointerId !== Ui.id || Math.abs(ii.clientX - Ui.x) > 5 || Math.abs(ii.clientY - Ui.y) > 5 ? this._clearPointer() : "pointerup" === ii.type && (Ui.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ii) {
          var ui;
          const Ui = this._pointerDown;
          this._clearPointer();
          const ei = ol(ii);
          if ((null == Ui ? void 0 : Ui.released) && Ui.target.isConnected && Ui.distinctId === (null === (ui = this._client) || void 0 === ui ? void 0 : ui.distinctId) && ii.pointerId === Ui.id && (ii.detail > 0 || "touch" === ii.pointerType || "pen" === ii.pointerType) && 0 === ii.button && 5 >= Math.abs(ii.clientX - Ui.x) && 5 >= Math.abs(ii.clientY - Ui.y) && ei && (Vl(ei, "html") || Vl(ei, "body"))) {
            var Ri;
            if (Ui.excluded) return null;
            const ii = null !== (Ri = this._refreshConfig().css_selector_ignorelist) && void 0 !== Ri ? Ri : Ml;
            return [ei, null == uU ? void 0 : uU.documentElement, null == uU ? void 0 : uU.body].some((ui => {
              if (!ui) return !1;
              const Ui = yl(ui);
              return ZU(Ui, "ph-no-capture") || ZU(Ui, "ph-sensitive") || !mG(ui) || lG(ui) || ii.some((ii => xl(ui, ii)))
            })) ? null : Ui.target
          }
        }
        constructor(ii) {
          this._configSource = ii, this.name = dS, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new JS(this._config.rageclick), this._elementSelectors = null
        }
        setup(ii) {
          this._compileUrlPatterns(), this._client = ii;
          const ui = ii.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? ui.dispose() : (this._remoteConfigSubscription = ui, this.startIfEnabled())
        }
        dispose() {
          var ii;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ii = this._remoteConfigSubscription) || void 0 === ii || ii.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ii, ui;
          return this._refreshConfig(), this._config.url_allowlist = null === (ii = this._config.url_allowlist) || void 0 === ii ? void 0 : ii.map((ii => new RegExp(ii))), this._config.url_ignorelist = null === (ui = this._config.url_ignorelist) || void 0 === ui ? void 0 : ui.map((ii => new RegExp(ii))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void BS.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Lu || !uU) return;
          const ii = this._domEventHandler = ii => {
            ii = ii || (null == Lu ? void 0 : Lu.event);
            try {
              if ("blur" === ii.type) return void this._clearPointer();
              if (0 === ii.type.indexOf("pointer")) return void this._trackPointer(ii);
              const ui = "click" === ii.type ? this._recoverClickTarget(ii) : void 0;
              if (kU(ui)) return;
              this._captureEvent(ii, "$autocapture", ui)
            } catch (ii) {
              BS.error("Failed to capture event", ii)
            }
          };
          if (pm(Lu, "blur", ii), pm(uU, "submit", ii, {
              capture: !0
            }), pm(uU, "change", ii, {
              capture: !0
            }), pm(uU, "click", ii, {
              capture: !0
            }), xm(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ui => {
              pm(uU, ui, ii, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ii = this._copiedTextHandler = ii => {
              ii = ii || (null == Lu ? void 0 : Lu.event);
              try {
                this._captureEvent(ii, wS)
              } catch (ii) {
                BS.error("Failed to capture clipboard event", ii)
              }
            };
            pm(uU, "copy", ii, {
              capture: !0
            }), pm(uU, "cut", ii, {
              capture: !0
            }), pm(uU, "paste", ii, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Lu || Lu.removeEventListener("blur", this._domEventHandler), xm(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ii => {
            null == uU || uU.removeEventListener(ii, this._domEventHandler, !0)
          })), null == uU || uU.removeEventListener("submit", this._domEventHandler, !0), null == uU || uU.removeEventListener("change", this._domEventHandler, !0), null == uU || uU.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == uU || uU.removeEventListener("copy", this._copiedTextHandler, !0), null == uU || uU.removeEventListener("cut", this._copiedTextHandler, !0), null == uU || uU.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ii) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ii.ok) return void this.startIfEnabled();
          const ui = ii.config;
          ui.elementsChainAsString && (this._elementsChainAsString = ui.elementsChainAsString);
          const Ui = ui.autocapture_opt_out;
          var ei;
          HU(Ui) && (null === (ei = this._client) || void 0 === ei || ei.kv.set("$autocapture_disabled_server_side", Ui), this._isDisabledServerSide = Ui), this.startIfEnabled()
        }
        setElementSelectors(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ii.size ? this._elementSelectorsByOwner.set(ui, new Set(ii)) : this._elementSelectorsByOwner.delete(ui);
          const Ui = new Set;
          this._elementSelectorsByOwner.forEach((ii => {
            ii.forEach((ii => Ui.add(ii)))
          })), this._elementSelectors = Ui
        }
        getElementSelectors(ii, ui) {
          var Ui;
          const ei = [];
          return null === (Ui = this._elementSelectors) || void 0 === Ui || Ui.forEach((Ui => {
            const Ri = null == uU ? void 0 : uU.querySelectorAll(Ui);
            null == Ri || Ri.forEach((Ri => {
              ii !== Ri && ui !== Ri || ZU(ei, Ui) || ei.push(Ui)
            }))
          })), ei
        }
        get isEnabled() {
          var ii, ui;
          if (this._disposed) return !1;
          const Ui = null === (ii = this._client) || void 0 === ii ? void 0 : ii.kv.get(fi),
            ei = this._isDisabledServerSide,
            Ri = this._refreshConfig();
          if (!Ri.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Wi = Ri.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (kU(ei) && !HU(Ui) && !Wi) return !1;
          const mi = null !== (ui = this._isDisabledServerSide) && void 0 !== ui ? ui : !!Ui;
          return !!Ri.enabled && !mi
        }
        _captureEvent(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let ei = Ui || ol(ii);
          Hl(ei) && (ei = ei.parentNode || null);
          const Ri = this._compileUrlPatterns();
          var Wi;
          "$autocapture" === ui && "click" === ii.type && ii instanceof MouseEvent && Ri.rageclick && (null === (Wi = this.rageclicks) || void 0 === Wi ? void 0 : Wi.isRageClick(ii.clientX, ii.clientY, ii.timeStamp || (new Date).getTime())) && eG(ei, Ri.rageclick) && this._captureEvent(ii, "$rageclick", Ui);
          const mi = ui === wS,
            li = mi ? sR(sR({}, Ri), {}, {
              dom_event_allowlist: void 0
            }) : Ri;
          if (ei && function(ii, ui, Ui, ei, Ri, Wi) {
              var mi;
              if (!Lu || RG(ii)) return !1;
              if ((null == Ui ? void 0 : Ui.url_allowlist) && !Nl(Ui.url_allowlist, Wi)) return !1;
              if ((null == Ui ? void 0 : Ui.url_ignorelist) && Nl(Ui.url_ignorelist, Wi)) return !1;
              if (null == Ui ? void 0 : Ui.dom_event_allowlist) {
                const ii = Ui.dom_event_allowlist;
                if (ii && !ii.some((ii => ui.type === ii))) return !1
              }
              const {
                parentIsUsefulElement: li,
                targetElementList: Gi
              } = WG(ii, ei);
              if (! function(ii, ui) {
                  const Ui = null == ui ? void 0 : ui.element_allowlist;
                  if (hU(Ui)) return !0;
                  for (const ei of ii)
                    if (Ui.some((ii => ei.tagName.toLowerCase() === ii))) return !0;
                  return !1
                }(Gi, Ui)) return !1;
              if (!al(Gi, null == Ui ? void 0 : Ui.css_selector_allowlist)) return !1;
              if (al(Gi, null !== (mi = null == Ui ? void 0 : Ui.css_selector_ignorelist) && void 0 !== mi ? mi : Ml)) return !1;
              try {
                const Ui = Lu.getComputedStyle(ii);
                if (Ui && "pointer" === Ui.getPropertyValue("cursor") && "click" === ui.type) return !0
              } catch (ii) {}
              const Ii = ii.tagName.toLowerCase();
              switch (Ii) {
                case "html":
                  return !1;
                case "form":
                  return (Ri || ["submit"]).indexOf(ui.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Ri || ["change", "click"]).indexOf(ui.type) >= 0;
                default:
                  return li ? (Ri || ["click"]).indexOf(ui.type) >= 0 : (Ri || ["click"]).indexOf(ui.type) >= 0 && (Fl.indexOf(Ii) > -1 || "true" === ii.getAttribute("contenteditable"))
              }
            }(ei, ii, li, mi, mi ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Ri.getCurrentUrl
              }
            })) {
            var Gi;
            const {
              props: Ui,
              explicitNoCapture: Wi,
              target: mi
            } = function(ii, ui) {
              let {
                e: Ui,
                maskAllElementAttributes: ei,
                maskAllText: Ri,
                elementAttributeIgnoreList: Wi,
                elementsChainAsString: mi,
                disableCaptureUrlHashes: li
              } = ui;
              var Gi, Ii;
              if (!nl(ii)) return {
                props: {}
              };
              const vi = [ii],
                Si = new Set([ii]);
              let Pi = ii;
              for (; Pi.parentNode && !Vl(Pi, "body") && 1e3 > vi.length;)
                if (El(Pi.parentNode)) {
                  const ii = Pi.parentNode.host;
                  if (Si.has(ii)) break;
                  Si.add(ii), vi.push(ii), Pi = ii
                } else {
                  if (!nl(Pi.parentNode)) break;
                  if (Si.has(Pi.parentNode)) break;
                  Si.add(Pi.parentNode), vi.push(Pi.parentNode), Pi = Pi.parentNode
                } const Di = "click" === Ui.type && "http://www.w3.org/2000/svg" === ii.namespaceURI ? vi.findIndex((ii => Vl(ii, "button") || Vl(ii, "a"))) : -1;
              Di > 0 && (Ri = Ri || vi.slice(0, Di + 1).some((ii => !mG(ii) || lG(ii))));
              const Zi = [],
                Xi = {};
              let Qi, zi = !1,
                Yi = !1;
              if (xm(vi, (ii => {
                  const ui = mG(ii);
                  if (Vl(ii, "a") && !ei && !(null == Wi ? void 0 : Wi.includes("href"))) {
                    const Ui = ii.getAttribute("href");
                    zi = !!(ui && Ui && XG(Ui)) && (li ? PR(Ui) : Ui)
                  }
                  ZU(yl(ii), "ph-no-capture") && (Yi = !0), Zi.push(function(ii, ui, Ui, ei) {
                    let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Wi = ii.tagName.toLowerCase(),
                      mi = {
                        tag_name: Wi
                      };
                    Fl.indexOf(Wi) > -1 && !Ui && (mi.$el_text = "a" === Wi.toLowerCase() || "button" === Wi.toLowerCase() ? pS(1024, QG(ii)) : pS(1024, cl(ii)));
                    const li = yl(ii);
                    ui || (null == ei ? void 0 : ei.includes("class")) || 0 >= li.length || (mi.classes = li.filter((function(ii) {
                      return "" !== ii
                    }))), xm(ii.attributes, (function(Ui) {
                      var Wi;
                      if ((!lG(ii) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Ui.name)) && !(null == ei ? void 0 : ei.includes(Ui.name)) && !ui && XG(Ui.value) && (!gU(Wi = Ui.name) || "_ngcontent" !== Wi.substring(0, 10) && "_nghost" !== Wi.substring(0, 7))) {
                        let ii = Ui.value;
                        "class" === Ui.name && (ii = fl(ii).join(" ")), mi["attr__" + Ui.name] = pS(1024, "href" === Ui.name && Ri ? PR(ii) : ii)
                      }
                    }));
                    let Gi = 1,
                      Ii = 1,
                      vi = ii;
                    for (; vi = LS(vi);) Gi++, vi.tagName === ii.tagName && Ii++;
                    return mi.nth_child = Gi, mi.nth_of_type = Ii, mi
                  }(ii, ei, Ri, Wi, li)), xm(function(ii) {
                    if (!mG(ii)) return {};
                    const ui = {};
                    return xm(ii.attributes, (function(ii) {
                      if (ii.name && 0 === ii.name.indexOf("data-ph-capture-attribute")) {
                        const Ui = ii.name.replace("data-ph-capture-attribute-", ""),
                          ei = ii.value;
                        Ui && ei && XG(ei) && (ui[Ui] = ei)
                      }
                    })), ui
                  }(ii), ((ii, ui) => {
                    ({}).hasOwnProperty.call(Xi, ui) || (Xi[ui] = ii)
                  }))
                })), Yi) return {
                props: {},
                explicitNoCapture: Yi
              };
              if (Di > 0 && (ii = vi[Di], Zi.splice(0, Di)), Ri || (Zi[0].$el_text = Vl(ii, "a") || Vl(ii, "button") ? QG(ii) : cl(ii)), zi) {
                var di, si;
                Zi[0].attr__href = zi;
                const ii = null === (di = oG(zi)) || void 0 === di ? void 0 : di.host,
                  ui = null == Lu || null === (si = Lu.location) || void 0 === si ? void 0 : si.host;
                ii && ui && ii !== ui && (Qi = zi)
              }
              return {
                props: am((ti = Ui.type, {
                  $event_type: ti,
                  $ce_version: 1
                }), mi ? {} : {
                  $elements: Zi
                }, {
                  $elements_chain: (Oi = Zi, OU(Oi) ? function(ii) {
                    return ii.map((ii => {
                      var ui, Ui;
                      let ei = "";
                      if (ii.tag_name && (ei += ii.tag_name), ii.attr_class) {
                        ii.attr_class.sort();
                        for (const ui of ii.attr_class) ei += `.${ui.replace(/"/g,"")}`
                      }
                      const Ri = sR(sR(sR(sR({}, ii.text ? {
                          text: ii.text
                        } : {}), {}, {
                          "nth-child": null !== (ui = ii.nth_child) && void 0 !== ui ? ui : 0,
                          "nth-of-type": null !== (Ui = ii.nth_of_type) && void 0 !== Ui ? Ui : 0
                        }, ii.href ? {
                          href: ii.href
                        } : {}), ii.attr_id ? {
                          attr_id: ii.attr_id
                        } : {}), ii.attributes),
                        Wi = {};
                      return Am(Ri).sort(((ii, ui) => {
                        let [Ui] = ii, [ei] = ui;
                        return function(ii, ui) {
                          return ui > ii ? -1 : ii > ui ? 1 : 0
                        }(Ui, ei)
                      })).forEach((ii => {
                        let [ui, Ui] = ii;
                        return Wi[YG(ui.toString())] = YG(Ui.toString())
                      })), ei += ":", ei += Am(Wi).map((ii => {
                        let [ui, Ui] = ii;
                        return `${ui}="${Ui}"`
                      })).join(""), ei
                    })).join(";")
                  }(function(ii) {
                    return ii.map((ii => {
                      var ui, Ui;
                      const ei = {
                        text: null === (ui = ii.$el_text) || void 0 === ui ? void 0 : ui.slice(0, 400),
                        tag_name: ii.tag_name,
                        href: null === (Ui = ii.attr__href) || void 0 === Ui ? void 0 : Ui.slice(0, 2048),
                        attr_class: dG(ii),
                        attr_id: ii.attr__id,
                        nth_child: ii.nth_child,
                        nth_of_type: ii.nth_of_type,
                        attributes: {}
                      };
                      return Am(ii).filter((ii => {
                        let [ui] = ii;
                        return 0 === ui.indexOf("attr__")
                      })).forEach((ii => {
                        let [ui, Ui] = ii;
                        return ei.attributes[ui] = Ui
                      })), ei
                    }))
                  }(Oi)) : "")
                }, (null === (Gi = Zi[0]) || void 0 === Gi ? void 0 : Gi.$el_text) ? {
                  $el_text: null === (Ii = Zi[0]) || void 0 === Ii ? void 0 : Ii.$el_text
                } : {}, Qi && "click" === Ui.type ? {
                  $external_click_url: Qi
                } : {}, Xi),
                target: ii
              };
              var Oi, ti
            }(ei, {
              e: ii,
              maskAllElementAttributes: Ri.maskAllElementAttributes,
              maskAllText: Ri.maskAllText,
              elementAttributeIgnoreList: Ri.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Ri.disableCaptureUrlHashes
            });
            if (Wi) return !1;
            const li = this.getElementSelectors(ei, mi);
            if (li && li.length > 0 && (Ui.$element_selectors = li), ui === wS) {
              const ui = ii.type || "clipboard";
              if ("paste" !== ui) {
                var Ii, vi;
                const ii = null == Lu || null === (Ii = Lu.getSelection()) || void 0 === Ii ? void 0 : Ii.toString(),
                  ui = Kl(ii);
                if (!ui) return !1;
                Ui.$selected_content = ui, Ui.$clipboard_text_length = null !== (vi = null == ii ? void 0 : ii.length) && void 0 !== vi ? vi : 0
              }
              Ui.$copy_type = ui
            }
            return null === (Gi = this._client) || void 0 === Gi || Gi.capture(ui, Ui), !0
          }
        }
        isBrowserSupported() {
          return tU(null == uU ? void 0 : uU.querySelectorAll)
        }
      },
      iP = class {
        constructor(ii) {
          this._instance = ii
        }
        refresh(ii) {
          const ui = this._instance.config,
            Ui = TU(ui.autocapture) ? ui.autocapture : void 0;
          ii.enabled = !!ui.autocapture, ii.rageclick = ui.rageclick, ii.maskAllElementAttributes = ui.mask_all_element_attributes, ii.maskAllText = ui.mask_all_text, ii.disableCaptureUrlHashes = ui.disable_capture_url_hashes, ii.getCurrentUrl = ui.get_current_url, ii.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ii.url_allowlist = null == Ui ? void 0 : Ui.url_allowlist, ii.url_ignorelist = null == Ui ? void 0 : Ui.url_ignorelist, ii.dom_event_allowlist = null == Ui ? void 0 : Ui.dom_event_allowlist, ii.element_allowlist = null == Ui ? void 0 : Ui.element_allowlist, ii.css_selector_allowlist = null == Ui ? void 0 : Ui.css_selector_allowlist, ii.css_selector_ignorelist = null == Ui ? void 0 : Ui.css_selector_ignorelist, ii.element_attribute_ignorelist = null == Ui ? void 0 : Ui.element_attribute_ignorelist, ii.capture_copied_text = null == Ui ? void 0 : Ui.capture_copied_text
        }
      };
    const uP = om("[ExceptionAutocapture]"),
      UP = () => {},
      eP = ii => {
        var ui;
        if (tU(ii)) return null !== (ui = ii.__posthog_layer__) && void 0 !== ui ? ui : ii.__rrweb_layer__
      };

    function RP(ii, ui, Ui) {
      try {
        if (!(ui in ii)) return UP;
        const ei = {
            next: ii[ui]
          },
          Ri = Ui((function() {
            for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
            return ei.next.apply(this, ui)
          }));
        return tU(Ri) && (Ri.prototype = Ri.prototype || {}, Object.defineProperties(Ri, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: ei
          }
        })), ii[ui] = Ri, () => {
          if (ii[ui] === Ri) return void(ii[ui] = ei.next);
          let Ui = ii[ui],
            Wi = eP(Ui);
          for (; Wi;) {
            if (Wi.next === Ri) return void(Wi.next = ei.next);
            Ui = Wi.next, Wi = eP(Ui)
          }
        }
      } catch (ii) {
        return UP
      }
    }
    const WP = om("[TracingHeaders]"),
      mP = om("[Web Vitals]"),
      lP = 9e5,
      GP = ["CLS", "FCP", "INP", "LCP"],
      IP = ["INP", "LCP"],
      vP = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      SP = "disabled",
      PP = "lazy_loading",
      DP = om("[SessionRecording]"),
      ZP = [Vu, Hu, Eu, fu, Nu, yu, Ku, cu, ou],
      XP = om("[Heatmaps]");

    function QP(ii) {
      return TU(ii) && "clientX" in ii && "clientY" in ii && nU(ii.clientX) && nU(ii.clientY)
    }
    const zP = om("[Product Tours]"),
      YP = ii => {
        var ui;
        return !ii.config.disable_product_tours && !!(null === (ui = ii.persistence) || void 0 === ui ? void 0 : ui.get_property(xi))
      },
      dP = ["$set_once", "$set"],
      sP = om("[SiteApps]"),
      OP = "Error while initializing PostHog app with config id ",
      tP = (ii, ui) => (null == ii ? void 0 : ii.then) ? ii.then(ui) : ui(ii),
      TP = "SDK is not enabled or survey functionality is not yet loaded",
      qP = "Disabled. Not loading surveys.";
    var hP = class {
      constructor(ii, ui) {
        this._configSource = ii, this._initialClientState = ui, this.name = tS, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ii => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ii.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), PS.warn("Remote config unavailable. Not loading surveys.");
          const ui = ii.config.surveys;
          if (jU(ui)) return PS.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = HU(ui) ? ui : ui.length > 0, PS.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ii => {
          this._activeMatchingSurveyCallbacks.slice().forEach((ui => this._notifyActiveMatchingSurveyCallback(ui, ii)))
        }
      }
      setup(ii) {
        if (!this._disposed) return this._initializingClient = ii, tP(ii.kv.initialize(), (() => {
          if (this._initializingClient !== ii || this._disposed) return;
          this._initializingClient = void 0, this._client = ii;
          const ui = ii.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? ui.dispose() : (this._remoteConfigSubscription = ui, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ii, ui, Ui, ei, Ri;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ii = this._remoteConfigSubscription) || void 0 === ii || ii.dispose(), this._remoteConfigSubscription = void 0, null === (ui = this._surveyEventReceiver) || void 0 === ui || ui.dispose(), this._surveyEventReceiver = null, null === (Ui = this._surveyManager) || void 0 === Ui || null === (ei = Ui.dispose) || void 0 === ei || ei.call(Ui), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ii => {
          ii.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Ri = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Ri || Ri.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ii => clearTimeout(ii))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ii, ui;
        null === (ii = this._surveyManager) || void 0 === ii || null === (ui = ii.clearInMemoryInProgressSurveyState) || void 0 === ui || ui.call(ii);
        try {
          var Ui;
          null === (Ui = this._surveyEventReceiver) || void 0 === Ui || Ui.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ii = [];
          for (let ui = 0; ui < localStorage.length; ui++) {
            const Ui = localStorage.key(ui);
            ((null == Ui ? void 0 : Ui.startsWith("seenSurvey_")) || (null == Ui ? void 0 : Ui.startsWith("inProgressSurvey_"))) && ii.push(Ui)
          }
          ii.forEach((ii => localStorage.removeItem(ii)))
        } catch (ii) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ii = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void PS.info("Already initializing surveys, skipping...");
        if (ii.disableSurveys) return void PS.info(qP);
        if (ii.cookielessMode && this._configSource.isOptedOut()) return void PS.info("Not loading surveys in cookieless mode without consent.");
        const ui = this._configSource.getExtensions();
        if (!ui) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (hU(this._isSurveysEnabled) && !ii.advancedEnableSurveys) return;
        const Ui = this._isSurveysEnabled || ii.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ii = ui.generateSurveys;
          if (ii) return this._completeSurveyInitialization(ii, Ui), void(this._isInitializingSurveys = !1);
          const ei = ui.loadExternalDependency;
          if (!ei) return this._handleSurveyLoadError(xu), void(this._isInitializingSurveys = !1);
          ei((ii => {
            try {
              if (this._disposed) return;
              const ui = this._configSource.getExtensions();
              ii || !(null == ui ? void 0 : ui.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ii) : this._completeSurveyInitialization(ui.generateSurveys, Ui)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ii) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ii), ii
        }
      }
      _completeSurveyInitialization(ii, ui) {
        var Ui, ei;
        if (this._disposed) return;
        this._surveyManager = ii(ui), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Ri = null === (Ui = null !== (ei = this._client) && void 0 !== ei ? ei : this._initialClientState) || void 0 === Ui ? void 0 : Ui.kv.get(Gu);
        Ri && this._registerEventOrActionBasedSurveys(Ri), PS.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ii, ui) {
        this._surveyInitializationFailed = !0, PS.error(ii, ui), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: ii
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: ii
        })
      }
      onSurveysLoaded(ii) {
        return this._surveyCallbacks.push(ii), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((ui => ui !== ii))
        }
      }
      getSurveys(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ui;
        const ei = null !== (Ui = this._client) && void 0 !== Ui ? Ui : this._initialClientState;
        if (!ei || this._disposed) return;
        if (this._config.disableSurveys) return PS.info(qP), ii([]);
        const Ri = ei.kv.get(Gu);
        if (Ri && !ui) return ii(Ri, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ui => {
          let {
            surveys: Ui,
            context: ei
          } = ui;
          this._disposed || ii(Ui, ei)
        })).catch((ii => PS.error("Error in survey callback", ii)));
        const Wi = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: ei.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ii => {
          try {
            return this._handleSurveyResponse(ei, ii)
          } catch (ii) {
            return PS.error("Error processing surveys response", ii), this._handleSurveyResponse(ei, {
              statusCode: 0,
              error: ii
            })
          }
        }), (ii => this._handleSurveyResponse(ei, {
          statusCode: 0,
          error: ii
        })));
        this._getSurveysInFlightPromise = Wi;
        const mi = () => {
          this._getSurveysInFlightPromise === Wi && (this._getSurveysInFlightPromise = null)
        };
        Wi.then((ui => {
          mi(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(ui.context), ii(ui.surveys, ui.context))
        }), mi).catch((ii => PS.error("Error in survey callback", ii)))
      }
      _sendSurveysRequest(ii, ui) {
        const Ui = this._client;
        return Ui ? Ui.sendRequest(ii, ui) : new Promise((ii => ii({
          statusCode: 0,
          error: new Error(TP)
        })))
      }
      _handleSurveyResponse(ii, ui) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: TP
          }
        };
        const Ui = ui.statusCode;
        if (200 !== Ui || !ui.json) {
          const ii = `Surveys API could not be loaded, status: ${Ui}`;
          return 0 !== Ui ? PS.error(ii) : ui.error || PS.warn(ii), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ii
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const ei = ui.json.surveys || [];
        return ii.kv.set({
          [Gu]: ei,
          [Iu]: Date.now()
        }), this._registerEventOrActionBasedSurveys(ei), {
          surveys: ei,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ii) {
        var ui;
        const Ui = ii.filter((ii => function(ii) {
          return !(!ii.start_date || ii.end_date)
        }(ii) && (uS(ii) || function(ii) {
          var ui;
          return !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.actions) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length)
        }(ii))));
        null === (ui = this._surveyEventReceiver) || void 0 === ui || ui.replace(Ui)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ii, ui;
        const Ui = null === (ii = null !== (ui = this._client) && void 0 !== ui ? ui : this._initialClientState) || void 0 === ii ? void 0 : ii.kv.get(Iu);
        return nU(Ui) && Date.now() - Ui > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return nU(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ii, ui) {
        var Ui;
        const ei = {
          id: ii,
          current_iteration: null !== (Ui = null == ui ? void 0 : ui.iteration) && void 0 !== Ui ? Ui : null
        };
        DS(ei);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ii) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ii) {
        for (const ui of this._surveyCallbacks) try {
          if (!ii.isLoaded) return ui([], ii);
          this.getSurveys(ui)
        } catch (ii) {
          PS.error("Error in survey callback", ii)
        }
      }
      getActiveMatchingSurveys(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!jU(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ii, ui);
        PS.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ii) {
        var ui, Ui;
        if (this._disposed) return () => {};
        const ei = {
          callback: ii,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(ei), this._startActiveMatchingSurveyConditions();
        const Ri = null === (ui = null !== (Ui = this._client) && void 0 !== Ui ? Ui : this._initialClientState) || void 0 === ui ? void 0 : ui.kv.get(Gu);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Ri && !jU(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(ei, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(ei), () => {
          var ii;
          ei.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ii => ii !== ei)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ii = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ii || ii.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ii, ui, Ui;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ii = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ii || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ui = (Ui = this._configSource).onMatchingConditionsChanged) || void 0 === ui ? void 0 : ui.call(Ui, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ii, ui) {
        if (this._disposed || !ii.active) return;
        const Ui = ++ii.revision,
          ei = ei => {
            if (!this._disposed && ii.active && Ui === ii.revision) try {
              const Ui = null != ui ? ui : {
                  isLoaded: !0
                },
                Ri = JSON.stringify([ei, Ui]);
              if (Ri === ii.lastResult) return;
              ii.lastResult = Ri, ii.callback(ei, Ui)
            } catch (ii) {
              PS.error("Error in active matching surveys callback", ii)
            }
          };
        try {
          ui && !ui.isLoaded ? ei([]) : this.getActiveMatchingSurveys(ei)
        } catch (ii) {
          PS.error("Error in active matching surveys callback", ii)
        }
      }
      _getSurveyById(ii) {
        let ui = null;
        return this.getSurveys((Ui => {
          var ei;
          ui = null !== (ei = Ui.find((ui => ui.id === ii))) && void 0 !== ei ? ei : null
        })), ui
      }
      _checkSurveyEligibility(ii) {
        if (jU(this._surveyManager)) return {
          eligible: !1,
          reason: TP
        };
        const ui = "string" == typeof ii ? this._getSurveyById(ii) : ii;
        return ui ? this._surveyManager.checkSurveyEligibility(ui) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ii) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (jU(this._surveyManager)) return {
          eligible: !1,
          reason: TP
        };
        const ui = "string" == typeof ii ? this._getSurveyById(ii) : ii;
        return ui ? this._surveyManager.checkSurveyRenderability(ui) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ii) {
        if (jU(this._surveyManager)) return PS.warn("init was not called"), {
          visible: !1,
          disabledReason: TP
        };
        const ui = this._checkSurveyRenderability(ii);
        return {
          visible: ui.eligible,
          disabledReason: ui.reason
        }
      }
      canRenderSurveyAsync(ii, ui) {
        return jU(this._surveyManager) ? (PS.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: TP
        })) : new Promise((Ui => {
          this.getSurveys((ui => {
            var ei;
            const Ri = null !== (ei = ui.find((ui => ui.id === ii))) && void 0 !== ei ? ei : null;
            if (Ri) {
              const ii = this._checkSurveyRenderability(Ri);
              Ui({
                visible: ii.eligible,
                disabledReason: ii.reason
              })
            } else Ui({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), ui)
        }))
      }
      renderSurvey(ii, ui, Ui) {
        var ei;
        if (!this._configSource.isCapturing()) return;
        if (jU(this._surveyManager)) return void PS.warn("init was not called");
        const Ri = "string" == typeof ii ? this._getSurveyById(ii) : ii;
        if (!(null == Ri ? void 0 : Ri.id)) return void PS.warn("Survey not found");
        if (!ZS.includes(Ri.type)) return void PS.warn(`Surveys of type ${Ri.type} cannot be rendered in the app`);
        const Wi = null == uU ? void 0 : uU.querySelector(ui);
        if (Wi) {
          if (null === (ei = Ri.appearance) || void 0 === ei ? void 0 : ei.surveyPopupDelaySeconds) {
            PS.info(`Rendering survey ${Ri.id} with delay of ${Ri.appearance.surveyPopupDelaySeconds} seconds`);
            const ii = setTimeout((() => {
              var ui, ei;
              this._renderTimeouts.delete(ii), !this._disposed && this._configSource.isCapturing() && (PS.info(`Rendering survey ${Ri.id} with delay of ${null===(ui=Ri.appearance)||void 0===ui?void 0:ui.surveyPopupDelaySeconds} seconds`), null === (ei = this._surveyManager) || void 0 === ei || ei.renderSurvey(Ri, Wi, Ui), PS.info(`Survey ${Ri.id} rendered`))
            }), 1e3 * Ri.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ii)
          }
          this._surveyManager.renderSurvey(Ri, Wi, Ui)
        } else PS.warn("Survey element not found")
      }
      displaySurvey(ii, ui) {
        var Ui;
        if (!this._configSource.isCapturing()) return;
        if (jU(this._surveyManager)) return void PS.warn("init was not called");
        const ei = this._getSurveyById(ii);
        if (!ei) return void PS.warn("Survey not found");
        let Ri = ei;
        if ((null === (Ui = ei.appearance) || void 0 === Ui ? void 0 : Ui.surveyPopupDelaySeconds) && ui.ignoreDelay && (Ri = sR(sR({}, ei), {}, {
            appearance: sR(sR({}, ei.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), ui.displayType !== nI && ui.initialResponses && PS.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === ui.ignoreConditions) {
          const ii = this._checkSurveyEligibility(ei);
          if (!ii.eligible) return void PS.warn("Survey is not eligible to be displayed: ", ii.reason)
        }
        ui.displayType !== VI ? this._surveyManager.handlePopoverSurvey(Ri, ui) : this.renderSurvey(Ri, ui.selector, ui.properties)
      }
      cancelPendingSurvey(ii) {
        jU(this._surveyManager) ? PS.warn("init was not called") : this._surveyManager.cancelSurvey(ii)
      }
      handlePageUnload() {
        var ii, ui;
        null === (ii = this._surveyManager) || void 0 === ii || null === (ui = ii.handlePageUnload) || void 0 === ui || ui.call(ii)
      }
    };

    function gP(ii, ui, Ui) {
      if (jU(ii)) return !1;
      switch (Ui) {
        case "exact":
          return ii === ui;
        case "contains": {
          const Ui = ui.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Ui, "i").test(ii)
        }
        case "regex":
          try {
            return new RegExp(ui).test(ii)
          } catch (ii) {
            return !1
          }
        default:
          return !1
      }
    }
    var rP = class {
        constructor(ii) {
          this._instance = ii, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Jv, this._checkStep = (ii, ui) => this._checkStepEvent(ii, ui) && this._checkStepUrl(ii, ui) && this._checkStepElement(ii, ui) && this._checkStepProperties(ii, ui), this._checkStepEvent = (ii, ui) => !(null == ui ? void 0 : ui.event) || (null == ii ? void 0 : ii.event) === (null == ui ? void 0 : ui.event)
        }
        init() {
          var ii, ui;
          hU(null === (ii = this._instance) || void 0 === ii ? void 0 : ii._addCaptureHook) || (this._captureHookUnsubscribe = null === (ui = this._instance) || void 0 === ui ? void 0 : ui._addCaptureHook(((ii, ui) => {
            this.on(ii, ui)
          })))
        }
        dispose() {
          var ii, ui;
          null === (ii = this._captureHookUnsubscribe) || void 0 === ii || ii.call(this), this._captureHookUnsubscribe = void 0, null === (ui = this._instance) || void 0 === ui || null === (ui = ui.autocapture) || void 0 === ui || ui.setElementSelectors(new Set, this), this._debugEventEmitter = new Jv
        }
        register(ii) {
          var ui, Ui;
          if (!hU(null === (ui = this._instance) || void 0 === ui ? void 0 : ui._addCaptureHook) && (ii.forEach((ii => {
              var ui;
              this._actionRegistry.add(ii), null === (ui = ii.steps) || void 0 === ui || ui.forEach((ii => {
                this._actionEvents.add((null == ii ? void 0 : ii.event) || "")
              }))
            })), null === (Ui = this._instance) || void 0 === Ui ? void 0 : Ui.autocapture)) {
            const ii = new Set;
            this._actionRegistry.forEach((ui => {
              var Ui;
              null === (Ui = ui.steps) || void 0 === Ui || Ui.forEach((ui => {
                (null == ui ? void 0 : ui.selector) && ii.add(ui.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ii, this)
          }
        }
        replace(ii) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ii)
        }
        on(ii, ui) {
          null != ui && 0 != ii.length && (this._actionEvents.has(ii) || this._actionEvents.has(ui.event)) && this._actionRegistry.forEach((ii => {
            this._checkAction(ui, ii) && this._debugEventEmitter.emit("actionCaptured", ii.name)
          }))
        }
        _addActionHook(ii) {
          this.onAction("actionCaptured", (ui => ii(ui)))
        }
        _checkAction(ii, ui) {
          if (null == (null == ui ? void 0 : ui.steps)) return !1;
          for (const Ui of ui.steps)
            if (this._checkStep(ii, Ui)) return !0;
          return !1
        }
        onAction(ii, ui) {
          return this._debugEventEmitter.on(ii, ui)
        }
        _checkStepUrl(ii, ui) {
          if (null == ui ? void 0 : ui.url) {
            var Ui;
            const ei = null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$current_url;
            if (!ei || "string" != typeof ei) return !1;
            if (!gP(ei, ui.url, ui.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ii, ui) {
          return !!this._checkStepHref(ii, ui) && !!this._checkStepText(ii, ui) && !!this._checkStepSelector(ii, ui)
        }
        _checkStepHref(ii, ui) {
          var Ui;
          if (!(null == ui ? void 0 : ui.href)) return !0;
          const ei = this._getElementsList(ii);
          if (ei.length > 0) return ei.some((ii => gP(ii.href, ui.href, ui.href_matching || "exact")));
          const Ri = (null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$elements_chain) || "";
          return !!Ri && gP(function(ii) {
            const ui = ii.match(/(?::|")href="(.*?)"/);
            return ui ? ui[1] : ""
          }(Ri), ui.href, ui.href_matching || "exact")
        }
        _checkStepText(ii, ui) {
          var Ui;
          if (!(null == ui ? void 0 : ui.text)) return !0;
          const ei = this._getElementsList(ii);
          if (ei.length > 0) return ei.some((ii => gP(ii.text, ui.text, ui.text_matching || "exact") || gP(ii.$el_text, ui.text, ui.text_matching || "exact")));
          const Ri = (null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$elements_chain) || "";
          return !!Ri && (Wi = function(ii) {
            const ui = [],
              Ui = /(?::|")text="(.*?)"/g;
            let ei;
            for (; !jU(ei = Ui.exec(ii));) ui.includes(ei[1]) || ui.push(ei[1]);
            return ui
          }(Ri), mi = ui.text, li = ui.text_matching || "exact", Wi.some((ii => gP(ii, mi, li))));
          var Wi, mi, li
        }
        _checkStepSelector(ii, ui) {
          var Ui, ei;
          if (!(null == ui ? void 0 : ui.selector)) return !0;
          const Ri = null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$element_selectors;
          if (null == Ri ? void 0 : Ri.includes(ui.selector)) return !0;
          const Wi = (null == ii || null === (ei = ii.properties) || void 0 === ei ? void 0 : ei.$elements_chain) || "";
          if (ui.selector_regex && Wi) try {
            return new RegExp(ui.selector_regex).test(Wi)
          } catch (ii) {
            return !1
          }
          return !1
        }
        _getElementsList(ii) {
          var ui;
          return null == (null == ii || null === (ui = ii.properties) || void 0 === ui ? void 0 : ui.$elements) ? [] : null == ii ? void 0 : ii.properties.$elements
        }
        _checkStepProperties(ii, ui) {
          return !(null == ui ? void 0 : ui.properties) || 0 === ui.properties.length || WS(ui.properties.reduce(((ii, ui) => {
            const Ui = OU(ui.value) ? ui.value.map(String) : null != ui.value ? [String(ui.value)] : [];
            return ii[ui.key] = {
              values: Ui,
              operator: ui.operator || "exact"
            }, ii
          }), {}), null == ii ? void 0 : ii.properties)
        }
      },
      kP = class {
        constructor(ii, ui) {
          var Ui, ei;
          this._pendingActivatedItems = [], this._instance = ii, this._onActivationChanged = ui, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Ui = this._instance) || void 0 === Ui || null === (ei = Ui.onSessionId) || void 0 === ei ? void 0 : ei.call(Ui, (ii => this._onSessionIdChanged(ii)))
        }
        _shouldPersistArmedActivation(ii) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ii) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ii, ui) {
          return !!ii && WS(ii.propertyFilters, null == ui ? void 0 : ui.properties)
        }
        _buildEventToItemMap(ii, ui) {
          const Ui = new Map;
          return ii.forEach((ii => {
            var ei;
            null === (ei = ii.conditions) || void 0 === ei || null === (ei = ei[ui]) || void 0 === ei || null === (ei = ei.values) || void 0 === ei || ei.forEach((ui => {
              if (null == ui ? void 0 : ui.name) {
                const ei = Ui.get(ui.name) || [];
                ei.push(ii.id), Ui.set(ui.name, ei)
              }
            }))
          })), Ui
        }
        _getMatchingItems(ii, ui, Ui) {
          const ei = (Ui === dI ? this._eventToItems : this._cancelEventToItems).get(ii);
          let Ri = [];
          return this._getItems((ii => {
            Ri = ii.filter((ii => null == ei ? void 0 : ei.includes(ii.id)))
          })), Ri.filter((ei => {
            var Ri;
            const Wi = null === (Ri = ei.conditions) || void 0 === Ri || null === (Ri = Ri[Ui]) || void 0 === Ri || null === (Ri = Ri.values) || void 0 === Ri ? void 0 : Ri.find((ui => ui.name === ii));
            return this._doesEventMatchFilter(Wi, ui)
          }))
        }
        register(ii) {
          this._register(ii, !1)
        }
        replace(ii) {
          this._register(ii, !0)
        }
        _register(ii, ui) {
          var Ui;
          hU(null === (Ui = this._instance) || void 0 === Ui ? void 0 : Ui._addCaptureHook) || (this._setupEventBasedItems(ii, ui), this._setupActionBasedItems(ii, ui))
        }
        _setupActionBasedItems(ii, ui) {
          const Ui = ii.filter((ii => {
            var ui;
            return null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.actions) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length
          }));
          var ei;
          if (ui && this._actionToItems.clear(), 0 === Ui.length) return void(ui && (null === (ei = this._actionMatcher) || void 0 === ei || ei.replace([])));
          this._actionMatcher || (this._actionMatcher = new rP(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ii => this.onAction(ii))));
          const Ri = [];
          Ui.forEach((ii => {
            var ui;
            null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.actions) || void 0 === ui || ui.values.forEach((ui => {
              if (Ri.push(ui), ui.name) {
                var Ui;
                const ei = null !== (Ui = this._actionToItems.get(ui.name)) && void 0 !== Ui ? Ui : [];
                ei.includes(ii.id) || ei.push(ii.id), this._actionToItems.set(ui.name, ei)
              }
            }))
          })), ui ? this._actionMatcher.replace(Ri) : this._actionMatcher.register(Ri)
        }
        _mergeItemMaps(ii, ui) {
          ui.forEach(((ui, Ui) => {
            var ei;
            const Ri = null !== (ei = ii.get(Ui)) && void 0 !== ei ? ei : [];
            ui.forEach((ii => {
              Ri.includes(ii) || Ri.push(ii)
            })), ii.set(Ui, Ri)
          }))
        }
        _setupEventBasedItems(ii, ui) {
          var Ui, ei;
          const Ri = ii.filter((ii => {
              var ui, Ui;
              return (null === (ui = ii.conditions) || void 0 === ui ? void 0 : ui.events) && (null === (Ui = ii.conditions) || void 0 === Ui || null === (Ui = Ui.events) || void 0 === Ui || null === (Ui = Ui.values) || void 0 === Ui ? void 0 : Ui.length) > 0
            })),
            Wi = ii.filter((ii => {
              var ui, Ui;
              return (null === (ui = ii.conditions) || void 0 === ui ? void 0 : ui.cancelEvents) && (null === (Ui = ii.conditions) || void 0 === Ui || null === (Ui = Ui.cancelEvents) || void 0 === Ui || null === (Ui = Ui.values) || void 0 === Ui ? void 0 : Ui.length) > 0
            })),
            mi = this._buildEventToItemMap(ii, dI),
            li = this._buildEventToItemMap(ii, sI);
          ui ? (this._eventToItems = mi, this._cancelEventToItems = li) : (this._mergeItemMaps(this._eventToItems, mi), this._mergeItemMaps(this._cancelEventToItems, li)), (0 !== Ri.length || 0 !== Wi.length || ii.some((ii => {
            var ui;
            return null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.actions) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length
          }))) && (null !== (Ui = this._captureHookUnsubscribe) && void 0 !== Ui || (this._captureHookUnsubscribe = null === (ei = this._instance) || void 0 === ei ? void 0 : ei._addCaptureHook(((ii, ui) => {
            this.onEvent(ii, ui)
          }))))
        }
        onEvent(ii, ui) {
          var Ui, ei;
          const Ri = this._getLogger(),
            Wi = (null == ui || null === (Ui = ui.properties) || void 0 === Ui ? void 0 : Ui.$survey_id) || (null == ui || null === (ei = ui.properties) || void 0 === ei ? void 0 : ei.$product_tour_id);
          if (Wi && this.getActivatedIds().includes(Wi)) {
            const Ui = this._activationOutcome(ii, Wi, ui);
            if ("consume" === Ui) return Ri.info("event consumed activated item, removing it", {
              event: ii,
              itemId: Wi
            }), void this._deactivateItems([Wi]);
            if ("persist" === Ui) return Ri.info("shown item promoted to persisted activation", {
              event: ii,
              itemId: Wi
            }), this._persistActivation(Wi), void this._clearActivationTimestamps([Wi])
          }
          if (this._cancelEventToItems.has(ii)) {
            const Ui = this._getMatchingItems(ii, ui, sI);
            Ui.length > 0 && (Ri.info("cancel event matched, cancelling items", {
              event: ii,
              itemsToCancel: Ui.map((ii => ii.id))
            }), this._deactivateItems(Ui.map((ii => ii.id))), Ui.forEach((ii => this._cancelPendingItem(ii.id))))
          }
          if (!this._eventToItems.has(ii)) return;
          Ri.info("event name matched", {
            event: ii,
            eventPayload: ui,
            items: this._eventToItems.get(ii)
          });
          const mi = this._getMatchingItems(ii, ui, dI);
          this._activateItems(mi.map((ii => ii.id)))
        }
        onAction(ii) {
          this._actionToItems.has(ii) && this._activateItems(this._actionToItems.get(ii) || [])
        }
        _activateItems(ii) {
          var ui, Ui;
          if (0 === ii.length) return;
          const ei = !!(null === (ui = this._instance) || void 0 === ui || null === (Ui = ui.get_session_id) || void 0 === Ui ? void 0 : Ui.call(ui)),
            Ri = [];
          for (const Wi of ii) ei && this._shouldPersistArmedActivation(Wi) ? this._persistActivation(Wi) && this._recordActivationTimestamp(Wi) : Ri.push(Wi);
          Ri.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Ri])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ii) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ui => ui !== ii));
          const ui = this._getPersistedActivatedIds();
          return !ui.includes(ii) && (this._setActivatedItems([...ui, ii]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ii) {
          const ui = new Set(ii);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ii => !ui.has(ii)));
          const Ui = this._getRawPersistedActivatedIds(),
            ei = Ui.filter((ii => !ui.has(ii)));
          ei.length !== Ui.length && (this._setActivatedItems(ei), 0 === ei.length && this._clearActivationSession()), this._clearActivationTimestamps(ii), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var ii;
            null === (ii = this._onActivationChanged) || void 0 === ii || ii.call(this)
          } catch (ii) {
            this._getLogger().error("Error while handling activated items change", ii)
          }
        }
        _getRawActivationTimestamps() {
          var ii;
          const ui = this._getActivationTimestampsKey();
          if (!ui) return {};
          const Ui = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[ui];
          return Ui && "object" == typeof Ui ? Ui : {}
        }
        _recordActivationTimestamp(ii) {
          if (!this._getActivationTimestampsKey()) return;
          const ui = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(sR(sR({}, ui), {}, {
            [ii]: Date.now()
          }))
        }
        _clearActivationTimestamps(ii) {
          if (!this._getActivationTimestampsKey()) return;
          const ui = this._getRawActivationTimestamps(),
            Ui = {};
          let ei = !1;
          for (const [Ri, Wi] of Object.entries(ui)) ii.includes(Ri) ? ei = !0 : Ui[Ri] = Wi;
          ei && (qU(Ui) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Ui))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ii) {
          if (!this._getPersistedActivatedIds().includes(ii)) return;
          const ui = this._getRawActivationTimestamps()[ii];
          return nU(ui) ? ui : void 0
        }
        _getRawPersistedActivatedIds() {
          var ii;
          const ui = this._getActivatedKey();
          return (null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[ui]) || []
        }
        _getPersistedActivatedIds() {
          var ii, ui, Ui;
          const ei = this._getRawPersistedActivatedIds();
          if (0 === ei.length) return [];
          const Ri = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[this._getActivatedSessionKey()],
            Wi = null === (ui = this._instance) || void 0 === ui || null === (Ui = ui.get_session_id) || void 0 === Ui ? void 0 : Ui.call(ui);
          return Wi && Ri === Wi ? ei : []
        }
        _stampActivationSession() {
          var ii, ui;
          const Ui = null === (ii = this._instance) || void 0 === ii || null === (ui = ii.get_session_id) || void 0 === ui ? void 0 : ui.call(ii);
          Ui && this._setActivatedSession(Ui)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ii) {
          var ui;
          const Ui = null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui ? void 0 : ui.props[this._getActivatedSessionKey()];
          if (Ui && Ui !== ii) {
            const ii = this._getRawPersistedActivatedIds(),
              ui = this._getRawActivationTimestamps();
            ii.length > 0 && (this._setActivatedItems([]), ii.filter((ii => nU(ui[ii]))).forEach((ii => this._cancelPendingItem(ii)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ii.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ii => !this._isItemPermanentlyIneligible(ii)))
        }
        dispose() {
          var ii, ui, Ui;
          null === (ii = this._sessionIdUnsubscribe) || void 0 === ii || ii.call(this), this._sessionIdUnsubscribe = void 0, null === (ui = this._captureHookUnsubscribe) || void 0 === ui || ui.call(this), this._captureHookUnsubscribe = void 0, null === (Ui = this._actionMatcher) || void 0 === Ui || Ui.dispose(), this._actionMatcher = void 0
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
      jP = class extends kP {
        constructor(ii, ui) {
          super(ii, ui)
        }
        _getActivatedKey() {
          return vu
        }
        _getActivatedSessionKey() {
          return Su
        }
        _getActivationTimestampsKey() {
          return Pu
        }
        _writeActivationTimestamps(ii) {
          var ui;
          null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
            $surveys_activated_timestamps: ii
          })
        }
        _clearActivationTimestampsStore() {
          var ii;
          null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii || ii.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ii) {
          var ui;
          let Ui;
          this._getItems((ui => {
            Ui = ui.find((ui => ui.id === ii))
          }));
          const ei = null == Ui || null === (ui = Ui.appearance) || void 0 === ui ? void 0 : ui.surveyPopupDelaySeconds;
          return nU(ei) && ei > 0
        }
        _getShownEventName() {
          return qI
        }
        _getItems(ii) {
          var ui;
          null === (ui = this._instance) || void 0 === ui || ui.getSurveys(ii)
        }
        _cancelPendingItem(ii) {
          var ui;
          null === (ui = this._instance) || void 0 === ui || ui.cancelPendingSurvey(ii)
        }
        _getLogger() {
          return PS
        }
        _setActivatedItems(ii) {
          var ui;
          null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
            $surveys_activated: ii
          })
        }
        _setActivatedSession(ii) {
          var ui;
          null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
            $surveys_activated_session: ii
          })
        }
        _clearActivatedSession() {
          var ii;
          null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii || ii.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(ii, ui, Ui) {
          var ei;
          if (ii === gI && !1 === (null == Ui || null === (ei = Ui.properties) || void 0 === ei ? void 0 : ei.$survey_completed)) return "ignore";
          let Ri;
          return this._getItems((ii => {
            Ri = ii.find((ii => ii.id === ui))
          })), !Ri || function(ii) {
            var ui;
            return uS(ii) && !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.events) || void 0 === ui ? void 0 : ui.repeatedActivation) || "always" === ii.schedule
          }(Ri) ? ii === qI ? "consume" : "ignore" : ii === qI ? "persist" : ii === hI || ii === gI ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      nP = class {
        constructor(ii) {
          this._instance = ii
        }
        initialize() {}
        get(ii) {
          if ("string" == typeof ii) return this._instance.get_property(ii);
          const ui = {};
          for (const Ui of ii) {
            const ii = this._instance.get_property(Ui);
            hU(ii) || (ui[Ui] = ii)
          }
          return ui
        }
        set(ii, ui) {
          this._instance.register("string" == typeof ii ? {
            [ii]: ui
          } : ii)
        }
        remove(ii) {
          "string" != typeof ii ? ii.forEach((ii => this._instance.unregister(ii))) : this._instance.unregister(ii)
        }
      },
      VP = class {
        constructor(ii) {
          this._instance = ii
        }
        get() {
          const ii = this._instance.config;
          return {
            disableSurveys: ii.disable_surveys,
            cookielessMode: !!ii.cookieless_mode,
            advancedEnableSurveys: ii.advanced_enable_surveys,
            requestTimeoutMs: ii.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const ii = null == IU ? void 0 : IU.__PosthogExtensions__;
          if (!ii) return;
          const {
            generateSurveys: ui,
            loadExternalDependency: Ui
          } = ii;
          return {
            generateSurveys: ui ? ii => ui(this._instance, ii) : void 0,
            loadExternalDependency: Ui ? ii => Ui(this._instance, "surveys", ii) : void 0
          }
        }
        createEventReceiver(ii) {
          return new jP(this._instance, ii)
        }
        onMatchingConditionsChanged(ii) {
          const ui = this._instance._addCaptureHook((ui => {
              "$pageview" !== ui && ui !== qI && ui !== hI && ui !== gI || ii()
            })),
            Ui = () => ii();
          pm(Lu, "PHSurveyShown", Ui);
          let ei = !1;
          const Ri = this._instance.onFeatureFlags((() => {
            ei && ii()
          }));
          return ei = !0, () => {
            ei = !1, ui(), Ri(), null == Lu || Lu.removeEventListener("PHSurveyShown", Ui)
          }
        }
      };
    const HP = (null == Lu ? void 0 : Lu.location) ? aG(Lu.location.hash, "__posthog") || aG(location.hash, "state") : null,
      EP = "_postHogToolbarParams",
      fP = om("[Toolbar]"),
      NP = om("[FeatureFlags]"),
      yP = om("[FeatureFlags]", {
        debugEnabled: !0
      }),
      KP = "\" failed. Feature flags didn't load in time.",
      cP = [502, 504],
      oP = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      FP = "connection_error",
      xP = ii => {
        const ui = {};
        for (let Ui = 0; ii.length > Ui; Ui++) ui[ii[Ui]] = !0;
        return ui
      },
      aP = ii => {
        const ui = {};
        for (const [Ui, ei] of Am(ii || {})) ei && (ui[Ui] = ei);
        return ui
      };
    var AP = class {
      constructor(ii) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = NP, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ii = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ii && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ii, ui;
          const Ui = this._refreshIntervalMs,
            ei = null !== (ii = this._dueRefreshIntervalMs) && void 0 !== ii ? ii : Ui;
          hU(Ui) || hU(ei) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (ui = this._lastRefreshAt) && void 0 !== ui ? ui : 0) < ei || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Ui : Math.min(2 * ei, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var ii;
          "visible" === (null === (ii = this._document) || void 0 === ii ? void 0 : ii.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = ii
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(ii) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (ii) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = ii, this._logger = ii.logger.createLogger("[FeatureFlags]"), tP(ii.kv.initialize(), (() => {
          this._initializingClient === ii && (this._initializingClient = void 0, this._client = ii, this._finishSetup(ii))
        }))
      }
      _finishSetup(ii) {
        var ui;
        if (this._client === ii) return this._window && pm(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ii.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (ui = this._crossTabPersistence) || void 0 === ui ? void 0 : ui.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ii;
        const ui = this._config.refreshIntervalMs,
          Ui = !this._config.remoteRequestsDisabled && this._document && !hU(ui) && ui > 0 ? ui : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Ui), Ui !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), hU(Ui) || (this._refreshIntervalMs = Ui, this._dueRefreshIntervalMs = Ui, this._scheduleNextRefresh(), (null === (ii = this._document) || void 0 === ii ? void 0 : ii.addEventListener) && (pm(this._document, Oi, this._onVisibilityChange), Fm(oP, (ii => {
          pm(this._document, ii, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        hU(this._refreshIntervalMs) || (hU(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ii, ui;
        hU(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ii = this._document) || void 0 === ii || null === (ui = ii.removeEventListener) || void 0 === ui || ui.call(ii, "visibilitychange", this._onVisibilityChange), Fm(oP, (ii => {
          var ui, Ui;
          null === (ui = this._document) || void 0 === ui || null === (Ui = ui.removeEventListener) || void 0 === Ui || Ui.call(ui, ii, this._onUserInteraction, {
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
        var ii, ui, Ui;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "YU"), this._settleReloads(this._activeReloads, "YU"), this._client && (this._clearDebouncer(), null === (ii = this._dynamicProperties) || void 0 === ii || ii.dispose(), this._dynamicProperties = void 0, null === (ui = this._crossTabPersistenceUnsubscribe) || void 0 === ui || ui.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Ui = this._window) || void 0 === Ui || Ui.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ii) {
        var ui;
        return this._bootstrapState && ii in this._bootstrapState ? this._bootstrapState[ii] : null === (ui = this._client) || void 0 === ui ? void 0 : ui.kv.get(ii)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ii;
        return !hU(null === (ii = this._client) || void 0 === ii ? void 0 : ii.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ii) {
        this._persist((() => {
          var ui;
          return null === (ui = this._client) || void 0 === ui ? void 0 : ui.kv.set(ii)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ii, ui, Ui) {
        if (!this._crossTabPersistence || !ii.$enabled_feature_flags) return;
        const ei = this._prop("$enabled_feature_flags") || {},
          Ri = ii.$enabled_feature_flags || {},
          Wi = ui.flags || ui.featureFlags,
          mi = ui.flags ? Object.entries(ui.flags).filter((ii => {
            let [, ui] = ii;
            return !(null == ui ? void 0 : ui.failed)
          })).map((ii => {
            let [ui] = ii;
            return ui
          })) : [],
          Ii = !!ui.errorsWhileComputingFlags && !!ui.flags,
          Zi = Ii ? mi : Ui && !OU(Wi) ? Object.keys(Wi || {}) : Array.from(new Set([...Object.keys(ei), ...Object.keys(Ri)])),
          Xi = this._prop("$feature_flag_payloads") || {},
          Qi = ii.$feature_flag_payloads || {},
          zi = Ii || Ui ? Zi : Array.from(new Set([...Object.keys(Xi), ...Object.keys(Qi)])),
          di = !Ii && !Ui,
          si = !!di || Zi,
          Oi = !!di || zi,
          ti = {
            [li]: si,
            [Di]: si,
            [Yi]: Oi
          };
        ii.$feature_flag_details && (ti[Gi] = si);
        for (const li of [Si, vi, Pi]) hU(ii[li]) || (ti[li] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(ti)
      }
      _remove(ii) {
        this._persist((() => {
          var ui;
          return null === (ui = this._client) || void 0 === ui ? void 0 : ui.kv.remove(ii)
        }))
      }
      _persist(ii) {
        try {
          ii()
        } catch (ii) {
          this._logger.error("Failed to update feature flag persistence", ii)
        }
      }
      _rebuildEventProperties() {
        const ii = {};
        for (const ei of [li, Yi, Si, di]) {
          const ui = this._prop(ei);
          hU(ui) || (ii[ei] = ui)
        }
        this._baseEventProperties = ii;
        const ui = sR({}, ii),
          Ui = this._prop(Di);
        if (Ui)
          for (const [ei, Ri] of Object.entries(Ui)) ui[`$feature/${ei}`] = Ri;
        this._eventPropertiesWithFlagValues = ui
      }
      _isCacheStale() {
        const ii = this._config.cacheTtlMs;
        if (!ii || 0 >= ii) return !1;
        const ui = this._prop(vi);
        return "number" != typeof ui || Date.now() - ui > ii
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ii = this._config.evaluationContexts;
        return (null == ii ? void 0 : ii.length) ? ii.filter((ii => {
          const ui = ii && "string" == typeof ii && ii.trim().length > 0;
          return ui || this._logger.error("Invalid evaluation context found:", ii, "Expected non-empty string"), ui
        })) : []
      }
      _getValidFlagKeys() {
        const ii = this._config.flagKeys;
        if (!hU(ii)) return ii.filter((ii => {
          const ui = ii && "string" == typeof ii && ii.trim().length > 0;
          return ui || this._logger.error("Invalid flag key found:", ii, "Expected non-empty string"), ui
        }))
      }
      initialize() {
        var ii, ui;
        const Ui = this._config,
          ei = null !== (ii = null === (ui = Ui.bootstrap) || void 0 === ui ? void 0 : ui.featureFlags) && void 0 !== ii ? ii : {};
        if (Object.keys(ei).length) {
          var Ri, Wi;
          const ii = null !== (Ri = null === (Wi = Ui.bootstrap) || void 0 === Wi ? void 0 : Wi.featureFlagPayloads) && void 0 !== Ri ? Ri : {},
            ui = Object.keys(ei).filter((ii => !hU(ei[ii]))).reduce(((ii, ui) => (ii[ui] = ei[ui], ii)), {}),
            mi = Object.keys(ii).filter((ii => ui[ii])).reduce(((ui, Ui) => (ui[Ui] = ii[Ui], ui)), {});
          return this._receivedFeatureFlags({
            featureFlags: ui,
            featureFlagPayloads: mi
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ii, ui, Ui) {
        var ei, Ri;
        const Wi = (null == Ui ? void 0 : Ui.merge) && null !== (ei = this._prop("$enabled_feature_flags")) && void 0 !== ei ? ei : {},
          mi = (null == Ui ? void 0 : Ui.merge) && null !== (Ri = this._prop("$feature_flag_payloads")) && void 0 !== Ri ? Ri : {},
          li = sR(sR({}, Wi), ii),
          Gi = sR(sR({}, mi), ui),
          Ii = {};
        for (const [vi, Si] of Object.entries(li)) Ii[vi] = {
          key: vi,
          enabled: XW(Si),
          variant: QW(Si),
          reason: void 0,
          metadata: hU(null == Gi ? void 0 : Gi[vi]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Gi[vi]
          }
        };
        this._receivedFeatureFlags({
          flags: Ii
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ii = this._prop(Gi),
          ui = this._prop(di),
          Ui = this._prop(si);
        if (!Ui && !ui) return ii || {};
        const ei = am({}, ii || {}),
          Ri = [...new Set([...Object.keys(Ui || {}), ...Object.keys(ui || {})])];
        for (const li of Ri) {
          var Wi, mi;
          const ii = ei[li],
            Ri = null == ui ? void 0 : ui[li],
            Gi = hU(Ri) ? null !== (Wi = null == ii ? void 0 : ii.enabled) && void 0 !== Wi && Wi : !!Ri,
            Ii = hU(Ri) ? null == ii ? void 0 : ii.variant : "string" == typeof Ri ? Ri : void 0,
            vi = null == Ui ? void 0 : Ui[li],
            Si = sR(sR({}, ii), {}, {
              enabled: Gi,
              variant: Gi ? null != Ii ? Ii : null == ii ? void 0 : ii.variant : void 0
            });
          Gi !== (null == ii ? void 0 : ii.enabled) && (Si.original_enabled = null == ii ? void 0 : ii.enabled), Ii !== (null == ii ? void 0 : ii.variant) && (Si.original_variant = null == ii ? void 0 : ii.variant), vi && (Si.metadata = sR(sR({}, null == ii ? void 0 : ii.metadata), {}, {
            payload: vi,
            original_payload: null == ii || null === (mi = ii.metadata) || void 0 === mi ? void 0 : mi.payload
          })), ei[li] = Si
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ii,
          overriddenPayloads: Ui,
          finalDetails: ei
        }), this._override_warning = !0), ei
      }
      getAllFeatureFlags() {
        const ii = this.getFlagVariants(),
          ui = this.getFlagPayloads();
        return Object.keys(ii).map((Ui => {
          const ei = ii[Ui];
          return {
            key: Ui,
            enabled: XW(ei),
            variant: QW(ei),
            payload: ZW(ui[Ui])
          }
        }))
      }
      getFlagVariants() {
        const ii = this._prop(Di),
          ui = this._prop(di);
        if (!ui) return ii || {};
        const Ui = am({}, ii || {}),
          ei = Object.keys(ui);
        for (let Ri = 0; ei.length > Ri; Ri++) Ui[ei[Ri]] = ui[ei[Ri]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ii,
          overriddenFlags: ui,
          finalFlags: Ui
        }), this._override_warning = !0), Ui
      }
      getFlagPayloads() {
        const ii = this._prop(Yi),
          ui = this._prop(si);
        if (!ui) return ii || {};
        const Ui = am({}, ii || {}),
          ei = Object.keys(ui);
        for (let Ri = 0; ei.length > Ri; Ri++) Ui[ei[Ri]] = ui[ei[Ri]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ii,
          overriddenPayloads: ui,
          finalPayloads: Ui
        }), this._override_warning = !0), Ui
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((ii => {
          try {
            ii()
          } catch (ii) {
            this._logger.error("Error while running feature flags reloading callback", ii)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((ii => {
          this._pendingReloads.add(ii), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(ii, ui) {
        ii.forEach((ii => ii({
          status: ui
        }))), ii.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ii) {
        return this._reloadingHandlers.push(ii), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((ui => ui !== ii))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(ii) {
        this.$anon_distinct_id = ii
      }
      setReloadingPaused(ii) {
        this._reloadingDisabled = ii
      }
      resetFlagCallReported() {
        this._remove(Qi)
      }
      _callFlagsEndpoint(ii) {
        var ui;
        this._clearDebouncer();
        const Ui = this._client;
        if (!Ui || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const ei = {
          token: Ui.projectToken,
          distinct_id: Ui.distinctId,
          groups: Ui.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: sR(sR(sR({}, Ui.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Ui.library.name,
            $lib_version: Ui.library.version
          }),
          group_properties: this._prop(Zi),
          timezone: fG()
        };
        hU(Ui.deviceId) || (ei.$device_id = Ui.deviceId), ((null == ii ? void 0 : ii.disableFlags) || this._config.featureFlagsDisabled) && (ei.disable_flags = !0);
        const Ri = this._getValidEvaluationEnvironments();
        Ri.length && (ei.evaluation_contexts = Ri);
        const Wi = this._getValidFlagKeys();
        hU(Wi) || (ei.flag_keys = Wi);
        const mi = this._config.onlyEvaluateSurveyFeatureFlags,
          li = "/flags/?v=2" + (mi ? "&only_evaluate_survey_feature_flags=true" : ""),
          Gi = this._requestGeneration,
          vi = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = vi, this._requestInFlight = !0;
        const Si = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Pi = ii => {
            var ui, Ui;
            const Ri = null !== (ui = ii.json) && void 0 !== ui ? ui : {},
              Wi = 200 !== ii.statusCode;
            if (this._requestInFlight = !1, Gi !== this._requestGeneration) return void Si();
            if (this._trackStatusZeroReachability(ii.statusCode), Wi || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), ei.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(vi, "skipped");
            this._flagsLoadedFromRemote = !Wi;
            const li = [];
            ii.error ? li.push(ii.error instanceof Error && "AbortError" === ii.error.name ? "timeout" : ii.error instanceof Error ? FP : "unknown_error") : 200 !== ii.statusCode && li.push(`api_error_${ii.statusCode}`), Ri.errorsWhileComputingFlags && li.push("errors_while_computing_flags");
            const Pi = !!(null === (Ui = Ri.quotaLimited) || void 0 === Ui ? void 0 : Ui.includes("feature_flags"));
            Pi && li.push("quota_limited"), this._set({
              [Ii]: li
            }), Pi ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : ei.disable_flags || this._receivedFeatureFlags(Ri, Wi, {
              partialResponse: mi
            }), this._settleReloads(vi, ei.disable_flags ? "skipped" : li.length || !Ri.flags && !Ri.featureFlags ? "error" : "loaded"), Si()
          },
          Di = ii => {
            this._requestInFlight = !1, Gi === this._requestGeneration ? (this._set({
              [Ii]: [FP]
            }), this._logger.error("Feature flag request failed", ii), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(vi, "error"), Si()) : Si()
          };
        let Xi = null !== (ui = this._config.requestMaxRetries) && void 0 !== ui ? ui : 1;
        const Qi = () => Xi > 0 && Gi === this._requestGeneration,
          zi = () => {
            if (Gi !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(vi, "skipped"), void Si();
            try {
              Ui.sendRequest(li, {
                target: "flags",
                method: "POST",
                body: ei,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ii => {
                if ((ii => cP.includes(ii.statusCode) || (ii => 0 === ii.statusCode && ii.error instanceof Error && "AbortError" === ii.error.name)(ii))(ii) && Qi()) return Xi--, void setTimeout(zi, 500);
                Pi(ii)
              })).catch(Di)
            } catch (ii) {
              Di(ii)
            }
          };
        zi()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return yG(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ii) {
        this._consecutiveStatusZeroFailures = KG(ii, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ui;
        if (ui.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ii + KP);
        if (this._checkAndTriggerStaleRefresh()) return;
        const ei = this.getFeatureFlagResult(ii, ui);
        return null !== (Ui = null == ei ? void 0 : ei.variant) && void 0 !== Ui ? Ui : null == ei ? void 0 : ei.enabled
      }
      getFeatureFlagDetails(ii) {
        return this.getFlagsWithDetails()[ii]
      }
      getFeatureFlagPayload(ii) {
        const ui = this.getFeatureFlagResult(ii, {
          send_event: !1
        });
        return null == ui ? void 0 : ui.payload
      }
      getFeatureFlagResult(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ui.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ii + KP);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Ui = this.getFlagVariants(),
          ei = ii in Ui,
          Ri = Ui[ii],
          Wi = this.getFlagPayloads()[ii],
          mi = String(Ri),
          li = this._prop("$feature_flag_request_id") || void 0,
          Gi = this._prop("$feature_flag_evaluated_at") || void 0;
        let Ii, vi = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Si;
          const ii = null === (Si = this._client) || void 0 === Si || null === (Si = Si.session) || void 0 === Si ? void 0 : Si.sessionId,
            ui = this._prop(zi);
          ii && ii !== ui && (vi = {}, Ii = ii)
        }
        if (!ui.send_event && "send_event" in ui) Ii && this._set({
          [Qi]: vi,
          [zi]: Ii
        });
        else if (ii in vi && vi[ii].includes(mi)) Ii && this._set({
          [Qi]: vi,
          [zi]: Ii
        });
        else {
          var Pi, Di, Zi, Xi, Yi, di, si, Oi, ti, Ti, qi, gi, ri;
          OU(vi[ii]) ? vi[ii].push(mi) : vi[ii] = [mi], this._set(sR({
            [Qi]: vi
          }, Ii ? {
            [zi]: Ii
          } : {}));
          const ui = this.getFeatureFlagDetails(ii),
            Ui = [...null !== (Pi = this._prop("$feature_flag_errors")) && void 0 !== Pi ? Pi : []];
          hU(Ri) && Ui.push("flag_missing");
          const ei = {
            $feature_flag: ii,
            $feature_flag_response: Ri,
            $feature_flag_payload: null != Wi ? Wi : null,
            $feature_flag_request_id: li,
            $feature_flag_evaluated_at: Gi,
            $feature_flag_bootstrapped_response: null !== (Di = null === (Zi = this._config.bootstrap) || void 0 === Zi || null === (Zi = Zi.featureFlags) || void 0 === Zi ? void 0 : Zi[ii]) && void 0 !== Di ? Di : null,
            $feature_flag_bootstrapped_payload: null !== (Xi = null === (Yi = this._config.bootstrap) || void 0 === Yi || null === (Yi = Yi.featureFlagPayloads) || void 0 === Yi ? void 0 : Yi[ii]) && void 0 !== Xi ? Xi : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          hU(null == ui || null === (di = ui.metadata) || void 0 === di ? void 0 : di.has_experiment) || (ei.$feature_flag_has_experiment = ui.metadata.has_experiment), hU(null == ui || null === (si = ui.metadata) || void 0 === si ? void 0 : si.version) || (ei.$feature_flag_version = ui.metadata.version);
          const Si = null !== (Oi = null == ui || null === (ti = ui.reason) || void 0 === ti ? void 0 : ti.description) && void 0 !== Oi ? Oi : null == ui || null === (Ti = ui.reason) || void 0 === Ti ? void 0 : Ti.code;
          Si && (ei.$feature_flag_reason = Si), (null == ui || null === (qi = ui.metadata) || void 0 === qi ? void 0 : qi.id) && (ei.$feature_flag_id = ui.metadata.id), hU(null == ui ? void 0 : ui.original_variant) && hU(null == ui ? void 0 : ui.original_enabled) || (ei.$feature_flag_original_response = hU(ui.original_variant) ? ui.original_enabled : ui.original_variant), (null == ui || null === (gi = ui.metadata) || void 0 === gi ? void 0 : gi.original_payload) && (ei.$feature_flag_original_payload = null == ui || null === (ri = ui.metadata) || void 0 === ri ? void 0 : ri.original_payload), Ui.length && (ei.$feature_flag_error = Ui.join(",")), this._captureFeatureFlagCalled(ei)
        }
        return ei ? {
          key: ii,
          enabled: !!Ri,
          variant: "string" == typeof Ri ? Ri : void 0,
          payload: ZW(Wi)
        } : void 0
      }
      _captureFeatureFlagCalled(ii) {
        try {
          var ui;
          null === (ui = this._client) || void 0 === ui || ui.capture("$feature_flag_called", ii)
        } catch (ii) {
          this._logger.error("Failed to capture feature flag call", ii)
        }
      }
      getRemoteConfigPayload(ii, ui) {
        this._getRemoteConfigPayload(ii, ui)
      }
      _getRemoteConfigPayload(ii, ui) {
        var Ui = this;
        return MU((function*() {
          const ei = Ui._client;
          if (!ei) return;
          const Ri = {
              distinct_id: ei.distinctId,
              token: ei.projectToken,
              person_properties: {
                $lib: ei.library.name,
                $lib_version: ei.library.version
              }
            },
            Wi = Ui._getValidEvaluationEnvironments();
          Wi.length && (Ri.evaluation_contexts = Wi);
          const mi = Ui._getValidFlagKeys();
          let li;
          hU(mi) || (Ri.flag_keys = mi);
          try {
            var Gi;
            const ui = null === (Gi = (yield ei.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Ri,
              compression: Ui._config.compression,
              sentAt: "body",
              timeoutMs: Ui._config.requestTimeoutMs
            })).json) || void 0 === Gi ? void 0 : Gi.featureFlagPayloads;
            li = (null == ui ? void 0 : ui[ii]) || void 0
          } catch (ii) {
            return void Ui._logger.error("Remote config feature flag request failed", ii)
          }
          try {
            ui(li)
          } catch (ii) {
            Ui._logger.error("Remote config feature flag callback failed", ii)
          }
        }))()
      }
      isFeatureEnabled(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ui.fresh && !this._flagsLoadedFromRemote) return ui.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ii + KP), ui.defaultValue;
        const Ui = this.getFeatureFlag(ii, ui);
        return hU(Ui) ? ui.defaultValue : !!Ui
      }
      addFeatureFlagsHandler(ii) {
        this.featureFlagEventHandlers.push(ii)
      }
      removeFeatureFlagsHandler(ii) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ui => ui !== ii))
      }
      receivedFeatureFlags(ii, ui, Ui) {
        this._receivedFeatureFlags(ii, ui, Ui)
      }
      _receivedFeatureFlags(ii, ui, Ui) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const ei = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Ri = arguments.length > 4 ? arguments[4] : void 0,
            Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NP;
          const mi = ((ii, ui) => {
              const Ui = ii.flags;
              if (Ui) {
                const ui = Object.fromEntries(Object.keys(Ui).map((ii => {
                    var ui;
                    return [ii, null !== (ui = Ui[ii].variant) && void 0 !== ui ? ui : Ui[ii].enabled]
                  }))),
                  ei = Object.fromEntries(Object.keys(Ui).filter((ii => Ui[ii].enabled)).filter((ii => {
                    var ui;
                    return !hU(null === (ui = Ui[ii].metadata) || void 0 === ui ? void 0 : ui.payload)
                  })).map((ii => {
                    var ui;
                    return [ii, null === (ui = Ui[ii].metadata) || void 0 === ui ? void 0 : ui.payload]
                  })));
                return sR(sR({}, ii), {}, {
                  featureFlags: ui,
                  featureFlagPayloads: ei
                })
              }
              return ii.featureFlags && ui.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ii
            })(ii, Wi),
            Ii = mi.flags,
            Zi = mi.featureFlags,
            Xi = mi.featureFlagPayloads;
          if (!Zi) return;
          const Qi = ii.requestId,
            zi = ii.evaluatedAt;
          if (OU(Zi)) {
            Wi.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ii = {};
            if (Zi)
              for (let ui = 0; Zi.length > ui; ui++) ii[Zi[ui]] = !0;
            return {
              [li]: Zi,
              [Di]: ii,
              [Pi]: !1
            }
          }
          let di = Zi,
            si = Xi,
            Oi = Ii;
          if (null == Ri ? void 0 : Ri.partialResponse) {
            const ii = Object.keys(di),
              Ri = si || {};
            di = sR(sR({}, ui), di), si = sR(sR({}, Ui), Ri), ii.forEach((ii => {
              ii in Ri || null == si || delete si[ii]
            })), Oi = sR(sR({}, ei), Oi)
          } else if (ii.errorsWhileComputingFlags)
            if (Ii) {
              const ii = new Set(Object.keys(Ii).filter((ii => {
                var ui;
                return !(null === (ui = Ii[ii]) || void 0 === ui ? void 0 : ui.failed)
              })));
              di = sR(sR({}, ui), Object.fromEntries(Object.entries(di).filter((ui => {
                let [Ui] = ui;
                return ii.has(Ui)
              }))));
              const Ri = Object.fromEntries(Object.entries(si || {}).filter((ui => {
                let [Ui] = ui;
                return ii.has(Ui)
              })));
              si = sR(sR({}, Ui), Ri), ii.forEach((ii => {
                ii in Ri || null == si || delete si[ii]
              })), Oi = sR(sR({}, ei), Object.fromEntries(Object.entries(Oi || {}).filter((ui => {
                let [Ui] = ui;
                return ii.has(Ui)
              }))))
            } else di = sR(sR({}, ui), di), si = sR(sR({}, Ui), si), Oi = sR(sR({}, ei), Oi);
          return sR(sR({
            [li]: Object.keys(aP(di)),
            [Di]: di || {},
            [Yi]: si || {},
            [Gi]: Oi || {},
            [Pi]: !0 === ii.minimalFlagCalledEvents
          }, Qi ? {
            [Si]: Qi
          } : {}), zi ? {
            [vi]: zi
          } : {})
        }(ii, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Ui, this._logger);
        if (ei)
          if (!1 === (null == Ui ? void 0 : Ui.persist)) {
            const ii = !hU(this._client.kv.get(Di));
            this._bootstrapState = ei, ii || this._set(ei)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(ei, ii, !!(null == Ui ? void 0 : Ui.partialResponse)), this._set(ei);
        else ui && this._fallBackToPersistedFlags();
        ui || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(ui)
      }
      override(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ii,
          suppressWarning: ui
        })
      }
      overrideFeatureFlags(ii) {
        this._overrideFeatureFlags(ii)
      }
      _overrideFeatureFlags(ii) {
        if (this._client) {
          if (!1 === ii) return this._remove([di, si]), this._fireFeatureFlagsCallbacks(), void yP.info("All overrides cleared");
          if (OU(ii)) return this._set({
            [di]: xP(ii)
          }), this._fireFeatureFlagsCallbacks(), void yP.info("Flag overrides set", {
            flags: ii
          });
          if (ii && "object" == typeof ii && ("flags" in ii || "payloads" in ii)) {
            var ui;
            const Ui = ii;
            this._override_warning = Boolean(null !== (ui = Ui.suppressWarning) && void 0 !== ui && ui);
            const ei = {},
              Ri = Ui.flags,
              Wi = Ui.payloads;
            return Ri && (ei[di] = OU(Ri) ? xP(Ri) : Ri), Wi && (ei[si] = Wi), Object.keys(ei).length && this._set(ei), !1 === Ri && !1 === Wi ? this._remove([di, si]) : !1 === Ri ? this._remove(di) : !1 === Wi && this._remove(si), this._fireFeatureFlagsCallbacks(), !1 === Ri ? yP.info("Flag overrides cleared") : Ri && yP.info("Flag overrides set", {
              flags: Ri
            }), void(!1 === Wi ? yP.info("Payload overrides cleared") : Wi && yP.info("Payload overrides set", {
              payloads: Wi
            }))
          }
          if (ii && "object" == typeof ii) return this._set({
            [di]: ii
          }), this._fireFeatureFlagsCallbacks(), void yP.info("Flag overrides set", {
            flags: ii
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: ii
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(ii) {
        if (this.addFeatureFlagsHandler(ii), this._hasLoadedFlags) {
          const {
            flags: ui,
            flagVariants: Ui
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ii(ui, Ui)
          } catch (ii) {
            this._logger.error("Error while running feature flags callback", ii)
          }
        }
        return () => this.removeFeatureFlagsHandler(ii)
      }
      updateEarlyAccessFeatureEnrollment(ii, ui, Ui) {
        var ei;
        const Ri = (this._prop("$early_access_features") || []).find((ui => ui.flagKey === ii)),
          Wi = {
            [`$feature_enrollment/${ii}`]: ui
          },
          mi = {
            $feature_flag: ii,
            $feature_enrollment: ui,
            $set: Wi
          };
        Ri && (mi.$early_access_feature_name = Ri.name), Ui && (mi.$feature_enrollment_stage = Ui);
        const Gi = sR(sR({}, this.getFlagVariants()), {}, {
          [ii]: ui
        });
        null === (ei = this._crossTabPersistence) || void 0 === ei || ei.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ii],
          $enabled_feature_flags: [ii],
          $stored_person_properties: Object.keys(Wi)
        }), this._set({
          [li]: Object.keys(aP(Gi)),
          [Di]: Gi,
          [Xi]: sR(sR({}, this._prop("$stored_person_properties") || {}), Wi)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Ii;
          null === (Ii = this._client) || void 0 === Ii || Ii.capture("$feature_enrollment_update", mi)
        } catch (ii) {
          this._logger.error("Failed to capture early access feature enrollment", ii)
        }
      }
      getEarlyAccessFeatures(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = arguments.length > 2 ? arguments[2] : void 0;
        const ei = this._prop(mi);
        !ei || ui ? this._getEarlyAccessFeatures(ii, Ui) : ii(ei)
      }
      _getEarlyAccessFeatures(ii, ui) {
        var Ui = this;
        return MU((function*() {
          const ei = Ui._client;
          if (!ei) return;
          const Ri = ui ? `&${ui.map((ii=>`stage=${ii}`)).join("&")}` : "";
          let Wi;
          try {
            const ii = yield ei.sendRequest(`/api/early_access_features/?token=${ei.projectToken}${Ri}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ii.json) return;
            Wi = ii.json.earlyAccessFeatures, Ui._set({
              [mi]: Wi
            })
          } catch (ii) {
            return void Ui._logger.error("Early access feature request failed", ii)
          }
          try {
            ii(Wi)
          } catch (ii) {
            Ui._logger.error("Early access feature callback failed", ii)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ii = this.getFlags(),
          ui = this.getFlagVariants();
        return {
          flags: ii.filter((ii => ui[ii])),
          flagVariants: Object.keys(ui).filter((ii => ui[ii])).reduce(((ii, Ui) => (ii[Ui] = ui[Ui], ii)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ii) {
        this._rebuildEventProperties();
        const {
          flags: ui,
          flagVariants: Ui
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((ei => {
          try {
            ei(ui, Ui, {
              errorsLoading: ii
            })
          } catch (ii) {
            this._logger.error("Error while running feature flags callback", ii)
          }
        }))
      }
      setPersonPropertiesForFlags(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ii, ui)
      }
      _setPersonPropertiesForFlags(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ui = this._prop("$stored_person_properties") || {},
          ei = (null == ii ? void 0 : ii.$set) || ((null == ii ? void 0 : ii.$set_once) ? {} : ii),
          Ri = null == ii ? void 0 : ii.$set_once,
          Wi = {};
        if (Ri)
          for (const mi in Ri)({}).hasOwnProperty.call(Ri, mi) && (mi in Ui || (Wi[mi] = Ri[mi]));
        this._set({
          [Xi]: sR(sR(sR({}, Ui), Wi), ei)
        }), ui && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ui = sR({}, this._prop("$stored_person_properties") || {});
        ii.forEach((ii => {
          delete Ui[ii]
        })), this._set({
          [Xi]: Ui
        }), ui && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Xi), ii && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ui = this._prop("$stored_group_properties") || {},
          ei = sR({}, Ui);
        for (const Ri of Object.keys(ii)) ei[Ri] = sR(sR({}, Ui[Ri]), ii[Ri]);
        this._set({
          [Zi]: ei
        }), ui && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ii) {
        if (ii) {
          const ui = this._prop("$stored_group_properties") || {};
          this._set({
            [Zi]: sR(sR({}, ui), {}, {
              [ii]: {}
            })
          })
        } else this._remove(Zi)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "YU"), this._settleReloads(this._activeReloads, "YU"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const MP = om("[FeatureFlags]");
    var bP = class {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ii, ui)
      }
      update(ii, ui) {
        this._snapshot = ((ii, ui) => {
          var Ui, ei, Ri, Wi, mi, li, Gi, Ii;
          return {
            bootstrap: {
              featureFlags: null !== (Ui = null === (ei = ii.bootstrap) || void 0 === ei ? void 0 : ei.featureFlags) && void 0 !== Ui ? Ui : void 0,
              featureFlagPayloads: null !== (Ri = null === (Wi = ii.bootstrap) || void 0 === Wi ? void 0 : Wi.featureFlagPayloads) && void 0 !== Ri ? Ri : void 0
            },
            remoteRequestsDisabled: ui,
            featureFlagsDisabled: !!ii.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ii.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ii.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ii.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (mi = ii.remote_config_refresh_interval_ms) && void 0 !== mi ? mi : 3e5,
            idleRefreshBackoff: hU(ii.remote_config_refresh_interval_ms),
            requestTimeoutMs: ii.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (li = ii.feature_flag_request_max_retries) && void 0 !== li ? li : 1),
            compression: ii.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Gi = null !== (Ii = ii.evaluation_contexts) && void 0 !== Ii ? Ii : ii.evaluation_environments) && void 0 !== Gi ? Gi : [],
            flagKeys: OU(ii.flag_keys) ? ii.flag_keys : void 0
          }
        })(ii, ui), !ii.evaluation_environments || ii.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (MP.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), hU(ii.flag_keys) || OU(ii.flag_keys) || MP.error("Invalid flag_keys found:", ii.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const JP = ii => KU(ii) && ("RangeError" === ii.name && 0 === ii.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ii.name && "too much recursion" === ii.message),
      wP = om("[Error tracking]"),
      BP = "webkit-masked-url:",
      pP = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      LP = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", BP],
      CP = ["__firefox__", "__gCrWeb"],
      iD = "Refusing to render web experiment since the viewer is a likely bot",
      uD = {
        icontains: (ii, ui) => ui.toLowerCase().indexOf(ii.toLowerCase()) > -1,
        not_icontains: (ii, ui) => -1 === ui.toLowerCase().indexOf(ii.toLowerCase()),
        regex: (ii, ui) => US(ui, ii),
        not_regex: (ii, ui) => !US(ui, ii),
        exact: (ii, ui) => ui === ii,
        is_not: (ii, ui) => ui !== ii
      },
      UD = om("[Conversations]"),
      eD = "Conversations not available yet.";

    function RD(ii, ui) {
      var Ui, ei, Ri, Wi, mi, li, Gi;
      const Ii = null !== (Ui = null == ii ? void 0 : ii.flushIntervalMs) && void 0 !== Ui ? Ui : 3e3,
        vi = null !== (ei = null == ii ? void 0 : ii.maxBufferSize) && void 0 !== ei ? ei : 100,
        Si = (null == ui ? void 0 : ui.consoleCapture) ? void 0 : null !== (Ri = null == ii ? void 0 : ii.maxLogsPerInterval) && void 0 !== Ri ? Ri : 1e3,
        Pi = hU(Si) ? Math.max(vi, 2048) : Math.max(vi, Si),
        Di = sR(sR({}, function() {
          let ii = "",
            ui = "";
          try {
            var Ui;
            const ei = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Ri = null == ei || null === (Ui = ei.navigator) || void 0 === Ui ? void 0 : Ui.userAgent;
            Ri && ([ii, ui] = Le(Ri))
          } catch (ii) {}
          return function(ii, ui) {
            const Ui = function(ii) {
              if (ii) return {}.hasOwnProperty.call(tm, ii) ? tm[ii] : ii
            }(ii);
            return sR(sR({}, Ui ? {
              "os.name": Ui
            } : {}), ui ? {
              "os.version": ui
            } : {})
          }(ii, ui)
        }()), null == ii ? void 0 : ii.resourceAttributes);
      return {
        serviceName: null !== (Wi = null !== (mi = null == Di ? void 0 : Di["service.name"]) && void 0 !== mi ? mi : null == ii ? void 0 : ii.serviceName) && void 0 !== Wi ? Wi : null == ui ? void 0 : ui.serviceNameDefault,
        serviceVersion: null !== (li = null == Di ? void 0 : Di["service.version"]) && void 0 !== li ? li : null == ii ? void 0 : ii.serviceVersion,
        environment: null !== (Gi = null == Di ? void 0 : Di["deployment.environment"]) && void 0 !== Gi ? Gi : null == ii ? void 0 : ii.environment,
        resourceAttributes: Di,
        beforeSend: null == ii ? void 0 : ii.beforeSend,
        flushIntervalMs: Ii,
        maxBufferSize: vi,
        maxQueueSize: Pi,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Ii,
        maxLogsPerInterval: Si,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const WD = ["debug", "log", "warn", "error", "info"],
      mD = ii => {
        for (; null == ii ? void 0 : ii.__rrweb_original__;) ii = ii.__rrweb_original__;
        return ii
      },
      lD = "console",
      GD = "__posthogHandledLogsRequestError",
      ID = (ii, ui) => {
        const Ui = ii instanceof Error ? ii : new Error(ui);
        return Ui[GD] = !0, Ui
      },
      vD = ii => !!ii && "object" == typeof ii && !0 === ii[GD];
    var SD = class {
      get _coreLogger() {
        var ii = this;
        return sR(sR({}, this._logger), {}, {
          error: function() {
            for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
            Ui.some(vD) || ii._logger.error(...Ui)
          }
        })
      }
      constructor(ii, ui) {
        var Ui;
        this._configSource = ii, this._getSdkContext = ui, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = om("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ii, ui;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ii = this._core) || void 0 === ii || ii.onReconnect(), null === (ui = this._consoleCore) || void 0 === ui || ui.onReconnect())
        }, this._isLogsEnabled = !!(null === (Ui = ii.get()) || void 0 === Ui ? void 0 : Ui.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (ei) {
            this._window = void 0
          }
          this._window && (pm(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ii, ui, Ui, ei) {
        this._listenForReconnect();
        const Ri = RD(this._configSource.get(), Ui);
        return [new Hm(this._createHost(ii, ui), Ri, this._coreLogger, (() => this._getSdkContext()), (ii => ii()), void 0, ei), Ri]
      }
      _getCore() {
        const ii = this._configSource.get();
        var ui;
        return this._core && this._resolvedFrom === ii || (null === (ui = this._core) || void 0 === ui || ui.reset(), this._resolvedFrom = ii, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ii => {
          this._queue = ii
        }))), this._core
      }
      _getConsoleCore() {
        const ii = this._configSource.get();
        var ui;
        return this._consoleCore && this._consoleResolvedFrom === ii || (null === (ui = this._consoleCore) || void 0 === ui || ui.reset(), this._consoleResolvedFrom = ii, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ii => {
          this._consoleQueue = ii
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, lD)), this._consoleCore
      }
      setup(ii) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ii, this._logger = ii.logger.createLogger("[logs]"), tP(ii.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ii)
        }))
      }
      _finishSetup(ii) {
        var ui;
        this._listenForReconnect(), (null === (ui = this._configSource.get()) || void 0 === ui ? void 0 : ui.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ii.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Ui = !1;
        const ei = ii.onRemoteConfig((ii => {
          var ui;
          Ui = ii.ok && !0 === (null === (ui = ii.config.logs) || void 0 === ui ? void 0 : ui.captureConsoleLogs), this.onRemoteConfig(ii)
        }));
        this._disposed ? ei.dispose() : (this._remoteConfigSubscription = ei, Ui || this.loadIfEnabled())
      }
      dispose() {
        var ii, ui, Ui, ei, Ri, Wi, mi;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ii = this._remoteConfigSubscription) || void 0 === ii || ii.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (ui = this._window) || void 0 === ui || ui.removeEventListener("online", this._onReconnect), null === (Ui = this._consoleLogsDispose) || void 0 === Ui || Ui.call(this), this._consoleLogsDispose = void 0, null === (ei = this._core) || void 0 === ei || ei.clearQueue(), null === (Ri = this._consoleCore) || void 0 === Ri || Ri.clearQueue(), null === (Wi = this._core) || void 0 === Wi || Wi.reset(), null === (mi = this._consoleCore) || void 0 === mi || mi.reset())
      }
      onRemoteConfig(ii) {
        var ui, Ui;
        if (this._disposed) return;
        const ei = ii.ok ? null === (ui = ii.config.logs) || void 0 === ui ? void 0 : ui.captureConsoleLogs : void 0;
        jU(ei) ? this._stopRecorderStartedByPersistedHint() : (null === (Ui = this._client) || void 0 === Ui || Ui.kv.set(this._configSource.captureHintKey, !!ei), ei ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ii, ui, Ui, ei;
        this._stopConsoleRecorder(), null === (ii = this._core) || void 0 === ii || ii.clearQueue(), this._queue = [], null === (ui = this._core) || void 0 === ui || ui.reset(), null === (Ui = this._consoleCore) || void 0 === Ui || Ui.clearQueue(), this._consoleQueue = [], null === (ei = this._consoleCore) || void 0 === ei || ei.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ii) {
        !this._disposed && this._client && this._getCore().captureLog(ii)
      }
      captureConsoleLog(ii) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ii)
      }
      captureBufferedConsoleLog(ii, ui, Ui) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ii, {
          context: ui,
          occurredAtMs: Ui
        })
      }
      _onOptOut() {
        var ii;
        this._stopConsoleRecorder(), null === (ii = this._consoleCore) || void 0 === ii || ii.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var ii, ui = this;
        if (this._isRecordingConsole || !(null === (ii = this._window) || void 0 === ii ? void 0 : ii.console)) return;
        const Ui = RD(this._configSource.get()).maxBufferSize;
        let ei = !0;
        this._consoleRecorderUnpatchers.push((() => {
          ei = !1
        }));
        for (const Ri of WD) {
          let Wi;
          try {
            Wi = mD(this._window.console[Ri])
          } catch (ii) {
            continue
          }
          Wi && this._consoleRecorderUnpatchers.push(RP(this._window.console, Ri, (ii => {
            const mi = function() {
              for (var Wi = arguments.length, mi = new Array(Wi), li = 0; li < Wi; li++) mi[li] = arguments[li];
              try {
                ei && ui._recordConsoleEntry(Ri, mi, Ui)
              } catch (Ri) {}
              return ii.apply(ui._window.console, mi)
            };
            return mi.__rrweb_original__ = Wi, mi
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ii, ui, Ui) {
        var ei;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== ui.length)
          if (null === (ei = this._client) || void 0 === ei ? void 0 : ei.canCapture) {
            if (Ui > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ii,
                  args: ui,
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
          for (const ii of this._consoleRecorderUnpatchers) ii();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const ii = this._consoleBuffer;
        return this._stopConsoleRecorder(), ii
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (ii, ui) => this.captureLog({
            body: ii,
            level: "trace",
            attributes: ui
          }),
          debug: (ii, ui) => this.captureLog({
            body: ii,
            level: "debug",
            attributes: ui
          }),
          info: (ii, ui) => this.captureLog({
            body: ii,
            level: "info",
            attributes: ui
          }),
          warn: (ii, ui) => this.captureLog({
            body: ii,
            level: "warn",
            attributes: ui
          }),
          error: (ii, ui) => this.captureLog({
            body: ii,
            level: "error",
            attributes: ui
          }),
          fatal: (ii, ui) => this.captureLog({
            body: ii,
            level: "fatal",
            attributes: ui
          })
        }), this._capture_logger
      }
      flushLogs(ii) {
        this._client && (ii ? this._flushViaTransport(ii) : (this._core && this._core.flush().catch((ii => this._logFlushError(ii))), this._consoleCore && this._consoleCore.flush().catch((ii => this._logFlushError(ii)))))
      }
      flush() {
        var ii = this;
        return MU((function*() {
          var ui, Ui;
          const ei = null === (ui = ii._core) || void 0 === ui ? void 0 : ui.flush().catch((ui => ii._logFlushError(ui))),
            Ri = null === (Ui = ii._consoleCore) || void 0 === Ui ? void 0 : Ui.flush().catch((ui => ii._logFlushError(ui)));
          yield ei, yield Ri
        }))()
      }
      _logFlushError(ii) {
        vD(ii) || this._logger.error("PostHog logs flush failed:", ii)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ii = this._getConsoleLoader();
        if (ii) {
          this._isLoading = !0;
          try {
            ii(((ii, ui) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ii || !ui) this._logger.error("Could not load logs script", ii), this._stopConsoleRecorder();
                else {
                  const ii = this._takeConsoleBuffer();
                  this._consoleLogsDispose = ui.initialize(this._client), this._isLoaded = !0, ii.length > 0 && ui.replay(this._client, ii)
                }
            }))
          } catch (ii) {
            throw this._isLoading = !1, ii
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ii, ui) {
        const Ui = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Ui.canCapture
          },
          getPersistedProperty: ui => ui === vU.LogsQueue ? ii() : void 0,
          setPersistedProperty(ii, Ui) {
            ii === vU.LogsQueue && ui(null != Ui ? Ui : [])
          },
          _sendLogsBatch: ii => this._sendLogsBatch(ii),
          getLibraryId: () => Ui.library.name,
          getLibraryVersion: () => Ui.library.version
        }
      }
      _sendLogsBatch(ii) {
        return new Promise((ui => {
          if (yG(this._consecutiveStatusZeroFailures, 3)) return void ui({
            kind: "fatal",
            error: ID(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Ui = !1;
          const ei = ii => {
              Ui || (Ui = !0, clearTimeout(Ri), ui(ii))
            },
            Ri = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), ei({
                kind: "retry-later",
                error: ID(void 0, "logs request timed out")
              })
            }), 9e4),
            Wi = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ii,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ii => {
            var ui;
            const Ui = ii.statusCode;
            this._trackEndpointReachability(Ui, Wi), Ui >= 200 && 300 > Ui ? ei({
              kind: "ok"
            }) : 413 === Ui ? ei({
              kind: "too-large"
            }) : 0 !== Ui && 408 !== Ui && 429 !== Ui && 500 > Ui ? ei({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Ui}`)
            }) : 0 === Ui ? (ii.error || this._logger.warn("Logs request failed before receiving an HTTP response"), ei({
              kind: "retry-later",
              error: ID(ii.error, "logs request failed before receiving an HTTP response")
            })) : ei({
              kind: "retry-later",
              error: null !== (ui = ii.error) && void 0 !== ui ? ui : new Error(`logs request failed with status ${Ui}`)
            })
          }), (ii => {
            ei({
              kind: "retry-later",
              error: ii
            })
          }))
        }))
      }
      _trackEndpointReachability(ii, ui) {
        (0 !== ii || ui) && (this._consecutiveStatusZeroFailures = KG(ii, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ii) {
        this._queue.length > 0 && this._drainQueueViaTransport(ii, this._queue, this._resolvedConfig, this._client.library.name, (ii => {
          this._queue = ii
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ii, this._consoleQueue, this._consoleResolvedConfig, lD, (ii => {
          this._consoleQueue = ii
        }))
      }
      _drainQueueViaTransport(ii, ui, Ui, ei, Ri) {
        if (0 === ui.length) return;
        const Wi = ui.map((ii => ii.record));
        Ri([]);
        const mi = km(Wi, rm(Ui, this._client.library.name, this._client.library.version), ei, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: mi,
          compression: "best-available",
          transport: ii,
          timeoutMs: 6e4
        }).catch((ii => this._logFlushError(ii)))
      }
    };
    const PD = om("[NetworkMetrics]"),
      DD = () => {
        var ii;
        return (null == Lu || null === (ii = Lu.performance) || void 0 === ii ? void 0 : ii.now) ? Lu.performance.now() : Date.now()
      },
      ZD = {
        "http:": 80,
        "https:": 443
      },
      XD = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      QD = (ii, ui) => {
        var Ui;
        const ei = String(ui);
        return {
          method: String(ii).toUpperCase(),
          url: (null === (Ui = oG(ei)) || void 0 === Ui ? void 0 : Ui.href) || ei
        }
      },
      zD = function(ii, ui, Ui, ei, Ri, Wi) {
        let mi = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var li, Gi;
          const Ii = Ri();
          if (!Ii) return;
          const vi = Ui || void 0,
            Si = DD() - ei,
            Pi = oG(ui.url);
          if (Pi && "http:" !== Pi.protocol && "https:" !== Pi.protocol) return;
          const Di = {
              url: (null == Pi ? void 0 : Pi.href) || ui.url,
              method: ui.method
            },
            Zi = tU(Ii.name) ? Ii.name(Di) : gU(Ii.name) ? Ii.name : "http.client.request.duration";
          if (!Zi) return;
          const Xi = mi && !vi ? void 0 : ((ii, ui) => ii ? 400 > ii ? void 0 : String(ii) : (null == ui ? void 0 : ui.name) || "_OTHER")(vi, Wi),
            Qi = sR(sR(sR(sR(sR({}, (ii => {
              const ui = XD.has(ii) ? ii : "_OTHER";
              return sR({
                "http.request.method": ui
              }, "_OTHER" === ui && ii !== ui ? {
                "http.request.method_original": ii
              } : {})
            })(Di.method)), Pi ? (ii => {
              return {
                "server.address": ii.hostname.startsWith("[") && ii.hostname.endsWith("]") ? ii.hostname.slice(1, -1) : ii.hostname,
                "server.port": Number(ii.port) || ZD[ii.protocol],
                "url.scheme": ii.protocol.slice(0, -1),
                "url.template": (ui = ii.pathname, ui.split("/").map((ii => (ii => /^\d+$/.test(ii) || ii.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ii))(ii) ? ":id" : ii)).join("/"))
              };
              var ui
            })(Pi) : {}), vi ? {
              "http.response.status_code": vi
            } : {}), Xi ? {
              "error.type": Xi
            } : {}), null === (li = Ii.attributes) || void 0 === li ? void 0 : li.call(Ii, Di, {
              status: vi,
              durationMs: Si
            }));
          null === (Gi = ii.metrics) || void 0 === Gi || Gi.histogram(Zi, Si, {
            unit: "ms",
            attributes: Qi
          })
        } catch (ii) {
          PD.error("Failed to record network metric", ii)
        }
      },
      YD = () => {},
      dD = (ii, ui) => tU(null == Lu ? void 0 : Lu.fetch) ? RP(Lu, "fetch", (Ui => function() {
        for (var ei = arguments.length, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
        const mi = DD(),
          li = Ui.apply(this, Ri);
        if (!ui()) return li;
        try {
          var Gi, Ii, vi;
          const [Ui, ei] = Ri, Wi = QD(null !== (Gi = null !== (Ii = null == ei ? void 0 : ei.method) && void 0 !== Ii ? Ii : null == Ui ? void 0 : Ui.method) && void 0 !== Gi ? Gi : "GET", null !== (vi = null == Ui ? void 0 : Ui.url) && void 0 !== vi ? vi : Ui);
          return li.then((Ui => (zD(ii, Wi, null == Ui ? void 0 : Ui.status, mi, ui, void 0, !0), Ui)), (Ui => {
            throw zD(ii, Wi, void 0, mi, ui, Ui), Ui
          }))
        } catch (ii) {
          return PD.error("Failed to observe fetch", ii), li
        }
      })) : YD,
      sD = (ii, ui) => {
        var Ui;
        const ei = null == Lu || null === (Ui = Lu.XMLHttpRequest) || void 0 === Ui ? void 0 : Ui.prototype;
        if (!ei) return YD;
        const Ri = new WeakMap,
          Wi = RP(ei, "open", (ii => function() {
            for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
            try {
              (() => sv.has(this))() || Ri.set(this, QD(Ui[0], Ui[1]))
            } catch (ii) {
              PD.error("Failed to observe XHR open", ii)
            }
            return ii.apply(this, Ui)
          })),
          mi = RP(ei, "send", (Ui => function() {
            let ei;
            try {
              const Ui = Ri.get(this);
              if (Ui && ui()) {
                const Ri = DD();
                ei = () => {
                  this.removeEventListener("loadend", ei), zD(ii, Ui, this.status, Ri, ui)
                }, pm(this, "loadend", ei)
              }
            } catch (ii) {
              PD.error("Failed to observe XHR send", ii)
            }
            try {
              for (var Wi = arguments.length, mi = new Array(Wi), li = 0; li < Wi; li++) mi[li] = arguments[li];
              return Ui.apply(this, mi)
            } catch (ii) {
              throw ei && this.removeEventListener("loadend", ei), ii
            }
          }));
        return () => {
          Wi(), mi()
        }
      },
      OD = new WeakMap,
      tD = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      TD = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function qD(ii) {
      if (ii) return !0 === ii ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ii.intent,
        model: !1 !== ii.model
      }
    }

    function hD(ii, ui) {
      return {}.hasOwnProperty.call(ii, ui)
    }

    function gD(ii, ui) {
      const Ui = Object.create(ii);
      return ui && Object.defineProperty(Ui, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: ui
      }), Ui
    }

    function rD(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!gU(ii)) return;
      const ei = ii.trim();
      return ei ? (Ui ? function(ii, ui) {
        return function(ii) {
          return ii.length >= 10240 && (jW.test(ii) || function(ii) {
            const ui = HW.exec(ii);
            if (!ui) return !1;
            let Ui;
            try {
              Ui = decodeURIComponent(ii.slice(ui[0].length))
            } catch (ii) {
              return !1
            }
            return EW.test(Ui.replace(/[\r\n]/g, ""))
          }(ii) || VW.test(ii) && nW.test(ii))
        }(ii) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ii, ui, Ui) {
          const ei = 4 * Ui.maxStringLength;
          if (ii.length > ei) {
            const Ri = ui(ii.slice(0, function(ii, ui) {
              let Ui = ui;
              for (; Ui > 0 && !KW.test(ii[Ui - 1]);) Ui--;
              return Ui
            }(ii, ei)));
            if (Ri.length >= 2 * Ui.maxStringLength) return Ri + Ui.truncationSuffix
          }
          return ui(ii)
        }(ii, (ii => function(ii) {
          return Im(ii, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ii) {
          let ui = ii.replace(MW, " ");
          return ui = ui.replace(bW, kW), ui = ui.replace(JW, kW), ui = ui.replace(wW, `$1${kW}`), ui = ui.replace(pW, Dm), ui = ui.replace(BW, kW), ui = ui.replace(CW, `$1${kW}`), ui = ui.replace(im, `$1${kW}`), ui
        }(Sm(ii)))), ui)
      }(ei, TD) : ei).slice(0, ui) : void 0
    }

    function kD(ii) {
      try {
        return TU(ii) && !0 === ii.isError
      } catch (ii) {
        return !1
      }
    }
    const jD = {
        featureFlags: class extends AP {
          constructor(ii) {
            const ui = new bP(ii.config, ii._shouldDisableFlags());
            super(ui), this.name = sS, this._instance = ii, this._mutableConfigSource = ui
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ii, ui) {
            this._mutableConfigSource.update(ii, ui), this._onConfigUpdated()
          }
        }
      },
      nD = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var ii;
            return !!(null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii ? void 0 : ii.isStarted)
          }
          get status() {
            var ii, ui;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ii = null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui ? void 0 : ui.status) && void 0 !== ii ? ii : this._recordingStatus
          }
          constructor(ii) {
            if (this._instance = ii, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = SP, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ii, ui;
                if (!(null == uU ? void 0 : uU.visibilityState) || "visible" === uU.visibilityState) return !0;
                const Ui = null == Lu || null === (ii = Lu.performance) || void 0 === ii || null === (ui = ii.getEntriesByType) || void 0 === ui ? void 0 : ui.call(ii, "visibility-state");
                return !(null == Ui ? void 0 : Ui.length) || Ui.some((ii => "visible" === ii.name))
              })(), this._onVisibilityChange = () => {
                var ii, ui;
                "visible" === (null == uU ? void 0 : uU.visibilityState) && (this._documentWasEverVisible = !0, null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii || null === (ui = ii.setDocumentWasEverVisible) || void 0 === ui || ui.call(ii, !0))
              }, !this._instance.sessionManager) throw DP.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == uU ? void 0 : uU.addEventListener) && pm(uU, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ii = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var ui;
            this._sessionRecordingDisposed = !0, null == uU || null === (ui = uU.removeEventListener) || void 0 === ui || ui.call(uU, "visibilitychange", this._onVisibilityChange), ii ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ii;
            const ui = !!(null === (ii = this._instance.get_property("$session_recording_remote_config")) || void 0 === ii ? void 0 : ii.enabled),
              Ui = !this._config.disable_session_recording,
              ei = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Lu && ui && Ui && !ei
          }
          startIfEnabledOrStop(ii) {
            var ui;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui ? void 0 : ui.isStarted)) return;
            const Ui = !hU(Object.assign) && !hU(Array.from);
            this._isRecordingEnabled && Ui ? (this._lazyLoadAndStart(ii), DP.info("starting")) : (this._recordingStatus = SP, this.stopRecording())
          }
          _lazyLoadAndStart(ii) {
            var ui, Ui;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = PP), (null == IU || null === (ui = IU.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.rrweb) || void 0 === ui ? void 0 : ui.record) && (null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui ? void 0 : Ui.initSessionRecording)) this._onScriptLoaded(ii);
              else {
                var ei, Ri;
                const ui = this._instance.sessionManager;
                null === (ei = IU.__PosthogExtensions__) || void 0 === ei || null === (Ri = ei.loadExternalDependency) || void 0 === Ri || Ri.call(ei, this._instance, this._scriptName, (Ui => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === ui) return Ui ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), DP.error("could not load recorder", Ui)) : void this._onScriptLoaded(ii);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ii, ui;
            null === (ii = this._persistFlagsOnSessionListener) || void 0 === ii || ii.call(this), this._persistFlagsOnSessionListener = void 0, null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui || ui.stop()
          }
          _discardRecording() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var ui, Ui;
            null === (ui = this._persistFlagsOnSessionListener) || void 0 === ui || ui.call(this), this._persistFlagsOnSessionListener = void 0, null === (Ui = this._lazyLoadedSessionRecording) || void 0 === Ui || Ui.discard({
              discardProducerEvents: ii
            })
          }
          _resetSampling() {
            var ii, ui;
            null === (ii = this._persistence) || void 0 === ii || ii.unregister("$session_is_sampled"), null === (ui = this._persistence) || void 0 === ui || ui.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ii, ui) {
            if (jU(ii)) return null;
            const Ui = nU(ii) ? ii : parseFloat(ii);
            return "number" != typeof(ei = Ui) || !Number.isFinite(ei) || 0 > ei || ei > 1 ? (DP.warn(`${ui} must be between 0 and 1. Ignoring invalid value:`, ii), null) : Ui;
            var ei
          }
          _persistRemoteConfig(ii) {
            if (this._persistence) {
              var ui, Ui;
              const ei = this._persistence,
                Ri = () => {
                  var ui;
                  const Ui = !1 === ii.sessionRecording ? void 0 : ii.sessionRecording,
                    Ri = this._validateSampleRate(null === (ui = this._config.session_recording) || void 0 === ui ? void 0 : ui.sampleRate, "session_recording.sampleRate"),
                    Wi = this._validateSampleRate(null == Ui ? void 0 : Ui.sampleRate, "remote config sampleRate"),
                    mi = null != Ri ? Ri : Wi;
                  jU(mi) && this._resetSampling();
                  const li = null == Ui ? void 0 : Ui.minimumDurationMilliseconds;
                  ei.register({
                    [Mi]: sR(sR({
                      cache_timestamp: Date.now(),
                      enabled: !!Ui
                    }, Ui), {}, {
                      networkPayloadCapture: sR({
                        capturePerformance: ii.capturePerformance
                      }, null == Ui ? void 0 : Ui.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Ui ? void 0 : Ui.recordCanvas,
                        fps: null == Ui ? void 0 : Ui.canvasFps,
                        quality: null == Ui ? void 0 : Ui.canvasQuality
                      },
                      sampleRate: mi,
                      minimumDurationMilliseconds: hU(li) ? null : li,
                      endpoint: null == Ui ? void 0 : Ui.endpoint,
                      triggerMatchType: null == Ui ? void 0 : Ui.triggerMatchType,
                      masking: null == Ui ? void 0 : Ui.masking,
                      urlTriggers: null == Ui ? void 0 : Ui.urlTriggers,
                      version: null == Ui ? void 0 : Ui.version,
                      triggerGroups: null == Ui ? void 0 : Ui.triggerGroups
                    })
                  })
                };
              Ri(), null === (ui = this._persistFlagsOnSessionListener) || void 0 === ui || ui.call(this), this._persistFlagsOnSessionListener = null === (Ui = this._instance.sessionManager) || void 0 === Ui ? void 0 : Ui.onSessionId(Ri)
            }
          }
          onRemoteConfig(ii) {
            const ui = ii.ok ? ii.config : void 0;
            return ui && "sessionRecording" in ui ? !1 === ui.sessionRecording ? (this._persistRemoteConfig(ui), void this._discardRecording()) : (this._persistRemoteConfig(ui), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Hu]: !0
            }), DP.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Ui;
            (null === (Ui = this._lazyLoadedSessionRecording) || void 0 === Ui ? void 0 : Ui.log) ? this._lazyLoadedSessionRecording.log(ii, ui): DP.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ii, ui;
            const Ui = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.get_property(Mi);
            return (null == Ui || null === (ui = Ui.scriptConfig) || void 0 === ui ? void 0 : ui.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ii = this._instance.get_property(Mi);
            if (!ii) return !1;
            let ui;
            try {
              ui = "object" == typeof ii ? ii : JSON.parse(ii)
            } catch (ii) {
              return DP.warn("persisted remote config for session recording is invalid and will be ignored", ii), !1
            }
            return !jU(ui.cache_timestamp) && 36e5 >= Date.now() - ui.cache_timestamp
          }
          _onScriptLoaded(ii) {
            var ui, Ui, ei;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.initSessionRecording)) return DP.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Vu]: !0
              });
              var Ri;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Ri = IU.__PosthogExtensions__) || void 0 === Ri ? void 0 : Ri.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", DP.info("persisted remote config is stale, requesting fresh config before starting"), void new oI(this._instance).load()
              }
              this._recordingStatus = PP, null === (Ui = (ei = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Ui || Ui.call(ei, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ii)
            } else this._recordingStatus = SP
          }
          onRRwebEmit(ii) {
            var ui, Ui;
            null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui || null === (Ui = ui.onRRwebEmit) || void 0 === Ui || Ui.call(ui, ii)
          }
          overrideLinkedFlag() {
            var ii, ui;
            this._lazyLoadedSessionRecording || null === (ui = this._persistence) || void 0 === ui || ui.register({
              $replay_override_linked_flag: !0
            }), null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii || ii.overrideLinkedFlag()
          }
          overrideSampling() {
            var ii, ui;
            this._lazyLoadedSessionRecording || null === (ui = this._persistence) || void 0 === ui || ui.register({
              $replay_override_sampling: !0
            }), null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii || ii.overrideSampling()
          }
          overrideTrigger(ii) {
            var ui, Ui;
            this._lazyLoadedSessionRecording || null === (Ui = this._persistence) || void 0 === Ui || Ui.register({
              ["url" === ii ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui || ui.overrideTrigger(ii)
          }
          get sdkDebugProperties() {
            var ii;
            const ui = {};
            for (const ei of ZP) {
              var Ui;
              const ii = null === (Ui = this._instance.sessionPersistence) || void 0 === Ui ? void 0 : Ui.get_property(ei);
              hU(ii) || (ui[ei] = ii)
            }
            return sR(sR({}, ui), (null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii ? void 0 : ii.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ii, ui) {
            var Ui;
            return !!(null === (Ui = this._lazyLoadedSessionRecording) || void 0 === Ui ? void 0 : Ui.tryAddCustomEvent(ii, ui))
          }
          flushBeforeIdentityReset() {
            var ii, ui;
            null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii || null === (ui = ii.flushBeforeIdentityReset) || void 0 === ui || ui.call(ii)
          }
        }
      },
      VD = {
        autocapture: class extends CS {
          constructor(ii) {
            super(new iP(ii)), this.instance = ii
          }
        },
        historyAutocapture: class {
          constructor(ii) {
            this._isFlushingPageview = !1, this._instance = ii, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const ii = this._getCaptureOptions();
            return !!(ii.path || ii.search || this._shouldCaptureHashChanges(ii))
          }
          startIfEnabled() {
            this.isEnabled && (cm.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, cm.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Lu && Lu.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ii) {
            var ui;
            if (!Lu || (null === (ui = Lu.history[ii]) || void 0 === ui ? void 0 : ui.__posthog_wrapped__)) return;
            const Ui = this;
            RP(Lu.history, ii, (ui => function(ei, Ri, Wi) {
              var mi;
              Ui._isUrlChanging(Wi) && Ui._flushPendingPageview(), ui.call(this, ei, Ri, Wi), Ui._capturePageview(ii, !Ui._isFlushingPageview && "popstate" !== (null == Lu || null === (mi = Lu.event) || void 0 === mi ? void 0 : mi.type))
            }))
          }
          _getCurrentLocation() {
            const ii = null == Lu ? void 0 : Lu.location;
            if (null == ii ? void 0 : ii.pathname) return {
              pathname: ii.pathname,
              search: ii.search,
              hash: ii.hash
            }
          }
          _getCaptureOptions() {
            const ii = this._instance.config.capture_pageview;
            return "history_change" === ii ? {
              path: !0
            } : TU(ii) ? ii : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ii) {
            const ui = this._getCaptureOptions(),
              Ui = this._lastLocation;
            return !(!Ui || !(ui.path && ii.pathname !== Ui.pathname || ui.search && ii.search !== Ui.search || this._shouldCaptureHashChanges(ui) && ii.hash !== Ui.hash))
          }
          _capturePageview(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              ui || this._flushPendingPageview();
              const Ui = this._getCurrentLocation();
              if (!Ui) return;
              if (this._hasLocationChanged(Ui)) {
                const Ui = () => this._instance.capture(Ju, {
                  navigation_type: ii
                });
                ui ? (this._pendingPageview = Ui, Promise.resolve().then((() => this._flushPendingPageview()))) : Ui()
              }
              this._lastLocation = Ui
            } catch (ui) {
              cm.error(`Error capturing ${ii} pageview`, ui)
            }
          }
          _isUrlChanging(ii) {
            var ui, Ui;
            return !(jU(ii) || !Lu) && (null === (ui = oG(String(ii))) || void 0 === ui ? void 0 : ui.href) !== (null === (Ui = Lu.location) || void 0 === Ui ? void 0 : Ui.href)
          }
          _flushPendingPageview() {
            const ii = this._pendingPageview;
            if (ii) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ii()
              } catch (ii) {
                cm.error("Error capturing deferred pageview", ii)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const ii = () => {
              this._capturePageview("popstate")
            };
            pm(Lu, "popstate", ii), this._popstateListener = () => {
              Lu && Lu.removeEventListener("popstate", ii)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ii = () => {
              this._capturePageview("hashchange")
            };
            pm(Lu, "hashchange", ii), this._hashchangeListener = () => {
              Lu && Lu.removeEventListener("hashchange", ii)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ii) {
            var ui;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ii, this._enabledServerSide = !!(null === (ui = this.instance.persistence) || void 0 === ui ? void 0 : ui.props[Ni]), this.rageclicks = new JS(ii.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ii = 5e3;
            return TU(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ii = this._config.capture_heatmaps.flush_interval_milliseconds), ii
          }
          get isEnabled() {
            return jU(this._config.capture_heatmaps) ? jU(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              XP.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ii;
              clearInterval(null !== (ii = this._flushInterval) && void 0 !== ii ? ii : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ii) {
            if (!ii.ok) return;
            const ui = ii.config;
            if (!("heatmaps" in ui)) return;
            const Ui = !!ui.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Ni]: Ui
            }), this._enabledServerSide = Ui, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ii = this._buffer;
            return this._buffer = void 0, ii
          }
          _onDeadClick(ii) {
            QP(ii.originalEvent) && this._onClick(ii.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == uU ? void 0 : uU.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Lu && uU && (this._flushHandler = this._flush.bind(this), pm(Lu, bu, this._flushHandler), this._onClickHandler = ii => this._onClick(ii || (null == Lu ? void 0 : Lu.event)), pm(uU, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ii => this._onMouseMove(ii || (null == Lu ? void 0 : Lu.event)), pm(uU, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new TG(this.instance, OG, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), pm(uU, Oi, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ii;
            Lu && uU && (this._flushHandler && Lu.removeEventListener(bu, this._flushHandler), this._onClickHandler && uU.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && uU.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && uU.removeEventListener(Oi, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ii = this._deadClicksCapture) || void 0 === ii || ii.stop(), this._initialized = !1)
          }
          _getProperties(ii, ui) {
            const Ui = this.instance.scrollManager.scrollY(),
              ei = this.instance.scrollManager.scrollX(),
              Ri = this.instance.scrollManager.scrollElement(),
              Wi = function(ii, ui, Ui) {
                let ei = ii;
                for (; ei && nl(ei) && !Vl(ei, "body");) {
                  if (ei === Ui) return !1;
                  let li;
                  try {
                    var Ri, Wi, mi;
                    li = null === (Ri = null !== (Wi = null === (mi = ei.ownerDocument) || void 0 === mi ? void 0 : mi.defaultView) && void 0 !== Wi ? Wi : Lu) || void 0 === Ri ? void 0 : Ri.getComputedStyle(ei).position
                  } catch (ii) {
                    return !1
                  }
                  if (ZU(ui, li)) return !0;
                  ei = Al(ei)
                }
                return !1
              }(ol(ii), ["fixed", "sticky"], Ri);
            return {
              x: ii.clientX + (Wi ? 0 : ei),
              y: ii.clientY + (Wi ? 0 : Ui),
              target_fixed: Wi,
              type: ui
            }
          }
          _onClick(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Ui;
            if (jl(ii.target) || !QP(ii)) return;
            const ei = this._getProperties(ii, ui);
            (null === (Ui = this.rageclicks) || void 0 === Ui ? void 0 : Ui.isRageClick(ii.clientX, ii.clientY, (new Date).getTime())) && eG(ol(ii), this.instance.config.rageclick) && this._capture(sR(sR({}, ei), {}, {
              type: "rageclick"
            })), this._capture(ei)
          }
          _onMouseMove(ii) {
            !jl(ii.target) && QP(ii) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ii, "mousemove"))
            }), 500))
          }
          _capture(ii) {
            if (!Lu) return;
            const ui = this._config.disable_capture_url_hashes ? PR(Lu.location.href) : Lu.location.href,
              Ui = this._config.custom_personal_data_properties,
              ei = this._config.mask_personal_data_properties ? [...AG, ...Ui || []] : [],
              Ri = xG(ui, ei, bG);
            this._buffer = this._buffer || {}, this._buffer[Ri] || (this._buffer[Ri] = []), this._buffer[Ri].push(ii)
          }
          _flush() {
            this._buffer && !qU(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: TG,
        webVitalsAutocapture: class {
          constructor(ii) {
            var ui;
            this._instance = ii, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", sR({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ii, ui) => sR(sR({}, ii), {}, {
                [`$web_vitals_${ui.name}_event`]: sR({}, ui),
                [`$web_vitals_${ui.name}_value`]: ui.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ii => {
              var ui;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, jU(null == ii ? void 0 : ii.name) || jU(null == ii ? void 0 : ii.value)) return void mP.error("Invalid metric received", ii);
              const Ui = "string" == typeof ii.navigationURL ? ii.navigationURL : void 0,
                ei = this._maskedURL(Ui);
              if (hU(ei)) return;
              const Ri = nU(ii.navigationId) || "string" == typeof ii.navigationId ? `navigation:${ii.navigationId}` : `url:${ei}`;
              if (this._maxAllowedValue && ii.value >= this._maxAllowedValue) return void mP.error("Ignoring metric with value >= " + this._maxAllowedValue, ii);
              this._buffer.navigationKey !== Ri && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), hU(this._buffer.navigationKey) && (this._buffer.navigationKey = Ri, this._buffer.url = ei), this._buffer.firstMetricTimestamp = hU(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Wi = null === (ui = this._instance.sessionManager) || void 0 === ui ? void 0 : ui.checkAndGetSessionAndWindowId(!0),
                mi = sR(sR(sR({}, ii), Ui ? {
                  navigationURL: ei
                } : {}), {}, {
                  $current_url: ei,
                  timestamp: Date.now()
                });
              if (delete mi.entries, TU(ii.attribution) && this.attributionMetrics.indexOf(ii.name) > -1) {
                const ui = {};
                for (const Ui of vP) {
                  const ei = "url" === Ui && "string" == typeof ii.attribution[Ui] ? this._maskedURL(ii.attribution[Ui]) : ii.attribution[Ui];
                  hU(ei) || (ui[Ui] = ei)
                }
                mi.attribution = ui
              } else delete mi.attribution;
              hU(Wi) || (mi.$session_id = Wi.sessionId, mi.$window_id = Wi.windowId), this._buffer.metrics.push(mi), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ii, ui, Ui, ei, Ri = !1;
              const Wi = IU.__PosthogExtensions__,
                mi = null == Wi ? void 0 : Wi.postHogWebVitalsCallbacksByFlavor,
                li = (null == mi ? void 0 : mi[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && hU(mi) ? null == Wi ? void 0 : Wi.postHogWebVitalsCallbacks : void 0);
              if (!hU(li)) {
                const Wi = li.withoutAttribution,
                  mi = this.attributionMetrics;
                Ri = !hU(Wi), ii = mi.indexOf("LCP") > -1 ? li.onLCP : (null == Wi ? void 0 : Wi.onLCP) || li.onLCP, ui = mi.indexOf("CLS") > -1 ? li.onCLS : (null == Wi ? void 0 : Wi.onCLS) || li.onCLS, Ui = mi.indexOf("FCP") > -1 ? li.onFCP : (null == Wi ? void 0 : Wi.onFCP) || li.onFCP, ei = mi.indexOf("INP") > -1 ? li.onINP : (null == Wi ? void 0 : Wi.onINP) || li.onINP
              }
              if (!(ii && ui && Ui && ei)) return void mP.error("web vitals callbacks not loaded - not starting");
              const Gi = {
                  reportSoftNavs: this.useSoftNavs
                },
                Ii = Ri && this.attributionMetrics.indexOf("INP") > -1 ? sR(sR({}, Gi), {}, {
                  includeProcessedEventEntries: !1
                }) : Gi;
              this.allowedMetrics.indexOf("LCP") > -1 && ii(this._addToBuffer.bind(this), Gi), this.allowedMetrics.indexOf("CLS") > -1 && ui(this._addToBuffer.bind(this), Gi), this.allowedMetrics.indexOf("FCP") > -1 && Ui(this._addToBuffer.bind(this), Gi), this.allowedMetrics.indexOf("INP") > -1 && ei(this._addToBuffer.bind(this), Ii), this._initialized = !0
            }, this._enabledServerSide = !!(null === (ui = this._instance.persistence) || void 0 === ui ? void 0 : ui.props[oi]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ii, ui;
            const Ui = TU(this._perfConfig) ? null === (ii = this._perfConfig) || void 0 === ii ? void 0 : ii.web_vitals_allowed_metrics : void 0;
            return jU(Ui) ? (null === (ui = this._instance.persistence) || void 0 === ui ? void 0 : ui.props.$web_vitals_allowed_metrics) || GP : Ui
          }
          get flushToCaptureTimeoutMs() {
            return (TU(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ii = TU(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return HU(ii) ? ii ? GP : [] : OU(ii) ? ii : IP
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ii = TU(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ii && ii
          }
          get _maxAllowedValue() {
            const ii = TU(this._perfConfig) && nU(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : lP;
            return ii > 0 && 6e4 >= ii ? lP : ii
          }
          get isEnabled() {
            const ii = null == UU ? void 0 : UU.protocol;
            if ("http:" !== ii && "https:" !== ii) return mP.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const ui = TU(this._perfConfig) ? this._perfConfig.web_vitals : HU(this._perfConfig) ? this._perfConfig : void 0;
            return HU(ui) ? ui : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (mP.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ii) {
            if (!ii.ok) return;
            const ui = ii.config;
            if (!("capturePerformance" in ui)) return;
            const Ui = TU(ui.capturePerformance) && !!ui.capturePerformance.web_vitals,
              ei = TU(ui.capturePerformance) ? ui.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [oi]: Ui
            }), this._instance.persistence.register({
              [Ai]: ei
            })), this._enabledServerSide = Ui, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ii) {
            var ui;
            const Ui = IU.__PosthogExtensions__,
              ei = this._callbackFlavor,
              Ri = null == Ui ? void 0 : Ui.postHogWebVitalsCallbacksByFlavor;
            (null == Ri ? void 0 : Ri[ei]) || "web-vitals" === ei && hU(Ri) && (null == Ui ? void 0 : Ui.postHogWebVitalsCallbacks) ? ii() : null == Ui || null === (ui = Ui.loadExternalDependency) || void 0 === ui || ui.call(Ui, this._instance, ei, (ui => {
              ui ? mP.error("failed to load script", ui) : ii()
            }))
          }
          _maskedURL(ii) {
            const ui = ii || (null == Lu ? void 0 : Lu.location.href);
            if (!ui) return void mP.error("Could not determine current URL");
            const Ui = this._instance.config.disable_capture_url_hashes ? PR(ui) : ui,
              ei = this._instance.config.custom_personal_data_properties,
              Ri = this._instance.config.mask_personal_data_properties ? [...AG, ...ei || []] : [];
            return xG(Ui, Ri, bG)
          }
        }
      },
      HD = {
        exceptionObserver: class {
          constructor(ii) {
            var ui;
            this._startCapturing = () => {
              var ii;
              if (!Lu || !this.isEnabled || !(null === (ii = IU.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.errorWrappingFunctions)) return;
              const ui = IU.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Ui = IU.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                ei = IU.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ui(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Ui(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = ei(this.captureException.bind(this)))
              } catch (ii) {
                uP.error("failed to start", ii), this._stopCapturing()
              }
            }, this._instance = ii, this._remoteEnabled = !!(null === (ui = this._instance.persistence) || void 0 === ui ? void 0 : ui.props[yi]), this._rateLimiter = new pU(sR(sR({}, function() {
              let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var ui, Ui, ei, Ri;
              return {
                refillRate: null !== (ui = null !== (Ui = ii.exceptionRateLimiterRefillRate) && void 0 !== Ui ? Ui : ii.__exceptionRateLimiterRefillRate) && void 0 !== ui ? ui : 1,
                bucketSize: null !== (ei = null !== (Ri = ii.exceptionRateLimiterBucketSize) && void 0 !== Ri ? Ri : ii.__exceptionRateLimiterBucketSize) && void 0 !== ei ? ei : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: uP
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ii = this._instance.config.capture_exceptions;
            let ui = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return TU(ii) ? ui = sR(sR({}, ui), ii) : (hU(ii) ? this._remoteEnabled : ii) && (ui = sR(sR({}, ui), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), ui
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (uP.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ii) {
            var ui, Ui, ei;
            (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.errorWrappingFunctions) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "exception-autocapture", (ui => {
              if (ui) return uP.error("failed to load script", ui);
              ii()
            }))
          }
          _stopCapturing() {
            var ii, ui, Ui;
            null === (ii = this._unwrapOnError) || void 0 === ii || ii.call(this), this._unwrapOnError = void 0, null === (ui = this._unwrapUnhandledRejection) || void 0 === ui || ui.call(this), this._unwrapUnhandledRejection = void 0, null === (Ui = this._unwrapConsoleError) || void 0 === Ui || Ui.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ii) {
            if (!ii.ok) return;
            const ui = ii.config;
            "autocaptureExceptions" in ui && (this._remoteEnabled = !!ui.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [yi]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ii) {
            try {
              var ui, Ui, ei;
              const Ri = null !== (ui = null == ii || null === (Ui = ii.$exception_list) || void 0 === Ui || null === (Ui = Ui[0]) || void 0 === Ui ? void 0 : Ui.type) && void 0 !== ui ? ui : "Exception";
              if (this._rateLimiter.consumeRateLimit(Ri)) return void uP.info("Skipping exception capture because of client rate limiting.", {
                exception: Ri
              });
              null === (ei = this._instance.exceptions) || void 0 === ei || ei.sendExceptionEvent(ii)
            } catch (ii) {}
          }
        },
        exceptions: class {
          constructor(ii) {
            var ui, Ui;
            this._suppressionRules = [], this._errorPropertiesBuilder = new rR([new BR, new mW, new LR, new pR, new RW, new eW, new iW, new WW], function(ii) {
              for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
              return function(ui) {
                let ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Ri = [],
                  Wi = ui.split("\n"),
                  mi = Math.min(Wi.length, ei + 1e3),
                  li = [];
                for (let vi = ei; mi > vi; vi++) {
                  const ui = Wi[vi];
                  if (ui.length > 1024) continue;
                  const ei = FR.test(ui) ? ui.replace(FR, "$1") : ui;
                  if (!ei.match(/\S*Error: /)) {
                    for (const ui of Ui) {
                      const Ui = ui(ei, ii);
                      if (Ui) {
                        Ri.push(Ui);
                        const ii = aR(Ri);
                        if (ii) {
                          for (let ui = li.length - 1; ui >= 0; ui--) {
                            const Ui = li[ui];
                            if (ii.start >= Ui.start + Ui.length) break;
                            li.pop()
                          }
                          li.push(ii)
                        }
                        break
                      }
                    }
                    if (JR(Ri, li) >= 50) break
                  }
                }
                const Gi = [...li].sort(((ii, ui) => ui.start - ii.start)),
                  Ii = Gi[Gi.length - 1];
                if (Ii) {
                  const ii = MR(Ri, Ii);
                  Ri.splice(Ii.start - ii, ii);
                  for (const ui of Gi) ui.start -= ii
                }
                for (const ii of Gi) AR(Ri, ii);
                return li.some((ii => 0 === ii.start && Ri.length === ii.length)) && function(ii) {
                    const ui = ii.map((ii => `${ii.function}|${ii.filename}|${ii.lineno}|${ii.colno}|${ii.module}`));
                    let Ui = 0;
                    for (let ei = 1; ui.length > ei; ei++) wR(ui, ei, Ui) && (Ui = ei);
                    ii.push(...ii.splice(0, Ui))
                  }(Ri),
                  function(ii) {
                    if (!ii.length) return [];
                    const ui = Array.from(ii);
                    return ui.reverse(), ui.slice(0, 50).map((ii => {
                      return sR(sR({}, ii), {}, {
                        filename: ii.filename || (Ui = ui, Ui[Ui.length - 1] || {}).filename,
                        function: ii.function || "?"
                      });
                      var Ui
                    }))
                  }(Ri)
              }
            }("web:javascript", yR, oR)), this._instance = ii, this._suppressionRules = null !== (ui = null === (Ui = this._instance.persistence) || void 0 === Ui ? void 0 : Ui.get_property("$error_tracking_suppression_rules")) && void 0 !== ui ? ui : [], this._exceptionStepsConfig = SW(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new PW(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = SW(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ii) {
            var ui, Ui, ei;
            if (!ii.ok) return;
            const Ri = ii.config;
            if (!("errorTracking" in Ri)) return;
            const Wi = null !== (ui = null === (Ui = Ri.errorTracking) || void 0 === Ui ? void 0 : Ui.suppressionRules) && void 0 !== ui ? ui : [],
              mi = null === (ei = Ri.errorTracking) || void 0 === ei ? void 0 : ei.captureExtensionExceptions;
            this._suppressionRules = Wi, this._instance.persistence && this._instance.persistence.register({
              [Ki]: this._suppressionRules,
              [ci]: mi
            })
          }
          get _captureExtensionExceptions() {
            var ii;
            const ui = !!this._instance.get_property(ci),
              Ui = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ii = null != Ui ? Ui : ui) && void 0 !== ii && ii
          }
          buildProperties(ii, ui) {
            return this._errorPropertiesBuilder.buildFromUnknown(ii, {
              syntheticException: null == ui ? void 0 : ui.syntheticException,
              mechanism: {
                handled: null == ui ? void 0 : ui.handled
              }
            })
          }
          addExceptionStep(ii, ui) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!gU(ii) || 0 === ii.trim().length) return void wP.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Ui,
                droppedKeys: ei
              } = function(ii) {
                if (!ii) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const ui = [];
                return {
                  sanitizedProperties: Object.keys(ii).reduce(((Ui, ei) => IW.has(ei) ? (ui.push(ei), Ui) : (Ui[ei] = ii[ei], Ui)), {}),
                  droppedKeys: ui
                }
              }(this._coerceExceptionStepProperties(ui));
              ei.length > 0 && wP.warn("Ignoring reserved exception step fields", {
                droppedKeys: ei
              }), this._exceptionStepsBuffer.add(sR({
                [lW]: ii,
                [GW]: (new Date).toISOString()
              }, Ui))
            } catch (ii) {
              wP.error("Failed to add exception step. Ignoring breadcrumb.", ii)
            }
          }
          sendExceptionEvent(ii) {
            try {
              const ui = ii.$exception_list;
              if (this._isExceptionList(ui)) {
                if (this._matchesSuppressionRule(ui)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void wP.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(ui)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void wP.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(ui)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void wP.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(ui)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void wP.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Ui = this._exceptionStepsConfig.enabled && jU(ii.$exception_steps) ? this._addBufferedExceptionSteps(ii) : ii,
                ei = function() {
                  if ("u" > typeof process) {
                    var ii;
                    const ui = null === (ii = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ii ? void 0 : ii.trim();
                    if (ui) return ui
                  }
                  const ui = globalThis._posthogReleaseId;
                  return "string" == typeof ui && ui.length > 0 ? ui : void 0
                }();
              ei && (Ui.$release_id = ei);
              try {
                const ii = this._instance.capture("$exception", Ui, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ii && this._exceptionStepsBuffer.clear(), ii
              } catch (ii) {
                return JP(ii) || wP.error("Failed to capture exception event. Dropping this exception.", ii), void this._exceptionStepsBuffer.clear()
              }
            } catch (ii) {
              return void(JP(ii) || wP.error("Failed to process exception event. Ignoring this exception.", ii))
            }
          }
          _addBufferedExceptionSteps(ii) {
            try {
              const ui = this._exceptionStepsBuffer.getAttachable();
              return 0 === ui.length ? ii : sR(sR({}, ii), {}, {
                $exception_steps: ui
              })
            } catch (Ri) {
              return wP.error("Failed to read buffered exception steps. Capturing exception without steps.", Ri), ii
            }
          }
          _addDroppedExceptionStep(ii) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [lW]: ii,
              [GW]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ii) {
            return TU(ii) ? sR({}, ii) : {}
          }
          _getExceptionStepsConfig() {
            var ii, ui;
            return null !== (ii = null === (ui = this._instance.config.error_tracking) || void 0 === ui ? void 0 : ui.exception_steps) && void 0 !== ii ? ii : {}
          }
          _matchesSuppressionRule(ii) {
            if (0 === ii.length) return !1;
            try {
              const ui = ii.reduce(((ii, ui) => {
                let {
                  type: Ui,
                  value: ei
                } = ui;
                return gU(Ui) && Ui.length > 0 && ii.$exception_types.push(Ui), gU(ei) && ei.length > 0 && ii.$exception_values.push(ei), ii
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ii => {
                const Ui = ii.values.map((ii => {
                  const Ui = RS[ii.operator],
                    ei = ui[ii.key];
                  if (!Ui || !ei) return !1;
                  const Ri = OU(ii.value) ? ii.value : [ii.value];
                  return Ri.length > 0 && Ui(Ri, ei)
                }));
                return "OR" === ii.type ? Ui.some(Boolean) : Ui.every(Boolean)
              }))
            } catch (ii) {
              return wP.warn("Failed to evaluate suppression rules. Capturing the exception.", ii), !1
            }
          }
          _isExtensionException(ii) {
            const ui = ii.flatMap((ii => {
                var ui, Ui;
                return null !== (ui = null === (Ui = ii.stacktrace) || void 0 === Ui ? void 0 : Ui.frames) && void 0 !== ui ? ui : []
              })),
              Ui = ui.filter((ii => {
                let {
                  filename: ui
                } = ii;
                return !!ui && LP.some((ii => ui.startsWith(ii)))
              }));
            return 0 !== Ui.length && (!Ui.every((ii => {
              let {
                filename: ui
              } = ii;
              return !!ui && ui.startsWith(BP)
            })) || ii.some((ii => {
              let {
                type: ui,
                value: Ui
              } = ii;
              return "NoResponse" === ui || gU(Ui) && pP.some((ii => {
                let {
                  value: ui,
                  exact: ei
                } = ii;
                return ei ? Ui === ui : Ui.includes(ui)
              }))
            })) && !ui.some((ii => {
              let {
                in_app: ui,
                filename: Ui
              } = ii;
              return ui && !(null == Ui ? void 0 : Ui.startsWith(BP))
            })))
          }
          _isInjectedBrowserScriptException(ii) {
            return ii.some((ii => {
              let {
                value: ui
              } = ii;
              return gU(ui) && CP.some((ii => ui.includes(ii)))
            }))
          }
          _isPostHogException(ii) {
            if (ii.length > 0) {
              var ui, Ui, ei, Ri;
              const Wi = null !== (ui = null === (Ui = ii[0].stacktrace) || void 0 === Ui ? void 0 : Ui.frames) && void 0 !== ui ? ui : [],
                mi = Wi[Wi.length - 1];
              return null !== (ei = null == mi || null === (Ri = mi.filename) || void 0 === Ri ? void 0 : Ri.includes("posthog.com/static")) && void 0 !== ei && ei
            }
            return !1
          }
          _isExceptionList(ii) {
            return !jU(ii) && OU(ii)
          }
        }
      },
      ED = sR({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(ii) {
            this._productTourManager = null, this._cachedTours = null, this._instance = ii
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ii) {
            if (!ii.ok) return;
            const ui = ii.config;
            if ("productTours" in ui) {
              var Ui, ei;
              if (this._persistence && this._persistence.register({
                  [xi]: !!ui.productTours
                }), !YP(this._instance)) return !this._productTourManager && jU(null === (Ui = this._persistence) || void 0 === Ui ? void 0 : Ui.props.ph_product_tours) || zP.info("product tours disabled; stopping and clearing cached tours"), null === (ei = this._productTourManager) || void 0 === ei || ei.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && YP(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ii) {
            var ui, Ui, ei;
            (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.generateProductTours) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "product-tours", (ui => {
              ui ? zP.error("Could not load product tours script", ui) : ii()
            }))
          }
          _startProductTours() {
            var ii;
            !this._productTourManager && (null === (ii = IU.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.generateProductTours) && (this._productTourManager = IU.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (OU(this._cachedTours) && !ui) return void ii(this._cachedTours, {
              isLoaded: !0
            });
            const Ui = this._persistence;
            if (Ui) {
              const ei = Ui.props[Du];
              if (OU(ei) && !ui) return this._cachedTours = ei, void ii(ei, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ui => {
                if (!YP(this._instance)) return void ii([], {
                  isLoaded: !0
                });
                const ei = ui.statusCode;
                if (200 !== ei || !ui.json) {
                  const Ui = `Product Tours API could not be loaded, status: ${ei}`;
                  return 0 === ei ? ui.error || zP.warn(Ui) : zP.error(Ui), void ii([], {
                    isLoaded: !1,
                    error: Ui
                  })
                }
                const Ri = OU(ui.json.product_tours) ? ui.json.product_tours : [];
                this._cachedTours = Ri, Ui && Ui.register({
                  [Du]: Ri
                }), ii(Ri, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ii) {
            jU(this._productTourManager) ? ii([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ii)
          }
          showProductTour(ii) {
            var ui;
            null === (ui = this._productTourManager) || void 0 === ui || ui.showTourById(ii)
          }
          previewTour(ii) {
            this._productTourManager ? this._productTourManager.previewTour(ii) : this._loadScript((() => {
              var ui;
              this._startProductTours(), null === (ui = this._productTourManager) || void 0 === ui || ui.previewTour(ii)
            }))
          }
          dismissProductTour() {
            var ii;
            null === (ii = this._productTourManager) || void 0 === ii || ii.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var ii;
            null === (ii = this._productTourManager) || void 0 === ii || ii.nextStep()
          }
          previousStep() {
            var ii;
            null === (ii = this._productTourManager) || void 0 === ii || ii.previousStep()
          }
          clearCache() {
            var ii;
            this._cachedTours = null, null === (ii = this._persistence) || void 0 === ii || ii.unregister("ph_product_tours")
          }
          resetTour(ii) {
            var ui;
            null === (ui = this._productTourManager) || void 0 === ui || ui.resetTour(ii)
          }
          resetAllTours() {
            var ii;
            null === (ii = this._productTourManager) || void 0 === ii || ii.resetAllTours()
          }
          cancelPendingTour(ii) {
            var ui;
            null === (ui = this._productTourManager) || void 0 === ui || ui.cancelPendingTour(ii)
          }
        }
      }, jD),
      fD = {
        siteApps: class {
          constructor(ii) {
            this._instance = ii, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ii, ui) {
            if (!ui) return;
            const Ui = this.globalsForEvent(ui);
            this._bufferedInvocations.push(Ui), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ii;
            return null === (ii = IU._POSTHOG_REMOTE_CONFIG) || void 0 === ii || null === (ii = ii[this._instance.config.token]) || void 0 === ii ? void 0 : ii.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const ii = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                ii(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(ii) {
            var ui, Ui, ei, Ri, Wi, mi, li;
            if (!ii) throw new Error("Event payload is required");
            const Gi = {},
              Ii = this._instance.get_property("$groups") || [],
              vi = this._instance.get_property("$stored_group_properties") || {};
            for (const [Di, Zi] of Object.entries(vi)) Gi[Di] = {
              id: Ii[Di],
              type: Di,
              properties: Zi
            };
            const {
              $set_once: Si,
              $set: Pi
            } = ii;
            return {
              event: sR(sR({}, rW(ii, dP)), {}, {
                properties: sR(sR(sR({}, ii.properties), Pi ? {
                  $set: sR(sR({}, null !== (ui = null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$set) && void 0 !== ui ? ui : {}), Pi)
                } : {}), Si ? {
                  $set_once: sR(sR({}, null !== (ei = null === (Ri = ii.properties) || void 0 === Ri ? void 0 : Ri.$set_once) && void 0 !== ei ? ei : {}), Si)
                } : {}),
                elements_chain: null !== (Wi = null === (mi = ii.properties) || void 0 === mi ? void 0 : mi.$elements_chain) && void 0 !== Wi ? Wi : "",
                distinct_id: null === (li = ii.properties) || void 0 === li ? void 0 : li.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Gi
            }
          }
          _prepareElementForSiteApp(ii) {
            var ui;
            const Ui = null === (ui = ii.tagName) || void 0 === ui ? void 0 : ui.toLowerCase();
            return "style" === Ui && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ii) || (sP.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Ui && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ii) || (sP.error("prepare_external_dependency_script returned null"), null) : ii
          }
          _patchSiteAppElementInsertionMethods() {
            var ii, ui, Ui, ei, Ri, Wi, mi, li;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Gi = null == uU ? void 0 : uU.defaultView,
              Ii = null == Gi || null === (ii = Gi.Node) || void 0 === ii ? void 0 : ii.prototype;
            if (!Gi || !Ii) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const vi = [],
              Si = this,
              Pi = new WeakSet,
              Di = (ii, ui, Ui) => {
                if (!(null == ii ? void 0 : ii[ui])) return;
                const ei = ii[ui];
                ii[ui] = Ui(ei), vi.push((() => {
                  ii[ui] = ei
                }))
              },
              Zi = ii => {
                if (Pi.has(ii)) return ii;
                const ui = Si._prepareElementForSiteApp(ii);
                return ui && Pi.add(ui), ui
              },
              Xi = ii => ii.map((ii => "string" == typeof ii ? ii : Zi(ii))).filter((ii => !kU(ii)));
            return Di(Ii, "appendChild", (ii => function(ui) {
              const Ui = Zi(ui);
              return Ui ? ii.call(this, Ui) : ui
            })), Di(Ii, "insertBefore", (ii => function(ui, Ui) {
              const ei = Zi(ui);
              return ei ? ii.call(this, ei, Ui) : ui
            })), Di(Ii, "replaceChild", (ii => function(ui, Ui) {
              const ei = Zi(ui);
              return ei ? ii.call(this, ei, Ui) : Ui
            })), [null === (ui = Gi.Element) || void 0 === ui ? void 0 : ui.prototype, null === (Ui = Gi.Document) || void 0 === Ui ? void 0 : Ui.prototype, null === (ei = Gi.DocumentFragment) || void 0 === ei ? void 0 : ei.prototype].forEach((ii => {
              Di(ii, "append", (ii => function() {
                for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
                return ii.apply(this, Xi(Ui))
              })), Di(ii, "prepend", (ii => function() {
                for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
                return ii.apply(this, Xi(Ui))
              }))
            })), [null === (Ri = Gi.Element) || void 0 === Ri ? void 0 : Ri.prototype, null === (Wi = Gi.CharacterData) || void 0 === Wi ? void 0 : Wi.prototype, null === (mi = Gi.DocumentType) || void 0 === mi ? void 0 : mi.prototype].forEach((ii => {
              Di(ii, "before", (ii => function() {
                for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
                return ii.apply(this, Xi(Ui))
              })), Di(ii, "after", (ii => function() {
                for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
                return ii.apply(this, Xi(Ui))
              })), Di(ii, "replaceWith", (ii => function() {
                for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
                const Ri = Xi(Ui);
                return Ui.length && !Ri.length ? void 0 : ii.apply(this, Ri)
              }))
            })), Di(null === (li = Gi.Element) || void 0 === li ? void 0 : li.prototype, "insertAdjacentElement", (ii => function(ui, Ui) {
              const ei = Zi(Ui);
              return ei ? ii.call(this, ui, ei) : null
            })), this._restoreSiteAppElementPatches = () => {
              vi.forEach((ii => ii())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ii = !1;
            return () => {
              var ui;
              ii || (ii = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (ui = this._restoreSiteAppElementPatches) || void 0 === ui || ui.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ii) {
            let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Ui = this._patchSiteAppElementInsertionMethods();
            try {
              const ei = ii(Ui);
              return ui && Ui(), ei
            } catch (ii) {
              throw Ui(), ii
            }
          }
          setupSiteApp(ii) {
            const ui = this.apps[ii.id],
              Ui = () => {
                var Ui;
                !ui.errored && this._bufferedInvocations.length && (sP.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ii.id}`), this._bufferedInvocations.forEach((ii => this._runWithPreparedSiteAppElements((() => {
                  var Ui;
                  return null === (Ui = ui.processEvent) || void 0 === Ui ? void 0 : Ui.call(ui, ii)
                })))), ui.processedBuffer = !0), Object.values(this.apps).every((ii => ii.processedBuffer || ii.errored)) && (null === (Ui = this._stopBuffering) || void 0 === Ui || Ui.call(this))
              };
            let ei = !1;
            const Ri = Ri => {
              ui.errored = !Ri, ui.loaded = !0, sP.info(`Site app with id ${ii.id} ${Ri?"loaded":"errored"}`), ei && Ui()
            };
            try {
              const {
                processEvent: Ui
              } = this._runWithPreparedSiteAppElements((ui => ii.init({
                posthog: this._instance,
                callback(ii) {
                  ui(), Ri(ii)
                }
              })), !1);
              Ui && (ui.processEvent = Ui), ei = !0
            } catch (ui) {
              sP.error(OP + ii.id, ui), Ri(!1)
            }
            if (ei && ui.loaded) try {
              Ui()
            } catch (Ui) {
              sP.error(`Error while processing buffered events PostHog app with config id ${ii.id}`, Ui), ui.errored = !0
            }
          }
          _setupSiteApps() {
            const ii = this.siteAppLoaders || [];
            for (const ui of ii) this.apps[ui.id] = {
              id: ui.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const ui of ii) this.setupSiteApp(ui)
          }
          _onCapturedEvent(ii) {
            if (0 === Object.keys(this.apps).length) return;
            const ui = this.globalsForEvent(ii);
            for (const Ui of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ii;
                return null === (ii = Ui.processEvent) || void 0 === ii ? void 0 : ii.call(Ui, ui)
              }))
            } catch (ui) {
              sP.error(`Error while processing event ${ii.event} for site app ${Ui.id}`, ui)
            }
          }
          onRemoteConfig(ii) {
            var ui, Ui, ei;
            if (null === (ui = this.siteAppLoaders) || void 0 === ui ? void 0 : ui.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ii => this._onCapturedEvent(ii)))) : void sP.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Ui = this._stopBuffering) || void 0 === Ui || Ui.call(this), !ii.ok) return;
            const Ri = ii.config;
            if (null === (ei = Ri.siteApps) || void 0 === ei ? void 0 : ei.length)
              if (this.isEnabled)
                for (const {
                    id: li,
                    url: Gi
                  }
                  of Ri.siteApps) {
                  var Wi, mi;
                  IU[`__$$ph_site_app_${li}`] = this._instance, null === (Wi = IU.__PosthogExtensions__) || void 0 === Wi || null === (mi = Wi.loadSiteApp) || void 0 === mi || mi.call(Wi, this._instance, Gi, (ii => {
                    if (ii) return sP.error(OP + li, ii)
                  }))
                } else sP.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      ND = {
        tracingHeaders: class {
          constructor(ii) {
            this._instance = ii, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ii = this._syncHostnamesForPatch();
              var ui, Ui;
              ii ? (hU(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ui = IU.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.tracingHeadersPatchFns) || void 0 === ui ? void 0 : ui._patchXHR(ii, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), hU(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (Ui = Ui.tracingHeadersPatchFns) || void 0 === Ui ? void 0 : Ui._patchFetch(ii, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ii) {
            var ui, Ui, ei;
            (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.tracingHeadersPatchFns) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "tracing-headers", (ui => {
              if (ui) return WP.error("failed to load script", ui);
              ii()
            }))
          }
          _getConfiguredHostnames() {
            var ii, ui;
            return null !== (ii = null !== (ui = this._instance.config.tracing_headers) && void 0 !== ui ? ui : this._instance.config.addTracingHeaders) && void 0 !== ii ? ii : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ii = this._getConfiguredHostnames();
            return OU(ii) ? (OU(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ii) : this._hostnamesForPatch = [...ii], ii.length > 0 ? this._hostnamesForPatch : void 0) : (OU(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ii || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ii, ui;
            null === (ii = this._restoreXHRPatch) || void 0 === ii || ii.call(this), null === (ui = this._restoreFetchPatch) || void 0 === ui || ui.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      yD = sR({
        surveys: class extends hP {
          constructor(ii) {
            var ui;
            super(new VP(ii), (ui = ii, {
              get projectToken() {
                return ui.config.token
              },
              kv: new nP(ui)
            })), this._instance = ii
          }
          _sendSurveysRequest(ii, ui) {
            const Ui = ui.query ? hv(ii, ui.query) : ii;
            return new Promise((ii => {
              var ei;
              this._instance._send_request({
                method: ui.method,
                url: this._instance.requestRouter.endpointFor(null !== (ei = ui.target) && void 0 !== ei ? ei : "api", Ui),
                data: ui.body,
                headers: ui.headers,
                timeout: ui.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ui.transport,
                compression: ui.compression,
                timestampMode: ui.sentAt,
                callback: ii
              })
            }))
          }
        }
      }, jD),
      KD = {
        toolbar: class {
          constructor(ii) {
            this.instance = ii
          }
          _setToolbarState(ii) {
            IU.ph_toolbar_state = ii
          }
          _getToolbarState() {
            var ii;
            return null !== (ii = IU.ph_toolbar_state) && void 0 !== ii ? ii : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var ei, Ri;
            if (Lm(this.instance.config)) return !1;
            if (!Lu || !uU) return !1;
            ii = null !== (ei = ii) && void 0 !== ei ? ei : Lu.location, Ui = null !== (Ri = Ui) && void 0 !== Ri ? Ri : Lu.history;
            try {
              if (!ui) {
                try {
                  Lu.localStorage.setItem("test", "test"), Lu.localStorage.removeItem("test")
                } catch (ii) {
                  return !1
                }
                ui = null == Lu ? void 0 : Lu.localStorage
              }
              const ei = HP || aG(ii.hash, "__posthog") || aG(ii.hash, "state");
              let Ri;
              const Wi = ei ? DR((() => JSON.parse(atob(decodeURIComponent(ei))))) || DR((() => JSON.parse(decodeURIComponent(ei)))) : null;
              return Wi && "ph_authorize" === Wi.action ? (Ri = Wi, Ri.source = "url", Ri && Object.keys(Ri).length > 0 && (Wi.desiredHash ? ii.hash = Wi.desiredHash : Ui ? Ui.replaceState(Ui.state, "", ii.pathname + ii.search) : ii.hash = "")) : (Ri = JSON.parse(ui.getItem(EP) || "{}"), Ri.source = "localstorage", delete Ri.userIntent), !(!Ri.token || this.instance.config.token !== Ri.token || (this.loadToolbar(Ri), 0))
            } catch (ii) {
              return !1
            }
          }
          _callLoadToolbar(ii) {
            const ui = IU.ph_load_toolbar || IU.ph_load_editor;
            !jU(ui) && tU(ui) ? ui(ii, this.instance) : fP.warn("No toolbar load function found")
          }
          loadToolbar(ii) {
            const ui = !!(null == uU ? void 0 : uU.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Lu || ui) return !1;
            const Ui = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              ei = sR(sR({
                token: this.instance.config.token
              }, ii), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Ui ? {
                instrument: !1
              } : {});
            if (Lu.localStorage.setItem(EP, JSON.stringify(sR(sR({}, ei), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(ei);
            else if (0 === this._getToolbarState()) {
              var Ri, Wi;
              this._setToolbarState(1), null === (Ri = IU.__PosthogExtensions__) || void 0 === Ri || null === (Wi = Ri.loadExternalDependency) || void 0 === Wi || Wi.call(Ri, this.instance, "toolbar", (ii => {
                if (ii) return fP.error("[Toolbar] Failed to load", ii), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(ei)
              })), pm(Lu, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(ei)
              }))
            }
            return !0
          }
          _loadEditor(ii) {
            return this.loadToolbar(ii)
          }
          maybeLoadEditor() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ii, ui, Ui)
          }
        }
      },
      cD = sR({
        experiments: class ii {
          get _config() {
            return this._instance.config
          }
          constructor(ui) {
            var Ui = this;
            this._instance = ui, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Ui.getWebExperiments((ui => {
                ii._logInfo("retrieved web experiments from the server"), Ui._flagToExperiments = new Map, ui.forEach((ui => {
                  if (ui.feature_flag_key) {
                    var ei;
                    Ui._flagToExperiments && (ii._logInfo("setting flag key ", ui.feature_flag_key, " to web experiment ", ui), null === (ei = Ui._flagToExperiments) || void 0 === ei || ei.set(ui.feature_flag_key, ui));
                    const Ri = Ui._instance.getFeatureFlag(ui.feature_flag_key);
                    gU(Ri) && ui.variants[Ri] && Ui._applyTransforms(ui.name, Ri, ui.variants[Ri].transforms)
                  } else if (ui.variants)
                    for (const Ri in ui.variants) {
                      const ei = ui.variants[Ri];
                      ii._matchesTestVariant(ei, Ui._instance) && Ui._applyTransforms(ui.name, Ri, ei.transforms)
                    }
                }))
              }), ui)
            }, this._instance.onFeatureFlags((ii => {
              this.onFeatureFlags(ii)
            }))
          }
          initialize() {}
          onFeatureFlags(ui) {
            if (this._is_bot()) ii._logInfo(iD);
            else if (!this._config.disable_web_experiments) {
              if (jU(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ii._logInfo("applying feature flags", ui), ui.forEach((ii => {
                var ui;
                if (this._flagToExperiments && (null === (ui = this._flagToExperiments) || void 0 === ui ? void 0 : ui.has(ii))) {
                  var Ui;
                  const ui = this._instance.getFeatureFlag(ii),
                    ei = null === (Ui = this._flagToExperiments) || void 0 === Ui ? void 0 : Ui.get(ii);
                  ui && (null == ei ? void 0 : ei.variants[ui]) && this._applyTransforms(ei.name, ui, ei.variants[ui].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const ui = ii.getWindowLocation();
            if (null == ui ? void 0 : ui.search) {
              const Ui = FG(null == ui ? void 0 : ui.search, "__experiment_id"),
                ei = FG(null == ui ? void 0 : ui.search, "__experiment_variant");
              Ui && ei && (ii._logInfo(`previewing web experiments ${Ui} && ${ei}`), this.getWebExperiments((ii => {
                this._showPreviewWebExperiment(parseInt(Ui), ei, ii)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ii, ui, Ui) {
            if (this._config.disable_web_experiments && !Ui) return ii([]);
            const ei = this._instance.get_property("$web_experiments");
            if (ei && !ui) return ii(ei);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ui => ii(200 === ui.statusCode && ui.json && ui.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(ui, Ui, ei) {
            const Ri = ei.filter((ii => ii.id === ui));
            Ri && Ri.length > 0 && (ii._logInfo(`Previewing web experiment [${Ri[0].name}] with variant [${Ui}]`), this._applyTransforms(Ri[0].name, Ui, Ri[0].variants[Ui].transforms))
          }
          static _matchesTestVariant(ui, Ui) {
            return !jU(ui.conditions) && ii._matchUrlConditions(ui, Ui) && ii._matchUTMConditions(ui)
          }
          static _matchUrlConditions(ui, Ui) {
            var ei;
            if (jU(ui.conditions) || jU(null === (ei = ui.conditions) || void 0 === ei ? void 0 : ei.url)) return !0;
            const Ri = ii.getWindowLocation();
            if (Ri) {
              var Wi, mi, li;
              const ii = kl(Ui, Ri.href);
              return !(null === (Wi = ui.conditions) || void 0 === Wi ? void 0 : Wi.url) || uD[null !== (mi = null === (li = ui.conditions) || void 0 === li ? void 0 : li.urlMatchType) && void 0 !== mi ? mi : "icontains"](ui.conditions.url, ii)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Lu ? void 0 : Lu.location
          }
          static _matchUTMConditions(ii) {
            var ui;
            if (jU(ii.conditions) || jU(null === (ui = ii.conditions) || void 0 === ui ? void 0 : ui.utm)) return !0;
            const Ui = wG();
            if (Ui.utm_source) {
              var ei, Ri, Wi, mi, li, Gi, Ii, vi;
              const ui = !(null === (ei = ii.conditions) || void 0 === ei || null === (ei = ei.utm) || void 0 === ei ? void 0 : ei.utm_campaign) || (null === (Ri = ii.conditions) || void 0 === Ri || null === (Ri = Ri.utm) || void 0 === Ri ? void 0 : Ri.utm_campaign) == Ui.utm_campaign,
                Si = !(null === (Wi = ii.conditions) || void 0 === Wi || null === (Wi = Wi.utm) || void 0 === Wi ? void 0 : Wi.utm_source) || (null === (mi = ii.conditions) || void 0 === mi || null === (mi = mi.utm) || void 0 === mi ? void 0 : mi.utm_source) == Ui.utm_source,
                Pi = !(null === (li = ii.conditions) || void 0 === li || null === (li = li.utm) || void 0 === li ? void 0 : li.utm_medium) || (null === (Gi = ii.conditions) || void 0 === Gi || null === (Gi = Gi.utm) || void 0 === Gi ? void 0 : Gi.utm_medium) == Ui.utm_medium,
                Di = !(null === (Ii = ii.conditions) || void 0 === Ii || null === (Ii = Ii.utm) || void 0 === Ii ? void 0 : Ii.utm_term) || (null === (vi = ii.conditions) || void 0 === vi || null === (vi = vi.utm) || void 0 === vi ? void 0 : vi.utm_term) == Ui.utm_term;
              return ui && Pi && Di && Si
            }
            return !1
          }
          static _logInfo(ii) {
            for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
            cm.info(`[WebExperiments] ${ii}`, Ui)
          }
          _applyTransforms(ui, Ui, ei) {
            this._is_bot() ? ii._logInfo(iD) : "control" !== Ui ? ei.forEach((ei => {
              if (ei.selector) {
                var Ri;
                ii._logInfo(`applying transform of variant ${Ui} for experiment ${ui} `, ei);
                const Wi = null === (Ri = document) || void 0 === Ri ? void 0 : Ri.querySelectorAll(ei.selector);
                null == Wi || Wi.forEach((ii => {
                  const ui = ii;
                  ei.html && (ui.innerHTML = ei.html), ei.css && ui.setAttribute("style", ei.css)
                }))
              }
            })) : ii._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return iU && this._instance ? Lv(iU, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, jD),
      oD = {
        conversations: class {
          constructor(ii) {
            this._instance = ii, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ii) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = ii.ok, !ii.ok) return;
            const ui = ii.config.conversations;
            jU(ui) || (HU(ui) ? this._isConversationsEnabled = ui : (this._isConversationsEnabled = ui.enabled, this._remoteConfig = ui), this.loadIfEnabled())
          }
          reset() {
            var ii;
            null === (ii = this._conversationsManager) || void 0 === ii || ii.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Lm(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ii = null == IU ? void 0 : IU.__PosthogExtensions__;
            if (ii && !hU(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const ui = ii.initConversations;
                  if (ui) return this._completeInitialization(ui), void(this._isInitializing = !1);
                  const Ui = ii.loadExternalDependency;
                  if (!Ui) return void this._handleLoadError(xu);
                  Ui(this._instance, "conversations", (ui => {
                    ui || !ii.initConversations ? this._handleLoadError("Could not load conversations script", ui) : this._completeInitialization(ii.initConversations), this._isInitializing = !1
                  }))
                } catch (ii) {
                  this._handleLoadError("Error initializing conversations", ii), this._isInitializing = !1
                }
              } else UD.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ii) {
            if (this._remoteConfig) try {
              this._conversationsManager = ii(this._remoteConfig, this._instance), this._loadFailed = !1, UD.info("Conversations loaded successfully")
            } catch (ii) {
              this._handleLoadError("Error completing conversations initialization", ii)
            } else UD.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ii, ui) {
            UD.error(ii, ui), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : UD.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !kU(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Lm(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : hU(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? jU(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == IU ? void 0 : IU.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ii, ui;
            return null !== (ii = null === (ui = this._conversationsManager) || void 0 === ui ? void 0 : ui.isVisible()) && void 0 !== ii && ii
          }
          sendMessage(ii, ui, Ui) {
            var ei = this;
            return MU((function*() {
              return ei._conversationsManager ? ei._conversationsManager.sendMessage(ii, ui, Ui) : (UD.warn(eD), null)
            }))()
          }
          getMessages(ii, ui) {
            var Ui = this;
            return MU((function*() {
              return Ui._conversationsManager ? Ui._conversationsManager.getMessages(ii, ui) : (UD.warn(eD), null)
            }))()
          }
          markAsRead(ii) {
            var ui = this;
            return MU((function*() {
              return ui._conversationsManager ? ui._conversationsManager.markAsRead(ii) : (UD.warn(eD), null)
            }))()
          }
          getTickets(ii) {
            var ui = this;
            return MU((function*() {
              return ui._conversationsManager ? ui._conversationsManager.getTickets(ii) : (UD.warn(eD), null)
            }))()
          }
          requestRestoreLink(ii) {
            var ui = this;
            return MU((function*() {
              return ui._conversationsManager ? ui._conversationsManager.requestRestoreLink(ii) : (UD.warn(eD), null)
            }))()
          }
          restoreFromToken(ii) {
            var ui = this;
            return MU((function*() {
              return ui._conversationsManager ? ui._conversationsManager.restoreFromToken(ii) : (UD.warn(eD), null)
            }))()
          }
          restoreFromUrlToken() {
            var ii = this;
            return MU((function*() {
              return ii._conversationsManager ? ii._conversationsManager.restoreFromUrlToken() : (UD.warn(eD), null)
            }))()
          }
          getCurrentTicketId() {
            var ii, ui;
            return null !== (ii = null === (ui = this._conversationsManager) || void 0 === ui ? void 0 : ui.getCurrentTicketId()) && void 0 !== ii ? ii : null
          }
          getWidgetSessionId() {
            var ii, ui;
            return null !== (ii = null === (ui = this._conversationsManager) || void 0 === ui ? void 0 : ui.getWidgetSessionId()) && void 0 !== ii ? ii : null
          }
          _onIdentityChanged() {
            var ii;
            null === (ii = this._conversationsManager) || void 0 === ii || ii.setIdentity()
          }
          _onIdentityCleared() {
            var ii;
            null === (ii = this._conversationsManager) || void 0 === ii || ii.clearIdentity()
          }
        }
      },
      FD = {
        logs: class extends SD {
          constructor(ii) {
            super({
              get() {
                var ui;
                return null == ii || null === (ui = ii.config) || void 0 === ui ? void 0 : ui.logs
              },
              captureHintKey: ai,
              get remoteConfigWillArrive() {
                var ui, Ui;
                return !(null === (ui = ii._shouldDisableFlags) || void 0 === ui ? void 0 : ui.call(ii)) || !!(null === (Ui = IU._POSTHOG_REMOTE_CONFIG) || void 0 === Ui || null === (Ui = Ui[ii.config.token]) || void 0 === Ui ? void 0 : Ui.config)
              }
            }, (() => function(ii) {
              var ui;
              const Ui = {};
              if (Ui.distinctId = ii.get_distinct_id(), ii.sessionManager) {
                const {
                  sessionId: ui,
                  windowId: ei,
                  sessionStartTimestamp: Ri,
                  lastActivityTimestamp: Wi
                } = ii.sessionManager.checkAndGetSessionAndWindowId(!0);
                Ui.sessionId = ui, Ui.windowId = ei, jU(Ri) || (Ui.sessionStartTimestamp = Ri), jU(Wi) || (Ui.lastActivityTimestamp = Wi)
              }
              if ((null == IU || null === (ui = IU.location) || void 0 === ui ? void 0 : ui.href) && (Ui.currentUrl = ii.config.disable_capture_url_hashes ? PR(IU.location.href) : IU.location.href), ii.featureFlags) {
                const ui = ii.featureFlags.getFlags();
                ui && ui.length > 0 && (Ui.activeFeatureFlags = ui)
              }
              return Ui
            }(ii))), this._instance = ii, this.name = OS, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ii = om("[logs]"),
              ui = null == IU ? void 0 : IU.__PosthogExtensions__;
            if (!ui) return void ii.error("PostHog Extensions not found.");
            const Ui = ui.loadExternalDependency;
            if (Ui) return ii => {
              Ui(this._instance, "logs", (Ui => {
                const ei = ui.logs;
                ii(Ui, (null == ei ? void 0 : ei.initializeLogs) ? {
                  initialize: ii => ei.initializeLogs(ii),
                  replay(ii, ui) {
                    var Ui;
                    return null === (Ui = ei.replayConsoleBuffer) || void 0 === Ui ? void 0 : Ui.call(ei, ii, ui)
                  }
                } : void 0)
              }))
            };
            ii.error(xu)
          }
        }
      },
      xD = {
        metrics: class {
          constructor(ii) {
            this._instance = ii, this._logger = om("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ii;
            if (this._disposed) return;
            const ui = !!(null === (ii = this._instance.config.metrics) || void 0 === ii ? void 0 : ii.network);
            ui && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ii => {
              let ui = !0;
              const Ui = () => ui ? (ii => {
                  var ui;
                  const Ui = null === (ui = ii.config.metrics) || void 0 === ui ? void 0 : ui.network;
                  return !0 === Ui ? {} : Ui || void 0
                })(ii) : void 0,
                ei = dD(ii, Ui),
                Ri = sD(ii, Ui);
              return () => {
                ui = !1, ei(), Ri()
              }
            })(this._instance) : !ui && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ii;
            const ui = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.config) || void 0 === ii ? void 0 : ii.metrics;
            var Ui;
            return this._core && this._resolvedFrom === ui || (null === (Ui = this._core) || void 0 === Ui || Ui.reset(), this._resolvedFrom = ui, this._core = new ym(this._createHost(), function(ii) {
              var ui, Ui, ei, Ri, Wi;
              const mi = null == ii ? void 0 : ii.resourceAttributes;
              return {
                serviceName: null !== (ui = null == mi ? void 0 : mi["service.name"]) && void 0 !== ui ? ui : null == ii ? void 0 : ii.serviceName,
                serviceVersion: null !== (Ui = null == mi ? void 0 : mi["service.version"]) && void 0 !== Ui ? Ui : null == ii ? void 0 : ii.serviceVersion,
                environment: null !== (ei = null == mi ? void 0 : mi["deployment.environment"]) && void 0 !== ei ? ei : null == ii ? void 0 : ii.environment,
                resourceAttributes: mi,
                beforeSend: null == ii ? void 0 : ii.beforeSend,
                flushIntervalMs: null !== (Ri = null == ii ? void 0 : ii.flushIntervalMs) && void 0 !== Ri ? Ri : 1e4,
                maxSeriesPerFlush: null !== (Wi = null == ii ? void 0 : ii.maxSeriesPerFlush) && void 0 !== Wi ? Wi : 1e3
              }
            }(ui), this._logger)), this._core
          }
          count(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Ui = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ii, ui, Ui)
          }
          gauge(ii, ui, Ui) {
            this._getCore().gauge(ii, ui, Ui)
          }
          histogram(ii, ui, Ui) {
            this._getCore().histogram(ii, ui, Ui)
          }
          flush(ii) {
            if (!this._core) return Promise.resolve();
            if (ii) {
              const ui = this._core.drainWindow();
              return ui && this._sendMetricsBatch(ui, ii), Promise.resolve()
            }
            return this._core.flush().catch((ii => this._logger.error("PostHog metrics flush failed:", ii)))
          }
          reset() {
            var ii;
            null === (ii = this._core) || void 0 === ii || ii.reset()
          }
          dispose() {
            var ii, ui;
            this._disposed = !0, null === (ii = this._stopNetworkMetrics) || void 0 === ii || ii.call(this), this._stopNetworkMetrics = void 0, null === (ui = this._core) || void 0 === ui || ui.reset()
          }
          _createHost() {
            const ii = this._instance,
              ui = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ii.is_capturing()
              },
              _sendMetricsBatch: ii => ui._sendMetricsBatch(ii),
              getLibraryId: () => Wi.LIB_NAME,
              getLibraryVersion: () => Wi.LIB_VERSION
            }
          }
          _sendMetricsBatch(ii, ui) {
            return new Promise((Ui => {
              let ei = !1;
              const Ri = ii => {
                  ei || (ei = !0, clearTimeout(Wi), Ui(ii))
                },
                Wi = setTimeout((() => Ri({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(sR(sR({
                method: "POST",
                url: this._metricsUrl(),
                data: ii,
                compression: "best-available",
                batchKey: "metrics"
              }, ui && {
                transport: ui
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ii) {
                  const ui = ii.statusCode;
                  if (ui >= 200 && 300 > ui) Ri({
                    kind: "ok"
                  });
                  else if (413 === ui) Ri({
                    kind: "too-large"
                  });
                  else if (0 !== ui && 408 !== ui && 429 !== ui && 500 > ui) Ri({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${ui}`)
                  });
                  else {
                    var Ui;
                    Ri({
                      kind: "retry-later",
                      error: null !== (Ui = ii.error) && void 0 !== Ui ? Ui : new Error(`metrics request failed with status ${ui}`)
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
      aD = {
        webMCP: class {
          constructor(ii) {
            this._instance = ii, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ii = null == uU ? void 0 : uU.modelContext;
            if (!ii || !tU(ii.registerTool)) return;
            const ui = OD.get(ii);
            if (ui) return ui.instances.add(this._instance), void(this._isPatched = !0);
            const Ui = {
                instances: new Set([this._instance])
              },
              ei = ii.registerTool,
              Ri = this;
            RP(ii, "registerTool", (ii => {
              const ui = ii;
              return function(ii) {
                let ei = ii;
                for (var Wi = arguments.length, mi = new Array(Wi > 1 ? Wi - 1 : 0), li = 1; li < Wi; li++) mi[li - 1] = arguments[li];
                try {
                  ei = Ri._wrapTool(ii, Ui)
                } catch (Ui) {
                  return ui.call(this, ii, ...mi)
                }
                return ui.call(this, ei, ...mi)
              }
            })), ii.registerTool !== ei && (OD.set(ii, Ui), this._isPatched = !0)
          }
          _wrapTool(ii, ui) {
            if (!ii || !tU(ii.execute)) return ii;
            const Ui = ii.execute,
              ei = this,
              {
                tool: Ri,
                injected: Wi
              } = function(ii, ui) {
                const Ui = {
                    intent: !1,
                    model: !1
                  },
                  ei = ii.inputSchema;
                if (! function(ii) {
                    return !!hU(ii) || TU(ii) && Object.keys(ii).every((ii => tD.has(ii) || ii.startsWith("x-"))) && !0 !== ii.additionalProperties && !TU(ii.additionalProperties) && (!ii.type || "object" === ii.type) && (!ii.properties || TU(ii.properties)) && (!ii.required || OU(ii.required))
                  }(ei)) return {
                  tool: gD(ii),
                  injected: Ui
                };
                const Ri = (null == ei ? void 0 : ei.properties) || {},
                  Wi = ii => hD(Ri, ii) || OU(null == ei ? void 0 : ei.required) && ei.required.includes(ii);
                if (Ui.intent = ui.intent && !Wi("context"), Ui.model = ui.model && !Wi("llm_model"), !Ui.intent && !Ui.model) return {
                  tool: gD(ii),
                  injected: Ui
                };
                const mi = sR({}, Ri),
                  li = OU(null == ei ? void 0 : ei.required) ? [...ei.required] : [];
                return Ui.intent && (mi.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, li.includes("context") || li.push("context")), Ui.model && (mi.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, li.includes("llm_model") || li.push("llm_model")), {
                  tool: gD(ii, sR(sR({}, ei), {}, {
                    type: (null == ei ? void 0 : ei.type) || "object",
                    properties: mi,
                    required: li
                  })),
                  injected: Ui
                }
              }(ii, function(ii) {
                const ui = {
                  intent: !1,
                  model: !1
                };
                for (const Ui of ii.instances) {
                  const ii = qD(Ui.config.capture_webmcp);
                  ui.intent || (ui.intent = !0 === (null == ii ? void 0 : ii.intent)), ui.model || (ui.model = !0 === (null == ii ? void 0 : ii.model))
                }
                return ui
              }(ui));
            return Object.defineProperty(Ri, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var mi = arguments.length, li = new Array(mi), Gi = 0; Gi < mi; Gi++) li[Gi] = arguments[Gi];
                const Ii = new Date,
                  vi = function(ii, ui) {
                    if (!TU(ii)) return {};
                    try {
                      const Ui = ui.intent ? rD(ii.context, 2048, !0) : void 0,
                        ei = ui.model ? rD(ii.llm_model, 256) : void 0;
                      return sR(sR({}, Ui && "{}" !== Ui ? {
                        intent: Ui
                      } : {}), ei && "unknown" !== ei.toLowerCase() ? {
                        model: ei
                      } : {})
                    } catch (ii) {
                      return {}
                    }
                  }(li[0], Wi),
                  Si = function(ii, ui) {
                    const Ui = ii[0];
                    if (!TU(Ui)) return ii;
                    try {
                      const ei = ui.intent && hD(Ui, "context"),
                        Ri = ui.model && hD(Ui, "llm_model");
                      if (!ei && !Ri) return ii;
                      const Wi = sR({}, Ui);
                      return ei && delete Wi.context, Ri && delete Wi.llm_model, [Wi, ...ii.slice(1)]
                    } catch (ui) {
                      return ii
                    }
                  }(li, Wi);
                let Pi;
                try {
                  Pi = Ui.apply(this === Ri ? ii : this, Si)
                } catch (ii) {
                  throw ei._captureToolCall(ui, Ri, Ii, !0, vi), ii
                }
                return (Di = Pi) && "function" == typeof Di.then ? Promise.resolve(Pi).then((ii => (ei._captureToolCall(ui, Ri, Ii, kD(ii), vi), ii)), (ii => {
                  throw ei._captureToolCall(ui, Ri, Ii, !0, vi), ii
                })) : (ei._captureToolCall(ui, Ri, Ii, kD(Pi), vi), Pi);
                var Di
              }
            }), Ri
          }
          _captureToolCall(ii, ui, Ui, ei, Ri) {
            const Wi = Date.now() - Ui.getTime();
            for (const mi of ii.instances) {
              const li = qD(mi.config.capture_webmcp);
              if (li) try {
                mi.capture("$mcp_tool_call", sR(sR({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: ui.name,
                  $mcp_resource_name: ui.name,
                  $mcp_tool_description: ui.description,
                  $mcp_server_name: null == UU ? void 0 : UU.hostname,
                  $mcp_duration_ms: Wi,
                  $mcp_is_error: ei
                }, li.intent && Ri.intent ? {
                  $mcp_intent: Ri.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), li.model && Ri.model ? {
                  $mcp_llm_model: Ri.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Ui
                })
              } catch (ii) {
                continue
              }
            }
          }
        }
      };
    bS.__defaultExtensionClasses = sR({}, sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR({}, jD), nD), VD), HD), ED), fD), yD), ND), KD), cD), oD), FD), xD), aD));
    const AD = function() {
      Wi.SDK_DIST_CHANNEL = "npm";
      const ii = hS[oS] = new bS;
      return function() {
        function ii() {
          ii.done || (ii.done = !0, cv = !1, xm(hS, (function(ii) {
            ii._dom_loaded()
          })))
        }(null == uU ? void 0 : uU.addEventListener) ? "complete" === uU.readyState ? ii() : pm(uU, "DOMContentLoaded", ii, {
          capture: !1
        }): Lu && cm.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ii
    }()
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);