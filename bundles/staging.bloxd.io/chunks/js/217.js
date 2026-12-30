export const id = 217;
export const ids = [217];
export const modules = {
  11222: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => nD
    });
    var cD = aD(1834),
      mD = aD(104);
    const kD = "AW-16469618203",
      TD = !(0, mD.isMobileApp)() && !cD.d;

    function vD() {
      TD && window.gtag("config", kD)
    }

    function nD() {
      TD && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${kD}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11213: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BloxdFirebaseSdk: () => SD
    });
    var cD = aD(1222),
      mD = aD(6422),
      kD = aD(11222),
      TD = aD(117),
      vD = aD(104),
      nD = aD(2388),
      sD = aD(2975);
    const ID = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var uD = aD(2536),
      yD = aD(2429);
    class SD {
      constructor() {}
      static async setup() {
        try {
          return await SD.setupInternal()
        } catch (DD) {
          return console.error("Failed to setup Firebase SDK:", DD), null
        }
      }
      static async setupInternal() {
        const DD = await Promise.all([aD.e(345), aD.e(344)]).then((() => aD(44686))),
          ED = await Promise.all([aD.e(345), aD.e(346)]).then((() => aD(44722))),
          CD = await Promise.all([aD.e(345), aD.e(347)]).then((() => aD(44724))),
          FD = DD.initializeApp({
            ...ID,
            measurementId: mD.bloxdGa4MeasurementId
          });
        (0, mD.setUpGtag)(), window.gtag("config", mD.bloxdGa4MeasurementId), (0, mD.markBloxdGa4Configured)(), (0, kD.e)();
        const jD = ED.getAnalytics(FD),
          VD = {
            portal: TD.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        ED.setUserProperties(jD, VD);
        const eD = CD.initializeAuth(FD, {
          persistence: [CD.indexedDBLocalPersistence, CD.browserLocalPersistence, CD.browserSessionPersistence],
          popupRedirectResolver: (0, vD.isMobileApp)() ? void 0 : CD.browserPopupRedirectResolver
        });
        CD.useDeviceLanguage(eD);
        const bD = new CD.GoogleAuthProvider;
        bD.setCustomParameters({
          prompt: "select_account"
        });
        const WD = new CD.OAuthProvider(cD.n[cD.e.APPLE]),
          wD = new CD.OAuthProvider(cD.n[cD.e.MICROSOFT]);
        wD.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const MD = {
          [cD.e.GOOGLE]: bD,
          [cD.e.APPLE]: WD,
          [cD.e.MICROSOFT]: wD
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((DD => {
          const ED = CD.onIdTokenChanged(eD, (aD => {
            ED(), DD()
          }))
        }));
        const AD = async DD => {
          const ED = eD.currentUser;
          return null !== ED && (await ED.getIdTokenResult(!1)).signInProvider === cD.n[DD] ? ED : null
        }, PD = async DD => {
          var ED;
          const aD = await AD(DD);
          if (null === aD) return null;
          const mD = aD.providerData.find((ED => ED.providerId === cD.n[DD]));
          return null !== (ED = null === mD || void 0 === mD ? void 0 : mD.email) && void 0 !== ED ? ED : aD.email
        }, ND = () => {
          const DD = eD.currentUser;
          return async () => {
            var ED;
            (null === (ED = eD.currentUser) || void 0 === ED ? void 0 : ED.uid) !== (null === DD || void 0 === DD ? void 0 : DD.uid) && (await CD.signOut(eD), null !== DD && await CD.updateCurrentUser(eD, DD))
          }
        };
        class GD extends SD {
          setUserProperties(DD) {
            ED.setUserProperties(jD, DD)
          }
          onIdTokenChanged(DD) {
            CD.onIdTokenChanged(eD, DD)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(DD) {
            var ED;
            const aD = await CD.signInWithPopup(eD, MD[DD]);
            return null !== (ED = null === aD || void 0 === aD ? void 0 : aD.user) && void 0 !== ED ? ED : null
          }
          async getCurrentUser(DD) {
            return await AD(DD)
          }
          rememberCurrentUser() {
            return ND()
          }
          async getCurrentUserEmail(DD) {
            return await PD(DD)
          }
          async signOut(DD) {
            null !== await this.getCurrentUser(DD) && await CD.signOut(eD)
          }
        }
        async function tD(DD, ED) {
          const aD = await nD.appBridge.request(`${DD}.${ED}`, {});
          if (null === aD) return null;
          const cD = "google" === DD ? CD.GoogleAuthProvider.credential(aD.idToken) : WD.credential({
            idToken: aD.idToken
          });
          return (await CD.signInWithCredential(eD, cD)).user
        }
        class KD extends SD {
          setUserProperties(DD) {
            ED.setUserProperties(jD, DD)
          }
          onIdTokenChanged(DD) {
            CD.onIdTokenChanged(eD, DD)
          }
          canSignIn(DD) {
            return null !== (0, sD.d)(DD)
          }
          async signInWithPopup(DD) {
            const ED = (0, sD.d)(DD);
            if (null === ED) return console.warn(`The app can't sign in with ${DD}; check canSignIn first`), null;
            try {
              return await tD(ED, "signIn")
            } catch (aD) {
              if (aD instanceof yD.e && "timeout" === aD.code) return null;
              throw (0, uD.reportClientError)("login_failed", aD, `app_${ED}`), aD
            }
          }
          async getCurrentUser(DD) {
            const ED = await AD(DD);
            if (null !== ED) return ED;
            const aD = (0, sD.d)(DD);
            if (null === aD) return null;
            try {
              return await tD(aD, "getCurrentUser")
            } catch (cD) {
              return console.error(`Failed to get the current ${DD} user from the app:`, cD), null
            }
          }
          rememberCurrentUser() {
            return ND()
          }
          async getCurrentUserEmail(DD) {
            return await PD(DD)
          }
          async signOut(DD) {
            const ED = (0, sD.d)(DD);
            null !== ED && nD.appBridge.request(`${ED}.signOut`, {}).catch((ED => {
              console.error(`Failed to sign out of ${DD} in the app:`, ED)
            })), null !== await AD(DD) && await CD.signOut(eD)
          }
        }
        return (0, vD.isMobileApp)() ? (await nD.appBridge.ready, new KD) : new GD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);