export const id = 211;
export const ids = [211];
export const modules = {
  10254: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => SI
    });
    var AI = eI(121);
    const XI = "AW-16469618203",
      aI = !(0, AI.isMobileApp)();

    function KI() {
      aI && window.gtag("config", XI)
    }

    function SI() {
      aI && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${XI}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10246: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BloxdFirebaseSdk: () => HI
    });
    var AI = eI(1160),
      XI = eI(5639),
      aI = eI(10254),
      KI = eI(131),
      SI = eI(121),
      fI = eI(2225),
      GI = eI(2773);
    const uI = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var yI = eI(2337),
      TI = eI(2260);
    class HI {
      constructor() {}
      static async setup() {
        try {
          return await HI.setupInternal()
        } catch (II) {
          return console.error("Failed to setup Firebase SDK:", II), null
        }
      }
      static async setupInternal() {
        const II = await Promise.all([eI.e(339), eI.e(338)]).then((() => eI(43838))),
          LI = await Promise.all([eI.e(339), eI.e(340)]).then((() => eI(43871))),
          vI = await Promise.all([eI.e(339), eI.e(341)]).then((() => eI(43875))),
          cI = II.initializeApp({
            ...uI,
            measurementId: XI.bloxdGa4MeasurementId
          });
        (0, XI.setUpGtag)(), window.gtag("config", XI.bloxdGa4MeasurementId), (0, XI.markBloxdGa4Configured)(), (0, aI.b)();
        const JI = LI.getAnalytics(cI),
          BI = {
            portal: KI.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        LI.setUserProperties(JI, BI);
        const hI = vI.initializeAuth(cI, {
          persistence: [vI.indexedDBLocalPersistence, vI.browserLocalPersistence, vI.browserSessionPersistence],
          popupRedirectResolver: (0, SI.isMobileApp)() ? void 0 : vI.browserPopupRedirectResolver
        });
        vI.useDeviceLanguage(hI);
        const pI = new vI.GoogleAuthProvider;
        pI.setCustomParameters({
          prompt: "select_account"
        });
        const zI = new vI.OAuthProvider(AI.k[AI.b.APPLE]),
          dI = new vI.OAuthProvider(AI.k[AI.b.MICROSOFT]);
        dI.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const CI = {
          [AI.b.GOOGLE]: pI,
          [AI.b.APPLE]: zI,
          [AI.b.MICROSOFT]: dI
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((II => {
          const LI = vI.onIdTokenChanged(hI, (eI => {
            LI(), II()
          }))
        }));
        const wI = async II => {
          const LI = hI.currentUser;
          return null !== LI && (await LI.getIdTokenResult(!1)).signInProvider === AI.k[II] ? LI : null
        }, mI = async II => {
          var LI;
          const eI = await wI(II);
          if (null === eI) return null;
          const XI = eI.providerData.find((LI => LI.providerId === AI.k[II]));
          return null !== (LI = null === XI || void 0 === XI ? void 0 : XI.email) && void 0 !== LI ? LI : eI.email
        };
        class UI extends HI {
          setUserProperties(II) {
            LI.setUserProperties(JI, II)
          }
          onIdTokenChanged(II) {
            vI.onIdTokenChanged(hI, II)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(II) {
            var LI;
            const eI = await vI.signInWithPopup(hI, CI[II]);
            return null !== (LI = null === eI || void 0 === eI ? void 0 : eI.user) && void 0 !== LI ? LI : null
          }
          async getCurrentUser(II) {
            return await wI(II)
          }
          async getCurrentUserEmail(II) {
            return await mI(II)
          }
          async signOut(II) {
            null !== await this.getCurrentUser(II) && await vI.signOut(hI)
          }
        }
        async function sI(II, LI) {
          const eI = await fI.appBridge.request(`${II}.${LI}`, {});
          if (null === eI) return null;
          const AI = "google" === II ? vI.GoogleAuthProvider.credential(eI.idToken) : zI.credential({
            idToken: eI.idToken
          });
          return (await vI.signInWithCredential(hI, AI)).user
        }
        class WI extends HI {
          setUserProperties(II) {
            LI.setUserProperties(JI, II)
          }
          onIdTokenChanged(II) {
            vI.onIdTokenChanged(hI, II)
          }
          canSignIn(II) {
            return null !== (0, GI.d)(II)
          }
          async signInWithPopup(II) {
            const LI = (0, GI.d)(II);
            if (null === LI) return console.warn(`The app can't sign in with ${II}; check canSignIn first`), null;
            try {
              return await sI(LI, "signIn")
            } catch (eI) {
              if (eI instanceof TI.e && "timeout" === eI.code) return null;
              throw (0, yI.reportClientError)("login_failed", eI, `app_${LI}`), eI
            }
          }
          async getCurrentUser(II) {
            const LI = await wI(II);
            if (null !== LI) return LI;
            const eI = (0, GI.d)(II);
            if (null === eI) return null;
            try {
              return await sI(eI, "getCurrentUser")
            } catch (AI) {
              return console.error(`Failed to get the current ${II} user from the app:`, AI), null
            }
          }
          async getCurrentUserEmail(II) {
            return await mI(II)
          }
          async signOut(II) {
            const LI = (0, GI.d)(II);
            null !== LI && fI.appBridge.request(`${LI}.signOut`, {}).catch((LI => {
              console.error(`Failed to sign out of ${II} in the app:`, LI)
            })), null !== await wI(II) && await vI.signOut(hI)
          }
        }
        return (0, SI.isMobileApp)() ? (await fI.appBridge.ready, new WI) : new UI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);