export const id = 41;
export const ids = [41];
export const modules = {
  11344: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BaseExtension: () => da,
      BaseInstrumentation: () => Ha,
      BaseTransport: () => IX,
      CSPInstrumentation: () => UX,
      ConsoleInstrumentation: () => ia,
      ConsoleTransport: () => uX,
      EVENT_CLICK: () => Wp,
      EVENT_NAVIGATION: () => qp,
      EVENT_ROUTE_CHANGE: () => Ip,
      EVENT_SESSION_EXTEND: () => Pp,
      EVENT_SESSION_RESUME: () => Fp,
      EVENT_SESSION_START: () => Rp,
      EVENT_VIEW_CHANGED: () => lp,
      ErrorsInstrumentation: () => ta,
      FetchTransport: () => Ed,
      InternalLoggerLevel: () => gp,
      LogLevel: () => Ra,
      MAX_SESSION_PERSISTENCE_TIME: () => sU,
      NavigationInstrumentation: () => CX,
      Observable: () => la,
      PerformanceInstrumentation: () => vc,
      PersistentSessionsManager: () => ep,
      SESSION_EXPIRATION_TIME: () => XU,
      SESSION_INACTIVITY_TIME: () => dU,
      STORAGE_KEY: () => cU,
      SessionInstrumentation: () => ha,
      TransportItemType: () => ZX,
      UserActionInstrumentation: () => Oc,
      UserActionState: () => Gc,
      VERSION: () => sa,
      ViewInstrumentation: () => ya,
      VolatileSessionsManager: () => Qp,
      WebVitalsInstrumentation: () => kE,
      allLogLevels: () => Pa,
      browserMeta: () => lX,
      buildStackFrame: () => Da,
      captureMetas: () => Cd,
      createInternalLogger: () => sd,
      createPromiseBuffer: () => yX,
      createSession: () => FX,
      deepEqual: () => fp,
      defaultEventDomain: () => EU,
      defaultExceptionType: () => Ba,
      defaultGlobalObjectKey: () => hd,
      defaultInternalLoggerLevel: () => wp,
      defaultLogLevel: () => Fa,
      faro: () => VU,
      genShortID: () => Tp,
      getCurrentTimestamp: () => bp,
      getDataFromSafariExtensions: () => Ca,
      getIgnoreUrls: () => oU,
      getInternalFaroFromGlobalObject: () => nU,
      getStackFramesFromError: () => Ta,
      getTransportBody: () => BX,
      getUrlFromResource: () => mU,
      getWebInstrumentations: () => rX,
      globalObject: () => DU,
      initializeFaro: () => yd,
      internalGlobalObjectKey: () => AU,
      isArray: () => xU,
      isBoolean: () => FU,
      isDomError: () => iU,
      isDomException: () => jU,
      isElement: () => QU,
      isElementDefined: () => eU,
      isEmpty: () => kU,
      isError: () => GU,
      isErrorDefined: () => LU,
      isErrorEvent: () => SU,
      isEvent: () => NU,
      isEventDefined: () => YU,
      isFunction: () => ZU,
      isInstanceOf: () => TU,
      isInt: () => RU,
      isInternalFaroOnGlobalObject: () => KU,
      isMap: () => JU,
      isMapDefined: () => tU,
      isNull: () => WU,
      isNumber: () => lU,
      isObject: () => IU,
      isPrimitive: () => uU,
      isRegExp: () => zU,
      isString: () => qU,
      isSymbol: () => PU,
      isSyntheticEvent: () => yU,
      isThenable: () => BU,
      isToString: () => rU,
      isTypeof: () => CU,
      isUndefined: () => fU,
      makeCoreConfig: () => Ad,
      noop: () => op,
      osMeta: () => RX,
      parseStacktrace: () => fa,
      sdkMeta: () => PX,
      setInternalFaroOnGlobalObject: () => MU,
      transportItemTypeToBodyKey: () => xX,
      unknownString: () => Ja,
      userActionDataAttribute: () => Ac,
      userActionTimeoutDataAttribute: () => nc
    });
    const EU = "browser",
      cU = "com.grafana.faro.session",
      XU = 144e5,
      dU = 9e5,
      HU = 1e3,
      sU = dU,
      hU = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: sU
      };
    const DU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof aU.g ? aU.g : "undefined" !== typeof self ? self : void 0;

    function vU(UU) {
      if (UU.config.preventGlobalExposure) UU.internalLogger.debug("Skipping registering public Faro instance in the global scope");
      else {
        if (UU.internalLogger.debug(`Registering public faro reference in the global scope using "${UU.config.globalObjectKey}" key`), UU.config.globalObjectKey in DU) return void UU.internalLogger.warn(`Skipping global registration due to key "${UU.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
        Object.defineProperty(DU, UU.config.globalObjectKey, {
          configurable: !1,
          writable: !1,
          value: UU
        })
      }
    }
    const AU = "_faroInternal";

    function nU() {
      return DU[AU]
    }

    function MU(UU) {
      UU.config.isolate ? UU.internalLogger.debug("Skipping registering internal Faro instance on global object") : (UU.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(DU, AU, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: UU
      }))
    }

    function KU() {
      return AU in DU
    }
    let VU = {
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

    function bU(UU, pU, aU, EU, cU, XU, dU) {
      return pU.debug("Initializing Faro"), VU = {
        api: XU,
        config: aU,
        instrumentations: dU,
        internalLogger: pU,
        metas: EU,
        pause: cU.pause,
        transports: cU,
        unpatchedConsole: UU,
        unpause: cU.unpause
      }, MU(VU), vU(VU), VU
    }

    function CU(UU, pU) {
      return typeof UU === pU
    }

    function rU(UU, pU) {
      return Object.prototype.toString.call(UU) === `[object ${pU}]`
    }

    function TU(UU, pU) {
      try {
        return UU instanceof pU
      } catch (aU) {
        return !1
      }
    }
    const fU = UU => CU(UU, "undefined"),
      WU = UU => CU(UU, "null"),
      qU = UU => CU(UU, "string"),
      lU = UU => CU(UU, "number") && !isNaN(UU) || CU(UU, "bigint"),
      RU = UU => lU(UU) && Number.isInteger(UU),
      FU = UU => CU(UU, "boolean"),
      PU = UU => CU(UU, "symbol"),
      IU = UU => !WU(UU) && CU(UU, "object"),
      ZU = UU => CU(UU, "function"),
      xU = UU => rU(UU, "Array"),
      zU = UU => rU(UU, "RegExp"),
      BU = UU => ZU(null === UU || void 0 === UU ? void 0 : UU.then),
      uU = UU => !IU(UU) && !ZU(UU),
      YU = "undefined" !== typeof Event,
      NU = UU => YU && TU(UU, Event),
      LU = "undefined" !== typeof Error,
      GU = UU => LU && TU(UU, Error),
      SU = UU => rU(UU, "ErrorEvent"),
      iU = UU => rU(UU, "DOMError"),
      jU = UU => rU(UU, "DOMException"),
      eU = "undefined" !== typeof Element,
      QU = UU => eU && TU(UU, Element),
      tU = "undefined" !== typeof Map,
      JU = UU => tU && TU(UU, Map),
      yU = UU => IU(UU) && "nativeEvent" in UU && "preventDefault" in UU && "stopPropagation" in UU;

    function kU(UU) {
      return null == UU || (xU(UU) || qU(UU) ? 0 === UU.length : !!IU(UU) && 0 === Object.keys(UU).length)
    }

    function oU() {
      return VU.transports.transports.flatMap((UU => UU.getIgnoreUrls()))
    }

    function gU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return oU().some((pU => UU && null != UU.match(pU)))
    }

    function mU(UU) {
      return qU(UU) ? UU : UU instanceof URL ? UU.href : !kU(UU) && ZU(null === UU || void 0 === UU ? void 0 : UU.toString) ? UU.toString() : void 0
    }
    const wU = "sessionStorage",
      OU = "localStorage";

    function Up(UU) {
      try {
        let pU;
        pU = window[UU];
        const aU = "__faro_storage_test__";
        return pU.setItem(aU, aU), pU.removeItem(aU), !0
      } catch (aU) {
        var pU;
        return null === (pU = VU.internalLogger) || void 0 === pU || pU.info(`Web storage of type ${UU} is not available. Reason: ${aU}`), !1
      }
    }

    function pp(UU, pU) {
      return dp(pU) ? window[pU].getItem(UU) : null
    }

    function ap(UU, pU, aU) {
      if (dp(aU)) try {
        window[aU].setItem(UU, pU)
      } catch (EU) {}
    }

    function Ep(UU, pU) {
      dp(pU) && window[pU].removeItem(UU)
    }
    const cp = Up(OU),
      Xp = Up(wU);

    function dp(UU) {
      return UU === OU ? cp : UU === wU && Xp
    }

    function Hp(UU) {
      return Hp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Hp(UU)
    }

    function sp(UU, pU) {
      if ("object" != Hp(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Hp(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function hp(UU) {
      var pU = sp(UU, "string");
      return "symbol" == Hp(pU) ? pU : pU + ""
    }

    function Dp(UU, pU, aU) {
      return (pU = hp(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function vp(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function Ap(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? vp(Object(aU), !0).forEach((function(pU) {
          Dp(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : vp(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function np(UU) {
      return Math.min(1, Math.max(0, UU))
    }

    function Mp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU;
      var pU, aU, EU;
      const cU = UU.config.sessionTracking,
        XU = null !== (pU = null !== (aU = null === cU || void 0 === cU || null === (EU = cU.sampler) || void 0 === EU ? void 0 : EU.call(cU, {
          metas: UU.metas.value
        })) && void 0 !== aU ? aU : null === cU || void 0 === cU ? void 0 : cU.samplingRate) && void 0 !== pU ? pU : 1,
        dU = "number" === typeof XU ? np(XU) : 0;
      if (!(dU > 0)) return !1;
      if (1 === dU) return !0;
      try {
        const UU = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === UU || void 0 === UU ? void 0 : UU.getRandomValues)) {
          const pU = new Uint32Array(1);
          return UU.getRandomValues(pU), pU[0] / Math.pow(2, 32) < dU
        }
      } catch (HU) {}
      return Math.random() < dU
    }

    function Kp() {
      return Date.now()
    }

    function Vp() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function bp() {
      return (new Date).toISOString()
    }

    function Cp(UU) {
      return new Date(UU).toISOString()
    }
    const rp = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Tp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const pU = new Uint32Array(UU),
        aU = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === aU || void 0 === aU ? void 0 : aU.getRandomValues) aU.getRandomValues(pU);
      else
        for (let cU = 0; cU < UU; cU++) pU[cU] = Math.floor(4294967296 * Math.random());
      let EU = "";
      for (let cU = 0; cU < UU; cU++) EU += rp[pU[cU] % 59];
      return EU
    }

    function fp(UU, pU) {
      if (UU === pU) return !0;
      if (CU(UU, "number") && isNaN(UU)) return CU(pU, "number") && isNaN(pU);
      const aU = xU(UU),
        EU = xU(pU);
      if (aU !== EU) return !1;
      if (aU && EU) {
        const aU = UU.length;
        if (aU !== pU.length) return !1;
        for (let EU = aU; 0 !== EU--;)
          if (!fp(UU[EU], pU[EU])) return !1;
        return !0
      }
      const cU = IU(UU),
        XU = IU(pU);
      if (cU !== XU) return !1;
      if (UU && pU && cU && XU) {
        const aU = Object.keys(UU),
          EU = Object.keys(pU);
        if (aU.length !== EU.length) return !1;
        for (let UU of aU)
          if (!EU.includes(UU)) return !1;
        for (let cU of aU)
          if (!fp(UU[cU], pU[cU])) return !1;
        return !0
      }
      return !1
    }
    const Wp = "click",
      qp = "navigation",
      lp = "view_changed",
      Rp = "session_start",
      Fp = "session_resume",
      Pp = "session_extend",
      Ip = "route_change";

    function Zp() {
      let {
        sessionId: UU,
        started: pU,
        lastActivity: aU,
        isSampled: EU = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, cU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VU;
      var XU;
      const dU = Kp(),
        HU = null === (XU = cU.config) || void 0 === XU || null === (XU = XU.sessionTracking) || void 0 === XU ? void 0 : XU.generateSessionId;
      return null == UU && (UU = "function" === typeof HU ? HU() : Tp()), {
        sessionId: UU,
        lastActivity: null !== aU && void 0 !== aU ? aU : dU,
        started: null !== pU && void 0 !== pU ? pU : dU,
        isSampled: EU
      }
    }

    function xp(UU) {
      if (null == UU) return !1;
      const pU = Kp();
      return pU - UU.started < 144e5 && pU - UU.lastActivity < dU
    }

    function zp(UU) {
      let {
        fetchUserSession: pU,
        storeUserSession: aU,
        adoptSession: EU,
        updateInterval: cU = 0
      } = UU, HU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VU, sU = 0;
      return function() {
        let {
          forceSessionExtend: UU = !1,
          refreshActivity: hU = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var DU, vU;
        if (!pU || !aU) return;
        const AU = Kp();
        if (!UU && AU < sU && sU - AU <= cU) return;
        const nU = HU.config.sessionTracking,
          MU = null === nU || void 0 === nU ? void 0 : nU.persistent;
        if (MU && !cp || !MU && !Xp) return;
        const KU = pU();
        if (sU = Math.min(AU + cU, (null !== (DU = null === KU || void 0 === KU ? void 0 : KU.started) && void 0 !== DU ? DU : AU) + XU, (null !== (vU = null === KU || void 0 === KU ? void 0 : KU.lastActivity) && void 0 !== vU ? vU : AU) + dU), !1 === UU && xp(KU)) {
          var VU;
          hU && aU(Ap(Ap({}, KU), {}, {
            lastActivity: AU
          }));
          const UU = null === (VU = HU.metas.value.session) || void 0 === VU ? void 0 : VU.id;
          null != EU && null != KU.sessionMeta && KU.sessionId !== UU && EU(KU.sessionMeta)
        } else {
          var bU, CU, rU;
          let UU = Yp(Zp({
            isSampled: Mp(HU)
          }, HU), KU, HU);
          sU = AU + cU, aU(UU), null === (bU = HU.api) || void 0 === bU || bU.setSession(UU.sessionMeta), null === nU || void 0 === nU || null === (CU = nU.onSessionChange) || void 0 === CU || CU.call(nU, null !== (rU = null === KU || void 0 === KU ? void 0 : KU.sessionMeta) && void 0 !== rU ? rU : null, UU.sessionMeta)
        }
      }
    }

    function Bp(UU) {
      let pU, {
          fetchUserSession: aU,
          storeUserSession: EU,
          updateInterval: cU = 0
        } = UU,
        XU = 0;
      return UU => {
        const dU = Kp();
        if (UU === pU && dU < XU && XU - dU <= cU) return;
        pU = UU, XU = dU + cU;
        const HU = aU();
        (null === HU || void 0 === HU ? void 0 : HU.sessionId) === UU && xp(HU) && EU(Ap(Ap({}, HU), {}, {
          lastActivity: dU
        }))
      }
    }

    function Yp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU;
      var EU, cU, XU, dU, HU, sU;
      const hU = Ap(Ap({}, UU), {}, {
          sessionMeta: {
            id: UU.sessionId,
            attributes: Lp(Ap(Ap(Ap({}, null === (EU = aU.config.sessionTracking) || void 0 === EU || null === (EU = EU.session) || void 0 === EU ? void 0 : EU.attributes), null !== (cU = null === (XU = aU.metas.value.session) || void 0 === XU ? void 0 : XU.attributes) && void 0 !== cU ? cU : {}), {}, {
              isSampled: UU.isSampled.toString()
            }))
          }
        }),
        DU = null !== (dU = null === (HU = aU.metas.value.session) || void 0 === HU ? void 0 : HU.overrides) && void 0 !== dU ? dU : null === pU || void 0 === pU || null === (sU = pU.sessionMeta) || void 0 === sU ? void 0 : sU.overrides;
      kU(DU) || (hU.sessionMeta.overrides = DU);
      const vU = null === pU || void 0 === pU ? void 0 : pU.sessionId;
      return null != vU && (hU.sessionMeta.attributes.previousSession = vU), hU
    }

    function Np(UU) {
      let {
        fetchUserSession: pU,
        storeUserSession: aU
      } = UU, EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VU, cU = !1;
      return function(UU) {
        if (cU) return;
        const XU = UU.session,
          dU = pU();
        let HU = null === XU || void 0 === XU ? void 0 : XU.id;
        const sU = null === XU || void 0 === XU ? void 0 : XU.attributes,
          hU = null === XU || void 0 === XU ? void 0 : XU.overrides,
          DU = null === dU || void 0 === dU ? void 0 : dU.sessionMeta,
          vU = null === DU || void 0 === DU ? void 0 : DU.overrides,
          AU = !!hU && !fp(hU, vU),
          nU = !!sU && !fp(sU, null === DU || void 0 === DU ? void 0 : DU.attributes);
        if (XU && HU !== (null === dU || void 0 === dU ? void 0 : dU.sessionId) || nU || AU) {
          var MU, KU;
          const UU = null != dU && HU === dU.sessionId,
            pU = Yp(UU ? dU : Zp({
              sessionId: HU,
              isSampled: Mp(EU)
            }, EU), dU, EU),
            XU = null === dU || void 0 === dU || null === (MU = dU.sessionMeta) || void 0 === MU || null === (MU = MU.attributes) || void 0 === MU ? void 0 : MU.previousSession;
          UU && null != XU && XU !== pU.sessionId && (pU.sessionMeta.attributes.previousSession = XU), (null === (KU = pU.sessionMeta.attributes) || void 0 === KU ? void 0 : KU.previousSession) === pU.sessionId && delete pU.sessionMeta.attributes.previousSession, aU(pU), Gp(EU, AU, hU, vU), cU = !0;
          try {
            EU.api.setSession(pU.sessionMeta)
          } finally {
            cU = !1
          }
        }
      }
    }

    function Lp(UU) {
      const pU = {};
      for (const aU of Object.keys(UU)) {
        const EU = UU[aU];
        void 0 !== EU && (pU[aU] = EU)
      }
      return pU
    }

    function Gp(UU, pU) {
      let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      var EU, cU, XU;
      if (!pU) return;
      const dU = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).serviceName,
        HU = null !== (EU = null !== (cU = aU.serviceName) && void 0 !== cU ? cU : null === (XU = UU.metas.value.app) || void 0 === XU ? void 0 : XU.name) && void 0 !== EU ? EU : "";
      dU && dU !== HU && UU.api.pushEvent("service_name_override", {
        serviceName: dU,
        previousServiceName: HU
      })
    }

    function Sp() {
      const UU = new WeakSet;
      return function(pU, aU) {
        if (IU(aU) && null !== aU) {
          if (UU.has(aU)) return null;
          UU.add(aU)
        }
        return aU
      }
    }

    function ip() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== UU && void 0 !== UU ? UU : {}, Sp())
    }

    function jp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const pU = {};
      for (const [aU, EU] of Object.entries(UU)) pU[aU] = IU(EU) && null !== EU ? ip(EU) : String(EU);
      return pU
    }
    var ep = class UU {
      constructor() {
        var pU = this;
        let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU;
        this.context = aU, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = UU => {
          this.adopting = !0;
          try {
            var pU;
            null === (pU = this.context.api) || void 0 === pU || pU.setSession(UU)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: UU = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pU.updateUserSession({
            refreshActivity: UU
          })
        }, this.recordActivity = Bp({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: HU
        }), this.updateUserSession = zp({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: HU
        }, aU), this.init()
      }
      static removeUserSession() {
        Ep(cU, UU.storageTypeLocal)
      }
      static storeUserSession(pU) {
        ap(cU, ip(pU), UU.storageTypeLocal)
      }
      static fetchUserSession() {
        const pU = pp(cU, UU.storageTypeLocal);
        return pU ? JSON.parse(pU) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var UU;
            this.updateSession({
              refreshActivity: !1
            });
            const pU = null === (UU = this.context.api) || void 0 === UU || null === (UU = UU.getSession()) || void 0 === UU ? void 0 : UU.id;
            pU && this.recordActivity(pU)
          }
        })), this.context.metas.addListener(Np({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession
        }, this.context))
      }
    };
    ep.storageTypeLocal = OU;
    var Qp = class UU {
      constructor() {
        var pU = this;
        let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU;
        this.context = aU, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: UU = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pU.updateUserSession({
            refreshActivity: UU
          })
        }, this.recordActivity = Bp({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: HU
        }), this.updateUserSession = zp({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: HU
        }, aU), this.init()
      }
      static removeUserSession() {
        Ep(cU, UU.storageTypeSession)
      }
      static storeUserSession(pU) {
        ap(cU, ip(pU), UU.storageTypeSession)
      }
      static fetchUserSession() {
        const pU = pp(cU, UU.storageTypeSession);
        return pU ? JSON.parse(pU) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var UU;
            this.updateSession({
              refreshActivity: !1
            });
            const pU = null === (UU = this.context.api) || void 0 === UU || null === (UU = UU.getSession()) || void 0 === UU ? void 0 : UU.id;
            pU && this.recordActivity(pU)
          }
        })), this.context.metas.addListener(Np({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession
        }, this.context))
      }
    };
    Qp.storageTypeSession = wU;
    const tp = new WeakMap;

    function Jp(UU) {
      let pU = tp.get(UU);
      if (!pU) {
        let aU = [],
          EU = [];
        pU = {
          addSessionUpdateListener: UU => {
            aU.push(UU)
          },
          removeSessionUpdateListener: UU => {
            aU = aU.filter((pU => pU !== UU))
          },
          notifySessionUpdate: UU => {
            aU.forEach((pU => pU(UU)))
          },
          shouldCapture: () => EU.every((UU => UU())),
          addCaptureFilter: UU => {
            EU.push(UU)
          },
          removeCaptureFilter: UU => {
            EU = EU.filter((pU => pU !== UU))
          }
        }, tp.set(UU, pU)
      }
      return pU
    }
    var yp = class {
      constructor(UU, pU, aU) {
        this.metas = UU, this.transports = pU, this.onActivate = aU, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = UU => {
          var pU, aU, EU;
          const cU = this.pending;
          var XU, dU;
          if ("overrides" === UU.type) return void(this.pending = {
            reset: null !== (XU = null === cU || void 0 === cU ? void 0 : cU.reset) && void 0 !== XU && XU,
            inheritOverrides: null === (dU = null === cU || void 0 === cU ? void 0 : cU.inheritOverrides) || void 0 === dU || dU,
            session: Ap(Ap({}, null === cU || void 0 === cU ? void 0 : cU.session), {}, {
              overrides: Ap(Ap({}, null === cU || void 0 === cU ? void 0 : cU.session.overrides), UU.overrides)
            })
          });
          const HU = UU.session,
            sU = kU(HU) || null != HU && "id" in HU && !HU.id,
            hU = null !== (pU = null === HU || void 0 === HU ? void 0 : HU.overrides) && void 0 !== pU ? pU : null === cU || void 0 === cU ? void 0 : cU.session.overrides;
          this.pending = {
            reset: sU || !(null === HU || void 0 === HU ? void 0 : HU.id) && null !== (aU = null === cU || void 0 === cU ? void 0 : cU.reset) && void 0 !== aU && aU,
            inheritOverrides: !(!UU.overrides && void 0 !== (null === HU || void 0 === HU ? void 0 : HU.overrides)) && (null === (EU = null === cU || void 0 === cU ? void 0 : cU.inheritOverrides) || void 0 === EU || EU),
            session: {
              id: null === HU || void 0 === HU ? void 0 : HU.id,
              attributes: (null === HU || void 0 === HU ? void 0 : HU.attributes) && Ap({}, HU.attributes),
              overrides: UU.overrides ? Ap(Ap({}, null === cU || void 0 === cU ? void 0 : cU.session.overrides), UU.overrides) : hU && Ap({}, hU)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var UU, pU;
        this.waiting = !0, Jp(this.metas).addSessionUpdateListener(this.recordUpdate), Jp(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (UU = (pU = this.metas).addCaptureListener) || void 0 === UU || UU.call(pU, this.activate), this.activate()
      }
      destroy() {
        var UU, pU;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Jp(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (UU = (pU = this.metas).removeCaptureListener) || void 0 === UU || UU.call(pU, this.activate), Jp(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function kp(UU) {
      return (null === UU || void 0 === UU ? void 0 : UU.persistent) ? ep : Qp
    }

    function op() {}
    let gp = function(UU) {
      return UU[UU.OFF = 0] = "OFF", UU[UU.ERROR = 1] = "ERROR", UU[UU.WARN = 2] = "WARN", UU[UU.INFO = 3] = "INFO", UU[UU.VERBOSE = 4] = "VERBOSE", UU
    }({});
    const mp = {
        debug: op,
        error: op,
        info: op,
        prefix: "Faro",
        warn: op
      },
      wp = 1;

    function Op(UU) {
      return Op = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Op(UU)
    }

    function Ua(UU, pU) {
      if ("object" != Op(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Op(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function pa(UU) {
      var pU = Ua(UU, "string");
      return "symbol" == Op(pU) ? pU : pU + ""
    }

    function aa(UU, pU, aU) {
      return (pU = pa(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Ea(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function ca(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? Ea(Object(aU), !0).forEach((function(pU) {
          aa(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : Ea(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }
    const Xa = ca({}, console);
    var da = class {
        constructor() {
          this.unpatchedConsole = Xa, this.internalLogger = mp, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          this.internalLogger.debug(`${this.name}\n`, ...pU)
        }
        logInfo() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          this.internalLogger.info(`${this.name}\n`, ...pU)
        }
        logWarn() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          this.internalLogger.warn(`${this.name}\n`, ...pU)
        }
        logError() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          this.internalLogger.error(`${this.name}\n`, ...pU)
        }
      },
      Ha = class extends da {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const sa = "2.12.1";
    var ha = class extends Ha {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = sa, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(UU) {
        var pU;
        const aU = UU.session;
        if (aU && aU.id !== (null === (pU = this.notifiedSession) || void 0 === pU ? void 0 : pU.id)) {
          var EU;
          if (this.isAdoptingSession()) return void(this.notifiedSession = aU);
          if (this.notifiedSession && this.notifiedSession.id === (null === (EU = aU.attributes) || void 0 === EU ? void 0 : EU.previousSession)) return this.api.pushEvent(Pp, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = aU);
          this.notifiedSession = aU, this.api.pushEvent(Rp, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(UU, pU, aU) {
        const EU = null === aU || void 0 === aU ? void 0 : aU.session;
        let cU, XU, dU = UU.fetchUserSession();
        if (pU.persistent && pU.maxSessionPersistenceTime && dU) {
          const UU = Kp();
          dU.lastActivity < UU - pU.maxSessionPersistenceTime && (ep.removeUserSession(), dU = null)
        }
        const HU = xp(dU);
        if ((null === aU || void 0 === aU ? void 0 : aU.reset) || !HU || (null === EU || void 0 === EU ? void 0 : EU.id) && EU.id !== (null === dU || void 0 === dU ? void 0 : dU.sessionId)) {
          var sU, hU, DU, vU, AU, nU;
          XU = Zp({
            sessionId: (null === aU || void 0 === aU ? void 0 : aU.reset) ? void 0 : null !== (sU = null === EU || void 0 === EU ? void 0 : EU.id) && void 0 !== sU ? sU : null === (hU = pU.session) || void 0 === hU ? void 0 : hU.id,
            isSampled: Mp(this)
          }, this);
          const UU = XU.sessionId,
            MU = aU && HU ? null === dU || void 0 === dU || null === (DU = dU.sessionMeta) || void 0 === DU ? void 0 : DU.overrides : void 0,
            KU = MU ? Ap(Ap({}, null === (vU = pU.session) || void 0 === vU ? void 0 : vU.overrides), MU) : null === (AU = pU.session) || void 0 === AU ? void 0 : AU.overrides;
          XU.sessionMeta = Ap({
            id: UU,
            attributes: Ap({
              isSampled: XU.isSampled.toString()
            }, null === (nU = pU.session) || void 0 === nU ? void 0 : nU.attributes)
          }, KU ? {
            overrides: KU
          } : {}), cU = Rp
        } else {
          var MU, KU;
          const UU = null === dU || void 0 === dU ? void 0 : dU.sessionId;
          XU = Zp({
            sessionId: UU,
            isSampled: dU.isSampled || !1,
            started: null === dU || void 0 === dU ? void 0 : dU.started
          }, this);
          const aU = null === dU || void 0 === dU ? void 0 : dU.sessionMeta,
            EU = Ap(Ap({}, null === (MU = pU.session) || void 0 === MU ? void 0 : MU.overrides), null === aU || void 0 === aU ? void 0 : aU.overrides);
          XU.sessionMeta = Ap(Ap({}, pU.session), {}, {
            id: UU,
            attributes: Ap(Ap(Ap({}, null === (KU = pU.session) || void 0 === KU ? void 0 : KU.attributes), null === aU || void 0 === aU ? void 0 : aU.attributes), {}, {
              isSampled: XU.isSampled.toString()
            }),
            overrides: EU
          }), cU = Fp
        }
        var VU;
        if (EU && (XU.sessionMeta = Ap(Ap({}, XU.sessionMeta), {}, {
            attributes: Ap(Ap(Ap({}, null === (VU = XU.sessionMeta) || void 0 === VU ? void 0 : VU.attributes), EU.attributes), {}, {
              isSampled: XU.isSampled.toString()
            })
          }), EU.overrides)) {
          const UU = (null === aU || void 0 === aU ? void 0 : aU.inheritOverrides) ? Ap(Ap({}, XU.sessionMeta.overrides), EU.overrides) : EU.overrides;
          Object.keys(UU).length > 0 ? XU.sessionMeta.overrides = UU : delete XU.sessionMeta.overrides
        }
        return {
          initialSession: XU,
          lifecycleType: cU
        }
      }
      registerBeforeSendHook(UU) {
        var pU;
        this.beforeSendHook = pU => {
          var aU, EU;
          const cU = null === (aU = pU.meta.session) || void 0 === aU ? void 0 : aU.id;
          cU && !this.transports.isPaused() && UU(cU);
          const XU = null === (EU = pU.meta.session) || void 0 === EU ? void 0 : EU.attributes;
          if (XU && "true" === (null === XU || void 0 === XU ? void 0 : XU.isSampled)) {
            var dU;
            let UU = JSON.parse(JSON.stringify(pU));
            const aU = null === (dU = UU.meta.session) || void 0 === dU ? void 0 : dU.attributes;
            var HU;
            if (null === aU || void 0 === aU || delete aU.isSampled, 0 === Object.keys(null !== aU && void 0 !== aU ? aU : {}).length) null === (HU = UU.meta.session) || void 0 === HU || delete HU.attributes;
            return UU
          }
          return null
        }, null === (pU = this.transports) || void 0 === pU || pU.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var UU;
        this.logDebug("init session instrumentation");
        const pU = document.prerendering;
        var aU;
        if ((null === (UU = this.config.sessionTracking) || void 0 === UU ? void 0 : UU.enabled) && (pU || this.prerenderSession)) return null !== (aU = this.prerenderSession) && void 0 !== aU || (this.prerenderSession = new yp(this.metas, this.transports, (UU => {
          this.prerenderSession = void 0, this.initializeSession(UU)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(UU) {
        const pU = this.config.sessionTracking;
        if (null === pU || void 0 === pU ? void 0 : pU.enabled) {
          var aU, EU;
          const cU = kp(pU),
            XU = new cU(this);
          this.isAdoptingSession = XU.isAdopting, this.registerBeforeSendHook(XU.recordActivity);
          const {
            initialSession: dU,
            lifecycleType: HU
          } = this.createInitialSession(cU, pU, UU);
          cU.storeUserSession(dU);
          const sU = dU.sessionMeta;
          this.notifiedSession = sU, this.api.setSession(sU), this.captureListener = () => {
            this.transports.isPaused() || XU.updateSession({
              refreshActivity: !1
            })
          }, null === (aU = (EU = this.metas).addCaptureListener) || void 0 === aU || aU.call(EU, this.captureListener), HU === Rp && this.api.pushEvent(Rp, {}, void 0, {
            skipDedupe: !0
          }), HU === Fp && this.api.pushEvent(Fp, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var UU, pU, aU;
        (null === (UU = this.prerenderSession) || void 0 === UU || UU.destroy(), this.captureListener) && (null === (pU = (aU = this.metas).removeCaptureListener) || void 0 === pU || pU.call(aU, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Da(UU, pU, aU, EU) {
      const cU = {
        filename: UU || document.location.href,
        function: pU || "?"
      };
      return void 0 !== aU && (cU.lineno = aU), void 0 !== EU && (cU.colno = EU), cU
    }
    const va = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Aa = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      na = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Ma = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ka = "safari-extension",
      Va = "safari-web-extension",
      ba = /Minified React error #\d+;/i;

    function Ca(UU, pU) {
      const aU = null === UU || void 0 === UU ? void 0 : UU.includes(Ka),
        EU = !aU && (null === UU || void 0 === UU ? void 0 : UU.includes("safari-web-extension"));
      return aU || EU ? [(null === UU || void 0 === UU ? void 0 : UU.includes("@")) ? UU.split("@")[0] : UU, aU ? `${Ka}:${pU}` : `${Va}:${pU}`] : [UU, pU]
    }
    const ra = 1024;

    function Ta(UU) {
      let pU = [];
      UU.stacktrace ? pU = UU.stacktrace.split("\n").filter(((UU, pU) => pU % 2 === 0)) : UU.stack && (pU = UU.stack.split("\n"));
      const aU = pU.reduce(((pU, aU, EU) => {
        if (aU.length > ra) return pU;
        let cU, XU, dU, HU, sU;
        if (cU = va.exec(aU)) {
          if (XU = cU[1], dU = cU[2], HU = cU[3], sU = cU[4], null === dU || void 0 === dU ? void 0 : dU.startsWith("eval")) {
            const UU = Aa.exec(dU);
            UU && (dU = UU[1], HU = UU[2], sU = UU[3])
          }
          dU = (null === dU || void 0 === dU ? void 0 : dU.startsWith("address at ")) ? dU.substring(11) : dU, [XU, dU] = Ca(XU, dU)
        } else if (cU = na.exec(aU)) {
          if (XU = cU[1], dU = cU[3], HU = cU[4], sU = cU[5], dU && dU.includes(" > eval")) {
            const UU = Ma.exec(dU);
            UU && (XU = XU || "eval", dU = UU[1], HU = UU[2])
          } else 0 === EU && !sU && lU(UU.columnNumber) && (sU = String(UU.columnNumber + 1));
          [XU, dU] = Ca(XU, dU)
        }
        return (dU || XU) && pU.push(Da(dU, XU, HU ? Number(HU) : void 0, sU ? Number(sU) : void 0)), pU
      }), []);
      return ba.test(UU.message) ? aU.slice(1) : aU
    }

    function fa(UU) {
      return {
        frames: Ta(UU)
      }
    }
    const Wa = "http-request-start",
      qa = "http-request-end";
    var la = class UU {
      constructor() {
        this.subscribers = []
      }
      subscribe(UU) {
        return this.subscribers.push(UU), {
          unsubscribe: () => this.unsubscribe(UU)
        }
      }
      unsubscribe(UU) {
        this.subscribers = this.subscribers.filter((pU => pU !== UU))
      }
      notify(UU) {
        this.subscribers.forEach((pU => pU(UU)))
      }
      first() {
        const pU = new UU,
          aU = UU => {
            pU.notify(UU), EU.unsubscribe()
          },
          EU = this.subscribe(aU),
          cU = pU.unsubscribe.bind(pU);
        return this.withUnsubscribeOverride(pU, cU, aU)
      }
      takeWhile(pU) {
        const aU = new UU,
          EU = UU => {
            pU(UU) ? aU.notify(UU) : aU.unsubscribe(EU)
          };
        this.subscribe(EU);
        const cU = aU.unsubscribe.bind(aU);
        return this.withUnsubscribeOverride(aU, cU, EU)
      }
      filter(pU) {
        const aU = new UU,
          EU = UU => {
            pU(UU) && aU.notify(UU)
          };
        this.subscribe(EU);
        const cU = aU.unsubscribe.bind(aU);
        return this.withUnsubscribeOverride(aU, cU, EU)
      }
      merge() {
        const pU = new UU,
          aU = [];
        for (var EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
        cU.forEach((UU => {
          const EU = UU.subscribe((UU => {
            pU.notify(UU)
          }));
          aU.push(EU)
        }));
        const dU = pU.unsubscribeAll.bind(pU);
        return pU.unsubscribe = () => {
          aU.forEach((UU => UU.unsubscribe())), dU()
        }, pU
      }
      withUnsubscribeOverride(UU, pU, aU) {
        return UU.unsubscribe = UU => {
          pU(UU), this.unsubscribe(aU)
        }, UU
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Ra = function(UU) {
      return UU.TRACE = "trace", UU.DEBUG = "debug", UU.INFO = "info", UU.LOG = "log", UU.WARN = "warn", UU.ERROR = "error", UU
    }({});
    const Fa = "log",
      Pa = ["trace", "debug", "info", "log", "warn", "error"];
    let Ia, Za = !1;

    function xa(UU) {
      if (Ia || (Ia = new la), !Za) {
        const pU = null !== UU && void 0 !== UU ? UU : Xa;
        Pa.forEach((UU => {
          console[UU] = function() {
            for (var aU, EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
            Ia.notify({
              type: "console",
              level: UU,
              args: cU
            }), null === (aU = pU[UU]) || void 0 === aU || aU.apply(console, cU)
          }
        })), Za = !0
      }
      return Ia
    }
    const za = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Ba = "Error",
      ua = UU => UU.map((UU => IU(UU) ? ip(UU) : String(UU))).join(" ");

    function Ya(UU) {
      var pU, aU;
      const EU = UU.match(za),
        cU = null !== (pU = null === EU || void 0 === EU ? void 0 : EU[1]) && void 0 !== pU ? pU : Ba;
      return [null !== (aU = null === EU || void 0 === EU ? void 0 : EU[2]) && void 0 !== aU ? aU : UU, cU]
    }

    function Na(UU) {
      let pU, aU, EU, cU, XU = [];
      if (SU(UU) && UU.error) pU = UU.error.message, aU = UU.error.name, XU = Ta(UU.error);
      else if ((EU = iU(UU)) || jU(UU)) {
        const {
          name: cU,
          message: XU
        } = UU;
        aU = null !== cU && void 0 !== cU ? cU : EU ? "DOMError" : "DOMException", pU = XU ? `${aU}: ${XU}` : aU
      } else GU(UU) ? (aU = UU.name, pU = UU.message, XU = Ta(UU)) : (IU(UU) || (cU = NU(UU))) && (aU = cU ? UU.constructor.name : void 0, pU = `Non-Error exception captured with keys: ${Object.keys(UU)}`);
      return [pU, aU, XU]
    }

    function La(UU) {
      const [pU, aU, EU, cU, XU] = UU;
      let dU, HU, sU = [];
      const hU = qU(pU),
        DU = Da(aU, "?", EU, cU);
      return XU || !hU ? ([dU, HU, sU] = Na(null !== XU && void 0 !== XU ? XU : pU), 0 === sU.length && (sU = [DU])) : hU && ([dU, HU] = Ya(pU), sU = [DU]), {
        value: dU,
        type: HU,
        stackFrames: sU
      }
    }

    function Ga(UU, pU) {
      return GU(UU[0]) ? La(UU) : {
        value: pU(UU)
      }
    }
    const Sa = UU => UU.map((UU => {
      try {
        return String(UU)
      } catch (pU) {
        return ""
      }
    })).join(" ");
    var ia = class UU extends Ha {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = sa, this.errorSerializer = Sa
      }
      initialize() {
        var pU, aU;
        const EU = this.config.consoleInstrumentation,
          cU = (null === EU || void 0 === EU ? void 0 : EU.serializeErrors) || !!(null === EU || void 0 === EU ? void 0 : EU.errorSerializer);
        this.errorSerializer = cU ? null !== (pU = null === EU || void 0 === EU ? void 0 : EU.errorSerializer) && void 0 !== pU ? pU : ua : Sa;
        const XU = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.disabledLevels) && void 0 !== aU ? aU : UU.defaultDisabledLevels,
          dU = xa(this.unpatchedConsole);
        this.subscription = dU.subscribe((pU => {
          let {
            level: aU,
            args: cU
          } = pU;
          if (!XU.includes(aU)) try {
            if (aU !== Ra.ERROR || (null === EU || void 0 === EU ? void 0 : EU.consoleErrorAsLog))
              if (aU === Ra.ERROR && (null === EU || void 0 === EU ? void 0 : EU.consoleErrorAsLog)) {
                const {
                  value: pU,
                  type: EU,
                  stackFrames: XU
                } = Ga(cU, this.errorSerializer);
                this.api.pushLog(pU ? [UU.consoleErrorPrefix + pU] : cU, {
                  level: aU,
                  context: {
                    value: null !== pU && void 0 !== pU ? pU : "",
                    type: null !== EU && void 0 !== EU ? EU : "",
                    stackFrames: (null === XU || void 0 === XU ? void 0 : XU.length) ? ua(XU) : ""
                  }
                })
              } else this.api.pushLog(cU, {
                level: aU
              });
            else {
              const {
                value: pU,
                type: aU,
                stackFrames: EU
              } = Ga(cU, this.errorSerializer);
              if (pU && !aU && !EU) return void this.api.pushError(new Error(UU.consoleErrorPrefix + pU));
              this.api.pushError(new Error(UU.consoleErrorPrefix + pU), {
                type: aU,
                stackFrames: EU
              })
            }
          } catch (dU) {
            this.logError(dU)
          }
        }))
      }
      destroy() {
        var UU;
        null === (UU = this.subscription) || void 0 === UU || UU.unsubscribe(), this.subscription = void 0
      }
    };

    function ja(UU) {
      const pU = window.onerror;
      window.onerror = function() {
        for (var aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
        try {
          const {
            value: pU,
            type: aU,
            stackFrames: cU
          } = La(EU), XU = EU[4];
          if (pU) {
            const EU = {
              type: aU,
              stackFrames: cU
            };
            null != XU && (EU.originalError = XU), UU.pushError(new Error(pU), EU)
          }
        } finally {
          null === pU || void 0 === pU || pU.apply(window, EU)
        }
      }
    }
    ia.defaultDisabledLevels = [Ra.DEBUG, Ra.TRACE, Ra.LOG], ia.consoleErrorPrefix = "console.error: ";
    const ea = [];

    function Qa(UU) {
      const pU = pU => {
        var aU;
        let EU, cU, XU = pU;
        if (XU.reason) XU = pU.reason;
        else if (null === (aU = pU.detail) || void 0 === aU ? void 0 : aU.reason) {
          var dU;
          XU = null === (dU = pU.detail) || void 0 === dU ? void 0 : dU.reason
        }
        let HU = [];
        uU(XU) ? (EU = `Non-Error promise rejection captured with value: ${String(XU)}`, cU = "UnhandledRejection") : [EU, cU, HU] = Na(XU), EU && UU.pushError(new Error(EU), {
          type: cU,
          stackFrames: HU
        })
      };
      window.addEventListener("unhandledrejection", pU), ea.push(pU)
    }
    var ta = class extends Ha {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = sa
      }
      initialize() {
        this.logDebug("Initializing"), ja(this.api), Qa(this.api)
      }
    };
    const Ja = "unknown";
    var ya = class extends Ha {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = sa, this.waitingForActivation = !1, this.sendViewChangedEvent = UU => {
          var pU;
          if (this.waitingForActivation || document.prerendering) return;
          const aU = UU.view;
          if (aU && aU.name !== (null === (pU = this.notifiedView) || void 0 === pU ? void 0 : pU.name)) {
            var EU, cU, XU;
            const UU = null !== (EU = null === (cU = this.notifiedView) || void 0 === cU ? void 0 : cU.name) && void 0 !== EU ? EU : Ja;
            this.notifiedView = aU, this.api.pushEvent(lp, {
              fromView: UU,
              toView: null !== (XU = aU.name) && void 0 !== XU ? XU : Ja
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
    class ka {
      t;
      o = 0;
      i = [];
      l(UU) {
        if (UU.hadRecentInput) return;
        const pU = this.i[0],
          aU = this.i.at(-1);
        this.o && pU && aU && UU.startTime - aU.startTime < 1e3 && UU.startTime - pU.startTime < 5e3 ? (this.o += UU.value, this.i.push(UU)) : (this.o = UU.value, this.i = [UU]), this.t?.(UU)
      }
    }
    const oa = () => {
        const UU = performance.getEntriesByType("navigation")[0];
        if (UU && UU.responseStart > 0 && UU.responseStart < performance.now()) return UU
      },
      ga = UU => {
        if ("loading" === document.readyState) return "loading";
        const pU = oa();
        if (pU) {
          if (UU < pU.domInteractive) return "loading";
          if (0 === pU.domContentLoadedEventStart || UU < pU.domContentLoadedEventStart) return "dom-interactive";
          if (0 === pU.domComplete || UU < pU.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      ma = UU => {
        const pU = UU.nodeName;
        return 1 === UU.nodeType ? pU.toLowerCase() : pU.toUpperCase().replace(/^#/, "")
      },
      wa = UU => {
        let pU = "";
        try {
          for (; 9 !== UU?.nodeType;) {
            const aU = UU,
              EU = aU.id ? "#" + aU.id : [ma(aU), ...Array.from(aU.classList ?? []).sort()].join(".");
            if (pU.length + EU.length > 99) return pU || EU;
            if (pU = pU ? EU + ">" + pU : EU, aU.id) break;
            UU = aU.parentNode
          }
        } catch {}
        return pU
      },
      Oa = new WeakMap;

    function UE(UU, pU) {
      let aU = Oa.get(pU);
      return aU || (aU = new WeakMap, Oa.set(pU, aU)), aU.get(UU) || aU.set(UU, new pU), aU.get(UU)
    }
    let pE = -1;
    const aE = () => pE,
      EE = UU => {
        addEventListener("pageshow", (pU => {
          pU.persisted && (pE = pU.timeStamp, UU(pU))
        }), !0)
      },
      cE = (UU, pU, aU, EU) => {
        let cU, XU;
        return dU => {
          pU.value >= 0 && (dU || EU) && (XU = pU.value - (cU ?? 0), (XU || void 0 === cU) && (cU = pU.value, pU.delta = XU, pU.rating = ((UU, pU) => UU > pU[1] ? "poor" : UU > pU[0] ? "needs-improvement" : "good")(pU.value, aU), UU(pU)))
        }
      },
      XE = UU => {
        requestAnimationFrame((() => requestAnimationFrame((() => UU()))))
      },
      dE = () => oa()?.activationStart ?? 0;
    let HE = -1;
    const sE = new Set,
      hE = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      DE = UU => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === UU.type)
            for (const UU of sE) UU();
          isFinite(HE) || (HE = "visibilitychange" === UU.type ? UU.timeStamp : 0, removeEventListener("prerenderingchange", DE, !0))
        }
      },
      vE = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (HE = 1 / 0), HE < 0) {
          const UU = dE(),
            pU = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((pU => "hidden" === pU.name && pU.startTime >= UU))?.startTime;
          HE = pU ?? hE(), addEventListener("visibilitychange", DE, !0), addEventListener("prerenderingchange", DE, !0), EE((() => {
            setTimeout((() => {
              HE = hE()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return HE
          },
          onHidden(UU) {
            sE.add(UU)
          }
        }
      },
      AE = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          aU = arguments.length > 2 ? arguments[2] : void 0,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cU = arguments.length > 4 ? arguments[4] : void 0,
          XU = arguments.length > 5 ? arguments[5] : void 0,
          dU = arguments.length > 6 ? arguments[6] : void 0;
        const HU = oa(),
          sU = HU?.navigationId || 0;
        let hU = "navigate";
        return aU ? hU = aU : aE() >= 0 ? hU = "back-forward-cache" : HU && (document.prerendering || dE() > 0 ? hU = "prerender" : document.wasDiscarded ? hU = "restore" : HU.type && (hU = HU.type.replace(/_/g, "-"))), {
          name: UU,
          value: pU,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: hU,
          navigationId: EU || sU,
          navigationInteractionId: cU,
          navigationURL: XU || HU?.name,
          navigationStartTime: dU || 0
        }
      },
      nE = function(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const EU = UU.filter((UU => PerformanceObserver.supportedEntryTypes.includes(UU)));
          if (EU.length > 0) {
            const UU = new PerformanceObserver((UU => {
              queueMicrotask((() => {
                const aU = UU.getEntries();
                EU.length > 1 && aU.sort(((UU, pU) => UU.startTime + UU.duration - (pU.startTime + pU.duration))), pU(aU)
              }))
            }));
            for (const pU of EU) UU.observe({
              type: pU,
              buffered: !0,
              ...aU
            });
            return UU
          }
        } catch {}
      },
      ME = UU => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && UU && UU.reportSoftNavs,
      KE = (UU, pU) => {
        if (UU.set(pU.navigationId, pU), UU.size > 2) {
          const pU = UU.keys().next().value;
          void 0 !== pU && UU.delete(pU)
        }
      },
      VE = UU => {
        let pU = !1;
        return () => {
          pU || (UU(), pU = !0)
        }
      };
    class bE {
      u
    }
    const CE = UU => {
        document.prerendering ? addEventListener("prerenderingchange", UU, !0) : UU()
      },
      rE = [1800, 3e3],
      TE = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = ME(pU);
        CE((() => {
          const EU = UE(pU, bE),
            cU = vE();
          let XU, dU = AE("FCP");
          const HU = nE(["paint"], (UU => {
            for (const pU of UU) "first-contentful-paint" === pU.name && (HU.disconnect(), pU.startTime < cU.firstHiddenTime && (dU.value = Math.max(pU.startTime - dE(), 0), dU.entries.push(pU), dU.navigationId = pU.navigationId || dU.navigationId, XU(!0)))
          }));
          HU && (XU = cE(UU, dU, rE, pU.reportAllChanges), EE((aU => {
            dU = AE("FCP", -1, "back-forward-cache", dU.navigationId, dU.navigationInteractionId, dU.navigationURL, aE()), XU = cE(UU, dU, rE, pU.reportAllChanges), XE((() => {
              dU.value = performance.now() - aU.timeStamp, XU(!0)
            }))
          }))), aU && nE(["soft-navigation"], (aU => {
            aU.forEach((aU => {
              EU.u && aU.navigationId && KE(EU.u, aU);
              const cU = Math.max((aU.presentationTime || aU.paintTime || 0) - aU.startTime, 0);
              dU = AE("FCP", cU, "soft-navigation", aU.navigationId, aU.interactionId, aU.name, aU.startTime), XU = cE(UU, dU, rE, pU.reportAllChanges), XU(!0)
            }))
          }), pU)
        }))
      },
      fE = [.1, .25],
      WE = UU => UU.find((UU => 1 === UU.node?.nodeType)) || UU[0],
      qE = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = UE(pU = Object.assign({}, pU), ka),
          EU = new WeakMap;
        aU.t = UU => {
            if (UU?.sources?.length) {
              const aU = WE(UU.sources),
                cU = aU?.node;
              if (cU) {
                const UU = pU.generateTarget?.(cU) ?? wa(cU);
                EU.set(aU, UU)
              }
            }
          },
          function(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const aU = vE();
            TE(VE((() => {
              let EU, cU = AE("CLS", 0);
              const XU = UE(pU, ka),
                dU = (aU, dU, HU, sU, hU) => {
                  cU = AE("CLS", 0, aU, dU, HU, sU, hU), XU.o = 0, EU = cE(UU, cU, fE, pU.reportAllChanges)
                },
                HU = function() {
                  let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  XU.o > cU.value && (cU.value = XU.o, cU.entries = XU.i), EU(UU)
                },
                sU = UU => {
                  HU(!0), dU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime)
                },
                hU = UU => {
                  for (const pU of UU) "soft-navigation" !== pU.entryType ? XU.l(pU) : sU(pU);
                  HU()
                },
                DU = ["layout-shift"];
              ME(pU) && DU.push("soft-navigation");
              const vU = nE(DU, hU);
              vU && (EU = cE(UU, cU, fE, pU.reportAllChanges), aU.onHidden((() => {
                hU(vU.takeRecords()), EU(!0)
              })), EE((() => {
                dU("back-forward-cache", cU.navigationId, cU.navigationInteractionId, cU.navigationURL, aE()), XE(EU)
              })), setTimeout(EU))
            })))
          }((pU => {
            UU((UU => {
              let pU = {};
              if (UU.entries.length) {
                const aU = UU.entries.reduce(((UU, pU) => UU.value > pU.value ? UU : pU));
                if (aU?.sources?.length) {
                  const UU = WE(aU.sources);
                  UU && (pU = {
                    largestShiftTarget: EU.get(UU),
                    largestShiftTime: aU.startTime,
                    largestShiftValue: aU.value,
                    largestShiftSource: UU,
                    largestShiftEntry: aU,
                    loadState: ga(aU.startTime)
                  })
                }
              }
              return Object.assign(UU, {
                attribution: pU
              })
            })(pU))
          }), pU)
      },
      lE = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = UE(pU = Object.assign({}, pU), bE);
        ME(pU) && (aU.u = new Map), TE((pU => {
          UU((UU => {
            let pU = {
              timeToFirstByte: 0,
              firstByteToFCP: UU.value,
              loadState: ga(aE())
            };
            if ("soft-navigation" !== UU.navigationType) {
              if (UU.entries.length) {
                const aU = oa(),
                  EU = UU.entries.at(-1);
                if (aU) {
                  const cU = aU.responseStart,
                    XU = aU.activationStart || 0,
                    dU = Math.max(0, cU - XU);
                  pU = {
                    timeToFirstByte: dU,
                    firstByteToFCP: UU.value - dU,
                    loadState: ga(UU.entries[0].startTime),
                    navigationEntry: aU,
                    fcpEntry: EU
                  }
                }
              }
            } else {
              const EU = aU.u?.get(UU.navigationId);
              EU && (pU = {
                timeToFirstByte: 0,
                firstByteToFCP: UU.value,
                loadState: "complete",
                navigationEntry: EU
              })
            }
            return Object.assign(UU, {
              attribution: pU
            })
          })(pU))
        }), pU)
      };
    let RE = 0,
      FE = 1 / 0,
      PE = 0;
    const IE = UU => {
      for (const pU of UU) pU.interactionId && (FE = Math.min(FE, pU.interactionId), PE = Math.max(PE, pU.interactionId), RE = PE ? (PE - FE) / 7 + 1 : 0)
    };
    let ZE;
    const xE = () => ZE ? RE : performance.interactionCount ?? 0;
    class zE {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return xE() - this.h
      }
      D() {
        this.h = xE(), this.v.length = 0, this.p.clear()
      }
      S(UU) {
        const pU = this.T(),
          aU = Math.min(this.v.length - 1, Math.floor(pU / 50));
        return !pU || -1 !== aU || "soft-navigation" !== UU && "back-forward-cache" !== UU ? this.v[aU] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(UU) {
        if (this.m?.(UU), !UU.interactionId) return;
        const pU = this.v.at(-1);
        let aU = this.p.get(UU.interactionId);
        if (aU || this.v.length < 10 || UU.duration > pU.k) {
          if (aU ? UU.duration > aU.k ? (aU.entries = [UU], aU.k = UU.duration) : UU.duration === aU.k && UU.startTime === aU.entries[0].startTime && aU.entries.push(UU) : (aU = {
              id: UU.interactionId,
              entries: [UU],
              k: UU.duration
            }, this.p.set(aU.id, aU), this.v.push(aU)), this.v.sort(((UU, pU) => pU.k - UU.k)), this.v.length > 10) {
            const UU = this.v.splice(10);
            for (const pU of UU) this.p.delete(pU.id)
          }
          this.M?.(aU)
        }
      }
    }
    const BE = UU => {
        const pU = "requestIdleCallback" in globalThis ? 1e3 : 0,
          aU = globalThis.requestIdleCallback || setTimeout,
          EU = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) UU();
        else {
          const cU = VE(UU);
          let XU = -1;
          const dU = () => {
            EU(XU), cU()
          };
          addEventListener("visibilitychange", dU, {
            once: !0,
            capture: !0
          }), XU = aU((() => {
            removeEventListener("visibilitychange", dU, {
              capture: !0
            }), cU()
          }), {
            timeout: pU
          })
        }
      },
      uE = [200, 500],
      YE = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = UE(pU = Object.assign({}, pU), zE);
        let EU = [],
          cU = [],
          XU = 0;
        const dU = new WeakMap,
          HU = new WeakMap;
        let sU = !1;
        const hU = () => {
            sU || (sU = !0, BE(DU))
          },
          DU = () => {
            const UU = new Set(aU.v.map((UU => dU.get(UU.entries[0])))),
              pU = cU.length - 10;
            cU = cU.filter(((aU, EU) => EU >= pU || UU.has(aU)));
            const HU = new Set;
            for (const aU of cU) {
              const UU = vU(aU.startTime, aU.processingEnd);
              for (const pU of UU) HU.add(pU)
            }
            const hU = EU.length - 10;
            EU = EU.filter(((UU, pU) => HU.has(UU) || pU >= hU && UU.startTime > XU)), sU = !1
          };
        aU.m = UU => {
          const aU = UU.startTime + UU.duration;
          let EU;
          XU = Math.max(XU, UU.processingEnd);
          for (let XU = cU.length - 1; XU >= 0; XU--) {
            const dU = cU[XU];
            if (Math.abs(aU - dU.renderTime) <= 8) {
              EU = dU, EU.startTime = Math.min(UU.startTime, EU.startTime), EU.processingStart = Math.min(UU.processingStart, EU.processingStart), EU.processingEnd = Math.max(UU.processingEnd, EU.processingEnd), pU.includeProcessedEventEntries && EU.entries.push(UU);
              break
            }
          }
          EU || (EU = {
            startTime: UU.startTime,
            processingStart: UU.processingStart,
            processingEnd: UU.processingEnd,
            renderTime: aU,
            entries: pU.includeProcessedEventEntries ? [UU] : []
          }, cU.push(EU)), UU.interactionId && dU.set(UU, EU), hU()
        }, aU.M = UU => {
          if (!HU.get(UU)) {
            const aU = UU.entries.find((UU => UU.target))?.target;
            if (aU) {
              const EU = pU.generateTarget?.(aU) ?? wa(aU);
              HU.set(UU, EU)
            } else {
              const pU = UU.entries.find((UU => UU.targetSelector))?.targetSelector;
              pU && HU.set(UU, pU)
            }
          }
        };
        const vU = (UU, pU) => {
            const aU = [];
            for (const cU of EU)
              if (!(cU.startTime + cU.duration < UU)) {
                if (cU.startTime > pU) break;
                aU.push(cU)
              } return aU
          },
          AU = UU => {
            if (0 === UU.entries.length) {
              const pU = UU.navigationStartTime || 0,
                aU = {
                  processedEventEntries: [],
                  longAnimationFrameEntries: [],
                  inputDelay: 0,
                  processingDuration: 0,
                  presentationDelay: UU.value,
                  loadState: ga(pU)
                };
              return Object.assign(UU, {
                attribution: aU
              })
            }
            const pU = UU.entries[0],
              EU = dU.get(pU),
              cU = Math.max(EU.processingStart, pU.startTime),
              XU = Math.max(pU.startTime + pU.duration, cU),
              sU = Math.min(EU.processingEnd, XU),
              hU = EU.entries.sort(((UU, pU) => UU.processingStart - pU.processingStart)),
              DU = vU(pU.startTime, sU),
              AU = aU.p.get(pU.interactionId),
              nU = {
                interactionTarget: HU.get(AU),
                interactionType: pU.name.startsWith("key") ? "keyboard" : "pointer",
                interactionTime: pU.startTime,
                nextPaintTime: XU,
                processedEventEntries: hU,
                longAnimationFrameEntries: DU,
                inputDelay: cU - pU.startTime,
                processingDuration: sU - cU,
                presentationDelay: XU - sU,
                loadState: ga(pU.startTime),
                longestScript: void 0,
                totalScriptDuration: void 0,
                totalStyleAndLayoutDuration: void 0,
                totalPaintDuration: void 0,
                totalUnattributedDuration: void 0
              };
            return (UU => {
              const pU = UU.interactionTime,
                aU = UU.nextPaintTime;
              if (!UU.longAnimationFrameEntries?.length || !pU || !aU) return;
              const EU = UU.inputDelay,
                cU = UU.processingDuration;
              let XU, dU, HU = 0,
                sU = 0,
                hU = 0,
                DU = 0;
              for (const nU of UU.longAnimationFrameEntries) {
                sU = sU + nU.startTime + nU.duration - nU.styleAndLayoutStart;
                for (const UU of nU.scripts) {
                  const aU = UU.startTime + UU.duration;
                  if (aU < pU) continue;
                  const hU = aU - Math.max(pU, UU.startTime),
                    vU = UU.duration ? hU / UU.duration * UU.forcedStyleAndLayoutDuration : 0;
                  HU += hU - vU, sU += vU, hU > DU && (dU = UU.startTime < pU + EU ? "input-delay" : UU.startTime >= pU + EU + cU ? "presentation-delay" : "processing-duration", XU = UU, DU = hU)
                }
              }
              const vU = UU.longAnimationFrameEntries.at(-1),
                AU = vU ? vU.startTime + vU.duration : 0;
              AU >= pU + EU + cU && (hU = aU - AU), XU && dU && (UU.longestScript = {
                entry: XU,
                subpart: dU,
                intersectingDuration: DU
              }), UU.totalScriptDuration = HU, UU.totalStyleAndLayoutDuration = sU, UU.totalPaintDuration = hU, UU.totalUnattributedDuration = aU - pU - HU - sU - hU
            })(nU), Object.assign(UU, {
              attribution: nU
            })
          };
        nE(["long-animation-frame"], (UU => {
            EU = EU.concat(UU), hU()
          }), pU),
          function(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const aU = vE();
            CE((() => {
              "interactionCount" in performance || ZE || (ZE = nE(["event"], IE, {
                durationThreshold: 0
              }));
              let EU, cU = AE("INP");
              const XU = UE(pU, zE),
                dU = (aU, dU, HU, sU, hU) => {
                  XU.D(), cU = AE("INP", -1, aU, dU, HU, sU, hU), EU = cE(UU, cU, uE, pU.reportAllChanges)
                },
                HU = () => {
                  const UU = XU.S(cU.navigationType);
                  UU && UU.k !== cU.value && (cU.value = UU.k, cU.entries = UU.entries, EU())
                },
                sU = UU => {
                  HU(), EU(!0), dU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime)
                },
                hU = function(UU) {
                  let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  BE((() => {
                    for (const pU of UU) "soft-navigation" !== pU.entryType ? XU.l(pU) : sU(pU);
                    HU(), pU && EU(!0)
                  }))
                },
                DU = ["event", "first-input"];
              ME(pU) && DU.push("soft-navigation");
              const vU = nE(DU, hU, {
                ...pU,
                durationThreshold: pU.durationThreshold ?? 40
              });
              EU = cE(UU, cU, uE, pU.reportAllChanges), vU && (aU.onHidden((() => {
                hU(vU.takeRecords(), !0)
              })), EE((() => {
                dU("back-forward-cache", cU.navigationId, cU.navigationInteractionId, cU.navigationURL, aE())
              })))
            }))
          }((pU => {
            UU(AU(pU))
          }), pU)
      };
    class NE {
      m;
      u;
      l(UU) {
        this.m?.(UU)
      }
    }
    const LE = [2500, 4e3];
    let GE = 50;
    const SE = [];
    nE(["resource"], (UU => {
      for (const pU of UU) SE.push(pU), SE.length > GE && SE.shift()
    }));
    const iE = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        null != (pU = Object.assign({}, pU)).resourceBufferSize && (GE = pU.resourceBufferSize);
        const aU = UE(pU, NE),
          EU = new WeakMap;
        ME(pU) && (aU.u = new Map), aU.m = UU => {
            const aU = UU.element;
            if (aU) {
              const cU = pU.generateTarget?.(aU) ?? wa(aU);
              EU.set(UU, cU)
            } else UU.id && EU.set(UU, `#${UU.id}`)
          },
          function(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              aU = !1;
            const EU = ME(pU);
            CE((() => {
              let cU, XU = vE(),
                dU = AE("LCP");
              const HU = UE(pU, NE),
                sU = (EU, HU, sU, hU, DU) => {
                  dU = AE("LCP", -1, EU, HU, sU, hU, DU), cU = cE(UU, dU, LE, pU.reportAllChanges), aU = !1, "soft-navigation" === EU && (XU = vE(!0))
                },
                hU = UU => {
                  HU.u && UU.navigationId && KE(HU.u, UU), aU || cU(!0), sU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime);
                  const pU = UU.getLargestInteractionContentfulPaint?.();
                  pU && DU([pU])
                },
                DU = UU => {
                  pU.reportAllChanges || EU || (UU = UU.slice(-1));
                  for (const pU of UU) {
                    if (!pU) continue;
                    if ("soft-navigation" === pU.entryType) {
                      hU(pU);
                      continue
                    }
                    let UU = 0,
                      aU = [],
                      EU = pU.startTime;
                    if ("largest-contentful-paint" === pU.entryType) UU = Math.max(pU.startTime - dE(), 0), HU.l(pU), aU = [pU];
                    else if ("interaction-contentful-paint" === pU.entryType) {
                      const cU = pU;
                      if (!dU.navigationId) continue;
                      if ("interactionId" in cU && cU.interactionId != dU.navigationInteractionId) continue;
                      EU = cU.largestContentfulPaint?.renderTime || 0, UU = Math.max(EU - pU.startTime, 0), cU.largestContentfulPaint && (HU.l(cU.largestContentfulPaint), aU = [cU.largestContentfulPaint])
                    }
                    EU < XU.firstHiddenTime && (dU.value = UU, dU.entries = aU, cU())
                  }
                },
                vU = ["largest-contentful-paint"];
              EU && vU.push("interaction-contentful-paint", "soft-navigation");
              const AU = nE(vU, DU);
              if (AU) {
                cU = cE(UU, dU, LE, pU.reportAllChanges);
                const XU = ["keydown", "click", "visibilitychange"],
                  HU = UU => {
                    if (UU.isTrusted && !aU) {
                      const UU = dU.id;
                      BE((() => {
                        if (!aU) {
                          if (!EU) {
                            AU.disconnect();
                            for (const UU of XU) removeEventListener(UU, HU, {
                              capture: !0
                            })
                          }
                          UU === dU.id && (aU = !0, cU(!0))
                        }
                      }))
                    }
                  };
                for (const UU of XU) addEventListener(UU, HU, {
                  capture: !0
                });
                EE((EU => {
                  sU("back-forward-cache", dU.navigationId, dU.navigationInteractionId, dU.navigationURL, aE()), cU = cE(UU, dU, LE, pU.reportAllChanges), XE((() => {
                    dU.value = performance.now() - EU.timeStamp, aU = !0, cU(!0)
                  }))
                }))
              }
            }))
          }((pU => {
            UU((UU => {
              let pU = {
                timeToFirstByte: 0,
                resourceLoadDelay: 0,
                resourceLoadDuration: 0,
                elementRenderDelay: UU.value
              };
              if (UU.entries.length) {
                const cU = UU.entries.at(-1),
                  XU = UU => UU.name === cU.url && (UU.requestStart || UU.startTime) <= cU.startTime,
                  dU = cU.url && (SE.findLast(XU) || performance.getEntriesByType("resource").findLast(XU));
                let HU;
                pU.target = EU.get(cU), pU.lcpEntry = cU, cU.url && (pU.url = cU.url), dU && (pU.lcpResourceEntry = dU);
                let sU = 0,
                  hU = 0;
                if ("soft-navigation" !== UU.navigationType ? (HU = oa(), sU = HU?.activationStart ?? 0, hU = HU?.responseStart ?? 0) : (sU = UU.navigationStartTime || 0, HU = aU.u?.get(UU.navigationId)), HU) {
                  const aU = Math.max(0, hU - sU),
                    EU = Math.max(aU, dU ? (dU.requestStart || dU.startTime) - sU : 0),
                    cU = Math.min(UU.value, Math.max(EU, dU ? dU.responseEnd - sU : 0));
                  pU = {
                    ...pU,
                    timeToFirstByte: aU,
                    resourceLoadDelay: EU - aU,
                    resourceLoadDuration: cU - EU,
                    elementRenderDelay: UU.value - cU,
                    navigationEntry: HU
                  }
                }
              }
              return Object.assign(UU, {
                attribution: pU
              })
            })(pU))
          }), pU)
      },
      jE = [800, 1800],
      eE = UU => {
        document.prerendering ? CE((() => eE(UU))) : "complete" !== document.readyState ? addEventListener("load", (() => eE(UU)), !0) : setTimeout(UU)
      },
      QE = function(UU) {
        ! function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const aU = ME(pU);
          let EU = AE("TTFB"),
            cU = cE(UU, EU, jE, pU.reportAllChanges);
          eE((() => {
            const XU = oa();
            if (XU) {
              const dU = XU.responseStart;
              EU.value = Math.max(dU - dE(), 0), EU.entries = [XU], cU(!0), EE((() => {
                EU = AE("TTFB", 0, "back-forward-cache", EU.navigationId, EU.navigationInteractionId, EU.navigationURL, aE()), cU = cE(UU, EU, jE, pU.reportAllChanges), cU(!0)
              })), aU && nE(["soft-navigation"], (aU => {
                aU.forEach((aU => {
                  aU.navigationId && (EU = AE("TTFB", 0, "soft-navigation", aU.navigationId, aU.interactionId, aU.name, aU.startTime), EU.entries = [aU], cU = cE(UU, EU, jE, pU.reportAllChanges), cU(!0))
                }))
              }), pU)
            }
          }))
        }((pU => {
          UU((UU => {
            const pU = UU.entries[0];
            let aU = {
              waitingDuration: 0,
              cacheDuration: 0,
              dnsDuration: 0,
              connectionDuration: 0,
              requestDuration: 0,
              navigationEntry: pU
            };
            if (UU.entries.length && pU instanceof PerformanceNavigationTiming) {
              const EU = pU.activationStart || 0,
                cU = Math.max((pU.workerStart || pU.fetchStart || 0) - EU, 0),
                XU = Math.max(pU.domainLookupStart - EU, 0),
                dU = Math.max(pU.connectStart - EU, 0),
                HU = Math.max(pU.connectEnd - EU, 0);
              aU = {
                waitingDuration: cU,
                cacheDuration: XU - cU,
                dnsDuration: dU - XU,
                connectionDuration: HU - dU,
                requestDuration: UU.value - HU,
                navigationEntry: pU
              }
            }
            return Object.assign(UU, {
              attribution: aU
            })
          })(pU))
        }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
      },
      tE = "load_state",
      JE = "time_to_first_byte";
    var yE = class {
        constructor(UU, pU) {
          this.corePushMeasurement = UU, this.webVitalConfig = pU
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var UU;
          qE((UU => {
            const {
              loadState: pU,
              largestShiftValue: aU,
              largestShiftTime: EU,
              largestShiftTarget: cU
            } = UU.attribution, XU = this.buildInitialValues(UU);
            this.addIfPresent(XU, "largest_shift_value", aU), this.addIfPresent(XU, "largest_shift_time", EU);
            const dU = this.buildInitialContext(UU);
            this.addIfPresent(dU, tE, pU), this.addIfPresent(dU, "largest_shift_target", cU), this.pushMeasurement(XU, dU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureFCP() {
          var UU;
          lE((UU => {
            const {
              firstByteToFCP: pU,
              timeToFirstByte: aU,
              loadState: EU
            } = UU.attribution, cU = this.buildInitialValues(UU);
            this.addIfPresent(cU, "first_byte_to_fcp", pU), this.addIfPresent(cU, JE, aU);
            const XU = this.buildInitialContext(UU);
            this.addIfPresent(XU, tE, EU), this.pushMeasurement(cU, XU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureINP() {
          var UU;
          YE((UU => {
            var pU;
            const {
              interactionTime: aU,
              presentationDelay: EU,
              inputDelay: cU,
              processingDuration: XU,
              nextPaintTime: dU,
              loadState: HU,
              interactionTarget: sU,
              interactionType: hU,
              totalScriptDuration: DU,
              totalStyleAndLayoutDuration: vU,
              totalPaintDuration: AU,
              totalUnattributedDuration: nU,
              longestScript: MU
            } = UU.attribution, KU = this.buildInitialValues(UU);
            this.addIfPresent(KU, "interaction_time", aU), this.addIfPresent(KU, "presentation_delay", EU), this.addIfPresent(KU, "input_delay", cU), this.addIfPresent(KU, "processing_duration", XU), this.addIfPresent(KU, "next_paint_time", dU), this.addNumberIfDefined(KU, "total_script_duration", DU), this.addNumberIfDefined(KU, "total_style_and_layout_duration", vU), this.addNumberIfDefined(KU, "total_paint_duration", AU), this.addNumberIfDefined(KU, "total_unattributed_duration", nU), this.addNumberIfDefined(KU, "longest_script_intersecting_duration", null === MU || void 0 === MU ? void 0 : MU.intersectingDuration);
            const VU = this.buildInitialContext(UU);
            this.addIfPresent(VU, tE, HU), this.addIfPresent(VU, "interaction_target", sU), this.addIfPresent(VU, "interaction_type", hU), this.addIfPresent(VU, "longest_script_subpart", null === MU || void 0 === MU ? void 0 : MU.subpart), this.addIfPresent(VU, "longest_script_invoker_type", null === MU || void 0 === MU ? void 0 : MU.entry.invokerType), (null === (pU = this.webVitalConfig) || void 0 === pU ? void 0 : pU.trackAttributionSources) && (this.addIfPresent(VU, "longest_script_invoker", null === MU || void 0 === MU ? void 0 : MU.entry.invoker), this.addIfPresent(VU, "longest_script_source_url", null === MU || void 0 === MU ? void 0 : MU.entry.sourceURL), this.addIfPresent(VU, "longest_script_source_function_name", null === MU || void 0 === MU ? void 0 : MU.entry.sourceFunctionName), this.addIfPresent(VU, "longest_script_source_char_position", void 0 !== (null === MU || void 0 === MU ? void 0 : MU.entry.sourceCharPosition) ? String(MU.entry.sourceCharPosition) : void 0)), this.pushMeasurement(KU, VU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureLCP() {
          var UU;
          iE((UU => {
            var pU;
            const {
              elementRenderDelay: aU,
              resourceLoadDelay: EU,
              resourceLoadDuration: cU,
              timeToFirstByte: XU,
              target: dU,
              url: HU,
              lcpResourceEntry: sU
            } = UU.attribution, hU = this.buildInitialValues(UU);
            this.addIfPresent(hU, "element_render_delay", aU), this.addIfPresent(hU, "resource_load_delay", EU), this.addIfPresent(hU, "resource_load_duration", cU), this.addIfPresent(hU, JE, XU);
            const DU = this.buildInitialContext(UU);
            this.addIfPresent(DU, "element", dU), (null === (pU = this.webVitalConfig) || void 0 === pU ? void 0 : pU.trackAttributionSources) && (this.addIfPresent(DU, "resource_url", HU), this.addIfPresent(DU, "resource_delivery_type", null === sU || void 0 === sU ? void 0 : sU.deliveryType), this.addIfPresent(DU, "resource_initiator_type", null === sU || void 0 === sU ? void 0 : sU.initiatorType)), this.pushMeasurement(hU, DU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureTTFB() {
          var UU;
          QE((UU => {
            const {
              dnsDuration: pU,
              connectionDuration: aU,
              requestDuration: EU,
              waitingDuration: cU,
              cacheDuration: XU
            } = UU.attribution, dU = this.buildInitialValues(UU);
            this.addIfPresent(dU, "dns_duration", pU), this.addIfPresent(dU, "connection_duration", aU), this.addIfPresent(dU, "request_duration", EU), this.addIfPresent(dU, "waiting_duration", cU), this.addIfPresent(dU, "cache_duration", XU);
            const HU = this.buildInitialContext(UU);
            this.pushMeasurement(dU, HU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        buildInitialValues(UU) {
          return {
            [UU.name.toLowerCase()]: UU.value,
            delta: UU.delta
          }
        }
        buildInitialContext(UU) {
          var pU;
          const aU = null !== (pU = pp("com.grafana.faro.lastNavigationId", wU)) && void 0 !== pU ? pU : Ja;
          return {
            id: UU.id,
            rating: UU.rating,
            navigation_type: UU.navigationType,
            navigation_entry_id: aU
          }
        }
        pushMeasurement(UU, pU) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: UU
          }, {
            context: pU
          })
        }
        addIfPresent(UU, pU, aU) {
          aU && (UU[pU] = aU)
        }
        addNumberIfDefined(UU, pU, aU) {
          void 0 !== aU && (UU[pU] = aU)
        }
      },
      kE = class extends Ha {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = sa
        }
        initialize() {
          this.logDebug("Initializing"), new yE(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const oE = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function gE() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const pU of UU)
        if ("traceparent" === pU.name) {
          if (!oE.test(pU.description)) continue;
          const [, UU, aU] = pU.description.split("-");
          if (null != UU && null != aU) return {
            traceId: UU,
            spanId: aU
          };
          break
        }
    }

    function mE(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: aU,
        monoNow: EU
      } = pU;
      return Math.min(aU, aU - (EU - UU))
    }

    function wE(UU) {
      if ("complete" === document.readyState) UU();
      else {
        const pU = () => {
          "complete" === document.readyState && (UU(), document.removeEventListener("readystatechange", pU))
        };
        document.addEventListener("readystatechange", pU)
      }
    }

    function OE(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [aU, EU] of Object.entries(pU)) {
        const pU = UU[aU];
        return null != pU && (xU(EU) ? EU.includes(pU) : pU === EU)
      }
      return !0
    }

    function Uc(UU) {
      const {
        connectEnd: pU,
        connectStart: aU,
        decodedBodySize: EU,
        domainLookupEnd: cU,
        domainLookupStart: XU,
        duration: dU,
        encodedBodySize: HU,
        fetchStart: sU,
        initiatorType: hU,
        name: DU,
        nextHopProtocol: vU,
        redirectEnd: AU,
        redirectStart: nU,
        renderBlockingStatus: MU,
        requestStart: KU,
        responseEnd: VU,
        responseStart: bU,
        responseStatus: CU,
        secureConnectionStart: rU,
        transferSize: TU,
        workerStart: fU
      } = UU;
      return {
        name: DU,
        httpHost: Ec(DU),
        duration: cc(dU),
        tcpHandshakeTime: cc(pU - aU),
        dnsLookupTime: cc(cU - XU),
        tlsNegotiationTime: cc(pU - rU),
        responseStatus: cc(CU),
        redirectTime: cc(AU - nU),
        requestTime: cc(bU - KU),
        responseTime: cc(VU - bU),
        fetchTime: cc(VU - sU),
        serviceWorkerTime: cc(fU > 0 ? sU - fU : 0),
        decodedBodySize: cc(EU),
        encodedBodySize: cc(HU),
        cacheHitStatus: function() {
          let UU = "fullLoad";
          0 === TU ? EU > 0 && (UU = "cache") : null != CU ? 304 === CU && (UU = "conditionalFetch") : HU > 0 && TU < HU && (UU = "conditionalFetch");
          return UU
        }(),
        renderBlockingStatus: cc(MU),
        protocol: vU,
        initiatorType: hU,
        visibilityState: document.visibilityState,
        ttfb: cc(bU - KU),
        transferSize: cc(TU)
      }
    }

    function pc(UU) {
      const {
        activationStart: pU,
        domComplete: aU,
        domContentLoadedEventEnd: EU,
        domContentLoadedEventStart: cU,
        domInteractive: XU,
        fetchStart: dU,
        loadEventEnd: HU,
        loadEventStart: sU,
        responseStart: hU,
        type: DU
      } = UU, vU = ac();
      return Ap(Ap({}, Uc(UU)), {}, {
        pageLoadTime: cc(aU - dU),
        documentParsingTime: cc(vU ? XU - vU : null),
        domProcessingTime: cc(aU - XU),
        domContentLoadHandlerTime: cc(EU - cU),
        onLoadTime: cc(HU - sU),
        ttfb: cc(Math.max(hU - (null !== pU && void 0 !== pU ? pU : 0), 0)),
        type: DU
      })
    }

    function ac() {
      var UU;
      return null != (null === (UU = performance.timing) || void 0 === UU ? void 0 : UU.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
    }

    function Ec(UU) {
      try {
        return new URL(UU).host || Ja
      } catch (pU) {
        return Ja
      }
    }

    function cc(UU) {
      return null == UU ? Ja : "number" === typeof UU ? Math.round(UU > 0 ? UU : 0).toString() : UU.toString()
    }

    function Xc(UU) {
      let pU;
      const aU = new Promise((UU => {
        pU = UU
      }));
      return new PerformanceObserver((aU => {
        var EU;
        const [cU] = aU.getEntries();
        if (null == cU || gU(cU.name)) return;
        const XU = cU.toJSON();
        let dU = gE(null === XU || void 0 === XU ? void 0 : XU.serverTiming);
        const HU = null !== (EU = pp("com.grafana.faro.lastNavigationId", wU)) && void 0 !== EU ? EU : Ja,
          sU = Ap(Ap({}, pc(XU)), {}, {
            faroNavigationId: Tp(),
            faroPreviousNavigationId: HU
          });
        ap("com.grafana.faro.lastNavigationId", sU.faroNavigationId, wU), UU("faro.performance.navigation", sU, void 0, {
          spanContext: dU,
          timestampOverwriteMs: mE(XU.startTime)
        }), pU(sU)
      })).observe({
        type: "navigation",
        buffered: !0
      }), aU
    }
    const dc = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Hc(UU, pU, aU, EU) {
      const cU = EU.trackResources;
      new PerformanceObserver((EU => {
        const XU = EU.getEntries(),
          dU = {
            wallNow: Date.now(),
            monoNow: performance.now()
          };
        for (const HU of XU) {
          if (gU(HU.name)) continue;
          null === aU || void 0 === aU || aU.notify({
            type: "resource"
          });
          const EU = HU.toJSON();
          let XU = gE(null === EU || void 0 === EU ? void 0 : EU.serverTiming);
          (null == cU && OE(EU, dc) || cU) && pU("faro.performance.resource", Ap(Ap({}, Uc(EU)), {}, {
            faroNavigationId: UU,
            faroResourceId: Tp()
          }), void 0, {
            spanContext: XU,
            timestampOverwriteMs: mE(EU.startTime, dU)
          })
        }
      })).observe({
        type: "resource",
        buffered: !0
      })
    }

    function sc(UU, pU, aU, EU, cU, XU, dU) {
      try {
        var HU = UU[XU](dU),
          sU = HU.value
      } catch (UU) {
        return void aU(UU)
      }
      HU.done ? pU(sU) : Promise.resolve(sU).then(EU, cU)
    }

    function hc(UU) {
      return function() {
        var pU = this,
          aU = arguments;
        return new Promise((function(EU, cU) {
          var XU = UU.apply(pU, aU);

          function dU(UU) {
            sc(XU, EU, cU, dU, HU, "next", UU)
          }

          function HU(UU) {
            sc(XU, EU, cU, dU, HU, "throw", UU)
          }
          dU(void 0)
        }))
      }
    }
    const Dc = new la;
    var vc = class extends Ha {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = sa
      }
      initialize() {
        var UU = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let pU = !1;
        const aU = () => {
          wE(hc((function*() {
            if (pU) return;
            const aU = UU.api.pushEvent,
              {
                faroNavigationId: EU
              } = yield Xc(aU);
            pU || null == EU || Hc(EU, aU, Dc, UU.config)
          })))
        };
        this.cancelInitialization = () => {
          pU = !0, document.removeEventListener("prerenderingchange", aU)
        }, document.prerendering ? document.addEventListener("prerenderingchange", aU, {
          once: !0
        }) : aU()
      }
      destroy() {
        var UU;
        null === (UU = this.cancelInitialization) || void 0 === UU || UU.call(this), this.cancelInitialization = void 0
      }
    };
    const Ac = "data-faro-user-action-name",
      nc = Ac.replace(/-name$/, "-timeout"),
      Mc = 1e3;

    function Kc(UU) {
      return `data-${(UU.startsWith("data-")?UU.slice(5):UU).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Vc(UU) {
      const pU = Kc(UU);
      return pU.endsWith("-name") ? `${pU.slice(0,-5)}-timeout` : `${pU}-timeout`
    }

    function bc(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op;
      if (void 0 === UU) return pU;
      let EU = NaN;
      try {
        EU = "string" === typeof UU && "" === UU.trim() ? NaN : Number(UU)
      } catch (cU) {}
      return !Number.isFinite(EU) || EU <= 0 ? (aU(`initialActivityTimeout must be a finite number greater than zero; using ${pU} ms`), pU) : EU > 1e3 ? (aU(`initialActivityTimeout cannot exceed ${Mc} ms; clamping to the maximum`), Mc) : EU
    }

    function Cc(UU) {
      return Kc(UU).slice(5).replace(/-(.)/g, ((UU, pU) => pU.toUpperCase()))
    }

    function rc(UU, pU, aU) {
      return void 0 !== UU && window.clearTimeout(UU), window.setTimeout((() => {
        pU()
      }), aU)
    }

    function Tc(UU) {
      return UU.type === Wa
    }

    function fc(UU) {
      return UU.type === qa
    }
    let Wc, qc;

    function lc() {
      return Wc || (Wc = new la), qc || (qc = new MutationObserver(((UU, pU) => {
        Wc.notify({
          type: "dom-mutation"
        })
      })), qc.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Wc
    }
    const Rc = "fetch",
      Fc = "xhr";
    let Pc, Ic, Zc, xc, zc = !1;

    function Bc() {
      if (Pc) return Pc;

      function UU(UU) {
        Pc.notify({
          type: Wa,
          request: UU
        })
      }

      function pU(UU) {
        Pc.notify({
          type: qa,
          request: UU
        })
      }
      return Pc = new la, zc || (Yc({
        onRequestStart: UU,
        onRequestEnd: pU
      }), uc({
        onRequestStart: UU,
        onRequestEnd: pU
      }), zc = !0), Pc
    }

    function uc(UU) {
      let {
        onRequestStart: pU,
        onRequestEnd: aU
      } = UU;
      Ic || (Ic = XMLHttpRequest.prototype.open), XMLHttpRequest.prototype.open = function() {
        const UU = arguments[1],
          EU = gU(UU),
          cU = arguments[0],
          XU = Tp();
        this.addEventListener("loadstart", (function() {
          EU || pU({
            url: UU,
            method: cU,
            requestId: XU,
            apiType: Fc
          })
        })), this.addEventListener("load", (function() {
          EU || aU({
            url: UU,
            method: cU,
            requestId: XU,
            apiType: Fc
          })
        })), this.addEventListener("error", (function() {
          EU || aU({
            url: UU,
            method: cU,
            requestId: XU,
            apiType: Fc
          })
        })), this.addEventListener("abort", (function() {
          EU || aU({
            url: UU,
            method: cU,
            requestId: XU,
            apiType: Fc
          })
        })), Ic.apply(this, arguments)
      }
    }

    function Yc(UU) {
      let {
        onRequestEnd: pU,
        onRequestStart: aU
      } = UU;
      Zc || (Zc = window.fetch), window.fetch = function() {
        var UU, EU;
        const cU = null !== (UU = mU(arguments[0])) && void 0 !== UU ? UU : "",
          XU = gU(cU),
          dU = (null !== (EU = arguments[1]) && void 0 !== EU ? EU : {}).method,
          HU = Tp();
        return XU || aU({
          url: cU,
          method: dU,
          requestId: HU,
          apiType: Rc
        }), Zc.apply(this, arguments).then((UU => (XU || pU({
          url: cU,
          method: dU,
          requestId: HU,
          apiType: Rc
        }), UU))).catch((UU => {
          throw XU || pU({
            url: cU,
            method: dU,
            requestId: HU,
            apiType: Rc
          }), UU
        }))
      }
    }
    let Nc, Lc = !1;
    let Gc = function(UU) {
      return UU[UU.Started = 0] = "Started", UU[UU.Halted = 1] = "Halted", UU[UU.Cancelled = 2] = "Cancelled", UU[UU.Ended = 3] = "Ended", UU
    }({});
    var Sc = class {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = UU, this.logDebug = pU, this.initialActivityTimeout = aU, this.http = Bc(), this.dom = lc(), this.perf = (xc || (xc = new la), Lc || (Nc = Dc.subscribe((UU => {
          "resource" === UU.type && xc.notify({
            type: "resource-entry"
          })
        })), Lc = !0), xc), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new la).merge(this.http, this.dom, this.perf).takeWhile((() => [Gc.Started, Gc.Halted].includes(this.userAction.getState()))).filter((UU => !!(this.userAction.getState() !== Gc.Halted || fc(UU) && this.runningRequests.has(UU.request.requestId)))).subscribe((UU => {
          Tc(UU) && this.runningRequests.set(UU.request.requestId, UU.request), fc(UU) && this.runningRequests.delete(UU.request.requestId), fc(UU) ? this.userAction.getState() === Gc.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((UU => [Gc.Ended, Gc.Cancelled].includes(UU))).first().subscribe((() => this.cleanup())), this.startupTid = rc(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Gc.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Gc.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = rc(this.haltTid, (() => {
          this.userAction.getState() === Gc.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var UU, pU;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (UU = this.allMonitorsSub) || void 0 === UU || UU.unsubscribe(), null === (pU = this.stateSub) || void 0 === pU || pU.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(UU) {
        void 0 !== UU && window.clearTimeout(UU)
      }
    };

    function ic(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op;
      var aU;
      const {
        api: EU,
        config: cU,
        internalLogger: XU
      } = UU, dU = bc(null === (aU = cU.userActionsInstrumentation) || void 0 === aU ? void 0 : aU.initialActivityTimeout, 100, pU);
      return {
        processUserEvent: function(UU) {
          var pU, aU;
          const XU = null !== (pU = null === (aU = cU.userActionsInstrumentation) || void 0 === aU ? void 0 : aU.dataAttributeName) && void 0 !== pU ? pU : Ac,
            dU = UU.target;
          if (!(dU instanceof Element)) return;
          const HU = jc(dU, Kc(XU)),
            sU = Qc(HU, XU);
          if (!HU || !sU) return;
          const hU = ec(HU, XU);
          EU.startUserAction(sU, {}, {
            triggerName: UU.type,
            initialActivityTimeout: hU
          })
        },
        processUserActionStarted: function(UU, aU) {
          const EU = UU,
            cU = bc(aU, dU, pU);
          new Sc(EU, XU.debug, cU).attach()
        }
      }
    }

    function jc(UU, pU) {
      let aU = UU;
      for (; aU;) {
        if (aU.hasAttribute(pU)) return aU;
        aU = aU.parentElement
      }
      return null
    }

    function ec(UU, pU) {
      const aU = UU.getAttribute(Vc(pU));
      return null === aU ? void 0 : Number(aU)
    }

    function Qc(UU, pU) {
      if (!UU) return;
      const aU = Cc(pU),
        EU = UU.dataset;
      for (const cU in EU)
        if (cU === aU) return EU[cU]
    }
    const tc = "user_action_start",
      Jc = {
        Normal: "normal",
        Critical: "critical"
      };
    var yc = class {
        constructor() {
          this.buffer = []
        }
        addItem(UU) {
          this.buffer.push(UU)
        }
        flushBuffer(UU) {
          if (ZU(UU))
            for (const pU of this.buffer) UU(pU);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      kc = class extends la {
        constructor(UU) {
          let {
            name: pU,
            parentId: aU,
            trigger: EU,
            transports: cU,
            attributes: XU,
            trackUserActionsExcludeItem: dU,
            importance: HU = Jc.Normal,
            pushEvent: sU
          } = UU;
          super(), this.name = pU, this.attributes = XU, this.id = Tp(), this.trigger = EU, this.parentId = null !== aU && void 0 !== aU ? aU : this.id, this.trackUserActionsExcludeItem = dU, this.importance = HU, this._pushEvent = sU, this._itemBuffer = new yc, this._transports = cU, this._state = 0, this._start()
        }
        addItem(UU) {
          return 0 === this._state && (this._itemBuffer.addItem(UU), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Kp(), this._startTimeMono = Vp())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((UU => {
            this._transports.execute(UU)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const UU = Kp(),
            pU = Vp() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((UU => {
            if (oc(UU, this.trackUserActionsExcludeItem)) return void this._transports.execute(UU);
            const pU = ca(ca({}, UU), {}, {
              payload: ca(ca({}, UU.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(pU)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", ca({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: UU.toString(),
            userActionDuration: pU.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, jp(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: UU => (UU.action = {
              id: this.id,
              name: this.name
            }, UU)
          })
        }
        getState() {
          return this._state
        }
      };

    function oc(UU, pU) {
      return (null === pU || void 0 === pU ? void 0 : pU(UU)) || "measurement" === UU.type && "web-vitals" === UU.payload.type
    }
    const gc = new la;

    function mc(UU) {
      let {
        transports: pU,
        internalLogger: aU,
        config: EU,
        pushEvent: cU
      } = UU;
      var XU;
      const dU = null === (XU = EU.userActionsInstrumentation) || void 0 === XU ? void 0 : XU.excludeItem;
      let HU;
      const sU = () => HU;
      return {
        startUserAction: (UU, EU, XU) => {
          if (void 0 === sU()) {
            const aU = new kc({
              name: UU,
              transports: pU,
              attributes: EU,
              trigger: (null === XU || void 0 === XU ? void 0 : XU.triggerName) || "faroApiCall",
              importance: (null === XU || void 0 === XU ? void 0 : XU.importance) || Jc.Normal,
              trackUserActionsExcludeItem: dU,
              pushEvent: cU
            });
            return aU.filter((UU => [3, 2].includes(UU))).first().subscribe((() => {
              HU = void 0
            })), gc.notify({
              type: tc,
              userAction: aU,
              initialActivityTimeout: null === XU || void 0 === XU ? void 0 : XU.initialActivityTimeout
            }), HU = aU, HU
          }
          aU.error("Attempted to create a new user action while one is already running. This is not possible.")
        },
        getActiveUserAction: sU
      }
    }

    function wc(UU, pU) {
      return !!UU && (0 === (null === UU || void 0 === UU ? void 0 : UU.getState()) && (UU.addItem(pU), !0))
    }
    var Oc = class extends Ha {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = sa
        }
        initialize() {
          const {
            processUserEvent: UU,
            processUserActionStarted: pU
          } = ic(VU, (UU => this.logWarn(UU)));
          this._processUserEvent = UU, this._processKeydown = pU => {
            [" ", "Enter"].includes(pU.key) && UU(pU)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = gc.subscribe((UU => {
            let {
              type: aU,
              userAction: EU,
              initialActivityTimeout: cU
            } = UU;
            "user_action_start" === aU && pU(EU, cU)
          }))
        }
        destroy() {
          var UU;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (UU = this._userActionSub) || void 0 === UU || UU.unsubscribe()
        }
      },
      UX = class extends Ha {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = sa, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(UU) {
          const pU = {
            blockedURI: UU.blockedURI,
            columnNumber: UU.columnNumber,
            disposition: UU.disposition,
            documentURI: UU.documentURI,
            effectiveDirective: UU.effectiveDirective,
            lineNumber: UU.lineNumber,
            originalPolicy: UU.originalPolicy,
            referrer: UU.referrer,
            sample: UU.sample,
            sourceFile: UU.sourceFile,
            statusCode: UU.statusCode,
            violatedDirective: UU.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", jp(pU))
        }
      };

    function pX(UU) {
      return UU.type === Wa
    }

    function aX(UU) {
      return UU.type === qa
    }
    var EX = class extends la {
      constructor(UU, pU) {
        var aU, EU, cU, XU;
        super(), this._tracking = !1, this.eventsObservable = UU, this._options = {
          inactivityMs: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.inactivityMs) && void 0 !== aU ? aU : 100,
          drainTimeoutMs: null !== (EU = null === pU || void 0 === pU ? void 0 : pU.drainTimeoutMs) && void 0 !== EU ? EU : 1e4,
          isOperationStart: null !== (cU = null === pU || void 0 === pU ? void 0 : pU.isOperationStart) && void 0 !== cU ? cU : () => {},
          isOperationEnd: null !== (XU = null === pU || void 0 === pU ? void 0 : pU.isOperationEnd) && void 0 !== XU ? XU : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((UU => {
          var pU;
          this._lastEventTime = Vp(), null === (pU = this._currentEvents) || void 0 === pU || pU.push(UU);
          const aU = this._options.isOperationStart(UU);
          var EU;
          aU && (null === (EU = this._activeOperations) || void 0 === EU || EU.set(aU, !0));
          const cU = this._options.isOperationEnd(UU);
          var XU;
          cU && (null === (XU = this._activeOperations) || void 0 === XU || XU.delete(cU));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Vp(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let UU;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), UU = this.hasActiveOperations() ? Vp() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: UU
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = cX(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = cX(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(UU) {
        UU && clearTimeout(UU)
      }
    };

    function cX(UU, pU, aU) {
      return UU && clearTimeout(UU), UU = setTimeout((() => {
        pU()
      }), aU)
    }
    let XX;
    const dX = new Set,
      HX = new Map;
    let sX, hX, DX, vX, AX, nX, MX, KX, VX = !1;

    function bX() {
      function UU(UU, pU) {
        const aU = null !== pU && void 0 !== pU ? pU : location.href;
        aU !== hX && (sX.notify({
          type: "url-change",
          from: hX,
          to: aU,
          trigger: UU
        }), hX = aU)
      }
      if (sX || (sX = new la, hX = location.href), !VX)
        if ("navigation" in window && "NavigateEvent" in window) {
          MX = pU => {
            try {
              const aU = null === pU || void 0 === pU ? void 0 : pU.destination;
              (null === aU || void 0 === aU ? void 0 : aU.sameDocument) && "string" === typeof aU.url && UU("navigate", aU.url)
            } catch (aU) {}
          }, window.navigation.addEventListener("navigate", MX);
          const pU = window.NavigateEvent;
          pU && pU.prototype && "function" === typeof pU.prototype.intercept && (KX || (KX = pU.prototype.intercept), pU.prototype.intercept = function(pU) {
            try {
              const pU = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                aU = null === this || void 0 === this ? void 0 : this.destination;
              pU && aU && !1 === aU.sameDocument && "string" === typeof aU.url && UU("navigate-intercept", aU.url)
            } catch (aU) {}
            return KX.call(this, pU)
          }), VX = !0
        } else DX || (DX = window.history.pushState), window.history.pushState = function() {
          for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
          const cU = DX.apply(window.history, aU);
          return UU("pushState"), cU
        }, vX || (vX = window.history.replaceState), window.history.replaceState = function() {
          for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
          const cU = vX.apply(window.history, aU);
          return UU("replaceState"), cU
        }, AX = () => UU("popstate"), nX = () => UU("hashchange"), window.addEventListener("popstate", AX), window.addEventListener("hashchange", nX), VX = !0;
      return sX
    }
    var CX = class extends Ha {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = sa
      }
      initialize() {
        const UU = Bc(),
          pU = lc(),
          aU = bX(),
          EU = (cU = ["pointerdown", "keydown"], XX || (XX = new la), cU.forEach((UU => {
            if (!dX.has(UU)) {
              const pU = () => {
                XX.notify({
                  type: "interaction",
                  name: UU
                })
              };
              window.addEventListener(UU, pU), dX.add(UU), HX.set(UU, pU)
            }
          })), XX);
        var cU;
        const XU = new EX((new la).merge(UU, pU, aU), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: UU => pX(UU) ? UU.request.requestId : void 0,
          isOperationEnd: UU => aX(UU) ? UU.request.requestId : void 0
        });
        XU.filter((UU => "tracking-ended" === UU.message)).subscribe((UU => {
          var pU, aU;
          if ((null === (pU = UU.events) || void 0 === pU ? void 0 : pU.some((UU => "url-change" === UU.type))) && (null === (aU = UU.events) || void 0 === aU ? void 0 : aU.some((UU => "dom-mutation" === UU.type)))) {
            var EU;
            const pU = null === (EU = UU.events) || void 0 === EU ? void 0 : EU.find((UU => "url-change" === UU.type));
            VU.api.pushEvent("faro.navigation", {
              fromUrl: null === pU || void 0 === pU ? void 0 : pU.from,
              toUrl: null === pU || void 0 === pU ? void 0 : pU.to,
              sameDocument: String(!0),
              duration: UU.duration
            })
          }
        })), EU.subscribe((() => {
          XU.startTracking()
        }))
      }
    };

    function rX() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const pU = [new Oc, new ta, new kE, new ha, new ya, new CX];
      return !1 !== UU.enablePerformanceInstrumentation && pU.unshift(new vc), !1 !== UU.enableContentSecurityPolicyInstrumentation && pU.push(new UX), !1 !== UU.captureConsole && pU.push(new ia), pU
    }
    var TX = aU(11352);
    let fX, WX;

    function qX() {
      const UU = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return fX === UU && WX || (WX = new TX.UAParser(UU).getResult(), fX = UU), WX
    }
    const lX = () => {
        const {
          browser: UU,
          os: pU,
          ua: aU
        } = qX(), {
          name: EU,
          version: cU
        } = UU, {
          name: XU,
          version: dU
        } = pU, HU = navigator.language, sU = aU.includes("Mobi"), hU = function() {
          if (!EU || !cU) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== EU && void 0 !== EU ? EU : Ja,
            version: null !== cU && void 0 !== cU ? cU : Ja,
            os: `${null!==XU&&void 0!==XU?XU:Ja} ${null!==dU&&void 0!==dU?dU:Ja}`,
            userAgent: null !== aU && void 0 !== aU ? aU : Ja,
            language: null !== HU && void 0 !== HU ? HU : Ja,
            mobile: sU,
            brands: null !== hU && void 0 !== hU ? hU : Ja,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      RX = () => {
        const {
          name: UU,
          version: pU
        } = qX().os;
        if (!UU && !pU) return {};
        const aU = {};
        return UU && (aU.name = UU), pU && (aU.version = pU), {
          os: aU
        }
      };

    function FX(UU) {
      var pU, aU, EU;
      return {
        id: null !== (pU = null === (aU = VU.config) || void 0 === aU || null === (aU = aU.sessionTracking) || void 0 === aU || null === (EU = aU.generateSessionId) || void 0 === EU ? void 0 : EU.call(aU)) && void 0 !== pU ? pU : Tp(),
        attributes: UU
      }
    }
    const PX = () => ({
      sdk: {
        name: "faro-web",
        version: sa
      }
    });
    var IX = class extends da {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let ZX = function(UU) {
      return UU.EXCEPTION = "exception", UU.LOG = "log", UU.MEASUREMENT = "measurement", UU.TRACE = "trace", UU.EVENT = "event", UU
    }({});
    const xX = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function zX(UU, pU) {
      var aU, EU;
      if (void 0 === pU) return UU;
      if (void 0 === UU) return {
        resourceSpans: pU
      };
      const cU = null === (aU = UU.resourceSpans) || void 0 === aU ? void 0 : aU[0];
      if (void 0 === cU) return UU;
      const XU = (null === cU || void 0 === cU ? void 0 : cU.scopeSpans) || [],
        dU = (null === pU || void 0 === pU || null === (EU = pU[0]) || void 0 === EU ? void 0 : EU.scopeSpans) || [];
      return ca(ca({}, UU), {}, {
        resourceSpans: [ca(ca({}, cU), {}, {
          scopeSpans: [...XU, ...dU]
        })]
      })
    }

    function BX(UU) {
      let pU = {
        meta: {}
      };
      return void 0 !== UU[0] && (pU.meta = UU[0].meta), UU.forEach((UU => {
        switch (UU.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const aU = xX[UU.type],
              EU = pU[aU];
            pU = ca(ca({}, pU), {}, {
              [aU]: void 0 === EU ? [UU.payload] : [...EU, UU.payload]
            });
            break
          }
          case "trace":
            pU = ca(ca({}, pU), {}, {
              traces: zX(pU.traces, UU.payload.resourceSpans)
            })
        }
      })), pU
    }
    var uX = class extends IX {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-console", this.version = sa
      }
      send(UU) {
        var pU;
        return this.unpatchedConsole[null !== (pU = this.options.level) && void 0 !== pU ? pU : Ra.DEBUG]("New event", BX([UU]))
      }
    };
    const YX = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      NX = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      LX = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      GX = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      SX = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      iX = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function jX(UU) {
      let {
        weekday: pU,
        day: aU,
        month: EU,
        year: cU,
        hour: XU,
        minute: dU,
        second: HU
      } = UU;
      if (cU < 1900 || aU < 1 || XU > 23 || dU > 59 || HU > 60) return;
      const sU = 60 === HU,
        hU = new Date(0);
      return hU.setUTCFullYear(cU, EU, aU), hU.setUTCHours(XU, dU, sU ? 59 : HU, 0), hU.getUTCDay() === pU && hU.getUTCDate() === aU && hU.getUTCMonth() === EU && hU.getUTCFullYear() === cU && hU.getUTCHours() === XU && hU.getUTCMinutes() === dU && hU.getUTCSeconds() === (sU ? 59 : HU) ? hU.getTime() + (sU ? 1e3 : 0) : void 0
    }

    function eX(UU, pU) {
      const aU = YX.exec(UU);
      if (aU) {
        const [, UU, pU, EU, cU, XU, dU, HU] = aU;
        return jX({
          weekday: GX.indexOf(UU),
          day: Number(pU),
          month: iX.indexOf(EU),
          year: Number(cU),
          hour: Number(XU),
          minute: Number(dU),
          second: Number(HU)
        })
      }
      const EU = NX.exec(UU);
      if (EU) {
        const [, UU, aU, dU, HU, sU, hU, DU] = EU, vU = new Date(pU);
        if (Number.isNaN(vU.getTime())) return;
        const AU = vU.getUTCFullYear();
        let nU = 100 * Math.floor(AU / 100) + Number(HU);
        nU < AU && (nU += 100);
        const MU = iX.indexOf(dU),
          KU = {
            month: MU,
            day: Number(aU),
            hour: Number(sU),
            minute: Number(hU),
            second: Number(DU),
            millisecond: 0
          },
          VU = {
            month: vU.getUTCMonth(),
            day: vU.getUTCDate(),
            hour: vU.getUTCHours(),
            minute: vU.getUTCMinutes(),
            second: vU.getUTCSeconds(),
            millisecond: vU.getUTCMilliseconds()
          };
        return (nU > AU + 50 || nU === AU + 50 && (XU = VU, ((cU = KU).month - XU.month || cU.day - XU.day || cU.hour - XU.hour || cU.minute - XU.minute || cU.second - XU.second || cU.millisecond - XU.millisecond) > 0)) && (nU -= 100), jX({
          weekday: SX.indexOf(UU),
          day: Number(aU),
          month: MU,
          year: nU,
          hour: Number(sU),
          minute: Number(hU),
          second: Number(DU)
        })
      }
      var cU, XU;
      const dU = LX.exec(UU);
      if (!dU) return;
      const [, HU, sU, hU, DU, vU, AU, nU, MU] = dU;
      return jX({
        weekday: GX.indexOf(HU),
        day: Number(null !== hU && void 0 !== hU ? hU : DU),
        month: iX.indexOf(sU),
        year: Number(MU),
        hour: Number(vU),
        minute: Number(AU),
        second: Number(nU)
      })
    }
    var QX = class {
      constructor(UU) {
        this.options = UU, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var UU = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const pU = this.sequence++;
        let aU = !1;
        return {
          deliver: function() {
            var aU = hc((function*(aU) {
              const EU = UU.options.getNow();
              let cU, XU = 0;
              for (;;) {
                var dU, HU, sU;
                const hU = UU.options.retry.maxAttempts - XU,
                  DU = yield UU.runAttempt((() => aU(hU, UU.unloading)), XU > 0);
                if (XU += DU.attemptsMade, "success" === DU.kind) return {
                  kind: "success",
                  attempts: XU,
                  elapsedTimeMs: UU.options.getNow() - EU
                };
                if (cU = DU.failure, "terminal" === DU.kind || UU.unloading) return {
                  kind: "terminal",
                  attempts: XU,
                  elapsedTimeMs: UU.options.getNow() - EU,
                  failure: cU
                };
                if (XU >= UU.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: XU,
                  elapsedTimeMs: UU.options.getNow() - EU,
                  failure: cU,
                  reason: "retries-exhausted"
                };
                if (null != DU.retryAfterMs && DU.retryAfterMs > UU.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: XU,
                  elapsedTimeMs: UU.options.getNow() - EU,
                  failure: cU,
                  reason: "retry-after-too-long"
                };
                const vU = Math.min(null !== (dU = DU.retryAfterMs) && void 0 !== dU ? dU : UU.options.retry.initialBackoffMs * Math.pow(UU.options.retry.backoffMultiplier, XU - 1), UU.options.retry.maxBackoffMs);
                if (null === (HU = (sU = UU.options).onRetry) || void 0 === HU || HU.call(sU, vU, XU + 1), yield UU.waitForTurn(pU, vU)) {
                  const pU = UU.options.retry.maxAttempts - XU,
                    cU = yield UU.runAttempt((() => aU(pU, !0)));
                  return XU += cU.attemptsMade, {
                    kind: "success" === cU.kind ? "success" : "terminal",
                    attempts: XU,
                    elapsedTimeMs: UU.options.getNow() - EU,
                    failure: "success" === cU.kind ? void 0 : cU.failure
                  }
                }
              }
            }));
            return function(UU) {
              return aU.apply(this, arguments)
            }
          }(),
          release: () => {
            aU || (aU = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const UU = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const pU of UU) pU.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((aU, EU) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const pU = () => {
                this.inProgress--, this.runNextAttempt()
              };
              UU().then((UU => {
                pU(), aU(UU)
              }), (UU => {
                pU(), EU(UU)
              }))
            },
            isRedelivery: pU
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const UU = this.options.getNow(),
            pU = this.attemptQueue.findIndex((pU => {
              let {
                isRedelivery: aU
              } = pU;
              return this.unloading || !aU || UU >= this.nextSendAt
            }));
          if (pU < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - UU)));
          const [aU] = this.attemptQueue.splice(pU, 1);
          aU.isRedelivery && !this.unloading && (this.nextSendAt = UU + 1), aU.run()
        }
      }
      waitForTurn(UU, pU) {
        const aU = Math.min(pU * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((pU => {
          this.waiting.push({
            sequence: UU,
            readyAt: this.options.getNow() + aU,
            resolve: pU
          }), this.waiting.sort(((UU, pU) => UU.readyAt === pU.readyAt ? UU.sequence - pU.sequence : UU.readyAt - pU.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const UU = this.waiting[0],
          pU = UU.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const pU = this.waiting.indexOf(UU);
          pU >= 0 && this.waiting.splice(pU, 1), UU.resolve(!1), this.scheduleNext()
        }), Math.max(0, pU - this.options.getNow()))
      }
    };

    function tX(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if ({}.hasOwnProperty.call(UU, EU)) {
          if (pU.includes(EU)) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function JX(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = tX(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.includes(aU) || {}.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function yX(UU) {
      const {
        size: pU,
        concurrency: aU
      } = UU, EU = [];
      let cU = 0;
      const XU = () => {
        if (cU < aU && EU.length) {
          const {
            producer: UU,
            resolve: pU,
            reject: aU
          } = EU.shift();
          cU++, UU().then((UU => {
            cU--, XU(), pU(UU)
          }), (UU => {
            cU--, XU(), aU(UU)
          }))
        }
      };
      return {
        add: UU => {
          if (EU.length + cU >= pU) throw new Error("Task buffer full");
          return new Promise(((pU, aU) => {
            EU.push({
              producer: UU,
              resolve: pU,
              reject: aU
            }), XU()
          }))
        }
      }
    }
    const kX = ["headers"],
      oX = ["keepalive", "signal"],
      gX = new Set([408, 425, 429, 500, 502, 503, 504]),
      mX = new Set([429, 503]);
    let wX = 0,
      OX = 0;
    var Ud = class extends Error {};

    function pd(UU) {
      return "undefined" === typeof TextEncoder ? UU.length : (new TextEncoder).encode(UU).byteLength
    }
    var Ed = class extends IX {
      constructor(UU) {
        var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU;
        super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = sa, this.pendingCustomSends = 0, this.getNow = null !== (pU = UU.getNow) && void 0 !== pU ? pU : Date.now, this.requestTimeoutMs = null !== (aU = UU.requestTimeoutMs) && void 0 !== aU ? aU : 1e4, this.compressionEnabled = null !== (EU = UU.requestCompression) && void 0 !== EU && EU && "undefined" !== typeof CompressionStream, UU.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new QX({
          bufferSize: null !== (cU = UU.bufferSize) && void 0 !== cU ? cU : 30,
          concurrency: null !== (XU = UU.concurrency) && void 0 !== XU ? XU : 5,
          retry: {
            maxAttempts: null !== (dU = null === (HU = UU.retry) || void 0 === HU ? void 0 : HU.maxAttempts) && void 0 !== dU ? dU : 3,
            initialBackoffMs: null !== (sU = null !== (hU = null === (DU = UU.retry) || void 0 === DU ? void 0 : DU.initialBackoffMs) && void 0 !== hU ? hU : UU.defaultRateLimitBackoffMs) && void 0 !== sU ? sU : 1e3,
            maxBackoffMs: null !== (vU = null === (AU = UU.retry) || void 0 === AU ? void 0 : AU.maxBackoffMs) && void 0 !== vU ? vU : 3e4,
            backoffMultiplier: null !== (nU = null === (MU = UU.retry) || void 0 === MU ? void 0 : MU.backoffMultiplier) && void 0 !== nU ? nU : 2
          },
          getNow: this.getNow,
          getRandom: null !== (KU = UU.getRandom) && void 0 !== KU ? KU : Math.random,
          onRetry: (UU, pU) => {
            this.logDebug(`Retrying failed request after ${UU}ms. Attempt ${pU}.`)
          }
        }), this.customPromiseBuffer = yX({
          size: null !== (VU = UU.bufferSize) && void 0 !== VU ? VU : 30,
          concurrency: null !== (bU = UU.concurrency) && void 0 !== bU ? bU : 5
        }), this.defaultPromiseBuffer = {
          add: UU => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(UU);
            const pU = this.deliveryQueue.reserve();
            if (!pU) throw new Error("Task buffer full");
            return this.runBufferedTask(pU, UU)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (UU => {
          UU.persisted && this.deliveryQueue.resume()
        })))
      }
      send(UU) {
        var pU = this;
        return hc((function*() {
          const aU = pU.promiseBuffer;
          if (aU !== pU.defaultPromiseBuffer || aU.add !== pU.defaultBufferAdd) {
            pU.pendingCustomSends++;
            try {
              yield aU.add((() => pU.deliver(UU)))
            } catch (EU) {
              pU.logError("Permanent delivery failure", {
                error: EU,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              pU.pendingCustomSends--
            }
          } else yield pU.deliver(UU)
        }))()
      }
      runBufferedTask(UU, pU) {
        return hc((function*() {
          let aU;
          try {
            return yield UU.deliver(hc((function*() {
              return aU = yield pU(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), aU
          } finally {
            UU.release()
          }
        }))()
      }
      deliver(UU) {
        var pU = this;
        return hc((function*() {
          const aU = pU.deliveryQueue.reserve();
          if (aU) try {
            const EU = yield pU.prepareRequest(UU), cU = yield aU.deliver(((UU, aU) => pU.performAttempt(EU, UU, aU)));
            "terminal" === cU.kind && pU.logError("retries-exhausted" === cU.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Ap(Ap({}, cU.failure), {}, {
              reason: cU.reason,
              attempts: cU.attempts,
              elapsedTimeMs: cU.elapsedTimeMs
            }))
          } catch (EU) {
            pU.logError("Permanent delivery failure", {
              error: EU,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            aU.release()
          } else pU.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var UU;
        return [this.options.url].concat(null !== (UU = this.config.ignoreUrls) && void 0 !== UU ? UU : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(UU) {
        var pU = this;
        return hc((function*() {
          var aU, EU;
          const cU = BX(UU),
            XU = null === (aU = cU.meta.session) || void 0 === aU ? void 0 : aU.id,
            dU = JSON.stringify(cU),
            HU = null !== (EU = pU.options.requestOptions) && void 0 !== EU ? EU : {},
            {
              headers: sU = {}
            } = HU,
            hU = JX(HU, kX),
            {
              keepalive: DU,
              signal: vU
            } = hU,
            AU = JX(hU, oX),
            nU = {};
          for (const [UU, pU] of Object.entries(sU)) nU[UU] = "function" === typeof pU ? yield pU(): pU;
          let MU = dU,
            KU = pd(dU);
          const VU = {};
          return pU.compressionEnabled && (MU = yield pU.compress(dU), KU = MU.size, VU["Content-Encoding"] = "gzip"), {
            bodySize: KU,
            sessionId: XU,
            requestInit: Ap({
              method: "POST",
              headers: Ap(Ap(Ap(Ap(Ap({
                "Content-Type": "application/json"
              }, VU), nU), pU.options.apiKey ? {
                "x-api-key": pU.options.apiKey
              } : {}), XU ? {
                "x-faro-session-id": XU
              } : {}), {}, {
                "Idempotency-Key": Tp(20)
              }),
              body: MU
            }, AU)
          }
        }))()
      }
      performAttempt(UU, pU, aU) {
        var EU = this;
        return hc((function*() {
          var cU;
          const XU = null === (cU = EU.options.requestOptions) || void 0 === cU ? void 0 : cU.signal;
          if (null === XU || void 0 === XU ? void 0 : XU.aborted) return {
            kind: "terminal",
            failure: {
              error: XU.reason
            },
            attemptsMade: 0
          };
          let dU = 0;
          try {
            var HU;
            const cU = yield EU.fetchWithKeepaliveFallback(UU.requestInit, UU.bodySize, !!aU || (null === (HU = EU.options.requestOptions) || void 0 === HU ? void 0 : HU.keepalive), pU, (() => dU++));
            if (EU.handleResponse(cU, UU.sessionId), cU.status >= 200 && cU.status < 300) return {
              kind: "success",
              attemptsMade: dU
            };
            const XU = {
              status: cU.status
            };
            return !gX.has(cU.status) || aU ? {
              kind: "terminal",
              failure: XU,
              attemptsMade: dU
            } : {
              kind: "retry",
              failure: XU,
              attemptsMade: dU,
              retryAfterMs: mX.has(cU.status) ? EU.getRetryAfterDelayMs(cU) : void 0
            }
          } catch (sU) {
            const UU = {
              error: sU
            };
            return (null === XU || void 0 === XU ? void 0 : XU.aborted) || !EU.isFetchNetworkError(sU) || aU ? {
              kind: "terminal",
              failure: UU,
              attemptsMade: dU
            } : {
              kind: "retry",
              failure: UU,
              attemptsMade: dU
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(UU, pU, aU, EU, cU) {
        var XU = this;
        return hc((function*() {
          const dU = XU.getNow(),
            HU = XU.reserveKeepalive(pU, aU);
          try {
            return yield XU.fetchWithTimeout(Ap(Ap({}, UU), {}, {
              keepalive: HU.keepalive
            }), XU.requestTimeoutMs, cU)
          } catch (hU) {
            var sU;
            if (HU.keepalive && EU > 1 && XU.isFetchNetworkError(hU) && !(hU instanceof Ud) && !(null === (sU = XU.options.requestOptions) || void 0 === sU || null === (sU = sU.signal) || void 0 === sU ? void 0 : sU.aborted)) {
              XU.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const pU = XU.requestTimeoutMs - (XU.getNow() - dU);
              return XU.fetchWithTimeout(Ap(Ap({}, UU), {}, {
                keepalive: !1
              }), pU, cU)
            }
            throw hU
          } finally {
            HU.release()
          }
        }))()
      }
      fetchWithTimeout(UU, pU, aU) {
        var EU = this;
        return hc((function*() {
          var cU;
          const XU = null === (cU = EU.options.requestOptions) || void 0 === cU ? void 0 : cU.signal;
          if (EU.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return aU(), fetch(EU.options.url, Ap(Ap({}, UU), {}, {
            signal: XU
          }));
          if (pU <= 0) throw new Ud("Request timed out");
          const dU = new AbortController,
            HU = () => dU.abort(null === XU || void 0 === XU ? void 0 : XU.reason);
          null === XU || void 0 === XU || XU.addEventListener("abort", HU, {
            once: !0
          });
          let sU = !1;
          const hU = setTimeout((() => {
            sU = !0, dU.abort()
          }), pU);
          try {
            return aU(), yield fetch(EU.options.url, Ap(Ap({}, UU), {}, {
              signal: dU.signal
            }))
          } catch (DU) {
            if (sU && !(null === XU || void 0 === XU ? void 0 : XU.aborted)) throw new Ud("Request timed out");
            throw DU
          } finally {
            clearTimeout(hU), null === XU || void 0 === XU || XU.removeEventListener("abort", HU)
          }
        }))()
      }
      getRetryAfterDelayMs(UU) {
        const pU = UU.headers.get("Retry-After");
        if (!pU) return;
        if (/^\d+$/.test(pU)) {
          const UU = 1e3 * Number(pU);
          return Number.isFinite(UU) ? UU : Number.POSITIVE_INFINITY
        }
        const aU = this.getNow(),
          EU = eX(pU, aU);
        return null == EU ? void 0 : Math.max(0, EU - aU)
      }
      reserveKeepalive(UU, pU) {
        if (!1 === pU || UU > 6e4 || wX + UU > 6e4 || OX >= 9) return {
          keepalive: !1,
          release: op
        };
        wX += UU, OX++;
        let aU = !1;
        return {
          keepalive: !0,
          release: () => {
            aU || (aU = !0, wX -= UU, OX--)
          }
        }
      }
      handleResponse(UU, pU) {
        202 === UU.status && "invalid" === UU.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), pU), UU.text().catch(op)
      }
      isFetchNetworkError(UU) {
        return UU instanceof TypeError || UU instanceof Ud || UU instanceof DOMException && "AbortError" === UU.name
      }
      compress(UU) {
        return hc((function*() {
          const pU = [],
            aU = new ReadableStream({
              start(pU) {
                pU.enqueue((new TextEncoder).encode(UU)), pU.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: UU,
              value: EU
            } = yield aU.read();
            if (UU) return new Blob(pU);
            pU.push(EU)
          }
        }))()
      }
      extendFaroSession(UU, pU, aU) {
        var EU, cU;
        const XU = UU.sessionTracking;
        if (!(null === XU || void 0 === XU ? void 0 : XU.enabled)) return void pU("Session expired.");
        const {
          fetchUserSession: dU,
          storeUserSession: HU
        } = kp(XU), sU = null === (EU = this.metas.value.session) || void 0 === EU ? void 0 : EU.id, hU = null === (cU = dU()) || void 0 === cU ? void 0 : cU.sessionId;
        aU && aU === sU && aU === hU ? (zp({
          fetchUserSession: dU,
          storeUserSession: HU
        })({
          forceSessionExtend: !0
        }), pU("Session expired; created new session.")) : pU("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const cd = () => {
      const UU = window.k6;
      return {
        k6: Ap({
          isK6Browser: !0
        }, (null === UU || void 0 === UU ? void 0 : UU.testRunId) && {
          testRunId: null === UU || void 0 === UU ? void 0 : UU.testRunId
        })
      }
    };
    let Xd, dd;

    function Hd() {
      let {
        generatePageId: UU,
        initialPageMeta: pU
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const aU = location.href;
        return ZU(UU) && Xd !== aU && (Xd = aU, dd = UU(location)), {
          page: Ap(Ap({
            url: aU
          }, dd ? {
            id: dd
          } : {}), pU)
        }
      }
    }

    function sd() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xa,
        pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const aU = mp;
      return pU > 0 && (aU.error = pU >= 1 ? function() {
        for (var pU = arguments.length, EU = new Array(pU), cU = 0; cU < pU; cU++) EU[cU] = arguments[cU];
        UU.error(`${aU.prefix}\n`, ...EU)
      } : op, aU.warn = pU >= 2 ? function() {
        for (var pU = arguments.length, EU = new Array(pU), cU = 0; cU < pU; cU++) EU[cU] = arguments[cU];
        UU.warn(`${aU.prefix}\n`, ...EU)
      } : op, aU.info = pU >= 3 ? function() {
        for (var pU = arguments.length, EU = new Array(pU), cU = 0; cU < pU; cU++) EU[cU] = arguments[cU];
        UU.info(`${aU.prefix}\n`, ...EU)
      } : op, aU.debug = pU >= 4 ? function() {
        for (var pU = arguments.length, EU = new Array(pU), cU = 0; cU < pU; cU++) EU[cU] = arguments[cU];
        UU.debug(`${aU.prefix}\n`, ...EU)
      } : op), aU
    }
    const hd = "faro",
      Dd = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      vd = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Ad(UU) {
      var pU, aU, cU, XU, dU, HU;
      const sU = [],
        DU = sd(UU.unpatchedConsole, UU.internalLoggerLevel);
      UU.transports ? ((UU.url || UU.apiKey) && DU.error('if "transports" is defined, "url" and "apiKey" should not be defined'), sU.push(...UU.transports)) : UU.url ? sU.push(new Ed({
        url: UU.url,
        apiKey: UU.apiKey,
        requestCompression: UU.requestCompression
      })) : DU.error('either "url" or "transports" must be defined');
      const {
        dedupe: vU = !0,
        eventDomain: AU = EU,
        globalObjectKey: nU = hd,
        instrumentations: MU = rX(),
        internalLoggerLevel: KU = wp,
        isolate: VU = !1,
        logArgsSerializer: bU = Sa,
        metas: CU = Md(UU),
        paused: rU = !1,
        preventGlobalExposure: TU = !1,
        unpatchedConsole: fU = Xa,
        url: WU,
        experimental: qU
      } = UU, lU = JX(UU, vd), RU = null !== (pU = null === qU || void 0 === qU ? void 0 : qU.trackNavigation) && void 0 !== pU && pU, FU = {
        dataAttributeName: Kc(null !== (aU = null === (cU = UU.userActionsInstrumentation) || void 0 === cU ? void 0 : cU.dataAttributeName) && void 0 !== aU ? aU : Ac),
        excludeItem: null === (XU = UU.userActionsInstrumentation) || void 0 === XU ? void 0 : XU.excludeItem,
        initialActivityTimeout: bc(null === (dU = UU.userActionsInstrumentation) || void 0 === dU ? void 0 : dU.initialActivityTimeout, 100, (UU => DU.warn(UU)))
      };
      return Ap(Ap({}, lU), {}, {
        batching: Ap(Ap({}, Dd), UU.batching),
        dedupe: vU,
        globalObjectKey: nU,
        instrumentations: nd(MU, UU),
        internalLoggerLevel: KU,
        isolate: VU,
        logArgsSerializer: bU,
        metas: CU,
        parseStacktrace: fa,
        paused: rU,
        preventGlobalExposure: TU,
        transports: sU,
        unpatchedConsole: fU,
        eventDomain: AU,
        ignoreUrls: [...null !== (HU = UU.ignoreUrls) && void 0 !== HU ? HU : [], ...WU ? [WU] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Ap(Ap(Ap({}, hU), UU.sessionTracking), Kd({
          trackGeolocation: UU.trackGeolocation,
          sessionTracking: UU.sessionTracking
        })),
        userActionsInstrumentation: FU,
        experimental: {
          trackNavigation: RU
        }
      })
    }

    function nd(UU, pU) {
      let {
        experimental: aU
      } = pU;
      var EU;
      const cU = null !== (EU = null === aU || void 0 === aU ? void 0 : aU.trackNavigation) && void 0 !== EU && EU;
      return UU.filter((UU => !("@grafana/faro-web-sdk:instrumentation-navigation" === UU.name && !cU)))
    }

    function Md(UU) {
      var pU, aU, EU;
      const {
        page: cU,
        generatePageId: XU
      } = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.pageTracking) && void 0 !== pU ? pU : {}, dU = [lX, RX, Hd({
        generatePageId: XU,
        initialPageMeta: cU
      }), ...null !== (aU = UU.metas) && void 0 !== aU ? aU : [], PX];
      return IU(null === (EU = window) || void 0 === EU ? void 0 : EU.k6) ? [...dU, cd] : dU
    }

    function Kd(UU) {
      let {
        trackGeolocation: pU,
        sessionTracking: aU
      } = UU;
      var EU;
      const cU = {};
      return FU(pU) && (cU.geoLocationTrackingEnabled = pU), kU(cU) ? {} : {
        session: Ap(Ap({}, null !== (EU = null === aU || void 0 === aU ? void 0 : aU.session) && void 0 !== EU ? EU : {}), {}, {
          overrides: cU
        })
      }
    }
    const Vd = new WeakSet;

    function bd(UU) {
      return Vd.add(UU), UU
    }

    function Cd(UU, pU) {
      if (UU.capture) return bd(UU.capture(pU));
      const aU = bd(UU.value);
      return null === pU || void 0 === pU || pU(), aU
    }

    function rd(UU, pU, aU) {
      let EU, cU = [],
        XU = [],
        dU = [],
        HU = 0,
        sU = 0;
      const hU = () => cU.reduce(((UU, pU) => Object.assign(UU, ZU(pU) ? pU() : pU)), {}),
        DU = () => {
          if (XU.length) {
            const UU = hU();
            XU.forEach((pU => pU(UU)))
          }
        };
      return {
        add: function() {
          for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
          pU.debug("Adding metas\n", aU), cU.push(...aU), DU()
        },
        remove: function() {
          for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
          pU.debug("Removing metas\n", aU), cU = cU.filter((UU => !aU.includes(UU))), DU()
        },
        addListener: UU => {
          pU.debug("Adding metas listener\n", UU), XU.push(UU)
        },
        removeListener: UU => {
          pU.debug("Removing metas listener\n", UU), XU = XU.filter((pU => pU !== UU))
        },
        capture: UU => {
          var pU;
          const aU = void 0 !== EU,
            cU = null !== (pU = EU) && void 0 !== pU ? pU : dU;
          aU || (EU = cU, HU = 0, sU = cU.length);
          try {
            for (; HU < sU;) {
              const UU = cU[HU++];
              null === UU || void 0 === UU || UU()
            }
            const pU = bd(hU());
            return null === UU || void 0 === UU || UU(), pU
          } finally {
            aU || (EU = void 0)
          }
        },
        addCaptureListener: UU => {
          dU.push(UU)
        },
        removeCaptureListener: UU => {
          dU = dU.filter((pU => pU !== UU))
        },
        get value() {
          return hU()
        }
      }
    }

    function Td(UU) {
      const pU = `__faroBundleId_${UU}`,
        aU = null === DU || void 0 === DU ? void 0 : DU[pU];
      if ("string" === typeof aU && "" !== aU) return aU;
      const EU = "undefined" !== typeof window ? window[pU] : void 0;
      return "string" === typeof EU && "" !== EU ? EU : void 0
    }

    function fd(UU) {
      return null === DU || void 0 === DU ? void 0 : DU[`__faroGitHash_${UU}`]
    }

    function Wd(UU) {
      var pU, aU;
      const EU = UU.config.app.name,
        cU = EU ? fd(EU) : void 0,
        XU = {
          sdk: {
            version: sa,
            name: "faro"
          },
          app: ca({
            bundleId: EU && Td(EU)
          }, void 0 !== cU ? {
            gitHash: cU
          } : {})
        },
        dU = null === (pU = UU.config.sessionTracking) || void 0 === pU ? void 0 : pU.session;
      dU && UU.api.setSession(dU), UU.config.app && (XU.app = ca(ca({}, UU.config.app), XU.app)), UU.config.user && (XU.user = UU.config.user), UU.config.view && (XU.view = UU.config.view), UU.metas.add(XU, ...null !== (aU = UU.config.metas) && void 0 !== aU ? aU : [])
    }
    var qd = class {
      constructor(UU, pU) {
        var aU, EU;
        this.signalBuffer = [], this.itemLimit = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.itemLimit) && void 0 !== aU ? aU : 50, this.sendTimeout = null !== (EU = null === pU || void 0 === pU ? void 0 : pU.sendTimeout) && void 0 !== EU ? EU : 250, this.paused = (null === pU || void 0 === pU ? void 0 : pU.paused) || !1, this.sendFn = UU, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(UU) {
        this.paused || (this.signalBuffer.push(UU), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(UU) {
        const pU = new Map;
        return UU.forEach((UU => {
          const aU = JSON.stringify(UU.meta);
          let EU = pU.get(aU);
          EU = void 0 === EU ? [UU] : [...EU, UU], pU.set(aU, EU)
        })), Array.from(pU.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const UU = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(UU).forEach(this.sendFn)
        } catch (pU) {
          throw this.signalBuffer = [...UU, ...this.signalBuffer], this.trimBufferToLimit(), pU
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function ld(UU, pU, aU, EU) {
      var cU;
      pU.debug("Initializing transports");
      const XU = [];
      let dU = [];
      const HU = UU => {
          let pU = UU;
          for (const EU of dU) {
            const UU = pU.map(EU).filter(Boolean);
            if (0 === UU.length) return [];
            pU = Rd(UU, aU)
          }
          return pU
        },
        sU = UU => {
          var EU;
          if ((null === (EU = aU.batching) || void 0 === EU ? void 0 : EU.enabled) && XU.every((UU => UU.isBatched()))) return;
          const [cU] = HU([UU]);
          if (void 0 !== cU)
            for (const HU of XU) {
              var dU;
              pU.debug(`Transporting item using ${HU.name}\n`, cU), HU.isBatched() ? (null === (dU = aU.batching) || void 0 === dU ? void 0 : dU.enabled) || HU.send([cU]) : HU.send(cU)
            }
        };
      let hU;
      (null === (cU = aU.batching) || void 0 === cU ? void 0 : cU.enabled) && (hU = new qd((UU => {
        const aU = HU(UU);
        if (0 !== aU.length)
          for (const EU of XU) pU.debug(`Transporting item using ${EU.name}\n`, aU), EU.isBatched() && EU.send(aU)
      }), {
        sendTimeout: aU.batching.sendTimeout,
        itemLimit: aU.batching.itemLimit,
        paused: aU.paused
      }));
      return {
        add: function() {
          pU.debug("Adding transports");
          for (var cU = arguments.length, dU = new Array(cU), HU = 0; HU < cU; HU++) dU[HU] = arguments[HU];
          dU.forEach((cU => {
            pU.debug(`Adding "${cU.name}" transport`), XU.some((UU => UU === cU)) ? pU.warn(`Transport ${cU.name} is already added`) : (cU.unpatchedConsole = UU, cU.internalLogger = pU, cU.config = aU, cU.metas = EU, XU.push(cU))
          }))
        },
        addBeforeSendHooks: function() {
          pU.debug("Adding beforeSendHooks\n", dU);
          for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
          aU.forEach((UU => {
            UU && dU.push(UU)
          }))
        },
        getBeforeSendHooks: () => [...dU],
        execute: UU => {
          var pU;
          if (!aU.paused && Jp(EU).shouldCapture()) {
            if (HU = UU.meta, !Vd.has(HU)) {
              var cU, XU, dU;
              const pU = null === (cU = EU.value.session) || void 0 === cU ? void 0 : cU.id,
                HU = Cd(EU);
              if (aU.paused) return;
              const sU = ca({}, UU.meta);
              (null === (XU = sU.session) || void 0 === XU ? void 0 : XU.id) === pU && (null === (dU = HU.session) || void 0 === dU ? void 0 : dU.id) !== pU && (void 0 === HU.session ? delete sU.session : sU.session = HU.session), UU = ca(ca({}, UU), {}, {
                meta: bd(sU)
              })
            }
            var HU;
            (null === (pU = aU.batching) || void 0 === pU ? void 0 : pU.enabled) && (null === hU || void 0 === hU || hU.addItem(UU)), sU(UU)
          }
        },
        isPaused: () => aU.paused,
        pause: () => {
          pU.debug("Pausing transports"), null === hU || void 0 === hU || hU.pause(), aU.paused = !0
        },
        remove: function() {
          pU.debug("Removing transports");
          for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
          aU.forEach((UU => {
            pU.debug(`Removing "${UU.name}" transport`);
            const aU = XU.indexOf(UU); - 1 !== aU ? XU.splice(aU, 1) : pU.warn(`Transport "${UU.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
          pU.debug("Removing beforeSendHooks"), dU = dU.filter((UU => !aU.includes(UU)))
        },
        get transports() {
          return [...XU]
        },
        unpause: () => {
          pU.debug("Unpausing transports"), null === hU || void 0 === hU || hU.start(), aU.paused = !1
        }
      }
    }

    function Rd(UU, pU) {
      if (pU.preserveOriginalError)
        for (const aU of UU) "exception" === aU.type && delete aU.payload.originalError;
      return UU
    }
    let Fd = Xa;

    function Pd(UU) {
      var pU;
      return Fd = null !== (pU = UU.unpatchedConsole) && void 0 !== pU ? pU : Fd, Fd
    }
    let Id, Zd = mp;

    function xd(UU, pU) {
      return Zd = sd(UU, pU.internalLoggerLevel), Zd
    }

    function zd(UU) {
      UU.transports.add(...UU.config.transports), UU.transports.addBeforeSendHooks(UU.config.beforeSend)
    }

    function Bd(UU) {
      let {
        internalLogger: pU,
        config: aU,
        metas: EU,
        transports: cU,
        tracesApi: XU,
        userActionsApi: dU
      } = UU, HU = null;
      return {
        pushEvent: function(UU, sU, hU) {
          let {
            skipDedupe: DU,
            spanContext: vU,
            timestampOverwriteMs: AU,
            customPayloadTransformer: nU = UU => UU
          } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          try {
            if (!Jp(EU).shouldCapture()) return;
            const MU = jp(sU),
              KU = nU({
                name: UU,
                domain: null !== hU && void 0 !== hU ? hU : aU.eventDomain,
                attributes: kU(MU) ? void 0 : MU,
                timestamp: AU ? Cp(AU) : bp(),
                trace: vU ? {
                  trace_id: vU.traceId,
                  span_id: vU.spanId
                } : XU.getTraceContext()
              }),
              VU = {
                name: KU.name,
                attributes: KU.attributes,
                domain: KU.domain
              };
            if (!DU && aU.dedupe && !WU(HU) && fp(VU, HU)) return void pU.debug("Skipping event push because it is the same as the last one\n", KU);
            const bU = HU,
              CU = Cd(EU);
            if (HU !== bU && !DU && aU.dedupe && fp(VU, HU)) return;
            HU = VU;
            const rU = {
              meta: CU,
              payload: KU,
              type: "event"
            };
            pU.debug("Pushing event\n", rU), wc(dU.getActiveUserAction(), rU) || cU.execute(rU)
          } catch (MU) {
            pU.error("Error pushing event", MU)
          }
        }
      }
    }

    function ud(UU) {
      let {
        internalLogger: pU,
        config: aU,
        metas: EU,
        transports: cU,
        tracesApi: XU,
        userActionsApi: dU
      } = UU;
      var HU;
      pU.debug("Initializing exceptions API");
      let sU = null;
      Id = null !== (HU = aU.parseStacktrace) && void 0 !== HU ? HU : Id;
      const hU = UU => {
          pU.debug("Changing stacktrace parser"), Id = null !== UU && void 0 !== UU ? UU : Id
        },
        {
          ignoreErrors: DU = [],
          preserveOriginalError: vU
        } = aU;
      return hU(aU.parseStacktrace), {
        changeStacktraceParser: hU,
        getStacktraceParser: () => Id,
        pushError: function(UU) {
          let {
            skipDedupe: HU,
            stackFrames: hU,
            type: AU,
            context: nU,
            spanContext: MU,
            timestampOverwriteMs: KU,
            originalError: VU,
            fingerprint: bU,
            fatal: CU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (!Nd(DU, null !== VU && void 0 !== VU ? VU : UU)) try {
            var rU, TU;
            if (!Jp(EU).shouldCapture()) return;
            const DU = jp(ca(ca({}, Yd(null !== VU && void 0 !== VU ? VU : UU)), null !== nU && void 0 !== nU ? nU : {})),
              fU = ca(ca(ca(ca({
                type: AU || UU.name || "Error",
                value: UU.message,
                timestamp: KU ? Cp(KU) : bp(),
                trace: MU ? {
                  trace_id: MU.traceId,
                  span_id: MU.spanId
                } : XU.getTraceContext()
              }, kU(DU) ? {} : {
                context: DU
              }), vU ? {
                originalError: VU
              } : {}), bU ? {
                fingerprint: bU
              } : {}), void 0 !== CU ? {
                fatal: CU
              } : {});
            hU = null !== (rU = hU) && void 0 !== rU ? rU : UU.stack ? null === Id || void 0 === Id ? void 0 : Id(UU).frames : void 0, (null === hU || void 0 === hU ? void 0 : hU.length) && (fU.stacktrace = {
              frames: hU
            });
            const qU = {
              type: fU.type,
              value: fU.value,
              stacktrace: fU.stacktrace,
              context: fU.context,
              fingerprint: fU.fingerprint,
              fatal: null !== (TU = fU.fatal) && void 0 !== TU && TU
            };
            if (!HU && aU.dedupe && !WU(sU) && fp(qU, sU)) return void pU.debug("Skipping error push because it is the same as the last one\n", fU);
            const lU = sU,
              RU = Cd(EU);
            if (sU !== lU && !HU && aU.dedupe && fp(qU, sU)) return;
            sU = qU;
            const FU = {
              meta: RU,
              payload: fU,
              type: "exception"
            };
            pU.debug("Pushing exception\n", FU), wc(dU.getActiveUserAction(), FU) || cU.execute(FU)
          } catch (fU) {
            pU.error("Error pushing event", fU)
          }
        }
      }
    }

    function Yd(UU) {
      let pU = UU.cause;
      return GU(pU) ? pU = UU.cause.toString() : null !== pU && (IU(UU.cause) || xU(UU.cause)) ? pU = ip(UU.cause) : null != pU && (pU = UU.cause.toString()), null == pU ? {} : {
        cause: pU
      }
    }

    function Nd(UU, pU) {
      const {
        message: aU,
        name: EU,
        stack: cU
      } = pU;
      return XU = aU + " " + EU + " " + cU, UU.some((UU => qU(UU) ? XU.includes(UU) : !!XU.match(UU)));
      var XU
    }

    function Ld(UU) {
      let {
        internalLogger: pU,
        config: aU,
        metas: EU,
        transports: cU,
        tracesApi: XU,
        userActionsApi: dU
      } = UU;
      var HU;
      pU.debug("Initializing logs API");
      let sU = null;
      const hU = null !== (HU = aU.logArgsSerializer) && void 0 !== HU ? HU : Sa;
      return {
        pushLog: function(UU) {
          let {
            context: HU,
            level: DU,
            skipDedupe: vU,
            spanContext: AU,
            timestampOverwriteMs: nU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          try {
            if (!Jp(EU).shouldCapture()) return;
            const MU = jp(HU),
              KU = {
                message: hU(UU),
                level: null !== DU && void 0 !== DU ? DU : "log",
                context: kU(MU) ? void 0 : MU,
                timestamp: nU ? Cp(nU) : bp(),
                trace: AU ? {
                  trace_id: AU.traceId,
                  span_id: AU.spanId
                } : XU.getTraceContext()
              },
              VU = {
                message: KU.message,
                level: KU.level,
                context: KU.context
              };
            if (!vU && aU.dedupe && !WU(sU) && fp(VU, sU)) return void pU.debug("Skipping log push because it is the same as the last one\n", KU);
            const bU = sU,
              CU = Cd(EU);
            if (sU !== bU && !vU && aU.dedupe && fp(VU, sU)) return;
            sU = VU;
            const rU = {
              type: "log",
              payload: KU,
              meta: CU
            };
            pU.debug("Pushing log\n", rU), wc(dU.getActiveUserAction(), rU) || cU.execute(rU)
          } catch (MU) {
            pU.error("Error pushing log\n", MU)
          }
        }
      }
    }

    function Gd(UU) {
      let {
        internalLogger: pU,
        config: aU,
        metas: EU,
        transports: cU,
        tracesApi: XU,
        userActionsApi: dU
      } = UU;
      pU.debug("Initializing measurements API");
      let HU = null;
      return {
        pushMeasurement: function(UU) {
          let {
            skipDedupe: sU,
            context: hU,
            spanContext: DU,
            timestampOverwriteMs: vU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          try {
            if (!Jp(EU).shouldCapture()) return;
            const AU = jp(hU),
              nU = ca(ca({}, UU), {}, {
                trace: DU ? {
                  trace_id: DU.traceId,
                  span_id: DU.spanId
                } : XU.getTraceContext(),
                timestamp: vU ? Cp(vU) : bp(),
                context: kU(AU) ? void 0 : AU
              }),
              MU = {
                type: nU.type,
                values: nU.values,
                context: nU.context
              };
            if (!sU && aU.dedupe && !WU(HU) && fp(MU, HU)) return void pU.debug("Skipping measurement push because it is the same as the last one\n", nU);
            const KU = HU,
              VU = Cd(EU);
            if (HU !== KU && !sU && aU.dedupe && fp(MU, HU)) return;
            HU = MU;
            const bU = {
              type: "measurement",
              payload: nU,
              meta: VU
            };
            pU.debug("Pushing measurement\n", bU), wc(dU.getActiveUserAction(), bU) || cU.execute(bU)
          } catch (AU) {
            pU.error("Error pushing measurement\n", AU)
          }
        }
      }
    }

    function Sd(UU) {
      let pU, aU, EU, cU, {
        internalLogger: XU,
        metas: dU
      } = UU;
      XU.debug("Initializing meta API");
      const HU = UU => {
          aU && dU.remove(aU), aU = {
            user: UU
          }, dU.add(aU)
        },
        sU = (UU, aU) => {
          var EU;
          const cU = null === aU || void 0 === aU ? void 0 : aU.overrides,
            XU = cU ? {
              overrides: ca(ca({}, null === pU || void 0 === pU || null === (EU = pU.session) || void 0 === EU ? void 0 : EU.overrides), cU)
            } : {};
          pU && dU.remove(pU), pU = {
            session: ca(ca({}, kU(UU) ? void 0 : UU), XU)
          }, dU.add(pU)
        },
        hU = (UU, pU) => {
          Jp(dU).notifySessionUpdate({
            type: "replace",
            session: UU,
            overrides: null === pU || void 0 === pU ? void 0 : pU.overrides
          }), sU(UU, pU)
        },
        DU = () => dU.value.session,
        vU = () => dU.value.page;
      return {
        setUser: HU,
        resetUser: HU,
        setSession: hU,
        resetSession: hU,
        getSession: DU,
        setView: (UU, pU) => {
          var aU;
          if ((null === pU || void 0 === pU ? void 0 : pU.overrides) && (Jp(dU).notifySessionUpdate({
              type: "overrides",
              overrides: pU.overrides
            }), sU(DU(), {
              overrides: pU.overrides
            })), (null === EU || void 0 === EU || null === (aU = EU.view) || void 0 === aU ? void 0 : aU.name) === (null === UU || void 0 === UU ? void 0 : UU.name)) return;
          const cU = EU;
          EU = {
            view: UU
          }, dU.add(EU), cU && dU.remove(cU)
        },
        getView: () => dU.value.view,
        setPage: UU => {
          var pU;
          const aU = qU(UU) ? ca(ca({}, null !== (pU = null === cU || void 0 === cU ? void 0 : cU.page) && void 0 !== pU ? pU : vU()), {}, {
            id: UU
          }) : UU;
          cU && dU.remove(cU), cU = {
            page: aU
          }, dU.add(cU)
        },
        getPage: vU
      }
    }

    function jd(UU, pU, aU, EU, cU) {
      let XU;
      pU.debug("Initializing traces API");
      return {
        getOTEL: () => XU,
        getTraceContext: () => {
          const UU = null === XU || void 0 === XU ? void 0 : XU.trace.getSpanContext(XU.context.active());
          return UU ? {
            trace_id: UU.traceId,
            span_id: UU.spanId
          } : void 0
        },
        initOTEL: (UU, aU) => {
          pU.debug("Initializing OpenTelemetry"), XU = {
            trace: UU,
            context: aU
          }
        },
        isOTELInitialized: () => !!XU,
        pushTraces: UU => {
          try {
            if (!Jp(EU).shouldCapture()) return;
            const aU = {
              type: "trace",
              payload: UU,
              meta: Cd(EU)
            };
            pU.debug("Pushing trace\n", aU), cU.execute(aU)
          } catch (aU) {
            pU.error("Error pushing trace\n", aU)
          }
        }
      }
    }

    function ed(UU, pU, aU, EU, cU) {
      pU.debug("Initializing API");
      let XU = null;
      const dU = mc({
          transports: cU,
          config: aU,
          internalLogger: pU,
          pushEvent: (UU, aU, EU, cU) => {
            XU ? XU(UU, aU, EU, cU) : pU.warn("pushEventImpl is not initialized. Event dropped:", {
              name: UU,
              attributes: aU,
              domain: EU,
              options: cU
            })
          }
        }),
        HU = jd(0, pU, 0, EU, cU),
        sU = {
          unpatchedConsole: UU,
          internalLogger: pU,
          userActionsApi: dU,
          config: aU,
          metas: EU,
          transports: cU,
          tracesApi: HU
        },
        hU = Bd(sU);
      return XU = hU.pushEvent, ca(ca(ca(ca(ca(ca(ca({}, HU), ud(sU)), Sd(sU)), Ld(sU)), Gd(sU)), hU), dU)
    }

    function Qd(UU, pU, aU, EU, cU, XU) {
      pU.debug("Initializing instrumentations");
      const dU = [];
      return {
        add: function() {
          pU.debug("Adding instrumentations");
          for (var HU = arguments.length, sU = new Array(HU), hU = 0; hU < HU; hU++) sU[hU] = arguments[hU];
          sU.forEach((HU => {
            pU.debug(`Adding "${HU.name}" instrumentation`), dU.some((UU => UU.name === HU.name)) ? pU.warn(`Instrumentation ${HU.name} is already added`) : (HU.unpatchedConsole = UU, HU.internalLogger = pU, HU.config = aU, HU.metas = EU, HU.transports = cU, HU.api = XU, dU.push(HU), HU.initialize())
          }))
        },
        get instrumentations() {
          return [...dU]
        },
        remove: function() {
          pU.debug("Removing instrumentations");
          for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
          aU.forEach((UU => {
            var aU, EU;
            pU.debug(`Removing "${UU.name}" instrumentation`);
            const cU = dU.reduce(((pU, aU, EU) => null === pU && aU.name === UU.name ? EU : null), null);
            null !== cU ? (null === (aU = (EU = dU[cU]).destroy) || void 0 === aU || aU.call(EU), dU.splice(cU, 1)) : pU.warn(`Instrumentation "${UU.name}" is not added`)
          }))
        }
      }
    }

    function td(UU) {
      UU.instrumentations.add(...UU.config.instrumentations)
    }

    function Jd(UU) {
      const pU = Pd(UU),
        aU = xd(pU, UU);
      if (KU() && !UU.isolate) return void aU.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      aU.debug("Initializing");
      const EU = rd(0, aU),
        cU = ld(pU, aU, UU, EU),
        XU = ed(pU, aU, UU, EU, cU),
        dU = bU(pU, aU, UU, EU, cU, XU, Qd(pU, aU, UU, EU, cU, XU));
      return Wd(dU), zd(dU), td(dU), dU
    }

    function yd(UU) {
      const pU = Ad(UU);
      if (pU) return Jd(pU)
    }
  },
  11352: function(UU, pU, aU) {
    var EU;
    ! function(cU, XU) {
      var dU = "function",
        HU = "undefined",
        sU = "object",
        hU = "string",
        DU = "major",
        vU = "model",
        AU = "name",
        nU = "type",
        MU = "vendor",
        KU = "version",
        VU = "architecture",
        bU = "console",
        CU = "mobile",
        rU = "tablet",
        TU = "smarttv",
        fU = "wearable",
        WU = "embedded",
        qU = "Amazon",
        lU = "Apple",
        RU = "ASUS",
        FU = "BlackBerry",
        PU = "Browser",
        IU = "Chrome",
        ZU = "Firefox",
        xU = "Google",
        zU = "Honor",
        BU = "Huawei",
        uU = "LG",
        YU = "Microsoft",
        NU = "Motorola",
        LU = "Nvidia",
        GU = "OnePlus",
        SU = "Opera",
        iU = "OPPO",
        jU = "Samsung",
        eU = "Sharp",
        QU = "Sony",
        tU = "Xiaomi",
        JU = "Zebra",
        yU = "Facebook",
        kU = "Chromium OS",
        oU = "Mac OS",
        gU = " Browser",
        mU = function(UU, pU) {
          var aU = {};
          for (var EU in UU) pU[EU] && pU[EU].length % 2 === 0 ? aU[EU] = pU[EU].concat(UU[EU]) : aU[EU] = UU[EU];
          return aU
        },
        wU = function(UU) {
          for (var pU = {}, aU = 0; aU < UU.length; aU++) pU[UU[aU].toUpperCase()] = UU[aU];
          return pU
        },
        OU = function(UU, pU) {
          return typeof UU === hU && -1 !== Up(pU).indexOf(Up(UU))
        },
        Up = function(UU) {
          return UU.toLowerCase()
        },
        pp = function(UU, pU) {
          if (typeof UU === hU) return UU = UU.replace(/^\s\s*/, ""), typeof pU === HU ? UU : UU.substring(0, 500)
        },
        ap = function(UU, pU) {
          for (var aU, EU, cU, HU, hU, DU, vU = 0; vU < pU.length && !hU;) {
            var AU = pU[vU],
              nU = pU[vU + 1];
            for (aU = EU = 0; aU < AU.length && !hU && AU[aU];)
              if (hU = AU[aU++].exec(UU))
                for (cU = 0; cU < nU.length; cU++) DU = hU[++EU], typeof(HU = nU[cU]) === sU && HU.length > 0 ? 2 === HU.length ? typeof HU[1] == dU ? this[HU[0]] = HU[1].call(this, DU) : this[HU[0]] = HU[1] : 3 === HU.length ? typeof HU[1] !== dU || HU[1].exec && HU[1].test ? this[HU[0]] = DU ? DU.replace(HU[1], HU[2]) : XU : this[HU[0]] = DU ? HU[1].call(this, DU, HU[2]) : XU : 4 === HU.length && (this[HU[0]] = DU ? HU[3].call(this, DU.replace(HU[1], HU[2])) : XU) : this[HU] = DU || XU;
            vU += 2
          }
        },
        Ep = function(UU, pU) {
          for (var aU in pU)
            if (typeof pU[aU] === sU && pU[aU].length > 0) {
              for (var EU = 0; EU < pU[aU].length; EU++)
                if (OU(pU[aU][EU], UU)) return "?" === aU ? XU : aU
            } else if (OU(pU[aU], UU)) return "?" === aU ? XU : aU;
          return pU.hasOwnProperty("*") ? pU["*"] : UU
        },
        cp = {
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
        Xp = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [KU, [AU, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [KU, [AU, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [AU, KU],
            [/opios[\/ ]+([\w\.]+)/i],
            [KU, [AU, SU + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [KU, [AU, SU + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [KU, [AU, SU]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [KU, [AU, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [KU, [AU, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [AU, KU],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [KU, [AU, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [KU, [AU, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [KU, [AU, "UC" + PU]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [KU, [AU, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [KU, [AU, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [KU, [AU, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [KU, [AU, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [KU, [AU, "Smart Lenovo " + PU]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [AU, /(.+)/, "$1 Secure " + PU], KU
            ],
            [/\bfocus\/([\w\.]+)/i],
            [KU, [AU, ZU + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [KU, [AU, SU + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [KU, [AU, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [KU, [AU, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [KU, [AU, SU + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [KU, [AU, "MIUI" + gU]],
            [/fxios\/([\w\.-]+)/i],
            [KU, [AU, ZU]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [KU, [AU, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [AU, /(.+)/, "$1Browser"], KU
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [AU, /(.+)/, "$1" + gU], KU
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [KU, [AU, jU + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [KU, [AU, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [AU, "Sogou Mobile"], KU
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [AU, KU],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [AU],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [KU, AU],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [AU, yU], KU
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [AU, KU],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [KU, [AU, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [KU, [AU, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [KU, [AU, IU + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [AU, IU + " WebView"], KU
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [KU, [AU, "Android " + PU]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [AU, KU],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [KU, [AU, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [KU, AU],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [AU, [KU, Ep, {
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
            [AU, KU],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [AU, "Netscape"], KU
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [AU, KU],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [KU, [AU, ZU + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [AU, [KU, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [AU, [KU, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [VU, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [VU, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [VU, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [VU, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [VU, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [VU, /ower/, "", Up]
            ],
            [/ sun4\w[;\)]/i],
            [
              [VU, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [VU, Up]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [vU, [MU, jU],
              [nU, rU]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [vU, [MU, jU],
              [nU, CU]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [vU, [MU, lU],
              [nU, CU]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [vU, [MU, lU],
              [nU, rU]
            ],
            [/(macintosh);/i],
            [vU, [MU, lU]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [vU, [MU, eU],
              [nU, CU]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [vU, [MU, zU],
              [nU, rU]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [vU, [MU, zU],
              [nU, CU]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [vU, [MU, BU],
              [nU, rU]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [vU, [MU, BU],
              [nU, CU]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [vU, /_/g, " "],
              [MU, tU],
              [nU, rU]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [vU, /_/g, " "],
              [MU, tU],
              [nU, CU]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [vU, [MU, iU],
              [nU, CU]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [vU, [MU, Ep, {
                OnePlus: ["304", "403", "203"],
                "*": iU
              }],
              [nU, rU]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [vU, [MU, "Vivo"],
              [nU, CU]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [vU, [MU, "Realme"],
              [nU, CU]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [vU, [MU, NU],
              [nU, CU]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [vU, [MU, NU],
              [nU, rU]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [vU, [MU, uU],
              [nU, rU]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [vU, [MU, uU],
              [nU, CU]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [vU, [MU, "Lenovo"],
              [nU, rU]
            ],
            [/(nokia) (t[12][01])/i],
            [MU, vU, [nU, rU]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [vU, /_/g, " "],
              [nU, CU],
              [MU, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [vU, [MU, xU],
              [nU, rU]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [vU, [MU, xU],
              [nU, CU]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [vU, [MU, QU],
              [nU, CU]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [vU, "Xperia Tablet"],
              [MU, QU],
              [nU, rU]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [vU, [MU, GU],
              [nU, CU]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [vU, [MU, qU],
              [nU, rU]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [vU, /(.+)/g, "Fire Phone $1"],
              [MU, qU],
              [nU, CU]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [vU, MU, [nU, rU]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [vU, [MU, FU],
              [nU, CU]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [vU, [MU, RU],
              [nU, rU]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [vU, [MU, RU],
              [nU, CU]
            ],
            [/(nexus 9)/i],
            [vU, [MU, "HTC"],
              [nU, rU]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [MU, [vU, /_/g, " "],
              [nU, CU]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [vU, [MU, "TCL"],
              [nU, rU]
            ],
            [/(itel) ((\w+))/i],
            [
              [MU, Up], vU, [nU, Ep, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [vU, [MU, "Acer"],
              [nU, rU]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [vU, [MU, "Meizu"],
              [nU, CU]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [vU, [MU, "Ulefone"],
              [nU, CU]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [vU, [MU, "Energizer"],
              [nU, CU]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [vU, [MU, "Cat"],
              [nU, CU]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [vU, [MU, "Smartfren"],
              [nU, CU]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [vU, [MU, "Nothing"],
              [nU, CU]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [vU, [MU, "Archos"],
              [nU, rU]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [vU, [MU, "Archos"],
              [nU, CU]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [MU, vU, [nU, rU]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [MU, vU, [nU, CU]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [MU, vU, [nU, rU]],
            [/(surface duo)/i],
            [vU, [MU, YU],
              [nU, rU]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [vU, [MU, "Fairphone"],
              [nU, CU]
            ],
            [/(u304aa)/i],
            [vU, [MU, "AT&T"],
              [nU, CU]
            ],
            [/\bsie-(\w*)/i],
            [vU, [MU, "Siemens"],
              [nU, CU]
            ],
            [/\b(rct\w+) b/i],
            [vU, [MU, "RCA"],
              [nU, rU]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [vU, [MU, "Dell"],
              [nU, rU]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [vU, [MU, "Verizon"],
              [nU, rU]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [vU, [MU, "Barnes & Noble"],
              [nU, rU]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [vU, [MU, "NuVision"],
              [nU, rU]
            ],
            [/\b(k88) b/i],
            [vU, [MU, "ZTE"],
              [nU, rU]
            ],
            [/\b(nx\d{3}j) b/i],
            [vU, [MU, "ZTE"],
              [nU, CU]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [vU, [MU, "Swiss"],
              [nU, CU]
            ],
            [/\b(zur\d{3}) b/i],
            [vU, [MU, "Swiss"],
              [nU, rU]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [vU, [MU, "Zeki"],
              [nU, rU]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [MU, "Dragon Touch"], vU, [nU, rU]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [vU, [MU, "Insignia"],
              [nU, rU]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [vU, [MU, "NextBook"],
              [nU, rU]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [MU, "Voice"], vU, [nU, CU]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [MU, "LvTel"], vU, [nU, CU]
            ],
            [/\b(ph-1) /i],
            [vU, [MU, "Essential"],
              [nU, CU]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [vU, [MU, "Envizen"],
              [nU, rU]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [vU, [MU, "MachSpeed"],
              [nU, rU]
            ],
            [/\btu_(1491) b/i],
            [vU, [MU, "Rotor"],
              [nU, rU]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [vU, [MU, LU],
              [nU, rU]
            ],
            [/(sprint) (\w+)/i],
            [MU, vU, [nU, CU]],
            [/(kin\.[onetw]{3})/i],
            [
              [vU, /\./g, " "],
              [MU, YU],
              [nU, CU]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [vU, [MU, JU],
              [nU, rU]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [vU, [MU, JU],
              [nU, CU]
            ],
            [/smart-tv.+(samsung)/i],
            [MU, [nU, TU]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [vU, /^/, "SmartTV"],
              [MU, jU],
              [nU, TU]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [MU, uU],
              [nU, TU]
            ],
            [/(apple) ?tv/i],
            [MU, [vU, lU + " TV"],
              [nU, TU]
            ],
            [/crkey/i],
            [
              [vU, IU + "cast"],
              [MU, xU],
              [nU, TU]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [vU, [MU, qU],
              [nU, TU]
            ],
            [/(shield \w+ tv)/i],
            [vU, [MU, LU],
              [nU, TU]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [vU, [MU, eU],
              [nU, TU]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [vU, [MU, QU],
              [nU, TU]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [vU, [MU, tU],
              [nU, TU]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [MU, vU, [nU, TU]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [MU, pp],
              [vU, pp],
              [nU, TU]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [vU, [nU, TU]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [nU, TU]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [MU, vU, [nU, bU]],
            [/droid.+; (shield)( bui|\))/i],
            [vU, [MU, LU],
              [nU, bU]
            ],
            [/(playstation \w+)/i],
            [vU, [MU, QU],
              [nU, bU]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [vU, [MU, YU],
              [nU, bU]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [vU, [MU, jU],
              [nU, fU]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [MU, vU, [nU, fU]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [vU, [MU, iU],
              [nU, fU]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [vU, [MU, lU],
              [nU, fU]
            ],
            [/(opwwe\d{3})/i],
            [vU, [MU, GU],
              [nU, fU]
            ],
            [/(moto 360)/i],
            [vU, [MU, NU],
              [nU, fU]
            ],
            [/(smartwatch 3)/i],
            [vU, [MU, QU],
              [nU, fU]
            ],
            [/(g watch r)/i],
            [vU, [MU, uU],
              [nU, fU]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [vU, [MU, JU],
              [nU, fU]
            ],
            [/droid.+; (glass) \d/i],
            [vU, [MU, xU],
              [nU, fU]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [MU, vU, [nU, fU]],
            [/; (quest( \d| pro)?)/i],
            [vU, [MU, yU],
              [nU, fU]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [MU, [nU, WU]],
            [/(aeobc)\b/i],
            [vU, [MU, qU],
              [nU, WU]
            ],
            [/(homepod).+mac os/i],
            [vU, [MU, lU],
              [nU, WU]
            ],
            [/windows iot/i],
            [
              [nU, WU]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [vU, [nU, CU]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [vU, [nU, rU]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [nU, rU]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [nU, CU]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [vU, [MU, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [KU, [AU, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [AU, KU],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [KU, [AU, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [AU, KU],
            [/ladybird\//i],
            [
              [AU, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [KU, AU]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [AU, KU],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [AU, [KU, Ep, cp]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [KU, Ep, cp],
              [AU, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [KU, /_/g, "."],
              [AU, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [AU, oU],
              [KU, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [KU, AU],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [AU, /(.+)/, "$1 Touch"], KU
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [AU, KU],
            [/\(bb(10);/i],
            [KU, [AU, FU]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [KU, [AU, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [KU, [AU, ZU + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [KU, [AU, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [KU, [AU, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [KU, [AU, IU + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [AU, kU], KU
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [AU, KU],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [AU, "Solaris"], KU
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [AU, KU]
          ]
        },
        dp = function(UU, pU) {
          if (typeof UU === sU && (pU = UU, UU = XU), !(this instanceof dp)) return new dp(UU, pU).getResult();
          var aU = typeof cU !== HU && cU.navigator ? cU.navigator : XU,
            EU = UU || (aU && aU.userAgent ? aU.userAgent : ""),
            bU = aU && aU.userAgentData ? aU.userAgentData : XU,
            TU = pU ? mU(Xp, pU) : Xp,
            fU = aU && aU.userAgent == EU;
          return this.getBrowser = function() {
            var UU, pU = {};
            return pU[AU] = XU, pU[KU] = XU, ap.call(pU, EU, TU.browser), pU[DU] = typeof(UU = pU[KU]) === hU ? UU.replace(/[^\d\.]/g, "").split(".")[0] : XU, fU && aU && aU.brave && typeof aU.brave.isBrave == dU && (pU[AU] = "Brave"), pU
          }, this.getCPU = function() {
            var UU = {};
            return UU[VU] = XU, ap.call(UU, EU, TU.cpu), UU
          }, this.getDevice = function() {
            var UU = {};
            return UU[MU] = XU, UU[vU] = XU, UU[nU] = XU, ap.call(UU, EU, TU.device), fU && !UU[nU] && bU && bU.mobile && (UU[nU] = CU), fU && "Macintosh" == UU[vU] && aU && typeof aU.standalone !== HU && aU.maxTouchPoints && aU.maxTouchPoints > 2 && (UU[vU] = "iPad", UU[nU] = rU), UU
          }, this.KV = function() {
            var UU = {};
            return UU[AU] = XU, UU[KU] = XU, ap.call(UU, EU, TU.engine), UU
          }, this.getOS = function() {
            var UU = {};
            return UU[AU] = XU, UU[KU] = XU, ap.call(UU, EU, TU.os), fU && !UU[AU] && bU && bU.platform && "Unknown" != bU.platform && (UU[AU] = bU.platform.replace(/chrome os/i, kU).replace(/macos/i, oU)), UU
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.KV(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return EU
          }, this.setUA = function(UU) {
            return EU = typeof UU === hU && UU.length > 500 ? pp(UU, 500) : UU, this
          }, this.setUA(EU), this
        };
      dp.VERSION = "1.0.41", dp.BROWSER = wU([AU, KU, DU]), dp.CPU = wU([VU]), dp.DEVICE = wU([vU, MU, nU, bU, CU, TU, rU, fU, WU]), dp.ENGINE = dp.OS = wU([AU, KU]), typeof pU !== HU ? (UU.exports && (pU = UU.exports = dp), pU.UAParser = dp) : aU.amdO ? (EU = function() {
        return dp
      }.call(pU, aU, pU, UU)) === XU || (UU.exports = EU) : typeof cU !== HU && (cU.UAParser = dp);
      var Hp = typeof cU !== HU && (cU.jQuery || cU.Zepto);
      if (Hp && !Hp.ua) {
        var sp = new dp;
        Hp.ua = sp.getResult(), Hp.ua.get = function() {
          return sp.getUA()
        }, Hp.ua.set = function(UU) {
          sp.setUA(UU);
          var pU = sp.getResult();
          for (var aU in pU) Hp.ua[aU] = pU[aU]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);