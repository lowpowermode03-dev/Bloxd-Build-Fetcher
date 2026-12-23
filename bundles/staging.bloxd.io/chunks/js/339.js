/*! For license information please see teh2lt.339.cb394a16.chunk.js.LICENSE.txt */
export const id = 339;
export const ids = [339];
export const modules = {
  43918: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      getAnalytics: () => xG,
      getGoogleAnalyticsClientId: () => bG,
      initializeAnalytics: () => sG,
      isSupported: () => NG,
      logEvent: () => FF,
      setAnalyticsCollectionEnabled: () => VF,
      setConsent: () => kF,
      setCurrentScreen: () => zG,
      setDefaultEventParameters: () => GF,
      setUserId: () => hG,
      setUserProperties: () => QG,
      settings: () => HG
    });
    var kV = FV(43889),
      iV = FV(43909),
      lV = FV(43900),
      fV = FV(43897);
    let KV, yV;
    const IV = new WeakMap,
      dV = new WeakMap,
      XV = new WeakMap,
      MV = new WeakMap,
      LV = new WeakMap;
    let jV = {
      get(VV, GV, FV) {
        if (VV instanceof IDBTransaction) {
          if ("done" === GV) return dV.get(VV);
          if ("objectStoreNames" === GV) return VV.objectStoreNames || XV.get(VV);
          if ("store" === GV) return FV.objectStoreNames[1] ? void 0 : FV.objectStore(FV.objectStoreNames[0])
        }
        return gV(VV[GV])
      },
      set: (VV, GV, FV) => (VV[GV] = FV, !0),
      has: (VV, GV) => VV instanceof IDBTransaction && ("done" === GV || "store" === GV) || GV in VV
    };

    function RV(VV) {
      return VV !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (yV || (yV = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(VV) ? function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return VV.apply(YV(this), FV), gV(IV.get(this))
      } : function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return gV(VV.apply(YV(this), FV))
      } : function(GV) {
        for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
        const lV = VV.call(YV(this), GV, ...kV);
        return XV.set(lV, GV.sort ? GV.sort() : [GV]), gV(lV)
      }
    }

    function eV(VV) {
      return "function" === typeof VV ? RV(VV) : (VV instanceof IDBTransaction && function(VV) {
        if (dV.has(VV)) return;
        const GV = new Promise(((GV, FV) => {
          const kV = () => {
              VV.removeEventListener("complete", iV), VV.removeEventListener("error", lV), VV.removeEventListener("abort", lV)
            },
            iV = () => {
              GV(), kV()
            },
            lV = () => {
              FV(VV.error || new DOMException("AbortError", "AbortError")), kV()
            };
          VV.addEventListener("complete", iV), VV.addEventListener("error", lV), VV.addEventListener("abort", lV)
        }));
        dV.set(VV, GV)
      }(VV), GV = VV, (KV || (KV = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((VV => GV instanceof VV)) ? new Proxy(VV, jV) : VV);
      var GV
    }

    function gV(VV) {
      if (VV instanceof IDBRequest) return function(VV) {
        const GV = new Promise(((GV, FV) => {
          const kV = () => {
              VV.removeEventListener("success", iV), VV.removeEventListener("error", lV)
            },
            iV = () => {
              GV(gV(VV.result)), kV()
            },
            lV = () => {
              FV(VV.error), kV()
            };
          VV.addEventListener("success", iV), VV.addEventListener("error", lV)
        }));
        return GV.then((GV => {
          GV instanceof IDBCursor && IV.set(GV, VV)
        })).catch((() => {})), LV.set(GV, VV), GV
      }(VV);
      if (MV.has(VV)) return MV.get(VV);
      const GV = eV(VV);
      return GV !== VV && (MV.set(VV, GV), LV.set(GV, VV)), GV
    }
    const YV = VV => LV.get(VV);
    const wV = ["get", "getKey", "getAll", "getAllKeys", "count"],
      oV = ["put", "add", "delete", "clear"],
      OV = new Map;

    function tV(VV, GV) {
      if (!(VV instanceof IDBDatabase) || GV in VV || "string" !== typeof GV) return;
      if (OV.get(GV)) return OV.get(GV);
      const FV = GV.replace(/FromIndex$/, ""),
        kV = GV !== FV,
        iV = oV.includes(FV);
      if (!(FV in (kV ? IDBIndex : IDBObjectStore).prototype) || !iV && !wV.includes(FV)) return;
      const lV = async function(VV) {
        const GV = this.transaction(VV, iV ? "readwrite" : "readonly");
        let lV = GV.store;
        for (var fV = arguments.length, KV = new Array(fV > 1 ? fV - 1 : 0), yV = 1; yV < fV; yV++) KV[yV - 1] = arguments[yV];
        return kV && (lV = lV.index(KV.shift())), (await Promise.all([lV[FV](...KV), iV && GV.done]))[0]
      };
      return OV.set(GV, lV), lV
    }
    jV = (VV => ({
      ...VV,
      get: (GV, FV, kV) => tV(GV, FV) || VV.get(GV, FV, kV),
      has: (GV, FV) => !!tV(GV, FV) || VV.has(GV, FV)
    }))(jV);
    const qV = "@firebase/installations",
      AV = "0.6.4",
      TV = 1e4,
      cV = `w:${AV}`,
      pV = "FIS_v2",
      aV = 36e5,
      BV = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      mV = new lV.f("installations", "Installations", BV);

    function DV(VV) {
      return VV instanceof lV.h && VV.code.includes("request-failed")
    }

    function CV(VV) {
      let {
        projectId: GV
      } = VV;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${GV}/installations`
    }

    function UV(VV) {
      return {
        token: VV.token,
        requestStatus: 2,
        expiresIn: (GV = VV.expiresIn, Number(GV.replace("s", "000"))),
        creationTime: Date.now()
      };
      var GV
    }
    async function JV(VV, GV) {
      const FV = (await GV.json()).error;
      return mV.create("request-failed", {
        requestName: VV,
        serverCode: FV.code,
        serverMessage: FV.message,
        serverStatus: FV.status
      })
    }

    function EV(VV) {
      let {
        apiKey: GV
      } = VV;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": GV
      })
    }

    function uV(VV, GV) {
      let {
        refreshToken: FV
      } = GV;
      const kV = EV(VV);
      return kV.append("Authorization", function(VV) {
        return `${pV} ${VV}`
      }(FV)), kV
    }
    async function rV(VV) {
      const GV = await VV();
      return GV.status >= 500 && GV.status < 600 ? VV() : GV
    }

    function ZV(VV) {
      return new Promise((GV => {
        setTimeout(GV, VV)
      }))
    }
    const WV = /^[cdef][\w-]{21}$/;

    function vV() {
      try {
        const VV = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(VV), VV[0] = 112 + VV[0] % 16;
        const GV = function(VV) {
          const GV = (FV = VV, btoa(String.fromCharCode(...FV)).replace(/\+/g, "-").replace(/\//g, "_"));
          var FV;
          return GV.substr(0, 22)
        }(VV);
        return WV.test(GV) ? GV : ""
      } catch (VV) {
        return ""
      }
    }

    function SV(VV) {
      return `${VV.appName}!${VV.appId}`
    }
    const PV = new Map;

    function HV(VV, GV) {
      const FV = SV(VV);
      nV(FV, GV),
        function(VV, GV) {
          const FV = sV();
          FV && FV.postMessage({
            key: VV,
            fid: GV
          });
          NV()
        }(FV, GV)
    }

    function nV(VV, GV) {
      const FV = PV.get(VV);
      if (FV)
        for (const kV of FV) kV(GV)
    }
    let xV = null;

    function sV() {
      return !xV && "BroadcastChannel" in self && (xV = new BroadcastChannel("[Firebase] FID Change"), xV.onmessage = VV => {
        nV(VV.data.key, VV.data.fid)
      }), xV
    }

    function NV() {
      0 === PV.size && xV && (xV.close(), xV = null)
    }
    const zV = "firebase-installations-store";
    let bV = null;

    function hV() {
      return bV || (bV = function(VV, GV) {
        let {
          blocked: FV,
          upgrade: kV,
          blocking: iV,
          terminated: lV
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const fV = indexedDB.open(VV, GV),
          KV = gV(fV);
        return kV && fV.addEventListener("upgradeneeded", (VV => {
          kV(gV(fV.result), VV.oldVersion, VV.newVersion, gV(fV.transaction))
        })), FV && fV.addEventListener("blocked", (() => FV())), KV.then((VV => {
          lV && VV.addEventListener("close", (() => lV())), iV && VV.addEventListener("versionchange", (() => iV()))
        })).catch((() => {})), KV
      }("firebase-installations-database", 1, {
        upgrade: (VV, GV) => {
          if (0 === GV) VV.createObjectStore(zV)
        }
      })), bV
    }
    async function QV(VV, GV) {
      const FV = SV(VV),
        kV = (await hV()).transaction(zV, "readwrite"),
        iV = kV.objectStore(zV),
        lV = await iV.get(FV);
      return await iV.put(GV, FV), await kV.done, lV && lV.fid === GV.fid || HV(VV, GV.fid), GV
    }
    async function VG(VV) {
      const GV = SV(VV),
        FV = (await hV()).transaction(zV, "readwrite");
      await FV.objectStore(zV).delete(GV), await FV.done
    }
    async function GG(VV, GV) {
      const FV = SV(VV),
        kV = (await hV()).transaction(zV, "readwrite"),
        iV = kV.objectStore(zV),
        lV = await iV.get(FV),
        fV = GV(lV);
      return void 0 === fV ? await iV.delete(FV) : await iV.put(fV, FV), await kV.done, !fV || lV && lV.fid === fV.fid || HV(VV, fV.fid), fV
    }
    async function FG(VV) {
      let GV;
      const FV = await GG(VV.appConfig, (FV => {
        const kV = function(VV) {
            const GV = VV || {
              fid: vV(),
              registrationStatus: 0
            };
            return lG(GV)
          }(FV),
          iV = function(VV, GV) {
            if (0 === GV.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: GV,
                  registrationPromise: Promise.reject(mV.create("app-offline"))
                }
              }
              const FV = {
                  fid: GV.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                kV = async function(VV, GV) {
                  try {
                    const FV = await async function(VV, GV) {
                      let {
                        appConfig: FV,
                        heartbeatServiceProvider: kV
                      } = VV, {
                        fid: iV
                      } = GV;
                      const lV = CV(FV),
                        fV = EV(FV),
                        KV = kV.getImmediate({
                          optional: !0
                        });
                      if (KV) {
                        const VV = await KV.getHeartbeatsHeader();
                        VV && fV.append("x-firebase-client", VV)
                      }
                      const yV = {
                          fid: iV,
                          authVersion: pV,
                          appId: FV.appId,
                          sdkVersion: cV
                        },
                        IV = {
                          method: "POST",
                          headers: fV,
                          body: JSON.stringify(yV)
                        },
                        dV = await rV((() => fetch(lV, IV)));
                      if (dV.ok) {
                        const VV = await dV.json();
                        return {
                          fid: VV.fid || iV,
                          registrationStatus: 2,
                          refreshToken: VV.refreshToken,
                          authToken: UV(VV.authToken)
                        }
                      }
                      throw await JV("Create Installation", dV)
                    }(VV, GV);
                    return QV(VV.appConfig, FV)
                  } catch (FV) {
                    throw DV(FV) && 409 === FV.customData.serverCode ? await VG(VV.appConfig) : await QV(VV.appConfig, {
                      fid: GV.fid,
                      registrationStatus: 0
                    }), FV
                  }
                }(VV, FV);
              return {
                installationEntry: FV,
                registrationPromise: kV
              }
            }
            return 1 === GV.registrationStatus ? {
              installationEntry: GV,
              registrationPromise: kG(VV)
            } : {
              installationEntry: GV
            }
          }(VV, kV);
        return GV = iV.registrationPromise, iV.installationEntry
      }));
      return "" === FV.fid ? {
        installationEntry: await GV
      } : {
        installationEntry: FV,
        registrationPromise: GV
      }
    }
    async function kG(VV) {
      let GV = await iG(VV.appConfig);
      for (; 1 === GV.registrationStatus;) await ZV(100), GV = await iG(VV.appConfig);
      if (0 === GV.registrationStatus) {
        const {
          installationEntry: GV,
          registrationPromise: FV
        } = await FG(VV);
        return FV || GV
      }
      return GV
    }

    function iG(VV) {
      return GG(VV, (VV => {
        if (!VV) throw mV.create("installation-not-found");
        return lG(VV)
      }))
    }

    function lG(VV) {
      return 1 === (GV = VV).registrationStatus && GV.registrationTime + TV < Date.now() ? {
        fid: VV.fid,
        registrationStatus: 0
      } : VV;
      var GV
    }
    async function fG(VV, GV) {
      let {
        appConfig: FV,
        heartbeatServiceProvider: kV
      } = VV;
      const iV = function(VV, GV) {
          let {
            fid: FV
          } = GV;
          return `${CV(VV)}/${FV}/authTokens:generate`
        }(FV, GV),
        lV = uV(FV, GV),
        fV = kV.getImmediate({
          optional: !0
        });
      if (fV) {
        const VV = await fV.getHeartbeatsHeader();
        VV && lV.append("x-firebase-client", VV)
      }
      const KV = {
          installation: {
            sdkVersion: cV,
            appId: FV.appId
          }
        },
        yV = {
          method: "POST",
          headers: lV,
          body: JSON.stringify(KV)
        },
        IV = await rV((() => fetch(iV, yV)));
      if (IV.ok) {
        return UV(await IV.json())
      }
      throw await JV("Generate Auth Token", IV)
    }
    async function KG(VV) {
      let GV, FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const kV = await GG(VV.appConfig, (kV => {
        if (!IG(kV)) throw mV.create("not-registered");
        const iV = kV.authToken;
        if (!FV && function(VV) {
            return 2 === VV.requestStatus && ! function(VV) {
              const GV = Date.now();
              return GV < VV.creationTime || VV.creationTime + VV.expiresIn < GV + aV
            }(VV)
          }(iV)) return kV;
        if (1 === iV.requestStatus) return GV = async function(VV, GV) {
          let FV = await yG(VV.appConfig);
          for (; 1 === FV.authToken.requestStatus;) await ZV(100), FV = await yG(VV.appConfig);
          const kV = FV.authToken;
          return 0 === kV.requestStatus ? KG(VV, GV) : kV
        }(VV, FV), kV;
        {
          if (!navigator.onLine) throw mV.create("app-offline");
          const FV = function(VV) {
            const GV = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, VV), {
              authToken: GV
            })
          }(kV);
          return GV = async function(VV, GV) {
            try {
              const FV = await fG(VV, GV),
                kV = Object.assign(Object.assign({}, GV), {
                  authToken: FV
                });
              return await QV(VV.appConfig, kV), FV
            } catch (FV) {
              if (!DV(FV) || 401 !== FV.customData.serverCode && 404 !== FV.customData.serverCode) {
                const FV = Object.assign(Object.assign({}, GV), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await QV(VV.appConfig, FV)
              } else await VG(VV.appConfig);
              throw FV
            }
          }(VV, FV), FV
        }
      }));
      return GV ? await GV : kV.authToken
    }

    function yG(VV) {
      return GG(VV, (VV => {
        if (!IG(VV)) throw mV.create("not-registered");
        const GV = VV.authToken;
        return 1 === (FV = GV).requestStatus && FV.requestTime + TV < Date.now() ? Object.assign(Object.assign({}, VV), {
          authToken: {
            requestStatus: 0
          }
        }) : VV;
        var FV
      }))
    }

    function IG(VV) {
      return void 0 !== VV && 2 === VV.registrationStatus
    }
    async function dG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const FV = VV;
      await async function(VV) {
        const {
          registrationPromise: GV
        } = await FG(VV);
        GV && await GV
      }(FV);
      return (await KG(FV, GV)).token
    }

    function XG(VV) {
      return mV.create("missing-app-config-values", {
        valueName: VV
      })
    }
    const MG = "installations",
      LG = VV => {
        const GV = VV.getProvider("app").getImmediate(),
          FV = function(VV) {
            if (!VV || !VV.options) throw XG("App Configuration");
            if (!VV.name) throw XG("App Name");
            const GV = ["projectId", "apiKey", "appId"];
            for (const FV of GV)
              if (!VV.options[FV]) throw XG(FV);
            return {
              appName: VV.name,
              projectId: VV.options.projectId,
              apiKey: VV.options.apiKey,
              appId: VV.options.appId
            }
          }(GV);
        return {
          app: GV,
          appConfig: FV,
          heartbeatServiceProvider: (0, kV.x)(GV, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      jG = VV => {
        const GV = VV.getProvider("app").getImmediate(),
          FV = (0, kV.x)(GV, MG).getImmediate();
        return {
          getId: () => async function(VV) {
            const GV = VV,
              {
                installationEntry: FV,
                registrationPromise: kV
              } = await FG(GV);
            return kV ? kV.catch(console.error) : KG(GV).catch(console.error), FV.fid
          }(FV),
          getToken: VV => dG(FV, VV)
        }
      };
    (0, kV.B)(new fV.f(MG, LG, "PUBLIC")), (0, kV.B)(new fV.f("installations-internal", jG, "PRIVATE")), (0, kV.W)(qV, AV), (0, kV.W)(qV, AV, "esm2017");
    const RG = "analytics",
      eG = "https://www.googletagmanager.com/gtag/js",
      gG = new iV.g("@firebase/analytics"),
      YG = {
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
      wG = new lV.f("analytics", "Analytics", YG);

    function oG(VV) {
      if (!VV.startsWith(eG)) {
        const GV = wG.create("invalid-gtag-resource", {
          gtagURL: VV
        });
        return gG.warn(GV.message), ""
      }
      return VV
    }

    function OG(VV) {
      return Promise.all(VV.map((VV => VV.catch((VV => VV)))))
    }

    function tG(VV, GV) {
      const FV = function(VV, GV) {
          let FV;
          return window.trustedTypes && (FV = window.trustedTypes.createPolicy(VV, GV)), FV
        }("firebase-js-sdk-policy", {
          createScriptURL: oG
        }),
        kV = document.createElement("script"),
        iV = `${eG}?l=${VV}&id=${GV}`;
      kV.src = FV ? null === FV || void 0 === FV ? void 0 : FV.createScriptURL(iV) : iV, kV.async = !0, document.head.appendChild(kV)
    }

    function qG(VV, GV, FV, kV) {
      return async function(iV) {
        try {
          for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
          if ("event" === iV) {
            const [kV, iV] = fV;
            await async function(VV, GV, FV, kV, iV) {
              try {
                let lV = [];
                if (iV && iV.send_to) {
                  let VV = iV.send_to;
                  Array.isArray(VV) || (VV = [VV]);
                  const kV = await OG(FV);
                  for (const FV of VV) {
                    const VV = kV.find((VV => VV.measurementId === FV)),
                      iV = VV && GV[VV.appId];
                    if (!iV) {
                      lV = [];
                      break
                    }
                    lV.push(iV)
                  }
                }
                0 === lV.length && (lV = Object.values(GV)), await Promise.all(lV), VV("event", kV, iV || {})
              } catch (lV) {
                gG.error(lV)
              }
            }(VV, GV, FV, kV, iV)
          } else if ("config" === iV) {
            const [iV, lV] = fV;
            await async function(VV, GV, FV, kV, iV, lV) {
              const fV = kV[iV];
              try {
                if (fV) await GV[fV];
                else {
                  const VV = (await OG(FV)).find((VV => VV.measurementId === iV));
                  VV && await GV[VV.appId]
                }
              } catch (KV) {
                gG.error(KV)
              }
              VV("config", iV, lV)
            }(VV, GV, FV, kV, iV, lV)
          } else if ("consent" === iV) {
            const [GV] = fV;
            VV("consent", "update", GV)
          } else if ("get" === iV) {
            const [GV, FV, kV] = fV;
            VV("get", GV, FV, kV)
          } else if ("set" === iV) {
            const [GV] = fV;
            VV("set", GV)
          } else VV(iV, ...fV)
        } catch (yV) {
          gG.error(yV)
        }
      }
    }
    const AG = new class {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = VV, this.intervalMillis = GV
      }
      getThrottleMetadata(VV) {
        return this.throttleMetadata[VV]
      }
      setThrottleMetadata(VV, GV) {
        this.throttleMetadata[VV] = GV
      }
      deleteThrottleMetadata(VV) {
        delete this.throttleMetadata[VV]
      }
    };

    function TG(VV) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": VV
      })
    }
    async function cG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AG,
        FV = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: kV,
        apiKey: iV,
        measurementId: lV
      } = VV.options;
      if (!kV) throw wG.create("no-app-id");
      if (!iV) {
        if (lV) return {
          measurementId: lV,
          appId: kV
        };
        throw wG.create("no-api-key")
      }
      const fV = GV.getThrottleMetadata(kV) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        KV = new aG;
      return setTimeout((async () => {
        KV.abort()
      }), void 0 !== FV ? FV : 6e4), pG({
        appId: kV,
        apiKey: iV,
        measurementId: lV
      }, fV, KV, GV)
    }
    async function pG(VV, GV, FV) {
      let {
        throttleEndTimeMillis: kV,
        backoffCount: iV
      } = GV, fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AG;
      var KV;
      const {
        appId: yV,
        measurementId: IV
      } = VV;
      try {
        await
        function(VV, GV) {
          return new Promise(((FV, kV) => {
            const iV = Math.max(GV - Date.now(), 0),
              lV = setTimeout(FV, iV);
            VV.addEventListener((() => {
              clearTimeout(lV), kV(wG.create("fetch-throttle", {
                throttleEndTimeMillis: GV
              }))
            }))
          }))
        }(FV, kV)
      } catch (dV) {
        if (IV) return gG.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${IV} provided in the "measurementId" field in the local Firebase config. [${null===dV||void 0===dV?void 0:dV.message}]`), {
          appId: yV,
          measurementId: IV
        };
        throw dV
      }
      try {
        const GV = await async function(VV) {
          var GV;
          const {
            appId: FV,
            apiKey: kV
          } = VV, iV = {
            method: "GET",
            headers: TG(kV)
          }, lV = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FV), fV = await fetch(lV, iV);
          if (200 !== fV.status && 304 !== fV.status) {
            let VV = "";
            try {
              const FV = await fV.json();
              (null === (GV = FV.error) || void 0 === GV ? void 0 : GV.message) && (VV = FV.error.message)
            } catch (KV) {}
            throw wG.create("config-fetch-failed", {
              httpStatus: fV.status,
              responseMessage: VV
            })
          }
          return fV.json()
        }(VV);
        return fV.deleteThrottleMetadata(yV), GV
      } catch (dV) {
        const GV = dV;
        if (! function(VV) {
            if (!(VV instanceof lV.h) || !VV.customData) return !1;
            const GV = Number(VV.customData.httpStatus);
            return 429 === GV || 500 === GV || 503 === GV || 504 === GV
          }(GV)) {
          if (fV.deleteThrottleMetadata(yV), IV) return gG.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${IV} provided in the "measurementId" field in the local Firebase config. [${null===GV||void 0===GV?void 0:GV.message}]`), {
            appId: yV,
            measurementId: IV
          };
          throw dV
        }
        const kV = 503 === Number(null === (KV = null === GV || void 0 === GV ? void 0 : GV.customData) || void 0 === KV ? void 0 : KV.httpStatus) ? (0, lV.s)(iV, fV.intervalMillis, 30) : (0, lV.s)(iV, fV.intervalMillis),
          XV = {
            throttleEndTimeMillis: Date.now() + kV,
            backoffCount: iV + 1
          };
        return fV.setThrottleMetadata(yV, XV), gG.debug(`Calling attemptFetch again in ${kV} millis`), pG(VV, XV, FV, fV)
      }
    }
    class aG {
      constructor() {
        this.listeners = []
      }
      addEventListener(VV) {
        this.listeners.push(VV)
      }
      abort() {
        this.listeners.forEach((VV => VV()))
      }
    }
    let BG, mG;

    function DG(VV) {
      mG = VV
    }

    function CG(VV) {
      BG = VV
    }
    async function UG(VV, GV, FV, kV, iV, fV, KV) {
      var yV;
      const IV = cG(VV);
      IV.then((GV => {
        FV[GV.measurementId] = GV.appId, VV.options.measurementId && GV.measurementId !== VV.options.measurementId && gG.warn(`The measurement ID in the local Firebase config (${VV.options.measurementId}) does not match the measurement ID fetched from the server (${GV.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((VV => gG.error(VV))), GV.push(IV);
      const dV = async function() {
        if (!(0, lV.Y)()) return gG.warn(wG.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, lV.hb)()
        } catch (VV) {
          return gG.warn(wG.create("indexeddb-unavailable", {
            errorInfo: null === VV || void 0 === VV ? void 0 : VV.toString()
          }).message), !1
        }
        return !0
      }().then((VV => VV ? kV.getId() : void 0)), [XV, MV] = await Promise.all([IV, dV]);
      (function(VV) {
        const GV = window.document.getElementsByTagName("script");
        for (const FV of Object.values(GV))
          if (FV.src && FV.src.includes(eG) && FV.src.includes(VV)) return FV;
        return null
      })(fV) || tG(fV, XV.measurementId), mG && (iV("consent", "default", mG), DG(void 0)), iV("js", new Date);
      const LV = null !== (yV = null === KV || void 0 === KV ? void 0 : KV.config) && void 0 !== yV ? yV : {};
      return LV.origin = "firebase", LV.update = !0, null != MV && (LV.firebase_id = MV), iV("config", XV.measurementId, LV), BG && (iV("set", BG), CG(void 0)), XV.measurementId
    }
    class JG {
      constructor(VV) {
        this.app = VV
      }
      _delete() {
        return delete EG[this.app.options.appId], Promise.resolve()
      }
    }
    let EG = {},
      uG = [];
    const rG = {};
    let ZG, WG, vG = "dataLayer",
      SG = "gtag",
      PG = !1;

    function HG(VV) {
      if (PG) throw wG.create("already-initialized");
      VV.dataLayerName && (vG = VV.dataLayerName), VV.gtagName && (SG = VV.gtagName)
    }

    function nG(VV, GV, FV) {
      ! function() {
        const VV = [];
        if ((0, lV.P)() && VV.push("This is a browser extension environment."), (0, lV.j)() || VV.push("Cookies are not available."), VV.length > 0) {
          const GV = VV.map(((VV, GV) => `(${GV+1}) ${VV}`)).join(" "),
            FV = wG.create("invalid-analytics-context", {
              errorInfo: GV
            });
          gG.warn(FV.message)
        }
      }();
      const kV = VV.options.appId;
      if (!kV) throw wG.create("no-app-id");
      if (!VV.options.apiKey) {
        if (!VV.options.measurementId) throw wG.create("no-api-key");
        gG.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${VV.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != EG[kV]) throw wG.create("already-exists", {
        id: kV
      });
      if (!PG) {
        ! function(VV) {
          let GV = [];
          Array.isArray(window[VV]) ? GV = window[VV] : window[VV] = GV
        }(vG);
        const {
          wrappedGtag: VV,
          gtagCore: GV
        } = function(VV, GV, FV, kV, iV) {
          let lV = function() {
            for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
            window[kV].push(arguments)
          };
          return window[iV] && "function" === typeof window[iV] && (lV = window[iV]), window[iV] = qG(lV, VV, GV, FV), {
            gtagCore: lV,
            wrappedGtag: window[iV]
          }
        }(EG, uG, rG, vG, SG);
        WG = VV, ZG = GV, PG = !0
      }
      EG[kV] = UG(VV, uG, rG, GV, ZG, vG, FV);
      return new JG(VV)
    }

    function xG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kV.M)();
      VV = (0, lV.H)(VV);
      const GV = (0, kV.x)(VV, RG);
      return GV.isInitialized() ? GV.getImmediate() : sG(VV)
    }

    function sG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FV = (0, kV.x)(VV, RG);
      if (FV.isInitialized()) {
        const VV = FV.getImmediate();
        if ((0, lV.x)(GV, FV.getOptions())) return VV;
        throw wG.create("already-initialized")
      }
      return FV.initialize({
        options: GV
      })
    }
    async function NG() {
      if ((0, lV.P)()) return !1;
      if (!(0, lV.j)()) return !1;
      if (!(0, lV.Y)()) return !1;
      try {
        return await (0, lV.hb)()
      } catch (VV) {
        return !1
      }
    }

    function zG(VV, GV, FV) {
      VV = (0, lV.H)(VV), async function(VV, GV, FV, kV) {
        if (kV && kV.global) return VV("set", {
          screen_name: FV
        }), Promise.resolve();
        VV("config", await GV, {
          update: !0,
          screen_name: FV
        })
      }(WG, EG[VV.app.options.appId], GV, FV).catch((VV => gG.error(VV)))
    }
    async function bG(VV) {
      return VV = (0, lV.H)(VV), async function(VV, GV) {
        const FV = await GV;
        return new Promise(((GV, kV) => {
          VV("get", FV, "client_id", (VV => {
            VV || kV(wG.create("no-client-id")), GV(VV)
          }))
        }))
      }(WG, EG[VV.app.options.appId])
    }

    function hG(VV, GV, FV) {
      VV = (0, lV.H)(VV), async function(VV, GV, FV, kV) {
        if (kV && kV.global) return VV("set", {
          user_id: FV
        }), Promise.resolve();
        VV("config", await GV, {
          update: !0,
          user_id: FV
        })
      }(WG, EG[VV.app.options.appId], GV, FV).catch((VV => gG.error(VV)))
    }

    function QG(VV, GV, FV) {
      VV = (0, lV.H)(VV), async function(VV, GV, FV, kV) {
        if (kV && kV.global) {
          const GV = {};
          for (const VV of Object.keys(FV)) GV[`user_properties.${VV}`] = FV[VV];
          return VV("set", GV), Promise.resolve()
        }
        VV("config", await GV, {
          update: !0,
          user_properties: FV
        })
      }(WG, EG[VV.app.options.appId], GV, FV).catch((VV => gG.error(VV)))
    }

    function VF(VV, GV) {
      VV = (0, lV.H)(VV), async function(VV, GV) {
        const FV = await VV;
        window[`ga-disable-${FV}`] = !GV
      }(EG[VV.app.options.appId], GV).catch((VV => gG.error(VV)))
    }

    function GF(VV) {
      WG ? WG("set", VV) : CG(VV)
    }

    function FF(VV, GV, FV, kV) {
      VV = (0, lV.H)(VV), async function(VV, GV, FV, kV, iV) {
        if (iV && iV.global) VV("event", FV, kV);
        else {
          const iV = await GV;
          VV("event", FV, Object.assign(Object.assign({}, kV), {
            send_to: iV
          }))
        }
      }(WG, EG[VV.app.options.appId], GV, FV, kV).catch((VV => gG.error(VV)))
    }

    function kF(VV) {
      WG ? WG("consent", "update", VV) : DG(VV)
    }
    const iF = "@firebase/analytics",
      lF = "0.10.0";
    (0, kV.B)(new fV.f(RG, ((VV, GV) => {
      let {
        options: FV
      } = GV;
      return nG(VV.getProvider("app").getImmediate(), VV.getProvider("installations-internal").getImmediate(), FV)
    }), "PUBLIC")), (0, kV.B)(new fV.f("analytics-internal", (function(VV) {
      try {
        const GV = VV.getProvider(RG).getImmediate();
        return {
          logEvent: (VV, FV, kV) => FF(GV, VV, FV, kV)
        }
      } catch (GV) {
        throw wG.create("interop-component-reg-failed", {
          reason: GV
        })
      }
    }), "PRIVATE")), (0, kV.W)(iF, lF), (0, kV.W)(iF, lF, "esm2017")
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);