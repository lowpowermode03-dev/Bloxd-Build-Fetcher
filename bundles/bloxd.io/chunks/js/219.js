export const id = 219;
export const ids = [219];
export const modules = {
  11491: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      d: () => kC
    });
    var IC = zC(1836),
      wC = zC(119);
    const cC = "AW-16469618203",
      gC = !(0, wC.isMobileApp)() && !IC.c;

    function yC() {
      gC && window.gtag("config", cC)
    }

    function kC() {
      gC && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${cC}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11484: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BloxdFirebaseSdk: () => QC
    });
    var IC = zC(1289),
      wC = zC(6526),
      cC = zC(11491),
      gC = zC(125),
      yC = zC(119),
      kC = zC(2376),
      GC = zC(3017);
    const vC = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var pC = zC(1684),
      nC = zC(984),
      MC = zC(2705),
      NC = zC(2033),
      iC = zC(2044),
      tC = zC(2040),
      JC = zC(1798);

    function fC(CC, FC) {
      setTimeout((() => {
        (CC.endsWith("_1in100") ? Math.random() < .01 : JC.d || !CC.endsWith("_1in10")) && (0, iC.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: "login_at_start",
          durationMs: (0, tC.e)(FC, nC.vb),
          elementValue: CC,
          ...(0, NC.c)()
        })
      }), 0)
    }

    function UC(CC, FC, zC) {
      setTimeout((() => {
        const IC = (0, MC.d)(CC);
        fC(null !== IC ? `start_gone_${IC}` : zC() ? "start_gone_came_back" : "start_gone_no_sign_out", FC)
      }), 5e3)
    }
    var SC = zC(1546);

    function PC(CC) {
      const FC = CC,
        {
          reloadAndSetCurrentUserOrClear: zC,
          directlySetCurrentUser: IC,
          _onStorageEvent: wC
        } = FC;
      if ([zC, IC, wC].some((CC => "function" !== typeof CC))) return void fC("start_names_missing_1in100", 0);
      const cC = Date.now(),
        gC = performance.now();
      let yC = null,
        kC = !1,
        GC = !1,
        vC = null;
      (0, SC.m)(pC.$);
      const nC = () => (vC ??= (0, SC.f)(pC.$), vC);
      async function MC(zC) {
        const GC = performance.now() - gC;
        let vC;
        try {
          vC = await FC.persistenceManager.getCurrentUser()
        } catch (pC) {
          return console.error("Failed to read the stored login again:", pC), null !== yC && fC("start_read_failed", GC), kC && wC.call(CC).catch((CC => {
            console.error("Failed to take on a login stored by another page:", CC)
          })), void await IC.call(CC, zC)
        }
        if (WC(vC) !== yC) return null !== vC ? fC(null === zC ? "start_kept_login" : vC.uid === zC.uid ? "start_renewed_1in10" : "start_other_player", GC) : null !== zC ? UC(cC, GC, (() => null !== CC.currentUser)) : fC("start_refused_1in10", GC), void await NC(vC, vC);
        null !== yC && fC(null === zC ? "start_refused_1in10" : "start_unchanged_1in100", GC), await NC(zC, vC)
      }
      async function NC(zC, wC) {
        const cC = FC.persistenceManager;
        if (WC(zC) === WC(wC)) {
          cC.setCurrentUser = async () => {}, cC.removeCurrentUser = async () => {};
          try {
            await IC.call(CC, zC)
          } finally {
            delete cC.setCurrentUser, delete cC.removeCurrentUser
          }
        } else await IC.call(CC, zC)
      }
      FC.reloadAndSetCurrentUserOrClear = async FC => {
        yC = WC(FC), await zC.call(CC, FC)
      }, FC._onStorageEvent = async () => {
        GC || nC() ? await wC.call(CC) : kC = !0
      }, FC.directlySetCurrentUser = async zC => {
        FC.directlySetCurrentUser = IC, GC = !0, await (nC() ? IC.call(CC, zC) : MC(zC))
      }
    }

    function WC(CC) {
      return null === CC ? null : JSON.stringify(CC.toJSON())
    }
    var VC = zC(2511),
      aC = zC(2410);

    function HC(CC, FC, zC) {
      const IC = "helper_loaded" === CC && FC <= 1e3;
      IC && !JC.d || (0, iC.reportClientAnalyticsEvent)({
        type: "milestone",
        milestone: "sign_in_helper_wait",
        durationMs: (0, tC.e)(FC, nC.vb),
        elementValue: `${IC?"helper_loaded_1in10":CC}:${zC}`,
        ...(0, NC.c)()
      })
    }
    var RC = zC(1555),
      OC = zC(1229),
      bC = zC(2465);
    class xC {
      constructor(CC, FC) {
        this.resolver = void 0, this.instance = null, this.loaded = !1, this.startedWithout = !1;
        const zC = CC,
          IC = this;
        this.resolver = class extends zC {
          constructor() {
            super(), this.isStart = this._shouldInitProactively, IC.instance = this
          }
          async _initialize(CC) {
            const zC = super._initialize(CC).then((CC => (IC.loaded = !0, CC)));
            return this.isStart ? (this.isStart = !1, void(IC.startedWithout = await ZC(zC, CC, FC))) : await zC
          }
        }
      }
      async ready(CC) {
        if (this.loaded) return;
        const FC = this.instance._initialize(CC);
        if (this.startedWithout && (0, yC.isWebKit)()) throw FC.catch((() => {})), new bC.d(new Error("Not loaded at the tap"));
        try {
          await (0, OC.p)(FC, 4500, "Timed out")
        } catch (zC) {
          throw new bC.d(zC)
        }
      }
    }
    async function ZC(CC, FC, zC) {
      const IC = performance.now(),
        wC = CC.then((() => "helper_loaded"), (() => "helper_failed")),
        cC = (0, SC.b)(pC.zb, {
          timeoutMs: 2500
        }),
        gC = await (0, RC.l)(wC, 2500),
        yC = performance.now() - IC,
        kC = EC(FC, zC);
      if (null !== gC) return kC.then((CC => {
        HC(gC, yC, CC)
      })), !1;
      const GC = wC.then((() => !1)),
        vC = Promise.all([kC, cC]).then((CC => {
          let [FC, zC] = CC;
          const IC = "login_none" === FC && !zC;
          return HC(IC ? "helper_limit" : "helper_late", yC, FC), IC || GC
        }));
      return await Promise.race([GC, vC])
    }
    async function EC(CC, FC) {
      let {
        persistenceManager: zC
      } = CC;
      try {
        return "undefined" === typeof indexedDB || zC.persistence instanceof FC ? null === await zC.getCurrentUser() ? "login_none" : "login_saved" : "login_unread"
      } catch (IC) {
        return console.warn("Couldn't read the saved login:", IC), "login_unread"
      }
    }
    class QC {
      constructor() {}
      static async setup() {
        try {
          return await QC.setupInternal()
        } catch (CC) {
          return console.error("Failed to setup Firebase SDK:", CC), null
        }
      }
      static async setupInternal() {
        const CC = await Promise.all([zC.e(347), zC.e(346)]).then((() => zC(44639))),
          FC = await Promise.all([zC.e(347), zC.e(348)]).then((() => zC(44657))),
          pC = await Promise.all([zC.e(347), zC.e(349)]).then((() => zC(44663))),
          nC = CC.initializeApp({
            ...vC,
            measurementId: wC.bloxdGa4MeasurementId
          });
        (0, wC.setUpGtag)(), window.gtag("config", wC.bloxdGa4MeasurementId), (0, wC.markBloxdGa4Configured)(), (0, cC.c)();
        const MC = FC.getAnalytics(nC),
          NC = {
            portal: gC.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        FC.setUserProperties(MC, NC);
        const iC = (0, yC.isMobileApp)() ? null : new xC(pC.browserPopupRedirectResolver, pC.indexedDBLocalPersistence),
          tC = pC.initializeAuth(nC, {
            persistence: [pC.indexedDBLocalPersistence, pC.browserLocalPersistence, pC.browserSessionPersistence],
            popupRedirectResolver: null === iC || void 0 === iC ? void 0 : iC.resolver
          });
        pC.useDeviceLanguage(tC), PC(tC);
        const JC = new pC.GoogleAuthProvider;
        JC.setCustomParameters({
          prompt: "select_account"
        });
        const fC = new pC.OAuthProvider(IC.o[IC.e.APPLE]),
          UC = new pC.OAuthProvider(IC.o[IC.e.MICROSOFT]);
        UC.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const SC = {
          [IC.e.GOOGLE]: JC,
          [IC.e.APPLE]: fC,
          [IC.e.MICROSOFT]: UC
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((CC => {
          const FC = pC.onIdTokenChanged(tC, (zC => {
            FC(), CC()
          }))
        }));
        const WC = async CC => {
          const FC = tC.currentUser;
          return null !== FC && (await FC.getIdTokenResult(!1)).signInProvider === IC.o[CC] ? FC : null
        }, HC = async CC => {
          var FC;
          const zC = await WC(CC);
          if (null === zC) return null;
          const wC = zC.providerData.find((FC => FC.providerId === IC.o[CC]));
          return null !== (FC = null === wC || void 0 === wC ? void 0 : wC.email) && void 0 !== FC ? FC : zC.email
        }, RC = () => {
          const CC = tC.currentUser;
          return async () => {
            var FC;
            (null === (FC = tC.currentUser) || void 0 === FC ? void 0 : FC.uid) !== (null === CC || void 0 === CC ? void 0 : CC.uid) && (await pC.signOut(tC), null !== CC && await pC.updateCurrentUser(tC, CC))
          }
        };
        class OC extends QC {
          setUserProperties(CC) {
            FC.setUserProperties(MC, CC)
          }
          onIdTokenChanged(CC) {
            pC.onIdTokenChanged(tC, CC)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(CC) {
            var FC;
            await iC.ready(tC);
            const zC = await pC.signInWithPopup(tC, SC[CC]);
            return null !== (FC = null === zC || void 0 === zC ? void 0 : zC.user) && void 0 !== FC ? FC : null
          }
          async getCurrentUser(CC) {
            return await WC(CC)
          }
          rememberCurrentUser() {
            return RC()
          }
          async getCurrentUserEmail(CC) {
            return await HC(CC)
          }
          async signOut(CC) {
            null !== await this.getCurrentUser(CC) && await pC.signOut(tC)
          }
        }
        async function bC(CC, FC) {
          const zC = await kC.appBridge.request(`${CC}.${FC}`, {});
          if (null === zC) return null;
          const IC = "google" === CC ? pC.GoogleAuthProvider.credential(zC.idToken) : fC.credential({
            idToken: zC.idToken
          });
          return (await pC.signInWithCredential(tC, IC)).user
        }
        class ZC extends QC {
          setUserProperties(CC) {
            FC.setUserProperties(MC, CC)
          }
          onIdTokenChanged(CC) {
            pC.onIdTokenChanged(tC, CC)
          }
          canSignIn(CC) {
            return null !== (0, GC.e)(CC)
          }
          async signInWithPopup(CC) {
            const FC = (0, GC.e)(CC);
            if (null === FC) return console.warn(`The app can't sign in with ${CC}; check canSignIn first`), null;
            try {
              return await bC(FC, "signIn")
            } catch (zC) {
              if (zC instanceof aC.d && "timeout" === zC.code) return null;
              throw (0, VC.reportClientError)("login_failed", zC, `app_${FC}`), zC
            }
          }
          async getCurrentUser(CC) {
            const FC = await WC(CC);
            if (null !== FC) return FC;
            const zC = (0, GC.e)(CC);
            if (null === zC) return null;
            try {
              return await bC(zC, "getCurrentUser")
            } catch (IC) {
              return console.error(`Failed to get the current ${CC} user from the app:`, IC), null
            }
          }
          rememberCurrentUser() {
            return RC()
          }
          async getCurrentUserEmail(CC) {
            return await HC(CC)
          }
          async signOut(CC) {
            const FC = (0, GC.e)(CC);
            null !== FC && kC.appBridge.request(`${FC}.signOut`, {}).catch((FC => {
              console.error(`Failed to sign out of ${CC} in the app:`, FC)
            })), null !== await WC(CC) && await pC.signOut(tC)
          }
        }
        return (0, yC.isMobileApp)() ? (await kC.appBridge.ready, new ZC) : new OC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);