export const id = 41;
export const ids = [41];
export const modules = {
  11301: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BaseExtension: () => wi,
      BaseInstrumentation: () => ii,
      BaseTransport: () => wA,
      CSPInstrumentation: () => ba,
      ConsoleInstrumentation: () => di,
      ConsoleTransport: () => XA,
      EVENT_CLICK: () => Yw,
      EVENT_NAVIGATION: () => qw,
      EVENT_ROUTE_CHANGE: () => Nw,
      EVENT_SESSION_EXTEND: () => Hw,
      EVENT_SESSION_RESUME: () => Lw,
      EVENT_SESSION_START: () => Iw,
      EVENT_VIEW_CHANGED: () => gw,
      ErrorsInstrumentation: () => ei,
      FetchTransport: () => LA,
      InternalLoggerLevel: () => mw,
      LogLevel: () => qi,
      MAX_SESSION_PERSISTENCE_TIME: () => rK,
      NavigationInstrumentation: () => Sa,
      Observable: () => Yi,
      PerformanceInstrumentation: () => lp,
      PersistentSessionsManager: () => ow,
      SESSION_EXPIRATION_TIME: () => AK,
      SESSION_INACTIVITY_TIME: () => XK,
      STORAGE_KEY: () => aK,
      SessionInstrumentation: () => Ai,
      TransportItemType: () => iA,
      UserActionInstrumentation: () => Na,
      UserActionState: () => Pa,
      VERSION: () => ai,
      ViewInstrumentation: () => Fi,
      VolatileSessionsManager: () => Fw,
      WebVitalsInstrumentation: () => ep,
      allLogLevels: () => Ii,
      browserMeta: () => la,
      buildStackFrame: () => Xi,
      captureMetas: () => ZA,
      createInternalLogger: () => CA,
      createPromiseBuffer: () => RA,
      createSession: () => Ba,
      deepEqual: () => uw,
      defaultEventDomain: () => pK,
      defaultExceptionType: () => bi,
      defaultGlobalObjectKey: () => DA,
      defaultInternalLoggerLevel: () => Gw,
      defaultLogLevel: () => gi,
      faro: () => tK,
      genShortID: () => Pw,
      getCurrentTimestamp: () => jw,
      getDataFromSafariExtensions: () => ji,
      getIgnoreUrls: () => GK,
      getInternalFaroFromGlobalObject: () => vK,
      getStackFramesFromError: () => Ri,
      getTransportBody: () => AA,
      getUrlFromResource: () => kK,
      getWebInstrumentations: () => ma,
      globalObject: () => WK,
      initializeFaro: () => wX,
      internalGlobalObjectKey: () => UK,
      isArray: () => CK,
      isBoolean: () => HK,
      isDomError: () => FK,
      isDomException: () => ZK,
      isElement: () => yK,
      isElementDefined: () => xK,
      isEmpty: () => TK,
      isError: () => eK,
      isErrorDefined: () => fK,
      isErrorEvent: () => oK,
      isEvent: () => dK,
      isEventDefined: () => OK,
      isFunction: () => bK,
      isInstanceOf: () => uK,
      isInt: () => LK,
      isInternalFaroOnGlobalObject: () => jK,
      isMap: () => SK,
      isMapDefined: () => zK,
      isNull: () => qK,
      isNumber: () => IK,
      isObject: () => NK,
      isPrimitive: () => MK,
      isRegExp: () => DK,
      isString: () => gK,
      isSymbol: () => hK,
      isSyntheticEvent: () => mK,
      isThenable: () => JK,
      isToString: () => PK,
      isTypeof: () => cK,
      isUndefined: () => YK,
      makeCoreConfig: () => OA,
      noop: () => Sw,
      osMeta: () => na,
      parseStacktrace: () => ci,
      sdkMeta: () => KA,
      setInternalFaroOnGlobalObject: () => sK,
      transportItemTypeToBodyKey: () => pA,
      unknownString: () => oi,
      userActionDataAttribute: () => np,
      userActionTimeoutDataAttribute: () => Bp
    });
    const pK = "browser",
      aK = "com.grafana.faro.session",
      AK = 144e5,
      XK = 9e5,
      VK = 1e3,
      rK = XK,
      QK = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: rK
      };
    const WK = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof iK.g ? iK.g : "undefined" !== typeof self ? self : void 0;
    const UK = "_faroInternal";

    function vK() {
      return WK[UK]
    }

    function sK(KK) {
      KK.config.isolate ? KK.internalLogger.debug("Skipping registering internal Faro instance on global object") : (KK.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(WK, UK, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: KK
      }))
    }

    function jK() {
      return UK in WK
    }
    let tK = {
      api: {
        pushLog: () => {},
        pushError: () => {},
        changeStacktraceParser: () => {},
        getStacktraceParser: () => {},
        pushMeasurement: () => {},
        pushTraces: () => {},
        getOTEL: () => {},
        getTraceContext: () => {},
        initOTEL: () => {},
        isOTELInitialized: () => !1,
        setUser: () => {},
        resetUser: () => {},
        setSession: () => {},
        resetSession: () => {},
        getSession: () => {},
        setView: () => {},
        getView: () => {},
        setPage: () => {},
        getPage: () => {},
        pushEvent: () => {},
        startUserAction: () => {},
        getActiveUserAction: () => {}
      }
    };

    function RK(KK, wK, iK, pK, aK, AK, XK) {
      return wK.debug("Initializing Faro"), tK = {
          api: AK,
          config: iK,
          instrumentations: XK,
          internalLogger: wK,
          metas: pK,
          pause: aK.pause,
          transports: aK,
          unpatchedConsole: KK,
          unpause: aK.unpause
        }, sK(tK),
        function(KK) {
          if (KK.config.preventGlobalExposure) KK.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (KK.internalLogger.debug(`Registering public faro reference in the global scope using "${KK.config.globalObjectKey}" key`), KK.config.globalObjectKey in WK) return void KK.internalLogger.warn(`Skipping global registration due to key "${KK.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(WK, KK.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: KK
            })
          }
        }(tK), tK
    }

    function cK(KK, wK) {
      return typeof KK === wK
    }

    function PK(KK, wK) {
      return Object.prototype.toString.call(KK) === `[object ${wK}]`
    }

    function uK(KK, wK) {
      try {
        return KK instanceof wK
      } catch (iK) {
        return !1
      }
    }
    const YK = KK => cK(KK, "undefined"),
      qK = KK => cK(KK, "null"),
      gK = KK => cK(KK, "string"),
      IK = KK => cK(KK, "number") && !isNaN(KK) || cK(KK, "bigint"),
      LK = KK => IK(KK) && Number.isInteger(KK),
      HK = KK => cK(KK, "boolean"),
      hK = KK => cK(KK, "symbol"),
      NK = KK => !qK(KK) && cK(KK, "object"),
      bK = KK => cK(KK, "function"),
      CK = KK => PK(KK, "Array"),
      DK = KK => PK(KK, "RegExp"),
      JK = KK => bK(null === KK || void 0 === KK ? void 0 : KK.then),
      MK = KK => !NK(KK) && !bK(KK),
      OK = "undefined" !== typeof Event,
      dK = KK => OK && uK(KK, Event),
      fK = "undefined" !== typeof Error,
      eK = KK => fK && uK(KK, Error),
      oK = KK => PK(KK, "ErrorEvent"),
      FK = KK => PK(KK, "DOMError"),
      ZK = KK => PK(KK, "DOMException"),
      xK = "undefined" !== typeof Element,
      yK = KK => xK && uK(KK, Element),
      zK = "undefined" !== typeof Map,
      SK = KK => zK && uK(KK, Map),
      mK = KK => NK(KK) && "nativeEvent" in KK && "preventDefault" in KK && "stopPropagation" in KK;

    function TK(KK) {
      return null == KK || (CK(KK) || gK(KK) ? 0 === KK.length : !!NK(KK) && 0 === Object.keys(KK).length)
    }

    function GK() {
      return tK.transports.transports.flatMap((KK => KK.getIgnoreUrls()))
    }

    function EK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return GK().some((wK => KK && null != KK.match(wK)))
    }

    function kK(KK) {
      return gK(KK) ? KK : KK instanceof URL ? KK.href : !TK(KK) && bK(null === KK || void 0 === KK ? void 0 : KK.toString) ? KK.toString() : void 0
    }
    const lK = "sessionStorage",
      nK = "localStorage";

    function BK(KK) {
      try {
        let wK;
        wK = window[KK];
        const iK = "__faro_storage_test__";
        return wK.setItem(iK, iK), wK.removeItem(iK), !0
      } catch (iK) {
        var wK;
        return null === (wK = tK.internalLogger) || void 0 === wK || wK.info(`Web storage of type ${KK} is not available. Reason: ${iK}`), !1
      }
    }

    function Kw(KK, wK) {
      return Aw(wK) ? window[wK].getItem(KK) : null
    }

    function ww(KK, wK, iK) {
      if (Aw(iK)) try {
        window[iK].setItem(KK, wK)
      } catch (pK) {}
    }

    function iw(KK, wK) {
      Aw(wK) && window[wK].removeItem(KK)
    }
    const pw = BK(nK),
      aw = BK(lK);

    function Aw(KK) {
      return KK === nK ? pw : KK === lK && aw
    }

    function Xw(KK) {
      return Xw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
        return typeof KK
      } : function(KK) {
        return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
      }, Xw(KK)
    }

    function Vw(KK) {
      var wK = function(KK, wK) {
        if ("object" != Xw(KK) || !KK) return KK;
        var iK = KK[Symbol.toPrimitive];
        if (void 0 !== iK) {
          var pK = iK.call(KK, wK || "default");
          if ("object" != Xw(pK)) return pK;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wK ? String : Number)(KK)
      }(KK, "string");
      return "symbol" == Xw(wK) ? wK : wK + ""
    }

    function rw(KK, wK, iK) {
      return (wK = Vw(wK)) in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }

    function Qw(KK, wK) {
      var iK = Object.keys(KK);
      if (Object.getOwnPropertySymbols) {
        var pK = Object.getOwnPropertySymbols(KK);
        wK && (pK = pK.filter((function(wK) {
          return Object.getOwnPropertyDescriptor(KK, wK).enumerable
        }))), iK.push.apply(iK, pK)
      }
      return iK
    }

    function Ww(KK) {
      for (var wK = 1; wK < arguments.length; wK++) {
        var iK = null != arguments[wK] ? arguments[wK] : {};
        wK % 2 ? Qw(Object(iK), !0).forEach((function(wK) {
          rw(KK, wK, iK[wK])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(iK)) : Qw(Object(iK)).forEach((function(wK) {
          Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(iK, wK))
        }))
      }
      return KK
    }

    function Uw() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tK;
      var wK, iK, pK;
      const aK = KK.config.sessionTracking,
        AK = null !== (wK = null !== (iK = null === aK || void 0 === aK || null === (pK = aK.sampler) || void 0 === pK ? void 0 : pK.call(aK, {
          metas: KK.metas.value
        })) && void 0 !== iK ? iK : null === aK || void 0 === aK ? void 0 : aK.samplingRate) && void 0 !== wK ? wK : 1,
        XK = "number" === typeof AK ? function(KK) {
          return Math.min(1, Math.max(0, KK))
        }(AK) : 0;
      if (!(XK > 0)) return !1;
      if (1 === XK) return !0;
      try {
        const KK = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === KK || void 0 === KK ? void 0 : KK.getRandomValues)) {
          const wK = new Uint32Array(1);
          return KK.getRandomValues(wK), wK[0] / Math.pow(2, 32) < XK
        }
      } catch (VK) {}
      return Math.random() < XK
    }

    function vw() {
      return Date.now()
    }

    function sw() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function jw() {
      return (new Date).toISOString()
    }

    function tw(KK) {
      return new Date(KK).toISOString()
    }
    const Rw = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Pw() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const wK = new Uint32Array(KK),
        iK = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === iK || void 0 === iK ? void 0 : iK.getRandomValues) iK.getRandomValues(wK);
      else
        for (let aK = 0; aK < KK; aK++) wK[aK] = Math.floor(4294967296 * Math.random());
      let pK = "";
      for (let aK = 0; aK < KK; aK++) pK += Rw[wK[aK] % 59];
      return pK
    }

    function uw(KK, wK) {
      if (KK === wK) return !0;
      if (cK(KK, "number") && isNaN(KK)) return cK(wK, "number") && isNaN(wK);
      const iK = CK(KK),
        pK = CK(wK);
      if (iK !== pK) return !1;
      if (iK && pK) {
        const iK = KK.length;
        if (iK !== wK.length) return !1;
        for (let pK = iK; 0 !== pK--;)
          if (!uw(KK[pK], wK[pK])) return !1;
        return !0
      }
      const aK = NK(KK),
        AK = NK(wK);
      if (aK !== AK) return !1;
      if (KK && wK && aK && AK) {
        const iK = Object.keys(KK),
          pK = Object.keys(wK);
        if (iK.length !== pK.length) return !1;
        for (let KK of iK)
          if (!pK.includes(KK)) return !1;
        for (let aK of iK)
          if (!uw(KK[aK], wK[aK])) return !1;
        return !0
      }
      return !1
    }
    const Yw = "click",
      qw = "navigation",
      gw = "view_changed",
      Iw = "session_start",
      Lw = "session_resume",
      Hw = "session_extend",
      hw = "service_name_override",
      Nw = "route_change";

    function bw() {
      let {
        sessionId: KK,
        started: wK,
        lastActivity: iK,
        isSampled: pK = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, aK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tK;
      var AK;
      const XK = vw(),
        VK = null === (AK = aK.config) || void 0 === AK || null === (AK = AK.sessionTracking) || void 0 === AK ? void 0 : AK.generateSessionId;
      return null == KK && (KK = "function" === typeof VK ? VK() : Pw()), {
        sessionId: KK,
        lastActivity: null !== iK && void 0 !== iK ? iK : XK,
        started: null !== wK && void 0 !== wK ? wK : XK,
        isSampled: pK
      }
    }

    function Cw(KK) {
      if (null == KK) return !1;
      const wK = vw();
      return wK - KK.started < 144e5 && wK - KK.lastActivity < XK
    }

    function Dw(KK) {
      let {
        fetchUserSession: wK,
        storeUserSession: iK,
        adoptSession: pK,
        updateInterval: aK = 0
      } = KK, VK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tK, rK = 0;
      return function() {
        let {
          forceSessionExtend: KK = !1,
          refreshActivity: QK = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var WK, UK;
        if (!wK || !iK) return;
        const vK = vw();
        if (!KK && vK < rK && rK - vK <= aK) return;
        const sK = VK.config.sessionTracking,
          jK = null === sK || void 0 === sK ? void 0 : sK.persistent;
        if (jK && !pw || !jK && !aw) return;
        const tK = wK();
        if (rK = Math.min(vK + aK, (null !== (WK = null === tK || void 0 === tK ? void 0 : tK.started) && void 0 !== WK ? WK : vK) + AK, (null !== (UK = null === tK || void 0 === tK ? void 0 : tK.lastActivity) && void 0 !== UK ? UK : vK) + XK), !1 === KK && Cw(tK)) {
          var RK;
          QK && iK(Ww(Ww({}, tK), {}, {
            lastActivity: vK
          }));
          const KK = null === (RK = VK.metas.value.session) || void 0 === RK ? void 0 : RK.id;
          null != pK && null != tK.sessionMeta && tK.sessionId !== KK && pK(tK.sessionMeta)
        } else {
          var cK, PK, uK;
          let KK = Mw(bw({
            isSampled: Uw(VK)
          }, VK), tK, VK);
          rK = vK + aK, iK(KK), null === (cK = VK.api) || void 0 === cK || cK.setSession(KK.sessionMeta), null === sK || void 0 === sK || null === (PK = sK.onSessionChange) || void 0 === PK || PK.call(sK, null !== (uK = null === tK || void 0 === tK ? void 0 : tK.sessionMeta) && void 0 !== uK ? uK : null, KK.sessionMeta)
        }
      }
    }

    function Jw(KK) {
      let wK, {
          fetchUserSession: iK,
          storeUserSession: pK,
          updateInterval: aK = 0
        } = KK,
        AK = 0;
      return KK => {
        const XK = vw();
        if (KK === wK && XK < AK && AK - XK <= aK) return;
        wK = KK, AK = XK + aK;
        const VK = iK();
        (null === VK || void 0 === VK ? void 0 : VK.sessionId) === KK && Cw(VK) && pK(Ww(Ww({}, VK), {}, {
          lastActivity: XK
        }))
      }
    }

    function Mw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tK;
      var pK, aK, AK, XK, VK, rK;
      const QK = Ww(Ww({}, KK), {}, {
          sessionMeta: {
            id: KK.sessionId,
            attributes: dw(Ww(Ww(Ww({}, null === (pK = iK.config.sessionTracking) || void 0 === pK || null === (pK = pK.session) || void 0 === pK ? void 0 : pK.attributes), null !== (aK = null === (AK = iK.metas.value.session) || void 0 === AK ? void 0 : AK.attributes) && void 0 !== aK ? aK : {}), {}, {
              isSampled: KK.isSampled.toString()
            }))
          }
        }),
        WK = null !== (XK = null === (VK = iK.metas.value.session) || void 0 === VK ? void 0 : VK.overrides) && void 0 !== XK ? XK : null === wK || void 0 === wK || null === (rK = wK.sessionMeta) || void 0 === rK ? void 0 : rK.overrides;
      TK(WK) || (QK.sessionMeta.overrides = WK);
      const UK = null === wK || void 0 === wK ? void 0 : wK.sessionId;
      return null != UK && (QK.sessionMeta.attributes.previousSession = UK), QK
    }

    function Ow(KK) {
      let {
        fetchUserSession: wK,
        storeUserSession: iK
      } = KK, pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tK, aK = !1;
      return function(KK) {
        if (aK) return;
        const AK = KK.session,
          XK = wK();
        let VK = null === AK || void 0 === AK ? void 0 : AK.id;
        const rK = null === AK || void 0 === AK ? void 0 : AK.attributes,
          QK = null === AK || void 0 === AK ? void 0 : AK.overrides,
          WK = null === XK || void 0 === XK ? void 0 : XK.sessionMeta,
          UK = null === WK || void 0 === WK ? void 0 : WK.overrides,
          vK = !!QK && !uw(QK, UK),
          sK = !!rK && !uw(rK, null === WK || void 0 === WK ? void 0 : WK.attributes);
        if (AK && VK !== (null === XK || void 0 === XK ? void 0 : XK.sessionId) || sK || vK) {
          var jK, tK;
          const KK = null != XK && VK === XK.sessionId,
            wK = Mw(KK ? XK : bw({
              sessionId: VK,
              isSampled: Uw(pK)
            }, pK), XK, pK),
            AK = null === XK || void 0 === XK || null === (jK = XK.sessionMeta) || void 0 === jK || null === (jK = jK.attributes) || void 0 === jK ? void 0 : jK.previousSession;
          KK && null != AK && AK !== wK.sessionId && (wK.sessionMeta.attributes.previousSession = AK), (null === (tK = wK.sessionMeta.attributes) || void 0 === tK ? void 0 : tK.previousSession) === wK.sessionId && delete wK.sessionMeta.attributes.previousSession, iK(wK),
            function(KK, wK) {
              let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var aK, AK, XK;
              if (!wK) return;
              const VK = iK.serviceName,
                rK = null !== (aK = null !== (AK = pK.serviceName) && void 0 !== AK ? AK : null === (XK = KK.metas.value.app) || void 0 === XK ? void 0 : XK.name) && void 0 !== aK ? aK : "";
              VK && VK !== rK && KK.api.pushEvent(hw, {
                serviceName: VK,
                previousServiceName: rK
              })
            }(pK, vK, QK, UK), aK = !0;
          try {
            pK.api.setSession(wK.sessionMeta)
          } finally {
            aK = !1
          }
        }
      }
    }

    function dw(KK) {
      const wK = {};
      for (const iK of Object.keys(KK)) {
        const pK = KK[iK];
        void 0 !== pK && (wK[iK] = pK)
      }
      return wK
    }

    function fw() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== KK && void 0 !== KK ? KK : {}, function() {
        const KK = new WeakSet;
        return function(wK, iK) {
          if (NK(iK) && null !== iK) {
            if (KK.has(iK)) return null;
            KK.add(iK)
          }
          return iK
        }
      }())
    }

    function ew() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const wK = {};
      for (const [iK, pK] of Object.entries(KK)) wK[iK] = NK(pK) && null !== pK ? fw(pK) : String(pK);
      return wK
    }
    var ow = class KK {
      constructor() {
        var wK = this;
        let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tK;
        this.context = iK, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = KK => {
          this.adopting = !0;
          try {
            var wK;
            null === (wK = this.context.api) || void 0 === wK || wK.setSession(KK)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: KK = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return wK.updateUserSession({
            refreshActivity: KK
          })
        }, this.recordActivity = Jw({
          fetchUserSession: KK.fetchUserSession,
          storeUserSession: KK.storeUserSession,
          updateInterval: VK
        }), this.updateUserSession = Dw({
          fetchUserSession: KK.fetchUserSession,
          storeUserSession: KK.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: VK
        }, iK), this.init()
      }
      static removeUserSession() {
        iw(aK, KK.storageTypeLocal)
      }
      static storeUserSession(wK) {
        ww(aK, fw(wK), KK.storageTypeLocal)
      }
      static fetchUserSession() {
        const wK = Kw(aK, KK.storageTypeLocal);
        return wK ? JSON.parse(wK) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var KK;
            this.updateSession({
              refreshActivity: !1
            });
            const wK = null === (KK = this.context.api) || void 0 === KK || null === (KK = KK.getSession()) || void 0 === KK ? void 0 : KK.id;
            wK && this.recordActivity(wK)
          }
        })), this.context.metas.addListener(Ow({
          fetchUserSession: KK.fetchUserSession,
          storeUserSession: KK.storeUserSession
        }, this.context))
      }
    };
    ow.storageTypeLocal = nK;
    var Fw = class KK {
      constructor() {
        var wK = this;
        let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tK;
        this.context = iK, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: KK = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return wK.updateUserSession({
            refreshActivity: KK
          })
        }, this.recordActivity = Jw({
          fetchUserSession: KK.fetchUserSession,
          storeUserSession: KK.storeUserSession,
          updateInterval: VK
        }), this.updateUserSession = Dw({
          fetchUserSession: KK.fetchUserSession,
          storeUserSession: KK.storeUserSession,
          updateInterval: VK
        }, iK), this.init()
      }
      static removeUserSession() {
        iw(aK, KK.storageTypeSession)
      }
      static storeUserSession(wK) {
        ww(aK, fw(wK), KK.storageTypeSession)
      }
      static fetchUserSession() {
        const wK = Kw(aK, KK.storageTypeSession);
        return wK ? JSON.parse(wK) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var KK;
            this.updateSession({
              refreshActivity: !1
            });
            const wK = null === (KK = this.context.api) || void 0 === KK || null === (KK = KK.getSession()) || void 0 === KK ? void 0 : KK.id;
            wK && this.recordActivity(wK)
          }
        })), this.context.metas.addListener(Ow({
          fetchUserSession: KK.fetchUserSession,
          storeUserSession: KK.storeUserSession
        }, this.context))
      }
    };
    Fw.storageTypeSession = lK;
    const Zw = new WeakMap;

    function xw(KK) {
      let wK = Zw.get(KK);
      if (!wK) {
        let iK = [],
          pK = [];
        wK = {
          addSessionUpdateListener: KK => {
            iK.push(KK)
          },
          removeSessionUpdateListener: KK => {
            iK = iK.filter((wK => wK !== KK))
          },
          notifySessionUpdate: KK => {
            iK.forEach((wK => wK(KK)))
          },
          shouldCapture: () => pK.every((KK => KK())),
          addCaptureFilter: KK => {
            pK.push(KK)
          },
          removeCaptureFilter: KK => {
            pK = pK.filter((wK => wK !== KK))
          }
        }, Zw.set(KK, wK)
      }
      return wK
    }
    var yw = class {
      constructor(KK, wK, iK) {
        this.metas = KK, this.transports = wK, this.onActivate = iK, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = KK => {
          var wK, iK, pK;
          const aK = this.pending;
          var AK, XK;
          if ("overrides" === KK.type) return void(this.pending = {
            reset: null !== (AK = null === aK || void 0 === aK ? void 0 : aK.reset) && void 0 !== AK && AK,
            inheritOverrides: null === (XK = null === aK || void 0 === aK ? void 0 : aK.inheritOverrides) || void 0 === XK || XK,
            session: Ww(Ww({}, null === aK || void 0 === aK ? void 0 : aK.session), {}, {
              overrides: Ww(Ww({}, null === aK || void 0 === aK ? void 0 : aK.session.overrides), KK.overrides)
            })
          });
          const VK = KK.session,
            rK = TK(VK) || null != VK && "id" in VK && !VK.id,
            QK = null !== (wK = null === VK || void 0 === VK ? void 0 : VK.overrides) && void 0 !== wK ? wK : null === aK || void 0 === aK ? void 0 : aK.session.overrides;
          this.pending = {
            reset: rK || !(null === VK || void 0 === VK ? void 0 : VK.id) && null !== (iK = null === aK || void 0 === aK ? void 0 : aK.reset) && void 0 !== iK && iK,
            inheritOverrides: !(!KK.overrides && void 0 !== (null === VK || void 0 === VK ? void 0 : VK.overrides)) && (null === (pK = null === aK || void 0 === aK ? void 0 : aK.inheritOverrides) || void 0 === pK || pK),
            session: {
              id: null === VK || void 0 === VK ? void 0 : VK.id,
              attributes: (null === VK || void 0 === VK ? void 0 : VK.attributes) && Ww({}, VK.attributes),
              overrides: KK.overrides ? Ww(Ww({}, null === aK || void 0 === aK ? void 0 : aK.session.overrides), KK.overrides) : QK && Ww({}, QK)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var KK, wK;
        this.waiting = !0, xw(this.metas).addSessionUpdateListener(this.recordUpdate), xw(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (KK = (wK = this.metas).addCaptureListener) || void 0 === KK || KK.call(wK, this.activate), this.activate()
      }
      destroy() {
        var KK, wK;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), xw(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (KK = (wK = this.metas).removeCaptureListener) || void 0 === KK || KK.call(wK, this.activate), xw(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function zw(KK) {
      return (null === KK || void 0 === KK ? void 0 : KK.persistent) ? ow : Fw
    }

    function Sw() {}
    let mw = function(KK) {
      return KK[KK.OFF = 0] = "OFF", KK[KK.ERROR = 1] = "ERROR", KK[KK.WARN = 2] = "WARN", KK[KK.INFO = 3] = "INFO", KK[KK.VERBOSE = 4] = "VERBOSE", KK
    }({});
    const Tw = {
        debug: Sw,
        error: Sw,
        info: Sw,
        prefix: "Faro",
        warn: Sw
      },
      Gw = 1;

    function Ew(KK) {
      return Ew = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(KK) {
        return typeof KK
      } : function(KK) {
        return KK && "function" == typeof Symbol && KK.constructor === Symbol && KK !== Symbol.prototype ? "symbol" : typeof KK
      }, Ew(KK)
    }

    function kw(KK) {
      var wK = function(KK, wK) {
        if ("object" != Ew(KK) || !KK) return KK;
        var iK = KK[Symbol.toPrimitive];
        if (void 0 !== iK) {
          var pK = iK.call(KK, wK || "default");
          if ("object" != Ew(pK)) return pK;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wK ? String : Number)(KK)
      }(KK, "string");
      return "symbol" == Ew(wK) ? wK : wK + ""
    }

    function lw(KK, wK, iK) {
      return (wK = kw(wK)) in KK ? Object.defineProperty(KK, wK, {
        value: iK,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : KK[wK] = iK, KK
    }

    function nw(KK, wK) {
      var iK = Object.keys(KK);
      if (Object.getOwnPropertySymbols) {
        var pK = Object.getOwnPropertySymbols(KK);
        wK && (pK = pK.filter((function(wK) {
          return Object.getOwnPropertyDescriptor(KK, wK).enumerable
        }))), iK.push.apply(iK, pK)
      }
      return iK
    }

    function Bw(KK) {
      for (var wK = 1; wK < arguments.length; wK++) {
        var iK = null != arguments[wK] ? arguments[wK] : {};
        wK % 2 ? nw(Object(iK), !0).forEach((function(wK) {
          lw(KK, wK, iK[wK])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(KK, Object.getOwnPropertyDescriptors(iK)) : nw(Object(iK)).forEach((function(wK) {
          Object.defineProperty(KK, wK, Object.getOwnPropertyDescriptor(iK, wK))
        }))
      }
      return KK
    }
    const Ki = Bw({}, console);
    var wi = class {
        constructor() {
          this.unpatchedConsole = Ki, this.internalLogger = Tw, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          this.internalLogger.debug(`${this.name}\n`, ...wK)
        }
        logInfo() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          this.internalLogger.info(`${this.name}\n`, ...wK)
        }
        logWarn() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          this.internalLogger.warn(`${this.name}\n`, ...wK)
        }
        logError() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          this.internalLogger.error(`${this.name}\n`, ...wK)
        }
      },
      ii = class extends wi {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ai = "2.12.1";
    var Ai = class extends ii {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ai, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(KK) {
        var wK;
        const iK = KK.session;
        if (iK && iK.id !== (null === (wK = this.notifiedSession) || void 0 === wK ? void 0 : wK.id)) {
          var pK;
          if (this.isAdoptingSession()) return void(this.notifiedSession = iK);
          if (this.notifiedSession && this.notifiedSession.id === (null === (pK = iK.attributes) || void 0 === pK ? void 0 : pK.previousSession)) return this.api.pushEvent(Hw, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = iK);
          this.notifiedSession = iK, this.api.pushEvent(Iw, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(KK, wK, iK) {
        const pK = null === iK || void 0 === iK ? void 0 : iK.session;
        let aK, AK, XK = KK.fetchUserSession();
        if (wK.persistent && wK.maxSessionPersistenceTime && XK) {
          const KK = vw();
          XK.lastActivity < KK - wK.maxSessionPersistenceTime && (ow.removeUserSession(), XK = null)
        }
        const VK = Cw(XK);
        if ((null === iK || void 0 === iK ? void 0 : iK.reset) || !VK || (null === pK || void 0 === pK ? void 0 : pK.id) && pK.id !== (null === XK || void 0 === XK ? void 0 : XK.sessionId)) {
          var rK, QK, WK, UK, vK, sK;
          AK = bw({
            sessionId: (null === iK || void 0 === iK ? void 0 : iK.reset) ? void 0 : null !== (rK = null === pK || void 0 === pK ? void 0 : pK.id) && void 0 !== rK ? rK : null === (QK = wK.session) || void 0 === QK ? void 0 : QK.id,
            isSampled: Uw(this)
          }, this);
          const KK = AK.sessionId,
            jK = iK && VK ? null === XK || void 0 === XK || null === (WK = XK.sessionMeta) || void 0 === WK ? void 0 : WK.overrides : void 0,
            tK = jK ? Ww(Ww({}, null === (UK = wK.session) || void 0 === UK ? void 0 : UK.overrides), jK) : null === (vK = wK.session) || void 0 === vK ? void 0 : vK.overrides;
          AK.sessionMeta = Ww({
            id: KK,
            attributes: Ww({
              isSampled: AK.isSampled.toString()
            }, null === (sK = wK.session) || void 0 === sK ? void 0 : sK.attributes)
          }, tK ? {
            overrides: tK
          } : {}), aK = Iw
        } else {
          var jK, tK;
          const KK = null === XK || void 0 === XK ? void 0 : XK.sessionId;
          AK = bw({
            sessionId: KK,
            isSampled: XK.isSampled || !1,
            started: null === XK || void 0 === XK ? void 0 : XK.started
          }, this);
          const iK = null === XK || void 0 === XK ? void 0 : XK.sessionMeta,
            pK = Ww(Ww({}, null === (jK = wK.session) || void 0 === jK ? void 0 : jK.overrides), null === iK || void 0 === iK ? void 0 : iK.overrides);
          AK.sessionMeta = Ww(Ww({}, wK.session), {}, {
            id: KK,
            attributes: Ww(Ww(Ww({}, null === (tK = wK.session) || void 0 === tK ? void 0 : tK.attributes), null === iK || void 0 === iK ? void 0 : iK.attributes), {}, {
              isSampled: AK.isSampled.toString()
            }),
            overrides: pK
          }), aK = Lw
        }
        var RK;
        if (pK && (AK.sessionMeta = Ww(Ww({}, AK.sessionMeta), {}, {
            attributes: Ww(Ww(Ww({}, null === (RK = AK.sessionMeta) || void 0 === RK ? void 0 : RK.attributes), pK.attributes), {}, {
              isSampled: AK.isSampled.toString()
            })
          }), pK.overrides)) {
          const KK = (null === iK || void 0 === iK ? void 0 : iK.inheritOverrides) ? Ww(Ww({}, AK.sessionMeta.overrides), pK.overrides) : pK.overrides;
          Object.keys(KK).length > 0 ? AK.sessionMeta.overrides = KK : delete AK.sessionMeta.overrides
        }
        return {
          initialSession: AK,
          lifecycleType: aK
        }
      }
      registerBeforeSendHook(KK) {
        var wK;
        this.beforeSendHook = wK => {
          var iK, pK;
          const aK = null === (iK = wK.meta.session) || void 0 === iK ? void 0 : iK.id;
          aK && !this.transports.isPaused() && KK(aK);
          const AK = null === (pK = wK.meta.session) || void 0 === pK ? void 0 : pK.attributes;
          if (AK && "true" === (null === AK || void 0 === AK ? void 0 : AK.isSampled)) {
            var XK;
            let KK = JSON.parse(JSON.stringify(wK));
            const iK = null === (XK = KK.meta.session) || void 0 === XK ? void 0 : XK.attributes;
            var VK;
            if (null === iK || void 0 === iK || delete iK.isSampled, 0 === Object.keys(null !== iK && void 0 !== iK ? iK : {}).length) null === (VK = KK.meta.session) || void 0 === VK || delete VK.attributes;
            return KK
          }
          return null
        }, null === (wK = this.transports) || void 0 === wK || wK.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var KK;
        this.logDebug("init session instrumentation");
        const wK = document.prerendering;
        var iK;
        if ((null === (KK = this.config.sessionTracking) || void 0 === KK ? void 0 : KK.enabled) && (wK || this.prerenderSession)) return null !== (iK = this.prerenderSession) && void 0 !== iK || (this.prerenderSession = new yw(this.metas, this.transports, (KK => {
          this.prerenderSession = void 0, this.initializeSession(KK)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(KK) {
        const wK = this.config.sessionTracking;
        if (null === wK || void 0 === wK ? void 0 : wK.enabled) {
          var iK, pK;
          const aK = zw(wK),
            AK = new aK(this);
          this.isAdoptingSession = AK.isAdopting, this.registerBeforeSendHook(AK.recordActivity);
          const {
            initialSession: XK,
            lifecycleType: VK
          } = this.createInitialSession(aK, wK, KK);
          aK.storeUserSession(XK);
          const rK = XK.sessionMeta;
          this.notifiedSession = rK, this.api.setSession(rK), this.captureListener = () => {
            this.transports.isPaused() || AK.updateSession({
              refreshActivity: !1
            })
          }, null === (iK = (pK = this.metas).addCaptureListener) || void 0 === iK || iK.call(pK, this.captureListener), VK === Iw && this.api.pushEvent(Iw, {}, void 0, {
            skipDedupe: !0
          }), VK === Lw && this.api.pushEvent(Lw, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var KK, wK, iK;
        (null === (KK = this.prerenderSession) || void 0 === KK || KK.destroy(), this.captureListener) && (null === (wK = (iK = this.metas).removeCaptureListener) || void 0 === wK || wK.call(iK, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Xi(KK, wK, iK, pK) {
      const aK = {
        filename: KK || document.location.href,
        function: wK || "?"
      };
      return void 0 !== iK && (aK.lineno = iK), void 0 !== pK && (aK.colno = pK), aK
    }
    const Vi = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      ri = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Qi = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Wi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ui = "safari-extension",
      vi = "safari-web-extension",
      si = /Minified React error #\d+;/i;

    function ji(KK, wK) {
      const iK = null === KK || void 0 === KK ? void 0 : KK.includes(Ui),
        pK = !iK && (null === KK || void 0 === KK ? void 0 : KK.includes("safari-web-extension"));
      return iK || pK ? [(null === KK || void 0 === KK ? void 0 : KK.includes("@")) ? KK.split("@")[0] : KK, iK ? `${Ui}:${wK}` : `${vi}:${wK}`] : [KK, wK]
    }
    const ti = 1024;

    function Ri(KK) {
      let wK = [];
      KK.stacktrace ? wK = KK.stacktrace.split("\n").filter(((KK, wK) => wK % 2 === 0)) : KK.stack && (wK = KK.stack.split("\n"));
      const iK = wK.reduce(((wK, iK, pK) => {
        if (iK.length > ti) return wK;
        let aK, AK, XK, VK, rK;
        if (aK = Vi.exec(iK)) {
          if (AK = aK[1], XK = aK[2], VK = aK[3], rK = aK[4], null === XK || void 0 === XK ? void 0 : XK.startsWith("eval")) {
            const KK = ri.exec(XK);
            KK && (XK = KK[1], VK = KK[2], rK = KK[3])
          }
          XK = (null === XK || void 0 === XK ? void 0 : XK.startsWith("address at ")) ? XK.substring(11) : XK, [AK, XK] = ji(AK, XK)
        } else if (aK = Qi.exec(iK)) {
          if (AK = aK[1], XK = aK[3], VK = aK[4], rK = aK[5], XK && XK.includes(" > eval")) {
            const KK = Wi.exec(XK);
            KK && (AK = AK || "eval", XK = KK[1], VK = KK[2])
          } else 0 === pK && !rK && IK(KK.columnNumber) && (rK = String(KK.columnNumber + 1));
          [AK, XK] = ji(AK, XK)
        }
        return (XK || AK) && wK.push(Xi(XK, AK, VK ? Number(VK) : void 0, rK ? Number(rK) : void 0)), wK
      }), []);
      return si.test(KK.message) ? iK.slice(1) : iK
    }

    function ci(KK) {
      return {
        frames: Ri(KK)
      }
    }
    const Pi = "http-request-start",
      ui = "http-request-end";
    var Yi = class KK {
      constructor() {
        this.subscribers = []
      }
      subscribe(KK) {
        return this.subscribers.push(KK), {
          unsubscribe: () => this.unsubscribe(KK)
        }
      }
      unsubscribe(KK) {
        this.subscribers = this.subscribers.filter((wK => wK !== KK))
      }
      notify(KK) {
        this.subscribers.forEach((wK => wK(KK)))
      }
      first() {
        const wK = new KK,
          iK = KK => {
            wK.notify(KK), pK.unsubscribe()
          },
          pK = this.subscribe(iK),
          aK = wK.unsubscribe.bind(wK);
        return this.withUnsubscribeOverride(wK, aK, iK)
      }
      takeWhile(wK) {
        const iK = new KK,
          pK = KK => {
            wK(KK) ? iK.notify(KK) : iK.unsubscribe(pK)
          };
        this.subscribe(pK);
        const aK = iK.unsubscribe.bind(iK);
        return this.withUnsubscribeOverride(iK, aK, pK)
      }
      filter(wK) {
        const iK = new KK,
          pK = KK => {
            wK(KK) && iK.notify(KK)
          };
        this.subscribe(pK);
        const aK = iK.unsubscribe.bind(iK);
        return this.withUnsubscribeOverride(iK, aK, pK)
      }
      merge() {
        const wK = new KK,
          iK = [];
        for (var pK = arguments.length, aK = new Array(pK), AK = 0; AK < pK; AK++) aK[AK] = arguments[AK];
        aK.forEach((KK => {
          const pK = KK.subscribe((KK => {
            wK.notify(KK)
          }));
          iK.push(pK)
        }));
        const XK = wK.unsubscribeAll.bind(wK);
        return wK.unsubscribe = () => {
          iK.forEach((KK => KK.unsubscribe())), XK()
        }, wK
      }
      withUnsubscribeOverride(KK, wK, iK) {
        return KK.unsubscribe = KK => {
          wK(KK), this.unsubscribe(iK)
        }, KK
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let qi = function(KK) {
      return KK.TRACE = "trace", KK.DEBUG = "debug", KK.INFO = "info", KK.LOG = "log", KK.WARN = "warn", KK.ERROR = "error", KK
    }({});
    const gi = "log",
      Ii = ["trace", "debug", "info", "log", "warn", "error"];
    let Li, Hi = !1;
    const Ni = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      bi = "Error",
      Ci = KK => KK.map((KK => NK(KK) ? fw(KK) : String(KK))).join(" ");

    function Di(KK) {
      let wK, iK, pK, aK, AK = [];
      if (oK(KK) && KK.error) wK = KK.error.message, iK = KK.error.name, AK = Ri(KK.error);
      else if ((pK = FK(KK)) || ZK(KK)) {
        const {
          name: aK,
          message: AK
        } = KK;
        iK = null !== aK && void 0 !== aK ? aK : pK ? "DOMError" : "DOMException", wK = AK ? `${iK}: ${AK}` : iK
      } else eK(KK) ? (iK = KK.name, wK = KK.message, AK = Ri(KK)) : (NK(KK) || (aK = dK(KK))) && (iK = aK ? KK.constructor.name : void 0, wK = `Non-Error exception captured with keys: ${Object.keys(KK)}`);
      return [wK, iK, AK]
    }

    function Ji(KK) {
      const [wK, iK, pK, aK, AK] = KK;
      let XK, VK, rK = [];
      const QK = gK(wK),
        WK = Xi(iK, "?", pK, aK);
      return AK || !QK ? ([XK, VK, rK] = Di(null !== AK && void 0 !== AK ? AK : wK), 0 === rK.length && (rK = [WK])) : QK && ([XK, VK] = function(KK) {
        var wK, iK;
        const pK = KK.match(Ni),
          aK = null !== (wK = null === pK || void 0 === pK ? void 0 : pK[1]) && void 0 !== wK ? wK : bi;
        return [null !== (iK = null === pK || void 0 === pK ? void 0 : pK[2]) && void 0 !== iK ? iK : KK, aK]
      }(wK), rK = [WK]), {
        value: XK,
        type: VK,
        stackFrames: rK
      }
    }

    function Mi(KK, wK) {
      return eK(KK[0]) ? Ji(KK) : {
        value: wK(KK)
      }
    }
    const Oi = KK => KK.map((KK => {
      try {
        return String(KK)
      } catch (wK) {
        return ""
      }
    })).join(" ");
    var di = class KK extends ii {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ai, this.errorSerializer = Oi
      }
      initialize() {
        var wK, iK;
        const pK = this.config.consoleInstrumentation,
          aK = (null === pK || void 0 === pK ? void 0 : pK.serializeErrors) || !!(null === pK || void 0 === pK ? void 0 : pK.errorSerializer);
        this.errorSerializer = aK ? null !== (wK = null === pK || void 0 === pK ? void 0 : pK.errorSerializer) && void 0 !== wK ? wK : Ci : Oi;
        const AK = null !== (iK = null === pK || void 0 === pK ? void 0 : pK.disabledLevels) && void 0 !== iK ? iK : KK.defaultDisabledLevels,
          XK = function(KK) {
            if (Li || (Li = new Yi), !Hi) {
              const wK = null !== KK && void 0 !== KK ? KK : Ki;
              Ii.forEach((KK => {
                console[KK] = function() {
                  for (var iK, pK = arguments.length, aK = new Array(pK), AK = 0; AK < pK; AK++) aK[AK] = arguments[AK];
                  Li.notify({
                    type: "console",
                    level: KK,
                    args: aK
                  }), null === (iK = wK[KK]) || void 0 === iK || iK.apply(console, aK)
                }
              })), Hi = !0
            }
            return Li
          }(this.unpatchedConsole);
        this.subscription = XK.subscribe((wK => {
          let {
            level: iK,
            args: aK
          } = wK;
          if (!AK.includes(iK)) try {
            if (iK !== qi.ERROR || (null === pK || void 0 === pK ? void 0 : pK.consoleErrorAsLog))
              if (iK === qi.ERROR && (null === pK || void 0 === pK ? void 0 : pK.consoleErrorAsLog)) {
                const {
                  value: wK,
                  type: pK,
                  stackFrames: AK
                } = Mi(aK, this.errorSerializer);
                this.api.pushLog(wK ? [KK.consoleErrorPrefix + wK] : aK, {
                  level: iK,
                  context: {
                    value: null !== wK && void 0 !== wK ? wK : "",
                    type: null !== pK && void 0 !== pK ? pK : "",
                    stackFrames: (null === AK || void 0 === AK ? void 0 : AK.length) ? Ci(AK) : ""
                  }
                })
              } else this.api.pushLog(aK, {
                level: iK
              });
            else {
              const {
                value: wK,
                type: iK,
                stackFrames: pK
              } = Mi(aK, this.errorSerializer);
              if (wK && !iK && !pK) return void this.api.pushError(new Error(KK.consoleErrorPrefix + wK));
              this.api.pushError(new Error(KK.consoleErrorPrefix + wK), {
                type: iK,
                stackFrames: pK
              })
            }
          } catch (XK) {
            this.logError(XK)
          }
        }))
      }
      destroy() {
        var KK;
        null === (KK = this.subscription) || void 0 === KK || KK.unsubscribe(), this.subscription = void 0
      }
    };
    di.defaultDisabledLevels = [qi.DEBUG, qi.TRACE, qi.LOG], di.consoleErrorPrefix = "console.error: ";
    const fi = [];
    var ei = class extends ii {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ai
      }
      initialize() {
        this.logDebug("Initializing"),
          function(KK) {
            const wK = window.onerror;
            window.onerror = function() {
              for (var iK = arguments.length, pK = new Array(iK), aK = 0; aK < iK; aK++) pK[aK] = arguments[aK];
              try {
                const {
                  value: wK,
                  type: iK,
                  stackFrames: aK
                } = Ji(pK), AK = pK[4];
                if (wK) {
                  const pK = {
                    type: iK,
                    stackFrames: aK
                  };
                  null != AK && (pK.originalError = AK), KK.pushError(new Error(wK), pK)
                }
              } finally {
                null === wK || void 0 === wK || wK.apply(window, pK)
              }
            }
          }(this.api),
          function(KK) {
            const wK = wK => {
              var iK;
              let pK, aK, AK = wK;
              if (AK.reason) AK = wK.reason;
              else if (null === (iK = wK.detail) || void 0 === iK ? void 0 : iK.reason) {
                var XK;
                AK = null === (XK = wK.detail) || void 0 === XK ? void 0 : XK.reason
              }
              let VK = [];
              MK(AK) ? (pK = `Non-Error promise rejection captured with value: ${String(AK)}`, aK = "UnhandledRejection") : [pK, aK, VK] = Di(AK), pK && KK.pushError(new Error(pK), {
                type: aK,
                stackFrames: VK
              })
            };
            window.addEventListener("unhandledrejection", wK), fi.push(wK)
          }(this.api)
      }
    };
    const oi = "unknown";
    var Fi = class extends ii {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ai, this.waitingForActivation = !1, this.sendViewChangedEvent = KK => {
          var wK;
          if (this.waitingForActivation || document.prerendering) return;
          const iK = KK.view;
          if (iK && iK.name !== (null === (wK = this.notifiedView) || void 0 === wK ? void 0 : wK.name)) {
            var pK, aK, AK;
            const KK = null !== (pK = null === (aK = this.notifiedView) || void 0 === aK ? void 0 : aK.name) && void 0 !== pK ? pK : oi;
            this.notifiedView = iK, this.api.pushEvent(gw, {
              fromView: KK,
              toView: null !== (AK = iK.name) && void 0 !== AK ? AK : oi
            }, void 0, {
              skipDedupe: !0
            })
          }
        }, this.prerenderListener = () => {
          window.queueMicrotask((() => {
            this.waitingForActivation && (this.waitingForActivation = !1, this.sendViewChangedEvent(this.metas.value))
          }))
        }
      }
      initialize() {
        this.metas.addListener(this.sendViewChangedEvent), document.prerendering && (this.waitingForActivation = !0, document.addEventListener("prerenderingchange", this.prerenderListener, {
          once: !0
        }))
      }
      destroy() {
        this.waitingForActivation = !1, this.metas.removeListener(this.sendViewChangedEvent), document.removeEventListener("prerenderingchange", this.prerenderListener)
      }
    };
    class Zi {
      t;
      o = 0;
      i = [];
      l(KK) {
        if (KK.hadRecentInput) return;
        const wK = this.i[0],
          iK = this.i.at(-1);
        this.o && wK && iK && KK.startTime - iK.startTime < 1e3 && KK.startTime - wK.startTime < 5e3 ? (this.o += KK.value, this.i.push(KK)) : (this.o = KK.value, this.i = [KK]), this.t?.(KK)
      }
    }
    const xi = () => {
        const KK = performance.getEntriesByType("navigation")[0];
        if (KK && KK.responseStart > 0 && KK.responseStart < performance.now()) return KK
      },
      yi = KK => {
        if ("loading" === document.readyState) return "loading";
        const wK = xi();
        if (wK) {
          if (KK < wK.domInteractive) return "loading";
          if (0 === wK.domContentLoadedEventStart || KK < wK.domContentLoadedEventStart) return "dom-interactive";
          if (0 === wK.domComplete || KK < wK.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      zi = KK => {
        const wK = KK.nodeName;
        return 1 === KK.nodeType ? wK.toLowerCase() : wK.toUpperCase().replace(/^#/, "")
      },
      Si = KK => {
        let wK = "";
        try {
          for (; 9 !== KK?.nodeType;) {
            const iK = KK,
              pK = iK.id ? "#" + iK.id : [zi(iK), ...Array.from(iK.classList ?? []).sort()].join(".");
            if (wK.length + pK.length > 99) return wK || pK;
            if (wK = wK ? pK + ">" + wK : pK, iK.id) break;
            KK = iK.parentNode
          }
        } catch {}
        return wK
      },
      mi = new WeakMap;

    function Ti(KK, wK) {
      let iK = mi.get(wK);
      return iK || (iK = new WeakMap, mi.set(wK, iK)), iK.get(KK) || iK.set(KK, new wK), iK.get(KK)
    }
    let Gi = -1;
    const Ei = () => Gi,
      ki = KK => {
        addEventListener("pageshow", (wK => {
          wK.persisted && (Gi = wK.timeStamp, KK(wK))
        }), !0)
      },
      li = (KK, wK, iK, pK) => {
        let aK, AK;
        return XK => {
          wK.value >= 0 && (XK || pK) && (AK = wK.value - (aK ?? 0), (AK || void 0 === aK) && (aK = wK.value, wK.delta = AK, wK.rating = ((KK, wK) => KK > wK[1] ? "poor" : KK > wK[0] ? "needs-improvement" : "good")(wK.value, iK), KK(wK)))
        }
      },
      ni = KK => {
        requestAnimationFrame((() => requestAnimationFrame((() => KK()))))
      },
      Bi = () => xi()?.activationStart ?? 0;
    let Kp = -1;
    const wp = new Set,
      ip = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      pp = KK => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === KK.type)
            for (const KK of wp) KK();
          isFinite(Kp) || (Kp = "visibilitychange" === KK.type ? KK.timeStamp : 0, removeEventListener("prerenderingchange", pp, !0))
        }
      },
      ap = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Kp = 1 / 0), Kp < 0) {
          const KK = Bi(),
            wK = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((wK => "hidden" === wK.name && wK.startTime >= KK))?.startTime;
          Kp = wK ?? ip(), addEventListener("visibilitychange", pp, !0), addEventListener("prerenderingchange", pp, !0), ki((() => {
            setTimeout((() => {
              Kp = ip()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Kp
          },
          onHidden(KK) {
            wp.add(KK)
          }
        }
      },
      Ap = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          iK = arguments.length > 2 ? arguments[2] : void 0,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aK = arguments.length > 4 ? arguments[4] : void 0,
          AK = arguments.length > 5 ? arguments[5] : void 0,
          XK = arguments.length > 6 ? arguments[6] : void 0;
        const VK = xi(),
          rK = VK?.navigationId || 0;
        let QK = "navigate";
        return iK ? QK = iK : Ei() >= 0 ? QK = "back-forward-cache" : VK && (document.prerendering || Bi() > 0 ? QK = "prerender" : document.wasDiscarded ? QK = "restore" : VK.type && (QK = VK.type.replace(/_/g, "-"))), {
          name: KK,
          value: wK,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: QK,
          navigationId: pK || rK,
          navigationInteractionId: aK,
          navigationURL: AK || VK?.name,
          navigationStartTime: XK || 0
        }
      },
      Xp = function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const pK = KK.filter((KK => PerformanceObserver.supportedEntryTypes.includes(KK)));
          if (pK.length > 0) {
            const KK = new PerformanceObserver((KK => {
              queueMicrotask((() => {
                const iK = KK.getEntries();
                pK.length > 1 && iK.sort(((KK, wK) => KK.startTime + KK.duration - (wK.startTime + wK.duration))), wK(iK)
              }))
            }));
            for (const wK of pK) KK.observe({
              type: wK,
              buffered: !0,
              ...iK
            });
            return KK
          }
        } catch {}
      },
      Vp = KK => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && KK && KK.reportSoftNavs,
      rp = (KK, wK) => {
        if (KK.set(wK.navigationId, wK), KK.size > 2) {
          const wK = KK.keys().next().value;
          void 0 !== wK && KK.delete(wK)
        }
      },
      Qp = KK => {
        let wK = !1;
        return () => {
          wK || (KK(), wK = !0)
        }
      };
    class Wp {
      u
    }
    const Up = KK => {
        document.prerendering ? addEventListener("prerenderingchange", KK, !0) : KK()
      },
      vp = [1800, 3e3],
      sp = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = Vp(wK);
        Up((() => {
          const pK = Ti(wK, Wp),
            aK = ap();
          let AK, XK = Ap("FCP");
          const VK = Xp(["paint"], (KK => {
            for (const wK of KK) "first-contentful-paint" === wK.name && (VK.disconnect(), wK.startTime < aK.firstHiddenTime && (XK.value = Math.max(wK.startTime - Bi(), 0), XK.entries.push(wK), XK.navigationId = wK.navigationId || XK.navigationId, AK(!0)))
          }));
          VK && (AK = li(KK, XK, vp, wK.reportAllChanges), ki((iK => {
            XK = Ap("FCP", -1, "back-forward-cache", XK.navigationId, XK.navigationInteractionId, XK.navigationURL, Ei()), AK = li(KK, XK, vp, wK.reportAllChanges), ni((() => {
              XK.value = performance.now() - iK.timeStamp, AK(!0)
            }))
          }))), iK && Xp(["soft-navigation"], (iK => {
            iK.forEach((iK => {
              pK.u && iK.navigationId && rp(pK.u, iK);
              const aK = Math.max((iK.presentationTime || iK.paintTime || 0) - iK.startTime, 0);
              XK = Ap("FCP", aK, "soft-navigation", iK.navigationId, iK.interactionId, iK.name, iK.startTime), AK = li(KK, XK, vp, wK.reportAllChanges), AK(!0)
            }))
          }), wK)
        }))
      },
      jp = [.1, .25],
      tp = KK => KK.find((KK => 1 === KK.node?.nodeType)) || KK[0];
    let Rp = 0,
      cp = 1 / 0,
      Pp = 0;
    const Yp = KK => {
      for (const wK of KK) wK.interactionId && (cp = Math.min(cp, wK.interactionId), Pp = Math.max(Pp, wK.interactionId), Rp = Pp ? (Pp - cp) / 7 + 1 : 0)
    };
    let qp;
    const gp = () => qp ? Rp : performance.interactionCount ?? 0;
    class Ip {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return gp() - this.h
      }
      D() {
        this.h = gp(), this.v.length = 0, this.p.clear()
      }
      S(KK) {
        const wK = this.T(),
          iK = Math.min(this.v.length - 1, Math.floor(wK / 50));
        return !wK || -1 !== iK || "soft-navigation" !== KK && "back-forward-cache" !== KK ? this.v[iK] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(KK) {
        if (this.m?.(KK), !KK.interactionId) return;
        const wK = this.v.at(-1);
        let iK = this.p.get(KK.interactionId);
        if (iK || this.v.length < 10 || KK.duration > wK.k) {
          if (iK ? KK.duration > iK.k ? (iK.entries = [KK], iK.k = KK.duration) : KK.duration === iK.k && KK.startTime === iK.entries[0].startTime && iK.entries.push(KK) : (iK = {
              id: KK.interactionId,
              entries: [KK],
              k: KK.duration
            }, this.p.set(iK.id, iK), this.v.push(iK)), this.v.sort(((KK, wK) => wK.k - KK.k)), this.v.length > 10) {
            const KK = this.v.splice(10);
            for (const wK of KK) this.p.delete(wK.id)
          }
          this.M?.(iK)
        }
      }
    }
    const Lp = KK => {
        const wK = "requestIdleCallback" in globalThis ? 1e3 : 0,
          iK = globalThis.requestIdleCallback || setTimeout,
          pK = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) KK();
        else {
          const aK = Qp(KK);
          let AK = -1;
          const XK = () => {
            pK(AK), aK()
          };
          addEventListener("visibilitychange", XK, {
            once: !0,
            capture: !0
          }), AK = iK((() => {
            removeEventListener("visibilitychange", XK, {
              capture: !0
            }), aK()
          }), {
            timeout: wK
          })
        }
      },
      Hp = [200, 500],
      hp = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iK = Ti(wK = Object.assign({}, wK), Ip);
        let pK = [],
          aK = [],
          AK = 0;
        const XK = new WeakMap,
          VK = new WeakMap;
        let rK = !1;
        const QK = () => {
            rK || (rK = !0, Lp(WK))
          },
          WK = () => {
            const KK = new Set(iK.v.map((KK => XK.get(KK.entries[0])))),
              wK = aK.length - 10;
            aK = aK.filter(((iK, pK) => pK >= wK || KK.has(iK)));
            const VK = new Set;
            for (const iK of aK) {
              const KK = UK(iK.startTime, iK.processingEnd);
              for (const wK of KK) VK.add(wK)
            }
            const QK = pK.length - 10;
            pK = pK.filter(((KK, wK) => VK.has(KK) || wK >= QK && KK.startTime > AK)), rK = !1
          };
        iK.m = KK => {
          const iK = KK.startTime + KK.duration;
          let pK;
          AK = Math.max(AK, KK.processingEnd);
          for (let AK = aK.length - 1; AK >= 0; AK--) {
            const XK = aK[AK];
            if (Math.abs(iK - XK.renderTime) <= 8) {
              pK = XK, pK.startTime = Math.min(KK.startTime, pK.startTime), pK.processingStart = Math.min(KK.processingStart, pK.processingStart), pK.processingEnd = Math.max(KK.processingEnd, pK.processingEnd), wK.includeProcessedEventEntries && pK.entries.push(KK);
              break
            }
          }
          pK || (pK = {
            startTime: KK.startTime,
            processingStart: KK.processingStart,
            processingEnd: KK.processingEnd,
            renderTime: iK,
            entries: wK.includeProcessedEventEntries ? [KK] : []
          }, aK.push(pK)), KK.interactionId && XK.set(KK, pK), QK()
        }, iK.M = KK => {
          if (!VK.get(KK)) {
            const iK = KK.entries.find((KK => KK.target))?.target;
            if (iK) {
              const pK = wK.generateTarget?.(iK) ?? Si(iK);
              VK.set(KK, pK)
            } else {
              const wK = KK.entries.find((KK => KK.targetSelector))?.targetSelector;
              wK && VK.set(KK, wK)
            }
          }
        };
        const UK = (KK, wK) => {
          const iK = [];
          for (const aK of pK)
            if (!(aK.startTime + aK.duration < KK)) {
              if (aK.startTime > wK) break;
              iK.push(aK)
            } return iK
        };
        Xp(["long-animation-frame"], (KK => {
            pK = pK.concat(KK), QK()
          }), wK),
          function(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const iK = ap();
            Up((() => {
              "interactionCount" in performance || qp || (qp = Xp(["event"], Yp, {
                durationThreshold: 0
              }));
              let pK, aK = Ap("INP");
              const AK = Ti(wK, Ip),
                XK = (iK, XK, VK, rK, QK) => {
                  AK.D(), aK = Ap("INP", -1, iK, XK, VK, rK, QK), pK = li(KK, aK, Hp, wK.reportAllChanges)
                },
                VK = () => {
                  const KK = AK.S(aK.navigationType);
                  KK && KK.k !== aK.value && (aK.value = KK.k, aK.entries = KK.entries, pK())
                },
                rK = KK => {
                  VK(), pK(!0), XK("soft-navigation", KK.navigationId, KK.interactionId, KK.name, KK.startTime)
                },
                QK = function(KK) {
                  let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Lp((() => {
                    for (const wK of KK) "soft-navigation" !== wK.entryType ? AK.l(wK) : rK(wK);
                    VK(), wK && pK(!0)
                  }))
                },
                WK = ["event", "first-input"];
              Vp(wK) && WK.push("soft-navigation");
              const UK = Xp(WK, QK, {
                ...wK,
                durationThreshold: wK.durationThreshold ?? 40
              });
              pK = li(KK, aK, Hp, wK.reportAllChanges), UK && (iK.onHidden((() => {
                QK(UK.takeRecords(), !0)
              })), ki((() => {
                XK("back-forward-cache", aK.navigationId, aK.navigationInteractionId, aK.navigationURL, Ei())
              })))
            }))
          }((wK => {
            KK((KK => {
              if (0 === KK.entries.length) {
                const wK = KK.navigationStartTime || 0,
                  iK = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: KK.value,
                    loadState: yi(wK)
                  };
                return Object.assign(KK, {
                  attribution: iK
                })
              }
              const wK = KK.entries[0],
                pK = XK.get(wK),
                aK = Math.max(pK.processingStart, wK.startTime),
                AK = Math.max(wK.startTime + wK.duration, aK),
                rK = Math.min(pK.processingEnd, AK),
                QK = pK.entries.sort(((KK, wK) => KK.processingStart - wK.processingStart)),
                WK = UK(wK.startTime, rK),
                vK = iK.p.get(wK.interactionId),
                sK = {
                  interactionTarget: VK.get(vK),
                  interactionType: wK.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: wK.startTime,
                  nextPaintTime: AK,
                  processedEventEntries: QK,
                  longAnimationFrameEntries: WK,
                  inputDelay: aK - wK.startTime,
                  processingDuration: rK - aK,
                  presentationDelay: AK - rK,
                  loadState: yi(wK.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (KK => {
                const wK = KK.interactionTime,
                  iK = KK.nextPaintTime;
                if (!KK.longAnimationFrameEntries?.length || !wK || !iK) return;
                const pK = KK.inputDelay,
                  aK = KK.processingDuration;
                let AK, XK, VK = 0,
                  rK = 0,
                  QK = 0,
                  WK = 0;
                for (const sK of KK.longAnimationFrameEntries) {
                  rK = rK + sK.startTime + sK.duration - sK.styleAndLayoutStart;
                  for (const KK of sK.scripts) {
                    const iK = KK.startTime + KK.duration;
                    if (iK < wK) continue;
                    const QK = iK - Math.max(wK, KK.startTime),
                      UK = KK.duration ? QK / KK.duration * KK.forcedStyleAndLayoutDuration : 0;
                    VK += QK - UK, rK += UK, QK > WK && (XK = KK.startTime < wK + pK ? "input-delay" : KK.startTime >= wK + pK + aK ? "presentation-delay" : "processing-duration", AK = KK, WK = QK)
                  }
                }
                const UK = KK.longAnimationFrameEntries.at(-1),
                  vK = UK ? UK.startTime + UK.duration : 0;
                vK >= wK + pK + aK && (QK = iK - vK), AK && XK && (KK.longestScript = {
                  entry: AK,
                  subpart: XK,
                  intersectingDuration: WK
                }), KK.totalScriptDuration = VK, KK.totalStyleAndLayoutDuration = rK, KK.totalPaintDuration = QK, KK.totalUnattributedDuration = iK - wK - VK - rK - QK
              })(sK), Object.assign(KK, {
                attribution: sK
              })
            })(wK))
          }), wK)
      };
    class Np {
      m;
      u;
      l(KK) {
        this.m?.(KK)
      }
    }
    const bp = [2500, 4e3];
    let Cp = 50;
    const Dp = [];
    Xp(["resource"], (KK => {
      for (const wK of KK) Dp.push(wK), Dp.length > Cp && Dp.shift()
    }));
    const Jp = [800, 1800],
      Mp = KK => {
        document.prerendering ? Up((() => Mp(KK))) : "complete" !== document.readyState ? addEventListener("load", (() => Mp(KK)), !0) : setTimeout(KK)
      },
      Op = "load_state",
      dp = "time_to_first_byte";
    var fp = class {
        constructor(KK, wK) {
          this.corePushMeasurement = KK, this.webVitalConfig = wK
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var KK;
          ! function(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const iK = Ti(wK = Object.assign({}, wK), Zi),
              pK = new WeakMap;
            iK.t = KK => {
                if (KK?.sources?.length) {
                  const iK = tp(KK.sources),
                    aK = iK?.node;
                  if (aK) {
                    const KK = wK.generateTarget?.(aK) ?? Si(aK);
                    pK.set(iK, KK)
                  }
                }
              },
              function(KK) {
                let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const iK = ap();
                sp(Qp((() => {
                  let pK, aK = Ap("CLS", 0);
                  const AK = Ti(wK, Zi),
                    XK = (iK, XK, VK, rK, QK) => {
                      aK = Ap("CLS", 0, iK, XK, VK, rK, QK), AK.o = 0, pK = li(KK, aK, jp, wK.reportAllChanges)
                    },
                    VK = function() {
                      let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      AK.o > aK.value && (aK.value = AK.o, aK.entries = AK.i), pK(KK)
                    },
                    rK = KK => {
                      VK(!0), XK("soft-navigation", KK.navigationId, KK.interactionId, KK.name, KK.startTime)
                    },
                    QK = KK => {
                      for (const wK of KK) "soft-navigation" !== wK.entryType ? AK.l(wK) : rK(wK);
                      VK()
                    },
                    WK = ["layout-shift"];
                  Vp(wK) && WK.push("soft-navigation");
                  const UK = Xp(WK, QK);
                  UK && (pK = li(KK, aK, jp, wK.reportAllChanges), iK.onHidden((() => {
                    QK(UK.takeRecords()), pK(!0)
                  })), ki((() => {
                    XK("back-forward-cache", aK.navigationId, aK.navigationInteractionId, aK.navigationURL, Ei()), ni(pK)
                  })), setTimeout(pK))
                })))
              }((wK => {
                KK((KK => {
                  let wK = {};
                  if (KK.entries.length) {
                    const iK = KK.entries.reduce(((KK, wK) => KK.value > wK.value ? KK : wK));
                    if (iK?.sources?.length) {
                      const KK = tp(iK.sources);
                      KK && (wK = {
                        largestShiftTarget: pK.get(KK),
                        largestShiftTime: iK.startTime,
                        largestShiftValue: iK.value,
                        largestShiftSource: KK,
                        largestShiftEntry: iK,
                        loadState: yi(iK.startTime)
                      })
                    }
                  }
                  return Object.assign(KK, {
                    attribution: wK
                  })
                })(wK))
              }), wK)
          }((KK => {
            const {
              loadState: wK,
              largestShiftValue: iK,
              largestShiftTime: pK,
              largestShiftTarget: aK
            } = KK.attribution, AK = this.buildInitialValues(KK);
            this.addIfPresent(AK, "largest_shift_value", iK), this.addIfPresent(AK, "largest_shift_time", pK);
            const XK = this.buildInitialContext(KK);
            this.addIfPresent(XK, Op, wK), this.addIfPresent(XK, "largest_shift_target", aK), this.pushMeasurement(AK, XK)
          }), {
            reportAllChanges: null === (KK = this.webVitalConfig) || void 0 === KK ? void 0 : KK.reportAllChanges
          })
        }
        measureFCP() {
          var KK;
          ! function(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const iK = Ti(wK = Object.assign({}, wK), Wp);
            Vp(wK) && (iK.u = new Map), sp((wK => {
              KK((KK => {
                let wK = {
                  timeToFirstByte: 0,
                  firstByteToFCP: KK.value,
                  loadState: yi(Ei())
                };
                if ("soft-navigation" !== KK.navigationType) {
                  if (KK.entries.length) {
                    const iK = xi(),
                      pK = KK.entries.at(-1);
                    if (iK) {
                      const aK = iK.responseStart,
                        AK = iK.activationStart || 0,
                        XK = Math.max(0, aK - AK);
                      wK = {
                        timeToFirstByte: XK,
                        firstByteToFCP: KK.value - XK,
                        loadState: yi(KK.entries[0].startTime),
                        navigationEntry: iK,
                        fcpEntry: pK
                      }
                    }
                  }
                } else {
                  const pK = iK.u?.get(KK.navigationId);
                  pK && (wK = {
                    timeToFirstByte: 0,
                    firstByteToFCP: KK.value,
                    loadState: "complete",
                    navigationEntry: pK
                  })
                }
                return Object.assign(KK, {
                  attribution: wK
                })
              })(wK))
            }), wK)
          }((KK => {
            const {
              firstByteToFCP: wK,
              timeToFirstByte: iK,
              loadState: pK
            } = KK.attribution, aK = this.buildInitialValues(KK);
            this.addIfPresent(aK, "first_byte_to_fcp", wK), this.addIfPresent(aK, dp, iK);
            const AK = this.buildInitialContext(KK);
            this.addIfPresent(AK, Op, pK), this.pushMeasurement(aK, AK)
          }), {
            reportAllChanges: null === (KK = this.webVitalConfig) || void 0 === KK ? void 0 : KK.reportAllChanges
          })
        }
        measureINP() {
          var KK;
          hp((KK => {
            var wK;
            const {
              interactionTime: iK,
              presentationDelay: pK,
              inputDelay: aK,
              processingDuration: AK,
              nextPaintTime: XK,
              loadState: VK,
              interactionTarget: rK,
              interactionType: QK,
              totalScriptDuration: WK,
              totalStyleAndLayoutDuration: UK,
              totalPaintDuration: vK,
              totalUnattributedDuration: sK,
              longestScript: jK
            } = KK.attribution, tK = this.buildInitialValues(KK);
            this.addIfPresent(tK, "interaction_time", iK), this.addIfPresent(tK, "presentation_delay", pK), this.addIfPresent(tK, "input_delay", aK), this.addIfPresent(tK, "processing_duration", AK), this.addIfPresent(tK, "next_paint_time", XK), this.addNumberIfDefined(tK, "total_script_duration", WK), this.addNumberIfDefined(tK, "total_style_and_layout_duration", UK), this.addNumberIfDefined(tK, "total_paint_duration", vK), this.addNumberIfDefined(tK, "total_unattributed_duration", sK), this.addNumberIfDefined(tK, "longest_script_intersecting_duration", null === jK || void 0 === jK ? void 0 : jK.intersectingDuration);
            const RK = this.buildInitialContext(KK);
            this.addIfPresent(RK, Op, VK), this.addIfPresent(RK, "interaction_target", rK), this.addIfPresent(RK, "interaction_type", QK), this.addIfPresent(RK, "longest_script_subpart", null === jK || void 0 === jK ? void 0 : jK.subpart), this.addIfPresent(RK, "longest_script_invoker_type", null === jK || void 0 === jK ? void 0 : jK.entry.invokerType), (null === (wK = this.webVitalConfig) || void 0 === wK ? void 0 : wK.trackAttributionSources) && (this.addIfPresent(RK, "longest_script_invoker", null === jK || void 0 === jK ? void 0 : jK.entry.invoker), this.addIfPresent(RK, "longest_script_source_url", null === jK || void 0 === jK ? void 0 : jK.entry.sourceURL), this.addIfPresent(RK, "longest_script_source_function_name", null === jK || void 0 === jK ? void 0 : jK.entry.sourceFunctionName), this.addIfPresent(RK, "longest_script_source_char_position", void 0 !== (null === jK || void 0 === jK ? void 0 : jK.entry.sourceCharPosition) ? String(jK.entry.sourceCharPosition) : void 0)), this.pushMeasurement(tK, RK)
          }), {
            reportAllChanges: null === (KK = this.webVitalConfig) || void 0 === KK ? void 0 : KK.reportAllChanges
          })
        }
        measureLCP() {
          var KK;
          ! function(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (wK = Object.assign({}, wK)).resourceBufferSize && (Cp = wK.resourceBufferSize);
            const iK = Ti(wK, Np),
              pK = new WeakMap;
            Vp(wK) && (iK.u = new Map), iK.m = KK => {
                const iK = KK.element;
                if (iK) {
                  const aK = wK.generateTarget?.(iK) ?? Si(iK);
                  pK.set(KK, aK)
                } else KK.id && pK.set(KK, `#${KK.id}`)
              },
              function(KK) {
                let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  iK = !1;
                const pK = Vp(wK);
                Up((() => {
                  let aK, AK = ap(),
                    XK = Ap("LCP");
                  const VK = Ti(wK, Np),
                    rK = (pK, VK, rK, QK, WK) => {
                      XK = Ap("LCP", -1, pK, VK, rK, QK, WK), aK = li(KK, XK, bp, wK.reportAllChanges), iK = !1, "soft-navigation" === pK && (AK = ap(!0))
                    },
                    QK = KK => {
                      VK.u && KK.navigationId && rp(VK.u, KK), iK || aK(!0), rK("soft-navigation", KK.navigationId, KK.interactionId, KK.name, KK.startTime);
                      const wK = KK.getLargestInteractionContentfulPaint?.();
                      wK && WK([wK])
                    },
                    WK = KK => {
                      wK.reportAllChanges || pK || (KK = KK.slice(-1));
                      for (const wK of KK) {
                        if (!wK) continue;
                        if ("soft-navigation" === wK.entryType) {
                          QK(wK);
                          continue
                        }
                        let KK = 0,
                          iK = [],
                          pK = wK.startTime;
                        if ("largest-contentful-paint" === wK.entryType) KK = Math.max(wK.startTime - Bi(), 0), VK.l(wK), iK = [wK];
                        else if ("interaction-contentful-paint" === wK.entryType) {
                          const aK = wK;
                          if (!XK.navigationId) continue;
                          if ("interactionId" in aK && aK.interactionId != XK.navigationInteractionId) continue;
                          pK = aK.largestContentfulPaint?.renderTime || 0, KK = Math.max(pK - wK.startTime, 0), aK.largestContentfulPaint && (VK.l(aK.largestContentfulPaint), iK = [aK.largestContentfulPaint])
                        }
                        pK < AK.firstHiddenTime && (XK.value = KK, XK.entries = iK, aK())
                      }
                    },
                    UK = ["largest-contentful-paint"];
                  pK && UK.push("interaction-contentful-paint", "soft-navigation");
                  const vK = Xp(UK, WK);
                  if (vK) {
                    aK = li(KK, XK, bp, wK.reportAllChanges);
                    const AK = ["keydown", "click", "visibilitychange"],
                      VK = KK => {
                        if (KK.isTrusted && !iK) {
                          const KK = XK.id;
                          Lp((() => {
                            if (!iK) {
                              if (!pK) {
                                vK.disconnect();
                                for (const KK of AK) removeEventListener(KK, VK, {
                                  capture: !0
                                })
                              }
                              KK === XK.id && (iK = !0, aK(!0))
                            }
                          }))
                        }
                      };
                    for (const KK of AK) addEventListener(KK, VK, {
                      capture: !0
                    });
                    ki((pK => {
                      rK("back-forward-cache", XK.navigationId, XK.navigationInteractionId, XK.navigationURL, Ei()), aK = li(KK, XK, bp, wK.reportAllChanges), ni((() => {
                        XK.value = performance.now() - pK.timeStamp, iK = !0, aK(!0)
                      }))
                    }))
                  }
                }))
              }((wK => {
                KK((KK => {
                  let wK = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: KK.value
                  };
                  if (KK.entries.length) {
                    const aK = KK.entries.at(-1),
                      AK = KK => KK.name === aK.url && (KK.requestStart || KK.startTime) <= aK.startTime,
                      XK = aK.url && (Dp.findLast(AK) || performance.getEntriesByType("resource").findLast(AK));
                    let VK;
                    wK.target = pK.get(aK), wK.lcpEntry = aK, aK.url && (wK.url = aK.url), XK && (wK.lcpResourceEntry = XK);
                    let rK = 0,
                      QK = 0;
                    if ("soft-navigation" !== KK.navigationType ? (VK = xi(), rK = VK?.activationStart ?? 0, QK = VK?.responseStart ?? 0) : (rK = KK.navigationStartTime || 0, VK = iK.u?.get(KK.navigationId)), VK) {
                      const iK = Math.max(0, QK - rK),
                        pK = Math.max(iK, XK ? (XK.requestStart || XK.startTime) - rK : 0),
                        aK = Math.min(KK.value, Math.max(pK, XK ? XK.responseEnd - rK : 0));
                      wK = {
                        ...wK,
                        timeToFirstByte: iK,
                        resourceLoadDelay: pK - iK,
                        resourceLoadDuration: aK - pK,
                        elementRenderDelay: KK.value - aK,
                        navigationEntry: VK
                      }
                    }
                  }
                  return Object.assign(KK, {
                    attribution: wK
                  })
                })(wK))
              }), wK)
          }((KK => {
            var wK;
            const {
              elementRenderDelay: iK,
              resourceLoadDelay: pK,
              resourceLoadDuration: aK,
              timeToFirstByte: AK,
              target: XK,
              url: VK,
              lcpResourceEntry: rK
            } = KK.attribution, QK = this.buildInitialValues(KK);
            this.addIfPresent(QK, "element_render_delay", iK), this.addIfPresent(QK, "resource_load_delay", pK), this.addIfPresent(QK, "resource_load_duration", aK), this.addIfPresent(QK, dp, AK);
            const WK = this.buildInitialContext(KK);
            this.addIfPresent(WK, "element", XK), (null === (wK = this.webVitalConfig) || void 0 === wK ? void 0 : wK.trackAttributionSources) && (this.addIfPresent(WK, "resource_url", VK), this.addIfPresent(WK, "resource_delivery_type", null === rK || void 0 === rK ? void 0 : rK.deliveryType), this.addIfPresent(WK, "resource_initiator_type", null === rK || void 0 === rK ? void 0 : rK.initiatorType)), this.pushMeasurement(QK, WK)
          }), {
            reportAllChanges: null === (KK = this.webVitalConfig) || void 0 === KK ? void 0 : KK.reportAllChanges
          })
        }
        measureTTFB() {
          var KK;
          ! function(KK) {
            ! function(KK) {
              let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const iK = Vp(wK);
              let pK = Ap("TTFB"),
                aK = li(KK, pK, Jp, wK.reportAllChanges);
              Mp((() => {
                const AK = xi();
                if (AK) {
                  const XK = AK.responseStart;
                  pK.value = Math.max(XK - Bi(), 0), pK.entries = [AK], aK(!0), ki((() => {
                    pK = Ap("TTFB", 0, "back-forward-cache", pK.navigationId, pK.navigationInteractionId, pK.navigationURL, Ei()), aK = li(KK, pK, Jp, wK.reportAllChanges), aK(!0)
                  })), iK && Xp(["soft-navigation"], (iK => {
                    iK.forEach((iK => {
                      iK.navigationId && (pK = Ap("TTFB", 0, "soft-navigation", iK.navigationId, iK.interactionId, iK.name, iK.startTime), pK.entries = [iK], aK = li(KK, pK, Jp, wK.reportAllChanges), aK(!0))
                    }))
                  }), wK)
                }
              }))
            }((wK => {
              KK((KK => {
                const wK = KK.entries[0];
                let iK = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: wK
                };
                if (KK.entries.length && wK instanceof PerformanceNavigationTiming) {
                  const pK = wK.activationStart || 0,
                    aK = Math.max((wK.workerStart || wK.fetchStart || 0) - pK, 0),
                    AK = Math.max(wK.domainLookupStart - pK, 0),
                    XK = Math.max(wK.connectStart - pK, 0),
                    VK = Math.max(wK.connectEnd - pK, 0);
                  iK = {
                    waitingDuration: aK,
                    cacheDuration: AK - aK,
                    dnsDuration: XK - AK,
                    connectionDuration: VK - XK,
                    requestDuration: KK.value - VK,
                    navigationEntry: wK
                  }
                }
                return Object.assign(KK, {
                  attribution: iK
                })
              })(wK))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((KK => {
            const {
              dnsDuration: wK,
              connectionDuration: iK,
              requestDuration: pK,
              waitingDuration: aK,
              cacheDuration: AK
            } = KK.attribution, XK = this.buildInitialValues(KK);
            this.addIfPresent(XK, "dns_duration", wK), this.addIfPresent(XK, "connection_duration", iK), this.addIfPresent(XK, "request_duration", pK), this.addIfPresent(XK, "waiting_duration", aK), this.addIfPresent(XK, "cache_duration", AK);
            const VK = this.buildInitialContext(KK);
            this.pushMeasurement(XK, VK)
          }), {
            reportAllChanges: null === (KK = this.webVitalConfig) || void 0 === KK ? void 0 : KK.reportAllChanges
          })
        }
        buildInitialValues(KK) {
          return {
            [KK.name.toLowerCase()]: KK.value,
            delta: KK.delta
          }
        }
        buildInitialContext(KK) {
          var wK;
          const iK = null !== (wK = Kw("com.grafana.faro.lastNavigationId", lK)) && void 0 !== wK ? wK : oi;
          return {
            id: KK.id,
            rating: KK.rating,
            navigation_type: KK.navigationType,
            navigation_entry_id: iK
          }
        }
        pushMeasurement(KK, wK) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: KK
          }, {
            context: wK
          })
        }
        addIfPresent(KK, wK, iK) {
          iK && (KK[wK] = iK)
        }
        addNumberIfDefined(KK, wK, iK) {
          void 0 !== iK && (KK[wK] = iK)
        }
      },
      ep = class extends ii {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ai
        }
        initialize() {
          this.logDebug("Initializing"), new fp(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const op = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Fp() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const wK of KK)
        if ("traceparent" === wK.name) {
          if (!op.test(wK.description)) continue;
          const [, KK, iK] = wK.description.split("-");
          if (null != KK && null != iK) return {
            traceId: KK,
            spanId: iK
          };
          break
        }
    }

    function Zp(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: iK,
        monoNow: pK
      } = wK;
      return Math.min(iK, iK - (pK - KK))
    }

    function xp(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [iK, pK] of Object.entries(wK)) {
        const wK = KK[iK];
        return null != wK && (CK(pK) ? pK.includes(wK) : wK === pK)
      }
      return !0
    }

    function yp(KK) {
      const {
        connectEnd: wK,
        connectStart: iK,
        decodedBodySize: pK,
        domainLookupEnd: aK,
        domainLookupStart: AK,
        duration: XK,
        encodedBodySize: VK,
        fetchStart: rK,
        initiatorType: QK,
        name: WK,
        nextHopProtocol: UK,
        redirectEnd: vK,
        redirectStart: sK,
        renderBlockingStatus: jK,
        requestStart: tK,
        responseEnd: RK,
        responseStart: cK,
        responseStatus: PK,
        secureConnectionStart: uK,
        transferSize: YK,
        workerStart: qK
      } = KK;
      return {
        name: WK,
        httpHost: Sp(WK),
        duration: mp(XK),
        tcpHandshakeTime: mp(wK - iK),
        dnsLookupTime: mp(aK - AK),
        tlsNegotiationTime: mp(wK - uK),
        responseStatus: mp(PK),
        redirectTime: mp(vK - sK),
        requestTime: mp(cK - tK),
        responseTime: mp(RK - cK),
        fetchTime: mp(RK - rK),
        serviceWorkerTime: mp(qK > 0 ? rK - qK : 0),
        decodedBodySize: mp(pK),
        encodedBodySize: mp(VK),
        cacheHitStatus: function() {
          let KK = "fullLoad";
          0 === YK ? pK > 0 && (KK = "cache") : null != PK ? 304 === PK && (KK = "conditionalFetch") : VK > 0 && YK < VK && (KK = "conditionalFetch");
          return KK
        }(),
        renderBlockingStatus: mp(jK),
        protocol: UK,
        initiatorType: QK,
        visibilityState: document.visibilityState,
        ttfb: mp(cK - tK),
        transferSize: mp(YK)
      }
    }

    function zp(KK) {
      const {
        activationStart: wK,
        domComplete: iK,
        domContentLoadedEventEnd: pK,
        domContentLoadedEventStart: aK,
        domInteractive: AK,
        fetchStart: XK,
        loadEventEnd: VK,
        loadEventStart: rK,
        responseStart: QK,
        type: WK
      } = KK, UK = function() {
        var KK;
        return null != (null === (KK = performance.timing) || void 0 === KK ? void 0 : KK.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Ww(Ww({}, yp(KK)), {}, {
        pageLoadTime: mp(iK - XK),
        documentParsingTime: mp(UK ? AK - UK : null),
        domProcessingTime: mp(iK - AK),
        domContentLoadHandlerTime: mp(pK - aK),
        onLoadTime: mp(VK - rK),
        ttfb: mp(Math.max(QK - (null !== wK && void 0 !== wK ? wK : 0), 0)),
        type: WK
      })
    }

    function Sp(KK) {
      try {
        return new URL(KK).host || oi
      } catch (wK) {
        return oi
      }
    }

    function mp(KK) {
      return null == KK ? oi : "number" === typeof KK ? Math.round(KK > 0 ? KK : 0).toString() : KK.toString()
    }
    const Tp = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Gp(KK, wK, iK, pK, aK, AK, XK) {
      try {
        var VK = KK[AK](XK),
          rK = VK.value
      } catch (KK) {
        return void iK(KK)
      }
      VK.done ? wK(rK) : Promise.resolve(rK).then(pK, aK)
    }

    function Ep(KK) {
      return function() {
        var wK = this,
          iK = arguments;
        return new Promise((function(pK, aK) {
          var AK = KK.apply(wK, iK);

          function XK(KK) {
            Gp(AK, pK, aK, XK, VK, "next", KK)
          }

          function VK(KK) {
            Gp(AK, pK, aK, XK, VK, "throw", KK)
          }
          XK(void 0)
        }))
      }
    }
    const kp = new Yi;
    var lp = class extends ii {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ai
      }
      initialize() {
        var KK = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let wK = !1;
        const iK = () => {
          ! function(KK) {
            if ("complete" === document.readyState) KK();
            else {
              const wK = () => {
                "complete" === document.readyState && (KK(), document.removeEventListener("readystatechange", wK))
              };
              document.addEventListener("readystatechange", wK)
            }
          }(Ep((function*() {
            if (wK) return;
            const iK = KK.api.pushEvent,
              {
                faroNavigationId: pK
              } = yield function(KK) {
                let wK;
                const iK = new Promise((KK => {
                  wK = KK
                }));
                return new PerformanceObserver((iK => {
                  var pK;
                  const [aK] = iK.getEntries();
                  if (null == aK || EK(aK.name)) return;
                  const AK = aK.toJSON();
                  let XK = Fp(null === AK || void 0 === AK ? void 0 : AK.serverTiming);
                  const VK = null !== (pK = Kw("com.grafana.faro.lastNavigationId", lK)) && void 0 !== pK ? pK : oi,
                    rK = Ww(Ww({}, zp(AK)), {}, {
                      faroNavigationId: Pw(),
                      faroPreviousNavigationId: VK
                    });
                  ww("com.grafana.faro.lastNavigationId", rK.faroNavigationId, lK), KK("faro.performance.navigation", rK, void 0, {
                    spanContext: XK,
                    timestampOverwriteMs: Zp(AK.startTime)
                  }), wK(rK)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), iK
              }(iK);
            wK || null == pK || function(KK, wK, iK, pK) {
              const aK = pK.trackResources;
              new PerformanceObserver((pK => {
                const AK = pK.getEntries(),
                  XK = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const VK of AK) {
                  if (EK(VK.name)) continue;
                  null === iK || void 0 === iK || iK.notify({
                    type: "resource"
                  });
                  const pK = VK.toJSON();
                  let AK = Fp(null === pK || void 0 === pK ? void 0 : pK.serverTiming);
                  (null == aK && xp(pK, Tp) || aK) && wK("faro.performance.resource", Ww(Ww({}, yp(pK)), {}, {
                    faroNavigationId: KK,
                    faroResourceId: Pw()
                  }), void 0, {
                    spanContext: AK,
                    timestampOverwriteMs: Zp(pK.startTime, XK)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(pK, iK, kp, KK.config)
          })))
        };
        this.cancelInitialization = () => {
          wK = !0, document.removeEventListener("prerenderingchange", iK)
        }, document.prerendering ? document.addEventListener("prerenderingchange", iK, {
          once: !0
        }) : iK()
      }
      destroy() {
        var KK;
        null === (KK = this.cancelInitialization) || void 0 === KK || KK.call(this), this.cancelInitialization = void 0
      }
    };
    const np = "data-faro-user-action-name",
      Bp = np.replace(/-name$/, "-timeout"),
      Ka = 1e3;

    function wa(KK) {
      return `data-${(KK.startsWith("data-")?KK.slice(5):KK).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function ia(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sw;
      if (void 0 === KK) return wK;
      let pK = NaN;
      try {
        pK = "string" === typeof KK && "" === KK.trim() ? NaN : Number(KK)
      } catch (aK) {}
      return !Number.isFinite(pK) || pK <= 0 ? (iK(`initialActivityTimeout must be a finite number greater than zero; using ${wK} ms`), wK) : pK > 1e3 ? (iK(`initialActivityTimeout cannot exceed ${Ka} ms; clamping to the maximum`), Ka) : pK
    }

    function pa(KK, wK, iK) {
      return void 0 !== KK && window.clearTimeout(KK), window.setTimeout((() => {
        wK()
      }), iK)
    }

    function aa(KK) {
      return KK.type === ui
    }
    let Aa, Xa;

    function Va() {
      return Aa || (Aa = new Yi), Xa || (Xa = new MutationObserver(((KK, wK) => {
        Aa.notify({
          type: "dom-mutation"
        })
      })), Xa.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Aa
    }
    const ra = "fetch",
      Qa = "xhr";
    let Wa, Ua, va, sa, ja = !1;

    function ta() {
      if (Wa) return Wa;

      function KK(KK) {
        Wa.notify({
          type: Pi,
          request: KK
        })
      }

      function wK(KK) {
        Wa.notify({
          type: ui,
          request: KK
        })
      }
      return Wa = new Yi, ja || (! function(KK) {
        let {
          onRequestEnd: wK,
          onRequestStart: iK
        } = KK;
        va || (va = window.fetch);
        window.fetch = function() {
          var KK, pK;
          const aK = null !== (KK = kK(arguments[0])) && void 0 !== KK ? KK : "",
            AK = EK(aK),
            XK = (null !== (pK = arguments[1]) && void 0 !== pK ? pK : {}).method,
            VK = Pw();
          return AK || iK({
            url: aK,
            method: XK,
            requestId: VK,
            apiType: ra
          }), va.apply(this, arguments).then((KK => (AK || wK({
            url: aK,
            method: XK,
            requestId: VK,
            apiType: ra
          }), KK))).catch((KK => {
            throw AK || wK({
              url: aK,
              method: XK,
              requestId: VK,
              apiType: ra
            }), KK
          }))
        }
      }({
        onRequestStart: KK,
        onRequestEnd: wK
      }), function(KK) {
        let {
          onRequestStart: wK,
          onRequestEnd: iK
        } = KK;
        Ua || (Ua = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const KK = arguments[1],
            pK = EK(KK),
            aK = arguments[0],
            AK = Pw();
          this.addEventListener("loadstart", (function() {
            pK || wK({
              url: KK,
              method: aK,
              requestId: AK,
              apiType: Qa
            })
          })), this.addEventListener("load", (function() {
            pK || iK({
              url: KK,
              method: aK,
              requestId: AK,
              apiType: Qa
            })
          })), this.addEventListener("error", (function() {
            pK || iK({
              url: KK,
              method: aK,
              requestId: AK,
              apiType: Qa
            })
          })), this.addEventListener("abort", (function() {
            pK || iK({
              url: KK,
              method: aK,
              requestId: AK,
              apiType: Qa
            })
          })), Ua.apply(this, arguments)
        }
      }({
        onRequestStart: KK,
        onRequestEnd: wK
      }), ja = !0), Wa
    }
    let Ra, ca = !1;
    let Pa = function(KK) {
      return KK[KK.Started = 0] = "Started", KK[KK.Halted = 1] = "Halted", KK[KK.Cancelled = 2] = "Cancelled", KK[KK.Ended = 3] = "Ended", KK
    }({});
    var ua = class {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = KK, this.logDebug = wK, this.initialActivityTimeout = iK, this.http = ta(), this.dom = Va(), this.perf = (sa || (sa = new Yi), ca || (Ra = kp.subscribe((KK => {
          "resource" === KK.type && sa.notify({
            type: "resource-entry"
          })
        })), ca = !0), sa), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Yi).merge(this.http, this.dom, this.perf).takeWhile((() => [Pa.Started, Pa.Halted].includes(this.userAction.getState()))).filter((KK => !!(this.userAction.getState() !== Pa.Halted || aa(KK) && this.runningRequests.has(KK.request.requestId)))).subscribe((KK => {
          (function(KK) {
            return KK.type === Pi
          })(KK) && this.runningRequests.set(KK.request.requestId, KK.request), aa(KK) && this.runningRequests.delete(KK.request.requestId), aa(KK) ? this.userAction.getState() === Pa.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((KK => [Pa.Ended, Pa.Cancelled].includes(KK))).first().subscribe((() => this.cleanup())), this.startupTid = pa(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Pa.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Pa.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = pa(this.haltTid, (() => {
          this.userAction.getState() === Pa.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var KK, wK;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (KK = this.allMonitorsSub) || void 0 === KK || KK.unsubscribe(), null === (wK = this.stateSub) || void 0 === wK || wK.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(KK) {
        void 0 !== KK && window.clearTimeout(KK)
      }
    };

    function Ya(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sw;
      var iK;
      const {
        api: pK,
        config: aK,
        internalLogger: AK
      } = KK, XK = ia(null === (iK = aK.userActionsInstrumentation) || void 0 === iK ? void 0 : iK.initialActivityTimeout, 100, wK);
      return {
        processUserEvent: function(KK) {
          var wK, iK;
          const AK = null !== (wK = null === (iK = aK.userActionsInstrumentation) || void 0 === iK ? void 0 : iK.dataAttributeName) && void 0 !== wK ? wK : np,
            XK = KK.target;
          if (!(XK instanceof Element)) return;
          const VK = function(KK, wK) {
              let iK = KK;
              for (; iK;) {
                if (iK.hasAttribute(wK)) return iK;
                iK = iK.parentElement
              }
              return null
            }(XK, wa(AK)),
            rK = function(KK, wK) {
              if (!KK) return;
              const iK = function(KK) {
                  return wa(KK).slice(5).replace(/-(.)/g, ((KK, wK) => wK.toUpperCase()))
                }(wK),
                pK = KK.dataset;
              for (const aK in pK)
                if (aK === iK) return pK[aK]
            }(VK, AK);
          if (!VK || !rK) return;
          const QK = function(KK, wK) {
            const iK = KK.getAttribute(function(KK) {
              const wK = wa(KK);
              return wK.endsWith("-name") ? `${wK.slice(0,-5)}-timeout` : `${wK}-timeout`
            }(wK));
            return null === iK ? void 0 : Number(iK)
          }(VK, AK);
          pK.startUserAction(rK, {}, {
            triggerName: KK.type,
            initialActivityTimeout: QK
          })
        },
        processUserActionStarted: function(KK, iK) {
          const pK = KK,
            aK = ia(iK, XK, wK);
          new ua(pK, AK.debug, aK).attach()
        }
      }
    }
    const qa = "user_action_start",
      ga = {
        Normal: "normal",
        Critical: "critical"
      };
    var Ia = class {
        constructor() {
          this.buffer = []
        }
        addItem(KK) {
          this.buffer.push(KK)
        }
        flushBuffer(KK) {
          if (bK(KK))
            for (const wK of this.buffer) KK(wK);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      La = class extends Yi {
        constructor(KK) {
          let {
            name: wK,
            parentId: iK,
            trigger: pK,
            transports: aK,
            attributes: AK,
            trackUserActionsExcludeItem: XK,
            importance: VK = ga.Normal,
            pushEvent: rK
          } = KK;
          super(), this.name = wK, this.attributes = AK, this.id = Pw(), this.trigger = pK, this.parentId = null !== iK && void 0 !== iK ? iK : this.id, this.trackUserActionsExcludeItem = XK, this.importance = VK, this._pushEvent = rK, this._itemBuffer = new Ia, this._transports = aK, this._state = 0, this._start()
        }
        addItem(KK) {
          return 0 === this._state && (this._itemBuffer.addItem(KK), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = vw(), this._startTimeMono = sw())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((KK => {
            this._transports.execute(KK)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const KK = vw(),
            wK = sw() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((KK => {
            if (function(KK, wK) {
                return (null === wK || void 0 === wK ? void 0 : wK(KK)) || "measurement" === KK.type && "web-vitals" === KK.payload.type
              }(KK, this.trackUserActionsExcludeItem)) return void this._transports.execute(KK);
            const wK = Bw(Bw({}, KK), {}, {
              payload: Bw(Bw({}, KK.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(wK)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Bw({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: KK.toString(),
            userActionDuration: wK.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, ew(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: KK => (KK.action = {
              id: this.id,
              name: this.name
            }, KK)
          })
        }
        getState() {
          return this._state
        }
      };
    const Ha = new Yi;

    function ha(KK, wK) {
      return !!KK && (0 === (null === KK || void 0 === KK ? void 0 : KK.getState()) && (KK.addItem(wK), !0))
    }
    var Na = class extends ii {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ai
        }
        initialize() {
          const {
            processUserEvent: KK,
            processUserActionStarted: wK
          } = Ya(tK, (KK => this.logWarn(KK)));
          this._processUserEvent = KK, this._processKeydown = wK => {
            [" ", "Enter"].includes(wK.key) && KK(wK)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Ha.subscribe((KK => {
            let {
              type: iK,
              userAction: pK,
              initialActivityTimeout: aK
            } = KK;
            "user_action_start" === iK && wK(pK, aK)
          }))
        }
        destroy() {
          var KK;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (KK = this._userActionSub) || void 0 === KK || KK.unsubscribe()
        }
      },
      ba = class extends ii {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ai, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(KK) {
          const wK = {
            blockedURI: KK.blockedURI,
            columnNumber: KK.columnNumber,
            disposition: KK.disposition,
            documentURI: KK.documentURI,
            effectiveDirective: KK.effectiveDirective,
            lineNumber: KK.lineNumber,
            originalPolicy: KK.originalPolicy,
            referrer: KK.referrer,
            sample: KK.sample,
            sourceFile: KK.sourceFile,
            statusCode: KK.statusCode,
            violatedDirective: KK.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", ew(wK))
        }
      };
    var Ca = class extends Yi {
      constructor(KK, wK) {
        var iK, pK, aK, AK;
        super(), this._tracking = !1, this.eventsObservable = KK, this._options = {
          inactivityMs: null !== (iK = null === wK || void 0 === wK ? void 0 : wK.inactivityMs) && void 0 !== iK ? iK : 100,
          drainTimeoutMs: null !== (pK = null === wK || void 0 === wK ? void 0 : wK.drainTimeoutMs) && void 0 !== pK ? pK : 1e4,
          isOperationStart: null !== (aK = null === wK || void 0 === wK ? void 0 : wK.isOperationStart) && void 0 !== aK ? aK : () => {},
          isOperationEnd: null !== (AK = null === wK || void 0 === wK ? void 0 : wK.isOperationEnd) && void 0 !== AK ? AK : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((KK => {
          var wK;
          this._lastEventTime = sw(), null === (wK = this._currentEvents) || void 0 === wK || wK.push(KK);
          const iK = this._options.isOperationStart(KK);
          var pK;
          iK && (null === (pK = this._activeOperations) || void 0 === pK || pK.set(iK, !0));
          const aK = this._options.isOperationEnd(KK);
          var AK;
          aK && (null === (AK = this._activeOperations) || void 0 === AK || AK.delete(aK));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = sw(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let KK;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), KK = this.hasActiveOperations() ? sw() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: KK
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Da(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Da(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(KK) {
        KK && clearTimeout(KK)
      }
    };

    function Da(KK, wK, iK) {
      return KK && clearTimeout(KK), KK = setTimeout((() => {
        wK()
      }), iK)
    }
    let Ja;
    const Ma = new Set,
      Oa = new Map;
    let da, fa, ea, oa, Fa, Za, xa, ya, za = !1;
    var Sa = class extends ii {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ai
      }
      initialize() {
        const KK = ta(),
          wK = Va(),
          iK = function() {
            function KK(KK, wK) {
              const iK = null !== wK && void 0 !== wK ? wK : location.href;
              iK !== fa && (da.notify({
                type: "url-change",
                from: fa,
                to: iK,
                trigger: KK
              }), fa = iK)
            }
            if (da || (da = new Yi, fa = location.href), !za)
              if ("navigation" in window && "NavigateEvent" in window) {
                xa = wK => {
                  try {
                    const iK = null === wK || void 0 === wK ? void 0 : wK.destination;
                    (null === iK || void 0 === iK ? void 0 : iK.sameDocument) && "string" === typeof iK.url && KK("navigate", iK.url)
                  } catch (iK) {}
                }, window.navigation.addEventListener("navigate", xa);
                const wK = window.NavigateEvent;
                wK && wK.prototype && "function" === typeof wK.prototype.intercept && (ya || (ya = wK.prototype.intercept), wK.prototype.intercept = function(wK) {
                  try {
                    const wK = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      iK = null === this || void 0 === this ? void 0 : this.destination;
                    wK && iK && !1 === iK.sameDocument && "string" === typeof iK.url && KK("navigate-intercept", iK.url)
                  } catch (iK) {}
                  return ya.call(this, wK)
                }), za = !0
              } else ea || (ea = window.history.pushState), window.history.pushState = function() {
                for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
                const aK = ea.apply(window.history, iK);
                return KK("pushState"), aK
              }, oa || (oa = window.history.replaceState), window.history.replaceState = function() {
                for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
                const aK = oa.apply(window.history, iK);
                return KK("replaceState"), aK
              }, Fa = () => KK("popstate"), Za = () => KK("hashchange"), window.addEventListener("popstate", Fa), window.addEventListener("hashchange", Za), za = !0;
            return da
          }(),
          pK = (aK = ["pointerdown", "keydown"], Ja || (Ja = new Yi), aK.forEach((KK => {
            if (!Ma.has(KK)) {
              const wK = () => {
                Ja.notify({
                  type: "interaction",
                  name: KK
                })
              };
              window.addEventListener(KK, wK), Ma.add(KK), Oa.set(KK, wK)
            }
          })), Ja);
        var aK;
        const AK = new Ca((new Yi).merge(KK, wK, iK), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: KK => function(KK) {
            return KK.type === Pi
          }(KK) ? KK.request.requestId : void 0,
          isOperationEnd: KK => function(KK) {
            return KK.type === ui
          }(KK) ? KK.request.requestId : void 0
        });
        AK.filter((KK => "tracking-ended" === KK.message)).subscribe((KK => {
          var wK, iK;
          if ((null === (wK = KK.events) || void 0 === wK ? void 0 : wK.some((KK => "url-change" === KK.type))) && (null === (iK = KK.events) || void 0 === iK ? void 0 : iK.some((KK => "dom-mutation" === KK.type)))) {
            var pK;
            const wK = null === (pK = KK.events) || void 0 === pK ? void 0 : pK.find((KK => "url-change" === KK.type));
            tK.api.pushEvent("faro.navigation", {
              fromUrl: null === wK || void 0 === wK ? void 0 : wK.from,
              toUrl: null === wK || void 0 === wK ? void 0 : wK.to,
              sameDocument: String(!0),
              duration: KK.duration
            })
          }
        })), pK.subscribe((() => {
          AK.startTracking()
        }))
      }
    };

    function ma() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const wK = [new Na, new ei, new ep, new Ai, new Fi, new Sa];
      return !1 !== KK.enablePerformanceInstrumentation && wK.unshift(new lp), !1 !== KK.enableContentSecurityPolicyInstrumentation && wK.push(new ba), !1 !== KK.captureConsole && wK.push(new di), wK
    }
    var Ta = iK(11310);
    let Ga, Ea;

    function ka() {
      const KK = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Ga === KK && Ea || (Ea = new Ta.UAParser(KK).getResult(), Ga = KK), Ea
    }
    const la = () => {
        const {
          browser: KK,
          os: wK,
          ua: iK
        } = ka(), {
          name: pK,
          version: aK
        } = KK, {
          name: AK,
          version: XK
        } = wK, VK = navigator.language, rK = iK.includes("Mobi"), QK = function() {
          if (!pK || !aK) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== pK && void 0 !== pK ? pK : oi,
            version: null !== aK && void 0 !== aK ? aK : oi,
            os: `${null!==AK&&void 0!==AK?AK:oi} ${null!==XK&&void 0!==XK?XK:oi}`,
            userAgent: null !== iK && void 0 !== iK ? iK : oi,
            language: null !== VK && void 0 !== VK ? VK : oi,
            mobile: rK,
            brands: null !== QK && void 0 !== QK ? QK : oi,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      na = () => {
        const {
          name: KK,
          version: wK
        } = ka().os;
        if (!KK && !wK) return {};
        const iK = {};
        return KK && (iK.name = KK), wK && (iK.version = wK), {
          os: iK
        }
      };

    function Ba(KK) {
      var wK, iK, pK;
      return {
        id: null !== (wK = null === (iK = tK.config) || void 0 === iK || null === (iK = iK.sessionTracking) || void 0 === iK || null === (pK = iK.generateSessionId) || void 0 === pK ? void 0 : pK.call(iK)) && void 0 !== wK ? wK : Pw(),
        attributes: KK
      }
    }
    const KA = () => ({
      sdk: {
        name: "faro-web",
        version: ai
      }
    });
    var wA = class extends wi {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let iA = function(KK) {
      return KK.EXCEPTION = "exception", KK.LOG = "log", KK.MEASUREMENT = "measurement", KK.TRACE = "trace", KK.EVENT = "event", KK
    }({});
    const pA = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function aA(KK, wK) {
      var iK, pK;
      if (void 0 === wK) return KK;
      if (void 0 === KK) return {
        resourceSpans: wK
      };
      const aK = null === (iK = KK.resourceSpans) || void 0 === iK ? void 0 : iK[0];
      if (void 0 === aK) return KK;
      const AK = (null === aK || void 0 === aK ? void 0 : aK.scopeSpans) || [],
        XK = (null === wK || void 0 === wK || null === (pK = wK[0]) || void 0 === pK ? void 0 : pK.scopeSpans) || [];
      return Bw(Bw({}, KK), {}, {
        resourceSpans: [Bw(Bw({}, aK), {}, {
          scopeSpans: [...AK, ...XK]
        })]
      })
    }

    function AA(KK) {
      let wK = {
        meta: {}
      };
      return void 0 !== KK[0] && (wK.meta = KK[0].meta), KK.forEach((KK => {
        switch (KK.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const iK = pA[KK.type],
              pK = wK[iK];
            wK = Bw(Bw({}, wK), {}, {
              [iK]: void 0 === pK ? [KK.payload] : [...pK, KK.payload]
            });
            break
          }
          case "trace":
            wK = Bw(Bw({}, wK), {}, {
              traces: aA(wK.traces, KK.payload.resourceSpans)
            })
        }
      })), wK
    }
    var XA = class extends wA {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = KK, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ai
      }
      send(KK) {
        var wK;
        return this.unpatchedConsole[null !== (wK = this.options.level) && void 0 !== wK ? wK : qi.DEBUG]("New event", AA([KK]))
      }
    };
    const VA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      rA = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      QA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      WA = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      UA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      vA = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function sA(KK) {
      let {
        weekday: wK,
        day: iK,
        month: pK,
        year: aK,
        hour: AK,
        minute: XK,
        second: VK
      } = KK;
      if (aK < 1900 || iK < 1 || AK > 23 || XK > 59 || VK > 60) return;
      const rK = 60 === VK,
        QK = new Date(0);
      return QK.setUTCFullYear(aK, pK, iK), QK.setUTCHours(AK, XK, rK ? 59 : VK, 0), QK.getUTCDay() === wK && QK.getUTCDate() === iK && QK.getUTCMonth() === pK && QK.getUTCFullYear() === aK && QK.getUTCHours() === AK && QK.getUTCMinutes() === XK && QK.getUTCSeconds() === (rK ? 59 : VK) ? QK.getTime() + (rK ? 1e3 : 0) : void 0
    }
    var jA = class {
      constructor(KK) {
        this.options = KK, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var KK = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const wK = this.sequence++;
        let iK = !1;
        return {
          deliver: function() {
            var iK = Ep((function*(iK) {
              const pK = KK.options.getNow();
              let aK, AK = 0;
              for (;;) {
                var XK, VK, rK;
                const QK = KK.options.retry.maxAttempts - AK,
                  WK = yield KK.runAttempt((() => iK(QK, KK.unloading)), AK > 0);
                if (AK += WK.attemptsMade, "success" === WK.kind) return {
                  kind: "success",
                  attempts: AK,
                  elapsedTimeMs: KK.options.getNow() - pK
                };
                if (aK = WK.failure, "terminal" === WK.kind || KK.unloading) return {
                  kind: "terminal",
                  attempts: AK,
                  elapsedTimeMs: KK.options.getNow() - pK,
                  failure: aK
                };
                if (AK >= KK.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: AK,
                  elapsedTimeMs: KK.options.getNow() - pK,
                  failure: aK,
                  reason: "retries-exhausted"
                };
                if (null != WK.retryAfterMs && WK.retryAfterMs > KK.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: AK,
                  elapsedTimeMs: KK.options.getNow() - pK,
                  failure: aK,
                  reason: "retry-after-too-long"
                };
                const UK = Math.min(null !== (XK = WK.retryAfterMs) && void 0 !== XK ? XK : KK.options.retry.initialBackoffMs * Math.pow(KK.options.retry.backoffMultiplier, AK - 1), KK.options.retry.maxBackoffMs);
                if (null === (VK = (rK = KK.options).onRetry) || void 0 === VK || VK.call(rK, UK, AK + 1), yield KK.waitForTurn(wK, UK)) {
                  const wK = KK.options.retry.maxAttempts - AK,
                    aK = yield KK.runAttempt((() => iK(wK, !0)));
                  return AK += aK.attemptsMade, {
                    kind: "success" === aK.kind ? "success" : "terminal",
                    attempts: AK,
                    elapsedTimeMs: KK.options.getNow() - pK,
                    failure: "success" === aK.kind ? void 0 : aK.failure
                  }
                }
              }
            }));
            return function(KK) {
              return iK.apply(this, arguments)
            }
          }(),
          release: () => {
            iK || (iK = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const KK = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const wK of KK) wK.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((iK, pK) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const wK = () => {
                this.inProgress--, this.runNextAttempt()
              };
              KK().then((KK => {
                wK(), iK(KK)
              }), (KK => {
                wK(), pK(KK)
              }))
            },
            isRedelivery: wK
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const KK = this.options.getNow(),
            wK = this.attemptQueue.findIndex((wK => {
              let {
                isRedelivery: iK
              } = wK;
              return this.unloading || !iK || KK >= this.nextSendAt
            }));
          if (wK < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - KK)));
          const [iK] = this.attemptQueue.splice(wK, 1);
          iK.isRedelivery && !this.unloading && (this.nextSendAt = KK + 1), iK.run()
        }
      }
      waitForTurn(KK, wK) {
        const iK = Math.min(wK * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((wK => {
          this.waiting.push({
            sequence: KK,
            readyAt: this.options.getNow() + iK,
            resolve: wK
          }), this.waiting.sort(((KK, wK) => KK.readyAt === wK.readyAt ? KK.sequence - wK.sequence : KK.readyAt - wK.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const KK = this.waiting[0],
          wK = KK.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const wK = this.waiting.indexOf(KK);
          wK >= 0 && this.waiting.splice(wK, 1), KK.resolve(!1), this.scheduleNext()
        }), Math.max(0, wK - this.options.getNow()))
      }
    };

    function tA(KK, wK) {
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
        for (pK = 0; pK < AK.length; pK++) iK = AK[pK], wK.includes(iK) || {}.propertyIsEnumerable.call(KK, iK) && (aK[iK] = KK[iK])
      }
      return aK
    }

    function RA(KK) {
      const {
        size: wK,
        concurrency: iK
      } = KK, pK = [];
      let aK = 0;
      const AK = () => {
        if (aK < iK && pK.length) {
          const {
            producer: KK,
            resolve: wK,
            reject: iK
          } = pK.shift();
          aK++, KK().then((KK => {
            aK--, AK(), wK(KK)
          }), (KK => {
            aK--, AK(), iK(KK)
          }))
        }
      };
      return {
        add: KK => {
          if (pK.length + aK >= wK) throw new Error("Task buffer full");
          return new Promise(((wK, iK) => {
            pK.push({
              producer: KK,
              resolve: wK,
              reject: iK
            }), AK()
          }))
        }
      }
    }
    const cA = ["headers"],
      PA = ["keepalive", "signal"],
      uA = new Set([408, 425, 429, 500, 502, 503, 504]),
      YA = new Set([429, 503]);
    let qA = 0,
      gA = 0;
    var IA = class extends Error {};
    var LA = class extends wA {
      constructor(KK) {
        var wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK;
        super(), this.options = KK, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ai, this.pendingCustomSends = 0, this.getNow = null !== (wK = KK.getNow) && void 0 !== wK ? wK : Date.now, this.requestTimeoutMs = null !== (iK = KK.requestTimeoutMs) && void 0 !== iK ? iK : 1e4, this.compressionEnabled = null !== (pK = KK.requestCompression) && void 0 !== pK && pK && "undefined" !== typeof CompressionStream, KK.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new jA({
          bufferSize: null !== (aK = KK.bufferSize) && void 0 !== aK ? aK : 30,
          concurrency: null !== (AK = KK.concurrency) && void 0 !== AK ? AK : 5,
          retry: {
            maxAttempts: null !== (XK = null === (VK = KK.retry) || void 0 === VK ? void 0 : VK.maxAttempts) && void 0 !== XK ? XK : 3,
            initialBackoffMs: null !== (rK = null !== (QK = null === (WK = KK.retry) || void 0 === WK ? void 0 : WK.initialBackoffMs) && void 0 !== QK ? QK : KK.defaultRateLimitBackoffMs) && void 0 !== rK ? rK : 1e3,
            maxBackoffMs: null !== (UK = null === (vK = KK.retry) || void 0 === vK ? void 0 : vK.maxBackoffMs) && void 0 !== UK ? UK : 3e4,
            backoffMultiplier: null !== (sK = null === (jK = KK.retry) || void 0 === jK ? void 0 : jK.backoffMultiplier) && void 0 !== sK ? sK : 2
          },
          getNow: this.getNow,
          getRandom: null !== (tK = KK.getRandom) && void 0 !== tK ? tK : Math.random,
          onRetry: (KK, wK) => {
            this.logDebug(`Retrying failed request after ${KK}ms. Attempt ${wK}.`)
          }
        }), this.customPromiseBuffer = RA({
          size: null !== (RK = KK.bufferSize) && void 0 !== RK ? RK : 30,
          concurrency: null !== (cK = KK.concurrency) && void 0 !== cK ? cK : 5
        }), this.defaultPromiseBuffer = {
          add: KK => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(KK);
            const wK = this.deliveryQueue.reserve();
            if (!wK) throw new Error("Task buffer full");
            return this.runBufferedTask(wK, KK)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (KK => {
          KK.persisted && this.deliveryQueue.resume()
        })))
      }
      send(KK) {
        var wK = this;
        return Ep((function*() {
          const iK = wK.promiseBuffer;
          if (iK !== wK.defaultPromiseBuffer || iK.add !== wK.defaultBufferAdd) {
            wK.pendingCustomSends++;
            try {
              yield iK.add((() => wK.deliver(KK)))
            } catch (pK) {
              wK.logError("Permanent delivery failure", {
                error: pK,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              wK.pendingCustomSends--
            }
          } else yield wK.deliver(KK)
        }))()
      }
      runBufferedTask(KK, wK) {
        return Ep((function*() {
          let iK;
          try {
            return yield KK.deliver(Ep((function*() {
              return iK = yield wK(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), iK
          } finally {
            KK.release()
          }
        }))()
      }
      deliver(KK) {
        var wK = this;
        return Ep((function*() {
          const iK = wK.deliveryQueue.reserve();
          if (iK) try {
            const pK = yield wK.prepareRequest(KK), aK = yield iK.deliver(((KK, iK) => wK.performAttempt(pK, KK, iK)));
            "terminal" === aK.kind && wK.logError("retries-exhausted" === aK.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Ww(Ww({}, aK.failure), {}, {
              reason: aK.reason,
              attempts: aK.attempts,
              elapsedTimeMs: aK.elapsedTimeMs
            }))
          } catch (pK) {
            wK.logError("Permanent delivery failure", {
              error: pK,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            iK.release()
          } else wK.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var KK;
        return [this.options.url].concat(null !== (KK = this.config.ignoreUrls) && void 0 !== KK ? KK : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(KK) {
        var wK = this;
        return Ep((function*() {
          var iK, pK;
          const aK = AA(KK),
            AK = null === (iK = aK.meta.session) || void 0 === iK ? void 0 : iK.id,
            XK = JSON.stringify(aK),
            VK = null !== (pK = wK.options.requestOptions) && void 0 !== pK ? pK : {},
            {
              headers: rK = {}
            } = VK,
            QK = tA(VK, cA),
            {
              keepalive: WK,
              signal: UK
            } = QK,
            vK = tA(QK, PA),
            sK = {};
          for (const [KK, wK] of Object.entries(rK)) sK[KK] = "function" === typeof wK ? yield wK(): wK;
          let jK = XK,
            tK = function(KK) {
              return "undefined" === typeof TextEncoder ? KK.length : (new TextEncoder).encode(KK).byteLength
            }(XK);
          const RK = {};
          return wK.compressionEnabled && (jK = yield wK.compress(XK), tK = jK.size, RK["Content-Encoding"] = "gzip"), {
            bodySize: tK,
            sessionId: AK,
            requestInit: Ww({
              method: "POST",
              headers: Ww(Ww(Ww(Ww(Ww({
                "Content-Type": "application/json"
              }, RK), sK), wK.options.apiKey ? {
                "x-api-key": wK.options.apiKey
              } : {}), AK ? {
                "x-faro-session-id": AK
              } : {}), {}, {
                "Idempotency-Key": Pw(20)
              }),
              body: jK
            }, vK)
          }
        }))()
      }
      performAttempt(KK, wK, iK) {
        var pK = this;
        return Ep((function*() {
          var aK;
          const AK = null === (aK = pK.options.requestOptions) || void 0 === aK ? void 0 : aK.signal;
          if (null === AK || void 0 === AK ? void 0 : AK.aborted) return {
            kind: "terminal",
            failure: {
              error: AK.reason
            },
            attemptsMade: 0
          };
          let XK = 0;
          try {
            var VK;
            const aK = yield pK.fetchWithKeepaliveFallback(KK.requestInit, KK.bodySize, !!iK || (null === (VK = pK.options.requestOptions) || void 0 === VK ? void 0 : VK.keepalive), wK, (() => XK++));
            if (pK.handleResponse(aK, KK.sessionId), aK.status >= 200 && aK.status < 300) return {
              kind: "success",
              attemptsMade: XK
            };
            const AK = {
              status: aK.status
            };
            return !uA.has(aK.status) || iK ? {
              kind: "terminal",
              failure: AK,
              attemptsMade: XK
            } : {
              kind: "retry",
              failure: AK,
              attemptsMade: XK,
              retryAfterMs: YA.has(aK.status) ? pK.getRetryAfterDelayMs(aK) : void 0
            }
          } catch (rK) {
            const KK = {
              error: rK
            };
            return (null === AK || void 0 === AK ? void 0 : AK.aborted) || !pK.isFetchNetworkError(rK) || iK ? {
              kind: "terminal",
              failure: KK,
              attemptsMade: XK
            } : {
              kind: "retry",
              failure: KK,
              attemptsMade: XK
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(KK, wK, iK, pK, aK) {
        var AK = this;
        return Ep((function*() {
          const XK = AK.getNow(),
            VK = AK.reserveKeepalive(wK, iK);
          try {
            return yield AK.fetchWithTimeout(Ww(Ww({}, KK), {}, {
              keepalive: VK.keepalive
            }), AK.requestTimeoutMs, aK)
          } catch (QK) {
            var rK;
            if (VK.keepalive && pK > 1 && AK.isFetchNetworkError(QK) && !(QK instanceof IA) && !(null === (rK = AK.options.requestOptions) || void 0 === rK || null === (rK = rK.signal) || void 0 === rK ? void 0 : rK.aborted)) {
              AK.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const wK = AK.requestTimeoutMs - (AK.getNow() - XK);
              return AK.fetchWithTimeout(Ww(Ww({}, KK), {}, {
                keepalive: !1
              }), wK, aK)
            }
            throw QK
          } finally {
            VK.release()
          }
        }))()
      }
      fetchWithTimeout(KK, wK, iK) {
        var pK = this;
        return Ep((function*() {
          var aK;
          const AK = null === (aK = pK.options.requestOptions) || void 0 === aK ? void 0 : aK.signal;
          if (pK.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return iK(), fetch(pK.options.url, Ww(Ww({}, KK), {}, {
            signal: AK
          }));
          if (wK <= 0) throw new IA("Request timed out");
          const XK = new AbortController,
            VK = () => XK.abort(null === AK || void 0 === AK ? void 0 : AK.reason);
          null === AK || void 0 === AK || AK.addEventListener("abort", VK, {
            once: !0
          });
          let rK = !1;
          const QK = setTimeout((() => {
            rK = !0, XK.abort()
          }), wK);
          try {
            return iK(), yield fetch(pK.options.url, Ww(Ww({}, KK), {}, {
              signal: XK.signal
            }))
          } catch (WK) {
            if (rK && !(null === AK || void 0 === AK ? void 0 : AK.aborted)) throw new IA("Request timed out");
            throw WK
          } finally {
            clearTimeout(QK), null === AK || void 0 === AK || AK.removeEventListener("abort", VK)
          }
        }))()
      }
      getRetryAfterDelayMs(KK) {
        const wK = KK.headers.get("Retry-After");
        if (!wK) return;
        if (/^\d+$/.test(wK)) {
          const KK = 1e3 * Number(wK);
          return Number.isFinite(KK) ? KK : Number.POSITIVE_INFINITY
        }
        const iK = this.getNow(),
          pK = function(KK, wK) {
            const iK = VA.exec(KK);
            if (iK) {
              const [, KK, wK, pK, aK, AK, XK, VK] = iK;
              return sA({
                weekday: WA.indexOf(KK),
                day: Number(wK),
                month: vA.indexOf(pK),
                year: Number(aK),
                hour: Number(AK),
                minute: Number(XK),
                second: Number(VK)
              })
            }
            const pK = rA.exec(KK);
            if (pK) {
              const [, KK, iK, XK, VK, rK, QK, WK] = pK, UK = new Date(wK);
              if (Number.isNaN(UK.getTime())) return;
              const vK = UK.getUTCFullYear();
              let sK = 100 * Math.floor(vK / 100) + Number(VK);
              sK < vK && (sK += 100);
              const jK = vA.indexOf(XK),
                tK = {
                  month: jK,
                  day: Number(iK),
                  hour: Number(rK),
                  minute: Number(QK),
                  second: Number(WK),
                  millisecond: 0
                },
                RK = {
                  month: UK.getUTCMonth(),
                  day: UK.getUTCDate(),
                  hour: UK.getUTCHours(),
                  minute: UK.getUTCMinutes(),
                  second: UK.getUTCSeconds(),
                  millisecond: UK.getUTCMilliseconds()
                };
              return (sK > vK + 50 || sK === vK + 50 && (AK = RK, ((aK = tK).month - AK.month || aK.day - AK.day || aK.hour - AK.hour || aK.minute - AK.minute || aK.second - AK.second || aK.millisecond - AK.millisecond) > 0)) && (sK -= 100), sA({
                weekday: UA.indexOf(KK),
                day: Number(iK),
                month: jK,
                year: sK,
                hour: Number(rK),
                minute: Number(QK),
                second: Number(WK)
              })
            }
            var aK, AK;
            const XK = QA.exec(KK);
            if (!XK) return;
            const [, VK, rK, QK, WK, UK, vK, sK, jK] = XK;
            return sA({
              weekday: WA.indexOf(VK),
              day: Number(null !== QK && void 0 !== QK ? QK : WK),
              month: vA.indexOf(rK),
              year: Number(jK),
              hour: Number(UK),
              minute: Number(vK),
              second: Number(sK)
            })
          }(wK, iK);
        return null == pK ? void 0 : Math.max(0, pK - iK)
      }
      reserveKeepalive(KK, wK) {
        if (!1 === wK || KK > 6e4 || qA + KK > 6e4 || gA >= 9) return {
          keepalive: !1,
          release: Sw
        };
        qA += KK, gA++;
        let iK = !1;
        return {
          keepalive: !0,
          release: () => {
            iK || (iK = !0, qA -= KK, gA--)
          }
        }
      }
      handleResponse(KK, wK) {
        202 === KK.status && "invalid" === KK.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), wK), KK.text().catch(Sw)
      }
      isFetchNetworkError(KK) {
        return KK instanceof TypeError || KK instanceof IA || KK instanceof DOMException && "AbortError" === KK.name
      }
      compress(KK) {
        return Ep((function*() {
          const wK = [],
            iK = new ReadableStream({
              start(wK) {
                wK.enqueue((new TextEncoder).encode(KK)), wK.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: KK,
              value: pK
            } = yield iK.read();
            if (KK) return new Blob(wK);
            wK.push(pK)
          }
        }))()
      }
      extendFaroSession(KK, wK, iK) {
        var pK, aK;
        const AK = KK.sessionTracking;
        if (!(null === AK || void 0 === AK ? void 0 : AK.enabled)) return void wK("Session expired.");
        const {
          fetchUserSession: XK,
          storeUserSession: VK
        } = zw(AK), rK = null === (pK = this.metas.value.session) || void 0 === pK ? void 0 : pK.id, QK = null === (aK = XK()) || void 0 === aK ? void 0 : aK.sessionId;
        iK && iK === rK && iK === QK ? (Dw({
          fetchUserSession: XK,
          storeUserSession: VK
        })({
          forceSessionExtend: !0
        }), wK("Session expired; created new session.")) : wK("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const HA = () => {
      const KK = window.k6;
      return {
        k6: Ww({
          isK6Browser: !0
        }, (null === KK || void 0 === KK ? void 0 : KK.testRunId) && {
          testRunId: null === KK || void 0 === KK ? void 0 : KK.testRunId
        })
      }
    };
    let hA, NA;

    function bA() {
      let {
        generatePageId: KK,
        initialPageMeta: wK
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const iK = location.href;
        return bK(KK) && hA !== iK && (hA = iK, NA = KK(location)), {
          page: Ww(Ww({
            url: iK
          }, NA ? {
            id: NA
          } : {}), wK)
        }
      }
    }

    function CA() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ki,
        wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const iK = Tw;
      return wK > 0 && (iK.error = wK >= 1 ? function() {
        for (var wK = arguments.length, pK = new Array(wK), aK = 0; aK < wK; aK++) pK[aK] = arguments[aK];
        KK.error(`${iK.prefix}\n`, ...pK)
      } : Sw, iK.warn = wK >= 2 ? function() {
        for (var wK = arguments.length, pK = new Array(wK), aK = 0; aK < wK; aK++) pK[aK] = arguments[aK];
        KK.warn(`${iK.prefix}\n`, ...pK)
      } : Sw, iK.info = wK >= 3 ? function() {
        for (var wK = arguments.length, pK = new Array(wK), aK = 0; aK < wK; aK++) pK[aK] = arguments[aK];
        KK.info(`${iK.prefix}\n`, ...pK)
      } : Sw, iK.debug = wK >= 4 ? function() {
        for (var wK = arguments.length, pK = new Array(wK), aK = 0; aK < wK; aK++) pK[aK] = arguments[aK];
        KK.debug(`${iK.prefix}\n`, ...pK)
      } : Sw), iK
    }
    const DA = "faro",
      JA = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      MA = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function OA(KK) {
      var wK, iK, aK, AK, XK, VK;
      const rK = [],
        WK = CA(KK.unpatchedConsole, KK.internalLoggerLevel);
      KK.transports ? ((KK.url || KK.apiKey) && WK.error('if "transports" is defined, "url" and "apiKey" should not be defined'), rK.push(...KK.transports)) : KK.url ? rK.push(new LA({
        url: KK.url,
        apiKey: KK.apiKey,
        requestCompression: KK.requestCompression
      })) : WK.error('either "url" or "transports" must be defined');
      const {
        dedupe: UK = !0,
        eventDomain: vK = pK,
        globalObjectKey: sK = DA,
        instrumentations: jK = ma(),
        internalLoggerLevel: tK = Gw,
        isolate: RK = !1,
        logArgsSerializer: cK = Oi,
        metas: PK = fA(KK),
        paused: uK = !1,
        preventGlobalExposure: YK = !1,
        unpatchedConsole: qK = Ki,
        url: gK,
        experimental: IK
      } = KK, LK = tA(KK, MA), HK = null !== (wK = null === IK || void 0 === IK ? void 0 : IK.trackNavigation) && void 0 !== wK && wK, hK = {
        dataAttributeName: wa(null !== (iK = null === (aK = KK.userActionsInstrumentation) || void 0 === aK ? void 0 : aK.dataAttributeName) && void 0 !== iK ? iK : np),
        excludeItem: null === (AK = KK.userActionsInstrumentation) || void 0 === AK ? void 0 : AK.excludeItem,
        initialActivityTimeout: ia(null === (XK = KK.userActionsInstrumentation) || void 0 === XK ? void 0 : XK.initialActivityTimeout, 100, (KK => WK.warn(KK)))
      };
      return Ww(Ww({}, LK), {}, {
        batching: Ww(Ww({}, JA), KK.batching),
        dedupe: UK,
        globalObjectKey: sK,
        instrumentations: dA(jK, KK),
        internalLoggerLevel: tK,
        isolate: RK,
        logArgsSerializer: cK,
        metas: PK,
        parseStacktrace: ci,
        paused: uK,
        preventGlobalExposure: YK,
        transports: rK,
        unpatchedConsole: qK,
        eventDomain: vK,
        ignoreUrls: [...null !== (VK = KK.ignoreUrls) && void 0 !== VK ? VK : [], ...gK ? [gK] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Ww(Ww(Ww({}, QK), KK.sessionTracking), eA({
          trackGeolocation: KK.trackGeolocation,
          sessionTracking: KK.sessionTracking
        })),
        userActionsInstrumentation: hK,
        experimental: {
          trackNavigation: HK
        }
      })
    }

    function dA(KK, wK) {
      let {
        experimental: iK
      } = wK;
      var pK;
      const aK = null !== (pK = null === iK || void 0 === iK ? void 0 : iK.trackNavigation) && void 0 !== pK && pK;
      return KK.filter((KK => !("@grafana/faro-web-sdk:instrumentation-navigation" === KK.name && !aK)))
    }

    function fA(KK) {
      var wK, iK, pK;
      const {
        page: aK,
        generatePageId: AK
      } = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.pageTracking) && void 0 !== wK ? wK : {}, XK = [la, na, bA({
        generatePageId: AK,
        initialPageMeta: aK
      }), ...null !== (iK = KK.metas) && void 0 !== iK ? iK : [], KA];
      return NK(null === (pK = window) || void 0 === pK ? void 0 : pK.k6) ? [...XK, HA] : XK
    }

    function eA(KK) {
      let {
        trackGeolocation: wK,
        sessionTracking: iK
      } = KK;
      var pK;
      const aK = {};
      return HK(wK) && (aK.geoLocationTrackingEnabled = wK), TK(aK) ? {} : {
        session: Ww(Ww({}, null !== (pK = null === iK || void 0 === iK ? void 0 : iK.session) && void 0 !== pK ? pK : {}), {}, {
          overrides: aK
        })
      }
    }
    const oA = new WeakSet;

    function FA(KK) {
      return oA.add(KK), KK
    }

    function ZA(KK, wK) {
      if (KK.capture) return FA(KK.capture(wK));
      const iK = FA(KK.value);
      return null === wK || void 0 === wK || wK(), iK
    }

    function xA(KK) {
      const wK = `__faroBundleId_${KK}`,
        iK = null === WK || void 0 === WK ? void 0 : WK[wK];
      if ("string" === typeof iK && "" !== iK) return iK;
      const pK = "undefined" !== typeof window ? window[wK] : void 0;
      return "string" === typeof pK && "" !== pK ? pK : void 0
    }

    function yA(KK) {
      var wK, iK;
      const pK = KK.config.app.name,
        aK = pK ? function(KK) {
          return null === WK || void 0 === WK ? void 0 : WK[`__faroGitHash_${KK}`]
        }(pK) : void 0,
        AK = {
          sdk: {
            version: ai,
            name: "faro"
          },
          app: Bw({
            bundleId: pK && xA(pK)
          }, void 0 !== aK ? {
            gitHash: aK
          } : {})
        },
        XK = null === (wK = KK.config.sessionTracking) || void 0 === wK ? void 0 : wK.session;
      XK && KK.api.setSession(XK), KK.config.app && (AK.app = Bw(Bw({}, KK.config.app), AK.app)), KK.config.user && (AK.user = KK.config.user), KK.config.view && (AK.view = KK.config.view), KK.metas.add(AK, ...null !== (iK = KK.config.metas) && void 0 !== iK ? iK : [])
    }
    var zA = class {
      constructor(KK, wK) {
        var iK, pK;
        this.signalBuffer = [], this.itemLimit = null !== (iK = null === wK || void 0 === wK ? void 0 : wK.itemLimit) && void 0 !== iK ? iK : 50, this.sendTimeout = null !== (pK = null === wK || void 0 === wK ? void 0 : wK.sendTimeout) && void 0 !== pK ? pK : 250, this.paused = (null === wK || void 0 === wK ? void 0 : wK.paused) || !1, this.sendFn = KK, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(KK) {
        this.paused || (this.signalBuffer.push(KK), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(KK) {
        const wK = new Map;
        return KK.forEach((KK => {
          const iK = JSON.stringify(KK.meta);
          let pK = wK.get(iK);
          pK = void 0 === pK ? [KK] : [...pK, KK], wK.set(iK, pK)
        })), Array.from(wK.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const KK = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(KK).forEach(this.sendFn)
        } catch (wK) {
          throw this.signalBuffer = [...KK, ...this.signalBuffer], this.trimBufferToLimit(), wK
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function SA(KK, wK, iK, pK) {
      var aK;
      wK.debug("Initializing transports");
      const AK = [];
      let XK = [];
      const VK = KK => {
        let wK = KK;
        for (const pK of XK) {
          const KK = wK.map(pK).filter(Boolean);
          if (0 === KK.length) return [];
          wK = mA(KK, iK)
        }
        return wK
      };
      let rK;
      (null === (aK = iK.batching) || void 0 === aK ? void 0 : aK.enabled) && (rK = new zA((KK => {
        const iK = VK(KK);
        if (0 !== iK.length)
          for (const pK of AK) wK.debug(`Transporting item using ${pK.name}\n`, iK), pK.isBatched() && pK.send(iK)
      }), {
        sendTimeout: iK.batching.sendTimeout,
        itemLimit: iK.batching.itemLimit,
        paused: iK.paused
      }));
      return {
        add: function() {
          wK.debug("Adding transports");
          for (var aK = arguments.length, XK = new Array(aK), VK = 0; VK < aK; VK++) XK[VK] = arguments[VK];
          XK.forEach((aK => {
            wK.debug(`Adding "${aK.name}" transport`), AK.some((KK => KK === aK)) ? wK.warn(`Transport ${aK.name} is already added`) : (aK.unpatchedConsole = KK, aK.internalLogger = wK, aK.config = iK, aK.metas = pK, AK.push(aK))
          }))
        },
        addBeforeSendHooks: function() {
          wK.debug("Adding beforeSendHooks\n", XK);
          for (var KK = arguments.length, iK = new Array(KK), pK = 0; pK < KK; pK++) iK[pK] = arguments[pK];
          iK.forEach((KK => {
            KK && XK.push(KK)
          }))
        },
        getBeforeSendHooks: () => [...XK],
        execute: KK => {
          var aK;
          if (!iK.paused && xw(pK).shouldCapture()) {
            if (UK = KK.meta, !oA.has(UK)) {
              var XK, QK, WK;
              const wK = null === (XK = pK.value.session) || void 0 === XK ? void 0 : XK.id,
                aK = ZA(pK);
              if (iK.paused) return;
              const AK = Bw({}, KK.meta);
              (null === (QK = AK.session) || void 0 === QK ? void 0 : QK.id) === wK && (null === (WK = aK.session) || void 0 === WK ? void 0 : WK.id) !== wK && (void 0 === aK.session ? delete AK.session : AK.session = aK.session), KK = Bw(Bw({}, KK), {}, {
                meta: FA(AK)
              })
            }
            var UK;
            (null === (aK = iK.batching) || void 0 === aK ? void 0 : aK.enabled) && (null === rK || void 0 === rK || rK.addItem(KK)), (KK => {
              var pK;
              if ((null === (pK = iK.batching) || void 0 === pK ? void 0 : pK.enabled) && AK.every((KK => KK.isBatched()))) return;
              const [aK] = VK([KK]);
              if (void 0 !== aK)
                for (const VK of AK) {
                  var XK;
                  wK.debug(`Transporting item using ${VK.name}\n`, aK), VK.isBatched() ? (null === (XK = iK.batching) || void 0 === XK ? void 0 : XK.enabled) || VK.send([aK]) : VK.send(aK)
                }
            })(KK)
          }
        },
        isPaused: () => iK.paused,
        pause: () => {
          wK.debug("Pausing transports"), null === rK || void 0 === rK || rK.pause(), iK.paused = !0
        },
        remove: function() {
          wK.debug("Removing transports");
          for (var KK = arguments.length, iK = new Array(KK), pK = 0; pK < KK; pK++) iK[pK] = arguments[pK];
          iK.forEach((KK => {
            wK.debug(`Removing "${KK.name}" transport`);
            const iK = AK.indexOf(KK); - 1 !== iK ? AK.splice(iK, 1) : wK.warn(`Transport "${KK.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var KK = arguments.length, iK = new Array(KK), pK = 0; pK < KK; pK++) iK[pK] = arguments[pK];
          wK.debug("Removing beforeSendHooks"), XK = XK.filter((KK => !iK.includes(KK)))
        },
        get transports() {
          return [...AK]
        },
        unpause: () => {
          wK.debug("Unpausing transports"), null === rK || void 0 === rK || rK.start(), iK.paused = !1
        }
      }
    }

    function mA(KK, wK) {
      if (wK.preserveOriginalError)
        for (const iK of KK) "exception" === iK.type && delete iK.payload.originalError;
      return KK
    }
    let TA = Ki;

    function GA(KK) {
      var wK;
      return TA = null !== (wK = KK.unpatchedConsole) && void 0 !== wK ? wK : TA, TA
    }
    let EA, kA = Tw;

    function lA(KK, wK) {
      return kA = CA(KK, wK.internalLoggerLevel), kA
    }

    function nA(KK) {
      let {
        internalLogger: wK,
        config: iK,
        metas: pK,
        transports: aK,
        tracesApi: AK,
        userActionsApi: XK
      } = KK;
      var VK;
      wK.debug("Initializing exceptions API");
      let rK = null;
      EA = null !== (VK = iK.parseStacktrace) && void 0 !== VK ? VK : EA;
      const QK = KK => {
          wK.debug("Changing stacktrace parser"), EA = null !== KK && void 0 !== KK ? KK : EA
        },
        {
          ignoreErrors: WK = [],
          preserveOriginalError: UK
        } = iK;
      return QK(iK.parseStacktrace), {
        changeStacktraceParser: QK,
        getStacktraceParser: () => EA,
        pushError: function(KK) {
          let {
            skipDedupe: VK,
            stackFrames: QK,
            type: vK,
            context: sK,
            spanContext: jK,
            timestampOverwriteMs: tK,
            originalError: RK,
            fingerprint: cK,
            fatal: PK
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(KK, wK) {
              const {
                message: iK,
                name: pK,
                stack: aK
              } = wK;
              return AK = KK, XK = iK + " " + pK + " " + aK, AK.some((KK => gK(KK) ? XK.includes(KK) : !!XK.match(KK)));
              var AK, XK
            }(WK, null !== RK && void 0 !== RK ? RK : KK)) try {
            var uK, YK;
            if (!xw(pK).shouldCapture()) return;
            const WK = ew(Bw(Bw({}, function(KK) {
                let wK = KK.cause;
                eK(wK) ? wK = KK.cause.toString() : null !== wK && (NK(KK.cause) || CK(KK.cause)) ? wK = fw(KK.cause) : null != wK && (wK = KK.cause.toString());
                return null == wK ? {} : {
                  cause: wK
                }
              }(null !== RK && void 0 !== RK ? RK : KK)), null !== sK && void 0 !== sK ? sK : {})),
              gK = Bw(Bw(Bw(Bw({
                type: vK || KK.name || "Error",
                value: KK.message,
                timestamp: tK ? tw(tK) : jw(),
                trace: jK ? {
                  trace_id: jK.traceId,
                  span_id: jK.spanId
                } : AK.getTraceContext()
              }, TK(WK) ? {} : {
                context: WK
              }), UK ? {
                originalError: RK
              } : {}), cK ? {
                fingerprint: cK
              } : {}), void 0 !== PK ? {
                fatal: PK
              } : {});
            QK = null !== (uK = QK) && void 0 !== uK ? uK : KK.stack ? null === EA || void 0 === EA ? void 0 : EA(KK).frames : void 0, (null === QK || void 0 === QK ? void 0 : QK.length) && (gK.stacktrace = {
              frames: QK
            });
            const IK = {
              type: gK.type,
              value: gK.value,
              stacktrace: gK.stacktrace,
              context: gK.context,
              fingerprint: gK.fingerprint,
              fatal: null !== (YK = gK.fatal) && void 0 !== YK && YK
            };
            if (!VK && iK.dedupe && !qK(rK) && uw(IK, rK)) return void wK.debug("Skipping error push because it is the same as the last one\n", gK);
            const LK = rK,
              HK = ZA(pK);
            if (rK !== LK && !VK && iK.dedupe && uw(IK, rK)) return;
            rK = IK;
            const hK = {
              meta: HK,
              payload: gK,
              type: "exception"
            };
            wK.debug("Pushing exception\n", hK), ha(XK.getActiveUserAction(), hK) || aK.execute(hK)
          } catch (IK) {
            wK.error("Error pushing event", IK)
          }
        }
      }
    }

    function BA(KK, wK, iK, pK, aK) {
      wK.debug("Initializing API");
      let AK = null;
      const XK = function(KK) {
          let {
            transports: wK,
            internalLogger: iK,
            config: pK,
            pushEvent: aK
          } = KK;
          var AK;
          const XK = null === (AK = pK.userActionsInstrumentation) || void 0 === AK ? void 0 : AK.excludeItem;
          let VK;
          const rK = () => VK;
          return {
            startUserAction: (KK, pK, AK) => {
              if (void 0 === rK()) {
                const iK = new La({
                  name: KK,
                  transports: wK,
                  attributes: pK,
                  trigger: (null === AK || void 0 === AK ? void 0 : AK.triggerName) || "faroApiCall",
                  importance: (null === AK || void 0 === AK ? void 0 : AK.importance) || ga.Normal,
                  trackUserActionsExcludeItem: XK,
                  pushEvent: aK
                });
                return iK.filter((KK => [3, 2].includes(KK))).first().subscribe((() => {
                  VK = void 0
                })), Ha.notify({
                  type: qa,
                  userAction: iK,
                  initialActivityTimeout: null === AK || void 0 === AK ? void 0 : AK.initialActivityTimeout
                }), VK = iK, VK
              }
              iK.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: rK
          }
        }({
          transports: aK,
          config: iK,
          internalLogger: wK,
          pushEvent: (KK, iK, pK, aK) => {
            AK ? AK(KK, iK, pK, aK) : wK.warn("pushEventImpl is not initialized. Event dropped:", {
              name: KK,
              attributes: iK,
              domain: pK,
              options: aK
            })
          }
        }),
        VK = function(KK, wK, iK, pK, aK) {
          let AK;
          return wK.debug("Initializing traces API"), {
            getOTEL: () => AK,
            getTraceContext: () => {
              const KK = null === AK || void 0 === AK ? void 0 : AK.trace.getSpanContext(AK.context.active());
              return KK ? {
                trace_id: KK.traceId,
                span_id: KK.spanId
              } : void 0
            },
            initOTEL: (KK, iK) => {
              wK.debug("Initializing OpenTelemetry"), AK = {
                trace: KK,
                context: iK
              }
            },
            isOTELInitialized: () => !!AK,
            pushTraces: KK => {
              try {
                if (!xw(pK).shouldCapture()) return;
                const iK = {
                  type: "trace",
                  payload: KK,
                  meta: ZA(pK)
                };
                wK.debug("Pushing trace\n", iK), aK.execute(iK)
              } catch (iK) {
                wK.error("Error pushing trace\n", iK)
              }
            }
          }
        }(0, wK, 0, pK, aK),
        rK = {
          unpatchedConsole: KK,
          internalLogger: wK,
          userActionsApi: XK,
          config: iK,
          metas: pK,
          transports: aK,
          tracesApi: VK
        },
        QK = function(KK) {
          let {
            internalLogger: wK,
            config: iK,
            metas: pK,
            transports: aK,
            tracesApi: AK,
            userActionsApi: XK
          } = KK, VK = null;
          return {
            pushEvent: function(KK, rK, QK) {
              let {
                skipDedupe: WK,
                spanContext: UK,
                timestampOverwriteMs: vK,
                customPayloadTransformer: sK = KK => KK
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!xw(pK).shouldCapture()) return;
                const jK = ew(rK),
                  tK = sK({
                    name: KK,
                    domain: null !== QK && void 0 !== QK ? QK : iK.eventDomain,
                    attributes: TK(jK) ? void 0 : jK,
                    timestamp: vK ? tw(vK) : jw(),
                    trace: UK ? {
                      trace_id: UK.traceId,
                      span_id: UK.spanId
                    } : AK.getTraceContext()
                  }),
                  RK = {
                    name: tK.name,
                    attributes: tK.attributes,
                    domain: tK.domain
                  };
                if (!WK && iK.dedupe && !qK(VK) && uw(RK, VK)) return void wK.debug("Skipping event push because it is the same as the last one\n", tK);
                const cK = VK,
                  PK = ZA(pK);
                if (VK !== cK && !WK && iK.dedupe && uw(RK, VK)) return;
                VK = RK;
                const uK = {
                  meta: PK,
                  payload: tK,
                  type: "event"
                };
                wK.debug("Pushing event\n", uK), ha(XK.getActiveUserAction(), uK) || aK.execute(uK)
              } catch (jK) {
                wK.error("Error pushing event", jK)
              }
            }
          }
        }(rK);
      return AK = QK.pushEvent, Bw(Bw(Bw(Bw(Bw(Bw(Bw({}, VK), nA(rK)), function(KK) {
        let wK, iK, pK, aK, {
          internalLogger: AK,
          metas: XK
        } = KK;
        AK.debug("Initializing meta API");
        const VK = KK => {
            iK && XK.remove(iK), iK = {
              user: KK
            }, XK.add(iK)
          },
          rK = (KK, iK) => {
            var pK;
            const aK = null === iK || void 0 === iK ? void 0 : iK.overrides,
              AK = aK ? {
                overrides: Bw(Bw({}, null === wK || void 0 === wK || null === (pK = wK.session) || void 0 === pK ? void 0 : pK.overrides), aK)
              } : {};
            wK && XK.remove(wK), wK = {
              session: Bw(Bw({}, TK(KK) ? void 0 : KK), AK)
            }, XK.add(wK)
          },
          QK = (KK, wK) => {
            xw(XK).notifySessionUpdate({
              type: "replace",
              session: KK,
              overrides: null === wK || void 0 === wK ? void 0 : wK.overrides
            }), rK(KK, wK)
          },
          WK = () => XK.value.session,
          UK = () => XK.value.page;
        return {
          setUser: VK,
          resetUser: VK,
          setSession: QK,
          resetSession: QK,
          getSession: WK,
          setView: (KK, wK) => {
            var iK;
            if ((null === wK || void 0 === wK ? void 0 : wK.overrides) && (xw(XK).notifySessionUpdate({
                type: "overrides",
                overrides: wK.overrides
              }), rK(WK(), {
                overrides: wK.overrides
              })), (null === pK || void 0 === pK || null === (iK = pK.view) || void 0 === iK ? void 0 : iK.name) === (null === KK || void 0 === KK ? void 0 : KK.name)) return;
            const aK = pK;
            pK = {
              view: KK
            }, XK.add(pK), aK && XK.remove(aK)
          },
          getView: () => XK.value.view,
          setPage: KK => {
            var wK;
            const iK = gK(KK) ? Bw(Bw({}, null !== (wK = null === aK || void 0 === aK ? void 0 : aK.page) && void 0 !== wK ? wK : UK()), {}, {
              id: KK
            }) : KK;
            aK && XK.remove(aK), aK = {
              page: iK
            }, XK.add(aK)
          },
          getPage: UK
        }
      }(rK)), function(KK) {
        let {
          internalLogger: wK,
          config: iK,
          metas: pK,
          transports: aK,
          tracesApi: AK,
          userActionsApi: XK
        } = KK;
        var VK;
        wK.debug("Initializing logs API");
        let rK = null;
        const QK = null !== (VK = iK.logArgsSerializer) && void 0 !== VK ? VK : Oi;
        return {
          pushLog: function(KK) {
            let {
              context: VK,
              level: WK,
              skipDedupe: UK,
              spanContext: vK,
              timestampOverwriteMs: sK
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!xw(pK).shouldCapture()) return;
              const jK = ew(VK),
                tK = {
                  message: QK(KK),
                  level: null !== WK && void 0 !== WK ? WK : "log",
                  context: TK(jK) ? void 0 : jK,
                  timestamp: sK ? tw(sK) : jw(),
                  trace: vK ? {
                    trace_id: vK.traceId,
                    span_id: vK.spanId
                  } : AK.getTraceContext()
                },
                RK = {
                  message: tK.message,
                  level: tK.level,
                  context: tK.context
                };
              if (!UK && iK.dedupe && !qK(rK) && uw(RK, rK)) return void wK.debug("Skipping log push because it is the same as the last one\n", tK);
              const cK = rK,
                PK = ZA(pK);
              if (rK !== cK && !UK && iK.dedupe && uw(RK, rK)) return;
              rK = RK;
              const uK = {
                type: "log",
                payload: tK,
                meta: PK
              };
              wK.debug("Pushing log\n", uK), ha(XK.getActiveUserAction(), uK) || aK.execute(uK)
            } catch (jK) {
              wK.error("Error pushing log\n", jK)
            }
          }
        }
      }(rK)), function(KK) {
        let {
          internalLogger: wK,
          config: iK,
          metas: pK,
          transports: aK,
          tracesApi: AK,
          userActionsApi: XK
        } = KK;
        wK.debug("Initializing measurements API");
        let VK = null;
        return {
          pushMeasurement: function(KK) {
            let {
              skipDedupe: rK,
              context: QK,
              spanContext: WK,
              timestampOverwriteMs: UK
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!xw(pK).shouldCapture()) return;
              const vK = ew(QK),
                sK = Bw(Bw({}, KK), {}, {
                  trace: WK ? {
                    trace_id: WK.traceId,
                    span_id: WK.spanId
                  } : AK.getTraceContext(),
                  timestamp: UK ? tw(UK) : jw(),
                  context: TK(vK) ? void 0 : vK
                }),
                jK = {
                  type: sK.type,
                  values: sK.values,
                  context: sK.context
                };
              if (!rK && iK.dedupe && !qK(VK) && uw(jK, VK)) return void wK.debug("Skipping measurement push because it is the same as the last one\n", sK);
              const tK = VK,
                RK = ZA(pK);
              if (VK !== tK && !rK && iK.dedupe && uw(jK, VK)) return;
              VK = jK;
              const cK = {
                type: "measurement",
                payload: sK,
                meta: RK
              };
              wK.debug("Pushing measurement\n", cK), ha(XK.getActiveUserAction(), cK) || aK.execute(cK)
            } catch (vK) {
              wK.error("Error pushing measurement\n", vK)
            }
          }
        }
      }(rK)), QK), XK)
    }

    function KX(KK) {
      const wK = GA(KK),
        iK = lA(wK, KK);
      if (jK() && !KK.isolate) return void iK.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      iK.debug("Initializing");
      const pK = function(KK, wK) {
          let iK, pK = [],
            aK = [],
            AK = [],
            XK = 0,
            VK = 0;
          const rK = () => pK.reduce(((KK, wK) => Object.assign(KK, bK(wK) ? wK() : wK)), {}),
            QK = () => {
              if (aK.length) {
                const KK = rK();
                aK.forEach((wK => wK(KK)))
              }
            };
          return {
            add: function() {
              for (var KK = arguments.length, iK = new Array(KK), aK = 0; aK < KK; aK++) iK[aK] = arguments[aK];
              wK.debug("Adding metas\n", iK), pK.push(...iK), QK()
            },
            remove: function() {
              for (var KK = arguments.length, iK = new Array(KK), aK = 0; aK < KK; aK++) iK[aK] = arguments[aK];
              wK.debug("Removing metas\n", iK), pK = pK.filter((KK => !iK.includes(KK))), QK()
            },
            addListener: KK => {
              wK.debug("Adding metas listener\n", KK), aK.push(KK)
            },
            removeListener: KK => {
              wK.debug("Removing metas listener\n", KK), aK = aK.filter((wK => wK !== KK))
            },
            capture: KK => {
              var wK;
              const pK = void 0 !== iK,
                aK = null !== (wK = iK) && void 0 !== wK ? wK : AK;
              pK || (iK = aK, XK = 0, VK = aK.length);
              try {
                for (; XK < VK;) {
                  const KK = aK[XK++];
                  null === KK || void 0 === KK || KK()
                }
                const wK = FA(rK());
                return null === KK || void 0 === KK || KK(), wK
              } finally {
                pK || (iK = void 0)
              }
            },
            addCaptureListener: KK => {
              AK.push(KK)
            },
            removeCaptureListener: KK => {
              AK = AK.filter((wK => wK !== KK))
            },
            get value() {
              return rK()
            }
          }
        }(0, iK),
        aK = SA(wK, iK, KK, pK),
        AK = BA(wK, iK, KK, pK, aK),
        XK = function(KK, wK, iK, pK, aK, AK) {
          wK.debug("Initializing instrumentations");
          const XK = [];
          return {
            add: function() {
              wK.debug("Adding instrumentations");
              for (var VK = arguments.length, rK = new Array(VK), QK = 0; QK < VK; QK++) rK[QK] = arguments[QK];
              rK.forEach((VK => {
                wK.debug(`Adding "${VK.name}" instrumentation`), XK.some((KK => KK.name === VK.name)) ? wK.warn(`Instrumentation ${VK.name} is already added`) : (VK.unpatchedConsole = KK, VK.internalLogger = wK, VK.config = iK, VK.metas = pK, VK.transports = aK, VK.api = AK, XK.push(VK), VK.initialize())
              }))
            },
            get instrumentations() {
              return [...XK]
            },
            remove: function() {
              wK.debug("Removing instrumentations");
              for (var KK = arguments.length, iK = new Array(KK), pK = 0; pK < KK; pK++) iK[pK] = arguments[pK];
              iK.forEach((KK => {
                var iK, pK;
                wK.debug(`Removing "${KK.name}" instrumentation`);
                const aK = XK.reduce(((wK, iK, pK) => null === wK && iK.name === KK.name ? pK : null), null);
                null !== aK ? (null === (iK = (pK = XK[aK]).destroy) || void 0 === iK || iK.call(pK), XK.splice(aK, 1)) : wK.warn(`Instrumentation "${KK.name}" is not added`)
              }))
            }
          }
        }(wK, iK, KK, pK, aK, AK),
        VK = RK(wK, iK, KK, pK, aK, AK, XK);
      return yA(VK),
        function(KK) {
          KK.transports.add(...KK.config.transports), KK.transports.addBeforeSendHooks(KK.config.beforeSend)
        }(VK),
        function(KK) {
          KK.instrumentations.add(...KK.config.instrumentations)
        }(VK), VK
    }

    function wX(KK) {
      const wK = OA(KK);
      if (wK) return KX(wK)
    }
  },
  11310: function(KK, wK, iK) {
    var pK;
    ! function(aK, AK) {
      var XK = "function",
        VK = "undefined",
        rK = "object",
        QK = "string",
        WK = "major",
        UK = "model",
        vK = "name",
        sK = "type",
        jK = "vendor",
        tK = "version",
        RK = "architecture",
        cK = "console",
        PK = "mobile",
        uK = "tablet",
        YK = "smarttv",
        qK = "wearable",
        gK = "embedded",
        IK = "Amazon",
        LK = "Apple",
        HK = "ASUS",
        hK = "BlackBerry",
        NK = "Browser",
        bK = "Chrome",
        CK = "Firefox",
        DK = "Google",
        JK = "Honor",
        MK = "Huawei",
        OK = "LG",
        dK = "Microsoft",
        fK = "Motorola",
        eK = "Nvidia",
        oK = "OnePlus",
        FK = "Opera",
        ZK = "OPPO",
        xK = "Samsung",
        yK = "Sharp",
        zK = "Sony",
        SK = "Xiaomi",
        mK = "Zebra",
        TK = "Facebook",
        GK = "Chromium OS",
        EK = "Mac OS",
        kK = " Browser",
        lK = function(KK) {
          for (var wK = {}, iK = 0; iK < KK.length; iK++) wK[KK[iK].toUpperCase()] = KK[iK];
          return wK
        },
        nK = function(KK, wK) {
          return typeof KK === QK && -1 !== BK(wK).indexOf(BK(KK))
        },
        BK = function(KK) {
          return KK.toLowerCase()
        },
        Kw = function(KK, wK) {
          if (typeof KK === QK) return KK = KK.replace(/^\s\s*/, ""), typeof wK === VK ? KK : KK.substring(0, 500)
        },
        ww = function(KK, wK) {
          for (var iK, pK, aK, VK, QK, WK, UK = 0; UK < wK.length && !QK;) {
            var vK = wK[UK],
              sK = wK[UK + 1];
            for (iK = pK = 0; iK < vK.length && !QK && vK[iK];)
              if (QK = vK[iK++].exec(KK))
                for (aK = 0; aK < sK.length; aK++) WK = QK[++pK], typeof(VK = sK[aK]) === rK && VK.length > 0 ? 2 === VK.length ? typeof VK[1] == XK ? this[VK[0]] = VK[1].call(this, WK) : this[VK[0]] = VK[1] : 3 === VK.length ? typeof VK[1] !== XK || VK[1].exec && VK[1].test ? this[VK[0]] = WK ? WK.replace(VK[1], VK[2]) : AK : this[VK[0]] = WK ? VK[1].call(this, WK, VK[2]) : AK : 4 === VK.length && (this[VK[0]] = WK ? VK[3].call(this, WK.replace(VK[1], VK[2])) : AK) : this[VK] = WK || AK;
            UK += 2
          }
        },
        iw = function(KK, wK) {
          for (var iK in wK)
            if (typeof wK[iK] === rK && wK[iK].length > 0) {
              for (var pK = 0; pK < wK[iK].length; pK++)
                if (nK(wK[iK][pK], KK)) return "?" === iK ? AK : iK
            } else if (nK(wK[iK], KK)) return "?" === iK ? AK : iK;
          return wK.hasOwnProperty("*") ? wK["*"] : KK
        },
        pw = {
          ME: "4.90",
          "NT 3.11": "NT3.51",
          "NT 4.0": "NT4.0",
          2e3: "NT 5.0",
          XP: ["NT 5.1", "NT 5.2"],
          Vista: "NT 6.0",
          7: "NT 6.1",
          8: "NT 6.2",
          8.1: "NT 6.3",
          10: ["NT 6.4", "NT 10.0"],
          RT: "ARM"
        },
        aw = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [tK, [vK, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [tK, [vK, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [vK, tK],
            [/opios[\/ ]+([\w\.]+)/i],
            [tK, [vK, FK + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [tK, [vK, FK + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [tK, [vK, FK]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [tK, [vK, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [tK, [vK, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [vK, tK],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [tK, [vK, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [tK, [vK, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [tK, [vK, "UC" + NK]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [tK, [vK, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [tK, [vK, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [tK, [vK, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [tK, [vK, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [tK, [vK, "Smart Lenovo " + NK]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [vK, /(.+)/, "$1 Secure " + NK], tK
            ],
            [/\bfocus\/([\w\.]+)/i],
            [tK, [vK, CK + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [tK, [vK, FK + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [tK, [vK, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [tK, [vK, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [tK, [vK, FK + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [tK, [vK, "MIUI" + kK]],
            [/fxios\/([\w\.-]+)/i],
            [tK, [vK, CK]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [tK, [vK, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [vK, /(.+)/, "$1Browser"], tK
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [vK, /(.+)/, "$1" + kK], tK
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [tK, [vK, xK + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [tK, [vK, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [vK, "Sogou Mobile"], tK
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [vK, tK],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [vK],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [tK, vK],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [vK, TK], tK
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [vK, tK],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [tK, [vK, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [tK, [vK, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [tK, [vK, bK + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [vK, bK + " WebView"], tK
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [tK, [vK, "Android " + NK]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [vK, tK],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [tK, [vK, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [tK, vK],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [vK, [tK, iw, {
              "1.0": "/8",
              1.2: "/1",
              1.3: "/3",
              "2.0": "/412",
              "2.0.2": "/416",
              "2.0.3": "/417",
              "2.0.4": "/419",
              "?": "/"
            }]],
            [/(webkit|khtml)\/([\w\.]+)/i],
            [vK, tK],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [vK, "Netscape"], tK
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [vK, tK],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [tK, [vK, CK + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [vK, [tK, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [vK, [tK, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [RK, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [RK, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [RK, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [RK, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [RK, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [RK, /ower/, "", BK]
            ],
            [/ sun4\w[;\)]/i],
            [
              [RK, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [RK, BK]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [UK, [jK, xK],
              [sK, uK]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [UK, [jK, xK],
              [sK, PK]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [UK, [jK, LK],
              [sK, PK]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [UK, [jK, LK],
              [sK, uK]
            ],
            [/(macintosh);/i],
            [UK, [jK, LK]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [UK, [jK, yK],
              [sK, PK]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [UK, [jK, JK],
              [sK, uK]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [UK, [jK, JK],
              [sK, PK]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [UK, [jK, MK],
              [sK, uK]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [UK, [jK, MK],
              [sK, PK]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [UK, /_/g, " "],
              [jK, SK],
              [sK, uK]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [UK, /_/g, " "],
              [jK, SK],
              [sK, PK]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [UK, [jK, ZK],
              [sK, PK]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [UK, [jK, iw, {
                OnePlus: ["304", "403", "203"],
                "*": ZK
              }],
              [sK, uK]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [UK, [jK, "Vivo"],
              [sK, PK]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [UK, [jK, "Realme"],
              [sK, PK]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [UK, [jK, fK],
              [sK, PK]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [UK, [jK, fK],
              [sK, uK]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [UK, [jK, OK],
              [sK, uK]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [UK, [jK, OK],
              [sK, PK]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [UK, [jK, "Lenovo"],
              [sK, uK]
            ],
            [/(nokia) (t[12][01])/i],
            [jK, UK, [sK, uK]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [UK, /_/g, " "],
              [sK, PK],
              [jK, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [UK, [jK, DK],
              [sK, uK]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [UK, [jK, DK],
              [sK, PK]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [UK, [jK, zK],
              [sK, PK]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [UK, "Xperia Tablet"],
              [jK, zK],
              [sK, uK]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [UK, [jK, oK],
              [sK, PK]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [UK, [jK, IK],
              [sK, uK]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [UK, /(.+)/g, "Fire Phone $1"],
              [jK, IK],
              [sK, PK]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [UK, jK, [sK, uK]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [UK, [jK, hK],
              [sK, PK]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [UK, [jK, HK],
              [sK, uK]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [UK, [jK, HK],
              [sK, PK]
            ],
            [/(nexus 9)/i],
            [UK, [jK, "HTC"],
              [sK, uK]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [jK, [UK, /_/g, " "],
              [sK, PK]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [UK, [jK, "TCL"],
              [sK, uK]
            ],
            [/(itel) ((\w+))/i],
            [
              [jK, BK], UK, [sK, iw, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [UK, [jK, "Acer"],
              [sK, uK]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [UK, [jK, "Meizu"],
              [sK, PK]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [UK, [jK, "Ulefone"],
              [sK, PK]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [UK, [jK, "Energizer"],
              [sK, PK]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [UK, [jK, "Cat"],
              [sK, PK]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [UK, [jK, "Smartfren"],
              [sK, PK]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [UK, [jK, "Nothing"],
              [sK, PK]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [UK, [jK, "Archos"],
              [sK, uK]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [UK, [jK, "Archos"],
              [sK, PK]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [jK, UK, [sK, uK]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [jK, UK, [sK, PK]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [jK, UK, [sK, uK]],
            [/(surface duo)/i],
            [UK, [jK, dK],
              [sK, uK]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [UK, [jK, "Fairphone"],
              [sK, PK]
            ],
            [/(u304aa)/i],
            [UK, [jK, "AT&T"],
              [sK, PK]
            ],
            [/\bsie-(\w*)/i],
            [UK, [jK, "Siemens"],
              [sK, PK]
            ],
            [/\b(rct\w+) b/i],
            [UK, [jK, "RCA"],
              [sK, uK]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [UK, [jK, "Dell"],
              [sK, uK]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [UK, [jK, "Verizon"],
              [sK, uK]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [UK, [jK, "Barnes & Noble"],
              [sK, uK]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [UK, [jK, "NuVision"],
              [sK, uK]
            ],
            [/\b(k88) b/i],
            [UK, [jK, "ZTE"],
              [sK, uK]
            ],
            [/\b(nx\d{3}j) b/i],
            [UK, [jK, "ZTE"],
              [sK, PK]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [UK, [jK, "Swiss"],
              [sK, PK]
            ],
            [/\b(zur\d{3}) b/i],
            [UK, [jK, "Swiss"],
              [sK, uK]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [UK, [jK, "Zeki"],
              [sK, uK]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [jK, "Dragon Touch"], UK, [sK, uK]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [UK, [jK, "Insignia"],
              [sK, uK]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [UK, [jK, "NextBook"],
              [sK, uK]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [jK, "Voice"], UK, [sK, PK]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [jK, "LvTel"], UK, [sK, PK]
            ],
            [/\b(ph-1) /i],
            [UK, [jK, "Essential"],
              [sK, PK]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [UK, [jK, "Envizen"],
              [sK, uK]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [UK, [jK, "MachSpeed"],
              [sK, uK]
            ],
            [/\btu_(1491) b/i],
            [UK, [jK, "Rotor"],
              [sK, uK]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [UK, [jK, eK],
              [sK, uK]
            ],
            [/(sprint) (\w+)/i],
            [jK, UK, [sK, PK]],
            [/(kin\.[onetw]{3})/i],
            [
              [UK, /\./g, " "],
              [jK, dK],
              [sK, PK]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [UK, [jK, mK],
              [sK, uK]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [UK, [jK, mK],
              [sK, PK]
            ],
            [/smart-tv.+(samsung)/i],
            [jK, [sK, YK]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [UK, /^/, "SmartTV"],
              [jK, xK],
              [sK, YK]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [jK, OK],
              [sK, YK]
            ],
            [/(apple) ?tv/i],
            [jK, [UK, LK + " TV"],
              [sK, YK]
            ],
            [/crkey/i],
            [
              [UK, bK + "cast"],
              [jK, DK],
              [sK, YK]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [UK, [jK, IK],
              [sK, YK]
            ],
            [/(shield \w+ tv)/i],
            [UK, [jK, eK],
              [sK, YK]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [UK, [jK, yK],
              [sK, YK]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [UK, [jK, zK],
              [sK, YK]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [UK, [jK, SK],
              [sK, YK]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [jK, UK, [sK, YK]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [jK, Kw],
              [UK, Kw],
              [sK, YK]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [UK, [sK, YK]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [sK, YK]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [jK, UK, [sK, cK]],
            [/droid.+; (shield)( bui|\))/i],
            [UK, [jK, eK],
              [sK, cK]
            ],
            [/(playstation \w+)/i],
            [UK, [jK, zK],
              [sK, cK]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [UK, [jK, dK],
              [sK, cK]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [UK, [jK, xK],
              [sK, qK]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [jK, UK, [sK, qK]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [UK, [jK, ZK],
              [sK, qK]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [UK, [jK, LK],
              [sK, qK]
            ],
            [/(opwwe\d{3})/i],
            [UK, [jK, oK],
              [sK, qK]
            ],
            [/(moto 360)/i],
            [UK, [jK, fK],
              [sK, qK]
            ],
            [/(smartwatch 3)/i],
            [UK, [jK, zK],
              [sK, qK]
            ],
            [/(g watch r)/i],
            [UK, [jK, OK],
              [sK, qK]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [UK, [jK, mK],
              [sK, qK]
            ],
            [/droid.+; (glass) \d/i],
            [UK, [jK, DK],
              [sK, qK]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [jK, UK, [sK, qK]],
            [/; (quest( \d| pro)?)/i],
            [UK, [jK, TK],
              [sK, qK]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [jK, [sK, gK]],
            [/(aeobc)\b/i],
            [UK, [jK, IK],
              [sK, gK]
            ],
            [/(homepod).+mac os/i],
            [UK, [jK, LK],
              [sK, gK]
            ],
            [/windows iot/i],
            [
              [sK, gK]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [UK, [sK, PK]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [UK, [sK, uK]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [sK, uK]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [sK, PK]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [UK, [jK, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [tK, [vK, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [vK, tK],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [tK, [vK, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [vK, tK],
            [/ladybird\//i],
            [
              [vK, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [tK, vK]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [vK, tK],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [vK, [tK, iw, pw]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [tK, iw, pw],
              [vK, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [tK, /_/g, "."],
              [vK, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [vK, EK],
              [tK, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [tK, vK],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [vK, /(.+)/, "$1 Touch"], tK
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [vK, tK],
            [/\(bb(10);/i],
            [tK, [vK, hK]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [tK, [vK, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [tK, [vK, CK + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [tK, [vK, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [tK, [vK, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [tK, [vK, bK + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [vK, GK], tK
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [vK, tK],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [vK, "Solaris"], tK
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [vK, tK]
          ]
        },
        Aw = function(KK, wK) {
          if (typeof KK === rK && (wK = KK, KK = AK), !(this instanceof Aw)) return new Aw(KK, wK).getResult();
          var iK = typeof aK !== VK && aK.navigator ? aK.navigator : AK,
            pK = KK || (iK && iK.userAgent ? iK.userAgent : ""),
            cK = iK && iK.userAgentData ? iK.userAgentData : AK,
            YK = wK ? function(KK, wK) {
              var iK = {};
              for (var pK in KK) wK[pK] && wK[pK].length % 2 === 0 ? iK[pK] = wK[pK].concat(KK[pK]) : iK[pK] = KK[pK];
              return iK
            }(aw, wK) : aw,
            qK = iK && iK.userAgent == pK;
          return this.getBrowser = function() {
            var KK, wK = {};
            return wK[vK] = AK, wK[tK] = AK, ww.call(wK, pK, YK.browser), wK[WK] = typeof(KK = wK[tK]) === QK ? KK.replace(/[^\d\.]/g, "").split(".")[0] : AK, qK && iK && iK.brave && typeof iK.brave.isBrave == XK && (wK[vK] = "Brave"), wK
          }, this.getCPU = function() {
            var KK = {};
            return KK[RK] = AK, ww.call(KK, pK, YK.cpu), KK
          }, this.getDevice = function() {
            var KK = {};
            return KK[jK] = AK, KK[UK] = AK, KK[sK] = AK, ww.call(KK, pK, YK.device), qK && !KK[sK] && cK && cK.mobile && (KK[sK] = PK), qK && "Macintosh" == KK[UK] && iK && typeof iK.standalone !== VK && iK.maxTouchPoints && iK.maxTouchPoints > 2 && (KK[UK] = "iPad", KK[sK] = uK), KK
          }, this.RY = function() {
            var KK = {};
            return KK[vK] = AK, KK[tK] = AK, ww.call(KK, pK, YK.engine), KK
          }, this.getOS = function() {
            var KK = {};
            return KK[vK] = AK, KK[tK] = AK, ww.call(KK, pK, YK.os), qK && !KK[vK] && cK && cK.platform && "Unknown" != cK.platform && (KK[vK] = cK.platform.replace(/chrome os/i, GK).replace(/macos/i, EK)), KK
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.RY(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return pK
          }, this.setUA = function(KK) {
            return pK = typeof KK === QK && KK.length > 500 ? Kw(KK, 500) : KK, this
          }, this.setUA(pK), this
        };
      Aw.VERSION = "1.0.41", Aw.BROWSER = lK([vK, tK, WK]), Aw.CPU = lK([RK]), Aw.DEVICE = lK([UK, jK, sK, cK, PK, YK, uK, qK, gK]), Aw.ENGINE = Aw.OS = lK([vK, tK]), typeof wK !== VK ? (KK.exports && (wK = KK.exports = Aw), wK.UAParser = Aw) : iK.amdO ? (pK = function() {
        return Aw
      }.call(wK, iK, wK, KK)) === AK || (KK.exports = pK) : typeof aK !== VK && (aK.UAParser = Aw);
      var Xw = typeof aK !== VK && (aK.jQuery || aK.Zepto);
      if (Xw && !Xw.ua) {
        var Vw = new Aw;
        Xw.ua = Vw.getResult(), Xw.ua.get = function() {
          return Vw.getUA()
        }, Xw.ua.set = function(KK) {
          Vw.setUA(KK);
          var wK = Vw.getResult();
          for (var iK in wK) Xw.ua[iK] = wK[iK]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);