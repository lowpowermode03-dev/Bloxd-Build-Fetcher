export const id = 214;
export const ids = [214];
export const modules = {
  10751: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      e: () => Lt
    });
    var kt = Bt(112);
    const St = "AW-16469618203",
      Nt = !(0, kt.isMobileApp)();

    function gt() {
      Nt && window.gtag("config", St)
    }

    function Lt() {
      Nt && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${St}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10748: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BloxdFirebaseSdk: () => Ut
    });
    var kt = Bt(1156),
      St = Bt(5939),
      Nt = Bt(10751),
      gt = Bt(122),
      Lt = Bt(112),
      Yt = Bt(2256),
      Dt = Bt(2812);
    const dt = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var xt = Bt(2362),
      nt = Bt(2297);
    class Ut {
      constructor() {}
      static async setup() {
        try {
          return await Ut.setupInternal()
        } catch (tt) {
          return console.error("Failed to setup Firebase SDK:", tt), null
        }
      }
      static async setupInternal() {
        const tt = await Promise.all([Bt.e(340), Bt.e(339)]).then((() => Bt(43915))),
          rt = await Promise.all([Bt.e(340), Bt.e(341)]).then((() => Bt(43954))),
          Mt = await Promise.all([Bt.e(340), Bt.e(342)]).then((() => Bt(43960))),
          it = tt.initializeApp({
            ...dt,
            measurementId: St.bloxdGa4MeasurementId
          });
        (0, St.setUpGtag)(), window.gtag("config", St.bloxdGa4MeasurementId), (0, St.markBloxdGa4Configured)(), (0, Nt.b)();
        const Wt = rt.getAnalytics(it),
          ft = {
            portal: gt.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        rt.setUserProperties(Wt, ft);
        const Kt = Mt.initializeAuth(it, {
          persistence: [Mt.indexedDBLocalPersistence, Mt.browserLocalPersistence, Mt.browserSessionPersistence],
          popupRedirectResolver: (0, Lt.isMobileApp)() ? void 0 : Mt.browserPopupRedirectResolver
        });
        Mt.useDeviceLanguage(Kt);
        const Zt = new Mt.GoogleAuthProvider;
        Zt.setCustomParameters({
          prompt: "select_account"
        });
        const Xt = new Mt.OAuthProvider(kt.l[kt.c.APPLE]),
          Qt = new Mt.OAuthProvider(kt.l[kt.c.MICROSOFT]);
        Qt.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const wt = {
          [kt.c.GOOGLE]: Zt,
          [kt.c.APPLE]: Xt,
          [kt.c.MICROSOFT]: Qt
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((tt => {
          const rt = Mt.onIdTokenChanged(Kt, (Bt => {
            rt(), tt()
          }))
        }));
        const ht = async tt => {
          const rt = Kt.currentUser;
          return null !== rt && (await rt.getIdTokenResult(!1)).signInProvider === kt.l[tt] ? rt : null
        }, Ot = async tt => {
          var rt;
          const Bt = await ht(tt);
          if (null === Bt) return null;
          const St = Bt.providerData.find((rt => rt.providerId === kt.l[tt]));
          return null !== (rt = null === St || void 0 === St ? void 0 : St.email) && void 0 !== rt ? rt : Bt.email
        };
        class jt extends Ut {
          setUserProperties(tt) {
            rt.setUserProperties(Wt, tt)
          }
          onIdTokenChanged(tt) {
            Mt.onIdTokenChanged(Kt, tt)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(tt) {
            var rt;
            const Bt = await Mt.signInWithPopup(Kt, wt[tt]);
            return null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.user) && void 0 !== rt ? rt : null
          }
          async getCurrentUser(tt) {
            return await ht(tt)
          }
          async getCurrentUserEmail(tt) {
            return await Ot(tt)
          }
          async signOut(tt) {
            null !== await this.getCurrentUser(tt) && await Mt.signOut(Kt)
          }
        }
        async function Pt(tt, rt) {
          const Bt = await Yt.appBridge.request(`${tt}.${rt}`, {});
          if (null === Bt) return null;
          const kt = "google" === tt ? Mt.GoogleAuthProvider.credential(Bt.idToken) : Xt.credential({
            idToken: Bt.idToken
          });
          return (await Mt.signInWithCredential(Kt, kt)).user
        }
        class ct extends Ut {
          setUserProperties(tt) {
            rt.setUserProperties(Wt, tt)
          }
          onIdTokenChanged(tt) {
            Mt.onIdTokenChanged(Kt, tt)
          }
          canSignIn(tt) {
            return null !== (0, Dt.d)(tt)
          }
          async signInWithPopup(tt) {
            const rt = (0, Dt.d)(tt);
            if (null === rt) return console.warn(`The app can't sign in with ${tt}; check canSignIn first`), null;
            try {
              return await Pt(rt, "signIn")
            } catch (Bt) {
              if (Bt instanceof nt.c && "timeout" === Bt.code) return null;
              throw (0, xt.reportClientError)("login_failed", Bt, `app_${rt}`), Bt
            }
          }
          async getCurrentUser(tt) {
            const rt = await ht(tt);
            if (null !== rt) return rt;
            const Bt = (0, Dt.d)(tt);
            if (null === Bt) return null;
            try {
              return await Pt(Bt, "getCurrentUser")
            } catch (kt) {
              return console.error(`Failed to get the current ${tt} user from the app:`, kt), null
            }
          }
          async getCurrentUserEmail(tt) {
            return await Ot(tt)
          }
          async signOut(tt) {
            const rt = (0, Dt.d)(tt);
            null !== rt && Yt.appBridge.request(`${rt}.signOut`, {}).catch((rt => {
              console.error(`Failed to sign out of ${tt} in the app:`, rt)
            })), null !== await ht(tt) && await Mt.signOut(Kt)
          }
        }
        return (0, Lt.isMobileApp)() ? (await Yt.appBridge.ready, new ct) : new jt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);