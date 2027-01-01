export const id = 66;
export const ids = [66];
export const modules = {
  56135: (CC, FC, zC) => {
    zC.d(FC, {
      startPlayerCountDebug: () => yC
    });
    var IC = zC(45083),
      wC = zC(2370);
    let cC = 0,
      gC = !1;

    function yC() {
      gC || (gC = !0, (0, IC.b)((CC => {
        "reset" !== CC.kind || CC.resume || (cC = 0), kC()
      })), kC())
    }

    function kC() {
      const CC = IC.c.ids().length;
      0 !== CC && CC !== cC && (cC = CC, (0, wC.l)("playercount", `players ${CC}`))
    }
  },
  45083: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      c: () => kC,
      e: () => vC
    });
    var IC = zC(2753),
      wC = zC(1697),
      cC = zC(44700),
      gC = zC(44704),
      yC = zC(44725);
    const kC = new class {
      constructor() {
        this.members = new Map
      }
      apply(CC) {
        const FC = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const IC of CC.kg) {
          let CC = this.members.get(IC.Gg);
          if (CC || (CC = {
              name: null,
              settings: {}
            }, this.members.set(IC.Gg, CC), FC.added.push(IC.Gg)), null !== IC.vg && (CC.name = IC.vg), null !== IC.pg || IC.ng.length > 0) {
            const zC = null === IC.pg ? {} : JSON.parse(IC.pg);
            Object.assign(CC.settings, zC);
            for (const FC of IC.ng) delete CC.settings[FC], zC[FC] = void 0;
            FC.settingChanges.push({
              playerId: IC.Gg,
              settings: zC
            })
          }
        }
        for (const IC of CC.Mg) {
          const CC = this.members.get(IC);
          var zC;
          if (CC) this.members.delete(IC), FC.removed.push({
            playerId: IC,
            name: null !== (zC = CC.name) && void 0 !== zC ? zC : void 0
          })
        }
        return FC
      }
      has(CC) {
        return this.members.has(CC)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(CC) {
        var FC, zC;
        return null !== (FC = null === (zC = this.members.get(CC)) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : void 0
      }
      getSettings(CC) {
        var FC;
        return null === (FC = this.members.get(CC)) || void 0 === FC ? void 0 : FC.settings
      }
      getSetting(CC, FC) {
        var zC;
        return null === (zC = this.members.get(CC)) || void 0 === zC ? void 0 : zC.settings[FC]
      }
      clear() {
        this.members.clear()
      }
    };
    let GC = {};

    function vC(CC) {
      return GC[CC]
    }
    const pC = new wC.b;

    function nC(CC) {
      return pC.add(CC)
    }

    function MC(CC) {
      pC.callEach(CC, "a roster listener")
    }

    function NC() {
      const CC = new Map;
      for (const FC of kC.ids()) {
        const zC = kC.getName(FC),
          IC = kC.getSetting(FC, "hideNameSeed");
        void 0 !== zC && void 0 !== IC && null !== IC && CC.set(zC, IC)
      }
      IC.d.replaceAll(CC)
    }(0, yC.j)(cC.cb, (CC => {
      const FC = (0, gC.g)(cC.cb, CC);
      if (void 0 === FC) return;
      const zC = FC.kg.some((CC => {
          let {
            Gg: FC,
            vg: zC
          } = CC;
          return null !== zC && kC.has(FC) && kC.getName(FC) !== zC
        })),
        {
          added: IC,
          removed: wC,
          settingChanges: yC
        } = kC.apply(FC),
        GC = new Set;
      for (const cC of yC)
        for (const CC in cC.settings) GC.add(CC);
      const vC = zC || IC.length > 0 || wC.length > 0;
      (vC || GC.has("hideNameSeed")) && NC(), MC({
        kind: "roster",
        members: vC,
        settings: GC
      })
    })), (0, yC.j)(cC.R, (CC => {
      const FC = (0, gC.g)(cC.R, CC);
      if (void 0 !== FC) {
        for (const {
            Sc: CC,
            Pc: zC,
            Wc: IC
          }
          of FC) GC[CC] = {
          ...GC[CC],
          [zC]: IC
        };
        MC({
          kind: "cosmetics",
          updates: FC
        })
      }
    })), (0, yC.e)((() => {
      kC.clear(), GC = {}, IC.d.clear(), MC({
        kind: "reset",
        resume: !1
      })
    })), (0, yC.g)((() => {
      kC.clear(), MC({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);