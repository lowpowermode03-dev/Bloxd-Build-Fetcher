export const id = 66;
export const ids = [66];
export const modules = {
  55917: (mm, xm, Qm) => {
    Qm.d(xm, {
      startPlayerCountDebug: () => gm
    });
    var am = Qm(44746),
      Xm = Qm(2338);
    let Om = 0,
      nm = !1;

    function gm() {
      nm || (nm = !0, (0, am.b)((mm => {
        "reset" !== mm.kind || mm.resume || (Om = 0), Ym()
      })), Ym())
    }

    function Ym() {
      const mm = am.e.ids().length;
      0 !== mm && mm !== Om && (Om = mm, (0, Xm.j)("playercount", `players ${mm}`))
    }
  },
  44746: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      e: () => Ym,
      h: () => Km
    });
    var am = Qm(2703),
      Xm = Qm(1586),
      Om = Qm(44401),
      nm = Qm(44409),
      gm = Qm(44428);
    const Ym = new class {
      constructor() {
        this.members = new Map
      }
      apply(mm) {
        const xm = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const am of mm.KX) {
          let mm = this.members.get(am.yX);
          if (mm || (mm = {
              name: null,
              settings: {}
            }, this.members.set(am.yX, mm), xm.added.push(am.yX)), null !== am.eX && (mm.name = am.eX), null !== am.FX || am.bX.length > 0) {
            const Qm = null === am.FX ? {} : JSON.parse(am.FX);
            Object.assign(mm.settings, Qm);
            for (const xm of am.bX) delete mm.settings[xm], Qm[xm] = void 0;
            xm.settingChanges.push({
              playerId: am.yX,
              settings: Qm
            })
          }
        }
        for (const am of mm.VX) {
          const mm = this.members.get(am);
          var Qm;
          if (mm) this.members.delete(am), xm.removed.push({
            playerId: am,
            name: null !== (Qm = mm.name) && void 0 !== Qm ? Qm : void 0
          })
        }
        return xm
      }
      has(mm) {
        return this.members.has(mm)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(mm) {
        var xm, Qm;
        return null !== (xm = null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : void 0
      }
      getSettings(mm) {
        var xm;
        return null === (xm = this.members.get(mm)) || void 0 === xm ? void 0 : xm.settings
      }
      getSetting(mm, xm) {
        var Qm;
        return null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.settings[xm]
      }
      clear() {
        this.members.clear()
      }
    };
    let cm = {};

    function Km(mm) {
      return cm[mm]
    }
    const ym = new Xm.e;

    function em(mm) {
      return ym.add(mm)
    }

    function Fm(mm) {
      ym.callEach(mm, "a roster listener")
    }(0, gm.k)(Om.Q, (mm => {
      const xm = (0, nm.f)(Om.Q, mm);
      if (void 0 === xm) return;
      const Qm = xm.KX.some((mm => {
          let {
            yX: xm,
            eX: Qm
          } = mm;
          return null !== Qm && Ym.has(xm) && Ym.getName(xm) !== Qm
        })),
        {
          added: Xm,
          removed: gm,
          settingChanges: cm
        } = Ym.apply(xm),
        Km = new Set;
      for (const am of cm)
        for (const mm in am.settings) Km.add(mm);
      const ym = Qm || Xm.length > 0 || gm.length > 0;
      (ym || Km.has("hideNameSeed")) && function() {
        const mm = new Map;
        for (const xm of Ym.ids()) {
          const Qm = Ym.getName(xm),
            am = Ym.getSetting(xm, "hideNameSeed");
          void 0 !== Qm && void 0 !== am && null !== am && mm.set(Qm, am)
        }
        am.e.replaceAll(mm)
      }(), Fm({
        kind: "roster",
        members: ym,
        settings: Km
      })
    })), (0, gm.k)(Om.F, (mm => {
      const xm = (0, nm.f)(Om.F, mm);
      if (void 0 !== xm) {
        for (const {
            LQ: mm,
            CQ: Qm,
            RQ: am
          }
          of xm) cm[mm] = {
          ...cm[mm],
          [Qm]: am
        };
        Fm({
          kind: "cosmetics",
          updates: xm
        })
      }
    })), (0, gm.e)((() => {
      Ym.clear(), cm = {}, am.e.clear(), Fm({
        kind: "reset",
        resume: !1
      })
    })), (0, gm.i)((() => {
      Ym.clear(), Fm({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);