export const id = 216;
export const ids = [216];
export const modules = {
  11200: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      c: () => Pm
    });
    var dm = Um(1777),
      xm = Um(92);
    const Am = "AW-16469618203",
      Dm = !(0, xm.isMobileApp)() && !dm.c;

    function Bm() {
      Dm && window.gtag("config", Am)
    }

    function Pm() {
      Dm && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Am}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11192: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BloxdFirebaseSdk: () => am
    });
    var dm = Um(1176),
      xm = Um(6337),
      Am = Um(11200),
      Dm = Um(106),
      Bm = Um(92),
      Pm = Um(2347),
      Lm = Um(2964);
    const Fm = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var hm = Um(2483),
      bm = Um(2388);
    class am {
      constructor() {}
      static async setup() {
        try {
          return await am.setupInternal()
        } catch (mm) {
          return console.error("Failed to setup Firebase SDK:", mm), null
        }
      }
      static async setupInternal() {
        const mm = await Promise.all([Um.e(343), Um.e(342)]).then((() => Um(44678))),
          Hm = await Promise.all([Um.e(343), Um.e(344)]).then((() => Um(44710))),
          km = await Promise.all([Um.e(343), Um.e(345)]).then((() => Um(44715))),
          Rm = mm.initializeApp({
            ...Fm,
            measurementId: xm.bloxdGa4MeasurementId
          });
        (0, xm.setUpGtag)(), window.gtag("config", xm.bloxdGa4MeasurementId), (0, xm.markBloxdGa4Configured)(), (0, Am.b)();
        const lm = Hm.getAnalytics(Rm),
          Im = {
            portal: Dm.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Hm.setUserProperties(lm, Im);
        const Nm = km.initializeAuth(Rm, {
          persistence: [km.indexedDBLocalPersistence, km.browserLocalPersistence, km.browserSessionPersistence],
          popupRedirectResolver: (0, Bm.isMobileApp)() ? void 0 : km.browserPopupRedirectResolver
        });
        km.useDeviceLanguage(Nm);
        const sm = new km.GoogleAuthProvider;
        sm.setCustomParameters({
          prompt: "select_account"
        });
        const pm = new km.OAuthProvider(dm.i[dm.b.APPLE]),
          Mm = new km.OAuthProvider(dm.i[dm.b.MICROSOFT]);
        Mm.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Km = {
          [dm.b.GOOGLE]: sm,
          [dm.b.APPLE]: pm,
          [dm.b.MICROSOFT]: Mm
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((mm => {
          const Hm = km.onIdTokenChanged(Nm, (Um => {
            Hm(), mm()
          }))
        }));
        const Qm = async mm => {
          const Hm = Nm.currentUser;
          return null !== Hm && (await Hm.getIdTokenResult(!1)).signInProvider === dm.i[mm] ? Hm : null
        }, qm = async mm => {
          var Hm;
          const Um = await Qm(mm);
          if (null === Um) return null;
          const xm = Um.providerData.find((Hm => Hm.providerId === dm.i[mm]));
          return null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.email) && void 0 !== Hm ? Hm : Um.email
        }, cm = () => {
          const mm = Nm.currentUser;
          return async () => {
            var Hm;
            (null === (Hm = Nm.currentUser) || void 0 === Hm ? void 0 : Hm.uid) !== (null === mm || void 0 === mm ? void 0 : mm.uid) && (await km.signOut(Nm), null !== mm && await km.updateCurrentUser(Nm, mm))
          }
        };
        class Xm extends am {
          setUserProperties(mm) {
            Hm.setUserProperties(lm, mm)
          }
          onIdTokenChanged(mm) {
            km.onIdTokenChanged(Nm, mm)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(mm) {
            var Hm;
            const Um = await km.signInWithPopup(Nm, Km[mm]);
            return null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.user) && void 0 !== Hm ? Hm : null
          }
          async getCurrentUser(mm) {
            return await Qm(mm)
          }
          rememberCurrentUser() {
            return cm()
          }
          async getCurrentUserEmail(mm) {
            return await qm(mm)
          }
          async signOut(mm) {
            null !== await this.getCurrentUser(mm) && await km.signOut(Nm)
          }
        }
        async function tm(mm, Hm) {
          const Um = await Pm.appBridge.request(`${mm}.${Hm}`, {});
          if (null === Um) return null;
          const dm = "google" === mm ? km.GoogleAuthProvider.credential(Um.idToken) : pm.credential({
            idToken: Um.idToken
          });
          return (await km.signInWithCredential(Nm, dm)).user
        }
        class jm extends am {
          setUserProperties(mm) {
            Hm.setUserProperties(lm, mm)
          }
          onIdTokenChanged(mm) {
            km.onIdTokenChanged(Nm, mm)
          }
          canSignIn(mm) {
            return null !== (0, Lm.b)(mm)
          }
          async signInWithPopup(mm) {
            const Hm = (0, Lm.b)(mm);
            if (null === Hm) return console.warn(`The app can't sign in with ${mm}; check canSignIn first`), null;
            try {
              return await tm(Hm, "signIn")
            } catch (Um) {
              if (Um instanceof bm.c && "timeout" === Um.code) return null;
              throw (0, hm.reportClientError)("login_failed", Um, `app_${Hm}`), Um
            }
          }
          async getCurrentUser(mm) {
            const Hm = await Qm(mm);
            if (null !== Hm) return Hm;
            const Um = (0, Lm.b)(mm);
            if (null === Um) return null;
            try {
              return await tm(Um, "getCurrentUser")
            } catch (dm) {
              return console.error(`Failed to get the current ${mm} user from the app:`, dm), null
            }
          }
          rememberCurrentUser() {
            return cm()
          }
          async getCurrentUserEmail(mm) {
            return await qm(mm)
          }
          async signOut(mm) {
            const Hm = (0, Lm.b)(mm);
            null !== Hm && Pm.appBridge.request(`${Hm}.signOut`, {}).catch((Hm => {
              console.error(`Failed to sign out of ${mm} in the app:`, Hm)
            })), null !== await Qm(mm) && await km.signOut(Nm)
          }
        }
        return (0, Bm.isMobileApp)() ? (await Pm.appBridge.ready, new jm) : new Xm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);