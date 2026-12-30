export const id = 216;
export const ids = [216];
export const modules = {
  11329: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      e: () => rK
    });
    var pK = iK(1809),
      aK = iK(96);
    const AK = "AW-16469618203",
      XK = !(0, aK.isMobileApp)() && !pK.d;

    function VK() {
      XK && window.gtag("config", AK)
    }

    function rK() {
      XK && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${AK}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11323: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BloxdFirebaseSdk: () => sK
    });
    var pK = iK(1170),
      aK = iK(6393),
      AK = iK(11329),
      XK = iK(102),
      VK = iK(96),
      rK = iK(2380),
      QK = iK(2973);
    const WK = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var UK = iK(2512),
      vK = iK(2423);
    class sK {
      constructor() {}
      static async setup() {
        try {
          return await sK.setupInternal()
        } catch (KK) {
          return console.error("Failed to setup Firebase SDK:", KK), null
        }
      }
      static async setupInternal() {
        const KK = await Promise.all([iK.e(343), iK.e(342)]).then((() => iK(44359))),
          wK = await Promise.all([iK.e(343), iK.e(344)]).then((() => iK(44382))),
          jK = await Promise.all([iK.e(343), iK.e(345)]).then((() => iK(44384))),
          tK = KK.initializeApp({
            ...WK,
            measurementId: aK.bloxdGa4MeasurementId
          });
        (0, aK.setUpGtag)(), window.gtag("config", aK.bloxdGa4MeasurementId), (0, aK.markBloxdGa4Configured)(), (0, AK.b)();
        const RK = wK.getAnalytics(tK),
          cK = {
            portal: XK.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        wK.setUserProperties(RK, cK);
        const PK = jK.initializeAuth(tK, {
          persistence: [jK.indexedDBLocalPersistence, jK.browserLocalPersistence, jK.browserSessionPersistence],
          popupRedirectResolver: (0, VK.isMobileApp)() ? void 0 : jK.browserPopupRedirectResolver
        });
        jK.useDeviceLanguage(PK);
        const uK = new jK.GoogleAuthProvider;
        uK.setCustomParameters({
          prompt: "select_account"
        });
        const YK = new jK.OAuthProvider(pK.l[pK.b.APPLE]),
          qK = new jK.OAuthProvider(pK.l[pK.b.MICROSOFT]);
        qK.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const gK = {
          [pK.b.GOOGLE]: uK,
          [pK.b.APPLE]: YK,
          [pK.b.MICROSOFT]: qK
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((KK => {
          const wK = jK.onIdTokenChanged(PK, (iK => {
            wK(), KK()
          }))
        }));
        const IK = async KK => {
          const wK = PK.currentUser;
          return null !== wK && (await wK.getIdTokenResult(!1)).signInProvider === pK.l[KK] ? wK : null
        }, LK = async KK => {
          var wK;
          const iK = await IK(KK);
          if (null === iK) return null;
          const aK = iK.providerData.find((wK => wK.providerId === pK.l[KK]));
          return null !== (wK = null === aK || void 0 === aK ? void 0 : aK.email) && void 0 !== wK ? wK : iK.email
        }, HK = () => {
          const KK = PK.currentUser;
          return async () => {
            var wK;
            (null === (wK = PK.currentUser) || void 0 === wK ? void 0 : wK.uid) !== (null === KK || void 0 === KK ? void 0 : KK.uid) && (await jK.signOut(PK), null !== KK && await jK.updateCurrentUser(PK, KK))
          }
        };
        class hK extends sK {
          setUserProperties(KK) {
            wK.setUserProperties(RK, KK)
          }
          onIdTokenChanged(KK) {
            jK.onIdTokenChanged(PK, KK)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(KK) {
            var wK;
            const iK = await jK.signInWithPopup(PK, gK[KK]);
            return null !== (wK = null === iK || void 0 === iK ? void 0 : iK.user) && void 0 !== wK ? wK : null
          }
          async getCurrentUser(KK) {
            return await IK(KK)
          }
          rememberCurrentUser() {
            return HK()
          }
          async getCurrentUserEmail(KK) {
            return await LK(KK)
          }
          async signOut(KK) {
            null !== await this.getCurrentUser(KK) && await jK.signOut(PK)
          }
        }
        async function NK(KK, wK) {
          const iK = await rK.appBridge.request(`${KK}.${wK}`, {});
          if (null === iK) return null;
          const pK = "google" === KK ? jK.GoogleAuthProvider.credential(iK.idToken) : YK.credential({
            idToken: iK.idToken
          });
          return (await jK.signInWithCredential(PK, pK)).user
        }
        class bK extends sK {
          setUserProperties(KK) {
            wK.setUserProperties(RK, KK)
          }
          onIdTokenChanged(KK) {
            jK.onIdTokenChanged(PK, KK)
          }
          canSignIn(KK) {
            return null !== (0, QK.c)(KK)
          }
          async signInWithPopup(KK) {
            const wK = (0, QK.c)(KK);
            if (null === wK) return console.warn(`The app can't sign in with ${KK}; check canSignIn first`), null;
            try {
              return await NK(wK, "signIn")
            } catch (iK) {
              if (iK instanceof vK.c && "timeout" === iK.code) return null;
              throw (0, UK.reportClientError)("login_failed", iK, `app_${wK}`), iK
            }
          }
          async getCurrentUser(KK) {
            const wK = await IK(KK);
            if (null !== wK) return wK;
            const iK = (0, QK.c)(KK);
            if (null === iK) return null;
            try {
              return await NK(iK, "getCurrentUser")
            } catch (pK) {
              return console.error(`Failed to get the current ${KK} user from the app:`, pK), null
            }
          }
          rememberCurrentUser() {
            return HK()
          }
          async getCurrentUserEmail(KK) {
            return await LK(KK)
          }
          async signOut(KK) {
            const wK = (0, QK.c)(KK);
            null !== wK && rK.appBridge.request(`${wK}.signOut`, {}).catch((wK => {
              console.error(`Failed to sign out of ${KK} in the app:`, wK)
            })), null !== await IK(KK) && await jK.signOut(PK)
          }
        }
        return (0, VK.isMobileApp)() ? (await rK.appBridge.ready, new bK) : new hK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);