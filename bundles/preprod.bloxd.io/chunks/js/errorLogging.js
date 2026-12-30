export const id = 41;
export const ids = [41];
export const modules = {
  11177: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BaseExtension: () => xQ,
      BaseInstrumentation: () => QQ,
      BaseTransport: () => RX,
      CSPInstrumentation: () => oX,
      ConsoleInstrumentation: () => fQ,
      ConsoleTransport: () => aO,
      EVENT_CLICK: () => tx,
      EVENT_NAVIGATION: () => Jx,
      EVENT_ROUTE_CHANGE: () => Tx,
      EVENT_SESSION_EXTEND: () => ox,
      EVENT_SESSION_RESUME: () => kx,
      EVENT_SESSION_START: () => Zx,
      EVENT_VIEW_CHANGED: () => Ax,
      ErrorsInstrumentation: () => UQ,
      FetchTransport: () => JO,
      InternalLoggerLevel: () => Wx,
      LogLevel: () => tQ,
      MAX_SESSION_PERSISTENCE_TIME: () => Ym,
      NavigationInstrumentation: () => pX,
      Observable: () => PQ,
      PerformanceInstrumentation: () => qa,
      PersistentSessionsManager: () => Ix,
      SESSION_EXPIRATION_TIME: () => Om,
      SESSION_INACTIVITY_TIME: () => nm,
      STORAGE_KEY: () => Xm,
      SessionInstrumentation: () => XQ,
      TransportItemType: () => HX,
      UserActionInstrumentation: () => kX,
      UserActionState: () => bX,
      VERSION: () => aQ,
      ViewInstrumentation: () => wQ,
      VolatileSessionsManager: () => Ex,
      WebVitalsInstrumentation: () => ha,
      allLogLevels: () => AQ,
      browserMeta: () => qX,
      buildStackFrame: () => OQ,
      captureMetas: () => wO,
      createInternalLogger: () => SO,
      createPromiseBuffer: () => eO,
      createSession: () => LX,
      deepEqual: () => Px,
      defaultEventDomain: () => am,
      defaultExceptionType: () => SQ,
      defaultGlobalObjectKey: () => TO,
      defaultInternalLoggerLevel: () => qx,
      defaultLogLevel: () => JQ,
      faro: () => Vm,
      genShortID: () => ux,
      getCurrentTimestamp: () => bx,
      getDataFromSafariExtensions: () => eQ,
      getIgnoreUrls: () => zm,
      getInternalFaroFromGlobalObject: () => em,
      getStackFramesFromError: () => bQ,
      getTransportBody: () => QO,
      getUrlFromResource: () => Cm,
      getWebInstrumentations: () => lX,
      globalObject: () => Km,
      initializeFaro: () => RO,
      internalGlobalObjectKey: () => ym,
      isArray: () => sm,
      isBoolean: () => Sm,
      isDomError: () => Bm,
      isDomException: () => pm,
      isElement: () => Mm,
      isElementDefined: () => lm,
      isEmpty: () => qm,
      isError: () => Im,
      isErrorDefined: () => wm,
      isErrorEvent: () => Em,
      isEvent: () => Nm,
      isEventDefined: () => Um,
      isFunction: () => dm,
      isInstanceOf: () => tm,
      isInt: () => om,
      isInternalFaroOnGlobalObject: () => bm,
      isMap: () => Wm,
      isMapDefined: () => im,
      isNull: () => Am,
      isNumber: () => km,
      isObject: () => rm,
      isPrimitive: () => hm,
      isRegExp: () => Gm,
      isString: () => Zm,
      isSymbol: () => Tm,
      isSyntheticEvent: () => jm,
      isThenable: () => fm,
      isToString: () => Pm,
      isTypeof: () => um,
      isUndefined: () => Jm,
      makeCoreConfig: () => sO,
      noop: () => ix,
      osMeta: () => zX,
      parseStacktrace: () => VQ,
      sdkMeta: () => CX,
      setInternalFaroOnGlobalObject: () => Fm,
      transportItemTypeToBodyKey: () => mO,
      unknownString: () => NQ,
      userActionDataAttribute: () => za,
      userActionTimeoutDataAttribute: () => La
    });
    const am = "browser",
      Xm = "com.grafana.faro.session",
      Om = 144e5,
      nm = 9e5,
      gm = 1e3,
      Ym = nm,
      cm = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Ym
      };
    const Km = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Qm.g ? Qm.g : "undefined" !== typeof self ? self : void 0;
    const ym = "_faroInternal";

    function em() {
      return Km[ym]
    }

    function Fm(mm) {
      mm.config.isolate ? mm.internalLogger.debug("Skipping registering internal Faro instance on global object") : (mm.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Km, ym, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: mm
      }))
    }

    function bm() {
      return ym in Km
    }
    let Vm = {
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

    function Dm(mm, xm, Qm, am, Xm, Om, nm) {
      return xm.debug("Initializing Faro"), Vm = {
          api: Om,
          config: Qm,
          instrumentations: nm,
          internalLogger: xm,
          metas: am,
          pause: Xm.pause,
          transports: Xm,
          unpatchedConsole: mm,
          unpause: Xm.unpause
        }, Fm(Vm),
        function(mm) {
          if (mm.config.preventGlobalExposure) mm.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (mm.internalLogger.debug(`Registering public faro reference in the global scope using "${mm.config.globalObjectKey}" key`), mm.config.globalObjectKey in Km) return void mm.internalLogger.warn(`Skipping global registration due to key "${mm.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Km, mm.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: mm
            })
          }
        }(Vm), Vm
    }

    function um(mm, xm) {
      return typeof mm === xm
    }

    function Pm(mm, xm) {
      return Object.prototype.toString.call(mm) === `[object ${xm}]`
    }

    function tm(mm, xm) {
      try {
        return mm instanceof xm
      } catch (Qm) {
        return !1
      }
    }
    const Jm = mm => um(mm, "undefined"),
      Am = mm => um(mm, "null"),
      Zm = mm => um(mm, "string"),
      km = mm => um(mm, "number") && !isNaN(mm) || um(mm, "bigint"),
      om = mm => km(mm) && Number.isInteger(mm),
      Sm = mm => um(mm, "boolean"),
      Tm = mm => um(mm, "symbol"),
      rm = mm => !Am(mm) && um(mm, "object"),
      dm = mm => um(mm, "function"),
      sm = mm => Pm(mm, "Array"),
      Gm = mm => Pm(mm, "RegExp"),
      fm = mm => dm(null === mm || void 0 === mm ? void 0 : mm.then),
      hm = mm => !rm(mm) && !dm(mm),
      Um = "undefined" !== typeof Event,
      Nm = mm => Um && tm(mm, Event),
      wm = "undefined" !== typeof Error,
      Im = mm => wm && tm(mm, Error),
      Em = mm => Pm(mm, "ErrorEvent"),
      Bm = mm => Pm(mm, "DOMError"),
      pm = mm => Pm(mm, "DOMException"),
      lm = "undefined" !== typeof Element,
      Mm = mm => lm && tm(mm, Element),
      im = "undefined" !== typeof Map,
      Wm = mm => im && tm(mm, Map),
      jm = mm => rm(mm) && "nativeEvent" in mm && "preventDefault" in mm && "stopPropagation" in mm;

    function qm(mm) {
      return null == mm || (sm(mm) || Zm(mm) ? 0 === mm.length : !!rm(mm) && 0 === Object.keys(mm).length)
    }

    function zm() {
      return Vm.transports.transports.flatMap((mm => mm.getIgnoreUrls()))
    }

    function Lm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return zm().some((xm => mm && null != mm.match(xm)))
    }

    function Cm(mm) {
      return Zm(mm) ? mm : mm instanceof URL ? mm.href : !qm(mm) && dm(null === mm || void 0 === mm ? void 0 : mm.toString) ? mm.toString() : void 0
    }
    const Rm = "sessionStorage",
      Hm = "localStorage";

    function mx(mm) {
      try {
        let xm;
        xm = window[mm];
        const Qm = "__faro_storage_test__";
        return xm.setItem(Qm, Qm), xm.removeItem(Qm), !0
      } catch (Qm) {
        var xm;
        return null === (xm = Vm.internalLogger) || void 0 === xm || xm.info(`Web storage of type ${mm} is not available. Reason: ${Qm}`), !1
      }
    }

    function xx(mm, xm) {
      return nx(xm) ? window[xm].getItem(mm) : null
    }

    function Qx(mm, xm, Qm) {
      if (nx(Qm)) try {
        window[Qm].setItem(mm, xm)
      } catch (am) {}
    }

    function ax(mm, xm) {
      nx(xm) && window[xm].removeItem(mm)
    }
    const Xx = mx(Hm),
      Ox = mx(Rm);

    function nx(mm) {
      return mm === Hm ? Xx : mm === Rm && Ox
    }

    function gx(mm) {
      return gx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, gx(mm)
    }

    function Yx(mm) {
      var xm = function(mm, xm) {
        if ("object" != gx(mm) || !mm) return mm;
        var Qm = mm[Symbol.toPrimitive];
        if (void 0 !== Qm) {
          var am = Qm.call(mm, xm || "default");
          if ("object" != gx(am)) return am;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === xm ? String : Number)(mm)
      }(mm, "string");
      return "symbol" == gx(xm) ? xm : xm + ""
    }

    function vx(mm, xm, Qm) {
      return (xm = Yx(xm)) in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }

    function cx(mm, xm) {
      var Qm = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var am = Object.getOwnPropertySymbols(mm);
        xm && (am = am.filter((function(xm) {
          return Object.getOwnPropertyDescriptor(mm, xm).enumerable
        }))), Qm.push.apply(Qm, am)
      }
      return Qm
    }

    function Kx(mm) {
      for (var xm = 1; xm < arguments.length; xm++) {
        var Qm = null != arguments[xm] ? arguments[xm] : {};
        xm % 2 ? cx(Object(Qm), !0).forEach((function(xm) {
          vx(mm, xm, Qm[xm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : cx(Object(Qm)).forEach((function(xm) {
          Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
        }))
      }
      return mm
    }

    function yx() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vm;
      var xm, Qm, am;
      const Xm = mm.config.sessionTracking,
        Om = null !== (xm = null !== (Qm = null === Xm || void 0 === Xm || null === (am = Xm.sampler) || void 0 === am ? void 0 : am.call(Xm, {
          metas: mm.metas.value
        })) && void 0 !== Qm ? Qm : null === Xm || void 0 === Xm ? void 0 : Xm.samplingRate) && void 0 !== xm ? xm : 1,
        nm = "number" === typeof Om ? function(mm) {
          return Math.min(1, Math.max(0, mm))
        }(Om) : 0;
      if (!(nm > 0)) return !1;
      if (1 === nm) return !0;
      try {
        const mm = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === mm || void 0 === mm ? void 0 : mm.getRandomValues)) {
          const xm = new Uint32Array(1);
          return mm.getRandomValues(xm), xm[0] / Math.pow(2, 32) < nm
        }
      } catch (gm) {}
      return Math.random() < nm
    }

    function ex() {
      return Date.now()
    }

    function Fx() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function bx() {
      return (new Date).toISOString()
    }

    function Vx(mm) {
      return new Date(mm).toISOString()
    }
    const Dx = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function ux() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const xm = new Uint32Array(mm),
        Qm = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Qm || void 0 === Qm ? void 0 : Qm.getRandomValues) Qm.getRandomValues(xm);
      else
        for (let Xm = 0; Xm < mm; Xm++) xm[Xm] = Math.floor(4294967296 * Math.random());
      let am = "";
      for (let Xm = 0; Xm < mm; Xm++) am += Dx[xm[Xm] % 59];
      return am
    }

    function Px(mm, xm) {
      if (mm === xm) return !0;
      if (um(mm, "number") && isNaN(mm)) return um(xm, "number") && isNaN(xm);
      const Qm = sm(mm),
        am = sm(xm);
      if (Qm !== am) return !1;
      if (Qm && am) {
        const Qm = mm.length;
        if (Qm !== xm.length) return !1;
        for (let am = Qm; 0 !== am--;)
          if (!Px(mm[am], xm[am])) return !1;
        return !0
      }
      const Xm = rm(mm),
        Om = rm(xm);
      if (Xm !== Om) return !1;
      if (mm && xm && Xm && Om) {
        const Qm = Object.keys(mm),
          am = Object.keys(xm);
        if (Qm.length !== am.length) return !1;
        for (let mm of Qm)
          if (!am.includes(mm)) return !1;
        for (let Xm of Qm)
          if (!Px(mm[Xm], xm[Xm])) return !1;
        return !0
      }
      return !1
    }
    const tx = "click",
      Jx = "navigation",
      Ax = "view_changed",
      Zx = "session_start",
      kx = "session_resume",
      ox = "session_extend",
      Sx = "service_name_override",
      Tx = "route_change";

    function rx() {
      let {
        sessionId: mm,
        started: xm,
        lastActivity: Qm,
        isSampled: am = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vm;
      var Om;
      const nm = ex(),
        gm = null === (Om = Xm.config) || void 0 === Om || null === (Om = Om.sessionTracking) || void 0 === Om ? void 0 : Om.generateSessionId;
      return null == mm && (mm = "function" === typeof gm ? gm() : ux()), {
        sessionId: mm,
        lastActivity: null !== Qm && void 0 !== Qm ? Qm : nm,
        started: null !== xm && void 0 !== xm ? xm : nm,
        isSampled: am
      }
    }

    function dx(mm) {
      if (null == mm) return !1;
      const xm = ex();
      return xm - mm.started < 144e5 && xm - mm.lastActivity < nm
    }

    function sx(mm) {
      let {
        fetchUserSession: xm,
        storeUserSession: Qm,
        adoptSession: am,
        updateInterval: Xm = 0
      } = mm, gm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vm, Ym = 0;
      return function() {
        let {
          forceSessionExtend: mm = !1,
          refreshActivity: cm = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Km, ym;
        if (!xm || !Qm) return;
        const em = ex();
        if (!mm && em < Ym && Ym - em <= Xm) return;
        const Fm = gm.config.sessionTracking,
          bm = null === Fm || void 0 === Fm ? void 0 : Fm.persistent;
        if (bm && !Xx || !bm && !Ox) return;
        const Vm = xm();
        if (Ym = Math.min(em + Xm, (null !== (Km = null === Vm || void 0 === Vm ? void 0 : Vm.started) && void 0 !== Km ? Km : em) + Om, (null !== (ym = null === Vm || void 0 === Vm ? void 0 : Vm.lastActivity) && void 0 !== ym ? ym : em) + nm), !1 === mm && dx(Vm)) {
          var Dm;
          cm && Qm(Kx(Kx({}, Vm), {}, {
            lastActivity: em
          }));
          const mm = null === (Dm = gm.metas.value.session) || void 0 === Dm ? void 0 : Dm.id;
          null != am && null != Vm.sessionMeta && Vm.sessionId !== mm && am(Vm.sessionMeta)
        } else {
          var um, Pm, tm;
          let mm = fx(rx({
            isSampled: yx(gm)
          }, gm), Vm, gm);
          Ym = em + Xm, Qm(mm), null === (um = gm.api) || void 0 === um || um.setSession(mm.sessionMeta), null === Fm || void 0 === Fm || null === (Pm = Fm.onSessionChange) || void 0 === Pm || Pm.call(Fm, null !== (tm = null === Vm || void 0 === Vm ? void 0 : Vm.sessionMeta) && void 0 !== tm ? tm : null, mm.sessionMeta)
        }
      }
    }

    function Gx(mm) {
      let xm, {
          fetchUserSession: Qm,
          storeUserSession: am,
          updateInterval: Xm = 0
        } = mm,
        Om = 0;
      return mm => {
        const nm = ex();
        if (mm === xm && nm < Om && Om - nm <= Xm) return;
        xm = mm, Om = nm + Xm;
        const gm = Qm();
        (null === gm || void 0 === gm ? void 0 : gm.sessionId) === mm && dx(gm) && am(Kx(Kx({}, gm), {}, {
          lastActivity: nm
        }))
      }
    }

    function fx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vm;
      var am, Xm, Om, nm, gm, Ym;
      const cm = Kx(Kx({}, mm), {}, {
          sessionMeta: {
            id: mm.sessionId,
            attributes: Ux(Kx(Kx(Kx({}, null === (am = Qm.config.sessionTracking) || void 0 === am || null === (am = am.session) || void 0 === am ? void 0 : am.attributes), null !== (Xm = null === (Om = Qm.metas.value.session) || void 0 === Om ? void 0 : Om.attributes) && void 0 !== Xm ? Xm : {}), {}, {
              isSampled: mm.isSampled.toString()
            }))
          }
        }),
        Km = null !== (nm = null === (gm = Qm.metas.value.session) || void 0 === gm ? void 0 : gm.overrides) && void 0 !== nm ? nm : null === xm || void 0 === xm || null === (Ym = xm.sessionMeta) || void 0 === Ym ? void 0 : Ym.overrides;
      qm(Km) || (cm.sessionMeta.overrides = Km);
      const ym = null === xm || void 0 === xm ? void 0 : xm.sessionId;
      return null != ym && (cm.sessionMeta.attributes.previousSession = ym), cm
    }

    function hx(mm) {
      let {
        fetchUserSession: xm,
        storeUserSession: Qm
      } = mm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vm, Xm = !1;
      return function(mm) {
        if (Xm) return;
        const Om = mm.session,
          nm = xm();
        let gm = null === Om || void 0 === Om ? void 0 : Om.id;
        const Ym = null === Om || void 0 === Om ? void 0 : Om.attributes,
          cm = null === Om || void 0 === Om ? void 0 : Om.overrides,
          Km = null === nm || void 0 === nm ? void 0 : nm.sessionMeta,
          ym = null === Km || void 0 === Km ? void 0 : Km.overrides,
          em = !!cm && !Px(cm, ym),
          Fm = !!Ym && !Px(Ym, null === Km || void 0 === Km ? void 0 : Km.attributes);
        if (Om && gm !== (null === nm || void 0 === nm ? void 0 : nm.sessionId) || Fm || em) {
          var bm, Vm;
          const mm = null != nm && gm === nm.sessionId,
            xm = fx(mm ? nm : rx({
              sessionId: gm,
              isSampled: yx(am)
            }, am), nm, am),
            Om = null === nm || void 0 === nm || null === (bm = nm.sessionMeta) || void 0 === bm || null === (bm = bm.attributes) || void 0 === bm ? void 0 : bm.previousSession;
          mm && null != Om && Om !== xm.sessionId && (xm.sessionMeta.attributes.previousSession = Om), (null === (Vm = xm.sessionMeta.attributes) || void 0 === Vm ? void 0 : Vm.previousSession) === xm.sessionId && delete xm.sessionMeta.attributes.previousSession, Qm(xm),
            function(mm, xm) {
              let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Xm, Om, nm;
              if (!xm) return;
              const gm = Qm.serviceName,
                Ym = null !== (Xm = null !== (Om = am.serviceName) && void 0 !== Om ? Om : null === (nm = mm.metas.value.app) || void 0 === nm ? void 0 : nm.name) && void 0 !== Xm ? Xm : "";
              gm && gm !== Ym && mm.api.pushEvent(Sx, {
                serviceName: gm,
                previousServiceName: Ym
              })
            }(am, em, cm, ym), Xm = !0;
          try {
            am.api.setSession(xm.sessionMeta)
          } finally {
            Xm = !1
          }
        }
      }
    }

    function Ux(mm) {
      const xm = {};
      for (const Qm of Object.keys(mm)) {
        const am = mm[Qm];
        void 0 !== am && (xm[Qm] = am)
      }
      return xm
    }

    function Nx() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== mm && void 0 !== mm ? mm : {}, function() {
        const mm = new WeakSet;
        return function(xm, Qm) {
          if (rm(Qm) && null !== Qm) {
            if (mm.has(Qm)) return null;
            mm.add(Qm)
          }
          return Qm
        }
      }())
    }

    function wx() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const xm = {};
      for (const [Qm, am] of Object.entries(mm)) xm[Qm] = rm(am) && null !== am ? Nx(am) : String(am);
      return xm
    }
    var Ix = class mm {
      constructor() {
        var xm = this;
        let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vm;
        this.context = Qm, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = mm => {
          this.adopting = !0;
          try {
            var xm;
            null === (xm = this.context.api) || void 0 === xm || xm.setSession(mm)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: mm = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return xm.updateUserSession({
            refreshActivity: mm
          })
        }, this.recordActivity = Gx({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          updateInterval: gm
        }), this.updateUserSession = sx({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: gm
        }, Qm), this.init()
      }
      static removeUserSession() {
        ax(Xm, mm.storageTypeLocal)
      }
      static storeUserSession(xm) {
        Qx(Xm, Nx(xm), mm.storageTypeLocal)
      }
      static fetchUserSession() {
        const xm = xx(Xm, mm.storageTypeLocal);
        return xm ? JSON.parse(xm) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var mm;
            this.updateSession({
              refreshActivity: !1
            });
            const xm = null === (mm = this.context.api) || void 0 === mm || null === (mm = mm.getSession()) || void 0 === mm ? void 0 : mm.id;
            xm && this.recordActivity(xm)
          }
        })), this.context.metas.addListener(hx({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession
        }, this.context))
      }
    };
    Ix.storageTypeLocal = Hm;
    var Ex = class mm {
      constructor() {
        var xm = this;
        let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vm;
        this.context = Qm, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: mm = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return xm.updateUserSession({
            refreshActivity: mm
          })
        }, this.recordActivity = Gx({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          updateInterval: gm
        }), this.updateUserSession = sx({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          updateInterval: gm
        }, Qm), this.init()
      }
      static removeUserSession() {
        ax(Xm, mm.storageTypeSession)
      }
      static storeUserSession(xm) {
        Qx(Xm, Nx(xm), mm.storageTypeSession)
      }
      static fetchUserSession() {
        const xm = xx(Xm, mm.storageTypeSession);
        return xm ? JSON.parse(xm) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var mm;
            this.updateSession({
              refreshActivity: !1
            });
            const xm = null === (mm = this.context.api) || void 0 === mm || null === (mm = mm.getSession()) || void 0 === mm ? void 0 : mm.id;
            xm && this.recordActivity(xm)
          }
        })), this.context.metas.addListener(hx({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession
        }, this.context))
      }
    };
    Ex.storageTypeSession = Rm;
    const Bx = new WeakMap;

    function px(mm) {
      let xm = Bx.get(mm);
      if (!xm) {
        let Qm = [],
          am = [];
        xm = {
          addSessionUpdateListener: mm => {
            Qm.push(mm)
          },
          removeSessionUpdateListener: mm => {
            Qm = Qm.filter((xm => xm !== mm))
          },
          notifySessionUpdate: mm => {
            Qm.forEach((xm => xm(mm)))
          },
          shouldCapture: () => am.every((mm => mm())),
          addCaptureFilter: mm => {
            am.push(mm)
          },
          removeCaptureFilter: mm => {
            am = am.filter((xm => xm !== mm))
          }
        }, Bx.set(mm, xm)
      }
      return xm
    }
    var lx = class {
      constructor(mm, xm, Qm) {
        this.metas = mm, this.transports = xm, this.onActivate = Qm, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = mm => {
          var xm, Qm, am;
          const Xm = this.pending;
          var Om, nm;
          if ("overrides" === mm.type) return void(this.pending = {
            reset: null !== (Om = null === Xm || void 0 === Xm ? void 0 : Xm.reset) && void 0 !== Om && Om,
            inheritOverrides: null === (nm = null === Xm || void 0 === Xm ? void 0 : Xm.inheritOverrides) || void 0 === nm || nm,
            session: Kx(Kx({}, null === Xm || void 0 === Xm ? void 0 : Xm.session), {}, {
              overrides: Kx(Kx({}, null === Xm || void 0 === Xm ? void 0 : Xm.session.overrides), mm.overrides)
            })
          });
          const gm = mm.session,
            Ym = qm(gm) || null != gm && "id" in gm && !gm.id,
            cm = null !== (xm = null === gm || void 0 === gm ? void 0 : gm.overrides) && void 0 !== xm ? xm : null === Xm || void 0 === Xm ? void 0 : Xm.session.overrides;
          this.pending = {
            reset: Ym || !(null === gm || void 0 === gm ? void 0 : gm.id) && null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.reset) && void 0 !== Qm && Qm,
            inheritOverrides: !(!mm.overrides && void 0 !== (null === gm || void 0 === gm ? void 0 : gm.overrides)) && (null === (am = null === Xm || void 0 === Xm ? void 0 : Xm.inheritOverrides) || void 0 === am || am),
            session: {
              id: null === gm || void 0 === gm ? void 0 : gm.id,
              attributes: (null === gm || void 0 === gm ? void 0 : gm.attributes) && Kx({}, gm.attributes),
              overrides: mm.overrides ? Kx(Kx({}, null === Xm || void 0 === Xm ? void 0 : Xm.session.overrides), mm.overrides) : cm && Kx({}, cm)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var mm, xm;
        this.waiting = !0, px(this.metas).addSessionUpdateListener(this.recordUpdate), px(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (mm = (xm = this.metas).addCaptureListener) || void 0 === mm || mm.call(xm, this.activate), this.activate()
      }
      destroy() {
        var mm, xm;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), px(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (mm = (xm = this.metas).removeCaptureListener) || void 0 === mm || mm.call(xm, this.activate), px(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Mx(mm) {
      return (null === mm || void 0 === mm ? void 0 : mm.persistent) ? Ix : Ex
    }

    function ix() {}
    let Wx = function(mm) {
      return mm[mm.OFF = 0] = "OFF", mm[mm.ERROR = 1] = "ERROR", mm[mm.WARN = 2] = "WARN", mm[mm.INFO = 3] = "INFO", mm[mm.VERBOSE = 4] = "VERBOSE", mm
    }({});
    const jx = {
        debug: ix,
        error: ix,
        info: ix,
        prefix: "Faro",
        warn: ix
      },
      qx = 1;

    function zx(mm) {
      return zx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, zx(mm)
    }

    function Lx(mm) {
      var xm = function(mm, xm) {
        if ("object" != zx(mm) || !mm) return mm;
        var Qm = mm[Symbol.toPrimitive];
        if (void 0 !== Qm) {
          var am = Qm.call(mm, xm || "default");
          if ("object" != zx(am)) return am;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === xm ? String : Number)(mm)
      }(mm, "string");
      return "symbol" == zx(xm) ? xm : xm + ""
    }

    function Cx(mm, xm, Qm) {
      return (xm = Lx(xm)) in mm ? Object.defineProperty(mm, xm, {
        value: Qm,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[xm] = Qm, mm
    }

    function Rx(mm, xm) {
      var Qm = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var am = Object.getOwnPropertySymbols(mm);
        xm && (am = am.filter((function(xm) {
          return Object.getOwnPropertyDescriptor(mm, xm).enumerable
        }))), Qm.push.apply(Qm, am)
      }
      return Qm
    }

    function Hx(mm) {
      for (var xm = 1; xm < arguments.length; xm++) {
        var Qm = null != arguments[xm] ? arguments[xm] : {};
        xm % 2 ? Rx(Object(Qm), !0).forEach((function(xm) {
          Cx(mm, xm, Qm[xm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : Rx(Object(Qm)).forEach((function(xm) {
          Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
        }))
      }
      return mm
    }
    const mQ = Hx({}, console);
    var xQ = class {
        constructor() {
          this.unpatchedConsole = mQ, this.internalLogger = jx, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          this.internalLogger.debug(`${this.name}\n`, ...xm)
        }
        logInfo() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          this.internalLogger.info(`${this.name}\n`, ...xm)
        }
        logWarn() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          this.internalLogger.warn(`${this.name}\n`, ...xm)
        }
        logError() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          this.internalLogger.error(`${this.name}\n`, ...xm)
        }
      },
      QQ = class extends xQ {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const aQ = "2.12.1";
    var XQ = class extends QQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = aQ, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(mm) {
        var xm;
        const Qm = mm.session;
        if (Qm && Qm.id !== (null === (xm = this.notifiedSession) || void 0 === xm ? void 0 : xm.id)) {
          var am;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Qm);
          if (this.notifiedSession && this.notifiedSession.id === (null === (am = Qm.attributes) || void 0 === am ? void 0 : am.previousSession)) return this.api.pushEvent(ox, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Qm);
          this.notifiedSession = Qm, this.api.pushEvent(Zx, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(mm, xm, Qm) {
        const am = null === Qm || void 0 === Qm ? void 0 : Qm.session;
        let Xm, Om, nm = mm.fetchUserSession();
        if (xm.persistent && xm.maxSessionPersistenceTime && nm) {
          const mm = ex();
          nm.lastActivity < mm - xm.maxSessionPersistenceTime && (Ix.removeUserSession(), nm = null)
        }
        const gm = dx(nm);
        if ((null === Qm || void 0 === Qm ? void 0 : Qm.reset) || !gm || (null === am || void 0 === am ? void 0 : am.id) && am.id !== (null === nm || void 0 === nm ? void 0 : nm.sessionId)) {
          var Ym, cm, Km, ym, em, Fm;
          Om = rx({
            sessionId: (null === Qm || void 0 === Qm ? void 0 : Qm.reset) ? void 0 : null !== (Ym = null === am || void 0 === am ? void 0 : am.id) && void 0 !== Ym ? Ym : null === (cm = xm.session) || void 0 === cm ? void 0 : cm.id,
            isSampled: yx(this)
          }, this);
          const mm = Om.sessionId,
            bm = Qm && gm ? null === nm || void 0 === nm || null === (Km = nm.sessionMeta) || void 0 === Km ? void 0 : Km.overrides : void 0,
            Vm = bm ? Kx(Kx({}, null === (ym = xm.session) || void 0 === ym ? void 0 : ym.overrides), bm) : null === (em = xm.session) || void 0 === em ? void 0 : em.overrides;
          Om.sessionMeta = Kx({
            id: mm,
            attributes: Kx({
              isSampled: Om.isSampled.toString()
            }, null === (Fm = xm.session) || void 0 === Fm ? void 0 : Fm.attributes)
          }, Vm ? {
            overrides: Vm
          } : {}), Xm = Zx
        } else {
          var bm, Vm;
          const mm = null === nm || void 0 === nm ? void 0 : nm.sessionId;
          Om = rx({
            sessionId: mm,
            isSampled: nm.isSampled || !1,
            started: null === nm || void 0 === nm ? void 0 : nm.started
          }, this);
          const Qm = null === nm || void 0 === nm ? void 0 : nm.sessionMeta,
            am = Kx(Kx({}, null === (bm = xm.session) || void 0 === bm ? void 0 : bm.overrides), null === Qm || void 0 === Qm ? void 0 : Qm.overrides);
          Om.sessionMeta = Kx(Kx({}, xm.session), {}, {
            id: mm,
            attributes: Kx(Kx(Kx({}, null === (Vm = xm.session) || void 0 === Vm ? void 0 : Vm.attributes), null === Qm || void 0 === Qm ? void 0 : Qm.attributes), {}, {
              isSampled: Om.isSampled.toString()
            }),
            overrides: am
          }), Xm = kx
        }
        var Dm;
        if (am && (Om.sessionMeta = Kx(Kx({}, Om.sessionMeta), {}, {
            attributes: Kx(Kx(Kx({}, null === (Dm = Om.sessionMeta) || void 0 === Dm ? void 0 : Dm.attributes), am.attributes), {}, {
              isSampled: Om.isSampled.toString()
            })
          }), am.overrides)) {
          const mm = (null === Qm || void 0 === Qm ? void 0 : Qm.inheritOverrides) ? Kx(Kx({}, Om.sessionMeta.overrides), am.overrides) : am.overrides;
          Object.keys(mm).length > 0 ? Om.sessionMeta.overrides = mm : delete Om.sessionMeta.overrides
        }
        return {
          initialSession: Om,
          lifecycleType: Xm
        }
      }
      registerBeforeSendHook(mm) {
        var xm;
        this.beforeSendHook = xm => {
          var Qm, am;
          const Xm = null === (Qm = xm.meta.session) || void 0 === Qm ? void 0 : Qm.id;
          Xm && !this.transports.isPaused() && mm(Xm);
          const Om = null === (am = xm.meta.session) || void 0 === am ? void 0 : am.attributes;
          if (Om && "true" === (null === Om || void 0 === Om ? void 0 : Om.isSampled)) {
            var nm;
            let mm = JSON.parse(JSON.stringify(xm));
            const Qm = null === (nm = mm.meta.session) || void 0 === nm ? void 0 : nm.attributes;
            var gm;
            if (null === Qm || void 0 === Qm || delete Qm.isSampled, 0 === Object.keys(null !== Qm && void 0 !== Qm ? Qm : {}).length) null === (gm = mm.meta.session) || void 0 === gm || delete gm.attributes;
            return mm
          }
          return null
        }, null === (xm = this.transports) || void 0 === xm || xm.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var mm;
        this.logDebug("init session instrumentation");
        const xm = document.prerendering;
        var Qm;
        if ((null === (mm = this.config.sessionTracking) || void 0 === mm ? void 0 : mm.enabled) && (xm || this.prerenderSession)) return null !== (Qm = this.prerenderSession) && void 0 !== Qm || (this.prerenderSession = new lx(this.metas, this.transports, (mm => {
          this.prerenderSession = void 0, this.initializeSession(mm)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(mm) {
        const xm = this.config.sessionTracking;
        if (null === xm || void 0 === xm ? void 0 : xm.enabled) {
          var Qm, am;
          const Xm = Mx(xm),
            Om = new Xm(this);
          this.isAdoptingSession = Om.isAdopting, this.registerBeforeSendHook(Om.recordActivity);
          const {
            initialSession: nm,
            lifecycleType: gm
          } = this.createInitialSession(Xm, xm, mm);
          Xm.storeUserSession(nm);
          const Ym = nm.sessionMeta;
          this.notifiedSession = Ym, this.api.setSession(Ym), this.captureListener = () => {
            this.transports.isPaused() || Om.updateSession({
              refreshActivity: !1
            })
          }, null === (Qm = (am = this.metas).addCaptureListener) || void 0 === Qm || Qm.call(am, this.captureListener), gm === Zx && this.api.pushEvent(Zx, {}, void 0, {
            skipDedupe: !0
          }), gm === kx && this.api.pushEvent(kx, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var mm, xm, Qm;
        (null === (mm = this.prerenderSession) || void 0 === mm || mm.destroy(), this.captureListener) && (null === (xm = (Qm = this.metas).removeCaptureListener) || void 0 === xm || xm.call(Qm, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function OQ(mm, xm, Qm, am) {
      const Xm = {
        filename: mm || document.location.href,
        function: xm || "?"
      };
      return void 0 !== Qm && (Xm.lineno = Qm), void 0 !== am && (Xm.colno = am), Xm
    }
    const nQ = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      gQ = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      YQ = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      vQ = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      cQ = "safari-extension",
      KQ = "safari-web-extension",
      yQ = /Minified React error #\d+;/i;

    function eQ(mm, xm) {
      const Qm = null === mm || void 0 === mm ? void 0 : mm.includes(cQ),
        am = !Qm && (null === mm || void 0 === mm ? void 0 : mm.includes("safari-web-extension"));
      return Qm || am ? [(null === mm || void 0 === mm ? void 0 : mm.includes("@")) ? mm.split("@")[0] : mm, Qm ? `${cQ}:${xm}` : `${KQ}:${xm}`] : [mm, xm]
    }
    const FQ = 1024;

    function bQ(mm) {
      let xm = [];
      mm.stacktrace ? xm = mm.stacktrace.split("\n").filter(((mm, xm) => xm % 2 === 0)) : mm.stack && (xm = mm.stack.split("\n"));
      const Qm = xm.reduce(((xm, Qm, am) => {
        if (Qm.length > FQ) return xm;
        let Xm, Om, nm, gm, Ym;
        if (Xm = nQ.exec(Qm)) {
          if (Om = Xm[1], nm = Xm[2], gm = Xm[3], Ym = Xm[4], null === nm || void 0 === nm ? void 0 : nm.startsWith("eval")) {
            const mm = gQ.exec(nm);
            mm && (nm = mm[1], gm = mm[2], Ym = mm[3])
          }
          nm = (null === nm || void 0 === nm ? void 0 : nm.startsWith("address at ")) ? nm.substring(11) : nm, [Om, nm] = eQ(Om, nm)
        } else if (Xm = YQ.exec(Qm)) {
          if (Om = Xm[1], nm = Xm[3], gm = Xm[4], Ym = Xm[5], nm && nm.includes(" > eval")) {
            const mm = vQ.exec(nm);
            mm && (Om = Om || "eval", nm = mm[1], gm = mm[2])
          } else 0 === am && !Ym && km(mm.columnNumber) && (Ym = String(mm.columnNumber + 1));
          [Om, nm] = eQ(Om, nm)
        }
        return (nm || Om) && xm.push(OQ(nm, Om, gm ? Number(gm) : void 0, Ym ? Number(Ym) : void 0)), xm
      }), []);
      return yQ.test(mm.message) ? Qm.slice(1) : Qm
    }

    function VQ(mm) {
      return {
        frames: bQ(mm)
      }
    }
    const DQ = "http-request-start",
      uQ = "http-request-end";
    var PQ = class mm {
      constructor() {
        this.subscribers = []
      }
      subscribe(mm) {
        return this.subscribers.push(mm), {
          unsubscribe: () => this.unsubscribe(mm)
        }
      }
      unsubscribe(mm) {
        this.subscribers = this.subscribers.filter((xm => xm !== mm))
      }
      notify(mm) {
        this.subscribers.forEach((xm => xm(mm)))
      }
      first() {
        const xm = new mm,
          Qm = mm => {
            xm.notify(mm), am.unsubscribe()
          },
          am = this.subscribe(Qm),
          Xm = xm.unsubscribe.bind(xm);
        return this.withUnsubscribeOverride(xm, Xm, Qm)
      }
      takeWhile(xm) {
        const Qm = new mm,
          am = mm => {
            xm(mm) ? Qm.notify(mm) : Qm.unsubscribe(am)
          };
        this.subscribe(am);
        const Xm = Qm.unsubscribe.bind(Qm);
        return this.withUnsubscribeOverride(Qm, Xm, am)
      }
      filter(xm) {
        const Qm = new mm,
          am = mm => {
            xm(mm) && Qm.notify(mm)
          };
        this.subscribe(am);
        const Xm = Qm.unsubscribe.bind(Qm);
        return this.withUnsubscribeOverride(Qm, Xm, am)
      }
      merge() {
        const xm = new mm,
          Qm = [];
        for (var am = arguments.length, Xm = new Array(am), Om = 0; Om < am; Om++) Xm[Om] = arguments[Om];
        Xm.forEach((mm => {
          const am = mm.subscribe((mm => {
            xm.notify(mm)
          }));
          Qm.push(am)
        }));
        const nm = xm.unsubscribeAll.bind(xm);
        return xm.unsubscribe = () => {
          Qm.forEach((mm => mm.unsubscribe())), nm()
        }, xm
      }
      withUnsubscribeOverride(mm, xm, Qm) {
        return mm.unsubscribe = mm => {
          xm(mm), this.unsubscribe(Qm)
        }, mm
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let tQ = function(mm) {
      return mm.TRACE = "trace", mm.DEBUG = "debug", mm.INFO = "info", mm.LOG = "log", mm.WARN = "warn", mm.ERROR = "error", mm
    }({});
    const JQ = "log",
      AQ = ["trace", "debug", "info", "log", "warn", "error"];
    let ZQ, kQ = !1;
    const oQ = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      SQ = "Error",
      TQ = mm => mm.map((mm => rm(mm) ? Nx(mm) : String(mm))).join(" ");

    function rQ(mm) {
      let xm, Qm, am, Xm, Om = [];
      if (Em(mm) && mm.error) xm = mm.error.message, Qm = mm.error.name, Om = bQ(mm.error);
      else if ((am = Bm(mm)) || pm(mm)) {
        const {
          name: Xm,
          message: Om
        } = mm;
        Qm = null !== Xm && void 0 !== Xm ? Xm : am ? "DOMError" : "DOMException", xm = Om ? `${Qm}: ${Om}` : Qm
      } else Im(mm) ? (Qm = mm.name, xm = mm.message, Om = bQ(mm)) : (rm(mm) || (Xm = Nm(mm))) && (Qm = Xm ? mm.constructor.name : void 0, xm = `Non-Error exception captured with keys: ${Object.keys(mm)}`);
      return [xm, Qm, Om]
    }

    function dQ(mm) {
      const [xm, Qm, am, Xm, Om] = mm;
      let nm, gm, Ym = [];
      const cm = Zm(xm),
        Km = OQ(Qm, "?", am, Xm);
      return Om || !cm ? ([nm, gm, Ym] = rQ(null !== Om && void 0 !== Om ? Om : xm), 0 === Ym.length && (Ym = [Km])) : cm && ([nm, gm] = function(mm) {
        var xm, Qm;
        const am = mm.match(oQ),
          Xm = null !== (xm = null === am || void 0 === am ? void 0 : am[1]) && void 0 !== xm ? xm : SQ;
        return [null !== (Qm = null === am || void 0 === am ? void 0 : am[2]) && void 0 !== Qm ? Qm : mm, Xm]
      }(xm), Ym = [Km]), {
        value: nm,
        type: gm,
        stackFrames: Ym
      }
    }

    function sQ(mm, xm) {
      return Im(mm[0]) ? dQ(mm) : {
        value: xm(mm)
      }
    }
    const GQ = mm => mm.map((mm => {
      try {
        return String(mm)
      } catch (xm) {
        return ""
      }
    })).join(" ");
    var fQ = class mm extends QQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = aQ, this.errorSerializer = GQ
      }
      initialize() {
        var xm, Qm;
        const am = this.config.consoleInstrumentation,
          Xm = (null === am || void 0 === am ? void 0 : am.serializeErrors) || !!(null === am || void 0 === am ? void 0 : am.errorSerializer);
        this.errorSerializer = Xm ? null !== (xm = null === am || void 0 === am ? void 0 : am.errorSerializer) && void 0 !== xm ? xm : TQ : GQ;
        const Om = null !== (Qm = null === am || void 0 === am ? void 0 : am.disabledLevels) && void 0 !== Qm ? Qm : mm.defaultDisabledLevels,
          nm = function(mm) {
            if (ZQ || (ZQ = new PQ), !kQ) {
              const xm = null !== mm && void 0 !== mm ? mm : mQ;
              AQ.forEach((mm => {
                console[mm] = function() {
                  for (var Qm, am = arguments.length, Xm = new Array(am), Om = 0; Om < am; Om++) Xm[Om] = arguments[Om];
                  ZQ.notify({
                    type: "console",
                    level: mm,
                    args: Xm
                  }), null === (Qm = xm[mm]) || void 0 === Qm || Qm.apply(console, Xm)
                }
              })), kQ = !0
            }
            return ZQ
          }(this.unpatchedConsole);
        this.subscription = nm.subscribe((xm => {
          let {
            level: Qm,
            args: Xm
          } = xm;
          if (!Om.includes(Qm)) try {
            if (Qm !== tQ.ERROR || (null === am || void 0 === am ? void 0 : am.consoleErrorAsLog))
              if (Qm === tQ.ERROR && (null === am || void 0 === am ? void 0 : am.consoleErrorAsLog)) {
                const {
                  value: xm,
                  type: am,
                  stackFrames: Om
                } = sQ(Xm, this.errorSerializer);
                this.api.pushLog(xm ? [mm.consoleErrorPrefix + xm] : Xm, {
                  level: Qm,
                  context: {
                    value: null !== xm && void 0 !== xm ? xm : "",
                    type: null !== am && void 0 !== am ? am : "",
                    stackFrames: (null === Om || void 0 === Om ? void 0 : Om.length) ? TQ(Om) : ""
                  }
                })
              } else this.api.pushLog(Xm, {
                level: Qm
              });
            else {
              const {
                value: xm,
                type: Qm,
                stackFrames: am
              } = sQ(Xm, this.errorSerializer);
              if (xm && !Qm && !am) return void this.api.pushError(new Error(mm.consoleErrorPrefix + xm));
              this.api.pushError(new Error(mm.consoleErrorPrefix + xm), {
                type: Qm,
                stackFrames: am
              })
            }
          } catch (nm) {
            this.logError(nm)
          }
        }))
      }
      destroy() {
        var mm;
        null === (mm = this.subscription) || void 0 === mm || mm.unsubscribe(), this.subscription = void 0
      }
    };
    fQ.defaultDisabledLevels = [tQ.DEBUG, tQ.TRACE, tQ.LOG], fQ.consoleErrorPrefix = "console.error: ";
    const hQ = [];
    var UQ = class extends QQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = aQ
      }
      initialize() {
        this.logDebug("Initializing"),
          function(mm) {
            const xm = window.onerror;
            window.onerror = function() {
              for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
              try {
                const {
                  value: xm,
                  type: Qm,
                  stackFrames: Xm
                } = dQ(am), Om = am[4];
                if (xm) {
                  const am = {
                    type: Qm,
                    stackFrames: Xm
                  };
                  null != Om && (am.originalError = Om), mm.pushError(new Error(xm), am)
                }
              } finally {
                null === xm || void 0 === xm || xm.apply(window, am)
              }
            }
          }(this.api),
          function(mm) {
            const xm = xm => {
              var Qm;
              let am, Xm, Om = xm;
              if (Om.reason) Om = xm.reason;
              else if (null === (Qm = xm.detail) || void 0 === Qm ? void 0 : Qm.reason) {
                var nm;
                Om = null === (nm = xm.detail) || void 0 === nm ? void 0 : nm.reason
              }
              let gm = [];
              hm(Om) ? (am = `Non-Error promise rejection captured with value: ${String(Om)}`, Xm = "UnhandledRejection") : [am, Xm, gm] = rQ(Om), am && mm.pushError(new Error(am), {
                type: Xm,
                stackFrames: gm
              })
            };
            window.addEventListener("unhandledrejection", xm), hQ.push(xm)
          }(this.api)
      }
    };
    const NQ = "unknown";
    var wQ = class extends QQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = aQ, this.waitingForActivation = !1, this.sendViewChangedEvent = mm => {
          var xm;
          if (this.waitingForActivation || document.prerendering) return;
          const Qm = mm.view;
          if (Qm && Qm.name !== (null === (xm = this.notifiedView) || void 0 === xm ? void 0 : xm.name)) {
            var am, Xm, Om;
            const mm = null !== (am = null === (Xm = this.notifiedView) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== am ? am : NQ;
            this.notifiedView = Qm, this.api.pushEvent(Ax, {
              fromView: mm,
              toView: null !== (Om = Qm.name) && void 0 !== Om ? Om : NQ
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
    class IQ {
      t;
      o = 0;
      i = [];
      l(mm) {
        if (mm.hadRecentInput) return;
        const xm = this.i[0],
          Qm = this.i.at(-1);
        this.o && xm && Qm && mm.startTime - Qm.startTime < 1e3 && mm.startTime - xm.startTime < 5e3 ? (this.o += mm.value, this.i.push(mm)) : (this.o = mm.value, this.i = [mm]), this.t?.(mm)
      }
    }
    const EQ = () => {
        const mm = performance.getEntriesByType("navigation")[0];
        if (mm && mm.responseStart > 0 && mm.responseStart < performance.now()) return mm
      },
      BQ = mm => {
        if ("loading" === document.readyState) return "loading";
        const xm = EQ();
        if (xm) {
          if (mm < xm.domInteractive) return "loading";
          if (0 === xm.domContentLoadedEventStart || mm < xm.domContentLoadedEventStart) return "dom-interactive";
          if (0 === xm.domComplete || mm < xm.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      pQ = mm => {
        const xm = mm.nodeName;
        return 1 === mm.nodeType ? xm.toLowerCase() : xm.toUpperCase().replace(/^#/, "")
      },
      lQ = mm => {
        let xm = "";
        try {
          for (; 9 !== mm?.nodeType;) {
            const Qm = mm,
              am = Qm.id ? "#" + Qm.id : [pQ(Qm), ...Array.from(Qm.classList ?? []).sort()].join(".");
            if (xm.length + am.length > 99) return xm || am;
            if (xm = xm ? am + ">" + xm : am, Qm.id) break;
            mm = Qm.parentNode
          }
        } catch {}
        return xm
      },
      MQ = new WeakMap;

    function iQ(mm, xm) {
      let Qm = MQ.get(xm);
      return Qm || (Qm = new WeakMap, MQ.set(xm, Qm)), Qm.get(mm) || Qm.set(mm, new xm), Qm.get(mm)
    }
    let WQ = -1;
    const jQ = () => WQ,
      qQ = mm => {
        addEventListener("pageshow", (xm => {
          xm.persisted && (WQ = xm.timeStamp, mm(xm))
        }), !0)
      },
      zQ = (mm, xm, Qm, am) => {
        let Xm, Om;
        return nm => {
          xm.value >= 0 && (nm || am) && (Om = xm.value - (Xm ?? 0), (Om || void 0 === Xm) && (Xm = xm.value, xm.delta = Om, xm.rating = ((mm, xm) => mm > xm[1] ? "poor" : mm > xm[0] ? "needs-improvement" : "good")(xm.value, Qm), mm(xm)))
        }
      },
      LQ = mm => {
        requestAnimationFrame((() => requestAnimationFrame((() => mm()))))
      },
      CQ = () => EQ()?.activationStart ?? 0;
    let RQ = -1;
    const HQ = new Set,
      ma = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      xa = mm => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === mm.type)
            for (const mm of HQ) mm();
          isFinite(RQ) || (RQ = "visibilitychange" === mm.type ? mm.timeStamp : 0, removeEventListener("prerenderingchange", xa, !0))
        }
      },
      Qa = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (RQ = 1 / 0), RQ < 0) {
          const mm = CQ(),
            xm = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((xm => "hidden" === xm.name && xm.startTime >= mm))?.startTime;
          RQ = xm ?? ma(), addEventListener("visibilitychange", xa, !0), addEventListener("prerenderingchange", xa, !0), qQ((() => {
            setTimeout((() => {
              RQ = ma()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return RQ
          },
          onHidden(mm) {
            HQ.add(mm)
          }
        }
      },
      aa = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Qm = arguments.length > 2 ? arguments[2] : void 0,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Xm = arguments.length > 4 ? arguments[4] : void 0,
          Om = arguments.length > 5 ? arguments[5] : void 0,
          nm = arguments.length > 6 ? arguments[6] : void 0;
        const gm = EQ(),
          Ym = gm?.navigationId || 0;
        let cm = "navigate";
        return Qm ? cm = Qm : jQ() >= 0 ? cm = "back-forward-cache" : gm && (document.prerendering || CQ() > 0 ? cm = "prerender" : document.wasDiscarded ? cm = "restore" : gm.type && (cm = gm.type.replace(/_/g, "-"))), {
          name: mm,
          value: xm,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: cm,
          navigationId: am || Ym,
          navigationInteractionId: Xm,
          navigationURL: Om || gm?.name,
          navigationStartTime: nm || 0
        }
      },
      Xa = function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const am = mm.filter((mm => PerformanceObserver.supportedEntryTypes.includes(mm)));
          if (am.length > 0) {
            const mm = new PerformanceObserver((mm => {
              queueMicrotask((() => {
                const Qm = mm.getEntries();
                am.length > 1 && Qm.sort(((mm, xm) => mm.startTime + mm.duration - (xm.startTime + xm.duration))), xm(Qm)
              }))
            }));
            for (const xm of am) mm.observe({
              type: xm,
              buffered: !0,
              ...Qm
            });
            return mm
          }
        } catch {}
      },
      Oa = mm => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && mm && mm.reportSoftNavs,
      na = (mm, xm) => {
        if (mm.set(xm.navigationId, xm), mm.size > 2) {
          const xm = mm.keys().next().value;
          void 0 !== xm && mm.delete(xm)
        }
      },
      ga = mm => {
        let xm = !1;
        return () => {
          xm || (mm(), xm = !0)
        }
      };
    class Ya {
      u
    }
    const va = mm => {
        document.prerendering ? addEventListener("prerenderingchange", mm, !0) : mm()
      },
      ca = [1800, 3e3],
      Ka = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = Oa(xm);
        va((() => {
          const am = iQ(xm, Ya),
            Xm = Qa();
          let Om, nm = aa("FCP");
          const gm = Xa(["paint"], (mm => {
            for (const xm of mm) "first-contentful-paint" === xm.name && (gm.disconnect(), xm.startTime < Xm.firstHiddenTime && (nm.value = Math.max(xm.startTime - CQ(), 0), nm.entries.push(xm), nm.navigationId = xm.navigationId || nm.navigationId, Om(!0)))
          }));
          gm && (Om = zQ(mm, nm, ca, xm.reportAllChanges), qQ((Qm => {
            nm = aa("FCP", -1, "back-forward-cache", nm.navigationId, nm.navigationInteractionId, nm.navigationURL, jQ()), Om = zQ(mm, nm, ca, xm.reportAllChanges), LQ((() => {
              nm.value = performance.now() - Qm.timeStamp, Om(!0)
            }))
          }))), Qm && Xa(["soft-navigation"], (Qm => {
            Qm.forEach((Qm => {
              am.u && Qm.navigationId && na(am.u, Qm);
              const Xm = Math.max((Qm.presentationTime || Qm.paintTime || 0) - Qm.startTime, 0);
              nm = aa("FCP", Xm, "soft-navigation", Qm.navigationId, Qm.interactionId, Qm.name, Qm.startTime), Om = zQ(mm, nm, ca, xm.reportAllChanges), Om(!0)
            }))
          }), xm)
        }))
      },
      ya = [.1, .25],
      ea = mm => mm.find((mm => 1 === mm.node?.nodeType)) || mm[0];
    let Fa = 0,
      ba = 1 / 0,
      Va = 0;
    const Da = mm => {
      for (const xm of mm) xm.interactionId && (ba = Math.min(ba, xm.interactionId), Va = Math.max(Va, xm.interactionId), Fa = Va ? (Va - ba) / 7 + 1 : 0)
    };
    let ua;
    const Pa = () => ua ? Fa : performance.interactionCount ?? 0;
    class ta {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Pa() - this.h
      }
      D() {
        this.h = Pa(), this.v.length = 0, this.p.clear()
      }
      S(mm) {
        const xm = this.T(),
          Qm = Math.min(this.v.length - 1, Math.floor(xm / 50));
        return !xm || -1 !== Qm || "soft-navigation" !== mm && "back-forward-cache" !== mm ? this.v[Qm] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(mm) {
        if (this.m?.(mm), !mm.interactionId) return;
        const xm = this.v.at(-1);
        let Qm = this.p.get(mm.interactionId);
        if (Qm || this.v.length < 10 || mm.duration > xm.k) {
          if (Qm ? mm.duration > Qm.k ? (Qm.entries = [mm], Qm.k = mm.duration) : mm.duration === Qm.k && mm.startTime === Qm.entries[0].startTime && Qm.entries.push(mm) : (Qm = {
              id: mm.interactionId,
              entries: [mm],
              k: mm.duration
            }, this.p.set(Qm.id, Qm), this.v.push(Qm)), this.v.sort(((mm, xm) => xm.k - mm.k)), this.v.length > 10) {
            const mm = this.v.splice(10);
            for (const xm of mm) this.p.delete(xm.id)
          }
          this.M?.(Qm)
        }
      }
    }
    const Ja = mm => {
        const xm = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Qm = globalThis.requestIdleCallback || setTimeout,
          am = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) mm();
        else {
          const Xm = ga(mm);
          let Om = -1;
          const nm = () => {
            am(Om), Xm()
          };
          addEventListener("visibilitychange", nm, {
            once: !0,
            capture: !0
          }), Om = Qm((() => {
            removeEventListener("visibilitychange", nm, {
              capture: !0
            }), Xm()
          }), {
            timeout: xm
          })
        }
      },
      Aa = [200, 500],
      Za = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = iQ(xm = Object.assign({}, xm), ta);
        let am = [],
          Xm = [],
          Om = 0;
        const nm = new WeakMap,
          gm = new WeakMap;
        let Ym = !1;
        const cm = () => {
            Ym || (Ym = !0, Ja(Km))
          },
          Km = () => {
            const mm = new Set(Qm.v.map((mm => nm.get(mm.entries[0])))),
              xm = Xm.length - 10;
            Xm = Xm.filter(((Qm, am) => am >= xm || mm.has(Qm)));
            const gm = new Set;
            for (const Qm of Xm) {
              const mm = ym(Qm.startTime, Qm.processingEnd);
              for (const xm of mm) gm.add(xm)
            }
            const cm = am.length - 10;
            am = am.filter(((mm, xm) => gm.has(mm) || xm >= cm && mm.startTime > Om)), Ym = !1
          };
        Qm.m = mm => {
          const Qm = mm.startTime + mm.duration;
          let am;
          Om = Math.max(Om, mm.processingEnd);
          for (let Om = Xm.length - 1; Om >= 0; Om--) {
            const nm = Xm[Om];
            if (Math.abs(Qm - nm.renderTime) <= 8) {
              am = nm, am.startTime = Math.min(mm.startTime, am.startTime), am.processingStart = Math.min(mm.processingStart, am.processingStart), am.processingEnd = Math.max(mm.processingEnd, am.processingEnd), xm.includeProcessedEventEntries && am.entries.push(mm);
              break
            }
          }
          am || (am = {
            startTime: mm.startTime,
            processingStart: mm.processingStart,
            processingEnd: mm.processingEnd,
            renderTime: Qm,
            entries: xm.includeProcessedEventEntries ? [mm] : []
          }, Xm.push(am)), mm.interactionId && nm.set(mm, am), cm()
        }, Qm.M = mm => {
          if (!gm.get(mm)) {
            const Qm = mm.entries.find((mm => mm.target))?.target;
            if (Qm) {
              const am = xm.generateTarget?.(Qm) ?? lQ(Qm);
              gm.set(mm, am)
            } else {
              const xm = mm.entries.find((mm => mm.targetSelector))?.targetSelector;
              xm && gm.set(mm, xm)
            }
          }
        };
        const ym = (mm, xm) => {
          const Qm = [];
          for (const Xm of am)
            if (!(Xm.startTime + Xm.duration < mm)) {
              if (Xm.startTime > xm) break;
              Qm.push(Xm)
            } return Qm
        };
        Xa(["long-animation-frame"], (mm => {
            am = am.concat(mm), cm()
          }), xm),
          function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Qm = Qa();
            va((() => {
              "interactionCount" in performance || ua || (ua = Xa(["event"], Da, {
                durationThreshold: 0
              }));
              let am, Xm = aa("INP");
              const Om = iQ(xm, ta),
                nm = (Qm, nm, gm, Ym, cm) => {
                  Om.D(), Xm = aa("INP", -1, Qm, nm, gm, Ym, cm), am = zQ(mm, Xm, Aa, xm.reportAllChanges)
                },
                gm = () => {
                  const mm = Om.S(Xm.navigationType);
                  mm && mm.k !== Xm.value && (Xm.value = mm.k, Xm.entries = mm.entries, am())
                },
                Ym = mm => {
                  gm(), am(!0), nm("soft-navigation", mm.navigationId, mm.interactionId, mm.name, mm.startTime)
                },
                cm = function(mm) {
                  let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Ja((() => {
                    for (const xm of mm) "soft-navigation" !== xm.entryType ? Om.l(xm) : Ym(xm);
                    gm(), xm && am(!0)
                  }))
                },
                Km = ["event", "first-input"];
              Oa(xm) && Km.push("soft-navigation");
              const ym = Xa(Km, cm, {
                ...xm,
                durationThreshold: xm.durationThreshold ?? 40
              });
              am = zQ(mm, Xm, Aa, xm.reportAllChanges), ym && (Qm.onHidden((() => {
                cm(ym.takeRecords(), !0)
              })), qQ((() => {
                nm("back-forward-cache", Xm.navigationId, Xm.navigationInteractionId, Xm.navigationURL, jQ())
              })))
            }))
          }((xm => {
            mm((mm => {
              if (0 === mm.entries.length) {
                const xm = mm.navigationStartTime || 0,
                  Qm = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: mm.value,
                    loadState: BQ(xm)
                  };
                return Object.assign(mm, {
                  attribution: Qm
                })
              }
              const xm = mm.entries[0],
                am = nm.get(xm),
                Xm = Math.max(am.processingStart, xm.startTime),
                Om = Math.max(xm.startTime + xm.duration, Xm),
                Ym = Math.min(am.processingEnd, Om),
                cm = am.entries.sort(((mm, xm) => mm.processingStart - xm.processingStart)),
                Km = ym(xm.startTime, Ym),
                em = Qm.p.get(xm.interactionId),
                Fm = {
                  interactionTarget: gm.get(em),
                  interactionType: xm.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: xm.startTime,
                  nextPaintTime: Om,
                  processedEventEntries: cm,
                  longAnimationFrameEntries: Km,
                  inputDelay: Xm - xm.startTime,
                  processingDuration: Ym - Xm,
                  presentationDelay: Om - Ym,
                  loadState: BQ(xm.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (mm => {
                const xm = mm.interactionTime,
                  Qm = mm.nextPaintTime;
                if (!mm.longAnimationFrameEntries?.length || !xm || !Qm) return;
                const am = mm.inputDelay,
                  Xm = mm.processingDuration;
                let Om, nm, gm = 0,
                  Ym = 0,
                  cm = 0,
                  Km = 0;
                for (const Fm of mm.longAnimationFrameEntries) {
                  Ym = Ym + Fm.startTime + Fm.duration - Fm.styleAndLayoutStart;
                  for (const mm of Fm.scripts) {
                    const Qm = mm.startTime + mm.duration;
                    if (Qm < xm) continue;
                    const cm = Qm - Math.max(xm, mm.startTime),
                      ym = mm.duration ? cm / mm.duration * mm.forcedStyleAndLayoutDuration : 0;
                    gm += cm - ym, Ym += ym, cm > Km && (nm = mm.startTime < xm + am ? "input-delay" : mm.startTime >= xm + am + Xm ? "presentation-delay" : "processing-duration", Om = mm, Km = cm)
                  }
                }
                const ym = mm.longAnimationFrameEntries.at(-1),
                  em = ym ? ym.startTime + ym.duration : 0;
                em >= xm + am + Xm && (cm = Qm - em), Om && nm && (mm.longestScript = {
                  entry: Om,
                  subpart: nm,
                  intersectingDuration: Km
                }), mm.totalScriptDuration = gm, mm.totalStyleAndLayoutDuration = Ym, mm.totalPaintDuration = cm, mm.totalUnattributedDuration = Qm - xm - gm - Ym - cm
              })(Fm), Object.assign(mm, {
                attribution: Fm
              })
            })(xm))
          }), xm)
      };
    class ka {
      m;
      u;
      l(mm) {
        this.m?.(mm)
      }
    }
    const oa = [2500, 4e3];
    let Sa = 50;
    const Ta = [];
    Xa(["resource"], (mm => {
      for (const xm of mm) Ta.push(xm), Ta.length > Sa && Ta.shift()
    }));
    const ra = [800, 1800],
      da = mm => {
        document.prerendering ? va((() => da(mm))) : "complete" !== document.readyState ? addEventListener("load", (() => da(mm)), !0) : setTimeout(mm)
      },
      sa = "load_state",
      Ga = "time_to_first_byte";
    var fa = class {
        constructor(mm, xm) {
          this.corePushMeasurement = mm, this.webVitalConfig = xm
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var mm;
          ! function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Qm = iQ(xm = Object.assign({}, xm), IQ),
              am = new WeakMap;
            Qm.t = mm => {
                if (mm?.sources?.length) {
                  const Qm = ea(mm.sources),
                    Xm = Qm?.node;
                  if (Xm) {
                    const mm = xm.generateTarget?.(Xm) ?? lQ(Xm);
                    am.set(Qm, mm)
                  }
                }
              },
              function(mm) {
                let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Qm = Qa();
                Ka(ga((() => {
                  let am, Xm = aa("CLS", 0);
                  const Om = iQ(xm, IQ),
                    nm = (Qm, nm, gm, Ym, cm) => {
                      Xm = aa("CLS", 0, Qm, nm, gm, Ym, cm), Om.o = 0, am = zQ(mm, Xm, ya, xm.reportAllChanges)
                    },
                    gm = function() {
                      let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Om.o > Xm.value && (Xm.value = Om.o, Xm.entries = Om.i), am(mm)
                    },
                    Ym = mm => {
                      gm(!0), nm("soft-navigation", mm.navigationId, mm.interactionId, mm.name, mm.startTime)
                    },
                    cm = mm => {
                      for (const xm of mm) "soft-navigation" !== xm.entryType ? Om.l(xm) : Ym(xm);
                      gm()
                    },
                    Km = ["layout-shift"];
                  Oa(xm) && Km.push("soft-navigation");
                  const ym = Xa(Km, cm);
                  ym && (am = zQ(mm, Xm, ya, xm.reportAllChanges), Qm.onHidden((() => {
                    cm(ym.takeRecords()), am(!0)
                  })), qQ((() => {
                    nm("back-forward-cache", Xm.navigationId, Xm.navigationInteractionId, Xm.navigationURL, jQ()), LQ(am)
                  })), setTimeout(am))
                })))
              }((xm => {
                mm((mm => {
                  let xm = {};
                  if (mm.entries.length) {
                    const Qm = mm.entries.reduce(((mm, xm) => mm.value > xm.value ? mm : xm));
                    if (Qm?.sources?.length) {
                      const mm = ea(Qm.sources);
                      mm && (xm = {
                        largestShiftTarget: am.get(mm),
                        largestShiftTime: Qm.startTime,
                        largestShiftValue: Qm.value,
                        largestShiftSource: mm,
                        largestShiftEntry: Qm,
                        loadState: BQ(Qm.startTime)
                      })
                    }
                  }
                  return Object.assign(mm, {
                    attribution: xm
                  })
                })(xm))
              }), xm)
          }((mm => {
            const {
              loadState: xm,
              largestShiftValue: Qm,
              largestShiftTime: am,
              largestShiftTarget: Xm
            } = mm.attribution, Om = this.buildInitialValues(mm);
            this.addIfPresent(Om, "largest_shift_value", Qm), this.addIfPresent(Om, "largest_shift_time", am);
            const nm = this.buildInitialContext(mm);
            this.addIfPresent(nm, sa, xm), this.addIfPresent(nm, "largest_shift_target", Xm), this.pushMeasurement(Om, nm)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureFCP() {
          var mm;
          ! function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Qm = iQ(xm = Object.assign({}, xm), Ya);
            Oa(xm) && (Qm.u = new Map), Ka((xm => {
              mm((mm => {
                let xm = {
                  timeToFirstByte: 0,
                  firstByteToFCP: mm.value,
                  loadState: BQ(jQ())
                };
                if ("soft-navigation" !== mm.navigationType) {
                  if (mm.entries.length) {
                    const Qm = EQ(),
                      am = mm.entries.at(-1);
                    if (Qm) {
                      const Xm = Qm.responseStart,
                        Om = Qm.activationStart || 0,
                        nm = Math.max(0, Xm - Om);
                      xm = {
                        timeToFirstByte: nm,
                        firstByteToFCP: mm.value - nm,
                        loadState: BQ(mm.entries[0].startTime),
                        navigationEntry: Qm,
                        fcpEntry: am
                      }
                    }
                  }
                } else {
                  const am = Qm.u?.get(mm.navigationId);
                  am && (xm = {
                    timeToFirstByte: 0,
                    firstByteToFCP: mm.value,
                    loadState: "complete",
                    navigationEntry: am
                  })
                }
                return Object.assign(mm, {
                  attribution: xm
                })
              })(xm))
            }), xm)
          }((mm => {
            const {
              firstByteToFCP: xm,
              timeToFirstByte: Qm,
              loadState: am
            } = mm.attribution, Xm = this.buildInitialValues(mm);
            this.addIfPresent(Xm, "first_byte_to_fcp", xm), this.addIfPresent(Xm, Ga, Qm);
            const Om = this.buildInitialContext(mm);
            this.addIfPresent(Om, sa, am), this.pushMeasurement(Xm, Om)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureINP() {
          var mm;
          Za((mm => {
            var xm;
            const {
              interactionTime: Qm,
              presentationDelay: am,
              inputDelay: Xm,
              processingDuration: Om,
              nextPaintTime: nm,
              loadState: gm,
              interactionTarget: Ym,
              interactionType: cm,
              totalScriptDuration: Km,
              totalStyleAndLayoutDuration: ym,
              totalPaintDuration: em,
              totalUnattributedDuration: Fm,
              longestScript: bm
            } = mm.attribution, Vm = this.buildInitialValues(mm);
            this.addIfPresent(Vm, "interaction_time", Qm), this.addIfPresent(Vm, "presentation_delay", am), this.addIfPresent(Vm, "input_delay", Xm), this.addIfPresent(Vm, "processing_duration", Om), this.addIfPresent(Vm, "next_paint_time", nm), this.addNumberIfDefined(Vm, "total_script_duration", Km), this.addNumberIfDefined(Vm, "total_style_and_layout_duration", ym), this.addNumberIfDefined(Vm, "total_paint_duration", em), this.addNumberIfDefined(Vm, "total_unattributed_duration", Fm), this.addNumberIfDefined(Vm, "longest_script_intersecting_duration", null === bm || void 0 === bm ? void 0 : bm.intersectingDuration);
            const Dm = this.buildInitialContext(mm);
            this.addIfPresent(Dm, sa, gm), this.addIfPresent(Dm, "interaction_target", Ym), this.addIfPresent(Dm, "interaction_type", cm), this.addIfPresent(Dm, "longest_script_subpart", null === bm || void 0 === bm ? void 0 : bm.subpart), this.addIfPresent(Dm, "longest_script_invoker_type", null === bm || void 0 === bm ? void 0 : bm.entry.invokerType), (null === (xm = this.webVitalConfig) || void 0 === xm ? void 0 : xm.trackAttributionSources) && (this.addIfPresent(Dm, "longest_script_invoker", null === bm || void 0 === bm ? void 0 : bm.entry.invoker), this.addIfPresent(Dm, "longest_script_source_url", null === bm || void 0 === bm ? void 0 : bm.entry.sourceURL), this.addIfPresent(Dm, "longest_script_source_function_name", null === bm || void 0 === bm ? void 0 : bm.entry.sourceFunctionName), this.addIfPresent(Dm, "longest_script_source_char_position", void 0 !== (null === bm || void 0 === bm ? void 0 : bm.entry.sourceCharPosition) ? String(bm.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Vm, Dm)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureLCP() {
          var mm;
          ! function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (xm = Object.assign({}, xm)).resourceBufferSize && (Sa = xm.resourceBufferSize);
            const Qm = iQ(xm, ka),
              am = new WeakMap;
            Oa(xm) && (Qm.u = new Map), Qm.m = mm => {
                const Qm = mm.element;
                if (Qm) {
                  const Xm = xm.generateTarget?.(Qm) ?? lQ(Qm);
                  am.set(mm, Xm)
                } else mm.id && am.set(mm, `#${mm.id}`)
              },
              function(mm) {
                let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Qm = !1;
                const am = Oa(xm);
                va((() => {
                  let Xm, Om = Qa(),
                    nm = aa("LCP");
                  const gm = iQ(xm, ka),
                    Ym = (am, gm, Ym, cm, Km) => {
                      nm = aa("LCP", -1, am, gm, Ym, cm, Km), Xm = zQ(mm, nm, oa, xm.reportAllChanges), Qm = !1, "soft-navigation" === am && (Om = Qa(!0))
                    },
                    cm = mm => {
                      gm.u && mm.navigationId && na(gm.u, mm), Qm || Xm(!0), Ym("soft-navigation", mm.navigationId, mm.interactionId, mm.name, mm.startTime);
                      const xm = mm.getLargestInteractionContentfulPaint?.();
                      xm && Km([xm])
                    },
                    Km = mm => {
                      xm.reportAllChanges || am || (mm = mm.slice(-1));
                      for (const xm of mm) {
                        if (!xm) continue;
                        if ("soft-navigation" === xm.entryType) {
                          cm(xm);
                          continue
                        }
                        let mm = 0,
                          Qm = [],
                          am = xm.startTime;
                        if ("largest-contentful-paint" === xm.entryType) mm = Math.max(xm.startTime - CQ(), 0), gm.l(xm), Qm = [xm];
                        else if ("interaction-contentful-paint" === xm.entryType) {
                          const Xm = xm;
                          if (!nm.navigationId) continue;
                          if ("interactionId" in Xm && Xm.interactionId != nm.navigationInteractionId) continue;
                          am = Xm.largestContentfulPaint?.renderTime || 0, mm = Math.max(am - xm.startTime, 0), Xm.largestContentfulPaint && (gm.l(Xm.largestContentfulPaint), Qm = [Xm.largestContentfulPaint])
                        }
                        am < Om.firstHiddenTime && (nm.value = mm, nm.entries = Qm, Xm())
                      }
                    },
                    ym = ["largest-contentful-paint"];
                  am && ym.push("interaction-contentful-paint", "soft-navigation");
                  const em = Xa(ym, Km);
                  if (em) {
                    Xm = zQ(mm, nm, oa, xm.reportAllChanges);
                    const Om = ["keydown", "click", "visibilitychange"],
                      gm = mm => {
                        if (mm.isTrusted && !Qm) {
                          const mm = nm.id;
                          Ja((() => {
                            if (!Qm) {
                              if (!am) {
                                em.disconnect();
                                for (const mm of Om) removeEventListener(mm, gm, {
                                  capture: !0
                                })
                              }
                              mm === nm.id && (Qm = !0, Xm(!0))
                            }
                          }))
                        }
                      };
                    for (const mm of Om) addEventListener(mm, gm, {
                      capture: !0
                    });
                    qQ((am => {
                      Ym("back-forward-cache", nm.navigationId, nm.navigationInteractionId, nm.navigationURL, jQ()), Xm = zQ(mm, nm, oa, xm.reportAllChanges), LQ((() => {
                        nm.value = performance.now() - am.timeStamp, Qm = !0, Xm(!0)
                      }))
                    }))
                  }
                }))
              }((xm => {
                mm((mm => {
                  let xm = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: mm.value
                  };
                  if (mm.entries.length) {
                    const Xm = mm.entries.at(-1),
                      Om = mm => mm.name === Xm.url && (mm.requestStart || mm.startTime) <= Xm.startTime,
                      nm = Xm.url && (Ta.findLast(Om) || performance.getEntriesByType("resource").findLast(Om));
                    let gm;
                    xm.target = am.get(Xm), xm.lcpEntry = Xm, Xm.url && (xm.url = Xm.url), nm && (xm.lcpResourceEntry = nm);
                    let Ym = 0,
                      cm = 0;
                    if ("soft-navigation" !== mm.navigationType ? (gm = EQ(), Ym = gm?.activationStart ?? 0, cm = gm?.responseStart ?? 0) : (Ym = mm.navigationStartTime || 0, gm = Qm.u?.get(mm.navigationId)), gm) {
                      const Qm = Math.max(0, cm - Ym),
                        am = Math.max(Qm, nm ? (nm.requestStart || nm.startTime) - Ym : 0),
                        Xm = Math.min(mm.value, Math.max(am, nm ? nm.responseEnd - Ym : 0));
                      xm = {
                        ...xm,
                        timeToFirstByte: Qm,
                        resourceLoadDelay: am - Qm,
                        resourceLoadDuration: Xm - am,
                        elementRenderDelay: mm.value - Xm,
                        navigationEntry: gm
                      }
                    }
                  }
                  return Object.assign(mm, {
                    attribution: xm
                  })
                })(xm))
              }), xm)
          }((mm => {
            var xm;
            const {
              elementRenderDelay: Qm,
              resourceLoadDelay: am,
              resourceLoadDuration: Xm,
              timeToFirstByte: Om,
              target: nm,
              url: gm,
              lcpResourceEntry: Ym
            } = mm.attribution, cm = this.buildInitialValues(mm);
            this.addIfPresent(cm, "element_render_delay", Qm), this.addIfPresent(cm, "resource_load_delay", am), this.addIfPresent(cm, "resource_load_duration", Xm), this.addIfPresent(cm, Ga, Om);
            const Km = this.buildInitialContext(mm);
            this.addIfPresent(Km, "element", nm), (null === (xm = this.webVitalConfig) || void 0 === xm ? void 0 : xm.trackAttributionSources) && (this.addIfPresent(Km, "resource_url", gm), this.addIfPresent(Km, "resource_delivery_type", null === Ym || void 0 === Ym ? void 0 : Ym.deliveryType), this.addIfPresent(Km, "resource_initiator_type", null === Ym || void 0 === Ym ? void 0 : Ym.initiatorType)), this.pushMeasurement(cm, Km)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureTTFB() {
          var mm;
          ! function(mm) {
            ! function(mm) {
              let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Qm = Oa(xm);
              let am = aa("TTFB"),
                Xm = zQ(mm, am, ra, xm.reportAllChanges);
              da((() => {
                const Om = EQ();
                if (Om) {
                  const nm = Om.responseStart;
                  am.value = Math.max(nm - CQ(), 0), am.entries = [Om], Xm(!0), qQ((() => {
                    am = aa("TTFB", 0, "back-forward-cache", am.navigationId, am.navigationInteractionId, am.navigationURL, jQ()), Xm = zQ(mm, am, ra, xm.reportAllChanges), Xm(!0)
                  })), Qm && Xa(["soft-navigation"], (Qm => {
                    Qm.forEach((Qm => {
                      Qm.navigationId && (am = aa("TTFB", 0, "soft-navigation", Qm.navigationId, Qm.interactionId, Qm.name, Qm.startTime), am.entries = [Qm], Xm = zQ(mm, am, ra, xm.reportAllChanges), Xm(!0))
                    }))
                  }), xm)
                }
              }))
            }((xm => {
              mm((mm => {
                const xm = mm.entries[0];
                let Qm = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: xm
                };
                if (mm.entries.length && xm instanceof PerformanceNavigationTiming) {
                  const am = xm.activationStart || 0,
                    Xm = Math.max((xm.workerStart || xm.fetchStart || 0) - am, 0),
                    Om = Math.max(xm.domainLookupStart - am, 0),
                    nm = Math.max(xm.connectStart - am, 0),
                    gm = Math.max(xm.connectEnd - am, 0);
                  Qm = {
                    waitingDuration: Xm,
                    cacheDuration: Om - Xm,
                    dnsDuration: nm - Om,
                    connectionDuration: gm - nm,
                    requestDuration: mm.value - gm,
                    navigationEntry: xm
                  }
                }
                return Object.assign(mm, {
                  attribution: Qm
                })
              })(xm))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((mm => {
            const {
              dnsDuration: xm,
              connectionDuration: Qm,
              requestDuration: am,
              waitingDuration: Xm,
              cacheDuration: Om
            } = mm.attribution, nm = this.buildInitialValues(mm);
            this.addIfPresent(nm, "dns_duration", xm), this.addIfPresent(nm, "connection_duration", Qm), this.addIfPresent(nm, "request_duration", am), this.addIfPresent(nm, "waiting_duration", Xm), this.addIfPresent(nm, "cache_duration", Om);
            const gm = this.buildInitialContext(mm);
            this.pushMeasurement(nm, gm)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        buildInitialValues(mm) {
          return {
            [mm.name.toLowerCase()]: mm.value,
            delta: mm.delta
          }
        }
        buildInitialContext(mm) {
          var xm;
          const Qm = null !== (xm = xx("com.grafana.faro.lastNavigationId", Rm)) && void 0 !== xm ? xm : NQ;
          return {
            id: mm.id,
            rating: mm.rating,
            navigation_type: mm.navigationType,
            navigation_entry_id: Qm
          }
        }
        pushMeasurement(mm, xm) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: mm
          }, {
            context: xm
          })
        }
        addIfPresent(mm, xm, Qm) {
          Qm && (mm[xm] = Qm)
        }
        addNumberIfDefined(mm, xm, Qm) {
          void 0 !== Qm && (mm[xm] = Qm)
        }
      },
      ha = class extends QQ {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = aQ
        }
        initialize() {
          this.logDebug("Initializing"), new fa(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Ua = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Na() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const xm of mm)
        if ("traceparent" === xm.name) {
          if (!Ua.test(xm.description)) continue;
          const [, mm, Qm] = xm.description.split("-");
          if (null != mm && null != Qm) return {
            traceId: mm,
            spanId: Qm
          };
          break
        }
    }

    function wa(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Qm,
        monoNow: am
      } = xm;
      return Math.min(Qm, Qm - (am - mm))
    }

    function Ia(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Qm, am] of Object.entries(xm)) {
        const xm = mm[Qm];
        return null != xm && (sm(am) ? am.includes(xm) : xm === am)
      }
      return !0
    }

    function Ea(mm) {
      const {
        connectEnd: xm,
        connectStart: Qm,
        decodedBodySize: am,
        domainLookupEnd: Xm,
        domainLookupStart: Om,
        duration: nm,
        encodedBodySize: gm,
        fetchStart: Ym,
        initiatorType: cm,
        name: Km,
        nextHopProtocol: ym,
        redirectEnd: em,
        redirectStart: Fm,
        renderBlockingStatus: bm,
        requestStart: Vm,
        responseEnd: Dm,
        responseStart: um,
        responseStatus: Pm,
        secureConnectionStart: tm,
        transferSize: Jm,
        workerStart: Am
      } = mm;
      return {
        name: Km,
        httpHost: pa(Km),
        duration: la(nm),
        tcpHandshakeTime: la(xm - Qm),
        dnsLookupTime: la(Xm - Om),
        tlsNegotiationTime: la(xm - tm),
        responseStatus: la(Pm),
        redirectTime: la(em - Fm),
        requestTime: la(um - Vm),
        responseTime: la(Dm - um),
        fetchTime: la(Dm - Ym),
        serviceWorkerTime: la(Am > 0 ? Ym - Am : 0),
        decodedBodySize: la(am),
        encodedBodySize: la(gm),
        cacheHitStatus: function() {
          let mm = "fullLoad";
          0 === Jm ? am > 0 && (mm = "cache") : null != Pm ? 304 === Pm && (mm = "conditionalFetch") : gm > 0 && Jm < gm && (mm = "conditionalFetch");
          return mm
        }(),
        renderBlockingStatus: la(bm),
        protocol: ym,
        initiatorType: cm,
        visibilityState: document.visibilityState,
        ttfb: la(um - Vm),
        transferSize: la(Jm)
      }
    }

    function Ba(mm) {
      const {
        activationStart: xm,
        domComplete: Qm,
        domContentLoadedEventEnd: am,
        domContentLoadedEventStart: Xm,
        domInteractive: Om,
        fetchStart: nm,
        loadEventEnd: gm,
        loadEventStart: Ym,
        responseStart: cm,
        type: Km
      } = mm, ym = function() {
        var mm;
        return null != (null === (mm = performance.timing) || void 0 === mm ? void 0 : mm.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Kx(Kx({}, Ea(mm)), {}, {
        pageLoadTime: la(Qm - nm),
        documentParsingTime: la(ym ? Om - ym : null),
        domProcessingTime: la(Qm - Om),
        domContentLoadHandlerTime: la(am - Xm),
        onLoadTime: la(gm - Ym),
        ttfb: la(Math.max(cm - (null !== xm && void 0 !== xm ? xm : 0), 0)),
        type: Km
      })
    }

    function pa(mm) {
      try {
        return new URL(mm).host || NQ
      } catch (xm) {
        return NQ
      }
    }

    function la(mm) {
      return null == mm ? NQ : "number" === typeof mm ? Math.round(mm > 0 ? mm : 0).toString() : mm.toString()
    }
    const Ma = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function ia(mm, xm, Qm, am, Xm, Om, nm) {
      try {
        var gm = mm[Om](nm),
          Ym = gm.value
      } catch (mm) {
        return void Qm(mm)
      }
      gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
    }

    function Wa(mm) {
      return function() {
        var xm = this,
          Qm = arguments;
        return new Promise((function(am, Xm) {
          var Om = mm.apply(xm, Qm);

          function nm(mm) {
            ia(Om, am, Xm, nm, gm, "next", mm)
          }

          function gm(mm) {
            ia(Om, am, Xm, nm, gm, "throw", mm)
          }
          nm(void 0)
        }))
      }
    }
    const ja = new PQ;
    var qa = class extends QQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = aQ
      }
      initialize() {
        var mm = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let xm = !1;
        const Qm = () => {
          ! function(mm) {
            if ("complete" === document.readyState) mm();
            else {
              const xm = () => {
                "complete" === document.readyState && (mm(), document.removeEventListener("readystatechange", xm))
              };
              document.addEventListener("readystatechange", xm)
            }
          }(Wa((function*() {
            if (xm) return;
            const Qm = mm.api.pushEvent,
              {
                faroNavigationId: am
              } = yield function(mm) {
                let xm;
                const Qm = new Promise((mm => {
                  xm = mm
                }));
                return new PerformanceObserver((Qm => {
                  var am;
                  const [Xm] = Qm.getEntries();
                  if (null == Xm || Lm(Xm.name)) return;
                  const Om = Xm.toJSON();
                  let nm = Na(null === Om || void 0 === Om ? void 0 : Om.serverTiming);
                  const gm = null !== (am = xx("com.grafana.faro.lastNavigationId", Rm)) && void 0 !== am ? am : NQ,
                    Ym = Kx(Kx({}, Ba(Om)), {}, {
                      faroNavigationId: ux(),
                      faroPreviousNavigationId: gm
                    });
                  Qx("com.grafana.faro.lastNavigationId", Ym.faroNavigationId, Rm), mm("faro.performance.navigation", Ym, void 0, {
                    spanContext: nm,
                    timestampOverwriteMs: wa(Om.startTime)
                  }), xm(Ym)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Qm
              }(Qm);
            xm || null == am || function(mm, xm, Qm, am) {
              const Xm = am.trackResources;
              new PerformanceObserver((am => {
                const Om = am.getEntries(),
                  nm = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const gm of Om) {
                  if (Lm(gm.name)) continue;
                  null === Qm || void 0 === Qm || Qm.notify({
                    type: "resource"
                  });
                  const am = gm.toJSON();
                  let Om = Na(null === am || void 0 === am ? void 0 : am.serverTiming);
                  (null == Xm && Ia(am, Ma) || Xm) && xm("faro.performance.resource", Kx(Kx({}, Ea(am)), {}, {
                    faroNavigationId: mm,
                    faroResourceId: ux()
                  }), void 0, {
                    spanContext: Om,
                    timestampOverwriteMs: wa(am.startTime, nm)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(am, Qm, ja, mm.config)
          })))
        };
        this.cancelInitialization = () => {
          xm = !0, document.removeEventListener("prerenderingchange", Qm)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Qm, {
          once: !0
        }) : Qm()
      }
      destroy() {
        var mm;
        null === (mm = this.cancelInitialization) || void 0 === mm || mm.call(this), this.cancelInitialization = void 0
      }
    };
    const za = "data-faro-user-action-name",
      La = za.replace(/-name$/, "-timeout"),
      Ca = 1e3;

    function Ra(mm) {
      return `data-${(mm.startsWith("data-")?mm.slice(5):mm).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Ha(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ix;
      if (void 0 === mm) return xm;
      let am = NaN;
      try {
        am = "string" === typeof mm && "" === mm.trim() ? NaN : Number(mm)
      } catch (Xm) {}
      return !Number.isFinite(am) || am <= 0 ? (Qm(`initialActivityTimeout must be a finite number greater than zero; using ${xm} ms`), xm) : am > 1e3 ? (Qm(`initialActivityTimeout cannot exceed ${Ca} ms; clamping to the maximum`), Ca) : am
    }

    function mX(mm, xm, Qm) {
      return void 0 !== mm && window.clearTimeout(mm), window.setTimeout((() => {
        xm()
      }), Qm)
    }

    function xX(mm) {
      return mm.type === uQ
    }
    let QX, aX;

    function XX() {
      return QX || (QX = new PQ), aX || (aX = new MutationObserver(((mm, xm) => {
        QX.notify({
          type: "dom-mutation"
        })
      })), aX.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), QX
    }
    const OX = "fetch",
      nX = "xhr";
    let gX, YX, vX, cX, KX = !1;

    function yX() {
      if (gX) return gX;

      function mm(mm) {
        gX.notify({
          type: DQ,
          request: mm
        })
      }

      function xm(mm) {
        gX.notify({
          type: uQ,
          request: mm
        })
      }
      return gX = new PQ, KX || (! function(mm) {
        let {
          onRequestEnd: xm,
          onRequestStart: Qm
        } = mm;
        vX || (vX = window.fetch);
        window.fetch = function() {
          var mm, am;
          const Xm = null !== (mm = Cm(arguments[0])) && void 0 !== mm ? mm : "",
            Om = Lm(Xm),
            nm = (null !== (am = arguments[1]) && void 0 !== am ? am : {}).method,
            gm = ux();
          return Om || Qm({
            url: Xm,
            method: nm,
            requestId: gm,
            apiType: OX
          }), vX.apply(this, arguments).then((mm => (Om || xm({
            url: Xm,
            method: nm,
            requestId: gm,
            apiType: OX
          }), mm))).catch((mm => {
            throw Om || xm({
              url: Xm,
              method: nm,
              requestId: gm,
              apiType: OX
            }), mm
          }))
        }
      }({
        onRequestStart: mm,
        onRequestEnd: xm
      }), function(mm) {
        let {
          onRequestStart: xm,
          onRequestEnd: Qm
        } = mm;
        YX || (YX = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const mm = arguments[1],
            am = Lm(mm),
            Xm = arguments[0],
            Om = ux();
          this.addEventListener("loadstart", (function() {
            am || xm({
              url: mm,
              method: Xm,
              requestId: Om,
              apiType: nX
            })
          })), this.addEventListener("load", (function() {
            am || Qm({
              url: mm,
              method: Xm,
              requestId: Om,
              apiType: nX
            })
          })), this.addEventListener("error", (function() {
            am || Qm({
              url: mm,
              method: Xm,
              requestId: Om,
              apiType: nX
            })
          })), this.addEventListener("abort", (function() {
            am || Qm({
              url: mm,
              method: Xm,
              requestId: Om,
              apiType: nX
            })
          })), YX.apply(this, arguments)
        }
      }({
        onRequestStart: mm,
        onRequestEnd: xm
      }), KX = !0), gX
    }
    let eX, FX = !1;
    let bX = function(mm) {
      return mm[mm.Started = 0] = "Started", mm[mm.Halted = 1] = "Halted", mm[mm.Cancelled = 2] = "Cancelled", mm[mm.Ended = 3] = "Ended", mm
    }({});
    var VX = class {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = mm, this.logDebug = xm, this.initialActivityTimeout = Qm, this.http = yX(), this.dom = XX(), this.perf = (cX || (cX = new PQ), FX || (eX = ja.subscribe((mm => {
          "resource" === mm.type && cX.notify({
            type: "resource-entry"
          })
        })), FX = !0), cX), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new PQ).merge(this.http, this.dom, this.perf).takeWhile((() => [bX.Started, bX.Halted].includes(this.userAction.getState()))).filter((mm => !!(this.userAction.getState() !== bX.Halted || xX(mm) && this.runningRequests.has(mm.request.requestId)))).subscribe((mm => {
          (function(mm) {
            return mm.type === DQ
          })(mm) && this.runningRequests.set(mm.request.requestId, mm.request), xX(mm) && this.runningRequests.delete(mm.request.requestId), xX(mm) ? this.userAction.getState() === bX.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((mm => [bX.Ended, bX.Cancelled].includes(mm))).first().subscribe((() => this.cleanup())), this.startupTid = mX(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === bX.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === bX.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = mX(this.haltTid, (() => {
          this.userAction.getState() === bX.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var mm, xm;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (mm = this.allMonitorsSub) || void 0 === mm || mm.unsubscribe(), null === (xm = this.stateSub) || void 0 === xm || xm.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(mm) {
        void 0 !== mm && window.clearTimeout(mm)
      }
    };

    function DX(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ix;
      var Qm;
      const {
        api: am,
        config: Xm,
        internalLogger: Om
      } = mm, nm = Ha(null === (Qm = Xm.userActionsInstrumentation) || void 0 === Qm ? void 0 : Qm.initialActivityTimeout, 100, xm);
      return {
        processUserEvent: function(mm) {
          var xm, Qm;
          const Om = null !== (xm = null === (Qm = Xm.userActionsInstrumentation) || void 0 === Qm ? void 0 : Qm.dataAttributeName) && void 0 !== xm ? xm : za,
            nm = mm.target;
          if (!(nm instanceof Element)) return;
          const gm = function(mm, xm) {
              let Qm = mm;
              for (; Qm;) {
                if (Qm.hasAttribute(xm)) return Qm;
                Qm = Qm.parentElement
              }
              return null
            }(nm, Ra(Om)),
            Ym = function(mm, xm) {
              if (!mm) return;
              const Qm = function(mm) {
                  return Ra(mm).slice(5).replace(/-(.)/g, ((mm, xm) => xm.toUpperCase()))
                }(xm),
                am = mm.dataset;
              for (const Xm in am)
                if (Xm === Qm) return am[Xm]
            }(gm, Om);
          if (!gm || !Ym) return;
          const cm = function(mm, xm) {
            const Qm = mm.getAttribute(function(mm) {
              const xm = Ra(mm);
              return xm.endsWith("-name") ? `${xm.slice(0,-5)}-timeout` : `${xm}-timeout`
            }(xm));
            return null === Qm ? void 0 : Number(Qm)
          }(gm, Om);
          am.startUserAction(Ym, {}, {
            triggerName: mm.type,
            initialActivityTimeout: cm
          })
        },
        processUserActionStarted: function(mm, Qm) {
          const am = mm,
            Xm = Ha(Qm, nm, xm);
          new VX(am, Om.debug, Xm).attach()
        }
      }
    }
    const uX = "user_action_start",
      PX = {
        Normal: "normal",
        Critical: "critical"
      };
    var tX = class {
        constructor() {
          this.buffer = []
        }
        addItem(mm) {
          this.buffer.push(mm)
        }
        flushBuffer(mm) {
          if (dm(mm))
            for (const xm of this.buffer) mm(xm);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      JX = class extends PQ {
        constructor(mm) {
          let {
            name: xm,
            parentId: Qm,
            trigger: am,
            transports: Xm,
            attributes: Om,
            trackUserActionsExcludeItem: nm,
            importance: gm = PX.Normal,
            pushEvent: Ym
          } = mm;
          super(), this.name = xm, this.attributes = Om, this.id = ux(), this.trigger = am, this.parentId = null !== Qm && void 0 !== Qm ? Qm : this.id, this.trackUserActionsExcludeItem = nm, this.importance = gm, this._pushEvent = Ym, this._itemBuffer = new tX, this._transports = Xm, this._state = 0, this._start()
        }
        addItem(mm) {
          return 0 === this._state && (this._itemBuffer.addItem(mm), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = ex(), this._startTimeMono = Fx())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((mm => {
            this._transports.execute(mm)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const mm = ex(),
            xm = Fx() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((mm => {
            if (function(mm, xm) {
                return (null === xm || void 0 === xm ? void 0 : xm(mm)) || "measurement" === mm.type && "web-vitals" === mm.payload.type
              }(mm, this.trackUserActionsExcludeItem)) return void this._transports.execute(mm);
            const xm = Hx(Hx({}, mm), {}, {
              payload: Hx(Hx({}, mm.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(xm)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Hx({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: mm.toString(),
            userActionDuration: xm.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, wx(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: mm => (mm.action = {
              id: this.id,
              name: this.name
            }, mm)
          })
        }
        getState() {
          return this._state
        }
      };
    const AX = new PQ;

    function ZX(mm, xm) {
      return !!mm && (0 === (null === mm || void 0 === mm ? void 0 : mm.getState()) && (mm.addItem(xm), !0))
    }
    var kX = class extends QQ {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = aQ
        }
        initialize() {
          const {
            processUserEvent: mm,
            processUserActionStarted: xm
          } = DX(Vm, (mm => this.logWarn(mm)));
          this._processUserEvent = mm, this._processKeydown = xm => {
            [" ", "Enter"].includes(xm.key) && mm(xm)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = AX.subscribe((mm => {
            let {
              type: Qm,
              userAction: am,
              initialActivityTimeout: Xm
            } = mm;
            "user_action_start" === Qm && xm(am, Xm)
          }))
        }
        destroy() {
          var mm;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (mm = this._userActionSub) || void 0 === mm || mm.unsubscribe()
        }
      },
      oX = class extends QQ {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = aQ, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(mm) {
          const xm = {
            blockedURI: mm.blockedURI,
            columnNumber: mm.columnNumber,
            disposition: mm.disposition,
            documentURI: mm.documentURI,
            effectiveDirective: mm.effectiveDirective,
            lineNumber: mm.lineNumber,
            originalPolicy: mm.originalPolicy,
            referrer: mm.referrer,
            sample: mm.sample,
            sourceFile: mm.sourceFile,
            statusCode: mm.statusCode,
            violatedDirective: mm.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", wx(xm))
        }
      };
    var SX = class extends PQ {
      constructor(mm, xm) {
        var Qm, am, Xm, Om;
        super(), this._tracking = !1, this.eventsObservable = mm, this._options = {
          inactivityMs: null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.inactivityMs) && void 0 !== Qm ? Qm : 100,
          drainTimeoutMs: null !== (am = null === xm || void 0 === xm ? void 0 : xm.drainTimeoutMs) && void 0 !== am ? am : 1e4,
          isOperationStart: null !== (Xm = null === xm || void 0 === xm ? void 0 : xm.isOperationStart) && void 0 !== Xm ? Xm : () => {},
          isOperationEnd: null !== (Om = null === xm || void 0 === xm ? void 0 : xm.isOperationEnd) && void 0 !== Om ? Om : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((mm => {
          var xm;
          this._lastEventTime = Fx(), null === (xm = this._currentEvents) || void 0 === xm || xm.push(mm);
          const Qm = this._options.isOperationStart(mm);
          var am;
          Qm && (null === (am = this._activeOperations) || void 0 === am || am.set(Qm, !0));
          const Xm = this._options.isOperationEnd(mm);
          var Om;
          Xm && (null === (Om = this._activeOperations) || void 0 === Om || Om.delete(Xm));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Fx(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let mm;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), mm = this.hasActiveOperations() ? Fx() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: mm
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = TX(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = TX(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(mm) {
        mm && clearTimeout(mm)
      }
    };

    function TX(mm, xm, Qm) {
      return mm && clearTimeout(mm), mm = setTimeout((() => {
        xm()
      }), Qm)
    }
    let rX;
    const dX = new Set,
      sX = new Map;
    let GX, fX, hX, UX, NX, wX, IX, EX, BX = !1;
    var pX = class extends QQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = aQ
      }
      initialize() {
        const mm = yX(),
          xm = XX(),
          Qm = function() {
            function mm(mm, xm) {
              const Qm = null !== xm && void 0 !== xm ? xm : location.href;
              Qm !== fX && (GX.notify({
                type: "url-change",
                from: fX,
                to: Qm,
                trigger: mm
              }), fX = Qm)
            }
            if (GX || (GX = new PQ, fX = location.href), !BX)
              if ("navigation" in window && "NavigateEvent" in window) {
                IX = xm => {
                  try {
                    const Qm = null === xm || void 0 === xm ? void 0 : xm.destination;
                    (null === Qm || void 0 === Qm ? void 0 : Qm.sameDocument) && "string" === typeof Qm.url && mm("navigate", Qm.url)
                  } catch (Qm) {}
                }, window.navigation.addEventListener("navigate", IX);
                const xm = window.NavigateEvent;
                xm && xm.prototype && "function" === typeof xm.prototype.intercept && (EX || (EX = xm.prototype.intercept), xm.prototype.intercept = function(xm) {
                  try {
                    const xm = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Qm = null === this || void 0 === this ? void 0 : this.destination;
                    xm && Qm && !1 === Qm.sameDocument && "string" === typeof Qm.url && mm("navigate-intercept", Qm.url)
                  } catch (Qm) {}
                  return EX.call(this, xm)
                }), BX = !0
              } else hX || (hX = window.history.pushState), window.history.pushState = function() {
                for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
                const Xm = hX.apply(window.history, Qm);
                return mm("pushState"), Xm
              }, UX || (UX = window.history.replaceState), window.history.replaceState = function() {
                for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
                const Xm = UX.apply(window.history, Qm);
                return mm("replaceState"), Xm
              }, NX = () => mm("popstate"), wX = () => mm("hashchange"), window.addEventListener("popstate", NX), window.addEventListener("hashchange", wX), BX = !0;
            return GX
          }(),
          am = (Xm = ["pointerdown", "keydown"], rX || (rX = new PQ), Xm.forEach((mm => {
            if (!dX.has(mm)) {
              const xm = () => {
                rX.notify({
                  type: "interaction",
                  name: mm
                })
              };
              window.addEventListener(mm, xm), dX.add(mm), sX.set(mm, xm)
            }
          })), rX);
        var Xm;
        const Om = new SX((new PQ).merge(mm, xm, Qm), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: mm => function(mm) {
            return mm.type === DQ
          }(mm) ? mm.request.requestId : void 0,
          isOperationEnd: mm => function(mm) {
            return mm.type === uQ
          }(mm) ? mm.request.requestId : void 0
        });
        Om.filter((mm => "tracking-ended" === mm.message)).subscribe((mm => {
          var xm, Qm;
          if ((null === (xm = mm.events) || void 0 === xm ? void 0 : xm.some((mm => "url-change" === mm.type))) && (null === (Qm = mm.events) || void 0 === Qm ? void 0 : Qm.some((mm => "dom-mutation" === mm.type)))) {
            var am;
            const xm = null === (am = mm.events) || void 0 === am ? void 0 : am.find((mm => "url-change" === mm.type));
            Vm.api.pushEvent("faro.navigation", {
              fromUrl: null === xm || void 0 === xm ? void 0 : xm.from,
              toUrl: null === xm || void 0 === xm ? void 0 : xm.to,
              sameDocument: String(!0),
              duration: mm.duration
            })
          }
        })), am.subscribe((() => {
          Om.startTracking()
        }))
      }
    };

    function lX() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const xm = [new kX, new UQ, new ha, new XQ, new wQ, new pX];
      return !1 !== mm.enablePerformanceInstrumentation && xm.unshift(new qa), !1 !== mm.enableContentSecurityPolicyInstrumentation && xm.push(new oX), !1 !== mm.captureConsole && xm.push(new fQ), xm
    }
    var MX = Qm(11184);
    let iX, WX;

    function jX() {
      const mm = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return iX === mm && WX || (WX = new MX.UAParser(mm).getResult(), iX = mm), WX
    }
    const qX = () => {
        const {
          browser: mm,
          os: xm,
          ua: Qm
        } = jX(), {
          name: am,
          version: Xm
        } = mm, {
          name: Om,
          version: nm
        } = xm, gm = navigator.language, Ym = Qm.includes("Mobi"), cm = function() {
          if (!am || !Xm) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== am && void 0 !== am ? am : NQ,
            version: null !== Xm && void 0 !== Xm ? Xm : NQ,
            os: `${null!==Om&&void 0!==Om?Om:NQ} ${null!==nm&&void 0!==nm?nm:NQ}`,
            userAgent: null !== Qm && void 0 !== Qm ? Qm : NQ,
            language: null !== gm && void 0 !== gm ? gm : NQ,
            mobile: Ym,
            brands: null !== cm && void 0 !== cm ? cm : NQ,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      zX = () => {
        const {
          name: mm,
          version: xm
        } = jX().os;
        if (!mm && !xm) return {};
        const Qm = {};
        return mm && (Qm.name = mm), xm && (Qm.version = xm), {
          os: Qm
        }
      };

    function LX(mm) {
      var xm, Qm, am;
      return {
        id: null !== (xm = null === (Qm = Vm.config) || void 0 === Qm || null === (Qm = Qm.sessionTracking) || void 0 === Qm || null === (am = Qm.generateSessionId) || void 0 === am ? void 0 : am.call(Qm)) && void 0 !== xm ? xm : ux(),
        attributes: mm
      }
    }
    const CX = () => ({
      sdk: {
        name: "faro-web",
        version: aQ
      }
    });
    var RX = class extends xQ {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let HX = function(mm) {
      return mm.EXCEPTION = "exception", mm.LOG = "log", mm.MEASUREMENT = "measurement", mm.TRACE = "trace", mm.EVENT = "event", mm
    }({});
    const mO = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function xO(mm, xm) {
      var Qm, am;
      if (void 0 === xm) return mm;
      if (void 0 === mm) return {
        resourceSpans: xm
      };
      const Xm = null === (Qm = mm.resourceSpans) || void 0 === Qm ? void 0 : Qm[0];
      if (void 0 === Xm) return mm;
      const Om = (null === Xm || void 0 === Xm ? void 0 : Xm.scopeSpans) || [],
        nm = (null === xm || void 0 === xm || null === (am = xm[0]) || void 0 === am ? void 0 : am.scopeSpans) || [];
      return Hx(Hx({}, mm), {}, {
        resourceSpans: [Hx(Hx({}, Xm), {}, {
          scopeSpans: [...Om, ...nm]
        })]
      })
    }

    function QO(mm) {
      let xm = {
        meta: {}
      };
      return void 0 !== mm[0] && (xm.meta = mm[0].meta), mm.forEach((mm => {
        switch (mm.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Qm = mO[mm.type],
              am = xm[Qm];
            xm = Hx(Hx({}, xm), {}, {
              [Qm]: void 0 === am ? [mm.payload] : [...am, mm.payload]
            });
            break
          }
          case "trace":
            xm = Hx(Hx({}, xm), {}, {
              traces: xO(xm.traces, mm.payload.resourceSpans)
            })
        }
      })), xm
    }
    var aO = class extends RX {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = mm, this.name = "@grafana/faro-web-sdk:transport-console", this.version = aQ
      }
      send(mm) {
        var xm;
        return this.unpatchedConsole[null !== (xm = this.options.level) && void 0 !== xm ? xm : tQ.DEBUG]("New event", QO([mm]))
      }
    };
    const XO = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      OO = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      nO = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      gO = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      YO = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      vO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function cO(mm) {
      let {
        weekday: xm,
        day: Qm,
        month: am,
        year: Xm,
        hour: Om,
        minute: nm,
        second: gm
      } = mm;
      if (Xm < 1900 || Qm < 1 || Om > 23 || nm > 59 || gm > 60) return;
      const Ym = 60 === gm,
        cm = new Date(0);
      return cm.setUTCFullYear(Xm, am, Qm), cm.setUTCHours(Om, nm, Ym ? 59 : gm, 0), cm.getUTCDay() === xm && cm.getUTCDate() === Qm && cm.getUTCMonth() === am && cm.getUTCFullYear() === Xm && cm.getUTCHours() === Om && cm.getUTCMinutes() === nm && cm.getUTCSeconds() === (Ym ? 59 : gm) ? cm.getTime() + (Ym ? 1e3 : 0) : void 0
    }
    var KO = class {
      constructor(mm) {
        this.options = mm, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var mm = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const xm = this.sequence++;
        let Qm = !1;
        return {
          deliver: function() {
            var Qm = Wa((function*(Qm) {
              const am = mm.options.getNow();
              let Xm, Om = 0;
              for (;;) {
                var nm, gm, Ym;
                const cm = mm.options.retry.maxAttempts - Om,
                  Km = yield mm.runAttempt((() => Qm(cm, mm.unloading)), Om > 0);
                if (Om += Km.attemptsMade, "success" === Km.kind) return {
                  kind: "success",
                  attempts: Om,
                  elapsedTimeMs: mm.options.getNow() - am
                };
                if (Xm = Km.failure, "terminal" === Km.kind || mm.unloading) return {
                  kind: "terminal",
                  attempts: Om,
                  elapsedTimeMs: mm.options.getNow() - am,
                  failure: Xm
                };
                if (Om >= mm.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Om,
                  elapsedTimeMs: mm.options.getNow() - am,
                  failure: Xm,
                  reason: "retries-exhausted"
                };
                if (null != Km.retryAfterMs && Km.retryAfterMs > mm.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Om,
                  elapsedTimeMs: mm.options.getNow() - am,
                  failure: Xm,
                  reason: "retry-after-too-long"
                };
                const ym = Math.min(null !== (nm = Km.retryAfterMs) && void 0 !== nm ? nm : mm.options.retry.initialBackoffMs * Math.pow(mm.options.retry.backoffMultiplier, Om - 1), mm.options.retry.maxBackoffMs);
                if (null === (gm = (Ym = mm.options).onRetry) || void 0 === gm || gm.call(Ym, ym, Om + 1), yield mm.waitForTurn(xm, ym)) {
                  const xm = mm.options.retry.maxAttempts - Om,
                    Xm = yield mm.runAttempt((() => Qm(xm, !0)));
                  return Om += Xm.attemptsMade, {
                    kind: "success" === Xm.kind ? "success" : "terminal",
                    attempts: Om,
                    elapsedTimeMs: mm.options.getNow() - am,
                    failure: "success" === Xm.kind ? void 0 : Xm.failure
                  }
                }
              }
            }));
            return function(mm) {
              return Qm.apply(this, arguments)
            }
          }(),
          release: () => {
            Qm || (Qm = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const mm = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const xm of mm) xm.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Qm, am) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const xm = () => {
                this.inProgress--, this.runNextAttempt()
              };
              mm().then((mm => {
                xm(), Qm(mm)
              }), (mm => {
                xm(), am(mm)
              }))
            },
            isRedelivery: xm
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const mm = this.options.getNow(),
            xm = this.attemptQueue.findIndex((xm => {
              let {
                isRedelivery: Qm
              } = xm;
              return this.unloading || !Qm || mm >= this.nextSendAt
            }));
          if (xm < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - mm)));
          const [Qm] = this.attemptQueue.splice(xm, 1);
          Qm.isRedelivery && !this.unloading && (this.nextSendAt = mm + 1), Qm.run()
        }
      }
      waitForTurn(mm, xm) {
        const Qm = Math.min(xm * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((xm => {
          this.waiting.push({
            sequence: mm,
            readyAt: this.options.getNow() + Qm,
            resolve: xm
          }), this.waiting.sort(((mm, xm) => mm.readyAt === xm.readyAt ? mm.sequence - xm.sequence : mm.readyAt - xm.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const mm = this.waiting[0],
          xm = mm.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const xm = this.waiting.indexOf(mm);
          xm >= 0 && this.waiting.splice(xm, 1), mm.resolve(!1), this.scheduleNext()
        }), Math.max(0, xm - this.options.getNow()))
      }
    };

    function yO(mm, xm) {
      if (null == mm) return {};
      var Qm, am, Xm = function(mm, xm) {
        if (null == mm) return {};
        var Qm = {};
        for (var am in mm)
          if ({}.hasOwnProperty.call(mm, am)) {
            if (xm.includes(am)) continue;
            Qm[am] = mm[am]
          } return Qm
      }(mm, xm);
      if (Object.getOwnPropertySymbols) {
        var Om = Object.getOwnPropertySymbols(mm);
        for (am = 0; am < Om.length; am++) Qm = Om[am], xm.includes(Qm) || {}.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
      }
      return Xm
    }

    function eO(mm) {
      const {
        size: xm,
        concurrency: Qm
      } = mm, am = [];
      let Xm = 0;
      const Om = () => {
        if (Xm < Qm && am.length) {
          const {
            producer: mm,
            resolve: xm,
            reject: Qm
          } = am.shift();
          Xm++, mm().then((mm => {
            Xm--, Om(), xm(mm)
          }), (mm => {
            Xm--, Om(), Qm(mm)
          }))
        }
      };
      return {
        add: mm => {
          if (am.length + Xm >= xm) throw new Error("Task buffer full");
          return new Promise(((xm, Qm) => {
            am.push({
              producer: mm,
              resolve: xm,
              reject: Qm
            }), Om()
          }))
        }
      }
    }
    const FO = ["headers"],
      bO = ["keepalive", "signal"],
      VO = new Set([408, 425, 429, 500, 502, 503, 504]),
      DO = new Set([429, 503]);
    let uO = 0,
      PO = 0;
    var tO = class extends Error {};
    var JO = class extends RX {
      constructor(mm) {
        var xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um;
        super(), this.options = mm, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = aQ, this.pendingCustomSends = 0, this.getNow = null !== (xm = mm.getNow) && void 0 !== xm ? xm : Date.now, this.requestTimeoutMs = null !== (Qm = mm.requestTimeoutMs) && void 0 !== Qm ? Qm : 1e4, this.compressionEnabled = null !== (am = mm.requestCompression) && void 0 !== am && am && "undefined" !== typeof CompressionStream, mm.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new KO({
          bufferSize: null !== (Xm = mm.bufferSize) && void 0 !== Xm ? Xm : 30,
          concurrency: null !== (Om = mm.concurrency) && void 0 !== Om ? Om : 5,
          retry: {
            maxAttempts: null !== (nm = null === (gm = mm.retry) || void 0 === gm ? void 0 : gm.maxAttempts) && void 0 !== nm ? nm : 3,
            initialBackoffMs: null !== (Ym = null !== (cm = null === (Km = mm.retry) || void 0 === Km ? void 0 : Km.initialBackoffMs) && void 0 !== cm ? cm : mm.defaultRateLimitBackoffMs) && void 0 !== Ym ? Ym : 1e3,
            maxBackoffMs: null !== (ym = null === (em = mm.retry) || void 0 === em ? void 0 : em.maxBackoffMs) && void 0 !== ym ? ym : 3e4,
            backoffMultiplier: null !== (Fm = null === (bm = mm.retry) || void 0 === bm ? void 0 : bm.backoffMultiplier) && void 0 !== Fm ? Fm : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Vm = mm.getRandom) && void 0 !== Vm ? Vm : Math.random,
          onRetry: (mm, xm) => {
            this.logDebug(`Retrying failed request after ${mm}ms. Attempt ${xm}.`)
          }
        }), this.customPromiseBuffer = eO({
          size: null !== (Dm = mm.bufferSize) && void 0 !== Dm ? Dm : 30,
          concurrency: null !== (um = mm.concurrency) && void 0 !== um ? um : 5
        }), this.defaultPromiseBuffer = {
          add: mm => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(mm);
            const xm = this.deliveryQueue.reserve();
            if (!xm) throw new Error("Task buffer full");
            return this.runBufferedTask(xm, mm)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (mm => {
          mm.persisted && this.deliveryQueue.resume()
        })))
      }
      send(mm) {
        var xm = this;
        return Wa((function*() {
          const Qm = xm.promiseBuffer;
          if (Qm !== xm.defaultPromiseBuffer || Qm.add !== xm.defaultBufferAdd) {
            xm.pendingCustomSends++;
            try {
              yield Qm.add((() => xm.deliver(mm)))
            } catch (am) {
              xm.logError("Permanent delivery failure", {
                error: am,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              xm.pendingCustomSends--
            }
          } else yield xm.deliver(mm)
        }))()
      }
      runBufferedTask(mm, xm) {
        return Wa((function*() {
          let Qm;
          try {
            return yield mm.deliver(Wa((function*() {
              return Qm = yield xm(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Qm
          } finally {
            mm.release()
          }
        }))()
      }
      deliver(mm) {
        var xm = this;
        return Wa((function*() {
          const Qm = xm.deliveryQueue.reserve();
          if (Qm) try {
            const am = yield xm.prepareRequest(mm), Xm = yield Qm.deliver(((mm, Qm) => xm.performAttempt(am, mm, Qm)));
            "terminal" === Xm.kind && xm.logError("retries-exhausted" === Xm.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Kx(Kx({}, Xm.failure), {}, {
              reason: Xm.reason,
              attempts: Xm.attempts,
              elapsedTimeMs: Xm.elapsedTimeMs
            }))
          } catch (am) {
            xm.logError("Permanent delivery failure", {
              error: am,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Qm.release()
          } else xm.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var mm;
        return [this.options.url].concat(null !== (mm = this.config.ignoreUrls) && void 0 !== mm ? mm : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(mm) {
        var xm = this;
        return Wa((function*() {
          var Qm, am;
          const Xm = QO(mm),
            Om = null === (Qm = Xm.meta.session) || void 0 === Qm ? void 0 : Qm.id,
            nm = JSON.stringify(Xm),
            gm = null !== (am = xm.options.requestOptions) && void 0 !== am ? am : {},
            {
              headers: Ym = {}
            } = gm,
            cm = yO(gm, FO),
            {
              keepalive: Km,
              signal: ym
            } = cm,
            em = yO(cm, bO),
            Fm = {};
          for (const [mm, xm] of Object.entries(Ym)) Fm[mm] = "function" === typeof xm ? yield xm(): xm;
          let bm = nm,
            Vm = function(mm) {
              return "undefined" === typeof TextEncoder ? mm.length : (new TextEncoder).encode(mm).byteLength
            }(nm);
          const Dm = {};
          return xm.compressionEnabled && (bm = yield xm.compress(nm), Vm = bm.size, Dm["Content-Encoding"] = "gzip"), {
            bodySize: Vm,
            sessionId: Om,
            requestInit: Kx({
              method: "POST",
              headers: Kx(Kx(Kx(Kx(Kx({
                "Content-Type": "application/json"
              }, Dm), Fm), xm.options.apiKey ? {
                "x-api-key": xm.options.apiKey
              } : {}), Om ? {
                "x-faro-session-id": Om
              } : {}), {}, {
                "Idempotency-Key": ux(20)
              }),
              body: bm
            }, em)
          }
        }))()
      }
      performAttempt(mm, xm, Qm) {
        var am = this;
        return Wa((function*() {
          var Xm;
          const Om = null === (Xm = am.options.requestOptions) || void 0 === Xm ? void 0 : Xm.signal;
          if (null === Om || void 0 === Om ? void 0 : Om.aborted) return {
            kind: "terminal",
            failure: {
              error: Om.reason
            },
            attemptsMade: 0
          };
          let nm = 0;
          try {
            var gm;
            const Xm = yield am.fetchWithKeepaliveFallback(mm.requestInit, mm.bodySize, !!Qm || (null === (gm = am.options.requestOptions) || void 0 === gm ? void 0 : gm.keepalive), xm, (() => nm++));
            if (am.handleResponse(Xm, mm.sessionId), Xm.status >= 200 && Xm.status < 300) return {
              kind: "success",
              attemptsMade: nm
            };
            const Om = {
              status: Xm.status
            };
            return !VO.has(Xm.status) || Qm ? {
              kind: "terminal",
              failure: Om,
              attemptsMade: nm
            } : {
              kind: "retry",
              failure: Om,
              attemptsMade: nm,
              retryAfterMs: DO.has(Xm.status) ? am.getRetryAfterDelayMs(Xm) : void 0
            }
          } catch (Ym) {
            const mm = {
              error: Ym
            };
            return (null === Om || void 0 === Om ? void 0 : Om.aborted) || !am.isFetchNetworkError(Ym) || Qm ? {
              kind: "terminal",
              failure: mm,
              attemptsMade: nm
            } : {
              kind: "retry",
              failure: mm,
              attemptsMade: nm
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(mm, xm, Qm, am, Xm) {
        var Om = this;
        return Wa((function*() {
          const nm = Om.getNow(),
            gm = Om.reserveKeepalive(xm, Qm);
          try {
            return yield Om.fetchWithTimeout(Kx(Kx({}, mm), {}, {
              keepalive: gm.keepalive
            }), Om.requestTimeoutMs, Xm)
          } catch (cm) {
            var Ym;
            if (gm.keepalive && am > 1 && Om.isFetchNetworkError(cm) && !(cm instanceof tO) && !(null === (Ym = Om.options.requestOptions) || void 0 === Ym || null === (Ym = Ym.signal) || void 0 === Ym ? void 0 : Ym.aborted)) {
              Om.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const xm = Om.requestTimeoutMs - (Om.getNow() - nm);
              return Om.fetchWithTimeout(Kx(Kx({}, mm), {}, {
                keepalive: !1
              }), xm, Xm)
            }
            throw cm
          } finally {
            gm.release()
          }
        }))()
      }
      fetchWithTimeout(mm, xm, Qm) {
        var am = this;
        return Wa((function*() {
          var Xm;
          const Om = null === (Xm = am.options.requestOptions) || void 0 === Xm ? void 0 : Xm.signal;
          if (am.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Qm(), fetch(am.options.url, Kx(Kx({}, mm), {}, {
            signal: Om
          }));
          if (xm <= 0) throw new tO("Request timed out");
          const nm = new AbortController,
            gm = () => nm.abort(null === Om || void 0 === Om ? void 0 : Om.reason);
          null === Om || void 0 === Om || Om.addEventListener("abort", gm, {
            once: !0
          });
          let Ym = !1;
          const cm = setTimeout((() => {
            Ym = !0, nm.abort()
          }), xm);
          try {
            return Qm(), yield fetch(am.options.url, Kx(Kx({}, mm), {}, {
              signal: nm.signal
            }))
          } catch (Km) {
            if (Ym && !(null === Om || void 0 === Om ? void 0 : Om.aborted)) throw new tO("Request timed out");
            throw Km
          } finally {
            clearTimeout(cm), null === Om || void 0 === Om || Om.removeEventListener("abort", gm)
          }
        }))()
      }
      getRetryAfterDelayMs(mm) {
        const xm = mm.headers.get("Retry-After");
        if (!xm) return;
        if (/^\d+$/.test(xm)) {
          const mm = 1e3 * Number(xm);
          return Number.isFinite(mm) ? mm : Number.POSITIVE_INFINITY
        }
        const Qm = this.getNow(),
          am = function(mm, xm) {
            const Qm = XO.exec(mm);
            if (Qm) {
              const [, mm, xm, am, Xm, Om, nm, gm] = Qm;
              return cO({
                weekday: gO.indexOf(mm),
                day: Number(xm),
                month: vO.indexOf(am),
                year: Number(Xm),
                hour: Number(Om),
                minute: Number(nm),
                second: Number(gm)
              })
            }
            const am = OO.exec(mm);
            if (am) {
              const [, mm, Qm, nm, gm, Ym, cm, Km] = am, ym = new Date(xm);
              if (Number.isNaN(ym.getTime())) return;
              const em = ym.getUTCFullYear();
              let Fm = 100 * Math.floor(em / 100) + Number(gm);
              Fm < em && (Fm += 100);
              const bm = vO.indexOf(nm),
                Vm = {
                  month: bm,
                  day: Number(Qm),
                  hour: Number(Ym),
                  minute: Number(cm),
                  second: Number(Km),
                  millisecond: 0
                },
                Dm = {
                  month: ym.getUTCMonth(),
                  day: ym.getUTCDate(),
                  hour: ym.getUTCHours(),
                  minute: ym.getUTCMinutes(),
                  second: ym.getUTCSeconds(),
                  millisecond: ym.getUTCMilliseconds()
                };
              return (Fm > em + 50 || Fm === em + 50 && (Om = Dm, ((Xm = Vm).month - Om.month || Xm.day - Om.day || Xm.hour - Om.hour || Xm.minute - Om.minute || Xm.second - Om.second || Xm.millisecond - Om.millisecond) > 0)) && (Fm -= 100), cO({
                weekday: YO.indexOf(mm),
                day: Number(Qm),
                month: bm,
                year: Fm,
                hour: Number(Ym),
                minute: Number(cm),
                second: Number(Km)
              })
            }
            var Xm, Om;
            const nm = nO.exec(mm);
            if (!nm) return;
            const [, gm, Ym, cm, Km, ym, em, Fm, bm] = nm;
            return cO({
              weekday: gO.indexOf(gm),
              day: Number(null !== cm && void 0 !== cm ? cm : Km),
              month: vO.indexOf(Ym),
              year: Number(bm),
              hour: Number(ym),
              minute: Number(em),
              second: Number(Fm)
            })
          }(xm, Qm);
        return null == am ? void 0 : Math.max(0, am - Qm)
      }
      reserveKeepalive(mm, xm) {
        if (!1 === xm || mm > 6e4 || uO + mm > 6e4 || PO >= 9) return {
          keepalive: !1,
          release: ix
        };
        uO += mm, PO++;
        let Qm = !1;
        return {
          keepalive: !0,
          release: () => {
            Qm || (Qm = !0, uO -= mm, PO--)
          }
        }
      }
      handleResponse(mm, xm) {
        202 === mm.status && "invalid" === mm.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), xm), mm.text().catch(ix)
      }
      isFetchNetworkError(mm) {
        return mm instanceof TypeError || mm instanceof tO || mm instanceof DOMException && "AbortError" === mm.name
      }
      compress(mm) {
        return Wa((function*() {
          const xm = [],
            Qm = new ReadableStream({
              start(xm) {
                xm.enqueue((new TextEncoder).encode(mm)), xm.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: mm,
              value: am
            } = yield Qm.read();
            if (mm) return new Blob(xm);
            xm.push(am)
          }
        }))()
      }
      extendFaroSession(mm, xm, Qm) {
        var am, Xm;
        const Om = mm.sessionTracking;
        if (!(null === Om || void 0 === Om ? void 0 : Om.enabled)) return void xm("Session expired.");
        const {
          fetchUserSession: nm,
          storeUserSession: gm
        } = Mx(Om), Ym = null === (am = this.metas.value.session) || void 0 === am ? void 0 : am.id, cm = null === (Xm = nm()) || void 0 === Xm ? void 0 : Xm.sessionId;
        Qm && Qm === Ym && Qm === cm ? (sx({
          fetchUserSession: nm,
          storeUserSession: gm
        })({
          forceSessionExtend: !0
        }), xm("Session expired; created new session.")) : xm("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const AO = () => {
      const mm = window.k6;
      return {
        k6: Kx({
          isK6Browser: !0
        }, (null === mm || void 0 === mm ? void 0 : mm.testRunId) && {
          testRunId: null === mm || void 0 === mm ? void 0 : mm.testRunId
        })
      }
    };
    let ZO, kO;

    function oO() {
      let {
        generatePageId: mm,
        initialPageMeta: xm
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Qm = location.href;
        return dm(mm) && ZO !== Qm && (ZO = Qm, kO = mm(location)), {
          page: Kx(Kx({
            url: Qm
          }, kO ? {
            id: kO
          } : {}), xm)
        }
      }
    }

    function SO() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mQ,
        xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Qm = jx;
      return xm > 0 && (Qm.error = xm >= 1 ? function() {
        for (var xm = arguments.length, am = new Array(xm), Xm = 0; Xm < xm; Xm++) am[Xm] = arguments[Xm];
        mm.error(`${Qm.prefix}\n`, ...am)
      } : ix, Qm.warn = xm >= 2 ? function() {
        for (var xm = arguments.length, am = new Array(xm), Xm = 0; Xm < xm; Xm++) am[Xm] = arguments[Xm];
        mm.warn(`${Qm.prefix}\n`, ...am)
      } : ix, Qm.info = xm >= 3 ? function() {
        for (var xm = arguments.length, am = new Array(xm), Xm = 0; Xm < xm; Xm++) am[Xm] = arguments[Xm];
        mm.info(`${Qm.prefix}\n`, ...am)
      } : ix, Qm.debug = xm >= 4 ? function() {
        for (var xm = arguments.length, am = new Array(xm), Xm = 0; Xm < xm; Xm++) am[Xm] = arguments[Xm];
        mm.debug(`${Qm.prefix}\n`, ...am)
      } : ix), Qm
    }
    const TO = "faro",
      rO = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      dO = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function sO(mm) {
      var xm, Qm, Xm, Om, nm, gm;
      const Ym = [],
        Km = SO(mm.unpatchedConsole, mm.internalLoggerLevel);
      mm.transports ? ((mm.url || mm.apiKey) && Km.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Ym.push(...mm.transports)) : mm.url ? Ym.push(new JO({
        url: mm.url,
        apiKey: mm.apiKey,
        requestCompression: mm.requestCompression
      })) : Km.error('either "url" or "transports" must be defined');
      const {
        dedupe: ym = !0,
        eventDomain: em = am,
        globalObjectKey: Fm = TO,
        instrumentations: bm = lX(),
        internalLoggerLevel: Vm = qx,
        isolate: Dm = !1,
        logArgsSerializer: um = GQ,
        metas: Pm = fO(mm),
        paused: tm = !1,
        preventGlobalExposure: Jm = !1,
        unpatchedConsole: Am = mQ,
        url: Zm,
        experimental: km
      } = mm, om = yO(mm, dO), Sm = null !== (xm = null === km || void 0 === km ? void 0 : km.trackNavigation) && void 0 !== xm && xm, Tm = {
        dataAttributeName: Ra(null !== (Qm = null === (Xm = mm.userActionsInstrumentation) || void 0 === Xm ? void 0 : Xm.dataAttributeName) && void 0 !== Qm ? Qm : za),
        excludeItem: null === (Om = mm.userActionsInstrumentation) || void 0 === Om ? void 0 : Om.excludeItem,
        initialActivityTimeout: Ha(null === (nm = mm.userActionsInstrumentation) || void 0 === nm ? void 0 : nm.initialActivityTimeout, 100, (mm => Km.warn(mm)))
      };
      return Kx(Kx({}, om), {}, {
        batching: Kx(Kx({}, rO), mm.batching),
        dedupe: ym,
        globalObjectKey: Fm,
        instrumentations: GO(bm, mm),
        internalLoggerLevel: Vm,
        isolate: Dm,
        logArgsSerializer: um,
        metas: Pm,
        parseStacktrace: VQ,
        paused: tm,
        preventGlobalExposure: Jm,
        transports: Ym,
        unpatchedConsole: Am,
        eventDomain: em,
        ignoreUrls: [...null !== (gm = mm.ignoreUrls) && void 0 !== gm ? gm : [], ...Zm ? [Zm] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Kx(Kx(Kx({}, cm), mm.sessionTracking), hO({
          trackGeolocation: mm.trackGeolocation,
          sessionTracking: mm.sessionTracking
        })),
        userActionsInstrumentation: Tm,
        experimental: {
          trackNavigation: Sm
        }
      })
    }

    function GO(mm, xm) {
      let {
        experimental: Qm
      } = xm;
      var am;
      const Xm = null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.trackNavigation) && void 0 !== am && am;
      return mm.filter((mm => !("@grafana/faro-web-sdk:instrumentation-navigation" === mm.name && !Xm)))
    }

    function fO(mm) {
      var xm, Qm, am;
      const {
        page: Xm,
        generatePageId: Om
      } = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.pageTracking) && void 0 !== xm ? xm : {}, nm = [qX, zX, oO({
        generatePageId: Om,
        initialPageMeta: Xm
      }), ...null !== (Qm = mm.metas) && void 0 !== Qm ? Qm : [], CX];
      return rm(null === (am = window) || void 0 === am ? void 0 : am.k6) ? [...nm, AO] : nm
    }

    function hO(mm) {
      let {
        trackGeolocation: xm,
        sessionTracking: Qm
      } = mm;
      var am;
      const Xm = {};
      return Sm(xm) && (Xm.geoLocationTrackingEnabled = xm), qm(Xm) ? {} : {
        session: Kx(Kx({}, null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.session) && void 0 !== am ? am : {}), {}, {
          overrides: Xm
        })
      }
    }
    const UO = new WeakSet;

    function NO(mm) {
      return UO.add(mm), mm
    }

    function wO(mm, xm) {
      if (mm.capture) return NO(mm.capture(xm));
      const Qm = NO(mm.value);
      return null === xm || void 0 === xm || xm(), Qm
    }

    function IO(mm) {
      const xm = `__faroBundleId_${mm}`,
        Qm = null === Km || void 0 === Km ? void 0 : Km[xm];
      if ("string" === typeof Qm && "" !== Qm) return Qm;
      const am = "undefined" !== typeof window ? window[xm] : void 0;
      return "string" === typeof am && "" !== am ? am : void 0
    }

    function EO(mm) {
      var xm, Qm;
      const am = mm.config.app.name,
        Xm = am ? function(mm) {
          return null === Km || void 0 === Km ? void 0 : Km[`__faroGitHash_${mm}`]
        }(am) : void 0,
        Om = {
          sdk: {
            version: aQ,
            name: "faro"
          },
          app: Hx({
            bundleId: am && IO(am)
          }, void 0 !== Xm ? {
            gitHash: Xm
          } : {})
        },
        nm = null === (xm = mm.config.sessionTracking) || void 0 === xm ? void 0 : xm.session;
      nm && mm.api.setSession(nm), mm.config.app && (Om.app = Hx(Hx({}, mm.config.app), Om.app)), mm.config.user && (Om.user = mm.config.user), mm.config.view && (Om.view = mm.config.view), mm.metas.add(Om, ...null !== (Qm = mm.config.metas) && void 0 !== Qm ? Qm : [])
    }
    var BO = class {
      constructor(mm, xm) {
        var Qm, am;
        this.signalBuffer = [], this.itemLimit = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.itemLimit) && void 0 !== Qm ? Qm : 50, this.sendTimeout = null !== (am = null === xm || void 0 === xm ? void 0 : xm.sendTimeout) && void 0 !== am ? am : 250, this.paused = (null === xm || void 0 === xm ? void 0 : xm.paused) || !1, this.sendFn = mm, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(mm) {
        this.paused || (this.signalBuffer.push(mm), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(mm) {
        const xm = new Map;
        return mm.forEach((mm => {
          const Qm = JSON.stringify(mm.meta);
          let am = xm.get(Qm);
          am = void 0 === am ? [mm] : [...am, mm], xm.set(Qm, am)
        })), Array.from(xm.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const mm = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(mm).forEach(this.sendFn)
        } catch (xm) {
          throw this.signalBuffer = [...mm, ...this.signalBuffer], this.trimBufferToLimit(), xm
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function pO(mm, xm, Qm, am) {
      var Xm;
      xm.debug("Initializing transports");
      const Om = [];
      let nm = [];
      const gm = mm => {
        let xm = mm;
        for (const am of nm) {
          const mm = xm.map(am).filter(Boolean);
          if (0 === mm.length) return [];
          xm = lO(mm, Qm)
        }
        return xm
      };
      let Ym;
      (null === (Xm = Qm.batching) || void 0 === Xm ? void 0 : Xm.enabled) && (Ym = new BO((mm => {
        const Qm = gm(mm);
        if (0 !== Qm.length)
          for (const am of Om) xm.debug(`Transporting item using ${am.name}\n`, Qm), am.isBatched() && am.send(Qm)
      }), {
        sendTimeout: Qm.batching.sendTimeout,
        itemLimit: Qm.batching.itemLimit,
        paused: Qm.paused
      }));
      return {
        add: function() {
          xm.debug("Adding transports");
          for (var Xm = arguments.length, nm = new Array(Xm), gm = 0; gm < Xm; gm++) nm[gm] = arguments[gm];
          nm.forEach((Xm => {
            xm.debug(`Adding "${Xm.name}" transport`), Om.some((mm => mm === Xm)) ? xm.warn(`Transport ${Xm.name} is already added`) : (Xm.unpatchedConsole = mm, Xm.internalLogger = xm, Xm.config = Qm, Xm.metas = am, Om.push(Xm))
          }))
        },
        addBeforeSendHooks: function() {
          xm.debug("Adding beforeSendHooks\n", nm);
          for (var mm = arguments.length, Qm = new Array(mm), am = 0; am < mm; am++) Qm[am] = arguments[am];
          Qm.forEach((mm => {
            mm && nm.push(mm)
          }))
        },
        getBeforeSendHooks: () => [...nm],
        execute: mm => {
          var Xm;
          if (!Qm.paused && px(am).shouldCapture()) {
            if (ym = mm.meta, !UO.has(ym)) {
              var nm, cm, Km;
              const xm = null === (nm = am.value.session) || void 0 === nm ? void 0 : nm.id,
                Xm = wO(am);
              if (Qm.paused) return;
              const Om = Hx({}, mm.meta);
              (null === (cm = Om.session) || void 0 === cm ? void 0 : cm.id) === xm && (null === (Km = Xm.session) || void 0 === Km ? void 0 : Km.id) !== xm && (void 0 === Xm.session ? delete Om.session : Om.session = Xm.session), mm = Hx(Hx({}, mm), {}, {
                meta: NO(Om)
              })
            }
            var ym;
            (null === (Xm = Qm.batching) || void 0 === Xm ? void 0 : Xm.enabled) && (null === Ym || void 0 === Ym || Ym.addItem(mm)), (mm => {
              var am;
              if ((null === (am = Qm.batching) || void 0 === am ? void 0 : am.enabled) && Om.every((mm => mm.isBatched()))) return;
              const [Xm] = gm([mm]);
              if (void 0 !== Xm)
                for (const gm of Om) {
                  var nm;
                  xm.debug(`Transporting item using ${gm.name}\n`, Xm), gm.isBatched() ? (null === (nm = Qm.batching) || void 0 === nm ? void 0 : nm.enabled) || gm.send([Xm]) : gm.send(Xm)
                }
            })(mm)
          }
        },
        isPaused: () => Qm.paused,
        pause: () => {
          xm.debug("Pausing transports"), null === Ym || void 0 === Ym || Ym.pause(), Qm.paused = !0
        },
        remove: function() {
          xm.debug("Removing transports");
          for (var mm = arguments.length, Qm = new Array(mm), am = 0; am < mm; am++) Qm[am] = arguments[am];
          Qm.forEach((mm => {
            xm.debug(`Removing "${mm.name}" transport`);
            const Qm = Om.indexOf(mm); - 1 !== Qm ? Om.splice(Qm, 1) : xm.warn(`Transport "${mm.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var mm = arguments.length, Qm = new Array(mm), am = 0; am < mm; am++) Qm[am] = arguments[am];
          xm.debug("Removing beforeSendHooks"), nm = nm.filter((mm => !Qm.includes(mm)))
        },
        get transports() {
          return [...Om]
        },
        unpause: () => {
          xm.debug("Unpausing transports"), null === Ym || void 0 === Ym || Ym.start(), Qm.paused = !1
        }
      }
    }

    function lO(mm, xm) {
      if (xm.preserveOriginalError)
        for (const Qm of mm) "exception" === Qm.type && delete Qm.payload.originalError;
      return mm
    }
    let MO = mQ;

    function iO(mm) {
      var xm;
      return MO = null !== (xm = mm.unpatchedConsole) && void 0 !== xm ? xm : MO, MO
    }
    let WO, jO = jx;

    function qO(mm, xm) {
      return jO = SO(mm, xm.internalLoggerLevel), jO
    }

    function zO(mm) {
      let {
        internalLogger: xm,
        config: Qm,
        metas: am,
        transports: Xm,
        tracesApi: Om,
        userActionsApi: nm
      } = mm;
      var gm;
      xm.debug("Initializing exceptions API");
      let Ym = null;
      WO = null !== (gm = Qm.parseStacktrace) && void 0 !== gm ? gm : WO;
      const cm = mm => {
          xm.debug("Changing stacktrace parser"), WO = null !== mm && void 0 !== mm ? mm : WO
        },
        {
          ignoreErrors: Km = [],
          preserveOriginalError: ym
        } = Qm;
      return cm(Qm.parseStacktrace), {
        changeStacktraceParser: cm,
        getStacktraceParser: () => WO,
        pushError: function(mm) {
          let {
            skipDedupe: gm,
            stackFrames: cm,
            type: em,
            context: Fm,
            spanContext: bm,
            timestampOverwriteMs: Vm,
            originalError: Dm,
            fingerprint: um,
            fatal: Pm
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(mm, xm) {
              const {
                message: Qm,
                name: am,
                stack: Xm
              } = xm;
              return Om = mm, nm = Qm + " " + am + " " + Xm, Om.some((mm => Zm(mm) ? nm.includes(mm) : !!nm.match(mm)));
              var Om, nm
            }(Km, null !== Dm && void 0 !== Dm ? Dm : mm)) try {
            var tm, Jm;
            if (!px(am).shouldCapture()) return;
            const Km = wx(Hx(Hx({}, function(mm) {
                let xm = mm.cause;
                Im(xm) ? xm = mm.cause.toString() : null !== xm && (rm(mm.cause) || sm(mm.cause)) ? xm = Nx(mm.cause) : null != xm && (xm = mm.cause.toString());
                return null == xm ? {} : {
                  cause: xm
                }
              }(null !== Dm && void 0 !== Dm ? Dm : mm)), null !== Fm && void 0 !== Fm ? Fm : {})),
              Zm = Hx(Hx(Hx(Hx({
                type: em || mm.name || "Error",
                value: mm.message,
                timestamp: Vm ? Vx(Vm) : bx(),
                trace: bm ? {
                  trace_id: bm.traceId,
                  span_id: bm.spanId
                } : Om.getTraceContext()
              }, qm(Km) ? {} : {
                context: Km
              }), ym ? {
                originalError: Dm
              } : {}), um ? {
                fingerprint: um
              } : {}), void 0 !== Pm ? {
                fatal: Pm
              } : {});
            cm = null !== (tm = cm) && void 0 !== tm ? tm : mm.stack ? null === WO || void 0 === WO ? void 0 : WO(mm).frames : void 0, (null === cm || void 0 === cm ? void 0 : cm.length) && (Zm.stacktrace = {
              frames: cm
            });
            const km = {
              type: Zm.type,
              value: Zm.value,
              stacktrace: Zm.stacktrace,
              context: Zm.context,
              fingerprint: Zm.fingerprint,
              fatal: null !== (Jm = Zm.fatal) && void 0 !== Jm && Jm
            };
            if (!gm && Qm.dedupe && !Am(Ym) && Px(km, Ym)) return void xm.debug("Skipping error push because it is the same as the last one\n", Zm);
            const om = Ym,
              Sm = wO(am);
            if (Ym !== om && !gm && Qm.dedupe && Px(km, Ym)) return;
            Ym = km;
            const Tm = {
              meta: Sm,
              payload: Zm,
              type: "exception"
            };
            xm.debug("Pushing exception\n", Tm), ZX(nm.getActiveUserAction(), Tm) || Xm.execute(Tm)
          } catch (km) {
            xm.error("Error pushing event", km)
          }
        }
      }
    }

    function LO(mm, xm, Qm, am, Xm) {
      xm.debug("Initializing API");
      let Om = null;
      const nm = function(mm) {
          let {
            transports: xm,
            internalLogger: Qm,
            config: am,
            pushEvent: Xm
          } = mm;
          var Om;
          const nm = null === (Om = am.userActionsInstrumentation) || void 0 === Om ? void 0 : Om.excludeItem;
          let gm;
          const Ym = () => gm;
          return {
            startUserAction: (mm, am, Om) => {
              if (void 0 === Ym()) {
                const Qm = new JX({
                  name: mm,
                  transports: xm,
                  attributes: am,
                  trigger: (null === Om || void 0 === Om ? void 0 : Om.triggerName) || "faroApiCall",
                  importance: (null === Om || void 0 === Om ? void 0 : Om.importance) || PX.Normal,
                  trackUserActionsExcludeItem: nm,
                  pushEvent: Xm
                });
                return Qm.filter((mm => [3, 2].includes(mm))).first().subscribe((() => {
                  gm = void 0
                })), AX.notify({
                  type: uX,
                  userAction: Qm,
                  initialActivityTimeout: null === Om || void 0 === Om ? void 0 : Om.initialActivityTimeout
                }), gm = Qm, gm
              }
              Qm.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Ym
          }
        }({
          transports: Xm,
          config: Qm,
          internalLogger: xm,
          pushEvent: (mm, Qm, am, Xm) => {
            Om ? Om(mm, Qm, am, Xm) : xm.warn("pushEventImpl is not initialized. Event dropped:", {
              name: mm,
              attributes: Qm,
              domain: am,
              options: Xm
            })
          }
        }),
        gm = function(mm, xm, Qm, am, Xm) {
          let Om;
          return xm.debug("Initializing traces API"), {
            getOTEL: () => Om,
            getTraceContext: () => {
              const mm = null === Om || void 0 === Om ? void 0 : Om.trace.getSpanContext(Om.context.active());
              return mm ? {
                trace_id: mm.traceId,
                span_id: mm.spanId
              } : void 0
            },
            initOTEL: (mm, Qm) => {
              xm.debug("Initializing OpenTelemetry"), Om = {
                trace: mm,
                context: Qm
              }
            },
            isOTELInitialized: () => !!Om,
            pushTraces: mm => {
              try {
                if (!px(am).shouldCapture()) return;
                const Qm = {
                  type: "trace",
                  payload: mm,
                  meta: wO(am)
                };
                xm.debug("Pushing trace\n", Qm), Xm.execute(Qm)
              } catch (Qm) {
                xm.error("Error pushing trace\n", Qm)
              }
            }
          }
        }(0, xm, 0, am, Xm),
        Ym = {
          unpatchedConsole: mm,
          internalLogger: xm,
          userActionsApi: nm,
          config: Qm,
          metas: am,
          transports: Xm,
          tracesApi: gm
        },
        cm = function(mm) {
          let {
            internalLogger: xm,
            config: Qm,
            metas: am,
            transports: Xm,
            tracesApi: Om,
            userActionsApi: nm
          } = mm, gm = null;
          return {
            pushEvent: function(mm, Ym, cm) {
              let {
                skipDedupe: Km,
                spanContext: ym,
                timestampOverwriteMs: em,
                customPayloadTransformer: Fm = mm => mm
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!px(am).shouldCapture()) return;
                const bm = wx(Ym),
                  Vm = Fm({
                    name: mm,
                    domain: null !== cm && void 0 !== cm ? cm : Qm.eventDomain,
                    attributes: qm(bm) ? void 0 : bm,
                    timestamp: em ? Vx(em) : bx(),
                    trace: ym ? {
                      trace_id: ym.traceId,
                      span_id: ym.spanId
                    } : Om.getTraceContext()
                  }),
                  Dm = {
                    name: Vm.name,
                    attributes: Vm.attributes,
                    domain: Vm.domain
                  };
                if (!Km && Qm.dedupe && !Am(gm) && Px(Dm, gm)) return void xm.debug("Skipping event push because it is the same as the last one\n", Vm);
                const um = gm,
                  Pm = wO(am);
                if (gm !== um && !Km && Qm.dedupe && Px(Dm, gm)) return;
                gm = Dm;
                const tm = {
                  meta: Pm,
                  payload: Vm,
                  type: "event"
                };
                xm.debug("Pushing event\n", tm), ZX(nm.getActiveUserAction(), tm) || Xm.execute(tm)
              } catch (bm) {
                xm.error("Error pushing event", bm)
              }
            }
          }
        }(Ym);
      return Om = cm.pushEvent, Hx(Hx(Hx(Hx(Hx(Hx(Hx({}, gm), zO(Ym)), function(mm) {
        let xm, Qm, am, Xm, {
          internalLogger: Om,
          metas: nm
        } = mm;
        Om.debug("Initializing meta API");
        const gm = mm => {
            Qm && nm.remove(Qm), Qm = {
              user: mm
            }, nm.add(Qm)
          },
          Ym = (mm, Qm) => {
            var am;
            const Xm = null === Qm || void 0 === Qm ? void 0 : Qm.overrides,
              Om = Xm ? {
                overrides: Hx(Hx({}, null === xm || void 0 === xm || null === (am = xm.session) || void 0 === am ? void 0 : am.overrides), Xm)
              } : {};
            xm && nm.remove(xm), xm = {
              session: Hx(Hx({}, qm(mm) ? void 0 : mm), Om)
            }, nm.add(xm)
          },
          cm = (mm, xm) => {
            px(nm).notifySessionUpdate({
              type: "replace",
              session: mm,
              overrides: null === xm || void 0 === xm ? void 0 : xm.overrides
            }), Ym(mm, xm)
          },
          Km = () => nm.value.session,
          ym = () => nm.value.page;
        return {
          setUser: gm,
          resetUser: gm,
          setSession: cm,
          resetSession: cm,
          getSession: Km,
          setView: (mm, xm) => {
            var Qm;
            if ((null === xm || void 0 === xm ? void 0 : xm.overrides) && (px(nm).notifySessionUpdate({
                type: "overrides",
                overrides: xm.overrides
              }), Ym(Km(), {
                overrides: xm.overrides
              })), (null === am || void 0 === am || null === (Qm = am.view) || void 0 === Qm ? void 0 : Qm.name) === (null === mm || void 0 === mm ? void 0 : mm.name)) return;
            const Xm = am;
            am = {
              view: mm
            }, nm.add(am), Xm && nm.remove(Xm)
          },
          getView: () => nm.value.view,
          setPage: mm => {
            var xm;
            const Qm = Zm(mm) ? Hx(Hx({}, null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.page) && void 0 !== xm ? xm : ym()), {}, {
              id: mm
            }) : mm;
            Xm && nm.remove(Xm), Xm = {
              page: Qm
            }, nm.add(Xm)
          },
          getPage: ym
        }
      }(Ym)), function(mm) {
        let {
          internalLogger: xm,
          config: Qm,
          metas: am,
          transports: Xm,
          tracesApi: Om,
          userActionsApi: nm
        } = mm;
        var gm;
        xm.debug("Initializing logs API");
        let Ym = null;
        const cm = null !== (gm = Qm.logArgsSerializer) && void 0 !== gm ? gm : GQ;
        return {
          pushLog: function(mm) {
            let {
              context: gm,
              level: Km,
              skipDedupe: ym,
              spanContext: em,
              timestampOverwriteMs: Fm
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!px(am).shouldCapture()) return;
              const bm = wx(gm),
                Vm = {
                  message: cm(mm),
                  level: null !== Km && void 0 !== Km ? Km : "log",
                  context: qm(bm) ? void 0 : bm,
                  timestamp: Fm ? Vx(Fm) : bx(),
                  trace: em ? {
                    trace_id: em.traceId,
                    span_id: em.spanId
                  } : Om.getTraceContext()
                },
                Dm = {
                  message: Vm.message,
                  level: Vm.level,
                  context: Vm.context
                };
              if (!ym && Qm.dedupe && !Am(Ym) && Px(Dm, Ym)) return void xm.debug("Skipping log push because it is the same as the last one\n", Vm);
              const um = Ym,
                Pm = wO(am);
              if (Ym !== um && !ym && Qm.dedupe && Px(Dm, Ym)) return;
              Ym = Dm;
              const tm = {
                type: "log",
                payload: Vm,
                meta: Pm
              };
              xm.debug("Pushing log\n", tm), ZX(nm.getActiveUserAction(), tm) || Xm.execute(tm)
            } catch (bm) {
              xm.error("Error pushing log\n", bm)
            }
          }
        }
      }(Ym)), function(mm) {
        let {
          internalLogger: xm,
          config: Qm,
          metas: am,
          transports: Xm,
          tracesApi: Om,
          userActionsApi: nm
        } = mm;
        xm.debug("Initializing measurements API");
        let gm = null;
        return {
          pushMeasurement: function(mm) {
            let {
              skipDedupe: Ym,
              context: cm,
              spanContext: Km,
              timestampOverwriteMs: ym
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!px(am).shouldCapture()) return;
              const em = wx(cm),
                Fm = Hx(Hx({}, mm), {}, {
                  trace: Km ? {
                    trace_id: Km.traceId,
                    span_id: Km.spanId
                  } : Om.getTraceContext(),
                  timestamp: ym ? Vx(ym) : bx(),
                  context: qm(em) ? void 0 : em
                }),
                bm = {
                  type: Fm.type,
                  values: Fm.values,
                  context: Fm.context
                };
              if (!Ym && Qm.dedupe && !Am(gm) && Px(bm, gm)) return void xm.debug("Skipping measurement push because it is the same as the last one\n", Fm);
              const Vm = gm,
                Dm = wO(am);
              if (gm !== Vm && !Ym && Qm.dedupe && Px(bm, gm)) return;
              gm = bm;
              const um = {
                type: "measurement",
                payload: Fm,
                meta: Dm
              };
              xm.debug("Pushing measurement\n", um), ZX(nm.getActiveUserAction(), um) || Xm.execute(um)
            } catch (em) {
              xm.error("Error pushing measurement\n", em)
            }
          }
        }
      }(Ym)), cm), nm)
    }

    function CO(mm) {
      const xm = iO(mm),
        Qm = qO(xm, mm);
      if (bm() && !mm.isolate) return void Qm.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Qm.debug("Initializing");
      const am = function(mm, xm) {
          let Qm, am = [],
            Xm = [],
            Om = [],
            nm = 0,
            gm = 0;
          const Ym = () => am.reduce(((mm, xm) => Object.assign(mm, dm(xm) ? xm() : xm)), {}),
            cm = () => {
              if (Xm.length) {
                const mm = Ym();
                Xm.forEach((xm => xm(mm)))
              }
            };
          return {
            add: function() {
              for (var mm = arguments.length, Qm = new Array(mm), Xm = 0; Xm < mm; Xm++) Qm[Xm] = arguments[Xm];
              xm.debug("Adding metas\n", Qm), am.push(...Qm), cm()
            },
            remove: function() {
              for (var mm = arguments.length, Qm = new Array(mm), Xm = 0; Xm < mm; Xm++) Qm[Xm] = arguments[Xm];
              xm.debug("Removing metas\n", Qm), am = am.filter((mm => !Qm.includes(mm))), cm()
            },
            addListener: mm => {
              xm.debug("Adding metas listener\n", mm), Xm.push(mm)
            },
            removeListener: mm => {
              xm.debug("Removing metas listener\n", mm), Xm = Xm.filter((xm => xm !== mm))
            },
            capture: mm => {
              var xm;
              const am = void 0 !== Qm,
                Xm = null !== (xm = Qm) && void 0 !== xm ? xm : Om;
              am || (Qm = Xm, nm = 0, gm = Xm.length);
              try {
                for (; nm < gm;) {
                  const mm = Xm[nm++];
                  null === mm || void 0 === mm || mm()
                }
                const xm = NO(Ym());
                return null === mm || void 0 === mm || mm(), xm
              } finally {
                am || (Qm = void 0)
              }
            },
            addCaptureListener: mm => {
              Om.push(mm)
            },
            removeCaptureListener: mm => {
              Om = Om.filter((xm => xm !== mm))
            },
            get value() {
              return Ym()
            }
          }
        }(0, Qm),
        Xm = pO(xm, Qm, mm, am),
        Om = LO(xm, Qm, mm, am, Xm),
        nm = function(mm, xm, Qm, am, Xm, Om) {
          xm.debug("Initializing instrumentations");
          const nm = [];
          return {
            add: function() {
              xm.debug("Adding instrumentations");
              for (var gm = arguments.length, Ym = new Array(gm), cm = 0; cm < gm; cm++) Ym[cm] = arguments[cm];
              Ym.forEach((gm => {
                xm.debug(`Adding "${gm.name}" instrumentation`), nm.some((mm => mm.name === gm.name)) ? xm.warn(`Instrumentation ${gm.name} is already added`) : (gm.unpatchedConsole = mm, gm.internalLogger = xm, gm.config = Qm, gm.metas = am, gm.transports = Xm, gm.api = Om, nm.push(gm), gm.initialize())
              }))
            },
            get instrumentations() {
              return [...nm]
            },
            remove: function() {
              xm.debug("Removing instrumentations");
              for (var mm = arguments.length, Qm = new Array(mm), am = 0; am < mm; am++) Qm[am] = arguments[am];
              Qm.forEach((mm => {
                var Qm, am;
                xm.debug(`Removing "${mm.name}" instrumentation`);
                const Xm = nm.reduce(((xm, Qm, am) => null === xm && Qm.name === mm.name ? am : null), null);
                null !== Xm ? (null === (Qm = (am = nm[Xm]).destroy) || void 0 === Qm || Qm.call(am), nm.splice(Xm, 1)) : xm.warn(`Instrumentation "${mm.name}" is not added`)
              }))
            }
          }
        }(xm, Qm, mm, am, Xm, Om),
        gm = Dm(xm, Qm, mm, am, Xm, Om, nm);
      return EO(gm),
        function(mm) {
          mm.transports.add(...mm.config.transports), mm.transports.addBeforeSendHooks(mm.config.beforeSend)
        }(gm),
        function(mm) {
          mm.instrumentations.add(...mm.config.instrumentations)
        }(gm), gm
    }

    function RO(mm) {
      const xm = sO(mm);
      if (xm) return CO(xm)
    }
  },
  11184: function(mm, xm, Qm) {
    var am;
    ! function(Xm, Om) {
      var nm = "function",
        gm = "undefined",
        Ym = "object",
        cm = "string",
        Km = "major",
        ym = "model",
        em = "name",
        Fm = "type",
        bm = "vendor",
        Vm = "version",
        Dm = "architecture",
        um = "console",
        Pm = "mobile",
        tm = "tablet",
        Jm = "smarttv",
        Am = "wearable",
        Zm = "embedded",
        km = "Amazon",
        om = "Apple",
        Sm = "ASUS",
        Tm = "BlackBerry",
        rm = "Browser",
        dm = "Chrome",
        sm = "Firefox",
        Gm = "Google",
        fm = "Honor",
        hm = "Huawei",
        Um = "LG",
        Nm = "Microsoft",
        wm = "Motorola",
        Im = "Nvidia",
        Em = "OnePlus",
        Bm = "Opera",
        pm = "OPPO",
        lm = "Samsung",
        Mm = "Sharp",
        im = "Sony",
        Wm = "Xiaomi",
        jm = "Zebra",
        qm = "Facebook",
        zm = "Chromium OS",
        Lm = "Mac OS",
        Cm = " Browser",
        Rm = function(mm) {
          for (var xm = {}, Qm = 0; Qm < mm.length; Qm++) xm[mm[Qm].toUpperCase()] = mm[Qm];
          return xm
        },
        Hm = function(mm, xm) {
          return typeof mm === cm && -1 !== mx(xm).indexOf(mx(mm))
        },
        mx = function(mm) {
          return mm.toLowerCase()
        },
        xx = function(mm, xm) {
          if (typeof mm === cm) return mm = mm.replace(/^\s\s*/, ""), typeof xm === gm ? mm : mm.substring(0, 500)
        },
        Qx = function(mm, xm) {
          for (var Qm, am, Xm, gm, cm, Km, ym = 0; ym < xm.length && !cm;) {
            var em = xm[ym],
              Fm = xm[ym + 1];
            for (Qm = am = 0; Qm < em.length && !cm && em[Qm];)
              if (cm = em[Qm++].exec(mm))
                for (Xm = 0; Xm < Fm.length; Xm++) Km = cm[++am], typeof(gm = Fm[Xm]) === Ym && gm.length > 0 ? 2 === gm.length ? typeof gm[1] == nm ? this[gm[0]] = gm[1].call(this, Km) : this[gm[0]] = gm[1] : 3 === gm.length ? typeof gm[1] !== nm || gm[1].exec && gm[1].test ? this[gm[0]] = Km ? Km.replace(gm[1], gm[2]) : Om : this[gm[0]] = Km ? gm[1].call(this, Km, gm[2]) : Om : 4 === gm.length && (this[gm[0]] = Km ? gm[3].call(this, Km.replace(gm[1], gm[2])) : Om) : this[gm] = Km || Om;
            ym += 2
          }
        },
        ax = function(mm, xm) {
          for (var Qm in xm)
            if (typeof xm[Qm] === Ym && xm[Qm].length > 0) {
              for (var am = 0; am < xm[Qm].length; am++)
                if (Hm(xm[Qm][am], mm)) return "?" === Qm ? Om : Qm
            } else if (Hm(xm[Qm], mm)) return "?" === Qm ? Om : Qm;
          return xm.hasOwnProperty("*") ? xm["*"] : mm
        },
        Xx = {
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
        Ox = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Vm, [em, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Vm, [em, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [em, Vm],
            [/opios[\/ ]+([\w\.]+)/i],
            [Vm, [em, Bm + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Vm, [em, Bm + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Vm, [em, Bm]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Vm, [em, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Vm, [em, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [em, Vm],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Vm, [em, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Vm, [em, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Vm, [em, "UC" + rm]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Vm, [em, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Vm, [em, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Vm, [em, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Vm, [em, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Vm, [em, "Smart Lenovo " + rm]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [em, /(.+)/, "$1 Secure " + rm], Vm
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Vm, [em, sm + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Vm, [em, Bm + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Vm, [em, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Vm, [em, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Vm, [em, Bm + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Vm, [em, "MIUI" + Cm]],
            [/fxios\/([\w\.-]+)/i],
            [Vm, [em, sm]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Vm, [em, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [em, /(.+)/, "$1Browser"], Vm
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [em, /(.+)/, "$1" + Cm], Vm
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Vm, [em, lm + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Vm, [em, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [em, "Sogou Mobile"], Vm
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [em, Vm],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [em],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Vm, em],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [em, qm], Vm
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [em, Vm],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Vm, [em, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Vm, [em, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Vm, [em, dm + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [em, dm + " WebView"], Vm
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Vm, [em, "Android " + rm]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [em, Vm],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Vm, [em, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Vm, em],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [em, [Vm, ax, {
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
            [em, Vm],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [em, "Netscape"], Vm
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [em, Vm],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Vm, [em, sm + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [em, [Vm, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [em, [Vm, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Dm, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Dm, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Dm, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Dm, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Dm, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Dm, /ower/, "", mx]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Dm, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Dm, mx]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [ym, [bm, lm],
              [Fm, tm]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [ym, [bm, lm],
              [Fm, Pm]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [ym, [bm, om],
              [Fm, Pm]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [ym, [bm, om],
              [Fm, tm]
            ],
            [/(macintosh);/i],
            [ym, [bm, om]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [ym, [bm, Mm],
              [Fm, Pm]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [ym, [bm, fm],
              [Fm, tm]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [ym, [bm, fm],
              [Fm, Pm]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [ym, [bm, hm],
              [Fm, tm]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [ym, [bm, hm],
              [Fm, Pm]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [ym, /_/g, " "],
              [bm, Wm],
              [Fm, tm]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [ym, /_/g, " "],
              [bm, Wm],
              [Fm, Pm]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [ym, [bm, pm],
              [Fm, Pm]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [ym, [bm, ax, {
                OnePlus: ["304", "403", "203"],
                "*": pm
              }],
              [Fm, tm]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [ym, [bm, "Vivo"],
              [Fm, Pm]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [ym, [bm, "Realme"],
              [Fm, Pm]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [ym, [bm, wm],
              [Fm, Pm]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [ym, [bm, wm],
              [Fm, tm]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [ym, [bm, Um],
              [Fm, tm]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [ym, [bm, Um],
              [Fm, Pm]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [ym, [bm, "Lenovo"],
              [Fm, tm]
            ],
            [/(nokia) (t[12][01])/i],
            [bm, ym, [Fm, tm]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [ym, /_/g, " "],
              [Fm, Pm],
              [bm, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [ym, [bm, Gm],
              [Fm, tm]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [ym, [bm, Gm],
              [Fm, Pm]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [ym, [bm, im],
              [Fm, Pm]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [ym, "Xperia Tablet"],
              [bm, im],
              [Fm, tm]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [ym, [bm, Em],
              [Fm, Pm]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [ym, [bm, km],
              [Fm, tm]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [ym, /(.+)/g, "Fire Phone $1"],
              [bm, km],
              [Fm, Pm]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [ym, bm, [Fm, tm]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [ym, [bm, Tm],
              [Fm, Pm]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [ym, [bm, Sm],
              [Fm, tm]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [ym, [bm, Sm],
              [Fm, Pm]
            ],
            [/(nexus 9)/i],
            [ym, [bm, "HTC"],
              [Fm, tm]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [bm, [ym, /_/g, " "],
              [Fm, Pm]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [ym, [bm, "TCL"],
              [Fm, tm]
            ],
            [/(itel) ((\w+))/i],
            [
              [bm, mx], ym, [Fm, ax, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [ym, [bm, "Acer"],
              [Fm, tm]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [ym, [bm, "Meizu"],
              [Fm, Pm]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [ym, [bm, "Ulefone"],
              [Fm, Pm]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [ym, [bm, "Energizer"],
              [Fm, Pm]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [ym, [bm, "Cat"],
              [Fm, Pm]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [ym, [bm, "Smartfren"],
              [Fm, Pm]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [ym, [bm, "Nothing"],
              [Fm, Pm]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [ym, [bm, "Archos"],
              [Fm, tm]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [ym, [bm, "Archos"],
              [Fm, Pm]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [bm, ym, [Fm, tm]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [bm, ym, [Fm, Pm]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [bm, ym, [Fm, tm]],
            [/(surface duo)/i],
            [ym, [bm, Nm],
              [Fm, tm]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [ym, [bm, "Fairphone"],
              [Fm, Pm]
            ],
            [/(u304aa)/i],
            [ym, [bm, "AT&T"],
              [Fm, Pm]
            ],
            [/\bsie-(\w*)/i],
            [ym, [bm, "Siemens"],
              [Fm, Pm]
            ],
            [/\b(rct\w+) b/i],
            [ym, [bm, "RCA"],
              [Fm, tm]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [ym, [bm, "Dell"],
              [Fm, tm]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [ym, [bm, "Verizon"],
              [Fm, tm]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [ym, [bm, "Barnes & Noble"],
              [Fm, tm]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [ym, [bm, "NuVision"],
              [Fm, tm]
            ],
            [/\b(k88) b/i],
            [ym, [bm, "ZTE"],
              [Fm, tm]
            ],
            [/\b(nx\d{3}j) b/i],
            [ym, [bm, "ZTE"],
              [Fm, Pm]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [ym, [bm, "Swiss"],
              [Fm, Pm]
            ],
            [/\b(zur\d{3}) b/i],
            [ym, [bm, "Swiss"],
              [Fm, tm]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [ym, [bm, "Zeki"],
              [Fm, tm]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [bm, "Dragon Touch"], ym, [Fm, tm]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [ym, [bm, "Insignia"],
              [Fm, tm]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [ym, [bm, "NextBook"],
              [Fm, tm]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [bm, "Voice"], ym, [Fm, Pm]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [bm, "LvTel"], ym, [Fm, Pm]
            ],
            [/\b(ph-1) /i],
            [ym, [bm, "Essential"],
              [Fm, Pm]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [ym, [bm, "Envizen"],
              [Fm, tm]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [ym, [bm, "MachSpeed"],
              [Fm, tm]
            ],
            [/\btu_(1491) b/i],
            [ym, [bm, "Rotor"],
              [Fm, tm]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [ym, [bm, Im],
              [Fm, tm]
            ],
            [/(sprint) (\w+)/i],
            [bm, ym, [Fm, Pm]],
            [/(kin\.[onetw]{3})/i],
            [
              [ym, /\./g, " "],
              [bm, Nm],
              [Fm, Pm]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [ym, [bm, jm],
              [Fm, tm]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [ym, [bm, jm],
              [Fm, Pm]
            ],
            [/smart-tv.+(samsung)/i],
            [bm, [Fm, Jm]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [ym, /^/, "SmartTV"],
              [bm, lm],
              [Fm, Jm]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [bm, Um],
              [Fm, Jm]
            ],
            [/(apple) ?tv/i],
            [bm, [ym, om + " TV"],
              [Fm, Jm]
            ],
            [/crkey/i],
            [
              [ym, dm + "cast"],
              [bm, Gm],
              [Fm, Jm]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [ym, [bm, km],
              [Fm, Jm]
            ],
            [/(shield \w+ tv)/i],
            [ym, [bm, Im],
              [Fm, Jm]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [ym, [bm, Mm],
              [Fm, Jm]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [ym, [bm, im],
              [Fm, Jm]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [ym, [bm, Wm],
              [Fm, Jm]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [bm, ym, [Fm, Jm]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [bm, xx],
              [ym, xx],
              [Fm, Jm]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [ym, [Fm, Jm]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Fm, Jm]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [bm, ym, [Fm, um]],
            [/droid.+; (shield)( bui|\))/i],
            [ym, [bm, Im],
              [Fm, um]
            ],
            [/(playstation \w+)/i],
            [ym, [bm, im],
              [Fm, um]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [ym, [bm, Nm],
              [Fm, um]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [ym, [bm, lm],
              [Fm, Am]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [bm, ym, [Fm, Am]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [ym, [bm, pm],
              [Fm, Am]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [ym, [bm, om],
              [Fm, Am]
            ],
            [/(opwwe\d{3})/i],
            [ym, [bm, Em],
              [Fm, Am]
            ],
            [/(moto 360)/i],
            [ym, [bm, wm],
              [Fm, Am]
            ],
            [/(smartwatch 3)/i],
            [ym, [bm, im],
              [Fm, Am]
            ],
            [/(g watch r)/i],
            [ym, [bm, Um],
              [Fm, Am]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [ym, [bm, jm],
              [Fm, Am]
            ],
            [/droid.+; (glass) \d/i],
            [ym, [bm, Gm],
              [Fm, Am]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [bm, ym, [Fm, Am]],
            [/; (quest( \d| pro)?)/i],
            [ym, [bm, qm],
              [Fm, Am]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [bm, [Fm, Zm]],
            [/(aeobc)\b/i],
            [ym, [bm, km],
              [Fm, Zm]
            ],
            [/(homepod).+mac os/i],
            [ym, [bm, om],
              [Fm, Zm]
            ],
            [/windows iot/i],
            [
              [Fm, Zm]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [ym, [Fm, Pm]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [ym, [Fm, tm]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Fm, tm]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Fm, Pm]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [ym, [bm, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Vm, [em, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [em, Vm],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Vm, [em, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [em, Vm],
            [/ladybird\//i],
            [
              [em, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Vm, em]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [em, Vm],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [em, [Vm, ax, Xx]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Vm, ax, Xx],
              [em, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Vm, /_/g, "."],
              [em, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [em, Lm],
              [Vm, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Vm, em],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [em, /(.+)/, "$1 Touch"], Vm
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [em, Vm],
            [/\(bb(10);/i],
            [Vm, [em, Tm]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Vm, [em, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Vm, [em, sm + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Vm, [em, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Vm, [em, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Vm, [em, dm + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [em, zm], Vm
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [em, Vm],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [em, "Solaris"], Vm
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [em, Vm]
          ]
        },
        nx = function(mm, xm) {
          if (typeof mm === Ym && (xm = mm, mm = Om), !(this instanceof nx)) return new nx(mm, xm).getResult();
          var Qm = typeof Xm !== gm && Xm.navigator ? Xm.navigator : Om,
            am = mm || (Qm && Qm.userAgent ? Qm.userAgent : ""),
            um = Qm && Qm.userAgentData ? Qm.userAgentData : Om,
            Jm = xm ? function(mm, xm) {
              var Qm = {};
              for (var am in mm) xm[am] && xm[am].length % 2 === 0 ? Qm[am] = xm[am].concat(mm[am]) : Qm[am] = mm[am];
              return Qm
            }(Ox, xm) : Ox,
            Am = Qm && Qm.userAgent == am;
          return this.getBrowser = function() {
            var mm, xm = {};
            return xm[em] = Om, xm[Vm] = Om, Qx.call(xm, am, Jm.browser), xm[Km] = typeof(mm = xm[Vm]) === cm ? mm.replace(/[^\d\.]/g, "").split(".")[0] : Om, Am && Qm && Qm.brave && typeof Qm.brave.isBrave == nm && (xm[em] = "Brave"), xm
          }, this.getCPU = function() {
            var mm = {};
            return mm[Dm] = Om, Qx.call(mm, am, Jm.cpu), mm
          }, this.getDevice = function() {
            var mm = {};
            return mm[bm] = Om, mm[ym] = Om, mm[Fm] = Om, Qx.call(mm, am, Jm.device), Am && !mm[Fm] && um && um.mobile && (mm[Fm] = Pm), Am && "Macintosh" == mm[ym] && Qm && typeof Qm.standalone !== gm && Qm.maxTouchPoints && Qm.maxTouchPoints > 2 && (mm[ym] = "iPad", mm[Fm] = tm), mm
          }, this.mD = function() {
            var mm = {};
            return mm[em] = Om, mm[Vm] = Om, Qx.call(mm, am, Jm.engine), mm
          }, this.getOS = function() {
            var mm = {};
            return mm[em] = Om, mm[Vm] = Om, Qx.call(mm, am, Jm.os), Am && !mm[em] && um && um.platform && "Unknown" != um.platform && (mm[em] = um.platform.replace(/chrome os/i, zm).replace(/macos/i, Lm)), mm
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.mD(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return am
          }, this.setUA = function(mm) {
            return am = typeof mm === cm && mm.length > 500 ? xx(mm, 500) : mm, this
          }, this.setUA(am), this
        };
      nx.VERSION = "1.0.41", nx.BROWSER = Rm([em, Vm, Km]), nx.CPU = Rm([Dm]), nx.DEVICE = Rm([ym, bm, Fm, um, Pm, Jm, tm, Am, Zm]), nx.ENGINE = nx.OS = Rm([em, Vm]), typeof xm !== gm ? (mm.exports && (xm = mm.exports = nx), xm.UAParser = nx) : Qm.amdO ? (am = function() {
        return nx
      }.call(xm, Qm, xm, mm)) === Om || (mm.exports = am) : typeof Xm !== gm && (Xm.UAParser = nx);
      var gx = typeof Xm !== gm && (Xm.jQuery || Xm.Zepto);
      if (gx && !gx.ua) {
        var Yx = new nx;
        gx.ua = Yx.getResult(), gx.ua.get = function() {
          return Yx.getUA()
        }, gx.ua.set = function(mm) {
          Yx.setUA(mm);
          var xm = Yx.getResult();
          for (var Qm in xm) gx.ua[Qm] = xm[Qm]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);