export const id = 66;
export const ids = [66];
export const modules = {
  56173: (mm, Hm, Um) => {
    Um.d(Hm, {
      startPlayerCountDebug: () => Bm
    });
    var dm = Um(45128),
      xm = Um(2342);
    let Am = 0,
      Dm = !1;

    function Bm() {
      Dm || (Dm = !0, (0, dm.c)((mm => {
        "reset" !== mm.kind || mm.resume || (Am = 0), Pm()
      })), Pm())
    }

    function Pm() {
      const mm = dm.d.ids().length;
      0 !== mm && mm !== Am && (Am = mm, (0, xm.j)("playercount", `players ${mm}`))
    }
  },
  45128: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      d: () => Pm,
      h: () => Fm
    });
    var dm = Um(2711),
      xm = Um(1597),
      Am = Um(44753),
      Dm = Um(44758),
      Bm = Um(44779);
    const Pm = new class {
      constructor() {
        this.members = new Map
      }
      apply(mm) {
        const Hm = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const dm of mm.RD) {
          let mm = this.members.get(dm.lD);
          if (mm || (mm = {
              name: null,
              settings: {}
            }, this.members.set(dm.lD, mm), Hm.added.push(dm.lD)), null !== dm.ND && (mm.name = dm.ND), null !== dm.sD || dm.pD.length > 0) {
            const Um = null === dm.sD ? {} : JSON.parse(dm.sD);
            Object.assign(mm.settings, Um);
            for (const Hm of dm.pD) delete mm.settings[Hm], Um[Hm] = void 0;
            Hm.settingChanges.push({
              playerId: dm.lD,
              settings: Um
            })
          }
        }
        for (const dm of mm.MD) {
          const mm = this.members.get(dm);
          var Um;
          if (mm) this.members.delete(dm), Hm.removed.push({
            playerId: dm,
            name: null !== (Um = mm.name) && void 0 !== Um ? Um : void 0
          })
        }
        return Hm
      }
      has(mm) {
        return this.members.has(mm)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(mm) {
        var Hm, Um;
        return null !== (Hm = null === (Um = this.members.get(mm)) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : void 0
      }
      getSettings(mm) {
        var Hm;
        return null === (Hm = this.members.get(mm)) || void 0 === Hm ? void 0 : Hm.settings
      }
      getSetting(mm, Hm) {
        var Um;
        return null === (Um = this.members.get(mm)) || void 0 === Um ? void 0 : Um.settings[Hm]
      }
      clear() {
        this.members.clear()
      }
    };
    let Lm = {};

    function Fm(mm) {
      return Lm[mm]
    }
    const hm = new xm.d;

    function bm(mm) {
      return hm.add(mm)
    }

    function am(mm) {
      hm.callEach(mm, "a roster listener")
    }(0, Bm.h)(Am.Z, (mm => {
      const Hm = (0, Dm.i)(Am.Z, mm);
      if (void 0 === Hm) return;
      const Um = Hm.RD.some((mm => {
          let {
            lD: Hm,
            ND: Um
          } = mm;
          return null !== Um && Pm.has(Hm) && Pm.getName(Hm) !== Um
        })),
        {
          added: xm,
          removed: Bm,
          settingChanges: Lm
        } = Pm.apply(Hm),
        Fm = new Set;
      for (const dm of Lm)
        for (const mm in dm.settings) Fm.add(mm);
      const hm = Um || xm.length > 0 || Bm.length > 0;
      (hm || Fm.has("hideNameSeed")) && function() {
        const mm = new Map;
        for (const Hm of Pm.ids()) {
          const Um = Pm.getName(Hm),
            dm = Pm.getSetting(Hm, "hideNameSeed");
          void 0 !== Um && void 0 !== dm && null !== dm && mm.set(Um, dm)
        }
        dm.d.replaceAll(mm)
      }(), am({
        kind: "roster",
        members: hm,
        settings: Fm
      })
    })), (0, Bm.h)(Am.P, (mm => {
      const Hm = (0, Dm.i)(Am.P, mm);
      if (void 0 !== Hm) {
        for (const {
            mx: mm,
            Hx: Um,
            Ux: dm
          }
          of Hm) Lm[mm] = {
          ...Lm[mm],
          [Um]: dm
        };
        am({
          kind: "cosmetics",
          updates: Hm
        })
      }
    })), (0, Bm.e)((() => {
      Pm.clear(), Lm = {}, dm.d.clear(), am({
        kind: "reset",
        resume: !1
      })
    })), (0, Bm.g)((() => {
      Pm.clear(), am({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);