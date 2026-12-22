export const id = 41;
export const ids = [41];
export const modules = {
  10403: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BaseExtension: () => Fy,
      BaseInstrumentation: () => Ly,
      BaseTransport: () => TV,
      CSPInstrumentation: () => qV,
      ConsoleInstrumentation: () => ny,
      ConsoleTransport: () => yU,
      EVENT_CLICK: () => QL,
      EVENT_NAVIGATION: () => ML,
      EVENT_ROUTE_CHANGE: () => fL,
      EVENT_SESSION_EXTEND: () => qL,
      EVENT_SESSION_RESUME: () => RL,
      EVENT_SESSION_START: () => aL,
      EVENT_VIEW_CHANGED: () => wL,
      ErrorsInstrumentation: () => Dy,
      FetchTransport: () => MU,
      InternalLoggerLevel: () => SL,
      LogLevel: () => Qy,
      MAX_SESSION_PERSISTENCE_TIME: () => uF,
      NavigationInstrumentation: () => zV,
      Observable: () => vy,
      PerformanceInstrumentation: () => OE,
      PersistentSessionsManager: () => cL,
      SESSION_EXPIRATION_TIME: () => UF,
      SESSION_INACTIVITY_TIME: () => ZF,
      STORAGE_KEY: () => VF,
      SessionInstrumentation: () => Ey,
      TransportItemType: () => iV,
      UserActionInstrumentation: () => RV,
      UserActionState: () => JV,
      VERSION: () => yy,
      ViewInstrumentation: () => Ky,
      VolatileSessionsManager: () => mL,
      WebVitalsInstrumentation: () => IE,
      allLogLevels: () => wy,
      browserMeta: () => OV,
      buildStackFrame: () => Vy,
      captureMetas: () => KU,
      createInternalLogger: () => gU,
      createPromiseBuffer: () => AU,
      createSession: () => YV,
      deepEqual: () => vL,
      defaultEventDomain: () => EF,
      defaultExceptionType: () => gy,
      defaultGlobalObjectKey: () => fU,
      defaultInternalLoggerLevel: () => OL,
      defaultLogLevel: () => My,
      faro: () => GF,
      genShortID: () => bL,
      getCurrentTimestamp: () => JL,
      getDataFromSafariExtensions: () => Ay,
      getIgnoreUrls: () => jF,
      getInternalFaroFromGlobalObject: () => AF,
      getStackFramesFromError: () => Jy,
      getTransportBody: () => LU,
      getUrlFromResource: () => xF,
      getWebInstrumentations: () => BV,
      globalObject: () => NF,
      initializeFaro: () => TU,
      internalGlobalObjectKey: () => rF,
      isArray: () => kF,
      isBoolean: () => gF,
      isDomError: () => hF,
      isDomException: () => zF,
      isElement: () => oF,
      isElementDefined: () => BF,
      isEmpty: () => OF,
      isError: () => cF,
      isErrorDefined: () => KF,
      isErrorEvent: () => mF,
      isEvent: () => WF,
      isEventDefined: () => DF,
      isFunction: () => XF,
      isInstanceOf: () => QF,
      isInt: () => qF,
      isInternalFaroOnGlobalObject: () => JF,
      isMap: () => SF,
      isMapDefined: () => sF,
      isNull: () => wF,
      isNumber: () => RF,
      isObject: () => tF,
      isPrimitive: () => IF,
      isRegExp: () => PF,
      isString: () => aF,
      isSymbol: () => fF,
      isSyntheticEvent: () => lF,
      isThenable: () => nF,
      isToString: () => vF,
      isTypeof: () => bF,
      isUndefined: () => MF,
      makeCoreConfig: () => kU,
      noop: () => sL,
      osMeta: () => jV,
      parseStacktrace: () => Gy,
      sdkMeta: () => xV,
      setInternalFaroOnGlobalObject: () => CF,
      transportItemTypeToBodyKey: () => dV,
      unknownString: () => Wy,
      userActionDataAttribute: () => jE,
      userActionTimeoutDataAttribute: () => YE
    });
    const EF = "browser",
      VF = "com.grafana.faro.session",
      UF = 144e5,
      ZF = 9e5,
      pF = 1e3,
      uF = ZF,
      HF = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: uF
      };
    const NF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof yF.g ? yF.g : "undefined" !== typeof self ? self : void 0;
    const rF = "_faroInternal";

    function AF() {
      return NF[rF]
    }

    function CF(FF) {
      FF.config.isolate ? FF.internalLogger.debug("Skipping registering internal Faro instance on global object") : (FF.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(NF, rF, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: FF
      }))
    }

    function JF() {
      return rF in NF
    }
    let GF = {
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

    function eF(FF, LF, yF, EF, VF, UF, ZF) {
      return LF.debug("Initializing Faro"), GF = {
          api: UF,
          config: yF,
          instrumentations: ZF,
          internalLogger: LF,
          metas: EF,
          pause: VF.pause,
          transports: VF,
          unpatchedConsole: FF,
          unpause: VF.unpause
        }, CF(GF),
        function(FF) {
          if (FF.config.preventGlobalExposure) FF.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (FF.internalLogger.debug(`Registering public faro reference in the global scope using "${FF.config.globalObjectKey}" key`), FF.config.globalObjectKey in NF) return void FF.internalLogger.warn(`Skipping global registration due to key "${FF.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(NF, FF.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: FF
            })
          }
        }(GF), GF
    }

    function bF(FF, LF) {
      return typeof FF === LF
    }

    function vF(FF, LF) {
      return Object.prototype.toString.call(FF) === `[object ${LF}]`
    }

    function QF(FF, LF) {
      try {
        return FF instanceof LF
      } catch (yF) {
        return !1
      }
    }
    const MF = FF => bF(FF, "undefined"),
      wF = FF => bF(FF, "null"),
      aF = FF => bF(FF, "string"),
      RF = FF => bF(FF, "number") && !isNaN(FF) || bF(FF, "bigint"),
      qF = FF => RF(FF) && Number.isInteger(FF),
      gF = FF => bF(FF, "boolean"),
      fF = FF => bF(FF, "symbol"),
      tF = FF => !wF(FF) && bF(FF, "object"),
      XF = FF => bF(FF, "function"),
      kF = FF => vF(FF, "Array"),
      PF = FF => vF(FF, "RegExp"),
      nF = FF => XF(null === FF || void 0 === FF ? void 0 : FF.then),
      IF = FF => !tF(FF) && !XF(FF),
      DF = "undefined" !== typeof Event,
      WF = FF => DF && QF(FF, Event),
      KF = "undefined" !== typeof Error,
      cF = FF => KF && QF(FF, Error),
      mF = FF => vF(FF, "ErrorEvent"),
      hF = FF => vF(FF, "DOMError"),
      zF = FF => vF(FF, "DOMException"),
      BF = "undefined" !== typeof Element,
      oF = FF => BF && QF(FF, Element),
      sF = "undefined" !== typeof Map,
      SF = FF => sF && QF(FF, Map),
      lF = FF => tF(FF) && "nativeEvent" in FF && "preventDefault" in FF && "stopPropagation" in FF;

    function OF(FF) {
      return null == FF || (kF(FF) || aF(FF) ? 0 === FF.length : !!tF(FF) && 0 === Object.keys(FF).length)
    }

    function jF() {
      return GF.transports.transports.flatMap((FF => FF.getIgnoreUrls()))
    }

    function YF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return jF().some((LF => FF && null != FF.match(LF)))
    }

    function xF(FF) {
      return aF(FF) ? FF : FF instanceof URL ? FF.href : !OF(FF) && XF(null === FF || void 0 === FF ? void 0 : FF.toString) ? FF.toString() : void 0
    }
    const TF = "sessionStorage",
      iF = "localStorage";

    function dF(FF) {
      try {
        let LF;
        LF = window[FF];
        const yF = "__faro_storage_test__";
        return LF.setItem(yF, yF), LF.removeItem(yF), !0
      } catch (yF) {
        var LF;
        return null === (LF = GF.internalLogger) || void 0 === LF || LF.info(`Web storage of type ${FF} is not available. Reason: ${yF}`), !1
      }
    }

    function FL(FF, LF) {
      return UL(LF) ? window[LF].getItem(FF) : null
    }

    function LL(FF, LF, yF) {
      if (UL(yF)) try {
        window[yF].setItem(FF, LF)
      } catch (EF) {}
    }

    function yL(FF, LF) {
      UL(LF) && window[LF].removeItem(FF)
    }
    const EL = dF(iF),
      VL = dF(TF);

    function UL(FF) {
      return FF === iF ? EL : FF === TF && VL
    }

    function ZL(FF) {
      return ZL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, ZL(FF)
    }

    function pL(FF) {
      var LF = function(FF, LF) {
        if ("object" != ZL(FF) || !FF) return FF;
        var yF = FF[Symbol.toPrimitive];
        if (void 0 !== yF) {
          var EF = yF.call(FF, LF || "default");
          if ("object" != ZL(EF)) return EF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == ZL(LF) ? LF : LF + ""
    }

    function uL(FF, LF, yF) {
      return (LF = pL(LF)) in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }

    function HL(FF, LF) {
      var yF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var EF = Object.getOwnPropertySymbols(FF);
        LF && (EF = EF.filter((function(LF) {
          return Object.getOwnPropertyDescriptor(FF, LF).enumerable
        }))), yF.push.apply(yF, EF)
      }
      return yF
    }

    function NL(FF) {
      for (var LF = 1; LF < arguments.length; LF++) {
        var yF = null != arguments[LF] ? arguments[LF] : {};
        LF % 2 ? HL(Object(yF), !0).forEach((function(LF) {
          uL(FF, LF, yF[LF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(yF)) : HL(Object(yF)).forEach((function(LF) {
          Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(yF, LF))
        }))
      }
      return FF
    }

    function rL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GF;
      var LF, yF, EF;
      const VF = FF.config.sessionTracking,
        UF = null !== (LF = null !== (yF = null === VF || void 0 === VF || null === (EF = VF.sampler) || void 0 === EF ? void 0 : EF.call(VF, {
          metas: FF.metas.value
        })) && void 0 !== yF ? yF : null === VF || void 0 === VF ? void 0 : VF.samplingRate) && void 0 !== LF ? LF : 1,
        ZF = "number" === typeof UF ? function(FF) {
          return Math.min(1, Math.max(0, FF))
        }(UF) : 0;
      if (!(ZF > 0)) return !1;
      if (1 === ZF) return !0;
      try {
        const FF = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === FF || void 0 === FF ? void 0 : FF.getRandomValues)) {
          const LF = new Uint32Array(1);
          return FF.getRandomValues(LF), LF[0] / Math.pow(2, 32) < ZF
        }
      } catch (pF) {}
      return Math.random() < ZF
    }

    function AL() {
      return Date.now()
    }

    function CL() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function JL() {
      return (new Date).toISOString()
    }

    function GL(FF) {
      return new Date(FF).toISOString()
    }
    const eL = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function bL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const LF = new Uint32Array(FF),
        yF = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === yF || void 0 === yF ? void 0 : yF.getRandomValues) yF.getRandomValues(LF);
      else
        for (let VF = 0; VF < FF; VF++) LF[VF] = Math.floor(4294967296 * Math.random());
      let EF = "";
      for (let VF = 0; VF < FF; VF++) EF += eL[LF[VF] % 59];
      return EF
    }

    function vL(FF, LF) {
      if (FF === LF) return !0;
      if (bF(FF, "number") && isNaN(FF)) return bF(LF, "number") && isNaN(LF);
      const yF = kF(FF),
        EF = kF(LF);
      if (yF !== EF) return !1;
      if (yF && EF) {
        const yF = FF.length;
        if (yF !== LF.length) return !1;
        for (let EF = yF; 0 !== EF--;)
          if (!vL(FF[EF], LF[EF])) return !1;
        return !0
      }
      const VF = tF(FF),
        UF = tF(LF);
      if (VF !== UF) return !1;
      if (FF && LF && VF && UF) {
        const yF = Object.keys(FF),
          EF = Object.keys(LF);
        if (yF.length !== EF.length) return !1;
        for (let FF of yF)
          if (!EF.includes(FF)) return !1;
        for (let VF of yF)
          if (!vL(FF[VF], LF[VF])) return !1;
        return !0
      }
      return !1
    }
    const QL = "click",
      ML = "navigation",
      wL = "view_changed",
      aL = "session_start",
      RL = "session_resume",
      qL = "session_extend",
      gL = "service_name_override",
      fL = "route_change";

    function tL() {
      let {
        sessionId: FF,
        started: LF,
        lastActivity: yF,
        isSampled: EF = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, VF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GF;
      var UF;
      const ZF = AL(),
        pF = null === (UF = VF.config) || void 0 === UF || null === (UF = UF.sessionTracking) || void 0 === UF ? void 0 : UF.generateSessionId;
      return null == FF && (FF = "function" === typeof pF ? pF() : bL()), {
        sessionId: FF,
        lastActivity: null !== yF && void 0 !== yF ? yF : ZF,
        started: null !== LF && void 0 !== LF ? LF : ZF,
        isSampled: EF
      }
    }

    function XL(FF) {
      if (null == FF) return !1;
      const LF = AL();
      return LF - FF.started < 144e5 && LF - FF.lastActivity < ZF
    }

    function kL(FF) {
      let {
        fetchUserSession: LF,
        storeUserSession: yF,
        adoptSession: EF,
        updateInterval: VF = 0
      } = FF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GF, uF = 0;
      return function() {
        let {
          forceSessionExtend: FF = !1,
          refreshActivity: HF = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var NF, rF;
        if (!LF || !yF) return;
        const AF = AL();
        if (!FF && AF < uF && uF - AF <= VF) return;
        const CF = pF.config.sessionTracking,
          JF = null === CF || void 0 === CF ? void 0 : CF.persistent;
        if (JF && !EL || !JF && !VL) return;
        const GF = LF();
        if (uF = Math.min(AF + VF, (null !== (NF = null === GF || void 0 === GF ? void 0 : GF.started) && void 0 !== NF ? NF : AF) + UF, (null !== (rF = null === GF || void 0 === GF ? void 0 : GF.lastActivity) && void 0 !== rF ? rF : AF) + ZF), !1 === FF && XL(GF)) {
          var eF;
          HF && yF(NL(NL({}, GF), {}, {
            lastActivity: AF
          }));
          const FF = null === (eF = pF.metas.value.session) || void 0 === eF ? void 0 : eF.id;
          null != EF && null != GF.sessionMeta && GF.sessionId !== FF && EF(GF.sessionMeta)
        } else {
          var bF, vF, QF;
          let FF = nL(tL({
            isSampled: rL(pF)
          }, pF), GF, pF);
          uF = AF + VF, yF(FF), null === (bF = pF.api) || void 0 === bF || bF.setSession(FF.sessionMeta), null === CF || void 0 === CF || null === (vF = CF.onSessionChange) || void 0 === vF || vF.call(CF, null !== (QF = null === GF || void 0 === GF ? void 0 : GF.sessionMeta) && void 0 !== QF ? QF : null, FF.sessionMeta)
        }
      }
    }

    function PL(FF) {
      let LF, {
          fetchUserSession: yF,
          storeUserSession: EF,
          updateInterval: VF = 0
        } = FF,
        UF = 0;
      return FF => {
        const ZF = AL();
        if (FF === LF && ZF < UF && UF - ZF <= VF) return;
        LF = FF, UF = ZF + VF;
        const pF = yF();
        (null === pF || void 0 === pF ? void 0 : pF.sessionId) === FF && XL(pF) && EF(NL(NL({}, pF), {}, {
          lastActivity: ZF
        }))
      }
    }

    function nL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GF;
      var EF, VF, UF, ZF, pF, uF;
      const HF = NL(NL({}, FF), {}, {
          sessionMeta: {
            id: FF.sessionId,
            attributes: DL(NL(NL(NL({}, null === (EF = yF.config.sessionTracking) || void 0 === EF || null === (EF = EF.session) || void 0 === EF ? void 0 : EF.attributes), null !== (VF = null === (UF = yF.metas.value.session) || void 0 === UF ? void 0 : UF.attributes) && void 0 !== VF ? VF : {}), {}, {
              isSampled: FF.isSampled.toString()
            }))
          }
        }),
        NF = null !== (ZF = null === (pF = yF.metas.value.session) || void 0 === pF ? void 0 : pF.overrides) && void 0 !== ZF ? ZF : null === LF || void 0 === LF || null === (uF = LF.sessionMeta) || void 0 === uF ? void 0 : uF.overrides;
      OF(NF) || (HF.sessionMeta.overrides = NF);
      const rF = null === LF || void 0 === LF ? void 0 : LF.sessionId;
      return null != rF && (HF.sessionMeta.attributes.previousSession = rF), HF
    }

    function IL(FF) {
      let {
        fetchUserSession: LF,
        storeUserSession: yF
      } = FF, EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GF, VF = !1;
      return function(FF) {
        if (VF) return;
        const UF = FF.session,
          ZF = LF();
        let pF = null === UF || void 0 === UF ? void 0 : UF.id;
        const uF = null === UF || void 0 === UF ? void 0 : UF.attributes,
          HF = null === UF || void 0 === UF ? void 0 : UF.overrides,
          NF = null === ZF || void 0 === ZF ? void 0 : ZF.sessionMeta,
          rF = null === NF || void 0 === NF ? void 0 : NF.overrides,
          AF = !!HF && !vL(HF, rF),
          CF = !!uF && !vL(uF, null === NF || void 0 === NF ? void 0 : NF.attributes);
        if (UF && pF !== (null === ZF || void 0 === ZF ? void 0 : ZF.sessionId) || CF || AF) {
          var JF, GF;
          const FF = null != ZF && pF === ZF.sessionId,
            LF = nL(FF ? ZF : tL({
              sessionId: pF,
              isSampled: rL(EF)
            }, EF), ZF, EF),
            UF = null === ZF || void 0 === ZF || null === (JF = ZF.sessionMeta) || void 0 === JF || null === (JF = JF.attributes) || void 0 === JF ? void 0 : JF.previousSession;
          FF && null != UF && UF !== LF.sessionId && (LF.sessionMeta.attributes.previousSession = UF), (null === (GF = LF.sessionMeta.attributes) || void 0 === GF ? void 0 : GF.previousSession) === LF.sessionId && delete LF.sessionMeta.attributes.previousSession, yF(LF),
            function(FF, LF) {
              let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var VF, UF, ZF;
              if (!LF) return;
              const pF = yF.serviceName,
                uF = null !== (VF = null !== (UF = EF.serviceName) && void 0 !== UF ? UF : null === (ZF = FF.metas.value.app) || void 0 === ZF ? void 0 : ZF.name) && void 0 !== VF ? VF : "";
              pF && pF !== uF && FF.api.pushEvent(gL, {
                serviceName: pF,
                previousServiceName: uF
              })
            }(EF, AF, HF, rF), VF = !0;
          try {
            EF.api.setSession(LF.sessionMeta)
          } finally {
            VF = !1
          }
        }
      }
    }

    function DL(FF) {
      const LF = {};
      for (const yF of Object.keys(FF)) {
        const EF = FF[yF];
        void 0 !== EF && (LF[yF] = EF)
      }
      return LF
    }

    function WL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== FF && void 0 !== FF ? FF : {}, function() {
        const FF = new WeakSet;
        return function(LF, yF) {
          if (tF(yF) && null !== yF) {
            if (FF.has(yF)) return null;
            FF.add(yF)
          }
          return yF
        }
      }())
    }

    function KL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const LF = {};
      for (const [yF, EF] of Object.entries(FF)) LF[yF] = tF(EF) && null !== EF ? WL(EF) : String(EF);
      return LF
    }
    var cL = class FF {
      constructor() {
        var LF = this;
        let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GF;
        this.context = yF, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = FF => {
          this.adopting = !0;
          try {
            var LF;
            null === (LF = this.context.api) || void 0 === LF || LF.setSession(FF)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: FF = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return LF.updateUserSession({
            refreshActivity: FF
          })
        }, this.recordActivity = PL({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: pF
        }), this.updateUserSession = kL({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: pF
        }, yF), this.init()
      }
      static removeUserSession() {
        yL(VF, FF.storageTypeLocal)
      }
      static storeUserSession(LF) {
        LL(VF, WL(LF), FF.storageTypeLocal)
      }
      static fetchUserSession() {
        const LF = FL(VF, FF.storageTypeLocal);
        return LF ? JSON.parse(LF) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var FF;
            this.updateSession({
              refreshActivity: !1
            });
            const LF = null === (FF = this.context.api) || void 0 === FF || null === (FF = FF.getSession()) || void 0 === FF ? void 0 : FF.id;
            LF && this.recordActivity(LF)
          }
        })), this.context.metas.addListener(IL({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession
        }, this.context))
      }
    };
    cL.storageTypeLocal = iF;
    var mL = class FF {
      constructor() {
        var LF = this;
        let yF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GF;
        this.context = yF, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: FF = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return LF.updateUserSession({
            refreshActivity: FF
          })
        }, this.recordActivity = PL({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: pF
        }), this.updateUserSession = kL({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: pF
        }, yF), this.init()
      }
      static removeUserSession() {
        yL(VF, FF.storageTypeSession)
      }
      static storeUserSession(LF) {
        LL(VF, WL(LF), FF.storageTypeSession)
      }
      static fetchUserSession() {
        const LF = FL(VF, FF.storageTypeSession);
        return LF ? JSON.parse(LF) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var FF;
            this.updateSession({
              refreshActivity: !1
            });
            const LF = null === (FF = this.context.api) || void 0 === FF || null === (FF = FF.getSession()) || void 0 === FF ? void 0 : FF.id;
            LF && this.recordActivity(LF)
          }
        })), this.context.metas.addListener(IL({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession
        }, this.context))
      }
    };
    mL.storageTypeSession = TF;
    const hL = new WeakMap;

    function zL(FF) {
      let LF = hL.get(FF);
      if (!LF) {
        let yF = [],
          EF = [];
        LF = {
          addSessionUpdateListener: FF => {
            yF.push(FF)
          },
          removeSessionUpdateListener: FF => {
            yF = yF.filter((LF => LF !== FF))
          },
          notifySessionUpdate: FF => {
            yF.forEach((LF => LF(FF)))
          },
          shouldCapture: () => EF.every((FF => FF())),
          addCaptureFilter: FF => {
            EF.push(FF)
          },
          removeCaptureFilter: FF => {
            EF = EF.filter((LF => LF !== FF))
          }
        }, hL.set(FF, LF)
      }
      return LF
    }
    var BL = class {
      constructor(FF, LF, yF) {
        this.metas = FF, this.transports = LF, this.onActivate = yF, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = FF => {
          var LF, yF, EF;
          const VF = this.pending;
          var UF, ZF;
          if ("overrides" === FF.type) return void(this.pending = {
            reset: null !== (UF = null === VF || void 0 === VF ? void 0 : VF.reset) && void 0 !== UF && UF,
            inheritOverrides: null === (ZF = null === VF || void 0 === VF ? void 0 : VF.inheritOverrides) || void 0 === ZF || ZF,
            session: NL(NL({}, null === VF || void 0 === VF ? void 0 : VF.session), {}, {
              overrides: NL(NL({}, null === VF || void 0 === VF ? void 0 : VF.session.overrides), FF.overrides)
            })
          });
          const pF = FF.session,
            uF = OF(pF) || null != pF && "id" in pF && !pF.id,
            HF = null !== (LF = null === pF || void 0 === pF ? void 0 : pF.overrides) && void 0 !== LF ? LF : null === VF || void 0 === VF ? void 0 : VF.session.overrides;
          this.pending = {
            reset: uF || !(null === pF || void 0 === pF ? void 0 : pF.id) && null !== (yF = null === VF || void 0 === VF ? void 0 : VF.reset) && void 0 !== yF && yF,
            inheritOverrides: !(!FF.overrides && void 0 !== (null === pF || void 0 === pF ? void 0 : pF.overrides)) && (null === (EF = null === VF || void 0 === VF ? void 0 : VF.inheritOverrides) || void 0 === EF || EF),
            session: {
              id: null === pF || void 0 === pF ? void 0 : pF.id,
              attributes: (null === pF || void 0 === pF ? void 0 : pF.attributes) && NL({}, pF.attributes),
              overrides: FF.overrides ? NL(NL({}, null === VF || void 0 === VF ? void 0 : VF.session.overrides), FF.overrides) : HF && NL({}, HF)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var FF, LF;
        this.waiting = !0, zL(this.metas).addSessionUpdateListener(this.recordUpdate), zL(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (FF = (LF = this.metas).addCaptureListener) || void 0 === FF || FF.call(LF, this.activate), this.activate()
      }
      destroy() {
        var FF, LF;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), zL(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (FF = (LF = this.metas).removeCaptureListener) || void 0 === FF || FF.call(LF, this.activate), zL(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function oL(FF) {
      return (null === FF || void 0 === FF ? void 0 : FF.persistent) ? cL : mL
    }

    function sL() {}
    let SL = function(FF) {
      return FF[FF.OFF = 0] = "OFF", FF[FF.ERROR = 1] = "ERROR", FF[FF.WARN = 2] = "WARN", FF[FF.INFO = 3] = "INFO", FF[FF.VERBOSE = 4] = "VERBOSE", FF
    }({});
    const lL = {
        debug: sL,
        error: sL,
        info: sL,
        prefix: "Faro",
        warn: sL
      },
      OL = 1;

    function jL(FF) {
      return jL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, jL(FF)
    }

    function YL(FF) {
      var LF = function(FF, LF) {
        if ("object" != jL(FF) || !FF) return FF;
        var yF = FF[Symbol.toPrimitive];
        if (void 0 !== yF) {
          var EF = yF.call(FF, LF || "default");
          if ("object" != jL(EF)) return EF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == jL(LF) ? LF : LF + ""
    }

    function xL(FF, LF, yF) {
      return (LF = YL(LF)) in FF ? Object.defineProperty(FF, LF, {
        value: yF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[LF] = yF, FF
    }

    function TL(FF, LF) {
      var yF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var EF = Object.getOwnPropertySymbols(FF);
        LF && (EF = EF.filter((function(LF) {
          return Object.getOwnPropertyDescriptor(FF, LF).enumerable
        }))), yF.push.apply(yF, EF)
      }
      return yF
    }

    function iL(FF) {
      for (var LF = 1; LF < arguments.length; LF++) {
        var yF = null != arguments[LF] ? arguments[LF] : {};
        LF % 2 ? TL(Object(yF), !0).forEach((function(LF) {
          xL(FF, LF, yF[LF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(yF)) : TL(Object(yF)).forEach((function(LF) {
          Object.defineProperty(FF, LF, Object.getOwnPropertyDescriptor(yF, LF))
        }))
      }
      return FF
    }
    const dL = iL({}, console);
    var Fy = class {
        constructor() {
          this.unpatchedConsole = dL, this.internalLogger = lL, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          this.internalLogger.debug(`${this.name}\n`, ...LF)
        }
        logInfo() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          this.internalLogger.info(`${this.name}\n`, ...LF)
        }
        logWarn() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          this.internalLogger.warn(`${this.name}\n`, ...LF)
        }
        logError() {
          for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
          this.internalLogger.error(`${this.name}\n`, ...LF)
        }
      },
      Ly = class extends Fy {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const yy = "2.12.1";
    var Ey = class extends Ly {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = yy, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(FF) {
        var LF;
        const yF = FF.session;
        if (yF && yF.id !== (null === (LF = this.notifiedSession) || void 0 === LF ? void 0 : LF.id)) {
          var EF;
          if (this.isAdoptingSession()) return void(this.notifiedSession = yF);
          if (this.notifiedSession && this.notifiedSession.id === (null === (EF = yF.attributes) || void 0 === EF ? void 0 : EF.previousSession)) return this.api.pushEvent(qL, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = yF);
          this.notifiedSession = yF, this.api.pushEvent(aL, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(FF, LF, yF) {
        const EF = null === yF || void 0 === yF ? void 0 : yF.session;
        let VF, UF, ZF = FF.fetchUserSession();
        if (LF.persistent && LF.maxSessionPersistenceTime && ZF) {
          const FF = AL();
          ZF.lastActivity < FF - LF.maxSessionPersistenceTime && (cL.removeUserSession(), ZF = null)
        }
        const pF = XL(ZF);
        if ((null === yF || void 0 === yF ? void 0 : yF.reset) || !pF || (null === EF || void 0 === EF ? void 0 : EF.id) && EF.id !== (null === ZF || void 0 === ZF ? void 0 : ZF.sessionId)) {
          var uF, HF, NF, rF, AF, CF;
          UF = tL({
            sessionId: (null === yF || void 0 === yF ? void 0 : yF.reset) ? void 0 : null !== (uF = null === EF || void 0 === EF ? void 0 : EF.id) && void 0 !== uF ? uF : null === (HF = LF.session) || void 0 === HF ? void 0 : HF.id,
            isSampled: rL(this)
          }, this);
          const FF = UF.sessionId,
            JF = yF && pF ? null === ZF || void 0 === ZF || null === (NF = ZF.sessionMeta) || void 0 === NF ? void 0 : NF.overrides : void 0,
            GF = JF ? NL(NL({}, null === (rF = LF.session) || void 0 === rF ? void 0 : rF.overrides), JF) : null === (AF = LF.session) || void 0 === AF ? void 0 : AF.overrides;
          UF.sessionMeta = NL({
            id: FF,
            attributes: NL({
              isSampled: UF.isSampled.toString()
            }, null === (CF = LF.session) || void 0 === CF ? void 0 : CF.attributes)
          }, GF ? {
            overrides: GF
          } : {}), VF = aL
        } else {
          var JF, GF;
          const FF = null === ZF || void 0 === ZF ? void 0 : ZF.sessionId;
          UF = tL({
            sessionId: FF,
            isSampled: ZF.isSampled || !1,
            started: null === ZF || void 0 === ZF ? void 0 : ZF.started
          }, this);
          const yF = null === ZF || void 0 === ZF ? void 0 : ZF.sessionMeta,
            EF = NL(NL({}, null === (JF = LF.session) || void 0 === JF ? void 0 : JF.overrides), null === yF || void 0 === yF ? void 0 : yF.overrides);
          UF.sessionMeta = NL(NL({}, LF.session), {}, {
            id: FF,
            attributes: NL(NL(NL({}, null === (GF = LF.session) || void 0 === GF ? void 0 : GF.attributes), null === yF || void 0 === yF ? void 0 : yF.attributes), {}, {
              isSampled: UF.isSampled.toString()
            }),
            overrides: EF
          }), VF = RL
        }
        var eF;
        if (EF && (UF.sessionMeta = NL(NL({}, UF.sessionMeta), {}, {
            attributes: NL(NL(NL({}, null === (eF = UF.sessionMeta) || void 0 === eF ? void 0 : eF.attributes), EF.attributes), {}, {
              isSampled: UF.isSampled.toString()
            })
          }), EF.overrides)) {
          const FF = (null === yF || void 0 === yF ? void 0 : yF.inheritOverrides) ? NL(NL({}, UF.sessionMeta.overrides), EF.overrides) : EF.overrides;
          Object.keys(FF).length > 0 ? UF.sessionMeta.overrides = FF : delete UF.sessionMeta.overrides
        }
        return {
          initialSession: UF,
          lifecycleType: VF
        }
      }
      registerBeforeSendHook(FF) {
        var LF;
        this.beforeSendHook = LF => {
          var yF, EF;
          const VF = null === (yF = LF.meta.session) || void 0 === yF ? void 0 : yF.id;
          VF && !this.transports.isPaused() && FF(VF);
          const UF = null === (EF = LF.meta.session) || void 0 === EF ? void 0 : EF.attributes;
          if (UF && "true" === (null === UF || void 0 === UF ? void 0 : UF.isSampled)) {
            var ZF;
            let FF = JSON.parse(JSON.stringify(LF));
            const yF = null === (ZF = FF.meta.session) || void 0 === ZF ? void 0 : ZF.attributes;
            var pF;
            if (null === yF || void 0 === yF || delete yF.isSampled, 0 === Object.keys(null !== yF && void 0 !== yF ? yF : {}).length) null === (pF = FF.meta.session) || void 0 === pF || delete pF.attributes;
            return FF
          }
          return null
        }, null === (LF = this.transports) || void 0 === LF || LF.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var FF;
        this.logDebug("init session instrumentation");
        const LF = document.prerendering;
        var yF;
        if ((null === (FF = this.config.sessionTracking) || void 0 === FF ? void 0 : FF.enabled) && (LF || this.prerenderSession)) return null !== (yF = this.prerenderSession) && void 0 !== yF || (this.prerenderSession = new BL(this.metas, this.transports, (FF => {
          this.prerenderSession = void 0, this.initializeSession(FF)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(FF) {
        const LF = this.config.sessionTracking;
        if (null === LF || void 0 === LF ? void 0 : LF.enabled) {
          var yF, EF;
          const VF = oL(LF),
            UF = new VF(this);
          this.isAdoptingSession = UF.isAdopting, this.registerBeforeSendHook(UF.recordActivity);
          const {
            initialSession: ZF,
            lifecycleType: pF
          } = this.createInitialSession(VF, LF, FF);
          VF.storeUserSession(ZF);
          const uF = ZF.sessionMeta;
          this.notifiedSession = uF, this.api.setSession(uF), this.captureListener = () => {
            this.transports.isPaused() || UF.updateSession({
              refreshActivity: !1
            })
          }, null === (yF = (EF = this.metas).addCaptureListener) || void 0 === yF || yF.call(EF, this.captureListener), pF === aL && this.api.pushEvent(aL, {}, void 0, {
            skipDedupe: !0
          }), pF === RL && this.api.pushEvent(RL, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var FF, LF, yF;
        (null === (FF = this.prerenderSession) || void 0 === FF || FF.destroy(), this.captureListener) && (null === (LF = (yF = this.metas).removeCaptureListener) || void 0 === LF || LF.call(yF, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Vy(FF, LF, yF, EF) {
      const VF = {
        filename: FF || document.location.href,
        function: LF || "?"
      };
      return void 0 !== yF && (VF.lineno = yF), void 0 !== EF && (VF.colno = EF), VF
    }
    const Uy = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Zy = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      py = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      uy = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Hy = "safari-extension",
      Ny = "safari-web-extension",
      ry = /Minified React error #\d+;/i;

    function Ay(FF, LF) {
      const yF = null === FF || void 0 === FF ? void 0 : FF.includes(Hy),
        EF = !yF && (null === FF || void 0 === FF ? void 0 : FF.includes("safari-web-extension"));
      return yF || EF ? [(null === FF || void 0 === FF ? void 0 : FF.includes("@")) ? FF.split("@")[0] : FF, yF ? `${Hy}:${LF}` : `${Ny}:${LF}`] : [FF, LF]
    }
    const Cy = 1024;

    function Jy(FF) {
      let LF = [];
      FF.stacktrace ? LF = FF.stacktrace.split("\n").filter(((FF, LF) => LF % 2 === 0)) : FF.stack && (LF = FF.stack.split("\n"));
      const yF = LF.reduce(((LF, yF, EF) => {
        if (yF.length > Cy) return LF;
        let VF, UF, ZF, pF, uF;
        if (VF = Uy.exec(yF)) {
          if (UF = VF[1], ZF = VF[2], pF = VF[3], uF = VF[4], null === ZF || void 0 === ZF ? void 0 : ZF.startsWith("eval")) {
            const FF = Zy.exec(ZF);
            FF && (ZF = FF[1], pF = FF[2], uF = FF[3])
          }
          ZF = (null === ZF || void 0 === ZF ? void 0 : ZF.startsWith("address at ")) ? ZF.substring(11) : ZF, [UF, ZF] = Ay(UF, ZF)
        } else if (VF = py.exec(yF)) {
          if (UF = VF[1], ZF = VF[3], pF = VF[4], uF = VF[5], ZF && ZF.includes(" > eval")) {
            const FF = uy.exec(ZF);
            FF && (UF = UF || "eval", ZF = FF[1], pF = FF[2])
          } else 0 === EF && !uF && RF(FF.columnNumber) && (uF = String(FF.columnNumber + 1));
          [UF, ZF] = Ay(UF, ZF)
        }
        return (ZF || UF) && LF.push(Vy(ZF, UF, pF ? Number(pF) : void 0, uF ? Number(uF) : void 0)), LF
      }), []);
      return ry.test(FF.message) ? yF.slice(1) : yF
    }

    function Gy(FF) {
      return {
        frames: Jy(FF)
      }
    }
    const ey = "http-request-start",
      by = "http-request-end";
    var vy = class FF {
      constructor() {
        this.subscribers = []
      }
      subscribe(FF) {
        return this.subscribers.push(FF), {
          unsubscribe: () => this.unsubscribe(FF)
        }
      }
      unsubscribe(FF) {
        this.subscribers = this.subscribers.filter((LF => LF !== FF))
      }
      notify(FF) {
        this.subscribers.forEach((LF => LF(FF)))
      }
      first() {
        const LF = new FF,
          yF = FF => {
            LF.notify(FF), EF.unsubscribe()
          },
          EF = this.subscribe(yF),
          VF = LF.unsubscribe.bind(LF);
        return this.withUnsubscribeOverride(LF, VF, yF)
      }
      takeWhile(LF) {
        const yF = new FF,
          EF = FF => {
            LF(FF) ? yF.notify(FF) : yF.unsubscribe(EF)
          };
        this.subscribe(EF);
        const VF = yF.unsubscribe.bind(yF);
        return this.withUnsubscribeOverride(yF, VF, EF)
      }
      filter(LF) {
        const yF = new FF,
          EF = FF => {
            LF(FF) && yF.notify(FF)
          };
        this.subscribe(EF);
        const VF = yF.unsubscribe.bind(yF);
        return this.withUnsubscribeOverride(yF, VF, EF)
      }
      merge() {
        const LF = new FF,
          yF = [];
        for (var EF = arguments.length, VF = new Array(EF), UF = 0; UF < EF; UF++) VF[UF] = arguments[UF];
        VF.forEach((FF => {
          const EF = FF.subscribe((FF => {
            LF.notify(FF)
          }));
          yF.push(EF)
        }));
        const ZF = LF.unsubscribeAll.bind(LF);
        return LF.unsubscribe = () => {
          yF.forEach((FF => FF.unsubscribe())), ZF()
        }, LF
      }
      withUnsubscribeOverride(FF, LF, yF) {
        return FF.unsubscribe = FF => {
          LF(FF), this.unsubscribe(yF)
        }, FF
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Qy = function(FF) {
      return FF.TRACE = "trace", FF.DEBUG = "debug", FF.INFO = "info", FF.LOG = "log", FF.WARN = "warn", FF.ERROR = "error", FF
    }({});
    const My = "log",
      wy = ["trace", "debug", "info", "log", "warn", "error"];
    let ay, Ry = !1;
    const qy = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      gy = "Error",
      fy = FF => FF.map((FF => tF(FF) ? WL(FF) : String(FF))).join(" ");

    function ty(FF) {
      let LF, yF, EF, VF, UF = [];
      if (mF(FF) && FF.error) LF = FF.error.message, yF = FF.error.name, UF = Jy(FF.error);
      else if ((EF = hF(FF)) || zF(FF)) {
        const {
          name: VF,
          message: UF
        } = FF;
        yF = null !== VF && void 0 !== VF ? VF : EF ? "DOMError" : "DOMException", LF = UF ? `${yF}: ${UF}` : yF
      } else cF(FF) ? (yF = FF.name, LF = FF.message, UF = Jy(FF)) : (tF(FF) || (VF = WF(FF))) && (yF = VF ? FF.constructor.name : void 0, LF = `Non-Error exception captured with keys: ${Object.keys(FF)}`);
      return [LF, yF, UF]
    }

    function Xy(FF) {
      const [LF, yF, EF, VF, UF] = FF;
      let ZF, pF, uF = [];
      const HF = aF(LF),
        NF = Vy(yF, "?", EF, VF);
      return UF || !HF ? ([ZF, pF, uF] = ty(null !== UF && void 0 !== UF ? UF : LF), 0 === uF.length && (uF = [NF])) : HF && ([ZF, pF] = function(FF) {
        var LF, yF;
        const EF = FF.match(qy),
          VF = null !== (LF = null === EF || void 0 === EF ? void 0 : EF[1]) && void 0 !== LF ? LF : gy;
        return [null !== (yF = null === EF || void 0 === EF ? void 0 : EF[2]) && void 0 !== yF ? yF : FF, VF]
      }(LF), uF = [NF]), {
        value: ZF,
        type: pF,
        stackFrames: uF
      }
    }

    function ky(FF, LF) {
      return cF(FF[0]) ? Xy(FF) : {
        value: LF(FF)
      }
    }
    const Py = FF => FF.map((FF => {
      try {
        return String(FF)
      } catch (LF) {
        return ""
      }
    })).join(" ");
    var ny = class FF extends Ly {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = yy, this.errorSerializer = Py
      }
      initialize() {
        var LF, yF;
        const EF = this.config.consoleInstrumentation,
          VF = (null === EF || void 0 === EF ? void 0 : EF.serializeErrors) || !!(null === EF || void 0 === EF ? void 0 : EF.errorSerializer);
        this.errorSerializer = VF ? null !== (LF = null === EF || void 0 === EF ? void 0 : EF.errorSerializer) && void 0 !== LF ? LF : fy : Py;
        const UF = null !== (yF = null === EF || void 0 === EF ? void 0 : EF.disabledLevels) && void 0 !== yF ? yF : FF.defaultDisabledLevels,
          ZF = function(FF) {
            if (ay || (ay = new vy), !Ry) {
              const LF = null !== FF && void 0 !== FF ? FF : dL;
              wy.forEach((FF => {
                console[FF] = function() {
                  for (var yF, EF = arguments.length, VF = new Array(EF), UF = 0; UF < EF; UF++) VF[UF] = arguments[UF];
                  ay.notify({
                    type: "console",
                    level: FF,
                    args: VF
                  }), null === (yF = LF[FF]) || void 0 === yF || yF.apply(console, VF)
                }
              })), Ry = !0
            }
            return ay
          }(this.unpatchedConsole);
        this.subscription = ZF.subscribe((LF => {
          let {
            level: yF,
            args: VF
          } = LF;
          if (!UF.includes(yF)) try {
            if (yF !== Qy.ERROR || (null === EF || void 0 === EF ? void 0 : EF.consoleErrorAsLog))
              if (yF === Qy.ERROR && (null === EF || void 0 === EF ? void 0 : EF.consoleErrorAsLog)) {
                const {
                  value: LF,
                  type: EF,
                  stackFrames: UF
                } = ky(VF, this.errorSerializer);
                this.api.pushLog(LF ? [FF.consoleErrorPrefix + LF] : VF, {
                  level: yF,
                  context: {
                    value: null !== LF && void 0 !== LF ? LF : "",
                    type: null !== EF && void 0 !== EF ? EF : "",
                    stackFrames: (null === UF || void 0 === UF ? void 0 : UF.length) ? fy(UF) : ""
                  }
                })
              } else this.api.pushLog(VF, {
                level: yF
              });
            else {
              const {
                value: LF,
                type: yF,
                stackFrames: EF
              } = ky(VF, this.errorSerializer);
              if (LF && !yF && !EF) return void this.api.pushError(new Error(FF.consoleErrorPrefix + LF));
              this.api.pushError(new Error(FF.consoleErrorPrefix + LF), {
                type: yF,
                stackFrames: EF
              })
            }
          } catch (ZF) {
            this.logError(ZF)
          }
        }))
      }
      destroy() {
        var FF;
        null === (FF = this.subscription) || void 0 === FF || FF.unsubscribe(), this.subscription = void 0
      }
    };
    ny.defaultDisabledLevels = [Qy.DEBUG, Qy.TRACE, Qy.LOG], ny.consoleErrorPrefix = "console.error: ";
    const Iy = [];
    var Dy = class extends Ly {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = yy
      }
      initialize() {
        this.logDebug("Initializing"),
          function(FF) {
            const LF = window.onerror;
            window.onerror = function() {
              for (var yF = arguments.length, EF = new Array(yF), VF = 0; VF < yF; VF++) EF[VF] = arguments[VF];
              try {
                const {
                  value: LF,
                  type: yF,
                  stackFrames: VF
                } = Xy(EF), UF = EF[4];
                if (LF) {
                  const EF = {
                    type: yF,
                    stackFrames: VF
                  };
                  null != UF && (EF.originalError = UF), FF.pushError(new Error(LF), EF)
                }
              } finally {
                null === LF || void 0 === LF || LF.apply(window, EF)
              }
            }
          }(this.api),
          function(FF) {
            const LF = LF => {
              var yF;
              let EF, VF, UF = LF;
              if (UF.reason) UF = LF.reason;
              else if (null === (yF = LF.detail) || void 0 === yF ? void 0 : yF.reason) {
                var ZF;
                UF = null === (ZF = LF.detail) || void 0 === ZF ? void 0 : ZF.reason
              }
              let pF = [];
              IF(UF) ? (EF = `Non-Error promise rejection captured with value: ${String(UF)}`, VF = "UnhandledRejection") : [EF, VF, pF] = ty(UF), EF && FF.pushError(new Error(EF), {
                type: VF,
                stackFrames: pF
              })
            };
            window.addEventListener("unhandledrejection", LF), Iy.push(LF)
          }(this.api)
      }
    };
    const Wy = "unknown";
    var Ky = class extends Ly {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = yy, this.waitingForActivation = !1, this.sendViewChangedEvent = FF => {
          var LF;
          if (this.waitingForActivation || document.prerendering) return;
          const yF = FF.view;
          if (yF && yF.name !== (null === (LF = this.notifiedView) || void 0 === LF ? void 0 : LF.name)) {
            var EF, VF, UF;
            const FF = null !== (EF = null === (VF = this.notifiedView) || void 0 === VF ? void 0 : VF.name) && void 0 !== EF ? EF : Wy;
            this.notifiedView = yF, this.api.pushEvent(wL, {
              fromView: FF,
              toView: null !== (UF = yF.name) && void 0 !== UF ? UF : Wy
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
    class cy {
      t;
      o = 0;
      i = [];
      l(FF) {
        if (FF.hadRecentInput) return;
        const LF = this.i[0],
          yF = this.i.at(-1);
        this.o && LF && yF && FF.startTime - yF.startTime < 1e3 && FF.startTime - LF.startTime < 5e3 ? (this.o += FF.value, this.i.push(FF)) : (this.o = FF.value, this.i = [FF]), this.t?.(FF)
      }
    }
    const my = () => {
        const FF = performance.getEntriesByType("navigation")[0];
        if (FF && FF.responseStart > 0 && FF.responseStart < performance.now()) return FF
      },
      hy = FF => {
        if ("loading" === document.readyState) return "loading";
        const LF = my();
        if (LF) {
          if (FF < LF.domInteractive) return "loading";
          if (0 === LF.domContentLoadedEventStart || FF < LF.domContentLoadedEventStart) return "dom-interactive";
          if (0 === LF.domComplete || FF < LF.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      zy = FF => {
        const LF = FF.nodeName;
        return 1 === FF.nodeType ? LF.toLowerCase() : LF.toUpperCase().replace(/^#/, "")
      },
      By = FF => {
        let LF = "";
        try {
          for (; 9 !== FF?.nodeType;) {
            const yF = FF,
              EF = yF.id ? "#" + yF.id : [zy(yF), ...Array.from(yF.classList ?? []).sort()].join(".");
            if (LF.length + EF.length > 99) return LF || EF;
            if (LF = LF ? EF + ">" + LF : EF, yF.id) break;
            FF = yF.parentNode
          }
        } catch {}
        return LF
      },
      oy = new WeakMap;

    function sy(FF, LF) {
      let yF = oy.get(LF);
      return yF || (yF = new WeakMap, oy.set(LF, yF)), yF.get(FF) || yF.set(FF, new LF), yF.get(FF)
    }
    let Sy = -1;
    const ly = () => Sy,
      Oy = FF => {
        addEventListener("pageshow", (LF => {
          LF.persisted && (Sy = LF.timeStamp, FF(LF))
        }), !0)
      },
      jy = (FF, LF, yF, EF) => {
        let VF, UF;
        return ZF => {
          LF.value >= 0 && (ZF || EF) && (UF = LF.value - (VF ?? 0), (UF || void 0 === VF) && (VF = LF.value, LF.delta = UF, LF.rating = ((FF, LF) => FF > LF[1] ? "poor" : FF > LF[0] ? "needs-improvement" : "good")(LF.value, yF), FF(LF)))
        }
      },
      Yy = FF => {
        requestAnimationFrame((() => requestAnimationFrame((() => FF()))))
      },
      xy = () => my()?.activationStart ?? 0;
    let Ty = -1;
    const iy = new Set,
      dy = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      FE = FF => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === FF.type)
            for (const FF of iy) FF();
          isFinite(Ty) || (Ty = "visibilitychange" === FF.type ? FF.timeStamp : 0, removeEventListener("prerenderingchange", FE, !0))
        }
      },
      LE = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Ty = 1 / 0), Ty < 0) {
          const FF = xy(),
            LF = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((LF => "hidden" === LF.name && LF.startTime >= FF))?.startTime;
          Ty = LF ?? dy(), addEventListener("visibilitychange", FE, !0), addEventListener("prerenderingchange", FE, !0), Oy((() => {
            setTimeout((() => {
              Ty = dy()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Ty
          },
          onHidden(FF) {
            iy.add(FF)
          }
        }
      },
      yE = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          yF = arguments.length > 2 ? arguments[2] : void 0,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          VF = arguments.length > 4 ? arguments[4] : void 0,
          UF = arguments.length > 5 ? arguments[5] : void 0,
          ZF = arguments.length > 6 ? arguments[6] : void 0;
        const pF = my(),
          uF = pF?.navigationId || 0;
        let HF = "navigate";
        return yF ? HF = yF : ly() >= 0 ? HF = "back-forward-cache" : pF && (document.prerendering || xy() > 0 ? HF = "prerender" : document.wasDiscarded ? HF = "restore" : pF.type && (HF = pF.type.replace(/_/g, "-"))), {
          name: FF,
          value: LF,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: HF,
          navigationId: EF || uF,
          navigationInteractionId: VF,
          navigationURL: UF || pF?.name,
          navigationStartTime: ZF || 0
        }
      },
      EE = function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const EF = FF.filter((FF => PerformanceObserver.supportedEntryTypes.includes(FF)));
          if (EF.length > 0) {
            const FF = new PerformanceObserver((FF => {
              queueMicrotask((() => {
                const yF = FF.getEntries();
                EF.length > 1 && yF.sort(((FF, LF) => FF.startTime + FF.duration - (LF.startTime + LF.duration))), LF(yF)
              }))
            }));
            for (const LF of EF) FF.observe({
              type: LF,
              buffered: !0,
              ...yF
            });
            return FF
          }
        } catch {}
      },
      VE = FF => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && FF && FF.reportSoftNavs,
      UE = (FF, LF) => {
        if (FF.set(LF.navigationId, LF), FF.size > 2) {
          const LF = FF.keys().next().value;
          void 0 !== LF && FF.delete(LF)
        }
      },
      ZE = FF => {
        let LF = !1;
        return () => {
          LF || (FF(), LF = !0)
        }
      };
    class pE {
      u
    }
    const uE = FF => {
        document.prerendering ? addEventListener("prerenderingchange", FF, !0) : FF()
      },
      HE = [1800, 3e3],
      NE = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = VE(LF);
        uE((() => {
          const EF = sy(LF, pE),
            VF = LE();
          let UF, ZF = yE("FCP");
          const pF = EE(["paint"], (FF => {
            for (const LF of FF) "first-contentful-paint" === LF.name && (pF.disconnect(), LF.startTime < VF.firstHiddenTime && (ZF.value = Math.max(LF.startTime - xy(), 0), ZF.entries.push(LF), ZF.navigationId = LF.navigationId || ZF.navigationId, UF(!0)))
          }));
          pF && (UF = jy(FF, ZF, HE, LF.reportAllChanges), Oy((yF => {
            ZF = yE("FCP", -1, "back-forward-cache", ZF.navigationId, ZF.navigationInteractionId, ZF.navigationURL, ly()), UF = jy(FF, ZF, HE, LF.reportAllChanges), Yy((() => {
              ZF.value = performance.now() - yF.timeStamp, UF(!0)
            }))
          }))), yF && EE(["soft-navigation"], (yF => {
            yF.forEach((yF => {
              EF.u && yF.navigationId && UE(EF.u, yF);
              const VF = Math.max((yF.presentationTime || yF.paintTime || 0) - yF.startTime, 0);
              ZF = yE("FCP", VF, "soft-navigation", yF.navigationId, yF.interactionId, yF.name, yF.startTime), UF = jy(FF, ZF, HE, LF.reportAllChanges), UF(!0)
            }))
          }), LF)
        }))
      },
      rE = [.1, .25],
      AE = FF => FF.find((FF => 1 === FF.node?.nodeType)) || FF[0];
    let CE = 0,
      JE = 1 / 0,
      GE = 0;
    const eE = FF => {
      for (const LF of FF) LF.interactionId && (JE = Math.min(JE, LF.interactionId), GE = Math.max(GE, LF.interactionId), CE = GE ? (GE - JE) / 7 + 1 : 0)
    };
    let bE;
    const vE = () => bE ? CE : performance.interactionCount ?? 0;
    class QE {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return vE() - this.h
      }
      D() {
        this.h = vE(), this.v.length = 0, this.p.clear()
      }
      S(FF) {
        const LF = this.T(),
          yF = Math.min(this.v.length - 1, Math.floor(LF / 50));
        return !LF || -1 !== yF || "soft-navigation" !== FF && "back-forward-cache" !== FF ? this.v[yF] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(FF) {
        if (this.m?.(FF), !FF.interactionId) return;
        const LF = this.v.at(-1);
        let yF = this.p.get(FF.interactionId);
        if (yF || this.v.length < 10 || FF.duration > LF.k) {
          if (yF ? FF.duration > yF.k ? (yF.entries = [FF], yF.k = FF.duration) : FF.duration === yF.k && FF.startTime === yF.entries[0].startTime && yF.entries.push(FF) : (yF = {
              id: FF.interactionId,
              entries: [FF],
              k: FF.duration
            }, this.p.set(yF.id, yF), this.v.push(yF)), this.v.sort(((FF, LF) => LF.k - FF.k)), this.v.length > 10) {
            const FF = this.v.splice(10);
            for (const LF of FF) this.p.delete(LF.id)
          }
          this.M?.(yF)
        }
      }
    }
    const ME = FF => {
        const LF = "requestIdleCallback" in globalThis ? 1e3 : 0,
          yF = globalThis.requestIdleCallback || setTimeout,
          EF = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) FF();
        else {
          const VF = ZE(FF);
          let UF = -1;
          const ZF = () => {
            EF(UF), VF()
          };
          addEventListener("visibilitychange", ZF, {
            once: !0,
            capture: !0
          }), UF = yF((() => {
            removeEventListener("visibilitychange", ZF, {
              capture: !0
            }), VF()
          }), {
            timeout: LF
          })
        }
      },
      wE = [200, 500],
      aE = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yF = sy(LF = Object.assign({}, LF), QE);
        let EF = [],
          VF = [],
          UF = 0;
        const ZF = new WeakMap,
          pF = new WeakMap;
        let uF = !1;
        const HF = () => {
            uF || (uF = !0, ME(NF))
          },
          NF = () => {
            const FF = new Set(yF.v.map((FF => ZF.get(FF.entries[0])))),
              LF = VF.length - 10;
            VF = VF.filter(((yF, EF) => EF >= LF || FF.has(yF)));
            const pF = new Set;
            for (const yF of VF) {
              const FF = rF(yF.startTime, yF.processingEnd);
              for (const LF of FF) pF.add(LF)
            }
            const HF = EF.length - 10;
            EF = EF.filter(((FF, LF) => pF.has(FF) || LF >= HF && FF.startTime > UF)), uF = !1
          };
        yF.m = FF => {
          const yF = FF.startTime + FF.duration;
          let EF;
          UF = Math.max(UF, FF.processingEnd);
          for (let UF = VF.length - 1; UF >= 0; UF--) {
            const ZF = VF[UF];
            if (Math.abs(yF - ZF.renderTime) <= 8) {
              EF = ZF, EF.startTime = Math.min(FF.startTime, EF.startTime), EF.processingStart = Math.min(FF.processingStart, EF.processingStart), EF.processingEnd = Math.max(FF.processingEnd, EF.processingEnd), LF.includeProcessedEventEntries && EF.entries.push(FF);
              break
            }
          }
          EF || (EF = {
            startTime: FF.startTime,
            processingStart: FF.processingStart,
            processingEnd: FF.processingEnd,
            renderTime: yF,
            entries: LF.includeProcessedEventEntries ? [FF] : []
          }, VF.push(EF)), FF.interactionId && ZF.set(FF, EF), HF()
        }, yF.M = FF => {
          if (!pF.get(FF)) {
            const yF = FF.entries.find((FF => FF.target))?.target;
            if (yF) {
              const EF = LF.generateTarget?.(yF) ?? By(yF);
              pF.set(FF, EF)
            } else {
              const LF = FF.entries.find((FF => FF.targetSelector))?.targetSelector;
              LF && pF.set(FF, LF)
            }
          }
        };
        const rF = (FF, LF) => {
          const yF = [];
          for (const VF of EF)
            if (!(VF.startTime + VF.duration < FF)) {
              if (VF.startTime > LF) break;
              yF.push(VF)
            } return yF
        };
        EE(["long-animation-frame"], (FF => {
            EF = EF.concat(FF), HF()
          }), LF),
          function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const yF = LE();
            uE((() => {
              "interactionCount" in performance || bE || (bE = EE(["event"], eE, {
                durationThreshold: 0
              }));
              let EF, VF = yE("INP");
              const UF = sy(LF, QE),
                ZF = (yF, ZF, pF, uF, HF) => {
                  UF.D(), VF = yE("INP", -1, yF, ZF, pF, uF, HF), EF = jy(FF, VF, wE, LF.reportAllChanges)
                },
                pF = () => {
                  const FF = UF.S(VF.navigationType);
                  FF && FF.k !== VF.value && (VF.value = FF.k, VF.entries = FF.entries, EF())
                },
                uF = FF => {
                  pF(), EF(!0), ZF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime)
                },
                HF = function(FF) {
                  let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  ME((() => {
                    for (const LF of FF) "soft-navigation" !== LF.entryType ? UF.l(LF) : uF(LF);
                    pF(), LF && EF(!0)
                  }))
                },
                NF = ["event", "first-input"];
              VE(LF) && NF.push("soft-navigation");
              const rF = EE(NF, HF, {
                ...LF,
                durationThreshold: LF.durationThreshold ?? 40
              });
              EF = jy(FF, VF, wE, LF.reportAllChanges), rF && (yF.onHidden((() => {
                HF(rF.takeRecords(), !0)
              })), Oy((() => {
                ZF("back-forward-cache", VF.navigationId, VF.navigationInteractionId, VF.navigationURL, ly())
              })))
            }))
          }((LF => {
            FF((FF => {
              if (0 === FF.entries.length) {
                const LF = FF.navigationStartTime || 0,
                  yF = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: FF.value,
                    loadState: hy(LF)
                  };
                return Object.assign(FF, {
                  attribution: yF
                })
              }
              const LF = FF.entries[0],
                EF = ZF.get(LF),
                VF = Math.max(EF.processingStart, LF.startTime),
                UF = Math.max(LF.startTime + LF.duration, VF),
                uF = Math.min(EF.processingEnd, UF),
                HF = EF.entries.sort(((FF, LF) => FF.processingStart - LF.processingStart)),
                NF = rF(LF.startTime, uF),
                AF = yF.p.get(LF.interactionId),
                CF = {
                  interactionTarget: pF.get(AF),
                  interactionType: LF.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: LF.startTime,
                  nextPaintTime: UF,
                  processedEventEntries: HF,
                  longAnimationFrameEntries: NF,
                  inputDelay: VF - LF.startTime,
                  processingDuration: uF - VF,
                  presentationDelay: UF - uF,
                  loadState: hy(LF.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (FF => {
                const LF = FF.interactionTime,
                  yF = FF.nextPaintTime;
                if (!FF.longAnimationFrameEntries?.length || !LF || !yF) return;
                const EF = FF.inputDelay,
                  VF = FF.processingDuration;
                let UF, ZF, pF = 0,
                  uF = 0,
                  HF = 0,
                  NF = 0;
                for (const CF of FF.longAnimationFrameEntries) {
                  uF = uF + CF.startTime + CF.duration - CF.styleAndLayoutStart;
                  for (const FF of CF.scripts) {
                    const yF = FF.startTime + FF.duration;
                    if (yF < LF) continue;
                    const HF = yF - Math.max(LF, FF.startTime),
                      rF = FF.duration ? HF / FF.duration * FF.forcedStyleAndLayoutDuration : 0;
                    pF += HF - rF, uF += rF, HF > NF && (ZF = FF.startTime < LF + EF ? "input-delay" : FF.startTime >= LF + EF + VF ? "presentation-delay" : "processing-duration", UF = FF, NF = HF)
                  }
                }
                const rF = FF.longAnimationFrameEntries.at(-1),
                  AF = rF ? rF.startTime + rF.duration : 0;
                AF >= LF + EF + VF && (HF = yF - AF), UF && ZF && (FF.longestScript = {
                  entry: UF,
                  subpart: ZF,
                  intersectingDuration: NF
                }), FF.totalScriptDuration = pF, FF.totalStyleAndLayoutDuration = uF, FF.totalPaintDuration = HF, FF.totalUnattributedDuration = yF - LF - pF - uF - HF
              })(CF), Object.assign(FF, {
                attribution: CF
              })
            })(LF))
          }), LF)
      };
    class RE {
      m;
      u;
      l(FF) {
        this.m?.(FF)
      }
    }
    const qE = [2500, 4e3];
    let gE = 50;
    const fE = [];
    EE(["resource"], (FF => {
      for (const LF of FF) fE.push(LF), fE.length > gE && fE.shift()
    }));
    const tE = [800, 1800],
      XE = FF => {
        document.prerendering ? uE((() => XE(FF))) : "complete" !== document.readyState ? addEventListener("load", (() => XE(FF)), !0) : setTimeout(FF)
      },
      kE = "load_state",
      PE = "time_to_first_byte";
    var nE = class {
        constructor(FF, LF) {
          this.corePushMeasurement = FF, this.webVitalConfig = LF
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var FF;
          ! function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const yF = sy(LF = Object.assign({}, LF), cy),
              EF = new WeakMap;
            yF.t = FF => {
                if (FF?.sources?.length) {
                  const yF = AE(FF.sources),
                    VF = yF?.node;
                  if (VF) {
                    const FF = LF.generateTarget?.(VF) ?? By(VF);
                    EF.set(yF, FF)
                  }
                }
              },
              function(FF) {
                let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const yF = LE();
                NE(ZE((() => {
                  let EF, VF = yE("CLS", 0);
                  const UF = sy(LF, cy),
                    ZF = (yF, ZF, pF, uF, HF) => {
                      VF = yE("CLS", 0, yF, ZF, pF, uF, HF), UF.o = 0, EF = jy(FF, VF, rE, LF.reportAllChanges)
                    },
                    pF = function() {
                      let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      UF.o > VF.value && (VF.value = UF.o, VF.entries = UF.i), EF(FF)
                    },
                    uF = FF => {
                      pF(!0), ZF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime)
                    },
                    HF = FF => {
                      for (const LF of FF) "soft-navigation" !== LF.entryType ? UF.l(LF) : uF(LF);
                      pF()
                    },
                    NF = ["layout-shift"];
                  VE(LF) && NF.push("soft-navigation");
                  const rF = EE(NF, HF);
                  rF && (EF = jy(FF, VF, rE, LF.reportAllChanges), yF.onHidden((() => {
                    HF(rF.takeRecords()), EF(!0)
                  })), Oy((() => {
                    ZF("back-forward-cache", VF.navigationId, VF.navigationInteractionId, VF.navigationURL, ly()), Yy(EF)
                  })), setTimeout(EF))
                })))
              }((LF => {
                FF((FF => {
                  let LF = {};
                  if (FF.entries.length) {
                    const yF = FF.entries.reduce(((FF, LF) => FF.value > LF.value ? FF : LF));
                    if (yF?.sources?.length) {
                      const FF = AE(yF.sources);
                      FF && (LF = {
                        largestShiftTarget: EF.get(FF),
                        largestShiftTime: yF.startTime,
                        largestShiftValue: yF.value,
                        largestShiftSource: FF,
                        largestShiftEntry: yF,
                        loadState: hy(yF.startTime)
                      })
                    }
                  }
                  return Object.assign(FF, {
                    attribution: LF
                  })
                })(LF))
              }), LF)
          }((FF => {
            const {
              loadState: LF,
              largestShiftValue: yF,
              largestShiftTime: EF,
              largestShiftTarget: VF
            } = FF.attribution, UF = this.buildInitialValues(FF);
            this.addIfPresent(UF, "largest_shift_value", yF), this.addIfPresent(UF, "largest_shift_time", EF);
            const ZF = this.buildInitialContext(FF);
            this.addIfPresent(ZF, kE, LF), this.addIfPresent(ZF, "largest_shift_target", VF), this.pushMeasurement(UF, ZF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureFCP() {
          var FF;
          ! function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const yF = sy(LF = Object.assign({}, LF), pE);
            VE(LF) && (yF.u = new Map), NE((LF => {
              FF((FF => {
                let LF = {
                  timeToFirstByte: 0,
                  firstByteToFCP: FF.value,
                  loadState: hy(ly())
                };
                if ("soft-navigation" !== FF.navigationType) {
                  if (FF.entries.length) {
                    const yF = my(),
                      EF = FF.entries.at(-1);
                    if (yF) {
                      const VF = yF.responseStart,
                        UF = yF.activationStart || 0,
                        ZF = Math.max(0, VF - UF);
                      LF = {
                        timeToFirstByte: ZF,
                        firstByteToFCP: FF.value - ZF,
                        loadState: hy(FF.entries[0].startTime),
                        navigationEntry: yF,
                        fcpEntry: EF
                      }
                    }
                  }
                } else {
                  const EF = yF.u?.get(FF.navigationId);
                  EF && (LF = {
                    timeToFirstByte: 0,
                    firstByteToFCP: FF.value,
                    loadState: "complete",
                    navigationEntry: EF
                  })
                }
                return Object.assign(FF, {
                  attribution: LF
                })
              })(LF))
            }), LF)
          }((FF => {
            const {
              firstByteToFCP: LF,
              timeToFirstByte: yF,
              loadState: EF
            } = FF.attribution, VF = this.buildInitialValues(FF);
            this.addIfPresent(VF, "first_byte_to_fcp", LF), this.addIfPresent(VF, PE, yF);
            const UF = this.buildInitialContext(FF);
            this.addIfPresent(UF, kE, EF), this.pushMeasurement(VF, UF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureINP() {
          var FF;
          aE((FF => {
            var LF;
            const {
              interactionTime: yF,
              presentationDelay: EF,
              inputDelay: VF,
              processingDuration: UF,
              nextPaintTime: ZF,
              loadState: pF,
              interactionTarget: uF,
              interactionType: HF,
              totalScriptDuration: NF,
              totalStyleAndLayoutDuration: rF,
              totalPaintDuration: AF,
              totalUnattributedDuration: CF,
              longestScript: JF
            } = FF.attribution, GF = this.buildInitialValues(FF);
            this.addIfPresent(GF, "interaction_time", yF), this.addIfPresent(GF, "presentation_delay", EF), this.addIfPresent(GF, "input_delay", VF), this.addIfPresent(GF, "processing_duration", UF), this.addIfPresent(GF, "next_paint_time", ZF), this.addNumberIfDefined(GF, "total_script_duration", NF), this.addNumberIfDefined(GF, "total_style_and_layout_duration", rF), this.addNumberIfDefined(GF, "total_paint_duration", AF), this.addNumberIfDefined(GF, "total_unattributed_duration", CF), this.addNumberIfDefined(GF, "longest_script_intersecting_duration", null === JF || void 0 === JF ? void 0 : JF.intersectingDuration);
            const eF = this.buildInitialContext(FF);
            this.addIfPresent(eF, kE, pF), this.addIfPresent(eF, "interaction_target", uF), this.addIfPresent(eF, "interaction_type", HF), this.addIfPresent(eF, "longest_script_subpart", null === JF || void 0 === JF ? void 0 : JF.subpart), this.addIfPresent(eF, "longest_script_invoker_type", null === JF || void 0 === JF ? void 0 : JF.entry.invokerType), (null === (LF = this.webVitalConfig) || void 0 === LF ? void 0 : LF.trackAttributionSources) && (this.addIfPresent(eF, "longest_script_invoker", null === JF || void 0 === JF ? void 0 : JF.entry.invoker), this.addIfPresent(eF, "longest_script_source_url", null === JF || void 0 === JF ? void 0 : JF.entry.sourceURL), this.addIfPresent(eF, "longest_script_source_function_name", null === JF || void 0 === JF ? void 0 : JF.entry.sourceFunctionName), this.addIfPresent(eF, "longest_script_source_char_position", void 0 !== (null === JF || void 0 === JF ? void 0 : JF.entry.sourceCharPosition) ? String(JF.entry.sourceCharPosition) : void 0)), this.pushMeasurement(GF, eF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureLCP() {
          var FF;
          ! function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (LF = Object.assign({}, LF)).resourceBufferSize && (gE = LF.resourceBufferSize);
            const yF = sy(LF, RE),
              EF = new WeakMap;
            VE(LF) && (yF.u = new Map), yF.m = FF => {
                const yF = FF.element;
                if (yF) {
                  const VF = LF.generateTarget?.(yF) ?? By(yF);
                  EF.set(FF, VF)
                } else FF.id && EF.set(FF, `#${FF.id}`)
              },
              function(FF) {
                let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  yF = !1;
                const EF = VE(LF);
                uE((() => {
                  let VF, UF = LE(),
                    ZF = yE("LCP");
                  const pF = sy(LF, RE),
                    uF = (EF, pF, uF, HF, NF) => {
                      ZF = yE("LCP", -1, EF, pF, uF, HF, NF), VF = jy(FF, ZF, qE, LF.reportAllChanges), yF = !1, "soft-navigation" === EF && (UF = LE(!0))
                    },
                    HF = FF => {
                      pF.u && FF.navigationId && UE(pF.u, FF), yF || VF(!0), uF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime);
                      const LF = FF.getLargestInteractionContentfulPaint?.();
                      LF && NF([LF])
                    },
                    NF = FF => {
                      LF.reportAllChanges || EF || (FF = FF.slice(-1));
                      for (const LF of FF) {
                        if (!LF) continue;
                        if ("soft-navigation" === LF.entryType) {
                          HF(LF);
                          continue
                        }
                        let FF = 0,
                          yF = [],
                          EF = LF.startTime;
                        if ("largest-contentful-paint" === LF.entryType) FF = Math.max(LF.startTime - xy(), 0), pF.l(LF), yF = [LF];
                        else if ("interaction-contentful-paint" === LF.entryType) {
                          const VF = LF;
                          if (!ZF.navigationId) continue;
                          if ("interactionId" in VF && VF.interactionId != ZF.navigationInteractionId) continue;
                          EF = VF.largestContentfulPaint?.renderTime || 0, FF = Math.max(EF - LF.startTime, 0), VF.largestContentfulPaint && (pF.l(VF.largestContentfulPaint), yF = [VF.largestContentfulPaint])
                        }
                        EF < UF.firstHiddenTime && (ZF.value = FF, ZF.entries = yF, VF())
                      }
                    },
                    rF = ["largest-contentful-paint"];
                  EF && rF.push("interaction-contentful-paint", "soft-navigation");
                  const AF = EE(rF, NF);
                  if (AF) {
                    VF = jy(FF, ZF, qE, LF.reportAllChanges);
                    const UF = ["keydown", "click", "visibilitychange"],
                      pF = FF => {
                        if (FF.isTrusted && !yF) {
                          const FF = ZF.id;
                          ME((() => {
                            if (!yF) {
                              if (!EF) {
                                AF.disconnect();
                                for (const FF of UF) removeEventListener(FF, pF, {
                                  capture: !0
                                })
                              }
                              FF === ZF.id && (yF = !0, VF(!0))
                            }
                          }))
                        }
                      };
                    for (const FF of UF) addEventListener(FF, pF, {
                      capture: !0
                    });
                    Oy((EF => {
                      uF("back-forward-cache", ZF.navigationId, ZF.navigationInteractionId, ZF.navigationURL, ly()), VF = jy(FF, ZF, qE, LF.reportAllChanges), Yy((() => {
                        ZF.value = performance.now() - EF.timeStamp, yF = !0, VF(!0)
                      }))
                    }))
                  }
                }))
              }((LF => {
                FF((FF => {
                  let LF = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: FF.value
                  };
                  if (FF.entries.length) {
                    const VF = FF.entries.at(-1),
                      UF = FF => FF.name === VF.url && (FF.requestStart || FF.startTime) <= VF.startTime,
                      ZF = VF.url && (fE.findLast(UF) || performance.getEntriesByType("resource").findLast(UF));
                    let pF;
                    LF.target = EF.get(VF), LF.lcpEntry = VF, VF.url && (LF.url = VF.url), ZF && (LF.lcpResourceEntry = ZF);
                    let uF = 0,
                      HF = 0;
                    if ("soft-navigation" !== FF.navigationType ? (pF = my(), uF = pF?.activationStart ?? 0, HF = pF?.responseStart ?? 0) : (uF = FF.navigationStartTime || 0, pF = yF.u?.get(FF.navigationId)), pF) {
                      const yF = Math.max(0, HF - uF),
                        EF = Math.max(yF, ZF ? (ZF.requestStart || ZF.startTime) - uF : 0),
                        VF = Math.min(FF.value, Math.max(EF, ZF ? ZF.responseEnd - uF : 0));
                      LF = {
                        ...LF,
                        timeToFirstByte: yF,
                        resourceLoadDelay: EF - yF,
                        resourceLoadDuration: VF - EF,
                        elementRenderDelay: FF.value - VF,
                        navigationEntry: pF
                      }
                    }
                  }
                  return Object.assign(FF, {
                    attribution: LF
                  })
                })(LF))
              }), LF)
          }((FF => {
            var LF;
            const {
              elementRenderDelay: yF,
              resourceLoadDelay: EF,
              resourceLoadDuration: VF,
              timeToFirstByte: UF,
              target: ZF,
              url: pF,
              lcpResourceEntry: uF
            } = FF.attribution, HF = this.buildInitialValues(FF);
            this.addIfPresent(HF, "element_render_delay", yF), this.addIfPresent(HF, "resource_load_delay", EF), this.addIfPresent(HF, "resource_load_duration", VF), this.addIfPresent(HF, PE, UF);
            const NF = this.buildInitialContext(FF);
            this.addIfPresent(NF, "element", ZF), (null === (LF = this.webVitalConfig) || void 0 === LF ? void 0 : LF.trackAttributionSources) && (this.addIfPresent(NF, "resource_url", pF), this.addIfPresent(NF, "resource_delivery_type", null === uF || void 0 === uF ? void 0 : uF.deliveryType), this.addIfPresent(NF, "resource_initiator_type", null === uF || void 0 === uF ? void 0 : uF.initiatorType)), this.pushMeasurement(HF, NF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureTTFB() {
          var FF;
          ! function(FF) {
            ! function(FF) {
              let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const yF = VE(LF);
              let EF = yE("TTFB"),
                VF = jy(FF, EF, tE, LF.reportAllChanges);
              XE((() => {
                const UF = my();
                if (UF) {
                  const ZF = UF.responseStart;
                  EF.value = Math.max(ZF - xy(), 0), EF.entries = [UF], VF(!0), Oy((() => {
                    EF = yE("TTFB", 0, "back-forward-cache", EF.navigationId, EF.navigationInteractionId, EF.navigationURL, ly()), VF = jy(FF, EF, tE, LF.reportAllChanges), VF(!0)
                  })), yF && EE(["soft-navigation"], (yF => {
                    yF.forEach((yF => {
                      yF.navigationId && (EF = yE("TTFB", 0, "soft-navigation", yF.navigationId, yF.interactionId, yF.name, yF.startTime), EF.entries = [yF], VF = jy(FF, EF, tE, LF.reportAllChanges), VF(!0))
                    }))
                  }), LF)
                }
              }))
            }((LF => {
              FF((FF => {
                const LF = FF.entries[0];
                let yF = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: LF
                };
                if (FF.entries.length && LF instanceof PerformanceNavigationTiming) {
                  const EF = LF.activationStart || 0,
                    VF = Math.max((LF.workerStart || LF.fetchStart || 0) - EF, 0),
                    UF = Math.max(LF.domainLookupStart - EF, 0),
                    ZF = Math.max(LF.connectStart - EF, 0),
                    pF = Math.max(LF.connectEnd - EF, 0);
                  yF = {
                    waitingDuration: VF,
                    cacheDuration: UF - VF,
                    dnsDuration: ZF - UF,
                    connectionDuration: pF - ZF,
                    requestDuration: FF.value - pF,
                    navigationEntry: LF
                  }
                }
                return Object.assign(FF, {
                  attribution: yF
                })
              })(LF))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((FF => {
            const {
              dnsDuration: LF,
              connectionDuration: yF,
              requestDuration: EF,
              waitingDuration: VF,
              cacheDuration: UF
            } = FF.attribution, ZF = this.buildInitialValues(FF);
            this.addIfPresent(ZF, "dns_duration", LF), this.addIfPresent(ZF, "connection_duration", yF), this.addIfPresent(ZF, "request_duration", EF), this.addIfPresent(ZF, "waiting_duration", VF), this.addIfPresent(ZF, "cache_duration", UF);
            const pF = this.buildInitialContext(FF);
            this.pushMeasurement(ZF, pF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        buildInitialValues(FF) {
          return {
            [FF.name.toLowerCase()]: FF.value,
            delta: FF.delta
          }
        }
        buildInitialContext(FF) {
          var LF;
          const yF = null !== (LF = FL("com.grafana.faro.lastNavigationId", TF)) && void 0 !== LF ? LF : Wy;
          return {
            id: FF.id,
            rating: FF.rating,
            navigation_type: FF.navigationType,
            navigation_entry_id: yF
          }
        }
        pushMeasurement(FF, LF) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: FF
          }, {
            context: LF
          })
        }
        addIfPresent(FF, LF, yF) {
          yF && (FF[LF] = yF)
        }
        addNumberIfDefined(FF, LF, yF) {
          void 0 !== yF && (FF[LF] = yF)
        }
      },
      IE = class extends Ly {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = yy
        }
        initialize() {
          this.logDebug("Initializing"), new nE(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const DE = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function WE() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const LF of FF)
        if ("traceparent" === LF.name) {
          if (!DE.test(LF.description)) continue;
          const [, FF, yF] = LF.description.split("-");
          if (null != FF && null != yF) return {
            traceId: FF,
            spanId: yF
          };
          break
        }
    }

    function KE(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: yF,
        monoNow: EF
      } = LF;
      return Math.min(yF, yF - (EF - FF))
    }

    function cE(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [yF, EF] of Object.entries(LF)) {
        const LF = FF[yF];
        return null != LF && (kF(EF) ? EF.includes(LF) : LF === EF)
      }
      return !0
    }

    function mE(FF) {
      const {
        connectEnd: LF,
        connectStart: yF,
        decodedBodySize: EF,
        domainLookupEnd: VF,
        domainLookupStart: UF,
        duration: ZF,
        encodedBodySize: pF,
        fetchStart: uF,
        initiatorType: HF,
        name: NF,
        nextHopProtocol: rF,
        redirectEnd: AF,
        redirectStart: CF,
        renderBlockingStatus: JF,
        requestStart: GF,
        responseEnd: eF,
        responseStart: bF,
        responseStatus: vF,
        secureConnectionStart: QF,
        transferSize: MF,
        workerStart: wF
      } = FF;
      return {
        name: NF,
        httpHost: zE(NF),
        duration: BE(ZF),
        tcpHandshakeTime: BE(LF - yF),
        dnsLookupTime: BE(VF - UF),
        tlsNegotiationTime: BE(LF - QF),
        responseStatus: BE(vF),
        redirectTime: BE(AF - CF),
        requestTime: BE(bF - GF),
        responseTime: BE(eF - bF),
        fetchTime: BE(eF - uF),
        serviceWorkerTime: BE(wF > 0 ? uF - wF : 0),
        decodedBodySize: BE(EF),
        encodedBodySize: BE(pF),
        cacheHitStatus: function() {
          let FF = "fullLoad";
          0 === MF ? EF > 0 && (FF = "cache") : null != vF ? 304 === vF && (FF = "conditionalFetch") : pF > 0 && MF < pF && (FF = "conditionalFetch");
          return FF
        }(),
        renderBlockingStatus: BE(JF),
        protocol: rF,
        initiatorType: HF,
        visibilityState: document.visibilityState,
        ttfb: BE(bF - GF),
        transferSize: BE(MF)
      }
    }

    function hE(FF) {
      const {
        activationStart: LF,
        domComplete: yF,
        domContentLoadedEventEnd: EF,
        domContentLoadedEventStart: VF,
        domInteractive: UF,
        fetchStart: ZF,
        loadEventEnd: pF,
        loadEventStart: uF,
        responseStart: HF,
        type: NF
      } = FF, rF = function() {
        var FF;
        return null != (null === (FF = performance.timing) || void 0 === FF ? void 0 : FF.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return NL(NL({}, mE(FF)), {}, {
        pageLoadTime: BE(yF - ZF),
        documentParsingTime: BE(rF ? UF - rF : null),
        domProcessingTime: BE(yF - UF),
        domContentLoadHandlerTime: BE(EF - VF),
        onLoadTime: BE(pF - uF),
        ttfb: BE(Math.max(HF - (null !== LF && void 0 !== LF ? LF : 0), 0)),
        type: NF
      })
    }

    function zE(FF) {
      try {
        return new URL(FF).host || Wy
      } catch (LF) {
        return Wy
      }
    }

    function BE(FF) {
      return null == FF ? Wy : "number" === typeof FF ? Math.round(FF > 0 ? FF : 0).toString() : FF.toString()
    }
    const oE = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function sE(FF, LF, yF, EF, VF, UF, ZF) {
      try {
        var pF = FF[UF](ZF),
          uF = pF.value
      } catch (FF) {
        return void yF(FF)
      }
      pF.done ? LF(uF) : Promise.resolve(uF).then(EF, VF)
    }

    function SE(FF) {
      return function() {
        var LF = this,
          yF = arguments;
        return new Promise((function(EF, VF) {
          var UF = FF.apply(LF, yF);

          function ZF(FF) {
            sE(UF, EF, VF, ZF, pF, "next", FF)
          }

          function pF(FF) {
            sE(UF, EF, VF, ZF, pF, "throw", FF)
          }
          ZF(void 0)
        }))
      }
    }
    const lE = new vy;
    var OE = class extends Ly {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = yy
      }
      initialize() {
        var FF = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let LF = !1;
        const yF = () => {
          ! function(FF) {
            if ("complete" === document.readyState) FF();
            else {
              const LF = () => {
                "complete" === document.readyState && (FF(), document.removeEventListener("readystatechange", LF))
              };
              document.addEventListener("readystatechange", LF)
            }
          }(SE((function*() {
            if (LF) return;
            const yF = FF.api.pushEvent,
              {
                faroNavigationId: EF
              } = yield function(FF) {
                let LF;
                const yF = new Promise((FF => {
                  LF = FF
                }));
                return new PerformanceObserver((yF => {
                  var EF;
                  const [VF] = yF.getEntries();
                  if (null == VF || YF(VF.name)) return;
                  const UF = VF.toJSON();
                  let ZF = WE(null === UF || void 0 === UF ? void 0 : UF.serverTiming);
                  const pF = null !== (EF = FL("com.grafana.faro.lastNavigationId", TF)) && void 0 !== EF ? EF : Wy,
                    uF = NL(NL({}, hE(UF)), {}, {
                      faroNavigationId: bL(),
                      faroPreviousNavigationId: pF
                    });
                  LL("com.grafana.faro.lastNavigationId", uF.faroNavigationId, TF), FF("faro.performance.navigation", uF, void 0, {
                    spanContext: ZF,
                    timestampOverwriteMs: KE(UF.startTime)
                  }), LF(uF)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), yF
              }(yF);
            LF || null == EF || function(FF, LF, yF, EF) {
              const VF = EF.trackResources;
              new PerformanceObserver((EF => {
                const UF = EF.getEntries(),
                  ZF = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const pF of UF) {
                  if (YF(pF.name)) continue;
                  null === yF || void 0 === yF || yF.notify({
                    type: "resource"
                  });
                  const EF = pF.toJSON();
                  let UF = WE(null === EF || void 0 === EF ? void 0 : EF.serverTiming);
                  (null == VF && cE(EF, oE) || VF) && LF("faro.performance.resource", NL(NL({}, mE(EF)), {}, {
                    faroNavigationId: FF,
                    faroResourceId: bL()
                  }), void 0, {
                    spanContext: UF,
                    timestampOverwriteMs: KE(EF.startTime, ZF)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(EF, yF, lE, FF.config)
          })))
        };
        this.cancelInitialization = () => {
          LF = !0, document.removeEventListener("prerenderingchange", yF)
        }, document.prerendering ? document.addEventListener("prerenderingchange", yF, {
          once: !0
        }) : yF()
      }
      destroy() {
        var FF;
        null === (FF = this.cancelInitialization) || void 0 === FF || FF.call(this), this.cancelInitialization = void 0
      }
    };
    const jE = "data-faro-user-action-name",
      YE = jE.replace(/-name$/, "-timeout"),
      xE = 1e3;

    function TE(FF) {
      return `data-${(FF.startsWith("data-")?FF.slice(5):FF).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function iE(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sL;
      if (void 0 === FF) return LF;
      let EF = NaN;
      try {
        EF = "string" === typeof FF && "" === FF.trim() ? NaN : Number(FF)
      } catch (VF) {}
      return !Number.isFinite(EF) || EF <= 0 ? (yF(`initialActivityTimeout must be a finite number greater than zero; using ${LF} ms`), LF) : EF > 1e3 ? (yF(`initialActivityTimeout cannot exceed ${xE} ms; clamping to the maximum`), xE) : EF
    }

    function dE(FF, LF, yF) {
      return void 0 !== FF && window.clearTimeout(FF), window.setTimeout((() => {
        LF()
      }), yF)
    }

    function FV(FF) {
      return FF.type === by
    }
    let LV, yV;

    function EV() {
      return LV || (LV = new vy), yV || (yV = new MutationObserver(((FF, LF) => {
        LV.notify({
          type: "dom-mutation"
        })
      })), yV.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), LV
    }
    const VV = "fetch",
      UV = "xhr";
    let ZV, pV, uV, HV, NV = !1;

    function rV() {
      if (ZV) return ZV;

      function FF(FF) {
        ZV.notify({
          type: ey,
          request: FF
        })
      }

      function LF(FF) {
        ZV.notify({
          type: by,
          request: FF
        })
      }
      return ZV = new vy, NV || (! function(FF) {
        let {
          onRequestEnd: LF,
          onRequestStart: yF
        } = FF;
        uV || (uV = window.fetch);
        window.fetch = function() {
          var FF, EF;
          const VF = null !== (FF = xF(arguments[0])) && void 0 !== FF ? FF : "",
            UF = YF(VF),
            ZF = (null !== (EF = arguments[1]) && void 0 !== EF ? EF : {}).method,
            pF = bL();
          return UF || yF({
            url: VF,
            method: ZF,
            requestId: pF,
            apiType: VV
          }), uV.apply(this, arguments).then((FF => (UF || LF({
            url: VF,
            method: ZF,
            requestId: pF,
            apiType: VV
          }), FF))).catch((FF => {
            throw UF || LF({
              url: VF,
              method: ZF,
              requestId: pF,
              apiType: VV
            }), FF
          }))
        }
      }({
        onRequestStart: FF,
        onRequestEnd: LF
      }), function(FF) {
        let {
          onRequestStart: LF,
          onRequestEnd: yF
        } = FF;
        pV || (pV = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const FF = arguments[1],
            EF = YF(FF),
            VF = arguments[0],
            UF = bL();
          this.addEventListener("loadstart", (function() {
            EF || LF({
              url: FF,
              method: VF,
              requestId: UF,
              apiType: UV
            })
          })), this.addEventListener("load", (function() {
            EF || yF({
              url: FF,
              method: VF,
              requestId: UF,
              apiType: UV
            })
          })), this.addEventListener("error", (function() {
            EF || yF({
              url: FF,
              method: VF,
              requestId: UF,
              apiType: UV
            })
          })), this.addEventListener("abort", (function() {
            EF || yF({
              url: FF,
              method: VF,
              requestId: UF,
              apiType: UV
            })
          })), pV.apply(this, arguments)
        }
      }({
        onRequestStart: FF,
        onRequestEnd: LF
      }), NV = !0), ZV
    }
    let AV, CV = !1;
    let JV = function(FF) {
      return FF[FF.Started = 0] = "Started", FF[FF.Halted = 1] = "Halted", FF[FF.Cancelled = 2] = "Cancelled", FF[FF.Ended = 3] = "Ended", FF
    }({});
    var GV = class {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = FF, this.logDebug = LF, this.initialActivityTimeout = yF, this.http = rV(), this.dom = EV(), this.perf = (HV || (HV = new vy), CV || (AV = lE.subscribe((FF => {
          "resource" === FF.type && HV.notify({
            type: "resource-entry"
          })
        })), CV = !0), HV), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new vy).merge(this.http, this.dom, this.perf).takeWhile((() => [JV.Started, JV.Halted].includes(this.userAction.getState()))).filter((FF => !!(this.userAction.getState() !== JV.Halted || FV(FF) && this.runningRequests.has(FF.request.requestId)))).subscribe((FF => {
          (function(FF) {
            return FF.type === ey
          })(FF) && this.runningRequests.set(FF.request.requestId, FF.request), FV(FF) && this.runningRequests.delete(FF.request.requestId), FV(FF) ? this.userAction.getState() === JV.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((FF => [JV.Ended, JV.Cancelled].includes(FF))).first().subscribe((() => this.cleanup())), this.startupTid = dE(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === JV.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === JV.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = dE(this.haltTid, (() => {
          this.userAction.getState() === JV.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var FF, LF;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (FF = this.allMonitorsSub) || void 0 === FF || FF.unsubscribe(), null === (LF = this.stateSub) || void 0 === LF || LF.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(FF) {
        void 0 !== FF && window.clearTimeout(FF)
      }
    };

    function eV(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sL;
      var yF;
      const {
        api: EF,
        config: VF,
        internalLogger: UF
      } = FF, ZF = iE(null === (yF = VF.userActionsInstrumentation) || void 0 === yF ? void 0 : yF.initialActivityTimeout, 100, LF);
      return {
        processUserEvent: function(FF) {
          var LF, yF;
          const UF = null !== (LF = null === (yF = VF.userActionsInstrumentation) || void 0 === yF ? void 0 : yF.dataAttributeName) && void 0 !== LF ? LF : jE,
            ZF = FF.target;
          if (!(ZF instanceof Element)) return;
          const pF = function(FF, LF) {
              let yF = FF;
              for (; yF;) {
                if (yF.hasAttribute(LF)) return yF;
                yF = yF.parentElement
              }
              return null
            }(ZF, TE(UF)),
            uF = function(FF, LF) {
              if (!FF) return;
              const yF = function(FF) {
                  return TE(FF).slice(5).replace(/-(.)/g, ((FF, LF) => LF.toUpperCase()))
                }(LF),
                EF = FF.dataset;
              for (const VF in EF)
                if (VF === yF) return EF[VF]
            }(pF, UF);
          if (!pF || !uF) return;
          const HF = function(FF, LF) {
            const yF = FF.getAttribute(function(FF) {
              const LF = TE(FF);
              return LF.endsWith("-name") ? `${LF.slice(0,-5)}-timeout` : `${LF}-timeout`
            }(LF));
            return null === yF ? void 0 : Number(yF)
          }(pF, UF);
          EF.startUserAction(uF, {}, {
            triggerName: FF.type,
            initialActivityTimeout: HF
          })
        },
        processUserActionStarted: function(FF, yF) {
          const EF = FF,
            VF = iE(yF, ZF, LF);
          new GV(EF, UF.debug, VF).attach()
        }
      }
    }
    const bV = "user_action_start",
      vV = {
        Normal: "normal",
        Critical: "critical"
      };
    var QV = class {
        constructor() {
          this.buffer = []
        }
        addItem(FF) {
          this.buffer.push(FF)
        }
        flushBuffer(FF) {
          if (XF(FF))
            for (const LF of this.buffer) FF(LF);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      MV = class extends vy {
        constructor(FF) {
          let {
            name: LF,
            parentId: yF,
            trigger: EF,
            transports: VF,
            attributes: UF,
            trackUserActionsExcludeItem: ZF,
            importance: pF = vV.Normal,
            pushEvent: uF
          } = FF;
          super(), this.name = LF, this.attributes = UF, this.id = bL(), this.trigger = EF, this.parentId = null !== yF && void 0 !== yF ? yF : this.id, this.trackUserActionsExcludeItem = ZF, this.importance = pF, this._pushEvent = uF, this._itemBuffer = new QV, this._transports = VF, this._state = 0, this._start()
        }
        addItem(FF) {
          return 0 === this._state && (this._itemBuffer.addItem(FF), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = AL(), this._startTimeMono = CL())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((FF => {
            this._transports.execute(FF)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const FF = AL(),
            LF = CL() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((FF => {
            if (function(FF, LF) {
                return (null === LF || void 0 === LF ? void 0 : LF(FF)) || "measurement" === FF.type && "web-vitals" === FF.payload.type
              }(FF, this.trackUserActionsExcludeItem)) return void this._transports.execute(FF);
            const LF = iL(iL({}, FF), {}, {
              payload: iL(iL({}, FF.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(LF)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", iL({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: FF.toString(),
            userActionDuration: LF.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, KL(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: FF => (FF.action = {
              id: this.id,
              name: this.name
            }, FF)
          })
        }
        getState() {
          return this._state
        }
      };
    const wV = new vy;

    function aV(FF, LF) {
      return !!FF && (0 === (null === FF || void 0 === FF ? void 0 : FF.getState()) && (FF.addItem(LF), !0))
    }
    var RV = class extends Ly {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = yy
        }
        initialize() {
          const {
            processUserEvent: FF,
            processUserActionStarted: LF
          } = eV(GF, (FF => this.logWarn(FF)));
          this._processUserEvent = FF, this._processKeydown = LF => {
            [" ", "Enter"].includes(LF.key) && FF(LF)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = wV.subscribe((FF => {
            let {
              type: yF,
              userAction: EF,
              initialActivityTimeout: VF
            } = FF;
            "user_action_start" === yF && LF(EF, VF)
          }))
        }
        destroy() {
          var FF;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (FF = this._userActionSub) || void 0 === FF || FF.unsubscribe()
        }
      },
      qV = class extends Ly {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = yy, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(FF) {
          const LF = {
            blockedURI: FF.blockedURI,
            columnNumber: FF.columnNumber,
            disposition: FF.disposition,
            documentURI: FF.documentURI,
            effectiveDirective: FF.effectiveDirective,
            lineNumber: FF.lineNumber,
            originalPolicy: FF.originalPolicy,
            referrer: FF.referrer,
            sample: FF.sample,
            sourceFile: FF.sourceFile,
            statusCode: FF.statusCode,
            violatedDirective: FF.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", KL(LF))
        }
      };
    var gV = class extends vy {
      constructor(FF, LF) {
        var yF, EF, VF, UF;
        super(), this._tracking = !1, this.eventsObservable = FF, this._options = {
          inactivityMs: null !== (yF = null === LF || void 0 === LF ? void 0 : LF.inactivityMs) && void 0 !== yF ? yF : 100,
          drainTimeoutMs: null !== (EF = null === LF || void 0 === LF ? void 0 : LF.drainTimeoutMs) && void 0 !== EF ? EF : 1e4,
          isOperationStart: null !== (VF = null === LF || void 0 === LF ? void 0 : LF.isOperationStart) && void 0 !== VF ? VF : () => {},
          isOperationEnd: null !== (UF = null === LF || void 0 === LF ? void 0 : LF.isOperationEnd) && void 0 !== UF ? UF : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((FF => {
          var LF;
          this._lastEventTime = CL(), null === (LF = this._currentEvents) || void 0 === LF || LF.push(FF);
          const yF = this._options.isOperationStart(FF);
          var EF;
          yF && (null === (EF = this._activeOperations) || void 0 === EF || EF.set(yF, !0));
          const VF = this._options.isOperationEnd(FF);
          var UF;
          VF && (null === (UF = this._activeOperations) || void 0 === UF || UF.delete(VF));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = CL(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let FF;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), FF = this.hasActiveOperations() ? CL() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: FF
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = fV(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = fV(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(FF) {
        FF && clearTimeout(FF)
      }
    };

    function fV(FF, LF, yF) {
      return FF && clearTimeout(FF), FF = setTimeout((() => {
        LF()
      }), yF)
    }
    let tV;
    const XV = new Set,
      kV = new Map;
    let PV, nV, IV, DV, WV, KV, cV, mV, hV = !1;
    var zV = class extends Ly {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = yy
      }
      initialize() {
        const FF = rV(),
          LF = EV(),
          yF = function() {
            function FF(FF, LF) {
              const yF = null !== LF && void 0 !== LF ? LF : location.href;
              yF !== nV && (PV.notify({
                type: "url-change",
                from: nV,
                to: yF,
                trigger: FF
              }), nV = yF)
            }
            if (PV || (PV = new vy, nV = location.href), !hV)
              if ("navigation" in window && "NavigateEvent" in window) {
                cV = LF => {
                  try {
                    const yF = null === LF || void 0 === LF ? void 0 : LF.destination;
                    (null === yF || void 0 === yF ? void 0 : yF.sameDocument) && "string" === typeof yF.url && FF("navigate", yF.url)
                  } catch (yF) {}
                }, window.navigation.addEventListener("navigate", cV);
                const LF = window.NavigateEvent;
                LF && LF.prototype && "function" === typeof LF.prototype.intercept && (mV || (mV = LF.prototype.intercept), LF.prototype.intercept = function(LF) {
                  try {
                    const LF = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      yF = null === this || void 0 === this ? void 0 : this.destination;
                    LF && yF && !1 === yF.sameDocument && "string" === typeof yF.url && FF("navigate-intercept", yF.url)
                  } catch (yF) {}
                  return mV.call(this, LF)
                }), hV = !0
              } else IV || (IV = window.history.pushState), window.history.pushState = function() {
                for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
                const VF = IV.apply(window.history, yF);
                return FF("pushState"), VF
              }, DV || (DV = window.history.replaceState), window.history.replaceState = function() {
                for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
                const VF = DV.apply(window.history, yF);
                return FF("replaceState"), VF
              }, WV = () => FF("popstate"), KV = () => FF("hashchange"), window.addEventListener("popstate", WV), window.addEventListener("hashchange", KV), hV = !0;
            return PV
          }(),
          EF = (VF = ["pointerdown", "keydown"], tV || (tV = new vy), VF.forEach((FF => {
            if (!XV.has(FF)) {
              const LF = () => {
                tV.notify({
                  type: "interaction",
                  name: FF
                })
              };
              window.addEventListener(FF, LF), XV.add(FF), kV.set(FF, LF)
            }
          })), tV);
        var VF;
        const UF = new gV((new vy).merge(FF, LF, yF), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: FF => function(FF) {
            return FF.type === ey
          }(FF) ? FF.request.requestId : void 0,
          isOperationEnd: FF => function(FF) {
            return FF.type === by
          }(FF) ? FF.request.requestId : void 0
        });
        UF.filter((FF => "tracking-ended" === FF.message)).subscribe((FF => {
          var LF, yF;
          if ((null === (LF = FF.events) || void 0 === LF ? void 0 : LF.some((FF => "url-change" === FF.type))) && (null === (yF = FF.events) || void 0 === yF ? void 0 : yF.some((FF => "dom-mutation" === FF.type)))) {
            var EF;
            const LF = null === (EF = FF.events) || void 0 === EF ? void 0 : EF.find((FF => "url-change" === FF.type));
            GF.api.pushEvent("faro.navigation", {
              fromUrl: null === LF || void 0 === LF ? void 0 : LF.from,
              toUrl: null === LF || void 0 === LF ? void 0 : LF.to,
              sameDocument: String(!0),
              duration: FF.duration
            })
          }
        })), EF.subscribe((() => {
          UF.startTracking()
        }))
      }
    };

    function BV() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const LF = [new RV, new Dy, new IE, new Ey, new Ky, new zV];
      return !1 !== FF.enablePerformanceInstrumentation && LF.unshift(new OE), !1 !== FF.enableContentSecurityPolicyInstrumentation && LF.push(new qV), !1 !== FF.captureConsole && LF.push(new ny), LF
    }
    var oV = yF(10405);
    let sV, SV;

    function lV() {
      const FF = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return sV === FF && SV || (SV = new oV.UAParser(FF).getResult(), sV = FF), SV
    }
    const OV = () => {
        const {
          browser: FF,
          os: LF,
          ua: yF
        } = lV(), {
          name: EF,
          version: VF
        } = FF, {
          name: UF,
          version: ZF
        } = LF, pF = navigator.language, uF = yF.includes("Mobi"), HF = function() {
          if (!EF || !VF) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== EF && void 0 !== EF ? EF : Wy,
            version: null !== VF && void 0 !== VF ? VF : Wy,
            os: `${null!==UF&&void 0!==UF?UF:Wy} ${null!==ZF&&void 0!==ZF?ZF:Wy}`,
            userAgent: null !== yF && void 0 !== yF ? yF : Wy,
            language: null !== pF && void 0 !== pF ? pF : Wy,
            mobile: uF,
            brands: null !== HF && void 0 !== HF ? HF : Wy,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      jV = () => {
        const {
          name: FF,
          version: LF
        } = lV().os;
        if (!FF && !LF) return {};
        const yF = {};
        return FF && (yF.name = FF), LF && (yF.version = LF), {
          os: yF
        }
      };

    function YV(FF) {
      var LF, yF, EF;
      return {
        id: null !== (LF = null === (yF = GF.config) || void 0 === yF || null === (yF = yF.sessionTracking) || void 0 === yF || null === (EF = yF.generateSessionId) || void 0 === EF ? void 0 : EF.call(yF)) && void 0 !== LF ? LF : bL(),
        attributes: FF
      }
    }
    const xV = () => ({
      sdk: {
        name: "faro-web",
        version: yy
      }
    });
    var TV = class extends Fy {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let iV = function(FF) {
      return FF.EXCEPTION = "exception", FF.LOG = "log", FF.MEASUREMENT = "measurement", FF.TRACE = "trace", FF.EVENT = "event", FF
    }({});
    const dV = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function FU(FF, LF) {
      var yF, EF;
      if (void 0 === LF) return FF;
      if (void 0 === FF) return {
        resourceSpans: LF
      };
      const VF = null === (yF = FF.resourceSpans) || void 0 === yF ? void 0 : yF[0];
      if (void 0 === VF) return FF;
      const UF = (null === VF || void 0 === VF ? void 0 : VF.scopeSpans) || [],
        ZF = (null === LF || void 0 === LF || null === (EF = LF[0]) || void 0 === EF ? void 0 : EF.scopeSpans) || [];
      return iL(iL({}, FF), {}, {
        resourceSpans: [iL(iL({}, VF), {}, {
          scopeSpans: [...UF, ...ZF]
        })]
      })
    }

    function LU(FF) {
      let LF = {
        meta: {}
      };
      return void 0 !== FF[0] && (LF.meta = FF[0].meta), FF.forEach((FF => {
        switch (FF.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const yF = dV[FF.type],
              EF = LF[yF];
            LF = iL(iL({}, LF), {}, {
              [yF]: void 0 === EF ? [FF.payload] : [...EF, FF.payload]
            });
            break
          }
          case "trace":
            LF = iL(iL({}, LF), {}, {
              traces: FU(LF.traces, FF.payload.resourceSpans)
            })
        }
      })), LF
    }
    var yU = class extends TV {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = FF, this.name = "@grafana/faro-web-sdk:transport-console", this.version = yy
      }
      send(FF) {
        var LF;
        return this.unpatchedConsole[null !== (LF = this.options.level) && void 0 !== LF ? LF : Qy.DEBUG]("New event", LU([FF]))
      }
    };
    const EU = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      VU = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      UU = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      ZU = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      pU = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      uU = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function HU(FF) {
      let {
        weekday: LF,
        day: yF,
        month: EF,
        year: VF,
        hour: UF,
        minute: ZF,
        second: pF
      } = FF;
      if (VF < 1900 || yF < 1 || UF > 23 || ZF > 59 || pF > 60) return;
      const uF = 60 === pF,
        HF = new Date(0);
      return HF.setUTCFullYear(VF, EF, yF), HF.setUTCHours(UF, ZF, uF ? 59 : pF, 0), HF.getUTCDay() === LF && HF.getUTCDate() === yF && HF.getUTCMonth() === EF && HF.getUTCFullYear() === VF && HF.getUTCHours() === UF && HF.getUTCMinutes() === ZF && HF.getUTCSeconds() === (uF ? 59 : pF) ? HF.getTime() + (uF ? 1e3 : 0) : void 0
    }
    var NU = class {
      constructor(FF) {
        this.options = FF, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var FF = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const LF = this.sequence++;
        let yF = !1;
        return {
          deliver: function() {
            var yF = SE((function*(yF) {
              const EF = FF.options.getNow();
              let VF, UF = 0;
              for (;;) {
                var ZF, pF, uF;
                const HF = FF.options.retry.maxAttempts - UF,
                  NF = yield FF.runAttempt((() => yF(HF, FF.unloading)), UF > 0);
                if (UF += NF.attemptsMade, "success" === NF.kind) return {
                  kind: "success",
                  attempts: UF,
                  elapsedTimeMs: FF.options.getNow() - EF
                };
                if (VF = NF.failure, "terminal" === NF.kind || FF.unloading) return {
                  kind: "terminal",
                  attempts: UF,
                  elapsedTimeMs: FF.options.getNow() - EF,
                  failure: VF
                };
                if (UF >= FF.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: UF,
                  elapsedTimeMs: FF.options.getNow() - EF,
                  failure: VF,
                  reason: "retries-exhausted"
                };
                if (null != NF.retryAfterMs && NF.retryAfterMs > FF.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: UF,
                  elapsedTimeMs: FF.options.getNow() - EF,
                  failure: VF,
                  reason: "retry-after-too-long"
                };
                const rF = Math.min(null !== (ZF = NF.retryAfterMs) && void 0 !== ZF ? ZF : FF.options.retry.initialBackoffMs * Math.pow(FF.options.retry.backoffMultiplier, UF - 1), FF.options.retry.maxBackoffMs);
                if (null === (pF = (uF = FF.options).onRetry) || void 0 === pF || pF.call(uF, rF, UF + 1), yield FF.waitForTurn(LF, rF)) {
                  const LF = FF.options.retry.maxAttempts - UF,
                    VF = yield FF.runAttempt((() => yF(LF, !0)));
                  return UF += VF.attemptsMade, {
                    kind: "success" === VF.kind ? "success" : "terminal",
                    attempts: UF,
                    elapsedTimeMs: FF.options.getNow() - EF,
                    failure: "success" === VF.kind ? void 0 : VF.failure
                  }
                }
              }
            }));
            return function(FF) {
              return yF.apply(this, arguments)
            }
          }(),
          release: () => {
            yF || (yF = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const FF = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const LF of FF) LF.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((yF, EF) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const LF = () => {
                this.inProgress--, this.runNextAttempt()
              };
              FF().then((FF => {
                LF(), yF(FF)
              }), (FF => {
                LF(), EF(FF)
              }))
            },
            isRedelivery: LF
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const FF = this.options.getNow(),
            LF = this.attemptQueue.findIndex((LF => {
              let {
                isRedelivery: yF
              } = LF;
              return this.unloading || !yF || FF >= this.nextSendAt
            }));
          if (LF < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - FF)));
          const [yF] = this.attemptQueue.splice(LF, 1);
          yF.isRedelivery && !this.unloading && (this.nextSendAt = FF + 1), yF.run()
        }
      }
      waitForTurn(FF, LF) {
        const yF = Math.min(LF * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((LF => {
          this.waiting.push({
            sequence: FF,
            readyAt: this.options.getNow() + yF,
            resolve: LF
          }), this.waiting.sort(((FF, LF) => FF.readyAt === LF.readyAt ? FF.sequence - LF.sequence : FF.readyAt - LF.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const FF = this.waiting[0],
          LF = FF.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const LF = this.waiting.indexOf(FF);
          LF >= 0 && this.waiting.splice(LF, 1), FF.resolve(!1), this.scheduleNext()
        }), Math.max(0, LF - this.options.getNow()))
      }
    };

    function rU(FF, LF) {
      if (null == FF) return {};
      var yF, EF, VF = function(FF, LF) {
        if (null == FF) return {};
        var yF = {};
        for (var EF in FF)
          if ({}.hasOwnProperty.call(FF, EF)) {
            if (LF.includes(EF)) continue;
            yF[EF] = FF[EF]
          } return yF
      }(FF, LF);
      if (Object.getOwnPropertySymbols) {
        var UF = Object.getOwnPropertySymbols(FF);
        for (EF = 0; EF < UF.length; EF++) yF = UF[EF], LF.includes(yF) || {}.propertyIsEnumerable.call(FF, yF) && (VF[yF] = FF[yF])
      }
      return VF
    }

    function AU(FF) {
      const {
        size: LF,
        concurrency: yF
      } = FF, EF = [];
      let VF = 0;
      const UF = () => {
        if (VF < yF && EF.length) {
          const {
            producer: FF,
            resolve: LF,
            reject: yF
          } = EF.shift();
          VF++, FF().then((FF => {
            VF--, UF(), LF(FF)
          }), (FF => {
            VF--, UF(), yF(FF)
          }))
        }
      };
      return {
        add: FF => {
          if (EF.length + VF >= LF) throw new Error("Task buffer full");
          return new Promise(((LF, yF) => {
            EF.push({
              producer: FF,
              resolve: LF,
              reject: yF
            }), UF()
          }))
        }
      }
    }
    const CU = ["headers"],
      JU = ["keepalive", "signal"],
      GU = new Set([408, 425, 429, 500, 502, 503, 504]),
      eU = new Set([429, 503]);
    let bU = 0,
      vU = 0;
    var QU = class extends Error {};
    var MU = class extends TV {
      constructor(FF) {
        var LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF;
        super(), this.options = FF, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = yy, this.pendingCustomSends = 0, this.getNow = null !== (LF = FF.getNow) && void 0 !== LF ? LF : Date.now, this.requestTimeoutMs = null !== (yF = FF.requestTimeoutMs) && void 0 !== yF ? yF : 1e4, this.compressionEnabled = null !== (EF = FF.requestCompression) && void 0 !== EF && EF && "undefined" !== typeof CompressionStream, FF.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new NU({
          bufferSize: null !== (VF = FF.bufferSize) && void 0 !== VF ? VF : 30,
          concurrency: null !== (UF = FF.concurrency) && void 0 !== UF ? UF : 5,
          retry: {
            maxAttempts: null !== (ZF = null === (pF = FF.retry) || void 0 === pF ? void 0 : pF.maxAttempts) && void 0 !== ZF ? ZF : 3,
            initialBackoffMs: null !== (uF = null !== (HF = null === (NF = FF.retry) || void 0 === NF ? void 0 : NF.initialBackoffMs) && void 0 !== HF ? HF : FF.defaultRateLimitBackoffMs) && void 0 !== uF ? uF : 1e3,
            maxBackoffMs: null !== (rF = null === (AF = FF.retry) || void 0 === AF ? void 0 : AF.maxBackoffMs) && void 0 !== rF ? rF : 3e4,
            backoffMultiplier: null !== (CF = null === (JF = FF.retry) || void 0 === JF ? void 0 : JF.backoffMultiplier) && void 0 !== CF ? CF : 2
          },
          getNow: this.getNow,
          getRandom: null !== (GF = FF.getRandom) && void 0 !== GF ? GF : Math.random,
          onRetry: (FF, LF) => {
            this.logDebug(`Retrying failed request after ${FF}ms. Attempt ${LF}.`)
          }
        }), this.customPromiseBuffer = AU({
          size: null !== (eF = FF.bufferSize) && void 0 !== eF ? eF : 30,
          concurrency: null !== (bF = FF.concurrency) && void 0 !== bF ? bF : 5
        }), this.defaultPromiseBuffer = {
          add: FF => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(FF);
            const LF = this.deliveryQueue.reserve();
            if (!LF) throw new Error("Task buffer full");
            return this.runBufferedTask(LF, FF)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (FF => {
          FF.persisted && this.deliveryQueue.resume()
        })))
      }
      send(FF) {
        var LF = this;
        return SE((function*() {
          const yF = LF.promiseBuffer;
          if (yF !== LF.defaultPromiseBuffer || yF.add !== LF.defaultBufferAdd) {
            LF.pendingCustomSends++;
            try {
              yield yF.add((() => LF.deliver(FF)))
            } catch (EF) {
              LF.logError("Permanent delivery failure", {
                error: EF,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              LF.pendingCustomSends--
            }
          } else yield LF.deliver(FF)
        }))()
      }
      runBufferedTask(FF, LF) {
        return SE((function*() {
          let yF;
          try {
            return yield FF.deliver(SE((function*() {
              return yF = yield LF(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), yF
          } finally {
            FF.release()
          }
        }))()
      }
      deliver(FF) {
        var LF = this;
        return SE((function*() {
          const yF = LF.deliveryQueue.reserve();
          if (yF) try {
            const EF = yield LF.prepareRequest(FF), VF = yield yF.deliver(((FF, yF) => LF.performAttempt(EF, FF, yF)));
            "terminal" === VF.kind && LF.logError("retries-exhausted" === VF.reason ? "Delivery retries exhausted" : "Permanent delivery failure", NL(NL({}, VF.failure), {}, {
              reason: VF.reason,
              attempts: VF.attempts,
              elapsedTimeMs: VF.elapsedTimeMs
            }))
          } catch (EF) {
            LF.logError("Permanent delivery failure", {
              error: EF,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            yF.release()
          } else LF.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var FF;
        return [this.options.url].concat(null !== (FF = this.config.ignoreUrls) && void 0 !== FF ? FF : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(FF) {
        var LF = this;
        return SE((function*() {
          var yF, EF;
          const VF = LU(FF),
            UF = null === (yF = VF.meta.session) || void 0 === yF ? void 0 : yF.id,
            ZF = JSON.stringify(VF),
            pF = null !== (EF = LF.options.requestOptions) && void 0 !== EF ? EF : {},
            {
              headers: uF = {}
            } = pF,
            HF = rU(pF, CU),
            {
              keepalive: NF,
              signal: rF
            } = HF,
            AF = rU(HF, JU),
            CF = {};
          for (const [FF, LF] of Object.entries(uF)) CF[FF] = "function" === typeof LF ? yield LF(): LF;
          let JF = ZF,
            GF = function(FF) {
              return "undefined" === typeof TextEncoder ? FF.length : (new TextEncoder).encode(FF).byteLength
            }(ZF);
          const eF = {};
          return LF.compressionEnabled && (JF = yield LF.compress(ZF), GF = JF.size, eF["Content-Encoding"] = "gzip"), {
            bodySize: GF,
            sessionId: UF,
            requestInit: NL({
              method: "POST",
              headers: NL(NL(NL(NL(NL({
                "Content-Type": "application/json"
              }, eF), CF), LF.options.apiKey ? {
                "x-api-key": LF.options.apiKey
              } : {}), UF ? {
                "x-faro-session-id": UF
              } : {}), {}, {
                "Idempotency-Key": bL(20)
              }),
              body: JF
            }, AF)
          }
        }))()
      }
      performAttempt(FF, LF, yF) {
        var EF = this;
        return SE((function*() {
          var VF;
          const UF = null === (VF = EF.options.requestOptions) || void 0 === VF ? void 0 : VF.signal;
          if (null === UF || void 0 === UF ? void 0 : UF.aborted) return {
            kind: "terminal",
            failure: {
              error: UF.reason
            },
            attemptsMade: 0
          };
          let ZF = 0;
          try {
            var pF;
            const VF = yield EF.fetchWithKeepaliveFallback(FF.requestInit, FF.bodySize, !!yF || (null === (pF = EF.options.requestOptions) || void 0 === pF ? void 0 : pF.keepalive), LF, (() => ZF++));
            if (EF.handleResponse(VF, FF.sessionId), VF.status >= 200 && VF.status < 300) return {
              kind: "success",
              attemptsMade: ZF
            };
            const UF = {
              status: VF.status
            };
            return !GU.has(VF.status) || yF ? {
              kind: "terminal",
              failure: UF,
              attemptsMade: ZF
            } : {
              kind: "retry",
              failure: UF,
              attemptsMade: ZF,
              retryAfterMs: eU.has(VF.status) ? EF.getRetryAfterDelayMs(VF) : void 0
            }
          } catch (uF) {
            const FF = {
              error: uF
            };
            return (null === UF || void 0 === UF ? void 0 : UF.aborted) || !EF.isFetchNetworkError(uF) || yF ? {
              kind: "terminal",
              failure: FF,
              attemptsMade: ZF
            } : {
              kind: "retry",
              failure: FF,
              attemptsMade: ZF
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(FF, LF, yF, EF, VF) {
        var UF = this;
        return SE((function*() {
          const ZF = UF.getNow(),
            pF = UF.reserveKeepalive(LF, yF);
          try {
            return yield UF.fetchWithTimeout(NL(NL({}, FF), {}, {
              keepalive: pF.keepalive
            }), UF.requestTimeoutMs, VF)
          } catch (HF) {
            var uF;
            if (pF.keepalive && EF > 1 && UF.isFetchNetworkError(HF) && !(HF instanceof QU) && !(null === (uF = UF.options.requestOptions) || void 0 === uF || null === (uF = uF.signal) || void 0 === uF ? void 0 : uF.aborted)) {
              UF.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const LF = UF.requestTimeoutMs - (UF.getNow() - ZF);
              return UF.fetchWithTimeout(NL(NL({}, FF), {}, {
                keepalive: !1
              }), LF, VF)
            }
            throw HF
          } finally {
            pF.release()
          }
        }))()
      }
      fetchWithTimeout(FF, LF, yF) {
        var EF = this;
        return SE((function*() {
          var VF;
          const UF = null === (VF = EF.options.requestOptions) || void 0 === VF ? void 0 : VF.signal;
          if (EF.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return yF(), fetch(EF.options.url, NL(NL({}, FF), {}, {
            signal: UF
          }));
          if (LF <= 0) throw new QU("Request timed out");
          const ZF = new AbortController,
            pF = () => ZF.abort(null === UF || void 0 === UF ? void 0 : UF.reason);
          null === UF || void 0 === UF || UF.addEventListener("abort", pF, {
            once: !0
          });
          let uF = !1;
          const HF = setTimeout((() => {
            uF = !0, ZF.abort()
          }), LF);
          try {
            return yF(), yield fetch(EF.options.url, NL(NL({}, FF), {}, {
              signal: ZF.signal
            }))
          } catch (NF) {
            if (uF && !(null === UF || void 0 === UF ? void 0 : UF.aborted)) throw new QU("Request timed out");
            throw NF
          } finally {
            clearTimeout(HF), null === UF || void 0 === UF || UF.removeEventListener("abort", pF)
          }
        }))()
      }
      getRetryAfterDelayMs(FF) {
        const LF = FF.headers.get("Retry-After");
        if (!LF) return;
        if (/^\d+$/.test(LF)) {
          const FF = 1e3 * Number(LF);
          return Number.isFinite(FF) ? FF : Number.POSITIVE_INFINITY
        }
        const yF = this.getNow(),
          EF = function(FF, LF) {
            const yF = EU.exec(FF);
            if (yF) {
              const [, FF, LF, EF, VF, UF, ZF, pF] = yF;
              return HU({
                weekday: ZU.indexOf(FF),
                day: Number(LF),
                month: uU.indexOf(EF),
                year: Number(VF),
                hour: Number(UF),
                minute: Number(ZF),
                second: Number(pF)
              })
            }
            const EF = VU.exec(FF);
            if (EF) {
              const [, FF, yF, ZF, pF, uF, HF, NF] = EF, rF = new Date(LF);
              if (Number.isNaN(rF.getTime())) return;
              const AF = rF.getUTCFullYear();
              let CF = 100 * Math.floor(AF / 100) + Number(pF);
              CF < AF && (CF += 100);
              const JF = uU.indexOf(ZF),
                GF = {
                  month: JF,
                  day: Number(yF),
                  hour: Number(uF),
                  minute: Number(HF),
                  second: Number(NF),
                  millisecond: 0
                },
                eF = {
                  month: rF.getUTCMonth(),
                  day: rF.getUTCDate(),
                  hour: rF.getUTCHours(),
                  minute: rF.getUTCMinutes(),
                  second: rF.getUTCSeconds(),
                  millisecond: rF.getUTCMilliseconds()
                };
              return (CF > AF + 50 || CF === AF + 50 && (UF = eF, ((VF = GF).month - UF.month || VF.day - UF.day || VF.hour - UF.hour || VF.minute - UF.minute || VF.second - UF.second || VF.millisecond - UF.millisecond) > 0)) && (CF -= 100), HU({
                weekday: pU.indexOf(FF),
                day: Number(yF),
                month: JF,
                year: CF,
                hour: Number(uF),
                minute: Number(HF),
                second: Number(NF)
              })
            }
            var VF, UF;
            const ZF = UU.exec(FF);
            if (!ZF) return;
            const [, pF, uF, HF, NF, rF, AF, CF, JF] = ZF;
            return HU({
              weekday: ZU.indexOf(pF),
              day: Number(null !== HF && void 0 !== HF ? HF : NF),
              month: uU.indexOf(uF),
              year: Number(JF),
              hour: Number(rF),
              minute: Number(AF),
              second: Number(CF)
            })
          }(LF, yF);
        return null == EF ? void 0 : Math.max(0, EF - yF)
      }
      reserveKeepalive(FF, LF) {
        if (!1 === LF || FF > 6e4 || bU + FF > 6e4 || vU >= 9) return {
          keepalive: !1,
          release: sL
        };
        bU += FF, vU++;
        let yF = !1;
        return {
          keepalive: !0,
          release: () => {
            yF || (yF = !0, bU -= FF, vU--)
          }
        }
      }
      handleResponse(FF, LF) {
        202 === FF.status && "invalid" === FF.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), LF), FF.text().catch(sL)
      }
      isFetchNetworkError(FF) {
        return FF instanceof TypeError || FF instanceof QU || FF instanceof DOMException && "AbortError" === FF.name
      }
      compress(FF) {
        return SE((function*() {
          const LF = [],
            yF = new ReadableStream({
              start(LF) {
                LF.enqueue((new TextEncoder).encode(FF)), LF.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: FF,
              value: EF
            } = yield yF.read();
            if (FF) return new Blob(LF);
            LF.push(EF)
          }
        }))()
      }
      extendFaroSession(FF, LF, yF) {
        var EF, VF;
        const UF = FF.sessionTracking;
        if (!(null === UF || void 0 === UF ? void 0 : UF.enabled)) return void LF("Session expired.");
        const {
          fetchUserSession: ZF,
          storeUserSession: pF
        } = oL(UF), uF = null === (EF = this.metas.value.session) || void 0 === EF ? void 0 : EF.id, HF = null === (VF = ZF()) || void 0 === VF ? void 0 : VF.sessionId;
        yF && yF === uF && yF === HF ? (kL({
          fetchUserSession: ZF,
          storeUserSession: pF
        })({
          forceSessionExtend: !0
        }), LF("Session expired; created new session.")) : LF("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const wU = () => {
      const FF = window.k6;
      return {
        k6: NL({
          isK6Browser: !0
        }, (null === FF || void 0 === FF ? void 0 : FF.testRunId) && {
          testRunId: null === FF || void 0 === FF ? void 0 : FF.testRunId
        })
      }
    };
    let aU, RU;

    function qU() {
      let {
        generatePageId: FF,
        initialPageMeta: LF
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const yF = location.href;
        return XF(FF) && aU !== yF && (aU = yF, RU = FF(location)), {
          page: NL(NL({
            url: yF
          }, RU ? {
            id: RU
          } : {}), LF)
        }
      }
    }

    function gU() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dL,
        LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const yF = lL;
      return LF > 0 && (yF.error = LF >= 1 ? function() {
        for (var LF = arguments.length, EF = new Array(LF), VF = 0; VF < LF; VF++) EF[VF] = arguments[VF];
        FF.error(`${yF.prefix}\n`, ...EF)
      } : sL, yF.warn = LF >= 2 ? function() {
        for (var LF = arguments.length, EF = new Array(LF), VF = 0; VF < LF; VF++) EF[VF] = arguments[VF];
        FF.warn(`${yF.prefix}\n`, ...EF)
      } : sL, yF.info = LF >= 3 ? function() {
        for (var LF = arguments.length, EF = new Array(LF), VF = 0; VF < LF; VF++) EF[VF] = arguments[VF];
        FF.info(`${yF.prefix}\n`, ...EF)
      } : sL, yF.debug = LF >= 4 ? function() {
        for (var LF = arguments.length, EF = new Array(LF), VF = 0; VF < LF; VF++) EF[VF] = arguments[VF];
        FF.debug(`${yF.prefix}\n`, ...EF)
      } : sL), yF
    }
    const fU = "faro",
      tU = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      XU = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function kU(FF) {
      var LF, yF, VF, UF, ZF, pF;
      const uF = [],
        NF = gU(FF.unpatchedConsole, FF.internalLoggerLevel);
      FF.transports ? ((FF.url || FF.apiKey) && NF.error('if "transports" is defined, "url" and "apiKey" should not be defined'), uF.push(...FF.transports)) : FF.url ? uF.push(new MU({
        url: FF.url,
        apiKey: FF.apiKey,
        requestCompression: FF.requestCompression
      })) : NF.error('either "url" or "transports" must be defined');
      const {
        dedupe: rF = !0,
        eventDomain: AF = EF,
        globalObjectKey: CF = fU,
        instrumentations: JF = BV(),
        internalLoggerLevel: GF = OL,
        isolate: eF = !1,
        logArgsSerializer: bF = Py,
        metas: vF = nU(FF),
        paused: QF = !1,
        preventGlobalExposure: MF = !1,
        unpatchedConsole: wF = dL,
        url: aF,
        experimental: RF
      } = FF, qF = rU(FF, XU), gF = null !== (LF = null === RF || void 0 === RF ? void 0 : RF.trackNavigation) && void 0 !== LF && LF, fF = {
        dataAttributeName: TE(null !== (yF = null === (VF = FF.userActionsInstrumentation) || void 0 === VF ? void 0 : VF.dataAttributeName) && void 0 !== yF ? yF : jE),
        excludeItem: null === (UF = FF.userActionsInstrumentation) || void 0 === UF ? void 0 : UF.excludeItem,
        initialActivityTimeout: iE(null === (ZF = FF.userActionsInstrumentation) || void 0 === ZF ? void 0 : ZF.initialActivityTimeout, 100, (FF => NF.warn(FF)))
      };
      return NL(NL({}, qF), {}, {
        batching: NL(NL({}, tU), FF.batching),
        dedupe: rF,
        globalObjectKey: CF,
        instrumentations: PU(JF, FF),
        internalLoggerLevel: GF,
        isolate: eF,
        logArgsSerializer: bF,
        metas: vF,
        parseStacktrace: Gy,
        paused: QF,
        preventGlobalExposure: MF,
        transports: uF,
        unpatchedConsole: wF,
        eventDomain: AF,
        ignoreUrls: [...null !== (pF = FF.ignoreUrls) && void 0 !== pF ? pF : [], ...aF ? [aF] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: NL(NL(NL({}, HF), FF.sessionTracking), IU({
          trackGeolocation: FF.trackGeolocation,
          sessionTracking: FF.sessionTracking
        })),
        userActionsInstrumentation: fF,
        experimental: {
          trackNavigation: gF
        }
      })
    }

    function PU(FF, LF) {
      let {
        experimental: yF
      } = LF;
      var EF;
      const VF = null !== (EF = null === yF || void 0 === yF ? void 0 : yF.trackNavigation) && void 0 !== EF && EF;
      return FF.filter((FF => !("@grafana/faro-web-sdk:instrumentation-navigation" === FF.name && !VF)))
    }

    function nU(FF) {
      var LF, yF, EF;
      const {
        page: VF,
        generatePageId: UF
      } = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.pageTracking) && void 0 !== LF ? LF : {}, ZF = [OV, jV, qU({
        generatePageId: UF,
        initialPageMeta: VF
      }), ...null !== (yF = FF.metas) && void 0 !== yF ? yF : [], xV];
      return tF(null === (EF = window) || void 0 === EF ? void 0 : EF.k6) ? [...ZF, wU] : ZF
    }

    function IU(FF) {
      let {
        trackGeolocation: LF,
        sessionTracking: yF
      } = FF;
      var EF;
      const VF = {};
      return gF(LF) && (VF.geoLocationTrackingEnabled = LF), OF(VF) ? {} : {
        session: NL(NL({}, null !== (EF = null === yF || void 0 === yF ? void 0 : yF.session) && void 0 !== EF ? EF : {}), {}, {
          overrides: VF
        })
      }
    }
    const DU = new WeakSet;

    function WU(FF) {
      return DU.add(FF), FF
    }

    function KU(FF, LF) {
      if (FF.capture) return WU(FF.capture(LF));
      const yF = WU(FF.value);
      return null === LF || void 0 === LF || LF(), yF
    }

    function cU(FF) {
      const LF = `__faroBundleId_${FF}`,
        yF = null === NF || void 0 === NF ? void 0 : NF[LF];
      if ("string" === typeof yF && "" !== yF) return yF;
      const EF = "undefined" !== typeof window ? window[LF] : void 0;
      return "string" === typeof EF && "" !== EF ? EF : void 0
    }

    function mU(FF) {
      var LF, yF;
      const EF = FF.config.app.name,
        VF = EF ? function(FF) {
          return null === NF || void 0 === NF ? void 0 : NF[`__faroGitHash_${FF}`]
        }(EF) : void 0,
        UF = {
          sdk: {
            version: yy,
            name: "faro"
          },
          app: iL({
            bundleId: EF && cU(EF)
          }, void 0 !== VF ? {
            gitHash: VF
          } : {})
        },
        ZF = null === (LF = FF.config.sessionTracking) || void 0 === LF ? void 0 : LF.session;
      ZF && FF.api.setSession(ZF), FF.config.app && (UF.app = iL(iL({}, FF.config.app), UF.app)), FF.config.user && (UF.user = FF.config.user), FF.config.view && (UF.view = FF.config.view), FF.metas.add(UF, ...null !== (yF = FF.config.metas) && void 0 !== yF ? yF : [])
    }
    var hU = class {
      constructor(FF, LF) {
        var yF, EF;
        this.signalBuffer = [], this.itemLimit = null !== (yF = null === LF || void 0 === LF ? void 0 : LF.itemLimit) && void 0 !== yF ? yF : 50, this.sendTimeout = null !== (EF = null === LF || void 0 === LF ? void 0 : LF.sendTimeout) && void 0 !== EF ? EF : 250, this.paused = (null === LF || void 0 === LF ? void 0 : LF.paused) || !1, this.sendFn = FF, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(FF) {
        this.paused || (this.signalBuffer.push(FF), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(FF) {
        const LF = new Map;
        return FF.forEach((FF => {
          const yF = JSON.stringify(FF.meta);
          let EF = LF.get(yF);
          EF = void 0 === EF ? [FF] : [...EF, FF], LF.set(yF, EF)
        })), Array.from(LF.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const FF = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(FF).forEach(this.sendFn)
        } catch (LF) {
          throw this.signalBuffer = [...FF, ...this.signalBuffer], this.trimBufferToLimit(), LF
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function zU(FF, LF, yF, EF) {
      var VF;
      LF.debug("Initializing transports");
      const UF = [];
      let ZF = [];
      const pF = FF => {
        let LF = FF;
        for (const EF of ZF) {
          const FF = LF.map(EF).filter(Boolean);
          if (0 === FF.length) return [];
          LF = BU(FF, yF)
        }
        return LF
      };
      let uF;
      (null === (VF = yF.batching) || void 0 === VF ? void 0 : VF.enabled) && (uF = new hU((FF => {
        const yF = pF(FF);
        if (0 !== yF.length)
          for (const EF of UF) LF.debug(`Transporting item using ${EF.name}\n`, yF), EF.isBatched() && EF.send(yF)
      }), {
        sendTimeout: yF.batching.sendTimeout,
        itemLimit: yF.batching.itemLimit,
        paused: yF.paused
      }));
      return {
        add: function() {
          LF.debug("Adding transports");
          for (var VF = arguments.length, ZF = new Array(VF), pF = 0; pF < VF; pF++) ZF[pF] = arguments[pF];
          ZF.forEach((VF => {
            LF.debug(`Adding "${VF.name}" transport`), UF.some((FF => FF === VF)) ? LF.warn(`Transport ${VF.name} is already added`) : (VF.unpatchedConsole = FF, VF.internalLogger = LF, VF.config = yF, VF.metas = EF, UF.push(VF))
          }))
        },
        addBeforeSendHooks: function() {
          LF.debug("Adding beforeSendHooks\n", ZF);
          for (var FF = arguments.length, yF = new Array(FF), EF = 0; EF < FF; EF++) yF[EF] = arguments[EF];
          yF.forEach((FF => {
            FF && ZF.push(FF)
          }))
        },
        getBeforeSendHooks: () => [...ZF],
        execute: FF => {
          var VF;
          if (!yF.paused && zL(EF).shouldCapture()) {
            if (rF = FF.meta, !DU.has(rF)) {
              var ZF, HF, NF;
              const LF = null === (ZF = EF.value.session) || void 0 === ZF ? void 0 : ZF.id,
                VF = KU(EF);
              if (yF.paused) return;
              const UF = iL({}, FF.meta);
              (null === (HF = UF.session) || void 0 === HF ? void 0 : HF.id) === LF && (null === (NF = VF.session) || void 0 === NF ? void 0 : NF.id) !== LF && (void 0 === VF.session ? delete UF.session : UF.session = VF.session), FF = iL(iL({}, FF), {}, {
                meta: WU(UF)
              })
            }
            var rF;
            (null === (VF = yF.batching) || void 0 === VF ? void 0 : VF.enabled) && (null === uF || void 0 === uF || uF.addItem(FF)), (FF => {
              var EF;
              if ((null === (EF = yF.batching) || void 0 === EF ? void 0 : EF.enabled) && UF.every((FF => FF.isBatched()))) return;
              const [VF] = pF([FF]);
              if (void 0 !== VF)
                for (const pF of UF) {
                  var ZF;
                  LF.debug(`Transporting item using ${pF.name}\n`, VF), pF.isBatched() ? (null === (ZF = yF.batching) || void 0 === ZF ? void 0 : ZF.enabled) || pF.send([VF]) : pF.send(VF)
                }
            })(FF)
          }
        },
        isPaused: () => yF.paused,
        pause: () => {
          LF.debug("Pausing transports"), null === uF || void 0 === uF || uF.pause(), yF.paused = !0
        },
        remove: function() {
          LF.debug("Removing transports");
          for (var FF = arguments.length, yF = new Array(FF), EF = 0; EF < FF; EF++) yF[EF] = arguments[EF];
          yF.forEach((FF => {
            LF.debug(`Removing "${FF.name}" transport`);
            const yF = UF.indexOf(FF); - 1 !== yF ? UF.splice(yF, 1) : LF.warn(`Transport "${FF.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var FF = arguments.length, yF = new Array(FF), EF = 0; EF < FF; EF++) yF[EF] = arguments[EF];
          LF.debug("Removing beforeSendHooks"), ZF = ZF.filter((FF => !yF.includes(FF)))
        },
        get transports() {
          return [...UF]
        },
        unpause: () => {
          LF.debug("Unpausing transports"), null === uF || void 0 === uF || uF.start(), yF.paused = !1
        }
      }
    }

    function BU(FF, LF) {
      if (LF.preserveOriginalError)
        for (const yF of FF) "exception" === yF.type && delete yF.payload.originalError;
      return FF
    }
    let oU = dL;

    function sU(FF) {
      var LF;
      return oU = null !== (LF = FF.unpatchedConsole) && void 0 !== LF ? LF : oU, oU
    }
    let SU, lU = lL;

    function OU(FF, LF) {
      return lU = gU(FF, LF.internalLoggerLevel), lU
    }

    function jU(FF) {
      let {
        internalLogger: LF,
        config: yF,
        metas: EF,
        transports: VF,
        tracesApi: UF,
        userActionsApi: ZF
      } = FF;
      var pF;
      LF.debug("Initializing exceptions API");
      let uF = null;
      SU = null !== (pF = yF.parseStacktrace) && void 0 !== pF ? pF : SU;
      const HF = FF => {
          LF.debug("Changing stacktrace parser"), SU = null !== FF && void 0 !== FF ? FF : SU
        },
        {
          ignoreErrors: NF = [],
          preserveOriginalError: rF
        } = yF;
      return HF(yF.parseStacktrace), {
        changeStacktraceParser: HF,
        getStacktraceParser: () => SU,
        pushError: function(FF) {
          let {
            skipDedupe: pF,
            stackFrames: HF,
            type: AF,
            context: CF,
            spanContext: JF,
            timestampOverwriteMs: GF,
            originalError: eF,
            fingerprint: bF,
            fatal: vF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(FF, LF) {
              const {
                message: yF,
                name: EF,
                stack: VF
              } = LF;
              return UF = FF, ZF = yF + " " + EF + " " + VF, UF.some((FF => aF(FF) ? ZF.includes(FF) : !!ZF.match(FF)));
              var UF, ZF
            }(NF, null !== eF && void 0 !== eF ? eF : FF)) try {
            var QF, MF;
            if (!zL(EF).shouldCapture()) return;
            const NF = KL(iL(iL({}, function(FF) {
                let LF = FF.cause;
                cF(LF) ? LF = FF.cause.toString() : null !== LF && (tF(FF.cause) || kF(FF.cause)) ? LF = WL(FF.cause) : null != LF && (LF = FF.cause.toString());
                return null == LF ? {} : {
                  cause: LF
                }
              }(null !== eF && void 0 !== eF ? eF : FF)), null !== CF && void 0 !== CF ? CF : {})),
              aF = iL(iL(iL(iL({
                type: AF || FF.name || "Error",
                value: FF.message,
                timestamp: GF ? GL(GF) : JL(),
                trace: JF ? {
                  trace_id: JF.traceId,
                  span_id: JF.spanId
                } : UF.getTraceContext()
              }, OF(NF) ? {} : {
                context: NF
              }), rF ? {
                originalError: eF
              } : {}), bF ? {
                fingerprint: bF
              } : {}), void 0 !== vF ? {
                fatal: vF
              } : {});
            HF = null !== (QF = HF) && void 0 !== QF ? QF : FF.stack ? null === SU || void 0 === SU ? void 0 : SU(FF).frames : void 0, (null === HF || void 0 === HF ? void 0 : HF.length) && (aF.stacktrace = {
              frames: HF
            });
            const RF = {
              type: aF.type,
              value: aF.value,
              stacktrace: aF.stacktrace,
              context: aF.context,
              fingerprint: aF.fingerprint,
              fatal: null !== (MF = aF.fatal) && void 0 !== MF && MF
            };
            if (!pF && yF.dedupe && !wF(uF) && vL(RF, uF)) return void LF.debug("Skipping error push because it is the same as the last one\n", aF);
            const qF = uF,
              gF = KU(EF);
            if (uF !== qF && !pF && yF.dedupe && vL(RF, uF)) return;
            uF = RF;
            const fF = {
              meta: gF,
              payload: aF,
              type: "exception"
            };
            LF.debug("Pushing exception\n", fF), aV(ZF.getActiveUserAction(), fF) || VF.execute(fF)
          } catch (RF) {
            LF.error("Error pushing event", RF)
          }
        }
      }
    }

    function YU(FF, LF, yF, EF, VF) {
      LF.debug("Initializing API");
      let UF = null;
      const ZF = function(FF) {
          let {
            transports: LF,
            internalLogger: yF,
            config: EF,
            pushEvent: VF
          } = FF;
          var UF;
          const ZF = null === (UF = EF.userActionsInstrumentation) || void 0 === UF ? void 0 : UF.excludeItem;
          let pF;
          const uF = () => pF;
          return {
            startUserAction: (FF, EF, UF) => {
              if (void 0 === uF()) {
                const yF = new MV({
                  name: FF,
                  transports: LF,
                  attributes: EF,
                  trigger: (null === UF || void 0 === UF ? void 0 : UF.triggerName) || "faroApiCall",
                  importance: (null === UF || void 0 === UF ? void 0 : UF.importance) || vV.Normal,
                  trackUserActionsExcludeItem: ZF,
                  pushEvent: VF
                });
                return yF.filter((FF => [3, 2].includes(FF))).first().subscribe((() => {
                  pF = void 0
                })), wV.notify({
                  type: bV,
                  userAction: yF,
                  initialActivityTimeout: null === UF || void 0 === UF ? void 0 : UF.initialActivityTimeout
                }), pF = yF, pF
              }
              yF.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: uF
          }
        }({
          transports: VF,
          config: yF,
          internalLogger: LF,
          pushEvent: (FF, yF, EF, VF) => {
            UF ? UF(FF, yF, EF, VF) : LF.warn("pushEventImpl is not initialized. Event dropped:", {
              name: FF,
              attributes: yF,
              domain: EF,
              options: VF
            })
          }
        }),
        pF = function(FF, LF, yF, EF, VF) {
          let UF;
          return LF.debug("Initializing traces API"), {
            getOTEL: () => UF,
            getTraceContext: () => {
              const FF = null === UF || void 0 === UF ? void 0 : UF.trace.getSpanContext(UF.context.active());
              return FF ? {
                trace_id: FF.traceId,
                span_id: FF.spanId
              } : void 0
            },
            initOTEL: (FF, yF) => {
              LF.debug("Initializing OpenTelemetry"), UF = {
                trace: FF,
                context: yF
              }
            },
            isOTELInitialized: () => !!UF,
            pushTraces: FF => {
              try {
                if (!zL(EF).shouldCapture()) return;
                const yF = {
                  type: "trace",
                  payload: FF,
                  meta: KU(EF)
                };
                LF.debug("Pushing trace\n", yF), VF.execute(yF)
              } catch (yF) {
                LF.error("Error pushing trace\n", yF)
              }
            }
          }
        }(0, LF, 0, EF, VF),
        uF = {
          unpatchedConsole: FF,
          internalLogger: LF,
          userActionsApi: ZF,
          config: yF,
          metas: EF,
          transports: VF,
          tracesApi: pF
        },
        HF = function(FF) {
          let {
            internalLogger: LF,
            config: yF,
            metas: EF,
            transports: VF,
            tracesApi: UF,
            userActionsApi: ZF
          } = FF, pF = null;
          return {
            pushEvent: function(FF, uF, HF) {
              let {
                skipDedupe: NF,
                spanContext: rF,
                timestampOverwriteMs: AF,
                customPayloadTransformer: CF = FF => FF
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!zL(EF).shouldCapture()) return;
                const JF = KL(uF),
                  GF = CF({
                    name: FF,
                    domain: null !== HF && void 0 !== HF ? HF : yF.eventDomain,
                    attributes: OF(JF) ? void 0 : JF,
                    timestamp: AF ? GL(AF) : JL(),
                    trace: rF ? {
                      trace_id: rF.traceId,
                      span_id: rF.spanId
                    } : UF.getTraceContext()
                  }),
                  eF = {
                    name: GF.name,
                    attributes: GF.attributes,
                    domain: GF.domain
                  };
                if (!NF && yF.dedupe && !wF(pF) && vL(eF, pF)) return void LF.debug("Skipping event push because it is the same as the last one\n", GF);
                const bF = pF,
                  vF = KU(EF);
                if (pF !== bF && !NF && yF.dedupe && vL(eF, pF)) return;
                pF = eF;
                const QF = {
                  meta: vF,
                  payload: GF,
                  type: "event"
                };
                LF.debug("Pushing event\n", QF), aV(ZF.getActiveUserAction(), QF) || VF.execute(QF)
              } catch (JF) {
                LF.error("Error pushing event", JF)
              }
            }
          }
        }(uF);
      return UF = HF.pushEvent, iL(iL(iL(iL(iL(iL(iL({}, pF), jU(uF)), function(FF) {
        let LF, yF, EF, VF, {
          internalLogger: UF,
          metas: ZF
        } = FF;
        UF.debug("Initializing meta API");
        const pF = FF => {
            yF && ZF.remove(yF), yF = {
              user: FF
            }, ZF.add(yF)
          },
          uF = (FF, yF) => {
            var EF;
            const VF = null === yF || void 0 === yF ? void 0 : yF.overrides,
              UF = VF ? {
                overrides: iL(iL({}, null === LF || void 0 === LF || null === (EF = LF.session) || void 0 === EF ? void 0 : EF.overrides), VF)
              } : {};
            LF && ZF.remove(LF), LF = {
              session: iL(iL({}, OF(FF) ? void 0 : FF), UF)
            }, ZF.add(LF)
          },
          HF = (FF, LF) => {
            zL(ZF).notifySessionUpdate({
              type: "replace",
              session: FF,
              overrides: null === LF || void 0 === LF ? void 0 : LF.overrides
            }), uF(FF, LF)
          },
          NF = () => ZF.value.session,
          rF = () => ZF.value.page;
        return {
          setUser: pF,
          resetUser: pF,
          setSession: HF,
          resetSession: HF,
          getSession: NF,
          setView: (FF, LF) => {
            var yF;
            if ((null === LF || void 0 === LF ? void 0 : LF.overrides) && (zL(ZF).notifySessionUpdate({
                type: "overrides",
                overrides: LF.overrides
              }), uF(NF(), {
                overrides: LF.overrides
              })), (null === EF || void 0 === EF || null === (yF = EF.view) || void 0 === yF ? void 0 : yF.name) === (null === FF || void 0 === FF ? void 0 : FF.name)) return;
            const VF = EF;
            EF = {
              view: FF
            }, ZF.add(EF), VF && ZF.remove(VF)
          },
          getView: () => ZF.value.view,
          setPage: FF => {
            var LF;
            const yF = aF(FF) ? iL(iL({}, null !== (LF = null === VF || void 0 === VF ? void 0 : VF.page) && void 0 !== LF ? LF : rF()), {}, {
              id: FF
            }) : FF;
            VF && ZF.remove(VF), VF = {
              page: yF
            }, ZF.add(VF)
          },
          getPage: rF
        }
      }(uF)), function(FF) {
        let {
          internalLogger: LF,
          config: yF,
          metas: EF,
          transports: VF,
          tracesApi: UF,
          userActionsApi: ZF
        } = FF;
        var pF;
        LF.debug("Initializing logs API");
        let uF = null;
        const HF = null !== (pF = yF.logArgsSerializer) && void 0 !== pF ? pF : Py;
        return {
          pushLog: function(FF) {
            let {
              context: pF,
              level: NF,
              skipDedupe: rF,
              spanContext: AF,
              timestampOverwriteMs: CF
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!zL(EF).shouldCapture()) return;
              const JF = KL(pF),
                GF = {
                  message: HF(FF),
                  level: null !== NF && void 0 !== NF ? NF : "log",
                  context: OF(JF) ? void 0 : JF,
                  timestamp: CF ? GL(CF) : JL(),
                  trace: AF ? {
                    trace_id: AF.traceId,
                    span_id: AF.spanId
                  } : UF.getTraceContext()
                },
                eF = {
                  message: GF.message,
                  level: GF.level,
                  context: GF.context
                };
              if (!rF && yF.dedupe && !wF(uF) && vL(eF, uF)) return void LF.debug("Skipping log push because it is the same as the last one\n", GF);
              const bF = uF,
                vF = KU(EF);
              if (uF !== bF && !rF && yF.dedupe && vL(eF, uF)) return;
              uF = eF;
              const QF = {
                type: "log",
                payload: GF,
                meta: vF
              };
              LF.debug("Pushing log\n", QF), aV(ZF.getActiveUserAction(), QF) || VF.execute(QF)
            } catch (JF) {
              LF.error("Error pushing log\n", JF)
            }
          }
        }
      }(uF)), function(FF) {
        let {
          internalLogger: LF,
          config: yF,
          metas: EF,
          transports: VF,
          tracesApi: UF,
          userActionsApi: ZF
        } = FF;
        LF.debug("Initializing measurements API");
        let pF = null;
        return {
          pushMeasurement: function(FF) {
            let {
              skipDedupe: uF,
              context: HF,
              spanContext: NF,
              timestampOverwriteMs: rF
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!zL(EF).shouldCapture()) return;
              const AF = KL(HF),
                CF = iL(iL({}, FF), {}, {
                  trace: NF ? {
                    trace_id: NF.traceId,
                    span_id: NF.spanId
                  } : UF.getTraceContext(),
                  timestamp: rF ? GL(rF) : JL(),
                  context: OF(AF) ? void 0 : AF
                }),
                JF = {
                  type: CF.type,
                  values: CF.values,
                  context: CF.context
                };
              if (!uF && yF.dedupe && !wF(pF) && vL(JF, pF)) return void LF.debug("Skipping measurement push because it is the same as the last one\n", CF);
              const GF = pF,
                eF = KU(EF);
              if (pF !== GF && !uF && yF.dedupe && vL(JF, pF)) return;
              pF = JF;
              const bF = {
                type: "measurement",
                payload: CF,
                meta: eF
              };
              LF.debug("Pushing measurement\n", bF), aV(ZF.getActiveUserAction(), bF) || VF.execute(bF)
            } catch (AF) {
              LF.error("Error pushing measurement\n", AF)
            }
          }
        }
      }(uF)), HF), ZF)
    }

    function xU(FF) {
      const LF = sU(FF),
        yF = OU(LF, FF);
      if (JF() && !FF.isolate) return void yF.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      yF.debug("Initializing");
      const EF = function(FF, LF) {
          let yF, EF = [],
            VF = [],
            UF = [],
            ZF = 0,
            pF = 0;
          const uF = () => EF.reduce(((FF, LF) => Object.assign(FF, XF(LF) ? LF() : LF)), {}),
            HF = () => {
              if (VF.length) {
                const FF = uF();
                VF.forEach((LF => LF(FF)))
              }
            };
          return {
            add: function() {
              for (var FF = arguments.length, yF = new Array(FF), VF = 0; VF < FF; VF++) yF[VF] = arguments[VF];
              LF.debug("Adding metas\n", yF), EF.push(...yF), HF()
            },
            remove: function() {
              for (var FF = arguments.length, yF = new Array(FF), VF = 0; VF < FF; VF++) yF[VF] = arguments[VF];
              LF.debug("Removing metas\n", yF), EF = EF.filter((FF => !yF.includes(FF))), HF()
            },
            addListener: FF => {
              LF.debug("Adding metas listener\n", FF), VF.push(FF)
            },
            removeListener: FF => {
              LF.debug("Removing metas listener\n", FF), VF = VF.filter((LF => LF !== FF))
            },
            capture: FF => {
              var LF;
              const EF = void 0 !== yF,
                VF = null !== (LF = yF) && void 0 !== LF ? LF : UF;
              EF || (yF = VF, ZF = 0, pF = VF.length);
              try {
                for (; ZF < pF;) {
                  const FF = VF[ZF++];
                  null === FF || void 0 === FF || FF()
                }
                const LF = WU(uF());
                return null === FF || void 0 === FF || FF(), LF
              } finally {
                EF || (yF = void 0)
              }
            },
            addCaptureListener: FF => {
              UF.push(FF)
            },
            removeCaptureListener: FF => {
              UF = UF.filter((LF => LF !== FF))
            },
            get value() {
              return uF()
            }
          }
        }(0, yF),
        VF = zU(LF, yF, FF, EF),
        UF = YU(LF, yF, FF, EF, VF),
        ZF = function(FF, LF, yF, EF, VF, UF) {
          LF.debug("Initializing instrumentations");
          const ZF = [];
          return {
            add: function() {
              LF.debug("Adding instrumentations");
              for (var pF = arguments.length, uF = new Array(pF), HF = 0; HF < pF; HF++) uF[HF] = arguments[HF];
              uF.forEach((pF => {
                LF.debug(`Adding "${pF.name}" instrumentation`), ZF.some((FF => FF.name === pF.name)) ? LF.warn(`Instrumentation ${pF.name} is already added`) : (pF.unpatchedConsole = FF, pF.internalLogger = LF, pF.config = yF, pF.metas = EF, pF.transports = VF, pF.api = UF, ZF.push(pF), pF.initialize())
              }))
            },
            get instrumentations() {
              return [...ZF]
            },
            remove: function() {
              LF.debug("Removing instrumentations");
              for (var FF = arguments.length, yF = new Array(FF), EF = 0; EF < FF; EF++) yF[EF] = arguments[EF];
              yF.forEach((FF => {
                var yF, EF;
                LF.debug(`Removing "${FF.name}" instrumentation`);
                const VF = ZF.reduce(((LF, yF, EF) => null === LF && yF.name === FF.name ? EF : null), null);
                null !== VF ? (null === (yF = (EF = ZF[VF]).destroy) || void 0 === yF || yF.call(EF), ZF.splice(VF, 1)) : LF.warn(`Instrumentation "${FF.name}" is not added`)
              }))
            }
          }
        }(LF, yF, FF, EF, VF, UF),
        pF = eF(LF, yF, FF, EF, VF, UF, ZF);
      return mU(pF),
        function(FF) {
          FF.transports.add(...FF.config.transports), FF.transports.addBeforeSendHooks(FF.config.beforeSend)
        }(pF),
        function(FF) {
          FF.instrumentations.add(...FF.config.instrumentations)
        }(pF), pF
    }

    function TU(FF) {
      const LF = kU(FF);
      if (LF) return xU(LF)
    }
  },
  10405: function(FF, LF, yF) {
    var EF;
    ! function(VF, UF) {
      var ZF = "function",
        pF = "undefined",
        uF = "object",
        HF = "string",
        NF = "major",
        rF = "model",
        AF = "name",
        CF = "type",
        JF = "vendor",
        GF = "version",
        eF = "architecture",
        bF = "console",
        vF = "mobile",
        QF = "tablet",
        MF = "smarttv",
        wF = "wearable",
        aF = "embedded",
        RF = "Amazon",
        qF = "Apple",
        gF = "ASUS",
        fF = "BlackBerry",
        tF = "Browser",
        XF = "Chrome",
        kF = "Firefox",
        PF = "Google",
        nF = "Honor",
        IF = "Huawei",
        DF = "LG",
        WF = "Microsoft",
        KF = "Motorola",
        cF = "Nvidia",
        mF = "OnePlus",
        hF = "Opera",
        zF = "OPPO",
        BF = "Samsung",
        oF = "Sharp",
        sF = "Sony",
        SF = "Xiaomi",
        lF = "Zebra",
        OF = "Facebook",
        jF = "Chromium OS",
        YF = "Mac OS",
        xF = " Browser",
        TF = function(FF) {
          for (var LF = {}, yF = 0; yF < FF.length; yF++) LF[FF[yF].toUpperCase()] = FF[yF];
          return LF
        },
        iF = function(FF, LF) {
          return typeof FF === HF && -1 !== dF(LF).indexOf(dF(FF))
        },
        dF = function(FF) {
          return FF.toLowerCase()
        },
        FL = function(FF, LF) {
          if (typeof FF === HF) return FF = FF.replace(/^\s\s*/, ""), typeof LF === pF ? FF : FF.substring(0, 500)
        },
        LL = function(FF, LF) {
          for (var yF, EF, VF, pF, HF, NF, rF = 0; rF < LF.length && !HF;) {
            var AF = LF[rF],
              CF = LF[rF + 1];
            for (yF = EF = 0; yF < AF.length && !HF && AF[yF];)
              if (HF = AF[yF++].exec(FF))
                for (VF = 0; VF < CF.length; VF++) NF = HF[++EF], typeof(pF = CF[VF]) === uF && pF.length > 0 ? 2 === pF.length ? typeof pF[1] == ZF ? this[pF[0]] = pF[1].call(this, NF) : this[pF[0]] = pF[1] : 3 === pF.length ? typeof pF[1] !== ZF || pF[1].exec && pF[1].test ? this[pF[0]] = NF ? NF.replace(pF[1], pF[2]) : UF : this[pF[0]] = NF ? pF[1].call(this, NF, pF[2]) : UF : 4 === pF.length && (this[pF[0]] = NF ? pF[3].call(this, NF.replace(pF[1], pF[2])) : UF) : this[pF] = NF || UF;
            rF += 2
          }
        },
        yL = function(FF, LF) {
          for (var yF in LF)
            if (typeof LF[yF] === uF && LF[yF].length > 0) {
              for (var EF = 0; EF < LF[yF].length; EF++)
                if (iF(LF[yF][EF], FF)) return "?" === yF ? UF : yF
            } else if (iF(LF[yF], FF)) return "?" === yF ? UF : yF;
          return LF.hasOwnProperty("*") ? LF["*"] : FF
        },
        EL = {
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
        VL = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [GF, [AF, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [GF, [AF, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [AF, GF],
            [/opios[\/ ]+([\w\.]+)/i],
            [GF, [AF, hF + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [GF, [AF, hF + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [GF, [AF, hF]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [GF, [AF, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [GF, [AF, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [AF, GF],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [GF, [AF, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [GF, [AF, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [GF, [AF, "UC" + tF]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [GF, [AF, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [GF, [AF, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [GF, [AF, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [GF, [AF, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [GF, [AF, "Smart Lenovo " + tF]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [AF, /(.+)/, "$1 Secure " + tF], GF
            ],
            [/\bfocus\/([\w\.]+)/i],
            [GF, [AF, kF + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [GF, [AF, hF + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [GF, [AF, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [GF, [AF, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [GF, [AF, hF + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [GF, [AF, "MIUI" + xF]],
            [/fxios\/([\w\.-]+)/i],
            [GF, [AF, kF]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [GF, [AF, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [AF, /(.+)/, "$1Browser"], GF
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [AF, /(.+)/, "$1" + xF], GF
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [GF, [AF, BF + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [GF, [AF, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [AF, "Sogou Mobile"], GF
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [AF, GF],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [AF],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [GF, AF],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [AF, OF], GF
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [AF, GF],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [GF, [AF, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [GF, [AF, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [GF, [AF, XF + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [AF, XF + " WebView"], GF
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [GF, [AF, "Android " + tF]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [AF, GF],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [GF, [AF, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [GF, AF],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [AF, [GF, yL, {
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
            [AF, GF],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [AF, "Netscape"], GF
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [AF, GF],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [GF, [AF, kF + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [AF, [GF, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [AF, [GF, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [eF, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [eF, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [eF, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [eF, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [eF, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [eF, /ower/, "", dF]
            ],
            [/ sun4\w[;\)]/i],
            [
              [eF, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [eF, dF]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [rF, [JF, BF],
              [CF, QF]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [rF, [JF, BF],
              [CF, vF]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [rF, [JF, qF],
              [CF, vF]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [rF, [JF, qF],
              [CF, QF]
            ],
            [/(macintosh);/i],
            [rF, [JF, qF]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [rF, [JF, oF],
              [CF, vF]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [rF, [JF, nF],
              [CF, QF]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [rF, [JF, nF],
              [CF, vF]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [rF, [JF, IF],
              [CF, QF]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [rF, [JF, IF],
              [CF, vF]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [rF, /_/g, " "],
              [JF, SF],
              [CF, QF]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [rF, /_/g, " "],
              [JF, SF],
              [CF, vF]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [rF, [JF, zF],
              [CF, vF]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [rF, [JF, yL, {
                OnePlus: ["304", "403", "203"],
                "*": zF
              }],
              [CF, QF]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [rF, [JF, "Vivo"],
              [CF, vF]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [rF, [JF, "Realme"],
              [CF, vF]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [rF, [JF, KF],
              [CF, vF]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [rF, [JF, KF],
              [CF, QF]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [rF, [JF, DF],
              [CF, QF]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [rF, [JF, DF],
              [CF, vF]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [rF, [JF, "Lenovo"],
              [CF, QF]
            ],
            [/(nokia) (t[12][01])/i],
            [JF, rF, [CF, QF]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [rF, /_/g, " "],
              [CF, vF],
              [JF, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [rF, [JF, PF],
              [CF, QF]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [rF, [JF, PF],
              [CF, vF]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [rF, [JF, sF],
              [CF, vF]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [rF, "Xperia Tablet"],
              [JF, sF],
              [CF, QF]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [rF, [JF, mF],
              [CF, vF]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [rF, [JF, RF],
              [CF, QF]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [rF, /(.+)/g, "Fire Phone $1"],
              [JF, RF],
              [CF, vF]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [rF, JF, [CF, QF]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [rF, [JF, fF],
              [CF, vF]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [rF, [JF, gF],
              [CF, QF]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [rF, [JF, gF],
              [CF, vF]
            ],
            [/(nexus 9)/i],
            [rF, [JF, "HTC"],
              [CF, QF]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [JF, [rF, /_/g, " "],
              [CF, vF]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [rF, [JF, "TCL"],
              [CF, QF]
            ],
            [/(itel) ((\w+))/i],
            [
              [JF, dF], rF, [CF, yL, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [rF, [JF, "Acer"],
              [CF, QF]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [rF, [JF, "Meizu"],
              [CF, vF]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [rF, [JF, "Ulefone"],
              [CF, vF]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [rF, [JF, "Energizer"],
              [CF, vF]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [rF, [JF, "Cat"],
              [CF, vF]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [rF, [JF, "Smartfren"],
              [CF, vF]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [rF, [JF, "Nothing"],
              [CF, vF]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [rF, [JF, "Archos"],
              [CF, QF]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [rF, [JF, "Archos"],
              [CF, vF]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [JF, rF, [CF, QF]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [JF, rF, [CF, vF]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [JF, rF, [CF, QF]],
            [/(surface duo)/i],
            [rF, [JF, WF],
              [CF, QF]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [rF, [JF, "Fairphone"],
              [CF, vF]
            ],
            [/(u304aa)/i],
            [rF, [JF, "AT&T"],
              [CF, vF]
            ],
            [/\bsie-(\w*)/i],
            [rF, [JF, "Siemens"],
              [CF, vF]
            ],
            [/\b(rct\w+) b/i],
            [rF, [JF, "RCA"],
              [CF, QF]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [rF, [JF, "Dell"],
              [CF, QF]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [rF, [JF, "Verizon"],
              [CF, QF]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [rF, [JF, "Barnes & Noble"],
              [CF, QF]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [rF, [JF, "NuVision"],
              [CF, QF]
            ],
            [/\b(k88) b/i],
            [rF, [JF, "ZTE"],
              [CF, QF]
            ],
            [/\b(nx\d{3}j) b/i],
            [rF, [JF, "ZTE"],
              [CF, vF]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [rF, [JF, "Swiss"],
              [CF, vF]
            ],
            [/\b(zur\d{3}) b/i],
            [rF, [JF, "Swiss"],
              [CF, QF]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [rF, [JF, "Zeki"],
              [CF, QF]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [JF, "Dragon Touch"], rF, [CF, QF]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [rF, [JF, "Insignia"],
              [CF, QF]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [rF, [JF, "NextBook"],
              [CF, QF]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [JF, "Voice"], rF, [CF, vF]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [JF, "LvTel"], rF, [CF, vF]
            ],
            [/\b(ph-1) /i],
            [rF, [JF, "Essential"],
              [CF, vF]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [rF, [JF, "Envizen"],
              [CF, QF]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [rF, [JF, "MachSpeed"],
              [CF, QF]
            ],
            [/\btu_(1491) b/i],
            [rF, [JF, "Rotor"],
              [CF, QF]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [rF, [JF, cF],
              [CF, QF]
            ],
            [/(sprint) (\w+)/i],
            [JF, rF, [CF, vF]],
            [/(kin\.[onetw]{3})/i],
            [
              [rF, /\./g, " "],
              [JF, WF],
              [CF, vF]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [rF, [JF, lF],
              [CF, QF]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [rF, [JF, lF],
              [CF, vF]
            ],
            [/smart-tv.+(samsung)/i],
            [JF, [CF, MF]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [rF, /^/, "SmartTV"],
              [JF, BF],
              [CF, MF]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [JF, DF],
              [CF, MF]
            ],
            [/(apple) ?tv/i],
            [JF, [rF, qF + " TV"],
              [CF, MF]
            ],
            [/crkey/i],
            [
              [rF, XF + "cast"],
              [JF, PF],
              [CF, MF]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [rF, [JF, RF],
              [CF, MF]
            ],
            [/(shield \w+ tv)/i],
            [rF, [JF, cF],
              [CF, MF]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [rF, [JF, oF],
              [CF, MF]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [rF, [JF, sF],
              [CF, MF]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [rF, [JF, SF],
              [CF, MF]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [JF, rF, [CF, MF]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [JF, FL],
              [rF, FL],
              [CF, MF]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [rF, [CF, MF]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [CF, MF]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [JF, rF, [CF, bF]],
            [/droid.+; (shield)( bui|\))/i],
            [rF, [JF, cF],
              [CF, bF]
            ],
            [/(playstation \w+)/i],
            [rF, [JF, sF],
              [CF, bF]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [rF, [JF, WF],
              [CF, bF]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [rF, [JF, BF],
              [CF, wF]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [JF, rF, [CF, wF]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [rF, [JF, zF],
              [CF, wF]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [rF, [JF, qF],
              [CF, wF]
            ],
            [/(opwwe\d{3})/i],
            [rF, [JF, mF],
              [CF, wF]
            ],
            [/(moto 360)/i],
            [rF, [JF, KF],
              [CF, wF]
            ],
            [/(smartwatch 3)/i],
            [rF, [JF, sF],
              [CF, wF]
            ],
            [/(g watch r)/i],
            [rF, [JF, DF],
              [CF, wF]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [rF, [JF, lF],
              [CF, wF]
            ],
            [/droid.+; (glass) \d/i],
            [rF, [JF, PF],
              [CF, wF]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [JF, rF, [CF, wF]],
            [/; (quest( \d| pro)?)/i],
            [rF, [JF, OF],
              [CF, wF]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [JF, [CF, aF]],
            [/(aeobc)\b/i],
            [rF, [JF, RF],
              [CF, aF]
            ],
            [/(homepod).+mac os/i],
            [rF, [JF, qF],
              [CF, aF]
            ],
            [/windows iot/i],
            [
              [CF, aF]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [rF, [CF, vF]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [rF, [CF, QF]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [CF, QF]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [CF, vF]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [rF, [JF, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [GF, [AF, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [AF, GF],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [GF, [AF, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [AF, GF],
            [/ladybird\//i],
            [
              [AF, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [GF, AF]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [AF, GF],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [AF, [GF, yL, EL]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [GF, yL, EL],
              [AF, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [GF, /_/g, "."],
              [AF, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [AF, YF],
              [GF, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [GF, AF],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [AF, /(.+)/, "$1 Touch"], GF
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [AF, GF],
            [/\(bb(10);/i],
            [GF, [AF, fF]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [GF, [AF, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [GF, [AF, kF + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [GF, [AF, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [GF, [AF, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [GF, [AF, XF + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [AF, jF], GF
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [AF, GF],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [AF, "Solaris"], GF
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [AF, GF]
          ]
        },
        UL = function(FF, LF) {
          if (typeof FF === uF && (LF = FF, FF = UF), !(this instanceof UL)) return new UL(FF, LF).getResult();
          var yF = typeof VF !== pF && VF.navigator ? VF.navigator : UF,
            EF = FF || (yF && yF.userAgent ? yF.userAgent : ""),
            bF = yF && yF.userAgentData ? yF.userAgentData : UF,
            MF = LF ? function(FF, LF) {
              var yF = {};
              for (var EF in FF) LF[EF] && LF[EF].length % 2 === 0 ? yF[EF] = LF[EF].concat(FF[EF]) : yF[EF] = FF[EF];
              return yF
            }(VL, LF) : VL,
            wF = yF && yF.userAgent == EF;
          return this.getBrowser = function() {
            var FF, LF = {};
            return LF[AF] = UF, LF[GF] = UF, LL.call(LF, EF, MF.browser), LF[NF] = typeof(FF = LF[GF]) === HF ? FF.replace(/[^\d\.]/g, "").split(".")[0] : UF, wF && yF && yF.brave && typeof yF.brave.isBrave == ZF && (LF[AF] = "Brave"), LF
          }, this.getCPU = function() {
            var FF = {};
            return FF[eF] = UF, LL.call(FF, EF, MF.cpu), FF
          }, this.getDevice = function() {
            var FF = {};
            return FF[JF] = UF, FF[rF] = UF, FF[CF] = UF, LL.call(FF, EF, MF.device), wF && !FF[CF] && bF && bF.mobile && (FF[CF] = vF), wF && "Macintosh" == FF[rF] && yF && typeof yF.standalone !== pF && yF.maxTouchPoints && yF.maxTouchPoints > 2 && (FF[rF] = "iPad", FF[CF] = QF), FF
          }, this.pG = function() {
            var FF = {};
            return FF[AF] = UF, FF[GF] = UF, LL.call(FF, EF, MF.engine), FF
          }, this.getOS = function() {
            var FF = {};
            return FF[AF] = UF, FF[GF] = UF, LL.call(FF, EF, MF.os), wF && !FF[AF] && bF && bF.platform && "Unknown" != bF.platform && (FF[AF] = bF.platform.replace(/chrome os/i, jF).replace(/macos/i, YF)), FF
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.pG(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return EF
          }, this.setUA = function(FF) {
            return EF = typeof FF === HF && FF.length > 500 ? FL(FF, 500) : FF, this
          }, this.setUA(EF), this
        };
      UL.VERSION = "1.0.41", UL.BROWSER = TF([AF, GF, NF]), UL.CPU = TF([eF]), UL.DEVICE = TF([rF, JF, CF, bF, vF, MF, QF, wF, aF]), UL.ENGINE = UL.OS = TF([AF, GF]), typeof LF !== pF ? (FF.exports && (LF = FF.exports = UL), LF.UAParser = UL) : yF.amdO ? (EF = function() {
        return UL
      }.call(LF, yF, LF, FF)) === UF || (FF.exports = EF) : typeof VF !== pF && (VF.UAParser = UL);
      var ZL = typeof VF !== pF && (VF.jQuery || VF.Zepto);
      if (ZL && !ZL.ua) {
        var pL = new UL;
        ZL.ua = pL.getResult(), ZL.ua.get = function() {
          return pL.getUA()
        }, ZL.ua.set = function(FF) {
          pL.setUA(FF);
          var LF = pL.getResult();
          for (var yF in LF) ZL.ua[yF] = LF[yF]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);