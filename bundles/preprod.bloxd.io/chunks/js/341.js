/*! For license information please see vulf6.341.2d389bde.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
  44434: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      getAnalytics: () => lf,
      getGoogleAnalyticsClientId: () => Bf,
      initializeAnalytics: () => xf,
      isSupported: () => wf,
      logEvent: () => sQ,
      setAnalyticsCollectionEnabled: () => QQ,
      setConsent: () => GQ,
      setCurrentScreen: () => jf,
      setDefaultEventParameters: () => aQ,
      setUserId: () => ZQ,
      setUserProperties: () => fQ,
      settings: () => Rf
    });
    var aZ = QZ(44409),
      sZ = QZ(44425),
      GZ = QZ(44420),
      pZ = QZ(44412);
    let yZ, rZ;
    const NZ = new WeakMap,
      gZ = new WeakMap,
      IZ = new WeakMap,
      CZ = new WeakMap,
      KZ = new WeakMap;
    let vZ = {
      get(ZZ, fZ, QZ) {
        if (ZZ instanceof IDBTransaction) {
          if ("done" === fZ) return gZ.get(ZZ);
          if ("objectStoreNames" === fZ) return ZZ.objectStoreNames || IZ.get(ZZ);
          if ("store" === fZ) return QZ.objectStoreNames[1] ? void 0 : QZ.objectStore(QZ.objectStoreNames[0])
        }
        return zZ(ZZ[fZ])
      },
      set: (ZZ, fZ, QZ) => (ZZ[fZ] = QZ, !0),
      has: (ZZ, fZ) => ZZ instanceof IDBTransaction && ("done" === fZ || "store" === fZ) || fZ in ZZ
    };

    function uZ(ZZ) {
      return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (rZ || (rZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return ZZ.apply(hZ(this), QZ), zZ(NZ.get(this))
      } : function() {
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        return zZ(ZZ.apply(hZ(this), QZ))
      } : function(fZ) {
        for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
        const GZ = ZZ.call(hZ(this), fZ, ...aZ);
        return IZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), zZ(GZ)
      }
    }

    function qZ(ZZ) {
      return "function" === typeof ZZ ? uZ(ZZ) : (ZZ instanceof IDBTransaction && function(ZZ) {
        if (gZ.has(ZZ)) return;
        const fZ = new Promise(((fZ, QZ) => {
          const aZ = () => {
              ZZ.removeEventListener("complete", sZ), ZZ.removeEventListener("error", GZ), ZZ.removeEventListener("abort", GZ)
            },
            sZ = () => {
              fZ(), aZ()
            },
            GZ = () => {
              QZ(ZZ.error || new DOMException("AbortError", "AbortError")), aZ()
            };
          ZZ.addEventListener("complete", sZ), ZZ.addEventListener("error", GZ), ZZ.addEventListener("abort", GZ)
        }));
        gZ.set(ZZ, fZ)
      }(ZZ), fZ = ZZ, (yZ || (yZ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ZZ => fZ instanceof ZZ)) ? new Proxy(ZZ, vZ) : ZZ);
      var fZ
    }

    function zZ(ZZ) {
      if (ZZ instanceof IDBRequest) return function(ZZ) {
        const fZ = new Promise(((fZ, QZ) => {
          const aZ = () => {
              ZZ.removeEventListener("success", sZ), ZZ.removeEventListener("error", GZ)
            },
            sZ = () => {
              fZ(zZ(ZZ.result)), aZ()
            },
            GZ = () => {
              QZ(ZZ.error), aZ()
            };
          ZZ.addEventListener("success", sZ), ZZ.addEventListener("error", GZ)
        }));
        return fZ.then((fZ => {
          fZ instanceof IDBCursor && NZ.set(fZ, ZZ)
        })).catch((() => {})), KZ.set(fZ, ZZ), fZ
      }(ZZ);
      if (CZ.has(ZZ)) return CZ.get(ZZ);
      const fZ = qZ(ZZ);
      return fZ !== ZZ && (CZ.set(ZZ, fZ), KZ.set(fZ, ZZ)), fZ
    }
    const hZ = ZZ => KZ.get(ZZ);
    const oZ = ["get", "getKey", "getAll", "getAllKeys", "count"],
      nZ = ["put", "add", "delete", "clear"],
      JZ = new Map;

    function cZ(ZZ, fZ) {
      if (!(ZZ instanceof IDBDatabase) || fZ in ZZ || "string" !== typeof fZ) return;
      if (JZ.get(fZ)) return JZ.get(fZ);
      const QZ = fZ.replace(/FromIndex$/, ""),
        aZ = fZ !== QZ,
        sZ = nZ.includes(QZ);
      if (!(QZ in (aZ ? IDBIndex : IDBObjectStore).prototype) || !sZ && !oZ.includes(QZ)) return;
      const GZ = async function(ZZ) {
        const fZ = this.transaction(ZZ, sZ ? "readwrite" : "readonly");
        let GZ = fZ.store;
        for (var pZ = arguments.length, yZ = new Array(pZ > 1 ? pZ - 1 : 0), rZ = 1; rZ < pZ; rZ++) yZ[rZ - 1] = arguments[rZ];
        return aZ && (GZ = GZ.index(yZ.shift())), (await Promise.all([GZ[QZ](...yZ), sZ && fZ.done]))[0]
      };
      return JZ.set(fZ, GZ), GZ
    }
    vZ = (ZZ => ({
      ...ZZ,
      get: (fZ, QZ, aZ) => cZ(fZ, QZ) || ZZ.get(fZ, QZ, aZ),
      has: (fZ, QZ) => !!cZ(fZ, QZ) || ZZ.has(fZ, QZ)
    }))(vZ);
    const bZ = "@firebase/installations",
      AZ = "0.6.4",
      WZ = 1e4,
      SZ = `w:${AZ}`,
      LZ = "FIS_v2",
      eZ = 36e5,
      MZ = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      XZ = new GZ.h("installations", "Installations", MZ);

    function dZ(ZZ) {
      return ZZ instanceof GZ.k && ZZ.code.includes("request-failed")
    }

    function EZ(ZZ) {
      let {
        projectId: fZ
      } = ZZ;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${fZ}/installations`
    }

    function tZ(ZZ) {
      return {
        token: ZZ.token,
        requestStatus: 2,
        expiresIn: (fZ = ZZ.expiresIn, Number(fZ.replace("s", "000"))),
        creationTime: Date.now()
      };
      var fZ
    }
    async function iZ(ZZ, fZ) {
      const QZ = (await fZ.json()).error;
      return XZ.create("request-failed", {
        requestName: ZZ,
        serverCode: QZ.code,
        serverMessage: QZ.message,
        serverStatus: QZ.status
      })
    }

    function HZ(ZZ) {
      let {
        apiKey: fZ
      } = ZZ;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": fZ
      })
    }

    function PZ(ZZ, fZ) {
      let {
        refreshToken: QZ
      } = fZ;
      const aZ = HZ(ZZ);
      return aZ.append("Authorization", function(ZZ) {
        return `${LZ} ${ZZ}`
      }(QZ)), aZ
    }
    async function UZ(ZZ) {
      const fZ = await ZZ();
      return fZ.status >= 500 && fZ.status < 600 ? ZZ() : fZ
    }

    function kZ(ZZ) {
      return new Promise((fZ => {
        setTimeout(fZ, ZZ)
      }))
    }
    const VZ = /^[cdef][\w-]{21}$/;

    function DZ() {
      try {
        const ZZ = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ZZ), ZZ[0] = 112 + ZZ[0] % 16;
        const fZ = function(ZZ) {
          const fZ = (QZ = ZZ, btoa(String.fromCharCode(...QZ)).replace(/\+/g, "-").replace(/\//g, "_"));
          var QZ;
          return fZ.substr(0, 22)
        }(ZZ);
        return VZ.test(fZ) ? fZ : ""
      } catch (ZZ) {
        return ""
      }
    }

    function YZ(ZZ) {
      return `${ZZ.appName}!${ZZ.appId}`
    }
    const OZ = new Map;

    function FZ(ZZ, fZ) {
      const QZ = YZ(ZZ);
      TZ(QZ, fZ),
        function(ZZ, fZ) {
          const QZ = mZ();
          QZ && QZ.postMessage({
            key: ZZ,
            fid: fZ
          });
          lZ()
        }(QZ, fZ)
    }

    function TZ(ZZ, fZ) {
      const QZ = OZ.get(ZZ);
      if (QZ)
        for (const aZ of QZ) aZ(fZ)
    }
    let RZ = null;

    function mZ() {
      return !RZ && "BroadcastChannel" in self && (RZ = new BroadcastChannel("[Firebase] FID Change"), RZ.onmessage = ZZ => {
        TZ(ZZ.data.key, ZZ.data.fid)
      }), RZ
    }

    function lZ() {
      0 === OZ.size && RZ && (RZ.close(), RZ = null)
    }
    const xZ = "firebase-installations-store";
    let wZ = null;

    function jZ() {
      return wZ || (wZ = function(ZZ, fZ) {
        let {
          blocked: QZ,
          upgrade: aZ,
          blocking: sZ,
          terminated: GZ
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pZ = indexedDB.open(ZZ, fZ),
          yZ = zZ(pZ);
        return aZ && pZ.addEventListener("upgradeneeded", (ZZ => {
          aZ(zZ(pZ.result), ZZ.oldVersion, ZZ.newVersion, zZ(pZ.transaction))
        })), QZ && pZ.addEventListener("blocked", (() => QZ())), yZ.then((ZZ => {
          GZ && ZZ.addEventListener("close", (() => GZ())), sZ && ZZ.addEventListener("versionchange", (() => sZ()))
        })).catch((() => {})), yZ
      }("firebase-installations-database", 1, {
        upgrade: (ZZ, fZ) => {
          if (0 === fZ) ZZ.createObjectStore(xZ)
        }
      })), wZ
    }
    async function BZ(ZZ, fZ) {
      const QZ = YZ(ZZ),
        aZ = (await jZ()).transaction(xZ, "readwrite"),
        sZ = aZ.objectStore(xZ),
        GZ = await sZ.get(QZ);
      return await sZ.put(fZ, QZ), await aZ.done, GZ && GZ.fid === fZ.fid || FZ(ZZ, fZ.fid), fZ
    }
    async function Zf(ZZ) {
      const fZ = YZ(ZZ),
        QZ = (await jZ()).transaction(xZ, "readwrite");
      await QZ.objectStore(xZ).delete(fZ), await QZ.done
    }
    async function ff(ZZ, fZ) {
      const QZ = YZ(ZZ),
        aZ = (await jZ()).transaction(xZ, "readwrite"),
        sZ = aZ.objectStore(xZ),
        GZ = await sZ.get(QZ),
        pZ = fZ(GZ);
      return void 0 === pZ ? await sZ.delete(QZ) : await sZ.put(pZ, QZ), await aZ.done, !pZ || GZ && GZ.fid === pZ.fid || FZ(ZZ, pZ.fid), pZ
    }
    async function Qf(ZZ) {
      let fZ;
      const QZ = await ff(ZZ.appConfig, (QZ => {
        const aZ = function(ZZ) {
            const fZ = ZZ || {
              fid: DZ(),
              registrationStatus: 0
            };
            return Gf(fZ)
          }(QZ),
          sZ = function(ZZ, fZ) {
            if (0 === fZ.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: fZ,
                  registrationPromise: Promise.reject(XZ.create("app-offline"))
                }
              }
              const QZ = {
                  fid: fZ.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                aZ = async function(ZZ, fZ) {
                  try {
                    const QZ = await async function(ZZ, fZ) {
                      let {
                        appConfig: QZ,
                        heartbeatServiceProvider: aZ
                      } = ZZ, {
                        fid: sZ
                      } = fZ;
                      const GZ = EZ(QZ),
                        pZ = HZ(QZ),
                        yZ = aZ.getImmediate({
                          optional: !0
                        });
                      if (yZ) {
                        const ZZ = await yZ.getHeartbeatsHeader();
                        ZZ && pZ.append("x-firebase-client", ZZ)
                      }
                      const rZ = {
                          fid: sZ,
                          authVersion: LZ,
                          appId: QZ.appId,
                          sdkVersion: SZ
                        },
                        NZ = {
                          method: "POST",
                          headers: pZ,
                          body: JSON.stringify(rZ)
                        },
                        gZ = await UZ((() => fetch(GZ, NZ)));
                      if (gZ.ok) {
                        const ZZ = await gZ.json();
                        return {
                          fid: ZZ.fid || sZ,
                          registrationStatus: 2,
                          refreshToken: ZZ.refreshToken,
                          authToken: tZ(ZZ.authToken)
                        }
                      }
                      throw await iZ("Create Installation", gZ)
                    }(ZZ, fZ);
                    return BZ(ZZ.appConfig, QZ)
                  } catch (QZ) {
                    throw dZ(QZ) && 409 === QZ.customData.serverCode ? await Zf(ZZ.appConfig) : await BZ(ZZ.appConfig, {
                      fid: fZ.fid,
                      registrationStatus: 0
                    }), QZ
                  }
                }(ZZ, QZ);
              return {
                installationEntry: QZ,
                registrationPromise: aZ
              }
            }
            return 1 === fZ.registrationStatus ? {
              installationEntry: fZ,
              registrationPromise: af(ZZ)
            } : {
              installationEntry: fZ
            }
          }(ZZ, aZ);
        return fZ = sZ.registrationPromise, sZ.installationEntry
      }));
      return "" === QZ.fid ? {
        installationEntry: await fZ
      } : {
        installationEntry: QZ,
        registrationPromise: fZ
      }
    }
    async function af(ZZ) {
      let fZ = await sf(ZZ.appConfig);
      for (; 1 === fZ.registrationStatus;) await kZ(100), fZ = await sf(ZZ.appConfig);
      if (0 === fZ.registrationStatus) {
        const {
          installationEntry: fZ,
          registrationPromise: QZ
        } = await Qf(ZZ);
        return QZ || fZ
      }
      return fZ
    }

    function sf(ZZ) {
      return ff(ZZ, (ZZ => {
        if (!ZZ) throw XZ.create("installation-not-found");
        return Gf(ZZ)
      }))
    }

    function Gf(ZZ) {
      return 1 === (fZ = ZZ).registrationStatus && fZ.registrationTime + WZ < Date.now() ? {
        fid: ZZ.fid,
        registrationStatus: 0
      } : ZZ;
      var fZ
    }
    async function pf(ZZ, fZ) {
      let {
        appConfig: QZ,
        heartbeatServiceProvider: aZ
      } = ZZ;
      const sZ = function(ZZ, fZ) {
          let {
            fid: QZ
          } = fZ;
          return `${EZ(ZZ)}/${QZ}/authTokens:generate`
        }(QZ, fZ),
        GZ = PZ(QZ, fZ),
        pZ = aZ.getImmediate({
          optional: !0
        });
      if (pZ) {
        const ZZ = await pZ.getHeartbeatsHeader();
        ZZ && GZ.append("x-firebase-client", ZZ)
      }
      const yZ = {
          installation: {
            sdkVersion: SZ,
            appId: QZ.appId
          }
        },
        rZ = {
          method: "POST",
          headers: GZ,
          body: JSON.stringify(yZ)
        },
        NZ = await UZ((() => fetch(sZ, rZ)));
      if (NZ.ok) {
        return tZ(await NZ.json())
      }
      throw await iZ("Generate Auth Token", NZ)
    }
    async function yf(ZZ) {
      let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aZ = await ff(ZZ.appConfig, (aZ => {
        if (!Nf(aZ)) throw XZ.create("not-registered");
        const sZ = aZ.authToken;
        if (!QZ && function(ZZ) {
            return 2 === ZZ.requestStatus && ! function(ZZ) {
              const fZ = Date.now();
              return fZ < ZZ.creationTime || ZZ.creationTime + ZZ.expiresIn < fZ + eZ
            }(ZZ)
          }(sZ)) return aZ;
        if (1 === sZ.requestStatus) return fZ = async function(ZZ, fZ) {
          let QZ = await rf(ZZ.appConfig);
          for (; 1 === QZ.authToken.requestStatus;) await kZ(100), QZ = await rf(ZZ.appConfig);
          const aZ = QZ.authToken;
          return 0 === aZ.requestStatus ? yf(ZZ, fZ) : aZ
        }(ZZ, QZ), aZ;
        {
          if (!navigator.onLine) throw XZ.create("app-offline");
          const QZ = function(ZZ) {
            const fZ = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ZZ), {
              authToken: fZ
            })
          }(aZ);
          return fZ = async function(ZZ, fZ) {
            try {
              const QZ = await pf(ZZ, fZ),
                aZ = Object.assign(Object.assign({}, fZ), {
                  authToken: QZ
                });
              return await BZ(ZZ.appConfig, aZ), QZ
            } catch (QZ) {
              if (!dZ(QZ) || 401 !== QZ.customData.serverCode && 404 !== QZ.customData.serverCode) {
                const QZ = Object.assign(Object.assign({}, fZ), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await BZ(ZZ.appConfig, QZ)
              } else await Zf(ZZ.appConfig);
              throw QZ
            }
          }(ZZ, QZ), QZ
        }
      }));
      return fZ ? await fZ : aZ.authToken
    }

    function rf(ZZ) {
      return ff(ZZ, (ZZ => {
        if (!Nf(ZZ)) throw XZ.create("not-registered");
        const fZ = ZZ.authToken;
        return 1 === (QZ = fZ).requestStatus && QZ.requestTime + WZ < Date.now() ? Object.assign(Object.assign({}, ZZ), {
          authToken: {
            requestStatus: 0
          }
        }) : ZZ;
        var QZ
      }))
    }

    function Nf(ZZ) {
      return void 0 !== ZZ && 2 === ZZ.registrationStatus
    }
    async function gf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const QZ = ZZ;
      await async function(ZZ) {
        const {
          registrationPromise: fZ
        } = await Qf(ZZ);
        fZ && await fZ
      }(QZ);
      return (await yf(QZ, fZ)).token
    }

    function If(ZZ) {
      return XZ.create("missing-app-config-values", {
        valueName: ZZ
      })
    }
    const Cf = "installations",
      Kf = ZZ => {
        const fZ = ZZ.getProvider("app").getImmediate(),
          QZ = function(ZZ) {
            if (!ZZ || !ZZ.options) throw If("App Configuration");
            if (!ZZ.name) throw If("App Name");
            const fZ = ["projectId", "apiKey", "appId"];
            for (const QZ of fZ)
              if (!ZZ.options[QZ]) throw If(QZ);
            return {
              appName: ZZ.name,
              projectId: ZZ.options.projectId,
              apiKey: ZZ.options.apiKey,
              appId: ZZ.options.appId
            }
          }(fZ);
        return {
          app: fZ,
          appConfig: QZ,
          heartbeatServiceProvider: (0, aZ.C)(fZ, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      vf = ZZ => {
        const fZ = ZZ.getProvider("app").getImmediate(),
          QZ = (0, aZ.C)(fZ, Cf).getImmediate();
        return {
          getId: () => async function(ZZ) {
            const fZ = ZZ,
              {
                installationEntry: QZ,
                registrationPromise: aZ
              } = await Qf(fZ);
            return aZ ? aZ.catch(console.error) : yf(fZ).catch(console.error), QZ.fid
          }(QZ),
          getToken: ZZ => gf(QZ, ZZ)
        }
      };
    (0, aZ.D)(new pZ.g(Cf, Kf, "PUBLIC")), (0, aZ.D)(new pZ.g("installations-internal", vf, "PRIVATE")), (0, aZ.S)(bZ, AZ), (0, aZ.S)(bZ, AZ, "esm2017");
    const uf = "analytics",
      qf = "https://www.googletagmanager.com/gtag/js",
      zf = new sZ.e("@firebase/analytics"),
      hf = {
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
      of = new GZ.h("analytics", "Analytics", hf);

    function nf(ZZ) {
      if (!ZZ.startsWith(qf)) {
        const fZ = of.create("invalid-gtag-resource", {
          gtagURL: ZZ
        });
        return zf.warn(fZ.message), ""
      }
      return ZZ
    }

    function Jf(ZZ) {
      return Promise.all(ZZ.map((ZZ => ZZ.catch((ZZ => ZZ)))))
    }

    function bf(ZZ, fZ) {
      const QZ = function(ZZ, fZ) {
          let QZ;
          return window.trustedTypes && (QZ = window.trustedTypes.createPolicy(ZZ, fZ)), QZ
        }("firebase-js-sdk-policy", {
          createScriptURL: nf
        }),
        aZ = document.createElement("script"),
        sZ = `${qf}?l=${ZZ}&id=${fZ}`;
      aZ.src = QZ ? null === QZ || void 0 === QZ ? void 0 : QZ.createScriptURL(sZ) : sZ, aZ.async = !0, document.head.appendChild(aZ)
    }

    function Af(ZZ, fZ, QZ, aZ) {
      return async function(sZ) {
        try {
          for (var GZ = arguments.length, pZ = new Array(GZ > 1 ? GZ - 1 : 0), yZ = 1; yZ < GZ; yZ++) pZ[yZ - 1] = arguments[yZ];
          if ("event" === sZ) {
            const [aZ, sZ] = pZ;
            await async function(ZZ, fZ, QZ, aZ, sZ) {
              try {
                let GZ = [];
                if (sZ && sZ.send_to) {
                  let ZZ = sZ.send_to;
                  Array.isArray(ZZ) || (ZZ = [ZZ]);
                  const aZ = await Jf(QZ);
                  for (const QZ of ZZ) {
                    const ZZ = aZ.find((ZZ => ZZ.measurementId === QZ)),
                      sZ = ZZ && fZ[ZZ.appId];
                    if (!sZ) {
                      GZ = [];
                      break
                    }
                    GZ.push(sZ)
                  }
                }
                0 === GZ.length && (GZ = Object.values(fZ)), await Promise.all(GZ), ZZ("event", aZ, sZ || {})
              } catch (GZ) {
                zf.error(GZ)
              }
            }(ZZ, fZ, QZ, aZ, sZ)
          } else if ("config" === sZ) {
            const [sZ, GZ] = pZ;
            await async function(ZZ, fZ, QZ, aZ, sZ, GZ) {
              const pZ = aZ[sZ];
              try {
                if (pZ) await fZ[pZ];
                else {
                  const ZZ = (await Jf(QZ)).find((ZZ => ZZ.measurementId === sZ));
                  ZZ && await fZ[ZZ.appId]
                }
              } catch (yZ) {
                zf.error(yZ)
              }
              ZZ("config", sZ, GZ)
            }(ZZ, fZ, QZ, aZ, sZ, GZ)
          } else if ("consent" === sZ) {
            const [fZ] = pZ;
            ZZ("consent", "update", fZ)
          } else if ("get" === sZ) {
            const [fZ, QZ, aZ] = pZ;
            ZZ("get", fZ, QZ, aZ)
          } else if ("set" === sZ) {
            const [fZ] = pZ;
            ZZ("set", fZ)
          } else ZZ(sZ, ...pZ)
        } catch (rZ) {
          zf.error(rZ)
        }
      }
    }
    const Wf = new class {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ZZ, this.intervalMillis = fZ
      }
      getThrottleMetadata(ZZ) {
        return this.throttleMetadata[ZZ]
      }
      setThrottleMetadata(ZZ, fZ) {
        this.throttleMetadata[ZZ] = fZ
      }
      deleteThrottleMetadata(ZZ) {
        delete this.throttleMetadata[ZZ]
      }
    };

    function Sf(ZZ) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ZZ
      })
    }
    async function Lf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wf,
        QZ = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: aZ,
        apiKey: sZ,
        measurementId: GZ
      } = ZZ.options;
      if (!aZ) throw of.create("no-app-id");
      if (!sZ) {
        if (GZ) return {
          measurementId: GZ,
          appId: aZ
        };
        throw of.create("no-api-key")
      }
      const pZ = fZ.getThrottleMetadata(aZ) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        yZ = new Mf;
      return setTimeout((async () => {
        yZ.abort()
      }), void 0 !== QZ ? QZ : 6e4), ef({
        appId: aZ,
        apiKey: sZ,
        measurementId: GZ
      }, pZ, yZ, fZ)
    }
    async function ef(ZZ, fZ, QZ) {
      let {
        throttleEndTimeMillis: aZ,
        backoffCount: sZ
      } = fZ, pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wf;
      var yZ;
      const {
        appId: rZ,
        measurementId: NZ
      } = ZZ;
      try {
        await
        function(ZZ, fZ) {
          return new Promise(((QZ, aZ) => {
            const sZ = Math.max(fZ - Date.now(), 0),
              GZ = setTimeout(QZ, sZ);
            ZZ.addEventListener((() => {
              clearTimeout(GZ), aZ(of.create("fetch-throttle", {
                throttleEndTimeMillis: fZ
              }))
            }))
          }))
        }(QZ, aZ)
      } catch (gZ) {
        if (NZ) return zf.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${NZ} provided in the "measurementId" field in the local Firebase config. [${null===gZ||void 0===gZ?void 0:gZ.message}]`), {
          appId: rZ,
          measurementId: NZ
        };
        throw gZ
      }
      try {
        const fZ = await async function(ZZ) {
          var fZ;
          const {
            appId: QZ,
            apiKey: aZ
          } = ZZ, sZ = {
            method: "GET",
            headers: Sf(aZ)
          }, GZ = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", QZ), pZ = await fetch(GZ, sZ);
          if (200 !== pZ.status && 304 !== pZ.status) {
            let ZZ = "";
            try {
              const QZ = await pZ.json();
              (null === (fZ = QZ.error) || void 0 === fZ ? void 0 : fZ.message) && (ZZ = QZ.error.message)
            } catch (yZ) {}
            throw of.create("config-fetch-failed", {
              httpStatus: pZ.status,
              responseMessage: ZZ
            })
          }
          return pZ.json()
        }(ZZ);
        return pZ.deleteThrottleMetadata(rZ), fZ
      } catch (gZ) {
        const fZ = gZ;
        if (! function(ZZ) {
            if (!(ZZ instanceof GZ.k) || !ZZ.customData) return !1;
            const fZ = Number(ZZ.customData.httpStatus);
            return 429 === fZ || 500 === fZ || 503 === fZ || 504 === fZ
          }(fZ)) {
          if (pZ.deleteThrottleMetadata(rZ), NZ) return zf.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${NZ} provided in the "measurementId" field in the local Firebase config. [${null===fZ||void 0===fZ?void 0:fZ.message}]`), {
            appId: rZ,
            measurementId: NZ
          };
          throw gZ
        }
        const aZ = 503 === Number(null === (yZ = null === fZ || void 0 === fZ ? void 0 : fZ.customData) || void 0 === yZ ? void 0 : yZ.httpStatus) ? (0, GZ.A)(sZ, pZ.intervalMillis, 30) : (0, GZ.A)(sZ, pZ.intervalMillis),
          IZ = {
            throttleEndTimeMillis: Date.now() + aZ,
            backoffCount: sZ + 1
          };
        return pZ.setThrottleMetadata(rZ, IZ), zf.debug(`Calling attemptFetch again in ${aZ} millis`), ef(ZZ, IZ, QZ, pZ)
      }
    }
    class Mf {
      constructor() {
        this.listeners = []
      }
      addEventListener(ZZ) {
        this.listeners.push(ZZ)
      }
      abort() {
        this.listeners.forEach((ZZ => ZZ()))
      }
    }
    let Xf, df;

    function Ef(ZZ) {
      df = ZZ
    }

    function tf(ZZ) {
      Xf = ZZ
    }
    async function Hf(ZZ, fZ, QZ, aZ, sZ, pZ, yZ) {
      var rZ;
      const NZ = Lf(ZZ);
      NZ.then((fZ => {
        QZ[fZ.measurementId] = fZ.appId, ZZ.options.measurementId && fZ.measurementId !== ZZ.options.measurementId && zf.warn(`The measurement ID in the local Firebase config (${ZZ.options.measurementId}) does not match the measurement ID fetched from the server (${fZ.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ZZ => zf.error(ZZ))), fZ.push(NZ);
      const gZ = async function() {
        if (!(0, GZ.fb)()) return zf.warn(of.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, GZ.rb)()
        } catch (ZZ) {
          return zf.warn(of.create("indexeddb-unavailable", {
            errorInfo: null === ZZ || void 0 === ZZ ? void 0 : ZZ.toString()
          }).message), !1
        }
        return !0
      }().then((ZZ => ZZ ? aZ.getId() : void 0)), [IZ, CZ] = await Promise.all([NZ, gZ]);
      (function(ZZ) {
        const fZ = window.document.getElementsByTagName("script");
        for (const QZ of Object.values(fZ))
          if (QZ.src && QZ.src.includes(qf) && QZ.src.includes(ZZ)) return QZ;
        return null
      })(pZ) || bf(pZ, IZ.measurementId), df && (sZ("consent", "default", df), Ef(void 0)), sZ("js", new Date);
      const KZ = null !== (rZ = null === yZ || void 0 === yZ ? void 0 : yZ.config) && void 0 !== rZ ? rZ : {};
      return KZ.origin = "firebase", KZ.update = !0, null != CZ && (KZ.firebase_id = CZ), sZ("config", IZ.measurementId, KZ), Xf && (sZ("set", Xf), tf(void 0)), IZ.measurementId
    }
    class Pf {
      constructor(ZZ) {
        this.app = ZZ
      }
      _delete() {
        return delete Uf[this.app.options.appId], Promise.resolve()
      }
    }
    let Uf = {},
      kf = [];
    const Vf = {};
    let Df, Yf, Of = "dataLayer",
      Ff = "gtag",
      Tf = !1;

    function Rf(ZZ) {
      if (Tf) throw of.create("already-initialized");
      ZZ.dataLayerName && (Of = ZZ.dataLayerName), ZZ.gtagName && (Ff = ZZ.gtagName)
    }

    function mf(ZZ, fZ, QZ) {
      ! function() {
        const ZZ = [];
        if ((0, GZ.Z)() && ZZ.push("This is a browser extension environment."), (0, GZ.o)() || ZZ.push("Cookies are not available."), ZZ.length > 0) {
          const fZ = ZZ.map(((ZZ, fZ) => `(${fZ+1}) ${ZZ}`)).join(" "),
            QZ = of.create("invalid-analytics-context", {
              errorInfo: fZ
            });
          zf.warn(QZ.message)
        }
      }();
      const aZ = ZZ.options.appId;
      if (!aZ) throw of.create("no-app-id");
      if (!ZZ.options.apiKey) {
        if (!ZZ.options.measurementId) throw of.create("no-api-key");
        zf.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ZZ.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Uf[aZ]) throw of.create("already-exists", {
        id: aZ
      });
      if (!Tf) {
        ! function(ZZ) {
          let fZ = [];
          Array.isArray(window[ZZ]) ? fZ = window[ZZ] : window[ZZ] = fZ
        }(Of);
        const {
          wrappedGtag: ZZ,
          gtagCore: fZ
        } = function(ZZ, fZ, QZ, aZ, sZ) {
          let GZ = function() {
            for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
            window[aZ].push(arguments)
          };
          return window[sZ] && "function" === typeof window[sZ] && (GZ = window[sZ]), window[sZ] = Af(GZ, ZZ, fZ, QZ), {
            gtagCore: GZ,
            wrappedGtag: window[sZ]
          }
        }(Uf, kf, Vf, Of, Ff);
        Yf = ZZ, Df = fZ, Tf = !0
      }
      Uf[aZ] = Hf(ZZ, kf, Vf, fZ, Df, Of, QZ);
      return new Pf(ZZ)
    }

    function lf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.M)();
      ZZ = (0, GZ.U)(ZZ);
      const fZ = (0, aZ.C)(ZZ, uf);
      return fZ.isInitialized() ? fZ.getImmediate() : xf(ZZ)
    }

    function xf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const QZ = (0, aZ.C)(ZZ, uf);
      if (QZ.isInitialized()) {
        const ZZ = QZ.getImmediate();
        if ((0, GZ.F)(fZ, QZ.getOptions())) return ZZ;
        throw of.create("already-initialized")
      }
      return QZ.initialize({
        options: fZ
      })
    }
    async function wf() {
      if ((0, GZ.Z)()) return !1;
      if (!(0, GZ.o)()) return !1;
      if (!(0, GZ.fb)()) return !1;
      try {
        return await (0, GZ.rb)()
      } catch (ZZ) {
        return !1
      }
    }

    function jf(ZZ, fZ, QZ) {
      ZZ = (0, GZ.U)(ZZ), async function(ZZ, fZ, QZ, aZ) {
        if (aZ && aZ.global) return ZZ("set", {
          screen_name: QZ
        }), Promise.resolve();
        ZZ("config", await fZ, {
          update: !0,
          screen_name: QZ
        })
      }(Yf, Uf[ZZ.app.options.appId], fZ, QZ).catch((ZZ => zf.error(ZZ)))
    }
    async function Bf(ZZ) {
      return ZZ = (0, GZ.U)(ZZ), async function(ZZ, fZ) {
        const QZ = await fZ;
        return new Promise(((fZ, aZ) => {
          ZZ("get", QZ, "client_id", (ZZ => {
            ZZ || aZ(of.create("no-client-id")), fZ(ZZ)
          }))
        }))
      }(Yf, Uf[ZZ.app.options.appId])
    }

    function ZQ(ZZ, fZ, QZ) {
      ZZ = (0, GZ.U)(ZZ), async function(ZZ, fZ, QZ, aZ) {
        if (aZ && aZ.global) return ZZ("set", {
          user_id: QZ
        }), Promise.resolve();
        ZZ("config", await fZ, {
          update: !0,
          user_id: QZ
        })
      }(Yf, Uf[ZZ.app.options.appId], fZ, QZ).catch((ZZ => zf.error(ZZ)))
    }

    function fQ(ZZ, fZ, QZ) {
      ZZ = (0, GZ.U)(ZZ), async function(ZZ, fZ, QZ, aZ) {
        if (aZ && aZ.global) {
          const fZ = {};
          for (const ZZ of Object.keys(QZ)) fZ[`user_properties.${ZZ}`] = QZ[ZZ];
          return ZZ("set", fZ), Promise.resolve()
        }
        ZZ("config", await fZ, {
          update: !0,
          user_properties: QZ
        })
      }(Yf, Uf[ZZ.app.options.appId], fZ, QZ).catch((ZZ => zf.error(ZZ)))
    }

    function QQ(ZZ, fZ) {
      ZZ = (0, GZ.U)(ZZ), async function(ZZ, fZ) {
        const QZ = await ZZ;
        window[`ga-disable-${QZ}`] = !fZ
      }(Uf[ZZ.app.options.appId], fZ).catch((ZZ => zf.error(ZZ)))
    }

    function aQ(ZZ) {
      Yf ? Yf("set", ZZ) : tf(ZZ)
    }

    function sQ(ZZ, fZ, QZ, aZ) {
      ZZ = (0, GZ.U)(ZZ), async function(ZZ, fZ, QZ, aZ, sZ) {
        if (sZ && sZ.global) ZZ("event", QZ, aZ);
        else {
          const sZ = await fZ;
          ZZ("event", QZ, Object.assign(Object.assign({}, aZ), {
            send_to: sZ
          }))
        }
      }(Yf, Uf[ZZ.app.options.appId], fZ, QZ, aZ).catch((ZZ => zf.error(ZZ)))
    }

    function GQ(ZZ) {
      Yf ? Yf("consent", "update", ZZ) : Ef(ZZ)
    }
    const pQ = "@firebase/analytics",
      yQ = "0.10.0";
    (0, aZ.D)(new pZ.g(uf, ((ZZ, fZ) => {
      let {
        options: QZ
      } = fZ;
      return mf(ZZ.getProvider("app").getImmediate(), ZZ.getProvider("installations-internal").getImmediate(), QZ)
    }), "PUBLIC")), (0, aZ.D)(new pZ.g("analytics-internal", (function(ZZ) {
      try {
        const fZ = ZZ.getProvider(uf).getImmediate();
        return {
          logEvent: (ZZ, QZ, aZ) => sQ(fZ, ZZ, QZ, aZ)
        }
      } catch (fZ) {
        throw of.create("interop-component-reg-failed", {
          reason: fZ
        })
      }
    }), "PRIVATE")), (0, aZ.S)(pQ, yQ), (0, aZ.S)(pQ, yQ, "esm2017")
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);