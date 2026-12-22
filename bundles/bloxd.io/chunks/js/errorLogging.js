export const id = 41;
export const ids = [41];
export const modules = {
  10446: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BaseExtension: () => GG,
      BaseInstrumentation: () => QG,
      BaseTransport: () => sh,
      CSPInstrumentation: () => ih,
      ConsoleInstrumentation: () => aG,
      ConsoleTransport: () => hc,
      EVENT_CLICK: () => qm,
      EVENT_NAVIGATION: () => Cm,
      EVENT_ROUTE_CHANGE: () => Im,
      EVENT_SESSION_EXTEND: () => Lm,
      EVENT_SESSION_RESUME: () => Pm,
      EVENT_SESSION_START: () => Rm,
      EVENT_VIEW_CHANGED: () => om,
      ErrorsInstrumentation: () => EG,
      FetchTransport: () => oc,
      InternalLoggerLevel: () => zm,
      LogLevel: () => CG,
      MAX_SESSION_PERSISTENCE_TIME: () => Jk,
      NavigationInstrumentation: () => Bh,
      Observable: () => qG,
      PerformanceInstrumentation: () => yQ,
      PersistentSessionsManager: () => Km,
      SESSION_EXPIRATION_TIME: () => ck,
      SESSION_INACTIVITY_TIME: () => xk,
      STORAGE_KEY: () => hk,
      SessionInstrumentation: () => cG,
      TransportItemType: () => kc,
      UserActionInstrumentation: () => Lh,
      UserActionState: () => Uh,
      VERSION: () => hG,
      ViewInstrumentation: () => OG,
      VolatileSessionsManager: () => bm,
      WebVitalsInstrumentation: () => wQ,
      allLogLevels: () => RG,
      browserMeta: () => yh,
      buildStackFrame: () => xG,
      captureMetas: () => Oc,
      createInternalLogger: () => Ic,
      createPromiseBuffer: () => ec,
      createSession: () => fh,
      deepEqual: () => pm,
      defaultEventDomain: () => Qk,
      defaultExceptionType: () => IG,
      defaultGlobalObjectKey: () => Tc,
      defaultInternalLoggerLevel: () => ym,
      defaultLogLevel: () => oG,
      faro: () => Xk,
      genShortID: () => lm,
      getCurrentTimestamp: () => Xm,
      getDataFromSafariExtensions: () => eG,
      getIgnoreUrls: () => yk,
      getInternalFaroFromGlobalObject: () => Mk,
      getStackFramesFromError: () => UG,
      getTransportBody: () => Qc,
      getUrlFromResource: () => fk,
      getWebInstrumentations: () => Nh,
      globalObject: () => Zk,
      initializeFaro: () => sc,
      internalGlobalObjectKey: () => jk,
      isArray: () => Sk,
      isBoolean: () => ik,
      isDomError: () => bk,
      isDomException: () => tk,
      isElement: () => Nk,
      isElementDefined: () => Bk,
      isEmpty: () => Ak,
      isError: () => Ok,
      isErrorDefined: () => Yk,
      isErrorEvent: () => Kk,
      isEvent: () => Ek,
      isEventDefined: () => wk,
      isFunction: () => vk,
      isInstanceOf: () => pk,
      isInt: () => Lk,
      isInternalFaroOnGlobalObject: () => ek,
      isMap: () => Vk,
      isMapDefined: () => Wk,
      isNull: () => Ck,
      isNumber: () => Pk,
      isObject: () => Tk,
      isPrimitive: () => ak,
      isRegExp: () => uk,
      isString: () => Rk,
      isSymbol: () => Ik,
      isSyntheticEvent: () => zk,
      isThenable: () => Dk,
      isToString: () => lk,
      isTypeof: () => gk,
      isUndefined: () => qk,
      makeCoreConfig: () => uc,
      noop: () => Vm,
      osMeta: () => Fh,
      parseStacktrace: () => gG,
      sdkMeta: () => rh,
      setInternalFaroOnGlobalObject: () => nk,
      transportItemTypeToBodyKey: () => mc,
      unknownString: () => YG,
      userActionDataAttribute: () => FQ,
      userActionTimeoutDataAttribute: () => fQ
    });
    const Qk = "browser",
      hk = "com.grafana.faro.session",
      ck = 144e5,
      xk = 9e5,
      Hk = 1e3,
      Jk = xk,
      dk = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Jk
      };
    const Zk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Gk.g ? Gk.g : "undefined" !== typeof self ? self : void 0;
    const jk = "_faroInternal";

    function Mk() {
      return Zk[jk]
    }

    function nk(kk) {
      kk.config.isolate ? kk.internalLogger.debug("Skipping registering internal Faro instance on global object") : (kk.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Zk, jk, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: kk
      }))
    }

    function ek() {
      return jk in Zk
    }
    let Xk = {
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

    function Uk(kk, mk, Gk, Qk, hk, ck, xk) {
      return mk.debug("Initializing Faro"), Xk = {
          api: ck,
          config: Gk,
          instrumentations: xk,
          internalLogger: mk,
          metas: Qk,
          pause: hk.pause,
          transports: hk,
          unpatchedConsole: kk,
          unpause: hk.unpause
        }, nk(Xk),
        function(kk) {
          if (kk.config.preventGlobalExposure) kk.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (kk.internalLogger.debug(`Registering public faro reference in the global scope using "${kk.config.globalObjectKey}" key`), kk.config.globalObjectKey in Zk) return void kk.internalLogger.warn(`Skipping global registration due to key "${kk.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Zk, kk.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: kk
            })
          }
        }(Xk), Xk
    }

    function gk(kk, mk) {
      return typeof kk === mk
    }

    function lk(kk, mk) {
      return Object.prototype.toString.call(kk) === `[object ${mk}]`
    }

    function pk(kk, mk) {
      try {
        return kk instanceof mk
      } catch (Gk) {
        return !1
      }
    }
    const qk = kk => gk(kk, "undefined"),
      Ck = kk => gk(kk, "null"),
      Rk = kk => gk(kk, "string"),
      Pk = kk => gk(kk, "number") && !isNaN(kk) || gk(kk, "bigint"),
      Lk = kk => Pk(kk) && Number.isInteger(kk),
      ik = kk => gk(kk, "boolean"),
      Ik = kk => gk(kk, "symbol"),
      Tk = kk => !Ck(kk) && gk(kk, "object"),
      vk = kk => gk(kk, "function"),
      Sk = kk => lk(kk, "Array"),
      uk = kk => lk(kk, "RegExp"),
      Dk = kk => vk(null === kk || void 0 === kk ? void 0 : kk.then),
      ak = kk => !Tk(kk) && !vk(kk),
      wk = "undefined" !== typeof Event,
      Ek = kk => wk && pk(kk, Event),
      Yk = "undefined" !== typeof Error,
      Ok = kk => Yk && pk(kk, Error),
      Kk = kk => lk(kk, "ErrorEvent"),
      bk = kk => lk(kk, "DOMError"),
      tk = kk => lk(kk, "DOMException"),
      Bk = "undefined" !== typeof Element,
      Nk = kk => Bk && pk(kk, Element),
      Wk = "undefined" !== typeof Map,
      Vk = kk => Wk && pk(kk, Map),
      zk = kk => Tk(kk) && "nativeEvent" in kk && "preventDefault" in kk && "stopPropagation" in kk;

    function Ak(kk) {
      return null == kk || (Sk(kk) || Rk(kk) ? 0 === kk.length : !!Tk(kk) && 0 === Object.keys(kk).length)
    }

    function yk() {
      return Xk.transports.transports.flatMap((kk => kk.getIgnoreUrls()))
    }

    function Fk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return yk().some((mk => kk && null != kk.match(mk)))
    }

    function fk(kk) {
      return Rk(kk) ? kk : kk instanceof URL ? kk.href : !Ak(kk) && vk(null === kk || void 0 === kk ? void 0 : kk.toString) ? kk.toString() : void 0
    }
    const rk = "sessionStorage",
      sk = "localStorage";

    function km(kk) {
      try {
        let mk;
        mk = window[kk];
        const Gk = "__faro_storage_test__";
        return mk.setItem(Gk, Gk), mk.removeItem(Gk), !0
      } catch (Gk) {
        var mk;
        return null === (mk = Xk.internalLogger) || void 0 === mk || mk.info(`Web storage of type ${kk} is not available. Reason: ${Gk}`), !1
      }
    }

    function mm(kk, mk) {
      return xm(mk) ? window[mk].getItem(kk) : null
    }

    function Gm(kk, mk, Gk) {
      if (xm(Gk)) try {
        window[Gk].setItem(kk, mk)
      } catch (Qk) {}
    }

    function Qm(kk, mk) {
      xm(mk) && window[mk].removeItem(kk)
    }
    const hm = km(sk),
      cm = km(rk);

    function xm(kk) {
      return kk === sk ? hm : kk === rk && cm
    }

    function Hm(kk) {
      return Hm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Hm(kk)
    }

    function Jm(kk) {
      var mk = function(kk, mk) {
        if ("object" != Hm(kk) || !kk) return kk;
        var Gk = kk[Symbol.toPrimitive];
        if (void 0 !== Gk) {
          var Qk = Gk.call(kk, mk || "default");
          if ("object" != Hm(Qk)) return Qk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === mk ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Hm(mk) ? mk : mk + ""
    }

    function dm(kk, mk, Gk) {
      return (mk = Jm(mk)) in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }

    function Zm(kk, mk) {
      var Gk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        mk && (Qk = Qk.filter((function(mk) {
          return Object.getOwnPropertyDescriptor(kk, mk).enumerable
        }))), Gk.push.apply(Gk, Qk)
      }
      return Gk
    }

    function jm(kk) {
      for (var mk = 1; mk < arguments.length; mk++) {
        var Gk = null != arguments[mk] ? arguments[mk] : {};
        mk % 2 ? Zm(Object(Gk), !0).forEach((function(mk) {
          dm(kk, mk, Gk[mk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Zm(Object(Gk)).forEach((function(mk) {
          Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
        }))
      }
      return kk
    }

    function Mm() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xk;
      var mk, Gk, Qk;
      const hk = kk.config.sessionTracking,
        ck = null !== (mk = null !== (Gk = null === hk || void 0 === hk || null === (Qk = hk.sampler) || void 0 === Qk ? void 0 : Qk.call(hk, {
          metas: kk.metas.value
        })) && void 0 !== Gk ? Gk : null === hk || void 0 === hk ? void 0 : hk.samplingRate) && void 0 !== mk ? mk : 1,
        xk = "number" === typeof ck ? function(kk) {
          return Math.min(1, Math.max(0, kk))
        }(ck) : 0;
      if (!(xk > 0)) return !1;
      if (1 === xk) return !0;
      try {
        const kk = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === kk || void 0 === kk ? void 0 : kk.getRandomValues)) {
          const mk = new Uint32Array(1);
          return kk.getRandomValues(mk), mk[0] / Math.pow(2, 32) < xk
        }
      } catch (Hk) {}
      return Math.random() < xk
    }

    function nm() {
      return Date.now()
    }

    function em() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Xm() {
      return (new Date).toISOString()
    }

    function Um(kk) {
      return new Date(kk).toISOString()
    }
    const gm = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function lm() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const mk = new Uint32Array(kk),
        Gk = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Gk || void 0 === Gk ? void 0 : Gk.getRandomValues) Gk.getRandomValues(mk);
      else
        for (let hk = 0; hk < kk; hk++) mk[hk] = Math.floor(4294967296 * Math.random());
      let Qk = "";
      for (let hk = 0; hk < kk; hk++) Qk += gm[mk[hk] % 59];
      return Qk
    }

    function pm(kk, mk) {
      if (kk === mk) return !0;
      if (gk(kk, "number") && isNaN(kk)) return gk(mk, "number") && isNaN(mk);
      const Gk = Sk(kk),
        Qk = Sk(mk);
      if (Gk !== Qk) return !1;
      if (Gk && Qk) {
        const Gk = kk.length;
        if (Gk !== mk.length) return !1;
        for (let Qk = Gk; 0 !== Qk--;)
          if (!pm(kk[Qk], mk[Qk])) return !1;
        return !0
      }
      const hk = Tk(kk),
        ck = Tk(mk);
      if (hk !== ck) return !1;
      if (kk && mk && hk && ck) {
        const Gk = Object.keys(kk),
          Qk = Object.keys(mk);
        if (Gk.length !== Qk.length) return !1;
        for (let kk of Gk)
          if (!Qk.includes(kk)) return !1;
        for (let hk of Gk)
          if (!pm(kk[hk], mk[hk])) return !1;
        return !0
      }
      return !1
    }
    const qm = "click",
      Cm = "navigation",
      om = "view_changed",
      Rm = "session_start",
      Pm = "session_resume",
      Lm = "session_extend",
      im = "service_name_override",
      Im = "route_change";

    function Tm() {
      let {
        sessionId: kk,
        started: mk,
        lastActivity: Gk,
        isSampled: Qk = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, hk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk;
      var ck;
      const xk = nm(),
        Hk = null === (ck = hk.config) || void 0 === ck || null === (ck = ck.sessionTracking) || void 0 === ck ? void 0 : ck.generateSessionId;
      return null == kk && (kk = "function" === typeof Hk ? Hk() : lm()), {
        sessionId: kk,
        lastActivity: null !== Gk && void 0 !== Gk ? Gk : xk,
        started: null !== mk && void 0 !== mk ? mk : xk,
        isSampled: Qk
      }
    }

    function Sm(kk) {
      if (null == kk) return !1;
      const mk = nm();
      return mk - kk.started < 144e5 && mk - kk.lastActivity < xk
    }

    function um(kk) {
      let {
        fetchUserSession: mk,
        storeUserSession: Gk,
        adoptSession: Qk,
        updateInterval: hk = 0
      } = kk, Hk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk, Jk = 0;
      return function() {
        let {
          forceSessionExtend: kk = !1,
          refreshActivity: dk = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Zk, jk;
        if (!mk || !Gk) return;
        const Mk = nm();
        if (!kk && Mk < Jk && Jk - Mk <= hk) return;
        const nk = Hk.config.sessionTracking,
          ek = null === nk || void 0 === nk ? void 0 : nk.persistent;
        if (ek && !hm || !ek && !cm) return;
        const Xk = mk();
        if (Jk = Math.min(Mk + hk, (null !== (Zk = null === Xk || void 0 === Xk ? void 0 : Xk.started) && void 0 !== Zk ? Zk : Mk) + ck, (null !== (jk = null === Xk || void 0 === Xk ? void 0 : Xk.lastActivity) && void 0 !== jk ? jk : Mk) + xk), !1 === kk && Sm(Xk)) {
          var Uk;
          dk && Gk(jm(jm({}, Xk), {}, {
            lastActivity: Mk
          }));
          const kk = null === (Uk = Hk.metas.value.session) || void 0 === Uk ? void 0 : Uk.id;
          null != Qk && null != Xk.sessionMeta && Xk.sessionId !== kk && Qk(Xk.sessionMeta)
        } else {
          var gk, lk, pk;
          let kk = am(Tm({
            isSampled: Mm(Hk)
          }, Hk), Xk, Hk);
          Jk = Mk + hk, Gk(kk), null === (gk = Hk.api) || void 0 === gk || gk.setSession(kk.sessionMeta), null === nk || void 0 === nk || null === (lk = nk.onSessionChange) || void 0 === lk || lk.call(nk, null !== (pk = null === Xk || void 0 === Xk ? void 0 : Xk.sessionMeta) && void 0 !== pk ? pk : null, kk.sessionMeta)
        }
      }
    }

    function Dm(kk) {
      let mk, {
          fetchUserSession: Gk,
          storeUserSession: Qk,
          updateInterval: hk = 0
        } = kk,
        ck = 0;
      return kk => {
        const xk = nm();
        if (kk === mk && xk < ck && ck - xk <= hk) return;
        mk = kk, ck = xk + hk;
        const Hk = Gk();
        (null === Hk || void 0 === Hk ? void 0 : Hk.sessionId) === kk && Sm(Hk) && Qk(jm(jm({}, Hk), {}, {
          lastActivity: xk
        }))
      }
    }

    function am(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk;
      var Qk, hk, ck, xk, Hk, Jk;
      const dk = jm(jm({}, kk), {}, {
          sessionMeta: {
            id: kk.sessionId,
            attributes: Em(jm(jm(jm({}, null === (Qk = Gk.config.sessionTracking) || void 0 === Qk || null === (Qk = Qk.session) || void 0 === Qk ? void 0 : Qk.attributes), null !== (hk = null === (ck = Gk.metas.value.session) || void 0 === ck ? void 0 : ck.attributes) && void 0 !== hk ? hk : {}), {}, {
              isSampled: kk.isSampled.toString()
            }))
          }
        }),
        Zk = null !== (xk = null === (Hk = Gk.metas.value.session) || void 0 === Hk ? void 0 : Hk.overrides) && void 0 !== xk ? xk : null === mk || void 0 === mk || null === (Jk = mk.sessionMeta) || void 0 === Jk ? void 0 : Jk.overrides;
      Ak(Zk) || (dk.sessionMeta.overrides = Zk);
      const jk = null === mk || void 0 === mk ? void 0 : mk.sessionId;
      return null != jk && (dk.sessionMeta.attributes.previousSession = jk), dk
    }

    function wm(kk) {
      let {
        fetchUserSession: mk,
        storeUserSession: Gk
      } = kk, Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk, hk = !1;
      return function(kk) {
        if (hk) return;
        const ck = kk.session,
          xk = mk();
        let Hk = null === ck || void 0 === ck ? void 0 : ck.id;
        const Jk = null === ck || void 0 === ck ? void 0 : ck.attributes,
          dk = null === ck || void 0 === ck ? void 0 : ck.overrides,
          Zk = null === xk || void 0 === xk ? void 0 : xk.sessionMeta,
          jk = null === Zk || void 0 === Zk ? void 0 : Zk.overrides,
          Mk = !!dk && !pm(dk, jk),
          nk = !!Jk && !pm(Jk, null === Zk || void 0 === Zk ? void 0 : Zk.attributes);
        if (ck && Hk !== (null === xk || void 0 === xk ? void 0 : xk.sessionId) || nk || Mk) {
          var ek, Xk;
          const kk = null != xk && Hk === xk.sessionId,
            mk = am(kk ? xk : Tm({
              sessionId: Hk,
              isSampled: Mm(Qk)
            }, Qk), xk, Qk),
            ck = null === xk || void 0 === xk || null === (ek = xk.sessionMeta) || void 0 === ek || null === (ek = ek.attributes) || void 0 === ek ? void 0 : ek.previousSession;
          kk && null != ck && ck !== mk.sessionId && (mk.sessionMeta.attributes.previousSession = ck), (null === (Xk = mk.sessionMeta.attributes) || void 0 === Xk ? void 0 : Xk.previousSession) === mk.sessionId && delete mk.sessionMeta.attributes.previousSession, Gk(mk),
            function(kk, mk) {
              let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var hk, ck, xk;
              if (!mk) return;
              const Hk = Gk.serviceName,
                Jk = null !== (hk = null !== (ck = Qk.serviceName) && void 0 !== ck ? ck : null === (xk = kk.metas.value.app) || void 0 === xk ? void 0 : xk.name) && void 0 !== hk ? hk : "";
              Hk && Hk !== Jk && kk.api.pushEvent(im, {
                serviceName: Hk,
                previousServiceName: Jk
              })
            }(Qk, Mk, dk, jk), hk = !0;
          try {
            Qk.api.setSession(mk.sessionMeta)
          } finally {
            hk = !1
          }
        }
      }
    }

    function Em(kk) {
      const mk = {};
      for (const Gk of Object.keys(kk)) {
        const Qk = kk[Gk];
        void 0 !== Qk && (mk[Gk] = Qk)
      }
      return mk
    }

    function Ym() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== kk && void 0 !== kk ? kk : {}, function() {
        const kk = new WeakSet;
        return function(mk, Gk) {
          if (Tk(Gk) && null !== Gk) {
            if (kk.has(Gk)) return null;
            kk.add(Gk)
          }
          return Gk
        }
      }())
    }

    function Om() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const mk = {};
      for (const [Gk, Qk] of Object.entries(kk)) mk[Gk] = Tk(Qk) && null !== Qk ? Ym(Qk) : String(Qk);
      return mk
    }
    var Km = class kk {
      constructor() {
        var mk = this;
        let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xk;
        this.context = Gk, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = kk => {
          this.adopting = !0;
          try {
            var mk;
            null === (mk = this.context.api) || void 0 === mk || mk.setSession(kk)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: kk = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return mk.updateUserSession({
            refreshActivity: kk
          })
        }, this.recordActivity = Dm({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: Hk
        }), this.updateUserSession = um({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Hk
        }, Gk), this.init()
      }
      static removeUserSession() {
        Qm(hk, kk.storageTypeLocal)
      }
      static storeUserSession(mk) {
        Gm(hk, Ym(mk), kk.storageTypeLocal)
      }
      static fetchUserSession() {
        const mk = mm(hk, kk.storageTypeLocal);
        return mk ? JSON.parse(mk) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var kk;
            this.updateSession({
              refreshActivity: !1
            });
            const mk = null === (kk = this.context.api) || void 0 === kk || null === (kk = kk.getSession()) || void 0 === kk ? void 0 : kk.id;
            mk && this.recordActivity(mk)
          }
        })), this.context.metas.addListener(wm({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession
        }, this.context))
      }
    };
    Km.storageTypeLocal = sk;
    var bm = class kk {
      constructor() {
        var mk = this;
        let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xk;
        this.context = Gk, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: kk = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return mk.updateUserSession({
            refreshActivity: kk
          })
        }, this.recordActivity = Dm({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: Hk
        }), this.updateUserSession = um({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: Hk
        }, Gk), this.init()
      }
      static removeUserSession() {
        Qm(hk, kk.storageTypeSession)
      }
      static storeUserSession(mk) {
        Gm(hk, Ym(mk), kk.storageTypeSession)
      }
      static fetchUserSession() {
        const mk = mm(hk, kk.storageTypeSession);
        return mk ? JSON.parse(mk) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var kk;
            this.updateSession({
              refreshActivity: !1
            });
            const mk = null === (kk = this.context.api) || void 0 === kk || null === (kk = kk.getSession()) || void 0 === kk ? void 0 : kk.id;
            mk && this.recordActivity(mk)
          }
        })), this.context.metas.addListener(wm({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession
        }, this.context))
      }
    };
    bm.storageTypeSession = rk;
    const tm = new WeakMap;

    function Bm(kk) {
      let mk = tm.get(kk);
      if (!mk) {
        let Gk = [],
          Qk = [];
        mk = {
          addSessionUpdateListener: kk => {
            Gk.push(kk)
          },
          removeSessionUpdateListener: kk => {
            Gk = Gk.filter((mk => mk !== kk))
          },
          notifySessionUpdate: kk => {
            Gk.forEach((mk => mk(kk)))
          },
          shouldCapture: () => Qk.every((kk => kk())),
          addCaptureFilter: kk => {
            Qk.push(kk)
          },
          removeCaptureFilter: kk => {
            Qk = Qk.filter((mk => mk !== kk))
          }
        }, tm.set(kk, mk)
      }
      return mk
    }
    var Nm = class {
      constructor(kk, mk, Gk) {
        this.metas = kk, this.transports = mk, this.onActivate = Gk, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = kk => {
          var mk, Gk, Qk;
          const hk = this.pending;
          var ck, xk;
          if ("overrides" === kk.type) return void(this.pending = {
            reset: null !== (ck = null === hk || void 0 === hk ? void 0 : hk.reset) && void 0 !== ck && ck,
            inheritOverrides: null === (xk = null === hk || void 0 === hk ? void 0 : hk.inheritOverrides) || void 0 === xk || xk,
            session: jm(jm({}, null === hk || void 0 === hk ? void 0 : hk.session), {}, {
              overrides: jm(jm({}, null === hk || void 0 === hk ? void 0 : hk.session.overrides), kk.overrides)
            })
          });
          const Hk = kk.session,
            Jk = Ak(Hk) || null != Hk && "id" in Hk && !Hk.id,
            dk = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.overrides) && void 0 !== mk ? mk : null === hk || void 0 === hk ? void 0 : hk.session.overrides;
          this.pending = {
            reset: Jk || !(null === Hk || void 0 === Hk ? void 0 : Hk.id) && null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.reset) && void 0 !== Gk && Gk,
            inheritOverrides: !(!kk.overrides && void 0 !== (null === Hk || void 0 === Hk ? void 0 : Hk.overrides)) && (null === (Qk = null === hk || void 0 === hk ? void 0 : hk.inheritOverrides) || void 0 === Qk || Qk),
            session: {
              id: null === Hk || void 0 === Hk ? void 0 : Hk.id,
              attributes: (null === Hk || void 0 === Hk ? void 0 : Hk.attributes) && jm({}, Hk.attributes),
              overrides: kk.overrides ? jm(jm({}, null === hk || void 0 === hk ? void 0 : hk.session.overrides), kk.overrides) : dk && jm({}, dk)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var kk, mk;
        this.waiting = !0, Bm(this.metas).addSessionUpdateListener(this.recordUpdate), Bm(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (kk = (mk = this.metas).addCaptureListener) || void 0 === kk || kk.call(mk, this.activate), this.activate()
      }
      destroy() {
        var kk, mk;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Bm(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (kk = (mk = this.metas).removeCaptureListener) || void 0 === kk || kk.call(mk, this.activate), Bm(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Wm(kk) {
      return (null === kk || void 0 === kk ? void 0 : kk.persistent) ? Km : bm
    }

    function Vm() {}
    let zm = function(kk) {
      return kk[kk.OFF = 0] = "OFF", kk[kk.ERROR = 1] = "ERROR", kk[kk.WARN = 2] = "WARN", kk[kk.INFO = 3] = "INFO", kk[kk.VERBOSE = 4] = "VERBOSE", kk
    }({});
    const Am = {
        debug: Vm,
        error: Vm,
        info: Vm,
        prefix: "Faro",
        warn: Vm
      },
      ym = 1;

    function Fm(kk) {
      return Fm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Fm(kk)
    }

    function fm(kk) {
      var mk = function(kk, mk) {
        if ("object" != Fm(kk) || !kk) return kk;
        var Gk = kk[Symbol.toPrimitive];
        if (void 0 !== Gk) {
          var Qk = Gk.call(kk, mk || "default");
          if ("object" != Fm(Qk)) return Qk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === mk ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Fm(mk) ? mk : mk + ""
    }

    function rm(kk, mk, Gk) {
      return (mk = fm(mk)) in kk ? Object.defineProperty(kk, mk, {
        value: Gk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[mk] = Gk, kk
    }

    function sm(kk, mk) {
      var Gk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        mk && (Qk = Qk.filter((function(mk) {
          return Object.getOwnPropertyDescriptor(kk, mk).enumerable
        }))), Gk.push.apply(Gk, Qk)
      }
      return Gk
    }

    function kG(kk) {
      for (var mk = 1; mk < arguments.length; mk++) {
        var Gk = null != arguments[mk] ? arguments[mk] : {};
        mk % 2 ? sm(Object(Gk), !0).forEach((function(mk) {
          rm(kk, mk, Gk[mk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : sm(Object(Gk)).forEach((function(mk) {
          Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
        }))
      }
      return kk
    }
    const mG = kG({}, console);
    var GG = class {
        constructor() {
          this.unpatchedConsole = mG, this.internalLogger = Am, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          this.internalLogger.debug(`${this.name}\n`, ...mk)
        }
        logInfo() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          this.internalLogger.info(`${this.name}\n`, ...mk)
        }
        logWarn() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          this.internalLogger.warn(`${this.name}\n`, ...mk)
        }
        logError() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          this.internalLogger.error(`${this.name}\n`, ...mk)
        }
      },
      QG = class extends GG {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const hG = "2.12.1";
    var cG = class extends QG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = hG, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(kk) {
        var mk;
        const Gk = kk.session;
        if (Gk && Gk.id !== (null === (mk = this.notifiedSession) || void 0 === mk ? void 0 : mk.id)) {
          var Qk;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Gk);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Qk = Gk.attributes) || void 0 === Qk ? void 0 : Qk.previousSession)) return this.api.pushEvent(Lm, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Gk);
          this.notifiedSession = Gk, this.api.pushEvent(Rm, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(kk, mk, Gk) {
        const Qk = null === Gk || void 0 === Gk ? void 0 : Gk.session;
        let hk, ck, xk = kk.fetchUserSession();
        if (mk.persistent && mk.maxSessionPersistenceTime && xk) {
          const kk = nm();
          xk.lastActivity < kk - mk.maxSessionPersistenceTime && (Km.removeUserSession(), xk = null)
        }
        const Hk = Sm(xk);
        if ((null === Gk || void 0 === Gk ? void 0 : Gk.reset) || !Hk || (null === Qk || void 0 === Qk ? void 0 : Qk.id) && Qk.id !== (null === xk || void 0 === xk ? void 0 : xk.sessionId)) {
          var Jk, dk, Zk, jk, Mk, nk;
          ck = Tm({
            sessionId: (null === Gk || void 0 === Gk ? void 0 : Gk.reset) ? void 0 : null !== (Jk = null === Qk || void 0 === Qk ? void 0 : Qk.id) && void 0 !== Jk ? Jk : null === (dk = mk.session) || void 0 === dk ? void 0 : dk.id,
            isSampled: Mm(this)
          }, this);
          const kk = ck.sessionId,
            ek = Gk && Hk ? null === xk || void 0 === xk || null === (Zk = xk.sessionMeta) || void 0 === Zk ? void 0 : Zk.overrides : void 0,
            Xk = ek ? jm(jm({}, null === (jk = mk.session) || void 0 === jk ? void 0 : jk.overrides), ek) : null === (Mk = mk.session) || void 0 === Mk ? void 0 : Mk.overrides;
          ck.sessionMeta = jm({
            id: kk,
            attributes: jm({
              isSampled: ck.isSampled.toString()
            }, null === (nk = mk.session) || void 0 === nk ? void 0 : nk.attributes)
          }, Xk ? {
            overrides: Xk
          } : {}), hk = Rm
        } else {
          var ek, Xk;
          const kk = null === xk || void 0 === xk ? void 0 : xk.sessionId;
          ck = Tm({
            sessionId: kk,
            isSampled: xk.isSampled || !1,
            started: null === xk || void 0 === xk ? void 0 : xk.started
          }, this);
          const Gk = null === xk || void 0 === xk ? void 0 : xk.sessionMeta,
            Qk = jm(jm({}, null === (ek = mk.session) || void 0 === ek ? void 0 : ek.overrides), null === Gk || void 0 === Gk ? void 0 : Gk.overrides);
          ck.sessionMeta = jm(jm({}, mk.session), {}, {
            id: kk,
            attributes: jm(jm(jm({}, null === (Xk = mk.session) || void 0 === Xk ? void 0 : Xk.attributes), null === Gk || void 0 === Gk ? void 0 : Gk.attributes), {}, {
              isSampled: ck.isSampled.toString()
            }),
            overrides: Qk
          }), hk = Pm
        }
        var Uk;
        if (Qk && (ck.sessionMeta = jm(jm({}, ck.sessionMeta), {}, {
            attributes: jm(jm(jm({}, null === (Uk = ck.sessionMeta) || void 0 === Uk ? void 0 : Uk.attributes), Qk.attributes), {}, {
              isSampled: ck.isSampled.toString()
            })
          }), Qk.overrides)) {
          const kk = (null === Gk || void 0 === Gk ? void 0 : Gk.inheritOverrides) ? jm(jm({}, ck.sessionMeta.overrides), Qk.overrides) : Qk.overrides;
          Object.keys(kk).length > 0 ? ck.sessionMeta.overrides = kk : delete ck.sessionMeta.overrides
        }
        return {
          initialSession: ck,
          lifecycleType: hk
        }
      }
      registerBeforeSendHook(kk) {
        var mk;
        this.beforeSendHook = mk => {
          var Gk, Qk;
          const hk = null === (Gk = mk.meta.session) || void 0 === Gk ? void 0 : Gk.id;
          hk && !this.transports.isPaused() && kk(hk);
          const ck = null === (Qk = mk.meta.session) || void 0 === Qk ? void 0 : Qk.attributes;
          if (ck && "true" === (null === ck || void 0 === ck ? void 0 : ck.isSampled)) {
            var xk;
            let kk = JSON.parse(JSON.stringify(mk));
            const Gk = null === (xk = kk.meta.session) || void 0 === xk ? void 0 : xk.attributes;
            var Hk;
            if (null === Gk || void 0 === Gk || delete Gk.isSampled, 0 === Object.keys(null !== Gk && void 0 !== Gk ? Gk : {}).length) null === (Hk = kk.meta.session) || void 0 === Hk || delete Hk.attributes;
            return kk
          }
          return null
        }, null === (mk = this.transports) || void 0 === mk || mk.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var kk;
        this.logDebug("init session instrumentation");
        const mk = document.prerendering;
        var Gk;
        if ((null === (kk = this.config.sessionTracking) || void 0 === kk ? void 0 : kk.enabled) && (mk || this.prerenderSession)) return null !== (Gk = this.prerenderSession) && void 0 !== Gk || (this.prerenderSession = new Nm(this.metas, this.transports, (kk => {
          this.prerenderSession = void 0, this.initializeSession(kk)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(kk) {
        const mk = this.config.sessionTracking;
        if (null === mk || void 0 === mk ? void 0 : mk.enabled) {
          var Gk, Qk;
          const hk = Wm(mk),
            ck = new hk(this);
          this.isAdoptingSession = ck.isAdopting, this.registerBeforeSendHook(ck.recordActivity);
          const {
            initialSession: xk,
            lifecycleType: Hk
          } = this.createInitialSession(hk, mk, kk);
          hk.storeUserSession(xk);
          const Jk = xk.sessionMeta;
          this.notifiedSession = Jk, this.api.setSession(Jk), this.captureListener = () => {
            this.transports.isPaused() || ck.updateSession({
              refreshActivity: !1
            })
          }, null === (Gk = (Qk = this.metas).addCaptureListener) || void 0 === Gk || Gk.call(Qk, this.captureListener), Hk === Rm && this.api.pushEvent(Rm, {}, void 0, {
            skipDedupe: !0
          }), Hk === Pm && this.api.pushEvent(Pm, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var kk, mk, Gk;
        (null === (kk = this.prerenderSession) || void 0 === kk || kk.destroy(), this.captureListener) && (null === (mk = (Gk = this.metas).removeCaptureListener) || void 0 === mk || mk.call(Gk, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function xG(kk, mk, Gk, Qk) {
      const hk = {
        filename: kk || document.location.href,
        function: mk || "?"
      };
      return void 0 !== Gk && (hk.lineno = Gk), void 0 !== Qk && (hk.colno = Qk), hk
    }
    const HG = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      JG = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      dG = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      ZG = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      jG = "safari-extension",
      MG = "safari-web-extension",
      nG = /Minified React error #\d+;/i;

    function eG(kk, mk) {
      const Gk = null === kk || void 0 === kk ? void 0 : kk.includes(jG),
        Qk = !Gk && (null === kk || void 0 === kk ? void 0 : kk.includes("safari-web-extension"));
      return Gk || Qk ? [(null === kk || void 0 === kk ? void 0 : kk.includes("@")) ? kk.split("@")[0] : kk, Gk ? `${jG}:${mk}` : `${MG}:${mk}`] : [kk, mk]
    }
    const XG = 1024;

    function UG(kk) {
      let mk = [];
      kk.stacktrace ? mk = kk.stacktrace.split("\n").filter(((kk, mk) => mk % 2 === 0)) : kk.stack && (mk = kk.stack.split("\n"));
      const Gk = mk.reduce(((mk, Gk, Qk) => {
        if (Gk.length > XG) return mk;
        let hk, ck, xk, Hk, Jk;
        if (hk = HG.exec(Gk)) {
          if (ck = hk[1], xk = hk[2], Hk = hk[3], Jk = hk[4], null === xk || void 0 === xk ? void 0 : xk.startsWith("eval")) {
            const kk = JG.exec(xk);
            kk && (xk = kk[1], Hk = kk[2], Jk = kk[3])
          }
          xk = (null === xk || void 0 === xk ? void 0 : xk.startsWith("address at ")) ? xk.substring(11) : xk, [ck, xk] = eG(ck, xk)
        } else if (hk = dG.exec(Gk)) {
          if (ck = hk[1], xk = hk[3], Hk = hk[4], Jk = hk[5], xk && xk.includes(" > eval")) {
            const kk = ZG.exec(xk);
            kk && (ck = ck || "eval", xk = kk[1], Hk = kk[2])
          } else 0 === Qk && !Jk && Pk(kk.columnNumber) && (Jk = String(kk.columnNumber + 1));
          [ck, xk] = eG(ck, xk)
        }
        return (xk || ck) && mk.push(xG(xk, ck, Hk ? Number(Hk) : void 0, Jk ? Number(Jk) : void 0)), mk
      }), []);
      return nG.test(kk.message) ? Gk.slice(1) : Gk
    }

    function gG(kk) {
      return {
        frames: UG(kk)
      }
    }
    const lG = "http-request-start",
      pG = "http-request-end";
    var qG = class kk {
      constructor() {
        this.subscribers = []
      }
      subscribe(kk) {
        return this.subscribers.push(kk), {
          unsubscribe: () => this.unsubscribe(kk)
        }
      }
      unsubscribe(kk) {
        this.subscribers = this.subscribers.filter((mk => mk !== kk))
      }
      notify(kk) {
        this.subscribers.forEach((mk => mk(kk)))
      }
      first() {
        const mk = new kk,
          Gk = kk => {
            mk.notify(kk), Qk.unsubscribe()
          },
          Qk = this.subscribe(Gk),
          hk = mk.unsubscribe.bind(mk);
        return this.withUnsubscribeOverride(mk, hk, Gk)
      }
      takeWhile(mk) {
        const Gk = new kk,
          Qk = kk => {
            mk(kk) ? Gk.notify(kk) : Gk.unsubscribe(Qk)
          };
        this.subscribe(Qk);
        const hk = Gk.unsubscribe.bind(Gk);
        return this.withUnsubscribeOverride(Gk, hk, Qk)
      }
      filter(mk) {
        const Gk = new kk,
          Qk = kk => {
            mk(kk) && Gk.notify(kk)
          };
        this.subscribe(Qk);
        const hk = Gk.unsubscribe.bind(Gk);
        return this.withUnsubscribeOverride(Gk, hk, Qk)
      }
      merge() {
        const mk = new kk,
          Gk = [];
        for (var Qk = arguments.length, hk = new Array(Qk), ck = 0; ck < Qk; ck++) hk[ck] = arguments[ck];
        hk.forEach((kk => {
          const Qk = kk.subscribe((kk => {
            mk.notify(kk)
          }));
          Gk.push(Qk)
        }));
        const xk = mk.unsubscribeAll.bind(mk);
        return mk.unsubscribe = () => {
          Gk.forEach((kk => kk.unsubscribe())), xk()
        }, mk
      }
      withUnsubscribeOverride(kk, mk, Gk) {
        return kk.unsubscribe = kk => {
          mk(kk), this.unsubscribe(Gk)
        }, kk
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let CG = function(kk) {
      return kk.TRACE = "trace", kk.DEBUG = "debug", kk.INFO = "info", kk.LOG = "log", kk.WARN = "warn", kk.ERROR = "error", kk
    }({});
    const oG = "log",
      RG = ["trace", "debug", "info", "log", "warn", "error"];
    let PG, LG = !1;
    const iG = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      IG = "Error",
      TG = kk => kk.map((kk => Tk(kk) ? Ym(kk) : String(kk))).join(" ");

    function vG(kk) {
      let mk, Gk, Qk, hk, ck = [];
      if (Kk(kk) && kk.error) mk = kk.error.message, Gk = kk.error.name, ck = UG(kk.error);
      else if ((Qk = bk(kk)) || tk(kk)) {
        const {
          name: hk,
          message: ck
        } = kk;
        Gk = null !== hk && void 0 !== hk ? hk : Qk ? "DOMError" : "DOMException", mk = ck ? `${Gk}: ${ck}` : Gk
      } else Ok(kk) ? (Gk = kk.name, mk = kk.message, ck = UG(kk)) : (Tk(kk) || (hk = Ek(kk))) && (Gk = hk ? kk.constructor.name : void 0, mk = `Non-Error exception captured with keys: ${Object.keys(kk)}`);
      return [mk, Gk, ck]
    }

    function SG(kk) {
      const [mk, Gk, Qk, hk, ck] = kk;
      let xk, Hk, Jk = [];
      const dk = Rk(mk),
        Zk = xG(Gk, "?", Qk, hk);
      return ck || !dk ? ([xk, Hk, Jk] = vG(null !== ck && void 0 !== ck ? ck : mk), 0 === Jk.length && (Jk = [Zk])) : dk && ([xk, Hk] = function(kk) {
        var mk, Gk;
        const Qk = kk.match(iG),
          hk = null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== mk ? mk : IG;
        return [null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk[2]) && void 0 !== Gk ? Gk : kk, hk]
      }(mk), Jk = [Zk]), {
        value: xk,
        type: Hk,
        stackFrames: Jk
      }
    }

    function uG(kk, mk) {
      return Ok(kk[0]) ? SG(kk) : {
        value: mk(kk)
      }
    }
    const DG = kk => kk.map((kk => {
      try {
        return String(kk)
      } catch (mk) {
        return ""
      }
    })).join(" ");
    var aG = class kk extends QG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = hG, this.errorSerializer = DG
      }
      initialize() {
        var mk, Gk;
        const Qk = this.config.consoleInstrumentation,
          hk = (null === Qk || void 0 === Qk ? void 0 : Qk.serializeErrors) || !!(null === Qk || void 0 === Qk ? void 0 : Qk.errorSerializer);
        this.errorSerializer = hk ? null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.errorSerializer) && void 0 !== mk ? mk : TG : DG;
        const ck = null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.disabledLevels) && void 0 !== Gk ? Gk : kk.defaultDisabledLevels,
          xk = function(kk) {
            if (PG || (PG = new qG), !LG) {
              const mk = null !== kk && void 0 !== kk ? kk : mG;
              RG.forEach((kk => {
                console[kk] = function() {
                  for (var Gk, Qk = arguments.length, hk = new Array(Qk), ck = 0; ck < Qk; ck++) hk[ck] = arguments[ck];
                  PG.notify({
                    type: "console",
                    level: kk,
                    args: hk
                  }), null === (Gk = mk[kk]) || void 0 === Gk || Gk.apply(console, hk)
                }
              })), LG = !0
            }
            return PG
          }(this.unpatchedConsole);
        this.subscription = xk.subscribe((mk => {
          let {
            level: Gk,
            args: hk
          } = mk;
          if (!ck.includes(Gk)) try {
            if (Gk !== CG.ERROR || (null === Qk || void 0 === Qk ? void 0 : Qk.consoleErrorAsLog))
              if (Gk === CG.ERROR && (null === Qk || void 0 === Qk ? void 0 : Qk.consoleErrorAsLog)) {
                const {
                  value: mk,
                  type: Qk,
                  stackFrames: ck
                } = uG(hk, this.errorSerializer);
                this.api.pushLog(mk ? [kk.consoleErrorPrefix + mk] : hk, {
                  level: Gk,
                  context: {
                    value: null !== mk && void 0 !== mk ? mk : "",
                    type: null !== Qk && void 0 !== Qk ? Qk : "",
                    stackFrames: (null === ck || void 0 === ck ? void 0 : ck.length) ? TG(ck) : ""
                  }
                })
              } else this.api.pushLog(hk, {
                level: Gk
              });
            else {
              const {
                value: mk,
                type: Gk,
                stackFrames: Qk
              } = uG(hk, this.errorSerializer);
              if (mk && !Gk && !Qk) return void this.api.pushError(new Error(kk.consoleErrorPrefix + mk));
              this.api.pushError(new Error(kk.consoleErrorPrefix + mk), {
                type: Gk,
                stackFrames: Qk
              })
            }
          } catch (xk) {
            this.logError(xk)
          }
        }))
      }
      destroy() {
        var kk;
        null === (kk = this.subscription) || void 0 === kk || kk.unsubscribe(), this.subscription = void 0
      }
    };
    aG.defaultDisabledLevels = [CG.DEBUG, CG.TRACE, CG.LOG], aG.consoleErrorPrefix = "console.error: ";
    const wG = [];
    var EG = class extends QG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = hG
      }
      initialize() {
        this.logDebug("Initializing"),
          function(kk) {
            const mk = window.onerror;
            window.onerror = function() {
              for (var Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
              try {
                const {
                  value: mk,
                  type: Gk,
                  stackFrames: hk
                } = SG(Qk), ck = Qk[4];
                if (mk) {
                  const Qk = {
                    type: Gk,
                    stackFrames: hk
                  };
                  null != ck && (Qk.originalError = ck), kk.pushError(new Error(mk), Qk)
                }
              } finally {
                null === mk || void 0 === mk || mk.apply(window, Qk)
              }
            }
          }(this.api),
          function(kk) {
            const mk = mk => {
              var Gk;
              let Qk, hk, ck = mk;
              if (ck.reason) ck = mk.reason;
              else if (null === (Gk = mk.detail) || void 0 === Gk ? void 0 : Gk.reason) {
                var xk;
                ck = null === (xk = mk.detail) || void 0 === xk ? void 0 : xk.reason
              }
              let Hk = [];
              ak(ck) ? (Qk = `Non-Error promise rejection captured with value: ${String(ck)}`, hk = "UnhandledRejection") : [Qk, hk, Hk] = vG(ck), Qk && kk.pushError(new Error(Qk), {
                type: hk,
                stackFrames: Hk
              })
            };
            window.addEventListener("unhandledrejection", mk), wG.push(mk)
          }(this.api)
      }
    };
    const YG = "unknown";
    var OG = class extends QG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = hG, this.waitingForActivation = !1, this.sendViewChangedEvent = kk => {
          var mk;
          if (this.waitingForActivation || document.prerendering) return;
          const Gk = kk.view;
          if (Gk && Gk.name !== (null === (mk = this.notifiedView) || void 0 === mk ? void 0 : mk.name)) {
            var Qk, hk, ck;
            const kk = null !== (Qk = null === (hk = this.notifiedView) || void 0 === hk ? void 0 : hk.name) && void 0 !== Qk ? Qk : YG;
            this.notifiedView = Gk, this.api.pushEvent(om, {
              fromView: kk,
              toView: null !== (ck = Gk.name) && void 0 !== ck ? ck : YG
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
    class KG {
      t;
      o = 0;
      i = [];
      l(kk) {
        if (kk.hadRecentInput) return;
        const mk = this.i[0],
          Gk = this.i.at(-1);
        this.o && mk && Gk && kk.startTime - Gk.startTime < 1e3 && kk.startTime - mk.startTime < 5e3 ? (this.o += kk.value, this.i.push(kk)) : (this.o = kk.value, this.i = [kk]), this.t?.(kk)
      }
    }
    const bG = () => {
        const kk = performance.getEntriesByType("navigation")[0];
        if (kk && kk.responseStart > 0 && kk.responseStart < performance.now()) return kk
      },
      tG = kk => {
        if ("loading" === document.readyState) return "loading";
        const mk = bG();
        if (mk) {
          if (kk < mk.domInteractive) return "loading";
          if (0 === mk.domContentLoadedEventStart || kk < mk.domContentLoadedEventStart) return "dom-interactive";
          if (0 === mk.domComplete || kk < mk.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      BG = kk => {
        const mk = kk.nodeName;
        return 1 === kk.nodeType ? mk.toLowerCase() : mk.toUpperCase().replace(/^#/, "")
      },
      NG = kk => {
        let mk = "";
        try {
          for (; 9 !== kk?.nodeType;) {
            const Gk = kk,
              Qk = Gk.id ? "#" + Gk.id : [BG(Gk), ...Array.from(Gk.classList ?? []).sort()].join(".");
            if (mk.length + Qk.length > 99) return mk || Qk;
            if (mk = mk ? Qk + ">" + mk : Qk, Gk.id) break;
            kk = Gk.parentNode
          }
        } catch {}
        return mk
      },
      WG = new WeakMap;

    function VG(kk, mk) {
      let Gk = WG.get(mk);
      return Gk || (Gk = new WeakMap, WG.set(mk, Gk)), Gk.get(kk) || Gk.set(kk, new mk), Gk.get(kk)
    }
    let zG = -1;
    const AG = () => zG,
      yG = kk => {
        addEventListener("pageshow", (mk => {
          mk.persisted && (zG = mk.timeStamp, kk(mk))
        }), !0)
      },
      FG = (kk, mk, Gk, Qk) => {
        let hk, ck;
        return xk => {
          mk.value >= 0 && (xk || Qk) && (ck = mk.value - (hk ?? 0), (ck || void 0 === hk) && (hk = mk.value, mk.delta = ck, mk.rating = ((kk, mk) => kk > mk[1] ? "poor" : kk > mk[0] ? "needs-improvement" : "good")(mk.value, Gk), kk(mk)))
        }
      },
      fG = kk => {
        requestAnimationFrame((() => requestAnimationFrame((() => kk()))))
      },
      rG = () => bG()?.activationStart ?? 0;
    let sG = -1;
    const kQ = new Set,
      mQ = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      GQ = kk => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === kk.type)
            for (const kk of kQ) kk();
          isFinite(sG) || (sG = "visibilitychange" === kk.type ? kk.timeStamp : 0, removeEventListener("prerenderingchange", GQ, !0))
        }
      },
      QQ = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (sG = 1 / 0), sG < 0) {
          const kk = rG(),
            mk = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((mk => "hidden" === mk.name && mk.startTime >= kk))?.startTime;
          sG = mk ?? mQ(), addEventListener("visibilitychange", GQ, !0), addEventListener("prerenderingchange", GQ, !0), yG((() => {
            setTimeout((() => {
              sG = mQ()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return sG
          },
          onHidden(kk) {
            kQ.add(kk)
          }
        }
      },
      hQ = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Gk = arguments.length > 2 ? arguments[2] : void 0,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          hk = arguments.length > 4 ? arguments[4] : void 0,
          ck = arguments.length > 5 ? arguments[5] : void 0,
          xk = arguments.length > 6 ? arguments[6] : void 0;
        const Hk = bG(),
          Jk = Hk?.navigationId || 0;
        let dk = "navigate";
        return Gk ? dk = Gk : AG() >= 0 ? dk = "back-forward-cache" : Hk && (document.prerendering || rG() > 0 ? dk = "prerender" : document.wasDiscarded ? dk = "restore" : Hk.type && (dk = Hk.type.replace(/_/g, "-"))), {
          name: kk,
          value: mk,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: dk,
          navigationId: Qk || Jk,
          navigationInteractionId: hk,
          navigationURL: ck || Hk?.name,
          navigationStartTime: xk || 0
        }
      },
      cQ = function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Qk = kk.filter((kk => PerformanceObserver.supportedEntryTypes.includes(kk)));
          if (Qk.length > 0) {
            const kk = new PerformanceObserver((kk => {
              queueMicrotask((() => {
                const Gk = kk.getEntries();
                Qk.length > 1 && Gk.sort(((kk, mk) => kk.startTime + kk.duration - (mk.startTime + mk.duration))), mk(Gk)
              }))
            }));
            for (const mk of Qk) kk.observe({
              type: mk,
              buffered: !0,
              ...Gk
            });
            return kk
          }
        } catch {}
      },
      xQ = kk => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && kk && kk.reportSoftNavs,
      HQ = (kk, mk) => {
        if (kk.set(mk.navigationId, mk), kk.size > 2) {
          const mk = kk.keys().next().value;
          void 0 !== mk && kk.delete(mk)
        }
      },
      JQ = kk => {
        let mk = !1;
        return () => {
          mk || (kk(), mk = !0)
        }
      };
    class dQ {
      u
    }
    const ZQ = kk => {
        document.prerendering ? addEventListener("prerenderingchange", kk, !0) : kk()
      },
      jQ = [1800, 3e3],
      MQ = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = xQ(mk);
        ZQ((() => {
          const Qk = VG(mk, dQ),
            hk = QQ();
          let ck, xk = hQ("FCP");
          const Hk = cQ(["paint"], (kk => {
            for (const mk of kk) "first-contentful-paint" === mk.name && (Hk.disconnect(), mk.startTime < hk.firstHiddenTime && (xk.value = Math.max(mk.startTime - rG(), 0), xk.entries.push(mk), xk.navigationId = mk.navigationId || xk.navigationId, ck(!0)))
          }));
          Hk && (ck = FG(kk, xk, jQ, mk.reportAllChanges), yG((Gk => {
            xk = hQ("FCP", -1, "back-forward-cache", xk.navigationId, xk.navigationInteractionId, xk.navigationURL, AG()), ck = FG(kk, xk, jQ, mk.reportAllChanges), fG((() => {
              xk.value = performance.now() - Gk.timeStamp, ck(!0)
            }))
          }))), Gk && cQ(["soft-navigation"], (Gk => {
            Gk.forEach((Gk => {
              Qk.u && Gk.navigationId && HQ(Qk.u, Gk);
              const hk = Math.max((Gk.presentationTime || Gk.paintTime || 0) - Gk.startTime, 0);
              xk = hQ("FCP", hk, "soft-navigation", Gk.navigationId, Gk.interactionId, Gk.name, Gk.startTime), ck = FG(kk, xk, jQ, mk.reportAllChanges), ck(!0)
            }))
          }), mk)
        }))
      },
      nQ = [.1, .25],
      eQ = kk => kk.find((kk => 1 === kk.node?.nodeType)) || kk[0];
    let XQ = 0,
      UQ = 1 / 0,
      gQ = 0;
    const lQ = kk => {
      for (const mk of kk) mk.interactionId && (UQ = Math.min(UQ, mk.interactionId), gQ = Math.max(gQ, mk.interactionId), XQ = gQ ? (gQ - UQ) / 7 + 1 : 0)
    };
    let pQ;
    const qQ = () => pQ ? XQ : performance.interactionCount ?? 0;
    class CQ {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return qQ() - this.h
      }
      D() {
        this.h = qQ(), this.v.length = 0, this.p.clear()
      }
      S(kk) {
        const mk = this.T(),
          Gk = Math.min(this.v.length - 1, Math.floor(mk / 50));
        return !mk || -1 !== Gk || "soft-navigation" !== kk && "back-forward-cache" !== kk ? this.v[Gk] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(kk) {
        if (this.m?.(kk), !kk.interactionId) return;
        const mk = this.v.at(-1);
        let Gk = this.p.get(kk.interactionId);
        if (Gk || this.v.length < 10 || kk.duration > mk.k) {
          if (Gk ? kk.duration > Gk.k ? (Gk.entries = [kk], Gk.k = kk.duration) : kk.duration === Gk.k && kk.startTime === Gk.entries[0].startTime && Gk.entries.push(kk) : (Gk = {
              id: kk.interactionId,
              entries: [kk],
              k: kk.duration
            }, this.p.set(Gk.id, Gk), this.v.push(Gk)), this.v.sort(((kk, mk) => mk.k - kk.k)), this.v.length > 10) {
            const kk = this.v.splice(10);
            for (const mk of kk) this.p.delete(mk.id)
          }
          this.M?.(Gk)
        }
      }
    }
    const oQ = kk => {
        const mk = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Gk = globalThis.requestIdleCallback || setTimeout,
          Qk = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) kk();
        else {
          const hk = JQ(kk);
          let ck = -1;
          const xk = () => {
            Qk(ck), hk()
          };
          addEventListener("visibilitychange", xk, {
            once: !0,
            capture: !0
          }), ck = Gk((() => {
            removeEventListener("visibilitychange", xk, {
              capture: !0
            }), hk()
          }), {
            timeout: mk
          })
        }
      },
      RQ = [200, 500],
      PQ = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gk = VG(mk = Object.assign({}, mk), CQ);
        let Qk = [],
          hk = [],
          ck = 0;
        const xk = new WeakMap,
          Hk = new WeakMap;
        let Jk = !1;
        const dk = () => {
            Jk || (Jk = !0, oQ(Zk))
          },
          Zk = () => {
            const kk = new Set(Gk.v.map((kk => xk.get(kk.entries[0])))),
              mk = hk.length - 10;
            hk = hk.filter(((Gk, Qk) => Qk >= mk || kk.has(Gk)));
            const Hk = new Set;
            for (const Gk of hk) {
              const kk = jk(Gk.startTime, Gk.processingEnd);
              for (const mk of kk) Hk.add(mk)
            }
            const dk = Qk.length - 10;
            Qk = Qk.filter(((kk, mk) => Hk.has(kk) || mk >= dk && kk.startTime > ck)), Jk = !1
          };
        Gk.m = kk => {
          const Gk = kk.startTime + kk.duration;
          let Qk;
          ck = Math.max(ck, kk.processingEnd);
          for (let ck = hk.length - 1; ck >= 0; ck--) {
            const xk = hk[ck];
            if (Math.abs(Gk - xk.renderTime) <= 8) {
              Qk = xk, Qk.startTime = Math.min(kk.startTime, Qk.startTime), Qk.processingStart = Math.min(kk.processingStart, Qk.processingStart), Qk.processingEnd = Math.max(kk.processingEnd, Qk.processingEnd), mk.includeProcessedEventEntries && Qk.entries.push(kk);
              break
            }
          }
          Qk || (Qk = {
            startTime: kk.startTime,
            processingStart: kk.processingStart,
            processingEnd: kk.processingEnd,
            renderTime: Gk,
            entries: mk.includeProcessedEventEntries ? [kk] : []
          }, hk.push(Qk)), kk.interactionId && xk.set(kk, Qk), dk()
        }, Gk.M = kk => {
          if (!Hk.get(kk)) {
            const Gk = kk.entries.find((kk => kk.target))?.target;
            if (Gk) {
              const Qk = mk.generateTarget?.(Gk) ?? NG(Gk);
              Hk.set(kk, Qk)
            } else {
              const mk = kk.entries.find((kk => kk.targetSelector))?.targetSelector;
              mk && Hk.set(kk, mk)
            }
          }
        };
        const jk = (kk, mk) => {
          const Gk = [];
          for (const hk of Qk)
            if (!(hk.startTime + hk.duration < kk)) {
              if (hk.startTime > mk) break;
              Gk.push(hk)
            } return Gk
        };
        cQ(["long-animation-frame"], (kk => {
            Qk = Qk.concat(kk), dk()
          }), mk),
          function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Gk = QQ();
            ZQ((() => {
              "interactionCount" in performance || pQ || (pQ = cQ(["event"], lQ, {
                durationThreshold: 0
              }));
              let Qk, hk = hQ("INP");
              const ck = VG(mk, CQ),
                xk = (Gk, xk, Hk, Jk, dk) => {
                  ck.D(), hk = hQ("INP", -1, Gk, xk, Hk, Jk, dk), Qk = FG(kk, hk, RQ, mk.reportAllChanges)
                },
                Hk = () => {
                  const kk = ck.S(hk.navigationType);
                  kk && kk.k !== hk.value && (hk.value = kk.k, hk.entries = kk.entries, Qk())
                },
                Jk = kk => {
                  Hk(), Qk(!0), xk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime)
                },
                dk = function(kk) {
                  let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  oQ((() => {
                    for (const mk of kk) "soft-navigation" !== mk.entryType ? ck.l(mk) : Jk(mk);
                    Hk(), mk && Qk(!0)
                  }))
                },
                Zk = ["event", "first-input"];
              xQ(mk) && Zk.push("soft-navigation");
              const jk = cQ(Zk, dk, {
                ...mk,
                durationThreshold: mk.durationThreshold ?? 40
              });
              Qk = FG(kk, hk, RQ, mk.reportAllChanges), jk && (Gk.onHidden((() => {
                dk(jk.takeRecords(), !0)
              })), yG((() => {
                xk("back-forward-cache", hk.navigationId, hk.navigationInteractionId, hk.navigationURL, AG())
              })))
            }))
          }((mk => {
            kk((kk => {
              if (0 === kk.entries.length) {
                const mk = kk.navigationStartTime || 0,
                  Gk = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: kk.value,
                    loadState: tG(mk)
                  };
                return Object.assign(kk, {
                  attribution: Gk
                })
              }
              const mk = kk.entries[0],
                Qk = xk.get(mk),
                hk = Math.max(Qk.processingStart, mk.startTime),
                ck = Math.max(mk.startTime + mk.duration, hk),
                Jk = Math.min(Qk.processingEnd, ck),
                dk = Qk.entries.sort(((kk, mk) => kk.processingStart - mk.processingStart)),
                Zk = jk(mk.startTime, Jk),
                Mk = Gk.p.get(mk.interactionId),
                nk = {
                  interactionTarget: Hk.get(Mk),
                  interactionType: mk.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: mk.startTime,
                  nextPaintTime: ck,
                  processedEventEntries: dk,
                  longAnimationFrameEntries: Zk,
                  inputDelay: hk - mk.startTime,
                  processingDuration: Jk - hk,
                  presentationDelay: ck - Jk,
                  loadState: tG(mk.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (kk => {
                const mk = kk.interactionTime,
                  Gk = kk.nextPaintTime;
                if (!kk.longAnimationFrameEntries?.length || !mk || !Gk) return;
                const Qk = kk.inputDelay,
                  hk = kk.processingDuration;
                let ck, xk, Hk = 0,
                  Jk = 0,
                  dk = 0,
                  Zk = 0;
                for (const nk of kk.longAnimationFrameEntries) {
                  Jk = Jk + nk.startTime + nk.duration - nk.styleAndLayoutStart;
                  for (const kk of nk.scripts) {
                    const Gk = kk.startTime + kk.duration;
                    if (Gk < mk) continue;
                    const dk = Gk - Math.max(mk, kk.startTime),
                      jk = kk.duration ? dk / kk.duration * kk.forcedStyleAndLayoutDuration : 0;
                    Hk += dk - jk, Jk += jk, dk > Zk && (xk = kk.startTime < mk + Qk ? "input-delay" : kk.startTime >= mk + Qk + hk ? "presentation-delay" : "processing-duration", ck = kk, Zk = dk)
                  }
                }
                const jk = kk.longAnimationFrameEntries.at(-1),
                  Mk = jk ? jk.startTime + jk.duration : 0;
                Mk >= mk + Qk + hk && (dk = Gk - Mk), ck && xk && (kk.longestScript = {
                  entry: ck,
                  subpart: xk,
                  intersectingDuration: Zk
                }), kk.totalScriptDuration = Hk, kk.totalStyleAndLayoutDuration = Jk, kk.totalPaintDuration = dk, kk.totalUnattributedDuration = Gk - mk - Hk - Jk - dk
              })(nk), Object.assign(kk, {
                attribution: nk
              })
            })(mk))
          }), mk)
      };
    class LQ {
      m;
      u;
      l(kk) {
        this.m?.(kk)
      }
    }
    const iQ = [2500, 4e3];
    let IQ = 50;
    const TQ = [];
    cQ(["resource"], (kk => {
      for (const mk of kk) TQ.push(mk), TQ.length > IQ && TQ.shift()
    }));
    const vQ = [800, 1800],
      SQ = kk => {
        document.prerendering ? ZQ((() => SQ(kk))) : "complete" !== document.readyState ? addEventListener("load", (() => SQ(kk)), !0) : setTimeout(kk)
      },
      uQ = "load_state",
      DQ = "time_to_first_byte";
    var aQ = class {
        constructor(kk, mk) {
          this.corePushMeasurement = kk, this.webVitalConfig = mk
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var kk;
          ! function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Gk = VG(mk = Object.assign({}, mk), KG),
              Qk = new WeakMap;
            Gk.t = kk => {
                if (kk?.sources?.length) {
                  const Gk = eQ(kk.sources),
                    hk = Gk?.node;
                  if (hk) {
                    const kk = mk.generateTarget?.(hk) ?? NG(hk);
                    Qk.set(Gk, kk)
                  }
                }
              },
              function(kk) {
                let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Gk = QQ();
                MQ(JQ((() => {
                  let Qk, hk = hQ("CLS", 0);
                  const ck = VG(mk, KG),
                    xk = (Gk, xk, Hk, Jk, dk) => {
                      hk = hQ("CLS", 0, Gk, xk, Hk, Jk, dk), ck.o = 0, Qk = FG(kk, hk, nQ, mk.reportAllChanges)
                    },
                    Hk = function() {
                      let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      ck.o > hk.value && (hk.value = ck.o, hk.entries = ck.i), Qk(kk)
                    },
                    Jk = kk => {
                      Hk(!0), xk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime)
                    },
                    dk = kk => {
                      for (const mk of kk) "soft-navigation" !== mk.entryType ? ck.l(mk) : Jk(mk);
                      Hk()
                    },
                    Zk = ["layout-shift"];
                  xQ(mk) && Zk.push("soft-navigation");
                  const jk = cQ(Zk, dk);
                  jk && (Qk = FG(kk, hk, nQ, mk.reportAllChanges), Gk.onHidden((() => {
                    dk(jk.takeRecords()), Qk(!0)
                  })), yG((() => {
                    xk("back-forward-cache", hk.navigationId, hk.navigationInteractionId, hk.navigationURL, AG()), fG(Qk)
                  })), setTimeout(Qk))
                })))
              }((mk => {
                kk((kk => {
                  let mk = {};
                  if (kk.entries.length) {
                    const Gk = kk.entries.reduce(((kk, mk) => kk.value > mk.value ? kk : mk));
                    if (Gk?.sources?.length) {
                      const kk = eQ(Gk.sources);
                      kk && (mk = {
                        largestShiftTarget: Qk.get(kk),
                        largestShiftTime: Gk.startTime,
                        largestShiftValue: Gk.value,
                        largestShiftSource: kk,
                        largestShiftEntry: Gk,
                        loadState: tG(Gk.startTime)
                      })
                    }
                  }
                  return Object.assign(kk, {
                    attribution: mk
                  })
                })(mk))
              }), mk)
          }((kk => {
            const {
              loadState: mk,
              largestShiftValue: Gk,
              largestShiftTime: Qk,
              largestShiftTarget: hk
            } = kk.attribution, ck = this.buildInitialValues(kk);
            this.addIfPresent(ck, "largest_shift_value", Gk), this.addIfPresent(ck, "largest_shift_time", Qk);
            const xk = this.buildInitialContext(kk);
            this.addIfPresent(xk, uQ, mk), this.addIfPresent(xk, "largest_shift_target", hk), this.pushMeasurement(ck, xk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureFCP() {
          var kk;
          ! function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Gk = VG(mk = Object.assign({}, mk), dQ);
            xQ(mk) && (Gk.u = new Map), MQ((mk => {
              kk((kk => {
                let mk = {
                  timeToFirstByte: 0,
                  firstByteToFCP: kk.value,
                  loadState: tG(AG())
                };
                if ("soft-navigation" !== kk.navigationType) {
                  if (kk.entries.length) {
                    const Gk = bG(),
                      Qk = kk.entries.at(-1);
                    if (Gk) {
                      const hk = Gk.responseStart,
                        ck = Gk.activationStart || 0,
                        xk = Math.max(0, hk - ck);
                      mk = {
                        timeToFirstByte: xk,
                        firstByteToFCP: kk.value - xk,
                        loadState: tG(kk.entries[0].startTime),
                        navigationEntry: Gk,
                        fcpEntry: Qk
                      }
                    }
                  }
                } else {
                  const Qk = Gk.u?.get(kk.navigationId);
                  Qk && (mk = {
                    timeToFirstByte: 0,
                    firstByteToFCP: kk.value,
                    loadState: "complete",
                    navigationEntry: Qk
                  })
                }
                return Object.assign(kk, {
                  attribution: mk
                })
              })(mk))
            }), mk)
          }((kk => {
            const {
              firstByteToFCP: mk,
              timeToFirstByte: Gk,
              loadState: Qk
            } = kk.attribution, hk = this.buildInitialValues(kk);
            this.addIfPresent(hk, "first_byte_to_fcp", mk), this.addIfPresent(hk, DQ, Gk);
            const ck = this.buildInitialContext(kk);
            this.addIfPresent(ck, uQ, Qk), this.pushMeasurement(hk, ck)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureINP() {
          var kk;
          PQ((kk => {
            var mk;
            const {
              interactionTime: Gk,
              presentationDelay: Qk,
              inputDelay: hk,
              processingDuration: ck,
              nextPaintTime: xk,
              loadState: Hk,
              interactionTarget: Jk,
              interactionType: dk,
              totalScriptDuration: Zk,
              totalStyleAndLayoutDuration: jk,
              totalPaintDuration: Mk,
              totalUnattributedDuration: nk,
              longestScript: ek
            } = kk.attribution, Xk = this.buildInitialValues(kk);
            this.addIfPresent(Xk, "interaction_time", Gk), this.addIfPresent(Xk, "presentation_delay", Qk), this.addIfPresent(Xk, "input_delay", hk), this.addIfPresent(Xk, "processing_duration", ck), this.addIfPresent(Xk, "next_paint_time", xk), this.addNumberIfDefined(Xk, "total_script_duration", Zk), this.addNumberIfDefined(Xk, "total_style_and_layout_duration", jk), this.addNumberIfDefined(Xk, "total_paint_duration", Mk), this.addNumberIfDefined(Xk, "total_unattributed_duration", nk), this.addNumberIfDefined(Xk, "longest_script_intersecting_duration", null === ek || void 0 === ek ? void 0 : ek.intersectingDuration);
            const Uk = this.buildInitialContext(kk);
            this.addIfPresent(Uk, uQ, Hk), this.addIfPresent(Uk, "interaction_target", Jk), this.addIfPresent(Uk, "interaction_type", dk), this.addIfPresent(Uk, "longest_script_subpart", null === ek || void 0 === ek ? void 0 : ek.subpart), this.addIfPresent(Uk, "longest_script_invoker_type", null === ek || void 0 === ek ? void 0 : ek.entry.invokerType), (null === (mk = this.webVitalConfig) || void 0 === mk ? void 0 : mk.trackAttributionSources) && (this.addIfPresent(Uk, "longest_script_invoker", null === ek || void 0 === ek ? void 0 : ek.entry.invoker), this.addIfPresent(Uk, "longest_script_source_url", null === ek || void 0 === ek ? void 0 : ek.entry.sourceURL), this.addIfPresent(Uk, "longest_script_source_function_name", null === ek || void 0 === ek ? void 0 : ek.entry.sourceFunctionName), this.addIfPresent(Uk, "longest_script_source_char_position", void 0 !== (null === ek || void 0 === ek ? void 0 : ek.entry.sourceCharPosition) ? String(ek.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Xk, Uk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureLCP() {
          var kk;
          ! function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (mk = Object.assign({}, mk)).resourceBufferSize && (IQ = mk.resourceBufferSize);
            const Gk = VG(mk, LQ),
              Qk = new WeakMap;
            xQ(mk) && (Gk.u = new Map), Gk.m = kk => {
                const Gk = kk.element;
                if (Gk) {
                  const hk = mk.generateTarget?.(Gk) ?? NG(Gk);
                  Qk.set(kk, hk)
                } else kk.id && Qk.set(kk, `#${kk.id}`)
              },
              function(kk) {
                let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Gk = !1;
                const Qk = xQ(mk);
                ZQ((() => {
                  let hk, ck = QQ(),
                    xk = hQ("LCP");
                  const Hk = VG(mk, LQ),
                    Jk = (Qk, Hk, Jk, dk, Zk) => {
                      xk = hQ("LCP", -1, Qk, Hk, Jk, dk, Zk), hk = FG(kk, xk, iQ, mk.reportAllChanges), Gk = !1, "soft-navigation" === Qk && (ck = QQ(!0))
                    },
                    dk = kk => {
                      Hk.u && kk.navigationId && HQ(Hk.u, kk), Gk || hk(!0), Jk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime);
                      const mk = kk.getLargestInteractionContentfulPaint?.();
                      mk && Zk([mk])
                    },
                    Zk = kk => {
                      mk.reportAllChanges || Qk || (kk = kk.slice(-1));
                      for (const mk of kk) {
                        if (!mk) continue;
                        if ("soft-navigation" === mk.entryType) {
                          dk(mk);
                          continue
                        }
                        let kk = 0,
                          Gk = [],
                          Qk = mk.startTime;
                        if ("largest-contentful-paint" === mk.entryType) kk = Math.max(mk.startTime - rG(), 0), Hk.l(mk), Gk = [mk];
                        else if ("interaction-contentful-paint" === mk.entryType) {
                          const hk = mk;
                          if (!xk.navigationId) continue;
                          if ("interactionId" in hk && hk.interactionId != xk.navigationInteractionId) continue;
                          Qk = hk.largestContentfulPaint?.renderTime || 0, kk = Math.max(Qk - mk.startTime, 0), hk.largestContentfulPaint && (Hk.l(hk.largestContentfulPaint), Gk = [hk.largestContentfulPaint])
                        }
                        Qk < ck.firstHiddenTime && (xk.value = kk, xk.entries = Gk, hk())
                      }
                    },
                    jk = ["largest-contentful-paint"];
                  Qk && jk.push("interaction-contentful-paint", "soft-navigation");
                  const Mk = cQ(jk, Zk);
                  if (Mk) {
                    hk = FG(kk, xk, iQ, mk.reportAllChanges);
                    const ck = ["keydown", "click", "visibilitychange"],
                      Hk = kk => {
                        if (kk.isTrusted && !Gk) {
                          const kk = xk.id;
                          oQ((() => {
                            if (!Gk) {
                              if (!Qk) {
                                Mk.disconnect();
                                for (const kk of ck) removeEventListener(kk, Hk, {
                                  capture: !0
                                })
                              }
                              kk === xk.id && (Gk = !0, hk(!0))
                            }
                          }))
                        }
                      };
                    for (const kk of ck) addEventListener(kk, Hk, {
                      capture: !0
                    });
                    yG((Qk => {
                      Jk("back-forward-cache", xk.navigationId, xk.navigationInteractionId, xk.navigationURL, AG()), hk = FG(kk, xk, iQ, mk.reportAllChanges), fG((() => {
                        xk.value = performance.now() - Qk.timeStamp, Gk = !0, hk(!0)
                      }))
                    }))
                  }
                }))
              }((mk => {
                kk((kk => {
                  let mk = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: kk.value
                  };
                  if (kk.entries.length) {
                    const hk = kk.entries.at(-1),
                      ck = kk => kk.name === hk.url && (kk.requestStart || kk.startTime) <= hk.startTime,
                      xk = hk.url && (TQ.findLast(ck) || performance.getEntriesByType("resource").findLast(ck));
                    let Hk;
                    mk.target = Qk.get(hk), mk.lcpEntry = hk, hk.url && (mk.url = hk.url), xk && (mk.lcpResourceEntry = xk);
                    let Jk = 0,
                      dk = 0;
                    if ("soft-navigation" !== kk.navigationType ? (Hk = bG(), Jk = Hk?.activationStart ?? 0, dk = Hk?.responseStart ?? 0) : (Jk = kk.navigationStartTime || 0, Hk = Gk.u?.get(kk.navigationId)), Hk) {
                      const Gk = Math.max(0, dk - Jk),
                        Qk = Math.max(Gk, xk ? (xk.requestStart || xk.startTime) - Jk : 0),
                        hk = Math.min(kk.value, Math.max(Qk, xk ? xk.responseEnd - Jk : 0));
                      mk = {
                        ...mk,
                        timeToFirstByte: Gk,
                        resourceLoadDelay: Qk - Gk,
                        resourceLoadDuration: hk - Qk,
                        elementRenderDelay: kk.value - hk,
                        navigationEntry: Hk
                      }
                    }
                  }
                  return Object.assign(kk, {
                    attribution: mk
                  })
                })(mk))
              }), mk)
          }((kk => {
            var mk;
            const {
              elementRenderDelay: Gk,
              resourceLoadDelay: Qk,
              resourceLoadDuration: hk,
              timeToFirstByte: ck,
              target: xk,
              url: Hk,
              lcpResourceEntry: Jk
            } = kk.attribution, dk = this.buildInitialValues(kk);
            this.addIfPresent(dk, "element_render_delay", Gk), this.addIfPresent(dk, "resource_load_delay", Qk), this.addIfPresent(dk, "resource_load_duration", hk), this.addIfPresent(dk, DQ, ck);
            const Zk = this.buildInitialContext(kk);
            this.addIfPresent(Zk, "element", xk), (null === (mk = this.webVitalConfig) || void 0 === mk ? void 0 : mk.trackAttributionSources) && (this.addIfPresent(Zk, "resource_url", Hk), this.addIfPresent(Zk, "resource_delivery_type", null === Jk || void 0 === Jk ? void 0 : Jk.deliveryType), this.addIfPresent(Zk, "resource_initiator_type", null === Jk || void 0 === Jk ? void 0 : Jk.initiatorType)), this.pushMeasurement(dk, Zk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureTTFB() {
          var kk;
          ! function(kk) {
            ! function(kk) {
              let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Gk = xQ(mk);
              let Qk = hQ("TTFB"),
                hk = FG(kk, Qk, vQ, mk.reportAllChanges);
              SQ((() => {
                const ck = bG();
                if (ck) {
                  const xk = ck.responseStart;
                  Qk.value = Math.max(xk - rG(), 0), Qk.entries = [ck], hk(!0), yG((() => {
                    Qk = hQ("TTFB", 0, "back-forward-cache", Qk.navigationId, Qk.navigationInteractionId, Qk.navigationURL, AG()), hk = FG(kk, Qk, vQ, mk.reportAllChanges), hk(!0)
                  })), Gk && cQ(["soft-navigation"], (Gk => {
                    Gk.forEach((Gk => {
                      Gk.navigationId && (Qk = hQ("TTFB", 0, "soft-navigation", Gk.navigationId, Gk.interactionId, Gk.name, Gk.startTime), Qk.entries = [Gk], hk = FG(kk, Qk, vQ, mk.reportAllChanges), hk(!0))
                    }))
                  }), mk)
                }
              }))
            }((mk => {
              kk((kk => {
                const mk = kk.entries[0];
                let Gk = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: mk
                };
                if (kk.entries.length && mk instanceof PerformanceNavigationTiming) {
                  const Qk = mk.activationStart || 0,
                    hk = Math.max((mk.workerStart || mk.fetchStart || 0) - Qk, 0),
                    ck = Math.max(mk.domainLookupStart - Qk, 0),
                    xk = Math.max(mk.connectStart - Qk, 0),
                    Hk = Math.max(mk.connectEnd - Qk, 0);
                  Gk = {
                    waitingDuration: hk,
                    cacheDuration: ck - hk,
                    dnsDuration: xk - ck,
                    connectionDuration: Hk - xk,
                    requestDuration: kk.value - Hk,
                    navigationEntry: mk
                  }
                }
                return Object.assign(kk, {
                  attribution: Gk
                })
              })(mk))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((kk => {
            const {
              dnsDuration: mk,
              connectionDuration: Gk,
              requestDuration: Qk,
              waitingDuration: hk,
              cacheDuration: ck
            } = kk.attribution, xk = this.buildInitialValues(kk);
            this.addIfPresent(xk, "dns_duration", mk), this.addIfPresent(xk, "connection_duration", Gk), this.addIfPresent(xk, "request_duration", Qk), this.addIfPresent(xk, "waiting_duration", hk), this.addIfPresent(xk, "cache_duration", ck);
            const Hk = this.buildInitialContext(kk);
            this.pushMeasurement(xk, Hk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        buildInitialValues(kk) {
          return {
            [kk.name.toLowerCase()]: kk.value,
            delta: kk.delta
          }
        }
        buildInitialContext(kk) {
          var mk;
          const Gk = null !== (mk = mm("com.grafana.faro.lastNavigationId", rk)) && void 0 !== mk ? mk : YG;
          return {
            id: kk.id,
            rating: kk.rating,
            navigation_type: kk.navigationType,
            navigation_entry_id: Gk
          }
        }
        pushMeasurement(kk, mk) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: kk
          }, {
            context: mk
          })
        }
        addIfPresent(kk, mk, Gk) {
          Gk && (kk[mk] = Gk)
        }
        addNumberIfDefined(kk, mk, Gk) {
          void 0 !== Gk && (kk[mk] = Gk)
        }
      },
      wQ = class extends QG {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = hG
        }
        initialize() {
          this.logDebug("Initializing"), new aQ(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const EQ = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function YQ() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const mk of kk)
        if ("traceparent" === mk.name) {
          if (!EQ.test(mk.description)) continue;
          const [, kk, Gk] = mk.description.split("-");
          if (null != kk && null != Gk) return {
            traceId: kk,
            spanId: Gk
          };
          break
        }
    }

    function OQ(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Gk,
        monoNow: Qk
      } = mk;
      return Math.min(Gk, Gk - (Qk - kk))
    }

    function KQ(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Gk, Qk] of Object.entries(mk)) {
        const mk = kk[Gk];
        return null != mk && (Sk(Qk) ? Qk.includes(mk) : mk === Qk)
      }
      return !0
    }

    function bQ(kk) {
      const {
        connectEnd: mk,
        connectStart: Gk,
        decodedBodySize: Qk,
        domainLookupEnd: hk,
        domainLookupStart: ck,
        duration: xk,
        encodedBodySize: Hk,
        fetchStart: Jk,
        initiatorType: dk,
        name: Zk,
        nextHopProtocol: jk,
        redirectEnd: Mk,
        redirectStart: nk,
        renderBlockingStatus: ek,
        requestStart: Xk,
        responseEnd: Uk,
        responseStart: gk,
        responseStatus: lk,
        secureConnectionStart: pk,
        transferSize: qk,
        workerStart: Ck
      } = kk;
      return {
        name: Zk,
        httpHost: BQ(Zk),
        duration: NQ(xk),
        tcpHandshakeTime: NQ(mk - Gk),
        dnsLookupTime: NQ(hk - ck),
        tlsNegotiationTime: NQ(mk - pk),
        responseStatus: NQ(lk),
        redirectTime: NQ(Mk - nk),
        requestTime: NQ(gk - Xk),
        responseTime: NQ(Uk - gk),
        fetchTime: NQ(Uk - Jk),
        serviceWorkerTime: NQ(Ck > 0 ? Jk - Ck : 0),
        decodedBodySize: NQ(Qk),
        encodedBodySize: NQ(Hk),
        cacheHitStatus: function() {
          let kk = "fullLoad";
          0 === qk ? Qk > 0 && (kk = "cache") : null != lk ? 304 === lk && (kk = "conditionalFetch") : Hk > 0 && qk < Hk && (kk = "conditionalFetch");
          return kk
        }(),
        renderBlockingStatus: NQ(ek),
        protocol: jk,
        initiatorType: dk,
        visibilityState: document.visibilityState,
        ttfb: NQ(gk - Xk),
        transferSize: NQ(qk)
      }
    }

    function tQ(kk) {
      const {
        activationStart: mk,
        domComplete: Gk,
        domContentLoadedEventEnd: Qk,
        domContentLoadedEventStart: hk,
        domInteractive: ck,
        fetchStart: xk,
        loadEventEnd: Hk,
        loadEventStart: Jk,
        responseStart: dk,
        type: Zk
      } = kk, jk = function() {
        var kk;
        return null != (null === (kk = performance.timing) || void 0 === kk ? void 0 : kk.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return jm(jm({}, bQ(kk)), {}, {
        pageLoadTime: NQ(Gk - xk),
        documentParsingTime: NQ(jk ? ck - jk : null),
        domProcessingTime: NQ(Gk - ck),
        domContentLoadHandlerTime: NQ(Qk - hk),
        onLoadTime: NQ(Hk - Jk),
        ttfb: NQ(Math.max(dk - (null !== mk && void 0 !== mk ? mk : 0), 0)),
        type: Zk
      })
    }

    function BQ(kk) {
      try {
        return new URL(kk).host || YG
      } catch (mk) {
        return YG
      }
    }

    function NQ(kk) {
      return null == kk ? YG : "number" === typeof kk ? Math.round(kk > 0 ? kk : 0).toString() : kk.toString()
    }
    const WQ = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function VQ(kk, mk, Gk, Qk, hk, ck, xk) {
      try {
        var Hk = kk[ck](xk),
          Jk = Hk.value
      } catch (kk) {
        return void Gk(kk)
      }
      Hk.done ? mk(Jk) : Promise.resolve(Jk).then(Qk, hk)
    }

    function zQ(kk) {
      return function() {
        var mk = this,
          Gk = arguments;
        return new Promise((function(Qk, hk) {
          var ck = kk.apply(mk, Gk);

          function xk(kk) {
            VQ(ck, Qk, hk, xk, Hk, "next", kk)
          }

          function Hk(kk) {
            VQ(ck, Qk, hk, xk, Hk, "throw", kk)
          }
          xk(void 0)
        }))
      }
    }
    const AQ = new qG;
    var yQ = class extends QG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = hG
      }
      initialize() {
        var kk = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let mk = !1;
        const Gk = () => {
          ! function(kk) {
            if ("complete" === document.readyState) kk();
            else {
              const mk = () => {
                "complete" === document.readyState && (kk(), document.removeEventListener("readystatechange", mk))
              };
              document.addEventListener("readystatechange", mk)
            }
          }(zQ((function*() {
            if (mk) return;
            const Gk = kk.api.pushEvent,
              {
                faroNavigationId: Qk
              } = yield function(kk) {
                let mk;
                const Gk = new Promise((kk => {
                  mk = kk
                }));
                return new PerformanceObserver((Gk => {
                  var Qk;
                  const [hk] = Gk.getEntries();
                  if (null == hk || Fk(hk.name)) return;
                  const ck = hk.toJSON();
                  let xk = YQ(null === ck || void 0 === ck ? void 0 : ck.serverTiming);
                  const Hk = null !== (Qk = mm("com.grafana.faro.lastNavigationId", rk)) && void 0 !== Qk ? Qk : YG,
                    Jk = jm(jm({}, tQ(ck)), {}, {
                      faroNavigationId: lm(),
                      faroPreviousNavigationId: Hk
                    });
                  Gm("com.grafana.faro.lastNavigationId", Jk.faroNavigationId, rk), kk("faro.performance.navigation", Jk, void 0, {
                    spanContext: xk,
                    timestampOverwriteMs: OQ(ck.startTime)
                  }), mk(Jk)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Gk
              }(Gk);
            mk || null == Qk || function(kk, mk, Gk, Qk) {
              const hk = Qk.trackResources;
              new PerformanceObserver((Qk => {
                const ck = Qk.getEntries(),
                  xk = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Hk of ck) {
                  if (Fk(Hk.name)) continue;
                  null === Gk || void 0 === Gk || Gk.notify({
                    type: "resource"
                  });
                  const Qk = Hk.toJSON();
                  let ck = YQ(null === Qk || void 0 === Qk ? void 0 : Qk.serverTiming);
                  (null == hk && KQ(Qk, WQ) || hk) && mk("faro.performance.resource", jm(jm({}, bQ(Qk)), {}, {
                    faroNavigationId: kk,
                    faroResourceId: lm()
                  }), void 0, {
                    spanContext: ck,
                    timestampOverwriteMs: OQ(Qk.startTime, xk)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Qk, Gk, AQ, kk.config)
          })))
        };
        this.cancelInitialization = () => {
          mk = !0, document.removeEventListener("prerenderingchange", Gk)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Gk, {
          once: !0
        }) : Gk()
      }
      destroy() {
        var kk;
        null === (kk = this.cancelInitialization) || void 0 === kk || kk.call(this), this.cancelInitialization = void 0
      }
    };
    const FQ = "data-faro-user-action-name",
      fQ = FQ.replace(/-name$/, "-timeout"),
      rQ = 1e3;

    function sQ(kk) {
      return `data-${(kk.startsWith("data-")?kk.slice(5):kk).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function kh(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vm;
      if (void 0 === kk) return mk;
      let Qk = NaN;
      try {
        Qk = "string" === typeof kk && "" === kk.trim() ? NaN : Number(kk)
      } catch (hk) {}
      return !Number.isFinite(Qk) || Qk <= 0 ? (Gk(`initialActivityTimeout must be a finite number greater than zero; using ${mk} ms`), mk) : Qk > 1e3 ? (Gk(`initialActivityTimeout cannot exceed ${rQ} ms; clamping to the maximum`), rQ) : Qk
    }

    function mh(kk, mk, Gk) {
      return void 0 !== kk && window.clearTimeout(kk), window.setTimeout((() => {
        mk()
      }), Gk)
    }

    function Gh(kk) {
      return kk.type === pG
    }
    let Qh, hh;

    function ch() {
      return Qh || (Qh = new qG), hh || (hh = new MutationObserver(((kk, mk) => {
        Qh.notify({
          type: "dom-mutation"
        })
      })), hh.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Qh
    }
    const xh = "fetch",
      Hh = "xhr";
    let Jh, dh, Zh, jh, Mh = !1;

    function nh() {
      if (Jh) return Jh;

      function kk(kk) {
        Jh.notify({
          type: lG,
          request: kk
        })
      }

      function mk(kk) {
        Jh.notify({
          type: pG,
          request: kk
        })
      }
      return Jh = new qG, Mh || (! function(kk) {
        let {
          onRequestEnd: mk,
          onRequestStart: Gk
        } = kk;
        Zh || (Zh = window.fetch);
        window.fetch = function() {
          var kk, Qk;
          const hk = null !== (kk = fk(arguments[0])) && void 0 !== kk ? kk : "",
            ck = Fk(hk),
            xk = (null !== (Qk = arguments[1]) && void 0 !== Qk ? Qk : {}).method,
            Hk = lm();
          return ck || Gk({
            url: hk,
            method: xk,
            requestId: Hk,
            apiType: xh
          }), Zh.apply(this, arguments).then((kk => (ck || mk({
            url: hk,
            method: xk,
            requestId: Hk,
            apiType: xh
          }), kk))).catch((kk => {
            throw ck || mk({
              url: hk,
              method: xk,
              requestId: Hk,
              apiType: xh
            }), kk
          }))
        }
      }({
        onRequestStart: kk,
        onRequestEnd: mk
      }), function(kk) {
        let {
          onRequestStart: mk,
          onRequestEnd: Gk
        } = kk;
        dh || (dh = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const kk = arguments[1],
            Qk = Fk(kk),
            hk = arguments[0],
            ck = lm();
          this.addEventListener("loadstart", (function() {
            Qk || mk({
              url: kk,
              method: hk,
              requestId: ck,
              apiType: Hh
            })
          })), this.addEventListener("load", (function() {
            Qk || Gk({
              url: kk,
              method: hk,
              requestId: ck,
              apiType: Hh
            })
          })), this.addEventListener("error", (function() {
            Qk || Gk({
              url: kk,
              method: hk,
              requestId: ck,
              apiType: Hh
            })
          })), this.addEventListener("abort", (function() {
            Qk || Gk({
              url: kk,
              method: hk,
              requestId: ck,
              apiType: Hh
            })
          })), dh.apply(this, arguments)
        }
      }({
        onRequestStart: kk,
        onRequestEnd: mk
      }), Mh = !0), Jh
    }
    let eh, Xh = !1;
    let Uh = function(kk) {
      return kk[kk.Started = 0] = "Started", kk[kk.Halted = 1] = "Halted", kk[kk.Cancelled = 2] = "Cancelled", kk[kk.Ended = 3] = "Ended", kk
    }({});
    var gh = class {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = kk, this.logDebug = mk, this.initialActivityTimeout = Gk, this.http = nh(), this.dom = ch(), this.perf = (jh || (jh = new qG), Xh || (eh = AQ.subscribe((kk => {
          "resource" === kk.type && jh.notify({
            type: "resource-entry"
          })
        })), Xh = !0), jh), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new qG).merge(this.http, this.dom, this.perf).takeWhile((() => [Uh.Started, Uh.Halted].includes(this.userAction.getState()))).filter((kk => !!(this.userAction.getState() !== Uh.Halted || Gh(kk) && this.runningRequests.has(kk.request.requestId)))).subscribe((kk => {
          (function(kk) {
            return kk.type === lG
          })(kk) && this.runningRequests.set(kk.request.requestId, kk.request), Gh(kk) && this.runningRequests.delete(kk.request.requestId), Gh(kk) ? this.userAction.getState() === Uh.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((kk => [Uh.Ended, Uh.Cancelled].includes(kk))).first().subscribe((() => this.cleanup())), this.startupTid = mh(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Uh.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Uh.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = mh(this.haltTid, (() => {
          this.userAction.getState() === Uh.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var kk, mk;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (kk = this.allMonitorsSub) || void 0 === kk || kk.unsubscribe(), null === (mk = this.stateSub) || void 0 === mk || mk.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(kk) {
        void 0 !== kk && window.clearTimeout(kk)
      }
    };

    function lh(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vm;
      var Gk;
      const {
        api: Qk,
        config: hk,
        internalLogger: ck
      } = kk, xk = kh(null === (Gk = hk.userActionsInstrumentation) || void 0 === Gk ? void 0 : Gk.initialActivityTimeout, 100, mk);
      return {
        processUserEvent: function(kk) {
          var mk, Gk;
          const ck = null !== (mk = null === (Gk = hk.userActionsInstrumentation) || void 0 === Gk ? void 0 : Gk.dataAttributeName) && void 0 !== mk ? mk : FQ,
            xk = kk.target;
          if (!(xk instanceof Element)) return;
          const Hk = function(kk, mk) {
              let Gk = kk;
              for (; Gk;) {
                if (Gk.hasAttribute(mk)) return Gk;
                Gk = Gk.parentElement
              }
              return null
            }(xk, sQ(ck)),
            Jk = function(kk, mk) {
              if (!kk) return;
              const Gk = function(kk) {
                  return sQ(kk).slice(5).replace(/-(.)/g, ((kk, mk) => mk.toUpperCase()))
                }(mk),
                Qk = kk.dataset;
              for (const hk in Qk)
                if (hk === Gk) return Qk[hk]
            }(Hk, ck);
          if (!Hk || !Jk) return;
          const dk = function(kk, mk) {
            const Gk = kk.getAttribute(function(kk) {
              const mk = sQ(kk);
              return mk.endsWith("-name") ? `${mk.slice(0,-5)}-timeout` : `${mk}-timeout`
            }(mk));
            return null === Gk ? void 0 : Number(Gk)
          }(Hk, ck);
          Qk.startUserAction(Jk, {}, {
            triggerName: kk.type,
            initialActivityTimeout: dk
          })
        },
        processUserActionStarted: function(kk, Gk) {
          const Qk = kk,
            hk = kh(Gk, xk, mk);
          new gh(Qk, ck.debug, hk).attach()
        }
      }
    }
    const ph = "user_action_start",
      qh = {
        Normal: "normal",
        Critical: "critical"
      };
    var Ch = class {
        constructor() {
          this.buffer = []
        }
        addItem(kk) {
          this.buffer.push(kk)
        }
        flushBuffer(kk) {
          if (vk(kk))
            for (const mk of this.buffer) kk(mk);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      oh = class extends qG {
        constructor(kk) {
          let {
            name: mk,
            parentId: Gk,
            trigger: Qk,
            transports: hk,
            attributes: ck,
            trackUserActionsExcludeItem: xk,
            importance: Hk = qh.Normal,
            pushEvent: Jk
          } = kk;
          super(), this.name = mk, this.attributes = ck, this.id = lm(), this.trigger = Qk, this.parentId = null !== Gk && void 0 !== Gk ? Gk : this.id, this.trackUserActionsExcludeItem = xk, this.importance = Hk, this._pushEvent = Jk, this._itemBuffer = new Ch, this._transports = hk, this._state = 0, this._start()
        }
        addItem(kk) {
          return 0 === this._state && (this._itemBuffer.addItem(kk), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = nm(), this._startTimeMono = em())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((kk => {
            this._transports.execute(kk)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const kk = nm(),
            mk = em() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((kk => {
            if (function(kk, mk) {
                return (null === mk || void 0 === mk ? void 0 : mk(kk)) || "measurement" === kk.type && "web-vitals" === kk.payload.type
              }(kk, this.trackUserActionsExcludeItem)) return void this._transports.execute(kk);
            const mk = kG(kG({}, kk), {}, {
              payload: kG(kG({}, kk.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(mk)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", kG({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: kk.toString(),
            userActionDuration: mk.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Om(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: kk => (kk.action = {
              id: this.id,
              name: this.name
            }, kk)
          })
        }
        getState() {
          return this._state
        }
      };
    const Rh = new qG;

    function Ph(kk, mk) {
      return !!kk && (0 === (null === kk || void 0 === kk ? void 0 : kk.getState()) && (kk.addItem(mk), !0))
    }
    var Lh = class extends QG {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = hG
        }
        initialize() {
          const {
            processUserEvent: kk,
            processUserActionStarted: mk
          } = lh(Xk, (kk => this.logWarn(kk)));
          this._processUserEvent = kk, this._processKeydown = mk => {
            [" ", "Enter"].includes(mk.key) && kk(mk)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Rh.subscribe((kk => {
            let {
              type: Gk,
              userAction: Qk,
              initialActivityTimeout: hk
            } = kk;
            "user_action_start" === Gk && mk(Qk, hk)
          }))
        }
        destroy() {
          var kk;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (kk = this._userActionSub) || void 0 === kk || kk.unsubscribe()
        }
      },
      ih = class extends QG {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = hG, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(kk) {
          const mk = {
            blockedURI: kk.blockedURI,
            columnNumber: kk.columnNumber,
            disposition: kk.disposition,
            documentURI: kk.documentURI,
            effectiveDirective: kk.effectiveDirective,
            lineNumber: kk.lineNumber,
            originalPolicy: kk.originalPolicy,
            referrer: kk.referrer,
            sample: kk.sample,
            sourceFile: kk.sourceFile,
            statusCode: kk.statusCode,
            violatedDirective: kk.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Om(mk))
        }
      };
    var Ih = class extends qG {
      constructor(kk, mk) {
        var Gk, Qk, hk, ck;
        super(), this._tracking = !1, this.eventsObservable = kk, this._options = {
          inactivityMs: null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.inactivityMs) && void 0 !== Gk ? Gk : 100,
          drainTimeoutMs: null !== (Qk = null === mk || void 0 === mk ? void 0 : mk.drainTimeoutMs) && void 0 !== Qk ? Qk : 1e4,
          isOperationStart: null !== (hk = null === mk || void 0 === mk ? void 0 : mk.isOperationStart) && void 0 !== hk ? hk : () => {},
          isOperationEnd: null !== (ck = null === mk || void 0 === mk ? void 0 : mk.isOperationEnd) && void 0 !== ck ? ck : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((kk => {
          var mk;
          this._lastEventTime = em(), null === (mk = this._currentEvents) || void 0 === mk || mk.push(kk);
          const Gk = this._options.isOperationStart(kk);
          var Qk;
          Gk && (null === (Qk = this._activeOperations) || void 0 === Qk || Qk.set(Gk, !0));
          const hk = this._options.isOperationEnd(kk);
          var ck;
          hk && (null === (ck = this._activeOperations) || void 0 === ck || ck.delete(hk));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = em(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let kk;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), kk = this.hasActiveOperations() ? em() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: kk
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Th(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Th(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(kk) {
        kk && clearTimeout(kk)
      }
    };

    function Th(kk, mk, Gk) {
      return kk && clearTimeout(kk), kk = setTimeout((() => {
        mk()
      }), Gk)
    }
    let vh;
    const Sh = new Set,
      uh = new Map;
    let Dh, ah, wh, Eh, Yh, Oh, Kh, bh, th = !1;
    var Bh = class extends QG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = hG
      }
      initialize() {
        const kk = nh(),
          mk = ch(),
          Gk = function() {
            function kk(kk, mk) {
              const Gk = null !== mk && void 0 !== mk ? mk : location.href;
              Gk !== ah && (Dh.notify({
                type: "url-change",
                from: ah,
                to: Gk,
                trigger: kk
              }), ah = Gk)
            }
            if (Dh || (Dh = new qG, ah = location.href), !th)
              if ("navigation" in window && "NavigateEvent" in window) {
                Kh = mk => {
                  try {
                    const Gk = null === mk || void 0 === mk ? void 0 : mk.destination;
                    (null === Gk || void 0 === Gk ? void 0 : Gk.sameDocument) && "string" === typeof Gk.url && kk("navigate", Gk.url)
                  } catch (Gk) {}
                }, window.navigation.addEventListener("navigate", Kh);
                const mk = window.NavigateEvent;
                mk && mk.prototype && "function" === typeof mk.prototype.intercept && (bh || (bh = mk.prototype.intercept), mk.prototype.intercept = function(mk) {
                  try {
                    const mk = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Gk = null === this || void 0 === this ? void 0 : this.destination;
                    mk && Gk && !1 === Gk.sameDocument && "string" === typeof Gk.url && kk("navigate-intercept", Gk.url)
                  } catch (Gk) {}
                  return bh.call(this, mk)
                }), th = !0
              } else wh || (wh = window.history.pushState), window.history.pushState = function() {
                for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
                const hk = wh.apply(window.history, Gk);
                return kk("pushState"), hk
              }, Eh || (Eh = window.history.replaceState), window.history.replaceState = function() {
                for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
                const hk = Eh.apply(window.history, Gk);
                return kk("replaceState"), hk
              }, Yh = () => kk("popstate"), Oh = () => kk("hashchange"), window.addEventListener("popstate", Yh), window.addEventListener("hashchange", Oh), th = !0;
            return Dh
          }(),
          Qk = (hk = ["pointerdown", "keydown"], vh || (vh = new qG), hk.forEach((kk => {
            if (!Sh.has(kk)) {
              const mk = () => {
                vh.notify({
                  type: "interaction",
                  name: kk
                })
              };
              window.addEventListener(kk, mk), Sh.add(kk), uh.set(kk, mk)
            }
          })), vh);
        var hk;
        const ck = new Ih((new qG).merge(kk, mk, Gk), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: kk => function(kk) {
            return kk.type === lG
          }(kk) ? kk.request.requestId : void 0,
          isOperationEnd: kk => function(kk) {
            return kk.type === pG
          }(kk) ? kk.request.requestId : void 0
        });
        ck.filter((kk => "tracking-ended" === kk.message)).subscribe((kk => {
          var mk, Gk;
          if ((null === (mk = kk.events) || void 0 === mk ? void 0 : mk.some((kk => "url-change" === kk.type))) && (null === (Gk = kk.events) || void 0 === Gk ? void 0 : Gk.some((kk => "dom-mutation" === kk.type)))) {
            var Qk;
            const mk = null === (Qk = kk.events) || void 0 === Qk ? void 0 : Qk.find((kk => "url-change" === kk.type));
            Xk.api.pushEvent("faro.navigation", {
              fromUrl: null === mk || void 0 === mk ? void 0 : mk.from,
              toUrl: null === mk || void 0 === mk ? void 0 : mk.to,
              sameDocument: String(!0),
              duration: kk.duration
            })
          }
        })), Qk.subscribe((() => {
          ck.startTracking()
        }))
      }
    };

    function Nh() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const mk = [new Lh, new EG, new wQ, new cG, new OG, new Bh];
      return !1 !== kk.enablePerformanceInstrumentation && mk.unshift(new yQ), !1 !== kk.enableContentSecurityPolicyInstrumentation && mk.push(new ih), !1 !== kk.captureConsole && mk.push(new aG), mk
    }
    var Wh = Gk(10454);
    let Vh, zh;

    function Ah() {
      const kk = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Vh === kk && zh || (zh = new Wh.UAParser(kk).getResult(), Vh = kk), zh
    }
    const yh = () => {
        const {
          browser: kk,
          os: mk,
          ua: Gk
        } = Ah(), {
          name: Qk,
          version: hk
        } = kk, {
          name: ck,
          version: xk
        } = mk, Hk = navigator.language, Jk = Gk.includes("Mobi"), dk = function() {
          if (!Qk || !hk) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Qk && void 0 !== Qk ? Qk : YG,
            version: null !== hk && void 0 !== hk ? hk : YG,
            os: `${null!==ck&&void 0!==ck?ck:YG} ${null!==xk&&void 0!==xk?xk:YG}`,
            userAgent: null !== Gk && void 0 !== Gk ? Gk : YG,
            language: null !== Hk && void 0 !== Hk ? Hk : YG,
            mobile: Jk,
            brands: null !== dk && void 0 !== dk ? dk : YG,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Fh = () => {
        const {
          name: kk,
          version: mk
        } = Ah().os;
        if (!kk && !mk) return {};
        const Gk = {};
        return kk && (Gk.name = kk), mk && (Gk.version = mk), {
          os: Gk
        }
      };

    function fh(kk) {
      var mk, Gk, Qk;
      return {
        id: null !== (mk = null === (Gk = Xk.config) || void 0 === Gk || null === (Gk = Gk.sessionTracking) || void 0 === Gk || null === (Qk = Gk.generateSessionId) || void 0 === Qk ? void 0 : Qk.call(Gk)) && void 0 !== mk ? mk : lm(),
        attributes: kk
      }
    }
    const rh = () => ({
      sdk: {
        name: "faro-web",
        version: hG
      }
    });
    var sh = class extends GG {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let kc = function(kk) {
      return kk.EXCEPTION = "exception", kk.LOG = "log", kk.MEASUREMENT = "measurement", kk.TRACE = "trace", kk.EVENT = "event", kk
    }({});
    const mc = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Gc(kk, mk) {
      var Gk, Qk;
      if (void 0 === mk) return kk;
      if (void 0 === kk) return {
        resourceSpans: mk
      };
      const hk = null === (Gk = kk.resourceSpans) || void 0 === Gk ? void 0 : Gk[0];
      if (void 0 === hk) return kk;
      const ck = (null === hk || void 0 === hk ? void 0 : hk.scopeSpans) || [],
        xk = (null === mk || void 0 === mk || null === (Qk = mk[0]) || void 0 === Qk ? void 0 : Qk.scopeSpans) || [];
      return kG(kG({}, kk), {}, {
        resourceSpans: [kG(kG({}, hk), {}, {
          scopeSpans: [...ck, ...xk]
        })]
      })
    }

    function Qc(kk) {
      let mk = {
        meta: {}
      };
      return void 0 !== kk[0] && (mk.meta = kk[0].meta), kk.forEach((kk => {
        switch (kk.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Gk = mc[kk.type],
              Qk = mk[Gk];
            mk = kG(kG({}, mk), {}, {
              [Gk]: void 0 === Qk ? [kk.payload] : [...Qk, kk.payload]
            });
            break
          }
          case "trace":
            mk = kG(kG({}, mk), {}, {
              traces: Gc(mk.traces, kk.payload.resourceSpans)
            })
        }
      })), mk
    }
    var hc = class extends sh {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = kk, this.name = "@grafana/faro-web-sdk:transport-console", this.version = hG
      }
      send(kk) {
        var mk;
        return this.unpatchedConsole[null !== (mk = this.options.level) && void 0 !== mk ? mk : CG.DEBUG]("New event", Qc([kk]))
      }
    };
    const cc = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      xc = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Hc = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Jc = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      dc = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Zc = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function jc(kk) {
      let {
        weekday: mk,
        day: Gk,
        month: Qk,
        year: hk,
        hour: ck,
        minute: xk,
        second: Hk
      } = kk;
      if (hk < 1900 || Gk < 1 || ck > 23 || xk > 59 || Hk > 60) return;
      const Jk = 60 === Hk,
        dk = new Date(0);
      return dk.setUTCFullYear(hk, Qk, Gk), dk.setUTCHours(ck, xk, Jk ? 59 : Hk, 0), dk.getUTCDay() === mk && dk.getUTCDate() === Gk && dk.getUTCMonth() === Qk && dk.getUTCFullYear() === hk && dk.getUTCHours() === ck && dk.getUTCMinutes() === xk && dk.getUTCSeconds() === (Jk ? 59 : Hk) ? dk.getTime() + (Jk ? 1e3 : 0) : void 0
    }
    var Mc = class {
      constructor(kk) {
        this.options = kk, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var kk = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const mk = this.sequence++;
        let Gk = !1;
        return {
          deliver: function() {
            var Gk = zQ((function*(Gk) {
              const Qk = kk.options.getNow();
              let hk, ck = 0;
              for (;;) {
                var xk, Hk, Jk;
                const dk = kk.options.retry.maxAttempts - ck,
                  Zk = yield kk.runAttempt((() => Gk(dk, kk.unloading)), ck > 0);
                if (ck += Zk.attemptsMade, "success" === Zk.kind) return {
                  kind: "success",
                  attempts: ck,
                  elapsedTimeMs: kk.options.getNow() - Qk
                };
                if (hk = Zk.failure, "terminal" === Zk.kind || kk.unloading) return {
                  kind: "terminal",
                  attempts: ck,
                  elapsedTimeMs: kk.options.getNow() - Qk,
                  failure: hk
                };
                if (ck >= kk.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: ck,
                  elapsedTimeMs: kk.options.getNow() - Qk,
                  failure: hk,
                  reason: "retries-exhausted"
                };
                if (null != Zk.retryAfterMs && Zk.retryAfterMs > kk.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: ck,
                  elapsedTimeMs: kk.options.getNow() - Qk,
                  failure: hk,
                  reason: "retry-after-too-long"
                };
                const jk = Math.min(null !== (xk = Zk.retryAfterMs) && void 0 !== xk ? xk : kk.options.retry.initialBackoffMs * Math.pow(kk.options.retry.backoffMultiplier, ck - 1), kk.options.retry.maxBackoffMs);
                if (null === (Hk = (Jk = kk.options).onRetry) || void 0 === Hk || Hk.call(Jk, jk, ck + 1), yield kk.waitForTurn(mk, jk)) {
                  const mk = kk.options.retry.maxAttempts - ck,
                    hk = yield kk.runAttempt((() => Gk(mk, !0)));
                  return ck += hk.attemptsMade, {
                    kind: "success" === hk.kind ? "success" : "terminal",
                    attempts: ck,
                    elapsedTimeMs: kk.options.getNow() - Qk,
                    failure: "success" === hk.kind ? void 0 : hk.failure
                  }
                }
              }
            }));
            return function(kk) {
              return Gk.apply(this, arguments)
            }
          }(),
          release: () => {
            Gk || (Gk = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const kk = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const mk of kk) mk.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Gk, Qk) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const mk = () => {
                this.inProgress--, this.runNextAttempt()
              };
              kk().then((kk => {
                mk(), Gk(kk)
              }), (kk => {
                mk(), Qk(kk)
              }))
            },
            isRedelivery: mk
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const kk = this.options.getNow(),
            mk = this.attemptQueue.findIndex((mk => {
              let {
                isRedelivery: Gk
              } = mk;
              return this.unloading || !Gk || kk >= this.nextSendAt
            }));
          if (mk < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - kk)));
          const [Gk] = this.attemptQueue.splice(mk, 1);
          Gk.isRedelivery && !this.unloading && (this.nextSendAt = kk + 1), Gk.run()
        }
      }
      waitForTurn(kk, mk) {
        const Gk = Math.min(mk * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((mk => {
          this.waiting.push({
            sequence: kk,
            readyAt: this.options.getNow() + Gk,
            resolve: mk
          }), this.waiting.sort(((kk, mk) => kk.readyAt === mk.readyAt ? kk.sequence - mk.sequence : kk.readyAt - mk.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const kk = this.waiting[0],
          mk = kk.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const mk = this.waiting.indexOf(kk);
          mk >= 0 && this.waiting.splice(mk, 1), kk.resolve(!1), this.scheduleNext()
        }), Math.max(0, mk - this.options.getNow()))
      }
    };

    function nc(kk, mk) {
      if (null == kk) return {};
      var Gk, Qk, hk = function(kk, mk) {
        if (null == kk) return {};
        var Gk = {};
        for (var Qk in kk)
          if ({}.hasOwnProperty.call(kk, Qk)) {
            if (mk.includes(Qk)) continue;
            Gk[Qk] = kk[Qk]
          } return Gk
      }(kk, mk);
      if (Object.getOwnPropertySymbols) {
        var ck = Object.getOwnPropertySymbols(kk);
        for (Qk = 0; Qk < ck.length; Qk++) Gk = ck[Qk], mk.includes(Gk) || {}.propertyIsEnumerable.call(kk, Gk) && (hk[Gk] = kk[Gk])
      }
      return hk
    }

    function ec(kk) {
      const {
        size: mk,
        concurrency: Gk
      } = kk, Qk = [];
      let hk = 0;
      const ck = () => {
        if (hk < Gk && Qk.length) {
          const {
            producer: kk,
            resolve: mk,
            reject: Gk
          } = Qk.shift();
          hk++, kk().then((kk => {
            hk--, ck(), mk(kk)
          }), (kk => {
            hk--, ck(), Gk(kk)
          }))
        }
      };
      return {
        add: kk => {
          if (Qk.length + hk >= mk) throw new Error("Task buffer full");
          return new Promise(((mk, Gk) => {
            Qk.push({
              producer: kk,
              resolve: mk,
              reject: Gk
            }), ck()
          }))
        }
      }
    }
    const Xc = ["headers"],
      Uc = ["keepalive", "signal"],
      gc = new Set([408, 425, 429, 500, 502, 503, 504]),
      lc = new Set([429, 503]);
    let pc = 0,
      qc = 0;
    var Cc = class extends Error {};
    var oc = class extends sh {
      constructor(kk) {
        var mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk;
        super(), this.options = kk, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = hG, this.pendingCustomSends = 0, this.getNow = null !== (mk = kk.getNow) && void 0 !== mk ? mk : Date.now, this.requestTimeoutMs = null !== (Gk = kk.requestTimeoutMs) && void 0 !== Gk ? Gk : 1e4, this.compressionEnabled = null !== (Qk = kk.requestCompression) && void 0 !== Qk && Qk && "undefined" !== typeof CompressionStream, kk.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Mc({
          bufferSize: null !== (hk = kk.bufferSize) && void 0 !== hk ? hk : 30,
          concurrency: null !== (ck = kk.concurrency) && void 0 !== ck ? ck : 5,
          retry: {
            maxAttempts: null !== (xk = null === (Hk = kk.retry) || void 0 === Hk ? void 0 : Hk.maxAttempts) && void 0 !== xk ? xk : 3,
            initialBackoffMs: null !== (Jk = null !== (dk = null === (Zk = kk.retry) || void 0 === Zk ? void 0 : Zk.initialBackoffMs) && void 0 !== dk ? dk : kk.defaultRateLimitBackoffMs) && void 0 !== Jk ? Jk : 1e3,
            maxBackoffMs: null !== (jk = null === (Mk = kk.retry) || void 0 === Mk ? void 0 : Mk.maxBackoffMs) && void 0 !== jk ? jk : 3e4,
            backoffMultiplier: null !== (nk = null === (ek = kk.retry) || void 0 === ek ? void 0 : ek.backoffMultiplier) && void 0 !== nk ? nk : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Xk = kk.getRandom) && void 0 !== Xk ? Xk : Math.random,
          onRetry: (kk, mk) => {
            this.logDebug(`Retrying failed request after ${kk}ms. Attempt ${mk}.`)
          }
        }), this.customPromiseBuffer = ec({
          size: null !== (Uk = kk.bufferSize) && void 0 !== Uk ? Uk : 30,
          concurrency: null !== (gk = kk.concurrency) && void 0 !== gk ? gk : 5
        }), this.defaultPromiseBuffer = {
          add: kk => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(kk);
            const mk = this.deliveryQueue.reserve();
            if (!mk) throw new Error("Task buffer full");
            return this.runBufferedTask(mk, kk)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (kk => {
          kk.persisted && this.deliveryQueue.resume()
        })))
      }
      send(kk) {
        var mk = this;
        return zQ((function*() {
          const Gk = mk.promiseBuffer;
          if (Gk !== mk.defaultPromiseBuffer || Gk.add !== mk.defaultBufferAdd) {
            mk.pendingCustomSends++;
            try {
              yield Gk.add((() => mk.deliver(kk)))
            } catch (Qk) {
              mk.logError("Permanent delivery failure", {
                error: Qk,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              mk.pendingCustomSends--
            }
          } else yield mk.deliver(kk)
        }))()
      }
      runBufferedTask(kk, mk) {
        return zQ((function*() {
          let Gk;
          try {
            return yield kk.deliver(zQ((function*() {
              return Gk = yield mk(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Gk
          } finally {
            kk.release()
          }
        }))()
      }
      deliver(kk) {
        var mk = this;
        return zQ((function*() {
          const Gk = mk.deliveryQueue.reserve();
          if (Gk) try {
            const Qk = yield mk.prepareRequest(kk), hk = yield Gk.deliver(((kk, Gk) => mk.performAttempt(Qk, kk, Gk)));
            "terminal" === hk.kind && mk.logError("retries-exhausted" === hk.reason ? "Delivery retries exhausted" : "Permanent delivery failure", jm(jm({}, hk.failure), {}, {
              reason: hk.reason,
              attempts: hk.attempts,
              elapsedTimeMs: hk.elapsedTimeMs
            }))
          } catch (Qk) {
            mk.logError("Permanent delivery failure", {
              error: Qk,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Gk.release()
          } else mk.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var kk;
        return [this.options.url].concat(null !== (kk = this.config.ignoreUrls) && void 0 !== kk ? kk : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(kk) {
        var mk = this;
        return zQ((function*() {
          var Gk, Qk;
          const hk = Qc(kk),
            ck = null === (Gk = hk.meta.session) || void 0 === Gk ? void 0 : Gk.id,
            xk = JSON.stringify(hk),
            Hk = null !== (Qk = mk.options.requestOptions) && void 0 !== Qk ? Qk : {},
            {
              headers: Jk = {}
            } = Hk,
            dk = nc(Hk, Xc),
            {
              keepalive: Zk,
              signal: jk
            } = dk,
            Mk = nc(dk, Uc),
            nk = {};
          for (const [kk, mk] of Object.entries(Jk)) nk[kk] = "function" === typeof mk ? yield mk(): mk;
          let ek = xk,
            Xk = function(kk) {
              return "undefined" === typeof TextEncoder ? kk.length : (new TextEncoder).encode(kk).byteLength
            }(xk);
          const Uk = {};
          return mk.compressionEnabled && (ek = yield mk.compress(xk), Xk = ek.size, Uk["Content-Encoding"] = "gzip"), {
            bodySize: Xk,
            sessionId: ck,
            requestInit: jm({
              method: "POST",
              headers: jm(jm(jm(jm(jm({
                "Content-Type": "application/json"
              }, Uk), nk), mk.options.apiKey ? {
                "x-api-key": mk.options.apiKey
              } : {}), ck ? {
                "x-faro-session-id": ck
              } : {}), {}, {
                "Idempotency-Key": lm(20)
              }),
              body: ek
            }, Mk)
          }
        }))()
      }
      performAttempt(kk, mk, Gk) {
        var Qk = this;
        return zQ((function*() {
          var hk;
          const ck = null === (hk = Qk.options.requestOptions) || void 0 === hk ? void 0 : hk.signal;
          if (null === ck || void 0 === ck ? void 0 : ck.aborted) return {
            kind: "terminal",
            failure: {
              error: ck.reason
            },
            attemptsMade: 0
          };
          let xk = 0;
          try {
            var Hk;
            const hk = yield Qk.fetchWithKeepaliveFallback(kk.requestInit, kk.bodySize, !!Gk || (null === (Hk = Qk.options.requestOptions) || void 0 === Hk ? void 0 : Hk.keepalive), mk, (() => xk++));
            if (Qk.handleResponse(hk, kk.sessionId), hk.status >= 200 && hk.status < 300) return {
              kind: "success",
              attemptsMade: xk
            };
            const ck = {
              status: hk.status
            };
            return !gc.has(hk.status) || Gk ? {
              kind: "terminal",
              failure: ck,
              attemptsMade: xk
            } : {
              kind: "retry",
              failure: ck,
              attemptsMade: xk,
              retryAfterMs: lc.has(hk.status) ? Qk.getRetryAfterDelayMs(hk) : void 0
            }
          } catch (Jk) {
            const kk = {
              error: Jk
            };
            return (null === ck || void 0 === ck ? void 0 : ck.aborted) || !Qk.isFetchNetworkError(Jk) || Gk ? {
              kind: "terminal",
              failure: kk,
              attemptsMade: xk
            } : {
              kind: "retry",
              failure: kk,
              attemptsMade: xk
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(kk, mk, Gk, Qk, hk) {
        var ck = this;
        return zQ((function*() {
          const xk = ck.getNow(),
            Hk = ck.reserveKeepalive(mk, Gk);
          try {
            return yield ck.fetchWithTimeout(jm(jm({}, kk), {}, {
              keepalive: Hk.keepalive
            }), ck.requestTimeoutMs, hk)
          } catch (dk) {
            var Jk;
            if (Hk.keepalive && Qk > 1 && ck.isFetchNetworkError(dk) && !(dk instanceof Cc) && !(null === (Jk = ck.options.requestOptions) || void 0 === Jk || null === (Jk = Jk.signal) || void 0 === Jk ? void 0 : Jk.aborted)) {
              ck.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const mk = ck.requestTimeoutMs - (ck.getNow() - xk);
              return ck.fetchWithTimeout(jm(jm({}, kk), {}, {
                keepalive: !1
              }), mk, hk)
            }
            throw dk
          } finally {
            Hk.release()
          }
        }))()
      }
      fetchWithTimeout(kk, mk, Gk) {
        var Qk = this;
        return zQ((function*() {
          var hk;
          const ck = null === (hk = Qk.options.requestOptions) || void 0 === hk ? void 0 : hk.signal;
          if (Qk.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Gk(), fetch(Qk.options.url, jm(jm({}, kk), {}, {
            signal: ck
          }));
          if (mk <= 0) throw new Cc("Request timed out");
          const xk = new AbortController,
            Hk = () => xk.abort(null === ck || void 0 === ck ? void 0 : ck.reason);
          null === ck || void 0 === ck || ck.addEventListener("abort", Hk, {
            once: !0
          });
          let Jk = !1;
          const dk = setTimeout((() => {
            Jk = !0, xk.abort()
          }), mk);
          try {
            return Gk(), yield fetch(Qk.options.url, jm(jm({}, kk), {}, {
              signal: xk.signal
            }))
          } catch (Zk) {
            if (Jk && !(null === ck || void 0 === ck ? void 0 : ck.aborted)) throw new Cc("Request timed out");
            throw Zk
          } finally {
            clearTimeout(dk), null === ck || void 0 === ck || ck.removeEventListener("abort", Hk)
          }
        }))()
      }
      getRetryAfterDelayMs(kk) {
        const mk = kk.headers.get("Retry-After");
        if (!mk) return;
        if (/^\d+$/.test(mk)) {
          const kk = 1e3 * Number(mk);
          return Number.isFinite(kk) ? kk : Number.POSITIVE_INFINITY
        }
        const Gk = this.getNow(),
          Qk = function(kk, mk) {
            const Gk = cc.exec(kk);
            if (Gk) {
              const [, kk, mk, Qk, hk, ck, xk, Hk] = Gk;
              return jc({
                weekday: Jc.indexOf(kk),
                day: Number(mk),
                month: Zc.indexOf(Qk),
                year: Number(hk),
                hour: Number(ck),
                minute: Number(xk),
                second: Number(Hk)
              })
            }
            const Qk = xc.exec(kk);
            if (Qk) {
              const [, kk, Gk, xk, Hk, Jk, dk, Zk] = Qk, jk = new Date(mk);
              if (Number.isNaN(jk.getTime())) return;
              const Mk = jk.getUTCFullYear();
              let nk = 100 * Math.floor(Mk / 100) + Number(Hk);
              nk < Mk && (nk += 100);
              const ek = Zc.indexOf(xk),
                Xk = {
                  month: ek,
                  day: Number(Gk),
                  hour: Number(Jk),
                  minute: Number(dk),
                  second: Number(Zk),
                  millisecond: 0
                },
                Uk = {
                  month: jk.getUTCMonth(),
                  day: jk.getUTCDate(),
                  hour: jk.getUTCHours(),
                  minute: jk.getUTCMinutes(),
                  second: jk.getUTCSeconds(),
                  millisecond: jk.getUTCMilliseconds()
                };
              return (nk > Mk + 50 || nk === Mk + 50 && (ck = Uk, ((hk = Xk).month - ck.month || hk.day - ck.day || hk.hour - ck.hour || hk.minute - ck.minute || hk.second - ck.second || hk.millisecond - ck.millisecond) > 0)) && (nk -= 100), jc({
                weekday: dc.indexOf(kk),
                day: Number(Gk),
                month: ek,
                year: nk,
                hour: Number(Jk),
                minute: Number(dk),
                second: Number(Zk)
              })
            }
            var hk, ck;
            const xk = Hc.exec(kk);
            if (!xk) return;
            const [, Hk, Jk, dk, Zk, jk, Mk, nk, ek] = xk;
            return jc({
              weekday: Jc.indexOf(Hk),
              day: Number(null !== dk && void 0 !== dk ? dk : Zk),
              month: Zc.indexOf(Jk),
              year: Number(ek),
              hour: Number(jk),
              minute: Number(Mk),
              second: Number(nk)
            })
          }(mk, Gk);
        return null == Qk ? void 0 : Math.max(0, Qk - Gk)
      }
      reserveKeepalive(kk, mk) {
        if (!1 === mk || kk > 6e4 || pc + kk > 6e4 || qc >= 9) return {
          keepalive: !1,
          release: Vm
        };
        pc += kk, qc++;
        let Gk = !1;
        return {
          keepalive: !0,
          release: () => {
            Gk || (Gk = !0, pc -= kk, qc--)
          }
        }
      }
      handleResponse(kk, mk) {
        202 === kk.status && "invalid" === kk.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), mk), kk.text().catch(Vm)
      }
      isFetchNetworkError(kk) {
        return kk instanceof TypeError || kk instanceof Cc || kk instanceof DOMException && "AbortError" === kk.name
      }
      compress(kk) {
        return zQ((function*() {
          const mk = [],
            Gk = new ReadableStream({
              start(mk) {
                mk.enqueue((new TextEncoder).encode(kk)), mk.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: kk,
              value: Qk
            } = yield Gk.read();
            if (kk) return new Blob(mk);
            mk.push(Qk)
          }
        }))()
      }
      extendFaroSession(kk, mk, Gk) {
        var Qk, hk;
        const ck = kk.sessionTracking;
        if (!(null === ck || void 0 === ck ? void 0 : ck.enabled)) return void mk("Session expired.");
        const {
          fetchUserSession: xk,
          storeUserSession: Hk
        } = Wm(ck), Jk = null === (Qk = this.metas.value.session) || void 0 === Qk ? void 0 : Qk.id, dk = null === (hk = xk()) || void 0 === hk ? void 0 : hk.sessionId;
        Gk && Gk === Jk && Gk === dk ? (um({
          fetchUserSession: xk,
          storeUserSession: Hk
        })({
          forceSessionExtend: !0
        }), mk("Session expired; created new session.")) : mk("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Rc = () => {
      const kk = window.k6;
      return {
        k6: jm({
          isK6Browser: !0
        }, (null === kk || void 0 === kk ? void 0 : kk.testRunId) && {
          testRunId: null === kk || void 0 === kk ? void 0 : kk.testRunId
        })
      }
    };
    let Pc, Lc;

    function ic() {
      let {
        generatePageId: kk,
        initialPageMeta: mk
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Gk = location.href;
        return vk(kk) && Pc !== Gk && (Pc = Gk, Lc = kk(location)), {
          page: jm(jm({
            url: Gk
          }, Lc ? {
            id: Lc
          } : {}), mk)
        }
      }
    }

    function Ic() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mG,
        mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Gk = Am;
      return mk > 0 && (Gk.error = mk >= 1 ? function() {
        for (var mk = arguments.length, Qk = new Array(mk), hk = 0; hk < mk; hk++) Qk[hk] = arguments[hk];
        kk.error(`${Gk.prefix}\n`, ...Qk)
      } : Vm, Gk.warn = mk >= 2 ? function() {
        for (var mk = arguments.length, Qk = new Array(mk), hk = 0; hk < mk; hk++) Qk[hk] = arguments[hk];
        kk.warn(`${Gk.prefix}\n`, ...Qk)
      } : Vm, Gk.info = mk >= 3 ? function() {
        for (var mk = arguments.length, Qk = new Array(mk), hk = 0; hk < mk; hk++) Qk[hk] = arguments[hk];
        kk.info(`${Gk.prefix}\n`, ...Qk)
      } : Vm, Gk.debug = mk >= 4 ? function() {
        for (var mk = arguments.length, Qk = new Array(mk), hk = 0; hk < mk; hk++) Qk[hk] = arguments[hk];
        kk.debug(`${Gk.prefix}\n`, ...Qk)
      } : Vm), Gk
    }
    const Tc = "faro",
      vc = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Sc = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function uc(kk) {
      var mk, Gk, hk, ck, xk, Hk;
      const Jk = [],
        Zk = Ic(kk.unpatchedConsole, kk.internalLoggerLevel);
      kk.transports ? ((kk.url || kk.apiKey) && Zk.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Jk.push(...kk.transports)) : kk.url ? Jk.push(new oc({
        url: kk.url,
        apiKey: kk.apiKey,
        requestCompression: kk.requestCompression
      })) : Zk.error('either "url" or "transports" must be defined');
      const {
        dedupe: jk = !0,
        eventDomain: Mk = Qk,
        globalObjectKey: nk = Tc,
        instrumentations: ek = Nh(),
        internalLoggerLevel: Xk = ym,
        isolate: Uk = !1,
        logArgsSerializer: gk = DG,
        metas: lk = ac(kk),
        paused: pk = !1,
        preventGlobalExposure: qk = !1,
        unpatchedConsole: Ck = mG,
        url: Rk,
        experimental: Pk
      } = kk, Lk = nc(kk, Sc), ik = null !== (mk = null === Pk || void 0 === Pk ? void 0 : Pk.trackNavigation) && void 0 !== mk && mk, Ik = {
        dataAttributeName: sQ(null !== (Gk = null === (hk = kk.userActionsInstrumentation) || void 0 === hk ? void 0 : hk.dataAttributeName) && void 0 !== Gk ? Gk : FQ),
        excludeItem: null === (ck = kk.userActionsInstrumentation) || void 0 === ck ? void 0 : ck.excludeItem,
        initialActivityTimeout: kh(null === (xk = kk.userActionsInstrumentation) || void 0 === xk ? void 0 : xk.initialActivityTimeout, 100, (kk => Zk.warn(kk)))
      };
      return jm(jm({}, Lk), {}, {
        batching: jm(jm({}, vc), kk.batching),
        dedupe: jk,
        globalObjectKey: nk,
        instrumentations: Dc(ek, kk),
        internalLoggerLevel: Xk,
        isolate: Uk,
        logArgsSerializer: gk,
        metas: lk,
        parseStacktrace: gG,
        paused: pk,
        preventGlobalExposure: qk,
        transports: Jk,
        unpatchedConsole: Ck,
        eventDomain: Mk,
        ignoreUrls: [...null !== (Hk = kk.ignoreUrls) && void 0 !== Hk ? Hk : [], ...Rk ? [Rk] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: jm(jm(jm({}, dk), kk.sessionTracking), wc({
          trackGeolocation: kk.trackGeolocation,
          sessionTracking: kk.sessionTracking
        })),
        userActionsInstrumentation: Ik,
        experimental: {
          trackNavigation: ik
        }
      })
    }

    function Dc(kk, mk) {
      let {
        experimental: Gk
      } = mk;
      var Qk;
      const hk = null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.trackNavigation) && void 0 !== Qk && Qk;
      return kk.filter((kk => !("@grafana/faro-web-sdk:instrumentation-navigation" === kk.name && !hk)))
    }

    function ac(kk) {
      var mk, Gk, Qk;
      const {
        page: hk,
        generatePageId: ck
      } = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.pageTracking) && void 0 !== mk ? mk : {}, xk = [yh, Fh, ic({
        generatePageId: ck,
        initialPageMeta: hk
      }), ...null !== (Gk = kk.metas) && void 0 !== Gk ? Gk : [], rh];
      return Tk(null === (Qk = window) || void 0 === Qk ? void 0 : Qk.k6) ? [...xk, Rc] : xk
    }

    function wc(kk) {
      let {
        trackGeolocation: mk,
        sessionTracking: Gk
      } = kk;
      var Qk;
      const hk = {};
      return ik(mk) && (hk.geoLocationTrackingEnabled = mk), Ak(hk) ? {} : {
        session: jm(jm({}, null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.session) && void 0 !== Qk ? Qk : {}), {}, {
          overrides: hk
        })
      }
    }
    const Ec = new WeakSet;

    function Yc(kk) {
      return Ec.add(kk), kk
    }

    function Oc(kk, mk) {
      if (kk.capture) return Yc(kk.capture(mk));
      const Gk = Yc(kk.value);
      return null === mk || void 0 === mk || mk(), Gk
    }

    function Kc(kk) {
      const mk = `__faroBundleId_${kk}`,
        Gk = null === Zk || void 0 === Zk ? void 0 : Zk[mk];
      if ("string" === typeof Gk && "" !== Gk) return Gk;
      const Qk = "undefined" !== typeof window ? window[mk] : void 0;
      return "string" === typeof Qk && "" !== Qk ? Qk : void 0
    }

    function bc(kk) {
      var mk, Gk;
      const Qk = kk.config.app.name,
        hk = Qk ? function(kk) {
          return null === Zk || void 0 === Zk ? void 0 : Zk[`__faroGitHash_${kk}`]
        }(Qk) : void 0,
        ck = {
          sdk: {
            version: hG,
            name: "faro"
          },
          app: kG({
            bundleId: Qk && Kc(Qk)
          }, void 0 !== hk ? {
            gitHash: hk
          } : {})
        },
        xk = null === (mk = kk.config.sessionTracking) || void 0 === mk ? void 0 : mk.session;
      xk && kk.api.setSession(xk), kk.config.app && (ck.app = kG(kG({}, kk.config.app), ck.app)), kk.config.user && (ck.user = kk.config.user), kk.config.view && (ck.view = kk.config.view), kk.metas.add(ck, ...null !== (Gk = kk.config.metas) && void 0 !== Gk ? Gk : [])
    }
    var tc = class {
      constructor(kk, mk) {
        var Gk, Qk;
        this.signalBuffer = [], this.itemLimit = null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.itemLimit) && void 0 !== Gk ? Gk : 50, this.sendTimeout = null !== (Qk = null === mk || void 0 === mk ? void 0 : mk.sendTimeout) && void 0 !== Qk ? Qk : 250, this.paused = (null === mk || void 0 === mk ? void 0 : mk.paused) || !1, this.sendFn = kk, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(kk) {
        this.paused || (this.signalBuffer.push(kk), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(kk) {
        const mk = new Map;
        return kk.forEach((kk => {
          const Gk = JSON.stringify(kk.meta);
          let Qk = mk.get(Gk);
          Qk = void 0 === Qk ? [kk] : [...Qk, kk], mk.set(Gk, Qk)
        })), Array.from(mk.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const kk = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(kk).forEach(this.sendFn)
        } catch (mk) {
          throw this.signalBuffer = [...kk, ...this.signalBuffer], this.trimBufferToLimit(), mk
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Bc(kk, mk, Gk, Qk) {
      var hk;
      mk.debug("Initializing transports");
      const ck = [];
      let xk = [];
      const Hk = kk => {
        let mk = kk;
        for (const Qk of xk) {
          const kk = mk.map(Qk).filter(Boolean);
          if (0 === kk.length) return [];
          mk = Nc(kk, Gk)
        }
        return mk
      };
      let Jk;
      (null === (hk = Gk.batching) || void 0 === hk ? void 0 : hk.enabled) && (Jk = new tc((kk => {
        const Gk = Hk(kk);
        if (0 !== Gk.length)
          for (const Qk of ck) mk.debug(`Transporting item using ${Qk.name}\n`, Gk), Qk.isBatched() && Qk.send(Gk)
      }), {
        sendTimeout: Gk.batching.sendTimeout,
        itemLimit: Gk.batching.itemLimit,
        paused: Gk.paused
      }));
      return {
        add: function() {
          mk.debug("Adding transports");
          for (var hk = arguments.length, xk = new Array(hk), Hk = 0; Hk < hk; Hk++) xk[Hk] = arguments[Hk];
          xk.forEach((hk => {
            mk.debug(`Adding "${hk.name}" transport`), ck.some((kk => kk === hk)) ? mk.warn(`Transport ${hk.name} is already added`) : (hk.unpatchedConsole = kk, hk.internalLogger = mk, hk.config = Gk, hk.metas = Qk, ck.push(hk))
          }))
        },
        addBeforeSendHooks: function() {
          mk.debug("Adding beforeSendHooks\n", xk);
          for (var kk = arguments.length, Gk = new Array(kk), Qk = 0; Qk < kk; Qk++) Gk[Qk] = arguments[Qk];
          Gk.forEach((kk => {
            kk && xk.push(kk)
          }))
        },
        getBeforeSendHooks: () => [...xk],
        execute: kk => {
          var hk;
          if (!Gk.paused && Bm(Qk).shouldCapture()) {
            if (jk = kk.meta, !Ec.has(jk)) {
              var xk, dk, Zk;
              const mk = null === (xk = Qk.value.session) || void 0 === xk ? void 0 : xk.id,
                hk = Oc(Qk);
              if (Gk.paused) return;
              const ck = kG({}, kk.meta);
              (null === (dk = ck.session) || void 0 === dk ? void 0 : dk.id) === mk && (null === (Zk = hk.session) || void 0 === Zk ? void 0 : Zk.id) !== mk && (void 0 === hk.session ? delete ck.session : ck.session = hk.session), kk = kG(kG({}, kk), {}, {
                meta: Yc(ck)
              })
            }
            var jk;
            (null === (hk = Gk.batching) || void 0 === hk ? void 0 : hk.enabled) && (null === Jk || void 0 === Jk || Jk.addItem(kk)), (kk => {
              var Qk;
              if ((null === (Qk = Gk.batching) || void 0 === Qk ? void 0 : Qk.enabled) && ck.every((kk => kk.isBatched()))) return;
              const [hk] = Hk([kk]);
              if (void 0 !== hk)
                for (const Hk of ck) {
                  var xk;
                  mk.debug(`Transporting item using ${Hk.name}\n`, hk), Hk.isBatched() ? (null === (xk = Gk.batching) || void 0 === xk ? void 0 : xk.enabled) || Hk.send([hk]) : Hk.send(hk)
                }
            })(kk)
          }
        },
        isPaused: () => Gk.paused,
        pause: () => {
          mk.debug("Pausing transports"), null === Jk || void 0 === Jk || Jk.pause(), Gk.paused = !0
        },
        remove: function() {
          mk.debug("Removing transports");
          for (var kk = arguments.length, Gk = new Array(kk), Qk = 0; Qk < kk; Qk++) Gk[Qk] = arguments[Qk];
          Gk.forEach((kk => {
            mk.debug(`Removing "${kk.name}" transport`);
            const Gk = ck.indexOf(kk); - 1 !== Gk ? ck.splice(Gk, 1) : mk.warn(`Transport "${kk.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var kk = arguments.length, Gk = new Array(kk), Qk = 0; Qk < kk; Qk++) Gk[Qk] = arguments[Qk];
          mk.debug("Removing beforeSendHooks"), xk = xk.filter((kk => !Gk.includes(kk)))
        },
        get transports() {
          return [...ck]
        },
        unpause: () => {
          mk.debug("Unpausing transports"), null === Jk || void 0 === Jk || Jk.start(), Gk.paused = !1
        }
      }
    }

    function Nc(kk, mk) {
      if (mk.preserveOriginalError)
        for (const Gk of kk) "exception" === Gk.type && delete Gk.payload.originalError;
      return kk
    }
    let Wc = mG;

    function Vc(kk) {
      var mk;
      return Wc = null !== (mk = kk.unpatchedConsole) && void 0 !== mk ? mk : Wc, Wc
    }
    let zc, Ac = Am;

    function yc(kk, mk) {
      return Ac = Ic(kk, mk.internalLoggerLevel), Ac
    }

    function Fc(kk) {
      let {
        internalLogger: mk,
        config: Gk,
        metas: Qk,
        transports: hk,
        tracesApi: ck,
        userActionsApi: xk
      } = kk;
      var Hk;
      mk.debug("Initializing exceptions API");
      let Jk = null;
      zc = null !== (Hk = Gk.parseStacktrace) && void 0 !== Hk ? Hk : zc;
      const dk = kk => {
          mk.debug("Changing stacktrace parser"), zc = null !== kk && void 0 !== kk ? kk : zc
        },
        {
          ignoreErrors: Zk = [],
          preserveOriginalError: jk
        } = Gk;
      return dk(Gk.parseStacktrace), {
        changeStacktraceParser: dk,
        getStacktraceParser: () => zc,
        pushError: function(kk) {
          let {
            skipDedupe: Hk,
            stackFrames: dk,
            type: Mk,
            context: nk,
            spanContext: ek,
            timestampOverwriteMs: Xk,
            originalError: Uk,
            fingerprint: gk,
            fatal: lk
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(kk, mk) {
              const {
                message: Gk,
                name: Qk,
                stack: hk
              } = mk;
              return ck = kk, xk = Gk + " " + Qk + " " + hk, ck.some((kk => Rk(kk) ? xk.includes(kk) : !!xk.match(kk)));
              var ck, xk
            }(Zk, null !== Uk && void 0 !== Uk ? Uk : kk)) try {
            var pk, qk;
            if (!Bm(Qk).shouldCapture()) return;
            const Zk = Om(kG(kG({}, function(kk) {
                let mk = kk.cause;
                Ok(mk) ? mk = kk.cause.toString() : null !== mk && (Tk(kk.cause) || Sk(kk.cause)) ? mk = Ym(kk.cause) : null != mk && (mk = kk.cause.toString());
                return null == mk ? {} : {
                  cause: mk
                }
              }(null !== Uk && void 0 !== Uk ? Uk : kk)), null !== nk && void 0 !== nk ? nk : {})),
              Rk = kG(kG(kG(kG({
                type: Mk || kk.name || "Error",
                value: kk.message,
                timestamp: Xk ? Um(Xk) : Xm(),
                trace: ek ? {
                  trace_id: ek.traceId,
                  span_id: ek.spanId
                } : ck.getTraceContext()
              }, Ak(Zk) ? {} : {
                context: Zk
              }), jk ? {
                originalError: Uk
              } : {}), gk ? {
                fingerprint: gk
              } : {}), void 0 !== lk ? {
                fatal: lk
              } : {});
            dk = null !== (pk = dk) && void 0 !== pk ? pk : kk.stack ? null === zc || void 0 === zc ? void 0 : zc(kk).frames : void 0, (null === dk || void 0 === dk ? void 0 : dk.length) && (Rk.stacktrace = {
              frames: dk
            });
            const Pk = {
              type: Rk.type,
              value: Rk.value,
              stacktrace: Rk.stacktrace,
              context: Rk.context,
              fingerprint: Rk.fingerprint,
              fatal: null !== (qk = Rk.fatal) && void 0 !== qk && qk
            };
            if (!Hk && Gk.dedupe && !Ck(Jk) && pm(Pk, Jk)) return void mk.debug("Skipping error push because it is the same as the last one\n", Rk);
            const Lk = Jk,
              ik = Oc(Qk);
            if (Jk !== Lk && !Hk && Gk.dedupe && pm(Pk, Jk)) return;
            Jk = Pk;
            const Ik = {
              meta: ik,
              payload: Rk,
              type: "exception"
            };
            mk.debug("Pushing exception\n", Ik), Ph(xk.getActiveUserAction(), Ik) || hk.execute(Ik)
          } catch (Pk) {
            mk.error("Error pushing event", Pk)
          }
        }
      }
    }

    function fc(kk, mk, Gk, Qk, hk) {
      mk.debug("Initializing API");
      let ck = null;
      const xk = function(kk) {
          let {
            transports: mk,
            internalLogger: Gk,
            config: Qk,
            pushEvent: hk
          } = kk;
          var ck;
          const xk = null === (ck = Qk.userActionsInstrumentation) || void 0 === ck ? void 0 : ck.excludeItem;
          let Hk;
          const Jk = () => Hk;
          return {
            startUserAction: (kk, Qk, ck) => {
              if (void 0 === Jk()) {
                const Gk = new oh({
                  name: kk,
                  transports: mk,
                  attributes: Qk,
                  trigger: (null === ck || void 0 === ck ? void 0 : ck.triggerName) || "faroApiCall",
                  importance: (null === ck || void 0 === ck ? void 0 : ck.importance) || qh.Normal,
                  trackUserActionsExcludeItem: xk,
                  pushEvent: hk
                });
                return Gk.filter((kk => [3, 2].includes(kk))).first().subscribe((() => {
                  Hk = void 0
                })), Rh.notify({
                  type: ph,
                  userAction: Gk,
                  initialActivityTimeout: null === ck || void 0 === ck ? void 0 : ck.initialActivityTimeout
                }), Hk = Gk, Hk
              }
              Gk.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Jk
          }
        }({
          transports: hk,
          config: Gk,
          internalLogger: mk,
          pushEvent: (kk, Gk, Qk, hk) => {
            ck ? ck(kk, Gk, Qk, hk) : mk.warn("pushEventImpl is not initialized. Event dropped:", {
              name: kk,
              attributes: Gk,
              domain: Qk,
              options: hk
            })
          }
        }),
        Hk = function(kk, mk, Gk, Qk, hk) {
          let ck;
          return mk.debug("Initializing traces API"), {
            getOTEL: () => ck,
            getTraceContext: () => {
              const kk = null === ck || void 0 === ck ? void 0 : ck.trace.getSpanContext(ck.context.active());
              return kk ? {
                trace_id: kk.traceId,
                span_id: kk.spanId
              } : void 0
            },
            initOTEL: (kk, Gk) => {
              mk.debug("Initializing OpenTelemetry"), ck = {
                trace: kk,
                context: Gk
              }
            },
            isOTELInitialized: () => !!ck,
            pushTraces: kk => {
              try {
                if (!Bm(Qk).shouldCapture()) return;
                const Gk = {
                  type: "trace",
                  payload: kk,
                  meta: Oc(Qk)
                };
                mk.debug("Pushing trace\n", Gk), hk.execute(Gk)
              } catch (Gk) {
                mk.error("Error pushing trace\n", Gk)
              }
            }
          }
        }(0, mk, 0, Qk, hk),
        Jk = {
          unpatchedConsole: kk,
          internalLogger: mk,
          userActionsApi: xk,
          config: Gk,
          metas: Qk,
          transports: hk,
          tracesApi: Hk
        },
        dk = function(kk) {
          let {
            internalLogger: mk,
            config: Gk,
            metas: Qk,
            transports: hk,
            tracesApi: ck,
            userActionsApi: xk
          } = kk, Hk = null;
          return {
            pushEvent: function(kk, Jk, dk) {
              let {
                skipDedupe: Zk,
                spanContext: jk,
                timestampOverwriteMs: Mk,
                customPayloadTransformer: nk = kk => kk
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Bm(Qk).shouldCapture()) return;
                const ek = Om(Jk),
                  Xk = nk({
                    name: kk,
                    domain: null !== dk && void 0 !== dk ? dk : Gk.eventDomain,
                    attributes: Ak(ek) ? void 0 : ek,
                    timestamp: Mk ? Um(Mk) : Xm(),
                    trace: jk ? {
                      trace_id: jk.traceId,
                      span_id: jk.spanId
                    } : ck.getTraceContext()
                  }),
                  Uk = {
                    name: Xk.name,
                    attributes: Xk.attributes,
                    domain: Xk.domain
                  };
                if (!Zk && Gk.dedupe && !Ck(Hk) && pm(Uk, Hk)) return void mk.debug("Skipping event push because it is the same as the last one\n", Xk);
                const gk = Hk,
                  lk = Oc(Qk);
                if (Hk !== gk && !Zk && Gk.dedupe && pm(Uk, Hk)) return;
                Hk = Uk;
                const pk = {
                  meta: lk,
                  payload: Xk,
                  type: "event"
                };
                mk.debug("Pushing event\n", pk), Ph(xk.getActiveUserAction(), pk) || hk.execute(pk)
              } catch (ek) {
                mk.error("Error pushing event", ek)
              }
            }
          }
        }(Jk);
      return ck = dk.pushEvent, kG(kG(kG(kG(kG(kG(kG({}, Hk), Fc(Jk)), function(kk) {
        let mk, Gk, Qk, hk, {
          internalLogger: ck,
          metas: xk
        } = kk;
        ck.debug("Initializing meta API");
        const Hk = kk => {
            Gk && xk.remove(Gk), Gk = {
              user: kk
            }, xk.add(Gk)
          },
          Jk = (kk, Gk) => {
            var Qk;
            const hk = null === Gk || void 0 === Gk ? void 0 : Gk.overrides,
              ck = hk ? {
                overrides: kG(kG({}, null === mk || void 0 === mk || null === (Qk = mk.session) || void 0 === Qk ? void 0 : Qk.overrides), hk)
              } : {};
            mk && xk.remove(mk), mk = {
              session: kG(kG({}, Ak(kk) ? void 0 : kk), ck)
            }, xk.add(mk)
          },
          dk = (kk, mk) => {
            Bm(xk).notifySessionUpdate({
              type: "replace",
              session: kk,
              overrides: null === mk || void 0 === mk ? void 0 : mk.overrides
            }), Jk(kk, mk)
          },
          Zk = () => xk.value.session,
          jk = () => xk.value.page;
        return {
          setUser: Hk,
          resetUser: Hk,
          setSession: dk,
          resetSession: dk,
          getSession: Zk,
          setView: (kk, mk) => {
            var Gk;
            if ((null === mk || void 0 === mk ? void 0 : mk.overrides) && (Bm(xk).notifySessionUpdate({
                type: "overrides",
                overrides: mk.overrides
              }), Jk(Zk(), {
                overrides: mk.overrides
              })), (null === Qk || void 0 === Qk || null === (Gk = Qk.view) || void 0 === Gk ? void 0 : Gk.name) === (null === kk || void 0 === kk ? void 0 : kk.name)) return;
            const hk = Qk;
            Qk = {
              view: kk
            }, xk.add(Qk), hk && xk.remove(hk)
          },
          getView: () => xk.value.view,
          setPage: kk => {
            var mk;
            const Gk = Rk(kk) ? kG(kG({}, null !== (mk = null === hk || void 0 === hk ? void 0 : hk.page) && void 0 !== mk ? mk : jk()), {}, {
              id: kk
            }) : kk;
            hk && xk.remove(hk), hk = {
              page: Gk
            }, xk.add(hk)
          },
          getPage: jk
        }
      }(Jk)), function(kk) {
        let {
          internalLogger: mk,
          config: Gk,
          metas: Qk,
          transports: hk,
          tracesApi: ck,
          userActionsApi: xk
        } = kk;
        var Hk;
        mk.debug("Initializing logs API");
        let Jk = null;
        const dk = null !== (Hk = Gk.logArgsSerializer) && void 0 !== Hk ? Hk : DG;
        return {
          pushLog: function(kk) {
            let {
              context: Hk,
              level: Zk,
              skipDedupe: jk,
              spanContext: Mk,
              timestampOverwriteMs: nk
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Bm(Qk).shouldCapture()) return;
              const ek = Om(Hk),
                Xk = {
                  message: dk(kk),
                  level: null !== Zk && void 0 !== Zk ? Zk : "log",
                  context: Ak(ek) ? void 0 : ek,
                  timestamp: nk ? Um(nk) : Xm(),
                  trace: Mk ? {
                    trace_id: Mk.traceId,
                    span_id: Mk.spanId
                  } : ck.getTraceContext()
                },
                Uk = {
                  message: Xk.message,
                  level: Xk.level,
                  context: Xk.context
                };
              if (!jk && Gk.dedupe && !Ck(Jk) && pm(Uk, Jk)) return void mk.debug("Skipping log push because it is the same as the last one\n", Xk);
              const gk = Jk,
                lk = Oc(Qk);
              if (Jk !== gk && !jk && Gk.dedupe && pm(Uk, Jk)) return;
              Jk = Uk;
              const pk = {
                type: "log",
                payload: Xk,
                meta: lk
              };
              mk.debug("Pushing log\n", pk), Ph(xk.getActiveUserAction(), pk) || hk.execute(pk)
            } catch (ek) {
              mk.error("Error pushing log\n", ek)
            }
          }
        }
      }(Jk)), function(kk) {
        let {
          internalLogger: mk,
          config: Gk,
          metas: Qk,
          transports: hk,
          tracesApi: ck,
          userActionsApi: xk
        } = kk;
        mk.debug("Initializing measurements API");
        let Hk = null;
        return {
          pushMeasurement: function(kk) {
            let {
              skipDedupe: Jk,
              context: dk,
              spanContext: Zk,
              timestampOverwriteMs: jk
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Bm(Qk).shouldCapture()) return;
              const Mk = Om(dk),
                nk = kG(kG({}, kk), {}, {
                  trace: Zk ? {
                    trace_id: Zk.traceId,
                    span_id: Zk.spanId
                  } : ck.getTraceContext(),
                  timestamp: jk ? Um(jk) : Xm(),
                  context: Ak(Mk) ? void 0 : Mk
                }),
                ek = {
                  type: nk.type,
                  values: nk.values,
                  context: nk.context
                };
              if (!Jk && Gk.dedupe && !Ck(Hk) && pm(ek, Hk)) return void mk.debug("Skipping measurement push because it is the same as the last one\n", nk);
              const Xk = Hk,
                Uk = Oc(Qk);
              if (Hk !== Xk && !Jk && Gk.dedupe && pm(ek, Hk)) return;
              Hk = ek;
              const gk = {
                type: "measurement",
                payload: nk,
                meta: Uk
              };
              mk.debug("Pushing measurement\n", gk), Ph(xk.getActiveUserAction(), gk) || hk.execute(gk)
            } catch (Mk) {
              mk.error("Error pushing measurement\n", Mk)
            }
          }
        }
      }(Jk)), dk), xk)
    }

    function rc(kk) {
      const mk = Vc(kk),
        Gk = yc(mk, kk);
      if (ek() && !kk.isolate) return void Gk.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Gk.debug("Initializing");
      const Qk = function(kk, mk) {
          let Gk, Qk = [],
            hk = [],
            ck = [],
            xk = 0,
            Hk = 0;
          const Jk = () => Qk.reduce(((kk, mk) => Object.assign(kk, vk(mk) ? mk() : mk)), {}),
            dk = () => {
              if (hk.length) {
                const kk = Jk();
                hk.forEach((mk => mk(kk)))
              }
            };
          return {
            add: function() {
              for (var kk = arguments.length, Gk = new Array(kk), hk = 0; hk < kk; hk++) Gk[hk] = arguments[hk];
              mk.debug("Adding metas\n", Gk), Qk.push(...Gk), dk()
            },
            remove: function() {
              for (var kk = arguments.length, Gk = new Array(kk), hk = 0; hk < kk; hk++) Gk[hk] = arguments[hk];
              mk.debug("Removing metas\n", Gk), Qk = Qk.filter((kk => !Gk.includes(kk))), dk()
            },
            addListener: kk => {
              mk.debug("Adding metas listener\n", kk), hk.push(kk)
            },
            removeListener: kk => {
              mk.debug("Removing metas listener\n", kk), hk = hk.filter((mk => mk !== kk))
            },
            capture: kk => {
              var mk;
              const Qk = void 0 !== Gk,
                hk = null !== (mk = Gk) && void 0 !== mk ? mk : ck;
              Qk || (Gk = hk, xk = 0, Hk = hk.length);
              try {
                for (; xk < Hk;) {
                  const kk = hk[xk++];
                  null === kk || void 0 === kk || kk()
                }
                const mk = Yc(Jk());
                return null === kk || void 0 === kk || kk(), mk
              } finally {
                Qk || (Gk = void 0)
              }
            },
            addCaptureListener: kk => {
              ck.push(kk)
            },
            removeCaptureListener: kk => {
              ck = ck.filter((mk => mk !== kk))
            },
            get value() {
              return Jk()
            }
          }
        }(0, Gk),
        hk = Bc(mk, Gk, kk, Qk),
        ck = fc(mk, Gk, kk, Qk, hk),
        xk = function(kk, mk, Gk, Qk, hk, ck) {
          mk.debug("Initializing instrumentations");
          const xk = [];
          return {
            add: function() {
              mk.debug("Adding instrumentations");
              for (var Hk = arguments.length, Jk = new Array(Hk), dk = 0; dk < Hk; dk++) Jk[dk] = arguments[dk];
              Jk.forEach((Hk => {
                mk.debug(`Adding "${Hk.name}" instrumentation`), xk.some((kk => kk.name === Hk.name)) ? mk.warn(`Instrumentation ${Hk.name} is already added`) : (Hk.unpatchedConsole = kk, Hk.internalLogger = mk, Hk.config = Gk, Hk.metas = Qk, Hk.transports = hk, Hk.api = ck, xk.push(Hk), Hk.initialize())
              }))
            },
            get instrumentations() {
              return [...xk]
            },
            remove: function() {
              mk.debug("Removing instrumentations");
              for (var kk = arguments.length, Gk = new Array(kk), Qk = 0; Qk < kk; Qk++) Gk[Qk] = arguments[Qk];
              Gk.forEach((kk => {
                var Gk, Qk;
                mk.debug(`Removing "${kk.name}" instrumentation`);
                const hk = xk.reduce(((mk, Gk, Qk) => null === mk && Gk.name === kk.name ? Qk : null), null);
                null !== hk ? (null === (Gk = (Qk = xk[hk]).destroy) || void 0 === Gk || Gk.call(Qk), xk.splice(hk, 1)) : mk.warn(`Instrumentation "${kk.name}" is not added`)
              }))
            }
          }
        }(mk, Gk, kk, Qk, hk, ck),
        Hk = Uk(mk, Gk, kk, Qk, hk, ck, xk);
      return bc(Hk),
        function(kk) {
          kk.transports.add(...kk.config.transports), kk.transports.addBeforeSendHooks(kk.config.beforeSend)
        }(Hk),
        function(kk) {
          kk.instrumentations.add(...kk.config.instrumentations)
        }(Hk), Hk
    }

    function sc(kk) {
      const mk = uc(kk);
      if (mk) return rc(mk)
    }
  },
  10454: function(kk, mk, Gk) {
    var Qk;
    ! function(hk, ck) {
      var xk = "function",
        Hk = "undefined",
        Jk = "object",
        dk = "string",
        Zk = "major",
        jk = "model",
        Mk = "name",
        nk = "type",
        ek = "vendor",
        Xk = "version",
        Uk = "architecture",
        gk = "console",
        lk = "mobile",
        pk = "tablet",
        qk = "smarttv",
        Ck = "wearable",
        Rk = "embedded",
        Pk = "Amazon",
        Lk = "Apple",
        ik = "ASUS",
        Ik = "BlackBerry",
        Tk = "Browser",
        vk = "Chrome",
        Sk = "Firefox",
        uk = "Google",
        Dk = "Honor",
        ak = "Huawei",
        wk = "LG",
        Ek = "Microsoft",
        Yk = "Motorola",
        Ok = "Nvidia",
        Kk = "OnePlus",
        bk = "Opera",
        tk = "OPPO",
        Bk = "Samsung",
        Nk = "Sharp",
        Wk = "Sony",
        Vk = "Xiaomi",
        zk = "Zebra",
        Ak = "Facebook",
        yk = "Chromium OS",
        Fk = "Mac OS",
        fk = " Browser",
        rk = function(kk) {
          for (var mk = {}, Gk = 0; Gk < kk.length; Gk++) mk[kk[Gk].toUpperCase()] = kk[Gk];
          return mk
        },
        sk = function(kk, mk) {
          return typeof kk === dk && -1 !== km(mk).indexOf(km(kk))
        },
        km = function(kk) {
          return kk.toLowerCase()
        },
        mm = function(kk, mk) {
          if (typeof kk === dk) return kk = kk.replace(/^\s\s*/, ""), typeof mk === Hk ? kk : kk.substring(0, 500)
        },
        Gm = function(kk, mk) {
          for (var Gk, Qk, hk, Hk, dk, Zk, jk = 0; jk < mk.length && !dk;) {
            var Mk = mk[jk],
              nk = mk[jk + 1];
            for (Gk = Qk = 0; Gk < Mk.length && !dk && Mk[Gk];)
              if (dk = Mk[Gk++].exec(kk))
                for (hk = 0; hk < nk.length; hk++) Zk = dk[++Qk], typeof(Hk = nk[hk]) === Jk && Hk.length > 0 ? 2 === Hk.length ? typeof Hk[1] == xk ? this[Hk[0]] = Hk[1].call(this, Zk) : this[Hk[0]] = Hk[1] : 3 === Hk.length ? typeof Hk[1] !== xk || Hk[1].exec && Hk[1].test ? this[Hk[0]] = Zk ? Zk.replace(Hk[1], Hk[2]) : ck : this[Hk[0]] = Zk ? Hk[1].call(this, Zk, Hk[2]) : ck : 4 === Hk.length && (this[Hk[0]] = Zk ? Hk[3].call(this, Zk.replace(Hk[1], Hk[2])) : ck) : this[Hk] = Zk || ck;
            jk += 2
          }
        },
        Qm = function(kk, mk) {
          for (var Gk in mk)
            if (typeof mk[Gk] === Jk && mk[Gk].length > 0) {
              for (var Qk = 0; Qk < mk[Gk].length; Qk++)
                if (sk(mk[Gk][Qk], kk)) return "?" === Gk ? ck : Gk
            } else if (sk(mk[Gk], kk)) return "?" === Gk ? ck : Gk;
          return mk.hasOwnProperty("*") ? mk["*"] : kk
        },
        hm = {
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
        cm = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Xk, [Mk, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Xk, [Mk, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Mk, Xk],
            [/opios[\/ ]+([\w\.]+)/i],
            [Xk, [Mk, bk + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Xk, [Mk, bk + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Xk, [Mk, bk]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Xk, [Mk, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Xk, [Mk, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Mk, Xk],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Xk, [Mk, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Xk, [Mk, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Xk, [Mk, "UC" + Tk]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Xk, [Mk, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Xk, [Mk, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Xk, [Mk, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Xk, [Mk, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Xk, [Mk, "Smart Lenovo " + Tk]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Mk, /(.+)/, "$1 Secure " + Tk], Xk
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Xk, [Mk, Sk + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Xk, [Mk, bk + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Xk, [Mk, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Xk, [Mk, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Xk, [Mk, bk + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Xk, [Mk, "MIUI" + fk]],
            [/fxios\/([\w\.-]+)/i],
            [Xk, [Mk, Sk]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Xk, [Mk, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Mk, /(.+)/, "$1Browser"], Xk
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Mk, /(.+)/, "$1" + fk], Xk
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Xk, [Mk, Bk + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Xk, [Mk, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Mk, "Sogou Mobile"], Xk
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Mk, Xk],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Mk],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Xk, Mk],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Mk, Ak], Xk
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Mk, Xk],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Xk, [Mk, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Xk, [Mk, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Xk, [Mk, vk + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Mk, vk + " WebView"], Xk
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Xk, [Mk, "Android " + Tk]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Mk, Xk],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Xk, [Mk, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Xk, Mk],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Mk, [Xk, Qm, {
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
            [Mk, Xk],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Mk, "Netscape"], Xk
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Mk, Xk],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Xk, [Mk, Sk + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Mk, [Xk, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Mk, [Xk, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Uk, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Uk, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Uk, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Uk, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Uk, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Uk, /ower/, "", km]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Uk, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Uk, km]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [jk, [ek, Bk],
              [nk, pk]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [jk, [ek, Bk],
              [nk, lk]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [jk, [ek, Lk],
              [nk, lk]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [jk, [ek, Lk],
              [nk, pk]
            ],
            [/(macintosh);/i],
            [jk, [ek, Lk]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [jk, [ek, Nk],
              [nk, lk]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [jk, [ek, Dk],
              [nk, pk]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [jk, [ek, Dk],
              [nk, lk]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [jk, [ek, ak],
              [nk, pk]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [jk, [ek, ak],
              [nk, lk]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [jk, /_/g, " "],
              [ek, Vk],
              [nk, pk]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [jk, /_/g, " "],
              [ek, Vk],
              [nk, lk]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [jk, [ek, tk],
              [nk, lk]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [jk, [ek, Qm, {
                OnePlus: ["304", "403", "203"],
                "*": tk
              }],
              [nk, pk]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [jk, [ek, "Vivo"],
              [nk, lk]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [jk, [ek, "Realme"],
              [nk, lk]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [jk, [ek, Yk],
              [nk, lk]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [jk, [ek, Yk],
              [nk, pk]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [jk, [ek, wk],
              [nk, pk]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [jk, [ek, wk],
              [nk, lk]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [jk, [ek, "Lenovo"],
              [nk, pk]
            ],
            [/(nokia) (t[12][01])/i],
            [ek, jk, [nk, pk]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [jk, /_/g, " "],
              [nk, lk],
              [ek, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [jk, [ek, uk],
              [nk, pk]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [jk, [ek, uk],
              [nk, lk]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [jk, [ek, Wk],
              [nk, lk]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [jk, "Xperia Tablet"],
              [ek, Wk],
              [nk, pk]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [jk, [ek, Kk],
              [nk, lk]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [jk, [ek, Pk],
              [nk, pk]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [jk, /(.+)/g, "Fire Phone $1"],
              [ek, Pk],
              [nk, lk]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [jk, ek, [nk, pk]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [jk, [ek, Ik],
              [nk, lk]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [jk, [ek, ik],
              [nk, pk]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [jk, [ek, ik],
              [nk, lk]
            ],
            [/(nexus 9)/i],
            [jk, [ek, "HTC"],
              [nk, pk]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [ek, [jk, /_/g, " "],
              [nk, lk]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [jk, [ek, "TCL"],
              [nk, pk]
            ],
            [/(itel) ((\w+))/i],
            [
              [ek, km], jk, [nk, Qm, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [jk, [ek, "Acer"],
              [nk, pk]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [jk, [ek, "Meizu"],
              [nk, lk]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [jk, [ek, "Ulefone"],
              [nk, lk]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [jk, [ek, "Energizer"],
              [nk, lk]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [jk, [ek, "Cat"],
              [nk, lk]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [jk, [ek, "Smartfren"],
              [nk, lk]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [jk, [ek, "Nothing"],
              [nk, lk]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [jk, [ek, "Archos"],
              [nk, pk]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [jk, [ek, "Archos"],
              [nk, lk]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [ek, jk, [nk, pk]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [ek, jk, [nk, lk]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [ek, jk, [nk, pk]],
            [/(surface duo)/i],
            [jk, [ek, Ek],
              [nk, pk]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [jk, [ek, "Fairphone"],
              [nk, lk]
            ],
            [/(u304aa)/i],
            [jk, [ek, "AT&T"],
              [nk, lk]
            ],
            [/\bsie-(\w*)/i],
            [jk, [ek, "Siemens"],
              [nk, lk]
            ],
            [/\b(rct\w+) b/i],
            [jk, [ek, "RCA"],
              [nk, pk]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [jk, [ek, "Dell"],
              [nk, pk]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [jk, [ek, "Verizon"],
              [nk, pk]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [jk, [ek, "Barnes & Noble"],
              [nk, pk]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [jk, [ek, "NuVision"],
              [nk, pk]
            ],
            [/\b(k88) b/i],
            [jk, [ek, "ZTE"],
              [nk, pk]
            ],
            [/\b(nx\d{3}j) b/i],
            [jk, [ek, "ZTE"],
              [nk, lk]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [jk, [ek, "Swiss"],
              [nk, lk]
            ],
            [/\b(zur\d{3}) b/i],
            [jk, [ek, "Swiss"],
              [nk, pk]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [jk, [ek, "Zeki"],
              [nk, pk]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [ek, "Dragon Touch"], jk, [nk, pk]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [jk, [ek, "Insignia"],
              [nk, pk]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [jk, [ek, "NextBook"],
              [nk, pk]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [ek, "Voice"], jk, [nk, lk]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [ek, "LvTel"], jk, [nk, lk]
            ],
            [/\b(ph-1) /i],
            [jk, [ek, "Essential"],
              [nk, lk]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [jk, [ek, "Envizen"],
              [nk, pk]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [jk, [ek, "MachSpeed"],
              [nk, pk]
            ],
            [/\btu_(1491) b/i],
            [jk, [ek, "Rotor"],
              [nk, pk]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [jk, [ek, Ok],
              [nk, pk]
            ],
            [/(sprint) (\w+)/i],
            [ek, jk, [nk, lk]],
            [/(kin\.[onetw]{3})/i],
            [
              [jk, /\./g, " "],
              [ek, Ek],
              [nk, lk]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [jk, [ek, zk],
              [nk, pk]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [jk, [ek, zk],
              [nk, lk]
            ],
            [/smart-tv.+(samsung)/i],
            [ek, [nk, qk]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [jk, /^/, "SmartTV"],
              [ek, Bk],
              [nk, qk]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [ek, wk],
              [nk, qk]
            ],
            [/(apple) ?tv/i],
            [ek, [jk, Lk + " TV"],
              [nk, qk]
            ],
            [/crkey/i],
            [
              [jk, vk + "cast"],
              [ek, uk],
              [nk, qk]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [jk, [ek, Pk],
              [nk, qk]
            ],
            [/(shield \w+ tv)/i],
            [jk, [ek, Ok],
              [nk, qk]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [jk, [ek, Nk],
              [nk, qk]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [jk, [ek, Wk],
              [nk, qk]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [jk, [ek, Vk],
              [nk, qk]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [ek, jk, [nk, qk]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [ek, mm],
              [jk, mm],
              [nk, qk]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [jk, [nk, qk]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [nk, qk]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [ek, jk, [nk, gk]],
            [/droid.+; (shield)( bui|\))/i],
            [jk, [ek, Ok],
              [nk, gk]
            ],
            [/(playstation \w+)/i],
            [jk, [ek, Wk],
              [nk, gk]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [jk, [ek, Ek],
              [nk, gk]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [jk, [ek, Bk],
              [nk, Ck]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [ek, jk, [nk, Ck]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [jk, [ek, tk],
              [nk, Ck]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [jk, [ek, Lk],
              [nk, Ck]
            ],
            [/(opwwe\d{3})/i],
            [jk, [ek, Kk],
              [nk, Ck]
            ],
            [/(moto 360)/i],
            [jk, [ek, Yk],
              [nk, Ck]
            ],
            [/(smartwatch 3)/i],
            [jk, [ek, Wk],
              [nk, Ck]
            ],
            [/(g watch r)/i],
            [jk, [ek, wk],
              [nk, Ck]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [jk, [ek, zk],
              [nk, Ck]
            ],
            [/droid.+; (glass) \d/i],
            [jk, [ek, uk],
              [nk, Ck]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [ek, jk, [nk, Ck]],
            [/; (quest( \d| pro)?)/i],
            [jk, [ek, Ak],
              [nk, Ck]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [ek, [nk, Rk]],
            [/(aeobc)\b/i],
            [jk, [ek, Pk],
              [nk, Rk]
            ],
            [/(homepod).+mac os/i],
            [jk, [ek, Lk],
              [nk, Rk]
            ],
            [/windows iot/i],
            [
              [nk, Rk]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [jk, [nk, lk]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [jk, [nk, pk]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [nk, pk]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [nk, lk]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [jk, [ek, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Xk, [Mk, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Mk, Xk],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Xk, [Mk, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Mk, Xk],
            [/ladybird\//i],
            [
              [Mk, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Xk, Mk]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Mk, Xk],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Mk, [Xk, Qm, hm]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Xk, Qm, hm],
              [Mk, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Xk, /_/g, "."],
              [Mk, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Mk, Fk],
              [Xk, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Xk, Mk],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Mk, /(.+)/, "$1 Touch"], Xk
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Mk, Xk],
            [/\(bb(10);/i],
            [Xk, [Mk, Ik]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Xk, [Mk, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Xk, [Mk, Sk + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Xk, [Mk, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Xk, [Mk, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Xk, [Mk, vk + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Mk, yk], Xk
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Mk, Xk],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Mk, "Solaris"], Xk
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Mk, Xk]
          ]
        },
        xm = function(kk, mk) {
          if (typeof kk === Jk && (mk = kk, kk = ck), !(this instanceof xm)) return new xm(kk, mk).getResult();
          var Gk = typeof hk !== Hk && hk.navigator ? hk.navigator : ck,
            Qk = kk || (Gk && Gk.userAgent ? Gk.userAgent : ""),
            gk = Gk && Gk.userAgentData ? Gk.userAgentData : ck,
            qk = mk ? function(kk, mk) {
              var Gk = {};
              for (var Qk in kk) mk[Qk] && mk[Qk].length % 2 === 0 ? Gk[Qk] = mk[Qk].concat(kk[Qk]) : Gk[Qk] = kk[Qk];
              return Gk
            }(cm, mk) : cm,
            Ck = Gk && Gk.userAgent == Qk;
          return this.getBrowser = function() {
            var kk, mk = {};
            return mk[Mk] = ck, mk[Xk] = ck, Gm.call(mk, Qk, qk.browser), mk[Zk] = typeof(kk = mk[Xk]) === dk ? kk.replace(/[^\d\.]/g, "").split(".")[0] : ck, Ck && Gk && Gk.brave && typeof Gk.brave.isBrave == xk && (mk[Mk] = "Brave"), mk
          }, this.getCPU = function() {
            var kk = {};
            return kk[Uk] = ck, Gm.call(kk, Qk, qk.cpu), kk
          }, this.getDevice = function() {
            var kk = {};
            return kk[ek] = ck, kk[jk] = ck, kk[nk] = ck, Gm.call(kk, Qk, qk.device), Ck && !kk[nk] && gk && gk.mobile && (kk[nk] = lk), Ck && "Macintosh" == kk[jk] && Gk && typeof Gk.standalone !== Hk && Gk.maxTouchPoints && Gk.maxTouchPoints > 2 && (kk[jk] = "iPad", kk[nk] = pk), kk
          }, this.rU = function() {
            var kk = {};
            return kk[Mk] = ck, kk[Xk] = ck, Gm.call(kk, Qk, qk.engine), kk
          }, this.getOS = function() {
            var kk = {};
            return kk[Mk] = ck, kk[Xk] = ck, Gm.call(kk, Qk, qk.os), Ck && !kk[Mk] && gk && gk.platform && "Unknown" != gk.platform && (kk[Mk] = gk.platform.replace(/chrome os/i, yk).replace(/macos/i, Fk)), kk
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.rU(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Qk
          }, this.setUA = function(kk) {
            return Qk = typeof kk === dk && kk.length > 500 ? mm(kk, 500) : kk, this
          }, this.setUA(Qk), this
        };
      xm.VERSION = "1.0.41", xm.BROWSER = rk([Mk, Xk, Zk]), xm.CPU = rk([Uk]), xm.DEVICE = rk([jk, ek, nk, gk, lk, qk, pk, Ck, Rk]), xm.ENGINE = xm.OS = rk([Mk, Xk]), typeof mk !== Hk ? (kk.exports && (mk = kk.exports = xm), mk.UAParser = xm) : Gk.amdO ? (Qk = function() {
        return xm
      }.call(mk, Gk, mk, kk)) === ck || (kk.exports = Qk) : typeof hk !== Hk && (hk.UAParser = xm);
      var Hm = typeof hk !== Hk && (hk.jQuery || hk.Zepto);
      if (Hm && !Hm.ua) {
        var Jm = new xm;
        Hm.ua = Jm.getResult(), Hm.ua.get = function() {
          return Jm.getUA()
        }, Hm.ua.set = function(kk) {
          Jm.setUA(kk);
          var mk = Jm.getResult();
          for (var Gk in mk) Hm.ua[Gk] = mk[Gk]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);