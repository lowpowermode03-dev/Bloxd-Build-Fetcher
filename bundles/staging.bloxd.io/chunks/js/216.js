export const id = 216;
export const ids = [216];
export const modules = {
  11026: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      i: () => Zh
    });
    var xh = Bh(1772),
      Vh = Bh(87);
    const kh = "AW-16469618203",
      Oh = !(0, Vh.isMobileApp)() && !xh.c;

    function vh() {
      Oh && window.gtag("config", kh)
    }

    function Zh() {
      Oh && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${kh}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11019: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BloxdFirebaseSdk: () => Th
    });
    var xh = Bh(1167),
      Vh = Bh(6229),
      kh = Bh(11026),
      Oh = Bh(93),
      vh = Bh(87),
      Zh = Bh(2280),
      Rh = Bh(2874);
    const nh = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var oh = Bh(2419),
      Wh = Bh(2319);
    class Th {
      constructor() {}
      static async setup() {
        try {
          return await Th.setupInternal()
        } catch (hh) {
          return console.error("Failed to setup Firebase SDK:", hh), null
        }
      }
      static async setupInternal() {
        const hh = await Promise.all([Bh.e(343), Bh.e(342)]).then((() => Bh(44332))),
          bh = await Promise.all([Bh.e(343), Bh.e(344)]).then((() => Bh(44365))),
          Hh = await Promise.all([Bh.e(343), Bh.e(345)]).then((() => Bh(44367))),
          th = hh.initializeApp({
            ...nh,
            measurementId: Vh.bloxdGa4MeasurementId
          });
        (0, Vh.setUpGtag)(), window.gtag("config", Vh.bloxdGa4MeasurementId), (0, Vh.markBloxdGa4Configured)(), (0, kh.e)();
        const fh = bh.getAnalytics(th),
          Xh = {
            portal: Oh.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        bh.setUserProperties(fh, Xh);
        const Kh = Hh.initializeAuth(th, {
          persistence: [Hh.indexedDBLocalPersistence, Hh.browserLocalPersistence, Hh.browserSessionPersistence],
          popupRedirectResolver: (0, vh.isMobileApp)() ? void 0 : Hh.browserPopupRedirectResolver
        });
        Hh.useDeviceLanguage(Kh);
        const mh = new Hh.GoogleAuthProvider;
        mh.setCustomParameters({
          prompt: "select_account"
        });
        const wh = new Hh.OAuthProvider(xh.g[xh.c.APPLE]),
          lh = new Hh.OAuthProvider(xh.g[xh.c.MICROSOFT]);
        lh.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Ch = {
          [xh.c.GOOGLE]: mh,
          [xh.c.APPLE]: wh,
          [xh.c.MICROSOFT]: lh
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((hh => {
          const bh = Hh.onIdTokenChanged(Kh, (Bh => {
            bh(), hh()
          }))
        }));
        const ih = async hh => {
          const bh = Kh.currentUser;
          return null !== bh && (await bh.getIdTokenResult(!1)).signInProvider === xh.g[hh] ? bh : null
        }, Yh = async hh => {
          var bh;
          const Bh = await ih(hh);
          if (null === Bh) return null;
          const Vh = Bh.providerData.find((bh => bh.providerId === xh.g[hh]));
          return null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.email) && void 0 !== bh ? bh : Bh.email
        }, Qh = () => {
          const hh = Kh.currentUser;
          return async () => {
            var bh;
            (null === (bh = Kh.currentUser) || void 0 === bh ? void 0 : bh.uid) !== (null === hh || void 0 === hh ? void 0 : hh.uid) && (await Hh.signOut(Kh), null !== hh && await Hh.updateCurrentUser(Kh, hh))
          }
        };
        class Lh extends Th {
          setUserProperties(hh) {
            bh.setUserProperties(fh, hh)
          }
          onIdTokenChanged(hh) {
            Hh.onIdTokenChanged(Kh, hh)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(hh) {
            var bh;
            const Bh = await Hh.signInWithPopup(Kh, Ch[hh]);
            return null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.user) && void 0 !== bh ? bh : null
          }
          async getCurrentUser(hh) {
            return await ih(hh)
          }
          rememberCurrentUser() {
            return Qh()
          }
          async getCurrentUserEmail(hh) {
            return await Yh(hh)
          }
          async signOut(hh) {
            null !== await this.getCurrentUser(hh) && await Hh.signOut(Kh)
          }
        }
        async function ph(hh, bh) {
          const Bh = await Zh.appBridge.request(`${hh}.${bh}`, {});
          if (null === Bh) return null;
          const xh = "google" === hh ? Hh.GoogleAuthProvider.credential(Bh.idToken) : wh.credential({
            idToken: Bh.idToken
          });
          return (await Hh.signInWithCredential(Kh, xh)).user
        }
        class dh extends Th {
          setUserProperties(hh) {
            bh.setUserProperties(fh, hh)
          }
          onIdTokenChanged(hh) {
            Hh.onIdTokenChanged(Kh, hh)
          }
          canSignIn(hh) {
            return null !== (0, Rh.d)(hh)
          }
          async signInWithPopup(hh) {
            const bh = (0, Rh.d)(hh);
            if (null === bh) return console.warn(`The app can't sign in with ${hh}; check canSignIn first`), null;
            try {
              return await ph(bh, "signIn")
            } catch (Bh) {
              if (Bh instanceof Wh.d && "timeout" === Bh.code) return null;
              throw (0, oh.reportClientError)("login_failed", Bh, `app_${bh}`), Bh
            }
          }
          async getCurrentUser(hh) {
            const bh = await ih(hh);
            if (null !== bh) return bh;
            const Bh = (0, Rh.d)(hh);
            if (null === Bh) return null;
            try {
              return await ph(Bh, "getCurrentUser")
            } catch (xh) {
              return console.error(`Failed to get the current ${hh} user from the app:`, xh), null
            }
          }
          rememberCurrentUser() {
            return Qh()
          }
          async getCurrentUserEmail(hh) {
            return await Yh(hh)
          }
          async signOut(hh) {
            const bh = (0, Rh.d)(hh);
            null !== bh && Zh.appBridge.request(`${bh}.signOut`, {}).catch((bh => {
              console.error(`Failed to sign out of ${hh} in the app:`, bh)
            })), null !== await ih(hh) && await Hh.signOut(Kh)
          }
        }
        return (0, vh.isMobileApp)() ? (await Zh.appBridge.ready, new dh) : new Lh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);