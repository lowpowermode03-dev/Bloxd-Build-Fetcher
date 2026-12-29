/*! For license information please see vzkonn.344.d28a5555.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44365: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      getAnalytics: () => Pb,
      getGoogleAnalyticsClientId: () => Mb,
      initializeAnalytics: () => rb,
      isSupported: () => Ub,
      logEvent: () => BB,
      setAnalyticsCollectionEnabled: () => hB,
      setConsent: () => xB,
      setCurrentScreen: () => Ab,
      setDefaultEventParameters: () => bB,
      setUserId: () => Eb,
      setUserProperties: () => ub,
      settings: () => Gb
    });
    var xh = Bh(44341),
      Vh = Bh(44359),
      kh = Bh(44351),
      Oh = Bh(44348);
    let vh, Zh;
    const Rh = new WeakMap,
      nh = new WeakMap,
      oh = new WeakMap,
      Wh = new WeakMap,
      Th = new WeakMap;
    let Hh = {
      get(hh, bh, Bh) {
        if (hh instanceof IDBTransaction) {
          if ("done" === bh) return nh.get(hh);
          if ("objectStoreNames" === bh) return hh.objectStoreNames || oh.get(hh);
          if ("store" === bh) return Bh.objectStoreNames[1] ? void 0 : Bh.objectStore(Bh.objectStoreNames[0])
        }
        return Xh(hh[bh])
      },
      set: (hh, bh, Bh) => (hh[bh] = Bh, !0),
      has: (hh, bh) => hh instanceof IDBTransaction && ("done" === bh || "store" === bh) || bh in hh
    };

    function th(hh) {
      return hh !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Zh || (Zh = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(hh) ? function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return hh.apply(Kh(this), Bh), Xh(Rh.get(this))
      } : function() {
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        return Xh(hh.apply(Kh(this), Bh))
      } : function(bh) {
        for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
        const kh = hh.call(Kh(this), bh, ...xh);
        return oh.set(kh, bh.sort ? bh.sort() : [bh]), Xh(kh)
      }
    }

    function fh(hh) {
      return "function" === typeof hh ? th(hh) : (hh instanceof IDBTransaction && function(hh) {
        if (nh.has(hh)) return;
        const bh = new Promise(((bh, Bh) => {
          const xh = () => {
              hh.removeEventListener("complete", Vh), hh.removeEventListener("error", kh), hh.removeEventListener("abort", kh)
            },
            Vh = () => {
              bh(), xh()
            },
            kh = () => {
              Bh(hh.error || new DOMException("AbortError", "AbortError")), xh()
            };
          hh.addEventListener("complete", Vh), hh.addEventListener("error", kh), hh.addEventListener("abort", kh)
        }));
        nh.set(hh, bh)
      }(hh), bh = hh, (vh || (vh = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((hh => bh instanceof hh)) ? new Proxy(hh, Hh) : hh);
      var bh
    }

    function Xh(hh) {
      if (hh instanceof IDBRequest) return function(hh) {
        const bh = new Promise(((bh, Bh) => {
          const xh = () => {
              hh.removeEventListener("success", Vh), hh.removeEventListener("error", kh)
            },
            Vh = () => {
              bh(Xh(hh.result)), xh()
            },
            kh = () => {
              Bh(hh.error), xh()
            };
          hh.addEventListener("success", Vh), hh.addEventListener("error", kh)
        }));
        return bh.then((bh => {
          bh instanceof IDBCursor && Rh.set(bh, hh)
        })).catch((() => {})), Th.set(bh, hh), bh
      }(hh);
      if (Wh.has(hh)) return Wh.get(hh);
      const bh = fh(hh);
      return bh !== hh && (Wh.set(hh, bh), Th.set(bh, hh)), bh
    }
    const Kh = hh => Th.get(hh);
    const mh = ["get", "getKey", "getAll", "getAllKeys", "count"],
      wh = ["put", "add", "delete", "clear"],
      lh = new Map;

    function Ch(hh, bh) {
      if (!(hh instanceof IDBDatabase) || bh in hh || "string" !== typeof bh) return;
      if (lh.get(bh)) return lh.get(bh);
      const Bh = bh.replace(/FromIndex$/, ""),
        xh = bh !== Bh,
        Vh = wh.includes(Bh);
      if (!(Bh in (xh ? IDBIndex : IDBObjectStore).prototype) || !Vh && !mh.includes(Bh)) return;
      const kh = async function(hh) {
        const bh = this.transaction(hh, Vh ? "readwrite" : "readonly");
        let kh = bh.store;
        for (var Oh = arguments.length, vh = new Array(Oh > 1 ? Oh - 1 : 0), Zh = 1; Zh < Oh; Zh++) vh[Zh - 1] = arguments[Zh];
        return xh && (kh = kh.index(vh.shift())), (await Promise.all([kh[Bh](...vh), Vh && bh.done]))[0]
      };
      return lh.set(bh, kh), kh
    }
    Hh = (hh => ({
      ...hh,
      get: (bh, Bh, xh) => Ch(bh, Bh) || hh.get(bh, Bh, xh),
      has: (bh, Bh) => !!Ch(bh, Bh) || hh.has(bh, Bh)
    }))(Hh);
    const ih = "@firebase/installations",
      Yh = "0.6.4",
      Qh = 1e4,
      Lh = `w:${Yh}`,
      ph = "FIS_v2",
      dh = 36e5,
      Ih = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Jh = new kh.e("installations", "Installations", Ih);

    function Sh(hh) {
      return hh instanceof kh.i && hh.code.includes("request-failed")
    }

    function ah(hh) {
      let {
        projectId: bh
      } = hh;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${bh}/installations`
    }

    function Nh(hh) {
      return {
        token: hh.token,
        requestStatus: 2,
        expiresIn: (bh = hh.expiresIn, Number(bh.replace("s", "000"))),
        creationTime: Date.now()
      };
      var bh
    }
    async function gh(hh, bh) {
      const Bh = (await bh.json()).error;
      return Jh.create("request-failed", {
        requestName: hh,
        serverCode: Bh.code,
        serverMessage: Bh.message,
        serverStatus: Bh.status
      })
    }

    function Fh(hh) {
      let {
        apiKey: bh
      } = hh;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": bh
      })
    }

    function sh(hh, bh) {
      let {
        refreshToken: Bh
      } = bh;
      const xh = Fh(hh);
      return xh.append("Authorization", function(hh) {
        return `${ph} ${hh}`
      }(Bh)), xh
    }
    async function qh(hh) {
      const bh = await hh();
      return bh.status >= 500 && bh.status < 600 ? hh() : bh
    }

    function zh(hh) {
      return new Promise((bh => {
        setTimeout(bh, hh)
      }))
    }
    const ch = /^[cdef][\w-]{21}$/;

    function Dh() {
      try {
        const hh = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(hh), hh[0] = 112 + hh[0] % 16;
        const bh = function(hh) {
          const bh = (Bh = hh, btoa(String.fromCharCode(...Bh)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Bh;
          return bh.substr(0, 22)
        }(hh);
        return ch.test(bh) ? bh : ""
      } catch (hh) {
        return ""
      }
    }

    function jh(hh) {
      return `${hh.appName}!${hh.appId}`
    }
    const eh = new Map;

    function Gh(hh, bh) {
      const Bh = jh(hh);
      yh(Bh, bh),
        function(hh, bh) {
          const Bh = rh();
          Bh && Bh.postMessage({
            key: hh,
            fid: bh
          });
          Uh()
        }(Bh, bh)
    }

    function yh(hh, bh) {
      const Bh = eh.get(hh);
      if (Bh)
        for (const xh of Bh) xh(bh)
    }
    let Ph = null;

    function rh() {
      return !Ph && "BroadcastChannel" in self && (Ph = new BroadcastChannel("[Firebase] FID Change"), Ph.onmessage = hh => {
        yh(hh.data.key, hh.data.fid)
      }), Ph
    }

    function Uh() {
      0 === eh.size && Ph && (Ph.close(), Ph = null)
    }
    const Ah = "firebase-installations-store";
    let Mh = null;

    function Eh() {
      return Mh || (Mh = function(hh, bh) {
        let {
          blocked: Bh,
          upgrade: xh,
          blocking: Vh,
          terminated: kh
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Oh = indexedDB.open(hh, bh),
          vh = Xh(Oh);
        return xh && Oh.addEventListener("upgradeneeded", (hh => {
          xh(Xh(Oh.result), hh.oldVersion, hh.newVersion, Xh(Oh.transaction))
        })), Bh && Oh.addEventListener("blocked", (() => Bh())), vh.then((hh => {
          kh && hh.addEventListener("close", (() => kh())), Vh && hh.addEventListener("versionchange", (() => Vh()))
        })).catch((() => {})), vh
      }("firebase-installations-database", 1, {
        upgrade: (hh, bh) => {
          if (0 === bh) hh.createObjectStore(Ah)
        }
      })), Mh
    }
    async function uh(hh, bh) {
      const Bh = jh(hh),
        xh = (await Eh()).transaction(Ah, "readwrite"),
        Vh = xh.objectStore(Ah),
        kh = await Vh.get(Bh);
      return await Vh.put(bh, Bh), await xh.done, kh && kh.fid === bh.fid || Gh(hh, bh.fid), bh
    }
    async function hb(hh) {
      const bh = jh(hh),
        Bh = (await Eh()).transaction(Ah, "readwrite");
      await Bh.objectStore(Ah).delete(bh), await Bh.done
    }
    async function bb(hh, bh) {
      const Bh = jh(hh),
        xh = (await Eh()).transaction(Ah, "readwrite"),
        Vh = xh.objectStore(Ah),
        kh = await Vh.get(Bh),
        Oh = bh(kh);
      return void 0 === Oh ? await Vh.delete(Bh) : await Vh.put(Oh, Bh), await xh.done, !Oh || kh && kh.fid === Oh.fid || Gh(hh, Oh.fid), Oh
    }
    async function Bb(hh) {
      let bh;
      const Bh = await bb(hh.appConfig, (Bh => {
        const xh = function(hh) {
            const bh = hh || {
              fid: Dh(),
              registrationStatus: 0
            };
            return kb(bh)
          }(Bh),
          Vh = function(hh, bh) {
            if (0 === bh.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: bh,
                  registrationPromise: Promise.reject(Jh.create("app-offline"))
                }
              }
              const Bh = {
                  fid: bh.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                xh = async function(hh, bh) {
                  try {
                    const Bh = await async function(hh, bh) {
                      let {
                        appConfig: Bh,
                        heartbeatServiceProvider: xh
                      } = hh, {
                        fid: Vh
                      } = bh;
                      const kh = ah(Bh),
                        Oh = Fh(Bh),
                        vh = xh.getImmediate({
                          optional: !0
                        });
                      if (vh) {
                        const hh = await vh.getHeartbeatsHeader();
                        hh && Oh.append("x-firebase-client", hh)
                      }
                      const Zh = {
                          fid: Vh,
                          authVersion: ph,
                          appId: Bh.appId,
                          sdkVersion: Lh
                        },
                        Rh = {
                          method: "POST",
                          headers: Oh,
                          body: JSON.stringify(Zh)
                        },
                        nh = await qh((() => fetch(kh, Rh)));
                      if (nh.ok) {
                        const hh = await nh.json();
                        return {
                          fid: hh.fid || Vh,
                          registrationStatus: 2,
                          refreshToken: hh.refreshToken,
                          authToken: Nh(hh.authToken)
                        }
                      }
                      throw await gh("Create Installation", nh)
                    }(hh, bh);
                    return uh(hh.appConfig, Bh)
                  } catch (Bh) {
                    throw Sh(Bh) && 409 === Bh.customData.serverCode ? await hb(hh.appConfig) : await uh(hh.appConfig, {
                      fid: bh.fid,
                      registrationStatus: 0
                    }), Bh
                  }
                }(hh, Bh);
              return {
                installationEntry: Bh,
                registrationPromise: xh
              }
            }
            return 1 === bh.registrationStatus ? {
              installationEntry: bh,
              registrationPromise: xb(hh)
            } : {
              installationEntry: bh
            }
          }(hh, xh);
        return bh = Vh.registrationPromise, Vh.installationEntry
      }));
      return "" === Bh.fid ? {
        installationEntry: await bh
      } : {
        installationEntry: Bh,
        registrationPromise: bh
      }
    }
    async function xb(hh) {
      let bh = await Vb(hh.appConfig);
      for (; 1 === bh.registrationStatus;) await zh(100), bh = await Vb(hh.appConfig);
      if (0 === bh.registrationStatus) {
        const {
          installationEntry: bh,
          registrationPromise: Bh
        } = await Bb(hh);
        return Bh || bh
      }
      return bh
    }

    function Vb(hh) {
      return bb(hh, (hh => {
        if (!hh) throw Jh.create("installation-not-found");
        return kb(hh)
      }))
    }

    function kb(hh) {
      return 1 === (bh = hh).registrationStatus && bh.registrationTime + Qh < Date.now() ? {
        fid: hh.fid,
        registrationStatus: 0
      } : hh;
      var bh
    }
    async function Ob(hh, bh) {
      let {
        appConfig: Bh,
        heartbeatServiceProvider: xh
      } = hh;
      const Vh = function(hh, bh) {
          let {
            fid: Bh
          } = bh;
          return `${ah(hh)}/${Bh}/authTokens:generate`
        }(Bh, bh),
        kh = sh(Bh, bh),
        Oh = xh.getImmediate({
          optional: !0
        });
      if (Oh) {
        const hh = await Oh.getHeartbeatsHeader();
        hh && kh.append("x-firebase-client", hh)
      }
      const vh = {
          installation: {
            sdkVersion: Lh,
            appId: Bh.appId
          }
        },
        Zh = {
          method: "POST",
          headers: kh,
          body: JSON.stringify(vh)
        },
        Rh = await qh((() => fetch(Vh, Zh)));
      if (Rh.ok) {
        return Nh(await Rh.json())
      }
      throw await gh("Generate Auth Token", Rh)
    }
    async function vb(hh) {
      let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xh = await bb(hh.appConfig, (xh => {
        if (!Rb(xh)) throw Jh.create("not-registered");
        const Vh = xh.authToken;
        if (!Bh && function(hh) {
            return 2 === hh.requestStatus && ! function(hh) {
              const bh = Date.now();
              return bh < hh.creationTime || hh.creationTime + hh.expiresIn < bh + dh
            }(hh)
          }(Vh)) return xh;
        if (1 === Vh.requestStatus) return bh = async function(hh, bh) {
          let Bh = await Zb(hh.appConfig);
          for (; 1 === Bh.authToken.requestStatus;) await zh(100), Bh = await Zb(hh.appConfig);
          const xh = Bh.authToken;
          return 0 === xh.requestStatus ? vb(hh, bh) : xh
        }(hh, Bh), xh;
        {
          if (!navigator.onLine) throw Jh.create("app-offline");
          const Bh = function(hh) {
            const bh = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, hh), {
              authToken: bh
            })
          }(xh);
          return bh = async function(hh, bh) {
            try {
              const Bh = await Ob(hh, bh),
                xh = Object.assign(Object.assign({}, bh), {
                  authToken: Bh
                });
              return await uh(hh.appConfig, xh), Bh
            } catch (Bh) {
              if (!Sh(Bh) || 401 !== Bh.customData.serverCode && 404 !== Bh.customData.serverCode) {
                const Bh = Object.assign(Object.assign({}, bh), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await uh(hh.appConfig, Bh)
              } else await hb(hh.appConfig);
              throw Bh
            }
          }(hh, Bh), Bh
        }
      }));
      return bh ? await bh : xh.authToken
    }

    function Zb(hh) {
      return bb(hh, (hh => {
        if (!Rb(hh)) throw Jh.create("not-registered");
        const bh = hh.authToken;
        return 1 === (Bh = bh).requestStatus && Bh.requestTime + Qh < Date.now() ? Object.assign(Object.assign({}, hh), {
          authToken: {
            requestStatus: 0
          }
        }) : hh;
        var Bh
      }))
    }

    function Rb(hh) {
      return void 0 !== hh && 2 === hh.registrationStatus
    }
    async function nb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bh = hh;
      await async function(hh) {
        const {
          registrationPromise: bh
        } = await Bb(hh);
        bh && await bh
      }(Bh);
      return (await vb(Bh, bh)).token
    }

    function ob(hh) {
      return Jh.create("missing-app-config-values", {
        valueName: hh
      })
    }
    const Wb = "installations",
      Tb = hh => {
        const bh = hh.getProvider("app").getImmediate(),
          Bh = function(hh) {
            if (!hh || !hh.options) throw ob("App Configuration");
            if (!hh.name) throw ob("App Name");
            const bh = ["projectId", "apiKey", "appId"];
            for (const Bh of bh)
              if (!hh.options[Bh]) throw ob(Bh);
            return {
              appName: hh.name,
              projectId: hh.options.projectId,
              apiKey: hh.options.apiKey,
              appId: hh.options.appId
            }
          }(bh);
        return {
          app: bh,
          appConfig: Bh,
          heartbeatServiceProvider: (0, xh.D)(bh, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Hb = hh => {
        const bh = hh.getProvider("app").getImmediate(),
          Bh = (0, xh.D)(bh, Wb).getImmediate();
        return {
          getId: () => async function(hh) {
            const bh = hh,
              {
                installationEntry: Bh,
                registrationPromise: xh
              } = await Bb(bh);
            return xh ? xh.catch(console.error) : vb(bh).catch(console.error), Bh.fid
          }(Bh),
          getToken: hh => nb(Bh, hh)
        }
      };
    (0, xh.G)(new Oh.g(Wb, Tb, "PUBLIC")), (0, xh.G)(new Oh.g("installations-internal", Hb, "PRIVATE")), (0, xh.W)(ih, Yh), (0, xh.W)(ih, Yh, "esm2017");
    const tb = "analytics",
      fb = "https://www.googletagmanager.com/gtag/js",
      Xb = new Vh.f("@firebase/analytics"),
      Kb = {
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
      mb = new kh.e("analytics", "Analytics", Kb);

    function wb(hh) {
      if (!hh.startsWith(fb)) {
        const bh = mb.create("invalid-gtag-resource", {
          gtagURL: hh
        });
        return Xb.warn(bh.message), ""
      }
      return hh
    }

    function lb(hh) {
      return Promise.all(hh.map((hh => hh.catch((hh => hh)))))
    }

    function Cb(hh, bh) {
      const Bh = function(hh, bh) {
          let Bh;
          return window.trustedTypes && (Bh = window.trustedTypes.createPolicy(hh, bh)), Bh
        }("firebase-js-sdk-policy", {
          createScriptURL: wb
        }),
        xh = document.createElement("script"),
        Vh = `${fb}?l=${hh}&id=${bh}`;
      xh.src = Bh ? null === Bh || void 0 === Bh ? void 0 : Bh.createScriptURL(Vh) : Vh, xh.async = !0, document.head.appendChild(xh)
    }

    function ib(hh, bh, Bh, xh) {
      return async function(Vh) {
        try {
          for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
          if ("event" === Vh) {
            const [xh, Vh] = Oh;
            await async function(hh, bh, Bh, xh, Vh) {
              try {
                let kh = [];
                if (Vh && Vh.send_to) {
                  let hh = Vh.send_to;
                  Array.isArray(hh) || (hh = [hh]);
                  const xh = await lb(Bh);
                  for (const Bh of hh) {
                    const hh = xh.find((hh => hh.measurementId === Bh)),
                      Vh = hh && bh[hh.appId];
                    if (!Vh) {
                      kh = [];
                      break
                    }
                    kh.push(Vh)
                  }
                }
                0 === kh.length && (kh = Object.values(bh)), await Promise.all(kh), hh("event", xh, Vh || {})
              } catch (kh) {
                Xb.error(kh)
              }
            }(hh, bh, Bh, xh, Vh)
          } else if ("config" === Vh) {
            const [Vh, kh] = Oh;
            await async function(hh, bh, Bh, xh, Vh, kh) {
              const Oh = xh[Vh];
              try {
                if (Oh) await bh[Oh];
                else {
                  const hh = (await lb(Bh)).find((hh => hh.measurementId === Vh));
                  hh && await bh[hh.appId]
                }
              } catch (vh) {
                Xb.error(vh)
              }
              hh("config", Vh, kh)
            }(hh, bh, Bh, xh, Vh, kh)
          } else if ("consent" === Vh) {
            const [bh] = Oh;
            hh("consent", "update", bh)
          } else if ("get" === Vh) {
            const [bh, Bh, xh] = Oh;
            hh("get", bh, Bh, xh)
          } else if ("set" === Vh) {
            const [bh] = Oh;
            hh("set", bh)
          } else hh(Vh, ...Oh)
        } catch (Zh) {
          Xb.error(Zh)
        }
      }
    }
    const Yb = new class {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = hh, this.intervalMillis = bh
      }
      getThrottleMetadata(hh) {
        return this.throttleMetadata[hh]
      }
      setThrottleMetadata(hh, bh) {
        this.throttleMetadata[hh] = bh
      }
      deleteThrottleMetadata(hh) {
        delete this.throttleMetadata[hh]
      }
    };

    function Qb(hh) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": hh
      })
    }
    async function Lb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb,
        Bh = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: xh,
        apiKey: Vh,
        measurementId: kh
      } = hh.options;
      if (!xh) throw mb.create("no-app-id");
      if (!Vh) {
        if (kh) return {
          measurementId: kh,
          appId: xh
        };
        throw mb.create("no-api-key")
      }
      const Oh = bh.getThrottleMetadata(xh) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        vh = new db;
      return setTimeout((async () => {
        vh.abort()
      }), void 0 !== Bh ? Bh : 6e4), pb({
        appId: xh,
        apiKey: Vh,
        measurementId: kh
      }, Oh, vh, bh)
    }
    async function pb(hh, bh, Bh) {
      let {
        throttleEndTimeMillis: xh,
        backoffCount: Vh
      } = bh, Oh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yb;
      var vh;
      const {
        appId: Zh,
        measurementId: Rh
      } = hh;
      try {
        await
        function(hh, bh) {
          return new Promise(((Bh, xh) => {
            const Vh = Math.max(bh - Date.now(), 0),
              kh = setTimeout(Bh, Vh);
            hh.addEventListener((() => {
              clearTimeout(kh), xh(mb.create("fetch-throttle", {
                throttleEndTimeMillis: bh
              }))
            }))
          }))
        }(Bh, xh)
      } catch (nh) {
        if (Rh) return Xb.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Rh} provided in the "measurementId" field in the local Firebase config. [${null===nh||void 0===nh?void 0:nh.message}]`), {
          appId: Zh,
          measurementId: Rh
        };
        throw nh
      }
      try {
        const bh = await async function(hh) {
          var bh;
          const {
            appId: Bh,
            apiKey: xh
          } = hh, Vh = {
            method: "GET",
            headers: Qb(xh)
          }, kh = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Bh), Oh = await fetch(kh, Vh);
          if (200 !== Oh.status && 304 !== Oh.status) {
            let hh = "";
            try {
              const Bh = await Oh.json();
              (null === (bh = Bh.error) || void 0 === bh ? void 0 : bh.message) && (hh = Bh.error.message)
            } catch (vh) {}
            throw mb.create("config-fetch-failed", {
              httpStatus: Oh.status,
              responseMessage: hh
            })
          }
          return Oh.json()
        }(hh);
        return Oh.deleteThrottleMetadata(Zh), bh
      } catch (nh) {
        const bh = nh;
        if (! function(hh) {
            if (!(hh instanceof kh.i) || !hh.customData) return !1;
            const bh = Number(hh.customData.httpStatus);
            return 429 === bh || 500 === bh || 503 === bh || 504 === bh
          }(bh)) {
          if (Oh.deleteThrottleMetadata(Zh), Rh) return Xb.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Rh} provided in the "measurementId" field in the local Firebase config. [${null===bh||void 0===bh?void 0:bh.message}]`), {
            appId: Zh,
            measurementId: Rh
          };
          throw nh
        }
        const xh = 503 === Number(null === (vh = null === bh || void 0 === bh ? void 0 : bh.customData) || void 0 === vh ? void 0 : vh.httpStatus) ? (0, kh.x)(Vh, Oh.intervalMillis, 30) : (0, kh.x)(Vh, Oh.intervalMillis),
          oh = {
            throttleEndTimeMillis: Date.now() + xh,
            backoffCount: Vh + 1
          };
        return Oh.setThrottleMetadata(Zh, oh), Xb.debug(`Calling attemptFetch again in ${xh} millis`), pb(hh, oh, Bh, Oh)
      }
    }
    class db {
      constructor() {
        this.listeners = []
      }
      addEventListener(hh) {
        this.listeners.push(hh)
      }
      abort() {
        this.listeners.forEach((hh => hh()))
      }
    }
    let Ib, Jb;

    function Sb(hh) {
      Jb = hh
    }

    function ab(hh) {
      Ib = hh
    }
    async function Nb(hh, bh, Bh, xh, Vh, Oh, vh) {
      var Zh;
      const Rh = Lb(hh);
      Rh.then((bh => {
        Bh[bh.measurementId] = bh.appId, hh.options.measurementId && bh.measurementId !== hh.options.measurementId && Xb.warn(`The measurement ID in the local Firebase config (${hh.options.measurementId}) does not match the measurement ID fetched from the server (${bh.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((hh => Xb.error(hh))), bh.push(Rh);
      const nh = async function() {
        if (!(0, kh.bb)()) return Xb.warn(mb.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, kh.mb)()
        } catch (hh) {
          return Xb.warn(mb.create("indexeddb-unavailable", {
            errorInfo: null === hh || void 0 === hh ? void 0 : hh.toString()
          }).message), !1
        }
        return !0
      }().then((hh => hh ? xh.getId() : void 0)), [oh, Wh] = await Promise.all([Rh, nh]);
      (function(hh) {
        const bh = window.document.getElementsByTagName("script");
        for (const Bh of Object.values(bh))
          if (Bh.src && Bh.src.includes(fb) && Bh.src.includes(hh)) return Bh;
        return null
      })(Oh) || Cb(Oh, oh.measurementId), Jb && (Vh("consent", "default", Jb), Sb(void 0)), Vh("js", new Date);
      const Th = null !== (Zh = null === vh || void 0 === vh ? void 0 : vh.config) && void 0 !== Zh ? Zh : {};
      return Th.origin = "firebase", Th.update = !0, null != Wh && (Th.firebase_id = Wh), Vh("config", oh.measurementId, Th), Ib && (Vh("set", Ib), ab(void 0)), oh.measurementId
    }
    class gb {
      constructor(hh) {
        this.app = hh
      }
      _delete() {
        return delete Fb[this.app.options.appId], Promise.resolve()
      }
    }
    let Fb = {},
      sb = [];
    const qb = {};
    let zb, cb, Db = "dataLayer",
      jb = "gtag",
      eb = !1;

    function Gb(hh) {
      if (eb) throw mb.create("already-initialized");
      hh.dataLayerName && (Db = hh.dataLayerName), hh.gtagName && (jb = hh.gtagName)
    }

    function yb(hh, bh, Bh) {
      ! function() {
        const hh = [];
        if ((0, kh.T)() && hh.push("This is a browser extension environment."), (0, kh.m)() || hh.push("Cookies are not available."), hh.length > 0) {
          const bh = hh.map(((hh, bh) => `(${bh+1}) ${hh}`)).join(" "),
            Bh = mb.create("invalid-analytics-context", {
              errorInfo: bh
            });
          Xb.warn(Bh.message)
        }
      }();
      const xh = hh.options.appId;
      if (!xh) throw mb.create("no-app-id");
      if (!hh.options.apiKey) {
        if (!hh.options.measurementId) throw mb.create("no-api-key");
        Xb.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${hh.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Fb[xh]) throw mb.create("already-exists", {
        id: xh
      });
      if (!eb) {
        ! function(hh) {
          let bh = [];
          Array.isArray(window[hh]) ? bh = window[hh] : window[hh] = bh
        }(Db);
        const {
          wrappedGtag: hh,
          gtagCore: bh
        } = function(hh, bh, Bh, xh, Vh) {
          let kh = function() {
            for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
            window[xh].push(arguments)
          };
          return window[Vh] && "function" === typeof window[Vh] && (kh = window[Vh]), window[Vh] = ib(kh, hh, bh, Bh), {
            gtagCore: kh,
            wrappedGtag: window[Vh]
          }
        }(Fb, sb, qb, Db, jb);
        cb = hh, zb = bh, eb = !0
      }
      Fb[xh] = Nb(hh, sb, qb, bh, zb, Db, Bh);
      return new gb(hh)
    }

    function Pb() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.P)();
      hh = (0, kh.P)(hh);
      const bh = (0, xh.D)(hh, tb);
      return bh.isInitialized() ? bh.getImmediate() : rb(hh)
    }

    function rb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bh = (0, xh.D)(hh, tb);
      if (Bh.isInitialized()) {
        const hh = Bh.getImmediate();
        if ((0, kh.D)(bh, Bh.getOptions())) return hh;
        throw mb.create("already-initialized")
      }
      return Bh.initialize({
        options: bh
      })
    }
    async function Ub() {
      if ((0, kh.T)()) return !1;
      if (!(0, kh.m)()) return !1;
      if (!(0, kh.bb)()) return !1;
      try {
        return await (0, kh.mb)()
      } catch (hh) {
        return !1
      }
    }

    function Ab(hh, bh, Bh) {
      hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
        if (xh && xh.global) return hh("set", {
          screen_name: Bh
        }), Promise.resolve();
        hh("config", await bh, {
          update: !0,
          screen_name: Bh
        })
      }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
    }
    async function Mb(hh) {
      return hh = (0, kh.P)(hh), async function(hh, bh) {
        const Bh = await bh;
        return new Promise(((bh, xh) => {
          hh("get", Bh, "client_id", (hh => {
            hh || xh(mb.create("no-client-id")), bh(hh)
          }))
        }))
      }(cb, Fb[hh.app.options.appId])
    }

    function Eb(hh, bh, Bh) {
      hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
        if (xh && xh.global) return hh("set", {
          user_id: Bh
        }), Promise.resolve();
        hh("config", await bh, {
          update: !0,
          user_id: Bh
        })
      }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
    }

    function ub(hh, bh, Bh) {
      hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
        if (xh && xh.global) {
          const bh = {};
          for (const hh of Object.keys(Bh)) bh[`user_properties.${hh}`] = Bh[hh];
          return hh("set", bh), Promise.resolve()
        }
        hh("config", await bh, {
          update: !0,
          user_properties: Bh
        })
      }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
    }

    function hB(hh, bh) {
      hh = (0, kh.P)(hh), async function(hh, bh) {
        const Bh = await hh;
        window[`ga-disable-${Bh}`] = !bh
      }(Fb[hh.app.options.appId], bh).catch((hh => Xb.error(hh)))
    }

    function bB(hh) {
      cb ? cb("set", hh) : ab(hh)
    }

    function BB(hh, bh, Bh, xh) {
      hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh, Vh) {
        if (Vh && Vh.global) hh("event", Bh, xh);
        else {
          const Vh = await bh;
          hh("event", Bh, Object.assign(Object.assign({}, xh), {
            send_to: Vh
          }))
        }
      }(cb, Fb[hh.app.options.appId], bh, Bh, xh).catch((hh => Xb.error(hh)))
    }

    function xB(hh) {
      cb ? cb("consent", "update", hh) : Sb(hh)
    }
    const VB = "@firebase/analytics",
      kB = "0.10.0";
    (0, xh.G)(new Oh.g(tb, ((hh, bh) => {
      let {
        options: Bh
      } = bh;
      return yb(hh.getProvider("app").getImmediate(), hh.getProvider("installations-internal").getImmediate(), Bh)
    }), "PUBLIC")), (0, xh.G)(new Oh.g("analytics-internal", (function(hh) {
      try {
        const bh = hh.getProvider(tb).getImmediate();
        return {
          logEvent: (hh, Bh, xh) => BB(bh, hh, Bh, xh)
        }
      } catch (bh) {
        throw mb.create("interop-component-reg-failed", {
          reason: bh
        })
      }
    }), "PRIVATE")), (0, xh.W)(VB, kB), (0, xh.W)(VB, kB, "esm2017")
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);