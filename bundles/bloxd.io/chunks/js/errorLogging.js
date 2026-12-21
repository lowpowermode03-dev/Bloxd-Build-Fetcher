export const id = 41;
export const ids = [41];
export const modules = {
  10195: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BaseExtension: () => mX,
      BaseInstrumentation: () => XX,
      BaseTransport: () => aO,
      CSPInstrumentation: () => jO,
      ConsoleInstrumentation: () => BX,
      ConsoleTransport: () => Op,
      EVENT_CLICK: () => Jm,
      EVENT_NAVIGATION: () => Tm,
      EVENT_ROUTE_CHANGE: () => zm,
      EVENT_SESSION_EXTEND: () => hm,
      EVENT_SESSION_RESUME: () => Hm,
      EVENT_SESSION_START: () => bm,
      EVENT_VIEW_CHANGED: () => ym,
      ErrorsInstrumentation: () => KX,
      FetchTransport: () => bp,
      InternalLoggerLevel: () => Vm,
      LogLevel: () => TX,
      MAX_SESSION_PERSISTENCE_TIME: () => DE,
      NavigationInstrumentation: () => wO,
      Observable: () => JX,
      PerformanceInstrumentation: () => ku,
      PersistentSessionsManager: () => Wm,
      SESSION_EXPIRATION_TIME: () => pE,
      SESSION_INACTIVITY_TIME: () => lE,
      STORAGE_KEY: () => OE,
      SessionInstrumentation: () => OX,
      TransportItemType: () => tO,
      UserActionInstrumentation: () => hO,
      UserActionState: () => eO,
      VERSION: () => uX,
      ViewInstrumentation: () => WX,
      VolatileSessionsManager: () => xm,
      WebVitalsInstrumentation: () => fu,
      allLogLevels: () => bX,
      browserMeta: () => kO,
      buildStackFrame: () => pX,
      captureMetas: () => xp,
      createInternalLogger: () => Qp,
      createPromiseBuffer: () => Mp,
      createSession: () => ZO,
      deepEqual: () => om,
      defaultEventDomain: () => uE,
      defaultExceptionType: () => zX,
      defaultGlobalObjectKey: () => Sp,
      defaultInternalLoggerLevel: () => km,
      defaultLogLevel: () => yX,
      faro: () => eE,
      genShortID: () => Pm,
      getCurrentTimestamp: () => Mm,
      getDataFromSafariExtensions: () => LX,
      getIgnoreUrls: () => kE,
      getInternalFaroFromGlobalObject: () => cE,
      getStackFramesFromError: () => eX,
      getTransportBody: () => Xp,
      getUrlFromResource: () => ZE,
      getWebInstrumentations: () => GO,
      globalObject: () => CE,
      initializeFaro: () => tp,
      internalGlobalObjectKey: () => IE,
      isArray: () => iE,
      isBoolean: () => jE,
      isDomError: () => NE,
      isDomException: () => FE,
      isElement: () => GE,
      isElementDefined: () => wE,
      isEmpty: () => YE,
      isError: () => WE,
      isErrorDefined: () => gE,
      isErrorEvent: () => xE,
      isEvent: () => KE,
      isEventDefined: () => fE,
      isFunction: () => SE,
      isInstanceOf: () => JE,
      isInt: () => hE,
      isInternalFaroOnGlobalObject: () => ME,
      isMap: () => nE,
      isMapDefined: () => vE,
      isNull: () => yE,
      isNumber: () => HE,
      isObject: () => QE,
      isPrimitive: () => BE,
      isRegExp: () => sE,
      isString: () => bE,
      isSymbol: () => zE,
      isSyntheticEvent: () => VE,
      isThenable: () => RE,
      isToString: () => oE,
      isTypeof: () => PE,
      isUndefined: () => TE,
      makeCoreConfig: () => Rp,
      noop: () => nm,
      osMeta: () => rO,
      parseStacktrace: () => AX,
      sdkMeta: () => dO,
      setInternalFaroOnGlobalObject: () => LE,
      transportItemTypeToBodyKey: () => Ep,
      unknownString: () => gX,
      userActionDataAttribute: () => ru,
      userActionTimeoutDataAttribute: () => Zu
    });
    const uE = "browser",
      OE = "com.grafana.faro.session",
      pE = 144e5,
      lE = 9e5,
      UE = 1e3,
      DE = lE,
      qE = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: DE
      };
    const CE = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof XE.g ? XE.g : "undefined" !== typeof self ? self : void 0;
    const IE = "_faroInternal";

    function cE() {
      return CE[IE]
    }

    function LE(EE) {
      EE.config.isolate ? EE.internalLogger.debug("Skipping registering internal Faro instance on global object") : (EE.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(CE, IE, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: EE
      }))
    }

    function ME() {
      return IE in CE
    }
    let eE = {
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

    function AE(EE, mE, XE, uE, OE, pE, lE) {
      return mE.debug("Initializing Faro"), eE = {
          api: pE,
          config: XE,
          instrumentations: lE,
          internalLogger: mE,
          metas: uE,
          pause: OE.pause,
          transports: OE,
          unpatchedConsole: EE,
          unpause: OE.unpause
        }, LE(eE),
        function(EE) {
          if (EE.config.preventGlobalExposure) EE.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (EE.internalLogger.debug(`Registering public faro reference in the global scope using "${EE.config.globalObjectKey}" key`), EE.config.globalObjectKey in CE) return void EE.internalLogger.warn(`Skipping global registration due to key "${EE.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(CE, EE.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: EE
            })
          }
        }(eE), eE
    }

    function PE(EE, mE) {
      return typeof EE === mE
    }

    function oE(EE, mE) {
      return Object.prototype.toString.call(EE) === `[object ${mE}]`
    }

    function JE(EE, mE) {
      try {
        return EE instanceof mE
      } catch (XE) {
        return !1
      }
    }
    const TE = EE => PE(EE, "undefined"),
      yE = EE => PE(EE, "null"),
      bE = EE => PE(EE, "string"),
      HE = EE => PE(EE, "number") && !isNaN(EE) || PE(EE, "bigint"),
      hE = EE => HE(EE) && Number.isInteger(EE),
      jE = EE => PE(EE, "boolean"),
      zE = EE => PE(EE, "symbol"),
      QE = EE => !yE(EE) && PE(EE, "object"),
      SE = EE => PE(EE, "function"),
      iE = EE => oE(EE, "Array"),
      sE = EE => oE(EE, "RegExp"),
      RE = EE => SE(null === EE || void 0 === EE ? void 0 : EE.then),
      BE = EE => !QE(EE) && !SE(EE),
      fE = "undefined" !== typeof Event,
      KE = EE => fE && JE(EE, Event),
      gE = "undefined" !== typeof Error,
      WE = EE => gE && JE(EE, Error),
      xE = EE => oE(EE, "ErrorEvent"),
      NE = EE => oE(EE, "DOMError"),
      FE = EE => oE(EE, "DOMException"),
      wE = "undefined" !== typeof Element,
      GE = EE => wE && JE(EE, Element),
      vE = "undefined" !== typeof Map,
      nE = EE => vE && JE(EE, Map),
      VE = EE => QE(EE) && "nativeEvent" in EE && "preventDefault" in EE && "stopPropagation" in EE;

    function YE(EE) {
      return null == EE || (iE(EE) || bE(EE) ? 0 === EE.length : !!QE(EE) && 0 === Object.keys(EE).length)
    }

    function kE() {
      return eE.transports.transports.flatMap((EE => EE.getIgnoreUrls()))
    }

    function rE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return kE().some((mE => EE && null != EE.match(mE)))
    }

    function ZE(EE) {
      return bE(EE) ? EE : EE instanceof URL ? EE.href : !YE(EE) && SE(null === EE || void 0 === EE ? void 0 : EE.toString) ? EE.toString() : void 0
    }
    const dE = "sessionStorage",
      aE = "localStorage";

    function tE(EE) {
      try {
        let mE;
        mE = window[EE];
        const XE = "__faro_storage_test__";
        return mE.setItem(XE, XE), mE.removeItem(XE), !0
      } catch (XE) {
        var mE;
        return null === (mE = eE.internalLogger) || void 0 === mE || mE.info(`Web storage of type ${EE} is not available. Reason: ${XE}`), !1
      }
    }

    function Em(EE, mE) {
      return pm(mE) ? window[mE].getItem(EE) : null
    }

    function mm(EE, mE, XE) {
      if (pm(XE)) try {
        window[XE].setItem(EE, mE)
      } catch (uE) {}
    }

    function Xm(EE, mE) {
      pm(mE) && window[mE].removeItem(EE)
    }
    const um = tE(aE),
      Om = tE(dE);

    function pm(EE) {
      return EE === aE ? um : EE === dE && Om
    }

    function lm(EE) {
      return lm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
        return typeof EE
      } : function(EE) {
        return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
      }, lm(EE)
    }

    function Um(EE) {
      var mE = function(EE, mE) {
        if ("object" != lm(EE) || !EE) return EE;
        var XE = EE[Symbol.toPrimitive];
        if (void 0 !== XE) {
          var uE = XE.call(EE, mE || "default");
          if ("object" != lm(uE)) return uE;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === mE ? String : Number)(EE)
      }(EE, "string");
      return "symbol" == lm(mE) ? mE : mE + ""
    }

    function Dm(EE, mE, XE) {
      return (mE = Um(mE)) in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }

    function qm(EE, mE) {
      var XE = Object.keys(EE);
      if (Object.getOwnPropertySymbols) {
        var uE = Object.getOwnPropertySymbols(EE);
        mE && (uE = uE.filter((function(mE) {
          return Object.getOwnPropertyDescriptor(EE, mE).enumerable
        }))), XE.push.apply(XE, uE)
      }
      return XE
    }

    function Cm(EE) {
      for (var mE = 1; mE < arguments.length; mE++) {
        var XE = null != arguments[mE] ? arguments[mE] : {};
        mE % 2 ? qm(Object(XE), !0).forEach((function(mE) {
          Dm(EE, mE, XE[mE])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : qm(Object(XE)).forEach((function(mE) {
          Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
        }))
      }
      return EE
    }

    function Im() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eE;
      var mE, XE, uE;
      const OE = EE.config.sessionTracking,
        pE = null !== (mE = null !== (XE = null === OE || void 0 === OE || null === (uE = OE.sampler) || void 0 === uE ? void 0 : uE.call(OE, {
          metas: EE.metas.value
        })) && void 0 !== XE ? XE : null === OE || void 0 === OE ? void 0 : OE.samplingRate) && void 0 !== mE ? mE : 1,
        lE = "number" === typeof pE ? function(EE) {
          return Math.min(1, Math.max(0, EE))
        }(pE) : 0;
      if (!(lE > 0)) return !1;
      if (1 === lE) return !0;
      try {
        const EE = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === EE || void 0 === EE ? void 0 : EE.getRandomValues)) {
          const mE = new Uint32Array(1);
          return EE.getRandomValues(mE), mE[0] / Math.pow(2, 32) < lE
        }
      } catch (UE) {}
      return Math.random() < lE
    }

    function cm() {
      return Date.now()
    }

    function Lm() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Mm() {
      return (new Date).toISOString()
    }

    function em(EE) {
      return new Date(EE).toISOString()
    }
    const Am = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Pm() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const mE = new Uint32Array(EE),
        XE = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === XE || void 0 === XE ? void 0 : XE.getRandomValues) XE.getRandomValues(mE);
      else
        for (let OE = 0; OE < EE; OE++) mE[OE] = Math.floor(4294967296 * Math.random());
      let uE = "";
      for (let OE = 0; OE < EE; OE++) uE += Am[mE[OE] % 59];
      return uE
    }

    function om(EE, mE) {
      if (EE === mE) return !0;
      if (PE(EE, "number") && isNaN(EE)) return PE(mE, "number") && isNaN(mE);
      const XE = iE(EE),
        uE = iE(mE);
      if (XE !== uE) return !1;
      if (XE && uE) {
        const XE = EE.length;
        if (XE !== mE.length) return !1;
        for (let uE = XE; 0 !== uE--;)
          if (!om(EE[uE], mE[uE])) return !1;
        return !0
      }
      const OE = QE(EE),
        pE = QE(mE);
      if (OE !== pE) return !1;
      if (EE && mE && OE && pE) {
        const XE = Object.keys(EE),
          uE = Object.keys(mE);
        if (XE.length !== uE.length) return !1;
        for (let EE of XE)
          if (!uE.includes(EE)) return !1;
        for (let OE of XE)
          if (!om(EE[OE], mE[OE])) return !1;
        return !0
      }
      return !1
    }
    const Jm = "click",
      Tm = "navigation",
      ym = "view_changed",
      bm = "session_start",
      Hm = "session_resume",
      hm = "session_extend",
      jm = "service_name_override",
      zm = "route_change";

    function Qm() {
      let {
        sessionId: EE,
        started: mE,
        lastActivity: XE,
        isSampled: uE = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, OE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eE;
      var pE;
      const lE = cm(),
        UE = null === (pE = OE.config) || void 0 === pE || null === (pE = pE.sessionTracking) || void 0 === pE ? void 0 : pE.generateSessionId;
      return null == EE && (EE = "function" === typeof UE ? UE() : Pm()), {
        sessionId: EE,
        lastActivity: null !== XE && void 0 !== XE ? XE : lE,
        started: null !== mE && void 0 !== mE ? mE : lE,
        isSampled: uE
      }
    }

    function Sm(EE) {
      if (null == EE) return !1;
      const mE = cm();
      return mE - EE.started < 144e5 && mE - EE.lastActivity < lE
    }

    function im(EE) {
      let {
        fetchUserSession: mE,
        storeUserSession: XE,
        adoptSession: uE,
        updateInterval: OE = 0
      } = EE, UE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eE, DE = 0;
      return function() {
        let {
          forceSessionExtend: EE = !1,
          refreshActivity: qE = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var CE, IE;
        if (!mE || !XE) return;
        const cE = cm();
        if (!EE && cE < DE && DE - cE <= OE) return;
        const LE = UE.config.sessionTracking,
          ME = null === LE || void 0 === LE ? void 0 : LE.persistent;
        if (ME && !um || !ME && !Om) return;
        const eE = mE();
        if (DE = Math.min(cE + OE, (null !== (CE = null === eE || void 0 === eE ? void 0 : eE.started) && void 0 !== CE ? CE : cE) + pE, (null !== (IE = null === eE || void 0 === eE ? void 0 : eE.lastActivity) && void 0 !== IE ? IE : cE) + lE), !1 === EE && Sm(eE)) {
          var AE;
          qE && XE(Cm(Cm({}, eE), {}, {
            lastActivity: cE
          }));
          const EE = null === (AE = UE.metas.value.session) || void 0 === AE ? void 0 : AE.id;
          null != uE && null != eE.sessionMeta && eE.sessionId !== EE && uE(eE.sessionMeta)
        } else {
          var PE, oE, JE;
          let EE = Rm(Qm({
            isSampled: Im(UE)
          }, UE), eE, UE);
          DE = cE + OE, XE(EE), null === (PE = UE.api) || void 0 === PE || PE.setSession(EE.sessionMeta), null === LE || void 0 === LE || null === (oE = LE.onSessionChange) || void 0 === oE || oE.call(LE, null !== (JE = null === eE || void 0 === eE ? void 0 : eE.sessionMeta) && void 0 !== JE ? JE : null, EE.sessionMeta)
        }
      }
    }

    function sm(EE) {
      let mE, {
          fetchUserSession: XE,
          storeUserSession: uE,
          updateInterval: OE = 0
        } = EE,
        pE = 0;
      return EE => {
        const lE = cm();
        if (EE === mE && lE < pE && pE - lE <= OE) return;
        mE = EE, pE = lE + OE;
        const UE = XE();
        (null === UE || void 0 === UE ? void 0 : UE.sessionId) === EE && Sm(UE) && uE(Cm(Cm({}, UE), {}, {
          lastActivity: lE
        }))
      }
    }

    function Rm(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eE;
      var uE, OE, pE, lE, UE, DE;
      const qE = Cm(Cm({}, EE), {}, {
          sessionMeta: {
            id: EE.sessionId,
            attributes: fm(Cm(Cm(Cm({}, null === (uE = XE.config.sessionTracking) || void 0 === uE || null === (uE = uE.session) || void 0 === uE ? void 0 : uE.attributes), null !== (OE = null === (pE = XE.metas.value.session) || void 0 === pE ? void 0 : pE.attributes) && void 0 !== OE ? OE : {}), {}, {
              isSampled: EE.isSampled.toString()
            }))
          }
        }),
        CE = null !== (lE = null === (UE = XE.metas.value.session) || void 0 === UE ? void 0 : UE.overrides) && void 0 !== lE ? lE : null === mE || void 0 === mE || null === (DE = mE.sessionMeta) || void 0 === DE ? void 0 : DE.overrides;
      YE(CE) || (qE.sessionMeta.overrides = CE);
      const IE = null === mE || void 0 === mE ? void 0 : mE.sessionId;
      return null != IE && (qE.sessionMeta.attributes.previousSession = IE), qE
    }

    function Bm(EE) {
      let {
        fetchUserSession: mE,
        storeUserSession: XE
      } = EE, uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eE, OE = !1;
      return function(EE) {
        if (OE) return;
        const pE = EE.session,
          lE = mE();
        let UE = null === pE || void 0 === pE ? void 0 : pE.id;
        const DE = null === pE || void 0 === pE ? void 0 : pE.attributes,
          qE = null === pE || void 0 === pE ? void 0 : pE.overrides,
          CE = null === lE || void 0 === lE ? void 0 : lE.sessionMeta,
          IE = null === CE || void 0 === CE ? void 0 : CE.overrides,
          cE = !!qE && !om(qE, IE),
          LE = !!DE && !om(DE, null === CE || void 0 === CE ? void 0 : CE.attributes);
        if (pE && UE !== (null === lE || void 0 === lE ? void 0 : lE.sessionId) || LE || cE) {
          var ME, eE;
          const EE = null != lE && UE === lE.sessionId,
            mE = Rm(EE ? lE : Qm({
              sessionId: UE,
              isSampled: Im(uE)
            }, uE), lE, uE),
            pE = null === lE || void 0 === lE || null === (ME = lE.sessionMeta) || void 0 === ME || null === (ME = ME.attributes) || void 0 === ME ? void 0 : ME.previousSession;
          EE && null != pE && pE !== mE.sessionId && (mE.sessionMeta.attributes.previousSession = pE), (null === (eE = mE.sessionMeta.attributes) || void 0 === eE ? void 0 : eE.previousSession) === mE.sessionId && delete mE.sessionMeta.attributes.previousSession, XE(mE),
            function(EE, mE) {
              let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var OE, pE, lE;
              if (!mE) return;
              const UE = XE.serviceName,
                DE = null !== (OE = null !== (pE = uE.serviceName) && void 0 !== pE ? pE : null === (lE = EE.metas.value.app) || void 0 === lE ? void 0 : lE.name) && void 0 !== OE ? OE : "";
              UE && UE !== DE && EE.api.pushEvent(jm, {
                serviceName: UE,
                previousServiceName: DE
              })
            }(uE, cE, qE, IE), OE = !0;
          try {
            uE.api.setSession(mE.sessionMeta)
          } finally {
            OE = !1
          }
        }
      }
    }

    function fm(EE) {
      const mE = {};
      for (const XE of Object.keys(EE)) {
        const uE = EE[XE];
        void 0 !== uE && (mE[XE] = uE)
      }
      return mE
    }

    function Km() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== EE && void 0 !== EE ? EE : {}, function() {
        const EE = new WeakSet;
        return function(mE, XE) {
          if (QE(XE) && null !== XE) {
            if (EE.has(XE)) return null;
            EE.add(XE)
          }
          return XE
        }
      }())
    }

    function gm() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const mE = {};
      for (const [XE, uE] of Object.entries(EE)) mE[XE] = QE(uE) && null !== uE ? Km(uE) : String(uE);
      return mE
    }
    var Wm = class EE {
      constructor() {
        var mE = this;
        let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eE;
        this.context = XE, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = EE => {
          this.adopting = !0;
          try {
            var mE;
            null === (mE = this.context.api) || void 0 === mE || mE.setSession(EE)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: EE = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return mE.updateUserSession({
            refreshActivity: EE
          })
        }, this.recordActivity = sm({
          fetchUserSession: EE.fetchUserSession,
          storeUserSession: EE.storeUserSession,
          updateInterval: UE
        }), this.updateUserSession = im({
          fetchUserSession: EE.fetchUserSession,
          storeUserSession: EE.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: UE
        }, XE), this.init()
      }
      static removeUserSession() {
        Xm(OE, EE.storageTypeLocal)
      }
      static storeUserSession(mE) {
        mm(OE, Km(mE), EE.storageTypeLocal)
      }
      static fetchUserSession() {
        const mE = Em(OE, EE.storageTypeLocal);
        return mE ? JSON.parse(mE) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var EE;
            this.updateSession({
              refreshActivity: !1
            });
            const mE = null === (EE = this.context.api) || void 0 === EE || null === (EE = EE.getSession()) || void 0 === EE ? void 0 : EE.id;
            mE && this.recordActivity(mE)
          }
        })), this.context.metas.addListener(Bm({
          fetchUserSession: EE.fetchUserSession,
          storeUserSession: EE.storeUserSession
        }, this.context))
      }
    };
    Wm.storageTypeLocal = aE;
    var xm = class EE {
      constructor() {
        var mE = this;
        let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eE;
        this.context = XE, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: EE = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return mE.updateUserSession({
            refreshActivity: EE
          })
        }, this.recordActivity = sm({
          fetchUserSession: EE.fetchUserSession,
          storeUserSession: EE.storeUserSession,
          updateInterval: UE
        }), this.updateUserSession = im({
          fetchUserSession: EE.fetchUserSession,
          storeUserSession: EE.storeUserSession,
          updateInterval: UE
        }, XE), this.init()
      }
      static removeUserSession() {
        Xm(OE, EE.storageTypeSession)
      }
      static storeUserSession(mE) {
        mm(OE, Km(mE), EE.storageTypeSession)
      }
      static fetchUserSession() {
        const mE = Em(OE, EE.storageTypeSession);
        return mE ? JSON.parse(mE) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var EE;
            this.updateSession({
              refreshActivity: !1
            });
            const mE = null === (EE = this.context.api) || void 0 === EE || null === (EE = EE.getSession()) || void 0 === EE ? void 0 : EE.id;
            mE && this.recordActivity(mE)
          }
        })), this.context.metas.addListener(Bm({
          fetchUserSession: EE.fetchUserSession,
          storeUserSession: EE.storeUserSession
        }, this.context))
      }
    };
    xm.storageTypeSession = dE;
    const Nm = new WeakMap;

    function Fm(EE) {
      let mE = Nm.get(EE);
      if (!mE) {
        let XE = [],
          uE = [];
        mE = {
          addSessionUpdateListener: EE => {
            XE.push(EE)
          },
          removeSessionUpdateListener: EE => {
            XE = XE.filter((mE => mE !== EE))
          },
          notifySessionUpdate: EE => {
            XE.forEach((mE => mE(EE)))
          },
          shouldCapture: () => uE.every((EE => EE())),
          addCaptureFilter: EE => {
            uE.push(EE)
          },
          removeCaptureFilter: EE => {
            uE = uE.filter((mE => mE !== EE))
          }
        }, Nm.set(EE, mE)
      }
      return mE
    }
    var wm = class {
      constructor(EE, mE, XE) {
        this.metas = EE, this.transports = mE, this.onActivate = XE, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = EE => {
          var mE, XE, uE;
          const OE = this.pending;
          var pE, lE;
          if ("overrides" === EE.type) return void(this.pending = {
            reset: null !== (pE = null === OE || void 0 === OE ? void 0 : OE.reset) && void 0 !== pE && pE,
            inheritOverrides: null === (lE = null === OE || void 0 === OE ? void 0 : OE.inheritOverrides) || void 0 === lE || lE,
            session: Cm(Cm({}, null === OE || void 0 === OE ? void 0 : OE.session), {}, {
              overrides: Cm(Cm({}, null === OE || void 0 === OE ? void 0 : OE.session.overrides), EE.overrides)
            })
          });
          const UE = EE.session,
            DE = YE(UE) || null != UE && "id" in UE && !UE.id,
            qE = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.overrides) && void 0 !== mE ? mE : null === OE || void 0 === OE ? void 0 : OE.session.overrides;
          this.pending = {
            reset: DE || !(null === UE || void 0 === UE ? void 0 : UE.id) && null !== (XE = null === OE || void 0 === OE ? void 0 : OE.reset) && void 0 !== XE && XE,
            inheritOverrides: !(!EE.overrides && void 0 !== (null === UE || void 0 === UE ? void 0 : UE.overrides)) && (null === (uE = null === OE || void 0 === OE ? void 0 : OE.inheritOverrides) || void 0 === uE || uE),
            session: {
              id: null === UE || void 0 === UE ? void 0 : UE.id,
              attributes: (null === UE || void 0 === UE ? void 0 : UE.attributes) && Cm({}, UE.attributes),
              overrides: EE.overrides ? Cm(Cm({}, null === OE || void 0 === OE ? void 0 : OE.session.overrides), EE.overrides) : qE && Cm({}, qE)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var EE, mE;
        this.waiting = !0, Fm(this.metas).addSessionUpdateListener(this.recordUpdate), Fm(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (EE = (mE = this.metas).addCaptureListener) || void 0 === EE || EE.call(mE, this.activate), this.activate()
      }
      destroy() {
        var EE, mE;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Fm(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (EE = (mE = this.metas).removeCaptureListener) || void 0 === EE || EE.call(mE, this.activate), Fm(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Gm(EE) {
      return (null === EE || void 0 === EE ? void 0 : EE.persistent) ? Wm : xm
    }

    function nm() {}
    let Vm = function(EE) {
      return EE[EE.OFF = 0] = "OFF", EE[EE.ERROR = 1] = "ERROR", EE[EE.WARN = 2] = "WARN", EE[EE.INFO = 3] = "INFO", EE[EE.VERBOSE = 4] = "VERBOSE", EE
    }({});
    const Ym = {
        debug: nm,
        error: nm,
        info: nm,
        prefix: "Faro",
        warn: nm
      },
      km = 1;

    function rm(EE) {
      return rm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
        return typeof EE
      } : function(EE) {
        return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
      }, rm(EE)
    }

    function Zm(EE) {
      var mE = function(EE, mE) {
        if ("object" != rm(EE) || !EE) return EE;
        var XE = EE[Symbol.toPrimitive];
        if (void 0 !== XE) {
          var uE = XE.call(EE, mE || "default");
          if ("object" != rm(uE)) return uE;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === mE ? String : Number)(EE)
      }(EE, "string");
      return "symbol" == rm(mE) ? mE : mE + ""
    }

    function dm(EE, mE, XE) {
      return (mE = Zm(mE)) in EE ? Object.defineProperty(EE, mE, {
        value: XE,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : EE[mE] = XE, EE
    }

    function am(EE, mE) {
      var XE = Object.keys(EE);
      if (Object.getOwnPropertySymbols) {
        var uE = Object.getOwnPropertySymbols(EE);
        mE && (uE = uE.filter((function(mE) {
          return Object.getOwnPropertyDescriptor(EE, mE).enumerable
        }))), XE.push.apply(XE, uE)
      }
      return XE
    }

    function tm(EE) {
      for (var mE = 1; mE < arguments.length; mE++) {
        var XE = null != arguments[mE] ? arguments[mE] : {};
        mE % 2 ? am(Object(XE), !0).forEach((function(mE) {
          dm(EE, mE, XE[mE])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : am(Object(XE)).forEach((function(mE) {
          Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
        }))
      }
      return EE
    }
    const EX = tm({}, console);
    var mX = class {
        constructor() {
          this.unpatchedConsole = EX, this.internalLogger = Ym, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          this.internalLogger.debug(`${this.name}\n`, ...mE)
        }
        logInfo() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          this.internalLogger.info(`${this.name}\n`, ...mE)
        }
        logWarn() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          this.internalLogger.warn(`${this.name}\n`, ...mE)
        }
        logError() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          this.internalLogger.error(`${this.name}\n`, ...mE)
        }
      },
      XX = class extends mX {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const uX = "2.12.1";
    var OX = class extends XX {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = uX, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(EE) {
        var mE;
        const XE = EE.session;
        if (XE && XE.id !== (null === (mE = this.notifiedSession) || void 0 === mE ? void 0 : mE.id)) {
          var uE;
          if (this.isAdoptingSession()) return void(this.notifiedSession = XE);
          if (this.notifiedSession && this.notifiedSession.id === (null === (uE = XE.attributes) || void 0 === uE ? void 0 : uE.previousSession)) return this.api.pushEvent(hm, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = XE);
          this.notifiedSession = XE, this.api.pushEvent(bm, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(EE, mE, XE) {
        const uE = null === XE || void 0 === XE ? void 0 : XE.session;
        let OE, pE, lE = EE.fetchUserSession();
        if (mE.persistent && mE.maxSessionPersistenceTime && lE) {
          const EE = cm();
          lE.lastActivity < EE - mE.maxSessionPersistenceTime && (Wm.removeUserSession(), lE = null)
        }
        const UE = Sm(lE);
        if ((null === XE || void 0 === XE ? void 0 : XE.reset) || !UE || (null === uE || void 0 === uE ? void 0 : uE.id) && uE.id !== (null === lE || void 0 === lE ? void 0 : lE.sessionId)) {
          var DE, qE, CE, IE, cE, LE;
          pE = Qm({
            sessionId: (null === XE || void 0 === XE ? void 0 : XE.reset) ? void 0 : null !== (DE = null === uE || void 0 === uE ? void 0 : uE.id) && void 0 !== DE ? DE : null === (qE = mE.session) || void 0 === qE ? void 0 : qE.id,
            isSampled: Im(this)
          }, this);
          const EE = pE.sessionId,
            ME = XE && UE ? null === lE || void 0 === lE || null === (CE = lE.sessionMeta) || void 0 === CE ? void 0 : CE.overrides : void 0,
            eE = ME ? Cm(Cm({}, null === (IE = mE.session) || void 0 === IE ? void 0 : IE.overrides), ME) : null === (cE = mE.session) || void 0 === cE ? void 0 : cE.overrides;
          pE.sessionMeta = Cm({
            id: EE,
            attributes: Cm({
              isSampled: pE.isSampled.toString()
            }, null === (LE = mE.session) || void 0 === LE ? void 0 : LE.attributes)
          }, eE ? {
            overrides: eE
          } : {}), OE = bm
        } else {
          var ME, eE;
          const EE = null === lE || void 0 === lE ? void 0 : lE.sessionId;
          pE = Qm({
            sessionId: EE,
            isSampled: lE.isSampled || !1,
            started: null === lE || void 0 === lE ? void 0 : lE.started
          }, this);
          const XE = null === lE || void 0 === lE ? void 0 : lE.sessionMeta,
            uE = Cm(Cm({}, null === (ME = mE.session) || void 0 === ME ? void 0 : ME.overrides), null === XE || void 0 === XE ? void 0 : XE.overrides);
          pE.sessionMeta = Cm(Cm({}, mE.session), {}, {
            id: EE,
            attributes: Cm(Cm(Cm({}, null === (eE = mE.session) || void 0 === eE ? void 0 : eE.attributes), null === XE || void 0 === XE ? void 0 : XE.attributes), {}, {
              isSampled: pE.isSampled.toString()
            }),
            overrides: uE
          }), OE = Hm
        }
        var AE;
        if (uE && (pE.sessionMeta = Cm(Cm({}, pE.sessionMeta), {}, {
            attributes: Cm(Cm(Cm({}, null === (AE = pE.sessionMeta) || void 0 === AE ? void 0 : AE.attributes), uE.attributes), {}, {
              isSampled: pE.isSampled.toString()
            })
          }), uE.overrides)) {
          const EE = (null === XE || void 0 === XE ? void 0 : XE.inheritOverrides) ? Cm(Cm({}, pE.sessionMeta.overrides), uE.overrides) : uE.overrides;
          Object.keys(EE).length > 0 ? pE.sessionMeta.overrides = EE : delete pE.sessionMeta.overrides
        }
        return {
          initialSession: pE,
          lifecycleType: OE
        }
      }
      registerBeforeSendHook(EE) {
        var mE;
        this.beforeSendHook = mE => {
          var XE, uE;
          const OE = null === (XE = mE.meta.session) || void 0 === XE ? void 0 : XE.id;
          OE && !this.transports.isPaused() && EE(OE);
          const pE = null === (uE = mE.meta.session) || void 0 === uE ? void 0 : uE.attributes;
          if (pE && "true" === (null === pE || void 0 === pE ? void 0 : pE.isSampled)) {
            var lE;
            let EE = JSON.parse(JSON.stringify(mE));
            const XE = null === (lE = EE.meta.session) || void 0 === lE ? void 0 : lE.attributes;
            var UE;
            if (null === XE || void 0 === XE || delete XE.isSampled, 0 === Object.keys(null !== XE && void 0 !== XE ? XE : {}).length) null === (UE = EE.meta.session) || void 0 === UE || delete UE.attributes;
            return EE
          }
          return null
        }, null === (mE = this.transports) || void 0 === mE || mE.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var EE;
        this.logDebug("init session instrumentation");
        const mE = document.prerendering;
        var XE;
        if ((null === (EE = this.config.sessionTracking) || void 0 === EE ? void 0 : EE.enabled) && (mE || this.prerenderSession)) return null !== (XE = this.prerenderSession) && void 0 !== XE || (this.prerenderSession = new wm(this.metas, this.transports, (EE => {
          this.prerenderSession = void 0, this.initializeSession(EE)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(EE) {
        const mE = this.config.sessionTracking;
        if (null === mE || void 0 === mE ? void 0 : mE.enabled) {
          var XE, uE;
          const OE = Gm(mE),
            pE = new OE(this);
          this.isAdoptingSession = pE.isAdopting, this.registerBeforeSendHook(pE.recordActivity);
          const {
            initialSession: lE,
            lifecycleType: UE
          } = this.createInitialSession(OE, mE, EE);
          OE.storeUserSession(lE);
          const DE = lE.sessionMeta;
          this.notifiedSession = DE, this.api.setSession(DE), this.captureListener = () => {
            this.transports.isPaused() || pE.updateSession({
              refreshActivity: !1
            })
          }, null === (XE = (uE = this.metas).addCaptureListener) || void 0 === XE || XE.call(uE, this.captureListener), UE === bm && this.api.pushEvent(bm, {}, void 0, {
            skipDedupe: !0
          }), UE === Hm && this.api.pushEvent(Hm, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var EE, mE, XE;
        (null === (EE = this.prerenderSession) || void 0 === EE || EE.destroy(), this.captureListener) && (null === (mE = (XE = this.metas).removeCaptureListener) || void 0 === mE || mE.call(XE, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function pX(EE, mE, XE, uE) {
      const OE = {
        filename: EE || document.location.href,
        function: mE || "?"
      };
      return void 0 !== XE && (OE.lineno = XE), void 0 !== uE && (OE.colno = uE), OE
    }
    const lX = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      UX = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      DX = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      qX = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      CX = "safari-extension",
      IX = "safari-web-extension",
      cX = /Minified React error #\d+;/i;

    function LX(EE, mE) {
      const XE = null === EE || void 0 === EE ? void 0 : EE.includes(CX),
        uE = !XE && (null === EE || void 0 === EE ? void 0 : EE.includes("safari-web-extension"));
      return XE || uE ? [(null === EE || void 0 === EE ? void 0 : EE.includes("@")) ? EE.split("@")[0] : EE, XE ? `${CX}:${mE}` : `${IX}:${mE}`] : [EE, mE]
    }
    const MX = 1024;

    function eX(EE) {
      let mE = [];
      EE.stacktrace ? mE = EE.stacktrace.split("\n").filter(((EE, mE) => mE % 2 === 0)) : EE.stack && (mE = EE.stack.split("\n"));
      const XE = mE.reduce(((mE, XE, uE) => {
        if (XE.length > MX) return mE;
        let OE, pE, lE, UE, DE;
        if (OE = lX.exec(XE)) {
          if (pE = OE[1], lE = OE[2], UE = OE[3], DE = OE[4], null === lE || void 0 === lE ? void 0 : lE.startsWith("eval")) {
            const EE = UX.exec(lE);
            EE && (lE = EE[1], UE = EE[2], DE = EE[3])
          }
          lE = (null === lE || void 0 === lE ? void 0 : lE.startsWith("address at ")) ? lE.substring(11) : lE, [pE, lE] = LX(pE, lE)
        } else if (OE = DX.exec(XE)) {
          if (pE = OE[1], lE = OE[3], UE = OE[4], DE = OE[5], lE && lE.includes(" > eval")) {
            const EE = qX.exec(lE);
            EE && (pE = pE || "eval", lE = EE[1], UE = EE[2])
          } else 0 === uE && !DE && HE(EE.columnNumber) && (DE = String(EE.columnNumber + 1));
          [pE, lE] = LX(pE, lE)
        }
        return (lE || pE) && mE.push(pX(lE, pE, UE ? Number(UE) : void 0, DE ? Number(DE) : void 0)), mE
      }), []);
      return cX.test(EE.message) ? XE.slice(1) : XE
    }

    function AX(EE) {
      return {
        frames: eX(EE)
      }
    }
    const PX = "http-request-start",
      oX = "http-request-end";
    var JX = class EE {
      constructor() {
        this.subscribers = []
      }
      subscribe(EE) {
        return this.subscribers.push(EE), {
          unsubscribe: () => this.unsubscribe(EE)
        }
      }
      unsubscribe(EE) {
        this.subscribers = this.subscribers.filter((mE => mE !== EE))
      }
      notify(EE) {
        this.subscribers.forEach((mE => mE(EE)))
      }
      first() {
        const mE = new EE,
          XE = EE => {
            mE.notify(EE), uE.unsubscribe()
          },
          uE = this.subscribe(XE),
          OE = mE.unsubscribe.bind(mE);
        return this.withUnsubscribeOverride(mE, OE, XE)
      }
      takeWhile(mE) {
        const XE = new EE,
          uE = EE => {
            mE(EE) ? XE.notify(EE) : XE.unsubscribe(uE)
          };
        this.subscribe(uE);
        const OE = XE.unsubscribe.bind(XE);
        return this.withUnsubscribeOverride(XE, OE, uE)
      }
      filter(mE) {
        const XE = new EE,
          uE = EE => {
            mE(EE) && XE.notify(EE)
          };
        this.subscribe(uE);
        const OE = XE.unsubscribe.bind(XE);
        return this.withUnsubscribeOverride(XE, OE, uE)
      }
      merge() {
        const mE = new EE,
          XE = [];
        for (var uE = arguments.length, OE = new Array(uE), pE = 0; pE < uE; pE++) OE[pE] = arguments[pE];
        OE.forEach((EE => {
          const uE = EE.subscribe((EE => {
            mE.notify(EE)
          }));
          XE.push(uE)
        }));
        const lE = mE.unsubscribeAll.bind(mE);
        return mE.unsubscribe = () => {
          XE.forEach((EE => EE.unsubscribe())), lE()
        }, mE
      }
      withUnsubscribeOverride(EE, mE, XE) {
        return EE.unsubscribe = EE => {
          mE(EE), this.unsubscribe(XE)
        }, EE
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let TX = function(EE) {
      return EE.TRACE = "trace", EE.DEBUG = "debug", EE.INFO = "info", EE.LOG = "log", EE.WARN = "warn", EE.ERROR = "error", EE
    }({});
    const yX = "log",
      bX = ["trace", "debug", "info", "log", "warn", "error"];
    let HX, hX = !1;
    const jX = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      zX = "Error",
      QX = EE => EE.map((EE => QE(EE) ? Km(EE) : String(EE))).join(" ");

    function SX(EE) {
      let mE, XE, uE, OE, pE = [];
      if (xE(EE) && EE.error) mE = EE.error.message, XE = EE.error.name, pE = eX(EE.error);
      else if ((uE = NE(EE)) || FE(EE)) {
        const {
          name: OE,
          message: pE
        } = EE;
        XE = null !== OE && void 0 !== OE ? OE : uE ? "DOMError" : "DOMException", mE = pE ? `${XE}: ${pE}` : XE
      } else WE(EE) ? (XE = EE.name, mE = EE.message, pE = eX(EE)) : (QE(EE) || (OE = KE(EE))) && (XE = OE ? EE.constructor.name : void 0, mE = `Non-Error exception captured with keys: ${Object.keys(EE)}`);
      return [mE, XE, pE]
    }

    function iX(EE) {
      const [mE, XE, uE, OE, pE] = EE;
      let lE, UE, DE = [];
      const qE = bE(mE),
        CE = pX(XE, "?", uE, OE);
      return pE || !qE ? ([lE, UE, DE] = SX(null !== pE && void 0 !== pE ? pE : mE), 0 === DE.length && (DE = [CE])) : qE && ([lE, UE] = function(EE) {
        var mE, XE;
        const uE = EE.match(jX),
          OE = null !== (mE = null === uE || void 0 === uE ? void 0 : uE[1]) && void 0 !== mE ? mE : zX;
        return [null !== (XE = null === uE || void 0 === uE ? void 0 : uE[2]) && void 0 !== XE ? XE : EE, OE]
      }(mE), DE = [CE]), {
        value: lE,
        type: UE,
        stackFrames: DE
      }
    }

    function sX(EE, mE) {
      return WE(EE[0]) ? iX(EE) : {
        value: mE(EE)
      }
    }
    const RX = EE => EE.map((EE => {
      try {
        return String(EE)
      } catch (mE) {
        return ""
      }
    })).join(" ");
    var BX = class EE extends XX {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = uX, this.errorSerializer = RX
      }
      initialize() {
        var mE, XE;
        const uE = this.config.consoleInstrumentation,
          OE = (null === uE || void 0 === uE ? void 0 : uE.serializeErrors) || !!(null === uE || void 0 === uE ? void 0 : uE.errorSerializer);
        this.errorSerializer = OE ? null !== (mE = null === uE || void 0 === uE ? void 0 : uE.errorSerializer) && void 0 !== mE ? mE : QX : RX;
        const pE = null !== (XE = null === uE || void 0 === uE ? void 0 : uE.disabledLevels) && void 0 !== XE ? XE : EE.defaultDisabledLevels,
          lE = function(EE) {
            if (HX || (HX = new JX), !hX) {
              const mE = null !== EE && void 0 !== EE ? EE : EX;
              bX.forEach((EE => {
                console[EE] = function() {
                  for (var XE, uE = arguments.length, OE = new Array(uE), pE = 0; pE < uE; pE++) OE[pE] = arguments[pE];
                  HX.notify({
                    type: "console",
                    level: EE,
                    args: OE
                  }), null === (XE = mE[EE]) || void 0 === XE || XE.apply(console, OE)
                }
              })), hX = !0
            }
            return HX
          }(this.unpatchedConsole);
        this.subscription = lE.subscribe((mE => {
          let {
            level: XE,
            args: OE
          } = mE;
          if (!pE.includes(XE)) try {
            if (XE !== TX.ERROR || (null === uE || void 0 === uE ? void 0 : uE.consoleErrorAsLog))
              if (XE === TX.ERROR && (null === uE || void 0 === uE ? void 0 : uE.consoleErrorAsLog)) {
                const {
                  value: mE,
                  type: uE,
                  stackFrames: pE
                } = sX(OE, this.errorSerializer);
                this.api.pushLog(mE ? [EE.consoleErrorPrefix + mE] : OE, {
                  level: XE,
                  context: {
                    value: null !== mE && void 0 !== mE ? mE : "",
                    type: null !== uE && void 0 !== uE ? uE : "",
                    stackFrames: (null === pE || void 0 === pE ? void 0 : pE.length) ? QX(pE) : ""
                  }
                })
              } else this.api.pushLog(OE, {
                level: XE
              });
            else {
              const {
                value: mE,
                type: XE,
                stackFrames: uE
              } = sX(OE, this.errorSerializer);
              if (mE && !XE && !uE) return void this.api.pushError(new Error(EE.consoleErrorPrefix + mE));
              this.api.pushError(new Error(EE.consoleErrorPrefix + mE), {
                type: XE,
                stackFrames: uE
              })
            }
          } catch (lE) {
            this.logError(lE)
          }
        }))
      }
      destroy() {
        var EE;
        null === (EE = this.subscription) || void 0 === EE || EE.unsubscribe(), this.subscription = void 0
      }
    };
    BX.defaultDisabledLevels = [TX.DEBUG, TX.TRACE, TX.LOG], BX.consoleErrorPrefix = "console.error: ";
    const fX = [];
    var KX = class extends XX {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = uX
      }
      initialize() {
        this.logDebug("Initializing"),
          function(EE) {
            const mE = window.onerror;
            window.onerror = function() {
              for (var XE = arguments.length, uE = new Array(XE), OE = 0; OE < XE; OE++) uE[OE] = arguments[OE];
              try {
                const {
                  value: mE,
                  type: XE,
                  stackFrames: OE
                } = iX(uE), pE = uE[4];
                if (mE) {
                  const uE = {
                    type: XE,
                    stackFrames: OE
                  };
                  null != pE && (uE.originalError = pE), EE.pushError(new Error(mE), uE)
                }
              } finally {
                null === mE || void 0 === mE || mE.apply(window, uE)
              }
            }
          }(this.api),
          function(EE) {
            const mE = mE => {
              var XE;
              let uE, OE, pE = mE;
              if (pE.reason) pE = mE.reason;
              else if (null === (XE = mE.detail) || void 0 === XE ? void 0 : XE.reason) {
                var lE;
                pE = null === (lE = mE.detail) || void 0 === lE ? void 0 : lE.reason
              }
              let UE = [];
              BE(pE) ? (uE = `Non-Error promise rejection captured with value: ${String(pE)}`, OE = "UnhandledRejection") : [uE, OE, UE] = SX(pE), uE && EE.pushError(new Error(uE), {
                type: OE,
                stackFrames: UE
              })
            };
            window.addEventListener("unhandledrejection", mE), fX.push(mE)
          }(this.api)
      }
    };
    const gX = "unknown";
    var WX = class extends XX {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = uX, this.waitingForActivation = !1, this.sendViewChangedEvent = EE => {
          var mE;
          if (this.waitingForActivation || document.prerendering) return;
          const XE = EE.view;
          if (XE && XE.name !== (null === (mE = this.notifiedView) || void 0 === mE ? void 0 : mE.name)) {
            var uE, OE, pE;
            const EE = null !== (uE = null === (OE = this.notifiedView) || void 0 === OE ? void 0 : OE.name) && void 0 !== uE ? uE : gX;
            this.notifiedView = XE, this.api.pushEvent(ym, {
              fromView: EE,
              toView: null !== (pE = XE.name) && void 0 !== pE ? pE : gX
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
    class xX {
      t;
      o = 0;
      i = [];
      l(EE) {
        if (EE.hadRecentInput) return;
        const mE = this.i[0],
          XE = this.i.at(-1);
        this.o && mE && XE && EE.startTime - XE.startTime < 1e3 && EE.startTime - mE.startTime < 5e3 ? (this.o += EE.value, this.i.push(EE)) : (this.o = EE.value, this.i = [EE]), this.t?.(EE)
      }
    }
    const NX = () => {
        const EE = performance.getEntriesByType("navigation")[0];
        if (EE && EE.responseStart > 0 && EE.responseStart < performance.now()) return EE
      },
      FX = EE => {
        if ("loading" === document.readyState) return "loading";
        const mE = NX();
        if (mE) {
          if (EE < mE.domInteractive) return "loading";
          if (0 === mE.domContentLoadedEventStart || EE < mE.domContentLoadedEventStart) return "dom-interactive";
          if (0 === mE.domComplete || EE < mE.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      wX = EE => {
        const mE = EE.nodeName;
        return 1 === EE.nodeType ? mE.toLowerCase() : mE.toUpperCase().replace(/^#/, "")
      },
      GX = EE => {
        let mE = "";
        try {
          for (; 9 !== EE?.nodeType;) {
            const XE = EE,
              uE = XE.id ? "#" + XE.id : [wX(XE), ...Array.from(XE.classList ?? []).sort()].join(".");
            if (mE.length + uE.length > 99) return mE || uE;
            if (mE = mE ? uE + ">" + mE : uE, XE.id) break;
            EE = XE.parentNode
          }
        } catch {}
        return mE
      },
      vX = new WeakMap;

    function nX(EE, mE) {
      let XE = vX.get(mE);
      return XE || (XE = new WeakMap, vX.set(mE, XE)), XE.get(EE) || XE.set(EE, new mE), XE.get(EE)
    }
    let VX = -1;
    const YX = () => VX,
      kX = EE => {
        addEventListener("pageshow", (mE => {
          mE.persisted && (VX = mE.timeStamp, EE(mE))
        }), !0)
      },
      rX = (EE, mE, XE, uE) => {
        let OE, pE;
        return lE => {
          mE.value >= 0 && (lE || uE) && (pE = mE.value - (OE ?? 0), (pE || void 0 === OE) && (OE = mE.value, mE.delta = pE, mE.rating = ((EE, mE) => EE > mE[1] ? "poor" : EE > mE[0] ? "needs-improvement" : "good")(mE.value, XE), EE(mE)))
        }
      },
      ZX = EE => {
        requestAnimationFrame((() => requestAnimationFrame((() => EE()))))
      },
      dX = () => NX()?.activationStart ?? 0;
    let aX = -1;
    const tX = new Set,
      Eu = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      mu = EE => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === EE.type)
            for (const EE of tX) EE();
          isFinite(aX) || (aX = "visibilitychange" === EE.type ? EE.timeStamp : 0, removeEventListener("prerenderingchange", mu, !0))
        }
      },
      Xu = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (aX = 1 / 0), aX < 0) {
          const EE = dX(),
            mE = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((mE => "hidden" === mE.name && mE.startTime >= EE))?.startTime;
          aX = mE ?? Eu(), addEventListener("visibilitychange", mu, !0), addEventListener("prerenderingchange", mu, !0), kX((() => {
            setTimeout((() => {
              aX = Eu()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return aX
          },
          onHidden(EE) {
            tX.add(EE)
          }
        }
      },
      uu = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          XE = arguments.length > 2 ? arguments[2] : void 0,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          OE = arguments.length > 4 ? arguments[4] : void 0,
          pE = arguments.length > 5 ? arguments[5] : void 0,
          lE = arguments.length > 6 ? arguments[6] : void 0;
        const UE = NX(),
          DE = UE?.navigationId || 0;
        let qE = "navigate";
        return XE ? qE = XE : YX() >= 0 ? qE = "back-forward-cache" : UE && (document.prerendering || dX() > 0 ? qE = "prerender" : document.wasDiscarded ? qE = "restore" : UE.type && (qE = UE.type.replace(/_/g, "-"))), {
          name: EE,
          value: mE,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: qE,
          navigationId: uE || DE,
          navigationInteractionId: OE,
          navigationURL: pE || UE?.name,
          navigationStartTime: lE || 0
        }
      },
      Ou = function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const uE = EE.filter((EE => PerformanceObserver.supportedEntryTypes.includes(EE)));
          if (uE.length > 0) {
            const EE = new PerformanceObserver((EE => {
              queueMicrotask((() => {
                const XE = EE.getEntries();
                uE.length > 1 && XE.sort(((EE, mE) => EE.startTime + EE.duration - (mE.startTime + mE.duration))), mE(XE)
              }))
            }));
            for (const mE of uE) EE.observe({
              type: mE,
              buffered: !0,
              ...XE
            });
            return EE
          }
        } catch {}
      },
      pu = EE => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && EE && EE.reportSoftNavs,
      lu = (EE, mE) => {
        if (EE.set(mE.navigationId, mE), EE.size > 2) {
          const mE = EE.keys().next().value;
          void 0 !== mE && EE.delete(mE)
        }
      },
      Uu = EE => {
        let mE = !1;
        return () => {
          mE || (EE(), mE = !0)
        }
      };
    class Du {
      u
    }
    const qu = EE => {
        document.prerendering ? addEventListener("prerenderingchange", EE, !0) : EE()
      },
      Cu = [1800, 3e3],
      Iu = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const XE = pu(mE);
        qu((() => {
          const uE = nX(mE, Du),
            OE = Xu();
          let pE, lE = uu("FCP");
          const UE = Ou(["paint"], (EE => {
            for (const mE of EE) "first-contentful-paint" === mE.name && (UE.disconnect(), mE.startTime < OE.firstHiddenTime && (lE.value = Math.max(mE.startTime - dX(), 0), lE.entries.push(mE), lE.navigationId = mE.navigationId || lE.navigationId, pE(!0)))
          }));
          UE && (pE = rX(EE, lE, Cu, mE.reportAllChanges), kX((XE => {
            lE = uu("FCP", -1, "back-forward-cache", lE.navigationId, lE.navigationInteractionId, lE.navigationURL, YX()), pE = rX(EE, lE, Cu, mE.reportAllChanges), ZX((() => {
              lE.value = performance.now() - XE.timeStamp, pE(!0)
            }))
          }))), XE && Ou(["soft-navigation"], (XE => {
            XE.forEach((XE => {
              uE.u && XE.navigationId && lu(uE.u, XE);
              const OE = Math.max((XE.presentationTime || XE.paintTime || 0) - XE.startTime, 0);
              lE = uu("FCP", OE, "soft-navigation", XE.navigationId, XE.interactionId, XE.name, XE.startTime), pE = rX(EE, lE, Cu, mE.reportAllChanges), pE(!0)
            }))
          }), mE)
        }))
      },
      cu = [.1, .25],
      Lu = EE => EE.find((EE => 1 === EE.node?.nodeType)) || EE[0];
    let Mu = 0,
      eu = 1 / 0,
      Au = 0;
    const Pu = EE => {
      for (const mE of EE) mE.interactionId && (eu = Math.min(eu, mE.interactionId), Au = Math.max(Au, mE.interactionId), Mu = Au ? (Au - eu) / 7 + 1 : 0)
    };
    let ou;
    const Ju = () => ou ? Mu : performance.interactionCount ?? 0;
    class Tu {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Ju() - this.h
      }
      D() {
        this.h = Ju(), this.v.length = 0, this.p.clear()
      }
      S(EE) {
        const mE = this.T(),
          XE = Math.min(this.v.length - 1, Math.floor(mE / 50));
        return !mE || -1 !== XE || "soft-navigation" !== EE && "back-forward-cache" !== EE ? this.v[XE] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(EE) {
        if (this.m?.(EE), !EE.interactionId) return;
        const mE = this.v.at(-1);
        let XE = this.p.get(EE.interactionId);
        if (XE || this.v.length < 10 || EE.duration > mE.k) {
          if (XE ? EE.duration > XE.k ? (XE.entries = [EE], XE.k = EE.duration) : EE.duration === XE.k && EE.startTime === XE.entries[0].startTime && XE.entries.push(EE) : (XE = {
              id: EE.interactionId,
              entries: [EE],
              k: EE.duration
            }, this.p.set(XE.id, XE), this.v.push(XE)), this.v.sort(((EE, mE) => mE.k - EE.k)), this.v.length > 10) {
            const EE = this.v.splice(10);
            for (const mE of EE) this.p.delete(mE.id)
          }
          this.M?.(XE)
        }
      }
    }
    const yu = EE => {
        const mE = "requestIdleCallback" in globalThis ? 1e3 : 0,
          XE = globalThis.requestIdleCallback || setTimeout,
          uE = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) EE();
        else {
          const OE = Uu(EE);
          let pE = -1;
          const lE = () => {
            uE(pE), OE()
          };
          addEventListener("visibilitychange", lE, {
            once: !0,
            capture: !0
          }), pE = XE((() => {
            removeEventListener("visibilitychange", lE, {
              capture: !0
            }), OE()
          }), {
            timeout: mE
          })
        }
      },
      bu = [200, 500],
      Hu = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const XE = nX(mE = Object.assign({}, mE), Tu);
        let uE = [],
          OE = [],
          pE = 0;
        const lE = new WeakMap,
          UE = new WeakMap;
        let DE = !1;
        const qE = () => {
            DE || (DE = !0, yu(CE))
          },
          CE = () => {
            const EE = new Set(XE.v.map((EE => lE.get(EE.entries[0])))),
              mE = OE.length - 10;
            OE = OE.filter(((XE, uE) => uE >= mE || EE.has(XE)));
            const UE = new Set;
            for (const XE of OE) {
              const EE = IE(XE.startTime, XE.processingEnd);
              for (const mE of EE) UE.add(mE)
            }
            const qE = uE.length - 10;
            uE = uE.filter(((EE, mE) => UE.has(EE) || mE >= qE && EE.startTime > pE)), DE = !1
          };
        XE.m = EE => {
          const XE = EE.startTime + EE.duration;
          let uE;
          pE = Math.max(pE, EE.processingEnd);
          for (let pE = OE.length - 1; pE >= 0; pE--) {
            const lE = OE[pE];
            if (Math.abs(XE - lE.renderTime) <= 8) {
              uE = lE, uE.startTime = Math.min(EE.startTime, uE.startTime), uE.processingStart = Math.min(EE.processingStart, uE.processingStart), uE.processingEnd = Math.max(EE.processingEnd, uE.processingEnd), mE.includeProcessedEventEntries && uE.entries.push(EE);
              break
            }
          }
          uE || (uE = {
            startTime: EE.startTime,
            processingStart: EE.processingStart,
            processingEnd: EE.processingEnd,
            renderTime: XE,
            entries: mE.includeProcessedEventEntries ? [EE] : []
          }, OE.push(uE)), EE.interactionId && lE.set(EE, uE), qE()
        }, XE.M = EE => {
          if (!UE.get(EE)) {
            const XE = EE.entries.find((EE => EE.target))?.target;
            if (XE) {
              const uE = mE.generateTarget?.(XE) ?? GX(XE);
              UE.set(EE, uE)
            } else {
              const mE = EE.entries.find((EE => EE.targetSelector))?.targetSelector;
              mE && UE.set(EE, mE)
            }
          }
        };
        const IE = (EE, mE) => {
          const XE = [];
          for (const OE of uE)
            if (!(OE.startTime + OE.duration < EE)) {
              if (OE.startTime > mE) break;
              XE.push(OE)
            } return XE
        };
        Ou(["long-animation-frame"], (EE => {
            uE = uE.concat(EE), qE()
          }), mE),
          function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const XE = Xu();
            qu((() => {
              "interactionCount" in performance || ou || (ou = Ou(["event"], Pu, {
                durationThreshold: 0
              }));
              let uE, OE = uu("INP");
              const pE = nX(mE, Tu),
                lE = (XE, lE, UE, DE, qE) => {
                  pE.D(), OE = uu("INP", -1, XE, lE, UE, DE, qE), uE = rX(EE, OE, bu, mE.reportAllChanges)
                },
                UE = () => {
                  const EE = pE.S(OE.navigationType);
                  EE && EE.k !== OE.value && (OE.value = EE.k, OE.entries = EE.entries, uE())
                },
                DE = EE => {
                  UE(), uE(!0), lE("soft-navigation", EE.navigationId, EE.interactionId, EE.name, EE.startTime)
                },
                qE = function(EE) {
                  let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  yu((() => {
                    for (const mE of EE) "soft-navigation" !== mE.entryType ? pE.l(mE) : DE(mE);
                    UE(), mE && uE(!0)
                  }))
                },
                CE = ["event", "first-input"];
              pu(mE) && CE.push("soft-navigation");
              const IE = Ou(CE, qE, {
                ...mE,
                durationThreshold: mE.durationThreshold ?? 40
              });
              uE = rX(EE, OE, bu, mE.reportAllChanges), IE && (XE.onHidden((() => {
                qE(IE.takeRecords(), !0)
              })), kX((() => {
                lE("back-forward-cache", OE.navigationId, OE.navigationInteractionId, OE.navigationURL, YX())
              })))
            }))
          }((mE => {
            EE((EE => {
              if (0 === EE.entries.length) {
                const mE = EE.navigationStartTime || 0,
                  XE = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: EE.value,
                    loadState: FX(mE)
                  };
                return Object.assign(EE, {
                  attribution: XE
                })
              }
              const mE = EE.entries[0],
                uE = lE.get(mE),
                OE = Math.max(uE.processingStart, mE.startTime),
                pE = Math.max(mE.startTime + mE.duration, OE),
                DE = Math.min(uE.processingEnd, pE),
                qE = uE.entries.sort(((EE, mE) => EE.processingStart - mE.processingStart)),
                CE = IE(mE.startTime, DE),
                cE = XE.p.get(mE.interactionId),
                LE = {
                  interactionTarget: UE.get(cE),
                  interactionType: mE.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: mE.startTime,
                  nextPaintTime: pE,
                  processedEventEntries: qE,
                  longAnimationFrameEntries: CE,
                  inputDelay: OE - mE.startTime,
                  processingDuration: DE - OE,
                  presentationDelay: pE - DE,
                  loadState: FX(mE.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (EE => {
                const mE = EE.interactionTime,
                  XE = EE.nextPaintTime;
                if (!EE.longAnimationFrameEntries?.length || !mE || !XE) return;
                const uE = EE.inputDelay,
                  OE = EE.processingDuration;
                let pE, lE, UE = 0,
                  DE = 0,
                  qE = 0,
                  CE = 0;
                for (const LE of EE.longAnimationFrameEntries) {
                  DE = DE + LE.startTime + LE.duration - LE.styleAndLayoutStart;
                  for (const EE of LE.scripts) {
                    const XE = EE.startTime + EE.duration;
                    if (XE < mE) continue;
                    const qE = XE - Math.max(mE, EE.startTime),
                      IE = EE.duration ? qE / EE.duration * EE.forcedStyleAndLayoutDuration : 0;
                    UE += qE - IE, DE += IE, qE > CE && (lE = EE.startTime < mE + uE ? "input-delay" : EE.startTime >= mE + uE + OE ? "presentation-delay" : "processing-duration", pE = EE, CE = qE)
                  }
                }
                const IE = EE.longAnimationFrameEntries.at(-1),
                  cE = IE ? IE.startTime + IE.duration : 0;
                cE >= mE + uE + OE && (qE = XE - cE), pE && lE && (EE.longestScript = {
                  entry: pE,
                  subpart: lE,
                  intersectingDuration: CE
                }), EE.totalScriptDuration = UE, EE.totalStyleAndLayoutDuration = DE, EE.totalPaintDuration = qE, EE.totalUnattributedDuration = XE - mE - UE - DE - qE
              })(LE), Object.assign(EE, {
                attribution: LE
              })
            })(mE))
          }), mE)
      };
    class hu {
      m;
      u;
      l(EE) {
        this.m?.(EE)
      }
    }
    const ju = [2500, 4e3];
    let zu = 50;
    const Qu = [];
    Ou(["resource"], (EE => {
      for (const mE of EE) Qu.push(mE), Qu.length > zu && Qu.shift()
    }));
    const Su = [800, 1800],
      iu = EE => {
        document.prerendering ? qu((() => iu(EE))) : "complete" !== document.readyState ? addEventListener("load", (() => iu(EE)), !0) : setTimeout(EE)
      },
      su = "load_state",
      Ru = "time_to_first_byte";
    var Bu = class {
        constructor(EE, mE) {
          this.corePushMeasurement = EE, this.webVitalConfig = mE
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var EE;
          ! function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const XE = nX(mE = Object.assign({}, mE), xX),
              uE = new WeakMap;
            XE.t = EE => {
                if (EE?.sources?.length) {
                  const XE = Lu(EE.sources),
                    OE = XE?.node;
                  if (OE) {
                    const EE = mE.generateTarget?.(OE) ?? GX(OE);
                    uE.set(XE, EE)
                  }
                }
              },
              function(EE) {
                let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const XE = Xu();
                Iu(Uu((() => {
                  let uE, OE = uu("CLS", 0);
                  const pE = nX(mE, xX),
                    lE = (XE, lE, UE, DE, qE) => {
                      OE = uu("CLS", 0, XE, lE, UE, DE, qE), pE.o = 0, uE = rX(EE, OE, cu, mE.reportAllChanges)
                    },
                    UE = function() {
                      let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      pE.o > OE.value && (OE.value = pE.o, OE.entries = pE.i), uE(EE)
                    },
                    DE = EE => {
                      UE(!0), lE("soft-navigation", EE.navigationId, EE.interactionId, EE.name, EE.startTime)
                    },
                    qE = EE => {
                      for (const mE of EE) "soft-navigation" !== mE.entryType ? pE.l(mE) : DE(mE);
                      UE()
                    },
                    CE = ["layout-shift"];
                  pu(mE) && CE.push("soft-navigation");
                  const IE = Ou(CE, qE);
                  IE && (uE = rX(EE, OE, cu, mE.reportAllChanges), XE.onHidden((() => {
                    qE(IE.takeRecords()), uE(!0)
                  })), kX((() => {
                    lE("back-forward-cache", OE.navigationId, OE.navigationInteractionId, OE.navigationURL, YX()), ZX(uE)
                  })), setTimeout(uE))
                })))
              }((mE => {
                EE((EE => {
                  let mE = {};
                  if (EE.entries.length) {
                    const XE = EE.entries.reduce(((EE, mE) => EE.value > mE.value ? EE : mE));
                    if (XE?.sources?.length) {
                      const EE = Lu(XE.sources);
                      EE && (mE = {
                        largestShiftTarget: uE.get(EE),
                        largestShiftTime: XE.startTime,
                        largestShiftValue: XE.value,
                        largestShiftSource: EE,
                        largestShiftEntry: XE,
                        loadState: FX(XE.startTime)
                      })
                    }
                  }
                  return Object.assign(EE, {
                    attribution: mE
                  })
                })(mE))
              }), mE)
          }((EE => {
            const {
              loadState: mE,
              largestShiftValue: XE,
              largestShiftTime: uE,
              largestShiftTarget: OE
            } = EE.attribution, pE = this.buildInitialValues(EE);
            this.addIfPresent(pE, "largest_shift_value", XE), this.addIfPresent(pE, "largest_shift_time", uE);
            const lE = this.buildInitialContext(EE);
            this.addIfPresent(lE, su, mE), this.addIfPresent(lE, "largest_shift_target", OE), this.pushMeasurement(pE, lE)
          }), {
            reportAllChanges: null === (EE = this.webVitalConfig) || void 0 === EE ? void 0 : EE.reportAllChanges
          })
        }
        measureFCP() {
          var EE;
          ! function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const XE = nX(mE = Object.assign({}, mE), Du);
            pu(mE) && (XE.u = new Map), Iu((mE => {
              EE((EE => {
                let mE = {
                  timeToFirstByte: 0,
                  firstByteToFCP: EE.value,
                  loadState: FX(YX())
                };
                if ("soft-navigation" !== EE.navigationType) {
                  if (EE.entries.length) {
                    const XE = NX(),
                      uE = EE.entries.at(-1);
                    if (XE) {
                      const OE = XE.responseStart,
                        pE = XE.activationStart || 0,
                        lE = Math.max(0, OE - pE);
                      mE = {
                        timeToFirstByte: lE,
                        firstByteToFCP: EE.value - lE,
                        loadState: FX(EE.entries[0].startTime),
                        navigationEntry: XE,
                        fcpEntry: uE
                      }
                    }
                  }
                } else {
                  const uE = XE.u?.get(EE.navigationId);
                  uE && (mE = {
                    timeToFirstByte: 0,
                    firstByteToFCP: EE.value,
                    loadState: "complete",
                    navigationEntry: uE
                  })
                }
                return Object.assign(EE, {
                  attribution: mE
                })
              })(mE))
            }), mE)
          }((EE => {
            const {
              firstByteToFCP: mE,
              timeToFirstByte: XE,
              loadState: uE
            } = EE.attribution, OE = this.buildInitialValues(EE);
            this.addIfPresent(OE, "first_byte_to_fcp", mE), this.addIfPresent(OE, Ru, XE);
            const pE = this.buildInitialContext(EE);
            this.addIfPresent(pE, su, uE), this.pushMeasurement(OE, pE)
          }), {
            reportAllChanges: null === (EE = this.webVitalConfig) || void 0 === EE ? void 0 : EE.reportAllChanges
          })
        }
        measureINP() {
          var EE;
          Hu((EE => {
            var mE;
            const {
              interactionTime: XE,
              presentationDelay: uE,
              inputDelay: OE,
              processingDuration: pE,
              nextPaintTime: lE,
              loadState: UE,
              interactionTarget: DE,
              interactionType: qE,
              totalScriptDuration: CE,
              totalStyleAndLayoutDuration: IE,
              totalPaintDuration: cE,
              totalUnattributedDuration: LE,
              longestScript: ME
            } = EE.attribution, eE = this.buildInitialValues(EE);
            this.addIfPresent(eE, "interaction_time", XE), this.addIfPresent(eE, "presentation_delay", uE), this.addIfPresent(eE, "input_delay", OE), this.addIfPresent(eE, "processing_duration", pE), this.addIfPresent(eE, "next_paint_time", lE), this.addNumberIfDefined(eE, "total_script_duration", CE), this.addNumberIfDefined(eE, "total_style_and_layout_duration", IE), this.addNumberIfDefined(eE, "total_paint_duration", cE), this.addNumberIfDefined(eE, "total_unattributed_duration", LE), this.addNumberIfDefined(eE, "longest_script_intersecting_duration", null === ME || void 0 === ME ? void 0 : ME.intersectingDuration);
            const AE = this.buildInitialContext(EE);
            this.addIfPresent(AE, su, UE), this.addIfPresent(AE, "interaction_target", DE), this.addIfPresent(AE, "interaction_type", qE), this.addIfPresent(AE, "longest_script_subpart", null === ME || void 0 === ME ? void 0 : ME.subpart), this.addIfPresent(AE, "longest_script_invoker_type", null === ME || void 0 === ME ? void 0 : ME.entry.invokerType), (null === (mE = this.webVitalConfig) || void 0 === mE ? void 0 : mE.trackAttributionSources) && (this.addIfPresent(AE, "longest_script_invoker", null === ME || void 0 === ME ? void 0 : ME.entry.invoker), this.addIfPresent(AE, "longest_script_source_url", null === ME || void 0 === ME ? void 0 : ME.entry.sourceURL), this.addIfPresent(AE, "longest_script_source_function_name", null === ME || void 0 === ME ? void 0 : ME.entry.sourceFunctionName), this.addIfPresent(AE, "longest_script_source_char_position", void 0 !== (null === ME || void 0 === ME ? void 0 : ME.entry.sourceCharPosition) ? String(ME.entry.sourceCharPosition) : void 0)), this.pushMeasurement(eE, AE)
          }), {
            reportAllChanges: null === (EE = this.webVitalConfig) || void 0 === EE ? void 0 : EE.reportAllChanges
          })
        }
        measureLCP() {
          var EE;
          ! function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (mE = Object.assign({}, mE)).resourceBufferSize && (zu = mE.resourceBufferSize);
            const XE = nX(mE, hu),
              uE = new WeakMap;
            pu(mE) && (XE.u = new Map), XE.m = EE => {
                const XE = EE.element;
                if (XE) {
                  const OE = mE.generateTarget?.(XE) ?? GX(XE);
                  uE.set(EE, OE)
                } else EE.id && uE.set(EE, `#${EE.id}`)
              },
              function(EE) {
                let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  XE = !1;
                const uE = pu(mE);
                qu((() => {
                  let OE, pE = Xu(),
                    lE = uu("LCP");
                  const UE = nX(mE, hu),
                    DE = (uE, UE, DE, qE, CE) => {
                      lE = uu("LCP", -1, uE, UE, DE, qE, CE), OE = rX(EE, lE, ju, mE.reportAllChanges), XE = !1, "soft-navigation" === uE && (pE = Xu(!0))
                    },
                    qE = EE => {
                      UE.u && EE.navigationId && lu(UE.u, EE), XE || OE(!0), DE("soft-navigation", EE.navigationId, EE.interactionId, EE.name, EE.startTime);
                      const mE = EE.getLargestInteractionContentfulPaint?.();
                      mE && CE([mE])
                    },
                    CE = EE => {
                      mE.reportAllChanges || uE || (EE = EE.slice(-1));
                      for (const mE of EE) {
                        if (!mE) continue;
                        if ("soft-navigation" === mE.entryType) {
                          qE(mE);
                          continue
                        }
                        let EE = 0,
                          XE = [],
                          uE = mE.startTime;
                        if ("largest-contentful-paint" === mE.entryType) EE = Math.max(mE.startTime - dX(), 0), UE.l(mE), XE = [mE];
                        else if ("interaction-contentful-paint" === mE.entryType) {
                          const OE = mE;
                          if (!lE.navigationId) continue;
                          if ("interactionId" in OE && OE.interactionId != lE.navigationInteractionId) continue;
                          uE = OE.largestContentfulPaint?.renderTime || 0, EE = Math.max(uE - mE.startTime, 0), OE.largestContentfulPaint && (UE.l(OE.largestContentfulPaint), XE = [OE.largestContentfulPaint])
                        }
                        uE < pE.firstHiddenTime && (lE.value = EE, lE.entries = XE, OE())
                      }
                    },
                    IE = ["largest-contentful-paint"];
                  uE && IE.push("interaction-contentful-paint", "soft-navigation");
                  const cE = Ou(IE, CE);
                  if (cE) {
                    OE = rX(EE, lE, ju, mE.reportAllChanges);
                    const pE = ["keydown", "click", "visibilitychange"],
                      UE = EE => {
                        if (EE.isTrusted && !XE) {
                          const EE = lE.id;
                          yu((() => {
                            if (!XE) {
                              if (!uE) {
                                cE.disconnect();
                                for (const EE of pE) removeEventListener(EE, UE, {
                                  capture: !0
                                })
                              }
                              EE === lE.id && (XE = !0, OE(!0))
                            }
                          }))
                        }
                      };
                    for (const EE of pE) addEventListener(EE, UE, {
                      capture: !0
                    });
                    kX((uE => {
                      DE("back-forward-cache", lE.navigationId, lE.navigationInteractionId, lE.navigationURL, YX()), OE = rX(EE, lE, ju, mE.reportAllChanges), ZX((() => {
                        lE.value = performance.now() - uE.timeStamp, XE = !0, OE(!0)
                      }))
                    }))
                  }
                }))
              }((mE => {
                EE((EE => {
                  let mE = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: EE.value
                  };
                  if (EE.entries.length) {
                    const OE = EE.entries.at(-1),
                      pE = EE => EE.name === OE.url && (EE.requestStart || EE.startTime) <= OE.startTime,
                      lE = OE.url && (Qu.findLast(pE) || performance.getEntriesByType("resource").findLast(pE));
                    let UE;
                    mE.target = uE.get(OE), mE.lcpEntry = OE, OE.url && (mE.url = OE.url), lE && (mE.lcpResourceEntry = lE);
                    let DE = 0,
                      qE = 0;
                    if ("soft-navigation" !== EE.navigationType ? (UE = NX(), DE = UE?.activationStart ?? 0, qE = UE?.responseStart ?? 0) : (DE = EE.navigationStartTime || 0, UE = XE.u?.get(EE.navigationId)), UE) {
                      const XE = Math.max(0, qE - DE),
                        uE = Math.max(XE, lE ? (lE.requestStart || lE.startTime) - DE : 0),
                        OE = Math.min(EE.value, Math.max(uE, lE ? lE.responseEnd - DE : 0));
                      mE = {
                        ...mE,
                        timeToFirstByte: XE,
                        resourceLoadDelay: uE - XE,
                        resourceLoadDuration: OE - uE,
                        elementRenderDelay: EE.value - OE,
                        navigationEntry: UE
                      }
                    }
                  }
                  return Object.assign(EE, {
                    attribution: mE
                  })
                })(mE))
              }), mE)
          }((EE => {
            var mE;
            const {
              elementRenderDelay: XE,
              resourceLoadDelay: uE,
              resourceLoadDuration: OE,
              timeToFirstByte: pE,
              target: lE,
              url: UE,
              lcpResourceEntry: DE
            } = EE.attribution, qE = this.buildInitialValues(EE);
            this.addIfPresent(qE, "element_render_delay", XE), this.addIfPresent(qE, "resource_load_delay", uE), this.addIfPresent(qE, "resource_load_duration", OE), this.addIfPresent(qE, Ru, pE);
            const CE = this.buildInitialContext(EE);
            this.addIfPresent(CE, "element", lE), (null === (mE = this.webVitalConfig) || void 0 === mE ? void 0 : mE.trackAttributionSources) && (this.addIfPresent(CE, "resource_url", UE), this.addIfPresent(CE, "resource_delivery_type", null === DE || void 0 === DE ? void 0 : DE.deliveryType), this.addIfPresent(CE, "resource_initiator_type", null === DE || void 0 === DE ? void 0 : DE.initiatorType)), this.pushMeasurement(qE, CE)
          }), {
            reportAllChanges: null === (EE = this.webVitalConfig) || void 0 === EE ? void 0 : EE.reportAllChanges
          })
        }
        measureTTFB() {
          var EE;
          ! function(EE) {
            ! function(EE) {
              let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const XE = pu(mE);
              let uE = uu("TTFB"),
                OE = rX(EE, uE, Su, mE.reportAllChanges);
              iu((() => {
                const pE = NX();
                if (pE) {
                  const lE = pE.responseStart;
                  uE.value = Math.max(lE - dX(), 0), uE.entries = [pE], OE(!0), kX((() => {
                    uE = uu("TTFB", 0, "back-forward-cache", uE.navigationId, uE.navigationInteractionId, uE.navigationURL, YX()), OE = rX(EE, uE, Su, mE.reportAllChanges), OE(!0)
                  })), XE && Ou(["soft-navigation"], (XE => {
                    XE.forEach((XE => {
                      XE.navigationId && (uE = uu("TTFB", 0, "soft-navigation", XE.navigationId, XE.interactionId, XE.name, XE.startTime), uE.entries = [XE], OE = rX(EE, uE, Su, mE.reportAllChanges), OE(!0))
                    }))
                  }), mE)
                }
              }))
            }((mE => {
              EE((EE => {
                const mE = EE.entries[0];
                let XE = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: mE
                };
                if (EE.entries.length && mE instanceof PerformanceNavigationTiming) {
                  const uE = mE.activationStart || 0,
                    OE = Math.max((mE.workerStart || mE.fetchStart || 0) - uE, 0),
                    pE = Math.max(mE.domainLookupStart - uE, 0),
                    lE = Math.max(mE.connectStart - uE, 0),
                    UE = Math.max(mE.connectEnd - uE, 0);
                  XE = {
                    waitingDuration: OE,
                    cacheDuration: pE - OE,
                    dnsDuration: lE - pE,
                    connectionDuration: UE - lE,
                    requestDuration: EE.value - UE,
                    navigationEntry: mE
                  }
                }
                return Object.assign(EE, {
                  attribution: XE
                })
              })(mE))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((EE => {
            const {
              dnsDuration: mE,
              connectionDuration: XE,
              requestDuration: uE,
              waitingDuration: OE,
              cacheDuration: pE
            } = EE.attribution, lE = this.buildInitialValues(EE);
            this.addIfPresent(lE, "dns_duration", mE), this.addIfPresent(lE, "connection_duration", XE), this.addIfPresent(lE, "request_duration", uE), this.addIfPresent(lE, "waiting_duration", OE), this.addIfPresent(lE, "cache_duration", pE);
            const UE = this.buildInitialContext(EE);
            this.pushMeasurement(lE, UE)
          }), {
            reportAllChanges: null === (EE = this.webVitalConfig) || void 0 === EE ? void 0 : EE.reportAllChanges
          })
        }
        buildInitialValues(EE) {
          return {
            [EE.name.toLowerCase()]: EE.value,
            delta: EE.delta
          }
        }
        buildInitialContext(EE) {
          var mE;
          const XE = null !== (mE = Em("com.grafana.faro.lastNavigationId", dE)) && void 0 !== mE ? mE : gX;
          return {
            id: EE.id,
            rating: EE.rating,
            navigation_type: EE.navigationType,
            navigation_entry_id: XE
          }
        }
        pushMeasurement(EE, mE) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: EE
          }, {
            context: mE
          })
        }
        addIfPresent(EE, mE, XE) {
          XE && (EE[mE] = XE)
        }
        addNumberIfDefined(EE, mE, XE) {
          void 0 !== XE && (EE[mE] = XE)
        }
      },
      fu = class extends XX {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = uX
        }
        initialize() {
          this.logDebug("Initializing"), new Bu(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Ku = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function gu() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const mE of EE)
        if ("traceparent" === mE.name) {
          if (!Ku.test(mE.description)) continue;
          const [, EE, XE] = mE.description.split("-");
          if (null != EE && null != XE) return {
            traceId: EE,
            spanId: XE
          };
          break
        }
    }

    function Wu(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: XE,
        monoNow: uE
      } = mE;
      return Math.min(XE, XE - (uE - EE))
    }

    function xu(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [XE, uE] of Object.entries(mE)) {
        const mE = EE[XE];
        return null != mE && (iE(uE) ? uE.includes(mE) : mE === uE)
      }
      return !0
    }

    function Nu(EE) {
      const {
        connectEnd: mE,
        connectStart: XE,
        decodedBodySize: uE,
        domainLookupEnd: OE,
        domainLookupStart: pE,
        duration: lE,
        encodedBodySize: UE,
        fetchStart: DE,
        initiatorType: qE,
        name: CE,
        nextHopProtocol: IE,
        redirectEnd: cE,
        redirectStart: LE,
        renderBlockingStatus: ME,
        requestStart: eE,
        responseEnd: AE,
        responseStart: PE,
        responseStatus: oE,
        secureConnectionStart: JE,
        transferSize: TE,
        workerStart: yE
      } = EE;
      return {
        name: CE,
        httpHost: wu(CE),
        duration: Gu(lE),
        tcpHandshakeTime: Gu(mE - XE),
        dnsLookupTime: Gu(OE - pE),
        tlsNegotiationTime: Gu(mE - JE),
        responseStatus: Gu(oE),
        redirectTime: Gu(cE - LE),
        requestTime: Gu(PE - eE),
        responseTime: Gu(AE - PE),
        fetchTime: Gu(AE - DE),
        serviceWorkerTime: Gu(yE > 0 ? DE - yE : 0),
        decodedBodySize: Gu(uE),
        encodedBodySize: Gu(UE),
        cacheHitStatus: function() {
          let EE = "fullLoad";
          0 === TE ? uE > 0 && (EE = "cache") : null != oE ? 304 === oE && (EE = "conditionalFetch") : UE > 0 && TE < UE && (EE = "conditionalFetch");
          return EE
        }(),
        renderBlockingStatus: Gu(ME),
        protocol: IE,
        initiatorType: qE,
        visibilityState: document.visibilityState,
        ttfb: Gu(PE - eE),
        transferSize: Gu(TE)
      }
    }

    function Fu(EE) {
      const {
        activationStart: mE,
        domComplete: XE,
        domContentLoadedEventEnd: uE,
        domContentLoadedEventStart: OE,
        domInteractive: pE,
        fetchStart: lE,
        loadEventEnd: UE,
        loadEventStart: DE,
        responseStart: qE,
        type: CE
      } = EE, IE = function() {
        var EE;
        return null != (null === (EE = performance.timing) || void 0 === EE ? void 0 : EE.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Cm(Cm({}, Nu(EE)), {}, {
        pageLoadTime: Gu(XE - lE),
        documentParsingTime: Gu(IE ? pE - IE : null),
        domProcessingTime: Gu(XE - pE),
        domContentLoadHandlerTime: Gu(uE - OE),
        onLoadTime: Gu(UE - DE),
        ttfb: Gu(Math.max(qE - (null !== mE && void 0 !== mE ? mE : 0), 0)),
        type: CE
      })
    }

    function wu(EE) {
      try {
        return new URL(EE).host || gX
      } catch (mE) {
        return gX
      }
    }

    function Gu(EE) {
      return null == EE ? gX : "number" === typeof EE ? Math.round(EE > 0 ? EE : 0).toString() : EE.toString()
    }
    const vu = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function nu(EE, mE, XE, uE, OE, pE, lE) {
      try {
        var UE = EE[pE](lE),
          DE = UE.value
      } catch (EE) {
        return void XE(EE)
      }
      UE.done ? mE(DE) : Promise.resolve(DE).then(uE, OE)
    }

    function Vu(EE) {
      return function() {
        var mE = this,
          XE = arguments;
        return new Promise((function(uE, OE) {
          var pE = EE.apply(mE, XE);

          function lE(EE) {
            nu(pE, uE, OE, lE, UE, "next", EE)
          }

          function UE(EE) {
            nu(pE, uE, OE, lE, UE, "throw", EE)
          }
          lE(void 0)
        }))
      }
    }
    const Yu = new JX;
    var ku = class extends XX {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = uX
      }
      initialize() {
        var EE = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let mE = !1;
        const XE = () => {
          ! function(EE) {
            if ("complete" === document.readyState) EE();
            else {
              const mE = () => {
                "complete" === document.readyState && (EE(), document.removeEventListener("readystatechange", mE))
              };
              document.addEventListener("readystatechange", mE)
            }
          }(Vu((function*() {
            if (mE) return;
            const XE = EE.api.pushEvent,
              {
                faroNavigationId: uE
              } = yield function(EE) {
                let mE;
                const XE = new Promise((EE => {
                  mE = EE
                }));
                return new PerformanceObserver((XE => {
                  var uE;
                  const [OE] = XE.getEntries();
                  if (null == OE || rE(OE.name)) return;
                  const pE = OE.toJSON();
                  let lE = gu(null === pE || void 0 === pE ? void 0 : pE.serverTiming);
                  const UE = null !== (uE = Em("com.grafana.faro.lastNavigationId", dE)) && void 0 !== uE ? uE : gX,
                    DE = Cm(Cm({}, Fu(pE)), {}, {
                      faroNavigationId: Pm(),
                      faroPreviousNavigationId: UE
                    });
                  mm("com.grafana.faro.lastNavigationId", DE.faroNavigationId, dE), EE("faro.performance.navigation", DE, void 0, {
                    spanContext: lE,
                    timestampOverwriteMs: Wu(pE.startTime)
                  }), mE(DE)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), XE
              }(XE);
            mE || null == uE || function(EE, mE, XE, uE) {
              const OE = uE.trackResources;
              new PerformanceObserver((uE => {
                const pE = uE.getEntries(),
                  lE = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const UE of pE) {
                  if (rE(UE.name)) continue;
                  null === XE || void 0 === XE || XE.notify({
                    type: "resource"
                  });
                  const uE = UE.toJSON();
                  let pE = gu(null === uE || void 0 === uE ? void 0 : uE.serverTiming);
                  (null == OE && xu(uE, vu) || OE) && mE("faro.performance.resource", Cm(Cm({}, Nu(uE)), {}, {
                    faroNavigationId: EE,
                    faroResourceId: Pm()
                  }), void 0, {
                    spanContext: pE,
                    timestampOverwriteMs: Wu(uE.startTime, lE)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(uE, XE, Yu, EE.config)
          })))
        };
        this.cancelInitialization = () => {
          mE = !0, document.removeEventListener("prerenderingchange", XE)
        }, document.prerendering ? document.addEventListener("prerenderingchange", XE, {
          once: !0
        }) : XE()
      }
      destroy() {
        var EE;
        null === (EE = this.cancelInitialization) || void 0 === EE || EE.call(this), this.cancelInitialization = void 0
      }
    };
    const ru = "data-faro-user-action-name",
      Zu = ru.replace(/-name$/, "-timeout"),
      du = 1e3;

    function au(EE) {
      return `data-${(EE.startsWith("data-")?EE.slice(5):EE).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function tu(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nm;
      if (void 0 === EE) return mE;
      let uE = NaN;
      try {
        uE = "string" === typeof EE && "" === EE.trim() ? NaN : Number(EE)
      } catch (OE) {}
      return !Number.isFinite(uE) || uE <= 0 ? (XE(`initialActivityTimeout must be a finite number greater than zero; using ${mE} ms`), mE) : uE > 1e3 ? (XE(`initialActivityTimeout cannot exceed ${du} ms; clamping to the maximum`), du) : uE
    }

    function EO(EE, mE, XE) {
      return void 0 !== EE && window.clearTimeout(EE), window.setTimeout((() => {
        mE()
      }), XE)
    }

    function mO(EE) {
      return EE.type === oX
    }
    let XO, uO;

    function OO() {
      return XO || (XO = new JX), uO || (uO = new MutationObserver(((EE, mE) => {
        XO.notify({
          type: "dom-mutation"
        })
      })), uO.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), XO
    }
    const pO = "fetch",
      lO = "xhr";
    let UO, DO, qO, CO, IO = !1;

    function cO() {
      if (UO) return UO;

      function EE(EE) {
        UO.notify({
          type: PX,
          request: EE
        })
      }

      function mE(EE) {
        UO.notify({
          type: oX,
          request: EE
        })
      }
      return UO = new JX, IO || (! function(EE) {
        let {
          onRequestEnd: mE,
          onRequestStart: XE
        } = EE;
        qO || (qO = window.fetch);
        window.fetch = function() {
          var EE, uE;
          const OE = null !== (EE = ZE(arguments[0])) && void 0 !== EE ? EE : "",
            pE = rE(OE),
            lE = (null !== (uE = arguments[1]) && void 0 !== uE ? uE : {}).method,
            UE = Pm();
          return pE || XE({
            url: OE,
            method: lE,
            requestId: UE,
            apiType: pO
          }), qO.apply(this, arguments).then((EE => (pE || mE({
            url: OE,
            method: lE,
            requestId: UE,
            apiType: pO
          }), EE))).catch((EE => {
            throw pE || mE({
              url: OE,
              method: lE,
              requestId: UE,
              apiType: pO
            }), EE
          }))
        }
      }({
        onRequestStart: EE,
        onRequestEnd: mE
      }), function(EE) {
        let {
          onRequestStart: mE,
          onRequestEnd: XE
        } = EE;
        DO || (DO = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const EE = arguments[1],
            uE = rE(EE),
            OE = arguments[0],
            pE = Pm();
          this.addEventListener("loadstart", (function() {
            uE || mE({
              url: EE,
              method: OE,
              requestId: pE,
              apiType: lO
            })
          })), this.addEventListener("load", (function() {
            uE || XE({
              url: EE,
              method: OE,
              requestId: pE,
              apiType: lO
            })
          })), this.addEventListener("error", (function() {
            uE || XE({
              url: EE,
              method: OE,
              requestId: pE,
              apiType: lO
            })
          })), this.addEventListener("abort", (function() {
            uE || XE({
              url: EE,
              method: OE,
              requestId: pE,
              apiType: lO
            })
          })), DO.apply(this, arguments)
        }
      }({
        onRequestStart: EE,
        onRequestEnd: mE
      }), IO = !0), UO
    }
    let LO, MO = !1;
    let eO = function(EE) {
      return EE[EE.Started = 0] = "Started", EE[EE.Halted = 1] = "Halted", EE[EE.Cancelled = 2] = "Cancelled", EE[EE.Ended = 3] = "Ended", EE
    }({});
    var AO = class {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = EE, this.logDebug = mE, this.initialActivityTimeout = XE, this.http = cO(), this.dom = OO(), this.perf = (CO || (CO = new JX), MO || (LO = Yu.subscribe((EE => {
          "resource" === EE.type && CO.notify({
            type: "resource-entry"
          })
        })), MO = !0), CO), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new JX).merge(this.http, this.dom, this.perf).takeWhile((() => [eO.Started, eO.Halted].includes(this.userAction.getState()))).filter((EE => !!(this.userAction.getState() !== eO.Halted || mO(EE) && this.runningRequests.has(EE.request.requestId)))).subscribe((EE => {
          (function(EE) {
            return EE.type === PX
          })(EE) && this.runningRequests.set(EE.request.requestId, EE.request), mO(EE) && this.runningRequests.delete(EE.request.requestId), mO(EE) ? this.userAction.getState() === eO.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((EE => [eO.Ended, eO.Cancelled].includes(EE))).first().subscribe((() => this.cleanup())), this.startupTid = EO(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === eO.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === eO.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = EO(this.haltTid, (() => {
          this.userAction.getState() === eO.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var EE, mE;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (EE = this.allMonitorsSub) || void 0 === EE || EE.unsubscribe(), null === (mE = this.stateSub) || void 0 === mE || mE.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(EE) {
        void 0 !== EE && window.clearTimeout(EE)
      }
    };

    function PO(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm;
      var XE;
      const {
        api: uE,
        config: OE,
        internalLogger: pE
      } = EE, lE = tu(null === (XE = OE.userActionsInstrumentation) || void 0 === XE ? void 0 : XE.initialActivityTimeout, 100, mE);
      return {
        processUserEvent: function(EE) {
          var mE, XE;
          const pE = null !== (mE = null === (XE = OE.userActionsInstrumentation) || void 0 === XE ? void 0 : XE.dataAttributeName) && void 0 !== mE ? mE : ru,
            lE = EE.target;
          if (!(lE instanceof Element)) return;
          const UE = function(EE, mE) {
              let XE = EE;
              for (; XE;) {
                if (XE.hasAttribute(mE)) return XE;
                XE = XE.parentElement
              }
              return null
            }(lE, au(pE)),
            DE = function(EE, mE) {
              if (!EE) return;
              const XE = function(EE) {
                  return au(EE).slice(5).replace(/-(.)/g, ((EE, mE) => mE.toUpperCase()))
                }(mE),
                uE = EE.dataset;
              for (const OE in uE)
                if (OE === XE) return uE[OE]
            }(UE, pE);
          if (!UE || !DE) return;
          const qE = function(EE, mE) {
            const XE = EE.getAttribute(function(EE) {
              const mE = au(EE);
              return mE.endsWith("-name") ? `${mE.slice(0,-5)}-timeout` : `${mE}-timeout`
            }(mE));
            return null === XE ? void 0 : Number(XE)
          }(UE, pE);
          uE.startUserAction(DE, {}, {
            triggerName: EE.type,
            initialActivityTimeout: qE
          })
        },
        processUserActionStarted: function(EE, XE) {
          const uE = EE,
            OE = tu(XE, lE, mE);
          new AO(uE, pE.debug, OE).attach()
        }
      }
    }
    const oO = "user_action_start",
      JO = {
        Normal: "normal",
        Critical: "critical"
      };
    var TO = class {
        constructor() {
          this.buffer = []
        }
        addItem(EE) {
          this.buffer.push(EE)
        }
        flushBuffer(EE) {
          if (SE(EE))
            for (const mE of this.buffer) EE(mE);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      yO = class extends JX {
        constructor(EE) {
          let {
            name: mE,
            parentId: XE,
            trigger: uE,
            transports: OE,
            attributes: pE,
            trackUserActionsExcludeItem: lE,
            importance: UE = JO.Normal,
            pushEvent: DE
          } = EE;
          super(), this.name = mE, this.attributes = pE, this.id = Pm(), this.trigger = uE, this.parentId = null !== XE && void 0 !== XE ? XE : this.id, this.trackUserActionsExcludeItem = lE, this.importance = UE, this._pushEvent = DE, this._itemBuffer = new TO, this._transports = OE, this._state = 0, this._start()
        }
        addItem(EE) {
          return 0 === this._state && (this._itemBuffer.addItem(EE), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = cm(), this._startTimeMono = Lm())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((EE => {
            this._transports.execute(EE)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const EE = cm(),
            mE = Lm() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((EE => {
            if (function(EE, mE) {
                return (null === mE || void 0 === mE ? void 0 : mE(EE)) || "measurement" === EE.type && "web-vitals" === EE.payload.type
              }(EE, this.trackUserActionsExcludeItem)) return void this._transports.execute(EE);
            const mE = tm(tm({}, EE), {}, {
              payload: tm(tm({}, EE.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(mE)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", tm({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: EE.toString(),
            userActionDuration: mE.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, gm(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: EE => (EE.action = {
              id: this.id,
              name: this.name
            }, EE)
          })
        }
        getState() {
          return this._state
        }
      };
    const bO = new JX;

    function HO(EE, mE) {
      return !!EE && (0 === (null === EE || void 0 === EE ? void 0 : EE.getState()) && (EE.addItem(mE), !0))
    }
    var hO = class extends XX {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = uX
        }
        initialize() {
          const {
            processUserEvent: EE,
            processUserActionStarted: mE
          } = PO(eE, (EE => this.logWarn(EE)));
          this._processUserEvent = EE, this._processKeydown = mE => {
            [" ", "Enter"].includes(mE.key) && EE(mE)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = bO.subscribe((EE => {
            let {
              type: XE,
              userAction: uE,
              initialActivityTimeout: OE
            } = EE;
            "user_action_start" === XE && mE(uE, OE)
          }))
        }
        destroy() {
          var EE;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (EE = this._userActionSub) || void 0 === EE || EE.unsubscribe()
        }
      },
      jO = class extends XX {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = uX, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(EE) {
          const mE = {
            blockedURI: EE.blockedURI,
            columnNumber: EE.columnNumber,
            disposition: EE.disposition,
            documentURI: EE.documentURI,
            effectiveDirective: EE.effectiveDirective,
            lineNumber: EE.lineNumber,
            originalPolicy: EE.originalPolicy,
            referrer: EE.referrer,
            sample: EE.sample,
            sourceFile: EE.sourceFile,
            statusCode: EE.statusCode,
            violatedDirective: EE.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", gm(mE))
        }
      };
    var zO = class extends JX {
      constructor(EE, mE) {
        var XE, uE, OE, pE;
        super(), this._tracking = !1, this.eventsObservable = EE, this._options = {
          inactivityMs: null !== (XE = null === mE || void 0 === mE ? void 0 : mE.inactivityMs) && void 0 !== XE ? XE : 100,
          drainTimeoutMs: null !== (uE = null === mE || void 0 === mE ? void 0 : mE.drainTimeoutMs) && void 0 !== uE ? uE : 1e4,
          isOperationStart: null !== (OE = null === mE || void 0 === mE ? void 0 : mE.isOperationStart) && void 0 !== OE ? OE : () => {},
          isOperationEnd: null !== (pE = null === mE || void 0 === mE ? void 0 : mE.isOperationEnd) && void 0 !== pE ? pE : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((EE => {
          var mE;
          this._lastEventTime = Lm(), null === (mE = this._currentEvents) || void 0 === mE || mE.push(EE);
          const XE = this._options.isOperationStart(EE);
          var uE;
          XE && (null === (uE = this._activeOperations) || void 0 === uE || uE.set(XE, !0));
          const OE = this._options.isOperationEnd(EE);
          var pE;
          OE && (null === (pE = this._activeOperations) || void 0 === pE || pE.delete(OE));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Lm(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let EE;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), EE = this.hasActiveOperations() ? Lm() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: EE
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = QO(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = QO(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(EE) {
        EE && clearTimeout(EE)
      }
    };

    function QO(EE, mE, XE) {
      return EE && clearTimeout(EE), EE = setTimeout((() => {
        mE()
      }), XE)
    }
    let SO;
    const iO = new Set,
      sO = new Map;
    let RO, BO, fO, KO, gO, WO, xO, NO, FO = !1;
    var wO = class extends XX {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = uX
      }
      initialize() {
        const EE = cO(),
          mE = OO(),
          XE = function() {
            function EE(EE, mE) {
              const XE = null !== mE && void 0 !== mE ? mE : location.href;
              XE !== BO && (RO.notify({
                type: "url-change",
                from: BO,
                to: XE,
                trigger: EE
              }), BO = XE)
            }
            if (RO || (RO = new JX, BO = location.href), !FO)
              if ("navigation" in window && "NavigateEvent" in window) {
                xO = mE => {
                  try {
                    const XE = null === mE || void 0 === mE ? void 0 : mE.destination;
                    (null === XE || void 0 === XE ? void 0 : XE.sameDocument) && "string" === typeof XE.url && EE("navigate", XE.url)
                  } catch (XE) {}
                }, window.navigation.addEventListener("navigate", xO);
                const mE = window.NavigateEvent;
                mE && mE.prototype && "function" === typeof mE.prototype.intercept && (NO || (NO = mE.prototype.intercept), mE.prototype.intercept = function(mE) {
                  try {
                    const mE = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      XE = null === this || void 0 === this ? void 0 : this.destination;
                    mE && XE && !1 === XE.sameDocument && "string" === typeof XE.url && EE("navigate-intercept", XE.url)
                  } catch (XE) {}
                  return NO.call(this, mE)
                }), FO = !0
              } else fO || (fO = window.history.pushState), window.history.pushState = function() {
                for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
                const OE = fO.apply(window.history, XE);
                return EE("pushState"), OE
              }, KO || (KO = window.history.replaceState), window.history.replaceState = function() {
                for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
                const OE = KO.apply(window.history, XE);
                return EE("replaceState"), OE
              }, gO = () => EE("popstate"), WO = () => EE("hashchange"), window.addEventListener("popstate", gO), window.addEventListener("hashchange", WO), FO = !0;
            return RO
          }(),
          uE = (OE = ["pointerdown", "keydown"], SO || (SO = new JX), OE.forEach((EE => {
            if (!iO.has(EE)) {
              const mE = () => {
                SO.notify({
                  type: "interaction",
                  name: EE
                })
              };
              window.addEventListener(EE, mE), iO.add(EE), sO.set(EE, mE)
            }
          })), SO);
        var OE;
        const pE = new zO((new JX).merge(EE, mE, XE), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: EE => function(EE) {
            return EE.type === PX
          }(EE) ? EE.request.requestId : void 0,
          isOperationEnd: EE => function(EE) {
            return EE.type === oX
          }(EE) ? EE.request.requestId : void 0
        });
        pE.filter((EE => "tracking-ended" === EE.message)).subscribe((EE => {
          var mE, XE;
          if ((null === (mE = EE.events) || void 0 === mE ? void 0 : mE.some((EE => "url-change" === EE.type))) && (null === (XE = EE.events) || void 0 === XE ? void 0 : XE.some((EE => "dom-mutation" === EE.type)))) {
            var uE;
            const mE = null === (uE = EE.events) || void 0 === uE ? void 0 : uE.find((EE => "url-change" === EE.type));
            eE.api.pushEvent("faro.navigation", {
              fromUrl: null === mE || void 0 === mE ? void 0 : mE.from,
              toUrl: null === mE || void 0 === mE ? void 0 : mE.to,
              sameDocument: String(!0),
              duration: EE.duration
            })
          }
        })), uE.subscribe((() => {
          pE.startTracking()
        }))
      }
    };

    function GO() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const mE = [new hO, new KX, new fu, new OX, new WX, new wO];
      return !1 !== EE.enablePerformanceInstrumentation && mE.unshift(new ku), !1 !== EE.enableContentSecurityPolicyInstrumentation && mE.push(new jO), !1 !== EE.captureConsole && mE.push(new BX), mE
    }
    var vO = XE(10202);
    let nO, VO;

    function YO() {
      const EE = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return nO === EE && VO || (VO = new vO.UAParser(EE).getResult(), nO = EE), VO
    }
    const kO = () => {
        const {
          browser: EE,
          os: mE,
          ua: XE
        } = YO(), {
          name: uE,
          version: OE
        } = EE, {
          name: pE,
          version: lE
        } = mE, UE = navigator.language, DE = XE.includes("Mobi"), qE = function() {
          if (!uE || !OE) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== uE && void 0 !== uE ? uE : gX,
            version: null !== OE && void 0 !== OE ? OE : gX,
            os: `${null!==pE&&void 0!==pE?pE:gX} ${null!==lE&&void 0!==lE?lE:gX}`,
            userAgent: null !== XE && void 0 !== XE ? XE : gX,
            language: null !== UE && void 0 !== UE ? UE : gX,
            mobile: DE,
            brands: null !== qE && void 0 !== qE ? qE : gX,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      rO = () => {
        const {
          name: EE,
          version: mE
        } = YO().os;
        if (!EE && !mE) return {};
        const XE = {};
        return EE && (XE.name = EE), mE && (XE.version = mE), {
          os: XE
        }
      };

    function ZO(EE) {
      var mE, XE, uE;
      return {
        id: null !== (mE = null === (XE = eE.config) || void 0 === XE || null === (XE = XE.sessionTracking) || void 0 === XE || null === (uE = XE.generateSessionId) || void 0 === uE ? void 0 : uE.call(XE)) && void 0 !== mE ? mE : Pm(),
        attributes: EE
      }
    }
    const dO = () => ({
      sdk: {
        name: "faro-web",
        version: uX
      }
    });
    var aO = class extends mX {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let tO = function(EE) {
      return EE.EXCEPTION = "exception", EE.LOG = "log", EE.MEASUREMENT = "measurement", EE.TRACE = "trace", EE.EVENT = "event", EE
    }({});
    const Ep = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function mp(EE, mE) {
      var XE, uE;
      if (void 0 === mE) return EE;
      if (void 0 === EE) return {
        resourceSpans: mE
      };
      const OE = null === (XE = EE.resourceSpans) || void 0 === XE ? void 0 : XE[0];
      if (void 0 === OE) return EE;
      const pE = (null === OE || void 0 === OE ? void 0 : OE.scopeSpans) || [],
        lE = (null === mE || void 0 === mE || null === (uE = mE[0]) || void 0 === uE ? void 0 : uE.scopeSpans) || [];
      return tm(tm({}, EE), {}, {
        resourceSpans: [tm(tm({}, OE), {}, {
          scopeSpans: [...pE, ...lE]
        })]
      })
    }

    function Xp(EE) {
      let mE = {
        meta: {}
      };
      return void 0 !== EE[0] && (mE.meta = EE[0].meta), EE.forEach((EE => {
        switch (EE.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const XE = Ep[EE.type],
              uE = mE[XE];
            mE = tm(tm({}, mE), {}, {
              [XE]: void 0 === uE ? [EE.payload] : [...uE, EE.payload]
            });
            break
          }
          case "trace":
            mE = tm(tm({}, mE), {}, {
              traces: mp(mE.traces, EE.payload.resourceSpans)
            })
        }
      })), mE
    }
    var Op = class extends aO {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = EE, this.name = "@grafana/faro-web-sdk:transport-console", this.version = uX
      }
      send(EE) {
        var mE;
        return this.unpatchedConsole[null !== (mE = this.options.level) && void 0 !== mE ? mE : TX.DEBUG]("New event", Xp([EE]))
      }
    };
    const pp = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      lp = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Up = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Dp = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      qp = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Cp = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Ip(EE) {
      let {
        weekday: mE,
        day: XE,
        month: uE,
        year: OE,
        hour: pE,
        minute: lE,
        second: UE
      } = EE;
      if (OE < 1900 || XE < 1 || pE > 23 || lE > 59 || UE > 60) return;
      const DE = 60 === UE,
        qE = new Date(0);
      return qE.setUTCFullYear(OE, uE, XE), qE.setUTCHours(pE, lE, DE ? 59 : UE, 0), qE.getUTCDay() === mE && qE.getUTCDate() === XE && qE.getUTCMonth() === uE && qE.getUTCFullYear() === OE && qE.getUTCHours() === pE && qE.getUTCMinutes() === lE && qE.getUTCSeconds() === (DE ? 59 : UE) ? qE.getTime() + (DE ? 1e3 : 0) : void 0
    }
    var cp = class {
      constructor(EE) {
        this.options = EE, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var EE = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const mE = this.sequence++;
        let XE = !1;
        return {
          deliver: function() {
            var XE = Vu((function*(XE) {
              const uE = EE.options.getNow();
              let OE, pE = 0;
              for (;;) {
                var lE, UE, DE;
                const qE = EE.options.retry.maxAttempts - pE,
                  CE = yield EE.runAttempt((() => XE(qE, EE.unloading)), pE > 0);
                if (pE += CE.attemptsMade, "success" === CE.kind) return {
                  kind: "success",
                  attempts: pE,
                  elapsedTimeMs: EE.options.getNow() - uE
                };
                if (OE = CE.failure, "terminal" === CE.kind || EE.unloading) return {
                  kind: "terminal",
                  attempts: pE,
                  elapsedTimeMs: EE.options.getNow() - uE,
                  failure: OE
                };
                if (pE >= EE.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: pE,
                  elapsedTimeMs: EE.options.getNow() - uE,
                  failure: OE,
                  reason: "retries-exhausted"
                };
                if (null != CE.retryAfterMs && CE.retryAfterMs > EE.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: pE,
                  elapsedTimeMs: EE.options.getNow() - uE,
                  failure: OE,
                  reason: "retry-after-too-long"
                };
                const IE = Math.min(null !== (lE = CE.retryAfterMs) && void 0 !== lE ? lE : EE.options.retry.initialBackoffMs * Math.pow(EE.options.retry.backoffMultiplier, pE - 1), EE.options.retry.maxBackoffMs);
                if (null === (UE = (DE = EE.options).onRetry) || void 0 === UE || UE.call(DE, IE, pE + 1), yield EE.waitForTurn(mE, IE)) {
                  const mE = EE.options.retry.maxAttempts - pE,
                    OE = yield EE.runAttempt((() => XE(mE, !0)));
                  return pE += OE.attemptsMade, {
                    kind: "success" === OE.kind ? "success" : "terminal",
                    attempts: pE,
                    elapsedTimeMs: EE.options.getNow() - uE,
                    failure: "success" === OE.kind ? void 0 : OE.failure
                  }
                }
              }
            }));
            return function(EE) {
              return XE.apply(this, arguments)
            }
          }(),
          release: () => {
            XE || (XE = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const EE = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const mE of EE) mE.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((XE, uE) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const mE = () => {
                this.inProgress--, this.runNextAttempt()
              };
              EE().then((EE => {
                mE(), XE(EE)
              }), (EE => {
                mE(), uE(EE)
              }))
            },
            isRedelivery: mE
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const EE = this.options.getNow(),
            mE = this.attemptQueue.findIndex((mE => {
              let {
                isRedelivery: XE
              } = mE;
              return this.unloading || !XE || EE >= this.nextSendAt
            }));
          if (mE < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - EE)));
          const [XE] = this.attemptQueue.splice(mE, 1);
          XE.isRedelivery && !this.unloading && (this.nextSendAt = EE + 1), XE.run()
        }
      }
      waitForTurn(EE, mE) {
        const XE = Math.min(mE * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((mE => {
          this.waiting.push({
            sequence: EE,
            readyAt: this.options.getNow() + XE,
            resolve: mE
          }), this.waiting.sort(((EE, mE) => EE.readyAt === mE.readyAt ? EE.sequence - mE.sequence : EE.readyAt - mE.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const EE = this.waiting[0],
          mE = EE.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const mE = this.waiting.indexOf(EE);
          mE >= 0 && this.waiting.splice(mE, 1), EE.resolve(!1), this.scheduleNext()
        }), Math.max(0, mE - this.options.getNow()))
      }
    };

    function Lp(EE, mE) {
      if (null == EE) return {};
      var XE, uE, OE = function(EE, mE) {
        if (null == EE) return {};
        var XE = {};
        for (var uE in EE)
          if ({}.hasOwnProperty.call(EE, uE)) {
            if (mE.includes(uE)) continue;
            XE[uE] = EE[uE]
          } return XE
      }(EE, mE);
      if (Object.getOwnPropertySymbols) {
        var pE = Object.getOwnPropertySymbols(EE);
        for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.includes(XE) || {}.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
      }
      return OE
    }

    function Mp(EE) {
      const {
        size: mE,
        concurrency: XE
      } = EE, uE = [];
      let OE = 0;
      const pE = () => {
        if (OE < XE && uE.length) {
          const {
            producer: EE,
            resolve: mE,
            reject: XE
          } = uE.shift();
          OE++, EE().then((EE => {
            OE--, pE(), mE(EE)
          }), (EE => {
            OE--, pE(), XE(EE)
          }))
        }
      };
      return {
        add: EE => {
          if (uE.length + OE >= mE) throw new Error("Task buffer full");
          return new Promise(((mE, XE) => {
            uE.push({
              producer: EE,
              resolve: mE,
              reject: XE
            }), pE()
          }))
        }
      }
    }
    const ep = ["headers"],
      Ap = ["keepalive", "signal"],
      Pp = new Set([408, 425, 429, 500, 502, 503, 504]),
      op = new Set([429, 503]);
    let Jp = 0,
      Tp = 0;
    var yp = class extends Error {};
    var bp = class extends aO {
      constructor(EE) {
        var mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE;
        super(), this.options = EE, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = uX, this.pendingCustomSends = 0, this.getNow = null !== (mE = EE.getNow) && void 0 !== mE ? mE : Date.now, this.requestTimeoutMs = null !== (XE = EE.requestTimeoutMs) && void 0 !== XE ? XE : 1e4, this.compressionEnabled = null !== (uE = EE.requestCompression) && void 0 !== uE && uE && "undefined" !== typeof CompressionStream, EE.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new cp({
          bufferSize: null !== (OE = EE.bufferSize) && void 0 !== OE ? OE : 30,
          concurrency: null !== (pE = EE.concurrency) && void 0 !== pE ? pE : 5,
          retry: {
            maxAttempts: null !== (lE = null === (UE = EE.retry) || void 0 === UE ? void 0 : UE.maxAttempts) && void 0 !== lE ? lE : 3,
            initialBackoffMs: null !== (DE = null !== (qE = null === (CE = EE.retry) || void 0 === CE ? void 0 : CE.initialBackoffMs) && void 0 !== qE ? qE : EE.defaultRateLimitBackoffMs) && void 0 !== DE ? DE : 1e3,
            maxBackoffMs: null !== (IE = null === (cE = EE.retry) || void 0 === cE ? void 0 : cE.maxBackoffMs) && void 0 !== IE ? IE : 3e4,
            backoffMultiplier: null !== (LE = null === (ME = EE.retry) || void 0 === ME ? void 0 : ME.backoffMultiplier) && void 0 !== LE ? LE : 2
          },
          getNow: this.getNow,
          getRandom: null !== (eE = EE.getRandom) && void 0 !== eE ? eE : Math.random,
          onRetry: (EE, mE) => {
            this.logDebug(`Retrying failed request after ${EE}ms. Attempt ${mE}.`)
          }
        }), this.customPromiseBuffer = Mp({
          size: null !== (AE = EE.bufferSize) && void 0 !== AE ? AE : 30,
          concurrency: null !== (PE = EE.concurrency) && void 0 !== PE ? PE : 5
        }), this.defaultPromiseBuffer = {
          add: EE => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(EE);
            const mE = this.deliveryQueue.reserve();
            if (!mE) throw new Error("Task buffer full");
            return this.runBufferedTask(mE, EE)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (EE => {
          EE.persisted && this.deliveryQueue.resume()
        })))
      }
      send(EE) {
        var mE = this;
        return Vu((function*() {
          const XE = mE.promiseBuffer;
          if (XE !== mE.defaultPromiseBuffer || XE.add !== mE.defaultBufferAdd) {
            mE.pendingCustomSends++;
            try {
              yield XE.add((() => mE.deliver(EE)))
            } catch (uE) {
              mE.logError("Permanent delivery failure", {
                error: uE,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              mE.pendingCustomSends--
            }
          } else yield mE.deliver(EE)
        }))()
      }
      runBufferedTask(EE, mE) {
        return Vu((function*() {
          let XE;
          try {
            return yield EE.deliver(Vu((function*() {
              return XE = yield mE(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), XE
          } finally {
            EE.release()
          }
        }))()
      }
      deliver(EE) {
        var mE = this;
        return Vu((function*() {
          const XE = mE.deliveryQueue.reserve();
          if (XE) try {
            const uE = yield mE.prepareRequest(EE), OE = yield XE.deliver(((EE, XE) => mE.performAttempt(uE, EE, XE)));
            "terminal" === OE.kind && mE.logError("retries-exhausted" === OE.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Cm(Cm({}, OE.failure), {}, {
              reason: OE.reason,
              attempts: OE.attempts,
              elapsedTimeMs: OE.elapsedTimeMs
            }))
          } catch (uE) {
            mE.logError("Permanent delivery failure", {
              error: uE,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            XE.release()
          } else mE.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var EE;
        return [this.options.url].concat(null !== (EE = this.config.ignoreUrls) && void 0 !== EE ? EE : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(EE) {
        var mE = this;
        return Vu((function*() {
          var XE, uE;
          const OE = Xp(EE),
            pE = null === (XE = OE.meta.session) || void 0 === XE ? void 0 : XE.id,
            lE = JSON.stringify(OE),
            UE = null !== (uE = mE.options.requestOptions) && void 0 !== uE ? uE : {},
            {
              headers: DE = {}
            } = UE,
            qE = Lp(UE, ep),
            {
              keepalive: CE,
              signal: IE
            } = qE,
            cE = Lp(qE, Ap),
            LE = {};
          for (const [EE, mE] of Object.entries(DE)) LE[EE] = "function" === typeof mE ? yield mE(): mE;
          let ME = lE,
            eE = function(EE) {
              return "undefined" === typeof TextEncoder ? EE.length : (new TextEncoder).encode(EE).byteLength
            }(lE);
          const AE = {};
          return mE.compressionEnabled && (ME = yield mE.compress(lE), eE = ME.size, AE["Content-Encoding"] = "gzip"), {
            bodySize: eE,
            sessionId: pE,
            requestInit: Cm({
              method: "POST",
              headers: Cm(Cm(Cm(Cm(Cm({
                "Content-Type": "application/json"
              }, AE), LE), mE.options.apiKey ? {
                "x-api-key": mE.options.apiKey
              } : {}), pE ? {
                "x-faro-session-id": pE
              } : {}), {}, {
                "Idempotency-Key": Pm(20)
              }),
              body: ME
            }, cE)
          }
        }))()
      }
      performAttempt(EE, mE, XE) {
        var uE = this;
        return Vu((function*() {
          var OE;
          const pE = null === (OE = uE.options.requestOptions) || void 0 === OE ? void 0 : OE.signal;
          if (null === pE || void 0 === pE ? void 0 : pE.aborted) return {
            kind: "terminal",
            failure: {
              error: pE.reason
            },
            attemptsMade: 0
          };
          let lE = 0;
          try {
            var UE;
            const OE = yield uE.fetchWithKeepaliveFallback(EE.requestInit, EE.bodySize, !!XE || (null === (UE = uE.options.requestOptions) || void 0 === UE ? void 0 : UE.keepalive), mE, (() => lE++));
            if (uE.handleResponse(OE, EE.sessionId), OE.status >= 200 && OE.status < 300) return {
              kind: "success",
              attemptsMade: lE
            };
            const pE = {
              status: OE.status
            };
            return !Pp.has(OE.status) || XE ? {
              kind: "terminal",
              failure: pE,
              attemptsMade: lE
            } : {
              kind: "retry",
              failure: pE,
              attemptsMade: lE,
              retryAfterMs: op.has(OE.status) ? uE.getRetryAfterDelayMs(OE) : void 0
            }
          } catch (DE) {
            const EE = {
              error: DE
            };
            return (null === pE || void 0 === pE ? void 0 : pE.aborted) || !uE.isFetchNetworkError(DE) || XE ? {
              kind: "terminal",
              failure: EE,
              attemptsMade: lE
            } : {
              kind: "retry",
              failure: EE,
              attemptsMade: lE
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(EE, mE, XE, uE, OE) {
        var pE = this;
        return Vu((function*() {
          const lE = pE.getNow(),
            UE = pE.reserveKeepalive(mE, XE);
          try {
            return yield pE.fetchWithTimeout(Cm(Cm({}, EE), {}, {
              keepalive: UE.keepalive
            }), pE.requestTimeoutMs, OE)
          } catch (qE) {
            var DE;
            if (UE.keepalive && uE > 1 && pE.isFetchNetworkError(qE) && !(qE instanceof yp) && !(null === (DE = pE.options.requestOptions) || void 0 === DE || null === (DE = DE.signal) || void 0 === DE ? void 0 : DE.aborted)) {
              pE.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const mE = pE.requestTimeoutMs - (pE.getNow() - lE);
              return pE.fetchWithTimeout(Cm(Cm({}, EE), {}, {
                keepalive: !1
              }), mE, OE)
            }
            throw qE
          } finally {
            UE.release()
          }
        }))()
      }
      fetchWithTimeout(EE, mE, XE) {
        var uE = this;
        return Vu((function*() {
          var OE;
          const pE = null === (OE = uE.options.requestOptions) || void 0 === OE ? void 0 : OE.signal;
          if (uE.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return XE(), fetch(uE.options.url, Cm(Cm({}, EE), {}, {
            signal: pE
          }));
          if (mE <= 0) throw new yp("Request timed out");
          const lE = new AbortController,
            UE = () => lE.abort(null === pE || void 0 === pE ? void 0 : pE.reason);
          null === pE || void 0 === pE || pE.addEventListener("abort", UE, {
            once: !0
          });
          let DE = !1;
          const qE = setTimeout((() => {
            DE = !0, lE.abort()
          }), mE);
          try {
            return XE(), yield fetch(uE.options.url, Cm(Cm({}, EE), {}, {
              signal: lE.signal
            }))
          } catch (CE) {
            if (DE && !(null === pE || void 0 === pE ? void 0 : pE.aborted)) throw new yp("Request timed out");
            throw CE
          } finally {
            clearTimeout(qE), null === pE || void 0 === pE || pE.removeEventListener("abort", UE)
          }
        }))()
      }
      getRetryAfterDelayMs(EE) {
        const mE = EE.headers.get("Retry-After");
        if (!mE) return;
        if (/^\d+$/.test(mE)) {
          const EE = 1e3 * Number(mE);
          return Number.isFinite(EE) ? EE : Number.POSITIVE_INFINITY
        }
        const XE = this.getNow(),
          uE = function(EE, mE) {
            const XE = pp.exec(EE);
            if (XE) {
              const [, EE, mE, uE, OE, pE, lE, UE] = XE;
              return Ip({
                weekday: Dp.indexOf(EE),
                day: Number(mE),
                month: Cp.indexOf(uE),
                year: Number(OE),
                hour: Number(pE),
                minute: Number(lE),
                second: Number(UE)
              })
            }
            const uE = lp.exec(EE);
            if (uE) {
              const [, EE, XE, lE, UE, DE, qE, CE] = uE, IE = new Date(mE);
              if (Number.isNaN(IE.getTime())) return;
              const cE = IE.getUTCFullYear();
              let LE = 100 * Math.floor(cE / 100) + Number(UE);
              LE < cE && (LE += 100);
              const ME = Cp.indexOf(lE),
                eE = {
                  month: ME,
                  day: Number(XE),
                  hour: Number(DE),
                  minute: Number(qE),
                  second: Number(CE),
                  millisecond: 0
                },
                AE = {
                  month: IE.getUTCMonth(),
                  day: IE.getUTCDate(),
                  hour: IE.getUTCHours(),
                  minute: IE.getUTCMinutes(),
                  second: IE.getUTCSeconds(),
                  millisecond: IE.getUTCMilliseconds()
                };
              return (LE > cE + 50 || LE === cE + 50 && (pE = AE, ((OE = eE).month - pE.month || OE.day - pE.day || OE.hour - pE.hour || OE.minute - pE.minute || OE.second - pE.second || OE.millisecond - pE.millisecond) > 0)) && (LE -= 100), Ip({
                weekday: qp.indexOf(EE),
                day: Number(XE),
                month: ME,
                year: LE,
                hour: Number(DE),
                minute: Number(qE),
                second: Number(CE)
              })
            }
            var OE, pE;
            const lE = Up.exec(EE);
            if (!lE) return;
            const [, UE, DE, qE, CE, IE, cE, LE, ME] = lE;
            return Ip({
              weekday: Dp.indexOf(UE),
              day: Number(null !== qE && void 0 !== qE ? qE : CE),
              month: Cp.indexOf(DE),
              year: Number(ME),
              hour: Number(IE),
              minute: Number(cE),
              second: Number(LE)
            })
          }(mE, XE);
        return null == uE ? void 0 : Math.max(0, uE - XE)
      }
      reserveKeepalive(EE, mE) {
        if (!1 === mE || EE > 6e4 || Jp + EE > 6e4 || Tp >= 9) return {
          keepalive: !1,
          release: nm
        };
        Jp += EE, Tp++;
        let XE = !1;
        return {
          keepalive: !0,
          release: () => {
            XE || (XE = !0, Jp -= EE, Tp--)
          }
        }
      }
      handleResponse(EE, mE) {
        202 === EE.status && "invalid" === EE.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), mE), EE.text().catch(nm)
      }
      isFetchNetworkError(EE) {
        return EE instanceof TypeError || EE instanceof yp || EE instanceof DOMException && "AbortError" === EE.name
      }
      compress(EE) {
        return Vu((function*() {
          const mE = [],
            XE = new ReadableStream({
              start(mE) {
                mE.enqueue((new TextEncoder).encode(EE)), mE.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: EE,
              value: uE
            } = yield XE.read();
            if (EE) return new Blob(mE);
            mE.push(uE)
          }
        }))()
      }
      extendFaroSession(EE, mE, XE) {
        var uE, OE;
        const pE = EE.sessionTracking;
        if (!(null === pE || void 0 === pE ? void 0 : pE.enabled)) return void mE("Session expired.");
        const {
          fetchUserSession: lE,
          storeUserSession: UE
        } = Gm(pE), DE = null === (uE = this.metas.value.session) || void 0 === uE ? void 0 : uE.id, qE = null === (OE = lE()) || void 0 === OE ? void 0 : OE.sessionId;
        XE && XE === DE && XE === qE ? (im({
          fetchUserSession: lE,
          storeUserSession: UE
        })({
          forceSessionExtend: !0
        }), mE("Session expired; created new session.")) : mE("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Hp = () => {
      const EE = window.k6;
      return {
        k6: Cm({
          isK6Browser: !0
        }, (null === EE || void 0 === EE ? void 0 : EE.testRunId) && {
          testRunId: null === EE || void 0 === EE ? void 0 : EE.testRunId
        })
      }
    };
    let hp, jp;

    function zp() {
      let {
        generatePageId: EE,
        initialPageMeta: mE
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const XE = location.href;
        return SE(EE) && hp !== XE && (hp = XE, jp = EE(location)), {
          page: Cm(Cm({
            url: XE
          }, jp ? {
            id: jp
          } : {}), mE)
        }
      }
    }

    function Qp() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EX,
        mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const XE = Ym;
      return mE > 0 && (XE.error = mE >= 1 ? function() {
        for (var mE = arguments.length, uE = new Array(mE), OE = 0; OE < mE; OE++) uE[OE] = arguments[OE];
        EE.error(`${XE.prefix}\n`, ...uE)
      } : nm, XE.warn = mE >= 2 ? function() {
        for (var mE = arguments.length, uE = new Array(mE), OE = 0; OE < mE; OE++) uE[OE] = arguments[OE];
        EE.warn(`${XE.prefix}\n`, ...uE)
      } : nm, XE.info = mE >= 3 ? function() {
        for (var mE = arguments.length, uE = new Array(mE), OE = 0; OE < mE; OE++) uE[OE] = arguments[OE];
        EE.info(`${XE.prefix}\n`, ...uE)
      } : nm, XE.debug = mE >= 4 ? function() {
        for (var mE = arguments.length, uE = new Array(mE), OE = 0; OE < mE; OE++) uE[OE] = arguments[OE];
        EE.debug(`${XE.prefix}\n`, ...uE)
      } : nm), XE
    }
    const Sp = "faro",
      ip = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      sp = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Rp(EE) {
      var mE, XE, OE, pE, lE, UE;
      const DE = [],
        CE = Qp(EE.unpatchedConsole, EE.internalLoggerLevel);
      EE.transports ? ((EE.url || EE.apiKey) && CE.error('if "transports" is defined, "url" and "apiKey" should not be defined'), DE.push(...EE.transports)) : EE.url ? DE.push(new bp({
        url: EE.url,
        apiKey: EE.apiKey,
        requestCompression: EE.requestCompression
      })) : CE.error('either "url" or "transports" must be defined');
      const {
        dedupe: IE = !0,
        eventDomain: cE = uE,
        globalObjectKey: LE = Sp,
        instrumentations: ME = GO(),
        internalLoggerLevel: eE = km,
        isolate: AE = !1,
        logArgsSerializer: PE = RX,
        metas: oE = fp(EE),
        paused: JE = !1,
        preventGlobalExposure: TE = !1,
        unpatchedConsole: yE = EX,
        url: bE,
        experimental: HE
      } = EE, hE = Lp(EE, sp), jE = null !== (mE = null === HE || void 0 === HE ? void 0 : HE.trackNavigation) && void 0 !== mE && mE, zE = {
        dataAttributeName: au(null !== (XE = null === (OE = EE.userActionsInstrumentation) || void 0 === OE ? void 0 : OE.dataAttributeName) && void 0 !== XE ? XE : ru),
        excludeItem: null === (pE = EE.userActionsInstrumentation) || void 0 === pE ? void 0 : pE.excludeItem,
        initialActivityTimeout: tu(null === (lE = EE.userActionsInstrumentation) || void 0 === lE ? void 0 : lE.initialActivityTimeout, 100, (EE => CE.warn(EE)))
      };
      return Cm(Cm({}, hE), {}, {
        batching: Cm(Cm({}, ip), EE.batching),
        dedupe: IE,
        globalObjectKey: LE,
        instrumentations: Bp(ME, EE),
        internalLoggerLevel: eE,
        isolate: AE,
        logArgsSerializer: PE,
        metas: oE,
        parseStacktrace: AX,
        paused: JE,
        preventGlobalExposure: TE,
        transports: DE,
        unpatchedConsole: yE,
        eventDomain: cE,
        ignoreUrls: [...null !== (UE = EE.ignoreUrls) && void 0 !== UE ? UE : [], ...bE ? [bE] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Cm(Cm(Cm({}, qE), EE.sessionTracking), Kp({
          trackGeolocation: EE.trackGeolocation,
          sessionTracking: EE.sessionTracking
        })),
        userActionsInstrumentation: zE,
        experimental: {
          trackNavigation: jE
        }
      })
    }

    function Bp(EE, mE) {
      let {
        experimental: XE
      } = mE;
      var uE;
      const OE = null !== (uE = null === XE || void 0 === XE ? void 0 : XE.trackNavigation) && void 0 !== uE && uE;
      return EE.filter((EE => !("@grafana/faro-web-sdk:instrumentation-navigation" === EE.name && !OE)))
    }

    function fp(EE) {
      var mE, XE, uE;
      const {
        page: OE,
        generatePageId: pE
      } = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.pageTracking) && void 0 !== mE ? mE : {}, lE = [kO, rO, zp({
        generatePageId: pE,
        initialPageMeta: OE
      }), ...null !== (XE = EE.metas) && void 0 !== XE ? XE : [], dO];
      return QE(null === (uE = window) || void 0 === uE ? void 0 : uE.k6) ? [...lE, Hp] : lE
    }

    function Kp(EE) {
      let {
        trackGeolocation: mE,
        sessionTracking: XE
      } = EE;
      var uE;
      const OE = {};
      return jE(mE) && (OE.geoLocationTrackingEnabled = mE), YE(OE) ? {} : {
        session: Cm(Cm({}, null !== (uE = null === XE || void 0 === XE ? void 0 : XE.session) && void 0 !== uE ? uE : {}), {}, {
          overrides: OE
        })
      }
    }
    const gp = new WeakSet;

    function Wp(EE) {
      return gp.add(EE), EE
    }

    function xp(EE, mE) {
      if (EE.capture) return Wp(EE.capture(mE));
      const XE = Wp(EE.value);
      return null === mE || void 0 === mE || mE(), XE
    }

    function Np(EE) {
      const mE = `__faroBundleId_${EE}`,
        XE = null === CE || void 0 === CE ? void 0 : CE[mE];
      if ("string" === typeof XE && "" !== XE) return XE;
      const uE = "undefined" !== typeof window ? window[mE] : void 0;
      return "string" === typeof uE && "" !== uE ? uE : void 0
    }

    function Fp(EE) {
      var mE, XE;
      const uE = EE.config.app.name,
        OE = uE ? function(EE) {
          return null === CE || void 0 === CE ? void 0 : CE[`__faroGitHash_${EE}`]
        }(uE) : void 0,
        pE = {
          sdk: {
            version: uX,
            name: "faro"
          },
          app: tm({
            bundleId: uE && Np(uE)
          }, void 0 !== OE ? {
            gitHash: OE
          } : {})
        },
        lE = null === (mE = EE.config.sessionTracking) || void 0 === mE ? void 0 : mE.session;
      lE && EE.api.setSession(lE), EE.config.app && (pE.app = tm(tm({}, EE.config.app), pE.app)), EE.config.user && (pE.user = EE.config.user), EE.config.view && (pE.view = EE.config.view), EE.metas.add(pE, ...null !== (XE = EE.config.metas) && void 0 !== XE ? XE : [])
    }
    var wp = class {
      constructor(EE, mE) {
        var XE, uE;
        this.signalBuffer = [], this.itemLimit = null !== (XE = null === mE || void 0 === mE ? void 0 : mE.itemLimit) && void 0 !== XE ? XE : 50, this.sendTimeout = null !== (uE = null === mE || void 0 === mE ? void 0 : mE.sendTimeout) && void 0 !== uE ? uE : 250, this.paused = (null === mE || void 0 === mE ? void 0 : mE.paused) || !1, this.sendFn = EE, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(EE) {
        this.paused || (this.signalBuffer.push(EE), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(EE) {
        const mE = new Map;
        return EE.forEach((EE => {
          const XE = JSON.stringify(EE.meta);
          let uE = mE.get(XE);
          uE = void 0 === uE ? [EE] : [...uE, EE], mE.set(XE, uE)
        })), Array.from(mE.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const EE = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(EE).forEach(this.sendFn)
        } catch (mE) {
          throw this.signalBuffer = [...EE, ...this.signalBuffer], this.trimBufferToLimit(), mE
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Gp(EE, mE, XE, uE) {
      var OE;
      mE.debug("Initializing transports");
      const pE = [];
      let lE = [];
      const UE = EE => {
        let mE = EE;
        for (const uE of lE) {
          const EE = mE.map(uE).filter(Boolean);
          if (0 === EE.length) return [];
          mE = vp(EE, XE)
        }
        return mE
      };
      let DE;
      (null === (OE = XE.batching) || void 0 === OE ? void 0 : OE.enabled) && (DE = new wp((EE => {
        const XE = UE(EE);
        if (0 !== XE.length)
          for (const uE of pE) mE.debug(`Transporting item using ${uE.name}\n`, XE), uE.isBatched() && uE.send(XE)
      }), {
        sendTimeout: XE.batching.sendTimeout,
        itemLimit: XE.batching.itemLimit,
        paused: XE.paused
      }));
      return {
        add: function() {
          mE.debug("Adding transports");
          for (var OE = arguments.length, lE = new Array(OE), UE = 0; UE < OE; UE++) lE[UE] = arguments[UE];
          lE.forEach((OE => {
            mE.debug(`Adding "${OE.name}" transport`), pE.some((EE => EE === OE)) ? mE.warn(`Transport ${OE.name} is already added`) : (OE.unpatchedConsole = EE, OE.internalLogger = mE, OE.config = XE, OE.metas = uE, pE.push(OE))
          }))
        },
        addBeforeSendHooks: function() {
          mE.debug("Adding beforeSendHooks\n", lE);
          for (var EE = arguments.length, XE = new Array(EE), uE = 0; uE < EE; uE++) XE[uE] = arguments[uE];
          XE.forEach((EE => {
            EE && lE.push(EE)
          }))
        },
        getBeforeSendHooks: () => [...lE],
        execute: EE => {
          var OE;
          if (!XE.paused && Fm(uE).shouldCapture()) {
            if (IE = EE.meta, !gp.has(IE)) {
              var lE, qE, CE;
              const mE = null === (lE = uE.value.session) || void 0 === lE ? void 0 : lE.id,
                OE = xp(uE);
              if (XE.paused) return;
              const pE = tm({}, EE.meta);
              (null === (qE = pE.session) || void 0 === qE ? void 0 : qE.id) === mE && (null === (CE = OE.session) || void 0 === CE ? void 0 : CE.id) !== mE && (void 0 === OE.session ? delete pE.session : pE.session = OE.session), EE = tm(tm({}, EE), {}, {
                meta: Wp(pE)
              })
            }
            var IE;
            (null === (OE = XE.batching) || void 0 === OE ? void 0 : OE.enabled) && (null === DE || void 0 === DE || DE.addItem(EE)), (EE => {
              var uE;
              if ((null === (uE = XE.batching) || void 0 === uE ? void 0 : uE.enabled) && pE.every((EE => EE.isBatched()))) return;
              const [OE] = UE([EE]);
              if (void 0 !== OE)
                for (const UE of pE) {
                  var lE;
                  mE.debug(`Transporting item using ${UE.name}\n`, OE), UE.isBatched() ? (null === (lE = XE.batching) || void 0 === lE ? void 0 : lE.enabled) || UE.send([OE]) : UE.send(OE)
                }
            })(EE)
          }
        },
        isPaused: () => XE.paused,
        pause: () => {
          mE.debug("Pausing transports"), null === DE || void 0 === DE || DE.pause(), XE.paused = !0
        },
        remove: function() {
          mE.debug("Removing transports");
          for (var EE = arguments.length, XE = new Array(EE), uE = 0; uE < EE; uE++) XE[uE] = arguments[uE];
          XE.forEach((EE => {
            mE.debug(`Removing "${EE.name}" transport`);
            const XE = pE.indexOf(EE); - 1 !== XE ? pE.splice(XE, 1) : mE.warn(`Transport "${EE.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var EE = arguments.length, XE = new Array(EE), uE = 0; uE < EE; uE++) XE[uE] = arguments[uE];
          mE.debug("Removing beforeSendHooks"), lE = lE.filter((EE => !XE.includes(EE)))
        },
        get transports() {
          return [...pE]
        },
        unpause: () => {
          mE.debug("Unpausing transports"), null === DE || void 0 === DE || DE.start(), XE.paused = !1
        }
      }
    }

    function vp(EE, mE) {
      if (mE.preserveOriginalError)
        for (const XE of EE) "exception" === XE.type && delete XE.payload.originalError;
      return EE
    }
    let np = EX;

    function Vp(EE) {
      var mE;
      return np = null !== (mE = EE.unpatchedConsole) && void 0 !== mE ? mE : np, np
    }
    let Yp, kp = Ym;

    function rp(EE, mE) {
      return kp = Qp(EE, mE.internalLoggerLevel), kp
    }

    function Zp(EE) {
      let {
        internalLogger: mE,
        config: XE,
        metas: uE,
        transports: OE,
        tracesApi: pE,
        userActionsApi: lE
      } = EE;
      var UE;
      mE.debug("Initializing exceptions API");
      let DE = null;
      Yp = null !== (UE = XE.parseStacktrace) && void 0 !== UE ? UE : Yp;
      const qE = EE => {
          mE.debug("Changing stacktrace parser"), Yp = null !== EE && void 0 !== EE ? EE : Yp
        },
        {
          ignoreErrors: CE = [],
          preserveOriginalError: IE
        } = XE;
      return qE(XE.parseStacktrace), {
        changeStacktraceParser: qE,
        getStacktraceParser: () => Yp,
        pushError: function(EE) {
          let {
            skipDedupe: UE,
            stackFrames: qE,
            type: cE,
            context: LE,
            spanContext: ME,
            timestampOverwriteMs: eE,
            originalError: AE,
            fingerprint: PE,
            fatal: oE
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(EE, mE) {
              const {
                message: XE,
                name: uE,
                stack: OE
              } = mE;
              return pE = EE, lE = XE + " " + uE + " " + OE, pE.some((EE => bE(EE) ? lE.includes(EE) : !!lE.match(EE)));
              var pE, lE
            }(CE, null !== AE && void 0 !== AE ? AE : EE)) try {
            var JE, TE;
            if (!Fm(uE).shouldCapture()) return;
            const CE = gm(tm(tm({}, function(EE) {
                let mE = EE.cause;
                WE(mE) ? mE = EE.cause.toString() : null !== mE && (QE(EE.cause) || iE(EE.cause)) ? mE = Km(EE.cause) : null != mE && (mE = EE.cause.toString());
                return null == mE ? {} : {
                  cause: mE
                }
              }(null !== AE && void 0 !== AE ? AE : EE)), null !== LE && void 0 !== LE ? LE : {})),
              bE = tm(tm(tm(tm({
                type: cE || EE.name || "Error",
                value: EE.message,
                timestamp: eE ? em(eE) : Mm(),
                trace: ME ? {
                  trace_id: ME.traceId,
                  span_id: ME.spanId
                } : pE.getTraceContext()
              }, YE(CE) ? {} : {
                context: CE
              }), IE ? {
                originalError: AE
              } : {}), PE ? {
                fingerprint: PE
              } : {}), void 0 !== oE ? {
                fatal: oE
              } : {});
            qE = null !== (JE = qE) && void 0 !== JE ? JE : EE.stack ? null === Yp || void 0 === Yp ? void 0 : Yp(EE).frames : void 0, (null === qE || void 0 === qE ? void 0 : qE.length) && (bE.stacktrace = {
              frames: qE
            });
            const HE = {
              type: bE.type,
              value: bE.value,
              stacktrace: bE.stacktrace,
              context: bE.context,
              fingerprint: bE.fingerprint,
              fatal: null !== (TE = bE.fatal) && void 0 !== TE && TE
            };
            if (!UE && XE.dedupe && !yE(DE) && om(HE, DE)) return void mE.debug("Skipping error push because it is the same as the last one\n", bE);
            const hE = DE,
              jE = xp(uE);
            if (DE !== hE && !UE && XE.dedupe && om(HE, DE)) return;
            DE = HE;
            const zE = {
              meta: jE,
              payload: bE,
              type: "exception"
            };
            mE.debug("Pushing exception\n", zE), HO(lE.getActiveUserAction(), zE) || OE.execute(zE)
          } catch (HE) {
            mE.error("Error pushing event", HE)
          }
        }
      }
    }

    function dp(EE, mE, XE, uE, OE) {
      mE.debug("Initializing API");
      let pE = null;
      const lE = function(EE) {
          let {
            transports: mE,
            internalLogger: XE,
            config: uE,
            pushEvent: OE
          } = EE;
          var pE;
          const lE = null === (pE = uE.userActionsInstrumentation) || void 0 === pE ? void 0 : pE.excludeItem;
          let UE;
          const DE = () => UE;
          return {
            startUserAction: (EE, uE, pE) => {
              if (void 0 === DE()) {
                const XE = new yO({
                  name: EE,
                  transports: mE,
                  attributes: uE,
                  trigger: (null === pE || void 0 === pE ? void 0 : pE.triggerName) || "faroApiCall",
                  importance: (null === pE || void 0 === pE ? void 0 : pE.importance) || JO.Normal,
                  trackUserActionsExcludeItem: lE,
                  pushEvent: OE
                });
                return XE.filter((EE => [3, 2].includes(EE))).first().subscribe((() => {
                  UE = void 0
                })), bO.notify({
                  type: oO,
                  userAction: XE,
                  initialActivityTimeout: null === pE || void 0 === pE ? void 0 : pE.initialActivityTimeout
                }), UE = XE, UE
              }
              XE.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: DE
          }
        }({
          transports: OE,
          config: XE,
          internalLogger: mE,
          pushEvent: (EE, XE, uE, OE) => {
            pE ? pE(EE, XE, uE, OE) : mE.warn("pushEventImpl is not initialized. Event dropped:", {
              name: EE,
              attributes: XE,
              domain: uE,
              options: OE
            })
          }
        }),
        UE = function(EE, mE, XE, uE, OE) {
          let pE;
          return mE.debug("Initializing traces API"), {
            getOTEL: () => pE,
            getTraceContext: () => {
              const EE = null === pE || void 0 === pE ? void 0 : pE.trace.getSpanContext(pE.context.active());
              return EE ? {
                trace_id: EE.traceId,
                span_id: EE.spanId
              } : void 0
            },
            initOTEL: (EE, XE) => {
              mE.debug("Initializing OpenTelemetry"), pE = {
                trace: EE,
                context: XE
              }
            },
            isOTELInitialized: () => !!pE,
            pushTraces: EE => {
              try {
                if (!Fm(uE).shouldCapture()) return;
                const XE = {
                  type: "trace",
                  payload: EE,
                  meta: xp(uE)
                };
                mE.debug("Pushing trace\n", XE), OE.execute(XE)
              } catch (XE) {
                mE.error("Error pushing trace\n", XE)
              }
            }
          }
        }(0, mE, 0, uE, OE),
        DE = {
          unpatchedConsole: EE,
          internalLogger: mE,
          userActionsApi: lE,
          config: XE,
          metas: uE,
          transports: OE,
          tracesApi: UE
        },
        qE = function(EE) {
          let {
            internalLogger: mE,
            config: XE,
            metas: uE,
            transports: OE,
            tracesApi: pE,
            userActionsApi: lE
          } = EE, UE = null;
          return {
            pushEvent: function(EE, DE, qE) {
              let {
                skipDedupe: CE,
                spanContext: IE,
                timestampOverwriteMs: cE,
                customPayloadTransformer: LE = EE => EE
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Fm(uE).shouldCapture()) return;
                const ME = gm(DE),
                  eE = LE({
                    name: EE,
                    domain: null !== qE && void 0 !== qE ? qE : XE.eventDomain,
                    attributes: YE(ME) ? void 0 : ME,
                    timestamp: cE ? em(cE) : Mm(),
                    trace: IE ? {
                      trace_id: IE.traceId,
                      span_id: IE.spanId
                    } : pE.getTraceContext()
                  }),
                  AE = {
                    name: eE.name,
                    attributes: eE.attributes,
                    domain: eE.domain
                  };
                if (!CE && XE.dedupe && !yE(UE) && om(AE, UE)) return void mE.debug("Skipping event push because it is the same as the last one\n", eE);
                const PE = UE,
                  oE = xp(uE);
                if (UE !== PE && !CE && XE.dedupe && om(AE, UE)) return;
                UE = AE;
                const JE = {
                  meta: oE,
                  payload: eE,
                  type: "event"
                };
                mE.debug("Pushing event\n", JE), HO(lE.getActiveUserAction(), JE) || OE.execute(JE)
              } catch (ME) {
                mE.error("Error pushing event", ME)
              }
            }
          }
        }(DE);
      return pE = qE.pushEvent, tm(tm(tm(tm(tm(tm(tm({}, UE), Zp(DE)), function(EE) {
        let mE, XE, uE, OE, {
          internalLogger: pE,
          metas: lE
        } = EE;
        pE.debug("Initializing meta API");
        const UE = EE => {
            XE && lE.remove(XE), XE = {
              user: EE
            }, lE.add(XE)
          },
          DE = (EE, XE) => {
            var uE;
            const OE = null === XE || void 0 === XE ? void 0 : XE.overrides,
              pE = OE ? {
                overrides: tm(tm({}, null === mE || void 0 === mE || null === (uE = mE.session) || void 0 === uE ? void 0 : uE.overrides), OE)
              } : {};
            mE && lE.remove(mE), mE = {
              session: tm(tm({}, YE(EE) ? void 0 : EE), pE)
            }, lE.add(mE)
          },
          qE = (EE, mE) => {
            Fm(lE).notifySessionUpdate({
              type: "replace",
              session: EE,
              overrides: null === mE || void 0 === mE ? void 0 : mE.overrides
            }), DE(EE, mE)
          },
          CE = () => lE.value.session,
          IE = () => lE.value.page;
        return {
          setUser: UE,
          resetUser: UE,
          setSession: qE,
          resetSession: qE,
          getSession: CE,
          setView: (EE, mE) => {
            var XE;
            if ((null === mE || void 0 === mE ? void 0 : mE.overrides) && (Fm(lE).notifySessionUpdate({
                type: "overrides",
                overrides: mE.overrides
              }), DE(CE(), {
                overrides: mE.overrides
              })), (null === uE || void 0 === uE || null === (XE = uE.view) || void 0 === XE ? void 0 : XE.name) === (null === EE || void 0 === EE ? void 0 : EE.name)) return;
            const OE = uE;
            uE = {
              view: EE
            }, lE.add(uE), OE && lE.remove(OE)
          },
          getView: () => lE.value.view,
          setPage: EE => {
            var mE;
            const XE = bE(EE) ? tm(tm({}, null !== (mE = null === OE || void 0 === OE ? void 0 : OE.page) && void 0 !== mE ? mE : IE()), {}, {
              id: EE
            }) : EE;
            OE && lE.remove(OE), OE = {
              page: XE
            }, lE.add(OE)
          },
          getPage: IE
        }
      }(DE)), function(EE) {
        let {
          internalLogger: mE,
          config: XE,
          metas: uE,
          transports: OE,
          tracesApi: pE,
          userActionsApi: lE
        } = EE;
        var UE;
        mE.debug("Initializing logs API");
        let DE = null;
        const qE = null !== (UE = XE.logArgsSerializer) && void 0 !== UE ? UE : RX;
        return {
          pushLog: function(EE) {
            let {
              context: UE,
              level: CE,
              skipDedupe: IE,
              spanContext: cE,
              timestampOverwriteMs: LE
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Fm(uE).shouldCapture()) return;
              const ME = gm(UE),
                eE = {
                  message: qE(EE),
                  level: null !== CE && void 0 !== CE ? CE : "log",
                  context: YE(ME) ? void 0 : ME,
                  timestamp: LE ? em(LE) : Mm(),
                  trace: cE ? {
                    trace_id: cE.traceId,
                    span_id: cE.spanId
                  } : pE.getTraceContext()
                },
                AE = {
                  message: eE.message,
                  level: eE.level,
                  context: eE.context
                };
              if (!IE && XE.dedupe && !yE(DE) && om(AE, DE)) return void mE.debug("Skipping log push because it is the same as the last one\n", eE);
              const PE = DE,
                oE = xp(uE);
              if (DE !== PE && !IE && XE.dedupe && om(AE, DE)) return;
              DE = AE;
              const JE = {
                type: "log",
                payload: eE,
                meta: oE
              };
              mE.debug("Pushing log\n", JE), HO(lE.getActiveUserAction(), JE) || OE.execute(JE)
            } catch (ME) {
              mE.error("Error pushing log\n", ME)
            }
          }
        }
      }(DE)), function(EE) {
        let {
          internalLogger: mE,
          config: XE,
          metas: uE,
          transports: OE,
          tracesApi: pE,
          userActionsApi: lE
        } = EE;
        mE.debug("Initializing measurements API");
        let UE = null;
        return {
          pushMeasurement: function(EE) {
            let {
              skipDedupe: DE,
              context: qE,
              spanContext: CE,
              timestampOverwriteMs: IE
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Fm(uE).shouldCapture()) return;
              const cE = gm(qE),
                LE = tm(tm({}, EE), {}, {
                  trace: CE ? {
                    trace_id: CE.traceId,
                    span_id: CE.spanId
                  } : pE.getTraceContext(),
                  timestamp: IE ? em(IE) : Mm(),
                  context: YE(cE) ? void 0 : cE
                }),
                ME = {
                  type: LE.type,
                  values: LE.values,
                  context: LE.context
                };
              if (!DE && XE.dedupe && !yE(UE) && om(ME, UE)) return void mE.debug("Skipping measurement push because it is the same as the last one\n", LE);
              const eE = UE,
                AE = xp(uE);
              if (UE !== eE && !DE && XE.dedupe && om(ME, UE)) return;
              UE = ME;
              const PE = {
                type: "measurement",
                payload: LE,
                meta: AE
              };
              mE.debug("Pushing measurement\n", PE), HO(lE.getActiveUserAction(), PE) || OE.execute(PE)
            } catch (cE) {
              mE.error("Error pushing measurement\n", cE)
            }
          }
        }
      }(DE)), qE), lE)
    }

    function ap(EE) {
      const mE = Vp(EE),
        XE = rp(mE, EE);
      if (ME() && !EE.isolate) return void XE.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      XE.debug("Initializing");
      const uE = function(EE, mE) {
          let XE, uE = [],
            OE = [],
            pE = [],
            lE = 0,
            UE = 0;
          const DE = () => uE.reduce(((EE, mE) => Object.assign(EE, SE(mE) ? mE() : mE)), {}),
            qE = () => {
              if (OE.length) {
                const EE = DE();
                OE.forEach((mE => mE(EE)))
              }
            };
          return {
            add: function() {
              for (var EE = arguments.length, XE = new Array(EE), OE = 0; OE < EE; OE++) XE[OE] = arguments[OE];
              mE.debug("Adding metas\n", XE), uE.push(...XE), qE()
            },
            remove: function() {
              for (var EE = arguments.length, XE = new Array(EE), OE = 0; OE < EE; OE++) XE[OE] = arguments[OE];
              mE.debug("Removing metas\n", XE), uE = uE.filter((EE => !XE.includes(EE))), qE()
            },
            addListener: EE => {
              mE.debug("Adding metas listener\n", EE), OE.push(EE)
            },
            removeListener: EE => {
              mE.debug("Removing metas listener\n", EE), OE = OE.filter((mE => mE !== EE))
            },
            capture: EE => {
              var mE;
              const uE = void 0 !== XE,
                OE = null !== (mE = XE) && void 0 !== mE ? mE : pE;
              uE || (XE = OE, lE = 0, UE = OE.length);
              try {
                for (; lE < UE;) {
                  const EE = OE[lE++];
                  null === EE || void 0 === EE || EE()
                }
                const mE = Wp(DE());
                return null === EE || void 0 === EE || EE(), mE
              } finally {
                uE || (XE = void 0)
              }
            },
            addCaptureListener: EE => {
              pE.push(EE)
            },
            removeCaptureListener: EE => {
              pE = pE.filter((mE => mE !== EE))
            },
            get value() {
              return DE()
            }
          }
        }(0, XE),
        OE = Gp(mE, XE, EE, uE),
        pE = dp(mE, XE, EE, uE, OE),
        lE = function(EE, mE, XE, uE, OE, pE) {
          mE.debug("Initializing instrumentations");
          const lE = [];
          return {
            add: function() {
              mE.debug("Adding instrumentations");
              for (var UE = arguments.length, DE = new Array(UE), qE = 0; qE < UE; qE++) DE[qE] = arguments[qE];
              DE.forEach((UE => {
                mE.debug(`Adding "${UE.name}" instrumentation`), lE.some((EE => EE.name === UE.name)) ? mE.warn(`Instrumentation ${UE.name} is already added`) : (UE.unpatchedConsole = EE, UE.internalLogger = mE, UE.config = XE, UE.metas = uE, UE.transports = OE, UE.api = pE, lE.push(UE), UE.initialize())
              }))
            },
            get instrumentations() {
              return [...lE]
            },
            remove: function() {
              mE.debug("Removing instrumentations");
              for (var EE = arguments.length, XE = new Array(EE), uE = 0; uE < EE; uE++) XE[uE] = arguments[uE];
              XE.forEach((EE => {
                var XE, uE;
                mE.debug(`Removing "${EE.name}" instrumentation`);
                const OE = lE.reduce(((mE, XE, uE) => null === mE && XE.name === EE.name ? uE : null), null);
                null !== OE ? (null === (XE = (uE = lE[OE]).destroy) || void 0 === XE || XE.call(uE), lE.splice(OE, 1)) : mE.warn(`Instrumentation "${EE.name}" is not added`)
              }))
            }
          }
        }(mE, XE, EE, uE, OE, pE),
        UE = AE(mE, XE, EE, uE, OE, pE, lE);
      return Fp(UE),
        function(EE) {
          EE.transports.add(...EE.config.transports), EE.transports.addBeforeSendHooks(EE.config.beforeSend)
        }(UE),
        function(EE) {
          EE.instrumentations.add(...EE.config.instrumentations)
        }(UE), UE
    }

    function tp(EE) {
      const mE = Rp(EE);
      if (mE) return ap(mE)
    }
  },
  10202: function(EE, mE, XE) {
    var uE;
    ! function(OE, pE) {
      var lE = "function",
        UE = "undefined",
        DE = "object",
        qE = "string",
        CE = "major",
        IE = "model",
        cE = "name",
        LE = "type",
        ME = "vendor",
        eE = "version",
        AE = "architecture",
        PE = "console",
        oE = "mobile",
        JE = "tablet",
        TE = "smarttv",
        yE = "wearable",
        bE = "embedded",
        HE = "Amazon",
        hE = "Apple",
        jE = "ASUS",
        zE = "BlackBerry",
        QE = "Browser",
        SE = "Chrome",
        iE = "Firefox",
        sE = "Google",
        RE = "Honor",
        BE = "Huawei",
        fE = "LG",
        KE = "Microsoft",
        gE = "Motorola",
        WE = "Nvidia",
        xE = "OnePlus",
        NE = "Opera",
        FE = "OPPO",
        wE = "Samsung",
        GE = "Sharp",
        vE = "Sony",
        nE = "Xiaomi",
        VE = "Zebra",
        YE = "Facebook",
        kE = "Chromium OS",
        rE = "Mac OS",
        ZE = " Browser",
        dE = function(EE) {
          for (var mE = {}, XE = 0; XE < EE.length; XE++) mE[EE[XE].toUpperCase()] = EE[XE];
          return mE
        },
        aE = function(EE, mE) {
          return typeof EE === qE && -1 !== tE(mE).indexOf(tE(EE))
        },
        tE = function(EE) {
          return EE.toLowerCase()
        },
        Em = function(EE, mE) {
          if (typeof EE === qE) return EE = EE.replace(/^\s\s*/, ""), typeof mE === UE ? EE : EE.substring(0, 500)
        },
        mm = function(EE, mE) {
          for (var XE, uE, OE, UE, qE, CE, IE = 0; IE < mE.length && !qE;) {
            var cE = mE[IE],
              LE = mE[IE + 1];
            for (XE = uE = 0; XE < cE.length && !qE && cE[XE];)
              if (qE = cE[XE++].exec(EE))
                for (OE = 0; OE < LE.length; OE++) CE = qE[++uE], typeof(UE = LE[OE]) === DE && UE.length > 0 ? 2 === UE.length ? typeof UE[1] == lE ? this[UE[0]] = UE[1].call(this, CE) : this[UE[0]] = UE[1] : 3 === UE.length ? typeof UE[1] !== lE || UE[1].exec && UE[1].test ? this[UE[0]] = CE ? CE.replace(UE[1], UE[2]) : pE : this[UE[0]] = CE ? UE[1].call(this, CE, UE[2]) : pE : 4 === UE.length && (this[UE[0]] = CE ? UE[3].call(this, CE.replace(UE[1], UE[2])) : pE) : this[UE] = CE || pE;
            IE += 2
          }
        },
        Xm = function(EE, mE) {
          for (var XE in mE)
            if (typeof mE[XE] === DE && mE[XE].length > 0) {
              for (var uE = 0; uE < mE[XE].length; uE++)
                if (aE(mE[XE][uE], EE)) return "?" === XE ? pE : XE
            } else if (aE(mE[XE], EE)) return "?" === XE ? pE : XE;
          return mE.hasOwnProperty("*") ? mE["*"] : EE
        },
        um = {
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
        Om = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [eE, [cE, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [eE, [cE, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [cE, eE],
            [/opios[\/ ]+([\w\.]+)/i],
            [eE, [cE, NE + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [eE, [cE, NE + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [eE, [cE, NE]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [eE, [cE, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [eE, [cE, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [cE, eE],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [eE, [cE, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [eE, [cE, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [eE, [cE, "UC" + QE]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [eE, [cE, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [eE, [cE, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [eE, [cE, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [eE, [cE, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [eE, [cE, "Smart Lenovo " + QE]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [cE, /(.+)/, "$1 Secure " + QE], eE
            ],
            [/\bfocus\/([\w\.]+)/i],
            [eE, [cE, iE + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [eE, [cE, NE + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [eE, [cE, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [eE, [cE, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [eE, [cE, NE + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [eE, [cE, "MIUI" + ZE]],
            [/fxios\/([\w\.-]+)/i],
            [eE, [cE, iE]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [eE, [cE, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [cE, /(.+)/, "$1Browser"], eE
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [cE, /(.+)/, "$1" + ZE], eE
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [eE, [cE, wE + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [eE, [cE, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [cE, "Sogou Mobile"], eE
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [cE, eE],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [cE],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [eE, cE],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [cE, YE], eE
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [cE, eE],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [eE, [cE, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [eE, [cE, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [eE, [cE, SE + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [cE, SE + " WebView"], eE
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [eE, [cE, "Android " + QE]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [cE, eE],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [eE, [cE, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [eE, cE],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [cE, [eE, Xm, {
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
            [cE, eE],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [cE, "Netscape"], eE
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [cE, eE],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [eE, [cE, iE + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [cE, [eE, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [cE, [eE, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [AE, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [AE, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [AE, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [AE, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [AE, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [AE, /ower/, "", tE]
            ],
            [/ sun4\w[;\)]/i],
            [
              [AE, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [AE, tE]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [IE, [ME, wE],
              [LE, JE]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [IE, [ME, wE],
              [LE, oE]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [IE, [ME, hE],
              [LE, oE]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [IE, [ME, hE],
              [LE, JE]
            ],
            [/(macintosh);/i],
            [IE, [ME, hE]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [IE, [ME, GE],
              [LE, oE]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [IE, [ME, RE],
              [LE, JE]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [IE, [ME, RE],
              [LE, oE]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [IE, [ME, BE],
              [LE, JE]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [IE, [ME, BE],
              [LE, oE]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [IE, /_/g, " "],
              [ME, nE],
              [LE, JE]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [IE, /_/g, " "],
              [ME, nE],
              [LE, oE]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [IE, [ME, FE],
              [LE, oE]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [IE, [ME, Xm, {
                OnePlus: ["304", "403", "203"],
                "*": FE
              }],
              [LE, JE]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [IE, [ME, "Vivo"],
              [LE, oE]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [IE, [ME, "Realme"],
              [LE, oE]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [IE, [ME, gE],
              [LE, oE]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [IE, [ME, gE],
              [LE, JE]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [IE, [ME, fE],
              [LE, JE]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [IE, [ME, fE],
              [LE, oE]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [IE, [ME, "Lenovo"],
              [LE, JE]
            ],
            [/(nokia) (t[12][01])/i],
            [ME, IE, [LE, JE]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [IE, /_/g, " "],
              [LE, oE],
              [ME, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [IE, [ME, sE],
              [LE, JE]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [IE, [ME, sE],
              [LE, oE]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [IE, [ME, vE],
              [LE, oE]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [IE, "Xperia Tablet"],
              [ME, vE],
              [LE, JE]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [IE, [ME, xE],
              [LE, oE]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [IE, [ME, HE],
              [LE, JE]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [IE, /(.+)/g, "Fire Phone $1"],
              [ME, HE],
              [LE, oE]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [IE, ME, [LE, JE]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [IE, [ME, zE],
              [LE, oE]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [IE, [ME, jE],
              [LE, JE]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [IE, [ME, jE],
              [LE, oE]
            ],
            [/(nexus 9)/i],
            [IE, [ME, "HTC"],
              [LE, JE]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [ME, [IE, /_/g, " "],
              [LE, oE]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [IE, [ME, "TCL"],
              [LE, JE]
            ],
            [/(itel) ((\w+))/i],
            [
              [ME, tE], IE, [LE, Xm, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [IE, [ME, "Acer"],
              [LE, JE]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [IE, [ME, "Meizu"],
              [LE, oE]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [IE, [ME, "Ulefone"],
              [LE, oE]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [IE, [ME, "Energizer"],
              [LE, oE]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [IE, [ME, "Cat"],
              [LE, oE]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [IE, [ME, "Smartfren"],
              [LE, oE]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [IE, [ME, "Nothing"],
              [LE, oE]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [IE, [ME, "Archos"],
              [LE, JE]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [IE, [ME, "Archos"],
              [LE, oE]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [ME, IE, [LE, JE]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [ME, IE, [LE, oE]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [ME, IE, [LE, JE]],
            [/(surface duo)/i],
            [IE, [ME, KE],
              [LE, JE]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [IE, [ME, "Fairphone"],
              [LE, oE]
            ],
            [/(u304aa)/i],
            [IE, [ME, "AT&T"],
              [LE, oE]
            ],
            [/\bsie-(\w*)/i],
            [IE, [ME, "Siemens"],
              [LE, oE]
            ],
            [/\b(rct\w+) b/i],
            [IE, [ME, "RCA"],
              [LE, JE]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [IE, [ME, "Dell"],
              [LE, JE]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [IE, [ME, "Verizon"],
              [LE, JE]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [IE, [ME, "Barnes & Noble"],
              [LE, JE]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [IE, [ME, "NuVision"],
              [LE, JE]
            ],
            [/\b(k88) b/i],
            [IE, [ME, "ZTE"],
              [LE, JE]
            ],
            [/\b(nx\d{3}j) b/i],
            [IE, [ME, "ZTE"],
              [LE, oE]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [IE, [ME, "Swiss"],
              [LE, oE]
            ],
            [/\b(zur\d{3}) b/i],
            [IE, [ME, "Swiss"],
              [LE, JE]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [IE, [ME, "Zeki"],
              [LE, JE]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [ME, "Dragon Touch"], IE, [LE, JE]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [IE, [ME, "Insignia"],
              [LE, JE]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [IE, [ME, "NextBook"],
              [LE, JE]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [ME, "Voice"], IE, [LE, oE]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [ME, "LvTel"], IE, [LE, oE]
            ],
            [/\b(ph-1) /i],
            [IE, [ME, "Essential"],
              [LE, oE]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [IE, [ME, "Envizen"],
              [LE, JE]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [IE, [ME, "MachSpeed"],
              [LE, JE]
            ],
            [/\btu_(1491) b/i],
            [IE, [ME, "Rotor"],
              [LE, JE]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [IE, [ME, WE],
              [LE, JE]
            ],
            [/(sprint) (\w+)/i],
            [ME, IE, [LE, oE]],
            [/(kin\.[onetw]{3})/i],
            [
              [IE, /\./g, " "],
              [ME, KE],
              [LE, oE]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [IE, [ME, VE],
              [LE, JE]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [IE, [ME, VE],
              [LE, oE]
            ],
            [/smart-tv.+(samsung)/i],
            [ME, [LE, TE]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [IE, /^/, "SmartTV"],
              [ME, wE],
              [LE, TE]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [ME, fE],
              [LE, TE]
            ],
            [/(apple) ?tv/i],
            [ME, [IE, hE + " TV"],
              [LE, TE]
            ],
            [/crkey/i],
            [
              [IE, SE + "cast"],
              [ME, sE],
              [LE, TE]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [IE, [ME, HE],
              [LE, TE]
            ],
            [/(shield \w+ tv)/i],
            [IE, [ME, WE],
              [LE, TE]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [IE, [ME, GE],
              [LE, TE]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [IE, [ME, vE],
              [LE, TE]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [IE, [ME, nE],
              [LE, TE]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [ME, IE, [LE, TE]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [ME, Em],
              [IE, Em],
              [LE, TE]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [IE, [LE, TE]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [LE, TE]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [ME, IE, [LE, PE]],
            [/droid.+; (shield)( bui|\))/i],
            [IE, [ME, WE],
              [LE, PE]
            ],
            [/(playstation \w+)/i],
            [IE, [ME, vE],
              [LE, PE]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [IE, [ME, KE],
              [LE, PE]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [IE, [ME, wE],
              [LE, yE]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [ME, IE, [LE, yE]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [IE, [ME, FE],
              [LE, yE]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [IE, [ME, hE],
              [LE, yE]
            ],
            [/(opwwe\d{3})/i],
            [IE, [ME, xE],
              [LE, yE]
            ],
            [/(moto 360)/i],
            [IE, [ME, gE],
              [LE, yE]
            ],
            [/(smartwatch 3)/i],
            [IE, [ME, vE],
              [LE, yE]
            ],
            [/(g watch r)/i],
            [IE, [ME, fE],
              [LE, yE]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [IE, [ME, VE],
              [LE, yE]
            ],
            [/droid.+; (glass) \d/i],
            [IE, [ME, sE],
              [LE, yE]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [ME, IE, [LE, yE]],
            [/; (quest( \d| pro)?)/i],
            [IE, [ME, YE],
              [LE, yE]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [ME, [LE, bE]],
            [/(aeobc)\b/i],
            [IE, [ME, HE],
              [LE, bE]
            ],
            [/(homepod).+mac os/i],
            [IE, [ME, hE],
              [LE, bE]
            ],
            [/windows iot/i],
            [
              [LE, bE]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [IE, [LE, oE]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [IE, [LE, JE]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [LE, JE]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [LE, oE]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [IE, [ME, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [eE, [cE, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [cE, eE],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [eE, [cE, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [cE, eE],
            [/ladybird\//i],
            [
              [cE, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [eE, cE]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [cE, eE],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [cE, [eE, Xm, um]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [eE, Xm, um],
              [cE, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [eE, /_/g, "."],
              [cE, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [cE, rE],
              [eE, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [eE, cE],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [cE, /(.+)/, "$1 Touch"], eE
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [cE, eE],
            [/\(bb(10);/i],
            [eE, [cE, zE]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [eE, [cE, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [eE, [cE, iE + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [eE, [cE, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [eE, [cE, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [eE, [cE, SE + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [cE, kE], eE
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [cE, eE],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [cE, "Solaris"], eE
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [cE, eE]
          ]
        },
        pm = function(EE, mE) {
          if (typeof EE === DE && (mE = EE, EE = pE), !(this instanceof pm)) return new pm(EE, mE).getResult();
          var XE = typeof OE !== UE && OE.navigator ? OE.navigator : pE,
            uE = EE || (XE && XE.userAgent ? XE.userAgent : ""),
            PE = XE && XE.userAgentData ? XE.userAgentData : pE,
            TE = mE ? function(EE, mE) {
              var XE = {};
              for (var uE in EE) mE[uE] && mE[uE].length % 2 === 0 ? XE[uE] = mE[uE].concat(EE[uE]) : XE[uE] = EE[uE];
              return XE
            }(Om, mE) : Om,
            yE = XE && XE.userAgent == uE;
          return this.getBrowser = function() {
            var EE, mE = {};
            return mE[cE] = pE, mE[eE] = pE, mm.call(mE, uE, TE.browser), mE[CE] = typeof(EE = mE[eE]) === qE ? EE.replace(/[^\d\.]/g, "").split(".")[0] : pE, yE && XE && XE.brave && typeof XE.brave.isBrave == lE && (mE[cE] = "Brave"), mE
          }, this.getCPU = function() {
            var EE = {};
            return EE[AE] = pE, mm.call(EE, uE, TE.cpu), EE
          }, this.getDevice = function() {
            var EE = {};
            return EE[ME] = pE, EE[IE] = pE, EE[LE] = pE, mm.call(EE, uE, TE.device), yE && !EE[LE] && PE && PE.mobile && (EE[LE] = oE), yE && "Macintosh" == EE[IE] && XE && typeof XE.standalone !== UE && XE.maxTouchPoints && XE.maxTouchPoints > 2 && (EE[IE] = "iPad", EE[LE] = JE), EE
          }, this.LJ = function() {
            var EE = {};
            return EE[cE] = pE, EE[eE] = pE, mm.call(EE, uE, TE.engine), EE
          }, this.getOS = function() {
            var EE = {};
            return EE[cE] = pE, EE[eE] = pE, mm.call(EE, uE, TE.os), yE && !EE[cE] && PE && PE.platform && "Unknown" != PE.platform && (EE[cE] = PE.platform.replace(/chrome os/i, kE).replace(/macos/i, rE)), EE
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.LJ(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return uE
          }, this.setUA = function(EE) {
            return uE = typeof EE === qE && EE.length > 500 ? Em(EE, 500) : EE, this
          }, this.setUA(uE), this
        };
      pm.VERSION = "1.0.41", pm.BROWSER = dE([cE, eE, CE]), pm.CPU = dE([AE]), pm.DEVICE = dE([IE, ME, LE, PE, oE, TE, JE, yE, bE]), pm.ENGINE = pm.OS = dE([cE, eE]), typeof mE !== UE ? (EE.exports && (mE = EE.exports = pm), mE.UAParser = pm) : XE.amdO ? (uE = function() {
        return pm
      }.call(mE, XE, mE, EE)) === pE || (EE.exports = uE) : typeof OE !== UE && (OE.UAParser = pm);
      var lm = typeof OE !== UE && (OE.jQuery || OE.Zepto);
      if (lm && !lm.ua) {
        var Um = new pm;
        lm.ua = Um.getResult(), lm.ua.get = function() {
          return Um.getUA()
        }, lm.ua.set = function(EE) {
          Um.setUA(EE);
          var mE = Um.getResult();
          for (var XE in mE) lm.ua[XE] = mE[XE]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);