/*! For license information please see damc28.344.d2691e40.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44408: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      getAnalytics: () => Xd,
      getGoogleAnalyticsClientId: () => wx,
      initializeAnalytics: () => Bd,
      isSupported: () => Ld,
      logEvent: () => ox,
      setAnalyticsCollectionEnabled: () => sx,
      setConsent: () => vx,
      setCurrentScreen: () => gd,
      setDefaultEventParameters: () => Kx,
      setUserId: () => dx,
      setUserProperties: () => xx,
      settings: () => Fd
    });
    var sw = xw(44390),
      Kw = xw(44403),
      ow = xw(44401),
      vw = xw(44399);
    let Ow, Ww;
    const Sw = new WeakMap,
      Cw = new WeakMap,
      Hw = new WeakMap,
      bw = new WeakMap,
      mw = new WeakMap;
    let Dw = {
      get(ww, dw, xw) {
        if (ww instanceof IDBTransaction) {
          if ("done" === dw) return Cw.get(ww);
          if ("objectStoreNames" === dw) return ww.objectStoreNames || Hw.get(ww);
          if ("store" === dw) return xw.objectStoreNames[1] ? void 0 : xw.objectStore(xw.objectStoreNames[0])
        }
        return Mw(ww[dw])
      },
      set: (ww, dw, xw) => (ww[dw] = xw, !0),
      has: (ww, dw) => ww instanceof IDBTransaction && ("done" === dw || "store" === dw) || dw in ww
    };

    function Yw(ww) {
      return ww !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Ww || (Ww = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ww) ? function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return ww.apply(nw(this), xw), Mw(Sw.get(this))
      } : function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return Mw(ww.apply(nw(this), xw))
      } : function(dw) {
        for (var xw = arguments.length, sw = new Array(xw > 1 ? xw - 1 : 0), Kw = 1; Kw < xw; Kw++) sw[Kw - 1] = arguments[Kw];
        const ow = ww.call(nw(this), dw, ...sw);
        return Hw.set(ow, dw.sort ? dw.sort() : [dw]), Mw(ow)
      }
    }

    function tw(ww) {
      return "function" === typeof ww ? Yw(ww) : (ww instanceof IDBTransaction && function(ww) {
        if (Cw.has(ww)) return;
        const dw = new Promise(((dw, xw) => {
          const sw = () => {
              ww.removeEventListener("complete", Kw), ww.removeEventListener("error", ow), ww.removeEventListener("abort", ow)
            },
            Kw = () => {
              dw(), sw()
            },
            ow = () => {
              xw(ww.error || new DOMException("AbortError", "AbortError")), sw()
            };
          ww.addEventListener("complete", Kw), ww.addEventListener("error", ow), ww.addEventListener("abort", ow)
        }));
        Cw.set(ww, dw)
      }(ww), dw = ww, (Ow || (Ow = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ww => dw instanceof ww)) ? new Proxy(ww, Dw) : ww);
      var dw
    }

    function Mw(ww) {
      if (ww instanceof IDBRequest) return function(ww) {
        const dw = new Promise(((dw, xw) => {
          const sw = () => {
              ww.removeEventListener("success", Kw), ww.removeEventListener("error", ow)
            },
            Kw = () => {
              dw(Mw(ww.result)), sw()
            },
            ow = () => {
              xw(ww.error), sw()
            };
          ww.addEventListener("success", Kw), ww.addEventListener("error", ow)
        }));
        return dw.then((dw => {
          dw instanceof IDBCursor && Sw.set(dw, ww)
        })).catch((() => {})), mw.set(dw, ww), dw
      }(ww);
      if (bw.has(ww)) return bw.get(ww);
      const dw = tw(ww);
      return dw !== ww && (bw.set(ww, dw), mw.set(dw, ww)), dw
    }
    const nw = ww => mw.get(ww);
    const Vw = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Iw = ["put", "add", "delete", "clear"],
      Nw = new Map;

    function Pw(ww, dw) {
      if (!(ww instanceof IDBDatabase) || dw in ww || "string" !== typeof dw) return;
      if (Nw.get(dw)) return Nw.get(dw);
      const xw = dw.replace(/FromIndex$/, ""),
        sw = dw !== xw,
        Kw = Iw.includes(xw);
      if (!(xw in (sw ? IDBIndex : IDBObjectStore).prototype) || !Kw && !Vw.includes(xw)) return;
      const ow = async function(ww) {
        const dw = this.transaction(ww, Kw ? "readwrite" : "readonly");
        let ow = dw.store;
        for (var vw = arguments.length, Ow = new Array(vw > 1 ? vw - 1 : 0), Ww = 1; Ww < vw; Ww++) Ow[Ww - 1] = arguments[Ww];
        return sw && (ow = ow.index(Ow.shift())), (await Promise.all([ow[xw](...Ow), Kw && dw.done]))[0]
      };
      return Nw.set(dw, ow), ow
    }
    Dw = (ww => ({
      ...ww,
      get: (dw, xw, sw) => Pw(dw, xw) || ww.get(dw, xw, sw),
      has: (dw, xw) => !!Pw(dw, xw) || ww.has(dw, xw)
    }))(Dw);
    const yw = "@firebase/installations",
      Ew = "0.6.4",
      fw = 1e4,
      Jw = `w:${Ew}`,
      pw = "FIS_v2",
      Tw = 36e5,
      Uw = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      iw = new ow.g("installations", "Installations", Uw);

    function aw(ww) {
      return ww instanceof ow.k && ww.code.includes("request-failed")
    }

    function Aw(ww) {
      let {
        projectId: dw
      } = ww;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${dw}/installations`
    }

    function jw(ww) {
      return {
        token: ww.token,
        requestStatus: 2,
        expiresIn: (dw = ww.expiresIn, Number(dw.replace("s", "000"))),
        creationTime: Date.now()
      };
      var dw
    }
    async function hw(ww, dw) {
      const xw = (await dw.json()).error;
      return iw.create("request-failed", {
        requestName: ww,
        serverCode: xw.code,
        serverMessage: xw.message,
        serverStatus: xw.status
      })
    }

    function qw(ww) {
      let {
        apiKey: dw
      } = ww;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": dw
      })
    }

    function uw(ww, dw) {
      let {
        refreshToken: xw
      } = dw;
      const sw = qw(ww);
      return sw.append("Authorization", function(ww) {
        return `${pw} ${ww}`
      }(xw)), sw
    }
    async function rw(ww) {
      const dw = await ww();
      return dw.status >= 500 && dw.status < 600 ? ww() : dw
    }

    function lw(ww) {
      return new Promise((dw => {
        setTimeout(dw, ww)
      }))
    }
    const kw = /^[cdef][\w-]{21}$/;

    function Qw() {
      try {
        const ww = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ww), ww[0] = 112 + ww[0] % 16;
        const dw = function(ww) {
          const dw = (xw = ww, btoa(String.fromCharCode(...xw)).replace(/\+/g, "-").replace(/\//g, "_"));
          var xw;
          return dw.substr(0, 22)
        }(ww);
        return kw.test(dw) ? dw : ""
      } catch (ww) {
        return ""
      }
    }

    function Rw(ww) {
      return `${ww.appName}!${ww.appId}`
    }
    const zw = new Map;

    function ew(ww, dw) {
      const xw = Rw(ww);
      Gw(xw, dw),
        function(ww, dw) {
          const xw = Zw();
          xw && xw.postMessage({
            key: ww,
            fid: dw
          });
          Xw()
        }(xw, dw)
    }

    function Gw(ww, dw) {
      const xw = zw.get(ww);
      if (xw)
        for (const sw of xw) sw(dw)
    }
    let Fw = null;

    function Zw() {
      return !Fw && "BroadcastChannel" in self && (Fw = new BroadcastChannel("[Firebase] FID Change"), Fw.onmessage = ww => {
        Gw(ww.data.key, ww.data.fid)
      }), Fw
    }

    function Xw() {
      0 === zw.size && Fw && (Fw.close(), Fw = null)
    }
    const Bw = "firebase-installations-store";
    let Lw = null;

    function gw() {
      return Lw || (Lw = function(ww, dw) {
        let {
          blocked: xw,
          upgrade: sw,
          blocking: Kw,
          terminated: ow
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const vw = indexedDB.open(ww, dw),
          Ow = Mw(vw);
        return sw && vw.addEventListener("upgradeneeded", (ww => {
          sw(Mw(vw.result), ww.oldVersion, ww.newVersion, Mw(vw.transaction))
        })), xw && vw.addEventListener("blocked", (() => xw())), Ow.then((ww => {
          ow && ww.addEventListener("close", (() => ow())), Kw && ww.addEventListener("versionchange", (() => Kw()))
        })).catch((() => {})), Ow
      }("firebase-installations-database", 1, {
        upgrade: (ww, dw) => {
          if (0 === dw) ww.createObjectStore(Bw)
        }
      })), Lw
    }
    async function wd(ww, dw) {
      const xw = Rw(ww),
        sw = (await gw()).transaction(Bw, "readwrite"),
        Kw = sw.objectStore(Bw),
        ow = await Kw.get(xw);
      return await Kw.put(dw, xw), await sw.done, ow && ow.fid === dw.fid || ew(ww, dw.fid), dw
    }
    async function dd(ww) {
      const dw = Rw(ww),
        xw = (await gw()).transaction(Bw, "readwrite");
      await xw.objectStore(Bw).delete(dw), await xw.done
    }
    async function xd(ww, dw) {
      const xw = Rw(ww),
        sw = (await gw()).transaction(Bw, "readwrite"),
        Kw = sw.objectStore(Bw),
        ow = await Kw.get(xw),
        vw = dw(ow);
      return void 0 === vw ? await Kw.delete(xw) : await Kw.put(vw, xw), await sw.done, !vw || ow && ow.fid === vw.fid || ew(ww, vw.fid), vw
    }
    async function sd(ww) {
      let dw;
      const xw = await xd(ww.appConfig, (xw => {
        const sw = function(ww) {
            const dw = ww || {
              fid: Qw(),
              registrationStatus: 0
            };
            return vd(dw)
          }(xw),
          Kw = function(ww, dw) {
            if (0 === dw.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: dw,
                  registrationPromise: Promise.reject(iw.create("app-offline"))
                }
              }
              const xw = {
                  fid: dw.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                sw = async function(ww, dw) {
                  try {
                    const xw = await async function(ww, dw) {
                      let {
                        appConfig: xw,
                        heartbeatServiceProvider: sw
                      } = ww, {
                        fid: Kw
                      } = dw;
                      const ow = Aw(xw),
                        vw = qw(xw),
                        Ow = sw.getImmediate({
                          optional: !0
                        });
                      if (Ow) {
                        const ww = await Ow.getHeartbeatsHeader();
                        ww && vw.append("x-firebase-client", ww)
                      }
                      const Ww = {
                          fid: Kw,
                          authVersion: pw,
                          appId: xw.appId,
                          sdkVersion: Jw
                        },
                        Sw = {
                          method: "POST",
                          headers: vw,
                          body: JSON.stringify(Ww)
                        },
                        Cw = await rw((() => fetch(ow, Sw)));
                      if (Cw.ok) {
                        const ww = await Cw.json();
                        return {
                          fid: ww.fid || Kw,
                          registrationStatus: 2,
                          refreshToken: ww.refreshToken,
                          authToken: jw(ww.authToken)
                        }
                      }
                      throw await hw("Create Installation", Cw)
                    }(ww, dw);
                    return wd(ww.appConfig, xw)
                  } catch (xw) {
                    throw aw(xw) && 409 === xw.customData.serverCode ? await dd(ww.appConfig) : await wd(ww.appConfig, {
                      fid: dw.fid,
                      registrationStatus: 0
                    }), xw
                  }
                }(ww, xw);
              return {
                installationEntry: xw,
                registrationPromise: sw
              }
            }
            return 1 === dw.registrationStatus ? {
              installationEntry: dw,
              registrationPromise: Kd(ww)
            } : {
              installationEntry: dw
            }
          }(ww, sw);
        return dw = Kw.registrationPromise, Kw.installationEntry
      }));
      return "" === xw.fid ? {
        installationEntry: await dw
      } : {
        installationEntry: xw,
        registrationPromise: dw
      }
    }
    async function Kd(ww) {
      let dw = await od(ww.appConfig);
      for (; 1 === dw.registrationStatus;) await lw(100), dw = await od(ww.appConfig);
      if (0 === dw.registrationStatus) {
        const {
          installationEntry: dw,
          registrationPromise: xw
        } = await sd(ww);
        return xw || dw
      }
      return dw
    }

    function od(ww) {
      return xd(ww, (ww => {
        if (!ww) throw iw.create("installation-not-found");
        return vd(ww)
      }))
    }

    function vd(ww) {
      return 1 === (dw = ww).registrationStatus && dw.registrationTime + fw < Date.now() ? {
        fid: ww.fid,
        registrationStatus: 0
      } : ww;
      var dw
    }
    async function Od(ww, dw) {
      let {
        appConfig: xw,
        heartbeatServiceProvider: sw
      } = ww;
      const Kw = function(ww, dw) {
          let {
            fid: xw
          } = dw;
          return `${Aw(ww)}/${xw}/authTokens:generate`
        }(xw, dw),
        ow = uw(xw, dw),
        vw = sw.getImmediate({
          optional: !0
        });
      if (vw) {
        const ww = await vw.getHeartbeatsHeader();
        ww && ow.append("x-firebase-client", ww)
      }
      const Ow = {
          installation: {
            sdkVersion: Jw,
            appId: xw.appId
          }
        },
        Ww = {
          method: "POST",
          headers: ow,
          body: JSON.stringify(Ow)
        },
        Sw = await rw((() => fetch(Kw, Ww)));
      if (Sw.ok) {
        return jw(await Sw.json())
      }
      throw await hw("Generate Auth Token", Sw)
    }
    async function Wd(ww) {
      let dw, xw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const sw = await xd(ww.appConfig, (sw => {
        if (!Cd(sw)) throw iw.create("not-registered");
        const Kw = sw.authToken;
        if (!xw && function(ww) {
            return 2 === ww.requestStatus && ! function(ww) {
              const dw = Date.now();
              return dw < ww.creationTime || ww.creationTime + ww.expiresIn < dw + Tw
            }(ww)
          }(Kw)) return sw;
        if (1 === Kw.requestStatus) return dw = async function(ww, dw) {
          let xw = await Sd(ww.appConfig);
          for (; 1 === xw.authToken.requestStatus;) await lw(100), xw = await Sd(ww.appConfig);
          const sw = xw.authToken;
          return 0 === sw.requestStatus ? Wd(ww, dw) : sw
        }(ww, xw), sw;
        {
          if (!navigator.onLine) throw iw.create("app-offline");
          const xw = function(ww) {
            const dw = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ww), {
              authToken: dw
            })
          }(sw);
          return dw = async function(ww, dw) {
            try {
              const xw = await Od(ww, dw),
                sw = Object.assign(Object.assign({}, dw), {
                  authToken: xw
                });
              return await wd(ww.appConfig, sw), xw
            } catch (xw) {
              if (!aw(xw) || 401 !== xw.customData.serverCode && 404 !== xw.customData.serverCode) {
                const xw = Object.assign(Object.assign({}, dw), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await wd(ww.appConfig, xw)
              } else await dd(ww.appConfig);
              throw xw
            }
          }(ww, xw), xw
        }
      }));
      return dw ? await dw : sw.authToken
    }

    function Sd(ww) {
      return xd(ww, (ww => {
        if (!Cd(ww)) throw iw.create("not-registered");
        const dw = ww.authToken;
        return 1 === (xw = dw).requestStatus && xw.requestTime + fw < Date.now() ? Object.assign(Object.assign({}, ww), {
          authToken: {
            requestStatus: 0
          }
        }) : ww;
        var xw
      }))
    }

    function Cd(ww) {
      return void 0 !== ww && 2 === ww.registrationStatus
    }
    async function Hd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xw = ww;
      await async function(ww) {
        const {
          registrationPromise: dw
        } = await sd(ww);
        dw && await dw
      }(xw);
      return (await Wd(xw, dw)).token
    }

    function bd(ww) {
      return iw.create("missing-app-config-values", {
        valueName: ww
      })
    }
    const md = "installations",
      Dd = ww => {
        const dw = ww.getProvider("app").getImmediate(),
          xw = function(ww) {
            if (!ww || !ww.options) throw bd("App Configuration");
            if (!ww.name) throw bd("App Name");
            const dw = ["projectId", "apiKey", "appId"];
            for (const xw of dw)
              if (!ww.options[xw]) throw bd(xw);
            return {
              appName: ww.name,
              projectId: ww.options.projectId,
              apiKey: ww.options.apiKey,
              appId: ww.options.appId
            }
          }(dw);
        return {
          app: dw,
          appConfig: xw,
          heartbeatServiceProvider: (0, sw.B)(dw, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Yd = ww => {
        const dw = ww.getProvider("app").getImmediate(),
          xw = (0, sw.B)(dw, md).getImmediate();
        return {
          getId: () => async function(ww) {
            const dw = ww,
              {
                installationEntry: xw,
                registrationPromise: sw
              } = await sd(dw);
            return sw ? sw.catch(console.error) : Wd(dw).catch(console.error), xw.fid
          }(xw),
          getToken: ww => Hd(xw, ww)
        }
      };
    (0, sw.E)(new vw.f(md, Dd, "PUBLIC")), (0, sw.E)(new vw.f("installations-internal", Yd, "PRIVATE")), (0, sw.U)(yw, Ew), (0, sw.U)(yw, Ew, "esm2017");
    const td = "analytics",
      cd = "https://www.googletagmanager.com/gtag/js",
      Md = new Kw.d("@firebase/analytics"),
      nd = {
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
      Vd = new ow.g("analytics", "Analytics", nd);

    function Id(ww) {
      if (!ww.startsWith(cd)) {
        const dw = Vd.create("invalid-gtag-resource", {
          gtagURL: ww
        });
        return Md.warn(dw.message), ""
      }
      return ww
    }

    function Nd(ww) {
      return Promise.all(ww.map((ww => ww.catch((ww => ww)))))
    }

    function Pd(ww, dw) {
      const xw = function(ww, dw) {
          let xw;
          return window.trustedTypes && (xw = window.trustedTypes.createPolicy(ww, dw)), xw
        }("firebase-js-sdk-policy", {
          createScriptURL: Id
        }),
        sw = document.createElement("script"),
        Kw = `${cd}?l=${ww}&id=${dw}`;
      sw.src = xw ? null === xw || void 0 === xw ? void 0 : xw.createScriptURL(Kw) : Kw, sw.async = !0, document.head.appendChild(sw)
    }

    function yd(ww, dw, xw, sw) {
      return async function(Kw) {
        try {
          for (var ow = arguments.length, vw = new Array(ow > 1 ? ow - 1 : 0), Ow = 1; Ow < ow; Ow++) vw[Ow - 1] = arguments[Ow];
          if ("event" === Kw) {
            const [sw, Kw] = vw;
            await async function(ww, dw, xw, sw, Kw) {
              try {
                let ow = [];
                if (Kw && Kw.send_to) {
                  let ww = Kw.send_to;
                  Array.isArray(ww) || (ww = [ww]);
                  const sw = await Nd(xw);
                  for (const xw of ww) {
                    const ww = sw.find((ww => ww.measurementId === xw)),
                      Kw = ww && dw[ww.appId];
                    if (!Kw) {
                      ow = [];
                      break
                    }
                    ow.push(Kw)
                  }
                }
                0 === ow.length && (ow = Object.values(dw)), await Promise.all(ow), ww("event", sw, Kw || {})
              } catch (ow) {
                Md.error(ow)
              }
            }(ww, dw, xw, sw, Kw)
          } else if ("config" === Kw) {
            const [Kw, ow] = vw;
            await async function(ww, dw, xw, sw, Kw, ow) {
              const vw = sw[Kw];
              try {
                if (vw) await dw[vw];
                else {
                  const ww = (await Nd(xw)).find((ww => ww.measurementId === Kw));
                  ww && await dw[ww.appId]
                }
              } catch (Ow) {
                Md.error(Ow)
              }
              ww("config", Kw, ow)
            }(ww, dw, xw, sw, Kw, ow)
          } else if ("consent" === Kw) {
            const [dw] = vw;
            ww("consent", "update", dw)
          } else if ("get" === Kw) {
            const [dw, xw, sw] = vw;
            ww("get", dw, xw, sw)
          } else if ("set" === Kw) {
            const [dw] = vw;
            ww("set", dw)
          } else ww(Kw, ...vw)
        } catch (Ww) {
          Md.error(Ww)
        }
      }
    }
    const Ed = new class {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ww, this.intervalMillis = dw
      }
      getThrottleMetadata(ww) {
        return this.throttleMetadata[ww]
      }
      setThrottleMetadata(ww, dw) {
        this.throttleMetadata[ww] = dw
      }
      deleteThrottleMetadata(ww) {
        delete this.throttleMetadata[ww]
      }
    };

    function fd(ww) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ww
      })
    }
    async function Jd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ed,
        xw = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: sw,
        apiKey: Kw,
        measurementId: ow
      } = ww.options;
      if (!sw) throw Vd.create("no-app-id");
      if (!Kw) {
        if (ow) return {
          measurementId: ow,
          appId: sw
        };
        throw Vd.create("no-api-key")
      }
      const vw = dw.getThrottleMetadata(sw) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Ow = new Td;
      return setTimeout((async () => {
        Ow.abort()
      }), void 0 !== xw ? xw : 6e4), pd({
        appId: sw,
        apiKey: Kw,
        measurementId: ow
      }, vw, Ow, dw)
    }
    async function pd(ww, dw, xw) {
      let {
        throttleEndTimeMillis: sw,
        backoffCount: Kw
      } = dw, vw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ed;
      var Ow;
      const {
        appId: Ww,
        measurementId: Sw
      } = ww;
      try {
        await
        function(ww, dw) {
          return new Promise(((xw, sw) => {
            const Kw = Math.max(dw - Date.now(), 0),
              ow = setTimeout(xw, Kw);
            ww.addEventListener((() => {
              clearTimeout(ow), sw(Vd.create("fetch-throttle", {
                throttleEndTimeMillis: dw
              }))
            }))
          }))
        }(xw, sw)
      } catch (Cw) {
        if (Sw) return Md.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Sw} provided in the "measurementId" field in the local Firebase config. [${null===Cw||void 0===Cw?void 0:Cw.message}]`), {
          appId: Ww,
          measurementId: Sw
        };
        throw Cw
      }
      try {
        const dw = await async function(ww) {
          var dw;
          const {
            appId: xw,
            apiKey: sw
          } = ww, Kw = {
            method: "GET",
            headers: fd(sw)
          }, ow = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", xw), vw = await fetch(ow, Kw);
          if (200 !== vw.status && 304 !== vw.status) {
            let ww = "";
            try {
              const xw = await vw.json();
              (null === (dw = xw.error) || void 0 === dw ? void 0 : dw.message) && (ww = xw.error.message)
            } catch (Ow) {}
            throw Vd.create("config-fetch-failed", {
              httpStatus: vw.status,
              responseMessage: ww
            })
          }
          return vw.json()
        }(ww);
        return vw.deleteThrottleMetadata(Ww), dw
      } catch (Cw) {
        const dw = Cw;
        if (! function(ww) {
            if (!(ww instanceof ow.k) || !ww.customData) return !1;
            const dw = Number(ww.customData.httpStatus);
            return 429 === dw || 500 === dw || 503 === dw || 504 === dw
          }(dw)) {
          if (vw.deleteThrottleMetadata(Ww), Sw) return Md.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Sw} provided in the "measurementId" field in the local Firebase config. [${null===dw||void 0===dw?void 0:dw.message}]`), {
            appId: Ww,
            measurementId: Sw
          };
          throw Cw
        }
        const sw = 503 === Number(null === (Ow = null === dw || void 0 === dw ? void 0 : dw.customData) || void 0 === Ow ? void 0 : Ow.httpStatus) ? (0, ow.x)(Kw, vw.intervalMillis, 30) : (0, ow.x)(Kw, vw.intervalMillis),
          Hw = {
            throttleEndTimeMillis: Date.now() + sw,
            backoffCount: Kw + 1
          };
        return vw.setThrottleMetadata(Ww, Hw), Md.debug(`Calling attemptFetch again in ${sw} millis`), pd(ww, Hw, xw, vw)
      }
    }
    class Td {
      constructor() {
        this.listeners = []
      }
      addEventListener(ww) {
        this.listeners.push(ww)
      }
      abort() {
        this.listeners.forEach((ww => ww()))
      }
    }
    let Ud, Ad;

    function jd(ww) {
      Ad = ww
    }

    function hd(ww) {
      Ud = ww
    }
    async function qd(ww, dw, xw, sw, Kw, vw, Ow) {
      var Ww;
      const Sw = Jd(ww);
      Sw.then((dw => {
        xw[dw.measurementId] = dw.appId, ww.options.measurementId && dw.measurementId !== ww.options.measurementId && Md.warn(`The measurement ID in the local Firebase config (${ww.options.measurementId}) does not match the measurement ID fetched from the server (${dw.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ww => Md.error(ww))), dw.push(Sw);
      const Cw = async function() {
        if (!(0, ow.X)()) return Md.warn(Vd.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, ow.fb)()
        } catch (ww) {
          return Md.warn(Vd.create("indexeddb-unavailable", {
            errorInfo: null === ww || void 0 === ww ? void 0 : ww.toString()
          }).message), !1
        }
        return !0
      }().then((ww => ww ? sw.getId() : void 0)), [Hw, bw] = await Promise.all([Sw, Cw]);
      (function(ww) {
        const dw = window.document.getElementsByTagName("script");
        for (const xw of Object.values(dw))
          if (xw.src && xw.src.includes(cd) && xw.src.includes(ww)) return xw;
        return null
      })(vw) || Pd(vw, Hw.measurementId), Ad && (Kw("consent", "default", Ad), jd(void 0)), Kw("js", new Date);
      const mw = null !== (Ww = null === Ow || void 0 === Ow ? void 0 : Ow.config) && void 0 !== Ww ? Ww : {};
      return mw.origin = "firebase", mw.update = !0, null != bw && (mw.firebase_id = bw), Kw("config", Hw.measurementId, mw), Ud && (Kw("set", Ud), hd(void 0)), Hw.measurementId
    }
    class ud {
      constructor(ww) {
        this.app = ww
      }
      _delete() {
        return delete rd[this.app.options.appId], Promise.resolve()
      }
    }
    let rd = {},
      ld = [];
    const kd = {};
    let Qd, Rd, zd = "dataLayer",
      ed = "gtag",
      Gd = !1;

    function Fd(ww) {
      if (Gd) throw Vd.create("already-initialized");
      ww.dataLayerName && (zd = ww.dataLayerName), ww.gtagName && (ed = ww.gtagName)
    }

    function Zd(ww, dw, xw) {
      ! function() {
        const ww = [];
        if ((0, ow.R)() && ww.push("This is a browser extension environment."), (0, ow.n)() || ww.push("Cookies are not available."), ww.length > 0) {
          const dw = ww.map(((ww, dw) => `(${dw+1}) ${ww}`)).join(" "),
            xw = Vd.create("invalid-analytics-context", {
              errorInfo: dw
            });
          Md.warn(xw.message)
        }
      }();
      const sw = ww.options.appId;
      if (!sw) throw Vd.create("no-app-id");
      if (!ww.options.apiKey) {
        if (!ww.options.measurementId) throw Vd.create("no-api-key");
        Md.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ww.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != rd[sw]) throw Vd.create("already-exists", {
        id: sw
      });
      if (!Gd) {
        ! function(ww) {
          let dw = [];
          Array.isArray(window[ww]) ? dw = window[ww] : window[ww] = dw
        }(zd);
        const {
          wrappedGtag: ww,
          gtagCore: dw
        } = function(ww, dw, xw, sw, Kw) {
          let ow = function() {
            for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
            window[sw].push(arguments)
          };
          return window[Kw] && "function" === typeof window[Kw] && (ow = window[Kw]), window[Kw] = yd(ow, ww, dw, xw), {
            gtagCore: ow,
            wrappedGtag: window[Kw]
          }
        }(rd, ld, kd, zd, ed);
        Rd = ww, Qd = dw, Gd = !0
      }
      rd[sw] = qd(ww, ld, kd, dw, Qd, zd, xw);
      return new ud(ww)
    }

    function Xd() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, sw.O)();
      ww = (0, ow.N)(ww);
      const dw = (0, sw.B)(ww, td);
      return dw.isInitialized() ? dw.getImmediate() : Bd(ww)
    }

    function Bd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xw = (0, sw.B)(ww, td);
      if (xw.isInitialized()) {
        const ww = xw.getImmediate();
        if ((0, ow.B)(dw, xw.getOptions())) return ww;
        throw Vd.create("already-initialized")
      }
      return xw.initialize({
        options: dw
      })
    }
    async function Ld() {
      if ((0, ow.R)()) return !1;
      if (!(0, ow.n)()) return !1;
      if (!(0, ow.X)()) return !1;
      try {
        return await (0, ow.fb)()
      } catch (ww) {
        return !1
      }
    }

    function gd(ww, dw, xw) {
      ww = (0, ow.N)(ww), async function(ww, dw, xw, sw) {
        if (sw && sw.global) return ww("set", {
          screen_name: xw
        }), Promise.resolve();
        ww("config", await dw, {
          update: !0,
          screen_name: xw
        })
      }(Rd, rd[ww.app.options.appId], dw, xw).catch((ww => Md.error(ww)))
    }
    async function wx(ww) {
      return ww = (0, ow.N)(ww), async function(ww, dw) {
        const xw = await dw;
        return new Promise(((dw, sw) => {
          ww("get", xw, "client_id", (ww => {
            ww || sw(Vd.create("no-client-id")), dw(ww)
          }))
        }))
      }(Rd, rd[ww.app.options.appId])
    }

    function dx(ww, dw, xw) {
      ww = (0, ow.N)(ww), async function(ww, dw, xw, sw) {
        if (sw && sw.global) return ww("set", {
          user_id: xw
        }), Promise.resolve();
        ww("config", await dw, {
          update: !0,
          user_id: xw
        })
      }(Rd, rd[ww.app.options.appId], dw, xw).catch((ww => Md.error(ww)))
    }

    function xx(ww, dw, xw) {
      ww = (0, ow.N)(ww), async function(ww, dw, xw, sw) {
        if (sw && sw.global) {
          const dw = {};
          for (const ww of Object.keys(xw)) dw[`user_properties.${ww}`] = xw[ww];
          return ww("set", dw), Promise.resolve()
        }
        ww("config", await dw, {
          update: !0,
          user_properties: xw
        })
      }(Rd, rd[ww.app.options.appId], dw, xw).catch((ww => Md.error(ww)))
    }

    function sx(ww, dw) {
      ww = (0, ow.N)(ww), async function(ww, dw) {
        const xw = await ww;
        window[`ga-disable-${xw}`] = !dw
      }(rd[ww.app.options.appId], dw).catch((ww => Md.error(ww)))
    }

    function Kx(ww) {
      Rd ? Rd("set", ww) : hd(ww)
    }

    function ox(ww, dw, xw, sw) {
      ww = (0, ow.N)(ww), async function(ww, dw, xw, sw, Kw) {
        if (Kw && Kw.global) ww("event", xw, sw);
        else {
          const Kw = await dw;
          ww("event", xw, Object.assign(Object.assign({}, sw), {
            send_to: Kw
          }))
        }
      }(Rd, rd[ww.app.options.appId], dw, xw, sw).catch((ww => Md.error(ww)))
    }

    function vx(ww) {
      Rd ? Rd("consent", "update", ww) : jd(ww)
    }
    const Ox = "@firebase/analytics",
      Wx = "0.10.0";
    (0, sw.E)(new vw.f(td, ((ww, dw) => {
      let {
        options: xw
      } = dw;
      return Zd(ww.getProvider("app").getImmediate(), ww.getProvider("installations-internal").getImmediate(), xw)
    }), "PUBLIC")), (0, sw.E)(new vw.f("analytics-internal", (function(ww) {
      try {
        const dw = ww.getProvider(td).getImmediate();
        return {
          logEvent: (ww, xw, sw) => ox(dw, ww, xw, sw)
        }
      } catch (dw) {
        throw Vd.create("interop-component-reg-failed", {
          reason: dw
        })
      }
    }), "PRIVATE")), (0, sw.U)(Ox, Wx), (0, sw.U)(Ox, Wx, "esm2017")
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);