export const id = 211;
export const ids = [211];
export const modules = {
  10487: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      f: () => Hk
    });
    var Qk = Gk(110);
    const hk = "AW-16469618203",
      ck = !(0, Qk.isMobileApp)();

    function xk() {
      ck && window.gtag("config", hk)
    }

    function Hk() {
      ck && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10484: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BloxdFirebaseSdk: () => nk
    });
    var Qk = Gk(1143),
      hk = Gk(5800),
      ck = Gk(10487),
      xk = Gk(119),
      Hk = Gk(110),
      Jk = Gk(2231),
      dk = Gk(2820);
    const Zk = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var jk = Gk(2349),
      Mk = Gk(2266);
    class nk {
      constructor() {}
      static async setup() {
        try {
          return await nk.setupInternal()
        } catch (kk) {
          return console.error("Failed to setup Firebase SDK:", kk), null
        }
      }
      static async setupInternal() {
        const kk = await Promise.all([Gk.e(339), Gk.e(338)]).then((() => Gk(43927))),
          mk = await Promise.all([Gk.e(339), Gk.e(340)]).then((() => Gk(43948))),
          ek = await Promise.all([Gk.e(339), Gk.e(341)]).then((() => Gk(43956))),
          Xk = kk.initializeApp({
            ...Zk,
            measurementId: hk.bloxdGa4MeasurementId
          });
        (0, hk.setUpGtag)(), window.gtag("config", hk.bloxdGa4MeasurementId), (0, hk.markBloxdGa4Configured)(), (0, ck.b)();
        const Uk = mk.getAnalytics(Xk),
          gk = {
            portal: xk.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        mk.setUserProperties(Uk, gk);
        const lk = ek.initializeAuth(Xk, {
          persistence: [ek.indexedDBLocalPersistence, ek.browserLocalPersistence, ek.browserSessionPersistence],
          popupRedirectResolver: (0, Hk.isMobileApp)() ? void 0 : ek.browserPopupRedirectResolver
        });
        ek.useDeviceLanguage(lk);
        const pk = new ek.GoogleAuthProvider;
        pk.setCustomParameters({
          prompt: "select_account"
        });
        const qk = new ek.OAuthProvider(Qk.n[Qk.e.APPLE]),
          Ck = new ek.OAuthProvider(Qk.n[Qk.e.MICROSOFT]);
        Ck.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Rk = {
          [Qk.e.GOOGLE]: pk,
          [Qk.e.APPLE]: qk,
          [Qk.e.MICROSOFT]: Ck
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((kk => {
          const mk = ek.onIdTokenChanged(lk, (Gk => {
            mk(), kk()
          }))
        }));
        const Pk = async kk => {
          const mk = lk.currentUser;
          return null !== mk && (await mk.getIdTokenResult(!1)).signInProvider === Qk.n[kk] ? mk : null
        }, Lk = async kk => {
          var mk;
          const Gk = await Pk(kk);
          if (null === Gk) return null;
          const hk = Gk.providerData.find((mk => mk.providerId === Qk.n[kk]));
          return null !== (mk = null === hk || void 0 === hk ? void 0 : hk.email) && void 0 !== mk ? mk : Gk.email
        };
        class ik extends nk {
          setUserProperties(kk) {
            mk.setUserProperties(Uk, kk)
          }
          onIdTokenChanged(kk) {
            ek.onIdTokenChanged(lk, kk)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(kk) {
            var mk;
            const Gk = await ek.signInWithPopup(lk, Rk[kk]);
            return null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.user) && void 0 !== mk ? mk : null
          }
          async getCurrentUser(kk) {
            return await Pk(kk)
          }
          async getCurrentUserEmail(kk) {
            return await Lk(kk)
          }
          async signOut(kk) {
            null !== await this.getCurrentUser(kk) && await ek.signOut(lk)
          }
        }
        async function Ik(kk, mk) {
          const Gk = await Jk.appBridge.request(`${kk}.${mk}`, {});
          if (null === Gk) return null;
          const Qk = "google" === kk ? ek.GoogleAuthProvider.credential(Gk.idToken) : qk.credential({
            idToken: Gk.idToken
          });
          return (await ek.signInWithCredential(lk, Qk)).user
        }
        class Tk extends nk {
          setUserProperties(kk) {
            mk.setUserProperties(Uk, kk)
          }
          onIdTokenChanged(kk) {
            ek.onIdTokenChanged(lk, kk)
          }
          canSignIn(kk) {
            return null !== (0, dk.c)(kk)
          }
          async signInWithPopup(kk) {
            const mk = (0, dk.c)(kk);
            if (null === mk) return console.warn(`The app can't sign in with ${kk}; check canSignIn first`), null;
            try {
              return await Ik(mk, "signIn")
            } catch (Gk) {
              if (Gk instanceof Mk.b && "timeout" === Gk.code) return null;
              throw (0, jk.reportClientError)("login_failed", Gk, `app_${mk}`), Gk
            }
          }
          async getCurrentUser(kk) {
            const mk = await Pk(kk);
            if (null !== mk) return mk;
            const Gk = (0, dk.c)(kk);
            if (null === Gk) return null;
            try {
              return await Ik(Gk, "getCurrentUser")
            } catch (Qk) {
              return console.error(`Failed to get the current ${kk} user from the app:`, Qk), null
            }
          }
          async getCurrentUserEmail(kk) {
            return await Lk(kk)
          }
          async signOut(kk) {
            const mk = (0, dk.c)(kk);
            null !== mk && Jk.appBridge.request(`${mk}.signOut`, {}).catch((mk => {
              console.error(`Failed to sign out of ${kk} in the app:`, mk)
            })), null !== await Pk(kk) && await ek.signOut(lk)
          }
        }
        return (0, Hk.isMobileApp)() ? (await Jk.appBridge.ready, new Tk) : new ik
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);