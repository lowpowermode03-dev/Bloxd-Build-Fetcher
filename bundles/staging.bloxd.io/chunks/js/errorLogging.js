export const id = 41;
export const ids = [41];
export const modules = {
  10996: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BaseExtension: () => hB,
      BaseInstrumentation: () => bB,
      BaseTransport: () => MV,
      CSPInstrumentation: () => YV,
      ConsoleInstrumentation: () => SB,
      ConsoleTransport: () => Bk,
      EVENT_CLICK: () => mb,
      EVENT_NAVIGATION: () => wb,
      EVENT_ROUTE_CHANGE: () => Lb,
      EVENT_SESSION_EXTEND: () => Yb,
      EVENT_SESSION_RESUME: () => ib,
      EVENT_SESSION_START: () => Cb,
      EVENT_VIEW_CHANGED: () => lb,
      ErrorsInstrumentation: () => NB,
      FetchTransport: () => lk,
      InternalLoggerLevel: () => Gb,
      LogLevel: () => mB,
      MAX_SESSION_PERSISTENCE_TIME: () => Zh,
      NavigationInstrumentation: () => cV,
      Observable: () => KB,
      PerformanceInstrumentation: () => Px,
      PersistentSessionsManager: () => sb,
      SESSION_EXPIRATION_TIME: () => kh,
      SESSION_INACTIVITY_TIME: () => Oh,
      STORAGE_KEY: () => Vh,
      SessionInstrumentation: () => xB,
      TransportItemType: () => EV,
      UserActionInstrumentation: () => iV,
      UserActionState: () => HV,
      VERSION: () => BB,
      ViewInstrumentation: () => FB,
      VolatileSessionsManager: () => qb,
      WebVitalsInstrumentation: () => ax,
      allLogLevels: () => lB,
      browserMeta: () => PV,
      buildStackFrame: () => VB,
      captureMetas: () => sk,
      createInternalLogger: () => Lk,
      createPromiseBuffer: () => Tk,
      createSession: () => UV,
      deepEqual: () => Kb,
      defaultEventDomain: () => xh,
      defaultExceptionType: () => QB,
      defaultGlobalObjectKey: () => pk,
      defaultInternalLoggerLevel: () => Pb,
      defaultLogLevel: () => wB,
      faro: () => th,
      genShortID: () => Xb,
      getCurrentTimestamp: () => Hb,
      getDataFromSafariExtensions: () => WB,
      getIgnoreUrls: () => rh,
      getInternalFaroFromGlobalObject: () => Wh,
      getStackFramesFromError: () => HB,
      getTransportBody: () => bk,
      getUrlFromResource: () => Ah,
      getWebInstrumentations: () => DV,
      globalObject: () => nh,
      initializeFaro: () => Ek,
      internalGlobalObjectKey: () => oh,
      isArray: () => Ih,
      isBoolean: () => Qh,
      isDomError: () => zh,
      isDomException: () => ch,
      isElement: () => jh,
      isElementDefined: () => Dh,
      isEmpty: () => Ph,
      isError: () => sh,
      isErrorDefined: () => Fh,
      isErrorEvent: () => qh,
      isEvent: () => gh,
      isEventDefined: () => Nh,
      isFunction: () => dh,
      isInstanceOf: () => mh,
      isInt: () => Yh,
      isInternalFaroOnGlobalObject: () => Hh,
      isMap: () => Gh,
      isMapDefined: () => eh,
      isNull: () => lh,
      isNumber: () => ih,
      isObject: () => ph,
      isPrimitive: () => ah,
      isRegExp: () => Jh,
      isString: () => Ch,
      isSymbol: () => Lh,
      isSyntheticEvent: () => yh,
      isThenable: () => Sh,
      isToString: () => Kh,
      isTypeof: () => Xh,
      isUndefined: () => wh,
      makeCoreConfig: () => Jk,
      noop: () => eb,
      osMeta: () => rV,
      parseStacktrace: () => tB,
      sdkMeta: () => AV,
      setInternalFaroOnGlobalObject: () => Th,
      transportItemTypeToBodyKey: () => uV,
      unknownString: () => gB,
      userActionDataAttribute: () => rx,
      userActionTimeoutDataAttribute: () => Ux
    });
    const xh = "browser",
      Vh = "com.grafana.faro.session",
      kh = 144e5,
      Oh = 9e5,
      vh = 1e3,
      Zh = Oh,
      Rh = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Zh
      };
    const nh = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Bh.g ? Bh.g : "undefined" !== typeof self ? self : void 0;
    const oh = "_faroInternal";

    function Wh() {
      return nh[oh]
    }

    function Th(hh) {
      hh.config.isolate ? hh.internalLogger.debug("Skipping registering internal Faro instance on global object") : (hh.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(nh, oh, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: hh
      }))
    }

    function Hh() {
      return oh in nh
    }
    let th = {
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

    function fh(hh, bh, Bh, xh, Vh, kh, Oh) {
      return bh.debug("Initializing Faro"), th = {
          api: kh,
          config: Bh,
          instrumentations: Oh,
          internalLogger: bh,
          metas: xh,
          pause: Vh.pause,
          transports: Vh,
          unpatchedConsole: hh,
          unpause: Vh.unpause
        }, Th(th),
        function(hh) {
          if (hh.config.preventGlobalExposure) hh.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (hh.internalLogger.debug(`Registering public faro reference in the global scope using "${hh.config.globalObjectKey}" key`), hh.config.globalObjectKey in nh) return void hh.internalLogger.warn(`Skipping global registration due to key "${hh.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(nh, hh.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: hh
            })
          }
        }(th), th
    }

    function Xh(hh, bh) {
      return typeof hh === bh
    }

    function Kh(hh, bh) {
      return Object.prototype.toString.call(hh) === `[object ${bh}]`
    }

    function mh(hh, bh) {
      try {
        return hh instanceof bh
      } catch (Bh) {
        return !1
      }
    }
    const wh = hh => Xh(hh, "undefined"),
      lh = hh => Xh(hh, "null"),
      Ch = hh => Xh(hh, "string"),
      ih = hh => Xh(hh, "number") && !isNaN(hh) || Xh(hh, "bigint"),
      Yh = hh => ih(hh) && Number.isInteger(hh),
      Qh = hh => Xh(hh, "boolean"),
      Lh = hh => Xh(hh, "symbol"),
      ph = hh => !lh(hh) && Xh(hh, "object"),
      dh = hh => Xh(hh, "function"),
      Ih = hh => Kh(hh, "Array"),
      Jh = hh => Kh(hh, "RegExp"),
      Sh = hh => dh(null === hh || void 0 === hh ? void 0 : hh.then),
      ah = hh => !ph(hh) && !dh(hh),
      Nh = "undefined" !== typeof Event,
      gh = hh => Nh && mh(hh, Event),
      Fh = "undefined" !== typeof Error,
      sh = hh => Fh && mh(hh, Error),
      qh = hh => Kh(hh, "ErrorEvent"),
      zh = hh => Kh(hh, "DOMError"),
      ch = hh => Kh(hh, "DOMException"),
      Dh = "undefined" !== typeof Element,
      jh = hh => Dh && mh(hh, Element),
      eh = "undefined" !== typeof Map,
      Gh = hh => eh && mh(hh, Map),
      yh = hh => ph(hh) && "nativeEvent" in hh && "preventDefault" in hh && "stopPropagation" in hh;

    function Ph(hh) {
      return null == hh || (Ih(hh) || Ch(hh) ? 0 === hh.length : !!ph(hh) && 0 === Object.keys(hh).length)
    }

    function rh() {
      return th.transports.transports.flatMap((hh => hh.getIgnoreUrls()))
    }

    function Uh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return rh().some((bh => hh && null != hh.match(bh)))
    }

    function Ah(hh) {
      return Ch(hh) ? hh : hh instanceof URL ? hh.href : !Ph(hh) && dh(null === hh || void 0 === hh ? void 0 : hh.toString) ? hh.toString() : void 0
    }
    const Mh = "sessionStorage",
      Eh = "localStorage";

    function uh(hh) {
      try {
        let bh;
        bh = window[hh];
        const Bh = "__faro_storage_test__";
        return bh.setItem(Bh, Bh), bh.removeItem(Bh), !0
      } catch (Bh) {
        var bh;
        return null === (bh = th.internalLogger) || void 0 === bh || bh.info(`Web storage of type ${hh} is not available. Reason: ${Bh}`), !1
      }
    }

    function hb(hh, bh) {
      return kb(bh) ? window[bh].getItem(hh) : null
    }

    function bb(hh, bh, Bh) {
      if (kb(Bh)) try {
        window[Bh].setItem(hh, bh)
      } catch (xh) {}
    }

    function Bb(hh, bh) {
      kb(bh) && window[bh].removeItem(hh)
    }
    const xb = uh(Eh),
      Vb = uh(Mh);

    function kb(hh) {
      return hh === Eh ? xb : hh === Mh && Vb
    }

    function Ob(hh) {
      return Ob = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
        return typeof hh
      } : function(hh) {
        return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
      }, Ob(hh)
    }

    function vb(hh) {
      var bh = function(hh, bh) {
        if ("object" != Ob(hh) || !hh) return hh;
        var Bh = hh[Symbol.toPrimitive];
        if (void 0 !== Bh) {
          var xh = Bh.call(hh, bh || "default");
          if ("object" != Ob(xh)) return xh;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === bh ? String : Number)(hh)
      }(hh, "string");
      return "symbol" == Ob(bh) ? bh : bh + ""
    }

    function Zb(hh, bh, Bh) {
      return (bh = vb(bh)) in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }

    function Rb(hh, bh) {
      var Bh = Object.keys(hh);
      if (Object.getOwnPropertySymbols) {
        var xh = Object.getOwnPropertySymbols(hh);
        bh && (xh = xh.filter((function(bh) {
          return Object.getOwnPropertyDescriptor(hh, bh).enumerable
        }))), Bh.push.apply(Bh, xh)
      }
      return Bh
    }

    function nb(hh) {
      for (var bh = 1; bh < arguments.length; bh++) {
        var Bh = null != arguments[bh] ? arguments[bh] : {};
        bh % 2 ? Rb(Object(Bh), !0).forEach((function(bh) {
          Zb(hh, bh, Bh[bh])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Rb(Object(Bh)).forEach((function(bh) {
          Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
        }))
      }
      return hh
    }

    function ob() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : th;
      var bh, Bh, xh;
      const Vh = hh.config.sessionTracking,
        kh = null !== (bh = null !== (Bh = null === Vh || void 0 === Vh || null === (xh = Vh.sampler) || void 0 === xh ? void 0 : xh.call(Vh, {
          metas: hh.metas.value
        })) && void 0 !== Bh ? Bh : null === Vh || void 0 === Vh ? void 0 : Vh.samplingRate) && void 0 !== bh ? bh : 1,
        Oh = "number" === typeof kh ? function(hh) {
          return Math.min(1, Math.max(0, hh))
        }(kh) : 0;
      if (!(Oh > 0)) return !1;
      if (1 === Oh) return !0;
      try {
        const hh = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === hh || void 0 === hh ? void 0 : hh.getRandomValues)) {
          const bh = new Uint32Array(1);
          return hh.getRandomValues(bh), bh[0] / Math.pow(2, 32) < Oh
        }
      } catch (vh) {}
      return Math.random() < Oh
    }

    function Wb() {
      return Date.now()
    }

    function Tb() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Hb() {
      return (new Date).toISOString()
    }

    function tb(hh) {
      return new Date(hh).toISOString()
    }
    const fb = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Xb() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const bh = new Uint32Array(hh),
        Bh = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Bh || void 0 === Bh ? void 0 : Bh.getRandomValues) Bh.getRandomValues(bh);
      else
        for (let Vh = 0; Vh < hh; Vh++) bh[Vh] = Math.floor(4294967296 * Math.random());
      let xh = "";
      for (let Vh = 0; Vh < hh; Vh++) xh += fb[bh[Vh] % 59];
      return xh
    }

    function Kb(hh, bh) {
      if (hh === bh) return !0;
      if (Xh(hh, "number") && isNaN(hh)) return Xh(bh, "number") && isNaN(bh);
      const Bh = Ih(hh),
        xh = Ih(bh);
      if (Bh !== xh) return !1;
      if (Bh && xh) {
        const Bh = hh.length;
        if (Bh !== bh.length) return !1;
        for (let xh = Bh; 0 !== xh--;)
          if (!Kb(hh[xh], bh[xh])) return !1;
        return !0
      }
      const Vh = ph(hh),
        kh = ph(bh);
      if (Vh !== kh) return !1;
      if (hh && bh && Vh && kh) {
        const Bh = Object.keys(hh),
          xh = Object.keys(bh);
        if (Bh.length !== xh.length) return !1;
        for (let hh of Bh)
          if (!xh.includes(hh)) return !1;
        for (let Vh of Bh)
          if (!Kb(hh[Vh], bh[Vh])) return !1;
        return !0
      }
      return !1
    }
    const mb = "click",
      wb = "navigation",
      lb = "view_changed",
      Cb = "session_start",
      ib = "session_resume",
      Yb = "session_extend",
      Qb = "service_name_override",
      Lb = "route_change";

    function pb() {
      let {
        sessionId: hh,
        started: bh,
        lastActivity: Bh,
        isSampled: xh = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Vh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : th;
      var kh;
      const Oh = Wb(),
        vh = null === (kh = Vh.config) || void 0 === kh || null === (kh = kh.sessionTracking) || void 0 === kh ? void 0 : kh.generateSessionId;
      return null == hh && (hh = "function" === typeof vh ? vh() : Xb()), {
        sessionId: hh,
        lastActivity: null !== Bh && void 0 !== Bh ? Bh : Oh,
        started: null !== bh && void 0 !== bh ? bh : Oh,
        isSampled: xh
      }
    }

    function db(hh) {
      if (null == hh) return !1;
      const bh = Wb();
      return bh - hh.started < 144e5 && bh - hh.lastActivity < Oh
    }

    function Ib(hh) {
      let {
        fetchUserSession: bh,
        storeUserSession: Bh,
        adoptSession: xh,
        updateInterval: Vh = 0
      } = hh, vh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : th, Zh = 0;
      return function() {
        let {
          forceSessionExtend: hh = !1,
          refreshActivity: Rh = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var nh, oh;
        if (!bh || !Bh) return;
        const Wh = Wb();
        if (!hh && Wh < Zh && Zh - Wh <= Vh) return;
        const Th = vh.config.sessionTracking,
          Hh = null === Th || void 0 === Th ? void 0 : Th.persistent;
        if (Hh && !xb || !Hh && !Vb) return;
        const th = bh();
        if (Zh = Math.min(Wh + Vh, (null !== (nh = null === th || void 0 === th ? void 0 : th.started) && void 0 !== nh ? nh : Wh) + kh, (null !== (oh = null === th || void 0 === th ? void 0 : th.lastActivity) && void 0 !== oh ? oh : Wh) + Oh), !1 === hh && db(th)) {
          var fh;
          Rh && Bh(nb(nb({}, th), {}, {
            lastActivity: Wh
          }));
          const hh = null === (fh = vh.metas.value.session) || void 0 === fh ? void 0 : fh.id;
          null != xh && null != th.sessionMeta && th.sessionId !== hh && xh(th.sessionMeta)
        } else {
          var Xh, Kh, mh;
          let hh = Sb(pb({
            isSampled: ob(vh)
          }, vh), th, vh);
          Zh = Wh + Vh, Bh(hh), null === (Xh = vh.api) || void 0 === Xh || Xh.setSession(hh.sessionMeta), null === Th || void 0 === Th || null === (Kh = Th.onSessionChange) || void 0 === Kh || Kh.call(Th, null !== (mh = null === th || void 0 === th ? void 0 : th.sessionMeta) && void 0 !== mh ? mh : null, hh.sessionMeta)
        }
      }
    }

    function Jb(hh) {
      let bh, {
          fetchUserSession: Bh,
          storeUserSession: xh,
          updateInterval: Vh = 0
        } = hh,
        kh = 0;
      return hh => {
        const Oh = Wb();
        if (hh === bh && Oh < kh && kh - Oh <= Vh) return;
        bh = hh, kh = Oh + Vh;
        const vh = Bh();
        (null === vh || void 0 === vh ? void 0 : vh.sessionId) === hh && db(vh) && xh(nb(nb({}, vh), {}, {
          lastActivity: Oh
        }))
      }
    }

    function Sb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : th;
      var xh, Vh, kh, Oh, vh, Zh;
      const Rh = nb(nb({}, hh), {}, {
          sessionMeta: {
            id: hh.sessionId,
            attributes: Nb(nb(nb(nb({}, null === (xh = Bh.config.sessionTracking) || void 0 === xh || null === (xh = xh.session) || void 0 === xh ? void 0 : xh.attributes), null !== (Vh = null === (kh = Bh.metas.value.session) || void 0 === kh ? void 0 : kh.attributes) && void 0 !== Vh ? Vh : {}), {}, {
              isSampled: hh.isSampled.toString()
            }))
          }
        }),
        nh = null !== (Oh = null === (vh = Bh.metas.value.session) || void 0 === vh ? void 0 : vh.overrides) && void 0 !== Oh ? Oh : null === bh || void 0 === bh || null === (Zh = bh.sessionMeta) || void 0 === Zh ? void 0 : Zh.overrides;
      Ph(nh) || (Rh.sessionMeta.overrides = nh);
      const oh = null === bh || void 0 === bh ? void 0 : bh.sessionId;
      return null != oh && (Rh.sessionMeta.attributes.previousSession = oh), Rh
    }

    function ab(hh) {
      let {
        fetchUserSession: bh,
        storeUserSession: Bh
      } = hh, xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : th, Vh = !1;
      return function(hh) {
        if (Vh) return;
        const kh = hh.session,
          Oh = bh();
        let vh = null === kh || void 0 === kh ? void 0 : kh.id;
        const Zh = null === kh || void 0 === kh ? void 0 : kh.attributes,
          Rh = null === kh || void 0 === kh ? void 0 : kh.overrides,
          nh = null === Oh || void 0 === Oh ? void 0 : Oh.sessionMeta,
          oh = null === nh || void 0 === nh ? void 0 : nh.overrides,
          Wh = !!Rh && !Kb(Rh, oh),
          Th = !!Zh && !Kb(Zh, null === nh || void 0 === nh ? void 0 : nh.attributes);
        if (kh && vh !== (null === Oh || void 0 === Oh ? void 0 : Oh.sessionId) || Th || Wh) {
          var Hh, th;
          const hh = null != Oh && vh === Oh.sessionId,
            bh = Sb(hh ? Oh : pb({
              sessionId: vh,
              isSampled: ob(xh)
            }, xh), Oh, xh),
            kh = null === Oh || void 0 === Oh || null === (Hh = Oh.sessionMeta) || void 0 === Hh || null === (Hh = Hh.attributes) || void 0 === Hh ? void 0 : Hh.previousSession;
          hh && null != kh && kh !== bh.sessionId && (bh.sessionMeta.attributes.previousSession = kh), (null === (th = bh.sessionMeta.attributes) || void 0 === th ? void 0 : th.previousSession) === bh.sessionId && delete bh.sessionMeta.attributes.previousSession, Bh(bh),
            function(hh, bh) {
              let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Vh, kh, Oh;
              if (!bh) return;
              const vh = Bh.serviceName,
                Zh = null !== (Vh = null !== (kh = xh.serviceName) && void 0 !== kh ? kh : null === (Oh = hh.metas.value.app) || void 0 === Oh ? void 0 : Oh.name) && void 0 !== Vh ? Vh : "";
              vh && vh !== Zh && hh.api.pushEvent(Qb, {
                serviceName: vh,
                previousServiceName: Zh
              })
            }(xh, Wh, Rh, oh), Vh = !0;
          try {
            xh.api.setSession(bh.sessionMeta)
          } finally {
            Vh = !1
          }
        }
      }
    }

    function Nb(hh) {
      const bh = {};
      for (const Bh of Object.keys(hh)) {
        const xh = hh[Bh];
        void 0 !== xh && (bh[Bh] = xh)
      }
      return bh
    }

    function gb() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== hh && void 0 !== hh ? hh : {}, function() {
        const hh = new WeakSet;
        return function(bh, Bh) {
          if (ph(Bh) && null !== Bh) {
            if (hh.has(Bh)) return null;
            hh.add(Bh)
          }
          return Bh
        }
      }())
    }

    function Fb() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const bh = {};
      for (const [Bh, xh] of Object.entries(hh)) bh[Bh] = ph(xh) && null !== xh ? gb(xh) : String(xh);
      return bh
    }
    var sb = class hh {
      constructor() {
        var bh = this;
        let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : th;
        this.context = Bh, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = hh => {
          this.adopting = !0;
          try {
            var bh;
            null === (bh = this.context.api) || void 0 === bh || bh.setSession(hh)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: hh = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return bh.updateUserSession({
            refreshActivity: hh
          })
        }, this.recordActivity = Jb({
          fetchUserSession: hh.fetchUserSession,
          storeUserSession: hh.storeUserSession,
          updateInterval: vh
        }), this.updateUserSession = Ib({
          fetchUserSession: hh.fetchUserSession,
          storeUserSession: hh.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: vh
        }, Bh), this.init()
      }
      static removeUserSession() {
        Bb(Vh, hh.storageTypeLocal)
      }
      static storeUserSession(bh) {
        bb(Vh, gb(bh), hh.storageTypeLocal)
      }
      static fetchUserSession() {
        const bh = hb(Vh, hh.storageTypeLocal);
        return bh ? JSON.parse(bh) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var hh;
            this.updateSession({
              refreshActivity: !1
            });
            const bh = null === (hh = this.context.api) || void 0 === hh || null === (hh = hh.getSession()) || void 0 === hh ? void 0 : hh.id;
            bh && this.recordActivity(bh)
          }
        })), this.context.metas.addListener(ab({
          fetchUserSession: hh.fetchUserSession,
          storeUserSession: hh.storeUserSession
        }, this.context))
      }
    };
    sb.storageTypeLocal = Eh;
    var qb = class hh {
      constructor() {
        var bh = this;
        let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : th;
        this.context = Bh, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: hh = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return bh.updateUserSession({
            refreshActivity: hh
          })
        }, this.recordActivity = Jb({
          fetchUserSession: hh.fetchUserSession,
          storeUserSession: hh.storeUserSession,
          updateInterval: vh
        }), this.updateUserSession = Ib({
          fetchUserSession: hh.fetchUserSession,
          storeUserSession: hh.storeUserSession,
          updateInterval: vh
        }, Bh), this.init()
      }
      static removeUserSession() {
        Bb(Vh, hh.storageTypeSession)
      }
      static storeUserSession(bh) {
        bb(Vh, gb(bh), hh.storageTypeSession)
      }
      static fetchUserSession() {
        const bh = hb(Vh, hh.storageTypeSession);
        return bh ? JSON.parse(bh) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var hh;
            this.updateSession({
              refreshActivity: !1
            });
            const bh = null === (hh = this.context.api) || void 0 === hh || null === (hh = hh.getSession()) || void 0 === hh ? void 0 : hh.id;
            bh && this.recordActivity(bh)
          }
        })), this.context.metas.addListener(ab({
          fetchUserSession: hh.fetchUserSession,
          storeUserSession: hh.storeUserSession
        }, this.context))
      }
    };
    qb.storageTypeSession = Mh;
    const zb = new WeakMap;

    function cb(hh) {
      let bh = zb.get(hh);
      if (!bh) {
        let Bh = [],
          xh = [];
        bh = {
          addSessionUpdateListener: hh => {
            Bh.push(hh)
          },
          removeSessionUpdateListener: hh => {
            Bh = Bh.filter((bh => bh !== hh))
          },
          notifySessionUpdate: hh => {
            Bh.forEach((bh => bh(hh)))
          },
          shouldCapture: () => xh.every((hh => hh())),
          addCaptureFilter: hh => {
            xh.push(hh)
          },
          removeCaptureFilter: hh => {
            xh = xh.filter((bh => bh !== hh))
          }
        }, zb.set(hh, bh)
      }
      return bh
    }
    var Db = class {
      constructor(hh, bh, Bh) {
        this.metas = hh, this.transports = bh, this.onActivate = Bh, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = hh => {
          var bh, Bh, xh;
          const Vh = this.pending;
          var kh, Oh;
          if ("overrides" === hh.type) return void(this.pending = {
            reset: null !== (kh = null === Vh || void 0 === Vh ? void 0 : Vh.reset) && void 0 !== kh && kh,
            inheritOverrides: null === (Oh = null === Vh || void 0 === Vh ? void 0 : Vh.inheritOverrides) || void 0 === Oh || Oh,
            session: nb(nb({}, null === Vh || void 0 === Vh ? void 0 : Vh.session), {}, {
              overrides: nb(nb({}, null === Vh || void 0 === Vh ? void 0 : Vh.session.overrides), hh.overrides)
            })
          });
          const vh = hh.session,
            Zh = Ph(vh) || null != vh && "id" in vh && !vh.id,
            Rh = null !== (bh = null === vh || void 0 === vh ? void 0 : vh.overrides) && void 0 !== bh ? bh : null === Vh || void 0 === Vh ? void 0 : Vh.session.overrides;
          this.pending = {
            reset: Zh || !(null === vh || void 0 === vh ? void 0 : vh.id) && null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.reset) && void 0 !== Bh && Bh,
            inheritOverrides: !(!hh.overrides && void 0 !== (null === vh || void 0 === vh ? void 0 : vh.overrides)) && (null === (xh = null === Vh || void 0 === Vh ? void 0 : Vh.inheritOverrides) || void 0 === xh || xh),
            session: {
              id: null === vh || void 0 === vh ? void 0 : vh.id,
              attributes: (null === vh || void 0 === vh ? void 0 : vh.attributes) && nb({}, vh.attributes),
              overrides: hh.overrides ? nb(nb({}, null === Vh || void 0 === Vh ? void 0 : Vh.session.overrides), hh.overrides) : Rh && nb({}, Rh)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var hh, bh;
        this.waiting = !0, cb(this.metas).addSessionUpdateListener(this.recordUpdate), cb(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (hh = (bh = this.metas).addCaptureListener) || void 0 === hh || hh.call(bh, this.activate), this.activate()
      }
      destroy() {
        var hh, bh;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), cb(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (hh = (bh = this.metas).removeCaptureListener) || void 0 === hh || hh.call(bh, this.activate), cb(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function jb(hh) {
      return (null === hh || void 0 === hh ? void 0 : hh.persistent) ? sb : qb
    }

    function eb() {}
    let Gb = function(hh) {
      return hh[hh.OFF = 0] = "OFF", hh[hh.ERROR = 1] = "ERROR", hh[hh.WARN = 2] = "WARN", hh[hh.INFO = 3] = "INFO", hh[hh.VERBOSE = 4] = "VERBOSE", hh
    }({});
    const yb = {
        debug: eb,
        error: eb,
        info: eb,
        prefix: "Faro",
        warn: eb
      },
      Pb = 1;

    function rb(hh) {
      return rb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
        return typeof hh
      } : function(hh) {
        return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
      }, rb(hh)
    }

    function Ub(hh) {
      var bh = function(hh, bh) {
        if ("object" != rb(hh) || !hh) return hh;
        var Bh = hh[Symbol.toPrimitive];
        if (void 0 !== Bh) {
          var xh = Bh.call(hh, bh || "default");
          if ("object" != rb(xh)) return xh;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === bh ? String : Number)(hh)
      }(hh, "string");
      return "symbol" == rb(bh) ? bh : bh + ""
    }

    function Ab(hh, bh, Bh) {
      return (bh = Ub(bh)) in hh ? Object.defineProperty(hh, bh, {
        value: Bh,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : hh[bh] = Bh, hh
    }

    function Mb(hh, bh) {
      var Bh = Object.keys(hh);
      if (Object.getOwnPropertySymbols) {
        var xh = Object.getOwnPropertySymbols(hh);
        bh && (xh = xh.filter((function(bh) {
          return Object.getOwnPropertyDescriptor(hh, bh).enumerable
        }))), Bh.push.apply(Bh, xh)
      }
      return Bh
    }

    function Eb(hh) {
      for (var bh = 1; bh < arguments.length; bh++) {
        var Bh = null != arguments[bh] ? arguments[bh] : {};
        bh % 2 ? Mb(Object(Bh), !0).forEach((function(bh) {
          Ab(hh, bh, Bh[bh])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Mb(Object(Bh)).forEach((function(bh) {
          Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
        }))
      }
      return hh
    }
    const ub = Eb({}, console);
    var hB = class {
        constructor() {
          this.unpatchedConsole = ub, this.internalLogger = yb, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          this.internalLogger.debug(`${this.name}\n`, ...bh)
        }
        logInfo() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          this.internalLogger.info(`${this.name}\n`, ...bh)
        }
        logWarn() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          this.internalLogger.warn(`${this.name}\n`, ...bh)
        }
        logError() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          this.internalLogger.error(`${this.name}\n`, ...bh)
        }
      },
      bB = class extends hB {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const BB = "2.12.1";
    var xB = class extends bB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = BB, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(hh) {
        var bh;
        const Bh = hh.session;
        if (Bh && Bh.id !== (null === (bh = this.notifiedSession) || void 0 === bh ? void 0 : bh.id)) {
          var xh;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Bh);
          if (this.notifiedSession && this.notifiedSession.id === (null === (xh = Bh.attributes) || void 0 === xh ? void 0 : xh.previousSession)) return this.api.pushEvent(Yb, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Bh);
          this.notifiedSession = Bh, this.api.pushEvent(Cb, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(hh, bh, Bh) {
        const xh = null === Bh || void 0 === Bh ? void 0 : Bh.session;
        let Vh, kh, Oh = hh.fetchUserSession();
        if (bh.persistent && bh.maxSessionPersistenceTime && Oh) {
          const hh = Wb();
          Oh.lastActivity < hh - bh.maxSessionPersistenceTime && (sb.removeUserSession(), Oh = null)
        }
        const vh = db(Oh);
        if ((null === Bh || void 0 === Bh ? void 0 : Bh.reset) || !vh || (null === xh || void 0 === xh ? void 0 : xh.id) && xh.id !== (null === Oh || void 0 === Oh ? void 0 : Oh.sessionId)) {
          var Zh, Rh, nh, oh, Wh, Th;
          kh = pb({
            sessionId: (null === Bh || void 0 === Bh ? void 0 : Bh.reset) ? void 0 : null !== (Zh = null === xh || void 0 === xh ? void 0 : xh.id) && void 0 !== Zh ? Zh : null === (Rh = bh.session) || void 0 === Rh ? void 0 : Rh.id,
            isSampled: ob(this)
          }, this);
          const hh = kh.sessionId,
            Hh = Bh && vh ? null === Oh || void 0 === Oh || null === (nh = Oh.sessionMeta) || void 0 === nh ? void 0 : nh.overrides : void 0,
            th = Hh ? nb(nb({}, null === (oh = bh.session) || void 0 === oh ? void 0 : oh.overrides), Hh) : null === (Wh = bh.session) || void 0 === Wh ? void 0 : Wh.overrides;
          kh.sessionMeta = nb({
            id: hh,
            attributes: nb({
              isSampled: kh.isSampled.toString()
            }, null === (Th = bh.session) || void 0 === Th ? void 0 : Th.attributes)
          }, th ? {
            overrides: th
          } : {}), Vh = Cb
        } else {
          var Hh, th;
          const hh = null === Oh || void 0 === Oh ? void 0 : Oh.sessionId;
          kh = pb({
            sessionId: hh,
            isSampled: Oh.isSampled || !1,
            started: null === Oh || void 0 === Oh ? void 0 : Oh.started
          }, this);
          const Bh = null === Oh || void 0 === Oh ? void 0 : Oh.sessionMeta,
            xh = nb(nb({}, null === (Hh = bh.session) || void 0 === Hh ? void 0 : Hh.overrides), null === Bh || void 0 === Bh ? void 0 : Bh.overrides);
          kh.sessionMeta = nb(nb({}, bh.session), {}, {
            id: hh,
            attributes: nb(nb(nb({}, null === (th = bh.session) || void 0 === th ? void 0 : th.attributes), null === Bh || void 0 === Bh ? void 0 : Bh.attributes), {}, {
              isSampled: kh.isSampled.toString()
            }),
            overrides: xh
          }), Vh = ib
        }
        var fh;
        if (xh && (kh.sessionMeta = nb(nb({}, kh.sessionMeta), {}, {
            attributes: nb(nb(nb({}, null === (fh = kh.sessionMeta) || void 0 === fh ? void 0 : fh.attributes), xh.attributes), {}, {
              isSampled: kh.isSampled.toString()
            })
          }), xh.overrides)) {
          const hh = (null === Bh || void 0 === Bh ? void 0 : Bh.inheritOverrides) ? nb(nb({}, kh.sessionMeta.overrides), xh.overrides) : xh.overrides;
          Object.keys(hh).length > 0 ? kh.sessionMeta.overrides = hh : delete kh.sessionMeta.overrides
        }
        return {
          initialSession: kh,
          lifecycleType: Vh
        }
      }
      registerBeforeSendHook(hh) {
        var bh;
        this.beforeSendHook = bh => {
          var Bh, xh;
          const Vh = null === (Bh = bh.meta.session) || void 0 === Bh ? void 0 : Bh.id;
          Vh && !this.transports.isPaused() && hh(Vh);
          const kh = null === (xh = bh.meta.session) || void 0 === xh ? void 0 : xh.attributes;
          if (kh && "true" === (null === kh || void 0 === kh ? void 0 : kh.isSampled)) {
            var Oh;
            let hh = JSON.parse(JSON.stringify(bh));
            const Bh = null === (Oh = hh.meta.session) || void 0 === Oh ? void 0 : Oh.attributes;
            var vh;
            if (null === Bh || void 0 === Bh || delete Bh.isSampled, 0 === Object.keys(null !== Bh && void 0 !== Bh ? Bh : {}).length) null === (vh = hh.meta.session) || void 0 === vh || delete vh.attributes;
            return hh
          }
          return null
        }, null === (bh = this.transports) || void 0 === bh || bh.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var hh;
        this.logDebug("init session instrumentation");
        const bh = document.prerendering;
        var Bh;
        if ((null === (hh = this.config.sessionTracking) || void 0 === hh ? void 0 : hh.enabled) && (bh || this.prerenderSession)) return null !== (Bh = this.prerenderSession) && void 0 !== Bh || (this.prerenderSession = new Db(this.metas, this.transports, (hh => {
          this.prerenderSession = void 0, this.initializeSession(hh)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(hh) {
        const bh = this.config.sessionTracking;
        if (null === bh || void 0 === bh ? void 0 : bh.enabled) {
          var Bh, xh;
          const Vh = jb(bh),
            kh = new Vh(this);
          this.isAdoptingSession = kh.isAdopting, this.registerBeforeSendHook(kh.recordActivity);
          const {
            initialSession: Oh,
            lifecycleType: vh
          } = this.createInitialSession(Vh, bh, hh);
          Vh.storeUserSession(Oh);
          const Zh = Oh.sessionMeta;
          this.notifiedSession = Zh, this.api.setSession(Zh), this.captureListener = () => {
            this.transports.isPaused() || kh.updateSession({
              refreshActivity: !1
            })
          }, null === (Bh = (xh = this.metas).addCaptureListener) || void 0 === Bh || Bh.call(xh, this.captureListener), vh === Cb && this.api.pushEvent(Cb, {}, void 0, {
            skipDedupe: !0
          }), vh === ib && this.api.pushEvent(ib, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var hh, bh, Bh;
        (null === (hh = this.prerenderSession) || void 0 === hh || hh.destroy(), this.captureListener) && (null === (bh = (Bh = this.metas).removeCaptureListener) || void 0 === bh || bh.call(Bh, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function VB(hh, bh, Bh, xh) {
      const Vh = {
        filename: hh || document.location.href,
        function: bh || "?"
      };
      return void 0 !== Bh && (Vh.lineno = Bh), void 0 !== xh && (Vh.colno = xh), Vh
    }
    const kB = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      OB = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      vB = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      ZB = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      RB = "safari-extension",
      nB = "safari-web-extension",
      oB = /Minified React error #\d+;/i;

    function WB(hh, bh) {
      const Bh = null === hh || void 0 === hh ? void 0 : hh.includes(RB),
        xh = !Bh && (null === hh || void 0 === hh ? void 0 : hh.includes("safari-web-extension"));
      return Bh || xh ? [(null === hh || void 0 === hh ? void 0 : hh.includes("@")) ? hh.split("@")[0] : hh, Bh ? `${RB}:${bh}` : `${nB}:${bh}`] : [hh, bh]
    }
    const TB = 1024;

    function HB(hh) {
      let bh = [];
      hh.stacktrace ? bh = hh.stacktrace.split("\n").filter(((hh, bh) => bh % 2 === 0)) : hh.stack && (bh = hh.stack.split("\n"));
      const Bh = bh.reduce(((bh, Bh, xh) => {
        if (Bh.length > TB) return bh;
        let Vh, kh, Oh, vh, Zh;
        if (Vh = kB.exec(Bh)) {
          if (kh = Vh[1], Oh = Vh[2], vh = Vh[3], Zh = Vh[4], null === Oh || void 0 === Oh ? void 0 : Oh.startsWith("eval")) {
            const hh = OB.exec(Oh);
            hh && (Oh = hh[1], vh = hh[2], Zh = hh[3])
          }
          Oh = (null === Oh || void 0 === Oh ? void 0 : Oh.startsWith("address at ")) ? Oh.substring(11) : Oh, [kh, Oh] = WB(kh, Oh)
        } else if (Vh = vB.exec(Bh)) {
          if (kh = Vh[1], Oh = Vh[3], vh = Vh[4], Zh = Vh[5], Oh && Oh.includes(" > eval")) {
            const hh = ZB.exec(Oh);
            hh && (kh = kh || "eval", Oh = hh[1], vh = hh[2])
          } else 0 === xh && !Zh && ih(hh.columnNumber) && (Zh = String(hh.columnNumber + 1));
          [kh, Oh] = WB(kh, Oh)
        }
        return (Oh || kh) && bh.push(VB(Oh, kh, vh ? Number(vh) : void 0, Zh ? Number(Zh) : void 0)), bh
      }), []);
      return oB.test(hh.message) ? Bh.slice(1) : Bh
    }

    function tB(hh) {
      return {
        frames: HB(hh)
      }
    }
    const fB = "http-request-start",
      XB = "http-request-end";
    var KB = class hh {
      constructor() {
        this.subscribers = []
      }
      subscribe(hh) {
        return this.subscribers.push(hh), {
          unsubscribe: () => this.unsubscribe(hh)
        }
      }
      unsubscribe(hh) {
        this.subscribers = this.subscribers.filter((bh => bh !== hh))
      }
      notify(hh) {
        this.subscribers.forEach((bh => bh(hh)))
      }
      first() {
        const bh = new hh,
          Bh = hh => {
            bh.notify(hh), xh.unsubscribe()
          },
          xh = this.subscribe(Bh),
          Vh = bh.unsubscribe.bind(bh);
        return this.withUnsubscribeOverride(bh, Vh, Bh)
      }
      takeWhile(bh) {
        const Bh = new hh,
          xh = hh => {
            bh(hh) ? Bh.notify(hh) : Bh.unsubscribe(xh)
          };
        this.subscribe(xh);
        const Vh = Bh.unsubscribe.bind(Bh);
        return this.withUnsubscribeOverride(Bh, Vh, xh)
      }
      filter(bh) {
        const Bh = new hh,
          xh = hh => {
            bh(hh) && Bh.notify(hh)
          };
        this.subscribe(xh);
        const Vh = Bh.unsubscribe.bind(Bh);
        return this.withUnsubscribeOverride(Bh, Vh, xh)
      }
      merge() {
        const bh = new hh,
          Bh = [];
        for (var xh = arguments.length, Vh = new Array(xh), kh = 0; kh < xh; kh++) Vh[kh] = arguments[kh];
        Vh.forEach((hh => {
          const xh = hh.subscribe((hh => {
            bh.notify(hh)
          }));
          Bh.push(xh)
        }));
        const Oh = bh.unsubscribeAll.bind(bh);
        return bh.unsubscribe = () => {
          Bh.forEach((hh => hh.unsubscribe())), Oh()
        }, bh
      }
      withUnsubscribeOverride(hh, bh, Bh) {
        return hh.unsubscribe = hh => {
          bh(hh), this.unsubscribe(Bh)
        }, hh
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let mB = function(hh) {
      return hh.TRACE = "trace", hh.DEBUG = "debug", hh.INFO = "info", hh.LOG = "log", hh.WARN = "warn", hh.ERROR = "error", hh
    }({});
    const wB = "log",
      lB = ["trace", "debug", "info", "log", "warn", "error"];
    let CB, iB = !1;
    const YB = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      QB = "Error",
      LB = hh => hh.map((hh => ph(hh) ? gb(hh) : String(hh))).join(" ");

    function pB(hh) {
      let bh, Bh, xh, Vh, kh = [];
      if (qh(hh) && hh.error) bh = hh.error.message, Bh = hh.error.name, kh = HB(hh.error);
      else if ((xh = zh(hh)) || ch(hh)) {
        const {
          name: Vh,
          message: kh
        } = hh;
        Bh = null !== Vh && void 0 !== Vh ? Vh : xh ? "DOMError" : "DOMException", bh = kh ? `${Bh}: ${kh}` : Bh
      } else sh(hh) ? (Bh = hh.name, bh = hh.message, kh = HB(hh)) : (ph(hh) || (Vh = gh(hh))) && (Bh = Vh ? hh.constructor.name : void 0, bh = `Non-Error exception captured with keys: ${Object.keys(hh)}`);
      return [bh, Bh, kh]
    }

    function dB(hh) {
      const [bh, Bh, xh, Vh, kh] = hh;
      let Oh, vh, Zh = [];
      const Rh = Ch(bh),
        nh = VB(Bh, "?", xh, Vh);
      return kh || !Rh ? ([Oh, vh, Zh] = pB(null !== kh && void 0 !== kh ? kh : bh), 0 === Zh.length && (Zh = [nh])) : Rh && ([Oh, vh] = function(hh) {
        var bh, Bh;
        const xh = hh.match(YB),
          Vh = null !== (bh = null === xh || void 0 === xh ? void 0 : xh[1]) && void 0 !== bh ? bh : QB;
        return [null !== (Bh = null === xh || void 0 === xh ? void 0 : xh[2]) && void 0 !== Bh ? Bh : hh, Vh]
      }(bh), Zh = [nh]), {
        value: Oh,
        type: vh,
        stackFrames: Zh
      }
    }

    function IB(hh, bh) {
      return sh(hh[0]) ? dB(hh) : {
        value: bh(hh)
      }
    }
    const JB = hh => hh.map((hh => {
      try {
        return String(hh)
      } catch (bh) {
        return ""
      }
    })).join(" ");
    var SB = class hh extends bB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = BB, this.errorSerializer = JB
      }
      initialize() {
        var bh, Bh;
        const xh = this.config.consoleInstrumentation,
          Vh = (null === xh || void 0 === xh ? void 0 : xh.serializeErrors) || !!(null === xh || void 0 === xh ? void 0 : xh.errorSerializer);
        this.errorSerializer = Vh ? null !== (bh = null === xh || void 0 === xh ? void 0 : xh.errorSerializer) && void 0 !== bh ? bh : LB : JB;
        const kh = null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.disabledLevels) && void 0 !== Bh ? Bh : hh.defaultDisabledLevels,
          Oh = function(hh) {
            if (CB || (CB = new KB), !iB) {
              const bh = null !== hh && void 0 !== hh ? hh : ub;
              lB.forEach((hh => {
                console[hh] = function() {
                  for (var Bh, xh = arguments.length, Vh = new Array(xh), kh = 0; kh < xh; kh++) Vh[kh] = arguments[kh];
                  CB.notify({
                    type: "console",
                    level: hh,
                    args: Vh
                  }), null === (Bh = bh[hh]) || void 0 === Bh || Bh.apply(console, Vh)
                }
              })), iB = !0
            }
            return CB
          }(this.unpatchedConsole);
        this.subscription = Oh.subscribe((bh => {
          let {
            level: Bh,
            args: Vh
          } = bh;
          if (!kh.includes(Bh)) try {
            if (Bh !== mB.ERROR || (null === xh || void 0 === xh ? void 0 : xh.consoleErrorAsLog))
              if (Bh === mB.ERROR && (null === xh || void 0 === xh ? void 0 : xh.consoleErrorAsLog)) {
                const {
                  value: bh,
                  type: xh,
                  stackFrames: kh
                } = IB(Vh, this.errorSerializer);
                this.api.pushLog(bh ? [hh.consoleErrorPrefix + bh] : Vh, {
                  level: Bh,
                  context: {
                    value: null !== bh && void 0 !== bh ? bh : "",
                    type: null !== xh && void 0 !== xh ? xh : "",
                    stackFrames: (null === kh || void 0 === kh ? void 0 : kh.length) ? LB(kh) : ""
                  }
                })
              } else this.api.pushLog(Vh, {
                level: Bh
              });
            else {
              const {
                value: bh,
                type: Bh,
                stackFrames: xh
              } = IB(Vh, this.errorSerializer);
              if (bh && !Bh && !xh) return void this.api.pushError(new Error(hh.consoleErrorPrefix + bh));
              this.api.pushError(new Error(hh.consoleErrorPrefix + bh), {
                type: Bh,
                stackFrames: xh
              })
            }
          } catch (Oh) {
            this.logError(Oh)
          }
        }))
      }
      destroy() {
        var hh;
        null === (hh = this.subscription) || void 0 === hh || hh.unsubscribe(), this.subscription = void 0
      }
    };
    SB.defaultDisabledLevels = [mB.DEBUG, mB.TRACE, mB.LOG], SB.consoleErrorPrefix = "console.error: ";
    const aB = [];
    var NB = class extends bB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = BB
      }
      initialize() {
        this.logDebug("Initializing"),
          function(hh) {
            const bh = window.onerror;
            window.onerror = function() {
              for (var Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
              try {
                const {
                  value: bh,
                  type: Bh,
                  stackFrames: Vh
                } = dB(xh), kh = xh[4];
                if (bh) {
                  const xh = {
                    type: Bh,
                    stackFrames: Vh
                  };
                  null != kh && (xh.originalError = kh), hh.pushError(new Error(bh), xh)
                }
              } finally {
                null === bh || void 0 === bh || bh.apply(window, xh)
              }
            }
          }(this.api),
          function(hh) {
            const bh = bh => {
              var Bh;
              let xh, Vh, kh = bh;
              if (kh.reason) kh = bh.reason;
              else if (null === (Bh = bh.detail) || void 0 === Bh ? void 0 : Bh.reason) {
                var Oh;
                kh = null === (Oh = bh.detail) || void 0 === Oh ? void 0 : Oh.reason
              }
              let vh = [];
              ah(kh) ? (xh = `Non-Error promise rejection captured with value: ${String(kh)}`, Vh = "UnhandledRejection") : [xh, Vh, vh] = pB(kh), xh && hh.pushError(new Error(xh), {
                type: Vh,
                stackFrames: vh
              })
            };
            window.addEventListener("unhandledrejection", bh), aB.push(bh)
          }(this.api)
      }
    };
    const gB = "unknown";
    var FB = class extends bB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = BB, this.waitingForActivation = !1, this.sendViewChangedEvent = hh => {
          var bh;
          if (this.waitingForActivation || document.prerendering) return;
          const Bh = hh.view;
          if (Bh && Bh.name !== (null === (bh = this.notifiedView) || void 0 === bh ? void 0 : bh.name)) {
            var xh, Vh, kh;
            const hh = null !== (xh = null === (Vh = this.notifiedView) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : gB;
            this.notifiedView = Bh, this.api.pushEvent(lb, {
              fromView: hh,
              toView: null !== (kh = Bh.name) && void 0 !== kh ? kh : gB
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
    class sB {
      t;
      o = 0;
      i = [];
      l(hh) {
        if (hh.hadRecentInput) return;
        const bh = this.i[0],
          Bh = this.i.at(-1);
        this.o && bh && Bh && hh.startTime - Bh.startTime < 1e3 && hh.startTime - bh.startTime < 5e3 ? (this.o += hh.value, this.i.push(hh)) : (this.o = hh.value, this.i = [hh]), this.t?.(hh)
      }
    }
    const qB = () => {
        const hh = performance.getEntriesByType("navigation")[0];
        if (hh && hh.responseStart > 0 && hh.responseStart < performance.now()) return hh
      },
      zB = hh => {
        if ("loading" === document.readyState) return "loading";
        const bh = qB();
        if (bh) {
          if (hh < bh.domInteractive) return "loading";
          if (0 === bh.domContentLoadedEventStart || hh < bh.domContentLoadedEventStart) return "dom-interactive";
          if (0 === bh.domComplete || hh < bh.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      cB = hh => {
        const bh = hh.nodeName;
        return 1 === hh.nodeType ? bh.toLowerCase() : bh.toUpperCase().replace(/^#/, "")
      },
      DB = hh => {
        let bh = "";
        try {
          for (; 9 !== hh?.nodeType;) {
            const Bh = hh,
              xh = Bh.id ? "#" + Bh.id : [cB(Bh), ...Array.from(Bh.classList ?? []).sort()].join(".");
            if (bh.length + xh.length > 99) return bh || xh;
            if (bh = bh ? xh + ">" + bh : xh, Bh.id) break;
            hh = Bh.parentNode
          }
        } catch {}
        return bh
      },
      jB = new WeakMap;

    function eB(hh, bh) {
      let Bh = jB.get(bh);
      return Bh || (Bh = new WeakMap, jB.set(bh, Bh)), Bh.get(hh) || Bh.set(hh, new bh), Bh.get(hh)
    }
    let GB = -1;
    const yB = () => GB,
      PB = hh => {
        addEventListener("pageshow", (bh => {
          bh.persisted && (GB = bh.timeStamp, hh(bh))
        }), !0)
      },
      rB = (hh, bh, Bh, xh) => {
        let Vh, kh;
        return Oh => {
          bh.value >= 0 && (Oh || xh) && (kh = bh.value - (Vh ?? 0), (kh || void 0 === Vh) && (Vh = bh.value, bh.delta = kh, bh.rating = ((hh, bh) => hh > bh[1] ? "poor" : hh > bh[0] ? "needs-improvement" : "good")(bh.value, Bh), hh(bh)))
        }
      },
      UB = hh => {
        requestAnimationFrame((() => requestAnimationFrame((() => hh()))))
      },
      AB = () => qB()?.activationStart ?? 0;
    let MB = -1;
    const EB = new Set,
      uB = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      hx = hh => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === hh.type)
            for (const hh of EB) hh();
          isFinite(MB) || (MB = "visibilitychange" === hh.type ? hh.timeStamp : 0, removeEventListener("prerenderingchange", hx, !0))
        }
      },
      bx = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (MB = 1 / 0), MB < 0) {
          const hh = AB(),
            bh = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((bh => "hidden" === bh.name && bh.startTime >= hh))?.startTime;
          MB = bh ?? uB(), addEventListener("visibilitychange", hx, !0), addEventListener("prerenderingchange", hx, !0), PB((() => {
            setTimeout((() => {
              MB = uB()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return MB
          },
          onHidden(hh) {
            EB.add(hh)
          }
        }
      },
      Bx = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Bh = arguments.length > 2 ? arguments[2] : void 0,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vh = arguments.length > 4 ? arguments[4] : void 0,
          kh = arguments.length > 5 ? arguments[5] : void 0,
          Oh = arguments.length > 6 ? arguments[6] : void 0;
        const vh = qB(),
          Zh = vh?.navigationId || 0;
        let Rh = "navigate";
        return Bh ? Rh = Bh : yB() >= 0 ? Rh = "back-forward-cache" : vh && (document.prerendering || AB() > 0 ? Rh = "prerender" : document.wasDiscarded ? Rh = "restore" : vh.type && (Rh = vh.type.replace(/_/g, "-"))), {
          name: hh,
          value: bh,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Rh,
          navigationId: xh || Zh,
          navigationInteractionId: Vh,
          navigationURL: kh || vh?.name,
          navigationStartTime: Oh || 0
        }
      },
      xx = function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const xh = hh.filter((hh => PerformanceObserver.supportedEntryTypes.includes(hh)));
          if (xh.length > 0) {
            const hh = new PerformanceObserver((hh => {
              queueMicrotask((() => {
                const Bh = hh.getEntries();
                xh.length > 1 && Bh.sort(((hh, bh) => hh.startTime + hh.duration - (bh.startTime + bh.duration))), bh(Bh)
              }))
            }));
            for (const bh of xh) hh.observe({
              type: bh,
              buffered: !0,
              ...Bh
            });
            return hh
          }
        } catch {}
      },
      Vx = hh => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && hh && hh.reportSoftNavs,
      kx = (hh, bh) => {
        if (hh.set(bh.navigationId, bh), hh.size > 2) {
          const bh = hh.keys().next().value;
          void 0 !== bh && hh.delete(bh)
        }
      },
      Ox = hh => {
        let bh = !1;
        return () => {
          bh || (hh(), bh = !0)
        }
      };
    class vx {
      u
    }
    const Zx = hh => {
        document.prerendering ? addEventListener("prerenderingchange", hh, !0) : hh()
      },
      Rx = [1800, 3e3],
      nx = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = Vx(bh);
        Zx((() => {
          const xh = eB(bh, vx),
            Vh = bx();
          let kh, Oh = Bx("FCP");
          const vh = xx(["paint"], (hh => {
            for (const bh of hh) "first-contentful-paint" === bh.name && (vh.disconnect(), bh.startTime < Vh.firstHiddenTime && (Oh.value = Math.max(bh.startTime - AB(), 0), Oh.entries.push(bh), Oh.navigationId = bh.navigationId || Oh.navigationId, kh(!0)))
          }));
          vh && (kh = rB(hh, Oh, Rx, bh.reportAllChanges), PB((Bh => {
            Oh = Bx("FCP", -1, "back-forward-cache", Oh.navigationId, Oh.navigationInteractionId, Oh.navigationURL, yB()), kh = rB(hh, Oh, Rx, bh.reportAllChanges), UB((() => {
              Oh.value = performance.now() - Bh.timeStamp, kh(!0)
            }))
          }))), Bh && xx(["soft-navigation"], (Bh => {
            Bh.forEach((Bh => {
              xh.u && Bh.navigationId && kx(xh.u, Bh);
              const Vh = Math.max((Bh.presentationTime || Bh.paintTime || 0) - Bh.startTime, 0);
              Oh = Bx("FCP", Vh, "soft-navigation", Bh.navigationId, Bh.interactionId, Bh.name, Bh.startTime), kh = rB(hh, Oh, Rx, bh.reportAllChanges), kh(!0)
            }))
          }), bh)
        }))
      },
      ox = [.1, .25],
      Wx = hh => hh.find((hh => 1 === hh.node?.nodeType)) || hh[0];
    let Tx = 0,
      Hx = 1 / 0,
      tx = 0;
    const fx = hh => {
      for (const bh of hh) bh.interactionId && (Hx = Math.min(Hx, bh.interactionId), tx = Math.max(tx, bh.interactionId), Tx = tx ? (tx - Hx) / 7 + 1 : 0)
    };
    let Xx;
    const Kx = () => Xx ? Tx : performance.interactionCount ?? 0;
    class mx {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Kx() - this.h
      }
      D() {
        this.h = Kx(), this.v.length = 0, this.p.clear()
      }
      S(hh) {
        const bh = this.T(),
          Bh = Math.min(this.v.length - 1, Math.floor(bh / 50));
        return !bh || -1 !== Bh || "soft-navigation" !== hh && "back-forward-cache" !== hh ? this.v[Bh] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(hh) {
        if (this.m?.(hh), !hh.interactionId) return;
        const bh = this.v.at(-1);
        let Bh = this.p.get(hh.interactionId);
        if (Bh || this.v.length < 10 || hh.duration > bh.k) {
          if (Bh ? hh.duration > Bh.k ? (Bh.entries = [hh], Bh.k = hh.duration) : hh.duration === Bh.k && hh.startTime === Bh.entries[0].startTime && Bh.entries.push(hh) : (Bh = {
              id: hh.interactionId,
              entries: [hh],
              k: hh.duration
            }, this.p.set(Bh.id, Bh), this.v.push(Bh)), this.v.sort(((hh, bh) => bh.k - hh.k)), this.v.length > 10) {
            const hh = this.v.splice(10);
            for (const bh of hh) this.p.delete(bh.id)
          }
          this.M?.(Bh)
        }
      }
    }
    const wx = hh => {
        const bh = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Bh = globalThis.requestIdleCallback || setTimeout,
          xh = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) hh();
        else {
          const Vh = Ox(hh);
          let kh = -1;
          const Oh = () => {
            xh(kh), Vh()
          };
          addEventListener("visibilitychange", Oh, {
            once: !0,
            capture: !0
          }), kh = Bh((() => {
            removeEventListener("visibilitychange", Oh, {
              capture: !0
            }), Vh()
          }), {
            timeout: bh
          })
        }
      },
      lx = [200, 500],
      Cx = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bh = eB(bh = Object.assign({}, bh), mx);
        let xh = [],
          Vh = [],
          kh = 0;
        const Oh = new WeakMap,
          vh = new WeakMap;
        let Zh = !1;
        const Rh = () => {
            Zh || (Zh = !0, wx(nh))
          },
          nh = () => {
            const hh = new Set(Bh.v.map((hh => Oh.get(hh.entries[0])))),
              bh = Vh.length - 10;
            Vh = Vh.filter(((Bh, xh) => xh >= bh || hh.has(Bh)));
            const vh = new Set;
            for (const Bh of Vh) {
              const hh = oh(Bh.startTime, Bh.processingEnd);
              for (const bh of hh) vh.add(bh)
            }
            const Rh = xh.length - 10;
            xh = xh.filter(((hh, bh) => vh.has(hh) || bh >= Rh && hh.startTime > kh)), Zh = !1
          };
        Bh.m = hh => {
          const Bh = hh.startTime + hh.duration;
          let xh;
          kh = Math.max(kh, hh.processingEnd);
          for (let kh = Vh.length - 1; kh >= 0; kh--) {
            const Oh = Vh[kh];
            if (Math.abs(Bh - Oh.renderTime) <= 8) {
              xh = Oh, xh.startTime = Math.min(hh.startTime, xh.startTime), xh.processingStart = Math.min(hh.processingStart, xh.processingStart), xh.processingEnd = Math.max(hh.processingEnd, xh.processingEnd), bh.includeProcessedEventEntries && xh.entries.push(hh);
              break
            }
          }
          xh || (xh = {
            startTime: hh.startTime,
            processingStart: hh.processingStart,
            processingEnd: hh.processingEnd,
            renderTime: Bh,
            entries: bh.includeProcessedEventEntries ? [hh] : []
          }, Vh.push(xh)), hh.interactionId && Oh.set(hh, xh), Rh()
        }, Bh.M = hh => {
          if (!vh.get(hh)) {
            const Bh = hh.entries.find((hh => hh.target))?.target;
            if (Bh) {
              const xh = bh.generateTarget?.(Bh) ?? DB(Bh);
              vh.set(hh, xh)
            } else {
              const bh = hh.entries.find((hh => hh.targetSelector))?.targetSelector;
              bh && vh.set(hh, bh)
            }
          }
        };
        const oh = (hh, bh) => {
          const Bh = [];
          for (const Vh of xh)
            if (!(Vh.startTime + Vh.duration < hh)) {
              if (Vh.startTime > bh) break;
              Bh.push(Vh)
            } return Bh
        };
        xx(["long-animation-frame"], (hh => {
            xh = xh.concat(hh), Rh()
          }), bh),
          function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Bh = bx();
            Zx((() => {
              "interactionCount" in performance || Xx || (Xx = xx(["event"], fx, {
                durationThreshold: 0
              }));
              let xh, Vh = Bx("INP");
              const kh = eB(bh, mx),
                Oh = (Bh, Oh, vh, Zh, Rh) => {
                  kh.D(), Vh = Bx("INP", -1, Bh, Oh, vh, Zh, Rh), xh = rB(hh, Vh, lx, bh.reportAllChanges)
                },
                vh = () => {
                  const hh = kh.S(Vh.navigationType);
                  hh && hh.k !== Vh.value && (Vh.value = hh.k, Vh.entries = hh.entries, xh())
                },
                Zh = hh => {
                  vh(), xh(!0), Oh("soft-navigation", hh.navigationId, hh.interactionId, hh.name, hh.startTime)
                },
                Rh = function(hh) {
                  let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  wx((() => {
                    for (const bh of hh) "soft-navigation" !== bh.entryType ? kh.l(bh) : Zh(bh);
                    vh(), bh && xh(!0)
                  }))
                },
                nh = ["event", "first-input"];
              Vx(bh) && nh.push("soft-navigation");
              const oh = xx(nh, Rh, {
                ...bh,
                durationThreshold: bh.durationThreshold ?? 40
              });
              xh = rB(hh, Vh, lx, bh.reportAllChanges), oh && (Bh.onHidden((() => {
                Rh(oh.takeRecords(), !0)
              })), PB((() => {
                Oh("back-forward-cache", Vh.navigationId, Vh.navigationInteractionId, Vh.navigationURL, yB())
              })))
            }))
          }((bh => {
            hh((hh => {
              if (0 === hh.entries.length) {
                const bh = hh.navigationStartTime || 0,
                  Bh = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: hh.value,
                    loadState: zB(bh)
                  };
                return Object.assign(hh, {
                  attribution: Bh
                })
              }
              const bh = hh.entries[0],
                xh = Oh.get(bh),
                Vh = Math.max(xh.processingStart, bh.startTime),
                kh = Math.max(bh.startTime + bh.duration, Vh),
                Zh = Math.min(xh.processingEnd, kh),
                Rh = xh.entries.sort(((hh, bh) => hh.processingStart - bh.processingStart)),
                nh = oh(bh.startTime, Zh),
                Wh = Bh.p.get(bh.interactionId),
                Th = {
                  interactionTarget: vh.get(Wh),
                  interactionType: bh.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: bh.startTime,
                  nextPaintTime: kh,
                  processedEventEntries: Rh,
                  longAnimationFrameEntries: nh,
                  inputDelay: Vh - bh.startTime,
                  processingDuration: Zh - Vh,
                  presentationDelay: kh - Zh,
                  loadState: zB(bh.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (hh => {
                const bh = hh.interactionTime,
                  Bh = hh.nextPaintTime;
                if (!hh.longAnimationFrameEntries?.length || !bh || !Bh) return;
                const xh = hh.inputDelay,
                  Vh = hh.processingDuration;
                let kh, Oh, vh = 0,
                  Zh = 0,
                  Rh = 0,
                  nh = 0;
                for (const Th of hh.longAnimationFrameEntries) {
                  Zh = Zh + Th.startTime + Th.duration - Th.styleAndLayoutStart;
                  for (const hh of Th.scripts) {
                    const Bh = hh.startTime + hh.duration;
                    if (Bh < bh) continue;
                    const Rh = Bh - Math.max(bh, hh.startTime),
                      oh = hh.duration ? Rh / hh.duration * hh.forcedStyleAndLayoutDuration : 0;
                    vh += Rh - oh, Zh += oh, Rh > nh && (Oh = hh.startTime < bh + xh ? "input-delay" : hh.startTime >= bh + xh + Vh ? "presentation-delay" : "processing-duration", kh = hh, nh = Rh)
                  }
                }
                const oh = hh.longAnimationFrameEntries.at(-1),
                  Wh = oh ? oh.startTime + oh.duration : 0;
                Wh >= bh + xh + Vh && (Rh = Bh - Wh), kh && Oh && (hh.longestScript = {
                  entry: kh,
                  subpart: Oh,
                  intersectingDuration: nh
                }), hh.totalScriptDuration = vh, hh.totalStyleAndLayoutDuration = Zh, hh.totalPaintDuration = Rh, hh.totalUnattributedDuration = Bh - bh - vh - Zh - Rh
              })(Th), Object.assign(hh, {
                attribution: Th
              })
            })(bh))
          }), bh)
      };
    class ix {
      m;
      u;
      l(hh) {
        this.m?.(hh)
      }
    }
    const Yx = [2500, 4e3];
    let Qx = 50;
    const Lx = [];
    xx(["resource"], (hh => {
      for (const bh of hh) Lx.push(bh), Lx.length > Qx && Lx.shift()
    }));
    const px = [800, 1800],
      dx = hh => {
        document.prerendering ? Zx((() => dx(hh))) : "complete" !== document.readyState ? addEventListener("load", (() => dx(hh)), !0) : setTimeout(hh)
      },
      Ix = "load_state",
      Jx = "time_to_first_byte";
    var Sx = class {
        constructor(hh, bh) {
          this.corePushMeasurement = hh, this.webVitalConfig = bh
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var hh;
          ! function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Bh = eB(bh = Object.assign({}, bh), sB),
              xh = new WeakMap;
            Bh.t = hh => {
                if (hh?.sources?.length) {
                  const Bh = Wx(hh.sources),
                    Vh = Bh?.node;
                  if (Vh) {
                    const hh = bh.generateTarget?.(Vh) ?? DB(Vh);
                    xh.set(Bh, hh)
                  }
                }
              },
              function(hh) {
                let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Bh = bx();
                nx(Ox((() => {
                  let xh, Vh = Bx("CLS", 0);
                  const kh = eB(bh, sB),
                    Oh = (Bh, Oh, vh, Zh, Rh) => {
                      Vh = Bx("CLS", 0, Bh, Oh, vh, Zh, Rh), kh.o = 0, xh = rB(hh, Vh, ox, bh.reportAllChanges)
                    },
                    vh = function() {
                      let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      kh.o > Vh.value && (Vh.value = kh.o, Vh.entries = kh.i), xh(hh)
                    },
                    Zh = hh => {
                      vh(!0), Oh("soft-navigation", hh.navigationId, hh.interactionId, hh.name, hh.startTime)
                    },
                    Rh = hh => {
                      for (const bh of hh) "soft-navigation" !== bh.entryType ? kh.l(bh) : Zh(bh);
                      vh()
                    },
                    nh = ["layout-shift"];
                  Vx(bh) && nh.push("soft-navigation");
                  const oh = xx(nh, Rh);
                  oh && (xh = rB(hh, Vh, ox, bh.reportAllChanges), Bh.onHidden((() => {
                    Rh(oh.takeRecords()), xh(!0)
                  })), PB((() => {
                    Oh("back-forward-cache", Vh.navigationId, Vh.navigationInteractionId, Vh.navigationURL, yB()), UB(xh)
                  })), setTimeout(xh))
                })))
              }((bh => {
                hh((hh => {
                  let bh = {};
                  if (hh.entries.length) {
                    const Bh = hh.entries.reduce(((hh, bh) => hh.value > bh.value ? hh : bh));
                    if (Bh?.sources?.length) {
                      const hh = Wx(Bh.sources);
                      hh && (bh = {
                        largestShiftTarget: xh.get(hh),
                        largestShiftTime: Bh.startTime,
                        largestShiftValue: Bh.value,
                        largestShiftSource: hh,
                        largestShiftEntry: Bh,
                        loadState: zB(Bh.startTime)
                      })
                    }
                  }
                  return Object.assign(hh, {
                    attribution: bh
                  })
                })(bh))
              }), bh)
          }((hh => {
            const {
              loadState: bh,
              largestShiftValue: Bh,
              largestShiftTime: xh,
              largestShiftTarget: Vh
            } = hh.attribution, kh = this.buildInitialValues(hh);
            this.addIfPresent(kh, "largest_shift_value", Bh), this.addIfPresent(kh, "largest_shift_time", xh);
            const Oh = this.buildInitialContext(hh);
            this.addIfPresent(Oh, Ix, bh), this.addIfPresent(Oh, "largest_shift_target", Vh), this.pushMeasurement(kh, Oh)
          }), {
            reportAllChanges: null === (hh = this.webVitalConfig) || void 0 === hh ? void 0 : hh.reportAllChanges
          })
        }
        measureFCP() {
          var hh;
          ! function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Bh = eB(bh = Object.assign({}, bh), vx);
            Vx(bh) && (Bh.u = new Map), nx((bh => {
              hh((hh => {
                let bh = {
                  timeToFirstByte: 0,
                  firstByteToFCP: hh.value,
                  loadState: zB(yB())
                };
                if ("soft-navigation" !== hh.navigationType) {
                  if (hh.entries.length) {
                    const Bh = qB(),
                      xh = hh.entries.at(-1);
                    if (Bh) {
                      const Vh = Bh.responseStart,
                        kh = Bh.activationStart || 0,
                        Oh = Math.max(0, Vh - kh);
                      bh = {
                        timeToFirstByte: Oh,
                        firstByteToFCP: hh.value - Oh,
                        loadState: zB(hh.entries[0].startTime),
                        navigationEntry: Bh,
                        fcpEntry: xh
                      }
                    }
                  }
                } else {
                  const xh = Bh.u?.get(hh.navigationId);
                  xh && (bh = {
                    timeToFirstByte: 0,
                    firstByteToFCP: hh.value,
                    loadState: "complete",
                    navigationEntry: xh
                  })
                }
                return Object.assign(hh, {
                  attribution: bh
                })
              })(bh))
            }), bh)
          }((hh => {
            const {
              firstByteToFCP: bh,
              timeToFirstByte: Bh,
              loadState: xh
            } = hh.attribution, Vh = this.buildInitialValues(hh);
            this.addIfPresent(Vh, "first_byte_to_fcp", bh), this.addIfPresent(Vh, Jx, Bh);
            const kh = this.buildInitialContext(hh);
            this.addIfPresent(kh, Ix, xh), this.pushMeasurement(Vh, kh)
          }), {
            reportAllChanges: null === (hh = this.webVitalConfig) || void 0 === hh ? void 0 : hh.reportAllChanges
          })
        }
        measureINP() {
          var hh;
          Cx((hh => {
            var bh;
            const {
              interactionTime: Bh,
              presentationDelay: xh,
              inputDelay: Vh,
              processingDuration: kh,
              nextPaintTime: Oh,
              loadState: vh,
              interactionTarget: Zh,
              interactionType: Rh,
              totalScriptDuration: nh,
              totalStyleAndLayoutDuration: oh,
              totalPaintDuration: Wh,
              totalUnattributedDuration: Th,
              longestScript: Hh
            } = hh.attribution, th = this.buildInitialValues(hh);
            this.addIfPresent(th, "interaction_time", Bh), this.addIfPresent(th, "presentation_delay", xh), this.addIfPresent(th, "input_delay", Vh), this.addIfPresent(th, "processing_duration", kh), this.addIfPresent(th, "next_paint_time", Oh), this.addNumberIfDefined(th, "total_script_duration", nh), this.addNumberIfDefined(th, "total_style_and_layout_duration", oh), this.addNumberIfDefined(th, "total_paint_duration", Wh), this.addNumberIfDefined(th, "total_unattributed_duration", Th), this.addNumberIfDefined(th, "longest_script_intersecting_duration", null === Hh || void 0 === Hh ? void 0 : Hh.intersectingDuration);
            const fh = this.buildInitialContext(hh);
            this.addIfPresent(fh, Ix, vh), this.addIfPresent(fh, "interaction_target", Zh), this.addIfPresent(fh, "interaction_type", Rh), this.addIfPresent(fh, "longest_script_subpart", null === Hh || void 0 === Hh ? void 0 : Hh.subpart), this.addIfPresent(fh, "longest_script_invoker_type", null === Hh || void 0 === Hh ? void 0 : Hh.entry.invokerType), (null === (bh = this.webVitalConfig) || void 0 === bh ? void 0 : bh.trackAttributionSources) && (this.addIfPresent(fh, "longest_script_invoker", null === Hh || void 0 === Hh ? void 0 : Hh.entry.invoker), this.addIfPresent(fh, "longest_script_source_url", null === Hh || void 0 === Hh ? void 0 : Hh.entry.sourceURL), this.addIfPresent(fh, "longest_script_source_function_name", null === Hh || void 0 === Hh ? void 0 : Hh.entry.sourceFunctionName), this.addIfPresent(fh, "longest_script_source_char_position", void 0 !== (null === Hh || void 0 === Hh ? void 0 : Hh.entry.sourceCharPosition) ? String(Hh.entry.sourceCharPosition) : void 0)), this.pushMeasurement(th, fh)
          }), {
            reportAllChanges: null === (hh = this.webVitalConfig) || void 0 === hh ? void 0 : hh.reportAllChanges
          })
        }
        measureLCP() {
          var hh;
          ! function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (bh = Object.assign({}, bh)).resourceBufferSize && (Qx = bh.resourceBufferSize);
            const Bh = eB(bh, ix),
              xh = new WeakMap;
            Vx(bh) && (Bh.u = new Map), Bh.m = hh => {
                const Bh = hh.element;
                if (Bh) {
                  const Vh = bh.generateTarget?.(Bh) ?? DB(Bh);
                  xh.set(hh, Vh)
                } else hh.id && xh.set(hh, `#${hh.id}`)
              },
              function(hh) {
                let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Bh = !1;
                const xh = Vx(bh);
                Zx((() => {
                  let Vh, kh = bx(),
                    Oh = Bx("LCP");
                  const vh = eB(bh, ix),
                    Zh = (xh, vh, Zh, Rh, nh) => {
                      Oh = Bx("LCP", -1, xh, vh, Zh, Rh, nh), Vh = rB(hh, Oh, Yx, bh.reportAllChanges), Bh = !1, "soft-navigation" === xh && (kh = bx(!0))
                    },
                    Rh = hh => {
                      vh.u && hh.navigationId && kx(vh.u, hh), Bh || Vh(!0), Zh("soft-navigation", hh.navigationId, hh.interactionId, hh.name, hh.startTime);
                      const bh = hh.getLargestInteractionContentfulPaint?.();
                      bh && nh([bh])
                    },
                    nh = hh => {
                      bh.reportAllChanges || xh || (hh = hh.slice(-1));
                      for (const bh of hh) {
                        if (!bh) continue;
                        if ("soft-navigation" === bh.entryType) {
                          Rh(bh);
                          continue
                        }
                        let hh = 0,
                          Bh = [],
                          xh = bh.startTime;
                        if ("largest-contentful-paint" === bh.entryType) hh = Math.max(bh.startTime - AB(), 0), vh.l(bh), Bh = [bh];
                        else if ("interaction-contentful-paint" === bh.entryType) {
                          const Vh = bh;
                          if (!Oh.navigationId) continue;
                          if ("interactionId" in Vh && Vh.interactionId != Oh.navigationInteractionId) continue;
                          xh = Vh.largestContentfulPaint?.renderTime || 0, hh = Math.max(xh - bh.startTime, 0), Vh.largestContentfulPaint && (vh.l(Vh.largestContentfulPaint), Bh = [Vh.largestContentfulPaint])
                        }
                        xh < kh.firstHiddenTime && (Oh.value = hh, Oh.entries = Bh, Vh())
                      }
                    },
                    oh = ["largest-contentful-paint"];
                  xh && oh.push("interaction-contentful-paint", "soft-navigation");
                  const Wh = xx(oh, nh);
                  if (Wh) {
                    Vh = rB(hh, Oh, Yx, bh.reportAllChanges);
                    const kh = ["keydown", "click", "visibilitychange"],
                      vh = hh => {
                        if (hh.isTrusted && !Bh) {
                          const hh = Oh.id;
                          wx((() => {
                            if (!Bh) {
                              if (!xh) {
                                Wh.disconnect();
                                for (const hh of kh) removeEventListener(hh, vh, {
                                  capture: !0
                                })
                              }
                              hh === Oh.id && (Bh = !0, Vh(!0))
                            }
                          }))
                        }
                      };
                    for (const hh of kh) addEventListener(hh, vh, {
                      capture: !0
                    });
                    PB((xh => {
                      Zh("back-forward-cache", Oh.navigationId, Oh.navigationInteractionId, Oh.navigationURL, yB()), Vh = rB(hh, Oh, Yx, bh.reportAllChanges), UB((() => {
                        Oh.value = performance.now() - xh.timeStamp, Bh = !0, Vh(!0)
                      }))
                    }))
                  }
                }))
              }((bh => {
                hh((hh => {
                  let bh = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: hh.value
                  };
                  if (hh.entries.length) {
                    const Vh = hh.entries.at(-1),
                      kh = hh => hh.name === Vh.url && (hh.requestStart || hh.startTime) <= Vh.startTime,
                      Oh = Vh.url && (Lx.findLast(kh) || performance.getEntriesByType("resource").findLast(kh));
                    let vh;
                    bh.target = xh.get(Vh), bh.lcpEntry = Vh, Vh.url && (bh.url = Vh.url), Oh && (bh.lcpResourceEntry = Oh);
                    let Zh = 0,
                      Rh = 0;
                    if ("soft-navigation" !== hh.navigationType ? (vh = qB(), Zh = vh?.activationStart ?? 0, Rh = vh?.responseStart ?? 0) : (Zh = hh.navigationStartTime || 0, vh = Bh.u?.get(hh.navigationId)), vh) {
                      const Bh = Math.max(0, Rh - Zh),
                        xh = Math.max(Bh, Oh ? (Oh.requestStart || Oh.startTime) - Zh : 0),
                        Vh = Math.min(hh.value, Math.max(xh, Oh ? Oh.responseEnd - Zh : 0));
                      bh = {
                        ...bh,
                        timeToFirstByte: Bh,
                        resourceLoadDelay: xh - Bh,
                        resourceLoadDuration: Vh - xh,
                        elementRenderDelay: hh.value - Vh,
                        navigationEntry: vh
                      }
                    }
                  }
                  return Object.assign(hh, {
                    attribution: bh
                  })
                })(bh))
              }), bh)
          }((hh => {
            var bh;
            const {
              elementRenderDelay: Bh,
              resourceLoadDelay: xh,
              resourceLoadDuration: Vh,
              timeToFirstByte: kh,
              target: Oh,
              url: vh,
              lcpResourceEntry: Zh
            } = hh.attribution, Rh = this.buildInitialValues(hh);
            this.addIfPresent(Rh, "element_render_delay", Bh), this.addIfPresent(Rh, "resource_load_delay", xh), this.addIfPresent(Rh, "resource_load_duration", Vh), this.addIfPresent(Rh, Jx, kh);
            const nh = this.buildInitialContext(hh);
            this.addIfPresent(nh, "element", Oh), (null === (bh = this.webVitalConfig) || void 0 === bh ? void 0 : bh.trackAttributionSources) && (this.addIfPresent(nh, "resource_url", vh), this.addIfPresent(nh, "resource_delivery_type", null === Zh || void 0 === Zh ? void 0 : Zh.deliveryType), this.addIfPresent(nh, "resource_initiator_type", null === Zh || void 0 === Zh ? void 0 : Zh.initiatorType)), this.pushMeasurement(Rh, nh)
          }), {
            reportAllChanges: null === (hh = this.webVitalConfig) || void 0 === hh ? void 0 : hh.reportAllChanges
          })
        }
        measureTTFB() {
          var hh;
          ! function(hh) {
            ! function(hh) {
              let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Bh = Vx(bh);
              let xh = Bx("TTFB"),
                Vh = rB(hh, xh, px, bh.reportAllChanges);
              dx((() => {
                const kh = qB();
                if (kh) {
                  const Oh = kh.responseStart;
                  xh.value = Math.max(Oh - AB(), 0), xh.entries = [kh], Vh(!0), PB((() => {
                    xh = Bx("TTFB", 0, "back-forward-cache", xh.navigationId, xh.navigationInteractionId, xh.navigationURL, yB()), Vh = rB(hh, xh, px, bh.reportAllChanges), Vh(!0)
                  })), Bh && xx(["soft-navigation"], (Bh => {
                    Bh.forEach((Bh => {
                      Bh.navigationId && (xh = Bx("TTFB", 0, "soft-navigation", Bh.navigationId, Bh.interactionId, Bh.name, Bh.startTime), xh.entries = [Bh], Vh = rB(hh, xh, px, bh.reportAllChanges), Vh(!0))
                    }))
                  }), bh)
                }
              }))
            }((bh => {
              hh((hh => {
                const bh = hh.entries[0];
                let Bh = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: bh
                };
                if (hh.entries.length && bh instanceof PerformanceNavigationTiming) {
                  const xh = bh.activationStart || 0,
                    Vh = Math.max((bh.workerStart || bh.fetchStart || 0) - xh, 0),
                    kh = Math.max(bh.domainLookupStart - xh, 0),
                    Oh = Math.max(bh.connectStart - xh, 0),
                    vh = Math.max(bh.connectEnd - xh, 0);
                  Bh = {
                    waitingDuration: Vh,
                    cacheDuration: kh - Vh,
                    dnsDuration: Oh - kh,
                    connectionDuration: vh - Oh,
                    requestDuration: hh.value - vh,
                    navigationEntry: bh
                  }
                }
                return Object.assign(hh, {
                  attribution: Bh
                })
              })(bh))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((hh => {
            const {
              dnsDuration: bh,
              connectionDuration: Bh,
              requestDuration: xh,
              waitingDuration: Vh,
              cacheDuration: kh
            } = hh.attribution, Oh = this.buildInitialValues(hh);
            this.addIfPresent(Oh, "dns_duration", bh), this.addIfPresent(Oh, "connection_duration", Bh), this.addIfPresent(Oh, "request_duration", xh), this.addIfPresent(Oh, "waiting_duration", Vh), this.addIfPresent(Oh, "cache_duration", kh);
            const vh = this.buildInitialContext(hh);
            this.pushMeasurement(Oh, vh)
          }), {
            reportAllChanges: null === (hh = this.webVitalConfig) || void 0 === hh ? void 0 : hh.reportAllChanges
          })
        }
        buildInitialValues(hh) {
          return {
            [hh.name.toLowerCase()]: hh.value,
            delta: hh.delta
          }
        }
        buildInitialContext(hh) {
          var bh;
          const Bh = null !== (bh = hb("com.grafana.faro.lastNavigationId", Mh)) && void 0 !== bh ? bh : gB;
          return {
            id: hh.id,
            rating: hh.rating,
            navigation_type: hh.navigationType,
            navigation_entry_id: Bh
          }
        }
        pushMeasurement(hh, bh) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: hh
          }, {
            context: bh
          })
        }
        addIfPresent(hh, bh, Bh) {
          Bh && (hh[bh] = Bh)
        }
        addNumberIfDefined(hh, bh, Bh) {
          void 0 !== Bh && (hh[bh] = Bh)
        }
      },
      ax = class extends bB {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = BB
        }
        initialize() {
          this.logDebug("Initializing"), new Sx(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Nx = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function gx() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const bh of hh)
        if ("traceparent" === bh.name) {
          if (!Nx.test(bh.description)) continue;
          const [, hh, Bh] = bh.description.split("-");
          if (null != hh && null != Bh) return {
            traceId: hh,
            spanId: Bh
          };
          break
        }
    }

    function Fx(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Bh,
        monoNow: xh
      } = bh;
      return Math.min(Bh, Bh - (xh - hh))
    }

    function sx(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Bh, xh] of Object.entries(bh)) {
        const bh = hh[Bh];
        return null != bh && (Ih(xh) ? xh.includes(bh) : bh === xh)
      }
      return !0
    }

    function qx(hh) {
      const {
        connectEnd: bh,
        connectStart: Bh,
        decodedBodySize: xh,
        domainLookupEnd: Vh,
        domainLookupStart: kh,
        duration: Oh,
        encodedBodySize: vh,
        fetchStart: Zh,
        initiatorType: Rh,
        name: nh,
        nextHopProtocol: oh,
        redirectEnd: Wh,
        redirectStart: Th,
        renderBlockingStatus: Hh,
        requestStart: th,
        responseEnd: fh,
        responseStart: Xh,
        responseStatus: Kh,
        secureConnectionStart: mh,
        transferSize: wh,
        workerStart: lh
      } = hh;
      return {
        name: nh,
        httpHost: cx(nh),
        duration: Dx(Oh),
        tcpHandshakeTime: Dx(bh - Bh),
        dnsLookupTime: Dx(Vh - kh),
        tlsNegotiationTime: Dx(bh - mh),
        responseStatus: Dx(Kh),
        redirectTime: Dx(Wh - Th),
        requestTime: Dx(Xh - th),
        responseTime: Dx(fh - Xh),
        fetchTime: Dx(fh - Zh),
        serviceWorkerTime: Dx(lh > 0 ? Zh - lh : 0),
        decodedBodySize: Dx(xh),
        encodedBodySize: Dx(vh),
        cacheHitStatus: function() {
          let hh = "fullLoad";
          0 === wh ? xh > 0 && (hh = "cache") : null != Kh ? 304 === Kh && (hh = "conditionalFetch") : vh > 0 && wh < vh && (hh = "conditionalFetch");
          return hh
        }(),
        renderBlockingStatus: Dx(Hh),
        protocol: oh,
        initiatorType: Rh,
        visibilityState: document.visibilityState,
        ttfb: Dx(Xh - th),
        transferSize: Dx(wh)
      }
    }

    function zx(hh) {
      const {
        activationStart: bh,
        domComplete: Bh,
        domContentLoadedEventEnd: xh,
        domContentLoadedEventStart: Vh,
        domInteractive: kh,
        fetchStart: Oh,
        loadEventEnd: vh,
        loadEventStart: Zh,
        responseStart: Rh,
        type: nh
      } = hh, oh = function() {
        var hh;
        return null != (null === (hh = performance.timing) || void 0 === hh ? void 0 : hh.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return nb(nb({}, qx(hh)), {}, {
        pageLoadTime: Dx(Bh - Oh),
        documentParsingTime: Dx(oh ? kh - oh : null),
        domProcessingTime: Dx(Bh - kh),
        domContentLoadHandlerTime: Dx(xh - Vh),
        onLoadTime: Dx(vh - Zh),
        ttfb: Dx(Math.max(Rh - (null !== bh && void 0 !== bh ? bh : 0), 0)),
        type: nh
      })
    }

    function cx(hh) {
      try {
        return new URL(hh).host || gB
      } catch (bh) {
        return gB
      }
    }

    function Dx(hh) {
      return null == hh ? gB : "number" === typeof hh ? Math.round(hh > 0 ? hh : 0).toString() : hh.toString()
    }
    const jx = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function ex(hh, bh, Bh, xh, Vh, kh, Oh) {
      try {
        var vh = hh[kh](Oh),
          Zh = vh.value
      } catch (hh) {
        return void Bh(hh)
      }
      vh.done ? bh(Zh) : Promise.resolve(Zh).then(xh, Vh)
    }

    function Gx(hh) {
      return function() {
        var bh = this,
          Bh = arguments;
        return new Promise((function(xh, Vh) {
          var kh = hh.apply(bh, Bh);

          function Oh(hh) {
            ex(kh, xh, Vh, Oh, vh, "next", hh)
          }

          function vh(hh) {
            ex(kh, xh, Vh, Oh, vh, "throw", hh)
          }
          Oh(void 0)
        }))
      }
    }
    const yx = new KB;
    var Px = class extends bB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = BB
      }
      initialize() {
        var hh = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let bh = !1;
        const Bh = () => {
          ! function(hh) {
            if ("complete" === document.readyState) hh();
            else {
              const bh = () => {
                "complete" === document.readyState && (hh(), document.removeEventListener("readystatechange", bh))
              };
              document.addEventListener("readystatechange", bh)
            }
          }(Gx((function*() {
            if (bh) return;
            const Bh = hh.api.pushEvent,
              {
                faroNavigationId: xh
              } = yield function(hh) {
                let bh;
                const Bh = new Promise((hh => {
                  bh = hh
                }));
                return new PerformanceObserver((Bh => {
                  var xh;
                  const [Vh] = Bh.getEntries();
                  if (null == Vh || Uh(Vh.name)) return;
                  const kh = Vh.toJSON();
                  let Oh = gx(null === kh || void 0 === kh ? void 0 : kh.serverTiming);
                  const vh = null !== (xh = hb("com.grafana.faro.lastNavigationId", Mh)) && void 0 !== xh ? xh : gB,
                    Zh = nb(nb({}, zx(kh)), {}, {
                      faroNavigationId: Xb(),
                      faroPreviousNavigationId: vh
                    });
                  bb("com.grafana.faro.lastNavigationId", Zh.faroNavigationId, Mh), hh("faro.performance.navigation", Zh, void 0, {
                    spanContext: Oh,
                    timestampOverwriteMs: Fx(kh.startTime)
                  }), bh(Zh)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Bh
              }(Bh);
            bh || null == xh || function(hh, bh, Bh, xh) {
              const Vh = xh.trackResources;
              new PerformanceObserver((xh => {
                const kh = xh.getEntries(),
                  Oh = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const vh of kh) {
                  if (Uh(vh.name)) continue;
                  null === Bh || void 0 === Bh || Bh.notify({
                    type: "resource"
                  });
                  const xh = vh.toJSON();
                  let kh = gx(null === xh || void 0 === xh ? void 0 : xh.serverTiming);
                  (null == Vh && sx(xh, jx) || Vh) && bh("faro.performance.resource", nb(nb({}, qx(xh)), {}, {
                    faroNavigationId: hh,
                    faroResourceId: Xb()
                  }), void 0, {
                    spanContext: kh,
                    timestampOverwriteMs: Fx(xh.startTime, Oh)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(xh, Bh, yx, hh.config)
          })))
        };
        this.cancelInitialization = () => {
          bh = !0, document.removeEventListener("prerenderingchange", Bh)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Bh, {
          once: !0
        }) : Bh()
      }
      destroy() {
        var hh;
        null === (hh = this.cancelInitialization) || void 0 === hh || hh.call(this), this.cancelInitialization = void 0
      }
    };
    const rx = "data-faro-user-action-name",
      Ux = rx.replace(/-name$/, "-timeout"),
      Ax = 1e3;

    function Mx(hh) {
      return `data-${(hh.startsWith("data-")?hh.slice(5):hh).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Ex(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eb;
      if (void 0 === hh) return bh;
      let xh = NaN;
      try {
        xh = "string" === typeof hh && "" === hh.trim() ? NaN : Number(hh)
      } catch (Vh) {}
      return !Number.isFinite(xh) || xh <= 0 ? (Bh(`initialActivityTimeout must be a finite number greater than zero; using ${bh} ms`), bh) : xh > 1e3 ? (Bh(`initialActivityTimeout cannot exceed ${Ax} ms; clamping to the maximum`), Ax) : xh
    }

    function ux(hh, bh, Bh) {
      return void 0 !== hh && window.clearTimeout(hh), window.setTimeout((() => {
        bh()
      }), Bh)
    }

    function hV(hh) {
      return hh.type === XB
    }
    let bV, BV;

    function xV() {
      return bV || (bV = new KB), BV || (BV = new MutationObserver(((hh, bh) => {
        bV.notify({
          type: "dom-mutation"
        })
      })), BV.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), bV
    }
    const VV = "fetch",
      kV = "xhr";
    let OV, vV, ZV, RV, nV = !1;

    function oV() {
      if (OV) return OV;

      function hh(hh) {
        OV.notify({
          type: fB,
          request: hh
        })
      }

      function bh(hh) {
        OV.notify({
          type: XB,
          request: hh
        })
      }
      return OV = new KB, nV || (! function(hh) {
        let {
          onRequestEnd: bh,
          onRequestStart: Bh
        } = hh;
        ZV || (ZV = window.fetch);
        window.fetch = function() {
          var hh, xh;
          const Vh = null !== (hh = Ah(arguments[0])) && void 0 !== hh ? hh : "",
            kh = Uh(Vh),
            Oh = (null !== (xh = arguments[1]) && void 0 !== xh ? xh : {}).method,
            vh = Xb();
          return kh || Bh({
            url: Vh,
            method: Oh,
            requestId: vh,
            apiType: VV
          }), ZV.apply(this, arguments).then((hh => (kh || bh({
            url: Vh,
            method: Oh,
            requestId: vh,
            apiType: VV
          }), hh))).catch((hh => {
            throw kh || bh({
              url: Vh,
              method: Oh,
              requestId: vh,
              apiType: VV
            }), hh
          }))
        }
      }({
        onRequestStart: hh,
        onRequestEnd: bh
      }), function(hh) {
        let {
          onRequestStart: bh,
          onRequestEnd: Bh
        } = hh;
        vV || (vV = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const hh = arguments[1],
            xh = Uh(hh),
            Vh = arguments[0],
            kh = Xb();
          this.addEventListener("loadstart", (function() {
            xh || bh({
              url: hh,
              method: Vh,
              requestId: kh,
              apiType: kV
            })
          })), this.addEventListener("load", (function() {
            xh || Bh({
              url: hh,
              method: Vh,
              requestId: kh,
              apiType: kV
            })
          })), this.addEventListener("error", (function() {
            xh || Bh({
              url: hh,
              method: Vh,
              requestId: kh,
              apiType: kV
            })
          })), this.addEventListener("abort", (function() {
            xh || Bh({
              url: hh,
              method: Vh,
              requestId: kh,
              apiType: kV
            })
          })), vV.apply(this, arguments)
        }
      }({
        onRequestStart: hh,
        onRequestEnd: bh
      }), nV = !0), OV
    }
    let WV, TV = !1;
    let HV = function(hh) {
      return hh[hh.Started = 0] = "Started", hh[hh.Halted = 1] = "Halted", hh[hh.Cancelled = 2] = "Cancelled", hh[hh.Ended = 3] = "Ended", hh
    }({});
    var tV = class {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = hh, this.logDebug = bh, this.initialActivityTimeout = Bh, this.http = oV(), this.dom = xV(), this.perf = (RV || (RV = new KB), TV || (WV = yx.subscribe((hh => {
          "resource" === hh.type && RV.notify({
            type: "resource-entry"
          })
        })), TV = !0), RV), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new KB).merge(this.http, this.dom, this.perf).takeWhile((() => [HV.Started, HV.Halted].includes(this.userAction.getState()))).filter((hh => !!(this.userAction.getState() !== HV.Halted || hV(hh) && this.runningRequests.has(hh.request.requestId)))).subscribe((hh => {
          (function(hh) {
            return hh.type === fB
          })(hh) && this.runningRequests.set(hh.request.requestId, hh.request), hV(hh) && this.runningRequests.delete(hh.request.requestId), hV(hh) ? this.userAction.getState() === HV.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((hh => [HV.Ended, HV.Cancelled].includes(hh))).first().subscribe((() => this.cleanup())), this.startupTid = ux(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === HV.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === HV.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = ux(this.haltTid, (() => {
          this.userAction.getState() === HV.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var hh, bh;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (hh = this.allMonitorsSub) || void 0 === hh || hh.unsubscribe(), null === (bh = this.stateSub) || void 0 === bh || bh.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(hh) {
        void 0 !== hh && window.clearTimeout(hh)
      }
    };

    function fV(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eb;
      var Bh;
      const {
        api: xh,
        config: Vh,
        internalLogger: kh
      } = hh, Oh = Ex(null === (Bh = Vh.userActionsInstrumentation) || void 0 === Bh ? void 0 : Bh.initialActivityTimeout, 100, bh);
      return {
        processUserEvent: function(hh) {
          var bh, Bh;
          const kh = null !== (bh = null === (Bh = Vh.userActionsInstrumentation) || void 0 === Bh ? void 0 : Bh.dataAttributeName) && void 0 !== bh ? bh : rx,
            Oh = hh.target;
          if (!(Oh instanceof Element)) return;
          const vh = function(hh, bh) {
              let Bh = hh;
              for (; Bh;) {
                if (Bh.hasAttribute(bh)) return Bh;
                Bh = Bh.parentElement
              }
              return null
            }(Oh, Mx(kh)),
            Zh = function(hh, bh) {
              if (!hh) return;
              const Bh = function(hh) {
                  return Mx(hh).slice(5).replace(/-(.)/g, ((hh, bh) => bh.toUpperCase()))
                }(bh),
                xh = hh.dataset;
              for (const Vh in xh)
                if (Vh === Bh) return xh[Vh]
            }(vh, kh);
          if (!vh || !Zh) return;
          const Rh = function(hh, bh) {
            const Bh = hh.getAttribute(function(hh) {
              const bh = Mx(hh);
              return bh.endsWith("-name") ? `${bh.slice(0,-5)}-timeout` : `${bh}-timeout`
            }(bh));
            return null === Bh ? void 0 : Number(Bh)
          }(vh, kh);
          xh.startUserAction(Zh, {}, {
            triggerName: hh.type,
            initialActivityTimeout: Rh
          })
        },
        processUserActionStarted: function(hh, Bh) {
          const xh = hh,
            Vh = Ex(Bh, Oh, bh);
          new tV(xh, kh.debug, Vh).attach()
        }
      }
    }
    const XV = "user_action_start",
      KV = {
        Normal: "normal",
        Critical: "critical"
      };
    var mV = class {
        constructor() {
          this.buffer = []
        }
        addItem(hh) {
          this.buffer.push(hh)
        }
        flushBuffer(hh) {
          if (dh(hh))
            for (const bh of this.buffer) hh(bh);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      wV = class extends KB {
        constructor(hh) {
          let {
            name: bh,
            parentId: Bh,
            trigger: xh,
            transports: Vh,
            attributes: kh,
            trackUserActionsExcludeItem: Oh,
            importance: vh = KV.Normal,
            pushEvent: Zh
          } = hh;
          super(), this.name = bh, this.attributes = kh, this.id = Xb(), this.trigger = xh, this.parentId = null !== Bh && void 0 !== Bh ? Bh : this.id, this.trackUserActionsExcludeItem = Oh, this.importance = vh, this._pushEvent = Zh, this._itemBuffer = new mV, this._transports = Vh, this._state = 0, this._start()
        }
        addItem(hh) {
          return 0 === this._state && (this._itemBuffer.addItem(hh), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Wb(), this._startTimeMono = Tb())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((hh => {
            this._transports.execute(hh)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const hh = Wb(),
            bh = Tb() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((hh => {
            if (function(hh, bh) {
                return (null === bh || void 0 === bh ? void 0 : bh(hh)) || "measurement" === hh.type && "web-vitals" === hh.payload.type
              }(hh, this.trackUserActionsExcludeItem)) return void this._transports.execute(hh);
            const bh = Eb(Eb({}, hh), {}, {
              payload: Eb(Eb({}, hh.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(bh)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Eb({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: hh.toString(),
            userActionDuration: bh.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Fb(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: hh => (hh.action = {
              id: this.id,
              name: this.name
            }, hh)
          })
        }
        getState() {
          return this._state
        }
      };
    const lV = new KB;

    function CV(hh, bh) {
      return !!hh && (0 === (null === hh || void 0 === hh ? void 0 : hh.getState()) && (hh.addItem(bh), !0))
    }
    var iV = class extends bB {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = BB
        }
        initialize() {
          const {
            processUserEvent: hh,
            processUserActionStarted: bh
          } = fV(th, (hh => this.logWarn(hh)));
          this._processUserEvent = hh, this._processKeydown = bh => {
            [" ", "Enter"].includes(bh.key) && hh(bh)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = lV.subscribe((hh => {
            let {
              type: Bh,
              userAction: xh,
              initialActivityTimeout: Vh
            } = hh;
            "user_action_start" === Bh && bh(xh, Vh)
          }))
        }
        destroy() {
          var hh;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (hh = this._userActionSub) || void 0 === hh || hh.unsubscribe()
        }
      },
      YV = class extends bB {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = BB, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(hh) {
          const bh = {
            blockedURI: hh.blockedURI,
            columnNumber: hh.columnNumber,
            disposition: hh.disposition,
            documentURI: hh.documentURI,
            effectiveDirective: hh.effectiveDirective,
            lineNumber: hh.lineNumber,
            originalPolicy: hh.originalPolicy,
            referrer: hh.referrer,
            sample: hh.sample,
            sourceFile: hh.sourceFile,
            statusCode: hh.statusCode,
            violatedDirective: hh.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Fb(bh))
        }
      };
    var QV = class extends KB {
      constructor(hh, bh) {
        var Bh, xh, Vh, kh;
        super(), this._tracking = !1, this.eventsObservable = hh, this._options = {
          inactivityMs: null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.inactivityMs) && void 0 !== Bh ? Bh : 100,
          drainTimeoutMs: null !== (xh = null === bh || void 0 === bh ? void 0 : bh.drainTimeoutMs) && void 0 !== xh ? xh : 1e4,
          isOperationStart: null !== (Vh = null === bh || void 0 === bh ? void 0 : bh.isOperationStart) && void 0 !== Vh ? Vh : () => {},
          isOperationEnd: null !== (kh = null === bh || void 0 === bh ? void 0 : bh.isOperationEnd) && void 0 !== kh ? kh : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((hh => {
          var bh;
          this._lastEventTime = Tb(), null === (bh = this._currentEvents) || void 0 === bh || bh.push(hh);
          const Bh = this._options.isOperationStart(hh);
          var xh;
          Bh && (null === (xh = this._activeOperations) || void 0 === xh || xh.set(Bh, !0));
          const Vh = this._options.isOperationEnd(hh);
          var kh;
          Vh && (null === (kh = this._activeOperations) || void 0 === kh || kh.delete(Vh));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Tb(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let hh;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), hh = this.hasActiveOperations() ? Tb() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: hh
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = LV(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = LV(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(hh) {
        hh && clearTimeout(hh)
      }
    };

    function LV(hh, bh, Bh) {
      return hh && clearTimeout(hh), hh = setTimeout((() => {
        bh()
      }), Bh)
    }
    let pV;
    const dV = new Set,
      IV = new Map;
    let JV, SV, aV, NV, gV, FV, sV, qV, zV = !1;
    var cV = class extends bB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = BB
      }
      initialize() {
        const hh = oV(),
          bh = xV(),
          Bh = function() {
            function hh(hh, bh) {
              const Bh = null !== bh && void 0 !== bh ? bh : location.href;
              Bh !== SV && (JV.notify({
                type: "url-change",
                from: SV,
                to: Bh,
                trigger: hh
              }), SV = Bh)
            }
            if (JV || (JV = new KB, SV = location.href), !zV)
              if ("navigation" in window && "NavigateEvent" in window) {
                sV = bh => {
                  try {
                    const Bh = null === bh || void 0 === bh ? void 0 : bh.destination;
                    (null === Bh || void 0 === Bh ? void 0 : Bh.sameDocument) && "string" === typeof Bh.url && hh("navigate", Bh.url)
                  } catch (Bh) {}
                }, window.navigation.addEventListener("navigate", sV);
                const bh = window.NavigateEvent;
                bh && bh.prototype && "function" === typeof bh.prototype.intercept && (qV || (qV = bh.prototype.intercept), bh.prototype.intercept = function(bh) {
                  try {
                    const bh = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Bh = null === this || void 0 === this ? void 0 : this.destination;
                    bh && Bh && !1 === Bh.sameDocument && "string" === typeof Bh.url && hh("navigate-intercept", Bh.url)
                  } catch (Bh) {}
                  return qV.call(this, bh)
                }), zV = !0
              } else aV || (aV = window.history.pushState), window.history.pushState = function() {
                for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
                const Vh = aV.apply(window.history, Bh);
                return hh("pushState"), Vh
              }, NV || (NV = window.history.replaceState), window.history.replaceState = function() {
                for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
                const Vh = NV.apply(window.history, Bh);
                return hh("replaceState"), Vh
              }, gV = () => hh("popstate"), FV = () => hh("hashchange"), window.addEventListener("popstate", gV), window.addEventListener("hashchange", FV), zV = !0;
            return JV
          }(),
          xh = (Vh = ["pointerdown", "keydown"], pV || (pV = new KB), Vh.forEach((hh => {
            if (!dV.has(hh)) {
              const bh = () => {
                pV.notify({
                  type: "interaction",
                  name: hh
                })
              };
              window.addEventListener(hh, bh), dV.add(hh), IV.set(hh, bh)
            }
          })), pV);
        var Vh;
        const kh = new QV((new KB).merge(hh, bh, Bh), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: hh => function(hh) {
            return hh.type === fB
          }(hh) ? hh.request.requestId : void 0,
          isOperationEnd: hh => function(hh) {
            return hh.type === XB
          }(hh) ? hh.request.requestId : void 0
        });
        kh.filter((hh => "tracking-ended" === hh.message)).subscribe((hh => {
          var bh, Bh;
          if ((null === (bh = hh.events) || void 0 === bh ? void 0 : bh.some((hh => "url-change" === hh.type))) && (null === (Bh = hh.events) || void 0 === Bh ? void 0 : Bh.some((hh => "dom-mutation" === hh.type)))) {
            var xh;
            const bh = null === (xh = hh.events) || void 0 === xh ? void 0 : xh.find((hh => "url-change" === hh.type));
            th.api.pushEvent("faro.navigation", {
              fromUrl: null === bh || void 0 === bh ? void 0 : bh.from,
              toUrl: null === bh || void 0 === bh ? void 0 : bh.to,
              sameDocument: String(!0),
              duration: hh.duration
            })
          }
        })), xh.subscribe((() => {
          kh.startTracking()
        }))
      }
    };

    function DV() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const bh = [new iV, new NB, new ax, new xB, new FB, new cV];
      return !1 !== hh.enablePerformanceInstrumentation && bh.unshift(new Px), !1 !== hh.enableContentSecurityPolicyInstrumentation && bh.push(new YV), !1 !== hh.captureConsole && bh.push(new SB), bh
    }
    var jV = Bh(11005);
    let eV, GV;

    function yV() {
      const hh = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return eV === hh && GV || (GV = new jV.UAParser(hh).getResult(), eV = hh), GV
    }
    const PV = () => {
        const {
          browser: hh,
          os: bh,
          ua: Bh
        } = yV(), {
          name: xh,
          version: Vh
        } = hh, {
          name: kh,
          version: Oh
        } = bh, vh = navigator.language, Zh = Bh.includes("Mobi"), Rh = function() {
          if (!xh || !Vh) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== xh && void 0 !== xh ? xh : gB,
            version: null !== Vh && void 0 !== Vh ? Vh : gB,
            os: `${null!==kh&&void 0!==kh?kh:gB} ${null!==Oh&&void 0!==Oh?Oh:gB}`,
            userAgent: null !== Bh && void 0 !== Bh ? Bh : gB,
            language: null !== vh && void 0 !== vh ? vh : gB,
            mobile: Zh,
            brands: null !== Rh && void 0 !== Rh ? Rh : gB,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      rV = () => {
        const {
          name: hh,
          version: bh
        } = yV().os;
        if (!hh && !bh) return {};
        const Bh = {};
        return hh && (Bh.name = hh), bh && (Bh.version = bh), {
          os: Bh
        }
      };

    function UV(hh) {
      var bh, Bh, xh;
      return {
        id: null !== (bh = null === (Bh = th.config) || void 0 === Bh || null === (Bh = Bh.sessionTracking) || void 0 === Bh || null === (xh = Bh.generateSessionId) || void 0 === xh ? void 0 : xh.call(Bh)) && void 0 !== bh ? bh : Xb(),
        attributes: hh
      }
    }
    const AV = () => ({
      sdk: {
        name: "faro-web",
        version: BB
      }
    });
    var MV = class extends hB {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let EV = function(hh) {
      return hh.EXCEPTION = "exception", hh.LOG = "log", hh.MEASUREMENT = "measurement", hh.TRACE = "trace", hh.EVENT = "event", hh
    }({});
    const uV = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function hk(hh, bh) {
      var Bh, xh;
      if (void 0 === bh) return hh;
      if (void 0 === hh) return {
        resourceSpans: bh
      };
      const Vh = null === (Bh = hh.resourceSpans) || void 0 === Bh ? void 0 : Bh[0];
      if (void 0 === Vh) return hh;
      const kh = (null === Vh || void 0 === Vh ? void 0 : Vh.scopeSpans) || [],
        Oh = (null === bh || void 0 === bh || null === (xh = bh[0]) || void 0 === xh ? void 0 : xh.scopeSpans) || [];
      return Eb(Eb({}, hh), {}, {
        resourceSpans: [Eb(Eb({}, Vh), {}, {
          scopeSpans: [...kh, ...Oh]
        })]
      })
    }

    function bk(hh) {
      let bh = {
        meta: {}
      };
      return void 0 !== hh[0] && (bh.meta = hh[0].meta), hh.forEach((hh => {
        switch (hh.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Bh = uV[hh.type],
              xh = bh[Bh];
            bh = Eb(Eb({}, bh), {}, {
              [Bh]: void 0 === xh ? [hh.payload] : [...xh, hh.payload]
            });
            break
          }
          case "trace":
            bh = Eb(Eb({}, bh), {}, {
              traces: hk(bh.traces, hh.payload.resourceSpans)
            })
        }
      })), bh
    }
    var Bk = class extends MV {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = hh, this.name = "@grafana/faro-web-sdk:transport-console", this.version = BB
      }
      send(hh) {
        var bh;
        return this.unpatchedConsole[null !== (bh = this.options.level) && void 0 !== bh ? bh : mB.DEBUG]("New event", bk([hh]))
      }
    };
    const xk = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Vk = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      kk = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Ok = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      vk = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Zk = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Rk(hh) {
      let {
        weekday: bh,
        day: Bh,
        month: xh,
        year: Vh,
        hour: kh,
        minute: Oh,
        second: vh
      } = hh;
      if (Vh < 1900 || Bh < 1 || kh > 23 || Oh > 59 || vh > 60) return;
      const Zh = 60 === vh,
        Rh = new Date(0);
      return Rh.setUTCFullYear(Vh, xh, Bh), Rh.setUTCHours(kh, Oh, Zh ? 59 : vh, 0), Rh.getUTCDay() === bh && Rh.getUTCDate() === Bh && Rh.getUTCMonth() === xh && Rh.getUTCFullYear() === Vh && Rh.getUTCHours() === kh && Rh.getUTCMinutes() === Oh && Rh.getUTCSeconds() === (Zh ? 59 : vh) ? Rh.getTime() + (Zh ? 1e3 : 0) : void 0
    }
    var nk = class {
      constructor(hh) {
        this.options = hh, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var hh = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const bh = this.sequence++;
        let Bh = !1;
        return {
          deliver: function() {
            var Bh = Gx((function*(Bh) {
              const xh = hh.options.getNow();
              let Vh, kh = 0;
              for (;;) {
                var Oh, vh, Zh;
                const Rh = hh.options.retry.maxAttempts - kh,
                  nh = yield hh.runAttempt((() => Bh(Rh, hh.unloading)), kh > 0);
                if (kh += nh.attemptsMade, "success" === nh.kind) return {
                  kind: "success",
                  attempts: kh,
                  elapsedTimeMs: hh.options.getNow() - xh
                };
                if (Vh = nh.failure, "terminal" === nh.kind || hh.unloading) return {
                  kind: "terminal",
                  attempts: kh,
                  elapsedTimeMs: hh.options.getNow() - xh,
                  failure: Vh
                };
                if (kh >= hh.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: kh,
                  elapsedTimeMs: hh.options.getNow() - xh,
                  failure: Vh,
                  reason: "retries-exhausted"
                };
                if (null != nh.retryAfterMs && nh.retryAfterMs > hh.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: kh,
                  elapsedTimeMs: hh.options.getNow() - xh,
                  failure: Vh,
                  reason: "retry-after-too-long"
                };
                const oh = Math.min(null !== (Oh = nh.retryAfterMs) && void 0 !== Oh ? Oh : hh.options.retry.initialBackoffMs * Math.pow(hh.options.retry.backoffMultiplier, kh - 1), hh.options.retry.maxBackoffMs);
                if (null === (vh = (Zh = hh.options).onRetry) || void 0 === vh || vh.call(Zh, oh, kh + 1), yield hh.waitForTurn(bh, oh)) {
                  const bh = hh.options.retry.maxAttempts - kh,
                    Vh = yield hh.runAttempt((() => Bh(bh, !0)));
                  return kh += Vh.attemptsMade, {
                    kind: "success" === Vh.kind ? "success" : "terminal",
                    attempts: kh,
                    elapsedTimeMs: hh.options.getNow() - xh,
                    failure: "success" === Vh.kind ? void 0 : Vh.failure
                  }
                }
              }
            }));
            return function(hh) {
              return Bh.apply(this, arguments)
            }
          }(),
          release: () => {
            Bh || (Bh = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const hh = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const bh of hh) bh.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Bh, xh) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const bh = () => {
                this.inProgress--, this.runNextAttempt()
              };
              hh().then((hh => {
                bh(), Bh(hh)
              }), (hh => {
                bh(), xh(hh)
              }))
            },
            isRedelivery: bh
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const hh = this.options.getNow(),
            bh = this.attemptQueue.findIndex((bh => {
              let {
                isRedelivery: Bh
              } = bh;
              return this.unloading || !Bh || hh >= this.nextSendAt
            }));
          if (bh < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - hh)));
          const [Bh] = this.attemptQueue.splice(bh, 1);
          Bh.isRedelivery && !this.unloading && (this.nextSendAt = hh + 1), Bh.run()
        }
      }
      waitForTurn(hh, bh) {
        const Bh = Math.min(bh * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((bh => {
          this.waiting.push({
            sequence: hh,
            readyAt: this.options.getNow() + Bh,
            resolve: bh
          }), this.waiting.sort(((hh, bh) => hh.readyAt === bh.readyAt ? hh.sequence - bh.sequence : hh.readyAt - bh.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const hh = this.waiting[0],
          bh = hh.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const bh = this.waiting.indexOf(hh);
          bh >= 0 && this.waiting.splice(bh, 1), hh.resolve(!1), this.scheduleNext()
        }), Math.max(0, bh - this.options.getNow()))
      }
    };

    function Wk(hh, bh) {
      if (null == hh) return {};
      var Bh, xh, Vh = function(hh, bh) {
        if (null == hh) return {};
        var Bh = {};
        for (var xh in hh)
          if ({}.hasOwnProperty.call(hh, xh)) {
            if (bh.includes(xh)) continue;
            Bh[xh] = hh[xh]
          } return Bh
      }(hh, bh);
      if (Object.getOwnPropertySymbols) {
        var kh = Object.getOwnPropertySymbols(hh);
        for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.includes(Bh) || {}.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
      }
      return Vh
    }

    function Tk(hh) {
      const {
        size: bh,
        concurrency: Bh
      } = hh, xh = [];
      let Vh = 0;
      const kh = () => {
        if (Vh < Bh && xh.length) {
          const {
            producer: hh,
            resolve: bh,
            reject: Bh
          } = xh.shift();
          Vh++, hh().then((hh => {
            Vh--, kh(), bh(hh)
          }), (hh => {
            Vh--, kh(), Bh(hh)
          }))
        }
      };
      return {
        add: hh => {
          if (xh.length + Vh >= bh) throw new Error("Task buffer full");
          return new Promise(((bh, Bh) => {
            xh.push({
              producer: hh,
              resolve: bh,
              reject: Bh
            }), kh()
          }))
        }
      }
    }
    const Hk = ["headers"],
      tk = ["keepalive", "signal"],
      fk = new Set([408, 425, 429, 500, 502, 503, 504]),
      Xk = new Set([429, 503]);
    let Kk = 0,
      mk = 0;
    var wk = class extends Error {};
    var lk = class extends MV {
      constructor(hh) {
        var bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh;
        super(), this.options = hh, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = BB, this.pendingCustomSends = 0, this.getNow = null !== (bh = hh.getNow) && void 0 !== bh ? bh : Date.now, this.requestTimeoutMs = null !== (Bh = hh.requestTimeoutMs) && void 0 !== Bh ? Bh : 1e4, this.compressionEnabled = null !== (xh = hh.requestCompression) && void 0 !== xh && xh && "undefined" !== typeof CompressionStream, hh.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new nk({
          bufferSize: null !== (Vh = hh.bufferSize) && void 0 !== Vh ? Vh : 30,
          concurrency: null !== (kh = hh.concurrency) && void 0 !== kh ? kh : 5,
          retry: {
            maxAttempts: null !== (Oh = null === (vh = hh.retry) || void 0 === vh ? void 0 : vh.maxAttempts) && void 0 !== Oh ? Oh : 3,
            initialBackoffMs: null !== (Zh = null !== (Rh = null === (nh = hh.retry) || void 0 === nh ? void 0 : nh.initialBackoffMs) && void 0 !== Rh ? Rh : hh.defaultRateLimitBackoffMs) && void 0 !== Zh ? Zh : 1e3,
            maxBackoffMs: null !== (oh = null === (Wh = hh.retry) || void 0 === Wh ? void 0 : Wh.maxBackoffMs) && void 0 !== oh ? oh : 3e4,
            backoffMultiplier: null !== (Th = null === (Hh = hh.retry) || void 0 === Hh ? void 0 : Hh.backoffMultiplier) && void 0 !== Th ? Th : 2
          },
          getNow: this.getNow,
          getRandom: null !== (th = hh.getRandom) && void 0 !== th ? th : Math.random,
          onRetry: (hh, bh) => {
            this.logDebug(`Retrying failed request after ${hh}ms. Attempt ${bh}.`)
          }
        }), this.customPromiseBuffer = Tk({
          size: null !== (fh = hh.bufferSize) && void 0 !== fh ? fh : 30,
          concurrency: null !== (Xh = hh.concurrency) && void 0 !== Xh ? Xh : 5
        }), this.defaultPromiseBuffer = {
          add: hh => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(hh);
            const bh = this.deliveryQueue.reserve();
            if (!bh) throw new Error("Task buffer full");
            return this.runBufferedTask(bh, hh)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (hh => {
          hh.persisted && this.deliveryQueue.resume()
        })))
      }
      send(hh) {
        var bh = this;
        return Gx((function*() {
          const Bh = bh.promiseBuffer;
          if (Bh !== bh.defaultPromiseBuffer || Bh.add !== bh.defaultBufferAdd) {
            bh.pendingCustomSends++;
            try {
              yield Bh.add((() => bh.deliver(hh)))
            } catch (xh) {
              bh.logError("Permanent delivery failure", {
                error: xh,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              bh.pendingCustomSends--
            }
          } else yield bh.deliver(hh)
        }))()
      }
      runBufferedTask(hh, bh) {
        return Gx((function*() {
          let Bh;
          try {
            return yield hh.deliver(Gx((function*() {
              return Bh = yield bh(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Bh
          } finally {
            hh.release()
          }
        }))()
      }
      deliver(hh) {
        var bh = this;
        return Gx((function*() {
          const Bh = bh.deliveryQueue.reserve();
          if (Bh) try {
            const xh = yield bh.prepareRequest(hh), Vh = yield Bh.deliver(((hh, Bh) => bh.performAttempt(xh, hh, Bh)));
            "terminal" === Vh.kind && bh.logError("retries-exhausted" === Vh.reason ? "Delivery retries exhausted" : "Permanent delivery failure", nb(nb({}, Vh.failure), {}, {
              reason: Vh.reason,
              attempts: Vh.attempts,
              elapsedTimeMs: Vh.elapsedTimeMs
            }))
          } catch (xh) {
            bh.logError("Permanent delivery failure", {
              error: xh,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Bh.release()
          } else bh.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var hh;
        return [this.options.url].concat(null !== (hh = this.config.ignoreUrls) && void 0 !== hh ? hh : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(hh) {
        var bh = this;
        return Gx((function*() {
          var Bh, xh;
          const Vh = bk(hh),
            kh = null === (Bh = Vh.meta.session) || void 0 === Bh ? void 0 : Bh.id,
            Oh = JSON.stringify(Vh),
            vh = null !== (xh = bh.options.requestOptions) && void 0 !== xh ? xh : {},
            {
              headers: Zh = {}
            } = vh,
            Rh = Wk(vh, Hk),
            {
              keepalive: nh,
              signal: oh
            } = Rh,
            Wh = Wk(Rh, tk),
            Th = {};
          for (const [hh, bh] of Object.entries(Zh)) Th[hh] = "function" === typeof bh ? yield bh(): bh;
          let Hh = Oh,
            th = function(hh) {
              return "undefined" === typeof TextEncoder ? hh.length : (new TextEncoder).encode(hh).byteLength
            }(Oh);
          const fh = {};
          return bh.compressionEnabled && (Hh = yield bh.compress(Oh), th = Hh.size, fh["Content-Encoding"] = "gzip"), {
            bodySize: th,
            sessionId: kh,
            requestInit: nb({
              method: "POST",
              headers: nb(nb(nb(nb(nb({
                "Content-Type": "application/json"
              }, fh), Th), bh.options.apiKey ? {
                "x-api-key": bh.options.apiKey
              } : {}), kh ? {
                "x-faro-session-id": kh
              } : {}), {}, {
                "Idempotency-Key": Xb(20)
              }),
              body: Hh
            }, Wh)
          }
        }))()
      }
      performAttempt(hh, bh, Bh) {
        var xh = this;
        return Gx((function*() {
          var Vh;
          const kh = null === (Vh = xh.options.requestOptions) || void 0 === Vh ? void 0 : Vh.signal;
          if (null === kh || void 0 === kh ? void 0 : kh.aborted) return {
            kind: "terminal",
            failure: {
              error: kh.reason
            },
            attemptsMade: 0
          };
          let Oh = 0;
          try {
            var vh;
            const Vh = yield xh.fetchWithKeepaliveFallback(hh.requestInit, hh.bodySize, !!Bh || (null === (vh = xh.options.requestOptions) || void 0 === vh ? void 0 : vh.keepalive), bh, (() => Oh++));
            if (xh.handleResponse(Vh, hh.sessionId), Vh.status >= 200 && Vh.status < 300) return {
              kind: "success",
              attemptsMade: Oh
            };
            const kh = {
              status: Vh.status
            };
            return !fk.has(Vh.status) || Bh ? {
              kind: "terminal",
              failure: kh,
              attemptsMade: Oh
            } : {
              kind: "retry",
              failure: kh,
              attemptsMade: Oh,
              retryAfterMs: Xk.has(Vh.status) ? xh.getRetryAfterDelayMs(Vh) : void 0
            }
          } catch (Zh) {
            const hh = {
              error: Zh
            };
            return (null === kh || void 0 === kh ? void 0 : kh.aborted) || !xh.isFetchNetworkError(Zh) || Bh ? {
              kind: "terminal",
              failure: hh,
              attemptsMade: Oh
            } : {
              kind: "retry",
              failure: hh,
              attemptsMade: Oh
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(hh, bh, Bh, xh, Vh) {
        var kh = this;
        return Gx((function*() {
          const Oh = kh.getNow(),
            vh = kh.reserveKeepalive(bh, Bh);
          try {
            return yield kh.fetchWithTimeout(nb(nb({}, hh), {}, {
              keepalive: vh.keepalive
            }), kh.requestTimeoutMs, Vh)
          } catch (Rh) {
            var Zh;
            if (vh.keepalive && xh > 1 && kh.isFetchNetworkError(Rh) && !(Rh instanceof wk) && !(null === (Zh = kh.options.requestOptions) || void 0 === Zh || null === (Zh = Zh.signal) || void 0 === Zh ? void 0 : Zh.aborted)) {
              kh.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const bh = kh.requestTimeoutMs - (kh.getNow() - Oh);
              return kh.fetchWithTimeout(nb(nb({}, hh), {}, {
                keepalive: !1
              }), bh, Vh)
            }
            throw Rh
          } finally {
            vh.release()
          }
        }))()
      }
      fetchWithTimeout(hh, bh, Bh) {
        var xh = this;
        return Gx((function*() {
          var Vh;
          const kh = null === (Vh = xh.options.requestOptions) || void 0 === Vh ? void 0 : Vh.signal;
          if (xh.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Bh(), fetch(xh.options.url, nb(nb({}, hh), {}, {
            signal: kh
          }));
          if (bh <= 0) throw new wk("Request timed out");
          const Oh = new AbortController,
            vh = () => Oh.abort(null === kh || void 0 === kh ? void 0 : kh.reason);
          null === kh || void 0 === kh || kh.addEventListener("abort", vh, {
            once: !0
          });
          let Zh = !1;
          const Rh = setTimeout((() => {
            Zh = !0, Oh.abort()
          }), bh);
          try {
            return Bh(), yield fetch(xh.options.url, nb(nb({}, hh), {}, {
              signal: Oh.signal
            }))
          } catch (nh) {
            if (Zh && !(null === kh || void 0 === kh ? void 0 : kh.aborted)) throw new wk("Request timed out");
            throw nh
          } finally {
            clearTimeout(Rh), null === kh || void 0 === kh || kh.removeEventListener("abort", vh)
          }
        }))()
      }
      getRetryAfterDelayMs(hh) {
        const bh = hh.headers.get("Retry-After");
        if (!bh) return;
        if (/^\d+$/.test(bh)) {
          const hh = 1e3 * Number(bh);
          return Number.isFinite(hh) ? hh : Number.POSITIVE_INFINITY
        }
        const Bh = this.getNow(),
          xh = function(hh, bh) {
            const Bh = xk.exec(hh);
            if (Bh) {
              const [, hh, bh, xh, Vh, kh, Oh, vh] = Bh;
              return Rk({
                weekday: Ok.indexOf(hh),
                day: Number(bh),
                month: Zk.indexOf(xh),
                year: Number(Vh),
                hour: Number(kh),
                minute: Number(Oh),
                second: Number(vh)
              })
            }
            const xh = Vk.exec(hh);
            if (xh) {
              const [, hh, Bh, Oh, vh, Zh, Rh, nh] = xh, oh = new Date(bh);
              if (Number.isNaN(oh.getTime())) return;
              const Wh = oh.getUTCFullYear();
              let Th = 100 * Math.floor(Wh / 100) + Number(vh);
              Th < Wh && (Th += 100);
              const Hh = Zk.indexOf(Oh),
                th = {
                  month: Hh,
                  day: Number(Bh),
                  hour: Number(Zh),
                  minute: Number(Rh),
                  second: Number(nh),
                  millisecond: 0
                },
                fh = {
                  month: oh.getUTCMonth(),
                  day: oh.getUTCDate(),
                  hour: oh.getUTCHours(),
                  minute: oh.getUTCMinutes(),
                  second: oh.getUTCSeconds(),
                  millisecond: oh.getUTCMilliseconds()
                };
              return (Th > Wh + 50 || Th === Wh + 50 && (kh = fh, ((Vh = th).month - kh.month || Vh.day - kh.day || Vh.hour - kh.hour || Vh.minute - kh.minute || Vh.second - kh.second || Vh.millisecond - kh.millisecond) > 0)) && (Th -= 100), Rk({
                weekday: vk.indexOf(hh),
                day: Number(Bh),
                month: Hh,
                year: Th,
                hour: Number(Zh),
                minute: Number(Rh),
                second: Number(nh)
              })
            }
            var Vh, kh;
            const Oh = kk.exec(hh);
            if (!Oh) return;
            const [, vh, Zh, Rh, nh, oh, Wh, Th, Hh] = Oh;
            return Rk({
              weekday: Ok.indexOf(vh),
              day: Number(null !== Rh && void 0 !== Rh ? Rh : nh),
              month: Zk.indexOf(Zh),
              year: Number(Hh),
              hour: Number(oh),
              minute: Number(Wh),
              second: Number(Th)
            })
          }(bh, Bh);
        return null == xh ? void 0 : Math.max(0, xh - Bh)
      }
      reserveKeepalive(hh, bh) {
        if (!1 === bh || hh > 6e4 || Kk + hh > 6e4 || mk >= 9) return {
          keepalive: !1,
          release: eb
        };
        Kk += hh, mk++;
        let Bh = !1;
        return {
          keepalive: !0,
          release: () => {
            Bh || (Bh = !0, Kk -= hh, mk--)
          }
        }
      }
      handleResponse(hh, bh) {
        202 === hh.status && "invalid" === hh.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), bh), hh.text().catch(eb)
      }
      isFetchNetworkError(hh) {
        return hh instanceof TypeError || hh instanceof wk || hh instanceof DOMException && "AbortError" === hh.name
      }
      compress(hh) {
        return Gx((function*() {
          const bh = [],
            Bh = new ReadableStream({
              start(bh) {
                bh.enqueue((new TextEncoder).encode(hh)), bh.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: hh,
              value: xh
            } = yield Bh.read();
            if (hh) return new Blob(bh);
            bh.push(xh)
          }
        }))()
      }
      extendFaroSession(hh, bh, Bh) {
        var xh, Vh;
        const kh = hh.sessionTracking;
        if (!(null === kh || void 0 === kh ? void 0 : kh.enabled)) return void bh("Session expired.");
        const {
          fetchUserSession: Oh,
          storeUserSession: vh
        } = jb(kh), Zh = null === (xh = this.metas.value.session) || void 0 === xh ? void 0 : xh.id, Rh = null === (Vh = Oh()) || void 0 === Vh ? void 0 : Vh.sessionId;
        Bh && Bh === Zh && Bh === Rh ? (Ib({
          fetchUserSession: Oh,
          storeUserSession: vh
        })({
          forceSessionExtend: !0
        }), bh("Session expired; created new session.")) : bh("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Ck = () => {
      const hh = window.k6;
      return {
        k6: nb({
          isK6Browser: !0
        }, (null === hh || void 0 === hh ? void 0 : hh.testRunId) && {
          testRunId: null === hh || void 0 === hh ? void 0 : hh.testRunId
        })
      }
    };
    let ik, Yk;

    function Qk() {
      let {
        generatePageId: hh,
        initialPageMeta: bh
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Bh = location.href;
        return dh(hh) && ik !== Bh && (ik = Bh, Yk = hh(location)), {
          page: nb(nb({
            url: Bh
          }, Yk ? {
            id: Yk
          } : {}), bh)
        }
      }
    }

    function Lk() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ub,
        bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Bh = yb;
      return bh > 0 && (Bh.error = bh >= 1 ? function() {
        for (var bh = arguments.length, xh = new Array(bh), Vh = 0; Vh < bh; Vh++) xh[Vh] = arguments[Vh];
        hh.error(`${Bh.prefix}\n`, ...xh)
      } : eb, Bh.warn = bh >= 2 ? function() {
        for (var bh = arguments.length, xh = new Array(bh), Vh = 0; Vh < bh; Vh++) xh[Vh] = arguments[Vh];
        hh.warn(`${Bh.prefix}\n`, ...xh)
      } : eb, Bh.info = bh >= 3 ? function() {
        for (var bh = arguments.length, xh = new Array(bh), Vh = 0; Vh < bh; Vh++) xh[Vh] = arguments[Vh];
        hh.info(`${Bh.prefix}\n`, ...xh)
      } : eb, Bh.debug = bh >= 4 ? function() {
        for (var bh = arguments.length, xh = new Array(bh), Vh = 0; Vh < bh; Vh++) xh[Vh] = arguments[Vh];
        hh.debug(`${Bh.prefix}\n`, ...xh)
      } : eb), Bh
    }
    const pk = "faro",
      dk = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Ik = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Jk(hh) {
      var bh, Bh, Vh, kh, Oh, vh;
      const Zh = [],
        nh = Lk(hh.unpatchedConsole, hh.internalLoggerLevel);
      hh.transports ? ((hh.url || hh.apiKey) && nh.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Zh.push(...hh.transports)) : hh.url ? Zh.push(new lk({
        url: hh.url,
        apiKey: hh.apiKey,
        requestCompression: hh.requestCompression
      })) : nh.error('either "url" or "transports" must be defined');
      const {
        dedupe: oh = !0,
        eventDomain: Wh = xh,
        globalObjectKey: Th = pk,
        instrumentations: Hh = DV(),
        internalLoggerLevel: th = Pb,
        isolate: fh = !1,
        logArgsSerializer: Xh = JB,
        metas: Kh = ak(hh),
        paused: mh = !1,
        preventGlobalExposure: wh = !1,
        unpatchedConsole: lh = ub,
        url: Ch,
        experimental: ih
      } = hh, Yh = Wk(hh, Ik), Qh = null !== (bh = null === ih || void 0 === ih ? void 0 : ih.trackNavigation) && void 0 !== bh && bh, Lh = {
        dataAttributeName: Mx(null !== (Bh = null === (Vh = hh.userActionsInstrumentation) || void 0 === Vh ? void 0 : Vh.dataAttributeName) && void 0 !== Bh ? Bh : rx),
        excludeItem: null === (kh = hh.userActionsInstrumentation) || void 0 === kh ? void 0 : kh.excludeItem,
        initialActivityTimeout: Ex(null === (Oh = hh.userActionsInstrumentation) || void 0 === Oh ? void 0 : Oh.initialActivityTimeout, 100, (hh => nh.warn(hh)))
      };
      return nb(nb({}, Yh), {}, {
        batching: nb(nb({}, dk), hh.batching),
        dedupe: oh,
        globalObjectKey: Th,
        instrumentations: Sk(Hh, hh),
        internalLoggerLevel: th,
        isolate: fh,
        logArgsSerializer: Xh,
        metas: Kh,
        parseStacktrace: tB,
        paused: mh,
        preventGlobalExposure: wh,
        transports: Zh,
        unpatchedConsole: lh,
        eventDomain: Wh,
        ignoreUrls: [...null !== (vh = hh.ignoreUrls) && void 0 !== vh ? vh : [], ...Ch ? [Ch] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: nb(nb(nb({}, Rh), hh.sessionTracking), Nk({
          trackGeolocation: hh.trackGeolocation,
          sessionTracking: hh.sessionTracking
        })),
        userActionsInstrumentation: Lh,
        experimental: {
          trackNavigation: Qh
        }
      })
    }

    function Sk(hh, bh) {
      let {
        experimental: Bh
      } = bh;
      var xh;
      const Vh = null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.trackNavigation) && void 0 !== xh && xh;
      return hh.filter((hh => !("@grafana/faro-web-sdk:instrumentation-navigation" === hh.name && !Vh)))
    }

    function ak(hh) {
      var bh, Bh, xh;
      const {
        page: Vh,
        generatePageId: kh
      } = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.pageTracking) && void 0 !== bh ? bh : {}, Oh = [PV, rV, Qk({
        generatePageId: kh,
        initialPageMeta: Vh
      }), ...null !== (Bh = hh.metas) && void 0 !== Bh ? Bh : [], AV];
      return ph(null === (xh = window) || void 0 === xh ? void 0 : xh.k6) ? [...Oh, Ck] : Oh
    }

    function Nk(hh) {
      let {
        trackGeolocation: bh,
        sessionTracking: Bh
      } = hh;
      var xh;
      const Vh = {};
      return Qh(bh) && (Vh.geoLocationTrackingEnabled = bh), Ph(Vh) ? {} : {
        session: nb(nb({}, null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.session) && void 0 !== xh ? xh : {}), {}, {
          overrides: Vh
        })
      }
    }
    const gk = new WeakSet;

    function Fk(hh) {
      return gk.add(hh), hh
    }

    function sk(hh, bh) {
      if (hh.capture) return Fk(hh.capture(bh));
      const Bh = Fk(hh.value);
      return null === bh || void 0 === bh || bh(), Bh
    }

    function qk(hh) {
      const bh = `__faroBundleId_${hh}`,
        Bh = null === nh || void 0 === nh ? void 0 : nh[bh];
      if ("string" === typeof Bh && "" !== Bh) return Bh;
      const xh = "undefined" !== typeof window ? window[bh] : void 0;
      return "string" === typeof xh && "" !== xh ? xh : void 0
    }

    function zk(hh) {
      var bh, Bh;
      const xh = hh.config.app.name,
        Vh = xh ? function(hh) {
          return null === nh || void 0 === nh ? void 0 : nh[`__faroGitHash_${hh}`]
        }(xh) : void 0,
        kh = {
          sdk: {
            version: BB,
            name: "faro"
          },
          app: Eb({
            bundleId: xh && qk(xh)
          }, void 0 !== Vh ? {
            gitHash: Vh
          } : {})
        },
        Oh = null === (bh = hh.config.sessionTracking) || void 0 === bh ? void 0 : bh.session;
      Oh && hh.api.setSession(Oh), hh.config.app && (kh.app = Eb(Eb({}, hh.config.app), kh.app)), hh.config.user && (kh.user = hh.config.user), hh.config.view && (kh.view = hh.config.view), hh.metas.add(kh, ...null !== (Bh = hh.config.metas) && void 0 !== Bh ? Bh : [])
    }
    var ck = class {
      constructor(hh, bh) {
        var Bh, xh;
        this.signalBuffer = [], this.itemLimit = null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.itemLimit) && void 0 !== Bh ? Bh : 50, this.sendTimeout = null !== (xh = null === bh || void 0 === bh ? void 0 : bh.sendTimeout) && void 0 !== xh ? xh : 250, this.paused = (null === bh || void 0 === bh ? void 0 : bh.paused) || !1, this.sendFn = hh, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(hh) {
        this.paused || (this.signalBuffer.push(hh), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(hh) {
        const bh = new Map;
        return hh.forEach((hh => {
          const Bh = JSON.stringify(hh.meta);
          let xh = bh.get(Bh);
          xh = void 0 === xh ? [hh] : [...xh, hh], bh.set(Bh, xh)
        })), Array.from(bh.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const hh = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(hh).forEach(this.sendFn)
        } catch (bh) {
          throw this.signalBuffer = [...hh, ...this.signalBuffer], this.trimBufferToLimit(), bh
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Dk(hh, bh, Bh, xh) {
      var Vh;
      bh.debug("Initializing transports");
      const kh = [];
      let Oh = [];
      const vh = hh => {
        let bh = hh;
        for (const xh of Oh) {
          const hh = bh.map(xh).filter(Boolean);
          if (0 === hh.length) return [];
          bh = jk(hh, Bh)
        }
        return bh
      };
      let Zh;
      (null === (Vh = Bh.batching) || void 0 === Vh ? void 0 : Vh.enabled) && (Zh = new ck((hh => {
        const Bh = vh(hh);
        if (0 !== Bh.length)
          for (const xh of kh) bh.debug(`Transporting item using ${xh.name}\n`, Bh), xh.isBatched() && xh.send(Bh)
      }), {
        sendTimeout: Bh.batching.sendTimeout,
        itemLimit: Bh.batching.itemLimit,
        paused: Bh.paused
      }));
      return {
        add: function() {
          bh.debug("Adding transports");
          for (var Vh = arguments.length, Oh = new Array(Vh), vh = 0; vh < Vh; vh++) Oh[vh] = arguments[vh];
          Oh.forEach((Vh => {
            bh.debug(`Adding "${Vh.name}" transport`), kh.some((hh => hh === Vh)) ? bh.warn(`Transport ${Vh.name} is already added`) : (Vh.unpatchedConsole = hh, Vh.internalLogger = bh, Vh.config = Bh, Vh.metas = xh, kh.push(Vh))
          }))
        },
        addBeforeSendHooks: function() {
          bh.debug("Adding beforeSendHooks\n", Oh);
          for (var hh = arguments.length, Bh = new Array(hh), xh = 0; xh < hh; xh++) Bh[xh] = arguments[xh];
          Bh.forEach((hh => {
            hh && Oh.push(hh)
          }))
        },
        getBeforeSendHooks: () => [...Oh],
        execute: hh => {
          var Vh;
          if (!Bh.paused && cb(xh).shouldCapture()) {
            if (oh = hh.meta, !gk.has(oh)) {
              var Oh, Rh, nh;
              const bh = null === (Oh = xh.value.session) || void 0 === Oh ? void 0 : Oh.id,
                Vh = sk(xh);
              if (Bh.paused) return;
              const kh = Eb({}, hh.meta);
              (null === (Rh = kh.session) || void 0 === Rh ? void 0 : Rh.id) === bh && (null === (nh = Vh.session) || void 0 === nh ? void 0 : nh.id) !== bh && (void 0 === Vh.session ? delete kh.session : kh.session = Vh.session), hh = Eb(Eb({}, hh), {}, {
                meta: Fk(kh)
              })
            }
            var oh;
            (null === (Vh = Bh.batching) || void 0 === Vh ? void 0 : Vh.enabled) && (null === Zh || void 0 === Zh || Zh.addItem(hh)), (hh => {
              var xh;
              if ((null === (xh = Bh.batching) || void 0 === xh ? void 0 : xh.enabled) && kh.every((hh => hh.isBatched()))) return;
              const [Vh] = vh([hh]);
              if (void 0 !== Vh)
                for (const vh of kh) {
                  var Oh;
                  bh.debug(`Transporting item using ${vh.name}\n`, Vh), vh.isBatched() ? (null === (Oh = Bh.batching) || void 0 === Oh ? void 0 : Oh.enabled) || vh.send([Vh]) : vh.send(Vh)
                }
            })(hh)
          }
        },
        isPaused: () => Bh.paused,
        pause: () => {
          bh.debug("Pausing transports"), null === Zh || void 0 === Zh || Zh.pause(), Bh.paused = !0
        },
        remove: function() {
          bh.debug("Removing transports");
          for (var hh = arguments.length, Bh = new Array(hh), xh = 0; xh < hh; xh++) Bh[xh] = arguments[xh];
          Bh.forEach((hh => {
            bh.debug(`Removing "${hh.name}" transport`);
            const Bh = kh.indexOf(hh); - 1 !== Bh ? kh.splice(Bh, 1) : bh.warn(`Transport "${hh.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var hh = arguments.length, Bh = new Array(hh), xh = 0; xh < hh; xh++) Bh[xh] = arguments[xh];
          bh.debug("Removing beforeSendHooks"), Oh = Oh.filter((hh => !Bh.includes(hh)))
        },
        get transports() {
          return [...kh]
        },
        unpause: () => {
          bh.debug("Unpausing transports"), null === Zh || void 0 === Zh || Zh.start(), Bh.paused = !1
        }
      }
    }

    function jk(hh, bh) {
      if (bh.preserveOriginalError)
        for (const Bh of hh) "exception" === Bh.type && delete Bh.payload.originalError;
      return hh
    }
    let ek = ub;

    function Gk(hh) {
      var bh;
      return ek = null !== (bh = hh.unpatchedConsole) && void 0 !== bh ? bh : ek, ek
    }
    let yk, Pk = yb;

    function rk(hh, bh) {
      return Pk = Lk(hh, bh.internalLoggerLevel), Pk
    }

    function Uk(hh) {
      let {
        internalLogger: bh,
        config: Bh,
        metas: xh,
        transports: Vh,
        tracesApi: kh,
        userActionsApi: Oh
      } = hh;
      var vh;
      bh.debug("Initializing exceptions API");
      let Zh = null;
      yk = null !== (vh = Bh.parseStacktrace) && void 0 !== vh ? vh : yk;
      const Rh = hh => {
          bh.debug("Changing stacktrace parser"), yk = null !== hh && void 0 !== hh ? hh : yk
        },
        {
          ignoreErrors: nh = [],
          preserveOriginalError: oh
        } = Bh;
      return Rh(Bh.parseStacktrace), {
        changeStacktraceParser: Rh,
        getStacktraceParser: () => yk,
        pushError: function(hh) {
          let {
            skipDedupe: vh,
            stackFrames: Rh,
            type: Wh,
            context: Th,
            spanContext: Hh,
            timestampOverwriteMs: th,
            originalError: fh,
            fingerprint: Xh,
            fatal: Kh
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(hh, bh) {
              const {
                message: Bh,
                name: xh,
                stack: Vh
              } = bh;
              return kh = hh, Oh = Bh + " " + xh + " " + Vh, kh.some((hh => Ch(hh) ? Oh.includes(hh) : !!Oh.match(hh)));
              var kh, Oh
            }(nh, null !== fh && void 0 !== fh ? fh : hh)) try {
            var mh, wh;
            if (!cb(xh).shouldCapture()) return;
            const nh = Fb(Eb(Eb({}, function(hh) {
                let bh = hh.cause;
                sh(bh) ? bh = hh.cause.toString() : null !== bh && (ph(hh.cause) || Ih(hh.cause)) ? bh = gb(hh.cause) : null != bh && (bh = hh.cause.toString());
                return null == bh ? {} : {
                  cause: bh
                }
              }(null !== fh && void 0 !== fh ? fh : hh)), null !== Th && void 0 !== Th ? Th : {})),
              Ch = Eb(Eb(Eb(Eb({
                type: Wh || hh.name || "Error",
                value: hh.message,
                timestamp: th ? tb(th) : Hb(),
                trace: Hh ? {
                  trace_id: Hh.traceId,
                  span_id: Hh.spanId
                } : kh.getTraceContext()
              }, Ph(nh) ? {} : {
                context: nh
              }), oh ? {
                originalError: fh
              } : {}), Xh ? {
                fingerprint: Xh
              } : {}), void 0 !== Kh ? {
                fatal: Kh
              } : {});
            Rh = null !== (mh = Rh) && void 0 !== mh ? mh : hh.stack ? null === yk || void 0 === yk ? void 0 : yk(hh).frames : void 0, (null === Rh || void 0 === Rh ? void 0 : Rh.length) && (Ch.stacktrace = {
              frames: Rh
            });
            const ih = {
              type: Ch.type,
              value: Ch.value,
              stacktrace: Ch.stacktrace,
              context: Ch.context,
              fingerprint: Ch.fingerprint,
              fatal: null !== (wh = Ch.fatal) && void 0 !== wh && wh
            };
            if (!vh && Bh.dedupe && !lh(Zh) && Kb(ih, Zh)) return void bh.debug("Skipping error push because it is the same as the last one\n", Ch);
            const Yh = Zh,
              Qh = sk(xh);
            if (Zh !== Yh && !vh && Bh.dedupe && Kb(ih, Zh)) return;
            Zh = ih;
            const Lh = {
              meta: Qh,
              payload: Ch,
              type: "exception"
            };
            bh.debug("Pushing exception\n", Lh), CV(Oh.getActiveUserAction(), Lh) || Vh.execute(Lh)
          } catch (ih) {
            bh.error("Error pushing event", ih)
          }
        }
      }
    }

    function Ak(hh, bh, Bh, xh, Vh) {
      bh.debug("Initializing API");
      let kh = null;
      const Oh = function(hh) {
          let {
            transports: bh,
            internalLogger: Bh,
            config: xh,
            pushEvent: Vh
          } = hh;
          var kh;
          const Oh = null === (kh = xh.userActionsInstrumentation) || void 0 === kh ? void 0 : kh.excludeItem;
          let vh;
          const Zh = () => vh;
          return {
            startUserAction: (hh, xh, kh) => {
              if (void 0 === Zh()) {
                const Bh = new wV({
                  name: hh,
                  transports: bh,
                  attributes: xh,
                  trigger: (null === kh || void 0 === kh ? void 0 : kh.triggerName) || "faroApiCall",
                  importance: (null === kh || void 0 === kh ? void 0 : kh.importance) || KV.Normal,
                  trackUserActionsExcludeItem: Oh,
                  pushEvent: Vh
                });
                return Bh.filter((hh => [3, 2].includes(hh))).first().subscribe((() => {
                  vh = void 0
                })), lV.notify({
                  type: XV,
                  userAction: Bh,
                  initialActivityTimeout: null === kh || void 0 === kh ? void 0 : kh.initialActivityTimeout
                }), vh = Bh, vh
              }
              Bh.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Zh
          }
        }({
          transports: Vh,
          config: Bh,
          internalLogger: bh,
          pushEvent: (hh, Bh, xh, Vh) => {
            kh ? kh(hh, Bh, xh, Vh) : bh.warn("pushEventImpl is not initialized. Event dropped:", {
              name: hh,
              attributes: Bh,
              domain: xh,
              options: Vh
            })
          }
        }),
        vh = function(hh, bh, Bh, xh, Vh) {
          let kh;
          return bh.debug("Initializing traces API"), {
            getOTEL: () => kh,
            getTraceContext: () => {
              const hh = null === kh || void 0 === kh ? void 0 : kh.trace.getSpanContext(kh.context.active());
              return hh ? {
                trace_id: hh.traceId,
                span_id: hh.spanId
              } : void 0
            },
            initOTEL: (hh, Bh) => {
              bh.debug("Initializing OpenTelemetry"), kh = {
                trace: hh,
                context: Bh
              }
            },
            isOTELInitialized: () => !!kh,
            pushTraces: hh => {
              try {
                if (!cb(xh).shouldCapture()) return;
                const Bh = {
                  type: "trace",
                  payload: hh,
                  meta: sk(xh)
                };
                bh.debug("Pushing trace\n", Bh), Vh.execute(Bh)
              } catch (Bh) {
                bh.error("Error pushing trace\n", Bh)
              }
            }
          }
        }(0, bh, 0, xh, Vh),
        Zh = {
          unpatchedConsole: hh,
          internalLogger: bh,
          userActionsApi: Oh,
          config: Bh,
          metas: xh,
          transports: Vh,
          tracesApi: vh
        },
        Rh = function(hh) {
          let {
            internalLogger: bh,
            config: Bh,
            metas: xh,
            transports: Vh,
            tracesApi: kh,
            userActionsApi: Oh
          } = hh, vh = null;
          return {
            pushEvent: function(hh, Zh, Rh) {
              let {
                skipDedupe: nh,
                spanContext: oh,
                timestampOverwriteMs: Wh,
                customPayloadTransformer: Th = hh => hh
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!cb(xh).shouldCapture()) return;
                const Hh = Fb(Zh),
                  th = Th({
                    name: hh,
                    domain: null !== Rh && void 0 !== Rh ? Rh : Bh.eventDomain,
                    attributes: Ph(Hh) ? void 0 : Hh,
                    timestamp: Wh ? tb(Wh) : Hb(),
                    trace: oh ? {
                      trace_id: oh.traceId,
                      span_id: oh.spanId
                    } : kh.getTraceContext()
                  }),
                  fh = {
                    name: th.name,
                    attributes: th.attributes,
                    domain: th.domain
                  };
                if (!nh && Bh.dedupe && !lh(vh) && Kb(fh, vh)) return void bh.debug("Skipping event push because it is the same as the last one\n", th);
                const Xh = vh,
                  Kh = sk(xh);
                if (vh !== Xh && !nh && Bh.dedupe && Kb(fh, vh)) return;
                vh = fh;
                const mh = {
                  meta: Kh,
                  payload: th,
                  type: "event"
                };
                bh.debug("Pushing event\n", mh), CV(Oh.getActiveUserAction(), mh) || Vh.execute(mh)
              } catch (Hh) {
                bh.error("Error pushing event", Hh)
              }
            }
          }
        }(Zh);
      return kh = Rh.pushEvent, Eb(Eb(Eb(Eb(Eb(Eb(Eb({}, vh), Uk(Zh)), function(hh) {
        let bh, Bh, xh, Vh, {
          internalLogger: kh,
          metas: Oh
        } = hh;
        kh.debug("Initializing meta API");
        const vh = hh => {
            Bh && Oh.remove(Bh), Bh = {
              user: hh
            }, Oh.add(Bh)
          },
          Zh = (hh, Bh) => {
            var xh;
            const Vh = null === Bh || void 0 === Bh ? void 0 : Bh.overrides,
              kh = Vh ? {
                overrides: Eb(Eb({}, null === bh || void 0 === bh || null === (xh = bh.session) || void 0 === xh ? void 0 : xh.overrides), Vh)
              } : {};
            bh && Oh.remove(bh), bh = {
              session: Eb(Eb({}, Ph(hh) ? void 0 : hh), kh)
            }, Oh.add(bh)
          },
          Rh = (hh, bh) => {
            cb(Oh).notifySessionUpdate({
              type: "replace",
              session: hh,
              overrides: null === bh || void 0 === bh ? void 0 : bh.overrides
            }), Zh(hh, bh)
          },
          nh = () => Oh.value.session,
          oh = () => Oh.value.page;
        return {
          setUser: vh,
          resetUser: vh,
          setSession: Rh,
          resetSession: Rh,
          getSession: nh,
          setView: (hh, bh) => {
            var Bh;
            if ((null === bh || void 0 === bh ? void 0 : bh.overrides) && (cb(Oh).notifySessionUpdate({
                type: "overrides",
                overrides: bh.overrides
              }), Zh(nh(), {
                overrides: bh.overrides
              })), (null === xh || void 0 === xh || null === (Bh = xh.view) || void 0 === Bh ? void 0 : Bh.name) === (null === hh || void 0 === hh ? void 0 : hh.name)) return;
            const Vh = xh;
            xh = {
              view: hh
            }, Oh.add(xh), Vh && Oh.remove(Vh)
          },
          getView: () => Oh.value.view,
          setPage: hh => {
            var bh;
            const Bh = Ch(hh) ? Eb(Eb({}, null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.page) && void 0 !== bh ? bh : oh()), {}, {
              id: hh
            }) : hh;
            Vh && Oh.remove(Vh), Vh = {
              page: Bh
            }, Oh.add(Vh)
          },
          getPage: oh
        }
      }(Zh)), function(hh) {
        let {
          internalLogger: bh,
          config: Bh,
          metas: xh,
          transports: Vh,
          tracesApi: kh,
          userActionsApi: Oh
        } = hh;
        var vh;
        bh.debug("Initializing logs API");
        let Zh = null;
        const Rh = null !== (vh = Bh.logArgsSerializer) && void 0 !== vh ? vh : JB;
        return {
          pushLog: function(hh) {
            let {
              context: vh,
              level: nh,
              skipDedupe: oh,
              spanContext: Wh,
              timestampOverwriteMs: Th
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!cb(xh).shouldCapture()) return;
              const Hh = Fb(vh),
                th = {
                  message: Rh(hh),
                  level: null !== nh && void 0 !== nh ? nh : "log",
                  context: Ph(Hh) ? void 0 : Hh,
                  timestamp: Th ? tb(Th) : Hb(),
                  trace: Wh ? {
                    trace_id: Wh.traceId,
                    span_id: Wh.spanId
                  } : kh.getTraceContext()
                },
                fh = {
                  message: th.message,
                  level: th.level,
                  context: th.context
                };
              if (!oh && Bh.dedupe && !lh(Zh) && Kb(fh, Zh)) return void bh.debug("Skipping log push because it is the same as the last one\n", th);
              const Xh = Zh,
                Kh = sk(xh);
              if (Zh !== Xh && !oh && Bh.dedupe && Kb(fh, Zh)) return;
              Zh = fh;
              const mh = {
                type: "log",
                payload: th,
                meta: Kh
              };
              bh.debug("Pushing log\n", mh), CV(Oh.getActiveUserAction(), mh) || Vh.execute(mh)
            } catch (Hh) {
              bh.error("Error pushing log\n", Hh)
            }
          }
        }
      }(Zh)), function(hh) {
        let {
          internalLogger: bh,
          config: Bh,
          metas: xh,
          transports: Vh,
          tracesApi: kh,
          userActionsApi: Oh
        } = hh;
        bh.debug("Initializing measurements API");
        let vh = null;
        return {
          pushMeasurement: function(hh) {
            let {
              skipDedupe: Zh,
              context: Rh,
              spanContext: nh,
              timestampOverwriteMs: oh
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!cb(xh).shouldCapture()) return;
              const Wh = Fb(Rh),
                Th = Eb(Eb({}, hh), {}, {
                  trace: nh ? {
                    trace_id: nh.traceId,
                    span_id: nh.spanId
                  } : kh.getTraceContext(),
                  timestamp: oh ? tb(oh) : Hb(),
                  context: Ph(Wh) ? void 0 : Wh
                }),
                Hh = {
                  type: Th.type,
                  values: Th.values,
                  context: Th.context
                };
              if (!Zh && Bh.dedupe && !lh(vh) && Kb(Hh, vh)) return void bh.debug("Skipping measurement push because it is the same as the last one\n", Th);
              const th = vh,
                fh = sk(xh);
              if (vh !== th && !Zh && Bh.dedupe && Kb(Hh, vh)) return;
              vh = Hh;
              const Xh = {
                type: "measurement",
                payload: Th,
                meta: fh
              };
              bh.debug("Pushing measurement\n", Xh), CV(Oh.getActiveUserAction(), Xh) || Vh.execute(Xh)
            } catch (Wh) {
              bh.error("Error pushing measurement\n", Wh)
            }
          }
        }
      }(Zh)), Rh), Oh)
    }

    function Mk(hh) {
      const bh = Gk(hh),
        Bh = rk(bh, hh);
      if (Hh() && !hh.isolate) return void Bh.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Bh.debug("Initializing");
      const xh = function(hh, bh) {
          let Bh, xh = [],
            Vh = [],
            kh = [],
            Oh = 0,
            vh = 0;
          const Zh = () => xh.reduce(((hh, bh) => Object.assign(hh, dh(bh) ? bh() : bh)), {}),
            Rh = () => {
              if (Vh.length) {
                const hh = Zh();
                Vh.forEach((bh => bh(hh)))
              }
            };
          return {
            add: function() {
              for (var hh = arguments.length, Bh = new Array(hh), Vh = 0; Vh < hh; Vh++) Bh[Vh] = arguments[Vh];
              bh.debug("Adding metas\n", Bh), xh.push(...Bh), Rh()
            },
            remove: function() {
              for (var hh = arguments.length, Bh = new Array(hh), Vh = 0; Vh < hh; Vh++) Bh[Vh] = arguments[Vh];
              bh.debug("Removing metas\n", Bh), xh = xh.filter((hh => !Bh.includes(hh))), Rh()
            },
            addListener: hh => {
              bh.debug("Adding metas listener\n", hh), Vh.push(hh)
            },
            removeListener: hh => {
              bh.debug("Removing metas listener\n", hh), Vh = Vh.filter((bh => bh !== hh))
            },
            capture: hh => {
              var bh;
              const xh = void 0 !== Bh,
                Vh = null !== (bh = Bh) && void 0 !== bh ? bh : kh;
              xh || (Bh = Vh, Oh = 0, vh = Vh.length);
              try {
                for (; Oh < vh;) {
                  const hh = Vh[Oh++];
                  null === hh || void 0 === hh || hh()
                }
                const bh = Fk(Zh());
                return null === hh || void 0 === hh || hh(), bh
              } finally {
                xh || (Bh = void 0)
              }
            },
            addCaptureListener: hh => {
              kh.push(hh)
            },
            removeCaptureListener: hh => {
              kh = kh.filter((bh => bh !== hh))
            },
            get value() {
              return Zh()
            }
          }
        }(0, Bh),
        Vh = Dk(bh, Bh, hh, xh),
        kh = Ak(bh, Bh, hh, xh, Vh),
        Oh = function(hh, bh, Bh, xh, Vh, kh) {
          bh.debug("Initializing instrumentations");
          const Oh = [];
          return {
            add: function() {
              bh.debug("Adding instrumentations");
              for (var vh = arguments.length, Zh = new Array(vh), Rh = 0; Rh < vh; Rh++) Zh[Rh] = arguments[Rh];
              Zh.forEach((vh => {
                bh.debug(`Adding "${vh.name}" instrumentation`), Oh.some((hh => hh.name === vh.name)) ? bh.warn(`Instrumentation ${vh.name} is already added`) : (vh.unpatchedConsole = hh, vh.internalLogger = bh, vh.config = Bh, vh.metas = xh, vh.transports = Vh, vh.api = kh, Oh.push(vh), vh.initialize())
              }))
            },
            get instrumentations() {
              return [...Oh]
            },
            remove: function() {
              bh.debug("Removing instrumentations");
              for (var hh = arguments.length, Bh = new Array(hh), xh = 0; xh < hh; xh++) Bh[xh] = arguments[xh];
              Bh.forEach((hh => {
                var Bh, xh;
                bh.debug(`Removing "${hh.name}" instrumentation`);
                const Vh = Oh.reduce(((bh, Bh, xh) => null === bh && Bh.name === hh.name ? xh : null), null);
                null !== Vh ? (null === (Bh = (xh = Oh[Vh]).destroy) || void 0 === Bh || Bh.call(xh), Oh.splice(Vh, 1)) : bh.warn(`Instrumentation "${hh.name}" is not added`)
              }))
            }
          }
        }(bh, Bh, hh, xh, Vh, kh),
        vh = fh(bh, Bh, hh, xh, Vh, kh, Oh);
      return zk(vh),
        function(hh) {
          hh.transports.add(...hh.config.transports), hh.transports.addBeforeSendHooks(hh.config.beforeSend)
        }(vh),
        function(hh) {
          hh.instrumentations.add(...hh.config.instrumentations)
        }(vh), vh
    }

    function Ek(hh) {
      const bh = Jk(hh);
      if (bh) return Mk(bh)
    }
  },
  11005: function(hh, bh, Bh) {
    var xh;
    ! function(Vh, kh) {
      var Oh = "function",
        vh = "undefined",
        Zh = "object",
        Rh = "string",
        nh = "major",
        oh = "model",
        Wh = "name",
        Th = "type",
        Hh = "vendor",
        th = "version",
        fh = "architecture",
        Xh = "console",
        Kh = "mobile",
        mh = "tablet",
        wh = "smarttv",
        lh = "wearable",
        Ch = "embedded",
        ih = "Amazon",
        Yh = "Apple",
        Qh = "ASUS",
        Lh = "BlackBerry",
        ph = "Browser",
        dh = "Chrome",
        Ih = "Firefox",
        Jh = "Google",
        Sh = "Honor",
        ah = "Huawei",
        Nh = "LG",
        gh = "Microsoft",
        Fh = "Motorola",
        sh = "Nvidia",
        qh = "OnePlus",
        zh = "Opera",
        ch = "OPPO",
        Dh = "Samsung",
        jh = "Sharp",
        eh = "Sony",
        Gh = "Xiaomi",
        yh = "Zebra",
        Ph = "Facebook",
        rh = "Chromium OS",
        Uh = "Mac OS",
        Ah = " Browser",
        Mh = function(hh) {
          for (var bh = {}, Bh = 0; Bh < hh.length; Bh++) bh[hh[Bh].toUpperCase()] = hh[Bh];
          return bh
        },
        Eh = function(hh, bh) {
          return typeof hh === Rh && -1 !== uh(bh).indexOf(uh(hh))
        },
        uh = function(hh) {
          return hh.toLowerCase()
        },
        hb = function(hh, bh) {
          if (typeof hh === Rh) return hh = hh.replace(/^\s\s*/, ""), typeof bh === vh ? hh : hh.substring(0, 500)
        },
        bb = function(hh, bh) {
          for (var Bh, xh, Vh, vh, Rh, nh, oh = 0; oh < bh.length && !Rh;) {
            var Wh = bh[oh],
              Th = bh[oh + 1];
            for (Bh = xh = 0; Bh < Wh.length && !Rh && Wh[Bh];)
              if (Rh = Wh[Bh++].exec(hh))
                for (Vh = 0; Vh < Th.length; Vh++) nh = Rh[++xh], typeof(vh = Th[Vh]) === Zh && vh.length > 0 ? 2 === vh.length ? typeof vh[1] == Oh ? this[vh[0]] = vh[1].call(this, nh) : this[vh[0]] = vh[1] : 3 === vh.length ? typeof vh[1] !== Oh || vh[1].exec && vh[1].test ? this[vh[0]] = nh ? nh.replace(vh[1], vh[2]) : kh : this[vh[0]] = nh ? vh[1].call(this, nh, vh[2]) : kh : 4 === vh.length && (this[vh[0]] = nh ? vh[3].call(this, nh.replace(vh[1], vh[2])) : kh) : this[vh] = nh || kh;
            oh += 2
          }
        },
        Bb = function(hh, bh) {
          for (var Bh in bh)
            if (typeof bh[Bh] === Zh && bh[Bh].length > 0) {
              for (var xh = 0; xh < bh[Bh].length; xh++)
                if (Eh(bh[Bh][xh], hh)) return "?" === Bh ? kh : Bh
            } else if (Eh(bh[Bh], hh)) return "?" === Bh ? kh : Bh;
          return bh.hasOwnProperty("*") ? bh["*"] : hh
        },
        xb = {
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
        Vb = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [th, [Wh, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [th, [Wh, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Wh, th],
            [/opios[\/ ]+([\w\.]+)/i],
            [th, [Wh, zh + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [th, [Wh, zh + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [th, [Wh, zh]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [th, [Wh, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [th, [Wh, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Wh, th],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [th, [Wh, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [th, [Wh, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [th, [Wh, "UC" + ph]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [th, [Wh, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [th, [Wh, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [th, [Wh, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [th, [Wh, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [th, [Wh, "Smart Lenovo " + ph]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Wh, /(.+)/, "$1 Secure " + ph], th
            ],
            [/\bfocus\/([\w\.]+)/i],
            [th, [Wh, Ih + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [th, [Wh, zh + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [th, [Wh, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [th, [Wh, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [th, [Wh, zh + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [th, [Wh, "MIUI" + Ah]],
            [/fxios\/([\w\.-]+)/i],
            [th, [Wh, Ih]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [th, [Wh, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Wh, /(.+)/, "$1Browser"], th
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Wh, /(.+)/, "$1" + Ah], th
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [th, [Wh, Dh + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [th, [Wh, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Wh, "Sogou Mobile"], th
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Wh, th],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Wh],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [th, Wh],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Wh, Ph], th
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Wh, th],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [th, [Wh, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [th, [Wh, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [th, [Wh, dh + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Wh, dh + " WebView"], th
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [th, [Wh, "Android " + ph]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Wh, th],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [th, [Wh, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [th, Wh],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Wh, [th, Bb, {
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
            [Wh, th],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Wh, "Netscape"], th
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Wh, th],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [th, [Wh, Ih + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Wh, [th, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Wh, [th, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [fh, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [fh, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [fh, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [fh, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [fh, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [fh, /ower/, "", uh]
            ],
            [/ sun4\w[;\)]/i],
            [
              [fh, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [fh, uh]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [oh, [Hh, Dh],
              [Th, mh]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [oh, [Hh, Dh],
              [Th, Kh]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [oh, [Hh, Yh],
              [Th, Kh]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [oh, [Hh, Yh],
              [Th, mh]
            ],
            [/(macintosh);/i],
            [oh, [Hh, Yh]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [oh, [Hh, jh],
              [Th, Kh]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [oh, [Hh, Sh],
              [Th, mh]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [oh, [Hh, Sh],
              [Th, Kh]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [oh, [Hh, ah],
              [Th, mh]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [oh, [Hh, ah],
              [Th, Kh]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [oh, /_/g, " "],
              [Hh, Gh],
              [Th, mh]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [oh, /_/g, " "],
              [Hh, Gh],
              [Th, Kh]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [oh, [Hh, ch],
              [Th, Kh]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [oh, [Hh, Bb, {
                OnePlus: ["304", "403", "203"],
                "*": ch
              }],
              [Th, mh]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [oh, [Hh, "Vivo"],
              [Th, Kh]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [oh, [Hh, "Realme"],
              [Th, Kh]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [oh, [Hh, Fh],
              [Th, Kh]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [oh, [Hh, Fh],
              [Th, mh]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [oh, [Hh, Nh],
              [Th, mh]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [oh, [Hh, Nh],
              [Th, Kh]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [oh, [Hh, "Lenovo"],
              [Th, mh]
            ],
            [/(nokia) (t[12][01])/i],
            [Hh, oh, [Th, mh]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [oh, /_/g, " "],
              [Th, Kh],
              [Hh, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [oh, [Hh, Jh],
              [Th, mh]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [oh, [Hh, Jh],
              [Th, Kh]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [oh, [Hh, eh],
              [Th, Kh]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [oh, "Xperia Tablet"],
              [Hh, eh],
              [Th, mh]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [oh, [Hh, qh],
              [Th, Kh]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [oh, [Hh, ih],
              [Th, mh]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [oh, /(.+)/g, "Fire Phone $1"],
              [Hh, ih],
              [Th, Kh]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [oh, Hh, [Th, mh]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [oh, [Hh, Lh],
              [Th, Kh]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [oh, [Hh, Qh],
              [Th, mh]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [oh, [Hh, Qh],
              [Th, Kh]
            ],
            [/(nexus 9)/i],
            [oh, [Hh, "HTC"],
              [Th, mh]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Hh, [oh, /_/g, " "],
              [Th, Kh]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [oh, [Hh, "TCL"],
              [Th, mh]
            ],
            [/(itel) ((\w+))/i],
            [
              [Hh, uh], oh, [Th, Bb, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [oh, [Hh, "Acer"],
              [Th, mh]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [oh, [Hh, "Meizu"],
              [Th, Kh]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [oh, [Hh, "Ulefone"],
              [Th, Kh]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [oh, [Hh, "Energizer"],
              [Th, Kh]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [oh, [Hh, "Cat"],
              [Th, Kh]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [oh, [Hh, "Smartfren"],
              [Th, Kh]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [oh, [Hh, "Nothing"],
              [Th, Kh]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [oh, [Hh, "Archos"],
              [Th, mh]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [oh, [Hh, "Archos"],
              [Th, Kh]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Hh, oh, [Th, mh]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Hh, oh, [Th, Kh]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Hh, oh, [Th, mh]],
            [/(surface duo)/i],
            [oh, [Hh, gh],
              [Th, mh]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [oh, [Hh, "Fairphone"],
              [Th, Kh]
            ],
            [/(u304aa)/i],
            [oh, [Hh, "AT&T"],
              [Th, Kh]
            ],
            [/\bsie-(\w*)/i],
            [oh, [Hh, "Siemens"],
              [Th, Kh]
            ],
            [/\b(rct\w+) b/i],
            [oh, [Hh, "RCA"],
              [Th, mh]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [oh, [Hh, "Dell"],
              [Th, mh]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [oh, [Hh, "Verizon"],
              [Th, mh]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [oh, [Hh, "Barnes & Noble"],
              [Th, mh]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [oh, [Hh, "NuVision"],
              [Th, mh]
            ],
            [/\b(k88) b/i],
            [oh, [Hh, "ZTE"],
              [Th, mh]
            ],
            [/\b(nx\d{3}j) b/i],
            [oh, [Hh, "ZTE"],
              [Th, Kh]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [oh, [Hh, "Swiss"],
              [Th, Kh]
            ],
            [/\b(zur\d{3}) b/i],
            [oh, [Hh, "Swiss"],
              [Th, mh]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [oh, [Hh, "Zeki"],
              [Th, mh]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Hh, "Dragon Touch"], oh, [Th, mh]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [oh, [Hh, "Insignia"],
              [Th, mh]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [oh, [Hh, "NextBook"],
              [Th, mh]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Hh, "Voice"], oh, [Th, Kh]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Hh, "LvTel"], oh, [Th, Kh]
            ],
            [/\b(ph-1) /i],
            [oh, [Hh, "Essential"],
              [Th, Kh]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [oh, [Hh, "Envizen"],
              [Th, mh]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [oh, [Hh, "MachSpeed"],
              [Th, mh]
            ],
            [/\btu_(1491) b/i],
            [oh, [Hh, "Rotor"],
              [Th, mh]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [oh, [Hh, sh],
              [Th, mh]
            ],
            [/(sprint) (\w+)/i],
            [Hh, oh, [Th, Kh]],
            [/(kin\.[onetw]{3})/i],
            [
              [oh, /\./g, " "],
              [Hh, gh],
              [Th, Kh]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [oh, [Hh, yh],
              [Th, mh]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [oh, [Hh, yh],
              [Th, Kh]
            ],
            [/smart-tv.+(samsung)/i],
            [Hh, [Th, wh]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [oh, /^/, "SmartTV"],
              [Hh, Dh],
              [Th, wh]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Hh, Nh],
              [Th, wh]
            ],
            [/(apple) ?tv/i],
            [Hh, [oh, Yh + " TV"],
              [Th, wh]
            ],
            [/crkey/i],
            [
              [oh, dh + "cast"],
              [Hh, Jh],
              [Th, wh]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [oh, [Hh, ih],
              [Th, wh]
            ],
            [/(shield \w+ tv)/i],
            [oh, [Hh, sh],
              [Th, wh]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [oh, [Hh, jh],
              [Th, wh]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [oh, [Hh, eh],
              [Th, wh]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [oh, [Hh, Gh],
              [Th, wh]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Hh, oh, [Th, wh]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Hh, hb],
              [oh, hb],
              [Th, wh]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [oh, [Th, wh]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Th, wh]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Hh, oh, [Th, Xh]],
            [/droid.+; (shield)( bui|\))/i],
            [oh, [Hh, sh],
              [Th, Xh]
            ],
            [/(playstation \w+)/i],
            [oh, [Hh, eh],
              [Th, Xh]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [oh, [Hh, gh],
              [Th, Xh]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [oh, [Hh, Dh],
              [Th, lh]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Hh, oh, [Th, lh]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [oh, [Hh, ch],
              [Th, lh]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [oh, [Hh, Yh],
              [Th, lh]
            ],
            [/(opwwe\d{3})/i],
            [oh, [Hh, qh],
              [Th, lh]
            ],
            [/(moto 360)/i],
            [oh, [Hh, Fh],
              [Th, lh]
            ],
            [/(smartwatch 3)/i],
            [oh, [Hh, eh],
              [Th, lh]
            ],
            [/(g watch r)/i],
            [oh, [Hh, Nh],
              [Th, lh]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [oh, [Hh, yh],
              [Th, lh]
            ],
            [/droid.+; (glass) \d/i],
            [oh, [Hh, Jh],
              [Th, lh]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Hh, oh, [Th, lh]],
            [/; (quest( \d| pro)?)/i],
            [oh, [Hh, Ph],
              [Th, lh]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Hh, [Th, Ch]],
            [/(aeobc)\b/i],
            [oh, [Hh, ih],
              [Th, Ch]
            ],
            [/(homepod).+mac os/i],
            [oh, [Hh, Yh],
              [Th, Ch]
            ],
            [/windows iot/i],
            [
              [Th, Ch]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [oh, [Th, Kh]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [oh, [Th, mh]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Th, mh]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Th, Kh]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [oh, [Hh, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [th, [Wh, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Wh, th],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [th, [Wh, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Wh, th],
            [/ladybird\//i],
            [
              [Wh, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [th, Wh]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Wh, th],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Wh, [th, Bb, xb]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [th, Bb, xb],
              [Wh, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [th, /_/g, "."],
              [Wh, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Wh, Uh],
              [th, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [th, Wh],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Wh, /(.+)/, "$1 Touch"], th
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Wh, th],
            [/\(bb(10);/i],
            [th, [Wh, Lh]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [th, [Wh, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [th, [Wh, Ih + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [th, [Wh, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [th, [Wh, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [th, [Wh, dh + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Wh, rh], th
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Wh, th],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Wh, "Solaris"], th
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Wh, th]
          ]
        },
        kb = function(hh, bh) {
          if (typeof hh === Zh && (bh = hh, hh = kh), !(this instanceof kb)) return new kb(hh, bh).getResult();
          var Bh = typeof Vh !== vh && Vh.navigator ? Vh.navigator : kh,
            xh = hh || (Bh && Bh.userAgent ? Bh.userAgent : ""),
            Xh = Bh && Bh.userAgentData ? Bh.userAgentData : kh,
            wh = bh ? function(hh, bh) {
              var Bh = {};
              for (var xh in hh) bh[xh] && bh[xh].length % 2 === 0 ? Bh[xh] = bh[xh].concat(hh[xh]) : Bh[xh] = hh[xh];
              return Bh
            }(Vb, bh) : Vb,
            lh = Bh && Bh.userAgent == xh;
          return this.getBrowser = function() {
            var hh, bh = {};
            return bh[Wh] = kh, bh[th] = kh, bb.call(bh, xh, wh.browser), bh[nh] = typeof(hh = bh[th]) === Rh ? hh.replace(/[^\d\.]/g, "").split(".")[0] : kh, lh && Bh && Bh.brave && typeof Bh.brave.isBrave == Oh && (bh[Wh] = "Brave"), bh
          }, this.getCPU = function() {
            var hh = {};
            return hh[fh] = kh, bb.call(hh, xh, wh.cpu), hh
          }, this.getDevice = function() {
            var hh = {};
            return hh[Hh] = kh, hh[oh] = kh, hh[Th] = kh, bb.call(hh, xh, wh.device), lh && !hh[Th] && Xh && Xh.mobile && (hh[Th] = Kh), lh && "Macintosh" == hh[oh] && Bh && typeof Bh.standalone !== vh && Bh.maxTouchPoints && Bh.maxTouchPoints > 2 && (hh[oh] = "iPad", hh[Th] = mh), hh
          }, this.NK = function() {
            var hh = {};
            return hh[Wh] = kh, hh[th] = kh, bb.call(hh, xh, wh.engine), hh
          }, this.getOS = function() {
            var hh = {};
            return hh[Wh] = kh, hh[th] = kh, bb.call(hh, xh, wh.os), lh && !hh[Wh] && Xh && Xh.platform && "Unknown" != Xh.platform && (hh[Wh] = Xh.platform.replace(/chrome os/i, rh).replace(/macos/i, Uh)), hh
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.NK(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return xh
          }, this.setUA = function(hh) {
            return xh = typeof hh === Rh && hh.length > 500 ? hb(hh, 500) : hh, this
          }, this.setUA(xh), this
        };
      kb.VERSION = "1.0.41", kb.BROWSER = Mh([Wh, th, nh]), kb.CPU = Mh([fh]), kb.DEVICE = Mh([oh, Hh, Th, Xh, Kh, wh, mh, lh, Ch]), kb.ENGINE = kb.OS = Mh([Wh, th]), typeof bh !== vh ? (hh.exports && (bh = hh.exports = kb), bh.UAParser = kb) : Bh.amdO ? (xh = function() {
        return kb
      }.call(bh, Bh, bh, hh)) === kh || (hh.exports = xh) : typeof Vh !== vh && (Vh.UAParser = kb);
      var Ob = typeof Vh !== vh && (Vh.jQuery || Vh.Zepto);
      if (Ob && !Ob.ua) {
        var vb = new kb;
        Ob.ua = vb.getResult(), Ob.ua.get = function() {
          return vb.getUA()
        }, Ob.ua.set = function(hh) {
          vb.setUA(hh);
          var bh = vb.getResult();
          for (var Bh in bh) Ob.ua[Bh] = bh[Bh]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);