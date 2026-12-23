export const id = 64;
export const ids = [64];
export const modules = {
  55246: (VV, GV, FV) => {
    FV.d(GV, {
      startPlayerCountDebug: () => KV
    });
    var kV = FV(44293),
      iV = FV(1754);
    let lV = 0,
      fV = !1;

    function KV() {
      fV || (fV = !0, (0, kV.c)((VV => {
        "reset" !== VV.kind || VV.resume || (lV = 0), yV()
      })), yV())
    }

    function yV() {
      const VV = kV.g.ids().length;
      0 !== VV && VV !== lV && (lV = VV, (0, iV.l)("playercount", `players ${VV}`))
    }
  },
  44293: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => MV,
      g: () => yV,
      h: () => dV
    });
    var kV = FV(2653),
      iV = FV(1692),
      lV = FV(43966),
      fV = FV(43970),
      KV = FV(43980);
    const yV = new class {
      constructor() {
        this.members = new Map
      }
      apply(VV) {
        const GV = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kV of VV.tV) {
          let VV = this.members.get(kV.qV);
          if (VV || (VV = {
              name: null,
              settings: {}
            }, this.members.set(kV.qV, VV), GV.added.push(kV.qV)), null !== kV.AV && (VV.name = kV.AV), null !== kV.TV || kV.cV.length > 0) {
            const FV = null === kV.TV ? {} : JSON.parse(kV.TV);
            Object.assign(VV.settings, FV);
            for (const GV of kV.cV) delete VV.settings[GV], FV[GV] = void 0;
            GV.settingChanges.push({
              playerId: kV.qV,
              settings: FV
            })
          }
        }
        for (const kV of VV.pV) {
          const VV = this.members.get(kV);
          var FV;
          if (VV) this.members.delete(kV), GV.removed.push({
            playerId: kV,
            name: null !== (FV = VV.name) && void 0 !== FV ? FV : void 0
          })
        }
        return GV
      }
      has(VV) {
        return this.members.has(VV)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(VV) {
        var GV, FV;
        return null !== (GV = null === (FV = this.members.get(VV)) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : void 0
      }
      getSettings(VV) {
        var GV;
        return null === (GV = this.members.get(VV)) || void 0 === GV ? void 0 : GV.settings
      }
      getSetting(VV, GV) {
        var FV;
        return null === (FV = this.members.get(VV)) || void 0 === FV ? void 0 : FV.settings[GV]
      }
      clear() {
        this.members.clear()
      }
    };
    let IV = {};

    function dV(VV) {
      return IV[VV]
    }
    const XV = new iV.b;

    function MV(VV) {
      return XV.add(VV)
    }

    function LV(VV) {
      XV.callEach(VV, "a roster listener")
    }(0, KV.o)(lV.T, (VV => {
      const GV = (0, fV.h)(lV.T, VV);
      if (void 0 === GV) return;
      const FV = GV.tV.some((VV => {
          let {
            qV: GV,
            AV: FV
          } = VV;
          return null !== FV && yV.has(GV) && yV.getName(GV) !== FV
        })),
        {
          added: iV,
          removed: KV,
          settingChanges: IV
        } = yV.apply(GV),
        dV = new Set;
      for (const kV of IV)
        for (const VV in kV.settings) dV.add(VV);
      const XV = FV || iV.length > 0 || KV.length > 0;
      (XV || dV.has("hideNameSeed")) && function() {
        const VV = new Map;
        for (const GV of yV.ids()) {
          const FV = yV.getName(GV),
            kV = yV.getSetting(GV, "hideNameSeed");
          void 0 !== FV && void 0 !== kV && null !== kV && VV.set(FV, kV)
        }
        kV.b.replaceAll(VV)
      }(), LV({
        kind: "roster",
        members: XV,
        settings: dV
      })
    })), (0, KV.o)(lV.L, (VV => {
      const GV = (0, fV.h)(lV.L, VV);
      if (void 0 !== GV) {
        for (const {
            yi: VV,
            Ii: FV,
            di: kV
          }
          of GV) IV[VV] = {
          ...IV[VV],
          [FV]: kV
        };
        LV({
          kind: "cosmetics",
          updates: GV
        })
      }
    })), (0, KV.i)((() => {
      yV.clear(), IV = {}, kV.b.clear(), LV({
        kind: "reset",
        resume: !1
      })
    })), (0, KV.l)((() => {
      yV.clear(), LV({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);