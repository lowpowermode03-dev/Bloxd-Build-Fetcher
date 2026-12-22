export const id = 41;
export const ids = [41];
export const modules = {
  10213: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BaseExtension: () => Ie,
      BaseInstrumentation: () => Le,
      BaseTransport: () => bX,
      CSPInstrumentation: () => mX,
      ConsoleInstrumentation: () => De,
      ConsoleTransport: () => ea,
      EVENT_CLICK: () => pL,
      EVENT_NAVIGATION: () => zL,
      EVENT_ROUTE_CHANGE: () => sL,
      EVENT_SESSION_EXTEND: () => mL,
      EVENT_SESSION_RESUME: () => wL,
      EVENT_SESSION_START: () => CL,
      EVENT_VIEW_CHANGED: () => dL,
      ErrorsInstrumentation: () => Me,
      FetchTransport: () => za,
      InternalLoggerLevel: () => rL,
      LogLevel: () => pe,
      MAX_SESSION_PERSISTENCE_TIME: () => fI,
      NavigationInstrumentation: () => VX,
      Observable: () => he,
      PerformanceInstrumentation: () => qA,
      PersistentSessionsManager: () => jL,
      SESSION_EXPIRATION_TIME: () => aI,
      SESSION_INACTIVITY_TIME: () => KI,
      STORAGE_KEY: () => XI,
      SessionInstrumentation: () => Ae,
      TransportItemType: () => kX,
      UserActionInstrumentation: () => wX,
      UserActionState: () => vX,
      VERSION: () => ee,
      ViewInstrumentation: () => Ze,
      VolatileSessionsManager: () => QL,
      WebVitalsInstrumentation: () => OA,
      allLogLevels: () => de,
      browserMeta: () => qX,
      buildStackFrame: () => Xe,
      captureMetas: () => Za,
      createInternalLogger: () => Ua,
      createPromiseBuffer: () => Ta,
      createSession: () => gX,
      deepEqual: () => hL,
      defaultEventDomain: () => AI,
      defaultExceptionType: () => Ue,
      defaultGlobalObjectKey: () => sa,
      defaultInternalLoggerLevel: () => qL,
      defaultLogLevel: () => ze,
      faro: () => cI,
      genShortID: () => BL,
      getCurrentTimestamp: () => vL,
      getDataFromSafariExtensions: () => Te,
      getIgnoreUrls: () => tI,
      getInternalFaroFromGlobalObject: () => TI,
      getStackFramesFromError: () => ve,
      getTransportBody: () => La,
      getUrlFromResource: () => PI,
      getWebInstrumentations: () => EX,
      globalObject: () => uI,
      initializeFaro: () => ba,
      internalGlobalObjectKey: () => yI,
      isArray: () => lI,
      isBoolean: () => UI,
      isDomError: () => iI,
      isDomException: () => VI,
      isElement: () => xI,
      isElementDefined: () => EI,
      isEmpty: () => qI,
      isError: () => jI,
      isErrorDefined: () => ZI,
      isErrorEvent: () => QI,
      isEvent: () => NI,
      isEventDefined: () => MI,
      isFunction: () => FI,
      isInstanceOf: () => pI,
      isInt: () => mI,
      isInternalFaroOnGlobalObject: () => vI,
      isMap: () => rI,
      isMapDefined: () => YI,
      isNull: () => dI,
      isNumber: () => wI,
      isObject: () => WI,
      isPrimitive: () => OI,
      isRegExp: () => nI,
      isString: () => CI,
      isSymbol: () => sI,
      isSyntheticEvent: () => RI,
      isThenable: () => DI,
      isToString: () => hI,
      isTypeof: () => BI,
      isUndefined: () => zI,
      makeCoreConfig: () => la,
      noop: () => YL,
      osMeta: () => tX,
      parseStacktrace: () => ce,
      sdkMeta: () => PX,
      setInternalFaroOnGlobalObject: () => HI,
      transportItemTypeToBodyKey: () => oX,
      unknownString: () => Ne,
      userActionDataAttribute: () => tA,
      userActionTimeoutDataAttribute: () => gA
    });
    const AI = "browser",
      XI = "com.grafana.faro.session",
      aI = 144e5,
      KI = 9e5,
      SI = 1e3,
      fI = KI,
      GI = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: fI
      };
    const uI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof eI.g ? eI.g : "undefined" !== typeof self ? self : void 0;
    const yI = "_faroInternal";

    function TI() {
      return uI[yI]
    }

    function HI(II) {
      II.config.isolate ? II.internalLogger.debug("Skipping registering internal Faro instance on global object") : (II.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(uI, yI, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: II
      }))
    }

    function vI() {
      return yI in uI
    }
    let cI = {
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

    function JI(II, LI, eI, AI, XI, aI, KI) {
      return LI.debug("Initializing Faro"), cI = {
          api: aI,
          config: eI,
          instrumentations: KI,
          internalLogger: LI,
          metas: AI,
          pause: XI.pause,
          transports: XI,
          unpatchedConsole: II,
          unpause: XI.unpause
        }, HI(cI),
        function(II) {
          if (II.config.preventGlobalExposure) II.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (II.internalLogger.debug(`Registering public faro reference in the global scope using "${II.config.globalObjectKey}" key`), II.config.globalObjectKey in uI) return void II.internalLogger.warn(`Skipping global registration due to key "${II.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(uI, II.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: II
            })
          }
        }(cI), cI
    }

    function BI(II, LI) {
      return typeof II === LI
    }

    function hI(II, LI) {
      return Object.prototype.toString.call(II) === `[object ${LI}]`
    }

    function pI(II, LI) {
      try {
        return II instanceof LI
      } catch (eI) {
        return !1
      }
    }
    const zI = II => BI(II, "undefined"),
      dI = II => BI(II, "null"),
      CI = II => BI(II, "string"),
      wI = II => BI(II, "number") && !isNaN(II) || BI(II, "bigint"),
      mI = II => wI(II) && Number.isInteger(II),
      UI = II => BI(II, "boolean"),
      sI = II => BI(II, "symbol"),
      WI = II => !dI(II) && BI(II, "object"),
      FI = II => BI(II, "function"),
      lI = II => hI(II, "Array"),
      nI = II => hI(II, "RegExp"),
      DI = II => FI(null === II || void 0 === II ? void 0 : II.then),
      OI = II => !WI(II) && !FI(II),
      MI = "undefined" !== typeof Event,
      NI = II => MI && pI(II, Event),
      ZI = "undefined" !== typeof Error,
      jI = II => ZI && pI(II, Error),
      QI = II => hI(II, "ErrorEvent"),
      iI = II => hI(II, "DOMError"),
      VI = II => hI(II, "DOMException"),
      EI = "undefined" !== typeof Element,
      xI = II => EI && pI(II, Element),
      YI = "undefined" !== typeof Map,
      rI = II => YI && pI(II, Map),
      RI = II => WI(II) && "nativeEvent" in II && "preventDefault" in II && "stopPropagation" in II;

    function qI(II) {
      return null == II || (lI(II) || CI(II) ? 0 === II.length : !!WI(II) && 0 === Object.keys(II).length)
    }

    function tI() {
      return cI.transports.transports.flatMap((II => II.getIgnoreUrls()))
    }

    function gI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return tI().some((LI => II && null != II.match(LI)))
    }

    function PI(II) {
      return CI(II) ? II : II instanceof URL ? II.href : !qI(II) && FI(null === II || void 0 === II ? void 0 : II.toString) ? II.toString() : void 0
    }
    const bI = "sessionStorage",
      kI = "localStorage";

    function oI(II) {
      try {
        let LI;
        LI = window[II];
        const eI = "__faro_storage_test__";
        return LI.setItem(eI, eI), LI.removeItem(eI), !0
      } catch (eI) {
        var LI;
        return null === (LI = cI.internalLogger) || void 0 === LI || LI.info(`Web storage of type ${II} is not available. Reason: ${eI}`), !1
      }
    }

    function IL(II, LI) {
      return aL(LI) ? window[LI].getItem(II) : null
    }

    function LL(II, LI, eI) {
      if (aL(eI)) try {
        window[eI].setItem(II, LI)
      } catch (AI) {}
    }

    function eL(II, LI) {
      aL(LI) && window[LI].removeItem(II)
    }
    const AL = oI(kI),
      XL = oI(bI);

    function aL(II) {
      return II === kI ? AL : II === bI && XL
    }

    function KL(II) {
      return KL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, KL(II)
    }

    function SL(II) {
      var LI = function(II, LI) {
        if ("object" != KL(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != KL(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == KL(LI) ? LI : LI + ""
    }

    function fL(II, LI, eI) {
      return (LI = SL(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function GL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function uL(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? GL(Object(eI), !0).forEach((function(LI) {
          fL(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : GL(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function yL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cI;
      var LI, eI, AI;
      const XI = II.config.sessionTracking,
        aI = null !== (LI = null !== (eI = null === XI || void 0 === XI || null === (AI = XI.sampler) || void 0 === AI ? void 0 : AI.call(XI, {
          metas: II.metas.value
        })) && void 0 !== eI ? eI : null === XI || void 0 === XI ? void 0 : XI.samplingRate) && void 0 !== LI ? LI : 1,
        KI = "number" === typeof aI ? function(II) {
          return Math.min(1, Math.max(0, II))
        }(aI) : 0;
      if (!(KI > 0)) return !1;
      if (1 === KI) return !0;
      try {
        const II = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === II || void 0 === II ? void 0 : II.getRandomValues)) {
          const LI = new Uint32Array(1);
          return II.getRandomValues(LI), LI[0] / Math.pow(2, 32) < KI
        }
      } catch (SI) {}
      return Math.random() < KI
    }

    function TL() {
      return Date.now()
    }

    function HL() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function vL() {
      return (new Date).toISOString()
    }

    function cL(II) {
      return new Date(II).toISOString()
    }
    const JL = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function BL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const LI = new Uint32Array(II),
        eI = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === eI || void 0 === eI ? void 0 : eI.getRandomValues) eI.getRandomValues(LI);
      else
        for (let XI = 0; XI < II; XI++) LI[XI] = Math.floor(4294967296 * Math.random());
      let AI = "";
      for (let XI = 0; XI < II; XI++) AI += JL[LI[XI] % 59];
      return AI
    }

    function hL(II, LI) {
      if (II === LI) return !0;
      if (BI(II, "number") && isNaN(II)) return BI(LI, "number") && isNaN(LI);
      const eI = lI(II),
        AI = lI(LI);
      if (eI !== AI) return !1;
      if (eI && AI) {
        const eI = II.length;
        if (eI !== LI.length) return !1;
        for (let AI = eI; 0 !== AI--;)
          if (!hL(II[AI], LI[AI])) return !1;
        return !0
      }
      const XI = WI(II),
        aI = WI(LI);
      if (XI !== aI) return !1;
      if (II && LI && XI && aI) {
        const eI = Object.keys(II),
          AI = Object.keys(LI);
        if (eI.length !== AI.length) return !1;
        for (let II of eI)
          if (!AI.includes(II)) return !1;
        for (let XI of eI)
          if (!hL(II[XI], LI[XI])) return !1;
        return !0
      }
      return !1
    }
    const pL = "click",
      zL = "navigation",
      dL = "view_changed",
      CL = "session_start",
      wL = "session_resume",
      mL = "session_extend",
      UL = "service_name_override",
      sL = "route_change";

    function WL() {
      let {
        sessionId: II,
        started: LI,
        lastActivity: eI,
        isSampled: AI = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, XI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cI;
      var aI;
      const KI = TL(),
        SI = null === (aI = XI.config) || void 0 === aI || null === (aI = aI.sessionTracking) || void 0 === aI ? void 0 : aI.generateSessionId;
      return null == II && (II = "function" === typeof SI ? SI() : BL()), {
        sessionId: II,
        lastActivity: null !== eI && void 0 !== eI ? eI : KI,
        started: null !== LI && void 0 !== LI ? LI : KI,
        isSampled: AI
      }
    }

    function FL(II) {
      if (null == II) return !1;
      const LI = TL();
      return LI - II.started < 144e5 && LI - II.lastActivity < KI
    }

    function lL(II) {
      let {
        fetchUserSession: LI,
        storeUserSession: eI,
        adoptSession: AI,
        updateInterval: XI = 0
      } = II, SI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cI, fI = 0;
      return function() {
        let {
          forceSessionExtend: II = !1,
          refreshActivity: GI = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var uI, yI;
        if (!LI || !eI) return;
        const TI = TL();
        if (!II && TI < fI && fI - TI <= XI) return;
        const HI = SI.config.sessionTracking,
          vI = null === HI || void 0 === HI ? void 0 : HI.persistent;
        if (vI && !AL || !vI && !XL) return;
        const cI = LI();
        if (fI = Math.min(TI + XI, (null !== (uI = null === cI || void 0 === cI ? void 0 : cI.started) && void 0 !== uI ? uI : TI) + aI, (null !== (yI = null === cI || void 0 === cI ? void 0 : cI.lastActivity) && void 0 !== yI ? yI : TI) + KI), !1 === II && FL(cI)) {
          var JI;
          GI && eI(uL(uL({}, cI), {}, {
            lastActivity: TI
          }));
          const II = null === (JI = SI.metas.value.session) || void 0 === JI ? void 0 : JI.id;
          null != AI && null != cI.sessionMeta && cI.sessionId !== II && AI(cI.sessionMeta)
        } else {
          var BI, hI, pI;
          let II = DL(WL({
            isSampled: yL(SI)
          }, SI), cI, SI);
          fI = TI + XI, eI(II), null === (BI = SI.api) || void 0 === BI || BI.setSession(II.sessionMeta), null === HI || void 0 === HI || null === (hI = HI.onSessionChange) || void 0 === hI || hI.call(HI, null !== (pI = null === cI || void 0 === cI ? void 0 : cI.sessionMeta) && void 0 !== pI ? pI : null, II.sessionMeta)
        }
      }
    }

    function nL(II) {
      let LI, {
          fetchUserSession: eI,
          storeUserSession: AI,
          updateInterval: XI = 0
        } = II,
        aI = 0;
      return II => {
        const KI = TL();
        if (II === LI && KI < aI && aI - KI <= XI) return;
        LI = II, aI = KI + XI;
        const SI = eI();
        (null === SI || void 0 === SI ? void 0 : SI.sessionId) === II && FL(SI) && AI(uL(uL({}, SI), {}, {
          lastActivity: KI
        }))
      }
    }

    function DL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cI;
      var AI, XI, aI, KI, SI, fI;
      const GI = uL(uL({}, II), {}, {
          sessionMeta: {
            id: II.sessionId,
            attributes: ML(uL(uL(uL({}, null === (AI = eI.config.sessionTracking) || void 0 === AI || null === (AI = AI.session) || void 0 === AI ? void 0 : AI.attributes), null !== (XI = null === (aI = eI.metas.value.session) || void 0 === aI ? void 0 : aI.attributes) && void 0 !== XI ? XI : {}), {}, {
              isSampled: II.isSampled.toString()
            }))
          }
        }),
        uI = null !== (KI = null === (SI = eI.metas.value.session) || void 0 === SI ? void 0 : SI.overrides) && void 0 !== KI ? KI : null === LI || void 0 === LI || null === (fI = LI.sessionMeta) || void 0 === fI ? void 0 : fI.overrides;
      qI(uI) || (GI.sessionMeta.overrides = uI);
      const yI = null === LI || void 0 === LI ? void 0 : LI.sessionId;
      return null != yI && (GI.sessionMeta.attributes.previousSession = yI), GI
    }

    function OL(II) {
      let {
        fetchUserSession: LI,
        storeUserSession: eI
      } = II, AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cI, XI = !1;
      return function(II) {
        if (XI) return;
        const aI = II.session,
          KI = LI();
        let SI = null === aI || void 0 === aI ? void 0 : aI.id;
        const fI = null === aI || void 0 === aI ? void 0 : aI.attributes,
          GI = null === aI || void 0 === aI ? void 0 : aI.overrides,
          uI = null === KI || void 0 === KI ? void 0 : KI.sessionMeta,
          yI = null === uI || void 0 === uI ? void 0 : uI.overrides,
          TI = !!GI && !hL(GI, yI),
          HI = !!fI && !hL(fI, null === uI || void 0 === uI ? void 0 : uI.attributes);
        if (aI && SI !== (null === KI || void 0 === KI ? void 0 : KI.sessionId) || HI || TI) {
          var vI, cI;
          const II = null != KI && SI === KI.sessionId,
            LI = DL(II ? KI : WL({
              sessionId: SI,
              isSampled: yL(AI)
            }, AI), KI, AI),
            aI = null === KI || void 0 === KI || null === (vI = KI.sessionMeta) || void 0 === vI || null === (vI = vI.attributes) || void 0 === vI ? void 0 : vI.previousSession;
          II && null != aI && aI !== LI.sessionId && (LI.sessionMeta.attributes.previousSession = aI), (null === (cI = LI.sessionMeta.attributes) || void 0 === cI ? void 0 : cI.previousSession) === LI.sessionId && delete LI.sessionMeta.attributes.previousSession, eI(LI),
            function(II, LI) {
              let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var XI, aI, KI;
              if (!LI) return;
              const SI = eI.serviceName,
                fI = null !== (XI = null !== (aI = AI.serviceName) && void 0 !== aI ? aI : null === (KI = II.metas.value.app) || void 0 === KI ? void 0 : KI.name) && void 0 !== XI ? XI : "";
              SI && SI !== fI && II.api.pushEvent(UL, {
                serviceName: SI,
                previousServiceName: fI
              })
            }(AI, TI, GI, yI), XI = !0;
          try {
            AI.api.setSession(LI.sessionMeta)
          } finally {
            XI = !1
          }
        }
      }
    }

    function ML(II) {
      const LI = {};
      for (const eI of Object.keys(II)) {
        const AI = II[eI];
        void 0 !== AI && (LI[eI] = AI)
      }
      return LI
    }

    function NL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== II && void 0 !== II ? II : {}, function() {
        const II = new WeakSet;
        return function(LI, eI) {
          if (WI(eI) && null !== eI) {
            if (II.has(eI)) return null;
            II.add(eI)
          }
          return eI
        }
      }())
    }

    function ZL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const LI = {};
      for (const [eI, AI] of Object.entries(II)) LI[eI] = WI(AI) && null !== AI ? NL(AI) : String(AI);
      return LI
    }
    var jL = class II {
      constructor() {
        var LI = this;
        let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cI;
        this.context = eI, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = II => {
          this.adopting = !0;
          try {
            var LI;
            null === (LI = this.context.api) || void 0 === LI || LI.setSession(II)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: II = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return LI.updateUserSession({
            refreshActivity: II
          })
        }, this.recordActivity = nL({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: SI
        }), this.updateUserSession = lL({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: SI
        }, eI), this.init()
      }
      static removeUserSession() {
        eL(XI, II.storageTypeLocal)
      }
      static storeUserSession(LI) {
        LL(XI, NL(LI), II.storageTypeLocal)
      }
      static fetchUserSession() {
        const LI = IL(XI, II.storageTypeLocal);
        return LI ? JSON.parse(LI) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var II;
            this.updateSession({
              refreshActivity: !1
            });
            const LI = null === (II = this.context.api) || void 0 === II || null === (II = II.getSession()) || void 0 === II ? void 0 : II.id;
            LI && this.recordActivity(LI)
          }
        })), this.context.metas.addListener(OL({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession
        }, this.context))
      }
    };
    jL.storageTypeLocal = kI;
    var QL = class II {
      constructor() {
        var LI = this;
        let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cI;
        this.context = eI, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: II = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return LI.updateUserSession({
            refreshActivity: II
          })
        }, this.recordActivity = nL({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: SI
        }), this.updateUserSession = lL({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: SI
        }, eI), this.init()
      }
      static removeUserSession() {
        eL(XI, II.storageTypeSession)
      }
      static storeUserSession(LI) {
        LL(XI, NL(LI), II.storageTypeSession)
      }
      static fetchUserSession() {
        const LI = IL(XI, II.storageTypeSession);
        return LI ? JSON.parse(LI) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var II;
            this.updateSession({
              refreshActivity: !1
            });
            const LI = null === (II = this.context.api) || void 0 === II || null === (II = II.getSession()) || void 0 === II ? void 0 : II.id;
            LI && this.recordActivity(LI)
          }
        })), this.context.metas.addListener(OL({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession
        }, this.context))
      }
    };
    QL.storageTypeSession = bI;
    const iL = new WeakMap;

    function VL(II) {
      let LI = iL.get(II);
      if (!LI) {
        let eI = [],
          AI = [];
        LI = {
          addSessionUpdateListener: II => {
            eI.push(II)
          },
          removeSessionUpdateListener: II => {
            eI = eI.filter((LI => LI !== II))
          },
          notifySessionUpdate: II => {
            eI.forEach((LI => LI(II)))
          },
          shouldCapture: () => AI.every((II => II())),
          addCaptureFilter: II => {
            AI.push(II)
          },
          removeCaptureFilter: II => {
            AI = AI.filter((LI => LI !== II))
          }
        }, iL.set(II, LI)
      }
      return LI
    }
    var EL = class {
      constructor(II, LI, eI) {
        this.metas = II, this.transports = LI, this.onActivate = eI, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = II => {
          var LI, eI, AI;
          const XI = this.pending;
          var aI, KI;
          if ("overrides" === II.type) return void(this.pending = {
            reset: null !== (aI = null === XI || void 0 === XI ? void 0 : XI.reset) && void 0 !== aI && aI,
            inheritOverrides: null === (KI = null === XI || void 0 === XI ? void 0 : XI.inheritOverrides) || void 0 === KI || KI,
            session: uL(uL({}, null === XI || void 0 === XI ? void 0 : XI.session), {}, {
              overrides: uL(uL({}, null === XI || void 0 === XI ? void 0 : XI.session.overrides), II.overrides)
            })
          });
          const SI = II.session,
            fI = qI(SI) || null != SI && "id" in SI && !SI.id,
            GI = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.overrides) && void 0 !== LI ? LI : null === XI || void 0 === XI ? void 0 : XI.session.overrides;
          this.pending = {
            reset: fI || !(null === SI || void 0 === SI ? void 0 : SI.id) && null !== (eI = null === XI || void 0 === XI ? void 0 : XI.reset) && void 0 !== eI && eI,
            inheritOverrides: !(!II.overrides && void 0 !== (null === SI || void 0 === SI ? void 0 : SI.overrides)) && (null === (AI = null === XI || void 0 === XI ? void 0 : XI.inheritOverrides) || void 0 === AI || AI),
            session: {
              id: null === SI || void 0 === SI ? void 0 : SI.id,
              attributes: (null === SI || void 0 === SI ? void 0 : SI.attributes) && uL({}, SI.attributes),
              overrides: II.overrides ? uL(uL({}, null === XI || void 0 === XI ? void 0 : XI.session.overrides), II.overrides) : GI && uL({}, GI)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var II, LI;
        this.waiting = !0, VL(this.metas).addSessionUpdateListener(this.recordUpdate), VL(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (II = (LI = this.metas).addCaptureListener) || void 0 === II || II.call(LI, this.activate), this.activate()
      }
      destroy() {
        var II, LI;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), VL(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (II = (LI = this.metas).removeCaptureListener) || void 0 === II || II.call(LI, this.activate), VL(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function xL(II) {
      return (null === II || void 0 === II ? void 0 : II.persistent) ? jL : QL
    }

    function YL() {}
    let rL = function(II) {
      return II[II.OFF = 0] = "OFF", II[II.ERROR = 1] = "ERROR", II[II.WARN = 2] = "WARN", II[II.INFO = 3] = "INFO", II[II.VERBOSE = 4] = "VERBOSE", II
    }({});
    const RL = {
        debug: YL,
        error: YL,
        info: YL,
        prefix: "Faro",
        warn: YL
      },
      qL = 1;

    function tL(II) {
      return tL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, tL(II)
    }

    function gL(II) {
      var LI = function(II, LI) {
        if ("object" != tL(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != tL(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == tL(LI) ? LI : LI + ""
    }

    function PL(II, LI, eI) {
      return (LI = gL(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function bL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function kL(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? bL(Object(eI), !0).forEach((function(LI) {
          PL(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : bL(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }
    const oL = kL({}, console);
    var Ie = class {
        constructor() {
          this.unpatchedConsole = oL, this.internalLogger = RL, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          this.internalLogger.debug(`${this.name}\n`, ...LI)
        }
        logInfo() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          this.internalLogger.info(`${this.name}\n`, ...LI)
        }
        logWarn() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          this.internalLogger.warn(`${this.name}\n`, ...LI)
        }
        logError() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          this.internalLogger.error(`${this.name}\n`, ...LI)
        }
      },
      Le = class extends Ie {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ee = "2.12.1";
    var Ae = class extends Le {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ee, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(II) {
        var LI;
        const eI = II.session;
        if (eI && eI.id !== (null === (LI = this.notifiedSession) || void 0 === LI ? void 0 : LI.id)) {
          var AI;
          if (this.isAdoptingSession()) return void(this.notifiedSession = eI);
          if (this.notifiedSession && this.notifiedSession.id === (null === (AI = eI.attributes) || void 0 === AI ? void 0 : AI.previousSession)) return this.api.pushEvent(mL, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = eI);
          this.notifiedSession = eI, this.api.pushEvent(CL, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(II, LI, eI) {
        const AI = null === eI || void 0 === eI ? void 0 : eI.session;
        let XI, aI, KI = II.fetchUserSession();
        if (LI.persistent && LI.maxSessionPersistenceTime && KI) {
          const II = TL();
          KI.lastActivity < II - LI.maxSessionPersistenceTime && (jL.removeUserSession(), KI = null)
        }
        const SI = FL(KI);
        if ((null === eI || void 0 === eI ? void 0 : eI.reset) || !SI || (null === AI || void 0 === AI ? void 0 : AI.id) && AI.id !== (null === KI || void 0 === KI ? void 0 : KI.sessionId)) {
          var fI, GI, uI, yI, TI, HI;
          aI = WL({
            sessionId: (null === eI || void 0 === eI ? void 0 : eI.reset) ? void 0 : null !== (fI = null === AI || void 0 === AI ? void 0 : AI.id) && void 0 !== fI ? fI : null === (GI = LI.session) || void 0 === GI ? void 0 : GI.id,
            isSampled: yL(this)
          }, this);
          const II = aI.sessionId,
            vI = eI && SI ? null === KI || void 0 === KI || null === (uI = KI.sessionMeta) || void 0 === uI ? void 0 : uI.overrides : void 0,
            cI = vI ? uL(uL({}, null === (yI = LI.session) || void 0 === yI ? void 0 : yI.overrides), vI) : null === (TI = LI.session) || void 0 === TI ? void 0 : TI.overrides;
          aI.sessionMeta = uL({
            id: II,
            attributes: uL({
              isSampled: aI.isSampled.toString()
            }, null === (HI = LI.session) || void 0 === HI ? void 0 : HI.attributes)
          }, cI ? {
            overrides: cI
          } : {}), XI = CL
        } else {
          var vI, cI;
          const II = null === KI || void 0 === KI ? void 0 : KI.sessionId;
          aI = WL({
            sessionId: II,
            isSampled: KI.isSampled || !1,
            started: null === KI || void 0 === KI ? void 0 : KI.started
          }, this);
          const eI = null === KI || void 0 === KI ? void 0 : KI.sessionMeta,
            AI = uL(uL({}, null === (vI = LI.session) || void 0 === vI ? void 0 : vI.overrides), null === eI || void 0 === eI ? void 0 : eI.overrides);
          aI.sessionMeta = uL(uL({}, LI.session), {}, {
            id: II,
            attributes: uL(uL(uL({}, null === (cI = LI.session) || void 0 === cI ? void 0 : cI.attributes), null === eI || void 0 === eI ? void 0 : eI.attributes), {}, {
              isSampled: aI.isSampled.toString()
            }),
            overrides: AI
          }), XI = wL
        }
        var JI;
        if (AI && (aI.sessionMeta = uL(uL({}, aI.sessionMeta), {}, {
            attributes: uL(uL(uL({}, null === (JI = aI.sessionMeta) || void 0 === JI ? void 0 : JI.attributes), AI.attributes), {}, {
              isSampled: aI.isSampled.toString()
            })
          }), AI.overrides)) {
          const II = (null === eI || void 0 === eI ? void 0 : eI.inheritOverrides) ? uL(uL({}, aI.sessionMeta.overrides), AI.overrides) : AI.overrides;
          Object.keys(II).length > 0 ? aI.sessionMeta.overrides = II : delete aI.sessionMeta.overrides
        }
        return {
          initialSession: aI,
          lifecycleType: XI
        }
      }
      registerBeforeSendHook(II) {
        var LI;
        this.beforeSendHook = LI => {
          var eI, AI;
          const XI = null === (eI = LI.meta.session) || void 0 === eI ? void 0 : eI.id;
          XI && !this.transports.isPaused() && II(XI);
          const aI = null === (AI = LI.meta.session) || void 0 === AI ? void 0 : AI.attributes;
          if (aI && "true" === (null === aI || void 0 === aI ? void 0 : aI.isSampled)) {
            var KI;
            let II = JSON.parse(JSON.stringify(LI));
            const eI = null === (KI = II.meta.session) || void 0 === KI ? void 0 : KI.attributes;
            var SI;
            if (null === eI || void 0 === eI || delete eI.isSampled, 0 === Object.keys(null !== eI && void 0 !== eI ? eI : {}).length) null === (SI = II.meta.session) || void 0 === SI || delete SI.attributes;
            return II
          }
          return null
        }, null === (LI = this.transports) || void 0 === LI || LI.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var II;
        this.logDebug("init session instrumentation");
        const LI = document.prerendering;
        var eI;
        if ((null === (II = this.config.sessionTracking) || void 0 === II ? void 0 : II.enabled) && (LI || this.prerenderSession)) return null !== (eI = this.prerenderSession) && void 0 !== eI || (this.prerenderSession = new EL(this.metas, this.transports, (II => {
          this.prerenderSession = void 0, this.initializeSession(II)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(II) {
        const LI = this.config.sessionTracking;
        if (null === LI || void 0 === LI ? void 0 : LI.enabled) {
          var eI, AI;
          const XI = xL(LI),
            aI = new XI(this);
          this.isAdoptingSession = aI.isAdopting, this.registerBeforeSendHook(aI.recordActivity);
          const {
            initialSession: KI,
            lifecycleType: SI
          } = this.createInitialSession(XI, LI, II);
          XI.storeUserSession(KI);
          const fI = KI.sessionMeta;
          this.notifiedSession = fI, this.api.setSession(fI), this.captureListener = () => {
            this.transports.isPaused() || aI.updateSession({
              refreshActivity: !1
            })
          }, null === (eI = (AI = this.metas).addCaptureListener) || void 0 === eI || eI.call(AI, this.captureListener), SI === CL && this.api.pushEvent(CL, {}, void 0, {
            skipDedupe: !0
          }), SI === wL && this.api.pushEvent(wL, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var II, LI, eI;
        (null === (II = this.prerenderSession) || void 0 === II || II.destroy(), this.captureListener) && (null === (LI = (eI = this.metas).removeCaptureListener) || void 0 === LI || LI.call(eI, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Xe(II, LI, eI, AI) {
      const XI = {
        filename: II || document.location.href,
        function: LI || "?"
      };
      return void 0 !== eI && (XI.lineno = eI), void 0 !== AI && (XI.colno = AI), XI
    }
    const ae = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ke = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Se = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      fe = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ge = "safari-extension",
      ue = "safari-web-extension",
      ye = /Minified React error #\d+;/i;

    function Te(II, LI) {
      const eI = null === II || void 0 === II ? void 0 : II.includes(Ge),
        AI = !eI && (null === II || void 0 === II ? void 0 : II.includes("safari-web-extension"));
      return eI || AI ? [(null === II || void 0 === II ? void 0 : II.includes("@")) ? II.split("@")[0] : II, eI ? `${Ge}:${LI}` : `${ue}:${LI}`] : [II, LI]
    }
    const He = 1024;

    function ve(II) {
      let LI = [];
      II.stacktrace ? LI = II.stacktrace.split("\n").filter(((II, LI) => LI % 2 === 0)) : II.stack && (LI = II.stack.split("\n"));
      const eI = LI.reduce(((LI, eI, AI) => {
        if (eI.length > He) return LI;
        let XI, aI, KI, SI, fI;
        if (XI = ae.exec(eI)) {
          if (aI = XI[1], KI = XI[2], SI = XI[3], fI = XI[4], null === KI || void 0 === KI ? void 0 : KI.startsWith("eval")) {
            const II = Ke.exec(KI);
            II && (KI = II[1], SI = II[2], fI = II[3])
          }
          KI = (null === KI || void 0 === KI ? void 0 : KI.startsWith("address at ")) ? KI.substring(11) : KI, [aI, KI] = Te(aI, KI)
        } else if (XI = Se.exec(eI)) {
          if (aI = XI[1], KI = XI[3], SI = XI[4], fI = XI[5], KI && KI.includes(" > eval")) {
            const II = fe.exec(KI);
            II && (aI = aI || "eval", KI = II[1], SI = II[2])
          } else 0 === AI && !fI && wI(II.columnNumber) && (fI = String(II.columnNumber + 1));
          [aI, KI] = Te(aI, KI)
        }
        return (KI || aI) && LI.push(Xe(KI, aI, SI ? Number(SI) : void 0, fI ? Number(fI) : void 0)), LI
      }), []);
      return ye.test(II.message) ? eI.slice(1) : eI
    }

    function ce(II) {
      return {
        frames: ve(II)
      }
    }
    const Je = "http-request-start",
      Be = "http-request-end";
    var he = class II {
      constructor() {
        this.subscribers = []
      }
      subscribe(II) {
        return this.subscribers.push(II), {
          unsubscribe: () => this.unsubscribe(II)
        }
      }
      unsubscribe(II) {
        this.subscribers = this.subscribers.filter((LI => LI !== II))
      }
      notify(II) {
        this.subscribers.forEach((LI => LI(II)))
      }
      first() {
        const LI = new II,
          eI = II => {
            LI.notify(II), AI.unsubscribe()
          },
          AI = this.subscribe(eI),
          XI = LI.unsubscribe.bind(LI);
        return this.withUnsubscribeOverride(LI, XI, eI)
      }
      takeWhile(LI) {
        const eI = new II,
          AI = II => {
            LI(II) ? eI.notify(II) : eI.unsubscribe(AI)
          };
        this.subscribe(AI);
        const XI = eI.unsubscribe.bind(eI);
        return this.withUnsubscribeOverride(eI, XI, AI)
      }
      filter(LI) {
        const eI = new II,
          AI = II => {
            LI(II) && eI.notify(II)
          };
        this.subscribe(AI);
        const XI = eI.unsubscribe.bind(eI);
        return this.withUnsubscribeOverride(eI, XI, AI)
      }
      merge() {
        const LI = new II,
          eI = [];
        for (var AI = arguments.length, XI = new Array(AI), aI = 0; aI < AI; aI++) XI[aI] = arguments[aI];
        XI.forEach((II => {
          const AI = II.subscribe((II => {
            LI.notify(II)
          }));
          eI.push(AI)
        }));
        const KI = LI.unsubscribeAll.bind(LI);
        return LI.unsubscribe = () => {
          eI.forEach((II => II.unsubscribe())), KI()
        }, LI
      }
      withUnsubscribeOverride(II, LI, eI) {
        return II.unsubscribe = II => {
          LI(II), this.unsubscribe(eI)
        }, II
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let pe = function(II) {
      return II.TRACE = "trace", II.DEBUG = "debug", II.INFO = "info", II.LOG = "log", II.WARN = "warn", II.ERROR = "error", II
    }({});
    const ze = "log",
      de = ["trace", "debug", "info", "log", "warn", "error"];
    let Ce, we = !1;
    const me = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Ue = "Error",
      se = II => II.map((II => WI(II) ? NL(II) : String(II))).join(" ");

    function We(II) {
      let LI, eI, AI, XI, aI = [];
      if (QI(II) && II.error) LI = II.error.message, eI = II.error.name, aI = ve(II.error);
      else if ((AI = iI(II)) || VI(II)) {
        const {
          name: XI,
          message: aI
        } = II;
        eI = null !== XI && void 0 !== XI ? XI : AI ? "DOMError" : "DOMException", LI = aI ? `${eI}: ${aI}` : eI
      } else jI(II) ? (eI = II.name, LI = II.message, aI = ve(II)) : (WI(II) || (XI = NI(II))) && (eI = XI ? II.constructor.name : void 0, LI = `Non-Error exception captured with keys: ${Object.keys(II)}`);
      return [LI, eI, aI]
    }

    function Fe(II) {
      const [LI, eI, AI, XI, aI] = II;
      let KI, SI, fI = [];
      const GI = CI(LI),
        uI = Xe(eI, "?", AI, XI);
      return aI || !GI ? ([KI, SI, fI] = We(null !== aI && void 0 !== aI ? aI : LI), 0 === fI.length && (fI = [uI])) : GI && ([KI, SI] = function(II) {
        var LI, eI;
        const AI = II.match(me),
          XI = null !== (LI = null === AI || void 0 === AI ? void 0 : AI[1]) && void 0 !== LI ? LI : Ue;
        return [null !== (eI = null === AI || void 0 === AI ? void 0 : AI[2]) && void 0 !== eI ? eI : II, XI]
      }(LI), fI = [uI]), {
        value: KI,
        type: SI,
        stackFrames: fI
      }
    }

    function le(II, LI) {
      return jI(II[0]) ? Fe(II) : {
        value: LI(II)
      }
    }
    const ne = II => II.map((II => {
      try {
        return String(II)
      } catch (LI) {
        return ""
      }
    })).join(" ");
    var De = class II extends Le {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ee, this.errorSerializer = ne
      }
      initialize() {
        var LI, eI;
        const AI = this.config.consoleInstrumentation,
          XI = (null === AI || void 0 === AI ? void 0 : AI.serializeErrors) || !!(null === AI || void 0 === AI ? void 0 : AI.errorSerializer);
        this.errorSerializer = XI ? null !== (LI = null === AI || void 0 === AI ? void 0 : AI.errorSerializer) && void 0 !== LI ? LI : se : ne;
        const aI = null !== (eI = null === AI || void 0 === AI ? void 0 : AI.disabledLevels) && void 0 !== eI ? eI : II.defaultDisabledLevels,
          KI = function(II) {
            if (Ce || (Ce = new he), !we) {
              const LI = null !== II && void 0 !== II ? II : oL;
              de.forEach((II => {
                console[II] = function() {
                  for (var eI, AI = arguments.length, XI = new Array(AI), aI = 0; aI < AI; aI++) XI[aI] = arguments[aI];
                  Ce.notify({
                    type: "console",
                    level: II,
                    args: XI
                  }), null === (eI = LI[II]) || void 0 === eI || eI.apply(console, XI)
                }
              })), we = !0
            }
            return Ce
          }(this.unpatchedConsole);
        this.subscription = KI.subscribe((LI => {
          let {
            level: eI,
            args: XI
          } = LI;
          if (!aI.includes(eI)) try {
            if (eI !== pe.ERROR || (null === AI || void 0 === AI ? void 0 : AI.consoleErrorAsLog))
              if (eI === pe.ERROR && (null === AI || void 0 === AI ? void 0 : AI.consoleErrorAsLog)) {
                const {
                  value: LI,
                  type: AI,
                  stackFrames: aI
                } = le(XI, this.errorSerializer);
                this.api.pushLog(LI ? [II.consoleErrorPrefix + LI] : XI, {
                  level: eI,
                  context: {
                    value: null !== LI && void 0 !== LI ? LI : "",
                    type: null !== AI && void 0 !== AI ? AI : "",
                    stackFrames: (null === aI || void 0 === aI ? void 0 : aI.length) ? se(aI) : ""
                  }
                })
              } else this.api.pushLog(XI, {
                level: eI
              });
            else {
              const {
                value: LI,
                type: eI,
                stackFrames: AI
              } = le(XI, this.errorSerializer);
              if (LI && !eI && !AI) return void this.api.pushError(new Error(II.consoleErrorPrefix + LI));
              this.api.pushError(new Error(II.consoleErrorPrefix + LI), {
                type: eI,
                stackFrames: AI
              })
            }
          } catch (KI) {
            this.logError(KI)
          }
        }))
      }
      destroy() {
        var II;
        null === (II = this.subscription) || void 0 === II || II.unsubscribe(), this.subscription = void 0
      }
    };
    De.defaultDisabledLevels = [pe.DEBUG, pe.TRACE, pe.LOG], De.consoleErrorPrefix = "console.error: ";
    const Oe = [];
    var Me = class extends Le {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ee
      }
      initialize() {
        this.logDebug("Initializing"),
          function(II) {
            const LI = window.onerror;
            window.onerror = function() {
              for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
              try {
                const {
                  value: LI,
                  type: eI,
                  stackFrames: XI
                } = Fe(AI), aI = AI[4];
                if (LI) {
                  const AI = {
                    type: eI,
                    stackFrames: XI
                  };
                  null != aI && (AI.originalError = aI), II.pushError(new Error(LI), AI)
                }
              } finally {
                null === LI || void 0 === LI || LI.apply(window, AI)
              }
            }
          }(this.api),
          function(II) {
            const LI = LI => {
              var eI;
              let AI, XI, aI = LI;
              if (aI.reason) aI = LI.reason;
              else if (null === (eI = LI.detail) || void 0 === eI ? void 0 : eI.reason) {
                var KI;
                aI = null === (KI = LI.detail) || void 0 === KI ? void 0 : KI.reason
              }
              let SI = [];
              OI(aI) ? (AI = `Non-Error promise rejection captured with value: ${String(aI)}`, XI = "UnhandledRejection") : [AI, XI, SI] = We(aI), AI && II.pushError(new Error(AI), {
                type: XI,
                stackFrames: SI
              })
            };
            window.addEventListener("unhandledrejection", LI), Oe.push(LI)
          }(this.api)
      }
    };
    const Ne = "unknown";
    var Ze = class extends Le {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ee, this.waitingForActivation = !1, this.sendViewChangedEvent = II => {
          var LI;
          if (this.waitingForActivation || document.prerendering) return;
          const eI = II.view;
          if (eI && eI.name !== (null === (LI = this.notifiedView) || void 0 === LI ? void 0 : LI.name)) {
            var AI, XI, aI;
            const II = null !== (AI = null === (XI = this.notifiedView) || void 0 === XI ? void 0 : XI.name) && void 0 !== AI ? AI : Ne;
            this.notifiedView = eI, this.api.pushEvent(dL, {
              fromView: II,
              toView: null !== (aI = eI.name) && void 0 !== aI ? aI : Ne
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
    class je {
      t;
      o = 0;
      i = [];
      l(II) {
        if (II.hadRecentInput) return;
        const LI = this.i[0],
          eI = this.i.at(-1);
        this.o && LI && eI && II.startTime - eI.startTime < 1e3 && II.startTime - LI.startTime < 5e3 ? (this.o += II.value, this.i.push(II)) : (this.o = II.value, this.i = [II]), this.t?.(II)
      }
    }
    const Qe = () => {
        const II = performance.getEntriesByType("navigation")[0];
        if (II && II.responseStart > 0 && II.responseStart < performance.now()) return II
      },
      ie = II => {
        if ("loading" === document.readyState) return "loading";
        const LI = Qe();
        if (LI) {
          if (II < LI.domInteractive) return "loading";
          if (0 === LI.domContentLoadedEventStart || II < LI.domContentLoadedEventStart) return "dom-interactive";
          if (0 === LI.domComplete || II < LI.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Ve = II => {
        const LI = II.nodeName;
        return 1 === II.nodeType ? LI.toLowerCase() : LI.toUpperCase().replace(/^#/, "")
      },
      Ee = II => {
        let LI = "";
        try {
          for (; 9 !== II?.nodeType;) {
            const eI = II,
              AI = eI.id ? "#" + eI.id : [Ve(eI), ...Array.from(eI.classList ?? []).sort()].join(".");
            if (LI.length + AI.length > 99) return LI || AI;
            if (LI = LI ? AI + ">" + LI : AI, eI.id) break;
            II = eI.parentNode
          }
        } catch {}
        return LI
      },
      xe = new WeakMap;

    function Ye(II, LI) {
      let eI = xe.get(LI);
      return eI || (eI = new WeakMap, xe.set(LI, eI)), eI.get(II) || eI.set(II, new LI), eI.get(II)
    }
    let re = -1;
    const Re = () => re,
      qe = II => {
        addEventListener("pageshow", (LI => {
          LI.persisted && (re = LI.timeStamp, II(LI))
        }), !0)
      },
      te = (II, LI, eI, AI) => {
        let XI, aI;
        return KI => {
          LI.value >= 0 && (KI || AI) && (aI = LI.value - (XI ?? 0), (aI || void 0 === XI) && (XI = LI.value, LI.delta = aI, LI.rating = ((II, LI) => II > LI[1] ? "poor" : II > LI[0] ? "needs-improvement" : "good")(LI.value, eI), II(LI)))
        }
      },
      ge = II => {
        requestAnimationFrame((() => requestAnimationFrame((() => II()))))
      },
      Pe = () => Qe()?.activationStart ?? 0;
    let be = -1;
    const ke = new Set,
      oe = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      IA = II => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === II.type)
            for (const II of ke) II();
          isFinite(be) || (be = "visibilitychange" === II.type ? II.timeStamp : 0, removeEventListener("prerenderingchange", IA, !0))
        }
      },
      LA = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (be = 1 / 0), be < 0) {
          const II = Pe(),
            LI = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((LI => "hidden" === LI.name && LI.startTime >= II))?.startTime;
          be = LI ?? oe(), addEventListener("visibilitychange", IA, !0), addEventListener("prerenderingchange", IA, !0), qe((() => {
            setTimeout((() => {
              be = oe()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return be
          },
          onHidden(II) {
            ke.add(II)
          }
        }
      },
      eA = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eI = arguments.length > 2 ? arguments[2] : void 0,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          XI = arguments.length > 4 ? arguments[4] : void 0,
          aI = arguments.length > 5 ? arguments[5] : void 0,
          KI = arguments.length > 6 ? arguments[6] : void 0;
        const SI = Qe(),
          fI = SI?.navigationId || 0;
        let GI = "navigate";
        return eI ? GI = eI : Re() >= 0 ? GI = "back-forward-cache" : SI && (document.prerendering || Pe() > 0 ? GI = "prerender" : document.wasDiscarded ? GI = "restore" : SI.type && (GI = SI.type.replace(/_/g, "-"))), {
          name: II,
          value: LI,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: GI,
          navigationId: AI || fI,
          navigationInteractionId: XI,
          navigationURL: aI || SI?.name,
          navigationStartTime: KI || 0
        }
      },
      AA = function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const AI = II.filter((II => PerformanceObserver.supportedEntryTypes.includes(II)));
          if (AI.length > 0) {
            const II = new PerformanceObserver((II => {
              queueMicrotask((() => {
                const eI = II.getEntries();
                AI.length > 1 && eI.sort(((II, LI) => II.startTime + II.duration - (LI.startTime + LI.duration))), LI(eI)
              }))
            }));
            for (const LI of AI) II.observe({
              type: LI,
              buffered: !0,
              ...eI
            });
            return II
          }
        } catch {}
      },
      XA = II => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && II && II.reportSoftNavs,
      aA = (II, LI) => {
        if (II.set(LI.navigationId, LI), II.size > 2) {
          const LI = II.keys().next().value;
          void 0 !== LI && II.delete(LI)
        }
      },
      KA = II => {
        let LI = !1;
        return () => {
          LI || (II(), LI = !0)
        }
      };
    class SA {
      u
    }
    const fA = II => {
        document.prerendering ? addEventListener("prerenderingchange", II, !0) : II()
      },
      GA = [1800, 3e3],
      uA = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = XA(LI);
        fA((() => {
          const AI = Ye(LI, SA),
            XI = LA();
          let aI, KI = eA("FCP");
          const SI = AA(["paint"], (II => {
            for (const LI of II) "first-contentful-paint" === LI.name && (SI.disconnect(), LI.startTime < XI.firstHiddenTime && (KI.value = Math.max(LI.startTime - Pe(), 0), KI.entries.push(LI), KI.navigationId = LI.navigationId || KI.navigationId, aI(!0)))
          }));
          SI && (aI = te(II, KI, GA, LI.reportAllChanges), qe((eI => {
            KI = eA("FCP", -1, "back-forward-cache", KI.navigationId, KI.navigationInteractionId, KI.navigationURL, Re()), aI = te(II, KI, GA, LI.reportAllChanges), ge((() => {
              KI.value = performance.now() - eI.timeStamp, aI(!0)
            }))
          }))), eI && AA(["soft-navigation"], (eI => {
            eI.forEach((eI => {
              AI.u && eI.navigationId && aA(AI.u, eI);
              const XI = Math.max((eI.presentationTime || eI.paintTime || 0) - eI.startTime, 0);
              KI = eA("FCP", XI, "soft-navigation", eI.navigationId, eI.interactionId, eI.name, eI.startTime), aI = te(II, KI, GA, LI.reportAllChanges), aI(!0)
            }))
          }), LI)
        }))
      },
      yA = [.1, .25],
      TA = II => II.find((II => 1 === II.node?.nodeType)) || II[0];
    let HA = 0,
      vA = 1 / 0,
      cA = 0;
    const JA = II => {
      for (const LI of II) LI.interactionId && (vA = Math.min(vA, LI.interactionId), cA = Math.max(cA, LI.interactionId), HA = cA ? (cA - vA) / 7 + 1 : 0)
    };
    let BA;
    const hA = () => BA ? HA : performance.interactionCount ?? 0;
    class pA {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return hA() - this.h
      }
      D() {
        this.h = hA(), this.v.length = 0, this.p.clear()
      }
      S(II) {
        const LI = this.T(),
          eI = Math.min(this.v.length - 1, Math.floor(LI / 50));
        return !LI || -1 !== eI || "soft-navigation" !== II && "back-forward-cache" !== II ? this.v[eI] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(II) {
        if (this.m?.(II), !II.interactionId) return;
        const LI = this.v.at(-1);
        let eI = this.p.get(II.interactionId);
        if (eI || this.v.length < 10 || II.duration > LI.k) {
          if (eI ? II.duration > eI.k ? (eI.entries = [II], eI.k = II.duration) : II.duration === eI.k && II.startTime === eI.entries[0].startTime && eI.entries.push(II) : (eI = {
              id: II.interactionId,
              entries: [II],
              k: II.duration
            }, this.p.set(eI.id, eI), this.v.push(eI)), this.v.sort(((II, LI) => LI.k - II.k)), this.v.length > 10) {
            const II = this.v.splice(10);
            for (const LI of II) this.p.delete(LI.id)
          }
          this.M?.(eI)
        }
      }
    }
    const zA = II => {
        const LI = "requestIdleCallback" in globalThis ? 1e3 : 0,
          eI = globalThis.requestIdleCallback || setTimeout,
          AI = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) II();
        else {
          const XI = KA(II);
          let aI = -1;
          const KI = () => {
            AI(aI), XI()
          };
          addEventListener("visibilitychange", KI, {
            once: !0,
            capture: !0
          }), aI = eI((() => {
            removeEventListener("visibilitychange", KI, {
              capture: !0
            }), XI()
          }), {
            timeout: LI
          })
        }
      },
      dA = [200, 500],
      CA = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eI = Ye(LI = Object.assign({}, LI), pA);
        let AI = [],
          XI = [],
          aI = 0;
        const KI = new WeakMap,
          SI = new WeakMap;
        let fI = !1;
        const GI = () => {
            fI || (fI = !0, zA(uI))
          },
          uI = () => {
            const II = new Set(eI.v.map((II => KI.get(II.entries[0])))),
              LI = XI.length - 10;
            XI = XI.filter(((eI, AI) => AI >= LI || II.has(eI)));
            const SI = new Set;
            for (const eI of XI) {
              const II = yI(eI.startTime, eI.processingEnd);
              for (const LI of II) SI.add(LI)
            }
            const GI = AI.length - 10;
            AI = AI.filter(((II, LI) => SI.has(II) || LI >= GI && II.startTime > aI)), fI = !1
          };
        eI.m = II => {
          const eI = II.startTime + II.duration;
          let AI;
          aI = Math.max(aI, II.processingEnd);
          for (let aI = XI.length - 1; aI >= 0; aI--) {
            const KI = XI[aI];
            if (Math.abs(eI - KI.renderTime) <= 8) {
              AI = KI, AI.startTime = Math.min(II.startTime, AI.startTime), AI.processingStart = Math.min(II.processingStart, AI.processingStart), AI.processingEnd = Math.max(II.processingEnd, AI.processingEnd), LI.includeProcessedEventEntries && AI.entries.push(II);
              break
            }
          }
          AI || (AI = {
            startTime: II.startTime,
            processingStart: II.processingStart,
            processingEnd: II.processingEnd,
            renderTime: eI,
            entries: LI.includeProcessedEventEntries ? [II] : []
          }, XI.push(AI)), II.interactionId && KI.set(II, AI), GI()
        }, eI.M = II => {
          if (!SI.get(II)) {
            const eI = II.entries.find((II => II.target))?.target;
            if (eI) {
              const AI = LI.generateTarget?.(eI) ?? Ee(eI);
              SI.set(II, AI)
            } else {
              const LI = II.entries.find((II => II.targetSelector))?.targetSelector;
              LI && SI.set(II, LI)
            }
          }
        };
        const yI = (II, LI) => {
          const eI = [];
          for (const XI of AI)
            if (!(XI.startTime + XI.duration < II)) {
              if (XI.startTime > LI) break;
              eI.push(XI)
            } return eI
        };
        AA(["long-animation-frame"], (II => {
            AI = AI.concat(II), GI()
          }), LI),
          function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const eI = LA();
            fA((() => {
              "interactionCount" in performance || BA || (BA = AA(["event"], JA, {
                durationThreshold: 0
              }));
              let AI, XI = eA("INP");
              const aI = Ye(LI, pA),
                KI = (eI, KI, SI, fI, GI) => {
                  aI.D(), XI = eA("INP", -1, eI, KI, SI, fI, GI), AI = te(II, XI, dA, LI.reportAllChanges)
                },
                SI = () => {
                  const II = aI.S(XI.navigationType);
                  II && II.k !== XI.value && (XI.value = II.k, XI.entries = II.entries, AI())
                },
                fI = II => {
                  SI(), AI(!0), KI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime)
                },
                GI = function(II) {
                  let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  zA((() => {
                    for (const LI of II) "soft-navigation" !== LI.entryType ? aI.l(LI) : fI(LI);
                    SI(), LI && AI(!0)
                  }))
                },
                uI = ["event", "first-input"];
              XA(LI) && uI.push("soft-navigation");
              const yI = AA(uI, GI, {
                ...LI,
                durationThreshold: LI.durationThreshold ?? 40
              });
              AI = te(II, XI, dA, LI.reportAllChanges), yI && (eI.onHidden((() => {
                GI(yI.takeRecords(), !0)
              })), qe((() => {
                KI("back-forward-cache", XI.navigationId, XI.navigationInteractionId, XI.navigationURL, Re())
              })))
            }))
          }((LI => {
            II((II => {
              if (0 === II.entries.length) {
                const LI = II.navigationStartTime || 0,
                  eI = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: II.value,
                    loadState: ie(LI)
                  };
                return Object.assign(II, {
                  attribution: eI
                })
              }
              const LI = II.entries[0],
                AI = KI.get(LI),
                XI = Math.max(AI.processingStart, LI.startTime),
                aI = Math.max(LI.startTime + LI.duration, XI),
                fI = Math.min(AI.processingEnd, aI),
                GI = AI.entries.sort(((II, LI) => II.processingStart - LI.processingStart)),
                uI = yI(LI.startTime, fI),
                TI = eI.p.get(LI.interactionId),
                HI = {
                  interactionTarget: SI.get(TI),
                  interactionType: LI.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: LI.startTime,
                  nextPaintTime: aI,
                  processedEventEntries: GI,
                  longAnimationFrameEntries: uI,
                  inputDelay: XI - LI.startTime,
                  processingDuration: fI - XI,
                  presentationDelay: aI - fI,
                  loadState: ie(LI.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (II => {
                const LI = II.interactionTime,
                  eI = II.nextPaintTime;
                if (!II.longAnimationFrameEntries?.length || !LI || !eI) return;
                const AI = II.inputDelay,
                  XI = II.processingDuration;
                let aI, KI, SI = 0,
                  fI = 0,
                  GI = 0,
                  uI = 0;
                for (const HI of II.longAnimationFrameEntries) {
                  fI = fI + HI.startTime + HI.duration - HI.styleAndLayoutStart;
                  for (const II of HI.scripts) {
                    const eI = II.startTime + II.duration;
                    if (eI < LI) continue;
                    const GI = eI - Math.max(LI, II.startTime),
                      yI = II.duration ? GI / II.duration * II.forcedStyleAndLayoutDuration : 0;
                    SI += GI - yI, fI += yI, GI > uI && (KI = II.startTime < LI + AI ? "input-delay" : II.startTime >= LI + AI + XI ? "presentation-delay" : "processing-duration", aI = II, uI = GI)
                  }
                }
                const yI = II.longAnimationFrameEntries.at(-1),
                  TI = yI ? yI.startTime + yI.duration : 0;
                TI >= LI + AI + XI && (GI = eI - TI), aI && KI && (II.longestScript = {
                  entry: aI,
                  subpart: KI,
                  intersectingDuration: uI
                }), II.totalScriptDuration = SI, II.totalStyleAndLayoutDuration = fI, II.totalPaintDuration = GI, II.totalUnattributedDuration = eI - LI - SI - fI - GI
              })(HI), Object.assign(II, {
                attribution: HI
              })
            })(LI))
          }), LI)
      };
    class wA {
      m;
      u;
      l(II) {
        this.m?.(II)
      }
    }
    const mA = [2500, 4e3];
    let UA = 50;
    const sA = [];
    AA(["resource"], (II => {
      for (const LI of II) sA.push(LI), sA.length > UA && sA.shift()
    }));
    const WA = [800, 1800],
      FA = II => {
        document.prerendering ? fA((() => FA(II))) : "complete" !== document.readyState ? addEventListener("load", (() => FA(II)), !0) : setTimeout(II)
      },
      lA = "load_state",
      nA = "time_to_first_byte";
    var DA = class {
        constructor(II, LI) {
          this.corePushMeasurement = II, this.webVitalConfig = LI
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var II;
          ! function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const eI = Ye(LI = Object.assign({}, LI), je),
              AI = new WeakMap;
            eI.t = II => {
                if (II?.sources?.length) {
                  const eI = TA(II.sources),
                    XI = eI?.node;
                  if (XI) {
                    const II = LI.generateTarget?.(XI) ?? Ee(XI);
                    AI.set(eI, II)
                  }
                }
              },
              function(II) {
                let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const eI = LA();
                uA(KA((() => {
                  let AI, XI = eA("CLS", 0);
                  const aI = Ye(LI, je),
                    KI = (eI, KI, SI, fI, GI) => {
                      XI = eA("CLS", 0, eI, KI, SI, fI, GI), aI.o = 0, AI = te(II, XI, yA, LI.reportAllChanges)
                    },
                    SI = function() {
                      let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      aI.o > XI.value && (XI.value = aI.o, XI.entries = aI.i), AI(II)
                    },
                    fI = II => {
                      SI(!0), KI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime)
                    },
                    GI = II => {
                      for (const LI of II) "soft-navigation" !== LI.entryType ? aI.l(LI) : fI(LI);
                      SI()
                    },
                    uI = ["layout-shift"];
                  XA(LI) && uI.push("soft-navigation");
                  const yI = AA(uI, GI);
                  yI && (AI = te(II, XI, yA, LI.reportAllChanges), eI.onHidden((() => {
                    GI(yI.takeRecords()), AI(!0)
                  })), qe((() => {
                    KI("back-forward-cache", XI.navigationId, XI.navigationInteractionId, XI.navigationURL, Re()), ge(AI)
                  })), setTimeout(AI))
                })))
              }((LI => {
                II((II => {
                  let LI = {};
                  if (II.entries.length) {
                    const eI = II.entries.reduce(((II, LI) => II.value > LI.value ? II : LI));
                    if (eI?.sources?.length) {
                      const II = TA(eI.sources);
                      II && (LI = {
                        largestShiftTarget: AI.get(II),
                        largestShiftTime: eI.startTime,
                        largestShiftValue: eI.value,
                        largestShiftSource: II,
                        largestShiftEntry: eI,
                        loadState: ie(eI.startTime)
                      })
                    }
                  }
                  return Object.assign(II, {
                    attribution: LI
                  })
                })(LI))
              }), LI)
          }((II => {
            const {
              loadState: LI,
              largestShiftValue: eI,
              largestShiftTime: AI,
              largestShiftTarget: XI
            } = II.attribution, aI = this.buildInitialValues(II);
            this.addIfPresent(aI, "largest_shift_value", eI), this.addIfPresent(aI, "largest_shift_time", AI);
            const KI = this.buildInitialContext(II);
            this.addIfPresent(KI, lA, LI), this.addIfPresent(KI, "largest_shift_target", XI), this.pushMeasurement(aI, KI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureFCP() {
          var II;
          ! function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const eI = Ye(LI = Object.assign({}, LI), SA);
            XA(LI) && (eI.u = new Map), uA((LI => {
              II((II => {
                let LI = {
                  timeToFirstByte: 0,
                  firstByteToFCP: II.value,
                  loadState: ie(Re())
                };
                if ("soft-navigation" !== II.navigationType) {
                  if (II.entries.length) {
                    const eI = Qe(),
                      AI = II.entries.at(-1);
                    if (eI) {
                      const XI = eI.responseStart,
                        aI = eI.activationStart || 0,
                        KI = Math.max(0, XI - aI);
                      LI = {
                        timeToFirstByte: KI,
                        firstByteToFCP: II.value - KI,
                        loadState: ie(II.entries[0].startTime),
                        navigationEntry: eI,
                        fcpEntry: AI
                      }
                    }
                  }
                } else {
                  const AI = eI.u?.get(II.navigationId);
                  AI && (LI = {
                    timeToFirstByte: 0,
                    firstByteToFCP: II.value,
                    loadState: "complete",
                    navigationEntry: AI
                  })
                }
                return Object.assign(II, {
                  attribution: LI
                })
              })(LI))
            }), LI)
          }((II => {
            const {
              firstByteToFCP: LI,
              timeToFirstByte: eI,
              loadState: AI
            } = II.attribution, XI = this.buildInitialValues(II);
            this.addIfPresent(XI, "first_byte_to_fcp", LI), this.addIfPresent(XI, nA, eI);
            const aI = this.buildInitialContext(II);
            this.addIfPresent(aI, lA, AI), this.pushMeasurement(XI, aI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureINP() {
          var II;
          CA((II => {
            var LI;
            const {
              interactionTime: eI,
              presentationDelay: AI,
              inputDelay: XI,
              processingDuration: aI,
              nextPaintTime: KI,
              loadState: SI,
              interactionTarget: fI,
              interactionType: GI,
              totalScriptDuration: uI,
              totalStyleAndLayoutDuration: yI,
              totalPaintDuration: TI,
              totalUnattributedDuration: HI,
              longestScript: vI
            } = II.attribution, cI = this.buildInitialValues(II);
            this.addIfPresent(cI, "interaction_time", eI), this.addIfPresent(cI, "presentation_delay", AI), this.addIfPresent(cI, "input_delay", XI), this.addIfPresent(cI, "processing_duration", aI), this.addIfPresent(cI, "next_paint_time", KI), this.addNumberIfDefined(cI, "total_script_duration", uI), this.addNumberIfDefined(cI, "total_style_and_layout_duration", yI), this.addNumberIfDefined(cI, "total_paint_duration", TI), this.addNumberIfDefined(cI, "total_unattributed_duration", HI), this.addNumberIfDefined(cI, "longest_script_intersecting_duration", null === vI || void 0 === vI ? void 0 : vI.intersectingDuration);
            const JI = this.buildInitialContext(II);
            this.addIfPresent(JI, lA, SI), this.addIfPresent(JI, "interaction_target", fI), this.addIfPresent(JI, "interaction_type", GI), this.addIfPresent(JI, "longest_script_subpart", null === vI || void 0 === vI ? void 0 : vI.subpart), this.addIfPresent(JI, "longest_script_invoker_type", null === vI || void 0 === vI ? void 0 : vI.entry.invokerType), (null === (LI = this.webVitalConfig) || void 0 === LI ? void 0 : LI.trackAttributionSources) && (this.addIfPresent(JI, "longest_script_invoker", null === vI || void 0 === vI ? void 0 : vI.entry.invoker), this.addIfPresent(JI, "longest_script_source_url", null === vI || void 0 === vI ? void 0 : vI.entry.sourceURL), this.addIfPresent(JI, "longest_script_source_function_name", null === vI || void 0 === vI ? void 0 : vI.entry.sourceFunctionName), this.addIfPresent(JI, "longest_script_source_char_position", void 0 !== (null === vI || void 0 === vI ? void 0 : vI.entry.sourceCharPosition) ? String(vI.entry.sourceCharPosition) : void 0)), this.pushMeasurement(cI, JI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureLCP() {
          var II;
          ! function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (LI = Object.assign({}, LI)).resourceBufferSize && (UA = LI.resourceBufferSize);
            const eI = Ye(LI, wA),
              AI = new WeakMap;
            XA(LI) && (eI.u = new Map), eI.m = II => {
                const eI = II.element;
                if (eI) {
                  const XI = LI.generateTarget?.(eI) ?? Ee(eI);
                  AI.set(II, XI)
                } else II.id && AI.set(II, `#${II.id}`)
              },
              function(II) {
                let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  eI = !1;
                const AI = XA(LI);
                fA((() => {
                  let XI, aI = LA(),
                    KI = eA("LCP");
                  const SI = Ye(LI, wA),
                    fI = (AI, SI, fI, GI, uI) => {
                      KI = eA("LCP", -1, AI, SI, fI, GI, uI), XI = te(II, KI, mA, LI.reportAllChanges), eI = !1, "soft-navigation" === AI && (aI = LA(!0))
                    },
                    GI = II => {
                      SI.u && II.navigationId && aA(SI.u, II), eI || XI(!0), fI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime);
                      const LI = II.getLargestInteractionContentfulPaint?.();
                      LI && uI([LI])
                    },
                    uI = II => {
                      LI.reportAllChanges || AI || (II = II.slice(-1));
                      for (const LI of II) {
                        if (!LI) continue;
                        if ("soft-navigation" === LI.entryType) {
                          GI(LI);
                          continue
                        }
                        let II = 0,
                          eI = [],
                          AI = LI.startTime;
                        if ("largest-contentful-paint" === LI.entryType) II = Math.max(LI.startTime - Pe(), 0), SI.l(LI), eI = [LI];
                        else if ("interaction-contentful-paint" === LI.entryType) {
                          const XI = LI;
                          if (!KI.navigationId) continue;
                          if ("interactionId" in XI && XI.interactionId != KI.navigationInteractionId) continue;
                          AI = XI.largestContentfulPaint?.renderTime || 0, II = Math.max(AI - LI.startTime, 0), XI.largestContentfulPaint && (SI.l(XI.largestContentfulPaint), eI = [XI.largestContentfulPaint])
                        }
                        AI < aI.firstHiddenTime && (KI.value = II, KI.entries = eI, XI())
                      }
                    },
                    yI = ["largest-contentful-paint"];
                  AI && yI.push("interaction-contentful-paint", "soft-navigation");
                  const TI = AA(yI, uI);
                  if (TI) {
                    XI = te(II, KI, mA, LI.reportAllChanges);
                    const aI = ["keydown", "click", "visibilitychange"],
                      SI = II => {
                        if (II.isTrusted && !eI) {
                          const II = KI.id;
                          zA((() => {
                            if (!eI) {
                              if (!AI) {
                                TI.disconnect();
                                for (const II of aI) removeEventListener(II, SI, {
                                  capture: !0
                                })
                              }
                              II === KI.id && (eI = !0, XI(!0))
                            }
                          }))
                        }
                      };
                    for (const II of aI) addEventListener(II, SI, {
                      capture: !0
                    });
                    qe((AI => {
                      fI("back-forward-cache", KI.navigationId, KI.navigationInteractionId, KI.navigationURL, Re()), XI = te(II, KI, mA, LI.reportAllChanges), ge((() => {
                        KI.value = performance.now() - AI.timeStamp, eI = !0, XI(!0)
                      }))
                    }))
                  }
                }))
              }((LI => {
                II((II => {
                  let LI = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: II.value
                  };
                  if (II.entries.length) {
                    const XI = II.entries.at(-1),
                      aI = II => II.name === XI.url && (II.requestStart || II.startTime) <= XI.startTime,
                      KI = XI.url && (sA.findLast(aI) || performance.getEntriesByType("resource").findLast(aI));
                    let SI;
                    LI.target = AI.get(XI), LI.lcpEntry = XI, XI.url && (LI.url = XI.url), KI && (LI.lcpResourceEntry = KI);
                    let fI = 0,
                      GI = 0;
                    if ("soft-navigation" !== II.navigationType ? (SI = Qe(), fI = SI?.activationStart ?? 0, GI = SI?.responseStart ?? 0) : (fI = II.navigationStartTime || 0, SI = eI.u?.get(II.navigationId)), SI) {
                      const eI = Math.max(0, GI - fI),
                        AI = Math.max(eI, KI ? (KI.requestStart || KI.startTime) - fI : 0),
                        XI = Math.min(II.value, Math.max(AI, KI ? KI.responseEnd - fI : 0));
                      LI = {
                        ...LI,
                        timeToFirstByte: eI,
                        resourceLoadDelay: AI - eI,
                        resourceLoadDuration: XI - AI,
                        elementRenderDelay: II.value - XI,
                        navigationEntry: SI
                      }
                    }
                  }
                  return Object.assign(II, {
                    attribution: LI
                  })
                })(LI))
              }), LI)
          }((II => {
            var LI;
            const {
              elementRenderDelay: eI,
              resourceLoadDelay: AI,
              resourceLoadDuration: XI,
              timeToFirstByte: aI,
              target: KI,
              url: SI,
              lcpResourceEntry: fI
            } = II.attribution, GI = this.buildInitialValues(II);
            this.addIfPresent(GI, "element_render_delay", eI), this.addIfPresent(GI, "resource_load_delay", AI), this.addIfPresent(GI, "resource_load_duration", XI), this.addIfPresent(GI, nA, aI);
            const uI = this.buildInitialContext(II);
            this.addIfPresent(uI, "element", KI), (null === (LI = this.webVitalConfig) || void 0 === LI ? void 0 : LI.trackAttributionSources) && (this.addIfPresent(uI, "resource_url", SI), this.addIfPresent(uI, "resource_delivery_type", null === fI || void 0 === fI ? void 0 : fI.deliveryType), this.addIfPresent(uI, "resource_initiator_type", null === fI || void 0 === fI ? void 0 : fI.initiatorType)), this.pushMeasurement(GI, uI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureTTFB() {
          var II;
          ! function(II) {
            ! function(II) {
              let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const eI = XA(LI);
              let AI = eA("TTFB"),
                XI = te(II, AI, WA, LI.reportAllChanges);
              FA((() => {
                const aI = Qe();
                if (aI) {
                  const KI = aI.responseStart;
                  AI.value = Math.max(KI - Pe(), 0), AI.entries = [aI], XI(!0), qe((() => {
                    AI = eA("TTFB", 0, "back-forward-cache", AI.navigationId, AI.navigationInteractionId, AI.navigationURL, Re()), XI = te(II, AI, WA, LI.reportAllChanges), XI(!0)
                  })), eI && AA(["soft-navigation"], (eI => {
                    eI.forEach((eI => {
                      eI.navigationId && (AI = eA("TTFB", 0, "soft-navigation", eI.navigationId, eI.interactionId, eI.name, eI.startTime), AI.entries = [eI], XI = te(II, AI, WA, LI.reportAllChanges), XI(!0))
                    }))
                  }), LI)
                }
              }))
            }((LI => {
              II((II => {
                const LI = II.entries[0];
                let eI = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: LI
                };
                if (II.entries.length && LI instanceof PerformanceNavigationTiming) {
                  const AI = LI.activationStart || 0,
                    XI = Math.max((LI.workerStart || LI.fetchStart || 0) - AI, 0),
                    aI = Math.max(LI.domainLookupStart - AI, 0),
                    KI = Math.max(LI.connectStart - AI, 0),
                    SI = Math.max(LI.connectEnd - AI, 0);
                  eI = {
                    waitingDuration: XI,
                    cacheDuration: aI - XI,
                    dnsDuration: KI - aI,
                    connectionDuration: SI - KI,
                    requestDuration: II.value - SI,
                    navigationEntry: LI
                  }
                }
                return Object.assign(II, {
                  attribution: eI
                })
              })(LI))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((II => {
            const {
              dnsDuration: LI,
              connectionDuration: eI,
              requestDuration: AI,
              waitingDuration: XI,
              cacheDuration: aI
            } = II.attribution, KI = this.buildInitialValues(II);
            this.addIfPresent(KI, "dns_duration", LI), this.addIfPresent(KI, "connection_duration", eI), this.addIfPresent(KI, "request_duration", AI), this.addIfPresent(KI, "waiting_duration", XI), this.addIfPresent(KI, "cache_duration", aI);
            const SI = this.buildInitialContext(II);
            this.pushMeasurement(KI, SI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        buildInitialValues(II) {
          return {
            [II.name.toLowerCase()]: II.value,
            delta: II.delta
          }
        }
        buildInitialContext(II) {
          var LI;
          const eI = null !== (LI = IL("com.grafana.faro.lastNavigationId", bI)) && void 0 !== LI ? LI : Ne;
          return {
            id: II.id,
            rating: II.rating,
            navigation_type: II.navigationType,
            navigation_entry_id: eI
          }
        }
        pushMeasurement(II, LI) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: II
          }, {
            context: LI
          })
        }
        addIfPresent(II, LI, eI) {
          eI && (II[LI] = eI)
        }
        addNumberIfDefined(II, LI, eI) {
          void 0 !== eI && (II[LI] = eI)
        }
      },
      OA = class extends Le {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ee
        }
        initialize() {
          this.logDebug("Initializing"), new DA(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const MA = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function NA() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const LI of II)
        if ("traceparent" === LI.name) {
          if (!MA.test(LI.description)) continue;
          const [, II, eI] = LI.description.split("-");
          if (null != II && null != eI) return {
            traceId: II,
            spanId: eI
          };
          break
        }
    }

    function ZA(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: eI,
        monoNow: AI
      } = LI;
      return Math.min(eI, eI - (AI - II))
    }

    function jA(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [eI, AI] of Object.entries(LI)) {
        const LI = II[eI];
        return null != LI && (lI(AI) ? AI.includes(LI) : LI === AI)
      }
      return !0
    }

    function QA(II) {
      const {
        connectEnd: LI,
        connectStart: eI,
        decodedBodySize: AI,
        domainLookupEnd: XI,
        domainLookupStart: aI,
        duration: KI,
        encodedBodySize: SI,
        fetchStart: fI,
        initiatorType: GI,
        name: uI,
        nextHopProtocol: yI,
        redirectEnd: TI,
        redirectStart: HI,
        renderBlockingStatus: vI,
        requestStart: cI,
        responseEnd: JI,
        responseStart: BI,
        responseStatus: hI,
        secureConnectionStart: pI,
        transferSize: zI,
        workerStart: dI
      } = II;
      return {
        name: uI,
        httpHost: VA(uI),
        duration: EA(KI),
        tcpHandshakeTime: EA(LI - eI),
        dnsLookupTime: EA(XI - aI),
        tlsNegotiationTime: EA(LI - pI),
        responseStatus: EA(hI),
        redirectTime: EA(TI - HI),
        requestTime: EA(BI - cI),
        responseTime: EA(JI - BI),
        fetchTime: EA(JI - fI),
        serviceWorkerTime: EA(dI > 0 ? fI - dI : 0),
        decodedBodySize: EA(AI),
        encodedBodySize: EA(SI),
        cacheHitStatus: function() {
          let II = "fullLoad";
          0 === zI ? AI > 0 && (II = "cache") : null != hI ? 304 === hI && (II = "conditionalFetch") : SI > 0 && zI < SI && (II = "conditionalFetch");
          return II
        }(),
        renderBlockingStatus: EA(vI),
        protocol: yI,
        initiatorType: GI,
        visibilityState: document.visibilityState,
        ttfb: EA(BI - cI),
        transferSize: EA(zI)
      }
    }

    function iA(II) {
      const {
        activationStart: LI,
        domComplete: eI,
        domContentLoadedEventEnd: AI,
        domContentLoadedEventStart: XI,
        domInteractive: aI,
        fetchStart: KI,
        loadEventEnd: SI,
        loadEventStart: fI,
        responseStart: GI,
        type: uI
      } = II, yI = function() {
        var II;
        return null != (null === (II = performance.timing) || void 0 === II ? void 0 : II.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return uL(uL({}, QA(II)), {}, {
        pageLoadTime: EA(eI - KI),
        documentParsingTime: EA(yI ? aI - yI : null),
        domProcessingTime: EA(eI - aI),
        domContentLoadHandlerTime: EA(AI - XI),
        onLoadTime: EA(SI - fI),
        ttfb: EA(Math.max(GI - (null !== LI && void 0 !== LI ? LI : 0), 0)),
        type: uI
      })
    }

    function VA(II) {
      try {
        return new URL(II).host || Ne
      } catch (LI) {
        return Ne
      }
    }

    function EA(II) {
      return null == II ? Ne : "number" === typeof II ? Math.round(II > 0 ? II : 0).toString() : II.toString()
    }
    const xA = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function YA(II, LI, eI, AI, XI, aI, KI) {
      try {
        var SI = II[aI](KI),
          fI = SI.value
      } catch (II) {
        return void eI(II)
      }
      SI.done ? LI(fI) : Promise.resolve(fI).then(AI, XI)
    }

    function rA(II) {
      return function() {
        var LI = this,
          eI = arguments;
        return new Promise((function(AI, XI) {
          var aI = II.apply(LI, eI);

          function KI(II) {
            YA(aI, AI, XI, KI, SI, "next", II)
          }

          function SI(II) {
            YA(aI, AI, XI, KI, SI, "throw", II)
          }
          KI(void 0)
        }))
      }
    }
    const RA = new he;
    var qA = class extends Le {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ee
      }
      initialize() {
        var II = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let LI = !1;
        const eI = () => {
          ! function(II) {
            if ("complete" === document.readyState) II();
            else {
              const LI = () => {
                "complete" === document.readyState && (II(), document.removeEventListener("readystatechange", LI))
              };
              document.addEventListener("readystatechange", LI)
            }
          }(rA((function*() {
            if (LI) return;
            const eI = II.api.pushEvent,
              {
                faroNavigationId: AI
              } = yield function(II) {
                let LI;
                const eI = new Promise((II => {
                  LI = II
                }));
                return new PerformanceObserver((eI => {
                  var AI;
                  const [XI] = eI.getEntries();
                  if (null == XI || gI(XI.name)) return;
                  const aI = XI.toJSON();
                  let KI = NA(null === aI || void 0 === aI ? void 0 : aI.serverTiming);
                  const SI = null !== (AI = IL("com.grafana.faro.lastNavigationId", bI)) && void 0 !== AI ? AI : Ne,
                    fI = uL(uL({}, iA(aI)), {}, {
                      faroNavigationId: BL(),
                      faroPreviousNavigationId: SI
                    });
                  LL("com.grafana.faro.lastNavigationId", fI.faroNavigationId, bI), II("faro.performance.navigation", fI, void 0, {
                    spanContext: KI,
                    timestampOverwriteMs: ZA(aI.startTime)
                  }), LI(fI)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), eI
              }(eI);
            LI || null == AI || function(II, LI, eI, AI) {
              const XI = AI.trackResources;
              new PerformanceObserver((AI => {
                const aI = AI.getEntries(),
                  KI = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const SI of aI) {
                  if (gI(SI.name)) continue;
                  null === eI || void 0 === eI || eI.notify({
                    type: "resource"
                  });
                  const AI = SI.toJSON();
                  let aI = NA(null === AI || void 0 === AI ? void 0 : AI.serverTiming);
                  (null == XI && jA(AI, xA) || XI) && LI("faro.performance.resource", uL(uL({}, QA(AI)), {}, {
                    faroNavigationId: II,
                    faroResourceId: BL()
                  }), void 0, {
                    spanContext: aI,
                    timestampOverwriteMs: ZA(AI.startTime, KI)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(AI, eI, RA, II.config)
          })))
        };
        this.cancelInitialization = () => {
          LI = !0, document.removeEventListener("prerenderingchange", eI)
        }, document.prerendering ? document.addEventListener("prerenderingchange", eI, {
          once: !0
        }) : eI()
      }
      destroy() {
        var II;
        null === (II = this.cancelInitialization) || void 0 === II || II.call(this), this.cancelInitialization = void 0
      }
    };
    const tA = "data-faro-user-action-name",
      gA = tA.replace(/-name$/, "-timeout"),
      PA = 1e3;

    function bA(II) {
      return `data-${(II.startsWith("data-")?II.slice(5):II).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function kA(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YL;
      if (void 0 === II) return LI;
      let AI = NaN;
      try {
        AI = "string" === typeof II && "" === II.trim() ? NaN : Number(II)
      } catch (XI) {}
      return !Number.isFinite(AI) || AI <= 0 ? (eI(`initialActivityTimeout must be a finite number greater than zero; using ${LI} ms`), LI) : AI > 1e3 ? (eI(`initialActivityTimeout cannot exceed ${PA} ms; clamping to the maximum`), PA) : AI
    }

    function oA(II, LI, eI) {
      return void 0 !== II && window.clearTimeout(II), window.setTimeout((() => {
        LI()
      }), eI)
    }

    function IX(II) {
      return II.type === Be
    }
    let LX, eX;

    function AX() {
      return LX || (LX = new he), eX || (eX = new MutationObserver(((II, LI) => {
        LX.notify({
          type: "dom-mutation"
        })
      })), eX.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), LX
    }
    const XX = "fetch",
      aX = "xhr";
    let KX, SX, fX, GX, uX = !1;

    function yX() {
      if (KX) return KX;

      function II(II) {
        KX.notify({
          type: Je,
          request: II
        })
      }

      function LI(II) {
        KX.notify({
          type: Be,
          request: II
        })
      }
      return KX = new he, uX || (! function(II) {
        let {
          onRequestEnd: LI,
          onRequestStart: eI
        } = II;
        fX || (fX = window.fetch);
        window.fetch = function() {
          var II, AI;
          const XI = null !== (II = PI(arguments[0])) && void 0 !== II ? II : "",
            aI = gI(XI),
            KI = (null !== (AI = arguments[1]) && void 0 !== AI ? AI : {}).method,
            SI = BL();
          return aI || eI({
            url: XI,
            method: KI,
            requestId: SI,
            apiType: XX
          }), fX.apply(this, arguments).then((II => (aI || LI({
            url: XI,
            method: KI,
            requestId: SI,
            apiType: XX
          }), II))).catch((II => {
            throw aI || LI({
              url: XI,
              method: KI,
              requestId: SI,
              apiType: XX
            }), II
          }))
        }
      }({
        onRequestStart: II,
        onRequestEnd: LI
      }), function(II) {
        let {
          onRequestStart: LI,
          onRequestEnd: eI
        } = II;
        SX || (SX = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const II = arguments[1],
            AI = gI(II),
            XI = arguments[0],
            aI = BL();
          this.addEventListener("loadstart", (function() {
            AI || LI({
              url: II,
              method: XI,
              requestId: aI,
              apiType: aX
            })
          })), this.addEventListener("load", (function() {
            AI || eI({
              url: II,
              method: XI,
              requestId: aI,
              apiType: aX
            })
          })), this.addEventListener("error", (function() {
            AI || eI({
              url: II,
              method: XI,
              requestId: aI,
              apiType: aX
            })
          })), this.addEventListener("abort", (function() {
            AI || eI({
              url: II,
              method: XI,
              requestId: aI,
              apiType: aX
            })
          })), SX.apply(this, arguments)
        }
      }({
        onRequestStart: II,
        onRequestEnd: LI
      }), uX = !0), KX
    }
    let TX, HX = !1;
    let vX = function(II) {
      return II[II.Started = 0] = "Started", II[II.Halted = 1] = "Halted", II[II.Cancelled = 2] = "Cancelled", II[II.Ended = 3] = "Ended", II
    }({});
    var cX = class {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = II, this.logDebug = LI, this.initialActivityTimeout = eI, this.http = yX(), this.dom = AX(), this.perf = (GX || (GX = new he), HX || (TX = RA.subscribe((II => {
          "resource" === II.type && GX.notify({
            type: "resource-entry"
          })
        })), HX = !0), GX), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new he).merge(this.http, this.dom, this.perf).takeWhile((() => [vX.Started, vX.Halted].includes(this.userAction.getState()))).filter((II => !!(this.userAction.getState() !== vX.Halted || IX(II) && this.runningRequests.has(II.request.requestId)))).subscribe((II => {
          (function(II) {
            return II.type === Je
          })(II) && this.runningRequests.set(II.request.requestId, II.request), IX(II) && this.runningRequests.delete(II.request.requestId), IX(II) ? this.userAction.getState() === vX.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((II => [vX.Ended, vX.Cancelled].includes(II))).first().subscribe((() => this.cleanup())), this.startupTid = oA(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === vX.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === vX.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = oA(this.haltTid, (() => {
          this.userAction.getState() === vX.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var II, LI;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (II = this.allMonitorsSub) || void 0 === II || II.unsubscribe(), null === (LI = this.stateSub) || void 0 === LI || LI.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(II) {
        void 0 !== II && window.clearTimeout(II)
      }
    };

    function JX(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YL;
      var eI;
      const {
        api: AI,
        config: XI,
        internalLogger: aI
      } = II, KI = kA(null === (eI = XI.userActionsInstrumentation) || void 0 === eI ? void 0 : eI.initialActivityTimeout, 100, LI);
      return {
        processUserEvent: function(II) {
          var LI, eI;
          const aI = null !== (LI = null === (eI = XI.userActionsInstrumentation) || void 0 === eI ? void 0 : eI.dataAttributeName) && void 0 !== LI ? LI : tA,
            KI = II.target;
          if (!(KI instanceof Element)) return;
          const SI = function(II, LI) {
              let eI = II;
              for (; eI;) {
                if (eI.hasAttribute(LI)) return eI;
                eI = eI.parentElement
              }
              return null
            }(KI, bA(aI)),
            fI = function(II, LI) {
              if (!II) return;
              const eI = function(II) {
                  return bA(II).slice(5).replace(/-(.)/g, ((II, LI) => LI.toUpperCase()))
                }(LI),
                AI = II.dataset;
              for (const XI in AI)
                if (XI === eI) return AI[XI]
            }(SI, aI);
          if (!SI || !fI) return;
          const GI = function(II, LI) {
            const eI = II.getAttribute(function(II) {
              const LI = bA(II);
              return LI.endsWith("-name") ? `${LI.slice(0,-5)}-timeout` : `${LI}-timeout`
            }(LI));
            return null === eI ? void 0 : Number(eI)
          }(SI, aI);
          AI.startUserAction(fI, {}, {
            triggerName: II.type,
            initialActivityTimeout: GI
          })
        },
        processUserActionStarted: function(II, eI) {
          const AI = II,
            XI = kA(eI, KI, LI);
          new cX(AI, aI.debug, XI).attach()
        }
      }
    }
    const BX = "user_action_start",
      hX = {
        Normal: "normal",
        Critical: "critical"
      };
    var pX = class {
        constructor() {
          this.buffer = []
        }
        addItem(II) {
          this.buffer.push(II)
        }
        flushBuffer(II) {
          if (FI(II))
            for (const LI of this.buffer) II(LI);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      zX = class extends he {
        constructor(II) {
          let {
            name: LI,
            parentId: eI,
            trigger: AI,
            transports: XI,
            attributes: aI,
            trackUserActionsExcludeItem: KI,
            importance: SI = hX.Normal,
            pushEvent: fI
          } = II;
          super(), this.name = LI, this.attributes = aI, this.id = BL(), this.trigger = AI, this.parentId = null !== eI && void 0 !== eI ? eI : this.id, this.trackUserActionsExcludeItem = KI, this.importance = SI, this._pushEvent = fI, this._itemBuffer = new pX, this._transports = XI, this._state = 0, this._start()
        }
        addItem(II) {
          return 0 === this._state && (this._itemBuffer.addItem(II), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = TL(), this._startTimeMono = HL())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((II => {
            this._transports.execute(II)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const II = TL(),
            LI = HL() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((II => {
            if (function(II, LI) {
                return (null === LI || void 0 === LI ? void 0 : LI(II)) || "measurement" === II.type && "web-vitals" === II.payload.type
              }(II, this.trackUserActionsExcludeItem)) return void this._transports.execute(II);
            const LI = kL(kL({}, II), {}, {
              payload: kL(kL({}, II.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(LI)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", kL({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: II.toString(),
            userActionDuration: LI.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, ZL(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: II => (II.action = {
              id: this.id,
              name: this.name
            }, II)
          })
        }
        getState() {
          return this._state
        }
      };
    const dX = new he;

    function CX(II, LI) {
      return !!II && (0 === (null === II || void 0 === II ? void 0 : II.getState()) && (II.addItem(LI), !0))
    }
    var wX = class extends Le {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ee
        }
        initialize() {
          const {
            processUserEvent: II,
            processUserActionStarted: LI
          } = JX(cI, (II => this.logWarn(II)));
          this._processUserEvent = II, this._processKeydown = LI => {
            [" ", "Enter"].includes(LI.key) && II(LI)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = dX.subscribe((II => {
            let {
              type: eI,
              userAction: AI,
              initialActivityTimeout: XI
            } = II;
            "user_action_start" === eI && LI(AI, XI)
          }))
        }
        destroy() {
          var II;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (II = this._userActionSub) || void 0 === II || II.unsubscribe()
        }
      },
      mX = class extends Le {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ee, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(II) {
          const LI = {
            blockedURI: II.blockedURI,
            columnNumber: II.columnNumber,
            disposition: II.disposition,
            documentURI: II.documentURI,
            effectiveDirective: II.effectiveDirective,
            lineNumber: II.lineNumber,
            originalPolicy: II.originalPolicy,
            referrer: II.referrer,
            sample: II.sample,
            sourceFile: II.sourceFile,
            statusCode: II.statusCode,
            violatedDirective: II.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", ZL(LI))
        }
      };
    var UX = class extends he {
      constructor(II, LI) {
        var eI, AI, XI, aI;
        super(), this._tracking = !1, this.eventsObservable = II, this._options = {
          inactivityMs: null !== (eI = null === LI || void 0 === LI ? void 0 : LI.inactivityMs) && void 0 !== eI ? eI : 100,
          drainTimeoutMs: null !== (AI = null === LI || void 0 === LI ? void 0 : LI.drainTimeoutMs) && void 0 !== AI ? AI : 1e4,
          isOperationStart: null !== (XI = null === LI || void 0 === LI ? void 0 : LI.isOperationStart) && void 0 !== XI ? XI : () => {},
          isOperationEnd: null !== (aI = null === LI || void 0 === LI ? void 0 : LI.isOperationEnd) && void 0 !== aI ? aI : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((II => {
          var LI;
          this._lastEventTime = HL(), null === (LI = this._currentEvents) || void 0 === LI || LI.push(II);
          const eI = this._options.isOperationStart(II);
          var AI;
          eI && (null === (AI = this._activeOperations) || void 0 === AI || AI.set(eI, !0));
          const XI = this._options.isOperationEnd(II);
          var aI;
          XI && (null === (aI = this._activeOperations) || void 0 === aI || aI.delete(XI));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = HL(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let II;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), II = this.hasActiveOperations() ? HL() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: II
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = sX(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = sX(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(II) {
        II && clearTimeout(II)
      }
    };

    function sX(II, LI, eI) {
      return II && clearTimeout(II), II = setTimeout((() => {
        LI()
      }), eI)
    }
    let WX;
    const FX = new Set,
      lX = new Map;
    let nX, DX, OX, MX, NX, ZX, jX, QX, iX = !1;
    var VX = class extends Le {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ee
      }
      initialize() {
        const II = yX(),
          LI = AX(),
          eI = function() {
            function II(II, LI) {
              const eI = null !== LI && void 0 !== LI ? LI : location.href;
              eI !== DX && (nX.notify({
                type: "url-change",
                from: DX,
                to: eI,
                trigger: II
              }), DX = eI)
            }
            if (nX || (nX = new he, DX = location.href), !iX)
              if ("navigation" in window && "NavigateEvent" in window) {
                jX = LI => {
                  try {
                    const eI = null === LI || void 0 === LI ? void 0 : LI.destination;
                    (null === eI || void 0 === eI ? void 0 : eI.sameDocument) && "string" === typeof eI.url && II("navigate", eI.url)
                  } catch (eI) {}
                }, window.navigation.addEventListener("navigate", jX);
                const LI = window.NavigateEvent;
                LI && LI.prototype && "function" === typeof LI.prototype.intercept && (QX || (QX = LI.prototype.intercept), LI.prototype.intercept = function(LI) {
                  try {
                    const LI = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      eI = null === this || void 0 === this ? void 0 : this.destination;
                    LI && eI && !1 === eI.sameDocument && "string" === typeof eI.url && II("navigate-intercept", eI.url)
                  } catch (eI) {}
                  return QX.call(this, LI)
                }), iX = !0
              } else OX || (OX = window.history.pushState), window.history.pushState = function() {
                for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
                const XI = OX.apply(window.history, eI);
                return II("pushState"), XI
              }, MX || (MX = window.history.replaceState), window.history.replaceState = function() {
                for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
                const XI = MX.apply(window.history, eI);
                return II("replaceState"), XI
              }, NX = () => II("popstate"), ZX = () => II("hashchange"), window.addEventListener("popstate", NX), window.addEventListener("hashchange", ZX), iX = !0;
            return nX
          }(),
          AI = (XI = ["pointerdown", "keydown"], WX || (WX = new he), XI.forEach((II => {
            if (!FX.has(II)) {
              const LI = () => {
                WX.notify({
                  type: "interaction",
                  name: II
                })
              };
              window.addEventListener(II, LI), FX.add(II), lX.set(II, LI)
            }
          })), WX);
        var XI;
        const aI = new UX((new he).merge(II, LI, eI), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: II => function(II) {
            return II.type === Je
          }(II) ? II.request.requestId : void 0,
          isOperationEnd: II => function(II) {
            return II.type === Be
          }(II) ? II.request.requestId : void 0
        });
        aI.filter((II => "tracking-ended" === II.message)).subscribe((II => {
          var LI, eI;
          if ((null === (LI = II.events) || void 0 === LI ? void 0 : LI.some((II => "url-change" === II.type))) && (null === (eI = II.events) || void 0 === eI ? void 0 : eI.some((II => "dom-mutation" === II.type)))) {
            var AI;
            const LI = null === (AI = II.events) || void 0 === AI ? void 0 : AI.find((II => "url-change" === II.type));
            cI.api.pushEvent("faro.navigation", {
              fromUrl: null === LI || void 0 === LI ? void 0 : LI.from,
              toUrl: null === LI || void 0 === LI ? void 0 : LI.to,
              sameDocument: String(!0),
              duration: II.duration
            })
          }
        })), AI.subscribe((() => {
          aI.startTracking()
        }))
      }
    };

    function EX() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const LI = [new wX, new Me, new OA, new Ae, new Ze, new VX];
      return !1 !== II.enablePerformanceInstrumentation && LI.unshift(new qA), !1 !== II.enableContentSecurityPolicyInstrumentation && LI.push(new mX), !1 !== II.captureConsole && LI.push(new De), LI
    }
    var xX = eI(10220);
    let YX, rX;

    function RX() {
      const II = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return YX === II && rX || (rX = new xX.UAParser(II).getResult(), YX = II), rX
    }
    const qX = () => {
        const {
          browser: II,
          os: LI,
          ua: eI
        } = RX(), {
          name: AI,
          version: XI
        } = II, {
          name: aI,
          version: KI
        } = LI, SI = navigator.language, fI = eI.includes("Mobi"), GI = function() {
          if (!AI || !XI) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== AI && void 0 !== AI ? AI : Ne,
            version: null !== XI && void 0 !== XI ? XI : Ne,
            os: `${null!==aI&&void 0!==aI?aI:Ne} ${null!==KI&&void 0!==KI?KI:Ne}`,
            userAgent: null !== eI && void 0 !== eI ? eI : Ne,
            language: null !== SI && void 0 !== SI ? SI : Ne,
            mobile: fI,
            brands: null !== GI && void 0 !== GI ? GI : Ne,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      tX = () => {
        const {
          name: II,
          version: LI
        } = RX().os;
        if (!II && !LI) return {};
        const eI = {};
        return II && (eI.name = II), LI && (eI.version = LI), {
          os: eI
        }
      };

    function gX(II) {
      var LI, eI, AI;
      return {
        id: null !== (LI = null === (eI = cI.config) || void 0 === eI || null === (eI = eI.sessionTracking) || void 0 === eI || null === (AI = eI.generateSessionId) || void 0 === AI ? void 0 : AI.call(eI)) && void 0 !== LI ? LI : BL(),
        attributes: II
      }
    }
    const PX = () => ({
      sdk: {
        name: "faro-web",
        version: ee
      }
    });
    var bX = class extends Ie {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let kX = function(II) {
      return II.EXCEPTION = "exception", II.LOG = "log", II.MEASUREMENT = "measurement", II.TRACE = "trace", II.EVENT = "event", II
    }({});
    const oX = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Ia(II, LI) {
      var eI, AI;
      if (void 0 === LI) return II;
      if (void 0 === II) return {
        resourceSpans: LI
      };
      const XI = null === (eI = II.resourceSpans) || void 0 === eI ? void 0 : eI[0];
      if (void 0 === XI) return II;
      const aI = (null === XI || void 0 === XI ? void 0 : XI.scopeSpans) || [],
        KI = (null === LI || void 0 === LI || null === (AI = LI[0]) || void 0 === AI ? void 0 : AI.scopeSpans) || [];
      return kL(kL({}, II), {}, {
        resourceSpans: [kL(kL({}, XI), {}, {
          scopeSpans: [...aI, ...KI]
        })]
      })
    }

    function La(II) {
      let LI = {
        meta: {}
      };
      return void 0 !== II[0] && (LI.meta = II[0].meta), II.forEach((II => {
        switch (II.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const eI = oX[II.type],
              AI = LI[eI];
            LI = kL(kL({}, LI), {}, {
              [eI]: void 0 === AI ? [II.payload] : [...AI, II.payload]
            });
            break
          }
          case "trace":
            LI = kL(kL({}, LI), {}, {
              traces: Ia(LI.traces, II.payload.resourceSpans)
            })
        }
      })), LI
    }
    var ea = class extends bX {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = II, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ee
      }
      send(II) {
        var LI;
        return this.unpatchedConsole[null !== (LI = this.options.level) && void 0 !== LI ? LI : pe.DEBUG]("New event", La([II]))
      }
    };
    const Aa = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Xa = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      aa = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Ka = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Sa = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      fa = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Ga(II) {
      let {
        weekday: LI,
        day: eI,
        month: AI,
        year: XI,
        hour: aI,
        minute: KI,
        second: SI
      } = II;
      if (XI < 1900 || eI < 1 || aI > 23 || KI > 59 || SI > 60) return;
      const fI = 60 === SI,
        GI = new Date(0);
      return GI.setUTCFullYear(XI, AI, eI), GI.setUTCHours(aI, KI, fI ? 59 : SI, 0), GI.getUTCDay() === LI && GI.getUTCDate() === eI && GI.getUTCMonth() === AI && GI.getUTCFullYear() === XI && GI.getUTCHours() === aI && GI.getUTCMinutes() === KI && GI.getUTCSeconds() === (fI ? 59 : SI) ? GI.getTime() + (fI ? 1e3 : 0) : void 0
    }
    var ua = class {
      constructor(II) {
        this.options = II, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var II = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const LI = this.sequence++;
        let eI = !1;
        return {
          deliver: function() {
            var eI = rA((function*(eI) {
              const AI = II.options.getNow();
              let XI, aI = 0;
              for (;;) {
                var KI, SI, fI;
                const GI = II.options.retry.maxAttempts - aI,
                  uI = yield II.runAttempt((() => eI(GI, II.unloading)), aI > 0);
                if (aI += uI.attemptsMade, "success" === uI.kind) return {
                  kind: "success",
                  attempts: aI,
                  elapsedTimeMs: II.options.getNow() - AI
                };
                if (XI = uI.failure, "terminal" === uI.kind || II.unloading) return {
                  kind: "terminal",
                  attempts: aI,
                  elapsedTimeMs: II.options.getNow() - AI,
                  failure: XI
                };
                if (aI >= II.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: aI,
                  elapsedTimeMs: II.options.getNow() - AI,
                  failure: XI,
                  reason: "retries-exhausted"
                };
                if (null != uI.retryAfterMs && uI.retryAfterMs > II.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: aI,
                  elapsedTimeMs: II.options.getNow() - AI,
                  failure: XI,
                  reason: "retry-after-too-long"
                };
                const yI = Math.min(null !== (KI = uI.retryAfterMs) && void 0 !== KI ? KI : II.options.retry.initialBackoffMs * Math.pow(II.options.retry.backoffMultiplier, aI - 1), II.options.retry.maxBackoffMs);
                if (null === (SI = (fI = II.options).onRetry) || void 0 === SI || SI.call(fI, yI, aI + 1), yield II.waitForTurn(LI, yI)) {
                  const LI = II.options.retry.maxAttempts - aI,
                    XI = yield II.runAttempt((() => eI(LI, !0)));
                  return aI += XI.attemptsMade, {
                    kind: "success" === XI.kind ? "success" : "terminal",
                    attempts: aI,
                    elapsedTimeMs: II.options.getNow() - AI,
                    failure: "success" === XI.kind ? void 0 : XI.failure
                  }
                }
              }
            }));
            return function(II) {
              return eI.apply(this, arguments)
            }
          }(),
          release: () => {
            eI || (eI = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const II = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const LI of II) LI.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((eI, AI) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const LI = () => {
                this.inProgress--, this.runNextAttempt()
              };
              II().then((II => {
                LI(), eI(II)
              }), (II => {
                LI(), AI(II)
              }))
            },
            isRedelivery: LI
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const II = this.options.getNow(),
            LI = this.attemptQueue.findIndex((LI => {
              let {
                isRedelivery: eI
              } = LI;
              return this.unloading || !eI || II >= this.nextSendAt
            }));
          if (LI < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - II)));
          const [eI] = this.attemptQueue.splice(LI, 1);
          eI.isRedelivery && !this.unloading && (this.nextSendAt = II + 1), eI.run()
        }
      }
      waitForTurn(II, LI) {
        const eI = Math.min(LI * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((LI => {
          this.waiting.push({
            sequence: II,
            readyAt: this.options.getNow() + eI,
            resolve: LI
          }), this.waiting.sort(((II, LI) => II.readyAt === LI.readyAt ? II.sequence - LI.sequence : II.readyAt - LI.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const II = this.waiting[0],
          LI = II.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const LI = this.waiting.indexOf(II);
          LI >= 0 && this.waiting.splice(LI, 1), II.resolve(!1), this.scheduleNext()
        }), Math.max(0, LI - this.options.getNow()))
      }
    };

    function ya(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if ({}.hasOwnProperty.call(II, AI)) {
            if (LI.includes(AI)) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.includes(eI) || {}.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function Ta(II) {
      const {
        size: LI,
        concurrency: eI
      } = II, AI = [];
      let XI = 0;
      const aI = () => {
        if (XI < eI && AI.length) {
          const {
            producer: II,
            resolve: LI,
            reject: eI
          } = AI.shift();
          XI++, II().then((II => {
            XI--, aI(), LI(II)
          }), (II => {
            XI--, aI(), eI(II)
          }))
        }
      };
      return {
        add: II => {
          if (AI.length + XI >= LI) throw new Error("Task buffer full");
          return new Promise(((LI, eI) => {
            AI.push({
              producer: II,
              resolve: LI,
              reject: eI
            }), aI()
          }))
        }
      }
    }
    const Ha = ["headers"],
      va = ["keepalive", "signal"],
      ca = new Set([408, 425, 429, 500, 502, 503, 504]),
      Ja = new Set([429, 503]);
    let Ba = 0,
      ha = 0;
    var pa = class extends Error {};
    var za = class extends bX {
      constructor(II) {
        var LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI;
        super(), this.options = II, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ee, this.pendingCustomSends = 0, this.getNow = null !== (LI = II.getNow) && void 0 !== LI ? LI : Date.now, this.requestTimeoutMs = null !== (eI = II.requestTimeoutMs) && void 0 !== eI ? eI : 1e4, this.compressionEnabled = null !== (AI = II.requestCompression) && void 0 !== AI && AI && "undefined" !== typeof CompressionStream, II.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new ua({
          bufferSize: null !== (XI = II.bufferSize) && void 0 !== XI ? XI : 30,
          concurrency: null !== (aI = II.concurrency) && void 0 !== aI ? aI : 5,
          retry: {
            maxAttempts: null !== (KI = null === (SI = II.retry) || void 0 === SI ? void 0 : SI.maxAttempts) && void 0 !== KI ? KI : 3,
            initialBackoffMs: null !== (fI = null !== (GI = null === (uI = II.retry) || void 0 === uI ? void 0 : uI.initialBackoffMs) && void 0 !== GI ? GI : II.defaultRateLimitBackoffMs) && void 0 !== fI ? fI : 1e3,
            maxBackoffMs: null !== (yI = null === (TI = II.retry) || void 0 === TI ? void 0 : TI.maxBackoffMs) && void 0 !== yI ? yI : 3e4,
            backoffMultiplier: null !== (HI = null === (vI = II.retry) || void 0 === vI ? void 0 : vI.backoffMultiplier) && void 0 !== HI ? HI : 2
          },
          getNow: this.getNow,
          getRandom: null !== (cI = II.getRandom) && void 0 !== cI ? cI : Math.random,
          onRetry: (II, LI) => {
            this.logDebug(`Retrying failed request after ${II}ms. Attempt ${LI}.`)
          }
        }), this.customPromiseBuffer = Ta({
          size: null !== (JI = II.bufferSize) && void 0 !== JI ? JI : 30,
          concurrency: null !== (BI = II.concurrency) && void 0 !== BI ? BI : 5
        }), this.defaultPromiseBuffer = {
          add: II => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(II);
            const LI = this.deliveryQueue.reserve();
            if (!LI) throw new Error("Task buffer full");
            return this.runBufferedTask(LI, II)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (II => {
          II.persisted && this.deliveryQueue.resume()
        })))
      }
      send(II) {
        var LI = this;
        return rA((function*() {
          const eI = LI.promiseBuffer;
          if (eI !== LI.defaultPromiseBuffer || eI.add !== LI.defaultBufferAdd) {
            LI.pendingCustomSends++;
            try {
              yield eI.add((() => LI.deliver(II)))
            } catch (AI) {
              LI.logError("Permanent delivery failure", {
                error: AI,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              LI.pendingCustomSends--
            }
          } else yield LI.deliver(II)
        }))()
      }
      runBufferedTask(II, LI) {
        return rA((function*() {
          let eI;
          try {
            return yield II.deliver(rA((function*() {
              return eI = yield LI(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), eI
          } finally {
            II.release()
          }
        }))()
      }
      deliver(II) {
        var LI = this;
        return rA((function*() {
          const eI = LI.deliveryQueue.reserve();
          if (eI) try {
            const AI = yield LI.prepareRequest(II), XI = yield eI.deliver(((II, eI) => LI.performAttempt(AI, II, eI)));
            "terminal" === XI.kind && LI.logError("retries-exhausted" === XI.reason ? "Delivery retries exhausted" : "Permanent delivery failure", uL(uL({}, XI.failure), {}, {
              reason: XI.reason,
              attempts: XI.attempts,
              elapsedTimeMs: XI.elapsedTimeMs
            }))
          } catch (AI) {
            LI.logError("Permanent delivery failure", {
              error: AI,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            eI.release()
          } else LI.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var II;
        return [this.options.url].concat(null !== (II = this.config.ignoreUrls) && void 0 !== II ? II : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(II) {
        var LI = this;
        return rA((function*() {
          var eI, AI;
          const XI = La(II),
            aI = null === (eI = XI.meta.session) || void 0 === eI ? void 0 : eI.id,
            KI = JSON.stringify(XI),
            SI = null !== (AI = LI.options.requestOptions) && void 0 !== AI ? AI : {},
            {
              headers: fI = {}
            } = SI,
            GI = ya(SI, Ha),
            {
              keepalive: uI,
              signal: yI
            } = GI,
            TI = ya(GI, va),
            HI = {};
          for (const [II, LI] of Object.entries(fI)) HI[II] = "function" === typeof LI ? yield LI(): LI;
          let vI = KI,
            cI = function(II) {
              return "undefined" === typeof TextEncoder ? II.length : (new TextEncoder).encode(II).byteLength
            }(KI);
          const JI = {};
          return LI.compressionEnabled && (vI = yield LI.compress(KI), cI = vI.size, JI["Content-Encoding"] = "gzip"), {
            bodySize: cI,
            sessionId: aI,
            requestInit: uL({
              method: "POST",
              headers: uL(uL(uL(uL(uL({
                "Content-Type": "application/json"
              }, JI), HI), LI.options.apiKey ? {
                "x-api-key": LI.options.apiKey
              } : {}), aI ? {
                "x-faro-session-id": aI
              } : {}), {}, {
                "Idempotency-Key": BL(20)
              }),
              body: vI
            }, TI)
          }
        }))()
      }
      performAttempt(II, LI, eI) {
        var AI = this;
        return rA((function*() {
          var XI;
          const aI = null === (XI = AI.options.requestOptions) || void 0 === XI ? void 0 : XI.signal;
          if (null === aI || void 0 === aI ? void 0 : aI.aborted) return {
            kind: "terminal",
            failure: {
              error: aI.reason
            },
            attemptsMade: 0
          };
          let KI = 0;
          try {
            var SI;
            const XI = yield AI.fetchWithKeepaliveFallback(II.requestInit, II.bodySize, !!eI || (null === (SI = AI.options.requestOptions) || void 0 === SI ? void 0 : SI.keepalive), LI, (() => KI++));
            if (AI.handleResponse(XI, II.sessionId), XI.status >= 200 && XI.status < 300) return {
              kind: "success",
              attemptsMade: KI
            };
            const aI = {
              status: XI.status
            };
            return !ca.has(XI.status) || eI ? {
              kind: "terminal",
              failure: aI,
              attemptsMade: KI
            } : {
              kind: "retry",
              failure: aI,
              attemptsMade: KI,
              retryAfterMs: Ja.has(XI.status) ? AI.getRetryAfterDelayMs(XI) : void 0
            }
          } catch (fI) {
            const II = {
              error: fI
            };
            return (null === aI || void 0 === aI ? void 0 : aI.aborted) || !AI.isFetchNetworkError(fI) || eI ? {
              kind: "terminal",
              failure: II,
              attemptsMade: KI
            } : {
              kind: "retry",
              failure: II,
              attemptsMade: KI
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(II, LI, eI, AI, XI) {
        var aI = this;
        return rA((function*() {
          const KI = aI.getNow(),
            SI = aI.reserveKeepalive(LI, eI);
          try {
            return yield aI.fetchWithTimeout(uL(uL({}, II), {}, {
              keepalive: SI.keepalive
            }), aI.requestTimeoutMs, XI)
          } catch (GI) {
            var fI;
            if (SI.keepalive && AI > 1 && aI.isFetchNetworkError(GI) && !(GI instanceof pa) && !(null === (fI = aI.options.requestOptions) || void 0 === fI || null === (fI = fI.signal) || void 0 === fI ? void 0 : fI.aborted)) {
              aI.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const LI = aI.requestTimeoutMs - (aI.getNow() - KI);
              return aI.fetchWithTimeout(uL(uL({}, II), {}, {
                keepalive: !1
              }), LI, XI)
            }
            throw GI
          } finally {
            SI.release()
          }
        }))()
      }
      fetchWithTimeout(II, LI, eI) {
        var AI = this;
        return rA((function*() {
          var XI;
          const aI = null === (XI = AI.options.requestOptions) || void 0 === XI ? void 0 : XI.signal;
          if (AI.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return eI(), fetch(AI.options.url, uL(uL({}, II), {}, {
            signal: aI
          }));
          if (LI <= 0) throw new pa("Request timed out");
          const KI = new AbortController,
            SI = () => KI.abort(null === aI || void 0 === aI ? void 0 : aI.reason);
          null === aI || void 0 === aI || aI.addEventListener("abort", SI, {
            once: !0
          });
          let fI = !1;
          const GI = setTimeout((() => {
            fI = !0, KI.abort()
          }), LI);
          try {
            return eI(), yield fetch(AI.options.url, uL(uL({}, II), {}, {
              signal: KI.signal
            }))
          } catch (uI) {
            if (fI && !(null === aI || void 0 === aI ? void 0 : aI.aborted)) throw new pa("Request timed out");
            throw uI
          } finally {
            clearTimeout(GI), null === aI || void 0 === aI || aI.removeEventListener("abort", SI)
          }
        }))()
      }
      getRetryAfterDelayMs(II) {
        const LI = II.headers.get("Retry-After");
        if (!LI) return;
        if (/^\d+$/.test(LI)) {
          const II = 1e3 * Number(LI);
          return Number.isFinite(II) ? II : Number.POSITIVE_INFINITY
        }
        const eI = this.getNow(),
          AI = function(II, LI) {
            const eI = Aa.exec(II);
            if (eI) {
              const [, II, LI, AI, XI, aI, KI, SI] = eI;
              return Ga({
                weekday: Ka.indexOf(II),
                day: Number(LI),
                month: fa.indexOf(AI),
                year: Number(XI),
                hour: Number(aI),
                minute: Number(KI),
                second: Number(SI)
              })
            }
            const AI = Xa.exec(II);
            if (AI) {
              const [, II, eI, KI, SI, fI, GI, uI] = AI, yI = new Date(LI);
              if (Number.isNaN(yI.getTime())) return;
              const TI = yI.getUTCFullYear();
              let HI = 100 * Math.floor(TI / 100) + Number(SI);
              HI < TI && (HI += 100);
              const vI = fa.indexOf(KI),
                cI = {
                  month: vI,
                  day: Number(eI),
                  hour: Number(fI),
                  minute: Number(GI),
                  second: Number(uI),
                  millisecond: 0
                },
                JI = {
                  month: yI.getUTCMonth(),
                  day: yI.getUTCDate(),
                  hour: yI.getUTCHours(),
                  minute: yI.getUTCMinutes(),
                  second: yI.getUTCSeconds(),
                  millisecond: yI.getUTCMilliseconds()
                };
              return (HI > TI + 50 || HI === TI + 50 && (aI = JI, ((XI = cI).month - aI.month || XI.day - aI.day || XI.hour - aI.hour || XI.minute - aI.minute || XI.second - aI.second || XI.millisecond - aI.millisecond) > 0)) && (HI -= 100), Ga({
                weekday: Sa.indexOf(II),
                day: Number(eI),
                month: vI,
                year: HI,
                hour: Number(fI),
                minute: Number(GI),
                second: Number(uI)
              })
            }
            var XI, aI;
            const KI = aa.exec(II);
            if (!KI) return;
            const [, SI, fI, GI, uI, yI, TI, HI, vI] = KI;
            return Ga({
              weekday: Ka.indexOf(SI),
              day: Number(null !== GI && void 0 !== GI ? GI : uI),
              month: fa.indexOf(fI),
              year: Number(vI),
              hour: Number(yI),
              minute: Number(TI),
              second: Number(HI)
            })
          }(LI, eI);
        return null == AI ? void 0 : Math.max(0, AI - eI)
      }
      reserveKeepalive(II, LI) {
        if (!1 === LI || II > 6e4 || Ba + II > 6e4 || ha >= 9) return {
          keepalive: !1,
          release: YL
        };
        Ba += II, ha++;
        let eI = !1;
        return {
          keepalive: !0,
          release: () => {
            eI || (eI = !0, Ba -= II, ha--)
          }
        }
      }
      handleResponse(II, LI) {
        202 === II.status && "invalid" === II.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), LI), II.text().catch(YL)
      }
      isFetchNetworkError(II) {
        return II instanceof TypeError || II instanceof pa || II instanceof DOMException && "AbortError" === II.name
      }
      compress(II) {
        return rA((function*() {
          const LI = [],
            eI = new ReadableStream({
              start(LI) {
                LI.enqueue((new TextEncoder).encode(II)), LI.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: II,
              value: AI
            } = yield eI.read();
            if (II) return new Blob(LI);
            LI.push(AI)
          }
        }))()
      }
      extendFaroSession(II, LI, eI) {
        var AI, XI;
        const aI = II.sessionTracking;
        if (!(null === aI || void 0 === aI ? void 0 : aI.enabled)) return void LI("Session expired.");
        const {
          fetchUserSession: KI,
          storeUserSession: SI
        } = xL(aI), fI = null === (AI = this.metas.value.session) || void 0 === AI ? void 0 : AI.id, GI = null === (XI = KI()) || void 0 === XI ? void 0 : XI.sessionId;
        eI && eI === fI && eI === GI ? (lL({
          fetchUserSession: KI,
          storeUserSession: SI
        })({
          forceSessionExtend: !0
        }), LI("Session expired; created new session.")) : LI("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const da = () => {
      const II = window.k6;
      return {
        k6: uL({
          isK6Browser: !0
        }, (null === II || void 0 === II ? void 0 : II.testRunId) && {
          testRunId: null === II || void 0 === II ? void 0 : II.testRunId
        })
      }
    };
    let Ca, wa;

    function ma() {
      let {
        generatePageId: II,
        initialPageMeta: LI
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const eI = location.href;
        return FI(II) && Ca !== eI && (Ca = eI, wa = II(location)), {
          page: uL(uL({
            url: eI
          }, wa ? {
            id: wa
          } : {}), LI)
        }
      }
    }

    function Ua() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oL,
        LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eI = RL;
      return LI > 0 && (eI.error = LI >= 1 ? function() {
        for (var LI = arguments.length, AI = new Array(LI), XI = 0; XI < LI; XI++) AI[XI] = arguments[XI];
        II.error(`${eI.prefix}\n`, ...AI)
      } : YL, eI.warn = LI >= 2 ? function() {
        for (var LI = arguments.length, AI = new Array(LI), XI = 0; XI < LI; XI++) AI[XI] = arguments[XI];
        II.warn(`${eI.prefix}\n`, ...AI)
      } : YL, eI.info = LI >= 3 ? function() {
        for (var LI = arguments.length, AI = new Array(LI), XI = 0; XI < LI; XI++) AI[XI] = arguments[XI];
        II.info(`${eI.prefix}\n`, ...AI)
      } : YL, eI.debug = LI >= 4 ? function() {
        for (var LI = arguments.length, AI = new Array(LI), XI = 0; XI < LI; XI++) AI[XI] = arguments[XI];
        II.debug(`${eI.prefix}\n`, ...AI)
      } : YL), eI
    }
    const sa = "faro",
      Wa = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Fa = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function la(II) {
      var LI, eI, XI, aI, KI, SI;
      const fI = [],
        uI = Ua(II.unpatchedConsole, II.internalLoggerLevel);
      II.transports ? ((II.url || II.apiKey) && uI.error('if "transports" is defined, "url" and "apiKey" should not be defined'), fI.push(...II.transports)) : II.url ? fI.push(new za({
        url: II.url,
        apiKey: II.apiKey,
        requestCompression: II.requestCompression
      })) : uI.error('either "url" or "transports" must be defined');
      const {
        dedupe: yI = !0,
        eventDomain: TI = AI,
        globalObjectKey: HI = sa,
        instrumentations: vI = EX(),
        internalLoggerLevel: cI = qL,
        isolate: JI = !1,
        logArgsSerializer: BI = ne,
        metas: hI = Da(II),
        paused: pI = !1,
        preventGlobalExposure: zI = !1,
        unpatchedConsole: dI = oL,
        url: CI,
        experimental: wI
      } = II, mI = ya(II, Fa), UI = null !== (LI = null === wI || void 0 === wI ? void 0 : wI.trackNavigation) && void 0 !== LI && LI, sI = {
        dataAttributeName: bA(null !== (eI = null === (XI = II.userActionsInstrumentation) || void 0 === XI ? void 0 : XI.dataAttributeName) && void 0 !== eI ? eI : tA),
        excludeItem: null === (aI = II.userActionsInstrumentation) || void 0 === aI ? void 0 : aI.excludeItem,
        initialActivityTimeout: kA(null === (KI = II.userActionsInstrumentation) || void 0 === KI ? void 0 : KI.initialActivityTimeout, 100, (II => uI.warn(II)))
      };
      return uL(uL({}, mI), {}, {
        batching: uL(uL({}, Wa), II.batching),
        dedupe: yI,
        globalObjectKey: HI,
        instrumentations: na(vI, II),
        internalLoggerLevel: cI,
        isolate: JI,
        logArgsSerializer: BI,
        metas: hI,
        parseStacktrace: ce,
        paused: pI,
        preventGlobalExposure: zI,
        transports: fI,
        unpatchedConsole: dI,
        eventDomain: TI,
        ignoreUrls: [...null !== (SI = II.ignoreUrls) && void 0 !== SI ? SI : [], ...CI ? [CI] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: uL(uL(uL({}, GI), II.sessionTracking), Oa({
          trackGeolocation: II.trackGeolocation,
          sessionTracking: II.sessionTracking
        })),
        userActionsInstrumentation: sI,
        experimental: {
          trackNavigation: UI
        }
      })
    }

    function na(II, LI) {
      let {
        experimental: eI
      } = LI;
      var AI;
      const XI = null !== (AI = null === eI || void 0 === eI ? void 0 : eI.trackNavigation) && void 0 !== AI && AI;
      return II.filter((II => !("@grafana/faro-web-sdk:instrumentation-navigation" === II.name && !XI)))
    }

    function Da(II) {
      var LI, eI, AI;
      const {
        page: XI,
        generatePageId: aI
      } = null !== (LI = null === II || void 0 === II ? void 0 : II.pageTracking) && void 0 !== LI ? LI : {}, KI = [qX, tX, ma({
        generatePageId: aI,
        initialPageMeta: XI
      }), ...null !== (eI = II.metas) && void 0 !== eI ? eI : [], PX];
      return WI(null === (AI = window) || void 0 === AI ? void 0 : AI.k6) ? [...KI, da] : KI
    }

    function Oa(II) {
      let {
        trackGeolocation: LI,
        sessionTracking: eI
      } = II;
      var AI;
      const XI = {};
      return UI(LI) && (XI.geoLocationTrackingEnabled = LI), qI(XI) ? {} : {
        session: uL(uL({}, null !== (AI = null === eI || void 0 === eI ? void 0 : eI.session) && void 0 !== AI ? AI : {}), {}, {
          overrides: XI
        })
      }
    }
    const Ma = new WeakSet;

    function Na(II) {
      return Ma.add(II), II
    }

    function Za(II, LI) {
      if (II.capture) return Na(II.capture(LI));
      const eI = Na(II.value);
      return null === LI || void 0 === LI || LI(), eI
    }

    function ja(II) {
      const LI = `__faroBundleId_${II}`,
        eI = null === uI || void 0 === uI ? void 0 : uI[LI];
      if ("string" === typeof eI && "" !== eI) return eI;
      const AI = "undefined" !== typeof window ? window[LI] : void 0;
      return "string" === typeof AI && "" !== AI ? AI : void 0
    }

    function Qa(II) {
      var LI, eI;
      const AI = II.config.app.name,
        XI = AI ? function(II) {
          return null === uI || void 0 === uI ? void 0 : uI[`__faroGitHash_${II}`]
        }(AI) : void 0,
        aI = {
          sdk: {
            version: ee,
            name: "faro"
          },
          app: kL({
            bundleId: AI && ja(AI)
          }, void 0 !== XI ? {
            gitHash: XI
          } : {})
        },
        KI = null === (LI = II.config.sessionTracking) || void 0 === LI ? void 0 : LI.session;
      KI && II.api.setSession(KI), II.config.app && (aI.app = kL(kL({}, II.config.app), aI.app)), II.config.user && (aI.user = II.config.user), II.config.view && (aI.view = II.config.view), II.metas.add(aI, ...null !== (eI = II.config.metas) && void 0 !== eI ? eI : [])
    }
    var ia = class {
      constructor(II, LI) {
        var eI, AI;
        this.signalBuffer = [], this.itemLimit = null !== (eI = null === LI || void 0 === LI ? void 0 : LI.itemLimit) && void 0 !== eI ? eI : 50, this.sendTimeout = null !== (AI = null === LI || void 0 === LI ? void 0 : LI.sendTimeout) && void 0 !== AI ? AI : 250, this.paused = (null === LI || void 0 === LI ? void 0 : LI.paused) || !1, this.sendFn = II, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(II) {
        this.paused || (this.signalBuffer.push(II), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(II) {
        const LI = new Map;
        return II.forEach((II => {
          const eI = JSON.stringify(II.meta);
          let AI = LI.get(eI);
          AI = void 0 === AI ? [II] : [...AI, II], LI.set(eI, AI)
        })), Array.from(LI.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const II = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(II).forEach(this.sendFn)
        } catch (LI) {
          throw this.signalBuffer = [...II, ...this.signalBuffer], this.trimBufferToLimit(), LI
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Va(II, LI, eI, AI) {
      var XI;
      LI.debug("Initializing transports");
      const aI = [];
      let KI = [];
      const SI = II => {
        let LI = II;
        for (const AI of KI) {
          const II = LI.map(AI).filter(Boolean);
          if (0 === II.length) return [];
          LI = Ea(II, eI)
        }
        return LI
      };
      let fI;
      (null === (XI = eI.batching) || void 0 === XI ? void 0 : XI.enabled) && (fI = new ia((II => {
        const eI = SI(II);
        if (0 !== eI.length)
          for (const AI of aI) LI.debug(`Transporting item using ${AI.name}\n`, eI), AI.isBatched() && AI.send(eI)
      }), {
        sendTimeout: eI.batching.sendTimeout,
        itemLimit: eI.batching.itemLimit,
        paused: eI.paused
      }));
      return {
        add: function() {
          LI.debug("Adding transports");
          for (var XI = arguments.length, KI = new Array(XI), SI = 0; SI < XI; SI++) KI[SI] = arguments[SI];
          KI.forEach((XI => {
            LI.debug(`Adding "${XI.name}" transport`), aI.some((II => II === XI)) ? LI.warn(`Transport ${XI.name} is already added`) : (XI.unpatchedConsole = II, XI.internalLogger = LI, XI.config = eI, XI.metas = AI, aI.push(XI))
          }))
        },
        addBeforeSendHooks: function() {
          LI.debug("Adding beforeSendHooks\n", KI);
          for (var II = arguments.length, eI = new Array(II), AI = 0; AI < II; AI++) eI[AI] = arguments[AI];
          eI.forEach((II => {
            II && KI.push(II)
          }))
        },
        getBeforeSendHooks: () => [...KI],
        execute: II => {
          var XI;
          if (!eI.paused && VL(AI).shouldCapture()) {
            if (yI = II.meta, !Ma.has(yI)) {
              var KI, GI, uI;
              const LI = null === (KI = AI.value.session) || void 0 === KI ? void 0 : KI.id,
                XI = Za(AI);
              if (eI.paused) return;
              const aI = kL({}, II.meta);
              (null === (GI = aI.session) || void 0 === GI ? void 0 : GI.id) === LI && (null === (uI = XI.session) || void 0 === uI ? void 0 : uI.id) !== LI && (void 0 === XI.session ? delete aI.session : aI.session = XI.session), II = kL(kL({}, II), {}, {
                meta: Na(aI)
              })
            }
            var yI;
            (null === (XI = eI.batching) || void 0 === XI ? void 0 : XI.enabled) && (null === fI || void 0 === fI || fI.addItem(II)), (II => {
              var AI;
              if ((null === (AI = eI.batching) || void 0 === AI ? void 0 : AI.enabled) && aI.every((II => II.isBatched()))) return;
              const [XI] = SI([II]);
              if (void 0 !== XI)
                for (const SI of aI) {
                  var KI;
                  LI.debug(`Transporting item using ${SI.name}\n`, XI), SI.isBatched() ? (null === (KI = eI.batching) || void 0 === KI ? void 0 : KI.enabled) || SI.send([XI]) : SI.send(XI)
                }
            })(II)
          }
        },
        isPaused: () => eI.paused,
        pause: () => {
          LI.debug("Pausing transports"), null === fI || void 0 === fI || fI.pause(), eI.paused = !0
        },
        remove: function() {
          LI.debug("Removing transports");
          for (var II = arguments.length, eI = new Array(II), AI = 0; AI < II; AI++) eI[AI] = arguments[AI];
          eI.forEach((II => {
            LI.debug(`Removing "${II.name}" transport`);
            const eI = aI.indexOf(II); - 1 !== eI ? aI.splice(eI, 1) : LI.warn(`Transport "${II.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var II = arguments.length, eI = new Array(II), AI = 0; AI < II; AI++) eI[AI] = arguments[AI];
          LI.debug("Removing beforeSendHooks"), KI = KI.filter((II => !eI.includes(II)))
        },
        get transports() {
          return [...aI]
        },
        unpause: () => {
          LI.debug("Unpausing transports"), null === fI || void 0 === fI || fI.start(), eI.paused = !1
        }
      }
    }

    function Ea(II, LI) {
      if (LI.preserveOriginalError)
        for (const eI of II) "exception" === eI.type && delete eI.payload.originalError;
      return II
    }
    let xa = oL;

    function Ya(II) {
      var LI;
      return xa = null !== (LI = II.unpatchedConsole) && void 0 !== LI ? LI : xa, xa
    }
    let ra, Ra = RL;

    function qa(II, LI) {
      return Ra = Ua(II, LI.internalLoggerLevel), Ra
    }

    function ta(II) {
      let {
        internalLogger: LI,
        config: eI,
        metas: AI,
        transports: XI,
        tracesApi: aI,
        userActionsApi: KI
      } = II;
      var SI;
      LI.debug("Initializing exceptions API");
      let fI = null;
      ra = null !== (SI = eI.parseStacktrace) && void 0 !== SI ? SI : ra;
      const GI = II => {
          LI.debug("Changing stacktrace parser"), ra = null !== II && void 0 !== II ? II : ra
        },
        {
          ignoreErrors: uI = [],
          preserveOriginalError: yI
        } = eI;
      return GI(eI.parseStacktrace), {
        changeStacktraceParser: GI,
        getStacktraceParser: () => ra,
        pushError: function(II) {
          let {
            skipDedupe: SI,
            stackFrames: GI,
            type: TI,
            context: HI,
            spanContext: vI,
            timestampOverwriteMs: cI,
            originalError: JI,
            fingerprint: BI,
            fatal: hI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(II, LI) {
              const {
                message: eI,
                name: AI,
                stack: XI
              } = LI;
              return aI = II, KI = eI + " " + AI + " " + XI, aI.some((II => CI(II) ? KI.includes(II) : !!KI.match(II)));
              var aI, KI
            }(uI, null !== JI && void 0 !== JI ? JI : II)) try {
            var pI, zI;
            if (!VL(AI).shouldCapture()) return;
            const uI = ZL(kL(kL({}, function(II) {
                let LI = II.cause;
                jI(LI) ? LI = II.cause.toString() : null !== LI && (WI(II.cause) || lI(II.cause)) ? LI = NL(II.cause) : null != LI && (LI = II.cause.toString());
                return null == LI ? {} : {
                  cause: LI
                }
              }(null !== JI && void 0 !== JI ? JI : II)), null !== HI && void 0 !== HI ? HI : {})),
              CI = kL(kL(kL(kL({
                type: TI || II.name || "Error",
                value: II.message,
                timestamp: cI ? cL(cI) : vL(),
                trace: vI ? {
                  trace_id: vI.traceId,
                  span_id: vI.spanId
                } : aI.getTraceContext()
              }, qI(uI) ? {} : {
                context: uI
              }), yI ? {
                originalError: JI
              } : {}), BI ? {
                fingerprint: BI
              } : {}), void 0 !== hI ? {
                fatal: hI
              } : {});
            GI = null !== (pI = GI) && void 0 !== pI ? pI : II.stack ? null === ra || void 0 === ra ? void 0 : ra(II).frames : void 0, (null === GI || void 0 === GI ? void 0 : GI.length) && (CI.stacktrace = {
              frames: GI
            });
            const wI = {
              type: CI.type,
              value: CI.value,
              stacktrace: CI.stacktrace,
              context: CI.context,
              fingerprint: CI.fingerprint,
              fatal: null !== (zI = CI.fatal) && void 0 !== zI && zI
            };
            if (!SI && eI.dedupe && !dI(fI) && hL(wI, fI)) return void LI.debug("Skipping error push because it is the same as the last one\n", CI);
            const mI = fI,
              UI = Za(AI);
            if (fI !== mI && !SI && eI.dedupe && hL(wI, fI)) return;
            fI = wI;
            const sI = {
              meta: UI,
              payload: CI,
              type: "exception"
            };
            LI.debug("Pushing exception\n", sI), CX(KI.getActiveUserAction(), sI) || XI.execute(sI)
          } catch (wI) {
            LI.error("Error pushing event", wI)
          }
        }
      }
    }

    function ga(II, LI, eI, AI, XI) {
      LI.debug("Initializing API");
      let aI = null;
      const KI = function(II) {
          let {
            transports: LI,
            internalLogger: eI,
            config: AI,
            pushEvent: XI
          } = II;
          var aI;
          const KI = null === (aI = AI.userActionsInstrumentation) || void 0 === aI ? void 0 : aI.excludeItem;
          let SI;
          const fI = () => SI;
          return {
            startUserAction: (II, AI, aI) => {
              if (void 0 === fI()) {
                const eI = new zX({
                  name: II,
                  transports: LI,
                  attributes: AI,
                  trigger: (null === aI || void 0 === aI ? void 0 : aI.triggerName) || "faroApiCall",
                  importance: (null === aI || void 0 === aI ? void 0 : aI.importance) || hX.Normal,
                  trackUserActionsExcludeItem: KI,
                  pushEvent: XI
                });
                return eI.filter((II => [3, 2].includes(II))).first().subscribe((() => {
                  SI = void 0
                })), dX.notify({
                  type: BX,
                  userAction: eI,
                  initialActivityTimeout: null === aI || void 0 === aI ? void 0 : aI.initialActivityTimeout
                }), SI = eI, SI
              }
              eI.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: fI
          }
        }({
          transports: XI,
          config: eI,
          internalLogger: LI,
          pushEvent: (II, eI, AI, XI) => {
            aI ? aI(II, eI, AI, XI) : LI.warn("pushEventImpl is not initialized. Event dropped:", {
              name: II,
              attributes: eI,
              domain: AI,
              options: XI
            })
          }
        }),
        SI = function(II, LI, eI, AI, XI) {
          let aI;
          return LI.debug("Initializing traces API"), {
            getOTEL: () => aI,
            getTraceContext: () => {
              const II = null === aI || void 0 === aI ? void 0 : aI.trace.getSpanContext(aI.context.active());
              return II ? {
                trace_id: II.traceId,
                span_id: II.spanId
              } : void 0
            },
            initOTEL: (II, eI) => {
              LI.debug("Initializing OpenTelemetry"), aI = {
                trace: II,
                context: eI
              }
            },
            isOTELInitialized: () => !!aI,
            pushTraces: II => {
              try {
                if (!VL(AI).shouldCapture()) return;
                const eI = {
                  type: "trace",
                  payload: II,
                  meta: Za(AI)
                };
                LI.debug("Pushing trace\n", eI), XI.execute(eI)
              } catch (eI) {
                LI.error("Error pushing trace\n", eI)
              }
            }
          }
        }(0, LI, 0, AI, XI),
        fI = {
          unpatchedConsole: II,
          internalLogger: LI,
          userActionsApi: KI,
          config: eI,
          metas: AI,
          transports: XI,
          tracesApi: SI
        },
        GI = function(II) {
          let {
            internalLogger: LI,
            config: eI,
            metas: AI,
            transports: XI,
            tracesApi: aI,
            userActionsApi: KI
          } = II, SI = null;
          return {
            pushEvent: function(II, fI, GI) {
              let {
                skipDedupe: uI,
                spanContext: yI,
                timestampOverwriteMs: TI,
                customPayloadTransformer: HI = II => II
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!VL(AI).shouldCapture()) return;
                const vI = ZL(fI),
                  cI = HI({
                    name: II,
                    domain: null !== GI && void 0 !== GI ? GI : eI.eventDomain,
                    attributes: qI(vI) ? void 0 : vI,
                    timestamp: TI ? cL(TI) : vL(),
                    trace: yI ? {
                      trace_id: yI.traceId,
                      span_id: yI.spanId
                    } : aI.getTraceContext()
                  }),
                  JI = {
                    name: cI.name,
                    attributes: cI.attributes,
                    domain: cI.domain
                  };
                if (!uI && eI.dedupe && !dI(SI) && hL(JI, SI)) return void LI.debug("Skipping event push because it is the same as the last one\n", cI);
                const BI = SI,
                  hI = Za(AI);
                if (SI !== BI && !uI && eI.dedupe && hL(JI, SI)) return;
                SI = JI;
                const pI = {
                  meta: hI,
                  payload: cI,
                  type: "event"
                };
                LI.debug("Pushing event\n", pI), CX(KI.getActiveUserAction(), pI) || XI.execute(pI)
              } catch (vI) {
                LI.error("Error pushing event", vI)
              }
            }
          }
        }(fI);
      return aI = GI.pushEvent, kL(kL(kL(kL(kL(kL(kL({}, SI), ta(fI)), function(II) {
        let LI, eI, AI, XI, {
          internalLogger: aI,
          metas: KI
        } = II;
        aI.debug("Initializing meta API");
        const SI = II => {
            eI && KI.remove(eI), eI = {
              user: II
            }, KI.add(eI)
          },
          fI = (II, eI) => {
            var AI;
            const XI = null === eI || void 0 === eI ? void 0 : eI.overrides,
              aI = XI ? {
                overrides: kL(kL({}, null === LI || void 0 === LI || null === (AI = LI.session) || void 0 === AI ? void 0 : AI.overrides), XI)
              } : {};
            LI && KI.remove(LI), LI = {
              session: kL(kL({}, qI(II) ? void 0 : II), aI)
            }, KI.add(LI)
          },
          GI = (II, LI) => {
            VL(KI).notifySessionUpdate({
              type: "replace",
              session: II,
              overrides: null === LI || void 0 === LI ? void 0 : LI.overrides
            }), fI(II, LI)
          },
          uI = () => KI.value.session,
          yI = () => KI.value.page;
        return {
          setUser: SI,
          resetUser: SI,
          setSession: GI,
          resetSession: GI,
          getSession: uI,
          setView: (II, LI) => {
            var eI;
            if ((null === LI || void 0 === LI ? void 0 : LI.overrides) && (VL(KI).notifySessionUpdate({
                type: "overrides",
                overrides: LI.overrides
              }), fI(uI(), {
                overrides: LI.overrides
              })), (null === AI || void 0 === AI || null === (eI = AI.view) || void 0 === eI ? void 0 : eI.name) === (null === II || void 0 === II ? void 0 : II.name)) return;
            const XI = AI;
            AI = {
              view: II
            }, KI.add(AI), XI && KI.remove(XI)
          },
          getView: () => KI.value.view,
          setPage: II => {
            var LI;
            const eI = CI(II) ? kL(kL({}, null !== (LI = null === XI || void 0 === XI ? void 0 : XI.page) && void 0 !== LI ? LI : yI()), {}, {
              id: II
            }) : II;
            XI && KI.remove(XI), XI = {
              page: eI
            }, KI.add(XI)
          },
          getPage: yI
        }
      }(fI)), function(II) {
        let {
          internalLogger: LI,
          config: eI,
          metas: AI,
          transports: XI,
          tracesApi: aI,
          userActionsApi: KI
        } = II;
        var SI;
        LI.debug("Initializing logs API");
        let fI = null;
        const GI = null !== (SI = eI.logArgsSerializer) && void 0 !== SI ? SI : ne;
        return {
          pushLog: function(II) {
            let {
              context: SI,
              level: uI,
              skipDedupe: yI,
              spanContext: TI,
              timestampOverwriteMs: HI
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!VL(AI).shouldCapture()) return;
              const vI = ZL(SI),
                cI = {
                  message: GI(II),
                  level: null !== uI && void 0 !== uI ? uI : "log",
                  context: qI(vI) ? void 0 : vI,
                  timestamp: HI ? cL(HI) : vL(),
                  trace: TI ? {
                    trace_id: TI.traceId,
                    span_id: TI.spanId
                  } : aI.getTraceContext()
                },
                JI = {
                  message: cI.message,
                  level: cI.level,
                  context: cI.context
                };
              if (!yI && eI.dedupe && !dI(fI) && hL(JI, fI)) return void LI.debug("Skipping log push because it is the same as the last one\n", cI);
              const BI = fI,
                hI = Za(AI);
              if (fI !== BI && !yI && eI.dedupe && hL(JI, fI)) return;
              fI = JI;
              const pI = {
                type: "log",
                payload: cI,
                meta: hI
              };
              LI.debug("Pushing log\n", pI), CX(KI.getActiveUserAction(), pI) || XI.execute(pI)
            } catch (vI) {
              LI.error("Error pushing log\n", vI)
            }
          }
        }
      }(fI)), function(II) {
        let {
          internalLogger: LI,
          config: eI,
          metas: AI,
          transports: XI,
          tracesApi: aI,
          userActionsApi: KI
        } = II;
        LI.debug("Initializing measurements API");
        let SI = null;
        return {
          pushMeasurement: function(II) {
            let {
              skipDedupe: fI,
              context: GI,
              spanContext: uI,
              timestampOverwriteMs: yI
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!VL(AI).shouldCapture()) return;
              const TI = ZL(GI),
                HI = kL(kL({}, II), {}, {
                  trace: uI ? {
                    trace_id: uI.traceId,
                    span_id: uI.spanId
                  } : aI.getTraceContext(),
                  timestamp: yI ? cL(yI) : vL(),
                  context: qI(TI) ? void 0 : TI
                }),
                vI = {
                  type: HI.type,
                  values: HI.values,
                  context: HI.context
                };
              if (!fI && eI.dedupe && !dI(SI) && hL(vI, SI)) return void LI.debug("Skipping measurement push because it is the same as the last one\n", HI);
              const cI = SI,
                JI = Za(AI);
              if (SI !== cI && !fI && eI.dedupe && hL(vI, SI)) return;
              SI = vI;
              const BI = {
                type: "measurement",
                payload: HI,
                meta: JI
              };
              LI.debug("Pushing measurement\n", BI), CX(KI.getActiveUserAction(), BI) || XI.execute(BI)
            } catch (TI) {
              LI.error("Error pushing measurement\n", TI)
            }
          }
        }
      }(fI)), GI), KI)
    }

    function Pa(II) {
      const LI = Ya(II),
        eI = qa(LI, II);
      if (vI() && !II.isolate) return void eI.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      eI.debug("Initializing");
      const AI = function(II, LI) {
          let eI, AI = [],
            XI = [],
            aI = [],
            KI = 0,
            SI = 0;
          const fI = () => AI.reduce(((II, LI) => Object.assign(II, FI(LI) ? LI() : LI)), {}),
            GI = () => {
              if (XI.length) {
                const II = fI();
                XI.forEach((LI => LI(II)))
              }
            };
          return {
            add: function() {
              for (var II = arguments.length, eI = new Array(II), XI = 0; XI < II; XI++) eI[XI] = arguments[XI];
              LI.debug("Adding metas\n", eI), AI.push(...eI), GI()
            },
            remove: function() {
              for (var II = arguments.length, eI = new Array(II), XI = 0; XI < II; XI++) eI[XI] = arguments[XI];
              LI.debug("Removing metas\n", eI), AI = AI.filter((II => !eI.includes(II))), GI()
            },
            addListener: II => {
              LI.debug("Adding metas listener\n", II), XI.push(II)
            },
            removeListener: II => {
              LI.debug("Removing metas listener\n", II), XI = XI.filter((LI => LI !== II))
            },
            capture: II => {
              var LI;
              const AI = void 0 !== eI,
                XI = null !== (LI = eI) && void 0 !== LI ? LI : aI;
              AI || (eI = XI, KI = 0, SI = XI.length);
              try {
                for (; KI < SI;) {
                  const II = XI[KI++];
                  null === II || void 0 === II || II()
                }
                const LI = Na(fI());
                return null === II || void 0 === II || II(), LI
              } finally {
                AI || (eI = void 0)
              }
            },
            addCaptureListener: II => {
              aI.push(II)
            },
            removeCaptureListener: II => {
              aI = aI.filter((LI => LI !== II))
            },
            get value() {
              return fI()
            }
          }
        }(0, eI),
        XI = Va(LI, eI, II, AI),
        aI = ga(LI, eI, II, AI, XI),
        KI = function(II, LI, eI, AI, XI, aI) {
          LI.debug("Initializing instrumentations");
          const KI = [];
          return {
            add: function() {
              LI.debug("Adding instrumentations");
              for (var SI = arguments.length, fI = new Array(SI), GI = 0; GI < SI; GI++) fI[GI] = arguments[GI];
              fI.forEach((SI => {
                LI.debug(`Adding "${SI.name}" instrumentation`), KI.some((II => II.name === SI.name)) ? LI.warn(`Instrumentation ${SI.name} is already added`) : (SI.unpatchedConsole = II, SI.internalLogger = LI, SI.config = eI, SI.metas = AI, SI.transports = XI, SI.api = aI, KI.push(SI), SI.initialize())
              }))
            },
            get instrumentations() {
              return [...KI]
            },
            remove: function() {
              LI.debug("Removing instrumentations");
              for (var II = arguments.length, eI = new Array(II), AI = 0; AI < II; AI++) eI[AI] = arguments[AI];
              eI.forEach((II => {
                var eI, AI;
                LI.debug(`Removing "${II.name}" instrumentation`);
                const XI = KI.reduce(((LI, eI, AI) => null === LI && eI.name === II.name ? AI : null), null);
                null !== XI ? (null === (eI = (AI = KI[XI]).destroy) || void 0 === eI || eI.call(AI), KI.splice(XI, 1)) : LI.warn(`Instrumentation "${II.name}" is not added`)
              }))
            }
          }
        }(LI, eI, II, AI, XI, aI),
        SI = JI(LI, eI, II, AI, XI, aI, KI);
      return Qa(SI),
        function(II) {
          II.transports.add(...II.config.transports), II.transports.addBeforeSendHooks(II.config.beforeSend)
        }(SI),
        function(II) {
          II.instrumentations.add(...II.config.instrumentations)
        }(SI), SI
    }

    function ba(II) {
      const LI = la(II);
      if (LI) return Pa(LI)
    }
  },
  10220: function(II, LI, eI) {
    var AI;
    ! function(XI, aI) {
      var KI = "function",
        SI = "undefined",
        fI = "object",
        GI = "string",
        uI = "major",
        yI = "model",
        TI = "name",
        HI = "type",
        vI = "vendor",
        cI = "version",
        JI = "architecture",
        BI = "console",
        hI = "mobile",
        pI = "tablet",
        zI = "smarttv",
        dI = "wearable",
        CI = "embedded",
        wI = "Amazon",
        mI = "Apple",
        UI = "ASUS",
        sI = "BlackBerry",
        WI = "Browser",
        FI = "Chrome",
        lI = "Firefox",
        nI = "Google",
        DI = "Honor",
        OI = "Huawei",
        MI = "LG",
        NI = "Microsoft",
        ZI = "Motorola",
        jI = "Nvidia",
        QI = "OnePlus",
        iI = "Opera",
        VI = "OPPO",
        EI = "Samsung",
        xI = "Sharp",
        YI = "Sony",
        rI = "Xiaomi",
        RI = "Zebra",
        qI = "Facebook",
        tI = "Chromium OS",
        gI = "Mac OS",
        PI = " Browser",
        bI = function(II) {
          for (var LI = {}, eI = 0; eI < II.length; eI++) LI[II[eI].toUpperCase()] = II[eI];
          return LI
        },
        kI = function(II, LI) {
          return typeof II === GI && -1 !== oI(LI).indexOf(oI(II))
        },
        oI = function(II) {
          return II.toLowerCase()
        },
        IL = function(II, LI) {
          if (typeof II === GI) return II = II.replace(/^\s\s*/, ""), typeof LI === SI ? II : II.substring(0, 500)
        },
        LL = function(II, LI) {
          for (var eI, AI, XI, SI, GI, uI, yI = 0; yI < LI.length && !GI;) {
            var TI = LI[yI],
              HI = LI[yI + 1];
            for (eI = AI = 0; eI < TI.length && !GI && TI[eI];)
              if (GI = TI[eI++].exec(II))
                for (XI = 0; XI < HI.length; XI++) uI = GI[++AI], typeof(SI = HI[XI]) === fI && SI.length > 0 ? 2 === SI.length ? typeof SI[1] == KI ? this[SI[0]] = SI[1].call(this, uI) : this[SI[0]] = SI[1] : 3 === SI.length ? typeof SI[1] !== KI || SI[1].exec && SI[1].test ? this[SI[0]] = uI ? uI.replace(SI[1], SI[2]) : aI : this[SI[0]] = uI ? SI[1].call(this, uI, SI[2]) : aI : 4 === SI.length && (this[SI[0]] = uI ? SI[3].call(this, uI.replace(SI[1], SI[2])) : aI) : this[SI] = uI || aI;
            yI += 2
          }
        },
        eL = function(II, LI) {
          for (var eI in LI)
            if (typeof LI[eI] === fI && LI[eI].length > 0) {
              for (var AI = 0; AI < LI[eI].length; AI++)
                if (kI(LI[eI][AI], II)) return "?" === eI ? aI : eI
            } else if (kI(LI[eI], II)) return "?" === eI ? aI : eI;
          return LI.hasOwnProperty("*") ? LI["*"] : II
        },
        AL = {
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
        XL = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [cI, [TI, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [cI, [TI, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [TI, cI],
            [/opios[\/ ]+([\w\.]+)/i],
            [cI, [TI, iI + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [cI, [TI, iI + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [cI, [TI, iI]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [cI, [TI, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [cI, [TI, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [TI, cI],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [cI, [TI, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [cI, [TI, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [cI, [TI, "UC" + WI]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [cI, [TI, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [cI, [TI, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [cI, [TI, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [cI, [TI, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [cI, [TI, "Smart Lenovo " + WI]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [TI, /(.+)/, "$1 Secure " + WI], cI
            ],
            [/\bfocus\/([\w\.]+)/i],
            [cI, [TI, lI + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [cI, [TI, iI + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [cI, [TI, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [cI, [TI, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [cI, [TI, iI + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [cI, [TI, "MIUI" + PI]],
            [/fxios\/([\w\.-]+)/i],
            [cI, [TI, lI]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [cI, [TI, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [TI, /(.+)/, "$1Browser"], cI
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [TI, /(.+)/, "$1" + PI], cI
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [cI, [TI, EI + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [cI, [TI, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [TI, "Sogou Mobile"], cI
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [TI, cI],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [TI],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [cI, TI],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [TI, qI], cI
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [TI, cI],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [cI, [TI, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [cI, [TI, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [cI, [TI, FI + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [TI, FI + " WebView"], cI
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [cI, [TI, "Android " + WI]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [TI, cI],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [cI, [TI, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [cI, TI],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [TI, [cI, eL, {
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
            [TI, cI],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [TI, "Netscape"], cI
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [TI, cI],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [cI, [TI, lI + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [TI, [cI, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [TI, [cI, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [JI, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [JI, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [JI, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [JI, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [JI, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [JI, /ower/, "", oI]
            ],
            [/ sun4\w[;\)]/i],
            [
              [JI, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [JI, oI]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [yI, [vI, EI],
              [HI, pI]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [yI, [vI, EI],
              [HI, hI]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [yI, [vI, mI],
              [HI, hI]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [yI, [vI, mI],
              [HI, pI]
            ],
            [/(macintosh);/i],
            [yI, [vI, mI]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [yI, [vI, xI],
              [HI, hI]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [yI, [vI, DI],
              [HI, pI]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [yI, [vI, DI],
              [HI, hI]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [yI, [vI, OI],
              [HI, pI]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [yI, [vI, OI],
              [HI, hI]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [yI, /_/g, " "],
              [vI, rI],
              [HI, pI]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [yI, /_/g, " "],
              [vI, rI],
              [HI, hI]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [yI, [vI, VI],
              [HI, hI]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [yI, [vI, eL, {
                OnePlus: ["304", "403", "203"],
                "*": VI
              }],
              [HI, pI]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [yI, [vI, "Vivo"],
              [HI, hI]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [yI, [vI, "Realme"],
              [HI, hI]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [yI, [vI, ZI],
              [HI, hI]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [yI, [vI, ZI],
              [HI, pI]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [yI, [vI, MI],
              [HI, pI]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [yI, [vI, MI],
              [HI, hI]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [yI, [vI, "Lenovo"],
              [HI, pI]
            ],
            [/(nokia) (t[12][01])/i],
            [vI, yI, [HI, pI]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [yI, /_/g, " "],
              [HI, hI],
              [vI, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [yI, [vI, nI],
              [HI, pI]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [yI, [vI, nI],
              [HI, hI]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [yI, [vI, YI],
              [HI, hI]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [yI, "Xperia Tablet"],
              [vI, YI],
              [HI, pI]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [yI, [vI, QI],
              [HI, hI]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [yI, [vI, wI],
              [HI, pI]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [yI, /(.+)/g, "Fire Phone $1"],
              [vI, wI],
              [HI, hI]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [yI, vI, [HI, pI]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [yI, [vI, sI],
              [HI, hI]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [yI, [vI, UI],
              [HI, pI]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [yI, [vI, UI],
              [HI, hI]
            ],
            [/(nexus 9)/i],
            [yI, [vI, "HTC"],
              [HI, pI]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [vI, [yI, /_/g, " "],
              [HI, hI]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [yI, [vI, "TCL"],
              [HI, pI]
            ],
            [/(itel) ((\w+))/i],
            [
              [vI, oI], yI, [HI, eL, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [yI, [vI, "Acer"],
              [HI, pI]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [yI, [vI, "Meizu"],
              [HI, hI]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [yI, [vI, "Ulefone"],
              [HI, hI]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [yI, [vI, "Energizer"],
              [HI, hI]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [yI, [vI, "Cat"],
              [HI, hI]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [yI, [vI, "Smartfren"],
              [HI, hI]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [yI, [vI, "Nothing"],
              [HI, hI]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [yI, [vI, "Archos"],
              [HI, pI]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [yI, [vI, "Archos"],
              [HI, hI]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [vI, yI, [HI, pI]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [vI, yI, [HI, hI]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [vI, yI, [HI, pI]],
            [/(surface duo)/i],
            [yI, [vI, NI],
              [HI, pI]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [yI, [vI, "Fairphone"],
              [HI, hI]
            ],
            [/(u304aa)/i],
            [yI, [vI, "AT&T"],
              [HI, hI]
            ],
            [/\bsie-(\w*)/i],
            [yI, [vI, "Siemens"],
              [HI, hI]
            ],
            [/\b(rct\w+) b/i],
            [yI, [vI, "RCA"],
              [HI, pI]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [yI, [vI, "Dell"],
              [HI, pI]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [yI, [vI, "Verizon"],
              [HI, pI]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [yI, [vI, "Barnes & Noble"],
              [HI, pI]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [yI, [vI, "NuVision"],
              [HI, pI]
            ],
            [/\b(k88) b/i],
            [yI, [vI, "ZTE"],
              [HI, pI]
            ],
            [/\b(nx\d{3}j) b/i],
            [yI, [vI, "ZTE"],
              [HI, hI]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [yI, [vI, "Swiss"],
              [HI, hI]
            ],
            [/\b(zur\d{3}) b/i],
            [yI, [vI, "Swiss"],
              [HI, pI]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [yI, [vI, "Zeki"],
              [HI, pI]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [vI, "Dragon Touch"], yI, [HI, pI]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [yI, [vI, "Insignia"],
              [HI, pI]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [yI, [vI, "NextBook"],
              [HI, pI]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [vI, "Voice"], yI, [HI, hI]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [vI, "LvTel"], yI, [HI, hI]
            ],
            [/\b(ph-1) /i],
            [yI, [vI, "Essential"],
              [HI, hI]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [yI, [vI, "Envizen"],
              [HI, pI]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [yI, [vI, "MachSpeed"],
              [HI, pI]
            ],
            [/\btu_(1491) b/i],
            [yI, [vI, "Rotor"],
              [HI, pI]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [yI, [vI, jI],
              [HI, pI]
            ],
            [/(sprint) (\w+)/i],
            [vI, yI, [HI, hI]],
            [/(kin\.[onetw]{3})/i],
            [
              [yI, /\./g, " "],
              [vI, NI],
              [HI, hI]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [yI, [vI, RI],
              [HI, pI]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [yI, [vI, RI],
              [HI, hI]
            ],
            [/smart-tv.+(samsung)/i],
            [vI, [HI, zI]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [yI, /^/, "SmartTV"],
              [vI, EI],
              [HI, zI]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [vI, MI],
              [HI, zI]
            ],
            [/(apple) ?tv/i],
            [vI, [yI, mI + " TV"],
              [HI, zI]
            ],
            [/crkey/i],
            [
              [yI, FI + "cast"],
              [vI, nI],
              [HI, zI]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [yI, [vI, wI],
              [HI, zI]
            ],
            [/(shield \w+ tv)/i],
            [yI, [vI, jI],
              [HI, zI]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [yI, [vI, xI],
              [HI, zI]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [yI, [vI, YI],
              [HI, zI]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [yI, [vI, rI],
              [HI, zI]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [vI, yI, [HI, zI]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [vI, IL],
              [yI, IL],
              [HI, zI]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [yI, [HI, zI]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [HI, zI]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [vI, yI, [HI, BI]],
            [/droid.+; (shield)( bui|\))/i],
            [yI, [vI, jI],
              [HI, BI]
            ],
            [/(playstation \w+)/i],
            [yI, [vI, YI],
              [HI, BI]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [yI, [vI, NI],
              [HI, BI]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [yI, [vI, EI],
              [HI, dI]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [vI, yI, [HI, dI]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [yI, [vI, VI],
              [HI, dI]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [yI, [vI, mI],
              [HI, dI]
            ],
            [/(opwwe\d{3})/i],
            [yI, [vI, QI],
              [HI, dI]
            ],
            [/(moto 360)/i],
            [yI, [vI, ZI],
              [HI, dI]
            ],
            [/(smartwatch 3)/i],
            [yI, [vI, YI],
              [HI, dI]
            ],
            [/(g watch r)/i],
            [yI, [vI, MI],
              [HI, dI]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [yI, [vI, RI],
              [HI, dI]
            ],
            [/droid.+; (glass) \d/i],
            [yI, [vI, nI],
              [HI, dI]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [vI, yI, [HI, dI]],
            [/; (quest( \d| pro)?)/i],
            [yI, [vI, qI],
              [HI, dI]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [vI, [HI, CI]],
            [/(aeobc)\b/i],
            [yI, [vI, wI],
              [HI, CI]
            ],
            [/(homepod).+mac os/i],
            [yI, [vI, mI],
              [HI, CI]
            ],
            [/windows iot/i],
            [
              [HI, CI]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [yI, [HI, hI]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [yI, [HI, pI]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [HI, pI]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [HI, hI]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [yI, [vI, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [cI, [TI, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [TI, cI],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [cI, [TI, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [TI, cI],
            [/ladybird\//i],
            [
              [TI, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [cI, TI]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [TI, cI],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [TI, [cI, eL, AL]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [cI, eL, AL],
              [TI, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [cI, /_/g, "."],
              [TI, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [TI, gI],
              [cI, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [cI, TI],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [TI, /(.+)/, "$1 Touch"], cI
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [TI, cI],
            [/\(bb(10);/i],
            [cI, [TI, sI]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [cI, [TI, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [cI, [TI, lI + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [cI, [TI, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [cI, [TI, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [cI, [TI, FI + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [TI, tI], cI
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [TI, cI],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [TI, "Solaris"], cI
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [TI, cI]
          ]
        },
        aL = function(II, LI) {
          if (typeof II === fI && (LI = II, II = aI), !(this instanceof aL)) return new aL(II, LI).getResult();
          var eI = typeof XI !== SI && XI.navigator ? XI.navigator : aI,
            AI = II || (eI && eI.userAgent ? eI.userAgent : ""),
            BI = eI && eI.userAgentData ? eI.userAgentData : aI,
            zI = LI ? function(II, LI) {
              var eI = {};
              for (var AI in II) LI[AI] && LI[AI].length % 2 === 0 ? eI[AI] = LI[AI].concat(II[AI]) : eI[AI] = II[AI];
              return eI
            }(XL, LI) : XL,
            dI = eI && eI.userAgent == AI;
          return this.getBrowser = function() {
            var II, LI = {};
            return LI[TI] = aI, LI[cI] = aI, LL.call(LI, AI, zI.browser), LI[uI] = typeof(II = LI[cI]) === GI ? II.replace(/[^\d\.]/g, "").split(".")[0] : aI, dI && eI && eI.brave && typeof eI.brave.isBrave == KI && (LI[TI] = "Brave"), LI
          }, this.getCPU = function() {
            var II = {};
            return II[JI] = aI, LL.call(II, AI, zI.cpu), II
          }, this.getDevice = function() {
            var II = {};
            return II[vI] = aI, II[yI] = aI, II[HI] = aI, LL.call(II, AI, zI.device), dI && !II[HI] && BI && BI.mobile && (II[HI] = hI), dI && "Macintosh" == II[yI] && eI && typeof eI.standalone !== SI && eI.maxTouchPoints && eI.maxTouchPoints > 2 && (II[yI] = "iPad", II[HI] = pI), II
          }, this.RJ = function() {
            var II = {};
            return II[TI] = aI, II[cI] = aI, LL.call(II, AI, zI.engine), II
          }, this.getOS = function() {
            var II = {};
            return II[TI] = aI, II[cI] = aI, LL.call(II, AI, zI.os), dI && !II[TI] && BI && BI.platform && "Unknown" != BI.platform && (II[TI] = BI.platform.replace(/chrome os/i, tI).replace(/macos/i, gI)), II
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.RJ(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return AI
          }, this.setUA = function(II) {
            return AI = typeof II === GI && II.length > 500 ? IL(II, 500) : II, this
          }, this.setUA(AI), this
        };
      aL.VERSION = "1.0.41", aL.BROWSER = bI([TI, cI, uI]), aL.CPU = bI([JI]), aL.DEVICE = bI([yI, vI, HI, BI, hI, zI, pI, dI, CI]), aL.ENGINE = aL.OS = bI([TI, cI]), typeof LI !== SI ? (II.exports && (LI = II.exports = aL), LI.UAParser = aL) : eI.amdO ? (AI = function() {
        return aL
      }.call(LI, eI, LI, II)) === aI || (II.exports = AI) : typeof XI !== SI && (XI.UAParser = aL);
      var KL = typeof XI !== SI && (XI.jQuery || XI.Zepto);
      if (KL && !KL.ua) {
        var SL = new aL;
        KL.ua = SL.getResult(), KL.ua.get = function() {
          return SL.getUA()
        }, KL.ua.set = function(II) {
          SL.setUA(II);
          var LI = SL.getResult();
          for (var eI in LI) KL.ua[eI] = LI[eI]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);