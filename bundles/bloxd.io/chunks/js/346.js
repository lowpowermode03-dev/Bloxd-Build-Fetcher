/*! For license information please see 1snwdh.346.09fbb8fe.chunk.js.LICENSE.txt */
export const id = 346;
export const ids = [346];
export const modules = {
  44722: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      getAnalytics: () => YE,
      getGoogleAnalyticsClientId: () => ZE,
      initializeAnalytics: () => UE,
      isSupported: () => pE,
      logEvent: () => aa,
      setAnalyticsCollectionEnabled: () => Da,
      setConsent: () => ca,
      setCurrentScreen: () => gE,
      setDefaultEventParameters: () => Ea,
      setUserId: () => OE,
      setUserProperties: () => dE,
      settings: () => lE
    });
    var cD = aD(44694),
      mD = aD(44716),
      kD = aD(44710),
      TD = aD(44703);
    let vD, nD;
    const sD = new WeakMap,
      ID = new WeakMap,
      uD = new WeakMap,
      yD = new WeakMap,
      SD = new WeakMap;
    let CD = {
      get(DD, ED, aD) {
        if (DD instanceof IDBTransaction) {
          if ("done" === ED) return ID.get(DD);
          if ("objectStoreNames" === ED) return DD.objectStoreNames || uD.get(DD);
          if ("store" === ED) return aD.objectStoreNames[1] ? void 0 : aD.objectStore(aD.objectStoreNames[0])
        }
        return VD(DD[ED])
      },
      set: (DD, ED, aD) => (DD[ED] = aD, !0),
      has: (DD, ED) => DD instanceof IDBTransaction && ("done" === ED || "store" === ED) || ED in DD
    };

    function FD(DD) {
      return DD !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (nD || (nD = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(DD) ? function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return DD.apply(eD(this), aD), VD(sD.get(this))
      } : function() {
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        return VD(DD.apply(eD(this), aD))
      } : function(ED) {
        for (var aD = arguments.length, cD = new Array(aD > 1 ? aD - 1 : 0), mD = 1; mD < aD; mD++) cD[mD - 1] = arguments[mD];
        const kD = DD.call(eD(this), ED, ...cD);
        return uD.set(kD, ED.sort ? ED.sort() : [ED]), VD(kD)
      }
    }

    function jD(DD) {
      return "function" === typeof DD ? FD(DD) : (DD instanceof IDBTransaction && function(DD) {
        if (ID.has(DD)) return;
        const ED = new Promise(((ED, aD) => {
          const cD = () => {
              DD.removeEventListener("complete", mD), DD.removeEventListener("error", kD), DD.removeEventListener("abort", kD)
            },
            mD = () => {
              ED(), cD()
            },
            kD = () => {
              aD(DD.error || new DOMException("AbortError", "AbortError")), cD()
            };
          DD.addEventListener("complete", mD), DD.addEventListener("error", kD), DD.addEventListener("abort", kD)
        }));
        ID.set(DD, ED)
      }(DD), ED = DD, (vD || (vD = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((DD => ED instanceof DD)) ? new Proxy(DD, CD) : DD);
      var ED
    }

    function VD(DD) {
      if (DD instanceof IDBRequest) return function(DD) {
        const ED = new Promise(((ED, aD) => {
          const cD = () => {
              DD.removeEventListener("success", mD), DD.removeEventListener("error", kD)
            },
            mD = () => {
              ED(VD(DD.result)), cD()
            },
            kD = () => {
              aD(DD.error), cD()
            };
          DD.addEventListener("success", mD), DD.addEventListener("error", kD)
        }));
        return ED.then((ED => {
          ED instanceof IDBCursor && sD.set(ED, DD)
        })).catch((() => {})), SD.set(ED, DD), ED
      }(DD);
      if (yD.has(DD)) return yD.get(DD);
      const ED = jD(DD);
      return ED !== DD && (yD.set(DD, ED), SD.set(ED, DD)), ED
    }
    const eD = DD => SD.get(DD);
    const bD = ["get", "getKey", "getAll", "getAllKeys", "count"],
      WD = ["put", "add", "delete", "clear"],
      wD = new Map;

    function MD(DD, ED) {
      if (!(DD instanceof IDBDatabase) || ED in DD || "string" !== typeof ED) return;
      if (wD.get(ED)) return wD.get(ED);
      const aD = ED.replace(/FromIndex$/, ""),
        cD = ED !== aD,
        mD = WD.includes(aD);
      if (!(aD in (cD ? IDBIndex : IDBObjectStore).prototype) || !mD && !bD.includes(aD)) return;
      const kD = async function(DD) {
        const ED = this.transaction(DD, mD ? "readwrite" : "readonly");
        let kD = ED.store;
        for (var TD = arguments.length, vD = new Array(TD > 1 ? TD - 1 : 0), nD = 1; nD < TD; nD++) vD[nD - 1] = arguments[nD];
        return cD && (kD = kD.index(vD.shift())), (await Promise.all([kD[aD](...vD), mD && ED.done]))[0]
      };
      return wD.set(ED, kD), kD
    }
    CD = (DD => ({
      ...DD,
      get: (ED, aD, cD) => MD(ED, aD) || DD.get(ED, aD, cD),
      has: (ED, aD) => !!MD(ED, aD) || DD.has(ED, aD)
    }))(CD);
    const AD = "@firebase/installations",
      PD = "0.6.4",
      ND = 1e4,
      GD = `w:${PD}`,
      tD = "FIS_v2",
      KD = 36e5,
      HD = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      QD = new kD.e("installations", "Installations", HD);

    function rD(DD) {
      return DD instanceof kD.h && DD.code.includes("request-failed")
    }

    function qD(DD) {
      let {
        projectId: ED
      } = DD;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${ED}/installations`
    }

    function BD(DD) {
      return {
        token: DD.token,
        requestStatus: 2,
        expiresIn: (ED = DD.expiresIn, Number(ED.replace("s", "000"))),
        creationTime: Date.now()
      };
      var ED
    }
    async function JD(DD, ED) {
      const aD = (await ED.json()).error;
      return QD.create("request-failed", {
        requestName: DD,
        serverCode: aD.code,
        serverMessage: aD.message,
        serverStatus: aD.status
      })
    }

    function RD(DD) {
      let {
        apiKey: ED
      } = DD;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": ED
      })
    }

    function XD(DD, ED) {
      let {
        refreshToken: aD
      } = ED;
      const cD = RD(DD);
      return cD.append("Authorization", function(DD) {
        return `${tD} ${DD}`
      }(aD)), cD
    }
    async function oD(DD) {
      const ED = await DD();
      return ED.status >= 500 && ED.status < 600 ? DD() : ED
    }

    function LD(DD) {
      return new Promise((ED => {
        setTimeout(ED, DD)
      }))
    }
    const xD = /^[cdef][\w-]{21}$/;

    function iD() {
      try {
        const DD = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(DD), DD[0] = 112 + DD[0] % 16;
        const ED = function(DD) {
          const ED = (aD = DD, btoa(String.fromCharCode(...aD)).replace(/\+/g, "-").replace(/\//g, "_"));
          var aD;
          return ED.substr(0, 22)
        }(DD);
        return xD.test(ED) ? ED : ""
      } catch (DD) {
        return ""
      }
    }

    function zD(DD) {
      return `${DD.appName}!${DD.appId}`
    }
    const fD = new Map;

    function lD(DD, ED) {
      const aD = zD(DD);
      hD(aD, ED),
        function(DD, ED) {
          const aD = UD();
          aD && aD.postMessage({
            key: DD,
            fid: ED
          });
          pD()
        }(aD, ED)
    }

    function hD(DD, ED) {
      const aD = fD.get(DD);
      if (aD)
        for (const cD of aD) cD(ED)
    }
    let YD = null;

    function UD() {
      return !YD && "BroadcastChannel" in self && (YD = new BroadcastChannel("[Firebase] FID Change"), YD.onmessage = DD => {
        hD(DD.data.key, DD.data.fid)
      }), YD
    }

    function pD() {
      0 === fD.size && YD && (YD.close(), YD = null)
    }
    const gD = "firebase-installations-store";
    let ZD = null;

    function OD() {
      return ZD || (ZD = function(DD, ED) {
        let {
          blocked: aD,
          upgrade: cD,
          blocking: mD,
          terminated: kD
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const TD = indexedDB.open(DD, ED),
          vD = VD(TD);
        return cD && TD.addEventListener("upgradeneeded", (DD => {
          cD(VD(TD.result), DD.oldVersion, DD.newVersion, VD(TD.transaction))
        })), aD && TD.addEventListener("blocked", (() => aD())), vD.then((DD => {
          kD && DD.addEventListener("close", (() => kD())), mD && DD.addEventListener("versionchange", (() => mD()))
        })).catch((() => {})), vD
      }("firebase-installations-database", 1, {
        upgrade: (DD, ED) => {
          if (0 === ED) DD.createObjectStore(gD)
        }
      })), ZD
    }
    async function dD(DD, ED) {
      const aD = zD(DD),
        cD = (await OD()).transaction(gD, "readwrite"),
        mD = cD.objectStore(gD),
        kD = await mD.get(aD);
      return await mD.put(ED, aD), await cD.done, kD && kD.fid === ED.fid || lD(DD, ED.fid), ED
    }
    async function DE(DD) {
      const ED = zD(DD),
        aD = (await OD()).transaction(gD, "readwrite");
      await aD.objectStore(gD).delete(ED), await aD.done
    }
    async function EE(DD, ED) {
      const aD = zD(DD),
        cD = (await OD()).transaction(gD, "readwrite"),
        mD = cD.objectStore(gD),
        kD = await mD.get(aD),
        TD = ED(kD);
      return void 0 === TD ? await mD.delete(aD) : await mD.put(TD, aD), await cD.done, !TD || kD && kD.fid === TD.fid || lD(DD, TD.fid), TD
    }
    async function aE(DD) {
      let ED;
      const aD = await EE(DD.appConfig, (aD => {
        const cD = function(DD) {
            const ED = DD || {
              fid: iD(),
              registrationStatus: 0
            };
            return kE(ED)
          }(aD),
          mD = function(DD, ED) {
            if (0 === ED.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: ED,
                  registrationPromise: Promise.reject(QD.create("app-offline"))
                }
              }
              const aD = {
                  fid: ED.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                cD = async function(DD, ED) {
                  try {
                    const aD = await async function(DD, ED) {
                      let {
                        appConfig: aD,
                        heartbeatServiceProvider: cD
                      } = DD, {
                        fid: mD
                      } = ED;
                      const kD = qD(aD),
                        TD = RD(aD),
                        vD = cD.getImmediate({
                          optional: !0
                        });
                      if (vD) {
                        const DD = await vD.getHeartbeatsHeader();
                        DD && TD.append("x-firebase-client", DD)
                      }
                      const nD = {
                          fid: mD,
                          authVersion: tD,
                          appId: aD.appId,
                          sdkVersion: GD
                        },
                        sD = {
                          method: "POST",
                          headers: TD,
                          body: JSON.stringify(nD)
                        },
                        ID = await oD((() => fetch(kD, sD)));
                      if (ID.ok) {
                        const DD = await ID.json();
                        return {
                          fid: DD.fid || mD,
                          registrationStatus: 2,
                          refreshToken: DD.refreshToken,
                          authToken: BD(DD.authToken)
                        }
                      }
                      throw await JD("Create Installation", ID)
                    }(DD, ED);
                    return dD(DD.appConfig, aD)
                  } catch (aD) {
                    throw rD(aD) && 409 === aD.customData.serverCode ? await DE(DD.appConfig) : await dD(DD.appConfig, {
                      fid: ED.fid,
                      registrationStatus: 0
                    }), aD
                  }
                }(DD, aD);
              return {
                installationEntry: aD,
                registrationPromise: cD
              }
            }
            return 1 === ED.registrationStatus ? {
              installationEntry: ED,
              registrationPromise: cE(DD)
            } : {
              installationEntry: ED
            }
          }(DD, cD);
        return ED = mD.registrationPromise, mD.installationEntry
      }));
      return "" === aD.fid ? {
        installationEntry: await ED
      } : {
        installationEntry: aD,
        registrationPromise: ED
      }
    }
    async function cE(DD) {
      let ED = await mE(DD.appConfig);
      for (; 1 === ED.registrationStatus;) await LD(100), ED = await mE(DD.appConfig);
      if (0 === ED.registrationStatus) {
        const {
          installationEntry: ED,
          registrationPromise: aD
        } = await aE(DD);
        return aD || ED
      }
      return ED
    }

    function mE(DD) {
      return EE(DD, (DD => {
        if (!DD) throw QD.create("installation-not-found");
        return kE(DD)
      }))
    }

    function kE(DD) {
      return 1 === (ED = DD).registrationStatus && ED.registrationTime + ND < Date.now() ? {
        fid: DD.fid,
        registrationStatus: 0
      } : DD;
      var ED
    }
    async function TE(DD, ED) {
      let {
        appConfig: aD,
        heartbeatServiceProvider: cD
      } = DD;
      const mD = function(DD, ED) {
          let {
            fid: aD
          } = ED;
          return `${qD(DD)}/${aD}/authTokens:generate`
        }(aD, ED),
        kD = XD(aD, ED),
        TD = cD.getImmediate({
          optional: !0
        });
      if (TD) {
        const DD = await TD.getHeartbeatsHeader();
        DD && kD.append("x-firebase-client", DD)
      }
      const vD = {
          installation: {
            sdkVersion: GD,
            appId: aD.appId
          }
        },
        nD = {
          method: "POST",
          headers: kD,
          body: JSON.stringify(vD)
        },
        sD = await oD((() => fetch(mD, nD)));
      if (sD.ok) {
        return BD(await sD.json())
      }
      throw await JD("Generate Auth Token", sD)
    }
    async function vE(DD) {
      let ED, aD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const cD = await EE(DD.appConfig, (cD => {
        if (!sE(cD)) throw QD.create("not-registered");
        const mD = cD.authToken;
        if (!aD && function(DD) {
            return 2 === DD.requestStatus && ! function(DD) {
              const ED = Date.now();
              return ED < DD.creationTime || DD.creationTime + DD.expiresIn < ED + KD
            }(DD)
          }(mD)) return cD;
        if (1 === mD.requestStatus) return ED = async function(DD, ED) {
          let aD = await nE(DD.appConfig);
          for (; 1 === aD.authToken.requestStatus;) await LD(100), aD = await nE(DD.appConfig);
          const cD = aD.authToken;
          return 0 === cD.requestStatus ? vE(DD, ED) : cD
        }(DD, aD), cD;
        {
          if (!navigator.onLine) throw QD.create("app-offline");
          const aD = function(DD) {
            const ED = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, DD), {
              authToken: ED
            })
          }(cD);
          return ED = async function(DD, ED) {
            try {
              const aD = await TE(DD, ED),
                cD = Object.assign(Object.assign({}, ED), {
                  authToken: aD
                });
              return await dD(DD.appConfig, cD), aD
            } catch (aD) {
              if (!rD(aD) || 401 !== aD.customData.serverCode && 404 !== aD.customData.serverCode) {
                const aD = Object.assign(Object.assign({}, ED), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await dD(DD.appConfig, aD)
              } else await DE(DD.appConfig);
              throw aD
            }
          }(DD, aD), aD
        }
      }));
      return ED ? await ED : cD.authToken
    }

    function nE(DD) {
      return EE(DD, (DD => {
        if (!sE(DD)) throw QD.create("not-registered");
        const ED = DD.authToken;
        return 1 === (aD = ED).requestStatus && aD.requestTime + ND < Date.now() ? Object.assign(Object.assign({}, DD), {
          authToken: {
            requestStatus: 0
          }
        }) : DD;
        var aD
      }))
    }

    function sE(DD) {
      return void 0 !== DD && 2 === DD.registrationStatus
    }
    async function IE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aD = DD;
      await async function(DD) {
        const {
          registrationPromise: ED
        } = await aE(DD);
        ED && await ED
      }(aD);
      return (await vE(aD, ED)).token
    }

    function uE(DD) {
      return QD.create("missing-app-config-values", {
        valueName: DD
      })
    }
    const yE = "installations",
      SE = DD => {
        const ED = DD.getProvider("app").getImmediate(),
          aD = function(DD) {
            if (!DD || !DD.options) throw uE("App Configuration");
            if (!DD.name) throw uE("App Name");
            const ED = ["projectId", "apiKey", "appId"];
            for (const aD of ED)
              if (!DD.options[aD]) throw uE(aD);
            return {
              appName: DD.name,
              projectId: DD.options.projectId,
              apiKey: DD.options.apiKey,
              appId: DD.options.appId
            }
          }(ED);
        return {
          app: ED,
          appConfig: aD,
          heartbeatServiceProvider: (0, cD.y)(ED, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      CE = DD => {
        const ED = DD.getProvider("app").getImmediate(),
          aD = (0, cD.y)(ED, yE).getImmediate();
        return {
          getId: () => async function(DD) {
            const ED = DD,
              {
                installationEntry: aD,
                registrationPromise: cD
              } = await aE(ED);
            return cD ? cD.catch(console.error) : vE(ED).catch(console.error), aD.fid
          }(aD),
          getToken: DD => IE(aD, DD)
        }
      };
    (0, cD.B)(new TD.f(yE, SE, "PUBLIC")), (0, cD.B)(new TD.f("installations-internal", CE, "PRIVATE")), (0, cD.X)(AD, PD), (0, cD.X)(AD, PD, "esm2017");
    const FE = "analytics",
      jE = "https://www.googletagmanager.com/gtag/js",
      VE = new mD.i("@firebase/analytics"),
      eE = {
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
      bE = new kD.e("analytics", "Analytics", eE);

    function WE(DD) {
      if (!DD.startsWith(jE)) {
        const ED = bE.create("invalid-gtag-resource", {
          gtagURL: DD
        });
        return VE.warn(ED.message), ""
      }
      return DD
    }

    function wE(DD) {
      return Promise.all(DD.map((DD => DD.catch((DD => DD)))))
    }

    function ME(DD, ED) {
      const aD = function(DD, ED) {
          let aD;
          return window.trustedTypes && (aD = window.trustedTypes.createPolicy(DD, ED)), aD
        }("firebase-js-sdk-policy", {
          createScriptURL: WE
        }),
        cD = document.createElement("script"),
        mD = `${jE}?l=${DD}&id=${ED}`;
      cD.src = aD ? null === aD || void 0 === aD ? void 0 : aD.createScriptURL(mD) : mD, cD.async = !0, document.head.appendChild(cD)
    }

    function AE(DD, ED, aD, cD) {
      return async function(mD) {
        try {
          for (var kD = arguments.length, TD = new Array(kD > 1 ? kD - 1 : 0), vD = 1; vD < kD; vD++) TD[vD - 1] = arguments[vD];
          if ("event" === mD) {
            const [cD, mD] = TD;
            await async function(DD, ED, aD, cD, mD) {
              try {
                let kD = [];
                if (mD && mD.send_to) {
                  let DD = mD.send_to;
                  Array.isArray(DD) || (DD = [DD]);
                  const cD = await wE(aD);
                  for (const aD of DD) {
                    const DD = cD.find((DD => DD.measurementId === aD)),
                      mD = DD && ED[DD.appId];
                    if (!mD) {
                      kD = [];
                      break
                    }
                    kD.push(mD)
                  }
                }
                0 === kD.length && (kD = Object.values(ED)), await Promise.all(kD), DD("event", cD, mD || {})
              } catch (kD) {
                VE.error(kD)
              }
            }(DD, ED, aD, cD, mD)
          } else if ("config" === mD) {
            const [mD, kD] = TD;
            await async function(DD, ED, aD, cD, mD, kD) {
              const TD = cD[mD];
              try {
                if (TD) await ED[TD];
                else {
                  const DD = (await wE(aD)).find((DD => DD.measurementId === mD));
                  DD && await ED[DD.appId]
                }
              } catch (vD) {
                VE.error(vD)
              }
              DD("config", mD, kD)
            }(DD, ED, aD, cD, mD, kD)
          } else if ("consent" === mD) {
            const [ED] = TD;
            DD("consent", "update", ED)
          } else if ("get" === mD) {
            const [ED, aD, cD] = TD;
            DD("get", ED, aD, cD)
          } else if ("set" === mD) {
            const [ED] = TD;
            DD("set", ED)
          } else DD(mD, ...TD)
        } catch (nD) {
          VE.error(nD)
        }
      }
    }
    const PE = new class {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = DD, this.intervalMillis = ED
      }
      getThrottleMetadata(DD) {
        return this.throttleMetadata[DD]
      }
      setThrottleMetadata(DD, ED) {
        this.throttleMetadata[DD] = ED
      }
      deleteThrottleMetadata(DD) {
        delete this.throttleMetadata[DD]
      }
    };

    function NE(DD) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": DD
      })
    }
    async function GE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PE,
        aD = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: cD,
        apiKey: mD,
        measurementId: kD
      } = DD.options;
      if (!cD) throw bE.create("no-app-id");
      if (!mD) {
        if (kD) return {
          measurementId: kD,
          appId: cD
        };
        throw bE.create("no-api-key")
      }
      const TD = ED.getThrottleMetadata(cD) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        vD = new KE;
      return setTimeout((async () => {
        vD.abort()
      }), void 0 !== aD ? aD : 6e4), tE({
        appId: cD,
        apiKey: mD,
        measurementId: kD
      }, TD, vD, ED)
    }
    async function tE(DD, ED, aD) {
      let {
        throttleEndTimeMillis: cD,
        backoffCount: mD
      } = ED, TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PE;
      var vD;
      const {
        appId: nD,
        measurementId: sD
      } = DD;
      try {
        await
        function(DD, ED) {
          return new Promise(((aD, cD) => {
            const mD = Math.max(ED - Date.now(), 0),
              kD = setTimeout(aD, mD);
            DD.addEventListener((() => {
              clearTimeout(kD), cD(bE.create("fetch-throttle", {
                throttleEndTimeMillis: ED
              }))
            }))
          }))
        }(aD, cD)
      } catch (ID) {
        if (sD) return VE.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${sD} provided in the "measurementId" field in the local Firebase config. [${null===ID||void 0===ID?void 0:ID.message}]`), {
          appId: nD,
          measurementId: sD
        };
        throw ID
      }
      try {
        const ED = await async function(DD) {
          var ED;
          const {
            appId: aD,
            apiKey: cD
          } = DD, mD = {
            method: "GET",
            headers: NE(cD)
          }, kD = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", aD), TD = await fetch(kD, mD);
          if (200 !== TD.status && 304 !== TD.status) {
            let DD = "";
            try {
              const aD = await TD.json();
              (null === (ED = aD.error) || void 0 === ED ? void 0 : ED.message) && (DD = aD.error.message)
            } catch (vD) {}
            throw bE.create("config-fetch-failed", {
              httpStatus: TD.status,
              responseMessage: DD
            })
          }
          return TD.json()
        }(DD);
        return TD.deleteThrottleMetadata(nD), ED
      } catch (ID) {
        const ED = ID;
        if (! function(DD) {
            if (!(DD instanceof kD.h) || !DD.customData) return !1;
            const ED = Number(DD.customData.httpStatus);
            return 429 === ED || 500 === ED || 503 === ED || 504 === ED
          }(ED)) {
          if (TD.deleteThrottleMetadata(nD), sD) return VE.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${sD} provided in the "measurementId" field in the local Firebase config. [${null===ED||void 0===ED?void 0:ED.message}]`), {
            appId: nD,
            measurementId: sD
          };
          throw ID
        }
        const cD = 503 === Number(null === (vD = null === ED || void 0 === ED ? void 0 : ED.customData) || void 0 === vD ? void 0 : vD.httpStatus) ? (0, kD.t)(mD, TD.intervalMillis, 30) : (0, kD.t)(mD, TD.intervalMillis),
          uD = {
            throttleEndTimeMillis: Date.now() + cD,
            backoffCount: mD + 1
          };
        return TD.setThrottleMetadata(nD, uD), VE.debug(`Calling attemptFetch again in ${cD} millis`), tE(DD, uD, aD, TD)
      }
    }
    class KE {
      constructor() {
        this.listeners = []
      }
      addEventListener(DD) {
        this.listeners.push(DD)
      }
      abort() {
        this.listeners.forEach((DD => DD()))
      }
    }
    let HE, QE;

    function rE(DD) {
      QE = DD
    }

    function qE(DD) {
      HE = DD
    }
    async function BE(DD, ED, aD, cD, mD, TD, vD) {
      var nD;
      const sD = GE(DD);
      sD.then((ED => {
        aD[ED.measurementId] = ED.appId, DD.options.measurementId && ED.measurementId !== DD.options.measurementId && VE.warn(`The measurement ID in the local Firebase config (${DD.options.measurementId}) does not match the measurement ID fetched from the server (${ED.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((DD => VE.error(DD))), ED.push(sD);
      const ID = async function() {
        if (!(0, kD.cb)()) return VE.warn(bE.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, kD.tb)()
        } catch (DD) {
          return VE.warn(bE.create("indexeddb-unavailable", {
            errorInfo: null === DD || void 0 === DD ? void 0 : DD.toString()
          }).message), !1
        }
        return !0
      }().then((DD => DD ? cD.getId() : void 0)), [uD, yD] = await Promise.all([sD, ID]);
      (function(DD) {
        const ED = window.document.getElementsByTagName("script");
        for (const aD of Object.values(ED))
          if (aD.src && aD.src.includes(jE) && aD.src.includes(DD)) return aD;
        return null
      })(TD) || ME(TD, uD.measurementId), QE && (mD("consent", "default", QE), rE(void 0)), mD("js", new Date);
      const SD = null !== (nD = null === vD || void 0 === vD ? void 0 : vD.config) && void 0 !== nD ? nD : {};
      return SD.origin = "firebase", SD.update = !0, null != yD && (SD.firebase_id = yD), mD("config", uD.measurementId, SD), HE && (mD("set", HE), qE(void 0)), uD.measurementId
    }
    class JE {
      constructor(DD) {
        this.app = DD
      }
      _delete() {
        return delete RE[this.app.options.appId], Promise.resolve()
      }
    }
    let RE = {},
      XE = [];
    const oE = {};
    let LE, xE, iE = "dataLayer",
      zE = "gtag",
      fE = !1;

    function lE(DD) {
      if (fE) throw bE.create("already-initialized");
      DD.dataLayerName && (iE = DD.dataLayerName), DD.gtagName && (zE = DD.gtagName)
    }

    function hE(DD, ED, aD) {
      ! function() {
        const DD = [];
        if ((0, kD.U)() && DD.push("This is a browser extension environment."), (0, kD.l)() || DD.push("Cookies are not available."), DD.length > 0) {
          const ED = DD.map(((DD, ED) => `(${ED+1}) ${DD}`)).join(" "),
            aD = bE.create("invalid-analytics-context", {
              errorInfo: ED
            });
          VE.warn(aD.message)
        }
      }();
      const cD = DD.options.appId;
      if (!cD) throw bE.create("no-app-id");
      if (!DD.options.apiKey) {
        if (!DD.options.measurementId) throw bE.create("no-api-key");
        VE.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${DD.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != RE[cD]) throw bE.create("already-exists", {
        id: cD
      });
      if (!fE) {
        ! function(DD) {
          let ED = [];
          Array.isArray(window[DD]) ? ED = window[DD] : window[DD] = ED
        }(iE);
        const {
          wrappedGtag: DD,
          gtagCore: ED
        } = function(DD, ED, aD, cD, mD) {
          let kD = function() {
            for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
            window[cD].push(arguments)
          };
          return window[mD] && "function" === typeof window[mD] && (kD = window[mD]), window[mD] = AE(kD, DD, ED, aD), {
            gtagCore: kD,
            wrappedGtag: window[mD]
          }
        }(RE, XE, oE, iE, zE);
        xE = DD, LE = ED, fE = !0
      }
      RE[cD] = BE(DD, XE, oE, ED, LE, iE, aD);
      return new JE(DD)
    }

    function YE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.N)();
      DD = (0, kD.N)(DD);
      const ED = (0, cD.y)(DD, FE);
      return ED.isInitialized() ? ED.getImmediate() : UE(DD)
    }

    function UE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aD = (0, cD.y)(DD, FE);
      if (aD.isInitialized()) {
        const DD = aD.getImmediate();
        if ((0, kD.z)(ED, aD.getOptions())) return DD;
        throw bE.create("already-initialized")
      }
      return aD.initialize({
        options: ED
      })
    }
    async function pE() {
      if ((0, kD.U)()) return !1;
      if (!(0, kD.l)()) return !1;
      if (!(0, kD.cb)()) return !1;
      try {
        return await (0, kD.tb)()
      } catch (DD) {
        return !1
      }
    }

    function gE(DD, ED, aD) {
      DD = (0, kD.N)(DD), async function(DD, ED, aD, cD) {
        if (cD && cD.global) return DD("set", {
          screen_name: aD
        }), Promise.resolve();
        DD("config", await ED, {
          update: !0,
          screen_name: aD
        })
      }(xE, RE[DD.app.options.appId], ED, aD).catch((DD => VE.error(DD)))
    }
    async function ZE(DD) {
      return DD = (0, kD.N)(DD), async function(DD, ED) {
        const aD = await ED;
        return new Promise(((ED, cD) => {
          DD("get", aD, "client_id", (DD => {
            DD || cD(bE.create("no-client-id")), ED(DD)
          }))
        }))
      }(xE, RE[DD.app.options.appId])
    }

    function OE(DD, ED, aD) {
      DD = (0, kD.N)(DD), async function(DD, ED, aD, cD) {
        if (cD && cD.global) return DD("set", {
          user_id: aD
        }), Promise.resolve();
        DD("config", await ED, {
          update: !0,
          user_id: aD
        })
      }(xE, RE[DD.app.options.appId], ED, aD).catch((DD => VE.error(DD)))
    }

    function dE(DD, ED, aD) {
      DD = (0, kD.N)(DD), async function(DD, ED, aD, cD) {
        if (cD && cD.global) {
          const ED = {};
          for (const DD of Object.keys(aD)) ED[`user_properties.${DD}`] = aD[DD];
          return DD("set", ED), Promise.resolve()
        }
        DD("config", await ED, {
          update: !0,
          user_properties: aD
        })
      }(xE, RE[DD.app.options.appId], ED, aD).catch((DD => VE.error(DD)))
    }

    function Da(DD, ED) {
      DD = (0, kD.N)(DD), async function(DD, ED) {
        const aD = await DD;
        window[`ga-disable-${aD}`] = !ED
      }(RE[DD.app.options.appId], ED).catch((DD => VE.error(DD)))
    }

    function Ea(DD) {
      xE ? xE("set", DD) : qE(DD)
    }

    function aa(DD, ED, aD, cD) {
      DD = (0, kD.N)(DD), async function(DD, ED, aD, cD, mD) {
        if (mD && mD.global) DD("event", aD, cD);
        else {
          const mD = await ED;
          DD("event", aD, Object.assign(Object.assign({}, cD), {
            send_to: mD
          }))
        }
      }(xE, RE[DD.app.options.appId], ED, aD, cD).catch((DD => VE.error(DD)))
    }

    function ca(DD) {
      xE ? xE("consent", "update", DD) : rE(DD)
    }
    const ma = "@firebase/analytics",
      ka = "0.10.0";
    (0, cD.B)(new TD.f(FE, ((DD, ED) => {
      let {
        options: aD
      } = ED;
      return hE(DD.getProvider("app").getImmediate(), DD.getProvider("installations-internal").getImmediate(), aD)
    }), "PUBLIC")), (0, cD.B)(new TD.f("analytics-internal", (function(DD) {
      try {
        const ED = DD.getProvider(FE).getImmediate();
        return {
          logEvent: (DD, aD, cD) => aa(ED, DD, aD, cD)
        }
      } catch (ED) {
        throw bE.create("interop-component-reg-failed", {
          reason: ED
        })
      }
    }), "PRIVATE")), (0, cD.X)(ma, ka), (0, cD.X)(ma, ka, "esm2017")
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);