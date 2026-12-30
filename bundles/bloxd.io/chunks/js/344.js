/*! For license information please see 49qi7v.344.4dfa11f1.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44382: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      getAnalytics: () => Gw,
      getGoogleAnalyticsClientId: () => nw,
      initializeAnalytics: () => Ew,
      isSupported: () => kw,
      logEvent: () => ai,
      setAnalyticsCollectionEnabled: () => wi,
      setConsent: () => Ai,
      setCurrentScreen: () => lw,
      setDefaultEventParameters: () => ii,
      setUserId: () => Bw,
      setUserProperties: () => Ki,
      settings: () => mw
    });
    var pK = iK(44365),
      aK = iK(44376),
      AK = iK(44374),
      XK = iK(44371);
    let VK, rK;
    const QK = new WeakMap,
      WK = new WeakMap,
      UK = new WeakMap,
      vK = new WeakMap,
      sK = new WeakMap;
    let jK = {
      get(KK, wK, iK) {
        if (KK instanceof IDBTransaction) {
          if ("done" === wK) return WK.get(KK);
          if ("objectStoreNames" === wK) return KK.objectStoreNames || UK.get(KK);
          if ("store" === wK) return iK.objectStoreNames[1] ? void 0 : iK.objectStore(iK.objectStoreNames[0])
        }
        return cK(KK[wK])
      },
      set: (KK, wK, iK) => (KK[wK] = iK, !0),
      has: (KK, wK) => KK instanceof IDBTransaction && ("done" === wK || "store" === wK) || wK in KK
    };

    function tK(KK) {
      return KK !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (rK || (rK = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(KK) ? function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return KK.apply(PK(this), iK), cK(QK.get(this))
      } : function() {
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        return cK(KK.apply(PK(this), iK))
      } : function(wK) {
        for (var iK = arguments.length, pK = new Array(iK > 1 ? iK - 1 : 0), aK = 1; aK < iK; aK++) pK[aK - 1] = arguments[aK];
        const AK = KK.call(PK(this), wK, ...pK);
        return UK.set(AK, wK.sort ? wK.sort() : [wK]), cK(AK)
      }
    }

    function RK(KK) {
      return "function" === typeof KK ? tK(KK) : (KK instanceof IDBTransaction && function(KK) {
        if (WK.has(KK)) return;
        const wK = new Promise(((wK, iK) => {
          const pK = () => {
              KK.removeEventListener("complete", aK), KK.removeEventListener("error", AK), KK.removeEventListener("abort", AK)
            },
            aK = () => {
              wK(), pK()
            },
            AK = () => {
              iK(KK.error || new DOMException("AbortError", "AbortError")), pK()
            };
          KK.addEventListener("complete", aK), KK.addEventListener("error", AK), KK.addEventListener("abort", AK)
        }));
        WK.set(KK, wK)
      }(KK), wK = KK, (VK || (VK = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((KK => wK instanceof KK)) ? new Proxy(KK, jK) : KK);
      var wK
    }

    function cK(KK) {
      if (KK instanceof IDBRequest) return function(KK) {
        const wK = new Promise(((wK, iK) => {
          const pK = () => {
              KK.removeEventListener("success", aK), KK.removeEventListener("error", AK)
            },
            aK = () => {
              wK(cK(KK.result)), pK()
            },
            AK = () => {
              iK(KK.error), pK()
            };
          KK.addEventListener("success", aK), KK.addEventListener("error", AK)
        }));
        return wK.then((wK => {
          wK instanceof IDBCursor && QK.set(wK, KK)
        })).catch((() => {})), sK.set(wK, KK), wK
      }(KK);
      if (vK.has(KK)) return vK.get(KK);
      const wK = RK(KK);
      return wK !== KK && (vK.set(KK, wK), sK.set(wK, KK)), wK
    }
    const PK = KK => sK.get(KK);
    const uK = ["get", "getKey", "getAll", "getAllKeys", "count"],
      YK = ["put", "add", "delete", "clear"],
      qK = new Map;

    function gK(KK, wK) {
      if (!(KK instanceof IDBDatabase) || wK in KK || "string" !== typeof wK) return;
      if (qK.get(wK)) return qK.get(wK);
      const iK = wK.replace(/FromIndex$/, ""),
        pK = wK !== iK,
        aK = YK.includes(iK);
      if (!(iK in (pK ? IDBIndex : IDBObjectStore).prototype) || !aK && !uK.includes(iK)) return;
      const AK = async function(KK) {
        const wK = this.transaction(KK, aK ? "readwrite" : "readonly");
        let AK = wK.store;
        for (var XK = arguments.length, VK = new Array(XK > 1 ? XK - 1 : 0), rK = 1; rK < XK; rK++) VK[rK - 1] = arguments[rK];
        return pK && (AK = AK.index(VK.shift())), (await Promise.all([AK[iK](...VK), aK && wK.done]))[0]
      };
      return qK.set(wK, AK), AK
    }
    jK = (KK => ({
      ...KK,
      get: (wK, iK, pK) => gK(wK, iK) || KK.get(wK, iK, pK),
      has: (wK, iK) => !!gK(wK, iK) || KK.has(wK, iK)
    }))(jK);
    const IK = "@firebase/installations",
      LK = "0.6.4",
      HK = 1e4,
      hK = `w:${LK}`,
      NK = "FIS_v2",
      bK = 36e5,
      CK = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      DK = new AK.i("installations", "Installations", CK);

    function JK(KK) {
      return KK instanceof AK.j && KK.code.includes("request-failed")
    }

    function MK(KK) {
      let {
        projectId: wK
      } = KK;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${wK}/installations`
    }

    function OK(KK) {
      return {
        token: KK.token,
        requestStatus: 2,
        expiresIn: (wK = KK.expiresIn, Number(wK.replace("s", "000"))),
        creationTime: Date.now()
      };
      var wK
    }
    async function dK(KK, wK) {
      const iK = (await wK.json()).error;
      return DK.create("request-failed", {
        requestName: KK,
        serverCode: iK.code,
        serverMessage: iK.message,
        serverStatus: iK.status
      })
    }

    function fK(KK) {
      let {
        apiKey: wK
      } = KK;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": wK
      })
    }

    function eK(KK, wK) {
      let {
        refreshToken: iK
      } = wK;
      const pK = fK(KK);
      return pK.append("Authorization", function(KK) {
        return `${NK} ${KK}`
      }(iK)), pK
    }
    async function oK(KK) {
      const wK = await KK();
      return wK.status >= 500 && wK.status < 600 ? KK() : wK
    }

    function FK(KK) {
      return new Promise((wK => {
        setTimeout(wK, KK)
      }))
    }
    const ZK = /^[cdef][\w-]{21}$/;

    function xK() {
      try {
        const KK = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(KK), KK[0] = 112 + KK[0] % 16;
        const wK = function(KK) {
          const wK = (iK = KK, btoa(String.fromCharCode(...iK)).replace(/\+/g, "-").replace(/\//g, "_"));
          var iK;
          return wK.substr(0, 22)
        }(KK);
        return ZK.test(wK) ? wK : ""
      } catch (KK) {
        return ""
      }
    }

    function yK(KK) {
      return `${KK.appName}!${KK.appId}`
    }
    const zK = new Map;

    function SK(KK, wK) {
      const iK = yK(KK);
      mK(iK, wK),
        function(KK, wK) {
          const iK = GK();
          iK && iK.postMessage({
            key: KK,
            fid: wK
          });
          EK()
        }(iK, wK)
    }

    function mK(KK, wK) {
      const iK = zK.get(KK);
      if (iK)
        for (const pK of iK) pK(wK)
    }
    let TK = null;

    function GK() {
      return !TK && "BroadcastChannel" in self && (TK = new BroadcastChannel("[Firebase] FID Change"), TK.onmessage = KK => {
        mK(KK.data.key, KK.data.fid)
      }), TK
    }

    function EK() {
      0 === zK.size && TK && (TK.close(), TK = null)
    }
    const kK = "firebase-installations-store";
    let lK = null;

    function nK() {
      return lK || (lK = function(KK, wK) {
        let {
          blocked: iK,
          upgrade: pK,
          blocking: aK,
          terminated: AK
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const XK = indexedDB.open(KK, wK),
          VK = cK(XK);
        return pK && XK.addEventListener("upgradeneeded", (KK => {
          pK(cK(XK.result), KK.oldVersion, KK.newVersion, cK(XK.transaction))
        })), iK && XK.addEventListener("blocked", (() => iK())), VK.then((KK => {
          AK && KK.addEventListener("close", (() => AK())), aK && KK.addEventListener("versionchange", (() => aK()))
        })).catch((() => {})), VK
      }("firebase-installations-database", 1, {
        upgrade: (KK, wK) => {
          if (0 === wK) KK.createObjectStore(kK)
        }
      })), lK
    }
    async function BK(KK, wK) {
      const iK = yK(KK),
        pK = (await nK()).transaction(kK, "readwrite"),
        aK = pK.objectStore(kK),
        AK = await aK.get(iK);
      return await aK.put(wK, iK), await pK.done, AK && AK.fid === wK.fid || SK(KK, wK.fid), wK
    }
    async function Kw(KK) {
      const wK = yK(KK),
        iK = (await nK()).transaction(kK, "readwrite");
      await iK.objectStore(kK).delete(wK), await iK.done
    }
    async function ww(KK, wK) {
      const iK = yK(KK),
        pK = (await nK()).transaction(kK, "readwrite"),
        aK = pK.objectStore(kK),
        AK = await aK.get(iK),
        XK = wK(AK);
      return void 0 === XK ? await aK.delete(iK) : await aK.put(XK, iK), await pK.done, !XK || AK && AK.fid === XK.fid || SK(KK, XK.fid), XK
    }
    async function iw(KK) {
      let wK;
      const iK = await ww(KK.appConfig, (iK => {
        const pK = function(KK) {
            const wK = KK || {
              fid: xK(),
              registrationStatus: 0
            };
            return Aw(wK)
          }(iK),
          aK = function(KK, wK) {
            if (0 === wK.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: wK,
                  registrationPromise: Promise.reject(DK.create("app-offline"))
                }
              }
              const iK = {
                  fid: wK.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                pK = async function(KK, wK) {
                  try {
                    const iK = await async function(KK, wK) {
                      let {
                        appConfig: iK,
                        heartbeatServiceProvider: pK
                      } = KK, {
                        fid: aK
                      } = wK;
                      const AK = MK(iK),
                        XK = fK(iK),
                        VK = pK.getImmediate({
                          optional: !0
                        });
                      if (VK) {
                        const KK = await VK.getHeartbeatsHeader();
                        KK && XK.append("x-firebase-client", KK)
                      }
                      const rK = {
                          fid: aK,
                          authVersion: NK,
                          appId: iK.appId,
                          sdkVersion: hK
                        },
                        QK = {
                          method: "POST",
                          headers: XK,
                          body: JSON.stringify(rK)
                        },
                        WK = await oK((() => fetch(AK, QK)));
                      if (WK.ok) {
                        const KK = await WK.json();
                        return {
                          fid: KK.fid || aK,
                          registrationStatus: 2,
                          refreshToken: KK.refreshToken,
                          authToken: OK(KK.authToken)
                        }
                      }
                      throw await dK("Create Installation", WK)
                    }(KK, wK);
                    return BK(KK.appConfig, iK)
                  } catch (iK) {
                    throw JK(iK) && 409 === iK.customData.serverCode ? await Kw(KK.appConfig) : await BK(KK.appConfig, {
                      fid: wK.fid,
                      registrationStatus: 0
                    }), iK
                  }
                }(KK, iK);
              return {
                installationEntry: iK,
                registrationPromise: pK
              }
            }
            return 1 === wK.registrationStatus ? {
              installationEntry: wK,
              registrationPromise: pw(KK)
            } : {
              installationEntry: wK
            }
          }(KK, pK);
        return wK = aK.registrationPromise, aK.installationEntry
      }));
      return "" === iK.fid ? {
        installationEntry: await wK
      } : {
        installationEntry: iK,
        registrationPromise: wK
      }
    }
    async function pw(KK) {
      let wK = await aw(KK.appConfig);
      for (; 1 === wK.registrationStatus;) await FK(100), wK = await aw(KK.appConfig);
      if (0 === wK.registrationStatus) {
        const {
          installationEntry: wK,
          registrationPromise: iK
        } = await iw(KK);
        return iK || wK
      }
      return wK
    }

    function aw(KK) {
      return ww(KK, (KK => {
        if (!KK) throw DK.create("installation-not-found");
        return Aw(KK)
      }))
    }

    function Aw(KK) {
      return 1 === (wK = KK).registrationStatus && wK.registrationTime + HK < Date.now() ? {
        fid: KK.fid,
        registrationStatus: 0
      } : KK;
      var wK
    }
    async function Xw(KK, wK) {
      let {
        appConfig: iK,
        heartbeatServiceProvider: pK
      } = KK;
      const aK = function(KK, wK) {
          let {
            fid: iK
          } = wK;
          return `${MK(KK)}/${iK}/authTokens:generate`
        }(iK, wK),
        AK = eK(iK, wK),
        XK = pK.getImmediate({
          optional: !0
        });
      if (XK) {
        const KK = await XK.getHeartbeatsHeader();
        KK && AK.append("x-firebase-client", KK)
      }
      const VK = {
          installation: {
            sdkVersion: hK,
            appId: iK.appId
          }
        },
        rK = {
          method: "POST",
          headers: AK,
          body: JSON.stringify(VK)
        },
        QK = await oK((() => fetch(aK, rK)));
      if (QK.ok) {
        return OK(await QK.json())
      }
      throw await dK("Generate Auth Token", QK)
    }
    async function Vw(KK) {
      let wK, iK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const pK = await ww(KK.appConfig, (pK => {
        if (!Qw(pK)) throw DK.create("not-registered");
        const aK = pK.authToken;
        if (!iK && function(KK) {
            return 2 === KK.requestStatus && ! function(KK) {
              const wK = Date.now();
              return wK < KK.creationTime || KK.creationTime + KK.expiresIn < wK + bK
            }(KK)
          }(aK)) return pK;
        if (1 === aK.requestStatus) return wK = async function(KK, wK) {
          let iK = await rw(KK.appConfig);
          for (; 1 === iK.authToken.requestStatus;) await FK(100), iK = await rw(KK.appConfig);
          const pK = iK.authToken;
          return 0 === pK.requestStatus ? Vw(KK, wK) : pK
        }(KK, iK), pK;
        {
          if (!navigator.onLine) throw DK.create("app-offline");
          const iK = function(KK) {
            const wK = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, KK), {
              authToken: wK
            })
          }(pK);
          return wK = async function(KK, wK) {
            try {
              const iK = await Xw(KK, wK),
                pK = Object.assign(Object.assign({}, wK), {
                  authToken: iK
                });
              return await BK(KK.appConfig, pK), iK
            } catch (iK) {
              if (!JK(iK) || 401 !== iK.customData.serverCode && 404 !== iK.customData.serverCode) {
                const iK = Object.assign(Object.assign({}, wK), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await BK(KK.appConfig, iK)
              } else await Kw(KK.appConfig);
              throw iK
            }
          }(KK, iK), iK
        }
      }));
      return wK ? await wK : pK.authToken
    }

    function rw(KK) {
      return ww(KK, (KK => {
        if (!Qw(KK)) throw DK.create("not-registered");
        const wK = KK.authToken;
        return 1 === (iK = wK).requestStatus && iK.requestTime + HK < Date.now() ? Object.assign(Object.assign({}, KK), {
          authToken: {
            requestStatus: 0
          }
        }) : KK;
        var iK
      }))
    }

    function Qw(KK) {
      return void 0 !== KK && 2 === KK.registrationStatus
    }
    async function Ww(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const iK = KK;
      await async function(KK) {
        const {
          registrationPromise: wK
        } = await iw(KK);
        wK && await wK
      }(iK);
      return (await Vw(iK, wK)).token
    }

    function Uw(KK) {
      return DK.create("missing-app-config-values", {
        valueName: KK
      })
    }
    const vw = "installations",
      sw = KK => {
        const wK = KK.getProvider("app").getImmediate(),
          iK = function(KK) {
            if (!KK || !KK.options) throw Uw("App Configuration");
            if (!KK.name) throw Uw("App Name");
            const wK = ["projectId", "apiKey", "appId"];
            for (const iK of wK)
              if (!KK.options[iK]) throw Uw(iK);
            return {
              appName: KK.name,
              projectId: KK.options.projectId,
              apiKey: KK.options.apiKey,
              appId: KK.options.appId
            }
          }(wK);
        return {
          app: wK,
          appConfig: iK,
          heartbeatServiceProvider: (0, pK.o)(wK, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      jw = KK => {
        const wK = KK.getProvider("app").getImmediate(),
          iK = (0, pK.o)(wK, vw).getImmediate();
        return {
          getId: () => async function(KK) {
            const wK = KK,
              {
                installationEntry: iK,
                registrationPromise: pK
              } = await iw(wK);
            return pK ? pK.catch(console.error) : Vw(wK).catch(console.error), iK.fid
          }(iK),
          getToken: KK => Ww(iK, KK)
        }
      };
    (0, pK.r)(new XK.e(vw, sw, "PUBLIC")), (0, pK.r)(new XK.e("installations-internal", jw, "PRIVATE")), (0, pK.P)(IK, LK), (0, pK.P)(IK, LK, "esm2017");
    const tw = "analytics",
      Rw = "https://www.googletagmanager.com/gtag/js",
      Pw = new aK.d("@firebase/analytics"),
      uw = {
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
      Yw = new AK.i("analytics", "Analytics", uw);

    function qw(KK) {
      if (!KK.startsWith(Rw)) {
        const wK = Yw.create("invalid-gtag-resource", {
          gtagURL: KK
        });
        return Pw.warn(wK.message), ""
      }
      return KK
    }

    function gw(KK) {
      return Promise.all(KK.map((KK => KK.catch((KK => KK)))))
    }

    function Iw(KK, wK) {
      const iK = function(KK, wK) {
          let iK;
          return window.trustedTypes && (iK = window.trustedTypes.createPolicy(KK, wK)), iK
        }("firebase-js-sdk-policy", {
          createScriptURL: qw
        }),
        pK = document.createElement("script"),
        aK = `${Rw}?l=${KK}&id=${wK}`;
      pK.src = iK ? null === iK || void 0 === iK ? void 0 : iK.createScriptURL(aK) : aK, pK.async = !0, document.head.appendChild(pK)
    }

    function Lw(KK, wK, iK, pK) {
      return async function(aK) {
        try {
          for (var AK = arguments.length, XK = new Array(AK > 1 ? AK - 1 : 0), VK = 1; VK < AK; VK++) XK[VK - 1] = arguments[VK];
          if ("event" === aK) {
            const [pK, aK] = XK;
            await async function(KK, wK, iK, pK, aK) {
              try {
                let AK = [];
                if (aK && aK.send_to) {
                  let KK = aK.send_to;
                  Array.isArray(KK) || (KK = [KK]);
                  const pK = await gw(iK);
                  for (const iK of KK) {
                    const KK = pK.find((KK => KK.measurementId === iK)),
                      aK = KK && wK[KK.appId];
                    if (!aK) {
                      AK = [];
                      break
                    }
                    AK.push(aK)
                  }
                }
                0 === AK.length && (AK = Object.values(wK)), await Promise.all(AK), KK("event", pK, aK || {})
              } catch (AK) {
                Pw.error(AK)
              }
            }(KK, wK, iK, pK, aK)
          } else if ("config" === aK) {
            const [aK, AK] = XK;
            await async function(KK, wK, iK, pK, aK, AK) {
              const XK = pK[aK];
              try {
                if (XK) await wK[XK];
                else {
                  const KK = (await gw(iK)).find((KK => KK.measurementId === aK));
                  KK && await wK[KK.appId]
                }
              } catch (VK) {
                Pw.error(VK)
              }
              KK("config", aK, AK)
            }(KK, wK, iK, pK, aK, AK)
          } else if ("consent" === aK) {
            const [wK] = XK;
            KK("consent", "update", wK)
          } else if ("get" === aK) {
            const [wK, iK, pK] = XK;
            KK("get", wK, iK, pK)
          } else if ("set" === aK) {
            const [wK] = XK;
            KK("set", wK)
          } else KK(aK, ...XK)
        } catch (rK) {
          Pw.error(rK)
        }
      }
    }
    const Hw = new class {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = KK, this.intervalMillis = wK
      }
      getThrottleMetadata(KK) {
        return this.throttleMetadata[KK]
      }
      setThrottleMetadata(KK, wK) {
        this.throttleMetadata[KK] = wK
      }
      deleteThrottleMetadata(KK) {
        delete this.throttleMetadata[KK]
      }
    };

    function hw(KK) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": KK
      })
    }
    async function Nw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hw,
        iK = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: pK,
        apiKey: aK,
        measurementId: AK
      } = KK.options;
      if (!pK) throw Yw.create("no-app-id");
      if (!aK) {
        if (AK) return {
          measurementId: AK,
          appId: pK
        };
        throw Yw.create("no-api-key")
      }
      const XK = wK.getThrottleMetadata(pK) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        VK = new Cw;
      return setTimeout((async () => {
        VK.abort()
      }), void 0 !== iK ? iK : 6e4), bw({
        appId: pK,
        apiKey: aK,
        measurementId: AK
      }, XK, VK, wK)
    }
    async function bw(KK, wK, iK) {
      let {
        throttleEndTimeMillis: pK,
        backoffCount: aK
      } = wK, XK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hw;
      var VK;
      const {
        appId: rK,
        measurementId: QK
      } = KK;
      try {
        await
        function(KK, wK) {
          return new Promise(((iK, pK) => {
            const aK = Math.max(wK - Date.now(), 0),
              AK = setTimeout(iK, aK);
            KK.addEventListener((() => {
              clearTimeout(AK), pK(Yw.create("fetch-throttle", {
                throttleEndTimeMillis: wK
              }))
            }))
          }))
        }(iK, pK)
      } catch (WK) {
        if (QK) return Pw.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${QK} provided in the "measurementId" field in the local Firebase config. [${null===WK||void 0===WK?void 0:WK.message}]`), {
          appId: rK,
          measurementId: QK
        };
        throw WK
      }
      try {
        const wK = await async function(KK) {
          var wK;
          const {
            appId: iK,
            apiKey: pK
          } = KK, aK = {
            method: "GET",
            headers: hw(pK)
          }, AK = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", iK), XK = await fetch(AK, aK);
          if (200 !== XK.status && 304 !== XK.status) {
            let KK = "";
            try {
              const iK = await XK.json();
              (null === (wK = iK.error) || void 0 === wK ? void 0 : wK.message) && (KK = iK.error.message)
            } catch (VK) {}
            throw Yw.create("config-fetch-failed", {
              httpStatus: XK.status,
              responseMessage: KK
            })
          }
          return XK.json()
        }(KK);
        return XK.deleteThrottleMetadata(rK), wK
      } catch (WK) {
        const wK = WK;
        if (! function(KK) {
            if (!(KK instanceof AK.j) || !KK.customData) return !1;
            const wK = Number(KK.customData.httpStatus);
            return 429 === wK || 500 === wK || 503 === wK || 504 === wK
          }(wK)) {
          if (XK.deleteThrottleMetadata(rK), QK) return Pw.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${QK} provided in the "measurementId" field in the local Firebase config. [${null===wK||void 0===wK?void 0:wK.message}]`), {
            appId: rK,
            measurementId: QK
          };
          throw WK
        }
        const pK = 503 === Number(null === (VK = null === wK || void 0 === wK ? void 0 : wK.customData) || void 0 === VK ? void 0 : VK.httpStatus) ? (0, AK.v)(aK, XK.intervalMillis, 30) : (0, AK.v)(aK, XK.intervalMillis),
          UK = {
            throttleEndTimeMillis: Date.now() + pK,
            backoffCount: aK + 1
          };
        return XK.setThrottleMetadata(rK, UK), Pw.debug(`Calling attemptFetch again in ${pK} millis`), bw(KK, UK, iK, XK)
      }
    }
    class Cw {
      constructor() {
        this.listeners = []
      }
      addEventListener(KK) {
        this.listeners.push(KK)
      }
      abort() {
        this.listeners.forEach((KK => KK()))
      }
    }
    let Dw, Jw;

    function Mw(KK) {
      Jw = KK
    }

    function Ow(KK) {
      Dw = KK
    }
    async function dw(KK, wK, iK, pK, aK, XK, VK) {
      var rK;
      const QK = Nw(KK);
      QK.then((wK => {
        iK[wK.measurementId] = wK.appId, KK.options.measurementId && wK.measurementId !== KK.options.measurementId && Pw.warn(`The measurement ID in the local Firebase config (${KK.options.measurementId}) does not match the measurement ID fetched from the server (${wK.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((KK => Pw.error(KK))), wK.push(QK);
      const WK = async function() {
        if (!(0, AK.Z)()) return Pw.warn(Yw.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, AK.mb)()
        } catch (KK) {
          return Pw.warn(Yw.create("indexeddb-unavailable", {
            errorInfo: null === KK || void 0 === KK ? void 0 : KK.toString()
          }).message), !1
        }
        return !0
      }().then((KK => KK ? pK.getId() : void 0)), [UK, vK] = await Promise.all([QK, WK]);
      (function(KK) {
        const wK = window.document.getElementsByTagName("script");
        for (const iK of Object.values(wK))
          if (iK.src && iK.src.includes(Rw) && iK.src.includes(KK)) return iK;
        return null
      })(XK) || Iw(XK, UK.measurementId), Jw && (aK("consent", "default", Jw), Mw(void 0)), aK("js", new Date);
      const sK = null !== (rK = null === VK || void 0 === VK ? void 0 : VK.config) && void 0 !== rK ? rK : {};
      return sK.origin = "firebase", sK.update = !0, null != vK && (sK.firebase_id = vK), aK("config", UK.measurementId, sK), Dw && (aK("set", Dw), Ow(void 0)), UK.measurementId
    }
    class fw {
      constructor(KK) {
        this.app = KK
      }
      _delete() {
        return delete ew[this.app.options.appId], Promise.resolve()
      }
    }
    let ew = {},
      ow = [];
    const Fw = {};
    let Zw, xw, yw = "dataLayer",
      zw = "gtag",
      Sw = !1;

    function mw(KK) {
      if (Sw) throw Yw.create("already-initialized");
      KK.dataLayerName && (yw = KK.dataLayerName), KK.gtagName && (zw = KK.gtagName)
    }

    function Tw(KK, wK, iK) {
      ! function() {
        const KK = [];
        if ((0, AK.R)() && KK.push("This is a browser extension environment."), (0, AK.n)() || KK.push("Cookies are not available."), KK.length > 0) {
          const wK = KK.map(((KK, wK) => `(${wK+1}) ${KK}`)).join(" "),
            iK = Yw.create("invalid-analytics-context", {
              errorInfo: wK
            });
          Pw.warn(iK.message)
        }
      }();
      const pK = KK.options.appId;
      if (!pK) throw Yw.create("no-app-id");
      if (!KK.options.apiKey) {
        if (!KK.options.measurementId) throw Yw.create("no-api-key");
        Pw.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${KK.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != ew[pK]) throw Yw.create("already-exists", {
        id: pK
      });
      if (!Sw) {
        ! function(KK) {
          let wK = [];
          Array.isArray(window[KK]) ? wK = window[KK] : window[KK] = wK
        }(yw);
        const {
          wrappedGtag: KK,
          gtagCore: wK
        } = function(KK, wK, iK, pK, aK) {
          let AK = function() {
            for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
            window[pK].push(arguments)
          };
          return window[aK] && "function" === typeof window[aK] && (AK = window[aK]), window[aK] = Lw(AK, KK, wK, iK), {
            gtagCore: AK,
            wrappedGtag: window[aK]
          }
        }(ew, ow, Fw, yw, zw);
        xw = KK, Zw = wK, Sw = !0
      }
      ew[pK] = dw(KK, ow, Fw, wK, Zw, yw, iK);
      return new fw(KK)
    }

    function Gw() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pK.E)();
      KK = (0, AK.N)(KK);
      const wK = (0, pK.o)(KK, tw);
      return wK.isInitialized() ? wK.getImmediate() : Ew(KK)
    }

    function Ew(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iK = (0, pK.o)(KK, tw);
      if (iK.isInitialized()) {
        const KK = iK.getImmediate();
        if ((0, AK.B)(wK, iK.getOptions())) return KK;
        throw Yw.create("already-initialized")
      }
      return iK.initialize({
        options: wK
      })
    }
    async function kw() {
      if ((0, AK.R)()) return !1;
      if (!(0, AK.n)()) return !1;
      if (!(0, AK.Z)()) return !1;
      try {
        return await (0, AK.mb)()
      } catch (KK) {
        return !1
      }
    }

    function lw(KK, wK, iK) {
      KK = (0, AK.N)(KK), async function(KK, wK, iK, pK) {
        if (pK && pK.global) return KK("set", {
          screen_name: iK
        }), Promise.resolve();
        KK("config", await wK, {
          update: !0,
          screen_name: iK
        })
      }(xw, ew[KK.app.options.appId], wK, iK).catch((KK => Pw.error(KK)))
    }
    async function nw(KK) {
      return KK = (0, AK.N)(KK), async function(KK, wK) {
        const iK = await wK;
        return new Promise(((wK, pK) => {
          KK("get", iK, "client_id", (KK => {
            KK || pK(Yw.create("no-client-id")), wK(KK)
          }))
        }))
      }(xw, ew[KK.app.options.appId])
    }

    function Bw(KK, wK, iK) {
      KK = (0, AK.N)(KK), async function(KK, wK, iK, pK) {
        if (pK && pK.global) return KK("set", {
          user_id: iK
        }), Promise.resolve();
        KK("config", await wK, {
          update: !0,
          user_id: iK
        })
      }(xw, ew[KK.app.options.appId], wK, iK).catch((KK => Pw.error(KK)))
    }

    function Ki(KK, wK, iK) {
      KK = (0, AK.N)(KK), async function(KK, wK, iK, pK) {
        if (pK && pK.global) {
          const wK = {};
          for (const KK of Object.keys(iK)) wK[`user_properties.${KK}`] = iK[KK];
          return KK("set", wK), Promise.resolve()
        }
        KK("config", await wK, {
          update: !0,
          user_properties: iK
        })
      }(xw, ew[KK.app.options.appId], wK, iK).catch((KK => Pw.error(KK)))
    }

    function wi(KK, wK) {
      KK = (0, AK.N)(KK), async function(KK, wK) {
        const iK = await KK;
        window[`ga-disable-${iK}`] = !wK
      }(ew[KK.app.options.appId], wK).catch((KK => Pw.error(KK)))
    }

    function ii(KK) {
      xw ? xw("set", KK) : Ow(KK)
    }

    function ai(KK, wK, iK, pK) {
      KK = (0, AK.N)(KK), async function(KK, wK, iK, pK, aK) {
        if (aK && aK.global) KK("event", iK, pK);
        else {
          const aK = await wK;
          KK("event", iK, Object.assign(Object.assign({}, pK), {
            send_to: aK
          }))
        }
      }(xw, ew[KK.app.options.appId], wK, iK, pK).catch((KK => Pw.error(KK)))
    }

    function Ai(KK) {
      xw ? xw("consent", "update", KK) : Mw(KK)
    }
    const Xi = "@firebase/analytics",
      Vi = "0.10.0";
    (0, pK.r)(new XK.e(tw, ((KK, wK) => {
      let {
        options: iK
      } = wK;
      return Tw(KK.getProvider("app").getImmediate(), KK.getProvider("installations-internal").getImmediate(), iK)
    }), "PUBLIC")), (0, pK.r)(new XK.e("analytics-internal", (function(KK) {
      try {
        const wK = KK.getProvider(tw).getImmediate();
        return {
          logEvent: (KK, iK, pK) => ai(wK, KK, iK, pK)
        }
      } catch (wK) {
        throw Yw.create("interop-component-reg-failed", {
          reason: wK
        })
      }
    }), "PRIVATE")), (0, pK.P)(Xi, Vi), (0, pK.P)(Xi, Vi, "esm2017")
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);