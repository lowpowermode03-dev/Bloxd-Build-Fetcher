/*! For license information please see n07lhx.340.b12590e7.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  43948: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      getAnalytics: () => ym,
      getGoogleAnalyticsClientId: () => sm,
      initializeAnalytics: () => Fm,
      isSupported: () => fm,
      logEvent: () => hG,
      setAnalyticsCollectionEnabled: () => GG,
      setConsent: () => cG,
      setCurrentScreen: () => rm,
      setDefaultEventParameters: () => QG,
      setUserId: () => kG,
      setUserProperties: () => mG,
      settings: () => zm
    });
    var Qk = Gk(43929),
      hk = Gk(43946),
      ck = Gk(43939),
      xk = Gk(43934);
    let Hk, Jk;
    const dk = new WeakMap,
      Zk = new WeakMap,
      jk = new WeakMap,
      Mk = new WeakMap,
      nk = new WeakMap;
    let ek = {
      get(kk, mk, Gk) {
        if (kk instanceof IDBTransaction) {
          if ("done" === mk) return Zk.get(kk);
          if ("objectStoreNames" === mk) return kk.objectStoreNames || jk.get(kk);
          if ("store" === mk) return Gk.objectStoreNames[1] ? void 0 : Gk.objectStore(Gk.objectStoreNames[0])
        }
        return gk(kk[mk])
      },
      set: (kk, mk, Gk) => (kk[mk] = Gk, !0),
      has: (kk, mk) => kk instanceof IDBTransaction && ("done" === mk || "store" === mk) || mk in kk
    };

    function Xk(kk) {
      return kk !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Jk || (Jk = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(kk) ? function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return kk.apply(lk(this), Gk), gk(dk.get(this))
      } : function() {
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        return gk(kk.apply(lk(this), Gk))
      } : function(mk) {
        for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
        const ck = kk.call(lk(this), mk, ...Qk);
        return jk.set(ck, mk.sort ? mk.sort() : [mk]), gk(ck)
      }
    }

    function Uk(kk) {
      return "function" === typeof kk ? Xk(kk) : (kk instanceof IDBTransaction && function(kk) {
        if (Zk.has(kk)) return;
        const mk = new Promise(((mk, Gk) => {
          const Qk = () => {
              kk.removeEventListener("complete", hk), kk.removeEventListener("error", ck), kk.removeEventListener("abort", ck)
            },
            hk = () => {
              mk(), Qk()
            },
            ck = () => {
              Gk(kk.error || new DOMException("AbortError", "AbortError")), Qk()
            };
          kk.addEventListener("complete", hk), kk.addEventListener("error", ck), kk.addEventListener("abort", ck)
        }));
        Zk.set(kk, mk)
      }(kk), mk = kk, (Hk || (Hk = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((kk => mk instanceof kk)) ? new Proxy(kk, ek) : kk);
      var mk
    }

    function gk(kk) {
      if (kk instanceof IDBRequest) return function(kk) {
        const mk = new Promise(((mk, Gk) => {
          const Qk = () => {
              kk.removeEventListener("success", hk), kk.removeEventListener("error", ck)
            },
            hk = () => {
              mk(gk(kk.result)), Qk()
            },
            ck = () => {
              Gk(kk.error), Qk()
            };
          kk.addEventListener("success", hk), kk.addEventListener("error", ck)
        }));
        return mk.then((mk => {
          mk instanceof IDBCursor && dk.set(mk, kk)
        })).catch((() => {})), nk.set(mk, kk), mk
      }(kk);
      if (Mk.has(kk)) return Mk.get(kk);
      const mk = Uk(kk);
      return mk !== kk && (Mk.set(kk, mk), nk.set(mk, kk)), mk
    }
    const lk = kk => nk.get(kk);
    const pk = ["get", "getKey", "getAll", "getAllKeys", "count"],
      qk = ["put", "add", "delete", "clear"],
      Ck = new Map;

    function Rk(kk, mk) {
      if (!(kk instanceof IDBDatabase) || mk in kk || "string" !== typeof mk) return;
      if (Ck.get(mk)) return Ck.get(mk);
      const Gk = mk.replace(/FromIndex$/, ""),
        Qk = mk !== Gk,
        hk = qk.includes(Gk);
      if (!(Gk in (Qk ? IDBIndex : IDBObjectStore).prototype) || !hk && !pk.includes(Gk)) return;
      const ck = async function(kk) {
        const mk = this.transaction(kk, hk ? "readwrite" : "readonly");
        let ck = mk.store;
        for (var xk = arguments.length, Hk = new Array(xk > 1 ? xk - 1 : 0), Jk = 1; Jk < xk; Jk++) Hk[Jk - 1] = arguments[Jk];
        return Qk && (ck = ck.index(Hk.shift())), (await Promise.all([ck[Gk](...Hk), hk && mk.done]))[0]
      };
      return Ck.set(mk, ck), ck
    }
    ek = (kk => ({
      ...kk,
      get: (mk, Gk, Qk) => Rk(mk, Gk) || kk.get(mk, Gk, Qk),
      has: (mk, Gk) => !!Rk(mk, Gk) || kk.has(mk, Gk)
    }))(ek);
    const Pk = "@firebase/installations",
      Lk = "0.6.4",
      ik = 1e4,
      Ik = `w:${Lk}`,
      Tk = "FIS_v2",
      vk = 36e5,
      Sk = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      uk = new ck.c("installations", "Installations", Sk);

    function Dk(kk) {
      return kk instanceof ck.d && kk.code.includes("request-failed")
    }

    function ak(kk) {
      let {
        projectId: mk
      } = kk;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${mk}/installations`
    }

    function wk(kk) {
      return {
        token: kk.token,
        requestStatus: 2,
        expiresIn: (mk = kk.expiresIn, Number(mk.replace("s", "000"))),
        creationTime: Date.now()
      };
      var mk
    }
    async function Ek(kk, mk) {
      const Gk = (await mk.json()).error;
      return uk.create("request-failed", {
        requestName: kk,
        serverCode: Gk.code,
        serverMessage: Gk.message,
        serverStatus: Gk.status
      })
    }

    function Yk(kk) {
      let {
        apiKey: mk
      } = kk;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": mk
      })
    }

    function Ok(kk, mk) {
      let {
        refreshToken: Gk
      } = mk;
      const Qk = Yk(kk);
      return Qk.append("Authorization", function(kk) {
        return `${Tk} ${kk}`
      }(Gk)), Qk
    }
    async function Kk(kk) {
      const mk = await kk();
      return mk.status >= 500 && mk.status < 600 ? kk() : mk
    }

    function bk(kk) {
      return new Promise((mk => {
        setTimeout(mk, kk)
      }))
    }
    const tk = /^[cdef][\w-]{21}$/;

    function Bk() {
      try {
        const kk = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(kk), kk[0] = 112 + kk[0] % 16;
        const mk = function(kk) {
          const mk = (Gk = kk, btoa(String.fromCharCode(...Gk)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Gk;
          return mk.substr(0, 22)
        }(kk);
        return tk.test(mk) ? mk : ""
      } catch (kk) {
        return ""
      }
    }

    function Nk(kk) {
      return `${kk.appName}!${kk.appId}`
    }
    const Wk = new Map;

    function Vk(kk, mk) {
      const Gk = Nk(kk);
      zk(Gk, mk),
        function(kk, mk) {
          const Gk = yk();
          Gk && Gk.postMessage({
            key: kk,
            fid: mk
          });
          Fk()
        }(Gk, mk)
    }

    function zk(kk, mk) {
      const Gk = Wk.get(kk);
      if (Gk)
        for (const Qk of Gk) Qk(mk)
    }
    let Ak = null;

    function yk() {
      return !Ak && "BroadcastChannel" in self && (Ak = new BroadcastChannel("[Firebase] FID Change"), Ak.onmessage = kk => {
        zk(kk.data.key, kk.data.fid)
      }), Ak
    }

    function Fk() {
      0 === Wk.size && Ak && (Ak.close(), Ak = null)
    }
    const fk = "firebase-installations-store";
    let rk = null;

    function sk() {
      return rk || (rk = function(kk, mk) {
        let {
          blocked: Gk,
          upgrade: Qk,
          blocking: hk,
          terminated: ck
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const xk = indexedDB.open(kk, mk),
          Hk = gk(xk);
        return Qk && xk.addEventListener("upgradeneeded", (kk => {
          Qk(gk(xk.result), kk.oldVersion, kk.newVersion, gk(xk.transaction))
        })), Gk && xk.addEventListener("blocked", (() => Gk())), Hk.then((kk => {
          ck && kk.addEventListener("close", (() => ck())), hk && kk.addEventListener("versionchange", (() => hk()))
        })).catch((() => {})), Hk
      }("firebase-installations-database", 1, {
        upgrade: (kk, mk) => {
          if (0 === mk) kk.createObjectStore(fk)
        }
      })), rk
    }
    async function km(kk, mk) {
      const Gk = Nk(kk),
        Qk = (await sk()).transaction(fk, "readwrite"),
        hk = Qk.objectStore(fk),
        ck = await hk.get(Gk);
      return await hk.put(mk, Gk), await Qk.done, ck && ck.fid === mk.fid || Vk(kk, mk.fid), mk
    }
    async function mm(kk) {
      const mk = Nk(kk),
        Gk = (await sk()).transaction(fk, "readwrite");
      await Gk.objectStore(fk).delete(mk), await Gk.done
    }
    async function Gm(kk, mk) {
      const Gk = Nk(kk),
        Qk = (await sk()).transaction(fk, "readwrite"),
        hk = Qk.objectStore(fk),
        ck = await hk.get(Gk),
        xk = mk(ck);
      return void 0 === xk ? await hk.delete(Gk) : await hk.put(xk, Gk), await Qk.done, !xk || ck && ck.fid === xk.fid || Vk(kk, xk.fid), xk
    }
    async function Qm(kk) {
      let mk;
      const Gk = await Gm(kk.appConfig, (Gk => {
        const Qk = function(kk) {
            const mk = kk || {
              fid: Bk(),
              registrationStatus: 0
            };
            return xm(mk)
          }(Gk),
          hk = function(kk, mk) {
            if (0 === mk.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: mk,
                  registrationPromise: Promise.reject(uk.create("app-offline"))
                }
              }
              const Gk = {
                  fid: mk.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Qk = async function(kk, mk) {
                  try {
                    const Gk = await async function(kk, mk) {
                      let {
                        appConfig: Gk,
                        heartbeatServiceProvider: Qk
                      } = kk, {
                        fid: hk
                      } = mk;
                      const ck = ak(Gk),
                        xk = Yk(Gk),
                        Hk = Qk.getImmediate({
                          optional: !0
                        });
                      if (Hk) {
                        const kk = await Hk.getHeartbeatsHeader();
                        kk && xk.append("x-firebase-client", kk)
                      }
                      const Jk = {
                          fid: hk,
                          authVersion: Tk,
                          appId: Gk.appId,
                          sdkVersion: Ik
                        },
                        dk = {
                          method: "POST",
                          headers: xk,
                          body: JSON.stringify(Jk)
                        },
                        Zk = await Kk((() => fetch(ck, dk)));
                      if (Zk.ok) {
                        const kk = await Zk.json();
                        return {
                          fid: kk.fid || hk,
                          registrationStatus: 2,
                          refreshToken: kk.refreshToken,
                          authToken: wk(kk.authToken)
                        }
                      }
                      throw await Ek("Create Installation", Zk)
                    }(kk, mk);
                    return km(kk.appConfig, Gk)
                  } catch (Gk) {
                    throw Dk(Gk) && 409 === Gk.customData.serverCode ? await mm(kk.appConfig) : await km(kk.appConfig, {
                      fid: mk.fid,
                      registrationStatus: 0
                    }), Gk
                  }
                }(kk, Gk);
              return {
                installationEntry: Gk,
                registrationPromise: Qk
              }
            }
            return 1 === mk.registrationStatus ? {
              installationEntry: mk,
              registrationPromise: hm(kk)
            } : {
              installationEntry: mk
            }
          }(kk, Qk);
        return mk = hk.registrationPromise, hk.installationEntry
      }));
      return "" === Gk.fid ? {
        installationEntry: await mk
      } : {
        installationEntry: Gk,
        registrationPromise: mk
      }
    }
    async function hm(kk) {
      let mk = await cm(kk.appConfig);
      for (; 1 === mk.registrationStatus;) await bk(100), mk = await cm(kk.appConfig);
      if (0 === mk.registrationStatus) {
        const {
          installationEntry: mk,
          registrationPromise: Gk
        } = await Qm(kk);
        return Gk || mk
      }
      return mk
    }

    function cm(kk) {
      return Gm(kk, (kk => {
        if (!kk) throw uk.create("installation-not-found");
        return xm(kk)
      }))
    }

    function xm(kk) {
      return 1 === (mk = kk).registrationStatus && mk.registrationTime + ik < Date.now() ? {
        fid: kk.fid,
        registrationStatus: 0
      } : kk;
      var mk
    }
    async function Hm(kk, mk) {
      let {
        appConfig: Gk,
        heartbeatServiceProvider: Qk
      } = kk;
      const hk = function(kk, mk) {
          let {
            fid: Gk
          } = mk;
          return `${ak(kk)}/${Gk}/authTokens:generate`
        }(Gk, mk),
        ck = Ok(Gk, mk),
        xk = Qk.getImmediate({
          optional: !0
        });
      if (xk) {
        const kk = await xk.getHeartbeatsHeader();
        kk && ck.append("x-firebase-client", kk)
      }
      const Hk = {
          installation: {
            sdkVersion: Ik,
            appId: Gk.appId
          }
        },
        Jk = {
          method: "POST",
          headers: ck,
          body: JSON.stringify(Hk)
        },
        dk = await Kk((() => fetch(hk, Jk)));
      if (dk.ok) {
        return wk(await dk.json())
      }
      throw await Ek("Generate Auth Token", dk)
    }
    async function Jm(kk) {
      let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Qk = await Gm(kk.appConfig, (Qk => {
        if (!Zm(Qk)) throw uk.create("not-registered");
        const hk = Qk.authToken;
        if (!Gk && function(kk) {
            return 2 === kk.requestStatus && ! function(kk) {
              const mk = Date.now();
              return mk < kk.creationTime || kk.creationTime + kk.expiresIn < mk + vk
            }(kk)
          }(hk)) return Qk;
        if (1 === hk.requestStatus) return mk = async function(kk, mk) {
          let Gk = await dm(kk.appConfig);
          for (; 1 === Gk.authToken.requestStatus;) await bk(100), Gk = await dm(kk.appConfig);
          const Qk = Gk.authToken;
          return 0 === Qk.requestStatus ? Jm(kk, mk) : Qk
        }(kk, Gk), Qk;
        {
          if (!navigator.onLine) throw uk.create("app-offline");
          const Gk = function(kk) {
            const mk = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, kk), {
              authToken: mk
            })
          }(Qk);
          return mk = async function(kk, mk) {
            try {
              const Gk = await Hm(kk, mk),
                Qk = Object.assign(Object.assign({}, mk), {
                  authToken: Gk
                });
              return await km(kk.appConfig, Qk), Gk
            } catch (Gk) {
              if (!Dk(Gk) || 401 !== Gk.customData.serverCode && 404 !== Gk.customData.serverCode) {
                const Gk = Object.assign(Object.assign({}, mk), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await km(kk.appConfig, Gk)
              } else await mm(kk.appConfig);
              throw Gk
            }
          }(kk, Gk), Gk
        }
      }));
      return mk ? await mk : Qk.authToken
    }

    function dm(kk) {
      return Gm(kk, (kk => {
        if (!Zm(kk)) throw uk.create("not-registered");
        const mk = kk.authToken;
        return 1 === (Gk = mk).requestStatus && Gk.requestTime + ik < Date.now() ? Object.assign(Object.assign({}, kk), {
          authToken: {
            requestStatus: 0
          }
        }) : kk;
        var Gk
      }))
    }

    function Zm(kk) {
      return void 0 !== kk && 2 === kk.registrationStatus
    }
    async function jm(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Gk = kk;
      await async function(kk) {
        const {
          registrationPromise: mk
        } = await Qm(kk);
        mk && await mk
      }(Gk);
      return (await Jm(Gk, mk)).token
    }

    function Mm(kk) {
      return uk.create("missing-app-config-values", {
        valueName: kk
      })
    }
    const nm = "installations",
      em = kk => {
        const mk = kk.getProvider("app").getImmediate(),
          Gk = function(kk) {
            if (!kk || !kk.options) throw Mm("App Configuration");
            if (!kk.name) throw Mm("App Name");
            const mk = ["projectId", "apiKey", "appId"];
            for (const Gk of mk)
              if (!kk.options[Gk]) throw Mm(Gk);
            return {
              appName: kk.name,
              projectId: kk.options.projectId,
              apiKey: kk.options.apiKey,
              appId: kk.options.appId
            }
          }(mk);
        return {
          app: mk,
          appConfig: Gk,
          heartbeatServiceProvider: (0, Qk.q)(mk, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Xm = kk => {
        const mk = kk.getProvider("app").getImmediate(),
          Gk = (0, Qk.q)(mk, nm).getImmediate();
        return {
          getId: () => async function(kk) {
            const mk = kk,
              {
                installationEntry: Gk,
                registrationPromise: Qk
              } = await Qm(mk);
            return Qk ? Qk.catch(console.error) : Jm(mk).catch(console.error), Gk.fid
          }(Gk),
          getToken: kk => jm(Gk, kk)
        }
      };
    (0, Qk.s)(new xk.i(nm, em, "PUBLIC")), (0, Qk.s)(new xk.i("installations-internal", Xm, "PRIVATE")), (0, Qk.M)(Pk, Lk), (0, Qk.M)(Pk, Lk, "esm2017");
    const Um = "analytics",
      gm = "https://www.googletagmanager.com/gtag/js",
      lm = new hk.f("@firebase/analytics"),
      pm = {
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
      qm = new ck.c("analytics", "Analytics", pm);

    function Cm(kk) {
      if (!kk.startsWith(gm)) {
        const mk = qm.create("invalid-gtag-resource", {
          gtagURL: kk
        });
        return lm.warn(mk.message), ""
      }
      return kk
    }

    function om(kk) {
      return Promise.all(kk.map((kk => kk.catch((kk => kk)))))
    }

    function Rm(kk, mk) {
      const Gk = function(kk, mk) {
          let Gk;
          return window.trustedTypes && (Gk = window.trustedTypes.createPolicy(kk, mk)), Gk
        }("firebase-js-sdk-policy", {
          createScriptURL: Cm
        }),
        Qk = document.createElement("script"),
        hk = `${gm}?l=${kk}&id=${mk}`;
      Qk.src = Gk ? null === Gk || void 0 === Gk ? void 0 : Gk.createScriptURL(hk) : hk, Qk.async = !0, document.head.appendChild(Qk)
    }

    function Pm(kk, mk, Gk, Qk) {
      return async function(hk) {
        try {
          for (var ck = arguments.length, xk = new Array(ck > 1 ? ck - 1 : 0), Hk = 1; Hk < ck; Hk++) xk[Hk - 1] = arguments[Hk];
          if ("event" === hk) {
            const [Qk, hk] = xk;
            await async function(kk, mk, Gk, Qk, hk) {
              try {
                let ck = [];
                if (hk && hk.send_to) {
                  let kk = hk.send_to;
                  Array.isArray(kk) || (kk = [kk]);
                  const Qk = await om(Gk);
                  for (const Gk of kk) {
                    const kk = Qk.find((kk => kk.measurementId === Gk)),
                      hk = kk && mk[kk.appId];
                    if (!hk) {
                      ck = [];
                      break
                    }
                    ck.push(hk)
                  }
                }
                0 === ck.length && (ck = Object.values(mk)), await Promise.all(ck), kk("event", Qk, hk || {})
              } catch (ck) {
                lm.error(ck)
              }
            }(kk, mk, Gk, Qk, hk)
          } else if ("config" === hk) {
            const [hk, ck] = xk;
            await async function(kk, mk, Gk, Qk, hk, ck) {
              const xk = Qk[hk];
              try {
                if (xk) await mk[xk];
                else {
                  const kk = (await om(Gk)).find((kk => kk.measurementId === hk));
                  kk && await mk[kk.appId]
                }
              } catch (Hk) {
                lm.error(Hk)
              }
              kk("config", hk, ck)
            }(kk, mk, Gk, Qk, hk, ck)
          } else if ("consent" === hk) {
            const [mk] = xk;
            kk("consent", "update", mk)
          } else if ("get" === hk) {
            const [mk, Gk, Qk] = xk;
            kk("get", mk, Gk, Qk)
          } else if ("set" === hk) {
            const [mk] = xk;
            kk("set", mk)
          } else kk(hk, ...xk)
        } catch (Jk) {
          lm.error(Jk)
        }
      }
    }
    const Lm = new class {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = kk, this.intervalMillis = mk
      }
      getThrottleMetadata(kk) {
        return this.throttleMetadata[kk]
      }
      setThrottleMetadata(kk, mk) {
        this.throttleMetadata[kk] = mk
      }
      deleteThrottleMetadata(kk) {
        delete this.throttleMetadata[kk]
      }
    };

    function im(kk) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": kk
      })
    }
    async function Im(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lm,
        Gk = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Qk,
        apiKey: hk,
        measurementId: ck
      } = kk.options;
      if (!Qk) throw qm.create("no-app-id");
      if (!hk) {
        if (ck) return {
          measurementId: ck,
          appId: Qk
        };
        throw qm.create("no-api-key")
      }
      const xk = mk.getThrottleMetadata(Qk) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Hk = new Sm;
      return setTimeout((async () => {
        Hk.abort()
      }), void 0 !== Gk ? Gk : 6e4), Tm({
        appId: Qk,
        apiKey: hk,
        measurementId: ck
      }, xk, Hk, mk)
    }
    async function Tm(kk, mk, Gk) {
      let {
        throttleEndTimeMillis: Qk,
        backoffCount: hk
      } = mk, xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lm;
      var Hk;
      const {
        appId: Jk,
        measurementId: dk
      } = kk;
      try {
        await
        function(kk, mk) {
          return new Promise(((Gk, Qk) => {
            const hk = Math.max(mk - Date.now(), 0),
              ck = setTimeout(Gk, hk);
            kk.addEventListener((() => {
              clearTimeout(ck), Qk(qm.create("fetch-throttle", {
                throttleEndTimeMillis: mk
              }))
            }))
          }))
        }(Gk, Qk)
      } catch (Zk) {
        if (dk) return lm.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dk} provided in the "measurementId" field in the local Firebase config. [${null===Zk||void 0===Zk?void 0:Zk.message}]`), {
          appId: Jk,
          measurementId: dk
        };
        throw Zk
      }
      try {
        const mk = await async function(kk) {
          var mk;
          const {
            appId: Gk,
            apiKey: Qk
          } = kk, hk = {
            method: "GET",
            headers: im(Qk)
          }, ck = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Gk), xk = await fetch(ck, hk);
          if (200 !== xk.status && 304 !== xk.status) {
            let kk = "";
            try {
              const Gk = await xk.json();
              (null === (mk = Gk.error) || void 0 === mk ? void 0 : mk.message) && (kk = Gk.error.message)
            } catch (Hk) {}
            throw qm.create("config-fetch-failed", {
              httpStatus: xk.status,
              responseMessage: kk
            })
          }
          return xk.json()
        }(kk);
        return xk.deleteThrottleMetadata(Jk), mk
      } catch (Zk) {
        const mk = Zk;
        if (! function(kk) {
            if (!(kk instanceof ck.d) || !kk.customData) return !1;
            const mk = Number(kk.customData.httpStatus);
            return 429 === mk || 500 === mk || 503 === mk || 504 === mk
          }(mk)) {
          if (xk.deleteThrottleMetadata(Jk), dk) return lm.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dk} provided in the "measurementId" field in the local Firebase config. [${null===mk||void 0===mk?void 0:mk.message}]`), {
            appId: Jk,
            measurementId: dk
          };
          throw Zk
        }
        const Qk = 503 === Number(null === (Hk = null === mk || void 0 === mk ? void 0 : mk.customData) || void 0 === Hk ? void 0 : Hk.httpStatus) ? (0, ck.r)(hk, xk.intervalMillis, 30) : (0, ck.r)(hk, xk.intervalMillis),
          jk = {
            throttleEndTimeMillis: Date.now() + Qk,
            backoffCount: hk + 1
          };
        return xk.setThrottleMetadata(Jk, jk), lm.debug(`Calling attemptFetch again in ${Qk} millis`), Tm(kk, jk, Gk, xk)
      }
    }
    class Sm {
      constructor() {
        this.listeners = []
      }
      addEventListener(kk) {
        this.listeners.push(kk)
      }
      abort() {
        this.listeners.forEach((kk => kk()))
      }
    }
    let um, Dm;

    function am(kk) {
      Dm = kk
    }

    function wm(kk) {
      um = kk
    }
    async function Em(kk, mk, Gk, Qk, hk, xk, Hk) {
      var Jk;
      const dk = Im(kk);
      dk.then((mk => {
        Gk[mk.measurementId] = mk.appId, kk.options.measurementId && mk.measurementId !== kk.options.measurementId && lm.warn(`The measurement ID in the local Firebase config (${kk.options.measurementId}) does not match the measurement ID fetched from the server (${mk.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((kk => lm.error(kk))), mk.push(dk);
      const Zk = async function() {
        if (!(0, ck.X)()) return lm.warn(qm.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, ck.gb)()
        } catch (kk) {
          return lm.warn(qm.create("indexeddb-unavailable", {
            errorInfo: null === kk || void 0 === kk ? void 0 : kk.toString()
          }).message), !1
        }
        return !0
      }().then((kk => kk ? Qk.getId() : void 0)), [jk, Mk] = await Promise.all([dk, Zk]);
      (function(kk) {
        const mk = window.document.getElementsByTagName("script");
        for (const Gk of Object.values(mk))
          if (Gk.src && Gk.src.includes(gm) && Gk.src.includes(kk)) return Gk;
        return null
      })(xk) || Rm(xk, jk.measurementId), Dm && (hk("consent", "default", Dm), am(void 0)), hk("js", new Date);
      const nk = null !== (Jk = null === Hk || void 0 === Hk ? void 0 : Hk.config) && void 0 !== Jk ? Jk : {};
      return nk.origin = "firebase", nk.update = !0, null != Mk && (nk.firebase_id = Mk), hk("config", jk.measurementId, nk), um && (hk("set", um), wm(void 0)), jk.measurementId
    }
    class Ym {
      constructor(kk) {
        this.app = kk
      }
      _delete() {
        return delete Om[this.app.options.appId], Promise.resolve()
      }
    }
    let Om = {},
      Km = [];
    const bm = {};
    let tm, Bm, Nm = "dataLayer",
      Wm = "gtag",
      Vm = !1;

    function zm(kk) {
      if (Vm) throw qm.create("already-initialized");
      kk.dataLayerName && (Nm = kk.dataLayerName), kk.gtagName && (Wm = kk.gtagName)
    }

    function Am(kk, mk, Gk) {
      ! function() {
        const kk = [];
        if ((0, ck.O)() && kk.push("This is a browser extension environment."), (0, ck.h)() || kk.push("Cookies are not available."), kk.length > 0) {
          const mk = kk.map(((kk, mk) => `(${mk+1}) ${kk}`)).join(" "),
            Gk = qm.create("invalid-analytics-context", {
              errorInfo: mk
            });
          lm.warn(Gk.message)
        }
      }();
      const Qk = kk.options.appId;
      if (!Qk) throw qm.create("no-app-id");
      if (!kk.options.apiKey) {
        if (!kk.options.measurementId) throw qm.create("no-api-key");
        lm.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${kk.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Om[Qk]) throw qm.create("already-exists", {
        id: Qk
      });
      if (!Vm) {
        ! function(kk) {
          let mk = [];
          Array.isArray(window[kk]) ? mk = window[kk] : window[kk] = mk
        }(Nm);
        const {
          wrappedGtag: kk,
          gtagCore: mk
        } = function(kk, mk, Gk, Qk, hk) {
          let ck = function() {
            for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
            window[Qk].push(arguments)
          };
          return window[hk] && "function" === typeof window[hk] && (ck = window[hk]), window[hk] = Pm(ck, kk, mk, Gk), {
            gtagCore: ck,
            wrappedGtag: window[hk]
          }
        }(Om, Km, bm, Nm, Wm);
        Bm = kk, tm = mk, Vm = !0
      }
      Om[Qk] = Em(kk, Km, bm, mk, tm, Nm, Gk);
      return new Ym(kk)
    }

    function ym() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.D)();
      kk = (0, ck.I)(kk);
      const mk = (0, Qk.q)(kk, Um);
      return mk.isInitialized() ? mk.getImmediate() : Fm(kk)
    }

    function Fm(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gk = (0, Qk.q)(kk, Um);
      if (Gk.isInitialized()) {
        const kk = Gk.getImmediate();
        if ((0, ck.x)(mk, Gk.getOptions())) return kk;
        throw qm.create("already-initialized")
      }
      return Gk.initialize({
        options: mk
      })
    }
    async function fm() {
      if ((0, ck.O)()) return !1;
      if (!(0, ck.h)()) return !1;
      if (!(0, ck.X)()) return !1;
      try {
        return await (0, ck.gb)()
      } catch (kk) {
        return !1
      }
    }

    function rm(kk, mk, Gk) {
      kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk) {
        if (Qk && Qk.global) return kk("set", {
          screen_name: Gk
        }), Promise.resolve();
        kk("config", await mk, {
          update: !0,
          screen_name: Gk
        })
      }(Bm, Om[kk.app.options.appId], mk, Gk).catch((kk => lm.error(kk)))
    }
    async function sm(kk) {
      return kk = (0, ck.I)(kk), async function(kk, mk) {
        const Gk = await mk;
        return new Promise(((mk, Qk) => {
          kk("get", Gk, "client_id", (kk => {
            kk || Qk(qm.create("no-client-id")), mk(kk)
          }))
        }))
      }(Bm, Om[kk.app.options.appId])
    }

    function kG(kk, mk, Gk) {
      kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk) {
        if (Qk && Qk.global) return kk("set", {
          user_id: Gk
        }), Promise.resolve();
        kk("config", await mk, {
          update: !0,
          user_id: Gk
        })
      }(Bm, Om[kk.app.options.appId], mk, Gk).catch((kk => lm.error(kk)))
    }

    function mG(kk, mk, Gk) {
      kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk) {
        if (Qk && Qk.global) {
          const mk = {};
          for (const kk of Object.keys(Gk)) mk[`user_properties.${kk}`] = Gk[kk];
          return kk("set", mk), Promise.resolve()
        }
        kk("config", await mk, {
          update: !0,
          user_properties: Gk
        })
      }(Bm, Om[kk.app.options.appId], mk, Gk).catch((kk => lm.error(kk)))
    }

    function GG(kk, mk) {
      kk = (0, ck.I)(kk), async function(kk, mk) {
        const Gk = await kk;
        window[`ga-disable-${Gk}`] = !mk
      }(Om[kk.app.options.appId], mk).catch((kk => lm.error(kk)))
    }

    function QG(kk) {
      Bm ? Bm("set", kk) : wm(kk)
    }

    function hG(kk, mk, Gk, Qk) {
      kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk, hk) {
        if (hk && hk.global) kk("event", Gk, Qk);
        else {
          const hk = await mk;
          kk("event", Gk, Object.assign(Object.assign({}, Qk), {
            send_to: hk
          }))
        }
      }(Bm, Om[kk.app.options.appId], mk, Gk, Qk).catch((kk => lm.error(kk)))
    }

    function cG(kk) {
      Bm ? Bm("consent", "update", kk) : am(kk)
    }
    const xG = "@firebase/analytics",
      HG = "0.10.0";
    (0, Qk.s)(new xk.i(Um, ((kk, mk) => {
      let {
        options: Gk
      } = mk;
      return Am(kk.getProvider("app").getImmediate(), kk.getProvider("installations-internal").getImmediate(), Gk)
    }), "PUBLIC")), (0, Qk.s)(new xk.i("analytics-internal", (function(kk) {
      try {
        const mk = kk.getProvider(Um).getImmediate();
        return {
          logEvent: (kk, Gk, Qk) => hG(mk, kk, Gk, Qk)
        }
      } catch (mk) {
        throw qm.create("interop-component-reg-failed", {
          reason: mk
        })
      }
    }), "PRIVATE")), (0, Qk.M)(xG, HG), (0, Qk.M)(xG, HG, "esm2017")
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);