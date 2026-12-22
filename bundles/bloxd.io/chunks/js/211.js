export const id = 211;
export const ids = [211];
export const modules = {
  10441: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => pF
    });
    var EF = yF(104);
    const VF = "AW-16469618203",
      UF = !(0, EF.isMobileApp)();

    function ZF() {
      UF && window.gtag("config", VF)
    }

    function pF() {
      UF && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${VF}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10434: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BloxdFirebaseSdk: () => CF
    });
    var EF = yF(1121),
      VF = yF(5763),
      UF = yF(10441),
      ZF = yF(113),
      pF = yF(104),
      uF = yF(2309),
      HF = yF(2847);
    const NF = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var rF = yF(2426),
      AF = yF(2340);
    class CF {
      constructor() {}
      static async setup() {
        try {
          return await CF.setupInternal()
        } catch (FF) {
          return console.error("Failed to setup Firebase SDK:", FF), null
        }
      }
      static async setupInternal() {
        const FF = await Promise.all([yF.e(339), yF.e(338)]).then((() => yF(44003))),
          LF = await Promise.all([yF.e(339), yF.e(340)]).then((() => yF(44025))),
          JF = await Promise.all([yF.e(339), yF.e(341)]).then((() => yF(44030))),
          GF = FF.initializeApp({
            ...NF,
            measurementId: VF.bloxdGa4MeasurementId
          });
        (0, VF.setUpGtag)(), window.gtag("config", VF.bloxdGa4MeasurementId), (0, VF.markBloxdGa4Configured)(), (0, UF.b)();
        const eF = LF.getAnalytics(GF),
          bF = {
            portal: ZF.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        LF.setUserProperties(eF, bF);
        const vF = JF.initializeAuth(GF, {
          persistence: [JF.indexedDBLocalPersistence, JF.browserLocalPersistence, JF.browserSessionPersistence],
          popupRedirectResolver: (0, pF.isMobileApp)() ? void 0 : JF.browserPopupRedirectResolver
        });
        JF.useDeviceLanguage(vF);
        const QF = new JF.GoogleAuthProvider;
        QF.setCustomParameters({
          prompt: "select_account"
        });
        const MF = new JF.OAuthProvider(EF.k[EF.d.APPLE]),
          wF = new JF.OAuthProvider(EF.k[EF.d.MICROSOFT]);
        wF.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const aF = {
          [EF.d.GOOGLE]: QF,
          [EF.d.APPLE]: MF,
          [EF.d.MICROSOFT]: wF
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((FF => {
          const LF = JF.onIdTokenChanged(vF, (yF => {
            LF(), FF()
          }))
        }));
        const RF = async FF => {
          const LF = vF.currentUser;
          return null !== LF && (await LF.getIdTokenResult(!1)).signInProvider === EF.k[FF] ? LF : null
        }, qF = async FF => {
          var LF;
          const yF = await RF(FF);
          if (null === yF) return null;
          const VF = yF.providerData.find((LF => LF.providerId === EF.k[FF]));
          return null !== (LF = null === VF || void 0 === VF ? void 0 : VF.email) && void 0 !== LF ? LF : yF.email
        };
        class gF extends CF {
          setUserProperties(FF) {
            LF.setUserProperties(eF, FF)
          }
          onIdTokenChanged(FF) {
            JF.onIdTokenChanged(vF, FF)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(FF) {
            var LF;
            const yF = await JF.signInWithPopup(vF, aF[FF]);
            return null !== (LF = null === yF || void 0 === yF ? void 0 : yF.user) && void 0 !== LF ? LF : null
          }
          async getCurrentUser(FF) {
            return await RF(FF)
          }
          async getCurrentUserEmail(FF) {
            return await qF(FF)
          }
          async signOut(FF) {
            null !== await this.getCurrentUser(FF) && await JF.signOut(vF)
          }
        }
        async function fF(FF, LF) {
          const yF = await uF.appBridge.request(`${FF}.${LF}`, {});
          if (null === yF) return null;
          const EF = "google" === FF ? JF.GoogleAuthProvider.credential(yF.idToken) : MF.credential({
            idToken: yF.idToken
          });
          return (await JF.signInWithCredential(vF, EF)).user
        }
        class tF extends CF {
          setUserProperties(FF) {
            LF.setUserProperties(eF, FF)
          }
          onIdTokenChanged(FF) {
            JF.onIdTokenChanged(vF, FF)
          }
          canSignIn(FF) {
            return null !== (0, HF.c)(FF)
          }
          async signInWithPopup(FF) {
            const LF = (0, HF.c)(FF);
            if (null === LF) return console.warn(`The app can't sign in with ${FF}; check canSignIn first`), null;
            try {
              return await fF(LF, "signIn")
            } catch (yF) {
              if (yF instanceof AF.b && "timeout" === yF.code) return null;
              throw (0, rF.reportClientError)("login_failed", yF, `app_${LF}`), yF
            }
          }
          async getCurrentUser(FF) {
            const LF = await RF(FF);
            if (null !== LF) return LF;
            const yF = (0, HF.c)(FF);
            if (null === yF) return null;
            try {
              return await fF(yF, "getCurrentUser")
            } catch (EF) {
              return console.error(`Failed to get the current ${FF} user from the app:`, EF), null
            }
          }
          async getCurrentUserEmail(FF) {
            return await qF(FF)
          }
          async signOut(FF) {
            const LF = (0, HF.c)(FF);
            null !== LF && uF.appBridge.request(`${LF}.signOut`, {}).catch((LF => {
              console.error(`Failed to sign out of ${FF} in the app:`, LF)
            })), null !== await RF(FF) && await JF.signOut(vF)
          }
        }
        return (0, pF.isMobileApp)() ? (await uF.appBridge.ready, new tF) : new gF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);