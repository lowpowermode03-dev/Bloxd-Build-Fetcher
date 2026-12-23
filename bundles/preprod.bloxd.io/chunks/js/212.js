export const id = 212;
export const ids = [212];
export const modules = {
  10505: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      e: () => KV
    });
    var kV = FV(116);
    const iV = "AW-16469618203",
      lV = !(0, kV.isMobileApp)();

    function fV() {
      lV && window.gtag("config", iV)
    }

    function KV() {
      lV && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10501: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BloxdFirebaseSdk: () => LV
    });
    var kV = FV(1227),
      iV = FV(5778),
      lV = FV(10505),
      fV = FV(130),
      KV = FV(116),
      yV = FV(2366),
      IV = FV(2877);
    const dV = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var XV = FV(2461),
      MV = FV(2394);
    class LV {
      constructor() {}
      static async setup() {
        try {
          return await LV.setupInternal()
        } catch (VV) {
          return console.error("Failed to setup Firebase SDK:", VV), null
        }
      }
      static async setupInternal() {
        const VV = await Promise.all([FV.e(338), FV.e(337)]).then((() => FV(43882))),
          GV = await Promise.all([FV.e(338), FV.e(339)]).then((() => FV(43918))),
          jV = await Promise.all([FV.e(338), FV.e(340)]).then((() => FV(43925))),
          RV = VV.initializeApp({
            ...dV,
            measurementId: iV.bloxdGa4MeasurementId
          });
        (0, iV.setUpGtag)(), window.gtag("config", iV.bloxdGa4MeasurementId), (0, iV.markBloxdGa4Configured)(), (0, lV.d)();
        const eV = GV.getAnalytics(RV),
          gV = {
            portal: fV.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        GV.setUserProperties(eV, gV);
        const YV = jV.initializeAuth(RV, {
          persistence: [jV.indexedDBLocalPersistence, jV.browserLocalPersistence, jV.browserSessionPersistence],
          popupRedirectResolver: (0, KV.isMobileApp)() ? void 0 : jV.browserPopupRedirectResolver
        });
        jV.useDeviceLanguage(YV);
        const wV = new jV.GoogleAuthProvider;
        wV.setCustomParameters({
          prompt: "select_account"
        });
        const oV = new jV.OAuthProvider(kV.i[kV.d.APPLE]),
          OV = new jV.OAuthProvider(kV.i[kV.d.MICROSOFT]);
        OV.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const tV = {
          [kV.d.GOOGLE]: wV,
          [kV.d.APPLE]: oV,
          [kV.d.MICROSOFT]: OV
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((VV => {
          const GV = jV.onIdTokenChanged(YV, (FV => {
            GV(), VV()
          }))
        }));
        const qV = async VV => {
          const GV = YV.currentUser;
          return null !== GV && (await GV.getIdTokenResult(!1)).signInProvider === kV.i[VV] ? GV : null
        }, AV = async VV => {
          var GV;
          const FV = await qV(VV);
          if (null === FV) return null;
          const iV = FV.providerData.find((GV => GV.providerId === kV.i[VV]));
          return null !== (GV = null === iV || void 0 === iV ? void 0 : iV.email) && void 0 !== GV ? GV : FV.email
        };
        class TV extends LV {
          setUserProperties(VV) {
            GV.setUserProperties(eV, VV)
          }
          onIdTokenChanged(VV) {
            jV.onIdTokenChanged(YV, VV)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(VV) {
            var GV;
            const FV = await jV.signInWithPopup(YV, tV[VV]);
            return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.user) && void 0 !== GV ? GV : null
          }
          async getCurrentUser(VV) {
            return await qV(VV)
          }
          async getCurrentUserEmail(VV) {
            return await AV(VV)
          }
          async signOut(VV) {
            null !== await this.getCurrentUser(VV) && await jV.signOut(YV)
          }
        }
        async function cV(VV, GV) {
          const FV = await yV.appBridge.request(`${VV}.${GV}`, {});
          if (null === FV) return null;
          const kV = "google" === VV ? jV.GoogleAuthProvider.credential(FV.idToken) : oV.credential({
            idToken: FV.idToken
          });
          return (await jV.signInWithCredential(YV, kV)).user
        }
        class pV extends LV {
          setUserProperties(VV) {
            GV.setUserProperties(eV, VV)
          }
          onIdTokenChanged(VV) {
            jV.onIdTokenChanged(YV, VV)
          }
          canSignIn(VV) {
            return null !== (0, IV.c)(VV)
          }
          async signInWithPopup(VV) {
            const GV = (0, IV.c)(VV);
            if (null === GV) return console.warn(`The app can't sign in with ${VV}; check canSignIn first`), null;
            try {
              return await cV(GV, "signIn")
            } catch (FV) {
              if (FV instanceof MV.b && "timeout" === FV.code) return null;
              throw (0, XV.reportClientError)("login_failed", FV, `app_${GV}`), FV
            }
          }
          async getCurrentUser(VV) {
            const GV = await qV(VV);
            if (null !== GV) return GV;
            const FV = (0, IV.c)(VV);
            if (null === FV) return null;
            try {
              return await cV(FV, "getCurrentUser")
            } catch (kV) {
              return console.error(`Failed to get the current ${VV} user from the app:`, kV), null
            }
          }
          async getCurrentUserEmail(VV) {
            return await AV(VV)
          }
          async signOut(VV) {
            const GV = (0, IV.c)(VV);
            null !== GV && yV.appBridge.request(`${GV}.signOut`, {}).catch((GV => {
              console.error(`Failed to sign out of ${VV} in the app:`, GV)
            })), null !== await qV(VV) && await jV.signOut(YV)
          }
        }
        return (0, KV.isMobileApp)() ? (await yV.appBridge.ready, new pV) : new TV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);