/*! For license information please see uvb2m.348.d317e401.chunk.js.LICENSE.txt */
export const id = 348;
export const ids = [348];
export const modules = {
  44657: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      getAnalytics: () => Rz,
      getGoogleAnalyticsClientId: () => Zz,
      initializeAnalytics: () => Oz,
      isSupported: () => bz,
      logEvent: () => qz,
      setAnalyticsCollectionEnabled: () => Dz,
      setConsent: () => dz,
      setCurrentScreen: () => xz,
      setDefaultEventParameters: () => uz,
      setUserId: () => Ez,
      setUserProperties: () => Qz,
      settings: () => Vz
    });
    var IC = zC(44643),
      wC = zC(44654),
      cC = zC(44649),
      gC = zC(44646);
    let yC, kC;
    const GC = new WeakMap,
      vC = new WeakMap,
      pC = new WeakMap,
      nC = new WeakMap,
      MC = new WeakMap;

    function NC(CC) {
      const FC = new Promise(((FC, zC) => {
        const IC = () => {
            CC.removeEventListener("success", wC), CC.removeEventListener("error", cC)
          },
          wC = () => {
            FC(fC(CC.result)), IC()
          },
          cC = () => {
            zC(CC.error), IC()
          };
        CC.addEventListener("success", wC), CC.addEventListener("error", cC)
      }));
      return FC.then((FC => {
        FC instanceof IDBCursor && GC.set(FC, CC)
      })).catch((() => {})), MC.set(FC, CC), FC
    }

    function iC(CC) {
      if (vC.has(CC)) return;
      const FC = new Promise(((FC, zC) => {
        const IC = () => {
            CC.removeEventListener("complete", wC), CC.removeEventListener("error", cC), CC.removeEventListener("abort", cC)
          },
          wC = () => {
            FC(), IC()
          },
          cC = () => {
            zC(CC.error || new DOMException("AbortError", "AbortError")), IC()
          };
        CC.addEventListener("complete", wC), CC.addEventListener("error", cC), CC.addEventListener("abort", cC)
      }));
      vC.set(CC, FC)
    }
    let tC = {
      get(CC, FC, zC) {
        if (CC instanceof IDBTransaction) {
          if ("done" === FC) return vC.get(CC);
          if ("objectStoreNames" === FC) return CC.objectStoreNames || pC.get(CC);
          if ("store" === FC) return zC.objectStoreNames[1] ? void 0 : zC.objectStore(zC.objectStoreNames[0])
        }
        return fC(CC[FC])
      },
      set: (CC, FC, zC) => (CC[FC] = zC, !0),
      has: (CC, FC) => CC instanceof IDBTransaction && ("done" === FC || "store" === FC) || FC in CC
    };

    function JC(CC) {
      return "function" === typeof CC ? (FC = CC) !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (kC || (kC = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FC) ? function() {
        for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
        return FC.apply(UC(this), zC), fC(GC.get(this))
      } : function() {
        for (var CC = arguments.length, zC = new Array(CC), IC = 0; IC < CC; IC++) zC[IC] = arguments[IC];
        return fC(FC.apply(UC(this), zC))
      } : function(CC) {
        for (var zC = arguments.length, IC = new Array(zC > 1 ? zC - 1 : 0), wC = 1; wC < zC; wC++) IC[wC - 1] = arguments[wC];
        const cC = FC.call(UC(this), CC, ...IC);
        return pC.set(cC, CC.sort ? CC.sort() : [CC]), fC(cC)
      } : (CC instanceof IDBTransaction && iC(CC), zC = CC, (yC || (yC = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((CC => zC instanceof CC)) ? new Proxy(CC, tC) : CC);
      var FC, zC
    }

    function fC(CC) {
      if (CC instanceof IDBRequest) return NC(CC);
      if (nC.has(CC)) return nC.get(CC);
      const FC = JC(CC);
      return FC !== CC && (nC.set(CC, FC), MC.set(FC, CC)), FC
    }
    const UC = CC => MC.get(CC);

    function SC(CC, FC) {
      let {
        blocked: zC,
        upgrade: IC,
        blocking: wC,
        terminated: cC
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const gC = indexedDB.open(CC, FC),
        yC = fC(gC);
      return IC && gC.addEventListener("upgradeneeded", (CC => {
        IC(fC(gC.result), CC.oldVersion, CC.newVersion, fC(gC.transaction))
      })), zC && gC.addEventListener("blocked", (() => zC())), yC.then((CC => {
        cC && CC.addEventListener("close", (() => cC())), wC && CC.addEventListener("versionchange", (() => wC()))
      })).catch((() => {})), yC
    }
    const PC = ["get", "getKey", "getAll", "getAllKeys", "count"],
      WC = ["put", "add", "delete", "clear"],
      VC = new Map;

    function aC(CC, FC) {
      if (!(CC instanceof IDBDatabase) || FC in CC || "string" !== typeof FC) return;
      if (VC.get(FC)) return VC.get(FC);
      const zC = FC.replace(/FromIndex$/, ""),
        IC = FC !== zC,
        wC = WC.includes(zC);
      if (!(zC in (IC ? IDBIndex : IDBObjectStore).prototype) || !wC && !PC.includes(zC)) return;
      const cC = async function(CC) {
        const FC = this.transaction(CC, wC ? "readwrite" : "readonly");
        let cC = FC.store;
        for (var gC = arguments.length, yC = new Array(gC > 1 ? gC - 1 : 0), kC = 1; kC < gC; kC++) yC[kC - 1] = arguments[kC];
        return IC && (cC = cC.index(yC.shift())), (await Promise.all([cC[zC](...yC), wC && FC.done]))[0]
      };
      return VC.set(FC, cC), cC
    }
    tC = (CC => ({
      ...CC,
      get: (FC, zC, IC) => aC(FC, zC) || CC.get(FC, zC, IC),
      has: (FC, zC) => !!aC(FC, zC) || CC.has(FC, zC)
    }))(tC);
    const HC = "@firebase/installations",
      RC = "0.6.4",
      OC = `w:${RC}`,
      bC = "FIS_v2",
      xC = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      ZC = new cC.g("installations", "Installations", xC);

    function EC(CC) {
      return CC instanceof cC.k && CC.code.includes("request-failed")
    }

    function QC(CC) {
      let {
        projectId: FC
      } = CC;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${FC}/installations`
    }

    function DC(CC) {
      return {
        token: CC.token,
        requestStatus: 2,
        expiresIn: (FC = CC.expiresIn, Number(FC.replace("s", "000"))),
        creationTime: Date.now()
      };
      var FC
    }
    async function uC(CC, FC) {
      const zC = (await FC.json()).error;
      return ZC.create("request-failed", {
        requestName: CC,
        serverCode: zC.code,
        serverMessage: zC.message,
        serverStatus: zC.status
      })
    }

    function qC(CC) {
      let {
        apiKey: FC
      } = CC;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": FC
      })
    }

    function dC(CC, FC) {
      let {
        refreshToken: zC
      } = FC;
      const IC = qC(CC);
      return IC.append("Authorization", TC(zC)), IC
    }
    async function hC(CC) {
      const FC = await CC();
      return FC.status >= 500 && FC.status < 600 ? CC() : FC
    }

    function TC(CC) {
      return `${bC} ${CC}`
    }
    async function BC(CC, FC) {
      let {
        appConfig: zC,
        heartbeatServiceProvider: IC
      } = CC, {
        fid: wC
      } = FC;
      const cC = QC(zC),
        gC = qC(zC),
        yC = IC.getImmediate({
          optional: !0
        });
      if (yC) {
        const CC = await yC.getHeartbeatsHeader();
        CC && gC.append("x-firebase-client", CC)
      }
      const kC = {
          fid: wC,
          authVersion: bC,
          appId: zC.appId,
          sdkVersion: OC
        },
        GC = {
          method: "POST",
          headers: gC,
          body: JSON.stringify(kC)
        },
        vC = await hC((() => fetch(cC, GC)));
      if (vC.ok) {
        const CC = await vC.json();
        return {
          fid: CC.fid || wC,
          registrationStatus: 2,
          refreshToken: CC.refreshToken,
          authToken: DC(CC.authToken)
        }
      }
      throw await uC("Create Installation", vC)
    }

    function XC(CC) {
      return new Promise((FC => {
        setTimeout(FC, CC)
      }))
    }
    const mC = /^[cdef][\w-]{21}$/;

    function LC() {
      try {
        const CC = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(CC), CC[0] = 112 + CC[0] % 16;
        const FC = lC(CC);
        return mC.test(FC) ? FC : ""
      } catch (CC) {
        return ""
      }
    }

    function lC(CC) {
      var FC;
      return (FC = CC, btoa(String.fromCharCode(...FC)).replace(/\+/g, "-").replace(/\//g, "_")).substr(0, 22)
    }

    function eC(CC) {
      return `${CC.appName}!${CC.appId}`
    }
    const sC = new Map;

    function jC(CC, FC) {
      const zC = eC(CC);
      KC(zC, FC), YC(zC, FC)
    }

    function KC(CC, FC) {
      const zC = sC.get(CC);
      if (zC)
        for (const IC of zC) IC(FC)
    }

    function YC(CC, FC) {
      const zC = AC();
      zC && zC.postMessage({
        key: CC,
        fid: FC
      }), oC()
    }
    let rC = null;

    function AC() {
      return !rC && "BroadcastChannel" in self && (rC = new BroadcastChannel("[Firebase] FID Change"), rC.onmessage = CC => {
        KC(CC.data.key, CC.data.fid)
      }), rC
    }

    function oC() {
      0 === sC.size && rC && (rC.close(), rC = null)
    }
    const CF = "firebase-installations-store";
    let FF = null;

    function zF() {
      return FF || (FF = SC("firebase-installations-database", 1, {
        upgrade: (CC, FC) => {
          if (0 === FC) CC.createObjectStore(CF)
        }
      })), FF
    }
    async function IF(CC, FC) {
      const zC = eC(CC),
        IC = (await zF()).transaction(CF, "readwrite"),
        wC = IC.objectStore(CF),
        cC = await wC.get(zC);
      return await wC.put(FC, zC), await IC.done, cC && cC.fid === FC.fid || jC(CC, FC.fid), FC
    }
    async function wF(CC) {
      const FC = eC(CC),
        zC = (await zF()).transaction(CF, "readwrite");
      await zC.objectStore(CF).delete(FC), await zC.done
    }
    async function cF(CC, FC) {
      const zC = eC(CC),
        IC = (await zF()).transaction(CF, "readwrite"),
        wC = IC.objectStore(CF),
        cC = await wC.get(zC),
        gC = FC(cC);
      return void 0 === gC ? await wC.delete(zC) : await wC.put(gC, zC), await IC.done, !gC || cC && cC.fid === gC.fid || jC(CC, gC.fid), gC
    }
    async function gF(CC) {
      let FC;
      const zC = await cF(CC.appConfig, (zC => {
        const IC = yF(zC),
          wC = kF(CC, IC);
        return FC = wC.registrationPromise, wC.installationEntry
      }));
      return "" === zC.fid ? {
        installationEntry: await FC
      } : {
        installationEntry: zC,
        registrationPromise: FC
      }
    }

    function yF(CC) {
      return nF(CC || {
        fid: LC(),
        registrationStatus: 0
      })
    }

    function kF(CC, FC) {
      if (0 === FC.registrationStatus) {
        if (!navigator.onLine) {
          return {
            installationEntry: FC,
            registrationPromise: Promise.reject(ZC.create("app-offline"))
          }
        }
        const zC = {
          fid: FC.fid,
          registrationStatus: 1,
          registrationTime: Date.now()
        };
        return {
          installationEntry: zC,
          registrationPromise: GF(CC, zC)
        }
      }
      return 1 === FC.registrationStatus ? {
        installationEntry: FC,
        registrationPromise: vF(CC)
      } : {
        installationEntry: FC
      }
    }
    async function GF(CC, FC) {
      try {
        const zC = await BC(CC, FC);
        return IF(CC.appConfig, zC)
      } catch (zC) {
        throw EC(zC) && 409 === zC.customData.serverCode ? await wF(CC.appConfig) : await IF(CC.appConfig, {
          fid: FC.fid,
          registrationStatus: 0
        }), zC
      }
    }
    async function vF(CC) {
      let FC = await pF(CC.appConfig);
      for (; 1 === FC.registrationStatus;) await XC(100), FC = await pF(CC.appConfig);
      if (0 === FC.registrationStatus) {
        const {
          installationEntry: FC,
          registrationPromise: zC
        } = await gF(CC);
        return zC || FC
      }
      return FC
    }

    function pF(CC) {
      return cF(CC, (CC => {
        if (!CC) throw ZC.create("installation-not-found");
        return nF(CC)
      }))
    }

    function nF(CC) {
      return 1 === (FC = CC).registrationStatus && FC.registrationTime + 1e4 < Date.now() ? {
        fid: CC.fid,
        registrationStatus: 0
      } : CC;
      var FC
    }
    async function MF(CC, FC) {
      let {
        appConfig: zC,
        heartbeatServiceProvider: IC
      } = CC;
      const wC = NF(zC, FC),
        cC = dC(zC, FC),
        gC = IC.getImmediate({
          optional: !0
        });
      if (gC) {
        const CC = await gC.getHeartbeatsHeader();
        CC && cC.append("x-firebase-client", CC)
      }
      const yC = {
          installation: {
            sdkVersion: OC,
            appId: zC.appId
          }
        },
        kC = {
          method: "POST",
          headers: cC,
          body: JSON.stringify(yC)
        },
        GC = await hC((() => fetch(wC, kC)));
      if (GC.ok) {
        return DC(await GC.json())
      }
      throw await uC("Generate Auth Token", GC)
    }

    function NF(CC, FC) {
      let {
        fid: zC
      } = FC;
      return `${QC(CC)}/${zC}/authTokens:generate`
    }
    async function iF(CC) {
      let FC, zC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const IC = await cF(CC.appConfig, (IC => {
        if (!UF(IC)) throw ZC.create("not-registered");
        const wC = IC.authToken;
        if (!zC && SF(wC)) return IC;
        if (1 === wC.requestStatus) return FC = tF(CC, zC), IC;
        {
          if (!navigator.onLine) throw ZC.create("app-offline");
          const zC = WF(IC);
          return FC = fF(CC, zC), zC
        }
      }));
      return FC ? await FC : IC.authToken
    }
    async function tF(CC, FC) {
      let zC = await JF(CC.appConfig);
      for (; 1 === zC.authToken.requestStatus;) await XC(100), zC = await JF(CC.appConfig);
      const IC = zC.authToken;
      return 0 === IC.requestStatus ? iF(CC, FC) : IC
    }

    function JF(CC) {
      return cF(CC, (CC => {
        if (!UF(CC)) throw ZC.create("not-registered");
        const FC = CC.authToken;
        return 1 === (zC = FC).requestStatus && zC.requestTime + 1e4 < Date.now() ? Object.assign(Object.assign({}, CC), {
          authToken: {
            requestStatus: 0
          }
        }) : CC;
        var zC
      }))
    }
    async function fF(CC, FC) {
      try {
        const zC = await MF(CC, FC),
          IC = Object.assign(Object.assign({}, FC), {
            authToken: zC
          });
        return await IF(CC.appConfig, IC), zC
      } catch (zC) {
        if (!EC(zC) || 401 !== zC.customData.serverCode && 404 !== zC.customData.serverCode) {
          const zC = Object.assign(Object.assign({}, FC), {
            authToken: {
              requestStatus: 0
            }
          });
          await IF(CC.appConfig, zC)
        } else await wF(CC.appConfig);
        throw zC
      }
    }

    function UF(CC) {
      return void 0 !== CC && 2 === CC.registrationStatus
    }

    function SF(CC) {
      return 2 === CC.requestStatus && !PF(CC)
    }

    function PF(CC) {
      const FC = Date.now();
      return FC < CC.creationTime || CC.creationTime + CC.expiresIn < FC + 36e5
    }

    function WF(CC) {
      const FC = {
        requestStatus: 1,
        requestTime: Date.now()
      };
      return Object.assign(Object.assign({}, CC), {
        authToken: FC
      })
    }
    async function VF(CC) {
      const FC = CC,
        {
          installationEntry: zC,
          registrationPromise: IC
        } = await gF(FC);
      return IC ? IC.catch(console.error) : iF(FC).catch(console.error), zC.fid
    }
    async function aF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const zC = CC;
      await HF(zC);
      return (await iF(zC, FC)).token
    }
    async function HF(CC) {
      const {
        registrationPromise: FC
      } = await gF(CC);
      FC && await FC
    }

    function RF(CC) {
      if (!CC || !CC.options) throw OF("App Configuration");
      if (!CC.name) throw OF("App Name");
      const FC = ["projectId", "apiKey", "appId"];
      for (const zC of FC)
        if (!CC.options[zC]) throw OF(zC);
      return {
        appName: CC.name,
        projectId: CC.options.projectId,
        apiKey: CC.options.apiKey,
        appId: CC.options.appId
      }
    }

    function OF(CC) {
      return ZC.create("missing-app-config-values", {
        valueName: CC
      })
    }
    const bF = "installations",
      xF = CC => {
        const FC = CC.getProvider("app").getImmediate();
        return {
          app: FC,
          appConfig: RF(FC),
          heartbeatServiceProvider: (0, IC.v)(FC, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      ZF = CC => {
        const FC = CC.getProvider("app").getImmediate(),
          zC = (0, IC.v)(FC, bF).getImmediate();
        return {
          getId: () => VF(zC),
          getToken: CC => aF(zC, CC)
        }
      };
    (0, IC.x)(new gC.h(bF, xF, "PUBLIC")), (0, IC.x)(new gC.h("installations-internal", ZF, "PRIVATE")), (0, IC.X)(HC, RC), (0, IC.X)(HC, RC, "esm2017");
    const EF = "analytics",
      QF = "https://www.googletagmanager.com/gtag/js",
      DF = new wC.f("@firebase/analytics"),
      uF = {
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
      qF = new cC.g("analytics", "Analytics", uF);

    function dF(CC) {
      if (!CC.startsWith(QF)) {
        const FC = qF.create("invalid-gtag-resource", {
          gtagURL: CC
        });
        return DF.warn(FC.message), ""
      }
      return CC
    }

    function hF(CC) {
      return Promise.all(CC.map((CC => CC.catch((CC => CC)))))
    }

    function TF(CC, FC) {
      let zC;
      return window.trustedTypes && (zC = window.trustedTypes.createPolicy(CC, FC)), zC
    }

    function BF(CC, FC) {
      const zC = TF("firebase-js-sdk-policy", {
          createScriptURL: dF
        }),
        IC = document.createElement("script"),
        wC = `${QF}?l=${CC}&id=${FC}`;
      IC.src = zC ? null === zC || void 0 === zC ? void 0 : zC.createScriptURL(wC) : wC, IC.async = !0, document.head.appendChild(IC)
    }

    function XF(CC) {
      let FC = [];
      return Array.isArray(window[CC]) ? FC = window[CC] : window[CC] = FC, FC
    }
    async function mF(CC, FC, zC, IC, wC, cC) {
      const gC = IC[wC];
      try {
        if (gC) await FC[gC];
        else {
          const CC = (await hF(zC)).find((CC => CC.measurementId === wC));
          CC && await FC[CC.appId]
        }
      } catch (yC) {
        DF.error(yC)
      }
      CC("config", wC, cC)
    }
    async function LF(CC, FC, zC, IC, wC) {
      try {
        let cC = [];
        if (wC && wC.send_to) {
          let CC = wC.send_to;
          Array.isArray(CC) || (CC = [CC]);
          const IC = await hF(zC);
          for (const zC of CC) {
            const CC = IC.find((CC => CC.measurementId === zC)),
              wC = CC && FC[CC.appId];
            if (!wC) {
              cC = [];
              break
            }
            cC.push(wC)
          }
        }
        0 === cC.length && (cC = Object.values(FC)), await Promise.all(cC), CC("event", IC, wC || {})
      } catch (cC) {
        DF.error(cC)
      }
    }

    function lF(CC, FC, zC, IC) {
      return async function(wC) {
        try {
          for (var cC = arguments.length, gC = new Array(cC > 1 ? cC - 1 : 0), yC = 1; yC < cC; yC++) gC[yC - 1] = arguments[yC];
          if ("event" === wC) {
            const [IC, wC] = gC;
            await LF(CC, FC, zC, IC, wC)
          } else if ("config" === wC) {
            const [wC, cC] = gC;
            await mF(CC, FC, zC, IC, wC, cC)
          } else if ("consent" === wC) {
            const [FC] = gC;
            CC("consent", "update", FC)
          } else if ("get" === wC) {
            const [FC, zC, IC] = gC;
            CC("get", FC, zC, IC)
          } else if ("set" === wC) {
            const [FC] = gC;
            CC("set", FC)
          } else CC(wC, ...gC)
        } catch (kC) {
          DF.error(kC)
        }
      }
    }

    function eF(CC, FC, zC, IC, wC) {
      let cC = function() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        window[IC].push(arguments)
      };
      return window[wC] && "function" === typeof window[wC] && (cC = window[wC]), window[wC] = lF(cC, CC, FC, zC), {
        gtagCore: cC,
        wrappedGtag: window[wC]
      }
    }

    function sF(CC) {
      const FC = window.document.getElementsByTagName("script");
      for (const zC of Object.values(FC))
        if (zC.src && zC.src.includes(QF) && zC.src.includes(CC)) return zC;
      return null
    }
    const jF = new class {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = CC, this.intervalMillis = FC
      }
      getThrottleMetadata(CC) {
        return this.throttleMetadata[CC]
      }
      setThrottleMetadata(CC, FC) {
        this.throttleMetadata[CC] = FC
      }
      deleteThrottleMetadata(CC) {
        delete this.throttleMetadata[CC]
      }
    };

    function KF(CC) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": CC
      })
    }
    async function YF(CC) {
      var FC;
      const {
        appId: zC,
        apiKey: IC
      } = CC, wC = {
        method: "GET",
        headers: KF(IC)
      }, cC = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", zC), gC = await fetch(cC, wC);
      if (200 !== gC.status && 304 !== gC.status) {
        let CC = "";
        try {
          const zC = await gC.json();
          (null === (FC = zC.error) || void 0 === FC ? void 0 : FC.message) && (CC = zC.error.message)
        } catch (yC) {}
        throw qF.create("config-fetch-failed", {
          httpStatus: gC.status,
          responseMessage: CC
        })
      }
      return gC.json()
    }
    async function rF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jF,
        zC = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: IC,
        apiKey: wC,
        measurementId: cC
      } = CC.options;
      if (!IC) throw qF.create("no-app-id");
      if (!wC) {
        if (cC) return {
          measurementId: cC,
          appId: IC
        };
        throw qF.create("no-api-key")
      }
      const gC = FC.getThrottleMetadata(IC) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        yC = new Fz;
      return setTimeout((async () => {
        yC.abort()
      }), void 0 !== zC ? zC : 6e4), AF({
        appId: IC,
        apiKey: wC,
        measurementId: cC
      }, gC, yC, FC)
    }
    async function AF(CC, FC, zC) {
      let {
        throttleEndTimeMillis: IC,
        backoffCount: wC
      } = FC, gC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jF;
      var yC;
      const {
        appId: kC,
        measurementId: GC
      } = CC;
      try {
        await oF(zC, IC)
      } catch (vC) {
        if (GC) return DF.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${GC} provided in the "measurementId" field in the local Firebase config. [${null===vC||void 0===vC?void 0:vC.message}]`), {
          appId: kC,
          measurementId: GC
        };
        throw vC
      }
      try {
        const FC = await YF(CC);
        return gC.deleteThrottleMetadata(kC), FC
      } catch (vC) {
        const FC = vC;
        if (!Cz(FC)) {
          if (gC.deleteThrottleMetadata(kC), GC) return DF.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${GC} provided in the "measurementId" field in the local Firebase config. [${null===FC||void 0===FC?void 0:FC.message}]`), {
            appId: kC,
            measurementId: GC
          };
          throw vC
        }
        const IC = 503 === Number(null === (yC = null === FC || void 0 === FC ? void 0 : FC.customData) || void 0 === yC ? void 0 : yC.httpStatus) ? (0, cC.t)(wC, gC.intervalMillis, 30) : (0, cC.t)(wC, gC.intervalMillis),
          pC = {
            throttleEndTimeMillis: Date.now() + IC,
            backoffCount: wC + 1
          };
        return gC.setThrottleMetadata(kC, pC), DF.debug(`Calling attemptFetch again in ${IC} millis`), AF(CC, pC, zC, gC)
      }
    }

    function oF(CC, FC) {
      return new Promise(((zC, IC) => {
        const wC = Math.max(FC - Date.now(), 0),
          cC = setTimeout(zC, wC);
        CC.addEventListener((() => {
          clearTimeout(cC), IC(qF.create("fetch-throttle", {
            throttleEndTimeMillis: FC
          }))
        }))
      }))
    }

    function Cz(CC) {
      if (!(CC instanceof cC.k) || !CC.customData) return !1;
      const FC = Number(CC.customData.httpStatus);
      return 429 === FC || 500 === FC || 503 === FC || 504 === FC
    }
    class Fz {
      constructor() {
        this.listeners = []
      }
      addEventListener(CC) {
        this.listeners.push(CC)
      }
      abort() {
        this.listeners.forEach((CC => CC()))
      }
    }
    let zz, Iz;
    async function wz(CC, FC, zC, IC, wC) {
      if (wC && wC.global) CC("event", zC, IC);
      else {
        const wC = await FC;
        CC("event", zC, Object.assign(Object.assign({}, IC), {
          send_to: wC
        }))
      }
    }
    async function cz(CC, FC, zC, IC) {
      if (IC && IC.global) return CC("set", {
        screen_name: zC
      }), Promise.resolve();
      CC("config", await FC, {
        update: !0,
        screen_name: zC
      })
    }
    async function gz(CC, FC, zC, IC) {
      if (IC && IC.global) return CC("set", {
        user_id: zC
      }), Promise.resolve();
      CC("config", await FC, {
        update: !0,
        user_id: zC
      })
    }
    async function yz(CC, FC, zC, IC) {
      if (IC && IC.global) {
        const FC = {};
        for (const CC of Object.keys(zC)) FC[`user_properties.${CC}`] = zC[CC];
        return CC("set", FC), Promise.resolve()
      }
      CC("config", await FC, {
        update: !0,
        user_properties: zC
      })
    }
    async function kz(CC, FC) {
      const zC = await FC;
      return new Promise(((FC, IC) => {
        CC("get", zC, "client_id", (CC => {
          CC || IC(qF.create("no-client-id")), FC(CC)
        }))
      }))
    }
    async function Gz(CC, FC) {
      const zC = await CC;
      window[`ga-disable-${zC}`] = !FC
    }

    function vz(CC) {
      Iz = CC
    }

    function pz(CC) {
      zz = CC
    }
    async function nz() {
      if (!(0, cC.ab)()) return DF.warn(qF.create("indexeddb-unavailable", {
        errorInfo: "IndexedDB is not available in this environment."
      }).message), !1;
      try {
        await (0, cC.nb)()
      } catch (CC) {
        return DF.warn(qF.create("indexeddb-unavailable", {
          errorInfo: null === CC || void 0 === CC ? void 0 : CC.toString()
        }).message), !1
      }
      return !0
    }
    async function Mz(CC, FC, zC, IC, wC, cC, gC) {
      var yC;
      const kC = rF(CC);
      kC.then((FC => {
        zC[FC.measurementId] = FC.appId, CC.options.measurementId && FC.measurementId !== CC.options.measurementId && DF.warn(`The measurement ID in the local Firebase config (${CC.options.measurementId}) does not match the measurement ID fetched from the server (${FC.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((CC => DF.error(CC))), FC.push(kC);
      const GC = nz().then((CC => CC ? IC.getId() : void 0)),
        [vC, pC] = await Promise.all([kC, GC]);
      sF(cC) || BF(cC, vC.measurementId), Iz && (wC("consent", "default", Iz), vz(void 0)), wC("js", new Date);
      const nC = null !== (yC = null === gC || void 0 === gC ? void 0 : gC.config) && void 0 !== yC ? yC : {};
      return nC.origin = "firebase", nC.update = !0, null != pC && (nC.firebase_id = pC), wC("config", vC.measurementId, nC), zz && (wC("set", zz), pz(void 0)), vC.measurementId
    }
    class Nz {
      constructor(CC) {
        this.app = CC
      }
      _delete() {
        return delete iz[this.app.options.appId], Promise.resolve()
      }
    }
    let iz = {},
      tz = [];
    const Jz = {};
    let fz, Uz, Sz = "dataLayer",
      Pz = "gtag",
      Wz = !1;

    function Vz(CC) {
      if (Wz) throw qF.create("already-initialized");
      CC.dataLayerName && (Sz = CC.dataLayerName), CC.gtagName && (Pz = CC.gtagName)
    }

    function az() {
      const CC = [];
      if ((0, cC.T)() && CC.push("This is a browser extension environment."), (0, cC.n)() || CC.push("Cookies are not available."), CC.length > 0) {
        const FC = CC.map(((CC, FC) => `(${FC+1}) ${CC}`)).join(" "),
          zC = qF.create("invalid-analytics-context", {
            errorInfo: FC
          });
        DF.warn(zC.message)
      }
    }

    function Hz(CC, FC, zC) {
      az();
      const IC = CC.options.appId;
      if (!IC) throw qF.create("no-app-id");
      if (!CC.options.apiKey) {
        if (!CC.options.measurementId) throw qF.create("no-api-key");
        DF.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${CC.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != iz[IC]) throw qF.create("already-exists", {
        id: IC
      });
      if (!Wz) {
        XF(Sz);
        const {
          wrappedGtag: CC,
          gtagCore: FC
        } = eF(iz, tz, Jz, Sz, Pz);
        Uz = CC, fz = FC, Wz = !0
      }
      iz[IC] = Mz(CC, tz, Jz, FC, fz, Sz, zC);
      return new Nz(CC)
    }

    function Rz() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, IC.M)();
      CC = (0, cC.O)(CC);
      const FC = (0, IC.v)(CC, EF);
      return FC.isInitialized() ? FC.getImmediate() : Oz(CC)
    }

    function Oz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const zC = (0, IC.v)(CC, EF);
      if (zC.isInitialized()) {
        const CC = zC.getImmediate();
        if ((0, cC.x)(FC, zC.getOptions())) return CC;
        throw qF.create("already-initialized")
      }
      return zC.initialize({
        options: FC
      })
    }
    async function bz() {
      if ((0, cC.T)()) return !1;
      if (!(0, cC.n)()) return !1;
      if (!(0, cC.ab)()) return !1;
      try {
        return await (0, cC.nb)()
      } catch (CC) {
        return !1
      }
    }

    function xz(CC, FC, zC) {
      CC = (0, cC.O)(CC), cz(Uz, iz[CC.app.options.appId], FC, zC).catch((CC => DF.error(CC)))
    }
    async function Zz(CC) {
      return CC = (0, cC.O)(CC), kz(Uz, iz[CC.app.options.appId])
    }

    function Ez(CC, FC, zC) {
      CC = (0, cC.O)(CC), gz(Uz, iz[CC.app.options.appId], FC, zC).catch((CC => DF.error(CC)))
    }

    function Qz(CC, FC, zC) {
      CC = (0, cC.O)(CC), yz(Uz, iz[CC.app.options.appId], FC, zC).catch((CC => DF.error(CC)))
    }

    function Dz(CC, FC) {
      CC = (0, cC.O)(CC), Gz(iz[CC.app.options.appId], FC).catch((CC => DF.error(CC)))
    }

    function uz(CC) {
      Uz ? Uz("set", CC) : pz(CC)
    }

    function qz(CC, FC, zC, IC) {
      CC = (0, cC.O)(CC), wz(Uz, iz[CC.app.options.appId], FC, zC, IC).catch((CC => DF.error(CC)))
    }

    function dz(CC) {
      Uz ? Uz("consent", "update", CC) : vz(CC)
    }
    const hz = "@firebase/analytics",
      Tz = "0.10.0";
    (0, IC.x)(new gC.h(EF, ((CC, FC) => {
      let {
        options: zC
      } = FC;
      return Hz(CC.getProvider("app").getImmediate(), CC.getProvider("installations-internal").getImmediate(), zC)
    }), "PUBLIC")), (0, IC.x)(new gC.h("analytics-internal", (function(CC) {
      try {
        const FC = CC.getProvider(EF).getImmediate();
        return {
          logEvent: (CC, zC, IC) => qz(FC, CC, zC, IC)
        }
      } catch (FC) {
        throw qF.create("interop-component-reg-failed", {
          reason: FC
        })
      }
    }), "PRIVATE")), (0, IC.X)(hz, Tz), (0, IC.X)(hz, Tz, "esm2017")
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);