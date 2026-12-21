/*! For license information please see 6mv4m.334.e43626de.chunk.js.LICENSE.txt */
export const id = 334;
export const ids = [334];
export const modules = {
  43503: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      getAnalytics: () => km,
      getGoogleAnalyticsClientId: () => am,
      initializeAnalytics: () => rm,
      isSupported: () => Zm,
      logEvent: () => uX,
      setAnalyticsCollectionEnabled: () => mX,
      setConsent: () => OX,
      setCurrentScreen: () => dm,
      setDefaultEventParameters: () => XX,
      setUserId: () => tm,
      setUserProperties: () => EX,
      settings: () => Vm
    });
    var uE = XE(43489),
      OE = XE(43501),
      pE = XE(43498),
      lE = XE(43493);
    let UE, DE;
    const qE = new WeakMap,
      CE = new WeakMap,
      IE = new WeakMap,
      cE = new WeakMap,
      LE = new WeakMap;
    let ME = {
      get(EE, mE, XE) {
        if (EE instanceof IDBTransaction) {
          if ("done" === mE) return CE.get(EE);
          if ("objectStoreNames" === mE) return EE.objectStoreNames || IE.get(EE);
          if ("store" === mE) return XE.objectStoreNames[1] ? void 0 : XE.objectStore(XE.objectStoreNames[0])
        }
        return PE(EE[mE])
      },
      set: (EE, mE, XE) => (EE[mE] = XE, !0),
      has: (EE, mE) => EE instanceof IDBTransaction && ("done" === mE || "store" === mE) || mE in EE
    };

    function eE(EE) {
      return EE !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (DE || (DE = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(EE) ? function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return EE.apply(oE(this), XE), PE(qE.get(this))
      } : function() {
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        return PE(EE.apply(oE(this), XE))
      } : function(mE) {
        for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
        const pE = EE.call(oE(this), mE, ...uE);
        return IE.set(pE, mE.sort ? mE.sort() : [mE]), PE(pE)
      }
    }

    function AE(EE) {
      return "function" === typeof EE ? eE(EE) : (EE instanceof IDBTransaction && function(EE) {
        if (CE.has(EE)) return;
        const mE = new Promise(((mE, XE) => {
          const uE = () => {
              EE.removeEventListener("complete", OE), EE.removeEventListener("error", pE), EE.removeEventListener("abort", pE)
            },
            OE = () => {
              mE(), uE()
            },
            pE = () => {
              XE(EE.error || new DOMException("AbortError", "AbortError")), uE()
            };
          EE.addEventListener("complete", OE), EE.addEventListener("error", pE), EE.addEventListener("abort", pE)
        }));
        CE.set(EE, mE)
      }(EE), mE = EE, (UE || (UE = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((EE => mE instanceof EE)) ? new Proxy(EE, ME) : EE);
      var mE
    }

    function PE(EE) {
      if (EE instanceof IDBRequest) return function(EE) {
        const mE = new Promise(((mE, XE) => {
          const uE = () => {
              EE.removeEventListener("success", OE), EE.removeEventListener("error", pE)
            },
            OE = () => {
              mE(PE(EE.result)), uE()
            },
            pE = () => {
              XE(EE.error), uE()
            };
          EE.addEventListener("success", OE), EE.addEventListener("error", pE)
        }));
        return mE.then((mE => {
          mE instanceof IDBCursor && qE.set(mE, EE)
        })).catch((() => {})), LE.set(mE, EE), mE
      }(EE);
      if (cE.has(EE)) return cE.get(EE);
      const mE = AE(EE);
      return mE !== EE && (cE.set(EE, mE), LE.set(mE, EE)), mE
    }
    const oE = EE => LE.get(EE);
    const JE = ["get", "getKey", "getAll", "getAllKeys", "count"],
      TE = ["put", "add", "delete", "clear"],
      yE = new Map;

    function bE(EE, mE) {
      if (!(EE instanceof IDBDatabase) || mE in EE || "string" !== typeof mE) return;
      if (yE.get(mE)) return yE.get(mE);
      const XE = mE.replace(/FromIndex$/, ""),
        uE = mE !== XE,
        OE = TE.includes(XE);
      if (!(XE in (uE ? IDBIndex : IDBObjectStore).prototype) || !OE && !JE.includes(XE)) return;
      const pE = async function(EE) {
        const mE = this.transaction(EE, OE ? "readwrite" : "readonly");
        let pE = mE.store;
        for (var lE = arguments.length, UE = new Array(lE > 1 ? lE - 1 : 0), DE = 1; DE < lE; DE++) UE[DE - 1] = arguments[DE];
        return uE && (pE = pE.index(UE.shift())), (await Promise.all([pE[XE](...UE), OE && mE.done]))[0]
      };
      return yE.set(mE, pE), pE
    }
    ME = (EE => ({
      ...EE,
      get: (mE, XE, uE) => bE(mE, XE) || EE.get(mE, XE, uE),
      has: (mE, XE) => !!bE(mE, XE) || EE.has(mE, XE)
    }))(ME);
    const HE = "@firebase/installations",
      hE = "0.6.4",
      jE = 1e4,
      zE = `w:${hE}`,
      QE = "FIS_v2",
      SE = 36e5,
      iE = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      sE = new pE.h("installations", "Installations", iE);

    function RE(EE) {
      return EE instanceof pE.i && EE.code.includes("request-failed")
    }

    function BE(EE) {
      let {
        projectId: mE
      } = EE;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${mE}/installations`
    }

    function fE(EE) {
      return {
        token: EE.token,
        requestStatus: 2,
        expiresIn: (mE = EE.expiresIn, Number(mE.replace("s", "000"))),
        creationTime: Date.now()
      };
      var mE
    }
    async function KE(EE, mE) {
      const XE = (await mE.json()).error;
      return sE.create("request-failed", {
        requestName: EE,
        serverCode: XE.code,
        serverMessage: XE.message,
        serverStatus: XE.status
      })
    }

    function gE(EE) {
      let {
        apiKey: mE
      } = EE;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": mE
      })
    }

    function WE(EE, mE) {
      let {
        refreshToken: XE
      } = mE;
      const uE = gE(EE);
      return uE.append("Authorization", function(EE) {
        return `${QE} ${EE}`
      }(XE)), uE
    }
    async function xE(EE) {
      const mE = await EE();
      return mE.status >= 500 && mE.status < 600 ? EE() : mE
    }

    function NE(EE) {
      return new Promise((mE => {
        setTimeout(mE, EE)
      }))
    }
    const FE = /^[cdef][\w-]{21}$/;

    function wE() {
      try {
        const EE = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(EE), EE[0] = 112 + EE[0] % 16;
        const mE = function(EE) {
          const mE = (XE = EE, btoa(String.fromCharCode(...XE)).replace(/\+/g, "-").replace(/\//g, "_"));
          var XE;
          return mE.substr(0, 22)
        }(EE);
        return FE.test(mE) ? mE : ""
      } catch (EE) {
        return ""
      }
    }

    function GE(EE) {
      return `${EE.appName}!${EE.appId}`
    }
    const vE = new Map;

    function nE(EE, mE) {
      const XE = GE(EE);
      VE(XE, mE),
        function(EE, mE) {
          const XE = kE();
          XE && XE.postMessage({
            key: EE,
            fid: mE
          });
          rE()
        }(XE, mE)
    }

    function VE(EE, mE) {
      const XE = vE.get(EE);
      if (XE)
        for (const uE of XE) uE(mE)
    }
    let YE = null;

    function kE() {
      return !YE && "BroadcastChannel" in self && (YE = new BroadcastChannel("[Firebase] FID Change"), YE.onmessage = EE => {
        VE(EE.data.key, EE.data.fid)
      }), YE
    }

    function rE() {
      0 === vE.size && YE && (YE.close(), YE = null)
    }
    const ZE = "firebase-installations-store";
    let dE = null;

    function aE() {
      return dE || (dE = function(EE, mE) {
        let {
          blocked: XE,
          upgrade: uE,
          blocking: OE,
          terminated: pE
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const lE = indexedDB.open(EE, mE),
          UE = PE(lE);
        return uE && lE.addEventListener("upgradeneeded", (EE => {
          uE(PE(lE.result), EE.oldVersion, EE.newVersion, PE(lE.transaction))
        })), XE && lE.addEventListener("blocked", (() => XE())), UE.then((EE => {
          pE && EE.addEventListener("close", (() => pE())), OE && EE.addEventListener("versionchange", (() => OE()))
        })).catch((() => {})), UE
      }("firebase-installations-database", 1, {
        upgrade: (EE, mE) => {
          if (0 === mE) EE.createObjectStore(ZE)
        }
      })), dE
    }
    async function tE(EE, mE) {
      const XE = GE(EE),
        uE = (await aE()).transaction(ZE, "readwrite"),
        OE = uE.objectStore(ZE),
        pE = await OE.get(XE);
      return await OE.put(mE, XE), await uE.done, pE && pE.fid === mE.fid || nE(EE, mE.fid), mE
    }
    async function Em(EE) {
      const mE = GE(EE),
        XE = (await aE()).transaction(ZE, "readwrite");
      await XE.objectStore(ZE).delete(mE), await XE.done
    }
    async function mm(EE, mE) {
      const XE = GE(EE),
        uE = (await aE()).transaction(ZE, "readwrite"),
        OE = uE.objectStore(ZE),
        pE = await OE.get(XE),
        lE = mE(pE);
      return void 0 === lE ? await OE.delete(XE) : await OE.put(lE, XE), await uE.done, !lE || pE && pE.fid === lE.fid || nE(EE, lE.fid), lE
    }
    async function Xm(EE) {
      let mE;
      const XE = await mm(EE.appConfig, (XE => {
        const uE = function(EE) {
            const mE = EE || {
              fid: wE(),
              registrationStatus: 0
            };
            return pm(mE)
          }(XE),
          OE = function(EE, mE) {
            if (0 === mE.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: mE,
                  registrationPromise: Promise.reject(sE.create("app-offline"))
                }
              }
              const XE = {
                  fid: mE.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                uE = async function(EE, mE) {
                  try {
                    const XE = await async function(EE, mE) {
                      let {
                        appConfig: XE,
                        heartbeatServiceProvider: uE
                      } = EE, {
                        fid: OE
                      } = mE;
                      const pE = BE(XE),
                        lE = gE(XE),
                        UE = uE.getImmediate({
                          optional: !0
                        });
                      if (UE) {
                        const EE = await UE.getHeartbeatsHeader();
                        EE && lE.append("x-firebase-client", EE)
                      }
                      const DE = {
                          fid: OE,
                          authVersion: QE,
                          appId: XE.appId,
                          sdkVersion: zE
                        },
                        qE = {
                          method: "POST",
                          headers: lE,
                          body: JSON.stringify(DE)
                        },
                        CE = await xE((() => fetch(pE, qE)));
                      if (CE.ok) {
                        const EE = await CE.json();
                        return {
                          fid: EE.fid || OE,
                          registrationStatus: 2,
                          refreshToken: EE.refreshToken,
                          authToken: fE(EE.authToken)
                        }
                      }
                      throw await KE("Create Installation", CE)
                    }(EE, mE);
                    return tE(EE.appConfig, XE)
                  } catch (XE) {
                    throw RE(XE) && 409 === XE.customData.serverCode ? await Em(EE.appConfig) : await tE(EE.appConfig, {
                      fid: mE.fid,
                      registrationStatus: 0
                    }), XE
                  }
                }(EE, XE);
              return {
                installationEntry: XE,
                registrationPromise: uE
              }
            }
            return 1 === mE.registrationStatus ? {
              installationEntry: mE,
              registrationPromise: um(EE)
            } : {
              installationEntry: mE
            }
          }(EE, uE);
        return mE = OE.registrationPromise, OE.installationEntry
      }));
      return "" === XE.fid ? {
        installationEntry: await mE
      } : {
        installationEntry: XE,
        registrationPromise: mE
      }
    }
    async function um(EE) {
      let mE = await Om(EE.appConfig);
      for (; 1 === mE.registrationStatus;) await NE(100), mE = await Om(EE.appConfig);
      if (0 === mE.registrationStatus) {
        const {
          installationEntry: mE,
          registrationPromise: XE
        } = await Xm(EE);
        return XE || mE
      }
      return mE
    }

    function Om(EE) {
      return mm(EE, (EE => {
        if (!EE) throw sE.create("installation-not-found");
        return pm(EE)
      }))
    }

    function pm(EE) {
      return 1 === (mE = EE).registrationStatus && mE.registrationTime + jE < Date.now() ? {
        fid: EE.fid,
        registrationStatus: 0
      } : EE;
      var mE
    }
    async function lm(EE, mE) {
      let {
        appConfig: XE,
        heartbeatServiceProvider: uE
      } = EE;
      const OE = function(EE, mE) {
          let {
            fid: XE
          } = mE;
          return `${BE(EE)}/${XE}/authTokens:generate`
        }(XE, mE),
        pE = WE(XE, mE),
        lE = uE.getImmediate({
          optional: !0
        });
      if (lE) {
        const EE = await lE.getHeartbeatsHeader();
        EE && pE.append("x-firebase-client", EE)
      }
      const UE = {
          installation: {
            sdkVersion: zE,
            appId: XE.appId
          }
        },
        DE = {
          method: "POST",
          headers: pE,
          body: JSON.stringify(UE)
        },
        qE = await xE((() => fetch(OE, DE)));
      if (qE.ok) {
        return fE(await qE.json())
      }
      throw await KE("Generate Auth Token", qE)
    }
    async function Um(EE) {
      let mE, XE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const uE = await mm(EE.appConfig, (uE => {
        if (!qm(uE)) throw sE.create("not-registered");
        const OE = uE.authToken;
        if (!XE && function(EE) {
            return 2 === EE.requestStatus && ! function(EE) {
              const mE = Date.now();
              return mE < EE.creationTime || EE.creationTime + EE.expiresIn < mE + SE
            }(EE)
          }(OE)) return uE;
        if (1 === OE.requestStatus) return mE = async function(EE, mE) {
          let XE = await Dm(EE.appConfig);
          for (; 1 === XE.authToken.requestStatus;) await NE(100), XE = await Dm(EE.appConfig);
          const uE = XE.authToken;
          return 0 === uE.requestStatus ? Um(EE, mE) : uE
        }(EE, XE), uE;
        {
          if (!navigator.onLine) throw sE.create("app-offline");
          const XE = function(EE) {
            const mE = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, EE), {
              authToken: mE
            })
          }(uE);
          return mE = async function(EE, mE) {
            try {
              const XE = await lm(EE, mE),
                uE = Object.assign(Object.assign({}, mE), {
                  authToken: XE
                });
              return await tE(EE.appConfig, uE), XE
            } catch (XE) {
              if (!RE(XE) || 401 !== XE.customData.serverCode && 404 !== XE.customData.serverCode) {
                const XE = Object.assign(Object.assign({}, mE), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await tE(EE.appConfig, XE)
              } else await Em(EE.appConfig);
              throw XE
            }
          }(EE, XE), XE
        }
      }));
      return mE ? await mE : uE.authToken
    }

    function Dm(EE) {
      return mm(EE, (EE => {
        if (!qm(EE)) throw sE.create("not-registered");
        const mE = EE.authToken;
        return 1 === (XE = mE).requestStatus && XE.requestTime + jE < Date.now() ? Object.assign(Object.assign({}, EE), {
          authToken: {
            requestStatus: 0
          }
        }) : EE;
        var XE
      }))
    }

    function qm(EE) {
      return void 0 !== EE && 2 === EE.registrationStatus
    }
    async function Cm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const XE = EE;
      await async function(EE) {
        const {
          registrationPromise: mE
        } = await Xm(EE);
        mE && await mE
      }(XE);
      return (await Um(XE, mE)).token
    }

    function Im(EE) {
      return sE.create("missing-app-config-values", {
        valueName: EE
      })
    }
    const cm = "installations",
      Lm = EE => {
        const mE = EE.getProvider("app").getImmediate(),
          XE = function(EE) {
            if (!EE || !EE.options) throw Im("App Configuration");
            if (!EE.name) throw Im("App Name");
            const mE = ["projectId", "apiKey", "appId"];
            for (const XE of mE)
              if (!EE.options[XE]) throw Im(XE);
            return {
              appName: EE.name,
              projectId: EE.options.projectId,
              apiKey: EE.options.apiKey,
              appId: EE.options.appId
            }
          }(mE);
        return {
          app: mE,
          appConfig: XE,
          heartbeatServiceProvider: (0, uE.w)(mE, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Mm = EE => {
        const mE = EE.getProvider("app").getImmediate(),
          XE = (0, uE.w)(mE, cm).getImmediate();
        return {
          getId: () => async function(EE) {
            const mE = EE,
              {
                installationEntry: XE,
                registrationPromise: uE
              } = await Xm(mE);
            return uE ? uE.catch(console.error) : Um(mE).catch(console.error), XE.fid
          }(XE),
          getToken: EE => Cm(XE, EE)
        }
      };
    (0, uE.y)(new lE.e(cm, Lm, "PUBLIC")), (0, uE.y)(new lE.e("installations-internal", Mm, "PRIVATE")), (0, uE.S)(HE, hE), (0, uE.S)(HE, hE, "esm2017");
    const em = "analytics",
      Am = "https://www.googletagmanager.com/gtag/js",
      Pm = new OE.d("@firebase/analytics"),
      om = {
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
      Jm = new pE.h("analytics", "Analytics", om);

    function Tm(EE) {
      if (!EE.startsWith(Am)) {
        const mE = Jm.create("invalid-gtag-resource", {
          gtagURL: EE
        });
        return Pm.warn(mE.message), ""
      }
      return EE
    }

    function ym(EE) {
      return Promise.all(EE.map((EE => EE.catch((EE => EE)))))
    }

    function bm(EE, mE) {
      const XE = function(EE, mE) {
          let XE;
          return window.trustedTypes && (XE = window.trustedTypes.createPolicy(EE, mE)), XE
        }("firebase-js-sdk-policy", {
          createScriptURL: Tm
        }),
        uE = document.createElement("script"),
        OE = `${Am}?l=${EE}&id=${mE}`;
      uE.src = XE ? null === XE || void 0 === XE ? void 0 : XE.createScriptURL(OE) : OE, uE.async = !0, document.head.appendChild(uE)
    }

    function Hm(EE, mE, XE, uE) {
      return async function(OE) {
        try {
          for (var pE = arguments.length, lE = new Array(pE > 1 ? pE - 1 : 0), UE = 1; UE < pE; UE++) lE[UE - 1] = arguments[UE];
          if ("event" === OE) {
            const [uE, OE] = lE;
            await async function(EE, mE, XE, uE, OE) {
              try {
                let pE = [];
                if (OE && OE.send_to) {
                  let EE = OE.send_to;
                  Array.isArray(EE) || (EE = [EE]);
                  const uE = await ym(XE);
                  for (const XE of EE) {
                    const EE = uE.find((EE => EE.measurementId === XE)),
                      OE = EE && mE[EE.appId];
                    if (!OE) {
                      pE = [];
                      break
                    }
                    pE.push(OE)
                  }
                }
                0 === pE.length && (pE = Object.values(mE)), await Promise.all(pE), EE("event", uE, OE || {})
              } catch (pE) {
                Pm.error(pE)
              }
            }(EE, mE, XE, uE, OE)
          } else if ("config" === OE) {
            const [OE, pE] = lE;
            await async function(EE, mE, XE, uE, OE, pE) {
              const lE = uE[OE];
              try {
                if (lE) await mE[lE];
                else {
                  const EE = (await ym(XE)).find((EE => EE.measurementId === OE));
                  EE && await mE[EE.appId]
                }
              } catch (UE) {
                Pm.error(UE)
              }
              EE("config", OE, pE)
            }(EE, mE, XE, uE, OE, pE)
          } else if ("consent" === OE) {
            const [mE] = lE;
            EE("consent", "update", mE)
          } else if ("get" === OE) {
            const [mE, XE, uE] = lE;
            EE("get", mE, XE, uE)
          } else if ("set" === OE) {
            const [mE] = lE;
            EE("set", mE)
          } else EE(OE, ...lE)
        } catch (DE) {
          Pm.error(DE)
        }
      }
    }
    const hm = new class {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = EE, this.intervalMillis = mE
      }
      getThrottleMetadata(EE) {
        return this.throttleMetadata[EE]
      }
      setThrottleMetadata(EE, mE) {
        this.throttleMetadata[EE] = mE
      }
      deleteThrottleMetadata(EE) {
        delete this.throttleMetadata[EE]
      }
    };

    function jm(EE) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": EE
      })
    }
    async function zm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hm,
        XE = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: uE,
        apiKey: OE,
        measurementId: pE
      } = EE.options;
      if (!uE) throw Jm.create("no-app-id");
      if (!OE) {
        if (pE) return {
          measurementId: pE,
          appId: uE
        };
        throw Jm.create("no-api-key")
      }
      const lE = mE.getThrottleMetadata(uE) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        UE = new Sm;
      return setTimeout((async () => {
        UE.abort()
      }), void 0 !== XE ? XE : 6e4), Qm({
        appId: uE,
        apiKey: OE,
        measurementId: pE
      }, lE, UE, mE)
    }
    async function Qm(EE, mE, XE) {
      let {
        throttleEndTimeMillis: uE,
        backoffCount: OE
      } = mE, lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hm;
      var UE;
      const {
        appId: DE,
        measurementId: qE
      } = EE;
      try {
        await
        function(EE, mE) {
          return new Promise(((XE, uE) => {
            const OE = Math.max(mE - Date.now(), 0),
              pE = setTimeout(XE, OE);
            EE.addEventListener((() => {
              clearTimeout(pE), uE(Jm.create("fetch-throttle", {
                throttleEndTimeMillis: mE
              }))
            }))
          }))
        }(XE, uE)
      } catch (CE) {
        if (qE) return Pm.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${qE} provided in the "measurementId" field in the local Firebase config. [${null===CE||void 0===CE?void 0:CE.message}]`), {
          appId: DE,
          measurementId: qE
        };
        throw CE
      }
      try {
        const mE = await async function(EE) {
          var mE;
          const {
            appId: XE,
            apiKey: uE
          } = EE, OE = {
            method: "GET",
            headers: jm(uE)
          }, pE = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", XE), lE = await fetch(pE, OE);
          if (200 !== lE.status && 304 !== lE.status) {
            let EE = "";
            try {
              const XE = await lE.json();
              (null === (mE = XE.error) || void 0 === mE ? void 0 : mE.message) && (EE = XE.error.message)
            } catch (UE) {}
            throw Jm.create("config-fetch-failed", {
              httpStatus: lE.status,
              responseMessage: EE
            })
          }
          return lE.json()
        }(EE);
        return lE.deleteThrottleMetadata(DE), mE
      } catch (CE) {
        const mE = CE;
        if (! function(EE) {
            if (!(EE instanceof pE.i) || !EE.customData) return !1;
            const mE = Number(EE.customData.httpStatus);
            return 429 === mE || 500 === mE || 503 === mE || 504 === mE
          }(mE)) {
          if (lE.deleteThrottleMetadata(DE), qE) return Pm.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${qE} provided in the "measurementId" field in the local Firebase config. [${null===mE||void 0===mE?void 0:mE.message}]`), {
            appId: DE,
            measurementId: qE
          };
          throw CE
        }
        const uE = 503 === Number(null === (UE = null === mE || void 0 === mE ? void 0 : mE.customData) || void 0 === UE ? void 0 : UE.httpStatus) ? (0, pE.u)(OE, lE.intervalMillis, 30) : (0, pE.u)(OE, lE.intervalMillis),
          IE = {
            throttleEndTimeMillis: Date.now() + uE,
            backoffCount: OE + 1
          };
        return lE.setThrottleMetadata(DE, IE), Pm.debug(`Calling attemptFetch again in ${uE} millis`), Qm(EE, IE, XE, lE)
      }
    }
    class Sm {
      constructor() {
        this.listeners = []
      }
      addEventListener(EE) {
        this.listeners.push(EE)
      }
      abort() {
        this.listeners.forEach((EE => EE()))
      }
    }
    let im, sm;

    function Rm(EE) {
      sm = EE
    }

    function Bm(EE) {
      im = EE
    }
    async function fm(EE, mE, XE, uE, OE, lE, UE) {
      var DE;
      const qE = zm(EE);
      qE.then((mE => {
        XE[mE.measurementId] = mE.appId, EE.options.measurementId && mE.measurementId !== EE.options.measurementId && Pm.warn(`The measurement ID in the local Firebase config (${EE.options.measurementId}) does not match the measurement ID fetched from the server (${mE.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((EE => Pm.error(EE))), mE.push(qE);
      const CE = async function() {
        if (!(0, pE._)()) return Pm.warn(Jm.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, pE.lb)()
        } catch (EE) {
          return Pm.warn(Jm.create("indexeddb-unavailable", {
            errorInfo: null === EE || void 0 === EE ? void 0 : EE.toString()
          }).message), !1
        }
        return !0
      }().then((EE => EE ? uE.getId() : void 0)), [IE, cE] = await Promise.all([qE, CE]);
      (function(EE) {
        const mE = window.document.getElementsByTagName("script");
        for (const XE of Object.values(mE))
          if (XE.src && XE.src.includes(Am) && XE.src.includes(EE)) return XE;
        return null
      })(lE) || bm(lE, IE.measurementId), sm && (OE("consent", "default", sm), Rm(void 0)), OE("js", new Date);
      const LE = null !== (DE = null === UE || void 0 === UE ? void 0 : UE.config) && void 0 !== DE ? DE : {};
      return LE.origin = "firebase", LE.update = !0, null != cE && (LE.firebase_id = cE), OE("config", IE.measurementId, LE), im && (OE("set", im), Bm(void 0)), IE.measurementId
    }
    class Km {
      constructor(EE) {
        this.app = EE
      }
      _delete() {
        return delete gm[this.app.options.appId], Promise.resolve()
      }
    }
    let gm = {},
      Wm = [];
    const xm = {};
    let Nm, Fm, wm = "dataLayer",
      Gm = "gtag",
      nm = !1;

    function Vm(EE) {
      if (nm) throw Jm.create("already-initialized");
      EE.dataLayerName && (wm = EE.dataLayerName), EE.gtagName && (Gm = EE.gtagName)
    }

    function Ym(EE, mE, XE) {
      ! function() {
        const EE = [];
        if ((0, pE.Q)() && EE.push("This is a browser extension environment."), (0, pE.m)() || EE.push("Cookies are not available."), EE.length > 0) {
          const mE = EE.map(((EE, mE) => `(${mE+1}) ${EE}`)).join(" "),
            XE = Jm.create("invalid-analytics-context", {
              errorInfo: mE
            });
          Pm.warn(XE.message)
        }
      }();
      const uE = EE.options.appId;
      if (!uE) throw Jm.create("no-app-id");
      if (!EE.options.apiKey) {
        if (!EE.options.measurementId) throw Jm.create("no-api-key");
        Pm.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${EE.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != gm[uE]) throw Jm.create("already-exists", {
        id: uE
      });
      if (!nm) {
        ! function(EE) {
          let mE = [];
          Array.isArray(window[EE]) ? mE = window[EE] : window[EE] = mE
        }(wm);
        const {
          wrappedGtag: EE,
          gtagCore: mE
        } = function(EE, mE, XE, uE, OE) {
          let pE = function() {
            for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
            window[uE].push(arguments)
          };
          return window[OE] && "function" === typeof window[OE] && (pE = window[OE]), window[OE] = Hm(pE, EE, mE, XE), {
            gtagCore: pE,
            wrappedGtag: window[OE]
          }
        }(gm, Wm, xm, wm, Gm);
        Fm = EE, Nm = mE, nm = !0
      }
      gm[uE] = fm(EE, Wm, xm, mE, Nm, wm, XE);
      return new Km(EE)
    }

    function km() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.K)();
      EE = (0, pE.L)(EE);
      const mE = (0, uE.w)(EE, em);
      return mE.isInitialized() ? mE.getImmediate() : rm(EE)
    }

    function rm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const XE = (0, uE.w)(EE, em);
      if (XE.isInitialized()) {
        const EE = XE.getImmediate();
        if ((0, pE.z)(mE, XE.getOptions())) return EE;
        throw Jm.create("already-initialized")
      }
      return XE.initialize({
        options: mE
      })
    }
    async function Zm() {
      if ((0, pE.Q)()) return !1;
      if (!(0, pE.m)()) return !1;
      if (!(0, pE._)()) return !1;
      try {
        return await (0, pE.lb)()
      } catch (EE) {
        return !1
      }
    }

    function dm(EE, mE, XE) {
      EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
        if (uE && uE.global) return EE("set", {
          screen_name: XE
        }), Promise.resolve();
        EE("config", await mE, {
          update: !0,
          screen_name: XE
        })
      }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
    }
    async function am(EE) {
      return EE = (0, pE.L)(EE), async function(EE, mE) {
        const XE = await mE;
        return new Promise(((mE, uE) => {
          EE("get", XE, "client_id", (EE => {
            EE || uE(Jm.create("no-client-id")), mE(EE)
          }))
        }))
      }(Fm, gm[EE.app.options.appId])
    }

    function tm(EE, mE, XE) {
      EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
        if (uE && uE.global) return EE("set", {
          user_id: XE
        }), Promise.resolve();
        EE("config", await mE, {
          update: !0,
          user_id: XE
        })
      }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
    }

    function EX(EE, mE, XE) {
      EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
        if (uE && uE.global) {
          const mE = {};
          for (const EE of Object.keys(XE)) mE[`user_properties.${EE}`] = XE[EE];
          return EE("set", mE), Promise.resolve()
        }
        EE("config", await mE, {
          update: !0,
          user_properties: XE
        })
      }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
    }

    function mX(EE, mE) {
      EE = (0, pE.L)(EE), async function(EE, mE) {
        const XE = await EE;
        window[`ga-disable-${XE}`] = !mE
      }(gm[EE.app.options.appId], mE).catch((EE => Pm.error(EE)))
    }

    function XX(EE) {
      Fm ? Fm("set", EE) : Bm(EE)
    }

    function uX(EE, mE, XE, uE) {
      EE = (0, pE.L)(EE), async function(EE, mE, XE, uE, OE) {
        if (OE && OE.global) EE("event", XE, uE);
        else {
          const OE = await mE;
          EE("event", XE, Object.assign(Object.assign({}, uE), {
            send_to: OE
          }))
        }
      }(Fm, gm[EE.app.options.appId], mE, XE, uE).catch((EE => Pm.error(EE)))
    }

    function OX(EE) {
      Fm ? Fm("consent", "update", EE) : Rm(EE)
    }
    const pX = "@firebase/analytics",
      lX = "0.10.0";
    (0, uE.y)(new lE.e(em, ((EE, mE) => {
      let {
        options: XE
      } = mE;
      return Ym(EE.getProvider("app").getImmediate(), EE.getProvider("installations-internal").getImmediate(), XE)
    }), "PUBLIC")), (0, uE.y)(new lE.e("analytics-internal", (function(EE) {
      try {
        const mE = EE.getProvider(em).getImmediate();
        return {
          logEvent: (EE, XE, uE) => uX(mE, EE, XE, uE)
        }
      } catch (mE) {
        throw Jm.create("interop-component-reg-failed", {
          reason: mE
        })
      }
    }), "PRIVATE")), (0, uE.S)(pX, lX), (0, uE.S)(pX, lX, "esm2017")
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);