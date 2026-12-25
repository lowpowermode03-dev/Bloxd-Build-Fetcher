/*! For license information please see bh5xp.341.be823c7e.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
  43954: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      getAnalytics: () => Hr,
      getGoogleAnalyticsClientId: () => Rr,
      initializeAnalytics: () => vr,
      isSupported: () => Ir,
      logEvent: () => kB,
      setAnalyticsCollectionEnabled: () => rB,
      setConsent: () => SB,
      setCurrentScreen: () => Gr,
      setDefaultEventParameters: () => BB,
      setUserId: () => Er,
      setUserProperties: () => tB,
      settings: () => or
    });
    var kt = Bt(43923),
      St = Bt(43945),
      Nt = Bt(43936),
      gt = Bt(43932);
    let Lt, Yt;
    const Dt = new WeakMap,
      dt = new WeakMap,
      xt = new WeakMap,
      nt = new WeakMap,
      Ut = new WeakMap;
    let Mt = {
      get(tt, rt, Bt) {
        if (tt instanceof IDBTransaction) {
          if ("done" === rt) return dt.get(tt);
          if ("objectStoreNames" === rt) return tt.objectStoreNames || xt.get(tt);
          if ("store" === rt) return Bt.objectStoreNames[1] ? void 0 : Bt.objectStore(Bt.objectStoreNames[0])
        }
        return ft(tt[rt])
      },
      set: (tt, rt, Bt) => (tt[rt] = Bt, !0),
      has: (tt, rt) => tt instanceof IDBTransaction && ("done" === rt || "store" === rt) || rt in tt
    };

    function it(tt) {
      return tt !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Yt || (Yt = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(tt) ? function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return tt.apply(Kt(this), Bt), ft(Dt.get(this))
      } : function() {
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        return ft(tt.apply(Kt(this), Bt))
      } : function(rt) {
        for (var Bt = arguments.length, kt = new Array(Bt > 1 ? Bt - 1 : 0), St = 1; St < Bt; St++) kt[St - 1] = arguments[St];
        const Nt = tt.call(Kt(this), rt, ...kt);
        return xt.set(Nt, rt.sort ? rt.sort() : [rt]), ft(Nt)
      }
    }

    function Wt(tt) {
      return "function" === typeof tt ? it(tt) : (tt instanceof IDBTransaction && function(tt) {
        if (dt.has(tt)) return;
        const rt = new Promise(((rt, Bt) => {
          const kt = () => {
              tt.removeEventListener("complete", St), tt.removeEventListener("error", Nt), tt.removeEventListener("abort", Nt)
            },
            St = () => {
              rt(), kt()
            },
            Nt = () => {
              Bt(tt.error || new DOMException("AbortError", "AbortError")), kt()
            };
          tt.addEventListener("complete", St), tt.addEventListener("error", Nt), tt.addEventListener("abort", Nt)
        }));
        dt.set(tt, rt)
      }(tt), rt = tt, (Lt || (Lt = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((tt => rt instanceof tt)) ? new Proxy(tt, Mt) : tt);
      var rt
    }

    function ft(tt) {
      if (tt instanceof IDBRequest) return function(tt) {
        const rt = new Promise(((rt, Bt) => {
          const kt = () => {
              tt.removeEventListener("success", St), tt.removeEventListener("error", Nt)
            },
            St = () => {
              rt(ft(tt.result)), kt()
            },
            Nt = () => {
              Bt(tt.error), kt()
            };
          tt.addEventListener("success", St), tt.addEventListener("error", Nt)
        }));
        return rt.then((rt => {
          rt instanceof IDBCursor && Dt.set(rt, tt)
        })).catch((() => {})), Ut.set(rt, tt), rt
      }(tt);
      if (nt.has(tt)) return nt.get(tt);
      const rt = Wt(tt);
      return rt !== tt && (nt.set(tt, rt), Ut.set(rt, tt)), rt
    }
    const Kt = tt => Ut.get(tt);
    const Zt = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Xt = ["put", "add", "delete", "clear"],
      Qt = new Map;

    function wt(tt, rt) {
      if (!(tt instanceof IDBDatabase) || rt in tt || "string" !== typeof rt) return;
      if (Qt.get(rt)) return Qt.get(rt);
      const Bt = rt.replace(/FromIndex$/, ""),
        kt = rt !== Bt,
        St = Xt.includes(Bt);
      if (!(Bt in (kt ? IDBIndex : IDBObjectStore).prototype) || !St && !Zt.includes(Bt)) return;
      const Nt = async function(tt) {
        const rt = this.transaction(tt, St ? "readwrite" : "readonly");
        let Nt = rt.store;
        for (var gt = arguments.length, Lt = new Array(gt > 1 ? gt - 1 : 0), Yt = 1; Yt < gt; Yt++) Lt[Yt - 1] = arguments[Yt];
        return kt && (Nt = Nt.index(Lt.shift())), (await Promise.all([Nt[Bt](...Lt), St && rt.done]))[0]
      };
      return Qt.set(rt, Nt), Nt
    }
    Mt = (tt => ({
      ...tt,
      get: (rt, Bt, kt) => wt(rt, Bt) || tt.get(rt, Bt, kt),
      has: (rt, Bt) => !!wt(rt, Bt) || tt.has(rt, Bt)
    }))(Mt);
    const ht = "@firebase/installations",
      Ot = "0.6.4",
      jt = 1e4,
      Pt = `w:${Ot}`,
      ct = "FIS_v2",
      bt = 36e5,
      mt = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      yt = new Nt.f("installations", "Installations", mt);

    function Ft(tt) {
      return tt instanceof Nt.h && tt.code.includes("request-failed")
    }

    function pt(tt) {
      let {
        projectId: rt
      } = tt;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${rt}/installations`
    }

    function st(tt) {
      return {
        token: tt.token,
        requestStatus: 2,
        expiresIn: (rt = tt.expiresIn, Number(rt.replace("s", "000"))),
        creationTime: Date.now()
      };
      var rt
    }
    async function Ct(tt, rt) {
      const Bt = (await rt.json()).error;
      return yt.create("request-failed", {
        requestName: tt,
        serverCode: Bt.code,
        serverMessage: Bt.message,
        serverStatus: Bt.status
      })
    }

    function Vt(tt) {
      let {
        apiKey: rt
      } = tt;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": rt
      })
    }

    function Tt(tt, rt) {
      let {
        refreshToken: Bt
      } = rt;
      const kt = Vt(tt);
      return kt.append("Authorization", function(tt) {
        return `${ct} ${tt}`
      }(Bt)), kt
    }
    async function ut(tt) {
      const rt = await tt();
      return rt.status >= 500 && rt.status < 600 ? tt() : rt
    }

    function Jt(tt) {
      return new Promise((rt => {
        setTimeout(rt, tt)
      }))
    }
    const At = /^[cdef][\w-]{21}$/;

    function qt() {
      try {
        const tt = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(tt), tt[0] = 112 + tt[0] % 16;
        const rt = function(tt) {
          const rt = (Bt = tt, btoa(String.fromCharCode(...Bt)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Bt;
          return rt.substr(0, 22)
        }(tt);
        return At.test(rt) ? rt : ""
      } catch (tt) {
        return ""
      }
    }

    function zt(tt) {
      return `${tt.appName}!${tt.appId}`
    }
    const lt = new Map;

    function ot(tt, rt) {
      const Bt = zt(tt);
      et(Bt, rt),
        function(tt, rt) {
          const Bt = vt();
          Bt && Bt.postMessage({
            key: tt,
            fid: rt
          });
          It()
        }(Bt, rt)
    }

    function et(tt, rt) {
      const Bt = lt.get(tt);
      if (Bt)
        for (const kt of Bt) kt(rt)
    }
    let Ht = null;

    function vt() {
      return !Ht && "BroadcastChannel" in self && (Ht = new BroadcastChannel("[Firebase] FID Change"), Ht.onmessage = tt => {
        et(tt.data.key, tt.data.fid)
      }), Ht
    }

    function It() {
      0 === lt.size && Ht && (Ht.close(), Ht = null)
    }
    const Gt = "firebase-installations-store";
    let Rt = null;

    function Et() {
      return Rt || (Rt = function(tt, rt) {
        let {
          blocked: Bt,
          upgrade: kt,
          blocking: St,
          terminated: Nt
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const gt = indexedDB.open(tt, rt),
          Lt = ft(gt);
        return kt && gt.addEventListener("upgradeneeded", (tt => {
          kt(ft(gt.result), tt.oldVersion, tt.newVersion, ft(gt.transaction))
        })), Bt && gt.addEventListener("blocked", (() => Bt())), Lt.then((tt => {
          Nt && tt.addEventListener("close", (() => Nt())), St && tt.addEventListener("versionchange", (() => St()))
        })).catch((() => {})), Lt
      }("firebase-installations-database", 1, {
        upgrade: (tt, rt) => {
          if (0 === rt) tt.createObjectStore(Gt)
        }
      })), Rt
    }
    async function tr(tt, rt) {
      const Bt = zt(tt),
        kt = (await Et()).transaction(Gt, "readwrite"),
        St = kt.objectStore(Gt),
        Nt = await St.get(Bt);
      return await St.put(rt, Bt), await kt.done, Nt && Nt.fid === rt.fid || ot(tt, rt.fid), rt
    }
    async function rr(tt) {
      const rt = zt(tt),
        Bt = (await Et()).transaction(Gt, "readwrite");
      await Bt.objectStore(Gt).delete(rt), await Bt.done
    }
    async function Br(tt, rt) {
      const Bt = zt(tt),
        kt = (await Et()).transaction(Gt, "readwrite"),
        St = kt.objectStore(Gt),
        Nt = await St.get(Bt),
        gt = rt(Nt);
      return void 0 === gt ? await St.delete(Bt) : await St.put(gt, Bt), await kt.done, !gt || Nt && Nt.fid === gt.fid || ot(tt, gt.fid), gt
    }
    async function kr(tt) {
      let rt;
      const Bt = await Br(tt.appConfig, (Bt => {
        const kt = function(tt) {
            const rt = tt || {
              fid: qt(),
              registrationStatus: 0
            };
            return gr(rt)
          }(Bt),
          St = function(tt, rt) {
            if (0 === rt.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: rt,
                  registrationPromise: Promise.reject(yt.create("app-offline"))
                }
              }
              const Bt = {
                  fid: rt.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                kt = async function(tt, rt) {
                  try {
                    const Bt = await async function(tt, rt) {
                      let {
                        appConfig: Bt,
                        heartbeatServiceProvider: kt
                      } = tt, {
                        fid: St
                      } = rt;
                      const Nt = pt(Bt),
                        gt = Vt(Bt),
                        Lt = kt.getImmediate({
                          optional: !0
                        });
                      if (Lt) {
                        const tt = await Lt.getHeartbeatsHeader();
                        tt && gt.append("x-firebase-client", tt)
                      }
                      const Yt = {
                          fid: St,
                          authVersion: ct,
                          appId: Bt.appId,
                          sdkVersion: Pt
                        },
                        Dt = {
                          method: "POST",
                          headers: gt,
                          body: JSON.stringify(Yt)
                        },
                        dt = await ut((() => fetch(Nt, Dt)));
                      if (dt.ok) {
                        const tt = await dt.json();
                        return {
                          fid: tt.fid || St,
                          registrationStatus: 2,
                          refreshToken: tt.refreshToken,
                          authToken: st(tt.authToken)
                        }
                      }
                      throw await Ct("Create Installation", dt)
                    }(tt, rt);
                    return tr(tt.appConfig, Bt)
                  } catch (Bt) {
                    throw Ft(Bt) && 409 === Bt.customData.serverCode ? await rr(tt.appConfig) : await tr(tt.appConfig, {
                      fid: rt.fid,
                      registrationStatus: 0
                    }), Bt
                  }
                }(tt, Bt);
              return {
                installationEntry: Bt,
                registrationPromise: kt
              }
            }
            return 1 === rt.registrationStatus ? {
              installationEntry: rt,
              registrationPromise: Sr(tt)
            } : {
              installationEntry: rt
            }
          }(tt, kt);
        return rt = St.registrationPromise, St.installationEntry
      }));
      return "" === Bt.fid ? {
        installationEntry: await rt
      } : {
        installationEntry: Bt,
        registrationPromise: rt
      }
    }
    async function Sr(tt) {
      let rt = await Nr(tt.appConfig);
      for (; 1 === rt.registrationStatus;) await Jt(100), rt = await Nr(tt.appConfig);
      if (0 === rt.registrationStatus) {
        const {
          installationEntry: rt,
          registrationPromise: Bt
        } = await kr(tt);
        return Bt || rt
      }
      return rt
    }

    function Nr(tt) {
      return Br(tt, (tt => {
        if (!tt) throw yt.create("installation-not-found");
        return gr(tt)
      }))
    }

    function gr(tt) {
      return 1 === (rt = tt).registrationStatus && rt.registrationTime + jt < Date.now() ? {
        fid: tt.fid,
        registrationStatus: 0
      } : tt;
      var rt
    }
    async function Lr(tt, rt) {
      let {
        appConfig: Bt,
        heartbeatServiceProvider: kt
      } = tt;
      const St = function(tt, rt) {
          let {
            fid: Bt
          } = rt;
          return `${pt(tt)}/${Bt}/authTokens:generate`
        }(Bt, rt),
        Nt = Tt(Bt, rt),
        gt = kt.getImmediate({
          optional: !0
        });
      if (gt) {
        const tt = await gt.getHeartbeatsHeader();
        tt && Nt.append("x-firebase-client", tt)
      }
      const Lt = {
          installation: {
            sdkVersion: Pt,
            appId: Bt.appId
          }
        },
        Yt = {
          method: "POST",
          headers: Nt,
          body: JSON.stringify(Lt)
        },
        Dt = await ut((() => fetch(St, Yt)));
      if (Dt.ok) {
        return st(await Dt.json())
      }
      throw await Ct("Generate Auth Token", Dt)
    }
    async function Yr(tt) {
      let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const kt = await Br(tt.appConfig, (kt => {
        if (!dr(kt)) throw yt.create("not-registered");
        const St = kt.authToken;
        if (!Bt && function(tt) {
            return 2 === tt.requestStatus && ! function(tt) {
              const rt = Date.now();
              return rt < tt.creationTime || tt.creationTime + tt.expiresIn < rt + bt
            }(tt)
          }(St)) return kt;
        if (1 === St.requestStatus) return rt = async function(tt, rt) {
          let Bt = await Dr(tt.appConfig);
          for (; 1 === Bt.authToken.requestStatus;) await Jt(100), Bt = await Dr(tt.appConfig);
          const kt = Bt.authToken;
          return 0 === kt.requestStatus ? Yr(tt, rt) : kt
        }(tt, Bt), kt;
        {
          if (!navigator.onLine) throw yt.create("app-offline");
          const Bt = function(tt) {
            const rt = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, tt), {
              authToken: rt
            })
          }(kt);
          return rt = async function(tt, rt) {
            try {
              const Bt = await Lr(tt, rt),
                kt = Object.assign(Object.assign({}, rt), {
                  authToken: Bt
                });
              return await tr(tt.appConfig, kt), Bt
            } catch (Bt) {
              if (!Ft(Bt) || 401 !== Bt.customData.serverCode && 404 !== Bt.customData.serverCode) {
                const Bt = Object.assign(Object.assign({}, rt), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await tr(tt.appConfig, Bt)
              } else await rr(tt.appConfig);
              throw Bt
            }
          }(tt, Bt), Bt
        }
      }));
      return rt ? await rt : kt.authToken
    }

    function Dr(tt) {
      return Br(tt, (tt => {
        if (!dr(tt)) throw yt.create("not-registered");
        const rt = tt.authToken;
        return 1 === (Bt = rt).requestStatus && Bt.requestTime + jt < Date.now() ? Object.assign(Object.assign({}, tt), {
          authToken: {
            requestStatus: 0
          }
        }) : tt;
        var Bt
      }))
    }

    function dr(tt) {
      return void 0 !== tt && 2 === tt.registrationStatus
    }
    async function xr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bt = tt;
      await async function(tt) {
        const {
          registrationPromise: rt
        } = await kr(tt);
        rt && await rt
      }(Bt);
      return (await Yr(Bt, rt)).token
    }

    function nr(tt) {
      return yt.create("missing-app-config-values", {
        valueName: tt
      })
    }
    const Ur = "installations",
      Mr = tt => {
        const rt = tt.getProvider("app").getImmediate(),
          Bt = function(tt) {
            if (!tt || !tt.options) throw nr("App Configuration");
            if (!tt.name) throw nr("App Name");
            const rt = ["projectId", "apiKey", "appId"];
            for (const Bt of rt)
              if (!tt.options[Bt]) throw nr(Bt);
            return {
              appName: tt.name,
              projectId: tt.options.projectId,
              apiKey: tt.options.apiKey,
              appId: tt.options.appId
            }
          }(rt);
        return {
          app: rt,
          appConfig: Bt,
          heartbeatServiceProvider: (0, kt.z)(rt, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      ir = tt => {
        const rt = tt.getProvider("app").getImmediate(),
          Bt = (0, kt.z)(rt, Ur).getImmediate();
        return {
          getId: () => async function(tt) {
            const rt = tt,
              {
                installationEntry: Bt,
                registrationPromise: kt
              } = await kr(rt);
            return kt ? kt.catch(console.error) : Yr(rt).catch(console.error), Bt.fid
          }(Bt),
          getToken: tt => xr(Bt, tt)
        }
      };
    (0, kt.D)(new gt.f(Ur, Mr, "PUBLIC")), (0, kt.D)(new gt.f("installations-internal", ir, "PRIVATE")), (0, kt.V)(ht, Ot), (0, kt.V)(ht, Ot, "esm2017");
    const Wr = "analytics",
      fr = "https://www.googletagmanager.com/gtag/js",
      Kr = new St.i("@firebase/analytics"),
      Zr = {
        "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
        "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-intialized instance.",
        "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
        "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
        "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
        "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
        "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
        "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
        "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
        "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
        "no-client-id": 'The "client_id" field is empty.',
        "invalid-gtag-resource": "Trusted Types detected an invalid gtag resource: {$gtagURL}."
      },
      Xr = new Nt.f("analytics", "Analytics", Zr);

    function Qr(tt) {
      if (!tt.startsWith(fr)) {
        const rt = Xr.create("invalid-gtag-resource", {
          gtagURL: tt
        });
        return Kr.warn(rt.message), ""
      }
      return tt
    }

    function wr(tt) {
      return Promise.all(tt.map((tt => tt.catch((tt => tt)))))
    }

    function hr(tt, rt) {
      const Bt = function(tt, rt) {
          let Bt;
          return window.trustedTypes && (Bt = window.trustedTypes.createPolicy(tt, rt)), Bt
        }("firebase-js-sdk-policy", {
          createScriptURL: Qr
        }),
        kt = document.createElement("script"),
        St = `${fr}?l=${tt}&id=${rt}`;
      kt.src = Bt ? null === Bt || void 0 === Bt ? void 0 : Bt.createScriptURL(St) : St, kt.async = !0, document.head.appendChild(kt)
    }

    function Or(tt, rt, Bt, kt) {
      return async function(St) {
        try {
          for (var Nt = arguments.length, gt = new Array(Nt > 1 ? Nt - 1 : 0), Lt = 1; Lt < Nt; Lt++) gt[Lt - 1] = arguments[Lt];
          if ("event" === St) {
            const [kt, St] = gt;
            await async function(tt, rt, Bt, kt, St) {
              try {
                let Nt = [];
                if (St && St.send_to) {
                  let tt = St.send_to;
                  Array.isArray(tt) || (tt = [tt]);
                  const kt = await wr(Bt);
                  for (const Bt of tt) {
                    const tt = kt.find((tt => tt.measurementId === Bt)),
                      St = tt && rt[tt.appId];
                    if (!St) {
                      Nt = [];
                      break
                    }
                    Nt.push(St)
                  }
                }
                0 === Nt.length && (Nt = Object.values(rt)), await Promise.all(Nt), tt("event", kt, St || {})
              } catch (Nt) {
                Kr.error(Nt)
              }
            }(tt, rt, Bt, kt, St)
          } else if ("config" === St) {
            const [St, Nt] = gt;
            await async function(tt, rt, Bt, kt, St, Nt) {
              const gt = kt[St];
              try {
                if (gt) await rt[gt];
                else {
                  const tt = (await wr(Bt)).find((tt => tt.measurementId === St));
                  tt && await rt[tt.appId]
                }
              } catch (Lt) {
                Kr.error(Lt)
              }
              tt("config", St, Nt)
            }(tt, rt, Bt, kt, St, Nt)
          } else if ("consent" === St) {
            const [rt] = gt;
            tt("consent", "update", rt)
          } else if ("get" === St) {
            const [rt, Bt, kt] = gt;
            tt("get", rt, Bt, kt)
          } else if ("set" === St) {
            const [rt] = gt;
            tt("set", rt)
          } else tt(St, ...gt)
        } catch (Yt) {
          Kr.error(Yt)
        }
      }
    }
    const jr = new class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = tt, this.intervalMillis = rt
      }
      getThrottleMetadata(tt) {
        return this.throttleMetadata[tt]
      }
      setThrottleMetadata(tt, rt) {
        this.throttleMetadata[tt] = rt
      }
      deleteThrottleMetadata(tt) {
        delete this.throttleMetadata[tt]
      }
    };

    function Pr(tt) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": tt
      })
    }
    async function cr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jr,
        Bt = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: kt,
        apiKey: St,
        measurementId: Nt
      } = tt.options;
      if (!kt) throw Xr.create("no-app-id");
      if (!St) {
        if (Nt) return {
          measurementId: Nt,
          appId: kt
        };
        throw Xr.create("no-api-key")
      }
      const gt = rt.getThrottleMetadata(kt) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Lt = new mr;
      return setTimeout((async () => {
        Lt.abort()
      }), void 0 !== Bt ? Bt : 6e4), br({
        appId: kt,
        apiKey: St,
        measurementId: Nt
      }, gt, Lt, rt)
    }
    async function br(tt, rt, Bt) {
      let {
        throttleEndTimeMillis: kt,
        backoffCount: St
      } = rt, gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jr;
      var Lt;
      const {
        appId: Yt,
        measurementId: Dt
      } = tt;
      try {
        await
        function(tt, rt) {
          return new Promise(((Bt, kt) => {
            const St = Math.max(rt - Date.now(), 0),
              Nt = setTimeout(Bt, St);
            tt.addEventListener((() => {
              clearTimeout(Nt), kt(Xr.create("fetch-throttle", {
                throttleEndTimeMillis: rt
              }))
            }))
          }))
        }(Bt, kt)
      } catch (dt) {
        if (Dt) return Kr.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Dt} provided in the "measurementId" field in the local Firebase config. [${null===dt||void 0===dt?void 0:dt.message}]`), {
          appId: Yt,
          measurementId: Dt
        };
        throw dt
      }
      try {
        const rt = await async function(tt) {
          var rt;
          const {
            appId: Bt,
            apiKey: kt
          } = tt, St = {
            method: "GET",
            headers: Pr(kt)
          }, Nt = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Bt), gt = await fetch(Nt, St);
          if (200 !== gt.status && 304 !== gt.status) {
            let tt = "";
            try {
              const Bt = await gt.json();
              (null === (rt = Bt.error) || void 0 === rt ? void 0 : rt.message) && (tt = Bt.error.message)
            } catch (Lt) {}
            throw Xr.create("config-fetch-failed", {
              httpStatus: gt.status,
              responseMessage: tt
            })
          }
          return gt.json()
        }(tt);
        return gt.deleteThrottleMetadata(Yt), rt
      } catch (dt) {
        const rt = dt;
        if (! function(tt) {
            if (!(tt instanceof Nt.h) || !tt.customData) return !1;
            const rt = Number(tt.customData.httpStatus);
            return 429 === rt || 500 === rt || 503 === rt || 504 === rt
          }(rt)) {
          if (gt.deleteThrottleMetadata(Yt), Dt) return Kr.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Dt} provided in the "measurementId" field in the local Firebase config. [${null===rt||void 0===rt?void 0:rt.message}]`), {
            appId: Yt,
            measurementId: Dt
          };
          throw dt
        }
        const kt = 503 === Number(null === (Lt = null === rt || void 0 === rt ? void 0 : rt.customData) || void 0 === Lt ? void 0 : Lt.httpStatus) ? (0, Nt.u)(St, gt.intervalMillis, 30) : (0, Nt.u)(St, gt.intervalMillis),
          xt = {
            throttleEndTimeMillis: Date.now() + kt,
            backoffCount: St + 1
          };
        return gt.setThrottleMetadata(Yt, xt), Kr.debug(`Calling attemptFetch again in ${kt} millis`), br(tt, xt, Bt, gt)
      }
    }
    class mr {
      constructor() {
        this.listeners = []
      }
      addEventListener(tt) {
        this.listeners.push(tt)
      }
      abort() {
        this.listeners.forEach((tt => tt()))
      }
    }
    let yr, Fr;

    function pr(tt) {
      Fr = tt
    }

    function ar(tt) {
      yr = tt
    }
    async function sr(tt, rt, Bt, kt, St, gt, Lt) {
      var Yt;
      const Dt = cr(tt);
      Dt.then((rt => {
        Bt[rt.measurementId] = rt.appId, tt.options.measurementId && rt.measurementId !== tt.options.measurementId && Kr.warn(`The measurement ID in the local Firebase config (${tt.options.measurementId}) does not match the measurement ID fetched from the server (${rt.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((tt => Kr.error(tt))), rt.push(Dt);
      const dt = async function() {
        if (!(0, Nt._)()) return Kr.warn(Xr.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Nt.nb)()
        } catch (tt) {
          return Kr.warn(Xr.create("indexeddb-unavailable", {
            errorInfo: null === tt || void 0 === tt ? void 0 : tt.toString()
          }).message), !1
        }
        return !0
      }().then((tt => tt ? kt.getId() : void 0)), [xt, nt] = await Promise.all([Dt, dt]);
      (function(tt) {
        const rt = window.document.getElementsByTagName("script");
        for (const Bt of Object.values(rt))
          if (Bt.src && Bt.src.includes(fr) && Bt.src.includes(tt)) return Bt;
        return null
      })(gt) || hr(gt, xt.measurementId), Fr && (St("consent", "default", Fr), pr(void 0)), St("js", new Date);
      const Ut = null !== (Yt = null === Lt || void 0 === Lt ? void 0 : Lt.config) && void 0 !== Yt ? Yt : {};
      return Ut.origin = "firebase", Ut.update = !0, null != nt && (Ut.firebase_id = nt), St("config", xt.measurementId, Ut), yr && (St("set", yr), ar(void 0)), xt.measurementId
    }
    class Cr {
      constructor(tt) {
        this.app = tt
      }
      _delete() {
        return delete Vr[this.app.options.appId], Promise.resolve()
      }
    }
    let Vr = {},
      Tr = [];
    const ur = {};
    let Jr, Ar, qr = "dataLayer",
      zr = "gtag",
      lr = !1;

    function or(tt) {
      if (lr) throw Xr.create("already-initialized");
      tt.dataLayerName && (qr = tt.dataLayerName), tt.gtagName && (zr = tt.gtagName)
    }

    function er(tt, rt, Bt) {
      ! function() {
        const tt = [];
        if ((0, Nt.S)() && tt.push("This is a browser extension environment."), (0, Nt.i)() || tt.push("Cookies are not available."), tt.length > 0) {
          const rt = tt.map(((tt, rt) => `(${rt+1}) ${tt}`)).join(" "),
            Bt = Xr.create("invalid-analytics-context", {
              errorInfo: rt
            });
          Kr.warn(Bt.message)
        }
      }();
      const kt = tt.options.appId;
      if (!kt) throw Xr.create("no-app-id");
      if (!tt.options.apiKey) {
        if (!tt.options.measurementId) throw Xr.create("no-api-key");
        Kr.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${tt.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Vr[kt]) throw Xr.create("already-exists", {
        id: kt
      });
      if (!lr) {
        ! function(tt) {
          let rt = [];
          Array.isArray(window[tt]) ? rt = window[tt] : window[tt] = rt
        }(qr);
        const {
          wrappedGtag: tt,
          gtagCore: rt
        } = function(tt, rt, Bt, kt, St) {
          let Nt = function() {
            for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
            window[kt].push(arguments)
          };
          return window[St] && "function" === typeof window[St] && (Nt = window[St]), window[St] = Or(Nt, tt, rt, Bt), {
            gtagCore: Nt,
            wrappedGtag: window[St]
          }
        }(Vr, Tr, ur, qr, zr);
        Ar = tt, Jr = rt, lr = !0
      }
      Vr[kt] = sr(tt, Tr, ur, rt, Jr, qr, Bt);
      return new Cr(tt)
    }

    function Hr() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.M)();
      tt = (0, Nt.M)(tt);
      const rt = (0, kt.z)(tt, Wr);
      return rt.isInitialized() ? rt.getImmediate() : vr(tt)
    }

    function vr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bt = (0, kt.z)(tt, Wr);
      if (Bt.isInitialized()) {
        const tt = Bt.getImmediate();
        if ((0, Nt.A)(rt, Bt.getOptions())) return tt;
        throw Xr.create("already-initialized")
      }
      return Bt.initialize({
        options: rt
      })
    }
    async function Ir() {
      if ((0, Nt.S)()) return !1;
      if (!(0, Nt.i)()) return !1;
      if (!(0, Nt._)()) return !1;
      try {
        return await (0, Nt.nb)()
      } catch (tt) {
        return !1
      }
    }

    function Gr(tt, rt, Bt) {
      tt = (0, Nt.M)(tt), async function(tt, rt, Bt, kt) {
        if (kt && kt.global) return tt("set", {
          screen_name: Bt
        }), Promise.resolve();
        tt("config", await rt, {
          update: !0,
          screen_name: Bt
        })
      }(Ar, Vr[tt.app.options.appId], rt, Bt).catch((tt => Kr.error(tt)))
    }
    async function Rr(tt) {
      return tt = (0, Nt.M)(tt), async function(tt, rt) {
        const Bt = await rt;
        return new Promise(((rt, kt) => {
          tt("get", Bt, "client_id", (tt => {
            tt || kt(Xr.create("no-client-id")), rt(tt)
          }))
        }))
      }(Ar, Vr[tt.app.options.appId])
    }

    function Er(tt, rt, Bt) {
      tt = (0, Nt.M)(tt), async function(tt, rt, Bt, kt) {
        if (kt && kt.global) return tt("set", {
          user_id: Bt
        }), Promise.resolve();
        tt("config", await rt, {
          update: !0,
          user_id: Bt
        })
      }(Ar, Vr[tt.app.options.appId], rt, Bt).catch((tt => Kr.error(tt)))
    }

    function tB(tt, rt, Bt) {
      tt = (0, Nt.M)(tt), async function(tt, rt, Bt, kt) {
        if (kt && kt.global) {
          const rt = {};
          for (const tt of Object.keys(Bt)) rt[`user_properties.${tt}`] = Bt[tt];
          return tt("set", rt), Promise.resolve()
        }
        tt("config", await rt, {
          update: !0,
          user_properties: Bt
        })
      }(Ar, Vr[tt.app.options.appId], rt, Bt).catch((tt => Kr.error(tt)))
    }

    function rB(tt, rt) {
      tt = (0, Nt.M)(tt), async function(tt, rt) {
        const Bt = await tt;
        window[`ga-disable-${Bt}`] = !rt
      }(Vr[tt.app.options.appId], rt).catch((tt => Kr.error(tt)))
    }

    function BB(tt) {
      Ar ? Ar("set", tt) : ar(tt)
    }

    function kB(tt, rt, Bt, kt) {
      tt = (0, Nt.M)(tt), async function(tt, rt, Bt, kt, St) {
        if (St && St.global) tt("event", Bt, kt);
        else {
          const St = await rt;
          tt("event", Bt, Object.assign(Object.assign({}, kt), {
            send_to: St
          }))
        }
      }(Ar, Vr[tt.app.options.appId], rt, Bt, kt).catch((tt => Kr.error(tt)))
    }

    function SB(tt) {
      Ar ? Ar("consent", "update", tt) : pr(tt)
    }
    const NB = "@firebase/analytics",
      gB = "0.10.0";
    (0, kt.D)(new gt.f(Wr, ((tt, rt) => {
      let {
        options: Bt
      } = rt;
      return er(tt.getProvider("app").getImmediate(), tt.getProvider("installations-internal").getImmediate(), Bt)
    }), "PUBLIC")), (0, kt.D)(new gt.f("analytics-internal", (function(tt) {
      try {
        const rt = tt.getProvider(Wr).getImmediate();
        return {
          logEvent: (tt, Bt, kt) => kB(rt, tt, Bt, kt)
        }
      } catch (rt) {
        throw Xr.create("interop-component-reg-failed", {
          reason: rt
        })
      }
    }), "PRIVATE")), (0, kt.V)(NB, gB), (0, kt.V)(NB, gB, "esm2017")
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);