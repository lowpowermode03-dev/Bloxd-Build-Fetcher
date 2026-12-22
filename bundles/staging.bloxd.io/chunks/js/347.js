export const id = 347;
export const ids = [347];
export const modules = {
  44271: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      c: () => fI,
      d: () => uI
    });
    var AI = eI(2538),
      XI = eI(1570),
      aI = eI(43921),
      KI = eI(43926),
      SI = eI(43942);
    const fI = new class {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const LI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const AI of II.jA) {
          let II = this.members.get(AI.QA);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(AI.QA, II), LI.added.push(AI.QA)), null !== AI.iA && (II.name = AI.iA), null !== AI.VA || AI.EA.length > 0) {
            const eI = null === AI.VA ? {} : JSON.parse(AI.VA);
            Object.assign(II.settings, eI);
            for (const LI of AI.EA) delete II.settings[LI], eI[LI] = void 0;
            LI.settingChanges.push({
              playerId: AI.QA,
              settings: eI
            })
          }
        }
        for (const AI of II.xA) {
          const II = this.members.get(AI);
          var eI;
          if (II) this.members.delete(AI), LI.removed.push({
            playerId: AI,
            name: null !== (eI = II.name) && void 0 !== eI ? eI : void 0
          })
        }
        return LI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var LI, eI;
        return null !== (LI = null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : void 0
      }
      getSettings(II) {
        var LI;
        return null === (LI = this.members.get(II)) || void 0 === LI ? void 0 : LI.settings
      }
      getSetting(II, LI) {
        var eI;
        return null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.settings[LI]
      }
      clear() {
        this.members.clear()
      }
    };
    let GI = {};

    function uI(II) {
      return GI[II]
    }
    const yI = new XI.d;

    function TI(II) {
      return yI.add(II)
    }

    function HI(II) {
      yI.callEach(II, "a roster listener")
    }(0, SI.n)(aI._, (II => {
      const LI = (0, KI.c)(aI._, II);
      if (void 0 === LI) return;
      const eI = LI.jA.some((II => {
          let {
            QA: LI,
            iA: eI
          } = II;
          return null !== eI && fI.has(LI) && fI.getName(LI) !== eI
        })),
        {
          added: XI,
          removed: SI,
          settingChanges: GI
        } = fI.apply(LI),
        uI = new Set;
      for (const AI of GI)
        for (const II in AI.settings) uI.add(II);
      const yI = eI || XI.length > 0 || SI.length > 0;
      (yI || uI.has("hideNameSeed")) && function() {
        const II = new Map;
        for (const LI of fI.ids()) {
          const eI = fI.getName(LI),
            AI = fI.getSetting(LI, "hideNameSeed");
          void 0 !== eI && void 0 !== AI && null !== AI && II.set(eI, AI)
        }
        AI.c.replaceAll(II)
      }(), HI({
        kind: "roster",
        members: yI,
        settings: uI
      })
    })), (0, SI.n)(aI.M, (II => {
      const LI = (0, KI.c)(aI.M, II);
      if (void 0 !== LI) {
        for (const {
            YI: II,
            rI: eI,
            RI: AI
          }
          of LI) GI[II] = {
          ...GI[II],
          [eI]: AI
        };
        HI({
          kind: "cosmetics",
          updates: LI
        })
      }
    })), (0, SI.i)((() => {
      fI.clear(), GI = {}, AI.c.clear(), HI({
        kind: "reset",
        resume: !1
      })
    })), (0, SI.j)((() => {
      fI.clear(), HI({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55500: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      packetTapSource: () => TI
    });
    var AI = eI(2562),
      XI = eI(43890),
      aI = eI(7662),
      KI = eI(44271),
      SI = eI(41814),
      fI = eI(26),
      GI = (eI(1713), eI(42359), eI(7670));

    function uI(II) {
      const LI = II.host(),
        eI = [],
        AI = [NaN, NaN, NaN];
      let aI = Number.MAX_SAFE_INTEGER,
        KI = !1;
      if (null !== LI && void 0 !== LI && LI.isCoreRunning)
        if (LI.api.readPosition(LI.api.localId, AI)) {
          KI = LI.chunks.isLoaded(AI[0], AI[1], AI[2]);
          const II = LI.api.apiView;
          aI = Math.max(Math.abs(XI.u.localVel(II, 0, 0)), Math.abs(XI.u.localVel(II, 0, 1)), Math.abs(XI.u.localVel(II, 0, 2))), KI || eI.push("the player's chunk isn't stored")
        } else eI.push("the local player hasn't spawned");
      else eI.push("no game session");
      const SI = II.header();
      let uI = !0;
      if (II.rendererBound()) {
        var yI, TI;
        const II = null !== (yI = null === SI || void 0 === SI ? void 0 : SI.firstView) && void 0 !== yI ? yI : GI.ib.NotYet,
          LI = null !== (TI = null === SI || void 0 === SI ? void 0 : SI.renderPending) && void 0 !== TI ? TI : 0;
        II === GI.ib.NotYet && (uI = !1, eI.push("the first view hasn't drawn")), 0 !== LI && (uI = !1, eI.push(`${LI} renderer jobs pending`))
      }
      const HI = KI ? 0 : 1;
      return {
        gameState: fI.e.get("gameState"),
        playerChunkReady: KI,
        pendingChunks: HI,
        pendingByQueue: {
          playerChunk: HI
        },
        sceneReady: uI,
        notReady: eI,
        playerPosition: AI,
        playerSpeed: aI
      }
    }
    const yI = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function TI(II) {
      const LI = () => {
          const II = (0, SI.l)();
          return null !== II && void 0 !== II && II.isCoreRunning ? II : null
        },
        eI = [0, 0, 0];
      return {
        loadState: () => {
          const eI = uI({
              host: SI.l,
              ...II
            }),
            AI = LI(),
            [aI, KI, fI] = eI.playerPosition;
          let GI = 0;
          if (AI && Number.isFinite(aI) && Number.isFinite(KI) && Number.isFinite(fI))
            for (const [II, LI, SI] of yI) AI.chunks.isLoaded(aI + II * XI.F, KI + LI * XI.F, fI + SI * XI.F) || GI++;
          else GI = 1;
          return {
            ...eI,
            pendingChunks: GI,
            pendingByQueue: {
              ...eI.pendingByQueue,
              toRequest: GI,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var LI, eI;
          return null !== (LI = null === (eI = II.header()) || void 0 === eI ? void 0 : eI.tickIndex) && void 0 !== LI ? LI : null
        },
        pose: () => {
          const II = LI();
          if (null === II || void 0 === II || !II.api.readPosition(II.api.localId, eI)) return null;
          const AI = II.api.apiView;
          return {
            p: [eI[0], eI[1], eI[2]],
            h: XI.u.heading(AI, 0),
            pi: XI.u.pitch(AI, 0)
          }
        },
        eye: () => {
          const II = LI();
          if (!II) return null;
          const eI = II.api.apiView;
          return [XI.u.SLI(eI, 0, 0), XI.u.SLI(eI, 0, 1), XI.u.SLI(eI, 0, 2)]
        },
        look: II => {
          const eI = LI();
          return !!eI && (eI.clientApi.turnCamera([II[0], II[1], II[2]], 0), !0)
        },
        move: II => {
          var eI;
          const AI = LI();
          return null !== (eI = null === AI || void 0 === AI ? void 0 : AI.padMove(II.x, II.y, II.speed, II.headingOffset, II.padBits, 0)) && void 0 !== eI && eI
        },
        blockAt: (II, eI, AI) => {
          const XI = LI();
          return XI ? XI.chunks.uS(II, eI, AI) : null
        },
        roomPlayers: () => KI.c.ids().length,
        otherPlayerNames: () => {
          var II;
          const eI = null === (II = LI()) || void 0 === II ? void 0 : II.api.localId;
          return KI.c.ids().filter((II => +II !== eI)).map((II => KI.c.getName(II))).filter((II => !!II))
        },
        clientOption: II => AI.c.values[II],
        onTicks: II => (0, aI.E)((LI => {
          LI > 0 && II()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);