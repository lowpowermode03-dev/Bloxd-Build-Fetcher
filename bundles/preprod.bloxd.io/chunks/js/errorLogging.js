export const id = 41;
export const ids = [41];
export const modules = {
  10973: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BaseExtension: () => QQ,
      BaseInstrumentation: () => aQ,
      BaseTransport: () => QG,
      CSPInstrumentation: () => Ls,
      ConsoleInstrumentation: () => tQ,
      ConsoleTransport: () => yG,
      EVENT_CLICK: () => of,
      EVENT_NAVIGATION: () => nf,
      EVENT_ROUTE_CHANGE: () => Lf,
      EVENT_SESSION_EXTEND: () => Wf,
      EVENT_SESSION_RESUME: () => Af,
      EVENT_SESSION_START: () => bf,
      EVENT_VIEW_CHANGED: () => Jf,
      ErrorsInstrumentation: () => HQ,
      FetchTransport: () => WG,
      InternalLoggerLevel: () => Rf,
      LogLevel: () => JQ,
      MAX_SESSION_PERSISTENCE_TIME: () => rZ,
      NavigationInstrumentation: () => Fs,
      Observable: () => nQ,
      PerformanceInstrumentation: () => la,
      PersistentSessionsManager: () => kf,
      SESSION_EXPIRATION_TIME: () => GZ,
      SESSION_INACTIVITY_TIME: () => pZ,
      STORAGE_KEY: () => sZ,
      SessionInstrumentation: () => GQ,
      TransportItemType: () => aG,
      UserActionInstrumentation: () => Ss,
      UserActionState: () => qs,
      VERSION: () => sQ,
      ViewInstrumentation: () => UQ,
      VolatileSessionsManager: () => Vf,
      WebVitalsInstrumentation: () => ia,
      allLogLevels: () => bQ,
      browserMeta: () => ws,
      buildStackFrame: () => pQ,
      captureMetas: () => DG,
      createInternalLogger: () => XG,
      createPromiseBuffer: () => zG,
      createSession: () => ZG,
      deepEqual: () => hf,
      defaultEventDomain: () => aZ,
      defaultExceptionType: () => LQ,
      defaultGlobalObjectKey: () => dG,
      defaultInternalLoggerLevel: () => lf,
      defaultLogLevel: () => cQ,
      faro: () => uZ,
      genShortID: () => zf,
      getCurrentTimestamp: () => vf,
      getDataFromSafariExtensions: () => vQ,
      getIgnoreUrls: () => mZ,
      getInternalFaroFromGlobalObject: () => CZ,
      getStackFramesFromError: () => qQ,
      getTransportBody: () => pG,
      getUrlFromResource: () => xZ,
      getWebInstrumentations: () => Ts,
      globalObject: () => gZ,
      initializeFaro: () => Qp,
      internalGlobalObjectKey: () => IZ,
      isArray: () => MZ,
      isBoolean: () => WZ,
      isDomError: () => kZ,
      isDomException: () => VZ,
      isElement: () => YZ,
      isElementDefined: () => DZ,
      isEmpty: () => RZ,
      isError: () => PZ,
      isErrorDefined: () => HZ,
      isErrorEvent: () => UZ,
      isEvent: () => iZ,
      isEventDefined: () => tZ,
      isFunction: () => eZ,
      isInstanceOf: () => oZ,
      isInt: () => AZ,
      isInternalFaroOnGlobalObject: () => vZ,
      isMap: () => FZ,
      isMapDefined: () => OZ,
      isNull: () => JZ,
      isNumber: () => bZ,
      isObject: () => LZ,
      isPrimitive: () => EZ,
      isRegExp: () => XZ,
      isString: () => cZ,
      isSymbol: () => SZ,
      isSyntheticEvent: () => TZ,
      isThenable: () => dZ,
      isToString: () => hZ,
      isTypeof: () => zZ,
      isUndefined: () => nZ,
      makeCoreConfig: () => iG,
      noop: () => Tf,
      osMeta: () => Bs,
      parseStacktrace: () => zQ,
      sdkMeta: () => fG,
      setInternalFaroOnGlobalObject: () => KZ,
      transportItemTypeToBodyKey: () => sG,
      unknownString: () => PQ,
      userActionDataAttribute: () => xa,
      userActionTimeoutDataAttribute: () => wa
    });
    const aZ = "browser",
      sZ = "com.grafana.faro.session",
      GZ = 144e5,
      pZ = 9e5,
      yZ = 1e3,
      rZ = pZ,
      NZ = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: rZ
      };
    const gZ = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof QZ.g ? QZ.g : "undefined" !== typeof self ? self : void 0;
    const IZ = "_faroInternal";

    function CZ() {
      return gZ[IZ]
    }

    function KZ(ZZ) {
      ZZ.config.isolate ? ZZ.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ZZ.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(gZ, IZ, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ZZ
      }))
    }

    function vZ() {
      return IZ in gZ
    }
    let uZ = {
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

    function qZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      return fZ.debug("Initializing Faro"), uZ = {
          api: GZ,
          config: QZ,
          instrumentations: pZ,
          internalLogger: fZ,
          metas: aZ,
          pause: sZ.pause,
          transports: sZ,
          unpatchedConsole: ZZ,
          unpause: sZ.unpause
        }, KZ(uZ),
        function(ZZ) {
          if (ZZ.config.preventGlobalExposure) ZZ.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ZZ.internalLogger.debug(`Registering public faro reference in the global scope using "${ZZ.config.globalObjectKey}" key`), ZZ.config.globalObjectKey in gZ) return void ZZ.internalLogger.warn(`Skipping global registration due to key "${ZZ.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(gZ, ZZ.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ZZ
            })
          }
        }(uZ), uZ
    }

    function zZ(ZZ, fZ) {
      return typeof ZZ === fZ
    }

    function hZ(ZZ, fZ) {
      return Object.prototype.toString.call(ZZ) === `[object ${fZ}]`
    }

    function oZ(ZZ, fZ) {
      try {
        return ZZ instanceof fZ
      } catch (QZ) {
        return !1
      }
    }
    const nZ = ZZ => zZ(ZZ, "undefined"),
      JZ = ZZ => zZ(ZZ, "null"),
      cZ = ZZ => zZ(ZZ, "string"),
      bZ = ZZ => zZ(ZZ, "number") && !isNaN(ZZ) || zZ(ZZ, "bigint"),
      AZ = ZZ => bZ(ZZ) && Number.isInteger(ZZ),
      WZ = ZZ => zZ(ZZ, "boolean"),
      SZ = ZZ => zZ(ZZ, "symbol"),
      LZ = ZZ => !JZ(ZZ) && zZ(ZZ, "object"),
      eZ = ZZ => zZ(ZZ, "function"),
      MZ = ZZ => hZ(ZZ, "Array"),
      XZ = ZZ => hZ(ZZ, "RegExp"),
      dZ = ZZ => eZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.then),
      EZ = ZZ => !LZ(ZZ) && !eZ(ZZ),
      tZ = "undefined" !== typeof Event,
      iZ = ZZ => tZ && oZ(ZZ, Event),
      HZ = "undefined" !== typeof Error,
      PZ = ZZ => HZ && oZ(ZZ, Error),
      UZ = ZZ => hZ(ZZ, "ErrorEvent"),
      kZ = ZZ => hZ(ZZ, "DOMError"),
      VZ = ZZ => hZ(ZZ, "DOMException"),
      DZ = "undefined" !== typeof Element,
      YZ = ZZ => DZ && oZ(ZZ, Element),
      OZ = "undefined" !== typeof Map,
      FZ = ZZ => OZ && oZ(ZZ, Map),
      TZ = ZZ => LZ(ZZ) && "nativeEvent" in ZZ && "preventDefault" in ZZ && "stopPropagation" in ZZ;

    function RZ(ZZ) {
      return null == ZZ || (MZ(ZZ) || cZ(ZZ) ? 0 === ZZ.length : !!LZ(ZZ) && 0 === Object.keys(ZZ).length)
    }

    function mZ() {
      return uZ.transports.transports.flatMap((ZZ => ZZ.getIgnoreUrls()))
    }

    function lZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return mZ().some((fZ => ZZ && null != ZZ.match(fZ)))
    }

    function xZ(ZZ) {
      return cZ(ZZ) ? ZZ : ZZ instanceof URL ? ZZ.href : !RZ(ZZ) && eZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.toString) ? ZZ.toString() : void 0
    }
    const wZ = "sessionStorage",
      jZ = "localStorage";

    function BZ(ZZ) {
      try {
        let fZ;
        fZ = window[ZZ];
        const QZ = "__faro_storage_test__";
        return fZ.setItem(QZ, QZ), fZ.removeItem(QZ), !0
      } catch (QZ) {
        var fZ;
        return null === (fZ = uZ.internalLogger) || void 0 === fZ || fZ.info(`Web storage of type ${ZZ} is not available. Reason: ${QZ}`), !1
      }
    }

    function Zf(ZZ, fZ) {
      return Gf(fZ) ? window[fZ].getItem(ZZ) : null
    }

    function ff(ZZ, fZ, QZ) {
      if (Gf(QZ)) try {
        window[QZ].setItem(ZZ, fZ)
      } catch (aZ) {}
    }

    function Qf(ZZ, fZ) {
      Gf(fZ) && window[fZ].removeItem(ZZ)
    }
    const af = BZ(jZ),
      sf = BZ(wZ);

    function Gf(ZZ) {
      return ZZ === jZ ? af : ZZ === wZ && sf
    }

    function pf(ZZ) {
      return pf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
        return typeof ZZ
      } : function(ZZ) {
        return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
      }, pf(ZZ)
    }

    function yf(ZZ) {
      var fZ = function(ZZ, fZ) {
        if ("object" != pf(ZZ) || !ZZ) return ZZ;
        var QZ = ZZ[Symbol.toPrimitive];
        if (void 0 !== QZ) {
          var aZ = QZ.call(ZZ, fZ || "default");
          if ("object" != pf(aZ)) return aZ;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === fZ ? String : Number)(ZZ)
      }(ZZ, "string");
      return "symbol" == pf(fZ) ? fZ : fZ + ""
    }

    function rf(ZZ, fZ, QZ) {
      return (fZ = yf(fZ)) in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }

    function Nf(ZZ, fZ) {
      var QZ = Object.keys(ZZ);
      if (Object.getOwnPropertySymbols) {
        var aZ = Object.getOwnPropertySymbols(ZZ);
        fZ && (aZ = aZ.filter((function(fZ) {
          return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
        }))), QZ.push.apply(QZ, aZ)
      }
      return QZ
    }

    function gf(ZZ) {
      for (var fZ = 1; fZ < arguments.length; fZ++) {
        var QZ = null != arguments[fZ] ? arguments[fZ] : {};
        fZ % 2 ? Nf(Object(QZ), !0).forEach((function(fZ) {
          rf(ZZ, fZ, QZ[fZ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : Nf(Object(QZ)).forEach((function(fZ) {
          Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
        }))
      }
      return ZZ
    }

    function If() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uZ;
      var fZ, QZ, aZ;
      const sZ = ZZ.config.sessionTracking,
        GZ = null !== (fZ = null !== (QZ = null === sZ || void 0 === sZ || null === (aZ = sZ.sampler) || void 0 === aZ ? void 0 : aZ.call(sZ, {
          metas: ZZ.metas.value
        })) && void 0 !== QZ ? QZ : null === sZ || void 0 === sZ ? void 0 : sZ.samplingRate) && void 0 !== fZ ? fZ : 1,
        pZ = "number" === typeof GZ ? function(ZZ) {
          return Math.min(1, Math.max(0, ZZ))
        }(GZ) : 0;
      if (!(pZ > 0)) return !1;
      if (1 === pZ) return !0;
      try {
        const ZZ = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.getRandomValues)) {
          const fZ = new Uint32Array(1);
          return ZZ.getRandomValues(fZ), fZ[0] / Math.pow(2, 32) < pZ
        }
      } catch (yZ) {}
      return Math.random() < pZ
    }

    function Cf() {
      return Date.now()
    }

    function Kf() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function vf() {
      return (new Date).toISOString()
    }

    function uf(ZZ) {
      return new Date(ZZ).toISOString()
    }
    const qf = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function zf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const fZ = new Uint32Array(ZZ),
        QZ = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === QZ || void 0 === QZ ? void 0 : QZ.getRandomValues) QZ.getRandomValues(fZ);
      else
        for (let sZ = 0; sZ < ZZ; sZ++) fZ[sZ] = Math.floor(4294967296 * Math.random());
      let aZ = "";
      for (let sZ = 0; sZ < ZZ; sZ++) aZ += qf[fZ[sZ] % 59];
      return aZ
    }

    function hf(ZZ, fZ) {
      if (ZZ === fZ) return !0;
      if (zZ(ZZ, "number") && isNaN(ZZ)) return zZ(fZ, "number") && isNaN(fZ);
      const QZ = MZ(ZZ),
        aZ = MZ(fZ);
      if (QZ !== aZ) return !1;
      if (QZ && aZ) {
        const QZ = ZZ.length;
        if (QZ !== fZ.length) return !1;
        for (let aZ = QZ; 0 !== aZ--;)
          if (!hf(ZZ[aZ], fZ[aZ])) return !1;
        return !0
      }
      const sZ = LZ(ZZ),
        GZ = LZ(fZ);
      if (sZ !== GZ) return !1;
      if (ZZ && fZ && sZ && GZ) {
        const QZ = Object.keys(ZZ),
          aZ = Object.keys(fZ);
        if (QZ.length !== aZ.length) return !1;
        for (let ZZ of QZ)
          if (!aZ.includes(ZZ)) return !1;
        for (let sZ of QZ)
          if (!hf(ZZ[sZ], fZ[sZ])) return !1;
        return !0
      }
      return !1
    }
    const of = "click", nf = "navigation", Jf = "view_changed", bf = "session_start", Af = "session_resume", Wf = "session_extend", Sf = "service_name_override", Lf = "route_change";

    function ef() {
      let {
        sessionId: ZZ,
        started: fZ,
        lastActivity: QZ,
        isSampled: aZ = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, sZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uZ;
      var GZ;
      const pZ = Cf(),
        yZ = null === (GZ = sZ.config) || void 0 === GZ || null === (GZ = GZ.sessionTracking) || void 0 === GZ ? void 0 : GZ.generateSessionId;
      return null == ZZ && (ZZ = "function" === typeof yZ ? yZ() : zf()), {
        sessionId: ZZ,
        lastActivity: null !== QZ && void 0 !== QZ ? QZ : pZ,
        started: null !== fZ && void 0 !== fZ ? fZ : pZ,
        isSampled: aZ
      }
    }

    function Mf(ZZ) {
      if (null == ZZ) return !1;
      const fZ = Cf();
      return fZ - ZZ.started < 144e5 && fZ - ZZ.lastActivity < pZ
    }

    function Xf(ZZ) {
      let {
        fetchUserSession: fZ,
        storeUserSession: QZ,
        adoptSession: aZ,
        updateInterval: sZ = 0
      } = ZZ, yZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uZ, rZ = 0;
      return function() {
        let {
          forceSessionExtend: ZZ = !1,
          refreshActivity: NZ = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var gZ, IZ;
        if (!fZ || !QZ) return;
        const CZ = Cf();
        if (!ZZ && CZ < rZ && rZ - CZ <= sZ) return;
        const KZ = yZ.config.sessionTracking,
          vZ = null === KZ || void 0 === KZ ? void 0 : KZ.persistent;
        if (vZ && !af || !vZ && !sf) return;
        const uZ = fZ();
        if (rZ = Math.min(CZ + sZ, (null !== (gZ = null === uZ || void 0 === uZ ? void 0 : uZ.started) && void 0 !== gZ ? gZ : CZ) + GZ, (null !== (IZ = null === uZ || void 0 === uZ ? void 0 : uZ.lastActivity) && void 0 !== IZ ? IZ : CZ) + pZ), !1 === ZZ && Mf(uZ)) {
          var qZ;
          NZ && QZ(gf(gf({}, uZ), {}, {
            lastActivity: CZ
          }));
          const ZZ = null === (qZ = yZ.metas.value.session) || void 0 === qZ ? void 0 : qZ.id;
          null != aZ && null != uZ.sessionMeta && uZ.sessionId !== ZZ && aZ(uZ.sessionMeta)
        } else {
          var zZ, hZ, oZ;
          let ZZ = Ef(ef({
            isSampled: If(yZ)
          }, yZ), uZ, yZ);
          rZ = CZ + sZ, QZ(ZZ), null === (zZ = yZ.api) || void 0 === zZ || zZ.setSession(ZZ.sessionMeta), null === KZ || void 0 === KZ || null === (hZ = KZ.onSessionChange) || void 0 === hZ || hZ.call(KZ, null !== (oZ = null === uZ || void 0 === uZ ? void 0 : uZ.sessionMeta) && void 0 !== oZ ? oZ : null, ZZ.sessionMeta)
        }
      }
    }

    function df(ZZ) {
      let fZ, {
          fetchUserSession: QZ,
          storeUserSession: aZ,
          updateInterval: sZ = 0
        } = ZZ,
        GZ = 0;
      return ZZ => {
        const pZ = Cf();
        if (ZZ === fZ && pZ < GZ && GZ - pZ <= sZ) return;
        fZ = ZZ, GZ = pZ + sZ;
        const yZ = QZ();
        (null === yZ || void 0 === yZ ? void 0 : yZ.sessionId) === ZZ && Mf(yZ) && aZ(gf(gf({}, yZ), {}, {
          lastActivity: pZ
        }))
      }
    }

    function Ef(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uZ;
      var aZ, sZ, GZ, pZ, yZ, rZ;
      const NZ = gf(gf({}, ZZ), {}, {
          sessionMeta: {
            id: ZZ.sessionId,
            attributes: Hf(gf(gf(gf({}, null === (aZ = QZ.config.sessionTracking) || void 0 === aZ || null === (aZ = aZ.session) || void 0 === aZ ? void 0 : aZ.attributes), null !== (sZ = null === (GZ = QZ.metas.value.session) || void 0 === GZ ? void 0 : GZ.attributes) && void 0 !== sZ ? sZ : {}), {}, {
              isSampled: ZZ.isSampled.toString()
            }))
          }
        }),
        gZ = null !== (pZ = null === (yZ = QZ.metas.value.session) || void 0 === yZ ? void 0 : yZ.overrides) && void 0 !== pZ ? pZ : null === fZ || void 0 === fZ || null === (rZ = fZ.sessionMeta) || void 0 === rZ ? void 0 : rZ.overrides;
      RZ(gZ) || (NZ.sessionMeta.overrides = gZ);
      const IZ = null === fZ || void 0 === fZ ? void 0 : fZ.sessionId;
      return null != IZ && (NZ.sessionMeta.attributes.previousSession = IZ), NZ
    }

    function tf(ZZ) {
      let {
        fetchUserSession: fZ,
        storeUserSession: QZ
      } = ZZ, aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uZ, sZ = !1;
      return function(ZZ) {
        if (sZ) return;
        const GZ = ZZ.session,
          pZ = fZ();
        let yZ = null === GZ || void 0 === GZ ? void 0 : GZ.id;
        const rZ = null === GZ || void 0 === GZ ? void 0 : GZ.attributes,
          NZ = null === GZ || void 0 === GZ ? void 0 : GZ.overrides,
          gZ = null === pZ || void 0 === pZ ? void 0 : pZ.sessionMeta,
          IZ = null === gZ || void 0 === gZ ? void 0 : gZ.overrides,
          CZ = !!NZ && !hf(NZ, IZ),
          KZ = !!rZ && !hf(rZ, null === gZ || void 0 === gZ ? void 0 : gZ.attributes);
        if (GZ && yZ !== (null === pZ || void 0 === pZ ? void 0 : pZ.sessionId) || KZ || CZ) {
          var vZ, uZ;
          const ZZ = null != pZ && yZ === pZ.sessionId,
            fZ = Ef(ZZ ? pZ : ef({
              sessionId: yZ,
              isSampled: If(aZ)
            }, aZ), pZ, aZ),
            GZ = null === pZ || void 0 === pZ || null === (vZ = pZ.sessionMeta) || void 0 === vZ || null === (vZ = vZ.attributes) || void 0 === vZ ? void 0 : vZ.previousSession;
          ZZ && null != GZ && GZ !== fZ.sessionId && (fZ.sessionMeta.attributes.previousSession = GZ), (null === (uZ = fZ.sessionMeta.attributes) || void 0 === uZ ? void 0 : uZ.previousSession) === fZ.sessionId && delete fZ.sessionMeta.attributes.previousSession, QZ(fZ),
            function(ZZ, fZ) {
              let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var sZ, GZ, pZ;
              if (!fZ) return;
              const yZ = QZ.serviceName,
                rZ = null !== (sZ = null !== (GZ = aZ.serviceName) && void 0 !== GZ ? GZ : null === (pZ = ZZ.metas.value.app) || void 0 === pZ ? void 0 : pZ.name) && void 0 !== sZ ? sZ : "";
              yZ && yZ !== rZ && ZZ.api.pushEvent(Sf, {
                serviceName: yZ,
                previousServiceName: rZ
              })
            }(aZ, CZ, NZ, IZ), sZ = !0;
          try {
            aZ.api.setSession(fZ.sessionMeta)
          } finally {
            sZ = !1
          }
        }
      }
    }

    function Hf(ZZ) {
      const fZ = {};
      for (const QZ of Object.keys(ZZ)) {
        const aZ = ZZ[QZ];
        void 0 !== aZ && (fZ[QZ] = aZ)
      }
      return fZ
    }

    function Pf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ZZ && void 0 !== ZZ ? ZZ : {}, function() {
        const ZZ = new WeakSet;
        return function(fZ, QZ) {
          if (LZ(QZ) && null !== QZ) {
            if (ZZ.has(QZ)) return null;
            ZZ.add(QZ)
          }
          return QZ
        }
      }())
    }

    function Uf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const fZ = {};
      for (const [QZ, aZ] of Object.entries(ZZ)) fZ[QZ] = LZ(aZ) && null !== aZ ? Pf(aZ) : String(aZ);
      return fZ
    }
    var kf = class ZZ {
      constructor() {
        var fZ = this;
        let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uZ;
        this.context = QZ, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ZZ => {
          this.adopting = !0;
          try {
            var fZ;
            null === (fZ = this.context.api) || void 0 === fZ || fZ.setSession(ZZ)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ZZ = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return fZ.updateUserSession({
            refreshActivity: ZZ
          })
        }, this.recordActivity = df({
          fetchUserSession: ZZ.fetchUserSession,
          storeUserSession: ZZ.storeUserSession,
          updateInterval: yZ
        }), this.updateUserSession = Xf({
          fetchUserSession: ZZ.fetchUserSession,
          storeUserSession: ZZ.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: yZ
        }, QZ), this.init()
      }
      static removeUserSession() {
        Qf(sZ, ZZ.storageTypeLocal)
      }
      static storeUserSession(fZ) {
        ff(sZ, Pf(fZ), ZZ.storageTypeLocal)
      }
      static fetchUserSession() {
        const fZ = Zf(sZ, ZZ.storageTypeLocal);
        return fZ ? JSON.parse(fZ) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ZZ;
            this.updateSession({
              refreshActivity: !1
            });
            const fZ = null === (ZZ = this.context.api) || void 0 === ZZ || null === (ZZ = ZZ.getSession()) || void 0 === ZZ ? void 0 : ZZ.id;
            fZ && this.recordActivity(fZ)
          }
        })), this.context.metas.addListener(tf({
          fetchUserSession: ZZ.fetchUserSession,
          storeUserSession: ZZ.storeUserSession
        }, this.context))
      }
    };
    kf.storageTypeLocal = jZ;
    var Vf = class ZZ {
      constructor() {
        var fZ = this;
        let QZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uZ;
        this.context = QZ, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ZZ = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return fZ.updateUserSession({
            refreshActivity: ZZ
          })
        }, this.recordActivity = df({
          fetchUserSession: ZZ.fetchUserSession,
          storeUserSession: ZZ.storeUserSession,
          updateInterval: yZ
        }), this.updateUserSession = Xf({
          fetchUserSession: ZZ.fetchUserSession,
          storeUserSession: ZZ.storeUserSession,
          updateInterval: yZ
        }, QZ), this.init()
      }
      static removeUserSession() {
        Qf(sZ, ZZ.storageTypeSession)
      }
      static storeUserSession(fZ) {
        ff(sZ, Pf(fZ), ZZ.storageTypeSession)
      }
      static fetchUserSession() {
        const fZ = Zf(sZ, ZZ.storageTypeSession);
        return fZ ? JSON.parse(fZ) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ZZ;
            this.updateSession({
              refreshActivity: !1
            });
            const fZ = null === (ZZ = this.context.api) || void 0 === ZZ || null === (ZZ = ZZ.getSession()) || void 0 === ZZ ? void 0 : ZZ.id;
            fZ && this.recordActivity(fZ)
          }
        })), this.context.metas.addListener(tf({
          fetchUserSession: ZZ.fetchUserSession,
          storeUserSession: ZZ.storeUserSession
        }, this.context))
      }
    };
    Vf.storageTypeSession = wZ;
    const Df = new WeakMap;

    function Yf(ZZ) {
      let fZ = Df.get(ZZ);
      if (!fZ) {
        let QZ = [],
          aZ = [];
        fZ = {
          addSessionUpdateListener: ZZ => {
            QZ.push(ZZ)
          },
          removeSessionUpdateListener: ZZ => {
            QZ = QZ.filter((fZ => fZ !== ZZ))
          },
          notifySessionUpdate: ZZ => {
            QZ.forEach((fZ => fZ(ZZ)))
          },
          shouldCapture: () => aZ.every((ZZ => ZZ())),
          addCaptureFilter: ZZ => {
            aZ.push(ZZ)
          },
          removeCaptureFilter: ZZ => {
            aZ = aZ.filter((fZ => fZ !== ZZ))
          }
        }, Df.set(ZZ, fZ)
      }
      return fZ
    }
    var Of = class {
      constructor(ZZ, fZ, QZ) {
        this.metas = ZZ, this.transports = fZ, this.onActivate = QZ, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ZZ => {
          var fZ, QZ, aZ;
          const sZ = this.pending;
          var GZ, pZ;
          if ("overrides" === ZZ.type) return void(this.pending = {
            reset: null !== (GZ = null === sZ || void 0 === sZ ? void 0 : sZ.reset) && void 0 !== GZ && GZ,
            inheritOverrides: null === (pZ = null === sZ || void 0 === sZ ? void 0 : sZ.inheritOverrides) || void 0 === pZ || pZ,
            session: gf(gf({}, null === sZ || void 0 === sZ ? void 0 : sZ.session), {}, {
              overrides: gf(gf({}, null === sZ || void 0 === sZ ? void 0 : sZ.session.overrides), ZZ.overrides)
            })
          });
          const yZ = ZZ.session,
            rZ = RZ(yZ) || null != yZ && "id" in yZ && !yZ.id,
            NZ = null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.overrides) && void 0 !== fZ ? fZ : null === sZ || void 0 === sZ ? void 0 : sZ.session.overrides;
          this.pending = {
            reset: rZ || !(null === yZ || void 0 === yZ ? void 0 : yZ.id) && null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.reset) && void 0 !== QZ && QZ,
            inheritOverrides: !(!ZZ.overrides && void 0 !== (null === yZ || void 0 === yZ ? void 0 : yZ.overrides)) && (null === (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.inheritOverrides) || void 0 === aZ || aZ),
            session: {
              id: null === yZ || void 0 === yZ ? void 0 : yZ.id,
              attributes: (null === yZ || void 0 === yZ ? void 0 : yZ.attributes) && gf({}, yZ.attributes),
              overrides: ZZ.overrides ? gf(gf({}, null === sZ || void 0 === sZ ? void 0 : sZ.session.overrides), ZZ.overrides) : NZ && gf({}, NZ)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ZZ, fZ;
        this.waiting = !0, Yf(this.metas).addSessionUpdateListener(this.recordUpdate), Yf(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ZZ = (fZ = this.metas).addCaptureListener) || void 0 === ZZ || ZZ.call(fZ, this.activate), this.activate()
      }
      destroy() {
        var ZZ, fZ;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Yf(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ZZ = (fZ = this.metas).removeCaptureListener) || void 0 === ZZ || ZZ.call(fZ, this.activate), Yf(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Ff(ZZ) {
      return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.persistent) ? kf : Vf
    }

    function Tf() {}
    let Rf = function(ZZ) {
      return ZZ[ZZ.OFF = 0] = "OFF", ZZ[ZZ.ERROR = 1] = "ERROR", ZZ[ZZ.WARN = 2] = "WARN", ZZ[ZZ.INFO = 3] = "INFO", ZZ[ZZ.VERBOSE = 4] = "VERBOSE", ZZ
    }({});
    const mf = {
        debug: Tf,
        error: Tf,
        info: Tf,
        prefix: "Faro",
        warn: Tf
      },
      lf = 1;

    function xf(ZZ) {
      return xf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
        return typeof ZZ
      } : function(ZZ) {
        return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
      }, xf(ZZ)
    }

    function wf(ZZ) {
      var fZ = function(ZZ, fZ) {
        if ("object" != xf(ZZ) || !ZZ) return ZZ;
        var QZ = ZZ[Symbol.toPrimitive];
        if (void 0 !== QZ) {
          var aZ = QZ.call(ZZ, fZ || "default");
          if ("object" != xf(aZ)) return aZ;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === fZ ? String : Number)(ZZ)
      }(ZZ, "string");
      return "symbol" == xf(fZ) ? fZ : fZ + ""
    }

    function jf(ZZ, fZ, QZ) {
      return (fZ = wf(fZ)) in ZZ ? Object.defineProperty(ZZ, fZ, {
        value: QZ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ZZ[fZ] = QZ, ZZ
    }

    function Bf(ZZ, fZ) {
      var QZ = Object.keys(ZZ);
      if (Object.getOwnPropertySymbols) {
        var aZ = Object.getOwnPropertySymbols(ZZ);
        fZ && (aZ = aZ.filter((function(fZ) {
          return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
        }))), QZ.push.apply(QZ, aZ)
      }
      return QZ
    }

    function ZQ(ZZ) {
      for (var fZ = 1; fZ < arguments.length; fZ++) {
        var QZ = null != arguments[fZ] ? arguments[fZ] : {};
        fZ % 2 ? Bf(Object(QZ), !0).forEach((function(fZ) {
          jf(ZZ, fZ, QZ[fZ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : Bf(Object(QZ)).forEach((function(fZ) {
          Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
        }))
      }
      return ZZ
    }
    const fQ = ZQ({}, console);
    var QQ = class {
        constructor() {
          this.unpatchedConsole = fQ, this.internalLogger = mf, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          this.internalLogger.debug(`${this.name}\n`, ...fZ)
        }
        logInfo() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          this.internalLogger.info(`${this.name}\n`, ...fZ)
        }
        logWarn() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          this.internalLogger.warn(`${this.name}\n`, ...fZ)
        }
        logError() {
          for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
          this.internalLogger.error(`${this.name}\n`, ...fZ)
        }
      },
      aQ = class extends QQ {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const sQ = "2.12.1";
    var GQ = class extends aQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = sQ, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ZZ) {
        var fZ;
        const QZ = ZZ.session;
        if (QZ && QZ.id !== (null === (fZ = this.notifiedSession) || void 0 === fZ ? void 0 : fZ.id)) {
          var aZ;
          if (this.isAdoptingSession()) return void(this.notifiedSession = QZ);
          if (this.notifiedSession && this.notifiedSession.id === (null === (aZ = QZ.attributes) || void 0 === aZ ? void 0 : aZ.previousSession)) return this.api.pushEvent(Wf, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = QZ);
          this.notifiedSession = QZ, this.api.pushEvent(bf, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ZZ, fZ, QZ) {
        const aZ = null === QZ || void 0 === QZ ? void 0 : QZ.session;
        let sZ, GZ, pZ = ZZ.fetchUserSession();
        if (fZ.persistent && fZ.maxSessionPersistenceTime && pZ) {
          const ZZ = Cf();
          pZ.lastActivity < ZZ - fZ.maxSessionPersistenceTime && (kf.removeUserSession(), pZ = null)
        }
        const yZ = Mf(pZ);
        if ((null === QZ || void 0 === QZ ? void 0 : QZ.reset) || !yZ || (null === aZ || void 0 === aZ ? void 0 : aZ.id) && aZ.id !== (null === pZ || void 0 === pZ ? void 0 : pZ.sessionId)) {
          var rZ, NZ, gZ, IZ, CZ, KZ;
          GZ = ef({
            sessionId: (null === QZ || void 0 === QZ ? void 0 : QZ.reset) ? void 0 : null !== (rZ = null === aZ || void 0 === aZ ? void 0 : aZ.id) && void 0 !== rZ ? rZ : null === (NZ = fZ.session) || void 0 === NZ ? void 0 : NZ.id,
            isSampled: If(this)
          }, this);
          const ZZ = GZ.sessionId,
            vZ = QZ && yZ ? null === pZ || void 0 === pZ || null === (gZ = pZ.sessionMeta) || void 0 === gZ ? void 0 : gZ.overrides : void 0,
            uZ = vZ ? gf(gf({}, null === (IZ = fZ.session) || void 0 === IZ ? void 0 : IZ.overrides), vZ) : null === (CZ = fZ.session) || void 0 === CZ ? void 0 : CZ.overrides;
          GZ.sessionMeta = gf({
            id: ZZ,
            attributes: gf({
              isSampled: GZ.isSampled.toString()
            }, null === (KZ = fZ.session) || void 0 === KZ ? void 0 : KZ.attributes)
          }, uZ ? {
            overrides: uZ
          } : {}), sZ = bf
        } else {
          var vZ, uZ;
          const ZZ = null === pZ || void 0 === pZ ? void 0 : pZ.sessionId;
          GZ = ef({
            sessionId: ZZ,
            isSampled: pZ.isSampled || !1,
            started: null === pZ || void 0 === pZ ? void 0 : pZ.started
          }, this);
          const QZ = null === pZ || void 0 === pZ ? void 0 : pZ.sessionMeta,
            aZ = gf(gf({}, null === (vZ = fZ.session) || void 0 === vZ ? void 0 : vZ.overrides), null === QZ || void 0 === QZ ? void 0 : QZ.overrides);
          GZ.sessionMeta = gf(gf({}, fZ.session), {}, {
            id: ZZ,
            attributes: gf(gf(gf({}, null === (uZ = fZ.session) || void 0 === uZ ? void 0 : uZ.attributes), null === QZ || void 0 === QZ ? void 0 : QZ.attributes), {}, {
              isSampled: GZ.isSampled.toString()
            }),
            overrides: aZ
          }), sZ = Af
        }
        var qZ;
        if (aZ && (GZ.sessionMeta = gf(gf({}, GZ.sessionMeta), {}, {
            attributes: gf(gf(gf({}, null === (qZ = GZ.sessionMeta) || void 0 === qZ ? void 0 : qZ.attributes), aZ.attributes), {}, {
              isSampled: GZ.isSampled.toString()
            })
          }), aZ.overrides)) {
          const ZZ = (null === QZ || void 0 === QZ ? void 0 : QZ.inheritOverrides) ? gf(gf({}, GZ.sessionMeta.overrides), aZ.overrides) : aZ.overrides;
          Object.keys(ZZ).length > 0 ? GZ.sessionMeta.overrides = ZZ : delete GZ.sessionMeta.overrides
        }
        return {
          initialSession: GZ,
          lifecycleType: sZ
        }
      }
      registerBeforeSendHook(ZZ) {
        var fZ;
        this.beforeSendHook = fZ => {
          var QZ, aZ;
          const sZ = null === (QZ = fZ.meta.session) || void 0 === QZ ? void 0 : QZ.id;
          sZ && !this.transports.isPaused() && ZZ(sZ);
          const GZ = null === (aZ = fZ.meta.session) || void 0 === aZ ? void 0 : aZ.attributes;
          if (GZ && "true" === (null === GZ || void 0 === GZ ? void 0 : GZ.isSampled)) {
            var pZ;
            let ZZ = JSON.parse(JSON.stringify(fZ));
            const QZ = null === (pZ = ZZ.meta.session) || void 0 === pZ ? void 0 : pZ.attributes;
            var yZ;
            if (null === QZ || void 0 === QZ || delete QZ.isSampled, 0 === Object.keys(null !== QZ && void 0 !== QZ ? QZ : {}).length) null === (yZ = ZZ.meta.session) || void 0 === yZ || delete yZ.attributes;
            return ZZ
          }
          return null
        }, null === (fZ = this.transports) || void 0 === fZ || fZ.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ZZ;
        this.logDebug("init session instrumentation");
        const fZ = document.prerendering;
        var QZ;
        if ((null === (ZZ = this.config.sessionTracking) || void 0 === ZZ ? void 0 : ZZ.enabled) && (fZ || this.prerenderSession)) return null !== (QZ = this.prerenderSession) && void 0 !== QZ || (this.prerenderSession = new Of(this.metas, this.transports, (ZZ => {
          this.prerenderSession = void 0, this.initializeSession(ZZ)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ZZ) {
        const fZ = this.config.sessionTracking;
        if (null === fZ || void 0 === fZ ? void 0 : fZ.enabled) {
          var QZ, aZ;
          const sZ = Ff(fZ),
            GZ = new sZ(this);
          this.isAdoptingSession = GZ.isAdopting, this.registerBeforeSendHook(GZ.recordActivity);
          const {
            initialSession: pZ,
            lifecycleType: yZ
          } = this.createInitialSession(sZ, fZ, ZZ);
          sZ.storeUserSession(pZ);
          const rZ = pZ.sessionMeta;
          this.notifiedSession = rZ, this.api.setSession(rZ), this.captureListener = () => {
            this.transports.isPaused() || GZ.updateSession({
              refreshActivity: !1
            })
          }, null === (QZ = (aZ = this.metas).addCaptureListener) || void 0 === QZ || QZ.call(aZ, this.captureListener), yZ === bf && this.api.pushEvent(bf, {}, void 0, {
            skipDedupe: !0
          }), yZ === Af && this.api.pushEvent(Af, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ZZ, fZ, QZ;
        (null === (ZZ = this.prerenderSession) || void 0 === ZZ || ZZ.destroy(), this.captureListener) && (null === (fZ = (QZ = this.metas).removeCaptureListener) || void 0 === fZ || fZ.call(QZ, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function pQ(ZZ, fZ, QZ, aZ) {
      const sZ = {
        filename: ZZ || document.location.href,
        function: fZ || "?"
      };
      return void 0 !== QZ && (sZ.lineno = QZ), void 0 !== aZ && (sZ.colno = aZ), sZ
    }
    const yQ = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      rQ = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      NQ = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      gQ = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      IQ = "safari-extension",
      CQ = "safari-web-extension",
      KQ = /Minified React error #\d+;/i;

    function vQ(ZZ, fZ) {
      const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.includes(IQ),
        aZ = !QZ && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.includes("safari-web-extension"));
      return QZ || aZ ? [(null === ZZ || void 0 === ZZ ? void 0 : ZZ.includes("@")) ? ZZ.split("@")[0] : ZZ, QZ ? `${IQ}:${fZ}` : `${CQ}:${fZ}`] : [ZZ, fZ]
    }
    const uQ = 1024;

    function qQ(ZZ) {
      let fZ = [];
      ZZ.stacktrace ? fZ = ZZ.stacktrace.split("\n").filter(((ZZ, fZ) => fZ % 2 === 0)) : ZZ.stack && (fZ = ZZ.stack.split("\n"));
      const QZ = fZ.reduce(((fZ, QZ, aZ) => {
        if (QZ.length > uQ) return fZ;
        let sZ, GZ, pZ, yZ, rZ;
        if (sZ = yQ.exec(QZ)) {
          if (GZ = sZ[1], pZ = sZ[2], yZ = sZ[3], rZ = sZ[4], null === pZ || void 0 === pZ ? void 0 : pZ.startsWith("eval")) {
            const ZZ = rQ.exec(pZ);
            ZZ && (pZ = ZZ[1], yZ = ZZ[2], rZ = ZZ[3])
          }
          pZ = (null === pZ || void 0 === pZ ? void 0 : pZ.startsWith("address at ")) ? pZ.substring(11) : pZ, [GZ, pZ] = vQ(GZ, pZ)
        } else if (sZ = NQ.exec(QZ)) {
          if (GZ = sZ[1], pZ = sZ[3], yZ = sZ[4], rZ = sZ[5], pZ && pZ.includes(" > eval")) {
            const ZZ = gQ.exec(pZ);
            ZZ && (GZ = GZ || "eval", pZ = ZZ[1], yZ = ZZ[2])
          } else 0 === aZ && !rZ && bZ(ZZ.columnNumber) && (rZ = String(ZZ.columnNumber + 1));
          [GZ, pZ] = vQ(GZ, pZ)
        }
        return (pZ || GZ) && fZ.push(pQ(pZ, GZ, yZ ? Number(yZ) : void 0, rZ ? Number(rZ) : void 0)), fZ
      }), []);
      return KQ.test(ZZ.message) ? QZ.slice(1) : QZ
    }

    function zQ(ZZ) {
      return {
        frames: qQ(ZZ)
      }
    }
    const hQ = "http-request-start",
      oQ = "http-request-end";
    var nQ = class ZZ {
      constructor() {
        this.subscribers = []
      }
      subscribe(ZZ) {
        return this.subscribers.push(ZZ), {
          unsubscribe: () => this.unsubscribe(ZZ)
        }
      }
      unsubscribe(ZZ) {
        this.subscribers = this.subscribers.filter((fZ => fZ !== ZZ))
      }
      notify(ZZ) {
        this.subscribers.forEach((fZ => fZ(ZZ)))
      }
      first() {
        const fZ = new ZZ,
          QZ = ZZ => {
            fZ.notify(ZZ), aZ.unsubscribe()
          },
          aZ = this.subscribe(QZ),
          sZ = fZ.unsubscribe.bind(fZ);
        return this.withUnsubscribeOverride(fZ, sZ, QZ)
      }
      takeWhile(fZ) {
        const QZ = new ZZ,
          aZ = ZZ => {
            fZ(ZZ) ? QZ.notify(ZZ) : QZ.unsubscribe(aZ)
          };
        this.subscribe(aZ);
        const sZ = QZ.unsubscribe.bind(QZ);
        return this.withUnsubscribeOverride(QZ, sZ, aZ)
      }
      filter(fZ) {
        const QZ = new ZZ,
          aZ = ZZ => {
            fZ(ZZ) && QZ.notify(ZZ)
          };
        this.subscribe(aZ);
        const sZ = QZ.unsubscribe.bind(QZ);
        return this.withUnsubscribeOverride(QZ, sZ, aZ)
      }
      merge() {
        const fZ = new ZZ,
          QZ = [];
        for (var aZ = arguments.length, sZ = new Array(aZ), GZ = 0; GZ < aZ; GZ++) sZ[GZ] = arguments[GZ];
        sZ.forEach((ZZ => {
          const aZ = ZZ.subscribe((ZZ => {
            fZ.notify(ZZ)
          }));
          QZ.push(aZ)
        }));
        const pZ = fZ.unsubscribeAll.bind(fZ);
        return fZ.unsubscribe = () => {
          QZ.forEach((ZZ => ZZ.unsubscribe())), pZ()
        }, fZ
      }
      withUnsubscribeOverride(ZZ, fZ, QZ) {
        return ZZ.unsubscribe = ZZ => {
          fZ(ZZ), this.unsubscribe(QZ)
        }, ZZ
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let JQ = function(ZZ) {
      return ZZ.TRACE = "trace", ZZ.DEBUG = "debug", ZZ.INFO = "info", ZZ.LOG = "log", ZZ.WARN = "warn", ZZ.ERROR = "error", ZZ
    }({});
    const cQ = "log",
      bQ = ["trace", "debug", "info", "log", "warn", "error"];
    let AQ, WQ = !1;
    const SQ = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      LQ = "Error",
      eQ = ZZ => ZZ.map((ZZ => LZ(ZZ) ? Pf(ZZ) : String(ZZ))).join(" ");

    function MQ(ZZ) {
      let fZ, QZ, aZ, sZ, GZ = [];
      if (UZ(ZZ) && ZZ.error) fZ = ZZ.error.message, QZ = ZZ.error.name, GZ = qQ(ZZ.error);
      else if ((aZ = kZ(ZZ)) || VZ(ZZ)) {
        const {
          name: sZ,
          message: GZ
        } = ZZ;
        QZ = null !== sZ && void 0 !== sZ ? sZ : aZ ? "DOMError" : "DOMException", fZ = GZ ? `${QZ}: ${GZ}` : QZ
      } else PZ(ZZ) ? (QZ = ZZ.name, fZ = ZZ.message, GZ = qQ(ZZ)) : (LZ(ZZ) || (sZ = iZ(ZZ))) && (QZ = sZ ? ZZ.constructor.name : void 0, fZ = `Non-Error exception captured with keys: ${Object.keys(ZZ)}`);
      return [fZ, QZ, GZ]
    }

    function XQ(ZZ) {
      const [fZ, QZ, aZ, sZ, GZ] = ZZ;
      let pZ, yZ, rZ = [];
      const NZ = cZ(fZ),
        gZ = pQ(QZ, "?", aZ, sZ);
      return GZ || !NZ ? ([pZ, yZ, rZ] = MQ(null !== GZ && void 0 !== GZ ? GZ : fZ), 0 === rZ.length && (rZ = [gZ])) : NZ && ([pZ, yZ] = function(ZZ) {
        var fZ, QZ;
        const aZ = ZZ.match(SQ),
          sZ = null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== fZ ? fZ : LQ;
        return [null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ[2]) && void 0 !== QZ ? QZ : ZZ, sZ]
      }(fZ), rZ = [gZ]), {
        value: pZ,
        type: yZ,
        stackFrames: rZ
      }
    }

    function dQ(ZZ, fZ) {
      return PZ(ZZ[0]) ? XQ(ZZ) : {
        value: fZ(ZZ)
      }
    }
    const EQ = ZZ => ZZ.map((ZZ => {
      try {
        return String(ZZ)
      } catch (fZ) {
        return ""
      }
    })).join(" ");
    var tQ = class ZZ extends aQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = sQ, this.errorSerializer = EQ
      }
      initialize() {
        var fZ, QZ;
        const aZ = this.config.consoleInstrumentation,
          sZ = (null === aZ || void 0 === aZ ? void 0 : aZ.serializeErrors) || !!(null === aZ || void 0 === aZ ? void 0 : aZ.errorSerializer);
        this.errorSerializer = sZ ? null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.errorSerializer) && void 0 !== fZ ? fZ : eQ : EQ;
        const GZ = null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.disabledLevels) && void 0 !== QZ ? QZ : ZZ.defaultDisabledLevels,
          pZ = function(ZZ) {
            if (AQ || (AQ = new nQ), !WQ) {
              const fZ = null !== ZZ && void 0 !== ZZ ? ZZ : fQ;
              bQ.forEach((ZZ => {
                console[ZZ] = function() {
                  for (var QZ, aZ = arguments.length, sZ = new Array(aZ), GZ = 0; GZ < aZ; GZ++) sZ[GZ] = arguments[GZ];
                  AQ.notify({
                    type: "console",
                    level: ZZ,
                    args: sZ
                  }), null === (QZ = fZ[ZZ]) || void 0 === QZ || QZ.apply(console, sZ)
                }
              })), WQ = !0
            }
            return AQ
          }(this.unpatchedConsole);
        this.subscription = pZ.subscribe((fZ => {
          let {
            level: QZ,
            args: sZ
          } = fZ;
          if (!GZ.includes(QZ)) try {
            if (QZ !== JQ.ERROR || (null === aZ || void 0 === aZ ? void 0 : aZ.consoleErrorAsLog))
              if (QZ === JQ.ERROR && (null === aZ || void 0 === aZ ? void 0 : aZ.consoleErrorAsLog)) {
                const {
                  value: fZ,
                  type: aZ,
                  stackFrames: GZ
                } = dQ(sZ, this.errorSerializer);
                this.api.pushLog(fZ ? [ZZ.consoleErrorPrefix + fZ] : sZ, {
                  level: QZ,
                  context: {
                    value: null !== fZ && void 0 !== fZ ? fZ : "",
                    type: null !== aZ && void 0 !== aZ ? aZ : "",
                    stackFrames: (null === GZ || void 0 === GZ ? void 0 : GZ.length) ? eQ(GZ) : ""
                  }
                })
              } else this.api.pushLog(sZ, {
                level: QZ
              });
            else {
              const {
                value: fZ,
                type: QZ,
                stackFrames: aZ
              } = dQ(sZ, this.errorSerializer);
              if (fZ && !QZ && !aZ) return void this.api.pushError(new Error(ZZ.consoleErrorPrefix + fZ));
              this.api.pushError(new Error(ZZ.consoleErrorPrefix + fZ), {
                type: QZ,
                stackFrames: aZ
              })
            }
          } catch (pZ) {
            this.logError(pZ)
          }
        }))
      }
      destroy() {
        var ZZ;
        null === (ZZ = this.subscription) || void 0 === ZZ || ZZ.unsubscribe(), this.subscription = void 0
      }
    };
    tQ.defaultDisabledLevels = [JQ.DEBUG, JQ.TRACE, JQ.LOG], tQ.consoleErrorPrefix = "console.error: ";
    const iQ = [];
    var HQ = class extends aQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = sQ
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ZZ) {
            const fZ = window.onerror;
            window.onerror = function() {
              for (var QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
              try {
                const {
                  value: fZ,
                  type: QZ,
                  stackFrames: sZ
                } = XQ(aZ), GZ = aZ[4];
                if (fZ) {
                  const aZ = {
                    type: QZ,
                    stackFrames: sZ
                  };
                  null != GZ && (aZ.originalError = GZ), ZZ.pushError(new Error(fZ), aZ)
                }
              } finally {
                null === fZ || void 0 === fZ || fZ.apply(window, aZ)
              }
            }
          }(this.api),
          function(ZZ) {
            const fZ = fZ => {
              var QZ;
              let aZ, sZ, GZ = fZ;
              if (GZ.reason) GZ = fZ.reason;
              else if (null === (QZ = fZ.detail) || void 0 === QZ ? void 0 : QZ.reason) {
                var pZ;
                GZ = null === (pZ = fZ.detail) || void 0 === pZ ? void 0 : pZ.reason
              }
              let yZ = [];
              EZ(GZ) ? (aZ = `Non-Error promise rejection captured with value: ${String(GZ)}`, sZ = "UnhandledRejection") : [aZ, sZ, yZ] = MQ(GZ), aZ && ZZ.pushError(new Error(aZ), {
                type: sZ,
                stackFrames: yZ
              })
            };
            window.addEventListener("unhandledrejection", fZ), iQ.push(fZ)
          }(this.api)
      }
    };
    const PQ = "unknown";
    var UQ = class extends aQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = sQ, this.waitingForActivation = !1, this.sendViewChangedEvent = ZZ => {
          var fZ;
          if (this.waitingForActivation || document.prerendering) return;
          const QZ = ZZ.view;
          if (QZ && QZ.name !== (null === (fZ = this.notifiedView) || void 0 === fZ ? void 0 : fZ.name)) {
            var aZ, sZ, GZ;
            const ZZ = null !== (aZ = null === (sZ = this.notifiedView) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : PQ;
            this.notifiedView = QZ, this.api.pushEvent(Jf, {
              fromView: ZZ,
              toView: null !== (GZ = QZ.name) && void 0 !== GZ ? GZ : PQ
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
    class kQ {
      t;
      o = 0;
      i = [];
      l(ZZ) {
        if (ZZ.hadRecentInput) return;
        const fZ = this.i[0],
          QZ = this.i.at(-1);
        this.o && fZ && QZ && ZZ.startTime - QZ.startTime < 1e3 && ZZ.startTime - fZ.startTime < 5e3 ? (this.o += ZZ.value, this.i.push(ZZ)) : (this.o = ZZ.value, this.i = [ZZ]), this.t?.(ZZ)
      }
    }
    const VQ = () => {
        const ZZ = performance.getEntriesByType("navigation")[0];
        if (ZZ && ZZ.responseStart > 0 && ZZ.responseStart < performance.now()) return ZZ
      },
      DQ = ZZ => {
        if ("loading" === document.readyState) return "loading";
        const fZ = VQ();
        if (fZ) {
          if (ZZ < fZ.domInteractive) return "loading";
          if (0 === fZ.domContentLoadedEventStart || ZZ < fZ.domContentLoadedEventStart) return "dom-interactive";
          if (0 === fZ.domComplete || ZZ < fZ.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      YQ = ZZ => {
        const fZ = ZZ.nodeName;
        return 1 === ZZ.nodeType ? fZ.toLowerCase() : fZ.toUpperCase().replace(/^#/, "")
      },
      OQ = ZZ => {
        let fZ = "";
        try {
          for (; 9 !== ZZ?.nodeType;) {
            const QZ = ZZ,
              aZ = QZ.id ? "#" + QZ.id : [YQ(QZ), ...Array.from(QZ.classList ?? []).sort()].join(".");
            if (fZ.length + aZ.length > 99) return fZ || aZ;
            if (fZ = fZ ? aZ + ">" + fZ : aZ, QZ.id) break;
            ZZ = QZ.parentNode
          }
        } catch {}
        return fZ
      },
      FQ = new WeakMap;

    function TQ(ZZ, fZ) {
      let QZ = FQ.get(fZ);
      return QZ || (QZ = new WeakMap, FQ.set(fZ, QZ)), QZ.get(ZZ) || QZ.set(ZZ, new fZ), QZ.get(ZZ)
    }
    let RQ = -1;
    const mQ = () => RQ,
      lQ = ZZ => {
        addEventListener("pageshow", (fZ => {
          fZ.persisted && (RQ = fZ.timeStamp, ZZ(fZ))
        }), !0)
      },
      xQ = (ZZ, fZ, QZ, aZ) => {
        let sZ, GZ;
        return pZ => {
          fZ.value >= 0 && (pZ || aZ) && (GZ = fZ.value - (sZ ?? 0), (GZ || void 0 === sZ) && (sZ = fZ.value, fZ.delta = GZ, fZ.rating = ((ZZ, fZ) => ZZ > fZ[1] ? "poor" : ZZ > fZ[0] ? "needs-improvement" : "good")(fZ.value, QZ), ZZ(fZ)))
        }
      },
      wQ = ZZ => {
        requestAnimationFrame((() => requestAnimationFrame((() => ZZ()))))
      },
      jQ = () => VQ()?.activationStart ?? 0;
    let BQ = -1;
    const Za = new Set,
      fa = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Qa = ZZ => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ZZ.type)
            for (const ZZ of Za) ZZ();
          isFinite(BQ) || (BQ = "visibilitychange" === ZZ.type ? ZZ.timeStamp : 0, removeEventListener("prerenderingchange", Qa, !0))
        }
      },
      aa = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (BQ = 1 / 0), BQ < 0) {
          const ZZ = jQ(),
            fZ = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((fZ => "hidden" === fZ.name && fZ.startTime >= ZZ))?.startTime;
          BQ = fZ ?? fa(), addEventListener("visibilitychange", Qa, !0), addEventListener("prerenderingchange", Qa, !0), lQ((() => {
            setTimeout((() => {
              BQ = fa()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return BQ
          },
          onHidden(ZZ) {
            Za.add(ZZ)
          }
        }
      },
      sa = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          QZ = arguments.length > 2 ? arguments[2] : void 0,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sZ = arguments.length > 4 ? arguments[4] : void 0,
          GZ = arguments.length > 5 ? arguments[5] : void 0,
          pZ = arguments.length > 6 ? arguments[6] : void 0;
        const yZ = VQ(),
          rZ = yZ?.navigationId || 0;
        let NZ = "navigate";
        return QZ ? NZ = QZ : mQ() >= 0 ? NZ = "back-forward-cache" : yZ && (document.prerendering || jQ() > 0 ? NZ = "prerender" : document.wasDiscarded ? NZ = "restore" : yZ.type && (NZ = yZ.type.replace(/_/g, "-"))), {
          name: ZZ,
          value: fZ,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: NZ,
          navigationId: aZ || rZ,
          navigationInteractionId: sZ,
          navigationURL: GZ || yZ?.name,
          navigationStartTime: pZ || 0
        }
      },
      Ga = function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const aZ = ZZ.filter((ZZ => PerformanceObserver.supportedEntryTypes.includes(ZZ)));
          if (aZ.length > 0) {
            const ZZ = new PerformanceObserver((ZZ => {
              queueMicrotask((() => {
                const QZ = ZZ.getEntries();
                aZ.length > 1 && QZ.sort(((ZZ, fZ) => ZZ.startTime + ZZ.duration - (fZ.startTime + fZ.duration))), fZ(QZ)
              }))
            }));
            for (const fZ of aZ) ZZ.observe({
              type: fZ,
              buffered: !0,
              ...QZ
            });
            return ZZ
          }
        } catch {}
      },
      pa = ZZ => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ZZ && ZZ.reportSoftNavs,
      ya = (ZZ, fZ) => {
        if (ZZ.set(fZ.navigationId, fZ), ZZ.size > 2) {
          const fZ = ZZ.keys().next().value;
          void 0 !== fZ && ZZ.delete(fZ)
        }
      },
      ra = ZZ => {
        let fZ = !1;
        return () => {
          fZ || (ZZ(), fZ = !0)
        }
      };
    class Na {
      u
    }
    const ga = ZZ => {
        document.prerendering ? addEventListener("prerenderingchange", ZZ, !0) : ZZ()
      },
      Ia = [1800, 3e3],
      Ca = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = pa(fZ);
        ga((() => {
          const aZ = TQ(fZ, Na),
            sZ = aa();
          let GZ, pZ = sa("FCP");
          const yZ = Ga(["paint"], (ZZ => {
            for (const fZ of ZZ) "first-contentful-paint" === fZ.name && (yZ.disconnect(), fZ.startTime < sZ.firstHiddenTime && (pZ.value = Math.max(fZ.startTime - jQ(), 0), pZ.entries.push(fZ), pZ.navigationId = fZ.navigationId || pZ.navigationId, GZ(!0)))
          }));
          yZ && (GZ = xQ(ZZ, pZ, Ia, fZ.reportAllChanges), lQ((QZ => {
            pZ = sa("FCP", -1, "back-forward-cache", pZ.navigationId, pZ.navigationInteractionId, pZ.navigationURL, mQ()), GZ = xQ(ZZ, pZ, Ia, fZ.reportAllChanges), wQ((() => {
              pZ.value = performance.now() - QZ.timeStamp, GZ(!0)
            }))
          }))), QZ && Ga(["soft-navigation"], (QZ => {
            QZ.forEach((QZ => {
              aZ.u && QZ.navigationId && ya(aZ.u, QZ);
              const sZ = Math.max((QZ.presentationTime || QZ.paintTime || 0) - QZ.startTime, 0);
              pZ = sa("FCP", sZ, "soft-navigation", QZ.navigationId, QZ.interactionId, QZ.name, QZ.startTime), GZ = xQ(ZZ, pZ, Ia, fZ.reportAllChanges), GZ(!0)
            }))
          }), fZ)
        }))
      },
      Ka = [.1, .25],
      va = ZZ => ZZ.find((ZZ => 1 === ZZ.node?.nodeType)) || ZZ[0];
    let ua = 0,
      qa = 1 / 0,
      za = 0;
    const ha = ZZ => {
      for (const fZ of ZZ) fZ.interactionId && (qa = Math.min(qa, fZ.interactionId), za = Math.max(za, fZ.interactionId), ua = za ? (za - qa) / 7 + 1 : 0)
    };
    let oa;
    const na = () => oa ? ua : performance.interactionCount ?? 0;
    class Ja {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return na() - this.h
      }
      D() {
        this.h = na(), this.v.length = 0, this.p.clear()
      }
      S(ZZ) {
        const fZ = this.T(),
          QZ = Math.min(this.v.length - 1, Math.floor(fZ / 50));
        return !fZ || -1 !== QZ || "soft-navigation" !== ZZ && "back-forward-cache" !== ZZ ? this.v[QZ] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ZZ) {
        if (this.m?.(ZZ), !ZZ.interactionId) return;
        const fZ = this.v.at(-1);
        let QZ = this.p.get(ZZ.interactionId);
        if (QZ || this.v.length < 10 || ZZ.duration > fZ.k) {
          if (QZ ? ZZ.duration > QZ.k ? (QZ.entries = [ZZ], QZ.k = ZZ.duration) : ZZ.duration === QZ.k && ZZ.startTime === QZ.entries[0].startTime && QZ.entries.push(ZZ) : (QZ = {
              id: ZZ.interactionId,
              entries: [ZZ],
              k: ZZ.duration
            }, this.p.set(QZ.id, QZ), this.v.push(QZ)), this.v.sort(((ZZ, fZ) => fZ.k - ZZ.k)), this.v.length > 10) {
            const ZZ = this.v.splice(10);
            for (const fZ of ZZ) this.p.delete(fZ.id)
          }
          this.M?.(QZ)
        }
      }
    }
    const ca = ZZ => {
        const fZ = "requestIdleCallback" in globalThis ? 1e3 : 0,
          QZ = globalThis.requestIdleCallback || setTimeout,
          aZ = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ZZ();
        else {
          const sZ = ra(ZZ);
          let GZ = -1;
          const pZ = () => {
            aZ(GZ), sZ()
          };
          addEventListener("visibilitychange", pZ, {
            once: !0,
            capture: !0
          }), GZ = QZ((() => {
            removeEventListener("visibilitychange", pZ, {
              capture: !0
            }), sZ()
          }), {
            timeout: fZ
          })
        }
      },
      ba = [200, 500],
      Aa = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = TQ(fZ = Object.assign({}, fZ), Ja);
        let aZ = [],
          sZ = [],
          GZ = 0;
        const pZ = new WeakMap,
          yZ = new WeakMap;
        let rZ = !1;
        const NZ = () => {
            rZ || (rZ = !0, ca(gZ))
          },
          gZ = () => {
            const ZZ = new Set(QZ.v.map((ZZ => pZ.get(ZZ.entries[0])))),
              fZ = sZ.length - 10;
            sZ = sZ.filter(((QZ, aZ) => aZ >= fZ || ZZ.has(QZ)));
            const yZ = new Set;
            for (const QZ of sZ) {
              const ZZ = IZ(QZ.startTime, QZ.processingEnd);
              for (const fZ of ZZ) yZ.add(fZ)
            }
            const NZ = aZ.length - 10;
            aZ = aZ.filter(((ZZ, fZ) => yZ.has(ZZ) || fZ >= NZ && ZZ.startTime > GZ)), rZ = !1
          };
        QZ.m = ZZ => {
          const QZ = ZZ.startTime + ZZ.duration;
          let aZ;
          GZ = Math.max(GZ, ZZ.processingEnd);
          for (let GZ = sZ.length - 1; GZ >= 0; GZ--) {
            const pZ = sZ[GZ];
            if (Math.abs(QZ - pZ.renderTime) <= 8) {
              aZ = pZ, aZ.startTime = Math.min(ZZ.startTime, aZ.startTime), aZ.processingStart = Math.min(ZZ.processingStart, aZ.processingStart), aZ.processingEnd = Math.max(ZZ.processingEnd, aZ.processingEnd), fZ.includeProcessedEventEntries && aZ.entries.push(ZZ);
              break
            }
          }
          aZ || (aZ = {
            startTime: ZZ.startTime,
            processingStart: ZZ.processingStart,
            processingEnd: ZZ.processingEnd,
            renderTime: QZ,
            entries: fZ.includeProcessedEventEntries ? [ZZ] : []
          }, sZ.push(aZ)), ZZ.interactionId && pZ.set(ZZ, aZ), NZ()
        }, QZ.M = ZZ => {
          if (!yZ.get(ZZ)) {
            const QZ = ZZ.entries.find((ZZ => ZZ.target))?.target;
            if (QZ) {
              const aZ = fZ.generateTarget?.(QZ) ?? OQ(QZ);
              yZ.set(ZZ, aZ)
            } else {
              const fZ = ZZ.entries.find((ZZ => ZZ.targetSelector))?.targetSelector;
              fZ && yZ.set(ZZ, fZ)
            }
          }
        };
        const IZ = (ZZ, fZ) => {
          const QZ = [];
          for (const sZ of aZ)
            if (!(sZ.startTime + sZ.duration < ZZ)) {
              if (sZ.startTime > fZ) break;
              QZ.push(sZ)
            } return QZ
        };
        Ga(["long-animation-frame"], (ZZ => {
            aZ = aZ.concat(ZZ), NZ()
          }), fZ),
          function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const QZ = aa();
            ga((() => {
              "interactionCount" in performance || oa || (oa = Ga(["event"], ha, {
                durationThreshold: 0
              }));
              let aZ, sZ = sa("INP");
              const GZ = TQ(fZ, Ja),
                pZ = (QZ, pZ, yZ, rZ, NZ) => {
                  GZ.D(), sZ = sa("INP", -1, QZ, pZ, yZ, rZ, NZ), aZ = xQ(ZZ, sZ, ba, fZ.reportAllChanges)
                },
                yZ = () => {
                  const ZZ = GZ.S(sZ.navigationType);
                  ZZ && ZZ.k !== sZ.value && (sZ.value = ZZ.k, sZ.entries = ZZ.entries, aZ())
                },
                rZ = ZZ => {
                  yZ(), aZ(!0), pZ("soft-navigation", ZZ.navigationId, ZZ.interactionId, ZZ.name, ZZ.startTime)
                },
                NZ = function(ZZ) {
                  let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  ca((() => {
                    for (const fZ of ZZ) "soft-navigation" !== fZ.entryType ? GZ.l(fZ) : rZ(fZ);
                    yZ(), fZ && aZ(!0)
                  }))
                },
                gZ = ["event", "first-input"];
              pa(fZ) && gZ.push("soft-navigation");
              const IZ = Ga(gZ, NZ, {
                ...fZ,
                durationThreshold: fZ.durationThreshold ?? 40
              });
              aZ = xQ(ZZ, sZ, ba, fZ.reportAllChanges), IZ && (QZ.onHidden((() => {
                NZ(IZ.takeRecords(), !0)
              })), lQ((() => {
                pZ("back-forward-cache", sZ.navigationId, sZ.navigationInteractionId, sZ.navigationURL, mQ())
              })))
            }))
          }((fZ => {
            ZZ((ZZ => {
              if (0 === ZZ.entries.length) {
                const fZ = ZZ.navigationStartTime || 0,
                  QZ = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ZZ.value,
                    loadState: DQ(fZ)
                  };
                return Object.assign(ZZ, {
                  attribution: QZ
                })
              }
              const fZ = ZZ.entries[0],
                aZ = pZ.get(fZ),
                sZ = Math.max(aZ.processingStart, fZ.startTime),
                GZ = Math.max(fZ.startTime + fZ.duration, sZ),
                rZ = Math.min(aZ.processingEnd, GZ),
                NZ = aZ.entries.sort(((ZZ, fZ) => ZZ.processingStart - fZ.processingStart)),
                gZ = IZ(fZ.startTime, rZ),
                CZ = QZ.p.get(fZ.interactionId),
                KZ = {
                  interactionTarget: yZ.get(CZ),
                  interactionType: fZ.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: fZ.startTime,
                  nextPaintTime: GZ,
                  processedEventEntries: NZ,
                  longAnimationFrameEntries: gZ,
                  inputDelay: sZ - fZ.startTime,
                  processingDuration: rZ - sZ,
                  presentationDelay: GZ - rZ,
                  loadState: DQ(fZ.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ZZ => {
                const fZ = ZZ.interactionTime,
                  QZ = ZZ.nextPaintTime;
                if (!ZZ.longAnimationFrameEntries?.length || !fZ || !QZ) return;
                const aZ = ZZ.inputDelay,
                  sZ = ZZ.processingDuration;
                let GZ, pZ, yZ = 0,
                  rZ = 0,
                  NZ = 0,
                  gZ = 0;
                for (const KZ of ZZ.longAnimationFrameEntries) {
                  rZ = rZ + KZ.startTime + KZ.duration - KZ.styleAndLayoutStart;
                  for (const ZZ of KZ.scripts) {
                    const QZ = ZZ.startTime + ZZ.duration;
                    if (QZ < fZ) continue;
                    const NZ = QZ - Math.max(fZ, ZZ.startTime),
                      IZ = ZZ.duration ? NZ / ZZ.duration * ZZ.forcedStyleAndLayoutDuration : 0;
                    yZ += NZ - IZ, rZ += IZ, NZ > gZ && (pZ = ZZ.startTime < fZ + aZ ? "input-delay" : ZZ.startTime >= fZ + aZ + sZ ? "presentation-delay" : "processing-duration", GZ = ZZ, gZ = NZ)
                  }
                }
                const IZ = ZZ.longAnimationFrameEntries.at(-1),
                  CZ = IZ ? IZ.startTime + IZ.duration : 0;
                CZ >= fZ + aZ + sZ && (NZ = QZ - CZ), GZ && pZ && (ZZ.longestScript = {
                  entry: GZ,
                  subpart: pZ,
                  intersectingDuration: gZ
                }), ZZ.totalScriptDuration = yZ, ZZ.totalStyleAndLayoutDuration = rZ, ZZ.totalPaintDuration = NZ, ZZ.totalUnattributedDuration = QZ - fZ - yZ - rZ - NZ
              })(KZ), Object.assign(ZZ, {
                attribution: KZ
              })
            })(fZ))
          }), fZ)
      };
    class Wa {
      m;
      u;
      l(ZZ) {
        this.m?.(ZZ)
      }
    }
    const Sa = [2500, 4e3];
    let La = 50;
    const ea = [];
    Ga(["resource"], (ZZ => {
      for (const fZ of ZZ) ea.push(fZ), ea.length > La && ea.shift()
    }));
    const Ma = [800, 1800],
      Xa = ZZ => {
        document.prerendering ? ga((() => Xa(ZZ))) : "complete" !== document.readyState ? addEventListener("load", (() => Xa(ZZ)), !0) : setTimeout(ZZ)
      },
      da = "load_state",
      Ea = "time_to_first_byte";
    var ta = class {
        constructor(ZZ, fZ) {
          this.corePushMeasurement = ZZ, this.webVitalConfig = fZ
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ZZ;
          ! function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const QZ = TQ(fZ = Object.assign({}, fZ), kQ),
              aZ = new WeakMap;
            QZ.t = ZZ => {
                if (ZZ?.sources?.length) {
                  const QZ = va(ZZ.sources),
                    sZ = QZ?.node;
                  if (sZ) {
                    const ZZ = fZ.generateTarget?.(sZ) ?? OQ(sZ);
                    aZ.set(QZ, ZZ)
                  }
                }
              },
              function(ZZ) {
                let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const QZ = aa();
                Ca(ra((() => {
                  let aZ, sZ = sa("CLS", 0);
                  const GZ = TQ(fZ, kQ),
                    pZ = (QZ, pZ, yZ, rZ, NZ) => {
                      sZ = sa("CLS", 0, QZ, pZ, yZ, rZ, NZ), GZ.o = 0, aZ = xQ(ZZ, sZ, Ka, fZ.reportAllChanges)
                    },
                    yZ = function() {
                      let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      GZ.o > sZ.value && (sZ.value = GZ.o, sZ.entries = GZ.i), aZ(ZZ)
                    },
                    rZ = ZZ => {
                      yZ(!0), pZ("soft-navigation", ZZ.navigationId, ZZ.interactionId, ZZ.name, ZZ.startTime)
                    },
                    NZ = ZZ => {
                      for (const fZ of ZZ) "soft-navigation" !== fZ.entryType ? GZ.l(fZ) : rZ(fZ);
                      yZ()
                    },
                    gZ = ["layout-shift"];
                  pa(fZ) && gZ.push("soft-navigation");
                  const IZ = Ga(gZ, NZ);
                  IZ && (aZ = xQ(ZZ, sZ, Ka, fZ.reportAllChanges), QZ.onHidden((() => {
                    NZ(IZ.takeRecords()), aZ(!0)
                  })), lQ((() => {
                    pZ("back-forward-cache", sZ.navigationId, sZ.navigationInteractionId, sZ.navigationURL, mQ()), wQ(aZ)
                  })), setTimeout(aZ))
                })))
              }((fZ => {
                ZZ((ZZ => {
                  let fZ = {};
                  if (ZZ.entries.length) {
                    const QZ = ZZ.entries.reduce(((ZZ, fZ) => ZZ.value > fZ.value ? ZZ : fZ));
                    if (QZ?.sources?.length) {
                      const ZZ = va(QZ.sources);
                      ZZ && (fZ = {
                        largestShiftTarget: aZ.get(ZZ),
                        largestShiftTime: QZ.startTime,
                        largestShiftValue: QZ.value,
                        largestShiftSource: ZZ,
                        largestShiftEntry: QZ,
                        loadState: DQ(QZ.startTime)
                      })
                    }
                  }
                  return Object.assign(ZZ, {
                    attribution: fZ
                  })
                })(fZ))
              }), fZ)
          }((ZZ => {
            const {
              loadState: fZ,
              largestShiftValue: QZ,
              largestShiftTime: aZ,
              largestShiftTarget: sZ
            } = ZZ.attribution, GZ = this.buildInitialValues(ZZ);
            this.addIfPresent(GZ, "largest_shift_value", QZ), this.addIfPresent(GZ, "largest_shift_time", aZ);
            const pZ = this.buildInitialContext(ZZ);
            this.addIfPresent(pZ, da, fZ), this.addIfPresent(pZ, "largest_shift_target", sZ), this.pushMeasurement(GZ, pZ)
          }), {
            reportAllChanges: null === (ZZ = this.webVitalConfig) || void 0 === ZZ ? void 0 : ZZ.reportAllChanges
          })
        }
        measureFCP() {
          var ZZ;
          ! function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const QZ = TQ(fZ = Object.assign({}, fZ), Na);
            pa(fZ) && (QZ.u = new Map), Ca((fZ => {
              ZZ((ZZ => {
                let fZ = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ZZ.value,
                  loadState: DQ(mQ())
                };
                if ("soft-navigation" !== ZZ.navigationType) {
                  if (ZZ.entries.length) {
                    const QZ = VQ(),
                      aZ = ZZ.entries.at(-1);
                    if (QZ) {
                      const sZ = QZ.responseStart,
                        GZ = QZ.activationStart || 0,
                        pZ = Math.max(0, sZ - GZ);
                      fZ = {
                        timeToFirstByte: pZ,
                        firstByteToFCP: ZZ.value - pZ,
                        loadState: DQ(ZZ.entries[0].startTime),
                        navigationEntry: QZ,
                        fcpEntry: aZ
                      }
                    }
                  }
                } else {
                  const aZ = QZ.u?.get(ZZ.navigationId);
                  aZ && (fZ = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ZZ.value,
                    loadState: "complete",
                    navigationEntry: aZ
                  })
                }
                return Object.assign(ZZ, {
                  attribution: fZ
                })
              })(fZ))
            }), fZ)
          }((ZZ => {
            const {
              firstByteToFCP: fZ,
              timeToFirstByte: QZ,
              loadState: aZ
            } = ZZ.attribution, sZ = this.buildInitialValues(ZZ);
            this.addIfPresent(sZ, "first_byte_to_fcp", fZ), this.addIfPresent(sZ, Ea, QZ);
            const GZ = this.buildInitialContext(ZZ);
            this.addIfPresent(GZ, da, aZ), this.pushMeasurement(sZ, GZ)
          }), {
            reportAllChanges: null === (ZZ = this.webVitalConfig) || void 0 === ZZ ? void 0 : ZZ.reportAllChanges
          })
        }
        measureINP() {
          var ZZ;
          Aa((ZZ => {
            var fZ;
            const {
              interactionTime: QZ,
              presentationDelay: aZ,
              inputDelay: sZ,
              processingDuration: GZ,
              nextPaintTime: pZ,
              loadState: yZ,
              interactionTarget: rZ,
              interactionType: NZ,
              totalScriptDuration: gZ,
              totalStyleAndLayoutDuration: IZ,
              totalPaintDuration: CZ,
              totalUnattributedDuration: KZ,
              longestScript: vZ
            } = ZZ.attribution, uZ = this.buildInitialValues(ZZ);
            this.addIfPresent(uZ, "interaction_time", QZ), this.addIfPresent(uZ, "presentation_delay", aZ), this.addIfPresent(uZ, "input_delay", sZ), this.addIfPresent(uZ, "processing_duration", GZ), this.addIfPresent(uZ, "next_paint_time", pZ), this.addNumberIfDefined(uZ, "total_script_duration", gZ), this.addNumberIfDefined(uZ, "total_style_and_layout_duration", IZ), this.addNumberIfDefined(uZ, "total_paint_duration", CZ), this.addNumberIfDefined(uZ, "total_unattributed_duration", KZ), this.addNumberIfDefined(uZ, "longest_script_intersecting_duration", null === vZ || void 0 === vZ ? void 0 : vZ.intersectingDuration);
            const qZ = this.buildInitialContext(ZZ);
            this.addIfPresent(qZ, da, yZ), this.addIfPresent(qZ, "interaction_target", rZ), this.addIfPresent(qZ, "interaction_type", NZ), this.addIfPresent(qZ, "longest_script_subpart", null === vZ || void 0 === vZ ? void 0 : vZ.subpart), this.addIfPresent(qZ, "longest_script_invoker_type", null === vZ || void 0 === vZ ? void 0 : vZ.entry.invokerType), (null === (fZ = this.webVitalConfig) || void 0 === fZ ? void 0 : fZ.trackAttributionSources) && (this.addIfPresent(qZ, "longest_script_invoker", null === vZ || void 0 === vZ ? void 0 : vZ.entry.invoker), this.addIfPresent(qZ, "longest_script_source_url", null === vZ || void 0 === vZ ? void 0 : vZ.entry.sourceURL), this.addIfPresent(qZ, "longest_script_source_function_name", null === vZ || void 0 === vZ ? void 0 : vZ.entry.sourceFunctionName), this.addIfPresent(qZ, "longest_script_source_char_position", void 0 !== (null === vZ || void 0 === vZ ? void 0 : vZ.entry.sourceCharPosition) ? String(vZ.entry.sourceCharPosition) : void 0)), this.pushMeasurement(uZ, qZ)
          }), {
            reportAllChanges: null === (ZZ = this.webVitalConfig) || void 0 === ZZ ? void 0 : ZZ.reportAllChanges
          })
        }
        measureLCP() {
          var ZZ;
          ! function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (fZ = Object.assign({}, fZ)).resourceBufferSize && (La = fZ.resourceBufferSize);
            const QZ = TQ(fZ, Wa),
              aZ = new WeakMap;
            pa(fZ) && (QZ.u = new Map), QZ.m = ZZ => {
                const QZ = ZZ.element;
                if (QZ) {
                  const sZ = fZ.generateTarget?.(QZ) ?? OQ(QZ);
                  aZ.set(ZZ, sZ)
                } else ZZ.id && aZ.set(ZZ, `#${ZZ.id}`)
              },
              function(ZZ) {
                let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  QZ = !1;
                const aZ = pa(fZ);
                ga((() => {
                  let sZ, GZ = aa(),
                    pZ = sa("LCP");
                  const yZ = TQ(fZ, Wa),
                    rZ = (aZ, yZ, rZ, NZ, gZ) => {
                      pZ = sa("LCP", -1, aZ, yZ, rZ, NZ, gZ), sZ = xQ(ZZ, pZ, Sa, fZ.reportAllChanges), QZ = !1, "soft-navigation" === aZ && (GZ = aa(!0))
                    },
                    NZ = ZZ => {
                      yZ.u && ZZ.navigationId && ya(yZ.u, ZZ), QZ || sZ(!0), rZ("soft-navigation", ZZ.navigationId, ZZ.interactionId, ZZ.name, ZZ.startTime);
                      const fZ = ZZ.getLargestInteractionContentfulPaint?.();
                      fZ && gZ([fZ])
                    },
                    gZ = ZZ => {
                      fZ.reportAllChanges || aZ || (ZZ = ZZ.slice(-1));
                      for (const fZ of ZZ) {
                        if (!fZ) continue;
                        if ("soft-navigation" === fZ.entryType) {
                          NZ(fZ);
                          continue
                        }
                        let ZZ = 0,
                          QZ = [],
                          aZ = fZ.startTime;
                        if ("largest-contentful-paint" === fZ.entryType) ZZ = Math.max(fZ.startTime - jQ(), 0), yZ.l(fZ), QZ = [fZ];
                        else if ("interaction-contentful-paint" === fZ.entryType) {
                          const sZ = fZ;
                          if (!pZ.navigationId) continue;
                          if ("interactionId" in sZ && sZ.interactionId != pZ.navigationInteractionId) continue;
                          aZ = sZ.largestContentfulPaint?.renderTime || 0, ZZ = Math.max(aZ - fZ.startTime, 0), sZ.largestContentfulPaint && (yZ.l(sZ.largestContentfulPaint), QZ = [sZ.largestContentfulPaint])
                        }
                        aZ < GZ.firstHiddenTime && (pZ.value = ZZ, pZ.entries = QZ, sZ())
                      }
                    },
                    IZ = ["largest-contentful-paint"];
                  aZ && IZ.push("interaction-contentful-paint", "soft-navigation");
                  const CZ = Ga(IZ, gZ);
                  if (CZ) {
                    sZ = xQ(ZZ, pZ, Sa, fZ.reportAllChanges);
                    const GZ = ["keydown", "click", "visibilitychange"],
                      yZ = ZZ => {
                        if (ZZ.isTrusted && !QZ) {
                          const ZZ = pZ.id;
                          ca((() => {
                            if (!QZ) {
                              if (!aZ) {
                                CZ.disconnect();
                                for (const ZZ of GZ) removeEventListener(ZZ, yZ, {
                                  capture: !0
                                })
                              }
                              ZZ === pZ.id && (QZ = !0, sZ(!0))
                            }
                          }))
                        }
                      };
                    for (const ZZ of GZ) addEventListener(ZZ, yZ, {
                      capture: !0
                    });
                    lQ((aZ => {
                      rZ("back-forward-cache", pZ.navigationId, pZ.navigationInteractionId, pZ.navigationURL, mQ()), sZ = xQ(ZZ, pZ, Sa, fZ.reportAllChanges), wQ((() => {
                        pZ.value = performance.now() - aZ.timeStamp, QZ = !0, sZ(!0)
                      }))
                    }))
                  }
                }))
              }((fZ => {
                ZZ((ZZ => {
                  let fZ = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ZZ.value
                  };
                  if (ZZ.entries.length) {
                    const sZ = ZZ.entries.at(-1),
                      GZ = ZZ => ZZ.name === sZ.url && (ZZ.requestStart || ZZ.startTime) <= sZ.startTime,
                      pZ = sZ.url && (ea.findLast(GZ) || performance.getEntriesByType("resource").findLast(GZ));
                    let yZ;
                    fZ.target = aZ.get(sZ), fZ.lcpEntry = sZ, sZ.url && (fZ.url = sZ.url), pZ && (fZ.lcpResourceEntry = pZ);
                    let rZ = 0,
                      NZ = 0;
                    if ("soft-navigation" !== ZZ.navigationType ? (yZ = VQ(), rZ = yZ?.activationStart ?? 0, NZ = yZ?.responseStart ?? 0) : (rZ = ZZ.navigationStartTime || 0, yZ = QZ.u?.get(ZZ.navigationId)), yZ) {
                      const QZ = Math.max(0, NZ - rZ),
                        aZ = Math.max(QZ, pZ ? (pZ.requestStart || pZ.startTime) - rZ : 0),
                        sZ = Math.min(ZZ.value, Math.max(aZ, pZ ? pZ.responseEnd - rZ : 0));
                      fZ = {
                        ...fZ,
                        timeToFirstByte: QZ,
                        resourceLoadDelay: aZ - QZ,
                        resourceLoadDuration: sZ - aZ,
                        elementRenderDelay: ZZ.value - sZ,
                        navigationEntry: yZ
                      }
                    }
                  }
                  return Object.assign(ZZ, {
                    attribution: fZ
                  })
                })(fZ))
              }), fZ)
          }((ZZ => {
            var fZ;
            const {
              elementRenderDelay: QZ,
              resourceLoadDelay: aZ,
              resourceLoadDuration: sZ,
              timeToFirstByte: GZ,
              target: pZ,
              url: yZ,
              lcpResourceEntry: rZ
            } = ZZ.attribution, NZ = this.buildInitialValues(ZZ);
            this.addIfPresent(NZ, "element_render_delay", QZ), this.addIfPresent(NZ, "resource_load_delay", aZ), this.addIfPresent(NZ, "resource_load_duration", sZ), this.addIfPresent(NZ, Ea, GZ);
            const gZ = this.buildInitialContext(ZZ);
            this.addIfPresent(gZ, "element", pZ), (null === (fZ = this.webVitalConfig) || void 0 === fZ ? void 0 : fZ.trackAttributionSources) && (this.addIfPresent(gZ, "resource_url", yZ), this.addIfPresent(gZ, "resource_delivery_type", null === rZ || void 0 === rZ ? void 0 : rZ.deliveryType), this.addIfPresent(gZ, "resource_initiator_type", null === rZ || void 0 === rZ ? void 0 : rZ.initiatorType)), this.pushMeasurement(NZ, gZ)
          }), {
            reportAllChanges: null === (ZZ = this.webVitalConfig) || void 0 === ZZ ? void 0 : ZZ.reportAllChanges
          })
        }
        measureTTFB() {
          var ZZ;
          ! function(ZZ) {
            ! function(ZZ) {
              let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const QZ = pa(fZ);
              let aZ = sa("TTFB"),
                sZ = xQ(ZZ, aZ, Ma, fZ.reportAllChanges);
              Xa((() => {
                const GZ = VQ();
                if (GZ) {
                  const pZ = GZ.responseStart;
                  aZ.value = Math.max(pZ - jQ(), 0), aZ.entries = [GZ], sZ(!0), lQ((() => {
                    aZ = sa("TTFB", 0, "back-forward-cache", aZ.navigationId, aZ.navigationInteractionId, aZ.navigationURL, mQ()), sZ = xQ(ZZ, aZ, Ma, fZ.reportAllChanges), sZ(!0)
                  })), QZ && Ga(["soft-navigation"], (QZ => {
                    QZ.forEach((QZ => {
                      QZ.navigationId && (aZ = sa("TTFB", 0, "soft-navigation", QZ.navigationId, QZ.interactionId, QZ.name, QZ.startTime), aZ.entries = [QZ], sZ = xQ(ZZ, aZ, Ma, fZ.reportAllChanges), sZ(!0))
                    }))
                  }), fZ)
                }
              }))
            }((fZ => {
              ZZ((ZZ => {
                const fZ = ZZ.entries[0];
                let QZ = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: fZ
                };
                if (ZZ.entries.length && fZ instanceof PerformanceNavigationTiming) {
                  const aZ = fZ.activationStart || 0,
                    sZ = Math.max((fZ.workerStart || fZ.fetchStart || 0) - aZ, 0),
                    GZ = Math.max(fZ.domainLookupStart - aZ, 0),
                    pZ = Math.max(fZ.connectStart - aZ, 0),
                    yZ = Math.max(fZ.connectEnd - aZ, 0);
                  QZ = {
                    waitingDuration: sZ,
                    cacheDuration: GZ - sZ,
                    dnsDuration: pZ - GZ,
                    connectionDuration: yZ - pZ,
                    requestDuration: ZZ.value - yZ,
                    navigationEntry: fZ
                  }
                }
                return Object.assign(ZZ, {
                  attribution: QZ
                })
              })(fZ))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ZZ => {
            const {
              dnsDuration: fZ,
              connectionDuration: QZ,
              requestDuration: aZ,
              waitingDuration: sZ,
              cacheDuration: GZ
            } = ZZ.attribution, pZ = this.buildInitialValues(ZZ);
            this.addIfPresent(pZ, "dns_duration", fZ), this.addIfPresent(pZ, "connection_duration", QZ), this.addIfPresent(pZ, "request_duration", aZ), this.addIfPresent(pZ, "waiting_duration", sZ), this.addIfPresent(pZ, "cache_duration", GZ);
            const yZ = this.buildInitialContext(ZZ);
            this.pushMeasurement(pZ, yZ)
          }), {
            reportAllChanges: null === (ZZ = this.webVitalConfig) || void 0 === ZZ ? void 0 : ZZ.reportAllChanges
          })
        }
        buildInitialValues(ZZ) {
          return {
            [ZZ.name.toLowerCase()]: ZZ.value,
            delta: ZZ.delta
          }
        }
        buildInitialContext(ZZ) {
          var fZ;
          const QZ = null !== (fZ = Zf("com.grafana.faro.lastNavigationId", wZ)) && void 0 !== fZ ? fZ : PQ;
          return {
            id: ZZ.id,
            rating: ZZ.rating,
            navigation_type: ZZ.navigationType,
            navigation_entry_id: QZ
          }
        }
        pushMeasurement(ZZ, fZ) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ZZ
          }, {
            context: fZ
          })
        }
        addIfPresent(ZZ, fZ, QZ) {
          QZ && (ZZ[fZ] = QZ)
        }
        addNumberIfDefined(ZZ, fZ, QZ) {
          void 0 !== QZ && (ZZ[fZ] = QZ)
        }
      },
      ia = class extends aQ {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = sQ
        }
        initialize() {
          this.logDebug("Initializing"), new ta(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Ha = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Pa() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const fZ of ZZ)
        if ("traceparent" === fZ.name) {
          if (!Ha.test(fZ.description)) continue;
          const [, ZZ, QZ] = fZ.description.split("-");
          if (null != ZZ && null != QZ) return {
            traceId: ZZ,
            spanId: QZ
          };
          break
        }
    }

    function Ua(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: QZ,
        monoNow: aZ
      } = fZ;
      return Math.min(QZ, QZ - (aZ - ZZ))
    }

    function ka(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [QZ, aZ] of Object.entries(fZ)) {
        const fZ = ZZ[QZ];
        return null != fZ && (MZ(aZ) ? aZ.includes(fZ) : fZ === aZ)
      }
      return !0
    }

    function Va(ZZ) {
      const {
        connectEnd: fZ,
        connectStart: QZ,
        decodedBodySize: aZ,
        domainLookupEnd: sZ,
        domainLookupStart: GZ,
        duration: pZ,
        encodedBodySize: yZ,
        fetchStart: rZ,
        initiatorType: NZ,
        name: gZ,
        nextHopProtocol: IZ,
        redirectEnd: CZ,
        redirectStart: KZ,
        renderBlockingStatus: vZ,
        requestStart: uZ,
        responseEnd: qZ,
        responseStart: zZ,
        responseStatus: hZ,
        secureConnectionStart: oZ,
        transferSize: nZ,
        workerStart: JZ
      } = ZZ;
      return {
        name: gZ,
        httpHost: Ya(gZ),
        duration: Oa(pZ),
        tcpHandshakeTime: Oa(fZ - QZ),
        dnsLookupTime: Oa(sZ - GZ),
        tlsNegotiationTime: Oa(fZ - oZ),
        responseStatus: Oa(hZ),
        redirectTime: Oa(CZ - KZ),
        requestTime: Oa(zZ - uZ),
        responseTime: Oa(qZ - zZ),
        fetchTime: Oa(qZ - rZ),
        serviceWorkerTime: Oa(JZ > 0 ? rZ - JZ : 0),
        decodedBodySize: Oa(aZ),
        encodedBodySize: Oa(yZ),
        cacheHitStatus: function() {
          let ZZ = "fullLoad";
          0 === nZ ? aZ > 0 && (ZZ = "cache") : null != hZ ? 304 === hZ && (ZZ = "conditionalFetch") : yZ > 0 && nZ < yZ && (ZZ = "conditionalFetch");
          return ZZ
        }(),
        renderBlockingStatus: Oa(vZ),
        protocol: IZ,
        initiatorType: NZ,
        visibilityState: document.visibilityState,
        ttfb: Oa(zZ - uZ),
        transferSize: Oa(nZ)
      }
    }

    function Da(ZZ) {
      const {
        activationStart: fZ,
        domComplete: QZ,
        domContentLoadedEventEnd: aZ,
        domContentLoadedEventStart: sZ,
        domInteractive: GZ,
        fetchStart: pZ,
        loadEventEnd: yZ,
        loadEventStart: rZ,
        responseStart: NZ,
        type: gZ
      } = ZZ, IZ = function() {
        var ZZ;
        return null != (null === (ZZ = performance.timing) || void 0 === ZZ ? void 0 : ZZ.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return gf(gf({}, Va(ZZ)), {}, {
        pageLoadTime: Oa(QZ - pZ),
        documentParsingTime: Oa(IZ ? GZ - IZ : null),
        domProcessingTime: Oa(QZ - GZ),
        domContentLoadHandlerTime: Oa(aZ - sZ),
        onLoadTime: Oa(yZ - rZ),
        ttfb: Oa(Math.max(NZ - (null !== fZ && void 0 !== fZ ? fZ : 0), 0)),
        type: gZ
      })
    }

    function Ya(ZZ) {
      try {
        return new URL(ZZ).host || PQ
      } catch (fZ) {
        return PQ
      }
    }

    function Oa(ZZ) {
      return null == ZZ ? PQ : "number" === typeof ZZ ? Math.round(ZZ > 0 ? ZZ : 0).toString() : ZZ.toString()
    }
    const Fa = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Ta(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      try {
        var yZ = ZZ[GZ](pZ),
          rZ = yZ.value
      } catch (ZZ) {
        return void QZ(ZZ)
      }
      yZ.done ? fZ(rZ) : Promise.resolve(rZ).then(aZ, sZ)
    }

    function Ra(ZZ) {
      return function() {
        var fZ = this,
          QZ = arguments;
        return new Promise((function(aZ, sZ) {
          var GZ = ZZ.apply(fZ, QZ);

          function pZ(ZZ) {
            Ta(GZ, aZ, sZ, pZ, yZ, "next", ZZ)
          }

          function yZ(ZZ) {
            Ta(GZ, aZ, sZ, pZ, yZ, "throw", ZZ)
          }
          pZ(void 0)
        }))
      }
    }
    const ma = new nQ;
    var la = class extends aQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = sQ
      }
      initialize() {
        var ZZ = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let fZ = !1;
        const QZ = () => {
          ! function(ZZ) {
            if ("complete" === document.readyState) ZZ();
            else {
              const fZ = () => {
                "complete" === document.readyState && (ZZ(), document.removeEventListener("readystatechange", fZ))
              };
              document.addEventListener("readystatechange", fZ)
            }
          }(Ra((function*() {
            if (fZ) return;
            const QZ = ZZ.api.pushEvent,
              {
                faroNavigationId: aZ
              } = yield function(ZZ) {
                let fZ;
                const QZ = new Promise((ZZ => {
                  fZ = ZZ
                }));
                return new PerformanceObserver((QZ => {
                  var aZ;
                  const [sZ] = QZ.getEntries();
                  if (null == sZ || lZ(sZ.name)) return;
                  const GZ = sZ.toJSON();
                  let pZ = Pa(null === GZ || void 0 === GZ ? void 0 : GZ.serverTiming);
                  const yZ = null !== (aZ = Zf("com.grafana.faro.lastNavigationId", wZ)) && void 0 !== aZ ? aZ : PQ,
                    rZ = gf(gf({}, Da(GZ)), {}, {
                      faroNavigationId: zf(),
                      faroPreviousNavigationId: yZ
                    });
                  ff("com.grafana.faro.lastNavigationId", rZ.faroNavigationId, wZ), ZZ("faro.performance.navigation", rZ, void 0, {
                    spanContext: pZ,
                    timestampOverwriteMs: Ua(GZ.startTime)
                  }), fZ(rZ)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), QZ
              }(QZ);
            fZ || null == aZ || function(ZZ, fZ, QZ, aZ) {
              const sZ = aZ.trackResources;
              new PerformanceObserver((aZ => {
                const GZ = aZ.getEntries(),
                  pZ = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const yZ of GZ) {
                  if (lZ(yZ.name)) continue;
                  null === QZ || void 0 === QZ || QZ.notify({
                    type: "resource"
                  });
                  const aZ = yZ.toJSON();
                  let GZ = Pa(null === aZ || void 0 === aZ ? void 0 : aZ.serverTiming);
                  (null == sZ && ka(aZ, Fa) || sZ) && fZ("faro.performance.resource", gf(gf({}, Va(aZ)), {}, {
                    faroNavigationId: ZZ,
                    faroResourceId: zf()
                  }), void 0, {
                    spanContext: GZ,
                    timestampOverwriteMs: Ua(aZ.startTime, pZ)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(aZ, QZ, ma, ZZ.config)
          })))
        };
        this.cancelInitialization = () => {
          fZ = !0, document.removeEventListener("prerenderingchange", QZ)
        }, document.prerendering ? document.addEventListener("prerenderingchange", QZ, {
          once: !0
        }) : QZ()
      }
      destroy() {
        var ZZ;
        null === (ZZ = this.cancelInitialization) || void 0 === ZZ || ZZ.call(this), this.cancelInitialization = void 0
      }
    };
    const xa = "data-faro-user-action-name",
      wa = xa.replace(/-name$/, "-timeout"),
      ja = 1e3;

    function Ba(ZZ) {
      return `data-${(ZZ.startsWith("data-")?ZZ.slice(5):ZZ).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Zs(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tf;
      if (void 0 === ZZ) return fZ;
      let aZ = NaN;
      try {
        aZ = "string" === typeof ZZ && "" === ZZ.trim() ? NaN : Number(ZZ)
      } catch (sZ) {}
      return !Number.isFinite(aZ) || aZ <= 0 ? (QZ(`initialActivityTimeout must be a finite number greater than zero; using ${fZ} ms`), fZ) : aZ > 1e3 ? (QZ(`initialActivityTimeout cannot exceed ${ja} ms; clamping to the maximum`), ja) : aZ
    }

    function fs(ZZ, fZ, QZ) {
      return void 0 !== ZZ && window.clearTimeout(ZZ), window.setTimeout((() => {
        fZ()
      }), QZ)
    }

    function Qs(ZZ) {
      return ZZ.type === oQ
    }
    let as, ss;

    function Gs() {
      return as || (as = new nQ), ss || (ss = new MutationObserver(((ZZ, fZ) => {
        as.notify({
          type: "dom-mutation"
        })
      })), ss.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), as
    }
    const ps = "fetch",
      ys = "xhr";
    let rs, Ns, gs, Is, Cs = !1;

    function Ks() {
      if (rs) return rs;

      function ZZ(ZZ) {
        rs.notify({
          type: hQ,
          request: ZZ
        })
      }

      function fZ(ZZ) {
        rs.notify({
          type: oQ,
          request: ZZ
        })
      }
      return rs = new nQ, Cs || (! function(ZZ) {
        let {
          onRequestEnd: fZ,
          onRequestStart: QZ
        } = ZZ;
        gs || (gs = window.fetch);
        window.fetch = function() {
          var ZZ, aZ;
          const sZ = null !== (ZZ = xZ(arguments[0])) && void 0 !== ZZ ? ZZ : "",
            GZ = lZ(sZ),
            pZ = (null !== (aZ = arguments[1]) && void 0 !== aZ ? aZ : {}).method,
            yZ = zf();
          return GZ || QZ({
            url: sZ,
            method: pZ,
            requestId: yZ,
            apiType: ps
          }), gs.apply(this, arguments).then((ZZ => (GZ || fZ({
            url: sZ,
            method: pZ,
            requestId: yZ,
            apiType: ps
          }), ZZ))).catch((ZZ => {
            throw GZ || fZ({
              url: sZ,
              method: pZ,
              requestId: yZ,
              apiType: ps
            }), ZZ
          }))
        }
      }({
        onRequestStart: ZZ,
        onRequestEnd: fZ
      }), function(ZZ) {
        let {
          onRequestStart: fZ,
          onRequestEnd: QZ
        } = ZZ;
        Ns || (Ns = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ZZ = arguments[1],
            aZ = lZ(ZZ),
            sZ = arguments[0],
            GZ = zf();
          this.addEventListener("loadstart", (function() {
            aZ || fZ({
              url: ZZ,
              method: sZ,
              requestId: GZ,
              apiType: ys
            })
          })), this.addEventListener("load", (function() {
            aZ || QZ({
              url: ZZ,
              method: sZ,
              requestId: GZ,
              apiType: ys
            })
          })), this.addEventListener("error", (function() {
            aZ || QZ({
              url: ZZ,
              method: sZ,
              requestId: GZ,
              apiType: ys
            })
          })), this.addEventListener("abort", (function() {
            aZ || QZ({
              url: ZZ,
              method: sZ,
              requestId: GZ,
              apiType: ys
            })
          })), Ns.apply(this, arguments)
        }
      }({
        onRequestStart: ZZ,
        onRequestEnd: fZ
      }), Cs = !0), rs
    }
    let vs, us = !1;
    let qs = function(ZZ) {
      return ZZ[ZZ.Started = 0] = "Started", ZZ[ZZ.Halted = 1] = "Halted", ZZ[ZZ.Cancelled = 2] = "Cancelled", ZZ[ZZ.Ended = 3] = "Ended", ZZ
    }({});
    var zs = class {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ZZ, this.logDebug = fZ, this.initialActivityTimeout = QZ, this.http = Ks(), this.dom = Gs(), this.perf = (Is || (Is = new nQ), us || (vs = ma.subscribe((ZZ => {
          "resource" === ZZ.type && Is.notify({
            type: "resource-entry"
          })
        })), us = !0), Is), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new nQ).merge(this.http, this.dom, this.perf).takeWhile((() => [qs.Started, qs.Halted].includes(this.userAction.getState()))).filter((ZZ => !!(this.userAction.getState() !== qs.Halted || Qs(ZZ) && this.runningRequests.has(ZZ.request.requestId)))).subscribe((ZZ => {
          (function(ZZ) {
            return ZZ.type === hQ
          })(ZZ) && this.runningRequests.set(ZZ.request.requestId, ZZ.request), Qs(ZZ) && this.runningRequests.delete(ZZ.request.requestId), Qs(ZZ) ? this.userAction.getState() === qs.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ZZ => [qs.Ended, qs.Cancelled].includes(ZZ))).first().subscribe((() => this.cleanup())), this.startupTid = fs(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === qs.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === qs.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = fs(this.haltTid, (() => {
          this.userAction.getState() === qs.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ZZ, fZ;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ZZ = this.allMonitorsSub) || void 0 === ZZ || ZZ.unsubscribe(), null === (fZ = this.stateSub) || void 0 === fZ || fZ.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ZZ) {
        void 0 !== ZZ && window.clearTimeout(ZZ)
      }
    };

    function hs(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tf;
      var QZ;
      const {
        api: aZ,
        config: sZ,
        internalLogger: GZ
      } = ZZ, pZ = Zs(null === (QZ = sZ.userActionsInstrumentation) || void 0 === QZ ? void 0 : QZ.initialActivityTimeout, 100, fZ);
      return {
        processUserEvent: function(ZZ) {
          var fZ, QZ;
          const GZ = null !== (fZ = null === (QZ = sZ.userActionsInstrumentation) || void 0 === QZ ? void 0 : QZ.dataAttributeName) && void 0 !== fZ ? fZ : xa,
            pZ = ZZ.target;
          if (!(pZ instanceof Element)) return;
          const yZ = function(ZZ, fZ) {
              let QZ = ZZ;
              for (; QZ;) {
                if (QZ.hasAttribute(fZ)) return QZ;
                QZ = QZ.parentElement
              }
              return null
            }(pZ, Ba(GZ)),
            rZ = function(ZZ, fZ) {
              if (!ZZ) return;
              const QZ = function(ZZ) {
                  return Ba(ZZ).slice(5).replace(/-(.)/g, ((ZZ, fZ) => fZ.toUpperCase()))
                }(fZ),
                aZ = ZZ.dataset;
              for (const sZ in aZ)
                if (sZ === QZ) return aZ[sZ]
            }(yZ, GZ);
          if (!yZ || !rZ) return;
          const NZ = function(ZZ, fZ) {
            const QZ = ZZ.getAttribute(function(ZZ) {
              const fZ = Ba(ZZ);
              return fZ.endsWith("-name") ? `${fZ.slice(0,-5)}-timeout` : `${fZ}-timeout`
            }(fZ));
            return null === QZ ? void 0 : Number(QZ)
          }(yZ, GZ);
          aZ.startUserAction(rZ, {}, {
            triggerName: ZZ.type,
            initialActivityTimeout: NZ
          })
        },
        processUserActionStarted: function(ZZ, QZ) {
          const aZ = ZZ,
            sZ = Zs(QZ, pZ, fZ);
          new zs(aZ, GZ.debug, sZ).attach()
        }
      }
    }
    const os = "user_action_start",
      ns = {
        Normal: "normal",
        Critical: "critical"
      };
    var cs = class {
        constructor() {
          this.buffer = []
        }
        addItem(ZZ) {
          this.buffer.push(ZZ)
        }
        flushBuffer(ZZ) {
          if (eZ(ZZ))
            for (const fZ of this.buffer) ZZ(fZ);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      bs = class extends nQ {
        constructor(ZZ) {
          let {
            name: fZ,
            parentId: QZ,
            trigger: aZ,
            transports: sZ,
            attributes: GZ,
            trackUserActionsExcludeItem: pZ,
            importance: yZ = ns.Normal,
            pushEvent: rZ
          } = ZZ;
          super(), this.name = fZ, this.attributes = GZ, this.id = zf(), this.trigger = aZ, this.parentId = null !== QZ && void 0 !== QZ ? QZ : this.id, this.trackUserActionsExcludeItem = pZ, this.importance = yZ, this._pushEvent = rZ, this._itemBuffer = new cs, this._transports = sZ, this._state = 0, this._start()
        }
        addItem(ZZ) {
          return 0 === this._state && (this._itemBuffer.addItem(ZZ), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Cf(), this._startTimeMono = Kf())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((ZZ => {
            this._transports.execute(ZZ)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const ZZ = Cf(),
            fZ = Kf() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ZZ => {
            if (function(ZZ, fZ) {
                return (null === fZ || void 0 === fZ ? void 0 : fZ(ZZ)) || "measurement" === ZZ.type && "web-vitals" === ZZ.payload.type
              }(ZZ, this.trackUserActionsExcludeItem)) return void this._transports.execute(ZZ);
            const fZ = ZQ(ZQ({}, ZZ), {}, {
              payload: ZQ(ZQ({}, ZZ.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(fZ)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", ZQ({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ZZ.toString(),
            userActionDuration: fZ.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Uf(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: ZZ => (ZZ.action = {
              id: this.id,
              name: this.name
            }, ZZ)
          })
        }
        getState() {
          return this._state
        }
      };
    const As = new nQ;

    function Ws(ZZ, fZ) {
      return !!ZZ && (0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.getState()) && (ZZ.addItem(fZ), !0))
    }
    var Ss = class extends aQ {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = sQ
        }
        initialize() {
          const {
            processUserEvent: ZZ,
            processUserActionStarted: fZ
          } = hs(uZ, (ZZ => this.logWarn(ZZ)));
          this._processUserEvent = ZZ, this._processKeydown = fZ => {
            [" ", "Enter"].includes(fZ.key) && ZZ(fZ)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = As.subscribe((ZZ => {
            let {
              type: QZ,
              userAction: aZ,
              initialActivityTimeout: sZ
            } = ZZ;
            "user_action_start" === QZ && fZ(aZ, sZ)
          }))
        }
        destroy() {
          var ZZ;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ZZ = this._userActionSub) || void 0 === ZZ || ZZ.unsubscribe()
        }
      },
      Ls = class extends aQ {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = sQ, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ZZ) {
          const fZ = {
            blockedURI: ZZ.blockedURI,
            columnNumber: ZZ.columnNumber,
            disposition: ZZ.disposition,
            documentURI: ZZ.documentURI,
            effectiveDirective: ZZ.effectiveDirective,
            lineNumber: ZZ.lineNumber,
            originalPolicy: ZZ.originalPolicy,
            referrer: ZZ.referrer,
            sample: ZZ.sample,
            sourceFile: ZZ.sourceFile,
            statusCode: ZZ.statusCode,
            violatedDirective: ZZ.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Uf(fZ))
        }
      };
    var es = class extends nQ {
      constructor(ZZ, fZ) {
        var QZ, aZ, sZ, GZ;
        super(), this._tracking = !1, this.eventsObservable = ZZ, this._options = {
          inactivityMs: null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.inactivityMs) && void 0 !== QZ ? QZ : 100,
          drainTimeoutMs: null !== (aZ = null === fZ || void 0 === fZ ? void 0 : fZ.drainTimeoutMs) && void 0 !== aZ ? aZ : 1e4,
          isOperationStart: null !== (sZ = null === fZ || void 0 === fZ ? void 0 : fZ.isOperationStart) && void 0 !== sZ ? sZ : () => {},
          isOperationEnd: null !== (GZ = null === fZ || void 0 === fZ ? void 0 : fZ.isOperationEnd) && void 0 !== GZ ? GZ : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ZZ => {
          var fZ;
          this._lastEventTime = Kf(), null === (fZ = this._currentEvents) || void 0 === fZ || fZ.push(ZZ);
          const QZ = this._options.isOperationStart(ZZ);
          var aZ;
          QZ && (null === (aZ = this._activeOperations) || void 0 === aZ || aZ.set(QZ, !0));
          const sZ = this._options.isOperationEnd(ZZ);
          var GZ;
          sZ && (null === (GZ = this._activeOperations) || void 0 === GZ || GZ.delete(sZ));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Kf(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ZZ;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ZZ = this.hasActiveOperations() ? Kf() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ZZ
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Ms(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Ms(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(ZZ) {
        ZZ && clearTimeout(ZZ)
      }
    };

    function Ms(ZZ, fZ, QZ) {
      return ZZ && clearTimeout(ZZ), ZZ = setTimeout((() => {
        fZ()
      }), QZ)
    }
    let Xs;
    const ds = new Set,
      Es = new Map;
    let ts, Hs, Ps, Us, ks, Vs, Ds, Ys, Os = !1;
    var Fs = class extends aQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = sQ
      }
      initialize() {
        const ZZ = Ks(),
          fZ = Gs(),
          QZ = function() {
            function ZZ(ZZ, fZ) {
              const QZ = null !== fZ && void 0 !== fZ ? fZ : location.href;
              QZ !== Hs && (ts.notify({
                type: "url-change",
                from: Hs,
                to: QZ,
                trigger: ZZ
              }), Hs = QZ)
            }
            if (ts || (ts = new nQ, Hs = location.href), !Os)
              if ("navigation" in window && "NavigateEvent" in window) {
                Ds = fZ => {
                  try {
                    const QZ = null === fZ || void 0 === fZ ? void 0 : fZ.destination;
                    (null === QZ || void 0 === QZ ? void 0 : QZ.sameDocument) && "string" === typeof QZ.url && ZZ("navigate", QZ.url)
                  } catch (QZ) {}
                }, window.navigation.addEventListener("navigate", Ds);
                const fZ = window.NavigateEvent;
                fZ && fZ.prototype && "function" === typeof fZ.prototype.intercept && (Ys || (Ys = fZ.prototype.intercept), fZ.prototype.intercept = function(fZ) {
                  try {
                    const fZ = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      QZ = null === this || void 0 === this ? void 0 : this.destination;
                    fZ && QZ && !1 === QZ.sameDocument && "string" === typeof QZ.url && ZZ("navigate-intercept", QZ.url)
                  } catch (QZ) {}
                  return Ys.call(this, fZ)
                }), Os = !0
              } else Ps || (Ps = window.history.pushState), window.history.pushState = function() {
                for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
                const sZ = Ps.apply(window.history, QZ);
                return ZZ("pushState"), sZ
              }, Us || (Us = window.history.replaceState), window.history.replaceState = function() {
                for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
                const sZ = Us.apply(window.history, QZ);
                return ZZ("replaceState"), sZ
              }, ks = () => ZZ("popstate"), Vs = () => ZZ("hashchange"), window.addEventListener("popstate", ks), window.addEventListener("hashchange", Vs), Os = !0;
            return ts
          }(),
          aZ = (sZ = ["pointerdown", "keydown"], Xs || (Xs = new nQ), sZ.forEach((ZZ => {
            if (!ds.has(ZZ)) {
              const fZ = () => {
                Xs.notify({
                  type: "interaction",
                  name: ZZ
                })
              };
              window.addEventListener(ZZ, fZ), ds.add(ZZ), Es.set(ZZ, fZ)
            }
          })), Xs);
        var sZ;
        const GZ = new es((new nQ).merge(ZZ, fZ, QZ), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ZZ => function(ZZ) {
            return ZZ.type === hQ
          }(ZZ) ? ZZ.request.requestId : void 0,
          isOperationEnd: ZZ => function(ZZ) {
            return ZZ.type === oQ
          }(ZZ) ? ZZ.request.requestId : void 0
        });
        GZ.filter((ZZ => "tracking-ended" === ZZ.message)).subscribe((ZZ => {
          var fZ, QZ;
          if ((null === (fZ = ZZ.events) || void 0 === fZ ? void 0 : fZ.some((ZZ => "url-change" === ZZ.type))) && (null === (QZ = ZZ.events) || void 0 === QZ ? void 0 : QZ.some((ZZ => "dom-mutation" === ZZ.type)))) {
            var aZ;
            const fZ = null === (aZ = ZZ.events) || void 0 === aZ ? void 0 : aZ.find((ZZ => "url-change" === ZZ.type));
            uZ.api.pushEvent("faro.navigation", {
              fromUrl: null === fZ || void 0 === fZ ? void 0 : fZ.from,
              toUrl: null === fZ || void 0 === fZ ? void 0 : fZ.to,
              sameDocument: String(!0),
              duration: ZZ.duration
            })
          }
        })), aZ.subscribe((() => {
          GZ.startTracking()
        }))
      }
    };

    function Ts() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const fZ = [new Ss, new HQ, new ia, new GQ, new UQ, new Fs];
      return !1 !== ZZ.enablePerformanceInstrumentation && fZ.unshift(new la), !1 !== ZZ.enableContentSecurityPolicyInstrumentation && fZ.push(new Ls), !1 !== ZZ.captureConsole && fZ.push(new tQ), fZ
    }
    var Rs = QZ(10981);
    let ms, ls;

    function xs() {
      const ZZ = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ms === ZZ && ls || (ls = new Rs.UAParser(ZZ).getResult(), ms = ZZ), ls
    }
    const ws = () => {
        const {
          browser: ZZ,
          os: fZ,
          ua: QZ
        } = xs(), {
          name: aZ,
          version: sZ
        } = ZZ, {
          name: GZ,
          version: pZ
        } = fZ, yZ = navigator.language, rZ = QZ.includes("Mobi"), NZ = function() {
          if (!aZ || !sZ) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== aZ && void 0 !== aZ ? aZ : PQ,
            version: null !== sZ && void 0 !== sZ ? sZ : PQ,
            os: `${null!==GZ&&void 0!==GZ?GZ:PQ} ${null!==pZ&&void 0!==pZ?pZ:PQ}`,
            userAgent: null !== QZ && void 0 !== QZ ? QZ : PQ,
            language: null !== yZ && void 0 !== yZ ? yZ : PQ,
            mobile: rZ,
            brands: null !== NZ && void 0 !== NZ ? NZ : PQ,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Bs = () => {
        const {
          name: ZZ,
          version: fZ
        } = xs().os;
        if (!ZZ && !fZ) return {};
        const QZ = {};
        return ZZ && (QZ.name = ZZ), fZ && (QZ.version = fZ), {
          os: QZ
        }
      };

    function ZG(ZZ) {
      var fZ, QZ, aZ;
      return {
        id: null !== (fZ = null === (QZ = uZ.config) || void 0 === QZ || null === (QZ = QZ.sessionTracking) || void 0 === QZ || null === (aZ = QZ.generateSessionId) || void 0 === aZ ? void 0 : aZ.call(QZ)) && void 0 !== fZ ? fZ : zf(),
        attributes: ZZ
      }
    }
    const fG = () => ({
      sdk: {
        name: "faro-web",
        version: sQ
      }
    });
    var QG = class extends QQ {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let aG = function(ZZ) {
      return ZZ.EXCEPTION = "exception", ZZ.LOG = "log", ZZ.MEASUREMENT = "measurement", ZZ.TRACE = "trace", ZZ.EVENT = "event", ZZ
    }({});
    const sG = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function GG(ZZ, fZ) {
      var QZ, aZ;
      if (void 0 === fZ) return ZZ;
      if (void 0 === ZZ) return {
        resourceSpans: fZ
      };
      const sZ = null === (QZ = ZZ.resourceSpans) || void 0 === QZ ? void 0 : QZ[0];
      if (void 0 === sZ) return ZZ;
      const GZ = (null === sZ || void 0 === sZ ? void 0 : sZ.scopeSpans) || [],
        pZ = (null === fZ || void 0 === fZ || null === (aZ = fZ[0]) || void 0 === aZ ? void 0 : aZ.scopeSpans) || [];
      return ZQ(ZQ({}, ZZ), {}, {
        resourceSpans: [ZQ(ZQ({}, sZ), {}, {
          scopeSpans: [...GZ, ...pZ]
        })]
      })
    }

    function pG(ZZ) {
      let fZ = {
        meta: {}
      };
      return void 0 !== ZZ[0] && (fZ.meta = ZZ[0].meta), ZZ.forEach((ZZ => {
        switch (ZZ.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const QZ = sG[ZZ.type],
              aZ = fZ[QZ];
            fZ = ZQ(ZQ({}, fZ), {}, {
              [QZ]: void 0 === aZ ? [ZZ.payload] : [...aZ, ZZ.payload]
            });
            break
          }
          case "trace":
            fZ = ZQ(ZQ({}, fZ), {}, {
              traces: GG(fZ.traces, ZZ.payload.resourceSpans)
            })
        }
      })), fZ
    }
    var yG = class extends QG {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ZZ, this.name = "@grafana/faro-web-sdk:transport-console", this.version = sQ
      }
      send(ZZ) {
        var fZ;
        return this.unpatchedConsole[null !== (fZ = this.options.level) && void 0 !== fZ ? fZ : JQ.DEBUG]("New event", pG([ZZ]))
      }
    };
    const rG = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      NG = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      gG = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      IG = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      CG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      KG = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function vG(ZZ) {
      let {
        weekday: fZ,
        day: QZ,
        month: aZ,
        year: sZ,
        hour: GZ,
        minute: pZ,
        second: yZ
      } = ZZ;
      if (sZ < 1900 || QZ < 1 || GZ > 23 || pZ > 59 || yZ > 60) return;
      const rZ = 60 === yZ,
        NZ = new Date(0);
      return NZ.setUTCFullYear(sZ, aZ, QZ), NZ.setUTCHours(GZ, pZ, rZ ? 59 : yZ, 0), NZ.getUTCDay() === fZ && NZ.getUTCDate() === QZ && NZ.getUTCMonth() === aZ && NZ.getUTCFullYear() === sZ && NZ.getUTCHours() === GZ && NZ.getUTCMinutes() === pZ && NZ.getUTCSeconds() === (rZ ? 59 : yZ) ? NZ.getTime() + (rZ ? 1e3 : 0) : void 0
    }
    var uG = class {
      constructor(ZZ) {
        this.options = ZZ, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ZZ = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const fZ = this.sequence++;
        let QZ = !1;
        return {
          deliver: function() {
            var QZ = Ra((function*(QZ) {
              const aZ = ZZ.options.getNow();
              let sZ, GZ = 0;
              for (;;) {
                var pZ, yZ, rZ;
                const NZ = ZZ.options.retry.maxAttempts - GZ,
                  gZ = yield ZZ.runAttempt((() => QZ(NZ, ZZ.unloading)), GZ > 0);
                if (GZ += gZ.attemptsMade, "success" === gZ.kind) return {
                  kind: "success",
                  attempts: GZ,
                  elapsedTimeMs: ZZ.options.getNow() - aZ
                };
                if (sZ = gZ.failure, "terminal" === gZ.kind || ZZ.unloading) return {
                  kind: "terminal",
                  attempts: GZ,
                  elapsedTimeMs: ZZ.options.getNow() - aZ,
                  failure: sZ
                };
                if (GZ >= ZZ.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: GZ,
                  elapsedTimeMs: ZZ.options.getNow() - aZ,
                  failure: sZ,
                  reason: "retries-exhausted"
                };
                if (null != gZ.retryAfterMs && gZ.retryAfterMs > ZZ.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: GZ,
                  elapsedTimeMs: ZZ.options.getNow() - aZ,
                  failure: sZ,
                  reason: "retry-after-too-long"
                };
                const IZ = Math.min(null !== (pZ = gZ.retryAfterMs) && void 0 !== pZ ? pZ : ZZ.options.retry.initialBackoffMs * Math.pow(ZZ.options.retry.backoffMultiplier, GZ - 1), ZZ.options.retry.maxBackoffMs);
                if (null === (yZ = (rZ = ZZ.options).onRetry) || void 0 === yZ || yZ.call(rZ, IZ, GZ + 1), yield ZZ.waitForTurn(fZ, IZ)) {
                  const fZ = ZZ.options.retry.maxAttempts - GZ,
                    sZ = yield ZZ.runAttempt((() => QZ(fZ, !0)));
                  return GZ += sZ.attemptsMade, {
                    kind: "success" === sZ.kind ? "success" : "terminal",
                    attempts: GZ,
                    elapsedTimeMs: ZZ.options.getNow() - aZ,
                    failure: "success" === sZ.kind ? void 0 : sZ.failure
                  }
                }
              }
            }));
            return function(ZZ) {
              return QZ.apply(this, arguments)
            }
          }(),
          release: () => {
            QZ || (QZ = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ZZ = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const fZ of ZZ) fZ.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((QZ, aZ) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const fZ = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ZZ().then((ZZ => {
                fZ(), QZ(ZZ)
              }), (ZZ => {
                fZ(), aZ(ZZ)
              }))
            },
            isRedelivery: fZ
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ZZ = this.options.getNow(),
            fZ = this.attemptQueue.findIndex((fZ => {
              let {
                isRedelivery: QZ
              } = fZ;
              return this.unloading || !QZ || ZZ >= this.nextSendAt
            }));
          if (fZ < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ZZ)));
          const [QZ] = this.attemptQueue.splice(fZ, 1);
          QZ.isRedelivery && !this.unloading && (this.nextSendAt = ZZ + 1), QZ.run()
        }
      }
      waitForTurn(ZZ, fZ) {
        const QZ = Math.min(fZ * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((fZ => {
          this.waiting.push({
            sequence: ZZ,
            readyAt: this.options.getNow() + QZ,
            resolve: fZ
          }), this.waiting.sort(((ZZ, fZ) => ZZ.readyAt === fZ.readyAt ? ZZ.sequence - fZ.sequence : ZZ.readyAt - fZ.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ZZ = this.waiting[0],
          fZ = ZZ.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const fZ = this.waiting.indexOf(ZZ);
          fZ >= 0 && this.waiting.splice(fZ, 1), ZZ.resolve(!1), this.scheduleNext()
        }), Math.max(0, fZ - this.options.getNow()))
      }
    };

    function qG(ZZ, fZ) {
      if (null == ZZ) return {};
      var QZ, aZ, sZ = function(ZZ, fZ) {
        if (null == ZZ) return {};
        var QZ = {};
        for (var aZ in ZZ)
          if ({}.hasOwnProperty.call(ZZ, aZ)) {
            if (fZ.includes(aZ)) continue;
            QZ[aZ] = ZZ[aZ]
          } return QZ
      }(ZZ, fZ);
      if (Object.getOwnPropertySymbols) {
        var GZ = Object.getOwnPropertySymbols(ZZ);
        for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.includes(QZ) || {}.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
      }
      return sZ
    }

    function zG(ZZ) {
      const {
        size: fZ,
        concurrency: QZ
      } = ZZ, aZ = [];
      let sZ = 0;
      const GZ = () => {
        if (sZ < QZ && aZ.length) {
          const {
            producer: ZZ,
            resolve: fZ,
            reject: QZ
          } = aZ.shift();
          sZ++, ZZ().then((ZZ => {
            sZ--, GZ(), fZ(ZZ)
          }), (ZZ => {
            sZ--, GZ(), QZ(ZZ)
          }))
        }
      };
      return {
        add: ZZ => {
          if (aZ.length + sZ >= fZ) throw new Error("Task buffer full");
          return new Promise(((fZ, QZ) => {
            aZ.push({
              producer: ZZ,
              resolve: fZ,
              reject: QZ
            }), GZ()
          }))
        }
      }
    }
    const hG = ["headers"],
      oG = ["keepalive", "signal"],
      nG = new Set([408, 425, 429, 500, 502, 503, 504]),
      JG = new Set([429, 503]);
    let cG = 0,
      bG = 0;
    var AG = class extends Error {};
    var WG = class extends QG {
      constructor(ZZ) {
        var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ;
        super(), this.options = ZZ, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = sQ, this.pendingCustomSends = 0, this.getNow = null !== (fZ = ZZ.getNow) && void 0 !== fZ ? fZ : Date.now, this.requestTimeoutMs = null !== (QZ = ZZ.requestTimeoutMs) && void 0 !== QZ ? QZ : 1e4, this.compressionEnabled = null !== (aZ = ZZ.requestCompression) && void 0 !== aZ && aZ && "undefined" !== typeof CompressionStream, ZZ.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new uG({
          bufferSize: null !== (sZ = ZZ.bufferSize) && void 0 !== sZ ? sZ : 30,
          concurrency: null !== (GZ = ZZ.concurrency) && void 0 !== GZ ? GZ : 5,
          retry: {
            maxAttempts: null !== (pZ = null === (yZ = ZZ.retry) || void 0 === yZ ? void 0 : yZ.maxAttempts) && void 0 !== pZ ? pZ : 3,
            initialBackoffMs: null !== (rZ = null !== (NZ = null === (gZ = ZZ.retry) || void 0 === gZ ? void 0 : gZ.initialBackoffMs) && void 0 !== NZ ? NZ : ZZ.defaultRateLimitBackoffMs) && void 0 !== rZ ? rZ : 1e3,
            maxBackoffMs: null !== (IZ = null === (CZ = ZZ.retry) || void 0 === CZ ? void 0 : CZ.maxBackoffMs) && void 0 !== IZ ? IZ : 3e4,
            backoffMultiplier: null !== (KZ = null === (vZ = ZZ.retry) || void 0 === vZ ? void 0 : vZ.backoffMultiplier) && void 0 !== KZ ? KZ : 2
          },
          getNow: this.getNow,
          getRandom: null !== (uZ = ZZ.getRandom) && void 0 !== uZ ? uZ : Math.random,
          onRetry: (ZZ, fZ) => {
            this.logDebug(`Retrying failed request after ${ZZ}ms. Attempt ${fZ}.`)
          }
        }), this.customPromiseBuffer = zG({
          size: null !== (qZ = ZZ.bufferSize) && void 0 !== qZ ? qZ : 30,
          concurrency: null !== (zZ = ZZ.concurrency) && void 0 !== zZ ? zZ : 5
        }), this.defaultPromiseBuffer = {
          add: ZZ => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ZZ);
            const fZ = this.deliveryQueue.reserve();
            if (!fZ) throw new Error("Task buffer full");
            return this.runBufferedTask(fZ, ZZ)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ZZ => {
          ZZ.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ZZ) {
        var fZ = this;
        return Ra((function*() {
          const QZ = fZ.promiseBuffer;
          if (QZ !== fZ.defaultPromiseBuffer || QZ.add !== fZ.defaultBufferAdd) {
            fZ.pendingCustomSends++;
            try {
              yield QZ.add((() => fZ.deliver(ZZ)))
            } catch (aZ) {
              fZ.logError("Permanent delivery failure", {
                error: aZ,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              fZ.pendingCustomSends--
            }
          } else yield fZ.deliver(ZZ)
        }))()
      }
      runBufferedTask(ZZ, fZ) {
        return Ra((function*() {
          let QZ;
          try {
            return yield ZZ.deliver(Ra((function*() {
              return QZ = yield fZ(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), QZ
          } finally {
            ZZ.release()
          }
        }))()
      }
      deliver(ZZ) {
        var fZ = this;
        return Ra((function*() {
          const QZ = fZ.deliveryQueue.reserve();
          if (QZ) try {
            const aZ = yield fZ.prepareRequest(ZZ), sZ = yield QZ.deliver(((ZZ, QZ) => fZ.performAttempt(aZ, ZZ, QZ)));
            "terminal" === sZ.kind && fZ.logError("retries-exhausted" === sZ.reason ? "Delivery retries exhausted" : "Permanent delivery failure", gf(gf({}, sZ.failure), {}, {
              reason: sZ.reason,
              attempts: sZ.attempts,
              elapsedTimeMs: sZ.elapsedTimeMs
            }))
          } catch (aZ) {
            fZ.logError("Permanent delivery failure", {
              error: aZ,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            QZ.release()
          } else fZ.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var ZZ;
        return [this.options.url].concat(null !== (ZZ = this.config.ignoreUrls) && void 0 !== ZZ ? ZZ : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(ZZ) {
        var fZ = this;
        return Ra((function*() {
          var QZ, aZ;
          const sZ = pG(ZZ),
            GZ = null === (QZ = sZ.meta.session) || void 0 === QZ ? void 0 : QZ.id,
            pZ = JSON.stringify(sZ),
            yZ = null !== (aZ = fZ.options.requestOptions) && void 0 !== aZ ? aZ : {},
            {
              headers: rZ = {}
            } = yZ,
            NZ = qG(yZ, hG),
            {
              keepalive: gZ,
              signal: IZ
            } = NZ,
            CZ = qG(NZ, oG),
            KZ = {};
          for (const [ZZ, fZ] of Object.entries(rZ)) KZ[ZZ] = "function" === typeof fZ ? yield fZ(): fZ;
          let vZ = pZ,
            uZ = function(ZZ) {
              return "undefined" === typeof TextEncoder ? ZZ.length : (new TextEncoder).encode(ZZ).byteLength
            }(pZ);
          const qZ = {};
          return fZ.compressionEnabled && (vZ = yield fZ.compress(pZ), uZ = vZ.size, qZ["Content-Encoding"] = "gzip"), {
            bodySize: uZ,
            sessionId: GZ,
            requestInit: gf({
              method: "POST",
              headers: gf(gf(gf(gf(gf({
                "Content-Type": "application/json"
              }, qZ), KZ), fZ.options.apiKey ? {
                "x-api-key": fZ.options.apiKey
              } : {}), GZ ? {
                "x-faro-session-id": GZ
              } : {}), {}, {
                "Idempotency-Key": zf(20)
              }),
              body: vZ
            }, CZ)
          }
        }))()
      }
      performAttempt(ZZ, fZ, QZ) {
        var aZ = this;
        return Ra((function*() {
          var sZ;
          const GZ = null === (sZ = aZ.options.requestOptions) || void 0 === sZ ? void 0 : sZ.signal;
          if (null === GZ || void 0 === GZ ? void 0 : GZ.aborted) return {
            kind: "terminal",
            failure: {
              error: GZ.reason
            },
            attemptsMade: 0
          };
          let pZ = 0;
          try {
            var yZ;
            const sZ = yield aZ.fetchWithKeepaliveFallback(ZZ.requestInit, ZZ.bodySize, !!QZ || (null === (yZ = aZ.options.requestOptions) || void 0 === yZ ? void 0 : yZ.keepalive), fZ, (() => pZ++));
            if (aZ.handleResponse(sZ, ZZ.sessionId), sZ.status >= 200 && sZ.status < 300) return {
              kind: "success",
              attemptsMade: pZ
            };
            const GZ = {
              status: sZ.status
            };
            return !nG.has(sZ.status) || QZ ? {
              kind: "terminal",
              failure: GZ,
              attemptsMade: pZ
            } : {
              kind: "retry",
              failure: GZ,
              attemptsMade: pZ,
              retryAfterMs: JG.has(sZ.status) ? aZ.getRetryAfterDelayMs(sZ) : void 0
            }
          } catch (rZ) {
            const ZZ = {
              error: rZ
            };
            return (null === GZ || void 0 === GZ ? void 0 : GZ.aborted) || !aZ.isFetchNetworkError(rZ) || QZ ? {
              kind: "terminal",
              failure: ZZ,
              attemptsMade: pZ
            } : {
              kind: "retry",
              failure: ZZ,
              attemptsMade: pZ
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ZZ, fZ, QZ, aZ, sZ) {
        var GZ = this;
        return Ra((function*() {
          const pZ = GZ.getNow(),
            yZ = GZ.reserveKeepalive(fZ, QZ);
          try {
            return yield GZ.fetchWithTimeout(gf(gf({}, ZZ), {}, {
              keepalive: yZ.keepalive
            }), GZ.requestTimeoutMs, sZ)
          } catch (NZ) {
            var rZ;
            if (yZ.keepalive && aZ > 1 && GZ.isFetchNetworkError(NZ) && !(NZ instanceof AG) && !(null === (rZ = GZ.options.requestOptions) || void 0 === rZ || null === (rZ = rZ.signal) || void 0 === rZ ? void 0 : rZ.aborted)) {
              GZ.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const fZ = GZ.requestTimeoutMs - (GZ.getNow() - pZ);
              return GZ.fetchWithTimeout(gf(gf({}, ZZ), {}, {
                keepalive: !1
              }), fZ, sZ)
            }
            throw NZ
          } finally {
            yZ.release()
          }
        }))()
      }
      fetchWithTimeout(ZZ, fZ, QZ) {
        var aZ = this;
        return Ra((function*() {
          var sZ;
          const GZ = null === (sZ = aZ.options.requestOptions) || void 0 === sZ ? void 0 : sZ.signal;
          if (aZ.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return QZ(), fetch(aZ.options.url, gf(gf({}, ZZ), {}, {
            signal: GZ
          }));
          if (fZ <= 0) throw new AG("Request timed out");
          const pZ = new AbortController,
            yZ = () => pZ.abort(null === GZ || void 0 === GZ ? void 0 : GZ.reason);
          null === GZ || void 0 === GZ || GZ.addEventListener("abort", yZ, {
            once: !0
          });
          let rZ = !1;
          const NZ = setTimeout((() => {
            rZ = !0, pZ.abort()
          }), fZ);
          try {
            return QZ(), yield fetch(aZ.options.url, gf(gf({}, ZZ), {}, {
              signal: pZ.signal
            }))
          } catch (gZ) {
            if (rZ && !(null === GZ || void 0 === GZ ? void 0 : GZ.aborted)) throw new AG("Request timed out");
            throw gZ
          } finally {
            clearTimeout(NZ), null === GZ || void 0 === GZ || GZ.removeEventListener("abort", yZ)
          }
        }))()
      }
      getRetryAfterDelayMs(ZZ) {
        const fZ = ZZ.headers.get("Retry-After");
        if (!fZ) return;
        if (/^\d+$/.test(fZ)) {
          const ZZ = 1e3 * Number(fZ);
          return Number.isFinite(ZZ) ? ZZ : Number.POSITIVE_INFINITY
        }
        const QZ = this.getNow(),
          aZ = function(ZZ, fZ) {
            const QZ = rG.exec(ZZ);
            if (QZ) {
              const [, ZZ, fZ, aZ, sZ, GZ, pZ, yZ] = QZ;
              return vG({
                weekday: IG.indexOf(ZZ),
                day: Number(fZ),
                month: KG.indexOf(aZ),
                year: Number(sZ),
                hour: Number(GZ),
                minute: Number(pZ),
                second: Number(yZ)
              })
            }
            const aZ = NG.exec(ZZ);
            if (aZ) {
              const [, ZZ, QZ, pZ, yZ, rZ, NZ, gZ] = aZ, IZ = new Date(fZ);
              if (Number.isNaN(IZ.getTime())) return;
              const CZ = IZ.getUTCFullYear();
              let KZ = 100 * Math.floor(CZ / 100) + Number(yZ);
              KZ < CZ && (KZ += 100);
              const vZ = KG.indexOf(pZ),
                uZ = {
                  month: vZ,
                  day: Number(QZ),
                  hour: Number(rZ),
                  minute: Number(NZ),
                  second: Number(gZ),
                  millisecond: 0
                },
                qZ = {
                  month: IZ.getUTCMonth(),
                  day: IZ.getUTCDate(),
                  hour: IZ.getUTCHours(),
                  minute: IZ.getUTCMinutes(),
                  second: IZ.getUTCSeconds(),
                  millisecond: IZ.getUTCMilliseconds()
                };
              return (KZ > CZ + 50 || KZ === CZ + 50 && (GZ = qZ, ((sZ = uZ).month - GZ.month || sZ.day - GZ.day || sZ.hour - GZ.hour || sZ.minute - GZ.minute || sZ.second - GZ.second || sZ.millisecond - GZ.millisecond) > 0)) && (KZ -= 100), vG({
                weekday: CG.indexOf(ZZ),
                day: Number(QZ),
                month: vZ,
                year: KZ,
                hour: Number(rZ),
                minute: Number(NZ),
                second: Number(gZ)
              })
            }
            var sZ, GZ;
            const pZ = gG.exec(ZZ);
            if (!pZ) return;
            const [, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ] = pZ;
            return vG({
              weekday: IG.indexOf(yZ),
              day: Number(null !== NZ && void 0 !== NZ ? NZ : gZ),
              month: KG.indexOf(rZ),
              year: Number(vZ),
              hour: Number(IZ),
              minute: Number(CZ),
              second: Number(KZ)
            })
          }(fZ, QZ);
        return null == aZ ? void 0 : Math.max(0, aZ - QZ)
      }
      reserveKeepalive(ZZ, fZ) {
        if (!1 === fZ || ZZ > 6e4 || cG + ZZ > 6e4 || bG >= 9) return {
          keepalive: !1,
          release: Tf
        };
        cG += ZZ, bG++;
        let QZ = !1;
        return {
          keepalive: !0,
          release: () => {
            QZ || (QZ = !0, cG -= ZZ, bG--)
          }
        }
      }
      handleResponse(ZZ, fZ) {
        202 === ZZ.status && "invalid" === ZZ.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), fZ), ZZ.text().catch(Tf)
      }
      isFetchNetworkError(ZZ) {
        return ZZ instanceof TypeError || ZZ instanceof AG || ZZ instanceof DOMException && "AbortError" === ZZ.name
      }
      compress(ZZ) {
        return Ra((function*() {
          const fZ = [],
            QZ = new ReadableStream({
              start(fZ) {
                fZ.enqueue((new TextEncoder).encode(ZZ)), fZ.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ZZ,
              value: aZ
            } = yield QZ.read();
            if (ZZ) return new Blob(fZ);
            fZ.push(aZ)
          }
        }))()
      }
      extendFaroSession(ZZ, fZ, QZ) {
        var aZ, sZ;
        const GZ = ZZ.sessionTracking;
        if (!(null === GZ || void 0 === GZ ? void 0 : GZ.enabled)) return void fZ("Session expired.");
        const {
          fetchUserSession: pZ,
          storeUserSession: yZ
        } = Ff(GZ), rZ = null === (aZ = this.metas.value.session) || void 0 === aZ ? void 0 : aZ.id, NZ = null === (sZ = pZ()) || void 0 === sZ ? void 0 : sZ.sessionId;
        QZ && QZ === rZ && QZ === NZ ? (Xf({
          fetchUserSession: pZ,
          storeUserSession: yZ
        })({
          forceSessionExtend: !0
        }), fZ("Session expired; created new session.")) : fZ("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const SG = () => {
      const ZZ = window.k6;
      return {
        k6: gf({
          isK6Browser: !0
        }, (null === ZZ || void 0 === ZZ ? void 0 : ZZ.testRunId) && {
          testRunId: null === ZZ || void 0 === ZZ ? void 0 : ZZ.testRunId
        })
      }
    };
    let LG, eG;

    function MG() {
      let {
        generatePageId: ZZ,
        initialPageMeta: fZ
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const QZ = location.href;
        return eZ(ZZ) && LG !== QZ && (LG = QZ, eG = ZZ(location)), {
          page: gf(gf({
            url: QZ
          }, eG ? {
            id: eG
          } : {}), fZ)
        }
      }
    }

    function XG() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fQ,
        fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const QZ = mf;
      return fZ > 0 && (QZ.error = fZ >= 1 ? function() {
        for (var fZ = arguments.length, aZ = new Array(fZ), sZ = 0; sZ < fZ; sZ++) aZ[sZ] = arguments[sZ];
        ZZ.error(`${QZ.prefix}\n`, ...aZ)
      } : Tf, QZ.warn = fZ >= 2 ? function() {
        for (var fZ = arguments.length, aZ = new Array(fZ), sZ = 0; sZ < fZ; sZ++) aZ[sZ] = arguments[sZ];
        ZZ.warn(`${QZ.prefix}\n`, ...aZ)
      } : Tf, QZ.info = fZ >= 3 ? function() {
        for (var fZ = arguments.length, aZ = new Array(fZ), sZ = 0; sZ < fZ; sZ++) aZ[sZ] = arguments[sZ];
        ZZ.info(`${QZ.prefix}\n`, ...aZ)
      } : Tf, QZ.debug = fZ >= 4 ? function() {
        for (var fZ = arguments.length, aZ = new Array(fZ), sZ = 0; sZ < fZ; sZ++) aZ[sZ] = arguments[sZ];
        ZZ.debug(`${QZ.prefix}\n`, ...aZ)
      } : Tf), QZ
    }
    const dG = "faro",
      EG = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      tG = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function iG(ZZ) {
      var fZ, QZ, sZ, GZ, pZ, yZ;
      const rZ = [],
        gZ = XG(ZZ.unpatchedConsole, ZZ.internalLoggerLevel);
      ZZ.transports ? ((ZZ.url || ZZ.apiKey) && gZ.error('if "transports" is defined, "url" and "apiKey" should not be defined'), rZ.push(...ZZ.transports)) : ZZ.url ? rZ.push(new WG({
        url: ZZ.url,
        apiKey: ZZ.apiKey,
        requestCompression: ZZ.requestCompression
      })) : gZ.error('either "url" or "transports" must be defined');
      const {
        dedupe: IZ = !0,
        eventDomain: CZ = aZ,
        globalObjectKey: KZ = dG,
        instrumentations: vZ = Ts(),
        internalLoggerLevel: uZ = lf,
        isolate: qZ = !1,
        logArgsSerializer: zZ = EQ,
        metas: hZ = PG(ZZ),
        paused: oZ = !1,
        preventGlobalExposure: nZ = !1,
        unpatchedConsole: JZ = fQ,
        url: cZ,
        experimental: bZ
      } = ZZ, AZ = qG(ZZ, tG), WZ = null !== (fZ = null === bZ || void 0 === bZ ? void 0 : bZ.trackNavigation) && void 0 !== fZ && fZ, SZ = {
        dataAttributeName: Ba(null !== (QZ = null === (sZ = ZZ.userActionsInstrumentation) || void 0 === sZ ? void 0 : sZ.dataAttributeName) && void 0 !== QZ ? QZ : xa),
        excludeItem: null === (GZ = ZZ.userActionsInstrumentation) || void 0 === GZ ? void 0 : GZ.excludeItem,
        initialActivityTimeout: Zs(null === (pZ = ZZ.userActionsInstrumentation) || void 0 === pZ ? void 0 : pZ.initialActivityTimeout, 100, (ZZ => gZ.warn(ZZ)))
      };
      return gf(gf({}, AZ), {}, {
        batching: gf(gf({}, EG), ZZ.batching),
        dedupe: IZ,
        globalObjectKey: KZ,
        instrumentations: HG(vZ, ZZ),
        internalLoggerLevel: uZ,
        isolate: qZ,
        logArgsSerializer: zZ,
        metas: hZ,
        parseStacktrace: zQ,
        paused: oZ,
        preventGlobalExposure: nZ,
        transports: rZ,
        unpatchedConsole: JZ,
        eventDomain: CZ,
        ignoreUrls: [...null !== (yZ = ZZ.ignoreUrls) && void 0 !== yZ ? yZ : [], ...cZ ? [cZ] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: gf(gf(gf({}, NZ), ZZ.sessionTracking), UG({
          trackGeolocation: ZZ.trackGeolocation,
          sessionTracking: ZZ.sessionTracking
        })),
        userActionsInstrumentation: SZ,
        experimental: {
          trackNavigation: WZ
        }
      })
    }

    function HG(ZZ, fZ) {
      let {
        experimental: QZ
      } = fZ;
      var aZ;
      const sZ = null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.trackNavigation) && void 0 !== aZ && aZ;
      return ZZ.filter((ZZ => !("@grafana/faro-web-sdk:instrumentation-navigation" === ZZ.name && !sZ)))
    }

    function PG(ZZ) {
      var fZ, QZ, aZ;
      const {
        page: sZ,
        generatePageId: GZ
      } = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.pageTracking) && void 0 !== fZ ? fZ : {}, pZ = [ws, Bs, MG({
        generatePageId: GZ,
        initialPageMeta: sZ
      }), ...null !== (QZ = ZZ.metas) && void 0 !== QZ ? QZ : [], fG];
      return LZ(null === (aZ = window) || void 0 === aZ ? void 0 : aZ.k6) ? [...pZ, SG] : pZ
    }

    function UG(ZZ) {
      let {
        trackGeolocation: fZ,
        sessionTracking: QZ
      } = ZZ;
      var aZ;
      const sZ = {};
      return WZ(fZ) && (sZ.geoLocationTrackingEnabled = fZ), RZ(sZ) ? {} : {
        session: gf(gf({}, null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.session) && void 0 !== aZ ? aZ : {}), {}, {
          overrides: sZ
        })
      }
    }
    const kG = new WeakSet;

    function VG(ZZ) {
      return kG.add(ZZ), ZZ
    }

    function DG(ZZ, fZ) {
      if (ZZ.capture) return VG(ZZ.capture(fZ));
      const QZ = VG(ZZ.value);
      return null === fZ || void 0 === fZ || fZ(), QZ
    }

    function YG(ZZ) {
      const fZ = `__faroBundleId_${ZZ}`,
        QZ = null === gZ || void 0 === gZ ? void 0 : gZ[fZ];
      if ("string" === typeof QZ && "" !== QZ) return QZ;
      const aZ = "undefined" !== typeof window ? window[fZ] : void 0;
      return "string" === typeof aZ && "" !== aZ ? aZ : void 0
    }

    function OG(ZZ) {
      var fZ, QZ;
      const aZ = ZZ.config.app.name,
        sZ = aZ ? function(ZZ) {
          return null === gZ || void 0 === gZ ? void 0 : gZ[`__faroGitHash_${ZZ}`]
        }(aZ) : void 0,
        GZ = {
          sdk: {
            version: sQ,
            name: "faro"
          },
          app: ZQ({
            bundleId: aZ && YG(aZ)
          }, void 0 !== sZ ? {
            gitHash: sZ
          } : {})
        },
        pZ = null === (fZ = ZZ.config.sessionTracking) || void 0 === fZ ? void 0 : fZ.session;
      pZ && ZZ.api.setSession(pZ), ZZ.config.app && (GZ.app = ZQ(ZQ({}, ZZ.config.app), GZ.app)), ZZ.config.user && (GZ.user = ZZ.config.user), ZZ.config.view && (GZ.view = ZZ.config.view), ZZ.metas.add(GZ, ...null !== (QZ = ZZ.config.metas) && void 0 !== QZ ? QZ : [])
    }
    var FG = class {
      constructor(ZZ, fZ) {
        var QZ, aZ;
        this.signalBuffer = [], this.itemLimit = null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.itemLimit) && void 0 !== QZ ? QZ : 50, this.sendTimeout = null !== (aZ = null === fZ || void 0 === fZ ? void 0 : fZ.sendTimeout) && void 0 !== aZ ? aZ : 250, this.paused = (null === fZ || void 0 === fZ ? void 0 : fZ.paused) || !1, this.sendFn = ZZ, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(ZZ) {
        this.paused || (this.signalBuffer.push(ZZ), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(ZZ) {
        const fZ = new Map;
        return ZZ.forEach((ZZ => {
          const QZ = JSON.stringify(ZZ.meta);
          let aZ = fZ.get(QZ);
          aZ = void 0 === aZ ? [ZZ] : [...aZ, ZZ], fZ.set(QZ, aZ)
        })), Array.from(fZ.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ZZ = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ZZ).forEach(this.sendFn)
        } catch (fZ) {
          throw this.signalBuffer = [...ZZ, ...this.signalBuffer], this.trimBufferToLimit(), fZ
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function TG(ZZ, fZ, QZ, aZ) {
      var sZ;
      fZ.debug("Initializing transports");
      const GZ = [];
      let pZ = [];
      const yZ = ZZ => {
        let fZ = ZZ;
        for (const aZ of pZ) {
          const ZZ = fZ.map(aZ).filter(Boolean);
          if (0 === ZZ.length) return [];
          fZ = RG(ZZ, QZ)
        }
        return fZ
      };
      let rZ;
      (null === (sZ = QZ.batching) || void 0 === sZ ? void 0 : sZ.enabled) && (rZ = new FG((ZZ => {
        const QZ = yZ(ZZ);
        if (0 !== QZ.length)
          for (const aZ of GZ) fZ.debug(`Transporting item using ${aZ.name}\n`, QZ), aZ.isBatched() && aZ.send(QZ)
      }), {
        sendTimeout: QZ.batching.sendTimeout,
        itemLimit: QZ.batching.itemLimit,
        paused: QZ.paused
      }));
      return {
        add: function() {
          fZ.debug("Adding transports");
          for (var sZ = arguments.length, pZ = new Array(sZ), yZ = 0; yZ < sZ; yZ++) pZ[yZ] = arguments[yZ];
          pZ.forEach((sZ => {
            fZ.debug(`Adding "${sZ.name}" transport`), GZ.some((ZZ => ZZ === sZ)) ? fZ.warn(`Transport ${sZ.name} is already added`) : (sZ.unpatchedConsole = ZZ, sZ.internalLogger = fZ, sZ.config = QZ, sZ.metas = aZ, GZ.push(sZ))
          }))
        },
        addBeforeSendHooks: function() {
          fZ.debug("Adding beforeSendHooks\n", pZ);
          for (var ZZ = arguments.length, QZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = arguments[aZ];
          QZ.forEach((ZZ => {
            ZZ && pZ.push(ZZ)
          }))
        },
        getBeforeSendHooks: () => [...pZ],
        execute: ZZ => {
          var sZ;
          if (!QZ.paused && Yf(aZ).shouldCapture()) {
            if (IZ = ZZ.meta, !kG.has(IZ)) {
              var pZ, NZ, gZ;
              const fZ = null === (pZ = aZ.value.session) || void 0 === pZ ? void 0 : pZ.id,
                sZ = DG(aZ);
              if (QZ.paused) return;
              const GZ = ZQ({}, ZZ.meta);
              (null === (NZ = GZ.session) || void 0 === NZ ? void 0 : NZ.id) === fZ && (null === (gZ = sZ.session) || void 0 === gZ ? void 0 : gZ.id) !== fZ && (void 0 === sZ.session ? delete GZ.session : GZ.session = sZ.session), ZZ = ZQ(ZQ({}, ZZ), {}, {
                meta: VG(GZ)
              })
            }
            var IZ;
            (null === (sZ = QZ.batching) || void 0 === sZ ? void 0 : sZ.enabled) && (null === rZ || void 0 === rZ || rZ.addItem(ZZ)), (ZZ => {
              var aZ;
              if ((null === (aZ = QZ.batching) || void 0 === aZ ? void 0 : aZ.enabled) && GZ.every((ZZ => ZZ.isBatched()))) return;
              const [sZ] = yZ([ZZ]);
              if (void 0 !== sZ)
                for (const yZ of GZ) {
                  var pZ;
                  fZ.debug(`Transporting item using ${yZ.name}\n`, sZ), yZ.isBatched() ? (null === (pZ = QZ.batching) || void 0 === pZ ? void 0 : pZ.enabled) || yZ.send([sZ]) : yZ.send(sZ)
                }
            })(ZZ)
          }
        },
        isPaused: () => QZ.paused,
        pause: () => {
          fZ.debug("Pausing transports"), null === rZ || void 0 === rZ || rZ.pause(), QZ.paused = !0
        },
        remove: function() {
          fZ.debug("Removing transports");
          for (var ZZ = arguments.length, QZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = arguments[aZ];
          QZ.forEach((ZZ => {
            fZ.debug(`Removing "${ZZ.name}" transport`);
            const QZ = GZ.indexOf(ZZ); - 1 !== QZ ? GZ.splice(QZ, 1) : fZ.warn(`Transport "${ZZ.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ZZ = arguments.length, QZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = arguments[aZ];
          fZ.debug("Removing beforeSendHooks"), pZ = pZ.filter((ZZ => !QZ.includes(ZZ)))
        },
        get transports() {
          return [...GZ]
        },
        unpause: () => {
          fZ.debug("Unpausing transports"), null === rZ || void 0 === rZ || rZ.start(), QZ.paused = !1
        }
      }
    }

    function RG(ZZ, fZ) {
      if (fZ.preserveOriginalError)
        for (const QZ of ZZ) "exception" === QZ.type && delete QZ.payload.originalError;
      return ZZ
    }
    let mG = fQ;

    function lG(ZZ) {
      var fZ;
      return mG = null !== (fZ = ZZ.unpatchedConsole) && void 0 !== fZ ? fZ : mG, mG
    }
    let xG, wG = mf;

    function jG(ZZ, fZ) {
      return wG = XG(ZZ, fZ.internalLoggerLevel), wG
    }

    function BG(ZZ) {
      let {
        internalLogger: fZ,
        config: QZ,
        metas: aZ,
        transports: sZ,
        tracesApi: GZ,
        userActionsApi: pZ
      } = ZZ;
      var yZ;
      fZ.debug("Initializing exceptions API");
      let rZ = null;
      xG = null !== (yZ = QZ.parseStacktrace) && void 0 !== yZ ? yZ : xG;
      const NZ = ZZ => {
          fZ.debug("Changing stacktrace parser"), xG = null !== ZZ && void 0 !== ZZ ? ZZ : xG
        },
        {
          ignoreErrors: gZ = [],
          preserveOriginalError: IZ
        } = QZ;
      return NZ(QZ.parseStacktrace), {
        changeStacktraceParser: NZ,
        getStacktraceParser: () => xG,
        pushError: function(ZZ) {
          let {
            skipDedupe: yZ,
            stackFrames: NZ,
            type: CZ,
            context: KZ,
            spanContext: vZ,
            timestampOverwriteMs: uZ,
            originalError: qZ,
            fingerprint: zZ,
            fatal: hZ
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ZZ, fZ) {
              const {
                message: QZ,
                name: aZ,
                stack: sZ
              } = fZ;
              return GZ = ZZ, pZ = QZ + " " + aZ + " " + sZ, GZ.some((ZZ => cZ(ZZ) ? pZ.includes(ZZ) : !!pZ.match(ZZ)));
              var GZ, pZ
            }(gZ, null !== qZ && void 0 !== qZ ? qZ : ZZ)) try {
            var oZ, nZ;
            if (!Yf(aZ).shouldCapture()) return;
            const gZ = Uf(ZQ(ZQ({}, function(ZZ) {
                let fZ = ZZ.cause;
                PZ(fZ) ? fZ = ZZ.cause.toString() : null !== fZ && (LZ(ZZ.cause) || MZ(ZZ.cause)) ? fZ = Pf(ZZ.cause) : null != fZ && (fZ = ZZ.cause.toString());
                return null == fZ ? {} : {
                  cause: fZ
                }
              }(null !== qZ && void 0 !== qZ ? qZ : ZZ)), null !== KZ && void 0 !== KZ ? KZ : {})),
              cZ = ZQ(ZQ(ZQ(ZQ({
                type: CZ || ZZ.name || "Error",
                value: ZZ.message,
                timestamp: uZ ? uf(uZ) : vf(),
                trace: vZ ? {
                  trace_id: vZ.traceId,
                  span_id: vZ.spanId
                } : GZ.getTraceContext()
              }, RZ(gZ) ? {} : {
                context: gZ
              }), IZ ? {
                originalError: qZ
              } : {}), zZ ? {
                fingerprint: zZ
              } : {}), void 0 !== hZ ? {
                fatal: hZ
              } : {});
            NZ = null !== (oZ = NZ) && void 0 !== oZ ? oZ : ZZ.stack ? null === xG || void 0 === xG ? void 0 : xG(ZZ).frames : void 0, (null === NZ || void 0 === NZ ? void 0 : NZ.length) && (cZ.stacktrace = {
              frames: NZ
            });
            const bZ = {
              type: cZ.type,
              value: cZ.value,
              stacktrace: cZ.stacktrace,
              context: cZ.context,
              fingerprint: cZ.fingerprint,
              fatal: null !== (nZ = cZ.fatal) && void 0 !== nZ && nZ
            };
            if (!yZ && QZ.dedupe && !JZ(rZ) && hf(bZ, rZ)) return void fZ.debug("Skipping error push because it is the same as the last one\n", cZ);
            const AZ = rZ,
              WZ = DG(aZ);
            if (rZ !== AZ && !yZ && QZ.dedupe && hf(bZ, rZ)) return;
            rZ = bZ;
            const SZ = {
              meta: WZ,
              payload: cZ,
              type: "exception"
            };
            fZ.debug("Pushing exception\n", SZ), Ws(pZ.getActiveUserAction(), SZ) || sZ.execute(SZ)
          } catch (bZ) {
            fZ.error("Error pushing event", bZ)
          }
        }
      }
    }

    function Zp(ZZ, fZ, QZ, aZ, sZ) {
      fZ.debug("Initializing API");
      let GZ = null;
      const pZ = function(ZZ) {
          let {
            transports: fZ,
            internalLogger: QZ,
            config: aZ,
            pushEvent: sZ
          } = ZZ;
          var GZ;
          const pZ = null === (GZ = aZ.userActionsInstrumentation) || void 0 === GZ ? void 0 : GZ.excludeItem;
          let yZ;
          const rZ = () => yZ;
          return {
            startUserAction: (ZZ, aZ, GZ) => {
              if (void 0 === rZ()) {
                const QZ = new bs({
                  name: ZZ,
                  transports: fZ,
                  attributes: aZ,
                  trigger: (null === GZ || void 0 === GZ ? void 0 : GZ.triggerName) || "faroApiCall",
                  importance: (null === GZ || void 0 === GZ ? void 0 : GZ.importance) || ns.Normal,
                  trackUserActionsExcludeItem: pZ,
                  pushEvent: sZ
                });
                return QZ.filter((ZZ => [3, 2].includes(ZZ))).first().subscribe((() => {
                  yZ = void 0
                })), As.notify({
                  type: os,
                  userAction: QZ,
                  initialActivityTimeout: null === GZ || void 0 === GZ ? void 0 : GZ.initialActivityTimeout
                }), yZ = QZ, yZ
              }
              QZ.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: rZ
          }
        }({
          transports: sZ,
          config: QZ,
          internalLogger: fZ,
          pushEvent: (ZZ, QZ, aZ, sZ) => {
            GZ ? GZ(ZZ, QZ, aZ, sZ) : fZ.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ZZ,
              attributes: QZ,
              domain: aZ,
              options: sZ
            })
          }
        }),
        yZ = function(ZZ, fZ, QZ, aZ, sZ) {
          let GZ;
          return fZ.debug("Initializing traces API"), {
            getOTEL: () => GZ,
            getTraceContext: () => {
              const ZZ = null === GZ || void 0 === GZ ? void 0 : GZ.trace.getSpanContext(GZ.context.active());
              return ZZ ? {
                trace_id: ZZ.traceId,
                span_id: ZZ.spanId
              } : void 0
            },
            initOTEL: (ZZ, QZ) => {
              fZ.debug("Initializing OpenTelemetry"), GZ = {
                trace: ZZ,
                context: QZ
              }
            },
            isOTELInitialized: () => !!GZ,
            pushTraces: ZZ => {
              try {
                if (!Yf(aZ).shouldCapture()) return;
                const QZ = {
                  type: "trace",
                  payload: ZZ,
                  meta: DG(aZ)
                };
                fZ.debug("Pushing trace\n", QZ), sZ.execute(QZ)
              } catch (QZ) {
                fZ.error("Error pushing trace\n", QZ)
              }
            }
          }
        }(0, fZ, 0, aZ, sZ),
        rZ = {
          unpatchedConsole: ZZ,
          internalLogger: fZ,
          userActionsApi: pZ,
          config: QZ,
          metas: aZ,
          transports: sZ,
          tracesApi: yZ
        },
        NZ = function(ZZ) {
          let {
            internalLogger: fZ,
            config: QZ,
            metas: aZ,
            transports: sZ,
            tracesApi: GZ,
            userActionsApi: pZ
          } = ZZ, yZ = null;
          return {
            pushEvent: function(ZZ, rZ, NZ) {
              let {
                skipDedupe: gZ,
                spanContext: IZ,
                timestampOverwriteMs: CZ,
                customPayloadTransformer: KZ = ZZ => ZZ
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Yf(aZ).shouldCapture()) return;
                const vZ = Uf(rZ),
                  uZ = KZ({
                    name: ZZ,
                    domain: null !== NZ && void 0 !== NZ ? NZ : QZ.eventDomain,
                    attributes: RZ(vZ) ? void 0 : vZ,
                    timestamp: CZ ? uf(CZ) : vf(),
                    trace: IZ ? {
                      trace_id: IZ.traceId,
                      span_id: IZ.spanId
                    } : GZ.getTraceContext()
                  }),
                  qZ = {
                    name: uZ.name,
                    attributes: uZ.attributes,
                    domain: uZ.domain
                  };
                if (!gZ && QZ.dedupe && !JZ(yZ) && hf(qZ, yZ)) return void fZ.debug("Skipping event push because it is the same as the last one\n", uZ);
                const zZ = yZ,
                  hZ = DG(aZ);
                if (yZ !== zZ && !gZ && QZ.dedupe && hf(qZ, yZ)) return;
                yZ = qZ;
                const oZ = {
                  meta: hZ,
                  payload: uZ,
                  type: "event"
                };
                fZ.debug("Pushing event\n", oZ), Ws(pZ.getActiveUserAction(), oZ) || sZ.execute(oZ)
              } catch (vZ) {
                fZ.error("Error pushing event", vZ)
              }
            }
          }
        }(rZ);
      return GZ = NZ.pushEvent, ZQ(ZQ(ZQ(ZQ(ZQ(ZQ(ZQ({}, yZ), BG(rZ)), function(ZZ) {
        let fZ, QZ, aZ, sZ, {
          internalLogger: GZ,
          metas: pZ
        } = ZZ;
        GZ.debug("Initializing meta API");
        const yZ = ZZ => {
            QZ && pZ.remove(QZ), QZ = {
              user: ZZ
            }, pZ.add(QZ)
          },
          rZ = (ZZ, QZ) => {
            var aZ;
            const sZ = null === QZ || void 0 === QZ ? void 0 : QZ.overrides,
              GZ = sZ ? {
                overrides: ZQ(ZQ({}, null === fZ || void 0 === fZ || null === (aZ = fZ.session) || void 0 === aZ ? void 0 : aZ.overrides), sZ)
              } : {};
            fZ && pZ.remove(fZ), fZ = {
              session: ZQ(ZQ({}, RZ(ZZ) ? void 0 : ZZ), GZ)
            }, pZ.add(fZ)
          },
          NZ = (ZZ, fZ) => {
            Yf(pZ).notifySessionUpdate({
              type: "replace",
              session: ZZ,
              overrides: null === fZ || void 0 === fZ ? void 0 : fZ.overrides
            }), rZ(ZZ, fZ)
          },
          gZ = () => pZ.value.session,
          IZ = () => pZ.value.page;
        return {
          setUser: yZ,
          resetUser: yZ,
          setSession: NZ,
          resetSession: NZ,
          getSession: gZ,
          setView: (ZZ, fZ) => {
            var QZ;
            if ((null === fZ || void 0 === fZ ? void 0 : fZ.overrides) && (Yf(pZ).notifySessionUpdate({
                type: "overrides",
                overrides: fZ.overrides
              }), rZ(gZ(), {
                overrides: fZ.overrides
              })), (null === aZ || void 0 === aZ || null === (QZ = aZ.view) || void 0 === QZ ? void 0 : QZ.name) === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.name)) return;
            const sZ = aZ;
            aZ = {
              view: ZZ
            }, pZ.add(aZ), sZ && pZ.remove(sZ)
          },
          getView: () => pZ.value.view,
          setPage: ZZ => {
            var fZ;
            const QZ = cZ(ZZ) ? ZQ(ZQ({}, null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.page) && void 0 !== fZ ? fZ : IZ()), {}, {
              id: ZZ
            }) : ZZ;
            sZ && pZ.remove(sZ), sZ = {
              page: QZ
            }, pZ.add(sZ)
          },
          getPage: IZ
        }
      }(rZ)), function(ZZ) {
        let {
          internalLogger: fZ,
          config: QZ,
          metas: aZ,
          transports: sZ,
          tracesApi: GZ,
          userActionsApi: pZ
        } = ZZ;
        var yZ;
        fZ.debug("Initializing logs API");
        let rZ = null;
        const NZ = null !== (yZ = QZ.logArgsSerializer) && void 0 !== yZ ? yZ : EQ;
        return {
          pushLog: function(ZZ) {
            let {
              context: yZ,
              level: gZ,
              skipDedupe: IZ,
              spanContext: CZ,
              timestampOverwriteMs: KZ
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Yf(aZ).shouldCapture()) return;
              const vZ = Uf(yZ),
                uZ = {
                  message: NZ(ZZ),
                  level: null !== gZ && void 0 !== gZ ? gZ : "log",
                  context: RZ(vZ) ? void 0 : vZ,
                  timestamp: KZ ? uf(KZ) : vf(),
                  trace: CZ ? {
                    trace_id: CZ.traceId,
                    span_id: CZ.spanId
                  } : GZ.getTraceContext()
                },
                qZ = {
                  message: uZ.message,
                  level: uZ.level,
                  context: uZ.context
                };
              if (!IZ && QZ.dedupe && !JZ(rZ) && hf(qZ, rZ)) return void fZ.debug("Skipping log push because it is the same as the last one\n", uZ);
              const zZ = rZ,
                hZ = DG(aZ);
              if (rZ !== zZ && !IZ && QZ.dedupe && hf(qZ, rZ)) return;
              rZ = qZ;
              const oZ = {
                type: "log",
                payload: uZ,
                meta: hZ
              };
              fZ.debug("Pushing log\n", oZ), Ws(pZ.getActiveUserAction(), oZ) || sZ.execute(oZ)
            } catch (vZ) {
              fZ.error("Error pushing log\n", vZ)
            }
          }
        }
      }(rZ)), function(ZZ) {
        let {
          internalLogger: fZ,
          config: QZ,
          metas: aZ,
          transports: sZ,
          tracesApi: GZ,
          userActionsApi: pZ
        } = ZZ;
        fZ.debug("Initializing measurements API");
        let yZ = null;
        return {
          pushMeasurement: function(ZZ) {
            let {
              skipDedupe: rZ,
              context: NZ,
              spanContext: gZ,
              timestampOverwriteMs: IZ
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Yf(aZ).shouldCapture()) return;
              const CZ = Uf(NZ),
                KZ = ZQ(ZQ({}, ZZ), {}, {
                  trace: gZ ? {
                    trace_id: gZ.traceId,
                    span_id: gZ.spanId
                  } : GZ.getTraceContext(),
                  timestamp: IZ ? uf(IZ) : vf(),
                  context: RZ(CZ) ? void 0 : CZ
                }),
                vZ = {
                  type: KZ.type,
                  values: KZ.values,
                  context: KZ.context
                };
              if (!rZ && QZ.dedupe && !JZ(yZ) && hf(vZ, yZ)) return void fZ.debug("Skipping measurement push because it is the same as the last one\n", KZ);
              const uZ = yZ,
                qZ = DG(aZ);
              if (yZ !== uZ && !rZ && QZ.dedupe && hf(vZ, yZ)) return;
              yZ = vZ;
              const zZ = {
                type: "measurement",
                payload: KZ,
                meta: qZ
              };
              fZ.debug("Pushing measurement\n", zZ), Ws(pZ.getActiveUserAction(), zZ) || sZ.execute(zZ)
            } catch (CZ) {
              fZ.error("Error pushing measurement\n", CZ)
            }
          }
        }
      }(rZ)), NZ), pZ)
    }

    function fp(ZZ) {
      const fZ = lG(ZZ),
        QZ = jG(fZ, ZZ);
      if (vZ() && !ZZ.isolate) return void QZ.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      QZ.debug("Initializing");
      const aZ = function(ZZ, fZ) {
          let QZ, aZ = [],
            sZ = [],
            GZ = [],
            pZ = 0,
            yZ = 0;
          const rZ = () => aZ.reduce(((ZZ, fZ) => Object.assign(ZZ, eZ(fZ) ? fZ() : fZ)), {}),
            NZ = () => {
              if (sZ.length) {
                const ZZ = rZ();
                sZ.forEach((fZ => fZ(ZZ)))
              }
            };
          return {
            add: function() {
              for (var ZZ = arguments.length, QZ = new Array(ZZ), sZ = 0; sZ < ZZ; sZ++) QZ[sZ] = arguments[sZ];
              fZ.debug("Adding metas\n", QZ), aZ.push(...QZ), NZ()
            },
            remove: function() {
              for (var ZZ = arguments.length, QZ = new Array(ZZ), sZ = 0; sZ < ZZ; sZ++) QZ[sZ] = arguments[sZ];
              fZ.debug("Removing metas\n", QZ), aZ = aZ.filter((ZZ => !QZ.includes(ZZ))), NZ()
            },
            addListener: ZZ => {
              fZ.debug("Adding metas listener\n", ZZ), sZ.push(ZZ)
            },
            removeListener: ZZ => {
              fZ.debug("Removing metas listener\n", ZZ), sZ = sZ.filter((fZ => fZ !== ZZ))
            },
            capture: ZZ => {
              var fZ;
              const aZ = void 0 !== QZ,
                sZ = null !== (fZ = QZ) && void 0 !== fZ ? fZ : GZ;
              aZ || (QZ = sZ, pZ = 0, yZ = sZ.length);
              try {
                for (; pZ < yZ;) {
                  const ZZ = sZ[pZ++];
                  null === ZZ || void 0 === ZZ || ZZ()
                }
                const fZ = VG(rZ());
                return null === ZZ || void 0 === ZZ || ZZ(), fZ
              } finally {
                aZ || (QZ = void 0)
              }
            },
            addCaptureListener: ZZ => {
              GZ.push(ZZ)
            },
            removeCaptureListener: ZZ => {
              GZ = GZ.filter((fZ => fZ !== ZZ))
            },
            get value() {
              return rZ()
            }
          }
        }(0, QZ),
        sZ = TG(fZ, QZ, ZZ, aZ),
        GZ = Zp(fZ, QZ, ZZ, aZ, sZ),
        pZ = function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          fZ.debug("Initializing instrumentations");
          const pZ = [];
          return {
            add: function() {
              fZ.debug("Adding instrumentations");
              for (var yZ = arguments.length, rZ = new Array(yZ), NZ = 0; NZ < yZ; NZ++) rZ[NZ] = arguments[NZ];
              rZ.forEach((yZ => {
                fZ.debug(`Adding "${yZ.name}" instrumentation`), pZ.some((ZZ => ZZ.name === yZ.name)) ? fZ.warn(`Instrumentation ${yZ.name} is already added`) : (yZ.unpatchedConsole = ZZ, yZ.internalLogger = fZ, yZ.config = QZ, yZ.metas = aZ, yZ.transports = sZ, yZ.api = GZ, pZ.push(yZ), yZ.initialize())
              }))
            },
            get instrumentations() {
              return [...pZ]
            },
            remove: function() {
              fZ.debug("Removing instrumentations");
              for (var ZZ = arguments.length, QZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = arguments[aZ];
              QZ.forEach((ZZ => {
                var QZ, aZ;
                fZ.debug(`Removing "${ZZ.name}" instrumentation`);
                const sZ = pZ.reduce(((fZ, QZ, aZ) => null === fZ && QZ.name === ZZ.name ? aZ : null), null);
                null !== sZ ? (null === (QZ = (aZ = pZ[sZ]).destroy) || void 0 === QZ || QZ.call(aZ), pZ.splice(sZ, 1)) : fZ.warn(`Instrumentation "${ZZ.name}" is not added`)
              }))
            }
          }
        }(fZ, QZ, ZZ, aZ, sZ, GZ),
        yZ = qZ(fZ, QZ, ZZ, aZ, sZ, GZ, pZ);
      return OG(yZ),
        function(ZZ) {
          ZZ.transports.add(...ZZ.config.transports), ZZ.transports.addBeforeSendHooks(ZZ.config.beforeSend)
        }(yZ),
        function(ZZ) {
          ZZ.instrumentations.add(...ZZ.config.instrumentations)
        }(yZ), yZ
    }

    function Qp(ZZ) {
      const fZ = iG(ZZ);
      if (fZ) return fp(fZ)
    }
  },
  10981: function(ZZ, fZ, QZ) {
    var aZ;
    ! function(sZ, GZ) {
      var pZ = "function",
        yZ = "undefined",
        rZ = "object",
        NZ = "string",
        gZ = "major",
        IZ = "model",
        CZ = "name",
        KZ = "type",
        vZ = "vendor",
        uZ = "version",
        qZ = "architecture",
        zZ = "console",
        hZ = "mobile",
        oZ = "tablet",
        nZ = "smarttv",
        JZ = "wearable",
        cZ = "embedded",
        bZ = "Amazon",
        AZ = "Apple",
        WZ = "ASUS",
        SZ = "BlackBerry",
        LZ = "Browser",
        eZ = "Chrome",
        MZ = "Firefox",
        XZ = "Google",
        dZ = "Honor",
        EZ = "Huawei",
        tZ = "LG",
        iZ = "Microsoft",
        HZ = "Motorola",
        PZ = "Nvidia",
        UZ = "OnePlus",
        kZ = "Opera",
        VZ = "OPPO",
        DZ = "Samsung",
        YZ = "Sharp",
        OZ = "Sony",
        FZ = "Xiaomi",
        TZ = "Zebra",
        RZ = "Facebook",
        mZ = "Chromium OS",
        lZ = "Mac OS",
        xZ = " Browser",
        wZ = function(ZZ) {
          for (var fZ = {}, QZ = 0; QZ < ZZ.length; QZ++) fZ[ZZ[QZ].toUpperCase()] = ZZ[QZ];
          return fZ
        },
        jZ = function(ZZ, fZ) {
          return typeof ZZ === NZ && -1 !== BZ(fZ).indexOf(BZ(ZZ))
        },
        BZ = function(ZZ) {
          return ZZ.toLowerCase()
        },
        Zf = function(ZZ, fZ) {
          if (typeof ZZ === NZ) return ZZ = ZZ.replace(/^\s\s*/, ""), typeof fZ === yZ ? ZZ : ZZ.substring(0, 500)
        },
        ff = function(ZZ, fZ) {
          for (var QZ, aZ, sZ, yZ, NZ, gZ, IZ = 0; IZ < fZ.length && !NZ;) {
            var CZ = fZ[IZ],
              KZ = fZ[IZ + 1];
            for (QZ = aZ = 0; QZ < CZ.length && !NZ && CZ[QZ];)
              if (NZ = CZ[QZ++].exec(ZZ))
                for (sZ = 0; sZ < KZ.length; sZ++) gZ = NZ[++aZ], typeof(yZ = KZ[sZ]) === rZ && yZ.length > 0 ? 2 === yZ.length ? typeof yZ[1] == pZ ? this[yZ[0]] = yZ[1].call(this, gZ) : this[yZ[0]] = yZ[1] : 3 === yZ.length ? typeof yZ[1] !== pZ || yZ[1].exec && yZ[1].test ? this[yZ[0]] = gZ ? gZ.replace(yZ[1], yZ[2]) : GZ : this[yZ[0]] = gZ ? yZ[1].call(this, gZ, yZ[2]) : GZ : 4 === yZ.length && (this[yZ[0]] = gZ ? yZ[3].call(this, gZ.replace(yZ[1], yZ[2])) : GZ) : this[yZ] = gZ || GZ;
            IZ += 2
          }
        },
        Qf = function(ZZ, fZ) {
          for (var QZ in fZ)
            if (typeof fZ[QZ] === rZ && fZ[QZ].length > 0) {
              for (var aZ = 0; aZ < fZ[QZ].length; aZ++)
                if (jZ(fZ[QZ][aZ], ZZ)) return "?" === QZ ? GZ : QZ
            } else if (jZ(fZ[QZ], ZZ)) return "?" === QZ ? GZ : QZ;
          return fZ.hasOwnProperty("*") ? fZ["*"] : ZZ
        },
        af = {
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
        sf = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [uZ, [CZ, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [uZ, [CZ, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [CZ, uZ],
            [/opios[\/ ]+([\w\.]+)/i],
            [uZ, [CZ, kZ + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [uZ, [CZ, kZ + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [uZ, [CZ, kZ]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [uZ, [CZ, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [uZ, [CZ, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [CZ, uZ],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [uZ, [CZ, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [uZ, [CZ, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [uZ, [CZ, "UC" + LZ]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [uZ, [CZ, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [uZ, [CZ, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [uZ, [CZ, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [uZ, [CZ, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [uZ, [CZ, "Smart Lenovo " + LZ]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [CZ, /(.+)/, "$1 Secure " + LZ], uZ
            ],
            [/\bfocus\/([\w\.]+)/i],
            [uZ, [CZ, MZ + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [uZ, [CZ, kZ + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [uZ, [CZ, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [uZ, [CZ, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [uZ, [CZ, kZ + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [uZ, [CZ, "MIUI" + xZ]],
            [/fxios\/([\w\.-]+)/i],
            [uZ, [CZ, MZ]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [uZ, [CZ, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [CZ, /(.+)/, "$1Browser"], uZ
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [CZ, /(.+)/, "$1" + xZ], uZ
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [uZ, [CZ, DZ + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [uZ, [CZ, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [CZ, "Sogou Mobile"], uZ
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [CZ, uZ],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [CZ],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [uZ, CZ],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [CZ, RZ], uZ
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [CZ, uZ],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [uZ, [CZ, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [uZ, [CZ, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [uZ, [CZ, eZ + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [CZ, eZ + " WebView"], uZ
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [uZ, [CZ, "Android " + LZ]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [CZ, uZ],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [uZ, [CZ, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [uZ, CZ],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [CZ, [uZ, Qf, {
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
            [CZ, uZ],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [CZ, "Netscape"], uZ
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [CZ, uZ],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [uZ, [CZ, MZ + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [CZ, [uZ, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [CZ, [uZ, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [qZ, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [qZ, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [qZ, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [qZ, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [qZ, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [qZ, /ower/, "", BZ]
            ],
            [/ sun4\w[;\)]/i],
            [
              [qZ, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [qZ, BZ]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [IZ, [vZ, DZ],
              [KZ, oZ]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [IZ, [vZ, DZ],
              [KZ, hZ]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [IZ, [vZ, AZ],
              [KZ, hZ]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [IZ, [vZ, AZ],
              [KZ, oZ]
            ],
            [/(macintosh);/i],
            [IZ, [vZ, AZ]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [IZ, [vZ, YZ],
              [KZ, hZ]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [IZ, [vZ, dZ],
              [KZ, oZ]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [IZ, [vZ, dZ],
              [KZ, hZ]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [IZ, [vZ, EZ],
              [KZ, oZ]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [IZ, [vZ, EZ],
              [KZ, hZ]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [IZ, /_/g, " "],
              [vZ, FZ],
              [KZ, oZ]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [IZ, /_/g, " "],
              [vZ, FZ],
              [KZ, hZ]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [IZ, [vZ, VZ],
              [KZ, hZ]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [IZ, [vZ, Qf, {
                OnePlus: ["304", "403", "203"],
                "*": VZ
              }],
              [KZ, oZ]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [IZ, [vZ, "Vivo"],
              [KZ, hZ]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [IZ, [vZ, "Realme"],
              [KZ, hZ]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [IZ, [vZ, HZ],
              [KZ, hZ]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [IZ, [vZ, HZ],
              [KZ, oZ]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [IZ, [vZ, tZ],
              [KZ, oZ]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [IZ, [vZ, tZ],
              [KZ, hZ]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [IZ, [vZ, "Lenovo"],
              [KZ, oZ]
            ],
            [/(nokia) (t[12][01])/i],
            [vZ, IZ, [KZ, oZ]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [IZ, /_/g, " "],
              [KZ, hZ],
              [vZ, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [IZ, [vZ, XZ],
              [KZ, oZ]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [IZ, [vZ, XZ],
              [KZ, hZ]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [IZ, [vZ, OZ],
              [KZ, hZ]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [IZ, "Xperia Tablet"],
              [vZ, OZ],
              [KZ, oZ]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [IZ, [vZ, UZ],
              [KZ, hZ]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [IZ, [vZ, bZ],
              [KZ, oZ]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [IZ, /(.+)/g, "Fire Phone $1"],
              [vZ, bZ],
              [KZ, hZ]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [IZ, vZ, [KZ, oZ]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [IZ, [vZ, SZ],
              [KZ, hZ]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [IZ, [vZ, WZ],
              [KZ, oZ]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [IZ, [vZ, WZ],
              [KZ, hZ]
            ],
            [/(nexus 9)/i],
            [IZ, [vZ, "HTC"],
              [KZ, oZ]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [vZ, [IZ, /_/g, " "],
              [KZ, hZ]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [IZ, [vZ, "TCL"],
              [KZ, oZ]
            ],
            [/(itel) ((\w+))/i],
            [
              [vZ, BZ], IZ, [KZ, Qf, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [IZ, [vZ, "Acer"],
              [KZ, oZ]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [IZ, [vZ, "Meizu"],
              [KZ, hZ]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [IZ, [vZ, "Ulefone"],
              [KZ, hZ]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [IZ, [vZ, "Energizer"],
              [KZ, hZ]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [IZ, [vZ, "Cat"],
              [KZ, hZ]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [IZ, [vZ, "Smartfren"],
              [KZ, hZ]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [IZ, [vZ, "Nothing"],
              [KZ, hZ]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [IZ, [vZ, "Archos"],
              [KZ, oZ]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [IZ, [vZ, "Archos"],
              [KZ, hZ]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [vZ, IZ, [KZ, oZ]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [vZ, IZ, [KZ, hZ]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [vZ, IZ, [KZ, oZ]],
            [/(surface duo)/i],
            [IZ, [vZ, iZ],
              [KZ, oZ]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [IZ, [vZ, "Fairphone"],
              [KZ, hZ]
            ],
            [/(u304aa)/i],
            [IZ, [vZ, "AT&T"],
              [KZ, hZ]
            ],
            [/\bsie-(\w*)/i],
            [IZ, [vZ, "Siemens"],
              [KZ, hZ]
            ],
            [/\b(rct\w+) b/i],
            [IZ, [vZ, "RCA"],
              [KZ, oZ]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [IZ, [vZ, "Dell"],
              [KZ, oZ]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [IZ, [vZ, "Verizon"],
              [KZ, oZ]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [IZ, [vZ, "Barnes & Noble"],
              [KZ, oZ]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [IZ, [vZ, "NuVision"],
              [KZ, oZ]
            ],
            [/\b(k88) b/i],
            [IZ, [vZ, "ZTE"],
              [KZ, oZ]
            ],
            [/\b(nx\d{3}j) b/i],
            [IZ, [vZ, "ZTE"],
              [KZ, hZ]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [IZ, [vZ, "Swiss"],
              [KZ, hZ]
            ],
            [/\b(zur\d{3}) b/i],
            [IZ, [vZ, "Swiss"],
              [KZ, oZ]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [IZ, [vZ, "Zeki"],
              [KZ, oZ]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [vZ, "Dragon Touch"], IZ, [KZ, oZ]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [IZ, [vZ, "Insignia"],
              [KZ, oZ]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [IZ, [vZ, "NextBook"],
              [KZ, oZ]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [vZ, "Voice"], IZ, [KZ, hZ]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [vZ, "LvTel"], IZ, [KZ, hZ]
            ],
            [/\b(ph-1) /i],
            [IZ, [vZ, "Essential"],
              [KZ, hZ]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [IZ, [vZ, "Envizen"],
              [KZ, oZ]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [IZ, [vZ, "MachSpeed"],
              [KZ, oZ]
            ],
            [/\btu_(1491) b/i],
            [IZ, [vZ, "Rotor"],
              [KZ, oZ]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [IZ, [vZ, PZ],
              [KZ, oZ]
            ],
            [/(sprint) (\w+)/i],
            [vZ, IZ, [KZ, hZ]],
            [/(kin\.[onetw]{3})/i],
            [
              [IZ, /\./g, " "],
              [vZ, iZ],
              [KZ, hZ]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [IZ, [vZ, TZ],
              [KZ, oZ]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [IZ, [vZ, TZ],
              [KZ, hZ]
            ],
            [/smart-tv.+(samsung)/i],
            [vZ, [KZ, nZ]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [IZ, /^/, "SmartTV"],
              [vZ, DZ],
              [KZ, nZ]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [vZ, tZ],
              [KZ, nZ]
            ],
            [/(apple) ?tv/i],
            [vZ, [IZ, AZ + " TV"],
              [KZ, nZ]
            ],
            [/crkey/i],
            [
              [IZ, eZ + "cast"],
              [vZ, XZ],
              [KZ, nZ]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [IZ, [vZ, bZ],
              [KZ, nZ]
            ],
            [/(shield \w+ tv)/i],
            [IZ, [vZ, PZ],
              [KZ, nZ]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [IZ, [vZ, YZ],
              [KZ, nZ]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [IZ, [vZ, OZ],
              [KZ, nZ]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [IZ, [vZ, FZ],
              [KZ, nZ]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [vZ, IZ, [KZ, nZ]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [vZ, Zf],
              [IZ, Zf],
              [KZ, nZ]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [IZ, [KZ, nZ]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [KZ, nZ]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [vZ, IZ, [KZ, zZ]],
            [/droid.+; (shield)( bui|\))/i],
            [IZ, [vZ, PZ],
              [KZ, zZ]
            ],
            [/(playstation \w+)/i],
            [IZ, [vZ, OZ],
              [KZ, zZ]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [IZ, [vZ, iZ],
              [KZ, zZ]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [IZ, [vZ, DZ],
              [KZ, JZ]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [vZ, IZ, [KZ, JZ]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [IZ, [vZ, VZ],
              [KZ, JZ]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [IZ, [vZ, AZ],
              [KZ, JZ]
            ],
            [/(opwwe\d{3})/i],
            [IZ, [vZ, UZ],
              [KZ, JZ]
            ],
            [/(moto 360)/i],
            [IZ, [vZ, HZ],
              [KZ, JZ]
            ],
            [/(smartwatch 3)/i],
            [IZ, [vZ, OZ],
              [KZ, JZ]
            ],
            [/(g watch r)/i],
            [IZ, [vZ, tZ],
              [KZ, JZ]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [IZ, [vZ, TZ],
              [KZ, JZ]
            ],
            [/droid.+; (glass) \d/i],
            [IZ, [vZ, XZ],
              [KZ, JZ]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [vZ, IZ, [KZ, JZ]],
            [/; (quest( \d| pro)?)/i],
            [IZ, [vZ, RZ],
              [KZ, JZ]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [vZ, [KZ, cZ]],
            [/(aeobc)\b/i],
            [IZ, [vZ, bZ],
              [KZ, cZ]
            ],
            [/(homepod).+mac os/i],
            [IZ, [vZ, AZ],
              [KZ, cZ]
            ],
            [/windows iot/i],
            [
              [KZ, cZ]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [IZ, [KZ, hZ]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [IZ, [KZ, oZ]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [KZ, oZ]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [KZ, hZ]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [IZ, [vZ, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [uZ, [CZ, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [CZ, uZ],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [uZ, [CZ, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [CZ, uZ],
            [/ladybird\//i],
            [
              [CZ, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [uZ, CZ]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [CZ, uZ],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [CZ, [uZ, Qf, af]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [uZ, Qf, af],
              [CZ, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [uZ, /_/g, "."],
              [CZ, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [CZ, lZ],
              [uZ, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [uZ, CZ],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [CZ, /(.+)/, "$1 Touch"], uZ
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [CZ, uZ],
            [/\(bb(10);/i],
            [uZ, [CZ, SZ]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [uZ, [CZ, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [uZ, [CZ, MZ + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [uZ, [CZ, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [uZ, [CZ, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [uZ, [CZ, eZ + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [CZ, mZ], uZ
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [CZ, uZ],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [CZ, "Solaris"], uZ
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [CZ, uZ]
          ]
        },
        Gf = function(ZZ, fZ) {
          if (typeof ZZ === rZ && (fZ = ZZ, ZZ = GZ), !(this instanceof Gf)) return new Gf(ZZ, fZ).getResult();
          var QZ = typeof sZ !== yZ && sZ.navigator ? sZ.navigator : GZ,
            aZ = ZZ || (QZ && QZ.userAgent ? QZ.userAgent : ""),
            zZ = QZ && QZ.userAgentData ? QZ.userAgentData : GZ,
            nZ = fZ ? function(ZZ, fZ) {
              var QZ = {};
              for (var aZ in ZZ) fZ[aZ] && fZ[aZ].length % 2 === 0 ? QZ[aZ] = fZ[aZ].concat(ZZ[aZ]) : QZ[aZ] = ZZ[aZ];
              return QZ
            }(sf, fZ) : sf,
            JZ = QZ && QZ.userAgent == aZ;
          return this.getBrowser = function() {
            var ZZ, fZ = {};
            return fZ[CZ] = GZ, fZ[uZ] = GZ, ff.call(fZ, aZ, nZ.browser), fZ[gZ] = typeof(ZZ = fZ[uZ]) === NZ ? ZZ.replace(/[^\d\.]/g, "").split(".")[0] : GZ, JZ && QZ && QZ.brave && typeof QZ.brave.isBrave == pZ && (fZ[CZ] = "Brave"), fZ
          }, this.getCPU = function() {
            var ZZ = {};
            return ZZ[qZ] = GZ, ff.call(ZZ, aZ, nZ.cpu), ZZ
          }, this.getDevice = function() {
            var ZZ = {};
            return ZZ[vZ] = GZ, ZZ[IZ] = GZ, ZZ[KZ] = GZ, ff.call(ZZ, aZ, nZ.device), JZ && !ZZ[KZ] && zZ && zZ.mobile && (ZZ[KZ] = hZ), JZ && "Macintosh" == ZZ[IZ] && QZ && typeof QZ.standalone !== yZ && QZ.maxTouchPoints && QZ.maxTouchPoints > 2 && (ZZ[IZ] = "iPad", ZZ[KZ] = oZ), ZZ
          }, this.qJ = function() {
            var ZZ = {};
            return ZZ[CZ] = GZ, ZZ[uZ] = GZ, ff.call(ZZ, aZ, nZ.engine), ZZ
          }, this.getOS = function() {
            var ZZ = {};
            return ZZ[CZ] = GZ, ZZ[uZ] = GZ, ff.call(ZZ, aZ, nZ.os), JZ && !ZZ[CZ] && zZ && zZ.platform && "Unknown" != zZ.platform && (ZZ[CZ] = zZ.platform.replace(/chrome os/i, mZ).replace(/macos/i, lZ)), ZZ
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.qJ(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return aZ
          }, this.setUA = function(ZZ) {
            return aZ = typeof ZZ === NZ && ZZ.length > 500 ? Zf(ZZ, 500) : ZZ, this
          }, this.setUA(aZ), this
        };
      Gf.VERSION = "1.0.41", Gf.BROWSER = wZ([CZ, uZ, gZ]), Gf.CPU = wZ([qZ]), Gf.DEVICE = wZ([IZ, vZ, KZ, zZ, hZ, nZ, oZ, JZ, cZ]), Gf.ENGINE = Gf.OS = wZ([CZ, uZ]), typeof fZ !== yZ ? (ZZ.exports && (fZ = ZZ.exports = Gf), fZ.UAParser = Gf) : QZ.amdO ? (aZ = function() {
        return Gf
      }.call(fZ, QZ, fZ, ZZ)) === GZ || (ZZ.exports = aZ) : typeof sZ !== yZ && (sZ.UAParser = Gf);
      var pf = typeof sZ !== yZ && (sZ.jQuery || sZ.Zepto);
      if (pf && !pf.ua) {
        var yf = new Gf;
        pf.ua = yf.getResult(), pf.ua.get = function() {
          return yf.getUA()
        }, pf.ua.set = function(ZZ) {
          yf.setUA(ZZ);
          var fZ = yf.getResult();
          for (var QZ in fZ) pf.ua[QZ] = fZ[QZ]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);