/*! For license information please see emduab.348.1ecc7068.chunk.js.LICENSE.txt */
export const id = 348;
export const ids = [348];
export const modules = {
  44892: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      getAnalytics: () => Pa,
      getGoogleAnalyticsClientId: () => za,
      initializeAnalytics: () => Ia,
      isSupported: () => Za,
      logEvent: () => La,
      setAnalyticsCollectionEnabled: () => Ya,
      setConsent: () => Ga,
      setCurrentScreen: () => xa,
      setDefaultEventParameters: () => Na,
      setUserId: () => Ba,
      setUserProperties: () => ua,
      settings: () => la
    });
    var EU = aU(44868),
      cU = aU(44887),
      XU = aU(44879),
      dU = aU(44877);
    let HU, sU;
    const hU = new WeakMap,
      DU = new WeakMap,
      vU = new WeakMap,
      AU = new WeakMap,
      nU = new WeakMap;

    function MU(UU) {
      const pU = new Promise(((pU, aU) => {
        const EU = () => {
            UU.removeEventListener("success", cU), UU.removeEventListener("error", XU)
          },
          cU = () => {
            pU(CU(UU.result)), EU()
          },
          XU = () => {
            aU(UU.error), EU()
          };
        UU.addEventListener("success", cU), UU.addEventListener("error", XU)
      }));
      return pU.then((pU => {
        pU instanceof IDBCursor && hU.set(pU, UU)
      })).catch((() => {})), nU.set(pU, UU), pU
    }

    function KU(UU) {
      if (DU.has(UU)) return;
      const pU = new Promise(((pU, aU) => {
        const EU = () => {
            UU.removeEventListener("complete", cU), UU.removeEventListener("error", XU), UU.removeEventListener("abort", XU)
          },
          cU = () => {
            pU(), EU()
          },
          XU = () => {
            aU(UU.error || new DOMException("AbortError", "AbortError")), EU()
          };
        UU.addEventListener("complete", cU), UU.addEventListener("error", XU), UU.addEventListener("abort", XU)
      }));
      DU.set(UU, pU)
    }
    let VU = {
      get(UU, pU, aU) {
        if (UU instanceof IDBTransaction) {
          if ("done" === pU) return DU.get(UU);
          if ("objectStoreNames" === pU) return UU.objectStoreNames || vU.get(UU);
          if ("store" === pU) return aU.objectStoreNames[1] ? void 0 : aU.objectStore(aU.objectStoreNames[0])
        }
        return CU(UU[pU])
      },
      set: (UU, pU, aU) => (UU[pU] = aU, !0),
      has: (UU, pU) => UU instanceof IDBTransaction && ("done" === pU || "store" === pU) || pU in UU
    };

    function bU(UU) {
      return "function" === typeof UU ? (pU = UU) !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (sU || (sU = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(pU) ? function() {
        for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
        return pU.apply(rU(this), aU), CU(hU.get(this))
      } : function() {
        for (var UU = arguments.length, aU = new Array(UU), EU = 0; EU < UU; EU++) aU[EU] = arguments[EU];
        return CU(pU.apply(rU(this), aU))
      } : function(UU) {
        for (var aU = arguments.length, EU = new Array(aU > 1 ? aU - 1 : 0), cU = 1; cU < aU; cU++) EU[cU - 1] = arguments[cU];
        const XU = pU.call(rU(this), UU, ...EU);
        return vU.set(XU, UU.sort ? UU.sort() : [UU]), CU(XU)
      } : (UU instanceof IDBTransaction && KU(UU), aU = UU, (HU || (HU = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((UU => aU instanceof UU)) ? new Proxy(UU, VU) : UU);
      var pU, aU
    }

    function CU(UU) {
      if (UU instanceof IDBRequest) return MU(UU);
      if (AU.has(UU)) return AU.get(UU);
      const pU = bU(UU);
      return pU !== UU && (AU.set(UU, pU), nU.set(pU, UU)), pU
    }
    const rU = UU => nU.get(UU);

    function TU(UU, pU) {
      let {
        blocked: aU,
        upgrade: EU,
        blocking: cU,
        terminated: XU
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dU = indexedDB.open(UU, pU),
        HU = CU(dU);
      return EU && dU.addEventListener("upgradeneeded", (UU => {
        EU(CU(dU.result), UU.oldVersion, UU.newVersion, CU(dU.transaction))
      })), aU && dU.addEventListener("blocked", (() => aU())), HU.then((UU => {
        XU && UU.addEventListener("close", (() => XU())), cU && UU.addEventListener("versionchange", (() => cU()))
      })).catch((() => {})), HU
    }
    const fU = ["get", "getKey", "getAll", "getAllKeys", "count"],
      WU = ["put", "add", "delete", "clear"],
      qU = new Map;

    function lU(UU, pU) {
      if (!(UU instanceof IDBDatabase) || pU in UU || "string" !== typeof pU) return;
      if (qU.get(pU)) return qU.get(pU);
      const aU = pU.replace(/FromIndex$/, ""),
        EU = pU !== aU,
        cU = WU.includes(aU);
      if (!(aU in (EU ? IDBIndex : IDBObjectStore).prototype) || !cU && !fU.includes(aU)) return;
      const XU = async function(UU) {
        const pU = this.transaction(UU, cU ? "readwrite" : "readonly");
        let XU = pU.store;
        for (var dU = arguments.length, HU = new Array(dU > 1 ? dU - 1 : 0), sU = 1; sU < dU; sU++) HU[sU - 1] = arguments[sU];
        return EU && (XU = XU.index(HU.shift())), (await Promise.all([XU[aU](...HU), cU && pU.done]))[0]
      };
      return qU.set(pU, XU), XU
    }
    VU = (UU => ({
      ...UU,
      get: (pU, aU, EU) => lU(pU, aU) || UU.get(pU, aU, EU),
      has: (pU, aU) => !!lU(pU, aU) || UU.has(pU, aU)
    }))(VU);
    const RU = "@firebase/installations",
      FU = "0.6.4",
      PU = `w:${FU}`,
      IU = "FIS_v2",
      ZU = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      xU = new XU.e("installations", "Installations", ZU);

    function zU(UU) {
      return UU instanceof XU.g && UU.code.includes("request-failed")
    }

    function BU(UU) {
      let {
        projectId: pU
      } = UU;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${pU}/installations`
    }

    function uU(UU) {
      return {
        token: UU.token,
        requestStatus: 2,
        expiresIn: (pU = UU.expiresIn, Number(pU.replace("s", "000"))),
        creationTime: Date.now()
      };
      var pU
    }
    async function YU(UU, pU) {
      const aU = (await pU.json()).error;
      return xU.create("request-failed", {
        requestName: UU,
        serverCode: aU.code,
        serverMessage: aU.message,
        serverStatus: aU.status
      })
    }

    function NU(UU) {
      let {
        apiKey: pU
      } = UU;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": pU
      })
    }

    function LU(UU, pU) {
      let {
        refreshToken: aU
      } = pU;
      const EU = NU(UU);
      return EU.append("Authorization", SU(aU)), EU
    }
    async function GU(UU) {
      const pU = await UU();
      return pU.status >= 500 && pU.status < 600 ? UU() : pU
    }

    function SU(UU) {
      return `${IU} ${UU}`
    }
    async function iU(UU, pU) {
      let {
        appConfig: aU,
        heartbeatServiceProvider: EU
      } = UU, {
        fid: cU
      } = pU;
      const XU = BU(aU),
        dU = NU(aU),
        HU = EU.getImmediate({
          optional: !0
        });
      if (HU) {
        const UU = await HU.getHeartbeatsHeader();
        UU && dU.append("x-firebase-client", UU)
      }
      const sU = {
          fid: cU,
          authVersion: IU,
          appId: aU.appId,
          sdkVersion: PU
        },
        hU = {
          method: "POST",
          headers: dU,
          body: JSON.stringify(sU)
        },
        DU = await GU((() => fetch(XU, hU)));
      if (DU.ok) {
        const UU = await DU.json();
        return {
          fid: UU.fid || cU,
          registrationStatus: 2,
          refreshToken: UU.refreshToken,
          authToken: uU(UU.authToken)
        }
      }
      throw await YU("Create Installation", DU)
    }

    function jU(UU) {
      return new Promise((pU => {
        setTimeout(pU, UU)
      }))
    }
    const eU = /^[cdef][\w-]{21}$/;

    function QU() {
      try {
        const UU = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(UU), UU[0] = 112 + UU[0] % 16;
        const pU = tU(UU);
        return eU.test(pU) ? pU : ""
      } catch (UU) {
        return ""
      }
    }

    function tU(UU) {
      var pU;
      return (pU = UU, btoa(String.fromCharCode(...pU)).replace(/\+/g, "-").replace(/\//g, "_")).substr(0, 22)
    }

    function JU(UU) {
      return `${UU.appName}!${UU.appId}`
    }
    const yU = new Map;

    function kU(UU, pU) {
      const aU = JU(UU);
      oU(aU, pU), gU(aU, pU)
    }

    function oU(UU, pU) {
      const aU = yU.get(UU);
      if (aU)
        for (const EU of aU) EU(pU)
    }

    function gU(UU, pU) {
      const aU = wU();
      aU && aU.postMessage({
        key: UU,
        fid: pU
      }), OU()
    }
    let mU = null;

    function wU() {
      return !mU && "BroadcastChannel" in self && (mU = new BroadcastChannel("[Firebase] FID Change"), mU.onmessage = UU => {
        oU(UU.data.key, UU.data.fid)
      }), mU
    }

    function OU() {
      0 === yU.size && mU && (mU.close(), mU = null)
    }
    const Up = "firebase-installations-store";
    let pp = null;

    function ap() {
      return pp || (pp = TU("firebase-installations-database", 1, {
        upgrade: (UU, pU) => {
          if (0 === pU) UU.createObjectStore(Up)
        }
      })), pp
    }
    async function Ep(UU, pU) {
      const aU = JU(UU),
        EU = (await ap()).transaction(Up, "readwrite"),
        cU = EU.objectStore(Up),
        XU = await cU.get(aU);
      return await cU.put(pU, aU), await EU.done, XU && XU.fid === pU.fid || kU(UU, pU.fid), pU
    }
    async function cp(UU) {
      const pU = JU(UU),
        aU = (await ap()).transaction(Up, "readwrite");
      await aU.objectStore(Up).delete(pU), await aU.done
    }
    async function Xp(UU, pU) {
      const aU = JU(UU),
        EU = (await ap()).transaction(Up, "readwrite"),
        cU = EU.objectStore(Up),
        XU = await cU.get(aU),
        dU = pU(XU);
      return void 0 === dU ? await cU.delete(aU) : await cU.put(dU, aU), await EU.done, !dU || XU && XU.fid === dU.fid || kU(UU, dU.fid), dU
    }
    async function dp(UU) {
      let pU;
      const aU = await Xp(UU.appConfig, (aU => {
        const EU = Hp(aU),
          cU = sp(UU, EU);
        return pU = cU.registrationPromise, cU.installationEntry
      }));
      return "" === aU.fid ? {
        installationEntry: await pU
      } : {
        installationEntry: aU,
        registrationPromise: pU
      }
    }

    function Hp(UU) {
      return Ap(UU || {
        fid: QU(),
        registrationStatus: 0
      })
    }

    function sp(UU, pU) {
      if (0 === pU.registrationStatus) {
        if (!navigator.onLine) {
          return {
            installationEntry: pU,
            registrationPromise: Promise.reject(xU.create("app-offline"))
          }
        }
        const aU = {
          fid: pU.fid,
          registrationStatus: 1,
          registrationTime: Date.now()
        };
        return {
          installationEntry: aU,
          registrationPromise: hp(UU, aU)
        }
      }
      return 1 === pU.registrationStatus ? {
        installationEntry: pU,
        registrationPromise: Dp(UU)
      } : {
        installationEntry: pU
      }
    }
    async function hp(UU, pU) {
      try {
        const aU = await iU(UU, pU);
        return Ep(UU.appConfig, aU)
      } catch (aU) {
        throw zU(aU) && 409 === aU.customData.serverCode ? await cp(UU.appConfig) : await Ep(UU.appConfig, {
          fid: pU.fid,
          registrationStatus: 0
        }), aU
      }
    }
    async function Dp(UU) {
      let pU = await vp(UU.appConfig);
      for (; 1 === pU.registrationStatus;) await jU(100), pU = await vp(UU.appConfig);
      if (0 === pU.registrationStatus) {
        const {
          installationEntry: pU,
          registrationPromise: aU
        } = await dp(UU);
        return aU || pU
      }
      return pU
    }

    function vp(UU) {
      return Xp(UU, (UU => {
        if (!UU) throw xU.create("installation-not-found");
        return Ap(UU)
      }))
    }

    function Ap(UU) {
      return 1 === (pU = UU).registrationStatus && pU.registrationTime + 1e4 < Date.now() ? {
        fid: UU.fid,
        registrationStatus: 0
      } : UU;
      var pU
    }
    async function np(UU, pU) {
      let {
        appConfig: aU,
        heartbeatServiceProvider: EU
      } = UU;
      const cU = Mp(aU, pU),
        XU = LU(aU, pU),
        dU = EU.getImmediate({
          optional: !0
        });
      if (dU) {
        const UU = await dU.getHeartbeatsHeader();
        UU && XU.append("x-firebase-client", UU)
      }
      const HU = {
          installation: {
            sdkVersion: PU,
            appId: aU.appId
          }
        },
        sU = {
          method: "POST",
          headers: XU,
          body: JSON.stringify(HU)
        },
        hU = await GU((() => fetch(cU, sU)));
      if (hU.ok) {
        return uU(await hU.json())
      }
      throw await YU("Generate Auth Token", hU)
    }

    function Mp(UU, pU) {
      let {
        fid: aU
      } = pU;
      return `${BU(UU)}/${aU}/authTokens:generate`
    }
    async function Kp(UU) {
      let pU, aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const EU = await Xp(UU.appConfig, (EU => {
        if (!rp(EU)) throw xU.create("not-registered");
        const cU = EU.authToken;
        if (!aU && Tp(cU)) return EU;
        if (1 === cU.requestStatus) return pU = Vp(UU, aU), EU;
        {
          if (!navigator.onLine) throw xU.create("app-offline");
          const aU = Wp(EU);
          return pU = Cp(UU, aU), aU
        }
      }));
      return pU ? await pU : EU.authToken
    }
    async function Vp(UU, pU) {
      let aU = await bp(UU.appConfig);
      for (; 1 === aU.authToken.requestStatus;) await jU(100), aU = await bp(UU.appConfig);
      const EU = aU.authToken;
      return 0 === EU.requestStatus ? Kp(UU, pU) : EU
    }

    function bp(UU) {
      return Xp(UU, (UU => {
        if (!rp(UU)) throw xU.create("not-registered");
        const pU = UU.authToken;
        return 1 === (aU = pU).requestStatus && aU.requestTime + 1e4 < Date.now() ? Object.assign(Object.assign({}, UU), {
          authToken: {
            requestStatus: 0
          }
        }) : UU;
        var aU
      }))
    }
    async function Cp(UU, pU) {
      try {
        const aU = await np(UU, pU),
          EU = Object.assign(Object.assign({}, pU), {
            authToken: aU
          });
        return await Ep(UU.appConfig, EU), aU
      } catch (aU) {
        if (!zU(aU) || 401 !== aU.customData.serverCode && 404 !== aU.customData.serverCode) {
          const aU = Object.assign(Object.assign({}, pU), {
            authToken: {
              requestStatus: 0
            }
          });
          await Ep(UU.appConfig, aU)
        } else await cp(UU.appConfig);
        throw aU
      }
    }

    function rp(UU) {
      return void 0 !== UU && 2 === UU.registrationStatus
    }

    function Tp(UU) {
      return 2 === UU.requestStatus && !fp(UU)
    }

    function fp(UU) {
      const pU = Date.now();
      return pU < UU.creationTime || UU.creationTime + UU.expiresIn < pU + 36e5
    }

    function Wp(UU) {
      const pU = {
        requestStatus: 1,
        requestTime: Date.now()
      };
      return Object.assign(Object.assign({}, UU), {
        authToken: pU
      })
    }
    async function qp(UU) {
      const pU = UU,
        {
          installationEntry: aU,
          registrationPromise: EU
        } = await dp(pU);
      return EU ? EU.catch(console.error) : Kp(pU).catch(console.error), aU.fid
    }
    async function lp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aU = UU;
      await Rp(aU);
      return (await Kp(aU, pU)).token
    }
    async function Rp(UU) {
      const {
        registrationPromise: pU
      } = await dp(UU);
      pU && await pU
    }

    function Fp(UU) {
      if (!UU || !UU.options) throw Pp("App Configuration");
      if (!UU.name) throw Pp("App Name");
      const pU = ["projectId", "apiKey", "appId"];
      for (const aU of pU)
        if (!UU.options[aU]) throw Pp(aU);
      return {
        appName: UU.name,
        projectId: UU.options.projectId,
        apiKey: UU.options.apiKey,
        appId: UU.options.appId
      }
    }

    function Pp(UU) {
      return xU.create("missing-app-config-values", {
        valueName: UU
      })
    }
    const Ip = "installations",
      Zp = UU => {
        const pU = UU.getProvider("app").getImmediate();
        return {
          app: pU,
          appConfig: Fp(pU),
          heartbeatServiceProvider: (0, EU.y)(pU, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      xp = UU => {
        const pU = UU.getProvider("app").getImmediate(),
          aU = (0, EU.y)(pU, Ip).getImmediate();
        return {
          getId: () => qp(aU),
          getToken: UU => lp(aU, UU)
        }
      };
    (0, EU.A)(new dU.e(Ip, Zp, "PUBLIC")), (0, EU.A)(new dU.e("installations-internal", xp, "PRIVATE")), (0, EU.P)(RU, FU), (0, EU.P)(RU, FU, "esm2017");
    const zp = "analytics",
      Bp = "https://www.googletagmanager.com/gtag/js",
      Yp = new cU.f("@firebase/analytics"),
      Np = {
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
      Lp = new XU.e("analytics", "Analytics", Np);

    function Gp(UU) {
      if (!UU.startsWith(Bp)) {
        const pU = Lp.create("invalid-gtag-resource", {
          gtagURL: UU
        });
        return Yp.warn(pU.message), ""
      }
      return UU
    }

    function Sp(UU) {
      return Promise.all(UU.map((UU => UU.catch((UU => UU)))))
    }

    function ip(UU, pU) {
      let aU;
      return window.trustedTypes && (aU = window.trustedTypes.createPolicy(UU, pU)), aU
    }

    function jp(UU, pU) {
      const aU = ip("firebase-js-sdk-policy", {
          createScriptURL: Gp
        }),
        EU = document.createElement("script"),
        cU = `${Bp}?l=${UU}&id=${pU}`;
      EU.src = aU ? null === aU || void 0 === aU ? void 0 : aU.createScriptURL(cU) : cU, EU.async = !0, document.head.appendChild(EU)
    }

    function ep(UU) {
      let pU = [];
      return Array.isArray(window[UU]) ? pU = window[UU] : window[UU] = pU, pU
    }
    async function Qp(UU, pU, aU, EU, cU, XU) {
      const dU = EU[cU];
      try {
        if (dU) await pU[dU];
        else {
          const UU = (await Sp(aU)).find((UU => UU.measurementId === cU));
          UU && await pU[UU.appId]
        }
      } catch (HU) {
        Yp.error(HU)
      }
      UU("config", cU, XU)
    }
    async function tp(UU, pU, aU, EU, cU) {
      try {
        let XU = [];
        if (cU && cU.send_to) {
          let UU = cU.send_to;
          Array.isArray(UU) || (UU = [UU]);
          const EU = await Sp(aU);
          for (const aU of UU) {
            const UU = EU.find((UU => UU.measurementId === aU)),
              cU = UU && pU[UU.appId];
            if (!cU) {
              XU = [];
              break
            }
            XU.push(cU)
          }
        }
        0 === XU.length && (XU = Object.values(pU)), await Promise.all(XU), UU("event", EU, cU || {})
      } catch (XU) {
        Yp.error(XU)
      }
    }

    function Jp(UU, pU, aU, EU) {
      return async function(cU) {
        try {
          for (var XU = arguments.length, dU = new Array(XU > 1 ? XU - 1 : 0), HU = 1; HU < XU; HU++) dU[HU - 1] = arguments[HU];
          if ("event" === cU) {
            const [EU, cU] = dU;
            await tp(UU, pU, aU, EU, cU)
          } else if ("config" === cU) {
            const [cU, XU] = dU;
            await Qp(UU, pU, aU, EU, cU, XU)
          } else if ("consent" === cU) {
            const [pU] = dU;
            UU("consent", "update", pU)
          } else if ("get" === cU) {
            const [pU, aU, EU] = dU;
            UU("get", pU, aU, EU)
          } else if ("set" === cU) {
            const [pU] = dU;
            UU("set", pU)
          } else UU(cU, ...dU)
        } catch (sU) {
          Yp.error(sU)
        }
      }
    }

    function yp(UU, pU, aU, EU, cU) {
      let XU = function() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        window[EU].push(arguments)
      };
      return window[cU] && "function" === typeof window[cU] && (XU = window[cU]), window[cU] = Jp(XU, UU, pU, aU), {
        gtagCore: XU,
        wrappedGtag: window[cU]
      }
    }

    function kp(UU) {
      const pU = window.document.getElementsByTagName("script");
      for (const aU of Object.values(pU))
        if (aU.src && aU.src.includes(Bp) && aU.src.includes(UU)) return aU;
      return null
    }
    const op = new class {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = UU, this.intervalMillis = pU
      }
      getThrottleMetadata(UU) {
        return this.throttleMetadata[UU]
      }
      setThrottleMetadata(UU, pU) {
        this.throttleMetadata[UU] = pU
      }
      deleteThrottleMetadata(UU) {
        delete this.throttleMetadata[UU]
      }
    };

    function gp(UU) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": UU
      })
    }
    async function mp(UU) {
      var pU;
      const {
        appId: aU,
        apiKey: EU
      } = UU, cU = {
        method: "GET",
        headers: gp(EU)
      }, XU = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", aU), dU = await fetch(XU, cU);
      if (200 !== dU.status && 304 !== dU.status) {
        let UU = "";
        try {
          const aU = await dU.json();
          (null === (pU = aU.error) || void 0 === pU ? void 0 : pU.message) && (UU = aU.error.message)
        } catch (HU) {}
        throw Lp.create("config-fetch-failed", {
          httpStatus: dU.status,
          responseMessage: UU
        })
      }
      return dU.json()
    }
    async function wp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op,
        aU = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: EU,
        apiKey: cU,
        measurementId: XU
      } = UU.options;
      if (!EU) throw Lp.create("no-app-id");
      if (!cU) {
        if (XU) return {
          measurementId: XU,
          appId: EU
        };
        throw Lp.create("no-api-key")
      }
      const dU = pU.getThrottleMetadata(EU) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        HU = new aa;
      return setTimeout((async () => {
        HU.abort()
      }), void 0 !== aU ? aU : 6e4), Op({
        appId: EU,
        apiKey: cU,
        measurementId: XU
      }, dU, HU, pU)
    }
    async function Op(UU, pU, aU) {
      let {
        throttleEndTimeMillis: EU,
        backoffCount: cU
      } = pU, dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : op;
      var HU;
      const {
        appId: sU,
        measurementId: hU
      } = UU;
      try {
        await Ua(aU, EU)
      } catch (DU) {
        if (hU) return Yp.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${hU} provided in the "measurementId" field in the local Firebase config. [${null===DU||void 0===DU?void 0:DU.message}]`), {
          appId: sU,
          measurementId: hU
        };
        throw DU
      }
      try {
        const pU = await mp(UU);
        return dU.deleteThrottleMetadata(sU), pU
      } catch (DU) {
        const pU = DU;
        if (!pa(pU)) {
          if (dU.deleteThrottleMetadata(sU), hU) return Yp.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${hU} provided in the "measurementId" field in the local Firebase config. [${null===pU||void 0===pU?void 0:pU.message}]`), {
            appId: sU,
            measurementId: hU
          };
          throw DU
        }
        const EU = 503 === Number(null === (HU = null === pU || void 0 === pU ? void 0 : pU.customData) || void 0 === HU ? void 0 : HU.httpStatus) ? (0, XU.q)(cU, dU.intervalMillis, 30) : (0, XU.q)(cU, dU.intervalMillis),
          vU = {
            throttleEndTimeMillis: Date.now() + EU,
            backoffCount: cU + 1
          };
        return dU.setThrottleMetadata(sU, vU), Yp.debug(`Calling attemptFetch again in ${EU} millis`), Op(UU, vU, aU, dU)
      }
    }

    function Ua(UU, pU) {
      return new Promise(((aU, EU) => {
        const cU = Math.max(pU - Date.now(), 0),
          XU = setTimeout(aU, cU);
        UU.addEventListener((() => {
          clearTimeout(XU), EU(Lp.create("fetch-throttle", {
            throttleEndTimeMillis: pU
          }))
        }))
      }))
    }

    function pa(UU) {
      if (!(UU instanceof XU.g) || !UU.customData) return !1;
      const pU = Number(UU.customData.httpStatus);
      return 429 === pU || 500 === pU || 503 === pU || 504 === pU
    }
    class aa {
      constructor() {
        this.listeners = []
      }
      addEventListener(UU) {
        this.listeners.push(UU)
      }
      abort() {
        this.listeners.forEach((UU => UU()))
      }
    }
    let Ea, ca;
    async function Xa(UU, pU, aU, EU, cU) {
      if (cU && cU.global) UU("event", aU, EU);
      else {
        const cU = await pU;
        UU("event", aU, Object.assign(Object.assign({}, EU), {
          send_to: cU
        }))
      }
    }
    async function da(UU, pU, aU, EU) {
      if (EU && EU.global) return UU("set", {
        screen_name: aU
      }), Promise.resolve();
      UU("config", await pU, {
        update: !0,
        screen_name: aU
      })
    }
    async function Ha(UU, pU, aU, EU) {
      if (EU && EU.global) return UU("set", {
        user_id: aU
      }), Promise.resolve();
      UU("config", await pU, {
        update: !0,
        user_id: aU
      })
    }
    async function sa(UU, pU, aU, EU) {
      if (EU && EU.global) {
        const pU = {};
        for (const UU of Object.keys(aU)) pU[`user_properties.${UU}`] = aU[UU];
        return UU("set", pU), Promise.resolve()
      }
      UU("config", await pU, {
        update: !0,
        user_properties: aU
      })
    }
    async function ha(UU, pU) {
      const aU = await pU;
      return new Promise(((pU, EU) => {
        UU("get", aU, "client_id", (UU => {
          UU || EU(Lp.create("no-client-id")), pU(UU)
        }))
      }))
    }
    async function Da(UU, pU) {
      const aU = await UU;
      window[`ga-disable-${aU}`] = !pU
    }

    function va(UU) {
      ca = UU
    }

    function Aa(UU) {
      Ea = UU
    }
    async function na() {
      if (!(0, XU.U)()) return Yp.warn(Lp.create("indexeddb-unavailable", {
        errorInfo: "IndexedDB is not available in this environment."
      }).message), !1;
      try {
        await (0, XU.db)()
      } catch (UU) {
        return Yp.warn(Lp.create("indexeddb-unavailable", {
          errorInfo: null === UU || void 0 === UU ? void 0 : UU.toString()
        }).message), !1
      }
      return !0
    }
    async function Ma(UU, pU, aU, EU, cU, XU, dU) {
      var HU;
      const sU = wp(UU);
      sU.then((pU => {
        aU[pU.measurementId] = pU.appId, UU.options.measurementId && pU.measurementId !== UU.options.measurementId && Yp.warn(`The measurement ID in the local Firebase config (${UU.options.measurementId}) does not match the measurement ID fetched from the server (${pU.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((UU => Yp.error(UU))), pU.push(sU);
      const hU = na().then((UU => UU ? EU.getId() : void 0)),
        [DU, vU] = await Promise.all([sU, hU]);
      kp(XU) || jp(XU, DU.measurementId), ca && (cU("consent", "default", ca), va(void 0)), cU("js", new Date);
      const AU = null !== (HU = null === dU || void 0 === dU ? void 0 : dU.config) && void 0 !== HU ? HU : {};
      return AU.origin = "firebase", AU.update = !0, null != vU && (AU.firebase_id = vU), cU("config", DU.measurementId, AU), Ea && (cU("set", Ea), Aa(void 0)), DU.measurementId
    }
    class Ka {
      constructor(UU) {
        this.app = UU
      }
      _delete() {
        return delete Va[this.app.options.appId], Promise.resolve()
      }
    }
    let Va = {},
      ba = [];
    const Ca = {};
    let ra, Ta, fa = "dataLayer",
      Wa = "gtag",
      qa = !1;

    function la(UU) {
      if (qa) throw Lp.create("already-initialized");
      UU.dataLayerName && (fa = UU.dataLayerName), UU.gtagName && (Wa = UU.gtagName)
    }

    function Ra() {
      const UU = [];
      if ((0, XU.N)() && UU.push("This is a browser extension environment."), (0, XU.j)() || UU.push("Cookies are not available."), UU.length > 0) {
        const pU = UU.map(((UU, pU) => `(${pU+1}) ${UU}`)).join(" "),
          aU = Lp.create("invalid-analytics-context", {
            errorInfo: pU
          });
        Yp.warn(aU.message)
      }
    }

    function Fa(UU, pU, aU) {
      Ra();
      const EU = UU.options.appId;
      if (!EU) throw Lp.create("no-app-id");
      if (!UU.options.apiKey) {
        if (!UU.options.measurementId) throw Lp.create("no-api-key");
        Yp.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${UU.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Va[EU]) throw Lp.create("already-exists", {
        id: EU
      });
      if (!qa) {
        ep(fa);
        const {
          wrappedGtag: UU,
          gtagCore: pU
        } = yp(Va, ba, Ca, fa, Wa);
        Ta = UU, ra = pU, qa = !0
      }
      Va[EU] = Ma(UU, ba, Ca, pU, ra, fa, aU);
      return new Ka(UU)
    }

    function Pa() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EU.J)();
      UU = (0, XU.F)(UU);
      const pU = (0, EU.y)(UU, zp);
      return pU.isInitialized() ? pU.getImmediate() : Ia(UU)
    }

    function Ia(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aU = (0, EU.y)(UU, zp);
      if (aU.isInitialized()) {
        const UU = aU.getImmediate();
        if ((0, XU.v)(pU, aU.getOptions())) return UU;
        throw Lp.create("already-initialized")
      }
      return aU.initialize({
        options: pU
      })
    }
    async function Za() {
      if ((0, XU.N)()) return !1;
      if (!(0, XU.j)()) return !1;
      if (!(0, XU.U)()) return !1;
      try {
        return await (0, XU.db)()
      } catch (UU) {
        return !1
      }
    }

    function xa(UU, pU, aU) {
      UU = (0, XU.F)(UU), da(Ta, Va[UU.app.options.appId], pU, aU).catch((UU => Yp.error(UU)))
    }
    async function za(UU) {
      return UU = (0, XU.F)(UU), ha(Ta, Va[UU.app.options.appId])
    }

    function Ba(UU, pU, aU) {
      UU = (0, XU.F)(UU), Ha(Ta, Va[UU.app.options.appId], pU, aU).catch((UU => Yp.error(UU)))
    }

    function ua(UU, pU, aU) {
      UU = (0, XU.F)(UU), sa(Ta, Va[UU.app.options.appId], pU, aU).catch((UU => Yp.error(UU)))
    }

    function Ya(UU, pU) {
      UU = (0, XU.F)(UU), Da(Va[UU.app.options.appId], pU).catch((UU => Yp.error(UU)))
    }

    function Na(UU) {
      Ta ? Ta("set", UU) : Aa(UU)
    }

    function La(UU, pU, aU, EU) {
      UU = (0, XU.F)(UU), Xa(Ta, Va[UU.app.options.appId], pU, aU, EU).catch((UU => Yp.error(UU)))
    }

    function Ga(UU) {
      Ta ? Ta("consent", "update", UU) : va(UU)
    }
    const Sa = "@firebase/analytics",
      ia = "0.10.0";
    (0, EU.A)(new dU.e(zp, ((UU, pU) => {
      let {
        options: aU
      } = pU;
      return Fa(UU.getProvider("app").getImmediate(), UU.getProvider("installations-internal").getImmediate(), aU)
    }), "PUBLIC")), (0, EU.A)(new dU.e("analytics-internal", (function(UU) {
      try {
        const pU = UU.getProvider(zp).getImmediate();
        return {
          logEvent: (UU, aU, EU) => La(pU, UU, aU, EU)
        }
      } catch (pU) {
        throw Lp.create("interop-component-reg-failed", {
          reason: pU
        })
      }
    }), "PRIVATE")), (0, EU.P)(Sa, ia), (0, EU.P)(Sa, ia, "esm2017")
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);