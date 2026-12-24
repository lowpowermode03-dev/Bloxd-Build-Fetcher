export const id = 65;
export const ids = [65];
export const modules = {
  55540: (ii, ui, Ui) => {
    Ui.d(ui, {
      startPlayerCountDebug: () => li
    });
    var ei = Ui(44279),
      Ri = Ui(1653);
    let Wi = 0,
      mi = !1;

    function li() {
      mi || (mi = !0, (0, ei.c)((ii => {
        "reset" !== ii.kind || ii.resume || (Wi = 0), Gi()
      })), Gi())
    }

    function Gi() {
      const ii = ei.f.ids().length;
      0 !== ii && ii !== Wi && (Wi = ii, (0, Ri.m)("playercount", `players ${ii}`))
    }
  },
  44279: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      f: () => Gi,
      i: () => vi
    });
    var ei = Ui(2618),
      Ri = Ui(1605),
      Wi = Ui(43943),
      mi = Ui(43950),
      li = Ui(43964);
    const Gi = new class {
      constructor() {
        this.members = new Map
      }
      apply(ii) {
        const ui = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const ei of ii.KR) {
          let ii = this.members.get(ei.cR);
          if (ii || (ii = {
              name: null,
              settings: {}
            }, this.members.set(ei.cR, ii), ui.added.push(ei.cR)), null !== ei.oR && (ii.name = ei.oR), null !== ei.FR || ei.xR.length > 0) {
            const Ui = null === ei.FR ? {} : JSON.parse(ei.FR);
            Object.assign(ii.settings, Ui);
            for (const ui of ei.xR) delete ii.settings[ui], Ui[ui] = void 0;
            ui.settingChanges.push({
              playerId: ei.cR,
              settings: Ui
            })
          }
        }
        for (const ei of ii.aR) {
          const ii = this.members.get(ei);
          var Ui;
          if (ii) this.members.delete(ei), ui.removed.push({
            playerId: ei,
            name: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : void 0
          })
        }
        return ui
      }
      has(ii) {
        return this.members.has(ii)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ii) {
        var ui, Ui;
        return null !== (ui = null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : void 0
      }
      getSettings(ii) {
        var ui;
        return null === (ui = this.members.get(ii)) || void 0 === ui ? void 0 : ui.settings
      }
      getSetting(ii, ui) {
        var Ui;
        return null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.settings[ui]
      }
      clear() {
        this.members.clear()
      }
    };
    let Ii = {};

    function vi(ii) {
      return Ii[ii]
    }
    const Si = new Ri.b;

    function Pi(ii) {
      return Si.add(ii)
    }

    function Di(ii) {
      Si.callEach(ii, "a roster listener")
    }(0, li.l)(Wi._, (ii => {
      const ui = (0, mi.h)(Wi._, ii);
      if (void 0 === ui) return;
      const Ui = ui.KR.some((ii => {
          let {
            cR: ui,
            oR: Ui
          } = ii;
          return null !== Ui && Gi.has(ui) && Gi.getName(ui) !== Ui
        })),
        {
          added: Ri,
          removed: li,
          settingChanges: Ii
        } = Gi.apply(ui),
        vi = new Set;
      for (const ei of Ii)
        for (const ii in ei.settings) vi.add(ii);
      const Si = Ui || Ri.length > 0 || li.length > 0;
      (Si || vi.has("hideNameSeed")) && function() {
        const ii = new Map;
        for (const ui of Gi.ids()) {
          const Ui = Gi.getName(ui),
            ei = Gi.getSetting(ui, "hideNameSeed");
          void 0 !== Ui && void 0 !== ei && null !== ei && ii.set(Ui, ei)
        }
        ei.d.replaceAll(ii)
      }(), Di({
        kind: "roster",
        members: Si,
        settings: vi
      })
    })), (0, li.l)(Wi.M, (ii => {
      const ui = (0, mi.h)(Wi.M, ii);
      if (void 0 !== ui) {
        for (const {
            mU: ii,
            lU: Ui,
            GU: ei
          }
          of ui) Ii[ii] = {
          ...Ii[ii],
          [Ui]: ei
        };
        Di({
          kind: "cosmetics",
          updates: ui
        })
      }
    })), (0, li.f)((() => {
      Gi.clear(), Ii = {}, ei.d.clear(), Di({
        kind: "reset",
        resume: !1
      })
    })), (0, li.j)((() => {
      Gi.clear(), Di({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);