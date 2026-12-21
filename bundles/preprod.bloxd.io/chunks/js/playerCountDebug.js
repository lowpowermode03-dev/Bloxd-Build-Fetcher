export const id = 64;
export const ids = [64];
export const modules = {
  54795: (EE, mE, XE) => {
    XE.d(mE, {
      startPlayerCountDebug: () => UE
    });
    var uE = XE(43876),
      OE = XE(1726);
    let pE = 0,
      lE = !1;

    function UE() {
      lE || (lE = !0, (0, uE.e)((EE => {
        "reset" !== EE.kind || EE.resume || (pE = 0), DE()
      })), DE())
    }

    function DE() {
      const EE = uE.h.ids().length;
      0 !== EE && EE !== pE && (pE = EE, (0, OE.f)("playercount", `players ${EE}`))
    }
  },
  43876: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      h: () => DE,
      l: () => CE
    });
    var uE = XE(2633),
      OE = XE(1652),
      pE = XE(43546),
      lE = XE(43553),
      UE = XE(43571);
    const DE = new class {
      constructor() {
        this.members = new Map
      }
      apply(EE) {
        const mE = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const uE of EE.hE) {
          let EE = this.members.get(uE.jE);
          if (EE || (EE = {
              name: null,
              settings: {}
            }, this.members.set(uE.jE, EE), mE.added.push(uE.jE)), null !== uE.zE && (EE.name = uE.zE), null !== uE.QE || uE.SE.length > 0) {
            const XE = null === uE.QE ? {} : JSON.parse(uE.QE);
            Object.assign(EE.settings, XE);
            for (const mE of uE.SE) delete EE.settings[mE], XE[mE] = void 0;
            mE.settingChanges.push({
              playerId: uE.jE,
              settings: XE
            })
          }
        }
        for (const uE of EE.iE) {
          const EE = this.members.get(uE);
          var XE;
          if (EE) this.members.delete(uE), mE.removed.push({
            playerId: uE,
            name: null !== (XE = EE.name) && void 0 !== XE ? XE : void 0
          })
        }
        return mE
      }
      has(EE) {
        return this.members.has(EE)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(EE) {
        var mE, XE;
        return null !== (mE = null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : void 0
      }
      getSettings(EE) {
        var mE;
        return null === (mE = this.members.get(EE)) || void 0 === mE ? void 0 : mE.settings
      }
      getSetting(EE, mE) {
        var XE;
        return null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.settings[mE]
      }
      clear() {
        this.members.clear()
      }
    };
    let qE = {};

    function CE(EE) {
      return qE[EE]
    }
    const IE = new OE.c;

    function cE(EE) {
      return IE.add(EE)
    }

    function LE(EE) {
      IE.callEach(EE, "a roster listener")
    }(0, UE.o)(pE.db, (EE => {
      const mE = (0, lE.f)(pE.db, EE);
      if (void 0 === mE) return;
      const XE = mE.hE.some((EE => {
          let {
            jE: mE,
            zE: XE
          } = EE;
          return null !== XE && DE.has(mE) && DE.getName(mE) !== XE
        })),
        {
          added: OE,
          removed: UE,
          settingChanges: qE
        } = DE.apply(mE),
        CE = new Set;
      for (const uE of qE)
        for (const EE in uE.settings) CE.add(EE);
      const IE = XE || OE.length > 0 || UE.length > 0;
      (IE || CE.has("hideNameSeed")) && function() {
        const EE = new Map;
        for (const mE of DE.ids()) {
          const XE = DE.getName(mE),
            uE = DE.getSetting(mE, "hideNameSeed");
          void 0 !== XE && void 0 !== uE && null !== uE && EE.set(XE, uE)
        }
        uE.b.replaceAll(EE)
      }(), LE({
        kind: "roster",
        members: IE,
        settings: CE
      })
    })), (0, UE.o)(pE.P, (EE => {
      const mE = (0, lE.f)(pE.P, EE);
      if (void 0 !== mE) {
        for (const {
            nm: EE,
            Vm: XE,
            Ym: uE
          }
          of mE) qE[EE] = {
          ...qE[EE],
          [XE]: uE
        };
        LE({
          kind: "cosmetics",
          updates: mE
        })
      }
    })), (0, UE.g)((() => {
      DE.clear(), qE = {}, uE.b.clear(), LE({
        kind: "reset",
        resume: !1
      })
    })), (0, UE.k)((() => {
      DE.clear(), LE({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);