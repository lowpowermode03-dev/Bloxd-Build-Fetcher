export const id = 41;
export const ids = [41];
export const modules = {
  10717: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BaseExtension: () => rB,
      BaseInstrumentation: () => BB,
      BaseTransport: () => ES,
      CSPInstrumentation: () => PS,
      ConsoleInstrumentation: () => pB,
      ConsoleTransport: () => SN,
      EVENT_CLICK: () => Xr,
      EVENT_NAVIGATION: () => Qr,
      EVENT_ROUTE_CHANGE: () => cr,
      EVENT_SESSION_EXTEND: () => jr,
      EVENT_SESSION_RESUME: () => Or,
      EVENT_SESSION_START: () => hr,
      EVENT_VIEW_CHANGED: () => wr,
      ErrorsInstrumentation: () => sB,
      FetchTransport: () => wN,
      InternalLoggerLevel: () => or,
      LogLevel: () => XB,
      MAX_SESSION_PERSISTENCE_TIME: () => Yt,
      NavigationInstrumentation: () => qS,
      Observable: () => ZB,
      PerformanceInstrumentation: () => vk,
      PersistentSessionsManager: () => Tr,
      SESSION_EXPIRATION_TIME: () => Nt,
      SESSION_INACTIVITY_TIME: () => gt,
      STORAGE_KEY: () => St,
      SessionInstrumentation: () => SB,
      TransportItemType: () => tN,
      UserActionInstrumentation: () => jS,
      UserActionState: () => WS,
      VERSION: () => kB,
      ViewInstrumentation: () => VB,
      VolatileSessionsManager: () => ur,
      WebVitalsInstrumentation: () => ak,
      allLogLevels: () => wB,
      browserMeta: () => vS,
      buildStackFrame: () => NB,
      captureMetas: () => TN,
      createInternalLogger: () => cN,
      createPromiseBuffer: () => MN,
      createSession: () => GS,
      deepEqual: () => Zr,
      defaultEventDomain: () => kt,
      defaultExceptionType: () => PB,
      defaultGlobalObjectKey: () => bN,
      defaultInternalLoggerLevel: () => Hr,
      defaultLogLevel: () => QB,
      faro: () => it,
      genShortID: () => Kr,
      getCurrentTimestamp: () => ir,
      getDataFromSafariExtensions: () => UB,
      getIgnoreUrls: () => vt,
      getInternalFaroFromGlobalObject: () => nt,
      getStackFramesFromError: () => iB,
      getTransportBody: () => kN,
      getUrlFromResource: () => Gt,
      getWebInstrumentations: () => zS,
      globalObject: () => dt,
      initializeFaro: () => EN,
      internalGlobalObjectKey: () => xt,
      isArray: () => mt,
      isBoolean: () => jt,
      isDomError: () => Jt,
      isDomException: () => At,
      isElement: () => zt,
      isElementDefined: () => qt,
      isEmpty: () => Ht,
      isError: () => Tt,
      isErrorDefined: () => Vt,
      isErrorEvent: () => ut,
      isEvent: () => Ct,
      isEventDefined: () => st,
      isFunction: () => bt,
      isInstanceOf: () => Zt,
      isInt: () => Ot,
      isInternalFaroOnGlobalObject: () => Mt,
      isMap: () => ot,
      isMapDefined: () => lt,
      isNull: () => Qt,
      isNumber: () => ht,
      isObject: () => ct,
      isPrimitive: () => pt,
      isRegExp: () => yt,
      isString: () => wt,
      isSymbol: () => Pt,
      isSyntheticEvent: () => et,
      isThenable: () => Ft,
      isToString: () => Kt,
      isTypeof: () => ft,
      isUndefined: () => Xt,
      makeCoreConfig: () => FN,
      noop: () => lr,
      osMeta: () => IS,
      parseStacktrace: () => WB,
      sdkMeta: () => RS,
      setInternalFaroOnGlobalObject: () => Ut,
      transportItemTypeToBodyKey: () => rN,
      unknownString: () => CB,
      userActionDataAttribute: () => Ik,
      userActionTimeoutDataAttribute: () => Gk
    });
    const kt = "browser",
      St = "com.grafana.faro.session",
      Nt = 144e5,
      gt = 9e5,
      Lt = 1e3,
      Yt = gt,
      Dt = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Yt
      };
    const dt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Bt.g ? Bt.g : "undefined" !== typeof self ? self : void 0;
    const xt = "_faroInternal";

    function nt() {
      return dt[xt]
    }

    function Ut(tt) {
      tt.config.isolate ? tt.internalLogger.debug("Skipping registering internal Faro instance on global object") : (tt.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(dt, xt, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: tt
      }))
    }

    function Mt() {
      return xt in dt
    }
    let it = {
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

    function Wt(tt, rt, Bt, kt, St, Nt, gt) {
      return rt.debug("Initializing Faro"), it = {
          api: Nt,
          config: Bt,
          instrumentations: gt,
          internalLogger: rt,
          metas: kt,
          pause: St.pause,
          transports: St,
          unpatchedConsole: tt,
          unpause: St.unpause
        }, Ut(it),
        function(tt) {
          if (tt.config.preventGlobalExposure) tt.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (tt.internalLogger.debug(`Registering public faro reference in the global scope using "${tt.config.globalObjectKey}" key`), tt.config.globalObjectKey in dt) return void tt.internalLogger.warn(`Skipping global registration due to key "${tt.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(dt, tt.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: tt
            })
          }
        }(it), it
    }

    function ft(tt, rt) {
      return typeof tt === rt
    }

    function Kt(tt, rt) {
      return Object.prototype.toString.call(tt) === `[object ${rt}]`
    }

    function Zt(tt, rt) {
      try {
        return tt instanceof rt
      } catch (Bt) {
        return !1
      }
    }
    const Xt = tt => ft(tt, "undefined"),
      Qt = tt => ft(tt, "null"),
      wt = tt => ft(tt, "string"),
      ht = tt => ft(tt, "number") && !isNaN(tt) || ft(tt, "bigint"),
      Ot = tt => ht(tt) && Number.isInteger(tt),
      jt = tt => ft(tt, "boolean"),
      Pt = tt => ft(tt, "symbol"),
      ct = tt => !Qt(tt) && ft(tt, "object"),
      bt = tt => ft(tt, "function"),
      mt = tt => Kt(tt, "Array"),
      yt = tt => Kt(tt, "RegExp"),
      Ft = tt => bt(null === tt || void 0 === tt ? void 0 : tt.then),
      pt = tt => !ct(tt) && !bt(tt),
      st = "undefined" !== typeof Event,
      Ct = tt => st && Zt(tt, Event),
      Vt = "undefined" !== typeof Error,
      Tt = tt => Vt && Zt(tt, Error),
      ut = tt => Kt(tt, "ErrorEvent"),
      Jt = tt => Kt(tt, "DOMError"),
      At = tt => Kt(tt, "DOMException"),
      qt = "undefined" !== typeof Element,
      zt = tt => qt && Zt(tt, Element),
      lt = "undefined" !== typeof Map,
      ot = tt => lt && Zt(tt, Map),
      et = tt => ct(tt) && "nativeEvent" in tt && "preventDefault" in tt && "stopPropagation" in tt;

    function Ht(tt) {
      return null == tt || (mt(tt) || wt(tt) ? 0 === tt.length : !!ct(tt) && 0 === Object.keys(tt).length)
    }

    function vt() {
      return it.transports.transports.flatMap((tt => tt.getIgnoreUrls()))
    }

    function It() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return vt().some((rt => tt && null != tt.match(rt)))
    }

    function Gt(tt) {
      return wt(tt) ? tt : tt instanceof URL ? tt.href : !Ht(tt) && bt(null === tt || void 0 === tt ? void 0 : tt.toString) ? tt.toString() : void 0
    }
    const Rt = "sessionStorage",
      Et = "localStorage";

    function tr(tt) {
      try {
        let rt;
        rt = window[tt];
        const Bt = "__faro_storage_test__";
        return rt.setItem(Bt, Bt), rt.removeItem(Bt), !0
      } catch (Bt) {
        var rt;
        return null === (rt = it.internalLogger) || void 0 === rt || rt.info(`Web storage of type ${tt} is not available. Reason: ${Bt}`), !1
      }
    }

    function rr(tt, rt) {
      return gr(rt) ? window[rt].getItem(tt) : null
    }

    function Br(tt, rt, Bt) {
      if (gr(Bt)) try {
        window[Bt].setItem(tt, rt)
      } catch (kt) {}
    }

    function kr(tt, rt) {
      gr(rt) && window[rt].removeItem(tt)
    }
    const Sr = tr(Et),
      Nr = tr(Rt);

    function gr(tt) {
      return tt === Et ? Sr : tt === Rt && Nr
    }

    function Lr(tt) {
      return Lr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Lr(tt)
    }

    function Yr(tt) {
      var rt = function(tt, rt) {
        if ("object" != Lr(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Lr(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Lr(rt) ? rt : rt + ""
    }

    function Dr(tt, rt, Bt) {
      return (rt = Yr(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function dr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function xr(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? dr(Object(Bt), !0).forEach((function(rt) {
          Dr(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : dr(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function nr() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : it;
      var rt, Bt, kt;
      const St = tt.config.sessionTracking,
        Nt = null !== (rt = null !== (Bt = null === St || void 0 === St || null === (kt = St.sampler) || void 0 === kt ? void 0 : kt.call(St, {
          metas: tt.metas.value
        })) && void 0 !== Bt ? Bt : null === St || void 0 === St ? void 0 : St.samplingRate) && void 0 !== rt ? rt : 1,
        gt = "number" === typeof Nt ? function(tt) {
          return Math.min(1, Math.max(0, tt))
        }(Nt) : 0;
      if (!(gt > 0)) return !1;
      if (1 === gt) return !0;
      try {
        const tt = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === tt || void 0 === tt ? void 0 : tt.getRandomValues)) {
          const rt = new Uint32Array(1);
          return tt.getRandomValues(rt), rt[0] / Math.pow(2, 32) < gt
        }
      } catch (Lt) {}
      return Math.random() < gt
    }

    function Ur() {
      return Date.now()
    }

    function Mr() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function ir() {
      return (new Date).toISOString()
    }

    function Wr(tt) {
      return new Date(tt).toISOString()
    }
    const fr = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Kr() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const rt = new Uint32Array(tt),
        Bt = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Bt || void 0 === Bt ? void 0 : Bt.getRandomValues) Bt.getRandomValues(rt);
      else
        for (let St = 0; St < tt; St++) rt[St] = Math.floor(4294967296 * Math.random());
      let kt = "";
      for (let St = 0; St < tt; St++) kt += fr[rt[St] % 59];
      return kt
    }

    function Zr(tt, rt) {
      if (tt === rt) return !0;
      if (ft(tt, "number") && isNaN(tt)) return ft(rt, "number") && isNaN(rt);
      const Bt = mt(tt),
        kt = mt(rt);
      if (Bt !== kt) return !1;
      if (Bt && kt) {
        const Bt = tt.length;
        if (Bt !== rt.length) return !1;
        for (let kt = Bt; 0 !== kt--;)
          if (!Zr(tt[kt], rt[kt])) return !1;
        return !0
      }
      const St = ct(tt),
        Nt = ct(rt);
      if (St !== Nt) return !1;
      if (tt && rt && St && Nt) {
        const Bt = Object.keys(tt),
          kt = Object.keys(rt);
        if (Bt.length !== kt.length) return !1;
        for (let tt of Bt)
          if (!kt.includes(tt)) return !1;
        for (let St of Bt)
          if (!Zr(tt[St], rt[St])) return !1;
        return !0
      }
      return !1
    }
    const Xr = "click",
      Qr = "navigation",
      wr = "view_changed",
      hr = "session_start",
      Or = "session_resume",
      jr = "session_extend",
      Pr = "service_name_override",
      cr = "route_change";

    function br() {
      let {
        sessionId: tt,
        started: rt,
        lastActivity: Bt,
        isSampled: kt = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, St = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : it;
      var Nt;
      const gt = Ur(),
        Lt = null === (Nt = St.config) || void 0 === Nt || null === (Nt = Nt.sessionTracking) || void 0 === Nt ? void 0 : Nt.generateSessionId;
      return null == tt && (tt = "function" === typeof Lt ? Lt() : Kr()), {
        sessionId: tt,
        lastActivity: null !== Bt && void 0 !== Bt ? Bt : gt,
        started: null !== rt && void 0 !== rt ? rt : gt,
        isSampled: kt
      }
    }

    function mr(tt) {
      if (null == tt) return !1;
      const rt = Ur();
      return rt - tt.started < 144e5 && rt - tt.lastActivity < gt
    }

    function yr(tt) {
      let {
        fetchUserSession: rt,
        storeUserSession: Bt,
        adoptSession: kt,
        updateInterval: St = 0
      } = tt, Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : it, Yt = 0;
      return function() {
        let {
          forceSessionExtend: tt = !1,
          refreshActivity: Dt = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var dt, xt;
        if (!rt || !Bt) return;
        const nt = Ur();
        if (!tt && nt < Yt && Yt - nt <= St) return;
        const Ut = Lt.config.sessionTracking,
          Mt = null === Ut || void 0 === Ut ? void 0 : Ut.persistent;
        if (Mt && !Sr || !Mt && !Nr) return;
        const it = rt();
        if (Yt = Math.min(nt + St, (null !== (dt = null === it || void 0 === it ? void 0 : it.started) && void 0 !== dt ? dt : nt) + Nt, (null !== (xt = null === it || void 0 === it ? void 0 : it.lastActivity) && void 0 !== xt ? xt : nt) + gt), !1 === tt && mr(it)) {
          var Wt;
          Dt && Bt(xr(xr({}, it), {}, {
            lastActivity: nt
          }));
          const tt = null === (Wt = Lt.metas.value.session) || void 0 === Wt ? void 0 : Wt.id;
          null != kt && null != it.sessionMeta && it.sessionId !== tt && kt(it.sessionMeta)
        } else {
          var ft, Kt, Zt;
          let tt = pr(br({
            isSampled: nr(Lt)
          }, Lt), it, Lt);
          Yt = nt + St, Bt(tt), null === (ft = Lt.api) || void 0 === ft || ft.setSession(tt.sessionMeta), null === Ut || void 0 === Ut || null === (Kt = Ut.onSessionChange) || void 0 === Kt || Kt.call(Ut, null !== (Zt = null === it || void 0 === it ? void 0 : it.sessionMeta) && void 0 !== Zt ? Zt : null, tt.sessionMeta)
        }
      }
    }

    function Fr(tt) {
      let rt, {
          fetchUserSession: Bt,
          storeUserSession: kt,
          updateInterval: St = 0
        } = tt,
        Nt = 0;
      return tt => {
        const gt = Ur();
        if (tt === rt && gt < Nt && Nt - gt <= St) return;
        rt = tt, Nt = gt + St;
        const Lt = Bt();
        (null === Lt || void 0 === Lt ? void 0 : Lt.sessionId) === tt && mr(Lt) && kt(xr(xr({}, Lt), {}, {
          lastActivity: gt
        }))
      }
    }

    function pr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : it;
      var kt, St, Nt, gt, Lt, Yt;
      const Dt = xr(xr({}, tt), {}, {
          sessionMeta: {
            id: tt.sessionId,
            attributes: sr(xr(xr(xr({}, null === (kt = Bt.config.sessionTracking) || void 0 === kt || null === (kt = kt.session) || void 0 === kt ? void 0 : kt.attributes), null !== (St = null === (Nt = Bt.metas.value.session) || void 0 === Nt ? void 0 : Nt.attributes) && void 0 !== St ? St : {}), {}, {
              isSampled: tt.isSampled.toString()
            }))
          }
        }),
        dt = null !== (gt = null === (Lt = Bt.metas.value.session) || void 0 === Lt ? void 0 : Lt.overrides) && void 0 !== gt ? gt : null === rt || void 0 === rt || null === (Yt = rt.sessionMeta) || void 0 === Yt ? void 0 : Yt.overrides;
      Ht(dt) || (Dt.sessionMeta.overrides = dt);
      const xt = null === rt || void 0 === rt ? void 0 : rt.sessionId;
      return null != xt && (Dt.sessionMeta.attributes.previousSession = xt), Dt
    }

    function ar(tt) {
      let {
        fetchUserSession: rt,
        storeUserSession: Bt
      } = tt, kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : it, St = !1;
      return function(tt) {
        if (St) return;
        const Nt = tt.session,
          gt = rt();
        let Lt = null === Nt || void 0 === Nt ? void 0 : Nt.id;
        const Yt = null === Nt || void 0 === Nt ? void 0 : Nt.attributes,
          Dt = null === Nt || void 0 === Nt ? void 0 : Nt.overrides,
          dt = null === gt || void 0 === gt ? void 0 : gt.sessionMeta,
          xt = null === dt || void 0 === dt ? void 0 : dt.overrides,
          nt = !!Dt && !Zr(Dt, xt),
          Ut = !!Yt && !Zr(Yt, null === dt || void 0 === dt ? void 0 : dt.attributes);
        if (Nt && Lt !== (null === gt || void 0 === gt ? void 0 : gt.sessionId) || Ut || nt) {
          var Mt, it;
          const tt = null != gt && Lt === gt.sessionId,
            rt = pr(tt ? gt : br({
              sessionId: Lt,
              isSampled: nr(kt)
            }, kt), gt, kt),
            Nt = null === gt || void 0 === gt || null === (Mt = gt.sessionMeta) || void 0 === Mt || null === (Mt = Mt.attributes) || void 0 === Mt ? void 0 : Mt.previousSession;
          tt && null != Nt && Nt !== rt.sessionId && (rt.sessionMeta.attributes.previousSession = Nt), (null === (it = rt.sessionMeta.attributes) || void 0 === it ? void 0 : it.previousSession) === rt.sessionId && delete rt.sessionMeta.attributes.previousSession, Bt(rt),
            function(tt, rt) {
              let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var St, Nt, gt;
              if (!rt) return;
              const Lt = Bt.serviceName,
                Yt = null !== (St = null !== (Nt = kt.serviceName) && void 0 !== Nt ? Nt : null === (gt = tt.metas.value.app) || void 0 === gt ? void 0 : gt.name) && void 0 !== St ? St : "";
              Lt && Lt !== Yt && tt.api.pushEvent(Pr, {
                serviceName: Lt,
                previousServiceName: Yt
              })
            }(kt, nt, Dt, xt), St = !0;
          try {
            kt.api.setSession(rt.sessionMeta)
          } finally {
            St = !1
          }
        }
      }
    }

    function sr(tt) {
      const rt = {};
      for (const Bt of Object.keys(tt)) {
        const kt = tt[Bt];
        void 0 !== kt && (rt[Bt] = kt)
      }
      return rt
    }

    function Cr() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== tt && void 0 !== tt ? tt : {}, function() {
        const tt = new WeakSet;
        return function(rt, Bt) {
          if (ct(Bt) && null !== Bt) {
            if (tt.has(Bt)) return null;
            tt.add(Bt)
          }
          return Bt
        }
      }())
    }

    function Vr() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const rt = {};
      for (const [Bt, kt] of Object.entries(tt)) rt[Bt] = ct(kt) && null !== kt ? Cr(kt) : String(kt);
      return rt
    }
    var Tr = class tt {
      constructor() {
        var rt = this;
        let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : it;
        this.context = Bt, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = tt => {
          this.adopting = !0;
          try {
            var rt;
            null === (rt = this.context.api) || void 0 === rt || rt.setSession(tt)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: tt = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return rt.updateUserSession({
            refreshActivity: tt
          })
        }, this.recordActivity = Fr({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Lt
        }), this.updateUserSession = yr({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Lt
        }, Bt), this.init()
      }
      static removeUserSession() {
        kr(St, tt.storageTypeLocal)
      }
      static storeUserSession(rt) {
        Br(St, Cr(rt), tt.storageTypeLocal)
      }
      static fetchUserSession() {
        const rt = rr(St, tt.storageTypeLocal);
        return rt ? JSON.parse(rt) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var tt;
            this.updateSession({
              refreshActivity: !1
            });
            const rt = null === (tt = this.context.api) || void 0 === tt || null === (tt = tt.getSession()) || void 0 === tt ? void 0 : tt.id;
            rt && this.recordActivity(rt)
          }
        })), this.context.metas.addListener(ar({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession
        }, this.context))
      }
    };
    Tr.storageTypeLocal = Et;
    var ur = class tt {
      constructor() {
        var rt = this;
        let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : it;
        this.context = Bt, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: tt = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return rt.updateUserSession({
            refreshActivity: tt
          })
        }, this.recordActivity = Fr({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Lt
        }), this.updateUserSession = yr({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Lt
        }, Bt), this.init()
      }
      static removeUserSession() {
        kr(St, tt.storageTypeSession)
      }
      static storeUserSession(rt) {
        Br(St, Cr(rt), tt.storageTypeSession)
      }
      static fetchUserSession() {
        const rt = rr(St, tt.storageTypeSession);
        return rt ? JSON.parse(rt) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var tt;
            this.updateSession({
              refreshActivity: !1
            });
            const rt = null === (tt = this.context.api) || void 0 === tt || null === (tt = tt.getSession()) || void 0 === tt ? void 0 : tt.id;
            rt && this.recordActivity(rt)
          }
        })), this.context.metas.addListener(ar({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession
        }, this.context))
      }
    };
    ur.storageTypeSession = Rt;
    const Jr = new WeakMap;

    function Ar(tt) {
      let rt = Jr.get(tt);
      if (!rt) {
        let Bt = [],
          kt = [];
        rt = {
          addSessionUpdateListener: tt => {
            Bt.push(tt)
          },
          removeSessionUpdateListener: tt => {
            Bt = Bt.filter((rt => rt !== tt))
          },
          notifySessionUpdate: tt => {
            Bt.forEach((rt => rt(tt)))
          },
          shouldCapture: () => kt.every((tt => tt())),
          addCaptureFilter: tt => {
            kt.push(tt)
          },
          removeCaptureFilter: tt => {
            kt = kt.filter((rt => rt !== tt))
          }
        }, Jr.set(tt, rt)
      }
      return rt
    }
    var qr = class {
      constructor(tt, rt, Bt) {
        this.metas = tt, this.transports = rt, this.onActivate = Bt, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = tt => {
          var rt, Bt, kt;
          const St = this.pending;
          var Nt, gt;
          if ("overrides" === tt.type) return void(this.pending = {
            reset: null !== (Nt = null === St || void 0 === St ? void 0 : St.reset) && void 0 !== Nt && Nt,
            inheritOverrides: null === (gt = null === St || void 0 === St ? void 0 : St.inheritOverrides) || void 0 === gt || gt,
            session: xr(xr({}, null === St || void 0 === St ? void 0 : St.session), {}, {
              overrides: xr(xr({}, null === St || void 0 === St ? void 0 : St.session.overrides), tt.overrides)
            })
          });
          const Lt = tt.session,
            Yt = Ht(Lt) || null != Lt && "id" in Lt && !Lt.id,
            Dt = null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.overrides) && void 0 !== rt ? rt : null === St || void 0 === St ? void 0 : St.session.overrides;
          this.pending = {
            reset: Yt || !(null === Lt || void 0 === Lt ? void 0 : Lt.id) && null !== (Bt = null === St || void 0 === St ? void 0 : St.reset) && void 0 !== Bt && Bt,
            inheritOverrides: !(!tt.overrides && void 0 !== (null === Lt || void 0 === Lt ? void 0 : Lt.overrides)) && (null === (kt = null === St || void 0 === St ? void 0 : St.inheritOverrides) || void 0 === kt || kt),
            session: {
              id: null === Lt || void 0 === Lt ? void 0 : Lt.id,
              attributes: (null === Lt || void 0 === Lt ? void 0 : Lt.attributes) && xr({}, Lt.attributes),
              overrides: tt.overrides ? xr(xr({}, null === St || void 0 === St ? void 0 : St.session.overrides), tt.overrides) : Dt && xr({}, Dt)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var tt, rt;
        this.waiting = !0, Ar(this.metas).addSessionUpdateListener(this.recordUpdate), Ar(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (tt = (rt = this.metas).addCaptureListener) || void 0 === tt || tt.call(rt, this.activate), this.activate()
      }
      destroy() {
        var tt, rt;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Ar(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (tt = (rt = this.metas).removeCaptureListener) || void 0 === tt || tt.call(rt, this.activate), Ar(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function zr(tt) {
      return (null === tt || void 0 === tt ? void 0 : tt.persistent) ? Tr : ur
    }

    function lr() {}
    let or = function(tt) {
      return tt[tt.OFF = 0] = "OFF", tt[tt.ERROR = 1] = "ERROR", tt[tt.WARN = 2] = "WARN", tt[tt.INFO = 3] = "INFO", tt[tt.VERBOSE = 4] = "VERBOSE", tt
    }({});
    const er = {
        debug: lr,
        error: lr,
        info: lr,
        prefix: "Faro",
        warn: lr
      },
      Hr = 1;

    function vr(tt) {
      return vr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, vr(tt)
    }

    function Ir(tt) {
      var rt = function(tt, rt) {
        if ("object" != vr(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != vr(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == vr(rt) ? rt : rt + ""
    }

    function Gr(tt, rt, Bt) {
      return (rt = Ir(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Rr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Er(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Rr(Object(Bt), !0).forEach((function(rt) {
          Gr(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Rr(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }
    const tB = Er({}, console);
    var rB = class {
        constructor() {
          this.unpatchedConsole = tB, this.internalLogger = er, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          this.internalLogger.debug(`${this.name}\n`, ...rt)
        }
        logInfo() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          this.internalLogger.info(`${this.name}\n`, ...rt)
        }
        logWarn() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          this.internalLogger.warn(`${this.name}\n`, ...rt)
        }
        logError() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          this.internalLogger.error(`${this.name}\n`, ...rt)
        }
      },
      BB = class extends rB {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const kB = "2.12.1";
    var SB = class extends BB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = kB, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(tt) {
        var rt;
        const Bt = tt.session;
        if (Bt && Bt.id !== (null === (rt = this.notifiedSession) || void 0 === rt ? void 0 : rt.id)) {
          var kt;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Bt);
          if (this.notifiedSession && this.notifiedSession.id === (null === (kt = Bt.attributes) || void 0 === kt ? void 0 : kt.previousSession)) return this.api.pushEvent(jr, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Bt);
          this.notifiedSession = Bt, this.api.pushEvent(hr, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(tt, rt, Bt) {
        const kt = null === Bt || void 0 === Bt ? void 0 : Bt.session;
        let St, Nt, gt = tt.fetchUserSession();
        if (rt.persistent && rt.maxSessionPersistenceTime && gt) {
          const tt = Ur();
          gt.lastActivity < tt - rt.maxSessionPersistenceTime && (Tr.removeUserSession(), gt = null)
        }
        const Lt = mr(gt);
        if ((null === Bt || void 0 === Bt ? void 0 : Bt.reset) || !Lt || (null === kt || void 0 === kt ? void 0 : kt.id) && kt.id !== (null === gt || void 0 === gt ? void 0 : gt.sessionId)) {
          var Yt, Dt, dt, xt, nt, Ut;
          Nt = br({
            sessionId: (null === Bt || void 0 === Bt ? void 0 : Bt.reset) ? void 0 : null !== (Yt = null === kt || void 0 === kt ? void 0 : kt.id) && void 0 !== Yt ? Yt : null === (Dt = rt.session) || void 0 === Dt ? void 0 : Dt.id,
            isSampled: nr(this)
          }, this);
          const tt = Nt.sessionId,
            Mt = Bt && Lt ? null === gt || void 0 === gt || null === (dt = gt.sessionMeta) || void 0 === dt ? void 0 : dt.overrides : void 0,
            it = Mt ? xr(xr({}, null === (xt = rt.session) || void 0 === xt ? void 0 : xt.overrides), Mt) : null === (nt = rt.session) || void 0 === nt ? void 0 : nt.overrides;
          Nt.sessionMeta = xr({
            id: tt,
            attributes: xr({
              isSampled: Nt.isSampled.toString()
            }, null === (Ut = rt.session) || void 0 === Ut ? void 0 : Ut.attributes)
          }, it ? {
            overrides: it
          } : {}), St = hr
        } else {
          var Mt, it;
          const tt = null === gt || void 0 === gt ? void 0 : gt.sessionId;
          Nt = br({
            sessionId: tt,
            isSampled: gt.isSampled || !1,
            started: null === gt || void 0 === gt ? void 0 : gt.started
          }, this);
          const Bt = null === gt || void 0 === gt ? void 0 : gt.sessionMeta,
            kt = xr(xr({}, null === (Mt = rt.session) || void 0 === Mt ? void 0 : Mt.overrides), null === Bt || void 0 === Bt ? void 0 : Bt.overrides);
          Nt.sessionMeta = xr(xr({}, rt.session), {}, {
            id: tt,
            attributes: xr(xr(xr({}, null === (it = rt.session) || void 0 === it ? void 0 : it.attributes), null === Bt || void 0 === Bt ? void 0 : Bt.attributes), {}, {
              isSampled: Nt.isSampled.toString()
            }),
            overrides: kt
          }), St = Or
        }
        var Wt;
        if (kt && (Nt.sessionMeta = xr(xr({}, Nt.sessionMeta), {}, {
            attributes: xr(xr(xr({}, null === (Wt = Nt.sessionMeta) || void 0 === Wt ? void 0 : Wt.attributes), kt.attributes), {}, {
              isSampled: Nt.isSampled.toString()
            })
          }), kt.overrides)) {
          const tt = (null === Bt || void 0 === Bt ? void 0 : Bt.inheritOverrides) ? xr(xr({}, Nt.sessionMeta.overrides), kt.overrides) : kt.overrides;
          Object.keys(tt).length > 0 ? Nt.sessionMeta.overrides = tt : delete Nt.sessionMeta.overrides
        }
        return {
          initialSession: Nt,
          lifecycleType: St
        }
      }
      registerBeforeSendHook(tt) {
        var rt;
        this.beforeSendHook = rt => {
          var Bt, kt;
          const St = null === (Bt = rt.meta.session) || void 0 === Bt ? void 0 : Bt.id;
          St && !this.transports.isPaused() && tt(St);
          const Nt = null === (kt = rt.meta.session) || void 0 === kt ? void 0 : kt.attributes;
          if (Nt && "true" === (null === Nt || void 0 === Nt ? void 0 : Nt.isSampled)) {
            var gt;
            let tt = JSON.parse(JSON.stringify(rt));
            const Bt = null === (gt = tt.meta.session) || void 0 === gt ? void 0 : gt.attributes;
            var Lt;
            if (null === Bt || void 0 === Bt || delete Bt.isSampled, 0 === Object.keys(null !== Bt && void 0 !== Bt ? Bt : {}).length) null === (Lt = tt.meta.session) || void 0 === Lt || delete Lt.attributes;
            return tt
          }
          return null
        }, null === (rt = this.transports) || void 0 === rt || rt.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var tt;
        this.logDebug("init session instrumentation");
        const rt = document.prerendering;
        var Bt;
        if ((null === (tt = this.config.sessionTracking) || void 0 === tt ? void 0 : tt.enabled) && (rt || this.prerenderSession)) return null !== (Bt = this.prerenderSession) && void 0 !== Bt || (this.prerenderSession = new qr(this.metas, this.transports, (tt => {
          this.prerenderSession = void 0, this.initializeSession(tt)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(tt) {
        const rt = this.config.sessionTracking;
        if (null === rt || void 0 === rt ? void 0 : rt.enabled) {
          var Bt, kt;
          const St = zr(rt),
            Nt = new St(this);
          this.isAdoptingSession = Nt.isAdopting, this.registerBeforeSendHook(Nt.recordActivity);
          const {
            initialSession: gt,
            lifecycleType: Lt
          } = this.createInitialSession(St, rt, tt);
          St.storeUserSession(gt);
          const Yt = gt.sessionMeta;
          this.notifiedSession = Yt, this.api.setSession(Yt), this.captureListener = () => {
            this.transports.isPaused() || Nt.updateSession({
              refreshActivity: !1
            })
          }, null === (Bt = (kt = this.metas).addCaptureListener) || void 0 === Bt || Bt.call(kt, this.captureListener), Lt === hr && this.api.pushEvent(hr, {}, void 0, {
            skipDedupe: !0
          }), Lt === Or && this.api.pushEvent(Or, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var tt, rt, Bt;
        (null === (tt = this.prerenderSession) || void 0 === tt || tt.destroy(), this.captureListener) && (null === (rt = (Bt = this.metas).removeCaptureListener) || void 0 === rt || rt.call(Bt, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function NB(tt, rt, Bt, kt) {
      const St = {
        filename: tt || document.location.href,
        function: rt || "?"
      };
      return void 0 !== Bt && (St.lineno = Bt), void 0 !== kt && (St.colno = kt), St
    }
    const gB = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      LB = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      YB = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      DB = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      dB = "safari-extension",
      xB = "safari-web-extension",
      nB = /Minified React error #\d+;/i;

    function UB(tt, rt) {
      const Bt = null === tt || void 0 === tt ? void 0 : tt.includes(dB),
        kt = !Bt && (null === tt || void 0 === tt ? void 0 : tt.includes("safari-web-extension"));
      return Bt || kt ? [(null === tt || void 0 === tt ? void 0 : tt.includes("@")) ? tt.split("@")[0] : tt, Bt ? `${dB}:${rt}` : `${xB}:${rt}`] : [tt, rt]
    }
    const MB = 1024;

    function iB(tt) {
      let rt = [];
      tt.stacktrace ? rt = tt.stacktrace.split("\n").filter(((tt, rt) => rt % 2 === 0)) : tt.stack && (rt = tt.stack.split("\n"));
      const Bt = rt.reduce(((rt, Bt, kt) => {
        if (Bt.length > MB) return rt;
        let St, Nt, gt, Lt, Yt;
        if (St = gB.exec(Bt)) {
          if (Nt = St[1], gt = St[2], Lt = St[3], Yt = St[4], null === gt || void 0 === gt ? void 0 : gt.startsWith("eval")) {
            const tt = LB.exec(gt);
            tt && (gt = tt[1], Lt = tt[2], Yt = tt[3])
          }
          gt = (null === gt || void 0 === gt ? void 0 : gt.startsWith("address at ")) ? gt.substring(11) : gt, [Nt, gt] = UB(Nt, gt)
        } else if (St = YB.exec(Bt)) {
          if (Nt = St[1], gt = St[3], Lt = St[4], Yt = St[5], gt && gt.includes(" > eval")) {
            const tt = DB.exec(gt);
            tt && (Nt = Nt || "eval", gt = tt[1], Lt = tt[2])
          } else 0 === kt && !Yt && ht(tt.columnNumber) && (Yt = String(tt.columnNumber + 1));
          [Nt, gt] = UB(Nt, gt)
        }
        return (gt || Nt) && rt.push(NB(gt, Nt, Lt ? Number(Lt) : void 0, Yt ? Number(Yt) : void 0)), rt
      }), []);
      return nB.test(tt.message) ? Bt.slice(1) : Bt
    }

    function WB(tt) {
      return {
        frames: iB(tt)
      }
    }
    const fB = "http-request-start",
      KB = "http-request-end";
    var ZB = class tt {
      constructor() {
        this.subscribers = []
      }
      subscribe(tt) {
        return this.subscribers.push(tt), {
          unsubscribe: () => this.unsubscribe(tt)
        }
      }
      unsubscribe(tt) {
        this.subscribers = this.subscribers.filter((rt => rt !== tt))
      }
      notify(tt) {
        this.subscribers.forEach((rt => rt(tt)))
      }
      first() {
        const rt = new tt,
          Bt = tt => {
            rt.notify(tt), kt.unsubscribe()
          },
          kt = this.subscribe(Bt),
          St = rt.unsubscribe.bind(rt);
        return this.withUnsubscribeOverride(rt, St, Bt)
      }
      takeWhile(rt) {
        const Bt = new tt,
          kt = tt => {
            rt(tt) ? Bt.notify(tt) : Bt.unsubscribe(kt)
          };
        this.subscribe(kt);
        const St = Bt.unsubscribe.bind(Bt);
        return this.withUnsubscribeOverride(Bt, St, kt)
      }
      filter(rt) {
        const Bt = new tt,
          kt = tt => {
            rt(tt) && Bt.notify(tt)
          };
        this.subscribe(kt);
        const St = Bt.unsubscribe.bind(Bt);
        return this.withUnsubscribeOverride(Bt, St, kt)
      }
      merge() {
        const rt = new tt,
          Bt = [];
        for (var kt = arguments.length, St = new Array(kt), Nt = 0; Nt < kt; Nt++) St[Nt] = arguments[Nt];
        St.forEach((tt => {
          const kt = tt.subscribe((tt => {
            rt.notify(tt)
          }));
          Bt.push(kt)
        }));
        const gt = rt.unsubscribeAll.bind(rt);
        return rt.unsubscribe = () => {
          Bt.forEach((tt => tt.unsubscribe())), gt()
        }, rt
      }
      withUnsubscribeOverride(tt, rt, Bt) {
        return tt.unsubscribe = tt => {
          rt(tt), this.unsubscribe(Bt)
        }, tt
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let XB = function(tt) {
      return tt.TRACE = "trace", tt.DEBUG = "debug", tt.INFO = "info", tt.LOG = "log", tt.WARN = "warn", tt.ERROR = "error", tt
    }({});
    const QB = "log",
      wB = ["trace", "debug", "info", "log", "warn", "error"];
    let hB, OB = !1;
    const jB = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      PB = "Error",
      cB = tt => tt.map((tt => ct(tt) ? Cr(tt) : String(tt))).join(" ");

    function bB(tt) {
      let rt, Bt, kt, St, Nt = [];
      if (ut(tt) && tt.error) rt = tt.error.message, Bt = tt.error.name, Nt = iB(tt.error);
      else if ((kt = Jt(tt)) || At(tt)) {
        const {
          name: St,
          message: Nt
        } = tt;
        Bt = null !== St && void 0 !== St ? St : kt ? "DOMError" : "DOMException", rt = Nt ? `${Bt}: ${Nt}` : Bt
      } else Tt(tt) ? (Bt = tt.name, rt = tt.message, Nt = iB(tt)) : (ct(tt) || (St = Ct(tt))) && (Bt = St ? tt.constructor.name : void 0, rt = `Non-Error exception captured with keys: ${Object.keys(tt)}`);
      return [rt, Bt, Nt]
    }

    function mB(tt) {
      const [rt, Bt, kt, St, Nt] = tt;
      let gt, Lt, Yt = [];
      const Dt = wt(rt),
        dt = NB(Bt, "?", kt, St);
      return Nt || !Dt ? ([gt, Lt, Yt] = bB(null !== Nt && void 0 !== Nt ? Nt : rt), 0 === Yt.length && (Yt = [dt])) : Dt && ([gt, Lt] = function(tt) {
        var rt, Bt;
        const kt = tt.match(jB),
          St = null !== (rt = null === kt || void 0 === kt ? void 0 : kt[1]) && void 0 !== rt ? rt : PB;
        return [null !== (Bt = null === kt || void 0 === kt ? void 0 : kt[2]) && void 0 !== Bt ? Bt : tt, St]
      }(rt), Yt = [dt]), {
        value: gt,
        type: Lt,
        stackFrames: Yt
      }
    }

    function yB(tt, rt) {
      return Tt(tt[0]) ? mB(tt) : {
        value: rt(tt)
      }
    }
    const FB = tt => tt.map((tt => {
      try {
        return String(tt)
      } catch (rt) {
        return ""
      }
    })).join(" ");
    var pB = class tt extends BB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = kB, this.errorSerializer = FB
      }
      initialize() {
        var rt, Bt;
        const kt = this.config.consoleInstrumentation,
          St = (null === kt || void 0 === kt ? void 0 : kt.serializeErrors) || !!(null === kt || void 0 === kt ? void 0 : kt.errorSerializer);
        this.errorSerializer = St ? null !== (rt = null === kt || void 0 === kt ? void 0 : kt.errorSerializer) && void 0 !== rt ? rt : cB : FB;
        const Nt = null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.disabledLevels) && void 0 !== Bt ? Bt : tt.defaultDisabledLevels,
          gt = function(tt) {
            if (hB || (hB = new ZB), !OB) {
              const rt = null !== tt && void 0 !== tt ? tt : tB;
              wB.forEach((tt => {
                console[tt] = function() {
                  for (var Bt, kt = arguments.length, St = new Array(kt), Nt = 0; Nt < kt; Nt++) St[Nt] = arguments[Nt];
                  hB.notify({
                    type: "console",
                    level: tt,
                    args: St
                  }), null === (Bt = rt[tt]) || void 0 === Bt || Bt.apply(console, St)
                }
              })), OB = !0
            }
            return hB
          }(this.unpatchedConsole);
        this.subscription = gt.subscribe((rt => {
          let {
            level: Bt,
            args: St
          } = rt;
          if (!Nt.includes(Bt)) try {
            if (Bt !== XB.ERROR || (null === kt || void 0 === kt ? void 0 : kt.consoleErrorAsLog))
              if (Bt === XB.ERROR && (null === kt || void 0 === kt ? void 0 : kt.consoleErrorAsLog)) {
                const {
                  value: rt,
                  type: kt,
                  stackFrames: Nt
                } = yB(St, this.errorSerializer);
                this.api.pushLog(rt ? [tt.consoleErrorPrefix + rt] : St, {
                  level: Bt,
                  context: {
                    value: null !== rt && void 0 !== rt ? rt : "",
                    type: null !== kt && void 0 !== kt ? kt : "",
                    stackFrames: (null === Nt || void 0 === Nt ? void 0 : Nt.length) ? cB(Nt) : ""
                  }
                })
              } else this.api.pushLog(St, {
                level: Bt
              });
            else {
              const {
                value: rt,
                type: Bt,
                stackFrames: kt
              } = yB(St, this.errorSerializer);
              if (rt && !Bt && !kt) return void this.api.pushError(new Error(tt.consoleErrorPrefix + rt));
              this.api.pushError(new Error(tt.consoleErrorPrefix + rt), {
                type: Bt,
                stackFrames: kt
              })
            }
          } catch (gt) {
            this.logError(gt)
          }
        }))
      }
      destroy() {
        var tt;
        null === (tt = this.subscription) || void 0 === tt || tt.unsubscribe(), this.subscription = void 0
      }
    };
    pB.defaultDisabledLevels = [XB.DEBUG, XB.TRACE, XB.LOG], pB.consoleErrorPrefix = "console.error: ";
    const aB = [];
    var sB = class extends BB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = kB
      }
      initialize() {
        this.logDebug("Initializing"),
          function(tt) {
            const rt = window.onerror;
            window.onerror = function() {
              for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
              try {
                const {
                  value: rt,
                  type: Bt,
                  stackFrames: St
                } = mB(kt), Nt = kt[4];
                if (rt) {
                  const kt = {
                    type: Bt,
                    stackFrames: St
                  };
                  null != Nt && (kt.originalError = Nt), tt.pushError(new Error(rt), kt)
                }
              } finally {
                null === rt || void 0 === rt || rt.apply(window, kt)
              }
            }
          }(this.api),
          function(tt) {
            const rt = rt => {
              var Bt;
              let kt, St, Nt = rt;
              if (Nt.reason) Nt = rt.reason;
              else if (null === (Bt = rt.detail) || void 0 === Bt ? void 0 : Bt.reason) {
                var gt;
                Nt = null === (gt = rt.detail) || void 0 === gt ? void 0 : gt.reason
              }
              let Lt = [];
              pt(Nt) ? (kt = `Non-Error promise rejection captured with value: ${String(Nt)}`, St = "UnhandledRejection") : [kt, St, Lt] = bB(Nt), kt && tt.pushError(new Error(kt), {
                type: St,
                stackFrames: Lt
              })
            };
            window.addEventListener("unhandledrejection", rt), aB.push(rt)
          }(this.api)
      }
    };
    const CB = "unknown";
    var VB = class extends BB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = kB, this.waitingForActivation = !1, this.sendViewChangedEvent = tt => {
          var rt;
          if (this.waitingForActivation || document.prerendering) return;
          const Bt = tt.view;
          if (Bt && Bt.name !== (null === (rt = this.notifiedView) || void 0 === rt ? void 0 : rt.name)) {
            var kt, St, Nt;
            const tt = null !== (kt = null === (St = this.notifiedView) || void 0 === St ? void 0 : St.name) && void 0 !== kt ? kt : CB;
            this.notifiedView = Bt, this.api.pushEvent(wr, {
              fromView: tt,
              toView: null !== (Nt = Bt.name) && void 0 !== Nt ? Nt : CB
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
    class TB {
      t;
      o = 0;
      i = [];
      l(tt) {
        if (tt.hadRecentInput) return;
        const rt = this.i[0],
          Bt = this.i.at(-1);
        this.o && rt && Bt && tt.startTime - Bt.startTime < 1e3 && tt.startTime - rt.startTime < 5e3 ? (this.o += tt.value, this.i.push(tt)) : (this.o = tt.value, this.i = [tt]), this.t?.(tt)
      }
    }
    const uB = () => {
        const tt = performance.getEntriesByType("navigation")[0];
        if (tt && tt.responseStart > 0 && tt.responseStart < performance.now()) return tt
      },
      JB = tt => {
        if ("loading" === document.readyState) return "loading";
        const rt = uB();
        if (rt) {
          if (tt < rt.domInteractive) return "loading";
          if (0 === rt.domContentLoadedEventStart || tt < rt.domContentLoadedEventStart) return "dom-interactive";
          if (0 === rt.domComplete || tt < rt.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      AB = tt => {
        const rt = tt.nodeName;
        return 1 === tt.nodeType ? rt.toLowerCase() : rt.toUpperCase().replace(/^#/, "")
      },
      qB = tt => {
        let rt = "";
        try {
          for (; 9 !== tt?.nodeType;) {
            const Bt = tt,
              kt = Bt.id ? "#" + Bt.id : [AB(Bt), ...Array.from(Bt.classList ?? []).sort()].join(".");
            if (rt.length + kt.length > 99) return rt || kt;
            if (rt = rt ? kt + ">" + rt : kt, Bt.id) break;
            tt = Bt.parentNode
          }
        } catch {}
        return rt
      },
      zB = new WeakMap;

    function lB(tt, rt) {
      let Bt = zB.get(rt);
      return Bt || (Bt = new WeakMap, zB.set(rt, Bt)), Bt.get(tt) || Bt.set(tt, new rt), Bt.get(tt)
    }
    let oB = -1;
    const eB = () => oB,
      HB = tt => {
        addEventListener("pageshow", (rt => {
          rt.persisted && (oB = rt.timeStamp, tt(rt))
        }), !0)
      },
      vB = (tt, rt, Bt, kt) => {
        let St, Nt;
        return gt => {
          rt.value >= 0 && (gt || kt) && (Nt = rt.value - (St ?? 0), (Nt || void 0 === St) && (St = rt.value, rt.delta = Nt, rt.rating = ((tt, rt) => tt > rt[1] ? "poor" : tt > rt[0] ? "needs-improvement" : "good")(rt.value, Bt), tt(rt)))
        }
      },
      IB = tt => {
        requestAnimationFrame((() => requestAnimationFrame((() => tt()))))
      },
      GB = () => uB()?.activationStart ?? 0;
    let RB = -1;
    const EB = new Set,
      tk = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      rk = tt => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === tt.type)
            for (const tt of EB) tt();
          isFinite(RB) || (RB = "visibilitychange" === tt.type ? tt.timeStamp : 0, removeEventListener("prerenderingchange", rk, !0))
        }
      },
      Bk = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (RB = 1 / 0), RB < 0) {
          const tt = GB(),
            rt = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((rt => "hidden" === rt.name && rt.startTime >= tt))?.startTime;
          RB = rt ?? tk(), addEventListener("visibilitychange", rk, !0), addEventListener("prerenderingchange", rk, !0), HB((() => {
            setTimeout((() => {
              RB = tk()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return RB
          },
          onHidden(tt) {
            EB.add(tt)
          }
        }
      },
      kk = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Bt = arguments.length > 2 ? arguments[2] : void 0,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          St = arguments.length > 4 ? arguments[4] : void 0,
          Nt = arguments.length > 5 ? arguments[5] : void 0,
          gt = arguments.length > 6 ? arguments[6] : void 0;
        const Lt = uB(),
          Yt = Lt?.navigationId || 0;
        let Dt = "navigate";
        return Bt ? Dt = Bt : eB() >= 0 ? Dt = "back-forward-cache" : Lt && (document.prerendering || GB() > 0 ? Dt = "prerender" : document.wasDiscarded ? Dt = "restore" : Lt.type && (Dt = Lt.type.replace(/_/g, "-"))), {
          name: tt,
          value: rt,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Dt,
          navigationId: kt || Yt,
          navigationInteractionId: St,
          navigationURL: Nt || Lt?.name,
          navigationStartTime: gt || 0
        }
      },
      Sk = function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const kt = tt.filter((tt => PerformanceObserver.supportedEntryTypes.includes(tt)));
          if (kt.length > 0) {
            const tt = new PerformanceObserver((tt => {
              queueMicrotask((() => {
                const Bt = tt.getEntries();
                kt.length > 1 && Bt.sort(((tt, rt) => tt.startTime + tt.duration - (rt.startTime + rt.duration))), rt(Bt)
              }))
            }));
            for (const rt of kt) tt.observe({
              type: rt,
              buffered: !0,
              ...Bt
            });
            return tt
          }
        } catch {}
      },
      Nk = tt => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && tt && tt.reportSoftNavs,
      gk = (tt, rt) => {
        if (tt.set(rt.navigationId, rt), tt.size > 2) {
          const rt = tt.keys().next().value;
          void 0 !== rt && tt.delete(rt)
        }
      },
      Lk = tt => {
        let rt = !1;
        return () => {
          rt || (tt(), rt = !0)
        }
      };
    class Yk {
      u
    }
    const Dk = tt => {
        document.prerendering ? addEventListener("prerenderingchange", tt, !0) : tt()
      },
      dk = [1800, 3e3],
      xk = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = Nk(rt);
        Dk((() => {
          const kt = lB(rt, Yk),
            St = Bk();
          let Nt, gt = kk("FCP");
          const Lt = Sk(["paint"], (tt => {
            for (const rt of tt) "first-contentful-paint" === rt.name && (Lt.disconnect(), rt.startTime < St.firstHiddenTime && (gt.value = Math.max(rt.startTime - GB(), 0), gt.entries.push(rt), gt.navigationId = rt.navigationId || gt.navigationId, Nt(!0)))
          }));
          Lt && (Nt = vB(tt, gt, dk, rt.reportAllChanges), HB((Bt => {
            gt = kk("FCP", -1, "back-forward-cache", gt.navigationId, gt.navigationInteractionId, gt.navigationURL, eB()), Nt = vB(tt, gt, dk, rt.reportAllChanges), IB((() => {
              gt.value = performance.now() - Bt.timeStamp, Nt(!0)
            }))
          }))), Bt && Sk(["soft-navigation"], (Bt => {
            Bt.forEach((Bt => {
              kt.u && Bt.navigationId && gk(kt.u, Bt);
              const St = Math.max((Bt.presentationTime || Bt.paintTime || 0) - Bt.startTime, 0);
              gt = kk("FCP", St, "soft-navigation", Bt.navigationId, Bt.interactionId, Bt.name, Bt.startTime), Nt = vB(tt, gt, dk, rt.reportAllChanges), Nt(!0)
            }))
          }), rt)
        }))
      },
      nk = [.1, .25],
      Uk = tt => tt.find((tt => 1 === tt.node?.nodeType)) || tt[0];
    let Mk = 0,
      ik = 1 / 0,
      Wk = 0;
    const fk = tt => {
      for (const rt of tt) rt.interactionId && (ik = Math.min(ik, rt.interactionId), Wk = Math.max(Wk, rt.interactionId), Mk = Wk ? (Wk - ik) / 7 + 1 : 0)
    };
    let Kk;
    const Zk = () => Kk ? Mk : performance.interactionCount ?? 0;
    class Xk {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Zk() - this.h
      }
      D() {
        this.h = Zk(), this.v.length = 0, this.p.clear()
      }
      S(tt) {
        const rt = this.T(),
          Bt = Math.min(this.v.length - 1, Math.floor(rt / 50));
        return !rt || -1 !== Bt || "soft-navigation" !== tt && "back-forward-cache" !== tt ? this.v[Bt] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(tt) {
        if (this.m?.(tt), !tt.interactionId) return;
        const rt = this.v.at(-1);
        let Bt = this.p.get(tt.interactionId);
        if (Bt || this.v.length < 10 || tt.duration > rt.k) {
          if (Bt ? tt.duration > Bt.k ? (Bt.entries = [tt], Bt.k = tt.duration) : tt.duration === Bt.k && tt.startTime === Bt.entries[0].startTime && Bt.entries.push(tt) : (Bt = {
              id: tt.interactionId,
              entries: [tt],
              k: tt.duration
            }, this.p.set(Bt.id, Bt), this.v.push(Bt)), this.v.sort(((tt, rt) => rt.k - tt.k)), this.v.length > 10) {
            const tt = this.v.splice(10);
            for (const rt of tt) this.p.delete(rt.id)
          }
          this.M?.(Bt)
        }
      }
    }
    const Qk = tt => {
        const rt = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Bt = globalThis.requestIdleCallback || setTimeout,
          kt = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) tt();
        else {
          const St = Lk(tt);
          let Nt = -1;
          const gt = () => {
            kt(Nt), St()
          };
          addEventListener("visibilitychange", gt, {
            once: !0,
            capture: !0
          }), Nt = Bt((() => {
            removeEventListener("visibilitychange", gt, {
              capture: !0
            }), St()
          }), {
            timeout: rt
          })
        }
      },
      wk = [200, 500],
      hk = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = lB(rt = Object.assign({}, rt), Xk);
        let kt = [],
          St = [],
          Nt = 0;
        const gt = new WeakMap,
          Lt = new WeakMap;
        let Yt = !1;
        const Dt = () => {
            Yt || (Yt = !0, Qk(dt))
          },
          dt = () => {
            const tt = new Set(Bt.v.map((tt => gt.get(tt.entries[0])))),
              rt = St.length - 10;
            St = St.filter(((Bt, kt) => kt >= rt || tt.has(Bt)));
            const Lt = new Set;
            for (const Bt of St) {
              const tt = xt(Bt.startTime, Bt.processingEnd);
              for (const rt of tt) Lt.add(rt)
            }
            const Dt = kt.length - 10;
            kt = kt.filter(((tt, rt) => Lt.has(tt) || rt >= Dt && tt.startTime > Nt)), Yt = !1
          };
        Bt.m = tt => {
          const Bt = tt.startTime + tt.duration;
          let kt;
          Nt = Math.max(Nt, tt.processingEnd);
          for (let Nt = St.length - 1; Nt >= 0; Nt--) {
            const gt = St[Nt];
            if (Math.abs(Bt - gt.renderTime) <= 8) {
              kt = gt, kt.startTime = Math.min(tt.startTime, kt.startTime), kt.processingStart = Math.min(tt.processingStart, kt.processingStart), kt.processingEnd = Math.max(tt.processingEnd, kt.processingEnd), rt.includeProcessedEventEntries && kt.entries.push(tt);
              break
            }
          }
          kt || (kt = {
            startTime: tt.startTime,
            processingStart: tt.processingStart,
            processingEnd: tt.processingEnd,
            renderTime: Bt,
            entries: rt.includeProcessedEventEntries ? [tt] : []
          }, St.push(kt)), tt.interactionId && gt.set(tt, kt), Dt()
        }, Bt.M = tt => {
          if (!Lt.get(tt)) {
            const Bt = tt.entries.find((tt => tt.target))?.target;
            if (Bt) {
              const kt = rt.generateTarget?.(Bt) ?? qB(Bt);
              Lt.set(tt, kt)
            } else {
              const rt = tt.entries.find((tt => tt.targetSelector))?.targetSelector;
              rt && Lt.set(tt, rt)
            }
          }
        };
        const xt = (tt, rt) => {
          const Bt = [];
          for (const St of kt)
            if (!(St.startTime + St.duration < tt)) {
              if (St.startTime > rt) break;
              Bt.push(St)
            } return Bt
        };
        Sk(["long-animation-frame"], (tt => {
            kt = kt.concat(tt), Dt()
          }), rt),
          function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Bt = Bk();
            Dk((() => {
              "interactionCount" in performance || Kk || (Kk = Sk(["event"], fk, {
                durationThreshold: 0
              }));
              let kt, St = kk("INP");
              const Nt = lB(rt, Xk),
                gt = (Bt, gt, Lt, Yt, Dt) => {
                  Nt.D(), St = kk("INP", -1, Bt, gt, Lt, Yt, Dt), kt = vB(tt, St, wk, rt.reportAllChanges)
                },
                Lt = () => {
                  const tt = Nt.S(St.navigationType);
                  tt && tt.k !== St.value && (St.value = tt.k, St.entries = tt.entries, kt())
                },
                Yt = tt => {
                  Lt(), kt(!0), gt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime)
                },
                Dt = function(tt) {
                  let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Qk((() => {
                    for (const rt of tt) "soft-navigation" !== rt.entryType ? Nt.l(rt) : Yt(rt);
                    Lt(), rt && kt(!0)
                  }))
                },
                dt = ["event", "first-input"];
              Nk(rt) && dt.push("soft-navigation");
              const xt = Sk(dt, Dt, {
                ...rt,
                durationThreshold: rt.durationThreshold ?? 40
              });
              kt = vB(tt, St, wk, rt.reportAllChanges), xt && (Bt.onHidden((() => {
                Dt(xt.takeRecords(), !0)
              })), HB((() => {
                gt("back-forward-cache", St.navigationId, St.navigationInteractionId, St.navigationURL, eB())
              })))
            }))
          }((rt => {
            tt((tt => {
              if (0 === tt.entries.length) {
                const rt = tt.navigationStartTime || 0,
                  Bt = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: tt.value,
                    loadState: JB(rt)
                  };
                return Object.assign(tt, {
                  attribution: Bt
                })
              }
              const rt = tt.entries[0],
                kt = gt.get(rt),
                St = Math.max(kt.processingStart, rt.startTime),
                Nt = Math.max(rt.startTime + rt.duration, St),
                Yt = Math.min(kt.processingEnd, Nt),
                Dt = kt.entries.sort(((tt, rt) => tt.processingStart - rt.processingStart)),
                dt = xt(rt.startTime, Yt),
                nt = Bt.p.get(rt.interactionId),
                Ut = {
                  interactionTarget: Lt.get(nt),
                  interactionType: rt.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: rt.startTime,
                  nextPaintTime: Nt,
                  processedEventEntries: Dt,
                  longAnimationFrameEntries: dt,
                  inputDelay: St - rt.startTime,
                  processingDuration: Yt - St,
                  presentationDelay: Nt - Yt,
                  loadState: JB(rt.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (tt => {
                const rt = tt.interactionTime,
                  Bt = tt.nextPaintTime;
                if (!tt.longAnimationFrameEntries?.length || !rt || !Bt) return;
                const kt = tt.inputDelay,
                  St = tt.processingDuration;
                let Nt, gt, Lt = 0,
                  Yt = 0,
                  Dt = 0,
                  dt = 0;
                for (const Ut of tt.longAnimationFrameEntries) {
                  Yt = Yt + Ut.startTime + Ut.duration - Ut.styleAndLayoutStart;
                  for (const tt of Ut.scripts) {
                    const Bt = tt.startTime + tt.duration;
                    if (Bt < rt) continue;
                    const Dt = Bt - Math.max(rt, tt.startTime),
                      xt = tt.duration ? Dt / tt.duration * tt.forcedStyleAndLayoutDuration : 0;
                    Lt += Dt - xt, Yt += xt, Dt > dt && (gt = tt.startTime < rt + kt ? "input-delay" : tt.startTime >= rt + kt + St ? "presentation-delay" : "processing-duration", Nt = tt, dt = Dt)
                  }
                }
                const xt = tt.longAnimationFrameEntries.at(-1),
                  nt = xt ? xt.startTime + xt.duration : 0;
                nt >= rt + kt + St && (Dt = Bt - nt), Nt && gt && (tt.longestScript = {
                  entry: Nt,
                  subpart: gt,
                  intersectingDuration: dt
                }), tt.totalScriptDuration = Lt, tt.totalStyleAndLayoutDuration = Yt, tt.totalPaintDuration = Dt, tt.totalUnattributedDuration = Bt - rt - Lt - Yt - Dt
              })(Ut), Object.assign(tt, {
                attribution: Ut
              })
            })(rt))
          }), rt)
      };
    class Ok {
      m;
      u;
      l(tt) {
        this.m?.(tt)
      }
    }
    const jk = [2500, 4e3];
    let Pk = 50;
    const ck = [];
    Sk(["resource"], (tt => {
      for (const rt of tt) ck.push(rt), ck.length > Pk && ck.shift()
    }));
    const bk = [800, 1800],
      mk = tt => {
        document.prerendering ? Dk((() => mk(tt))) : "complete" !== document.readyState ? addEventListener("load", (() => mk(tt)), !0) : setTimeout(tt)
      },
      yk = "load_state",
      Fk = "time_to_first_byte";
    var pk = class {
        constructor(tt, rt) {
          this.corePushMeasurement = tt, this.webVitalConfig = rt
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var tt;
          ! function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Bt = lB(rt = Object.assign({}, rt), TB),
              kt = new WeakMap;
            Bt.t = tt => {
                if (tt?.sources?.length) {
                  const Bt = Uk(tt.sources),
                    St = Bt?.node;
                  if (St) {
                    const tt = rt.generateTarget?.(St) ?? qB(St);
                    kt.set(Bt, tt)
                  }
                }
              },
              function(tt) {
                let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Bt = Bk();
                xk(Lk((() => {
                  let kt, St = kk("CLS", 0);
                  const Nt = lB(rt, TB),
                    gt = (Bt, gt, Lt, Yt, Dt) => {
                      St = kk("CLS", 0, Bt, gt, Lt, Yt, Dt), Nt.o = 0, kt = vB(tt, St, nk, rt.reportAllChanges)
                    },
                    Lt = function() {
                      let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Nt.o > St.value && (St.value = Nt.o, St.entries = Nt.i), kt(tt)
                    },
                    Yt = tt => {
                      Lt(!0), gt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime)
                    },
                    Dt = tt => {
                      for (const rt of tt) "soft-navigation" !== rt.entryType ? Nt.l(rt) : Yt(rt);
                      Lt()
                    },
                    dt = ["layout-shift"];
                  Nk(rt) && dt.push("soft-navigation");
                  const xt = Sk(dt, Dt);
                  xt && (kt = vB(tt, St, nk, rt.reportAllChanges), Bt.onHidden((() => {
                    Dt(xt.takeRecords()), kt(!0)
                  })), HB((() => {
                    gt("back-forward-cache", St.navigationId, St.navigationInteractionId, St.navigationURL, eB()), IB(kt)
                  })), setTimeout(kt))
                })))
              }((rt => {
                tt((tt => {
                  let rt = {};
                  if (tt.entries.length) {
                    const Bt = tt.entries.reduce(((tt, rt) => tt.value > rt.value ? tt : rt));
                    if (Bt?.sources?.length) {
                      const tt = Uk(Bt.sources);
                      tt && (rt = {
                        largestShiftTarget: kt.get(tt),
                        largestShiftTime: Bt.startTime,
                        largestShiftValue: Bt.value,
                        largestShiftSource: tt,
                        largestShiftEntry: Bt,
                        loadState: JB(Bt.startTime)
                      })
                    }
                  }
                  return Object.assign(tt, {
                    attribution: rt
                  })
                })(rt))
              }), rt)
          }((tt => {
            const {
              loadState: rt,
              largestShiftValue: Bt,
              largestShiftTime: kt,
              largestShiftTarget: St
            } = tt.attribution, Nt = this.buildInitialValues(tt);
            this.addIfPresent(Nt, "largest_shift_value", Bt), this.addIfPresent(Nt, "largest_shift_time", kt);
            const gt = this.buildInitialContext(tt);
            this.addIfPresent(gt, yk, rt), this.addIfPresent(gt, "largest_shift_target", St), this.pushMeasurement(Nt, gt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureFCP() {
          var tt;
          ! function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Bt = lB(rt = Object.assign({}, rt), Yk);
            Nk(rt) && (Bt.u = new Map), xk((rt => {
              tt((tt => {
                let rt = {
                  timeToFirstByte: 0,
                  firstByteToFCP: tt.value,
                  loadState: JB(eB())
                };
                if ("soft-navigation" !== tt.navigationType) {
                  if (tt.entries.length) {
                    const Bt = uB(),
                      kt = tt.entries.at(-1);
                    if (Bt) {
                      const St = Bt.responseStart,
                        Nt = Bt.activationStart || 0,
                        gt = Math.max(0, St - Nt);
                      rt = {
                        timeToFirstByte: gt,
                        firstByteToFCP: tt.value - gt,
                        loadState: JB(tt.entries[0].startTime),
                        navigationEntry: Bt,
                        fcpEntry: kt
                      }
                    }
                  }
                } else {
                  const kt = Bt.u?.get(tt.navigationId);
                  kt && (rt = {
                    timeToFirstByte: 0,
                    firstByteToFCP: tt.value,
                    loadState: "complete",
                    navigationEntry: kt
                  })
                }
                return Object.assign(tt, {
                  attribution: rt
                })
              })(rt))
            }), rt)
          }((tt => {
            const {
              firstByteToFCP: rt,
              timeToFirstByte: Bt,
              loadState: kt
            } = tt.attribution, St = this.buildInitialValues(tt);
            this.addIfPresent(St, "first_byte_to_fcp", rt), this.addIfPresent(St, Fk, Bt);
            const Nt = this.buildInitialContext(tt);
            this.addIfPresent(Nt, yk, kt), this.pushMeasurement(St, Nt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureINP() {
          var tt;
          hk((tt => {
            var rt;
            const {
              interactionTime: Bt,
              presentationDelay: kt,
              inputDelay: St,
              processingDuration: Nt,
              nextPaintTime: gt,
              loadState: Lt,
              interactionTarget: Yt,
              interactionType: Dt,
              totalScriptDuration: dt,
              totalStyleAndLayoutDuration: xt,
              totalPaintDuration: nt,
              totalUnattributedDuration: Ut,
              longestScript: Mt
            } = tt.attribution, it = this.buildInitialValues(tt);
            this.addIfPresent(it, "interaction_time", Bt), this.addIfPresent(it, "presentation_delay", kt), this.addIfPresent(it, "input_delay", St), this.addIfPresent(it, "processing_duration", Nt), this.addIfPresent(it, "next_paint_time", gt), this.addNumberIfDefined(it, "total_script_duration", dt), this.addNumberIfDefined(it, "total_style_and_layout_duration", xt), this.addNumberIfDefined(it, "total_paint_duration", nt), this.addNumberIfDefined(it, "total_unattributed_duration", Ut), this.addNumberIfDefined(it, "longest_script_intersecting_duration", null === Mt || void 0 === Mt ? void 0 : Mt.intersectingDuration);
            const Wt = this.buildInitialContext(tt);
            this.addIfPresent(Wt, yk, Lt), this.addIfPresent(Wt, "interaction_target", Yt), this.addIfPresent(Wt, "interaction_type", Dt), this.addIfPresent(Wt, "longest_script_subpart", null === Mt || void 0 === Mt ? void 0 : Mt.subpart), this.addIfPresent(Wt, "longest_script_invoker_type", null === Mt || void 0 === Mt ? void 0 : Mt.entry.invokerType), (null === (rt = this.webVitalConfig) || void 0 === rt ? void 0 : rt.trackAttributionSources) && (this.addIfPresent(Wt, "longest_script_invoker", null === Mt || void 0 === Mt ? void 0 : Mt.entry.invoker), this.addIfPresent(Wt, "longest_script_source_url", null === Mt || void 0 === Mt ? void 0 : Mt.entry.sourceURL), this.addIfPresent(Wt, "longest_script_source_function_name", null === Mt || void 0 === Mt ? void 0 : Mt.entry.sourceFunctionName), this.addIfPresent(Wt, "longest_script_source_char_position", void 0 !== (null === Mt || void 0 === Mt ? void 0 : Mt.entry.sourceCharPosition) ? String(Mt.entry.sourceCharPosition) : void 0)), this.pushMeasurement(it, Wt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureLCP() {
          var tt;
          ! function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (rt = Object.assign({}, rt)).resourceBufferSize && (Pk = rt.resourceBufferSize);
            const Bt = lB(rt, Ok),
              kt = new WeakMap;
            Nk(rt) && (Bt.u = new Map), Bt.m = tt => {
                const Bt = tt.element;
                if (Bt) {
                  const St = rt.generateTarget?.(Bt) ?? qB(Bt);
                  kt.set(tt, St)
                } else tt.id && kt.set(tt, `#${tt.id}`)
              },
              function(tt) {
                let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Bt = !1;
                const kt = Nk(rt);
                Dk((() => {
                  let St, Nt = Bk(),
                    gt = kk("LCP");
                  const Lt = lB(rt, Ok),
                    Yt = (kt, Lt, Yt, Dt, dt) => {
                      gt = kk("LCP", -1, kt, Lt, Yt, Dt, dt), St = vB(tt, gt, jk, rt.reportAllChanges), Bt = !1, "soft-navigation" === kt && (Nt = Bk(!0))
                    },
                    Dt = tt => {
                      Lt.u && tt.navigationId && gk(Lt.u, tt), Bt || St(!0), Yt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime);
                      const rt = tt.getLargestInteractionContentfulPaint?.();
                      rt && dt([rt])
                    },
                    dt = tt => {
                      rt.reportAllChanges || kt || (tt = tt.slice(-1));
                      for (const rt of tt) {
                        if (!rt) continue;
                        if ("soft-navigation" === rt.entryType) {
                          Dt(rt);
                          continue
                        }
                        let tt = 0,
                          Bt = [],
                          kt = rt.startTime;
                        if ("largest-contentful-paint" === rt.entryType) tt = Math.max(rt.startTime - GB(), 0), Lt.l(rt), Bt = [rt];
                        else if ("interaction-contentful-paint" === rt.entryType) {
                          const St = rt;
                          if (!gt.navigationId) continue;
                          if ("interactionId" in St && St.interactionId != gt.navigationInteractionId) continue;
                          kt = St.largestContentfulPaint?.renderTime || 0, tt = Math.max(kt - rt.startTime, 0), St.largestContentfulPaint && (Lt.l(St.largestContentfulPaint), Bt = [St.largestContentfulPaint])
                        }
                        kt < Nt.firstHiddenTime && (gt.value = tt, gt.entries = Bt, St())
                      }
                    },
                    xt = ["largest-contentful-paint"];
                  kt && xt.push("interaction-contentful-paint", "soft-navigation");
                  const nt = Sk(xt, dt);
                  if (nt) {
                    St = vB(tt, gt, jk, rt.reportAllChanges);
                    const Nt = ["keydown", "click", "visibilitychange"],
                      Lt = tt => {
                        if (tt.isTrusted && !Bt) {
                          const tt = gt.id;
                          Qk((() => {
                            if (!Bt) {
                              if (!kt) {
                                nt.disconnect();
                                for (const tt of Nt) removeEventListener(tt, Lt, {
                                  capture: !0
                                })
                              }
                              tt === gt.id && (Bt = !0, St(!0))
                            }
                          }))
                        }
                      };
                    for (const tt of Nt) addEventListener(tt, Lt, {
                      capture: !0
                    });
                    HB((kt => {
                      Yt("back-forward-cache", gt.navigationId, gt.navigationInteractionId, gt.navigationURL, eB()), St = vB(tt, gt, jk, rt.reportAllChanges), IB((() => {
                        gt.value = performance.now() - kt.timeStamp, Bt = !0, St(!0)
                      }))
                    }))
                  }
                }))
              }((rt => {
                tt((tt => {
                  let rt = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: tt.value
                  };
                  if (tt.entries.length) {
                    const St = tt.entries.at(-1),
                      Nt = tt => tt.name === St.url && (tt.requestStart || tt.startTime) <= St.startTime,
                      gt = St.url && (ck.findLast(Nt) || performance.getEntriesByType("resource").findLast(Nt));
                    let Lt;
                    rt.target = kt.get(St), rt.lcpEntry = St, St.url && (rt.url = St.url), gt && (rt.lcpResourceEntry = gt);
                    let Yt = 0,
                      Dt = 0;
                    if ("soft-navigation" !== tt.navigationType ? (Lt = uB(), Yt = Lt?.activationStart ?? 0, Dt = Lt?.responseStart ?? 0) : (Yt = tt.navigationStartTime || 0, Lt = Bt.u?.get(tt.navigationId)), Lt) {
                      const Bt = Math.max(0, Dt - Yt),
                        kt = Math.max(Bt, gt ? (gt.requestStart || gt.startTime) - Yt : 0),
                        St = Math.min(tt.value, Math.max(kt, gt ? gt.responseEnd - Yt : 0));
                      rt = {
                        ...rt,
                        timeToFirstByte: Bt,
                        resourceLoadDelay: kt - Bt,
                        resourceLoadDuration: St - kt,
                        elementRenderDelay: tt.value - St,
                        navigationEntry: Lt
                      }
                    }
                  }
                  return Object.assign(tt, {
                    attribution: rt
                  })
                })(rt))
              }), rt)
          }((tt => {
            var rt;
            const {
              elementRenderDelay: Bt,
              resourceLoadDelay: kt,
              resourceLoadDuration: St,
              timeToFirstByte: Nt,
              target: gt,
              url: Lt,
              lcpResourceEntry: Yt
            } = tt.attribution, Dt = this.buildInitialValues(tt);
            this.addIfPresent(Dt, "element_render_delay", Bt), this.addIfPresent(Dt, "resource_load_delay", kt), this.addIfPresent(Dt, "resource_load_duration", St), this.addIfPresent(Dt, Fk, Nt);
            const dt = this.buildInitialContext(tt);
            this.addIfPresent(dt, "element", gt), (null === (rt = this.webVitalConfig) || void 0 === rt ? void 0 : rt.trackAttributionSources) && (this.addIfPresent(dt, "resource_url", Lt), this.addIfPresent(dt, "resource_delivery_type", null === Yt || void 0 === Yt ? void 0 : Yt.deliveryType), this.addIfPresent(dt, "resource_initiator_type", null === Yt || void 0 === Yt ? void 0 : Yt.initiatorType)), this.pushMeasurement(Dt, dt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureTTFB() {
          var tt;
          ! function(tt) {
            ! function(tt) {
              let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Bt = Nk(rt);
              let kt = kk("TTFB"),
                St = vB(tt, kt, bk, rt.reportAllChanges);
              mk((() => {
                const Nt = uB();
                if (Nt) {
                  const gt = Nt.responseStart;
                  kt.value = Math.max(gt - GB(), 0), kt.entries = [Nt], St(!0), HB((() => {
                    kt = kk("TTFB", 0, "back-forward-cache", kt.navigationId, kt.navigationInteractionId, kt.navigationURL, eB()), St = vB(tt, kt, bk, rt.reportAllChanges), St(!0)
                  })), Bt && Sk(["soft-navigation"], (Bt => {
                    Bt.forEach((Bt => {
                      Bt.navigationId && (kt = kk("TTFB", 0, "soft-navigation", Bt.navigationId, Bt.interactionId, Bt.name, Bt.startTime), kt.entries = [Bt], St = vB(tt, kt, bk, rt.reportAllChanges), St(!0))
                    }))
                  }), rt)
                }
              }))
            }((rt => {
              tt((tt => {
                const rt = tt.entries[0];
                let Bt = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: rt
                };
                if (tt.entries.length && rt instanceof PerformanceNavigationTiming) {
                  const kt = rt.activationStart || 0,
                    St = Math.max((rt.workerStart || rt.fetchStart || 0) - kt, 0),
                    Nt = Math.max(rt.domainLookupStart - kt, 0),
                    gt = Math.max(rt.connectStart - kt, 0),
                    Lt = Math.max(rt.connectEnd - kt, 0);
                  Bt = {
                    waitingDuration: St,
                    cacheDuration: Nt - St,
                    dnsDuration: gt - Nt,
                    connectionDuration: Lt - gt,
                    requestDuration: tt.value - Lt,
                    navigationEntry: rt
                  }
                }
                return Object.assign(tt, {
                  attribution: Bt
                })
              })(rt))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((tt => {
            const {
              dnsDuration: rt,
              connectionDuration: Bt,
              requestDuration: kt,
              waitingDuration: St,
              cacheDuration: Nt
            } = tt.attribution, gt = this.buildInitialValues(tt);
            this.addIfPresent(gt, "dns_duration", rt), this.addIfPresent(gt, "connection_duration", Bt), this.addIfPresent(gt, "request_duration", kt), this.addIfPresent(gt, "waiting_duration", St), this.addIfPresent(gt, "cache_duration", Nt);
            const Lt = this.buildInitialContext(tt);
            this.pushMeasurement(gt, Lt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        buildInitialValues(tt) {
          return {
            [tt.name.toLowerCase()]: tt.value,
            delta: tt.delta
          }
        }
        buildInitialContext(tt) {
          var rt;
          const Bt = null !== (rt = rr("com.grafana.faro.lastNavigationId", Rt)) && void 0 !== rt ? rt : CB;
          return {
            id: tt.id,
            rating: tt.rating,
            navigation_type: tt.navigationType,
            navigation_entry_id: Bt
          }
        }
        pushMeasurement(tt, rt) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: tt
          }, {
            context: rt
          })
        }
        addIfPresent(tt, rt, Bt) {
          Bt && (tt[rt] = Bt)
        }
        addNumberIfDefined(tt, rt, Bt) {
          void 0 !== Bt && (tt[rt] = Bt)
        }
      },
      ak = class extends BB {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = kB
        }
        initialize() {
          this.logDebug("Initializing"), new pk(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const sk = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Ck() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const rt of tt)
        if ("traceparent" === rt.name) {
          if (!sk.test(rt.description)) continue;
          const [, tt, Bt] = rt.description.split("-");
          if (null != tt && null != Bt) return {
            traceId: tt,
            spanId: Bt
          };
          break
        }
    }

    function Vk(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Bt,
        monoNow: kt
      } = rt;
      return Math.min(Bt, Bt - (kt - tt))
    }

    function Tk(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Bt, kt] of Object.entries(rt)) {
        const rt = tt[Bt];
        return null != rt && (mt(kt) ? kt.includes(rt) : rt === kt)
      }
      return !0
    }

    function uk(tt) {
      const {
        connectEnd: rt,
        connectStart: Bt,
        decodedBodySize: kt,
        domainLookupEnd: St,
        domainLookupStart: Nt,
        duration: gt,
        encodedBodySize: Lt,
        fetchStart: Yt,
        initiatorType: Dt,
        name: dt,
        nextHopProtocol: xt,
        redirectEnd: nt,
        redirectStart: Ut,
        renderBlockingStatus: Mt,
        requestStart: it,
        responseEnd: Wt,
        responseStart: ft,
        responseStatus: Kt,
        secureConnectionStart: Zt,
        transferSize: Xt,
        workerStart: Qt
      } = tt;
      return {
        name: dt,
        httpHost: Ak(dt),
        duration: qk(gt),
        tcpHandshakeTime: qk(rt - Bt),
        dnsLookupTime: qk(St - Nt),
        tlsNegotiationTime: qk(rt - Zt),
        responseStatus: qk(Kt),
        redirectTime: qk(nt - Ut),
        requestTime: qk(ft - it),
        responseTime: qk(Wt - ft),
        fetchTime: qk(Wt - Yt),
        serviceWorkerTime: qk(Qt > 0 ? Yt - Qt : 0),
        decodedBodySize: qk(kt),
        encodedBodySize: qk(Lt),
        cacheHitStatus: function() {
          let tt = "fullLoad";
          0 === Xt ? kt > 0 && (tt = "cache") : null != Kt ? 304 === Kt && (tt = "conditionalFetch") : Lt > 0 && Xt < Lt && (tt = "conditionalFetch");
          return tt
        }(),
        renderBlockingStatus: qk(Mt),
        protocol: xt,
        initiatorType: Dt,
        visibilityState: document.visibilityState,
        ttfb: qk(ft - it),
        transferSize: qk(Xt)
      }
    }

    function Jk(tt) {
      const {
        activationStart: rt,
        domComplete: Bt,
        domContentLoadedEventEnd: kt,
        domContentLoadedEventStart: St,
        domInteractive: Nt,
        fetchStart: gt,
        loadEventEnd: Lt,
        loadEventStart: Yt,
        responseStart: Dt,
        type: dt
      } = tt, xt = function() {
        var tt;
        return null != (null === (tt = performance.timing) || void 0 === tt ? void 0 : tt.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return xr(xr({}, uk(tt)), {}, {
        pageLoadTime: qk(Bt - gt),
        documentParsingTime: qk(xt ? Nt - xt : null),
        domProcessingTime: qk(Bt - Nt),
        domContentLoadHandlerTime: qk(kt - St),
        onLoadTime: qk(Lt - Yt),
        ttfb: qk(Math.max(Dt - (null !== rt && void 0 !== rt ? rt : 0), 0)),
        type: dt
      })
    }

    function Ak(tt) {
      try {
        return new URL(tt).host || CB
      } catch (rt) {
        return CB
      }
    }

    function qk(tt) {
      return null == tt ? CB : "number" === typeof tt ? Math.round(tt > 0 ? tt : 0).toString() : tt.toString()
    }
    const zk = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function lk(tt, rt, Bt, kt, St, Nt, gt) {
      try {
        var Lt = tt[Nt](gt),
          Yt = Lt.value
      } catch (tt) {
        return void Bt(tt)
      }
      Lt.done ? rt(Yt) : Promise.resolve(Yt).then(kt, St)
    }

    function ek(tt) {
      return function() {
        var rt = this,
          Bt = arguments;
        return new Promise((function(kt, St) {
          var Nt = tt.apply(rt, Bt);

          function gt(tt) {
            lk(Nt, kt, St, gt, Lt, "next", tt)
          }

          function Lt(tt) {
            lk(Nt, kt, St, gt, Lt, "throw", tt)
          }
          gt(void 0)
        }))
      }
    }
    const Hk = new ZB;
    var vk = class extends BB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = kB
      }
      initialize() {
        var tt = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let rt = !1;
        const Bt = () => {
          ! function(tt) {
            if ("complete" === document.readyState) tt();
            else {
              const rt = () => {
                "complete" === document.readyState && (tt(), document.removeEventListener("readystatechange", rt))
              };
              document.addEventListener("readystatechange", rt)
            }
          }(ek((function*() {
            if (rt) return;
            const Bt = tt.api.pushEvent,
              {
                faroNavigationId: kt
              } = yield function(tt) {
                let rt;
                const Bt = new Promise((tt => {
                  rt = tt
                }));
                return new PerformanceObserver((Bt => {
                  var kt;
                  const [St] = Bt.getEntries();
                  if (null == St || It(St.name)) return;
                  const Nt = St.toJSON();
                  let gt = Ck(null === Nt || void 0 === Nt ? void 0 : Nt.serverTiming);
                  const Lt = null !== (kt = rr("com.grafana.faro.lastNavigationId", Rt)) && void 0 !== kt ? kt : CB,
                    Yt = xr(xr({}, Jk(Nt)), {}, {
                      faroNavigationId: Kr(),
                      faroPreviousNavigationId: Lt
                    });
                  Br("com.grafana.faro.lastNavigationId", Yt.faroNavigationId, Rt), tt("faro.performance.navigation", Yt, void 0, {
                    spanContext: gt,
                    timestampOverwriteMs: Vk(Nt.startTime)
                  }), rt(Yt)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Bt
              }(Bt);
            rt || null == kt || function(tt, rt, Bt, kt) {
              const St = kt.trackResources;
              new PerformanceObserver((kt => {
                const Nt = kt.getEntries(),
                  gt = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Lt of Nt) {
                  if (It(Lt.name)) continue;
                  null === Bt || void 0 === Bt || Bt.notify({
                    type: "resource"
                  });
                  const kt = Lt.toJSON();
                  let Nt = Ck(null === kt || void 0 === kt ? void 0 : kt.serverTiming);
                  (null == St && Tk(kt, zk) || St) && rt("faro.performance.resource", xr(xr({}, uk(kt)), {}, {
                    faroNavigationId: tt,
                    faroResourceId: Kr()
                  }), void 0, {
                    spanContext: Nt,
                    timestampOverwriteMs: Vk(kt.startTime, gt)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(kt, Bt, Hk, tt.config)
          })))
        };
        this.cancelInitialization = () => {
          rt = !0, document.removeEventListener("prerenderingchange", Bt)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Bt, {
          once: !0
        }) : Bt()
      }
      destroy() {
        var tt;
        null === (tt = this.cancelInitialization) || void 0 === tt || tt.call(this), this.cancelInitialization = void 0
      }
    };
    const Ik = "data-faro-user-action-name",
      Gk = Ik.replace(/-name$/, "-timeout"),
      Rk = 1e3;

    function Ek(tt) {
      return `data-${(tt.startsWith("data-")?tt.slice(5):tt).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function tS(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lr;
      if (void 0 === tt) return rt;
      let kt = NaN;
      try {
        kt = "string" === typeof tt && "" === tt.trim() ? NaN : Number(tt)
      } catch (St) {}
      return !Number.isFinite(kt) || kt <= 0 ? (Bt(`initialActivityTimeout must be a finite number greater than zero; using ${rt} ms`), rt) : kt > 1e3 ? (Bt(`initialActivityTimeout cannot exceed ${Rk} ms; clamping to the maximum`), Rk) : kt
    }

    function rS(tt, rt, Bt) {
      return void 0 !== tt && window.clearTimeout(tt), window.setTimeout((() => {
        rt()
      }), Bt)
    }

    function BS(tt) {
      return tt.type === KB
    }
    let kS, SS;

    function NS() {
      return kS || (kS = new ZB), SS || (SS = new MutationObserver(((tt, rt) => {
        kS.notify({
          type: "dom-mutation"
        })
      })), SS.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), kS
    }
    const gS = "fetch",
      LS = "xhr";
    let YS, DS, dS, xS, nS = !1;

    function US() {
      if (YS) return YS;

      function tt(tt) {
        YS.notify({
          type: fB,
          request: tt
        })
      }

      function rt(tt) {
        YS.notify({
          type: KB,
          request: tt
        })
      }
      return YS = new ZB, nS || (! function(tt) {
        let {
          onRequestEnd: rt,
          onRequestStart: Bt
        } = tt;
        dS || (dS = window.fetch);
        window.fetch = function() {
          var tt, kt;
          const St = null !== (tt = Gt(arguments[0])) && void 0 !== tt ? tt : "",
            Nt = It(St),
            gt = (null !== (kt = arguments[1]) && void 0 !== kt ? kt : {}).method,
            Lt = Kr();
          return Nt || Bt({
            url: St,
            method: gt,
            requestId: Lt,
            apiType: gS
          }), dS.apply(this, arguments).then((tt => (Nt || rt({
            url: St,
            method: gt,
            requestId: Lt,
            apiType: gS
          }), tt))).catch((tt => {
            throw Nt || rt({
              url: St,
              method: gt,
              requestId: Lt,
              apiType: gS
            }), tt
          }))
        }
      }({
        onRequestStart: tt,
        onRequestEnd: rt
      }), function(tt) {
        let {
          onRequestStart: rt,
          onRequestEnd: Bt
        } = tt;
        DS || (DS = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const tt = arguments[1],
            kt = It(tt),
            St = arguments[0],
            Nt = Kr();
          this.addEventListener("loadstart", (function() {
            kt || rt({
              url: tt,
              method: St,
              requestId: Nt,
              apiType: LS
            })
          })), this.addEventListener("load", (function() {
            kt || Bt({
              url: tt,
              method: St,
              requestId: Nt,
              apiType: LS
            })
          })), this.addEventListener("error", (function() {
            kt || Bt({
              url: tt,
              method: St,
              requestId: Nt,
              apiType: LS
            })
          })), this.addEventListener("abort", (function() {
            kt || Bt({
              url: tt,
              method: St,
              requestId: Nt,
              apiType: LS
            })
          })), DS.apply(this, arguments)
        }
      }({
        onRequestStart: tt,
        onRequestEnd: rt
      }), nS = !0), YS
    }
    let MS, iS = !1;
    let WS = function(tt) {
      return tt[tt.Started = 0] = "Started", tt[tt.Halted = 1] = "Halted", tt[tt.Cancelled = 2] = "Cancelled", tt[tt.Ended = 3] = "Ended", tt
    }({});
    var fS = class {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = tt, this.logDebug = rt, this.initialActivityTimeout = Bt, this.http = US(), this.dom = NS(), this.perf = (xS || (xS = new ZB), iS || (MS = Hk.subscribe((tt => {
          "resource" === tt.type && xS.notify({
            type: "resource-entry"
          })
        })), iS = !0), xS), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new ZB).merge(this.http, this.dom, this.perf).takeWhile((() => [WS.Started, WS.Halted].includes(this.userAction.getState()))).filter((tt => !!(this.userAction.getState() !== WS.Halted || BS(tt) && this.runningRequests.has(tt.request.requestId)))).subscribe((tt => {
          (function(tt) {
            return tt.type === fB
          })(tt) && this.runningRequests.set(tt.request.requestId, tt.request), BS(tt) && this.runningRequests.delete(tt.request.requestId), BS(tt) ? this.userAction.getState() === WS.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((tt => [WS.Ended, WS.Cancelled].includes(tt))).first().subscribe((() => this.cleanup())), this.startupTid = rS(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === WS.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === WS.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = rS(this.haltTid, (() => {
          this.userAction.getState() === WS.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var tt, rt;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (tt = this.allMonitorsSub) || void 0 === tt || tt.unsubscribe(), null === (rt = this.stateSub) || void 0 === rt || rt.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(tt) {
        void 0 !== tt && window.clearTimeout(tt)
      }
    };

    function KS(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lr;
      var Bt;
      const {
        api: kt,
        config: St,
        internalLogger: Nt
      } = tt, gt = tS(null === (Bt = St.userActionsInstrumentation) || void 0 === Bt ? void 0 : Bt.initialActivityTimeout, 100, rt);
      return {
        processUserEvent: function(tt) {
          var rt, Bt;
          const Nt = null !== (rt = null === (Bt = St.userActionsInstrumentation) || void 0 === Bt ? void 0 : Bt.dataAttributeName) && void 0 !== rt ? rt : Ik,
            gt = tt.target;
          if (!(gt instanceof Element)) return;
          const Lt = function(tt, rt) {
              let Bt = tt;
              for (; Bt;) {
                if (Bt.hasAttribute(rt)) return Bt;
                Bt = Bt.parentElement
              }
              return null
            }(gt, Ek(Nt)),
            Yt = function(tt, rt) {
              if (!tt) return;
              const Bt = function(tt) {
                  return Ek(tt).slice(5).replace(/-(.)/g, ((tt, rt) => rt.toUpperCase()))
                }(rt),
                kt = tt.dataset;
              for (const St in kt)
                if (St === Bt) return kt[St]
            }(Lt, Nt);
          if (!Lt || !Yt) return;
          const Dt = function(tt, rt) {
            const Bt = tt.getAttribute(function(tt) {
              const rt = Ek(tt);
              return rt.endsWith("-name") ? `${rt.slice(0,-5)}-timeout` : `${rt}-timeout`
            }(rt));
            return null === Bt ? void 0 : Number(Bt)
          }(Lt, Nt);
          kt.startUserAction(Yt, {}, {
            triggerName: tt.type,
            initialActivityTimeout: Dt
          })
        },
        processUserActionStarted: function(tt, Bt) {
          const kt = tt,
            St = tS(Bt, gt, rt);
          new fS(kt, Nt.debug, St).attach()
        }
      }
    }
    const ZS = "user_action_start",
      XS = {
        Normal: "normal",
        Critical: "critical"
      };
    var QS = class {
        constructor() {
          this.buffer = []
        }
        addItem(tt) {
          this.buffer.push(tt)
        }
        flushBuffer(tt) {
          if (bt(tt))
            for (const rt of this.buffer) tt(rt);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      wS = class extends ZB {
        constructor(tt) {
          let {
            name: rt,
            parentId: Bt,
            trigger: kt,
            transports: St,
            attributes: Nt,
            trackUserActionsExcludeItem: gt,
            importance: Lt = XS.Normal,
            pushEvent: Yt
          } = tt;
          super(), this.name = rt, this.attributes = Nt, this.id = Kr(), this.trigger = kt, this.parentId = null !== Bt && void 0 !== Bt ? Bt : this.id, this.trackUserActionsExcludeItem = gt, this.importance = Lt, this._pushEvent = Yt, this._itemBuffer = new QS, this._transports = St, this._state = 0, this._start()
        }
        addItem(tt) {
          return 0 === this._state && (this._itemBuffer.addItem(tt), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Ur(), this._startTimeMono = Mr())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((tt => {
            this._transports.execute(tt)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const tt = Ur(),
            rt = Mr() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((tt => {
            if (function(tt, rt) {
                return (null === rt || void 0 === rt ? void 0 : rt(tt)) || "measurement" === tt.type && "web-vitals" === tt.payload.type
              }(tt, this.trackUserActionsExcludeItem)) return void this._transports.execute(tt);
            const rt = Er(Er({}, tt), {}, {
              payload: Er(Er({}, tt.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(rt)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Er({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: tt.toString(),
            userActionDuration: rt.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Vr(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: tt => (tt.action = {
              id: this.id,
              name: this.name
            }, tt)
          })
        }
        getState() {
          return this._state
        }
      };
    const hS = new ZB;

    function OS(tt, rt) {
      return !!tt && (0 === (null === tt || void 0 === tt ? void 0 : tt.getState()) && (tt.addItem(rt), !0))
    }
    var jS = class extends BB {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = kB
        }
        initialize() {
          const {
            processUserEvent: tt,
            processUserActionStarted: rt
          } = KS(it, (tt => this.logWarn(tt)));
          this._processUserEvent = tt, this._processKeydown = rt => {
            [" ", "Enter"].includes(rt.key) && tt(rt)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = hS.subscribe((tt => {
            let {
              type: Bt,
              userAction: kt,
              initialActivityTimeout: St
            } = tt;
            "user_action_start" === Bt && rt(kt, St)
          }))
        }
        destroy() {
          var tt;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (tt = this._userActionSub) || void 0 === tt || tt.unsubscribe()
        }
      },
      PS = class extends BB {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = kB, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(tt) {
          const rt = {
            blockedURI: tt.blockedURI,
            columnNumber: tt.columnNumber,
            disposition: tt.disposition,
            documentURI: tt.documentURI,
            effectiveDirective: tt.effectiveDirective,
            lineNumber: tt.lineNumber,
            originalPolicy: tt.originalPolicy,
            referrer: tt.referrer,
            sample: tt.sample,
            sourceFile: tt.sourceFile,
            statusCode: tt.statusCode,
            violatedDirective: tt.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Vr(rt))
        }
      };
    var cS = class extends ZB {
      constructor(tt, rt) {
        var Bt, kt, St, Nt;
        super(), this._tracking = !1, this.eventsObservable = tt, this._options = {
          inactivityMs: null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.inactivityMs) && void 0 !== Bt ? Bt : 100,
          drainTimeoutMs: null !== (kt = null === rt || void 0 === rt ? void 0 : rt.drainTimeoutMs) && void 0 !== kt ? kt : 1e4,
          isOperationStart: null !== (St = null === rt || void 0 === rt ? void 0 : rt.isOperationStart) && void 0 !== St ? St : () => {},
          isOperationEnd: null !== (Nt = null === rt || void 0 === rt ? void 0 : rt.isOperationEnd) && void 0 !== Nt ? Nt : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((tt => {
          var rt;
          this._lastEventTime = Mr(), null === (rt = this._currentEvents) || void 0 === rt || rt.push(tt);
          const Bt = this._options.isOperationStart(tt);
          var kt;
          Bt && (null === (kt = this._activeOperations) || void 0 === kt || kt.set(Bt, !0));
          const St = this._options.isOperationEnd(tt);
          var Nt;
          St && (null === (Nt = this._activeOperations) || void 0 === Nt || Nt.delete(St));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Mr(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let tt;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), tt = this.hasActiveOperations() ? Mr() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: tt
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = bS(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = bS(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(tt) {
        tt && clearTimeout(tt)
      }
    };

    function bS(tt, rt, Bt) {
      return tt && clearTimeout(tt), tt = setTimeout((() => {
        rt()
      }), Bt)
    }
    let mS;
    const yS = new Set,
      FS = new Map;
    let pS, aS, sS, CS, VS, TS, uS, JS, AS = !1;
    var qS = class extends BB {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = kB
      }
      initialize() {
        const tt = US(),
          rt = NS(),
          Bt = function() {
            function tt(tt, rt) {
              const Bt = null !== rt && void 0 !== rt ? rt : location.href;
              Bt !== aS && (pS.notify({
                type: "url-change",
                from: aS,
                to: Bt,
                trigger: tt
              }), aS = Bt)
            }
            if (pS || (pS = new ZB, aS = location.href), !AS)
              if ("navigation" in window && "NavigateEvent" in window) {
                uS = rt => {
                  try {
                    const Bt = null === rt || void 0 === rt ? void 0 : rt.destination;
                    (null === Bt || void 0 === Bt ? void 0 : Bt.sameDocument) && "string" === typeof Bt.url && tt("navigate", Bt.url)
                  } catch (Bt) {}
                }, window.navigation.addEventListener("navigate", uS);
                const rt = window.NavigateEvent;
                rt && rt.prototype && "function" === typeof rt.prototype.intercept && (JS || (JS = rt.prototype.intercept), rt.prototype.intercept = function(rt) {
                  try {
                    const rt = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Bt = null === this || void 0 === this ? void 0 : this.destination;
                    rt && Bt && !1 === Bt.sameDocument && "string" === typeof Bt.url && tt("navigate-intercept", Bt.url)
                  } catch (Bt) {}
                  return JS.call(this, rt)
                }), AS = !0
              } else sS || (sS = window.history.pushState), window.history.pushState = function() {
                for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
                const St = sS.apply(window.history, Bt);
                return tt("pushState"), St
              }, CS || (CS = window.history.replaceState), window.history.replaceState = function() {
                for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
                const St = CS.apply(window.history, Bt);
                return tt("replaceState"), St
              }, VS = () => tt("popstate"), TS = () => tt("hashchange"), window.addEventListener("popstate", VS), window.addEventListener("hashchange", TS), AS = !0;
            return pS
          }(),
          kt = (St = ["pointerdown", "keydown"], mS || (mS = new ZB), St.forEach((tt => {
            if (!yS.has(tt)) {
              const rt = () => {
                mS.notify({
                  type: "interaction",
                  name: tt
                })
              };
              window.addEventListener(tt, rt), yS.add(tt), FS.set(tt, rt)
            }
          })), mS);
        var St;
        const Nt = new cS((new ZB).merge(tt, rt, Bt), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: tt => function(tt) {
            return tt.type === fB
          }(tt) ? tt.request.requestId : void 0,
          isOperationEnd: tt => function(tt) {
            return tt.type === KB
          }(tt) ? tt.request.requestId : void 0
        });
        Nt.filter((tt => "tracking-ended" === tt.message)).subscribe((tt => {
          var rt, Bt;
          if ((null === (rt = tt.events) || void 0 === rt ? void 0 : rt.some((tt => "url-change" === tt.type))) && (null === (Bt = tt.events) || void 0 === Bt ? void 0 : Bt.some((tt => "dom-mutation" === tt.type)))) {
            var kt;
            const rt = null === (kt = tt.events) || void 0 === kt ? void 0 : kt.find((tt => "url-change" === tt.type));
            it.api.pushEvent("faro.navigation", {
              fromUrl: null === rt || void 0 === rt ? void 0 : rt.from,
              toUrl: null === rt || void 0 === rt ? void 0 : rt.to,
              sameDocument: String(!0),
              duration: tt.duration
            })
          }
        })), kt.subscribe((() => {
          Nt.startTracking()
        }))
      }
    };

    function zS() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const rt = [new jS, new sB, new ak, new SB, new VB, new qS];
      return !1 !== tt.enablePerformanceInstrumentation && rt.unshift(new vk), !1 !== tt.enableContentSecurityPolicyInstrumentation && rt.push(new PS), !1 !== tt.captureConsole && rt.push(new pB), rt
    }
    var lS = Bt(10721);
    let oS, eS;

    function HS() {
      const tt = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return oS === tt && eS || (eS = new lS.UAParser(tt).getResult(), oS = tt), eS
    }
    const vS = () => {
        const {
          browser: tt,
          os: rt,
          ua: Bt
        } = HS(), {
          name: kt,
          version: St
        } = tt, {
          name: Nt,
          version: gt
        } = rt, Lt = navigator.language, Yt = Bt.includes("Mobi"), Dt = function() {
          if (!kt || !St) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== kt && void 0 !== kt ? kt : CB,
            version: null !== St && void 0 !== St ? St : CB,
            os: `${null!==Nt&&void 0!==Nt?Nt:CB} ${null!==gt&&void 0!==gt?gt:CB}`,
            userAgent: null !== Bt && void 0 !== Bt ? Bt : CB,
            language: null !== Lt && void 0 !== Lt ? Lt : CB,
            mobile: Yt,
            brands: null !== Dt && void 0 !== Dt ? Dt : CB,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      IS = () => {
        const {
          name: tt,
          version: rt
        } = HS().os;
        if (!tt && !rt) return {};
        const Bt = {};
        return tt && (Bt.name = tt), rt && (Bt.version = rt), {
          os: Bt
        }
      };

    function GS(tt) {
      var rt, Bt, kt;
      return {
        id: null !== (rt = null === (Bt = it.config) || void 0 === Bt || null === (Bt = Bt.sessionTracking) || void 0 === Bt || null === (kt = Bt.generateSessionId) || void 0 === kt ? void 0 : kt.call(Bt)) && void 0 !== rt ? rt : Kr(),
        attributes: tt
      }
    }
    const RS = () => ({
      sdk: {
        name: "faro-web",
        version: kB
      }
    });
    var ES = class extends rB {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let tN = function(tt) {
      return tt.EXCEPTION = "exception", tt.LOG = "log", tt.MEASUREMENT = "measurement", tt.TRACE = "trace", tt.EVENT = "event", tt
    }({});
    const rN = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function BN(tt, rt) {
      var Bt, kt;
      if (void 0 === rt) return tt;
      if (void 0 === tt) return {
        resourceSpans: rt
      };
      const St = null === (Bt = tt.resourceSpans) || void 0 === Bt ? void 0 : Bt[0];
      if (void 0 === St) return tt;
      const Nt = (null === St || void 0 === St ? void 0 : St.scopeSpans) || [],
        gt = (null === rt || void 0 === rt || null === (kt = rt[0]) || void 0 === kt ? void 0 : kt.scopeSpans) || [];
      return Er(Er({}, tt), {}, {
        resourceSpans: [Er(Er({}, St), {}, {
          scopeSpans: [...Nt, ...gt]
        })]
      })
    }

    function kN(tt) {
      let rt = {
        meta: {}
      };
      return void 0 !== tt[0] && (rt.meta = tt[0].meta), tt.forEach((tt => {
        switch (tt.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Bt = rN[tt.type],
              kt = rt[Bt];
            rt = Er(Er({}, rt), {}, {
              [Bt]: void 0 === kt ? [tt.payload] : [...kt, tt.payload]
            });
            break
          }
          case "trace":
            rt = Er(Er({}, rt), {}, {
              traces: BN(rt.traces, tt.payload.resourceSpans)
            })
        }
      })), rt
    }
    var SN = class extends ES {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = tt, this.name = "@grafana/faro-web-sdk:transport-console", this.version = kB
      }
      send(tt) {
        var rt;
        return this.unpatchedConsole[null !== (rt = this.options.level) && void 0 !== rt ? rt : XB.DEBUG]("New event", kN([tt]))
      }
    };
    const NN = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      gN = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      LN = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      YN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      dN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function xN(tt) {
      let {
        weekday: rt,
        day: Bt,
        month: kt,
        year: St,
        hour: Nt,
        minute: gt,
        second: Lt
      } = tt;
      if (St < 1900 || Bt < 1 || Nt > 23 || gt > 59 || Lt > 60) return;
      const Yt = 60 === Lt,
        Dt = new Date(0);
      return Dt.setUTCFullYear(St, kt, Bt), Dt.setUTCHours(Nt, gt, Yt ? 59 : Lt, 0), Dt.getUTCDay() === rt && Dt.getUTCDate() === Bt && Dt.getUTCMonth() === kt && Dt.getUTCFullYear() === St && Dt.getUTCHours() === Nt && Dt.getUTCMinutes() === gt && Dt.getUTCSeconds() === (Yt ? 59 : Lt) ? Dt.getTime() + (Yt ? 1e3 : 0) : void 0
    }
    var nN = class {
      constructor(tt) {
        this.options = tt, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var tt = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const rt = this.sequence++;
        let Bt = !1;
        return {
          deliver: function() {
            var Bt = ek((function*(Bt) {
              const kt = tt.options.getNow();
              let St, Nt = 0;
              for (;;) {
                var gt, Lt, Yt;
                const Dt = tt.options.retry.maxAttempts - Nt,
                  dt = yield tt.runAttempt((() => Bt(Dt, tt.unloading)), Nt > 0);
                if (Nt += dt.attemptsMade, "success" === dt.kind) return {
                  kind: "success",
                  attempts: Nt,
                  elapsedTimeMs: tt.options.getNow() - kt
                };
                if (St = dt.failure, "terminal" === dt.kind || tt.unloading) return {
                  kind: "terminal",
                  attempts: Nt,
                  elapsedTimeMs: tt.options.getNow() - kt,
                  failure: St
                };
                if (Nt >= tt.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Nt,
                  elapsedTimeMs: tt.options.getNow() - kt,
                  failure: St,
                  reason: "retries-exhausted"
                };
                if (null != dt.retryAfterMs && dt.retryAfterMs > tt.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Nt,
                  elapsedTimeMs: tt.options.getNow() - kt,
                  failure: St,
                  reason: "retry-after-too-long"
                };
                const xt = Math.min(null !== (gt = dt.retryAfterMs) && void 0 !== gt ? gt : tt.options.retry.initialBackoffMs * Math.pow(tt.options.retry.backoffMultiplier, Nt - 1), tt.options.retry.maxBackoffMs);
                if (null === (Lt = (Yt = tt.options).onRetry) || void 0 === Lt || Lt.call(Yt, xt, Nt + 1), yield tt.waitForTurn(rt, xt)) {
                  const rt = tt.options.retry.maxAttempts - Nt,
                    St = yield tt.runAttempt((() => Bt(rt, !0)));
                  return Nt += St.attemptsMade, {
                    kind: "success" === St.kind ? "success" : "terminal",
                    attempts: Nt,
                    elapsedTimeMs: tt.options.getNow() - kt,
                    failure: "success" === St.kind ? void 0 : St.failure
                  }
                }
              }
            }));
            return function(tt) {
              return Bt.apply(this, arguments)
            }
          }(),
          release: () => {
            Bt || (Bt = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const tt = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const rt of tt) rt.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Bt, kt) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const rt = () => {
                this.inProgress--, this.runNextAttempt()
              };
              tt().then((tt => {
                rt(), Bt(tt)
              }), (tt => {
                rt(), kt(tt)
              }))
            },
            isRedelivery: rt
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const tt = this.options.getNow(),
            rt = this.attemptQueue.findIndex((rt => {
              let {
                isRedelivery: Bt
              } = rt;
              return this.unloading || !Bt || tt >= this.nextSendAt
            }));
          if (rt < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - tt)));
          const [Bt] = this.attemptQueue.splice(rt, 1);
          Bt.isRedelivery && !this.unloading && (this.nextSendAt = tt + 1), Bt.run()
        }
      }
      waitForTurn(tt, rt) {
        const Bt = Math.min(rt * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((rt => {
          this.waiting.push({
            sequence: tt,
            readyAt: this.options.getNow() + Bt,
            resolve: rt
          }), this.waiting.sort(((tt, rt) => tt.readyAt === rt.readyAt ? tt.sequence - rt.sequence : tt.readyAt - rt.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const tt = this.waiting[0],
          rt = tt.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const rt = this.waiting.indexOf(tt);
          rt >= 0 && this.waiting.splice(rt, 1), tt.resolve(!1), this.scheduleNext()
        }), Math.max(0, rt - this.options.getNow()))
      }
    };

    function UN(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if ({}.hasOwnProperty.call(tt, kt)) {
            if (rt.includes(kt)) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.includes(Bt) || {}.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function MN(tt) {
      const {
        size: rt,
        concurrency: Bt
      } = tt, kt = [];
      let St = 0;
      const Nt = () => {
        if (St < Bt && kt.length) {
          const {
            producer: tt,
            resolve: rt,
            reject: Bt
          } = kt.shift();
          St++, tt().then((tt => {
            St--, Nt(), rt(tt)
          }), (tt => {
            St--, Nt(), Bt(tt)
          }))
        }
      };
      return {
        add: tt => {
          if (kt.length + St >= rt) throw new Error("Task buffer full");
          return new Promise(((rt, Bt) => {
            kt.push({
              producer: tt,
              resolve: rt,
              reject: Bt
            }), Nt()
          }))
        }
      }
    }
    const iN = ["headers"],
      WN = ["keepalive", "signal"],
      fN = new Set([408, 425, 429, 500, 502, 503, 504]),
      KN = new Set([429, 503]);
    let ZN = 0,
      XN = 0;
    var QN = class extends Error {};
    var wN = class extends ES {
      constructor(tt) {
        var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft;
        super(), this.options = tt, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = kB, this.pendingCustomSends = 0, this.getNow = null !== (rt = tt.getNow) && void 0 !== rt ? rt : Date.now, this.requestTimeoutMs = null !== (Bt = tt.requestTimeoutMs) && void 0 !== Bt ? Bt : 1e4, this.compressionEnabled = null !== (kt = tt.requestCompression) && void 0 !== kt && kt && "undefined" !== typeof CompressionStream, tt.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new nN({
          bufferSize: null !== (St = tt.bufferSize) && void 0 !== St ? St : 30,
          concurrency: null !== (Nt = tt.concurrency) && void 0 !== Nt ? Nt : 5,
          retry: {
            maxAttempts: null !== (gt = null === (Lt = tt.retry) || void 0 === Lt ? void 0 : Lt.maxAttempts) && void 0 !== gt ? gt : 3,
            initialBackoffMs: null !== (Yt = null !== (Dt = null === (dt = tt.retry) || void 0 === dt ? void 0 : dt.initialBackoffMs) && void 0 !== Dt ? Dt : tt.defaultRateLimitBackoffMs) && void 0 !== Yt ? Yt : 1e3,
            maxBackoffMs: null !== (xt = null === (nt = tt.retry) || void 0 === nt ? void 0 : nt.maxBackoffMs) && void 0 !== xt ? xt : 3e4,
            backoffMultiplier: null !== (Ut = null === (Mt = tt.retry) || void 0 === Mt ? void 0 : Mt.backoffMultiplier) && void 0 !== Ut ? Ut : 2
          },
          getNow: this.getNow,
          getRandom: null !== (it = tt.getRandom) && void 0 !== it ? it : Math.random,
          onRetry: (tt, rt) => {
            this.logDebug(`Retrying failed request after ${tt}ms. Attempt ${rt}.`)
          }
        }), this.customPromiseBuffer = MN({
          size: null !== (Wt = tt.bufferSize) && void 0 !== Wt ? Wt : 30,
          concurrency: null !== (ft = tt.concurrency) && void 0 !== ft ? ft : 5
        }), this.defaultPromiseBuffer = {
          add: tt => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(tt);
            const rt = this.deliveryQueue.reserve();
            if (!rt) throw new Error("Task buffer full");
            return this.runBufferedTask(rt, tt)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (tt => {
          tt.persisted && this.deliveryQueue.resume()
        })))
      }
      send(tt) {
        var rt = this;
        return ek((function*() {
          const Bt = rt.promiseBuffer;
          if (Bt !== rt.defaultPromiseBuffer || Bt.add !== rt.defaultBufferAdd) {
            rt.pendingCustomSends++;
            try {
              yield Bt.add((() => rt.deliver(tt)))
            } catch (kt) {
              rt.logError("Permanent delivery failure", {
                error: kt,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              rt.pendingCustomSends--
            }
          } else yield rt.deliver(tt)
        }))()
      }
      runBufferedTask(tt, rt) {
        return ek((function*() {
          let Bt;
          try {
            return yield tt.deliver(ek((function*() {
              return Bt = yield rt(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Bt
          } finally {
            tt.release()
          }
        }))()
      }
      deliver(tt) {
        var rt = this;
        return ek((function*() {
          const Bt = rt.deliveryQueue.reserve();
          if (Bt) try {
            const kt = yield rt.prepareRequest(tt), St = yield Bt.deliver(((tt, Bt) => rt.performAttempt(kt, tt, Bt)));
            "terminal" === St.kind && rt.logError("retries-exhausted" === St.reason ? "Delivery retries exhausted" : "Permanent delivery failure", xr(xr({}, St.failure), {}, {
              reason: St.reason,
              attempts: St.attempts,
              elapsedTimeMs: St.elapsedTimeMs
            }))
          } catch (kt) {
            rt.logError("Permanent delivery failure", {
              error: kt,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Bt.release()
          } else rt.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var tt;
        return [this.options.url].concat(null !== (tt = this.config.ignoreUrls) && void 0 !== tt ? tt : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(tt) {
        var rt = this;
        return ek((function*() {
          var Bt, kt;
          const St = kN(tt),
            Nt = null === (Bt = St.meta.session) || void 0 === Bt ? void 0 : Bt.id,
            gt = JSON.stringify(St),
            Lt = null !== (kt = rt.options.requestOptions) && void 0 !== kt ? kt : {},
            {
              headers: Yt = {}
            } = Lt,
            Dt = UN(Lt, iN),
            {
              keepalive: dt,
              signal: xt
            } = Dt,
            nt = UN(Dt, WN),
            Ut = {};
          for (const [tt, rt] of Object.entries(Yt)) Ut[tt] = "function" === typeof rt ? yield rt(): rt;
          let Mt = gt,
            it = function(tt) {
              return "undefined" === typeof TextEncoder ? tt.length : (new TextEncoder).encode(tt).byteLength
            }(gt);
          const Wt = {};
          return rt.compressionEnabled && (Mt = yield rt.compress(gt), it = Mt.size, Wt["Content-Encoding"] = "gzip"), {
            bodySize: it,
            sessionId: Nt,
            requestInit: xr({
              method: "POST",
              headers: xr(xr(xr(xr(xr({
                "Content-Type": "application/json"
              }, Wt), Ut), rt.options.apiKey ? {
                "x-api-key": rt.options.apiKey
              } : {}), Nt ? {
                "x-faro-session-id": Nt
              } : {}), {}, {
                "Idempotency-Key": Kr(20)
              }),
              body: Mt
            }, nt)
          }
        }))()
      }
      performAttempt(tt, rt, Bt) {
        var kt = this;
        return ek((function*() {
          var St;
          const Nt = null === (St = kt.options.requestOptions) || void 0 === St ? void 0 : St.signal;
          if (null === Nt || void 0 === Nt ? void 0 : Nt.aborted) return {
            kind: "terminal",
            failure: {
              error: Nt.reason
            },
            attemptsMade: 0
          };
          let gt = 0;
          try {
            var Lt;
            const St = yield kt.fetchWithKeepaliveFallback(tt.requestInit, tt.bodySize, !!Bt || (null === (Lt = kt.options.requestOptions) || void 0 === Lt ? void 0 : Lt.keepalive), rt, (() => gt++));
            if (kt.handleResponse(St, tt.sessionId), St.status >= 200 && St.status < 300) return {
              kind: "success",
              attemptsMade: gt
            };
            const Nt = {
              status: St.status
            };
            return !fN.has(St.status) || Bt ? {
              kind: "terminal",
              failure: Nt,
              attemptsMade: gt
            } : {
              kind: "retry",
              failure: Nt,
              attemptsMade: gt,
              retryAfterMs: KN.has(St.status) ? kt.getRetryAfterDelayMs(St) : void 0
            }
          } catch (Yt) {
            const tt = {
              error: Yt
            };
            return (null === Nt || void 0 === Nt ? void 0 : Nt.aborted) || !kt.isFetchNetworkError(Yt) || Bt ? {
              kind: "terminal",
              failure: tt,
              attemptsMade: gt
            } : {
              kind: "retry",
              failure: tt,
              attemptsMade: gt
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(tt, rt, Bt, kt, St) {
        var Nt = this;
        return ek((function*() {
          const gt = Nt.getNow(),
            Lt = Nt.reserveKeepalive(rt, Bt);
          try {
            return yield Nt.fetchWithTimeout(xr(xr({}, tt), {}, {
              keepalive: Lt.keepalive
            }), Nt.requestTimeoutMs, St)
          } catch (Dt) {
            var Yt;
            if (Lt.keepalive && kt > 1 && Nt.isFetchNetworkError(Dt) && !(Dt instanceof QN) && !(null === (Yt = Nt.options.requestOptions) || void 0 === Yt || null === (Yt = Yt.signal) || void 0 === Yt ? void 0 : Yt.aborted)) {
              Nt.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const rt = Nt.requestTimeoutMs - (Nt.getNow() - gt);
              return Nt.fetchWithTimeout(xr(xr({}, tt), {}, {
                keepalive: !1
              }), rt, St)
            }
            throw Dt
          } finally {
            Lt.release()
          }
        }))()
      }
      fetchWithTimeout(tt, rt, Bt) {
        var kt = this;
        return ek((function*() {
          var St;
          const Nt = null === (St = kt.options.requestOptions) || void 0 === St ? void 0 : St.signal;
          if (kt.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Bt(), fetch(kt.options.url, xr(xr({}, tt), {}, {
            signal: Nt
          }));
          if (rt <= 0) throw new QN("Request timed out");
          const gt = new AbortController,
            Lt = () => gt.abort(null === Nt || void 0 === Nt ? void 0 : Nt.reason);
          null === Nt || void 0 === Nt || Nt.addEventListener("abort", Lt, {
            once: !0
          });
          let Yt = !1;
          const Dt = setTimeout((() => {
            Yt = !0, gt.abort()
          }), rt);
          try {
            return Bt(), yield fetch(kt.options.url, xr(xr({}, tt), {}, {
              signal: gt.signal
            }))
          } catch (dt) {
            if (Yt && !(null === Nt || void 0 === Nt ? void 0 : Nt.aborted)) throw new QN("Request timed out");
            throw dt
          } finally {
            clearTimeout(Dt), null === Nt || void 0 === Nt || Nt.removeEventListener("abort", Lt)
          }
        }))()
      }
      getRetryAfterDelayMs(tt) {
        const rt = tt.headers.get("Retry-After");
        if (!rt) return;
        if (/^\d+$/.test(rt)) {
          const tt = 1e3 * Number(rt);
          return Number.isFinite(tt) ? tt : Number.POSITIVE_INFINITY
        }
        const Bt = this.getNow(),
          kt = function(tt, rt) {
            const Bt = NN.exec(tt);
            if (Bt) {
              const [, tt, rt, kt, St, Nt, gt, Lt] = Bt;
              return xN({
                weekday: YN.indexOf(tt),
                day: Number(rt),
                month: dN.indexOf(kt),
                year: Number(St),
                hour: Number(Nt),
                minute: Number(gt),
                second: Number(Lt)
              })
            }
            const kt = gN.exec(tt);
            if (kt) {
              const [, tt, Bt, gt, Lt, Yt, Dt, dt] = kt, xt = new Date(rt);
              if (Number.isNaN(xt.getTime())) return;
              const nt = xt.getUTCFullYear();
              let Ut = 100 * Math.floor(nt / 100) + Number(Lt);
              Ut < nt && (Ut += 100);
              const Mt = dN.indexOf(gt),
                it = {
                  month: Mt,
                  day: Number(Bt),
                  hour: Number(Yt),
                  minute: Number(Dt),
                  second: Number(dt),
                  millisecond: 0
                },
                Wt = {
                  month: xt.getUTCMonth(),
                  day: xt.getUTCDate(),
                  hour: xt.getUTCHours(),
                  minute: xt.getUTCMinutes(),
                  second: xt.getUTCSeconds(),
                  millisecond: xt.getUTCMilliseconds()
                };
              return (Ut > nt + 50 || Ut === nt + 50 && (Nt = Wt, ((St = it).month - Nt.month || St.day - Nt.day || St.hour - Nt.hour || St.minute - Nt.minute || St.second - Nt.second || St.millisecond - Nt.millisecond) > 0)) && (Ut -= 100), xN({
                weekday: DN.indexOf(tt),
                day: Number(Bt),
                month: Mt,
                year: Ut,
                hour: Number(Yt),
                minute: Number(Dt),
                second: Number(dt)
              })
            }
            var St, Nt;
            const gt = LN.exec(tt);
            if (!gt) return;
            const [, Lt, Yt, Dt, dt, xt, nt, Ut, Mt] = gt;
            return xN({
              weekday: YN.indexOf(Lt),
              day: Number(null !== Dt && void 0 !== Dt ? Dt : dt),
              month: dN.indexOf(Yt),
              year: Number(Mt),
              hour: Number(xt),
              minute: Number(nt),
              second: Number(Ut)
            })
          }(rt, Bt);
        return null == kt ? void 0 : Math.max(0, kt - Bt)
      }
      reserveKeepalive(tt, rt) {
        if (!1 === rt || tt > 6e4 || ZN + tt > 6e4 || XN >= 9) return {
          keepalive: !1,
          release: lr
        };
        ZN += tt, XN++;
        let Bt = !1;
        return {
          keepalive: !0,
          release: () => {
            Bt || (Bt = !0, ZN -= tt, XN--)
          }
        }
      }
      handleResponse(tt, rt) {
        202 === tt.status && "invalid" === tt.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), rt), tt.text().catch(lr)
      }
      isFetchNetworkError(tt) {
        return tt instanceof TypeError || tt instanceof QN || tt instanceof DOMException && "AbortError" === tt.name
      }
      compress(tt) {
        return ek((function*() {
          const rt = [],
            Bt = new ReadableStream({
              start(rt) {
                rt.enqueue((new TextEncoder).encode(tt)), rt.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: tt,
              value: kt
            } = yield Bt.read();
            if (tt) return new Blob(rt);
            rt.push(kt)
          }
        }))()
      }
      extendFaroSession(tt, rt, Bt) {
        var kt, St;
        const Nt = tt.sessionTracking;
        if (!(null === Nt || void 0 === Nt ? void 0 : Nt.enabled)) return void rt("Session expired.");
        const {
          fetchUserSession: gt,
          storeUserSession: Lt
        } = zr(Nt), Yt = null === (kt = this.metas.value.session) || void 0 === kt ? void 0 : kt.id, Dt = null === (St = gt()) || void 0 === St ? void 0 : St.sessionId;
        Bt && Bt === Yt && Bt === Dt ? (yr({
          fetchUserSession: gt,
          storeUserSession: Lt
        })({
          forceSessionExtend: !0
        }), rt("Session expired; created new session.")) : rt("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const hN = () => {
      const tt = window.k6;
      return {
        k6: xr({
          isK6Browser: !0
        }, (null === tt || void 0 === tt ? void 0 : tt.testRunId) && {
          testRunId: null === tt || void 0 === tt ? void 0 : tt.testRunId
        })
      }
    };
    let ON, jN;

    function PN() {
      let {
        generatePageId: tt,
        initialPageMeta: rt
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Bt = location.href;
        return bt(tt) && ON !== Bt && (ON = Bt, jN = tt(location)), {
          page: xr(xr({
            url: Bt
          }, jN ? {
            id: jN
          } : {}), rt)
        }
      }
    }

    function cN() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tB,
        rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Bt = er;
      return rt > 0 && (Bt.error = rt >= 1 ? function() {
        for (var rt = arguments.length, kt = new Array(rt), St = 0; St < rt; St++) kt[St] = arguments[St];
        tt.error(`${Bt.prefix}\n`, ...kt)
      } : lr, Bt.warn = rt >= 2 ? function() {
        for (var rt = arguments.length, kt = new Array(rt), St = 0; St < rt; St++) kt[St] = arguments[St];
        tt.warn(`${Bt.prefix}\n`, ...kt)
      } : lr, Bt.info = rt >= 3 ? function() {
        for (var rt = arguments.length, kt = new Array(rt), St = 0; St < rt; St++) kt[St] = arguments[St];
        tt.info(`${Bt.prefix}\n`, ...kt)
      } : lr, Bt.debug = rt >= 4 ? function() {
        for (var rt = arguments.length, kt = new Array(rt), St = 0; St < rt; St++) kt[St] = arguments[St];
        tt.debug(`${Bt.prefix}\n`, ...kt)
      } : lr), Bt
    }
    const bN = "faro",
      mN = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      yN = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function FN(tt) {
      var rt, Bt, St, Nt, gt, Lt;
      const Yt = [],
        dt = cN(tt.unpatchedConsole, tt.internalLoggerLevel);
      tt.transports ? ((tt.url || tt.apiKey) && dt.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Yt.push(...tt.transports)) : tt.url ? Yt.push(new wN({
        url: tt.url,
        apiKey: tt.apiKey,
        requestCompression: tt.requestCompression
      })) : dt.error('either "url" or "transports" must be defined');
      const {
        dedupe: xt = !0,
        eventDomain: nt = kt,
        globalObjectKey: Ut = bN,
        instrumentations: Mt = zS(),
        internalLoggerLevel: it = Hr,
        isolate: Wt = !1,
        logArgsSerializer: ft = FB,
        metas: Kt = aN(tt),
        paused: Zt = !1,
        preventGlobalExposure: Xt = !1,
        unpatchedConsole: Qt = tB,
        url: wt,
        experimental: ht
      } = tt, Ot = UN(tt, yN), jt = null !== (rt = null === ht || void 0 === ht ? void 0 : ht.trackNavigation) && void 0 !== rt && rt, Pt = {
        dataAttributeName: Ek(null !== (Bt = null === (St = tt.userActionsInstrumentation) || void 0 === St ? void 0 : St.dataAttributeName) && void 0 !== Bt ? Bt : Ik),
        excludeItem: null === (Nt = tt.userActionsInstrumentation) || void 0 === Nt ? void 0 : Nt.excludeItem,
        initialActivityTimeout: tS(null === (gt = tt.userActionsInstrumentation) || void 0 === gt ? void 0 : gt.initialActivityTimeout, 100, (tt => dt.warn(tt)))
      };
      return xr(xr({}, Ot), {}, {
        batching: xr(xr({}, mN), tt.batching),
        dedupe: xt,
        globalObjectKey: Ut,
        instrumentations: pN(Mt, tt),
        internalLoggerLevel: it,
        isolate: Wt,
        logArgsSerializer: ft,
        metas: Kt,
        parseStacktrace: WB,
        paused: Zt,
        preventGlobalExposure: Xt,
        transports: Yt,
        unpatchedConsole: Qt,
        eventDomain: nt,
        ignoreUrls: [...null !== (Lt = tt.ignoreUrls) && void 0 !== Lt ? Lt : [], ...wt ? [wt] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: xr(xr(xr({}, Dt), tt.sessionTracking), sN({
          trackGeolocation: tt.trackGeolocation,
          sessionTracking: tt.sessionTracking
        })),
        userActionsInstrumentation: Pt,
        experimental: {
          trackNavigation: jt
        }
      })
    }

    function pN(tt, rt) {
      let {
        experimental: Bt
      } = rt;
      var kt;
      const St = null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.trackNavigation) && void 0 !== kt && kt;
      return tt.filter((tt => !("@grafana/faro-web-sdk:instrumentation-navigation" === tt.name && !St)))
    }

    function aN(tt) {
      var rt, Bt, kt;
      const {
        page: St,
        generatePageId: Nt
      } = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.pageTracking) && void 0 !== rt ? rt : {}, gt = [vS, IS, PN({
        generatePageId: Nt,
        initialPageMeta: St
      }), ...null !== (Bt = tt.metas) && void 0 !== Bt ? Bt : [], RS];
      return ct(null === (kt = window) || void 0 === kt ? void 0 : kt.k6) ? [...gt, hN] : gt
    }

    function sN(tt) {
      let {
        trackGeolocation: rt,
        sessionTracking: Bt
      } = tt;
      var kt;
      const St = {};
      return jt(rt) && (St.geoLocationTrackingEnabled = rt), Ht(St) ? {} : {
        session: xr(xr({}, null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.session) && void 0 !== kt ? kt : {}), {}, {
          overrides: St
        })
      }
    }
    const CN = new WeakSet;

    function VN(tt) {
      return CN.add(tt), tt
    }

    function TN(tt, rt) {
      if (tt.capture) return VN(tt.capture(rt));
      const Bt = VN(tt.value);
      return null === rt || void 0 === rt || rt(), Bt
    }

    function uN(tt) {
      const rt = `__faroBundleId_${tt}`,
        Bt = null === dt || void 0 === dt ? void 0 : dt[rt];
      if ("string" === typeof Bt && "" !== Bt) return Bt;
      const kt = "undefined" !== typeof window ? window[rt] : void 0;
      return "string" === typeof kt && "" !== kt ? kt : void 0
    }

    function JN(tt) {
      var rt, Bt;
      const kt = tt.config.app.name,
        St = kt ? function(tt) {
          return null === dt || void 0 === dt ? void 0 : dt[`__faroGitHash_${tt}`]
        }(kt) : void 0,
        Nt = {
          sdk: {
            version: kB,
            name: "faro"
          },
          app: Er({
            bundleId: kt && uN(kt)
          }, void 0 !== St ? {
            gitHash: St
          } : {})
        },
        gt = null === (rt = tt.config.sessionTracking) || void 0 === rt ? void 0 : rt.session;
      gt && tt.api.setSession(gt), tt.config.app && (Nt.app = Er(Er({}, tt.config.app), Nt.app)), tt.config.user && (Nt.user = tt.config.user), tt.config.view && (Nt.view = tt.config.view), tt.metas.add(Nt, ...null !== (Bt = tt.config.metas) && void 0 !== Bt ? Bt : [])
    }
    var AN = class {
      constructor(tt, rt) {
        var Bt, kt;
        this.signalBuffer = [], this.itemLimit = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.itemLimit) && void 0 !== Bt ? Bt : 50, this.sendTimeout = null !== (kt = null === rt || void 0 === rt ? void 0 : rt.sendTimeout) && void 0 !== kt ? kt : 250, this.paused = (null === rt || void 0 === rt ? void 0 : rt.paused) || !1, this.sendFn = tt, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(tt) {
        this.paused || (this.signalBuffer.push(tt), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(tt) {
        const rt = new Map;
        return tt.forEach((tt => {
          const Bt = JSON.stringify(tt.meta);
          let kt = rt.get(Bt);
          kt = void 0 === kt ? [tt] : [...kt, tt], rt.set(Bt, kt)
        })), Array.from(rt.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const tt = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(tt).forEach(this.sendFn)
        } catch (rt) {
          throw this.signalBuffer = [...tt, ...this.signalBuffer], this.trimBufferToLimit(), rt
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function qN(tt, rt, Bt, kt) {
      var St;
      rt.debug("Initializing transports");
      const Nt = [];
      let gt = [];
      const Lt = tt => {
        let rt = tt;
        for (const kt of gt) {
          const tt = rt.map(kt).filter(Boolean);
          if (0 === tt.length) return [];
          rt = zN(tt, Bt)
        }
        return rt
      };
      let Yt;
      (null === (St = Bt.batching) || void 0 === St ? void 0 : St.enabled) && (Yt = new AN((tt => {
        const Bt = Lt(tt);
        if (0 !== Bt.length)
          for (const kt of Nt) rt.debug(`Transporting item using ${kt.name}\n`, Bt), kt.isBatched() && kt.send(Bt)
      }), {
        sendTimeout: Bt.batching.sendTimeout,
        itemLimit: Bt.batching.itemLimit,
        paused: Bt.paused
      }));
      return {
        add: function() {
          rt.debug("Adding transports");
          for (var St = arguments.length, gt = new Array(St), Lt = 0; Lt < St; Lt++) gt[Lt] = arguments[Lt];
          gt.forEach((St => {
            rt.debug(`Adding "${St.name}" transport`), Nt.some((tt => tt === St)) ? rt.warn(`Transport ${St.name} is already added`) : (St.unpatchedConsole = tt, St.internalLogger = rt, St.config = Bt, St.metas = kt, Nt.push(St))
          }))
        },
        addBeforeSendHooks: function() {
          rt.debug("Adding beforeSendHooks\n", gt);
          for (var tt = arguments.length, Bt = new Array(tt), kt = 0; kt < tt; kt++) Bt[kt] = arguments[kt];
          Bt.forEach((tt => {
            tt && gt.push(tt)
          }))
        },
        getBeforeSendHooks: () => [...gt],
        execute: tt => {
          var St;
          if (!Bt.paused && Ar(kt).shouldCapture()) {
            if (xt = tt.meta, !CN.has(xt)) {
              var gt, Dt, dt;
              const rt = null === (gt = kt.value.session) || void 0 === gt ? void 0 : gt.id,
                St = TN(kt);
              if (Bt.paused) return;
              const Nt = Er({}, tt.meta);
              (null === (Dt = Nt.session) || void 0 === Dt ? void 0 : Dt.id) === rt && (null === (dt = St.session) || void 0 === dt ? void 0 : dt.id) !== rt && (void 0 === St.session ? delete Nt.session : Nt.session = St.session), tt = Er(Er({}, tt), {}, {
                meta: VN(Nt)
              })
            }
            var xt;
            (null === (St = Bt.batching) || void 0 === St ? void 0 : St.enabled) && (null === Yt || void 0 === Yt || Yt.addItem(tt)), (tt => {
              var kt;
              if ((null === (kt = Bt.batching) || void 0 === kt ? void 0 : kt.enabled) && Nt.every((tt => tt.isBatched()))) return;
              const [St] = Lt([tt]);
              if (void 0 !== St)
                for (const Lt of Nt) {
                  var gt;
                  rt.debug(`Transporting item using ${Lt.name}\n`, St), Lt.isBatched() ? (null === (gt = Bt.batching) || void 0 === gt ? void 0 : gt.enabled) || Lt.send([St]) : Lt.send(St)
                }
            })(tt)
          }
        },
        isPaused: () => Bt.paused,
        pause: () => {
          rt.debug("Pausing transports"), null === Yt || void 0 === Yt || Yt.pause(), Bt.paused = !0
        },
        remove: function() {
          rt.debug("Removing transports");
          for (var tt = arguments.length, Bt = new Array(tt), kt = 0; kt < tt; kt++) Bt[kt] = arguments[kt];
          Bt.forEach((tt => {
            rt.debug(`Removing "${tt.name}" transport`);
            const Bt = Nt.indexOf(tt); - 1 !== Bt ? Nt.splice(Bt, 1) : rt.warn(`Transport "${tt.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var tt = arguments.length, Bt = new Array(tt), kt = 0; kt < tt; kt++) Bt[kt] = arguments[kt];
          rt.debug("Removing beforeSendHooks"), gt = gt.filter((tt => !Bt.includes(tt)))
        },
        get transports() {
          return [...Nt]
        },
        unpause: () => {
          rt.debug("Unpausing transports"), null === Yt || void 0 === Yt || Yt.start(), Bt.paused = !1
        }
      }
    }

    function zN(tt, rt) {
      if (rt.preserveOriginalError)
        for (const Bt of tt) "exception" === Bt.type && delete Bt.payload.originalError;
      return tt
    }
    let lN = tB;

    function oN(tt) {
      var rt;
      return lN = null !== (rt = tt.unpatchedConsole) && void 0 !== rt ? rt : lN, lN
    }
    let eN, HN = er;

    function vN(tt, rt) {
      return HN = cN(tt, rt.internalLoggerLevel), HN
    }

    function IN(tt) {
      let {
        internalLogger: rt,
        config: Bt,
        metas: kt,
        transports: St,
        tracesApi: Nt,
        userActionsApi: gt
      } = tt;
      var Lt;
      rt.debug("Initializing exceptions API");
      let Yt = null;
      eN = null !== (Lt = Bt.parseStacktrace) && void 0 !== Lt ? Lt : eN;
      const Dt = tt => {
          rt.debug("Changing stacktrace parser"), eN = null !== tt && void 0 !== tt ? tt : eN
        },
        {
          ignoreErrors: dt = [],
          preserveOriginalError: xt
        } = Bt;
      return Dt(Bt.parseStacktrace), {
        changeStacktraceParser: Dt,
        getStacktraceParser: () => eN,
        pushError: function(tt) {
          let {
            skipDedupe: Lt,
            stackFrames: Dt,
            type: nt,
            context: Ut,
            spanContext: Mt,
            timestampOverwriteMs: it,
            originalError: Wt,
            fingerprint: ft,
            fatal: Kt
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(tt, rt) {
              const {
                message: Bt,
                name: kt,
                stack: St
              } = rt;
              return Nt = tt, gt = Bt + " " + kt + " " + St, Nt.some((tt => wt(tt) ? gt.includes(tt) : !!gt.match(tt)));
              var Nt, gt
            }(dt, null !== Wt && void 0 !== Wt ? Wt : tt)) try {
            var Zt, Xt;
            if (!Ar(kt).shouldCapture()) return;
            const dt = Vr(Er(Er({}, function(tt) {
                let rt = tt.cause;
                Tt(rt) ? rt = tt.cause.toString() : null !== rt && (ct(tt.cause) || mt(tt.cause)) ? rt = Cr(tt.cause) : null != rt && (rt = tt.cause.toString());
                return null == rt ? {} : {
                  cause: rt
                }
              }(null !== Wt && void 0 !== Wt ? Wt : tt)), null !== Ut && void 0 !== Ut ? Ut : {})),
              wt = Er(Er(Er(Er({
                type: nt || tt.name || "Error",
                value: tt.message,
                timestamp: it ? Wr(it) : ir(),
                trace: Mt ? {
                  trace_id: Mt.traceId,
                  span_id: Mt.spanId
                } : Nt.getTraceContext()
              }, Ht(dt) ? {} : {
                context: dt
              }), xt ? {
                originalError: Wt
              } : {}), ft ? {
                fingerprint: ft
              } : {}), void 0 !== Kt ? {
                fatal: Kt
              } : {});
            Dt = null !== (Zt = Dt) && void 0 !== Zt ? Zt : tt.stack ? null === eN || void 0 === eN ? void 0 : eN(tt).frames : void 0, (null === Dt || void 0 === Dt ? void 0 : Dt.length) && (wt.stacktrace = {
              frames: Dt
            });
            const ht = {
              type: wt.type,
              value: wt.value,
              stacktrace: wt.stacktrace,
              context: wt.context,
              fingerprint: wt.fingerprint,
              fatal: null !== (Xt = wt.fatal) && void 0 !== Xt && Xt
            };
            if (!Lt && Bt.dedupe && !Qt(Yt) && Zr(ht, Yt)) return void rt.debug("Skipping error push because it is the same as the last one\n", wt);
            const Ot = Yt,
              jt = TN(kt);
            if (Yt !== Ot && !Lt && Bt.dedupe && Zr(ht, Yt)) return;
            Yt = ht;
            const Pt = {
              meta: jt,
              payload: wt,
              type: "exception"
            };
            rt.debug("Pushing exception\n", Pt), OS(gt.getActiveUserAction(), Pt) || St.execute(Pt)
          } catch (ht) {
            rt.error("Error pushing event", ht)
          }
        }
      }
    }

    function GN(tt, rt, Bt, kt, St) {
      rt.debug("Initializing API");
      let Nt = null;
      const gt = function(tt) {
          let {
            transports: rt,
            internalLogger: Bt,
            config: kt,
            pushEvent: St
          } = tt;
          var Nt;
          const gt = null === (Nt = kt.userActionsInstrumentation) || void 0 === Nt ? void 0 : Nt.excludeItem;
          let Lt;
          const Yt = () => Lt;
          return {
            startUserAction: (tt, kt, Nt) => {
              if (void 0 === Yt()) {
                const Bt = new wS({
                  name: tt,
                  transports: rt,
                  attributes: kt,
                  trigger: (null === Nt || void 0 === Nt ? void 0 : Nt.triggerName) || "faroApiCall",
                  importance: (null === Nt || void 0 === Nt ? void 0 : Nt.importance) || XS.Normal,
                  trackUserActionsExcludeItem: gt,
                  pushEvent: St
                });
                return Bt.filter((tt => [3, 2].includes(tt))).first().subscribe((() => {
                  Lt = void 0
                })), hS.notify({
                  type: ZS,
                  userAction: Bt,
                  initialActivityTimeout: null === Nt || void 0 === Nt ? void 0 : Nt.initialActivityTimeout
                }), Lt = Bt, Lt
              }
              Bt.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Yt
          }
        }({
          transports: St,
          config: Bt,
          internalLogger: rt,
          pushEvent: (tt, Bt, kt, St) => {
            Nt ? Nt(tt, Bt, kt, St) : rt.warn("pushEventImpl is not initialized. Event dropped:", {
              name: tt,
              attributes: Bt,
              domain: kt,
              options: St
            })
          }
        }),
        Lt = function(tt, rt, Bt, kt, St) {
          let Nt;
          return rt.debug("Initializing traces API"), {
            getOTEL: () => Nt,
            getTraceContext: () => {
              const tt = null === Nt || void 0 === Nt ? void 0 : Nt.trace.getSpanContext(Nt.context.active());
              return tt ? {
                trace_id: tt.traceId,
                span_id: tt.spanId
              } : void 0
            },
            initOTEL: (tt, Bt) => {
              rt.debug("Initializing OpenTelemetry"), Nt = {
                trace: tt,
                context: Bt
              }
            },
            isOTELInitialized: () => !!Nt,
            pushTraces: tt => {
              try {
                if (!Ar(kt).shouldCapture()) return;
                const Bt = {
                  type: "trace",
                  payload: tt,
                  meta: TN(kt)
                };
                rt.debug("Pushing trace\n", Bt), St.execute(Bt)
              } catch (Bt) {
                rt.error("Error pushing trace\n", Bt)
              }
            }
          }
        }(0, rt, 0, kt, St),
        Yt = {
          unpatchedConsole: tt,
          internalLogger: rt,
          userActionsApi: gt,
          config: Bt,
          metas: kt,
          transports: St,
          tracesApi: Lt
        },
        Dt = function(tt) {
          let {
            internalLogger: rt,
            config: Bt,
            metas: kt,
            transports: St,
            tracesApi: Nt,
            userActionsApi: gt
          } = tt, Lt = null;
          return {
            pushEvent: function(tt, Yt, Dt) {
              let {
                skipDedupe: dt,
                spanContext: xt,
                timestampOverwriteMs: nt,
                customPayloadTransformer: Ut = tt => tt
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Ar(kt).shouldCapture()) return;
                const Mt = Vr(Yt),
                  it = Ut({
                    name: tt,
                    domain: null !== Dt && void 0 !== Dt ? Dt : Bt.eventDomain,
                    attributes: Ht(Mt) ? void 0 : Mt,
                    timestamp: nt ? Wr(nt) : ir(),
                    trace: xt ? {
                      trace_id: xt.traceId,
                      span_id: xt.spanId
                    } : Nt.getTraceContext()
                  }),
                  Wt = {
                    name: it.name,
                    attributes: it.attributes,
                    domain: it.domain
                  };
                if (!dt && Bt.dedupe && !Qt(Lt) && Zr(Wt, Lt)) return void rt.debug("Skipping event push because it is the same as the last one\n", it);
                const ft = Lt,
                  Kt = TN(kt);
                if (Lt !== ft && !dt && Bt.dedupe && Zr(Wt, Lt)) return;
                Lt = Wt;
                const Zt = {
                  meta: Kt,
                  payload: it,
                  type: "event"
                };
                rt.debug("Pushing event\n", Zt), OS(gt.getActiveUserAction(), Zt) || St.execute(Zt)
              } catch (Mt) {
                rt.error("Error pushing event", Mt)
              }
            }
          }
        }(Yt);
      return Nt = Dt.pushEvent, Er(Er(Er(Er(Er(Er(Er({}, Lt), IN(Yt)), function(tt) {
        let rt, Bt, kt, St, {
          internalLogger: Nt,
          metas: gt
        } = tt;
        Nt.debug("Initializing meta API");
        const Lt = tt => {
            Bt && gt.remove(Bt), Bt = {
              user: tt
            }, gt.add(Bt)
          },
          Yt = (tt, Bt) => {
            var kt;
            const St = null === Bt || void 0 === Bt ? void 0 : Bt.overrides,
              Nt = St ? {
                overrides: Er(Er({}, null === rt || void 0 === rt || null === (kt = rt.session) || void 0 === kt ? void 0 : kt.overrides), St)
              } : {};
            rt && gt.remove(rt), rt = {
              session: Er(Er({}, Ht(tt) ? void 0 : tt), Nt)
            }, gt.add(rt)
          },
          Dt = (tt, rt) => {
            Ar(gt).notifySessionUpdate({
              type: "replace",
              session: tt,
              overrides: null === rt || void 0 === rt ? void 0 : rt.overrides
            }), Yt(tt, rt)
          },
          dt = () => gt.value.session,
          xt = () => gt.value.page;
        return {
          setUser: Lt,
          resetUser: Lt,
          setSession: Dt,
          resetSession: Dt,
          getSession: dt,
          setView: (tt, rt) => {
            var Bt;
            if ((null === rt || void 0 === rt ? void 0 : rt.overrides) && (Ar(gt).notifySessionUpdate({
                type: "overrides",
                overrides: rt.overrides
              }), Yt(dt(), {
                overrides: rt.overrides
              })), (null === kt || void 0 === kt || null === (Bt = kt.view) || void 0 === Bt ? void 0 : Bt.name) === (null === tt || void 0 === tt ? void 0 : tt.name)) return;
            const St = kt;
            kt = {
              view: tt
            }, gt.add(kt), St && gt.remove(St)
          },
          getView: () => gt.value.view,
          setPage: tt => {
            var rt;
            const Bt = wt(tt) ? Er(Er({}, null !== (rt = null === St || void 0 === St ? void 0 : St.page) && void 0 !== rt ? rt : xt()), {}, {
              id: tt
            }) : tt;
            St && gt.remove(St), St = {
              page: Bt
            }, gt.add(St)
          },
          getPage: xt
        }
      }(Yt)), function(tt) {
        let {
          internalLogger: rt,
          config: Bt,
          metas: kt,
          transports: St,
          tracesApi: Nt,
          userActionsApi: gt
        } = tt;
        var Lt;
        rt.debug("Initializing logs API");
        let Yt = null;
        const Dt = null !== (Lt = Bt.logArgsSerializer) && void 0 !== Lt ? Lt : FB;
        return {
          pushLog: function(tt) {
            let {
              context: Lt,
              level: dt,
              skipDedupe: xt,
              spanContext: nt,
              timestampOverwriteMs: Ut
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Ar(kt).shouldCapture()) return;
              const Mt = Vr(Lt),
                it = {
                  message: Dt(tt),
                  level: null !== dt && void 0 !== dt ? dt : "log",
                  context: Ht(Mt) ? void 0 : Mt,
                  timestamp: Ut ? Wr(Ut) : ir(),
                  trace: nt ? {
                    trace_id: nt.traceId,
                    span_id: nt.spanId
                  } : Nt.getTraceContext()
                },
                Wt = {
                  message: it.message,
                  level: it.level,
                  context: it.context
                };
              if (!xt && Bt.dedupe && !Qt(Yt) && Zr(Wt, Yt)) return void rt.debug("Skipping log push because it is the same as the last one\n", it);
              const ft = Yt,
                Kt = TN(kt);
              if (Yt !== ft && !xt && Bt.dedupe && Zr(Wt, Yt)) return;
              Yt = Wt;
              const Zt = {
                type: "log",
                payload: it,
                meta: Kt
              };
              rt.debug("Pushing log\n", Zt), OS(gt.getActiveUserAction(), Zt) || St.execute(Zt)
            } catch (Mt) {
              rt.error("Error pushing log\n", Mt)
            }
          }
        }
      }(Yt)), function(tt) {
        let {
          internalLogger: rt,
          config: Bt,
          metas: kt,
          transports: St,
          tracesApi: Nt,
          userActionsApi: gt
        } = tt;
        rt.debug("Initializing measurements API");
        let Lt = null;
        return {
          pushMeasurement: function(tt) {
            let {
              skipDedupe: Yt,
              context: Dt,
              spanContext: dt,
              timestampOverwriteMs: xt
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Ar(kt).shouldCapture()) return;
              const nt = Vr(Dt),
                Ut = Er(Er({}, tt), {}, {
                  trace: dt ? {
                    trace_id: dt.traceId,
                    span_id: dt.spanId
                  } : Nt.getTraceContext(),
                  timestamp: xt ? Wr(xt) : ir(),
                  context: Ht(nt) ? void 0 : nt
                }),
                Mt = {
                  type: Ut.type,
                  values: Ut.values,
                  context: Ut.context
                };
              if (!Yt && Bt.dedupe && !Qt(Lt) && Zr(Mt, Lt)) return void rt.debug("Skipping measurement push because it is the same as the last one\n", Ut);
              const it = Lt,
                Wt = TN(kt);
              if (Lt !== it && !Yt && Bt.dedupe && Zr(Mt, Lt)) return;
              Lt = Mt;
              const ft = {
                type: "measurement",
                payload: Ut,
                meta: Wt
              };
              rt.debug("Pushing measurement\n", ft), OS(gt.getActiveUserAction(), ft) || St.execute(ft)
            } catch (nt) {
              rt.error("Error pushing measurement\n", nt)
            }
          }
        }
      }(Yt)), Dt), gt)
    }

    function RN(tt) {
      const rt = oN(tt),
        Bt = vN(rt, tt);
      if (Mt() && !tt.isolate) return void Bt.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Bt.debug("Initializing");
      const kt = function(tt, rt) {
          let Bt, kt = [],
            St = [],
            Nt = [],
            gt = 0,
            Lt = 0;
          const Yt = () => kt.reduce(((tt, rt) => Object.assign(tt, bt(rt) ? rt() : rt)), {}),
            Dt = () => {
              if (St.length) {
                const tt = Yt();
                St.forEach((rt => rt(tt)))
              }
            };
          return {
            add: function() {
              for (var tt = arguments.length, Bt = new Array(tt), St = 0; St < tt; St++) Bt[St] = arguments[St];
              rt.debug("Adding metas\n", Bt), kt.push(...Bt), Dt()
            },
            remove: function() {
              for (var tt = arguments.length, Bt = new Array(tt), St = 0; St < tt; St++) Bt[St] = arguments[St];
              rt.debug("Removing metas\n", Bt), kt = kt.filter((tt => !Bt.includes(tt))), Dt()
            },
            addListener: tt => {
              rt.debug("Adding metas listener\n", tt), St.push(tt)
            },
            removeListener: tt => {
              rt.debug("Removing metas listener\n", tt), St = St.filter((rt => rt !== tt))
            },
            capture: tt => {
              var rt;
              const kt = void 0 !== Bt,
                St = null !== (rt = Bt) && void 0 !== rt ? rt : Nt;
              kt || (Bt = St, gt = 0, Lt = St.length);
              try {
                for (; gt < Lt;) {
                  const tt = St[gt++];
                  null === tt || void 0 === tt || tt()
                }
                const rt = VN(Yt());
                return null === tt || void 0 === tt || tt(), rt
              } finally {
                kt || (Bt = void 0)
              }
            },
            addCaptureListener: tt => {
              Nt.push(tt)
            },
            removeCaptureListener: tt => {
              Nt = Nt.filter((rt => rt !== tt))
            },
            get value() {
              return Yt()
            }
          }
        }(0, Bt),
        St = qN(rt, Bt, tt, kt),
        Nt = GN(rt, Bt, tt, kt, St),
        gt = function(tt, rt, Bt, kt, St, Nt) {
          rt.debug("Initializing instrumentations");
          const gt = [];
          return {
            add: function() {
              rt.debug("Adding instrumentations");
              for (var Lt = arguments.length, Yt = new Array(Lt), Dt = 0; Dt < Lt; Dt++) Yt[Dt] = arguments[Dt];
              Yt.forEach((Lt => {
                rt.debug(`Adding "${Lt.name}" instrumentation`), gt.some((tt => tt.name === Lt.name)) ? rt.warn(`Instrumentation ${Lt.name} is already added`) : (Lt.unpatchedConsole = tt, Lt.internalLogger = rt, Lt.config = Bt, Lt.metas = kt, Lt.transports = St, Lt.api = Nt, gt.push(Lt), Lt.initialize())
              }))
            },
            get instrumentations() {
              return [...gt]
            },
            remove: function() {
              rt.debug("Removing instrumentations");
              for (var tt = arguments.length, Bt = new Array(tt), kt = 0; kt < tt; kt++) Bt[kt] = arguments[kt];
              Bt.forEach((tt => {
                var Bt, kt;
                rt.debug(`Removing "${tt.name}" instrumentation`);
                const St = gt.reduce(((rt, Bt, kt) => null === rt && Bt.name === tt.name ? kt : null), null);
                null !== St ? (null === (Bt = (kt = gt[St]).destroy) || void 0 === Bt || Bt.call(kt), gt.splice(St, 1)) : rt.warn(`Instrumentation "${tt.name}" is not added`)
              }))
            }
          }
        }(rt, Bt, tt, kt, St, Nt),
        Lt = Wt(rt, Bt, tt, kt, St, Nt, gt);
      return JN(Lt),
        function(tt) {
          tt.transports.add(...tt.config.transports), tt.transports.addBeforeSendHooks(tt.config.beforeSend)
        }(Lt),
        function(tt) {
          tt.instrumentations.add(...tt.config.instrumentations)
        }(Lt), Lt
    }

    function EN(tt) {
      const rt = FN(tt);
      if (rt) return RN(rt)
    }
  },
  10721: function(tt, rt, Bt) {
    var kt;
    ! function(St, Nt) {
      var gt = "function",
        Lt = "undefined",
        Yt = "object",
        Dt = "string",
        dt = "major",
        xt = "model",
        nt = "name",
        Ut = "type",
        Mt = "vendor",
        it = "version",
        Wt = "architecture",
        ft = "console",
        Kt = "mobile",
        Zt = "tablet",
        Xt = "smarttv",
        Qt = "wearable",
        wt = "embedded",
        ht = "Amazon",
        Ot = "Apple",
        jt = "ASUS",
        Pt = "BlackBerry",
        ct = "Browser",
        bt = "Chrome",
        mt = "Firefox",
        yt = "Google",
        Ft = "Honor",
        pt = "Huawei",
        st = "LG",
        Ct = "Microsoft",
        Vt = "Motorola",
        Tt = "Nvidia",
        ut = "OnePlus",
        Jt = "Opera",
        At = "OPPO",
        qt = "Samsung",
        zt = "Sharp",
        lt = "Sony",
        ot = "Xiaomi",
        et = "Zebra",
        Ht = "Facebook",
        vt = "Chromium OS",
        It = "Mac OS",
        Gt = " Browser",
        Rt = function(tt) {
          for (var rt = {}, Bt = 0; Bt < tt.length; Bt++) rt[tt[Bt].toUpperCase()] = tt[Bt];
          return rt
        },
        Et = function(tt, rt) {
          return typeof tt === Dt && -1 !== tr(rt).indexOf(tr(tt))
        },
        tr = function(tt) {
          return tt.toLowerCase()
        },
        rr = function(tt, rt) {
          if (typeof tt === Dt) return tt = tt.replace(/^\s\s*/, ""), typeof rt === Lt ? tt : tt.substring(0, 500)
        },
        Br = function(tt, rt) {
          for (var Bt, kt, St, Lt, Dt, dt, xt = 0; xt < rt.length && !Dt;) {
            var nt = rt[xt],
              Ut = rt[xt + 1];
            for (Bt = kt = 0; Bt < nt.length && !Dt && nt[Bt];)
              if (Dt = nt[Bt++].exec(tt))
                for (St = 0; St < Ut.length; St++) dt = Dt[++kt], typeof(Lt = Ut[St]) === Yt && Lt.length > 0 ? 2 === Lt.length ? typeof Lt[1] == gt ? this[Lt[0]] = Lt[1].call(this, dt) : this[Lt[0]] = Lt[1] : 3 === Lt.length ? typeof Lt[1] !== gt || Lt[1].exec && Lt[1].test ? this[Lt[0]] = dt ? dt.replace(Lt[1], Lt[2]) : Nt : this[Lt[0]] = dt ? Lt[1].call(this, dt, Lt[2]) : Nt : 4 === Lt.length && (this[Lt[0]] = dt ? Lt[3].call(this, dt.replace(Lt[1], Lt[2])) : Nt) : this[Lt] = dt || Nt;
            xt += 2
          }
        },
        kr = function(tt, rt) {
          for (var Bt in rt)
            if (typeof rt[Bt] === Yt && rt[Bt].length > 0) {
              for (var kt = 0; kt < rt[Bt].length; kt++)
                if (Et(rt[Bt][kt], tt)) return "?" === Bt ? Nt : Bt
            } else if (Et(rt[Bt], tt)) return "?" === Bt ? Nt : Bt;
          return rt.hasOwnProperty("*") ? rt["*"] : tt
        },
        Sr = {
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
        Nr = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [it, [nt, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [it, [nt, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [nt, it],
            [/opios[\/ ]+([\w\.]+)/i],
            [it, [nt, Jt + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [it, [nt, Jt + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [it, [nt, Jt]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [it, [nt, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [it, [nt, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [nt, it],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [it, [nt, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [it, [nt, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [it, [nt, "UC" + ct]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [it, [nt, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [it, [nt, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [it, [nt, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [it, [nt, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [it, [nt, "Smart Lenovo " + ct]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [nt, /(.+)/, "$1 Secure " + ct], it
            ],
            [/\bfocus\/([\w\.]+)/i],
            [it, [nt, mt + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [it, [nt, Jt + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [it, [nt, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [it, [nt, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [it, [nt, Jt + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [it, [nt, "MIUI" + Gt]],
            [/fxios\/([\w\.-]+)/i],
            [it, [nt, mt]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [it, [nt, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [nt, /(.+)/, "$1Browser"], it
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [nt, /(.+)/, "$1" + Gt], it
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [it, [nt, qt + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [it, [nt, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [nt, "Sogou Mobile"], it
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [nt, it],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [nt],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [it, nt],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [nt, Ht], it
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [nt, it],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [it, [nt, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [it, [nt, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [it, [nt, bt + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [nt, bt + " WebView"], it
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [it, [nt, "Android " + ct]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [nt, it],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [it, [nt, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [it, nt],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [nt, [it, kr, {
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
            [nt, it],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [nt, "Netscape"], it
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [nt, it],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [it, [nt, mt + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [nt, [it, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [nt, [it, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Wt, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Wt, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Wt, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Wt, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Wt, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Wt, /ower/, "", tr]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Wt, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Wt, tr]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [xt, [Mt, qt],
              [Ut, Zt]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [xt, [Mt, qt],
              [Ut, Kt]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [xt, [Mt, Ot],
              [Ut, Kt]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [xt, [Mt, Ot],
              [Ut, Zt]
            ],
            [/(macintosh);/i],
            [xt, [Mt, Ot]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [xt, [Mt, zt],
              [Ut, Kt]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [xt, [Mt, Ft],
              [Ut, Zt]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [xt, [Mt, Ft],
              [Ut, Kt]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [xt, [Mt, pt],
              [Ut, Zt]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [xt, [Mt, pt],
              [Ut, Kt]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [xt, /_/g, " "],
              [Mt, ot],
              [Ut, Zt]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [xt, /_/g, " "],
              [Mt, ot],
              [Ut, Kt]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [xt, [Mt, At],
              [Ut, Kt]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [xt, [Mt, kr, {
                OnePlus: ["304", "403", "203"],
                "*": At
              }],
              [Ut, Zt]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [xt, [Mt, "Vivo"],
              [Ut, Kt]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [xt, [Mt, "Realme"],
              [Ut, Kt]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [xt, [Mt, Vt],
              [Ut, Kt]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [xt, [Mt, Vt],
              [Ut, Zt]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [xt, [Mt, st],
              [Ut, Zt]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [xt, [Mt, st],
              [Ut, Kt]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [xt, [Mt, "Lenovo"],
              [Ut, Zt]
            ],
            [/(nokia) (t[12][01])/i],
            [Mt, xt, [Ut, Zt]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [xt, /_/g, " "],
              [Ut, Kt],
              [Mt, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [xt, [Mt, yt],
              [Ut, Zt]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [xt, [Mt, yt],
              [Ut, Kt]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [xt, [Mt, lt],
              [Ut, Kt]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [xt, "Xperia Tablet"],
              [Mt, lt],
              [Ut, Zt]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [xt, [Mt, ut],
              [Ut, Kt]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [xt, [Mt, ht],
              [Ut, Zt]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [xt, /(.+)/g, "Fire Phone $1"],
              [Mt, ht],
              [Ut, Kt]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [xt, Mt, [Ut, Zt]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [xt, [Mt, Pt],
              [Ut, Kt]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [xt, [Mt, jt],
              [Ut, Zt]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [xt, [Mt, jt],
              [Ut, Kt]
            ],
            [/(nexus 9)/i],
            [xt, [Mt, "HTC"],
              [Ut, Zt]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Mt, [xt, /_/g, " "],
              [Ut, Kt]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [xt, [Mt, "TCL"],
              [Ut, Zt]
            ],
            [/(itel) ((\w+))/i],
            [
              [Mt, tr], xt, [Ut, kr, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [xt, [Mt, "Acer"],
              [Ut, Zt]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [xt, [Mt, "Meizu"],
              [Ut, Kt]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [xt, [Mt, "Ulefone"],
              [Ut, Kt]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [xt, [Mt, "Energizer"],
              [Ut, Kt]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [xt, [Mt, "Cat"],
              [Ut, Kt]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [xt, [Mt, "Smartfren"],
              [Ut, Kt]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [xt, [Mt, "Nothing"],
              [Ut, Kt]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [xt, [Mt, "Archos"],
              [Ut, Zt]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [xt, [Mt, "Archos"],
              [Ut, Kt]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Mt, xt, [Ut, Zt]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Mt, xt, [Ut, Kt]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Mt, xt, [Ut, Zt]],
            [/(surface duo)/i],
            [xt, [Mt, Ct],
              [Ut, Zt]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [xt, [Mt, "Fairphone"],
              [Ut, Kt]
            ],
            [/(u304aa)/i],
            [xt, [Mt, "AT&T"],
              [Ut, Kt]
            ],
            [/\bsie-(\w*)/i],
            [xt, [Mt, "Siemens"],
              [Ut, Kt]
            ],
            [/\b(rct\w+) b/i],
            [xt, [Mt, "RCA"],
              [Ut, Zt]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [xt, [Mt, "Dell"],
              [Ut, Zt]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [xt, [Mt, "Verizon"],
              [Ut, Zt]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [xt, [Mt, "Barnes & Noble"],
              [Ut, Zt]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [xt, [Mt, "NuVision"],
              [Ut, Zt]
            ],
            [/\b(k88) b/i],
            [xt, [Mt, "ZTE"],
              [Ut, Zt]
            ],
            [/\b(nx\d{3}j) b/i],
            [xt, [Mt, "ZTE"],
              [Ut, Kt]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [xt, [Mt, "Swiss"],
              [Ut, Kt]
            ],
            [/\b(zur\d{3}) b/i],
            [xt, [Mt, "Swiss"],
              [Ut, Zt]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [xt, [Mt, "Zeki"],
              [Ut, Zt]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Mt, "Dragon Touch"], xt, [Ut, Zt]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [xt, [Mt, "Insignia"],
              [Ut, Zt]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [xt, [Mt, "NextBook"],
              [Ut, Zt]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Mt, "Voice"], xt, [Ut, Kt]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Mt, "LvTel"], xt, [Ut, Kt]
            ],
            [/\b(ph-1) /i],
            [xt, [Mt, "Essential"],
              [Ut, Kt]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [xt, [Mt, "Envizen"],
              [Ut, Zt]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [xt, [Mt, "MachSpeed"],
              [Ut, Zt]
            ],
            [/\btu_(1491) b/i],
            [xt, [Mt, "Rotor"],
              [Ut, Zt]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [xt, [Mt, Tt],
              [Ut, Zt]
            ],
            [/(sprint) (\w+)/i],
            [Mt, xt, [Ut, Kt]],
            [/(kin\.[onetw]{3})/i],
            [
              [xt, /\./g, " "],
              [Mt, Ct],
              [Ut, Kt]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [xt, [Mt, et],
              [Ut, Zt]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [xt, [Mt, et],
              [Ut, Kt]
            ],
            [/smart-tv.+(samsung)/i],
            [Mt, [Ut, Xt]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [xt, /^/, "SmartTV"],
              [Mt, qt],
              [Ut, Xt]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Mt, st],
              [Ut, Xt]
            ],
            [/(apple) ?tv/i],
            [Mt, [xt, Ot + " TV"],
              [Ut, Xt]
            ],
            [/crkey/i],
            [
              [xt, bt + "cast"],
              [Mt, yt],
              [Ut, Xt]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [xt, [Mt, ht],
              [Ut, Xt]
            ],
            [/(shield \w+ tv)/i],
            [xt, [Mt, Tt],
              [Ut, Xt]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [xt, [Mt, zt],
              [Ut, Xt]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [xt, [Mt, lt],
              [Ut, Xt]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [xt, [Mt, ot],
              [Ut, Xt]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Mt, xt, [Ut, Xt]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Mt, rr],
              [xt, rr],
              [Ut, Xt]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [xt, [Ut, Xt]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Ut, Xt]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Mt, xt, [Ut, ft]],
            [/droid.+; (shield)( bui|\))/i],
            [xt, [Mt, Tt],
              [Ut, ft]
            ],
            [/(playstation \w+)/i],
            [xt, [Mt, lt],
              [Ut, ft]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [xt, [Mt, Ct],
              [Ut, ft]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [xt, [Mt, qt],
              [Ut, Qt]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Mt, xt, [Ut, Qt]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [xt, [Mt, At],
              [Ut, Qt]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [xt, [Mt, Ot],
              [Ut, Qt]
            ],
            [/(opwwe\d{3})/i],
            [xt, [Mt, ut],
              [Ut, Qt]
            ],
            [/(moto 360)/i],
            [xt, [Mt, Vt],
              [Ut, Qt]
            ],
            [/(smartwatch 3)/i],
            [xt, [Mt, lt],
              [Ut, Qt]
            ],
            [/(g watch r)/i],
            [xt, [Mt, st],
              [Ut, Qt]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [xt, [Mt, et],
              [Ut, Qt]
            ],
            [/droid.+; (glass) \d/i],
            [xt, [Mt, yt],
              [Ut, Qt]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Mt, xt, [Ut, Qt]],
            [/; (quest( \d| pro)?)/i],
            [xt, [Mt, Ht],
              [Ut, Qt]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Mt, [Ut, wt]],
            [/(aeobc)\b/i],
            [xt, [Mt, ht],
              [Ut, wt]
            ],
            [/(homepod).+mac os/i],
            [xt, [Mt, Ot],
              [Ut, wt]
            ],
            [/windows iot/i],
            [
              [Ut, wt]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [xt, [Ut, Kt]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [xt, [Ut, Zt]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Ut, Zt]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Ut, Kt]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [xt, [Mt, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [it, [nt, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [nt, it],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [it, [nt, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [nt, it],
            [/ladybird\//i],
            [
              [nt, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [it, nt]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [nt, it],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [nt, [it, kr, Sr]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [it, kr, Sr],
              [nt, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [it, /_/g, "."],
              [nt, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [nt, It],
              [it, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [it, nt],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [nt, /(.+)/, "$1 Touch"], it
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [nt, it],
            [/\(bb(10);/i],
            [it, [nt, Pt]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [it, [nt, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [it, [nt, mt + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [it, [nt, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [it, [nt, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [it, [nt, bt + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [nt, vt], it
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [nt, it],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [nt, "Solaris"], it
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [nt, it]
          ]
        },
        gr = function(tt, rt) {
          if (typeof tt === Yt && (rt = tt, tt = Nt), !(this instanceof gr)) return new gr(tt, rt).getResult();
          var Bt = typeof St !== Lt && St.navigator ? St.navigator : Nt,
            kt = tt || (Bt && Bt.userAgent ? Bt.userAgent : ""),
            ft = Bt && Bt.userAgentData ? Bt.userAgentData : Nt,
            Xt = rt ? function(tt, rt) {
              var Bt = {};
              for (var kt in tt) rt[kt] && rt[kt].length % 2 === 0 ? Bt[kt] = rt[kt].concat(tt[kt]) : Bt[kt] = tt[kt];
              return Bt
            }(Nr, rt) : Nr,
            Qt = Bt && Bt.userAgent == kt;
          return this.getBrowser = function() {
            var tt, rt = {};
            return rt[nt] = Nt, rt[it] = Nt, Br.call(rt, kt, Xt.browser), rt[dt] = typeof(tt = rt[it]) === Dt ? tt.replace(/[^\d\.]/g, "").split(".")[0] : Nt, Qt && Bt && Bt.brave && typeof Bt.brave.isBrave == gt && (rt[nt] = "Brave"), rt
          }, this.getCPU = function() {
            var tt = {};
            return tt[Wt] = Nt, Br.call(tt, kt, Xt.cpu), tt
          }, this.getDevice = function() {
            var tt = {};
            return tt[Mt] = Nt, tt[xt] = Nt, tt[Ut] = Nt, Br.call(tt, kt, Xt.device), Qt && !tt[Ut] && ft && ft.mobile && (tt[Ut] = Kt), Qt && "Macintosh" == tt[xt] && Bt && typeof Bt.standalone !== Lt && Bt.maxTouchPoints && Bt.maxTouchPoints > 2 && (tt[xt] = "iPad", tt[Ut] = Zt), tt
          }, this.eW = function() {
            var tt = {};
            return tt[nt] = Nt, tt[it] = Nt, Br.call(tt, kt, Xt.engine), tt
          }, this.getOS = function() {
            var tt = {};
            return tt[nt] = Nt, tt[it] = Nt, Br.call(tt, kt, Xt.os), Qt && !tt[nt] && ft && ft.platform && "Unknown" != ft.platform && (tt[nt] = ft.platform.replace(/chrome os/i, vt).replace(/macos/i, It)), tt
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.eW(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return kt
          }, this.setUA = function(tt) {
            return kt = typeof tt === Dt && tt.length > 500 ? rr(tt, 500) : tt, this
          }, this.setUA(kt), this
        };
      gr.VERSION = "1.0.41", gr.BROWSER = Rt([nt, it, dt]), gr.CPU = Rt([Wt]), gr.DEVICE = Rt([xt, Mt, Ut, ft, Kt, Xt, Zt, Qt, wt]), gr.ENGINE = gr.OS = Rt([nt, it]), typeof rt !== Lt ? (tt.exports && (rt = tt.exports = gr), rt.UAParser = gr) : Bt.amdO ? (kt = function() {
        return gr
      }.call(rt, Bt, rt, tt)) === Nt || (tt.exports = kt) : typeof St !== Lt && (St.UAParser = gr);
      var Lr = typeof St !== Lt && (St.jQuery || St.Zepto);
      if (Lr && !Lr.ua) {
        var Yr = new gr;
        Lr.ua = Yr.getResult(), Lr.ua.get = function() {
          return Yr.getUA()
        }, Lr.ua.set = function(tt) {
          Yr.setUA(tt);
          var rt = Yr.getResult();
          for (var Bt in rt) Lr.ua[Bt] = rt[Bt]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);