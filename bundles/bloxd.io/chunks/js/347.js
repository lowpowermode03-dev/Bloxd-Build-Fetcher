export const id = 347;
export const ids = [347];
export const modules = {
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
  55394: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      packetTapSource: () => AF
    });
    var EF = yF(2669),
      VF = yF(44048),
      UF = yF(7739),
      ZF = yF(44399),
      pF = yF(41917),
      uF = yF(15),
      HF = (yF(1765), yF(42425), yF(7751));

    function NF(FF) {
      const LF = FF.host(),
        yF = [],
        EF = [NaN, NaN, NaN];
      let UF = Number.MAX_SAFE_INTEGER,
        ZF = !1;
      if (null !== LF && void 0 !== LF && LF.isCoreRunning)
        if (LF.api.readPosition(LF.api.localId, EF)) {
          ZF = LF.chunks.isLoaded(EF[0], EF[1], EF[2]);
          const FF = LF.api.apiView;
          UF = Math.max(Math.abs(VF.v.localVel(FF, 0, 0)), Math.abs(VF.v.localVel(FF, 0, 1)), Math.abs(VF.v.localVel(FF, 0, 2))), ZF || yF.push("the player's chunk isn't stored")
        } else yF.push("the local player hasn't spawned");
      else yF.push("no game session");
      const pF = FF.header();
      let NF = !0;
      if (FF.rendererBound()) {
        var rF, AF;
        const FF = null !== (rF = null === pF || void 0 === pF ? void 0 : pF.firstView) && void 0 !== rF ? rF : HF.pb.NotYet,
          LF = null !== (AF = null === pF || void 0 === pF ? void 0 : pF.renderPending) && void 0 !== AF ? AF : 0;
        FF === HF.pb.NotYet && (NF = !1, yF.push("the first view hasn't drawn")), 0 !== LF && (NF = !1, yF.push(`${LF} renderer jobs pending`))
      }
      const CF = ZF ? 0 : 1;
      return {
        gameState: uF.b.get("gameState"),
        playerChunkReady: ZF,
        pendingChunks: CF,
        pendingByQueue: {
          playerChunk: CF
        },
        sceneReady: NF,
        notReady: yF,
        playerPosition: EF,
        playerSpeed: UF
      }
    }
    const rF = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function AF(FF) {
      const LF = () => {
          const FF = (0, pF.h)();
          return null !== FF && void 0 !== FF && FF.isCoreRunning ? FF : null
        },
        yF = [0, 0, 0];
      return {
        loadState: () => {
          const yF = NF({
              host: pF.h,
              ...FF
            }),
            EF = LF(),
            [UF, ZF, uF] = yF.playerPosition;
          let HF = 0;
          if (EF && Number.isFinite(UF) && Number.isFinite(ZF) && Number.isFinite(uF))
            for (const [FF, LF, pF] of rF) EF.chunks.isLoaded(UF + FF * VF.G, ZF + LF * VF.G, uF + pF * VF.G) || HF++;
          else HF = 1;
          return {
            ...yF,
            pendingChunks: HF,
            pendingByQueue: {
              ...yF.pendingByQueue,
              toRequest: HF,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var LF, yF;
          return null !== (LF = null === (yF = FF.header()) || void 0 === yF ? void 0 : yF.tickIndex) && void 0 !== LF ? LF : null
        },
        pose: () => {
          const FF = LF();
          if (null === FF || void 0 === FF || !FF.api.readPosition(FF.api.localId, yF)) return null;
          const EF = FF.api.apiView;
          return {
            p: [yF[0], yF[1], yF[2]],
            h: VF.v.heading(EF, 0),
            pi: VF.v.pitch(EF, 0)
          }
        },
        eye: () => {
          const FF = LF();
          if (!FF) return null;
          const yF = FF.api.apiView;
          return [VF.v.oLF(yF, 0, 0), VF.v.oLF(yF, 0, 1), VF.v.oLF(yF, 0, 2)]
        },
        look: FF => {
          const yF = LF();
          return !!yF && (yF.clientApi.turnCamera([FF[0], FF[1], FF[2]], 0), !0)
        },
        move: FF => {
          var yF;
          const EF = LF();
          return null !== (yF = null === EF || void 0 === EF ? void 0 : EF.padMove(FF.x, FF.y, FF.speed, FF.headingOffset, FF.padBits, 0)) && void 0 !== yF && yF
        },
        blockAt: (FF, yF, EF) => {
          const VF = LF();
          return VF ? VF.chunks.Hp(FF, yF, EF) : null
        },
        roomPlayers: () => ZF.g.ids().length,
        otherPlayerNames: () => {
          var FF;
          const yF = null === (FF = LF()) || void 0 === FF ? void 0 : FF.api.localId;
          return ZF.g.ids().filter((FF => +FF !== yF)).map((FF => ZF.g.getName(FF))).filter((FF => !!FF))
        },
        clientOption: FF => EF.c.values[FF],
        onTicks: FF => (0, UF.G)((LF => {
          LF > 0 && FF()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);