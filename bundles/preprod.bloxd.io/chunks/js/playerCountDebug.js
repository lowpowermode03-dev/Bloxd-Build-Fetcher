export const id = 66;
export const ids = [66];
export const modules = {
  56053: (hh, bh, Bh) => {
    Bh.d(bh, {
      startPlayerCountDebug: () => vh
    });
    var xh = Bh(44799),
      Vh = Bh(2275);
    let kh = 0,
      Oh = !1;

    function vh() {
      Oh || (Oh = !0, (0, xh.d)((hh => {
        "reset" !== hh.kind || hh.resume || (kh = 0), Zh()
      })), Zh())
    }

    function Zh() {
      const hh = xh.f.ids().length;
      0 !== hh && hh !== kh && (kh = hh, (0, Vh.h)("playercount", `players ${hh}`))
    }
  },
  44799: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      f: () => Zh,
      h: () => nh
    });
    var xh = Bh(2647),
      Vh = Bh(1587),
      kh = Bh(44411),
      Oh = Bh(44414),
      vh = Bh(44431);
    const Zh = new class {
      constructor() {
        this.members = new Map
      }
      apply(hh) {
        const bh = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const xh of hh.WO) {
          let hh = this.members.get(xh.HO);
          if (hh || (hh = {
              name: null,
              settings: {}
            }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
            const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
            Object.assign(hh.settings, Bh);
            for (const bh of xh.XO) delete hh.settings[bh], Bh[bh] = void 0;
            bh.settingChanges.push({
              playerId: xh.HO,
              settings: Bh
            })
          }
        }
        for (const xh of hh.KO) {
          const hh = this.members.get(xh);
          var Bh;
          if (hh) this.members.delete(xh), bh.removed.push({
            playerId: xh,
            name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
          })
        }
        return bh
      }
      has(hh) {
        return this.members.has(hh)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(hh) {
        var bh, Bh;
        return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
      }
      getSettings(hh) {
        var bh;
        return null === (bh = this.members.get(hh)) || void 0 === bh ? void 0 : bh.settings
      }
      getSetting(hh, bh) {
        var Bh;
        return null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.settings[bh]
      }
      clear() {
        this.members.clear()
      }
    };
    let Rh = {};

    function nh(hh) {
      return Rh[hh]
    }
    const oh = new Vh.b;

    function Wh(hh) {
      return oh.add(hh)
    }

    function Th(hh) {
      oh.callEach(hh, "a roster listener")
    }(0, vh.f)(kh.bb, (hh => {
      const bh = (0, Oh.c)(kh.bb, hh);
      if (void 0 === bh) return;
      const Bh = bh.WO.some((hh => {
          let {
            HO: bh,
            tO: Bh
          } = hh;
          return null !== Bh && Zh.has(bh) && Zh.getName(bh) !== Bh
        })),
        {
          added: Vh,
          removed: vh,
          settingChanges: Rh
        } = Zh.apply(bh),
        nh = new Set;
      for (const xh of Rh)
        for (const hh in xh.settings) nh.add(hh);
      const oh = Bh || Vh.length > 0 || vh.length > 0;
      (oh || nh.has("hideNameSeed")) && function() {
        const hh = new Map;
        for (const bh of Zh.ids()) {
          const Bh = Zh.getName(bh),
            xh = Zh.getSetting(bh, "hideNameSeed");
          void 0 !== Bh && void 0 !== xh && null !== xh && hh.set(Bh, xh)
        }
        xh.e.replaceAll(hh)
      }(), Th({
        kind: "roster",
        members: oh,
        settings: nh
      })
    })), (0, vh.f)(kh.N, (hh => {
      const bh = (0, Oh.c)(kh.N, hh);
      if (void 0 !== bh) {
        for (const {
            ZV: hh,
            RV: Bh,
            nV: xh
          }
          of bh) Rh[hh] = {
          ...Rh[hh],
          [Bh]: xh
        };
        Th({
          kind: "cosmetics",
          updates: bh
        })
      }
    })), (0, vh.d)((() => {
      Zh.clear(), Rh = {}, xh.e.clear(), Th({
        kind: "reset",
        resume: !1
      })
    })), (0, vh.e)((() => {
      Zh.clear(), Th({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);