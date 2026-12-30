export const id = 66;
export const ids = [66];
export const modules = {
  55939: (ww, dw, xw) => {
    xw.d(dw, {
      startPlayerCountDebug: () => Ow
    });
    var sw = xw(44852),
      Kw = xw(2482);
    let ow = 0,
      vw = !1;

    function Ow() {
      vw || (vw = !0, (0, sw.e)((ww => {
        "reset" !== ww.kind || ww.resume || (ow = 0), Ww()
      })), Ww())
    }

    function Ww() {
      const ww = sw.g.ids().length;
      0 !== ww && ww !== ow && (ow = ww, (0, Kw.h)("playercount", `players ${ww}`))
    }
  },
  44852: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      g: () => Ww,
      h: () => Cw
    });
    var sw = xw(2831),
      Kw = xw(1691),
      ow = xw(44466),
      vw = xw(44471),
      Ow = xw(44487);
    const Ww = new class {
      constructor() {
        this.members = new Map
      }
      apply(ww) {
        const dw = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const sw of ww.av) {
          let ww = this.members.get(sw.Av);
          if (ww || (ww = {
              name: null,
              settings: {}
            }, this.members.set(sw.Av, ww), dw.added.push(sw.Av)), null !== sw.jv && (ww.name = sw.jv), null !== sw.hv || sw.qv.length > 0) {
            const xw = null === sw.hv ? {} : JSON.parse(sw.hv);
            Object.assign(ww.settings, xw);
            for (const dw of sw.qv) delete ww.settings[dw], xw[dw] = void 0;
            dw.settingChanges.push({
              playerId: sw.Av,
              settings: xw
            })
          }
        }
        for (const sw of ww.uv) {
          const ww = this.members.get(sw);
          var xw;
          if (ww) this.members.delete(sw), dw.removed.push({
            playerId: sw,
            name: null !== (xw = ww.name) && void 0 !== xw ? xw : void 0
          })
        }
        return dw
      }
      has(ww) {
        return this.members.has(ww)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ww) {
        var dw, xw;
        return null !== (dw = null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : void 0
      }
      getSettings(ww) {
        var dw;
        return null === (dw = this.members.get(ww)) || void 0 === dw ? void 0 : dw.settings
      }
      getSetting(ww, dw) {
        var xw;
        return null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.settings[dw]
      }
      clear() {
        this.members.clear()
      }
    };
    let Sw = {};

    function Cw(ww) {
      return Sw[ww]
    }
    const Hw = new Kw.e;

    function bw(ww) {
      return Hw.add(ww)
    }

    function mw(ww) {
      Hw.callEach(ww, "a roster listener")
    }(0, Ow.l)(ow.Z, (ww => {
      const dw = (0, vw.d)(ow.Z, ww);
      if (void 0 === dw) return;
      const xw = dw.av.some((ww => {
          let {
            Av: dw,
            jv: xw
          } = ww;
          return null !== xw && Ww.has(dw) && Ww.getName(dw) !== xw
        })),
        {
          added: Kw,
          removed: Ow,
          settingChanges: Sw
        } = Ww.apply(dw),
        Cw = new Set;
      for (const sw of Sw)
        for (const ww in sw.settings) Cw.add(ww);
      const Hw = xw || Kw.length > 0 || Ow.length > 0;
      (Hw || Cw.has("hideNameSeed")) && function() {
        const ww = new Map;
        for (const dw of Ww.ids()) {
          const xw = Ww.getName(dw),
            sw = Ww.getSetting(dw, "hideNameSeed");
          void 0 !== xw && void 0 !== sw && null !== sw && ww.set(xw, sw)
        }
        sw.d.replaceAll(ww)
      }(), mw({
        kind: "roster",
        members: Hw,
        settings: Cw
      })
    })), (0, Ow.l)(ow.K, (ww => {
      const dw = (0, vw.d)(ow.K, ww);
      if (void 0 !== dw) {
        for (const {
            MK: ww,
            nK: xw,
            VK: sw
          }
          of dw) Sw[ww] = {
          ...Sw[ww],
          [xw]: sw
        };
        mw({
          kind: "cosmetics",
          updates: dw
        })
      }
    })), (0, Ow.h)((() => {
      Ww.clear(), Sw = {}, sw.d.clear(), mw({
        kind: "reset",
        resume: !1
      })
    })), (0, Ow.j)((() => {
      Ww.clear(), mw({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);