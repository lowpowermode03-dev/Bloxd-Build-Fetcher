export const id = 41;
export const ids = [41];
export const modules = {
  11467: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BaseExtension: () => cz,
      BaseInstrumentation: () => gz,
      BaseTransport: () => bc,
      CSPInstrumentation: () => Cc,
      ConsoleInstrumentation: () => Tz,
      ConsoleTransport: () => Dc,
      EVENT_CLICK: () => WF,
      EVENT_NAVIGATION: () => VF,
      EVENT_ROUTE_CHANGE: () => bF,
      EVENT_SESSION_EXTEND: () => OF,
      EVENT_SESSION_RESUME: () => RF,
      EVENT_SESSION_START: () => HF,
      EVENT_VIEW_CHANGED: () => aF,
      ErrorsInstrumentation: () => Lz,
      FetchTransport: () => zg,
      InternalLoggerLevel: () => KF,
      LogLevel: () => az,
      MAX_SESSION_PERSISTENCE_TIME: () => kC,
      NavigationInstrumentation: () => fc,
      Observable: () => Vz,
      PerformanceInstrumentation: () => pw,
      PersistentSessionsManager: () => XF,
      SESSION_EXPIRATION_TIME: () => cC,
      SESSION_INACTIVITY_TIME: () => gC,
      STORAGE_KEY: () => wC,
      SessionInstrumentation: () => kz,
      TransportItemType: () => xc,
      UserActionInstrumentation: () => ow,
      UserActionState: () => hw,
      VERSION: () => yz,
      ViewInstrumentation: () => ez,
      VolatileSessionsManager: () => mF,
      WebVitalsInstrumentation: () => sI,
      allLogLevels: () => Rz,
      browserMeta: () => ac,
      buildStackFrame: () => Gz,
      captureMetas: () => Jg,
      createInternalLogger: () => yg,
      createPromiseBuffer: () => sc,
      createSession: () => Rc,
      deepEqual: () => PF,
      defaultEventDomain: () => IC,
      defaultExceptionType: () => Ez,
      defaultGlobalObjectKey: () => kg,
      defaultInternalLoggerLevel: () => rF,
      defaultLogLevel: () => Hz,
      faro: () => tC,
      genShortID: () => SF,
      getCurrentTimestamp: () => JF,
      getDataFromSafariExtensions: () => Jz,
      getIgnoreUrls: () => KC,
      getInternalFaroFromGlobalObject: () => MC,
      getStackFramesFromError: () => Uz,
      getTransportBody: () => Qc,
      getUrlFromResource: () => rC,
      getWebInstrumentations: () => Uc,
      globalObject: () => vC,
      initializeFaro: () => lg,
      internalGlobalObjectKey: () => nC,
      isArray: () => ZC,
      isBoolean: () => RC,
      isDomError: () => BC,
      isDomException: () => XC,
      isElement: () => LC,
      isElementDefined: () => mC,
      isEmpty: () => jC,
      isError: () => hC,
      isErrorDefined: () => dC,
      isErrorEvent: () => TC,
      isEvent: () => qC,
      isEventDefined: () => uC,
      isFunction: () => xC,
      isInstanceOf: () => SC,
      isInt: () => HC,
      isInternalFaroOnGlobalObject: () => iC,
      isMap: () => eC,
      isMapDefined: () => lC,
      isNull: () => WC,
      isNumber: () => aC,
      isObject: () => bC,
      isPrimitive: () => DC,
      isRegExp: () => EC,
      isString: () => VC,
      isSymbol: () => OC,
      isSyntheticEvent: () => sC,
      isThenable: () => QC,
      isToString: () => UC,
      isTypeof: () => fC,
      isUndefined: () => PC,
      makeCoreConfig: () => pg,
      noop: () => jF,
      osMeta: () => Hc,
      parseStacktrace: () => Sz,
      sdkMeta: () => Oc,
      setInternalFaroOnGlobalObject: () => NC,
      transportItemTypeToBodyKey: () => Zc,
      unknownString: () => lz,
      userActionDataAttribute: () => nw,
      userActionTimeoutDataAttribute: () => Mw
    });
    const IC = "browser",
      wC = "com.grafana.faro.session",
      cC = 144e5,
      gC = 9e5,
      yC = 1e3,
      kC = gC,
      GC = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: kC
      };
    const vC = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof zC.g ? zC.g : "undefined" !== typeof self ? self : void 0;

    function pC(CC) {
      if (CC.config.preventGlobalExposure) CC.internalLogger.debug("Skipping registering public Faro instance in the global scope");
      else {
        if (CC.internalLogger.debug(`Registering public faro reference in the global scope using "${CC.config.globalObjectKey}" key`), CC.config.globalObjectKey in vC) return void CC.internalLogger.warn(`Skipping global registration due to key "${CC.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
        Object.defineProperty(vC, CC.config.globalObjectKey, {
          configurable: !1,
          writable: !1,
          value: CC
        })
      }
    }
    const nC = "_faroInternal";

    function MC() {
      return vC[nC]
    }

    function NC(CC) {
      CC.config.isolate ? CC.internalLogger.debug("Skipping registering internal Faro instance on global object") : (CC.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(vC, nC, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: CC
      }))
    }

    function iC() {
      return nC in vC
    }
    let tC = {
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

    function JC(CC, FC, zC, IC, wC, cC, gC) {
      return FC.debug("Initializing Faro"), tC = {
        api: cC,
        config: zC,
        instrumentations: gC,
        internalLogger: FC,
        metas: IC,
        pause: wC.pause,
        transports: wC,
        unpatchedConsole: CC,
        unpause: wC.unpause
      }, NC(tC), pC(tC), tC
    }

    function fC(CC, FC) {
      return typeof CC === FC
    }

    function UC(CC, FC) {
      return Object.prototype.toString.call(CC) === `[object ${FC}]`
    }

    function SC(CC, FC) {
      try {
        return CC instanceof FC
      } catch (zC) {
        return !1
      }
    }
    const PC = CC => fC(CC, "undefined"),
      WC = CC => fC(CC, "null"),
      VC = CC => fC(CC, "string"),
      aC = CC => fC(CC, "number") && !isNaN(CC) || fC(CC, "bigint"),
      HC = CC => aC(CC) && Number.isInteger(CC),
      RC = CC => fC(CC, "boolean"),
      OC = CC => fC(CC, "symbol"),
      bC = CC => !WC(CC) && fC(CC, "object"),
      xC = CC => fC(CC, "function"),
      ZC = CC => UC(CC, "Array"),
      EC = CC => UC(CC, "RegExp"),
      QC = CC => xC(null === CC || void 0 === CC ? void 0 : CC.then),
      DC = CC => !bC(CC) && !xC(CC),
      uC = "undefined" !== typeof Event,
      qC = CC => uC && SC(CC, Event),
      dC = "undefined" !== typeof Error,
      hC = CC => dC && SC(CC, Error),
      TC = CC => UC(CC, "ErrorEvent"),
      BC = CC => UC(CC, "DOMError"),
      XC = CC => UC(CC, "DOMException"),
      mC = "undefined" !== typeof Element,
      LC = CC => mC && SC(CC, Element),
      lC = "undefined" !== typeof Map,
      eC = CC => lC && SC(CC, Map),
      sC = CC => bC(CC) && "nativeEvent" in CC && "preventDefault" in CC && "stopPropagation" in CC;

    function jC(CC) {
      return null == CC || (ZC(CC) || VC(CC) ? 0 === CC.length : !!bC(CC) && 0 === Object.keys(CC).length)
    }

    function KC() {
      return tC.transports.transports.flatMap((CC => CC.getIgnoreUrls()))
    }

    function YC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return KC().some((FC => CC && null != CC.match(FC)))
    }

    function rC(CC) {
      return VC(CC) ? CC : CC instanceof URL ? CC.href : !jC(CC) && xC(null === CC || void 0 === CC ? void 0 : CC.toString) ? CC.toString() : void 0
    }
    const AC = "sessionStorage",
      oC = "localStorage";

    function CF(CC) {
      try {
        let FC;
        FC = window[CC];
        const zC = "__faro_storage_test__";
        return FC.setItem(zC, zC), FC.removeItem(zC), !0
      } catch (zC) {
        var FC;
        return null === (FC = tC.internalLogger) || void 0 === FC || FC.info(`Web storage of type ${CC} is not available. Reason: ${zC}`), !1
      }
    }

    function FF(CC, FC) {
      return gF(FC) ? window[FC].getItem(CC) : null
    }

    function zF(CC, FC, zC) {
      if (gF(zC)) try {
        window[zC].setItem(CC, FC)
      } catch (IC) {}
    }

    function IF(CC, FC) {
      gF(FC) && window[FC].removeItem(CC)
    }
    const wF = CF(oC),
      cF = CF(AC);

    function gF(CC) {
      return CC === oC ? wF : CC === AC && cF
    }

    function yF(CC) {
      return yF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, yF(CC)
    }

    function kF(CC, FC) {
      if ("object" != yF(CC) || !CC) return CC;
      var zC = CC[Symbol.toPrimitive];
      if (void 0 !== zC) {
        var IC = zC.call(CC, FC || "default");
        if ("object" != yF(IC)) return IC;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === FC ? String : Number)(CC)
    }

    function GF(CC) {
      var FC = kF(CC, "string");
      return "symbol" == yF(FC) ? FC : FC + ""
    }

    function vF(CC, FC, zC) {
      return (FC = GF(FC)) in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }

    function pF(CC, FC) {
      var zC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var IC = Object.getOwnPropertySymbols(CC);
        FC && (IC = IC.filter((function(FC) {
          return Object.getOwnPropertyDescriptor(CC, FC).enumerable
        }))), zC.push.apply(zC, IC)
      }
      return zC
    }

    function nF(CC) {
      for (var FC = 1; FC < arguments.length; FC++) {
        var zC = null != arguments[FC] ? arguments[FC] : {};
        FC % 2 ? pF(Object(zC), !0).forEach((function(FC) {
          vF(CC, FC, zC[FC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(zC)) : pF(Object(zC)).forEach((function(FC) {
          Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(zC, FC))
        }))
      }
      return CC
    }

    function MF(CC) {
      return Math.min(1, Math.max(0, CC))
    }

    function NF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tC;
      var FC, zC, IC;
      const wC = CC.config.sessionTracking,
        cC = null !== (FC = null !== (zC = null === wC || void 0 === wC || null === (IC = wC.sampler) || void 0 === IC ? void 0 : IC.call(wC, {
          metas: CC.metas.value
        })) && void 0 !== zC ? zC : null === wC || void 0 === wC ? void 0 : wC.samplingRate) && void 0 !== FC ? FC : 1,
        gC = "number" === typeof cC ? MF(cC) : 0;
      if (!(gC > 0)) return !1;
      if (1 === gC) return !0;
      try {
        const CC = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === CC || void 0 === CC ? void 0 : CC.getRandomValues)) {
          const FC = new Uint32Array(1);
          return CC.getRandomValues(FC), FC[0] / Math.pow(2, 32) < gC
        }
      } catch (yC) {}
      return Math.random() < gC
    }

    function iF() {
      return Date.now()
    }

    function tF() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function JF() {
      return (new Date).toISOString()
    }

    function fF(CC) {
      return new Date(CC).toISOString()
    }
    const UF = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function SF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const FC = new Uint32Array(CC),
        zC = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === zC || void 0 === zC ? void 0 : zC.getRandomValues) zC.getRandomValues(FC);
      else
        for (let wC = 0; wC < CC; wC++) FC[wC] = Math.floor(4294967296 * Math.random());
      let IC = "";
      for (let wC = 0; wC < CC; wC++) IC += UF[FC[wC] % 59];
      return IC
    }

    function PF(CC, FC) {
      if (CC === FC) return !0;
      if (fC(CC, "number") && isNaN(CC)) return fC(FC, "number") && isNaN(FC);
      const zC = ZC(CC),
        IC = ZC(FC);
      if (zC !== IC) return !1;
      if (zC && IC) {
        const zC = CC.length;
        if (zC !== FC.length) return !1;
        for (let IC = zC; 0 !== IC--;)
          if (!PF(CC[IC], FC[IC])) return !1;
        return !0
      }
      const wC = bC(CC),
        cC = bC(FC);
      if (wC !== cC) return !1;
      if (CC && FC && wC && cC) {
        const zC = Object.keys(CC),
          IC = Object.keys(FC);
        if (zC.length !== IC.length) return !1;
        for (let CC of zC)
          if (!IC.includes(CC)) return !1;
        for (let wC of zC)
          if (!PF(CC[wC], FC[wC])) return !1;
        return !0
      }
      return !1
    }
    const WF = "click",
      VF = "navigation",
      aF = "view_changed",
      HF = "session_start",
      RF = "session_resume",
      OF = "session_extend",
      bF = "route_change";

    function xF() {
      let {
        sessionId: CC,
        started: FC,
        lastActivity: zC,
        isSampled: IC = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, wC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tC;
      var cC;
      const gC = iF(),
        yC = null === (cC = wC.config) || void 0 === cC || null === (cC = cC.sessionTracking) || void 0 === cC ? void 0 : cC.generateSessionId;
      return null == CC && (CC = "function" === typeof yC ? yC() : SF()), {
        sessionId: CC,
        lastActivity: null !== zC && void 0 !== zC ? zC : gC,
        started: null !== FC && void 0 !== FC ? FC : gC,
        isSampled: IC
      }
    }

    function ZF(CC) {
      if (null == CC) return !1;
      const FC = iF();
      return FC - CC.started < 144e5 && FC - CC.lastActivity < gC
    }

    function EF(CC) {
      let {
        fetchUserSession: FC,
        storeUserSession: zC,
        adoptSession: IC,
        updateInterval: wC = 0
      } = CC, yC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tC, kC = 0;
      return function() {
        let {
          forceSessionExtend: CC = !1,
          refreshActivity: GC = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var vC, pC;
        if (!FC || !zC) return;
        const nC = iF();
        if (!CC && nC < kC && kC - nC <= wC) return;
        const MC = yC.config.sessionTracking,
          NC = null === MC || void 0 === MC ? void 0 : MC.persistent;
        if (NC && !wF || !NC && !cF) return;
        const iC = FC();
        if (kC = Math.min(nC + wC, (null !== (vC = null === iC || void 0 === iC ? void 0 : iC.started) && void 0 !== vC ? vC : nC) + cC, (null !== (pC = null === iC || void 0 === iC ? void 0 : iC.lastActivity) && void 0 !== pC ? pC : nC) + gC), !1 === CC && ZF(iC)) {
          var tC;
          GC && zC(nF(nF({}, iC), {}, {
            lastActivity: nC
          }));
          const CC = null === (tC = yC.metas.value.session) || void 0 === tC ? void 0 : tC.id;
          null != IC && null != iC.sessionMeta && iC.sessionId !== CC && IC(iC.sessionMeta)
        } else {
          var JC, fC, UC;
          let CC = DF(xF({
            isSampled: NF(yC)
          }, yC), iC, yC);
          kC = nC + wC, zC(CC), null === (JC = yC.api) || void 0 === JC || JC.setSession(CC.sessionMeta), null === MC || void 0 === MC || null === (fC = MC.onSessionChange) || void 0 === fC || fC.call(MC, null !== (UC = null === iC || void 0 === iC ? void 0 : iC.sessionMeta) && void 0 !== UC ? UC : null, CC.sessionMeta)
        }
      }
    }

    function QF(CC) {
      let FC, {
          fetchUserSession: zC,
          storeUserSession: IC,
          updateInterval: wC = 0
        } = CC,
        cC = 0;
      return CC => {
        const gC = iF();
        if (CC === FC && gC < cC && cC - gC <= wC) return;
        FC = CC, cC = gC + wC;
        const yC = zC();
        (null === yC || void 0 === yC ? void 0 : yC.sessionId) === CC && ZF(yC) && IC(nF(nF({}, yC), {}, {
          lastActivity: gC
        }))
      }
    }

    function DF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tC;
      var IC, wC, cC, gC, yC, kC;
      const GC = nF(nF({}, CC), {}, {
          sessionMeta: {
            id: CC.sessionId,
            attributes: qF(nF(nF(nF({}, null === (IC = zC.config.sessionTracking) || void 0 === IC || null === (IC = IC.session) || void 0 === IC ? void 0 : IC.attributes), null !== (wC = null === (cC = zC.metas.value.session) || void 0 === cC ? void 0 : cC.attributes) && void 0 !== wC ? wC : {}), {}, {
              isSampled: CC.isSampled.toString()
            }))
          }
        }),
        vC = null !== (gC = null === (yC = zC.metas.value.session) || void 0 === yC ? void 0 : yC.overrides) && void 0 !== gC ? gC : null === FC || void 0 === FC || null === (kC = FC.sessionMeta) || void 0 === kC ? void 0 : kC.overrides;
      jC(vC) || (GC.sessionMeta.overrides = vC);
      const pC = null === FC || void 0 === FC ? void 0 : FC.sessionId;
      return null != pC && (GC.sessionMeta.attributes.previousSession = pC), GC
    }

    function uF(CC) {
      let {
        fetchUserSession: FC,
        storeUserSession: zC
      } = CC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tC, wC = !1;
      return function(CC) {
        if (wC) return;
        const cC = CC.session,
          gC = FC();
        let yC = null === cC || void 0 === cC ? void 0 : cC.id;
        const kC = null === cC || void 0 === cC ? void 0 : cC.attributes,
          GC = null === cC || void 0 === cC ? void 0 : cC.overrides,
          vC = null === gC || void 0 === gC ? void 0 : gC.sessionMeta,
          pC = null === vC || void 0 === vC ? void 0 : vC.overrides,
          nC = !!GC && !PF(GC, pC),
          MC = !!kC && !PF(kC, null === vC || void 0 === vC ? void 0 : vC.attributes);
        if (cC && yC !== (null === gC || void 0 === gC ? void 0 : gC.sessionId) || MC || nC) {
          var NC, iC;
          const CC = null != gC && yC === gC.sessionId,
            FC = DF(CC ? gC : xF({
              sessionId: yC,
              isSampled: NF(IC)
            }, IC), gC, IC),
            cC = null === gC || void 0 === gC || null === (NC = gC.sessionMeta) || void 0 === NC || null === (NC = NC.attributes) || void 0 === NC ? void 0 : NC.previousSession;
          CC && null != cC && cC !== FC.sessionId && (FC.sessionMeta.attributes.previousSession = cC), (null === (iC = FC.sessionMeta.attributes) || void 0 === iC ? void 0 : iC.previousSession) === FC.sessionId && delete FC.sessionMeta.attributes.previousSession, zC(FC), dF(IC, nC, GC, pC), wC = !0;
          try {
            IC.api.setSession(FC.sessionMeta)
          } finally {
            wC = !1
          }
        }
      }
    }

    function qF(CC) {
      const FC = {};
      for (const zC of Object.keys(CC)) {
        const IC = CC[zC];
        void 0 !== IC && (FC[zC] = IC)
      }
      return FC
    }

    function dF(CC, FC) {
      let zC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      var IC, wC, cC;
      if (!FC) return;
      const gC = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}).serviceName,
        yC = null !== (IC = null !== (wC = zC.serviceName) && void 0 !== wC ? wC : null === (cC = CC.metas.value.app) || void 0 === cC ? void 0 : cC.name) && void 0 !== IC ? IC : "";
      gC && gC !== yC && CC.api.pushEvent("service_name_override", {
        serviceName: gC,
        previousServiceName: yC
      })
    }

    function hF() {
      const CC = new WeakSet;
      return function(FC, zC) {
        if (bC(zC) && null !== zC) {
          if (CC.has(zC)) return null;
          CC.add(zC)
        }
        return zC
      }
    }

    function TF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== CC && void 0 !== CC ? CC : {}, hF())
    }

    function BF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const FC = {};
      for (const [zC, IC] of Object.entries(CC)) FC[zC] = bC(IC) && null !== IC ? TF(IC) : String(IC);
      return FC
    }
    var XF = class CC {
      constructor() {
        var FC = this;
        let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tC;
        this.context = zC, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = CC => {
          this.adopting = !0;
          try {
            var FC;
            null === (FC = this.context.api) || void 0 === FC || FC.setSession(CC)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: CC = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return FC.updateUserSession({
            refreshActivity: CC
          })
        }, this.recordActivity = QF({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          updateInterval: yC
        }), this.updateUserSession = EF({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: yC
        }, zC), this.init()
      }
      static removeUserSession() {
        IF(wC, CC.storageTypeLocal)
      }
      static storeUserSession(FC) {
        zF(wC, TF(FC), CC.storageTypeLocal)
      }
      static fetchUserSession() {
        const FC = FF(wC, CC.storageTypeLocal);
        return FC ? JSON.parse(FC) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var CC;
            this.updateSession({
              refreshActivity: !1
            });
            const FC = null === (CC = this.context.api) || void 0 === CC || null === (CC = CC.getSession()) || void 0 === CC ? void 0 : CC.id;
            FC && this.recordActivity(FC)
          }
        })), this.context.metas.addListener(uF({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession
        }, this.context))
      }
    };
    XF.storageTypeLocal = oC;
    var mF = class CC {
      constructor() {
        var FC = this;
        let zC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tC;
        this.context = zC, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: CC = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return FC.updateUserSession({
            refreshActivity: CC
          })
        }, this.recordActivity = QF({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          updateInterval: yC
        }), this.updateUserSession = EF({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          updateInterval: yC
        }, zC), this.init()
      }
      static removeUserSession() {
        IF(wC, CC.storageTypeSession)
      }
      static storeUserSession(FC) {
        zF(wC, TF(FC), CC.storageTypeSession)
      }
      static fetchUserSession() {
        const FC = FF(wC, CC.storageTypeSession);
        return FC ? JSON.parse(FC) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var CC;
            this.updateSession({
              refreshActivity: !1
            });
            const FC = null === (CC = this.context.api) || void 0 === CC || null === (CC = CC.getSession()) || void 0 === CC ? void 0 : CC.id;
            FC && this.recordActivity(FC)
          }
        })), this.context.metas.addListener(uF({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession
        }, this.context))
      }
    };
    mF.storageTypeSession = AC;
    const LF = new WeakMap;

    function lF(CC) {
      let FC = LF.get(CC);
      if (!FC) {
        let zC = [],
          IC = [];
        FC = {
          addSessionUpdateListener: CC => {
            zC.push(CC)
          },
          removeSessionUpdateListener: CC => {
            zC = zC.filter((FC => FC !== CC))
          },
          notifySessionUpdate: CC => {
            zC.forEach((FC => FC(CC)))
          },
          shouldCapture: () => IC.every((CC => CC())),
          addCaptureFilter: CC => {
            IC.push(CC)
          },
          removeCaptureFilter: CC => {
            IC = IC.filter((FC => FC !== CC))
          }
        }, LF.set(CC, FC)
      }
      return FC
    }
    var eF = class {
      constructor(CC, FC, zC) {
        this.metas = CC, this.transports = FC, this.onActivate = zC, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = CC => {
          var FC, zC, IC;
          const wC = this.pending;
          var cC, gC;
          if ("overrides" === CC.type) return void(this.pending = {
            reset: null !== (cC = null === wC || void 0 === wC ? void 0 : wC.reset) && void 0 !== cC && cC,
            inheritOverrides: null === (gC = null === wC || void 0 === wC ? void 0 : wC.inheritOverrides) || void 0 === gC || gC,
            session: nF(nF({}, null === wC || void 0 === wC ? void 0 : wC.session), {}, {
              overrides: nF(nF({}, null === wC || void 0 === wC ? void 0 : wC.session.overrides), CC.overrides)
            })
          });
          const yC = CC.session,
            kC = jC(yC) || null != yC && "id" in yC && !yC.id,
            GC = null !== (FC = null === yC || void 0 === yC ? void 0 : yC.overrides) && void 0 !== FC ? FC : null === wC || void 0 === wC ? void 0 : wC.session.overrides;
          this.pending = {
            reset: kC || !(null === yC || void 0 === yC ? void 0 : yC.id) && null !== (zC = null === wC || void 0 === wC ? void 0 : wC.reset) && void 0 !== zC && zC,
            inheritOverrides: !(!CC.overrides && void 0 !== (null === yC || void 0 === yC ? void 0 : yC.overrides)) && (null === (IC = null === wC || void 0 === wC ? void 0 : wC.inheritOverrides) || void 0 === IC || IC),
            session: {
              id: null === yC || void 0 === yC ? void 0 : yC.id,
              attributes: (null === yC || void 0 === yC ? void 0 : yC.attributes) && nF({}, yC.attributes),
              overrides: CC.overrides ? nF(nF({}, null === wC || void 0 === wC ? void 0 : wC.session.overrides), CC.overrides) : GC && nF({}, GC)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var CC, FC;
        this.waiting = !0, lF(this.metas).addSessionUpdateListener(this.recordUpdate), lF(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (CC = (FC = this.metas).addCaptureListener) || void 0 === CC || CC.call(FC, this.activate), this.activate()
      }
      destroy() {
        var CC, FC;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), lF(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (CC = (FC = this.metas).removeCaptureListener) || void 0 === CC || CC.call(FC, this.activate), lF(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function sF(CC) {
      return (null === CC || void 0 === CC ? void 0 : CC.persistent) ? XF : mF
    }

    function jF() {}
    let KF = function(CC) {
      return CC[CC.OFF = 0] = "OFF", CC[CC.ERROR = 1] = "ERROR", CC[CC.WARN = 2] = "WARN", CC[CC.INFO = 3] = "INFO", CC[CC.VERBOSE = 4] = "VERBOSE", CC
    }({});
    const YF = {
        debug: jF,
        error: jF,
        info: jF,
        prefix: "Faro",
        warn: jF
      },
      rF = 1;

    function AF(CC) {
      return AF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, AF(CC)
    }

    function oF(CC, FC) {
      if ("object" != AF(CC) || !CC) return CC;
      var zC = CC[Symbol.toPrimitive];
      if (void 0 !== zC) {
        var IC = zC.call(CC, FC || "default");
        if ("object" != AF(IC)) return IC;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === FC ? String : Number)(CC)
    }

    function Cz(CC) {
      var FC = oF(CC, "string");
      return "symbol" == AF(FC) ? FC : FC + ""
    }

    function Fz(CC, FC, zC) {
      return (FC = Cz(FC)) in CC ? Object.defineProperty(CC, FC, {
        value: zC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[FC] = zC, CC
    }

    function zz(CC, FC) {
      var zC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var IC = Object.getOwnPropertySymbols(CC);
        FC && (IC = IC.filter((function(FC) {
          return Object.getOwnPropertyDescriptor(CC, FC).enumerable
        }))), zC.push.apply(zC, IC)
      }
      return zC
    }

    function Iz(CC) {
      for (var FC = 1; FC < arguments.length; FC++) {
        var zC = null != arguments[FC] ? arguments[FC] : {};
        FC % 2 ? zz(Object(zC), !0).forEach((function(FC) {
          Fz(CC, FC, zC[FC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(zC)) : zz(Object(zC)).forEach((function(FC) {
          Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(zC, FC))
        }))
      }
      return CC
    }
    const wz = Iz({}, console);
    var cz = class {
        constructor() {
          this.unpatchedConsole = wz, this.internalLogger = YF, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          this.internalLogger.debug(`${this.name}\n`, ...FC)
        }
        logInfo() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          this.internalLogger.info(`${this.name}\n`, ...FC)
        }
        logWarn() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          this.internalLogger.warn(`${this.name}\n`, ...FC)
        }
        logError() {
          for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
          this.internalLogger.error(`${this.name}\n`, ...FC)
        }
      },
      gz = class extends cz {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const yz = "2.12.1";
    var kz = class extends gz {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = yz, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(CC) {
        var FC;
        const zC = CC.session;
        if (zC && zC.id !== (null === (FC = this.notifiedSession) || void 0 === FC ? void 0 : FC.id)) {
          var IC;
          if (this.isAdoptingSession()) return void(this.notifiedSession = zC);
          if (this.notifiedSession && this.notifiedSession.id === (null === (IC = zC.attributes) || void 0 === IC ? void 0 : IC.previousSession)) return this.api.pushEvent(OF, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = zC);
          this.notifiedSession = zC, this.api.pushEvent(HF, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(CC, FC, zC) {
        const IC = null === zC || void 0 === zC ? void 0 : zC.session;
        let wC, cC, gC = CC.fetchUserSession();
        if (FC.persistent && FC.maxSessionPersistenceTime && gC) {
          const CC = iF();
          gC.lastActivity < CC - FC.maxSessionPersistenceTime && (XF.removeUserSession(), gC = null)
        }
        const yC = ZF(gC);
        if ((null === zC || void 0 === zC ? void 0 : zC.reset) || !yC || (null === IC || void 0 === IC ? void 0 : IC.id) && IC.id !== (null === gC || void 0 === gC ? void 0 : gC.sessionId)) {
          var kC, GC, vC, pC, nC, MC;
          cC = xF({
            sessionId: (null === zC || void 0 === zC ? void 0 : zC.reset) ? void 0 : null !== (kC = null === IC || void 0 === IC ? void 0 : IC.id) && void 0 !== kC ? kC : null === (GC = FC.session) || void 0 === GC ? void 0 : GC.id,
            isSampled: NF(this)
          }, this);
          const CC = cC.sessionId,
            NC = zC && yC ? null === gC || void 0 === gC || null === (vC = gC.sessionMeta) || void 0 === vC ? void 0 : vC.overrides : void 0,
            iC = NC ? nF(nF({}, null === (pC = FC.session) || void 0 === pC ? void 0 : pC.overrides), NC) : null === (nC = FC.session) || void 0 === nC ? void 0 : nC.overrides;
          cC.sessionMeta = nF({
            id: CC,
            attributes: nF({
              isSampled: cC.isSampled.toString()
            }, null === (MC = FC.session) || void 0 === MC ? void 0 : MC.attributes)
          }, iC ? {
            overrides: iC
          } : {}), wC = HF
        } else {
          var NC, iC;
          const CC = null === gC || void 0 === gC ? void 0 : gC.sessionId;
          cC = xF({
            sessionId: CC,
            isSampled: gC.isSampled || !1,
            started: null === gC || void 0 === gC ? void 0 : gC.started
          }, this);
          const zC = null === gC || void 0 === gC ? void 0 : gC.sessionMeta,
            IC = nF(nF({}, null === (NC = FC.session) || void 0 === NC ? void 0 : NC.overrides), null === zC || void 0 === zC ? void 0 : zC.overrides);
          cC.sessionMeta = nF(nF({}, FC.session), {}, {
            id: CC,
            attributes: nF(nF(nF({}, null === (iC = FC.session) || void 0 === iC ? void 0 : iC.attributes), null === zC || void 0 === zC ? void 0 : zC.attributes), {}, {
              isSampled: cC.isSampled.toString()
            }),
            overrides: IC
          }), wC = RF
        }
        var tC;
        if (IC && (cC.sessionMeta = nF(nF({}, cC.sessionMeta), {}, {
            attributes: nF(nF(nF({}, null === (tC = cC.sessionMeta) || void 0 === tC ? void 0 : tC.attributes), IC.attributes), {}, {
              isSampled: cC.isSampled.toString()
            })
          }), IC.overrides)) {
          const CC = (null === zC || void 0 === zC ? void 0 : zC.inheritOverrides) ? nF(nF({}, cC.sessionMeta.overrides), IC.overrides) : IC.overrides;
          Object.keys(CC).length > 0 ? cC.sessionMeta.overrides = CC : delete cC.sessionMeta.overrides
        }
        return {
          initialSession: cC,
          lifecycleType: wC
        }
      }
      registerBeforeSendHook(CC) {
        var FC;
        this.beforeSendHook = FC => {
          var zC, IC;
          const wC = null === (zC = FC.meta.session) || void 0 === zC ? void 0 : zC.id;
          wC && !this.transports.isPaused() && CC(wC);
          const cC = null === (IC = FC.meta.session) || void 0 === IC ? void 0 : IC.attributes;
          if (cC && "true" === (null === cC || void 0 === cC ? void 0 : cC.isSampled)) {
            var gC;
            let CC = JSON.parse(JSON.stringify(FC));
            const zC = null === (gC = CC.meta.session) || void 0 === gC ? void 0 : gC.attributes;
            var yC;
            if (null === zC || void 0 === zC || delete zC.isSampled, 0 === Object.keys(null !== zC && void 0 !== zC ? zC : {}).length) null === (yC = CC.meta.session) || void 0 === yC || delete yC.attributes;
            return CC
          }
          return null
        }, null === (FC = this.transports) || void 0 === FC || FC.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var CC;
        this.logDebug("init session instrumentation");
        const FC = document.prerendering;
        var zC;
        if ((null === (CC = this.config.sessionTracking) || void 0 === CC ? void 0 : CC.enabled) && (FC || this.prerenderSession)) return null !== (zC = this.prerenderSession) && void 0 !== zC || (this.prerenderSession = new eF(this.metas, this.transports, (CC => {
          this.prerenderSession = void 0, this.initializeSession(CC)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(CC) {
        const FC = this.config.sessionTracking;
        if (null === FC || void 0 === FC ? void 0 : FC.enabled) {
          var zC, IC;
          const wC = sF(FC),
            cC = new wC(this);
          this.isAdoptingSession = cC.isAdopting, this.registerBeforeSendHook(cC.recordActivity);
          const {
            initialSession: gC,
            lifecycleType: yC
          } = this.createInitialSession(wC, FC, CC);
          wC.storeUserSession(gC);
          const kC = gC.sessionMeta;
          this.notifiedSession = kC, this.api.setSession(kC), this.captureListener = () => {
            this.transports.isPaused() || cC.updateSession({
              refreshActivity: !1
            })
          }, null === (zC = (IC = this.metas).addCaptureListener) || void 0 === zC || zC.call(IC, this.captureListener), yC === HF && this.api.pushEvent(HF, {}, void 0, {
            skipDedupe: !0
          }), yC === RF && this.api.pushEvent(RF, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var CC, FC, zC;
        (null === (CC = this.prerenderSession) || void 0 === CC || CC.destroy(), this.captureListener) && (null === (FC = (zC = this.metas).removeCaptureListener) || void 0 === FC || FC.call(zC, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Gz(CC, FC, zC, IC) {
      const wC = {
        filename: CC || document.location.href,
        function: FC || "?"
      };
      return void 0 !== zC && (wC.lineno = zC), void 0 !== IC && (wC.colno = IC), wC
    }
    const vz = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      pz = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      nz = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Mz = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Nz = "safari-extension",
      iz = "safari-web-extension",
      tz = /Minified React error #\d+;/i;

    function Jz(CC, FC) {
      const zC = null === CC || void 0 === CC ? void 0 : CC.includes(Nz),
        IC = !zC && (null === CC || void 0 === CC ? void 0 : CC.includes("safari-web-extension"));
      return zC || IC ? [(null === CC || void 0 === CC ? void 0 : CC.includes("@")) ? CC.split("@")[0] : CC, zC ? `${Nz}:${FC}` : `${iz}:${FC}`] : [CC, FC]
    }
    const fz = 1024;

    function Uz(CC) {
      let FC = [];
      CC.stacktrace ? FC = CC.stacktrace.split("\n").filter(((CC, FC) => FC % 2 === 0)) : CC.stack && (FC = CC.stack.split("\n"));
      const zC = FC.reduce(((FC, zC, IC) => {
        if (zC.length > fz) return FC;
        let wC, cC, gC, yC, kC;
        if (wC = vz.exec(zC)) {
          if (cC = wC[1], gC = wC[2], yC = wC[3], kC = wC[4], null === gC || void 0 === gC ? void 0 : gC.startsWith("eval")) {
            const CC = pz.exec(gC);
            CC && (gC = CC[1], yC = CC[2], kC = CC[3])
          }
          gC = (null === gC || void 0 === gC ? void 0 : gC.startsWith("address at ")) ? gC.substring(11) : gC, [cC, gC] = Jz(cC, gC)
        } else if (wC = nz.exec(zC)) {
          if (cC = wC[1], gC = wC[3], yC = wC[4], kC = wC[5], gC && gC.includes(" > eval")) {
            const CC = Mz.exec(gC);
            CC && (cC = cC || "eval", gC = CC[1], yC = CC[2])
          } else 0 === IC && !kC && aC(CC.columnNumber) && (kC = String(CC.columnNumber + 1));
          [cC, gC] = Jz(cC, gC)
        }
        return (gC || cC) && FC.push(Gz(gC, cC, yC ? Number(yC) : void 0, kC ? Number(kC) : void 0)), FC
      }), []);
      return tz.test(CC.message) ? zC.slice(1) : zC
    }

    function Sz(CC) {
      return {
        frames: Uz(CC)
      }
    }
    const Pz = "http-request-start",
      Wz = "http-request-end";
    var Vz = class CC {
      constructor() {
        this.subscribers = []
      }
      subscribe(CC) {
        return this.subscribers.push(CC), {
          unsubscribe: () => this.unsubscribe(CC)
        }
      }
      unsubscribe(CC) {
        this.subscribers = this.subscribers.filter((FC => FC !== CC))
      }
      notify(CC) {
        this.subscribers.forEach((FC => FC(CC)))
      }
      first() {
        const FC = new CC,
          zC = CC => {
            FC.notify(CC), IC.unsubscribe()
          },
          IC = this.subscribe(zC),
          wC = FC.unsubscribe.bind(FC);
        return this.withUnsubscribeOverride(FC, wC, zC)
      }
      takeWhile(FC) {
        const zC = new CC,
          IC = CC => {
            FC(CC) ? zC.notify(CC) : zC.unsubscribe(IC)
          };
        this.subscribe(IC);
        const wC = zC.unsubscribe.bind(zC);
        return this.withUnsubscribeOverride(zC, wC, IC)
      }
      filter(FC) {
        const zC = new CC,
          IC = CC => {
            FC(CC) && zC.notify(CC)
          };
        this.subscribe(IC);
        const wC = zC.unsubscribe.bind(zC);
        return this.withUnsubscribeOverride(zC, wC, IC)
      }
      merge() {
        const FC = new CC,
          zC = [];
        for (var IC = arguments.length, wC = new Array(IC), cC = 0; cC < IC; cC++) wC[cC] = arguments[cC];
        wC.forEach((CC => {
          const IC = CC.subscribe((CC => {
            FC.notify(CC)
          }));
          zC.push(IC)
        }));
        const gC = FC.unsubscribeAll.bind(FC);
        return FC.unsubscribe = () => {
          zC.forEach((CC => CC.unsubscribe())), gC()
        }, FC
      }
      withUnsubscribeOverride(CC, FC, zC) {
        return CC.unsubscribe = CC => {
          FC(CC), this.unsubscribe(zC)
        }, CC
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let az = function(CC) {
      return CC.TRACE = "trace", CC.DEBUG = "debug", CC.INFO = "info", CC.LOG = "log", CC.WARN = "warn", CC.ERROR = "error", CC
    }({});
    const Hz = "log",
      Rz = ["trace", "debug", "info", "log", "warn", "error"];
    let Oz, bz = !1;

    function xz(CC) {
      if (Oz || (Oz = new Vz), !bz) {
        const FC = null !== CC && void 0 !== CC ? CC : wz;
        Rz.forEach((CC => {
          console[CC] = function() {
            for (var zC, IC = arguments.length, wC = new Array(IC), cC = 0; cC < IC; cC++) wC[cC] = arguments[cC];
            Oz.notify({
              type: "console",
              level: CC,
              args: wC
            }), null === (zC = FC[CC]) || void 0 === zC || zC.apply(console, wC)
          }
        })), bz = !0
      }
      return Oz
    }
    const Zz = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Ez = "Error",
      Qz = CC => CC.map((CC => bC(CC) ? TF(CC) : String(CC))).join(" ");

    function Dz(CC) {
      var FC, zC;
      const IC = CC.match(Zz),
        wC = null !== (FC = null === IC || void 0 === IC ? void 0 : IC[1]) && void 0 !== FC ? FC : Ez;
      return [null !== (zC = null === IC || void 0 === IC ? void 0 : IC[2]) && void 0 !== zC ? zC : CC, wC]
    }

    function uz(CC) {
      let FC, zC, IC, wC, cC = [];
      if (TC(CC) && CC.error) FC = CC.error.message, zC = CC.error.name, cC = Uz(CC.error);
      else if ((IC = BC(CC)) || XC(CC)) {
        const {
          name: wC,
          message: cC
        } = CC;
        zC = null !== wC && void 0 !== wC ? wC : IC ? "DOMError" : "DOMException", FC = cC ? `${zC}: ${cC}` : zC
      } else hC(CC) ? (zC = CC.name, FC = CC.message, cC = Uz(CC)) : (bC(CC) || (wC = qC(CC))) && (zC = wC ? CC.constructor.name : void 0, FC = `Non-Error exception captured with keys: ${Object.keys(CC)}`);
      return [FC, zC, cC]
    }

    function qz(CC) {
      const [FC, zC, IC, wC, cC] = CC;
      let gC, yC, kC = [];
      const GC = VC(FC),
        vC = Gz(zC, "?", IC, wC);
      return cC || !GC ? ([gC, yC, kC] = uz(null !== cC && void 0 !== cC ? cC : FC), 0 === kC.length && (kC = [vC])) : GC && ([gC, yC] = Dz(FC), kC = [vC]), {
        value: gC,
        type: yC,
        stackFrames: kC
      }
    }

    function dz(CC, FC) {
      return hC(CC[0]) ? qz(CC) : {
        value: FC(CC)
      }
    }
    const hz = CC => CC.map((CC => {
      try {
        return String(CC)
      } catch (FC) {
        return ""
      }
    })).join(" ");
    var Tz = class CC extends gz {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = yz, this.errorSerializer = hz
      }
      initialize() {
        var FC, zC;
        const IC = this.config.consoleInstrumentation,
          wC = (null === IC || void 0 === IC ? void 0 : IC.serializeErrors) || !!(null === IC || void 0 === IC ? void 0 : IC.errorSerializer);
        this.errorSerializer = wC ? null !== (FC = null === IC || void 0 === IC ? void 0 : IC.errorSerializer) && void 0 !== FC ? FC : Qz : hz;
        const cC = null !== (zC = null === IC || void 0 === IC ? void 0 : IC.disabledLevels) && void 0 !== zC ? zC : CC.defaultDisabledLevels,
          gC = xz(this.unpatchedConsole);
        this.subscription = gC.subscribe((FC => {
          let {
            level: zC,
            args: wC
          } = FC;
          if (!cC.includes(zC)) try {
            if (zC !== az.ERROR || (null === IC || void 0 === IC ? void 0 : IC.consoleErrorAsLog))
              if (zC === az.ERROR && (null === IC || void 0 === IC ? void 0 : IC.consoleErrorAsLog)) {
                const {
                  value: FC,
                  type: IC,
                  stackFrames: cC
                } = dz(wC, this.errorSerializer);
                this.api.pushLog(FC ? [CC.consoleErrorPrefix + FC] : wC, {
                  level: zC,
                  context: {
                    value: null !== FC && void 0 !== FC ? FC : "",
                    type: null !== IC && void 0 !== IC ? IC : "",
                    stackFrames: (null === cC || void 0 === cC ? void 0 : cC.length) ? Qz(cC) : ""
                  }
                })
              } else this.api.pushLog(wC, {
                level: zC
              });
            else {
              const {
                value: FC,
                type: zC,
                stackFrames: IC
              } = dz(wC, this.errorSerializer);
              if (FC && !zC && !IC) return void this.api.pushError(new Error(CC.consoleErrorPrefix + FC));
              this.api.pushError(new Error(CC.consoleErrorPrefix + FC), {
                type: zC,
                stackFrames: IC
              })
            }
          } catch (gC) {
            this.logError(gC)
          }
        }))
      }
      destroy() {
        var CC;
        null === (CC = this.subscription) || void 0 === CC || CC.unsubscribe(), this.subscription = void 0
      }
    };

    function Bz(CC) {
      const FC = window.onerror;
      window.onerror = function() {
        for (var zC = arguments.length, IC = new Array(zC), wC = 0; wC < zC; wC++) IC[wC] = arguments[wC];
        try {
          const {
            value: FC,
            type: zC,
            stackFrames: wC
          } = qz(IC), cC = IC[4];
          if (FC) {
            const IC = {
              type: zC,
              stackFrames: wC
            };
            null != cC && (IC.originalError = cC), CC.pushError(new Error(FC), IC)
          }
        } finally {
          null === FC || void 0 === FC || FC.apply(window, IC)
        }
      }
    }
    Tz.defaultDisabledLevels = [az.DEBUG, az.TRACE, az.LOG], Tz.consoleErrorPrefix = "console.error: ";
    const Xz = [];

    function mz(CC) {
      const FC = FC => {
        var zC;
        let IC, wC, cC = FC;
        if (cC.reason) cC = FC.reason;
        else if (null === (zC = FC.detail) || void 0 === zC ? void 0 : zC.reason) {
          var gC;
          cC = null === (gC = FC.detail) || void 0 === gC ? void 0 : gC.reason
        }
        let yC = [];
        DC(cC) ? (IC = `Non-Error promise rejection captured with value: ${String(cC)}`, wC = "UnhandledRejection") : [IC, wC, yC] = uz(cC), IC && CC.pushError(new Error(IC), {
          type: wC,
          stackFrames: yC
        })
      };
      window.addEventListener("unhandledrejection", FC), Xz.push(FC)
    }
    var Lz = class extends gz {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = yz
      }
      initialize() {
        this.logDebug("Initializing"), Bz(this.api), mz(this.api)
      }
    };
    const lz = "unknown";
    var ez = class extends gz {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = yz, this.waitingForActivation = !1, this.sendViewChangedEvent = CC => {
          var FC;
          if (this.waitingForActivation || document.prerendering) return;
          const zC = CC.view;
          if (zC && zC.name !== (null === (FC = this.notifiedView) || void 0 === FC ? void 0 : FC.name)) {
            var IC, wC, cC;
            const CC = null !== (IC = null === (wC = this.notifiedView) || void 0 === wC ? void 0 : wC.name) && void 0 !== IC ? IC : lz;
            this.notifiedView = zC, this.api.pushEvent(aF, {
              fromView: CC,
              toView: null !== (cC = zC.name) && void 0 !== cC ? cC : lz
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
    class sz {
      t;
      o = 0;
      i = [];
      l(CC) {
        if (CC.hadRecentInput) return;
        const FC = this.i[0],
          zC = this.i.at(-1);
        this.o && FC && zC && CC.startTime - zC.startTime < 1e3 && CC.startTime - FC.startTime < 5e3 ? (this.o += CC.value, this.i.push(CC)) : (this.o = CC.value, this.i = [CC]), this.t?.(CC)
      }
    }
    const jz = () => {
        const CC = performance.getEntriesByType("navigation")[0];
        if (CC && CC.responseStart > 0 && CC.responseStart < performance.now()) return CC
      },
      Kz = CC => {
        if ("loading" === document.readyState) return "loading";
        const FC = jz();
        if (FC) {
          if (CC < FC.domInteractive) return "loading";
          if (0 === FC.domContentLoadedEventStart || CC < FC.domContentLoadedEventStart) return "dom-interactive";
          if (0 === FC.domComplete || CC < FC.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Yz = CC => {
        const FC = CC.nodeName;
        return 1 === CC.nodeType ? FC.toLowerCase() : FC.toUpperCase().replace(/^#/, "")
      },
      rz = CC => {
        let FC = "";
        try {
          for (; 9 !== CC?.nodeType;) {
            const zC = CC,
              IC = zC.id ? "#" + zC.id : [Yz(zC), ...Array.from(zC.classList ?? []).sort()].join(".");
            if (FC.length + IC.length > 99) return FC || IC;
            if (FC = FC ? IC + ">" + FC : IC, zC.id) break;
            CC = zC.parentNode
          }
        } catch {}
        return FC
      },
      Az = new WeakMap;

    function oz(CC, FC) {
      let zC = Az.get(FC);
      return zC || (zC = new WeakMap, Az.set(FC, zC)), zC.get(CC) || zC.set(CC, new FC), zC.get(CC)
    }
    let CI = -1;
    const FI = () => CI,
      zI = CC => {
        addEventListener("pageshow", (FC => {
          FC.persisted && (CI = FC.timeStamp, CC(FC))
        }), !0)
      },
      II = (CC, FC, zC, IC) => {
        let wC, cC;
        return gC => {
          FC.value >= 0 && (gC || IC) && (cC = FC.value - (wC ?? 0), (cC || void 0 === wC) && (wC = FC.value, FC.delta = cC, FC.rating = ((CC, FC) => CC > FC[1] ? "poor" : CC > FC[0] ? "needs-improvement" : "good")(FC.value, zC), CC(FC)))
        }
      },
      wI = CC => {
        requestAnimationFrame((() => requestAnimationFrame((() => CC()))))
      },
      cI = () => jz()?.activationStart ?? 0;
    let gI = -1;
    const yI = new Set,
      kI = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      GI = CC => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === CC.type)
            for (const CC of yI) CC();
          isFinite(gI) || (gI = "visibilitychange" === CC.type ? CC.timeStamp : 0, removeEventListener("prerenderingchange", GI, !0))
        }
      },
      vI = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (gI = 1 / 0), gI < 0) {
          const CC = cI(),
            FC = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((FC => "hidden" === FC.name && FC.startTime >= CC))?.startTime;
          gI = FC ?? kI(), addEventListener("visibilitychange", GI, !0), addEventListener("prerenderingchange", GI, !0), zI((() => {
            setTimeout((() => {
              gI = kI()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return gI
          },
          onHidden(CC) {
            yI.add(CC)
          }
        }
      },
      pI = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          zC = arguments.length > 2 ? arguments[2] : void 0,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          wC = arguments.length > 4 ? arguments[4] : void 0,
          cC = arguments.length > 5 ? arguments[5] : void 0,
          gC = arguments.length > 6 ? arguments[6] : void 0;
        const yC = jz(),
          kC = yC?.navigationId || 0;
        let GC = "navigate";
        return zC ? GC = zC : FI() >= 0 ? GC = "back-forward-cache" : yC && (document.prerendering || cI() > 0 ? GC = "prerender" : document.wasDiscarded ? GC = "restore" : yC.type && (GC = yC.type.replace(/_/g, "-"))), {
          name: CC,
          value: FC,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: GC,
          navigationId: IC || kC,
          navigationInteractionId: wC,
          navigationURL: cC || yC?.name,
          navigationStartTime: gC || 0
        }
      },
      nI = function(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const IC = CC.filter((CC => PerformanceObserver.supportedEntryTypes.includes(CC)));
          if (IC.length > 0) {
            const CC = new PerformanceObserver((CC => {
              queueMicrotask((() => {
                const zC = CC.getEntries();
                IC.length > 1 && zC.sort(((CC, FC) => CC.startTime + CC.duration - (FC.startTime + FC.duration))), FC(zC)
              }))
            }));
            for (const FC of IC) CC.observe({
              type: FC,
              buffered: !0,
              ...zC
            });
            return CC
          }
        } catch {}
      },
      MI = CC => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && CC && CC.reportSoftNavs,
      NI = (CC, FC) => {
        if (CC.set(FC.navigationId, FC), CC.size > 2) {
          const FC = CC.keys().next().value;
          void 0 !== FC && CC.delete(FC)
        }
      },
      iI = CC => {
        let FC = !1;
        return () => {
          FC || (CC(), FC = !0)
        }
      };
    class tI {
      u
    }
    const JI = CC => {
        document.prerendering ? addEventListener("prerenderingchange", CC, !0) : CC()
      },
      fI = [1800, 3e3],
      UI = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = MI(FC);
        JI((() => {
          const IC = oz(FC, tI),
            wC = vI();
          let cC, gC = pI("FCP");
          const yC = nI(["paint"], (CC => {
            for (const FC of CC) "first-contentful-paint" === FC.name && (yC.disconnect(), FC.startTime < wC.firstHiddenTime && (gC.value = Math.max(FC.startTime - cI(), 0), gC.entries.push(FC), gC.navigationId = FC.navigationId || gC.navigationId, cC(!0)))
          }));
          yC && (cC = II(CC, gC, fI, FC.reportAllChanges), zI((zC => {
            gC = pI("FCP", -1, "back-forward-cache", gC.navigationId, gC.navigationInteractionId, gC.navigationURL, FI()), cC = II(CC, gC, fI, FC.reportAllChanges), wI((() => {
              gC.value = performance.now() - zC.timeStamp, cC(!0)
            }))
          }))), zC && nI(["soft-navigation"], (zC => {
            zC.forEach((zC => {
              IC.u && zC.navigationId && NI(IC.u, zC);
              const wC = Math.max((zC.presentationTime || zC.paintTime || 0) - zC.startTime, 0);
              gC = pI("FCP", wC, "soft-navigation", zC.navigationId, zC.interactionId, zC.name, zC.startTime), cC = II(CC, gC, fI, FC.reportAllChanges), cC(!0)
            }))
          }), FC)
        }))
      },
      SI = [.1, .25],
      PI = CC => CC.find((CC => 1 === CC.node?.nodeType)) || CC[0],
      WI = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = oz(FC = Object.assign({}, FC), sz),
          IC = new WeakMap;
        zC.t = CC => {
            if (CC?.sources?.length) {
              const zC = PI(CC.sources),
                wC = zC?.node;
              if (wC) {
                const CC = FC.generateTarget?.(wC) ?? rz(wC);
                IC.set(zC, CC)
              }
            }
          },
          function(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const zC = vI();
            UI(iI((() => {
              let IC, wC = pI("CLS", 0);
              const cC = oz(FC, sz),
                gC = (zC, gC, yC, kC, GC) => {
                  wC = pI("CLS", 0, zC, gC, yC, kC, GC), cC.o = 0, IC = II(CC, wC, SI, FC.reportAllChanges)
                },
                yC = function() {
                  let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  cC.o > wC.value && (wC.value = cC.o, wC.entries = cC.i), IC(CC)
                },
                kC = CC => {
                  yC(!0), gC("soft-navigation", CC.navigationId, CC.interactionId, CC.name, CC.startTime)
                },
                GC = CC => {
                  for (const FC of CC) "soft-navigation" !== FC.entryType ? cC.l(FC) : kC(FC);
                  yC()
                },
                vC = ["layout-shift"];
              MI(FC) && vC.push("soft-navigation");
              const pC = nI(vC, GC);
              pC && (IC = II(CC, wC, SI, FC.reportAllChanges), zC.onHidden((() => {
                GC(pC.takeRecords()), IC(!0)
              })), zI((() => {
                gC("back-forward-cache", wC.navigationId, wC.navigationInteractionId, wC.navigationURL, FI()), wI(IC)
              })), setTimeout(IC))
            })))
          }((FC => {
            CC((CC => {
              let FC = {};
              if (CC.entries.length) {
                const zC = CC.entries.reduce(((CC, FC) => CC.value > FC.value ? CC : FC));
                if (zC?.sources?.length) {
                  const CC = PI(zC.sources);
                  CC && (FC = {
                    largestShiftTarget: IC.get(CC),
                    largestShiftTime: zC.startTime,
                    largestShiftValue: zC.value,
                    largestShiftSource: CC,
                    largestShiftEntry: zC,
                    loadState: Kz(zC.startTime)
                  })
                }
              }
              return Object.assign(CC, {
                attribution: FC
              })
            })(FC))
          }), FC)
      },
      VI = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = oz(FC = Object.assign({}, FC), tI);
        MI(FC) && (zC.u = new Map), UI((FC => {
          CC((CC => {
            let FC = {
              timeToFirstByte: 0,
              firstByteToFCP: CC.value,
              loadState: Kz(FI())
            };
            if ("soft-navigation" !== CC.navigationType) {
              if (CC.entries.length) {
                const zC = jz(),
                  IC = CC.entries.at(-1);
                if (zC) {
                  const wC = zC.responseStart,
                    cC = zC.activationStart || 0,
                    gC = Math.max(0, wC - cC);
                  FC = {
                    timeToFirstByte: gC,
                    firstByteToFCP: CC.value - gC,
                    loadState: Kz(CC.entries[0].startTime),
                    navigationEntry: zC,
                    fcpEntry: IC
                  }
                }
              }
            } else {
              const IC = zC.u?.get(CC.navigationId);
              IC && (FC = {
                timeToFirstByte: 0,
                firstByteToFCP: CC.value,
                loadState: "complete",
                navigationEntry: IC
              })
            }
            return Object.assign(CC, {
              attribution: FC
            })
          })(FC))
        }), FC)
      };
    let aI = 0,
      HI = 1 / 0,
      RI = 0;
    const OI = CC => {
      for (const FC of CC) FC.interactionId && (HI = Math.min(HI, FC.interactionId), RI = Math.max(RI, FC.interactionId), aI = RI ? (RI - HI) / 7 + 1 : 0)
    };
    let bI;
    const xI = () => bI ? aI : performance.interactionCount ?? 0;
    class ZI {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return xI() - this.h
      }
      D() {
        this.h = xI(), this.v.length = 0, this.p.clear()
      }
      S(CC) {
        const FC = this.T(),
          zC = Math.min(this.v.length - 1, Math.floor(FC / 50));
        return !FC || -1 !== zC || "soft-navigation" !== CC && "back-forward-cache" !== CC ? this.v[zC] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(CC) {
        if (this.m?.(CC), !CC.interactionId) return;
        const FC = this.v.at(-1);
        let zC = this.p.get(CC.interactionId);
        if (zC || this.v.length < 10 || CC.duration > FC.k) {
          if (zC ? CC.duration > zC.k ? (zC.entries = [CC], zC.k = CC.duration) : CC.duration === zC.k && CC.startTime === zC.entries[0].startTime && zC.entries.push(CC) : (zC = {
              id: CC.interactionId,
              entries: [CC],
              k: CC.duration
            }, this.p.set(zC.id, zC), this.v.push(zC)), this.v.sort(((CC, FC) => FC.k - CC.k)), this.v.length > 10) {
            const CC = this.v.splice(10);
            for (const FC of CC) this.p.delete(FC.id)
          }
          this.M?.(zC)
        }
      }
    }
    const EI = CC => {
        const FC = "requestIdleCallback" in globalThis ? 1e3 : 0,
          zC = globalThis.requestIdleCallback || setTimeout,
          IC = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) CC();
        else {
          const wC = iI(CC);
          let cC = -1;
          const gC = () => {
            IC(cC), wC()
          };
          addEventListener("visibilitychange", gC, {
            once: !0,
            capture: !0
          }), cC = zC((() => {
            removeEventListener("visibilitychange", gC, {
              capture: !0
            }), wC()
          }), {
            timeout: FC
          })
        }
      },
      QI = [200, 500],
      DI = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = oz(FC = Object.assign({}, FC), ZI);
        let IC = [],
          wC = [],
          cC = 0;
        const gC = new WeakMap,
          yC = new WeakMap;
        let kC = !1;
        const GC = () => {
            kC || (kC = !0, EI(vC))
          },
          vC = () => {
            const CC = new Set(zC.v.map((CC => gC.get(CC.entries[0])))),
              FC = wC.length - 10;
            wC = wC.filter(((zC, IC) => IC >= FC || CC.has(zC)));
            const yC = new Set;
            for (const zC of wC) {
              const CC = pC(zC.startTime, zC.processingEnd);
              for (const FC of CC) yC.add(FC)
            }
            const GC = IC.length - 10;
            IC = IC.filter(((CC, FC) => yC.has(CC) || FC >= GC && CC.startTime > cC)), kC = !1
          };
        zC.m = CC => {
          const zC = CC.startTime + CC.duration;
          let IC;
          cC = Math.max(cC, CC.processingEnd);
          for (let cC = wC.length - 1; cC >= 0; cC--) {
            const gC = wC[cC];
            if (Math.abs(zC - gC.renderTime) <= 8) {
              IC = gC, IC.startTime = Math.min(CC.startTime, IC.startTime), IC.processingStart = Math.min(CC.processingStart, IC.processingStart), IC.processingEnd = Math.max(CC.processingEnd, IC.processingEnd), FC.includeProcessedEventEntries && IC.entries.push(CC);
              break
            }
          }
          IC || (IC = {
            startTime: CC.startTime,
            processingStart: CC.processingStart,
            processingEnd: CC.processingEnd,
            renderTime: zC,
            entries: FC.includeProcessedEventEntries ? [CC] : []
          }, wC.push(IC)), CC.interactionId && gC.set(CC, IC), GC()
        }, zC.M = CC => {
          if (!yC.get(CC)) {
            const zC = CC.entries.find((CC => CC.target))?.target;
            if (zC) {
              const IC = FC.generateTarget?.(zC) ?? rz(zC);
              yC.set(CC, IC)
            } else {
              const FC = CC.entries.find((CC => CC.targetSelector))?.targetSelector;
              FC && yC.set(CC, FC)
            }
          }
        };
        const pC = (CC, FC) => {
            const zC = [];
            for (const wC of IC)
              if (!(wC.startTime + wC.duration < CC)) {
                if (wC.startTime > FC) break;
                zC.push(wC)
              } return zC
          },
          nC = CC => {
            if (0 === CC.entries.length) {
              const FC = CC.navigationStartTime || 0,
                zC = {
                  processedEventEntries: [],
                  longAnimationFrameEntries: [],
                  inputDelay: 0,
                  processingDuration: 0,
                  presentationDelay: CC.value,
                  loadState: Kz(FC)
                };
              return Object.assign(CC, {
                attribution: zC
              })
            }
            const FC = CC.entries[0],
              IC = gC.get(FC),
              wC = Math.max(IC.processingStart, FC.startTime),
              cC = Math.max(FC.startTime + FC.duration, wC),
              kC = Math.min(IC.processingEnd, cC),
              GC = IC.entries.sort(((CC, FC) => CC.processingStart - FC.processingStart)),
              vC = pC(FC.startTime, kC),
              nC = zC.p.get(FC.interactionId),
              MC = {
                interactionTarget: yC.get(nC),
                interactionType: FC.name.startsWith("key") ? "keyboard" : "pointer",
                interactionTime: FC.startTime,
                nextPaintTime: cC,
                processedEventEntries: GC,
                longAnimationFrameEntries: vC,
                inputDelay: wC - FC.startTime,
                processingDuration: kC - wC,
                presentationDelay: cC - kC,
                loadState: Kz(FC.startTime),
                longestScript: void 0,
                totalScriptDuration: void 0,
                totalStyleAndLayoutDuration: void 0,
                totalPaintDuration: void 0,
                totalUnattributedDuration: void 0
              };
            return (CC => {
              const FC = CC.interactionTime,
                zC = CC.nextPaintTime;
              if (!CC.longAnimationFrameEntries?.length || !FC || !zC) return;
              const IC = CC.inputDelay,
                wC = CC.processingDuration;
              let cC, gC, yC = 0,
                kC = 0,
                GC = 0,
                vC = 0;
              for (const MC of CC.longAnimationFrameEntries) {
                kC = kC + MC.startTime + MC.duration - MC.styleAndLayoutStart;
                for (const CC of MC.scripts) {
                  const zC = CC.startTime + CC.duration;
                  if (zC < FC) continue;
                  const GC = zC - Math.max(FC, CC.startTime),
                    pC = CC.duration ? GC / CC.duration * CC.forcedStyleAndLayoutDuration : 0;
                  yC += GC - pC, kC += pC, GC > vC && (gC = CC.startTime < FC + IC ? "input-delay" : CC.startTime >= FC + IC + wC ? "presentation-delay" : "processing-duration", cC = CC, vC = GC)
                }
              }
              const pC = CC.longAnimationFrameEntries.at(-1),
                nC = pC ? pC.startTime + pC.duration : 0;
              nC >= FC + IC + wC && (GC = zC - nC), cC && gC && (CC.longestScript = {
                entry: cC,
                subpart: gC,
                intersectingDuration: vC
              }), CC.totalScriptDuration = yC, CC.totalStyleAndLayoutDuration = kC, CC.totalPaintDuration = GC, CC.totalUnattributedDuration = zC - FC - yC - kC - GC
            })(MC), Object.assign(CC, {
              attribution: MC
            })
          };
        nI(["long-animation-frame"], (CC => {
            IC = IC.concat(CC), GC()
          }), FC),
          function(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const zC = vI();
            JI((() => {
              "interactionCount" in performance || bI || (bI = nI(["event"], OI, {
                durationThreshold: 0
              }));
              let IC, wC = pI("INP");
              const cC = oz(FC, ZI),
                gC = (zC, gC, yC, kC, GC) => {
                  cC.D(), wC = pI("INP", -1, zC, gC, yC, kC, GC), IC = II(CC, wC, QI, FC.reportAllChanges)
                },
                yC = () => {
                  const CC = cC.S(wC.navigationType);
                  CC && CC.k !== wC.value && (wC.value = CC.k, wC.entries = CC.entries, IC())
                },
                kC = CC => {
                  yC(), IC(!0), gC("soft-navigation", CC.navigationId, CC.interactionId, CC.name, CC.startTime)
                },
                GC = function(CC) {
                  let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  EI((() => {
                    for (const FC of CC) "soft-navigation" !== FC.entryType ? cC.l(FC) : kC(FC);
                    yC(), FC && IC(!0)
                  }))
                },
                vC = ["event", "first-input"];
              MI(FC) && vC.push("soft-navigation");
              const pC = nI(vC, GC, {
                ...FC,
                durationThreshold: FC.durationThreshold ?? 40
              });
              IC = II(CC, wC, QI, FC.reportAllChanges), pC && (zC.onHidden((() => {
                GC(pC.takeRecords(), !0)
              })), zI((() => {
                gC("back-forward-cache", wC.navigationId, wC.navigationInteractionId, wC.navigationURL, FI())
              })))
            }))
          }((FC => {
            CC(nC(FC))
          }), FC)
      };
    class uI {
      m;
      u;
      l(CC) {
        this.m?.(CC)
      }
    }
    const qI = [2500, 4e3];
    let dI = 50;
    const hI = [];
    nI(["resource"], (CC => {
      for (const FC of CC) hI.push(FC), hI.length > dI && hI.shift()
    }));
    const TI = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        null != (FC = Object.assign({}, FC)).resourceBufferSize && (dI = FC.resourceBufferSize);
        const zC = oz(FC, uI),
          IC = new WeakMap;
        MI(FC) && (zC.u = new Map), zC.m = CC => {
            const zC = CC.element;
            if (zC) {
              const wC = FC.generateTarget?.(zC) ?? rz(zC);
              IC.set(CC, wC)
            } else CC.id && IC.set(CC, `#${CC.id}`)
          },
          function(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              zC = !1;
            const IC = MI(FC);
            JI((() => {
              let wC, cC = vI(),
                gC = pI("LCP");
              const yC = oz(FC, uI),
                kC = (IC, yC, kC, GC, vC) => {
                  gC = pI("LCP", -1, IC, yC, kC, GC, vC), wC = II(CC, gC, qI, FC.reportAllChanges), zC = !1, "soft-navigation" === IC && (cC = vI(!0))
                },
                GC = CC => {
                  yC.u && CC.navigationId && NI(yC.u, CC), zC || wC(!0), kC("soft-navigation", CC.navigationId, CC.interactionId, CC.name, CC.startTime);
                  const FC = CC.getLargestInteractionContentfulPaint?.();
                  FC && vC([FC])
                },
                vC = CC => {
                  FC.reportAllChanges || IC || (CC = CC.slice(-1));
                  for (const FC of CC) {
                    if (!FC) continue;
                    if ("soft-navigation" === FC.entryType) {
                      GC(FC);
                      continue
                    }
                    let CC = 0,
                      zC = [],
                      IC = FC.startTime;
                    if ("largest-contentful-paint" === FC.entryType) CC = Math.max(FC.startTime - cI(), 0), yC.l(FC), zC = [FC];
                    else if ("interaction-contentful-paint" === FC.entryType) {
                      const wC = FC;
                      if (!gC.navigationId) continue;
                      if ("interactionId" in wC && wC.interactionId != gC.navigationInteractionId) continue;
                      IC = wC.largestContentfulPaint?.renderTime || 0, CC = Math.max(IC - FC.startTime, 0), wC.largestContentfulPaint && (yC.l(wC.largestContentfulPaint), zC = [wC.largestContentfulPaint])
                    }
                    IC < cC.firstHiddenTime && (gC.value = CC, gC.entries = zC, wC())
                  }
                },
                pC = ["largest-contentful-paint"];
              IC && pC.push("interaction-contentful-paint", "soft-navigation");
              const nC = nI(pC, vC);
              if (nC) {
                wC = II(CC, gC, qI, FC.reportAllChanges);
                const cC = ["keydown", "click", "visibilitychange"],
                  yC = CC => {
                    if (CC.isTrusted && !zC) {
                      const CC = gC.id;
                      EI((() => {
                        if (!zC) {
                          if (!IC) {
                            nC.disconnect();
                            for (const CC of cC) removeEventListener(CC, yC, {
                              capture: !0
                            })
                          }
                          CC === gC.id && (zC = !0, wC(!0))
                        }
                      }))
                    }
                  };
                for (const CC of cC) addEventListener(CC, yC, {
                  capture: !0
                });
                zI((IC => {
                  kC("back-forward-cache", gC.navigationId, gC.navigationInteractionId, gC.navigationURL, FI()), wC = II(CC, gC, qI, FC.reportAllChanges), wI((() => {
                    gC.value = performance.now() - IC.timeStamp, zC = !0, wC(!0)
                  }))
                }))
              }
            }))
          }((FC => {
            CC((CC => {
              let FC = {
                timeToFirstByte: 0,
                resourceLoadDelay: 0,
                resourceLoadDuration: 0,
                elementRenderDelay: CC.value
              };
              if (CC.entries.length) {
                const wC = CC.entries.at(-1),
                  cC = CC => CC.name === wC.url && (CC.requestStart || CC.startTime) <= wC.startTime,
                  gC = wC.url && (hI.findLast(cC) || performance.getEntriesByType("resource").findLast(cC));
                let yC;
                FC.target = IC.get(wC), FC.lcpEntry = wC, wC.url && (FC.url = wC.url), gC && (FC.lcpResourceEntry = gC);
                let kC = 0,
                  GC = 0;
                if ("soft-navigation" !== CC.navigationType ? (yC = jz(), kC = yC?.activationStart ?? 0, GC = yC?.responseStart ?? 0) : (kC = CC.navigationStartTime || 0, yC = zC.u?.get(CC.navigationId)), yC) {
                  const zC = Math.max(0, GC - kC),
                    IC = Math.max(zC, gC ? (gC.requestStart || gC.startTime) - kC : 0),
                    wC = Math.min(CC.value, Math.max(IC, gC ? gC.responseEnd - kC : 0));
                  FC = {
                    ...FC,
                    timeToFirstByte: zC,
                    resourceLoadDelay: IC - zC,
                    resourceLoadDuration: wC - IC,
                    elementRenderDelay: CC.value - wC,
                    navigationEntry: yC
                  }
                }
              }
              return Object.assign(CC, {
                attribution: FC
              })
            })(FC))
          }), FC)
      },
      BI = [800, 1800],
      XI = CC => {
        document.prerendering ? JI((() => XI(CC))) : "complete" !== document.readyState ? addEventListener("load", (() => XI(CC)), !0) : setTimeout(CC)
      },
      mI = function(CC) {
        ! function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const zC = MI(FC);
          let IC = pI("TTFB"),
            wC = II(CC, IC, BI, FC.reportAllChanges);
          XI((() => {
            const cC = jz();
            if (cC) {
              const gC = cC.responseStart;
              IC.value = Math.max(gC - cI(), 0), IC.entries = [cC], wC(!0), zI((() => {
                IC = pI("TTFB", 0, "back-forward-cache", IC.navigationId, IC.navigationInteractionId, IC.navigationURL, FI()), wC = II(CC, IC, BI, FC.reportAllChanges), wC(!0)
              })), zC && nI(["soft-navigation"], (zC => {
                zC.forEach((zC => {
                  zC.navigationId && (IC = pI("TTFB", 0, "soft-navigation", zC.navigationId, zC.interactionId, zC.name, zC.startTime), IC.entries = [zC], wC = II(CC, IC, BI, FC.reportAllChanges), wC(!0))
                }))
              }), FC)
            }
          }))
        }((FC => {
          CC((CC => {
            const FC = CC.entries[0];
            let zC = {
              waitingDuration: 0,
              cacheDuration: 0,
              dnsDuration: 0,
              connectionDuration: 0,
              requestDuration: 0,
              navigationEntry: FC
            };
            if (CC.entries.length && FC instanceof PerformanceNavigationTiming) {
              const IC = FC.activationStart || 0,
                wC = Math.max((FC.workerStart || FC.fetchStart || 0) - IC, 0),
                cC = Math.max(FC.domainLookupStart - IC, 0),
                gC = Math.max(FC.connectStart - IC, 0),
                yC = Math.max(FC.connectEnd - IC, 0);
              zC = {
                waitingDuration: wC,
                cacheDuration: cC - wC,
                dnsDuration: gC - cC,
                connectionDuration: yC - gC,
                requestDuration: CC.value - yC,
                navigationEntry: FC
              }
            }
            return Object.assign(CC, {
              attribution: zC
            })
          })(FC))
        }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
      },
      LI = "load_state",
      lI = "time_to_first_byte";
    var eI = class {
        constructor(CC, FC) {
          this.corePushMeasurement = CC, this.webVitalConfig = FC
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var CC;
          WI((CC => {
            const {
              loadState: FC,
              largestShiftValue: zC,
              largestShiftTime: IC,
              largestShiftTarget: wC
            } = CC.attribution, cC = this.buildInitialValues(CC);
            this.addIfPresent(cC, "largest_shift_value", zC), this.addIfPresent(cC, "largest_shift_time", IC);
            const gC = this.buildInitialContext(CC);
            this.addIfPresent(gC, LI, FC), this.addIfPresent(gC, "largest_shift_target", wC), this.pushMeasurement(cC, gC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureFCP() {
          var CC;
          VI((CC => {
            const {
              firstByteToFCP: FC,
              timeToFirstByte: zC,
              loadState: IC
            } = CC.attribution, wC = this.buildInitialValues(CC);
            this.addIfPresent(wC, "first_byte_to_fcp", FC), this.addIfPresent(wC, lI, zC);
            const cC = this.buildInitialContext(CC);
            this.addIfPresent(cC, LI, IC), this.pushMeasurement(wC, cC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureINP() {
          var CC;
          DI((CC => {
            var FC;
            const {
              interactionTime: zC,
              presentationDelay: IC,
              inputDelay: wC,
              processingDuration: cC,
              nextPaintTime: gC,
              loadState: yC,
              interactionTarget: kC,
              interactionType: GC,
              totalScriptDuration: vC,
              totalStyleAndLayoutDuration: pC,
              totalPaintDuration: nC,
              totalUnattributedDuration: MC,
              longestScript: NC
            } = CC.attribution, iC = this.buildInitialValues(CC);
            this.addIfPresent(iC, "interaction_time", zC), this.addIfPresent(iC, "presentation_delay", IC), this.addIfPresent(iC, "input_delay", wC), this.addIfPresent(iC, "processing_duration", cC), this.addIfPresent(iC, "next_paint_time", gC), this.addNumberIfDefined(iC, "total_script_duration", vC), this.addNumberIfDefined(iC, "total_style_and_layout_duration", pC), this.addNumberIfDefined(iC, "total_paint_duration", nC), this.addNumberIfDefined(iC, "total_unattributed_duration", MC), this.addNumberIfDefined(iC, "longest_script_intersecting_duration", null === NC || void 0 === NC ? void 0 : NC.intersectingDuration);
            const tC = this.buildInitialContext(CC);
            this.addIfPresent(tC, LI, yC), this.addIfPresent(tC, "interaction_target", kC), this.addIfPresent(tC, "interaction_type", GC), this.addIfPresent(tC, "longest_script_subpart", null === NC || void 0 === NC ? void 0 : NC.subpart), this.addIfPresent(tC, "longest_script_invoker_type", null === NC || void 0 === NC ? void 0 : NC.entry.invokerType), (null === (FC = this.webVitalConfig) || void 0 === FC ? void 0 : FC.trackAttributionSources) && (this.addIfPresent(tC, "longest_script_invoker", null === NC || void 0 === NC ? void 0 : NC.entry.invoker), this.addIfPresent(tC, "longest_script_source_url", null === NC || void 0 === NC ? void 0 : NC.entry.sourceURL), this.addIfPresent(tC, "longest_script_source_function_name", null === NC || void 0 === NC ? void 0 : NC.entry.sourceFunctionName), this.addIfPresent(tC, "longest_script_source_char_position", void 0 !== (null === NC || void 0 === NC ? void 0 : NC.entry.sourceCharPosition) ? String(NC.entry.sourceCharPosition) : void 0)), this.pushMeasurement(iC, tC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureLCP() {
          var CC;
          TI((CC => {
            var FC;
            const {
              elementRenderDelay: zC,
              resourceLoadDelay: IC,
              resourceLoadDuration: wC,
              timeToFirstByte: cC,
              target: gC,
              url: yC,
              lcpResourceEntry: kC
            } = CC.attribution, GC = this.buildInitialValues(CC);
            this.addIfPresent(GC, "element_render_delay", zC), this.addIfPresent(GC, "resource_load_delay", IC), this.addIfPresent(GC, "resource_load_duration", wC), this.addIfPresent(GC, lI, cC);
            const vC = this.buildInitialContext(CC);
            this.addIfPresent(vC, "element", gC), (null === (FC = this.webVitalConfig) || void 0 === FC ? void 0 : FC.trackAttributionSources) && (this.addIfPresent(vC, "resource_url", yC), this.addIfPresent(vC, "resource_delivery_type", null === kC || void 0 === kC ? void 0 : kC.deliveryType), this.addIfPresent(vC, "resource_initiator_type", null === kC || void 0 === kC ? void 0 : kC.initiatorType)), this.pushMeasurement(GC, vC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureTTFB() {
          var CC;
          mI((CC => {
            const {
              dnsDuration: FC,
              connectionDuration: zC,
              requestDuration: IC,
              waitingDuration: wC,
              cacheDuration: cC
            } = CC.attribution, gC = this.buildInitialValues(CC);
            this.addIfPresent(gC, "dns_duration", FC), this.addIfPresent(gC, "connection_duration", zC), this.addIfPresent(gC, "request_duration", IC), this.addIfPresent(gC, "waiting_duration", wC), this.addIfPresent(gC, "cache_duration", cC);
            const yC = this.buildInitialContext(CC);
            this.pushMeasurement(gC, yC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        buildInitialValues(CC) {
          return {
            [CC.name.toLowerCase()]: CC.value,
            delta: CC.delta
          }
        }
        buildInitialContext(CC) {
          var FC;
          const zC = null !== (FC = FF("com.grafana.faro.lastNavigationId", AC)) && void 0 !== FC ? FC : lz;
          return {
            id: CC.id,
            rating: CC.rating,
            navigation_type: CC.navigationType,
            navigation_entry_id: zC
          }
        }
        pushMeasurement(CC, FC) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: CC
          }, {
            context: FC
          })
        }
        addIfPresent(CC, FC, zC) {
          zC && (CC[FC] = zC)
        }
        addNumberIfDefined(CC, FC, zC) {
          void 0 !== zC && (CC[FC] = zC)
        }
      },
      sI = class extends gz {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = yz
        }
        initialize() {
          this.logDebug("Initializing"), new eI(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const jI = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function KI() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const FC of CC)
        if ("traceparent" === FC.name) {
          if (!jI.test(FC.description)) continue;
          const [, CC, zC] = FC.description.split("-");
          if (null != CC && null != zC) return {
            traceId: CC,
            spanId: zC
          };
          break
        }
    }

    function YI(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: zC,
        monoNow: IC
      } = FC;
      return Math.min(zC, zC - (IC - CC))
    }

    function rI(CC) {
      if ("complete" === document.readyState) CC();
      else {
        const FC = () => {
          "complete" === document.readyState && (CC(), document.removeEventListener("readystatechange", FC))
        };
        document.addEventListener("readystatechange", FC)
      }
    }

    function AI(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [zC, IC] of Object.entries(FC)) {
        const FC = CC[zC];
        return null != FC && (ZC(IC) ? IC.includes(FC) : FC === IC)
      }
      return !0
    }

    function oI(CC) {
      const {
        connectEnd: FC,
        connectStart: zC,
        decodedBodySize: IC,
        domainLookupEnd: wC,
        domainLookupStart: cC,
        duration: gC,
        encodedBodySize: yC,
        fetchStart: kC,
        initiatorType: GC,
        name: vC,
        nextHopProtocol: pC,
        redirectEnd: nC,
        redirectStart: MC,
        renderBlockingStatus: NC,
        requestStart: iC,
        responseEnd: tC,
        responseStart: JC,
        responseStatus: fC,
        secureConnectionStart: UC,
        transferSize: SC,
        workerStart: PC
      } = CC;
      return {
        name: vC,
        httpHost: zw(vC),
        duration: Iw(gC),
        tcpHandshakeTime: Iw(FC - zC),
        dnsLookupTime: Iw(wC - cC),
        tlsNegotiationTime: Iw(FC - UC),
        responseStatus: Iw(fC),
        redirectTime: Iw(nC - MC),
        requestTime: Iw(JC - iC),
        responseTime: Iw(tC - JC),
        fetchTime: Iw(tC - kC),
        serviceWorkerTime: Iw(PC > 0 ? kC - PC : 0),
        decodedBodySize: Iw(IC),
        encodedBodySize: Iw(yC),
        cacheHitStatus: function() {
          let CC = "fullLoad";
          0 === SC ? IC > 0 && (CC = "cache") : null != fC ? 304 === fC && (CC = "conditionalFetch") : yC > 0 && SC < yC && (CC = "conditionalFetch");
          return CC
        }(),
        renderBlockingStatus: Iw(NC),
        protocol: pC,
        initiatorType: GC,
        visibilityState: document.visibilityState,
        ttfb: Iw(JC - iC),
        transferSize: Iw(SC)
      }
    }

    function Cw(CC) {
      const {
        activationStart: FC,
        domComplete: zC,
        domContentLoadedEventEnd: IC,
        domContentLoadedEventStart: wC,
        domInteractive: cC,
        fetchStart: gC,
        loadEventEnd: yC,
        loadEventStart: kC,
        responseStart: GC,
        type: vC
      } = CC, pC = Fw();
      return nF(nF({}, oI(CC)), {}, {
        pageLoadTime: Iw(zC - gC),
        documentParsingTime: Iw(pC ? cC - pC : null),
        domProcessingTime: Iw(zC - cC),
        domContentLoadHandlerTime: Iw(IC - wC),
        onLoadTime: Iw(yC - kC),
        ttfb: Iw(Math.max(GC - (null !== FC && void 0 !== FC ? FC : 0), 0)),
        type: vC
      })
    }

    function Fw() {
      var CC;
      return null != (null === (CC = performance.timing) || void 0 === CC ? void 0 : CC.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
    }

    function zw(CC) {
      try {
        return new URL(CC).host || lz
      } catch (FC) {
        return lz
      }
    }

    function Iw(CC) {
      return null == CC ? lz : "number" === typeof CC ? Math.round(CC > 0 ? CC : 0).toString() : CC.toString()
    }

    function ww(CC) {
      let FC;
      const zC = new Promise((CC => {
        FC = CC
      }));
      return new PerformanceObserver((zC => {
        var IC;
        const [wC] = zC.getEntries();
        if (null == wC || YC(wC.name)) return;
        const cC = wC.toJSON();
        let gC = KI(null === cC || void 0 === cC ? void 0 : cC.serverTiming);
        const yC = null !== (IC = FF("com.grafana.faro.lastNavigationId", AC)) && void 0 !== IC ? IC : lz,
          kC = nF(nF({}, Cw(cC)), {}, {
            faroNavigationId: SF(),
            faroPreviousNavigationId: yC
          });
        zF("com.grafana.faro.lastNavigationId", kC.faroNavigationId, AC), CC("faro.performance.navigation", kC, void 0, {
          spanContext: gC,
          timestampOverwriteMs: YI(cC.startTime)
        }), FC(kC)
      })).observe({
        type: "navigation",
        buffered: !0
      }), zC
    }
    const gw = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function yw(CC, FC, zC, IC) {
      const wC = IC.trackResources;
      new PerformanceObserver((IC => {
        const cC = IC.getEntries(),
          gC = {
            wallNow: Date.now(),
            monoNow: performance.now()
          };
        for (const yC of cC) {
          if (YC(yC.name)) continue;
          null === zC || void 0 === zC || zC.notify({
            type: "resource"
          });
          const IC = yC.toJSON();
          let cC = KI(null === IC || void 0 === IC ? void 0 : IC.serverTiming);
          (null == wC && AI(IC, gw) || wC) && FC("faro.performance.resource", nF(nF({}, oI(IC)), {}, {
            faroNavigationId: CC,
            faroResourceId: SF()
          }), void 0, {
            spanContext: cC,
            timestampOverwriteMs: YI(IC.startTime, gC)
          })
        }
      })).observe({
        type: "resource",
        buffered: !0
      })
    }

    function kw(CC, FC, zC, IC, wC, cC, gC) {
      try {
        var yC = CC[cC](gC),
          kC = yC.value
      } catch (CC) {
        return void zC(CC)
      }
      yC.done ? FC(kC) : Promise.resolve(kC).then(IC, wC)
    }

    function Gw(CC) {
      return function() {
        var FC = this,
          zC = arguments;
        return new Promise((function(IC, wC) {
          var cC = CC.apply(FC, zC);

          function gC(CC) {
            kw(cC, IC, wC, gC, yC, "next", CC)
          }

          function yC(CC) {
            kw(cC, IC, wC, gC, yC, "throw", CC)
          }
          gC(void 0)
        }))
      }
    }
    const vw = new Vz;
    var pw = class extends gz {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = yz
      }
      initialize() {
        var CC = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let FC = !1;
        const zC = () => {
          rI(Gw((function*() {
            if (FC) return;
            const zC = CC.api.pushEvent,
              {
                faroNavigationId: IC
              } = yield ww(zC);
            FC || null == IC || yw(IC, zC, vw, CC.config)
          })))
        };
        this.cancelInitialization = () => {
          FC = !0, document.removeEventListener("prerenderingchange", zC)
        }, document.prerendering ? document.addEventListener("prerenderingchange", zC, {
          once: !0
        }) : zC()
      }
      destroy() {
        var CC;
        null === (CC = this.cancelInitialization) || void 0 === CC || CC.call(this), this.cancelInitialization = void 0
      }
    };
    const nw = "data-faro-user-action-name",
      Mw = nw.replace(/-name$/, "-timeout"),
      Nw = 1e3;

    function iw(CC) {
      return `data-${(CC.startsWith("data-")?CC.slice(5):CC).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function tw(CC) {
      const FC = iw(CC);
      return FC.endsWith("-name") ? `${FC.slice(0,-5)}-timeout` : `${FC}-timeout`
    }

    function Jw(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF;
      if (void 0 === CC) return FC;
      let IC = NaN;
      try {
        IC = "string" === typeof CC && "" === CC.trim() ? NaN : Number(CC)
      } catch (wC) {}
      return !Number.isFinite(IC) || IC <= 0 ? (zC(`initialActivityTimeout must be a finite number greater than zero; using ${FC} ms`), FC) : IC > 1e3 ? (zC(`initialActivityTimeout cannot exceed ${Nw} ms; clamping to the maximum`), Nw) : IC
    }

    function fw(CC) {
      return iw(CC).slice(5).replace(/-(.)/g, ((CC, FC) => FC.toUpperCase()))
    }

    function Uw(CC, FC, zC) {
      return void 0 !== CC && window.clearTimeout(CC), window.setTimeout((() => {
        FC()
      }), zC)
    }

    function Sw(CC) {
      return CC.type === Pz
    }

    function Pw(CC) {
      return CC.type === Wz
    }
    let Ww, Vw;

    function aw() {
      return Ww || (Ww = new Vz), Vw || (Vw = new MutationObserver(((CC, FC) => {
        Ww.notify({
          type: "dom-mutation"
        })
      })), Vw.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Ww
    }
    const Hw = "fetch",
      Rw = "xhr";
    let Ow, bw, xw, Zw, Ew = !1;

    function Qw() {
      if (Ow) return Ow;

      function CC(CC) {
        Ow.notify({
          type: Pz,
          request: CC
        })
      }

      function FC(CC) {
        Ow.notify({
          type: Wz,
          request: CC
        })
      }
      return Ow = new Vz, Ew || (uw({
        onRequestStart: CC,
        onRequestEnd: FC
      }), Dw({
        onRequestStart: CC,
        onRequestEnd: FC
      }), Ew = !0), Ow
    }

    function Dw(CC) {
      let {
        onRequestStart: FC,
        onRequestEnd: zC
      } = CC;
      bw || (bw = XMLHttpRequest.prototype.open), XMLHttpRequest.prototype.open = function() {
        const CC = arguments[1],
          IC = YC(CC),
          wC = arguments[0],
          cC = SF();
        this.addEventListener("loadstart", (function() {
          IC || FC({
            url: CC,
            method: wC,
            requestId: cC,
            apiType: Rw
          })
        })), this.addEventListener("load", (function() {
          IC || zC({
            url: CC,
            method: wC,
            requestId: cC,
            apiType: Rw
          })
        })), this.addEventListener("error", (function() {
          IC || zC({
            url: CC,
            method: wC,
            requestId: cC,
            apiType: Rw
          })
        })), this.addEventListener("abort", (function() {
          IC || zC({
            url: CC,
            method: wC,
            requestId: cC,
            apiType: Rw
          })
        })), bw.apply(this, arguments)
      }
    }

    function uw(CC) {
      let {
        onRequestEnd: FC,
        onRequestStart: zC
      } = CC;
      xw || (xw = window.fetch), window.fetch = function() {
        var CC, IC;
        const wC = null !== (CC = rC(arguments[0])) && void 0 !== CC ? CC : "",
          cC = YC(wC),
          gC = (null !== (IC = arguments[1]) && void 0 !== IC ? IC : {}).method,
          yC = SF();
        return cC || zC({
          url: wC,
          method: gC,
          requestId: yC,
          apiType: Hw
        }), xw.apply(this, arguments).then((CC => (cC || FC({
          url: wC,
          method: gC,
          requestId: yC,
          apiType: Hw
        }), CC))).catch((CC => {
          throw cC || FC({
            url: wC,
            method: gC,
            requestId: yC,
            apiType: Hw
          }), CC
        }))
      }
    }
    let qw, dw = !1;
    let hw = function(CC) {
      return CC[CC.Started = 0] = "Started", CC[CC.Halted = 1] = "Halted", CC[CC.Cancelled = 2] = "Cancelled", CC[CC.Ended = 3] = "Ended", CC
    }({});
    var Tw = class {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = CC, this.logDebug = FC, this.initialActivityTimeout = zC, this.http = Qw(), this.dom = aw(), this.perf = (Zw || (Zw = new Vz), dw || (qw = vw.subscribe((CC => {
          "resource" === CC.type && Zw.notify({
            type: "resource-entry"
          })
        })), dw = !0), Zw), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Vz).merge(this.http, this.dom, this.perf).takeWhile((() => [hw.Started, hw.Halted].includes(this.userAction.getState()))).filter((CC => !!(this.userAction.getState() !== hw.Halted || Pw(CC) && this.runningRequests.has(CC.request.requestId)))).subscribe((CC => {
          Sw(CC) && this.runningRequests.set(CC.request.requestId, CC.request), Pw(CC) && this.runningRequests.delete(CC.request.requestId), Pw(CC) ? this.userAction.getState() === hw.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((CC => [hw.Ended, hw.Cancelled].includes(CC))).first().subscribe((() => this.cleanup())), this.startupTid = Uw(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === hw.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === hw.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Uw(this.haltTid, (() => {
          this.userAction.getState() === hw.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var CC, FC;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (CC = this.allMonitorsSub) || void 0 === CC || CC.unsubscribe(), null === (FC = this.stateSub) || void 0 === FC || FC.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(CC) {
        void 0 !== CC && window.clearTimeout(CC)
      }
    };

    function Bw(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jF;
      var zC;
      const {
        api: IC,
        config: wC,
        internalLogger: cC
      } = CC, gC = Jw(null === (zC = wC.userActionsInstrumentation) || void 0 === zC ? void 0 : zC.initialActivityTimeout, 100, FC);
      return {
        processUserEvent: function(CC) {
          var FC, zC;
          const cC = null !== (FC = null === (zC = wC.userActionsInstrumentation) || void 0 === zC ? void 0 : zC.dataAttributeName) && void 0 !== FC ? FC : nw,
            gC = CC.target;
          if (!(gC instanceof Element)) return;
          const yC = Xw(gC, iw(cC)),
            kC = Lw(yC, cC);
          if (!yC || !kC) return;
          const GC = mw(yC, cC);
          IC.startUserAction(kC, {}, {
            triggerName: CC.type,
            initialActivityTimeout: GC
          })
        },
        processUserActionStarted: function(CC, zC) {
          const IC = CC,
            wC = Jw(zC, gC, FC);
          new Tw(IC, cC.debug, wC).attach()
        }
      }
    }

    function Xw(CC, FC) {
      let zC = CC;
      for (; zC;) {
        if (zC.hasAttribute(FC)) return zC;
        zC = zC.parentElement
      }
      return null
    }

    function mw(CC, FC) {
      const zC = CC.getAttribute(tw(FC));
      return null === zC ? void 0 : Number(zC)
    }

    function Lw(CC, FC) {
      if (!CC) return;
      const zC = fw(FC),
        IC = CC.dataset;
      for (const wC in IC)
        if (wC === zC) return IC[wC]
    }
    const lw = "user_action_start",
      ew = {
        Normal: "normal",
        Critical: "critical"
      };
    var sw = class {
        constructor() {
          this.buffer = []
        }
        addItem(CC) {
          this.buffer.push(CC)
        }
        flushBuffer(CC) {
          if (xC(CC))
            for (const FC of this.buffer) CC(FC);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      jw = class extends Vz {
        constructor(CC) {
          let {
            name: FC,
            parentId: zC,
            trigger: IC,
            transports: wC,
            attributes: cC,
            trackUserActionsExcludeItem: gC,
            importance: yC = ew.Normal,
            pushEvent: kC
          } = CC;
          super(), this.name = FC, this.attributes = cC, this.id = SF(), this.trigger = IC, this.parentId = null !== zC && void 0 !== zC ? zC : this.id, this.trackUserActionsExcludeItem = gC, this.importance = yC, this._pushEvent = kC, this._itemBuffer = new sw, this._transports = wC, this._state = 0, this._start()
        }
        addItem(CC) {
          return 0 === this._state && (this._itemBuffer.addItem(CC), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = iF(), this._startTimeMono = tF())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((CC => {
            this._transports.execute(CC)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const CC = iF(),
            FC = tF() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((CC => {
            if (Kw(CC, this.trackUserActionsExcludeItem)) return void this._transports.execute(CC);
            const FC = Iz(Iz({}, CC), {}, {
              payload: Iz(Iz({}, CC.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(FC)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Iz({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: CC.toString(),
            userActionDuration: FC.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, BF(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: CC => (CC.action = {
              id: this.id,
              name: this.name
            }, CC)
          })
        }
        getState() {
          return this._state
        }
      };

    function Kw(CC, FC) {
      return (null === FC || void 0 === FC ? void 0 : FC(CC)) || "measurement" === CC.type && "web-vitals" === CC.payload.type
    }
    const Yw = new Vz;

    function rw(CC) {
      let {
        transports: FC,
        internalLogger: zC,
        config: IC,
        pushEvent: wC
      } = CC;
      var cC;
      const gC = null === (cC = IC.userActionsInstrumentation) || void 0 === cC ? void 0 : cC.excludeItem;
      let yC;
      const kC = () => yC;
      return {
        startUserAction: (CC, IC, cC) => {
          if (void 0 === kC()) {
            const zC = new jw({
              name: CC,
              transports: FC,
              attributes: IC,
              trigger: (null === cC || void 0 === cC ? void 0 : cC.triggerName) || "faroApiCall",
              importance: (null === cC || void 0 === cC ? void 0 : cC.importance) || ew.Normal,
              trackUserActionsExcludeItem: gC,
              pushEvent: wC
            });
            return zC.filter((CC => [3, 2].includes(CC))).first().subscribe((() => {
              yC = void 0
            })), Yw.notify({
              type: lw,
              userAction: zC,
              initialActivityTimeout: null === cC || void 0 === cC ? void 0 : cC.initialActivityTimeout
            }), yC = zC, yC
          }
          zC.error("Attempted to create a new user action while one is already running. This is not possible.")
        },
        getActiveUserAction: kC
      }
    }

    function Aw(CC, FC) {
      return !!CC && (0 === (null === CC || void 0 === CC ? void 0 : CC.getState()) && (CC.addItem(FC), !0))
    }
    var ow = class extends gz {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = yz
        }
        initialize() {
          const {
            processUserEvent: CC,
            processUserActionStarted: FC
          } = Bw(tC, (CC => this.logWarn(CC)));
          this._processUserEvent = CC, this._processKeydown = FC => {
            [" ", "Enter"].includes(FC.key) && CC(FC)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Yw.subscribe((CC => {
            let {
              type: zC,
              userAction: IC,
              initialActivityTimeout: wC
            } = CC;
            "user_action_start" === zC && FC(IC, wC)
          }))
        }
        destroy() {
          var CC;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (CC = this._userActionSub) || void 0 === CC || CC.unsubscribe()
        }
      },
      Cc = class extends gz {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = yz, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(CC) {
          const FC = {
            blockedURI: CC.blockedURI,
            columnNumber: CC.columnNumber,
            disposition: CC.disposition,
            documentURI: CC.documentURI,
            effectiveDirective: CC.effectiveDirective,
            lineNumber: CC.lineNumber,
            originalPolicy: CC.originalPolicy,
            referrer: CC.referrer,
            sample: CC.sample,
            sourceFile: CC.sourceFile,
            statusCode: CC.statusCode,
            violatedDirective: CC.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", BF(FC))
        }
      };

    function Fc(CC) {
      return CC.type === Pz
    }

    function zc(CC) {
      return CC.type === Wz
    }
    var Ic = class extends Vz {
      constructor(CC, FC) {
        var zC, IC, wC, cC;
        super(), this._tracking = !1, this.eventsObservable = CC, this._options = {
          inactivityMs: null !== (zC = null === FC || void 0 === FC ? void 0 : FC.inactivityMs) && void 0 !== zC ? zC : 100,
          drainTimeoutMs: null !== (IC = null === FC || void 0 === FC ? void 0 : FC.drainTimeoutMs) && void 0 !== IC ? IC : 1e4,
          isOperationStart: null !== (wC = null === FC || void 0 === FC ? void 0 : FC.isOperationStart) && void 0 !== wC ? wC : () => {},
          isOperationEnd: null !== (cC = null === FC || void 0 === FC ? void 0 : FC.isOperationEnd) && void 0 !== cC ? cC : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((CC => {
          var FC;
          this._lastEventTime = tF(), null === (FC = this._currentEvents) || void 0 === FC || FC.push(CC);
          const zC = this._options.isOperationStart(CC);
          var IC;
          zC && (null === (IC = this._activeOperations) || void 0 === IC || IC.set(zC, !0));
          const wC = this._options.isOperationEnd(CC);
          var cC;
          wC && (null === (cC = this._activeOperations) || void 0 === cC || cC.delete(wC));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = tF(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let CC;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), CC = this.hasActiveOperations() ? tF() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: CC
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = wc(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = wc(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(CC) {
        CC && clearTimeout(CC)
      }
    };

    function wc(CC, FC, zC) {
      return CC && clearTimeout(CC), CC = setTimeout((() => {
        FC()
      }), zC)
    }
    let cc;
    const gc = new Set,
      yc = new Map;
    let kc, Gc, vc, pc, nc, Mc, Nc, ic, tc = !1;

    function Jc() {
      function CC(CC, FC) {
        const zC = null !== FC && void 0 !== FC ? FC : location.href;
        zC !== Gc && (kc.notify({
          type: "url-change",
          from: Gc,
          to: zC,
          trigger: CC
        }), Gc = zC)
      }
      if (kc || (kc = new Vz, Gc = location.href), !tc)
        if ("navigation" in window && "NavigateEvent" in window) {
          Nc = FC => {
            try {
              const zC = null === FC || void 0 === FC ? void 0 : FC.destination;
              (null === zC || void 0 === zC ? void 0 : zC.sameDocument) && "string" === typeof zC.url && CC("navigate", zC.url)
            } catch (zC) {}
          }, window.navigation.addEventListener("navigate", Nc);
          const FC = window.NavigateEvent;
          FC && FC.prototype && "function" === typeof FC.prototype.intercept && (ic || (ic = FC.prototype.intercept), FC.prototype.intercept = function(FC) {
            try {
              const FC = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                zC = null === this || void 0 === this ? void 0 : this.destination;
              FC && zC && !1 === zC.sameDocument && "string" === typeof zC.url && CC("navigate-intercept", zC.url)
            } catch (zC) {}
            return ic.call(this, FC)
          }), tc = !0
        } else vc || (vc = window.history.pushState), window.history.pushState = function() {
          for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
          const wC = vc.apply(window.history, zC);
          return CC("pushState"), wC
        }, pc || (pc = window.history.replaceState), window.history.replaceState = function() {
          for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
          const wC = pc.apply(window.history, zC);
          return CC("replaceState"), wC
        }, nc = () => CC("popstate"), Mc = () => CC("hashchange"), window.addEventListener("popstate", nc), window.addEventListener("hashchange", Mc), tc = !0;
      return kc
    }
    var fc = class extends gz {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = yz
      }
      initialize() {
        const CC = Qw(),
          FC = aw(),
          zC = Jc(),
          IC = (wC = ["pointerdown", "keydown"], cc || (cc = new Vz), wC.forEach((CC => {
            if (!gc.has(CC)) {
              const FC = () => {
                cc.notify({
                  type: "interaction",
                  name: CC
                })
              };
              window.addEventListener(CC, FC), gc.add(CC), yc.set(CC, FC)
            }
          })), cc);
        var wC;
        const cC = new Ic((new Vz).merge(CC, FC, zC), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: CC => Fc(CC) ? CC.request.requestId : void 0,
          isOperationEnd: CC => zc(CC) ? CC.request.requestId : void 0
        });
        cC.filter((CC => "tracking-ended" === CC.message)).subscribe((CC => {
          var FC, zC;
          if ((null === (FC = CC.events) || void 0 === FC ? void 0 : FC.some((CC => "url-change" === CC.type))) && (null === (zC = CC.events) || void 0 === zC ? void 0 : zC.some((CC => "dom-mutation" === CC.type)))) {
            var IC;
            const FC = null === (IC = CC.events) || void 0 === IC ? void 0 : IC.find((CC => "url-change" === CC.type));
            tC.api.pushEvent("faro.navigation", {
              fromUrl: null === FC || void 0 === FC ? void 0 : FC.from,
              toUrl: null === FC || void 0 === FC ? void 0 : FC.to,
              sameDocument: String(!0),
              duration: CC.duration
            })
          }
        })), IC.subscribe((() => {
          cC.startTracking()
        }))
      }
    };

    function Uc() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const FC = [new ow, new Lz, new sI, new kz, new ez, new fc];
      return !1 !== CC.enablePerformanceInstrumentation && FC.unshift(new pw), !1 !== CC.enableContentSecurityPolicyInstrumentation && FC.push(new Cc), !1 !== CC.captureConsole && FC.push(new Tz), FC
    }
    var Sc = zC(11476);
    let Pc, Wc;

    function Vc() {
      const CC = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Pc === CC && Wc || (Wc = new Sc.UAParser(CC).getResult(), Pc = CC), Wc
    }
    const ac = () => {
        const {
          browser: CC,
          os: FC,
          ua: zC
        } = Vc(), {
          name: IC,
          version: wC
        } = CC, {
          name: cC,
          version: gC
        } = FC, yC = navigator.language, kC = zC.includes("Mobi"), GC = function() {
          if (!IC || !wC) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== IC && void 0 !== IC ? IC : lz,
            version: null !== wC && void 0 !== wC ? wC : lz,
            os: `${null!==cC&&void 0!==cC?cC:lz} ${null!==gC&&void 0!==gC?gC:lz}`,
            userAgent: null !== zC && void 0 !== zC ? zC : lz,
            language: null !== yC && void 0 !== yC ? yC : lz,
            mobile: kC,
            brands: null !== GC && void 0 !== GC ? GC : lz,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Hc = () => {
        const {
          name: CC,
          version: FC
        } = Vc().os;
        if (!CC && !FC) return {};
        const zC = {};
        return CC && (zC.name = CC), FC && (zC.version = FC), {
          os: zC
        }
      };

    function Rc(CC) {
      var FC, zC, IC;
      return {
        id: null !== (FC = null === (zC = tC.config) || void 0 === zC || null === (zC = zC.sessionTracking) || void 0 === zC || null === (IC = zC.generateSessionId) || void 0 === IC ? void 0 : IC.call(zC)) && void 0 !== FC ? FC : SF(),
        attributes: CC
      }
    }
    const Oc = () => ({
      sdk: {
        name: "faro-web",
        version: yz
      }
    });
    var bc = class extends cz {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let xc = function(CC) {
      return CC.EXCEPTION = "exception", CC.LOG = "log", CC.MEASUREMENT = "measurement", CC.TRACE = "trace", CC.EVENT = "event", CC
    }({});
    const Zc = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Ec(CC, FC) {
      var zC, IC;
      if (void 0 === FC) return CC;
      if (void 0 === CC) return {
        resourceSpans: FC
      };
      const wC = null === (zC = CC.resourceSpans) || void 0 === zC ? void 0 : zC[0];
      if (void 0 === wC) return CC;
      const cC = (null === wC || void 0 === wC ? void 0 : wC.scopeSpans) || [],
        gC = (null === FC || void 0 === FC || null === (IC = FC[0]) || void 0 === IC ? void 0 : IC.scopeSpans) || [];
      return Iz(Iz({}, CC), {}, {
        resourceSpans: [Iz(Iz({}, wC), {}, {
          scopeSpans: [...cC, ...gC]
        })]
      })
    }

    function Qc(CC) {
      let FC = {
        meta: {}
      };
      return void 0 !== CC[0] && (FC.meta = CC[0].meta), CC.forEach((CC => {
        switch (CC.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const zC = Zc[CC.type],
              IC = FC[zC];
            FC = Iz(Iz({}, FC), {}, {
              [zC]: void 0 === IC ? [CC.payload] : [...IC, CC.payload]
            });
            break
          }
          case "trace":
            FC = Iz(Iz({}, FC), {}, {
              traces: Ec(FC.traces, CC.payload.resourceSpans)
            })
        }
      })), FC
    }
    var Dc = class extends bc {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = CC, this.name = "@grafana/faro-web-sdk:transport-console", this.version = yz
      }
      send(CC) {
        var FC;
        return this.unpatchedConsole[null !== (FC = this.options.level) && void 0 !== FC ? FC : az.DEBUG]("New event", Qc([CC]))
      }
    };
    const uc = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      qc = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      dc = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      hc = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Tc = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Bc = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Xc(CC) {
      let {
        weekday: FC,
        day: zC,
        month: IC,
        year: wC,
        hour: cC,
        minute: gC,
        second: yC
      } = CC;
      if (wC < 1900 || zC < 1 || cC > 23 || gC > 59 || yC > 60) return;
      const kC = 60 === yC,
        GC = new Date(0);
      return GC.setUTCFullYear(wC, IC, zC), GC.setUTCHours(cC, gC, kC ? 59 : yC, 0), GC.getUTCDay() === FC && GC.getUTCDate() === zC && GC.getUTCMonth() === IC && GC.getUTCFullYear() === wC && GC.getUTCHours() === cC && GC.getUTCMinutes() === gC && GC.getUTCSeconds() === (kC ? 59 : yC) ? GC.getTime() + (kC ? 1e3 : 0) : void 0
    }

    function mc(CC, FC) {
      const zC = uc.exec(CC);
      if (zC) {
        const [, CC, FC, IC, wC, cC, gC, yC] = zC;
        return Xc({
          weekday: hc.indexOf(CC),
          day: Number(FC),
          month: Bc.indexOf(IC),
          year: Number(wC),
          hour: Number(cC),
          minute: Number(gC),
          second: Number(yC)
        })
      }
      const IC = qc.exec(CC);
      if (IC) {
        const [, CC, zC, gC, yC, kC, GC, vC] = IC, pC = new Date(FC);
        if (Number.isNaN(pC.getTime())) return;
        const nC = pC.getUTCFullYear();
        let MC = 100 * Math.floor(nC / 100) + Number(yC);
        MC < nC && (MC += 100);
        const NC = Bc.indexOf(gC),
          iC = {
            month: NC,
            day: Number(zC),
            hour: Number(kC),
            minute: Number(GC),
            second: Number(vC),
            millisecond: 0
          },
          tC = {
            month: pC.getUTCMonth(),
            day: pC.getUTCDate(),
            hour: pC.getUTCHours(),
            minute: pC.getUTCMinutes(),
            second: pC.getUTCSeconds(),
            millisecond: pC.getUTCMilliseconds()
          };
        return (MC > nC + 50 || MC === nC + 50 && (cC = tC, ((wC = iC).month - cC.month || wC.day - cC.day || wC.hour - cC.hour || wC.minute - cC.minute || wC.second - cC.second || wC.millisecond - cC.millisecond) > 0)) && (MC -= 100), Xc({
          weekday: Tc.indexOf(CC),
          day: Number(zC),
          month: NC,
          year: MC,
          hour: Number(kC),
          minute: Number(GC),
          second: Number(vC)
        })
      }
      var wC, cC;
      const gC = dc.exec(CC);
      if (!gC) return;
      const [, yC, kC, GC, vC, pC, nC, MC, NC] = gC;
      return Xc({
        weekday: hc.indexOf(yC),
        day: Number(null !== GC && void 0 !== GC ? GC : vC),
        month: Bc.indexOf(kC),
        year: Number(NC),
        hour: Number(pC),
        minute: Number(nC),
        second: Number(MC)
      })
    }
    var Lc = class {
      constructor(CC) {
        this.options = CC, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var CC = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const FC = this.sequence++;
        let zC = !1;
        return {
          deliver: function() {
            var zC = Gw((function*(zC) {
              const IC = CC.options.getNow();
              let wC, cC = 0;
              for (;;) {
                var gC, yC, kC;
                const GC = CC.options.retry.maxAttempts - cC,
                  vC = yield CC.runAttempt((() => zC(GC, CC.unloading)), cC > 0);
                if (cC += vC.attemptsMade, "success" === vC.kind) return {
                  kind: "success",
                  attempts: cC,
                  elapsedTimeMs: CC.options.getNow() - IC
                };
                if (wC = vC.failure, "terminal" === vC.kind || CC.unloading) return {
                  kind: "terminal",
                  attempts: cC,
                  elapsedTimeMs: CC.options.getNow() - IC,
                  failure: wC
                };
                if (cC >= CC.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: cC,
                  elapsedTimeMs: CC.options.getNow() - IC,
                  failure: wC,
                  reason: "retries-exhausted"
                };
                if (null != vC.retryAfterMs && vC.retryAfterMs > CC.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: cC,
                  elapsedTimeMs: CC.options.getNow() - IC,
                  failure: wC,
                  reason: "retry-after-too-long"
                };
                const pC = Math.min(null !== (gC = vC.retryAfterMs) && void 0 !== gC ? gC : CC.options.retry.initialBackoffMs * Math.pow(CC.options.retry.backoffMultiplier, cC - 1), CC.options.retry.maxBackoffMs);
                if (null === (yC = (kC = CC.options).onRetry) || void 0 === yC || yC.call(kC, pC, cC + 1), yield CC.waitForTurn(FC, pC)) {
                  const FC = CC.options.retry.maxAttempts - cC,
                    wC = yield CC.runAttempt((() => zC(FC, !0)));
                  return cC += wC.attemptsMade, {
                    kind: "success" === wC.kind ? "success" : "terminal",
                    attempts: cC,
                    elapsedTimeMs: CC.options.getNow() - IC,
                    failure: "success" === wC.kind ? void 0 : wC.failure
                  }
                }
              }
            }));
            return function(CC) {
              return zC.apply(this, arguments)
            }
          }(),
          release: () => {
            zC || (zC = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const CC = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const FC of CC) FC.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((zC, IC) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const FC = () => {
                this.inProgress--, this.runNextAttempt()
              };
              CC().then((CC => {
                FC(), zC(CC)
              }), (CC => {
                FC(), IC(CC)
              }))
            },
            isRedelivery: FC
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const CC = this.options.getNow(),
            FC = this.attemptQueue.findIndex((FC => {
              let {
                isRedelivery: zC
              } = FC;
              return this.unloading || !zC || CC >= this.nextSendAt
            }));
          if (FC < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - CC)));
          const [zC] = this.attemptQueue.splice(FC, 1);
          zC.isRedelivery && !this.unloading && (this.nextSendAt = CC + 1), zC.run()
        }
      }
      waitForTurn(CC, FC) {
        const zC = Math.min(FC * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((FC => {
          this.waiting.push({
            sequence: CC,
            readyAt: this.options.getNow() + zC,
            resolve: FC
          }), this.waiting.sort(((CC, FC) => CC.readyAt === FC.readyAt ? CC.sequence - FC.sequence : CC.readyAt - FC.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const CC = this.waiting[0],
          FC = CC.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const FC = this.waiting.indexOf(CC);
          FC >= 0 && this.waiting.splice(FC, 1), CC.resolve(!1), this.scheduleNext()
        }), Math.max(0, FC - this.options.getNow()))
      }
    };

    function lc(CC, FC) {
      if (null == CC) return {};
      var zC = {};
      for (var IC in CC)
        if ({}.hasOwnProperty.call(CC, IC)) {
          if (FC.includes(IC)) continue;
          zC[IC] = CC[IC]
        } return zC
    }

    function ec(CC, FC) {
      if (null == CC) return {};
      var zC, IC, wC = lc(CC, FC);
      if (Object.getOwnPropertySymbols) {
        var cC = Object.getOwnPropertySymbols(CC);
        for (IC = 0; IC < cC.length; IC++) zC = cC[IC], FC.includes(zC) || {}.propertyIsEnumerable.call(CC, zC) && (wC[zC] = CC[zC])
      }
      return wC
    }

    function sc(CC) {
      const {
        size: FC,
        concurrency: zC
      } = CC, IC = [];
      let wC = 0;
      const cC = () => {
        if (wC < zC && IC.length) {
          const {
            producer: CC,
            resolve: FC,
            reject: zC
          } = IC.shift();
          wC++, CC().then((CC => {
            wC--, cC(), FC(CC)
          }), (CC => {
            wC--, cC(), zC(CC)
          }))
        }
      };
      return {
        add: CC => {
          if (IC.length + wC >= FC) throw new Error("Task buffer full");
          return new Promise(((FC, zC) => {
            IC.push({
              producer: CC,
              resolve: FC,
              reject: zC
            }), cC()
          }))
        }
      }
    }
    const jc = ["headers"],
      Kc = ["keepalive", "signal"],
      Yc = new Set([408, 425, 429, 500, 502, 503, 504]),
      rc = new Set([429, 503]);
    let Ac = 0,
      oc = 0;
    var Cg = class extends Error {};

    function Fg(CC) {
      return "undefined" === typeof TextEncoder ? CC.length : (new TextEncoder).encode(CC).byteLength
    }
    var zg = class extends bc {
      constructor(CC) {
        var FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC;
        super(), this.options = CC, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = yz, this.pendingCustomSends = 0, this.getNow = null !== (FC = CC.getNow) && void 0 !== FC ? FC : Date.now, this.requestTimeoutMs = null !== (zC = CC.requestTimeoutMs) && void 0 !== zC ? zC : 1e4, this.compressionEnabled = null !== (IC = CC.requestCompression) && void 0 !== IC && IC && "undefined" !== typeof CompressionStream, CC.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Lc({
          bufferSize: null !== (wC = CC.bufferSize) && void 0 !== wC ? wC : 30,
          concurrency: null !== (cC = CC.concurrency) && void 0 !== cC ? cC : 5,
          retry: {
            maxAttempts: null !== (gC = null === (yC = CC.retry) || void 0 === yC ? void 0 : yC.maxAttempts) && void 0 !== gC ? gC : 3,
            initialBackoffMs: null !== (kC = null !== (GC = null === (vC = CC.retry) || void 0 === vC ? void 0 : vC.initialBackoffMs) && void 0 !== GC ? GC : CC.defaultRateLimitBackoffMs) && void 0 !== kC ? kC : 1e3,
            maxBackoffMs: null !== (pC = null === (nC = CC.retry) || void 0 === nC ? void 0 : nC.maxBackoffMs) && void 0 !== pC ? pC : 3e4,
            backoffMultiplier: null !== (MC = null === (NC = CC.retry) || void 0 === NC ? void 0 : NC.backoffMultiplier) && void 0 !== MC ? MC : 2
          },
          getNow: this.getNow,
          getRandom: null !== (iC = CC.getRandom) && void 0 !== iC ? iC : Math.random,
          onRetry: (CC, FC) => {
            this.logDebug(`Retrying failed request after ${CC}ms. Attempt ${FC}.`)
          }
        }), this.customPromiseBuffer = sc({
          size: null !== (tC = CC.bufferSize) && void 0 !== tC ? tC : 30,
          concurrency: null !== (JC = CC.concurrency) && void 0 !== JC ? JC : 5
        }), this.defaultPromiseBuffer = {
          add: CC => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(CC);
            const FC = this.deliveryQueue.reserve();
            if (!FC) throw new Error("Task buffer full");
            return this.runBufferedTask(FC, CC)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (CC => {
          CC.persisted && this.deliveryQueue.resume()
        })))
      }
      send(CC) {
        var FC = this;
        return Gw((function*() {
          const zC = FC.promiseBuffer;
          if (zC !== FC.defaultPromiseBuffer || zC.add !== FC.defaultBufferAdd) {
            FC.pendingCustomSends++;
            try {
              yield zC.add((() => FC.deliver(CC)))
            } catch (IC) {
              FC.logError("Permanent delivery failure", {
                error: IC,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              FC.pendingCustomSends--
            }
          } else yield FC.deliver(CC)
        }))()
      }
      runBufferedTask(CC, FC) {
        return Gw((function*() {
          let zC;
          try {
            return yield CC.deliver(Gw((function*() {
              return zC = yield FC(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), zC
          } finally {
            CC.release()
          }
        }))()
      }
      deliver(CC) {
        var FC = this;
        return Gw((function*() {
          const zC = FC.deliveryQueue.reserve();
          if (zC) try {
            const IC = yield FC.prepareRequest(CC), wC = yield zC.deliver(((CC, zC) => FC.performAttempt(IC, CC, zC)));
            "terminal" === wC.kind && FC.logError("retries-exhausted" === wC.reason ? "Delivery retries exhausted" : "Permanent delivery failure", nF(nF({}, wC.failure), {}, {
              reason: wC.reason,
              attempts: wC.attempts,
              elapsedTimeMs: wC.elapsedTimeMs
            }))
          } catch (IC) {
            FC.logError("Permanent delivery failure", {
              error: IC,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            zC.release()
          } else FC.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var CC;
        return [this.options.url].concat(null !== (CC = this.config.ignoreUrls) && void 0 !== CC ? CC : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(CC) {
        var FC = this;
        return Gw((function*() {
          var zC, IC;
          const wC = Qc(CC),
            cC = null === (zC = wC.meta.session) || void 0 === zC ? void 0 : zC.id,
            gC = JSON.stringify(wC),
            yC = null !== (IC = FC.options.requestOptions) && void 0 !== IC ? IC : {},
            {
              headers: kC = {}
            } = yC,
            GC = ec(yC, jc),
            {
              keepalive: vC,
              signal: pC
            } = GC,
            nC = ec(GC, Kc),
            MC = {};
          for (const [CC, FC] of Object.entries(kC)) MC[CC] = "function" === typeof FC ? yield FC(): FC;
          let NC = gC,
            iC = Fg(gC);
          const tC = {};
          return FC.compressionEnabled && (NC = yield FC.compress(gC), iC = NC.size, tC["Content-Encoding"] = "gzip"), {
            bodySize: iC,
            sessionId: cC,
            requestInit: nF({
              method: "POST",
              headers: nF(nF(nF(nF(nF({
                "Content-Type": "application/json"
              }, tC), MC), FC.options.apiKey ? {
                "x-api-key": FC.options.apiKey
              } : {}), cC ? {
                "x-faro-session-id": cC
              } : {}), {}, {
                "Idempotency-Key": SF(20)
              }),
              body: NC
            }, nC)
          }
        }))()
      }
      performAttempt(CC, FC, zC) {
        var IC = this;
        return Gw((function*() {
          var wC;
          const cC = null === (wC = IC.options.requestOptions) || void 0 === wC ? void 0 : wC.signal;
          if (null === cC || void 0 === cC ? void 0 : cC.aborted) return {
            kind: "terminal",
            failure: {
              error: cC.reason
            },
            attemptsMade: 0
          };
          let gC = 0;
          try {
            var yC;
            const wC = yield IC.fetchWithKeepaliveFallback(CC.requestInit, CC.bodySize, !!zC || (null === (yC = IC.options.requestOptions) || void 0 === yC ? void 0 : yC.keepalive), FC, (() => gC++));
            if (IC.handleResponse(wC, CC.sessionId), wC.status >= 200 && wC.status < 300) return {
              kind: "success",
              attemptsMade: gC
            };
            const cC = {
              status: wC.status
            };
            return !Yc.has(wC.status) || zC ? {
              kind: "terminal",
              failure: cC,
              attemptsMade: gC
            } : {
              kind: "retry",
              failure: cC,
              attemptsMade: gC,
              retryAfterMs: rc.has(wC.status) ? IC.getRetryAfterDelayMs(wC) : void 0
            }
          } catch (kC) {
            const CC = {
              error: kC
            };
            return (null === cC || void 0 === cC ? void 0 : cC.aborted) || !IC.isFetchNetworkError(kC) || zC ? {
              kind: "terminal",
              failure: CC,
              attemptsMade: gC
            } : {
              kind: "retry",
              failure: CC,
              attemptsMade: gC
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(CC, FC, zC, IC, wC) {
        var cC = this;
        return Gw((function*() {
          const gC = cC.getNow(),
            yC = cC.reserveKeepalive(FC, zC);
          try {
            return yield cC.fetchWithTimeout(nF(nF({}, CC), {}, {
              keepalive: yC.keepalive
            }), cC.requestTimeoutMs, wC)
          } catch (GC) {
            var kC;
            if (yC.keepalive && IC > 1 && cC.isFetchNetworkError(GC) && !(GC instanceof Cg) && !(null === (kC = cC.options.requestOptions) || void 0 === kC || null === (kC = kC.signal) || void 0 === kC ? void 0 : kC.aborted)) {
              cC.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const FC = cC.requestTimeoutMs - (cC.getNow() - gC);
              return cC.fetchWithTimeout(nF(nF({}, CC), {}, {
                keepalive: !1
              }), FC, wC)
            }
            throw GC
          } finally {
            yC.release()
          }
        }))()
      }
      fetchWithTimeout(CC, FC, zC) {
        var IC = this;
        return Gw((function*() {
          var wC;
          const cC = null === (wC = IC.options.requestOptions) || void 0 === wC ? void 0 : wC.signal;
          if (IC.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return zC(), fetch(IC.options.url, nF(nF({}, CC), {}, {
            signal: cC
          }));
          if (FC <= 0) throw new Cg("Request timed out");
          const gC = new AbortController,
            yC = () => gC.abort(null === cC || void 0 === cC ? void 0 : cC.reason);
          null === cC || void 0 === cC || cC.addEventListener("abort", yC, {
            once: !0
          });
          let kC = !1;
          const GC = setTimeout((() => {
            kC = !0, gC.abort()
          }), FC);
          try {
            return zC(), yield fetch(IC.options.url, nF(nF({}, CC), {}, {
              signal: gC.signal
            }))
          } catch (vC) {
            if (kC && !(null === cC || void 0 === cC ? void 0 : cC.aborted)) throw new Cg("Request timed out");
            throw vC
          } finally {
            clearTimeout(GC), null === cC || void 0 === cC || cC.removeEventListener("abort", yC)
          }
        }))()
      }
      getRetryAfterDelayMs(CC) {
        const FC = CC.headers.get("Retry-After");
        if (!FC) return;
        if (/^\d+$/.test(FC)) {
          const CC = 1e3 * Number(FC);
          return Number.isFinite(CC) ? CC : Number.POSITIVE_INFINITY
        }
        const zC = this.getNow(),
          IC = mc(FC, zC);
        return null == IC ? void 0 : Math.max(0, IC - zC)
      }
      reserveKeepalive(CC, FC) {
        if (!1 === FC || CC > 6e4 || Ac + CC > 6e4 || oc >= 9) return {
          keepalive: !1,
          release: jF
        };
        Ac += CC, oc++;
        let zC = !1;
        return {
          keepalive: !0,
          release: () => {
            zC || (zC = !0, Ac -= CC, oc--)
          }
        }
      }
      handleResponse(CC, FC) {
        202 === CC.status && "invalid" === CC.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), FC), CC.text().catch(jF)
      }
      isFetchNetworkError(CC) {
        return CC instanceof TypeError || CC instanceof Cg || CC instanceof DOMException && "AbortError" === CC.name
      }
      compress(CC) {
        return Gw((function*() {
          const FC = [],
            zC = new ReadableStream({
              start(FC) {
                FC.enqueue((new TextEncoder).encode(CC)), FC.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: CC,
              value: IC
            } = yield zC.read();
            if (CC) return new Blob(FC);
            FC.push(IC)
          }
        }))()
      }
      extendFaroSession(CC, FC, zC) {
        var IC, wC;
        const cC = CC.sessionTracking;
        if (!(null === cC || void 0 === cC ? void 0 : cC.enabled)) return void FC("Session expired.");
        const {
          fetchUserSession: gC,
          storeUserSession: yC
        } = sF(cC), kC = null === (IC = this.metas.value.session) || void 0 === IC ? void 0 : IC.id, GC = null === (wC = gC()) || void 0 === wC ? void 0 : wC.sessionId;
        zC && zC === kC && zC === GC ? (EF({
          fetchUserSession: gC,
          storeUserSession: yC
        })({
          forceSessionExtend: !0
        }), FC("Session expired; created new session.")) : FC("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Ig = () => {
      const CC = window.k6;
      return {
        k6: nF({
          isK6Browser: !0
        }, (null === CC || void 0 === CC ? void 0 : CC.testRunId) && {
          testRunId: null === CC || void 0 === CC ? void 0 : CC.testRunId
        })
      }
    };
    let wg, cg;

    function gg() {
      let {
        generatePageId: CC,
        initialPageMeta: FC
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const zC = location.href;
        return xC(CC) && wg !== zC && (wg = zC, cg = CC(location)), {
          page: nF(nF({
            url: zC
          }, cg ? {
            id: cg
          } : {}), FC)
        }
      }
    }

    function yg() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wz,
        FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const zC = YF;
      return FC > 0 && (zC.error = FC >= 1 ? function() {
        for (var FC = arguments.length, IC = new Array(FC), wC = 0; wC < FC; wC++) IC[wC] = arguments[wC];
        CC.error(`${zC.prefix}\n`, ...IC)
      } : jF, zC.warn = FC >= 2 ? function() {
        for (var FC = arguments.length, IC = new Array(FC), wC = 0; wC < FC; wC++) IC[wC] = arguments[wC];
        CC.warn(`${zC.prefix}\n`, ...IC)
      } : jF, zC.info = FC >= 3 ? function() {
        for (var FC = arguments.length, IC = new Array(FC), wC = 0; wC < FC; wC++) IC[wC] = arguments[wC];
        CC.info(`${zC.prefix}\n`, ...IC)
      } : jF, zC.debug = FC >= 4 ? function() {
        for (var FC = arguments.length, IC = new Array(FC), wC = 0; wC < FC; wC++) IC[wC] = arguments[wC];
        CC.debug(`${zC.prefix}\n`, ...IC)
      } : jF), zC
    }
    const kg = "faro",
      Gg = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      vg = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function pg(CC) {
      var FC, zC, wC, cC, gC, yC;
      const kC = [],
        vC = yg(CC.unpatchedConsole, CC.internalLoggerLevel);
      CC.transports ? ((CC.url || CC.apiKey) && vC.error('if "transports" is defined, "url" and "apiKey" should not be defined'), kC.push(...CC.transports)) : CC.url ? kC.push(new zg({
        url: CC.url,
        apiKey: CC.apiKey,
        requestCompression: CC.requestCompression
      })) : vC.error('either "url" or "transports" must be defined');
      const {
        dedupe: pC = !0,
        eventDomain: nC = IC,
        globalObjectKey: MC = kg,
        instrumentations: NC = Uc(),
        internalLoggerLevel: iC = rF,
        isolate: tC = !1,
        logArgsSerializer: JC = hz,
        metas: fC = Mg(CC),
        paused: UC = !1,
        preventGlobalExposure: SC = !1,
        unpatchedConsole: PC = wz,
        url: WC,
        experimental: VC
      } = CC, aC = ec(CC, vg), HC = null !== (FC = null === VC || void 0 === VC ? void 0 : VC.trackNavigation) && void 0 !== FC && FC, RC = {
        dataAttributeName: iw(null !== (zC = null === (wC = CC.userActionsInstrumentation) || void 0 === wC ? void 0 : wC.dataAttributeName) && void 0 !== zC ? zC : nw),
        excludeItem: null === (cC = CC.userActionsInstrumentation) || void 0 === cC ? void 0 : cC.excludeItem,
        initialActivityTimeout: Jw(null === (gC = CC.userActionsInstrumentation) || void 0 === gC ? void 0 : gC.initialActivityTimeout, 100, (CC => vC.warn(CC)))
      };
      return nF(nF({}, aC), {}, {
        batching: nF(nF({}, Gg), CC.batching),
        dedupe: pC,
        globalObjectKey: MC,
        instrumentations: ng(NC, CC),
        internalLoggerLevel: iC,
        isolate: tC,
        logArgsSerializer: JC,
        metas: fC,
        parseStacktrace: Sz,
        paused: UC,
        preventGlobalExposure: SC,
        transports: kC,
        unpatchedConsole: PC,
        eventDomain: nC,
        ignoreUrls: [...null !== (yC = CC.ignoreUrls) && void 0 !== yC ? yC : [], ...WC ? [WC] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: nF(nF(nF({}, GC), CC.sessionTracking), Ng({
          trackGeolocation: CC.trackGeolocation,
          sessionTracking: CC.sessionTracking
        })),
        userActionsInstrumentation: RC,
        experimental: {
          trackNavigation: HC
        }
      })
    }

    function ng(CC, FC) {
      let {
        experimental: zC
      } = FC;
      var IC;
      const wC = null !== (IC = null === zC || void 0 === zC ? void 0 : zC.trackNavigation) && void 0 !== IC && IC;
      return CC.filter((CC => !("@grafana/faro-web-sdk:instrumentation-navigation" === CC.name && !wC)))
    }

    function Mg(CC) {
      var FC, zC, IC;
      const {
        page: wC,
        generatePageId: cC
      } = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.pageTracking) && void 0 !== FC ? FC : {}, gC = [ac, Hc, gg({
        generatePageId: cC,
        initialPageMeta: wC
      }), ...null !== (zC = CC.metas) && void 0 !== zC ? zC : [], Oc];
      return bC(null === (IC = window) || void 0 === IC ? void 0 : IC.k6) ? [...gC, Ig] : gC
    }

    function Ng(CC) {
      let {
        trackGeolocation: FC,
        sessionTracking: zC
      } = CC;
      var IC;
      const wC = {};
      return RC(FC) && (wC.geoLocationTrackingEnabled = FC), jC(wC) ? {} : {
        session: nF(nF({}, null !== (IC = null === zC || void 0 === zC ? void 0 : zC.session) && void 0 !== IC ? IC : {}), {}, {
          overrides: wC
        })
      }
    }
    const ig = new WeakSet;

    function tg(CC) {
      return ig.add(CC), CC
    }

    function Jg(CC, FC) {
      if (CC.capture) return tg(CC.capture(FC));
      const zC = tg(CC.value);
      return null === FC || void 0 === FC || FC(), zC
    }

    function fg(CC, FC, zC) {
      let IC, wC = [],
        cC = [],
        gC = [],
        yC = 0,
        kC = 0;
      const GC = () => wC.reduce(((CC, FC) => Object.assign(CC, xC(FC) ? FC() : FC)), {}),
        vC = () => {
          if (cC.length) {
            const CC = GC();
            cC.forEach((FC => FC(CC)))
          }
        };
      return {
        add: function() {
          for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
          FC.debug("Adding metas\n", zC), wC.push(...zC), vC()
        },
        remove: function() {
          for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
          FC.debug("Removing metas\n", zC), wC = wC.filter((CC => !zC.includes(CC))), vC()
        },
        addListener: CC => {
          FC.debug("Adding metas listener\n", CC), cC.push(CC)
        },
        removeListener: CC => {
          FC.debug("Removing metas listener\n", CC), cC = cC.filter((FC => FC !== CC))
        },
        capture: CC => {
          var FC;
          const zC = void 0 !== IC,
            wC = null !== (FC = IC) && void 0 !== FC ? FC : gC;
          zC || (IC = wC, yC = 0, kC = wC.length);
          try {
            for (; yC < kC;) {
              const CC = wC[yC++];
              null === CC || void 0 === CC || CC()
            }
            const FC = tg(GC());
            return null === CC || void 0 === CC || CC(), FC
          } finally {
            zC || (IC = void 0)
          }
        },
        addCaptureListener: CC => {
          gC.push(CC)
        },
        removeCaptureListener: CC => {
          gC = gC.filter((FC => FC !== CC))
        },
        get value() {
          return GC()
        }
      }
    }

    function Ug(CC) {
      const FC = `__faroBundleId_${CC}`,
        zC = null === vC || void 0 === vC ? void 0 : vC[FC];
      if ("string" === typeof zC && "" !== zC) return zC;
      const IC = "undefined" !== typeof window ? window[FC] : void 0;
      return "string" === typeof IC && "" !== IC ? IC : void 0
    }

    function Sg(CC) {
      return null === vC || void 0 === vC ? void 0 : vC[`__faroGitHash_${CC}`]
    }

    function Pg(CC) {
      var FC, zC;
      const IC = CC.config.app.name,
        wC = IC ? Sg(IC) : void 0,
        cC = {
          sdk: {
            version: yz,
            name: "faro"
          },
          app: Iz({
            bundleId: IC && Ug(IC)
          }, void 0 !== wC ? {
            gitHash: wC
          } : {})
        },
        gC = null === (FC = CC.config.sessionTracking) || void 0 === FC ? void 0 : FC.session;
      gC && CC.api.setSession(gC), CC.config.app && (cC.app = Iz(Iz({}, CC.config.app), cC.app)), CC.config.user && (cC.user = CC.config.user), CC.config.view && (cC.view = CC.config.view), CC.metas.add(cC, ...null !== (zC = CC.config.metas) && void 0 !== zC ? zC : [])
    }
    var Wg = class {
      constructor(CC, FC) {
        var zC, IC;
        this.signalBuffer = [], this.itemLimit = null !== (zC = null === FC || void 0 === FC ? void 0 : FC.itemLimit) && void 0 !== zC ? zC : 50, this.sendTimeout = null !== (IC = null === FC || void 0 === FC ? void 0 : FC.sendTimeout) && void 0 !== IC ? IC : 250, this.paused = (null === FC || void 0 === FC ? void 0 : FC.paused) || !1, this.sendFn = CC, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(CC) {
        this.paused || (this.signalBuffer.push(CC), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(CC) {
        const FC = new Map;
        return CC.forEach((CC => {
          const zC = JSON.stringify(CC.meta);
          let IC = FC.get(zC);
          IC = void 0 === IC ? [CC] : [...IC, CC], FC.set(zC, IC)
        })), Array.from(FC.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const CC = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(CC).forEach(this.sendFn)
        } catch (FC) {
          throw this.signalBuffer = [...CC, ...this.signalBuffer], this.trimBufferToLimit(), FC
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Vg(CC, FC, zC, IC) {
      var wC;
      FC.debug("Initializing transports");
      const cC = [];
      let gC = [];
      const yC = CC => {
          let FC = CC;
          for (const IC of gC) {
            const CC = FC.map(IC).filter(Boolean);
            if (0 === CC.length) return [];
            FC = ag(CC, zC)
          }
          return FC
        },
        kC = CC => {
          var IC;
          if ((null === (IC = zC.batching) || void 0 === IC ? void 0 : IC.enabled) && cC.every((CC => CC.isBatched()))) return;
          const [wC] = yC([CC]);
          if (void 0 !== wC)
            for (const yC of cC) {
              var gC;
              FC.debug(`Transporting item using ${yC.name}\n`, wC), yC.isBatched() ? (null === (gC = zC.batching) || void 0 === gC ? void 0 : gC.enabled) || yC.send([wC]) : yC.send(wC)
            }
        };
      let GC;
      (null === (wC = zC.batching) || void 0 === wC ? void 0 : wC.enabled) && (GC = new Wg((CC => {
        const zC = yC(CC);
        if (0 !== zC.length)
          for (const IC of cC) FC.debug(`Transporting item using ${IC.name}\n`, zC), IC.isBatched() && IC.send(zC)
      }), {
        sendTimeout: zC.batching.sendTimeout,
        itemLimit: zC.batching.itemLimit,
        paused: zC.paused
      }));
      return {
        add: function() {
          FC.debug("Adding transports");
          for (var wC = arguments.length, gC = new Array(wC), yC = 0; yC < wC; yC++) gC[yC] = arguments[yC];
          gC.forEach((wC => {
            FC.debug(`Adding "${wC.name}" transport`), cC.some((CC => CC === wC)) ? FC.warn(`Transport ${wC.name} is already added`) : (wC.unpatchedConsole = CC, wC.internalLogger = FC, wC.config = zC, wC.metas = IC, cC.push(wC))
          }))
        },
        addBeforeSendHooks: function() {
          FC.debug("Adding beforeSendHooks\n", gC);
          for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
          zC.forEach((CC => {
            CC && gC.push(CC)
          }))
        },
        getBeforeSendHooks: () => [...gC],
        execute: CC => {
          var FC;
          if (!zC.paused && lF(IC).shouldCapture()) {
            if (yC = CC.meta, !ig.has(yC)) {
              var wC, cC, gC;
              const FC = null === (wC = IC.value.session) || void 0 === wC ? void 0 : wC.id,
                yC = Jg(IC);
              if (zC.paused) return;
              const kC = Iz({}, CC.meta);
              (null === (cC = kC.session) || void 0 === cC ? void 0 : cC.id) === FC && (null === (gC = yC.session) || void 0 === gC ? void 0 : gC.id) !== FC && (void 0 === yC.session ? delete kC.session : kC.session = yC.session), CC = Iz(Iz({}, CC), {}, {
                meta: tg(kC)
              })
            }
            var yC;
            (null === (FC = zC.batching) || void 0 === FC ? void 0 : FC.enabled) && (null === GC || void 0 === GC || GC.addItem(CC)), kC(CC)
          }
        },
        isPaused: () => zC.paused,
        pause: () => {
          FC.debug("Pausing transports"), null === GC || void 0 === GC || GC.pause(), zC.paused = !0
        },
        remove: function() {
          FC.debug("Removing transports");
          for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
          zC.forEach((CC => {
            FC.debug(`Removing "${CC.name}" transport`);
            const zC = cC.indexOf(CC); - 1 !== zC ? cC.splice(zC, 1) : FC.warn(`Transport "${CC.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
          FC.debug("Removing beforeSendHooks"), gC = gC.filter((CC => !zC.includes(CC)))
        },
        get transports() {
          return [...cC]
        },
        unpause: () => {
          FC.debug("Unpausing transports"), null === GC || void 0 === GC || GC.start(), zC.paused = !1
        }
      }
    }

    function ag(CC, FC) {
      if (FC.preserveOriginalError)
        for (const zC of CC) "exception" === zC.type && delete zC.payload.originalError;
      return CC
    }
    let Hg = wz;

    function Rg(CC) {
      var FC;
      return Hg = null !== (FC = CC.unpatchedConsole) && void 0 !== FC ? FC : Hg, Hg
    }
    let Og, bg = YF;

    function xg(CC, FC) {
      return bg = yg(CC, FC.internalLoggerLevel), bg
    }

    function Zg(CC) {
      CC.transports.add(...CC.config.transports), CC.transports.addBeforeSendHooks(CC.config.beforeSend)
    }

    function Eg(CC) {
      let {
        internalLogger: FC,
        config: zC,
        metas: IC,
        transports: wC,
        tracesApi: cC,
        userActionsApi: gC
      } = CC, yC = null;
      return {
        pushEvent: function(CC, kC, GC) {
          let {
            skipDedupe: vC,
            spanContext: pC,
            timestampOverwriteMs: nC,
            customPayloadTransformer: MC = CC => CC
          } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          try {
            if (!lF(IC).shouldCapture()) return;
            const NC = BF(kC),
              iC = MC({
                name: CC,
                domain: null !== GC && void 0 !== GC ? GC : zC.eventDomain,
                attributes: jC(NC) ? void 0 : NC,
                timestamp: nC ? fF(nC) : JF(),
                trace: pC ? {
                  trace_id: pC.traceId,
                  span_id: pC.spanId
                } : cC.getTraceContext()
              }),
              tC = {
                name: iC.name,
                attributes: iC.attributes,
                domain: iC.domain
              };
            if (!vC && zC.dedupe && !WC(yC) && PF(tC, yC)) return void FC.debug("Skipping event push because it is the same as the last one\n", iC);
            const JC = yC,
              fC = Jg(IC);
            if (yC !== JC && !vC && zC.dedupe && PF(tC, yC)) return;
            yC = tC;
            const UC = {
              meta: fC,
              payload: iC,
              type: "event"
            };
            FC.debug("Pushing event\n", UC), Aw(gC.getActiveUserAction(), UC) || wC.execute(UC)
          } catch (NC) {
            FC.error("Error pushing event", NC)
          }
        }
      }
    }

    function Qg(CC) {
      let {
        internalLogger: FC,
        config: zC,
        metas: IC,
        transports: wC,
        tracesApi: cC,
        userActionsApi: gC
      } = CC;
      var yC;
      FC.debug("Initializing exceptions API");
      let kC = null;
      Og = null !== (yC = zC.parseStacktrace) && void 0 !== yC ? yC : Og;
      const GC = CC => {
          FC.debug("Changing stacktrace parser"), Og = null !== CC && void 0 !== CC ? CC : Og
        },
        {
          ignoreErrors: vC = [],
          preserveOriginalError: pC
        } = zC;
      return GC(zC.parseStacktrace), {
        changeStacktraceParser: GC,
        getStacktraceParser: () => Og,
        pushError: function(CC) {
          let {
            skipDedupe: yC,
            stackFrames: GC,
            type: nC,
            context: MC,
            spanContext: NC,
            timestampOverwriteMs: iC,
            originalError: tC,
            fingerprint: JC,
            fatal: fC
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (!ug(vC, null !== tC && void 0 !== tC ? tC : CC)) try {
            var UC, SC;
            if (!lF(IC).shouldCapture()) return;
            const vC = BF(Iz(Iz({}, Dg(null !== tC && void 0 !== tC ? tC : CC)), null !== MC && void 0 !== MC ? MC : {})),
              PC = Iz(Iz(Iz(Iz({
                type: nC || CC.name || "Error",
                value: CC.message,
                timestamp: iC ? fF(iC) : JF(),
                trace: NC ? {
                  trace_id: NC.traceId,
                  span_id: NC.spanId
                } : cC.getTraceContext()
              }, jC(vC) ? {} : {
                context: vC
              }), pC ? {
                originalError: tC
              } : {}), JC ? {
                fingerprint: JC
              } : {}), void 0 !== fC ? {
                fatal: fC
              } : {});
            GC = null !== (UC = GC) && void 0 !== UC ? UC : CC.stack ? null === Og || void 0 === Og ? void 0 : Og(CC).frames : void 0, (null === GC || void 0 === GC ? void 0 : GC.length) && (PC.stacktrace = {
              frames: GC
            });
            const VC = {
              type: PC.type,
              value: PC.value,
              stacktrace: PC.stacktrace,
              context: PC.context,
              fingerprint: PC.fingerprint,
              fatal: null !== (SC = PC.fatal) && void 0 !== SC && SC
            };
            if (!yC && zC.dedupe && !WC(kC) && PF(VC, kC)) return void FC.debug("Skipping error push because it is the same as the last one\n", PC);
            const aC = kC,
              HC = Jg(IC);
            if (kC !== aC && !yC && zC.dedupe && PF(VC, kC)) return;
            kC = VC;
            const RC = {
              meta: HC,
              payload: PC,
              type: "exception"
            };
            FC.debug("Pushing exception\n", RC), Aw(gC.getActiveUserAction(), RC) || wC.execute(RC)
          } catch (PC) {
            FC.error("Error pushing event", PC)
          }
        }
      }
    }

    function Dg(CC) {
      let FC = CC.cause;
      return hC(FC) ? FC = CC.cause.toString() : null !== FC && (bC(CC.cause) || ZC(CC.cause)) ? FC = TF(CC.cause) : null != FC && (FC = CC.cause.toString()), null == FC ? {} : {
        cause: FC
      }
    }

    function ug(CC, FC) {
      const {
        message: zC,
        name: IC,
        stack: wC
      } = FC;
      return cC = zC + " " + IC + " " + wC, CC.some((CC => VC(CC) ? cC.includes(CC) : !!cC.match(CC)));
      var cC
    }

    function qg(CC) {
      let {
        internalLogger: FC,
        config: zC,
        metas: IC,
        transports: wC,
        tracesApi: cC,
        userActionsApi: gC
      } = CC;
      var yC;
      FC.debug("Initializing logs API");
      let kC = null;
      const GC = null !== (yC = zC.logArgsSerializer) && void 0 !== yC ? yC : hz;
      return {
        pushLog: function(CC) {
          let {
            context: yC,
            level: vC,
            skipDedupe: pC,
            spanContext: nC,
            timestampOverwriteMs: MC
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          try {
            if (!lF(IC).shouldCapture()) return;
            const NC = BF(yC),
              iC = {
                message: GC(CC),
                level: null !== vC && void 0 !== vC ? vC : "log",
                context: jC(NC) ? void 0 : NC,
                timestamp: MC ? fF(MC) : JF(),
                trace: nC ? {
                  trace_id: nC.traceId,
                  span_id: nC.spanId
                } : cC.getTraceContext()
              },
              tC = {
                message: iC.message,
                level: iC.level,
                context: iC.context
              };
            if (!pC && zC.dedupe && !WC(kC) && PF(tC, kC)) return void FC.debug("Skipping log push because it is the same as the last one\n", iC);
            const JC = kC,
              fC = Jg(IC);
            if (kC !== JC && !pC && zC.dedupe && PF(tC, kC)) return;
            kC = tC;
            const UC = {
              type: "log",
              payload: iC,
              meta: fC
            };
            FC.debug("Pushing log\n", UC), Aw(gC.getActiveUserAction(), UC) || wC.execute(UC)
          } catch (NC) {
            FC.error("Error pushing log\n", NC)
          }
        }
      }
    }

    function dg(CC) {
      let {
        internalLogger: FC,
        config: zC,
        metas: IC,
        transports: wC,
        tracesApi: cC,
        userActionsApi: gC
      } = CC;
      FC.debug("Initializing measurements API");
      let yC = null;
      return {
        pushMeasurement: function(CC) {
          let {
            skipDedupe: kC,
            context: GC,
            spanContext: vC,
            timestampOverwriteMs: pC
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          try {
            if (!lF(IC).shouldCapture()) return;
            const nC = BF(GC),
              MC = Iz(Iz({}, CC), {}, {
                trace: vC ? {
                  trace_id: vC.traceId,
                  span_id: vC.spanId
                } : cC.getTraceContext(),
                timestamp: pC ? fF(pC) : JF(),
                context: jC(nC) ? void 0 : nC
              }),
              NC = {
                type: MC.type,
                values: MC.values,
                context: MC.context
              };
            if (!kC && zC.dedupe && !WC(yC) && PF(NC, yC)) return void FC.debug("Skipping measurement push because it is the same as the last one\n", MC);
            const iC = yC,
              tC = Jg(IC);
            if (yC !== iC && !kC && zC.dedupe && PF(NC, yC)) return;
            yC = NC;
            const JC = {
              type: "measurement",
              payload: MC,
              meta: tC
            };
            FC.debug("Pushing measurement\n", JC), Aw(gC.getActiveUserAction(), JC) || wC.execute(JC)
          } catch (nC) {
            FC.error("Error pushing measurement\n", nC)
          }
        }
      }
    }

    function hg(CC) {
      let FC, zC, IC, wC, {
        internalLogger: cC,
        metas: gC
      } = CC;
      cC.debug("Initializing meta API");
      const yC = CC => {
          zC && gC.remove(zC), zC = {
            user: CC
          }, gC.add(zC)
        },
        kC = (CC, zC) => {
          var IC;
          const wC = null === zC || void 0 === zC ? void 0 : zC.overrides,
            cC = wC ? {
              overrides: Iz(Iz({}, null === FC || void 0 === FC || null === (IC = FC.session) || void 0 === IC ? void 0 : IC.overrides), wC)
            } : {};
          FC && gC.remove(FC), FC = {
            session: Iz(Iz({}, jC(CC) ? void 0 : CC), cC)
          }, gC.add(FC)
        },
        GC = (CC, FC) => {
          lF(gC).notifySessionUpdate({
            type: "replace",
            session: CC,
            overrides: null === FC || void 0 === FC ? void 0 : FC.overrides
          }), kC(CC, FC)
        },
        vC = () => gC.value.session,
        pC = () => gC.value.page;
      return {
        setUser: yC,
        resetUser: yC,
        setSession: GC,
        resetSession: GC,
        getSession: vC,
        setView: (CC, FC) => {
          var zC;
          if ((null === FC || void 0 === FC ? void 0 : FC.overrides) && (lF(gC).notifySessionUpdate({
              type: "overrides",
              overrides: FC.overrides
            }), kC(vC(), {
              overrides: FC.overrides
            })), (null === IC || void 0 === IC || null === (zC = IC.view) || void 0 === zC ? void 0 : zC.name) === (null === CC || void 0 === CC ? void 0 : CC.name)) return;
          const wC = IC;
          IC = {
            view: CC
          }, gC.add(IC), wC && gC.remove(wC)
        },
        getView: () => gC.value.view,
        setPage: CC => {
          var FC;
          const zC = VC(CC) ? Iz(Iz({}, null !== (FC = null === wC || void 0 === wC ? void 0 : wC.page) && void 0 !== FC ? FC : pC()), {}, {
            id: CC
          }) : CC;
          wC && gC.remove(wC), wC = {
            page: zC
          }, gC.add(wC)
        },
        getPage: pC
      }
    }

    function Tg(CC, FC, zC, IC, wC) {
      let cC;
      FC.debug("Initializing traces API");
      return {
        getOTEL: () => cC,
        getTraceContext: () => {
          const CC = null === cC || void 0 === cC ? void 0 : cC.trace.getSpanContext(cC.context.active());
          return CC ? {
            trace_id: CC.traceId,
            span_id: CC.spanId
          } : void 0
        },
        initOTEL: (CC, zC) => {
          FC.debug("Initializing OpenTelemetry"), cC = {
            trace: CC,
            context: zC
          }
        },
        isOTELInitialized: () => !!cC,
        pushTraces: CC => {
          try {
            if (!lF(IC).shouldCapture()) return;
            const zC = {
              type: "trace",
              payload: CC,
              meta: Jg(IC)
            };
            FC.debug("Pushing trace\n", zC), wC.execute(zC)
          } catch (zC) {
            FC.error("Error pushing trace\n", zC)
          }
        }
      }
    }

    function Bg(CC, FC, zC, IC, wC) {
      FC.debug("Initializing API");
      let cC = null;
      const gC = rw({
          transports: wC,
          config: zC,
          internalLogger: FC,
          pushEvent: (CC, zC, IC, wC) => {
            cC ? cC(CC, zC, IC, wC) : FC.warn("pushEventImpl is not initialized. Event dropped:", {
              name: CC,
              attributes: zC,
              domain: IC,
              options: wC
            })
          }
        }),
        yC = Tg(0, FC, 0, IC, wC),
        kC = {
          unpatchedConsole: CC,
          internalLogger: FC,
          userActionsApi: gC,
          config: zC,
          metas: IC,
          transports: wC,
          tracesApi: yC
        },
        GC = Eg(kC);
      return cC = GC.pushEvent, Iz(Iz(Iz(Iz(Iz(Iz(Iz({}, yC), Qg(kC)), hg(kC)), qg(kC)), dg(kC)), GC), gC)
    }

    function Xg(CC, FC, zC, IC, wC, cC) {
      FC.debug("Initializing instrumentations");
      const gC = [];
      return {
        add: function() {
          FC.debug("Adding instrumentations");
          for (var yC = arguments.length, kC = new Array(yC), GC = 0; GC < yC; GC++) kC[GC] = arguments[GC];
          kC.forEach((yC => {
            FC.debug(`Adding "${yC.name}" instrumentation`), gC.some((CC => CC.name === yC.name)) ? FC.warn(`Instrumentation ${yC.name} is already added`) : (yC.unpatchedConsole = CC, yC.internalLogger = FC, yC.config = zC, yC.metas = IC, yC.transports = wC, yC.api = cC, gC.push(yC), yC.initialize())
          }))
        },
        get instrumentations() {
          return [...gC]
        },
        remove: function() {
          FC.debug("Removing instrumentations");
          for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
          zC.forEach((CC => {
            var zC, IC;
            FC.debug(`Removing "${CC.name}" instrumentation`);
            const wC = gC.reduce(((FC, zC, IC) => null === FC && zC.name === CC.name ? IC : null), null);
            null !== wC ? (null === (zC = (IC = gC[wC]).destroy) || void 0 === zC || zC.call(IC), gC.splice(wC, 1)) : FC.warn(`Instrumentation "${CC.name}" is not added`)
          }))
        }
      }
    }

    function mg(CC) {
      CC.instrumentations.add(...CC.config.instrumentations)
    }

    function Lg(CC) {
      const FC = Rg(CC),
        zC = xg(FC, CC);
      if (iC() && !CC.isolate) return void zC.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      zC.debug("Initializing");
      const IC = fg(0, zC),
        wC = Vg(FC, zC, CC, IC),
        cC = Bg(FC, zC, CC, IC, wC),
        gC = JC(FC, zC, CC, IC, wC, cC, Xg(FC, zC, CC, IC, wC, cC));
      return Pg(gC), Zg(gC), mg(gC), gC
    }

    function lg(CC) {
      const FC = pg(CC);
      if (FC) return Lg(FC)
    }
  },
  11476: function(CC, FC, zC) {
    var IC;
    ! function(wC, cC) {
      var gC = "function",
        yC = "undefined",
        kC = "object",
        GC = "string",
        vC = "major",
        pC = "model",
        nC = "name",
        MC = "type",
        NC = "vendor",
        iC = "version",
        tC = "architecture",
        JC = "console",
        fC = "mobile",
        UC = "tablet",
        SC = "smarttv",
        PC = "wearable",
        WC = "embedded",
        VC = "Amazon",
        aC = "Apple",
        HC = "ASUS",
        RC = "BlackBerry",
        OC = "Browser",
        bC = "Chrome",
        xC = "Firefox",
        ZC = "Google",
        EC = "Honor",
        QC = "Huawei",
        DC = "LG",
        uC = "Microsoft",
        qC = "Motorola",
        dC = "Nvidia",
        hC = "OnePlus",
        TC = "Opera",
        BC = "OPPO",
        XC = "Samsung",
        mC = "Sharp",
        LC = "Sony",
        lC = "Xiaomi",
        eC = "Zebra",
        sC = "Facebook",
        jC = "Chromium OS",
        KC = "Mac OS",
        YC = " Browser",
        rC = function(CC, FC) {
          var zC = {};
          for (var IC in CC) FC[IC] && FC[IC].length % 2 === 0 ? zC[IC] = FC[IC].concat(CC[IC]) : zC[IC] = CC[IC];
          return zC
        },
        AC = function(CC) {
          for (var FC = {}, zC = 0; zC < CC.length; zC++) FC[CC[zC].toUpperCase()] = CC[zC];
          return FC
        },
        oC = function(CC, FC) {
          return typeof CC === GC && -1 !== CF(FC).indexOf(CF(CC))
        },
        CF = function(CC) {
          return CC.toLowerCase()
        },
        FF = function(CC, FC) {
          if (typeof CC === GC) return CC = CC.replace(/^\s\s*/, ""), typeof FC === yC ? CC : CC.substring(0, 500)
        },
        zF = function(CC, FC) {
          for (var zC, IC, wC, yC, GC, vC, pC = 0; pC < FC.length && !GC;) {
            var nC = FC[pC],
              MC = FC[pC + 1];
            for (zC = IC = 0; zC < nC.length && !GC && nC[zC];)
              if (GC = nC[zC++].exec(CC))
                for (wC = 0; wC < MC.length; wC++) vC = GC[++IC], typeof(yC = MC[wC]) === kC && yC.length > 0 ? 2 === yC.length ? typeof yC[1] == gC ? this[yC[0]] = yC[1].call(this, vC) : this[yC[0]] = yC[1] : 3 === yC.length ? typeof yC[1] !== gC || yC[1].exec && yC[1].test ? this[yC[0]] = vC ? vC.replace(yC[1], yC[2]) : cC : this[yC[0]] = vC ? yC[1].call(this, vC, yC[2]) : cC : 4 === yC.length && (this[yC[0]] = vC ? yC[3].call(this, vC.replace(yC[1], yC[2])) : cC) : this[yC] = vC || cC;
            pC += 2
          }
        },
        IF = function(CC, FC) {
          for (var zC in FC)
            if (typeof FC[zC] === kC && FC[zC].length > 0) {
              for (var IC = 0; IC < FC[zC].length; IC++)
                if (oC(FC[zC][IC], CC)) return "?" === zC ? cC : zC
            } else if (oC(FC[zC], CC)) return "?" === zC ? cC : zC;
          return FC.hasOwnProperty("*") ? FC["*"] : CC
        },
        wF = {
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
        cF = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [iC, [nC, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [iC, [nC, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [nC, iC],
            [/opios[\/ ]+([\w\.]+)/i],
            [iC, [nC, TC + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [iC, [nC, TC + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [iC, [nC, TC]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [iC, [nC, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [iC, [nC, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [nC, iC],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [iC, [nC, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [iC, [nC, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [iC, [nC, "UC" + OC]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [iC, [nC, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [iC, [nC, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [iC, [nC, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [iC, [nC, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [iC, [nC, "Smart Lenovo " + OC]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [nC, /(.+)/, "$1 Secure " + OC], iC
            ],
            [/\bfocus\/([\w\.]+)/i],
            [iC, [nC, xC + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [iC, [nC, TC + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [iC, [nC, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [iC, [nC, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [iC, [nC, TC + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [iC, [nC, "MIUI" + YC]],
            [/fxios\/([\w\.-]+)/i],
            [iC, [nC, xC]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [iC, [nC, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [nC, /(.+)/, "$1Browser"], iC
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [nC, /(.+)/, "$1" + YC], iC
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [iC, [nC, XC + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [iC, [nC, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [nC, "Sogou Mobile"], iC
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [nC, iC],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [nC],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [iC, nC],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [nC, sC], iC
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [nC, iC],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [iC, [nC, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [iC, [nC, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [iC, [nC, bC + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [nC, bC + " WebView"], iC
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [iC, [nC, "Android " + OC]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [nC, iC],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [iC, [nC, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [iC, nC],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [nC, [iC, IF, {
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
            [nC, iC],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [nC, "Netscape"], iC
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [nC, iC],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [iC, [nC, xC + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [nC, [iC, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [nC, [iC, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [tC, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [tC, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [tC, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [tC, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [tC, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [tC, /ower/, "", CF]
            ],
            [/ sun4\w[;\)]/i],
            [
              [tC, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [tC, CF]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [pC, [NC, XC],
              [MC, UC]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [pC, [NC, XC],
              [MC, fC]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [pC, [NC, aC],
              [MC, fC]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [pC, [NC, aC],
              [MC, UC]
            ],
            [/(macintosh);/i],
            [pC, [NC, aC]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [pC, [NC, mC],
              [MC, fC]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [pC, [NC, EC],
              [MC, UC]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [pC, [NC, EC],
              [MC, fC]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [pC, [NC, QC],
              [MC, UC]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [pC, [NC, QC],
              [MC, fC]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [pC, /_/g, " "],
              [NC, lC],
              [MC, UC]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [pC, /_/g, " "],
              [NC, lC],
              [MC, fC]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [pC, [NC, BC],
              [MC, fC]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [pC, [NC, IF, {
                OnePlus: ["304", "403", "203"],
                "*": BC
              }],
              [MC, UC]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [pC, [NC, "Vivo"],
              [MC, fC]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [pC, [NC, "Realme"],
              [MC, fC]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [pC, [NC, qC],
              [MC, fC]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [pC, [NC, qC],
              [MC, UC]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [pC, [NC, DC],
              [MC, UC]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [pC, [NC, DC],
              [MC, fC]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [pC, [NC, "Lenovo"],
              [MC, UC]
            ],
            [/(nokia) (t[12][01])/i],
            [NC, pC, [MC, UC]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [pC, /_/g, " "],
              [MC, fC],
              [NC, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [pC, [NC, ZC],
              [MC, UC]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [pC, [NC, ZC],
              [MC, fC]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [pC, [NC, LC],
              [MC, fC]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [pC, "Xperia Tablet"],
              [NC, LC],
              [MC, UC]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [pC, [NC, hC],
              [MC, fC]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [pC, [NC, VC],
              [MC, UC]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [pC, /(.+)/g, "Fire Phone $1"],
              [NC, VC],
              [MC, fC]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [pC, NC, [MC, UC]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [pC, [NC, RC],
              [MC, fC]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [pC, [NC, HC],
              [MC, UC]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [pC, [NC, HC],
              [MC, fC]
            ],
            [/(nexus 9)/i],
            [pC, [NC, "HTC"],
              [MC, UC]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [NC, [pC, /_/g, " "],
              [MC, fC]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [pC, [NC, "TCL"],
              [MC, UC]
            ],
            [/(itel) ((\w+))/i],
            [
              [NC, CF], pC, [MC, IF, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [pC, [NC, "Acer"],
              [MC, UC]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [pC, [NC, "Meizu"],
              [MC, fC]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [pC, [NC, "Ulefone"],
              [MC, fC]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [pC, [NC, "Energizer"],
              [MC, fC]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [pC, [NC, "Cat"],
              [MC, fC]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [pC, [NC, "Smartfren"],
              [MC, fC]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [pC, [NC, "Nothing"],
              [MC, fC]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [pC, [NC, "Archos"],
              [MC, UC]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [pC, [NC, "Archos"],
              [MC, fC]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [NC, pC, [MC, UC]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [NC, pC, [MC, fC]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [NC, pC, [MC, UC]],
            [/(surface duo)/i],
            [pC, [NC, uC],
              [MC, UC]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [pC, [NC, "Fairphone"],
              [MC, fC]
            ],
            [/(u304aa)/i],
            [pC, [NC, "AT&T"],
              [MC, fC]
            ],
            [/\bsie-(\w*)/i],
            [pC, [NC, "Siemens"],
              [MC, fC]
            ],
            [/\b(rct\w+) b/i],
            [pC, [NC, "RCA"],
              [MC, UC]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [pC, [NC, "Dell"],
              [MC, UC]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [pC, [NC, "Verizon"],
              [MC, UC]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [pC, [NC, "Barnes & Noble"],
              [MC, UC]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [pC, [NC, "NuVision"],
              [MC, UC]
            ],
            [/\b(k88) b/i],
            [pC, [NC, "ZTE"],
              [MC, UC]
            ],
            [/\b(nx\d{3}j) b/i],
            [pC, [NC, "ZTE"],
              [MC, fC]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [pC, [NC, "Swiss"],
              [MC, fC]
            ],
            [/\b(zur\d{3}) b/i],
            [pC, [NC, "Swiss"],
              [MC, UC]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [pC, [NC, "Zeki"],
              [MC, UC]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [NC, "Dragon Touch"], pC, [MC, UC]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [pC, [NC, "Insignia"],
              [MC, UC]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [pC, [NC, "NextBook"],
              [MC, UC]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [NC, "Voice"], pC, [MC, fC]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [NC, "LvTel"], pC, [MC, fC]
            ],
            [/\b(ph-1) /i],
            [pC, [NC, "Essential"],
              [MC, fC]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [pC, [NC, "Envizen"],
              [MC, UC]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [pC, [NC, "MachSpeed"],
              [MC, UC]
            ],
            [/\btu_(1491) b/i],
            [pC, [NC, "Rotor"],
              [MC, UC]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [pC, [NC, dC],
              [MC, UC]
            ],
            [/(sprint) (\w+)/i],
            [NC, pC, [MC, fC]],
            [/(kin\.[onetw]{3})/i],
            [
              [pC, /\./g, " "],
              [NC, uC],
              [MC, fC]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [pC, [NC, eC],
              [MC, UC]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [pC, [NC, eC],
              [MC, fC]
            ],
            [/smart-tv.+(samsung)/i],
            [NC, [MC, SC]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [pC, /^/, "SmartTV"],
              [NC, XC],
              [MC, SC]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [NC, DC],
              [MC, SC]
            ],
            [/(apple) ?tv/i],
            [NC, [pC, aC + " TV"],
              [MC, SC]
            ],
            [/crkey/i],
            [
              [pC, bC + "cast"],
              [NC, ZC],
              [MC, SC]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [pC, [NC, VC],
              [MC, SC]
            ],
            [/(shield \w+ tv)/i],
            [pC, [NC, dC],
              [MC, SC]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [pC, [NC, mC],
              [MC, SC]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [pC, [NC, LC],
              [MC, SC]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [pC, [NC, lC],
              [MC, SC]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [NC, pC, [MC, SC]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [NC, FF],
              [pC, FF],
              [MC, SC]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [pC, [MC, SC]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [MC, SC]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [NC, pC, [MC, JC]],
            [/droid.+; (shield)( bui|\))/i],
            [pC, [NC, dC],
              [MC, JC]
            ],
            [/(playstation \w+)/i],
            [pC, [NC, LC],
              [MC, JC]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [pC, [NC, uC],
              [MC, JC]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [pC, [NC, XC],
              [MC, PC]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [NC, pC, [MC, PC]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [pC, [NC, BC],
              [MC, PC]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [pC, [NC, aC],
              [MC, PC]
            ],
            [/(opwwe\d{3})/i],
            [pC, [NC, hC],
              [MC, PC]
            ],
            [/(moto 360)/i],
            [pC, [NC, qC],
              [MC, PC]
            ],
            [/(smartwatch 3)/i],
            [pC, [NC, LC],
              [MC, PC]
            ],
            [/(g watch r)/i],
            [pC, [NC, DC],
              [MC, PC]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [pC, [NC, eC],
              [MC, PC]
            ],
            [/droid.+; (glass) \d/i],
            [pC, [NC, ZC],
              [MC, PC]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [NC, pC, [MC, PC]],
            [/; (quest( \d| pro)?)/i],
            [pC, [NC, sC],
              [MC, PC]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [NC, [MC, WC]],
            [/(aeobc)\b/i],
            [pC, [NC, VC],
              [MC, WC]
            ],
            [/(homepod).+mac os/i],
            [pC, [NC, aC],
              [MC, WC]
            ],
            [/windows iot/i],
            [
              [MC, WC]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [pC, [MC, fC]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [pC, [MC, UC]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [MC, UC]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [MC, fC]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [pC, [NC, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [iC, [nC, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [nC, iC],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [iC, [nC, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [nC, iC],
            [/ladybird\//i],
            [
              [nC, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [iC, nC]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [nC, iC],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [nC, [iC, IF, wF]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [iC, IF, wF],
              [nC, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [iC, /_/g, "."],
              [nC, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [nC, KC],
              [iC, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [iC, nC],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [nC, /(.+)/, "$1 Touch"], iC
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [nC, iC],
            [/\(bb(10);/i],
            [iC, [nC, RC]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [iC, [nC, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [iC, [nC, xC + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [iC, [nC, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [iC, [nC, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [iC, [nC, bC + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [nC, jC], iC
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [nC, iC],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [nC, "Solaris"], iC
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [nC, iC]
          ]
        },
        gF = function(CC, FC) {
          if (typeof CC === kC && (FC = CC, CC = cC), !(this instanceof gF)) return new gF(CC, FC).getResult();
          var zC = typeof wC !== yC && wC.navigator ? wC.navigator : cC,
            IC = CC || (zC && zC.userAgent ? zC.userAgent : ""),
            JC = zC && zC.userAgentData ? zC.userAgentData : cC,
            SC = FC ? rC(cF, FC) : cF,
            PC = zC && zC.userAgent == IC;
          return this.getBrowser = function() {
            var CC, FC = {};
            return FC[nC] = cC, FC[iC] = cC, zF.call(FC, IC, SC.browser), FC[vC] = typeof(CC = FC[iC]) === GC ? CC.replace(/[^\d\.]/g, "").split(".")[0] : cC, PC && zC && zC.brave && typeof zC.brave.isBrave == gC && (FC[nC] = "Brave"), FC
          }, this.getCPU = function() {
            var CC = {};
            return CC[tC] = cC, zF.call(CC, IC, SC.cpu), CC
          }, this.getDevice = function() {
            var CC = {};
            return CC[NC] = cC, CC[pC] = cC, CC[MC] = cC, zF.call(CC, IC, SC.device), PC && !CC[MC] && JC && JC.mobile && (CC[MC] = fC), PC && "Macintosh" == CC[pC] && zC && typeof zC.standalone !== yC && zC.maxTouchPoints && zC.maxTouchPoints > 2 && (CC[pC] = "iPad", CC[MC] = UC), CC
          }, this.AJ = function() {
            var CC = {};
            return CC[nC] = cC, CC[iC] = cC, zF.call(CC, IC, SC.engine), CC
          }, this.getOS = function() {
            var CC = {};
            return CC[nC] = cC, CC[iC] = cC, zF.call(CC, IC, SC.os), PC && !CC[nC] && JC && JC.platform && "Unknown" != JC.platform && (CC[nC] = JC.platform.replace(/chrome os/i, jC).replace(/macos/i, KC)), CC
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.AJ(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return IC
          }, this.setUA = function(CC) {
            return IC = typeof CC === GC && CC.length > 500 ? FF(CC, 500) : CC, this
          }, this.setUA(IC), this
        };
      gF.VERSION = "1.0.41", gF.BROWSER = AC([nC, iC, vC]), gF.CPU = AC([tC]), gF.DEVICE = AC([pC, NC, MC, JC, fC, SC, UC, PC, WC]), gF.ENGINE = gF.OS = AC([nC, iC]), typeof FC !== yC ? (CC.exports && (FC = CC.exports = gF), FC.UAParser = gF) : zC.amdO ? (IC = function() {
        return gF
      }.call(FC, zC, FC, CC)) === cC || (CC.exports = IC) : typeof wC !== yC && (wC.UAParser = gF);
      var yF = typeof wC !== yC && (wC.jQuery || wC.Zepto);
      if (yF && !yF.ua) {
        var kF = new gF;
        yF.ua = kF.getResult(), yF.ua.get = function() {
          return kF.getUA()
        }, yF.ua.set = function(CC) {
          kF.setUA(CC);
          var FC = kF.getResult();
          for (var zC in FC) yF.ua[zC] = FC[zC]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);