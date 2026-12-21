export const id = 198;
export const ids = [198];
export const modules = {
  10243: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      g: () => UE
    });
    var uE = XE(129);
    const OE = "AW-16469618203",
      pE = !(0, uE.isMobileApp)();

    function lE() {
      pE && window.gtag("config", OE)
    }

    function UE() {
      pE && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${OE}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10235: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BloxdFirebaseSdk: () => LE
    });
    var uE = XE(1225),
      OE = XE(5875),
      pE = XE(10243),
      lE = XE(140),
      UE = XE(129),
      DE = XE(2322),
      qE = XE(2830);
    const CE = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var IE = XE(2433),
      cE = XE(2356);
    class LE {
      constructor() {}
      static async setup() {
        try {
          return await LE.setupInternal()
        } catch (EE) {
          return console.error("Failed to setup Firebase SDK:", EE), null
        }
      }
      static async setupInternal() {
        const EE = await Promise.all([XE.e(333), XE.e(332)]).then((() => XE(43486))),
          mE = await Promise.all([XE.e(333), XE.e(334)]).then((() => XE(43503))),
          ME = await Promise.all([XE.e(333), XE.e(335)]).then((() => XE(43506))),
          eE = EE.initializeApp({
            ...CE,
            measurementId: OE.bloxdGa4MeasurementId
          });
        (0, OE.setUpGtag)(), window.gtag("config", OE.bloxdGa4MeasurementId), (0, OE.markBloxdGa4Configured)(), (0, pE.e)();
        const AE = mE.getAnalytics(eE),
          PE = {
            portal: lE.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        mE.setUserProperties(AE, PE);
        const oE = ME.initializeAuth(eE, {
          persistence: [ME.indexedDBLocalPersistence, ME.browserLocalPersistence, ME.browserSessionPersistence],
          popupRedirectResolver: (0, UE.isMobileApp)() ? void 0 : ME.browserPopupRedirectResolver
        });
        ME.useDeviceLanguage(oE);
        const JE = new ME.GoogleAuthProvider;
        JE.setCustomParameters({
          prompt: "select_account"
        });
        const TE = new ME.OAuthProvider(uE.k[uE.b.APPLE]),
          yE = new ME.OAuthProvider(uE.k[uE.b.MICROSOFT]);
        yE.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const bE = {
          [uE.b.GOOGLE]: JE,
          [uE.b.APPLE]: TE,
          [uE.b.MICROSOFT]: yE
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((EE => {
          const mE = ME.onIdTokenChanged(oE, (XE => {
            mE(), EE()
          }))
        }));
        const HE = async EE => {
          const mE = oE.currentUser;
          return null !== mE && (await mE.getIdTokenResult(!1)).signInProvider === uE.k[EE] ? mE : null
        }, hE = async EE => {
          var mE;
          const XE = await HE(EE);
          if (null === XE) return null;
          const OE = XE.providerData.find((mE => mE.providerId === uE.k[EE]));
          return null !== (mE = null === OE || void 0 === OE ? void 0 : OE.email) && void 0 !== mE ? mE : XE.email
        };
        class jE extends LE {
          setUserProperties(EE) {
            mE.setUserProperties(AE, EE)
          }
          onIdTokenChanged(EE) {
            ME.onIdTokenChanged(oE, EE)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(EE) {
            var mE;
            const XE = await ME.signInWithPopup(oE, bE[EE]);
            return null !== (mE = null === XE || void 0 === XE ? void 0 : XE.user) && void 0 !== mE ? mE : null
          }
          async getCurrentUser(EE) {
            return await HE(EE)
          }
          async getCurrentUserEmail(EE) {
            return await hE(EE)
          }
          async signOut(EE) {
            null !== await this.getCurrentUser(EE) && await ME.signOut(oE)
          }
        }
        async function zE(EE, mE) {
          const XE = await DE.appBridge.request(`${EE}.${mE}`, {});
          if (null === XE) return null;
          const uE = "google" === EE ? ME.GoogleAuthProvider.credential(XE.idToken) : TE.credential({
            idToken: XE.idToken
          });
          return (await ME.signInWithCredential(oE, uE)).user
        }
        class QE extends LE {
          setUserProperties(EE) {
            mE.setUserProperties(AE, EE)
          }
          onIdTokenChanged(EE) {
            ME.onIdTokenChanged(oE, EE)
          }
          canSignIn(EE) {
            return null !== (0, qE.e)(EE)
          }
          async signInWithPopup(EE) {
            const mE = (0, qE.e)(EE);
            if (null === mE) return console.warn(`The app can't sign in with ${EE}; check canSignIn first`), null;
            try {
              return await zE(mE, "signIn")
            } catch (XE) {
              if (XE instanceof cE.d && "timeout" === XE.code) return null;
              throw (0, IE.reportClientError)("login_failed", XE, `app_${mE}`), XE
            }
          }
          async getCurrentUser(EE) {
            const mE = await HE(EE);
            if (null !== mE) return mE;
            const XE = (0, qE.e)(EE);
            if (null === XE) return null;
            try {
              return await zE(XE, "getCurrentUser")
            } catch (uE) {
              return console.error(`Failed to get the current ${EE} user from the app:`, uE), null
            }
          }
          async getCurrentUserEmail(EE) {
            return await hE(EE)
          }
          async signOut(EE) {
            const mE = (0, qE.e)(EE);
            null !== mE && DE.appBridge.request(`${mE}.signOut`, {}).catch((mE => {
              console.error(`Failed to sign out of ${EE} in the app:`, mE)
            })), null !== await HE(EE) && await ME.signOut(oE)
          }
        }
        return (0, UE.isMobileApp)() ? (await DE.appBridge.ready, new QE) : new jE
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);