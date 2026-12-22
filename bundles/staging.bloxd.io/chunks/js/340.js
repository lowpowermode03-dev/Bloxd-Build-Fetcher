/*! For license information please see txy4so.340.416b1814.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44025: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      getAnalytics: () => OL,
      getGoogleAnalyticsClientId: () => TL,
      initializeAnalytics: () => jL,
      isSupported: () => YL,
      logEvent: () => yy,
      setAnalyticsCollectionEnabled: () => Fy,
      setConsent: () => Ey,
      setCurrentScreen: () => xL,
      setDefaultEventParameters: () => Ly,
      setUserId: () => iL,
      setUserProperties: () => dL,
      settings: () => SL
    });
    var EF = yF(44005),
      VF = yF(44022),
      UF = yF(44017),
      ZF = yF(44008);
    let pF, uF;
    const HF = new WeakMap,
      NF = new WeakMap,
      rF = new WeakMap,
      AF = new WeakMap,
      CF = new WeakMap;
    let JF = {
      get(FF, LF, yF) {
        if (FF instanceof IDBTransaction) {
          if ("done" === LF) return NF.get(FF);
          if ("objectStoreNames" === LF) return FF.objectStoreNames || rF.get(FF);
          if ("store" === LF) return yF.objectStoreNames[1] ? void 0 : yF.objectStore(yF.objectStoreNames[0])
        }
        return bF(FF[LF])
      },
      set: (FF, LF, yF) => (FF[LF] = yF, !0),
      has: (FF, LF) => FF instanceof IDBTransaction && ("done" === LF || "store" === LF) || LF in FF
    };

    function GF(FF) {
      return FF !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (uF || (uF = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FF) ? function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return FF.apply(vF(this), yF), bF(HF.get(this))
      } : function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return bF(FF.apply(vF(this), yF))
      } : function(LF) {
        for (var yF = arguments.length, EF = new Array(yF > 1 ? yF - 1 : 0), VF = 1; VF < yF; VF++) EF[VF - 1] = arguments[VF];
        const UF = FF.call(vF(this), LF, ...EF);
        return rF.set(UF, LF.sort ? LF.sort() : [LF]), bF(UF)
      }
    }

    function eF(FF) {
      return "function" === typeof FF ? GF(FF) : (FF instanceof IDBTransaction && function(FF) {
        if (NF.has(FF)) return;
        const LF = new Promise(((LF, yF) => {
          const EF = () => {
              FF.removeEventListener("complete", VF), FF.removeEventListener("error", UF), FF.removeEventListener("abort", UF)
            },
            VF = () => {
              LF(), EF()
            },
            UF = () => {
              yF(FF.error || new DOMException("AbortError", "AbortError")), EF()
            };
          FF.addEventListener("complete", VF), FF.addEventListener("error", UF), FF.addEventListener("abort", UF)
        }));
        NF.set(FF, LF)
      }(FF), LF = FF, (pF || (pF = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((FF => LF instanceof FF)) ? new Proxy(FF, JF) : FF);
      var LF
    }

    function bF(FF) {
      if (FF instanceof IDBRequest) return function(FF) {
        const LF = new Promise(((LF, yF) => {
          const EF = () => {
              FF.removeEventListener("success", VF), FF.removeEventListener("error", UF)
            },
            VF = () => {
              LF(bF(FF.result)), EF()
            },
            UF = () => {
              yF(FF.error), EF()
            };
          FF.addEventListener("success", VF), FF.addEventListener("error", UF)
        }));
        return LF.then((LF => {
          LF instanceof IDBCursor && HF.set(LF, FF)
        })).catch((() => {})), CF.set(LF, FF), LF
      }(FF);
      if (AF.has(FF)) return AF.get(FF);
      const LF = eF(FF);
      return LF !== FF && (AF.set(FF, LF), CF.set(LF, FF)), LF
    }
    const vF = FF => CF.get(FF);
    const QF = ["get", "getKey", "getAll", "getAllKeys", "count"],
      MF = ["put", "add", "delete", "clear"],
      wF = new Map;

    function aF(FF, LF) {
      if (!(FF instanceof IDBDatabase) || LF in FF || "string" !== typeof LF) return;
      if (wF.get(LF)) return wF.get(LF);
      const yF = LF.replace(/FromIndex$/, ""),
        EF = LF !== yF,
        VF = MF.includes(yF);
      if (!(yF in (EF ? IDBIndex : IDBObjectStore).prototype) || !VF && !QF.includes(yF)) return;
      const UF = async function(FF) {
        const LF = this.transaction(FF, VF ? "readwrite" : "readonly");
        let UF = LF.store;
        for (var ZF = arguments.length, pF = new Array(ZF > 1 ? ZF - 1 : 0), uF = 1; uF < ZF; uF++) pF[uF - 1] = arguments[uF];
        return EF && (UF = UF.index(pF.shift())), (await Promise.all([UF[yF](...pF), VF && LF.done]))[0]
      };
      return wF.set(LF, UF), UF
    }
    JF = (FF => ({
      ...FF,
      get: (LF, yF, EF) => aF(LF, yF) || FF.get(LF, yF, EF),
      has: (LF, yF) => !!aF(LF, yF) || FF.has(LF, yF)
    }))(JF);
    const RF = "@firebase/installations",
      qF = "0.6.4",
      gF = 1e4,
      fF = `w:${qF}`,
      tF = "FIS_v2",
      XF = 36e5,
      kF = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      PF = new UF.g("installations", "Installations", kF);

    function nF(FF) {
      return FF instanceof UF.h && FF.code.includes("request-failed")
    }

    function IF(FF) {
      let {
        projectId: LF
      } = FF;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${LF}/installations`
    }

    function DF(FF) {
      return {
        token: FF.token,
        requestStatus: 2,
        expiresIn: (LF = FF.expiresIn, Number(LF.replace("s", "000"))),
        creationTime: Date.now()
      };
      var LF
    }
    async function WF(FF, LF) {
      const yF = (await LF.json()).error;
      return PF.create("request-failed", {
        requestName: FF,
        serverCode: yF.code,
        serverMessage: yF.message,
        serverStatus: yF.status
      })
    }

    function KF(FF) {
      let {
        apiKey: LF
      } = FF;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": LF
      })
    }

    function cF(FF, LF) {
      let {
        refreshToken: yF
      } = LF;
      const EF = KF(FF);
      return EF.append("Authorization", function(FF) {
        return `${tF} ${FF}`
      }(yF)), EF
    }
    async function mF(FF) {
      const LF = await FF();
      return LF.status >= 500 && LF.status < 600 ? FF() : LF
    }

    function hF(FF) {
      return new Promise((LF => {
        setTimeout(LF, FF)
      }))
    }
    const zF = /^[cdef][\w-]{21}$/;

    function BF() {
      try {
        const FF = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(FF), FF[0] = 112 + FF[0] % 16;
        const LF = function(FF) {
          const LF = (yF = FF, btoa(String.fromCharCode(...yF)).replace(/\+/g, "-").replace(/\//g, "_"));
          var yF;
          return LF.substr(0, 22)
        }(FF);
        return zF.test(LF) ? LF : ""
      } catch (FF) {
        return ""
      }
    }

    function oF(FF) {
      return `${FF.appName}!${FF.appId}`
    }
    const sF = new Map;

    function SF(FF, LF) {
      const yF = oF(FF);
      lF(yF, LF),
        function(FF, LF) {
          const yF = jF();
          yF && yF.postMessage({
            key: FF,
            fid: LF
          });
          YF()
        }(yF, LF)
    }

    function lF(FF, LF) {
      const yF = sF.get(FF);
      if (yF)
        for (const EF of yF) EF(LF)
    }
    let OF = null;

    function jF() {
      return !OF && "BroadcastChannel" in self && (OF = new BroadcastChannel("[Firebase] FID Change"), OF.onmessage = FF => {
        lF(FF.data.key, FF.data.fid)
      }), OF
    }

    function YF() {
      0 === sF.size && OF && (OF.close(), OF = null)
    }
    const xF = "firebase-installations-store";
    let TF = null;

    function iF() {
      return TF || (TF = function(FF, LF) {
        let {
          blocked: yF,
          upgrade: EF,
          blocking: VF,
          terminated: UF
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const ZF = indexedDB.open(FF, LF),
          pF = bF(ZF);
        return EF && ZF.addEventListener("upgradeneeded", (FF => {
          EF(bF(ZF.result), FF.oldVersion, FF.newVersion, bF(ZF.transaction))
        })), yF && ZF.addEventListener("blocked", (() => yF())), pF.then((FF => {
          UF && FF.addEventListener("close", (() => UF())), VF && FF.addEventListener("versionchange", (() => VF()))
        })).catch((() => {})), pF
      }("firebase-installations-database", 1, {
        upgrade: (FF, LF) => {
          if (0 === LF) FF.createObjectStore(xF)
        }
      })), TF
    }
    async function dF(FF, LF) {
      const yF = oF(FF),
        EF = (await iF()).transaction(xF, "readwrite"),
        VF = EF.objectStore(xF),
        UF = await VF.get(yF);
      return await VF.put(LF, yF), await EF.done, UF && UF.fid === LF.fid || SF(FF, LF.fid), LF
    }
    async function FL(FF) {
      const LF = oF(FF),
        yF = (await iF()).transaction(xF, "readwrite");
      await yF.objectStore(xF).delete(LF), await yF.done
    }
    async function LL(FF, LF) {
      const yF = oF(FF),
        EF = (await iF()).transaction(xF, "readwrite"),
        VF = EF.objectStore(xF),
        UF = await VF.get(yF),
        ZF = LF(UF);
      return void 0 === ZF ? await VF.delete(yF) : await VF.put(ZF, yF), await EF.done, !ZF || UF && UF.fid === ZF.fid || SF(FF, ZF.fid), ZF
    }
    async function yL(FF) {
      let LF;
      const yF = await LL(FF.appConfig, (yF => {
        const EF = function(FF) {
            const LF = FF || {
              fid: BF(),
              registrationStatus: 0
            };
            return UL(LF)
          }(yF),
          VF = function(FF, LF) {
            if (0 === LF.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: LF,
                  registrationPromise: Promise.reject(PF.create("app-offline"))
                }
              }
              const yF = {
                  fid: LF.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                EF = async function(FF, LF) {
                  try {
                    const yF = await async function(FF, LF) {
                      let {
                        appConfig: yF,
                        heartbeatServiceProvider: EF
                      } = FF, {
                        fid: VF
                      } = LF;
                      const UF = IF(yF),
                        ZF = KF(yF),
                        pF = EF.getImmediate({
                          optional: !0
                        });
                      if (pF) {
                        const FF = await pF.getHeartbeatsHeader();
                        FF && ZF.append("x-firebase-client", FF)
                      }
                      const uF = {
                          fid: VF,
                          authVersion: tF,
                          appId: yF.appId,
                          sdkVersion: fF
                        },
                        HF = {
                          method: "POST",
                          headers: ZF,
                          body: JSON.stringify(uF)
                        },
                        NF = await mF((() => fetch(UF, HF)));
                      if (NF.ok) {
                        const FF = await NF.json();
                        return {
                          fid: FF.fid || VF,
                          registrationStatus: 2,
                          refreshToken: FF.refreshToken,
                          authToken: DF(FF.authToken)
                        }
                      }
                      throw await WF("Create Installation", NF)
                    }(FF, LF);
                    return dF(FF.appConfig, yF)
                  } catch (yF) {
                    throw nF(yF) && 409 === yF.customData.serverCode ? await FL(FF.appConfig) : await dF(FF.appConfig, {
                      fid: LF.fid,
                      registrationStatus: 0
                    }), yF
                  }
                }(FF, yF);
              return {
                installationEntry: yF,
                registrationPromise: EF
              }
            }
            return 1 === LF.registrationStatus ? {
              installationEntry: LF,
              registrationPromise: EL(FF)
            } : {
              installationEntry: LF
            }
          }(FF, EF);
        return LF = VF.registrationPromise, VF.installationEntry
      }));
      return "" === yF.fid ? {
        installationEntry: await LF
      } : {
        installationEntry: yF,
        registrationPromise: LF
      }
    }
    async function EL(FF) {
      let LF = await VL(FF.appConfig);
      for (; 1 === LF.registrationStatus;) await hF(100), LF = await VL(FF.appConfig);
      if (0 === LF.registrationStatus) {
        const {
          installationEntry: LF,
          registrationPromise: yF
        } = await yL(FF);
        return yF || LF
      }
      return LF
    }

    function VL(FF) {
      return LL(FF, (FF => {
        if (!FF) throw PF.create("installation-not-found");
        return UL(FF)
      }))
    }

    function UL(FF) {
      return 1 === (LF = FF).registrationStatus && LF.registrationTime + gF < Date.now() ? {
        fid: FF.fid,
        registrationStatus: 0
      } : FF;
      var LF
    }
    async function ZL(FF, LF) {
      let {
        appConfig: yF,
        heartbeatServiceProvider: EF
      } = FF;
      const VF = function(FF, LF) {
          let {
            fid: yF
          } = LF;
          return `${IF(FF)}/${yF}/authTokens:generate`
        }(yF, LF),
        UF = cF(yF, LF),
        ZF = EF.getImmediate({
          optional: !0
        });
      if (ZF) {
        const FF = await ZF.getHeartbeatsHeader();
        FF && UF.append("x-firebase-client", FF)
      }
      const pF = {
          installation: {
            sdkVersion: fF,
            appId: yF.appId
          }
        },
        uF = {
          method: "POST",
          headers: UF,
          body: JSON.stringify(pF)
        },
        HF = await mF((() => fetch(VF, uF)));
      if (HF.ok) {
        return DF(await HF.json())
      }
      throw await WF("Generate Auth Token", HF)
    }
    async function pL(FF) {
      let LF, yF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const EF = await LL(FF.appConfig, (EF => {
        if (!HL(EF)) throw PF.create("not-registered");
        const VF = EF.authToken;
        if (!yF && function(FF) {
            return 2 === FF.requestStatus && ! function(FF) {
              const LF = Date.now();
              return LF < FF.creationTime || FF.creationTime + FF.expiresIn < LF + XF
            }(FF)
          }(VF)) return EF;
        if (1 === VF.requestStatus) return LF = async function(FF, LF) {
          let yF = await uL(FF.appConfig);
          for (; 1 === yF.authToken.requestStatus;) await hF(100), yF = await uL(FF.appConfig);
          const EF = yF.authToken;
          return 0 === EF.requestStatus ? pL(FF, LF) : EF
        }(FF, yF), EF;
        {
          if (!navigator.onLine) throw PF.create("app-offline");
          const yF = function(FF) {
            const LF = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, FF), {
              authToken: LF
            })
          }(EF);
          return LF = async function(FF, LF) {
            try {
              const yF = await ZL(FF, LF),
                EF = Object.assign(Object.assign({}, LF), {
                  authToken: yF
                });
              return await dF(FF.appConfig, EF), yF
            } catch (yF) {
              if (!nF(yF) || 401 !== yF.customData.serverCode && 404 !== yF.customData.serverCode) {
                const yF = Object.assign(Object.assign({}, LF), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await dF(FF.appConfig, yF)
              } else await FL(FF.appConfig);
              throw yF
            }
          }(FF, yF), yF
        }
      }));
      return LF ? await LF : EF.authToken
    }

    function uL(FF) {
      return LL(FF, (FF => {
        if (!HL(FF)) throw PF.create("not-registered");
        const LF = FF.authToken;
        return 1 === (yF = LF).requestStatus && yF.requestTime + gF < Date.now() ? Object.assign(Object.assign({}, FF), {
          authToken: {
            requestStatus: 0
          }
        }) : FF;
        var yF
      }))
    }

    function HL(FF) {
      return void 0 !== FF && 2 === FF.registrationStatus
    }
    async function NL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const yF = FF;
      await async function(FF) {
        const {
          registrationPromise: LF
        } = await yL(FF);
        LF && await LF
      }(yF);
      return (await pL(yF, LF)).token
    }

    function rL(FF) {
      return PF.create("missing-app-config-values", {
        valueName: FF
      })
    }
    const AL = "installations",
      CL = FF => {
        const LF = FF.getProvider("app").getImmediate(),
          yF = function(FF) {
            if (!FF || !FF.options) throw rL("App Configuration");
            if (!FF.name) throw rL("App Name");
            const LF = ["projectId", "apiKey", "appId"];
            for (const yF of LF)
              if (!FF.options[yF]) throw rL(yF);
            return {
              appName: FF.name,
              projectId: FF.options.projectId,
              apiKey: FF.options.apiKey,
              appId: FF.options.appId
            }
          }(LF);
        return {
          app: LF,
          appConfig: yF,
          heartbeatServiceProvider: (0, EF.w)(LF, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      JL = FF => {
        const LF = FF.getProvider("app").getImmediate(),
          yF = (0, EF.w)(LF, AL).getImmediate();
        return {
          getId: () => async function(FF) {
            const LF = FF,
              {
                installationEntry: yF,
                registrationPromise: EF
              } = await yL(LF);
            return EF ? EF.catch(console.error) : pL(LF).catch(console.error), yF.fid
          }(yF),
          getToken: FF => NL(yF, FF)
        }
      };
    (0, EF.z)(new ZF.f(AL, CL, "PUBLIC")), (0, EF.z)(new ZF.f("installations-internal", JL, "PRIVATE")), (0, EF.P)(RF, qF), (0, EF.P)(RF, qF, "esm2017");
    const GL = "analytics",
      eL = "https://www.googletagmanager.com/gtag/js",
      bL = new VF.h("@firebase/analytics"),
      vL = {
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
      QL = new UF.g("analytics", "Analytics", vL);

    function ML(FF) {
      if (!FF.startsWith(eL)) {
        const LF = QL.create("invalid-gtag-resource", {
          gtagURL: FF
        });
        return bL.warn(LF.message), ""
      }
      return FF
    }

    function wL(FF) {
      return Promise.all(FF.map((FF => FF.catch((FF => FF)))))
    }

    function aL(FF, LF) {
      const yF = function(FF, LF) {
          let yF;
          return window.trustedTypes && (yF = window.trustedTypes.createPolicy(FF, LF)), yF
        }("firebase-js-sdk-policy", {
          createScriptURL: ML
        }),
        EF = document.createElement("script"),
        VF = `${eL}?l=${FF}&id=${LF}`;
      EF.src = yF ? null === yF || void 0 === yF ? void 0 : yF.createScriptURL(VF) : VF, EF.async = !0, document.head.appendChild(EF)
    }

    function RL(FF, LF, yF, EF) {
      return async function(VF) {
        try {
          for (var UF = arguments.length, ZF = new Array(UF > 1 ? UF - 1 : 0), pF = 1; pF < UF; pF++) ZF[pF - 1] = arguments[pF];
          if ("event" === VF) {
            const [EF, VF] = ZF;
            await async function(FF, LF, yF, EF, VF) {
              try {
                let UF = [];
                if (VF && VF.send_to) {
                  let FF = VF.send_to;
                  Array.isArray(FF) || (FF = [FF]);
                  const EF = await wL(yF);
                  for (const yF of FF) {
                    const FF = EF.find((FF => FF.measurementId === yF)),
                      VF = FF && LF[FF.appId];
                    if (!VF) {
                      UF = [];
                      break
                    }
                    UF.push(VF)
                  }
                }
                0 === UF.length && (UF = Object.values(LF)), await Promise.all(UF), FF("event", EF, VF || {})
              } catch (UF) {
                bL.error(UF)
              }
            }(FF, LF, yF, EF, VF)
          } else if ("config" === VF) {
            const [VF, UF] = ZF;
            await async function(FF, LF, yF, EF, VF, UF) {
              const ZF = EF[VF];
              try {
                if (ZF) await LF[ZF];
                else {
                  const FF = (await wL(yF)).find((FF => FF.measurementId === VF));
                  FF && await LF[FF.appId]
                }
              } catch (pF) {
                bL.error(pF)
              }
              FF("config", VF, UF)
            }(FF, LF, yF, EF, VF, UF)
          } else if ("consent" === VF) {
            const [LF] = ZF;
            FF("consent", "update", LF)
          } else if ("get" === VF) {
            const [LF, yF, EF] = ZF;
            FF("get", LF, yF, EF)
          } else if ("set" === VF) {
            const [LF] = ZF;
            FF("set", LF)
          } else FF(VF, ...ZF)
        } catch (uF) {
          bL.error(uF)
        }
      }
    }
    const qL = new class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = FF, this.intervalMillis = LF
      }
      getThrottleMetadata(FF) {
        return this.throttleMetadata[FF]
      }
      setThrottleMetadata(FF, LF) {
        this.throttleMetadata[FF] = LF
      }
      deleteThrottleMetadata(FF) {
        delete this.throttleMetadata[FF]
      }
    };

    function gL(FF) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": FF
      })
    }
    async function fL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qL,
        yF = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: EF,
        apiKey: VF,
        measurementId: UF
      } = FF.options;
      if (!EF) throw QL.create("no-app-id");
      if (!VF) {
        if (UF) return {
          measurementId: UF,
          appId: EF
        };
        throw QL.create("no-api-key")
      }
      const ZF = LF.getThrottleMetadata(EF) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        pF = new XL;
      return setTimeout((async () => {
        pF.abort()
      }), void 0 !== yF ? yF : 6e4), tL({
        appId: EF,
        apiKey: VF,
        measurementId: UF
      }, ZF, pF, LF)
    }
    async function tL(FF, LF, yF) {
      let {
        throttleEndTimeMillis: EF,
        backoffCount: VF
      } = LF, ZF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qL;
      var pF;
      const {
        appId: uF,
        measurementId: HF
      } = FF;
      try {
        await
        function(FF, LF) {
          return new Promise(((yF, EF) => {
            const VF = Math.max(LF - Date.now(), 0),
              UF = setTimeout(yF, VF);
            FF.addEventListener((() => {
              clearTimeout(UF), EF(QL.create("fetch-throttle", {
                throttleEndTimeMillis: LF
              }))
            }))
          }))
        }(yF, EF)
      } catch (NF) {
        if (HF) return bL.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${HF} provided in the "measurementId" field in the local Firebase config. [${null===NF||void 0===NF?void 0:NF.message}]`), {
          appId: uF,
          measurementId: HF
        };
        throw NF
      }
      try {
        const LF = await async function(FF) {
          var LF;
          const {
            appId: yF,
            apiKey: EF
          } = FF, VF = {
            method: "GET",
            headers: gL(EF)
          }, UF = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", yF), ZF = await fetch(UF, VF);
          if (200 !== ZF.status && 304 !== ZF.status) {
            let FF = "";
            try {
              const yF = await ZF.json();
              (null === (LF = yF.error) || void 0 === LF ? void 0 : LF.message) && (FF = yF.error.message)
            } catch (pF) {}
            throw QL.create("config-fetch-failed", {
              httpStatus: ZF.status,
              responseMessage: FF
            })
          }
          return ZF.json()
        }(FF);
        return ZF.deleteThrottleMetadata(uF), LF
      } catch (NF) {
        const LF = NF;
        if (! function(FF) {
            if (!(FF instanceof UF.h) || !FF.customData) return !1;
            const LF = Number(FF.customData.httpStatus);
            return 429 === LF || 500 === LF || 503 === LF || 504 === LF
          }(LF)) {
          if (ZF.deleteThrottleMetadata(uF), HF) return bL.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${HF} provided in the "measurementId" field in the local Firebase config. [${null===LF||void 0===LF?void 0:LF.message}]`), {
            appId: uF,
            measurementId: HF
          };
          throw NF
        }
        const EF = 503 === Number(null === (pF = null === LF || void 0 === LF ? void 0 : LF.customData) || void 0 === pF ? void 0 : pF.httpStatus) ? (0, UF.r)(VF, ZF.intervalMillis, 30) : (0, UF.r)(VF, ZF.intervalMillis),
          rF = {
            throttleEndTimeMillis: Date.now() + EF,
            backoffCount: VF + 1
          };
        return ZF.setThrottleMetadata(uF, rF), bL.debug(`Calling attemptFetch again in ${EF} millis`), tL(FF, rF, yF, ZF)
      }
    }
    class XL {
      constructor() {
        this.listeners = []
      }
      addEventListener(FF) {
        this.listeners.push(FF)
      }
      abort() {
        this.listeners.forEach((FF => FF()))
      }
    }
    let kL, PL;

    function nL(FF) {
      PL = FF
    }

    function IL(FF) {
      kL = FF
    }
    async function DL(FF, LF, yF, EF, VF, ZF, pF) {
      var uF;
      const HF = fL(FF);
      HF.then((LF => {
        yF[LF.measurementId] = LF.appId, FF.options.measurementId && LF.measurementId !== FF.options.measurementId && bL.warn(`The measurement ID in the local Firebase config (${FF.options.measurementId}) does not match the measurement ID fetched from the server (${LF.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((FF => bL.error(FF))), LF.push(HF);
      const NF = async function() {
        if (!(0, UF.ab)()) return bL.warn(QL.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, UF.pb)()
        } catch (FF) {
          return bL.warn(QL.create("indexeddb-unavailable", {
            errorInfo: null === FF || void 0 === FF ? void 0 : FF.toString()
          }).message), !1
        }
        return !0
      }().then((FF => FF ? EF.getId() : void 0)), [rF, AF] = await Promise.all([HF, NF]);
      (function(FF) {
        const LF = window.document.getElementsByTagName("script");
        for (const yF of Object.values(LF))
          if (yF.src && yF.src.includes(eL) && yF.src.includes(FF)) return yF;
        return null
      })(ZF) || aL(ZF, rF.measurementId), PL && (VF("consent", "default", PL), nL(void 0)), VF("js", new Date);
      const CF = null !== (uF = null === pF || void 0 === pF ? void 0 : pF.config) && void 0 !== uF ? uF : {};
      return CF.origin = "firebase", CF.update = !0, null != AF && (CF.firebase_id = AF), VF("config", rF.measurementId, CF), kL && (VF("set", kL), IL(void 0)), rF.measurementId
    }
    class WL {
      constructor(FF) {
        this.app = FF
      }
      _delete() {
        return delete KL[this.app.options.appId], Promise.resolve()
      }
    }
    let KL = {},
      cL = [];
    const mL = {};
    let hL, zL, BL = "dataLayer",
      oL = "gtag",
      sL = !1;

    function SL(FF) {
      if (sL) throw QL.create("already-initialized");
      FF.dataLayerName && (BL = FF.dataLayerName), FF.gtagName && (oL = FF.gtagName)
    }

    function lL(FF, LF, yF) {
      ! function() {
        const FF = [];
        if ((0, UF.S)() && FF.push("This is a browser extension environment."), (0, UF.j)() || FF.push("Cookies are not available."), FF.length > 0) {
          const LF = FF.map(((FF, LF) => `(${LF+1}) ${FF}`)).join(" "),
            yF = QL.create("invalid-analytics-context", {
              errorInfo: LF
            });
          bL.warn(yF.message)
        }
      }();
      const EF = FF.options.appId;
      if (!EF) throw QL.create("no-app-id");
      if (!FF.options.apiKey) {
        if (!FF.options.measurementId) throw QL.create("no-api-key");
        bL.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${FF.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != KL[EF]) throw QL.create("already-exists", {
        id: EF
      });
      if (!sL) {
        ! function(FF) {
          let LF = [];
          Array.isArray(window[FF]) ? LF = window[FF] : window[FF] = LF
        }(BL);
        const {
          wrappedGtag: FF,
          gtagCore: LF
        } = function(FF, LF, yF, EF, VF) {
          let UF = function() {
            for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
            window[EF].push(arguments)
          };
          return window[VF] && "function" === typeof window[VF] && (UF = window[VF]), window[VF] = RL(UF, FF, LF, yF), {
            gtagCore: UF,
            wrappedGtag: window[VF]
          }
        }(KL, cL, mL, BL, oL);
        zL = FF, hL = LF, sL = !0
      }
      KL[EF] = DL(FF, cL, mL, LF, hL, BL, yF);
      return new WL(FF)
    }

    function OL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.J)();
      FF = (0, UF.L)(FF);
      const LF = (0, EF.w)(FF, GL);
      return LF.isInitialized() ? LF.getImmediate() : jL(FF)
    }

    function jL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const yF = (0, EF.w)(FF, GL);
      if (yF.isInitialized()) {
        const FF = yF.getImmediate();
        if ((0, UF.y)(LF, yF.getOptions())) return FF;
        throw QL.create("already-initialized")
      }
      return yF.initialize({
        options: LF
      })
    }
    async function YL() {
      if ((0, UF.S)()) return !1;
      if (!(0, UF.j)()) return !1;
      if (!(0, UF.ab)()) return !1;
      try {
        return await (0, UF.pb)()
      } catch (FF) {
        return !1
      }
    }

    function xL(FF, LF, yF) {
      FF = (0, UF.L)(FF), async function(FF, LF, yF, EF) {
        if (EF && EF.global) return FF("set", {
          screen_name: yF
        }), Promise.resolve();
        FF("config", await LF, {
          update: !0,
          screen_name: yF
        })
      }(zL, KL[FF.app.options.appId], LF, yF).catch((FF => bL.error(FF)))
    }
    async function TL(FF) {
      return FF = (0, UF.L)(FF), async function(FF, LF) {
        const yF = await LF;
        return new Promise(((LF, EF) => {
          FF("get", yF, "client_id", (FF => {
            FF || EF(QL.create("no-client-id")), LF(FF)
          }))
        }))
      }(zL, KL[FF.app.options.appId])
    }

    function iL(FF, LF, yF) {
      FF = (0, UF.L)(FF), async function(FF, LF, yF, EF) {
        if (EF && EF.global) return FF("set", {
          user_id: yF
        }), Promise.resolve();
        FF("config", await LF, {
          update: !0,
          user_id: yF
        })
      }(zL, KL[FF.app.options.appId], LF, yF).catch((FF => bL.error(FF)))
    }

    function dL(FF, LF, yF) {
      FF = (0, UF.L)(FF), async function(FF, LF, yF, EF) {
        if (EF && EF.global) {
          const LF = {};
          for (const FF of Object.keys(yF)) LF[`user_properties.${FF}`] = yF[FF];
          return FF("set", LF), Promise.resolve()
        }
        FF("config", await LF, {
          update: !0,
          user_properties: yF
        })
      }(zL, KL[FF.app.options.appId], LF, yF).catch((FF => bL.error(FF)))
    }

    function Fy(FF, LF) {
      FF = (0, UF.L)(FF), async function(FF, LF) {
        const yF = await FF;
        window[`ga-disable-${yF}`] = !LF
      }(KL[FF.app.options.appId], LF).catch((FF => bL.error(FF)))
    }

    function Ly(FF) {
      zL ? zL("set", FF) : IL(FF)
    }

    function yy(FF, LF, yF, EF) {
      FF = (0, UF.L)(FF), async function(FF, LF, yF, EF, VF) {
        if (VF && VF.global) FF("event", yF, EF);
        else {
          const VF = await LF;
          FF("event", yF, Object.assign(Object.assign({}, EF), {
            send_to: VF
          }))
        }
      }(zL, KL[FF.app.options.appId], LF, yF, EF).catch((FF => bL.error(FF)))
    }

    function Ey(FF) {
      zL ? zL("consent", "update", FF) : nL(FF)
    }
    const Vy = "@firebase/analytics",
      Uy = "0.10.0";
    (0, EF.z)(new ZF.f(GL, ((FF, LF) => {
      let {
        options: yF
      } = LF;
      return lL(FF.getProvider("app").getImmediate(), FF.getProvider("installations-internal").getImmediate(), yF)
    }), "PUBLIC")), (0, EF.z)(new ZF.f("analytics-internal", (function(FF) {
      try {
        const LF = FF.getProvider(GL).getImmediate();
        return {
          logEvent: (FF, yF, EF) => yy(LF, FF, yF, EF)
        }
      } catch (LF) {
        throw QL.create("interop-component-reg-failed", {
          reason: LF
        })
      }
    }), "PRIVATE")), (0, EF.P)(Vy, Uy), (0, EF.P)(Vy, Uy, "esm2017")
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);