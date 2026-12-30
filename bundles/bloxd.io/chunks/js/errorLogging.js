export const id = 41;
export const ids = [41];
export const modules = {
  11075: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BaseExtension: () => sx,
      BaseInstrumentation: () => Kx,
      BaseTransport: () => Ko,
      CSPInstrumentation: () => UK,
      ConsoleInstrumentation: () => jx,
      ConsoleTransport: () => So,
      EVENT_CLICK: () => Vd,
      EVENT_NAVIGATION: () => Id,
      EVENT_ROUTE_CHANGE: () => Jd,
      EVENT_SESSION_EXTEND: () => Ed,
      EVENT_SESSION_RESUME: () => yd,
      EVENT_SESSION_START: () => Pd,
      EVENT_VIEW_CHANGED: () => Nd,
      ErrorsInstrumentation: () => qx,
      FetchTransport: () => Jo,
      InternalLoggerLevel: () => Fd,
      LogLevel: () => Nx,
      MAX_SESSION_PERSISTENCE_TIME: () => Ww,
      NavigationInstrumentation: () => GK,
      Observable: () => Ix,
      PerformanceInstrumentation: () => gs,
      PersistentSessionsManager: () => ld,
      SESSION_EXPIRATION_TIME: () => ow,
      SESSION_INACTIVITY_TIME: () => vw,
      STORAGE_KEY: () => Kw,
      SessionInstrumentation: () => vx,
      TransportItemType: () => oo,
      UserActionInstrumentation: () => TK,
      UserActionState: () => VK,
      VERSION: () => ox,
      ViewInstrumentation: () => rx,
      VolatileSessionsManager: () => kd,
      WebVitalsInstrumentation: () => rs,
      allLogLevels: () => yx,
      browserMeta: () => gK,
      buildStackFrame: () => Ox,
      captureMetas: () => zo,
      createInternalLogger: () => ao,
      createPromiseBuffer: () => no,
      createSession: () => xo,
      deepEqual: () => nd,
      defaultEventDomain: () => sw,
      defaultExceptionType: () => px,
      defaultGlobalObjectKey: () => Ao,
      defaultInternalLoggerLevel: () => Xd,
      defaultLogLevel: () => Px,
      faro: () => Yw,
      genShortID: () => Md,
      getCurrentTimestamp: () => Yd,
      getDataFromSafariExtensions: () => Yx,
      getIgnoreUrls: () => Zw,
      getInternalFaroFromGlobalObject: () => bw,
      getStackFramesFromError: () => cx,
      getTransportBody: () => Wo,
      getUrlFromResource: () => Bw,
      getWebInstrumentations: () => FK,
      globalObject: () => Cw,
      initializeFaro: () => ov,
      internalGlobalObjectKey: () => Hw,
      isArray: () => Uw,
      isBoolean: () => fw,
      isDomError: () => lw,
      isDomException: () => kw,
      isElement: () => Rw,
      isElementDefined: () => Qw,
      isEmpty: () => Fw,
      isError: () => uw,
      isErrorDefined: () => qw,
      isErrorEvent: () => rw,
      isEvent: () => hw,
      isEventDefined: () => jw,
      isFunction: () => Tw,
      isInstanceOf: () => Vw,
      isInt: () => Ew,
      isInternalFaroOnGlobalObject: () => Dw,
      isMap: () => ew,
      isMapDefined: () => zw,
      isNull: () => Nw,
      isNumber: () => yw,
      isObject: () => pw,
      isPrimitive: () => Aw,
      isRegExp: () => iw,
      isString: () => Pw,
      isSymbol: () => Jw,
      isSyntheticEvent: () => Gw,
      isThenable: () => aw,
      isToString: () => nw,
      isTypeof: () => Mw,
      isUndefined: () => Iw,
      makeCoreConfig: () => qo,
      noop: () => Gd,
      osMeta: () => wo,
      parseStacktrace: () => Mx,
      sdkMeta: () => so,
      setInternalFaroOnGlobalObject: () => mw,
      transportItemTypeToBodyKey: () => vo,
      unknownString: () => ux,
      userActionDataAttribute: () => wK,
      userActionTimeoutDataAttribute: () => dK
    });
    const sw = "browser",
      Kw = "com.grafana.faro.session",
      ow = 144e5,
      vw = 9e5,
      Ow = 1e3,
      Ww = vw,
      Sw = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Ww
      };
    const Cw = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof xw.g ? xw.g : "undefined" !== typeof self ? self : void 0;
    const Hw = "_faroInternal";

    function bw() {
      return Cw[Hw]
    }

    function mw(ww) {
      ww.config.isolate ? ww.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ww.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Cw, Hw, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ww
      }))
    }

    function Dw() {
      return Hw in Cw
    }
    let Yw = {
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

    function tw(ww, dw, xw, sw, Kw, ow, vw) {
      return dw.debug("Initializing Faro"), Yw = {
          api: ow,
          config: xw,
          instrumentations: vw,
          internalLogger: dw,
          metas: sw,
          pause: Kw.pause,
          transports: Kw,
          unpatchedConsole: ww,
          unpause: Kw.unpause
        }, mw(Yw),
        function(ww) {
          if (ww.config.preventGlobalExposure) ww.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ww.internalLogger.debug(`Registering public faro reference in the global scope using "${ww.config.globalObjectKey}" key`), ww.config.globalObjectKey in Cw) return void ww.internalLogger.warn(`Skipping global registration due to key "${ww.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Cw, ww.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ww
            })
          }
        }(Yw), Yw
    }

    function Mw(ww, dw) {
      return typeof ww === dw
    }

    function nw(ww, dw) {
      return Object.prototype.toString.call(ww) === `[object ${dw}]`
    }

    function Vw(ww, dw) {
      try {
        return ww instanceof dw
      } catch (xw) {
        return !1
      }
    }
    const Iw = ww => Mw(ww, "undefined"),
      Nw = ww => Mw(ww, "null"),
      Pw = ww => Mw(ww, "string"),
      yw = ww => Mw(ww, "number") && !isNaN(ww) || Mw(ww, "bigint"),
      Ew = ww => yw(ww) && Number.isInteger(ww),
      fw = ww => Mw(ww, "boolean"),
      Jw = ww => Mw(ww, "symbol"),
      pw = ww => !Nw(ww) && Mw(ww, "object"),
      Tw = ww => Mw(ww, "function"),
      Uw = ww => nw(ww, "Array"),
      iw = ww => nw(ww, "RegExp"),
      aw = ww => Tw(null === ww || void 0 === ww ? void 0 : ww.then),
      Aw = ww => !pw(ww) && !Tw(ww),
      jw = "undefined" !== typeof Event,
      hw = ww => jw && Vw(ww, Event),
      qw = "undefined" !== typeof Error,
      uw = ww => qw && Vw(ww, Error),
      rw = ww => nw(ww, "ErrorEvent"),
      lw = ww => nw(ww, "DOMError"),
      kw = ww => nw(ww, "DOMException"),
      Qw = "undefined" !== typeof Element,
      Rw = ww => Qw && Vw(ww, Element),
      zw = "undefined" !== typeof Map,
      ew = ww => zw && Vw(ww, Map),
      Gw = ww => pw(ww) && "nativeEvent" in ww && "preventDefault" in ww && "stopPropagation" in ww;

    function Fw(ww) {
      return null == ww || (Uw(ww) || Pw(ww) ? 0 === ww.length : !!pw(ww) && 0 === Object.keys(ww).length)
    }

    function Zw() {
      return Yw.transports.transports.flatMap((ww => ww.getIgnoreUrls()))
    }

    function Xw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Zw().some((dw => ww && null != ww.match(dw)))
    }

    function Bw(ww) {
      return Pw(ww) ? ww : ww instanceof URL ? ww.href : !Fw(ww) && Tw(null === ww || void 0 === ww ? void 0 : ww.toString) ? ww.toString() : void 0
    }
    const Lw = "sessionStorage",
      gw = "localStorage";

    function wd(ww) {
      try {
        let dw;
        dw = window[ww];
        const xw = "__faro_storage_test__";
        return dw.setItem(xw, xw), dw.removeItem(xw), !0
      } catch (xw) {
        var dw;
        return null === (dw = Yw.internalLogger) || void 0 === dw || dw.info(`Web storage of type ${ww} is not available. Reason: ${xw}`), !1
      }
    }

    function dd(ww, dw) {
      return vd(dw) ? window[dw].getItem(ww) : null
    }

    function xd(ww, dw, xw) {
      if (vd(xw)) try {
        window[xw].setItem(ww, dw)
      } catch (sw) {}
    }

    function sd(ww, dw) {
      vd(dw) && window[dw].removeItem(ww)
    }
    const Kd = wd(gw),
      od = wd(Lw);

    function vd(ww) {
      return ww === gw ? Kd : ww === Lw && od
    }

    function Od(ww) {
      return Od = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Od(ww)
    }

    function Wd(ww) {
      var dw = function(ww, dw) {
        if ("object" != Od(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Od(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Od(dw) ? dw : dw + ""
    }

    function Sd(ww, dw, xw) {
      return (dw = Wd(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Cd(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Hd(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Cd(Object(xw), !0).forEach((function(dw) {
          Sd(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Cd(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function bd() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yw;
      var dw, xw, sw;
      const Kw = ww.config.sessionTracking,
        ow = null !== (dw = null !== (xw = null === Kw || void 0 === Kw || null === (sw = Kw.sampler) || void 0 === sw ? void 0 : sw.call(Kw, {
          metas: ww.metas.value
        })) && void 0 !== xw ? xw : null === Kw || void 0 === Kw ? void 0 : Kw.samplingRate) && void 0 !== dw ? dw : 1,
        vw = "number" === typeof ow ? function(ww) {
          return Math.min(1, Math.max(0, ww))
        }(ow) : 0;
      if (!(vw > 0)) return !1;
      if (1 === vw) return !0;
      try {
        const ww = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ww || void 0 === ww ? void 0 : ww.getRandomValues)) {
          const dw = new Uint32Array(1);
          return ww.getRandomValues(dw), dw[0] / Math.pow(2, 32) < vw
        }
      } catch (Ow) {}
      return Math.random() < vw
    }

    function md() {
      return Date.now()
    }

    function Dd() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Yd() {
      return (new Date).toISOString()
    }

    function td(ww) {
      return new Date(ww).toISOString()
    }
    const cd = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Md() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const dw = new Uint32Array(ww),
        xw = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === xw || void 0 === xw ? void 0 : xw.getRandomValues) xw.getRandomValues(dw);
      else
        for (let Kw = 0; Kw < ww; Kw++) dw[Kw] = Math.floor(4294967296 * Math.random());
      let sw = "";
      for (let Kw = 0; Kw < ww; Kw++) sw += cd[dw[Kw] % 59];
      return sw
    }

    function nd(ww, dw) {
      if (ww === dw) return !0;
      if (Mw(ww, "number") && isNaN(ww)) return Mw(dw, "number") && isNaN(dw);
      const xw = Uw(ww),
        sw = Uw(dw);
      if (xw !== sw) return !1;
      if (xw && sw) {
        const xw = ww.length;
        if (xw !== dw.length) return !1;
        for (let sw = xw; 0 !== sw--;)
          if (!nd(ww[sw], dw[sw])) return !1;
        return !0
      }
      const Kw = pw(ww),
        ow = pw(dw);
      if (Kw !== ow) return !1;
      if (ww && dw && Kw && ow) {
        const xw = Object.keys(ww),
          sw = Object.keys(dw);
        if (xw.length !== sw.length) return !1;
        for (let ww of xw)
          if (!sw.includes(ww)) return !1;
        for (let Kw of xw)
          if (!nd(ww[Kw], dw[Kw])) return !1;
        return !0
      }
      return !1
    }
    const Vd = "click",
      Id = "navigation",
      Nd = "view_changed",
      Pd = "session_start",
      yd = "session_resume",
      Ed = "session_extend",
      fd = "service_name_override",
      Jd = "route_change";

    function pd() {
      let {
        sessionId: ww,
        started: dw,
        lastActivity: xw,
        isSampled: sw = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Kw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yw;
      var ow;
      const vw = md(),
        Ow = null === (ow = Kw.config) || void 0 === ow || null === (ow = ow.sessionTracking) || void 0 === ow ? void 0 : ow.generateSessionId;
      return null == ww && (ww = "function" === typeof Ow ? Ow() : Md()), {
        sessionId: ww,
        lastActivity: null !== xw && void 0 !== xw ? xw : vw,
        started: null !== dw && void 0 !== dw ? dw : vw,
        isSampled: sw
      }
    }

    function Td(ww) {
      if (null == ww) return !1;
      const dw = md();
      return dw - ww.started < 144e5 && dw - ww.lastActivity < vw
    }

    function Ud(ww) {
      let {
        fetchUserSession: dw,
        storeUserSession: xw,
        adoptSession: sw,
        updateInterval: Kw = 0
      } = ww, Ow = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yw, Ww = 0;
      return function() {
        let {
          forceSessionExtend: ww = !1,
          refreshActivity: Sw = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Cw, Hw;
        if (!dw || !xw) return;
        const bw = md();
        if (!ww && bw < Ww && Ww - bw <= Kw) return;
        const mw = Ow.config.sessionTracking,
          Dw = null === mw || void 0 === mw ? void 0 : mw.persistent;
        if (Dw && !Kd || !Dw && !od) return;
        const Yw = dw();
        if (Ww = Math.min(bw + Kw, (null !== (Cw = null === Yw || void 0 === Yw ? void 0 : Yw.started) && void 0 !== Cw ? Cw : bw) + ow, (null !== (Hw = null === Yw || void 0 === Yw ? void 0 : Yw.lastActivity) && void 0 !== Hw ? Hw : bw) + vw), !1 === ww && Td(Yw)) {
          var tw;
          Sw && xw(Hd(Hd({}, Yw), {}, {
            lastActivity: bw
          }));
          const ww = null === (tw = Ow.metas.value.session) || void 0 === tw ? void 0 : tw.id;
          null != sw && null != Yw.sessionMeta && Yw.sessionId !== ww && sw(Yw.sessionMeta)
        } else {
          var Mw, nw, Vw;
          let ww = jd(pd({
            isSampled: bd(Ow)
          }, Ow), Yw, Ow);
          Ww = bw + Kw, xw(ww), null === (Mw = Ow.api) || void 0 === Mw || Mw.setSession(ww.sessionMeta), null === mw || void 0 === mw || null === (nw = mw.onSessionChange) || void 0 === nw || nw.call(mw, null !== (Vw = null === Yw || void 0 === Yw ? void 0 : Yw.sessionMeta) && void 0 !== Vw ? Vw : null, ww.sessionMeta)
        }
      }
    }

    function Ad(ww) {
      let dw, {
          fetchUserSession: xw,
          storeUserSession: sw,
          updateInterval: Kw = 0
        } = ww,
        ow = 0;
      return ww => {
        const vw = md();
        if (ww === dw && vw < ow && ow - vw <= Kw) return;
        dw = ww, ow = vw + Kw;
        const Ow = xw();
        (null === Ow || void 0 === Ow ? void 0 : Ow.sessionId) === ww && Td(Ow) && sw(Hd(Hd({}, Ow), {}, {
          lastActivity: vw
        }))
      }
    }

    function jd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yw;
      var sw, Kw, ow, vw, Ow, Ww;
      const Sw = Hd(Hd({}, ww), {}, {
          sessionMeta: {
            id: ww.sessionId,
            attributes: qd(Hd(Hd(Hd({}, null === (sw = xw.config.sessionTracking) || void 0 === sw || null === (sw = sw.session) || void 0 === sw ? void 0 : sw.attributes), null !== (Kw = null === (ow = xw.metas.value.session) || void 0 === ow ? void 0 : ow.attributes) && void 0 !== Kw ? Kw : {}), {}, {
              isSampled: ww.isSampled.toString()
            }))
          }
        }),
        Cw = null !== (vw = null === (Ow = xw.metas.value.session) || void 0 === Ow ? void 0 : Ow.overrides) && void 0 !== vw ? vw : null === dw || void 0 === dw || null === (Ww = dw.sessionMeta) || void 0 === Ww ? void 0 : Ww.overrides;
      Fw(Cw) || (Sw.sessionMeta.overrides = Cw);
      const Hw = null === dw || void 0 === dw ? void 0 : dw.sessionId;
      return null != Hw && (Sw.sessionMeta.attributes.previousSession = Hw), Sw
    }

    function hd(ww) {
      let {
        fetchUserSession: dw,
        storeUserSession: xw
      } = ww, sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yw, Kw = !1;
      return function(ww) {
        if (Kw) return;
        const ow = ww.session,
          vw = dw();
        let Ow = null === ow || void 0 === ow ? void 0 : ow.id;
        const Ww = null === ow || void 0 === ow ? void 0 : ow.attributes,
          Sw = null === ow || void 0 === ow ? void 0 : ow.overrides,
          Cw = null === vw || void 0 === vw ? void 0 : vw.sessionMeta,
          Hw = null === Cw || void 0 === Cw ? void 0 : Cw.overrides,
          bw = !!Sw && !nd(Sw, Hw),
          mw = !!Ww && !nd(Ww, null === Cw || void 0 === Cw ? void 0 : Cw.attributes);
        if (ow && Ow !== (null === vw || void 0 === vw ? void 0 : vw.sessionId) || mw || bw) {
          var Dw, Yw;
          const ww = null != vw && Ow === vw.sessionId,
            dw = jd(ww ? vw : pd({
              sessionId: Ow,
              isSampled: bd(sw)
            }, sw), vw, sw),
            ow = null === vw || void 0 === vw || null === (Dw = vw.sessionMeta) || void 0 === Dw || null === (Dw = Dw.attributes) || void 0 === Dw ? void 0 : Dw.previousSession;
          ww && null != ow && ow !== dw.sessionId && (dw.sessionMeta.attributes.previousSession = ow), (null === (Yw = dw.sessionMeta.attributes) || void 0 === Yw ? void 0 : Yw.previousSession) === dw.sessionId && delete dw.sessionMeta.attributes.previousSession, xw(dw),
            function(ww, dw) {
              let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Kw, ow, vw;
              if (!dw) return;
              const Ow = xw.serviceName,
                Ww = null !== (Kw = null !== (ow = sw.serviceName) && void 0 !== ow ? ow : null === (vw = ww.metas.value.app) || void 0 === vw ? void 0 : vw.name) && void 0 !== Kw ? Kw : "";
              Ow && Ow !== Ww && ww.api.pushEvent(fd, {
                serviceName: Ow,
                previousServiceName: Ww
              })
            }(sw, bw, Sw, Hw), Kw = !0;
          try {
            sw.api.setSession(dw.sessionMeta)
          } finally {
            Kw = !1
          }
        }
      }
    }

    function qd(ww) {
      const dw = {};
      for (const xw of Object.keys(ww)) {
        const sw = ww[xw];
        void 0 !== sw && (dw[xw] = sw)
      }
      return dw
    }

    function ud() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ww && void 0 !== ww ? ww : {}, function() {
        const ww = new WeakSet;
        return function(dw, xw) {
          if (pw(xw) && null !== xw) {
            if (ww.has(xw)) return null;
            ww.add(xw)
          }
          return xw
        }
      }())
    }

    function rd() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const dw = {};
      for (const [xw, sw] of Object.entries(ww)) dw[xw] = pw(sw) && null !== sw ? ud(sw) : String(sw);
      return dw
    }
    var ld = class ww {
      constructor() {
        var dw = this;
        let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yw;
        this.context = xw, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ww => {
          this.adopting = !0;
          try {
            var dw;
            null === (dw = this.context.api) || void 0 === dw || dw.setSession(ww)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ww = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return dw.updateUserSession({
            refreshActivity: ww
          })
        }, this.recordActivity = Ad({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          updateInterval: Ow
        }), this.updateUserSession = Ud({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Ow
        }, xw), this.init()
      }
      static removeUserSession() {
        sd(Kw, ww.storageTypeLocal)
      }
      static storeUserSession(dw) {
        xd(Kw, ud(dw), ww.storageTypeLocal)
      }
      static fetchUserSession() {
        const dw = dd(Kw, ww.storageTypeLocal);
        return dw ? JSON.parse(dw) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ww;
            this.updateSession({
              refreshActivity: !1
            });
            const dw = null === (ww = this.context.api) || void 0 === ww || null === (ww = ww.getSession()) || void 0 === ww ? void 0 : ww.id;
            dw && this.recordActivity(dw)
          }
        })), this.context.metas.addListener(hd({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession
        }, this.context))
      }
    };
    ld.storageTypeLocal = gw;
    var kd = class ww {
      constructor() {
        var dw = this;
        let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yw;
        this.context = xw, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ww = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return dw.updateUserSession({
            refreshActivity: ww
          })
        }, this.recordActivity = Ad({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          updateInterval: Ow
        }), this.updateUserSession = Ud({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          updateInterval: Ow
        }, xw), this.init()
      }
      static removeUserSession() {
        sd(Kw, ww.storageTypeSession)
      }
      static storeUserSession(dw) {
        xd(Kw, ud(dw), ww.storageTypeSession)
      }
      static fetchUserSession() {
        const dw = dd(Kw, ww.storageTypeSession);
        return dw ? JSON.parse(dw) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ww;
            this.updateSession({
              refreshActivity: !1
            });
            const dw = null === (ww = this.context.api) || void 0 === ww || null === (ww = ww.getSession()) || void 0 === ww ? void 0 : ww.id;
            dw && this.recordActivity(dw)
          }
        })), this.context.metas.addListener(hd({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession
        }, this.context))
      }
    };
    kd.storageTypeSession = Lw;
    const Qd = new WeakMap;

    function Rd(ww) {
      let dw = Qd.get(ww);
      if (!dw) {
        let xw = [],
          sw = [];
        dw = {
          addSessionUpdateListener: ww => {
            xw.push(ww)
          },
          removeSessionUpdateListener: ww => {
            xw = xw.filter((dw => dw !== ww))
          },
          notifySessionUpdate: ww => {
            xw.forEach((dw => dw(ww)))
          },
          shouldCapture: () => sw.every((ww => ww())),
          addCaptureFilter: ww => {
            sw.push(ww)
          },
          removeCaptureFilter: ww => {
            sw = sw.filter((dw => dw !== ww))
          }
        }, Qd.set(ww, dw)
      }
      return dw
    }
    var zd = class {
      constructor(ww, dw, xw) {
        this.metas = ww, this.transports = dw, this.onActivate = xw, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ww => {
          var dw, xw, sw;
          const Kw = this.pending;
          var ow, vw;
          if ("overrides" === ww.type) return void(this.pending = {
            reset: null !== (ow = null === Kw || void 0 === Kw ? void 0 : Kw.reset) && void 0 !== ow && ow,
            inheritOverrides: null === (vw = null === Kw || void 0 === Kw ? void 0 : Kw.inheritOverrides) || void 0 === vw || vw,
            session: Hd(Hd({}, null === Kw || void 0 === Kw ? void 0 : Kw.session), {}, {
              overrides: Hd(Hd({}, null === Kw || void 0 === Kw ? void 0 : Kw.session.overrides), ww.overrides)
            })
          });
          const Ow = ww.session,
            Ww = Fw(Ow) || null != Ow && "id" in Ow && !Ow.id,
            Sw = null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.overrides) && void 0 !== dw ? dw : null === Kw || void 0 === Kw ? void 0 : Kw.session.overrides;
          this.pending = {
            reset: Ww || !(null === Ow || void 0 === Ow ? void 0 : Ow.id) && null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.reset) && void 0 !== xw && xw,
            inheritOverrides: !(!ww.overrides && void 0 !== (null === Ow || void 0 === Ow ? void 0 : Ow.overrides)) && (null === (sw = null === Kw || void 0 === Kw ? void 0 : Kw.inheritOverrides) || void 0 === sw || sw),
            session: {
              id: null === Ow || void 0 === Ow ? void 0 : Ow.id,
              attributes: (null === Ow || void 0 === Ow ? void 0 : Ow.attributes) && Hd({}, Ow.attributes),
              overrides: ww.overrides ? Hd(Hd({}, null === Kw || void 0 === Kw ? void 0 : Kw.session.overrides), ww.overrides) : Sw && Hd({}, Sw)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ww, dw;
        this.waiting = !0, Rd(this.metas).addSessionUpdateListener(this.recordUpdate), Rd(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ww = (dw = this.metas).addCaptureListener) || void 0 === ww || ww.call(dw, this.activate), this.activate()
      }
      destroy() {
        var ww, dw;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Rd(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ww = (dw = this.metas).removeCaptureListener) || void 0 === ww || ww.call(dw, this.activate), Rd(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function ed(ww) {
      return (null === ww || void 0 === ww ? void 0 : ww.persistent) ? ld : kd
    }

    function Gd() {}
    let Fd = function(ww) {
      return ww[ww.OFF = 0] = "OFF", ww[ww.ERROR = 1] = "ERROR", ww[ww.WARN = 2] = "WARN", ww[ww.INFO = 3] = "INFO", ww[ww.VERBOSE = 4] = "VERBOSE", ww
    }({});
    const Zd = {
        debug: Gd,
        error: Gd,
        info: Gd,
        prefix: "Faro",
        warn: Gd
      },
      Xd = 1;

    function Bd(ww) {
      return Bd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Bd(ww)
    }

    function Ld(ww) {
      var dw = function(ww, dw) {
        if ("object" != Bd(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Bd(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Bd(dw) ? dw : dw + ""
    }

    function gd(ww, dw, xw) {
      return (dw = Ld(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function wx(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function dx(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? wx(Object(xw), !0).forEach((function(dw) {
          gd(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : wx(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }
    const xx = dx({}, console);
    var sx = class {
        constructor() {
          this.unpatchedConsole = xx, this.internalLogger = Zd, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          this.internalLogger.debug(`${this.name}\n`, ...dw)
        }
        logInfo() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          this.internalLogger.info(`${this.name}\n`, ...dw)
        }
        logWarn() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          this.internalLogger.warn(`${this.name}\n`, ...dw)
        }
        logError() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          this.internalLogger.error(`${this.name}\n`, ...dw)
        }
      },
      Kx = class extends sx {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ox = "2.12.1";
    var vx = class extends Kx {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ox, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ww) {
        var dw;
        const xw = ww.session;
        if (xw && xw.id !== (null === (dw = this.notifiedSession) || void 0 === dw ? void 0 : dw.id)) {
          var sw;
          if (this.isAdoptingSession()) return void(this.notifiedSession = xw);
          if (this.notifiedSession && this.notifiedSession.id === (null === (sw = xw.attributes) || void 0 === sw ? void 0 : sw.previousSession)) return this.api.pushEvent(Ed, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = xw);
          this.notifiedSession = xw, this.api.pushEvent(Pd, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ww, dw, xw) {
        const sw = null === xw || void 0 === xw ? void 0 : xw.session;
        let Kw, ow, vw = ww.fetchUserSession();
        if (dw.persistent && dw.maxSessionPersistenceTime && vw) {
          const ww = md();
          vw.lastActivity < ww - dw.maxSessionPersistenceTime && (ld.removeUserSession(), vw = null)
        }
        const Ow = Td(vw);
        if ((null === xw || void 0 === xw ? void 0 : xw.reset) || !Ow || (null === sw || void 0 === sw ? void 0 : sw.id) && sw.id !== (null === vw || void 0 === vw ? void 0 : vw.sessionId)) {
          var Ww, Sw, Cw, Hw, bw, mw;
          ow = pd({
            sessionId: (null === xw || void 0 === xw ? void 0 : xw.reset) ? void 0 : null !== (Ww = null === sw || void 0 === sw ? void 0 : sw.id) && void 0 !== Ww ? Ww : null === (Sw = dw.session) || void 0 === Sw ? void 0 : Sw.id,
            isSampled: bd(this)
          }, this);
          const ww = ow.sessionId,
            Dw = xw && Ow ? null === vw || void 0 === vw || null === (Cw = vw.sessionMeta) || void 0 === Cw ? void 0 : Cw.overrides : void 0,
            Yw = Dw ? Hd(Hd({}, null === (Hw = dw.session) || void 0 === Hw ? void 0 : Hw.overrides), Dw) : null === (bw = dw.session) || void 0 === bw ? void 0 : bw.overrides;
          ow.sessionMeta = Hd({
            id: ww,
            attributes: Hd({
              isSampled: ow.isSampled.toString()
            }, null === (mw = dw.session) || void 0 === mw ? void 0 : mw.attributes)
          }, Yw ? {
            overrides: Yw
          } : {}), Kw = Pd
        } else {
          var Dw, Yw;
          const ww = null === vw || void 0 === vw ? void 0 : vw.sessionId;
          ow = pd({
            sessionId: ww,
            isSampled: vw.isSampled || !1,
            started: null === vw || void 0 === vw ? void 0 : vw.started
          }, this);
          const xw = null === vw || void 0 === vw ? void 0 : vw.sessionMeta,
            sw = Hd(Hd({}, null === (Dw = dw.session) || void 0 === Dw ? void 0 : Dw.overrides), null === xw || void 0 === xw ? void 0 : xw.overrides);
          ow.sessionMeta = Hd(Hd({}, dw.session), {}, {
            id: ww,
            attributes: Hd(Hd(Hd({}, null === (Yw = dw.session) || void 0 === Yw ? void 0 : Yw.attributes), null === xw || void 0 === xw ? void 0 : xw.attributes), {}, {
              isSampled: ow.isSampled.toString()
            }),
            overrides: sw
          }), Kw = yd
        }
        var tw;
        if (sw && (ow.sessionMeta = Hd(Hd({}, ow.sessionMeta), {}, {
            attributes: Hd(Hd(Hd({}, null === (tw = ow.sessionMeta) || void 0 === tw ? void 0 : tw.attributes), sw.attributes), {}, {
              isSampled: ow.isSampled.toString()
            })
          }), sw.overrides)) {
          const ww = (null === xw || void 0 === xw ? void 0 : xw.inheritOverrides) ? Hd(Hd({}, ow.sessionMeta.overrides), sw.overrides) : sw.overrides;
          Object.keys(ww).length > 0 ? ow.sessionMeta.overrides = ww : delete ow.sessionMeta.overrides
        }
        return {
          initialSession: ow,
          lifecycleType: Kw
        }
      }
      registerBeforeSendHook(ww) {
        var dw;
        this.beforeSendHook = dw => {
          var xw, sw;
          const Kw = null === (xw = dw.meta.session) || void 0 === xw ? void 0 : xw.id;
          Kw && !this.transports.isPaused() && ww(Kw);
          const ow = null === (sw = dw.meta.session) || void 0 === sw ? void 0 : sw.attributes;
          if (ow && "true" === (null === ow || void 0 === ow ? void 0 : ow.isSampled)) {
            var vw;
            let ww = JSON.parse(JSON.stringify(dw));
            const xw = null === (vw = ww.meta.session) || void 0 === vw ? void 0 : vw.attributes;
            var Ow;
            if (null === xw || void 0 === xw || delete xw.isSampled, 0 === Object.keys(null !== xw && void 0 !== xw ? xw : {}).length) null === (Ow = ww.meta.session) || void 0 === Ow || delete Ow.attributes;
            return ww
          }
          return null
        }, null === (dw = this.transports) || void 0 === dw || dw.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ww;
        this.logDebug("init session instrumentation");
        const dw = document.prerendering;
        var xw;
        if ((null === (ww = this.config.sessionTracking) || void 0 === ww ? void 0 : ww.enabled) && (dw || this.prerenderSession)) return null !== (xw = this.prerenderSession) && void 0 !== xw || (this.prerenderSession = new zd(this.metas, this.transports, (ww => {
          this.prerenderSession = void 0, this.initializeSession(ww)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ww) {
        const dw = this.config.sessionTracking;
        if (null === dw || void 0 === dw ? void 0 : dw.enabled) {
          var xw, sw;
          const Kw = ed(dw),
            ow = new Kw(this);
          this.isAdoptingSession = ow.isAdopting, this.registerBeforeSendHook(ow.recordActivity);
          const {
            initialSession: vw,
            lifecycleType: Ow
          } = this.createInitialSession(Kw, dw, ww);
          Kw.storeUserSession(vw);
          const Ww = vw.sessionMeta;
          this.notifiedSession = Ww, this.api.setSession(Ww), this.captureListener = () => {
            this.transports.isPaused() || ow.updateSession({
              refreshActivity: !1
            })
          }, null === (xw = (sw = this.metas).addCaptureListener) || void 0 === xw || xw.call(sw, this.captureListener), Ow === Pd && this.api.pushEvent(Pd, {}, void 0, {
            skipDedupe: !0
          }), Ow === yd && this.api.pushEvent(yd, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ww, dw, xw;
        (null === (ww = this.prerenderSession) || void 0 === ww || ww.destroy(), this.captureListener) && (null === (dw = (xw = this.metas).removeCaptureListener) || void 0 === dw || dw.call(xw, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Ox(ww, dw, xw, sw) {
      const Kw = {
        filename: ww || document.location.href,
        function: dw || "?"
      };
      return void 0 !== xw && (Kw.lineno = xw), void 0 !== sw && (Kw.colno = sw), Kw
    }
    const Wx = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Sx = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Cx = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Hx = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      bx = "safari-extension",
      mx = "safari-web-extension",
      Dx = /Minified React error #\d+;/i;

    function Yx(ww, dw) {
      const xw = null === ww || void 0 === ww ? void 0 : ww.includes(bx),
        sw = !xw && (null === ww || void 0 === ww ? void 0 : ww.includes("safari-web-extension"));
      return xw || sw ? [(null === ww || void 0 === ww ? void 0 : ww.includes("@")) ? ww.split("@")[0] : ww, xw ? `${bx}:${dw}` : `${mx}:${dw}`] : [ww, dw]
    }
    const tx = 1024;

    function cx(ww) {
      let dw = [];
      ww.stacktrace ? dw = ww.stacktrace.split("\n").filter(((ww, dw) => dw % 2 === 0)) : ww.stack && (dw = ww.stack.split("\n"));
      const xw = dw.reduce(((dw, xw, sw) => {
        if (xw.length > tx) return dw;
        let Kw, ow, vw, Ow, Ww;
        if (Kw = Wx.exec(xw)) {
          if (ow = Kw[1], vw = Kw[2], Ow = Kw[3], Ww = Kw[4], null === vw || void 0 === vw ? void 0 : vw.startsWith("eval")) {
            const ww = Sx.exec(vw);
            ww && (vw = ww[1], Ow = ww[2], Ww = ww[3])
          }
          vw = (null === vw || void 0 === vw ? void 0 : vw.startsWith("address at ")) ? vw.substring(11) : vw, [ow, vw] = Yx(ow, vw)
        } else if (Kw = Cx.exec(xw)) {
          if (ow = Kw[1], vw = Kw[3], Ow = Kw[4], Ww = Kw[5], vw && vw.includes(" > eval")) {
            const ww = Hx.exec(vw);
            ww && (ow = ow || "eval", vw = ww[1], Ow = ww[2])
          } else 0 === sw && !Ww && yw(ww.columnNumber) && (Ww = String(ww.columnNumber + 1));
          [ow, vw] = Yx(ow, vw)
        }
        return (vw || ow) && dw.push(Ox(vw, ow, Ow ? Number(Ow) : void 0, Ww ? Number(Ww) : void 0)), dw
      }), []);
      return Dx.test(ww.message) ? xw.slice(1) : xw
    }

    function Mx(ww) {
      return {
        frames: cx(ww)
      }
    }
    const nx = "http-request-start",
      Vx = "http-request-end";
    var Ix = class ww {
      constructor() {
        this.subscribers = []
      }
      subscribe(ww) {
        return this.subscribers.push(ww), {
          unsubscribe: () => this.unsubscribe(ww)
        }
      }
      unsubscribe(ww) {
        this.subscribers = this.subscribers.filter((dw => dw !== ww))
      }
      notify(ww) {
        this.subscribers.forEach((dw => dw(ww)))
      }
      first() {
        const dw = new ww,
          xw = ww => {
            dw.notify(ww), sw.unsubscribe()
          },
          sw = this.subscribe(xw),
          Kw = dw.unsubscribe.bind(dw);
        return this.withUnsubscribeOverride(dw, Kw, xw)
      }
      takeWhile(dw) {
        const xw = new ww,
          sw = ww => {
            dw(ww) ? xw.notify(ww) : xw.unsubscribe(sw)
          };
        this.subscribe(sw);
        const Kw = xw.unsubscribe.bind(xw);
        return this.withUnsubscribeOverride(xw, Kw, sw)
      }
      filter(dw) {
        const xw = new ww,
          sw = ww => {
            dw(ww) && xw.notify(ww)
          };
        this.subscribe(sw);
        const Kw = xw.unsubscribe.bind(xw);
        return this.withUnsubscribeOverride(xw, Kw, sw)
      }
      merge() {
        const dw = new ww,
          xw = [];
        for (var sw = arguments.length, Kw = new Array(sw), ow = 0; ow < sw; ow++) Kw[ow] = arguments[ow];
        Kw.forEach((ww => {
          const sw = ww.subscribe((ww => {
            dw.notify(ww)
          }));
          xw.push(sw)
        }));
        const vw = dw.unsubscribeAll.bind(dw);
        return dw.unsubscribe = () => {
          xw.forEach((ww => ww.unsubscribe())), vw()
        }, dw
      }
      withUnsubscribeOverride(ww, dw, xw) {
        return ww.unsubscribe = ww => {
          dw(ww), this.unsubscribe(xw)
        }, ww
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Nx = function(ww) {
      return ww.TRACE = "trace", ww.DEBUG = "debug", ww.INFO = "info", ww.LOG = "log", ww.WARN = "warn", ww.ERROR = "error", ww
    }({});
    const Px = "log",
      yx = ["trace", "debug", "info", "log", "warn", "error"];
    let Ex, fx = !1;
    const Jx = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      px = "Error",
      Tx = ww => ww.map((ww => pw(ww) ? ud(ww) : String(ww))).join(" ");

    function Ux(ww) {
      let dw, xw, sw, Kw, ow = [];
      if (rw(ww) && ww.error) dw = ww.error.message, xw = ww.error.name, ow = cx(ww.error);
      else if ((sw = lw(ww)) || kw(ww)) {
        const {
          name: Kw,
          message: ow
        } = ww;
        xw = null !== Kw && void 0 !== Kw ? Kw : sw ? "DOMError" : "DOMException", dw = ow ? `${xw}: ${ow}` : xw
      } else uw(ww) ? (xw = ww.name, dw = ww.message, ow = cx(ww)) : (pw(ww) || (Kw = hw(ww))) && (xw = Kw ? ww.constructor.name : void 0, dw = `Non-Error exception captured with keys: ${Object.keys(ww)}`);
      return [dw, xw, ow]
    }

    function ix(ww) {
      const [dw, xw, sw, Kw, ow] = ww;
      let vw, Ow, Ww = [];
      const Sw = Pw(dw),
        Cw = Ox(xw, "?", sw, Kw);
      return ow || !Sw ? ([vw, Ow, Ww] = Ux(null !== ow && void 0 !== ow ? ow : dw), 0 === Ww.length && (Ww = [Cw])) : Sw && ([vw, Ow] = function(ww) {
        var dw, xw;
        const sw = ww.match(Jx),
          Kw = null !== (dw = null === sw || void 0 === sw ? void 0 : sw[1]) && void 0 !== dw ? dw : px;
        return [null !== (xw = null === sw || void 0 === sw ? void 0 : sw[2]) && void 0 !== xw ? xw : ww, Kw]
      }(dw), Ww = [Cw]), {
        value: vw,
        type: Ow,
        stackFrames: Ww
      }
    }

    function ax(ww, dw) {
      return uw(ww[0]) ? ix(ww) : {
        value: dw(ww)
      }
    }
    const Ax = ww => ww.map((ww => {
      try {
        return String(ww)
      } catch (dw) {
        return ""
      }
    })).join(" ");
    var jx = class ww extends Kx {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ox, this.errorSerializer = Ax
      }
      initialize() {
        var dw, xw;
        const sw = this.config.consoleInstrumentation,
          Kw = (null === sw || void 0 === sw ? void 0 : sw.serializeErrors) || !!(null === sw || void 0 === sw ? void 0 : sw.errorSerializer);
        this.errorSerializer = Kw ? null !== (dw = null === sw || void 0 === sw ? void 0 : sw.errorSerializer) && void 0 !== dw ? dw : Tx : Ax;
        const ow = null !== (xw = null === sw || void 0 === sw ? void 0 : sw.disabledLevels) && void 0 !== xw ? xw : ww.defaultDisabledLevels,
          vw = function(ww) {
            if (Ex || (Ex = new Ix), !fx) {
              const dw = null !== ww && void 0 !== ww ? ww : xx;
              yx.forEach((ww => {
                console[ww] = function() {
                  for (var xw, sw = arguments.length, Kw = new Array(sw), ow = 0; ow < sw; ow++) Kw[ow] = arguments[ow];
                  Ex.notify({
                    type: "console",
                    level: ww,
                    args: Kw
                  }), null === (xw = dw[ww]) || void 0 === xw || xw.apply(console, Kw)
                }
              })), fx = !0
            }
            return Ex
          }(this.unpatchedConsole);
        this.subscription = vw.subscribe((dw => {
          let {
            level: xw,
            args: Kw
          } = dw;
          if (!ow.includes(xw)) try {
            if (xw !== Nx.ERROR || (null === sw || void 0 === sw ? void 0 : sw.consoleErrorAsLog))
              if (xw === Nx.ERROR && (null === sw || void 0 === sw ? void 0 : sw.consoleErrorAsLog)) {
                const {
                  value: dw,
                  type: sw,
                  stackFrames: ow
                } = ax(Kw, this.errorSerializer);
                this.api.pushLog(dw ? [ww.consoleErrorPrefix + dw] : Kw, {
                  level: xw,
                  context: {
                    value: null !== dw && void 0 !== dw ? dw : "",
                    type: null !== sw && void 0 !== sw ? sw : "",
                    stackFrames: (null === ow || void 0 === ow ? void 0 : ow.length) ? Tx(ow) : ""
                  }
                })
              } else this.api.pushLog(Kw, {
                level: xw
              });
            else {
              const {
                value: dw,
                type: xw,
                stackFrames: sw
              } = ax(Kw, this.errorSerializer);
              if (dw && !xw && !sw) return void this.api.pushError(new Error(ww.consoleErrorPrefix + dw));
              this.api.pushError(new Error(ww.consoleErrorPrefix + dw), {
                type: xw,
                stackFrames: sw
              })
            }
          } catch (vw) {
            this.logError(vw)
          }
        }))
      }
      destroy() {
        var ww;
        null === (ww = this.subscription) || void 0 === ww || ww.unsubscribe(), this.subscription = void 0
      }
    };
    jx.defaultDisabledLevels = [Nx.DEBUG, Nx.TRACE, Nx.LOG], jx.consoleErrorPrefix = "console.error: ";
    const hx = [];
    var qx = class extends Kx {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ox
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ww) {
            const dw = window.onerror;
            window.onerror = function() {
              for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
              try {
                const {
                  value: dw,
                  type: xw,
                  stackFrames: Kw
                } = ix(sw), ow = sw[4];
                if (dw) {
                  const sw = {
                    type: xw,
                    stackFrames: Kw
                  };
                  null != ow && (sw.originalError = ow), ww.pushError(new Error(dw), sw)
                }
              } finally {
                null === dw || void 0 === dw || dw.apply(window, sw)
              }
            }
          }(this.api),
          function(ww) {
            const dw = dw => {
              var xw;
              let sw, Kw, ow = dw;
              if (ow.reason) ow = dw.reason;
              else if (null === (xw = dw.detail) || void 0 === xw ? void 0 : xw.reason) {
                var vw;
                ow = null === (vw = dw.detail) || void 0 === vw ? void 0 : vw.reason
              }
              let Ow = [];
              Aw(ow) ? (sw = `Non-Error promise rejection captured with value: ${String(ow)}`, Kw = "UnhandledRejection") : [sw, Kw, Ow] = Ux(ow), sw && ww.pushError(new Error(sw), {
                type: Kw,
                stackFrames: Ow
              })
            };
            window.addEventListener("unhandledrejection", dw), hx.push(dw)
          }(this.api)
      }
    };
    const ux = "unknown";
    var rx = class extends Kx {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ox, this.waitingForActivation = !1, this.sendViewChangedEvent = ww => {
          var dw;
          if (this.waitingForActivation || document.prerendering) return;
          const xw = ww.view;
          if (xw && xw.name !== (null === (dw = this.notifiedView) || void 0 === dw ? void 0 : dw.name)) {
            var sw, Kw, ow;
            const ww = null !== (sw = null === (Kw = this.notifiedView) || void 0 === Kw ? void 0 : Kw.name) && void 0 !== sw ? sw : ux;
            this.notifiedView = xw, this.api.pushEvent(Nd, {
              fromView: ww,
              toView: null !== (ow = xw.name) && void 0 !== ow ? ow : ux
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
    class lx {
      t;
      o = 0;
      i = [];
      l(ww) {
        if (ww.hadRecentInput) return;
        const dw = this.i[0],
          xw = this.i.at(-1);
        this.o && dw && xw && ww.startTime - xw.startTime < 1e3 && ww.startTime - dw.startTime < 5e3 ? (this.o += ww.value, this.i.push(ww)) : (this.o = ww.value, this.i = [ww]), this.t?.(ww)
      }
    }
    const kx = () => {
        const ww = performance.getEntriesByType("navigation")[0];
        if (ww && ww.responseStart > 0 && ww.responseStart < performance.now()) return ww
      },
      Qx = ww => {
        if ("loading" === document.readyState) return "loading";
        const dw = kx();
        if (dw) {
          if (ww < dw.domInteractive) return "loading";
          if (0 === dw.domContentLoadedEventStart || ww < dw.domContentLoadedEventStart) return "dom-interactive";
          if (0 === dw.domComplete || ww < dw.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Rx = ww => {
        const dw = ww.nodeName;
        return 1 === ww.nodeType ? dw.toLowerCase() : dw.toUpperCase().replace(/^#/, "")
      },
      zx = ww => {
        let dw = "";
        try {
          for (; 9 !== ww?.nodeType;) {
            const xw = ww,
              sw = xw.id ? "#" + xw.id : [Rx(xw), ...Array.from(xw.classList ?? []).sort()].join(".");
            if (dw.length + sw.length > 99) return dw || sw;
            if (dw = dw ? sw + ">" + dw : sw, xw.id) break;
            ww = xw.parentNode
          }
        } catch {}
        return dw
      },
      ex = new WeakMap;

    function Gx(ww, dw) {
      let xw = ex.get(dw);
      return xw || (xw = new WeakMap, ex.set(dw, xw)), xw.get(ww) || xw.set(ww, new dw), xw.get(ww)
    }
    let Fx = -1;
    const Zx = () => Fx,
      Xx = ww => {
        addEventListener("pageshow", (dw => {
          dw.persisted && (Fx = dw.timeStamp, ww(dw))
        }), !0)
      },
      Bx = (ww, dw, xw, sw) => {
        let Kw, ow;
        return vw => {
          dw.value >= 0 && (vw || sw) && (ow = dw.value - (Kw ?? 0), (ow || void 0 === Kw) && (Kw = dw.value, dw.delta = ow, dw.rating = ((ww, dw) => ww > dw[1] ? "poor" : ww > dw[0] ? "needs-improvement" : "good")(dw.value, xw), ww(dw)))
        }
      },
      Lx = ww => {
        requestAnimationFrame((() => requestAnimationFrame((() => ww()))))
      },
      gx = () => kx()?.activationStart ?? 0;
    let ws = -1;
    const ds = new Set,
      xs = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      ss = ww => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ww.type)
            for (const ww of ds) ww();
          isFinite(ws) || (ws = "visibilitychange" === ww.type ? ww.timeStamp : 0, removeEventListener("prerenderingchange", ss, !0))
        }
      },
      Ks = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (ws = 1 / 0), ws < 0) {
          const ww = gx(),
            dw = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((dw => "hidden" === dw.name && dw.startTime >= ww))?.startTime;
          ws = dw ?? xs(), addEventListener("visibilitychange", ss, !0), addEventListener("prerenderingchange", ss, !0), Xx((() => {
            setTimeout((() => {
              ws = xs()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return ws
          },
          onHidden(ww) {
            ds.add(ww)
          }
        }
      },
      os = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          xw = arguments.length > 2 ? arguments[2] : void 0,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kw = arguments.length > 4 ? arguments[4] : void 0,
          ow = arguments.length > 5 ? arguments[5] : void 0,
          vw = arguments.length > 6 ? arguments[6] : void 0;
        const Ow = kx(),
          Ww = Ow?.navigationId || 0;
        let Sw = "navigate";
        return xw ? Sw = xw : Zx() >= 0 ? Sw = "back-forward-cache" : Ow && (document.prerendering || gx() > 0 ? Sw = "prerender" : document.wasDiscarded ? Sw = "restore" : Ow.type && (Sw = Ow.type.replace(/_/g, "-"))), {
          name: ww,
          value: dw,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Sw,
          navigationId: sw || Ww,
          navigationInteractionId: Kw,
          navigationURL: ow || Ow?.name,
          navigationStartTime: vw || 0
        }
      },
      vs = function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const sw = ww.filter((ww => PerformanceObserver.supportedEntryTypes.includes(ww)));
          if (sw.length > 0) {
            const ww = new PerformanceObserver((ww => {
              queueMicrotask((() => {
                const xw = ww.getEntries();
                sw.length > 1 && xw.sort(((ww, dw) => ww.startTime + ww.duration - (dw.startTime + dw.duration))), dw(xw)
              }))
            }));
            for (const dw of sw) ww.observe({
              type: dw,
              buffered: !0,
              ...xw
            });
            return ww
          }
        } catch {}
      },
      Os = ww => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ww && ww.reportSoftNavs,
      Ws = (ww, dw) => {
        if (ww.set(dw.navigationId, dw), ww.size > 2) {
          const dw = ww.keys().next().value;
          void 0 !== dw && ww.delete(dw)
        }
      },
      Ss = ww => {
        let dw = !1;
        return () => {
          dw || (ww(), dw = !0)
        }
      };
    class Cs {
      u
    }
    const Hs = ww => {
        document.prerendering ? addEventListener("prerenderingchange", ww, !0) : ww()
      },
      bs = [1800, 3e3],
      ms = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = Os(dw);
        Hs((() => {
          const sw = Gx(dw, Cs),
            Kw = Ks();
          let ow, vw = os("FCP");
          const Ow = vs(["paint"], (ww => {
            for (const dw of ww) "first-contentful-paint" === dw.name && (Ow.disconnect(), dw.startTime < Kw.firstHiddenTime && (vw.value = Math.max(dw.startTime - gx(), 0), vw.entries.push(dw), vw.navigationId = dw.navigationId || vw.navigationId, ow(!0)))
          }));
          Ow && (ow = Bx(ww, vw, bs, dw.reportAllChanges), Xx((xw => {
            vw = os("FCP", -1, "back-forward-cache", vw.navigationId, vw.navigationInteractionId, vw.navigationURL, Zx()), ow = Bx(ww, vw, bs, dw.reportAllChanges), Lx((() => {
              vw.value = performance.now() - xw.timeStamp, ow(!0)
            }))
          }))), xw && vs(["soft-navigation"], (xw => {
            xw.forEach((xw => {
              sw.u && xw.navigationId && Ws(sw.u, xw);
              const Kw = Math.max((xw.presentationTime || xw.paintTime || 0) - xw.startTime, 0);
              vw = os("FCP", Kw, "soft-navigation", xw.navigationId, xw.interactionId, xw.name, xw.startTime), ow = Bx(ww, vw, bs, dw.reportAllChanges), ow(!0)
            }))
          }), dw)
        }))
      },
      Ds = [.1, .25],
      Ys = ww => ww.find((ww => 1 === ww.node?.nodeType)) || ww[0];
    let ts = 0,
      cs = 1 / 0,
      Ms = 0;
    const ns = ww => {
      for (const dw of ww) dw.interactionId && (cs = Math.min(cs, dw.interactionId), Ms = Math.max(Ms, dw.interactionId), ts = Ms ? (Ms - cs) / 7 + 1 : 0)
    };
    let Vs;
    const Is = () => Vs ? ts : performance.interactionCount ?? 0;
    class Ns {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Is() - this.h
      }
      D() {
        this.h = Is(), this.v.length = 0, this.p.clear()
      }
      S(ww) {
        const dw = this.T(),
          xw = Math.min(this.v.length - 1, Math.floor(dw / 50));
        return !dw || -1 !== xw || "soft-navigation" !== ww && "back-forward-cache" !== ww ? this.v[xw] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ww) {
        if (this.m?.(ww), !ww.interactionId) return;
        const dw = this.v.at(-1);
        let xw = this.p.get(ww.interactionId);
        if (xw || this.v.length < 10 || ww.duration > dw.k) {
          if (xw ? ww.duration > xw.k ? (xw.entries = [ww], xw.k = ww.duration) : ww.duration === xw.k && ww.startTime === xw.entries[0].startTime && xw.entries.push(ww) : (xw = {
              id: ww.interactionId,
              entries: [ww],
              k: ww.duration
            }, this.p.set(xw.id, xw), this.v.push(xw)), this.v.sort(((ww, dw) => dw.k - ww.k)), this.v.length > 10) {
            const ww = this.v.splice(10);
            for (const dw of ww) this.p.delete(dw.id)
          }
          this.M?.(xw)
        }
      }
    }
    const Ps = ww => {
        const dw = "requestIdleCallback" in globalThis ? 1e3 : 0,
          xw = globalThis.requestIdleCallback || setTimeout,
          sw = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ww();
        else {
          const Kw = Ss(ww);
          let ow = -1;
          const vw = () => {
            sw(ow), Kw()
          };
          addEventListener("visibilitychange", vw, {
            once: !0,
            capture: !0
          }), ow = xw((() => {
            removeEventListener("visibilitychange", vw, {
              capture: !0
            }), Kw()
          }), {
            timeout: dw
          })
        }
      },
      ys = [200, 500],
      Es = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xw = Gx(dw = Object.assign({}, dw), Ns);
        let sw = [],
          Kw = [],
          ow = 0;
        const vw = new WeakMap,
          Ow = new WeakMap;
        let Ww = !1;
        const Sw = () => {
            Ww || (Ww = !0, Ps(Cw))
          },
          Cw = () => {
            const ww = new Set(xw.v.map((ww => vw.get(ww.entries[0])))),
              dw = Kw.length - 10;
            Kw = Kw.filter(((xw, sw) => sw >= dw || ww.has(xw)));
            const Ow = new Set;
            for (const xw of Kw) {
              const ww = Hw(xw.startTime, xw.processingEnd);
              for (const dw of ww) Ow.add(dw)
            }
            const Sw = sw.length - 10;
            sw = sw.filter(((ww, dw) => Ow.has(ww) || dw >= Sw && ww.startTime > ow)), Ww = !1
          };
        xw.m = ww => {
          const xw = ww.startTime + ww.duration;
          let sw;
          ow = Math.max(ow, ww.processingEnd);
          for (let ow = Kw.length - 1; ow >= 0; ow--) {
            const vw = Kw[ow];
            if (Math.abs(xw - vw.renderTime) <= 8) {
              sw = vw, sw.startTime = Math.min(ww.startTime, sw.startTime), sw.processingStart = Math.min(ww.processingStart, sw.processingStart), sw.processingEnd = Math.max(ww.processingEnd, sw.processingEnd), dw.includeProcessedEventEntries && sw.entries.push(ww);
              break
            }
          }
          sw || (sw = {
            startTime: ww.startTime,
            processingStart: ww.processingStart,
            processingEnd: ww.processingEnd,
            renderTime: xw,
            entries: dw.includeProcessedEventEntries ? [ww] : []
          }, Kw.push(sw)), ww.interactionId && vw.set(ww, sw), Sw()
        }, xw.M = ww => {
          if (!Ow.get(ww)) {
            const xw = ww.entries.find((ww => ww.target))?.target;
            if (xw) {
              const sw = dw.generateTarget?.(xw) ?? zx(xw);
              Ow.set(ww, sw)
            } else {
              const dw = ww.entries.find((ww => ww.targetSelector))?.targetSelector;
              dw && Ow.set(ww, dw)
            }
          }
        };
        const Hw = (ww, dw) => {
          const xw = [];
          for (const Kw of sw)
            if (!(Kw.startTime + Kw.duration < ww)) {
              if (Kw.startTime > dw) break;
              xw.push(Kw)
            } return xw
        };
        vs(["long-animation-frame"], (ww => {
            sw = sw.concat(ww), Sw()
          }), dw),
          function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const xw = Ks();
            Hs((() => {
              "interactionCount" in performance || Vs || (Vs = vs(["event"], ns, {
                durationThreshold: 0
              }));
              let sw, Kw = os("INP");
              const ow = Gx(dw, Ns),
                vw = (xw, vw, Ow, Ww, Sw) => {
                  ow.D(), Kw = os("INP", -1, xw, vw, Ow, Ww, Sw), sw = Bx(ww, Kw, ys, dw.reportAllChanges)
                },
                Ow = () => {
                  const ww = ow.S(Kw.navigationType);
                  ww && ww.k !== Kw.value && (Kw.value = ww.k, Kw.entries = ww.entries, sw())
                },
                Ww = ww => {
                  Ow(), sw(!0), vw("soft-navigation", ww.navigationId, ww.interactionId, ww.name, ww.startTime)
                },
                Sw = function(ww) {
                  let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Ps((() => {
                    for (const dw of ww) "soft-navigation" !== dw.entryType ? ow.l(dw) : Ww(dw);
                    Ow(), dw && sw(!0)
                  }))
                },
                Cw = ["event", "first-input"];
              Os(dw) && Cw.push("soft-navigation");
              const Hw = vs(Cw, Sw, {
                ...dw,
                durationThreshold: dw.durationThreshold ?? 40
              });
              sw = Bx(ww, Kw, ys, dw.reportAllChanges), Hw && (xw.onHidden((() => {
                Sw(Hw.takeRecords(), !0)
              })), Xx((() => {
                vw("back-forward-cache", Kw.navigationId, Kw.navigationInteractionId, Kw.navigationURL, Zx())
              })))
            }))
          }((dw => {
            ww((ww => {
              if (0 === ww.entries.length) {
                const dw = ww.navigationStartTime || 0,
                  xw = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ww.value,
                    loadState: Qx(dw)
                  };
                return Object.assign(ww, {
                  attribution: xw
                })
              }
              const dw = ww.entries[0],
                sw = vw.get(dw),
                Kw = Math.max(sw.processingStart, dw.startTime),
                ow = Math.max(dw.startTime + dw.duration, Kw),
                Ww = Math.min(sw.processingEnd, ow),
                Sw = sw.entries.sort(((ww, dw) => ww.processingStart - dw.processingStart)),
                Cw = Hw(dw.startTime, Ww),
                bw = xw.p.get(dw.interactionId),
                mw = {
                  interactionTarget: Ow.get(bw),
                  interactionType: dw.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: dw.startTime,
                  nextPaintTime: ow,
                  processedEventEntries: Sw,
                  longAnimationFrameEntries: Cw,
                  inputDelay: Kw - dw.startTime,
                  processingDuration: Ww - Kw,
                  presentationDelay: ow - Ww,
                  loadState: Qx(dw.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ww => {
                const dw = ww.interactionTime,
                  xw = ww.nextPaintTime;
                if (!ww.longAnimationFrameEntries?.length || !dw || !xw) return;
                const sw = ww.inputDelay,
                  Kw = ww.processingDuration;
                let ow, vw, Ow = 0,
                  Ww = 0,
                  Sw = 0,
                  Cw = 0;
                for (const mw of ww.longAnimationFrameEntries) {
                  Ww = Ww + mw.startTime + mw.duration - mw.styleAndLayoutStart;
                  for (const ww of mw.scripts) {
                    const xw = ww.startTime + ww.duration;
                    if (xw < dw) continue;
                    const Sw = xw - Math.max(dw, ww.startTime),
                      Hw = ww.duration ? Sw / ww.duration * ww.forcedStyleAndLayoutDuration : 0;
                    Ow += Sw - Hw, Ww += Hw, Sw > Cw && (vw = ww.startTime < dw + sw ? "input-delay" : ww.startTime >= dw + sw + Kw ? "presentation-delay" : "processing-duration", ow = ww, Cw = Sw)
                  }
                }
                const Hw = ww.longAnimationFrameEntries.at(-1),
                  bw = Hw ? Hw.startTime + Hw.duration : 0;
                bw >= dw + sw + Kw && (Sw = xw - bw), ow && vw && (ww.longestScript = {
                  entry: ow,
                  subpart: vw,
                  intersectingDuration: Cw
                }), ww.totalScriptDuration = Ow, ww.totalStyleAndLayoutDuration = Ww, ww.totalPaintDuration = Sw, ww.totalUnattributedDuration = xw - dw - Ow - Ww - Sw
              })(mw), Object.assign(ww, {
                attribution: mw
              })
            })(dw))
          }), dw)
      };
    class fs {
      m;
      u;
      l(ww) {
        this.m?.(ww)
      }
    }
    const ps = [2500, 4e3];
    let Ts = 50;
    const Us = [];
    vs(["resource"], (ww => {
      for (const dw of ww) Us.push(dw), Us.length > Ts && Us.shift()
    }));
    const as = [800, 1800],
      As = ww => {
        document.prerendering ? Hs((() => As(ww))) : "complete" !== document.readyState ? addEventListener("load", (() => As(ww)), !0) : setTimeout(ww)
      },
      hs = "load_state",
      qs = "time_to_first_byte";
    var us = class {
        constructor(ww, dw) {
          this.corePushMeasurement = ww, this.webVitalConfig = dw
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ww;
          ! function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const xw = Gx(dw = Object.assign({}, dw), lx),
              sw = new WeakMap;
            xw.t = ww => {
                if (ww?.sources?.length) {
                  const xw = Ys(ww.sources),
                    Kw = xw?.node;
                  if (Kw) {
                    const ww = dw.generateTarget?.(Kw) ?? zx(Kw);
                    sw.set(xw, ww)
                  }
                }
              },
              function(ww) {
                let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const xw = Ks();
                ms(Ss((() => {
                  let sw, Kw = os("CLS", 0);
                  const ow = Gx(dw, lx),
                    vw = (xw, vw, Ow, Ww, Sw) => {
                      Kw = os("CLS", 0, xw, vw, Ow, Ww, Sw), ow.o = 0, sw = Bx(ww, Kw, Ds, dw.reportAllChanges)
                    },
                    Ow = function() {
                      let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      ow.o > Kw.value && (Kw.value = ow.o, Kw.entries = ow.i), sw(ww)
                    },
                    Ww = ww => {
                      Ow(!0), vw("soft-navigation", ww.navigationId, ww.interactionId, ww.name, ww.startTime)
                    },
                    Sw = ww => {
                      for (const dw of ww) "soft-navigation" !== dw.entryType ? ow.l(dw) : Ww(dw);
                      Ow()
                    },
                    Cw = ["layout-shift"];
                  Os(dw) && Cw.push("soft-navigation");
                  const Hw = vs(Cw, Sw);
                  Hw && (sw = Bx(ww, Kw, Ds, dw.reportAllChanges), xw.onHidden((() => {
                    Sw(Hw.takeRecords()), sw(!0)
                  })), Xx((() => {
                    vw("back-forward-cache", Kw.navigationId, Kw.navigationInteractionId, Kw.navigationURL, Zx()), Lx(sw)
                  })), setTimeout(sw))
                })))
              }((dw => {
                ww((ww => {
                  let dw = {};
                  if (ww.entries.length) {
                    const xw = ww.entries.reduce(((ww, dw) => ww.value > dw.value ? ww : dw));
                    if (xw?.sources?.length) {
                      const ww = Ys(xw.sources);
                      ww && (dw = {
                        largestShiftTarget: sw.get(ww),
                        largestShiftTime: xw.startTime,
                        largestShiftValue: xw.value,
                        largestShiftSource: ww,
                        largestShiftEntry: xw,
                        loadState: Qx(xw.startTime)
                      })
                    }
                  }
                  return Object.assign(ww, {
                    attribution: dw
                  })
                })(dw))
              }), dw)
          }((ww => {
            const {
              loadState: dw,
              largestShiftValue: xw,
              largestShiftTime: sw,
              largestShiftTarget: Kw
            } = ww.attribution, ow = this.buildInitialValues(ww);
            this.addIfPresent(ow, "largest_shift_value", xw), this.addIfPresent(ow, "largest_shift_time", sw);
            const vw = this.buildInitialContext(ww);
            this.addIfPresent(vw, hs, dw), this.addIfPresent(vw, "largest_shift_target", Kw), this.pushMeasurement(ow, vw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureFCP() {
          var ww;
          ! function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const xw = Gx(dw = Object.assign({}, dw), Cs);
            Os(dw) && (xw.u = new Map), ms((dw => {
              ww((ww => {
                let dw = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ww.value,
                  loadState: Qx(Zx())
                };
                if ("soft-navigation" !== ww.navigationType) {
                  if (ww.entries.length) {
                    const xw = kx(),
                      sw = ww.entries.at(-1);
                    if (xw) {
                      const Kw = xw.responseStart,
                        ow = xw.activationStart || 0,
                        vw = Math.max(0, Kw - ow);
                      dw = {
                        timeToFirstByte: vw,
                        firstByteToFCP: ww.value - vw,
                        loadState: Qx(ww.entries[0].startTime),
                        navigationEntry: xw,
                        fcpEntry: sw
                      }
                    }
                  }
                } else {
                  const sw = xw.u?.get(ww.navigationId);
                  sw && (dw = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ww.value,
                    loadState: "complete",
                    navigationEntry: sw
                  })
                }
                return Object.assign(ww, {
                  attribution: dw
                })
              })(dw))
            }), dw)
          }((ww => {
            const {
              firstByteToFCP: dw,
              timeToFirstByte: xw,
              loadState: sw
            } = ww.attribution, Kw = this.buildInitialValues(ww);
            this.addIfPresent(Kw, "first_byte_to_fcp", dw), this.addIfPresent(Kw, qs, xw);
            const ow = this.buildInitialContext(ww);
            this.addIfPresent(ow, hs, sw), this.pushMeasurement(Kw, ow)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureINP() {
          var ww;
          Es((ww => {
            var dw;
            const {
              interactionTime: xw,
              presentationDelay: sw,
              inputDelay: Kw,
              processingDuration: ow,
              nextPaintTime: vw,
              loadState: Ow,
              interactionTarget: Ww,
              interactionType: Sw,
              totalScriptDuration: Cw,
              totalStyleAndLayoutDuration: Hw,
              totalPaintDuration: bw,
              totalUnattributedDuration: mw,
              longestScript: Dw
            } = ww.attribution, Yw = this.buildInitialValues(ww);
            this.addIfPresent(Yw, "interaction_time", xw), this.addIfPresent(Yw, "presentation_delay", sw), this.addIfPresent(Yw, "input_delay", Kw), this.addIfPresent(Yw, "processing_duration", ow), this.addIfPresent(Yw, "next_paint_time", vw), this.addNumberIfDefined(Yw, "total_script_duration", Cw), this.addNumberIfDefined(Yw, "total_style_and_layout_duration", Hw), this.addNumberIfDefined(Yw, "total_paint_duration", bw), this.addNumberIfDefined(Yw, "total_unattributed_duration", mw), this.addNumberIfDefined(Yw, "longest_script_intersecting_duration", null === Dw || void 0 === Dw ? void 0 : Dw.intersectingDuration);
            const tw = this.buildInitialContext(ww);
            this.addIfPresent(tw, hs, Ow), this.addIfPresent(tw, "interaction_target", Ww), this.addIfPresent(tw, "interaction_type", Sw), this.addIfPresent(tw, "longest_script_subpart", null === Dw || void 0 === Dw ? void 0 : Dw.subpart), this.addIfPresent(tw, "longest_script_invoker_type", null === Dw || void 0 === Dw ? void 0 : Dw.entry.invokerType), (null === (dw = this.webVitalConfig) || void 0 === dw ? void 0 : dw.trackAttributionSources) && (this.addIfPresent(tw, "longest_script_invoker", null === Dw || void 0 === Dw ? void 0 : Dw.entry.invoker), this.addIfPresent(tw, "longest_script_source_url", null === Dw || void 0 === Dw ? void 0 : Dw.entry.sourceURL), this.addIfPresent(tw, "longest_script_source_function_name", null === Dw || void 0 === Dw ? void 0 : Dw.entry.sourceFunctionName), this.addIfPresent(tw, "longest_script_source_char_position", void 0 !== (null === Dw || void 0 === Dw ? void 0 : Dw.entry.sourceCharPosition) ? String(Dw.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Yw, tw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureLCP() {
          var ww;
          ! function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (dw = Object.assign({}, dw)).resourceBufferSize && (Ts = dw.resourceBufferSize);
            const xw = Gx(dw, fs),
              sw = new WeakMap;
            Os(dw) && (xw.u = new Map), xw.m = ww => {
                const xw = ww.element;
                if (xw) {
                  const Kw = dw.generateTarget?.(xw) ?? zx(xw);
                  sw.set(ww, Kw)
                } else ww.id && sw.set(ww, `#${ww.id}`)
              },
              function(ww) {
                let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  xw = !1;
                const sw = Os(dw);
                Hs((() => {
                  let Kw, ow = Ks(),
                    vw = os("LCP");
                  const Ow = Gx(dw, fs),
                    Ww = (sw, Ow, Ww, Sw, Cw) => {
                      vw = os("LCP", -1, sw, Ow, Ww, Sw, Cw), Kw = Bx(ww, vw, ps, dw.reportAllChanges), xw = !1, "soft-navigation" === sw && (ow = Ks(!0))
                    },
                    Sw = ww => {
                      Ow.u && ww.navigationId && Ws(Ow.u, ww), xw || Kw(!0), Ww("soft-navigation", ww.navigationId, ww.interactionId, ww.name, ww.startTime);
                      const dw = ww.getLargestInteractionContentfulPaint?.();
                      dw && Cw([dw])
                    },
                    Cw = ww => {
                      dw.reportAllChanges || sw || (ww = ww.slice(-1));
                      for (const dw of ww) {
                        if (!dw) continue;
                        if ("soft-navigation" === dw.entryType) {
                          Sw(dw);
                          continue
                        }
                        let ww = 0,
                          xw = [],
                          sw = dw.startTime;
                        if ("largest-contentful-paint" === dw.entryType) ww = Math.max(dw.startTime - gx(), 0), Ow.l(dw), xw = [dw];
                        else if ("interaction-contentful-paint" === dw.entryType) {
                          const Kw = dw;
                          if (!vw.navigationId) continue;
                          if ("interactionId" in Kw && Kw.interactionId != vw.navigationInteractionId) continue;
                          sw = Kw.largestContentfulPaint?.renderTime || 0, ww = Math.max(sw - dw.startTime, 0), Kw.largestContentfulPaint && (Ow.l(Kw.largestContentfulPaint), xw = [Kw.largestContentfulPaint])
                        }
                        sw < ow.firstHiddenTime && (vw.value = ww, vw.entries = xw, Kw())
                      }
                    },
                    Hw = ["largest-contentful-paint"];
                  sw && Hw.push("interaction-contentful-paint", "soft-navigation");
                  const bw = vs(Hw, Cw);
                  if (bw) {
                    Kw = Bx(ww, vw, ps, dw.reportAllChanges);
                    const ow = ["keydown", "click", "visibilitychange"],
                      Ow = ww => {
                        if (ww.isTrusted && !xw) {
                          const ww = vw.id;
                          Ps((() => {
                            if (!xw) {
                              if (!sw) {
                                bw.disconnect();
                                for (const ww of ow) removeEventListener(ww, Ow, {
                                  capture: !0
                                })
                              }
                              ww === vw.id && (xw = !0, Kw(!0))
                            }
                          }))
                        }
                      };
                    for (const ww of ow) addEventListener(ww, Ow, {
                      capture: !0
                    });
                    Xx((sw => {
                      Ww("back-forward-cache", vw.navigationId, vw.navigationInteractionId, vw.navigationURL, Zx()), Kw = Bx(ww, vw, ps, dw.reportAllChanges), Lx((() => {
                        vw.value = performance.now() - sw.timeStamp, xw = !0, Kw(!0)
                      }))
                    }))
                  }
                }))
              }((dw => {
                ww((ww => {
                  let dw = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ww.value
                  };
                  if (ww.entries.length) {
                    const Kw = ww.entries.at(-1),
                      ow = ww => ww.name === Kw.url && (ww.requestStart || ww.startTime) <= Kw.startTime,
                      vw = Kw.url && (Us.findLast(ow) || performance.getEntriesByType("resource").findLast(ow));
                    let Ow;
                    dw.target = sw.get(Kw), dw.lcpEntry = Kw, Kw.url && (dw.url = Kw.url), vw && (dw.lcpResourceEntry = vw);
                    let Ww = 0,
                      Sw = 0;
                    if ("soft-navigation" !== ww.navigationType ? (Ow = kx(), Ww = Ow?.activationStart ?? 0, Sw = Ow?.responseStart ?? 0) : (Ww = ww.navigationStartTime || 0, Ow = xw.u?.get(ww.navigationId)), Ow) {
                      const xw = Math.max(0, Sw - Ww),
                        sw = Math.max(xw, vw ? (vw.requestStart || vw.startTime) - Ww : 0),
                        Kw = Math.min(ww.value, Math.max(sw, vw ? vw.responseEnd - Ww : 0));
                      dw = {
                        ...dw,
                        timeToFirstByte: xw,
                        resourceLoadDelay: sw - xw,
                        resourceLoadDuration: Kw - sw,
                        elementRenderDelay: ww.value - Kw,
                        navigationEntry: Ow
                      }
                    }
                  }
                  return Object.assign(ww, {
                    attribution: dw
                  })
                })(dw))
              }), dw)
          }((ww => {
            var dw;
            const {
              elementRenderDelay: xw,
              resourceLoadDelay: sw,
              resourceLoadDuration: Kw,
              timeToFirstByte: ow,
              target: vw,
              url: Ow,
              lcpResourceEntry: Ww
            } = ww.attribution, Sw = this.buildInitialValues(ww);
            this.addIfPresent(Sw, "element_render_delay", xw), this.addIfPresent(Sw, "resource_load_delay", sw), this.addIfPresent(Sw, "resource_load_duration", Kw), this.addIfPresent(Sw, qs, ow);
            const Cw = this.buildInitialContext(ww);
            this.addIfPresent(Cw, "element", vw), (null === (dw = this.webVitalConfig) || void 0 === dw ? void 0 : dw.trackAttributionSources) && (this.addIfPresent(Cw, "resource_url", Ow), this.addIfPresent(Cw, "resource_delivery_type", null === Ww || void 0 === Ww ? void 0 : Ww.deliveryType), this.addIfPresent(Cw, "resource_initiator_type", null === Ww || void 0 === Ww ? void 0 : Ww.initiatorType)), this.pushMeasurement(Sw, Cw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureTTFB() {
          var ww;
          ! function(ww) {
            ! function(ww) {
              let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const xw = Os(dw);
              let sw = os("TTFB"),
                Kw = Bx(ww, sw, as, dw.reportAllChanges);
              As((() => {
                const ow = kx();
                if (ow) {
                  const vw = ow.responseStart;
                  sw.value = Math.max(vw - gx(), 0), sw.entries = [ow], Kw(!0), Xx((() => {
                    sw = os("TTFB", 0, "back-forward-cache", sw.navigationId, sw.navigationInteractionId, sw.navigationURL, Zx()), Kw = Bx(ww, sw, as, dw.reportAllChanges), Kw(!0)
                  })), xw && vs(["soft-navigation"], (xw => {
                    xw.forEach((xw => {
                      xw.navigationId && (sw = os("TTFB", 0, "soft-navigation", xw.navigationId, xw.interactionId, xw.name, xw.startTime), sw.entries = [xw], Kw = Bx(ww, sw, as, dw.reportAllChanges), Kw(!0))
                    }))
                  }), dw)
                }
              }))
            }((dw => {
              ww((ww => {
                const dw = ww.entries[0];
                let xw = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: dw
                };
                if (ww.entries.length && dw instanceof PerformanceNavigationTiming) {
                  const sw = dw.activationStart || 0,
                    Kw = Math.max((dw.workerStart || dw.fetchStart || 0) - sw, 0),
                    ow = Math.max(dw.domainLookupStart - sw, 0),
                    vw = Math.max(dw.connectStart - sw, 0),
                    Ow = Math.max(dw.connectEnd - sw, 0);
                  xw = {
                    waitingDuration: Kw,
                    cacheDuration: ow - Kw,
                    dnsDuration: vw - ow,
                    connectionDuration: Ow - vw,
                    requestDuration: ww.value - Ow,
                    navigationEntry: dw
                  }
                }
                return Object.assign(ww, {
                  attribution: xw
                })
              })(dw))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ww => {
            const {
              dnsDuration: dw,
              connectionDuration: xw,
              requestDuration: sw,
              waitingDuration: Kw,
              cacheDuration: ow
            } = ww.attribution, vw = this.buildInitialValues(ww);
            this.addIfPresent(vw, "dns_duration", dw), this.addIfPresent(vw, "connection_duration", xw), this.addIfPresent(vw, "request_duration", sw), this.addIfPresent(vw, "waiting_duration", Kw), this.addIfPresent(vw, "cache_duration", ow);
            const Ow = this.buildInitialContext(ww);
            this.pushMeasurement(vw, Ow)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        buildInitialValues(ww) {
          return {
            [ww.name.toLowerCase()]: ww.value,
            delta: ww.delta
          }
        }
        buildInitialContext(ww) {
          var dw;
          const xw = null !== (dw = dd("com.grafana.faro.lastNavigationId", Lw)) && void 0 !== dw ? dw : ux;
          return {
            id: ww.id,
            rating: ww.rating,
            navigation_type: ww.navigationType,
            navigation_entry_id: xw
          }
        }
        pushMeasurement(ww, dw) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ww
          }, {
            context: dw
          })
        }
        addIfPresent(ww, dw, xw) {
          xw && (ww[dw] = xw)
        }
        addNumberIfDefined(ww, dw, xw) {
          void 0 !== xw && (ww[dw] = xw)
        }
      },
      rs = class extends Kx {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ox
        }
        initialize() {
          this.logDebug("Initializing"), new us(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const ls = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function ks() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const dw of ww)
        if ("traceparent" === dw.name) {
          if (!ls.test(dw.description)) continue;
          const [, ww, xw] = dw.description.split("-");
          if (null != ww && null != xw) return {
            traceId: ww,
            spanId: xw
          };
          break
        }
    }

    function Qs(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: xw,
        monoNow: sw
      } = dw;
      return Math.min(xw, xw - (sw - ww))
    }

    function Rs(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [xw, sw] of Object.entries(dw)) {
        const dw = ww[xw];
        return null != dw && (Uw(sw) ? sw.includes(dw) : dw === sw)
      }
      return !0
    }

    function zs(ww) {
      const {
        connectEnd: dw,
        connectStart: xw,
        decodedBodySize: sw,
        domainLookupEnd: Kw,
        domainLookupStart: ow,
        duration: vw,
        encodedBodySize: Ow,
        fetchStart: Ww,
        initiatorType: Sw,
        name: Cw,
        nextHopProtocol: Hw,
        redirectEnd: bw,
        redirectStart: mw,
        renderBlockingStatus: Dw,
        requestStart: Yw,
        responseEnd: tw,
        responseStart: Mw,
        responseStatus: nw,
        secureConnectionStart: Vw,
        transferSize: Iw,
        workerStart: Nw
      } = ww;
      return {
        name: Cw,
        httpHost: Gs(Cw),
        duration: Fs(vw),
        tcpHandshakeTime: Fs(dw - xw),
        dnsLookupTime: Fs(Kw - ow),
        tlsNegotiationTime: Fs(dw - Vw),
        responseStatus: Fs(nw),
        redirectTime: Fs(bw - mw),
        requestTime: Fs(Mw - Yw),
        responseTime: Fs(tw - Mw),
        fetchTime: Fs(tw - Ww),
        serviceWorkerTime: Fs(Nw > 0 ? Ww - Nw : 0),
        decodedBodySize: Fs(sw),
        encodedBodySize: Fs(Ow),
        cacheHitStatus: function() {
          let ww = "fullLoad";
          0 === Iw ? sw > 0 && (ww = "cache") : null != nw ? 304 === nw && (ww = "conditionalFetch") : Ow > 0 && Iw < Ow && (ww = "conditionalFetch");
          return ww
        }(),
        renderBlockingStatus: Fs(Dw),
        protocol: Hw,
        initiatorType: Sw,
        visibilityState: document.visibilityState,
        ttfb: Fs(Mw - Yw),
        transferSize: Fs(Iw)
      }
    }

    function es(ww) {
      const {
        activationStart: dw,
        domComplete: xw,
        domContentLoadedEventEnd: sw,
        domContentLoadedEventStart: Kw,
        domInteractive: ow,
        fetchStart: vw,
        loadEventEnd: Ow,
        loadEventStart: Ww,
        responseStart: Sw,
        type: Cw
      } = ww, Hw = function() {
        var ww;
        return null != (null === (ww = performance.timing) || void 0 === ww ? void 0 : ww.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Hd(Hd({}, zs(ww)), {}, {
        pageLoadTime: Fs(xw - vw),
        documentParsingTime: Fs(Hw ? ow - Hw : null),
        domProcessingTime: Fs(xw - ow),
        domContentLoadHandlerTime: Fs(sw - Kw),
        onLoadTime: Fs(Ow - Ww),
        ttfb: Fs(Math.max(Sw - (null !== dw && void 0 !== dw ? dw : 0), 0)),
        type: Cw
      })
    }

    function Gs(ww) {
      try {
        return new URL(ww).host || ux
      } catch (dw) {
        return ux
      }
    }

    function Fs(ww) {
      return null == ww ? ux : "number" === typeof ww ? Math.round(ww > 0 ? ww : 0).toString() : ww.toString()
    }
    const Zs = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Xs(ww, dw, xw, sw, Kw, ow, vw) {
      try {
        var Ow = ww[ow](vw),
          Ww = Ow.value
      } catch (ww) {
        return void xw(ww)
      }
      Ow.done ? dw(Ww) : Promise.resolve(Ww).then(sw, Kw)
    }

    function Bs(ww) {
      return function() {
        var dw = this,
          xw = arguments;
        return new Promise((function(sw, Kw) {
          var ow = ww.apply(dw, xw);

          function vw(ww) {
            Xs(ow, sw, Kw, vw, Ow, "next", ww)
          }

          function Ow(ww) {
            Xs(ow, sw, Kw, vw, Ow, "throw", ww)
          }
          vw(void 0)
        }))
      }
    }
    const Ls = new Ix;
    var gs = class extends Kx {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ox
      }
      initialize() {
        var ww = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let dw = !1;
        const xw = () => {
          ! function(ww) {
            if ("complete" === document.readyState) ww();
            else {
              const dw = () => {
                "complete" === document.readyState && (ww(), document.removeEventListener("readystatechange", dw))
              };
              document.addEventListener("readystatechange", dw)
            }
          }(Bs((function*() {
            if (dw) return;
            const xw = ww.api.pushEvent,
              {
                faroNavigationId: sw
              } = yield function(ww) {
                let dw;
                const xw = new Promise((ww => {
                  dw = ww
                }));
                return new PerformanceObserver((xw => {
                  var sw;
                  const [Kw] = xw.getEntries();
                  if (null == Kw || Xw(Kw.name)) return;
                  const ow = Kw.toJSON();
                  let vw = ks(null === ow || void 0 === ow ? void 0 : ow.serverTiming);
                  const Ow = null !== (sw = dd("com.grafana.faro.lastNavigationId", Lw)) && void 0 !== sw ? sw : ux,
                    Ww = Hd(Hd({}, es(ow)), {}, {
                      faroNavigationId: Md(),
                      faroPreviousNavigationId: Ow
                    });
                  xd("com.grafana.faro.lastNavigationId", Ww.faroNavigationId, Lw), ww("faro.performance.navigation", Ww, void 0, {
                    spanContext: vw,
                    timestampOverwriteMs: Qs(ow.startTime)
                  }), dw(Ww)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), xw
              }(xw);
            dw || null == sw || function(ww, dw, xw, sw) {
              const Kw = sw.trackResources;
              new PerformanceObserver((sw => {
                const ow = sw.getEntries(),
                  vw = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Ow of ow) {
                  if (Xw(Ow.name)) continue;
                  null === xw || void 0 === xw || xw.notify({
                    type: "resource"
                  });
                  const sw = Ow.toJSON();
                  let ow = ks(null === sw || void 0 === sw ? void 0 : sw.serverTiming);
                  (null == Kw && Rs(sw, Zs) || Kw) && dw("faro.performance.resource", Hd(Hd({}, zs(sw)), {}, {
                    faroNavigationId: ww,
                    faroResourceId: Md()
                  }), void 0, {
                    spanContext: ow,
                    timestampOverwriteMs: Qs(sw.startTime, vw)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(sw, xw, Ls, ww.config)
          })))
        };
        this.cancelInitialization = () => {
          dw = !0, document.removeEventListener("prerenderingchange", xw)
        }, document.prerendering ? document.addEventListener("prerenderingchange", xw, {
          once: !0
        }) : xw()
      }
      destroy() {
        var ww;
        null === (ww = this.cancelInitialization) || void 0 === ww || ww.call(this), this.cancelInitialization = void 0
      }
    };
    const wK = "data-faro-user-action-name",
      dK = wK.replace(/-name$/, "-timeout"),
      xK = 1e3;

    function sK(ww) {
      return `data-${(ww.startsWith("data-")?ww.slice(5):ww).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function KK(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gd;
      if (void 0 === ww) return dw;
      let sw = NaN;
      try {
        sw = "string" === typeof ww && "" === ww.trim() ? NaN : Number(ww)
      } catch (Kw) {}
      return !Number.isFinite(sw) || sw <= 0 ? (xw(`initialActivityTimeout must be a finite number greater than zero; using ${dw} ms`), dw) : sw > 1e3 ? (xw(`initialActivityTimeout cannot exceed ${xK} ms; clamping to the maximum`), xK) : sw
    }

    function oK(ww, dw, xw) {
      return void 0 !== ww && window.clearTimeout(ww), window.setTimeout((() => {
        dw()
      }), xw)
    }

    function vK(ww) {
      return ww.type === Vx
    }
    let OK, WK;

    function SK() {
      return OK || (OK = new Ix), WK || (WK = new MutationObserver(((ww, dw) => {
        OK.notify({
          type: "dom-mutation"
        })
      })), WK.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), OK
    }
    const CK = "fetch",
      HK = "xhr";
    let bK, mK, DK, YK, tK = !1;

    function cK() {
      if (bK) return bK;

      function ww(ww) {
        bK.notify({
          type: nx,
          request: ww
        })
      }

      function dw(ww) {
        bK.notify({
          type: Vx,
          request: ww
        })
      }
      return bK = new Ix, tK || (! function(ww) {
        let {
          onRequestEnd: dw,
          onRequestStart: xw
        } = ww;
        DK || (DK = window.fetch);
        window.fetch = function() {
          var ww, sw;
          const Kw = null !== (ww = Bw(arguments[0])) && void 0 !== ww ? ww : "",
            ow = Xw(Kw),
            vw = (null !== (sw = arguments[1]) && void 0 !== sw ? sw : {}).method,
            Ow = Md();
          return ow || xw({
            url: Kw,
            method: vw,
            requestId: Ow,
            apiType: CK
          }), DK.apply(this, arguments).then((ww => (ow || dw({
            url: Kw,
            method: vw,
            requestId: Ow,
            apiType: CK
          }), ww))).catch((ww => {
            throw ow || dw({
              url: Kw,
              method: vw,
              requestId: Ow,
              apiType: CK
            }), ww
          }))
        }
      }({
        onRequestStart: ww,
        onRequestEnd: dw
      }), function(ww) {
        let {
          onRequestStart: dw,
          onRequestEnd: xw
        } = ww;
        mK || (mK = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ww = arguments[1],
            sw = Xw(ww),
            Kw = arguments[0],
            ow = Md();
          this.addEventListener("loadstart", (function() {
            sw || dw({
              url: ww,
              method: Kw,
              requestId: ow,
              apiType: HK
            })
          })), this.addEventListener("load", (function() {
            sw || xw({
              url: ww,
              method: Kw,
              requestId: ow,
              apiType: HK
            })
          })), this.addEventListener("error", (function() {
            sw || xw({
              url: ww,
              method: Kw,
              requestId: ow,
              apiType: HK
            })
          })), this.addEventListener("abort", (function() {
            sw || xw({
              url: ww,
              method: Kw,
              requestId: ow,
              apiType: HK
            })
          })), mK.apply(this, arguments)
        }
      }({
        onRequestStart: ww,
        onRequestEnd: dw
      }), tK = !0), bK
    }
    let MK, nK = !1;
    let VK = function(ww) {
      return ww[ww.Started = 0] = "Started", ww[ww.Halted = 1] = "Halted", ww[ww.Cancelled = 2] = "Cancelled", ww[ww.Ended = 3] = "Ended", ww
    }({});
    var IK = class {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ww, this.logDebug = dw, this.initialActivityTimeout = xw, this.http = cK(), this.dom = SK(), this.perf = (YK || (YK = new Ix), nK || (MK = Ls.subscribe((ww => {
          "resource" === ww.type && YK.notify({
            type: "resource-entry"
          })
        })), nK = !0), YK), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Ix).merge(this.http, this.dom, this.perf).takeWhile((() => [VK.Started, VK.Halted].includes(this.userAction.getState()))).filter((ww => !!(this.userAction.getState() !== VK.Halted || vK(ww) && this.runningRequests.has(ww.request.requestId)))).subscribe((ww => {
          (function(ww) {
            return ww.type === nx
          })(ww) && this.runningRequests.set(ww.request.requestId, ww.request), vK(ww) && this.runningRequests.delete(ww.request.requestId), vK(ww) ? this.userAction.getState() === VK.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ww => [VK.Ended, VK.Cancelled].includes(ww))).first().subscribe((() => this.cleanup())), this.startupTid = oK(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === VK.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === VK.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = oK(this.haltTid, (() => {
          this.userAction.getState() === VK.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ww, dw;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ww = this.allMonitorsSub) || void 0 === ww || ww.unsubscribe(), null === (dw = this.stateSub) || void 0 === dw || dw.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ww) {
        void 0 !== ww && window.clearTimeout(ww)
      }
    };

    function NK(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gd;
      var xw;
      const {
        api: sw,
        config: Kw,
        internalLogger: ow
      } = ww, vw = KK(null === (xw = Kw.userActionsInstrumentation) || void 0 === xw ? void 0 : xw.initialActivityTimeout, 100, dw);
      return {
        processUserEvent: function(ww) {
          var dw, xw;
          const ow = null !== (dw = null === (xw = Kw.userActionsInstrumentation) || void 0 === xw ? void 0 : xw.dataAttributeName) && void 0 !== dw ? dw : wK,
            vw = ww.target;
          if (!(vw instanceof Element)) return;
          const Ow = function(ww, dw) {
              let xw = ww;
              for (; xw;) {
                if (xw.hasAttribute(dw)) return xw;
                xw = xw.parentElement
              }
              return null
            }(vw, sK(ow)),
            Ww = function(ww, dw) {
              if (!ww) return;
              const xw = function(ww) {
                  return sK(ww).slice(5).replace(/-(.)/g, ((ww, dw) => dw.toUpperCase()))
                }(dw),
                sw = ww.dataset;
              for (const Kw in sw)
                if (Kw === xw) return sw[Kw]
            }(Ow, ow);
          if (!Ow || !Ww) return;
          const Sw = function(ww, dw) {
            const xw = ww.getAttribute(function(ww) {
              const dw = sK(ww);
              return dw.endsWith("-name") ? `${dw.slice(0,-5)}-timeout` : `${dw}-timeout`
            }(dw));
            return null === xw ? void 0 : Number(xw)
          }(Ow, ow);
          sw.startUserAction(Ww, {}, {
            triggerName: ww.type,
            initialActivityTimeout: Sw
          })
        },
        processUserActionStarted: function(ww, xw) {
          const sw = ww,
            Kw = KK(xw, vw, dw);
          new IK(sw, ow.debug, Kw).attach()
        }
      }
    }
    const PK = "user_action_start",
      yK = {
        Normal: "normal",
        Critical: "critical"
      };
    var EK = class {
        constructor() {
          this.buffer = []
        }
        addItem(ww) {
          this.buffer.push(ww)
        }
        flushBuffer(ww) {
          if (Tw(ww))
            for (const dw of this.buffer) ww(dw);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      fK = class extends Ix {
        constructor(ww) {
          let {
            name: dw,
            parentId: xw,
            trigger: sw,
            transports: Kw,
            attributes: ow,
            trackUserActionsExcludeItem: vw,
            importance: Ow = yK.Normal,
            pushEvent: Ww
          } = ww;
          super(), this.name = dw, this.attributes = ow, this.id = Md(), this.trigger = sw, this.parentId = null !== xw && void 0 !== xw ? xw : this.id, this.trackUserActionsExcludeItem = vw, this.importance = Ow, this._pushEvent = Ww, this._itemBuffer = new EK, this._transports = Kw, this._state = 0, this._start()
        }
        addItem(ww) {
          return 0 === this._state && (this._itemBuffer.addItem(ww), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = md(), this._startTimeMono = Dd())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((ww => {
            this._transports.execute(ww)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const ww = md(),
            dw = Dd() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ww => {
            if (function(ww, dw) {
                return (null === dw || void 0 === dw ? void 0 : dw(ww)) || "measurement" === ww.type && "web-vitals" === ww.payload.type
              }(ww, this.trackUserActionsExcludeItem)) return void this._transports.execute(ww);
            const dw = dx(dx({}, ww), {}, {
              payload: dx(dx({}, ww.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(dw)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", dx({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ww.toString(),
            userActionDuration: dw.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, rd(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: ww => (ww.action = {
              id: this.id,
              name: this.name
            }, ww)
          })
        }
        getState() {
          return this._state
        }
      };
    const JK = new Ix;

    function pK(ww, dw) {
      return !!ww && (0 === (null === ww || void 0 === ww ? void 0 : ww.getState()) && (ww.addItem(dw), !0))
    }
    var TK = class extends Kx {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ox
        }
        initialize() {
          const {
            processUserEvent: ww,
            processUserActionStarted: dw
          } = NK(Yw, (ww => this.logWarn(ww)));
          this._processUserEvent = ww, this._processKeydown = dw => {
            [" ", "Enter"].includes(dw.key) && ww(dw)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = JK.subscribe((ww => {
            let {
              type: xw,
              userAction: sw,
              initialActivityTimeout: Kw
            } = ww;
            "user_action_start" === xw && dw(sw, Kw)
          }))
        }
        destroy() {
          var ww;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ww = this._userActionSub) || void 0 === ww || ww.unsubscribe()
        }
      },
      UK = class extends Kx {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ox, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ww) {
          const dw = {
            blockedURI: ww.blockedURI,
            columnNumber: ww.columnNumber,
            disposition: ww.disposition,
            documentURI: ww.documentURI,
            effectiveDirective: ww.effectiveDirective,
            lineNumber: ww.lineNumber,
            originalPolicy: ww.originalPolicy,
            referrer: ww.referrer,
            sample: ww.sample,
            sourceFile: ww.sourceFile,
            statusCode: ww.statusCode,
            violatedDirective: ww.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", rd(dw))
        }
      };
    var iK = class extends Ix {
      constructor(ww, dw) {
        var xw, sw, Kw, ow;
        super(), this._tracking = !1, this.eventsObservable = ww, this._options = {
          inactivityMs: null !== (xw = null === dw || void 0 === dw ? void 0 : dw.inactivityMs) && void 0 !== xw ? xw : 100,
          drainTimeoutMs: null !== (sw = null === dw || void 0 === dw ? void 0 : dw.drainTimeoutMs) && void 0 !== sw ? sw : 1e4,
          isOperationStart: null !== (Kw = null === dw || void 0 === dw ? void 0 : dw.isOperationStart) && void 0 !== Kw ? Kw : () => {},
          isOperationEnd: null !== (ow = null === dw || void 0 === dw ? void 0 : dw.isOperationEnd) && void 0 !== ow ? ow : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ww => {
          var dw;
          this._lastEventTime = Dd(), null === (dw = this._currentEvents) || void 0 === dw || dw.push(ww);
          const xw = this._options.isOperationStart(ww);
          var sw;
          xw && (null === (sw = this._activeOperations) || void 0 === sw || sw.set(xw, !0));
          const Kw = this._options.isOperationEnd(ww);
          var ow;
          Kw && (null === (ow = this._activeOperations) || void 0 === ow || ow.delete(Kw));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Dd(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ww;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ww = this.hasActiveOperations() ? Dd() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ww
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = aK(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = aK(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(ww) {
        ww && clearTimeout(ww)
      }
    };

    function aK(ww, dw, xw) {
      return ww && clearTimeout(ww), ww = setTimeout((() => {
        dw()
      }), xw)
    }
    let AK;
    const jK = new Set,
      hK = new Map;
    let qK, uK, rK, lK, kK, QK, RK, zK, eK = !1;
    var GK = class extends Kx {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ox
      }
      initialize() {
        const ww = cK(),
          dw = SK(),
          xw = function() {
            function ww(ww, dw) {
              const xw = null !== dw && void 0 !== dw ? dw : location.href;
              xw !== uK && (qK.notify({
                type: "url-change",
                from: uK,
                to: xw,
                trigger: ww
              }), uK = xw)
            }
            if (qK || (qK = new Ix, uK = location.href), !eK)
              if ("navigation" in window && "NavigateEvent" in window) {
                RK = dw => {
                  try {
                    const xw = null === dw || void 0 === dw ? void 0 : dw.destination;
                    (null === xw || void 0 === xw ? void 0 : xw.sameDocument) && "string" === typeof xw.url && ww("navigate", xw.url)
                  } catch (xw) {}
                }, window.navigation.addEventListener("navigate", RK);
                const dw = window.NavigateEvent;
                dw && dw.prototype && "function" === typeof dw.prototype.intercept && (zK || (zK = dw.prototype.intercept), dw.prototype.intercept = function(dw) {
                  try {
                    const dw = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      xw = null === this || void 0 === this ? void 0 : this.destination;
                    dw && xw && !1 === xw.sameDocument && "string" === typeof xw.url && ww("navigate-intercept", xw.url)
                  } catch (xw) {}
                  return zK.call(this, dw)
                }), eK = !0
              } else rK || (rK = window.history.pushState), window.history.pushState = function() {
                for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
                const Kw = rK.apply(window.history, xw);
                return ww("pushState"), Kw
              }, lK || (lK = window.history.replaceState), window.history.replaceState = function() {
                for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
                const Kw = lK.apply(window.history, xw);
                return ww("replaceState"), Kw
              }, kK = () => ww("popstate"), QK = () => ww("hashchange"), window.addEventListener("popstate", kK), window.addEventListener("hashchange", QK), eK = !0;
            return qK
          }(),
          sw = (Kw = ["pointerdown", "keydown"], AK || (AK = new Ix), Kw.forEach((ww => {
            if (!jK.has(ww)) {
              const dw = () => {
                AK.notify({
                  type: "interaction",
                  name: ww
                })
              };
              window.addEventListener(ww, dw), jK.add(ww), hK.set(ww, dw)
            }
          })), AK);
        var Kw;
        const ow = new iK((new Ix).merge(ww, dw, xw), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ww => function(ww) {
            return ww.type === nx
          }(ww) ? ww.request.requestId : void 0,
          isOperationEnd: ww => function(ww) {
            return ww.type === Vx
          }(ww) ? ww.request.requestId : void 0
        });
        ow.filter((ww => "tracking-ended" === ww.message)).subscribe((ww => {
          var dw, xw;
          if ((null === (dw = ww.events) || void 0 === dw ? void 0 : dw.some((ww => "url-change" === ww.type))) && (null === (xw = ww.events) || void 0 === xw ? void 0 : xw.some((ww => "dom-mutation" === ww.type)))) {
            var sw;
            const dw = null === (sw = ww.events) || void 0 === sw ? void 0 : sw.find((ww => "url-change" === ww.type));
            Yw.api.pushEvent("faro.navigation", {
              fromUrl: null === dw || void 0 === dw ? void 0 : dw.from,
              toUrl: null === dw || void 0 === dw ? void 0 : dw.to,
              sameDocument: String(!0),
              duration: ww.duration
            })
          }
        })), sw.subscribe((() => {
          ow.startTracking()
        }))
      }
    };

    function FK() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const dw = [new TK, new qx, new rs, new vx, new rx, new GK];
      return !1 !== ww.enablePerformanceInstrumentation && dw.unshift(new gs), !1 !== ww.enableContentSecurityPolicyInstrumentation && dw.push(new UK), !1 !== ww.captureConsole && dw.push(new jx), dw
    }
    var ZK = xw(11082);
    let XK, BK;

    function LK() {
      const ww = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return XK === ww && BK || (BK = new ZK.UAParser(ww).getResult(), XK = ww), BK
    }
    const gK = () => {
        const {
          browser: ww,
          os: dw,
          ua: xw
        } = LK(), {
          name: sw,
          version: Kw
        } = ww, {
          name: ow,
          version: vw
        } = dw, Ow = navigator.language, Ww = xw.includes("Mobi"), Sw = function() {
          if (!sw || !Kw) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== sw && void 0 !== sw ? sw : ux,
            version: null !== Kw && void 0 !== Kw ? Kw : ux,
            os: `${null!==ow&&void 0!==ow?ow:ux} ${null!==vw&&void 0!==vw?vw:ux}`,
            userAgent: null !== xw && void 0 !== xw ? xw : ux,
            language: null !== Ow && void 0 !== Ow ? Ow : ux,
            mobile: Ww,
            brands: null !== Sw && void 0 !== Sw ? Sw : ux,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      wo = () => {
        const {
          name: ww,
          version: dw
        } = LK().os;
        if (!ww && !dw) return {};
        const xw = {};
        return ww && (xw.name = ww), dw && (xw.version = dw), {
          os: xw
        }
      };

    function xo(ww) {
      var dw, xw, sw;
      return {
        id: null !== (dw = null === (xw = Yw.config) || void 0 === xw || null === (xw = xw.sessionTracking) || void 0 === xw || null === (sw = xw.generateSessionId) || void 0 === sw ? void 0 : sw.call(xw)) && void 0 !== dw ? dw : Md(),
        attributes: ww
      }
    }
    const so = () => ({
      sdk: {
        name: "faro-web",
        version: ox
      }
    });
    var Ko = class extends sx {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let oo = function(ww) {
      return ww.EXCEPTION = "exception", ww.LOG = "log", ww.MEASUREMENT = "measurement", ww.TRACE = "trace", ww.EVENT = "event", ww
    }({});
    const vo = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Oo(ww, dw) {
      var xw, sw;
      if (void 0 === dw) return ww;
      if (void 0 === ww) return {
        resourceSpans: dw
      };
      const Kw = null === (xw = ww.resourceSpans) || void 0 === xw ? void 0 : xw[0];
      if (void 0 === Kw) return ww;
      const ow = (null === Kw || void 0 === Kw ? void 0 : Kw.scopeSpans) || [],
        vw = (null === dw || void 0 === dw || null === (sw = dw[0]) || void 0 === sw ? void 0 : sw.scopeSpans) || [];
      return dx(dx({}, ww), {}, {
        resourceSpans: [dx(dx({}, Kw), {}, {
          scopeSpans: [...ow, ...vw]
        })]
      })
    }

    function Wo(ww) {
      let dw = {
        meta: {}
      };
      return void 0 !== ww[0] && (dw.meta = ww[0].meta), ww.forEach((ww => {
        switch (ww.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const xw = vo[ww.type],
              sw = dw[xw];
            dw = dx(dx({}, dw), {}, {
              [xw]: void 0 === sw ? [ww.payload] : [...sw, ww.payload]
            });
            break
          }
          case "trace":
            dw = dx(dx({}, dw), {}, {
              traces: Oo(dw.traces, ww.payload.resourceSpans)
            })
        }
      })), dw
    }
    var So = class extends Ko {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ww, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ox
      }
      send(ww) {
        var dw;
        return this.unpatchedConsole[null !== (dw = this.options.level) && void 0 !== dw ? dw : Nx.DEBUG]("New event", Wo([ww]))
      }
    };
    const Co = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Ho = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      bo = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      mo = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Do = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Yo = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function to(ww) {
      let {
        weekday: dw,
        day: xw,
        month: sw,
        year: Kw,
        hour: ow,
        minute: vw,
        second: Ow
      } = ww;
      if (Kw < 1900 || xw < 1 || ow > 23 || vw > 59 || Ow > 60) return;
      const Ww = 60 === Ow,
        Sw = new Date(0);
      return Sw.setUTCFullYear(Kw, sw, xw), Sw.setUTCHours(ow, vw, Ww ? 59 : Ow, 0), Sw.getUTCDay() === dw && Sw.getUTCDate() === xw && Sw.getUTCMonth() === sw && Sw.getUTCFullYear() === Kw && Sw.getUTCHours() === ow && Sw.getUTCMinutes() === vw && Sw.getUTCSeconds() === (Ww ? 59 : Ow) ? Sw.getTime() + (Ww ? 1e3 : 0) : void 0
    }
    var co = class {
      constructor(ww) {
        this.options = ww, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ww = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const dw = this.sequence++;
        let xw = !1;
        return {
          deliver: function() {
            var xw = Bs((function*(xw) {
              const sw = ww.options.getNow();
              let Kw, ow = 0;
              for (;;) {
                var vw, Ow, Ww;
                const Sw = ww.options.retry.maxAttempts - ow,
                  Cw = yield ww.runAttempt((() => xw(Sw, ww.unloading)), ow > 0);
                if (ow += Cw.attemptsMade, "success" === Cw.kind) return {
                  kind: "success",
                  attempts: ow,
                  elapsedTimeMs: ww.options.getNow() - sw
                };
                if (Kw = Cw.failure, "terminal" === Cw.kind || ww.unloading) return {
                  kind: "terminal",
                  attempts: ow,
                  elapsedTimeMs: ww.options.getNow() - sw,
                  failure: Kw
                };
                if (ow >= ww.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: ow,
                  elapsedTimeMs: ww.options.getNow() - sw,
                  failure: Kw,
                  reason: "retries-exhausted"
                };
                if (null != Cw.retryAfterMs && Cw.retryAfterMs > ww.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: ow,
                  elapsedTimeMs: ww.options.getNow() - sw,
                  failure: Kw,
                  reason: "retry-after-too-long"
                };
                const Hw = Math.min(null !== (vw = Cw.retryAfterMs) && void 0 !== vw ? vw : ww.options.retry.initialBackoffMs * Math.pow(ww.options.retry.backoffMultiplier, ow - 1), ww.options.retry.maxBackoffMs);
                if (null === (Ow = (Ww = ww.options).onRetry) || void 0 === Ow || Ow.call(Ww, Hw, ow + 1), yield ww.waitForTurn(dw, Hw)) {
                  const dw = ww.options.retry.maxAttempts - ow,
                    Kw = yield ww.runAttempt((() => xw(dw, !0)));
                  return ow += Kw.attemptsMade, {
                    kind: "success" === Kw.kind ? "success" : "terminal",
                    attempts: ow,
                    elapsedTimeMs: ww.options.getNow() - sw,
                    failure: "success" === Kw.kind ? void 0 : Kw.failure
                  }
                }
              }
            }));
            return function(ww) {
              return xw.apply(this, arguments)
            }
          }(),
          release: () => {
            xw || (xw = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ww = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const dw of ww) dw.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((xw, sw) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const dw = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ww().then((ww => {
                dw(), xw(ww)
              }), (ww => {
                dw(), sw(ww)
              }))
            },
            isRedelivery: dw
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ww = this.options.getNow(),
            dw = this.attemptQueue.findIndex((dw => {
              let {
                isRedelivery: xw
              } = dw;
              return this.unloading || !xw || ww >= this.nextSendAt
            }));
          if (dw < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ww)));
          const [xw] = this.attemptQueue.splice(dw, 1);
          xw.isRedelivery && !this.unloading && (this.nextSendAt = ww + 1), xw.run()
        }
      }
      waitForTurn(ww, dw) {
        const xw = Math.min(dw * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((dw => {
          this.waiting.push({
            sequence: ww,
            readyAt: this.options.getNow() + xw,
            resolve: dw
          }), this.waiting.sort(((ww, dw) => ww.readyAt === dw.readyAt ? ww.sequence - dw.sequence : ww.readyAt - dw.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ww = this.waiting[0],
          dw = ww.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const dw = this.waiting.indexOf(ww);
          dw >= 0 && this.waiting.splice(dw, 1), ww.resolve(!1), this.scheduleNext()
        }), Math.max(0, dw - this.options.getNow()))
      }
    };

    function Mo(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if ({}.hasOwnProperty.call(ww, sw)) {
            if (dw.includes(sw)) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.includes(xw) || {}.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function no(ww) {
      const {
        size: dw,
        concurrency: xw
      } = ww, sw = [];
      let Kw = 0;
      const ow = () => {
        if (Kw < xw && sw.length) {
          const {
            producer: ww,
            resolve: dw,
            reject: xw
          } = sw.shift();
          Kw++, ww().then((ww => {
            Kw--, ow(), dw(ww)
          }), (ww => {
            Kw--, ow(), xw(ww)
          }))
        }
      };
      return {
        add: ww => {
          if (sw.length + Kw >= dw) throw new Error("Task buffer full");
          return new Promise(((dw, xw) => {
            sw.push({
              producer: ww,
              resolve: dw,
              reject: xw
            }), ow()
          }))
        }
      }
    }
    const Vo = ["headers"],
      Io = ["keepalive", "signal"],
      No = new Set([408, 425, 429, 500, 502, 503, 504]),
      Po = new Set([429, 503]);
    let yo = 0,
      Eo = 0;
    var fo = class extends Error {};
    var Jo = class extends Ko {
      constructor(ww) {
        var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw;
        super(), this.options = ww, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ox, this.pendingCustomSends = 0, this.getNow = null !== (dw = ww.getNow) && void 0 !== dw ? dw : Date.now, this.requestTimeoutMs = null !== (xw = ww.requestTimeoutMs) && void 0 !== xw ? xw : 1e4, this.compressionEnabled = null !== (sw = ww.requestCompression) && void 0 !== sw && sw && "undefined" !== typeof CompressionStream, ww.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new co({
          bufferSize: null !== (Kw = ww.bufferSize) && void 0 !== Kw ? Kw : 30,
          concurrency: null !== (ow = ww.concurrency) && void 0 !== ow ? ow : 5,
          retry: {
            maxAttempts: null !== (vw = null === (Ow = ww.retry) || void 0 === Ow ? void 0 : Ow.maxAttempts) && void 0 !== vw ? vw : 3,
            initialBackoffMs: null !== (Ww = null !== (Sw = null === (Cw = ww.retry) || void 0 === Cw ? void 0 : Cw.initialBackoffMs) && void 0 !== Sw ? Sw : ww.defaultRateLimitBackoffMs) && void 0 !== Ww ? Ww : 1e3,
            maxBackoffMs: null !== (Hw = null === (bw = ww.retry) || void 0 === bw ? void 0 : bw.maxBackoffMs) && void 0 !== Hw ? Hw : 3e4,
            backoffMultiplier: null !== (mw = null === (Dw = ww.retry) || void 0 === Dw ? void 0 : Dw.backoffMultiplier) && void 0 !== mw ? mw : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Yw = ww.getRandom) && void 0 !== Yw ? Yw : Math.random,
          onRetry: (ww, dw) => {
            this.logDebug(`Retrying failed request after ${ww}ms. Attempt ${dw}.`)
          }
        }), this.customPromiseBuffer = no({
          size: null !== (tw = ww.bufferSize) && void 0 !== tw ? tw : 30,
          concurrency: null !== (Mw = ww.concurrency) && void 0 !== Mw ? Mw : 5
        }), this.defaultPromiseBuffer = {
          add: ww => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ww);
            const dw = this.deliveryQueue.reserve();
            if (!dw) throw new Error("Task buffer full");
            return this.runBufferedTask(dw, ww)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ww => {
          ww.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ww) {
        var dw = this;
        return Bs((function*() {
          const xw = dw.promiseBuffer;
          if (xw !== dw.defaultPromiseBuffer || xw.add !== dw.defaultBufferAdd) {
            dw.pendingCustomSends++;
            try {
              yield xw.add((() => dw.deliver(ww)))
            } catch (sw) {
              dw.logError("Permanent delivery failure", {
                error: sw,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              dw.pendingCustomSends--
            }
          } else yield dw.deliver(ww)
        }))()
      }
      runBufferedTask(ww, dw) {
        return Bs((function*() {
          let xw;
          try {
            return yield ww.deliver(Bs((function*() {
              return xw = yield dw(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), xw
          } finally {
            ww.release()
          }
        }))()
      }
      deliver(ww) {
        var dw = this;
        return Bs((function*() {
          const xw = dw.deliveryQueue.reserve();
          if (xw) try {
            const sw = yield dw.prepareRequest(ww), Kw = yield xw.deliver(((ww, xw) => dw.performAttempt(sw, ww, xw)));
            "terminal" === Kw.kind && dw.logError("retries-exhausted" === Kw.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Hd(Hd({}, Kw.failure), {}, {
              reason: Kw.reason,
              attempts: Kw.attempts,
              elapsedTimeMs: Kw.elapsedTimeMs
            }))
          } catch (sw) {
            dw.logError("Permanent delivery failure", {
              error: sw,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            xw.release()
          } else dw.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var ww;
        return [this.options.url].concat(null !== (ww = this.config.ignoreUrls) && void 0 !== ww ? ww : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(ww) {
        var dw = this;
        return Bs((function*() {
          var xw, sw;
          const Kw = Wo(ww),
            ow = null === (xw = Kw.meta.session) || void 0 === xw ? void 0 : xw.id,
            vw = JSON.stringify(Kw),
            Ow = null !== (sw = dw.options.requestOptions) && void 0 !== sw ? sw : {},
            {
              headers: Ww = {}
            } = Ow,
            Sw = Mo(Ow, Vo),
            {
              keepalive: Cw,
              signal: Hw
            } = Sw,
            bw = Mo(Sw, Io),
            mw = {};
          for (const [ww, dw] of Object.entries(Ww)) mw[ww] = "function" === typeof dw ? yield dw(): dw;
          let Dw = vw,
            Yw = function(ww) {
              return "undefined" === typeof TextEncoder ? ww.length : (new TextEncoder).encode(ww).byteLength
            }(vw);
          const tw = {};
          return dw.compressionEnabled && (Dw = yield dw.compress(vw), Yw = Dw.size, tw["Content-Encoding"] = "gzip"), {
            bodySize: Yw,
            sessionId: ow,
            requestInit: Hd({
              method: "POST",
              headers: Hd(Hd(Hd(Hd(Hd({
                "Content-Type": "application/json"
              }, tw), mw), dw.options.apiKey ? {
                "x-api-key": dw.options.apiKey
              } : {}), ow ? {
                "x-faro-session-id": ow
              } : {}), {}, {
                "Idempotency-Key": Md(20)
              }),
              body: Dw
            }, bw)
          }
        }))()
      }
      performAttempt(ww, dw, xw) {
        var sw = this;
        return Bs((function*() {
          var Kw;
          const ow = null === (Kw = sw.options.requestOptions) || void 0 === Kw ? void 0 : Kw.signal;
          if (null === ow || void 0 === ow ? void 0 : ow.aborted) return {
            kind: "terminal",
            failure: {
              error: ow.reason
            },
            attemptsMade: 0
          };
          let vw = 0;
          try {
            var Ow;
            const Kw = yield sw.fetchWithKeepaliveFallback(ww.requestInit, ww.bodySize, !!xw || (null === (Ow = sw.options.requestOptions) || void 0 === Ow ? void 0 : Ow.keepalive), dw, (() => vw++));
            if (sw.handleResponse(Kw, ww.sessionId), Kw.status >= 200 && Kw.status < 300) return {
              kind: "success",
              attemptsMade: vw
            };
            const ow = {
              status: Kw.status
            };
            return !No.has(Kw.status) || xw ? {
              kind: "terminal",
              failure: ow,
              attemptsMade: vw
            } : {
              kind: "retry",
              failure: ow,
              attemptsMade: vw,
              retryAfterMs: Po.has(Kw.status) ? sw.getRetryAfterDelayMs(Kw) : void 0
            }
          } catch (Ww) {
            const ww = {
              error: Ww
            };
            return (null === ow || void 0 === ow ? void 0 : ow.aborted) || !sw.isFetchNetworkError(Ww) || xw ? {
              kind: "terminal",
              failure: ww,
              attemptsMade: vw
            } : {
              kind: "retry",
              failure: ww,
              attemptsMade: vw
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ww, dw, xw, sw, Kw) {
        var ow = this;
        return Bs((function*() {
          const vw = ow.getNow(),
            Ow = ow.reserveKeepalive(dw, xw);
          try {
            return yield ow.fetchWithTimeout(Hd(Hd({}, ww), {}, {
              keepalive: Ow.keepalive
            }), ow.requestTimeoutMs, Kw)
          } catch (Sw) {
            var Ww;
            if (Ow.keepalive && sw > 1 && ow.isFetchNetworkError(Sw) && !(Sw instanceof fo) && !(null === (Ww = ow.options.requestOptions) || void 0 === Ww || null === (Ww = Ww.signal) || void 0 === Ww ? void 0 : Ww.aborted)) {
              ow.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const dw = ow.requestTimeoutMs - (ow.getNow() - vw);
              return ow.fetchWithTimeout(Hd(Hd({}, ww), {}, {
                keepalive: !1
              }), dw, Kw)
            }
            throw Sw
          } finally {
            Ow.release()
          }
        }))()
      }
      fetchWithTimeout(ww, dw, xw) {
        var sw = this;
        return Bs((function*() {
          var Kw;
          const ow = null === (Kw = sw.options.requestOptions) || void 0 === Kw ? void 0 : Kw.signal;
          if (sw.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return xw(), fetch(sw.options.url, Hd(Hd({}, ww), {}, {
            signal: ow
          }));
          if (dw <= 0) throw new fo("Request timed out");
          const vw = new AbortController,
            Ow = () => vw.abort(null === ow || void 0 === ow ? void 0 : ow.reason);
          null === ow || void 0 === ow || ow.addEventListener("abort", Ow, {
            once: !0
          });
          let Ww = !1;
          const Sw = setTimeout((() => {
            Ww = !0, vw.abort()
          }), dw);
          try {
            return xw(), yield fetch(sw.options.url, Hd(Hd({}, ww), {}, {
              signal: vw.signal
            }))
          } catch (Cw) {
            if (Ww && !(null === ow || void 0 === ow ? void 0 : ow.aborted)) throw new fo("Request timed out");
            throw Cw
          } finally {
            clearTimeout(Sw), null === ow || void 0 === ow || ow.removeEventListener("abort", Ow)
          }
        }))()
      }
      getRetryAfterDelayMs(ww) {
        const dw = ww.headers.get("Retry-After");
        if (!dw) return;
        if (/^\d+$/.test(dw)) {
          const ww = 1e3 * Number(dw);
          return Number.isFinite(ww) ? ww : Number.POSITIVE_INFINITY
        }
        const xw = this.getNow(),
          sw = function(ww, dw) {
            const xw = Co.exec(ww);
            if (xw) {
              const [, ww, dw, sw, Kw, ow, vw, Ow] = xw;
              return to({
                weekday: mo.indexOf(ww),
                day: Number(dw),
                month: Yo.indexOf(sw),
                year: Number(Kw),
                hour: Number(ow),
                minute: Number(vw),
                second: Number(Ow)
              })
            }
            const sw = Ho.exec(ww);
            if (sw) {
              const [, ww, xw, vw, Ow, Ww, Sw, Cw] = sw, Hw = new Date(dw);
              if (Number.isNaN(Hw.getTime())) return;
              const bw = Hw.getUTCFullYear();
              let mw = 100 * Math.floor(bw / 100) + Number(Ow);
              mw < bw && (mw += 100);
              const Dw = Yo.indexOf(vw),
                Yw = {
                  month: Dw,
                  day: Number(xw),
                  hour: Number(Ww),
                  minute: Number(Sw),
                  second: Number(Cw),
                  millisecond: 0
                },
                tw = {
                  month: Hw.getUTCMonth(),
                  day: Hw.getUTCDate(),
                  hour: Hw.getUTCHours(),
                  minute: Hw.getUTCMinutes(),
                  second: Hw.getUTCSeconds(),
                  millisecond: Hw.getUTCMilliseconds()
                };
              return (mw > bw + 50 || mw === bw + 50 && (ow = tw, ((Kw = Yw).month - ow.month || Kw.day - ow.day || Kw.hour - ow.hour || Kw.minute - ow.minute || Kw.second - ow.second || Kw.millisecond - ow.millisecond) > 0)) && (mw -= 100), to({
                weekday: Do.indexOf(ww),
                day: Number(xw),
                month: Dw,
                year: mw,
                hour: Number(Ww),
                minute: Number(Sw),
                second: Number(Cw)
              })
            }
            var Kw, ow;
            const vw = bo.exec(ww);
            if (!vw) return;
            const [, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw] = vw;
            return to({
              weekday: mo.indexOf(Ow),
              day: Number(null !== Sw && void 0 !== Sw ? Sw : Cw),
              month: Yo.indexOf(Ww),
              year: Number(Dw),
              hour: Number(Hw),
              minute: Number(bw),
              second: Number(mw)
            })
          }(dw, xw);
        return null == sw ? void 0 : Math.max(0, sw - xw)
      }
      reserveKeepalive(ww, dw) {
        if (!1 === dw || ww > 6e4 || yo + ww > 6e4 || Eo >= 9) return {
          keepalive: !1,
          release: Gd
        };
        yo += ww, Eo++;
        let xw = !1;
        return {
          keepalive: !0,
          release: () => {
            xw || (xw = !0, yo -= ww, Eo--)
          }
        }
      }
      handleResponse(ww, dw) {
        202 === ww.status && "invalid" === ww.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), dw), ww.text().catch(Gd)
      }
      isFetchNetworkError(ww) {
        return ww instanceof TypeError || ww instanceof fo || ww instanceof DOMException && "AbortError" === ww.name
      }
      compress(ww) {
        return Bs((function*() {
          const dw = [],
            xw = new ReadableStream({
              start(dw) {
                dw.enqueue((new TextEncoder).encode(ww)), dw.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ww,
              value: sw
            } = yield xw.read();
            if (ww) return new Blob(dw);
            dw.push(sw)
          }
        }))()
      }
      extendFaroSession(ww, dw, xw) {
        var sw, Kw;
        const ow = ww.sessionTracking;
        if (!(null === ow || void 0 === ow ? void 0 : ow.enabled)) return void dw("Session expired.");
        const {
          fetchUserSession: vw,
          storeUserSession: Ow
        } = ed(ow), Ww = null === (sw = this.metas.value.session) || void 0 === sw ? void 0 : sw.id, Sw = null === (Kw = vw()) || void 0 === Kw ? void 0 : Kw.sessionId;
        xw && xw === Ww && xw === Sw ? (Ud({
          fetchUserSession: vw,
          storeUserSession: Ow
        })({
          forceSessionExtend: !0
        }), dw("Session expired; created new session.")) : dw("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const po = () => {
      const ww = window.k6;
      return {
        k6: Hd({
          isK6Browser: !0
        }, (null === ww || void 0 === ww ? void 0 : ww.testRunId) && {
          testRunId: null === ww || void 0 === ww ? void 0 : ww.testRunId
        })
      }
    };
    let To, Uo;

    function io() {
      let {
        generatePageId: ww,
        initialPageMeta: dw
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const xw = location.href;
        return Tw(ww) && To !== xw && (To = xw, Uo = ww(location)), {
          page: Hd(Hd({
            url: xw
          }, Uo ? {
            id: Uo
          } : {}), dw)
        }
      }
    }

    function ao() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xx,
        dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const xw = Zd;
      return dw > 0 && (xw.error = dw >= 1 ? function() {
        for (var dw = arguments.length, sw = new Array(dw), Kw = 0; Kw < dw; Kw++) sw[Kw] = arguments[Kw];
        ww.error(`${xw.prefix}\n`, ...sw)
      } : Gd, xw.warn = dw >= 2 ? function() {
        for (var dw = arguments.length, sw = new Array(dw), Kw = 0; Kw < dw; Kw++) sw[Kw] = arguments[Kw];
        ww.warn(`${xw.prefix}\n`, ...sw)
      } : Gd, xw.info = dw >= 3 ? function() {
        for (var dw = arguments.length, sw = new Array(dw), Kw = 0; Kw < dw; Kw++) sw[Kw] = arguments[Kw];
        ww.info(`${xw.prefix}\n`, ...sw)
      } : Gd, xw.debug = dw >= 4 ? function() {
        for (var dw = arguments.length, sw = new Array(dw), Kw = 0; Kw < dw; Kw++) sw[Kw] = arguments[Kw];
        ww.debug(`${xw.prefix}\n`, ...sw)
      } : Gd), xw
    }
    const Ao = "faro",
      jo = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      ho = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function qo(ww) {
      var dw, xw, Kw, ow, vw, Ow;
      const Ww = [],
        Cw = ao(ww.unpatchedConsole, ww.internalLoggerLevel);
      ww.transports ? ((ww.url || ww.apiKey) && Cw.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Ww.push(...ww.transports)) : ww.url ? Ww.push(new Jo({
        url: ww.url,
        apiKey: ww.apiKey,
        requestCompression: ww.requestCompression
      })) : Cw.error('either "url" or "transports" must be defined');
      const {
        dedupe: Hw = !0,
        eventDomain: bw = sw,
        globalObjectKey: mw = Ao,
        instrumentations: Dw = FK(),
        internalLoggerLevel: Yw = Xd,
        isolate: tw = !1,
        logArgsSerializer: Mw = Ax,
        metas: nw = ro(ww),
        paused: Vw = !1,
        preventGlobalExposure: Iw = !1,
        unpatchedConsole: Nw = xx,
        url: Pw,
        experimental: yw
      } = ww, Ew = Mo(ww, ho), fw = null !== (dw = null === yw || void 0 === yw ? void 0 : yw.trackNavigation) && void 0 !== dw && dw, Jw = {
        dataAttributeName: sK(null !== (xw = null === (Kw = ww.userActionsInstrumentation) || void 0 === Kw ? void 0 : Kw.dataAttributeName) && void 0 !== xw ? xw : wK),
        excludeItem: null === (ow = ww.userActionsInstrumentation) || void 0 === ow ? void 0 : ow.excludeItem,
        initialActivityTimeout: KK(null === (vw = ww.userActionsInstrumentation) || void 0 === vw ? void 0 : vw.initialActivityTimeout, 100, (ww => Cw.warn(ww)))
      };
      return Hd(Hd({}, Ew), {}, {
        batching: Hd(Hd({}, jo), ww.batching),
        dedupe: Hw,
        globalObjectKey: mw,
        instrumentations: uo(Dw, ww),
        internalLoggerLevel: Yw,
        isolate: tw,
        logArgsSerializer: Mw,
        metas: nw,
        parseStacktrace: Mx,
        paused: Vw,
        preventGlobalExposure: Iw,
        transports: Ww,
        unpatchedConsole: Nw,
        eventDomain: bw,
        ignoreUrls: [...null !== (Ow = ww.ignoreUrls) && void 0 !== Ow ? Ow : [], ...Pw ? [Pw] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Hd(Hd(Hd({}, Sw), ww.sessionTracking), ko({
          trackGeolocation: ww.trackGeolocation,
          sessionTracking: ww.sessionTracking
        })),
        userActionsInstrumentation: Jw,
        experimental: {
          trackNavigation: fw
        }
      })
    }

    function uo(ww, dw) {
      let {
        experimental: xw
      } = dw;
      var sw;
      const Kw = null !== (sw = null === xw || void 0 === xw ? void 0 : xw.trackNavigation) && void 0 !== sw && sw;
      return ww.filter((ww => !("@grafana/faro-web-sdk:instrumentation-navigation" === ww.name && !Kw)))
    }

    function ro(ww) {
      var dw, xw, sw;
      const {
        page: Kw,
        generatePageId: ow
      } = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.pageTracking) && void 0 !== dw ? dw : {}, vw = [gK, wo, io({
        generatePageId: ow,
        initialPageMeta: Kw
      }), ...null !== (xw = ww.metas) && void 0 !== xw ? xw : [], so];
      return pw(null === (sw = window) || void 0 === sw ? void 0 : sw.k6) ? [...vw, po] : vw
    }

    function ko(ww) {
      let {
        trackGeolocation: dw,
        sessionTracking: xw
      } = ww;
      var sw;
      const Kw = {};
      return fw(dw) && (Kw.geoLocationTrackingEnabled = dw), Fw(Kw) ? {} : {
        session: Hd(Hd({}, null !== (sw = null === xw || void 0 === xw ? void 0 : xw.session) && void 0 !== sw ? sw : {}), {}, {
          overrides: Kw
        })
      }
    }
    const Qo = new WeakSet;

    function Ro(ww) {
      return Qo.add(ww), ww
    }

    function zo(ww, dw) {
      if (ww.capture) return Ro(ww.capture(dw));
      const xw = Ro(ww.value);
      return null === dw || void 0 === dw || dw(), xw
    }

    function eo(ww) {
      const dw = `__faroBundleId_${ww}`,
        xw = null === Cw || void 0 === Cw ? void 0 : Cw[dw];
      if ("string" === typeof xw && "" !== xw) return xw;
      const sw = "undefined" !== typeof window ? window[dw] : void 0;
      return "string" === typeof sw && "" !== sw ? sw : void 0
    }

    function Go(ww) {
      var dw, xw;
      const sw = ww.config.app.name,
        Kw = sw ? function(ww) {
          return null === Cw || void 0 === Cw ? void 0 : Cw[`__faroGitHash_${ww}`]
        }(sw) : void 0,
        ow = {
          sdk: {
            version: ox,
            name: "faro"
          },
          app: dx({
            bundleId: sw && eo(sw)
          }, void 0 !== Kw ? {
            gitHash: Kw
          } : {})
        },
        vw = null === (dw = ww.config.sessionTracking) || void 0 === dw ? void 0 : dw.session;
      vw && ww.api.setSession(vw), ww.config.app && (ow.app = dx(dx({}, ww.config.app), ow.app)), ww.config.user && (ow.user = ww.config.user), ww.config.view && (ow.view = ww.config.view), ww.metas.add(ow, ...null !== (xw = ww.config.metas) && void 0 !== xw ? xw : [])
    }
    var Fo = class {
      constructor(ww, dw) {
        var xw, sw;
        this.signalBuffer = [], this.itemLimit = null !== (xw = null === dw || void 0 === dw ? void 0 : dw.itemLimit) && void 0 !== xw ? xw : 50, this.sendTimeout = null !== (sw = null === dw || void 0 === dw ? void 0 : dw.sendTimeout) && void 0 !== sw ? sw : 250, this.paused = (null === dw || void 0 === dw ? void 0 : dw.paused) || !1, this.sendFn = ww, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(ww) {
        this.paused || (this.signalBuffer.push(ww), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(ww) {
        const dw = new Map;
        return ww.forEach((ww => {
          const xw = JSON.stringify(ww.meta);
          let sw = dw.get(xw);
          sw = void 0 === sw ? [ww] : [...sw, ww], dw.set(xw, sw)
        })), Array.from(dw.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ww = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ww).forEach(this.sendFn)
        } catch (dw) {
          throw this.signalBuffer = [...ww, ...this.signalBuffer], this.trimBufferToLimit(), dw
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Zo(ww, dw, xw, sw) {
      var Kw;
      dw.debug("Initializing transports");
      const ow = [];
      let vw = [];
      const Ow = ww => {
        let dw = ww;
        for (const sw of vw) {
          const ww = dw.map(sw).filter(Boolean);
          if (0 === ww.length) return [];
          dw = Xo(ww, xw)
        }
        return dw
      };
      let Ww;
      (null === (Kw = xw.batching) || void 0 === Kw ? void 0 : Kw.enabled) && (Ww = new Fo((ww => {
        const xw = Ow(ww);
        if (0 !== xw.length)
          for (const sw of ow) dw.debug(`Transporting item using ${sw.name}\n`, xw), sw.isBatched() && sw.send(xw)
      }), {
        sendTimeout: xw.batching.sendTimeout,
        itemLimit: xw.batching.itemLimit,
        paused: xw.paused
      }));
      return {
        add: function() {
          dw.debug("Adding transports");
          for (var Kw = arguments.length, vw = new Array(Kw), Ow = 0; Ow < Kw; Ow++) vw[Ow] = arguments[Ow];
          vw.forEach((Kw => {
            dw.debug(`Adding "${Kw.name}" transport`), ow.some((ww => ww === Kw)) ? dw.warn(`Transport ${Kw.name} is already added`) : (Kw.unpatchedConsole = ww, Kw.internalLogger = dw, Kw.config = xw, Kw.metas = sw, ow.push(Kw))
          }))
        },
        addBeforeSendHooks: function() {
          dw.debug("Adding beforeSendHooks\n", vw);
          for (var ww = arguments.length, xw = new Array(ww), sw = 0; sw < ww; sw++) xw[sw] = arguments[sw];
          xw.forEach((ww => {
            ww && vw.push(ww)
          }))
        },
        getBeforeSendHooks: () => [...vw],
        execute: ww => {
          var Kw;
          if (!xw.paused && Rd(sw).shouldCapture()) {
            if (Hw = ww.meta, !Qo.has(Hw)) {
              var vw, Sw, Cw;
              const dw = null === (vw = sw.value.session) || void 0 === vw ? void 0 : vw.id,
                Kw = zo(sw);
              if (xw.paused) return;
              const ow = dx({}, ww.meta);
              (null === (Sw = ow.session) || void 0 === Sw ? void 0 : Sw.id) === dw && (null === (Cw = Kw.session) || void 0 === Cw ? void 0 : Cw.id) !== dw && (void 0 === Kw.session ? delete ow.session : ow.session = Kw.session), ww = dx(dx({}, ww), {}, {
                meta: Ro(ow)
              })
            }
            var Hw;
            (null === (Kw = xw.batching) || void 0 === Kw ? void 0 : Kw.enabled) && (null === Ww || void 0 === Ww || Ww.addItem(ww)), (ww => {
              var sw;
              if ((null === (sw = xw.batching) || void 0 === sw ? void 0 : sw.enabled) && ow.every((ww => ww.isBatched()))) return;
              const [Kw] = Ow([ww]);
              if (void 0 !== Kw)
                for (const Ow of ow) {
                  var vw;
                  dw.debug(`Transporting item using ${Ow.name}\n`, Kw), Ow.isBatched() ? (null === (vw = xw.batching) || void 0 === vw ? void 0 : vw.enabled) || Ow.send([Kw]) : Ow.send(Kw)
                }
            })(ww)
          }
        },
        isPaused: () => xw.paused,
        pause: () => {
          dw.debug("Pausing transports"), null === Ww || void 0 === Ww || Ww.pause(), xw.paused = !0
        },
        remove: function() {
          dw.debug("Removing transports");
          for (var ww = arguments.length, xw = new Array(ww), sw = 0; sw < ww; sw++) xw[sw] = arguments[sw];
          xw.forEach((ww => {
            dw.debug(`Removing "${ww.name}" transport`);
            const xw = ow.indexOf(ww); - 1 !== xw ? ow.splice(xw, 1) : dw.warn(`Transport "${ww.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ww = arguments.length, xw = new Array(ww), sw = 0; sw < ww; sw++) xw[sw] = arguments[sw];
          dw.debug("Removing beforeSendHooks"), vw = vw.filter((ww => !xw.includes(ww)))
        },
        get transports() {
          return [...ow]
        },
        unpause: () => {
          dw.debug("Unpausing transports"), null === Ww || void 0 === Ww || Ww.start(), xw.paused = !1
        }
      }
    }

    function Xo(ww, dw) {
      if (dw.preserveOriginalError)
        for (const xw of ww) "exception" === xw.type && delete xw.payload.originalError;
      return ww
    }
    let Bo = xx;

    function Lo(ww) {
      var dw;
      return Bo = null !== (dw = ww.unpatchedConsole) && void 0 !== dw ? dw : Bo, Bo
    }
    let go, wv = Zd;

    function dv(ww, dw) {
      return wv = ao(ww, dw.internalLoggerLevel), wv
    }

    function xv(ww) {
      let {
        internalLogger: dw,
        config: xw,
        metas: sw,
        transports: Kw,
        tracesApi: ow,
        userActionsApi: vw
      } = ww;
      var Ow;
      dw.debug("Initializing exceptions API");
      let Ww = null;
      go = null !== (Ow = xw.parseStacktrace) && void 0 !== Ow ? Ow : go;
      const Sw = ww => {
          dw.debug("Changing stacktrace parser"), go = null !== ww && void 0 !== ww ? ww : go
        },
        {
          ignoreErrors: Cw = [],
          preserveOriginalError: Hw
        } = xw;
      return Sw(xw.parseStacktrace), {
        changeStacktraceParser: Sw,
        getStacktraceParser: () => go,
        pushError: function(ww) {
          let {
            skipDedupe: Ow,
            stackFrames: Sw,
            type: bw,
            context: mw,
            spanContext: Dw,
            timestampOverwriteMs: Yw,
            originalError: tw,
            fingerprint: Mw,
            fatal: nw
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ww, dw) {
              const {
                message: xw,
                name: sw,
                stack: Kw
              } = dw;
              return ow = ww, vw = xw + " " + sw + " " + Kw, ow.some((ww => Pw(ww) ? vw.includes(ww) : !!vw.match(ww)));
              var ow, vw
            }(Cw, null !== tw && void 0 !== tw ? tw : ww)) try {
            var Vw, Iw;
            if (!Rd(sw).shouldCapture()) return;
            const Cw = rd(dx(dx({}, function(ww) {
                let dw = ww.cause;
                uw(dw) ? dw = ww.cause.toString() : null !== dw && (pw(ww.cause) || Uw(ww.cause)) ? dw = ud(ww.cause) : null != dw && (dw = ww.cause.toString());
                return null == dw ? {} : {
                  cause: dw
                }
              }(null !== tw && void 0 !== tw ? tw : ww)), null !== mw && void 0 !== mw ? mw : {})),
              Pw = dx(dx(dx(dx({
                type: bw || ww.name || "Error",
                value: ww.message,
                timestamp: Yw ? td(Yw) : Yd(),
                trace: Dw ? {
                  trace_id: Dw.traceId,
                  span_id: Dw.spanId
                } : ow.getTraceContext()
              }, Fw(Cw) ? {} : {
                context: Cw
              }), Hw ? {
                originalError: tw
              } : {}), Mw ? {
                fingerprint: Mw
              } : {}), void 0 !== nw ? {
                fatal: nw
              } : {});
            Sw = null !== (Vw = Sw) && void 0 !== Vw ? Vw : ww.stack ? null === go || void 0 === go ? void 0 : go(ww).frames : void 0, (null === Sw || void 0 === Sw ? void 0 : Sw.length) && (Pw.stacktrace = {
              frames: Sw
            });
            const yw = {
              type: Pw.type,
              value: Pw.value,
              stacktrace: Pw.stacktrace,
              context: Pw.context,
              fingerprint: Pw.fingerprint,
              fatal: null !== (Iw = Pw.fatal) && void 0 !== Iw && Iw
            };
            if (!Ow && xw.dedupe && !Nw(Ww) && nd(yw, Ww)) return void dw.debug("Skipping error push because it is the same as the last one\n", Pw);
            const Ew = Ww,
              fw = zo(sw);
            if (Ww !== Ew && !Ow && xw.dedupe && nd(yw, Ww)) return;
            Ww = yw;
            const Jw = {
              meta: fw,
              payload: Pw,
              type: "exception"
            };
            dw.debug("Pushing exception\n", Jw), pK(vw.getActiveUserAction(), Jw) || Kw.execute(Jw)
          } catch (yw) {
            dw.error("Error pushing event", yw)
          }
        }
      }
    }

    function sv(ww, dw, xw, sw, Kw) {
      dw.debug("Initializing API");
      let ow = null;
      const vw = function(ww) {
          let {
            transports: dw,
            internalLogger: xw,
            config: sw,
            pushEvent: Kw
          } = ww;
          var ow;
          const vw = null === (ow = sw.userActionsInstrumentation) || void 0 === ow ? void 0 : ow.excludeItem;
          let Ow;
          const Ww = () => Ow;
          return {
            startUserAction: (ww, sw, ow) => {
              if (void 0 === Ww()) {
                const xw = new fK({
                  name: ww,
                  transports: dw,
                  attributes: sw,
                  trigger: (null === ow || void 0 === ow ? void 0 : ow.triggerName) || "faroApiCall",
                  importance: (null === ow || void 0 === ow ? void 0 : ow.importance) || yK.Normal,
                  trackUserActionsExcludeItem: vw,
                  pushEvent: Kw
                });
                return xw.filter((ww => [3, 2].includes(ww))).first().subscribe((() => {
                  Ow = void 0
                })), JK.notify({
                  type: PK,
                  userAction: xw,
                  initialActivityTimeout: null === ow || void 0 === ow ? void 0 : ow.initialActivityTimeout
                }), Ow = xw, Ow
              }
              xw.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Ww
          }
        }({
          transports: Kw,
          config: xw,
          internalLogger: dw,
          pushEvent: (ww, xw, sw, Kw) => {
            ow ? ow(ww, xw, sw, Kw) : dw.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ww,
              attributes: xw,
              domain: sw,
              options: Kw
            })
          }
        }),
        Ow = function(ww, dw, xw, sw, Kw) {
          let ow;
          return dw.debug("Initializing traces API"), {
            getOTEL: () => ow,
            getTraceContext: () => {
              const ww = null === ow || void 0 === ow ? void 0 : ow.trace.getSpanContext(ow.context.active());
              return ww ? {
                trace_id: ww.traceId,
                span_id: ww.spanId
              } : void 0
            },
            initOTEL: (ww, xw) => {
              dw.debug("Initializing OpenTelemetry"), ow = {
                trace: ww,
                context: xw
              }
            },
            isOTELInitialized: () => !!ow,
            pushTraces: ww => {
              try {
                if (!Rd(sw).shouldCapture()) return;
                const xw = {
                  type: "trace",
                  payload: ww,
                  meta: zo(sw)
                };
                dw.debug("Pushing trace\n", xw), Kw.execute(xw)
              } catch (xw) {
                dw.error("Error pushing trace\n", xw)
              }
            }
          }
        }(0, dw, 0, sw, Kw),
        Ww = {
          unpatchedConsole: ww,
          internalLogger: dw,
          userActionsApi: vw,
          config: xw,
          metas: sw,
          transports: Kw,
          tracesApi: Ow
        },
        Sw = function(ww) {
          let {
            internalLogger: dw,
            config: xw,
            metas: sw,
            transports: Kw,
            tracesApi: ow,
            userActionsApi: vw
          } = ww, Ow = null;
          return {
            pushEvent: function(ww, Ww, Sw) {
              let {
                skipDedupe: Cw,
                spanContext: Hw,
                timestampOverwriteMs: bw,
                customPayloadTransformer: mw = ww => ww
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Rd(sw).shouldCapture()) return;
                const Dw = rd(Ww),
                  Yw = mw({
                    name: ww,
                    domain: null !== Sw && void 0 !== Sw ? Sw : xw.eventDomain,
                    attributes: Fw(Dw) ? void 0 : Dw,
                    timestamp: bw ? td(bw) : Yd(),
                    trace: Hw ? {
                      trace_id: Hw.traceId,
                      span_id: Hw.spanId
                    } : ow.getTraceContext()
                  }),
                  tw = {
                    name: Yw.name,
                    attributes: Yw.attributes,
                    domain: Yw.domain
                  };
                if (!Cw && xw.dedupe && !Nw(Ow) && nd(tw, Ow)) return void dw.debug("Skipping event push because it is the same as the last one\n", Yw);
                const Mw = Ow,
                  nw = zo(sw);
                if (Ow !== Mw && !Cw && xw.dedupe && nd(tw, Ow)) return;
                Ow = tw;
                const Vw = {
                  meta: nw,
                  payload: Yw,
                  type: "event"
                };
                dw.debug("Pushing event\n", Vw), pK(vw.getActiveUserAction(), Vw) || Kw.execute(Vw)
              } catch (Dw) {
                dw.error("Error pushing event", Dw)
              }
            }
          }
        }(Ww);
      return ow = Sw.pushEvent, dx(dx(dx(dx(dx(dx(dx({}, Ow), xv(Ww)), function(ww) {
        let dw, xw, sw, Kw, {
          internalLogger: ow,
          metas: vw
        } = ww;
        ow.debug("Initializing meta API");
        const Ow = ww => {
            xw && vw.remove(xw), xw = {
              user: ww
            }, vw.add(xw)
          },
          Ww = (ww, xw) => {
            var sw;
            const Kw = null === xw || void 0 === xw ? void 0 : xw.overrides,
              ow = Kw ? {
                overrides: dx(dx({}, null === dw || void 0 === dw || null === (sw = dw.session) || void 0 === sw ? void 0 : sw.overrides), Kw)
              } : {};
            dw && vw.remove(dw), dw = {
              session: dx(dx({}, Fw(ww) ? void 0 : ww), ow)
            }, vw.add(dw)
          },
          Sw = (ww, dw) => {
            Rd(vw).notifySessionUpdate({
              type: "replace",
              session: ww,
              overrides: null === dw || void 0 === dw ? void 0 : dw.overrides
            }), Ww(ww, dw)
          },
          Cw = () => vw.value.session,
          Hw = () => vw.value.page;
        return {
          setUser: Ow,
          resetUser: Ow,
          setSession: Sw,
          resetSession: Sw,
          getSession: Cw,
          setView: (ww, dw) => {
            var xw;
            if ((null === dw || void 0 === dw ? void 0 : dw.overrides) && (Rd(vw).notifySessionUpdate({
                type: "overrides",
                overrides: dw.overrides
              }), Ww(Cw(), {
                overrides: dw.overrides
              })), (null === sw || void 0 === sw || null === (xw = sw.view) || void 0 === xw ? void 0 : xw.name) === (null === ww || void 0 === ww ? void 0 : ww.name)) return;
            const Kw = sw;
            sw = {
              view: ww
            }, vw.add(sw), Kw && vw.remove(Kw)
          },
          getView: () => vw.value.view,
          setPage: ww => {
            var dw;
            const xw = Pw(ww) ? dx(dx({}, null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.page) && void 0 !== dw ? dw : Hw()), {}, {
              id: ww
            }) : ww;
            Kw && vw.remove(Kw), Kw = {
              page: xw
            }, vw.add(Kw)
          },
          getPage: Hw
        }
      }(Ww)), function(ww) {
        let {
          internalLogger: dw,
          config: xw,
          metas: sw,
          transports: Kw,
          tracesApi: ow,
          userActionsApi: vw
        } = ww;
        var Ow;
        dw.debug("Initializing logs API");
        let Ww = null;
        const Sw = null !== (Ow = xw.logArgsSerializer) && void 0 !== Ow ? Ow : Ax;
        return {
          pushLog: function(ww) {
            let {
              context: Ow,
              level: Cw,
              skipDedupe: Hw,
              spanContext: bw,
              timestampOverwriteMs: mw
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Rd(sw).shouldCapture()) return;
              const Dw = rd(Ow),
                Yw = {
                  message: Sw(ww),
                  level: null !== Cw && void 0 !== Cw ? Cw : "log",
                  context: Fw(Dw) ? void 0 : Dw,
                  timestamp: mw ? td(mw) : Yd(),
                  trace: bw ? {
                    trace_id: bw.traceId,
                    span_id: bw.spanId
                  } : ow.getTraceContext()
                },
                tw = {
                  message: Yw.message,
                  level: Yw.level,
                  context: Yw.context
                };
              if (!Hw && xw.dedupe && !Nw(Ww) && nd(tw, Ww)) return void dw.debug("Skipping log push because it is the same as the last one\n", Yw);
              const Mw = Ww,
                nw = zo(sw);
              if (Ww !== Mw && !Hw && xw.dedupe && nd(tw, Ww)) return;
              Ww = tw;
              const Vw = {
                type: "log",
                payload: Yw,
                meta: nw
              };
              dw.debug("Pushing log\n", Vw), pK(vw.getActiveUserAction(), Vw) || Kw.execute(Vw)
            } catch (Dw) {
              dw.error("Error pushing log\n", Dw)
            }
          }
        }
      }(Ww)), function(ww) {
        let {
          internalLogger: dw,
          config: xw,
          metas: sw,
          transports: Kw,
          tracesApi: ow,
          userActionsApi: vw
        } = ww;
        dw.debug("Initializing measurements API");
        let Ow = null;
        return {
          pushMeasurement: function(ww) {
            let {
              skipDedupe: Ww,
              context: Sw,
              spanContext: Cw,
              timestampOverwriteMs: Hw
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Rd(sw).shouldCapture()) return;
              const bw = rd(Sw),
                mw = dx(dx({}, ww), {}, {
                  trace: Cw ? {
                    trace_id: Cw.traceId,
                    span_id: Cw.spanId
                  } : ow.getTraceContext(),
                  timestamp: Hw ? td(Hw) : Yd(),
                  context: Fw(bw) ? void 0 : bw
                }),
                Dw = {
                  type: mw.type,
                  values: mw.values,
                  context: mw.context
                };
              if (!Ww && xw.dedupe && !Nw(Ow) && nd(Dw, Ow)) return void dw.debug("Skipping measurement push because it is the same as the last one\n", mw);
              const Yw = Ow,
                tw = zo(sw);
              if (Ow !== Yw && !Ww && xw.dedupe && nd(Dw, Ow)) return;
              Ow = Dw;
              const Mw = {
                type: "measurement",
                payload: mw,
                meta: tw
              };
              dw.debug("Pushing measurement\n", Mw), pK(vw.getActiveUserAction(), Mw) || Kw.execute(Mw)
            } catch (bw) {
              dw.error("Error pushing measurement\n", bw)
            }
          }
        }
      }(Ww)), Sw), vw)
    }

    function Kv(ww) {
      const dw = Lo(ww),
        xw = dv(dw, ww);
      if (Dw() && !ww.isolate) return void xw.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      xw.debug("Initializing");
      const sw = function(ww, dw) {
          let xw, sw = [],
            Kw = [],
            ow = [],
            vw = 0,
            Ow = 0;
          const Ww = () => sw.reduce(((ww, dw) => Object.assign(ww, Tw(dw) ? dw() : dw)), {}),
            Sw = () => {
              if (Kw.length) {
                const ww = Ww();
                Kw.forEach((dw => dw(ww)))
              }
            };
          return {
            add: function() {
              for (var ww = arguments.length, xw = new Array(ww), Kw = 0; Kw < ww; Kw++) xw[Kw] = arguments[Kw];
              dw.debug("Adding metas\n", xw), sw.push(...xw), Sw()
            },
            remove: function() {
              for (var ww = arguments.length, xw = new Array(ww), Kw = 0; Kw < ww; Kw++) xw[Kw] = arguments[Kw];
              dw.debug("Removing metas\n", xw), sw = sw.filter((ww => !xw.includes(ww))), Sw()
            },
            addListener: ww => {
              dw.debug("Adding metas listener\n", ww), Kw.push(ww)
            },
            removeListener: ww => {
              dw.debug("Removing metas listener\n", ww), Kw = Kw.filter((dw => dw !== ww))
            },
            capture: ww => {
              var dw;
              const sw = void 0 !== xw,
                Kw = null !== (dw = xw) && void 0 !== dw ? dw : ow;
              sw || (xw = Kw, vw = 0, Ow = Kw.length);
              try {
                for (; vw < Ow;) {
                  const ww = Kw[vw++];
                  null === ww || void 0 === ww || ww()
                }
                const dw = Ro(Ww());
                return null === ww || void 0 === ww || ww(), dw
              } finally {
                sw || (xw = void 0)
              }
            },
            addCaptureListener: ww => {
              ow.push(ww)
            },
            removeCaptureListener: ww => {
              ow = ow.filter((dw => dw !== ww))
            },
            get value() {
              return Ww()
            }
          }
        }(0, xw),
        Kw = Zo(dw, xw, ww, sw),
        ow = sv(dw, xw, ww, sw, Kw),
        vw = function(ww, dw, xw, sw, Kw, ow) {
          dw.debug("Initializing instrumentations");
          const vw = [];
          return {
            add: function() {
              dw.debug("Adding instrumentations");
              for (var Ow = arguments.length, Ww = new Array(Ow), Sw = 0; Sw < Ow; Sw++) Ww[Sw] = arguments[Sw];
              Ww.forEach((Ow => {
                dw.debug(`Adding "${Ow.name}" instrumentation`), vw.some((ww => ww.name === Ow.name)) ? dw.warn(`Instrumentation ${Ow.name} is already added`) : (Ow.unpatchedConsole = ww, Ow.internalLogger = dw, Ow.config = xw, Ow.metas = sw, Ow.transports = Kw, Ow.api = ow, vw.push(Ow), Ow.initialize())
              }))
            },
            get instrumentations() {
              return [...vw]
            },
            remove: function() {
              dw.debug("Removing instrumentations");
              for (var ww = arguments.length, xw = new Array(ww), sw = 0; sw < ww; sw++) xw[sw] = arguments[sw];
              xw.forEach((ww => {
                var xw, sw;
                dw.debug(`Removing "${ww.name}" instrumentation`);
                const Kw = vw.reduce(((dw, xw, sw) => null === dw && xw.name === ww.name ? sw : null), null);
                null !== Kw ? (null === (xw = (sw = vw[Kw]).destroy) || void 0 === xw || xw.call(sw), vw.splice(Kw, 1)) : dw.warn(`Instrumentation "${ww.name}" is not added`)
              }))
            }
          }
        }(dw, xw, ww, sw, Kw, ow),
        Ow = tw(dw, xw, ww, sw, Kw, ow, vw);
      return Go(Ow),
        function(ww) {
          ww.transports.add(...ww.config.transports), ww.transports.addBeforeSendHooks(ww.config.beforeSend)
        }(Ow),
        function(ww) {
          ww.instrumentations.add(...ww.config.instrumentations)
        }(Ow), Ow
    }

    function ov(ww) {
      const dw = qo(ww);
      if (dw) return Kv(dw)
    }
  },
  11082: function(ww, dw, xw) {
    var sw;
    ! function(Kw, ow) {
      var vw = "function",
        Ow = "undefined",
        Ww = "object",
        Sw = "string",
        Cw = "major",
        Hw = "model",
        bw = "name",
        mw = "type",
        Dw = "vendor",
        Yw = "version",
        tw = "architecture",
        Mw = "console",
        nw = "mobile",
        Vw = "tablet",
        Iw = "smarttv",
        Nw = "wearable",
        Pw = "embedded",
        yw = "Amazon",
        Ew = "Apple",
        fw = "ASUS",
        Jw = "BlackBerry",
        pw = "Browser",
        Tw = "Chrome",
        Uw = "Firefox",
        iw = "Google",
        aw = "Honor",
        Aw = "Huawei",
        jw = "LG",
        hw = "Microsoft",
        qw = "Motorola",
        uw = "Nvidia",
        rw = "OnePlus",
        lw = "Opera",
        kw = "OPPO",
        Qw = "Samsung",
        Rw = "Sharp",
        zw = "Sony",
        ew = "Xiaomi",
        Gw = "Zebra",
        Fw = "Facebook",
        Zw = "Chromium OS",
        Xw = "Mac OS",
        Bw = " Browser",
        Lw = function(ww) {
          for (var dw = {}, xw = 0; xw < ww.length; xw++) dw[ww[xw].toUpperCase()] = ww[xw];
          return dw
        },
        gw = function(ww, dw) {
          return typeof ww === Sw && -1 !== wd(dw).indexOf(wd(ww))
        },
        wd = function(ww) {
          return ww.toLowerCase()
        },
        dd = function(ww, dw) {
          if (typeof ww === Sw) return ww = ww.replace(/^\s\s*/, ""), typeof dw === Ow ? ww : ww.substring(0, 500)
        },
        xd = function(ww, dw) {
          for (var xw, sw, Kw, Ow, Sw, Cw, Hw = 0; Hw < dw.length && !Sw;) {
            var bw = dw[Hw],
              mw = dw[Hw + 1];
            for (xw = sw = 0; xw < bw.length && !Sw && bw[xw];)
              if (Sw = bw[xw++].exec(ww))
                for (Kw = 0; Kw < mw.length; Kw++) Cw = Sw[++sw], typeof(Ow = mw[Kw]) === Ww && Ow.length > 0 ? 2 === Ow.length ? typeof Ow[1] == vw ? this[Ow[0]] = Ow[1].call(this, Cw) : this[Ow[0]] = Ow[1] : 3 === Ow.length ? typeof Ow[1] !== vw || Ow[1].exec && Ow[1].test ? this[Ow[0]] = Cw ? Cw.replace(Ow[1], Ow[2]) : ow : this[Ow[0]] = Cw ? Ow[1].call(this, Cw, Ow[2]) : ow : 4 === Ow.length && (this[Ow[0]] = Cw ? Ow[3].call(this, Cw.replace(Ow[1], Ow[2])) : ow) : this[Ow] = Cw || ow;
            Hw += 2
          }
        },
        sd = function(ww, dw) {
          for (var xw in dw)
            if (typeof dw[xw] === Ww && dw[xw].length > 0) {
              for (var sw = 0; sw < dw[xw].length; sw++)
                if (gw(dw[xw][sw], ww)) return "?" === xw ? ow : xw
            } else if (gw(dw[xw], ww)) return "?" === xw ? ow : xw;
          return dw.hasOwnProperty("*") ? dw["*"] : ww
        },
        Kd = {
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
        od = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Yw, [bw, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Yw, [bw, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [bw, Yw],
            [/opios[\/ ]+([\w\.]+)/i],
            [Yw, [bw, lw + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Yw, [bw, lw + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Yw, [bw, lw]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Yw, [bw, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Yw, [bw, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [bw, Yw],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Yw, [bw, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Yw, [bw, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Yw, [bw, "UC" + pw]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Yw, [bw, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Yw, [bw, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Yw, [bw, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Yw, [bw, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Yw, [bw, "Smart Lenovo " + pw]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [bw, /(.+)/, "$1 Secure " + pw], Yw
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Yw, [bw, Uw + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Yw, [bw, lw + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Yw, [bw, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Yw, [bw, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Yw, [bw, lw + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Yw, [bw, "MIUI" + Bw]],
            [/fxios\/([\w\.-]+)/i],
            [Yw, [bw, Uw]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Yw, [bw, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [bw, /(.+)/, "$1Browser"], Yw
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [bw, /(.+)/, "$1" + Bw], Yw
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Yw, [bw, Qw + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Yw, [bw, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [bw, "Sogou Mobile"], Yw
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [bw, Yw],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [bw],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Yw, bw],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [bw, Fw], Yw
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [bw, Yw],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Yw, [bw, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Yw, [bw, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Yw, [bw, Tw + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [bw, Tw + " WebView"], Yw
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Yw, [bw, "Android " + pw]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [bw, Yw],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Yw, [bw, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Yw, bw],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [bw, [Yw, sd, {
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
            [bw, Yw],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [bw, "Netscape"], Yw
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [bw, Yw],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Yw, [bw, Uw + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [bw, [Yw, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [bw, [Yw, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [tw, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [tw, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [tw, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [tw, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [tw, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [tw, /ower/, "", wd]
            ],
            [/ sun4\w[;\)]/i],
            [
              [tw, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [tw, wd]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Hw, [Dw, Qw],
              [mw, Vw]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Hw, [Dw, Qw],
              [mw, nw]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Hw, [Dw, Ew],
              [mw, nw]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Hw, [Dw, Ew],
              [mw, Vw]
            ],
            [/(macintosh);/i],
            [Hw, [Dw, Ew]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Hw, [Dw, Rw],
              [mw, nw]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Hw, [Dw, aw],
              [mw, Vw]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Hw, [Dw, aw],
              [mw, nw]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Hw, [Dw, Aw],
              [mw, Vw]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Hw, [Dw, Aw],
              [mw, nw]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Hw, /_/g, " "],
              [Dw, ew],
              [mw, Vw]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Hw, /_/g, " "],
              [Dw, ew],
              [mw, nw]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Hw, [Dw, kw],
              [mw, nw]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Hw, [Dw, sd, {
                OnePlus: ["304", "403", "203"],
                "*": kw
              }],
              [mw, Vw]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Hw, [Dw, "Vivo"],
              [mw, nw]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Hw, [Dw, "Realme"],
              [mw, nw]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Hw, [Dw, qw],
              [mw, nw]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Hw, [Dw, qw],
              [mw, Vw]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Hw, [Dw, jw],
              [mw, Vw]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Hw, [Dw, jw],
              [mw, nw]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Hw, [Dw, "Lenovo"],
              [mw, Vw]
            ],
            [/(nokia) (t[12][01])/i],
            [Dw, Hw, [mw, Vw]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Hw, /_/g, " "],
              [mw, nw],
              [Dw, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Hw, [Dw, iw],
              [mw, Vw]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Hw, [Dw, iw],
              [mw, nw]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Hw, [Dw, zw],
              [mw, nw]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Hw, "Xperia Tablet"],
              [Dw, zw],
              [mw, Vw]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Hw, [Dw, rw],
              [mw, nw]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Hw, [Dw, yw],
              [mw, Vw]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Hw, /(.+)/g, "Fire Phone $1"],
              [Dw, yw],
              [mw, nw]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Hw, Dw, [mw, Vw]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Hw, [Dw, Jw],
              [mw, nw]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Hw, [Dw, fw],
              [mw, Vw]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Hw, [Dw, fw],
              [mw, nw]
            ],
            [/(nexus 9)/i],
            [Hw, [Dw, "HTC"],
              [mw, Vw]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Dw, [Hw, /_/g, " "],
              [mw, nw]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Hw, [Dw, "TCL"],
              [mw, Vw]
            ],
            [/(itel) ((\w+))/i],
            [
              [Dw, wd], Hw, [mw, sd, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Hw, [Dw, "Acer"],
              [mw, Vw]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Hw, [Dw, "Meizu"],
              [mw, nw]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Hw, [Dw, "Ulefone"],
              [mw, nw]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Hw, [Dw, "Energizer"],
              [mw, nw]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Hw, [Dw, "Cat"],
              [mw, nw]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Hw, [Dw, "Smartfren"],
              [mw, nw]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Hw, [Dw, "Nothing"],
              [mw, nw]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Hw, [Dw, "Archos"],
              [mw, Vw]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Hw, [Dw, "Archos"],
              [mw, nw]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Dw, Hw, [mw, Vw]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Dw, Hw, [mw, nw]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Dw, Hw, [mw, Vw]],
            [/(surface duo)/i],
            [Hw, [Dw, hw],
              [mw, Vw]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Hw, [Dw, "Fairphone"],
              [mw, nw]
            ],
            [/(u304aa)/i],
            [Hw, [Dw, "AT&T"],
              [mw, nw]
            ],
            [/\bsie-(\w*)/i],
            [Hw, [Dw, "Siemens"],
              [mw, nw]
            ],
            [/\b(rct\w+) b/i],
            [Hw, [Dw, "RCA"],
              [mw, Vw]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Hw, [Dw, "Dell"],
              [mw, Vw]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Hw, [Dw, "Verizon"],
              [mw, Vw]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Hw, [Dw, "Barnes & Noble"],
              [mw, Vw]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Hw, [Dw, "NuVision"],
              [mw, Vw]
            ],
            [/\b(k88) b/i],
            [Hw, [Dw, "ZTE"],
              [mw, Vw]
            ],
            [/\b(nx\d{3}j) b/i],
            [Hw, [Dw, "ZTE"],
              [mw, nw]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Hw, [Dw, "Swiss"],
              [mw, nw]
            ],
            [/\b(zur\d{3}) b/i],
            [Hw, [Dw, "Swiss"],
              [mw, Vw]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Hw, [Dw, "Zeki"],
              [mw, Vw]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Dw, "Dragon Touch"], Hw, [mw, Vw]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Hw, [Dw, "Insignia"],
              [mw, Vw]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Hw, [Dw, "NextBook"],
              [mw, Vw]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Dw, "Voice"], Hw, [mw, nw]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Dw, "LvTel"], Hw, [mw, nw]
            ],
            [/\b(ph-1) /i],
            [Hw, [Dw, "Essential"],
              [mw, nw]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Hw, [Dw, "Envizen"],
              [mw, Vw]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Hw, [Dw, "MachSpeed"],
              [mw, Vw]
            ],
            [/\btu_(1491) b/i],
            [Hw, [Dw, "Rotor"],
              [mw, Vw]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Hw, [Dw, uw],
              [mw, Vw]
            ],
            [/(sprint) (\w+)/i],
            [Dw, Hw, [mw, nw]],
            [/(kin\.[onetw]{3})/i],
            [
              [Hw, /\./g, " "],
              [Dw, hw],
              [mw, nw]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Hw, [Dw, Gw],
              [mw, Vw]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Hw, [Dw, Gw],
              [mw, nw]
            ],
            [/smart-tv.+(samsung)/i],
            [Dw, [mw, Iw]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Hw, /^/, "SmartTV"],
              [Dw, Qw],
              [mw, Iw]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Dw, jw],
              [mw, Iw]
            ],
            [/(apple) ?tv/i],
            [Dw, [Hw, Ew + " TV"],
              [mw, Iw]
            ],
            [/crkey/i],
            [
              [Hw, Tw + "cast"],
              [Dw, iw],
              [mw, Iw]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Hw, [Dw, yw],
              [mw, Iw]
            ],
            [/(shield \w+ tv)/i],
            [Hw, [Dw, uw],
              [mw, Iw]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Hw, [Dw, Rw],
              [mw, Iw]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Hw, [Dw, zw],
              [mw, Iw]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Hw, [Dw, ew],
              [mw, Iw]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Dw, Hw, [mw, Iw]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Dw, dd],
              [Hw, dd],
              [mw, Iw]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Hw, [mw, Iw]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [mw, Iw]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Dw, Hw, [mw, Mw]],
            [/droid.+; (shield)( bui|\))/i],
            [Hw, [Dw, uw],
              [mw, Mw]
            ],
            [/(playstation \w+)/i],
            [Hw, [Dw, zw],
              [mw, Mw]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Hw, [Dw, hw],
              [mw, Mw]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Hw, [Dw, Qw],
              [mw, Nw]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Dw, Hw, [mw, Nw]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Hw, [Dw, kw],
              [mw, Nw]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Hw, [Dw, Ew],
              [mw, Nw]
            ],
            [/(opwwe\d{3})/i],
            [Hw, [Dw, rw],
              [mw, Nw]
            ],
            [/(moto 360)/i],
            [Hw, [Dw, qw],
              [mw, Nw]
            ],
            [/(smartwatch 3)/i],
            [Hw, [Dw, zw],
              [mw, Nw]
            ],
            [/(g watch r)/i],
            [Hw, [Dw, jw],
              [mw, Nw]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Hw, [Dw, Gw],
              [mw, Nw]
            ],
            [/droid.+; (glass) \d/i],
            [Hw, [Dw, iw],
              [mw, Nw]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Dw, Hw, [mw, Nw]],
            [/; (quest( \d| pro)?)/i],
            [Hw, [Dw, Fw],
              [mw, Nw]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Dw, [mw, Pw]],
            [/(aeobc)\b/i],
            [Hw, [Dw, yw],
              [mw, Pw]
            ],
            [/(homepod).+mac os/i],
            [Hw, [Dw, Ew],
              [mw, Pw]
            ],
            [/windows iot/i],
            [
              [mw, Pw]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Hw, [mw, nw]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Hw, [mw, Vw]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [mw, Vw]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [mw, nw]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Hw, [Dw, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Yw, [bw, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [bw, Yw],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Yw, [bw, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [bw, Yw],
            [/ladybird\//i],
            [
              [bw, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Yw, bw]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [bw, Yw],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [bw, [Yw, sd, Kd]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Yw, sd, Kd],
              [bw, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Yw, /_/g, "."],
              [bw, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [bw, Xw],
              [Yw, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Yw, bw],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [bw, /(.+)/, "$1 Touch"], Yw
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [bw, Yw],
            [/\(bb(10);/i],
            [Yw, [bw, Jw]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Yw, [bw, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Yw, [bw, Uw + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Yw, [bw, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Yw, [bw, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Yw, [bw, Tw + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [bw, Zw], Yw
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [bw, Yw],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [bw, "Solaris"], Yw
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [bw, Yw]
          ]
        },
        vd = function(ww, dw) {
          if (typeof ww === Ww && (dw = ww, ww = ow), !(this instanceof vd)) return new vd(ww, dw).getResult();
          var xw = typeof Kw !== Ow && Kw.navigator ? Kw.navigator : ow,
            sw = ww || (xw && xw.userAgent ? xw.userAgent : ""),
            Mw = xw && xw.userAgentData ? xw.userAgentData : ow,
            Iw = dw ? function(ww, dw) {
              var xw = {};
              for (var sw in ww) dw[sw] && dw[sw].length % 2 === 0 ? xw[sw] = dw[sw].concat(ww[sw]) : xw[sw] = ww[sw];
              return xw
            }(od, dw) : od,
            Nw = xw && xw.userAgent == sw;
          return this.getBrowser = function() {
            var ww, dw = {};
            return dw[bw] = ow, dw[Yw] = ow, xd.call(dw, sw, Iw.browser), dw[Cw] = typeof(ww = dw[Yw]) === Sw ? ww.replace(/[^\d\.]/g, "").split(".")[0] : ow, Nw && xw && xw.brave && typeof xw.brave.isBrave == vw && (dw[bw] = "Brave"), dw
          }, this.getCPU = function() {
            var ww = {};
            return ww[tw] = ow, xd.call(ww, sw, Iw.cpu), ww
          }, this.getDevice = function() {
            var ww = {};
            return ww[Dw] = ow, ww[Hw] = ow, ww[mw] = ow, xd.call(ww, sw, Iw.device), Nw && !ww[mw] && Mw && Mw.mobile && (ww[mw] = nw), Nw && "Macintosh" == ww[Hw] && xw && typeof xw.standalone !== Ow && xw.maxTouchPoints && xw.maxTouchPoints > 2 && (ww[Hw] = "iPad", ww[mw] = Vw), ww
          }, this.RY = function() {
            var ww = {};
            return ww[bw] = ow, ww[Yw] = ow, xd.call(ww, sw, Iw.engine), ww
          }, this.getOS = function() {
            var ww = {};
            return ww[bw] = ow, ww[Yw] = ow, xd.call(ww, sw, Iw.os), Nw && !ww[bw] && Mw && Mw.platform && "Unknown" != Mw.platform && (ww[bw] = Mw.platform.replace(/chrome os/i, Zw).replace(/macos/i, Xw)), ww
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
            return sw
          }, this.setUA = function(ww) {
            return sw = typeof ww === Sw && ww.length > 500 ? dd(ww, 500) : ww, this
          }, this.setUA(sw), this
        };
      vd.VERSION = "1.0.41", vd.BROWSER = Lw([bw, Yw, Cw]), vd.CPU = Lw([tw]), vd.DEVICE = Lw([Hw, Dw, mw, Mw, nw, Iw, Vw, Nw, Pw]), vd.ENGINE = vd.OS = Lw([bw, Yw]), typeof dw !== Ow ? (ww.exports && (dw = ww.exports = vd), dw.UAParser = vd) : xw.amdO ? (sw = function() {
        return vd
      }.call(dw, xw, dw, ww)) === ow || (ww.exports = sw) : typeof Kw !== Ow && (Kw.UAParser = vd);
      var Od = typeof Kw !== Ow && (Kw.jQuery || Kw.Zepto);
      if (Od && !Od.ua) {
        var Wd = new vd;
        Od.ua = Wd.getResult(), Od.ua.get = function() {
          return Wd.getUA()
        }, Od.ua.set = function(ww) {
          Wd.setUA(ww);
          var dw = Wd.getResult();
          for (var xw in dw) Od.ua[xw] = dw[xw]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);