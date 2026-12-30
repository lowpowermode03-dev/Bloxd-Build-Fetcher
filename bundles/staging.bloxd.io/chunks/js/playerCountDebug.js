export const id = 66;
export const ids = [66];
export const modules = {
  56108: (KK, wK, iK) => {
    iK.d(wK, {
      startPlayerCountDebug: () => VK
    });
    var pK = iK(44826),
      aK = iK(2373);
    let AK = 0,
      XK = !1;

    function VK() {
      XK || (XK = !0, (0, pK.c)((KK => {
        "reset" !== KK.kind || KK.resume || (AK = 0), rK()
      })), rK())
    }

    function rK() {
      const KK = pK.f.ids().length;
      0 !== KK && KK !== AK && (AK = KK, (0, aK.l)("playercount", `players ${KK}`))
    }
  },
  44826: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => vK,
      f: () => rK,
      j: () => WK
    });
    var pK = iK(2745),
      aK = iK(1612),
      AK = iK(44434),
      XK = iK(44436),
      VK = iK(44453);
    const rK = new class {
      constructor() {
        this.members = new Map
      }
      apply(KK) {
        const wK = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const pK of KK.aX) {
          let KK = this.members.get(pK.AX);
          if (KK || (KK = {
              name: null,
              settings: {}
            }, this.members.set(pK.AX, KK), wK.added.push(pK.AX)), null !== pK.XX && (KK.name = pK.XX), null !== pK.VX || pK.rX.length > 0) {
            const iK = null === pK.VX ? {} : JSON.parse(pK.VX);
            Object.assign(KK.settings, iK);
            for (const wK of pK.rX) delete KK.settings[wK], iK[wK] = void 0;
            wK.settingChanges.push({
              playerId: pK.AX,
              settings: iK
            })
          }
        }
        for (const pK of KK.QX) {
          const KK = this.members.get(pK);
          var iK;
          if (KK) this.members.delete(pK), wK.removed.push({
            playerId: pK,
            name: null !== (iK = KK.name) && void 0 !== iK ? iK : void 0
          })
        }
        return wK
      }
      has(KK) {
        return this.members.has(KK)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(KK) {
        var wK, iK;
        return null !== (wK = null === (iK = this.members.get(KK)) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : void 0
      }
      getSettings(KK) {
        var wK;
        return null === (wK = this.members.get(KK)) || void 0 === wK ? void 0 : wK.settings
      }
      getSetting(KK, wK) {
        var iK;
        return null === (iK = this.members.get(KK)) || void 0 === iK ? void 0 : iK.settings[wK]
      }
      clear() {
        this.members.clear()
      }
    };
    let QK = {};

    function WK(KK) {
      return QK[KK]
    }
    const UK = new aK.b;

    function vK(KK) {
      return UK.add(KK)
    }

    function sK(KK) {
      UK.callEach(KK, "a roster listener")
    }(0, VK.g)(AK.fb, (KK => {
      const wK = (0, XK.g)(AK.fb, KK);
      if (void 0 === wK) return;
      const iK = wK.aX.some((KK => {
          let {
            AX: wK,
            XX: iK
          } = KK;
          return null !== iK && rK.has(wK) && rK.getName(wK) !== iK
        })),
        {
          added: aK,
          removed: VK,
          settingChanges: QK
        } = rK.apply(wK),
        WK = new Set;
      for (const pK of QK)
        for (const KK in pK.settings) WK.add(KK);
      const UK = iK || aK.length > 0 || VK.length > 0;
      (UK || WK.has("hideNameSeed")) && function() {
        const KK = new Map;
        for (const wK of rK.ids()) {
          const iK = rK.getName(wK),
            pK = rK.getSetting(wK, "hideNameSeed");
          void 0 !== iK && void 0 !== pK && null !== pK && KK.set(iK, pK)
        }
        pK.b.replaceAll(KK)
      }(), sK({
        kind: "roster",
        members: UK,
        settings: WK
      })
    })), (0, VK.g)(AK.S, (KK => {
      const wK = (0, XK.g)(AK.S, KK);
      if (void 0 !== wK) {
        for (const {
            Ka: KK,
            wa: iK,
            ia: pK
          }
          of wK) QK[KK] = {
          ...QK[KK],
          [iK]: pK
        };
        sK({
          kind: "cosmetics",
          updates: wK
        })
      }
    })), (0, VK.c)((() => {
      rK.clear(), QK = {}, pK.b.clear(), sK({
        kind: "reset",
        resume: !1
      })
    })), (0, VK.f)((() => {
      rK.clear(), sK({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);