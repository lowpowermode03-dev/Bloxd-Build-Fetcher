export const id = 354;
export const ids = [354];
export const modules = {
  45322: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      f: () => sU,
      j: () => DU
    });
    var EU = aU(2766),
      cU = aU(1709),
      XU = aU(44940),
      dU = aU(44945),
      HU = aU(44963);
    const sU = new class {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const pU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const EU of UU.Xd) {
          let UU = this.members.get(EU.dd);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(EU.dd, UU), pU.added.push(EU.dd)), null !== EU.Hd && (UU.name = EU.Hd), null !== EU.sd || EU.hd.length > 0) {
            const aU = null === EU.sd ? {} : JSON.parse(EU.sd);
            Object.assign(UU.settings, aU);
            for (const pU of EU.hd) delete UU.settings[pU], aU[pU] = void 0;
            pU.settingChanges.push({
              playerId: EU.dd,
              settings: aU
            })
          }
        }
        for (const EU of UU.Dd) {
          const UU = this.members.get(EU);
          var aU;
          if (UU) this.members.delete(EU), pU.removed.push({
            playerId: EU,
            name: null !== (aU = UU.name) && void 0 !== aU ? aU : void 0
          })
        }
        return pU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var pU, aU;
        return null !== (pU = null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : void 0
      }
      getSettings(UU) {
        var pU;
        return null === (pU = this.members.get(UU)) || void 0 === pU ? void 0 : pU.settings
      }
      getSetting(UU, pU) {
        var aU;
        return null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.settings[pU]
      }
      clear() {
        this.members.clear()
      }
    };
    let hU = {};

    function DU(UU) {
      return hU[UU]
    }
    const vU = new cU.b;

    function AU(UU) {
      return vU.add(UU)
    }

    function nU(UU) {
      vU.callEach(UU, "a roster listener")
    }

    function MU() {
      const UU = new Map;
      for (const pU of sU.ids()) {
        const aU = sU.getName(pU),
          EU = sU.getSetting(pU, "hideNameSeed");
        void 0 !== aU && void 0 !== EU && null !== EU && UU.set(aU, EU)
      }
      EU.c.replaceAll(UU)
    }(0, HU.p)(XU.eb, (UU => {
      const pU = (0, dU.f)(XU.eb, UU);
      if (void 0 === pU) return;
      const aU = pU.Xd.some((UU => {
          let {
            dd: pU,
            Hd: aU
          } = UU;
          return null !== aU && sU.has(pU) && sU.getName(pU) !== aU
        })),
        {
          added: EU,
          removed: cU,
          settingChanges: HU
        } = sU.apply(pU),
        hU = new Set;
      for (const XU of HU)
        for (const UU in XU.settings) hU.add(UU);
      const DU = aU || EU.length > 0 || cU.length > 0;
      (DU || hU.has("hideNameSeed")) && MU(), nU({
        kind: "roster",
        members: DU,
        settings: hU
      })
    })), (0, HU.p)(XU.S, (UU => {
      const pU = (0, dU.f)(XU.S, UU);
      if (void 0 !== pU) {
        for (const {
            CX: UU,
            rX: aU,
            TX: EU
          }
          of pU) hU[UU] = {
          ...hU[UU],
          [aU]: EU
        };
        nU({
          kind: "cosmetics",
          updates: pU
        })
      }
    })), (0, HU.i)((() => {
      sU.clear(), hU = {}, EU.c.clear(), nU({
        kind: "reset",
        resume: !1
      })
    })), (0, HU.l)((() => {
      sU.clear(), nU({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56617: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      packetTapSource: () => AU
    });
    var EU = aU(2791),
      cU = aU(44920),
      XU = aU(8660),
      dU = aU(45322),
      HU = aU(42927),
      sU = aU(28),
      hU = (aU(1846), aU(43353), aU(8668));

    function DU(UU) {
      const pU = UU.host(),
        aU = [],
        EU = [NaN, NaN, NaN];
      let XU = Number.MAX_SAFE_INTEGER,
        dU = !1;
      if (null !== pU && void 0 !== pU && pU.isCoreRunning)
        if (pU.api.readPosition(pU.api.localId, EU)) {
          dU = pU.chunks.isLoaded(EU[0], EU[1], EU[2]);
          const UU = pU.api.apiView;
          XU = Math.max(Math.abs(cU.x.localVel(UU, 0, 0)), Math.abs(cU.x.localVel(UU, 0, 1)), Math.abs(cU.x.localVel(UU, 0, 2))), dU || aU.push("the player's chunk isn't stored")
        } else aU.push("the local player hasn't spawned");
      else aU.push("no game session");
      const HU = UU.header();
      let DU = !0;
      if (UU.rendererBound()) {
        var vU, AU;
        const UU = null !== (vU = null === HU || void 0 === HU ? void 0 : HU.firstView) && void 0 !== vU ? vU : hU.ob.NotYet,
          pU = null !== (AU = null === HU || void 0 === HU ? void 0 : HU.renderPending) && void 0 !== AU ? AU : 0;
        UU === hU.ob.NotYet && (DU = !1, aU.push("the first view hasn't drawn")), 0 !== pU && (DU = !1, aU.push(`${pU} renderer jobs pending`))
      }
      const nU = dU ? 0 : 1;
      return {
        gameState: sU.e.get("gameState"),
        playerChunkReady: dU,
        pendingChunks: nU,
        pendingByQueue: {
          playerChunk: nU
        },
        sceneReady: DU,
        notReady: aU,
        playerPosition: EU,
        playerSpeed: XU
      }
    }
    const vU = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function AU(UU) {
      const pU = () => {
          const UU = (0, HU.j)();
          return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
        },
        aU = [0, 0, 0];
      return {
        loadState: () => {
          const aU = DU({
              host: HU.j,
              ...UU
            }),
            EU = pU(),
            [XU, dU, sU] = aU.playerPosition;
          let hU = 0;
          if (EU && Number.isFinite(XU) && Number.isFinite(dU) && Number.isFinite(sU))
            for (const [UU, pU, HU] of vU) EU.chunks.isLoaded(XU + UU * cU.K, dU + pU * cU.K, sU + HU * cU.K) || hU++;
          else hU = 1;
          return {
            ...aU,
            pendingChunks: hU,
            pendingByQueue: {
              ...aU.pendingByQueue,
              toRequest: hU,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.header()) || void 0 === aU ? void 0 : aU.tickIndex) && void 0 !== pU ? pU : null
        },
        pose: () => {
          const UU = pU();
          if (null === UU || void 0 === UU || !UU.api.readPosition(UU.api.localId, aU)) return null;
          const EU = UU.api.apiView;
          return {
            p: [aU[0], aU[1], aU[2]],
            h: cU.x.heading(EU, 0),
            pi: cU.x.pitch(EU, 0)
          }
        },
        eye: () => {
          const UU = pU();
          if (!UU) return null;
          const aU = UU.api.apiView;
          return [cU.x.PUU(aU, 0, 0), cU.x.PUU(aU, 0, 1), cU.x.PUU(aU, 0, 2)]
        },
        look: UU => {
          const aU = pU();
          return !!aU && (aU.clientApi.turnCamera([UU[0], UU[1], UU[2]], 0), !0)
        },
        move: UU => {
          var aU;
          const EU = pU();
          return null !== (aU = null === EU || void 0 === EU ? void 0 : EU.padMove(UU.x, UU.y, UU.speed, UU.headingOffset, UU.padBits, 0)) && void 0 !== aU && aU
        },
        blockAt: (UU, aU, EU) => {
          const cU = pU();
          return cU ? cU.chunks.fH(UU, aU, EU) : null
        },
        roomPlayers: () => dU.f.ids().length,
        otherPlayerNames: () => {
          var UU;
          const aU = null === (UU = pU()) || void 0 === UU ? void 0 : UU.api.localId;
          return dU.f.ids().filter((UU => +UU !== aU)).map((UU => dU.f.getName(UU))).filter((UU => !!UU))
        },
        clientOption: UU => EU.e.values[UU],
        onTicks: UU => (0, XU.F)((pU => {
          pU > 0 && UU()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);