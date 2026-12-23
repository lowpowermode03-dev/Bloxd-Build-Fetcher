export const id = 41;
export const ids = [41];
export const modules = {
  10472: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BaseExtension: () => VF,
      BaseInstrumentation: () => GF,
      BaseTransport: () => Vl,
      CSPInstrumentation: () => Ti,
      ConsoleInstrumentation: () => DF,
      ConsoleTransport: () => ll,
      EVENT_CLICK: () => wG,
      EVENT_NAVIGATION: () => oG,
      EVENT_ROUTE_CHANGE: () => cG,
      EVENT_SESSION_EXTEND: () => AG,
      EVENT_SESSION_RESUME: () => qG,
      EVENT_SESSION_START: () => tG,
      EVENT_VIEW_CHANGED: () => OG,
      ErrorsInstrumentation: () => UF,
      FetchTransport: () => ql,
      InternalLoggerLevel: () => HG,
      LogLevel: () => wF,
      MAX_SESSION_PERSISTENCE_TIME: () => yV,
      NavigationInstrumentation: () => Si,
      Observable: () => YF,
      PerformanceInstrumentation: () => sk,
      PersistentSessionsManager: () => uG,
      SESSION_EXPIRATION_TIME: () => lV,
      SESSION_INACTIVITY_TIME: () => fV,
      STORAGE_KEY: () => iV,
      SessionInstrumentation: () => kF,
      TransportItemType: () => Gl,
      UserActionInstrumentation: () => Ai,
      UserActionState: () => Ri,
      VERSION: () => FF,
      ViewInstrumentation: () => EF,
      VolatileSessionsManager: () => rG,
      WebVitalsInstrumentation: () => Uk,
      allLogLevels: () => OF,
      browserMeta: () => Ni,
      buildStackFrame: () => iF,
      captureMetas: () => Zl,
      createInternalLogger: () => al,
      createPromiseBuffer: () => Rl,
      createSession: () => bi,
      deepEqual: () => YG,
      defaultEventDomain: () => kV,
      defaultExceptionType: () => TF,
      defaultGlobalObjectKey: () => Bl,
      defaultInternalLoggerLevel: () => xG,
      defaultLogLevel: () => oF,
      faro: () => RV,
      genShortID: () => gG,
      getCurrentTimestamp: () => jG,
      getDataFromSafariExtensions: () => MF,
      getIgnoreUrls: () => sV,
      getInternalFaroFromGlobalObject: () => MV,
      getStackFramesFromError: () => jF,
      getTransportBody: () => il,
      getUrlFromResource: () => zV,
      getWebInstrumentations: () => Pi,
      globalObject: () => dV,
      initializeFaro: () => Vf,
      internalGlobalObjectKey: () => XV,
      isArray: () => BV,
      isBoolean: () => TV,
      isDomError: () => ZV,
      isDomException: () => WV,
      isElement: () => SV,
      isElementDefined: () => vV,
      isEmpty: () => xV,
      isError: () => uV,
      isErrorDefined: () => EV,
      isErrorEvent: () => rV,
      isEvent: () => JV,
      isEventDefined: () => UV,
      isFunction: () => aV,
      isInstanceOf: () => wV,
      isInt: () => AV,
      isInternalFaroOnGlobalObject: () => jV,
      isMap: () => HV,
      isMapDefined: () => PV,
      isNull: () => OV,
      isNumber: () => qV,
      isObject: () => pV,
      isPrimitive: () => CV,
      isRegExp: () => mV,
      isString: () => tV,
      isSymbol: () => cV,
      isSyntheticEvent: () => nV,
      isThenable: () => DV,
      isToString: () => YV,
      isTypeof: () => gV,
      isUndefined: () => oV,
      makeCoreConfig: () => Cl,
      noop: () => PG,
      osMeta: () => zi,
      parseStacktrace: () => RF,
      sdkMeta: () => Qi,
      setInternalFaroOnGlobalObject: () => LV,
      transportItemTypeToBodyKey: () => Fl,
      unknownString: () => JF,
      userActionDataAttribute: () => Nk,
      userActionTimeoutDataAttribute: () => zk
    });
    const kV = "browser",
      iV = "com.grafana.faro.session",
      lV = 144e5,
      fV = 9e5,
      KV = 1e3,
      yV = fV,
      IV = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: yV
      };
    const dV = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof FV.g ? FV.g : "undefined" !== typeof self ? self : void 0;
    const XV = "_faroInternal";

    function MV() {
      return dV[XV]
    }

    function LV(VV) {
      VV.config.isolate ? VV.internalLogger.debug("Skipping registering internal Faro instance on global object") : (VV.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(dV, XV, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: VV
      }))
    }

    function jV() {
      return XV in dV
    }
    let RV = {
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

    function eV(VV, GV, FV, kV, iV, lV, fV) {
      return GV.debug("Initializing Faro"), RV = {
          api: lV,
          config: FV,
          instrumentations: fV,
          internalLogger: GV,
          metas: kV,
          pause: iV.pause,
          transports: iV,
          unpatchedConsole: VV,
          unpause: iV.unpause
        }, LV(RV),
        function(VV) {
          if (VV.config.preventGlobalExposure) VV.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (VV.internalLogger.debug(`Registering public faro reference in the global scope using "${VV.config.globalObjectKey}" key`), VV.config.globalObjectKey in dV) return void VV.internalLogger.warn(`Skipping global registration due to key "${VV.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(dV, VV.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: VV
            })
          }
        }(RV), RV
    }

    function gV(VV, GV) {
      return typeof VV === GV
    }

    function YV(VV, GV) {
      return Object.prototype.toString.call(VV) === `[object ${GV}]`
    }

    function wV(VV, GV) {
      try {
        return VV instanceof GV
      } catch (FV) {
        return !1
      }
    }
    const oV = VV => gV(VV, "undefined"),
      OV = VV => gV(VV, "null"),
      tV = VV => gV(VV, "string"),
      qV = VV => gV(VV, "number") && !isNaN(VV) || gV(VV, "bigint"),
      AV = VV => qV(VV) && Number.isInteger(VV),
      TV = VV => gV(VV, "boolean"),
      cV = VV => gV(VV, "symbol"),
      pV = VV => !OV(VV) && gV(VV, "object"),
      aV = VV => gV(VV, "function"),
      BV = VV => YV(VV, "Array"),
      mV = VV => YV(VV, "RegExp"),
      DV = VV => aV(null === VV || void 0 === VV ? void 0 : VV.then),
      CV = VV => !pV(VV) && !aV(VV),
      UV = "undefined" !== typeof Event,
      JV = VV => UV && wV(VV, Event),
      EV = "undefined" !== typeof Error,
      uV = VV => EV && wV(VV, Error),
      rV = VV => YV(VV, "ErrorEvent"),
      ZV = VV => YV(VV, "DOMError"),
      WV = VV => YV(VV, "DOMException"),
      vV = "undefined" !== typeof Element,
      SV = VV => vV && wV(VV, Element),
      PV = "undefined" !== typeof Map,
      HV = VV => PV && wV(VV, Map),
      nV = VV => pV(VV) && "nativeEvent" in VV && "preventDefault" in VV && "stopPropagation" in VV;

    function xV(VV) {
      return null == VV || (BV(VV) || tV(VV) ? 0 === VV.length : !!pV(VV) && 0 === Object.keys(VV).length)
    }

    function sV() {
      return RV.transports.transports.flatMap((VV => VV.getIgnoreUrls()))
    }

    function NV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return sV().some((GV => VV && null != VV.match(GV)))
    }

    function zV(VV) {
      return tV(VV) ? VV : VV instanceof URL ? VV.href : !xV(VV) && aV(null === VV || void 0 === VV ? void 0 : VV.toString) ? VV.toString() : void 0
    }
    const bV = "sessionStorage",
      hV = "localStorage";

    function QV(VV) {
      try {
        let GV;
        GV = window[VV];
        const FV = "__faro_storage_test__";
        return GV.setItem(FV, FV), GV.removeItem(FV), !0
      } catch (FV) {
        var GV;
        return null === (GV = RV.internalLogger) || void 0 === GV || GV.info(`Web storage of type ${VV} is not available. Reason: ${FV}`), !1
      }
    }

    function VG(VV, GV) {
      return lG(GV) ? window[GV].getItem(VV) : null
    }

    function GG(VV, GV, FV) {
      if (lG(FV)) try {
        window[FV].setItem(VV, GV)
      } catch (kV) {}
    }

    function FG(VV, GV) {
      lG(GV) && window[GV].removeItem(VV)
    }
    const kG = QV(hV),
      iG = QV(bV);

    function lG(VV) {
      return VV === hV ? kG : VV === bV && iG
    }

    function fG(VV) {
      return fG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, fG(VV)
    }

    function KG(VV) {
      var GV = function(VV, GV) {
        if ("object" != fG(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != fG(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == fG(GV) ? GV : GV + ""
    }

    function yG(VV, GV, FV) {
      return (GV = KG(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function IG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function dG(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? IG(Object(FV), !0).forEach((function(GV) {
          yG(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : IG(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function XG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RV;
      var GV, FV, kV;
      const iV = VV.config.sessionTracking,
        lV = null !== (GV = null !== (FV = null === iV || void 0 === iV || null === (kV = iV.sampler) || void 0 === kV ? void 0 : kV.call(iV, {
          metas: VV.metas.value
        })) && void 0 !== FV ? FV : null === iV || void 0 === iV ? void 0 : iV.samplingRate) && void 0 !== GV ? GV : 1,
        fV = "number" === typeof lV ? function(VV) {
          return Math.min(1, Math.max(0, VV))
        }(lV) : 0;
      if (!(fV > 0)) return !1;
      if (1 === fV) return !0;
      try {
        const VV = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === VV || void 0 === VV ? void 0 : VV.getRandomValues)) {
          const GV = new Uint32Array(1);
          return VV.getRandomValues(GV), GV[0] / Math.pow(2, 32) < fV
        }
      } catch (KV) {}
      return Math.random() < fV
    }

    function MG() {
      return Date.now()
    }

    function LG() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function jG() {
      return (new Date).toISOString()
    }

    function RG(VV) {
      return new Date(VV).toISOString()
    }
    const eG = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function gG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const GV = new Uint32Array(VV),
        FV = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === FV || void 0 === FV ? void 0 : FV.getRandomValues) FV.getRandomValues(GV);
      else
        for (let iV = 0; iV < VV; iV++) GV[iV] = Math.floor(4294967296 * Math.random());
      let kV = "";
      for (let iV = 0; iV < VV; iV++) kV += eG[GV[iV] % 59];
      return kV
    }

    function YG(VV, GV) {
      if (VV === GV) return !0;
      if (gV(VV, "number") && isNaN(VV)) return gV(GV, "number") && isNaN(GV);
      const FV = BV(VV),
        kV = BV(GV);
      if (FV !== kV) return !1;
      if (FV && kV) {
        const FV = VV.length;
        if (FV !== GV.length) return !1;
        for (let kV = FV; 0 !== kV--;)
          if (!YG(VV[kV], GV[kV])) return !1;
        return !0
      }
      const iV = pV(VV),
        lV = pV(GV);
      if (iV !== lV) return !1;
      if (VV && GV && iV && lV) {
        const FV = Object.keys(VV),
          kV = Object.keys(GV);
        if (FV.length !== kV.length) return !1;
        for (let VV of FV)
          if (!kV.includes(VV)) return !1;
        for (let iV of FV)
          if (!YG(VV[iV], GV[iV])) return !1;
        return !0
      }
      return !1
    }
    const wG = "click",
      oG = "navigation",
      OG = "view_changed",
      tG = "session_start",
      qG = "session_resume",
      AG = "session_extend",
      TG = "service_name_override",
      cG = "route_change";

    function pG() {
      let {
        sessionId: VV,
        started: GV,
        lastActivity: FV,
        isSampled: kV = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, iV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RV;
      var lV;
      const fV = MG(),
        KV = null === (lV = iV.config) || void 0 === lV || null === (lV = lV.sessionTracking) || void 0 === lV ? void 0 : lV.generateSessionId;
      return null == VV && (VV = "function" === typeof KV ? KV() : gG()), {
        sessionId: VV,
        lastActivity: null !== FV && void 0 !== FV ? FV : fV,
        started: null !== GV && void 0 !== GV ? GV : fV,
        isSampled: kV
      }
    }

    function aG(VV) {
      if (null == VV) return !1;
      const GV = MG();
      return GV - VV.started < 144e5 && GV - VV.lastActivity < fV
    }

    function BG(VV) {
      let {
        fetchUserSession: GV,
        storeUserSession: FV,
        adoptSession: kV,
        updateInterval: iV = 0
      } = VV, KV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RV, yV = 0;
      return function() {
        let {
          forceSessionExtend: VV = !1,
          refreshActivity: IV = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var dV, XV;
        if (!GV || !FV) return;
        const MV = MG();
        if (!VV && MV < yV && yV - MV <= iV) return;
        const LV = KV.config.sessionTracking,
          jV = null === LV || void 0 === LV ? void 0 : LV.persistent;
        if (jV && !kG || !jV && !iG) return;
        const RV = GV();
        if (yV = Math.min(MV + iV, (null !== (dV = null === RV || void 0 === RV ? void 0 : RV.started) && void 0 !== dV ? dV : MV) + lV, (null !== (XV = null === RV || void 0 === RV ? void 0 : RV.lastActivity) && void 0 !== XV ? XV : MV) + fV), !1 === VV && aG(RV)) {
          var eV;
          IV && FV(dG(dG({}, RV), {}, {
            lastActivity: MV
          }));
          const VV = null === (eV = KV.metas.value.session) || void 0 === eV ? void 0 : eV.id;
          null != kV && null != RV.sessionMeta && RV.sessionId !== VV && kV(RV.sessionMeta)
        } else {
          var gV, YV, wV;
          let VV = DG(pG({
            isSampled: XG(KV)
          }, KV), RV, KV);
          yV = MV + iV, FV(VV), null === (gV = KV.api) || void 0 === gV || gV.setSession(VV.sessionMeta), null === LV || void 0 === LV || null === (YV = LV.onSessionChange) || void 0 === YV || YV.call(LV, null !== (wV = null === RV || void 0 === RV ? void 0 : RV.sessionMeta) && void 0 !== wV ? wV : null, VV.sessionMeta)
        }
      }
    }

    function mG(VV) {
      let GV, {
          fetchUserSession: FV,
          storeUserSession: kV,
          updateInterval: iV = 0
        } = VV,
        lV = 0;
      return VV => {
        const fV = MG();
        if (VV === GV && fV < lV && lV - fV <= iV) return;
        GV = VV, lV = fV + iV;
        const KV = FV();
        (null === KV || void 0 === KV ? void 0 : KV.sessionId) === VV && aG(KV) && kV(dG(dG({}, KV), {}, {
          lastActivity: fV
        }))
      }
    }

    function DG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RV;
      var kV, iV, lV, fV, KV, yV;
      const IV = dG(dG({}, VV), {}, {
          sessionMeta: {
            id: VV.sessionId,
            attributes: UG(dG(dG(dG({}, null === (kV = FV.config.sessionTracking) || void 0 === kV || null === (kV = kV.session) || void 0 === kV ? void 0 : kV.attributes), null !== (iV = null === (lV = FV.metas.value.session) || void 0 === lV ? void 0 : lV.attributes) && void 0 !== iV ? iV : {}), {}, {
              isSampled: VV.isSampled.toString()
            }))
          }
        }),
        dV = null !== (fV = null === (KV = FV.metas.value.session) || void 0 === KV ? void 0 : KV.overrides) && void 0 !== fV ? fV : null === GV || void 0 === GV || null === (yV = GV.sessionMeta) || void 0 === yV ? void 0 : yV.overrides;
      xV(dV) || (IV.sessionMeta.overrides = dV);
      const XV = null === GV || void 0 === GV ? void 0 : GV.sessionId;
      return null != XV && (IV.sessionMeta.attributes.previousSession = XV), IV
    }

    function CG(VV) {
      let {
        fetchUserSession: GV,
        storeUserSession: FV
      } = VV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RV, iV = !1;
      return function(VV) {
        if (iV) return;
        const lV = VV.session,
          fV = GV();
        let KV = null === lV || void 0 === lV ? void 0 : lV.id;
        const yV = null === lV || void 0 === lV ? void 0 : lV.attributes,
          IV = null === lV || void 0 === lV ? void 0 : lV.overrides,
          dV = null === fV || void 0 === fV ? void 0 : fV.sessionMeta,
          XV = null === dV || void 0 === dV ? void 0 : dV.overrides,
          MV = !!IV && !YG(IV, XV),
          LV = !!yV && !YG(yV, null === dV || void 0 === dV ? void 0 : dV.attributes);
        if (lV && KV !== (null === fV || void 0 === fV ? void 0 : fV.sessionId) || LV || MV) {
          var jV, RV;
          const VV = null != fV && KV === fV.sessionId,
            GV = DG(VV ? fV : pG({
              sessionId: KV,
              isSampled: XG(kV)
            }, kV), fV, kV),
            lV = null === fV || void 0 === fV || null === (jV = fV.sessionMeta) || void 0 === jV || null === (jV = jV.attributes) || void 0 === jV ? void 0 : jV.previousSession;
          VV && null != lV && lV !== GV.sessionId && (GV.sessionMeta.attributes.previousSession = lV), (null === (RV = GV.sessionMeta.attributes) || void 0 === RV ? void 0 : RV.previousSession) === GV.sessionId && delete GV.sessionMeta.attributes.previousSession, FV(GV),
            function(VV, GV) {
              let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var iV, lV, fV;
              if (!GV) return;
              const KV = FV.serviceName,
                yV = null !== (iV = null !== (lV = kV.serviceName) && void 0 !== lV ? lV : null === (fV = VV.metas.value.app) || void 0 === fV ? void 0 : fV.name) && void 0 !== iV ? iV : "";
              KV && KV !== yV && VV.api.pushEvent(TG, {
                serviceName: KV,
                previousServiceName: yV
              })
            }(kV, MV, IV, XV), iV = !0;
          try {
            kV.api.setSession(GV.sessionMeta)
          } finally {
            iV = !1
          }
        }
      }
    }

    function UG(VV) {
      const GV = {};
      for (const FV of Object.keys(VV)) {
        const kV = VV[FV];
        void 0 !== kV && (GV[FV] = kV)
      }
      return GV
    }

    function JG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== VV && void 0 !== VV ? VV : {}, function() {
        const VV = new WeakSet;
        return function(GV, FV) {
          if (pV(FV) && null !== FV) {
            if (VV.has(FV)) return null;
            VV.add(FV)
          }
          return FV
        }
      }())
    }

    function EG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const GV = {};
      for (const [FV, kV] of Object.entries(VV)) GV[FV] = pV(kV) && null !== kV ? JG(kV) : String(kV);
      return GV
    }
    var uG = class VV {
      constructor() {
        var GV = this;
        let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RV;
        this.context = FV, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = VV => {
          this.adopting = !0;
          try {
            var GV;
            null === (GV = this.context.api) || void 0 === GV || GV.setSession(VV)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: VV = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return GV.updateUserSession({
            refreshActivity: VV
          })
        }, this.recordActivity = mG({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          updateInterval: KV
        }), this.updateUserSession = BG({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: KV
        }, FV), this.init()
      }
      static removeUserSession() {
        FG(iV, VV.storageTypeLocal)
      }
      static storeUserSession(GV) {
        GG(iV, JG(GV), VV.storageTypeLocal)
      }
      static fetchUserSession() {
        const GV = VG(iV, VV.storageTypeLocal);
        return GV ? JSON.parse(GV) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var VV;
            this.updateSession({
              refreshActivity: !1
            });
            const GV = null === (VV = this.context.api) || void 0 === VV || null === (VV = VV.getSession()) || void 0 === VV ? void 0 : VV.id;
            GV && this.recordActivity(GV)
          }
        })), this.context.metas.addListener(CG({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession
        }, this.context))
      }
    };
    uG.storageTypeLocal = hV;
    var rG = class VV {
      constructor() {
        var GV = this;
        let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RV;
        this.context = FV, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: VV = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return GV.updateUserSession({
            refreshActivity: VV
          })
        }, this.recordActivity = mG({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          updateInterval: KV
        }), this.updateUserSession = BG({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          updateInterval: KV
        }, FV), this.init()
      }
      static removeUserSession() {
        FG(iV, VV.storageTypeSession)
      }
      static storeUserSession(GV) {
        GG(iV, JG(GV), VV.storageTypeSession)
      }
      static fetchUserSession() {
        const GV = VG(iV, VV.storageTypeSession);
        return GV ? JSON.parse(GV) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var VV;
            this.updateSession({
              refreshActivity: !1
            });
            const GV = null === (VV = this.context.api) || void 0 === VV || null === (VV = VV.getSession()) || void 0 === VV ? void 0 : VV.id;
            GV && this.recordActivity(GV)
          }
        })), this.context.metas.addListener(CG({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession
        }, this.context))
      }
    };
    rG.storageTypeSession = bV;
    const ZG = new WeakMap;

    function WG(VV) {
      let GV = ZG.get(VV);
      if (!GV) {
        let FV = [],
          kV = [];
        GV = {
          addSessionUpdateListener: VV => {
            FV.push(VV)
          },
          removeSessionUpdateListener: VV => {
            FV = FV.filter((GV => GV !== VV))
          },
          notifySessionUpdate: VV => {
            FV.forEach((GV => GV(VV)))
          },
          shouldCapture: () => kV.every((VV => VV())),
          addCaptureFilter: VV => {
            kV.push(VV)
          },
          removeCaptureFilter: VV => {
            kV = kV.filter((GV => GV !== VV))
          }
        }, ZG.set(VV, GV)
      }
      return GV
    }
    var vG = class {
      constructor(VV, GV, FV) {
        this.metas = VV, this.transports = GV, this.onActivate = FV, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = VV => {
          var GV, FV, kV;
          const iV = this.pending;
          var lV, fV;
          if ("overrides" === VV.type) return void(this.pending = {
            reset: null !== (lV = null === iV || void 0 === iV ? void 0 : iV.reset) && void 0 !== lV && lV,
            inheritOverrides: null === (fV = null === iV || void 0 === iV ? void 0 : iV.inheritOverrides) || void 0 === fV || fV,
            session: dG(dG({}, null === iV || void 0 === iV ? void 0 : iV.session), {}, {
              overrides: dG(dG({}, null === iV || void 0 === iV ? void 0 : iV.session.overrides), VV.overrides)
            })
          });
          const KV = VV.session,
            yV = xV(KV) || null != KV && "id" in KV && !KV.id,
            IV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.overrides) && void 0 !== GV ? GV : null === iV || void 0 === iV ? void 0 : iV.session.overrides;
          this.pending = {
            reset: yV || !(null === KV || void 0 === KV ? void 0 : KV.id) && null !== (FV = null === iV || void 0 === iV ? void 0 : iV.reset) && void 0 !== FV && FV,
            inheritOverrides: !(!VV.overrides && void 0 !== (null === KV || void 0 === KV ? void 0 : KV.overrides)) && (null === (kV = null === iV || void 0 === iV ? void 0 : iV.inheritOverrides) || void 0 === kV || kV),
            session: {
              id: null === KV || void 0 === KV ? void 0 : KV.id,
              attributes: (null === KV || void 0 === KV ? void 0 : KV.attributes) && dG({}, KV.attributes),
              overrides: VV.overrides ? dG(dG({}, null === iV || void 0 === iV ? void 0 : iV.session.overrides), VV.overrides) : IV && dG({}, IV)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var VV, GV;
        this.waiting = !0, WG(this.metas).addSessionUpdateListener(this.recordUpdate), WG(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (VV = (GV = this.metas).addCaptureListener) || void 0 === VV || VV.call(GV, this.activate), this.activate()
      }
      destroy() {
        var VV, GV;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), WG(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (VV = (GV = this.metas).removeCaptureListener) || void 0 === VV || VV.call(GV, this.activate), WG(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function SG(VV) {
      return (null === VV || void 0 === VV ? void 0 : VV.persistent) ? uG : rG
    }

    function PG() {}
    let HG = function(VV) {
      return VV[VV.OFF = 0] = "OFF", VV[VV.ERROR = 1] = "ERROR", VV[VV.WARN = 2] = "WARN", VV[VV.INFO = 3] = "INFO", VV[VV.VERBOSE = 4] = "VERBOSE", VV
    }({});
    const nG = {
        debug: PG,
        error: PG,
        info: PG,
        prefix: "Faro",
        warn: PG
      },
      xG = 1;

    function sG(VV) {
      return sG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, sG(VV)
    }

    function NG(VV) {
      var GV = function(VV, GV) {
        if ("object" != sG(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != sG(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == sG(GV) ? GV : GV + ""
    }

    function zG(VV, GV, FV) {
      return (GV = NG(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function bG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function hG(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? bG(Object(FV), !0).forEach((function(GV) {
          zG(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : bG(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }
    const QG = hG({}, console);
    var VF = class {
        constructor() {
          this.unpatchedConsole = QG, this.internalLogger = nG, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          this.internalLogger.debug(`${this.name}\n`, ...GV)
        }
        logInfo() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          this.internalLogger.info(`${this.name}\n`, ...GV)
        }
        logWarn() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          this.internalLogger.warn(`${this.name}\n`, ...GV)
        }
        logError() {
          for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
          this.internalLogger.error(`${this.name}\n`, ...GV)
        }
      },
      GF = class extends VF {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const FF = "2.12.1";
    var kF = class extends GF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = FF, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(VV) {
        var GV;
        const FV = VV.session;
        if (FV && FV.id !== (null === (GV = this.notifiedSession) || void 0 === GV ? void 0 : GV.id)) {
          var kV;
          if (this.isAdoptingSession()) return void(this.notifiedSession = FV);
          if (this.notifiedSession && this.notifiedSession.id === (null === (kV = FV.attributes) || void 0 === kV ? void 0 : kV.previousSession)) return this.api.pushEvent(AG, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = FV);
          this.notifiedSession = FV, this.api.pushEvent(tG, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(VV, GV, FV) {
        const kV = null === FV || void 0 === FV ? void 0 : FV.session;
        let iV, lV, fV = VV.fetchUserSession();
        if (GV.persistent && GV.maxSessionPersistenceTime && fV) {
          const VV = MG();
          fV.lastActivity < VV - GV.maxSessionPersistenceTime && (uG.removeUserSession(), fV = null)
        }
        const KV = aG(fV);
        if ((null === FV || void 0 === FV ? void 0 : FV.reset) || !KV || (null === kV || void 0 === kV ? void 0 : kV.id) && kV.id !== (null === fV || void 0 === fV ? void 0 : fV.sessionId)) {
          var yV, IV, dV, XV, MV, LV;
          lV = pG({
            sessionId: (null === FV || void 0 === FV ? void 0 : FV.reset) ? void 0 : null !== (yV = null === kV || void 0 === kV ? void 0 : kV.id) && void 0 !== yV ? yV : null === (IV = GV.session) || void 0 === IV ? void 0 : IV.id,
            isSampled: XG(this)
          }, this);
          const VV = lV.sessionId,
            jV = FV && KV ? null === fV || void 0 === fV || null === (dV = fV.sessionMeta) || void 0 === dV ? void 0 : dV.overrides : void 0,
            RV = jV ? dG(dG({}, null === (XV = GV.session) || void 0 === XV ? void 0 : XV.overrides), jV) : null === (MV = GV.session) || void 0 === MV ? void 0 : MV.overrides;
          lV.sessionMeta = dG({
            id: VV,
            attributes: dG({
              isSampled: lV.isSampled.toString()
            }, null === (LV = GV.session) || void 0 === LV ? void 0 : LV.attributes)
          }, RV ? {
            overrides: RV
          } : {}), iV = tG
        } else {
          var jV, RV;
          const VV = null === fV || void 0 === fV ? void 0 : fV.sessionId;
          lV = pG({
            sessionId: VV,
            isSampled: fV.isSampled || !1,
            started: null === fV || void 0 === fV ? void 0 : fV.started
          }, this);
          const FV = null === fV || void 0 === fV ? void 0 : fV.sessionMeta,
            kV = dG(dG({}, null === (jV = GV.session) || void 0 === jV ? void 0 : jV.overrides), null === FV || void 0 === FV ? void 0 : FV.overrides);
          lV.sessionMeta = dG(dG({}, GV.session), {}, {
            id: VV,
            attributes: dG(dG(dG({}, null === (RV = GV.session) || void 0 === RV ? void 0 : RV.attributes), null === FV || void 0 === FV ? void 0 : FV.attributes), {}, {
              isSampled: lV.isSampled.toString()
            }),
            overrides: kV
          }), iV = qG
        }
        var eV;
        if (kV && (lV.sessionMeta = dG(dG({}, lV.sessionMeta), {}, {
            attributes: dG(dG(dG({}, null === (eV = lV.sessionMeta) || void 0 === eV ? void 0 : eV.attributes), kV.attributes), {}, {
              isSampled: lV.isSampled.toString()
            })
          }), kV.overrides)) {
          const VV = (null === FV || void 0 === FV ? void 0 : FV.inheritOverrides) ? dG(dG({}, lV.sessionMeta.overrides), kV.overrides) : kV.overrides;
          Object.keys(VV).length > 0 ? lV.sessionMeta.overrides = VV : delete lV.sessionMeta.overrides
        }
        return {
          initialSession: lV,
          lifecycleType: iV
        }
      }
      registerBeforeSendHook(VV) {
        var GV;
        this.beforeSendHook = GV => {
          var FV, kV;
          const iV = null === (FV = GV.meta.session) || void 0 === FV ? void 0 : FV.id;
          iV && !this.transports.isPaused() && VV(iV);
          const lV = null === (kV = GV.meta.session) || void 0 === kV ? void 0 : kV.attributes;
          if (lV && "true" === (null === lV || void 0 === lV ? void 0 : lV.isSampled)) {
            var fV;
            let VV = JSON.parse(JSON.stringify(GV));
            const FV = null === (fV = VV.meta.session) || void 0 === fV ? void 0 : fV.attributes;
            var KV;
            if (null === FV || void 0 === FV || delete FV.isSampled, 0 === Object.keys(null !== FV && void 0 !== FV ? FV : {}).length) null === (KV = VV.meta.session) || void 0 === KV || delete KV.attributes;
            return VV
          }
          return null
        }, null === (GV = this.transports) || void 0 === GV || GV.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var VV;
        this.logDebug("init session instrumentation");
        const GV = document.prerendering;
        var FV;
        if ((null === (VV = this.config.sessionTracking) || void 0 === VV ? void 0 : VV.enabled) && (GV || this.prerenderSession)) return null !== (FV = this.prerenderSession) && void 0 !== FV || (this.prerenderSession = new vG(this.metas, this.transports, (VV => {
          this.prerenderSession = void 0, this.initializeSession(VV)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(VV) {
        const GV = this.config.sessionTracking;
        if (null === GV || void 0 === GV ? void 0 : GV.enabled) {
          var FV, kV;
          const iV = SG(GV),
            lV = new iV(this);
          this.isAdoptingSession = lV.isAdopting, this.registerBeforeSendHook(lV.recordActivity);
          const {
            initialSession: fV,
            lifecycleType: KV
          } = this.createInitialSession(iV, GV, VV);
          iV.storeUserSession(fV);
          const yV = fV.sessionMeta;
          this.notifiedSession = yV, this.api.setSession(yV), this.captureListener = () => {
            this.transports.isPaused() || lV.updateSession({
              refreshActivity: !1
            })
          }, null === (FV = (kV = this.metas).addCaptureListener) || void 0 === FV || FV.call(kV, this.captureListener), KV === tG && this.api.pushEvent(tG, {}, void 0, {
            skipDedupe: !0
          }), KV === qG && this.api.pushEvent(qG, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var VV, GV, FV;
        (null === (VV = this.prerenderSession) || void 0 === VV || VV.destroy(), this.captureListener) && (null === (GV = (FV = this.metas).removeCaptureListener) || void 0 === GV || GV.call(FV, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function iF(VV, GV, FV, kV) {
      const iV = {
        filename: VV || document.location.href,
        function: GV || "?"
      };
      return void 0 !== FV && (iV.lineno = FV), void 0 !== kV && (iV.colno = kV), iV
    }
    const lF = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      fF = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      KF = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      yF = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      IF = "safari-extension",
      dF = "safari-web-extension",
      XF = /Minified React error #\d+;/i;

    function MF(VV, GV) {
      const FV = null === VV || void 0 === VV ? void 0 : VV.includes(IF),
        kV = !FV && (null === VV || void 0 === VV ? void 0 : VV.includes("safari-web-extension"));
      return FV || kV ? [(null === VV || void 0 === VV ? void 0 : VV.includes("@")) ? VV.split("@")[0] : VV, FV ? `${IF}:${GV}` : `${dF}:${GV}`] : [VV, GV]
    }
    const LF = 1024;

    function jF(VV) {
      let GV = [];
      VV.stacktrace ? GV = VV.stacktrace.split("\n").filter(((VV, GV) => GV % 2 === 0)) : VV.stack && (GV = VV.stack.split("\n"));
      const FV = GV.reduce(((GV, FV, kV) => {
        if (FV.length > LF) return GV;
        let iV, lV, fV, KV, yV;
        if (iV = lF.exec(FV)) {
          if (lV = iV[1], fV = iV[2], KV = iV[3], yV = iV[4], null === fV || void 0 === fV ? void 0 : fV.startsWith("eval")) {
            const VV = fF.exec(fV);
            VV && (fV = VV[1], KV = VV[2], yV = VV[3])
          }
          fV = (null === fV || void 0 === fV ? void 0 : fV.startsWith("address at ")) ? fV.substring(11) : fV, [lV, fV] = MF(lV, fV)
        } else if (iV = KF.exec(FV)) {
          if (lV = iV[1], fV = iV[3], KV = iV[4], yV = iV[5], fV && fV.includes(" > eval")) {
            const VV = yF.exec(fV);
            VV && (lV = lV || "eval", fV = VV[1], KV = VV[2])
          } else 0 === kV && !yV && qV(VV.columnNumber) && (yV = String(VV.columnNumber + 1));
          [lV, fV] = MF(lV, fV)
        }
        return (fV || lV) && GV.push(iF(fV, lV, KV ? Number(KV) : void 0, yV ? Number(yV) : void 0)), GV
      }), []);
      return XF.test(VV.message) ? FV.slice(1) : FV
    }

    function RF(VV) {
      return {
        frames: jF(VV)
      }
    }
    const eF = "http-request-start",
      gF = "http-request-end";
    var YF = class VV {
      constructor() {
        this.subscribers = []
      }
      subscribe(VV) {
        return this.subscribers.push(VV), {
          unsubscribe: () => this.unsubscribe(VV)
        }
      }
      unsubscribe(VV) {
        this.subscribers = this.subscribers.filter((GV => GV !== VV))
      }
      notify(VV) {
        this.subscribers.forEach((GV => GV(VV)))
      }
      first() {
        const GV = new VV,
          FV = VV => {
            GV.notify(VV), kV.unsubscribe()
          },
          kV = this.subscribe(FV),
          iV = GV.unsubscribe.bind(GV);
        return this.withUnsubscribeOverride(GV, iV, FV)
      }
      takeWhile(GV) {
        const FV = new VV,
          kV = VV => {
            GV(VV) ? FV.notify(VV) : FV.unsubscribe(kV)
          };
        this.subscribe(kV);
        const iV = FV.unsubscribe.bind(FV);
        return this.withUnsubscribeOverride(FV, iV, kV)
      }
      filter(GV) {
        const FV = new VV,
          kV = VV => {
            GV(VV) && FV.notify(VV)
          };
        this.subscribe(kV);
        const iV = FV.unsubscribe.bind(FV);
        return this.withUnsubscribeOverride(FV, iV, kV)
      }
      merge() {
        const GV = new VV,
          FV = [];
        for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
        iV.forEach((VV => {
          const kV = VV.subscribe((VV => {
            GV.notify(VV)
          }));
          FV.push(kV)
        }));
        const fV = GV.unsubscribeAll.bind(GV);
        return GV.unsubscribe = () => {
          FV.forEach((VV => VV.unsubscribe())), fV()
        }, GV
      }
      withUnsubscribeOverride(VV, GV, FV) {
        return VV.unsubscribe = VV => {
          GV(VV), this.unsubscribe(FV)
        }, VV
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let wF = function(VV) {
      return VV.TRACE = "trace", VV.DEBUG = "debug", VV.INFO = "info", VV.LOG = "log", VV.WARN = "warn", VV.ERROR = "error", VV
    }({});
    const oF = "log",
      OF = ["trace", "debug", "info", "log", "warn", "error"];
    let tF, qF = !1;
    const AF = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      TF = "Error",
      cF = VV => VV.map((VV => pV(VV) ? JG(VV) : String(VV))).join(" ");

    function pF(VV) {
      let GV, FV, kV, iV, lV = [];
      if (rV(VV) && VV.error) GV = VV.error.message, FV = VV.error.name, lV = jF(VV.error);
      else if ((kV = ZV(VV)) || WV(VV)) {
        const {
          name: iV,
          message: lV
        } = VV;
        FV = null !== iV && void 0 !== iV ? iV : kV ? "DOMError" : "DOMException", GV = lV ? `${FV}: ${lV}` : FV
      } else uV(VV) ? (FV = VV.name, GV = VV.message, lV = jF(VV)) : (pV(VV) || (iV = JV(VV))) && (FV = iV ? VV.constructor.name : void 0, GV = `Non-Error exception captured with keys: ${Object.keys(VV)}`);
      return [GV, FV, lV]
    }

    function aF(VV) {
      const [GV, FV, kV, iV, lV] = VV;
      let fV, KV, yV = [];
      const IV = tV(GV),
        dV = iF(FV, "?", kV, iV);
      return lV || !IV ? ([fV, KV, yV] = pF(null !== lV && void 0 !== lV ? lV : GV), 0 === yV.length && (yV = [dV])) : IV && ([fV, KV] = function(VV) {
        var GV, FV;
        const kV = VV.match(AF),
          iV = null !== (GV = null === kV || void 0 === kV ? void 0 : kV[1]) && void 0 !== GV ? GV : TF;
        return [null !== (FV = null === kV || void 0 === kV ? void 0 : kV[2]) && void 0 !== FV ? FV : VV, iV]
      }(GV), yV = [dV]), {
        value: fV,
        type: KV,
        stackFrames: yV
      }
    }

    function BF(VV, GV) {
      return uV(VV[0]) ? aF(VV) : {
        value: GV(VV)
      }
    }
    const mF = VV => VV.map((VV => {
      try {
        return String(VV)
      } catch (GV) {
        return ""
      }
    })).join(" ");
    var DF = class VV extends GF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = FF, this.errorSerializer = mF
      }
      initialize() {
        var GV, FV;
        const kV = this.config.consoleInstrumentation,
          iV = (null === kV || void 0 === kV ? void 0 : kV.serializeErrors) || !!(null === kV || void 0 === kV ? void 0 : kV.errorSerializer);
        this.errorSerializer = iV ? null !== (GV = null === kV || void 0 === kV ? void 0 : kV.errorSerializer) && void 0 !== GV ? GV : cF : mF;
        const lV = null !== (FV = null === kV || void 0 === kV ? void 0 : kV.disabledLevels) && void 0 !== FV ? FV : VV.defaultDisabledLevels,
          fV = function(VV) {
            if (tF || (tF = new YF), !qF) {
              const GV = null !== VV && void 0 !== VV ? VV : QG;
              OF.forEach((VV => {
                console[VV] = function() {
                  for (var FV, kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
                  tF.notify({
                    type: "console",
                    level: VV,
                    args: iV
                  }), null === (FV = GV[VV]) || void 0 === FV || FV.apply(console, iV)
                }
              })), qF = !0
            }
            return tF
          }(this.unpatchedConsole);
        this.subscription = fV.subscribe((GV => {
          let {
            level: FV,
            args: iV
          } = GV;
          if (!lV.includes(FV)) try {
            if (FV !== wF.ERROR || (null === kV || void 0 === kV ? void 0 : kV.consoleErrorAsLog))
              if (FV === wF.ERROR && (null === kV || void 0 === kV ? void 0 : kV.consoleErrorAsLog)) {
                const {
                  value: GV,
                  type: kV,
                  stackFrames: lV
                } = BF(iV, this.errorSerializer);
                this.api.pushLog(GV ? [VV.consoleErrorPrefix + GV] : iV, {
                  level: FV,
                  context: {
                    value: null !== GV && void 0 !== GV ? GV : "",
                    type: null !== kV && void 0 !== kV ? kV : "",
                    stackFrames: (null === lV || void 0 === lV ? void 0 : lV.length) ? cF(lV) : ""
                  }
                })
              } else this.api.pushLog(iV, {
                level: FV
              });
            else {
              const {
                value: GV,
                type: FV,
                stackFrames: kV
              } = BF(iV, this.errorSerializer);
              if (GV && !FV && !kV) return void this.api.pushError(new Error(VV.consoleErrorPrefix + GV));
              this.api.pushError(new Error(VV.consoleErrorPrefix + GV), {
                type: FV,
                stackFrames: kV
              })
            }
          } catch (fV) {
            this.logError(fV)
          }
        }))
      }
      destroy() {
        var VV;
        null === (VV = this.subscription) || void 0 === VV || VV.unsubscribe(), this.subscription = void 0
      }
    };
    DF.defaultDisabledLevels = [wF.DEBUG, wF.TRACE, wF.LOG], DF.consoleErrorPrefix = "console.error: ";
    const CF = [];
    var UF = class extends GF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = FF
      }
      initialize() {
        this.logDebug("Initializing"),
          function(VV) {
            const GV = window.onerror;
            window.onerror = function() {
              for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
              try {
                const {
                  value: GV,
                  type: FV,
                  stackFrames: iV
                } = aF(kV), lV = kV[4];
                if (GV) {
                  const kV = {
                    type: FV,
                    stackFrames: iV
                  };
                  null != lV && (kV.originalError = lV), VV.pushError(new Error(GV), kV)
                }
              } finally {
                null === GV || void 0 === GV || GV.apply(window, kV)
              }
            }
          }(this.api),
          function(VV) {
            const GV = GV => {
              var FV;
              let kV, iV, lV = GV;
              if (lV.reason) lV = GV.reason;
              else if (null === (FV = GV.detail) || void 0 === FV ? void 0 : FV.reason) {
                var fV;
                lV = null === (fV = GV.detail) || void 0 === fV ? void 0 : fV.reason
              }
              let KV = [];
              CV(lV) ? (kV = `Non-Error promise rejection captured with value: ${String(lV)}`, iV = "UnhandledRejection") : [kV, iV, KV] = pF(lV), kV && VV.pushError(new Error(kV), {
                type: iV,
                stackFrames: KV
              })
            };
            window.addEventListener("unhandledrejection", GV), CF.push(GV)
          }(this.api)
      }
    };
    const JF = "unknown";
    var EF = class extends GF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = FF, this.waitingForActivation = !1, this.sendViewChangedEvent = VV => {
          var GV;
          if (this.waitingForActivation || document.prerendering) return;
          const FV = VV.view;
          if (FV && FV.name !== (null === (GV = this.notifiedView) || void 0 === GV ? void 0 : GV.name)) {
            var kV, iV, lV;
            const VV = null !== (kV = null === (iV = this.notifiedView) || void 0 === iV ? void 0 : iV.name) && void 0 !== kV ? kV : JF;
            this.notifiedView = FV, this.api.pushEvent(OG, {
              fromView: VV,
              toView: null !== (lV = FV.name) && void 0 !== lV ? lV : JF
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
    class uF {
      t;
      o = 0;
      i = [];
      l(VV) {
        if (VV.hadRecentInput) return;
        const GV = this.i[0],
          FV = this.i.at(-1);
        this.o && GV && FV && VV.startTime - FV.startTime < 1e3 && VV.startTime - GV.startTime < 5e3 ? (this.o += VV.value, this.i.push(VV)) : (this.o = VV.value, this.i = [VV]), this.t?.(VV)
      }
    }
    const rF = () => {
        const VV = performance.getEntriesByType("navigation")[0];
        if (VV && VV.responseStart > 0 && VV.responseStart < performance.now()) return VV
      },
      ZF = VV => {
        if ("loading" === document.readyState) return "loading";
        const GV = rF();
        if (GV) {
          if (VV < GV.domInteractive) return "loading";
          if (0 === GV.domContentLoadedEventStart || VV < GV.domContentLoadedEventStart) return "dom-interactive";
          if (0 === GV.domComplete || VV < GV.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      WF = VV => {
        const GV = VV.nodeName;
        return 1 === VV.nodeType ? GV.toLowerCase() : GV.toUpperCase().replace(/^#/, "")
      },
      vF = VV => {
        let GV = "";
        try {
          for (; 9 !== VV?.nodeType;) {
            const FV = VV,
              kV = FV.id ? "#" + FV.id : [WF(FV), ...Array.from(FV.classList ?? []).sort()].join(".");
            if (GV.length + kV.length > 99) return GV || kV;
            if (GV = GV ? kV + ">" + GV : kV, FV.id) break;
            VV = FV.parentNode
          }
        } catch {}
        return GV
      },
      SF = new WeakMap;

    function PF(VV, GV) {
      let FV = SF.get(GV);
      return FV || (FV = new WeakMap, SF.set(GV, FV)), FV.get(VV) || FV.set(VV, new GV), FV.get(VV)
    }
    let HF = -1;
    const nF = () => HF,
      xF = VV => {
        addEventListener("pageshow", (GV => {
          GV.persisted && (HF = GV.timeStamp, VV(GV))
        }), !0)
      },
      sF = (VV, GV, FV, kV) => {
        let iV, lV;
        return fV => {
          GV.value >= 0 && (fV || kV) && (lV = GV.value - (iV ?? 0), (lV || void 0 === iV) && (iV = GV.value, GV.delta = lV, GV.rating = ((VV, GV) => VV > GV[1] ? "poor" : VV > GV[0] ? "needs-improvement" : "good")(GV.value, FV), VV(GV)))
        }
      },
      NF = VV => {
        requestAnimationFrame((() => requestAnimationFrame((() => VV()))))
      },
      zF = () => rF()?.activationStart ?? 0;
    let bF = -1;
    const hF = new Set,
      QF = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Vk = VV => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === VV.type)
            for (const VV of hF) VV();
          isFinite(bF) || (bF = "visibilitychange" === VV.type ? VV.timeStamp : 0, removeEventListener("prerenderingchange", Vk, !0))
        }
      },
      Gk = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (bF = 1 / 0), bF < 0) {
          const VV = zF(),
            GV = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((GV => "hidden" === GV.name && GV.startTime >= VV))?.startTime;
          bF = GV ?? QF(), addEventListener("visibilitychange", Vk, !0), addEventListener("prerenderingchange", Vk, !0), xF((() => {
            setTimeout((() => {
              bF = QF()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return bF
          },
          onHidden(VV) {
            hF.add(VV)
          }
        }
      },
      Fk = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FV = arguments.length > 2 ? arguments[2] : void 0,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          iV = arguments.length > 4 ? arguments[4] : void 0,
          lV = arguments.length > 5 ? arguments[5] : void 0,
          fV = arguments.length > 6 ? arguments[6] : void 0;
        const KV = rF(),
          yV = KV?.navigationId || 0;
        let IV = "navigate";
        return FV ? IV = FV : nF() >= 0 ? IV = "back-forward-cache" : KV && (document.prerendering || zF() > 0 ? IV = "prerender" : document.wasDiscarded ? IV = "restore" : KV.type && (IV = KV.type.replace(/_/g, "-"))), {
          name: VV,
          value: GV,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: IV,
          navigationId: kV || yV,
          navigationInteractionId: iV,
          navigationURL: lV || KV?.name,
          navigationStartTime: fV || 0
        }
      },
      kk = function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const kV = VV.filter((VV => PerformanceObserver.supportedEntryTypes.includes(VV)));
          if (kV.length > 0) {
            const VV = new PerformanceObserver((VV => {
              queueMicrotask((() => {
                const FV = VV.getEntries();
                kV.length > 1 && FV.sort(((VV, GV) => VV.startTime + VV.duration - (GV.startTime + GV.duration))), GV(FV)
              }))
            }));
            for (const GV of kV) VV.observe({
              type: GV,
              buffered: !0,
              ...FV
            });
            return VV
          }
        } catch {}
      },
      ik = VV => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && VV && VV.reportSoftNavs,
      lk = (VV, GV) => {
        if (VV.set(GV.navigationId, GV), VV.size > 2) {
          const GV = VV.keys().next().value;
          void 0 !== GV && VV.delete(GV)
        }
      },
      fk = VV => {
        let GV = !1;
        return () => {
          GV || (VV(), GV = !0)
        }
      };
    class Kk {
      u
    }
    const yk = VV => {
        document.prerendering ? addEventListener("prerenderingchange", VV, !0) : VV()
      },
      Ik = [1800, 3e3],
      dk = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = ik(GV);
        yk((() => {
          const kV = PF(GV, Kk),
            iV = Gk();
          let lV, fV = Fk("FCP");
          const KV = kk(["paint"], (VV => {
            for (const GV of VV) "first-contentful-paint" === GV.name && (KV.disconnect(), GV.startTime < iV.firstHiddenTime && (fV.value = Math.max(GV.startTime - zF(), 0), fV.entries.push(GV), fV.navigationId = GV.navigationId || fV.navigationId, lV(!0)))
          }));
          KV && (lV = sF(VV, fV, Ik, GV.reportAllChanges), xF((FV => {
            fV = Fk("FCP", -1, "back-forward-cache", fV.navigationId, fV.navigationInteractionId, fV.navigationURL, nF()), lV = sF(VV, fV, Ik, GV.reportAllChanges), NF((() => {
              fV.value = performance.now() - FV.timeStamp, lV(!0)
            }))
          }))), FV && kk(["soft-navigation"], (FV => {
            FV.forEach((FV => {
              kV.u && FV.navigationId && lk(kV.u, FV);
              const iV = Math.max((FV.presentationTime || FV.paintTime || 0) - FV.startTime, 0);
              fV = Fk("FCP", iV, "soft-navigation", FV.navigationId, FV.interactionId, FV.name, FV.startTime), lV = sF(VV, fV, Ik, GV.reportAllChanges), lV(!0)
            }))
          }), GV)
        }))
      },
      Xk = [.1, .25],
      Mk = VV => VV.find((VV => 1 === VV.node?.nodeType)) || VV[0];
    let Lk = 0,
      jk = 1 / 0,
      Rk = 0;
    const ek = VV => {
      for (const GV of VV) GV.interactionId && (jk = Math.min(jk, GV.interactionId), Rk = Math.max(Rk, GV.interactionId), Lk = Rk ? (Rk - jk) / 7 + 1 : 0)
    };
    let gk;
    const Yk = () => gk ? Lk : performance.interactionCount ?? 0;
    class wk {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Yk() - this.h
      }
      D() {
        this.h = Yk(), this.v.length = 0, this.p.clear()
      }
      S(VV) {
        const GV = this.T(),
          FV = Math.min(this.v.length - 1, Math.floor(GV / 50));
        return !GV || -1 !== FV || "soft-navigation" !== VV && "back-forward-cache" !== VV ? this.v[FV] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(VV) {
        if (this.m?.(VV), !VV.interactionId) return;
        const GV = this.v.at(-1);
        let FV = this.p.get(VV.interactionId);
        if (FV || this.v.length < 10 || VV.duration > GV.k) {
          if (FV ? VV.duration > FV.k ? (FV.entries = [VV], FV.k = VV.duration) : VV.duration === FV.k && VV.startTime === FV.entries[0].startTime && FV.entries.push(VV) : (FV = {
              id: VV.interactionId,
              entries: [VV],
              k: VV.duration
            }, this.p.set(FV.id, FV), this.v.push(FV)), this.v.sort(((VV, GV) => GV.k - VV.k)), this.v.length > 10) {
            const VV = this.v.splice(10);
            for (const GV of VV) this.p.delete(GV.id)
          }
          this.M?.(FV)
        }
      }
    }
    const Ok = VV => {
        const GV = "requestIdleCallback" in globalThis ? 1e3 : 0,
          FV = globalThis.requestIdleCallback || setTimeout,
          kV = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) VV();
        else {
          const iV = fk(VV);
          let lV = -1;
          const fV = () => {
            kV(lV), iV()
          };
          addEventListener("visibilitychange", fV, {
            once: !0,
            capture: !0
          }), lV = FV((() => {
            removeEventListener("visibilitychange", fV, {
              capture: !0
            }), iV()
          }), {
            timeout: GV
          })
        }
      },
      tk = [200, 500],
      qk = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FV = PF(GV = Object.assign({}, GV), wk);
        let kV = [],
          iV = [],
          lV = 0;
        const fV = new WeakMap,
          KV = new WeakMap;
        let yV = !1;
        const IV = () => {
            yV || (yV = !0, Ok(dV))
          },
          dV = () => {
            const VV = new Set(FV.v.map((VV => fV.get(VV.entries[0])))),
              GV = iV.length - 10;
            iV = iV.filter(((FV, kV) => kV >= GV || VV.has(FV)));
            const KV = new Set;
            for (const FV of iV) {
              const VV = XV(FV.startTime, FV.processingEnd);
              for (const GV of VV) KV.add(GV)
            }
            const IV = kV.length - 10;
            kV = kV.filter(((VV, GV) => KV.has(VV) || GV >= IV && VV.startTime > lV)), yV = !1
          };
        FV.m = VV => {
          const FV = VV.startTime + VV.duration;
          let kV;
          lV = Math.max(lV, VV.processingEnd);
          for (let lV = iV.length - 1; lV >= 0; lV--) {
            const fV = iV[lV];
            if (Math.abs(FV - fV.renderTime) <= 8) {
              kV = fV, kV.startTime = Math.min(VV.startTime, kV.startTime), kV.processingStart = Math.min(VV.processingStart, kV.processingStart), kV.processingEnd = Math.max(VV.processingEnd, kV.processingEnd), GV.includeProcessedEventEntries && kV.entries.push(VV);
              break
            }
          }
          kV || (kV = {
            startTime: VV.startTime,
            processingStart: VV.processingStart,
            processingEnd: VV.processingEnd,
            renderTime: FV,
            entries: GV.includeProcessedEventEntries ? [VV] : []
          }, iV.push(kV)), VV.interactionId && fV.set(VV, kV), IV()
        }, FV.M = VV => {
          if (!KV.get(VV)) {
            const FV = VV.entries.find((VV => VV.target))?.target;
            if (FV) {
              const kV = GV.generateTarget?.(FV) ?? vF(FV);
              KV.set(VV, kV)
            } else {
              const GV = VV.entries.find((VV => VV.targetSelector))?.targetSelector;
              GV && KV.set(VV, GV)
            }
          }
        };
        const XV = (VV, GV) => {
          const FV = [];
          for (const iV of kV)
            if (!(iV.startTime + iV.duration < VV)) {
              if (iV.startTime > GV) break;
              FV.push(iV)
            } return FV
        };
        kk(["long-animation-frame"], (VV => {
            kV = kV.concat(VV), IV()
          }), GV),
          function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const FV = Gk();
            yk((() => {
              "interactionCount" in performance || gk || (gk = kk(["event"], ek, {
                durationThreshold: 0
              }));
              let kV, iV = Fk("INP");
              const lV = PF(GV, wk),
                fV = (FV, fV, KV, yV, IV) => {
                  lV.D(), iV = Fk("INP", -1, FV, fV, KV, yV, IV), kV = sF(VV, iV, tk, GV.reportAllChanges)
                },
                KV = () => {
                  const VV = lV.S(iV.navigationType);
                  VV && VV.k !== iV.value && (iV.value = VV.k, iV.entries = VV.entries, kV())
                },
                yV = VV => {
                  KV(), kV(!0), fV("soft-navigation", VV.navigationId, VV.interactionId, VV.name, VV.startTime)
                },
                IV = function(VV) {
                  let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Ok((() => {
                    for (const GV of VV) "soft-navigation" !== GV.entryType ? lV.l(GV) : yV(GV);
                    KV(), GV && kV(!0)
                  }))
                },
                dV = ["event", "first-input"];
              ik(GV) && dV.push("soft-navigation");
              const XV = kk(dV, IV, {
                ...GV,
                durationThreshold: GV.durationThreshold ?? 40
              });
              kV = sF(VV, iV, tk, GV.reportAllChanges), XV && (FV.onHidden((() => {
                IV(XV.takeRecords(), !0)
              })), xF((() => {
                fV("back-forward-cache", iV.navigationId, iV.navigationInteractionId, iV.navigationURL, nF())
              })))
            }))
          }((GV => {
            VV((VV => {
              if (0 === VV.entries.length) {
                const GV = VV.navigationStartTime || 0,
                  FV = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: VV.value,
                    loadState: ZF(GV)
                  };
                return Object.assign(VV, {
                  attribution: FV
                })
              }
              const GV = VV.entries[0],
                kV = fV.get(GV),
                iV = Math.max(kV.processingStart, GV.startTime),
                lV = Math.max(GV.startTime + GV.duration, iV),
                yV = Math.min(kV.processingEnd, lV),
                IV = kV.entries.sort(((VV, GV) => VV.processingStart - GV.processingStart)),
                dV = XV(GV.startTime, yV),
                MV = FV.p.get(GV.interactionId),
                LV = {
                  interactionTarget: KV.get(MV),
                  interactionType: GV.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: GV.startTime,
                  nextPaintTime: lV,
                  processedEventEntries: IV,
                  longAnimationFrameEntries: dV,
                  inputDelay: iV - GV.startTime,
                  processingDuration: yV - iV,
                  presentationDelay: lV - yV,
                  loadState: ZF(GV.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (VV => {
                const GV = VV.interactionTime,
                  FV = VV.nextPaintTime;
                if (!VV.longAnimationFrameEntries?.length || !GV || !FV) return;
                const kV = VV.inputDelay,
                  iV = VV.processingDuration;
                let lV, fV, KV = 0,
                  yV = 0,
                  IV = 0,
                  dV = 0;
                for (const LV of VV.longAnimationFrameEntries) {
                  yV = yV + LV.startTime + LV.duration - LV.styleAndLayoutStart;
                  for (const VV of LV.scripts) {
                    const FV = VV.startTime + VV.duration;
                    if (FV < GV) continue;
                    const IV = FV - Math.max(GV, VV.startTime),
                      XV = VV.duration ? IV / VV.duration * VV.forcedStyleAndLayoutDuration : 0;
                    KV += IV - XV, yV += XV, IV > dV && (fV = VV.startTime < GV + kV ? "input-delay" : VV.startTime >= GV + kV + iV ? "presentation-delay" : "processing-duration", lV = VV, dV = IV)
                  }
                }
                const XV = VV.longAnimationFrameEntries.at(-1),
                  MV = XV ? XV.startTime + XV.duration : 0;
                MV >= GV + kV + iV && (IV = FV - MV), lV && fV && (VV.longestScript = {
                  entry: lV,
                  subpart: fV,
                  intersectingDuration: dV
                }), VV.totalScriptDuration = KV, VV.totalStyleAndLayoutDuration = yV, VV.totalPaintDuration = IV, VV.totalUnattributedDuration = FV - GV - KV - yV - IV
              })(LV), Object.assign(VV, {
                attribution: LV
              })
            })(GV))
          }), GV)
      };
    class Ak {
      m;
      u;
      l(VV) {
        this.m?.(VV)
      }
    }
    const Tk = [2500, 4e3];
    let ck = 50;
    const pk = [];
    kk(["resource"], (VV => {
      for (const GV of VV) pk.push(GV), pk.length > ck && pk.shift()
    }));
    const ak = [800, 1800],
      Bk = VV => {
        document.prerendering ? yk((() => Bk(VV))) : "complete" !== document.readyState ? addEventListener("load", (() => Bk(VV)), !0) : setTimeout(VV)
      },
      mk = "load_state",
      Dk = "time_to_first_byte";
    var Ck = class {
        constructor(VV, GV) {
          this.corePushMeasurement = VV, this.webVitalConfig = GV
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var VV;
          ! function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const FV = PF(GV = Object.assign({}, GV), uF),
              kV = new WeakMap;
            FV.t = VV => {
                if (VV?.sources?.length) {
                  const FV = Mk(VV.sources),
                    iV = FV?.node;
                  if (iV) {
                    const VV = GV.generateTarget?.(iV) ?? vF(iV);
                    kV.set(FV, VV)
                  }
                }
              },
              function(VV) {
                let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const FV = Gk();
                dk(fk((() => {
                  let kV, iV = Fk("CLS", 0);
                  const lV = PF(GV, uF),
                    fV = (FV, fV, KV, yV, IV) => {
                      iV = Fk("CLS", 0, FV, fV, KV, yV, IV), lV.o = 0, kV = sF(VV, iV, Xk, GV.reportAllChanges)
                    },
                    KV = function() {
                      let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      lV.o > iV.value && (iV.value = lV.o, iV.entries = lV.i), kV(VV)
                    },
                    yV = VV => {
                      KV(!0), fV("soft-navigation", VV.navigationId, VV.interactionId, VV.name, VV.startTime)
                    },
                    IV = VV => {
                      for (const GV of VV) "soft-navigation" !== GV.entryType ? lV.l(GV) : yV(GV);
                      KV()
                    },
                    dV = ["layout-shift"];
                  ik(GV) && dV.push("soft-navigation");
                  const XV = kk(dV, IV);
                  XV && (kV = sF(VV, iV, Xk, GV.reportAllChanges), FV.onHidden((() => {
                    IV(XV.takeRecords()), kV(!0)
                  })), xF((() => {
                    fV("back-forward-cache", iV.navigationId, iV.navigationInteractionId, iV.navigationURL, nF()), NF(kV)
                  })), setTimeout(kV))
                })))
              }((GV => {
                VV((VV => {
                  let GV = {};
                  if (VV.entries.length) {
                    const FV = VV.entries.reduce(((VV, GV) => VV.value > GV.value ? VV : GV));
                    if (FV?.sources?.length) {
                      const VV = Mk(FV.sources);
                      VV && (GV = {
                        largestShiftTarget: kV.get(VV),
                        largestShiftTime: FV.startTime,
                        largestShiftValue: FV.value,
                        largestShiftSource: VV,
                        largestShiftEntry: FV,
                        loadState: ZF(FV.startTime)
                      })
                    }
                  }
                  return Object.assign(VV, {
                    attribution: GV
                  })
                })(GV))
              }), GV)
          }((VV => {
            const {
              loadState: GV,
              largestShiftValue: FV,
              largestShiftTime: kV,
              largestShiftTarget: iV
            } = VV.attribution, lV = this.buildInitialValues(VV);
            this.addIfPresent(lV, "largest_shift_value", FV), this.addIfPresent(lV, "largest_shift_time", kV);
            const fV = this.buildInitialContext(VV);
            this.addIfPresent(fV, mk, GV), this.addIfPresent(fV, "largest_shift_target", iV), this.pushMeasurement(lV, fV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureFCP() {
          var VV;
          ! function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const FV = PF(GV = Object.assign({}, GV), Kk);
            ik(GV) && (FV.u = new Map), dk((GV => {
              VV((VV => {
                let GV = {
                  timeToFirstByte: 0,
                  firstByteToFCP: VV.value,
                  loadState: ZF(nF())
                };
                if ("soft-navigation" !== VV.navigationType) {
                  if (VV.entries.length) {
                    const FV = rF(),
                      kV = VV.entries.at(-1);
                    if (FV) {
                      const iV = FV.responseStart,
                        lV = FV.activationStart || 0,
                        fV = Math.max(0, iV - lV);
                      GV = {
                        timeToFirstByte: fV,
                        firstByteToFCP: VV.value - fV,
                        loadState: ZF(VV.entries[0].startTime),
                        navigationEntry: FV,
                        fcpEntry: kV
                      }
                    }
                  }
                } else {
                  const kV = FV.u?.get(VV.navigationId);
                  kV && (GV = {
                    timeToFirstByte: 0,
                    firstByteToFCP: VV.value,
                    loadState: "complete",
                    navigationEntry: kV
                  })
                }
                return Object.assign(VV, {
                  attribution: GV
                })
              })(GV))
            }), GV)
          }((VV => {
            const {
              firstByteToFCP: GV,
              timeToFirstByte: FV,
              loadState: kV
            } = VV.attribution, iV = this.buildInitialValues(VV);
            this.addIfPresent(iV, "first_byte_to_fcp", GV), this.addIfPresent(iV, Dk, FV);
            const lV = this.buildInitialContext(VV);
            this.addIfPresent(lV, mk, kV), this.pushMeasurement(iV, lV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureINP() {
          var VV;
          qk((VV => {
            var GV;
            const {
              interactionTime: FV,
              presentationDelay: kV,
              inputDelay: iV,
              processingDuration: lV,
              nextPaintTime: fV,
              loadState: KV,
              interactionTarget: yV,
              interactionType: IV,
              totalScriptDuration: dV,
              totalStyleAndLayoutDuration: XV,
              totalPaintDuration: MV,
              totalUnattributedDuration: LV,
              longestScript: jV
            } = VV.attribution, RV = this.buildInitialValues(VV);
            this.addIfPresent(RV, "interaction_time", FV), this.addIfPresent(RV, "presentation_delay", kV), this.addIfPresent(RV, "input_delay", iV), this.addIfPresent(RV, "processing_duration", lV), this.addIfPresent(RV, "next_paint_time", fV), this.addNumberIfDefined(RV, "total_script_duration", dV), this.addNumberIfDefined(RV, "total_style_and_layout_duration", XV), this.addNumberIfDefined(RV, "total_paint_duration", MV), this.addNumberIfDefined(RV, "total_unattributed_duration", LV), this.addNumberIfDefined(RV, "longest_script_intersecting_duration", null === jV || void 0 === jV ? void 0 : jV.intersectingDuration);
            const eV = this.buildInitialContext(VV);
            this.addIfPresent(eV, mk, KV), this.addIfPresent(eV, "interaction_target", yV), this.addIfPresent(eV, "interaction_type", IV), this.addIfPresent(eV, "longest_script_subpart", null === jV || void 0 === jV ? void 0 : jV.subpart), this.addIfPresent(eV, "longest_script_invoker_type", null === jV || void 0 === jV ? void 0 : jV.entry.invokerType), (null === (GV = this.webVitalConfig) || void 0 === GV ? void 0 : GV.trackAttributionSources) && (this.addIfPresent(eV, "longest_script_invoker", null === jV || void 0 === jV ? void 0 : jV.entry.invoker), this.addIfPresent(eV, "longest_script_source_url", null === jV || void 0 === jV ? void 0 : jV.entry.sourceURL), this.addIfPresent(eV, "longest_script_source_function_name", null === jV || void 0 === jV ? void 0 : jV.entry.sourceFunctionName), this.addIfPresent(eV, "longest_script_source_char_position", void 0 !== (null === jV || void 0 === jV ? void 0 : jV.entry.sourceCharPosition) ? String(jV.entry.sourceCharPosition) : void 0)), this.pushMeasurement(RV, eV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureLCP() {
          var VV;
          ! function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (GV = Object.assign({}, GV)).resourceBufferSize && (ck = GV.resourceBufferSize);
            const FV = PF(GV, Ak),
              kV = new WeakMap;
            ik(GV) && (FV.u = new Map), FV.m = VV => {
                const FV = VV.element;
                if (FV) {
                  const iV = GV.generateTarget?.(FV) ?? vF(FV);
                  kV.set(VV, iV)
                } else VV.id && kV.set(VV, `#${VV.id}`)
              },
              function(VV) {
                let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  FV = !1;
                const kV = ik(GV);
                yk((() => {
                  let iV, lV = Gk(),
                    fV = Fk("LCP");
                  const KV = PF(GV, Ak),
                    yV = (kV, KV, yV, IV, dV) => {
                      fV = Fk("LCP", -1, kV, KV, yV, IV, dV), iV = sF(VV, fV, Tk, GV.reportAllChanges), FV = !1, "soft-navigation" === kV && (lV = Gk(!0))
                    },
                    IV = VV => {
                      KV.u && VV.navigationId && lk(KV.u, VV), FV || iV(!0), yV("soft-navigation", VV.navigationId, VV.interactionId, VV.name, VV.startTime);
                      const GV = VV.getLargestInteractionContentfulPaint?.();
                      GV && dV([GV])
                    },
                    dV = VV => {
                      GV.reportAllChanges || kV || (VV = VV.slice(-1));
                      for (const GV of VV) {
                        if (!GV) continue;
                        if ("soft-navigation" === GV.entryType) {
                          IV(GV);
                          continue
                        }
                        let VV = 0,
                          FV = [],
                          kV = GV.startTime;
                        if ("largest-contentful-paint" === GV.entryType) VV = Math.max(GV.startTime - zF(), 0), KV.l(GV), FV = [GV];
                        else if ("interaction-contentful-paint" === GV.entryType) {
                          const iV = GV;
                          if (!fV.navigationId) continue;
                          if ("interactionId" in iV && iV.interactionId != fV.navigationInteractionId) continue;
                          kV = iV.largestContentfulPaint?.renderTime || 0, VV = Math.max(kV - GV.startTime, 0), iV.largestContentfulPaint && (KV.l(iV.largestContentfulPaint), FV = [iV.largestContentfulPaint])
                        }
                        kV < lV.firstHiddenTime && (fV.value = VV, fV.entries = FV, iV())
                      }
                    },
                    XV = ["largest-contentful-paint"];
                  kV && XV.push("interaction-contentful-paint", "soft-navigation");
                  const MV = kk(XV, dV);
                  if (MV) {
                    iV = sF(VV, fV, Tk, GV.reportAllChanges);
                    const lV = ["keydown", "click", "visibilitychange"],
                      KV = VV => {
                        if (VV.isTrusted && !FV) {
                          const VV = fV.id;
                          Ok((() => {
                            if (!FV) {
                              if (!kV) {
                                MV.disconnect();
                                for (const VV of lV) removeEventListener(VV, KV, {
                                  capture: !0
                                })
                              }
                              VV === fV.id && (FV = !0, iV(!0))
                            }
                          }))
                        }
                      };
                    for (const VV of lV) addEventListener(VV, KV, {
                      capture: !0
                    });
                    xF((kV => {
                      yV("back-forward-cache", fV.navigationId, fV.navigationInteractionId, fV.navigationURL, nF()), iV = sF(VV, fV, Tk, GV.reportAllChanges), NF((() => {
                        fV.value = performance.now() - kV.timeStamp, FV = !0, iV(!0)
                      }))
                    }))
                  }
                }))
              }((GV => {
                VV((VV => {
                  let GV = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: VV.value
                  };
                  if (VV.entries.length) {
                    const iV = VV.entries.at(-1),
                      lV = VV => VV.name === iV.url && (VV.requestStart || VV.startTime) <= iV.startTime,
                      fV = iV.url && (pk.findLast(lV) || performance.getEntriesByType("resource").findLast(lV));
                    let KV;
                    GV.target = kV.get(iV), GV.lcpEntry = iV, iV.url && (GV.url = iV.url), fV && (GV.lcpResourceEntry = fV);
                    let yV = 0,
                      IV = 0;
                    if ("soft-navigation" !== VV.navigationType ? (KV = rF(), yV = KV?.activationStart ?? 0, IV = KV?.responseStart ?? 0) : (yV = VV.navigationStartTime || 0, KV = FV.u?.get(VV.navigationId)), KV) {
                      const FV = Math.max(0, IV - yV),
                        kV = Math.max(FV, fV ? (fV.requestStart || fV.startTime) - yV : 0),
                        iV = Math.min(VV.value, Math.max(kV, fV ? fV.responseEnd - yV : 0));
                      GV = {
                        ...GV,
                        timeToFirstByte: FV,
                        resourceLoadDelay: kV - FV,
                        resourceLoadDuration: iV - kV,
                        elementRenderDelay: VV.value - iV,
                        navigationEntry: KV
                      }
                    }
                  }
                  return Object.assign(VV, {
                    attribution: GV
                  })
                })(GV))
              }), GV)
          }((VV => {
            var GV;
            const {
              elementRenderDelay: FV,
              resourceLoadDelay: kV,
              resourceLoadDuration: iV,
              timeToFirstByte: lV,
              target: fV,
              url: KV,
              lcpResourceEntry: yV
            } = VV.attribution, IV = this.buildInitialValues(VV);
            this.addIfPresent(IV, "element_render_delay", FV), this.addIfPresent(IV, "resource_load_delay", kV), this.addIfPresent(IV, "resource_load_duration", iV), this.addIfPresent(IV, Dk, lV);
            const dV = this.buildInitialContext(VV);
            this.addIfPresent(dV, "element", fV), (null === (GV = this.webVitalConfig) || void 0 === GV ? void 0 : GV.trackAttributionSources) && (this.addIfPresent(dV, "resource_url", KV), this.addIfPresent(dV, "resource_delivery_type", null === yV || void 0 === yV ? void 0 : yV.deliveryType), this.addIfPresent(dV, "resource_initiator_type", null === yV || void 0 === yV ? void 0 : yV.initiatorType)), this.pushMeasurement(IV, dV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureTTFB() {
          var VV;
          ! function(VV) {
            ! function(VV) {
              let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const FV = ik(GV);
              let kV = Fk("TTFB"),
                iV = sF(VV, kV, ak, GV.reportAllChanges);
              Bk((() => {
                const lV = rF();
                if (lV) {
                  const fV = lV.responseStart;
                  kV.value = Math.max(fV - zF(), 0), kV.entries = [lV], iV(!0), xF((() => {
                    kV = Fk("TTFB", 0, "back-forward-cache", kV.navigationId, kV.navigationInteractionId, kV.navigationURL, nF()), iV = sF(VV, kV, ak, GV.reportAllChanges), iV(!0)
                  })), FV && kk(["soft-navigation"], (FV => {
                    FV.forEach((FV => {
                      FV.navigationId && (kV = Fk("TTFB", 0, "soft-navigation", FV.navigationId, FV.interactionId, FV.name, FV.startTime), kV.entries = [FV], iV = sF(VV, kV, ak, GV.reportAllChanges), iV(!0))
                    }))
                  }), GV)
                }
              }))
            }((GV => {
              VV((VV => {
                const GV = VV.entries[0];
                let FV = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: GV
                };
                if (VV.entries.length && GV instanceof PerformanceNavigationTiming) {
                  const kV = GV.activationStart || 0,
                    iV = Math.max((GV.workerStart || GV.fetchStart || 0) - kV, 0),
                    lV = Math.max(GV.domainLookupStart - kV, 0),
                    fV = Math.max(GV.connectStart - kV, 0),
                    KV = Math.max(GV.connectEnd - kV, 0);
                  FV = {
                    waitingDuration: iV,
                    cacheDuration: lV - iV,
                    dnsDuration: fV - lV,
                    connectionDuration: KV - fV,
                    requestDuration: VV.value - KV,
                    navigationEntry: GV
                  }
                }
                return Object.assign(VV, {
                  attribution: FV
                })
              })(GV))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((VV => {
            const {
              dnsDuration: GV,
              connectionDuration: FV,
              requestDuration: kV,
              waitingDuration: iV,
              cacheDuration: lV
            } = VV.attribution, fV = this.buildInitialValues(VV);
            this.addIfPresent(fV, "dns_duration", GV), this.addIfPresent(fV, "connection_duration", FV), this.addIfPresent(fV, "request_duration", kV), this.addIfPresent(fV, "waiting_duration", iV), this.addIfPresent(fV, "cache_duration", lV);
            const KV = this.buildInitialContext(VV);
            this.pushMeasurement(fV, KV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        buildInitialValues(VV) {
          return {
            [VV.name.toLowerCase()]: VV.value,
            delta: VV.delta
          }
        }
        buildInitialContext(VV) {
          var GV;
          const FV = null !== (GV = VG("com.grafana.faro.lastNavigationId", bV)) && void 0 !== GV ? GV : JF;
          return {
            id: VV.id,
            rating: VV.rating,
            navigation_type: VV.navigationType,
            navigation_entry_id: FV
          }
        }
        pushMeasurement(VV, GV) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: VV
          }, {
            context: GV
          })
        }
        addIfPresent(VV, GV, FV) {
          FV && (VV[GV] = FV)
        }
        addNumberIfDefined(VV, GV, FV) {
          void 0 !== FV && (VV[GV] = FV)
        }
      },
      Uk = class extends GF {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = FF
        }
        initialize() {
          this.logDebug("Initializing"), new Ck(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Jk = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Ek() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const GV of VV)
        if ("traceparent" === GV.name) {
          if (!Jk.test(GV.description)) continue;
          const [, VV, FV] = GV.description.split("-");
          if (null != VV && null != FV) return {
            traceId: VV,
            spanId: FV
          };
          break
        }
    }

    function uk(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: FV,
        monoNow: kV
      } = GV;
      return Math.min(FV, FV - (kV - VV))
    }

    function rk(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [FV, kV] of Object.entries(GV)) {
        const GV = VV[FV];
        return null != GV && (BV(kV) ? kV.includes(GV) : GV === kV)
      }
      return !0
    }

    function Zk(VV) {
      const {
        connectEnd: GV,
        connectStart: FV,
        decodedBodySize: kV,
        domainLookupEnd: iV,
        domainLookupStart: lV,
        duration: fV,
        encodedBodySize: KV,
        fetchStart: yV,
        initiatorType: IV,
        name: dV,
        nextHopProtocol: XV,
        redirectEnd: MV,
        redirectStart: LV,
        renderBlockingStatus: jV,
        requestStart: RV,
        responseEnd: eV,
        responseStart: gV,
        responseStatus: YV,
        secureConnectionStart: wV,
        transferSize: oV,
        workerStart: OV
      } = VV;
      return {
        name: dV,
        httpHost: vk(dV),
        duration: Sk(fV),
        tcpHandshakeTime: Sk(GV - FV),
        dnsLookupTime: Sk(iV - lV),
        tlsNegotiationTime: Sk(GV - wV),
        responseStatus: Sk(YV),
        redirectTime: Sk(MV - LV),
        requestTime: Sk(gV - RV),
        responseTime: Sk(eV - gV),
        fetchTime: Sk(eV - yV),
        serviceWorkerTime: Sk(OV > 0 ? yV - OV : 0),
        decodedBodySize: Sk(kV),
        encodedBodySize: Sk(KV),
        cacheHitStatus: function() {
          let VV = "fullLoad";
          0 === oV ? kV > 0 && (VV = "cache") : null != YV ? 304 === YV && (VV = "conditionalFetch") : KV > 0 && oV < KV && (VV = "conditionalFetch");
          return VV
        }(),
        renderBlockingStatus: Sk(jV),
        protocol: XV,
        initiatorType: IV,
        visibilityState: document.visibilityState,
        ttfb: Sk(gV - RV),
        transferSize: Sk(oV)
      }
    }

    function Wk(VV) {
      const {
        activationStart: GV,
        domComplete: FV,
        domContentLoadedEventEnd: kV,
        domContentLoadedEventStart: iV,
        domInteractive: lV,
        fetchStart: fV,
        loadEventEnd: KV,
        loadEventStart: yV,
        responseStart: IV,
        type: dV
      } = VV, XV = function() {
        var VV;
        return null != (null === (VV = performance.timing) || void 0 === VV ? void 0 : VV.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return dG(dG({}, Zk(VV)), {}, {
        pageLoadTime: Sk(FV - fV),
        documentParsingTime: Sk(XV ? lV - XV : null),
        domProcessingTime: Sk(FV - lV),
        domContentLoadHandlerTime: Sk(kV - iV),
        onLoadTime: Sk(KV - yV),
        ttfb: Sk(Math.max(IV - (null !== GV && void 0 !== GV ? GV : 0), 0)),
        type: dV
      })
    }

    function vk(VV) {
      try {
        return new URL(VV).host || JF
      } catch (GV) {
        return JF
      }
    }

    function Sk(VV) {
      return null == VV ? JF : "number" === typeof VV ? Math.round(VV > 0 ? VV : 0).toString() : VV.toString()
    }
    const Pk = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Hk(VV, GV, FV, kV, iV, lV, fV) {
      try {
        var KV = VV[lV](fV),
          yV = KV.value
      } catch (VV) {
        return void FV(VV)
      }
      KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
    }

    function nk(VV) {
      return function() {
        var GV = this,
          FV = arguments;
        return new Promise((function(kV, iV) {
          var lV = VV.apply(GV, FV);

          function fV(VV) {
            Hk(lV, kV, iV, fV, KV, "next", VV)
          }

          function KV(VV) {
            Hk(lV, kV, iV, fV, KV, "throw", VV)
          }
          fV(void 0)
        }))
      }
    }
    const xk = new YF;
    var sk = class extends GF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = FF
      }
      initialize() {
        var VV = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let GV = !1;
        const FV = () => {
          ! function(VV) {
            if ("complete" === document.readyState) VV();
            else {
              const GV = () => {
                "complete" === document.readyState && (VV(), document.removeEventListener("readystatechange", GV))
              };
              document.addEventListener("readystatechange", GV)
            }
          }(nk((function*() {
            if (GV) return;
            const FV = VV.api.pushEvent,
              {
                faroNavigationId: kV
              } = yield function(VV) {
                let GV;
                const FV = new Promise((VV => {
                  GV = VV
                }));
                return new PerformanceObserver((FV => {
                  var kV;
                  const [iV] = FV.getEntries();
                  if (null == iV || NV(iV.name)) return;
                  const lV = iV.toJSON();
                  let fV = Ek(null === lV || void 0 === lV ? void 0 : lV.serverTiming);
                  const KV = null !== (kV = VG("com.grafana.faro.lastNavigationId", bV)) && void 0 !== kV ? kV : JF,
                    yV = dG(dG({}, Wk(lV)), {}, {
                      faroNavigationId: gG(),
                      faroPreviousNavigationId: KV
                    });
                  GG("com.grafana.faro.lastNavigationId", yV.faroNavigationId, bV), VV("faro.performance.navigation", yV, void 0, {
                    spanContext: fV,
                    timestampOverwriteMs: uk(lV.startTime)
                  }), GV(yV)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), FV
              }(FV);
            GV || null == kV || function(VV, GV, FV, kV) {
              const iV = kV.trackResources;
              new PerformanceObserver((kV => {
                const lV = kV.getEntries(),
                  fV = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const KV of lV) {
                  if (NV(KV.name)) continue;
                  null === FV || void 0 === FV || FV.notify({
                    type: "resource"
                  });
                  const kV = KV.toJSON();
                  let lV = Ek(null === kV || void 0 === kV ? void 0 : kV.serverTiming);
                  (null == iV && rk(kV, Pk) || iV) && GV("faro.performance.resource", dG(dG({}, Zk(kV)), {}, {
                    faroNavigationId: VV,
                    faroResourceId: gG()
                  }), void 0, {
                    spanContext: lV,
                    timestampOverwriteMs: uk(kV.startTime, fV)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(kV, FV, xk, VV.config)
          })))
        };
        this.cancelInitialization = () => {
          GV = !0, document.removeEventListener("prerenderingchange", FV)
        }, document.prerendering ? document.addEventListener("prerenderingchange", FV, {
          once: !0
        }) : FV()
      }
      destroy() {
        var VV;
        null === (VV = this.cancelInitialization) || void 0 === VV || VV.call(this), this.cancelInitialization = void 0
      }
    };
    const Nk = "data-faro-user-action-name",
      zk = Nk.replace(/-name$/, "-timeout"),
      bk = 1e3;

    function hk(VV) {
      return `data-${(VV.startsWith("data-")?VV.slice(5):VV).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Qk(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PG;
      if (void 0 === VV) return GV;
      let kV = NaN;
      try {
        kV = "string" === typeof VV && "" === VV.trim() ? NaN : Number(VV)
      } catch (iV) {}
      return !Number.isFinite(kV) || kV <= 0 ? (FV(`initialActivityTimeout must be a finite number greater than zero; using ${GV} ms`), GV) : kV > 1e3 ? (FV(`initialActivityTimeout cannot exceed ${bk} ms; clamping to the maximum`), bk) : kV
    }

    function Vi(VV, GV, FV) {
      return void 0 !== VV && window.clearTimeout(VV), window.setTimeout((() => {
        GV()
      }), FV)
    }

    function Gi(VV) {
      return VV.type === gF
    }
    let Fi, ki;

    function ii() {
      return Fi || (Fi = new YF), ki || (ki = new MutationObserver(((VV, GV) => {
        Fi.notify({
          type: "dom-mutation"
        })
      })), ki.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Fi
    }
    const li = "fetch",
      fi = "xhr";
    let Ki, yi, Ii, di, Xi = !1;

    function Mi() {
      if (Ki) return Ki;

      function VV(VV) {
        Ki.notify({
          type: eF,
          request: VV
        })
      }

      function GV(VV) {
        Ki.notify({
          type: gF,
          request: VV
        })
      }
      return Ki = new YF, Xi || (! function(VV) {
        let {
          onRequestEnd: GV,
          onRequestStart: FV
        } = VV;
        Ii || (Ii = window.fetch);
        window.fetch = function() {
          var VV, kV;
          const iV = null !== (VV = zV(arguments[0])) && void 0 !== VV ? VV : "",
            lV = NV(iV),
            fV = (null !== (kV = arguments[1]) && void 0 !== kV ? kV : {}).method,
            KV = gG();
          return lV || FV({
            url: iV,
            method: fV,
            requestId: KV,
            apiType: li
          }), Ii.apply(this, arguments).then((VV => (lV || GV({
            url: iV,
            method: fV,
            requestId: KV,
            apiType: li
          }), VV))).catch((VV => {
            throw lV || GV({
              url: iV,
              method: fV,
              requestId: KV,
              apiType: li
            }), VV
          }))
        }
      }({
        onRequestStart: VV,
        onRequestEnd: GV
      }), function(VV) {
        let {
          onRequestStart: GV,
          onRequestEnd: FV
        } = VV;
        yi || (yi = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const VV = arguments[1],
            kV = NV(VV),
            iV = arguments[0],
            lV = gG();
          this.addEventListener("loadstart", (function() {
            kV || GV({
              url: VV,
              method: iV,
              requestId: lV,
              apiType: fi
            })
          })), this.addEventListener("load", (function() {
            kV || FV({
              url: VV,
              method: iV,
              requestId: lV,
              apiType: fi
            })
          })), this.addEventListener("error", (function() {
            kV || FV({
              url: VV,
              method: iV,
              requestId: lV,
              apiType: fi
            })
          })), this.addEventListener("abort", (function() {
            kV || FV({
              url: VV,
              method: iV,
              requestId: lV,
              apiType: fi
            })
          })), yi.apply(this, arguments)
        }
      }({
        onRequestStart: VV,
        onRequestEnd: GV
      }), Xi = !0), Ki
    }
    let Li, ji = !1;
    let Ri = function(VV) {
      return VV[VV.Started = 0] = "Started", VV[VV.Halted = 1] = "Halted", VV[VV.Cancelled = 2] = "Cancelled", VV[VV.Ended = 3] = "Ended", VV
    }({});
    var ei = class {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = VV, this.logDebug = GV, this.initialActivityTimeout = FV, this.http = Mi(), this.dom = ii(), this.perf = (di || (di = new YF), ji || (Li = xk.subscribe((VV => {
          "resource" === VV.type && di.notify({
            type: "resource-entry"
          })
        })), ji = !0), di), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new YF).merge(this.http, this.dom, this.perf).takeWhile((() => [Ri.Started, Ri.Halted].includes(this.userAction.getState()))).filter((VV => !!(this.userAction.getState() !== Ri.Halted || Gi(VV) && this.runningRequests.has(VV.request.requestId)))).subscribe((VV => {
          (function(VV) {
            return VV.type === eF
          })(VV) && this.runningRequests.set(VV.request.requestId, VV.request), Gi(VV) && this.runningRequests.delete(VV.request.requestId), Gi(VV) ? this.userAction.getState() === Ri.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((VV => [Ri.Ended, Ri.Cancelled].includes(VV))).first().subscribe((() => this.cleanup())), this.startupTid = Vi(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Ri.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Ri.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Vi(this.haltTid, (() => {
          this.userAction.getState() === Ri.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var VV, GV;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (VV = this.allMonitorsSub) || void 0 === VV || VV.unsubscribe(), null === (GV = this.stateSub) || void 0 === GV || GV.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(VV) {
        void 0 !== VV && window.clearTimeout(VV)
      }
    };

    function gi(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PG;
      var FV;
      const {
        api: kV,
        config: iV,
        internalLogger: lV
      } = VV, fV = Qk(null === (FV = iV.userActionsInstrumentation) || void 0 === FV ? void 0 : FV.initialActivityTimeout, 100, GV);
      return {
        processUserEvent: function(VV) {
          var GV, FV;
          const lV = null !== (GV = null === (FV = iV.userActionsInstrumentation) || void 0 === FV ? void 0 : FV.dataAttributeName) && void 0 !== GV ? GV : Nk,
            fV = VV.target;
          if (!(fV instanceof Element)) return;
          const KV = function(VV, GV) {
              let FV = VV;
              for (; FV;) {
                if (FV.hasAttribute(GV)) return FV;
                FV = FV.parentElement
              }
              return null
            }(fV, hk(lV)),
            yV = function(VV, GV) {
              if (!VV) return;
              const FV = function(VV) {
                  return hk(VV).slice(5).replace(/-(.)/g, ((VV, GV) => GV.toUpperCase()))
                }(GV),
                kV = VV.dataset;
              for (const iV in kV)
                if (iV === FV) return kV[iV]
            }(KV, lV);
          if (!KV || !yV) return;
          const IV = function(VV, GV) {
            const FV = VV.getAttribute(function(VV) {
              const GV = hk(VV);
              return GV.endsWith("-name") ? `${GV.slice(0,-5)}-timeout` : `${GV}-timeout`
            }(GV));
            return null === FV ? void 0 : Number(FV)
          }(KV, lV);
          kV.startUserAction(yV, {}, {
            triggerName: VV.type,
            initialActivityTimeout: IV
          })
        },
        processUserActionStarted: function(VV, FV) {
          const kV = VV,
            iV = Qk(FV, fV, GV);
          new ei(kV, lV.debug, iV).attach()
        }
      }
    }
    const Yi = "user_action_start",
      wi = {
        Normal: "normal",
        Critical: "critical"
      };
    var oi = class {
        constructor() {
          this.buffer = []
        }
        addItem(VV) {
          this.buffer.push(VV)
        }
        flushBuffer(VV) {
          if (aV(VV))
            for (const GV of this.buffer) VV(GV);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Oi = class extends YF {
        constructor(VV) {
          let {
            name: GV,
            parentId: FV,
            trigger: kV,
            transports: iV,
            attributes: lV,
            trackUserActionsExcludeItem: fV,
            importance: KV = wi.Normal,
            pushEvent: yV
          } = VV;
          super(), this.name = GV, this.attributes = lV, this.id = gG(), this.trigger = kV, this.parentId = null !== FV && void 0 !== FV ? FV : this.id, this.trackUserActionsExcludeItem = fV, this.importance = KV, this._pushEvent = yV, this._itemBuffer = new oi, this._transports = iV, this._state = 0, this._start()
        }
        addItem(VV) {
          return 0 === this._state && (this._itemBuffer.addItem(VV), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = MG(), this._startTimeMono = LG())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((VV => {
            this._transports.execute(VV)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const VV = MG(),
            GV = LG() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((VV => {
            if (function(VV, GV) {
                return (null === GV || void 0 === GV ? void 0 : GV(VV)) || "measurement" === VV.type && "web-vitals" === VV.payload.type
              }(VV, this.trackUserActionsExcludeItem)) return void this._transports.execute(VV);
            const GV = hG(hG({}, VV), {}, {
              payload: hG(hG({}, VV.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(GV)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", hG({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: VV.toString(),
            userActionDuration: GV.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, EG(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: VV => (VV.action = {
              id: this.id,
              name: this.name
            }, VV)
          })
        }
        getState() {
          return this._state
        }
      };
    const ti = new YF;

    function qi(VV, GV) {
      return !!VV && (0 === (null === VV || void 0 === VV ? void 0 : VV.getState()) && (VV.addItem(GV), !0))
    }
    var Ai = class extends GF {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = FF
        }
        initialize() {
          const {
            processUserEvent: VV,
            processUserActionStarted: GV
          } = gi(RV, (VV => this.logWarn(VV)));
          this._processUserEvent = VV, this._processKeydown = GV => {
            [" ", "Enter"].includes(GV.key) && VV(GV)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = ti.subscribe((VV => {
            let {
              type: FV,
              userAction: kV,
              initialActivityTimeout: iV
            } = VV;
            "user_action_start" === FV && GV(kV, iV)
          }))
        }
        destroy() {
          var VV;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (VV = this._userActionSub) || void 0 === VV || VV.unsubscribe()
        }
      },
      Ti = class extends GF {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = FF, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(VV) {
          const GV = {
            blockedURI: VV.blockedURI,
            columnNumber: VV.columnNumber,
            disposition: VV.disposition,
            documentURI: VV.documentURI,
            effectiveDirective: VV.effectiveDirective,
            lineNumber: VV.lineNumber,
            originalPolicy: VV.originalPolicy,
            referrer: VV.referrer,
            sample: VV.sample,
            sourceFile: VV.sourceFile,
            statusCode: VV.statusCode,
            violatedDirective: VV.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", EG(GV))
        }
      };
    var ci = class extends YF {
      constructor(VV, GV) {
        var FV, kV, iV, lV;
        super(), this._tracking = !1, this.eventsObservable = VV, this._options = {
          inactivityMs: null !== (FV = null === GV || void 0 === GV ? void 0 : GV.inactivityMs) && void 0 !== FV ? FV : 100,
          drainTimeoutMs: null !== (kV = null === GV || void 0 === GV ? void 0 : GV.drainTimeoutMs) && void 0 !== kV ? kV : 1e4,
          isOperationStart: null !== (iV = null === GV || void 0 === GV ? void 0 : GV.isOperationStart) && void 0 !== iV ? iV : () => {},
          isOperationEnd: null !== (lV = null === GV || void 0 === GV ? void 0 : GV.isOperationEnd) && void 0 !== lV ? lV : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((VV => {
          var GV;
          this._lastEventTime = LG(), null === (GV = this._currentEvents) || void 0 === GV || GV.push(VV);
          const FV = this._options.isOperationStart(VV);
          var kV;
          FV && (null === (kV = this._activeOperations) || void 0 === kV || kV.set(FV, !0));
          const iV = this._options.isOperationEnd(VV);
          var lV;
          iV && (null === (lV = this._activeOperations) || void 0 === lV || lV.delete(iV));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = LG(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let VV;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), VV = this.hasActiveOperations() ? LG() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: VV
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = ai(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = ai(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(VV) {
        VV && clearTimeout(VV)
      }
    };

    function ai(VV, GV, FV) {
      return VV && clearTimeout(VV), VV = setTimeout((() => {
        GV()
      }), FV)
    }
    let Bi;
    const mi = new Set,
      Di = new Map;
    let Ci, Ui, Ji, Ei, ui, ri, Zi, Wi, vi = !1;
    var Si = class extends GF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = FF
      }
      initialize() {
        const VV = Mi(),
          GV = ii(),
          FV = function() {
            function VV(VV, GV) {
              const FV = null !== GV && void 0 !== GV ? GV : location.href;
              FV !== Ui && (Ci.notify({
                type: "url-change",
                from: Ui,
                to: FV,
                trigger: VV
              }), Ui = FV)
            }
            if (Ci || (Ci = new YF, Ui = location.href), !vi)
              if ("navigation" in window && "NavigateEvent" in window) {
                Zi = GV => {
                  try {
                    const FV = null === GV || void 0 === GV ? void 0 : GV.destination;
                    (null === FV || void 0 === FV ? void 0 : FV.sameDocument) && "string" === typeof FV.url && VV("navigate", FV.url)
                  } catch (FV) {}
                }, window.navigation.addEventListener("navigate", Zi);
                const GV = window.NavigateEvent;
                GV && GV.prototype && "function" === typeof GV.prototype.intercept && (Wi || (Wi = GV.prototype.intercept), GV.prototype.intercept = function(GV) {
                  try {
                    const GV = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      FV = null === this || void 0 === this ? void 0 : this.destination;
                    GV && FV && !1 === FV.sameDocument && "string" === typeof FV.url && VV("navigate-intercept", FV.url)
                  } catch (FV) {}
                  return Wi.call(this, GV)
                }), vi = !0
              } else Ji || (Ji = window.history.pushState), window.history.pushState = function() {
                for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
                const iV = Ji.apply(window.history, FV);
                return VV("pushState"), iV
              }, Ei || (Ei = window.history.replaceState), window.history.replaceState = function() {
                for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
                const iV = Ei.apply(window.history, FV);
                return VV("replaceState"), iV
              }, ui = () => VV("popstate"), ri = () => VV("hashchange"), window.addEventListener("popstate", ui), window.addEventListener("hashchange", ri), vi = !0;
            return Ci
          }(),
          kV = (iV = ["pointerdown", "keydown"], Bi || (Bi = new YF), iV.forEach((VV => {
            if (!mi.has(VV)) {
              const GV = () => {
                Bi.notify({
                  type: "interaction",
                  name: VV
                })
              };
              window.addEventListener(VV, GV), mi.add(VV), Di.set(VV, GV)
            }
          })), Bi);
        var iV;
        const lV = new ci((new YF).merge(VV, GV, FV), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: VV => function(VV) {
            return VV.type === eF
          }(VV) ? VV.request.requestId : void 0,
          isOperationEnd: VV => function(VV) {
            return VV.type === gF
          }(VV) ? VV.request.requestId : void 0
        });
        lV.filter((VV => "tracking-ended" === VV.message)).subscribe((VV => {
          var GV, FV;
          if ((null === (GV = VV.events) || void 0 === GV ? void 0 : GV.some((VV => "url-change" === VV.type))) && (null === (FV = VV.events) || void 0 === FV ? void 0 : FV.some((VV => "dom-mutation" === VV.type)))) {
            var kV;
            const GV = null === (kV = VV.events) || void 0 === kV ? void 0 : kV.find((VV => "url-change" === VV.type));
            RV.api.pushEvent("faro.navigation", {
              fromUrl: null === GV || void 0 === GV ? void 0 : GV.from,
              toUrl: null === GV || void 0 === GV ? void 0 : GV.to,
              sameDocument: String(!0),
              duration: VV.duration
            })
          }
        })), kV.subscribe((() => {
          lV.startTracking()
        }))
      }
    };

    function Pi() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const GV = [new Ai, new UF, new Uk, new kF, new EF, new Si];
      return !1 !== VV.enablePerformanceInstrumentation && GV.unshift(new sk), !1 !== VV.enableContentSecurityPolicyInstrumentation && GV.push(new Ti), !1 !== VV.captureConsole && GV.push(new DF), GV
    }
    var Hi = FV(10474);
    let ni, xi;

    function si() {
      const VV = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ni === VV && xi || (xi = new Hi.UAParser(VV).getResult(), ni = VV), xi
    }
    const Ni = () => {
        const {
          browser: VV,
          os: GV,
          ua: FV
        } = si(), {
          name: kV,
          version: iV
        } = VV, {
          name: lV,
          version: fV
        } = GV, KV = navigator.language, yV = FV.includes("Mobi"), IV = function() {
          if (!kV || !iV) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== kV && void 0 !== kV ? kV : JF,
            version: null !== iV && void 0 !== iV ? iV : JF,
            os: `${null!==lV&&void 0!==lV?lV:JF} ${null!==fV&&void 0!==fV?fV:JF}`,
            userAgent: null !== FV && void 0 !== FV ? FV : JF,
            language: null !== KV && void 0 !== KV ? KV : JF,
            mobile: yV,
            brands: null !== IV && void 0 !== IV ? IV : JF,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      zi = () => {
        const {
          name: VV,
          version: GV
        } = si().os;
        if (!VV && !GV) return {};
        const FV = {};
        return VV && (FV.name = VV), GV && (FV.version = GV), {
          os: FV
        }
      };

    function bi(VV) {
      var GV, FV, kV;
      return {
        id: null !== (GV = null === (FV = RV.config) || void 0 === FV || null === (FV = FV.sessionTracking) || void 0 === FV || null === (kV = FV.generateSessionId) || void 0 === kV ? void 0 : kV.call(FV)) && void 0 !== GV ? GV : gG(),
        attributes: VV
      }
    }
    const Qi = () => ({
      sdk: {
        name: "faro-web",
        version: FF
      }
    });
    var Vl = class extends VF {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Gl = function(VV) {
      return VV.EXCEPTION = "exception", VV.LOG = "log", VV.MEASUREMENT = "measurement", VV.TRACE = "trace", VV.EVENT = "event", VV
    }({});
    const Fl = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function kl(VV, GV) {
      var FV, kV;
      if (void 0 === GV) return VV;
      if (void 0 === VV) return {
        resourceSpans: GV
      };
      const iV = null === (FV = VV.resourceSpans) || void 0 === FV ? void 0 : FV[0];
      if (void 0 === iV) return VV;
      const lV = (null === iV || void 0 === iV ? void 0 : iV.scopeSpans) || [],
        fV = (null === GV || void 0 === GV || null === (kV = GV[0]) || void 0 === kV ? void 0 : kV.scopeSpans) || [];
      return hG(hG({}, VV), {}, {
        resourceSpans: [hG(hG({}, iV), {}, {
          scopeSpans: [...lV, ...fV]
        })]
      })
    }

    function il(VV) {
      let GV = {
        meta: {}
      };
      return void 0 !== VV[0] && (GV.meta = VV[0].meta), VV.forEach((VV => {
        switch (VV.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const FV = Fl[VV.type],
              kV = GV[FV];
            GV = hG(hG({}, GV), {}, {
              [FV]: void 0 === kV ? [VV.payload] : [...kV, VV.payload]
            });
            break
          }
          case "trace":
            GV = hG(hG({}, GV), {}, {
              traces: kl(GV.traces, VV.payload.resourceSpans)
            })
        }
      })), GV
    }
    var ll = class extends Vl {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = VV, this.name = "@grafana/faro-web-sdk:transport-console", this.version = FF
      }
      send(VV) {
        var GV;
        return this.unpatchedConsole[null !== (GV = this.options.level) && void 0 !== GV ? GV : wF.DEBUG]("New event", il([VV]))
      }
    };
    const fl = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Kl = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      yl = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Il = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      dl = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Xl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Ml(VV) {
      let {
        weekday: GV,
        day: FV,
        month: kV,
        year: iV,
        hour: lV,
        minute: fV,
        second: KV
      } = VV;
      if (iV < 1900 || FV < 1 || lV > 23 || fV > 59 || KV > 60) return;
      const yV = 60 === KV,
        IV = new Date(0);
      return IV.setUTCFullYear(iV, kV, FV), IV.setUTCHours(lV, fV, yV ? 59 : KV, 0), IV.getUTCDay() === GV && IV.getUTCDate() === FV && IV.getUTCMonth() === kV && IV.getUTCFullYear() === iV && IV.getUTCHours() === lV && IV.getUTCMinutes() === fV && IV.getUTCSeconds() === (yV ? 59 : KV) ? IV.getTime() + (yV ? 1e3 : 0) : void 0
    }
    var Ll = class {
      constructor(VV) {
        this.options = VV, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var VV = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const GV = this.sequence++;
        let FV = !1;
        return {
          deliver: function() {
            var FV = nk((function*(FV) {
              const kV = VV.options.getNow();
              let iV, lV = 0;
              for (;;) {
                var fV, KV, yV;
                const IV = VV.options.retry.maxAttempts - lV,
                  dV = yield VV.runAttempt((() => FV(IV, VV.unloading)), lV > 0);
                if (lV += dV.attemptsMade, "success" === dV.kind) return {
                  kind: "success",
                  attempts: lV,
                  elapsedTimeMs: VV.options.getNow() - kV
                };
                if (iV = dV.failure, "terminal" === dV.kind || VV.unloading) return {
                  kind: "terminal",
                  attempts: lV,
                  elapsedTimeMs: VV.options.getNow() - kV,
                  failure: iV
                };
                if (lV >= VV.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: lV,
                  elapsedTimeMs: VV.options.getNow() - kV,
                  failure: iV,
                  reason: "retries-exhausted"
                };
                if (null != dV.retryAfterMs && dV.retryAfterMs > VV.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: lV,
                  elapsedTimeMs: VV.options.getNow() - kV,
                  failure: iV,
                  reason: "retry-after-too-long"
                };
                const XV = Math.min(null !== (fV = dV.retryAfterMs) && void 0 !== fV ? fV : VV.options.retry.initialBackoffMs * Math.pow(VV.options.retry.backoffMultiplier, lV - 1), VV.options.retry.maxBackoffMs);
                if (null === (KV = (yV = VV.options).onRetry) || void 0 === KV || KV.call(yV, XV, lV + 1), yield VV.waitForTurn(GV, XV)) {
                  const GV = VV.options.retry.maxAttempts - lV,
                    iV = yield VV.runAttempt((() => FV(GV, !0)));
                  return lV += iV.attemptsMade, {
                    kind: "success" === iV.kind ? "success" : "terminal",
                    attempts: lV,
                    elapsedTimeMs: VV.options.getNow() - kV,
                    failure: "success" === iV.kind ? void 0 : iV.failure
                  }
                }
              }
            }));
            return function(VV) {
              return FV.apply(this, arguments)
            }
          }(),
          release: () => {
            FV || (FV = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const VV = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const GV of VV) GV.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((FV, kV) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const GV = () => {
                this.inProgress--, this.runNextAttempt()
              };
              VV().then((VV => {
                GV(), FV(VV)
              }), (VV => {
                GV(), kV(VV)
              }))
            },
            isRedelivery: GV
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const VV = this.options.getNow(),
            GV = this.attemptQueue.findIndex((GV => {
              let {
                isRedelivery: FV
              } = GV;
              return this.unloading || !FV || VV >= this.nextSendAt
            }));
          if (GV < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - VV)));
          const [FV] = this.attemptQueue.splice(GV, 1);
          FV.isRedelivery && !this.unloading && (this.nextSendAt = VV + 1), FV.run()
        }
      }
      waitForTurn(VV, GV) {
        const FV = Math.min(GV * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((GV => {
          this.waiting.push({
            sequence: VV,
            readyAt: this.options.getNow() + FV,
            resolve: GV
          }), this.waiting.sort(((VV, GV) => VV.readyAt === GV.readyAt ? VV.sequence - GV.sequence : VV.readyAt - GV.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const VV = this.waiting[0],
          GV = VV.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const GV = this.waiting.indexOf(VV);
          GV >= 0 && this.waiting.splice(GV, 1), VV.resolve(!1), this.scheduleNext()
        }), Math.max(0, GV - this.options.getNow()))
      }
    };

    function jl(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if ({}.hasOwnProperty.call(VV, kV)) {
            if (GV.includes(kV)) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.includes(FV) || {}.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function Rl(VV) {
      const {
        size: GV,
        concurrency: FV
      } = VV, kV = [];
      let iV = 0;
      const lV = () => {
        if (iV < FV && kV.length) {
          const {
            producer: VV,
            resolve: GV,
            reject: FV
          } = kV.shift();
          iV++, VV().then((VV => {
            iV--, lV(), GV(VV)
          }), (VV => {
            iV--, lV(), FV(VV)
          }))
        }
      };
      return {
        add: VV => {
          if (kV.length + iV >= GV) throw new Error("Task buffer full");
          return new Promise(((GV, FV) => {
            kV.push({
              producer: VV,
              resolve: GV,
              reject: FV
            }), lV()
          }))
        }
      }
    }
    const el = ["headers"],
      gl = ["keepalive", "signal"],
      Yl = new Set([408, 425, 429, 500, 502, 503, 504]),
      wl = new Set([429, 503]);
    let ol = 0,
      Ol = 0;
    var tl = class extends Error {};
    var ql = class extends Vl {
      constructor(VV) {
        var GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV;
        super(), this.options = VV, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = FF, this.pendingCustomSends = 0, this.getNow = null !== (GV = VV.getNow) && void 0 !== GV ? GV : Date.now, this.requestTimeoutMs = null !== (FV = VV.requestTimeoutMs) && void 0 !== FV ? FV : 1e4, this.compressionEnabled = null !== (kV = VV.requestCompression) && void 0 !== kV && kV && "undefined" !== typeof CompressionStream, VV.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Ll({
          bufferSize: null !== (iV = VV.bufferSize) && void 0 !== iV ? iV : 30,
          concurrency: null !== (lV = VV.concurrency) && void 0 !== lV ? lV : 5,
          retry: {
            maxAttempts: null !== (fV = null === (KV = VV.retry) || void 0 === KV ? void 0 : KV.maxAttempts) && void 0 !== fV ? fV : 3,
            initialBackoffMs: null !== (yV = null !== (IV = null === (dV = VV.retry) || void 0 === dV ? void 0 : dV.initialBackoffMs) && void 0 !== IV ? IV : VV.defaultRateLimitBackoffMs) && void 0 !== yV ? yV : 1e3,
            maxBackoffMs: null !== (XV = null === (MV = VV.retry) || void 0 === MV ? void 0 : MV.maxBackoffMs) && void 0 !== XV ? XV : 3e4,
            backoffMultiplier: null !== (LV = null === (jV = VV.retry) || void 0 === jV ? void 0 : jV.backoffMultiplier) && void 0 !== LV ? LV : 2
          },
          getNow: this.getNow,
          getRandom: null !== (RV = VV.getRandom) && void 0 !== RV ? RV : Math.random,
          onRetry: (VV, GV) => {
            this.logDebug(`Retrying failed request after ${VV}ms. Attempt ${GV}.`)
          }
        }), this.customPromiseBuffer = Rl({
          size: null !== (eV = VV.bufferSize) && void 0 !== eV ? eV : 30,
          concurrency: null !== (gV = VV.concurrency) && void 0 !== gV ? gV : 5
        }), this.defaultPromiseBuffer = {
          add: VV => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(VV);
            const GV = this.deliveryQueue.reserve();
            if (!GV) throw new Error("Task buffer full");
            return this.runBufferedTask(GV, VV)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (VV => {
          VV.persisted && this.deliveryQueue.resume()
        })))
      }
      send(VV) {
        var GV = this;
        return nk((function*() {
          const FV = GV.promiseBuffer;
          if (FV !== GV.defaultPromiseBuffer || FV.add !== GV.defaultBufferAdd) {
            GV.pendingCustomSends++;
            try {
              yield FV.add((() => GV.deliver(VV)))
            } catch (kV) {
              GV.logError("Permanent delivery failure", {
                error: kV,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              GV.pendingCustomSends--
            }
          } else yield GV.deliver(VV)
        }))()
      }
      runBufferedTask(VV, GV) {
        return nk((function*() {
          let FV;
          try {
            return yield VV.deliver(nk((function*() {
              return FV = yield GV(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), FV
          } finally {
            VV.release()
          }
        }))()
      }
      deliver(VV) {
        var GV = this;
        return nk((function*() {
          const FV = GV.deliveryQueue.reserve();
          if (FV) try {
            const kV = yield GV.prepareRequest(VV), iV = yield FV.deliver(((VV, FV) => GV.performAttempt(kV, VV, FV)));
            "terminal" === iV.kind && GV.logError("retries-exhausted" === iV.reason ? "Delivery retries exhausted" : "Permanent delivery failure", dG(dG({}, iV.failure), {}, {
              reason: iV.reason,
              attempts: iV.attempts,
              elapsedTimeMs: iV.elapsedTimeMs
            }))
          } catch (kV) {
            GV.logError("Permanent delivery failure", {
              error: kV,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            FV.release()
          } else GV.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var VV;
        return [this.options.url].concat(null !== (VV = this.config.ignoreUrls) && void 0 !== VV ? VV : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(VV) {
        var GV = this;
        return nk((function*() {
          var FV, kV;
          const iV = il(VV),
            lV = null === (FV = iV.meta.session) || void 0 === FV ? void 0 : FV.id,
            fV = JSON.stringify(iV),
            KV = null !== (kV = GV.options.requestOptions) && void 0 !== kV ? kV : {},
            {
              headers: yV = {}
            } = KV,
            IV = jl(KV, el),
            {
              keepalive: dV,
              signal: XV
            } = IV,
            MV = jl(IV, gl),
            LV = {};
          for (const [VV, GV] of Object.entries(yV)) LV[VV] = "function" === typeof GV ? yield GV(): GV;
          let jV = fV,
            RV = function(VV) {
              return "undefined" === typeof TextEncoder ? VV.length : (new TextEncoder).encode(VV).byteLength
            }(fV);
          const eV = {};
          return GV.compressionEnabled && (jV = yield GV.compress(fV), RV = jV.size, eV["Content-Encoding"] = "gzip"), {
            bodySize: RV,
            sessionId: lV,
            requestInit: dG({
              method: "POST",
              headers: dG(dG(dG(dG(dG({
                "Content-Type": "application/json"
              }, eV), LV), GV.options.apiKey ? {
                "x-api-key": GV.options.apiKey
              } : {}), lV ? {
                "x-faro-session-id": lV
              } : {}), {}, {
                "Idempotency-Key": gG(20)
              }),
              body: jV
            }, MV)
          }
        }))()
      }
      performAttempt(VV, GV, FV) {
        var kV = this;
        return nk((function*() {
          var iV;
          const lV = null === (iV = kV.options.requestOptions) || void 0 === iV ? void 0 : iV.signal;
          if (null === lV || void 0 === lV ? void 0 : lV.aborted) return {
            kind: "terminal",
            failure: {
              error: lV.reason
            },
            attemptsMade: 0
          };
          let fV = 0;
          try {
            var KV;
            const iV = yield kV.fetchWithKeepaliveFallback(VV.requestInit, VV.bodySize, !!FV || (null === (KV = kV.options.requestOptions) || void 0 === KV ? void 0 : KV.keepalive), GV, (() => fV++));
            if (kV.handleResponse(iV, VV.sessionId), iV.status >= 200 && iV.status < 300) return {
              kind: "success",
              attemptsMade: fV
            };
            const lV = {
              status: iV.status
            };
            return !Yl.has(iV.status) || FV ? {
              kind: "terminal",
              failure: lV,
              attemptsMade: fV
            } : {
              kind: "retry",
              failure: lV,
              attemptsMade: fV,
              retryAfterMs: wl.has(iV.status) ? kV.getRetryAfterDelayMs(iV) : void 0
            }
          } catch (yV) {
            const VV = {
              error: yV
            };
            return (null === lV || void 0 === lV ? void 0 : lV.aborted) || !kV.isFetchNetworkError(yV) || FV ? {
              kind: "terminal",
              failure: VV,
              attemptsMade: fV
            } : {
              kind: "retry",
              failure: VV,
              attemptsMade: fV
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(VV, GV, FV, kV, iV) {
        var lV = this;
        return nk((function*() {
          const fV = lV.getNow(),
            KV = lV.reserveKeepalive(GV, FV);
          try {
            return yield lV.fetchWithTimeout(dG(dG({}, VV), {}, {
              keepalive: KV.keepalive
            }), lV.requestTimeoutMs, iV)
          } catch (IV) {
            var yV;
            if (KV.keepalive && kV > 1 && lV.isFetchNetworkError(IV) && !(IV instanceof tl) && !(null === (yV = lV.options.requestOptions) || void 0 === yV || null === (yV = yV.signal) || void 0 === yV ? void 0 : yV.aborted)) {
              lV.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const GV = lV.requestTimeoutMs - (lV.getNow() - fV);
              return lV.fetchWithTimeout(dG(dG({}, VV), {}, {
                keepalive: !1
              }), GV, iV)
            }
            throw IV
          } finally {
            KV.release()
          }
        }))()
      }
      fetchWithTimeout(VV, GV, FV) {
        var kV = this;
        return nk((function*() {
          var iV;
          const lV = null === (iV = kV.options.requestOptions) || void 0 === iV ? void 0 : iV.signal;
          if (kV.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return FV(), fetch(kV.options.url, dG(dG({}, VV), {}, {
            signal: lV
          }));
          if (GV <= 0) throw new tl("Request timed out");
          const fV = new AbortController,
            KV = () => fV.abort(null === lV || void 0 === lV ? void 0 : lV.reason);
          null === lV || void 0 === lV || lV.addEventListener("abort", KV, {
            once: !0
          });
          let yV = !1;
          const IV = setTimeout((() => {
            yV = !0, fV.abort()
          }), GV);
          try {
            return FV(), yield fetch(kV.options.url, dG(dG({}, VV), {}, {
              signal: fV.signal
            }))
          } catch (dV) {
            if (yV && !(null === lV || void 0 === lV ? void 0 : lV.aborted)) throw new tl("Request timed out");
            throw dV
          } finally {
            clearTimeout(IV), null === lV || void 0 === lV || lV.removeEventListener("abort", KV)
          }
        }))()
      }
      getRetryAfterDelayMs(VV) {
        const GV = VV.headers.get("Retry-After");
        if (!GV) return;
        if (/^\d+$/.test(GV)) {
          const VV = 1e3 * Number(GV);
          return Number.isFinite(VV) ? VV : Number.POSITIVE_INFINITY
        }
        const FV = this.getNow(),
          kV = function(VV, GV) {
            const FV = fl.exec(VV);
            if (FV) {
              const [, VV, GV, kV, iV, lV, fV, KV] = FV;
              return Ml({
                weekday: Il.indexOf(VV),
                day: Number(GV),
                month: Xl.indexOf(kV),
                year: Number(iV),
                hour: Number(lV),
                minute: Number(fV),
                second: Number(KV)
              })
            }
            const kV = Kl.exec(VV);
            if (kV) {
              const [, VV, FV, fV, KV, yV, IV, dV] = kV, XV = new Date(GV);
              if (Number.isNaN(XV.getTime())) return;
              const MV = XV.getUTCFullYear();
              let LV = 100 * Math.floor(MV / 100) + Number(KV);
              LV < MV && (LV += 100);
              const jV = Xl.indexOf(fV),
                RV = {
                  month: jV,
                  day: Number(FV),
                  hour: Number(yV),
                  minute: Number(IV),
                  second: Number(dV),
                  millisecond: 0
                },
                eV = {
                  month: XV.getUTCMonth(),
                  day: XV.getUTCDate(),
                  hour: XV.getUTCHours(),
                  minute: XV.getUTCMinutes(),
                  second: XV.getUTCSeconds(),
                  millisecond: XV.getUTCMilliseconds()
                };
              return (LV > MV + 50 || LV === MV + 50 && (lV = eV, ((iV = RV).month - lV.month || iV.day - lV.day || iV.hour - lV.hour || iV.minute - lV.minute || iV.second - lV.second || iV.millisecond - lV.millisecond) > 0)) && (LV -= 100), Ml({
                weekday: dl.indexOf(VV),
                day: Number(FV),
                month: jV,
                year: LV,
                hour: Number(yV),
                minute: Number(IV),
                second: Number(dV)
              })
            }
            var iV, lV;
            const fV = yl.exec(VV);
            if (!fV) return;
            const [, KV, yV, IV, dV, XV, MV, LV, jV] = fV;
            return Ml({
              weekday: Il.indexOf(KV),
              day: Number(null !== IV && void 0 !== IV ? IV : dV),
              month: Xl.indexOf(yV),
              year: Number(jV),
              hour: Number(XV),
              minute: Number(MV),
              second: Number(LV)
            })
          }(GV, FV);
        return null == kV ? void 0 : Math.max(0, kV - FV)
      }
      reserveKeepalive(VV, GV) {
        if (!1 === GV || VV > 6e4 || ol + VV > 6e4 || Ol >= 9) return {
          keepalive: !1,
          release: PG
        };
        ol += VV, Ol++;
        let FV = !1;
        return {
          keepalive: !0,
          release: () => {
            FV || (FV = !0, ol -= VV, Ol--)
          }
        }
      }
      handleResponse(VV, GV) {
        202 === VV.status && "invalid" === VV.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), GV), VV.text().catch(PG)
      }
      isFetchNetworkError(VV) {
        return VV instanceof TypeError || VV instanceof tl || VV instanceof DOMException && "AbortError" === VV.name
      }
      compress(VV) {
        return nk((function*() {
          const GV = [],
            FV = new ReadableStream({
              start(GV) {
                GV.enqueue((new TextEncoder).encode(VV)), GV.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: VV,
              value: kV
            } = yield FV.read();
            if (VV) return new Blob(GV);
            GV.push(kV)
          }
        }))()
      }
      extendFaroSession(VV, GV, FV) {
        var kV, iV;
        const lV = VV.sessionTracking;
        if (!(null === lV || void 0 === lV ? void 0 : lV.enabled)) return void GV("Session expired.");
        const {
          fetchUserSession: fV,
          storeUserSession: KV
        } = SG(lV), yV = null === (kV = this.metas.value.session) || void 0 === kV ? void 0 : kV.id, IV = null === (iV = fV()) || void 0 === iV ? void 0 : iV.sessionId;
        FV && FV === yV && FV === IV ? (BG({
          fetchUserSession: fV,
          storeUserSession: KV
        })({
          forceSessionExtend: !0
        }), GV("Session expired; created new session.")) : GV("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Al = () => {
      const VV = window.k6;
      return {
        k6: dG({
          isK6Browser: !0
        }, (null === VV || void 0 === VV ? void 0 : VV.testRunId) && {
          testRunId: null === VV || void 0 === VV ? void 0 : VV.testRunId
        })
      }
    };
    let Tl, cl;

    function pl() {
      let {
        generatePageId: VV,
        initialPageMeta: GV
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const FV = location.href;
        return aV(VV) && Tl !== FV && (Tl = FV, cl = VV(location)), {
          page: dG(dG({
            url: FV
          }, cl ? {
            id: cl
          } : {}), GV)
        }
      }
    }

    function al() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QG,
        GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FV = nG;
      return GV > 0 && (FV.error = GV >= 1 ? function() {
        for (var GV = arguments.length, kV = new Array(GV), iV = 0; iV < GV; iV++) kV[iV] = arguments[iV];
        VV.error(`${FV.prefix}\n`, ...kV)
      } : PG, FV.warn = GV >= 2 ? function() {
        for (var GV = arguments.length, kV = new Array(GV), iV = 0; iV < GV; iV++) kV[iV] = arguments[iV];
        VV.warn(`${FV.prefix}\n`, ...kV)
      } : PG, FV.info = GV >= 3 ? function() {
        for (var GV = arguments.length, kV = new Array(GV), iV = 0; iV < GV; iV++) kV[iV] = arguments[iV];
        VV.info(`${FV.prefix}\n`, ...kV)
      } : PG, FV.debug = GV >= 4 ? function() {
        for (var GV = arguments.length, kV = new Array(GV), iV = 0; iV < GV; iV++) kV[iV] = arguments[iV];
        VV.debug(`${FV.prefix}\n`, ...kV)
      } : PG), FV
    }
    const Bl = "faro",
      ml = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Dl = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Cl(VV) {
      var GV, FV, iV, lV, fV, KV;
      const yV = [],
        dV = al(VV.unpatchedConsole, VV.internalLoggerLevel);
      VV.transports ? ((VV.url || VV.apiKey) && dV.error('if "transports" is defined, "url" and "apiKey" should not be defined'), yV.push(...VV.transports)) : VV.url ? yV.push(new ql({
        url: VV.url,
        apiKey: VV.apiKey,
        requestCompression: VV.requestCompression
      })) : dV.error('either "url" or "transports" must be defined');
      const {
        dedupe: XV = !0,
        eventDomain: MV = kV,
        globalObjectKey: LV = Bl,
        instrumentations: jV = Pi(),
        internalLoggerLevel: RV = xG,
        isolate: eV = !1,
        logArgsSerializer: gV = mF,
        metas: YV = Jl(VV),
        paused: wV = !1,
        preventGlobalExposure: oV = !1,
        unpatchedConsole: OV = QG,
        url: tV,
        experimental: qV
      } = VV, AV = jl(VV, Dl), TV = null !== (GV = null === qV || void 0 === qV ? void 0 : qV.trackNavigation) && void 0 !== GV && GV, cV = {
        dataAttributeName: hk(null !== (FV = null === (iV = VV.userActionsInstrumentation) || void 0 === iV ? void 0 : iV.dataAttributeName) && void 0 !== FV ? FV : Nk),
        excludeItem: null === (lV = VV.userActionsInstrumentation) || void 0 === lV ? void 0 : lV.excludeItem,
        initialActivityTimeout: Qk(null === (fV = VV.userActionsInstrumentation) || void 0 === fV ? void 0 : fV.initialActivityTimeout, 100, (VV => dV.warn(VV)))
      };
      return dG(dG({}, AV), {}, {
        batching: dG(dG({}, ml), VV.batching),
        dedupe: XV,
        globalObjectKey: LV,
        instrumentations: Ul(jV, VV),
        internalLoggerLevel: RV,
        isolate: eV,
        logArgsSerializer: gV,
        metas: YV,
        parseStacktrace: RF,
        paused: wV,
        preventGlobalExposure: oV,
        transports: yV,
        unpatchedConsole: OV,
        eventDomain: MV,
        ignoreUrls: [...null !== (KV = VV.ignoreUrls) && void 0 !== KV ? KV : [], ...tV ? [tV] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: dG(dG(dG({}, IV), VV.sessionTracking), El({
          trackGeolocation: VV.trackGeolocation,
          sessionTracking: VV.sessionTracking
        })),
        userActionsInstrumentation: cV,
        experimental: {
          trackNavigation: TV
        }
      })
    }

    function Ul(VV, GV) {
      let {
        experimental: FV
      } = GV;
      var kV;
      const iV = null !== (kV = null === FV || void 0 === FV ? void 0 : FV.trackNavigation) && void 0 !== kV && kV;
      return VV.filter((VV => !("@grafana/faro-web-sdk:instrumentation-navigation" === VV.name && !iV)))
    }

    function Jl(VV) {
      var GV, FV, kV;
      const {
        page: iV,
        generatePageId: lV
      } = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.pageTracking) && void 0 !== GV ? GV : {}, fV = [Ni, zi, pl({
        generatePageId: lV,
        initialPageMeta: iV
      }), ...null !== (FV = VV.metas) && void 0 !== FV ? FV : [], Qi];
      return pV(null === (kV = window) || void 0 === kV ? void 0 : kV.k6) ? [...fV, Al] : fV
    }

    function El(VV) {
      let {
        trackGeolocation: GV,
        sessionTracking: FV
      } = VV;
      var kV;
      const iV = {};
      return TV(GV) && (iV.geoLocationTrackingEnabled = GV), xV(iV) ? {} : {
        session: dG(dG({}, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.session) && void 0 !== kV ? kV : {}), {}, {
          overrides: iV
        })
      }
    }
    const ul = new WeakSet;

    function rl(VV) {
      return ul.add(VV), VV
    }

    function Zl(VV, GV) {
      if (VV.capture) return rl(VV.capture(GV));
      const FV = rl(VV.value);
      return null === GV || void 0 === GV || GV(), FV
    }

    function Wl(VV) {
      const GV = `__faroBundleId_${VV}`,
        FV = null === dV || void 0 === dV ? void 0 : dV[GV];
      if ("string" === typeof FV && "" !== FV) return FV;
      const kV = "undefined" !== typeof window ? window[GV] : void 0;
      return "string" === typeof kV && "" !== kV ? kV : void 0
    }

    function vl(VV) {
      var GV, FV;
      const kV = VV.config.app.name,
        iV = kV ? function(VV) {
          return null === dV || void 0 === dV ? void 0 : dV[`__faroGitHash_${VV}`]
        }(kV) : void 0,
        lV = {
          sdk: {
            version: FF,
            name: "faro"
          },
          app: hG({
            bundleId: kV && Wl(kV)
          }, void 0 !== iV ? {
            gitHash: iV
          } : {})
        },
        fV = null === (GV = VV.config.sessionTracking) || void 0 === GV ? void 0 : GV.session;
      fV && VV.api.setSession(fV), VV.config.app && (lV.app = hG(hG({}, VV.config.app), lV.app)), VV.config.user && (lV.user = VV.config.user), VV.config.view && (lV.view = VV.config.view), VV.metas.add(lV, ...null !== (FV = VV.config.metas) && void 0 !== FV ? FV : [])
    }
    var Sl = class {
      constructor(VV, GV) {
        var FV, kV;
        this.signalBuffer = [], this.itemLimit = null !== (FV = null === GV || void 0 === GV ? void 0 : GV.itemLimit) && void 0 !== FV ? FV : 50, this.sendTimeout = null !== (kV = null === GV || void 0 === GV ? void 0 : GV.sendTimeout) && void 0 !== kV ? kV : 250, this.paused = (null === GV || void 0 === GV ? void 0 : GV.paused) || !1, this.sendFn = VV, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(VV) {
        this.paused || (this.signalBuffer.push(VV), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(VV) {
        const GV = new Map;
        return VV.forEach((VV => {
          const FV = JSON.stringify(VV.meta);
          let kV = GV.get(FV);
          kV = void 0 === kV ? [VV] : [...kV, VV], GV.set(FV, kV)
        })), Array.from(GV.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const VV = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(VV).forEach(this.sendFn)
        } catch (GV) {
          throw this.signalBuffer = [...VV, ...this.signalBuffer], this.trimBufferToLimit(), GV
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Pl(VV, GV, FV, kV) {
      var iV;
      GV.debug("Initializing transports");
      const lV = [];
      let fV = [];
      const KV = VV => {
        let GV = VV;
        for (const kV of fV) {
          const VV = GV.map(kV).filter(Boolean);
          if (0 === VV.length) return [];
          GV = Hl(VV, FV)
        }
        return GV
      };
      let yV;
      (null === (iV = FV.batching) || void 0 === iV ? void 0 : iV.enabled) && (yV = new Sl((VV => {
        const FV = KV(VV);
        if (0 !== FV.length)
          for (const kV of lV) GV.debug(`Transporting item using ${kV.name}\n`, FV), kV.isBatched() && kV.send(FV)
      }), {
        sendTimeout: FV.batching.sendTimeout,
        itemLimit: FV.batching.itemLimit,
        paused: FV.paused
      }));
      return {
        add: function() {
          GV.debug("Adding transports");
          for (var iV = arguments.length, fV = new Array(iV), KV = 0; KV < iV; KV++) fV[KV] = arguments[KV];
          fV.forEach((iV => {
            GV.debug(`Adding "${iV.name}" transport`), lV.some((VV => VV === iV)) ? GV.warn(`Transport ${iV.name} is already added`) : (iV.unpatchedConsole = VV, iV.internalLogger = GV, iV.config = FV, iV.metas = kV, lV.push(iV))
          }))
        },
        addBeforeSendHooks: function() {
          GV.debug("Adding beforeSendHooks\n", fV);
          for (var VV = arguments.length, FV = new Array(VV), kV = 0; kV < VV; kV++) FV[kV] = arguments[kV];
          FV.forEach((VV => {
            VV && fV.push(VV)
          }))
        },
        getBeforeSendHooks: () => [...fV],
        execute: VV => {
          var iV;
          if (!FV.paused && WG(kV).shouldCapture()) {
            if (XV = VV.meta, !ul.has(XV)) {
              var fV, IV, dV;
              const GV = null === (fV = kV.value.session) || void 0 === fV ? void 0 : fV.id,
                iV = Zl(kV);
              if (FV.paused) return;
              const lV = hG({}, VV.meta);
              (null === (IV = lV.session) || void 0 === IV ? void 0 : IV.id) === GV && (null === (dV = iV.session) || void 0 === dV ? void 0 : dV.id) !== GV && (void 0 === iV.session ? delete lV.session : lV.session = iV.session), VV = hG(hG({}, VV), {}, {
                meta: rl(lV)
              })
            }
            var XV;
            (null === (iV = FV.batching) || void 0 === iV ? void 0 : iV.enabled) && (null === yV || void 0 === yV || yV.addItem(VV)), (VV => {
              var kV;
              if ((null === (kV = FV.batching) || void 0 === kV ? void 0 : kV.enabled) && lV.every((VV => VV.isBatched()))) return;
              const [iV] = KV([VV]);
              if (void 0 !== iV)
                for (const KV of lV) {
                  var fV;
                  GV.debug(`Transporting item using ${KV.name}\n`, iV), KV.isBatched() ? (null === (fV = FV.batching) || void 0 === fV ? void 0 : fV.enabled) || KV.send([iV]) : KV.send(iV)
                }
            })(VV)
          }
        },
        isPaused: () => FV.paused,
        pause: () => {
          GV.debug("Pausing transports"), null === yV || void 0 === yV || yV.pause(), FV.paused = !0
        },
        remove: function() {
          GV.debug("Removing transports");
          for (var VV = arguments.length, FV = new Array(VV), kV = 0; kV < VV; kV++) FV[kV] = arguments[kV];
          FV.forEach((VV => {
            GV.debug(`Removing "${VV.name}" transport`);
            const FV = lV.indexOf(VV); - 1 !== FV ? lV.splice(FV, 1) : GV.warn(`Transport "${VV.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var VV = arguments.length, FV = new Array(VV), kV = 0; kV < VV; kV++) FV[kV] = arguments[kV];
          GV.debug("Removing beforeSendHooks"), fV = fV.filter((VV => !FV.includes(VV)))
        },
        get transports() {
          return [...lV]
        },
        unpause: () => {
          GV.debug("Unpausing transports"), null === yV || void 0 === yV || yV.start(), FV.paused = !1
        }
      }
    }

    function Hl(VV, GV) {
      if (GV.preserveOriginalError)
        for (const FV of VV) "exception" === FV.type && delete FV.payload.originalError;
      return VV
    }
    let nl = QG;

    function xl(VV) {
      var GV;
      return nl = null !== (GV = VV.unpatchedConsole) && void 0 !== GV ? GV : nl, nl
    }
    let sl, Nl = nG;

    function zl(VV, GV) {
      return Nl = al(VV, GV.internalLoggerLevel), Nl
    }

    function bl(VV) {
      let {
        internalLogger: GV,
        config: FV,
        metas: kV,
        transports: iV,
        tracesApi: lV,
        userActionsApi: fV
      } = VV;
      var KV;
      GV.debug("Initializing exceptions API");
      let yV = null;
      sl = null !== (KV = FV.parseStacktrace) && void 0 !== KV ? KV : sl;
      const IV = VV => {
          GV.debug("Changing stacktrace parser"), sl = null !== VV && void 0 !== VV ? VV : sl
        },
        {
          ignoreErrors: dV = [],
          preserveOriginalError: XV
        } = FV;
      return IV(FV.parseStacktrace), {
        changeStacktraceParser: IV,
        getStacktraceParser: () => sl,
        pushError: function(VV) {
          let {
            skipDedupe: KV,
            stackFrames: IV,
            type: MV,
            context: LV,
            spanContext: jV,
            timestampOverwriteMs: RV,
            originalError: eV,
            fingerprint: gV,
            fatal: YV
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(VV, GV) {
              const {
                message: FV,
                name: kV,
                stack: iV
              } = GV;
              return lV = VV, fV = FV + " " + kV + " " + iV, lV.some((VV => tV(VV) ? fV.includes(VV) : !!fV.match(VV)));
              var lV, fV
            }(dV, null !== eV && void 0 !== eV ? eV : VV)) try {
            var wV, oV;
            if (!WG(kV).shouldCapture()) return;
            const dV = EG(hG(hG({}, function(VV) {
                let GV = VV.cause;
                uV(GV) ? GV = VV.cause.toString() : null !== GV && (pV(VV.cause) || BV(VV.cause)) ? GV = JG(VV.cause) : null != GV && (GV = VV.cause.toString());
                return null == GV ? {} : {
                  cause: GV
                }
              }(null !== eV && void 0 !== eV ? eV : VV)), null !== LV && void 0 !== LV ? LV : {})),
              tV = hG(hG(hG(hG({
                type: MV || VV.name || "Error",
                value: VV.message,
                timestamp: RV ? RG(RV) : jG(),
                trace: jV ? {
                  trace_id: jV.traceId,
                  span_id: jV.spanId
                } : lV.getTraceContext()
              }, xV(dV) ? {} : {
                context: dV
              }), XV ? {
                originalError: eV
              } : {}), gV ? {
                fingerprint: gV
              } : {}), void 0 !== YV ? {
                fatal: YV
              } : {});
            IV = null !== (wV = IV) && void 0 !== wV ? wV : VV.stack ? null === sl || void 0 === sl ? void 0 : sl(VV).frames : void 0, (null === IV || void 0 === IV ? void 0 : IV.length) && (tV.stacktrace = {
              frames: IV
            });
            const qV = {
              type: tV.type,
              value: tV.value,
              stacktrace: tV.stacktrace,
              context: tV.context,
              fingerprint: tV.fingerprint,
              fatal: null !== (oV = tV.fatal) && void 0 !== oV && oV
            };
            if (!KV && FV.dedupe && !OV(yV) && YG(qV, yV)) return void GV.debug("Skipping error push because it is the same as the last one\n", tV);
            const AV = yV,
              TV = Zl(kV);
            if (yV !== AV && !KV && FV.dedupe && YG(qV, yV)) return;
            yV = qV;
            const cV = {
              meta: TV,
              payload: tV,
              type: "exception"
            };
            GV.debug("Pushing exception\n", cV), qi(fV.getActiveUserAction(), cV) || iV.execute(cV)
          } catch (qV) {
            GV.error("Error pushing event", qV)
          }
        }
      }
    }

    function hl(VV, GV, FV, kV, iV) {
      GV.debug("Initializing API");
      let lV = null;
      const fV = function(VV) {
          let {
            transports: GV,
            internalLogger: FV,
            config: kV,
            pushEvent: iV
          } = VV;
          var lV;
          const fV = null === (lV = kV.userActionsInstrumentation) || void 0 === lV ? void 0 : lV.excludeItem;
          let KV;
          const yV = () => KV;
          return {
            startUserAction: (VV, kV, lV) => {
              if (void 0 === yV()) {
                const FV = new Oi({
                  name: VV,
                  transports: GV,
                  attributes: kV,
                  trigger: (null === lV || void 0 === lV ? void 0 : lV.triggerName) || "faroApiCall",
                  importance: (null === lV || void 0 === lV ? void 0 : lV.importance) || wi.Normal,
                  trackUserActionsExcludeItem: fV,
                  pushEvent: iV
                });
                return FV.filter((VV => [3, 2].includes(VV))).first().subscribe((() => {
                  KV = void 0
                })), ti.notify({
                  type: Yi,
                  userAction: FV,
                  initialActivityTimeout: null === lV || void 0 === lV ? void 0 : lV.initialActivityTimeout
                }), KV = FV, KV
              }
              FV.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: yV
          }
        }({
          transports: iV,
          config: FV,
          internalLogger: GV,
          pushEvent: (VV, FV, kV, iV) => {
            lV ? lV(VV, FV, kV, iV) : GV.warn("pushEventImpl is not initialized. Event dropped:", {
              name: VV,
              attributes: FV,
              domain: kV,
              options: iV
            })
          }
        }),
        KV = function(VV, GV, FV, kV, iV) {
          let lV;
          return GV.debug("Initializing traces API"), {
            getOTEL: () => lV,
            getTraceContext: () => {
              const VV = null === lV || void 0 === lV ? void 0 : lV.trace.getSpanContext(lV.context.active());
              return VV ? {
                trace_id: VV.traceId,
                span_id: VV.spanId
              } : void 0
            },
            initOTEL: (VV, FV) => {
              GV.debug("Initializing OpenTelemetry"), lV = {
                trace: VV,
                context: FV
              }
            },
            isOTELInitialized: () => !!lV,
            pushTraces: VV => {
              try {
                if (!WG(kV).shouldCapture()) return;
                const FV = {
                  type: "trace",
                  payload: VV,
                  meta: Zl(kV)
                };
                GV.debug("Pushing trace\n", FV), iV.execute(FV)
              } catch (FV) {
                GV.error("Error pushing trace\n", FV)
              }
            }
          }
        }(0, GV, 0, kV, iV),
        yV = {
          unpatchedConsole: VV,
          internalLogger: GV,
          userActionsApi: fV,
          config: FV,
          metas: kV,
          transports: iV,
          tracesApi: KV
        },
        IV = function(VV) {
          let {
            internalLogger: GV,
            config: FV,
            metas: kV,
            transports: iV,
            tracesApi: lV,
            userActionsApi: fV
          } = VV, KV = null;
          return {
            pushEvent: function(VV, yV, IV) {
              let {
                skipDedupe: dV,
                spanContext: XV,
                timestampOverwriteMs: MV,
                customPayloadTransformer: LV = VV => VV
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!WG(kV).shouldCapture()) return;
                const jV = EG(yV),
                  RV = LV({
                    name: VV,
                    domain: null !== IV && void 0 !== IV ? IV : FV.eventDomain,
                    attributes: xV(jV) ? void 0 : jV,
                    timestamp: MV ? RG(MV) : jG(),
                    trace: XV ? {
                      trace_id: XV.traceId,
                      span_id: XV.spanId
                    } : lV.getTraceContext()
                  }),
                  eV = {
                    name: RV.name,
                    attributes: RV.attributes,
                    domain: RV.domain
                  };
                if (!dV && FV.dedupe && !OV(KV) && YG(eV, KV)) return void GV.debug("Skipping event push because it is the same as the last one\n", RV);
                const gV = KV,
                  YV = Zl(kV);
                if (KV !== gV && !dV && FV.dedupe && YG(eV, KV)) return;
                KV = eV;
                const wV = {
                  meta: YV,
                  payload: RV,
                  type: "event"
                };
                GV.debug("Pushing event\n", wV), qi(fV.getActiveUserAction(), wV) || iV.execute(wV)
              } catch (jV) {
                GV.error("Error pushing event", jV)
              }
            }
          }
        }(yV);
      return lV = IV.pushEvent, hG(hG(hG(hG(hG(hG(hG({}, KV), bl(yV)), function(VV) {
        let GV, FV, kV, iV, {
          internalLogger: lV,
          metas: fV
        } = VV;
        lV.debug("Initializing meta API");
        const KV = VV => {
            FV && fV.remove(FV), FV = {
              user: VV
            }, fV.add(FV)
          },
          yV = (VV, FV) => {
            var kV;
            const iV = null === FV || void 0 === FV ? void 0 : FV.overrides,
              lV = iV ? {
                overrides: hG(hG({}, null === GV || void 0 === GV || null === (kV = GV.session) || void 0 === kV ? void 0 : kV.overrides), iV)
              } : {};
            GV && fV.remove(GV), GV = {
              session: hG(hG({}, xV(VV) ? void 0 : VV), lV)
            }, fV.add(GV)
          },
          IV = (VV, GV) => {
            WG(fV).notifySessionUpdate({
              type: "replace",
              session: VV,
              overrides: null === GV || void 0 === GV ? void 0 : GV.overrides
            }), yV(VV, GV)
          },
          dV = () => fV.value.session,
          XV = () => fV.value.page;
        return {
          setUser: KV,
          resetUser: KV,
          setSession: IV,
          resetSession: IV,
          getSession: dV,
          setView: (VV, GV) => {
            var FV;
            if ((null === GV || void 0 === GV ? void 0 : GV.overrides) && (WG(fV).notifySessionUpdate({
                type: "overrides",
                overrides: GV.overrides
              }), yV(dV(), {
                overrides: GV.overrides
              })), (null === kV || void 0 === kV || null === (FV = kV.view) || void 0 === FV ? void 0 : FV.name) === (null === VV || void 0 === VV ? void 0 : VV.name)) return;
            const iV = kV;
            kV = {
              view: VV
            }, fV.add(kV), iV && fV.remove(iV)
          },
          getView: () => fV.value.view,
          setPage: VV => {
            var GV;
            const FV = tV(VV) ? hG(hG({}, null !== (GV = null === iV || void 0 === iV ? void 0 : iV.page) && void 0 !== GV ? GV : XV()), {}, {
              id: VV
            }) : VV;
            iV && fV.remove(iV), iV = {
              page: FV
            }, fV.add(iV)
          },
          getPage: XV
        }
      }(yV)), function(VV) {
        let {
          internalLogger: GV,
          config: FV,
          metas: kV,
          transports: iV,
          tracesApi: lV,
          userActionsApi: fV
        } = VV;
        var KV;
        GV.debug("Initializing logs API");
        let yV = null;
        const IV = null !== (KV = FV.logArgsSerializer) && void 0 !== KV ? KV : mF;
        return {
          pushLog: function(VV) {
            let {
              context: KV,
              level: dV,
              skipDedupe: XV,
              spanContext: MV,
              timestampOverwriteMs: LV
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!WG(kV).shouldCapture()) return;
              const jV = EG(KV),
                RV = {
                  message: IV(VV),
                  level: null !== dV && void 0 !== dV ? dV : "log",
                  context: xV(jV) ? void 0 : jV,
                  timestamp: LV ? RG(LV) : jG(),
                  trace: MV ? {
                    trace_id: MV.traceId,
                    span_id: MV.spanId
                  } : lV.getTraceContext()
                },
                eV = {
                  message: RV.message,
                  level: RV.level,
                  context: RV.context
                };
              if (!XV && FV.dedupe && !OV(yV) && YG(eV, yV)) return void GV.debug("Skipping log push because it is the same as the last one\n", RV);
              const gV = yV,
                YV = Zl(kV);
              if (yV !== gV && !XV && FV.dedupe && YG(eV, yV)) return;
              yV = eV;
              const wV = {
                type: "log",
                payload: RV,
                meta: YV
              };
              GV.debug("Pushing log\n", wV), qi(fV.getActiveUserAction(), wV) || iV.execute(wV)
            } catch (jV) {
              GV.error("Error pushing log\n", jV)
            }
          }
        }
      }(yV)), function(VV) {
        let {
          internalLogger: GV,
          config: FV,
          metas: kV,
          transports: iV,
          tracesApi: lV,
          userActionsApi: fV
        } = VV;
        GV.debug("Initializing measurements API");
        let KV = null;
        return {
          pushMeasurement: function(VV) {
            let {
              skipDedupe: yV,
              context: IV,
              spanContext: dV,
              timestampOverwriteMs: XV
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!WG(kV).shouldCapture()) return;
              const MV = EG(IV),
                LV = hG(hG({}, VV), {}, {
                  trace: dV ? {
                    trace_id: dV.traceId,
                    span_id: dV.spanId
                  } : lV.getTraceContext(),
                  timestamp: XV ? RG(XV) : jG(),
                  context: xV(MV) ? void 0 : MV
                }),
                jV = {
                  type: LV.type,
                  values: LV.values,
                  context: LV.context
                };
              if (!yV && FV.dedupe && !OV(KV) && YG(jV, KV)) return void GV.debug("Skipping measurement push because it is the same as the last one\n", LV);
              const RV = KV,
                eV = Zl(kV);
              if (KV !== RV && !yV && FV.dedupe && YG(jV, KV)) return;
              KV = jV;
              const gV = {
                type: "measurement",
                payload: LV,
                meta: eV
              };
              GV.debug("Pushing measurement\n", gV), qi(fV.getActiveUserAction(), gV) || iV.execute(gV)
            } catch (MV) {
              GV.error("Error pushing measurement\n", MV)
            }
          }
        }
      }(yV)), IV), fV)
    }

    function Ql(VV) {
      const GV = xl(VV),
        FV = zl(GV, VV);
      if (jV() && !VV.isolate) return void FV.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      FV.debug("Initializing");
      const kV = function(VV, GV) {
          let FV, kV = [],
            iV = [],
            lV = [],
            fV = 0,
            KV = 0;
          const yV = () => kV.reduce(((VV, GV) => Object.assign(VV, aV(GV) ? GV() : GV)), {}),
            IV = () => {
              if (iV.length) {
                const VV = yV();
                iV.forEach((GV => GV(VV)))
              }
            };
          return {
            add: function() {
              for (var VV = arguments.length, FV = new Array(VV), iV = 0; iV < VV; iV++) FV[iV] = arguments[iV];
              GV.debug("Adding metas\n", FV), kV.push(...FV), IV()
            },
            remove: function() {
              for (var VV = arguments.length, FV = new Array(VV), iV = 0; iV < VV; iV++) FV[iV] = arguments[iV];
              GV.debug("Removing metas\n", FV), kV = kV.filter((VV => !FV.includes(VV))), IV()
            },
            addListener: VV => {
              GV.debug("Adding metas listener\n", VV), iV.push(VV)
            },
            removeListener: VV => {
              GV.debug("Removing metas listener\n", VV), iV = iV.filter((GV => GV !== VV))
            },
            capture: VV => {
              var GV;
              const kV = void 0 !== FV,
                iV = null !== (GV = FV) && void 0 !== GV ? GV : lV;
              kV || (FV = iV, fV = 0, KV = iV.length);
              try {
                for (; fV < KV;) {
                  const VV = iV[fV++];
                  null === VV || void 0 === VV || VV()
                }
                const GV = rl(yV());
                return null === VV || void 0 === VV || VV(), GV
              } finally {
                kV || (FV = void 0)
              }
            },
            addCaptureListener: VV => {
              lV.push(VV)
            },
            removeCaptureListener: VV => {
              lV = lV.filter((GV => GV !== VV))
            },
            get value() {
              return yV()
            }
          }
        }(0, FV),
        iV = Pl(GV, FV, VV, kV),
        lV = hl(GV, FV, VV, kV, iV),
        fV = function(VV, GV, FV, kV, iV, lV) {
          GV.debug("Initializing instrumentations");
          const fV = [];
          return {
            add: function() {
              GV.debug("Adding instrumentations");
              for (var KV = arguments.length, yV = new Array(KV), IV = 0; IV < KV; IV++) yV[IV] = arguments[IV];
              yV.forEach((KV => {
                GV.debug(`Adding "${KV.name}" instrumentation`), fV.some((VV => VV.name === KV.name)) ? GV.warn(`Instrumentation ${KV.name} is already added`) : (KV.unpatchedConsole = VV, KV.internalLogger = GV, KV.config = FV, KV.metas = kV, KV.transports = iV, KV.api = lV, fV.push(KV), KV.initialize())
              }))
            },
            get instrumentations() {
              return [...fV]
            },
            remove: function() {
              GV.debug("Removing instrumentations");
              for (var VV = arguments.length, FV = new Array(VV), kV = 0; kV < VV; kV++) FV[kV] = arguments[kV];
              FV.forEach((VV => {
                var FV, kV;
                GV.debug(`Removing "${VV.name}" instrumentation`);
                const iV = fV.reduce(((GV, FV, kV) => null === GV && FV.name === VV.name ? kV : null), null);
                null !== iV ? (null === (FV = (kV = fV[iV]).destroy) || void 0 === FV || FV.call(kV), fV.splice(iV, 1)) : GV.warn(`Instrumentation "${VV.name}" is not added`)
              }))
            }
          }
        }(GV, FV, VV, kV, iV, lV),
        KV = eV(GV, FV, VV, kV, iV, lV, fV);
      return vl(KV),
        function(VV) {
          VV.transports.add(...VV.config.transports), VV.transports.addBeforeSendHooks(VV.config.beforeSend)
        }(KV),
        function(VV) {
          VV.instrumentations.add(...VV.config.instrumentations)
        }(KV), KV
    }

    function Vf(VV) {
      const GV = Cl(VV);
      if (GV) return Ql(GV)
    }
  },
  10474: function(VV, GV, FV) {
    var kV;
    ! function(iV, lV) {
      var fV = "function",
        KV = "undefined",
        yV = "object",
        IV = "string",
        dV = "major",
        XV = "model",
        MV = "name",
        LV = "type",
        jV = "vendor",
        RV = "version",
        eV = "architecture",
        gV = "console",
        YV = "mobile",
        wV = "tablet",
        oV = "smarttv",
        OV = "wearable",
        tV = "embedded",
        qV = "Amazon",
        AV = "Apple",
        TV = "ASUS",
        cV = "BlackBerry",
        pV = "Browser",
        aV = "Chrome",
        BV = "Firefox",
        mV = "Google",
        DV = "Honor",
        CV = "Huawei",
        UV = "LG",
        JV = "Microsoft",
        EV = "Motorola",
        uV = "Nvidia",
        rV = "OnePlus",
        ZV = "Opera",
        WV = "OPPO",
        vV = "Samsung",
        SV = "Sharp",
        PV = "Sony",
        HV = "Xiaomi",
        nV = "Zebra",
        xV = "Facebook",
        sV = "Chromium OS",
        NV = "Mac OS",
        zV = " Browser",
        bV = function(VV) {
          for (var GV = {}, FV = 0; FV < VV.length; FV++) GV[VV[FV].toUpperCase()] = VV[FV];
          return GV
        },
        hV = function(VV, GV) {
          return typeof VV === IV && -1 !== QV(GV).indexOf(QV(VV))
        },
        QV = function(VV) {
          return VV.toLowerCase()
        },
        VG = function(VV, GV) {
          if (typeof VV === IV) return VV = VV.replace(/^\s\s*/, ""), typeof GV === KV ? VV : VV.substring(0, 500)
        },
        GG = function(VV, GV) {
          for (var FV, kV, iV, KV, IV, dV, XV = 0; XV < GV.length && !IV;) {
            var MV = GV[XV],
              LV = GV[XV + 1];
            for (FV = kV = 0; FV < MV.length && !IV && MV[FV];)
              if (IV = MV[FV++].exec(VV))
                for (iV = 0; iV < LV.length; iV++) dV = IV[++kV], typeof(KV = LV[iV]) === yV && KV.length > 0 ? 2 === KV.length ? typeof KV[1] == fV ? this[KV[0]] = KV[1].call(this, dV) : this[KV[0]] = KV[1] : 3 === KV.length ? typeof KV[1] !== fV || KV[1].exec && KV[1].test ? this[KV[0]] = dV ? dV.replace(KV[1], KV[2]) : lV : this[KV[0]] = dV ? KV[1].call(this, dV, KV[2]) : lV : 4 === KV.length && (this[KV[0]] = dV ? KV[3].call(this, dV.replace(KV[1], KV[2])) : lV) : this[KV] = dV || lV;
            XV += 2
          }
        },
        FG = function(VV, GV) {
          for (var FV in GV)
            if (typeof GV[FV] === yV && GV[FV].length > 0) {
              for (var kV = 0; kV < GV[FV].length; kV++)
                if (hV(GV[FV][kV], VV)) return "?" === FV ? lV : FV
            } else if (hV(GV[FV], VV)) return "?" === FV ? lV : FV;
          return GV.hasOwnProperty("*") ? GV["*"] : VV
        },
        kG = {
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
        iG = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [RV, [MV, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [RV, [MV, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [MV, RV],
            [/opios[\/ ]+([\w\.]+)/i],
            [RV, [MV, ZV + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [RV, [MV, ZV + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [RV, [MV, ZV]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [RV, [MV, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [RV, [MV, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [MV, RV],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [RV, [MV, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [RV, [MV, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [RV, [MV, "UC" + pV]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [RV, [MV, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [RV, [MV, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [RV, [MV, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [RV, [MV, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [RV, [MV, "Smart Lenovo " + pV]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [MV, /(.+)/, "$1 Secure " + pV], RV
            ],
            [/\bfocus\/([\w\.]+)/i],
            [RV, [MV, BV + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [RV, [MV, ZV + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [RV, [MV, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [RV, [MV, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [RV, [MV, ZV + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [RV, [MV, "MIUI" + zV]],
            [/fxios\/([\w\.-]+)/i],
            [RV, [MV, BV]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [RV, [MV, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [MV, /(.+)/, "$1Browser"], RV
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [MV, /(.+)/, "$1" + zV], RV
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [RV, [MV, vV + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [RV, [MV, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [MV, "Sogou Mobile"], RV
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [MV, RV],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [MV],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [RV, MV],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [MV, xV], RV
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [MV, RV],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [RV, [MV, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [RV, [MV, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [RV, [MV, aV + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [MV, aV + " WebView"], RV
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [RV, [MV, "Android " + pV]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [MV, RV],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [RV, [MV, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [RV, MV],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [MV, [RV, FG, {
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
            [MV, RV],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [MV, "Netscape"], RV
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [MV, RV],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [RV, [MV, BV + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [MV, [RV, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [MV, [RV, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [eV, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [eV, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [eV, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [eV, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [eV, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [eV, /ower/, "", QV]
            ],
            [/ sun4\w[;\)]/i],
            [
              [eV, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [eV, QV]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [XV, [jV, vV],
              [LV, wV]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [XV, [jV, vV],
              [LV, YV]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [XV, [jV, AV],
              [LV, YV]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [XV, [jV, AV],
              [LV, wV]
            ],
            [/(macintosh);/i],
            [XV, [jV, AV]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [XV, [jV, SV],
              [LV, YV]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [XV, [jV, DV],
              [LV, wV]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [XV, [jV, DV],
              [LV, YV]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [XV, [jV, CV],
              [LV, wV]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [XV, [jV, CV],
              [LV, YV]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [XV, /_/g, " "],
              [jV, HV],
              [LV, wV]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [XV, /_/g, " "],
              [jV, HV],
              [LV, YV]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [XV, [jV, WV],
              [LV, YV]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [XV, [jV, FG, {
                OnePlus: ["304", "403", "203"],
                "*": WV
              }],
              [LV, wV]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [XV, [jV, "Vivo"],
              [LV, YV]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [XV, [jV, "Realme"],
              [LV, YV]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [XV, [jV, EV],
              [LV, YV]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [XV, [jV, EV],
              [LV, wV]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [XV, [jV, UV],
              [LV, wV]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [XV, [jV, UV],
              [LV, YV]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [XV, [jV, "Lenovo"],
              [LV, wV]
            ],
            [/(nokia) (t[12][01])/i],
            [jV, XV, [LV, wV]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [XV, /_/g, " "],
              [LV, YV],
              [jV, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [XV, [jV, mV],
              [LV, wV]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [XV, [jV, mV],
              [LV, YV]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [XV, [jV, PV],
              [LV, YV]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [XV, "Xperia Tablet"],
              [jV, PV],
              [LV, wV]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [XV, [jV, rV],
              [LV, YV]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [XV, [jV, qV],
              [LV, wV]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [XV, /(.+)/g, "Fire Phone $1"],
              [jV, qV],
              [LV, YV]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [XV, jV, [LV, wV]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [XV, [jV, cV],
              [LV, YV]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [XV, [jV, TV],
              [LV, wV]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [XV, [jV, TV],
              [LV, YV]
            ],
            [/(nexus 9)/i],
            [XV, [jV, "HTC"],
              [LV, wV]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [jV, [XV, /_/g, " "],
              [LV, YV]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [XV, [jV, "TCL"],
              [LV, wV]
            ],
            [/(itel) ((\w+))/i],
            [
              [jV, QV], XV, [LV, FG, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [XV, [jV, "Acer"],
              [LV, wV]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [XV, [jV, "Meizu"],
              [LV, YV]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [XV, [jV, "Ulefone"],
              [LV, YV]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [XV, [jV, "Energizer"],
              [LV, YV]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [XV, [jV, "Cat"],
              [LV, YV]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [XV, [jV, "Smartfren"],
              [LV, YV]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [XV, [jV, "Nothing"],
              [LV, YV]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [XV, [jV, "Archos"],
              [LV, wV]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [XV, [jV, "Archos"],
              [LV, YV]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [jV, XV, [LV, wV]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [jV, XV, [LV, YV]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [jV, XV, [LV, wV]],
            [/(surface duo)/i],
            [XV, [jV, JV],
              [LV, wV]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [XV, [jV, "Fairphone"],
              [LV, YV]
            ],
            [/(u304aa)/i],
            [XV, [jV, "AT&T"],
              [LV, YV]
            ],
            [/\bsie-(\w*)/i],
            [XV, [jV, "Siemens"],
              [LV, YV]
            ],
            [/\b(rct\w+) b/i],
            [XV, [jV, "RCA"],
              [LV, wV]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [XV, [jV, "Dell"],
              [LV, wV]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [XV, [jV, "Verizon"],
              [LV, wV]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [XV, [jV, "Barnes & Noble"],
              [LV, wV]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [XV, [jV, "NuVision"],
              [LV, wV]
            ],
            [/\b(k88) b/i],
            [XV, [jV, "ZTE"],
              [LV, wV]
            ],
            [/\b(nx\d{3}j) b/i],
            [XV, [jV, "ZTE"],
              [LV, YV]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [XV, [jV, "Swiss"],
              [LV, YV]
            ],
            [/\b(zur\d{3}) b/i],
            [XV, [jV, "Swiss"],
              [LV, wV]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [XV, [jV, "Zeki"],
              [LV, wV]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [jV, "Dragon Touch"], XV, [LV, wV]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [XV, [jV, "Insignia"],
              [LV, wV]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [XV, [jV, "NextBook"],
              [LV, wV]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [jV, "Voice"], XV, [LV, YV]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [jV, "LvTel"], XV, [LV, YV]
            ],
            [/\b(ph-1) /i],
            [XV, [jV, "Essential"],
              [LV, YV]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [XV, [jV, "Envizen"],
              [LV, wV]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [XV, [jV, "MachSpeed"],
              [LV, wV]
            ],
            [/\btu_(1491) b/i],
            [XV, [jV, "Rotor"],
              [LV, wV]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [XV, [jV, uV],
              [LV, wV]
            ],
            [/(sprint) (\w+)/i],
            [jV, XV, [LV, YV]],
            [/(kin\.[onetw]{3})/i],
            [
              [XV, /\./g, " "],
              [jV, JV],
              [LV, YV]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [XV, [jV, nV],
              [LV, wV]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [XV, [jV, nV],
              [LV, YV]
            ],
            [/smart-tv.+(samsung)/i],
            [jV, [LV, oV]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [XV, /^/, "SmartTV"],
              [jV, vV],
              [LV, oV]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [jV, UV],
              [LV, oV]
            ],
            [/(apple) ?tv/i],
            [jV, [XV, AV + " TV"],
              [LV, oV]
            ],
            [/crkey/i],
            [
              [XV, aV + "cast"],
              [jV, mV],
              [LV, oV]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [XV, [jV, qV],
              [LV, oV]
            ],
            [/(shield \w+ tv)/i],
            [XV, [jV, uV],
              [LV, oV]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [XV, [jV, SV],
              [LV, oV]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [XV, [jV, PV],
              [LV, oV]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [XV, [jV, HV],
              [LV, oV]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [jV, XV, [LV, oV]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [jV, VG],
              [XV, VG],
              [LV, oV]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [XV, [LV, oV]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [LV, oV]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [jV, XV, [LV, gV]],
            [/droid.+; (shield)( bui|\))/i],
            [XV, [jV, uV],
              [LV, gV]
            ],
            [/(playstation \w+)/i],
            [XV, [jV, PV],
              [LV, gV]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [XV, [jV, JV],
              [LV, gV]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [XV, [jV, vV],
              [LV, OV]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [jV, XV, [LV, OV]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [XV, [jV, WV],
              [LV, OV]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [XV, [jV, AV],
              [LV, OV]
            ],
            [/(opwwe\d{3})/i],
            [XV, [jV, rV],
              [LV, OV]
            ],
            [/(moto 360)/i],
            [XV, [jV, EV],
              [LV, OV]
            ],
            [/(smartwatch 3)/i],
            [XV, [jV, PV],
              [LV, OV]
            ],
            [/(g watch r)/i],
            [XV, [jV, UV],
              [LV, OV]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [XV, [jV, nV],
              [LV, OV]
            ],
            [/droid.+; (glass) \d/i],
            [XV, [jV, mV],
              [LV, OV]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [jV, XV, [LV, OV]],
            [/; (quest( \d| pro)?)/i],
            [XV, [jV, xV],
              [LV, OV]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [jV, [LV, tV]],
            [/(aeobc)\b/i],
            [XV, [jV, qV],
              [LV, tV]
            ],
            [/(homepod).+mac os/i],
            [XV, [jV, AV],
              [LV, tV]
            ],
            [/windows iot/i],
            [
              [LV, tV]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [XV, [LV, YV]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [XV, [LV, wV]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [LV, wV]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [LV, YV]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [XV, [jV, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [RV, [MV, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [MV, RV],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [RV, [MV, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [MV, RV],
            [/ladybird\//i],
            [
              [MV, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [RV, MV]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [MV, RV],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [MV, [RV, FG, kG]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [RV, FG, kG],
              [MV, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [RV, /_/g, "."],
              [MV, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [MV, NV],
              [RV, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [RV, MV],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [MV, /(.+)/, "$1 Touch"], RV
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [MV, RV],
            [/\(bb(10);/i],
            [RV, [MV, cV]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [RV, [MV, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [RV, [MV, BV + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [RV, [MV, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [RV, [MV, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [RV, [MV, aV + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [MV, sV], RV
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [MV, RV],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [MV, "Solaris"], RV
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [MV, RV]
          ]
        },
        lG = function(VV, GV) {
          if (typeof VV === yV && (GV = VV, VV = lV), !(this instanceof lG)) return new lG(VV, GV).getResult();
          var FV = typeof iV !== KV && iV.navigator ? iV.navigator : lV,
            kV = VV || (FV && FV.userAgent ? FV.userAgent : ""),
            gV = FV && FV.userAgentData ? FV.userAgentData : lV,
            oV = GV ? function(VV, GV) {
              var FV = {};
              for (var kV in VV) GV[kV] && GV[kV].length % 2 === 0 ? FV[kV] = GV[kV].concat(VV[kV]) : FV[kV] = VV[kV];
              return FV
            }(iG, GV) : iG,
            OV = FV && FV.userAgent == kV;
          return this.getBrowser = function() {
            var VV, GV = {};
            return GV[MV] = lV, GV[RV] = lV, GG.call(GV, kV, oV.browser), GV[dV] = typeof(VV = GV[RV]) === IV ? VV.replace(/[^\d\.]/g, "").split(".")[0] : lV, OV && FV && FV.brave && typeof FV.brave.isBrave == fV && (GV[MV] = "Brave"), GV
          }, this.getCPU = function() {
            var VV = {};
            return VV[eV] = lV, GG.call(VV, kV, oV.cpu), VV
          }, this.getDevice = function() {
            var VV = {};
            return VV[jV] = lV, VV[XV] = lV, VV[LV] = lV, GG.call(VV, kV, oV.device), OV && !VV[LV] && gV && gV.mobile && (VV[LV] = YV), OV && "Macintosh" == VV[XV] && FV && typeof FV.standalone !== KV && FV.maxTouchPoints && FV.maxTouchPoints > 2 && (VV[XV] = "iPad", VV[LV] = wV), VV
          }, this.JR = function() {
            var VV = {};
            return VV[MV] = lV, VV[RV] = lV, GG.call(VV, kV, oV.engine), VV
          }, this.getOS = function() {
            var VV = {};
            return VV[MV] = lV, VV[RV] = lV, GG.call(VV, kV, oV.os), OV && !VV[MV] && gV && gV.platform && "Unknown" != gV.platform && (VV[MV] = gV.platform.replace(/chrome os/i, sV).replace(/macos/i, NV)), VV
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.JR(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return kV
          }, this.setUA = function(VV) {
            return kV = typeof VV === IV && VV.length > 500 ? VG(VV, 500) : VV, this
          }, this.setUA(kV), this
        };
      lG.VERSION = "1.0.41", lG.BROWSER = bV([MV, RV, dV]), lG.CPU = bV([eV]), lG.DEVICE = bV([XV, jV, LV, gV, YV, oV, wV, OV, tV]), lG.ENGINE = lG.OS = bV([MV, RV]), typeof GV !== KV ? (VV.exports && (GV = VV.exports = lG), GV.UAParser = lG) : FV.amdO ? (kV = function() {
        return lG
      }.call(GV, FV, GV, VV)) === lV || (VV.exports = kV) : typeof iV !== KV && (iV.UAParser = lG);
      var fG = typeof iV !== KV && (iV.jQuery || iV.Zepto);
      if (fG && !fG.ua) {
        var KG = new lG;
        fG.ua = KG.getResult(), fG.ua.get = function() {
          return KG.getUA()
        }, fG.ua.set = function(VV) {
          KG.setUA(VV);
          var GV = KG.getResult();
          for (var FV in GV) fG.ua[FV] = GV[FV]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);