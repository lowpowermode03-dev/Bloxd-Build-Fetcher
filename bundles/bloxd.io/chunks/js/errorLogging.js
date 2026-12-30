export const id = 41;
export const ids = [41];
export const modules = {
  11172: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BaseExtension: () => HU,
      BaseInstrumentation: () => UU,
      BaseTransport: () => mA,
      CSPInstrumentation: () => Xx,
      ConsoleInstrumentation: () => nU,
      ConsoleTransport: () => AA,
      EVENT_CLICK: () => pH,
      EVENT_NAVIGATION: () => MH,
      EVENT_ROUTE_CHANGE: () => XH,
      EVENT_SESSION_EXTEND: () => cH,
      EVENT_SESSION_RESUME: () => qH,
      EVENT_SESSION_START: () => QH,
      EVENT_VIEW_CHANGED: () => KH,
      ErrorsInstrumentation: () => zU,
      FetchTransport: () => QA,
      InternalLoggerLevel: () => VH,
      LogLevel: () => pU,
      MAX_SESSION_PERSISTENCE_TIME: () => Pm,
      NavigationInstrumentation: () => yx,
      Observable: () => sU,
      PerformanceInstrumentation: () => fd,
      PersistentSessionsManager: () => TH,
      SESSION_EXPIRATION_TIME: () => Am,
      SESSION_INACTIVITY_TIME: () => Dm,
      STORAGE_KEY: () => xm,
      SessionInstrumentation: () => xU,
      TransportItemType: () => HA,
      UserActionInstrumentation: () => vx,
      UserActionState: () => Ix,
      VERSION: () => dU,
      ViewInstrumentation: () => uU,
      VolatileSessionsManager: () => eH,
      WebVitalsInstrumentation: () => zd,
      allLogLevels: () => KU,
      browserMeta: () => Gx,
      buildStackFrame: () => AU,
      captureMetas: () => eA,
      createInternalLogger: () => tA,
      createPromiseBuffer: () => RA,
      createSession: () => Yx,
      deepEqual: () => sH,
      defaultEventDomain: () => dm,
      defaultExceptionType: () => vU,
      defaultGlobalObjectKey: () => jA,
      defaultInternalLoggerLevel: () => OH,
      defaultLogLevel: () => MU,
      faro: () => Rm,
      genShortID: () => NH,
      getCurrentTimestamp: () => RH,
      getDataFromSafariExtensions: () => aU,
      getIgnoreUrls: () => fm,
      getInternalFaroFromGlobalObject: () => bm,
      getStackFramesFromError: () => RU,
      getTransportBody: () => xA,
      getUrlFromResource: () => wm,
      getWebInstrumentations: () => Ex,
      globalObject: () => Fm,
      initializeFaro: () => mD,
      internalGlobalObjectKey: () => hm,
      isArray: () => Zm,
      isBoolean: () => cm,
      isDomError: () => Sm,
      isDomException: () => rm,
      isElement: () => ym,
      isElementDefined: () => gm,
      isEmpty: () => Om,
      isError: () => Tm,
      isErrorDefined: () => um,
      isErrorEvent: () => em,
      isEvent: () => Jm,
      isEventDefined: () => zm,
      isFunction: () => jm,
      isInstanceOf: () => sm,
      isInt: () => qm,
      isInternalFaroOnGlobalObject: () => km,
      isMap: () => Vm,
      isMapDefined: () => Em,
      isNull: () => Mm,
      isNumber: () => Qm,
      isObject: () => tm,
      isPrimitive: () => om,
      isRegExp: () => Cm,
      isString: () => Km,
      isSymbol: () => Xm,
      isSyntheticEvent: () => Wm,
      isThenable: () => nm,
      isToString: () => Nm,
      isTypeof: () => Im,
      isUndefined: () => pm,
      makeCoreConfig: () => nA,
      noop: () => EH,
      osMeta: () => wx,
      parseStacktrace: () => lU,
      sdkMeta: () => ix,
      setInternalFaroOnGlobalObject: () => am,
      transportItemTypeToBodyKey: () => UA,
      unknownString: () => JU,
      userActionDataAttribute: () => Gd,
      userActionTimeoutDataAttribute: () => wd
    });
    const dm = "browser",
      xm = "com.grafana.faro.session",
      Am = 144e5,
      Dm = 9e5,
      Bm = 1e3,
      Pm = Dm,
      Lm = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Pm
      };
    const Fm = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Um.g ? Um.g : "undefined" !== typeof self ? self : void 0;
    const hm = "_faroInternal";

    function bm() {
      return Fm[hm]
    }

    function am(mm) {
      mm.config.isolate ? mm.internalLogger.debug("Skipping registering internal Faro instance on global object") : (mm.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Fm, hm, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: mm
      }))
    }

    function km() {
      return hm in Fm
    }
    let Rm = {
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

    function lm(mm, Hm, Um, dm, xm, Am, Dm) {
      return Hm.debug("Initializing Faro"), Rm = {
          api: Am,
          config: Um,
          instrumentations: Dm,
          internalLogger: Hm,
          metas: dm,
          pause: xm.pause,
          transports: xm,
          unpatchedConsole: mm,
          unpause: xm.unpause
        }, am(Rm),
        function(mm) {
          if (mm.config.preventGlobalExposure) mm.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (mm.internalLogger.debug(`Registering public faro reference in the global scope using "${mm.config.globalObjectKey}" key`), mm.config.globalObjectKey in Fm) return void mm.internalLogger.warn(`Skipping global registration due to key "${mm.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Fm, mm.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: mm
            })
          }
        }(Rm), Rm
    }

    function Im(mm, Hm) {
      return typeof mm === Hm
    }

    function Nm(mm, Hm) {
      return Object.prototype.toString.call(mm) === `[object ${Hm}]`
    }

    function sm(mm, Hm) {
      try {
        return mm instanceof Hm
      } catch (Um) {
        return !1
      }
    }
    const pm = mm => Im(mm, "undefined"),
      Mm = mm => Im(mm, "null"),
      Km = mm => Im(mm, "string"),
      Qm = mm => Im(mm, "number") && !isNaN(mm) || Im(mm, "bigint"),
      qm = mm => Qm(mm) && Number.isInteger(mm),
      cm = mm => Im(mm, "boolean"),
      Xm = mm => Im(mm, "symbol"),
      tm = mm => !Mm(mm) && Im(mm, "object"),
      jm = mm => Im(mm, "function"),
      Zm = mm => Nm(mm, "Array"),
      Cm = mm => Nm(mm, "RegExp"),
      nm = mm => jm(null === mm || void 0 === mm ? void 0 : mm.then),
      om = mm => !tm(mm) && !jm(mm),
      zm = "undefined" !== typeof Event,
      Jm = mm => zm && sm(mm, Event),
      um = "undefined" !== typeof Error,
      Tm = mm => um && sm(mm, Error),
      em = mm => Nm(mm, "ErrorEvent"),
      Sm = mm => Nm(mm, "DOMError"),
      rm = mm => Nm(mm, "DOMException"),
      gm = "undefined" !== typeof Element,
      ym = mm => gm && sm(mm, Element),
      Em = "undefined" !== typeof Map,
      Vm = mm => Em && sm(mm, Map),
      Wm = mm => tm(mm) && "nativeEvent" in mm && "preventDefault" in mm && "stopPropagation" in mm;

    function Om(mm) {
      return null == mm || (Zm(mm) || Km(mm) ? 0 === mm.length : !!tm(mm) && 0 === Object.keys(mm).length)
    }

    function fm() {
      return Rm.transports.transports.flatMap((mm => mm.getIgnoreUrls()))
    }

    function Gm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return fm().some((Hm => mm && null != mm.match(Hm)))
    }

    function wm(mm) {
      return Km(mm) ? mm : mm instanceof URL ? mm.href : !Om(mm) && jm(null === mm || void 0 === mm ? void 0 : mm.toString) ? mm.toString() : void 0
    }
    const Ym = "sessionStorage",
      im = "localStorage";

    function mH(mm) {
      try {
        let Hm;
        Hm = window[mm];
        const Um = "__faro_storage_test__";
        return Hm.setItem(Um, Um), Hm.removeItem(Um), !0
      } catch (Um) {
        var Hm;
        return null === (Hm = Rm.internalLogger) || void 0 === Hm || Hm.info(`Web storage of type ${mm} is not available. Reason: ${Um}`), !1
      }
    }

    function HH(mm, Hm) {
      return DH(Hm) ? window[Hm].getItem(mm) : null
    }

    function UH(mm, Hm, Um) {
      if (DH(Um)) try {
        window[Um].setItem(mm, Hm)
      } catch (dm) {}
    }

    function dH(mm, Hm) {
      DH(Hm) && window[Hm].removeItem(mm)
    }
    const xH = mH(im),
      AH = mH(Ym);

    function DH(mm) {
      return mm === im ? xH : mm === Ym && AH
    }

    function BH(mm) {
      return BH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, BH(mm)
    }

    function PH(mm) {
      var Hm = function(mm, Hm) {
        if ("object" != BH(mm) || !mm) return mm;
        var Um = mm[Symbol.toPrimitive];
        if (void 0 !== Um) {
          var dm = Um.call(mm, Hm || "default");
          if ("object" != BH(dm)) return dm;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Hm ? String : Number)(mm)
      }(mm, "string");
      return "symbol" == BH(Hm) ? Hm : Hm + ""
    }

    function LH(mm, Hm, Um) {
      return (Hm = PH(Hm)) in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }

    function FH(mm, Hm) {
      var Um = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var dm = Object.getOwnPropertySymbols(mm);
        Hm && (dm = dm.filter((function(Hm) {
          return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
        }))), Um.push.apply(Um, dm)
      }
      return Um
    }

    function hH(mm) {
      for (var Hm = 1; Hm < arguments.length; Hm++) {
        var Um = null != arguments[Hm] ? arguments[Hm] : {};
        Hm % 2 ? FH(Object(Um), !0).forEach((function(Hm) {
          LH(mm, Hm, Um[Hm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : FH(Object(Um)).forEach((function(Hm) {
          Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
        }))
      }
      return mm
    }

    function bH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rm;
      var Hm, Um, dm;
      const xm = mm.config.sessionTracking,
        Am = null !== (Hm = null !== (Um = null === xm || void 0 === xm || null === (dm = xm.sampler) || void 0 === dm ? void 0 : dm.call(xm, {
          metas: mm.metas.value
        })) && void 0 !== Um ? Um : null === xm || void 0 === xm ? void 0 : xm.samplingRate) && void 0 !== Hm ? Hm : 1,
        Dm = "number" === typeof Am ? function(mm) {
          return Math.min(1, Math.max(0, mm))
        }(Am) : 0;
      if (!(Dm > 0)) return !1;
      if (1 === Dm) return !0;
      try {
        const mm = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === mm || void 0 === mm ? void 0 : mm.getRandomValues)) {
          const Hm = new Uint32Array(1);
          return mm.getRandomValues(Hm), Hm[0] / Math.pow(2, 32) < Dm
        }
      } catch (Bm) {}
      return Math.random() < Dm
    }

    function aH() {
      return Date.now()
    }

    function kH() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function RH() {
      return (new Date).toISOString()
    }

    function lH(mm) {
      return new Date(mm).toISOString()
    }
    const IH = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function NH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Hm = new Uint32Array(mm),
        Um = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Um || void 0 === Um ? void 0 : Um.getRandomValues) Um.getRandomValues(Hm);
      else
        for (let xm = 0; xm < mm; xm++) Hm[xm] = Math.floor(4294967296 * Math.random());
      let dm = "";
      for (let xm = 0; xm < mm; xm++) dm += IH[Hm[xm] % 59];
      return dm
    }

    function sH(mm, Hm) {
      if (mm === Hm) return !0;
      if (Im(mm, "number") && isNaN(mm)) return Im(Hm, "number") && isNaN(Hm);
      const Um = Zm(mm),
        dm = Zm(Hm);
      if (Um !== dm) return !1;
      if (Um && dm) {
        const Um = mm.length;
        if (Um !== Hm.length) return !1;
        for (let dm = Um; 0 !== dm--;)
          if (!sH(mm[dm], Hm[dm])) return !1;
        return !0
      }
      const xm = tm(mm),
        Am = tm(Hm);
      if (xm !== Am) return !1;
      if (mm && Hm && xm && Am) {
        const Um = Object.keys(mm),
          dm = Object.keys(Hm);
        if (Um.length !== dm.length) return !1;
        for (let mm of Um)
          if (!dm.includes(mm)) return !1;
        for (let xm of Um)
          if (!sH(mm[xm], Hm[xm])) return !1;
        return !0
      }
      return !1
    }
    const pH = "click",
      MH = "navigation",
      KH = "view_changed",
      QH = "session_start",
      qH = "session_resume",
      cH = "session_extend",
      vH = "service_name_override",
      XH = "route_change";

    function tH() {
      let {
        sessionId: mm,
        started: Hm,
        lastActivity: Um,
        isSampled: dm = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rm;
      var Am;
      const Dm = aH(),
        Bm = null === (Am = xm.config) || void 0 === Am || null === (Am = Am.sessionTracking) || void 0 === Am ? void 0 : Am.generateSessionId;
      return null == mm && (mm = "function" === typeof Bm ? Bm() : NH()), {
        sessionId: mm,
        lastActivity: null !== Um && void 0 !== Um ? Um : Dm,
        started: null !== Hm && void 0 !== Hm ? Hm : Dm,
        isSampled: dm
      }
    }

    function jH(mm) {
      if (null == mm) return !1;
      const Hm = aH();
      return Hm - mm.started < 144e5 && Hm - mm.lastActivity < Dm
    }

    function ZH(mm) {
      let {
        fetchUserSession: Hm,
        storeUserSession: Um,
        adoptSession: dm,
        updateInterval: xm = 0
      } = mm, Bm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rm, Pm = 0;
      return function() {
        let {
          forceSessionExtend: mm = !1,
          refreshActivity: Lm = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Fm, hm;
        if (!Hm || !Um) return;
        const bm = aH();
        if (!mm && bm < Pm && Pm - bm <= xm) return;
        const am = Bm.config.sessionTracking,
          km = null === am || void 0 === am ? void 0 : am.persistent;
        if (km && !xH || !km && !AH) return;
        const Rm = Hm();
        if (Pm = Math.min(bm + xm, (null !== (Fm = null === Rm || void 0 === Rm ? void 0 : Rm.started) && void 0 !== Fm ? Fm : bm) + Am, (null !== (hm = null === Rm || void 0 === Rm ? void 0 : Rm.lastActivity) && void 0 !== hm ? hm : bm) + Dm), !1 === mm && jH(Rm)) {
          var lm;
          Lm && Um(hH(hH({}, Rm), {}, {
            lastActivity: bm
          }));
          const mm = null === (lm = Bm.metas.value.session) || void 0 === lm ? void 0 : lm.id;
          null != dm && null != Rm.sessionMeta && Rm.sessionId !== mm && dm(Rm.sessionMeta)
        } else {
          var Im, Nm, sm;
          let mm = nH(tH({
            isSampled: bH(Bm)
          }, Bm), Rm, Bm);
          Pm = bm + xm, Um(mm), null === (Im = Bm.api) || void 0 === Im || Im.setSession(mm.sessionMeta), null === am || void 0 === am || null === (Nm = am.onSessionChange) || void 0 === Nm || Nm.call(am, null !== (sm = null === Rm || void 0 === Rm ? void 0 : Rm.sessionMeta) && void 0 !== sm ? sm : null, mm.sessionMeta)
        }
      }
    }

    function CH(mm) {
      let Hm, {
          fetchUserSession: Um,
          storeUserSession: dm,
          updateInterval: xm = 0
        } = mm,
        Am = 0;
      return mm => {
        const Dm = aH();
        if (mm === Hm && Dm < Am && Am - Dm <= xm) return;
        Hm = mm, Am = Dm + xm;
        const Bm = Um();
        (null === Bm || void 0 === Bm ? void 0 : Bm.sessionId) === mm && jH(Bm) && dm(hH(hH({}, Bm), {}, {
          lastActivity: Dm
        }))
      }
    }

    function nH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rm;
      var dm, xm, Am, Dm, Bm, Pm;
      const Lm = hH(hH({}, mm), {}, {
          sessionMeta: {
            id: mm.sessionId,
            attributes: zH(hH(hH(hH({}, null === (dm = Um.config.sessionTracking) || void 0 === dm || null === (dm = dm.session) || void 0 === dm ? void 0 : dm.attributes), null !== (xm = null === (Am = Um.metas.value.session) || void 0 === Am ? void 0 : Am.attributes) && void 0 !== xm ? xm : {}), {}, {
              isSampled: mm.isSampled.toString()
            }))
          }
        }),
        Fm = null !== (Dm = null === (Bm = Um.metas.value.session) || void 0 === Bm ? void 0 : Bm.overrides) && void 0 !== Dm ? Dm : null === Hm || void 0 === Hm || null === (Pm = Hm.sessionMeta) || void 0 === Pm ? void 0 : Pm.overrides;
      Om(Fm) || (Lm.sessionMeta.overrides = Fm);
      const hm = null === Hm || void 0 === Hm ? void 0 : Hm.sessionId;
      return null != hm && (Lm.sessionMeta.attributes.previousSession = hm), Lm
    }

    function oH(mm) {
      let {
        fetchUserSession: Hm,
        storeUserSession: Um
      } = mm, dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rm, xm = !1;
      return function(mm) {
        if (xm) return;
        const Am = mm.session,
          Dm = Hm();
        let Bm = null === Am || void 0 === Am ? void 0 : Am.id;
        const Pm = null === Am || void 0 === Am ? void 0 : Am.attributes,
          Lm = null === Am || void 0 === Am ? void 0 : Am.overrides,
          Fm = null === Dm || void 0 === Dm ? void 0 : Dm.sessionMeta,
          hm = null === Fm || void 0 === Fm ? void 0 : Fm.overrides,
          bm = !!Lm && !sH(Lm, hm),
          am = !!Pm && !sH(Pm, null === Fm || void 0 === Fm ? void 0 : Fm.attributes);
        if (Am && Bm !== (null === Dm || void 0 === Dm ? void 0 : Dm.sessionId) || am || bm) {
          var km, Rm;
          const mm = null != Dm && Bm === Dm.sessionId,
            Hm = nH(mm ? Dm : tH({
              sessionId: Bm,
              isSampled: bH(dm)
            }, dm), Dm, dm),
            Am = null === Dm || void 0 === Dm || null === (km = Dm.sessionMeta) || void 0 === km || null === (km = km.attributes) || void 0 === km ? void 0 : km.previousSession;
          mm && null != Am && Am !== Hm.sessionId && (Hm.sessionMeta.attributes.previousSession = Am), (null === (Rm = Hm.sessionMeta.attributes) || void 0 === Rm ? void 0 : Rm.previousSession) === Hm.sessionId && delete Hm.sessionMeta.attributes.previousSession, Um(Hm),
            function(mm, Hm) {
              let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var xm, Am, Dm;
              if (!Hm) return;
              const Bm = Um.serviceName,
                Pm = null !== (xm = null !== (Am = dm.serviceName) && void 0 !== Am ? Am : null === (Dm = mm.metas.value.app) || void 0 === Dm ? void 0 : Dm.name) && void 0 !== xm ? xm : "";
              Bm && Bm !== Pm && mm.api.pushEvent(vH, {
                serviceName: Bm,
                previousServiceName: Pm
              })
            }(dm, bm, Lm, hm), xm = !0;
          try {
            dm.api.setSession(Hm.sessionMeta)
          } finally {
            xm = !1
          }
        }
      }
    }

    function zH(mm) {
      const Hm = {};
      for (const Um of Object.keys(mm)) {
        const dm = mm[Um];
        void 0 !== dm && (Hm[Um] = dm)
      }
      return Hm
    }

    function JH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== mm && void 0 !== mm ? mm : {}, function() {
        const mm = new WeakSet;
        return function(Hm, Um) {
          if (tm(Um) && null !== Um) {
            if (mm.has(Um)) return null;
            mm.add(Um)
          }
          return Um
        }
      }())
    }

    function uH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Hm = {};
      for (const [Um, dm] of Object.entries(mm)) Hm[Um] = tm(dm) && null !== dm ? JH(dm) : String(dm);
      return Hm
    }
    var TH = class mm {
      constructor() {
        var Hm = this;
        let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rm;
        this.context = Um, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = mm => {
          this.adopting = !0;
          try {
            var Hm;
            null === (Hm = this.context.api) || void 0 === Hm || Hm.setSession(mm)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: mm = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Hm.updateUserSession({
            refreshActivity: mm
          })
        }, this.recordActivity = CH({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          updateInterval: Bm
        }), this.updateUserSession = ZH({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Bm
        }, Um), this.init()
      }
      static removeUserSession() {
        dH(xm, mm.storageTypeLocal)
      }
      static storeUserSession(Hm) {
        UH(xm, JH(Hm), mm.storageTypeLocal)
      }
      static fetchUserSession() {
        const Hm = HH(xm, mm.storageTypeLocal);
        return Hm ? JSON.parse(Hm) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var mm;
            this.updateSession({
              refreshActivity: !1
            });
            const Hm = null === (mm = this.context.api) || void 0 === mm || null === (mm = mm.getSession()) || void 0 === mm ? void 0 : mm.id;
            Hm && this.recordActivity(Hm)
          }
        })), this.context.metas.addListener(oH({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession
        }, this.context))
      }
    };
    TH.storageTypeLocal = im;
    var eH = class mm {
      constructor() {
        var Hm = this;
        let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rm;
        this.context = Um, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: mm = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Hm.updateUserSession({
            refreshActivity: mm
          })
        }, this.recordActivity = CH({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          updateInterval: Bm
        }), this.updateUserSession = ZH({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession,
          updateInterval: Bm
        }, Um), this.init()
      }
      static removeUserSession() {
        dH(xm, mm.storageTypeSession)
      }
      static storeUserSession(Hm) {
        UH(xm, JH(Hm), mm.storageTypeSession)
      }
      static fetchUserSession() {
        const Hm = HH(xm, mm.storageTypeSession);
        return Hm ? JSON.parse(Hm) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var mm;
            this.updateSession({
              refreshActivity: !1
            });
            const Hm = null === (mm = this.context.api) || void 0 === mm || null === (mm = mm.getSession()) || void 0 === mm ? void 0 : mm.id;
            Hm && this.recordActivity(Hm)
          }
        })), this.context.metas.addListener(oH({
          fetchUserSession: mm.fetchUserSession,
          storeUserSession: mm.storeUserSession
        }, this.context))
      }
    };
    eH.storageTypeSession = Ym;
    const SH = new WeakMap;

    function rH(mm) {
      let Hm = SH.get(mm);
      if (!Hm) {
        let Um = [],
          dm = [];
        Hm = {
          addSessionUpdateListener: mm => {
            Um.push(mm)
          },
          removeSessionUpdateListener: mm => {
            Um = Um.filter((Hm => Hm !== mm))
          },
          notifySessionUpdate: mm => {
            Um.forEach((Hm => Hm(mm)))
          },
          shouldCapture: () => dm.every((mm => mm())),
          addCaptureFilter: mm => {
            dm.push(mm)
          },
          removeCaptureFilter: mm => {
            dm = dm.filter((Hm => Hm !== mm))
          }
        }, SH.set(mm, Hm)
      }
      return Hm
    }
    var gH = class {
      constructor(mm, Hm, Um) {
        this.metas = mm, this.transports = Hm, this.onActivate = Um, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = mm => {
          var Hm, Um, dm;
          const xm = this.pending;
          var Am, Dm;
          if ("overrides" === mm.type) return void(this.pending = {
            reset: null !== (Am = null === xm || void 0 === xm ? void 0 : xm.reset) && void 0 !== Am && Am,
            inheritOverrides: null === (Dm = null === xm || void 0 === xm ? void 0 : xm.inheritOverrides) || void 0 === Dm || Dm,
            session: hH(hH({}, null === xm || void 0 === xm ? void 0 : xm.session), {}, {
              overrides: hH(hH({}, null === xm || void 0 === xm ? void 0 : xm.session.overrides), mm.overrides)
            })
          });
          const Bm = mm.session,
            Pm = Om(Bm) || null != Bm && "id" in Bm && !Bm.id,
            Lm = null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.overrides) && void 0 !== Hm ? Hm : null === xm || void 0 === xm ? void 0 : xm.session.overrides;
          this.pending = {
            reset: Pm || !(null === Bm || void 0 === Bm ? void 0 : Bm.id) && null !== (Um = null === xm || void 0 === xm ? void 0 : xm.reset) && void 0 !== Um && Um,
            inheritOverrides: !(!mm.overrides && void 0 !== (null === Bm || void 0 === Bm ? void 0 : Bm.overrides)) && (null === (dm = null === xm || void 0 === xm ? void 0 : xm.inheritOverrides) || void 0 === dm || dm),
            session: {
              id: null === Bm || void 0 === Bm ? void 0 : Bm.id,
              attributes: (null === Bm || void 0 === Bm ? void 0 : Bm.attributes) && hH({}, Bm.attributes),
              overrides: mm.overrides ? hH(hH({}, null === xm || void 0 === xm ? void 0 : xm.session.overrides), mm.overrides) : Lm && hH({}, Lm)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var mm, Hm;
        this.waiting = !0, rH(this.metas).addSessionUpdateListener(this.recordUpdate), rH(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (mm = (Hm = this.metas).addCaptureListener) || void 0 === mm || mm.call(Hm, this.activate), this.activate()
      }
      destroy() {
        var mm, Hm;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), rH(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (mm = (Hm = this.metas).removeCaptureListener) || void 0 === mm || mm.call(Hm, this.activate), rH(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function yH(mm) {
      return (null === mm || void 0 === mm ? void 0 : mm.persistent) ? TH : eH
    }

    function EH() {}
    let VH = function(mm) {
      return mm[mm.OFF = 0] = "OFF", mm[mm.ERROR = 1] = "ERROR", mm[mm.WARN = 2] = "WARN", mm[mm.INFO = 3] = "INFO", mm[mm.VERBOSE = 4] = "VERBOSE", mm
    }({});
    const WH = {
        debug: EH,
        error: EH,
        info: EH,
        prefix: "Faro",
        warn: EH
      },
      OH = 1;

    function fH(mm) {
      return fH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
        return typeof mm
      } : function(mm) {
        return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
      }, fH(mm)
    }

    function GH(mm) {
      var Hm = function(mm, Hm) {
        if ("object" != fH(mm) || !mm) return mm;
        var Um = mm[Symbol.toPrimitive];
        if (void 0 !== Um) {
          var dm = Um.call(mm, Hm || "default");
          if ("object" != fH(dm)) return dm;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Hm ? String : Number)(mm)
      }(mm, "string");
      return "symbol" == fH(Hm) ? Hm : Hm + ""
    }

    function wH(mm, Hm, Um) {
      return (Hm = GH(Hm)) in mm ? Object.defineProperty(mm, Hm, {
        value: Um,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : mm[Hm] = Um, mm
    }

    function YH(mm, Hm) {
      var Um = Object.keys(mm);
      if (Object.getOwnPropertySymbols) {
        var dm = Object.getOwnPropertySymbols(mm);
        Hm && (dm = dm.filter((function(Hm) {
          return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
        }))), Um.push.apply(Um, dm)
      }
      return Um
    }

    function iH(mm) {
      for (var Hm = 1; Hm < arguments.length; Hm++) {
        var Um = null != arguments[Hm] ? arguments[Hm] : {};
        Hm % 2 ? YH(Object(Um), !0).forEach((function(Hm) {
          wH(mm, Hm, Um[Hm])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : YH(Object(Um)).forEach((function(Hm) {
          Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
        }))
      }
      return mm
    }
    const mU = iH({}, console);
    var HU = class {
        constructor() {
          this.unpatchedConsole = mU, this.internalLogger = WH, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          this.internalLogger.debug(`${this.name}\n`, ...Hm)
        }
        logInfo() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          this.internalLogger.info(`${this.name}\n`, ...Hm)
        }
        logWarn() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          this.internalLogger.warn(`${this.name}\n`, ...Hm)
        }
        logError() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          this.internalLogger.error(`${this.name}\n`, ...Hm)
        }
      },
      UU = class extends HU {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const dU = "2.12.1";
    var xU = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = dU, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(mm) {
        var Hm;
        const Um = mm.session;
        if (Um && Um.id !== (null === (Hm = this.notifiedSession) || void 0 === Hm ? void 0 : Hm.id)) {
          var dm;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Um);
          if (this.notifiedSession && this.notifiedSession.id === (null === (dm = Um.attributes) || void 0 === dm ? void 0 : dm.previousSession)) return this.api.pushEvent(cH, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Um);
          this.notifiedSession = Um, this.api.pushEvent(QH, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(mm, Hm, Um) {
        const dm = null === Um || void 0 === Um ? void 0 : Um.session;
        let xm, Am, Dm = mm.fetchUserSession();
        if (Hm.persistent && Hm.maxSessionPersistenceTime && Dm) {
          const mm = aH();
          Dm.lastActivity < mm - Hm.maxSessionPersistenceTime && (TH.removeUserSession(), Dm = null)
        }
        const Bm = jH(Dm);
        if ((null === Um || void 0 === Um ? void 0 : Um.reset) || !Bm || (null === dm || void 0 === dm ? void 0 : dm.id) && dm.id !== (null === Dm || void 0 === Dm ? void 0 : Dm.sessionId)) {
          var Pm, Lm, Fm, hm, bm, am;
          Am = tH({
            sessionId: (null === Um || void 0 === Um ? void 0 : Um.reset) ? void 0 : null !== (Pm = null === dm || void 0 === dm ? void 0 : dm.id) && void 0 !== Pm ? Pm : null === (Lm = Hm.session) || void 0 === Lm ? void 0 : Lm.id,
            isSampled: bH(this)
          }, this);
          const mm = Am.sessionId,
            km = Um && Bm ? null === Dm || void 0 === Dm || null === (Fm = Dm.sessionMeta) || void 0 === Fm ? void 0 : Fm.overrides : void 0,
            Rm = km ? hH(hH({}, null === (hm = Hm.session) || void 0 === hm ? void 0 : hm.overrides), km) : null === (bm = Hm.session) || void 0 === bm ? void 0 : bm.overrides;
          Am.sessionMeta = hH({
            id: mm,
            attributes: hH({
              isSampled: Am.isSampled.toString()
            }, null === (am = Hm.session) || void 0 === am ? void 0 : am.attributes)
          }, Rm ? {
            overrides: Rm
          } : {}), xm = QH
        } else {
          var km, Rm;
          const mm = null === Dm || void 0 === Dm ? void 0 : Dm.sessionId;
          Am = tH({
            sessionId: mm,
            isSampled: Dm.isSampled || !1,
            started: null === Dm || void 0 === Dm ? void 0 : Dm.started
          }, this);
          const Um = null === Dm || void 0 === Dm ? void 0 : Dm.sessionMeta,
            dm = hH(hH({}, null === (km = Hm.session) || void 0 === km ? void 0 : km.overrides), null === Um || void 0 === Um ? void 0 : Um.overrides);
          Am.sessionMeta = hH(hH({}, Hm.session), {}, {
            id: mm,
            attributes: hH(hH(hH({}, null === (Rm = Hm.session) || void 0 === Rm ? void 0 : Rm.attributes), null === Um || void 0 === Um ? void 0 : Um.attributes), {}, {
              isSampled: Am.isSampled.toString()
            }),
            overrides: dm
          }), xm = qH
        }
        var lm;
        if (dm && (Am.sessionMeta = hH(hH({}, Am.sessionMeta), {}, {
            attributes: hH(hH(hH({}, null === (lm = Am.sessionMeta) || void 0 === lm ? void 0 : lm.attributes), dm.attributes), {}, {
              isSampled: Am.isSampled.toString()
            })
          }), dm.overrides)) {
          const mm = (null === Um || void 0 === Um ? void 0 : Um.inheritOverrides) ? hH(hH({}, Am.sessionMeta.overrides), dm.overrides) : dm.overrides;
          Object.keys(mm).length > 0 ? Am.sessionMeta.overrides = mm : delete Am.sessionMeta.overrides
        }
        return {
          initialSession: Am,
          lifecycleType: xm
        }
      }
      registerBeforeSendHook(mm) {
        var Hm;
        this.beforeSendHook = Hm => {
          var Um, dm;
          const xm = null === (Um = Hm.meta.session) || void 0 === Um ? void 0 : Um.id;
          xm && !this.transports.isPaused() && mm(xm);
          const Am = null === (dm = Hm.meta.session) || void 0 === dm ? void 0 : dm.attributes;
          if (Am && "true" === (null === Am || void 0 === Am ? void 0 : Am.isSampled)) {
            var Dm;
            let mm = JSON.parse(JSON.stringify(Hm));
            const Um = null === (Dm = mm.meta.session) || void 0 === Dm ? void 0 : Dm.attributes;
            var Bm;
            if (null === Um || void 0 === Um || delete Um.isSampled, 0 === Object.keys(null !== Um && void 0 !== Um ? Um : {}).length) null === (Bm = mm.meta.session) || void 0 === Bm || delete Bm.attributes;
            return mm
          }
          return null
        }, null === (Hm = this.transports) || void 0 === Hm || Hm.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var mm;
        this.logDebug("init session instrumentation");
        const Hm = document.prerendering;
        var Um;
        if ((null === (mm = this.config.sessionTracking) || void 0 === mm ? void 0 : mm.enabled) && (Hm || this.prerenderSession)) return null !== (Um = this.prerenderSession) && void 0 !== Um || (this.prerenderSession = new gH(this.metas, this.transports, (mm => {
          this.prerenderSession = void 0, this.initializeSession(mm)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(mm) {
        const Hm = this.config.sessionTracking;
        if (null === Hm || void 0 === Hm ? void 0 : Hm.enabled) {
          var Um, dm;
          const xm = yH(Hm),
            Am = new xm(this);
          this.isAdoptingSession = Am.isAdopting, this.registerBeforeSendHook(Am.recordActivity);
          const {
            initialSession: Dm,
            lifecycleType: Bm
          } = this.createInitialSession(xm, Hm, mm);
          xm.storeUserSession(Dm);
          const Pm = Dm.sessionMeta;
          this.notifiedSession = Pm, this.api.setSession(Pm), this.captureListener = () => {
            this.transports.isPaused() || Am.updateSession({
              refreshActivity: !1
            })
          }, null === (Um = (dm = this.metas).addCaptureListener) || void 0 === Um || Um.call(dm, this.captureListener), Bm === QH && this.api.pushEvent(QH, {}, void 0, {
            skipDedupe: !0
          }), Bm === qH && this.api.pushEvent(qH, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var mm, Hm, Um;
        (null === (mm = this.prerenderSession) || void 0 === mm || mm.destroy(), this.captureListener) && (null === (Hm = (Um = this.metas).removeCaptureListener) || void 0 === Hm || Hm.call(Um, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function AU(mm, Hm, Um, dm) {
      const xm = {
        filename: mm || document.location.href,
        function: Hm || "?"
      };
      return void 0 !== Um && (xm.lineno = Um), void 0 !== dm && (xm.colno = dm), xm
    }
    const DU = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      BU = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      PU = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      LU = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      FU = "safari-extension",
      hU = "safari-web-extension",
      bU = /Minified React error #\d+;/i;

    function aU(mm, Hm) {
      const Um = null === mm || void 0 === mm ? void 0 : mm.includes(FU),
        dm = !Um && (null === mm || void 0 === mm ? void 0 : mm.includes("safari-web-extension"));
      return Um || dm ? [(null === mm || void 0 === mm ? void 0 : mm.includes("@")) ? mm.split("@")[0] : mm, Um ? `${FU}:${Hm}` : `${hU}:${Hm}`] : [mm, Hm]
    }
    const kU = 1024;

    function RU(mm) {
      let Hm = [];
      mm.stacktrace ? Hm = mm.stacktrace.split("\n").filter(((mm, Hm) => Hm % 2 === 0)) : mm.stack && (Hm = mm.stack.split("\n"));
      const Um = Hm.reduce(((Hm, Um, dm) => {
        if (Um.length > kU) return Hm;
        let xm, Am, Dm, Bm, Pm;
        if (xm = DU.exec(Um)) {
          if (Am = xm[1], Dm = xm[2], Bm = xm[3], Pm = xm[4], null === Dm || void 0 === Dm ? void 0 : Dm.startsWith("eval")) {
            const mm = BU.exec(Dm);
            mm && (Dm = mm[1], Bm = mm[2], Pm = mm[3])
          }
          Dm = (null === Dm || void 0 === Dm ? void 0 : Dm.startsWith("address at ")) ? Dm.substring(11) : Dm, [Am, Dm] = aU(Am, Dm)
        } else if (xm = PU.exec(Um)) {
          if (Am = xm[1], Dm = xm[3], Bm = xm[4], Pm = xm[5], Dm && Dm.includes(" > eval")) {
            const mm = LU.exec(Dm);
            mm && (Am = Am || "eval", Dm = mm[1], Bm = mm[2])
          } else 0 === dm && !Pm && Qm(mm.columnNumber) && (Pm = String(mm.columnNumber + 1));
          [Am, Dm] = aU(Am, Dm)
        }
        return (Dm || Am) && Hm.push(AU(Dm, Am, Bm ? Number(Bm) : void 0, Pm ? Number(Pm) : void 0)), Hm
      }), []);
      return bU.test(mm.message) ? Um.slice(1) : Um
    }

    function lU(mm) {
      return {
        frames: RU(mm)
      }
    }
    const IU = "http-request-start",
      NU = "http-request-end";
    var sU = class mm {
      constructor() {
        this.subscribers = []
      }
      subscribe(mm) {
        return this.subscribers.push(mm), {
          unsubscribe: () => this.unsubscribe(mm)
        }
      }
      unsubscribe(mm) {
        this.subscribers = this.subscribers.filter((Hm => Hm !== mm))
      }
      notify(mm) {
        this.subscribers.forEach((Hm => Hm(mm)))
      }
      first() {
        const Hm = new mm,
          Um = mm => {
            Hm.notify(mm), dm.unsubscribe()
          },
          dm = this.subscribe(Um),
          xm = Hm.unsubscribe.bind(Hm);
        return this.withUnsubscribeOverride(Hm, xm, Um)
      }
      takeWhile(Hm) {
        const Um = new mm,
          dm = mm => {
            Hm(mm) ? Um.notify(mm) : Um.unsubscribe(dm)
          };
        this.subscribe(dm);
        const xm = Um.unsubscribe.bind(Um);
        return this.withUnsubscribeOverride(Um, xm, dm)
      }
      filter(Hm) {
        const Um = new mm,
          dm = mm => {
            Hm(mm) && Um.notify(mm)
          };
        this.subscribe(dm);
        const xm = Um.unsubscribe.bind(Um);
        return this.withUnsubscribeOverride(Um, xm, dm)
      }
      merge() {
        const Hm = new mm,
          Um = [];
        for (var dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
        xm.forEach((mm => {
          const dm = mm.subscribe((mm => {
            Hm.notify(mm)
          }));
          Um.push(dm)
        }));
        const Dm = Hm.unsubscribeAll.bind(Hm);
        return Hm.unsubscribe = () => {
          Um.forEach((mm => mm.unsubscribe())), Dm()
        }, Hm
      }
      withUnsubscribeOverride(mm, Hm, Um) {
        return mm.unsubscribe = mm => {
          Hm(mm), this.unsubscribe(Um)
        }, mm
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let pU = function(mm) {
      return mm.TRACE = "trace", mm.DEBUG = "debug", mm.INFO = "info", mm.LOG = "log", mm.WARN = "warn", mm.ERROR = "error", mm
    }({});
    const MU = "log",
      KU = ["trace", "debug", "info", "log", "warn", "error"];
    let QU, qU = !1;
    const cU = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      vU = "Error",
      XU = mm => mm.map((mm => tm(mm) ? JH(mm) : String(mm))).join(" ");

    function tU(mm) {
      let Hm, Um, dm, xm, Am = [];
      if (em(mm) && mm.error) Hm = mm.error.message, Um = mm.error.name, Am = RU(mm.error);
      else if ((dm = Sm(mm)) || rm(mm)) {
        const {
          name: xm,
          message: Am
        } = mm;
        Um = null !== xm && void 0 !== xm ? xm : dm ? "DOMError" : "DOMException", Hm = Am ? `${Um}: ${Am}` : Um
      } else Tm(mm) ? (Um = mm.name, Hm = mm.message, Am = RU(mm)) : (tm(mm) || (xm = Jm(mm))) && (Um = xm ? mm.constructor.name : void 0, Hm = `Non-Error exception captured with keys: ${Object.keys(mm)}`);
      return [Hm, Um, Am]
    }

    function jU(mm) {
      const [Hm, Um, dm, xm, Am] = mm;
      let Dm, Bm, Pm = [];
      const Lm = Km(Hm),
        Fm = AU(Um, "?", dm, xm);
      return Am || !Lm ? ([Dm, Bm, Pm] = tU(null !== Am && void 0 !== Am ? Am : Hm), 0 === Pm.length && (Pm = [Fm])) : Lm && ([Dm, Bm] = function(mm) {
        var Hm, Um;
        const dm = mm.match(cU),
          xm = null !== (Hm = null === dm || void 0 === dm ? void 0 : dm[1]) && void 0 !== Hm ? Hm : vU;
        return [null !== (Um = null === dm || void 0 === dm ? void 0 : dm[2]) && void 0 !== Um ? Um : mm, xm]
      }(Hm), Pm = [Fm]), {
        value: Dm,
        type: Bm,
        stackFrames: Pm
      }
    }

    function ZU(mm, Hm) {
      return Tm(mm[0]) ? jU(mm) : {
        value: Hm(mm)
      }
    }
    const CU = mm => mm.map((mm => {
      try {
        return String(mm)
      } catch (Hm) {
        return ""
      }
    })).join(" ");
    var nU = class mm extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = dU, this.errorSerializer = CU
      }
      initialize() {
        var Hm, Um;
        const dm = this.config.consoleInstrumentation,
          xm = (null === dm || void 0 === dm ? void 0 : dm.serializeErrors) || !!(null === dm || void 0 === dm ? void 0 : dm.errorSerializer);
        this.errorSerializer = xm ? null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.errorSerializer) && void 0 !== Hm ? Hm : XU : CU;
        const Am = null !== (Um = null === dm || void 0 === dm ? void 0 : dm.disabledLevels) && void 0 !== Um ? Um : mm.defaultDisabledLevels,
          Dm = function(mm) {
            if (QU || (QU = new sU), !qU) {
              const Hm = null !== mm && void 0 !== mm ? mm : mU;
              KU.forEach((mm => {
                console[mm] = function() {
                  for (var Um, dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
                  QU.notify({
                    type: "console",
                    level: mm,
                    args: xm
                  }), null === (Um = Hm[mm]) || void 0 === Um || Um.apply(console, xm)
                }
              })), qU = !0
            }
            return QU
          }(this.unpatchedConsole);
        this.subscription = Dm.subscribe((Hm => {
          let {
            level: Um,
            args: xm
          } = Hm;
          if (!Am.includes(Um)) try {
            if (Um !== pU.ERROR || (null === dm || void 0 === dm ? void 0 : dm.consoleErrorAsLog))
              if (Um === pU.ERROR && (null === dm || void 0 === dm ? void 0 : dm.consoleErrorAsLog)) {
                const {
                  value: Hm,
                  type: dm,
                  stackFrames: Am
                } = ZU(xm, this.errorSerializer);
                this.api.pushLog(Hm ? [mm.consoleErrorPrefix + Hm] : xm, {
                  level: Um,
                  context: {
                    value: null !== Hm && void 0 !== Hm ? Hm : "",
                    type: null !== dm && void 0 !== dm ? dm : "",
                    stackFrames: (null === Am || void 0 === Am ? void 0 : Am.length) ? XU(Am) : ""
                  }
                })
              } else this.api.pushLog(xm, {
                level: Um
              });
            else {
              const {
                value: Hm,
                type: Um,
                stackFrames: dm
              } = ZU(xm, this.errorSerializer);
              if (Hm && !Um && !dm) return void this.api.pushError(new Error(mm.consoleErrorPrefix + Hm));
              this.api.pushError(new Error(mm.consoleErrorPrefix + Hm), {
                type: Um,
                stackFrames: dm
              })
            }
          } catch (Dm) {
            this.logError(Dm)
          }
        }))
      }
      destroy() {
        var mm;
        null === (mm = this.subscription) || void 0 === mm || mm.unsubscribe(), this.subscription = void 0
      }
    };
    nU.defaultDisabledLevels = [pU.DEBUG, pU.TRACE, pU.LOG], nU.consoleErrorPrefix = "console.error: ";
    const oU = [];
    var zU = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = dU
      }
      initialize() {
        this.logDebug("Initializing"),
          function(mm) {
            const Hm = window.onerror;
            window.onerror = function() {
              for (var Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
              try {
                const {
                  value: Hm,
                  type: Um,
                  stackFrames: xm
                } = jU(dm), Am = dm[4];
                if (Hm) {
                  const dm = {
                    type: Um,
                    stackFrames: xm
                  };
                  null != Am && (dm.originalError = Am), mm.pushError(new Error(Hm), dm)
                }
              } finally {
                null === Hm || void 0 === Hm || Hm.apply(window, dm)
              }
            }
          }(this.api),
          function(mm) {
            const Hm = Hm => {
              var Um;
              let dm, xm, Am = Hm;
              if (Am.reason) Am = Hm.reason;
              else if (null === (Um = Hm.detail) || void 0 === Um ? void 0 : Um.reason) {
                var Dm;
                Am = null === (Dm = Hm.detail) || void 0 === Dm ? void 0 : Dm.reason
              }
              let Bm = [];
              om(Am) ? (dm = `Non-Error promise rejection captured with value: ${String(Am)}`, xm = "UnhandledRejection") : [dm, xm, Bm] = tU(Am), dm && mm.pushError(new Error(dm), {
                type: xm,
                stackFrames: Bm
              })
            };
            window.addEventListener("unhandledrejection", Hm), oU.push(Hm)
          }(this.api)
      }
    };
    const JU = "unknown";
    var uU = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = dU, this.waitingForActivation = !1, this.sendViewChangedEvent = mm => {
          var Hm;
          if (this.waitingForActivation || document.prerendering) return;
          const Um = mm.view;
          if (Um && Um.name !== (null === (Hm = this.notifiedView) || void 0 === Hm ? void 0 : Hm.name)) {
            var dm, xm, Am;
            const mm = null !== (dm = null === (xm = this.notifiedView) || void 0 === xm ? void 0 : xm.name) && void 0 !== dm ? dm : JU;
            this.notifiedView = Um, this.api.pushEvent(KH, {
              fromView: mm,
              toView: null !== (Am = Um.name) && void 0 !== Am ? Am : JU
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
    class TU {
      t;
      o = 0;
      i = [];
      l(mm) {
        if (mm.hadRecentInput) return;
        const Hm = this.i[0],
          Um = this.i.at(-1);
        this.o && Hm && Um && mm.startTime - Um.startTime < 1e3 && mm.startTime - Hm.startTime < 5e3 ? (this.o += mm.value, this.i.push(mm)) : (this.o = mm.value, this.i = [mm]), this.t?.(mm)
      }
    }
    const eU = () => {
        const mm = performance.getEntriesByType("navigation")[0];
        if (mm && mm.responseStart > 0 && mm.responseStart < performance.now()) return mm
      },
      SU = mm => {
        if ("loading" === document.readyState) return "loading";
        const Hm = eU();
        if (Hm) {
          if (mm < Hm.domInteractive) return "loading";
          if (0 === Hm.domContentLoadedEventStart || mm < Hm.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Hm.domComplete || mm < Hm.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      rU = mm => {
        const Hm = mm.nodeName;
        return 1 === mm.nodeType ? Hm.toLowerCase() : Hm.toUpperCase().replace(/^#/, "")
      },
      gU = mm => {
        let Hm = "";
        try {
          for (; 9 !== mm?.nodeType;) {
            const Um = mm,
              dm = Um.id ? "#" + Um.id : [rU(Um), ...Array.from(Um.classList ?? []).sort()].join(".");
            if (Hm.length + dm.length > 99) return Hm || dm;
            if (Hm = Hm ? dm + ">" + Hm : dm, Um.id) break;
            mm = Um.parentNode
          }
        } catch {}
        return Hm
      },
      yU = new WeakMap;

    function EU(mm, Hm) {
      let Um = yU.get(Hm);
      return Um || (Um = new WeakMap, yU.set(Hm, Um)), Um.get(mm) || Um.set(mm, new Hm), Um.get(mm)
    }
    let VU = -1;
    const WU = () => VU,
      OU = mm => {
        addEventListener("pageshow", (Hm => {
          Hm.persisted && (VU = Hm.timeStamp, mm(Hm))
        }), !0)
      },
      fU = (mm, Hm, Um, dm) => {
        let xm, Am;
        return Dm => {
          Hm.value >= 0 && (Dm || dm) && (Am = Hm.value - (xm ?? 0), (Am || void 0 === xm) && (xm = Hm.value, Hm.delta = Am, Hm.rating = ((mm, Hm) => mm > Hm[1] ? "poor" : mm > Hm[0] ? "needs-improvement" : "good")(Hm.value, Um), mm(Hm)))
        }
      },
      GU = mm => {
        requestAnimationFrame((() => requestAnimationFrame((() => mm()))))
      },
      wU = () => eU()?.activationStart ?? 0;
    let YU = -1;
    const iU = new Set,
      md = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Hd = mm => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === mm.type)
            for (const mm of iU) mm();
          isFinite(YU) || (YU = "visibilitychange" === mm.type ? mm.timeStamp : 0, removeEventListener("prerenderingchange", Hd, !0))
        }
      },
      Ud = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (YU = 1 / 0), YU < 0) {
          const mm = wU(),
            Hm = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Hm => "hidden" === Hm.name && Hm.startTime >= mm))?.startTime;
          YU = Hm ?? md(), addEventListener("visibilitychange", Hd, !0), addEventListener("prerenderingchange", Hd, !0), OU((() => {
            setTimeout((() => {
              YU = md()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return YU
          },
          onHidden(mm) {
            iU.add(mm)
          }
        }
      },
      dd = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Um = arguments.length > 2 ? arguments[2] : void 0,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          xm = arguments.length > 4 ? arguments[4] : void 0,
          Am = arguments.length > 5 ? arguments[5] : void 0,
          Dm = arguments.length > 6 ? arguments[6] : void 0;
        const Bm = eU(),
          Pm = Bm?.navigationId || 0;
        let Lm = "navigate";
        return Um ? Lm = Um : WU() >= 0 ? Lm = "back-forward-cache" : Bm && (document.prerendering || wU() > 0 ? Lm = "prerender" : document.wasDiscarded ? Lm = "restore" : Bm.type && (Lm = Bm.type.replace(/_/g, "-"))), {
          name: mm,
          value: Hm,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Lm,
          navigationId: dm || Pm,
          navigationInteractionId: xm,
          navigationURL: Am || Bm?.name,
          navigationStartTime: Dm || 0
        }
      },
      xd = function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const dm = mm.filter((mm => PerformanceObserver.supportedEntryTypes.includes(mm)));
          if (dm.length > 0) {
            const mm = new PerformanceObserver((mm => {
              queueMicrotask((() => {
                const Um = mm.getEntries();
                dm.length > 1 && Um.sort(((mm, Hm) => mm.startTime + mm.duration - (Hm.startTime + Hm.duration))), Hm(Um)
              }))
            }));
            for (const Hm of dm) mm.observe({
              type: Hm,
              buffered: !0,
              ...Um
            });
            return mm
          }
        } catch {}
      },
      Ad = mm => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && mm && mm.reportSoftNavs,
      Dd = (mm, Hm) => {
        if (mm.set(Hm.navigationId, Hm), mm.size > 2) {
          const Hm = mm.keys().next().value;
          void 0 !== Hm && mm.delete(Hm)
        }
      },
      Bd = mm => {
        let Hm = !1;
        return () => {
          Hm || (mm(), Hm = !0)
        }
      };
    class Pd {
      u
    }
    const Ld = mm => {
        document.prerendering ? addEventListener("prerenderingchange", mm, !0) : mm()
      },
      Fd = [1800, 3e3],
      hd = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = Ad(Hm);
        Ld((() => {
          const dm = EU(Hm, Pd),
            xm = Ud();
          let Am, Dm = dd("FCP");
          const Bm = xd(["paint"], (mm => {
            for (const Hm of mm) "first-contentful-paint" === Hm.name && (Bm.disconnect(), Hm.startTime < xm.firstHiddenTime && (Dm.value = Math.max(Hm.startTime - wU(), 0), Dm.entries.push(Hm), Dm.navigationId = Hm.navigationId || Dm.navigationId, Am(!0)))
          }));
          Bm && (Am = fU(mm, Dm, Fd, Hm.reportAllChanges), OU((Um => {
            Dm = dd("FCP", -1, "back-forward-cache", Dm.navigationId, Dm.navigationInteractionId, Dm.navigationURL, WU()), Am = fU(mm, Dm, Fd, Hm.reportAllChanges), GU((() => {
              Dm.value = performance.now() - Um.timeStamp, Am(!0)
            }))
          }))), Um && xd(["soft-navigation"], (Um => {
            Um.forEach((Um => {
              dm.u && Um.navigationId && Dd(dm.u, Um);
              const xm = Math.max((Um.presentationTime || Um.paintTime || 0) - Um.startTime, 0);
              Dm = dd("FCP", xm, "soft-navigation", Um.navigationId, Um.interactionId, Um.name, Um.startTime), Am = fU(mm, Dm, Fd, Hm.reportAllChanges), Am(!0)
            }))
          }), Hm)
        }))
      },
      bd = [.1, .25],
      kd = mm => mm.find((mm => 1 === mm.node?.nodeType)) || mm[0];
    let Rd = 0,
      ld = 1 / 0,
      Id = 0;
    const Nd = mm => {
      for (const Hm of mm) Hm.interactionId && (ld = Math.min(ld, Hm.interactionId), Id = Math.max(Id, Hm.interactionId), Rd = Id ? (Id - ld) / 7 + 1 : 0)
    };
    let sd;
    const pd = () => sd ? Rd : performance.interactionCount ?? 0;
    class Md {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return pd() - this.h
      }
      D() {
        this.h = pd(), this.v.length = 0, this.p.clear()
      }
      S(mm) {
        const Hm = this.T(),
          Um = Math.min(this.v.length - 1, Math.floor(Hm / 50));
        return !Hm || -1 !== Um || "soft-navigation" !== mm && "back-forward-cache" !== mm ? this.v[Um] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(mm) {
        if (this.m?.(mm), !mm.interactionId) return;
        const Hm = this.v.at(-1);
        let Um = this.p.get(mm.interactionId);
        if (Um || this.v.length < 10 || mm.duration > Hm.k) {
          if (Um ? mm.duration > Um.k ? (Um.entries = [mm], Um.k = mm.duration) : mm.duration === Um.k && mm.startTime === Um.entries[0].startTime && Um.entries.push(mm) : (Um = {
              id: mm.interactionId,
              entries: [mm],
              k: mm.duration
            }, this.p.set(Um.id, Um), this.v.push(Um)), this.v.sort(((mm, Hm) => Hm.k - mm.k)), this.v.length > 10) {
            const mm = this.v.splice(10);
            for (const Hm of mm) this.p.delete(Hm.id)
          }
          this.M?.(Um)
        }
      }
    }
    const Kd = mm => {
        const Hm = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Um = globalThis.requestIdleCallback || setTimeout,
          dm = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) mm();
        else {
          const xm = Bd(mm);
          let Am = -1;
          const Dm = () => {
            dm(Am), xm()
          };
          addEventListener("visibilitychange", Dm, {
            once: !0,
            capture: !0
          }), Am = Um((() => {
            removeEventListener("visibilitychange", Dm, {
              capture: !0
            }), xm()
          }), {
            timeout: Hm
          })
        }
      },
      Qd = [200, 500],
      qd = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = EU(Hm = Object.assign({}, Hm), Md);
        let dm = [],
          xm = [],
          Am = 0;
        const Dm = new WeakMap,
          Bm = new WeakMap;
        let Pm = !1;
        const Lm = () => {
            Pm || (Pm = !0, Kd(Fm))
          },
          Fm = () => {
            const mm = new Set(Um.v.map((mm => Dm.get(mm.entries[0])))),
              Hm = xm.length - 10;
            xm = xm.filter(((Um, dm) => dm >= Hm || mm.has(Um)));
            const Bm = new Set;
            for (const Um of xm) {
              const mm = hm(Um.startTime, Um.processingEnd);
              for (const Hm of mm) Bm.add(Hm)
            }
            const Lm = dm.length - 10;
            dm = dm.filter(((mm, Hm) => Bm.has(mm) || Hm >= Lm && mm.startTime > Am)), Pm = !1
          };
        Um.m = mm => {
          const Um = mm.startTime + mm.duration;
          let dm;
          Am = Math.max(Am, mm.processingEnd);
          for (let Am = xm.length - 1; Am >= 0; Am--) {
            const Dm = xm[Am];
            if (Math.abs(Um - Dm.renderTime) <= 8) {
              dm = Dm, dm.startTime = Math.min(mm.startTime, dm.startTime), dm.processingStart = Math.min(mm.processingStart, dm.processingStart), dm.processingEnd = Math.max(mm.processingEnd, dm.processingEnd), Hm.includeProcessedEventEntries && dm.entries.push(mm);
              break
            }
          }
          dm || (dm = {
            startTime: mm.startTime,
            processingStart: mm.processingStart,
            processingEnd: mm.processingEnd,
            renderTime: Um,
            entries: Hm.includeProcessedEventEntries ? [mm] : []
          }, xm.push(dm)), mm.interactionId && Dm.set(mm, dm), Lm()
        }, Um.M = mm => {
          if (!Bm.get(mm)) {
            const Um = mm.entries.find((mm => mm.target))?.target;
            if (Um) {
              const dm = Hm.generateTarget?.(Um) ?? gU(Um);
              Bm.set(mm, dm)
            } else {
              const Hm = mm.entries.find((mm => mm.targetSelector))?.targetSelector;
              Hm && Bm.set(mm, Hm)
            }
          }
        };
        const hm = (mm, Hm) => {
          const Um = [];
          for (const xm of dm)
            if (!(xm.startTime + xm.duration < mm)) {
              if (xm.startTime > Hm) break;
              Um.push(xm)
            } return Um
        };
        xd(["long-animation-frame"], (mm => {
            dm = dm.concat(mm), Lm()
          }), Hm),
          function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Um = Ud();
            Ld((() => {
              "interactionCount" in performance || sd || (sd = xd(["event"], Nd, {
                durationThreshold: 0
              }));
              let dm, xm = dd("INP");
              const Am = EU(Hm, Md),
                Dm = (Um, Dm, Bm, Pm, Lm) => {
                  Am.D(), xm = dd("INP", -1, Um, Dm, Bm, Pm, Lm), dm = fU(mm, xm, Qd, Hm.reportAllChanges)
                },
                Bm = () => {
                  const mm = Am.S(xm.navigationType);
                  mm && mm.k !== xm.value && (xm.value = mm.k, xm.entries = mm.entries, dm())
                },
                Pm = mm => {
                  Bm(), dm(!0), Dm("soft-navigation", mm.navigationId, mm.interactionId, mm.name, mm.startTime)
                },
                Lm = function(mm) {
                  let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Kd((() => {
                    for (const Hm of mm) "soft-navigation" !== Hm.entryType ? Am.l(Hm) : Pm(Hm);
                    Bm(), Hm && dm(!0)
                  }))
                },
                Fm = ["event", "first-input"];
              Ad(Hm) && Fm.push("soft-navigation");
              const hm = xd(Fm, Lm, {
                ...Hm,
                durationThreshold: Hm.durationThreshold ?? 40
              });
              dm = fU(mm, xm, Qd, Hm.reportAllChanges), hm && (Um.onHidden((() => {
                Lm(hm.takeRecords(), !0)
              })), OU((() => {
                Dm("back-forward-cache", xm.navigationId, xm.navigationInteractionId, xm.navigationURL, WU())
              })))
            }))
          }((Hm => {
            mm((mm => {
              if (0 === mm.entries.length) {
                const Hm = mm.navigationStartTime || 0,
                  Um = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: mm.value,
                    loadState: SU(Hm)
                  };
                return Object.assign(mm, {
                  attribution: Um
                })
              }
              const Hm = mm.entries[0],
                dm = Dm.get(Hm),
                xm = Math.max(dm.processingStart, Hm.startTime),
                Am = Math.max(Hm.startTime + Hm.duration, xm),
                Pm = Math.min(dm.processingEnd, Am),
                Lm = dm.entries.sort(((mm, Hm) => mm.processingStart - Hm.processingStart)),
                Fm = hm(Hm.startTime, Pm),
                bm = Um.p.get(Hm.interactionId),
                am = {
                  interactionTarget: Bm.get(bm),
                  interactionType: Hm.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Hm.startTime,
                  nextPaintTime: Am,
                  processedEventEntries: Lm,
                  longAnimationFrameEntries: Fm,
                  inputDelay: xm - Hm.startTime,
                  processingDuration: Pm - xm,
                  presentationDelay: Am - Pm,
                  loadState: SU(Hm.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (mm => {
                const Hm = mm.interactionTime,
                  Um = mm.nextPaintTime;
                if (!mm.longAnimationFrameEntries?.length || !Hm || !Um) return;
                const dm = mm.inputDelay,
                  xm = mm.processingDuration;
                let Am, Dm, Bm = 0,
                  Pm = 0,
                  Lm = 0,
                  Fm = 0;
                for (const am of mm.longAnimationFrameEntries) {
                  Pm = Pm + am.startTime + am.duration - am.styleAndLayoutStart;
                  for (const mm of am.scripts) {
                    const Um = mm.startTime + mm.duration;
                    if (Um < Hm) continue;
                    const Lm = Um - Math.max(Hm, mm.startTime),
                      hm = mm.duration ? Lm / mm.duration * mm.forcedStyleAndLayoutDuration : 0;
                    Bm += Lm - hm, Pm += hm, Lm > Fm && (Dm = mm.startTime < Hm + dm ? "input-delay" : mm.startTime >= Hm + dm + xm ? "presentation-delay" : "processing-duration", Am = mm, Fm = Lm)
                  }
                }
                const hm = mm.longAnimationFrameEntries.at(-1),
                  bm = hm ? hm.startTime + hm.duration : 0;
                bm >= Hm + dm + xm && (Lm = Um - bm), Am && Dm && (mm.longestScript = {
                  entry: Am,
                  subpart: Dm,
                  intersectingDuration: Fm
                }), mm.totalScriptDuration = Bm, mm.totalStyleAndLayoutDuration = Pm, mm.totalPaintDuration = Lm, mm.totalUnattributedDuration = Um - Hm - Bm - Pm - Lm
              })(am), Object.assign(mm, {
                attribution: am
              })
            })(Hm))
          }), Hm)
      };
    class cd {
      m;
      u;
      l(mm) {
        this.m?.(mm)
      }
    }
    const vd = [2500, 4e3];
    let Xd = 50;
    const td = [];
    xd(["resource"], (mm => {
      for (const Hm of mm) td.push(Hm), td.length > Xd && td.shift()
    }));
    const jd = [800, 1800],
      Zd = mm => {
        document.prerendering ? Ld((() => Zd(mm))) : "complete" !== document.readyState ? addEventListener("load", (() => Zd(mm)), !0) : setTimeout(mm)
      },
      Cd = "load_state",
      nd = "time_to_first_byte";
    var od = class {
        constructor(mm, Hm) {
          this.corePushMeasurement = mm, this.webVitalConfig = Hm
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var mm;
          ! function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Um = EU(Hm = Object.assign({}, Hm), TU),
              dm = new WeakMap;
            Um.t = mm => {
                if (mm?.sources?.length) {
                  const Um = kd(mm.sources),
                    xm = Um?.node;
                  if (xm) {
                    const mm = Hm.generateTarget?.(xm) ?? gU(xm);
                    dm.set(Um, mm)
                  }
                }
              },
              function(mm) {
                let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Um = Ud();
                hd(Bd((() => {
                  let dm, xm = dd("CLS", 0);
                  const Am = EU(Hm, TU),
                    Dm = (Um, Dm, Bm, Pm, Lm) => {
                      xm = dd("CLS", 0, Um, Dm, Bm, Pm, Lm), Am.o = 0, dm = fU(mm, xm, bd, Hm.reportAllChanges)
                    },
                    Bm = function() {
                      let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Am.o > xm.value && (xm.value = Am.o, xm.entries = Am.i), dm(mm)
                    },
                    Pm = mm => {
                      Bm(!0), Dm("soft-navigation", mm.navigationId, mm.interactionId, mm.name, mm.startTime)
                    },
                    Lm = mm => {
                      for (const Hm of mm) "soft-navigation" !== Hm.entryType ? Am.l(Hm) : Pm(Hm);
                      Bm()
                    },
                    Fm = ["layout-shift"];
                  Ad(Hm) && Fm.push("soft-navigation");
                  const hm = xd(Fm, Lm);
                  hm && (dm = fU(mm, xm, bd, Hm.reportAllChanges), Um.onHidden((() => {
                    Lm(hm.takeRecords()), dm(!0)
                  })), OU((() => {
                    Dm("back-forward-cache", xm.navigationId, xm.navigationInteractionId, xm.navigationURL, WU()), GU(dm)
                  })), setTimeout(dm))
                })))
              }((Hm => {
                mm((mm => {
                  let Hm = {};
                  if (mm.entries.length) {
                    const Um = mm.entries.reduce(((mm, Hm) => mm.value > Hm.value ? mm : Hm));
                    if (Um?.sources?.length) {
                      const mm = kd(Um.sources);
                      mm && (Hm = {
                        largestShiftTarget: dm.get(mm),
                        largestShiftTime: Um.startTime,
                        largestShiftValue: Um.value,
                        largestShiftSource: mm,
                        largestShiftEntry: Um,
                        loadState: SU(Um.startTime)
                      })
                    }
                  }
                  return Object.assign(mm, {
                    attribution: Hm
                  })
                })(Hm))
              }), Hm)
          }((mm => {
            const {
              loadState: Hm,
              largestShiftValue: Um,
              largestShiftTime: dm,
              largestShiftTarget: xm
            } = mm.attribution, Am = this.buildInitialValues(mm);
            this.addIfPresent(Am, "largest_shift_value", Um), this.addIfPresent(Am, "largest_shift_time", dm);
            const Dm = this.buildInitialContext(mm);
            this.addIfPresent(Dm, Cd, Hm), this.addIfPresent(Dm, "largest_shift_target", xm), this.pushMeasurement(Am, Dm)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureFCP() {
          var mm;
          ! function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Um = EU(Hm = Object.assign({}, Hm), Pd);
            Ad(Hm) && (Um.u = new Map), hd((Hm => {
              mm((mm => {
                let Hm = {
                  timeToFirstByte: 0,
                  firstByteToFCP: mm.value,
                  loadState: SU(WU())
                };
                if ("soft-navigation" !== mm.navigationType) {
                  if (mm.entries.length) {
                    const Um = eU(),
                      dm = mm.entries.at(-1);
                    if (Um) {
                      const xm = Um.responseStart,
                        Am = Um.activationStart || 0,
                        Dm = Math.max(0, xm - Am);
                      Hm = {
                        timeToFirstByte: Dm,
                        firstByteToFCP: mm.value - Dm,
                        loadState: SU(mm.entries[0].startTime),
                        navigationEntry: Um,
                        fcpEntry: dm
                      }
                    }
                  }
                } else {
                  const dm = Um.u?.get(mm.navigationId);
                  dm && (Hm = {
                    timeToFirstByte: 0,
                    firstByteToFCP: mm.value,
                    loadState: "complete",
                    navigationEntry: dm
                  })
                }
                return Object.assign(mm, {
                  attribution: Hm
                })
              })(Hm))
            }), Hm)
          }((mm => {
            const {
              firstByteToFCP: Hm,
              timeToFirstByte: Um,
              loadState: dm
            } = mm.attribution, xm = this.buildInitialValues(mm);
            this.addIfPresent(xm, "first_byte_to_fcp", Hm), this.addIfPresent(xm, nd, Um);
            const Am = this.buildInitialContext(mm);
            this.addIfPresent(Am, Cd, dm), this.pushMeasurement(xm, Am)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureINP() {
          var mm;
          qd((mm => {
            var Hm;
            const {
              interactionTime: Um,
              presentationDelay: dm,
              inputDelay: xm,
              processingDuration: Am,
              nextPaintTime: Dm,
              loadState: Bm,
              interactionTarget: Pm,
              interactionType: Lm,
              totalScriptDuration: Fm,
              totalStyleAndLayoutDuration: hm,
              totalPaintDuration: bm,
              totalUnattributedDuration: am,
              longestScript: km
            } = mm.attribution, Rm = this.buildInitialValues(mm);
            this.addIfPresent(Rm, "interaction_time", Um), this.addIfPresent(Rm, "presentation_delay", dm), this.addIfPresent(Rm, "input_delay", xm), this.addIfPresent(Rm, "processing_duration", Am), this.addIfPresent(Rm, "next_paint_time", Dm), this.addNumberIfDefined(Rm, "total_script_duration", Fm), this.addNumberIfDefined(Rm, "total_style_and_layout_duration", hm), this.addNumberIfDefined(Rm, "total_paint_duration", bm), this.addNumberIfDefined(Rm, "total_unattributed_duration", am), this.addNumberIfDefined(Rm, "longest_script_intersecting_duration", null === km || void 0 === km ? void 0 : km.intersectingDuration);
            const lm = this.buildInitialContext(mm);
            this.addIfPresent(lm, Cd, Bm), this.addIfPresent(lm, "interaction_target", Pm), this.addIfPresent(lm, "interaction_type", Lm), this.addIfPresent(lm, "longest_script_subpart", null === km || void 0 === km ? void 0 : km.subpart), this.addIfPresent(lm, "longest_script_invoker_type", null === km || void 0 === km ? void 0 : km.entry.invokerType), (null === (Hm = this.webVitalConfig) || void 0 === Hm ? void 0 : Hm.trackAttributionSources) && (this.addIfPresent(lm, "longest_script_invoker", null === km || void 0 === km ? void 0 : km.entry.invoker), this.addIfPresent(lm, "longest_script_source_url", null === km || void 0 === km ? void 0 : km.entry.sourceURL), this.addIfPresent(lm, "longest_script_source_function_name", null === km || void 0 === km ? void 0 : km.entry.sourceFunctionName), this.addIfPresent(lm, "longest_script_source_char_position", void 0 !== (null === km || void 0 === km ? void 0 : km.entry.sourceCharPosition) ? String(km.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Rm, lm)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureLCP() {
          var mm;
          ! function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Hm = Object.assign({}, Hm)).resourceBufferSize && (Xd = Hm.resourceBufferSize);
            const Um = EU(Hm, cd),
              dm = new WeakMap;
            Ad(Hm) && (Um.u = new Map), Um.m = mm => {
                const Um = mm.element;
                if (Um) {
                  const xm = Hm.generateTarget?.(Um) ?? gU(Um);
                  dm.set(mm, xm)
                } else mm.id && dm.set(mm, `#${mm.id}`)
              },
              function(mm) {
                let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Um = !1;
                const dm = Ad(Hm);
                Ld((() => {
                  let xm, Am = Ud(),
                    Dm = dd("LCP");
                  const Bm = EU(Hm, cd),
                    Pm = (dm, Bm, Pm, Lm, Fm) => {
                      Dm = dd("LCP", -1, dm, Bm, Pm, Lm, Fm), xm = fU(mm, Dm, vd, Hm.reportAllChanges), Um = !1, "soft-navigation" === dm && (Am = Ud(!0))
                    },
                    Lm = mm => {
                      Bm.u && mm.navigationId && Dd(Bm.u, mm), Um || xm(!0), Pm("soft-navigation", mm.navigationId, mm.interactionId, mm.name, mm.startTime);
                      const Hm = mm.getLargestInteractionContentfulPaint?.();
                      Hm && Fm([Hm])
                    },
                    Fm = mm => {
                      Hm.reportAllChanges || dm || (mm = mm.slice(-1));
                      for (const Hm of mm) {
                        if (!Hm) continue;
                        if ("soft-navigation" === Hm.entryType) {
                          Lm(Hm);
                          continue
                        }
                        let mm = 0,
                          Um = [],
                          dm = Hm.startTime;
                        if ("largest-contentful-paint" === Hm.entryType) mm = Math.max(Hm.startTime - wU(), 0), Bm.l(Hm), Um = [Hm];
                        else if ("interaction-contentful-paint" === Hm.entryType) {
                          const xm = Hm;
                          if (!Dm.navigationId) continue;
                          if ("interactionId" in xm && xm.interactionId != Dm.navigationInteractionId) continue;
                          dm = xm.largestContentfulPaint?.renderTime || 0, mm = Math.max(dm - Hm.startTime, 0), xm.largestContentfulPaint && (Bm.l(xm.largestContentfulPaint), Um = [xm.largestContentfulPaint])
                        }
                        dm < Am.firstHiddenTime && (Dm.value = mm, Dm.entries = Um, xm())
                      }
                    },
                    hm = ["largest-contentful-paint"];
                  dm && hm.push("interaction-contentful-paint", "soft-navigation");
                  const bm = xd(hm, Fm);
                  if (bm) {
                    xm = fU(mm, Dm, vd, Hm.reportAllChanges);
                    const Am = ["keydown", "click", "visibilitychange"],
                      Bm = mm => {
                        if (mm.isTrusted && !Um) {
                          const mm = Dm.id;
                          Kd((() => {
                            if (!Um) {
                              if (!dm) {
                                bm.disconnect();
                                for (const mm of Am) removeEventListener(mm, Bm, {
                                  capture: !0
                                })
                              }
                              mm === Dm.id && (Um = !0, xm(!0))
                            }
                          }))
                        }
                      };
                    for (const mm of Am) addEventListener(mm, Bm, {
                      capture: !0
                    });
                    OU((dm => {
                      Pm("back-forward-cache", Dm.navigationId, Dm.navigationInteractionId, Dm.navigationURL, WU()), xm = fU(mm, Dm, vd, Hm.reportAllChanges), GU((() => {
                        Dm.value = performance.now() - dm.timeStamp, Um = !0, xm(!0)
                      }))
                    }))
                  }
                }))
              }((Hm => {
                mm((mm => {
                  let Hm = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: mm.value
                  };
                  if (mm.entries.length) {
                    const xm = mm.entries.at(-1),
                      Am = mm => mm.name === xm.url && (mm.requestStart || mm.startTime) <= xm.startTime,
                      Dm = xm.url && (td.findLast(Am) || performance.getEntriesByType("resource").findLast(Am));
                    let Bm;
                    Hm.target = dm.get(xm), Hm.lcpEntry = xm, xm.url && (Hm.url = xm.url), Dm && (Hm.lcpResourceEntry = Dm);
                    let Pm = 0,
                      Lm = 0;
                    if ("soft-navigation" !== mm.navigationType ? (Bm = eU(), Pm = Bm?.activationStart ?? 0, Lm = Bm?.responseStart ?? 0) : (Pm = mm.navigationStartTime || 0, Bm = Um.u?.get(mm.navigationId)), Bm) {
                      const Um = Math.max(0, Lm - Pm),
                        dm = Math.max(Um, Dm ? (Dm.requestStart || Dm.startTime) - Pm : 0),
                        xm = Math.min(mm.value, Math.max(dm, Dm ? Dm.responseEnd - Pm : 0));
                      Hm = {
                        ...Hm,
                        timeToFirstByte: Um,
                        resourceLoadDelay: dm - Um,
                        resourceLoadDuration: xm - dm,
                        elementRenderDelay: mm.value - xm,
                        navigationEntry: Bm
                      }
                    }
                  }
                  return Object.assign(mm, {
                    attribution: Hm
                  })
                })(Hm))
              }), Hm)
          }((mm => {
            var Hm;
            const {
              elementRenderDelay: Um,
              resourceLoadDelay: dm,
              resourceLoadDuration: xm,
              timeToFirstByte: Am,
              target: Dm,
              url: Bm,
              lcpResourceEntry: Pm
            } = mm.attribution, Lm = this.buildInitialValues(mm);
            this.addIfPresent(Lm, "element_render_delay", Um), this.addIfPresent(Lm, "resource_load_delay", dm), this.addIfPresent(Lm, "resource_load_duration", xm), this.addIfPresent(Lm, nd, Am);
            const Fm = this.buildInitialContext(mm);
            this.addIfPresent(Fm, "element", Dm), (null === (Hm = this.webVitalConfig) || void 0 === Hm ? void 0 : Hm.trackAttributionSources) && (this.addIfPresent(Fm, "resource_url", Bm), this.addIfPresent(Fm, "resource_delivery_type", null === Pm || void 0 === Pm ? void 0 : Pm.deliveryType), this.addIfPresent(Fm, "resource_initiator_type", null === Pm || void 0 === Pm ? void 0 : Pm.initiatorType)), this.pushMeasurement(Lm, Fm)
          }), {
            reportAllChanges: null === (mm = this.webVitalConfig) || void 0 === mm ? void 0 : mm.reportAllChanges
          })
        }
        measureTTFB() {
          var mm;
          ! function(mm) {
            ! function(mm) {
              let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Um = Ad(Hm);
              let dm = dd("TTFB"),
                xm = fU(mm, dm, jd, Hm.reportAllChanges);
              Zd((() => {
                const Am = eU();
                if (Am) {
                  const Dm = Am.responseStart;
                  dm.value = Math.max(Dm - wU(), 0), dm.entries = [Am], xm(!0), OU((() => {
                    dm = dd("TTFB", 0, "back-forward-cache", dm.navigationId, dm.navigationInteractionId, dm.navigationURL, WU()), xm = fU(mm, dm, jd, Hm.reportAllChanges), xm(!0)
                  })), Um && xd(["soft-navigation"], (Um => {
                    Um.forEach((Um => {
                      Um.navigationId && (dm = dd("TTFB", 0, "soft-navigation", Um.navigationId, Um.interactionId, Um.name, Um.startTime), dm.entries = [Um], xm = fU(mm, dm, jd, Hm.reportAllChanges), xm(!0))
                    }))
                  }), Hm)
                }
              }))
            }((Hm => {
              mm((mm => {
                const Hm = mm.entries[0];
                let Um = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Hm
                };
                if (mm.entries.length && Hm instanceof PerformanceNavigationTiming) {
                  const dm = Hm.activationStart || 0,
                    xm = Math.max((Hm.workerStart || Hm.fetchStart || 0) - dm, 0),
                    Am = Math.max(Hm.domainLookupStart - dm, 0),
                    Dm = Math.max(Hm.connectStart - dm, 0),
                    Bm = Math.max(Hm.connectEnd - dm, 0);
                  Um = {
                    waitingDuration: xm,
                    cacheDuration: Am - xm,
                    dnsDuration: Dm - Am,
                    connectionDuration: Bm - Dm,
                    requestDuration: mm.value - Bm,
                    navigationEntry: Hm
                  }
                }
                return Object.assign(mm, {
                  attribution: Um
                })
              })(Hm))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((mm => {
            const {
              dnsDuration: Hm,
              connectionDuration: Um,
              requestDuration: dm,
              waitingDuration: xm,
              cacheDuration: Am
            } = mm.attribution, Dm = this.buildInitialValues(mm);
            this.addIfPresent(Dm, "dns_duration", Hm), this.addIfPresent(Dm, "connection_duration", Um), this.addIfPresent(Dm, "request_duration", dm), this.addIfPresent(Dm, "waiting_duration", xm), this.addIfPresent(Dm, "cache_duration", Am);
            const Bm = this.buildInitialContext(mm);
            this.pushMeasurement(Dm, Bm)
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
          var Hm;
          const Um = null !== (Hm = HH("com.grafana.faro.lastNavigationId", Ym)) && void 0 !== Hm ? Hm : JU;
          return {
            id: mm.id,
            rating: mm.rating,
            navigation_type: mm.navigationType,
            navigation_entry_id: Um
          }
        }
        pushMeasurement(mm, Hm) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: mm
          }, {
            context: Hm
          })
        }
        addIfPresent(mm, Hm, Um) {
          Um && (mm[Hm] = Um)
        }
        addNumberIfDefined(mm, Hm, Um) {
          void 0 !== Um && (mm[Hm] = Um)
        }
      },
      zd = class extends UU {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = dU
        }
        initialize() {
          this.logDebug("Initializing"), new od(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Jd = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function ud() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Hm of mm)
        if ("traceparent" === Hm.name) {
          if (!Jd.test(Hm.description)) continue;
          const [, mm, Um] = Hm.description.split("-");
          if (null != mm && null != Um) return {
            traceId: mm,
            spanId: Um
          };
          break
        }
    }

    function Td(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Um,
        monoNow: dm
      } = Hm;
      return Math.min(Um, Um - (dm - mm))
    }

    function ed(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Um, dm] of Object.entries(Hm)) {
        const Hm = mm[Um];
        return null != Hm && (Zm(dm) ? dm.includes(Hm) : Hm === dm)
      }
      return !0
    }

    function Sd(mm) {
      const {
        connectEnd: Hm,
        connectStart: Um,
        decodedBodySize: dm,
        domainLookupEnd: xm,
        domainLookupStart: Am,
        duration: Dm,
        encodedBodySize: Bm,
        fetchStart: Pm,
        initiatorType: Lm,
        name: Fm,
        nextHopProtocol: hm,
        redirectEnd: bm,
        redirectStart: am,
        renderBlockingStatus: km,
        requestStart: Rm,
        responseEnd: lm,
        responseStart: Im,
        responseStatus: Nm,
        secureConnectionStart: sm,
        transferSize: pm,
        workerStart: Mm
      } = mm;
      return {
        name: Fm,
        httpHost: gd(Fm),
        duration: yd(Dm),
        tcpHandshakeTime: yd(Hm - Um),
        dnsLookupTime: yd(xm - Am),
        tlsNegotiationTime: yd(Hm - sm),
        responseStatus: yd(Nm),
        redirectTime: yd(bm - am),
        requestTime: yd(Im - Rm),
        responseTime: yd(lm - Im),
        fetchTime: yd(lm - Pm),
        serviceWorkerTime: yd(Mm > 0 ? Pm - Mm : 0),
        decodedBodySize: yd(dm),
        encodedBodySize: yd(Bm),
        cacheHitStatus: function() {
          let mm = "fullLoad";
          0 === pm ? dm > 0 && (mm = "cache") : null != Nm ? 304 === Nm && (mm = "conditionalFetch") : Bm > 0 && pm < Bm && (mm = "conditionalFetch");
          return mm
        }(),
        renderBlockingStatus: yd(km),
        protocol: hm,
        initiatorType: Lm,
        visibilityState: document.visibilityState,
        ttfb: yd(Im - Rm),
        transferSize: yd(pm)
      }
    }

    function rd(mm) {
      const {
        activationStart: Hm,
        domComplete: Um,
        domContentLoadedEventEnd: dm,
        domContentLoadedEventStart: xm,
        domInteractive: Am,
        fetchStart: Dm,
        loadEventEnd: Bm,
        loadEventStart: Pm,
        responseStart: Lm,
        type: Fm
      } = mm, hm = function() {
        var mm;
        return null != (null === (mm = performance.timing) || void 0 === mm ? void 0 : mm.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return hH(hH({}, Sd(mm)), {}, {
        pageLoadTime: yd(Um - Dm),
        documentParsingTime: yd(hm ? Am - hm : null),
        domProcessingTime: yd(Um - Am),
        domContentLoadHandlerTime: yd(dm - xm),
        onLoadTime: yd(Bm - Pm),
        ttfb: yd(Math.max(Lm - (null !== Hm && void 0 !== Hm ? Hm : 0), 0)),
        type: Fm
      })
    }

    function gd(mm) {
      try {
        return new URL(mm).host || JU
      } catch (Hm) {
        return JU
      }
    }

    function yd(mm) {
      return null == mm ? JU : "number" === typeof mm ? Math.round(mm > 0 ? mm : 0).toString() : mm.toString()
    }
    const Ed = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Vd(mm, Hm, Um, dm, xm, Am, Dm) {
      try {
        var Bm = mm[Am](Dm),
          Pm = Bm.value
      } catch (mm) {
        return void Um(mm)
      }
      Bm.done ? Hm(Pm) : Promise.resolve(Pm).then(dm, xm)
    }

    function Wd(mm) {
      return function() {
        var Hm = this,
          Um = arguments;
        return new Promise((function(dm, xm) {
          var Am = mm.apply(Hm, Um);

          function Dm(mm) {
            Vd(Am, dm, xm, Dm, Bm, "next", mm)
          }

          function Bm(mm) {
            Vd(Am, dm, xm, Dm, Bm, "throw", mm)
          }
          Dm(void 0)
        }))
      }
    }
    const Od = new sU;
    var fd = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = dU
      }
      initialize() {
        var mm = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Hm = !1;
        const Um = () => {
          ! function(mm) {
            if ("complete" === document.readyState) mm();
            else {
              const Hm = () => {
                "complete" === document.readyState && (mm(), document.removeEventListener("readystatechange", Hm))
              };
              document.addEventListener("readystatechange", Hm)
            }
          }(Wd((function*() {
            if (Hm) return;
            const Um = mm.api.pushEvent,
              {
                faroNavigationId: dm
              } = yield function(mm) {
                let Hm;
                const Um = new Promise((mm => {
                  Hm = mm
                }));
                return new PerformanceObserver((Um => {
                  var dm;
                  const [xm] = Um.getEntries();
                  if (null == xm || Gm(xm.name)) return;
                  const Am = xm.toJSON();
                  let Dm = ud(null === Am || void 0 === Am ? void 0 : Am.serverTiming);
                  const Bm = null !== (dm = HH("com.grafana.faro.lastNavigationId", Ym)) && void 0 !== dm ? dm : JU,
                    Pm = hH(hH({}, rd(Am)), {}, {
                      faroNavigationId: NH(),
                      faroPreviousNavigationId: Bm
                    });
                  UH("com.grafana.faro.lastNavigationId", Pm.faroNavigationId, Ym), mm("faro.performance.navigation", Pm, void 0, {
                    spanContext: Dm,
                    timestampOverwriteMs: Td(Am.startTime)
                  }), Hm(Pm)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Um
              }(Um);
            Hm || null == dm || function(mm, Hm, Um, dm) {
              const xm = dm.trackResources;
              new PerformanceObserver((dm => {
                const Am = dm.getEntries(),
                  Dm = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Bm of Am) {
                  if (Gm(Bm.name)) continue;
                  null === Um || void 0 === Um || Um.notify({
                    type: "resource"
                  });
                  const dm = Bm.toJSON();
                  let Am = ud(null === dm || void 0 === dm ? void 0 : dm.serverTiming);
                  (null == xm && ed(dm, Ed) || xm) && Hm("faro.performance.resource", hH(hH({}, Sd(dm)), {}, {
                    faroNavigationId: mm,
                    faroResourceId: NH()
                  }), void 0, {
                    spanContext: Am,
                    timestampOverwriteMs: Td(dm.startTime, Dm)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(dm, Um, Od, mm.config)
          })))
        };
        this.cancelInitialization = () => {
          Hm = !0, document.removeEventListener("prerenderingchange", Um)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Um, {
          once: !0
        }) : Um()
      }
      destroy() {
        var mm;
        null === (mm = this.cancelInitialization) || void 0 === mm || mm.call(this), this.cancelInitialization = void 0
      }
    };
    const Gd = "data-faro-user-action-name",
      wd = Gd.replace(/-name$/, "-timeout"),
      Yd = 1e3;

    function mx(mm) {
      return `data-${(mm.startsWith("data-")?mm.slice(5):mm).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Hx(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EH;
      if (void 0 === mm) return Hm;
      let dm = NaN;
      try {
        dm = "string" === typeof mm && "" === mm.trim() ? NaN : Number(mm)
      } catch (xm) {}
      return !Number.isFinite(dm) || dm <= 0 ? (Um(`initialActivityTimeout must be a finite number greater than zero; using ${Hm} ms`), Hm) : dm > 1e3 ? (Um(`initialActivityTimeout cannot exceed ${Yd} ms; clamping to the maximum`), Yd) : dm
    }

    function Ux(mm, Hm, Um) {
      return void 0 !== mm && window.clearTimeout(mm), window.setTimeout((() => {
        Hm()
      }), Um)
    }

    function dx(mm) {
      return mm.type === NU
    }
    let xx, Ax;

    function Dx() {
      return xx || (xx = new sU), Ax || (Ax = new MutationObserver(((mm, Hm) => {
        xx.notify({
          type: "dom-mutation"
        })
      })), Ax.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), xx
    }
    const Bx = "fetch",
      Px = "xhr";
    let Lx, Fx, hx, bx, ax = !1;

    function kx() {
      if (Lx) return Lx;

      function mm(mm) {
        Lx.notify({
          type: IU,
          request: mm
        })
      }

      function Hm(mm) {
        Lx.notify({
          type: NU,
          request: mm
        })
      }
      return Lx = new sU, ax || (! function(mm) {
        let {
          onRequestEnd: Hm,
          onRequestStart: Um
        } = mm;
        hx || (hx = window.fetch);
        window.fetch = function() {
          var mm, dm;
          const xm = null !== (mm = wm(arguments[0])) && void 0 !== mm ? mm : "",
            Am = Gm(xm),
            Dm = (null !== (dm = arguments[1]) && void 0 !== dm ? dm : {}).method,
            Bm = NH();
          return Am || Um({
            url: xm,
            method: Dm,
            requestId: Bm,
            apiType: Bx
          }), hx.apply(this, arguments).then((mm => (Am || Hm({
            url: xm,
            method: Dm,
            requestId: Bm,
            apiType: Bx
          }), mm))).catch((mm => {
            throw Am || Hm({
              url: xm,
              method: Dm,
              requestId: Bm,
              apiType: Bx
            }), mm
          }))
        }
      }({
        onRequestStart: mm,
        onRequestEnd: Hm
      }), function(mm) {
        let {
          onRequestStart: Hm,
          onRequestEnd: Um
        } = mm;
        Fx || (Fx = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const mm = arguments[1],
            dm = Gm(mm),
            xm = arguments[0],
            Am = NH();
          this.addEventListener("loadstart", (function() {
            dm || Hm({
              url: mm,
              method: xm,
              requestId: Am,
              apiType: Px
            })
          })), this.addEventListener("load", (function() {
            dm || Um({
              url: mm,
              method: xm,
              requestId: Am,
              apiType: Px
            })
          })), this.addEventListener("error", (function() {
            dm || Um({
              url: mm,
              method: xm,
              requestId: Am,
              apiType: Px
            })
          })), this.addEventListener("abort", (function() {
            dm || Um({
              url: mm,
              method: xm,
              requestId: Am,
              apiType: Px
            })
          })), Fx.apply(this, arguments)
        }
      }({
        onRequestStart: mm,
        onRequestEnd: Hm
      }), ax = !0), Lx
    }
    let Rx, lx = !1;
    let Ix = function(mm) {
      return mm[mm.Started = 0] = "Started", mm[mm.Halted = 1] = "Halted", mm[mm.Cancelled = 2] = "Cancelled", mm[mm.Ended = 3] = "Ended", mm
    }({});
    var Nx = class {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = mm, this.logDebug = Hm, this.initialActivityTimeout = Um, this.http = kx(), this.dom = Dx(), this.perf = (bx || (bx = new sU), lx || (Rx = Od.subscribe((mm => {
          "resource" === mm.type && bx.notify({
            type: "resource-entry"
          })
        })), lx = !0), bx), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new sU).merge(this.http, this.dom, this.perf).takeWhile((() => [Ix.Started, Ix.Halted].includes(this.userAction.getState()))).filter((mm => !!(this.userAction.getState() !== Ix.Halted || dx(mm) && this.runningRequests.has(mm.request.requestId)))).subscribe((mm => {
          (function(mm) {
            return mm.type === IU
          })(mm) && this.runningRequests.set(mm.request.requestId, mm.request), dx(mm) && this.runningRequests.delete(mm.request.requestId), dx(mm) ? this.userAction.getState() === Ix.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((mm => [Ix.Ended, Ix.Cancelled].includes(mm))).first().subscribe((() => this.cleanup())), this.startupTid = Ux(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Ix.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Ix.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ux(this.haltTid, (() => {
          this.userAction.getState() === Ix.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var mm, Hm;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (mm = this.allMonitorsSub) || void 0 === mm || mm.unsubscribe(), null === (Hm = this.stateSub) || void 0 === Hm || Hm.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(mm) {
        void 0 !== mm && window.clearTimeout(mm)
      }
    };

    function sx(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EH;
      var Um;
      const {
        api: dm,
        config: xm,
        internalLogger: Am
      } = mm, Dm = Hx(null === (Um = xm.userActionsInstrumentation) || void 0 === Um ? void 0 : Um.initialActivityTimeout, 100, Hm);
      return {
        processUserEvent: function(mm) {
          var Hm, Um;
          const Am = null !== (Hm = null === (Um = xm.userActionsInstrumentation) || void 0 === Um ? void 0 : Um.dataAttributeName) && void 0 !== Hm ? Hm : Gd,
            Dm = mm.target;
          if (!(Dm instanceof Element)) return;
          const Bm = function(mm, Hm) {
              let Um = mm;
              for (; Um;) {
                if (Um.hasAttribute(Hm)) return Um;
                Um = Um.parentElement
              }
              return null
            }(Dm, mx(Am)),
            Pm = function(mm, Hm) {
              if (!mm) return;
              const Um = function(mm) {
                  return mx(mm).slice(5).replace(/-(.)/g, ((mm, Hm) => Hm.toUpperCase()))
                }(Hm),
                dm = mm.dataset;
              for (const xm in dm)
                if (xm === Um) return dm[xm]
            }(Bm, Am);
          if (!Bm || !Pm) return;
          const Lm = function(mm, Hm) {
            const Um = mm.getAttribute(function(mm) {
              const Hm = mx(mm);
              return Hm.endsWith("-name") ? `${Hm.slice(0,-5)}-timeout` : `${Hm}-timeout`
            }(Hm));
            return null === Um ? void 0 : Number(Um)
          }(Bm, Am);
          dm.startUserAction(Pm, {}, {
            triggerName: mm.type,
            initialActivityTimeout: Lm
          })
        },
        processUserActionStarted: function(mm, Um) {
          const dm = mm,
            xm = Hx(Um, Dm, Hm);
          new Nx(dm, Am.debug, xm).attach()
        }
      }
    }
    const px = "user_action_start",
      Mx = {
        Normal: "normal",
        Critical: "critical"
      };
    var Kx = class {
        constructor() {
          this.buffer = []
        }
        addItem(mm) {
          this.buffer.push(mm)
        }
        flushBuffer(mm) {
          if (jm(mm))
            for (const Hm of this.buffer) mm(Hm);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Qx = class extends sU {
        constructor(mm) {
          let {
            name: Hm,
            parentId: Um,
            trigger: dm,
            transports: xm,
            attributes: Am,
            trackUserActionsExcludeItem: Dm,
            importance: Bm = Mx.Normal,
            pushEvent: Pm
          } = mm;
          super(), this.name = Hm, this.attributes = Am, this.id = NH(), this.trigger = dm, this.parentId = null !== Um && void 0 !== Um ? Um : this.id, this.trackUserActionsExcludeItem = Dm, this.importance = Bm, this._pushEvent = Pm, this._itemBuffer = new Kx, this._transports = xm, this._state = 0, this._start()
        }
        addItem(mm) {
          return 0 === this._state && (this._itemBuffer.addItem(mm), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = aH(), this._startTimeMono = kH())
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
          const mm = aH(),
            Hm = kH() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((mm => {
            if (function(mm, Hm) {
                return (null === Hm || void 0 === Hm ? void 0 : Hm(mm)) || "measurement" === mm.type && "web-vitals" === mm.payload.type
              }(mm, this.trackUserActionsExcludeItem)) return void this._transports.execute(mm);
            const Hm = iH(iH({}, mm), {}, {
              payload: iH(iH({}, mm.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Hm)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", iH({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: mm.toString(),
            userActionDuration: Hm.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, uH(this.attributes)), void 0, {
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
    const qx = new sU;

    function cx(mm, Hm) {
      return !!mm && (0 === (null === mm || void 0 === mm ? void 0 : mm.getState()) && (mm.addItem(Hm), !0))
    }
    var vx = class extends UU {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = dU
        }
        initialize() {
          const {
            processUserEvent: mm,
            processUserActionStarted: Hm
          } = sx(Rm, (mm => this.logWarn(mm)));
          this._processUserEvent = mm, this._processKeydown = Hm => {
            [" ", "Enter"].includes(Hm.key) && mm(Hm)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = qx.subscribe((mm => {
            let {
              type: Um,
              userAction: dm,
              initialActivityTimeout: xm
            } = mm;
            "user_action_start" === Um && Hm(dm, xm)
          }))
        }
        destroy() {
          var mm;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (mm = this._userActionSub) || void 0 === mm || mm.unsubscribe()
        }
      },
      Xx = class extends UU {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = dU, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(mm) {
          const Hm = {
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
          this.api.pushEvent("securitypolicyviolation", uH(Hm))
        }
      };
    var tx = class extends sU {
      constructor(mm, Hm) {
        var Um, dm, xm, Am;
        super(), this._tracking = !1, this.eventsObservable = mm, this._options = {
          inactivityMs: null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.inactivityMs) && void 0 !== Um ? Um : 100,
          drainTimeoutMs: null !== (dm = null === Hm || void 0 === Hm ? void 0 : Hm.drainTimeoutMs) && void 0 !== dm ? dm : 1e4,
          isOperationStart: null !== (xm = null === Hm || void 0 === Hm ? void 0 : Hm.isOperationStart) && void 0 !== xm ? xm : () => {},
          isOperationEnd: null !== (Am = null === Hm || void 0 === Hm ? void 0 : Hm.isOperationEnd) && void 0 !== Am ? Am : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((mm => {
          var Hm;
          this._lastEventTime = kH(), null === (Hm = this._currentEvents) || void 0 === Hm || Hm.push(mm);
          const Um = this._options.isOperationStart(mm);
          var dm;
          Um && (null === (dm = this._activeOperations) || void 0 === dm || dm.set(Um, !0));
          const xm = this._options.isOperationEnd(mm);
          var Am;
          xm && (null === (Am = this._activeOperations) || void 0 === Am || Am.delete(xm));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = kH(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let mm;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), mm = this.hasActiveOperations() ? kH() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: mm
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = jx(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = jx(this._drainTid, (() => {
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

    function jx(mm, Hm, Um) {
      return mm && clearTimeout(mm), mm = setTimeout((() => {
        Hm()
      }), Um)
    }
    let Zx;
    const Cx = new Set,
      nx = new Map;
    let ox, zx, Jx, ux, Tx, ex, Sx, rx, gx = !1;
    var yx = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = dU
      }
      initialize() {
        const mm = kx(),
          Hm = Dx(),
          Um = function() {
            function mm(mm, Hm) {
              const Um = null !== Hm && void 0 !== Hm ? Hm : location.href;
              Um !== zx && (ox.notify({
                type: "url-change",
                from: zx,
                to: Um,
                trigger: mm
              }), zx = Um)
            }
            if (ox || (ox = new sU, zx = location.href), !gx)
              if ("navigation" in window && "NavigateEvent" in window) {
                Sx = Hm => {
                  try {
                    const Um = null === Hm || void 0 === Hm ? void 0 : Hm.destination;
                    (null === Um || void 0 === Um ? void 0 : Um.sameDocument) && "string" === typeof Um.url && mm("navigate", Um.url)
                  } catch (Um) {}
                }, window.navigation.addEventListener("navigate", Sx);
                const Hm = window.NavigateEvent;
                Hm && Hm.prototype && "function" === typeof Hm.prototype.intercept && (rx || (rx = Hm.prototype.intercept), Hm.prototype.intercept = function(Hm) {
                  try {
                    const Hm = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Um = null === this || void 0 === this ? void 0 : this.destination;
                    Hm && Um && !1 === Um.sameDocument && "string" === typeof Um.url && mm("navigate-intercept", Um.url)
                  } catch (Um) {}
                  return rx.call(this, Hm)
                }), gx = !0
              } else Jx || (Jx = window.history.pushState), window.history.pushState = function() {
                for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
                const xm = Jx.apply(window.history, Um);
                return mm("pushState"), xm
              }, ux || (ux = window.history.replaceState), window.history.replaceState = function() {
                for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
                const xm = ux.apply(window.history, Um);
                return mm("replaceState"), xm
              }, Tx = () => mm("popstate"), ex = () => mm("hashchange"), window.addEventListener("popstate", Tx), window.addEventListener("hashchange", ex), gx = !0;
            return ox
          }(),
          dm = (xm = ["pointerdown", "keydown"], Zx || (Zx = new sU), xm.forEach((mm => {
            if (!Cx.has(mm)) {
              const Hm = () => {
                Zx.notify({
                  type: "interaction",
                  name: mm
                })
              };
              window.addEventListener(mm, Hm), Cx.add(mm), nx.set(mm, Hm)
            }
          })), Zx);
        var xm;
        const Am = new tx((new sU).merge(mm, Hm, Um), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: mm => function(mm) {
            return mm.type === IU
          }(mm) ? mm.request.requestId : void 0,
          isOperationEnd: mm => function(mm) {
            return mm.type === NU
          }(mm) ? mm.request.requestId : void 0
        });
        Am.filter((mm => "tracking-ended" === mm.message)).subscribe((mm => {
          var Hm, Um;
          if ((null === (Hm = mm.events) || void 0 === Hm ? void 0 : Hm.some((mm => "url-change" === mm.type))) && (null === (Um = mm.events) || void 0 === Um ? void 0 : Um.some((mm => "dom-mutation" === mm.type)))) {
            var dm;
            const Hm = null === (dm = mm.events) || void 0 === dm ? void 0 : dm.find((mm => "url-change" === mm.type));
            Rm.api.pushEvent("faro.navigation", {
              fromUrl: null === Hm || void 0 === Hm ? void 0 : Hm.from,
              toUrl: null === Hm || void 0 === Hm ? void 0 : Hm.to,
              sameDocument: String(!0),
              duration: mm.duration
            })
          }
        })), dm.subscribe((() => {
          Am.startTracking()
        }))
      }
    };

    function Ex() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Hm = [new vx, new zU, new zd, new xU, new uU, new yx];
      return !1 !== mm.enablePerformanceInstrumentation && Hm.unshift(new fd), !1 !== mm.enableContentSecurityPolicyInstrumentation && Hm.push(new Xx), !1 !== mm.captureConsole && Hm.push(new nU), Hm
    }
    var Vx = Um(11181);
    let Wx, Ox;

    function fx() {
      const mm = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Wx === mm && Ox || (Ox = new Vx.UAParser(mm).getResult(), Wx = mm), Ox
    }
    const Gx = () => {
        const {
          browser: mm,
          os: Hm,
          ua: Um
        } = fx(), {
          name: dm,
          version: xm
        } = mm, {
          name: Am,
          version: Dm
        } = Hm, Bm = navigator.language, Pm = Um.includes("Mobi"), Lm = function() {
          if (!dm || !xm) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== dm && void 0 !== dm ? dm : JU,
            version: null !== xm && void 0 !== xm ? xm : JU,
            os: `${null!==Am&&void 0!==Am?Am:JU} ${null!==Dm&&void 0!==Dm?Dm:JU}`,
            userAgent: null !== Um && void 0 !== Um ? Um : JU,
            language: null !== Bm && void 0 !== Bm ? Bm : JU,
            mobile: Pm,
            brands: null !== Lm && void 0 !== Lm ? Lm : JU,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      wx = () => {
        const {
          name: mm,
          version: Hm
        } = fx().os;
        if (!mm && !Hm) return {};
        const Um = {};
        return mm && (Um.name = mm), Hm && (Um.version = Hm), {
          os: Um
        }
      };

    function Yx(mm) {
      var Hm, Um, dm;
      return {
        id: null !== (Hm = null === (Um = Rm.config) || void 0 === Um || null === (Um = Um.sessionTracking) || void 0 === Um || null === (dm = Um.generateSessionId) || void 0 === dm ? void 0 : dm.call(Um)) && void 0 !== Hm ? Hm : NH(),
        attributes: mm
      }
    }
    const ix = () => ({
      sdk: {
        name: "faro-web",
        version: dU
      }
    });
    var mA = class extends HU {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let HA = function(mm) {
      return mm.EXCEPTION = "exception", mm.LOG = "log", mm.MEASUREMENT = "measurement", mm.TRACE = "trace", mm.EVENT = "event", mm
    }({});
    const UA = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function dA(mm, Hm) {
      var Um, dm;
      if (void 0 === Hm) return mm;
      if (void 0 === mm) return {
        resourceSpans: Hm
      };
      const xm = null === (Um = mm.resourceSpans) || void 0 === Um ? void 0 : Um[0];
      if (void 0 === xm) return mm;
      const Am = (null === xm || void 0 === xm ? void 0 : xm.scopeSpans) || [],
        Dm = (null === Hm || void 0 === Hm || null === (dm = Hm[0]) || void 0 === dm ? void 0 : dm.scopeSpans) || [];
      return iH(iH({}, mm), {}, {
        resourceSpans: [iH(iH({}, xm), {}, {
          scopeSpans: [...Am, ...Dm]
        })]
      })
    }

    function xA(mm) {
      let Hm = {
        meta: {}
      };
      return void 0 !== mm[0] && (Hm.meta = mm[0].meta), mm.forEach((mm => {
        switch (mm.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Um = UA[mm.type],
              dm = Hm[Um];
            Hm = iH(iH({}, Hm), {}, {
              [Um]: void 0 === dm ? [mm.payload] : [...dm, mm.payload]
            });
            break
          }
          case "trace":
            Hm = iH(iH({}, Hm), {}, {
              traces: dA(Hm.traces, mm.payload.resourceSpans)
            })
        }
      })), Hm
    }
    var AA = class extends mA {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = mm, this.name = "@grafana/faro-web-sdk:transport-console", this.version = dU
      }
      send(mm) {
        var Hm;
        return this.unpatchedConsole[null !== (Hm = this.options.level) && void 0 !== Hm ? Hm : pU.DEBUG]("New event", xA([mm]))
      }
    };
    const DA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      BA = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      PA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      LA = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      FA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      hA = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function bA(mm) {
      let {
        weekday: Hm,
        day: Um,
        month: dm,
        year: xm,
        hour: Am,
        minute: Dm,
        second: Bm
      } = mm;
      if (xm < 1900 || Um < 1 || Am > 23 || Dm > 59 || Bm > 60) return;
      const Pm = 60 === Bm,
        Lm = new Date(0);
      return Lm.setUTCFullYear(xm, dm, Um), Lm.setUTCHours(Am, Dm, Pm ? 59 : Bm, 0), Lm.getUTCDay() === Hm && Lm.getUTCDate() === Um && Lm.getUTCMonth() === dm && Lm.getUTCFullYear() === xm && Lm.getUTCHours() === Am && Lm.getUTCMinutes() === Dm && Lm.getUTCSeconds() === (Pm ? 59 : Bm) ? Lm.getTime() + (Pm ? 1e3 : 0) : void 0
    }
    var aA = class {
      constructor(mm) {
        this.options = mm, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var mm = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Hm = this.sequence++;
        let Um = !1;
        return {
          deliver: function() {
            var Um = Wd((function*(Um) {
              const dm = mm.options.getNow();
              let xm, Am = 0;
              for (;;) {
                var Dm, Bm, Pm;
                const Lm = mm.options.retry.maxAttempts - Am,
                  Fm = yield mm.runAttempt((() => Um(Lm, mm.unloading)), Am > 0);
                if (Am += Fm.attemptsMade, "success" === Fm.kind) return {
                  kind: "success",
                  attempts: Am,
                  elapsedTimeMs: mm.options.getNow() - dm
                };
                if (xm = Fm.failure, "terminal" === Fm.kind || mm.unloading) return {
                  kind: "terminal",
                  attempts: Am,
                  elapsedTimeMs: mm.options.getNow() - dm,
                  failure: xm
                };
                if (Am >= mm.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Am,
                  elapsedTimeMs: mm.options.getNow() - dm,
                  failure: xm,
                  reason: "retries-exhausted"
                };
                if (null != Fm.retryAfterMs && Fm.retryAfterMs > mm.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Am,
                  elapsedTimeMs: mm.options.getNow() - dm,
                  failure: xm,
                  reason: "retry-after-too-long"
                };
                const hm = Math.min(null !== (Dm = Fm.retryAfterMs) && void 0 !== Dm ? Dm : mm.options.retry.initialBackoffMs * Math.pow(mm.options.retry.backoffMultiplier, Am - 1), mm.options.retry.maxBackoffMs);
                if (null === (Bm = (Pm = mm.options).onRetry) || void 0 === Bm || Bm.call(Pm, hm, Am + 1), yield mm.waitForTurn(Hm, hm)) {
                  const Hm = mm.options.retry.maxAttempts - Am,
                    xm = yield mm.runAttempt((() => Um(Hm, !0)));
                  return Am += xm.attemptsMade, {
                    kind: "success" === xm.kind ? "success" : "terminal",
                    attempts: Am,
                    elapsedTimeMs: mm.options.getNow() - dm,
                    failure: "success" === xm.kind ? void 0 : xm.failure
                  }
                }
              }
            }));
            return function(mm) {
              return Um.apply(this, arguments)
            }
          }(),
          release: () => {
            Um || (Um = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const mm = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Hm of mm) Hm.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Um, dm) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Hm = () => {
                this.inProgress--, this.runNextAttempt()
              };
              mm().then((mm => {
                Hm(), Um(mm)
              }), (mm => {
                Hm(), dm(mm)
              }))
            },
            isRedelivery: Hm
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const mm = this.options.getNow(),
            Hm = this.attemptQueue.findIndex((Hm => {
              let {
                isRedelivery: Um
              } = Hm;
              return this.unloading || !Um || mm >= this.nextSendAt
            }));
          if (Hm < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - mm)));
          const [Um] = this.attemptQueue.splice(Hm, 1);
          Um.isRedelivery && !this.unloading && (this.nextSendAt = mm + 1), Um.run()
        }
      }
      waitForTurn(mm, Hm) {
        const Um = Math.min(Hm * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Hm => {
          this.waiting.push({
            sequence: mm,
            readyAt: this.options.getNow() + Um,
            resolve: Hm
          }), this.waiting.sort(((mm, Hm) => mm.readyAt === Hm.readyAt ? mm.sequence - Hm.sequence : mm.readyAt - Hm.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const mm = this.waiting[0],
          Hm = mm.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Hm = this.waiting.indexOf(mm);
          Hm >= 0 && this.waiting.splice(Hm, 1), mm.resolve(!1), this.scheduleNext()
        }), Math.max(0, Hm - this.options.getNow()))
      }
    };

    function kA(mm, Hm) {
      if (null == mm) return {};
      var Um, dm, xm = function(mm, Hm) {
        if (null == mm) return {};
        var Um = {};
        for (var dm in mm)
          if ({}.hasOwnProperty.call(mm, dm)) {
            if (Hm.includes(dm)) continue;
            Um[dm] = mm[dm]
          } return Um
      }(mm, Hm);
      if (Object.getOwnPropertySymbols) {
        var Am = Object.getOwnPropertySymbols(mm);
        for (dm = 0; dm < Am.length; dm++) Um = Am[dm], Hm.includes(Um) || {}.propertyIsEnumerable.call(mm, Um) && (xm[Um] = mm[Um])
      }
      return xm
    }

    function RA(mm) {
      const {
        size: Hm,
        concurrency: Um
      } = mm, dm = [];
      let xm = 0;
      const Am = () => {
        if (xm < Um && dm.length) {
          const {
            producer: mm,
            resolve: Hm,
            reject: Um
          } = dm.shift();
          xm++, mm().then((mm => {
            xm--, Am(), Hm(mm)
          }), (mm => {
            xm--, Am(), Um(mm)
          }))
        }
      };
      return {
        add: mm => {
          if (dm.length + xm >= Hm) throw new Error("Task buffer full");
          return new Promise(((Hm, Um) => {
            dm.push({
              producer: mm,
              resolve: Hm,
              reject: Um
            }), Am()
          }))
        }
      }
    }
    const lA = ["headers"],
      IA = ["keepalive", "signal"],
      NA = new Set([408, 425, 429, 500, 502, 503, 504]),
      sA = new Set([429, 503]);
    let pA = 0,
      MA = 0;
    var KA = class extends Error {};
    var QA = class extends mA {
      constructor(mm) {
        var Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im;
        super(), this.options = mm, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = dU, this.pendingCustomSends = 0, this.getNow = null !== (Hm = mm.getNow) && void 0 !== Hm ? Hm : Date.now, this.requestTimeoutMs = null !== (Um = mm.requestTimeoutMs) && void 0 !== Um ? Um : 1e4, this.compressionEnabled = null !== (dm = mm.requestCompression) && void 0 !== dm && dm && "undefined" !== typeof CompressionStream, mm.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new aA({
          bufferSize: null !== (xm = mm.bufferSize) && void 0 !== xm ? xm : 30,
          concurrency: null !== (Am = mm.concurrency) && void 0 !== Am ? Am : 5,
          retry: {
            maxAttempts: null !== (Dm = null === (Bm = mm.retry) || void 0 === Bm ? void 0 : Bm.maxAttempts) && void 0 !== Dm ? Dm : 3,
            initialBackoffMs: null !== (Pm = null !== (Lm = null === (Fm = mm.retry) || void 0 === Fm ? void 0 : Fm.initialBackoffMs) && void 0 !== Lm ? Lm : mm.defaultRateLimitBackoffMs) && void 0 !== Pm ? Pm : 1e3,
            maxBackoffMs: null !== (hm = null === (bm = mm.retry) || void 0 === bm ? void 0 : bm.maxBackoffMs) && void 0 !== hm ? hm : 3e4,
            backoffMultiplier: null !== (am = null === (km = mm.retry) || void 0 === km ? void 0 : km.backoffMultiplier) && void 0 !== am ? am : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Rm = mm.getRandom) && void 0 !== Rm ? Rm : Math.random,
          onRetry: (mm, Hm) => {
            this.logDebug(`Retrying failed request after ${mm}ms. Attempt ${Hm}.`)
          }
        }), this.customPromiseBuffer = RA({
          size: null !== (lm = mm.bufferSize) && void 0 !== lm ? lm : 30,
          concurrency: null !== (Im = mm.concurrency) && void 0 !== Im ? Im : 5
        }), this.defaultPromiseBuffer = {
          add: mm => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(mm);
            const Hm = this.deliveryQueue.reserve();
            if (!Hm) throw new Error("Task buffer full");
            return this.runBufferedTask(Hm, mm)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (mm => {
          mm.persisted && this.deliveryQueue.resume()
        })))
      }
      send(mm) {
        var Hm = this;
        return Wd((function*() {
          const Um = Hm.promiseBuffer;
          if (Um !== Hm.defaultPromiseBuffer || Um.add !== Hm.defaultBufferAdd) {
            Hm.pendingCustomSends++;
            try {
              yield Um.add((() => Hm.deliver(mm)))
            } catch (dm) {
              Hm.logError("Permanent delivery failure", {
                error: dm,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Hm.pendingCustomSends--
            }
          } else yield Hm.deliver(mm)
        }))()
      }
      runBufferedTask(mm, Hm) {
        return Wd((function*() {
          let Um;
          try {
            return yield mm.deliver(Wd((function*() {
              return Um = yield Hm(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Um
          } finally {
            mm.release()
          }
        }))()
      }
      deliver(mm) {
        var Hm = this;
        return Wd((function*() {
          const Um = Hm.deliveryQueue.reserve();
          if (Um) try {
            const dm = yield Hm.prepareRequest(mm), xm = yield Um.deliver(((mm, Um) => Hm.performAttempt(dm, mm, Um)));
            "terminal" === xm.kind && Hm.logError("retries-exhausted" === xm.reason ? "Delivery retries exhausted" : "Permanent delivery failure", hH(hH({}, xm.failure), {}, {
              reason: xm.reason,
              attempts: xm.attempts,
              elapsedTimeMs: xm.elapsedTimeMs
            }))
          } catch (dm) {
            Hm.logError("Permanent delivery failure", {
              error: dm,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Um.release()
          } else Hm.logError("Permanent delivery failure", {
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
        var Hm = this;
        return Wd((function*() {
          var Um, dm;
          const xm = xA(mm),
            Am = null === (Um = xm.meta.session) || void 0 === Um ? void 0 : Um.id,
            Dm = JSON.stringify(xm),
            Bm = null !== (dm = Hm.options.requestOptions) && void 0 !== dm ? dm : {},
            {
              headers: Pm = {}
            } = Bm,
            Lm = kA(Bm, lA),
            {
              keepalive: Fm,
              signal: hm
            } = Lm,
            bm = kA(Lm, IA),
            am = {};
          for (const [mm, Hm] of Object.entries(Pm)) am[mm] = "function" === typeof Hm ? yield Hm(): Hm;
          let km = Dm,
            Rm = function(mm) {
              return "undefined" === typeof TextEncoder ? mm.length : (new TextEncoder).encode(mm).byteLength
            }(Dm);
          const lm = {};
          return Hm.compressionEnabled && (km = yield Hm.compress(Dm), Rm = km.size, lm["Content-Encoding"] = "gzip"), {
            bodySize: Rm,
            sessionId: Am,
            requestInit: hH({
              method: "POST",
              headers: hH(hH(hH(hH(hH({
                "Content-Type": "application/json"
              }, lm), am), Hm.options.apiKey ? {
                "x-api-key": Hm.options.apiKey
              } : {}), Am ? {
                "x-faro-session-id": Am
              } : {}), {}, {
                "Idempotency-Key": NH(20)
              }),
              body: km
            }, bm)
          }
        }))()
      }
      performAttempt(mm, Hm, Um) {
        var dm = this;
        return Wd((function*() {
          var xm;
          const Am = null === (xm = dm.options.requestOptions) || void 0 === xm ? void 0 : xm.signal;
          if (null === Am || void 0 === Am ? void 0 : Am.aborted) return {
            kind: "terminal",
            failure: {
              error: Am.reason
            },
            attemptsMade: 0
          };
          let Dm = 0;
          try {
            var Bm;
            const xm = yield dm.fetchWithKeepaliveFallback(mm.requestInit, mm.bodySize, !!Um || (null === (Bm = dm.options.requestOptions) || void 0 === Bm ? void 0 : Bm.keepalive), Hm, (() => Dm++));
            if (dm.handleResponse(xm, mm.sessionId), xm.status >= 200 && xm.status < 300) return {
              kind: "success",
              attemptsMade: Dm
            };
            const Am = {
              status: xm.status
            };
            return !NA.has(xm.status) || Um ? {
              kind: "terminal",
              failure: Am,
              attemptsMade: Dm
            } : {
              kind: "retry",
              failure: Am,
              attemptsMade: Dm,
              retryAfterMs: sA.has(xm.status) ? dm.getRetryAfterDelayMs(xm) : void 0
            }
          } catch (Pm) {
            const mm = {
              error: Pm
            };
            return (null === Am || void 0 === Am ? void 0 : Am.aborted) || !dm.isFetchNetworkError(Pm) || Um ? {
              kind: "terminal",
              failure: mm,
              attemptsMade: Dm
            } : {
              kind: "retry",
              failure: mm,
              attemptsMade: Dm
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(mm, Hm, Um, dm, xm) {
        var Am = this;
        return Wd((function*() {
          const Dm = Am.getNow(),
            Bm = Am.reserveKeepalive(Hm, Um);
          try {
            return yield Am.fetchWithTimeout(hH(hH({}, mm), {}, {
              keepalive: Bm.keepalive
            }), Am.requestTimeoutMs, xm)
          } catch (Lm) {
            var Pm;
            if (Bm.keepalive && dm > 1 && Am.isFetchNetworkError(Lm) && !(Lm instanceof KA) && !(null === (Pm = Am.options.requestOptions) || void 0 === Pm || null === (Pm = Pm.signal) || void 0 === Pm ? void 0 : Pm.aborted)) {
              Am.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Hm = Am.requestTimeoutMs - (Am.getNow() - Dm);
              return Am.fetchWithTimeout(hH(hH({}, mm), {}, {
                keepalive: !1
              }), Hm, xm)
            }
            throw Lm
          } finally {
            Bm.release()
          }
        }))()
      }
      fetchWithTimeout(mm, Hm, Um) {
        var dm = this;
        return Wd((function*() {
          var xm;
          const Am = null === (xm = dm.options.requestOptions) || void 0 === xm ? void 0 : xm.signal;
          if (dm.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Um(), fetch(dm.options.url, hH(hH({}, mm), {}, {
            signal: Am
          }));
          if (Hm <= 0) throw new KA("Request timed out");
          const Dm = new AbortController,
            Bm = () => Dm.abort(null === Am || void 0 === Am ? void 0 : Am.reason);
          null === Am || void 0 === Am || Am.addEventListener("abort", Bm, {
            once: !0
          });
          let Pm = !1;
          const Lm = setTimeout((() => {
            Pm = !0, Dm.abort()
          }), Hm);
          try {
            return Um(), yield fetch(dm.options.url, hH(hH({}, mm), {}, {
              signal: Dm.signal
            }))
          } catch (Fm) {
            if (Pm && !(null === Am || void 0 === Am ? void 0 : Am.aborted)) throw new KA("Request timed out");
            throw Fm
          } finally {
            clearTimeout(Lm), null === Am || void 0 === Am || Am.removeEventListener("abort", Bm)
          }
        }))()
      }
      getRetryAfterDelayMs(mm) {
        const Hm = mm.headers.get("Retry-After");
        if (!Hm) return;
        if (/^\d+$/.test(Hm)) {
          const mm = 1e3 * Number(Hm);
          return Number.isFinite(mm) ? mm : Number.POSITIVE_INFINITY
        }
        const Um = this.getNow(),
          dm = function(mm, Hm) {
            const Um = DA.exec(mm);
            if (Um) {
              const [, mm, Hm, dm, xm, Am, Dm, Bm] = Um;
              return bA({
                weekday: LA.indexOf(mm),
                day: Number(Hm),
                month: hA.indexOf(dm),
                year: Number(xm),
                hour: Number(Am),
                minute: Number(Dm),
                second: Number(Bm)
              })
            }
            const dm = BA.exec(mm);
            if (dm) {
              const [, mm, Um, Dm, Bm, Pm, Lm, Fm] = dm, hm = new Date(Hm);
              if (Number.isNaN(hm.getTime())) return;
              const bm = hm.getUTCFullYear();
              let am = 100 * Math.floor(bm / 100) + Number(Bm);
              am < bm && (am += 100);
              const km = hA.indexOf(Dm),
                Rm = {
                  month: km,
                  day: Number(Um),
                  hour: Number(Pm),
                  minute: Number(Lm),
                  second: Number(Fm),
                  millisecond: 0
                },
                lm = {
                  month: hm.getUTCMonth(),
                  day: hm.getUTCDate(),
                  hour: hm.getUTCHours(),
                  minute: hm.getUTCMinutes(),
                  second: hm.getUTCSeconds(),
                  millisecond: hm.getUTCMilliseconds()
                };
              return (am > bm + 50 || am === bm + 50 && (Am = lm, ((xm = Rm).month - Am.month || xm.day - Am.day || xm.hour - Am.hour || xm.minute - Am.minute || xm.second - Am.second || xm.millisecond - Am.millisecond) > 0)) && (am -= 100), bA({
                weekday: FA.indexOf(mm),
                day: Number(Um),
                month: km,
                year: am,
                hour: Number(Pm),
                minute: Number(Lm),
                second: Number(Fm)
              })
            }
            var xm, Am;
            const Dm = PA.exec(mm);
            if (!Dm) return;
            const [, Bm, Pm, Lm, Fm, hm, bm, am, km] = Dm;
            return bA({
              weekday: LA.indexOf(Bm),
              day: Number(null !== Lm && void 0 !== Lm ? Lm : Fm),
              month: hA.indexOf(Pm),
              year: Number(km),
              hour: Number(hm),
              minute: Number(bm),
              second: Number(am)
            })
          }(Hm, Um);
        return null == dm ? void 0 : Math.max(0, dm - Um)
      }
      reserveKeepalive(mm, Hm) {
        if (!1 === Hm || mm > 6e4 || pA + mm > 6e4 || MA >= 9) return {
          keepalive: !1,
          release: EH
        };
        pA += mm, MA++;
        let Um = !1;
        return {
          keepalive: !0,
          release: () => {
            Um || (Um = !0, pA -= mm, MA--)
          }
        }
      }
      handleResponse(mm, Hm) {
        202 === mm.status && "invalid" === mm.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Hm), mm.text().catch(EH)
      }
      isFetchNetworkError(mm) {
        return mm instanceof TypeError || mm instanceof KA || mm instanceof DOMException && "AbortError" === mm.name
      }
      compress(mm) {
        return Wd((function*() {
          const Hm = [],
            Um = new ReadableStream({
              start(Hm) {
                Hm.enqueue((new TextEncoder).encode(mm)), Hm.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: mm,
              value: dm
            } = yield Um.read();
            if (mm) return new Blob(Hm);
            Hm.push(dm)
          }
        }))()
      }
      extendFaroSession(mm, Hm, Um) {
        var dm, xm;
        const Am = mm.sessionTracking;
        if (!(null === Am || void 0 === Am ? void 0 : Am.enabled)) return void Hm("Session expired.");
        const {
          fetchUserSession: Dm,
          storeUserSession: Bm
        } = yH(Am), Pm = null === (dm = this.metas.value.session) || void 0 === dm ? void 0 : dm.id, Lm = null === (xm = Dm()) || void 0 === xm ? void 0 : xm.sessionId;
        Um && Um === Pm && Um === Lm ? (ZH({
          fetchUserSession: Dm,
          storeUserSession: Bm
        })({
          forceSessionExtend: !0
        }), Hm("Session expired; created new session.")) : Hm("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const qA = () => {
      const mm = window.k6;
      return {
        k6: hH({
          isK6Browser: !0
        }, (null === mm || void 0 === mm ? void 0 : mm.testRunId) && {
          testRunId: null === mm || void 0 === mm ? void 0 : mm.testRunId
        })
      }
    };
    let cA, vA;

    function XA() {
      let {
        generatePageId: mm,
        initialPageMeta: Hm
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Um = location.href;
        return jm(mm) && cA !== Um && (cA = Um, vA = mm(location)), {
          page: hH(hH({
            url: Um
          }, vA ? {
            id: vA
          } : {}), Hm)
        }
      }
    }

    function tA() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mU,
        Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Um = WH;
      return Hm > 0 && (Um.error = Hm >= 1 ? function() {
        for (var Hm = arguments.length, dm = new Array(Hm), xm = 0; xm < Hm; xm++) dm[xm] = arguments[xm];
        mm.error(`${Um.prefix}\n`, ...dm)
      } : EH, Um.warn = Hm >= 2 ? function() {
        for (var Hm = arguments.length, dm = new Array(Hm), xm = 0; xm < Hm; xm++) dm[xm] = arguments[xm];
        mm.warn(`${Um.prefix}\n`, ...dm)
      } : EH, Um.info = Hm >= 3 ? function() {
        for (var Hm = arguments.length, dm = new Array(Hm), xm = 0; xm < Hm; xm++) dm[xm] = arguments[xm];
        mm.info(`${Um.prefix}\n`, ...dm)
      } : EH, Um.debug = Hm >= 4 ? function() {
        for (var Hm = arguments.length, dm = new Array(Hm), xm = 0; xm < Hm; xm++) dm[xm] = arguments[xm];
        mm.debug(`${Um.prefix}\n`, ...dm)
      } : EH), Um
    }
    const jA = "faro",
      ZA = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      CA = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function nA(mm) {
      var Hm, Um, xm, Am, Dm, Bm;
      const Pm = [],
        Fm = tA(mm.unpatchedConsole, mm.internalLoggerLevel);
      mm.transports ? ((mm.url || mm.apiKey) && Fm.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Pm.push(...mm.transports)) : mm.url ? Pm.push(new QA({
        url: mm.url,
        apiKey: mm.apiKey,
        requestCompression: mm.requestCompression
      })) : Fm.error('either "url" or "transports" must be defined');
      const {
        dedupe: hm = !0,
        eventDomain: bm = dm,
        globalObjectKey: am = jA,
        instrumentations: km = Ex(),
        internalLoggerLevel: Rm = OH,
        isolate: lm = !1,
        logArgsSerializer: Im = CU,
        metas: Nm = zA(mm),
        paused: sm = !1,
        preventGlobalExposure: pm = !1,
        unpatchedConsole: Mm = mU,
        url: Km,
        experimental: Qm
      } = mm, qm = kA(mm, CA), cm = null !== (Hm = null === Qm || void 0 === Qm ? void 0 : Qm.trackNavigation) && void 0 !== Hm && Hm, Xm = {
        dataAttributeName: mx(null !== (Um = null === (xm = mm.userActionsInstrumentation) || void 0 === xm ? void 0 : xm.dataAttributeName) && void 0 !== Um ? Um : Gd),
        excludeItem: null === (Am = mm.userActionsInstrumentation) || void 0 === Am ? void 0 : Am.excludeItem,
        initialActivityTimeout: Hx(null === (Dm = mm.userActionsInstrumentation) || void 0 === Dm ? void 0 : Dm.initialActivityTimeout, 100, (mm => Fm.warn(mm)))
      };
      return hH(hH({}, qm), {}, {
        batching: hH(hH({}, ZA), mm.batching),
        dedupe: hm,
        globalObjectKey: am,
        instrumentations: oA(km, mm),
        internalLoggerLevel: Rm,
        isolate: lm,
        logArgsSerializer: Im,
        metas: Nm,
        parseStacktrace: lU,
        paused: sm,
        preventGlobalExposure: pm,
        transports: Pm,
        unpatchedConsole: Mm,
        eventDomain: bm,
        ignoreUrls: [...null !== (Bm = mm.ignoreUrls) && void 0 !== Bm ? Bm : [], ...Km ? [Km] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: hH(hH(hH({}, Lm), mm.sessionTracking), JA({
          trackGeolocation: mm.trackGeolocation,
          sessionTracking: mm.sessionTracking
        })),
        userActionsInstrumentation: Xm,
        experimental: {
          trackNavigation: cm
        }
      })
    }

    function oA(mm, Hm) {
      let {
        experimental: Um
      } = Hm;
      var dm;
      const xm = null !== (dm = null === Um || void 0 === Um ? void 0 : Um.trackNavigation) && void 0 !== dm && dm;
      return mm.filter((mm => !("@grafana/faro-web-sdk:instrumentation-navigation" === mm.name && !xm)))
    }

    function zA(mm) {
      var Hm, Um, dm;
      const {
        page: xm,
        generatePageId: Am
      } = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.pageTracking) && void 0 !== Hm ? Hm : {}, Dm = [Gx, wx, XA({
        generatePageId: Am,
        initialPageMeta: xm
      }), ...null !== (Um = mm.metas) && void 0 !== Um ? Um : [], ix];
      return tm(null === (dm = window) || void 0 === dm ? void 0 : dm.k6) ? [...Dm, qA] : Dm
    }

    function JA(mm) {
      let {
        trackGeolocation: Hm,
        sessionTracking: Um
      } = mm;
      var dm;
      const xm = {};
      return cm(Hm) && (xm.geoLocationTrackingEnabled = Hm), Om(xm) ? {} : {
        session: hH(hH({}, null !== (dm = null === Um || void 0 === Um ? void 0 : Um.session) && void 0 !== dm ? dm : {}), {}, {
          overrides: xm
        })
      }
    }
    const uA = new WeakSet;

    function TA(mm) {
      return uA.add(mm), mm
    }

    function eA(mm, Hm) {
      if (mm.capture) return TA(mm.capture(Hm));
      const Um = TA(mm.value);
      return null === Hm || void 0 === Hm || Hm(), Um
    }

    function SA(mm) {
      const Hm = `__faroBundleId_${mm}`,
        Um = null === Fm || void 0 === Fm ? void 0 : Fm[Hm];
      if ("string" === typeof Um && "" !== Um) return Um;
      const dm = "undefined" !== typeof window ? window[Hm] : void 0;
      return "string" === typeof dm && "" !== dm ? dm : void 0
    }

    function rA(mm) {
      var Hm, Um;
      const dm = mm.config.app.name,
        xm = dm ? function(mm) {
          return null === Fm || void 0 === Fm ? void 0 : Fm[`__faroGitHash_${mm}`]
        }(dm) : void 0,
        Am = {
          sdk: {
            version: dU,
            name: "faro"
          },
          app: iH({
            bundleId: dm && SA(dm)
          }, void 0 !== xm ? {
            gitHash: xm
          } : {})
        },
        Dm = null === (Hm = mm.config.sessionTracking) || void 0 === Hm ? void 0 : Hm.session;
      Dm && mm.api.setSession(Dm), mm.config.app && (Am.app = iH(iH({}, mm.config.app), Am.app)), mm.config.user && (Am.user = mm.config.user), mm.config.view && (Am.view = mm.config.view), mm.metas.add(Am, ...null !== (Um = mm.config.metas) && void 0 !== Um ? Um : [])
    }
    var gA = class {
      constructor(mm, Hm) {
        var Um, dm;
        this.signalBuffer = [], this.itemLimit = null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.itemLimit) && void 0 !== Um ? Um : 50, this.sendTimeout = null !== (dm = null === Hm || void 0 === Hm ? void 0 : Hm.sendTimeout) && void 0 !== dm ? dm : 250, this.paused = (null === Hm || void 0 === Hm ? void 0 : Hm.paused) || !1, this.sendFn = mm, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Hm = new Map;
        return mm.forEach((mm => {
          const Um = JSON.stringify(mm.meta);
          let dm = Hm.get(Um);
          dm = void 0 === dm ? [mm] : [...dm, mm], Hm.set(Um, dm)
        })), Array.from(Hm.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const mm = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(mm).forEach(this.sendFn)
        } catch (Hm) {
          throw this.signalBuffer = [...mm, ...this.signalBuffer], this.trimBufferToLimit(), Hm
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function yA(mm, Hm, Um, dm) {
      var xm;
      Hm.debug("Initializing transports");
      const Am = [];
      let Dm = [];
      const Bm = mm => {
        let Hm = mm;
        for (const dm of Dm) {
          const mm = Hm.map(dm).filter(Boolean);
          if (0 === mm.length) return [];
          Hm = EA(mm, Um)
        }
        return Hm
      };
      let Pm;
      (null === (xm = Um.batching) || void 0 === xm ? void 0 : xm.enabled) && (Pm = new gA((mm => {
        const Um = Bm(mm);
        if (0 !== Um.length)
          for (const dm of Am) Hm.debug(`Transporting item using ${dm.name}\n`, Um), dm.isBatched() && dm.send(Um)
      }), {
        sendTimeout: Um.batching.sendTimeout,
        itemLimit: Um.batching.itemLimit,
        paused: Um.paused
      }));
      return {
        add: function() {
          Hm.debug("Adding transports");
          for (var xm = arguments.length, Dm = new Array(xm), Bm = 0; Bm < xm; Bm++) Dm[Bm] = arguments[Bm];
          Dm.forEach((xm => {
            Hm.debug(`Adding "${xm.name}" transport`), Am.some((mm => mm === xm)) ? Hm.warn(`Transport ${xm.name} is already added`) : (xm.unpatchedConsole = mm, xm.internalLogger = Hm, xm.config = Um, xm.metas = dm, Am.push(xm))
          }))
        },
        addBeforeSendHooks: function() {
          Hm.debug("Adding beforeSendHooks\n", Dm);
          for (var mm = arguments.length, Um = new Array(mm), dm = 0; dm < mm; dm++) Um[dm] = arguments[dm];
          Um.forEach((mm => {
            mm && Dm.push(mm)
          }))
        },
        getBeforeSendHooks: () => [...Dm],
        execute: mm => {
          var xm;
          if (!Um.paused && rH(dm).shouldCapture()) {
            if (hm = mm.meta, !uA.has(hm)) {
              var Dm, Lm, Fm;
              const Hm = null === (Dm = dm.value.session) || void 0 === Dm ? void 0 : Dm.id,
                xm = eA(dm);
              if (Um.paused) return;
              const Am = iH({}, mm.meta);
              (null === (Lm = Am.session) || void 0 === Lm ? void 0 : Lm.id) === Hm && (null === (Fm = xm.session) || void 0 === Fm ? void 0 : Fm.id) !== Hm && (void 0 === xm.session ? delete Am.session : Am.session = xm.session), mm = iH(iH({}, mm), {}, {
                meta: TA(Am)
              })
            }
            var hm;
            (null === (xm = Um.batching) || void 0 === xm ? void 0 : xm.enabled) && (null === Pm || void 0 === Pm || Pm.addItem(mm)), (mm => {
              var dm;
              if ((null === (dm = Um.batching) || void 0 === dm ? void 0 : dm.enabled) && Am.every((mm => mm.isBatched()))) return;
              const [xm] = Bm([mm]);
              if (void 0 !== xm)
                for (const Bm of Am) {
                  var Dm;
                  Hm.debug(`Transporting item using ${Bm.name}\n`, xm), Bm.isBatched() ? (null === (Dm = Um.batching) || void 0 === Dm ? void 0 : Dm.enabled) || Bm.send([xm]) : Bm.send(xm)
                }
            })(mm)
          }
        },
        isPaused: () => Um.paused,
        pause: () => {
          Hm.debug("Pausing transports"), null === Pm || void 0 === Pm || Pm.pause(), Um.paused = !0
        },
        remove: function() {
          Hm.debug("Removing transports");
          for (var mm = arguments.length, Um = new Array(mm), dm = 0; dm < mm; dm++) Um[dm] = arguments[dm];
          Um.forEach((mm => {
            Hm.debug(`Removing "${mm.name}" transport`);
            const Um = Am.indexOf(mm); - 1 !== Um ? Am.splice(Um, 1) : Hm.warn(`Transport "${mm.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var mm = arguments.length, Um = new Array(mm), dm = 0; dm < mm; dm++) Um[dm] = arguments[dm];
          Hm.debug("Removing beforeSendHooks"), Dm = Dm.filter((mm => !Um.includes(mm)))
        },
        get transports() {
          return [...Am]
        },
        unpause: () => {
          Hm.debug("Unpausing transports"), null === Pm || void 0 === Pm || Pm.start(), Um.paused = !1
        }
      }
    }

    function EA(mm, Hm) {
      if (Hm.preserveOriginalError)
        for (const Um of mm) "exception" === Um.type && delete Um.payload.originalError;
      return mm
    }
    let VA = mU;

    function WA(mm) {
      var Hm;
      return VA = null !== (Hm = mm.unpatchedConsole) && void 0 !== Hm ? Hm : VA, VA
    }
    let OA, fA = WH;

    function GA(mm, Hm) {
      return fA = tA(mm, Hm.internalLoggerLevel), fA
    }

    function wA(mm) {
      let {
        internalLogger: Hm,
        config: Um,
        metas: dm,
        transports: xm,
        tracesApi: Am,
        userActionsApi: Dm
      } = mm;
      var Bm;
      Hm.debug("Initializing exceptions API");
      let Pm = null;
      OA = null !== (Bm = Um.parseStacktrace) && void 0 !== Bm ? Bm : OA;
      const Lm = mm => {
          Hm.debug("Changing stacktrace parser"), OA = null !== mm && void 0 !== mm ? mm : OA
        },
        {
          ignoreErrors: Fm = [],
          preserveOriginalError: hm
        } = Um;
      return Lm(Um.parseStacktrace), {
        changeStacktraceParser: Lm,
        getStacktraceParser: () => OA,
        pushError: function(mm) {
          let {
            skipDedupe: Bm,
            stackFrames: Lm,
            type: bm,
            context: am,
            spanContext: km,
            timestampOverwriteMs: Rm,
            originalError: lm,
            fingerprint: Im,
            fatal: Nm
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(mm, Hm) {
              const {
                message: Um,
                name: dm,
                stack: xm
              } = Hm;
              return Am = mm, Dm = Um + " " + dm + " " + xm, Am.some((mm => Km(mm) ? Dm.includes(mm) : !!Dm.match(mm)));
              var Am, Dm
            }(Fm, null !== lm && void 0 !== lm ? lm : mm)) try {
            var sm, pm;
            if (!rH(dm).shouldCapture()) return;
            const Fm = uH(iH(iH({}, function(mm) {
                let Hm = mm.cause;
                Tm(Hm) ? Hm = mm.cause.toString() : null !== Hm && (tm(mm.cause) || Zm(mm.cause)) ? Hm = JH(mm.cause) : null != Hm && (Hm = mm.cause.toString());
                return null == Hm ? {} : {
                  cause: Hm
                }
              }(null !== lm && void 0 !== lm ? lm : mm)), null !== am && void 0 !== am ? am : {})),
              Km = iH(iH(iH(iH({
                type: bm || mm.name || "Error",
                value: mm.message,
                timestamp: Rm ? lH(Rm) : RH(),
                trace: km ? {
                  trace_id: km.traceId,
                  span_id: km.spanId
                } : Am.getTraceContext()
              }, Om(Fm) ? {} : {
                context: Fm
              }), hm ? {
                originalError: lm
              } : {}), Im ? {
                fingerprint: Im
              } : {}), void 0 !== Nm ? {
                fatal: Nm
              } : {});
            Lm = null !== (sm = Lm) && void 0 !== sm ? sm : mm.stack ? null === OA || void 0 === OA ? void 0 : OA(mm).frames : void 0, (null === Lm || void 0 === Lm ? void 0 : Lm.length) && (Km.stacktrace = {
              frames: Lm
            });
            const Qm = {
              type: Km.type,
              value: Km.value,
              stacktrace: Km.stacktrace,
              context: Km.context,
              fingerprint: Km.fingerprint,
              fatal: null !== (pm = Km.fatal) && void 0 !== pm && pm
            };
            if (!Bm && Um.dedupe && !Mm(Pm) && sH(Qm, Pm)) return void Hm.debug("Skipping error push because it is the same as the last one\n", Km);
            const qm = Pm,
              cm = eA(dm);
            if (Pm !== qm && !Bm && Um.dedupe && sH(Qm, Pm)) return;
            Pm = Qm;
            const Xm = {
              meta: cm,
              payload: Km,
              type: "exception"
            };
            Hm.debug("Pushing exception\n", Xm), cx(Dm.getActiveUserAction(), Xm) || xm.execute(Xm)
          } catch (Qm) {
            Hm.error("Error pushing event", Qm)
          }
        }
      }
    }

    function YA(mm, Hm, Um, dm, xm) {
      Hm.debug("Initializing API");
      let Am = null;
      const Dm = function(mm) {
          let {
            transports: Hm,
            internalLogger: Um,
            config: dm,
            pushEvent: xm
          } = mm;
          var Am;
          const Dm = null === (Am = dm.userActionsInstrumentation) || void 0 === Am ? void 0 : Am.excludeItem;
          let Bm;
          const Pm = () => Bm;
          return {
            startUserAction: (mm, dm, Am) => {
              if (void 0 === Pm()) {
                const Um = new Qx({
                  name: mm,
                  transports: Hm,
                  attributes: dm,
                  trigger: (null === Am || void 0 === Am ? void 0 : Am.triggerName) || "faroApiCall",
                  importance: (null === Am || void 0 === Am ? void 0 : Am.importance) || Mx.Normal,
                  trackUserActionsExcludeItem: Dm,
                  pushEvent: xm
                });
                return Um.filter((mm => [3, 2].includes(mm))).first().subscribe((() => {
                  Bm = void 0
                })), qx.notify({
                  type: px,
                  userAction: Um,
                  initialActivityTimeout: null === Am || void 0 === Am ? void 0 : Am.initialActivityTimeout
                }), Bm = Um, Bm
              }
              Um.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Pm
          }
        }({
          transports: xm,
          config: Um,
          internalLogger: Hm,
          pushEvent: (mm, Um, dm, xm) => {
            Am ? Am(mm, Um, dm, xm) : Hm.warn("pushEventImpl is not initialized. Event dropped:", {
              name: mm,
              attributes: Um,
              domain: dm,
              options: xm
            })
          }
        }),
        Bm = function(mm, Hm, Um, dm, xm) {
          let Am;
          return Hm.debug("Initializing traces API"), {
            getOTEL: () => Am,
            getTraceContext: () => {
              const mm = null === Am || void 0 === Am ? void 0 : Am.trace.getSpanContext(Am.context.active());
              return mm ? {
                trace_id: mm.traceId,
                span_id: mm.spanId
              } : void 0
            },
            initOTEL: (mm, Um) => {
              Hm.debug("Initializing OpenTelemetry"), Am = {
                trace: mm,
                context: Um
              }
            },
            isOTELInitialized: () => !!Am,
            pushTraces: mm => {
              try {
                if (!rH(dm).shouldCapture()) return;
                const Um = {
                  type: "trace",
                  payload: mm,
                  meta: eA(dm)
                };
                Hm.debug("Pushing trace\n", Um), xm.execute(Um)
              } catch (Um) {
                Hm.error("Error pushing trace\n", Um)
              }
            }
          }
        }(0, Hm, 0, dm, xm),
        Pm = {
          unpatchedConsole: mm,
          internalLogger: Hm,
          userActionsApi: Dm,
          config: Um,
          metas: dm,
          transports: xm,
          tracesApi: Bm
        },
        Lm = function(mm) {
          let {
            internalLogger: Hm,
            config: Um,
            metas: dm,
            transports: xm,
            tracesApi: Am,
            userActionsApi: Dm
          } = mm, Bm = null;
          return {
            pushEvent: function(mm, Pm, Lm) {
              let {
                skipDedupe: Fm,
                spanContext: hm,
                timestampOverwriteMs: bm,
                customPayloadTransformer: am = mm => mm
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!rH(dm).shouldCapture()) return;
                const km = uH(Pm),
                  Rm = am({
                    name: mm,
                    domain: null !== Lm && void 0 !== Lm ? Lm : Um.eventDomain,
                    attributes: Om(km) ? void 0 : km,
                    timestamp: bm ? lH(bm) : RH(),
                    trace: hm ? {
                      trace_id: hm.traceId,
                      span_id: hm.spanId
                    } : Am.getTraceContext()
                  }),
                  lm = {
                    name: Rm.name,
                    attributes: Rm.attributes,
                    domain: Rm.domain
                  };
                if (!Fm && Um.dedupe && !Mm(Bm) && sH(lm, Bm)) return void Hm.debug("Skipping event push because it is the same as the last one\n", Rm);
                const Im = Bm,
                  Nm = eA(dm);
                if (Bm !== Im && !Fm && Um.dedupe && sH(lm, Bm)) return;
                Bm = lm;
                const sm = {
                  meta: Nm,
                  payload: Rm,
                  type: "event"
                };
                Hm.debug("Pushing event\n", sm), cx(Dm.getActiveUserAction(), sm) || xm.execute(sm)
              } catch (km) {
                Hm.error("Error pushing event", km)
              }
            }
          }
        }(Pm);
      return Am = Lm.pushEvent, iH(iH(iH(iH(iH(iH(iH({}, Bm), wA(Pm)), function(mm) {
        let Hm, Um, dm, xm, {
          internalLogger: Am,
          metas: Dm
        } = mm;
        Am.debug("Initializing meta API");
        const Bm = mm => {
            Um && Dm.remove(Um), Um = {
              user: mm
            }, Dm.add(Um)
          },
          Pm = (mm, Um) => {
            var dm;
            const xm = null === Um || void 0 === Um ? void 0 : Um.overrides,
              Am = xm ? {
                overrides: iH(iH({}, null === Hm || void 0 === Hm || null === (dm = Hm.session) || void 0 === dm ? void 0 : dm.overrides), xm)
              } : {};
            Hm && Dm.remove(Hm), Hm = {
              session: iH(iH({}, Om(mm) ? void 0 : mm), Am)
            }, Dm.add(Hm)
          },
          Lm = (mm, Hm) => {
            rH(Dm).notifySessionUpdate({
              type: "replace",
              session: mm,
              overrides: null === Hm || void 0 === Hm ? void 0 : Hm.overrides
            }), Pm(mm, Hm)
          },
          Fm = () => Dm.value.session,
          hm = () => Dm.value.page;
        return {
          setUser: Bm,
          resetUser: Bm,
          setSession: Lm,
          resetSession: Lm,
          getSession: Fm,
          setView: (mm, Hm) => {
            var Um;
            if ((null === Hm || void 0 === Hm ? void 0 : Hm.overrides) && (rH(Dm).notifySessionUpdate({
                type: "overrides",
                overrides: Hm.overrides
              }), Pm(Fm(), {
                overrides: Hm.overrides
              })), (null === dm || void 0 === dm || null === (Um = dm.view) || void 0 === Um ? void 0 : Um.name) === (null === mm || void 0 === mm ? void 0 : mm.name)) return;
            const xm = dm;
            dm = {
              view: mm
            }, Dm.add(dm), xm && Dm.remove(xm)
          },
          getView: () => Dm.value.view,
          setPage: mm => {
            var Hm;
            const Um = Km(mm) ? iH(iH({}, null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.page) && void 0 !== Hm ? Hm : hm()), {}, {
              id: mm
            }) : mm;
            xm && Dm.remove(xm), xm = {
              page: Um
            }, Dm.add(xm)
          },
          getPage: hm
        }
      }(Pm)), function(mm) {
        let {
          internalLogger: Hm,
          config: Um,
          metas: dm,
          transports: xm,
          tracesApi: Am,
          userActionsApi: Dm
        } = mm;
        var Bm;
        Hm.debug("Initializing logs API");
        let Pm = null;
        const Lm = null !== (Bm = Um.logArgsSerializer) && void 0 !== Bm ? Bm : CU;
        return {
          pushLog: function(mm) {
            let {
              context: Bm,
              level: Fm,
              skipDedupe: hm,
              spanContext: bm,
              timestampOverwriteMs: am
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!rH(dm).shouldCapture()) return;
              const km = uH(Bm),
                Rm = {
                  message: Lm(mm),
                  level: null !== Fm && void 0 !== Fm ? Fm : "log",
                  context: Om(km) ? void 0 : km,
                  timestamp: am ? lH(am) : RH(),
                  trace: bm ? {
                    trace_id: bm.traceId,
                    span_id: bm.spanId
                  } : Am.getTraceContext()
                },
                lm = {
                  message: Rm.message,
                  level: Rm.level,
                  context: Rm.context
                };
              if (!hm && Um.dedupe && !Mm(Pm) && sH(lm, Pm)) return void Hm.debug("Skipping log push because it is the same as the last one\n", Rm);
              const Im = Pm,
                Nm = eA(dm);
              if (Pm !== Im && !hm && Um.dedupe && sH(lm, Pm)) return;
              Pm = lm;
              const sm = {
                type: "log",
                payload: Rm,
                meta: Nm
              };
              Hm.debug("Pushing log\n", sm), cx(Dm.getActiveUserAction(), sm) || xm.execute(sm)
            } catch (km) {
              Hm.error("Error pushing log\n", km)
            }
          }
        }
      }(Pm)), function(mm) {
        let {
          internalLogger: Hm,
          config: Um,
          metas: dm,
          transports: xm,
          tracesApi: Am,
          userActionsApi: Dm
        } = mm;
        Hm.debug("Initializing measurements API");
        let Bm = null;
        return {
          pushMeasurement: function(mm) {
            let {
              skipDedupe: Pm,
              context: Lm,
              spanContext: Fm,
              timestampOverwriteMs: hm
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!rH(dm).shouldCapture()) return;
              const bm = uH(Lm),
                am = iH(iH({}, mm), {}, {
                  trace: Fm ? {
                    trace_id: Fm.traceId,
                    span_id: Fm.spanId
                  } : Am.getTraceContext(),
                  timestamp: hm ? lH(hm) : RH(),
                  context: Om(bm) ? void 0 : bm
                }),
                km = {
                  type: am.type,
                  values: am.values,
                  context: am.context
                };
              if (!Pm && Um.dedupe && !Mm(Bm) && sH(km, Bm)) return void Hm.debug("Skipping measurement push because it is the same as the last one\n", am);
              const Rm = Bm,
                lm = eA(dm);
              if (Bm !== Rm && !Pm && Um.dedupe && sH(km, Bm)) return;
              Bm = km;
              const Im = {
                type: "measurement",
                payload: am,
                meta: lm
              };
              Hm.debug("Pushing measurement\n", Im), cx(Dm.getActiveUserAction(), Im) || xm.execute(Im)
            } catch (bm) {
              Hm.error("Error pushing measurement\n", bm)
            }
          }
        }
      }(Pm)), Lm), Dm)
    }

    function iA(mm) {
      const Hm = WA(mm),
        Um = GA(Hm, mm);
      if (km() && !mm.isolate) return void Um.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Um.debug("Initializing");
      const dm = function(mm, Hm) {
          let Um, dm = [],
            xm = [],
            Am = [],
            Dm = 0,
            Bm = 0;
          const Pm = () => dm.reduce(((mm, Hm) => Object.assign(mm, jm(Hm) ? Hm() : Hm)), {}),
            Lm = () => {
              if (xm.length) {
                const mm = Pm();
                xm.forEach((Hm => Hm(mm)))
              }
            };
          return {
            add: function() {
              for (var mm = arguments.length, Um = new Array(mm), xm = 0; xm < mm; xm++) Um[xm] = arguments[xm];
              Hm.debug("Adding metas\n", Um), dm.push(...Um), Lm()
            },
            remove: function() {
              for (var mm = arguments.length, Um = new Array(mm), xm = 0; xm < mm; xm++) Um[xm] = arguments[xm];
              Hm.debug("Removing metas\n", Um), dm = dm.filter((mm => !Um.includes(mm))), Lm()
            },
            addListener: mm => {
              Hm.debug("Adding metas listener\n", mm), xm.push(mm)
            },
            removeListener: mm => {
              Hm.debug("Removing metas listener\n", mm), xm = xm.filter((Hm => Hm !== mm))
            },
            capture: mm => {
              var Hm;
              const dm = void 0 !== Um,
                xm = null !== (Hm = Um) && void 0 !== Hm ? Hm : Am;
              dm || (Um = xm, Dm = 0, Bm = xm.length);
              try {
                for (; Dm < Bm;) {
                  const mm = xm[Dm++];
                  null === mm || void 0 === mm || mm()
                }
                const Hm = TA(Pm());
                return null === mm || void 0 === mm || mm(), Hm
              } finally {
                dm || (Um = void 0)
              }
            },
            addCaptureListener: mm => {
              Am.push(mm)
            },
            removeCaptureListener: mm => {
              Am = Am.filter((Hm => Hm !== mm))
            },
            get value() {
              return Pm()
            }
          }
        }(0, Um),
        xm = yA(Hm, Um, mm, dm),
        Am = YA(Hm, Um, mm, dm, xm),
        Dm = function(mm, Hm, Um, dm, xm, Am) {
          Hm.debug("Initializing instrumentations");
          const Dm = [];
          return {
            add: function() {
              Hm.debug("Adding instrumentations");
              for (var Bm = arguments.length, Pm = new Array(Bm), Lm = 0; Lm < Bm; Lm++) Pm[Lm] = arguments[Lm];
              Pm.forEach((Bm => {
                Hm.debug(`Adding "${Bm.name}" instrumentation`), Dm.some((mm => mm.name === Bm.name)) ? Hm.warn(`Instrumentation ${Bm.name} is already added`) : (Bm.unpatchedConsole = mm, Bm.internalLogger = Hm, Bm.config = Um, Bm.metas = dm, Bm.transports = xm, Bm.api = Am, Dm.push(Bm), Bm.initialize())
              }))
            },
            get instrumentations() {
              return [...Dm]
            },
            remove: function() {
              Hm.debug("Removing instrumentations");
              for (var mm = arguments.length, Um = new Array(mm), dm = 0; dm < mm; dm++) Um[dm] = arguments[dm];
              Um.forEach((mm => {
                var Um, dm;
                Hm.debug(`Removing "${mm.name}" instrumentation`);
                const xm = Dm.reduce(((Hm, Um, dm) => null === Hm && Um.name === mm.name ? dm : null), null);
                null !== xm ? (null === (Um = (dm = Dm[xm]).destroy) || void 0 === Um || Um.call(dm), Dm.splice(xm, 1)) : Hm.warn(`Instrumentation "${mm.name}" is not added`)
              }))
            }
          }
        }(Hm, Um, mm, dm, xm, Am),
        Bm = lm(Hm, Um, mm, dm, xm, Am, Dm);
      return rA(Bm),
        function(mm) {
          mm.transports.add(...mm.config.transports), mm.transports.addBeforeSendHooks(mm.config.beforeSend)
        }(Bm),
        function(mm) {
          mm.instrumentations.add(...mm.config.instrumentations)
        }(Bm), Bm
    }

    function mD(mm) {
      const Hm = nA(mm);
      if (Hm) return iA(Hm)
    }
  },
  11181: function(mm, Hm, Um) {
    var dm;
    ! function(xm, Am) {
      var Dm = "function",
        Bm = "undefined",
        Pm = "object",
        Lm = "string",
        Fm = "major",
        hm = "model",
        bm = "name",
        am = "type",
        km = "vendor",
        Rm = "version",
        lm = "architecture",
        Im = "console",
        Nm = "mobile",
        sm = "tablet",
        pm = "smarttv",
        Mm = "wearable",
        Km = "embedded",
        Qm = "Amazon",
        qm = "Apple",
        cm = "ASUS",
        Xm = "BlackBerry",
        tm = "Browser",
        jm = "Chrome",
        Zm = "Firefox",
        Cm = "Google",
        nm = "Honor",
        om = "Huawei",
        zm = "LG",
        Jm = "Microsoft",
        um = "Motorola",
        Tm = "Nvidia",
        em = "OnePlus",
        Sm = "Opera",
        rm = "OPPO",
        gm = "Samsung",
        ym = "Sharp",
        Em = "Sony",
        Vm = "Xiaomi",
        Wm = "Zebra",
        Om = "Facebook",
        fm = "Chromium OS",
        Gm = "Mac OS",
        wm = " Browser",
        Ym = function(mm) {
          for (var Hm = {}, Um = 0; Um < mm.length; Um++) Hm[mm[Um].toUpperCase()] = mm[Um];
          return Hm
        },
        im = function(mm, Hm) {
          return typeof mm === Lm && -1 !== mH(Hm).indexOf(mH(mm))
        },
        mH = function(mm) {
          return mm.toLowerCase()
        },
        HH = function(mm, Hm) {
          if (typeof mm === Lm) return mm = mm.replace(/^\s\s*/, ""), typeof Hm === Bm ? mm : mm.substring(0, 500)
        },
        UH = function(mm, Hm) {
          for (var Um, dm, xm, Bm, Lm, Fm, hm = 0; hm < Hm.length && !Lm;) {
            var bm = Hm[hm],
              am = Hm[hm + 1];
            for (Um = dm = 0; Um < bm.length && !Lm && bm[Um];)
              if (Lm = bm[Um++].exec(mm))
                for (xm = 0; xm < am.length; xm++) Fm = Lm[++dm], typeof(Bm = am[xm]) === Pm && Bm.length > 0 ? 2 === Bm.length ? typeof Bm[1] == Dm ? this[Bm[0]] = Bm[1].call(this, Fm) : this[Bm[0]] = Bm[1] : 3 === Bm.length ? typeof Bm[1] !== Dm || Bm[1].exec && Bm[1].test ? this[Bm[0]] = Fm ? Fm.replace(Bm[1], Bm[2]) : Am : this[Bm[0]] = Fm ? Bm[1].call(this, Fm, Bm[2]) : Am : 4 === Bm.length && (this[Bm[0]] = Fm ? Bm[3].call(this, Fm.replace(Bm[1], Bm[2])) : Am) : this[Bm] = Fm || Am;
            hm += 2
          }
        },
        dH = function(mm, Hm) {
          for (var Um in Hm)
            if (typeof Hm[Um] === Pm && Hm[Um].length > 0) {
              for (var dm = 0; dm < Hm[Um].length; dm++)
                if (im(Hm[Um][dm], mm)) return "?" === Um ? Am : Um
            } else if (im(Hm[Um], mm)) return "?" === Um ? Am : Um;
          return Hm.hasOwnProperty("*") ? Hm["*"] : mm
        },
        xH = {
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
        AH = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Rm, [bm, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Rm, [bm, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [bm, Rm],
            [/opios[\/ ]+([\w\.]+)/i],
            [Rm, [bm, Sm + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Rm, [bm, Sm + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Rm, [bm, Sm]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Rm, [bm, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Rm, [bm, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [bm, Rm],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Rm, [bm, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Rm, [bm, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Rm, [bm, "UC" + tm]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Rm, [bm, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Rm, [bm, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Rm, [bm, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Rm, [bm, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Rm, [bm, "Smart Lenovo " + tm]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [bm, /(.+)/, "$1 Secure " + tm], Rm
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Rm, [bm, Zm + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Rm, [bm, Sm + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Rm, [bm, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Rm, [bm, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Rm, [bm, Sm + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Rm, [bm, "MIUI" + wm]],
            [/fxios\/([\w\.-]+)/i],
            [Rm, [bm, Zm]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Rm, [bm, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [bm, /(.+)/, "$1Browser"], Rm
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [bm, /(.+)/, "$1" + wm], Rm
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Rm, [bm, gm + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Rm, [bm, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [bm, "Sogou Mobile"], Rm
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [bm, Rm],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [bm],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Rm, bm],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [bm, Om], Rm
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [bm, Rm],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Rm, [bm, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Rm, [bm, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Rm, [bm, jm + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [bm, jm + " WebView"], Rm
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Rm, [bm, "Android " + tm]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [bm, Rm],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Rm, [bm, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Rm, bm],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [bm, [Rm, dH, {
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
            [bm, Rm],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [bm, "Netscape"], Rm
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [bm, Rm],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Rm, [bm, Zm + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [bm, [Rm, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [bm, [Rm, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [lm, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [lm, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [lm, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [lm, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [lm, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [lm, /ower/, "", mH]
            ],
            [/ sun4\w[;\)]/i],
            [
              [lm, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [lm, mH]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [hm, [km, gm],
              [am, sm]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [hm, [km, gm],
              [am, Nm]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [hm, [km, qm],
              [am, Nm]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [hm, [km, qm],
              [am, sm]
            ],
            [/(macintosh);/i],
            [hm, [km, qm]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [hm, [km, ym],
              [am, Nm]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [hm, [km, nm],
              [am, sm]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [hm, [km, nm],
              [am, Nm]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [hm, [km, om],
              [am, sm]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [hm, [km, om],
              [am, Nm]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [hm, /_/g, " "],
              [km, Vm],
              [am, sm]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [hm, /_/g, " "],
              [km, Vm],
              [am, Nm]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [hm, [km, rm],
              [am, Nm]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [hm, [km, dH, {
                OnePlus: ["304", "403", "203"],
                "*": rm
              }],
              [am, sm]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [hm, [km, "Vivo"],
              [am, Nm]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [hm, [km, "Realme"],
              [am, Nm]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [hm, [km, um],
              [am, Nm]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [hm, [km, um],
              [am, sm]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [hm, [km, zm],
              [am, sm]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [hm, [km, zm],
              [am, Nm]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [hm, [km, "Lenovo"],
              [am, sm]
            ],
            [/(nokia) (t[12][01])/i],
            [km, hm, [am, sm]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [hm, /_/g, " "],
              [am, Nm],
              [km, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [hm, [km, Cm],
              [am, sm]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [hm, [km, Cm],
              [am, Nm]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [hm, [km, Em],
              [am, Nm]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [hm, "Xperia Tablet"],
              [km, Em],
              [am, sm]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [hm, [km, em],
              [am, Nm]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [hm, [km, Qm],
              [am, sm]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [hm, /(.+)/g, "Fire Phone $1"],
              [km, Qm],
              [am, Nm]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [hm, km, [am, sm]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [hm, [km, Xm],
              [am, Nm]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [hm, [km, cm],
              [am, sm]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [hm, [km, cm],
              [am, Nm]
            ],
            [/(nexus 9)/i],
            [hm, [km, "HTC"],
              [am, sm]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [km, [hm, /_/g, " "],
              [am, Nm]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [hm, [km, "TCL"],
              [am, sm]
            ],
            [/(itel) ((\w+))/i],
            [
              [km, mH], hm, [am, dH, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [hm, [km, "Acer"],
              [am, sm]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [hm, [km, "Meizu"],
              [am, Nm]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [hm, [km, "Ulefone"],
              [am, Nm]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [hm, [km, "Energizer"],
              [am, Nm]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [hm, [km, "Cat"],
              [am, Nm]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [hm, [km, "Smartfren"],
              [am, Nm]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [hm, [km, "Nothing"],
              [am, Nm]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [hm, [km, "Archos"],
              [am, sm]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [hm, [km, "Archos"],
              [am, Nm]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [km, hm, [am, sm]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [km, hm, [am, Nm]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [km, hm, [am, sm]],
            [/(surface duo)/i],
            [hm, [km, Jm],
              [am, sm]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [hm, [km, "Fairphone"],
              [am, Nm]
            ],
            [/(u304aa)/i],
            [hm, [km, "AT&T"],
              [am, Nm]
            ],
            [/\bsie-(\w*)/i],
            [hm, [km, "Siemens"],
              [am, Nm]
            ],
            [/\b(rct\w+) b/i],
            [hm, [km, "RCA"],
              [am, sm]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [hm, [km, "Dell"],
              [am, sm]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [hm, [km, "Verizon"],
              [am, sm]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [hm, [km, "Barnes & Noble"],
              [am, sm]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [hm, [km, "NuVision"],
              [am, sm]
            ],
            [/\b(k88) b/i],
            [hm, [km, "ZTE"],
              [am, sm]
            ],
            [/\b(nx\d{3}j) b/i],
            [hm, [km, "ZTE"],
              [am, Nm]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [hm, [km, "Swiss"],
              [am, Nm]
            ],
            [/\b(zur\d{3}) b/i],
            [hm, [km, "Swiss"],
              [am, sm]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [hm, [km, "Zeki"],
              [am, sm]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [km, "Dragon Touch"], hm, [am, sm]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [hm, [km, "Insignia"],
              [am, sm]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [hm, [km, "NextBook"],
              [am, sm]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [km, "Voice"], hm, [am, Nm]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [km, "LvTel"], hm, [am, Nm]
            ],
            [/\b(ph-1) /i],
            [hm, [km, "Essential"],
              [am, Nm]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [hm, [km, "Envizen"],
              [am, sm]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [hm, [km, "MachSpeed"],
              [am, sm]
            ],
            [/\btu_(1491) b/i],
            [hm, [km, "Rotor"],
              [am, sm]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [hm, [km, Tm],
              [am, sm]
            ],
            [/(sprint) (\w+)/i],
            [km, hm, [am, Nm]],
            [/(kin\.[onetw]{3})/i],
            [
              [hm, /\./g, " "],
              [km, Jm],
              [am, Nm]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [hm, [km, Wm],
              [am, sm]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [hm, [km, Wm],
              [am, Nm]
            ],
            [/smart-tv.+(samsung)/i],
            [km, [am, pm]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [hm, /^/, "SmartTV"],
              [km, gm],
              [am, pm]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [km, zm],
              [am, pm]
            ],
            [/(apple) ?tv/i],
            [km, [hm, qm + " TV"],
              [am, pm]
            ],
            [/crkey/i],
            [
              [hm, jm + "cast"],
              [km, Cm],
              [am, pm]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [hm, [km, Qm],
              [am, pm]
            ],
            [/(shield \w+ tv)/i],
            [hm, [km, Tm],
              [am, pm]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [hm, [km, ym],
              [am, pm]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [hm, [km, Em],
              [am, pm]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [hm, [km, Vm],
              [am, pm]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [km, hm, [am, pm]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [km, HH],
              [hm, HH],
              [am, pm]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [hm, [am, pm]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [am, pm]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [km, hm, [am, Im]],
            [/droid.+; (shield)( bui|\))/i],
            [hm, [km, Tm],
              [am, Im]
            ],
            [/(playstation \w+)/i],
            [hm, [km, Em],
              [am, Im]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [hm, [km, Jm],
              [am, Im]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [hm, [km, gm],
              [am, Mm]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [km, hm, [am, Mm]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [hm, [km, rm],
              [am, Mm]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [hm, [km, qm],
              [am, Mm]
            ],
            [/(opwwe\d{3})/i],
            [hm, [km, em],
              [am, Mm]
            ],
            [/(moto 360)/i],
            [hm, [km, um],
              [am, Mm]
            ],
            [/(smartwatch 3)/i],
            [hm, [km, Em],
              [am, Mm]
            ],
            [/(g watch r)/i],
            [hm, [km, zm],
              [am, Mm]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [hm, [km, Wm],
              [am, Mm]
            ],
            [/droid.+; (glass) \d/i],
            [hm, [km, Cm],
              [am, Mm]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [km, hm, [am, Mm]],
            [/; (quest( \d| pro)?)/i],
            [hm, [km, Om],
              [am, Mm]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [km, [am, Km]],
            [/(aeobc)\b/i],
            [hm, [km, Qm],
              [am, Km]
            ],
            [/(homepod).+mac os/i],
            [hm, [km, qm],
              [am, Km]
            ],
            [/windows iot/i],
            [
              [am, Km]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [hm, [am, Nm]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [hm, [am, sm]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [am, sm]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [am, Nm]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [hm, [km, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Rm, [bm, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [bm, Rm],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Rm, [bm, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [bm, Rm],
            [/ladybird\//i],
            [
              [bm, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Rm, bm]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [bm, Rm],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [bm, [Rm, dH, xH]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Rm, dH, xH],
              [bm, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Rm, /_/g, "."],
              [bm, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [bm, Gm],
              [Rm, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Rm, bm],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [bm, /(.+)/, "$1 Touch"], Rm
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [bm, Rm],
            [/\(bb(10);/i],
            [Rm, [bm, Xm]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Rm, [bm, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Rm, [bm, Zm + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Rm, [bm, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Rm, [bm, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Rm, [bm, jm + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [bm, fm], Rm
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [bm, Rm],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [bm, "Solaris"], Rm
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [bm, Rm]
          ]
        },
        DH = function(mm, Hm) {
          if (typeof mm === Pm && (Hm = mm, mm = Am), !(this instanceof DH)) return new DH(mm, Hm).getResult();
          var Um = typeof xm !== Bm && xm.navigator ? xm.navigator : Am,
            dm = mm || (Um && Um.userAgent ? Um.userAgent : ""),
            Im = Um && Um.userAgentData ? Um.userAgentData : Am,
            pm = Hm ? function(mm, Hm) {
              var Um = {};
              for (var dm in mm) Hm[dm] && Hm[dm].length % 2 === 0 ? Um[dm] = Hm[dm].concat(mm[dm]) : Um[dm] = mm[dm];
              return Um
            }(AH, Hm) : AH,
            Mm = Um && Um.userAgent == dm;
          return this.getBrowser = function() {
            var mm, Hm = {};
            return Hm[bm] = Am, Hm[Rm] = Am, UH.call(Hm, dm, pm.browser), Hm[Fm] = typeof(mm = Hm[Rm]) === Lm ? mm.replace(/[^\d\.]/g, "").split(".")[0] : Am, Mm && Um && Um.brave && typeof Um.brave.isBrave == Dm && (Hm[bm] = "Brave"), Hm
          }, this.getCPU = function() {
            var mm = {};
            return mm[lm] = Am, UH.call(mm, dm, pm.cpu), mm
          }, this.getDevice = function() {
            var mm = {};
            return mm[km] = Am, mm[hm] = Am, mm[am] = Am, UH.call(mm, dm, pm.device), Mm && !mm[am] && Im && Im.mobile && (mm[am] = Nm), Mm && "Macintosh" == mm[hm] && Um && typeof Um.standalone !== Bm && Um.maxTouchPoints && Um.maxTouchPoints > 2 && (mm[hm] = "iPad", mm[am] = sm), mm
          }, this.JR = function() {
            var mm = {};
            return mm[bm] = Am, mm[Rm] = Am, UH.call(mm, dm, pm.engine), mm
          }, this.getOS = function() {
            var mm = {};
            return mm[bm] = Am, mm[Rm] = Am, UH.call(mm, dm, pm.os), Mm && !mm[bm] && Im && Im.platform && "Unknown" != Im.platform && (mm[bm] = Im.platform.replace(/chrome os/i, fm).replace(/macos/i, Gm)), mm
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
            return dm
          }, this.setUA = function(mm) {
            return dm = typeof mm === Lm && mm.length > 500 ? HH(mm, 500) : mm, this
          }, this.setUA(dm), this
        };
      DH.VERSION = "1.0.41", DH.BROWSER = Ym([bm, Rm, Fm]), DH.CPU = Ym([lm]), DH.DEVICE = Ym([hm, km, am, Im, Nm, pm, sm, Mm, Km]), DH.ENGINE = DH.OS = Ym([bm, Rm]), typeof Hm !== Bm ? (mm.exports && (Hm = mm.exports = DH), Hm.UAParser = DH) : Um.amdO ? (dm = function() {
        return DH
      }.call(Hm, Um, Hm, mm)) === Am || (mm.exports = dm) : typeof xm !== Bm && (xm.UAParser = DH);
      var BH = typeof xm !== Bm && (xm.jQuery || xm.Zepto);
      if (BH && !BH.ua) {
        var PH = new DH;
        BH.ua = PH.getResult(), BH.ua.get = function() {
          return PH.getUA()
        }, BH.ua.set = function(mm) {
          PH.setUA(mm);
          var Hm = PH.getResult();
          for (var Um in Hm) BH.ua[Um] = Hm[Um]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);