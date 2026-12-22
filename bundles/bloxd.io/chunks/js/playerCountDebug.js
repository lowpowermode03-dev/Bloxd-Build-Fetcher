export const id = 64;
export const ids = [64];
export const modules = {
  55388: (FF, LF, yF) => {
    yF.d(LF, {
      startPlayerCountDebug: () => pF
    });
    var EF = yF(44399),
      VF = yF(1669);
    let UF = 0,
      ZF = !1;

    function pF() {
      ZF || (ZF = !0, (0, EF.d)((FF => {
        "reset" !== FF.kind || FF.resume || (UF = 0), uF()
      })), uF())
    }

    function uF() {
      const FF = EF.g.ids().length;
      0 !== FF && FF !== UF && (UF = FF, (0, VF.i)("playercount", `players ${FF}`))
    }
  },
  44399: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF,
      g: () => uF,
      h: () => NF
    });
    var EF = yF(2648),
      VF = yF(1600),
      UF = yF(44074),
      ZF = yF(44080),
      pF = yF(44092);
    const uF = new class {
      constructor() {
        this.members = new Map
      }
      apply(FF) {
        const LF = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const EF of FF.cE) {
          let FF = this.members.get(EF.mE);
          if (FF || (FF = {
              name: null,
              settings: {}
            }, this.members.set(EF.mE, FF), LF.added.push(EF.mE)), null !== EF.hE && (FF.name = EF.hE), null !== EF.zE || EF.oE.length > 0) {
            const yF = null === EF.zE ? {} : JSON.parse(EF.zE);
            Object.assign(FF.settings, yF);
            for (const LF of EF.oE) delete FF.settings[LF], yF[LF] = void 0;
            LF.settingChanges.push({
              playerId: EF.mE,
              settings: yF
            })
          }
        }
        for (const EF of FF.sE) {
          const FF = this.members.get(EF);
          var yF;
          if (FF) this.members.delete(EF), LF.removed.push({
            playerId: EF,
            name: null !== (yF = FF.name) && void 0 !== yF ? yF : void 0
          })
        }
        return LF
      }
      has(FF) {
        return this.members.has(FF)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(FF) {
        var LF, yF;
        return null !== (LF = null === (yF = this.members.get(FF)) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : void 0
      }
      getSettings(FF) {
        var LF;
        return null === (LF = this.members.get(FF)) || void 0 === LF ? void 0 : LF.settings
      }
      getSetting(FF, LF) {
        var yF;
        return null === (yF = this.members.get(FF)) || void 0 === yF ? void 0 : yF.settings[LF]
      }
      clear() {
        this.members.clear()
      }
    };
    let HF = {};

    function NF(FF) {
      return HF[FF]
    }
    const rF = new VF.d;

    function AF(FF) {
      return rF.add(FF)
    }

    function CF(FF) {
      rF.callEach(FF, "a roster listener")
    }(0, pF.l)(UF._, (FF => {
      const LF = (0, ZF.g)(UF._, FF);
      if (void 0 === LF) return;
      const yF = LF.cE.some((FF => {
          let {
            mE: LF,
            hE: yF
          } = FF;
          return null !== yF && uF.has(LF) && uF.getName(LF) !== yF
        })),
        {
          added: VF,
          removed: pF,
          settingChanges: HF
        } = uF.apply(LF),
        NF = new Set;
      for (const EF of HF)
        for (const FF in EF.settings) NF.add(FF);
      const rF = yF || VF.length > 0 || pF.length > 0;
      (rF || NF.has("hideNameSeed")) && function() {
        const FF = new Map;
        for (const LF of uF.ids()) {
          const yF = uF.getName(LF),
            EF = uF.getSetting(LF, "hideNameSeed");
          void 0 !== yF && void 0 !== EF && null !== EF && FF.set(yF, EF)
        }
        EF.d.replaceAll(FF)
      }(), CF({
        kind: "roster",
        members: rF,
        settings: NF
      })
    })), (0, pF.l)(UF.O, (FF => {
      const LF = (0, ZF.g)(UF.O, FF);
      if (void 0 !== LF) {
        for (const {
            sF: FF,
            SF: yF,
            lF: EF
          }
          of LF) HF[FF] = {
          ...HF[FF],
          [yF]: EF
        };
        CF({
          kind: "cosmetics",
          updates: LF
        })
      }
    })), (0, pF.h)((() => {
      uF.clear(), HF = {}, EF.d.clear(), CF({
        kind: "reset",
        resume: !1
      })
    })), (0, pF.k)((() => {
      uF.clear(), CF({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);