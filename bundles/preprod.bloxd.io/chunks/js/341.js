/*! For license information please see 4rici8.341.cd742d23.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
  43903: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      getAnalytics: () => wu,
      getGoogleAnalyticsClientId: () => Cu,
      initializeAnalytics: () => Bu,
      isSupported: () => pu,
      logEvent: () => RU,
      setAnalyticsCollectionEnabled: () => UU,
      setConsent: () => WU,
      setCurrentScreen: () => Lu,
      setDefaultEventParameters: () => eU,
      setUserId: () => iU,
      setUserProperties: () => uU,
      settings: () => bu
    });
    var ei = Ui(43879),
      Ri = Ui(43897),
      Wi = Ui(43890),
      mi = Ui(43888);
    let li, Gi;
    const Ii = new WeakMap,
      vi = new WeakMap,
      Si = new WeakMap,
      Pi = new WeakMap,
      Di = new WeakMap;
    let Zi = {
      get(ii, ui, Ui) {
        if (ii instanceof IDBTransaction) {
          if ("done" === ui) return vi.get(ii);
          if ("objectStoreNames" === ui) return ii.objectStoreNames || Si.get(ii);
          if ("store" === ui) return Ui.objectStoreNames[1] ? void 0 : Ui.objectStore(Ui.objectStoreNames[0])
        }
        return zi(ii[ui])
      },
      set: (ii, ui, Ui) => (ii[ui] = Ui, !0),
      has: (ii, ui) => ii instanceof IDBTransaction && ("done" === ui || "store" === ui) || ui in ii
    };

    function Xi(ii) {
      return ii !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Gi || (Gi = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ii) ? function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return ii.apply(Yi(this), Ui), zi(Ii.get(this))
      } : function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return zi(ii.apply(Yi(this), Ui))
      } : function(ui) {
        for (var Ui = arguments.length, ei = new Array(Ui > 1 ? Ui - 1 : 0), Ri = 1; Ri < Ui; Ri++) ei[Ri - 1] = arguments[Ri];
        const Wi = ii.call(Yi(this), ui, ...ei);
        return Si.set(Wi, ui.sort ? ui.sort() : [ui]), zi(Wi)
      }
    }

    function Qi(ii) {
      return "function" === typeof ii ? Xi(ii) : (ii instanceof IDBTransaction && function(ii) {
        if (vi.has(ii)) return;
        const ui = new Promise(((ui, Ui) => {
          const ei = () => {
              ii.removeEventListener("complete", Ri), ii.removeEventListener("error", Wi), ii.removeEventListener("abort", Wi)
            },
            Ri = () => {
              ui(), ei()
            },
            Wi = () => {
              Ui(ii.error || new DOMException("AbortError", "AbortError")), ei()
            };
          ii.addEventListener("complete", Ri), ii.addEventListener("error", Wi), ii.addEventListener("abort", Wi)
        }));
        vi.set(ii, ui)
      }(ii), ui = ii, (li || (li = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ii => ui instanceof ii)) ? new Proxy(ii, Zi) : ii);
      var ui
    }

    function zi(ii) {
      if (ii instanceof IDBRequest) return function(ii) {
        const ui = new Promise(((ui, Ui) => {
          const ei = () => {
              ii.removeEventListener("success", Ri), ii.removeEventListener("error", Wi)
            },
            Ri = () => {
              ui(zi(ii.result)), ei()
            },
            Wi = () => {
              Ui(ii.error), ei()
            };
          ii.addEventListener("success", Ri), ii.addEventListener("error", Wi)
        }));
        return ui.then((ui => {
          ui instanceof IDBCursor && Ii.set(ui, ii)
        })).catch((() => {})), Di.set(ui, ii), ui
      }(ii);
      if (Pi.has(ii)) return Pi.get(ii);
      const ui = Qi(ii);
      return ui !== ii && (Pi.set(ii, ui), Di.set(ui, ii)), ui
    }
    const Yi = ii => Di.get(ii);
    const di = ["get", "getKey", "getAll", "getAllKeys", "count"],
      si = ["put", "add", "delete", "clear"],
      Oi = new Map;

    function ti(ii, ui) {
      if (!(ii instanceof IDBDatabase) || ui in ii || "string" !== typeof ui) return;
      if (Oi.get(ui)) return Oi.get(ui);
      const Ui = ui.replace(/FromIndex$/, ""),
        ei = ui !== Ui,
        Ri = si.includes(Ui);
      if (!(Ui in (ei ? IDBIndex : IDBObjectStore).prototype) || !Ri && !di.includes(Ui)) return;
      const Wi = async function(ii) {
        const ui = this.transaction(ii, Ri ? "readwrite" : "readonly");
        let Wi = ui.store;
        for (var mi = arguments.length, li = new Array(mi > 1 ? mi - 1 : 0), Gi = 1; Gi < mi; Gi++) li[Gi - 1] = arguments[Gi];
        return ei && (Wi = Wi.index(li.shift())), (await Promise.all([Wi[Ui](...li), Ri && ui.done]))[0]
      };
      return Oi.set(ui, Wi), Wi
    }
    Zi = (ii => ({
      ...ii,
      get: (ui, Ui, ei) => ti(ui, Ui) || ii.get(ui, Ui, ei),
      has: (ui, Ui) => !!ti(ui, Ui) || ii.has(ui, Ui)
    }))(Zi);
    const Ti = "@firebase/installations",
      qi = "0.6.4",
      gi = 1e4,
      ri = `w:${qi}`,
      ki = "FIS_v2",
      ji = 36e5,
      ni = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Vi = new Wi.d("installations", "Installations", ni);

    function Hi(ii) {
      return ii instanceof Wi.g && ii.code.includes("request-failed")
    }

    function Ei(ii) {
      let {
        projectId: ui
      } = ii;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${ui}/installations`
    }

    function fi(ii) {
      return {
        token: ii.token,
        requestStatus: 2,
        expiresIn: (ui = ii.expiresIn, Number(ui.replace("s", "000"))),
        creationTime: Date.now()
      };
      var ui
    }
    async function Ni(ii, ui) {
      const Ui = (await ui.json()).error;
      return Vi.create("request-failed", {
        requestName: ii,
        serverCode: Ui.code,
        serverMessage: Ui.message,
        serverStatus: Ui.status
      })
    }

    function yi(ii) {
      let {
        apiKey: ui
      } = ii;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": ui
      })
    }

    function Ki(ii, ui) {
      let {
        refreshToken: Ui
      } = ui;
      const ei = yi(ii);
      return ei.append("Authorization", function(ii) {
        return `${ki} ${ii}`
      }(Ui)), ei
    }
    async function ci(ii) {
      const ui = await ii();
      return ui.status >= 500 && ui.status < 600 ? ii() : ui
    }

    function oi(ii) {
      return new Promise((ui => {
        setTimeout(ui, ii)
      }))
    }
    const Fi = /^[cdef][\w-]{21}$/;

    function xi() {
      try {
        const ii = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ii), ii[0] = 112 + ii[0] % 16;
        const ui = function(ii) {
          const ui = (Ui = ii, btoa(String.fromCharCode(...Ui)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Ui;
          return ui.substr(0, 22)
        }(ii);
        return Fi.test(ui) ? ui : ""
      } catch (ii) {
        return ""
      }
    }

    function ai(ii) {
      return `${ii.appName}!${ii.appId}`
    }
    const Ai = new Map;

    function Mi(ii, ui) {
      const Ui = ai(ii);
      bi(Ui, ui),
        function(ii, ui) {
          const Ui = wi();
          Ui && Ui.postMessage({
            key: ii,
            fid: ui
          });
          Bi()
        }(Ui, ui)
    }

    function bi(ii, ui) {
      const Ui = Ai.get(ii);
      if (Ui)
        for (const ei of Ui) ei(ui)
    }
    let Ji = null;

    function wi() {
      return !Ji && "BroadcastChannel" in self && (Ji = new BroadcastChannel("[Firebase] FID Change"), Ji.onmessage = ii => {
        bi(ii.data.key, ii.data.fid)
      }), Ji
    }

    function Bi() {
      0 === Ai.size && Ji && (Ji.close(), Ji = null)
    }
    const Li = "firebase-installations-store";
    let Ci = null;

    function iu() {
      return Ci || (Ci = function(ii, ui) {
        let {
          blocked: Ui,
          upgrade: ei,
          blocking: Ri,
          terminated: Wi
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const mi = indexedDB.open(ii, ui),
          li = zi(mi);
        return ei && mi.addEventListener("upgradeneeded", (ii => {
          ei(zi(mi.result), ii.oldVersion, ii.newVersion, zi(mi.transaction))
        })), Ui && mi.addEventListener("blocked", (() => Ui())), li.then((ii => {
          Wi && ii.addEventListener("close", (() => Wi())), Ri && ii.addEventListener("versionchange", (() => Ri()))
        })).catch((() => {})), li
      }("firebase-installations-database", 1, {
        upgrade: (ii, ui) => {
          if (0 === ui) ii.createObjectStore(Li)
        }
      })), Ci
    }
    async function uu(ii, ui) {
      const Ui = ai(ii),
        ei = (await iu()).transaction(Li, "readwrite"),
        Ri = ei.objectStore(Li),
        Wi = await Ri.get(Ui);
      return await Ri.put(ui, Ui), await ei.done, Wi && Wi.fid === ui.fid || Mi(ii, ui.fid), ui
    }
    async function Uu(ii) {
      const ui = ai(ii),
        Ui = (await iu()).transaction(Li, "readwrite");
      await Ui.objectStore(Li).delete(ui), await Ui.done
    }
    async function eu(ii, ui) {
      const Ui = ai(ii),
        ei = (await iu()).transaction(Li, "readwrite"),
        Ri = ei.objectStore(Li),
        Wi = await Ri.get(Ui),
        mi = ui(Wi);
      return void 0 === mi ? await Ri.delete(Ui) : await Ri.put(mi, Ui), await ei.done, !mi || Wi && Wi.fid === mi.fid || Mi(ii, mi.fid), mi
    }
    async function Ru(ii) {
      let ui;
      const Ui = await eu(ii.appConfig, (Ui => {
        const ei = function(ii) {
            const ui = ii || {
              fid: xi(),
              registrationStatus: 0
            };
            return lu(ui)
          }(Ui),
          Ri = function(ii, ui) {
            if (0 === ui.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: ui,
                  registrationPromise: Promise.reject(Vi.create("app-offline"))
                }
              }
              const Ui = {
                  fid: ui.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                ei = async function(ii, ui) {
                  try {
                    const Ui = await async function(ii, ui) {
                      let {
                        appConfig: Ui,
                        heartbeatServiceProvider: ei
                      } = ii, {
                        fid: Ri
                      } = ui;
                      const Wi = Ei(Ui),
                        mi = yi(Ui),
                        li = ei.getImmediate({
                          optional: !0
                        });
                      if (li) {
                        const ii = await li.getHeartbeatsHeader();
                        ii && mi.append("x-firebase-client", ii)
                      }
                      const Gi = {
                          fid: Ri,
                          authVersion: ki,
                          appId: Ui.appId,
                          sdkVersion: ri
                        },
                        Ii = {
                          method: "POST",
                          headers: mi,
                          body: JSON.stringify(Gi)
                        },
                        vi = await ci((() => fetch(Wi, Ii)));
                      if (vi.ok) {
                        const ii = await vi.json();
                        return {
                          fid: ii.fid || Ri,
                          registrationStatus: 2,
                          refreshToken: ii.refreshToken,
                          authToken: fi(ii.authToken)
                        }
                      }
                      throw await Ni("Create Installation", vi)
                    }(ii, ui);
                    return uu(ii.appConfig, Ui)
                  } catch (Ui) {
                    throw Hi(Ui) && 409 === Ui.customData.serverCode ? await Uu(ii.appConfig) : await uu(ii.appConfig, {
                      fid: ui.fid,
                      registrationStatus: 0
                    }), Ui
                  }
                }(ii, Ui);
              return {
                installationEntry: Ui,
                registrationPromise: ei
              }
            }
            return 1 === ui.registrationStatus ? {
              installationEntry: ui,
              registrationPromise: Wu(ii)
            } : {
              installationEntry: ui
            }
          }(ii, ei);
        return ui = Ri.registrationPromise, Ri.installationEntry
      }));
      return "" === Ui.fid ? {
        installationEntry: await ui
      } : {
        installationEntry: Ui,
        registrationPromise: ui
      }
    }
    async function Wu(ii) {
      let ui = await mu(ii.appConfig);
      for (; 1 === ui.registrationStatus;) await oi(100), ui = await mu(ii.appConfig);
      if (0 === ui.registrationStatus) {
        const {
          installationEntry: ui,
          registrationPromise: Ui
        } = await Ru(ii);
        return Ui || ui
      }
      return ui
    }

    function mu(ii) {
      return eu(ii, (ii => {
        if (!ii) throw Vi.create("installation-not-found");
        return lu(ii)
      }))
    }

    function lu(ii) {
      return 1 === (ui = ii).registrationStatus && ui.registrationTime + gi < Date.now() ? {
        fid: ii.fid,
        registrationStatus: 0
      } : ii;
      var ui
    }
    async function Gu(ii, ui) {
      let {
        appConfig: Ui,
        heartbeatServiceProvider: ei
      } = ii;
      const Ri = function(ii, ui) {
          let {
            fid: Ui
          } = ui;
          return `${Ei(ii)}/${Ui}/authTokens:generate`
        }(Ui, ui),
        Wi = Ki(Ui, ui),
        mi = ei.getImmediate({
          optional: !0
        });
      if (mi) {
        const ii = await mi.getHeartbeatsHeader();
        ii && Wi.append("x-firebase-client", ii)
      }
      const li = {
          installation: {
            sdkVersion: ri,
            appId: Ui.appId
          }
        },
        Gi = {
          method: "POST",
          headers: Wi,
          body: JSON.stringify(li)
        },
        Ii = await ci((() => fetch(Ri, Gi)));
      if (Ii.ok) {
        return fi(await Ii.json())
      }
      throw await Ni("Generate Auth Token", Ii)
    }
    async function Iu(ii) {
      let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const ei = await eu(ii.appConfig, (ei => {
        if (!Su(ei)) throw Vi.create("not-registered");
        const Ri = ei.authToken;
        if (!Ui && function(ii) {
            return 2 === ii.requestStatus && ! function(ii) {
              const ui = Date.now();
              return ui < ii.creationTime || ii.creationTime + ii.expiresIn < ui + ji
            }(ii)
          }(Ri)) return ei;
        if (1 === Ri.requestStatus) return ui = async function(ii, ui) {
          let Ui = await vu(ii.appConfig);
          for (; 1 === Ui.authToken.requestStatus;) await oi(100), Ui = await vu(ii.appConfig);
          const ei = Ui.authToken;
          return 0 === ei.requestStatus ? Iu(ii, ui) : ei
        }(ii, Ui), ei;
        {
          if (!navigator.onLine) throw Vi.create("app-offline");
          const Ui = function(ii) {
            const ui = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ii), {
              authToken: ui
            })
          }(ei);
          return ui = async function(ii, ui) {
            try {
              const Ui = await Gu(ii, ui),
                ei = Object.assign(Object.assign({}, ui), {
                  authToken: Ui
                });
              return await uu(ii.appConfig, ei), Ui
            } catch (Ui) {
              if (!Hi(Ui) || 401 !== Ui.customData.serverCode && 404 !== Ui.customData.serverCode) {
                const Ui = Object.assign(Object.assign({}, ui), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await uu(ii.appConfig, Ui)
              } else await Uu(ii.appConfig);
              throw Ui
            }
          }(ii, Ui), Ui
        }
      }));
      return ui ? await ui : ei.authToken
    }

    function vu(ii) {
      return eu(ii, (ii => {
        if (!Su(ii)) throw Vi.create("not-registered");
        const ui = ii.authToken;
        return 1 === (Ui = ui).requestStatus && Ui.requestTime + gi < Date.now() ? Object.assign(Object.assign({}, ii), {
          authToken: {
            requestStatus: 0
          }
        }) : ii;
        var Ui
      }))
    }

    function Su(ii) {
      return void 0 !== ii && 2 === ii.registrationStatus
    }
    async function Pu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ui = ii;
      await async function(ii) {
        const {
          registrationPromise: ui
        } = await Ru(ii);
        ui && await ui
      }(Ui);
      return (await Iu(Ui, ui)).token
    }

    function Du(ii) {
      return Vi.create("missing-app-config-values", {
        valueName: ii
      })
    }
    const Zu = "installations",
      Xu = ii => {
        const ui = ii.getProvider("app").getImmediate(),
          Ui = function(ii) {
            if (!ii || !ii.options) throw Du("App Configuration");
            if (!ii.name) throw Du("App Name");
            const ui = ["projectId", "apiKey", "appId"];
            for (const Ui of ui)
              if (!ii.options[Ui]) throw Du(Ui);
            return {
              appName: ii.name,
              projectId: ii.options.projectId,
              apiKey: ii.options.apiKey,
              appId: ii.options.appId
            }
          }(ui);
        return {
          app: ui,
          appConfig: Ui,
          heartbeatServiceProvider: (0, ei.u)(ui, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Qu = ii => {
        const ui = ii.getProvider("app").getImmediate(),
          Ui = (0, ei.u)(ui, Zu).getImmediate();
        return {
          getId: () => async function(ii) {
            const ui = ii,
              {
                installationEntry: Ui,
                registrationPromise: ei
              } = await Ru(ui);
            return ei ? ei.catch(console.error) : Iu(ui).catch(console.error), Ui.fid
          }(Ui),
          getToken: ii => Pu(Ui, ii)
        }
      };
    (0, ei.y)(new mi.h(Zu, Xu, "PUBLIC")), (0, ei.y)(new mi.h("installations-internal", Qu, "PRIVATE")), (0, ei.P)(Ti, qi), (0, ei.P)(Ti, qi, "esm2017");
    const zu = "analytics",
      Yu = "https://www.googletagmanager.com/gtag/js",
      du = new Ri.g("@firebase/analytics"),
      su = {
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
      Ou = new Wi.d("analytics", "Analytics", su);

    function tu(ii) {
      if (!ii.startsWith(Yu)) {
        const ui = Ou.create("invalid-gtag-resource", {
          gtagURL: ii
        });
        return du.warn(ui.message), ""
      }
      return ii
    }

    function Tu(ii) {
      return Promise.all(ii.map((ii => ii.catch((ii => ii)))))
    }

    function qu(ii, ui) {
      const Ui = function(ii, ui) {
          let Ui;
          return window.trustedTypes && (Ui = window.trustedTypes.createPolicy(ii, ui)), Ui
        }("firebase-js-sdk-policy", {
          createScriptURL: tu
        }),
        ei = document.createElement("script"),
        Ri = `${Yu}?l=${ii}&id=${ui}`;
      ei.src = Ui ? null === Ui || void 0 === Ui ? void 0 : Ui.createScriptURL(Ri) : Ri, ei.async = !0, document.head.appendChild(ei)
    }

    function hu(ii, ui, Ui, ei) {
      return async function(Ri) {
        try {
          for (var Wi = arguments.length, mi = new Array(Wi > 1 ? Wi - 1 : 0), li = 1; li < Wi; li++) mi[li - 1] = arguments[li];
          if ("event" === Ri) {
            const [ei, Ri] = mi;
            await async function(ii, ui, Ui, ei, Ri) {
              try {
                let Wi = [];
                if (Ri && Ri.send_to) {
                  let ii = Ri.send_to;
                  Array.isArray(ii) || (ii = [ii]);
                  const ei = await Tu(Ui);
                  for (const Ui of ii) {
                    const ii = ei.find((ii => ii.measurementId === Ui)),
                      Ri = ii && ui[ii.appId];
                    if (!Ri) {
                      Wi = [];
                      break
                    }
                    Wi.push(Ri)
                  }
                }
                0 === Wi.length && (Wi = Object.values(ui)), await Promise.all(Wi), ii("event", ei, Ri || {})
              } catch (Wi) {
                du.error(Wi)
              }
            }(ii, ui, Ui, ei, Ri)
          } else if ("config" === Ri) {
            const [Ri, Wi] = mi;
            await async function(ii, ui, Ui, ei, Ri, Wi) {
              const mi = ei[Ri];
              try {
                if (mi) await ui[mi];
                else {
                  const ii = (await Tu(Ui)).find((ii => ii.measurementId === Ri));
                  ii && await ui[ii.appId]
                }
              } catch (li) {
                du.error(li)
              }
              ii("config", Ri, Wi)
            }(ii, ui, Ui, ei, Ri, Wi)
          } else if ("consent" === Ri) {
            const [ui] = mi;
            ii("consent", "update", ui)
          } else if ("get" === Ri) {
            const [ui, Ui, ei] = mi;
            ii("get", ui, Ui, ei)
          } else if ("set" === Ri) {
            const [ui] = mi;
            ii("set", ui)
          } else ii(Ri, ...mi)
        } catch (Gi) {
          du.error(Gi)
        }
      }
    }
    const gu = new class {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ii, this.intervalMillis = ui
      }
      getThrottleMetadata(ii) {
        return this.throttleMetadata[ii]
      }
      setThrottleMetadata(ii, ui) {
        this.throttleMetadata[ii] = ui
      }
      deleteThrottleMetadata(ii) {
        delete this.throttleMetadata[ii]
      }
    };

    function ru(ii) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ii
      })
    }
    async function ku(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gu,
        Ui = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: ei,
        apiKey: Ri,
        measurementId: Wi
      } = ii.options;
      if (!ei) throw Ou.create("no-app-id");
      if (!Ri) {
        if (Wi) return {
          measurementId: Wi,
          appId: ei
        };
        throw Ou.create("no-api-key")
      }
      const mi = ui.getThrottleMetadata(ei) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        li = new nu;
      return setTimeout((async () => {
        li.abort()
      }), void 0 !== Ui ? Ui : 6e4), ju({
        appId: ei,
        apiKey: Ri,
        measurementId: Wi
      }, mi, li, ui)
    }
    async function ju(ii, ui, Ui) {
      let {
        throttleEndTimeMillis: ei,
        backoffCount: Ri
      } = ui, mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gu;
      var li;
      const {
        appId: Gi,
        measurementId: Ii
      } = ii;
      try {
        await
        function(ii, ui) {
          return new Promise(((Ui, ei) => {
            const Ri = Math.max(ui - Date.now(), 0),
              Wi = setTimeout(Ui, Ri);
            ii.addEventListener((() => {
              clearTimeout(Wi), ei(Ou.create("fetch-throttle", {
                throttleEndTimeMillis: ui
              }))
            }))
          }))
        }(Ui, ei)
      } catch (vi) {
        if (Ii) return du.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Ii} provided in the "measurementId" field in the local Firebase config. [${null===vi||void 0===vi?void 0:vi.message}]`), {
          appId: Gi,
          measurementId: Ii
        };
        throw vi
      }
      try {
        const ui = await async function(ii) {
          var ui;
          const {
            appId: Ui,
            apiKey: ei
          } = ii, Ri = {
            method: "GET",
            headers: ru(ei)
          }, Wi = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Ui), mi = await fetch(Wi, Ri);
          if (200 !== mi.status && 304 !== mi.status) {
            let ii = "";
            try {
              const Ui = await mi.json();
              (null === (ui = Ui.error) || void 0 === ui ? void 0 : ui.message) && (ii = Ui.error.message)
            } catch (li) {}
            throw Ou.create("config-fetch-failed", {
              httpStatus: mi.status,
              responseMessage: ii
            })
          }
          return mi.json()
        }(ii);
        return mi.deleteThrottleMetadata(Gi), ui
      } catch (vi) {
        const ui = vi;
        if (! function(ii) {
            if (!(ii instanceof Wi.g) || !ii.customData) return !1;
            const ui = Number(ii.customData.httpStatus);
            return 429 === ui || 500 === ui || 503 === ui || 504 === ui
          }(ui)) {
          if (mi.deleteThrottleMetadata(Gi), Ii) return du.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Ii} provided in the "measurementId" field in the local Firebase config. [${null===ui||void 0===ui?void 0:ui.message}]`), {
            appId: Gi,
            measurementId: Ii
          };
          throw vi
        }
        const ei = 503 === Number(null === (li = null === ui || void 0 === ui ? void 0 : ui.customData) || void 0 === li ? void 0 : li.httpStatus) ? (0, Wi.o)(Ri, mi.intervalMillis, 30) : (0, Wi.o)(Ri, mi.intervalMillis),
          Si = {
            throttleEndTimeMillis: Date.now() + ei,
            backoffCount: Ri + 1
          };
        return mi.setThrottleMetadata(Gi, Si), du.debug(`Calling attemptFetch again in ${ei} millis`), ju(ii, Si, Ui, mi)
      }
    }
    class nu {
      constructor() {
        this.listeners = []
      }
      addEventListener(ii) {
        this.listeners.push(ii)
      }
      abort() {
        this.listeners.forEach((ii => ii()))
      }
    }
    let Vu, Hu;

    function Eu(ii) {
      Hu = ii
    }

    function fu(ii) {
      Vu = ii
    }
    async function Nu(ii, ui, Ui, ei, Ri, mi, li) {
      var Gi;
      const Ii = ku(ii);
      Ii.then((ui => {
        Ui[ui.measurementId] = ui.appId, ii.options.measurementId && ui.measurementId !== ii.options.measurementId && du.warn(`The measurement ID in the local Firebase config (${ii.options.measurementId}) does not match the measurement ID fetched from the server (${ui.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ii => du.error(ii))), ui.push(Ii);
      const vi = async function() {
        if (!(0, Wi.T)()) return du.warn(Ou.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Wi.ab)()
        } catch (ii) {
          return du.warn(Ou.create("indexeddb-unavailable", {
            errorInfo: null === ii || void 0 === ii ? void 0 : ii.toString()
          }).message), !1
        }
        return !0
      }().then((ii => ii ? ei.getId() : void 0)), [Si, Pi] = await Promise.all([Ii, vi]);
      (function(ii) {
        const ui = window.document.getElementsByTagName("script");
        for (const Ui of Object.values(ui))
          if (Ui.src && Ui.src.includes(Yu) && Ui.src.includes(ii)) return Ui;
        return null
      })(mi) || qu(mi, Si.measurementId), Hu && (Ri("consent", "default", Hu), Eu(void 0)), Ri("js", new Date);
      const Di = null !== (Gi = null === li || void 0 === li ? void 0 : li.config) && void 0 !== Gi ? Gi : {};
      return Di.origin = "firebase", Di.update = !0, null != Pi && (Di.firebase_id = Pi), Ri("config", Si.measurementId, Di), Vu && (Ri("set", Vu), fu(void 0)), Si.measurementId
    }
    class yu {
      constructor(ii) {
        this.app = ii
      }
      _delete() {
        return delete Ku[this.app.options.appId], Promise.resolve()
      }
    }
    let Ku = {},
      cu = [];
    const ou = {};
    let Fu, xu, au = "dataLayer",
      Au = "gtag",
      Mu = !1;

    function bu(ii) {
      if (Mu) throw Ou.create("already-initialized");
      ii.dataLayerName && (au = ii.dataLayerName), ii.gtagName && (Au = ii.gtagName)
    }

    function Ju(ii, ui, Ui) {
      ! function() {
        const ii = [];
        if ((0, Wi.N)() && ii.push("This is a browser extension environment."), (0, Wi.i)() || ii.push("Cookies are not available."), ii.length > 0) {
          const ui = ii.map(((ii, ui) => `(${ui+1}) ${ii}`)).join(" "),
            Ui = Ou.create("invalid-analytics-context", {
              errorInfo: ui
            });
          du.warn(Ui.message)
        }
      }();
      const ei = ii.options.appId;
      if (!ei) throw Ou.create("no-app-id");
      if (!ii.options.apiKey) {
        if (!ii.options.measurementId) throw Ou.create("no-api-key");
        du.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ii.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Ku[ei]) throw Ou.create("already-exists", {
        id: ei
      });
      if (!Mu) {
        ! function(ii) {
          let ui = [];
          Array.isArray(window[ii]) ? ui = window[ii] : window[ii] = ui
        }(au);
        const {
          wrappedGtag: ii,
          gtagCore: ui
        } = function(ii, ui, Ui, ei, Ri) {
          let Wi = function() {
            for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
            window[ei].push(arguments)
          };
          return window[Ri] && "function" === typeof window[Ri] && (Wi = window[Ri]), window[Ri] = hu(Wi, ii, ui, Ui), {
            gtagCore: Wi,
            wrappedGtag: window[Ri]
          }
        }(Ku, cu, ou, au, Au);
        xu = ii, Fu = ui, Mu = !0
      }
      Ku[ei] = Nu(ii, cu, ou, ui, Fu, au, Ui);
      return new yu(ii)
    }

    function wu() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.I)();
      ii = (0, Wi.H)(ii);
      const ui = (0, ei.u)(ii, zu);
      return ui.isInitialized() ? ui.getImmediate() : Bu(ii)
    }

    function Bu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ui = (0, ei.u)(ii, zu);
      if (Ui.isInitialized()) {
        const ii = Ui.getImmediate();
        if ((0, Wi.s)(ui, Ui.getOptions())) return ii;
        throw Ou.create("already-initialized")
      }
      return Ui.initialize({
        options: ui
      })
    }
    async function pu() {
      if ((0, Wi.N)()) return !1;
      if (!(0, Wi.i)()) return !1;
      if (!(0, Wi.T)()) return !1;
      try {
        return await (0, Wi.ab)()
      } catch (ii) {
        return !1
      }
    }

    function Lu(ii, ui, Ui) {
      ii = (0, Wi.H)(ii), async function(ii, ui, Ui, ei) {
        if (ei && ei.global) return ii("set", {
          screen_name: Ui
        }), Promise.resolve();
        ii("config", await ui, {
          update: !0,
          screen_name: Ui
        })
      }(xu, Ku[ii.app.options.appId], ui, Ui).catch((ii => du.error(ii)))
    }
    async function Cu(ii) {
      return ii = (0, Wi.H)(ii), async function(ii, ui) {
        const Ui = await ui;
        return new Promise(((ui, ei) => {
          ii("get", Ui, "client_id", (ii => {
            ii || ei(Ou.create("no-client-id")), ui(ii)
          }))
        }))
      }(xu, Ku[ii.app.options.appId])
    }

    function iU(ii, ui, Ui) {
      ii = (0, Wi.H)(ii), async function(ii, ui, Ui, ei) {
        if (ei && ei.global) return ii("set", {
          user_id: Ui
        }), Promise.resolve();
        ii("config", await ui, {
          update: !0,
          user_id: Ui
        })
      }(xu, Ku[ii.app.options.appId], ui, Ui).catch((ii => du.error(ii)))
    }

    function uU(ii, ui, Ui) {
      ii = (0, Wi.H)(ii), async function(ii, ui, Ui, ei) {
        if (ei && ei.global) {
          const ui = {};
          for (const ii of Object.keys(Ui)) ui[`user_properties.${ii}`] = Ui[ii];
          return ii("set", ui), Promise.resolve()
        }
        ii("config", await ui, {
          update: !0,
          user_properties: Ui
        })
      }(xu, Ku[ii.app.options.appId], ui, Ui).catch((ii => du.error(ii)))
    }

    function UU(ii, ui) {
      ii = (0, Wi.H)(ii), async function(ii, ui) {
        const Ui = await ii;
        window[`ga-disable-${Ui}`] = !ui
      }(Ku[ii.app.options.appId], ui).catch((ii => du.error(ii)))
    }

    function eU(ii) {
      xu ? xu("set", ii) : fu(ii)
    }

    function RU(ii, ui, Ui, ei) {
      ii = (0, Wi.H)(ii), async function(ii, ui, Ui, ei, Ri) {
        if (Ri && Ri.global) ii("event", Ui, ei);
        else {
          const Ri = await ui;
          ii("event", Ui, Object.assign(Object.assign({}, ei), {
            send_to: Ri
          }))
        }
      }(xu, Ku[ii.app.options.appId], ui, Ui, ei).catch((ii => du.error(ii)))
    }

    function WU(ii) {
      xu ? xu("consent", "update", ii) : Eu(ii)
    }
    const mU = "@firebase/analytics",
      lU = "0.10.0";
    (0, ei.y)(new mi.h(zu, ((ii, ui) => {
      let {
        options: Ui
      } = ui;
      return Ju(ii.getProvider("app").getImmediate(), ii.getProvider("installations-internal").getImmediate(), Ui)
    }), "PUBLIC")), (0, ei.y)(new mi.h("analytics-internal", (function(ii) {
      try {
        const ui = ii.getProvider(zu).getImmediate();
        return {
          logEvent: (ii, Ui, ei) => RU(ui, ii, Ui, ei)
        }
      } catch (ui) {
        throw Ou.create("interop-component-reg-failed", {
          reason: ui
        })
      }
    }), "PRIVATE")), (0, ei.P)(mU, lU), (0, ei.P)(mU, lU, "esm2017")
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);