/*! For license information please see f61kqq.346.b7778c91.chunk.js.LICENSE.txt */
export const id = 346;
export const ids = [346];
export const modules = {
  44352: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      getAnalytics: () => qx,
      getGoogleAnalyticsClientId: () => Rx,
      initializeAnalytics: () => zx,
      isSupported: () => Lx,
      logEvent: () => aQ,
      setAnalyticsCollectionEnabled: () => xQ,
      setConsent: () => XQ,
      setCurrentScreen: () => Cx,
      setDefaultEventParameters: () => QQ,
      setUserId: () => Hx,
      setUserProperties: () => mQ,
      settings: () => Wx
    });
    var am = Qm(44329),
      Xm = Qm(44345),
      Om = Qm(44343),
      nm = Qm(44337);
    let gm, Ym;
    const cm = new WeakMap,
      Km = new WeakMap,
      ym = new WeakMap,
      em = new WeakMap,
      Fm = new WeakMap;
    let bm = {
      get(mm, xm, Qm) {
        if (mm instanceof IDBTransaction) {
          if ("done" === xm) return Km.get(mm);
          if ("objectStoreNames" === xm) return mm.objectStoreNames || ym.get(mm);
          if ("store" === xm) return Qm.objectStoreNames[1] ? void 0 : Qm.objectStore(Qm.objectStoreNames[0])
        }
        return um(mm[xm])
      },
      set: (mm, xm, Qm) => (mm[xm] = Qm, !0),
      has: (mm, xm) => mm instanceof IDBTransaction && ("done" === xm || "store" === xm) || xm in mm
    };

    function Vm(mm) {
      return mm !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Ym || (Ym = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(mm) ? function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return mm.apply(Pm(this), Qm), um(cm.get(this))
      } : function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return um(mm.apply(Pm(this), Qm))
      } : function(xm) {
        for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
        const Om = mm.call(Pm(this), xm, ...am);
        return ym.set(Om, xm.sort ? xm.sort() : [xm]), um(Om)
      }
    }

    function Dm(mm) {
      return "function" === typeof mm ? Vm(mm) : (mm instanceof IDBTransaction && function(mm) {
        if (Km.has(mm)) return;
        const xm = new Promise(((xm, Qm) => {
          const am = () => {
              mm.removeEventListener("complete", Xm), mm.removeEventListener("error", Om), mm.removeEventListener("abort", Om)
            },
            Xm = () => {
              xm(), am()
            },
            Om = () => {
              Qm(mm.error || new DOMException("AbortError", "AbortError")), am()
            };
          mm.addEventListener("complete", Xm), mm.addEventListener("error", Om), mm.addEventListener("abort", Om)
        }));
        Km.set(mm, xm)
      }(mm), xm = mm, (gm || (gm = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((mm => xm instanceof mm)) ? new Proxy(mm, bm) : mm);
      var xm
    }

    function um(mm) {
      if (mm instanceof IDBRequest) return function(mm) {
        const xm = new Promise(((xm, Qm) => {
          const am = () => {
              mm.removeEventListener("success", Xm), mm.removeEventListener("error", Om)
            },
            Xm = () => {
              xm(um(mm.result)), am()
            },
            Om = () => {
              Qm(mm.error), am()
            };
          mm.addEventListener("success", Xm), mm.addEventListener("error", Om)
        }));
        return xm.then((xm => {
          xm instanceof IDBCursor && cm.set(xm, mm)
        })).catch((() => {})), Fm.set(xm, mm), xm
      }(mm);
      if (em.has(mm)) return em.get(mm);
      const xm = Dm(mm);
      return xm !== mm && (em.set(mm, xm), Fm.set(xm, mm)), xm
    }
    const Pm = mm => Fm.get(mm);
    const tm = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Jm = ["put", "add", "delete", "clear"],
      Am = new Map;

    function Zm(mm, xm) {
      if (!(mm instanceof IDBDatabase) || xm in mm || "string" !== typeof xm) return;
      if (Am.get(xm)) return Am.get(xm);
      const Qm = xm.replace(/FromIndex$/, ""),
        am = xm !== Qm,
        Xm = Jm.includes(Qm);
      if (!(Qm in (am ? IDBIndex : IDBObjectStore).prototype) || !Xm && !tm.includes(Qm)) return;
      const Om = async function(mm) {
        const xm = this.transaction(mm, Xm ? "readwrite" : "readonly");
        let Om = xm.store;
        for (var nm = arguments.length, gm = new Array(nm > 1 ? nm - 1 : 0), Ym = 1; Ym < nm; Ym++) gm[Ym - 1] = arguments[Ym];
        return am && (Om = Om.index(gm.shift())), (await Promise.all([Om[Qm](...gm), Xm && xm.done]))[0]
      };
      return Am.set(xm, Om), Om
    }
    bm = (mm => ({
      ...mm,
      get: (xm, Qm, am) => Zm(xm, Qm) || mm.get(xm, Qm, am),
      has: (xm, Qm) => !!Zm(xm, Qm) || mm.has(xm, Qm)
    }))(bm);
    const km = "@firebase/installations",
      om = "0.6.4",
      Sm = 1e4,
      Tm = `w:${om}`,
      rm = "FIS_v2",
      dm = 36e5,
      sm = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Gm = new Om.d("installations", "Installations", sm);

    function fm(mm) {
      return mm instanceof Om.f && mm.code.includes("request-failed")
    }

    function hm(mm) {
      let {
        projectId: xm
      } = mm;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${xm}/installations`
    }

    function Um(mm) {
      return {
        token: mm.token,
        requestStatus: 2,
        expiresIn: (xm = mm.expiresIn, Number(xm.replace("s", "000"))),
        creationTime: Date.now()
      };
      var xm
    }
    async function Nm(mm, xm) {
      const Qm = (await xm.json()).error;
      return Gm.create("request-failed", {
        requestName: mm,
        serverCode: Qm.code,
        serverMessage: Qm.message,
        serverStatus: Qm.status
      })
    }

    function wm(mm) {
      let {
        apiKey: xm
      } = mm;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": xm
      })
    }

    function Im(mm, xm) {
      let {
        refreshToken: Qm
      } = xm;
      const am = wm(mm);
      return am.append("Authorization", function(mm) {
        return `${rm} ${mm}`
      }(Qm)), am
    }
    async function Em(mm) {
      const xm = await mm();
      return xm.status >= 500 && xm.status < 600 ? mm() : xm
    }

    function Bm(mm) {
      return new Promise((xm => {
        setTimeout(xm, mm)
      }))
    }
    const pm = /^[cdef][\w-]{21}$/;

    function lm() {
      try {
        const mm = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(mm), mm[0] = 112 + mm[0] % 16;
        const xm = function(mm) {
          const xm = (Qm = mm, btoa(String.fromCharCode(...Qm)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Qm;
          return xm.substr(0, 22)
        }(mm);
        return pm.test(xm) ? xm : ""
      } catch (mm) {
        return ""
      }
    }

    function Mm(mm) {
      return `${mm.appName}!${mm.appId}`
    }
    const im = new Map;

    function Wm(mm, xm) {
      const Qm = Mm(mm);
      jm(Qm, xm),
        function(mm, xm) {
          const Qm = zm();
          Qm && Qm.postMessage({
            key: mm,
            fid: xm
          });
          Lm()
        }(Qm, xm)
    }

    function jm(mm, xm) {
      const Qm = im.get(mm);
      if (Qm)
        for (const am of Qm) am(xm)
    }
    let qm = null;

    function zm() {
      return !qm && "BroadcastChannel" in self && (qm = new BroadcastChannel("[Firebase] FID Change"), qm.onmessage = mm => {
        jm(mm.data.key, mm.data.fid)
      }), qm
    }

    function Lm() {
      0 === im.size && qm && (qm.close(), qm = null)
    }
    const Cm = "firebase-installations-store";
    let Rm = null;

    function Hm() {
      return Rm || (Rm = function(mm, xm) {
        let {
          blocked: Qm,
          upgrade: am,
          blocking: Xm,
          terminated: Om
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const nm = indexedDB.open(mm, xm),
          gm = um(nm);
        return am && nm.addEventListener("upgradeneeded", (mm => {
          am(um(nm.result), mm.oldVersion, mm.newVersion, um(nm.transaction))
        })), Qm && nm.addEventListener("blocked", (() => Qm())), gm.then((mm => {
          Om && mm.addEventListener("close", (() => Om())), Xm && mm.addEventListener("versionchange", (() => Xm()))
        })).catch((() => {})), gm
      }("firebase-installations-database", 1, {
        upgrade: (mm, xm) => {
          if (0 === xm) mm.createObjectStore(Cm)
        }
      })), Rm
    }
    async function mx(mm, xm) {
      const Qm = Mm(mm),
        am = (await Hm()).transaction(Cm, "readwrite"),
        Xm = am.objectStore(Cm),
        Om = await Xm.get(Qm);
      return await Xm.put(xm, Qm), await am.done, Om && Om.fid === xm.fid || Wm(mm, xm.fid), xm
    }
    async function xx(mm) {
      const xm = Mm(mm),
        Qm = (await Hm()).transaction(Cm, "readwrite");
      await Qm.objectStore(Cm).delete(xm), await Qm.done
    }
    async function Qx(mm, xm) {
      const Qm = Mm(mm),
        am = (await Hm()).transaction(Cm, "readwrite"),
        Xm = am.objectStore(Cm),
        Om = await Xm.get(Qm),
        nm = xm(Om);
      return void 0 === nm ? await Xm.delete(Qm) : await Xm.put(nm, Qm), await am.done, !nm || Om && Om.fid === nm.fid || Wm(mm, nm.fid), nm
    }
    async function ax(mm) {
      let xm;
      const Qm = await Qx(mm.appConfig, (Qm => {
        const am = function(mm) {
            const xm = mm || {
              fid: lm(),
              registrationStatus: 0
            };
            return nx(xm)
          }(Qm),
          Xm = function(mm, xm) {
            if (0 === xm.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: xm,
                  registrationPromise: Promise.reject(Gm.create("app-offline"))
                }
              }
              const Qm = {
                  fid: xm.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                am = async function(mm, xm) {
                  try {
                    const Qm = await async function(mm, xm) {
                      let {
                        appConfig: Qm,
                        heartbeatServiceProvider: am
                      } = mm, {
                        fid: Xm
                      } = xm;
                      const Om = hm(Qm),
                        nm = wm(Qm),
                        gm = am.getImmediate({
                          optional: !0
                        });
                      if (gm) {
                        const mm = await gm.getHeartbeatsHeader();
                        mm && nm.append("x-firebase-client", mm)
                      }
                      const Ym = {
                          fid: Xm,
                          authVersion: rm,
                          appId: Qm.appId,
                          sdkVersion: Tm
                        },
                        cm = {
                          method: "POST",
                          headers: nm,
                          body: JSON.stringify(Ym)
                        },
                        Km = await Em((() => fetch(Om, cm)));
                      if (Km.ok) {
                        const mm = await Km.json();
                        return {
                          fid: mm.fid || Xm,
                          registrationStatus: 2,
                          refreshToken: mm.refreshToken,
                          authToken: Um(mm.authToken)
                        }
                      }
                      throw await Nm("Create Installation", Km)
                    }(mm, xm);
                    return mx(mm.appConfig, Qm)
                  } catch (Qm) {
                    throw fm(Qm) && 409 === Qm.customData.serverCode ? await xx(mm.appConfig) : await mx(mm.appConfig, {
                      fid: xm.fid,
                      registrationStatus: 0
                    }), Qm
                  }
                }(mm, Qm);
              return {
                installationEntry: Qm,
                registrationPromise: am
              }
            }
            return 1 === xm.registrationStatus ? {
              installationEntry: xm,
              registrationPromise: Xx(mm)
            } : {
              installationEntry: xm
            }
          }(mm, am);
        return xm = Xm.registrationPromise, Xm.installationEntry
      }));
      return "" === Qm.fid ? {
        installationEntry: await xm
      } : {
        installationEntry: Qm,
        registrationPromise: xm
      }
    }
    async function Xx(mm) {
      let xm = await Ox(mm.appConfig);
      for (; 1 === xm.registrationStatus;) await Bm(100), xm = await Ox(mm.appConfig);
      if (0 === xm.registrationStatus) {
        const {
          installationEntry: xm,
          registrationPromise: Qm
        } = await ax(mm);
        return Qm || xm
      }
      return xm
    }

    function Ox(mm) {
      return Qx(mm, (mm => {
        if (!mm) throw Gm.create("installation-not-found");
        return nx(mm)
      }))
    }

    function nx(mm) {
      return 1 === (xm = mm).registrationStatus && xm.registrationTime + Sm < Date.now() ? {
        fid: mm.fid,
        registrationStatus: 0
      } : mm;
      var xm
    }
    async function gx(mm, xm) {
      let {
        appConfig: Qm,
        heartbeatServiceProvider: am
      } = mm;
      const Xm = function(mm, xm) {
          let {
            fid: Qm
          } = xm;
          return `${hm(mm)}/${Qm}/authTokens:generate`
        }(Qm, xm),
        Om = Im(Qm, xm),
        nm = am.getImmediate({
          optional: !0
        });
      if (nm) {
        const mm = await nm.getHeartbeatsHeader();
        mm && Om.append("x-firebase-client", mm)
      }
      const gm = {
          installation: {
            sdkVersion: Tm,
            appId: Qm.appId
          }
        },
        Ym = {
          method: "POST",
          headers: Om,
          body: JSON.stringify(gm)
        },
        cm = await Em((() => fetch(Xm, Ym)));
      if (cm.ok) {
        return Um(await cm.json())
      }
      throw await Nm("Generate Auth Token", cm)
    }
    async function Yx(mm) {
      let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const am = await Qx(mm.appConfig, (am => {
        if (!cx(am)) throw Gm.create("not-registered");
        const Xm = am.authToken;
        if (!Qm && function(mm) {
            return 2 === mm.requestStatus && ! function(mm) {
              const xm = Date.now();
              return xm < mm.creationTime || mm.creationTime + mm.expiresIn < xm + dm
            }(mm)
          }(Xm)) return am;
        if (1 === Xm.requestStatus) return xm = async function(mm, xm) {
          let Qm = await vx(mm.appConfig);
          for (; 1 === Qm.authToken.requestStatus;) await Bm(100), Qm = await vx(mm.appConfig);
          const am = Qm.authToken;
          return 0 === am.requestStatus ? Yx(mm, xm) : am
        }(mm, Qm), am;
        {
          if (!navigator.onLine) throw Gm.create("app-offline");
          const Qm = function(mm) {
            const xm = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, mm), {
              authToken: xm
            })
          }(am);
          return xm = async function(mm, xm) {
            try {
              const Qm = await gx(mm, xm),
                am = Object.assign(Object.assign({}, xm), {
                  authToken: Qm
                });
              return await mx(mm.appConfig, am), Qm
            } catch (Qm) {
              if (!fm(Qm) || 401 !== Qm.customData.serverCode && 404 !== Qm.customData.serverCode) {
                const Qm = Object.assign(Object.assign({}, xm), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await mx(mm.appConfig, Qm)
              } else await xx(mm.appConfig);
              throw Qm
            }
          }(mm, Qm), Qm
        }
      }));
      return xm ? await xm : am.authToken
    }

    function vx(mm) {
      return Qx(mm, (mm => {
        if (!cx(mm)) throw Gm.create("not-registered");
        const xm = mm.authToken;
        return 1 === (Qm = xm).requestStatus && Qm.requestTime + Sm < Date.now() ? Object.assign(Object.assign({}, mm), {
          authToken: {
            requestStatus: 0
          }
        }) : mm;
        var Qm
      }))
    }

    function cx(mm) {
      return void 0 !== mm && 2 === mm.registrationStatus
    }
    async function Kx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Qm = mm;
      await async function(mm) {
        const {
          registrationPromise: xm
        } = await ax(mm);
        xm && await xm
      }(Qm);
      return (await Yx(Qm, xm)).token
    }

    function yx(mm) {
      return Gm.create("missing-app-config-values", {
        valueName: mm
      })
    }
    const ex = "installations",
      Fx = mm => {
        const xm = mm.getProvider("app").getImmediate(),
          Qm = function(mm) {
            if (!mm || !mm.options) throw yx("App Configuration");
            if (!mm.name) throw yx("App Name");
            const xm = ["projectId", "apiKey", "appId"];
            for (const Qm of xm)
              if (!mm.options[Qm]) throw yx(Qm);
            return {
              appName: mm.name,
              projectId: mm.options.projectId,
              apiKey: mm.options.apiKey,
              appId: mm.options.appId
            }
          }(xm);
        return {
          app: xm,
          appConfig: Qm,
          heartbeatServiceProvider: (0, am.u)(xm, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      bx = mm => {
        const xm = mm.getProvider("app").getImmediate(),
          Qm = (0, am.u)(xm, ex).getImmediate();
        return {
          getId: () => async function(mm) {
            const xm = mm,
              {
                installationEntry: Qm,
                registrationPromise: am
              } = await ax(xm);
            return am ? am.catch(console.error) : Yx(xm).catch(console.error), Qm.fid
          }(Qm),
          getToken: mm => Kx(Qm, mm)
        }
      };
    (0, am.y)(new nm.h(ex, Fx, "PUBLIC")), (0, am.y)(new nm.h("installations-internal", bx, "PRIVATE")), (0, am.O)(km, om), (0, am.O)(km, om, "esm2017");
    const Vx = "analytics",
      Dx = "https://www.googletagmanager.com/gtag/js",
      ux = new Xm.g("@firebase/analytics"),
      Px = {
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
      tx = new Om.d("analytics", "Analytics", Px);

    function Jx(mm) {
      if (!mm.startsWith(Dx)) {
        const xm = tx.create("invalid-gtag-resource", {
          gtagURL: mm
        });
        return ux.warn(xm.message), ""
      }
      return mm
    }

    function Ax(mm) {
      return Promise.all(mm.map((mm => mm.catch((mm => mm)))))
    }

    function Zx(mm, xm) {
      const Qm = function(mm, xm) {
          let Qm;
          return window.trustedTypes && (Qm = window.trustedTypes.createPolicy(mm, xm)), Qm
        }("firebase-js-sdk-policy", {
          createScriptURL: Jx
        }),
        am = document.createElement("script"),
        Xm = `${Dx}?l=${mm}&id=${xm}`;
      am.src = Qm ? null === Qm || void 0 === Qm ? void 0 : Qm.createScriptURL(Xm) : Xm, am.async = !0, document.head.appendChild(am)
    }

    function kx(mm, xm, Qm, am) {
      return async function(Xm) {
        try {
          for (var Om = arguments.length, nm = new Array(Om > 1 ? Om - 1 : 0), gm = 1; gm < Om; gm++) nm[gm - 1] = arguments[gm];
          if ("event" === Xm) {
            const [am, Xm] = nm;
            await async function(mm, xm, Qm, am, Xm) {
              try {
                let Om = [];
                if (Xm && Xm.send_to) {
                  let mm = Xm.send_to;
                  Array.isArray(mm) || (mm = [mm]);
                  const am = await Ax(Qm);
                  for (const Qm of mm) {
                    const mm = am.find((mm => mm.measurementId === Qm)),
                      Xm = mm && xm[mm.appId];
                    if (!Xm) {
                      Om = [];
                      break
                    }
                    Om.push(Xm)
                  }
                }
                0 === Om.length && (Om = Object.values(xm)), await Promise.all(Om), mm("event", am, Xm || {})
              } catch (Om) {
                ux.error(Om)
              }
            }(mm, xm, Qm, am, Xm)
          } else if ("config" === Xm) {
            const [Xm, Om] = nm;
            await async function(mm, xm, Qm, am, Xm, Om) {
              const nm = am[Xm];
              try {
                if (nm) await xm[nm];
                else {
                  const mm = (await Ax(Qm)).find((mm => mm.measurementId === Xm));
                  mm && await xm[mm.appId]
                }
              } catch (gm) {
                ux.error(gm)
              }
              mm("config", Xm, Om)
            }(mm, xm, Qm, am, Xm, Om)
          } else if ("consent" === Xm) {
            const [xm] = nm;
            mm("consent", "update", xm)
          } else if ("get" === Xm) {
            const [xm, Qm, am] = nm;
            mm("get", xm, Qm, am)
          } else if ("set" === Xm) {
            const [xm] = nm;
            mm("set", xm)
          } else mm(Xm, ...nm)
        } catch (Ym) {
          ux.error(Ym)
        }
      }
    }
    const ox = new class {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = mm, this.intervalMillis = xm
      }
      getThrottleMetadata(mm) {
        return this.throttleMetadata[mm]
      }
      setThrottleMetadata(mm, xm) {
        this.throttleMetadata[mm] = xm
      }
      deleteThrottleMetadata(mm) {
        delete this.throttleMetadata[mm]
      }
    };

    function Sx(mm) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": mm
      })
    }
    async function Tx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox,
        Qm = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: am,
        apiKey: Xm,
        measurementId: Om
      } = mm.options;
      if (!am) throw tx.create("no-app-id");
      if (!Xm) {
        if (Om) return {
          measurementId: Om,
          appId: am
        };
        throw tx.create("no-api-key")
      }
      const nm = xm.getThrottleMetadata(am) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        gm = new dx;
      return setTimeout((async () => {
        gm.abort()
      }), void 0 !== Qm ? Qm : 6e4), rx({
        appId: am,
        apiKey: Xm,
        measurementId: Om
      }, nm, gm, xm)
    }
    async function rx(mm, xm, Qm) {
      let {
        throttleEndTimeMillis: am,
        backoffCount: Xm
      } = xm, nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ox;
      var gm;
      const {
        appId: Ym,
        measurementId: cm
      } = mm;
      try {
        await
        function(mm, xm) {
          return new Promise(((Qm, am) => {
            const Xm = Math.max(xm - Date.now(), 0),
              Om = setTimeout(Qm, Xm);
            mm.addEventListener((() => {
              clearTimeout(Om), am(tx.create("fetch-throttle", {
                throttleEndTimeMillis: xm
              }))
            }))
          }))
        }(Qm, am)
      } catch (Km) {
        if (cm) return ux.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${cm} provided in the "measurementId" field in the local Firebase config. [${null===Km||void 0===Km?void 0:Km.message}]`), {
          appId: Ym,
          measurementId: cm
        };
        throw Km
      }
      try {
        const xm = await async function(mm) {
          var xm;
          const {
            appId: Qm,
            apiKey: am
          } = mm, Xm = {
            method: "GET",
            headers: Sx(am)
          }, Om = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Qm), nm = await fetch(Om, Xm);
          if (200 !== nm.status && 304 !== nm.status) {
            let mm = "";
            try {
              const Qm = await nm.json();
              (null === (xm = Qm.error) || void 0 === xm ? void 0 : xm.message) && (mm = Qm.error.message)
            } catch (gm) {}
            throw tx.create("config-fetch-failed", {
              httpStatus: nm.status,
              responseMessage: mm
            })
          }
          return nm.json()
        }(mm);
        return nm.deleteThrottleMetadata(Ym), xm
      } catch (Km) {
        const xm = Km;
        if (! function(mm) {
            if (!(mm instanceof Om.f) || !mm.customData) return !1;
            const xm = Number(mm.customData.httpStatus);
            return 429 === xm || 500 === xm || 503 === xm || 504 === xm
          }(xm)) {
          if (nm.deleteThrottleMetadata(Ym), cm) return ux.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${cm} provided in the "measurementId" field in the local Firebase config. [${null===xm||void 0===xm?void 0:xm.message}]`), {
            appId: Ym,
            measurementId: cm
          };
          throw Km
        }
        const am = 503 === Number(null === (gm = null === xm || void 0 === xm ? void 0 : xm.customData) || void 0 === gm ? void 0 : gm.httpStatus) ? (0, Om.o)(Xm, nm.intervalMillis, 30) : (0, Om.o)(Xm, nm.intervalMillis),
          ym = {
            throttleEndTimeMillis: Date.now() + am,
            backoffCount: Xm + 1
          };
        return nm.setThrottleMetadata(Ym, ym), ux.debug(`Calling attemptFetch again in ${am} millis`), rx(mm, ym, Qm, nm)
      }
    }
    class dx {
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
    let sx, Gx;

    function fx(mm) {
      Gx = mm
    }

    function hx(mm) {
      sx = mm
    }
    async function Ux(mm, xm, Qm, am, Xm, nm, gm) {
      var Ym;
      const cm = Tx(mm);
      cm.then((xm => {
        Qm[xm.measurementId] = xm.appId, mm.options.measurementId && xm.measurementId !== mm.options.measurementId && ux.warn(`The measurement ID in the local Firebase config (${mm.options.measurementId}) does not match the measurement ID fetched from the server (${xm.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((mm => ux.error(mm))), xm.push(cm);
      const Km = async function() {
        if (!(0, Om.P)()) return ux.warn(tx.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Om.ab)()
        } catch (mm) {
          return ux.warn(tx.create("indexeddb-unavailable", {
            errorInfo: null === mm || void 0 === mm ? void 0 : mm.toString()
          }).message), !1
        }
        return !0
      }().then((mm => mm ? am.getId() : void 0)), [ym, em] = await Promise.all([cm, Km]);
      (function(mm) {
        const xm = window.document.getElementsByTagName("script");
        for (const Qm of Object.values(xm))
          if (Qm.src && Qm.src.includes(Dx) && Qm.src.includes(mm)) return Qm;
        return null
      })(nm) || Zx(nm, ym.measurementId), Gx && (Xm("consent", "default", Gx), fx(void 0)), Xm("js", new Date);
      const Fm = null !== (Ym = null === gm || void 0 === gm ? void 0 : gm.config) && void 0 !== Ym ? Ym : {};
      return Fm.origin = "firebase", Fm.update = !0, null != em && (Fm.firebase_id = em), Xm("config", ym.measurementId, Fm), sx && (Xm("set", sx), hx(void 0)), ym.measurementId
    }
    class Nx {
      constructor(mm) {
        this.app = mm
      }
      _delete() {
        return delete wx[this.app.options.appId], Promise.resolve()
      }
    }
    let wx = {},
      Ix = [];
    const Ex = {};
    let Bx, px, lx = "dataLayer",
      Mx = "gtag",
      ix = !1;

    function Wx(mm) {
      if (ix) throw tx.create("already-initialized");
      mm.dataLayerName && (lx = mm.dataLayerName), mm.gtagName && (Mx = mm.gtagName)
    }

    function jx(mm, xm, Qm) {
      ! function() {
        const mm = [];
        if ((0, Om.I)() && mm.push("This is a browser extension environment."), (0, Om.g)() || mm.push("Cookies are not available."), mm.length > 0) {
          const xm = mm.map(((mm, xm) => `(${xm+1}) ${mm}`)).join(" "),
            Qm = tx.create("invalid-analytics-context", {
              errorInfo: xm
            });
          ux.warn(Qm.message)
        }
      }();
      const am = mm.options.appId;
      if (!am) throw tx.create("no-app-id");
      if (!mm.options.apiKey) {
        if (!mm.options.measurementId) throw tx.create("no-api-key");
        ux.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${mm.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != wx[am]) throw tx.create("already-exists", {
        id: am
      });
      if (!ix) {
        ! function(mm) {
          let xm = [];
          Array.isArray(window[mm]) ? xm = window[mm] : window[mm] = xm
        }(lx);
        const {
          wrappedGtag: mm,
          gtagCore: xm
        } = function(mm, xm, Qm, am, Xm) {
          let Om = function() {
            for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
            window[am].push(arguments)
          };
          return window[Xm] && "function" === typeof window[Xm] && (Om = window[Xm]), window[Xm] = kx(Om, mm, xm, Qm), {
            gtagCore: Om,
            wrappedGtag: window[Xm]
          }
        }(wx, Ix, Ex, lx, Mx);
        px = mm, Bx = xm, ix = !0
      }
      wx[am] = Ux(mm, Ix, Ex, xm, Bx, lx, Qm);
      return new Nx(mm)
    }

    function qx() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.F)();
      mm = (0, Om.C)(mm);
      const xm = (0, am.u)(mm, Vx);
      return xm.isInitialized() ? xm.getImmediate() : zx(mm)
    }

    function zx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qm = (0, am.u)(mm, Vx);
      if (Qm.isInitialized()) {
        const mm = Qm.getImmediate();
        if ((0, Om.u)(xm, Qm.getOptions())) return mm;
        throw tx.create("already-initialized")
      }
      return Qm.initialize({
        options: xm
      })
    }
    async function Lx() {
      if ((0, Om.I)()) return !1;
      if (!(0, Om.g)()) return !1;
      if (!(0, Om.P)()) return !1;
      try {
        return await (0, Om.ab)()
      } catch (mm) {
        return !1
      }
    }

    function Cx(mm, xm, Qm) {
      mm = (0, Om.C)(mm), async function(mm, xm, Qm, am) {
        if (am && am.global) return mm("set", {
          screen_name: Qm
        }), Promise.resolve();
        mm("config", await xm, {
          update: !0,
          screen_name: Qm
        })
      }(px, wx[mm.app.options.appId], xm, Qm).catch((mm => ux.error(mm)))
    }
    async function Rx(mm) {
      return mm = (0, Om.C)(mm), async function(mm, xm) {
        const Qm = await xm;
        return new Promise(((xm, am) => {
          mm("get", Qm, "client_id", (mm => {
            mm || am(tx.create("no-client-id")), xm(mm)
          }))
        }))
      }(px, wx[mm.app.options.appId])
    }

    function Hx(mm, xm, Qm) {
      mm = (0, Om.C)(mm), async function(mm, xm, Qm, am) {
        if (am && am.global) return mm("set", {
          user_id: Qm
        }), Promise.resolve();
        mm("config", await xm, {
          update: !0,
          user_id: Qm
        })
      }(px, wx[mm.app.options.appId], xm, Qm).catch((mm => ux.error(mm)))
    }

    function mQ(mm, xm, Qm) {
      mm = (0, Om.C)(mm), async function(mm, xm, Qm, am) {
        if (am && am.global) {
          const xm = {};
          for (const mm of Object.keys(Qm)) xm[`user_properties.${mm}`] = Qm[mm];
          return mm("set", xm), Promise.resolve()
        }
        mm("config", await xm, {
          update: !0,
          user_properties: Qm
        })
      }(px, wx[mm.app.options.appId], xm, Qm).catch((mm => ux.error(mm)))
    }

    function xQ(mm, xm) {
      mm = (0, Om.C)(mm), async function(mm, xm) {
        const Qm = await mm;
        window[`ga-disable-${Qm}`] = !xm
      }(wx[mm.app.options.appId], xm).catch((mm => ux.error(mm)))
    }

    function QQ(mm) {
      px ? px("set", mm) : hx(mm)
    }

    function aQ(mm, xm, Qm, am) {
      mm = (0, Om.C)(mm), async function(mm, xm, Qm, am, Xm) {
        if (Xm && Xm.global) mm("event", Qm, am);
        else {
          const Xm = await xm;
          mm("event", Qm, Object.assign(Object.assign({}, am), {
            send_to: Xm
          }))
        }
      }(px, wx[mm.app.options.appId], xm, Qm, am).catch((mm => ux.error(mm)))
    }

    function XQ(mm) {
      px ? px("consent", "update", mm) : fx(mm)
    }
    const OQ = "@firebase/analytics",
      nQ = "0.10.0";
    (0, am.y)(new nm.h(Vx, ((mm, xm) => {
      let {
        options: Qm
      } = xm;
      return jx(mm.getProvider("app").getImmediate(), mm.getProvider("installations-internal").getImmediate(), Qm)
    }), "PUBLIC")), (0, am.y)(new nm.h("analytics-internal", (function(mm) {
      try {
        const xm = mm.getProvider(Vx).getImmediate();
        return {
          logEvent: (mm, Qm, am) => aQ(xm, mm, Qm, am)
        }
      } catch (xm) {
        throw tx.create("interop-component-reg-failed", {
          reason: xm
        })
      }
    }), "PRIVATE")), (0, am.O)(OQ, nQ), (0, am.O)(OQ, nQ, "esm2017")
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);