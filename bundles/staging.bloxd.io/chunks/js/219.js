export const id = 219;
export const ids = [219];
export const modules = {
  11373: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      f: () => sU
    });
    var EU = aU(1865),
      cU = aU(106);
    const XU = "AW-16469618203",
      dU = !(0, cU.isMobileApp)() && !EU.c;

    function HU() {
      dU && window.gtag("config", XU)
    }

    function sU() {
      dU && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${XU}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11367: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BloxdFirebaseSdk: () => BU
    });
    var EU = aU(1243),
      cU = aU(6545),
      XU = aU(11373),
      dU = aU(116),
      HU = aU(106),
      sU = aU(2395),
      hU = aU(3013);
    const DU = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var vU = aU(1690),
      AU = aU(945),
      nU = aU(2700),
      MU = aU(2042),
      KU = aU(2052),
      VU = aU(2044),
      bU = aU(1821);

    function CU(UU, pU) {
      setTimeout((() => {
        (UU.endsWith("_1in100") ? Math.random() < .01 : bU.e || !UU.endsWith("_1in10")) && (0, KU.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: "login_at_start",
          durationMs: (0, VU.d)(pU, AU.Bb),
          elementValue: UU,
          ...(0, MU.d)()
        })
      }), 0)
    }

    function rU(UU, pU, aU) {
      setTimeout((() => {
        const EU = (0, nU.e)(UU);
        CU(null !== EU ? `start_gone_${EU}` : aU() ? "start_gone_came_back" : "start_gone_no_sign_out", pU)
      }), 5e3)
    }
    var TU = aU(1566);

    function fU(UU) {
      const pU = UU,
        {
          reloadAndSetCurrentUserOrClear: aU,
          directlySetCurrentUser: EU,
          _onStorageEvent: cU
        } = pU;
      if ([aU, EU, cU].some((UU => "function" !== typeof UU))) return void CU("start_names_missing_1in100", 0);
      const XU = Date.now(),
        dU = performance.now();
      let HU = null,
        sU = !1,
        hU = !1,
        DU = null;
      (0, TU.s)(vU.Y);
      const AU = () => (DU ??= (0, TU.f)(vU.Y), DU);
      async function nU(aU) {
        const hU = performance.now() - dU;
        let DU;
        try {
          DU = await pU.persistenceManager.getCurrentUser()
        } catch (vU) {
          return console.error("Failed to read the stored login again:", vU), null !== HU && CU("start_read_failed", hU), sU && cU.call(UU).catch((UU => {
            console.error("Failed to take on a login stored by another page:", UU)
          })), void await EU.call(UU, aU)
        }
        if (WU(DU) !== HU) return null !== DU ? CU(null === aU ? "start_kept_login" : DU.uid === aU.uid ? "start_renewed_1in10" : "start_other_player", hU) : null !== aU ? rU(XU, hU, (() => null !== UU.currentUser)) : CU("start_refused_1in10", hU), void await MU(DU, DU);
        null !== HU && CU(null === aU ? "start_refused_1in10" : "start_unchanged_1in100", hU), await MU(aU, DU)
      }
      async function MU(aU, cU) {
        const XU = pU.persistenceManager;
        if (WU(aU) === WU(cU)) {
          XU.setCurrentUser = async () => {}, XU.removeCurrentUser = async () => {};
          try {
            await EU.call(UU, aU)
          } finally {
            delete XU.setCurrentUser, delete XU.removeCurrentUser
          }
        } else await EU.call(UU, aU)
      }
      pU.reloadAndSetCurrentUserOrClear = async pU => {
        HU = WU(pU), await aU.call(UU, pU)
      }, pU._onStorageEvent = async () => {
        hU || AU() ? await cU.call(UU) : sU = !0
      }, pU.directlySetCurrentUser = async aU => {
        pU.directlySetCurrentUser = EU, hU = !0, await (AU() ? EU.call(UU, aU) : nU(aU))
      }
    }

    function WU(UU) {
      return null === UU ? null : JSON.stringify(UU.toJSON())
    }
    var qU = aU(2526),
      lU = aU(2426);

    function RU(UU, pU, aU) {
      const EU = "helper_loaded" === UU && pU <= 1e3;
      EU && !bU.e || (0, KU.reportClientAnalyticsEvent)({
        type: "milestone",
        milestone: "sign_in_helper_wait",
        durationMs: (0, VU.d)(pU, AU.Bb),
        elementValue: `${EU?"helper_loaded_1in10":UU}:${aU}`,
        ...(0, MU.d)()
      })
    }
    var FU = aU(1572),
      PU = aU(1182),
      IU = aU(2467);
    class ZU {
      constructor(UU, pU) {
        this.resolver = void 0, this.instance = null, this.loaded = !1, this.startedWithout = !1;
        const aU = UU,
          EU = this;
        this.resolver = class extends aU {
          constructor() {
            super(), this.isStart = this._shouldInitProactively, EU.instance = this
          }
          async _initialize(UU) {
            const aU = super._initialize(UU).then((UU => (EU.loaded = !0, UU)));
            return this.isStart ? (this.isStart = !1, void(EU.startedWithout = await xU(aU, UU, pU))) : await aU
          }
        }
      }
      async ready(UU) {
        if (this.loaded) return;
        const pU = this.instance._initialize(UU);
        if (this.startedWithout && (0, HU.isWebKit)()) throw pU.catch((() => {})), new IU.b(new Error("Not loaded at the tap"));
        try {
          await (0, PU.l)(pU, 4500, "Timed out")
        } catch (aU) {
          throw new IU.b(aU)
        }
      }
    }
    async function xU(UU, pU, aU) {
      const EU = performance.now(),
        cU = UU.then((() => "helper_loaded"), (() => "helper_failed")),
        XU = (0, TU.c)(vU.vb, {
          timeoutMs: 2500
        }),
        dU = await (0, FU.t)(cU, 2500),
        HU = performance.now() - EU,
        sU = zU(pU, aU);
      if (null !== dU) return sU.then((UU => {
        RU(dU, HU, UU)
      })), !1;
      const hU = cU.then((() => !1)),
        DU = Promise.all([sU, XU]).then((UU => {
          let [pU, aU] = UU;
          const EU = "login_none" === pU && !aU;
          return RU(EU ? "helper_limit" : "helper_late", HU, pU), EU || hU
        }));
      return await Promise.race([hU, DU])
    }
    async function zU(UU, pU) {
      let {
        persistenceManager: aU
      } = UU;
      try {
        return "undefined" === typeof indexedDB || aU.persistence instanceof pU ? null === await aU.getCurrentUser() ? "login_none" : "login_saved" : "login_unread"
      } catch (EU) {
        return console.warn("Couldn't read the saved login:", EU), "login_unread"
      }
    }
    class BU {
      constructor() {}
      static async setup() {
        try {
          return await BU.setupInternal()
        } catch (UU) {
          return console.error("Failed to setup Firebase SDK:", UU), null
        }
      }
      static async setupInternal() {
        const UU = await Promise.all([aU.e(347), aU.e(346)]).then((() => aU(44862))),
          pU = await Promise.all([aU.e(347), aU.e(348)]).then((() => aU(44892))),
          vU = await Promise.all([aU.e(347), aU.e(349)]).then((() => aU(44900))),
          AU = UU.initializeApp({
            ...DU,
            measurementId: cU.bloxdGa4MeasurementId
          });
        (0, cU.setUpGtag)(), window.gtag("config", cU.bloxdGa4MeasurementId), (0, cU.markBloxdGa4Configured)(), (0, XU.d)();
        const nU = pU.getAnalytics(AU),
          MU = {
            portal: dU.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        pU.setUserProperties(nU, MU);
        const KU = (0, HU.isMobileApp)() ? null : new ZU(vU.browserPopupRedirectResolver, vU.indexedDBLocalPersistence),
          VU = vU.initializeAuth(AU, {
            persistence: [vU.indexedDBLocalPersistence, vU.browserLocalPersistence, vU.browserSessionPersistence],
            popupRedirectResolver: null === KU || void 0 === KU ? void 0 : KU.resolver
          });
        vU.useDeviceLanguage(VU), fU(VU);
        const bU = new vU.GoogleAuthProvider;
        bU.setCustomParameters({
          prompt: "select_account"
        });
        const CU = new vU.OAuthProvider(EU.l[EU.c.APPLE]),
          rU = new vU.OAuthProvider(EU.l[EU.c.MICROSOFT]);
        rU.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const TU = {
          [EU.c.GOOGLE]: bU,
          [EU.c.APPLE]: CU,
          [EU.c.MICROSOFT]: rU
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((UU => {
          const pU = vU.onIdTokenChanged(VU, (aU => {
            pU(), UU()
          }))
        }));
        const WU = async UU => {
          const pU = VU.currentUser;
          return null !== pU && (await pU.getIdTokenResult(!1)).signInProvider === EU.l[UU] ? pU : null
        }, RU = async UU => {
          var pU;
          const aU = await WU(UU);
          if (null === aU) return null;
          const cU = aU.providerData.find((pU => pU.providerId === EU.l[UU]));
          return null !== (pU = null === cU || void 0 === cU ? void 0 : cU.email) && void 0 !== pU ? pU : aU.email
        }, FU = () => {
          const UU = VU.currentUser;
          return async () => {
            var pU;
            (null === (pU = VU.currentUser) || void 0 === pU ? void 0 : pU.uid) !== (null === UU || void 0 === UU ? void 0 : UU.uid) && (await vU.signOut(VU), null !== UU && await vU.updateCurrentUser(VU, UU))
          }
        };
        class PU extends BU {
          setUserProperties(UU) {
            pU.setUserProperties(nU, UU)
          }
          onIdTokenChanged(UU) {
            vU.onIdTokenChanged(VU, UU)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(UU) {
            var pU;
            await KU.ready(VU);
            const aU = await vU.signInWithPopup(VU, TU[UU]);
            return null !== (pU = null === aU || void 0 === aU ? void 0 : aU.user) && void 0 !== pU ? pU : null
          }
          async getCurrentUser(UU) {
            return await WU(UU)
          }
          rememberCurrentUser() {
            return FU()
          }
          async getCurrentUserEmail(UU) {
            return await RU(UU)
          }
          async signOut(UU) {
            null !== await this.getCurrentUser(UU) && await vU.signOut(VU)
          }
        }
        async function IU(UU, pU) {
          const aU = await sU.appBridge.request(`${UU}.${pU}`, {});
          if (null === aU) return null;
          const EU = "google" === UU ? vU.GoogleAuthProvider.credential(aU.idToken) : CU.credential({
            idToken: aU.idToken
          });
          return (await vU.signInWithCredential(VU, EU)).user
        }
        class xU extends BU {
          setUserProperties(UU) {
            pU.setUserProperties(nU, UU)
          }
          onIdTokenChanged(UU) {
            vU.onIdTokenChanged(VU, UU)
          }
          canSignIn(UU) {
            return null !== (0, hU.d)(UU)
          }
          async signInWithPopup(UU) {
            const pU = (0, hU.d)(UU);
            if (null === pU) return console.warn(`The app can't sign in with ${UU}; check canSignIn first`), null;
            try {
              return await IU(pU, "signIn")
            } catch (aU) {
              if (aU instanceof lU.e && "timeout" === aU.code) return null;
              throw (0, qU.reportClientError)("login_failed", aU, `app_${pU}`), aU
            }
          }
          async getCurrentUser(UU) {
            const pU = await WU(UU);
            if (null !== pU) return pU;
            const aU = (0, hU.d)(UU);
            if (null === aU) return null;
            try {
              return await IU(aU, "getCurrentUser")
            } catch (EU) {
              return console.error(`Failed to get the current ${UU} user from the app:`, EU), null
            }
          }
          rememberCurrentUser() {
            return FU()
          }
          async getCurrentUserEmail(UU) {
            return await RU(UU)
          }
          async signOut(UU) {
            const pU = (0, hU.d)(UU);
            null !== pU && sU.appBridge.request(`${pU}.signOut`, {}).catch((pU => {
              console.error(`Failed to sign out of ${UU} in the app:`, pU)
            })), null !== await WU(UU) && await vU.signOut(VU)
          }
        }
        return (0, HU.isMobileApp)() ? (await sU.appBridge.ready, new xU) : new PU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);