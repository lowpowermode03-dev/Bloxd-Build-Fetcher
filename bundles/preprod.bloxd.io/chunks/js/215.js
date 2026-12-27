export const id = 215;
export const ids = [215];
export const modules = {
  11001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(116);
    const sZ = "AW-16469618203",
      GZ = !(0, aZ.isMobileApp)();

    function pZ() {
      GZ && window.gtag("config", sZ)
    }

    function yZ() {
      GZ && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${sZ}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10995: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BloxdFirebaseSdk: () => KZ
    });
    var aZ = QZ(1203),
      sZ = QZ(6186),
      GZ = QZ(11001),
      pZ = QZ(128),
      yZ = QZ(116),
      rZ = QZ(2282),
      NZ = QZ(2873);
    const gZ = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var IZ = QZ(2379),
      CZ = QZ(2310);
    class KZ {
      constructor() {}
      static async setup() {
        try {
          return await KZ.setupInternal()
        } catch (ZZ) {
          return console.error("Failed to setup Firebase SDK:", ZZ), null
        }
      }
      static async setupInternal() {
        const ZZ = await Promise.all([QZ.e(340), QZ.e(339)]).then((() => QZ(44404))),
          fZ = await Promise.all([QZ.e(340), QZ.e(341)]).then((() => QZ(44434))),
          vZ = await Promise.all([QZ.e(340), QZ.e(342)]).then((() => QZ(44439))),
          uZ = ZZ.initializeApp({
            ...gZ,
            measurementId: sZ.bloxdGa4MeasurementId
          });
        (0, sZ.setUpGtag)(), window.gtag("config", sZ.bloxdGa4MeasurementId), (0, sZ.markBloxdGa4Configured)(), (0, GZ.e)();
        const qZ = fZ.getAnalytics(uZ),
          zZ = {
            portal: pZ.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        fZ.setUserProperties(qZ, zZ);
        const hZ = vZ.initializeAuth(uZ, {
          persistence: [vZ.indexedDBLocalPersistence, vZ.browserLocalPersistence, vZ.browserSessionPersistence],
          popupRedirectResolver: (0, yZ.isMobileApp)() ? void 0 : vZ.browserPopupRedirectResolver
        });
        vZ.useDeviceLanguage(hZ);
        const oZ = new vZ.GoogleAuthProvider;
        oZ.setCustomParameters({
          prompt: "select_account"
        });
        const nZ = new vZ.OAuthProvider(aZ.o[aZ.e.APPLE]),
          JZ = new vZ.OAuthProvider(aZ.o[aZ.e.MICROSOFT]);
        JZ.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const cZ = {
          [aZ.e.GOOGLE]: oZ,
          [aZ.e.APPLE]: nZ,
          [aZ.e.MICROSOFT]: JZ
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ZZ => {
          const fZ = vZ.onIdTokenChanged(hZ, (QZ => {
            fZ(), ZZ()
          }))
        }));
        const bZ = async ZZ => {
          const fZ = hZ.currentUser;
          return null !== fZ && (await fZ.getIdTokenResult(!1)).signInProvider === aZ.o[ZZ] ? fZ : null
        }, AZ = async ZZ => {
          var fZ;
          const QZ = await bZ(ZZ);
          if (null === QZ) return null;
          const sZ = QZ.providerData.find((fZ => fZ.providerId === aZ.o[ZZ]));
          return null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.email) && void 0 !== fZ ? fZ : QZ.email
        }, WZ = () => {
          const ZZ = hZ.currentUser;
          return async () => {
            var fZ;
            (null === (fZ = hZ.currentUser) || void 0 === fZ ? void 0 : fZ.uid) !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.uid) && (await vZ.signOut(hZ), null !== ZZ && await vZ.updateCurrentUser(hZ, ZZ))
          }
        };
        class SZ extends KZ {
          setUserProperties(ZZ) {
            fZ.setUserProperties(qZ, ZZ)
          }
          onIdTokenChanged(ZZ) {
            vZ.onIdTokenChanged(hZ, ZZ)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ZZ) {
            var fZ;
            const QZ = await vZ.signInWithPopup(hZ, cZ[ZZ]);
            return null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.user) && void 0 !== fZ ? fZ : null
          }
          async getCurrentUser(ZZ) {
            return await bZ(ZZ)
          }
          rememberCurrentUser() {
            return WZ()
          }
          async getCurrentUserEmail(ZZ) {
            return await AZ(ZZ)
          }
          async signOut(ZZ) {
            null !== await this.getCurrentUser(ZZ) && await vZ.signOut(hZ)
          }
        }
        async function LZ(ZZ, fZ) {
          const QZ = await rZ.appBridge.request(`${ZZ}.${fZ}`, {});
          if (null === QZ) return null;
          const aZ = "google" === ZZ ? vZ.GoogleAuthProvider.credential(QZ.idToken) : nZ.credential({
            idToken: QZ.idToken
          });
          return (await vZ.signInWithCredential(hZ, aZ)).user
        }
        class eZ extends KZ {
          setUserProperties(ZZ) {
            fZ.setUserProperties(qZ, ZZ)
          }
          onIdTokenChanged(ZZ) {
            vZ.onIdTokenChanged(hZ, ZZ)
          }
          canSignIn(ZZ) {
            return null !== (0, NZ.d)(ZZ)
          }
          async signInWithPopup(ZZ) {
            const fZ = (0, NZ.d)(ZZ);
            if (null === fZ) return console.warn(`The app can't sign in with ${ZZ}; check canSignIn first`), null;
            try {
              return await LZ(fZ, "signIn")
            } catch (QZ) {
              if (QZ instanceof CZ.d && "timeout" === QZ.code) return null;
              throw (0, IZ.reportClientError)("login_failed", QZ, `app_${fZ}`), QZ
            }
          }
          async getCurrentUser(ZZ) {
            const fZ = await bZ(ZZ);
            if (null !== fZ) return fZ;
            const QZ = (0, NZ.d)(ZZ);
            if (null === QZ) return null;
            try {
              return await LZ(QZ, "getCurrentUser")
            } catch (aZ) {
              return console.error(`Failed to get the current ${ZZ} user from the app:`, aZ), null
            }
          }
          rememberCurrentUser() {
            return WZ()
          }
          async getCurrentUserEmail(ZZ) {
            return await AZ(ZZ)
          }
          async signOut(ZZ) {
            const fZ = (0, NZ.d)(ZZ);
            null !== fZ && rZ.appBridge.request(`${fZ}.signOut`, {}).catch((fZ => {
              console.error(`Failed to sign out of ${ZZ} in the app:`, fZ)
            })), null !== await bZ(ZZ) && await vZ.signOut(hZ)
          }
        }
        return (0, yZ.isMobileApp)() ? (await rZ.appBridge.ready, new eZ) : new SZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);