export const id = 41;
export const ids = [41];
export const modules = {
  11200: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BaseExtension: () => Da,
      BaseInstrumentation: () => Ea,
      BaseTransport: () => Om,
      CSPInstrumentation: () => Nm,
      ConsoleInstrumentation: () => ra,
      ConsoleTransport: () => ck,
      EVENT_CLICK: () => bE,
      EVENT_NAVIGATION: () => WE,
      EVENT_ROUTE_CHANGE: () => GE,
      EVENT_SESSION_EXTEND: () => PE,
      EVENT_SESSION_RESUME: () => AE,
      EVENT_SESSION_START: () => ME,
      EVENT_VIEW_CHANGED: () => wE,
      ErrorsInstrumentation: () => Ba,
      FetchTransport: () => wk,
      InternalLoggerLevel: () => lE,
      LogLevel: () => ba,
      MAX_SESSION_PERSISTENCE_TIME: () => nD,
      NavigationInstrumentation: () => im,
      Observable: () => ea,
      PerformanceInstrumentation: () => Yc,
      PersistentSessionsManager: () => XE,
      SESSION_EXPIRATION_TIME: () => kD,
      SESSION_INACTIVITY_TIME: () => TD,
      STORAGE_KEY: () => mD,
      SessionInstrumentation: () => ca,
      TransportItemType: () => dm,
      UserActionInstrumentation: () => Pm,
      UserActionState: () => Fm,
      VERSION: () => aa,
      ViewInstrumentation: () => Ra,
      VolatileSessionsManager: () => oE,
      WebVitalsInstrumentation: () => qc,
      allLogLevels: () => wa,
      browserMeta: () => Um,
      buildStackFrame: () => ma,
      captureMetas: () => Xk,
      createInternalLogger: () => Gk,
      createPromiseBuffer: () => Sk,
      createSession: () => gm,
      deepEqual: () => eE,
      defaultEventDomain: () => cD,
      defaultExceptionType: () => Na,
      defaultGlobalObjectKey: () => tk,
      defaultInternalLoggerLevel: () => YE,
      defaultLogLevel: () => Wa,
      faro: () => FD,
      genShortID: () => VE,
      getCurrentTimestamp: () => CE,
      getDataFromSafariExtensions: () => ya,
      getIgnoreUrls: () => UD,
      getInternalFaroFromGlobalObject: () => yD,
      getStackFramesFromError: () => Ca,
      getTransportBody: () => ak,
      getUrlFromResource: () => gD,
      getWebInstrumentations: () => zm,
      globalObject: () => ID,
      initializeFaro: () => dk,
      internalGlobalObjectKey: () => uD,
      isArray: () => HD,
      isBoolean: () => ND,
      isDomError: () => LD,
      isDomException: () => xD,
      isElement: () => zD,
      isElementDefined: () => iD,
      isEmpty: () => YD,
      isError: () => XD,
      isErrorDefined: () => RD,
      isErrorEvent: () => oD,
      isEvent: () => JD,
      isEventDefined: () => BD,
      isFunction: () => KD,
      isInstanceOf: () => bD,
      isInt: () => PD,
      isInternalFaroOnGlobalObject: () => CD,
      isMap: () => lD,
      isMapDefined: () => fD,
      isNull: () => wD,
      isNumber: () => AD,
      isObject: () => tD,
      isPrimitive: () => qD,
      isRegExp: () => QD,
      isString: () => MD,
      isSymbol: () => GD,
      isSyntheticEvent: () => hD,
      isThenable: () => rD,
      isToString: () => eD,
      isTypeof: () => VD,
      isUndefined: () => WD,
      makeCoreConfig: () => Qk,
      noop: () => fE,
      osMeta: () => pm,
      parseStacktrace: () => Fa,
      sdkMeta: () => Zm,
      setInternalFaroOnGlobalObject: () => SD,
      transportItemTypeToBodyKey: () => Dk,
      unknownString: () => Ja,
      userActionDataAttribute: () => Uc,
      userActionTimeoutDataAttribute: () => pc
    });
    const cD = "browser",
      mD = "com.grafana.faro.session",
      kD = 144e5,
      TD = 9e5,
      vD = 1e3,
      nD = TD,
      sD = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: nD
      };
    const ID = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof aD.g ? aD.g : "undefined" !== typeof self ? self : void 0;
    const uD = "_faroInternal";

    function yD() {
      return ID[uD]
    }

    function SD(DD) {
      DD.config.isolate ? DD.internalLogger.debug("Skipping registering internal Faro instance on global object") : (DD.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(ID, uD, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: DD
      }))
    }

    function CD() {
      return uD in ID
    }
    let FD = {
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

    function jD(DD, ED, aD, cD, mD, kD, TD) {
      return ED.debug("Initializing Faro"), FD = {
          api: kD,
          config: aD,
          instrumentations: TD,
          internalLogger: ED,
          metas: cD,
          pause: mD.pause,
          transports: mD,
          unpatchedConsole: DD,
          unpause: mD.unpause
        }, SD(FD),
        function(DD) {
          if (DD.config.preventGlobalExposure) DD.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (DD.internalLogger.debug(`Registering public faro reference in the global scope using "${DD.config.globalObjectKey}" key`), DD.config.globalObjectKey in ID) return void DD.internalLogger.warn(`Skipping global registration due to key "${DD.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(ID, DD.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: DD
            })
          }
        }(FD), FD
    }

    function VD(DD, ED) {
      return typeof DD === ED
    }

    function eD(DD, ED) {
      return Object.prototype.toString.call(DD) === `[object ${ED}]`
    }

    function bD(DD, ED) {
      try {
        return DD instanceof ED
      } catch (aD) {
        return !1
      }
    }
    const WD = DD => VD(DD, "undefined"),
      wD = DD => VD(DD, "null"),
      MD = DD => VD(DD, "string"),
      AD = DD => VD(DD, "number") && !isNaN(DD) || VD(DD, "bigint"),
      PD = DD => AD(DD) && Number.isInteger(DD),
      ND = DD => VD(DD, "boolean"),
      GD = DD => VD(DD, "symbol"),
      tD = DD => !wD(DD) && VD(DD, "object"),
      KD = DD => VD(DD, "function"),
      HD = DD => eD(DD, "Array"),
      QD = DD => eD(DD, "RegExp"),
      rD = DD => KD(null === DD || void 0 === DD ? void 0 : DD.then),
      qD = DD => !tD(DD) && !KD(DD),
      BD = "undefined" !== typeof Event,
      JD = DD => BD && bD(DD, Event),
      RD = "undefined" !== typeof Error,
      XD = DD => RD && bD(DD, Error),
      oD = DD => eD(DD, "ErrorEvent"),
      LD = DD => eD(DD, "DOMError"),
      xD = DD => eD(DD, "DOMException"),
      iD = "undefined" !== typeof Element,
      zD = DD => iD && bD(DD, Element),
      fD = "undefined" !== typeof Map,
      lD = DD => fD && bD(DD, Map),
      hD = DD => tD(DD) && "nativeEvent" in DD && "preventDefault" in DD && "stopPropagation" in DD;

    function YD(DD) {
      return null == DD || (HD(DD) || MD(DD) ? 0 === DD.length : !!tD(DD) && 0 === Object.keys(DD).length)
    }

    function UD() {
      return FD.transports.transports.flatMap((DD => DD.getIgnoreUrls()))
    }

    function pD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return UD().some((ED => DD && null != DD.match(ED)))
    }

    function gD(DD) {
      return MD(DD) ? DD : DD instanceof URL ? DD.href : !YD(DD) && KD(null === DD || void 0 === DD ? void 0 : DD.toString) ? DD.toString() : void 0
    }
    const ZD = "sessionStorage",
      OD = "localStorage";

    function dD(DD) {
      try {
        let ED;
        ED = window[DD];
        const aD = "__faro_storage_test__";
        return ED.setItem(aD, aD), ED.removeItem(aD), !0
      } catch (aD) {
        var ED;
        return null === (ED = FD.internalLogger) || void 0 === ED || ED.info(`Web storage of type ${DD} is not available. Reason: ${aD}`), !1
      }
    }

    function DE(DD, ED) {
      return kE(ED) ? window[ED].getItem(DD) : null
    }

    function EE(DD, ED, aD) {
      if (kE(aD)) try {
        window[aD].setItem(DD, ED)
      } catch (cD) {}
    }

    function aE(DD, ED) {
      kE(ED) && window[ED].removeItem(DD)
    }
    const cE = dD(OD),
      mE = dD(ZD);

    function kE(DD) {
      return DD === OD ? cE : DD === ZD && mE
    }

    function TE(DD) {
      return TE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, TE(DD)
    }

    function vE(DD) {
      var ED = function(DD, ED) {
        if ("object" != TE(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != TE(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == TE(ED) ? ED : ED + ""
    }

    function nE(DD, ED, aD) {
      return (ED = vE(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function sE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function IE(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? sE(Object(aD), !0).forEach((function(ED) {
          nE(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : sE(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function uE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FD;
      var ED, aD, cD;
      const mD = DD.config.sessionTracking,
        kD = null !== (ED = null !== (aD = null === mD || void 0 === mD || null === (cD = mD.sampler) || void 0 === cD ? void 0 : cD.call(mD, {
          metas: DD.metas.value
        })) && void 0 !== aD ? aD : null === mD || void 0 === mD ? void 0 : mD.samplingRate) && void 0 !== ED ? ED : 1,
        TD = "number" === typeof kD ? function(DD) {
          return Math.min(1, Math.max(0, DD))
        }(kD) : 0;
      if (!(TD > 0)) return !1;
      if (1 === TD) return !0;
      try {
        const DD = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === DD || void 0 === DD ? void 0 : DD.getRandomValues)) {
          const ED = new Uint32Array(1);
          return DD.getRandomValues(ED), ED[0] / Math.pow(2, 32) < TD
        }
      } catch (vD) {}
      return Math.random() < TD
    }

    function yE() {
      return Date.now()
    }

    function SE() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function CE() {
      return (new Date).toISOString()
    }

    function FE(DD) {
      return new Date(DD).toISOString()
    }
    const jE = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function VE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const ED = new Uint32Array(DD),
        aD = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === aD || void 0 === aD ? void 0 : aD.getRandomValues) aD.getRandomValues(ED);
      else
        for (let mD = 0; mD < DD; mD++) ED[mD] = Math.floor(4294967296 * Math.random());
      let cD = "";
      for (let mD = 0; mD < DD; mD++) cD += jE[ED[mD] % 59];
      return cD
    }

    function eE(DD, ED) {
      if (DD === ED) return !0;
      if (VD(DD, "number") && isNaN(DD)) return VD(ED, "number") && isNaN(ED);
      const aD = HD(DD),
        cD = HD(ED);
      if (aD !== cD) return !1;
      if (aD && cD) {
        const aD = DD.length;
        if (aD !== ED.length) return !1;
        for (let cD = aD; 0 !== cD--;)
          if (!eE(DD[cD], ED[cD])) return !1;
        return !0
      }
      const mD = tD(DD),
        kD = tD(ED);
      if (mD !== kD) return !1;
      if (DD && ED && mD && kD) {
        const aD = Object.keys(DD),
          cD = Object.keys(ED);
        if (aD.length !== cD.length) return !1;
        for (let DD of aD)
          if (!cD.includes(DD)) return !1;
        for (let mD of aD)
          if (!eE(DD[mD], ED[mD])) return !1;
        return !0
      }
      return !1
    }
    const bE = "click",
      WE = "navigation",
      wE = "view_changed",
      ME = "session_start",
      AE = "session_resume",
      PE = "session_extend",
      NE = "service_name_override",
      GE = "route_change";

    function tE() {
      let {
        sessionId: DD,
        started: ED,
        lastActivity: aD,
        isSampled: cD = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, mD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FD;
      var kD;
      const TD = yE(),
        vD = null === (kD = mD.config) || void 0 === kD || null === (kD = kD.sessionTracking) || void 0 === kD ? void 0 : kD.generateSessionId;
      return null == DD && (DD = "function" === typeof vD ? vD() : VE()), {
        sessionId: DD,
        lastActivity: null !== aD && void 0 !== aD ? aD : TD,
        started: null !== ED && void 0 !== ED ? ED : TD,
        isSampled: cD
      }
    }

    function KE(DD) {
      if (null == DD) return !1;
      const ED = yE();
      return ED - DD.started < 144e5 && ED - DD.lastActivity < TD
    }

    function HE(DD) {
      let {
        fetchUserSession: ED,
        storeUserSession: aD,
        adoptSession: cD,
        updateInterval: mD = 0
      } = DD, vD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FD, nD = 0;
      return function() {
        let {
          forceSessionExtend: DD = !1,
          refreshActivity: sD = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var ID, uD;
        if (!ED || !aD) return;
        const yD = yE();
        if (!DD && yD < nD && nD - yD <= mD) return;
        const SD = vD.config.sessionTracking,
          CD = null === SD || void 0 === SD ? void 0 : SD.persistent;
        if (CD && !cE || !CD && !mE) return;
        const FD = ED();
        if (nD = Math.min(yD + mD, (null !== (ID = null === FD || void 0 === FD ? void 0 : FD.started) && void 0 !== ID ? ID : yD) + kD, (null !== (uD = null === FD || void 0 === FD ? void 0 : FD.lastActivity) && void 0 !== uD ? uD : yD) + TD), !1 === DD && KE(FD)) {
          var jD;
          sD && aD(IE(IE({}, FD), {}, {
            lastActivity: yD
          }));
          const DD = null === (jD = vD.metas.value.session) || void 0 === jD ? void 0 : jD.id;
          null != cD && null != FD.sessionMeta && FD.sessionId !== DD && cD(FD.sessionMeta)
        } else {
          var VD, eD, bD;
          let DD = rE(tE({
            isSampled: uE(vD)
          }, vD), FD, vD);
          nD = yD + mD, aD(DD), null === (VD = vD.api) || void 0 === VD || VD.setSession(DD.sessionMeta), null === SD || void 0 === SD || null === (eD = SD.onSessionChange) || void 0 === eD || eD.call(SD, null !== (bD = null === FD || void 0 === FD ? void 0 : FD.sessionMeta) && void 0 !== bD ? bD : null, DD.sessionMeta)
        }
      }
    }

    function QE(DD) {
      let ED, {
          fetchUserSession: aD,
          storeUserSession: cD,
          updateInterval: mD = 0
        } = DD,
        kD = 0;
      return DD => {
        const TD = yE();
        if (DD === ED && TD < kD && kD - TD <= mD) return;
        ED = DD, kD = TD + mD;
        const vD = aD();
        (null === vD || void 0 === vD ? void 0 : vD.sessionId) === DD && KE(vD) && cD(IE(IE({}, vD), {}, {
          lastActivity: TD
        }))
      }
    }

    function rE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FD;
      var cD, mD, kD, TD, vD, nD;
      const sD = IE(IE({}, DD), {}, {
          sessionMeta: {
            id: DD.sessionId,
            attributes: BE(IE(IE(IE({}, null === (cD = aD.config.sessionTracking) || void 0 === cD || null === (cD = cD.session) || void 0 === cD ? void 0 : cD.attributes), null !== (mD = null === (kD = aD.metas.value.session) || void 0 === kD ? void 0 : kD.attributes) && void 0 !== mD ? mD : {}), {}, {
              isSampled: DD.isSampled.toString()
            }))
          }
        }),
        ID = null !== (TD = null === (vD = aD.metas.value.session) || void 0 === vD ? void 0 : vD.overrides) && void 0 !== TD ? TD : null === ED || void 0 === ED || null === (nD = ED.sessionMeta) || void 0 === nD ? void 0 : nD.overrides;
      YD(ID) || (sD.sessionMeta.overrides = ID);
      const uD = null === ED || void 0 === ED ? void 0 : ED.sessionId;
      return null != uD && (sD.sessionMeta.attributes.previousSession = uD), sD
    }

    function qE(DD) {
      let {
        fetchUserSession: ED,
        storeUserSession: aD
      } = DD, cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FD, mD = !1;
      return function(DD) {
        if (mD) return;
        const kD = DD.session,
          TD = ED();
        let vD = null === kD || void 0 === kD ? void 0 : kD.id;
        const nD = null === kD || void 0 === kD ? void 0 : kD.attributes,
          sD = null === kD || void 0 === kD ? void 0 : kD.overrides,
          ID = null === TD || void 0 === TD ? void 0 : TD.sessionMeta,
          uD = null === ID || void 0 === ID ? void 0 : ID.overrides,
          yD = !!sD && !eE(sD, uD),
          SD = !!nD && !eE(nD, null === ID || void 0 === ID ? void 0 : ID.attributes);
        if (kD && vD !== (null === TD || void 0 === TD ? void 0 : TD.sessionId) || SD || yD) {
          var CD, FD;
          const DD = null != TD && vD === TD.sessionId,
            ED = rE(DD ? TD : tE({
              sessionId: vD,
              isSampled: uE(cD)
            }, cD), TD, cD),
            kD = null === TD || void 0 === TD || null === (CD = TD.sessionMeta) || void 0 === CD || null === (CD = CD.attributes) || void 0 === CD ? void 0 : CD.previousSession;
          DD && null != kD && kD !== ED.sessionId && (ED.sessionMeta.attributes.previousSession = kD), (null === (FD = ED.sessionMeta.attributes) || void 0 === FD ? void 0 : FD.previousSession) === ED.sessionId && delete ED.sessionMeta.attributes.previousSession, aD(ED),
            function(DD, ED) {
              let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var mD, kD, TD;
              if (!ED) return;
              const vD = aD.serviceName,
                nD = null !== (mD = null !== (kD = cD.serviceName) && void 0 !== kD ? kD : null === (TD = DD.metas.value.app) || void 0 === TD ? void 0 : TD.name) && void 0 !== mD ? mD : "";
              vD && vD !== nD && DD.api.pushEvent(NE, {
                serviceName: vD,
                previousServiceName: nD
              })
            }(cD, yD, sD, uD), mD = !0;
          try {
            cD.api.setSession(ED.sessionMeta)
          } finally {
            mD = !1
          }
        }
      }
    }

    function BE(DD) {
      const ED = {};
      for (const aD of Object.keys(DD)) {
        const cD = DD[aD];
        void 0 !== cD && (ED[aD] = cD)
      }
      return ED
    }

    function JE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== DD && void 0 !== DD ? DD : {}, function() {
        const DD = new WeakSet;
        return function(ED, aD) {
          if (tD(aD) && null !== aD) {
            if (DD.has(aD)) return null;
            DD.add(aD)
          }
          return aD
        }
      }())
    }

    function RE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ED = {};
      for (const [aD, cD] of Object.entries(DD)) ED[aD] = tD(cD) && null !== cD ? JE(cD) : String(cD);
      return ED
    }
    var XE = class DD {
      constructor() {
        var ED = this;
        let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FD;
        this.context = aD, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = DD => {
          this.adopting = !0;
          try {
            var ED;
            null === (ED = this.context.api) || void 0 === ED || ED.setSession(DD)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: DD = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ED.updateUserSession({
            refreshActivity: DD
          })
        }, this.recordActivity = QE({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          updateInterval: vD
        }), this.updateUserSession = HE({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: vD
        }, aD), this.init()
      }
      static removeUserSession() {
        aE(mD, DD.storageTypeLocal)
      }
      static storeUserSession(ED) {
        EE(mD, JE(ED), DD.storageTypeLocal)
      }
      static fetchUserSession() {
        const ED = DE(mD, DD.storageTypeLocal);
        return ED ? JSON.parse(ED) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var DD;
            this.updateSession({
              refreshActivity: !1
            });
            const ED = null === (DD = this.context.api) || void 0 === DD || null === (DD = DD.getSession()) || void 0 === DD ? void 0 : DD.id;
            ED && this.recordActivity(ED)
          }
        })), this.context.metas.addListener(qE({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession
        }, this.context))
      }
    };
    XE.storageTypeLocal = OD;
    var oE = class DD {
      constructor() {
        var ED = this;
        let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FD;
        this.context = aD, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: DD = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ED.updateUserSession({
            refreshActivity: DD
          })
        }, this.recordActivity = QE({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          updateInterval: vD
        }), this.updateUserSession = HE({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          updateInterval: vD
        }, aD), this.init()
      }
      static removeUserSession() {
        aE(mD, DD.storageTypeSession)
      }
      static storeUserSession(ED) {
        EE(mD, JE(ED), DD.storageTypeSession)
      }
      static fetchUserSession() {
        const ED = DE(mD, DD.storageTypeSession);
        return ED ? JSON.parse(ED) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var DD;
            this.updateSession({
              refreshActivity: !1
            });
            const ED = null === (DD = this.context.api) || void 0 === DD || null === (DD = DD.getSession()) || void 0 === DD ? void 0 : DD.id;
            ED && this.recordActivity(ED)
          }
        })), this.context.metas.addListener(qE({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession
        }, this.context))
      }
    };
    oE.storageTypeSession = ZD;
    const LE = new WeakMap;

    function xE(DD) {
      let ED = LE.get(DD);
      if (!ED) {
        let aD = [],
          cD = [];
        ED = {
          addSessionUpdateListener: DD => {
            aD.push(DD)
          },
          removeSessionUpdateListener: DD => {
            aD = aD.filter((ED => ED !== DD))
          },
          notifySessionUpdate: DD => {
            aD.forEach((ED => ED(DD)))
          },
          shouldCapture: () => cD.every((DD => DD())),
          addCaptureFilter: DD => {
            cD.push(DD)
          },
          removeCaptureFilter: DD => {
            cD = cD.filter((ED => ED !== DD))
          }
        }, LE.set(DD, ED)
      }
      return ED
    }
    var iE = class {
      constructor(DD, ED, aD) {
        this.metas = DD, this.transports = ED, this.onActivate = aD, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = DD => {
          var ED, aD, cD;
          const mD = this.pending;
          var kD, TD;
          if ("overrides" === DD.type) return void(this.pending = {
            reset: null !== (kD = null === mD || void 0 === mD ? void 0 : mD.reset) && void 0 !== kD && kD,
            inheritOverrides: null === (TD = null === mD || void 0 === mD ? void 0 : mD.inheritOverrides) || void 0 === TD || TD,
            session: IE(IE({}, null === mD || void 0 === mD ? void 0 : mD.session), {}, {
              overrides: IE(IE({}, null === mD || void 0 === mD ? void 0 : mD.session.overrides), DD.overrides)
            })
          });
          const vD = DD.session,
            nD = YD(vD) || null != vD && "id" in vD && !vD.id,
            sD = null !== (ED = null === vD || void 0 === vD ? void 0 : vD.overrides) && void 0 !== ED ? ED : null === mD || void 0 === mD ? void 0 : mD.session.overrides;
          this.pending = {
            reset: nD || !(null === vD || void 0 === vD ? void 0 : vD.id) && null !== (aD = null === mD || void 0 === mD ? void 0 : mD.reset) && void 0 !== aD && aD,
            inheritOverrides: !(!DD.overrides && void 0 !== (null === vD || void 0 === vD ? void 0 : vD.overrides)) && (null === (cD = null === mD || void 0 === mD ? void 0 : mD.inheritOverrides) || void 0 === cD || cD),
            session: {
              id: null === vD || void 0 === vD ? void 0 : vD.id,
              attributes: (null === vD || void 0 === vD ? void 0 : vD.attributes) && IE({}, vD.attributes),
              overrides: DD.overrides ? IE(IE({}, null === mD || void 0 === mD ? void 0 : mD.session.overrides), DD.overrides) : sD && IE({}, sD)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var DD, ED;
        this.waiting = !0, xE(this.metas).addSessionUpdateListener(this.recordUpdate), xE(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (DD = (ED = this.metas).addCaptureListener) || void 0 === DD || DD.call(ED, this.activate), this.activate()
      }
      destroy() {
        var DD, ED;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), xE(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (DD = (ED = this.metas).removeCaptureListener) || void 0 === DD || DD.call(ED, this.activate), xE(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function zE(DD) {
      return (null === DD || void 0 === DD ? void 0 : DD.persistent) ? XE : oE
    }

    function fE() {}
    let lE = function(DD) {
      return DD[DD.OFF = 0] = "OFF", DD[DD.ERROR = 1] = "ERROR", DD[DD.WARN = 2] = "WARN", DD[DD.INFO = 3] = "INFO", DD[DD.VERBOSE = 4] = "VERBOSE", DD
    }({});
    const hE = {
        debug: fE,
        error: fE,
        info: fE,
        prefix: "Faro",
        warn: fE
      },
      YE = 1;

    function UE(DD) {
      return UE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, UE(DD)
    }

    function pE(DD) {
      var ED = function(DD, ED) {
        if ("object" != UE(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != UE(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == UE(ED) ? ED : ED + ""
    }

    function gE(DD, ED, aD) {
      return (ED = pE(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function ZE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function OE(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? ZE(Object(aD), !0).forEach((function(ED) {
          gE(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : ZE(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }
    const dE = OE({}, console);
    var Da = class {
        constructor() {
          this.unpatchedConsole = dE, this.internalLogger = hE, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          this.internalLogger.debug(`${this.name}\n`, ...ED)
        }
        logInfo() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          this.internalLogger.info(`${this.name}\n`, ...ED)
        }
        logWarn() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          this.internalLogger.warn(`${this.name}\n`, ...ED)
        }
        logError() {
          for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
          this.internalLogger.error(`${this.name}\n`, ...ED)
        }
      },
      Ea = class extends Da {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const aa = "2.12.1";
    var ca = class extends Ea {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = aa, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(DD) {
        var ED;
        const aD = DD.session;
        if (aD && aD.id !== (null === (ED = this.notifiedSession) || void 0 === ED ? void 0 : ED.id)) {
          var cD;
          if (this.isAdoptingSession()) return void(this.notifiedSession = aD);
          if (this.notifiedSession && this.notifiedSession.id === (null === (cD = aD.attributes) || void 0 === cD ? void 0 : cD.previousSession)) return this.api.pushEvent(PE, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = aD);
          this.notifiedSession = aD, this.api.pushEvent(ME, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(DD, ED, aD) {
        const cD = null === aD || void 0 === aD ? void 0 : aD.session;
        let mD, kD, TD = DD.fetchUserSession();
        if (ED.persistent && ED.maxSessionPersistenceTime && TD) {
          const DD = yE();
          TD.lastActivity < DD - ED.maxSessionPersistenceTime && (XE.removeUserSession(), TD = null)
        }
        const vD = KE(TD);
        if ((null === aD || void 0 === aD ? void 0 : aD.reset) || !vD || (null === cD || void 0 === cD ? void 0 : cD.id) && cD.id !== (null === TD || void 0 === TD ? void 0 : TD.sessionId)) {
          var nD, sD, ID, uD, yD, SD;
          kD = tE({
            sessionId: (null === aD || void 0 === aD ? void 0 : aD.reset) ? void 0 : null !== (nD = null === cD || void 0 === cD ? void 0 : cD.id) && void 0 !== nD ? nD : null === (sD = ED.session) || void 0 === sD ? void 0 : sD.id,
            isSampled: uE(this)
          }, this);
          const DD = kD.sessionId,
            CD = aD && vD ? null === TD || void 0 === TD || null === (ID = TD.sessionMeta) || void 0 === ID ? void 0 : ID.overrides : void 0,
            FD = CD ? IE(IE({}, null === (uD = ED.session) || void 0 === uD ? void 0 : uD.overrides), CD) : null === (yD = ED.session) || void 0 === yD ? void 0 : yD.overrides;
          kD.sessionMeta = IE({
            id: DD,
            attributes: IE({
              isSampled: kD.isSampled.toString()
            }, null === (SD = ED.session) || void 0 === SD ? void 0 : SD.attributes)
          }, FD ? {
            overrides: FD
          } : {}), mD = ME
        } else {
          var CD, FD;
          const DD = null === TD || void 0 === TD ? void 0 : TD.sessionId;
          kD = tE({
            sessionId: DD,
            isSampled: TD.isSampled || !1,
            started: null === TD || void 0 === TD ? void 0 : TD.started
          }, this);
          const aD = null === TD || void 0 === TD ? void 0 : TD.sessionMeta,
            cD = IE(IE({}, null === (CD = ED.session) || void 0 === CD ? void 0 : CD.overrides), null === aD || void 0 === aD ? void 0 : aD.overrides);
          kD.sessionMeta = IE(IE({}, ED.session), {}, {
            id: DD,
            attributes: IE(IE(IE({}, null === (FD = ED.session) || void 0 === FD ? void 0 : FD.attributes), null === aD || void 0 === aD ? void 0 : aD.attributes), {}, {
              isSampled: kD.isSampled.toString()
            }),
            overrides: cD
          }), mD = AE
        }
        var jD;
        if (cD && (kD.sessionMeta = IE(IE({}, kD.sessionMeta), {}, {
            attributes: IE(IE(IE({}, null === (jD = kD.sessionMeta) || void 0 === jD ? void 0 : jD.attributes), cD.attributes), {}, {
              isSampled: kD.isSampled.toString()
            })
          }), cD.overrides)) {
          const DD = (null === aD || void 0 === aD ? void 0 : aD.inheritOverrides) ? IE(IE({}, kD.sessionMeta.overrides), cD.overrides) : cD.overrides;
          Object.keys(DD).length > 0 ? kD.sessionMeta.overrides = DD : delete kD.sessionMeta.overrides
        }
        return {
          initialSession: kD,
          lifecycleType: mD
        }
      }
      registerBeforeSendHook(DD) {
        var ED;
        this.beforeSendHook = ED => {
          var aD, cD;
          const mD = null === (aD = ED.meta.session) || void 0 === aD ? void 0 : aD.id;
          mD && !this.transports.isPaused() && DD(mD);
          const kD = null === (cD = ED.meta.session) || void 0 === cD ? void 0 : cD.attributes;
          if (kD && "true" === (null === kD || void 0 === kD ? void 0 : kD.isSampled)) {
            var TD;
            let DD = JSON.parse(JSON.stringify(ED));
            const aD = null === (TD = DD.meta.session) || void 0 === TD ? void 0 : TD.attributes;
            var vD;
            if (null === aD || void 0 === aD || delete aD.isSampled, 0 === Object.keys(null !== aD && void 0 !== aD ? aD : {}).length) null === (vD = DD.meta.session) || void 0 === vD || delete vD.attributes;
            return DD
          }
          return null
        }, null === (ED = this.transports) || void 0 === ED || ED.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var DD;
        this.logDebug("init session instrumentation");
        const ED = document.prerendering;
        var aD;
        if ((null === (DD = this.config.sessionTracking) || void 0 === DD ? void 0 : DD.enabled) && (ED || this.prerenderSession)) return null !== (aD = this.prerenderSession) && void 0 !== aD || (this.prerenderSession = new iE(this.metas, this.transports, (DD => {
          this.prerenderSession = void 0, this.initializeSession(DD)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(DD) {
        const ED = this.config.sessionTracking;
        if (null === ED || void 0 === ED ? void 0 : ED.enabled) {
          var aD, cD;
          const mD = zE(ED),
            kD = new mD(this);
          this.isAdoptingSession = kD.isAdopting, this.registerBeforeSendHook(kD.recordActivity);
          const {
            initialSession: TD,
            lifecycleType: vD
          } = this.createInitialSession(mD, ED, DD);
          mD.storeUserSession(TD);
          const nD = TD.sessionMeta;
          this.notifiedSession = nD, this.api.setSession(nD), this.captureListener = () => {
            this.transports.isPaused() || kD.updateSession({
              refreshActivity: !1
            })
          }, null === (aD = (cD = this.metas).addCaptureListener) || void 0 === aD || aD.call(cD, this.captureListener), vD === ME && this.api.pushEvent(ME, {}, void 0, {
            skipDedupe: !0
          }), vD === AE && this.api.pushEvent(AE, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var DD, ED, aD;
        (null === (DD = this.prerenderSession) || void 0 === DD || DD.destroy(), this.captureListener) && (null === (ED = (aD = this.metas).removeCaptureListener) || void 0 === ED || ED.call(aD, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function ma(DD, ED, aD, cD) {
      const mD = {
        filename: DD || document.location.href,
        function: ED || "?"
      };
      return void 0 !== aD && (mD.lineno = aD), void 0 !== cD && (mD.colno = cD), mD
    }
    const ka = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ta = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      va = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      na = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      sa = "safari-extension",
      Ia = "safari-web-extension",
      ua = /Minified React error #\d+;/i;

    function ya(DD, ED) {
      const aD = null === DD || void 0 === DD ? void 0 : DD.includes(sa),
        cD = !aD && (null === DD || void 0 === DD ? void 0 : DD.includes("safari-web-extension"));
      return aD || cD ? [(null === DD || void 0 === DD ? void 0 : DD.includes("@")) ? DD.split("@")[0] : DD, aD ? `${sa}:${ED}` : `${Ia}:${ED}`] : [DD, ED]
    }
    const Sa = 1024;

    function Ca(DD) {
      let ED = [];
      DD.stacktrace ? ED = DD.stacktrace.split("\n").filter(((DD, ED) => ED % 2 === 0)) : DD.stack && (ED = DD.stack.split("\n"));
      const aD = ED.reduce(((ED, aD, cD) => {
        if (aD.length > Sa) return ED;
        let mD, kD, TD, vD, nD;
        if (mD = ka.exec(aD)) {
          if (kD = mD[1], TD = mD[2], vD = mD[3], nD = mD[4], null === TD || void 0 === TD ? void 0 : TD.startsWith("eval")) {
            const DD = Ta.exec(TD);
            DD && (TD = DD[1], vD = DD[2], nD = DD[3])
          }
          TD = (null === TD || void 0 === TD ? void 0 : TD.startsWith("address at ")) ? TD.substring(11) : TD, [kD, TD] = ya(kD, TD)
        } else if (mD = va.exec(aD)) {
          if (kD = mD[1], TD = mD[3], vD = mD[4], nD = mD[5], TD && TD.includes(" > eval")) {
            const DD = na.exec(TD);
            DD && (kD = kD || "eval", TD = DD[1], vD = DD[2])
          } else 0 === cD && !nD && AD(DD.columnNumber) && (nD = String(DD.columnNumber + 1));
          [kD, TD] = ya(kD, TD)
        }
        return (TD || kD) && ED.push(ma(TD, kD, vD ? Number(vD) : void 0, nD ? Number(nD) : void 0)), ED
      }), []);
      return ua.test(DD.message) ? aD.slice(1) : aD
    }

    function Fa(DD) {
      return {
        frames: Ca(DD)
      }
    }
    const ja = "http-request-start",
      Va = "http-request-end";
    var ea = class DD {
      constructor() {
        this.subscribers = []
      }
      subscribe(DD) {
        return this.subscribers.push(DD), {
          unsubscribe: () => this.unsubscribe(DD)
        }
      }
      unsubscribe(DD) {
        this.subscribers = this.subscribers.filter((ED => ED !== DD))
      }
      notify(DD) {
        this.subscribers.forEach((ED => ED(DD)))
      }
      first() {
        const ED = new DD,
          aD = DD => {
            ED.notify(DD), cD.unsubscribe()
          },
          cD = this.subscribe(aD),
          mD = ED.unsubscribe.bind(ED);
        return this.withUnsubscribeOverride(ED, mD, aD)
      }
      takeWhile(ED) {
        const aD = new DD,
          cD = DD => {
            ED(DD) ? aD.notify(DD) : aD.unsubscribe(cD)
          };
        this.subscribe(cD);
        const mD = aD.unsubscribe.bind(aD);
        return this.withUnsubscribeOverride(aD, mD, cD)
      }
      filter(ED) {
        const aD = new DD,
          cD = DD => {
            ED(DD) && aD.notify(DD)
          };
        this.subscribe(cD);
        const mD = aD.unsubscribe.bind(aD);
        return this.withUnsubscribeOverride(aD, mD, cD)
      }
      merge() {
        const ED = new DD,
          aD = [];
        for (var cD = arguments.length, mD = new Array(cD), kD = 0; kD < cD; kD++) mD[kD] = arguments[kD];
        mD.forEach((DD => {
          const cD = DD.subscribe((DD => {
            ED.notify(DD)
          }));
          aD.push(cD)
        }));
        const TD = ED.unsubscribeAll.bind(ED);
        return ED.unsubscribe = () => {
          aD.forEach((DD => DD.unsubscribe())), TD()
        }, ED
      }
      withUnsubscribeOverride(DD, ED, aD) {
        return DD.unsubscribe = DD => {
          ED(DD), this.unsubscribe(aD)
        }, DD
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let ba = function(DD) {
      return DD.TRACE = "trace", DD.DEBUG = "debug", DD.INFO = "info", DD.LOG = "log", DD.WARN = "warn", DD.ERROR = "error", DD
    }({});
    const Wa = "log",
      wa = ["trace", "debug", "info", "log", "warn", "error"];
    let Ma, Aa = !1;
    const Pa = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Na = "Error",
      Ga = DD => DD.map((DD => tD(DD) ? JE(DD) : String(DD))).join(" ");

    function ta(DD) {
      let ED, aD, cD, mD, kD = [];
      if (oD(DD) && DD.error) ED = DD.error.message, aD = DD.error.name, kD = Ca(DD.error);
      else if ((cD = LD(DD)) || xD(DD)) {
        const {
          name: mD,
          message: kD
        } = DD;
        aD = null !== mD && void 0 !== mD ? mD : cD ? "DOMError" : "DOMException", ED = kD ? `${aD}: ${kD}` : aD
      } else XD(DD) ? (aD = DD.name, ED = DD.message, kD = Ca(DD)) : (tD(DD) || (mD = JD(DD))) && (aD = mD ? DD.constructor.name : void 0, ED = `Non-Error exception captured with keys: ${Object.keys(DD)}`);
      return [ED, aD, kD]
    }

    function Ka(DD) {
      const [ED, aD, cD, mD, kD] = DD;
      let TD, vD, nD = [];
      const sD = MD(ED),
        ID = ma(aD, "?", cD, mD);
      return kD || !sD ? ([TD, vD, nD] = ta(null !== kD && void 0 !== kD ? kD : ED), 0 === nD.length && (nD = [ID])) : sD && ([TD, vD] = function(DD) {
        var ED, aD;
        const cD = DD.match(Pa),
          mD = null !== (ED = null === cD || void 0 === cD ? void 0 : cD[1]) && void 0 !== ED ? ED : Na;
        return [null !== (aD = null === cD || void 0 === cD ? void 0 : cD[2]) && void 0 !== aD ? aD : DD, mD]
      }(ED), nD = [ID]), {
        value: TD,
        type: vD,
        stackFrames: nD
      }
    }

    function Ha(DD, ED) {
      return XD(DD[0]) ? Ka(DD) : {
        value: ED(DD)
      }
    }
    const Qa = DD => DD.map((DD => {
      try {
        return String(DD)
      } catch (ED) {
        return ""
      }
    })).join(" ");
    var ra = class DD extends Ea {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = aa, this.errorSerializer = Qa
      }
      initialize() {
        var ED, aD;
        const cD = this.config.consoleInstrumentation,
          mD = (null === cD || void 0 === cD ? void 0 : cD.serializeErrors) || !!(null === cD || void 0 === cD ? void 0 : cD.errorSerializer);
        this.errorSerializer = mD ? null !== (ED = null === cD || void 0 === cD ? void 0 : cD.errorSerializer) && void 0 !== ED ? ED : Ga : Qa;
        const kD = null !== (aD = null === cD || void 0 === cD ? void 0 : cD.disabledLevels) && void 0 !== aD ? aD : DD.defaultDisabledLevels,
          TD = function(DD) {
            if (Ma || (Ma = new ea), !Aa) {
              const ED = null !== DD && void 0 !== DD ? DD : dE;
              wa.forEach((DD => {
                console[DD] = function() {
                  for (var aD, cD = arguments.length, mD = new Array(cD), kD = 0; kD < cD; kD++) mD[kD] = arguments[kD];
                  Ma.notify({
                    type: "console",
                    level: DD,
                    args: mD
                  }), null === (aD = ED[DD]) || void 0 === aD || aD.apply(console, mD)
                }
              })), Aa = !0
            }
            return Ma
          }(this.unpatchedConsole);
        this.subscription = TD.subscribe((ED => {
          let {
            level: aD,
            args: mD
          } = ED;
          if (!kD.includes(aD)) try {
            if (aD !== ba.ERROR || (null === cD || void 0 === cD ? void 0 : cD.consoleErrorAsLog))
              if (aD === ba.ERROR && (null === cD || void 0 === cD ? void 0 : cD.consoleErrorAsLog)) {
                const {
                  value: ED,
                  type: cD,
                  stackFrames: kD
                } = Ha(mD, this.errorSerializer);
                this.api.pushLog(ED ? [DD.consoleErrorPrefix + ED] : mD, {
                  level: aD,
                  context: {
                    value: null !== ED && void 0 !== ED ? ED : "",
                    type: null !== cD && void 0 !== cD ? cD : "",
                    stackFrames: (null === kD || void 0 === kD ? void 0 : kD.length) ? Ga(kD) : ""
                  }
                })
              } else this.api.pushLog(mD, {
                level: aD
              });
            else {
              const {
                value: ED,
                type: aD,
                stackFrames: cD
              } = Ha(mD, this.errorSerializer);
              if (ED && !aD && !cD) return void this.api.pushError(new Error(DD.consoleErrorPrefix + ED));
              this.api.pushError(new Error(DD.consoleErrorPrefix + ED), {
                type: aD,
                stackFrames: cD
              })
            }
          } catch (TD) {
            this.logError(TD)
          }
        }))
      }
      destroy() {
        var DD;
        null === (DD = this.subscription) || void 0 === DD || DD.unsubscribe(), this.subscription = void 0
      }
    };
    ra.defaultDisabledLevels = [ba.DEBUG, ba.TRACE, ba.LOG], ra.consoleErrorPrefix = "console.error: ";
    const qa = [];
    var Ba = class extends Ea {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = aa
      }
      initialize() {
        this.logDebug("Initializing"),
          function(DD) {
            const ED = window.onerror;
            window.onerror = function() {
              for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
              try {
                const {
                  value: ED,
                  type: aD,
                  stackFrames: mD
                } = Ka(cD), kD = cD[4];
                if (ED) {
                  const cD = {
                    type: aD,
                    stackFrames: mD
                  };
                  null != kD && (cD.originalError = kD), DD.pushError(new Error(ED), cD)
                }
              } finally {
                null === ED || void 0 === ED || ED.apply(window, cD)
              }
            }
          }(this.api),
          function(DD) {
            const ED = ED => {
              var aD;
              let cD, mD, kD = ED;
              if (kD.reason) kD = ED.reason;
              else if (null === (aD = ED.detail) || void 0 === aD ? void 0 : aD.reason) {
                var TD;
                kD = null === (TD = ED.detail) || void 0 === TD ? void 0 : TD.reason
              }
              let vD = [];
              qD(kD) ? (cD = `Non-Error promise rejection captured with value: ${String(kD)}`, mD = "UnhandledRejection") : [cD, mD, vD] = ta(kD), cD && DD.pushError(new Error(cD), {
                type: mD,
                stackFrames: vD
              })
            };
            window.addEventListener("unhandledrejection", ED), qa.push(ED)
          }(this.api)
      }
    };
    const Ja = "unknown";
    var Ra = class extends Ea {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = aa, this.waitingForActivation = !1, this.sendViewChangedEvent = DD => {
          var ED;
          if (this.waitingForActivation || document.prerendering) return;
          const aD = DD.view;
          if (aD && aD.name !== (null === (ED = this.notifiedView) || void 0 === ED ? void 0 : ED.name)) {
            var cD, mD, kD;
            const DD = null !== (cD = null === (mD = this.notifiedView) || void 0 === mD ? void 0 : mD.name) && void 0 !== cD ? cD : Ja;
            this.notifiedView = aD, this.api.pushEvent(wE, {
              fromView: DD,
              toView: null !== (kD = aD.name) && void 0 !== kD ? kD : Ja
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
    class Xa {
      t;
      o = 0;
      i = [];
      l(DD) {
        if (DD.hadRecentInput) return;
        const ED = this.i[0],
          aD = this.i.at(-1);
        this.o && ED && aD && DD.startTime - aD.startTime < 1e3 && DD.startTime - ED.startTime < 5e3 ? (this.o += DD.value, this.i.push(DD)) : (this.o = DD.value, this.i = [DD]), this.t?.(DD)
      }
    }
    const oa = () => {
        const DD = performance.getEntriesByType("navigation")[0];
        if (DD && DD.responseStart > 0 && DD.responseStart < performance.now()) return DD
      },
      La = DD => {
        if ("loading" === document.readyState) return "loading";
        const ED = oa();
        if (ED) {
          if (DD < ED.domInteractive) return "loading";
          if (0 === ED.domContentLoadedEventStart || DD < ED.domContentLoadedEventStart) return "dom-interactive";
          if (0 === ED.domComplete || DD < ED.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      xa = DD => {
        const ED = DD.nodeName;
        return 1 === DD.nodeType ? ED.toLowerCase() : ED.toUpperCase().replace(/^#/, "")
      },
      ia = DD => {
        let ED = "";
        try {
          for (; 9 !== DD?.nodeType;) {
            const aD = DD,
              cD = aD.id ? "#" + aD.id : [xa(aD), ...Array.from(aD.classList ?? []).sort()].join(".");
            if (ED.length + cD.length > 99) return ED || cD;
            if (ED = ED ? cD + ">" + ED : cD, aD.id) break;
            DD = aD.parentNode
          }
        } catch {}
        return ED
      },
      za = new WeakMap;

    function fa(DD, ED) {
      let aD = za.get(ED);
      return aD || (aD = new WeakMap, za.set(ED, aD)), aD.get(DD) || aD.set(DD, new ED), aD.get(DD)
    }
    let la = -1;
    const ha = () => la,
      Ya = DD => {
        addEventListener("pageshow", (ED => {
          ED.persisted && (la = ED.timeStamp, DD(ED))
        }), !0)
      },
      Ua = (DD, ED, aD, cD) => {
        let mD, kD;
        return TD => {
          ED.value >= 0 && (TD || cD) && (kD = ED.value - (mD ?? 0), (kD || void 0 === mD) && (mD = ED.value, ED.delta = kD, ED.rating = ((DD, ED) => DD > ED[1] ? "poor" : DD > ED[0] ? "needs-improvement" : "good")(ED.value, aD), DD(ED)))
        }
      },
      pa = DD => {
        requestAnimationFrame((() => requestAnimationFrame((() => DD()))))
      },
      ga = () => oa()?.activationStart ?? 0;
    let Za = -1;
    const Oa = new Set,
      da = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Dc = DD => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === DD.type)
            for (const DD of Oa) DD();
          isFinite(Za) || (Za = "visibilitychange" === DD.type ? DD.timeStamp : 0, removeEventListener("prerenderingchange", Dc, !0))
        }
      },
      Ec = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Za = 1 / 0), Za < 0) {
          const DD = ga(),
            ED = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((ED => "hidden" === ED.name && ED.startTime >= DD))?.startTime;
          Za = ED ?? da(), addEventListener("visibilitychange", Dc, !0), addEventListener("prerenderingchange", Dc, !0), Ya((() => {
            setTimeout((() => {
              Za = da()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Za
          },
          onHidden(DD) {
            Oa.add(DD)
          }
        }
      },
      ac = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          aD = arguments.length > 2 ? arguments[2] : void 0,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          mD = arguments.length > 4 ? arguments[4] : void 0,
          kD = arguments.length > 5 ? arguments[5] : void 0,
          TD = arguments.length > 6 ? arguments[6] : void 0;
        const vD = oa(),
          nD = vD?.navigationId || 0;
        let sD = "navigate";
        return aD ? sD = aD : ha() >= 0 ? sD = "back-forward-cache" : vD && (document.prerendering || ga() > 0 ? sD = "prerender" : document.wasDiscarded ? sD = "restore" : vD.type && (sD = vD.type.replace(/_/g, "-"))), {
          name: DD,
          value: ED,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: sD,
          navigationId: cD || nD,
          navigationInteractionId: mD,
          navigationURL: kD || vD?.name,
          navigationStartTime: TD || 0
        }
      },
      cc = function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const cD = DD.filter((DD => PerformanceObserver.supportedEntryTypes.includes(DD)));
          if (cD.length > 0) {
            const DD = new PerformanceObserver((DD => {
              queueMicrotask((() => {
                const aD = DD.getEntries();
                cD.length > 1 && aD.sort(((DD, ED) => DD.startTime + DD.duration - (ED.startTime + ED.duration))), ED(aD)
              }))
            }));
            for (const ED of cD) DD.observe({
              type: ED,
              buffered: !0,
              ...aD
            });
            return DD
          }
        } catch {}
      },
      mc = DD => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && DD && DD.reportSoftNavs,
      kc = (DD, ED) => {
        if (DD.set(ED.navigationId, ED), DD.size > 2) {
          const ED = DD.keys().next().value;
          void 0 !== ED && DD.delete(ED)
        }
      },
      Tc = DD => {
        let ED = !1;
        return () => {
          ED || (DD(), ED = !0)
        }
      };
    class vc {
      u
    }
    const nc = DD => {
        document.prerendering ? addEventListener("prerenderingchange", DD, !0) : DD()
      },
      sc = [1800, 3e3],
      Ic = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = mc(ED);
        nc((() => {
          const cD = fa(ED, vc),
            mD = Ec();
          let kD, TD = ac("FCP");
          const vD = cc(["paint"], (DD => {
            for (const ED of DD) "first-contentful-paint" === ED.name && (vD.disconnect(), ED.startTime < mD.firstHiddenTime && (TD.value = Math.max(ED.startTime - ga(), 0), TD.entries.push(ED), TD.navigationId = ED.navigationId || TD.navigationId, kD(!0)))
          }));
          vD && (kD = Ua(DD, TD, sc, ED.reportAllChanges), Ya((aD => {
            TD = ac("FCP", -1, "back-forward-cache", TD.navigationId, TD.navigationInteractionId, TD.navigationURL, ha()), kD = Ua(DD, TD, sc, ED.reportAllChanges), pa((() => {
              TD.value = performance.now() - aD.timeStamp, kD(!0)
            }))
          }))), aD && cc(["soft-navigation"], (aD => {
            aD.forEach((aD => {
              cD.u && aD.navigationId && kc(cD.u, aD);
              const mD = Math.max((aD.presentationTime || aD.paintTime || 0) - aD.startTime, 0);
              TD = ac("FCP", mD, "soft-navigation", aD.navigationId, aD.interactionId, aD.name, aD.startTime), kD = Ua(DD, TD, sc, ED.reportAllChanges), kD(!0)
            }))
          }), ED)
        }))
      },
      uc = [.1, .25],
      yc = DD => DD.find((DD => 1 === DD.node?.nodeType)) || DD[0];
    let Sc = 0,
      Cc = 1 / 0,
      Fc = 0;
    const jc = DD => {
      for (const ED of DD) ED.interactionId && (Cc = Math.min(Cc, ED.interactionId), Fc = Math.max(Fc, ED.interactionId), Sc = Fc ? (Fc - Cc) / 7 + 1 : 0)
    };
    let Vc;
    const ec = () => Vc ? Sc : performance.interactionCount ?? 0;
    class bc {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return ec() - this.h
      }
      D() {
        this.h = ec(), this.v.length = 0, this.p.clear()
      }
      S(DD) {
        const ED = this.T(),
          aD = Math.min(this.v.length - 1, Math.floor(ED / 50));
        return !ED || -1 !== aD || "soft-navigation" !== DD && "back-forward-cache" !== DD ? this.v[aD] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(DD) {
        if (this.m?.(DD), !DD.interactionId) return;
        const ED = this.v.at(-1);
        let aD = this.p.get(DD.interactionId);
        if (aD || this.v.length < 10 || DD.duration > ED.k) {
          if (aD ? DD.duration > aD.k ? (aD.entries = [DD], aD.k = DD.duration) : DD.duration === aD.k && DD.startTime === aD.entries[0].startTime && aD.entries.push(DD) : (aD = {
              id: DD.interactionId,
              entries: [DD],
              k: DD.duration
            }, this.p.set(aD.id, aD), this.v.push(aD)), this.v.sort(((DD, ED) => ED.k - DD.k)), this.v.length > 10) {
            const DD = this.v.splice(10);
            for (const ED of DD) this.p.delete(ED.id)
          }
          this.M?.(aD)
        }
      }
    }
    const Wc = DD => {
        const ED = "requestIdleCallback" in globalThis ? 1e3 : 0,
          aD = globalThis.requestIdleCallback || setTimeout,
          cD = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) DD();
        else {
          const mD = Tc(DD);
          let kD = -1;
          const TD = () => {
            cD(kD), mD()
          };
          addEventListener("visibilitychange", TD, {
            once: !0,
            capture: !0
          }), kD = aD((() => {
            removeEventListener("visibilitychange", TD, {
              capture: !0
            }), mD()
          }), {
            timeout: ED
          })
        }
      },
      wc = [200, 500],
      Mc = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = fa(ED = Object.assign({}, ED), bc);
        let cD = [],
          mD = [],
          kD = 0;
        const TD = new WeakMap,
          vD = new WeakMap;
        let nD = !1;
        const sD = () => {
            nD || (nD = !0, Wc(ID))
          },
          ID = () => {
            const DD = new Set(aD.v.map((DD => TD.get(DD.entries[0])))),
              ED = mD.length - 10;
            mD = mD.filter(((aD, cD) => cD >= ED || DD.has(aD)));
            const vD = new Set;
            for (const aD of mD) {
              const DD = uD(aD.startTime, aD.processingEnd);
              for (const ED of DD) vD.add(ED)
            }
            const sD = cD.length - 10;
            cD = cD.filter(((DD, ED) => vD.has(DD) || ED >= sD && DD.startTime > kD)), nD = !1
          };
        aD.m = DD => {
          const aD = DD.startTime + DD.duration;
          let cD;
          kD = Math.max(kD, DD.processingEnd);
          for (let kD = mD.length - 1; kD >= 0; kD--) {
            const TD = mD[kD];
            if (Math.abs(aD - TD.renderTime) <= 8) {
              cD = TD, cD.startTime = Math.min(DD.startTime, cD.startTime), cD.processingStart = Math.min(DD.processingStart, cD.processingStart), cD.processingEnd = Math.max(DD.processingEnd, cD.processingEnd), ED.includeProcessedEventEntries && cD.entries.push(DD);
              break
            }
          }
          cD || (cD = {
            startTime: DD.startTime,
            processingStart: DD.processingStart,
            processingEnd: DD.processingEnd,
            renderTime: aD,
            entries: ED.includeProcessedEventEntries ? [DD] : []
          }, mD.push(cD)), DD.interactionId && TD.set(DD, cD), sD()
        }, aD.M = DD => {
          if (!vD.get(DD)) {
            const aD = DD.entries.find((DD => DD.target))?.target;
            if (aD) {
              const cD = ED.generateTarget?.(aD) ?? ia(aD);
              vD.set(DD, cD)
            } else {
              const ED = DD.entries.find((DD => DD.targetSelector))?.targetSelector;
              ED && vD.set(DD, ED)
            }
          }
        };
        const uD = (DD, ED) => {
          const aD = [];
          for (const mD of cD)
            if (!(mD.startTime + mD.duration < DD)) {
              if (mD.startTime > ED) break;
              aD.push(mD)
            } return aD
        };
        cc(["long-animation-frame"], (DD => {
            cD = cD.concat(DD), sD()
          }), ED),
          function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const aD = Ec();
            nc((() => {
              "interactionCount" in performance || Vc || (Vc = cc(["event"], jc, {
                durationThreshold: 0
              }));
              let cD, mD = ac("INP");
              const kD = fa(ED, bc),
                TD = (aD, TD, vD, nD, sD) => {
                  kD.D(), mD = ac("INP", -1, aD, TD, vD, nD, sD), cD = Ua(DD, mD, wc, ED.reportAllChanges)
                },
                vD = () => {
                  const DD = kD.S(mD.navigationType);
                  DD && DD.k !== mD.value && (mD.value = DD.k, mD.entries = DD.entries, cD())
                },
                nD = DD => {
                  vD(), cD(!0), TD("soft-navigation", DD.navigationId, DD.interactionId, DD.name, DD.startTime)
                },
                sD = function(DD) {
                  let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Wc((() => {
                    for (const ED of DD) "soft-navigation" !== ED.entryType ? kD.l(ED) : nD(ED);
                    vD(), ED && cD(!0)
                  }))
                },
                ID = ["event", "first-input"];
              mc(ED) && ID.push("soft-navigation");
              const uD = cc(ID, sD, {
                ...ED,
                durationThreshold: ED.durationThreshold ?? 40
              });
              cD = Ua(DD, mD, wc, ED.reportAllChanges), uD && (aD.onHidden((() => {
                sD(uD.takeRecords(), !0)
              })), Ya((() => {
                TD("back-forward-cache", mD.navigationId, mD.navigationInteractionId, mD.navigationURL, ha())
              })))
            }))
          }((ED => {
            DD((DD => {
              if (0 === DD.entries.length) {
                const ED = DD.navigationStartTime || 0,
                  aD = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: DD.value,
                    loadState: La(ED)
                  };
                return Object.assign(DD, {
                  attribution: aD
                })
              }
              const ED = DD.entries[0],
                cD = TD.get(ED),
                mD = Math.max(cD.processingStart, ED.startTime),
                kD = Math.max(ED.startTime + ED.duration, mD),
                nD = Math.min(cD.processingEnd, kD),
                sD = cD.entries.sort(((DD, ED) => DD.processingStart - ED.processingStart)),
                ID = uD(ED.startTime, nD),
                yD = aD.p.get(ED.interactionId),
                SD = {
                  interactionTarget: vD.get(yD),
                  interactionType: ED.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: ED.startTime,
                  nextPaintTime: kD,
                  processedEventEntries: sD,
                  longAnimationFrameEntries: ID,
                  inputDelay: mD - ED.startTime,
                  processingDuration: nD - mD,
                  presentationDelay: kD - nD,
                  loadState: La(ED.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (DD => {
                const ED = DD.interactionTime,
                  aD = DD.nextPaintTime;
                if (!DD.longAnimationFrameEntries?.length || !ED || !aD) return;
                const cD = DD.inputDelay,
                  mD = DD.processingDuration;
                let kD, TD, vD = 0,
                  nD = 0,
                  sD = 0,
                  ID = 0;
                for (const SD of DD.longAnimationFrameEntries) {
                  nD = nD + SD.startTime + SD.duration - SD.styleAndLayoutStart;
                  for (const DD of SD.scripts) {
                    const aD = DD.startTime + DD.duration;
                    if (aD < ED) continue;
                    const sD = aD - Math.max(ED, DD.startTime),
                      uD = DD.duration ? sD / DD.duration * DD.forcedStyleAndLayoutDuration : 0;
                    vD += sD - uD, nD += uD, sD > ID && (TD = DD.startTime < ED + cD ? "input-delay" : DD.startTime >= ED + cD + mD ? "presentation-delay" : "processing-duration", kD = DD, ID = sD)
                  }
                }
                const uD = DD.longAnimationFrameEntries.at(-1),
                  yD = uD ? uD.startTime + uD.duration : 0;
                yD >= ED + cD + mD && (sD = aD - yD), kD && TD && (DD.longestScript = {
                  entry: kD,
                  subpart: TD,
                  intersectingDuration: ID
                }), DD.totalScriptDuration = vD, DD.totalStyleAndLayoutDuration = nD, DD.totalPaintDuration = sD, DD.totalUnattributedDuration = aD - ED - vD - nD - sD
              })(SD), Object.assign(DD, {
                attribution: SD
              })
            })(ED))
          }), ED)
      };
    class Ac {
      m;
      u;
      l(DD) {
        this.m?.(DD)
      }
    }
    const Pc = [2500, 4e3];
    let Nc = 50;
    const Gc = [];
    cc(["resource"], (DD => {
      for (const ED of DD) Gc.push(ED), Gc.length > Nc && Gc.shift()
    }));
    const tc = [800, 1800],
      Kc = DD => {
        document.prerendering ? nc((() => Kc(DD))) : "complete" !== document.readyState ? addEventListener("load", (() => Kc(DD)), !0) : setTimeout(DD)
      },
      Hc = "load_state",
      Qc = "time_to_first_byte";
    var rc = class {
        constructor(DD, ED) {
          this.corePushMeasurement = DD, this.webVitalConfig = ED
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var DD;
          ! function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const aD = fa(ED = Object.assign({}, ED), Xa),
              cD = new WeakMap;
            aD.t = DD => {
                if (DD?.sources?.length) {
                  const aD = yc(DD.sources),
                    mD = aD?.node;
                  if (mD) {
                    const DD = ED.generateTarget?.(mD) ?? ia(mD);
                    cD.set(aD, DD)
                  }
                }
              },
              function(DD) {
                let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const aD = Ec();
                Ic(Tc((() => {
                  let cD, mD = ac("CLS", 0);
                  const kD = fa(ED, Xa),
                    TD = (aD, TD, vD, nD, sD) => {
                      mD = ac("CLS", 0, aD, TD, vD, nD, sD), kD.o = 0, cD = Ua(DD, mD, uc, ED.reportAllChanges)
                    },
                    vD = function() {
                      let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      kD.o > mD.value && (mD.value = kD.o, mD.entries = kD.i), cD(DD)
                    },
                    nD = DD => {
                      vD(!0), TD("soft-navigation", DD.navigationId, DD.interactionId, DD.name, DD.startTime)
                    },
                    sD = DD => {
                      for (const ED of DD) "soft-navigation" !== ED.entryType ? kD.l(ED) : nD(ED);
                      vD()
                    },
                    ID = ["layout-shift"];
                  mc(ED) && ID.push("soft-navigation");
                  const uD = cc(ID, sD);
                  uD && (cD = Ua(DD, mD, uc, ED.reportAllChanges), aD.onHidden((() => {
                    sD(uD.takeRecords()), cD(!0)
                  })), Ya((() => {
                    TD("back-forward-cache", mD.navigationId, mD.navigationInteractionId, mD.navigationURL, ha()), pa(cD)
                  })), setTimeout(cD))
                })))
              }((ED => {
                DD((DD => {
                  let ED = {};
                  if (DD.entries.length) {
                    const aD = DD.entries.reduce(((DD, ED) => DD.value > ED.value ? DD : ED));
                    if (aD?.sources?.length) {
                      const DD = yc(aD.sources);
                      DD && (ED = {
                        largestShiftTarget: cD.get(DD),
                        largestShiftTime: aD.startTime,
                        largestShiftValue: aD.value,
                        largestShiftSource: DD,
                        largestShiftEntry: aD,
                        loadState: La(aD.startTime)
                      })
                    }
                  }
                  return Object.assign(DD, {
                    attribution: ED
                  })
                })(ED))
              }), ED)
          }((DD => {
            const {
              loadState: ED,
              largestShiftValue: aD,
              largestShiftTime: cD,
              largestShiftTarget: mD
            } = DD.attribution, kD = this.buildInitialValues(DD);
            this.addIfPresent(kD, "largest_shift_value", aD), this.addIfPresent(kD, "largest_shift_time", cD);
            const TD = this.buildInitialContext(DD);
            this.addIfPresent(TD, Hc, ED), this.addIfPresent(TD, "largest_shift_target", mD), this.pushMeasurement(kD, TD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureFCP() {
          var DD;
          ! function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const aD = fa(ED = Object.assign({}, ED), vc);
            mc(ED) && (aD.u = new Map), Ic((ED => {
              DD((DD => {
                let ED = {
                  timeToFirstByte: 0,
                  firstByteToFCP: DD.value,
                  loadState: La(ha())
                };
                if ("soft-navigation" !== DD.navigationType) {
                  if (DD.entries.length) {
                    const aD = oa(),
                      cD = DD.entries.at(-1);
                    if (aD) {
                      const mD = aD.responseStart,
                        kD = aD.activationStart || 0,
                        TD = Math.max(0, mD - kD);
                      ED = {
                        timeToFirstByte: TD,
                        firstByteToFCP: DD.value - TD,
                        loadState: La(DD.entries[0].startTime),
                        navigationEntry: aD,
                        fcpEntry: cD
                      }
                    }
                  }
                } else {
                  const cD = aD.u?.get(DD.navigationId);
                  cD && (ED = {
                    timeToFirstByte: 0,
                    firstByteToFCP: DD.value,
                    loadState: "complete",
                    navigationEntry: cD
                  })
                }
                return Object.assign(DD, {
                  attribution: ED
                })
              })(ED))
            }), ED)
          }((DD => {
            const {
              firstByteToFCP: ED,
              timeToFirstByte: aD,
              loadState: cD
            } = DD.attribution, mD = this.buildInitialValues(DD);
            this.addIfPresent(mD, "first_byte_to_fcp", ED), this.addIfPresent(mD, Qc, aD);
            const kD = this.buildInitialContext(DD);
            this.addIfPresent(kD, Hc, cD), this.pushMeasurement(mD, kD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureINP() {
          var DD;
          Mc((DD => {
            var ED;
            const {
              interactionTime: aD,
              presentationDelay: cD,
              inputDelay: mD,
              processingDuration: kD,
              nextPaintTime: TD,
              loadState: vD,
              interactionTarget: nD,
              interactionType: sD,
              totalScriptDuration: ID,
              totalStyleAndLayoutDuration: uD,
              totalPaintDuration: yD,
              totalUnattributedDuration: SD,
              longestScript: CD
            } = DD.attribution, FD = this.buildInitialValues(DD);
            this.addIfPresent(FD, "interaction_time", aD), this.addIfPresent(FD, "presentation_delay", cD), this.addIfPresent(FD, "input_delay", mD), this.addIfPresent(FD, "processing_duration", kD), this.addIfPresent(FD, "next_paint_time", TD), this.addNumberIfDefined(FD, "total_script_duration", ID), this.addNumberIfDefined(FD, "total_style_and_layout_duration", uD), this.addNumberIfDefined(FD, "total_paint_duration", yD), this.addNumberIfDefined(FD, "total_unattributed_duration", SD), this.addNumberIfDefined(FD, "longest_script_intersecting_duration", null === CD || void 0 === CD ? void 0 : CD.intersectingDuration);
            const jD = this.buildInitialContext(DD);
            this.addIfPresent(jD, Hc, vD), this.addIfPresent(jD, "interaction_target", nD), this.addIfPresent(jD, "interaction_type", sD), this.addIfPresent(jD, "longest_script_subpart", null === CD || void 0 === CD ? void 0 : CD.subpart), this.addIfPresent(jD, "longest_script_invoker_type", null === CD || void 0 === CD ? void 0 : CD.entry.invokerType), (null === (ED = this.webVitalConfig) || void 0 === ED ? void 0 : ED.trackAttributionSources) && (this.addIfPresent(jD, "longest_script_invoker", null === CD || void 0 === CD ? void 0 : CD.entry.invoker), this.addIfPresent(jD, "longest_script_source_url", null === CD || void 0 === CD ? void 0 : CD.entry.sourceURL), this.addIfPresent(jD, "longest_script_source_function_name", null === CD || void 0 === CD ? void 0 : CD.entry.sourceFunctionName), this.addIfPresent(jD, "longest_script_source_char_position", void 0 !== (null === CD || void 0 === CD ? void 0 : CD.entry.sourceCharPosition) ? String(CD.entry.sourceCharPosition) : void 0)), this.pushMeasurement(FD, jD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureLCP() {
          var DD;
          ! function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (ED = Object.assign({}, ED)).resourceBufferSize && (Nc = ED.resourceBufferSize);
            const aD = fa(ED, Ac),
              cD = new WeakMap;
            mc(ED) && (aD.u = new Map), aD.m = DD => {
                const aD = DD.element;
                if (aD) {
                  const mD = ED.generateTarget?.(aD) ?? ia(aD);
                  cD.set(DD, mD)
                } else DD.id && cD.set(DD, `#${DD.id}`)
              },
              function(DD) {
                let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  aD = !1;
                const cD = mc(ED);
                nc((() => {
                  let mD, kD = Ec(),
                    TD = ac("LCP");
                  const vD = fa(ED, Ac),
                    nD = (cD, vD, nD, sD, ID) => {
                      TD = ac("LCP", -1, cD, vD, nD, sD, ID), mD = Ua(DD, TD, Pc, ED.reportAllChanges), aD = !1, "soft-navigation" === cD && (kD = Ec(!0))
                    },
                    sD = DD => {
                      vD.u && DD.navigationId && kc(vD.u, DD), aD || mD(!0), nD("soft-navigation", DD.navigationId, DD.interactionId, DD.name, DD.startTime);
                      const ED = DD.getLargestInteractionContentfulPaint?.();
                      ED && ID([ED])
                    },
                    ID = DD => {
                      ED.reportAllChanges || cD || (DD = DD.slice(-1));
                      for (const ED of DD) {
                        if (!ED) continue;
                        if ("soft-navigation" === ED.entryType) {
                          sD(ED);
                          continue
                        }
                        let DD = 0,
                          aD = [],
                          cD = ED.startTime;
                        if ("largest-contentful-paint" === ED.entryType) DD = Math.max(ED.startTime - ga(), 0), vD.l(ED), aD = [ED];
                        else if ("interaction-contentful-paint" === ED.entryType) {
                          const mD = ED;
                          if (!TD.navigationId) continue;
                          if ("interactionId" in mD && mD.interactionId != TD.navigationInteractionId) continue;
                          cD = mD.largestContentfulPaint?.renderTime || 0, DD = Math.max(cD - ED.startTime, 0), mD.largestContentfulPaint && (vD.l(mD.largestContentfulPaint), aD = [mD.largestContentfulPaint])
                        }
                        cD < kD.firstHiddenTime && (TD.value = DD, TD.entries = aD, mD())
                      }
                    },
                    uD = ["largest-contentful-paint"];
                  cD && uD.push("interaction-contentful-paint", "soft-navigation");
                  const yD = cc(uD, ID);
                  if (yD) {
                    mD = Ua(DD, TD, Pc, ED.reportAllChanges);
                    const kD = ["keydown", "click", "visibilitychange"],
                      vD = DD => {
                        if (DD.isTrusted && !aD) {
                          const DD = TD.id;
                          Wc((() => {
                            if (!aD) {
                              if (!cD) {
                                yD.disconnect();
                                for (const DD of kD) removeEventListener(DD, vD, {
                                  capture: !0
                                })
                              }
                              DD === TD.id && (aD = !0, mD(!0))
                            }
                          }))
                        }
                      };
                    for (const DD of kD) addEventListener(DD, vD, {
                      capture: !0
                    });
                    Ya((cD => {
                      nD("back-forward-cache", TD.navigationId, TD.navigationInteractionId, TD.navigationURL, ha()), mD = Ua(DD, TD, Pc, ED.reportAllChanges), pa((() => {
                        TD.value = performance.now() - cD.timeStamp, aD = !0, mD(!0)
                      }))
                    }))
                  }
                }))
              }((ED => {
                DD((DD => {
                  let ED = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: DD.value
                  };
                  if (DD.entries.length) {
                    const mD = DD.entries.at(-1),
                      kD = DD => DD.name === mD.url && (DD.requestStart || DD.startTime) <= mD.startTime,
                      TD = mD.url && (Gc.findLast(kD) || performance.getEntriesByType("resource").findLast(kD));
                    let vD;
                    ED.target = cD.get(mD), ED.lcpEntry = mD, mD.url && (ED.url = mD.url), TD && (ED.lcpResourceEntry = TD);
                    let nD = 0,
                      sD = 0;
                    if ("soft-navigation" !== DD.navigationType ? (vD = oa(), nD = vD?.activationStart ?? 0, sD = vD?.responseStart ?? 0) : (nD = DD.navigationStartTime || 0, vD = aD.u?.get(DD.navigationId)), vD) {
                      const aD = Math.max(0, sD - nD),
                        cD = Math.max(aD, TD ? (TD.requestStart || TD.startTime) - nD : 0),
                        mD = Math.min(DD.value, Math.max(cD, TD ? TD.responseEnd - nD : 0));
                      ED = {
                        ...ED,
                        timeToFirstByte: aD,
                        resourceLoadDelay: cD - aD,
                        resourceLoadDuration: mD - cD,
                        elementRenderDelay: DD.value - mD,
                        navigationEntry: vD
                      }
                    }
                  }
                  return Object.assign(DD, {
                    attribution: ED
                  })
                })(ED))
              }), ED)
          }((DD => {
            var ED;
            const {
              elementRenderDelay: aD,
              resourceLoadDelay: cD,
              resourceLoadDuration: mD,
              timeToFirstByte: kD,
              target: TD,
              url: vD,
              lcpResourceEntry: nD
            } = DD.attribution, sD = this.buildInitialValues(DD);
            this.addIfPresent(sD, "element_render_delay", aD), this.addIfPresent(sD, "resource_load_delay", cD), this.addIfPresent(sD, "resource_load_duration", mD), this.addIfPresent(sD, Qc, kD);
            const ID = this.buildInitialContext(DD);
            this.addIfPresent(ID, "element", TD), (null === (ED = this.webVitalConfig) || void 0 === ED ? void 0 : ED.trackAttributionSources) && (this.addIfPresent(ID, "resource_url", vD), this.addIfPresent(ID, "resource_delivery_type", null === nD || void 0 === nD ? void 0 : nD.deliveryType), this.addIfPresent(ID, "resource_initiator_type", null === nD || void 0 === nD ? void 0 : nD.initiatorType)), this.pushMeasurement(sD, ID)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureTTFB() {
          var DD;
          ! function(DD) {
            ! function(DD) {
              let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const aD = mc(ED);
              let cD = ac("TTFB"),
                mD = Ua(DD, cD, tc, ED.reportAllChanges);
              Kc((() => {
                const kD = oa();
                if (kD) {
                  const TD = kD.responseStart;
                  cD.value = Math.max(TD - ga(), 0), cD.entries = [kD], mD(!0), Ya((() => {
                    cD = ac("TTFB", 0, "back-forward-cache", cD.navigationId, cD.navigationInteractionId, cD.navigationURL, ha()), mD = Ua(DD, cD, tc, ED.reportAllChanges), mD(!0)
                  })), aD && cc(["soft-navigation"], (aD => {
                    aD.forEach((aD => {
                      aD.navigationId && (cD = ac("TTFB", 0, "soft-navigation", aD.navigationId, aD.interactionId, aD.name, aD.startTime), cD.entries = [aD], mD = Ua(DD, cD, tc, ED.reportAllChanges), mD(!0))
                    }))
                  }), ED)
                }
              }))
            }((ED => {
              DD((DD => {
                const ED = DD.entries[0];
                let aD = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: ED
                };
                if (DD.entries.length && ED instanceof PerformanceNavigationTiming) {
                  const cD = ED.activationStart || 0,
                    mD = Math.max((ED.workerStart || ED.fetchStart || 0) - cD, 0),
                    kD = Math.max(ED.domainLookupStart - cD, 0),
                    TD = Math.max(ED.connectStart - cD, 0),
                    vD = Math.max(ED.connectEnd - cD, 0);
                  aD = {
                    waitingDuration: mD,
                    cacheDuration: kD - mD,
                    dnsDuration: TD - kD,
                    connectionDuration: vD - TD,
                    requestDuration: DD.value - vD,
                    navigationEntry: ED
                  }
                }
                return Object.assign(DD, {
                  attribution: aD
                })
              })(ED))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((DD => {
            const {
              dnsDuration: ED,
              connectionDuration: aD,
              requestDuration: cD,
              waitingDuration: mD,
              cacheDuration: kD
            } = DD.attribution, TD = this.buildInitialValues(DD);
            this.addIfPresent(TD, "dns_duration", ED), this.addIfPresent(TD, "connection_duration", aD), this.addIfPresent(TD, "request_duration", cD), this.addIfPresent(TD, "waiting_duration", mD), this.addIfPresent(TD, "cache_duration", kD);
            const vD = this.buildInitialContext(DD);
            this.pushMeasurement(TD, vD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        buildInitialValues(DD) {
          return {
            [DD.name.toLowerCase()]: DD.value,
            delta: DD.delta
          }
        }
        buildInitialContext(DD) {
          var ED;
          const aD = null !== (ED = DE("com.grafana.faro.lastNavigationId", ZD)) && void 0 !== ED ? ED : Ja;
          return {
            id: DD.id,
            rating: DD.rating,
            navigation_type: DD.navigationType,
            navigation_entry_id: aD
          }
        }
        pushMeasurement(DD, ED) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: DD
          }, {
            context: ED
          })
        }
        addIfPresent(DD, ED, aD) {
          aD && (DD[ED] = aD)
        }
        addNumberIfDefined(DD, ED, aD) {
          void 0 !== aD && (DD[ED] = aD)
        }
      },
      qc = class extends Ea {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = aa
        }
        initialize() {
          this.logDebug("Initializing"), new rc(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Bc = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Jc() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const ED of DD)
        if ("traceparent" === ED.name) {
          if (!Bc.test(ED.description)) continue;
          const [, DD, aD] = ED.description.split("-");
          if (null != DD && null != aD) return {
            traceId: DD,
            spanId: aD
          };
          break
        }
    }

    function Rc(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: aD,
        monoNow: cD
      } = ED;
      return Math.min(aD, aD - (cD - DD))
    }

    function Xc(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [aD, cD] of Object.entries(ED)) {
        const ED = DD[aD];
        return null != ED && (HD(cD) ? cD.includes(ED) : ED === cD)
      }
      return !0
    }

    function oc(DD) {
      const {
        connectEnd: ED,
        connectStart: aD,
        decodedBodySize: cD,
        domainLookupEnd: mD,
        domainLookupStart: kD,
        duration: TD,
        encodedBodySize: vD,
        fetchStart: nD,
        initiatorType: sD,
        name: ID,
        nextHopProtocol: uD,
        redirectEnd: yD,
        redirectStart: SD,
        renderBlockingStatus: CD,
        requestStart: FD,
        responseEnd: jD,
        responseStart: VD,
        responseStatus: eD,
        secureConnectionStart: bD,
        transferSize: WD,
        workerStart: wD
      } = DD;
      return {
        name: ID,
        httpHost: xc(ID),
        duration: ic(TD),
        tcpHandshakeTime: ic(ED - aD),
        dnsLookupTime: ic(mD - kD),
        tlsNegotiationTime: ic(ED - bD),
        responseStatus: ic(eD),
        redirectTime: ic(yD - SD),
        requestTime: ic(VD - FD),
        responseTime: ic(jD - VD),
        fetchTime: ic(jD - nD),
        serviceWorkerTime: ic(wD > 0 ? nD - wD : 0),
        decodedBodySize: ic(cD),
        encodedBodySize: ic(vD),
        cacheHitStatus: function() {
          let DD = "fullLoad";
          0 === WD ? cD > 0 && (DD = "cache") : null != eD ? 304 === eD && (DD = "conditionalFetch") : vD > 0 && WD < vD && (DD = "conditionalFetch");
          return DD
        }(),
        renderBlockingStatus: ic(CD),
        protocol: uD,
        initiatorType: sD,
        visibilityState: document.visibilityState,
        ttfb: ic(VD - FD),
        transferSize: ic(WD)
      }
    }

    function Lc(DD) {
      const {
        activationStart: ED,
        domComplete: aD,
        domContentLoadedEventEnd: cD,
        domContentLoadedEventStart: mD,
        domInteractive: kD,
        fetchStart: TD,
        loadEventEnd: vD,
        loadEventStart: nD,
        responseStart: sD,
        type: ID
      } = DD, uD = function() {
        var DD;
        return null != (null === (DD = performance.timing) || void 0 === DD ? void 0 : DD.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return IE(IE({}, oc(DD)), {}, {
        pageLoadTime: ic(aD - TD),
        documentParsingTime: ic(uD ? kD - uD : null),
        domProcessingTime: ic(aD - kD),
        domContentLoadHandlerTime: ic(cD - mD),
        onLoadTime: ic(vD - nD),
        ttfb: ic(Math.max(sD - (null !== ED && void 0 !== ED ? ED : 0), 0)),
        type: ID
      })
    }

    function xc(DD) {
      try {
        return new URL(DD).host || Ja
      } catch (ED) {
        return Ja
      }
    }

    function ic(DD) {
      return null == DD ? Ja : "number" === typeof DD ? Math.round(DD > 0 ? DD : 0).toString() : DD.toString()
    }
    const zc = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function fc(DD, ED, aD, cD, mD, kD, TD) {
      try {
        var vD = DD[kD](TD),
          nD = vD.value
      } catch (DD) {
        return void aD(DD)
      }
      vD.done ? ED(nD) : Promise.resolve(nD).then(cD, mD)
    }

    function lc(DD) {
      return function() {
        var ED = this,
          aD = arguments;
        return new Promise((function(cD, mD) {
          var kD = DD.apply(ED, aD);

          function TD(DD) {
            fc(kD, cD, mD, TD, vD, "next", DD)
          }

          function vD(DD) {
            fc(kD, cD, mD, TD, vD, "throw", DD)
          }
          TD(void 0)
        }))
      }
    }
    const hc = new ea;
    var Yc = class extends Ea {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = aa
      }
      initialize() {
        var DD = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let ED = !1;
        const aD = () => {
          ! function(DD) {
            if ("complete" === document.readyState) DD();
            else {
              const ED = () => {
                "complete" === document.readyState && (DD(), document.removeEventListener("readystatechange", ED))
              };
              document.addEventListener("readystatechange", ED)
            }
          }(lc((function*() {
            if (ED) return;
            const aD = DD.api.pushEvent,
              {
                faroNavigationId: cD
              } = yield function(DD) {
                let ED;
                const aD = new Promise((DD => {
                  ED = DD
                }));
                return new PerformanceObserver((aD => {
                  var cD;
                  const [mD] = aD.getEntries();
                  if (null == mD || pD(mD.name)) return;
                  const kD = mD.toJSON();
                  let TD = Jc(null === kD || void 0 === kD ? void 0 : kD.serverTiming);
                  const vD = null !== (cD = DE("com.grafana.faro.lastNavigationId", ZD)) && void 0 !== cD ? cD : Ja,
                    nD = IE(IE({}, Lc(kD)), {}, {
                      faroNavigationId: VE(),
                      faroPreviousNavigationId: vD
                    });
                  EE("com.grafana.faro.lastNavigationId", nD.faroNavigationId, ZD), DD("faro.performance.navigation", nD, void 0, {
                    spanContext: TD,
                    timestampOverwriteMs: Rc(kD.startTime)
                  }), ED(nD)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), aD
              }(aD);
            ED || null == cD || function(DD, ED, aD, cD) {
              const mD = cD.trackResources;
              new PerformanceObserver((cD => {
                const kD = cD.getEntries(),
                  TD = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const vD of kD) {
                  if (pD(vD.name)) continue;
                  null === aD || void 0 === aD || aD.notify({
                    type: "resource"
                  });
                  const cD = vD.toJSON();
                  let kD = Jc(null === cD || void 0 === cD ? void 0 : cD.serverTiming);
                  (null == mD && Xc(cD, zc) || mD) && ED("faro.performance.resource", IE(IE({}, oc(cD)), {}, {
                    faroNavigationId: DD,
                    faroResourceId: VE()
                  }), void 0, {
                    spanContext: kD,
                    timestampOverwriteMs: Rc(cD.startTime, TD)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(cD, aD, hc, DD.config)
          })))
        };
        this.cancelInitialization = () => {
          ED = !0, document.removeEventListener("prerenderingchange", aD)
        }, document.prerendering ? document.addEventListener("prerenderingchange", aD, {
          once: !0
        }) : aD()
      }
      destroy() {
        var DD;
        null === (DD = this.cancelInitialization) || void 0 === DD || DD.call(this), this.cancelInitialization = void 0
      }
    };
    const Uc = "data-faro-user-action-name",
      pc = Uc.replace(/-name$/, "-timeout"),
      gc = 1e3;

    function Zc(DD) {
      return `data-${(DD.startsWith("data-")?DD.slice(5):DD).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Oc(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fE;
      if (void 0 === DD) return ED;
      let cD = NaN;
      try {
        cD = "string" === typeof DD && "" === DD.trim() ? NaN : Number(DD)
      } catch (mD) {}
      return !Number.isFinite(cD) || cD <= 0 ? (aD(`initialActivityTimeout must be a finite number greater than zero; using ${ED} ms`), ED) : cD > 1e3 ? (aD(`initialActivityTimeout cannot exceed ${gc} ms; clamping to the maximum`), gc) : cD
    }

    function dc(DD, ED, aD) {
      return void 0 !== DD && window.clearTimeout(DD), window.setTimeout((() => {
        ED()
      }), aD)
    }

    function Dm(DD) {
      return DD.type === Va
    }
    let Em, am;

    function cm() {
      return Em || (Em = new ea), am || (am = new MutationObserver(((DD, ED) => {
        Em.notify({
          type: "dom-mutation"
        })
      })), am.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Em
    }
    const mm = "fetch",
      km = "xhr";
    let Tm, nm, sm, Im, um = !1;

    function ym() {
      if (Tm) return Tm;

      function DD(DD) {
        Tm.notify({
          type: ja,
          request: DD
        })
      }

      function ED(DD) {
        Tm.notify({
          type: Va,
          request: DD
        })
      }
      return Tm = new ea, um || (! function(DD) {
        let {
          onRequestEnd: ED,
          onRequestStart: aD
        } = DD;
        sm || (sm = window.fetch);
        window.fetch = function() {
          var DD, cD;
          const mD = null !== (DD = gD(arguments[0])) && void 0 !== DD ? DD : "",
            kD = pD(mD),
            TD = (null !== (cD = arguments[1]) && void 0 !== cD ? cD : {}).method,
            vD = VE();
          return kD || aD({
            url: mD,
            method: TD,
            requestId: vD,
            apiType: mm
          }), sm.apply(this, arguments).then((DD => (kD || ED({
            url: mD,
            method: TD,
            requestId: vD,
            apiType: mm
          }), DD))).catch((DD => {
            throw kD || ED({
              url: mD,
              method: TD,
              requestId: vD,
              apiType: mm
            }), DD
          }))
        }
      }({
        onRequestStart: DD,
        onRequestEnd: ED
      }), function(DD) {
        let {
          onRequestStart: ED,
          onRequestEnd: aD
        } = DD;
        nm || (nm = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const DD = arguments[1],
            cD = pD(DD),
            mD = arguments[0],
            kD = VE();
          this.addEventListener("loadstart", (function() {
            cD || ED({
              url: DD,
              method: mD,
              requestId: kD,
              apiType: km
            })
          })), this.addEventListener("load", (function() {
            cD || aD({
              url: DD,
              method: mD,
              requestId: kD,
              apiType: km
            })
          })), this.addEventListener("error", (function() {
            cD || aD({
              url: DD,
              method: mD,
              requestId: kD,
              apiType: km
            })
          })), this.addEventListener("abort", (function() {
            cD || aD({
              url: DD,
              method: mD,
              requestId: kD,
              apiType: km
            })
          })), nm.apply(this, arguments)
        }
      }({
        onRequestStart: DD,
        onRequestEnd: ED
      }), um = !0), Tm
    }
    let Sm, Cm = !1;
    let Fm = function(DD) {
      return DD[DD.Started = 0] = "Started", DD[DD.Halted = 1] = "Halted", DD[DD.Cancelled = 2] = "Cancelled", DD[DD.Ended = 3] = "Ended", DD
    }({});
    var jm = class {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = DD, this.logDebug = ED, this.initialActivityTimeout = aD, this.http = ym(), this.dom = cm(), this.perf = (Im || (Im = new ea), Cm || (Sm = hc.subscribe((DD => {
          "resource" === DD.type && Im.notify({
            type: "resource-entry"
          })
        })), Cm = !0), Im), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new ea).merge(this.http, this.dom, this.perf).takeWhile((() => [Fm.Started, Fm.Halted].includes(this.userAction.getState()))).filter((DD => !!(this.userAction.getState() !== Fm.Halted || Dm(DD) && this.runningRequests.has(DD.request.requestId)))).subscribe((DD => {
          (function(DD) {
            return DD.type === ja
          })(DD) && this.runningRequests.set(DD.request.requestId, DD.request), Dm(DD) && this.runningRequests.delete(DD.request.requestId), Dm(DD) ? this.userAction.getState() === Fm.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((DD => [Fm.Ended, Fm.Cancelled].includes(DD))).first().subscribe((() => this.cleanup())), this.startupTid = dc(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Fm.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Fm.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = dc(this.haltTid, (() => {
          this.userAction.getState() === Fm.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var DD, ED;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (DD = this.allMonitorsSub) || void 0 === DD || DD.unsubscribe(), null === (ED = this.stateSub) || void 0 === ED || ED.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(DD) {
        void 0 !== DD && window.clearTimeout(DD)
      }
    };

    function Vm(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fE;
      var aD;
      const {
        api: cD,
        config: mD,
        internalLogger: kD
      } = DD, TD = Oc(null === (aD = mD.userActionsInstrumentation) || void 0 === aD ? void 0 : aD.initialActivityTimeout, 100, ED);
      return {
        processUserEvent: function(DD) {
          var ED, aD;
          const kD = null !== (ED = null === (aD = mD.userActionsInstrumentation) || void 0 === aD ? void 0 : aD.dataAttributeName) && void 0 !== ED ? ED : Uc,
            TD = DD.target;
          if (!(TD instanceof Element)) return;
          const vD = function(DD, ED) {
              let aD = DD;
              for (; aD;) {
                if (aD.hasAttribute(ED)) return aD;
                aD = aD.parentElement
              }
              return null
            }(TD, Zc(kD)),
            nD = function(DD, ED) {
              if (!DD) return;
              const aD = function(DD) {
                  return Zc(DD).slice(5).replace(/-(.)/g, ((DD, ED) => ED.toUpperCase()))
                }(ED),
                cD = DD.dataset;
              for (const mD in cD)
                if (mD === aD) return cD[mD]
            }(vD, kD);
          if (!vD || !nD) return;
          const sD = function(DD, ED) {
            const aD = DD.getAttribute(function(DD) {
              const ED = Zc(DD);
              return ED.endsWith("-name") ? `${ED.slice(0,-5)}-timeout` : `${ED}-timeout`
            }(ED));
            return null === aD ? void 0 : Number(aD)
          }(vD, kD);
          cD.startUserAction(nD, {}, {
            triggerName: DD.type,
            initialActivityTimeout: sD
          })
        },
        processUserActionStarted: function(DD, aD) {
          const cD = DD,
            mD = Oc(aD, TD, ED);
          new jm(cD, kD.debug, mD).attach()
        }
      }
    }
    const em = "user_action_start",
      bm = {
        Normal: "normal",
        Critical: "critical"
      };
    var Wm = class {
        constructor() {
          this.buffer = []
        }
        addItem(DD) {
          this.buffer.push(DD)
        }
        flushBuffer(DD) {
          if (KD(DD))
            for (const ED of this.buffer) DD(ED);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      wm = class extends ea {
        constructor(DD) {
          let {
            name: ED,
            parentId: aD,
            trigger: cD,
            transports: mD,
            attributes: kD,
            trackUserActionsExcludeItem: TD,
            importance: vD = bm.Normal,
            pushEvent: nD
          } = DD;
          super(), this.name = ED, this.attributes = kD, this.id = VE(), this.trigger = cD, this.parentId = null !== aD && void 0 !== aD ? aD : this.id, this.trackUserActionsExcludeItem = TD, this.importance = vD, this._pushEvent = nD, this._itemBuffer = new Wm, this._transports = mD, this._state = 0, this._start()
        }
        addItem(DD) {
          return 0 === this._state && (this._itemBuffer.addItem(DD), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = yE(), this._startTimeMono = SE())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((DD => {
            this._transports.execute(DD)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const DD = yE(),
            ED = SE() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((DD => {
            if (function(DD, ED) {
                return (null === ED || void 0 === ED ? void 0 : ED(DD)) || "measurement" === DD.type && "web-vitals" === DD.payload.type
              }(DD, this.trackUserActionsExcludeItem)) return void this._transports.execute(DD);
            const ED = OE(OE({}, DD), {}, {
              payload: OE(OE({}, DD.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(ED)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", OE({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: DD.toString(),
            userActionDuration: ED.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, RE(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: DD => (DD.action = {
              id: this.id,
              name: this.name
            }, DD)
          })
        }
        getState() {
          return this._state
        }
      };
    const Mm = new ea;

    function Am(DD, ED) {
      return !!DD && (0 === (null === DD || void 0 === DD ? void 0 : DD.getState()) && (DD.addItem(ED), !0))
    }
    var Pm = class extends Ea {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = aa
        }
        initialize() {
          const {
            processUserEvent: DD,
            processUserActionStarted: ED
          } = Vm(FD, (DD => this.logWarn(DD)));
          this._processUserEvent = DD, this._processKeydown = ED => {
            [" ", "Enter"].includes(ED.key) && DD(ED)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Mm.subscribe((DD => {
            let {
              type: aD,
              userAction: cD,
              initialActivityTimeout: mD
            } = DD;
            "user_action_start" === aD && ED(cD, mD)
          }))
        }
        destroy() {
          var DD;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (DD = this._userActionSub) || void 0 === DD || DD.unsubscribe()
        }
      },
      Nm = class extends Ea {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = aa, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(DD) {
          const ED = {
            blockedURI: DD.blockedURI,
            columnNumber: DD.columnNumber,
            disposition: DD.disposition,
            documentURI: DD.documentURI,
            effectiveDirective: DD.effectiveDirective,
            lineNumber: DD.lineNumber,
            originalPolicy: DD.originalPolicy,
            referrer: DD.referrer,
            sample: DD.sample,
            sourceFile: DD.sourceFile,
            statusCode: DD.statusCode,
            violatedDirective: DD.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", RE(ED))
        }
      };
    var Gm = class extends ea {
      constructor(DD, ED) {
        var aD, cD, mD, kD;
        super(), this._tracking = !1, this.eventsObservable = DD, this._options = {
          inactivityMs: null !== (aD = null === ED || void 0 === ED ? void 0 : ED.inactivityMs) && void 0 !== aD ? aD : 100,
          drainTimeoutMs: null !== (cD = null === ED || void 0 === ED ? void 0 : ED.drainTimeoutMs) && void 0 !== cD ? cD : 1e4,
          isOperationStart: null !== (mD = null === ED || void 0 === ED ? void 0 : ED.isOperationStart) && void 0 !== mD ? mD : () => {},
          isOperationEnd: null !== (kD = null === ED || void 0 === ED ? void 0 : ED.isOperationEnd) && void 0 !== kD ? kD : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((DD => {
          var ED;
          this._lastEventTime = SE(), null === (ED = this._currentEvents) || void 0 === ED || ED.push(DD);
          const aD = this._options.isOperationStart(DD);
          var cD;
          aD && (null === (cD = this._activeOperations) || void 0 === cD || cD.set(aD, !0));
          const mD = this._options.isOperationEnd(DD);
          var kD;
          mD && (null === (kD = this._activeOperations) || void 0 === kD || kD.delete(mD));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = SE(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let DD;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), DD = this.hasActiveOperations() ? SE() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: DD
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = tm(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = tm(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(DD) {
        DD && clearTimeout(DD)
      }
    };

    function tm(DD, ED, aD) {
      return DD && clearTimeout(DD), DD = setTimeout((() => {
        ED()
      }), aD)
    }
    let Km;
    const Hm = new Set,
      Qm = new Map;
    let rm, qm, Bm, Jm, Rm, Xm, om, Lm, xm = !1;
    var im = class extends Ea {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = aa
      }
      initialize() {
        const DD = ym(),
          ED = cm(),
          aD = function() {
            function DD(DD, ED) {
              const aD = null !== ED && void 0 !== ED ? ED : location.href;
              aD !== qm && (rm.notify({
                type: "url-change",
                from: qm,
                to: aD,
                trigger: DD
              }), qm = aD)
            }
            if (rm || (rm = new ea, qm = location.href), !xm)
              if ("navigation" in window && "NavigateEvent" in window) {
                om = ED => {
                  try {
                    const aD = null === ED || void 0 === ED ? void 0 : ED.destination;
                    (null === aD || void 0 === aD ? void 0 : aD.sameDocument) && "string" === typeof aD.url && DD("navigate", aD.url)
                  } catch (aD) {}
                }, window.navigation.addEventListener("navigate", om);
                const ED = window.NavigateEvent;
                ED && ED.prototype && "function" === typeof ED.prototype.intercept && (Lm || (Lm = ED.prototype.intercept), ED.prototype.intercept = function(ED) {
                  try {
                    const ED = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      aD = null === this || void 0 === this ? void 0 : this.destination;
                    ED && aD && !1 === aD.sameDocument && "string" === typeof aD.url && DD("navigate-intercept", aD.url)
                  } catch (aD) {}
                  return Lm.call(this, ED)
                }), xm = !0
              } else Bm || (Bm = window.history.pushState), window.history.pushState = function() {
                for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
                const mD = Bm.apply(window.history, aD);
                return DD("pushState"), mD
              }, Jm || (Jm = window.history.replaceState), window.history.replaceState = function() {
                for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
                const mD = Jm.apply(window.history, aD);
                return DD("replaceState"), mD
              }, Rm = () => DD("popstate"), Xm = () => DD("hashchange"), window.addEventListener("popstate", Rm), window.addEventListener("hashchange", Xm), xm = !0;
            return rm
          }(),
          cD = (mD = ["pointerdown", "keydown"], Km || (Km = new ea), mD.forEach((DD => {
            if (!Hm.has(DD)) {
              const ED = () => {
                Km.notify({
                  type: "interaction",
                  name: DD
                })
              };
              window.addEventListener(DD, ED), Hm.add(DD), Qm.set(DD, ED)
            }
          })), Km);
        var mD;
        const kD = new Gm((new ea).merge(DD, ED, aD), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: DD => function(DD) {
            return DD.type === ja
          }(DD) ? DD.request.requestId : void 0,
          isOperationEnd: DD => function(DD) {
            return DD.type === Va
          }(DD) ? DD.request.requestId : void 0
        });
        kD.filter((DD => "tracking-ended" === DD.message)).subscribe((DD => {
          var ED, aD;
          if ((null === (ED = DD.events) || void 0 === ED ? void 0 : ED.some((DD => "url-change" === DD.type))) && (null === (aD = DD.events) || void 0 === aD ? void 0 : aD.some((DD => "dom-mutation" === DD.type)))) {
            var cD;
            const ED = null === (cD = DD.events) || void 0 === cD ? void 0 : cD.find((DD => "url-change" === DD.type));
            FD.api.pushEvent("faro.navigation", {
              fromUrl: null === ED || void 0 === ED ? void 0 : ED.from,
              toUrl: null === ED || void 0 === ED ? void 0 : ED.to,
              sameDocument: String(!0),
              duration: DD.duration
            })
          }
        })), cD.subscribe((() => {
          kD.startTracking()
        }))
      }
    };

    function zm() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ED = [new Pm, new Ba, new qc, new ca, new Ra, new im];
      return !1 !== DD.enablePerformanceInstrumentation && ED.unshift(new Yc), !1 !== DD.enableContentSecurityPolicyInstrumentation && ED.push(new Nm), !1 !== DD.captureConsole && ED.push(new ra), ED
    }
    var fm = aD(11202);
    let lm, hm;

    function Ym() {
      const DD = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return lm === DD && hm || (hm = new fm.UAParser(DD).getResult(), lm = DD), hm
    }
    const Um = () => {
        const {
          browser: DD,
          os: ED,
          ua: aD
        } = Ym(), {
          name: cD,
          version: mD
        } = DD, {
          name: kD,
          version: TD
        } = ED, vD = navigator.language, nD = aD.includes("Mobi"), sD = function() {
          if (!cD || !mD) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== cD && void 0 !== cD ? cD : Ja,
            version: null !== mD && void 0 !== mD ? mD : Ja,
            os: `${null!==kD&&void 0!==kD?kD:Ja} ${null!==TD&&void 0!==TD?TD:Ja}`,
            userAgent: null !== aD && void 0 !== aD ? aD : Ja,
            language: null !== vD && void 0 !== vD ? vD : Ja,
            mobile: nD,
            brands: null !== sD && void 0 !== sD ? sD : Ja,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      pm = () => {
        const {
          name: DD,
          version: ED
        } = Ym().os;
        if (!DD && !ED) return {};
        const aD = {};
        return DD && (aD.name = DD), ED && (aD.version = ED), {
          os: aD
        }
      };

    function gm(DD) {
      var ED, aD, cD;
      return {
        id: null !== (ED = null === (aD = FD.config) || void 0 === aD || null === (aD = aD.sessionTracking) || void 0 === aD || null === (cD = aD.generateSessionId) || void 0 === cD ? void 0 : cD.call(aD)) && void 0 !== ED ? ED : VE(),
        attributes: DD
      }
    }
    const Zm = () => ({
      sdk: {
        name: "faro-web",
        version: aa
      }
    });
    var Om = class extends Da {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let dm = function(DD) {
      return DD.EXCEPTION = "exception", DD.LOG = "log", DD.MEASUREMENT = "measurement", DD.TRACE = "trace", DD.EVENT = "event", DD
    }({});
    const Dk = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Ek(DD, ED) {
      var aD, cD;
      if (void 0 === ED) return DD;
      if (void 0 === DD) return {
        resourceSpans: ED
      };
      const mD = null === (aD = DD.resourceSpans) || void 0 === aD ? void 0 : aD[0];
      if (void 0 === mD) return DD;
      const kD = (null === mD || void 0 === mD ? void 0 : mD.scopeSpans) || [],
        TD = (null === ED || void 0 === ED || null === (cD = ED[0]) || void 0 === cD ? void 0 : cD.scopeSpans) || [];
      return OE(OE({}, DD), {}, {
        resourceSpans: [OE(OE({}, mD), {}, {
          scopeSpans: [...kD, ...TD]
        })]
      })
    }

    function ak(DD) {
      let ED = {
        meta: {}
      };
      return void 0 !== DD[0] && (ED.meta = DD[0].meta), DD.forEach((DD => {
        switch (DD.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const aD = Dk[DD.type],
              cD = ED[aD];
            ED = OE(OE({}, ED), {}, {
              [aD]: void 0 === cD ? [DD.payload] : [...cD, DD.payload]
            });
            break
          }
          case "trace":
            ED = OE(OE({}, ED), {}, {
              traces: Ek(ED.traces, DD.payload.resourceSpans)
            })
        }
      })), ED
    }
    var ck = class extends Om {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = DD, this.name = "@grafana/faro-web-sdk:transport-console", this.version = aa
      }
      send(DD) {
        var ED;
        return this.unpatchedConsole[null !== (ED = this.options.level) && void 0 !== ED ? ED : ba.DEBUG]("New event", ak([DD]))
      }
    };
    const mk = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      kk = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Tk = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      vk = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      nk = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      sk = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Ik(DD) {
      let {
        weekday: ED,
        day: aD,
        month: cD,
        year: mD,
        hour: kD,
        minute: TD,
        second: vD
      } = DD;
      if (mD < 1900 || aD < 1 || kD > 23 || TD > 59 || vD > 60) return;
      const nD = 60 === vD,
        sD = new Date(0);
      return sD.setUTCFullYear(mD, cD, aD), sD.setUTCHours(kD, TD, nD ? 59 : vD, 0), sD.getUTCDay() === ED && sD.getUTCDate() === aD && sD.getUTCMonth() === cD && sD.getUTCFullYear() === mD && sD.getUTCHours() === kD && sD.getUTCMinutes() === TD && sD.getUTCSeconds() === (nD ? 59 : vD) ? sD.getTime() + (nD ? 1e3 : 0) : void 0
    }
    var uk = class {
      constructor(DD) {
        this.options = DD, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var DD = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const ED = this.sequence++;
        let aD = !1;
        return {
          deliver: function() {
            var aD = lc((function*(aD) {
              const cD = DD.options.getNow();
              let mD, kD = 0;
              for (;;) {
                var TD, vD, nD;
                const sD = DD.options.retry.maxAttempts - kD,
                  ID = yield DD.runAttempt((() => aD(sD, DD.unloading)), kD > 0);
                if (kD += ID.attemptsMade, "success" === ID.kind) return {
                  kind: "success",
                  attempts: kD,
                  elapsedTimeMs: DD.options.getNow() - cD
                };
                if (mD = ID.failure, "terminal" === ID.kind || DD.unloading) return {
                  kind: "terminal",
                  attempts: kD,
                  elapsedTimeMs: DD.options.getNow() - cD,
                  failure: mD
                };
                if (kD >= DD.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: kD,
                  elapsedTimeMs: DD.options.getNow() - cD,
                  failure: mD,
                  reason: "retries-exhausted"
                };
                if (null != ID.retryAfterMs && ID.retryAfterMs > DD.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: kD,
                  elapsedTimeMs: DD.options.getNow() - cD,
                  failure: mD,
                  reason: "retry-after-too-long"
                };
                const uD = Math.min(null !== (TD = ID.retryAfterMs) && void 0 !== TD ? TD : DD.options.retry.initialBackoffMs * Math.pow(DD.options.retry.backoffMultiplier, kD - 1), DD.options.retry.maxBackoffMs);
                if (null === (vD = (nD = DD.options).onRetry) || void 0 === vD || vD.call(nD, uD, kD + 1), yield DD.waitForTurn(ED, uD)) {
                  const ED = DD.options.retry.maxAttempts - kD,
                    mD = yield DD.runAttempt((() => aD(ED, !0)));
                  return kD += mD.attemptsMade, {
                    kind: "success" === mD.kind ? "success" : "terminal",
                    attempts: kD,
                    elapsedTimeMs: DD.options.getNow() - cD,
                    failure: "success" === mD.kind ? void 0 : mD.failure
                  }
                }
              }
            }));
            return function(DD) {
              return aD.apply(this, arguments)
            }
          }(),
          release: () => {
            aD || (aD = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const DD = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const ED of DD) ED.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((aD, cD) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const ED = () => {
                this.inProgress--, this.runNextAttempt()
              };
              DD().then((DD => {
                ED(), aD(DD)
              }), (DD => {
                ED(), cD(DD)
              }))
            },
            isRedelivery: ED
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const DD = this.options.getNow(),
            ED = this.attemptQueue.findIndex((ED => {
              let {
                isRedelivery: aD
              } = ED;
              return this.unloading || !aD || DD >= this.nextSendAt
            }));
          if (ED < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - DD)));
          const [aD] = this.attemptQueue.splice(ED, 1);
          aD.isRedelivery && !this.unloading && (this.nextSendAt = DD + 1), aD.run()
        }
      }
      waitForTurn(DD, ED) {
        const aD = Math.min(ED * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((ED => {
          this.waiting.push({
            sequence: DD,
            readyAt: this.options.getNow() + aD,
            resolve: ED
          }), this.waiting.sort(((DD, ED) => DD.readyAt === ED.readyAt ? DD.sequence - ED.sequence : DD.readyAt - ED.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const DD = this.waiting[0],
          ED = DD.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const ED = this.waiting.indexOf(DD);
          ED >= 0 && this.waiting.splice(ED, 1), DD.resolve(!1), this.scheduleNext()
        }), Math.max(0, ED - this.options.getNow()))
      }
    };

    function yk(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if ({}.hasOwnProperty.call(DD, cD)) {
            if (ED.includes(cD)) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.includes(aD) || {}.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function Sk(DD) {
      const {
        size: ED,
        concurrency: aD
      } = DD, cD = [];
      let mD = 0;
      const kD = () => {
        if (mD < aD && cD.length) {
          const {
            producer: DD,
            resolve: ED,
            reject: aD
          } = cD.shift();
          mD++, DD().then((DD => {
            mD--, kD(), ED(DD)
          }), (DD => {
            mD--, kD(), aD(DD)
          }))
        }
      };
      return {
        add: DD => {
          if (cD.length + mD >= ED) throw new Error("Task buffer full");
          return new Promise(((ED, aD) => {
            cD.push({
              producer: DD,
              resolve: ED,
              reject: aD
            }), kD()
          }))
        }
      }
    }
    const Ck = ["headers"],
      Fk = ["keepalive", "signal"],
      jk = new Set([408, 425, 429, 500, 502, 503, 504]),
      Vk = new Set([429, 503]);
    let ek = 0,
      bk = 0;
    var Wk = class extends Error {};
    var wk = class extends Om {
      constructor(DD) {
        var ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD;
        super(), this.options = DD, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = aa, this.pendingCustomSends = 0, this.getNow = null !== (ED = DD.getNow) && void 0 !== ED ? ED : Date.now, this.requestTimeoutMs = null !== (aD = DD.requestTimeoutMs) && void 0 !== aD ? aD : 1e4, this.compressionEnabled = null !== (cD = DD.requestCompression) && void 0 !== cD && cD && "undefined" !== typeof CompressionStream, DD.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new uk({
          bufferSize: null !== (mD = DD.bufferSize) && void 0 !== mD ? mD : 30,
          concurrency: null !== (kD = DD.concurrency) && void 0 !== kD ? kD : 5,
          retry: {
            maxAttempts: null !== (TD = null === (vD = DD.retry) || void 0 === vD ? void 0 : vD.maxAttempts) && void 0 !== TD ? TD : 3,
            initialBackoffMs: null !== (nD = null !== (sD = null === (ID = DD.retry) || void 0 === ID ? void 0 : ID.initialBackoffMs) && void 0 !== sD ? sD : DD.defaultRateLimitBackoffMs) && void 0 !== nD ? nD : 1e3,
            maxBackoffMs: null !== (uD = null === (yD = DD.retry) || void 0 === yD ? void 0 : yD.maxBackoffMs) && void 0 !== uD ? uD : 3e4,
            backoffMultiplier: null !== (SD = null === (CD = DD.retry) || void 0 === CD ? void 0 : CD.backoffMultiplier) && void 0 !== SD ? SD : 2
          },
          getNow: this.getNow,
          getRandom: null !== (FD = DD.getRandom) && void 0 !== FD ? FD : Math.random,
          onRetry: (DD, ED) => {
            this.logDebug(`Retrying failed request after ${DD}ms. Attempt ${ED}.`)
          }
        }), this.customPromiseBuffer = Sk({
          size: null !== (jD = DD.bufferSize) && void 0 !== jD ? jD : 30,
          concurrency: null !== (VD = DD.concurrency) && void 0 !== VD ? VD : 5
        }), this.defaultPromiseBuffer = {
          add: DD => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(DD);
            const ED = this.deliveryQueue.reserve();
            if (!ED) throw new Error("Task buffer full");
            return this.runBufferedTask(ED, DD)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (DD => {
          DD.persisted && this.deliveryQueue.resume()
        })))
      }
      send(DD) {
        var ED = this;
        return lc((function*() {
          const aD = ED.promiseBuffer;
          if (aD !== ED.defaultPromiseBuffer || aD.add !== ED.defaultBufferAdd) {
            ED.pendingCustomSends++;
            try {
              yield aD.add((() => ED.deliver(DD)))
            } catch (cD) {
              ED.logError("Permanent delivery failure", {
                error: cD,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              ED.pendingCustomSends--
            }
          } else yield ED.deliver(DD)
        }))()
      }
      runBufferedTask(DD, ED) {
        return lc((function*() {
          let aD;
          try {
            return yield DD.deliver(lc((function*() {
              return aD = yield ED(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), aD
          } finally {
            DD.release()
          }
        }))()
      }
      deliver(DD) {
        var ED = this;
        return lc((function*() {
          const aD = ED.deliveryQueue.reserve();
          if (aD) try {
            const cD = yield ED.prepareRequest(DD), mD = yield aD.deliver(((DD, aD) => ED.performAttempt(cD, DD, aD)));
            "terminal" === mD.kind && ED.logError("retries-exhausted" === mD.reason ? "Delivery retries exhausted" : "Permanent delivery failure", IE(IE({}, mD.failure), {}, {
              reason: mD.reason,
              attempts: mD.attempts,
              elapsedTimeMs: mD.elapsedTimeMs
            }))
          } catch (cD) {
            ED.logError("Permanent delivery failure", {
              error: cD,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            aD.release()
          } else ED.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var DD;
        return [this.options.url].concat(null !== (DD = this.config.ignoreUrls) && void 0 !== DD ? DD : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(DD) {
        var ED = this;
        return lc((function*() {
          var aD, cD;
          const mD = ak(DD),
            kD = null === (aD = mD.meta.session) || void 0 === aD ? void 0 : aD.id,
            TD = JSON.stringify(mD),
            vD = null !== (cD = ED.options.requestOptions) && void 0 !== cD ? cD : {},
            {
              headers: nD = {}
            } = vD,
            sD = yk(vD, Ck),
            {
              keepalive: ID,
              signal: uD
            } = sD,
            yD = yk(sD, Fk),
            SD = {};
          for (const [DD, ED] of Object.entries(nD)) SD[DD] = "function" === typeof ED ? yield ED(): ED;
          let CD = TD,
            FD = function(DD) {
              return "undefined" === typeof TextEncoder ? DD.length : (new TextEncoder).encode(DD).byteLength
            }(TD);
          const jD = {};
          return ED.compressionEnabled && (CD = yield ED.compress(TD), FD = CD.size, jD["Content-Encoding"] = "gzip"), {
            bodySize: FD,
            sessionId: kD,
            requestInit: IE({
              method: "POST",
              headers: IE(IE(IE(IE(IE({
                "Content-Type": "application/json"
              }, jD), SD), ED.options.apiKey ? {
                "x-api-key": ED.options.apiKey
              } : {}), kD ? {
                "x-faro-session-id": kD
              } : {}), {}, {
                "Idempotency-Key": VE(20)
              }),
              body: CD
            }, yD)
          }
        }))()
      }
      performAttempt(DD, ED, aD) {
        var cD = this;
        return lc((function*() {
          var mD;
          const kD = null === (mD = cD.options.requestOptions) || void 0 === mD ? void 0 : mD.signal;
          if (null === kD || void 0 === kD ? void 0 : kD.aborted) return {
            kind: "terminal",
            failure: {
              error: kD.reason
            },
            attemptsMade: 0
          };
          let TD = 0;
          try {
            var vD;
            const mD = yield cD.fetchWithKeepaliveFallback(DD.requestInit, DD.bodySize, !!aD || (null === (vD = cD.options.requestOptions) || void 0 === vD ? void 0 : vD.keepalive), ED, (() => TD++));
            if (cD.handleResponse(mD, DD.sessionId), mD.status >= 200 && mD.status < 300) return {
              kind: "success",
              attemptsMade: TD
            };
            const kD = {
              status: mD.status
            };
            return !jk.has(mD.status) || aD ? {
              kind: "terminal",
              failure: kD,
              attemptsMade: TD
            } : {
              kind: "retry",
              failure: kD,
              attemptsMade: TD,
              retryAfterMs: Vk.has(mD.status) ? cD.getRetryAfterDelayMs(mD) : void 0
            }
          } catch (nD) {
            const DD = {
              error: nD
            };
            return (null === kD || void 0 === kD ? void 0 : kD.aborted) || !cD.isFetchNetworkError(nD) || aD ? {
              kind: "terminal",
              failure: DD,
              attemptsMade: TD
            } : {
              kind: "retry",
              failure: DD,
              attemptsMade: TD
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(DD, ED, aD, cD, mD) {
        var kD = this;
        return lc((function*() {
          const TD = kD.getNow(),
            vD = kD.reserveKeepalive(ED, aD);
          try {
            return yield kD.fetchWithTimeout(IE(IE({}, DD), {}, {
              keepalive: vD.keepalive
            }), kD.requestTimeoutMs, mD)
          } catch (sD) {
            var nD;
            if (vD.keepalive && cD > 1 && kD.isFetchNetworkError(sD) && !(sD instanceof Wk) && !(null === (nD = kD.options.requestOptions) || void 0 === nD || null === (nD = nD.signal) || void 0 === nD ? void 0 : nD.aborted)) {
              kD.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const ED = kD.requestTimeoutMs - (kD.getNow() - TD);
              return kD.fetchWithTimeout(IE(IE({}, DD), {}, {
                keepalive: !1
              }), ED, mD)
            }
            throw sD
          } finally {
            vD.release()
          }
        }))()
      }
      fetchWithTimeout(DD, ED, aD) {
        var cD = this;
        return lc((function*() {
          var mD;
          const kD = null === (mD = cD.options.requestOptions) || void 0 === mD ? void 0 : mD.signal;
          if (cD.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return aD(), fetch(cD.options.url, IE(IE({}, DD), {}, {
            signal: kD
          }));
          if (ED <= 0) throw new Wk("Request timed out");
          const TD = new AbortController,
            vD = () => TD.abort(null === kD || void 0 === kD ? void 0 : kD.reason);
          null === kD || void 0 === kD || kD.addEventListener("abort", vD, {
            once: !0
          });
          let nD = !1;
          const sD = setTimeout((() => {
            nD = !0, TD.abort()
          }), ED);
          try {
            return aD(), yield fetch(cD.options.url, IE(IE({}, DD), {}, {
              signal: TD.signal
            }))
          } catch (ID) {
            if (nD && !(null === kD || void 0 === kD ? void 0 : kD.aborted)) throw new Wk("Request timed out");
            throw ID
          } finally {
            clearTimeout(sD), null === kD || void 0 === kD || kD.removeEventListener("abort", vD)
          }
        }))()
      }
      getRetryAfterDelayMs(DD) {
        const ED = DD.headers.get("Retry-After");
        if (!ED) return;
        if (/^\d+$/.test(ED)) {
          const DD = 1e3 * Number(ED);
          return Number.isFinite(DD) ? DD : Number.POSITIVE_INFINITY
        }
        const aD = this.getNow(),
          cD = function(DD, ED) {
            const aD = mk.exec(DD);
            if (aD) {
              const [, DD, ED, cD, mD, kD, TD, vD] = aD;
              return Ik({
                weekday: vk.indexOf(DD),
                day: Number(ED),
                month: sk.indexOf(cD),
                year: Number(mD),
                hour: Number(kD),
                minute: Number(TD),
                second: Number(vD)
              })
            }
            const cD = kk.exec(DD);
            if (cD) {
              const [, DD, aD, TD, vD, nD, sD, ID] = cD, uD = new Date(ED);
              if (Number.isNaN(uD.getTime())) return;
              const yD = uD.getUTCFullYear();
              let SD = 100 * Math.floor(yD / 100) + Number(vD);
              SD < yD && (SD += 100);
              const CD = sk.indexOf(TD),
                FD = {
                  month: CD,
                  day: Number(aD),
                  hour: Number(nD),
                  minute: Number(sD),
                  second: Number(ID),
                  millisecond: 0
                },
                jD = {
                  month: uD.getUTCMonth(),
                  day: uD.getUTCDate(),
                  hour: uD.getUTCHours(),
                  minute: uD.getUTCMinutes(),
                  second: uD.getUTCSeconds(),
                  millisecond: uD.getUTCMilliseconds()
                };
              return (SD > yD + 50 || SD === yD + 50 && (kD = jD, ((mD = FD).month - kD.month || mD.day - kD.day || mD.hour - kD.hour || mD.minute - kD.minute || mD.second - kD.second || mD.millisecond - kD.millisecond) > 0)) && (SD -= 100), Ik({
                weekday: nk.indexOf(DD),
                day: Number(aD),
                month: CD,
                year: SD,
                hour: Number(nD),
                minute: Number(sD),
                second: Number(ID)
              })
            }
            var mD, kD;
            const TD = Tk.exec(DD);
            if (!TD) return;
            const [, vD, nD, sD, ID, uD, yD, SD, CD] = TD;
            return Ik({
              weekday: vk.indexOf(vD),
              day: Number(null !== sD && void 0 !== sD ? sD : ID),
              month: sk.indexOf(nD),
              year: Number(CD),
              hour: Number(uD),
              minute: Number(yD),
              second: Number(SD)
            })
          }(ED, aD);
        return null == cD ? void 0 : Math.max(0, cD - aD)
      }
      reserveKeepalive(DD, ED) {
        if (!1 === ED || DD > 6e4 || ek + DD > 6e4 || bk >= 9) return {
          keepalive: !1,
          release: fE
        };
        ek += DD, bk++;
        let aD = !1;
        return {
          keepalive: !0,
          release: () => {
            aD || (aD = !0, ek -= DD, bk--)
          }
        }
      }
      handleResponse(DD, ED) {
        202 === DD.status && "invalid" === DD.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), ED), DD.text().catch(fE)
      }
      isFetchNetworkError(DD) {
        return DD instanceof TypeError || DD instanceof Wk || DD instanceof DOMException && "AbortError" === DD.name
      }
      compress(DD) {
        return lc((function*() {
          const ED = [],
            aD = new ReadableStream({
              start(ED) {
                ED.enqueue((new TextEncoder).encode(DD)), ED.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: DD,
              value: cD
            } = yield aD.read();
            if (DD) return new Blob(ED);
            ED.push(cD)
          }
        }))()
      }
      extendFaroSession(DD, ED, aD) {
        var cD, mD;
        const kD = DD.sessionTracking;
        if (!(null === kD || void 0 === kD ? void 0 : kD.enabled)) return void ED("Session expired.");
        const {
          fetchUserSession: TD,
          storeUserSession: vD
        } = zE(kD), nD = null === (cD = this.metas.value.session) || void 0 === cD ? void 0 : cD.id, sD = null === (mD = TD()) || void 0 === mD ? void 0 : mD.sessionId;
        aD && aD === nD && aD === sD ? (HE({
          fetchUserSession: TD,
          storeUserSession: vD
        })({
          forceSessionExtend: !0
        }), ED("Session expired; created new session.")) : ED("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Mk = () => {
      const DD = window.k6;
      return {
        k6: IE({
          isK6Browser: !0
        }, (null === DD || void 0 === DD ? void 0 : DD.testRunId) && {
          testRunId: null === DD || void 0 === DD ? void 0 : DD.testRunId
        })
      }
    };
    let Ak, Pk;

    function Nk() {
      let {
        generatePageId: DD,
        initialPageMeta: ED
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const aD = location.href;
        return KD(DD) && Ak !== aD && (Ak = aD, Pk = DD(location)), {
          page: IE(IE({
            url: aD
          }, Pk ? {
            id: Pk
          } : {}), ED)
        }
      }
    }

    function Gk() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dE,
        ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const aD = hE;
      return ED > 0 && (aD.error = ED >= 1 ? function() {
        for (var ED = arguments.length, cD = new Array(ED), mD = 0; mD < ED; mD++) cD[mD] = arguments[mD];
        DD.error(`${aD.prefix}\n`, ...cD)
      } : fE, aD.warn = ED >= 2 ? function() {
        for (var ED = arguments.length, cD = new Array(ED), mD = 0; mD < ED; mD++) cD[mD] = arguments[mD];
        DD.warn(`${aD.prefix}\n`, ...cD)
      } : fE, aD.info = ED >= 3 ? function() {
        for (var ED = arguments.length, cD = new Array(ED), mD = 0; mD < ED; mD++) cD[mD] = arguments[mD];
        DD.info(`${aD.prefix}\n`, ...cD)
      } : fE, aD.debug = ED >= 4 ? function() {
        for (var ED = arguments.length, cD = new Array(ED), mD = 0; mD < ED; mD++) cD[mD] = arguments[mD];
        DD.debug(`${aD.prefix}\n`, ...cD)
      } : fE), aD
    }
    const tk = "faro",
      Kk = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Hk = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Qk(DD) {
      var ED, aD, mD, kD, TD, vD;
      const nD = [],
        ID = Gk(DD.unpatchedConsole, DD.internalLoggerLevel);
      DD.transports ? ((DD.url || DD.apiKey) && ID.error('if "transports" is defined, "url" and "apiKey" should not be defined'), nD.push(...DD.transports)) : DD.url ? nD.push(new wk({
        url: DD.url,
        apiKey: DD.apiKey,
        requestCompression: DD.requestCompression
      })) : ID.error('either "url" or "transports" must be defined');
      const {
        dedupe: uD = !0,
        eventDomain: yD = cD,
        globalObjectKey: SD = tk,
        instrumentations: CD = zm(),
        internalLoggerLevel: FD = YE,
        isolate: jD = !1,
        logArgsSerializer: VD = Qa,
        metas: eD = qk(DD),
        paused: bD = !1,
        preventGlobalExposure: WD = !1,
        unpatchedConsole: wD = dE,
        url: MD,
        experimental: AD
      } = DD, PD = yk(DD, Hk), ND = null !== (ED = null === AD || void 0 === AD ? void 0 : AD.trackNavigation) && void 0 !== ED && ED, GD = {
        dataAttributeName: Zc(null !== (aD = null === (mD = DD.userActionsInstrumentation) || void 0 === mD ? void 0 : mD.dataAttributeName) && void 0 !== aD ? aD : Uc),
        excludeItem: null === (kD = DD.userActionsInstrumentation) || void 0 === kD ? void 0 : kD.excludeItem,
        initialActivityTimeout: Oc(null === (TD = DD.userActionsInstrumentation) || void 0 === TD ? void 0 : TD.initialActivityTimeout, 100, (DD => ID.warn(DD)))
      };
      return IE(IE({}, PD), {}, {
        batching: IE(IE({}, Kk), DD.batching),
        dedupe: uD,
        globalObjectKey: SD,
        instrumentations: rk(CD, DD),
        internalLoggerLevel: FD,
        isolate: jD,
        logArgsSerializer: VD,
        metas: eD,
        parseStacktrace: Fa,
        paused: bD,
        preventGlobalExposure: WD,
        transports: nD,
        unpatchedConsole: wD,
        eventDomain: yD,
        ignoreUrls: [...null !== (vD = DD.ignoreUrls) && void 0 !== vD ? vD : [], ...MD ? [MD] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: IE(IE(IE({}, sD), DD.sessionTracking), Bk({
          trackGeolocation: DD.trackGeolocation,
          sessionTracking: DD.sessionTracking
        })),
        userActionsInstrumentation: GD,
        experimental: {
          trackNavigation: ND
        }
      })
    }

    function rk(DD, ED) {
      let {
        experimental: aD
      } = ED;
      var cD;
      const mD = null !== (cD = null === aD || void 0 === aD ? void 0 : aD.trackNavigation) && void 0 !== cD && cD;
      return DD.filter((DD => !("@grafana/faro-web-sdk:instrumentation-navigation" === DD.name && !mD)))
    }

    function qk(DD) {
      var ED, aD, cD;
      const {
        page: mD,
        generatePageId: kD
      } = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.pageTracking) && void 0 !== ED ? ED : {}, TD = [Um, pm, Nk({
        generatePageId: kD,
        initialPageMeta: mD
      }), ...null !== (aD = DD.metas) && void 0 !== aD ? aD : [], Zm];
      return tD(null === (cD = window) || void 0 === cD ? void 0 : cD.k6) ? [...TD, Mk] : TD
    }

    function Bk(DD) {
      let {
        trackGeolocation: ED,
        sessionTracking: aD
      } = DD;
      var cD;
      const mD = {};
      return ND(ED) && (mD.geoLocationTrackingEnabled = ED), YD(mD) ? {} : {
        session: IE(IE({}, null !== (cD = null === aD || void 0 === aD ? void 0 : aD.session) && void 0 !== cD ? cD : {}), {}, {
          overrides: mD
        })
      }
    }
    const Jk = new WeakSet;

    function Rk(DD) {
      return Jk.add(DD), DD
    }

    function Xk(DD, ED) {
      if (DD.capture) return Rk(DD.capture(ED));
      const aD = Rk(DD.value);
      return null === ED || void 0 === ED || ED(), aD
    }

    function Lk(DD) {
      const ED = `__faroBundleId_${DD}`,
        aD = null === ID || void 0 === ID ? void 0 : ID[ED];
      if ("string" === typeof aD && "" !== aD) return aD;
      const cD = "undefined" !== typeof window ? window[ED] : void 0;
      return "string" === typeof cD && "" !== cD ? cD : void 0
    }

    function xk(DD) {
      var ED, aD;
      const cD = DD.config.app.name,
        mD = cD ? function(DD) {
          return null === ID || void 0 === ID ? void 0 : ID[`__faroGitHash_${DD}`]
        }(cD) : void 0,
        kD = {
          sdk: {
            version: aa,
            name: "faro"
          },
          app: OE({
            bundleId: cD && Lk(cD)
          }, void 0 !== mD ? {
            gitHash: mD
          } : {})
        },
        TD = null === (ED = DD.config.sessionTracking) || void 0 === ED ? void 0 : ED.session;
      TD && DD.api.setSession(TD), DD.config.app && (kD.app = OE(OE({}, DD.config.app), kD.app)), DD.config.user && (kD.user = DD.config.user), DD.config.view && (kD.view = DD.config.view), DD.metas.add(kD, ...null !== (aD = DD.config.metas) && void 0 !== aD ? aD : [])
    }
    var ik = class {
      constructor(DD, ED) {
        var aD, cD;
        this.signalBuffer = [], this.itemLimit = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.itemLimit) && void 0 !== aD ? aD : 50, this.sendTimeout = null !== (cD = null === ED || void 0 === ED ? void 0 : ED.sendTimeout) && void 0 !== cD ? cD : 250, this.paused = (null === ED || void 0 === ED ? void 0 : ED.paused) || !1, this.sendFn = DD, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(DD) {
        this.paused || (this.signalBuffer.push(DD), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(DD) {
        const ED = new Map;
        return DD.forEach((DD => {
          const aD = JSON.stringify(DD.meta);
          let cD = ED.get(aD);
          cD = void 0 === cD ? [DD] : [...cD, DD], ED.set(aD, cD)
        })), Array.from(ED.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const DD = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(DD).forEach(this.sendFn)
        } catch (ED) {
          throw this.signalBuffer = [...DD, ...this.signalBuffer], this.trimBufferToLimit(), ED
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function zk(DD, ED, aD, cD) {
      var mD;
      ED.debug("Initializing transports");
      const kD = [];
      let TD = [];
      const vD = DD => {
        let ED = DD;
        for (const cD of TD) {
          const DD = ED.map(cD).filter(Boolean);
          if (0 === DD.length) return [];
          ED = fk(DD, aD)
        }
        return ED
      };
      let nD;
      (null === (mD = aD.batching) || void 0 === mD ? void 0 : mD.enabled) && (nD = new ik((DD => {
        const aD = vD(DD);
        if (0 !== aD.length)
          for (const cD of kD) ED.debug(`Transporting item using ${cD.name}\n`, aD), cD.isBatched() && cD.send(aD)
      }), {
        sendTimeout: aD.batching.sendTimeout,
        itemLimit: aD.batching.itemLimit,
        paused: aD.paused
      }));
      return {
        add: function() {
          ED.debug("Adding transports");
          for (var mD = arguments.length, TD = new Array(mD), vD = 0; vD < mD; vD++) TD[vD] = arguments[vD];
          TD.forEach((mD => {
            ED.debug(`Adding "${mD.name}" transport`), kD.some((DD => DD === mD)) ? ED.warn(`Transport ${mD.name} is already added`) : (mD.unpatchedConsole = DD, mD.internalLogger = ED, mD.config = aD, mD.metas = cD, kD.push(mD))
          }))
        },
        addBeforeSendHooks: function() {
          ED.debug("Adding beforeSendHooks\n", TD);
          for (var DD = arguments.length, aD = new Array(DD), cD = 0; cD < DD; cD++) aD[cD] = arguments[cD];
          aD.forEach((DD => {
            DD && TD.push(DD)
          }))
        },
        getBeforeSendHooks: () => [...TD],
        execute: DD => {
          var mD;
          if (!aD.paused && xE(cD).shouldCapture()) {
            if (uD = DD.meta, !Jk.has(uD)) {
              var TD, sD, ID;
              const ED = null === (TD = cD.value.session) || void 0 === TD ? void 0 : TD.id,
                mD = Xk(cD);
              if (aD.paused) return;
              const kD = OE({}, DD.meta);
              (null === (sD = kD.session) || void 0 === sD ? void 0 : sD.id) === ED && (null === (ID = mD.session) || void 0 === ID ? void 0 : ID.id) !== ED && (void 0 === mD.session ? delete kD.session : kD.session = mD.session), DD = OE(OE({}, DD), {}, {
                meta: Rk(kD)
              })
            }
            var uD;
            (null === (mD = aD.batching) || void 0 === mD ? void 0 : mD.enabled) && (null === nD || void 0 === nD || nD.addItem(DD)), (DD => {
              var cD;
              if ((null === (cD = aD.batching) || void 0 === cD ? void 0 : cD.enabled) && kD.every((DD => DD.isBatched()))) return;
              const [mD] = vD([DD]);
              if (void 0 !== mD)
                for (const vD of kD) {
                  var TD;
                  ED.debug(`Transporting item using ${vD.name}\n`, mD), vD.isBatched() ? (null === (TD = aD.batching) || void 0 === TD ? void 0 : TD.enabled) || vD.send([mD]) : vD.send(mD)
                }
            })(DD)
          }
        },
        isPaused: () => aD.paused,
        pause: () => {
          ED.debug("Pausing transports"), null === nD || void 0 === nD || nD.pause(), aD.paused = !0
        },
        remove: function() {
          ED.debug("Removing transports");
          for (var DD = arguments.length, aD = new Array(DD), cD = 0; cD < DD; cD++) aD[cD] = arguments[cD];
          aD.forEach((DD => {
            ED.debug(`Removing "${DD.name}" transport`);
            const aD = kD.indexOf(DD); - 1 !== aD ? kD.splice(aD, 1) : ED.warn(`Transport "${DD.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var DD = arguments.length, aD = new Array(DD), cD = 0; cD < DD; cD++) aD[cD] = arguments[cD];
          ED.debug("Removing beforeSendHooks"), TD = TD.filter((DD => !aD.includes(DD)))
        },
        get transports() {
          return [...kD]
        },
        unpause: () => {
          ED.debug("Unpausing transports"), null === nD || void 0 === nD || nD.start(), aD.paused = !1
        }
      }
    }

    function fk(DD, ED) {
      if (ED.preserveOriginalError)
        for (const aD of DD) "exception" === aD.type && delete aD.payload.originalError;
      return DD
    }
    let lk = dE;

    function hk(DD) {
      var ED;
      return lk = null !== (ED = DD.unpatchedConsole) && void 0 !== ED ? ED : lk, lk
    }
    let Yk, Uk = hE;

    function pk(DD, ED) {
      return Uk = Gk(DD, ED.internalLoggerLevel), Uk
    }

    function gk(DD) {
      let {
        internalLogger: ED,
        config: aD,
        metas: cD,
        transports: mD,
        tracesApi: kD,
        userActionsApi: TD
      } = DD;
      var vD;
      ED.debug("Initializing exceptions API");
      let nD = null;
      Yk = null !== (vD = aD.parseStacktrace) && void 0 !== vD ? vD : Yk;
      const sD = DD => {
          ED.debug("Changing stacktrace parser"), Yk = null !== DD && void 0 !== DD ? DD : Yk
        },
        {
          ignoreErrors: ID = [],
          preserveOriginalError: uD
        } = aD;
      return sD(aD.parseStacktrace), {
        changeStacktraceParser: sD,
        getStacktraceParser: () => Yk,
        pushError: function(DD) {
          let {
            skipDedupe: vD,
            stackFrames: sD,
            type: yD,
            context: SD,
            spanContext: CD,
            timestampOverwriteMs: FD,
            originalError: jD,
            fingerprint: VD,
            fatal: eD
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(DD, ED) {
              const {
                message: aD,
                name: cD,
                stack: mD
              } = ED;
              return kD = DD, TD = aD + " " + cD + " " + mD, kD.some((DD => MD(DD) ? TD.includes(DD) : !!TD.match(DD)));
              var kD, TD
            }(ID, null !== jD && void 0 !== jD ? jD : DD)) try {
            var bD, WD;
            if (!xE(cD).shouldCapture()) return;
            const ID = RE(OE(OE({}, function(DD) {
                let ED = DD.cause;
                XD(ED) ? ED = DD.cause.toString() : null !== ED && (tD(DD.cause) || HD(DD.cause)) ? ED = JE(DD.cause) : null != ED && (ED = DD.cause.toString());
                return null == ED ? {} : {
                  cause: ED
                }
              }(null !== jD && void 0 !== jD ? jD : DD)), null !== SD && void 0 !== SD ? SD : {})),
              MD = OE(OE(OE(OE({
                type: yD || DD.name || "Error",
                value: DD.message,
                timestamp: FD ? FE(FD) : CE(),
                trace: CD ? {
                  trace_id: CD.traceId,
                  span_id: CD.spanId
                } : kD.getTraceContext()
              }, YD(ID) ? {} : {
                context: ID
              }), uD ? {
                originalError: jD
              } : {}), VD ? {
                fingerprint: VD
              } : {}), void 0 !== eD ? {
                fatal: eD
              } : {});
            sD = null !== (bD = sD) && void 0 !== bD ? bD : DD.stack ? null === Yk || void 0 === Yk ? void 0 : Yk(DD).frames : void 0, (null === sD || void 0 === sD ? void 0 : sD.length) && (MD.stacktrace = {
              frames: sD
            });
            const AD = {
              type: MD.type,
              value: MD.value,
              stacktrace: MD.stacktrace,
              context: MD.context,
              fingerprint: MD.fingerprint,
              fatal: null !== (WD = MD.fatal) && void 0 !== WD && WD
            };
            if (!vD && aD.dedupe && !wD(nD) && eE(AD, nD)) return void ED.debug("Skipping error push because it is the same as the last one\n", MD);
            const PD = nD,
              ND = Xk(cD);
            if (nD !== PD && !vD && aD.dedupe && eE(AD, nD)) return;
            nD = AD;
            const GD = {
              meta: ND,
              payload: MD,
              type: "exception"
            };
            ED.debug("Pushing exception\n", GD), Am(TD.getActiveUserAction(), GD) || mD.execute(GD)
          } catch (AD) {
            ED.error("Error pushing event", AD)
          }
        }
      }
    }

    function Zk(DD, ED, aD, cD, mD) {
      ED.debug("Initializing API");
      let kD = null;
      const TD = function(DD) {
          let {
            transports: ED,
            internalLogger: aD,
            config: cD,
            pushEvent: mD
          } = DD;
          var kD;
          const TD = null === (kD = cD.userActionsInstrumentation) || void 0 === kD ? void 0 : kD.excludeItem;
          let vD;
          const nD = () => vD;
          return {
            startUserAction: (DD, cD, kD) => {
              if (void 0 === nD()) {
                const aD = new wm({
                  name: DD,
                  transports: ED,
                  attributes: cD,
                  trigger: (null === kD || void 0 === kD ? void 0 : kD.triggerName) || "faroApiCall",
                  importance: (null === kD || void 0 === kD ? void 0 : kD.importance) || bm.Normal,
                  trackUserActionsExcludeItem: TD,
                  pushEvent: mD
                });
                return aD.filter((DD => [3, 2].includes(DD))).first().subscribe((() => {
                  vD = void 0
                })), Mm.notify({
                  type: em,
                  userAction: aD,
                  initialActivityTimeout: null === kD || void 0 === kD ? void 0 : kD.initialActivityTimeout
                }), vD = aD, vD
              }
              aD.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: nD
          }
        }({
          transports: mD,
          config: aD,
          internalLogger: ED,
          pushEvent: (DD, aD, cD, mD) => {
            kD ? kD(DD, aD, cD, mD) : ED.warn("pushEventImpl is not initialized. Event dropped:", {
              name: DD,
              attributes: aD,
              domain: cD,
              options: mD
            })
          }
        }),
        vD = function(DD, ED, aD, cD, mD) {
          let kD;
          return ED.debug("Initializing traces API"), {
            getOTEL: () => kD,
            getTraceContext: () => {
              const DD = null === kD || void 0 === kD ? void 0 : kD.trace.getSpanContext(kD.context.active());
              return DD ? {
                trace_id: DD.traceId,
                span_id: DD.spanId
              } : void 0
            },
            initOTEL: (DD, aD) => {
              ED.debug("Initializing OpenTelemetry"), kD = {
                trace: DD,
                context: aD
              }
            },
            isOTELInitialized: () => !!kD,
            pushTraces: DD => {
              try {
                if (!xE(cD).shouldCapture()) return;
                const aD = {
                  type: "trace",
                  payload: DD,
                  meta: Xk(cD)
                };
                ED.debug("Pushing trace\n", aD), mD.execute(aD)
              } catch (aD) {
                ED.error("Error pushing trace\n", aD)
              }
            }
          }
        }(0, ED, 0, cD, mD),
        nD = {
          unpatchedConsole: DD,
          internalLogger: ED,
          userActionsApi: TD,
          config: aD,
          metas: cD,
          transports: mD,
          tracesApi: vD
        },
        sD = function(DD) {
          let {
            internalLogger: ED,
            config: aD,
            metas: cD,
            transports: mD,
            tracesApi: kD,
            userActionsApi: TD
          } = DD, vD = null;
          return {
            pushEvent: function(DD, nD, sD) {
              let {
                skipDedupe: ID,
                spanContext: uD,
                timestampOverwriteMs: yD,
                customPayloadTransformer: SD = DD => DD
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!xE(cD).shouldCapture()) return;
                const CD = RE(nD),
                  FD = SD({
                    name: DD,
                    domain: null !== sD && void 0 !== sD ? sD : aD.eventDomain,
                    attributes: YD(CD) ? void 0 : CD,
                    timestamp: yD ? FE(yD) : CE(),
                    trace: uD ? {
                      trace_id: uD.traceId,
                      span_id: uD.spanId
                    } : kD.getTraceContext()
                  }),
                  jD = {
                    name: FD.name,
                    attributes: FD.attributes,
                    domain: FD.domain
                  };
                if (!ID && aD.dedupe && !wD(vD) && eE(jD, vD)) return void ED.debug("Skipping event push because it is the same as the last one\n", FD);
                const VD = vD,
                  eD = Xk(cD);
                if (vD !== VD && !ID && aD.dedupe && eE(jD, vD)) return;
                vD = jD;
                const bD = {
                  meta: eD,
                  payload: FD,
                  type: "event"
                };
                ED.debug("Pushing event\n", bD), Am(TD.getActiveUserAction(), bD) || mD.execute(bD)
              } catch (CD) {
                ED.error("Error pushing event", CD)
              }
            }
          }
        }(nD);
      return kD = sD.pushEvent, OE(OE(OE(OE(OE(OE(OE({}, vD), gk(nD)), function(DD) {
        let ED, aD, cD, mD, {
          internalLogger: kD,
          metas: TD
        } = DD;
        kD.debug("Initializing meta API");
        const vD = DD => {
            aD && TD.remove(aD), aD = {
              user: DD
            }, TD.add(aD)
          },
          nD = (DD, aD) => {
            var cD;
            const mD = null === aD || void 0 === aD ? void 0 : aD.overrides,
              kD = mD ? {
                overrides: OE(OE({}, null === ED || void 0 === ED || null === (cD = ED.session) || void 0 === cD ? void 0 : cD.overrides), mD)
              } : {};
            ED && TD.remove(ED), ED = {
              session: OE(OE({}, YD(DD) ? void 0 : DD), kD)
            }, TD.add(ED)
          },
          sD = (DD, ED) => {
            xE(TD).notifySessionUpdate({
              type: "replace",
              session: DD,
              overrides: null === ED || void 0 === ED ? void 0 : ED.overrides
            }), nD(DD, ED)
          },
          ID = () => TD.value.session,
          uD = () => TD.value.page;
        return {
          setUser: vD,
          resetUser: vD,
          setSession: sD,
          resetSession: sD,
          getSession: ID,
          setView: (DD, ED) => {
            var aD;
            if ((null === ED || void 0 === ED ? void 0 : ED.overrides) && (xE(TD).notifySessionUpdate({
                type: "overrides",
                overrides: ED.overrides
              }), nD(ID(), {
                overrides: ED.overrides
              })), (null === cD || void 0 === cD || null === (aD = cD.view) || void 0 === aD ? void 0 : aD.name) === (null === DD || void 0 === DD ? void 0 : DD.name)) return;
            const mD = cD;
            cD = {
              view: DD
            }, TD.add(cD), mD && TD.remove(mD)
          },
          getView: () => TD.value.view,
          setPage: DD => {
            var ED;
            const aD = MD(DD) ? OE(OE({}, null !== (ED = null === mD || void 0 === mD ? void 0 : mD.page) && void 0 !== ED ? ED : uD()), {}, {
              id: DD
            }) : DD;
            mD && TD.remove(mD), mD = {
              page: aD
            }, TD.add(mD)
          },
          getPage: uD
        }
      }(nD)), function(DD) {
        let {
          internalLogger: ED,
          config: aD,
          metas: cD,
          transports: mD,
          tracesApi: kD,
          userActionsApi: TD
        } = DD;
        var vD;
        ED.debug("Initializing logs API");
        let nD = null;
        const sD = null !== (vD = aD.logArgsSerializer) && void 0 !== vD ? vD : Qa;
        return {
          pushLog: function(DD) {
            let {
              context: vD,
              level: ID,
              skipDedupe: uD,
              spanContext: yD,
              timestampOverwriteMs: SD
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!xE(cD).shouldCapture()) return;
              const CD = RE(vD),
                FD = {
                  message: sD(DD),
                  level: null !== ID && void 0 !== ID ? ID : "log",
                  context: YD(CD) ? void 0 : CD,
                  timestamp: SD ? FE(SD) : CE(),
                  trace: yD ? {
                    trace_id: yD.traceId,
                    span_id: yD.spanId
                  } : kD.getTraceContext()
                },
                jD = {
                  message: FD.message,
                  level: FD.level,
                  context: FD.context
                };
              if (!uD && aD.dedupe && !wD(nD) && eE(jD, nD)) return void ED.debug("Skipping log push because it is the same as the last one\n", FD);
              const VD = nD,
                eD = Xk(cD);
              if (nD !== VD && !uD && aD.dedupe && eE(jD, nD)) return;
              nD = jD;
              const bD = {
                type: "log",
                payload: FD,
                meta: eD
              };
              ED.debug("Pushing log\n", bD), Am(TD.getActiveUserAction(), bD) || mD.execute(bD)
            } catch (CD) {
              ED.error("Error pushing log\n", CD)
            }
          }
        }
      }(nD)), function(DD) {
        let {
          internalLogger: ED,
          config: aD,
          metas: cD,
          transports: mD,
          tracesApi: kD,
          userActionsApi: TD
        } = DD;
        ED.debug("Initializing measurements API");
        let vD = null;
        return {
          pushMeasurement: function(DD) {
            let {
              skipDedupe: nD,
              context: sD,
              spanContext: ID,
              timestampOverwriteMs: uD
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!xE(cD).shouldCapture()) return;
              const yD = RE(sD),
                SD = OE(OE({}, DD), {}, {
                  trace: ID ? {
                    trace_id: ID.traceId,
                    span_id: ID.spanId
                  } : kD.getTraceContext(),
                  timestamp: uD ? FE(uD) : CE(),
                  context: YD(yD) ? void 0 : yD
                }),
                CD = {
                  type: SD.type,
                  values: SD.values,
                  context: SD.context
                };
              if (!nD && aD.dedupe && !wD(vD) && eE(CD, vD)) return void ED.debug("Skipping measurement push because it is the same as the last one\n", SD);
              const FD = vD,
                jD = Xk(cD);
              if (vD !== FD && !nD && aD.dedupe && eE(CD, vD)) return;
              vD = CD;
              const VD = {
                type: "measurement",
                payload: SD,
                meta: jD
              };
              ED.debug("Pushing measurement\n", VD), Am(TD.getActiveUserAction(), VD) || mD.execute(VD)
            } catch (yD) {
              ED.error("Error pushing measurement\n", yD)
            }
          }
        }
      }(nD)), sD), TD)
    }

    function Ok(DD) {
      const ED = hk(DD),
        aD = pk(ED, DD);
      if (CD() && !DD.isolate) return void aD.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      aD.debug("Initializing");
      const cD = function(DD, ED) {
          let aD, cD = [],
            mD = [],
            kD = [],
            TD = 0,
            vD = 0;
          const nD = () => cD.reduce(((DD, ED) => Object.assign(DD, KD(ED) ? ED() : ED)), {}),
            sD = () => {
              if (mD.length) {
                const DD = nD();
                mD.forEach((ED => ED(DD)))
              }
            };
          return {
            add: function() {
              for (var DD = arguments.length, aD = new Array(DD), mD = 0; mD < DD; mD++) aD[mD] = arguments[mD];
              ED.debug("Adding metas\n", aD), cD.push(...aD), sD()
            },
            remove: function() {
              for (var DD = arguments.length, aD = new Array(DD), mD = 0; mD < DD; mD++) aD[mD] = arguments[mD];
              ED.debug("Removing metas\n", aD), cD = cD.filter((DD => !aD.includes(DD))), sD()
            },
            addListener: DD => {
              ED.debug("Adding metas listener\n", DD), mD.push(DD)
            },
            removeListener: DD => {
              ED.debug("Removing metas listener\n", DD), mD = mD.filter((ED => ED !== DD))
            },
            capture: DD => {
              var ED;
              const cD = void 0 !== aD,
                mD = null !== (ED = aD) && void 0 !== ED ? ED : kD;
              cD || (aD = mD, TD = 0, vD = mD.length);
              try {
                for (; TD < vD;) {
                  const DD = mD[TD++];
                  null === DD || void 0 === DD || DD()
                }
                const ED = Rk(nD());
                return null === DD || void 0 === DD || DD(), ED
              } finally {
                cD || (aD = void 0)
              }
            },
            addCaptureListener: DD => {
              kD.push(DD)
            },
            removeCaptureListener: DD => {
              kD = kD.filter((ED => ED !== DD))
            },
            get value() {
              return nD()
            }
          }
        }(0, aD),
        mD = zk(ED, aD, DD, cD),
        kD = Zk(ED, aD, DD, cD, mD),
        TD = function(DD, ED, aD, cD, mD, kD) {
          ED.debug("Initializing instrumentations");
          const TD = [];
          return {
            add: function() {
              ED.debug("Adding instrumentations");
              for (var vD = arguments.length, nD = new Array(vD), sD = 0; sD < vD; sD++) nD[sD] = arguments[sD];
              nD.forEach((vD => {
                ED.debug(`Adding "${vD.name}" instrumentation`), TD.some((DD => DD.name === vD.name)) ? ED.warn(`Instrumentation ${vD.name} is already added`) : (vD.unpatchedConsole = DD, vD.internalLogger = ED, vD.config = aD, vD.metas = cD, vD.transports = mD, vD.api = kD, TD.push(vD), vD.initialize())
              }))
            },
            get instrumentations() {
              return [...TD]
            },
            remove: function() {
              ED.debug("Removing instrumentations");
              for (var DD = arguments.length, aD = new Array(DD), cD = 0; cD < DD; cD++) aD[cD] = arguments[cD];
              aD.forEach((DD => {
                var aD, cD;
                ED.debug(`Removing "${DD.name}" instrumentation`);
                const mD = TD.reduce(((ED, aD, cD) => null === ED && aD.name === DD.name ? cD : null), null);
                null !== mD ? (null === (aD = (cD = TD[mD]).destroy) || void 0 === aD || aD.call(cD), TD.splice(mD, 1)) : ED.warn(`Instrumentation "${DD.name}" is not added`)
              }))
            }
          }
        }(ED, aD, DD, cD, mD, kD),
        vD = jD(ED, aD, DD, cD, mD, kD, TD);
      return xk(vD),
        function(DD) {
          DD.transports.add(...DD.config.transports), DD.transports.addBeforeSendHooks(DD.config.beforeSend)
        }(vD),
        function(DD) {
          DD.instrumentations.add(...DD.config.instrumentations)
        }(vD), vD
    }

    function dk(DD) {
      const ED = Qk(DD);
      if (ED) return Ok(ED)
    }
  },
  11202: function(DD, ED, aD) {
    var cD;
    ! function(mD, kD) {
      var TD = "function",
        vD = "undefined",
        nD = "object",
        sD = "string",
        ID = "major",
        uD = "model",
        yD = "name",
        SD = "type",
        CD = "vendor",
        FD = "version",
        jD = "architecture",
        VD = "console",
        eD = "mobile",
        bD = "tablet",
        WD = "smarttv",
        wD = "wearable",
        MD = "embedded",
        AD = "Amazon",
        PD = "Apple",
        ND = "ASUS",
        GD = "BlackBerry",
        tD = "Browser",
        KD = "Chrome",
        HD = "Firefox",
        QD = "Google",
        rD = "Honor",
        qD = "Huawei",
        BD = "LG",
        JD = "Microsoft",
        RD = "Motorola",
        XD = "Nvidia",
        oD = "OnePlus",
        LD = "Opera",
        xD = "OPPO",
        iD = "Samsung",
        zD = "Sharp",
        fD = "Sony",
        lD = "Xiaomi",
        hD = "Zebra",
        YD = "Facebook",
        UD = "Chromium OS",
        pD = "Mac OS",
        gD = " Browser",
        ZD = function(DD) {
          for (var ED = {}, aD = 0; aD < DD.length; aD++) ED[DD[aD].toUpperCase()] = DD[aD];
          return ED
        },
        OD = function(DD, ED) {
          return typeof DD === sD && -1 !== dD(ED).indexOf(dD(DD))
        },
        dD = function(DD) {
          return DD.toLowerCase()
        },
        DE = function(DD, ED) {
          if (typeof DD === sD) return DD = DD.replace(/^\s\s*/, ""), typeof ED === vD ? DD : DD.substring(0, 500)
        },
        EE = function(DD, ED) {
          for (var aD, cD, mD, vD, sD, ID, uD = 0; uD < ED.length && !sD;) {
            var yD = ED[uD],
              SD = ED[uD + 1];
            for (aD = cD = 0; aD < yD.length && !sD && yD[aD];)
              if (sD = yD[aD++].exec(DD))
                for (mD = 0; mD < SD.length; mD++) ID = sD[++cD], typeof(vD = SD[mD]) === nD && vD.length > 0 ? 2 === vD.length ? typeof vD[1] == TD ? this[vD[0]] = vD[1].call(this, ID) : this[vD[0]] = vD[1] : 3 === vD.length ? typeof vD[1] !== TD || vD[1].exec && vD[1].test ? this[vD[0]] = ID ? ID.replace(vD[1], vD[2]) : kD : this[vD[0]] = ID ? vD[1].call(this, ID, vD[2]) : kD : 4 === vD.length && (this[vD[0]] = ID ? vD[3].call(this, ID.replace(vD[1], vD[2])) : kD) : this[vD] = ID || kD;
            uD += 2
          }
        },
        aE = function(DD, ED) {
          for (var aD in ED)
            if (typeof ED[aD] === nD && ED[aD].length > 0) {
              for (var cD = 0; cD < ED[aD].length; cD++)
                if (OD(ED[aD][cD], DD)) return "?" === aD ? kD : aD
            } else if (OD(ED[aD], DD)) return "?" === aD ? kD : aD;
          return ED.hasOwnProperty("*") ? ED["*"] : DD
        },
        cE = {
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
        mE = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [FD, [yD, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [FD, [yD, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [yD, FD],
            [/opios[\/ ]+([\w\.]+)/i],
            [FD, [yD, LD + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [FD, [yD, LD + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [FD, [yD, LD]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [FD, [yD, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [FD, [yD, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [yD, FD],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [FD, [yD, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [FD, [yD, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [FD, [yD, "UC" + tD]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [FD, [yD, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [FD, [yD, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [FD, [yD, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [FD, [yD, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [FD, [yD, "Smart Lenovo " + tD]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [yD, /(.+)/, "$1 Secure " + tD], FD
            ],
            [/\bfocus\/([\w\.]+)/i],
            [FD, [yD, HD + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [FD, [yD, LD + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [FD, [yD, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [FD, [yD, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [FD, [yD, LD + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [FD, [yD, "MIUI" + gD]],
            [/fxios\/([\w\.-]+)/i],
            [FD, [yD, HD]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [FD, [yD, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [yD, /(.+)/, "$1Browser"], FD
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [yD, /(.+)/, "$1" + gD], FD
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [FD, [yD, iD + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [FD, [yD, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [yD, "Sogou Mobile"], FD
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [yD, FD],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [yD],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [FD, yD],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [yD, YD], FD
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [yD, FD],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [FD, [yD, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [FD, [yD, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [FD, [yD, KD + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [yD, KD + " WebView"], FD
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [FD, [yD, "Android " + tD]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [yD, FD],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [FD, [yD, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [FD, yD],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [yD, [FD, aE, {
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
            [yD, FD],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [yD, "Netscape"], FD
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [yD, FD],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [FD, [yD, HD + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [yD, [FD, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [yD, [FD, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [jD, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [jD, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [jD, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [jD, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [jD, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [jD, /ower/, "", dD]
            ],
            [/ sun4\w[;\)]/i],
            [
              [jD, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [jD, dD]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [uD, [CD, iD],
              [SD, bD]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [uD, [CD, iD],
              [SD, eD]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [uD, [CD, PD],
              [SD, eD]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [uD, [CD, PD],
              [SD, bD]
            ],
            [/(macintosh);/i],
            [uD, [CD, PD]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [uD, [CD, zD],
              [SD, eD]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [uD, [CD, rD],
              [SD, bD]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [uD, [CD, rD],
              [SD, eD]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [uD, [CD, qD],
              [SD, bD]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [uD, [CD, qD],
              [SD, eD]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [uD, /_/g, " "],
              [CD, lD],
              [SD, bD]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [uD, /_/g, " "],
              [CD, lD],
              [SD, eD]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [uD, [CD, xD],
              [SD, eD]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [uD, [CD, aE, {
                OnePlus: ["304", "403", "203"],
                "*": xD
              }],
              [SD, bD]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [uD, [CD, "Vivo"],
              [SD, eD]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [uD, [CD, "Realme"],
              [SD, eD]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [uD, [CD, RD],
              [SD, eD]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [uD, [CD, RD],
              [SD, bD]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [uD, [CD, BD],
              [SD, bD]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [uD, [CD, BD],
              [SD, eD]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [uD, [CD, "Lenovo"],
              [SD, bD]
            ],
            [/(nokia) (t[12][01])/i],
            [CD, uD, [SD, bD]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [uD, /_/g, " "],
              [SD, eD],
              [CD, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [uD, [CD, QD],
              [SD, bD]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [uD, [CD, QD],
              [SD, eD]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [uD, [CD, fD],
              [SD, eD]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [uD, "Xperia Tablet"],
              [CD, fD],
              [SD, bD]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [uD, [CD, oD],
              [SD, eD]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [uD, [CD, AD],
              [SD, bD]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [uD, /(.+)/g, "Fire Phone $1"],
              [CD, AD],
              [SD, eD]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [uD, CD, [SD, bD]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [uD, [CD, GD],
              [SD, eD]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [uD, [CD, ND],
              [SD, bD]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [uD, [CD, ND],
              [SD, eD]
            ],
            [/(nexus 9)/i],
            [uD, [CD, "HTC"],
              [SD, bD]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [CD, [uD, /_/g, " "],
              [SD, eD]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [uD, [CD, "TCL"],
              [SD, bD]
            ],
            [/(itel) ((\w+))/i],
            [
              [CD, dD], uD, [SD, aE, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [uD, [CD, "Acer"],
              [SD, bD]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [uD, [CD, "Meizu"],
              [SD, eD]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [uD, [CD, "Ulefone"],
              [SD, eD]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [uD, [CD, "Energizer"],
              [SD, eD]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [uD, [CD, "Cat"],
              [SD, eD]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [uD, [CD, "Smartfren"],
              [SD, eD]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [uD, [CD, "Nothing"],
              [SD, eD]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [uD, [CD, "Archos"],
              [SD, bD]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [uD, [CD, "Archos"],
              [SD, eD]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [CD, uD, [SD, bD]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [CD, uD, [SD, eD]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [CD, uD, [SD, bD]],
            [/(surface duo)/i],
            [uD, [CD, JD],
              [SD, bD]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [uD, [CD, "Fairphone"],
              [SD, eD]
            ],
            [/(u304aa)/i],
            [uD, [CD, "AT&T"],
              [SD, eD]
            ],
            [/\bsie-(\w*)/i],
            [uD, [CD, "Siemens"],
              [SD, eD]
            ],
            [/\b(rct\w+) b/i],
            [uD, [CD, "RCA"],
              [SD, bD]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [uD, [CD, "Dell"],
              [SD, bD]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [uD, [CD, "Verizon"],
              [SD, bD]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [uD, [CD, "Barnes & Noble"],
              [SD, bD]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [uD, [CD, "NuVision"],
              [SD, bD]
            ],
            [/\b(k88) b/i],
            [uD, [CD, "ZTE"],
              [SD, bD]
            ],
            [/\b(nx\d{3}j) b/i],
            [uD, [CD, "ZTE"],
              [SD, eD]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [uD, [CD, "Swiss"],
              [SD, eD]
            ],
            [/\b(zur\d{3}) b/i],
            [uD, [CD, "Swiss"],
              [SD, bD]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [uD, [CD, "Zeki"],
              [SD, bD]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [CD, "Dragon Touch"], uD, [SD, bD]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [uD, [CD, "Insignia"],
              [SD, bD]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [uD, [CD, "NextBook"],
              [SD, bD]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [CD, "Voice"], uD, [SD, eD]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [CD, "LvTel"], uD, [SD, eD]
            ],
            [/\b(ph-1) /i],
            [uD, [CD, "Essential"],
              [SD, eD]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [uD, [CD, "Envizen"],
              [SD, bD]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [uD, [CD, "MachSpeed"],
              [SD, bD]
            ],
            [/\btu_(1491) b/i],
            [uD, [CD, "Rotor"],
              [SD, bD]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [uD, [CD, XD],
              [SD, bD]
            ],
            [/(sprint) (\w+)/i],
            [CD, uD, [SD, eD]],
            [/(kin\.[onetw]{3})/i],
            [
              [uD, /\./g, " "],
              [CD, JD],
              [SD, eD]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [uD, [CD, hD],
              [SD, bD]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [uD, [CD, hD],
              [SD, eD]
            ],
            [/smart-tv.+(samsung)/i],
            [CD, [SD, WD]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [uD, /^/, "SmartTV"],
              [CD, iD],
              [SD, WD]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [CD, BD],
              [SD, WD]
            ],
            [/(apple) ?tv/i],
            [CD, [uD, PD + " TV"],
              [SD, WD]
            ],
            [/crkey/i],
            [
              [uD, KD + "cast"],
              [CD, QD],
              [SD, WD]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [uD, [CD, AD],
              [SD, WD]
            ],
            [/(shield \w+ tv)/i],
            [uD, [CD, XD],
              [SD, WD]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [uD, [CD, zD],
              [SD, WD]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [uD, [CD, fD],
              [SD, WD]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [uD, [CD, lD],
              [SD, WD]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [CD, uD, [SD, WD]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [CD, DE],
              [uD, DE],
              [SD, WD]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [uD, [SD, WD]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [SD, WD]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [CD, uD, [SD, VD]],
            [/droid.+; (shield)( bui|\))/i],
            [uD, [CD, XD],
              [SD, VD]
            ],
            [/(playstation \w+)/i],
            [uD, [CD, fD],
              [SD, VD]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [uD, [CD, JD],
              [SD, VD]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [uD, [CD, iD],
              [SD, wD]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [CD, uD, [SD, wD]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [uD, [CD, xD],
              [SD, wD]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [uD, [CD, PD],
              [SD, wD]
            ],
            [/(opwwe\d{3})/i],
            [uD, [CD, oD],
              [SD, wD]
            ],
            [/(moto 360)/i],
            [uD, [CD, RD],
              [SD, wD]
            ],
            [/(smartwatch 3)/i],
            [uD, [CD, fD],
              [SD, wD]
            ],
            [/(g watch r)/i],
            [uD, [CD, BD],
              [SD, wD]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [uD, [CD, hD],
              [SD, wD]
            ],
            [/droid.+; (glass) \d/i],
            [uD, [CD, QD],
              [SD, wD]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [CD, uD, [SD, wD]],
            [/; (quest( \d| pro)?)/i],
            [uD, [CD, YD],
              [SD, wD]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [CD, [SD, MD]],
            [/(aeobc)\b/i],
            [uD, [CD, AD],
              [SD, MD]
            ],
            [/(homepod).+mac os/i],
            [uD, [CD, PD],
              [SD, MD]
            ],
            [/windows iot/i],
            [
              [SD, MD]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [uD, [SD, eD]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [uD, [SD, bD]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [SD, bD]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [SD, eD]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [uD, [CD, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [FD, [yD, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [yD, FD],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [FD, [yD, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [yD, FD],
            [/ladybird\//i],
            [
              [yD, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [FD, yD]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [yD, FD],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [yD, [FD, aE, cE]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [FD, aE, cE],
              [yD, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [FD, /_/g, "."],
              [yD, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [yD, pD],
              [FD, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [FD, yD],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [yD, /(.+)/, "$1 Touch"], FD
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [yD, FD],
            [/\(bb(10);/i],
            [FD, [yD, GD]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [FD, [yD, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [FD, [yD, HD + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [FD, [yD, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [FD, [yD, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [FD, [yD, KD + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [yD, UD], FD
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [yD, FD],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [yD, "Solaris"], FD
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [yD, FD]
          ]
        },
        kE = function(DD, ED) {
          if (typeof DD === nD && (ED = DD, DD = kD), !(this instanceof kE)) return new kE(DD, ED).getResult();
          var aD = typeof mD !== vD && mD.navigator ? mD.navigator : kD,
            cD = DD || (aD && aD.userAgent ? aD.userAgent : ""),
            VD = aD && aD.userAgentData ? aD.userAgentData : kD,
            WD = ED ? function(DD, ED) {
              var aD = {};
              for (var cD in DD) ED[cD] && ED[cD].length % 2 === 0 ? aD[cD] = ED[cD].concat(DD[cD]) : aD[cD] = DD[cD];
              return aD
            }(mE, ED) : mE,
            wD = aD && aD.userAgent == cD;
          return this.getBrowser = function() {
            var DD, ED = {};
            return ED[yD] = kD, ED[FD] = kD, EE.call(ED, cD, WD.browser), ED[ID] = typeof(DD = ED[FD]) === sD ? DD.replace(/[^\d\.]/g, "").split(".")[0] : kD, wD && aD && aD.brave && typeof aD.brave.isBrave == TD && (ED[yD] = "Brave"), ED
          }, this.getCPU = function() {
            var DD = {};
            return DD[jD] = kD, EE.call(DD, cD, WD.cpu), DD
          }, this.getDevice = function() {
            var DD = {};
            return DD[CD] = kD, DD[uD] = kD, DD[SD] = kD, EE.call(DD, cD, WD.device), wD && !DD[SD] && VD && VD.mobile && (DD[SD] = eD), wD && "Macintosh" == DD[uD] && aD && typeof aD.standalone !== vD && aD.maxTouchPoints && aD.maxTouchPoints > 2 && (DD[uD] = "iPad", DD[SD] = bD), DD
          }, this.bV = function() {
            var DD = {};
            return DD[yD] = kD, DD[FD] = kD, EE.call(DD, cD, WD.engine), DD
          }, this.getOS = function() {
            var DD = {};
            return DD[yD] = kD, DD[FD] = kD, EE.call(DD, cD, WD.os), wD && !DD[yD] && VD && VD.platform && "Unknown" != VD.platform && (DD[yD] = VD.platform.replace(/chrome os/i, UD).replace(/macos/i, pD)), DD
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.bV(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return cD
          }, this.setUA = function(DD) {
            return cD = typeof DD === sD && DD.length > 500 ? DE(DD, 500) : DD, this
          }, this.setUA(cD), this
        };
      kE.VERSION = "1.0.41", kE.BROWSER = ZD([yD, FD, ID]), kE.CPU = ZD([jD]), kE.DEVICE = ZD([uD, CD, SD, VD, eD, WD, bD, wD, MD]), kE.ENGINE = kE.OS = ZD([yD, FD]), typeof ED !== vD ? (DD.exports && (ED = DD.exports = kE), ED.UAParser = kE) : aD.amdO ? (cD = function() {
        return kE
      }.call(ED, aD, ED, DD)) === kD || (DD.exports = cD) : typeof mD !== vD && (mD.UAParser = kE);
      var TE = typeof mD !== vD && (mD.jQuery || mD.Zepto);
      if (TE && !TE.ua) {
        var vE = new kE;
        TE.ua = vE.getResult(), TE.ua.get = function() {
          return vE.getUA()
        }, TE.ua.set = function(DD) {
          vE.setUA(DD);
          var ED = vE.getResult();
          for (var aD in ED) TE.ua[aD] = ED[aD]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);