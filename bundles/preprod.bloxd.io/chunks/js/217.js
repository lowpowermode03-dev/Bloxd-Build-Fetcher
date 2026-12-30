export const id = 217;
export const ids = [217];
export const modules = {
  11204: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      h: () => Ym
    });
    var am = Qm(1770),
      Xm = Qm(89);
    const Om = "AW-16469618203",
      nm = !(0, Xm.isMobileApp)() && !am.b;

    function gm() {
      nm && window.gtag("config", Om)
    }

    function Ym() {
      nm && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11197: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BloxdFirebaseSdk: () => Fm
    });
    var am = Qm(1165),
      Xm = Qm(6423),
      Om = Qm(11204),
      nm = Qm(102),
      gm = Qm(89),
      Ym = Qm(2345),
      cm = Qm(2929);
    const Km = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var ym = Qm(2469),
      em = Qm(2358);
    class Fm {
      constructor() {}
      static async setup() {
        try {
          return await Fm.setupInternal()
        } catch (mm) {
          return console.error("Failed to setup Firebase SDK:", mm), null
        }
      }
      static async setupInternal() {
        const mm = await Promise.all([Qm.e(345), Qm.e(344)]).then((() => Qm(44322))),
          xm = await Promise.all([Qm.e(345), Qm.e(346)]).then((() => Qm(44352))),
          bm = await Promise.all([Qm.e(345), Qm.e(347)]).then((() => Qm(44361))),
          Vm = mm.initializeApp({
            ...Km,
            measurementId: Xm.bloxdGa4MeasurementId
          });
        (0, Xm.setUpGtag)(), window.gtag("config", Xm.bloxdGa4MeasurementId), (0, Xm.markBloxdGa4Configured)(), (0, Om.d)();
        const Dm = xm.getAnalytics(Vm),
          um = {
            portal: nm.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        xm.setUserProperties(Dm, um);
        const Pm = bm.initializeAuth(Vm, {
          persistence: [bm.indexedDBLocalPersistence, bm.browserLocalPersistence, bm.browserSessionPersistence],
          popupRedirectResolver: (0, gm.isMobileApp)() ? void 0 : bm.browserPopupRedirectResolver
        });
        bm.useDeviceLanguage(Pm);
        const tm = new bm.GoogleAuthProvider;
        tm.setCustomParameters({
          prompt: "select_account"
        });
        const Jm = new bm.OAuthProvider(am.k[am.b.APPLE]),
          Am = new bm.OAuthProvider(am.k[am.b.MICROSOFT]);
        Am.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Zm = {
          [am.b.GOOGLE]: tm,
          [am.b.APPLE]: Jm,
          [am.b.MICROSOFT]: Am
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((mm => {
          const xm = bm.onIdTokenChanged(Pm, (Qm => {
            xm(), mm()
          }))
        }));
        const km = async mm => {
          const xm = Pm.currentUser;
          return null !== xm && (await xm.getIdTokenResult(!1)).signInProvider === am.k[mm] ? xm : null
        }, om = async mm => {
          var xm;
          const Qm = await km(mm);
          if (null === Qm) return null;
          const Xm = Qm.providerData.find((xm => xm.providerId === am.k[mm]));
          return null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.email) && void 0 !== xm ? xm : Qm.email
        }, Sm = () => {
          const mm = Pm.currentUser;
          return async () => {
            var xm;
            (null === (xm = Pm.currentUser) || void 0 === xm ? void 0 : xm.uid) !== (null === mm || void 0 === mm ? void 0 : mm.uid) && (await bm.signOut(Pm), null !== mm && await bm.updateCurrentUser(Pm, mm))
          }
        };
        class Tm extends Fm {
          setUserProperties(mm) {
            xm.setUserProperties(Dm, mm)
          }
          onIdTokenChanged(mm) {
            bm.onIdTokenChanged(Pm, mm)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(mm) {
            var xm;
            const Qm = await bm.signInWithPopup(Pm, Zm[mm]);
            return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.user) && void 0 !== xm ? xm : null
          }
          async getCurrentUser(mm) {
            return await km(mm)
          }
          rememberCurrentUser() {
            return Sm()
          }
          async getCurrentUserEmail(mm) {
            return await om(mm)
          }
          async signOut(mm) {
            null !== await this.getCurrentUser(mm) && await bm.signOut(Pm)
          }
        }
        async function rm(mm, xm) {
          const Qm = await Ym.appBridge.request(`${mm}.${xm}`, {});
          if (null === Qm) return null;
          const am = "google" === mm ? bm.GoogleAuthProvider.credential(Qm.idToken) : Jm.credential({
            idToken: Qm.idToken
          });
          return (await bm.signInWithCredential(Pm, am)).user
        }
        class dm extends Fm {
          setUserProperties(mm) {
            xm.setUserProperties(Dm, mm)
          }
          onIdTokenChanged(mm) {
            bm.onIdTokenChanged(Pm, mm)
          }
          canSignIn(mm) {
            return null !== (0, cm.c)(mm)
          }
          async signInWithPopup(mm) {
            const xm = (0, cm.c)(mm);
            if (null === xm) return console.warn(`The app can't sign in with ${mm}; check canSignIn first`), null;
            try {
              return await rm(xm, "signIn")
            } catch (Qm) {
              if (Qm instanceof em.c && "timeout" === Qm.code) return null;
              throw (0, ym.reportClientError)("login_failed", Qm, `app_${xm}`), Qm
            }
          }
          async getCurrentUser(mm) {
            const xm = await km(mm);
            if (null !== xm) return xm;
            const Qm = (0, cm.c)(mm);
            if (null === Qm) return null;
            try {
              return await rm(Qm, "getCurrentUser")
            } catch (am) {
              return console.error(`Failed to get the current ${mm} user from the app:`, am), null
            }
          }
          rememberCurrentUser() {
            return Sm()
          }
          async getCurrentUserEmail(mm) {
            return await om(mm)
          }
          async signOut(mm) {
            const xm = (0, cm.c)(mm);
            null !== xm && Ym.appBridge.request(`${xm}.signOut`, {}).catch((xm => {
              console.error(`Failed to sign out of ${mm} in the app:`, xm)
            })), null !== await km(mm) && await bm.signOut(Pm)
          }
        }
        return (0, gm.isMobileApp)() ? (await Ym.appBridge.ready, new dm) : new Tm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);