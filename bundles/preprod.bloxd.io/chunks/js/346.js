export const id = 346;
export const ids = [346];
export const modules = {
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
  },
  55260: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      packetTapSource: () => MV
    });
    var kV = FV(2674),
      iV = FV(43945),
      lV = FV(7847),
      fV = FV(44293),
      KV = FV(41823),
      yV = FV(21),
      IV = (FV(1837), FV(42346), FV(7861));

    function dV(VV) {
      const GV = VV.host(),
        FV = [],
        kV = [NaN, NaN, NaN];
      let lV = Number.MAX_SAFE_INTEGER,
        fV = !1;
      if (null !== GV && void 0 !== GV && GV.isCoreRunning)
        if (GV.api.readPosition(GV.api.localId, kV)) {
          fV = GV.chunks.isLoaded(kV[0], kV[1], kV[2]);
          const VV = GV.api.apiView;
          lV = Math.max(Math.abs(iV.w.localVel(VV, 0, 0)), Math.abs(iV.w.localVel(VV, 0, 1)), Math.abs(iV.w.localVel(VV, 0, 2))), fV || FV.push("the player's chunk isn't stored")
        } else FV.push("the local player hasn't spawned");
      else FV.push("no game session");
      const KV = VV.header();
      let dV = !0;
      if (VV.rendererBound()) {
        var XV, MV;
        const VV = null !== (XV = null === KV || void 0 === KV ? void 0 : KV.firstView) && void 0 !== XV ? XV : IV.nb.NotYet,
          GV = null !== (MV = null === KV || void 0 === KV ? void 0 : KV.renderPending) && void 0 !== MV ? MV : 0;
        VV === IV.nb.NotYet && (dV = !1, FV.push("the first view hasn't drawn")), 0 !== GV && (dV = !1, FV.push(`${GV} renderer jobs pending`))
      }
      const LV = fV ? 0 : 1;
      return {
        gameState: yV.e.get("gameState"),
        playerChunkReady: fV,
        pendingChunks: LV,
        pendingByQueue: {
          playerChunk: LV
        },
        sceneReady: dV,
        notReady: FV,
        playerPosition: kV,
        playerSpeed: lV
      }
    }
    const XV = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function MV(VV) {
      const GV = () => {
          const VV = (0, KV.g)();
          return null !== VV && void 0 !== VV && VV.isCoreRunning ? VV : null
        },
        FV = [0, 0, 0];
      return {
        loadState: () => {
          const FV = dV({
              host: KV.g,
              ...VV
            }),
            kV = GV(),
            [lV, fV, yV] = FV.playerPosition;
          let IV = 0;
          if (kV && Number.isFinite(lV) && Number.isFinite(fV) && Number.isFinite(yV))
            for (const [VV, GV, KV] of XV) kV.chunks.isLoaded(lV + VV * iV.J, fV + GV * iV.J, yV + KV * iV.J) || IV++;
          else IV = 1;
          return {
            ...FV,
            pendingChunks: IV,
            pendingByQueue: {
              ...FV.pendingByQueue,
              toRequest: IV,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var GV, FV;
          return null !== (GV = null === (FV = VV.header()) || void 0 === FV ? void 0 : FV.tickIndex) && void 0 !== GV ? GV : null
        },
        pose: () => {
          const VV = GV();
          if (null === VV || void 0 === VV || !VV.api.readPosition(VV.api.localId, FV)) return null;
          const kV = VV.api.apiView;
          return {
            p: [FV[0], FV[1], FV[2]],
            h: iV.w.heading(kV, 0),
            pi: iV.w.pitch(kV, 0)
          }
        },
        eye: () => {
          const VV = GV();
          if (!VV) return null;
          const FV = VV.api.apiView;
          return [iV.w.YGV(FV, 0, 0), iV.w.YGV(FV, 0, 1), iV.w.YGV(FV, 0, 2)]
        },
        look: VV => {
          const FV = GV();
          return !!FV && (FV.clientApi.turnCamera([VV[0], VV[1], VV[2]], 0), !0)
        },
        move: VV => {
          var FV;
          const kV = GV();
          return null !== (FV = null === kV || void 0 === kV ? void 0 : kV.padMove(VV.x, VV.y, VV.speed, VV.headingOffset, VV.padBits, 0)) && void 0 !== FV && FV
        },
        blockAt: (VV, FV, kV) => {
          const iV = GV();
          return iV ? iV.chunks.Af(VV, FV, kV) : null
        },
        roomPlayers: () => fV.g.ids().length,
        otherPlayerNames: () => {
          var VV;
          const FV = null === (VV = GV()) || void 0 === VV ? void 0 : VV.api.localId;
          return fV.g.ids().filter((VV => +VV !== FV)).map((VV => fV.g.getName(VV))).filter((VV => !!VV))
        },
        clientOption: VV => kV.b.values[VV],
        onTicks: VV => (0, lV.u)((GV => {
          GV > 0 && VV()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);