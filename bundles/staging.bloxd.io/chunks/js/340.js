/*! For license information please see 72s1ex.340.34f44d80.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  43871: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      getAnalytics: () => qL,
      getGoogleAnalyticsClientId: () => bL,
      initializeAnalytics: () => tL,
      isSupported: () => gL,
      logEvent: () => ee,
      setAnalyticsCollectionEnabled: () => Ie,
      setConsent: () => Ae,
      setCurrentScreen: () => PL,
      setDefaultEventParameters: () => Le,
      setUserId: () => kL,
      setUserProperties: () => oL,
      settings: () => rL
    });
    var AI = eI(43843),
      XI = eI(43862),
      aI = eI(43859),
      KI = eI(43850);
    let SI, fI;
    const GI = new WeakMap,
      uI = new WeakMap,
      yI = new WeakMap,
      TI = new WeakMap,
      HI = new WeakMap;
    let vI = {
      get(II, LI, eI) {
        if (II instanceof IDBTransaction) {
          if ("done" === LI) return uI.get(II);
          if ("objectStoreNames" === LI) return II.objectStoreNames || yI.get(II);
          if ("store" === LI) return eI.objectStoreNames[1] ? void 0 : eI.objectStore(eI.objectStoreNames[0])
        }
        return BI(II[LI])
      },
      set: (II, LI, eI) => (II[LI] = eI, !0),
      has: (II, LI) => II instanceof IDBTransaction && ("done" === LI || "store" === LI) || LI in II
    };

    function cI(II) {
      return II !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (fI || (fI = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(II) ? function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return II.apply(hI(this), eI), BI(GI.get(this))
      } : function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return BI(II.apply(hI(this), eI))
      } : function(LI) {
        for (var eI = arguments.length, AI = new Array(eI > 1 ? eI - 1 : 0), XI = 1; XI < eI; XI++) AI[XI - 1] = arguments[XI];
        const aI = II.call(hI(this), LI, ...AI);
        return yI.set(aI, LI.sort ? LI.sort() : [LI]), BI(aI)
      }
    }

    function JI(II) {
      return "function" === typeof II ? cI(II) : (II instanceof IDBTransaction && function(II) {
        if (uI.has(II)) return;
        const LI = new Promise(((LI, eI) => {
          const AI = () => {
              II.removeEventListener("complete", XI), II.removeEventListener("error", aI), II.removeEventListener("abort", aI)
            },
            XI = () => {
              LI(), AI()
            },
            aI = () => {
              eI(II.error || new DOMException("AbortError", "AbortError")), AI()
            };
          II.addEventListener("complete", XI), II.addEventListener("error", aI), II.addEventListener("abort", aI)
        }));
        uI.set(II, LI)
      }(II), LI = II, (SI || (SI = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((II => LI instanceof II)) ? new Proxy(II, vI) : II);
      var LI
    }

    function BI(II) {
      if (II instanceof IDBRequest) return function(II) {
        const LI = new Promise(((LI, eI) => {
          const AI = () => {
              II.removeEventListener("success", XI), II.removeEventListener("error", aI)
            },
            XI = () => {
              LI(BI(II.result)), AI()
            },
            aI = () => {
              eI(II.error), AI()
            };
          II.addEventListener("success", XI), II.addEventListener("error", aI)
        }));
        return LI.then((LI => {
          LI instanceof IDBCursor && GI.set(LI, II)
        })).catch((() => {})), HI.set(LI, II), LI
      }(II);
      if (TI.has(II)) return TI.get(II);
      const LI = JI(II);
      return LI !== II && (TI.set(II, LI), HI.set(LI, II)), LI
    }
    const hI = II => HI.get(II);
    const pI = ["get", "getKey", "getAll", "getAllKeys", "count"],
      zI = ["put", "add", "delete", "clear"],
      dI = new Map;

    function CI(II, LI) {
      if (!(II instanceof IDBDatabase) || LI in II || "string" !== typeof LI) return;
      if (dI.get(LI)) return dI.get(LI);
      const eI = LI.replace(/FromIndex$/, ""),
        AI = LI !== eI,
        XI = zI.includes(eI);
      if (!(eI in (AI ? IDBIndex : IDBObjectStore).prototype) || !XI && !pI.includes(eI)) return;
      const aI = async function(II) {
        const LI = this.transaction(II, XI ? "readwrite" : "readonly");
        let aI = LI.store;
        for (var KI = arguments.length, SI = new Array(KI > 1 ? KI - 1 : 0), fI = 1; fI < KI; fI++) SI[fI - 1] = arguments[fI];
        return AI && (aI = aI.index(SI.shift())), (await Promise.all([aI[eI](...SI), XI && LI.done]))[0]
      };
      return dI.set(LI, aI), aI
    }
    vI = (II => ({
      ...II,
      get: (LI, eI, AI) => CI(LI, eI) || II.get(LI, eI, AI),
      has: (LI, eI) => !!CI(LI, eI) || II.has(LI, eI)
    }))(vI);
    const wI = "@firebase/installations",
      mI = "0.6.4",
      UI = 1e4,
      sI = `w:${mI}`,
      WI = "FIS_v2",
      FI = 36e5,
      lI = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      nI = new aI.g("installations", "Installations", lI);

    function DI(II) {
      return II instanceof aI.j && II.code.includes("request-failed")
    }

    function OI(II) {
      let {
        projectId: LI
      } = II;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${LI}/installations`
    }

    function MI(II) {
      return {
        token: II.token,
        requestStatus: 2,
        expiresIn: (LI = II.expiresIn, Number(LI.replace("s", "000"))),
        creationTime: Date.now()
      };
      var LI
    }
    async function NI(II, LI) {
      const eI = (await LI.json()).error;
      return nI.create("request-failed", {
        requestName: II,
        serverCode: eI.code,
        serverMessage: eI.message,
        serverStatus: eI.status
      })
    }

    function ZI(II) {
      let {
        apiKey: LI
      } = II;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": LI
      })
    }

    function jI(II, LI) {
      let {
        refreshToken: eI
      } = LI;
      const AI = ZI(II);
      return AI.append("Authorization", function(II) {
        return `${WI} ${II}`
      }(eI)), AI
    }
    async function QI(II) {
      const LI = await II();
      return LI.status >= 500 && LI.status < 600 ? II() : LI
    }

    function iI(II) {
      return new Promise((LI => {
        setTimeout(LI, II)
      }))
    }
    const VI = /^[cdef][\w-]{21}$/;

    function EI() {
      try {
        const II = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(II), II[0] = 112 + II[0] % 16;
        const LI = function(II) {
          const LI = (eI = II, btoa(String.fromCharCode(...eI)).replace(/\+/g, "-").replace(/\//g, "_"));
          var eI;
          return LI.substr(0, 22)
        }(II);
        return VI.test(LI) ? LI : ""
      } catch (II) {
        return ""
      }
    }

    function xI(II) {
      return `${II.appName}!${II.appId}`
    }
    const YI = new Map;

    function rI(II, LI) {
      const eI = xI(II);
      RI(eI, LI),
        function(II, LI) {
          const eI = tI();
          eI && eI.postMessage({
            key: II,
            fid: LI
          });
          gI()
        }(eI, LI)
    }

    function RI(II, LI) {
      const eI = YI.get(II);
      if (eI)
        for (const AI of eI) AI(LI)
    }
    let qI = null;

    function tI() {
      return !qI && "BroadcastChannel" in self && (qI = new BroadcastChannel("[Firebase] FID Change"), qI.onmessage = II => {
        RI(II.data.key, II.data.fid)
      }), qI
    }

    function gI() {
      0 === YI.size && qI && (qI.close(), qI = null)
    }
    const PI = "firebase-installations-store";
    let bI = null;

    function kI() {
      return bI || (bI = function(II, LI) {
        let {
          blocked: eI,
          upgrade: AI,
          blocking: XI,
          terminated: aI
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const KI = indexedDB.open(II, LI),
          SI = BI(KI);
        return AI && KI.addEventListener("upgradeneeded", (II => {
          AI(BI(KI.result), II.oldVersion, II.newVersion, BI(KI.transaction))
        })), eI && KI.addEventListener("blocked", (() => eI())), SI.then((II => {
          aI && II.addEventListener("close", (() => aI())), XI && II.addEventListener("versionchange", (() => XI()))
        })).catch((() => {})), SI
      }("firebase-installations-database", 1, {
        upgrade: (II, LI) => {
          if (0 === LI) II.createObjectStore(PI)
        }
      })), bI
    }
    async function oI(II, LI) {
      const eI = xI(II),
        AI = (await kI()).transaction(PI, "readwrite"),
        XI = AI.objectStore(PI),
        aI = await XI.get(eI);
      return await XI.put(LI, eI), await AI.done, aI && aI.fid === LI.fid || rI(II, LI.fid), LI
    }
    async function IL(II) {
      const LI = xI(II),
        eI = (await kI()).transaction(PI, "readwrite");
      await eI.objectStore(PI).delete(LI), await eI.done
    }
    async function LL(II, LI) {
      const eI = xI(II),
        AI = (await kI()).transaction(PI, "readwrite"),
        XI = AI.objectStore(PI),
        aI = await XI.get(eI),
        KI = LI(aI);
      return void 0 === KI ? await XI.delete(eI) : await XI.put(KI, eI), await AI.done, !KI || aI && aI.fid === KI.fid || rI(II, KI.fid), KI
    }
    async function eL(II) {
      let LI;
      const eI = await LL(II.appConfig, (eI => {
        const AI = function(II) {
            const LI = II || {
              fid: EI(),
              registrationStatus: 0
            };
            return aL(LI)
          }(eI),
          XI = function(II, LI) {
            if (0 === LI.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: LI,
                  registrationPromise: Promise.reject(nI.create("app-offline"))
                }
              }
              const eI = {
                  fid: LI.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                AI = async function(II, LI) {
                  try {
                    const eI = await async function(II, LI) {
                      let {
                        appConfig: eI,
                        heartbeatServiceProvider: AI
                      } = II, {
                        fid: XI
                      } = LI;
                      const aI = OI(eI),
                        KI = ZI(eI),
                        SI = AI.getImmediate({
                          optional: !0
                        });
                      if (SI) {
                        const II = await SI.getHeartbeatsHeader();
                        II && KI.append("x-firebase-client", II)
                      }
                      const fI = {
                          fid: XI,
                          authVersion: WI,
                          appId: eI.appId,
                          sdkVersion: sI
                        },
                        GI = {
                          method: "POST",
                          headers: KI,
                          body: JSON.stringify(fI)
                        },
                        uI = await QI((() => fetch(aI, GI)));
                      if (uI.ok) {
                        const II = await uI.json();
                        return {
                          fid: II.fid || XI,
                          registrationStatus: 2,
                          refreshToken: II.refreshToken,
                          authToken: MI(II.authToken)
                        }
                      }
                      throw await NI("Create Installation", uI)
                    }(II, LI);
                    return oI(II.appConfig, eI)
                  } catch (eI) {
                    throw DI(eI) && 409 === eI.customData.serverCode ? await IL(II.appConfig) : await oI(II.appConfig, {
                      fid: LI.fid,
                      registrationStatus: 0
                    }), eI
                  }
                }(II, eI);
              return {
                installationEntry: eI,
                registrationPromise: AI
              }
            }
            return 1 === LI.registrationStatus ? {
              installationEntry: LI,
              registrationPromise: AL(II)
            } : {
              installationEntry: LI
            }
          }(II, AI);
        return LI = XI.registrationPromise, XI.installationEntry
      }));
      return "" === eI.fid ? {
        installationEntry: await LI
      } : {
        installationEntry: eI,
        registrationPromise: LI
      }
    }
    async function AL(II) {
      let LI = await XL(II.appConfig);
      for (; 1 === LI.registrationStatus;) await iI(100), LI = await XL(II.appConfig);
      if (0 === LI.registrationStatus) {
        const {
          installationEntry: LI,
          registrationPromise: eI
        } = await eL(II);
        return eI || LI
      }
      return LI
    }

    function XL(II) {
      return LL(II, (II => {
        if (!II) throw nI.create("installation-not-found");
        return aL(II)
      }))
    }

    function aL(II) {
      return 1 === (LI = II).registrationStatus && LI.registrationTime + UI < Date.now() ? {
        fid: II.fid,
        registrationStatus: 0
      } : II;
      var LI
    }
    async function KL(II, LI) {
      let {
        appConfig: eI,
        heartbeatServiceProvider: AI
      } = II;
      const XI = function(II, LI) {
          let {
            fid: eI
          } = LI;
          return `${OI(II)}/${eI}/authTokens:generate`
        }(eI, LI),
        aI = jI(eI, LI),
        KI = AI.getImmediate({
          optional: !0
        });
      if (KI) {
        const II = await KI.getHeartbeatsHeader();
        II && aI.append("x-firebase-client", II)
      }
      const SI = {
          installation: {
            sdkVersion: sI,
            appId: eI.appId
          }
        },
        fI = {
          method: "POST",
          headers: aI,
          body: JSON.stringify(SI)
        },
        GI = await QI((() => fetch(XI, fI)));
      if (GI.ok) {
        return MI(await GI.json())
      }
      throw await NI("Generate Auth Token", GI)
    }
    async function SL(II) {
      let LI, eI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const AI = await LL(II.appConfig, (AI => {
        if (!GL(AI)) throw nI.create("not-registered");
        const XI = AI.authToken;
        if (!eI && function(II) {
            return 2 === II.requestStatus && ! function(II) {
              const LI = Date.now();
              return LI < II.creationTime || II.creationTime + II.expiresIn < LI + FI
            }(II)
          }(XI)) return AI;
        if (1 === XI.requestStatus) return LI = async function(II, LI) {
          let eI = await fL(II.appConfig);
          for (; 1 === eI.authToken.requestStatus;) await iI(100), eI = await fL(II.appConfig);
          const AI = eI.authToken;
          return 0 === AI.requestStatus ? SL(II, LI) : AI
        }(II, eI), AI;
        {
          if (!navigator.onLine) throw nI.create("app-offline");
          const eI = function(II) {
            const LI = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, II), {
              authToken: LI
            })
          }(AI);
          return LI = async function(II, LI) {
            try {
              const eI = await KL(II, LI),
                AI = Object.assign(Object.assign({}, LI), {
                  authToken: eI
                });
              return await oI(II.appConfig, AI), eI
            } catch (eI) {
              if (!DI(eI) || 401 !== eI.customData.serverCode && 404 !== eI.customData.serverCode) {
                const eI = Object.assign(Object.assign({}, LI), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await oI(II.appConfig, eI)
              } else await IL(II.appConfig);
              throw eI
            }
          }(II, eI), eI
        }
      }));
      return LI ? await LI : AI.authToken
    }

    function fL(II) {
      return LL(II, (II => {
        if (!GL(II)) throw nI.create("not-registered");
        const LI = II.authToken;
        return 1 === (eI = LI).requestStatus && eI.requestTime + UI < Date.now() ? Object.assign(Object.assign({}, II), {
          authToken: {
            requestStatus: 0
          }
        }) : II;
        var eI
      }))
    }

    function GL(II) {
      return void 0 !== II && 2 === II.registrationStatus
    }
    async function uL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const eI = II;
      await async function(II) {
        const {
          registrationPromise: LI
        } = await eL(II);
        LI && await LI
      }(eI);
      return (await SL(eI, LI)).token
    }

    function yL(II) {
      return nI.create("missing-app-config-values", {
        valueName: II
      })
    }
    const TL = "installations",
      HL = II => {
        const LI = II.getProvider("app").getImmediate(),
          eI = function(II) {
            if (!II || !II.options) throw yL("App Configuration");
            if (!II.name) throw yL("App Name");
            const LI = ["projectId", "apiKey", "appId"];
            for (const eI of LI)
              if (!II.options[eI]) throw yL(eI);
            return {
              appName: II.name,
              projectId: II.options.projectId,
              apiKey: II.options.apiKey,
              appId: II.options.appId
            }
          }(LI);
        return {
          app: LI,
          appConfig: eI,
          heartbeatServiceProvider: (0, AI.r)(LI, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      vL = II => {
        const LI = II.getProvider("app").getImmediate(),
          eI = (0, AI.r)(LI, TL).getImmediate();
        return {
          getId: () => async function(II) {
            const LI = II,
              {
                installationEntry: eI,
                registrationPromise: AI
              } = await eL(LI);
            return AI ? AI.catch(console.error) : SL(LI).catch(console.error), eI.fid
          }(eI),
          getToken: II => uL(eI, II)
        }
      };
    (0, AI.v)(new KI.i(TL, HL, "PUBLIC")), (0, AI.v)(new KI.i("installations-internal", vL, "PRIVATE")), (0, AI.M)(wI, mI), (0, AI.M)(wI, mI, "esm2017");
    const cL = "analytics",
      JL = "https://www.googletagmanager.com/gtag/js",
      BL = new XI.e("@firebase/analytics"),
      hL = {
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
      pL = new aI.g("analytics", "Analytics", hL);

    function zL(II) {
      if (!II.startsWith(JL)) {
        const LI = pL.create("invalid-gtag-resource", {
          gtagURL: II
        });
        return BL.warn(LI.message), ""
      }
      return II
    }

    function dL(II) {
      return Promise.all(II.map((II => II.catch((II => II)))))
    }

    function CL(II, LI) {
      const eI = function(II, LI) {
          let eI;
          return window.trustedTypes && (eI = window.trustedTypes.createPolicy(II, LI)), eI
        }("firebase-js-sdk-policy", {
          createScriptURL: zL
        }),
        AI = document.createElement("script"),
        XI = `${JL}?l=${II}&id=${LI}`;
      AI.src = eI ? null === eI || void 0 === eI ? void 0 : eI.createScriptURL(XI) : XI, AI.async = !0, document.head.appendChild(AI)
    }

    function wL(II, LI, eI, AI) {
      return async function(XI) {
        try {
          for (var aI = arguments.length, KI = new Array(aI > 1 ? aI - 1 : 0), SI = 1; SI < aI; SI++) KI[SI - 1] = arguments[SI];
          if ("event" === XI) {
            const [AI, XI] = KI;
            await async function(II, LI, eI, AI, XI) {
              try {
                let aI = [];
                if (XI && XI.send_to) {
                  let II = XI.send_to;
                  Array.isArray(II) || (II = [II]);
                  const AI = await dL(eI);
                  for (const eI of II) {
                    const II = AI.find((II => II.measurementId === eI)),
                      XI = II && LI[II.appId];
                    if (!XI) {
                      aI = [];
                      break
                    }
                    aI.push(XI)
                  }
                }
                0 === aI.length && (aI = Object.values(LI)), await Promise.all(aI), II("event", AI, XI || {})
              } catch (aI) {
                BL.error(aI)
              }
            }(II, LI, eI, AI, XI)
          } else if ("config" === XI) {
            const [XI, aI] = KI;
            await async function(II, LI, eI, AI, XI, aI) {
              const KI = AI[XI];
              try {
                if (KI) await LI[KI];
                else {
                  const II = (await dL(eI)).find((II => II.measurementId === XI));
                  II && await LI[II.appId]
                }
              } catch (SI) {
                BL.error(SI)
              }
              II("config", XI, aI)
            }(II, LI, eI, AI, XI, aI)
          } else if ("consent" === XI) {
            const [LI] = KI;
            II("consent", "update", LI)
          } else if ("get" === XI) {
            const [LI, eI, AI] = KI;
            II("get", LI, eI, AI)
          } else if ("set" === XI) {
            const [LI] = KI;
            II("set", LI)
          } else II(XI, ...KI)
        } catch (fI) {
          BL.error(fI)
        }
      }
    }
    const mL = new class {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = II, this.intervalMillis = LI
      }
      getThrottleMetadata(II) {
        return this.throttleMetadata[II]
      }
      setThrottleMetadata(II, LI) {
        this.throttleMetadata[II] = LI
      }
      deleteThrottleMetadata(II) {
        delete this.throttleMetadata[II]
      }
    };

    function UL(II) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": II
      })
    }
    async function sL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mL,
        eI = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: AI,
        apiKey: XI,
        measurementId: aI
      } = II.options;
      if (!AI) throw pL.create("no-app-id");
      if (!XI) {
        if (aI) return {
          measurementId: aI,
          appId: AI
        };
        throw pL.create("no-api-key")
      }
      const KI = LI.getThrottleMetadata(AI) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        SI = new FL;
      return setTimeout((async () => {
        SI.abort()
      }), void 0 !== eI ? eI : 6e4), WL({
        appId: AI,
        apiKey: XI,
        measurementId: aI
      }, KI, SI, LI)
    }
    async function WL(II, LI, eI) {
      let {
        throttleEndTimeMillis: AI,
        backoffCount: XI
      } = LI, KI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mL;
      var SI;
      const {
        appId: fI,
        measurementId: GI
      } = II;
      try {
        await
        function(II, LI) {
          return new Promise(((eI, AI) => {
            const XI = Math.max(LI - Date.now(), 0),
              aI = setTimeout(eI, XI);
            II.addEventListener((() => {
              clearTimeout(aI), AI(pL.create("fetch-throttle", {
                throttleEndTimeMillis: LI
              }))
            }))
          }))
        }(eI, AI)
      } catch (uI) {
        if (GI) return BL.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${GI} provided in the "measurementId" field in the local Firebase config. [${null===uI||void 0===uI?void 0:uI.message}]`), {
          appId: fI,
          measurementId: GI
        };
        throw uI
      }
      try {
        const LI = await async function(II) {
          var LI;
          const {
            appId: eI,
            apiKey: AI
          } = II, XI = {
            method: "GET",
            headers: UL(AI)
          }, aI = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", eI), KI = await fetch(aI, XI);
          if (200 !== KI.status && 304 !== KI.status) {
            let II = "";
            try {
              const eI = await KI.json();
              (null === (LI = eI.error) || void 0 === LI ? void 0 : LI.message) && (II = eI.error.message)
            } catch (SI) {}
            throw pL.create("config-fetch-failed", {
              httpStatus: KI.status,
              responseMessage: II
            })
          }
          return KI.json()
        }(II);
        return KI.deleteThrottleMetadata(fI), LI
      } catch (uI) {
        const LI = uI;
        if (! function(II) {
            if (!(II instanceof aI.j) || !II.customData) return !1;
            const LI = Number(II.customData.httpStatus);
            return 429 === LI || 500 === LI || 503 === LI || 504 === LI
          }(LI)) {
          if (KI.deleteThrottleMetadata(fI), GI) return BL.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${GI} provided in the "measurementId" field in the local Firebase config. [${null===LI||void 0===LI?void 0:LI.message}]`), {
            appId: fI,
            measurementId: GI
          };
          throw uI
        }
        const AI = 503 === Number(null === (SI = null === LI || void 0 === LI ? void 0 : LI.customData) || void 0 === SI ? void 0 : SI.httpStatus) ? (0, aI.s)(XI, KI.intervalMillis, 30) : (0, aI.s)(XI, KI.intervalMillis),
          yI = {
            throttleEndTimeMillis: Date.now() + AI,
            backoffCount: XI + 1
          };
        return KI.setThrottleMetadata(fI, yI), BL.debug(`Calling attemptFetch again in ${AI} millis`), WL(II, yI, eI, KI)
      }
    }
    class FL {
      constructor() {
        this.listeners = []
      }
      addEventListener(II) {
        this.listeners.push(II)
      }
      abort() {
        this.listeners.forEach((II => II()))
      }
    }
    let lL, nL;

    function DL(II) {
      nL = II
    }

    function OL(II) {
      lL = II
    }
    async function ML(II, LI, eI, AI, XI, KI, SI) {
      var fI;
      const GI = sL(II);
      GI.then((LI => {
        eI[LI.measurementId] = LI.appId, II.options.measurementId && LI.measurementId !== II.options.measurementId && BL.warn(`The measurement ID in the local Firebase config (${II.options.measurementId}) does not match the measurement ID fetched from the server (${LI.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((II => BL.error(II))), LI.push(GI);
      const uI = async function() {
        if (!(0, aI.$)()) return BL.warn(pL.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, aI.ob)()
        } catch (II) {
          return BL.warn(pL.create("indexeddb-unavailable", {
            errorInfo: null === II || void 0 === II ? void 0 : II.toString()
          }).message), !1
        }
        return !0
      }().then((II => II ? AI.getId() : void 0)), [yI, TI] = await Promise.all([GI, uI]);
      (function(II) {
        const LI = window.document.getElementsByTagName("script");
        for (const eI of Object.values(LI))
          if (eI.src && eI.src.includes(JL) && eI.src.includes(II)) return eI;
        return null
      })(KI) || CL(KI, yI.measurementId), nL && (XI("consent", "default", nL), DL(void 0)), XI("js", new Date);
      const HI = null !== (fI = null === SI || void 0 === SI ? void 0 : SI.config) && void 0 !== fI ? fI : {};
      return HI.origin = "firebase", HI.update = !0, null != TI && (HI.firebase_id = TI), XI("config", yI.measurementId, HI), lL && (XI("set", lL), OL(void 0)), yI.measurementId
    }
    class NL {
      constructor(II) {
        this.app = II
      }
      _delete() {
        return delete ZL[this.app.options.appId], Promise.resolve()
      }
    }
    let ZL = {},
      jL = [];
    const QL = {};
    let iL, VL, EL = "dataLayer",
      xL = "gtag",
      YL = !1;

    function rL(II) {
      if (YL) throw pL.create("already-initialized");
      II.dataLayerName && (EL = II.dataLayerName), II.gtagName && (xL = II.gtagName)
    }

    function RL(II, LI, eI) {
      ! function() {
        const II = [];
        if ((0, aI.U)() && II.push("This is a browser extension environment."), (0, aI.n)() || II.push("Cookies are not available."), II.length > 0) {
          const LI = II.map(((II, LI) => `(${LI+1}) ${II}`)).join(" "),
            eI = pL.create("invalid-analytics-context", {
              errorInfo: LI
            });
          BL.warn(eI.message)
        }
      }();
      const AI = II.options.appId;
      if (!AI) throw pL.create("no-app-id");
      if (!II.options.apiKey) {
        if (!II.options.measurementId) throw pL.create("no-api-key");
        BL.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${II.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != ZL[AI]) throw pL.create("already-exists", {
        id: AI
      });
      if (!YL) {
        ! function(II) {
          let LI = [];
          Array.isArray(window[II]) ? LI = window[II] : window[II] = LI
        }(EL);
        const {
          wrappedGtag: II,
          gtagCore: LI
        } = function(II, LI, eI, AI, XI) {
          let aI = function() {
            for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
            window[AI].push(arguments)
          };
          return window[XI] && "function" === typeof window[XI] && (aI = window[XI]), window[XI] = wL(aI, II, LI, eI), {
            gtagCore: aI,
            wrappedGtag: window[XI]
          }
        }(ZL, jL, QL, EL, xL);
        VL = II, iL = LI, YL = !0
      }
      ZL[AI] = ML(II, jL, QL, LI, iL, EL, eI);
      return new NL(II)
    }

    function qL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.E)();
      II = (0, aI.M)(II);
      const LI = (0, AI.r)(II, cL);
      return LI.isInitialized() ? LI.getImmediate() : tL(II)
    }

    function tL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eI = (0, AI.r)(II, cL);
      if (eI.isInitialized()) {
        const II = eI.getImmediate();
        if ((0, aI.w)(LI, eI.getOptions())) return II;
        throw pL.create("already-initialized")
      }
      return eI.initialize({
        options: LI
      })
    }
    async function gL() {
      if ((0, aI.U)()) return !1;
      if (!(0, aI.n)()) return !1;
      if (!(0, aI.$)()) return !1;
      try {
        return await (0, aI.ob)()
      } catch (II) {
        return !1
      }
    }

    function PL(II, LI, eI) {
      II = (0, aI.M)(II), async function(II, LI, eI, AI) {
        if (AI && AI.global) return II("set", {
          screen_name: eI
        }), Promise.resolve();
        II("config", await LI, {
          update: !0,
          screen_name: eI
        })
      }(VL, ZL[II.app.options.appId], LI, eI).catch((II => BL.error(II)))
    }
    async function bL(II) {
      return II = (0, aI.M)(II), async function(II, LI) {
        const eI = await LI;
        return new Promise(((LI, AI) => {
          II("get", eI, "client_id", (II => {
            II || AI(pL.create("no-client-id")), LI(II)
          }))
        }))
      }(VL, ZL[II.app.options.appId])
    }

    function kL(II, LI, eI) {
      II = (0, aI.M)(II), async function(II, LI, eI, AI) {
        if (AI && AI.global) return II("set", {
          user_id: eI
        }), Promise.resolve();
        II("config", await LI, {
          update: !0,
          user_id: eI
        })
      }(VL, ZL[II.app.options.appId], LI, eI).catch((II => BL.error(II)))
    }

    function oL(II, LI, eI) {
      II = (0, aI.M)(II), async function(II, LI, eI, AI) {
        if (AI && AI.global) {
          const LI = {};
          for (const II of Object.keys(eI)) LI[`user_properties.${II}`] = eI[II];
          return II("set", LI), Promise.resolve()
        }
        II("config", await LI, {
          update: !0,
          user_properties: eI
        })
      }(VL, ZL[II.app.options.appId], LI, eI).catch((II => BL.error(II)))
    }

    function Ie(II, LI) {
      II = (0, aI.M)(II), async function(II, LI) {
        const eI = await II;
        window[`ga-disable-${eI}`] = !LI
      }(ZL[II.app.options.appId], LI).catch((II => BL.error(II)))
    }

    function Le(II) {
      VL ? VL("set", II) : OL(II)
    }

    function ee(II, LI, eI, AI) {
      II = (0, aI.M)(II), async function(II, LI, eI, AI, XI) {
        if (XI && XI.global) II("event", eI, AI);
        else {
          const XI = await LI;
          II("event", eI, Object.assign(Object.assign({}, AI), {
            send_to: XI
          }))
        }
      }(VL, ZL[II.app.options.appId], LI, eI, AI).catch((II => BL.error(II)))
    }

    function Ae(II) {
      VL ? VL("consent", "update", II) : DL(II)
    }
    const Xe = "@firebase/analytics",
      ae = "0.10.0";
    (0, AI.v)(new KI.i(cL, ((II, LI) => {
      let {
        options: eI
      } = LI;
      return RL(II.getProvider("app").getImmediate(), II.getProvider("installations-internal").getImmediate(), eI)
    }), "PUBLIC")), (0, AI.v)(new KI.i("analytics-internal", (function(II) {
      try {
        const LI = II.getProvider(cL).getImmediate();
        return {
          logEvent: (II, eI, AI) => ee(LI, II, eI, AI)
        }
      } catch (LI) {
        throw pL.create("interop-component-reg-failed", {
          reason: LI
        })
      }
    }), "PRIVATE")), (0, AI.M)(Xe, ae), (0, AI.M)(Xe, ae, "esm2017")
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);