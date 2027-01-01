export const id = 354;
export const ids = [354];
export const modules = {
  45083: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      c: () => kC,
      e: () => vC
    });
    var IC = zC(2753),
      wC = zC(1697),
      cC = zC(44700),
      gC = zC(44704),
      yC = zC(44725);
    const kC = new class {
      constructor() {
        this.members = new Map
      }
      apply(CC) {
        const FC = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const IC of CC.kg) {
          let CC = this.members.get(IC.Gg);
          if (CC || (CC = {
              name: null,
              settings: {}
            }, this.members.set(IC.Gg, CC), FC.added.push(IC.Gg)), null !== IC.vg && (CC.name = IC.vg), null !== IC.pg || IC.ng.length > 0) {
            const zC = null === IC.pg ? {} : JSON.parse(IC.pg);
            Object.assign(CC.settings, zC);
            for (const FC of IC.ng) delete CC.settings[FC], zC[FC] = void 0;
            FC.settingChanges.push({
              playerId: IC.Gg,
              settings: zC
            })
          }
        }
        for (const IC of CC.Mg) {
          const CC = this.members.get(IC);
          var zC;
          if (CC) this.members.delete(IC), FC.removed.push({
            playerId: IC,
            name: null !== (zC = CC.name) && void 0 !== zC ? zC : void 0
          })
        }
        return FC
      }
      has(CC) {
        return this.members.has(CC)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(CC) {
        var FC, zC;
        return null !== (FC = null === (zC = this.members.get(CC)) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : void 0
      }
      getSettings(CC) {
        var FC;
        return null === (FC = this.members.get(CC)) || void 0 === FC ? void 0 : FC.settings
      }
      getSetting(CC, FC) {
        var zC;
        return null === (zC = this.members.get(CC)) || void 0 === zC ? void 0 : zC.settings[FC]
      }
      clear() {
        this.members.clear()
      }
    };
    let GC = {};

    function vC(CC) {
      return GC[CC]
    }
    const pC = new wC.b;

    function nC(CC) {
      return pC.add(CC)
    }

    function MC(CC) {
      pC.callEach(CC, "a roster listener")
    }

    function NC() {
      const CC = new Map;
      for (const FC of kC.ids()) {
        const zC = kC.getName(FC),
          IC = kC.getSetting(FC, "hideNameSeed");
        void 0 !== zC && void 0 !== IC && null !== IC && CC.set(zC, IC)
      }
      IC.d.replaceAll(CC)
    }(0, yC.j)(cC.cb, (CC => {
      const FC = (0, gC.g)(cC.cb, CC);
      if (void 0 === FC) return;
      const zC = FC.kg.some((CC => {
          let {
            Gg: FC,
            vg: zC
          } = CC;
          return null !== zC && kC.has(FC) && kC.getName(FC) !== zC
        })),
        {
          added: IC,
          removed: wC,
          settingChanges: yC
        } = kC.apply(FC),
        GC = new Set;
      for (const cC of yC)
        for (const CC in cC.settings) GC.add(CC);
      const vC = zC || IC.length > 0 || wC.length > 0;
      (vC || GC.has("hideNameSeed")) && NC(), MC({
        kind: "roster",
        members: vC,
        settings: GC
      })
    })), (0, yC.j)(cC.R, (CC => {
      const FC = (0, gC.g)(cC.R, CC);
      if (void 0 !== FC) {
        for (const {
            Sc: CC,
            Pc: zC,
            Wc: IC
          }
          of FC) GC[CC] = {
          ...GC[CC],
          [zC]: IC
        };
        MC({
          kind: "cosmetics",
          updates: FC
        })
      }
    })), (0, yC.e)((() => {
      kC.clear(), GC = {}, IC.d.clear(), MC({
        kind: "reset",
        resume: !1
      })
    })), (0, yC.g)((() => {
      kC.clear(), MC({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56148: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      packetTapSource: () => nC
    });
    var IC = zC(2778),
      wC = zC(44675),
      cC = zC(8695),
      gC = zC(45083),
      yC = zC(42653),
      kC = zC(29),
      GC = (zC(1817), zC(43086), zC(8707));

    function vC(CC) {
      const FC = CC.host(),
        zC = [],
        IC = [NaN, NaN, NaN];
      let cC = Number.MAX_SAFE_INTEGER,
        gC = !1;
      if (null !== FC && void 0 !== FC && FC.isCoreRunning)
        if (FC.api.readPosition(FC.api.localId, IC)) {
          gC = FC.chunks.isLoaded(IC[0], IC[1], IC[2]);
          const CC = FC.api.apiView;
          cC = Math.max(Math.abs(wC.B.localVel(CC, 0, 0)), Math.abs(wC.B.localVel(CC, 0, 1)), Math.abs(wC.B.localVel(CC, 0, 2))), gC || zC.push("the player's chunk isn't stored")
        } else zC.push("the local player hasn't spawned");
      else zC.push("no game session");
      const yC = CC.header();
      let vC = !0;
      if (CC.rendererBound()) {
        var pC, nC;
        const CC = null !== (pC = null === yC || void 0 === yC ? void 0 : yC.firstView) && void 0 !== pC ? pC : GC.pb.NotYet,
          FC = null !== (nC = null === yC || void 0 === yC ? void 0 : yC.renderPending) && void 0 !== nC ? nC : 0;
        CC === GC.pb.NotYet && (vC = !1, zC.push("the first view hasn't drawn")), 0 !== FC && (vC = !1, zC.push(`${FC} renderer jobs pending`))
      }
      const MC = gC ? 0 : 1;
      return {
        gameState: kC.b.get("gameState"),
        playerChunkReady: gC,
        pendingChunks: MC,
        pendingByQueue: {
          playerChunk: MC
        },
        sceneReady: vC,
        notReady: zC,
        playerPosition: IC,
        playerSpeed: cC
      }
    }
    const pC = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function nC(CC) {
      const FC = () => {
          const CC = (0, yC.h)();
          return null !== CC && void 0 !== CC && CC.isCoreRunning ? CC : null
        },
        zC = [0, 0, 0];
      return {
        loadState: () => {
          const zC = vC({
              host: yC.h,
              ...CC
            }),
            IC = FC(),
            [cC, gC, kC] = zC.playerPosition;
          let GC = 0;
          if (IC && Number.isFinite(cC) && Number.isFinite(gC) && Number.isFinite(kC))
            for (const [CC, FC, yC] of pC) IC.chunks.isLoaded(cC + CC * wC.K, gC + FC * wC.K, kC + yC * wC.K) || GC++;
          else GC = 1;
          return {
            ...zC,
            pendingChunks: GC,
            pendingByQueue: {
              ...zC.pendingByQueue,
              toRequest: GC,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.header()) || void 0 === zC ? void 0 : zC.tickIndex) && void 0 !== FC ? FC : null
        },
        pose: () => {
          const CC = FC();
          if (null === CC || void 0 === CC || !CC.api.readPosition(CC.api.localId, zC)) return null;
          const IC = CC.api.apiView;
          return {
            p: [zC[0], zC[1], zC[2]],
            h: wC.B.heading(IC, 0),
            pi: wC.B.pitch(IC, 0)
          }
        },
        eye: () => {
          const CC = FC();
          if (!CC) return null;
          const zC = CC.api.apiView;
          return [wC.B.pFC(zC, 0, 0), wC.B.pFC(zC, 0, 1), wC.B.pFC(zC, 0, 2)]
        },
        look: CC => {
          const zC = FC();
          return !!zC && (zC.clientApi.turnCamera([CC[0], CC[1], CC[2]], 0), !0)
        },
        move: CC => {
          var zC;
          const IC = FC();
          return null !== (zC = null === IC || void 0 === IC ? void 0 : IC.padMove(CC.x, CC.y, CC.speed, CC.headingOffset, CC.padBits, 0)) && void 0 !== zC && zC
        },
        blockAt: (CC, zC, IC) => {
          const wC = FC();
          return wC ? wC.chunks.Vy(CC, zC, IC) : null
        },
        roomPlayers: () => gC.c.ids().length,
        otherPlayerNames: () => {
          var CC;
          const zC = null === (CC = FC()) || void 0 === CC ? void 0 : CC.api.localId;
          return gC.c.ids().filter((CC => +CC !== zC)).map((CC => gC.c.getName(CC))).filter((CC => !!CC))
        },
        clientOption: CC => IC.d.values[CC],
        onTicks: CC => (0, cC.A)((FC => {
          FC > 0 && CC()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);