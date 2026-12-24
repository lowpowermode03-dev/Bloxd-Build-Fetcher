export const id = 41;
export const ids = [41];
export const modules = {
  10732: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BaseExtension: () => UU,
      BaseInstrumentation: () => eU,
      BaseTransport: () => CR,
      CSPInstrumentation: () => gR,
      ConsoleInstrumentation: () => EU,
      ConsoleTransport: () => RW,
      EVENT_CLICK: () => Ou,
      EVENT_NAVIGATION: () => tu,
      EVENT_ROUTE_CHANGE: () => ku,
      EVENT_SESSION_EXTEND: () => gu,
      EVENT_SESSION_RESUME: () => hu,
      EVENT_SESSION_START: () => qu,
      EVENT_VIEW_CHANGED: () => Tu,
      ErrorsInstrumentation: () => NU,
      FetchTransport: () => tW,
      InternalLoggerLevel: () => bu,
      LogLevel: () => OU,
      MAX_SESSION_PERSISTENCE_TIME: () => Gi,
      NavigationInstrumentation: () => xR,
      Observable: () => sU,
      PerformanceInstrumentation: () => we,
      PersistentSessionsManager: () => cu,
      SESSION_EXPIRATION_TIME: () => Wi,
      SESSION_INACTIVITY_TIME: () => mi,
      STORAGE_KEY: () => Ri,
      SessionInstrumentation: () => WU,
      TransportItemType: () => iW,
      UserActionInstrumentation: () => hR,
      UserActionState: () => QR,
      VERSION: () => RU,
      ViewInstrumentation: () => KU,
      VolatileSessionsManager: () => ou,
      WebVitalsInstrumentation: () => fe,
      allLogLevels: () => TU,
      browserMeta: () => wR,
      buildStackFrame: () => mU,
      captureMetas: () => KW,
      createInternalLogger: () => rW,
      createPromiseBuffer: () => ZW,
      createSession: () => pR,
      deepEqual: () => su,
      defaultEventDomain: () => ei,
      defaultExceptionType: () => rU,
      defaultGlobalObjectKey: () => kW,
      defaultInternalLoggerLevel: () => wu,
      defaultLogLevel: () => tU,
      faro: () => Xi,
      genShortID: () => du,
      getCurrentTimestamp: () => Qu,
      getDataFromSafariExtensions: () => ZU,
      getIgnoreUrls: () => wi,
      getInternalFaroFromGlobalObject: () => Pi,
      getStackFramesFromError: () => QU,
      getTransportBody: () => eW,
      getUrlFromResource: () => Li,
      getWebInstrumentations: () => aR,
      globalObject: () => vi,
      initializeFaro: () => CW,
      internalGlobalObjectKey: () => Si,
      isArray: () => ni,
      isBoolean: () => gi,
      isDomError: () => oi,
      isDomException: () => Fi,
      isElement: () => ai,
      isElementDefined: () => xi,
      isEmpty: () => Ji,
      isError: () => Ki,
      isErrorDefined: () => yi,
      isErrorEvent: () => ci,
      isEvent: () => Ni,
      isEventDefined: () => fi,
      isFunction: () => ji,
      isInstanceOf: () => di,
      isInt: () => qi,
      isInternalFaroOnGlobalObject: () => Zi,
      isMap: () => Mi,
      isMapDefined: () => Ai,
      isNull: () => Oi,
      isNumber: () => Ti,
      isObject: () => ki,
      isPrimitive: () => Ei,
      isRegExp: () => Vi,
      isString: () => ti,
      isSymbol: () => ri,
      isSyntheticEvent: () => bi,
      isThenable: () => Hi,
      isToString: () => Yi,
      isTypeof: () => zi,
      isUndefined: () => si,
      makeCoreConfig: () => VW,
      noop: () => Mu,
      osMeta: () => BR,
      parseStacktrace: () => zU,
      sdkMeta: () => LR,
      setInternalFaroOnGlobalObject: () => Di,
      transportItemTypeToBodyKey: () => uW,
      unknownString: () => yU,
      userActionDataAttribute: () => Be,
      userActionTimeoutDataAttribute: () => pe
    });
    const ei = "browser",
      Ri = "com.grafana.faro.session",
      Wi = 144e5,
      mi = 9e5,
      li = 1e3,
      Gi = mi,
      Ii = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Gi
      };
    const vi = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Ui.g ? Ui.g : "undefined" !== typeof self ? self : void 0;
    const Si = "_faroInternal";

    function Pi() {
      return vi[Si]
    }

    function Di(ii) {
      ii.config.isolate ? ii.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ii.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(vi, Si, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ii
      }))
    }

    function Zi() {
      return Si in vi
    }
    let Xi = {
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

    function Qi(ii, ui, Ui, ei, Ri, Wi, mi) {
      return ui.debug("Initializing Faro"), Xi = {
          api: Wi,
          config: Ui,
          instrumentations: mi,
          internalLogger: ui,
          metas: ei,
          pause: Ri.pause,
          transports: Ri,
          unpatchedConsole: ii,
          unpause: Ri.unpause
        }, Di(Xi),
        function(ii) {
          if (ii.config.preventGlobalExposure) ii.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ii.internalLogger.debug(`Registering public faro reference in the global scope using "${ii.config.globalObjectKey}" key`), ii.config.globalObjectKey in vi) return void ii.internalLogger.warn(`Skipping global registration due to key "${ii.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(vi, ii.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ii
            })
          }
        }(Xi), Xi
    }

    function zi(ii, ui) {
      return typeof ii === ui
    }

    function Yi(ii, ui) {
      return Object.prototype.toString.call(ii) === `[object ${ui}]`
    }

    function di(ii, ui) {
      try {
        return ii instanceof ui
      } catch (Ui) {
        return !1
      }
    }
    const si = ii => zi(ii, "undefined"),
      Oi = ii => zi(ii, "null"),
      ti = ii => zi(ii, "string"),
      Ti = ii => zi(ii, "number") && !isNaN(ii) || zi(ii, "bigint"),
      qi = ii => Ti(ii) && Number.isInteger(ii),
      gi = ii => zi(ii, "boolean"),
      ri = ii => zi(ii, "symbol"),
      ki = ii => !Oi(ii) && zi(ii, "object"),
      ji = ii => zi(ii, "function"),
      ni = ii => Yi(ii, "Array"),
      Vi = ii => Yi(ii, "RegExp"),
      Hi = ii => ji(null === ii || void 0 === ii ? void 0 : ii.then),
      Ei = ii => !ki(ii) && !ji(ii),
      fi = "undefined" !== typeof Event,
      Ni = ii => fi && di(ii, Event),
      yi = "undefined" !== typeof Error,
      Ki = ii => yi && di(ii, Error),
      ci = ii => Yi(ii, "ErrorEvent"),
      oi = ii => Yi(ii, "DOMError"),
      Fi = ii => Yi(ii, "DOMException"),
      xi = "undefined" !== typeof Element,
      ai = ii => xi && di(ii, Element),
      Ai = "undefined" !== typeof Map,
      Mi = ii => Ai && di(ii, Map),
      bi = ii => ki(ii) && "nativeEvent" in ii && "preventDefault" in ii && "stopPropagation" in ii;

    function Ji(ii) {
      return null == ii || (ni(ii) || ti(ii) ? 0 === ii.length : !!ki(ii) && 0 === Object.keys(ii).length)
    }

    function wi() {
      return Xi.transports.transports.flatMap((ii => ii.getIgnoreUrls()))
    }

    function Bi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return wi().some((ui => ii && null != ii.match(ui)))
    }

    function Li(ii) {
      return ti(ii) ? ii : ii instanceof URL ? ii.href : !Ji(ii) && ji(null === ii || void 0 === ii ? void 0 : ii.toString) ? ii.toString() : void 0
    }
    const Ci = "sessionStorage",
      iu = "localStorage";

    function uu(ii) {
      try {
        let ui;
        ui = window[ii];
        const Ui = "__faro_storage_test__";
        return ui.setItem(Ui, Ui), ui.removeItem(Ui), !0
      } catch (Ui) {
        var ui;
        return null === (ui = Xi.internalLogger) || void 0 === ui || ui.info(`Web storage of type ${ii} is not available. Reason: ${Ui}`), !1
      }
    }

    function Uu(ii, ui) {
      return lu(ui) ? window[ui].getItem(ii) : null
    }

    function eu(ii, ui, Ui) {
      if (lu(Ui)) try {
        window[Ui].setItem(ii, ui)
      } catch (ei) {}
    }

    function Ru(ii, ui) {
      lu(ui) && window[ui].removeItem(ii)
    }
    const Wu = uu(iu),
      mu = uu(Ci);

    function lu(ii) {
      return ii === iu ? Wu : ii === Ci && mu
    }

    function Gu(ii) {
      return Gu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Gu(ii)
    }

    function Iu(ii) {
      var ui = function(ii, ui) {
        if ("object" != Gu(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Gu(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Gu(ui) ? ui : ui + ""
    }

    function vu(ii, ui, Ui) {
      return (ui = Iu(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Su(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Pu(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Su(Object(Ui), !0).forEach((function(ui) {
          vu(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Su(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Du() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xi;
      var ui, Ui, ei;
      const Ri = ii.config.sessionTracking,
        Wi = null !== (ui = null !== (Ui = null === Ri || void 0 === Ri || null === (ei = Ri.sampler) || void 0 === ei ? void 0 : ei.call(Ri, {
          metas: ii.metas.value
        })) && void 0 !== Ui ? Ui : null === Ri || void 0 === Ri ? void 0 : Ri.samplingRate) && void 0 !== ui ? ui : 1,
        mi = "number" === typeof Wi ? function(ii) {
          return Math.min(1, Math.max(0, ii))
        }(Wi) : 0;
      if (!(mi > 0)) return !1;
      if (1 === mi) return !0;
      try {
        const ii = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ii || void 0 === ii ? void 0 : ii.getRandomValues)) {
          const ui = new Uint32Array(1);
          return ii.getRandomValues(ui), ui[0] / Math.pow(2, 32) < mi
        }
      } catch (li) {}
      return Math.random() < mi
    }

    function Zu() {
      return Date.now()
    }

    function Xu() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Qu() {
      return (new Date).toISOString()
    }

    function zu(ii) {
      return new Date(ii).toISOString()
    }
    const Yu = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function du() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const ui = new Uint32Array(ii),
        Ui = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Ui || void 0 === Ui ? void 0 : Ui.getRandomValues) Ui.getRandomValues(ui);
      else
        for (let Ri = 0; Ri < ii; Ri++) ui[Ri] = Math.floor(4294967296 * Math.random());
      let ei = "";
      for (let Ri = 0; Ri < ii; Ri++) ei += Yu[ui[Ri] % 59];
      return ei
    }

    function su(ii, ui) {
      if (ii === ui) return !0;
      if (zi(ii, "number") && isNaN(ii)) return zi(ui, "number") && isNaN(ui);
      const Ui = ni(ii),
        ei = ni(ui);
      if (Ui !== ei) return !1;
      if (Ui && ei) {
        const Ui = ii.length;
        if (Ui !== ui.length) return !1;
        for (let ei = Ui; 0 !== ei--;)
          if (!su(ii[ei], ui[ei])) return !1;
        return !0
      }
      const Ri = ki(ii),
        Wi = ki(ui);
      if (Ri !== Wi) return !1;
      if (ii && ui && Ri && Wi) {
        const Ui = Object.keys(ii),
          ei = Object.keys(ui);
        if (Ui.length !== ei.length) return !1;
        for (let ii of Ui)
          if (!ei.includes(ii)) return !1;
        for (let Ri of Ui)
          if (!su(ii[Ri], ui[Ri])) return !1;
        return !0
      }
      return !1
    }
    const Ou = "click",
      tu = "navigation",
      Tu = "view_changed",
      qu = "session_start",
      hu = "session_resume",
      gu = "session_extend",
      ru = "service_name_override",
      ku = "route_change";

    function ju() {
      let {
        sessionId: ii,
        started: ui,
        lastActivity: Ui,
        isSampled: ei = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Ri = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xi;
      var Wi;
      const mi = Zu(),
        li = null === (Wi = Ri.config) || void 0 === Wi || null === (Wi = Wi.sessionTracking) || void 0 === Wi ? void 0 : Wi.generateSessionId;
      return null == ii && (ii = "function" === typeof li ? li() : du()), {
        sessionId: ii,
        lastActivity: null !== Ui && void 0 !== Ui ? Ui : mi,
        started: null !== ui && void 0 !== ui ? ui : mi,
        isSampled: ei
      }
    }

    function nu(ii) {
      if (null == ii) return !1;
      const ui = Zu();
      return ui - ii.started < 144e5 && ui - ii.lastActivity < mi
    }

    function Vu(ii) {
      let {
        fetchUserSession: ui,
        storeUserSession: Ui,
        adoptSession: ei,
        updateInterval: Ri = 0
      } = ii, li = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xi, Gi = 0;
      return function() {
        let {
          forceSessionExtend: ii = !1,
          refreshActivity: Ii = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var vi, Si;
        if (!ui || !Ui) return;
        const Pi = Zu();
        if (!ii && Pi < Gi && Gi - Pi <= Ri) return;
        const Di = li.config.sessionTracking,
          Zi = null === Di || void 0 === Di ? void 0 : Di.persistent;
        if (Zi && !Wu || !Zi && !mu) return;
        const Xi = ui();
        if (Gi = Math.min(Pi + Ri, (null !== (vi = null === Xi || void 0 === Xi ? void 0 : Xi.started) && void 0 !== vi ? vi : Pi) + Wi, (null !== (Si = null === Xi || void 0 === Xi ? void 0 : Xi.lastActivity) && void 0 !== Si ? Si : Pi) + mi), !1 === ii && nu(Xi)) {
          var Qi;
          Ii && Ui(Pu(Pu({}, Xi), {}, {
            lastActivity: Pi
          }));
          const ii = null === (Qi = li.metas.value.session) || void 0 === Qi ? void 0 : Qi.id;
          null != ei && null != Xi.sessionMeta && Xi.sessionId !== ii && ei(Xi.sessionMeta)
        } else {
          var zi, Yi, di;
          let ii = Eu(ju({
            isSampled: Du(li)
          }, li), Xi, li);
          Gi = Pi + Ri, Ui(ii), null === (zi = li.api) || void 0 === zi || zi.setSession(ii.sessionMeta), null === Di || void 0 === Di || null === (Yi = Di.onSessionChange) || void 0 === Yi || Yi.call(Di, null !== (di = null === Xi || void 0 === Xi ? void 0 : Xi.sessionMeta) && void 0 !== di ? di : null, ii.sessionMeta)
        }
      }
    }

    function Hu(ii) {
      let ui, {
          fetchUserSession: Ui,
          storeUserSession: ei,
          updateInterval: Ri = 0
        } = ii,
        Wi = 0;
      return ii => {
        const mi = Zu();
        if (ii === ui && mi < Wi && Wi - mi <= Ri) return;
        ui = ii, Wi = mi + Ri;
        const li = Ui();
        (null === li || void 0 === li ? void 0 : li.sessionId) === ii && nu(li) && ei(Pu(Pu({}, li), {}, {
          lastActivity: mi
        }))
      }
    }

    function Eu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xi;
      var ei, Ri, Wi, mi, li, Gi;
      const Ii = Pu(Pu({}, ii), {}, {
          sessionMeta: {
            id: ii.sessionId,
            attributes: Nu(Pu(Pu(Pu({}, null === (ei = Ui.config.sessionTracking) || void 0 === ei || null === (ei = ei.session) || void 0 === ei ? void 0 : ei.attributes), null !== (Ri = null === (Wi = Ui.metas.value.session) || void 0 === Wi ? void 0 : Wi.attributes) && void 0 !== Ri ? Ri : {}), {}, {
              isSampled: ii.isSampled.toString()
            }))
          }
        }),
        vi = null !== (mi = null === (li = Ui.metas.value.session) || void 0 === li ? void 0 : li.overrides) && void 0 !== mi ? mi : null === ui || void 0 === ui || null === (Gi = ui.sessionMeta) || void 0 === Gi ? void 0 : Gi.overrides;
      Ji(vi) || (Ii.sessionMeta.overrides = vi);
      const Si = null === ui || void 0 === ui ? void 0 : ui.sessionId;
      return null != Si && (Ii.sessionMeta.attributes.previousSession = Si), Ii
    }

    function fu(ii) {
      let {
        fetchUserSession: ui,
        storeUserSession: Ui
      } = ii, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xi, Ri = !1;
      return function(ii) {
        if (Ri) return;
        const Wi = ii.session,
          mi = ui();
        let li = null === Wi || void 0 === Wi ? void 0 : Wi.id;
        const Gi = null === Wi || void 0 === Wi ? void 0 : Wi.attributes,
          Ii = null === Wi || void 0 === Wi ? void 0 : Wi.overrides,
          vi = null === mi || void 0 === mi ? void 0 : mi.sessionMeta,
          Si = null === vi || void 0 === vi ? void 0 : vi.overrides,
          Pi = !!Ii && !su(Ii, Si),
          Di = !!Gi && !su(Gi, null === vi || void 0 === vi ? void 0 : vi.attributes);
        if (Wi && li !== (null === mi || void 0 === mi ? void 0 : mi.sessionId) || Di || Pi) {
          var Zi, Xi;
          const ii = null != mi && li === mi.sessionId,
            ui = Eu(ii ? mi : ju({
              sessionId: li,
              isSampled: Du(ei)
            }, ei), mi, ei),
            Wi = null === mi || void 0 === mi || null === (Zi = mi.sessionMeta) || void 0 === Zi || null === (Zi = Zi.attributes) || void 0 === Zi ? void 0 : Zi.previousSession;
          ii && null != Wi && Wi !== ui.sessionId && (ui.sessionMeta.attributes.previousSession = Wi), (null === (Xi = ui.sessionMeta.attributes) || void 0 === Xi ? void 0 : Xi.previousSession) === ui.sessionId && delete ui.sessionMeta.attributes.previousSession, Ui(ui),
            function(ii, ui) {
              let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Ri, Wi, mi;
              if (!ui) return;
              const li = Ui.serviceName,
                Gi = null !== (Ri = null !== (Wi = ei.serviceName) && void 0 !== Wi ? Wi : null === (mi = ii.metas.value.app) || void 0 === mi ? void 0 : mi.name) && void 0 !== Ri ? Ri : "";
              li && li !== Gi && ii.api.pushEvent(ru, {
                serviceName: li,
                previousServiceName: Gi
              })
            }(ei, Pi, Ii, Si), Ri = !0;
          try {
            ei.api.setSession(ui.sessionMeta)
          } finally {
            Ri = !1
          }
        }
      }
    }

    function Nu(ii) {
      const ui = {};
      for (const Ui of Object.keys(ii)) {
        const ei = ii[Ui];
        void 0 !== ei && (ui[Ui] = ei)
      }
      return ui
    }

    function yu() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ii && void 0 !== ii ? ii : {}, function() {
        const ii = new WeakSet;
        return function(ui, Ui) {
          if (ki(Ui) && null !== Ui) {
            if (ii.has(Ui)) return null;
            ii.add(Ui)
          }
          return Ui
        }
      }())
    }

    function Ku() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ui = {};
      for (const [Ui, ei] of Object.entries(ii)) ui[Ui] = ki(ei) && null !== ei ? yu(ei) : String(ei);
      return ui
    }
    var cu = class ii {
      constructor() {
        var ui = this;
        let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xi;
        this.context = Ui, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ii => {
          this.adopting = !0;
          try {
            var ui;
            null === (ui = this.context.api) || void 0 === ui || ui.setSession(ii)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ii = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ui.updateUserSession({
            refreshActivity: ii
          })
        }, this.recordActivity = Hu({
          fetchUserSession: ii.fetchUserSession,
          storeUserSession: ii.storeUserSession,
          updateInterval: li
        }), this.updateUserSession = Vu({
          fetchUserSession: ii.fetchUserSession,
          storeUserSession: ii.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: li
        }, Ui), this.init()
      }
      static removeUserSession() {
        Ru(Ri, ii.storageTypeLocal)
      }
      static storeUserSession(ui) {
        eu(Ri, yu(ui), ii.storageTypeLocal)
      }
      static fetchUserSession() {
        const ui = Uu(Ri, ii.storageTypeLocal);
        return ui ? JSON.parse(ui) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ii;
            this.updateSession({
              refreshActivity: !1
            });
            const ui = null === (ii = this.context.api) || void 0 === ii || null === (ii = ii.getSession()) || void 0 === ii ? void 0 : ii.id;
            ui && this.recordActivity(ui)
          }
        })), this.context.metas.addListener(fu({
          fetchUserSession: ii.fetchUserSession,
          storeUserSession: ii.storeUserSession
        }, this.context))
      }
    };
    cu.storageTypeLocal = iu;
    var ou = class ii {
      constructor() {
        var ui = this;
        let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xi;
        this.context = Ui, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ii = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ui.updateUserSession({
            refreshActivity: ii
          })
        }, this.recordActivity = Hu({
          fetchUserSession: ii.fetchUserSession,
          storeUserSession: ii.storeUserSession,
          updateInterval: li
        }), this.updateUserSession = Vu({
          fetchUserSession: ii.fetchUserSession,
          storeUserSession: ii.storeUserSession,
          updateInterval: li
        }, Ui), this.init()
      }
      static removeUserSession() {
        Ru(Ri, ii.storageTypeSession)
      }
      static storeUserSession(ui) {
        eu(Ri, yu(ui), ii.storageTypeSession)
      }
      static fetchUserSession() {
        const ui = Uu(Ri, ii.storageTypeSession);
        return ui ? JSON.parse(ui) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ii;
            this.updateSession({
              refreshActivity: !1
            });
            const ui = null === (ii = this.context.api) || void 0 === ii || null === (ii = ii.getSession()) || void 0 === ii ? void 0 : ii.id;
            ui && this.recordActivity(ui)
          }
        })), this.context.metas.addListener(fu({
          fetchUserSession: ii.fetchUserSession,
          storeUserSession: ii.storeUserSession
        }, this.context))
      }
    };
    ou.storageTypeSession = Ci;
    const Fu = new WeakMap;

    function xu(ii) {
      let ui = Fu.get(ii);
      if (!ui) {
        let Ui = [],
          ei = [];
        ui = {
          addSessionUpdateListener: ii => {
            Ui.push(ii)
          },
          removeSessionUpdateListener: ii => {
            Ui = Ui.filter((ui => ui !== ii))
          },
          notifySessionUpdate: ii => {
            Ui.forEach((ui => ui(ii)))
          },
          shouldCapture: () => ei.every((ii => ii())),
          addCaptureFilter: ii => {
            ei.push(ii)
          },
          removeCaptureFilter: ii => {
            ei = ei.filter((ui => ui !== ii))
          }
        }, Fu.set(ii, ui)
      }
      return ui
    }
    var au = class {
      constructor(ii, ui, Ui) {
        this.metas = ii, this.transports = ui, this.onActivate = Ui, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ii => {
          var ui, Ui, ei;
          const Ri = this.pending;
          var Wi, mi;
          if ("overrides" === ii.type) return void(this.pending = {
            reset: null !== (Wi = null === Ri || void 0 === Ri ? void 0 : Ri.reset) && void 0 !== Wi && Wi,
            inheritOverrides: null === (mi = null === Ri || void 0 === Ri ? void 0 : Ri.inheritOverrides) || void 0 === mi || mi,
            session: Pu(Pu({}, null === Ri || void 0 === Ri ? void 0 : Ri.session), {}, {
              overrides: Pu(Pu({}, null === Ri || void 0 === Ri ? void 0 : Ri.session.overrides), ii.overrides)
            })
          });
          const li = ii.session,
            Gi = Ji(li) || null != li && "id" in li && !li.id,
            Ii = null !== (ui = null === li || void 0 === li ? void 0 : li.overrides) && void 0 !== ui ? ui : null === Ri || void 0 === Ri ? void 0 : Ri.session.overrides;
          this.pending = {
            reset: Gi || !(null === li || void 0 === li ? void 0 : li.id) && null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.reset) && void 0 !== Ui && Ui,
            inheritOverrides: !(!ii.overrides && void 0 !== (null === li || void 0 === li ? void 0 : li.overrides)) && (null === (ei = null === Ri || void 0 === Ri ? void 0 : Ri.inheritOverrides) || void 0 === ei || ei),
            session: {
              id: null === li || void 0 === li ? void 0 : li.id,
              attributes: (null === li || void 0 === li ? void 0 : li.attributes) && Pu({}, li.attributes),
              overrides: ii.overrides ? Pu(Pu({}, null === Ri || void 0 === Ri ? void 0 : Ri.session.overrides), ii.overrides) : Ii && Pu({}, Ii)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ii, ui;
        this.waiting = !0, xu(this.metas).addSessionUpdateListener(this.recordUpdate), xu(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ii = (ui = this.metas).addCaptureListener) || void 0 === ii || ii.call(ui, this.activate), this.activate()
      }
      destroy() {
        var ii, ui;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), xu(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ii = (ui = this.metas).removeCaptureListener) || void 0 === ii || ii.call(ui, this.activate), xu(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Au(ii) {
      return (null === ii || void 0 === ii ? void 0 : ii.persistent) ? cu : ou
    }

    function Mu() {}
    let bu = function(ii) {
      return ii[ii.OFF = 0] = "OFF", ii[ii.ERROR = 1] = "ERROR", ii[ii.WARN = 2] = "WARN", ii[ii.INFO = 3] = "INFO", ii[ii.VERBOSE = 4] = "VERBOSE", ii
    }({});
    const Ju = {
        debug: Mu,
        error: Mu,
        info: Mu,
        prefix: "Faro",
        warn: Mu
      },
      wu = 1;

    function Bu(ii) {
      return Bu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Bu(ii)
    }

    function pu(ii) {
      var ui = function(ii, ui) {
        if ("object" != Bu(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Bu(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Bu(ui) ? ui : ui + ""
    }

    function Lu(ii, ui, Ui) {
      return (ui = pu(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Cu(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function iU(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Cu(Object(Ui), !0).forEach((function(ui) {
          Lu(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Cu(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }
    const uU = iU({}, console);
    var UU = class {
        constructor() {
          this.unpatchedConsole = uU, this.internalLogger = Ju, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          this.internalLogger.debug(`${this.name}\n`, ...ui)
        }
        logInfo() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          this.internalLogger.info(`${this.name}\n`, ...ui)
        }
        logWarn() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          this.internalLogger.warn(`${this.name}\n`, ...ui)
        }
        logError() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          this.internalLogger.error(`${this.name}\n`, ...ui)
        }
      },
      eU = class extends UU {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const RU = "2.12.1";
    var WU = class extends eU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = RU, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ii) {
        var ui;
        const Ui = ii.session;
        if (Ui && Ui.id !== (null === (ui = this.notifiedSession) || void 0 === ui ? void 0 : ui.id)) {
          var ei;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Ui);
          if (this.notifiedSession && this.notifiedSession.id === (null === (ei = Ui.attributes) || void 0 === ei ? void 0 : ei.previousSession)) return this.api.pushEvent(gu, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Ui);
          this.notifiedSession = Ui, this.api.pushEvent(qu, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ii, ui, Ui) {
        const ei = null === Ui || void 0 === Ui ? void 0 : Ui.session;
        let Ri, Wi, mi = ii.fetchUserSession();
        if (ui.persistent && ui.maxSessionPersistenceTime && mi) {
          const ii = Zu();
          mi.lastActivity < ii - ui.maxSessionPersistenceTime && (cu.removeUserSession(), mi = null)
        }
        const li = nu(mi);
        if ((null === Ui || void 0 === Ui ? void 0 : Ui.reset) || !li || (null === ei || void 0 === ei ? void 0 : ei.id) && ei.id !== (null === mi || void 0 === mi ? void 0 : mi.sessionId)) {
          var Gi, Ii, vi, Si, Pi, Di;
          Wi = ju({
            sessionId: (null === Ui || void 0 === Ui ? void 0 : Ui.reset) ? void 0 : null !== (Gi = null === ei || void 0 === ei ? void 0 : ei.id) && void 0 !== Gi ? Gi : null === (Ii = ui.session) || void 0 === Ii ? void 0 : Ii.id,
            isSampled: Du(this)
          }, this);
          const ii = Wi.sessionId,
            Zi = Ui && li ? null === mi || void 0 === mi || null === (vi = mi.sessionMeta) || void 0 === vi ? void 0 : vi.overrides : void 0,
            Xi = Zi ? Pu(Pu({}, null === (Si = ui.session) || void 0 === Si ? void 0 : Si.overrides), Zi) : null === (Pi = ui.session) || void 0 === Pi ? void 0 : Pi.overrides;
          Wi.sessionMeta = Pu({
            id: ii,
            attributes: Pu({
              isSampled: Wi.isSampled.toString()
            }, null === (Di = ui.session) || void 0 === Di ? void 0 : Di.attributes)
          }, Xi ? {
            overrides: Xi
          } : {}), Ri = qu
        } else {
          var Zi, Xi;
          const ii = null === mi || void 0 === mi ? void 0 : mi.sessionId;
          Wi = ju({
            sessionId: ii,
            isSampled: mi.isSampled || !1,
            started: null === mi || void 0 === mi ? void 0 : mi.started
          }, this);
          const Ui = null === mi || void 0 === mi ? void 0 : mi.sessionMeta,
            ei = Pu(Pu({}, null === (Zi = ui.session) || void 0 === Zi ? void 0 : Zi.overrides), null === Ui || void 0 === Ui ? void 0 : Ui.overrides);
          Wi.sessionMeta = Pu(Pu({}, ui.session), {}, {
            id: ii,
            attributes: Pu(Pu(Pu({}, null === (Xi = ui.session) || void 0 === Xi ? void 0 : Xi.attributes), null === Ui || void 0 === Ui ? void 0 : Ui.attributes), {}, {
              isSampled: Wi.isSampled.toString()
            }),
            overrides: ei
          }), Ri = hu
        }
        var Qi;
        if (ei && (Wi.sessionMeta = Pu(Pu({}, Wi.sessionMeta), {}, {
            attributes: Pu(Pu(Pu({}, null === (Qi = Wi.sessionMeta) || void 0 === Qi ? void 0 : Qi.attributes), ei.attributes), {}, {
              isSampled: Wi.isSampled.toString()
            })
          }), ei.overrides)) {
          const ii = (null === Ui || void 0 === Ui ? void 0 : Ui.inheritOverrides) ? Pu(Pu({}, Wi.sessionMeta.overrides), ei.overrides) : ei.overrides;
          Object.keys(ii).length > 0 ? Wi.sessionMeta.overrides = ii : delete Wi.sessionMeta.overrides
        }
        return {
          initialSession: Wi,
          lifecycleType: Ri
        }
      }
      registerBeforeSendHook(ii) {
        var ui;
        this.beforeSendHook = ui => {
          var Ui, ei;
          const Ri = null === (Ui = ui.meta.session) || void 0 === Ui ? void 0 : Ui.id;
          Ri && !this.transports.isPaused() && ii(Ri);
          const Wi = null === (ei = ui.meta.session) || void 0 === ei ? void 0 : ei.attributes;
          if (Wi && "true" === (null === Wi || void 0 === Wi ? void 0 : Wi.isSampled)) {
            var mi;
            let ii = JSON.parse(JSON.stringify(ui));
            const Ui = null === (mi = ii.meta.session) || void 0 === mi ? void 0 : mi.attributes;
            var li;
            if (null === Ui || void 0 === Ui || delete Ui.isSampled, 0 === Object.keys(null !== Ui && void 0 !== Ui ? Ui : {}).length) null === (li = ii.meta.session) || void 0 === li || delete li.attributes;
            return ii
          }
          return null
        }, null === (ui = this.transports) || void 0 === ui || ui.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ii;
        this.logDebug("init session instrumentation");
        const ui = document.prerendering;
        var Ui;
        if ((null === (ii = this.config.sessionTracking) || void 0 === ii ? void 0 : ii.enabled) && (ui || this.prerenderSession)) return null !== (Ui = this.prerenderSession) && void 0 !== Ui || (this.prerenderSession = new au(this.metas, this.transports, (ii => {
          this.prerenderSession = void 0, this.initializeSession(ii)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ii) {
        const ui = this.config.sessionTracking;
        if (null === ui || void 0 === ui ? void 0 : ui.enabled) {
          var Ui, ei;
          const Ri = Au(ui),
            Wi = new Ri(this);
          this.isAdoptingSession = Wi.isAdopting, this.registerBeforeSendHook(Wi.recordActivity);
          const {
            initialSession: mi,
            lifecycleType: li
          } = this.createInitialSession(Ri, ui, ii);
          Ri.storeUserSession(mi);
          const Gi = mi.sessionMeta;
          this.notifiedSession = Gi, this.api.setSession(Gi), this.captureListener = () => {
            this.transports.isPaused() || Wi.updateSession({
              refreshActivity: !1
            })
          }, null === (Ui = (ei = this.metas).addCaptureListener) || void 0 === Ui || Ui.call(ei, this.captureListener), li === qu && this.api.pushEvent(qu, {}, void 0, {
            skipDedupe: !0
          }), li === hu && this.api.pushEvent(hu, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ii, ui, Ui;
        (null === (ii = this.prerenderSession) || void 0 === ii || ii.destroy(), this.captureListener) && (null === (ui = (Ui = this.metas).removeCaptureListener) || void 0 === ui || ui.call(Ui, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function mU(ii, ui, Ui, ei) {
      const Ri = {
        filename: ii || document.location.href,
        function: ui || "?"
      };
      return void 0 !== Ui && (Ri.lineno = Ui), void 0 !== ei && (Ri.colno = ei), Ri
    }
    const lU = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      GU = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      IU = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      vU = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      SU = "safari-extension",
      PU = "safari-web-extension",
      DU = /Minified React error #\d+;/i;

    function ZU(ii, ui) {
      const Ui = null === ii || void 0 === ii ? void 0 : ii.includes(SU),
        ei = !Ui && (null === ii || void 0 === ii ? void 0 : ii.includes("safari-web-extension"));
      return Ui || ei ? [(null === ii || void 0 === ii ? void 0 : ii.includes("@")) ? ii.split("@")[0] : ii, Ui ? `${SU}:${ui}` : `${PU}:${ui}`] : [ii, ui]
    }
    const XU = 1024;

    function QU(ii) {
      let ui = [];
      ii.stacktrace ? ui = ii.stacktrace.split("\n").filter(((ii, ui) => ui % 2 === 0)) : ii.stack && (ui = ii.stack.split("\n"));
      const Ui = ui.reduce(((ui, Ui, ei) => {
        if (Ui.length > XU) return ui;
        let Ri, Wi, mi, li, Gi;
        if (Ri = lU.exec(Ui)) {
          if (Wi = Ri[1], mi = Ri[2], li = Ri[3], Gi = Ri[4], null === mi || void 0 === mi ? void 0 : mi.startsWith("eval")) {
            const ii = GU.exec(mi);
            ii && (mi = ii[1], li = ii[2], Gi = ii[3])
          }
          mi = (null === mi || void 0 === mi ? void 0 : mi.startsWith("address at ")) ? mi.substring(11) : mi, [Wi, mi] = ZU(Wi, mi)
        } else if (Ri = IU.exec(Ui)) {
          if (Wi = Ri[1], mi = Ri[3], li = Ri[4], Gi = Ri[5], mi && mi.includes(" > eval")) {
            const ii = vU.exec(mi);
            ii && (Wi = Wi || "eval", mi = ii[1], li = ii[2])
          } else 0 === ei && !Gi && Ti(ii.columnNumber) && (Gi = String(ii.columnNumber + 1));
          [Wi, mi] = ZU(Wi, mi)
        }
        return (mi || Wi) && ui.push(mU(mi, Wi, li ? Number(li) : void 0, Gi ? Number(Gi) : void 0)), ui
      }), []);
      return DU.test(ii.message) ? Ui.slice(1) : Ui
    }

    function zU(ii) {
      return {
        frames: QU(ii)
      }
    }
    const YU = "http-request-start",
      dU = "http-request-end";
    var sU = class ii {
      constructor() {
        this.subscribers = []
      }
      subscribe(ii) {
        return this.subscribers.push(ii), {
          unsubscribe: () => this.unsubscribe(ii)
        }
      }
      unsubscribe(ii) {
        this.subscribers = this.subscribers.filter((ui => ui !== ii))
      }
      notify(ii) {
        this.subscribers.forEach((ui => ui(ii)))
      }
      first() {
        const ui = new ii,
          Ui = ii => {
            ui.notify(ii), ei.unsubscribe()
          },
          ei = this.subscribe(Ui),
          Ri = ui.unsubscribe.bind(ui);
        return this.withUnsubscribeOverride(ui, Ri, Ui)
      }
      takeWhile(ui) {
        const Ui = new ii,
          ei = ii => {
            ui(ii) ? Ui.notify(ii) : Ui.unsubscribe(ei)
          };
        this.subscribe(ei);
        const Ri = Ui.unsubscribe.bind(Ui);
        return this.withUnsubscribeOverride(Ui, Ri, ei)
      }
      filter(ui) {
        const Ui = new ii,
          ei = ii => {
            ui(ii) && Ui.notify(ii)
          };
        this.subscribe(ei);
        const Ri = Ui.unsubscribe.bind(Ui);
        return this.withUnsubscribeOverride(Ui, Ri, ei)
      }
      merge() {
        const ui = new ii,
          Ui = [];
        for (var ei = arguments.length, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
        Ri.forEach((ii => {
          const ei = ii.subscribe((ii => {
            ui.notify(ii)
          }));
          Ui.push(ei)
        }));
        const mi = ui.unsubscribeAll.bind(ui);
        return ui.unsubscribe = () => {
          Ui.forEach((ii => ii.unsubscribe())), mi()
        }, ui
      }
      withUnsubscribeOverride(ii, ui, Ui) {
        return ii.unsubscribe = ii => {
          ui(ii), this.unsubscribe(Ui)
        }, ii
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let OU = function(ii) {
      return ii.TRACE = "trace", ii.DEBUG = "debug", ii.INFO = "info", ii.LOG = "log", ii.WARN = "warn", ii.ERROR = "error", ii
    }({});
    const tU = "log",
      TU = ["trace", "debug", "info", "log", "warn", "error"];
    let qU, hU = !1;
    const gU = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      rU = "Error",
      kU = ii => ii.map((ii => ki(ii) ? yu(ii) : String(ii))).join(" ");

    function jU(ii) {
      let ui, Ui, ei, Ri, Wi = [];
      if (ci(ii) && ii.error) ui = ii.error.message, Ui = ii.error.name, Wi = QU(ii.error);
      else if ((ei = oi(ii)) || Fi(ii)) {
        const {
          name: Ri,
          message: Wi
        } = ii;
        Ui = null !== Ri && void 0 !== Ri ? Ri : ei ? "DOMError" : "DOMException", ui = Wi ? `${Ui}: ${Wi}` : Ui
      } else Ki(ii) ? (Ui = ii.name, ui = ii.message, Wi = QU(ii)) : (ki(ii) || (Ri = Ni(ii))) && (Ui = Ri ? ii.constructor.name : void 0, ui = `Non-Error exception captured with keys: ${Object.keys(ii)}`);
      return [ui, Ui, Wi]
    }

    function nU(ii) {
      const [ui, Ui, ei, Ri, Wi] = ii;
      let mi, li, Gi = [];
      const Ii = ti(ui),
        vi = mU(Ui, "?", ei, Ri);
      return Wi || !Ii ? ([mi, li, Gi] = jU(null !== Wi && void 0 !== Wi ? Wi : ui), 0 === Gi.length && (Gi = [vi])) : Ii && ([mi, li] = function(ii) {
        var ui, Ui;
        const ei = ii.match(gU),
          Ri = null !== (ui = null === ei || void 0 === ei ? void 0 : ei[1]) && void 0 !== ui ? ui : rU;
        return [null !== (Ui = null === ei || void 0 === ei ? void 0 : ei[2]) && void 0 !== Ui ? Ui : ii, Ri]
      }(ui), Gi = [vi]), {
        value: mi,
        type: li,
        stackFrames: Gi
      }
    }

    function VU(ii, ui) {
      return Ki(ii[0]) ? nU(ii) : {
        value: ui(ii)
      }
    }
    const HU = ii => ii.map((ii => {
      try {
        return String(ii)
      } catch (ui) {
        return ""
      }
    })).join(" ");
    var EU = class ii extends eU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = RU, this.errorSerializer = HU
      }
      initialize() {
        var ui, Ui;
        const ei = this.config.consoleInstrumentation,
          Ri = (null === ei || void 0 === ei ? void 0 : ei.serializeErrors) || !!(null === ei || void 0 === ei ? void 0 : ei.errorSerializer);
        this.errorSerializer = Ri ? null !== (ui = null === ei || void 0 === ei ? void 0 : ei.errorSerializer) && void 0 !== ui ? ui : kU : HU;
        const Wi = null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.disabledLevels) && void 0 !== Ui ? Ui : ii.defaultDisabledLevels,
          mi = function(ii) {
            if (qU || (qU = new sU), !hU) {
              const ui = null !== ii && void 0 !== ii ? ii : uU;
              TU.forEach((ii => {
                console[ii] = function() {
                  for (var Ui, ei = arguments.length, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
                  qU.notify({
                    type: "console",
                    level: ii,
                    args: Ri
                  }), null === (Ui = ui[ii]) || void 0 === Ui || Ui.apply(console, Ri)
                }
              })), hU = !0
            }
            return qU
          }(this.unpatchedConsole);
        this.subscription = mi.subscribe((ui => {
          let {
            level: Ui,
            args: Ri
          } = ui;
          if (!Wi.includes(Ui)) try {
            if (Ui !== OU.ERROR || (null === ei || void 0 === ei ? void 0 : ei.consoleErrorAsLog))
              if (Ui === OU.ERROR && (null === ei || void 0 === ei ? void 0 : ei.consoleErrorAsLog)) {
                const {
                  value: ui,
                  type: ei,
                  stackFrames: Wi
                } = VU(Ri, this.errorSerializer);
                this.api.pushLog(ui ? [ii.consoleErrorPrefix + ui] : Ri, {
                  level: Ui,
                  context: {
                    value: null !== ui && void 0 !== ui ? ui : "",
                    type: null !== ei && void 0 !== ei ? ei : "",
                    stackFrames: (null === Wi || void 0 === Wi ? void 0 : Wi.length) ? kU(Wi) : ""
                  }
                })
              } else this.api.pushLog(Ri, {
                level: Ui
              });
            else {
              const {
                value: ui,
                type: Ui,
                stackFrames: ei
              } = VU(Ri, this.errorSerializer);
              if (ui && !Ui && !ei) return void this.api.pushError(new Error(ii.consoleErrorPrefix + ui));
              this.api.pushError(new Error(ii.consoleErrorPrefix + ui), {
                type: Ui,
                stackFrames: ei
              })
            }
          } catch (mi) {
            this.logError(mi)
          }
        }))
      }
      destroy() {
        var ii;
        null === (ii = this.subscription) || void 0 === ii || ii.unsubscribe(), this.subscription = void 0
      }
    };
    EU.defaultDisabledLevels = [OU.DEBUG, OU.TRACE, OU.LOG], EU.consoleErrorPrefix = "console.error: ";
    const fU = [];
    var NU = class extends eU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = RU
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ii) {
            const ui = window.onerror;
            window.onerror = function() {
              for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
              try {
                const {
                  value: ui,
                  type: Ui,
                  stackFrames: Ri
                } = nU(ei), Wi = ei[4];
                if (ui) {
                  const ei = {
                    type: Ui,
                    stackFrames: Ri
                  };
                  null != Wi && (ei.originalError = Wi), ii.pushError(new Error(ui), ei)
                }
              } finally {
                null === ui || void 0 === ui || ui.apply(window, ei)
              }
            }
          }(this.api),
          function(ii) {
            const ui = ui => {
              var Ui;
              let ei, Ri, Wi = ui;
              if (Wi.reason) Wi = ui.reason;
              else if (null === (Ui = ui.detail) || void 0 === Ui ? void 0 : Ui.reason) {
                var mi;
                Wi = null === (mi = ui.detail) || void 0 === mi ? void 0 : mi.reason
              }
              let li = [];
              Ei(Wi) ? (ei = `Non-Error promise rejection captured with value: ${String(Wi)}`, Ri = "UnhandledRejection") : [ei, Ri, li] = jU(Wi), ei && ii.pushError(new Error(ei), {
                type: Ri,
                stackFrames: li
              })
            };
            window.addEventListener("unhandledrejection", ui), fU.push(ui)
          }(this.api)
      }
    };
    const yU = "unknown";
    var KU = class extends eU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = RU, this.waitingForActivation = !1, this.sendViewChangedEvent = ii => {
          var ui;
          if (this.waitingForActivation || document.prerendering) return;
          const Ui = ii.view;
          if (Ui && Ui.name !== (null === (ui = this.notifiedView) || void 0 === ui ? void 0 : ui.name)) {
            var ei, Ri, Wi;
            const ii = null !== (ei = null === (Ri = this.notifiedView) || void 0 === Ri ? void 0 : Ri.name) && void 0 !== ei ? ei : yU;
            this.notifiedView = Ui, this.api.pushEvent(Tu, {
              fromView: ii,
              toView: null !== (Wi = Ui.name) && void 0 !== Wi ? Wi : yU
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
    class cU {
      t;
      o = 0;
      i = [];
      l(ii) {
        if (ii.hadRecentInput) return;
        const ui = this.i[0],
          Ui = this.i.at(-1);
        this.o && ui && Ui && ii.startTime - Ui.startTime < 1e3 && ii.startTime - ui.startTime < 5e3 ? (this.o += ii.value, this.i.push(ii)) : (this.o = ii.value, this.i = [ii]), this.t?.(ii)
      }
    }
    const oU = () => {
        const ii = performance.getEntriesByType("navigation")[0];
        if (ii && ii.responseStart > 0 && ii.responseStart < performance.now()) return ii
      },
      FU = ii => {
        if ("loading" === document.readyState) return "loading";
        const ui = oU();
        if (ui) {
          if (ii < ui.domInteractive) return "loading";
          if (0 === ui.domContentLoadedEventStart || ii < ui.domContentLoadedEventStart) return "dom-interactive";
          if (0 === ui.domComplete || ii < ui.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      xU = ii => {
        const ui = ii.nodeName;
        return 1 === ii.nodeType ? ui.toLowerCase() : ui.toUpperCase().replace(/^#/, "")
      },
      aU = ii => {
        let ui = "";
        try {
          for (; 9 !== ii?.nodeType;) {
            const Ui = ii,
              ei = Ui.id ? "#" + Ui.id : [xU(Ui), ...Array.from(Ui.classList ?? []).sort()].join(".");
            if (ui.length + ei.length > 99) return ui || ei;
            if (ui = ui ? ei + ">" + ui : ei, Ui.id) break;
            ii = Ui.parentNode
          }
        } catch {}
        return ui
      },
      AU = new WeakMap;

    function MU(ii, ui) {
      let Ui = AU.get(ui);
      return Ui || (Ui = new WeakMap, AU.set(ui, Ui)), Ui.get(ii) || Ui.set(ii, new ui), Ui.get(ii)
    }
    let bU = -1;
    const JU = () => bU,
      wU = ii => {
        addEventListener("pageshow", (ui => {
          ui.persisted && (bU = ui.timeStamp, ii(ui))
        }), !0)
      },
      BU = (ii, ui, Ui, ei) => {
        let Ri, Wi;
        return mi => {
          ui.value >= 0 && (mi || ei) && (Wi = ui.value - (Ri ?? 0), (Wi || void 0 === Ri) && (Ri = ui.value, ui.delta = Wi, ui.rating = ((ii, ui) => ii > ui[1] ? "poor" : ii > ui[0] ? "needs-improvement" : "good")(ui.value, Ui), ii(ui)))
        }
      },
      pU = ii => {
        requestAnimationFrame((() => requestAnimationFrame((() => ii()))))
      },
      LU = () => oU()?.activationStart ?? 0;
    let CU = -1;
    const ie = new Set,
      ue = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Ue = ii => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ii.type)
            for (const ii of ie) ii();
          isFinite(CU) || (CU = "visibilitychange" === ii.type ? ii.timeStamp : 0, removeEventListener("prerenderingchange", Ue, !0))
        }
      },
      ee = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (CU = 1 / 0), CU < 0) {
          const ii = LU(),
            ui = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((ui => "hidden" === ui.name && ui.startTime >= ii))?.startTime;
          CU = ui ?? ue(), addEventListener("visibilitychange", Ue, !0), addEventListener("prerenderingchange", Ue, !0), wU((() => {
            setTimeout((() => {
              CU = ue()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return CU
          },
          onHidden(ii) {
            ie.add(ii)
          }
        }
      },
      Re = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ui = arguments.length > 2 ? arguments[2] : void 0,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ri = arguments.length > 4 ? arguments[4] : void 0,
          Wi = arguments.length > 5 ? arguments[5] : void 0,
          mi = arguments.length > 6 ? arguments[6] : void 0;
        const li = oU(),
          Gi = li?.navigationId || 0;
        let Ii = "navigate";
        return Ui ? Ii = Ui : JU() >= 0 ? Ii = "back-forward-cache" : li && (document.prerendering || LU() > 0 ? Ii = "prerender" : document.wasDiscarded ? Ii = "restore" : li.type && (Ii = li.type.replace(/_/g, "-"))), {
          name: ii,
          value: ui,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Ii,
          navigationId: ei || Gi,
          navigationInteractionId: Ri,
          navigationURL: Wi || li?.name,
          navigationStartTime: mi || 0
        }
      },
      We = function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const ei = ii.filter((ii => PerformanceObserver.supportedEntryTypes.includes(ii)));
          if (ei.length > 0) {
            const ii = new PerformanceObserver((ii => {
              queueMicrotask((() => {
                const Ui = ii.getEntries();
                ei.length > 1 && Ui.sort(((ii, ui) => ii.startTime + ii.duration - (ui.startTime + ui.duration))), ui(Ui)
              }))
            }));
            for (const ui of ei) ii.observe({
              type: ui,
              buffered: !0,
              ...Ui
            });
            return ii
          }
        } catch {}
      },
      me = ii => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ii && ii.reportSoftNavs,
      le = (ii, ui) => {
        if (ii.set(ui.navigationId, ui), ii.size > 2) {
          const ui = ii.keys().next().value;
          void 0 !== ui && ii.delete(ui)
        }
      },
      Ge = ii => {
        let ui = !1;
        return () => {
          ui || (ii(), ui = !0)
        }
      };
    class Ie {
      u
    }
    const ve = ii => {
        document.prerendering ? addEventListener("prerenderingchange", ii, !0) : ii()
      },
      Se = [1800, 3e3],
      Pe = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = me(ui);
        ve((() => {
          const ei = MU(ui, Ie),
            Ri = ee();
          let Wi, mi = Re("FCP");
          const li = We(["paint"], (ii => {
            for (const ui of ii) "first-contentful-paint" === ui.name && (li.disconnect(), ui.startTime < Ri.firstHiddenTime && (mi.value = Math.max(ui.startTime - LU(), 0), mi.entries.push(ui), mi.navigationId = ui.navigationId || mi.navigationId, Wi(!0)))
          }));
          li && (Wi = BU(ii, mi, Se, ui.reportAllChanges), wU((Ui => {
            mi = Re("FCP", -1, "back-forward-cache", mi.navigationId, mi.navigationInteractionId, mi.navigationURL, JU()), Wi = BU(ii, mi, Se, ui.reportAllChanges), pU((() => {
              mi.value = performance.now() - Ui.timeStamp, Wi(!0)
            }))
          }))), Ui && We(["soft-navigation"], (Ui => {
            Ui.forEach((Ui => {
              ei.u && Ui.navigationId && le(ei.u, Ui);
              const Ri = Math.max((Ui.presentationTime || Ui.paintTime || 0) - Ui.startTime, 0);
              mi = Re("FCP", Ri, "soft-navigation", Ui.navigationId, Ui.interactionId, Ui.name, Ui.startTime), Wi = BU(ii, mi, Se, ui.reportAllChanges), Wi(!0)
            }))
          }), ui)
        }))
      },
      De = [.1, .25],
      Ze = ii => ii.find((ii => 1 === ii.node?.nodeType)) || ii[0];
    let Xe = 0,
      Qe = 1 / 0,
      ze = 0;
    const Ye = ii => {
      for (const ui of ii) ui.interactionId && (Qe = Math.min(Qe, ui.interactionId), ze = Math.max(ze, ui.interactionId), Xe = ze ? (ze - Qe) / 7 + 1 : 0)
    };
    let de;
    const se = () => de ? Xe : performance.interactionCount ?? 0;
    class Oe {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return se() - this.h
      }
      D() {
        this.h = se(), this.v.length = 0, this.p.clear()
      }
      S(ii) {
        const ui = this.T(),
          Ui = Math.min(this.v.length - 1, Math.floor(ui / 50));
        return !ui || -1 !== Ui || "soft-navigation" !== ii && "back-forward-cache" !== ii ? this.v[Ui] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ii) {
        if (this.m?.(ii), !ii.interactionId) return;
        const ui = this.v.at(-1);
        let Ui = this.p.get(ii.interactionId);
        if (Ui || this.v.length < 10 || ii.duration > ui.k) {
          if (Ui ? ii.duration > Ui.k ? (Ui.entries = [ii], Ui.k = ii.duration) : ii.duration === Ui.k && ii.startTime === Ui.entries[0].startTime && Ui.entries.push(ii) : (Ui = {
              id: ii.interactionId,
              entries: [ii],
              k: ii.duration
            }, this.p.set(Ui.id, Ui), this.v.push(Ui)), this.v.sort(((ii, ui) => ui.k - ii.k)), this.v.length > 10) {
            const ii = this.v.splice(10);
            for (const ui of ii) this.p.delete(ui.id)
          }
          this.M?.(Ui)
        }
      }
    }
    const te = ii => {
        const ui = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Ui = globalThis.requestIdleCallback || setTimeout,
          ei = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ii();
        else {
          const Ri = Ge(ii);
          let Wi = -1;
          const mi = () => {
            ei(Wi), Ri()
          };
          addEventListener("visibilitychange", mi, {
            once: !0,
            capture: !0
          }), Wi = Ui((() => {
            removeEventListener("visibilitychange", mi, {
              capture: !0
            }), Ri()
          }), {
            timeout: ui
          })
        }
      },
      Te = [200, 500],
      qe = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = MU(ui = Object.assign({}, ui), Oe);
        let ei = [],
          Ri = [],
          Wi = 0;
        const mi = new WeakMap,
          li = new WeakMap;
        let Gi = !1;
        const Ii = () => {
            Gi || (Gi = !0, te(vi))
          },
          vi = () => {
            const ii = new Set(Ui.v.map((ii => mi.get(ii.entries[0])))),
              ui = Ri.length - 10;
            Ri = Ri.filter(((Ui, ei) => ei >= ui || ii.has(Ui)));
            const li = new Set;
            for (const Ui of Ri) {
              const ii = Si(Ui.startTime, Ui.processingEnd);
              for (const ui of ii) li.add(ui)
            }
            const Ii = ei.length - 10;
            ei = ei.filter(((ii, ui) => li.has(ii) || ui >= Ii && ii.startTime > Wi)), Gi = !1
          };
        Ui.m = ii => {
          const Ui = ii.startTime + ii.duration;
          let ei;
          Wi = Math.max(Wi, ii.processingEnd);
          for (let Wi = Ri.length - 1; Wi >= 0; Wi--) {
            const mi = Ri[Wi];
            if (Math.abs(Ui - mi.renderTime) <= 8) {
              ei = mi, ei.startTime = Math.min(ii.startTime, ei.startTime), ei.processingStart = Math.min(ii.processingStart, ei.processingStart), ei.processingEnd = Math.max(ii.processingEnd, ei.processingEnd), ui.includeProcessedEventEntries && ei.entries.push(ii);
              break
            }
          }
          ei || (ei = {
            startTime: ii.startTime,
            processingStart: ii.processingStart,
            processingEnd: ii.processingEnd,
            renderTime: Ui,
            entries: ui.includeProcessedEventEntries ? [ii] : []
          }, Ri.push(ei)), ii.interactionId && mi.set(ii, ei), Ii()
        }, Ui.M = ii => {
          if (!li.get(ii)) {
            const Ui = ii.entries.find((ii => ii.target))?.target;
            if (Ui) {
              const ei = ui.generateTarget?.(Ui) ?? aU(Ui);
              li.set(ii, ei)
            } else {
              const ui = ii.entries.find((ii => ii.targetSelector))?.targetSelector;
              ui && li.set(ii, ui)
            }
          }
        };
        const Si = (ii, ui) => {
          const Ui = [];
          for (const Ri of ei)
            if (!(Ri.startTime + Ri.duration < ii)) {
              if (Ri.startTime > ui) break;
              Ui.push(Ri)
            } return Ui
        };
        We(["long-animation-frame"], (ii => {
            ei = ei.concat(ii), Ii()
          }), ui),
          function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Ui = ee();
            ve((() => {
              "interactionCount" in performance || de || (de = We(["event"], Ye, {
                durationThreshold: 0
              }));
              let ei, Ri = Re("INP");
              const Wi = MU(ui, Oe),
                mi = (Ui, mi, li, Gi, Ii) => {
                  Wi.D(), Ri = Re("INP", -1, Ui, mi, li, Gi, Ii), ei = BU(ii, Ri, Te, ui.reportAllChanges)
                },
                li = () => {
                  const ii = Wi.S(Ri.navigationType);
                  ii && ii.k !== Ri.value && (Ri.value = ii.k, Ri.entries = ii.entries, ei())
                },
                Gi = ii => {
                  li(), ei(!0), mi("soft-navigation", ii.navigationId, ii.interactionId, ii.name, ii.startTime)
                },
                Ii = function(ii) {
                  let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  te((() => {
                    for (const ui of ii) "soft-navigation" !== ui.entryType ? Wi.l(ui) : Gi(ui);
                    li(), ui && ei(!0)
                  }))
                },
                vi = ["event", "first-input"];
              me(ui) && vi.push("soft-navigation");
              const Si = We(vi, Ii, {
                ...ui,
                durationThreshold: ui.durationThreshold ?? 40
              });
              ei = BU(ii, Ri, Te, ui.reportAllChanges), Si && (Ui.onHidden((() => {
                Ii(Si.takeRecords(), !0)
              })), wU((() => {
                mi("back-forward-cache", Ri.navigationId, Ri.navigationInteractionId, Ri.navigationURL, JU())
              })))
            }))
          }((ui => {
            ii((ii => {
              if (0 === ii.entries.length) {
                const ui = ii.navigationStartTime || 0,
                  Ui = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ii.value,
                    loadState: FU(ui)
                  };
                return Object.assign(ii, {
                  attribution: Ui
                })
              }
              const ui = ii.entries[0],
                ei = mi.get(ui),
                Ri = Math.max(ei.processingStart, ui.startTime),
                Wi = Math.max(ui.startTime + ui.duration, Ri),
                Gi = Math.min(ei.processingEnd, Wi),
                Ii = ei.entries.sort(((ii, ui) => ii.processingStart - ui.processingStart)),
                vi = Si(ui.startTime, Gi),
                Pi = Ui.p.get(ui.interactionId),
                Di = {
                  interactionTarget: li.get(Pi),
                  interactionType: ui.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: ui.startTime,
                  nextPaintTime: Wi,
                  processedEventEntries: Ii,
                  longAnimationFrameEntries: vi,
                  inputDelay: Ri - ui.startTime,
                  processingDuration: Gi - Ri,
                  presentationDelay: Wi - Gi,
                  loadState: FU(ui.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ii => {
                const ui = ii.interactionTime,
                  Ui = ii.nextPaintTime;
                if (!ii.longAnimationFrameEntries?.length || !ui || !Ui) return;
                const ei = ii.inputDelay,
                  Ri = ii.processingDuration;
                let Wi, mi, li = 0,
                  Gi = 0,
                  Ii = 0,
                  vi = 0;
                for (const Di of ii.longAnimationFrameEntries) {
                  Gi = Gi + Di.startTime + Di.duration - Di.styleAndLayoutStart;
                  for (const ii of Di.scripts) {
                    const Ui = ii.startTime + ii.duration;
                    if (Ui < ui) continue;
                    const Ii = Ui - Math.max(ui, ii.startTime),
                      Si = ii.duration ? Ii / ii.duration * ii.forcedStyleAndLayoutDuration : 0;
                    li += Ii - Si, Gi += Si, Ii > vi && (mi = ii.startTime < ui + ei ? "input-delay" : ii.startTime >= ui + ei + Ri ? "presentation-delay" : "processing-duration", Wi = ii, vi = Ii)
                  }
                }
                const Si = ii.longAnimationFrameEntries.at(-1),
                  Pi = Si ? Si.startTime + Si.duration : 0;
                Pi >= ui + ei + Ri && (Ii = Ui - Pi), Wi && mi && (ii.longestScript = {
                  entry: Wi,
                  subpart: mi,
                  intersectingDuration: vi
                }), ii.totalScriptDuration = li, ii.totalStyleAndLayoutDuration = Gi, ii.totalPaintDuration = Ii, ii.totalUnattributedDuration = Ui - ui - li - Gi - Ii
              })(Di), Object.assign(ii, {
                attribution: Di
              })
            })(ui))
          }), ui)
      };
    class he {
      m;
      u;
      l(ii) {
        this.m?.(ii)
      }
    }
    const ge = [2500, 4e3];
    let re = 50;
    const ke = [];
    We(["resource"], (ii => {
      for (const ui of ii) ke.push(ui), ke.length > re && ke.shift()
    }));
    const je = [800, 1800],
      ne = ii => {
        document.prerendering ? ve((() => ne(ii))) : "complete" !== document.readyState ? addEventListener("load", (() => ne(ii)), !0) : setTimeout(ii)
      },
      Ve = "load_state",
      He = "time_to_first_byte";
    var Ee = class {
        constructor(ii, ui) {
          this.corePushMeasurement = ii, this.webVitalConfig = ui
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ii;
          ! function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ui = MU(ui = Object.assign({}, ui), cU),
              ei = new WeakMap;
            Ui.t = ii => {
                if (ii?.sources?.length) {
                  const Ui = Ze(ii.sources),
                    Ri = Ui?.node;
                  if (Ri) {
                    const ii = ui.generateTarget?.(Ri) ?? aU(Ri);
                    ei.set(Ui, ii)
                  }
                }
              },
              function(ii) {
                let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Ui = ee();
                Pe(Ge((() => {
                  let ei, Ri = Re("CLS", 0);
                  const Wi = MU(ui, cU),
                    mi = (Ui, mi, li, Gi, Ii) => {
                      Ri = Re("CLS", 0, Ui, mi, li, Gi, Ii), Wi.o = 0, ei = BU(ii, Ri, De, ui.reportAllChanges)
                    },
                    li = function() {
                      let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Wi.o > Ri.value && (Ri.value = Wi.o, Ri.entries = Wi.i), ei(ii)
                    },
                    Gi = ii => {
                      li(!0), mi("soft-navigation", ii.navigationId, ii.interactionId, ii.name, ii.startTime)
                    },
                    Ii = ii => {
                      for (const ui of ii) "soft-navigation" !== ui.entryType ? Wi.l(ui) : Gi(ui);
                      li()
                    },
                    vi = ["layout-shift"];
                  me(ui) && vi.push("soft-navigation");
                  const Si = We(vi, Ii);
                  Si && (ei = BU(ii, Ri, De, ui.reportAllChanges), Ui.onHidden((() => {
                    Ii(Si.takeRecords()), ei(!0)
                  })), wU((() => {
                    mi("back-forward-cache", Ri.navigationId, Ri.navigationInteractionId, Ri.navigationURL, JU()), pU(ei)
                  })), setTimeout(ei))
                })))
              }((ui => {
                ii((ii => {
                  let ui = {};
                  if (ii.entries.length) {
                    const Ui = ii.entries.reduce(((ii, ui) => ii.value > ui.value ? ii : ui));
                    if (Ui?.sources?.length) {
                      const ii = Ze(Ui.sources);
                      ii && (ui = {
                        largestShiftTarget: ei.get(ii),
                        largestShiftTime: Ui.startTime,
                        largestShiftValue: Ui.value,
                        largestShiftSource: ii,
                        largestShiftEntry: Ui,
                        loadState: FU(Ui.startTime)
                      })
                    }
                  }
                  return Object.assign(ii, {
                    attribution: ui
                  })
                })(ui))
              }), ui)
          }((ii => {
            const {
              loadState: ui,
              largestShiftValue: Ui,
              largestShiftTime: ei,
              largestShiftTarget: Ri
            } = ii.attribution, Wi = this.buildInitialValues(ii);
            this.addIfPresent(Wi, "largest_shift_value", Ui), this.addIfPresent(Wi, "largest_shift_time", ei);
            const mi = this.buildInitialContext(ii);
            this.addIfPresent(mi, Ve, ui), this.addIfPresent(mi, "largest_shift_target", Ri), this.pushMeasurement(Wi, mi)
          }), {
            reportAllChanges: null === (ii = this.webVitalConfig) || void 0 === ii ? void 0 : ii.reportAllChanges
          })
        }
        measureFCP() {
          var ii;
          ! function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ui = MU(ui = Object.assign({}, ui), Ie);
            me(ui) && (Ui.u = new Map), Pe((ui => {
              ii((ii => {
                let ui = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ii.value,
                  loadState: FU(JU())
                };
                if ("soft-navigation" !== ii.navigationType) {
                  if (ii.entries.length) {
                    const Ui = oU(),
                      ei = ii.entries.at(-1);
                    if (Ui) {
                      const Ri = Ui.responseStart,
                        Wi = Ui.activationStart || 0,
                        mi = Math.max(0, Ri - Wi);
                      ui = {
                        timeToFirstByte: mi,
                        firstByteToFCP: ii.value - mi,
                        loadState: FU(ii.entries[0].startTime),
                        navigationEntry: Ui,
                        fcpEntry: ei
                      }
                    }
                  }
                } else {
                  const ei = Ui.u?.get(ii.navigationId);
                  ei && (ui = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ii.value,
                    loadState: "complete",
                    navigationEntry: ei
                  })
                }
                return Object.assign(ii, {
                  attribution: ui
                })
              })(ui))
            }), ui)
          }((ii => {
            const {
              firstByteToFCP: ui,
              timeToFirstByte: Ui,
              loadState: ei
            } = ii.attribution, Ri = this.buildInitialValues(ii);
            this.addIfPresent(Ri, "first_byte_to_fcp", ui), this.addIfPresent(Ri, He, Ui);
            const Wi = this.buildInitialContext(ii);
            this.addIfPresent(Wi, Ve, ei), this.pushMeasurement(Ri, Wi)
          }), {
            reportAllChanges: null === (ii = this.webVitalConfig) || void 0 === ii ? void 0 : ii.reportAllChanges
          })
        }
        measureINP() {
          var ii;
          qe((ii => {
            var ui;
            const {
              interactionTime: Ui,
              presentationDelay: ei,
              inputDelay: Ri,
              processingDuration: Wi,
              nextPaintTime: mi,
              loadState: li,
              interactionTarget: Gi,
              interactionType: Ii,
              totalScriptDuration: vi,
              totalStyleAndLayoutDuration: Si,
              totalPaintDuration: Pi,
              totalUnattributedDuration: Di,
              longestScript: Zi
            } = ii.attribution, Xi = this.buildInitialValues(ii);
            this.addIfPresent(Xi, "interaction_time", Ui), this.addIfPresent(Xi, "presentation_delay", ei), this.addIfPresent(Xi, "input_delay", Ri), this.addIfPresent(Xi, "processing_duration", Wi), this.addIfPresent(Xi, "next_paint_time", mi), this.addNumberIfDefined(Xi, "total_script_duration", vi), this.addNumberIfDefined(Xi, "total_style_and_layout_duration", Si), this.addNumberIfDefined(Xi, "total_paint_duration", Pi), this.addNumberIfDefined(Xi, "total_unattributed_duration", Di), this.addNumberIfDefined(Xi, "longest_script_intersecting_duration", null === Zi || void 0 === Zi ? void 0 : Zi.intersectingDuration);
            const Qi = this.buildInitialContext(ii);
            this.addIfPresent(Qi, Ve, li), this.addIfPresent(Qi, "interaction_target", Gi), this.addIfPresent(Qi, "interaction_type", Ii), this.addIfPresent(Qi, "longest_script_subpart", null === Zi || void 0 === Zi ? void 0 : Zi.subpart), this.addIfPresent(Qi, "longest_script_invoker_type", null === Zi || void 0 === Zi ? void 0 : Zi.entry.invokerType), (null === (ui = this.webVitalConfig) || void 0 === ui ? void 0 : ui.trackAttributionSources) && (this.addIfPresent(Qi, "longest_script_invoker", null === Zi || void 0 === Zi ? void 0 : Zi.entry.invoker), this.addIfPresent(Qi, "longest_script_source_url", null === Zi || void 0 === Zi ? void 0 : Zi.entry.sourceURL), this.addIfPresent(Qi, "longest_script_source_function_name", null === Zi || void 0 === Zi ? void 0 : Zi.entry.sourceFunctionName), this.addIfPresent(Qi, "longest_script_source_char_position", void 0 !== (null === Zi || void 0 === Zi ? void 0 : Zi.entry.sourceCharPosition) ? String(Zi.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Xi, Qi)
          }), {
            reportAllChanges: null === (ii = this.webVitalConfig) || void 0 === ii ? void 0 : ii.reportAllChanges
          })
        }
        measureLCP() {
          var ii;
          ! function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (ui = Object.assign({}, ui)).resourceBufferSize && (re = ui.resourceBufferSize);
            const Ui = MU(ui, he),
              ei = new WeakMap;
            me(ui) && (Ui.u = new Map), Ui.m = ii => {
                const Ui = ii.element;
                if (Ui) {
                  const Ri = ui.generateTarget?.(Ui) ?? aU(Ui);
                  ei.set(ii, Ri)
                } else ii.id && ei.set(ii, `#${ii.id}`)
              },
              function(ii) {
                let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Ui = !1;
                const ei = me(ui);
                ve((() => {
                  let Ri, Wi = ee(),
                    mi = Re("LCP");
                  const li = MU(ui, he),
                    Gi = (ei, li, Gi, Ii, vi) => {
                      mi = Re("LCP", -1, ei, li, Gi, Ii, vi), Ri = BU(ii, mi, ge, ui.reportAllChanges), Ui = !1, "soft-navigation" === ei && (Wi = ee(!0))
                    },
                    Ii = ii => {
                      li.u && ii.navigationId && le(li.u, ii), Ui || Ri(!0), Gi("soft-navigation", ii.navigationId, ii.interactionId, ii.name, ii.startTime);
                      const ui = ii.getLargestInteractionContentfulPaint?.();
                      ui && vi([ui])
                    },
                    vi = ii => {
                      ui.reportAllChanges || ei || (ii = ii.slice(-1));
                      for (const ui of ii) {
                        if (!ui) continue;
                        if ("soft-navigation" === ui.entryType) {
                          Ii(ui);
                          continue
                        }
                        let ii = 0,
                          Ui = [],
                          ei = ui.startTime;
                        if ("largest-contentful-paint" === ui.entryType) ii = Math.max(ui.startTime - LU(), 0), li.l(ui), Ui = [ui];
                        else if ("interaction-contentful-paint" === ui.entryType) {
                          const Ri = ui;
                          if (!mi.navigationId) continue;
                          if ("interactionId" in Ri && Ri.interactionId != mi.navigationInteractionId) continue;
                          ei = Ri.largestContentfulPaint?.renderTime || 0, ii = Math.max(ei - ui.startTime, 0), Ri.largestContentfulPaint && (li.l(Ri.largestContentfulPaint), Ui = [Ri.largestContentfulPaint])
                        }
                        ei < Wi.firstHiddenTime && (mi.value = ii, mi.entries = Ui, Ri())
                      }
                    },
                    Si = ["largest-contentful-paint"];
                  ei && Si.push("interaction-contentful-paint", "soft-navigation");
                  const Pi = We(Si, vi);
                  if (Pi) {
                    Ri = BU(ii, mi, ge, ui.reportAllChanges);
                    const Wi = ["keydown", "click", "visibilitychange"],
                      li = ii => {
                        if (ii.isTrusted && !Ui) {
                          const ii = mi.id;
                          te((() => {
                            if (!Ui) {
                              if (!ei) {
                                Pi.disconnect();
                                for (const ii of Wi) removeEventListener(ii, li, {
                                  capture: !0
                                })
                              }
                              ii === mi.id && (Ui = !0, Ri(!0))
                            }
                          }))
                        }
                      };
                    for (const ii of Wi) addEventListener(ii, li, {
                      capture: !0
                    });
                    wU((ei => {
                      Gi("back-forward-cache", mi.navigationId, mi.navigationInteractionId, mi.navigationURL, JU()), Ri = BU(ii, mi, ge, ui.reportAllChanges), pU((() => {
                        mi.value = performance.now() - ei.timeStamp, Ui = !0, Ri(!0)
                      }))
                    }))
                  }
                }))
              }((ui => {
                ii((ii => {
                  let ui = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ii.value
                  };
                  if (ii.entries.length) {
                    const Ri = ii.entries.at(-1),
                      Wi = ii => ii.name === Ri.url && (ii.requestStart || ii.startTime) <= Ri.startTime,
                      mi = Ri.url && (ke.findLast(Wi) || performance.getEntriesByType("resource").findLast(Wi));
                    let li;
                    ui.target = ei.get(Ri), ui.lcpEntry = Ri, Ri.url && (ui.url = Ri.url), mi && (ui.lcpResourceEntry = mi);
                    let Gi = 0,
                      Ii = 0;
                    if ("soft-navigation" !== ii.navigationType ? (li = oU(), Gi = li?.activationStart ?? 0, Ii = li?.responseStart ?? 0) : (Gi = ii.navigationStartTime || 0, li = Ui.u?.get(ii.navigationId)), li) {
                      const Ui = Math.max(0, Ii - Gi),
                        ei = Math.max(Ui, mi ? (mi.requestStart || mi.startTime) - Gi : 0),
                        Ri = Math.min(ii.value, Math.max(ei, mi ? mi.responseEnd - Gi : 0));
                      ui = {
                        ...ui,
                        timeToFirstByte: Ui,
                        resourceLoadDelay: ei - Ui,
                        resourceLoadDuration: Ri - ei,
                        elementRenderDelay: ii.value - Ri,
                        navigationEntry: li
                      }
                    }
                  }
                  return Object.assign(ii, {
                    attribution: ui
                  })
                })(ui))
              }), ui)
          }((ii => {
            var ui;
            const {
              elementRenderDelay: Ui,
              resourceLoadDelay: ei,
              resourceLoadDuration: Ri,
              timeToFirstByte: Wi,
              target: mi,
              url: li,
              lcpResourceEntry: Gi
            } = ii.attribution, Ii = this.buildInitialValues(ii);
            this.addIfPresent(Ii, "element_render_delay", Ui), this.addIfPresent(Ii, "resource_load_delay", ei), this.addIfPresent(Ii, "resource_load_duration", Ri), this.addIfPresent(Ii, He, Wi);
            const vi = this.buildInitialContext(ii);
            this.addIfPresent(vi, "element", mi), (null === (ui = this.webVitalConfig) || void 0 === ui ? void 0 : ui.trackAttributionSources) && (this.addIfPresent(vi, "resource_url", li), this.addIfPresent(vi, "resource_delivery_type", null === Gi || void 0 === Gi ? void 0 : Gi.deliveryType), this.addIfPresent(vi, "resource_initiator_type", null === Gi || void 0 === Gi ? void 0 : Gi.initiatorType)), this.pushMeasurement(Ii, vi)
          }), {
            reportAllChanges: null === (ii = this.webVitalConfig) || void 0 === ii ? void 0 : ii.reportAllChanges
          })
        }
        measureTTFB() {
          var ii;
          ! function(ii) {
            ! function(ii) {
              let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Ui = me(ui);
              let ei = Re("TTFB"),
                Ri = BU(ii, ei, je, ui.reportAllChanges);
              ne((() => {
                const Wi = oU();
                if (Wi) {
                  const mi = Wi.responseStart;
                  ei.value = Math.max(mi - LU(), 0), ei.entries = [Wi], Ri(!0), wU((() => {
                    ei = Re("TTFB", 0, "back-forward-cache", ei.navigationId, ei.navigationInteractionId, ei.navigationURL, JU()), Ri = BU(ii, ei, je, ui.reportAllChanges), Ri(!0)
                  })), Ui && We(["soft-navigation"], (Ui => {
                    Ui.forEach((Ui => {
                      Ui.navigationId && (ei = Re("TTFB", 0, "soft-navigation", Ui.navigationId, Ui.interactionId, Ui.name, Ui.startTime), ei.entries = [Ui], Ri = BU(ii, ei, je, ui.reportAllChanges), Ri(!0))
                    }))
                  }), ui)
                }
              }))
            }((ui => {
              ii((ii => {
                const ui = ii.entries[0];
                let Ui = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: ui
                };
                if (ii.entries.length && ui instanceof PerformanceNavigationTiming) {
                  const ei = ui.activationStart || 0,
                    Ri = Math.max((ui.workerStart || ui.fetchStart || 0) - ei, 0),
                    Wi = Math.max(ui.domainLookupStart - ei, 0),
                    mi = Math.max(ui.connectStart - ei, 0),
                    li = Math.max(ui.connectEnd - ei, 0);
                  Ui = {
                    waitingDuration: Ri,
                    cacheDuration: Wi - Ri,
                    dnsDuration: mi - Wi,
                    connectionDuration: li - mi,
                    requestDuration: ii.value - li,
                    navigationEntry: ui
                  }
                }
                return Object.assign(ii, {
                  attribution: Ui
                })
              })(ui))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ii => {
            const {
              dnsDuration: ui,
              connectionDuration: Ui,
              requestDuration: ei,
              waitingDuration: Ri,
              cacheDuration: Wi
            } = ii.attribution, mi = this.buildInitialValues(ii);
            this.addIfPresent(mi, "dns_duration", ui), this.addIfPresent(mi, "connection_duration", Ui), this.addIfPresent(mi, "request_duration", ei), this.addIfPresent(mi, "waiting_duration", Ri), this.addIfPresent(mi, "cache_duration", Wi);
            const li = this.buildInitialContext(ii);
            this.pushMeasurement(mi, li)
          }), {
            reportAllChanges: null === (ii = this.webVitalConfig) || void 0 === ii ? void 0 : ii.reportAllChanges
          })
        }
        buildInitialValues(ii) {
          return {
            [ii.name.toLowerCase()]: ii.value,
            delta: ii.delta
          }
        }
        buildInitialContext(ii) {
          var ui;
          const Ui = null !== (ui = Uu("com.grafana.faro.lastNavigationId", Ci)) && void 0 !== ui ? ui : yU;
          return {
            id: ii.id,
            rating: ii.rating,
            navigation_type: ii.navigationType,
            navigation_entry_id: Ui
          }
        }
        pushMeasurement(ii, ui) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ii
          }, {
            context: ui
          })
        }
        addIfPresent(ii, ui, Ui) {
          Ui && (ii[ui] = Ui)
        }
        addNumberIfDefined(ii, ui, Ui) {
          void 0 !== Ui && (ii[ui] = Ui)
        }
      },
      fe = class extends eU {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = RU
        }
        initialize() {
          this.logDebug("Initializing"), new Ee(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Ne = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function ye() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const ui of ii)
        if ("traceparent" === ui.name) {
          if (!Ne.test(ui.description)) continue;
          const [, ii, Ui] = ui.description.split("-");
          if (null != ii && null != Ui) return {
            traceId: ii,
            spanId: Ui
          };
          break
        }
    }

    function Ke(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Ui,
        monoNow: ei
      } = ui;
      return Math.min(Ui, Ui - (ei - ii))
    }

    function ce(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Ui, ei] of Object.entries(ui)) {
        const ui = ii[Ui];
        return null != ui && (ni(ei) ? ei.includes(ui) : ui === ei)
      }
      return !0
    }

    function oe(ii) {
      const {
        connectEnd: ui,
        connectStart: Ui,
        decodedBodySize: ei,
        domainLookupEnd: Ri,
        domainLookupStart: Wi,
        duration: mi,
        encodedBodySize: li,
        fetchStart: Gi,
        initiatorType: Ii,
        name: vi,
        nextHopProtocol: Si,
        redirectEnd: Pi,
        redirectStart: Di,
        renderBlockingStatus: Zi,
        requestStart: Xi,
        responseEnd: Qi,
        responseStart: zi,
        responseStatus: Yi,
        secureConnectionStart: di,
        transferSize: si,
        workerStart: Oi
      } = ii;
      return {
        name: vi,
        httpHost: xe(vi),
        duration: ae(mi),
        tcpHandshakeTime: ae(ui - Ui),
        dnsLookupTime: ae(Ri - Wi),
        tlsNegotiationTime: ae(ui - di),
        responseStatus: ae(Yi),
        redirectTime: ae(Pi - Di),
        requestTime: ae(zi - Xi),
        responseTime: ae(Qi - zi),
        fetchTime: ae(Qi - Gi),
        serviceWorkerTime: ae(Oi > 0 ? Gi - Oi : 0),
        decodedBodySize: ae(ei),
        encodedBodySize: ae(li),
        cacheHitStatus: function() {
          let ii = "fullLoad";
          0 === si ? ei > 0 && (ii = "cache") : null != Yi ? 304 === Yi && (ii = "conditionalFetch") : li > 0 && si < li && (ii = "conditionalFetch");
          return ii
        }(),
        renderBlockingStatus: ae(Zi),
        protocol: Si,
        initiatorType: Ii,
        visibilityState: document.visibilityState,
        ttfb: ae(zi - Xi),
        transferSize: ae(si)
      }
    }

    function Fe(ii) {
      const {
        activationStart: ui,
        domComplete: Ui,
        domContentLoadedEventEnd: ei,
        domContentLoadedEventStart: Ri,
        domInteractive: Wi,
        fetchStart: mi,
        loadEventEnd: li,
        loadEventStart: Gi,
        responseStart: Ii,
        type: vi
      } = ii, Si = function() {
        var ii;
        return null != (null === (ii = performance.timing) || void 0 === ii ? void 0 : ii.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Pu(Pu({}, oe(ii)), {}, {
        pageLoadTime: ae(Ui - mi),
        documentParsingTime: ae(Si ? Wi - Si : null),
        domProcessingTime: ae(Ui - Wi),
        domContentLoadHandlerTime: ae(ei - Ri),
        onLoadTime: ae(li - Gi),
        ttfb: ae(Math.max(Ii - (null !== ui && void 0 !== ui ? ui : 0), 0)),
        type: vi
      })
    }

    function xe(ii) {
      try {
        return new URL(ii).host || yU
      } catch (ui) {
        return yU
      }
    }

    function ae(ii) {
      return null == ii ? yU : "number" === typeof ii ? Math.round(ii > 0 ? ii : 0).toString() : ii.toString()
    }
    const Ae = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Me(ii, ui, Ui, ei, Ri, Wi, mi) {
      try {
        var li = ii[Wi](mi),
          Gi = li.value
      } catch (ii) {
        return void Ui(ii)
      }
      li.done ? ui(Gi) : Promise.resolve(Gi).then(ei, Ri)
    }

    function be(ii) {
      return function() {
        var ui = this,
          Ui = arguments;
        return new Promise((function(ei, Ri) {
          var Wi = ii.apply(ui, Ui);

          function mi(ii) {
            Me(Wi, ei, Ri, mi, li, "next", ii)
          }

          function li(ii) {
            Me(Wi, ei, Ri, mi, li, "throw", ii)
          }
          mi(void 0)
        }))
      }
    }
    const Je = new sU;
    var we = class extends eU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = RU
      }
      initialize() {
        var ii = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let ui = !1;
        const Ui = () => {
          ! function(ii) {
            if ("complete" === document.readyState) ii();
            else {
              const ui = () => {
                "complete" === document.readyState && (ii(), document.removeEventListener("readystatechange", ui))
              };
              document.addEventListener("readystatechange", ui)
            }
          }(be((function*() {
            if (ui) return;
            const Ui = ii.api.pushEvent,
              {
                faroNavigationId: ei
              } = yield function(ii) {
                let ui;
                const Ui = new Promise((ii => {
                  ui = ii
                }));
                return new PerformanceObserver((Ui => {
                  var ei;
                  const [Ri] = Ui.getEntries();
                  if (null == Ri || Bi(Ri.name)) return;
                  const Wi = Ri.toJSON();
                  let mi = ye(null === Wi || void 0 === Wi ? void 0 : Wi.serverTiming);
                  const li = null !== (ei = Uu("com.grafana.faro.lastNavigationId", Ci)) && void 0 !== ei ? ei : yU,
                    Gi = Pu(Pu({}, Fe(Wi)), {}, {
                      faroNavigationId: du(),
                      faroPreviousNavigationId: li
                    });
                  eu("com.grafana.faro.lastNavigationId", Gi.faroNavigationId, Ci), ii("faro.performance.navigation", Gi, void 0, {
                    spanContext: mi,
                    timestampOverwriteMs: Ke(Wi.startTime)
                  }), ui(Gi)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Ui
              }(Ui);
            ui || null == ei || function(ii, ui, Ui, ei) {
              const Ri = ei.trackResources;
              new PerformanceObserver((ei => {
                const Wi = ei.getEntries(),
                  mi = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const li of Wi) {
                  if (Bi(li.name)) continue;
                  null === Ui || void 0 === Ui || Ui.notify({
                    type: "resource"
                  });
                  const ei = li.toJSON();
                  let Wi = ye(null === ei || void 0 === ei ? void 0 : ei.serverTiming);
                  (null == Ri && ce(ei, Ae) || Ri) && ui("faro.performance.resource", Pu(Pu({}, oe(ei)), {}, {
                    faroNavigationId: ii,
                    faroResourceId: du()
                  }), void 0, {
                    spanContext: Wi,
                    timestampOverwriteMs: Ke(ei.startTime, mi)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(ei, Ui, Je, ii.config)
          })))
        };
        this.cancelInitialization = () => {
          ui = !0, document.removeEventListener("prerenderingchange", Ui)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Ui, {
          once: !0
        }) : Ui()
      }
      destroy() {
        var ii;
        null === (ii = this.cancelInitialization) || void 0 === ii || ii.call(this), this.cancelInitialization = void 0
      }
    };
    const Be = "data-faro-user-action-name",
      pe = Be.replace(/-name$/, "-timeout"),
      Le = 1e3;

    function Ce(ii) {
      return `data-${(ii.startsWith("data-")?ii.slice(5):ii).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function iR(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mu;
      if (void 0 === ii) return ui;
      let ei = NaN;
      try {
        ei = "string" === typeof ii && "" === ii.trim() ? NaN : Number(ii)
      } catch (Ri) {}
      return !Number.isFinite(ei) || ei <= 0 ? (Ui(`initialActivityTimeout must be a finite number greater than zero; using ${ui} ms`), ui) : ei > 1e3 ? (Ui(`initialActivityTimeout cannot exceed ${Le} ms; clamping to the maximum`), Le) : ei
    }

    function uR(ii, ui, Ui) {
      return void 0 !== ii && window.clearTimeout(ii), window.setTimeout((() => {
        ui()
      }), Ui)
    }

    function UR(ii) {
      return ii.type === dU
    }
    let eR, RR;

    function WR() {
      return eR || (eR = new sU), RR || (RR = new MutationObserver(((ii, ui) => {
        eR.notify({
          type: "dom-mutation"
        })
      })), RR.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), eR
    }
    const mR = "fetch",
      lR = "xhr";
    let GR, IR, vR, SR, PR = !1;

    function DR() {
      if (GR) return GR;

      function ii(ii) {
        GR.notify({
          type: YU,
          request: ii
        })
      }

      function ui(ii) {
        GR.notify({
          type: dU,
          request: ii
        })
      }
      return GR = new sU, PR || (! function(ii) {
        let {
          onRequestEnd: ui,
          onRequestStart: Ui
        } = ii;
        vR || (vR = window.fetch);
        window.fetch = function() {
          var ii, ei;
          const Ri = null !== (ii = Li(arguments[0])) && void 0 !== ii ? ii : "",
            Wi = Bi(Ri),
            mi = (null !== (ei = arguments[1]) && void 0 !== ei ? ei : {}).method,
            li = du();
          return Wi || Ui({
            url: Ri,
            method: mi,
            requestId: li,
            apiType: mR
          }), vR.apply(this, arguments).then((ii => (Wi || ui({
            url: Ri,
            method: mi,
            requestId: li,
            apiType: mR
          }), ii))).catch((ii => {
            throw Wi || ui({
              url: Ri,
              method: mi,
              requestId: li,
              apiType: mR
            }), ii
          }))
        }
      }({
        onRequestStart: ii,
        onRequestEnd: ui
      }), function(ii) {
        let {
          onRequestStart: ui,
          onRequestEnd: Ui
        } = ii;
        IR || (IR = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ii = arguments[1],
            ei = Bi(ii),
            Ri = arguments[0],
            Wi = du();
          this.addEventListener("loadstart", (function() {
            ei || ui({
              url: ii,
              method: Ri,
              requestId: Wi,
              apiType: lR
            })
          })), this.addEventListener("load", (function() {
            ei || Ui({
              url: ii,
              method: Ri,
              requestId: Wi,
              apiType: lR
            })
          })), this.addEventListener("error", (function() {
            ei || Ui({
              url: ii,
              method: Ri,
              requestId: Wi,
              apiType: lR
            })
          })), this.addEventListener("abort", (function() {
            ei || Ui({
              url: ii,
              method: Ri,
              requestId: Wi,
              apiType: lR
            })
          })), IR.apply(this, arguments)
        }
      }({
        onRequestStart: ii,
        onRequestEnd: ui
      }), PR = !0), GR
    }
    let ZR, XR = !1;
    let QR = function(ii) {
      return ii[ii.Started = 0] = "Started", ii[ii.Halted = 1] = "Halted", ii[ii.Cancelled = 2] = "Cancelled", ii[ii.Ended = 3] = "Ended", ii
    }({});
    var zR = class {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ii, this.logDebug = ui, this.initialActivityTimeout = Ui, this.http = DR(), this.dom = WR(), this.perf = (SR || (SR = new sU), XR || (ZR = Je.subscribe((ii => {
          "resource" === ii.type && SR.notify({
            type: "resource-entry"
          })
        })), XR = !0), SR), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new sU).merge(this.http, this.dom, this.perf).takeWhile((() => [QR.Started, QR.Halted].includes(this.userAction.getState()))).filter((ii => !!(this.userAction.getState() !== QR.Halted || UR(ii) && this.runningRequests.has(ii.request.requestId)))).subscribe((ii => {
          (function(ii) {
            return ii.type === YU
          })(ii) && this.runningRequests.set(ii.request.requestId, ii.request), UR(ii) && this.runningRequests.delete(ii.request.requestId), UR(ii) ? this.userAction.getState() === QR.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ii => [QR.Ended, QR.Cancelled].includes(ii))).first().subscribe((() => this.cleanup())), this.startupTid = uR(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === QR.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === QR.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = uR(this.haltTid, (() => {
          this.userAction.getState() === QR.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ii, ui;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ii = this.allMonitorsSub) || void 0 === ii || ii.unsubscribe(), null === (ui = this.stateSub) || void 0 === ui || ui.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ii) {
        void 0 !== ii && window.clearTimeout(ii)
      }
    };

    function YR(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mu;
      var Ui;
      const {
        api: ei,
        config: Ri,
        internalLogger: Wi
      } = ii, mi = iR(null === (Ui = Ri.userActionsInstrumentation) || void 0 === Ui ? void 0 : Ui.initialActivityTimeout, 100, ui);
      return {
        processUserEvent: function(ii) {
          var ui, Ui;
          const Wi = null !== (ui = null === (Ui = Ri.userActionsInstrumentation) || void 0 === Ui ? void 0 : Ui.dataAttributeName) && void 0 !== ui ? ui : Be,
            mi = ii.target;
          if (!(mi instanceof Element)) return;
          const li = function(ii, ui) {
              let Ui = ii;
              for (; Ui;) {
                if (Ui.hasAttribute(ui)) return Ui;
                Ui = Ui.parentElement
              }
              return null
            }(mi, Ce(Wi)),
            Gi = function(ii, ui) {
              if (!ii) return;
              const Ui = function(ii) {
                  return Ce(ii).slice(5).replace(/-(.)/g, ((ii, ui) => ui.toUpperCase()))
                }(ui),
                ei = ii.dataset;
              for (const Ri in ei)
                if (Ri === Ui) return ei[Ri]
            }(li, Wi);
          if (!li || !Gi) return;
          const Ii = function(ii, ui) {
            const Ui = ii.getAttribute(function(ii) {
              const ui = Ce(ii);
              return ui.endsWith("-name") ? `${ui.slice(0,-5)}-timeout` : `${ui}-timeout`
            }(ui));
            return null === Ui ? void 0 : Number(Ui)
          }(li, Wi);
          ei.startUserAction(Gi, {}, {
            triggerName: ii.type,
            initialActivityTimeout: Ii
          })
        },
        processUserActionStarted: function(ii, Ui) {
          const ei = ii,
            Ri = iR(Ui, mi, ui);
          new zR(ei, Wi.debug, Ri).attach()
        }
      }
    }
    const dR = "user_action_start",
      sR = {
        Normal: "normal",
        Critical: "critical"
      };
    var OR = class {
        constructor() {
          this.buffer = []
        }
        addItem(ii) {
          this.buffer.push(ii)
        }
        flushBuffer(ii) {
          if (ji(ii))
            for (const ui of this.buffer) ii(ui);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      tR = class extends sU {
        constructor(ii) {
          let {
            name: ui,
            parentId: Ui,
            trigger: ei,
            transports: Ri,
            attributes: Wi,
            trackUserActionsExcludeItem: mi,
            importance: li = sR.Normal,
            pushEvent: Gi
          } = ii;
          super(), this.name = ui, this.attributes = Wi, this.id = du(), this.trigger = ei, this.parentId = null !== Ui && void 0 !== Ui ? Ui : this.id, this.trackUserActionsExcludeItem = mi, this.importance = li, this._pushEvent = Gi, this._itemBuffer = new OR, this._transports = Ri, this._state = 0, this._start()
        }
        addItem(ii) {
          return 0 === this._state && (this._itemBuffer.addItem(ii), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Zu(), this._startTimeMono = Xu())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((ii => {
            this._transports.execute(ii)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const ii = Zu(),
            ui = Xu() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ii => {
            if (function(ii, ui) {
                return (null === ui || void 0 === ui ? void 0 : ui(ii)) || "measurement" === ii.type && "web-vitals" === ii.payload.type
              }(ii, this.trackUserActionsExcludeItem)) return void this._transports.execute(ii);
            const ui = iU(iU({}, ii), {}, {
              payload: iU(iU({}, ii.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(ui)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", iU({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ii.toString(),
            userActionDuration: ui.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Ku(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: ii => (ii.action = {
              id: this.id,
              name: this.name
            }, ii)
          })
        }
        getState() {
          return this._state
        }
      };
    const TR = new sU;

    function qR(ii, ui) {
      return !!ii && (0 === (null === ii || void 0 === ii ? void 0 : ii.getState()) && (ii.addItem(ui), !0))
    }
    var hR = class extends eU {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = RU
        }
        initialize() {
          const {
            processUserEvent: ii,
            processUserActionStarted: ui
          } = YR(Xi, (ii => this.logWarn(ii)));
          this._processUserEvent = ii, this._processKeydown = ui => {
            [" ", "Enter"].includes(ui.key) && ii(ui)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = TR.subscribe((ii => {
            let {
              type: Ui,
              userAction: ei,
              initialActivityTimeout: Ri
            } = ii;
            "user_action_start" === Ui && ui(ei, Ri)
          }))
        }
        destroy() {
          var ii;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ii = this._userActionSub) || void 0 === ii || ii.unsubscribe()
        }
      },
      gR = class extends eU {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = RU, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ii) {
          const ui = {
            blockedURI: ii.blockedURI,
            columnNumber: ii.columnNumber,
            disposition: ii.disposition,
            documentURI: ii.documentURI,
            effectiveDirective: ii.effectiveDirective,
            lineNumber: ii.lineNumber,
            originalPolicy: ii.originalPolicy,
            referrer: ii.referrer,
            sample: ii.sample,
            sourceFile: ii.sourceFile,
            statusCode: ii.statusCode,
            violatedDirective: ii.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Ku(ui))
        }
      };
    var rR = class extends sU {
      constructor(ii, ui) {
        var Ui, ei, Ri, Wi;
        super(), this._tracking = !1, this.eventsObservable = ii, this._options = {
          inactivityMs: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.inactivityMs) && void 0 !== Ui ? Ui : 100,
          drainTimeoutMs: null !== (ei = null === ui || void 0 === ui ? void 0 : ui.drainTimeoutMs) && void 0 !== ei ? ei : 1e4,
          isOperationStart: null !== (Ri = null === ui || void 0 === ui ? void 0 : ui.isOperationStart) && void 0 !== Ri ? Ri : () => {},
          isOperationEnd: null !== (Wi = null === ui || void 0 === ui ? void 0 : ui.isOperationEnd) && void 0 !== Wi ? Wi : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ii => {
          var ui;
          this._lastEventTime = Xu(), null === (ui = this._currentEvents) || void 0 === ui || ui.push(ii);
          const Ui = this._options.isOperationStart(ii);
          var ei;
          Ui && (null === (ei = this._activeOperations) || void 0 === ei || ei.set(Ui, !0));
          const Ri = this._options.isOperationEnd(ii);
          var Wi;
          Ri && (null === (Wi = this._activeOperations) || void 0 === Wi || Wi.delete(Ri));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Xu(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ii;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ii = this.hasActiveOperations() ? Xu() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ii
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = kR(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = kR(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(ii) {
        ii && clearTimeout(ii)
      }
    };

    function kR(ii, ui, Ui) {
      return ii && clearTimeout(ii), ii = setTimeout((() => {
        ui()
      }), Ui)
    }
    let jR;
    const nR = new Set,
      VR = new Map;
    let HR, ER, fR, NR, yR, KR, cR, oR, FR = !1;
    var xR = class extends eU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = RU
      }
      initialize() {
        const ii = DR(),
          ui = WR(),
          Ui = function() {
            function ii(ii, ui) {
              const Ui = null !== ui && void 0 !== ui ? ui : location.href;
              Ui !== ER && (HR.notify({
                type: "url-change",
                from: ER,
                to: Ui,
                trigger: ii
              }), ER = Ui)
            }
            if (HR || (HR = new sU, ER = location.href), !FR)
              if ("navigation" in window && "NavigateEvent" in window) {
                cR = ui => {
                  try {
                    const Ui = null === ui || void 0 === ui ? void 0 : ui.destination;
                    (null === Ui || void 0 === Ui ? void 0 : Ui.sameDocument) && "string" === typeof Ui.url && ii("navigate", Ui.url)
                  } catch (Ui) {}
                }, window.navigation.addEventListener("navigate", cR);
                const ui = window.NavigateEvent;
                ui && ui.prototype && "function" === typeof ui.prototype.intercept && (oR || (oR = ui.prototype.intercept), ui.prototype.intercept = function(ui) {
                  try {
                    const ui = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Ui = null === this || void 0 === this ? void 0 : this.destination;
                    ui && Ui && !1 === Ui.sameDocument && "string" === typeof Ui.url && ii("navigate-intercept", Ui.url)
                  } catch (Ui) {}
                  return oR.call(this, ui)
                }), FR = !0
              } else fR || (fR = window.history.pushState), window.history.pushState = function() {
                for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
                const Ri = fR.apply(window.history, Ui);
                return ii("pushState"), Ri
              }, NR || (NR = window.history.replaceState), window.history.replaceState = function() {
                for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
                const Ri = NR.apply(window.history, Ui);
                return ii("replaceState"), Ri
              }, yR = () => ii("popstate"), KR = () => ii("hashchange"), window.addEventListener("popstate", yR), window.addEventListener("hashchange", KR), FR = !0;
            return HR
          }(),
          ei = (Ri = ["pointerdown", "keydown"], jR || (jR = new sU), Ri.forEach((ii => {
            if (!nR.has(ii)) {
              const ui = () => {
                jR.notify({
                  type: "interaction",
                  name: ii
                })
              };
              window.addEventListener(ii, ui), nR.add(ii), VR.set(ii, ui)
            }
          })), jR);
        var Ri;
        const Wi = new rR((new sU).merge(ii, ui, Ui), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ii => function(ii) {
            return ii.type === YU
          }(ii) ? ii.request.requestId : void 0,
          isOperationEnd: ii => function(ii) {
            return ii.type === dU
          }(ii) ? ii.request.requestId : void 0
        });
        Wi.filter((ii => "tracking-ended" === ii.message)).subscribe((ii => {
          var ui, Ui;
          if ((null === (ui = ii.events) || void 0 === ui ? void 0 : ui.some((ii => "url-change" === ii.type))) && (null === (Ui = ii.events) || void 0 === Ui ? void 0 : Ui.some((ii => "dom-mutation" === ii.type)))) {
            var ei;
            const ui = null === (ei = ii.events) || void 0 === ei ? void 0 : ei.find((ii => "url-change" === ii.type));
            Xi.api.pushEvent("faro.navigation", {
              fromUrl: null === ui || void 0 === ui ? void 0 : ui.from,
              toUrl: null === ui || void 0 === ui ? void 0 : ui.to,
              sameDocument: String(!0),
              duration: ii.duration
            })
          }
        })), ei.subscribe((() => {
          Wi.startTracking()
        }))
      }
    };

    function aR() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ui = [new hR, new NU, new fe, new WU, new KU, new xR];
      return !1 !== ii.enablePerformanceInstrumentation && ui.unshift(new we), !1 !== ii.enableContentSecurityPolicyInstrumentation && ui.push(new gR), !1 !== ii.captureConsole && ui.push(new EU), ui
    }
    var AR = Ui(10735);
    let MR, bR;

    function JR() {
      const ii = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return MR === ii && bR || (bR = new AR.UAParser(ii).getResult(), MR = ii), bR
    }
    const wR = () => {
        const {
          browser: ii,
          os: ui,
          ua: Ui
        } = JR(), {
          name: ei,
          version: Ri
        } = ii, {
          name: Wi,
          version: mi
        } = ui, li = navigator.language, Gi = Ui.includes("Mobi"), Ii = function() {
          if (!ei || !Ri) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== ei && void 0 !== ei ? ei : yU,
            version: null !== Ri && void 0 !== Ri ? Ri : yU,
            os: `${null!==Wi&&void 0!==Wi?Wi:yU} ${null!==mi&&void 0!==mi?mi:yU}`,
            userAgent: null !== Ui && void 0 !== Ui ? Ui : yU,
            language: null !== li && void 0 !== li ? li : yU,
            mobile: Gi,
            brands: null !== Ii && void 0 !== Ii ? Ii : yU,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      BR = () => {
        const {
          name: ii,
          version: ui
        } = JR().os;
        if (!ii && !ui) return {};
        const Ui = {};
        return ii && (Ui.name = ii), ui && (Ui.version = ui), {
          os: Ui
        }
      };

    function pR(ii) {
      var ui, Ui, ei;
      return {
        id: null !== (ui = null === (Ui = Xi.config) || void 0 === Ui || null === (Ui = Ui.sessionTracking) || void 0 === Ui || null === (ei = Ui.generateSessionId) || void 0 === ei ? void 0 : ei.call(Ui)) && void 0 !== ui ? ui : du(),
        attributes: ii
      }
    }
    const LR = () => ({
      sdk: {
        name: "faro-web",
        version: RU
      }
    });
    var CR = class extends UU {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let iW = function(ii) {
      return ii.EXCEPTION = "exception", ii.LOG = "log", ii.MEASUREMENT = "measurement", ii.TRACE = "trace", ii.EVENT = "event", ii
    }({});
    const uW = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function UW(ii, ui) {
      var Ui, ei;
      if (void 0 === ui) return ii;
      if (void 0 === ii) return {
        resourceSpans: ui
      };
      const Ri = null === (Ui = ii.resourceSpans) || void 0 === Ui ? void 0 : Ui[0];
      if (void 0 === Ri) return ii;
      const Wi = (null === Ri || void 0 === Ri ? void 0 : Ri.scopeSpans) || [],
        mi = (null === ui || void 0 === ui || null === (ei = ui[0]) || void 0 === ei ? void 0 : ei.scopeSpans) || [];
      return iU(iU({}, ii), {}, {
        resourceSpans: [iU(iU({}, Ri), {}, {
          scopeSpans: [...Wi, ...mi]
        })]
      })
    }

    function eW(ii) {
      let ui = {
        meta: {}
      };
      return void 0 !== ii[0] && (ui.meta = ii[0].meta), ii.forEach((ii => {
        switch (ii.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Ui = uW[ii.type],
              ei = ui[Ui];
            ui = iU(iU({}, ui), {}, {
              [Ui]: void 0 === ei ? [ii.payload] : [...ei, ii.payload]
            });
            break
          }
          case "trace":
            ui = iU(iU({}, ui), {}, {
              traces: UW(ui.traces, ii.payload.resourceSpans)
            })
        }
      })), ui
    }
    var RW = class extends CR {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ii, this.name = "@grafana/faro-web-sdk:transport-console", this.version = RU
      }
      send(ii) {
        var ui;
        return this.unpatchedConsole[null !== (ui = this.options.level) && void 0 !== ui ? ui : OU.DEBUG]("New event", eW([ii]))
      }
    };
    const WW = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      mW = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      lW = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      GW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      IW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      vW = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function SW(ii) {
      let {
        weekday: ui,
        day: Ui,
        month: ei,
        year: Ri,
        hour: Wi,
        minute: mi,
        second: li
      } = ii;
      if (Ri < 1900 || Ui < 1 || Wi > 23 || mi > 59 || li > 60) return;
      const Gi = 60 === li,
        Ii = new Date(0);
      return Ii.setUTCFullYear(Ri, ei, Ui), Ii.setUTCHours(Wi, mi, Gi ? 59 : li, 0), Ii.getUTCDay() === ui && Ii.getUTCDate() === Ui && Ii.getUTCMonth() === ei && Ii.getUTCFullYear() === Ri && Ii.getUTCHours() === Wi && Ii.getUTCMinutes() === mi && Ii.getUTCSeconds() === (Gi ? 59 : li) ? Ii.getTime() + (Gi ? 1e3 : 0) : void 0
    }
    var PW = class {
      constructor(ii) {
        this.options = ii, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ii = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const ui = this.sequence++;
        let Ui = !1;
        return {
          deliver: function() {
            var Ui = be((function*(Ui) {
              const ei = ii.options.getNow();
              let Ri, Wi = 0;
              for (;;) {
                var mi, li, Gi;
                const Ii = ii.options.retry.maxAttempts - Wi,
                  vi = yield ii.runAttempt((() => Ui(Ii, ii.unloading)), Wi > 0);
                if (Wi += vi.attemptsMade, "success" === vi.kind) return {
                  kind: "success",
                  attempts: Wi,
                  elapsedTimeMs: ii.options.getNow() - ei
                };
                if (Ri = vi.failure, "terminal" === vi.kind || ii.unloading) return {
                  kind: "terminal",
                  attempts: Wi,
                  elapsedTimeMs: ii.options.getNow() - ei,
                  failure: Ri
                };
                if (Wi >= ii.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Wi,
                  elapsedTimeMs: ii.options.getNow() - ei,
                  failure: Ri,
                  reason: "retries-exhausted"
                };
                if (null != vi.retryAfterMs && vi.retryAfterMs > ii.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Wi,
                  elapsedTimeMs: ii.options.getNow() - ei,
                  failure: Ri,
                  reason: "retry-after-too-long"
                };
                const Si = Math.min(null !== (mi = vi.retryAfterMs) && void 0 !== mi ? mi : ii.options.retry.initialBackoffMs * Math.pow(ii.options.retry.backoffMultiplier, Wi - 1), ii.options.retry.maxBackoffMs);
                if (null === (li = (Gi = ii.options).onRetry) || void 0 === li || li.call(Gi, Si, Wi + 1), yield ii.waitForTurn(ui, Si)) {
                  const ui = ii.options.retry.maxAttempts - Wi,
                    Ri = yield ii.runAttempt((() => Ui(ui, !0)));
                  return Wi += Ri.attemptsMade, {
                    kind: "success" === Ri.kind ? "success" : "terminal",
                    attempts: Wi,
                    elapsedTimeMs: ii.options.getNow() - ei,
                    failure: "success" === Ri.kind ? void 0 : Ri.failure
                  }
                }
              }
            }));
            return function(ii) {
              return Ui.apply(this, arguments)
            }
          }(),
          release: () => {
            Ui || (Ui = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ii = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const ui of ii) ui.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Ui, ei) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const ui = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ii().then((ii => {
                ui(), Ui(ii)
              }), (ii => {
                ui(), ei(ii)
              }))
            },
            isRedelivery: ui
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ii = this.options.getNow(),
            ui = this.attemptQueue.findIndex((ui => {
              let {
                isRedelivery: Ui
              } = ui;
              return this.unloading || !Ui || ii >= this.nextSendAt
            }));
          if (ui < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ii)));
          const [Ui] = this.attemptQueue.splice(ui, 1);
          Ui.isRedelivery && !this.unloading && (this.nextSendAt = ii + 1), Ui.run()
        }
      }
      waitForTurn(ii, ui) {
        const Ui = Math.min(ui * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((ui => {
          this.waiting.push({
            sequence: ii,
            readyAt: this.options.getNow() + Ui,
            resolve: ui
          }), this.waiting.sort(((ii, ui) => ii.readyAt === ui.readyAt ? ii.sequence - ui.sequence : ii.readyAt - ui.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ii = this.waiting[0],
          ui = ii.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const ui = this.waiting.indexOf(ii);
          ui >= 0 && this.waiting.splice(ui, 1), ii.resolve(!1), this.scheduleNext()
        }), Math.max(0, ui - this.options.getNow()))
      }
    };

    function DW(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if ({}.hasOwnProperty.call(ii, ei)) {
            if (ui.includes(ei)) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.includes(Ui) || {}.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function ZW(ii) {
      const {
        size: ui,
        concurrency: Ui
      } = ii, ei = [];
      let Ri = 0;
      const Wi = () => {
        if (Ri < Ui && ei.length) {
          const {
            producer: ii,
            resolve: ui,
            reject: Ui
          } = ei.shift();
          Ri++, ii().then((ii => {
            Ri--, Wi(), ui(ii)
          }), (ii => {
            Ri--, Wi(), Ui(ii)
          }))
        }
      };
      return {
        add: ii => {
          if (ei.length + Ri >= ui) throw new Error("Task buffer full");
          return new Promise(((ui, Ui) => {
            ei.push({
              producer: ii,
              resolve: ui,
              reject: Ui
            }), Wi()
          }))
        }
      }
    }
    const XW = ["headers"],
      QW = ["keepalive", "signal"],
      zW = new Set([408, 425, 429, 500, 502, 503, 504]),
      YW = new Set([429, 503]);
    let dW = 0,
      sW = 0;
    var OW = class extends Error {};
    var tW = class extends CR {
      constructor(ii) {
        var ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi;
        super(), this.options = ii, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = RU, this.pendingCustomSends = 0, this.getNow = null !== (ui = ii.getNow) && void 0 !== ui ? ui : Date.now, this.requestTimeoutMs = null !== (Ui = ii.requestTimeoutMs) && void 0 !== Ui ? Ui : 1e4, this.compressionEnabled = null !== (ei = ii.requestCompression) && void 0 !== ei && ei && "undefined" !== typeof CompressionStream, ii.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new PW({
          bufferSize: null !== (Ri = ii.bufferSize) && void 0 !== Ri ? Ri : 30,
          concurrency: null !== (Wi = ii.concurrency) && void 0 !== Wi ? Wi : 5,
          retry: {
            maxAttempts: null !== (mi = null === (li = ii.retry) || void 0 === li ? void 0 : li.maxAttempts) && void 0 !== mi ? mi : 3,
            initialBackoffMs: null !== (Gi = null !== (Ii = null === (vi = ii.retry) || void 0 === vi ? void 0 : vi.initialBackoffMs) && void 0 !== Ii ? Ii : ii.defaultRateLimitBackoffMs) && void 0 !== Gi ? Gi : 1e3,
            maxBackoffMs: null !== (Si = null === (Pi = ii.retry) || void 0 === Pi ? void 0 : Pi.maxBackoffMs) && void 0 !== Si ? Si : 3e4,
            backoffMultiplier: null !== (Di = null === (Zi = ii.retry) || void 0 === Zi ? void 0 : Zi.backoffMultiplier) && void 0 !== Di ? Di : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Xi = ii.getRandom) && void 0 !== Xi ? Xi : Math.random,
          onRetry: (ii, ui) => {
            this.logDebug(`Retrying failed request after ${ii}ms. Attempt ${ui}.`)
          }
        }), this.customPromiseBuffer = ZW({
          size: null !== (Qi = ii.bufferSize) && void 0 !== Qi ? Qi : 30,
          concurrency: null !== (zi = ii.concurrency) && void 0 !== zi ? zi : 5
        }), this.defaultPromiseBuffer = {
          add: ii => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ii);
            const ui = this.deliveryQueue.reserve();
            if (!ui) throw new Error("Task buffer full");
            return this.runBufferedTask(ui, ii)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ii => {
          ii.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ii) {
        var ui = this;
        return be((function*() {
          const Ui = ui.promiseBuffer;
          if (Ui !== ui.defaultPromiseBuffer || Ui.add !== ui.defaultBufferAdd) {
            ui.pendingCustomSends++;
            try {
              yield Ui.add((() => ui.deliver(ii)))
            } catch (ei) {
              ui.logError("Permanent delivery failure", {
                error: ei,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              ui.pendingCustomSends--
            }
          } else yield ui.deliver(ii)
        }))()
      }
      runBufferedTask(ii, ui) {
        return be((function*() {
          let Ui;
          try {
            return yield ii.deliver(be((function*() {
              return Ui = yield ui(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Ui
          } finally {
            ii.release()
          }
        }))()
      }
      deliver(ii) {
        var ui = this;
        return be((function*() {
          const Ui = ui.deliveryQueue.reserve();
          if (Ui) try {
            const ei = yield ui.prepareRequest(ii), Ri = yield Ui.deliver(((ii, Ui) => ui.performAttempt(ei, ii, Ui)));
            "terminal" === Ri.kind && ui.logError("retries-exhausted" === Ri.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Pu(Pu({}, Ri.failure), {}, {
              reason: Ri.reason,
              attempts: Ri.attempts,
              elapsedTimeMs: Ri.elapsedTimeMs
            }))
          } catch (ei) {
            ui.logError("Permanent delivery failure", {
              error: ei,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Ui.release()
          } else ui.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var ii;
        return [this.options.url].concat(null !== (ii = this.config.ignoreUrls) && void 0 !== ii ? ii : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(ii) {
        var ui = this;
        return be((function*() {
          var Ui, ei;
          const Ri = eW(ii),
            Wi = null === (Ui = Ri.meta.session) || void 0 === Ui ? void 0 : Ui.id,
            mi = JSON.stringify(Ri),
            li = null !== (ei = ui.options.requestOptions) && void 0 !== ei ? ei : {},
            {
              headers: Gi = {}
            } = li,
            Ii = DW(li, XW),
            {
              keepalive: vi,
              signal: Si
            } = Ii,
            Pi = DW(Ii, QW),
            Di = {};
          for (const [ii, ui] of Object.entries(Gi)) Di[ii] = "function" === typeof ui ? yield ui(): ui;
          let Zi = mi,
            Xi = function(ii) {
              return "undefined" === typeof TextEncoder ? ii.length : (new TextEncoder).encode(ii).byteLength
            }(mi);
          const Qi = {};
          return ui.compressionEnabled && (Zi = yield ui.compress(mi), Xi = Zi.size, Qi["Content-Encoding"] = "gzip"), {
            bodySize: Xi,
            sessionId: Wi,
            requestInit: Pu({
              method: "POST",
              headers: Pu(Pu(Pu(Pu(Pu({
                "Content-Type": "application/json"
              }, Qi), Di), ui.options.apiKey ? {
                "x-api-key": ui.options.apiKey
              } : {}), Wi ? {
                "x-faro-session-id": Wi
              } : {}), {}, {
                "Idempotency-Key": du(20)
              }),
              body: Zi
            }, Pi)
          }
        }))()
      }
      performAttempt(ii, ui, Ui) {
        var ei = this;
        return be((function*() {
          var Ri;
          const Wi = null === (Ri = ei.options.requestOptions) || void 0 === Ri ? void 0 : Ri.signal;
          if (null === Wi || void 0 === Wi ? void 0 : Wi.aborted) return {
            kind: "terminal",
            failure: {
              error: Wi.reason
            },
            attemptsMade: 0
          };
          let mi = 0;
          try {
            var li;
            const Ri = yield ei.fetchWithKeepaliveFallback(ii.requestInit, ii.bodySize, !!Ui || (null === (li = ei.options.requestOptions) || void 0 === li ? void 0 : li.keepalive), ui, (() => mi++));
            if (ei.handleResponse(Ri, ii.sessionId), Ri.status >= 200 && Ri.status < 300) return {
              kind: "success",
              attemptsMade: mi
            };
            const Wi = {
              status: Ri.status
            };
            return !zW.has(Ri.status) || Ui ? {
              kind: "terminal",
              failure: Wi,
              attemptsMade: mi
            } : {
              kind: "retry",
              failure: Wi,
              attemptsMade: mi,
              retryAfterMs: YW.has(Ri.status) ? ei.getRetryAfterDelayMs(Ri) : void 0
            }
          } catch (Gi) {
            const ii = {
              error: Gi
            };
            return (null === Wi || void 0 === Wi ? void 0 : Wi.aborted) || !ei.isFetchNetworkError(Gi) || Ui ? {
              kind: "terminal",
              failure: ii,
              attemptsMade: mi
            } : {
              kind: "retry",
              failure: ii,
              attemptsMade: mi
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ii, ui, Ui, ei, Ri) {
        var Wi = this;
        return be((function*() {
          const mi = Wi.getNow(),
            li = Wi.reserveKeepalive(ui, Ui);
          try {
            return yield Wi.fetchWithTimeout(Pu(Pu({}, ii), {}, {
              keepalive: li.keepalive
            }), Wi.requestTimeoutMs, Ri)
          } catch (Ii) {
            var Gi;
            if (li.keepalive && ei > 1 && Wi.isFetchNetworkError(Ii) && !(Ii instanceof OW) && !(null === (Gi = Wi.options.requestOptions) || void 0 === Gi || null === (Gi = Gi.signal) || void 0 === Gi ? void 0 : Gi.aborted)) {
              Wi.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const ui = Wi.requestTimeoutMs - (Wi.getNow() - mi);
              return Wi.fetchWithTimeout(Pu(Pu({}, ii), {}, {
                keepalive: !1
              }), ui, Ri)
            }
            throw Ii
          } finally {
            li.release()
          }
        }))()
      }
      fetchWithTimeout(ii, ui, Ui) {
        var ei = this;
        return be((function*() {
          var Ri;
          const Wi = null === (Ri = ei.options.requestOptions) || void 0 === Ri ? void 0 : Ri.signal;
          if (ei.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Ui(), fetch(ei.options.url, Pu(Pu({}, ii), {}, {
            signal: Wi
          }));
          if (ui <= 0) throw new OW("Request timed out");
          const mi = new AbortController,
            li = () => mi.abort(null === Wi || void 0 === Wi ? void 0 : Wi.reason);
          null === Wi || void 0 === Wi || Wi.addEventListener("abort", li, {
            once: !0
          });
          let Gi = !1;
          const Ii = setTimeout((() => {
            Gi = !0, mi.abort()
          }), ui);
          try {
            return Ui(), yield fetch(ei.options.url, Pu(Pu({}, ii), {}, {
              signal: mi.signal
            }))
          } catch (vi) {
            if (Gi && !(null === Wi || void 0 === Wi ? void 0 : Wi.aborted)) throw new OW("Request timed out");
            throw vi
          } finally {
            clearTimeout(Ii), null === Wi || void 0 === Wi || Wi.removeEventListener("abort", li)
          }
        }))()
      }
      getRetryAfterDelayMs(ii) {
        const ui = ii.headers.get("Retry-After");
        if (!ui) return;
        if (/^\d+$/.test(ui)) {
          const ii = 1e3 * Number(ui);
          return Number.isFinite(ii) ? ii : Number.POSITIVE_INFINITY
        }
        const Ui = this.getNow(),
          ei = function(ii, ui) {
            const Ui = WW.exec(ii);
            if (Ui) {
              const [, ii, ui, ei, Ri, Wi, mi, li] = Ui;
              return SW({
                weekday: GW.indexOf(ii),
                day: Number(ui),
                month: vW.indexOf(ei),
                year: Number(Ri),
                hour: Number(Wi),
                minute: Number(mi),
                second: Number(li)
              })
            }
            const ei = mW.exec(ii);
            if (ei) {
              const [, ii, Ui, mi, li, Gi, Ii, vi] = ei, Si = new Date(ui);
              if (Number.isNaN(Si.getTime())) return;
              const Pi = Si.getUTCFullYear();
              let Di = 100 * Math.floor(Pi / 100) + Number(li);
              Di < Pi && (Di += 100);
              const Zi = vW.indexOf(mi),
                Xi = {
                  month: Zi,
                  day: Number(Ui),
                  hour: Number(Gi),
                  minute: Number(Ii),
                  second: Number(vi),
                  millisecond: 0
                },
                Qi = {
                  month: Si.getUTCMonth(),
                  day: Si.getUTCDate(),
                  hour: Si.getUTCHours(),
                  minute: Si.getUTCMinutes(),
                  second: Si.getUTCSeconds(),
                  millisecond: Si.getUTCMilliseconds()
                };
              return (Di > Pi + 50 || Di === Pi + 50 && (Wi = Qi, ((Ri = Xi).month - Wi.month || Ri.day - Wi.day || Ri.hour - Wi.hour || Ri.minute - Wi.minute || Ri.second - Wi.second || Ri.millisecond - Wi.millisecond) > 0)) && (Di -= 100), SW({
                weekday: IW.indexOf(ii),
                day: Number(Ui),
                month: Zi,
                year: Di,
                hour: Number(Gi),
                minute: Number(Ii),
                second: Number(vi)
              })
            }
            var Ri, Wi;
            const mi = lW.exec(ii);
            if (!mi) return;
            const [, li, Gi, Ii, vi, Si, Pi, Di, Zi] = mi;
            return SW({
              weekday: GW.indexOf(li),
              day: Number(null !== Ii && void 0 !== Ii ? Ii : vi),
              month: vW.indexOf(Gi),
              year: Number(Zi),
              hour: Number(Si),
              minute: Number(Pi),
              second: Number(Di)
            })
          }(ui, Ui);
        return null == ei ? void 0 : Math.max(0, ei - Ui)
      }
      reserveKeepalive(ii, ui) {
        if (!1 === ui || ii > 6e4 || dW + ii > 6e4 || sW >= 9) return {
          keepalive: !1,
          release: Mu
        };
        dW += ii, sW++;
        let Ui = !1;
        return {
          keepalive: !0,
          release: () => {
            Ui || (Ui = !0, dW -= ii, sW--)
          }
        }
      }
      handleResponse(ii, ui) {
        202 === ii.status && "invalid" === ii.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), ui), ii.text().catch(Mu)
      }
      isFetchNetworkError(ii) {
        return ii instanceof TypeError || ii instanceof OW || ii instanceof DOMException && "AbortError" === ii.name
      }
      compress(ii) {
        return be((function*() {
          const ui = [],
            Ui = new ReadableStream({
              start(ui) {
                ui.enqueue((new TextEncoder).encode(ii)), ui.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ii,
              value: ei
            } = yield Ui.read();
            if (ii) return new Blob(ui);
            ui.push(ei)
          }
        }))()
      }
      extendFaroSession(ii, ui, Ui) {
        var ei, Ri;
        const Wi = ii.sessionTracking;
        if (!(null === Wi || void 0 === Wi ? void 0 : Wi.enabled)) return void ui("Session expired.");
        const {
          fetchUserSession: mi,
          storeUserSession: li
        } = Au(Wi), Gi = null === (ei = this.metas.value.session) || void 0 === ei ? void 0 : ei.id, Ii = null === (Ri = mi()) || void 0 === Ri ? void 0 : Ri.sessionId;
        Ui && Ui === Gi && Ui === Ii ? (Vu({
          fetchUserSession: mi,
          storeUserSession: li
        })({
          forceSessionExtend: !0
        }), ui("Session expired; created new session.")) : ui("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const TW = () => {
      const ii = window.k6;
      return {
        k6: Pu({
          isK6Browser: !0
        }, (null === ii || void 0 === ii ? void 0 : ii.testRunId) && {
          testRunId: null === ii || void 0 === ii ? void 0 : ii.testRunId
        })
      }
    };
    let qW, hW;

    function gW() {
      let {
        generatePageId: ii,
        initialPageMeta: ui
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Ui = location.href;
        return ji(ii) && qW !== Ui && (qW = Ui, hW = ii(location)), {
          page: Pu(Pu({
            url: Ui
          }, hW ? {
            id: hW
          } : {}), ui)
        }
      }
    }

    function rW() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uU,
        ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ui = Ju;
      return ui > 0 && (Ui.error = ui >= 1 ? function() {
        for (var ui = arguments.length, ei = new Array(ui), Ri = 0; Ri < ui; Ri++) ei[Ri] = arguments[Ri];
        ii.error(`${Ui.prefix}\n`, ...ei)
      } : Mu, Ui.warn = ui >= 2 ? function() {
        for (var ui = arguments.length, ei = new Array(ui), Ri = 0; Ri < ui; Ri++) ei[Ri] = arguments[Ri];
        ii.warn(`${Ui.prefix}\n`, ...ei)
      } : Mu, Ui.info = ui >= 3 ? function() {
        for (var ui = arguments.length, ei = new Array(ui), Ri = 0; Ri < ui; Ri++) ei[Ri] = arguments[Ri];
        ii.info(`${Ui.prefix}\n`, ...ei)
      } : Mu, Ui.debug = ui >= 4 ? function() {
        for (var ui = arguments.length, ei = new Array(ui), Ri = 0; Ri < ui; Ri++) ei[Ri] = arguments[Ri];
        ii.debug(`${Ui.prefix}\n`, ...ei)
      } : Mu), Ui
    }
    const kW = "faro",
      jW = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      nW = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function VW(ii) {
      var ui, Ui, Ri, Wi, mi, li;
      const Gi = [],
        vi = rW(ii.unpatchedConsole, ii.internalLoggerLevel);
      ii.transports ? ((ii.url || ii.apiKey) && vi.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Gi.push(...ii.transports)) : ii.url ? Gi.push(new tW({
        url: ii.url,
        apiKey: ii.apiKey,
        requestCompression: ii.requestCompression
      })) : vi.error('either "url" or "transports" must be defined');
      const {
        dedupe: Si = !0,
        eventDomain: Pi = ei,
        globalObjectKey: Di = kW,
        instrumentations: Zi = aR(),
        internalLoggerLevel: Xi = wu,
        isolate: Qi = !1,
        logArgsSerializer: zi = HU,
        metas: Yi = EW(ii),
        paused: di = !1,
        preventGlobalExposure: si = !1,
        unpatchedConsole: Oi = uU,
        url: ti,
        experimental: Ti
      } = ii, qi = DW(ii, nW), gi = null !== (ui = null === Ti || void 0 === Ti ? void 0 : Ti.trackNavigation) && void 0 !== ui && ui, ri = {
        dataAttributeName: Ce(null !== (Ui = null === (Ri = ii.userActionsInstrumentation) || void 0 === Ri ? void 0 : Ri.dataAttributeName) && void 0 !== Ui ? Ui : Be),
        excludeItem: null === (Wi = ii.userActionsInstrumentation) || void 0 === Wi ? void 0 : Wi.excludeItem,
        initialActivityTimeout: iR(null === (mi = ii.userActionsInstrumentation) || void 0 === mi ? void 0 : mi.initialActivityTimeout, 100, (ii => vi.warn(ii)))
      };
      return Pu(Pu({}, qi), {}, {
        batching: Pu(Pu({}, jW), ii.batching),
        dedupe: Si,
        globalObjectKey: Di,
        instrumentations: HW(Zi, ii),
        internalLoggerLevel: Xi,
        isolate: Qi,
        logArgsSerializer: zi,
        metas: Yi,
        parseStacktrace: zU,
        paused: di,
        preventGlobalExposure: si,
        transports: Gi,
        unpatchedConsole: Oi,
        eventDomain: Pi,
        ignoreUrls: [...null !== (li = ii.ignoreUrls) && void 0 !== li ? li : [], ...ti ? [ti] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Pu(Pu(Pu({}, Ii), ii.sessionTracking), fW({
          trackGeolocation: ii.trackGeolocation,
          sessionTracking: ii.sessionTracking
        })),
        userActionsInstrumentation: ri,
        experimental: {
          trackNavigation: gi
        }
      })
    }

    function HW(ii, ui) {
      let {
        experimental: Ui
      } = ui;
      var ei;
      const Ri = null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.trackNavigation) && void 0 !== ei && ei;
      return ii.filter((ii => !("@grafana/faro-web-sdk:instrumentation-navigation" === ii.name && !Ri)))
    }

    function EW(ii) {
      var ui, Ui, ei;
      const {
        page: Ri,
        generatePageId: Wi
      } = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.pageTracking) && void 0 !== ui ? ui : {}, mi = [wR, BR, gW({
        generatePageId: Wi,
        initialPageMeta: Ri
      }), ...null !== (Ui = ii.metas) && void 0 !== Ui ? Ui : [], LR];
      return ki(null === (ei = window) || void 0 === ei ? void 0 : ei.k6) ? [...mi, TW] : mi
    }

    function fW(ii) {
      let {
        trackGeolocation: ui,
        sessionTracking: Ui
      } = ii;
      var ei;
      const Ri = {};
      return gi(ui) && (Ri.geoLocationTrackingEnabled = ui), Ji(Ri) ? {} : {
        session: Pu(Pu({}, null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.session) && void 0 !== ei ? ei : {}), {}, {
          overrides: Ri
        })
      }
    }
    const NW = new WeakSet;

    function yW(ii) {
      return NW.add(ii), ii
    }

    function KW(ii, ui) {
      if (ii.capture) return yW(ii.capture(ui));
      const Ui = yW(ii.value);
      return null === ui || void 0 === ui || ui(), Ui
    }

    function cW(ii) {
      const ui = `__faroBundleId_${ii}`,
        Ui = null === vi || void 0 === vi ? void 0 : vi[ui];
      if ("string" === typeof Ui && "" !== Ui) return Ui;
      const ei = "undefined" !== typeof window ? window[ui] : void 0;
      return "string" === typeof ei && "" !== ei ? ei : void 0
    }

    function oW(ii) {
      var ui, Ui;
      const ei = ii.config.app.name,
        Ri = ei ? function(ii) {
          return null === vi || void 0 === vi ? void 0 : vi[`__faroGitHash_${ii}`]
        }(ei) : void 0,
        Wi = {
          sdk: {
            version: RU,
            name: "faro"
          },
          app: iU({
            bundleId: ei && cW(ei)
          }, void 0 !== Ri ? {
            gitHash: Ri
          } : {})
        },
        mi = null === (ui = ii.config.sessionTracking) || void 0 === ui ? void 0 : ui.session;
      mi && ii.api.setSession(mi), ii.config.app && (Wi.app = iU(iU({}, ii.config.app), Wi.app)), ii.config.user && (Wi.user = ii.config.user), ii.config.view && (Wi.view = ii.config.view), ii.metas.add(Wi, ...null !== (Ui = ii.config.metas) && void 0 !== Ui ? Ui : [])
    }
    var FW = class {
      constructor(ii, ui) {
        var Ui, ei;
        this.signalBuffer = [], this.itemLimit = null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.itemLimit) && void 0 !== Ui ? Ui : 50, this.sendTimeout = null !== (ei = null === ui || void 0 === ui ? void 0 : ui.sendTimeout) && void 0 !== ei ? ei : 250, this.paused = (null === ui || void 0 === ui ? void 0 : ui.paused) || !1, this.sendFn = ii, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(ii) {
        this.paused || (this.signalBuffer.push(ii), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(ii) {
        const ui = new Map;
        return ii.forEach((ii => {
          const Ui = JSON.stringify(ii.meta);
          let ei = ui.get(Ui);
          ei = void 0 === ei ? [ii] : [...ei, ii], ui.set(Ui, ei)
        })), Array.from(ui.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ii = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ii).forEach(this.sendFn)
        } catch (ui) {
          throw this.signalBuffer = [...ii, ...this.signalBuffer], this.trimBufferToLimit(), ui
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function xW(ii, ui, Ui, ei) {
      var Ri;
      ui.debug("Initializing transports");
      const Wi = [];
      let mi = [];
      const li = ii => {
        let ui = ii;
        for (const ei of mi) {
          const ii = ui.map(ei).filter(Boolean);
          if (0 === ii.length) return [];
          ui = aW(ii, Ui)
        }
        return ui
      };
      let Gi;
      (null === (Ri = Ui.batching) || void 0 === Ri ? void 0 : Ri.enabled) && (Gi = new FW((ii => {
        const Ui = li(ii);
        if (0 !== Ui.length)
          for (const ei of Wi) ui.debug(`Transporting item using ${ei.name}\n`, Ui), ei.isBatched() && ei.send(Ui)
      }), {
        sendTimeout: Ui.batching.sendTimeout,
        itemLimit: Ui.batching.itemLimit,
        paused: Ui.paused
      }));
      return {
        add: function() {
          ui.debug("Adding transports");
          for (var Ri = arguments.length, mi = new Array(Ri), li = 0; li < Ri; li++) mi[li] = arguments[li];
          mi.forEach((Ri => {
            ui.debug(`Adding "${Ri.name}" transport`), Wi.some((ii => ii === Ri)) ? ui.warn(`Transport ${Ri.name} is already added`) : (Ri.unpatchedConsole = ii, Ri.internalLogger = ui, Ri.config = Ui, Ri.metas = ei, Wi.push(Ri))
          }))
        },
        addBeforeSendHooks: function() {
          ui.debug("Adding beforeSendHooks\n", mi);
          for (var ii = arguments.length, Ui = new Array(ii), ei = 0; ei < ii; ei++) Ui[ei] = arguments[ei];
          Ui.forEach((ii => {
            ii && mi.push(ii)
          }))
        },
        getBeforeSendHooks: () => [...mi],
        execute: ii => {
          var Ri;
          if (!Ui.paused && xu(ei).shouldCapture()) {
            if (Si = ii.meta, !NW.has(Si)) {
              var mi, Ii, vi;
              const ui = null === (mi = ei.value.session) || void 0 === mi ? void 0 : mi.id,
                Ri = KW(ei);
              if (Ui.paused) return;
              const Wi = iU({}, ii.meta);
              (null === (Ii = Wi.session) || void 0 === Ii ? void 0 : Ii.id) === ui && (null === (vi = Ri.session) || void 0 === vi ? void 0 : vi.id) !== ui && (void 0 === Ri.session ? delete Wi.session : Wi.session = Ri.session), ii = iU(iU({}, ii), {}, {
                meta: yW(Wi)
              })
            }
            var Si;
            (null === (Ri = Ui.batching) || void 0 === Ri ? void 0 : Ri.enabled) && (null === Gi || void 0 === Gi || Gi.addItem(ii)), (ii => {
              var ei;
              if ((null === (ei = Ui.batching) || void 0 === ei ? void 0 : ei.enabled) && Wi.every((ii => ii.isBatched()))) return;
              const [Ri] = li([ii]);
              if (void 0 !== Ri)
                for (const li of Wi) {
                  var mi;
                  ui.debug(`Transporting item using ${li.name}\n`, Ri), li.isBatched() ? (null === (mi = Ui.batching) || void 0 === mi ? void 0 : mi.enabled) || li.send([Ri]) : li.send(Ri)
                }
            })(ii)
          }
        },
        isPaused: () => Ui.paused,
        pause: () => {
          ui.debug("Pausing transports"), null === Gi || void 0 === Gi || Gi.pause(), Ui.paused = !0
        },
        remove: function() {
          ui.debug("Removing transports");
          for (var ii = arguments.length, Ui = new Array(ii), ei = 0; ei < ii; ei++) Ui[ei] = arguments[ei];
          Ui.forEach((ii => {
            ui.debug(`Removing "${ii.name}" transport`);
            const Ui = Wi.indexOf(ii); - 1 !== Ui ? Wi.splice(Ui, 1) : ui.warn(`Transport "${ii.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ii = arguments.length, Ui = new Array(ii), ei = 0; ei < ii; ei++) Ui[ei] = arguments[ei];
          ui.debug("Removing beforeSendHooks"), mi = mi.filter((ii => !Ui.includes(ii)))
        },
        get transports() {
          return [...Wi]
        },
        unpause: () => {
          ui.debug("Unpausing transports"), null === Gi || void 0 === Gi || Gi.start(), Ui.paused = !1
        }
      }
    }

    function aW(ii, ui) {
      if (ui.preserveOriginalError)
        for (const Ui of ii) "exception" === Ui.type && delete Ui.payload.originalError;
      return ii
    }
    let AW = uU;

    function MW(ii) {
      var ui;
      return AW = null !== (ui = ii.unpatchedConsole) && void 0 !== ui ? ui : AW, AW
    }
    let bW, JW = Ju;

    function wW(ii, ui) {
      return JW = rW(ii, ui.internalLoggerLevel), JW
    }

    function BW(ii) {
      let {
        internalLogger: ui,
        config: Ui,
        metas: ei,
        transports: Ri,
        tracesApi: Wi,
        userActionsApi: mi
      } = ii;
      var li;
      ui.debug("Initializing exceptions API");
      let Gi = null;
      bW = null !== (li = Ui.parseStacktrace) && void 0 !== li ? li : bW;
      const Ii = ii => {
          ui.debug("Changing stacktrace parser"), bW = null !== ii && void 0 !== ii ? ii : bW
        },
        {
          ignoreErrors: vi = [],
          preserveOriginalError: Si
        } = Ui;
      return Ii(Ui.parseStacktrace), {
        changeStacktraceParser: Ii,
        getStacktraceParser: () => bW,
        pushError: function(ii) {
          let {
            skipDedupe: li,
            stackFrames: Ii,
            type: Pi,
            context: Di,
            spanContext: Zi,
            timestampOverwriteMs: Xi,
            originalError: Qi,
            fingerprint: zi,
            fatal: Yi
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ii, ui) {
              const {
                message: Ui,
                name: ei,
                stack: Ri
              } = ui;
              return Wi = ii, mi = Ui + " " + ei + " " + Ri, Wi.some((ii => ti(ii) ? mi.includes(ii) : !!mi.match(ii)));
              var Wi, mi
            }(vi, null !== Qi && void 0 !== Qi ? Qi : ii)) try {
            var di, si;
            if (!xu(ei).shouldCapture()) return;
            const vi = Ku(iU(iU({}, function(ii) {
                let ui = ii.cause;
                Ki(ui) ? ui = ii.cause.toString() : null !== ui && (ki(ii.cause) || ni(ii.cause)) ? ui = yu(ii.cause) : null != ui && (ui = ii.cause.toString());
                return null == ui ? {} : {
                  cause: ui
                }
              }(null !== Qi && void 0 !== Qi ? Qi : ii)), null !== Di && void 0 !== Di ? Di : {})),
              ti = iU(iU(iU(iU({
                type: Pi || ii.name || "Error",
                value: ii.message,
                timestamp: Xi ? zu(Xi) : Qu(),
                trace: Zi ? {
                  trace_id: Zi.traceId,
                  span_id: Zi.spanId
                } : Wi.getTraceContext()
              }, Ji(vi) ? {} : {
                context: vi
              }), Si ? {
                originalError: Qi
              } : {}), zi ? {
                fingerprint: zi
              } : {}), void 0 !== Yi ? {
                fatal: Yi
              } : {});
            Ii = null !== (di = Ii) && void 0 !== di ? di : ii.stack ? null === bW || void 0 === bW ? void 0 : bW(ii).frames : void 0, (null === Ii || void 0 === Ii ? void 0 : Ii.length) && (ti.stacktrace = {
              frames: Ii
            });
            const Ti = {
              type: ti.type,
              value: ti.value,
              stacktrace: ti.stacktrace,
              context: ti.context,
              fingerprint: ti.fingerprint,
              fatal: null !== (si = ti.fatal) && void 0 !== si && si
            };
            if (!li && Ui.dedupe && !Oi(Gi) && su(Ti, Gi)) return void ui.debug("Skipping error push because it is the same as the last one\n", ti);
            const qi = Gi,
              gi = KW(ei);
            if (Gi !== qi && !li && Ui.dedupe && su(Ti, Gi)) return;
            Gi = Ti;
            const ri = {
              meta: gi,
              payload: ti,
              type: "exception"
            };
            ui.debug("Pushing exception\n", ri), qR(mi.getActiveUserAction(), ri) || Ri.execute(ri)
          } catch (Ti) {
            ui.error("Error pushing event", Ti)
          }
        }
      }
    }

    function pW(ii, ui, Ui, ei, Ri) {
      ui.debug("Initializing API");
      let Wi = null;
      const mi = function(ii) {
          let {
            transports: ui,
            internalLogger: Ui,
            config: ei,
            pushEvent: Ri
          } = ii;
          var Wi;
          const mi = null === (Wi = ei.userActionsInstrumentation) || void 0 === Wi ? void 0 : Wi.excludeItem;
          let li;
          const Gi = () => li;
          return {
            startUserAction: (ii, ei, Wi) => {
              if (void 0 === Gi()) {
                const Ui = new tR({
                  name: ii,
                  transports: ui,
                  attributes: ei,
                  trigger: (null === Wi || void 0 === Wi ? void 0 : Wi.triggerName) || "faroApiCall",
                  importance: (null === Wi || void 0 === Wi ? void 0 : Wi.importance) || sR.Normal,
                  trackUserActionsExcludeItem: mi,
                  pushEvent: Ri
                });
                return Ui.filter((ii => [3, 2].includes(ii))).first().subscribe((() => {
                  li = void 0
                })), TR.notify({
                  type: dR,
                  userAction: Ui,
                  initialActivityTimeout: null === Wi || void 0 === Wi ? void 0 : Wi.initialActivityTimeout
                }), li = Ui, li
              }
              Ui.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Gi
          }
        }({
          transports: Ri,
          config: Ui,
          internalLogger: ui,
          pushEvent: (ii, Ui, ei, Ri) => {
            Wi ? Wi(ii, Ui, ei, Ri) : ui.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ii,
              attributes: Ui,
              domain: ei,
              options: Ri
            })
          }
        }),
        li = function(ii, ui, Ui, ei, Ri) {
          let Wi;
          return ui.debug("Initializing traces API"), {
            getOTEL: () => Wi,
            getTraceContext: () => {
              const ii = null === Wi || void 0 === Wi ? void 0 : Wi.trace.getSpanContext(Wi.context.active());
              return ii ? {
                trace_id: ii.traceId,
                span_id: ii.spanId
              } : void 0
            },
            initOTEL: (ii, Ui) => {
              ui.debug("Initializing OpenTelemetry"), Wi = {
                trace: ii,
                context: Ui
              }
            },
            isOTELInitialized: () => !!Wi,
            pushTraces: ii => {
              try {
                if (!xu(ei).shouldCapture()) return;
                const Ui = {
                  type: "trace",
                  payload: ii,
                  meta: KW(ei)
                };
                ui.debug("Pushing trace\n", Ui), Ri.execute(Ui)
              } catch (Ui) {
                ui.error("Error pushing trace\n", Ui)
              }
            }
          }
        }(0, ui, 0, ei, Ri),
        Gi = {
          unpatchedConsole: ii,
          internalLogger: ui,
          userActionsApi: mi,
          config: Ui,
          metas: ei,
          transports: Ri,
          tracesApi: li
        },
        Ii = function(ii) {
          let {
            internalLogger: ui,
            config: Ui,
            metas: ei,
            transports: Ri,
            tracesApi: Wi,
            userActionsApi: mi
          } = ii, li = null;
          return {
            pushEvent: function(ii, Gi, Ii) {
              let {
                skipDedupe: vi,
                spanContext: Si,
                timestampOverwriteMs: Pi,
                customPayloadTransformer: Di = ii => ii
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!xu(ei).shouldCapture()) return;
                const Zi = Ku(Gi),
                  Xi = Di({
                    name: ii,
                    domain: null !== Ii && void 0 !== Ii ? Ii : Ui.eventDomain,
                    attributes: Ji(Zi) ? void 0 : Zi,
                    timestamp: Pi ? zu(Pi) : Qu(),
                    trace: Si ? {
                      trace_id: Si.traceId,
                      span_id: Si.spanId
                    } : Wi.getTraceContext()
                  }),
                  Qi = {
                    name: Xi.name,
                    attributes: Xi.attributes,
                    domain: Xi.domain
                  };
                if (!vi && Ui.dedupe && !Oi(li) && su(Qi, li)) return void ui.debug("Skipping event push because it is the same as the last one\n", Xi);
                const zi = li,
                  Yi = KW(ei);
                if (li !== zi && !vi && Ui.dedupe && su(Qi, li)) return;
                li = Qi;
                const di = {
                  meta: Yi,
                  payload: Xi,
                  type: "event"
                };
                ui.debug("Pushing event\n", di), qR(mi.getActiveUserAction(), di) || Ri.execute(di)
              } catch (Zi) {
                ui.error("Error pushing event", Zi)
              }
            }
          }
        }(Gi);
      return Wi = Ii.pushEvent, iU(iU(iU(iU(iU(iU(iU({}, li), BW(Gi)), function(ii) {
        let ui, Ui, ei, Ri, {
          internalLogger: Wi,
          metas: mi
        } = ii;
        Wi.debug("Initializing meta API");
        const li = ii => {
            Ui && mi.remove(Ui), Ui = {
              user: ii
            }, mi.add(Ui)
          },
          Gi = (ii, Ui) => {
            var ei;
            const Ri = null === Ui || void 0 === Ui ? void 0 : Ui.overrides,
              Wi = Ri ? {
                overrides: iU(iU({}, null === ui || void 0 === ui || null === (ei = ui.session) || void 0 === ei ? void 0 : ei.overrides), Ri)
              } : {};
            ui && mi.remove(ui), ui = {
              session: iU(iU({}, Ji(ii) ? void 0 : ii), Wi)
            }, mi.add(ui)
          },
          Ii = (ii, ui) => {
            xu(mi).notifySessionUpdate({
              type: "replace",
              session: ii,
              overrides: null === ui || void 0 === ui ? void 0 : ui.overrides
            }), Gi(ii, ui)
          },
          vi = () => mi.value.session,
          Si = () => mi.value.page;
        return {
          setUser: li,
          resetUser: li,
          setSession: Ii,
          resetSession: Ii,
          getSession: vi,
          setView: (ii, ui) => {
            var Ui;
            if ((null === ui || void 0 === ui ? void 0 : ui.overrides) && (xu(mi).notifySessionUpdate({
                type: "overrides",
                overrides: ui.overrides
              }), Gi(vi(), {
                overrides: ui.overrides
              })), (null === ei || void 0 === ei || null === (Ui = ei.view) || void 0 === Ui ? void 0 : Ui.name) === (null === ii || void 0 === ii ? void 0 : ii.name)) return;
            const Ri = ei;
            ei = {
              view: ii
            }, mi.add(ei), Ri && mi.remove(Ri)
          },
          getView: () => mi.value.view,
          setPage: ii => {
            var ui;
            const Ui = ti(ii) ? iU(iU({}, null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.page) && void 0 !== ui ? ui : Si()), {}, {
              id: ii
            }) : ii;
            Ri && mi.remove(Ri), Ri = {
              page: Ui
            }, mi.add(Ri)
          },
          getPage: Si
        }
      }(Gi)), function(ii) {
        let {
          internalLogger: ui,
          config: Ui,
          metas: ei,
          transports: Ri,
          tracesApi: Wi,
          userActionsApi: mi
        } = ii;
        var li;
        ui.debug("Initializing logs API");
        let Gi = null;
        const Ii = null !== (li = Ui.logArgsSerializer) && void 0 !== li ? li : HU;
        return {
          pushLog: function(ii) {
            let {
              context: li,
              level: vi,
              skipDedupe: Si,
              spanContext: Pi,
              timestampOverwriteMs: Di
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!xu(ei).shouldCapture()) return;
              const Zi = Ku(li),
                Xi = {
                  message: Ii(ii),
                  level: null !== vi && void 0 !== vi ? vi : "log",
                  context: Ji(Zi) ? void 0 : Zi,
                  timestamp: Di ? zu(Di) : Qu(),
                  trace: Pi ? {
                    trace_id: Pi.traceId,
                    span_id: Pi.spanId
                  } : Wi.getTraceContext()
                },
                Qi = {
                  message: Xi.message,
                  level: Xi.level,
                  context: Xi.context
                };
              if (!Si && Ui.dedupe && !Oi(Gi) && su(Qi, Gi)) return void ui.debug("Skipping log push because it is the same as the last one\n", Xi);
              const zi = Gi,
                Yi = KW(ei);
              if (Gi !== zi && !Si && Ui.dedupe && su(Qi, Gi)) return;
              Gi = Qi;
              const di = {
                type: "log",
                payload: Xi,
                meta: Yi
              };
              ui.debug("Pushing log\n", di), qR(mi.getActiveUserAction(), di) || Ri.execute(di)
            } catch (Zi) {
              ui.error("Error pushing log\n", Zi)
            }
          }
        }
      }(Gi)), function(ii) {
        let {
          internalLogger: ui,
          config: Ui,
          metas: ei,
          transports: Ri,
          tracesApi: Wi,
          userActionsApi: mi
        } = ii;
        ui.debug("Initializing measurements API");
        let li = null;
        return {
          pushMeasurement: function(ii) {
            let {
              skipDedupe: Gi,
              context: Ii,
              spanContext: vi,
              timestampOverwriteMs: Si
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!xu(ei).shouldCapture()) return;
              const Pi = Ku(Ii),
                Di = iU(iU({}, ii), {}, {
                  trace: vi ? {
                    trace_id: vi.traceId,
                    span_id: vi.spanId
                  } : Wi.getTraceContext(),
                  timestamp: Si ? zu(Si) : Qu(),
                  context: Ji(Pi) ? void 0 : Pi
                }),
                Zi = {
                  type: Di.type,
                  values: Di.values,
                  context: Di.context
                };
              if (!Gi && Ui.dedupe && !Oi(li) && su(Zi, li)) return void ui.debug("Skipping measurement push because it is the same as the last one\n", Di);
              const Xi = li,
                Qi = KW(ei);
              if (li !== Xi && !Gi && Ui.dedupe && su(Zi, li)) return;
              li = Zi;
              const zi = {
                type: "measurement",
                payload: Di,
                meta: Qi
              };
              ui.debug("Pushing measurement\n", zi), qR(mi.getActiveUserAction(), zi) || Ri.execute(zi)
            } catch (Pi) {
              ui.error("Error pushing measurement\n", Pi)
            }
          }
        }
      }(Gi)), Ii), mi)
    }

    function LW(ii) {
      const ui = MW(ii),
        Ui = wW(ui, ii);
      if (Zi() && !ii.isolate) return void Ui.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Ui.debug("Initializing");
      const ei = function(ii, ui) {
          let Ui, ei = [],
            Ri = [],
            Wi = [],
            mi = 0,
            li = 0;
          const Gi = () => ei.reduce(((ii, ui) => Object.assign(ii, ji(ui) ? ui() : ui)), {}),
            Ii = () => {
              if (Ri.length) {
                const ii = Gi();
                Ri.forEach((ui => ui(ii)))
              }
            };
          return {
            add: function() {
              for (var ii = arguments.length, Ui = new Array(ii), Ri = 0; Ri < ii; Ri++) Ui[Ri] = arguments[Ri];
              ui.debug("Adding metas\n", Ui), ei.push(...Ui), Ii()
            },
            remove: function() {
              for (var ii = arguments.length, Ui = new Array(ii), Ri = 0; Ri < ii; Ri++) Ui[Ri] = arguments[Ri];
              ui.debug("Removing metas\n", Ui), ei = ei.filter((ii => !Ui.includes(ii))), Ii()
            },
            addListener: ii => {
              ui.debug("Adding metas listener\n", ii), Ri.push(ii)
            },
            removeListener: ii => {
              ui.debug("Removing metas listener\n", ii), Ri = Ri.filter((ui => ui !== ii))
            },
            capture: ii => {
              var ui;
              const ei = void 0 !== Ui,
                Ri = null !== (ui = Ui) && void 0 !== ui ? ui : Wi;
              ei || (Ui = Ri, mi = 0, li = Ri.length);
              try {
                for (; mi < li;) {
                  const ii = Ri[mi++];
                  null === ii || void 0 === ii || ii()
                }
                const ui = yW(Gi());
                return null === ii || void 0 === ii || ii(), ui
              } finally {
                ei || (Ui = void 0)
              }
            },
            addCaptureListener: ii => {
              Wi.push(ii)
            },
            removeCaptureListener: ii => {
              Wi = Wi.filter((ui => ui !== ii))
            },
            get value() {
              return Gi()
            }
          }
        }(0, Ui),
        Ri = xW(ui, Ui, ii, ei),
        Wi = pW(ui, Ui, ii, ei, Ri),
        mi = function(ii, ui, Ui, ei, Ri, Wi) {
          ui.debug("Initializing instrumentations");
          const mi = [];
          return {
            add: function() {
              ui.debug("Adding instrumentations");
              for (var li = arguments.length, Gi = new Array(li), Ii = 0; Ii < li; Ii++) Gi[Ii] = arguments[Ii];
              Gi.forEach((li => {
                ui.debug(`Adding "${li.name}" instrumentation`), mi.some((ii => ii.name === li.name)) ? ui.warn(`Instrumentation ${li.name} is already added`) : (li.unpatchedConsole = ii, li.internalLogger = ui, li.config = Ui, li.metas = ei, li.transports = Ri, li.api = Wi, mi.push(li), li.initialize())
              }))
            },
            get instrumentations() {
              return [...mi]
            },
            remove: function() {
              ui.debug("Removing instrumentations");
              for (var ii = arguments.length, Ui = new Array(ii), ei = 0; ei < ii; ei++) Ui[ei] = arguments[ei];
              Ui.forEach((ii => {
                var Ui, ei;
                ui.debug(`Removing "${ii.name}" instrumentation`);
                const Ri = mi.reduce(((ui, Ui, ei) => null === ui && Ui.name === ii.name ? ei : null), null);
                null !== Ri ? (null === (Ui = (ei = mi[Ri]).destroy) || void 0 === Ui || Ui.call(ei), mi.splice(Ri, 1)) : ui.warn(`Instrumentation "${ii.name}" is not added`)
              }))
            }
          }
        }(ui, Ui, ii, ei, Ri, Wi),
        li = Qi(ui, Ui, ii, ei, Ri, Wi, mi);
      return oW(li),
        function(ii) {
          ii.transports.add(...ii.config.transports), ii.transports.addBeforeSendHooks(ii.config.beforeSend)
        }(li),
        function(ii) {
          ii.instrumentations.add(...ii.config.instrumentations)
        }(li), li
    }

    function CW(ii) {
      const ui = VW(ii);
      if (ui) return LW(ui)
    }
  },
  10735: function(ii, ui, Ui) {
    var ei;
    ! function(Ri, Wi) {
      var mi = "function",
        li = "undefined",
        Gi = "object",
        Ii = "string",
        vi = "major",
        Si = "model",
        Pi = "name",
        Di = "type",
        Zi = "vendor",
        Xi = "version",
        Qi = "architecture",
        zi = "console",
        Yi = "mobile",
        di = "tablet",
        si = "smarttv",
        Oi = "wearable",
        ti = "embedded",
        Ti = "Amazon",
        qi = "Apple",
        gi = "ASUS",
        ri = "BlackBerry",
        ki = "Browser",
        ji = "Chrome",
        ni = "Firefox",
        Vi = "Google",
        Hi = "Honor",
        Ei = "Huawei",
        fi = "LG",
        Ni = "Microsoft",
        yi = "Motorola",
        Ki = "Nvidia",
        ci = "OnePlus",
        oi = "Opera",
        Fi = "OPPO",
        xi = "Samsung",
        ai = "Sharp",
        Ai = "Sony",
        Mi = "Xiaomi",
        bi = "Zebra",
        Ji = "Facebook",
        wi = "Chromium OS",
        Bi = "Mac OS",
        Li = " Browser",
        Ci = function(ii) {
          for (var ui = {}, Ui = 0; Ui < ii.length; Ui++) ui[ii[Ui].toUpperCase()] = ii[Ui];
          return ui
        },
        iu = function(ii, ui) {
          return typeof ii === Ii && -1 !== uu(ui).indexOf(uu(ii))
        },
        uu = function(ii) {
          return ii.toLowerCase()
        },
        Uu = function(ii, ui) {
          if (typeof ii === Ii) return ii = ii.replace(/^\s\s*/, ""), typeof ui === li ? ii : ii.substring(0, 500)
        },
        eu = function(ii, ui) {
          for (var Ui, ei, Ri, li, Ii, vi, Si = 0; Si < ui.length && !Ii;) {
            var Pi = ui[Si],
              Di = ui[Si + 1];
            for (Ui = ei = 0; Ui < Pi.length && !Ii && Pi[Ui];)
              if (Ii = Pi[Ui++].exec(ii))
                for (Ri = 0; Ri < Di.length; Ri++) vi = Ii[++ei], typeof(li = Di[Ri]) === Gi && li.length > 0 ? 2 === li.length ? typeof li[1] == mi ? this[li[0]] = li[1].call(this, vi) : this[li[0]] = li[1] : 3 === li.length ? typeof li[1] !== mi || li[1].exec && li[1].test ? this[li[0]] = vi ? vi.replace(li[1], li[2]) : Wi : this[li[0]] = vi ? li[1].call(this, vi, li[2]) : Wi : 4 === li.length && (this[li[0]] = vi ? li[3].call(this, vi.replace(li[1], li[2])) : Wi) : this[li] = vi || Wi;
            Si += 2
          }
        },
        Ru = function(ii, ui) {
          for (var Ui in ui)
            if (typeof ui[Ui] === Gi && ui[Ui].length > 0) {
              for (var ei = 0; ei < ui[Ui].length; ei++)
                if (iu(ui[Ui][ei], ii)) return "?" === Ui ? Wi : Ui
            } else if (iu(ui[Ui], ii)) return "?" === Ui ? Wi : Ui;
          return ui.hasOwnProperty("*") ? ui["*"] : ii
        },
        Wu = {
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
        mu = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Xi, [Pi, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Xi, [Pi, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Pi, Xi],
            [/opios[\/ ]+([\w\.]+)/i],
            [Xi, [Pi, oi + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Xi, [Pi, oi + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Xi, [Pi, oi]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Xi, [Pi, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Xi, [Pi, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Pi, Xi],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Xi, [Pi, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Xi, [Pi, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Xi, [Pi, "UC" + ki]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Xi, [Pi, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Xi, [Pi, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Xi, [Pi, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Xi, [Pi, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Xi, [Pi, "Smart Lenovo " + ki]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Pi, /(.+)/, "$1 Secure " + ki], Xi
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Xi, [Pi, ni + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Xi, [Pi, oi + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Xi, [Pi, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Xi, [Pi, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Xi, [Pi, oi + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Xi, [Pi, "MIUI" + Li]],
            [/fxios\/([\w\.-]+)/i],
            [Xi, [Pi, ni]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Xi, [Pi, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Pi, /(.+)/, "$1Browser"], Xi
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Pi, /(.+)/, "$1" + Li], Xi
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Xi, [Pi, xi + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Xi, [Pi, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Pi, "Sogou Mobile"], Xi
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Pi, Xi],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Pi],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Xi, Pi],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Pi, Ji], Xi
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Pi, Xi],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Xi, [Pi, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Xi, [Pi, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Xi, [Pi, ji + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Pi, ji + " WebView"], Xi
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Xi, [Pi, "Android " + ki]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Pi, Xi],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Xi, [Pi, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Xi, Pi],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Pi, [Xi, Ru, {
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
            [Pi, Xi],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Pi, "Netscape"], Xi
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Pi, Xi],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Xi, [Pi, ni + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Pi, [Xi, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Pi, [Xi, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Qi, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Qi, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Qi, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Qi, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Qi, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Qi, /ower/, "", uu]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Qi, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Qi, uu]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Si, [Zi, xi],
              [Di, di]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Si, [Zi, xi],
              [Di, Yi]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Si, [Zi, qi],
              [Di, Yi]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Si, [Zi, qi],
              [Di, di]
            ],
            [/(macintosh);/i],
            [Si, [Zi, qi]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Si, [Zi, ai],
              [Di, Yi]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Si, [Zi, Hi],
              [Di, di]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Si, [Zi, Hi],
              [Di, Yi]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Si, [Zi, Ei],
              [Di, di]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Si, [Zi, Ei],
              [Di, Yi]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Si, /_/g, " "],
              [Zi, Mi],
              [Di, di]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Si, /_/g, " "],
              [Zi, Mi],
              [Di, Yi]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Si, [Zi, Fi],
              [Di, Yi]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Si, [Zi, Ru, {
                OnePlus: ["304", "403", "203"],
                "*": Fi
              }],
              [Di, di]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Si, [Zi, "Vivo"],
              [Di, Yi]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Si, [Zi, "Realme"],
              [Di, Yi]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Si, [Zi, yi],
              [Di, Yi]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Si, [Zi, yi],
              [Di, di]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Si, [Zi, fi],
              [Di, di]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Si, [Zi, fi],
              [Di, Yi]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Si, [Zi, "Lenovo"],
              [Di, di]
            ],
            [/(nokia) (t[12][01])/i],
            [Zi, Si, [Di, di]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Si, /_/g, " "],
              [Di, Yi],
              [Zi, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Si, [Zi, Vi],
              [Di, di]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Si, [Zi, Vi],
              [Di, Yi]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Si, [Zi, Ai],
              [Di, Yi]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Si, "Xperia Tablet"],
              [Zi, Ai],
              [Di, di]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Si, [Zi, ci],
              [Di, Yi]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Si, [Zi, Ti],
              [Di, di]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Si, /(.+)/g, "Fire Phone $1"],
              [Zi, Ti],
              [Di, Yi]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Si, Zi, [Di, di]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Si, [Zi, ri],
              [Di, Yi]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Si, [Zi, gi],
              [Di, di]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Si, [Zi, gi],
              [Di, Yi]
            ],
            [/(nexus 9)/i],
            [Si, [Zi, "HTC"],
              [Di, di]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Zi, [Si, /_/g, " "],
              [Di, Yi]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Si, [Zi, "TCL"],
              [Di, di]
            ],
            [/(itel) ((\w+))/i],
            [
              [Zi, uu], Si, [Di, Ru, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Si, [Zi, "Acer"],
              [Di, di]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Si, [Zi, "Meizu"],
              [Di, Yi]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Si, [Zi, "Ulefone"],
              [Di, Yi]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Si, [Zi, "Energizer"],
              [Di, Yi]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Si, [Zi, "Cat"],
              [Di, Yi]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Si, [Zi, "Smartfren"],
              [Di, Yi]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Si, [Zi, "Nothing"],
              [Di, Yi]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Si, [Zi, "Archos"],
              [Di, di]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Si, [Zi, "Archos"],
              [Di, Yi]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Zi, Si, [Di, di]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Zi, Si, [Di, Yi]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Zi, Si, [Di, di]],
            [/(surface duo)/i],
            [Si, [Zi, Ni],
              [Di, di]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Si, [Zi, "Fairphone"],
              [Di, Yi]
            ],
            [/(u304aa)/i],
            [Si, [Zi, "AT&T"],
              [Di, Yi]
            ],
            [/\bsie-(\w*)/i],
            [Si, [Zi, "Siemens"],
              [Di, Yi]
            ],
            [/\b(rct\w+) b/i],
            [Si, [Zi, "RCA"],
              [Di, di]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Si, [Zi, "Dell"],
              [Di, di]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Si, [Zi, "Verizon"],
              [Di, di]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Si, [Zi, "Barnes & Noble"],
              [Di, di]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Si, [Zi, "NuVision"],
              [Di, di]
            ],
            [/\b(k88) b/i],
            [Si, [Zi, "ZTE"],
              [Di, di]
            ],
            [/\b(nx\d{3}j) b/i],
            [Si, [Zi, "ZTE"],
              [Di, Yi]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Si, [Zi, "Swiss"],
              [Di, Yi]
            ],
            [/\b(zur\d{3}) b/i],
            [Si, [Zi, "Swiss"],
              [Di, di]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Si, [Zi, "Zeki"],
              [Di, di]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Zi, "Dragon Touch"], Si, [Di, di]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Si, [Zi, "Insignia"],
              [Di, di]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Si, [Zi, "NextBook"],
              [Di, di]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Zi, "Voice"], Si, [Di, Yi]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Zi, "LvTel"], Si, [Di, Yi]
            ],
            [/\b(ph-1) /i],
            [Si, [Zi, "Essential"],
              [Di, Yi]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Si, [Zi, "Envizen"],
              [Di, di]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Si, [Zi, "MachSpeed"],
              [Di, di]
            ],
            [/\btu_(1491) b/i],
            [Si, [Zi, "Rotor"],
              [Di, di]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Si, [Zi, Ki],
              [Di, di]
            ],
            [/(sprint) (\w+)/i],
            [Zi, Si, [Di, Yi]],
            [/(kin\.[onetw]{3})/i],
            [
              [Si, /\./g, " "],
              [Zi, Ni],
              [Di, Yi]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Si, [Zi, bi],
              [Di, di]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Si, [Zi, bi],
              [Di, Yi]
            ],
            [/smart-tv.+(samsung)/i],
            [Zi, [Di, si]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Si, /^/, "SmartTV"],
              [Zi, xi],
              [Di, si]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Zi, fi],
              [Di, si]
            ],
            [/(apple) ?tv/i],
            [Zi, [Si, qi + " TV"],
              [Di, si]
            ],
            [/crkey/i],
            [
              [Si, ji + "cast"],
              [Zi, Vi],
              [Di, si]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Si, [Zi, Ti],
              [Di, si]
            ],
            [/(shield \w+ tv)/i],
            [Si, [Zi, Ki],
              [Di, si]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Si, [Zi, ai],
              [Di, si]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Si, [Zi, Ai],
              [Di, si]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Si, [Zi, Mi],
              [Di, si]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Zi, Si, [Di, si]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Zi, Uu],
              [Si, Uu],
              [Di, si]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Si, [Di, si]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Di, si]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Zi, Si, [Di, zi]],
            [/droid.+; (shield)( bui|\))/i],
            [Si, [Zi, Ki],
              [Di, zi]
            ],
            [/(playstation \w+)/i],
            [Si, [Zi, Ai],
              [Di, zi]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Si, [Zi, Ni],
              [Di, zi]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Si, [Zi, xi],
              [Di, Oi]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Zi, Si, [Di, Oi]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Si, [Zi, Fi],
              [Di, Oi]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Si, [Zi, qi],
              [Di, Oi]
            ],
            [/(opwwe\d{3})/i],
            [Si, [Zi, ci],
              [Di, Oi]
            ],
            [/(moto 360)/i],
            [Si, [Zi, yi],
              [Di, Oi]
            ],
            [/(smartwatch 3)/i],
            [Si, [Zi, Ai],
              [Di, Oi]
            ],
            [/(g watch r)/i],
            [Si, [Zi, fi],
              [Di, Oi]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Si, [Zi, bi],
              [Di, Oi]
            ],
            [/droid.+; (glass) \d/i],
            [Si, [Zi, Vi],
              [Di, Oi]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Zi, Si, [Di, Oi]],
            [/; (quest( \d| pro)?)/i],
            [Si, [Zi, Ji],
              [Di, Oi]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Zi, [Di, ti]],
            [/(aeobc)\b/i],
            [Si, [Zi, Ti],
              [Di, ti]
            ],
            [/(homepod).+mac os/i],
            [Si, [Zi, qi],
              [Di, ti]
            ],
            [/windows iot/i],
            [
              [Di, ti]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Si, [Di, Yi]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Si, [Di, di]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Di, di]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Di, Yi]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Si, [Zi, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Xi, [Pi, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Pi, Xi],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Xi, [Pi, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Pi, Xi],
            [/ladybird\//i],
            [
              [Pi, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Xi, Pi]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Pi, Xi],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Pi, [Xi, Ru, Wu]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Xi, Ru, Wu],
              [Pi, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Xi, /_/g, "."],
              [Pi, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Pi, Bi],
              [Xi, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Xi, Pi],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Pi, /(.+)/, "$1 Touch"], Xi
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Pi, Xi],
            [/\(bb(10);/i],
            [Xi, [Pi, ri]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Xi, [Pi, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Xi, [Pi, ni + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Xi, [Pi, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Xi, [Pi, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Xi, [Pi, ji + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Pi, wi], Xi
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Pi, Xi],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Pi, "Solaris"], Xi
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Pi, Xi]
          ]
        },
        lu = function(ii, ui) {
          if (typeof ii === Gi && (ui = ii, ii = Wi), !(this instanceof lu)) return new lu(ii, ui).getResult();
          var Ui = typeof Ri !== li && Ri.navigator ? Ri.navigator : Wi,
            ei = ii || (Ui && Ui.userAgent ? Ui.userAgent : ""),
            zi = Ui && Ui.userAgentData ? Ui.userAgentData : Wi,
            si = ui ? function(ii, ui) {
              var Ui = {};
              for (var ei in ii) ui[ei] && ui[ei].length % 2 === 0 ? Ui[ei] = ui[ei].concat(ii[ei]) : Ui[ei] = ii[ei];
              return Ui
            }(mu, ui) : mu,
            Oi = Ui && Ui.userAgent == ei;
          return this.getBrowser = function() {
            var ii, ui = {};
            return ui[Pi] = Wi, ui[Xi] = Wi, eu.call(ui, ei, si.browser), ui[vi] = typeof(ii = ui[Xi]) === Ii ? ii.replace(/[^\d\.]/g, "").split(".")[0] : Wi, Oi && Ui && Ui.brave && typeof Ui.brave.isBrave == mi && (ui[Pi] = "Brave"), ui
          }, this.getCPU = function() {
            var ii = {};
            return ii[Qi] = Wi, eu.call(ii, ei, si.cpu), ii
          }, this.getDevice = function() {
            var ii = {};
            return ii[Zi] = Wi, ii[Si] = Wi, ii[Di] = Wi, eu.call(ii, ei, si.device), Oi && !ii[Di] && zi && zi.mobile && (ii[Di] = Yi), Oi && "Macintosh" == ii[Si] && Ui && typeof Ui.standalone !== li && Ui.maxTouchPoints && Ui.maxTouchPoints > 2 && (ii[Si] = "iPad", ii[Di] = di), ii
          }, this.FX = function() {
            var ii = {};
            return ii[Pi] = Wi, ii[Xi] = Wi, eu.call(ii, ei, si.engine), ii
          }, this.getOS = function() {
            var ii = {};
            return ii[Pi] = Wi, ii[Xi] = Wi, eu.call(ii, ei, si.os), Oi && !ii[Pi] && zi && zi.platform && "Unknown" != zi.platform && (ii[Pi] = zi.platform.replace(/chrome os/i, wi).replace(/macos/i, Bi)), ii
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.FX(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return ei
          }, this.setUA = function(ii) {
            return ei = typeof ii === Ii && ii.length > 500 ? Uu(ii, 500) : ii, this
          }, this.setUA(ei), this
        };
      lu.VERSION = "1.0.41", lu.BROWSER = Ci([Pi, Xi, vi]), lu.CPU = Ci([Qi]), lu.DEVICE = Ci([Si, Zi, Di, zi, Yi, si, di, Oi, ti]), lu.ENGINE = lu.OS = Ci([Pi, Xi]), typeof ui !== li ? (ii.exports && (ui = ii.exports = lu), ui.UAParser = lu) : Ui.amdO ? (ei = function() {
        return lu
      }.call(ui, Ui, ui, ii)) === Wi || (ii.exports = ei) : typeof Ri !== li && (Ri.UAParser = lu);
      var Gu = typeof Ri !== li && (Ri.jQuery || Ri.Zepto);
      if (Gu && !Gu.ua) {
        var Iu = new lu;
        Gu.ua = Iu.getResult(), Gu.ua.get = function() {
          return Iu.getUA()
        }, Gu.ua.set = function(ii) {
          Iu.setUA(ii);
          var ui = Iu.getResult();
          for (var Ui in ui) Gu.ua[Ui] = ui[Ui]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);