export const id = 302;
export const ids = [302];
export const modules = {
  44450: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      h: () => ZF
    });
    var EF = yF(2651);
    let VF = !1;

    function UF() {
      VF = !0
    }

    function ZF() {
      VF && (VF = !1, (0, EF.c)())
    }
  },
  42225: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      c: () => ZF,
      f: () => pF
    });
    let EF = !1;
    const VF = [];

    function UF() {
      return EF
    }

    function ZF(FF) {
      if (EF === FF) return !1;
      EF = FF;
      for (const LF of VF) LF();
      return !0
    }

    function pF(FF) {
      VF.push(FF)
    }
  },
  44443: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => UF,
      k: () => pF
    });
    var EF = yF(44048),
      VF = yF(41917);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function UF(FF) {
      if (FF.queries.drawCensus() < EF.ub.BYTES) return null;
      const LF = FF.memoryData(FF.scratch(), EF.ub.BYTES, 4, "the draw census");
      return null === LF ? null : {
        terrainOpaque: EF.ub.terrainOpaque(LF, 0),
        terrainTransparent: EF.ub.terrainTransparent(LF, 0),
        terrainPack: EF.ub.terrainPack(LF, 0),
        earthSky: EF.ub.earthSky(LF, 0),
        skyMeshes: EF.ub.skyMeshes(LF, 0),
        regular: EF.ub.regular(LF, 0),
        thin: EF.ub.thin(LF, 0),
        line: EF.ub.line(LF, 0),
        text: EF.ub.text(LF, 0),
        particles: EF.ub.particles(LF, 0),
        terrainParts: EF.ub.terrainParts(LF, 0),
        terrainCompiling: EF.ub.terrainCompiling(LF, 0),
        ringCopiesMax: EF.ub.ringCopiesMax(LF, 0),
        ringBusyWrites: EF.ub.ringBusyWrites(LF, 0),
        glCalls: EF.ub.glCalls(LF, 0),
        glDraws: EF.ub.glDraws(LF, 0),
        glBufferBinds: EF.ub.glBufferBinds(LF, 0),
        glRangeBinds: EF.ub.glRangeBinds(LF, 0),
        glAttributes: EF.ub.glAttributes(LF, 0),
        glUniforms: EF.ub.glUniforms(LF, 0),
        glBufferWrites: EF.ub.glBufferWrites(LF, 0),
        glBufferBytes: EF.ub.glBufferBytes(LF, 0),
        glTextureUploads: EF.ub.glTextureUploads(LF, 0),
        glTextureBytes: EF.ub.glTextureBytes(LF, 0),
        glPrograms: EF.ub.glPrograms(LF, 0),
        glTextureBinds: EF.ub.glTextureBinds(LF, 0)
      }
    }

    function ZF(FF) {
      const {
        terrainOpaque: LF,
        terrainTransparent: yF,
        earthSky: EF,
        skyMeshes: VF,
        regular: UF,
        thin: ZF,
        line: pF,
        text: uF,
        particles: HF
      } = FF;
      return LF + yF + EF + VF + UF + ZF + pF + uF + HF
    }

    function pF() {
      const FF = (0, VF.h)();
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isCoreRunning) ? function(FF) {
        const LF = UF(FF);
        if (null === LF) return [];
        const {
          terrainOpaque: yF,
          terrainTransparent: EF,
          terrainPack: VF,
          earthSky: pF,
          skyMeshes: uF,
          regular: HF,
          thin: NF,
          line: rF,
          text: AF,
          particles: CF
        } = LF;
        return [{
          label: "Drawn",
          value: `${ZF(LF)}`
        }, {
          label: "Terrain",
          value: `${yF} opaque / ${EF} transparent (${VF} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${HF} / ${NF}`
        }, {
          label: "Text / Lines",
          value: `${AF} / ${rF}`
        }, {
          label: "Sky / Particles",
          value: `${pF+uF} / ${CF}`
        }]
      }(FF.api) : []
    }
  },
  44407: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF,
      e: () => CF,
      f: () => JF
    });
    var EF = yF(2655),
      VF = yF(12761),
      UF = yF(1600),
      ZF = yF(41917),
      pF = yF(44074),
      uF = yF(44080),
      HF = yF(44092);
    const NF = new UF.d;
    let rF = !1;

    function AF(FF) {
      const LF = (0, ZF.h)();
      return null !== LF && +FF === LF.api.localId
    }

    function CF() {
      rF || (rF = !0, (0, HF.l)(pF.k, (FF => {
        var LF, yF;
        const EF = (0, uF.g)(pF.k, FF);
        if (!(0, uF.c)(EF)) return;
        const UF = EF;
        (0, VF.d)(UF.qF, AF) && JF(UF.gF, {
          icon: UF.tF,
          level: UF.kF,
          displayName: null !== (LF = UF.fF) && void 0 !== LF ? LF : null,
          durationMs: null !== (yF = UF.XF) && void 0 !== yF ? yF : null
        })
      })), (0, HF.l)(pF.P, (FF => {
        const LF = (0, uF.g)(pF.P, FF);
        if (!(0, uF.c)(LF)) return;
        const yF = LF;
        (0, VF.d)(yF.qF, AF) && EF.d.remove(yF.gF)
      })), (0, HF.h)((() => {
        EF.d.clear()
      })), (0, VF.m)((() => {
        EF.d.clear()
      })))
    }

    function JF(FF, LF) {
      EF.d.update(FF, LF), NF.forEach((LF => {
        LF(FF)
      }))
    }
    const GF = {
      localEffectUpdated: {
        watch: FF => NF.add(FF)
      }
    }
  },
  44413: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF
    });
    var EF = yF(7760),
      VF = yF(7751),
      UF = yF(44086),
      ZF = yF(44092);
    const pF = new Set(EF.O),
      uF = EF.O.map((FF => (new TextEncoder).encode(FF))),
      HF = new Map;

    function NF(FF, LF) {
      var yF;
      return null === (yF = HF.get(FF)) || void 0 === yF ? void 0 : yF[LF]
    }(0, ZF.l)(EF.sc.NewOtherEntitySettings, (FF => {
      FF.payloadKind === VF.Lc.Msgpack && uF.some((LF => function(FF, LF) {
        const yF = LF[0];
        for (let EF = FF.indexOf(yF); - 1 !== EF && EF + LF.length <= FF.length; EF = FF.indexOf(yF, EF + 1)) {
          let yF = 1;
          for (; yF < LF.length && FF[EF + yF] === LF[yF];) yF++;
          if (yF === LF.length) return !0
        }
        return !1
      }(FF.payload, LF))) && function(FF) {
        if (null === FF || "object" !== typeof FF || null === FF.settings || "object" !== typeof FF.settings) return;
        const LF = String(FF.eId),
          yF = FF.settings;
        let EF = HF.get(LF);
        for (const VF in yF) {
          if (!pF.has(VF)) continue;
          const FF = yF[VF];
          null === FF || void 0 === FF ? EF && delete EF[VF] : (EF ??= {}, EF[VF] = FF)
        }
        EF && HF.set(LF, EF)
      }((0, UF.d)(FF.payload))
    })), (0, ZF.h)((() => {
      HF.clear()
    }))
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
  },
  44423: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => tF,
      i: () => eF,
      l: () => nF,
      o: () => IF
    });
    var EF = yF(1533),
      VF = yF(691),
      UF = yF(104),
      ZF = yF(7760),
      pF = yF(44048),
      uF = yF(44070),
      HF = yF(41917),
      NF = yF(44413),
      rF = yF(44399),
      AF = yF(44080),
      CF = yF(44092);

    function JF(FF) {
      let {
        deadEId: LF,
        killerEId: yF,
        killerLifeformType: EF,
        withItem: VF,
        killstreak: UF
      } = FF;
      return {
        killer: MF({
          eId: yF,
          lifeformType: EF
        }),
        victim: MF({
          eId: LF
        }),
        withItem: VF,
        killstreak: UF
      }
    }

    function GF(FF) {
      let {
        killer: LF,
        victim: yF,
        withItem: EF
      } = FF;
      return {
        killer: MF(LF),
        victim: MF(yF),
        withItem: EF,
        killstreak: 0
      }
    }

    function eF(FF) {
      qF && fF((() => "killed" === FF.kind ? JF(FF.body) : GF(FF.body)))
    }
    const bF = "#2727f1",
      vF = "#912c2c";

    function QF(FF, LF) {
      var yF;
      return rF.g.has(FF) ? null === (yF = rF.g.getSettings(FF)) || void 0 === yF ? void 0 : yF[LF] : (0, NF.d)(FF, LF)
    }

    function MF(FF) {
      var LF, yF, ZF, pF, NF;
      let {
        eId: AF,
        name: CF,
        colour: JF,
        lifeformType: GF
      } = FF;
      if (void 0 === AF || null === AF || "" === AF) {
        const FF = CF || null;
        return {
          id: null,
          shownName: FF,
          lifeformType: null === FF && null !== GF && void 0 !== GF ? GF : null,
          colour: JF || null,
          local: !1,
          realName: null
        }
      }
      const eF = String(AF),
        MF = null === (LF = (0, HF.h)()) || void 0 === LF ? void 0 : LF.api,
        wF = void 0 !== MF && String(MF.localId) === eF,
        aF = null !== (yF = rF.g.getName(eF)) && void 0 !== yF ? yF : null,
        RF = null !== (ZF = QF(eF, "hideNameSeed")) && void 0 !== ZF ? ZF : null;
      let qF = null === aF ? null : (0, EF.e)(aF, !UF.featureFlags.canSeeRealPlayerNames, RF) || null,
        gF = null;
      if (null === qF && void 0 !== MF) {
        const FF = MF.getEntityType(eF);
        "Player" !== FF && (qF = (0, uF.f)(MF, +eF) || null), gF = VF.e.includes(FF) ? FF : null
      }
      return {
        id: eF,
        shownName: qF,
        lifeformType: null === qF && null !== (pF = null !== (NF = gF) && void 0 !== NF ? NF : GF) && void 0 !== pF ? pF : null,
        colour: JF || QF(eF, "killfeedColour") || (wF ? bF : vF),
        local: wF,
        realName: aF
      }
    }
    const wF = 32;
    let aF = [],
      RF = null,
      qF = !1,
      gF = !1;

    function fF(FF) {
      null === RF ? (aF.length === wF && aF.shift(), aF.push(FF)) : RF(FF())
    }

    function tF() {
      gF || (gF = !0, (0, CF.l)(ZF.sc.PlayerKilled, (FF => {
        const LF = (0, AF.i)(FF);
        (0, AF.c)(LF) && fF((() => JF(LF)))
      })), (0, CF.l)(ZF.sc.CustomKillfeed, (FF => {
        const LF = (0, AF.i)(FF);
        (0, AF.c)(LF) && (0, AF.c)(LF.killer) && (0, AF.c)(LF.victim) && fF((() => GF(LF)))
      })), (0, CF.h)((() => {
        aF = []
      })))
    }
    const XF = Object.freeze([0, 0, 0]),
      kF = [0, 0, 0],
      PF = [0, 0, 0],
      nF = {
        kill: {
          watch(FF) {
            if (qF = !0, 0 === aF.length) return RF = FF, () => {
              qF = !1, RF = null
            };
            const LF = setTimeout((() => {
              const LF = aF;
              aF = [], RF = FF;
              for (const EF of LF) try {
                FF(EF())
              } catch (yF) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", yF)
              }
            }), 0);
            return () => {
              clearTimeout(LF), qF = !1, RF = null
            }
          }
        }
      },
      IF = {
        localPos() {
          const FF = (0, HF.h)();
          if (null === FF) return XF;
          const LF = FF.api.apiView;
          for (let yF = 0; yF < 3; yF++) kF[yF] = pF.v.localPos(LF, 0, yF);
          return kF
        },
        targetedBlockPos() {
          const FF = (0, HF.h)();
          if (null === FF || pF.v.targetBlockId(FF.api.apiView, 0) === pF.Xc) return null;
          for (let LF = 0; LF < 3; LF++) PF[LF] = pF.v.targetBlock(FF.api.apiView, 0, LF);
          return PF
        }
      }
  },
  41556: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      c: () => VF,
      e: () => UF
    });
    const EF = 1024,
      VF = 1024 * EF;

    function UF(FF) {
      return (FF / VF).toFixed(1)
    }
  },
  44419: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => VF,
      h: () => ZF
    });
    var EF = yF(44224);
    const VF = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let UF = 0;

    function ZF() {
      UF++
    }
    class pF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => UF;
        this.menus = FF, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = FF()
      }
      blurred(FF) {
        this.blurAtMs = FF
      }
      focused(FF) {
        this.focusAtMs = FF
      }
      lockChanged(FF, LF, yF) {
        this.lockLostAtMs = !FF && LF ? yF : -1, FF && (this.menusSeen = this.menus())
      }
      shown(FF) {
        this.lastShowMs = FF, this.menusSeen = this.menus()
      }
      causeAt(FF) {
        const LF = LF => LF >= 0 && LF >= this.lastShowMs && FF - LF <= 3e3 ? FF - LF : NaN,
          yF = this.focusAtMs > this.blurAtMs && this.focusAtMs <= FF ? NaN : LF(this.blurAtMs),
          EF = LF(this.lockLostAtMs);
        let VF = "none";
        return Number.isNaN(EF) || this.menus() === this.menusSeen ? !Number.isNaN(EF) && (Number.isNaN(yF) || this.lockLostAtMs <= this.blurAtMs) ? VF = "lock_loss_first" : Number.isNaN(yF) || (VF = "blur") : VF = "lock_loss_menu", {
          reason: VF,
          blurToHideMs: yF,
          lockLossToHideMs: EF
        }
      }
      listen() {
        const FF = FF => {
            this.blurred(FF.timeStamp)
          },
          LF = FF => {
            this.focused(FF.timeStamp)
          };
        window.addEventListener("blur", FF), window.addEventListener("focus", LF);
        const yF = (0, EF.E)(((FF, LF) => {
          this.lockChanged(FF, (0, EF.k)(), LF)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", FF), window.removeEventListener("focus", LF), yF()
        }
      }
      stop() {
        var FF;
        null === (FF = this.unlisten) || void 0 === FF || FF.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);