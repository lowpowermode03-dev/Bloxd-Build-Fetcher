export const id = 66;
export const ids = [66];
export const modules = {
  56606: (UU, pU, aU) => {
    aU.d(pU, {
      startPlayerCountDebug: () => HU
    });
    var EU = aU(45322),
      cU = aU(2387);
    let XU = 0,
      dU = !1;

    function HU() {
      dU || (dU = !0, (0, EU.e)((UU => {
        "reset" !== UU.kind || UU.resume || (XU = 0), sU()
      })), sU())
    }

    function sU() {
      const UU = EU.f.ids().length;
      0 !== UU && UU !== XU && (XU = UU, (0, cU.h)("playercount", `players ${UU}`))
    }
  },
  45322: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      f: () => sU,
      j: () => DU
    });
    var EU = aU(2766),
      cU = aU(1709),
      XU = aU(44940),
      dU = aU(44945),
      HU = aU(44963);
    const sU = new class {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const pU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const EU of UU.Xd) {
          let UU = this.members.get(EU.dd);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(EU.dd, UU), pU.added.push(EU.dd)), null !== EU.Hd && (UU.name = EU.Hd), null !== EU.sd || EU.hd.length > 0) {
            const aU = null === EU.sd ? {} : JSON.parse(EU.sd);
            Object.assign(UU.settings, aU);
            for (const pU of EU.hd) delete UU.settings[pU], aU[pU] = void 0;
            pU.settingChanges.push({
              playerId: EU.dd,
              settings: aU
            })
          }
        }
        for (const EU of UU.Dd) {
          const UU = this.members.get(EU);
          var aU;
          if (UU) this.members.delete(EU), pU.removed.push({
            playerId: EU,
            name: null !== (aU = UU.name) && void 0 !== aU ? aU : void 0
          })
        }
        return pU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var pU, aU;
        return null !== (pU = null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : void 0
      }
      getSettings(UU) {
        var pU;
        return null === (pU = this.members.get(UU)) || void 0 === pU ? void 0 : pU.settings
      }
      getSetting(UU, pU) {
        var aU;
        return null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.settings[pU]
      }
      clear() {
        this.members.clear()
      }
    };
    let hU = {};

    function DU(UU) {
      return hU[UU]
    }
    const vU = new cU.b;

    function AU(UU) {
      return vU.add(UU)
    }

    function nU(UU) {
      vU.callEach(UU, "a roster listener")
    }

    function MU() {
      const UU = new Map;
      for (const pU of sU.ids()) {
        const aU = sU.getName(pU),
          EU = sU.getSetting(pU, "hideNameSeed");
        void 0 !== aU && void 0 !== EU && null !== EU && UU.set(aU, EU)
      }
      EU.c.replaceAll(UU)
    }(0, HU.p)(XU.eb, (UU => {
      const pU = (0, dU.f)(XU.eb, UU);
      if (void 0 === pU) return;
      const aU = pU.Xd.some((UU => {
          let {
            dd: pU,
            Hd: aU
          } = UU;
          return null !== aU && sU.has(pU) && sU.getName(pU) !== aU
        })),
        {
          added: EU,
          removed: cU,
          settingChanges: HU
        } = sU.apply(pU),
        hU = new Set;
      for (const XU of HU)
        for (const UU in XU.settings) hU.add(UU);
      const DU = aU || EU.length > 0 || cU.length > 0;
      (DU || hU.has("hideNameSeed")) && MU(), nU({
        kind: "roster",
        members: DU,
        settings: hU
      })
    })), (0, HU.p)(XU.S, (UU => {
      const pU = (0, dU.f)(XU.S, UU);
      if (void 0 !== pU) {
        for (const {
            CX: UU,
            rX: aU,
            TX: EU
          }
          of pU) hU[UU] = {
          ...hU[UU],
          [aU]: EU
        };
        nU({
          kind: "cosmetics",
          updates: pU
        })
      }
    })), (0, HU.i)((() => {
      sU.clear(), hU = {}, EU.c.clear(), nU({
        kind: "reset",
        resume: !1
      })
    })), (0, HU.l)((() => {
      sU.clear(), nU({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);