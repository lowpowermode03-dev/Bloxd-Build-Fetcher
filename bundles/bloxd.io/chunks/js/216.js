export const id = 216;
export const ids = [216];
export const modules = {
  11098: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => Ww
    });
    var sw = xw(1865),
      Kw = xw(106);
    const ow = "AW-16469618203",
      vw = !(0, Kw.isMobileApp)() && !sw.e;

    function Ow() {
      vw && window.gtag("config", ow)
    }

    function Ww() {
      vw && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${ow}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11092: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BloxdFirebaseSdk: () => mw
    });
    var sw = xw(1232),
      Kw = xw(6337),
      ow = xw(11098),
      vw = xw(113),
      Ow = xw(106),
      Ww = xw(2488),
      Sw = xw(3049);
    const Cw = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Hw = xw(2606),
      bw = xw(2529);
    class mw {
      constructor() {}
      static async setup() {
        try {
          return await mw.setupInternal()
        } catch (ww) {
          return console.error("Failed to setup Firebase SDK:", ww), null
        }
      }
      static async setupInternal() {
        const ww = await Promise.all([xw.e(343), xw.e(342)]).then((() => xw(44383))),
          dw = await Promise.all([xw.e(343), xw.e(344)]).then((() => xw(44408))),
          Dw = await Promise.all([xw.e(343), xw.e(345)]).then((() => xw(44413))),
          Yw = ww.initializeApp({
            ...Cw,
            measurementId: Kw.bloxdGa4MeasurementId
          });
        (0, Kw.setUpGtag)(), window.gtag("config", Kw.bloxdGa4MeasurementId), (0, Kw.markBloxdGa4Configured)(), (0, ow.c)();
        const tw = dw.getAnalytics(Yw),
          Mw = {
            portal: vw.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        dw.setUserProperties(tw, Mw);
        const nw = Dw.initializeAuth(Yw, {
          persistence: [Dw.indexedDBLocalPersistence, Dw.browserLocalPersistence, Dw.browserSessionPersistence],
          popupRedirectResolver: (0, Ow.isMobileApp)() ? void 0 : Dw.browserPopupRedirectResolver
        });
        Dw.useDeviceLanguage(nw);
        const Vw = new Dw.GoogleAuthProvider;
        Vw.setCustomParameters({
          prompt: "select_account"
        });
        const Iw = new Dw.OAuthProvider(sw.l[sw.d.APPLE]),
          Nw = new Dw.OAuthProvider(sw.l[sw.d.MICROSOFT]);
        Nw.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Pw = {
          [sw.d.GOOGLE]: Vw,
          [sw.d.APPLE]: Iw,
          [sw.d.MICROSOFT]: Nw
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ww => {
          const dw = Dw.onIdTokenChanged(nw, (xw => {
            dw(), ww()
          }))
        }));
        const yw = async ww => {
          const dw = nw.currentUser;
          return null !== dw && (await dw.getIdTokenResult(!1)).signInProvider === sw.l[ww] ? dw : null
        }, Ew = async ww => {
          var dw;
          const xw = await yw(ww);
          if (null === xw) return null;
          const Kw = xw.providerData.find((dw => dw.providerId === sw.l[ww]));
          return null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.email) && void 0 !== dw ? dw : xw.email
        }, fw = () => {
          const ww = nw.currentUser;
          return async () => {
            var dw;
            (null === (dw = nw.currentUser) || void 0 === dw ? void 0 : dw.uid) !== (null === ww || void 0 === ww ? void 0 : ww.uid) && (await Dw.signOut(nw), null !== ww && await Dw.updateCurrentUser(nw, ww))
          }
        };
        class Jw extends mw {
          setUserProperties(ww) {
            dw.setUserProperties(tw, ww)
          }
          onIdTokenChanged(ww) {
            Dw.onIdTokenChanged(nw, ww)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ww) {
            var dw;
            const xw = await Dw.signInWithPopup(nw, Pw[ww]);
            return null !== (dw = null === xw || void 0 === xw ? void 0 : xw.user) && void 0 !== dw ? dw : null
          }
          async getCurrentUser(ww) {
            return await yw(ww)
          }
          rememberCurrentUser() {
            return fw()
          }
          async getCurrentUserEmail(ww) {
            return await Ew(ww)
          }
          async signOut(ww) {
            null !== await this.getCurrentUser(ww) && await Dw.signOut(nw)
          }
        }
        async function pw(ww, dw) {
          const xw = await Ww.appBridge.request(`${ww}.${dw}`, {});
          if (null === xw) return null;
          const sw = "google" === ww ? Dw.GoogleAuthProvider.credential(xw.idToken) : Iw.credential({
            idToken: xw.idToken
          });
          return (await Dw.signInWithCredential(nw, sw)).user
        }
        class Tw extends mw {
          setUserProperties(ww) {
            dw.setUserProperties(tw, ww)
          }
          onIdTokenChanged(ww) {
            Dw.onIdTokenChanged(nw, ww)
          }
          canSignIn(ww) {
            return null !== (0, Sw.c)(ww)
          }
          async signInWithPopup(ww) {
            const dw = (0, Sw.c)(ww);
            if (null === dw) return console.warn(`The app can't sign in with ${ww}; check canSignIn first`), null;
            try {
              return await pw(dw, "signIn")
            } catch (xw) {
              if (xw instanceof bw.e && "timeout" === xw.code) return null;
              throw (0, Hw.reportClientError)("login_failed", xw, `app_${dw}`), xw
            }
          }
          async getCurrentUser(ww) {
            const dw = await yw(ww);
            if (null !== dw) return dw;
            const xw = (0, Sw.c)(ww);
            if (null === xw) return null;
            try {
              return await pw(xw, "getCurrentUser")
            } catch (sw) {
              return console.error(`Failed to get the current ${ww} user from the app:`, sw), null
            }
          }
          rememberCurrentUser() {
            return fw()
          }
          async getCurrentUserEmail(ww) {
            return await Ew(ww)
          }
          async signOut(ww) {
            const dw = (0, Sw.c)(ww);
            null !== dw && Ww.appBridge.request(`${dw}.signOut`, {}).catch((dw => {
              console.error(`Failed to sign out of ${ww} in the app:`, dw)
            })), null !== await yw(ww) && await Dw.signOut(nw)
          }
        }
        return (0, Ow.isMobileApp)() ? (await Ww.appBridge.ready, new Tw) : new Jw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);