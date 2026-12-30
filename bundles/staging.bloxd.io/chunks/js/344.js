/*! For license information please see sc9uua.344.155c276f.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44710: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      getAnalytics: () => OH,
      getGoogleAnalyticsClientId: () => YH,
      initializeAnalytics: () => fH,
      isSupported: () => GH,
      logEvent: () => dU,
      setAnalyticsCollectionEnabled: () => HU,
      setConsent: () => xU,
      setCurrentScreen: () => wH,
      setDefaultEventParameters: () => UU,
      setUserId: () => iH,
      setUserProperties: () => mU,
      settings: () => VH
    });
    var dm = Um(44680),
      xm = Um(44706),
      Am = Um(44697),
      Dm = Um(44689);
    let Bm, Pm;
    const Lm = new WeakMap,
      Fm = new WeakMap,
      hm = new WeakMap,
      bm = new WeakMap,
      am = new WeakMap;
    let km = {
      get(mm, Hm, Um) {
        if (mm instanceof IDBTransaction) {
          if ("done" === Hm) return Fm.get(mm);
          if ("objectStoreNames" === Hm) return mm.objectStoreNames || hm.get(mm);
          if ("store" === Hm) return Um.objectStoreNames[1] ? void 0 : Um.objectStore(Um.objectStoreNames[0])
        }
        return Im(mm[Hm])
      },
      set: (mm, Hm, Um) => (mm[Hm] = Um, !0),
      has: (mm, Hm) => mm instanceof IDBTransaction && ("done" === Hm || "store" === Hm) || Hm in mm
    };

    function Rm(mm) {
      return mm !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Pm || (Pm = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(mm) ? function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return mm.apply(Nm(this), Um), Im(Lm.get(this))
      } : function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return Im(mm.apply(Nm(this), Um))
      } : function(Hm) {
        for (var Um = arguments.length, dm = new Array(Um > 1 ? Um - 1 : 0), xm = 1; xm < Um; xm++) dm[xm - 1] = arguments[xm];
        const Am = mm.call(Nm(this), Hm, ...dm);
        return hm.set(Am, Hm.sort ? Hm.sort() : [Hm]), Im(Am)
      }
    }

    function lm(mm) {
      return "function" === typeof mm ? Rm(mm) : (mm instanceof IDBTransaction && function(mm) {
        if (Fm.has(mm)) return;
        const Hm = new Promise(((Hm, Um) => {
          const dm = () => {
              mm.removeEventListener("complete", xm), mm.removeEventListener("error", Am), mm.removeEventListener("abort", Am)
            },
            xm = () => {
              Hm(), dm()
            },
            Am = () => {
              Um(mm.error || new DOMException("AbortError", "AbortError")), dm()
            };
          mm.addEventListener("complete", xm), mm.addEventListener("error", Am), mm.addEventListener("abort", Am)
        }));
        Fm.set(mm, Hm)
      }(mm), Hm = mm, (Bm || (Bm = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((mm => Hm instanceof mm)) ? new Proxy(mm, km) : mm);
      var Hm
    }

    function Im(mm) {
      if (mm instanceof IDBRequest) return function(mm) {
        const Hm = new Promise(((Hm, Um) => {
          const dm = () => {
              mm.removeEventListener("success", xm), mm.removeEventListener("error", Am)
            },
            xm = () => {
              Hm(Im(mm.result)), dm()
            },
            Am = () => {
              Um(mm.error), dm()
            };
          mm.addEventListener("success", xm), mm.addEventListener("error", Am)
        }));
        return Hm.then((Hm => {
          Hm instanceof IDBCursor && Lm.set(Hm, mm)
        })).catch((() => {})), am.set(Hm, mm), Hm
      }(mm);
      if (bm.has(mm)) return bm.get(mm);
      const Hm = lm(mm);
      return Hm !== mm && (bm.set(mm, Hm), am.set(Hm, mm)), Hm
    }
    const Nm = mm => am.get(mm);
    const sm = ["get", "getKey", "getAll", "getAllKeys", "count"],
      pm = ["put", "add", "delete", "clear"],
      Mm = new Map;

    function Km(mm, Hm) {
      if (!(mm instanceof IDBDatabase) || Hm in mm || "string" !== typeof Hm) return;
      if (Mm.get(Hm)) return Mm.get(Hm);
      const Um = Hm.replace(/FromIndex$/, ""),
        dm = Hm !== Um,
        xm = pm.includes(Um);
      if (!(Um in (dm ? IDBIndex : IDBObjectStore).prototype) || !xm && !sm.includes(Um)) return;
      const Am = async function(mm) {
        const Hm = this.transaction(mm, xm ? "readwrite" : "readonly");
        let Am = Hm.store;
        for (var Dm = arguments.length, Bm = new Array(Dm > 1 ? Dm - 1 : 0), Pm = 1; Pm < Dm; Pm++) Bm[Pm - 1] = arguments[Pm];
        return dm && (Am = Am.index(Bm.shift())), (await Promise.all([Am[Um](...Bm), xm && Hm.done]))[0]
      };
      return Mm.set(Hm, Am), Am
    }
    km = (mm => ({
      ...mm,
      get: (Hm, Um, dm) => Km(Hm, Um) || mm.get(Hm, Um, dm),
      has: (Hm, Um) => !!Km(Hm, Um) || mm.has(Hm, Um)
    }))(km);
    const Qm = "@firebase/installations",
      qm = "0.6.4",
      cm = 1e4,
      Xm = `w:${qm}`,
      tm = "FIS_v2",
      jm = 36e5,
      Zm = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Cm = new Am.h("installations", "Installations", Zm);

    function nm(mm) {
      return mm instanceof Am.l && mm.code.includes("request-failed")
    }

    function om(mm) {
      let {
        projectId: Hm
      } = mm;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Hm}/installations`
    }

    function zm(mm) {
      return {
        token: mm.token,
        requestStatus: 2,
        expiresIn: (Hm = mm.expiresIn, Number(Hm.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Hm
    }
    async function Jm(mm, Hm) {
      const Um = (await Hm.json()).error;
      return Cm.create("request-failed", {
        requestName: mm,
        serverCode: Um.code,
        serverMessage: Um.message,
        serverStatus: Um.status
      })
    }

    function um(mm) {
      let {
        apiKey: Hm
      } = mm;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Hm
      })
    }

    function Tm(mm, Hm) {
      let {
        refreshToken: Um
      } = Hm;
      const dm = um(mm);
      return dm.append("Authorization", function(mm) {
        return `${tm} ${mm}`
      }(Um)), dm
    }
    async function em(mm) {
      const Hm = await mm();
      return Hm.status >= 500 && Hm.status < 600 ? mm() : Hm
    }

    function Sm(mm) {
      return new Promise((Hm => {
        setTimeout(Hm, mm)
      }))
    }
    const rm = /^[cdef][\w-]{21}$/;

    function gm() {
      try {
        const mm = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(mm), mm[0] = 112 + mm[0] % 16;
        const Hm = function(mm) {
          const Hm = (Um = mm, btoa(String.fromCharCode(...Um)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Um;
          return Hm.substr(0, 22)
        }(mm);
        return rm.test(Hm) ? Hm : ""
      } catch (mm) {
        return ""
      }
    }

    function ym(mm) {
      return `${mm.appName}!${mm.appId}`
    }
    const Em = new Map;

    function Vm(mm, Hm) {
      const Um = ym(mm);
      Wm(Um, Hm),
        function(mm, Hm) {
          const Um = fm();
          Um && Um.postMessage({
            key: mm,
            fid: Hm
          });
          Gm()
        }(Um, Hm)
    }

    function Wm(mm, Hm) {
      const Um = Em.get(mm);
      if (Um)
        for (const dm of Um) dm(Hm)
    }
    let Om = null;

    function fm() {
      return !Om && "BroadcastChannel" in self && (Om = new BroadcastChannel("[Firebase] FID Change"), Om.onmessage = mm => {
        Wm(mm.data.key, mm.data.fid)
      }), Om
    }

    function Gm() {
      0 === Em.size && Om && (Om.close(), Om = null)
    }
    const wm = "firebase-installations-store";
    let Ym = null;

    function im() {
      return Ym || (Ym = function(mm, Hm) {
        let {
          blocked: Um,
          upgrade: dm,
          blocking: xm,
          terminated: Am
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Dm = indexedDB.open(mm, Hm),
          Bm = Im(Dm);
        return dm && Dm.addEventListener("upgradeneeded", (mm => {
          dm(Im(Dm.result), mm.oldVersion, mm.newVersion, Im(Dm.transaction))
        })), Um && Dm.addEventListener("blocked", (() => Um())), Bm.then((mm => {
          Am && mm.addEventListener("close", (() => Am())), xm && mm.addEventListener("versionchange", (() => xm()))
        })).catch((() => {})), Bm
      }("firebase-installations-database", 1, {
        upgrade: (mm, Hm) => {
          if (0 === Hm) mm.createObjectStore(wm)
        }
      })), Ym
    }
    async function mH(mm, Hm) {
      const Um = ym(mm),
        dm = (await im()).transaction(wm, "readwrite"),
        xm = dm.objectStore(wm),
        Am = await xm.get(Um);
      return await xm.put(Hm, Um), await dm.done, Am && Am.fid === Hm.fid || Vm(mm, Hm.fid), Hm
    }
    async function HH(mm) {
      const Hm = ym(mm),
        Um = (await im()).transaction(wm, "readwrite");
      await Um.objectStore(wm).delete(Hm), await Um.done
    }
    async function UH(mm, Hm) {
      const Um = ym(mm),
        dm = (await im()).transaction(wm, "readwrite"),
        xm = dm.objectStore(wm),
        Am = await xm.get(Um),
        Dm = Hm(Am);
      return void 0 === Dm ? await xm.delete(Um) : await xm.put(Dm, Um), await dm.done, !Dm || Am && Am.fid === Dm.fid || Vm(mm, Dm.fid), Dm
    }
    async function dH(mm) {
      let Hm;
      const Um = await UH(mm.appConfig, (Um => {
        const dm = function(mm) {
            const Hm = mm || {
              fid: gm(),
              registrationStatus: 0
            };
            return DH(Hm)
          }(Um),
          xm = function(mm, Hm) {
            if (0 === Hm.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Hm,
                  registrationPromise: Promise.reject(Cm.create("app-offline"))
                }
              }
              const Um = {
                  fid: Hm.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                dm = async function(mm, Hm) {
                  try {
                    const Um = await async function(mm, Hm) {
                      let {
                        appConfig: Um,
                        heartbeatServiceProvider: dm
                      } = mm, {
                        fid: xm
                      } = Hm;
                      const Am = om(Um),
                        Dm = um(Um),
                        Bm = dm.getImmediate({
                          optional: !0
                        });
                      if (Bm) {
                        const mm = await Bm.getHeartbeatsHeader();
                        mm && Dm.append("x-firebase-client", mm)
                      }
                      const Pm = {
                          fid: xm,
                          authVersion: tm,
                          appId: Um.appId,
                          sdkVersion: Xm
                        },
                        Lm = {
                          method: "POST",
                          headers: Dm,
                          body: JSON.stringify(Pm)
                        },
                        Fm = await em((() => fetch(Am, Lm)));
                      if (Fm.ok) {
                        const mm = await Fm.json();
                        return {
                          fid: mm.fid || xm,
                          registrationStatus: 2,
                          refreshToken: mm.refreshToken,
                          authToken: zm(mm.authToken)
                        }
                      }
                      throw await Jm("Create Installation", Fm)
                    }(mm, Hm);
                    return mH(mm.appConfig, Um)
                  } catch (Um) {
                    throw nm(Um) && 409 === Um.customData.serverCode ? await HH(mm.appConfig) : await mH(mm.appConfig, {
                      fid: Hm.fid,
                      registrationStatus: 0
                    }), Um
                  }
                }(mm, Um);
              return {
                installationEntry: Um,
                registrationPromise: dm
              }
            }
            return 1 === Hm.registrationStatus ? {
              installationEntry: Hm,
              registrationPromise: xH(mm)
            } : {
              installationEntry: Hm
            }
          }(mm, dm);
        return Hm = xm.registrationPromise, xm.installationEntry
      }));
      return "" === Um.fid ? {
        installationEntry: await Hm
      } : {
        installationEntry: Um,
        registrationPromise: Hm
      }
    }
    async function xH(mm) {
      let Hm = await AH(mm.appConfig);
      for (; 1 === Hm.registrationStatus;) await Sm(100), Hm = await AH(mm.appConfig);
      if (0 === Hm.registrationStatus) {
        const {
          installationEntry: Hm,
          registrationPromise: Um
        } = await dH(mm);
        return Um || Hm
      }
      return Hm
    }

    function AH(mm) {
      return UH(mm, (mm => {
        if (!mm) throw Cm.create("installation-not-found");
        return DH(mm)
      }))
    }

    function DH(mm) {
      return 1 === (Hm = mm).registrationStatus && Hm.registrationTime + cm < Date.now() ? {
        fid: mm.fid,
        registrationStatus: 0
      } : mm;
      var Hm
    }
    async function BH(mm, Hm) {
      let {
        appConfig: Um,
        heartbeatServiceProvider: dm
      } = mm;
      const xm = function(mm, Hm) {
          let {
            fid: Um
          } = Hm;
          return `${om(mm)}/${Um}/authTokens:generate`
        }(Um, Hm),
        Am = Tm(Um, Hm),
        Dm = dm.getImmediate({
          optional: !0
        });
      if (Dm) {
        const mm = await Dm.getHeartbeatsHeader();
        mm && Am.append("x-firebase-client", mm)
      }
      const Bm = {
          installation: {
            sdkVersion: Xm,
            appId: Um.appId
          }
        },
        Pm = {
          method: "POST",
          headers: Am,
          body: JSON.stringify(Bm)
        },
        Lm = await em((() => fetch(xm, Pm)));
      if (Lm.ok) {
        return zm(await Lm.json())
      }
      throw await Jm("Generate Auth Token", Lm)
    }
    async function PH(mm) {
      let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const dm = await UH(mm.appConfig, (dm => {
        if (!FH(dm)) throw Cm.create("not-registered");
        const xm = dm.authToken;
        if (!Um && function(mm) {
            return 2 === mm.requestStatus && ! function(mm) {
              const Hm = Date.now();
              return Hm < mm.creationTime || mm.creationTime + mm.expiresIn < Hm + jm
            }(mm)
          }(xm)) return dm;
        if (1 === xm.requestStatus) return Hm = async function(mm, Hm) {
          let Um = await LH(mm.appConfig);
          for (; 1 === Um.authToken.requestStatus;) await Sm(100), Um = await LH(mm.appConfig);
          const dm = Um.authToken;
          return 0 === dm.requestStatus ? PH(mm, Hm) : dm
        }(mm, Um), dm;
        {
          if (!navigator.onLine) throw Cm.create("app-offline");
          const Um = function(mm) {
            const Hm = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, mm), {
              authToken: Hm
            })
          }(dm);
          return Hm = async function(mm, Hm) {
            try {
              const Um = await BH(mm, Hm),
                dm = Object.assign(Object.assign({}, Hm), {
                  authToken: Um
                });
              return await mH(mm.appConfig, dm), Um
            } catch (Um) {
              if (!nm(Um) || 401 !== Um.customData.serverCode && 404 !== Um.customData.serverCode) {
                const Um = Object.assign(Object.assign({}, Hm), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await mH(mm.appConfig, Um)
              } else await HH(mm.appConfig);
              throw Um
            }
          }(mm, Um), Um
        }
      }));
      return Hm ? await Hm : dm.authToken
    }

    function LH(mm) {
      return UH(mm, (mm => {
        if (!FH(mm)) throw Cm.create("not-registered");
        const Hm = mm.authToken;
        return 1 === (Um = Hm).requestStatus && Um.requestTime + cm < Date.now() ? Object.assign(Object.assign({}, mm), {
          authToken: {
            requestStatus: 0
          }
        }) : mm;
        var Um
      }))
    }

    function FH(mm) {
      return void 0 !== mm && 2 === mm.registrationStatus
    }
    async function hH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Um = mm;
      await async function(mm) {
        const {
          registrationPromise: Hm
        } = await dH(mm);
        Hm && await Hm
      }(Um);
      return (await PH(Um, Hm)).token
    }

    function bH(mm) {
      return Cm.create("missing-app-config-values", {
        valueName: mm
      })
    }
    const aH = "installations",
      kH = mm => {
        const Hm = mm.getProvider("app").getImmediate(),
          Um = function(mm) {
            if (!mm || !mm.options) throw bH("App Configuration");
            if (!mm.name) throw bH("App Name");
            const Hm = ["projectId", "apiKey", "appId"];
            for (const Um of Hm)
              if (!mm.options[Um]) throw bH(Um);
            return {
              appName: mm.name,
              projectId: mm.options.projectId,
              apiKey: mm.options.apiKey,
              appId: mm.options.appId
            }
          }(Hm);
        return {
          app: Hm,
          appConfig: Um,
          heartbeatServiceProvider: (0, dm.u)(Hm, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      RH = mm => {
        const Hm = mm.getProvider("app").getImmediate(),
          Um = (0, dm.u)(Hm, aH).getImmediate();
        return {
          getId: () => async function(mm) {
            const Hm = mm,
              {
                installationEntry: Um,
                registrationPromise: dm
              } = await dH(Hm);
            return dm ? dm.catch(console.error) : PH(Hm).catch(console.error), Um.fid
          }(Um),
          getToken: mm => hH(Um, mm)
        }
      };
    (0, dm.v)(new Dm.g(aH, kH, "PUBLIC")), (0, dm.v)(new Dm.g("installations-internal", RH, "PRIVATE")), (0, dm.N)(Qm, qm), (0, dm.N)(Qm, qm, "esm2017");
    const lH = "analytics",
      IH = "https://www.googletagmanager.com/gtag/js",
      NH = new xm.g("@firebase/analytics"),
      sH = {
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
      pH = new Am.h("analytics", "Analytics", sH);

    function MH(mm) {
      if (!mm.startsWith(IH)) {
        const Hm = pH.create("invalid-gtag-resource", {
          gtagURL: mm
        });
        return NH.warn(Hm.message), ""
      }
      return mm
    }

    function KH(mm) {
      return Promise.all(mm.map((mm => mm.catch((mm => mm)))))
    }

    function QH(mm, Hm) {
      const Um = function(mm, Hm) {
          let Um;
          return window.trustedTypes && (Um = window.trustedTypes.createPolicy(mm, Hm)), Um
        }("firebase-js-sdk-policy", {
          createScriptURL: MH
        }),
        dm = document.createElement("script"),
        xm = `${IH}?l=${mm}&id=${Hm}`;
      dm.src = Um ? null === Um || void 0 === Um ? void 0 : Um.createScriptURL(xm) : xm, dm.async = !0, document.head.appendChild(dm)
    }

    function qH(mm, Hm, Um, dm) {
      return async function(xm) {
        try {
          for (var Am = arguments.length, Dm = new Array(Am > 1 ? Am - 1 : 0), Bm = 1; Bm < Am; Bm++) Dm[Bm - 1] = arguments[Bm];
          if ("event" === xm) {
            const [dm, xm] = Dm;
            await async function(mm, Hm, Um, dm, xm) {
              try {
                let Am = [];
                if (xm && xm.send_to) {
                  let mm = xm.send_to;
                  Array.isArray(mm) || (mm = [mm]);
                  const dm = await KH(Um);
                  for (const Um of mm) {
                    const mm = dm.find((mm => mm.measurementId === Um)),
                      xm = mm && Hm[mm.appId];
                    if (!xm) {
                      Am = [];
                      break
                    }
                    Am.push(xm)
                  }
                }
                0 === Am.length && (Am = Object.values(Hm)), await Promise.all(Am), mm("event", dm, xm || {})
              } catch (Am) {
                NH.error(Am)
              }
            }(mm, Hm, Um, dm, xm)
          } else if ("config" === xm) {
            const [xm, Am] = Dm;
            await async function(mm, Hm, Um, dm, xm, Am) {
              const Dm = dm[xm];
              try {
                if (Dm) await Hm[Dm];
                else {
                  const mm = (await KH(Um)).find((mm => mm.measurementId === xm));
                  mm && await Hm[mm.appId]
                }
              } catch (Bm) {
                NH.error(Bm)
              }
              mm("config", xm, Am)
            }(mm, Hm, Um, dm, xm, Am)
          } else if ("consent" === xm) {
            const [Hm] = Dm;
            mm("consent", "update", Hm)
          } else if ("get" === xm) {
            const [Hm, Um, dm] = Dm;
            mm("get", Hm, Um, dm)
          } else if ("set" === xm) {
            const [Hm] = Dm;
            mm("set", Hm)
          } else mm(xm, ...Dm)
        } catch (Pm) {
          NH.error(Pm)
        }
      }
    }
    const cH = new class {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = mm, this.intervalMillis = Hm
      }
      getThrottleMetadata(mm) {
        return this.throttleMetadata[mm]
      }
      setThrottleMetadata(mm, Hm) {
        this.throttleMetadata[mm] = Hm
      }
      deleteThrottleMetadata(mm) {
        delete this.throttleMetadata[mm]
      }
    };

    function vH(mm) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": mm
      })
    }
    async function XH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cH,
        Um = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: dm,
        apiKey: xm,
        measurementId: Am
      } = mm.options;
      if (!dm) throw pH.create("no-app-id");
      if (!xm) {
        if (Am) return {
          measurementId: Am,
          appId: dm
        };
        throw pH.create("no-api-key")
      }
      const Dm = Hm.getThrottleMetadata(dm) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Bm = new jH;
      return setTimeout((async () => {
        Bm.abort()
      }), void 0 !== Um ? Um : 6e4), tH({
        appId: dm,
        apiKey: xm,
        measurementId: Am
      }, Dm, Bm, Hm)
    }
    async function tH(mm, Hm, Um) {
      let {
        throttleEndTimeMillis: dm,
        backoffCount: xm
      } = Hm, Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cH;
      var Bm;
      const {
        appId: Pm,
        measurementId: Lm
      } = mm;
      try {
        await
        function(mm, Hm) {
          return new Promise(((Um, dm) => {
            const xm = Math.max(Hm - Date.now(), 0),
              Am = setTimeout(Um, xm);
            mm.addEventListener((() => {
              clearTimeout(Am), dm(pH.create("fetch-throttle", {
                throttleEndTimeMillis: Hm
              }))
            }))
          }))
        }(Um, dm)
      } catch (Fm) {
        if (Lm) return NH.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Lm} provided in the "measurementId" field in the local Firebase config. [${null===Fm||void 0===Fm?void 0:Fm.message}]`), {
          appId: Pm,
          measurementId: Lm
        };
        throw Fm
      }
      try {
        const Hm = await async function(mm) {
          var Hm;
          const {
            appId: Um,
            apiKey: dm
          } = mm, xm = {
            method: "GET",
            headers: vH(dm)
          }, Am = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Um), Dm = await fetch(Am, xm);
          if (200 !== Dm.status && 304 !== Dm.status) {
            let mm = "";
            try {
              const Um = await Dm.json();
              (null === (Hm = Um.error) || void 0 === Hm ? void 0 : Hm.message) && (mm = Um.error.message)
            } catch (Bm) {}
            throw pH.create("config-fetch-failed", {
              httpStatus: Dm.status,
              responseMessage: mm
            })
          }
          return Dm.json()
        }(mm);
        return Dm.deleteThrottleMetadata(Pm), Hm
      } catch (Fm) {
        const Hm = Fm;
        if (! function(mm) {
            if (!(mm instanceof Am.l) || !mm.customData) return !1;
            const Hm = Number(mm.customData.httpStatus);
            return 429 === Hm || 500 === Hm || 503 === Hm || 504 === Hm
          }(Hm)) {
          if (Dm.deleteThrottleMetadata(Pm), Lm) return NH.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Lm} provided in the "measurementId" field in the local Firebase config. [${null===Hm||void 0===Hm?void 0:Hm.message}]`), {
            appId: Pm,
            measurementId: Lm
          };
          throw Fm
        }
        const dm = 503 === Number(null === (Bm = null === Hm || void 0 === Hm ? void 0 : Hm.customData) || void 0 === Bm ? void 0 : Bm.httpStatus) ? (0, Am.v)(xm, Dm.intervalMillis, 30) : (0, Am.v)(xm, Dm.intervalMillis),
          hm = {
            throttleEndTimeMillis: Date.now() + dm,
            backoffCount: xm + 1
          };
        return Dm.setThrottleMetadata(Pm, hm), NH.debug(`Calling attemptFetch again in ${dm} millis`), tH(mm, hm, Um, Dm)
      }
    }
    class jH {
      constructor() {
        this.listeners = []
      }
      addEventListener(mm) {
        this.listeners.push(mm)
      }
      abort() {
        this.listeners.forEach((mm => mm()))
      }
    }
    let ZH, CH;

    function nH(mm) {
      CH = mm
    }

    function oH(mm) {
      ZH = mm
    }
    async function zH(mm, Hm, Um, dm, xm, Dm, Bm) {
      var Pm;
      const Lm = XH(mm);
      Lm.then((Hm => {
        Um[Hm.measurementId] = Hm.appId, mm.options.measurementId && Hm.measurementId !== mm.options.measurementId && NH.warn(`The measurement ID in the local Firebase config (${mm.options.measurementId}) does not match the measurement ID fetched from the server (${Hm.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((mm => NH.error(mm))), Hm.push(Lm);
      const Fm = async function() {
        if (!(0, Am.ab)()) return NH.warn(pH.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Am.jb)()
        } catch (mm) {
          return NH.warn(pH.create("indexeddb-unavailable", {
            errorInfo: null === mm || void 0 === mm ? void 0 : mm.toString()
          }).message), !1
        }
        return !0
      }().then((mm => mm ? dm.getId() : void 0)), [hm, bm] = await Promise.all([Lm, Fm]);
      (function(mm) {
        const Hm = window.document.getElementsByTagName("script");
        for (const Um of Object.values(Hm))
          if (Um.src && Um.src.includes(IH) && Um.src.includes(mm)) return Um;
        return null
      })(Dm) || QH(Dm, hm.measurementId), CH && (xm("consent", "default", CH), nH(void 0)), xm("js", new Date);
      const am = null !== (Pm = null === Bm || void 0 === Bm ? void 0 : Bm.config) && void 0 !== Pm ? Pm : {};
      return am.origin = "firebase", am.update = !0, null != bm && (am.firebase_id = bm), xm("config", hm.measurementId, am), ZH && (xm("set", ZH), oH(void 0)), hm.measurementId
    }
    class JH {
      constructor(mm) {
        this.app = mm
      }
      _delete() {
        return delete uH[this.app.options.appId], Promise.resolve()
      }
    }
    let uH = {},
      TH = [];
    const eH = {};
    let SH, rH, gH = "dataLayer",
      yH = "gtag",
      EH = !1;

    function VH(mm) {
      if (EH) throw pH.create("already-initialized");
      mm.dataLayerName && (gH = mm.dataLayerName), mm.gtagName && (yH = mm.gtagName)
    }

    function WH(mm, Hm, Um) {
      ! function() {
        const mm = [];
        if ((0, Am.R)() && mm.push("This is a browser extension environment."), (0, Am.n)() || mm.push("Cookies are not available."), mm.length > 0) {
          const Hm = mm.map(((mm, Hm) => `(${Hm+1}) ${mm}`)).join(" "),
            Um = pH.create("invalid-analytics-context", {
              errorInfo: Hm
            });
          NH.warn(Um.message)
        }
      }();
      const dm = mm.options.appId;
      if (!dm) throw pH.create("no-app-id");
      if (!mm.options.apiKey) {
        if (!mm.options.measurementId) throw pH.create("no-api-key");
        NH.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${mm.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != uH[dm]) throw pH.create("already-exists", {
        id: dm
      });
      if (!EH) {
        ! function(mm) {
          let Hm = [];
          Array.isArray(window[mm]) ? Hm = window[mm] : window[mm] = Hm
        }(gH);
        const {
          wrappedGtag: mm,
          gtagCore: Hm
        } = function(mm, Hm, Um, dm, xm) {
          let Am = function() {
            for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
            window[dm].push(arguments)
          };
          return window[xm] && "function" === typeof window[xm] && (Am = window[xm]), window[xm] = qH(Am, mm, Hm, Um), {
            gtagCore: Am,
            wrappedGtag: window[xm]
          }
        }(uH, TH, eH, gH, yH);
        rH = mm, SH = Hm, EH = !0
      }
      uH[dm] = zH(mm, TH, eH, Hm, SH, gH, Um);
      return new JH(mm)
    }

    function OH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.G)();
      mm = (0, Am.P)(mm);
      const Hm = (0, dm.u)(mm, lH);
      return Hm.isInitialized() ? Hm.getImmediate() : fH(mm)
    }

    function fH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Um = (0, dm.u)(mm, lH);
      if (Um.isInitialized()) {
        const mm = Um.getImmediate();
        if ((0, Am.A)(Hm, Um.getOptions())) return mm;
        throw pH.create("already-initialized")
      }
      return Um.initialize({
        options: Hm
      })
    }
    async function GH() {
      if ((0, Am.R)()) return !1;
      if (!(0, Am.n)()) return !1;
      if (!(0, Am.ab)()) return !1;
      try {
        return await (0, Am.jb)()
      } catch (mm) {
        return !1
      }
    }

    function wH(mm, Hm, Um) {
      mm = (0, Am.P)(mm), async function(mm, Hm, Um, dm) {
        if (dm && dm.global) return mm("set", {
          screen_name: Um
        }), Promise.resolve();
        mm("config", await Hm, {
          update: !0,
          screen_name: Um
        })
      }(rH, uH[mm.app.options.appId], Hm, Um).catch((mm => NH.error(mm)))
    }
    async function YH(mm) {
      return mm = (0, Am.P)(mm), async function(mm, Hm) {
        const Um = await Hm;
        return new Promise(((Hm, dm) => {
          mm("get", Um, "client_id", (mm => {
            mm || dm(pH.create("no-client-id")), Hm(mm)
          }))
        }))
      }(rH, uH[mm.app.options.appId])
    }

    function iH(mm, Hm, Um) {
      mm = (0, Am.P)(mm), async function(mm, Hm, Um, dm) {
        if (dm && dm.global) return mm("set", {
          user_id: Um
        }), Promise.resolve();
        mm("config", await Hm, {
          update: !0,
          user_id: Um
        })
      }(rH, uH[mm.app.options.appId], Hm, Um).catch((mm => NH.error(mm)))
    }

    function mU(mm, Hm, Um) {
      mm = (0, Am.P)(mm), async function(mm, Hm, Um, dm) {
        if (dm && dm.global) {
          const Hm = {};
          for (const mm of Object.keys(Um)) Hm[`user_properties.${mm}`] = Um[mm];
          return mm("set", Hm), Promise.resolve()
        }
        mm("config", await Hm, {
          update: !0,
          user_properties: Um
        })
      }(rH, uH[mm.app.options.appId], Hm, Um).catch((mm => NH.error(mm)))
    }

    function HU(mm, Hm) {
      mm = (0, Am.P)(mm), async function(mm, Hm) {
        const Um = await mm;
        window[`ga-disable-${Um}`] = !Hm
      }(uH[mm.app.options.appId], Hm).catch((mm => NH.error(mm)))
    }

    function UU(mm) {
      rH ? rH("set", mm) : oH(mm)
    }

    function dU(mm, Hm, Um, dm) {
      mm = (0, Am.P)(mm), async function(mm, Hm, Um, dm, xm) {
        if (xm && xm.global) mm("event", Um, dm);
        else {
          const xm = await Hm;
          mm("event", Um, Object.assign(Object.assign({}, dm), {
            send_to: xm
          }))
        }
      }(rH, uH[mm.app.options.appId], Hm, Um, dm).catch((mm => NH.error(mm)))
    }

    function xU(mm) {
      rH ? rH("consent", "update", mm) : nH(mm)
    }
    const AU = "@firebase/analytics",
      DU = "0.10.0";
    (0, dm.v)(new Dm.g(lH, ((mm, Hm) => {
      let {
        options: Um
      } = Hm;
      return WH(mm.getProvider("app").getImmediate(), mm.getProvider("installations-internal").getImmediate(), Um)
    }), "PUBLIC")), (0, dm.v)(new Dm.g("analytics-internal", (function(mm) {
      try {
        const Hm = mm.getProvider(lH).getImmediate();
        return {
          logEvent: (mm, Um, dm) => dU(Hm, mm, Um, dm)
        }
      } catch (Hm) {
        throw pH.create("interop-component-reg-failed", {
          reason: Hm
        })
      }
    }), "PRIVATE")), (0, dm.N)(AU, DU), (0, dm.N)(AU, DU, "esm2017")
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);