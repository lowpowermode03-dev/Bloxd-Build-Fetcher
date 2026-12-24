export const id = 214;
export const ids = [214];
export const modules = {
  10770: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      f: () => li
    });
    var ei = Ui(121);
    const Ri = "AW-16469618203",
      Wi = !(0, ei.isMobileApp)();

    function mi() {
      Wi && window.gtag("config", Ri)
    }

    function li() {
      Wi && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Ri}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10764: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BloxdFirebaseSdk: () => Di
    });
    var ei = Ui(1182),
      Ri = Ui(6083),
      Wi = Ui(10770),
      mi = Ui(135),
      li = Ui(121),
      Gi = Ui(2319),
      Ii = Ui(2833);
    const vi = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Si = Ui(2396),
      Pi = Ui(2345);
    class Di {
      constructor() {}
      static async setup() {
        try {
          return await Di.setupInternal()
        } catch (ii) {
          return console.error("Failed to setup Firebase SDK:", ii), null
        }
      }
      static async setupInternal() {
        const ii = await Promise.all([Ui.e(340), Ui.e(339)]).then((() => Ui(43874))),
          ui = await Promise.all([Ui.e(340), Ui.e(341)]).then((() => Ui(43903))),
          Zi = await Promise.all([Ui.e(340), Ui.e(342)]).then((() => Ui(43907))),
          Xi = ii.initializeApp({
            ...vi,
            measurementId: Ri.bloxdGa4MeasurementId
          });
        (0, Ri.setUpGtag)(), window.gtag("config", Ri.bloxdGa4MeasurementId), (0, Ri.markBloxdGa4Configured)(), (0, Wi.b)();
        const Qi = ui.getAnalytics(Xi),
          zi = {
            portal: mi.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        ui.setUserProperties(Qi, zi);
        const Yi = Zi.initializeAuth(Xi, {
          persistence: [Zi.indexedDBLocalPersistence, Zi.browserLocalPersistence, Zi.browserSessionPersistence],
          popupRedirectResolver: (0, li.isMobileApp)() ? void 0 : Zi.browserPopupRedirectResolver
        });
        Zi.useDeviceLanguage(Yi);
        const di = new Zi.GoogleAuthProvider;
        di.setCustomParameters({
          prompt: "select_account"
        });
        const si = new Zi.OAuthProvider(ei.m[ei.d.APPLE]),
          Oi = new Zi.OAuthProvider(ei.m[ei.d.MICROSOFT]);
        Oi.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const ti = {
          [ei.d.GOOGLE]: di,
          [ei.d.APPLE]: si,
          [ei.d.MICROSOFT]: Oi
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ii => {
          const ui = Zi.onIdTokenChanged(Yi, (Ui => {
            ui(), ii()
          }))
        }));
        const Ti = async ii => {
          const ui = Yi.currentUser;
          return null !== ui && (await ui.getIdTokenResult(!1)).signInProvider === ei.m[ii] ? ui : null
        }, qi = async ii => {
          var ui;
          const Ui = await Ti(ii);
          if (null === Ui) return null;
          const Ri = Ui.providerData.find((ui => ui.providerId === ei.m[ii]));
          return null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.email) && void 0 !== ui ? ui : Ui.email
        };
        class gi extends Di {
          setUserProperties(ii) {
            ui.setUserProperties(Qi, ii)
          }
          onIdTokenChanged(ii) {
            Zi.onIdTokenChanged(Yi, ii)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ii) {
            var ui;
            const Ui = await Zi.signInWithPopup(Yi, ti[ii]);
            return null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.user) && void 0 !== ui ? ui : null
          }
          async getCurrentUser(ii) {
            return await Ti(ii)
          }
          async getCurrentUserEmail(ii) {
            return await qi(ii)
          }
          async signOut(ii) {
            null !== await this.getCurrentUser(ii) && await Zi.signOut(Yi)
          }
        }
        async function ri(ii, ui) {
          const Ui = await Gi.appBridge.request(`${ii}.${ui}`, {});
          if (null === Ui) return null;
          const ei = "google" === ii ? Zi.GoogleAuthProvider.credential(Ui.idToken) : si.credential({
            idToken: Ui.idToken
          });
          return (await Zi.signInWithCredential(Yi, ei)).user
        }
        class ki extends Di {
          setUserProperties(ii) {
            ui.setUserProperties(Qi, ii)
          }
          onIdTokenChanged(ii) {
            Zi.onIdTokenChanged(Yi, ii)
          }
          canSignIn(ii) {
            return null !== (0, Ii.e)(ii)
          }
          async signInWithPopup(ii) {
            const ui = (0, Ii.e)(ii);
            if (null === ui) return console.warn(`The app can't sign in with ${ii}; check canSignIn first`), null;
            try {
              return await ri(ui, "signIn")
            } catch (Ui) {
              if (Ui instanceof Pi.d && "timeout" === Ui.code) return null;
              throw (0, Si.reportClientError)("login_failed", Ui, `app_${ui}`), Ui
            }
          }
          async getCurrentUser(ii) {
            const ui = await Ti(ii);
            if (null !== ui) return ui;
            const Ui = (0, Ii.e)(ii);
            if (null === Ui) return null;
            try {
              return await ri(Ui, "getCurrentUser")
            } catch (ei) {
              return console.error(`Failed to get the current ${ii} user from the app:`, ei), null
            }
          }
          async getCurrentUserEmail(ii) {
            return await qi(ii)
          }
          async signOut(ii) {
            const ui = (0, Ii.e)(ii);
            null !== ui && Gi.appBridge.request(`${ui}.signOut`, {}).catch((ui => {
              console.error(`Failed to sign out of ${ii} in the app:`, ui)
            })), null !== await Ti(ii) && await Zi.signOut(Yi)
          }
        }
        return (0, li.isMobileApp)() ? (await Gi.appBridge.ready, new ki) : new gi
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);