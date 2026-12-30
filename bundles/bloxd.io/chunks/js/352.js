export const id = 352;
export const ids = [352];
export const modules = {
  45166: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      f: () => nD,
      i: () => ID
    });
    var cD = aD(2775),
      mD = aD(1647),
      kD = aD(44781),
      TD = aD(44790),
      vD = aD(44804);
    const nD = new class {
      constructor() {
        this.members = new Map
      }
      apply(DD) {
        const ED = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const cD of DD.Tm) {
          let DD = this.members.get(cD.nm);
          if (DD || (DD = {
              name: null,
              settings: {}
            }, this.members.set(cD.nm, DD), ED.added.push(cD.nm)), null !== cD.sm && (DD.name = cD.sm), null !== cD.Im || cD.um.length > 0) {
            const aD = null === cD.Im ? {} : JSON.parse(cD.Im);
            Object.assign(DD.settings, aD);
            for (const ED of cD.um) delete DD.settings[ED], aD[ED] = void 0;
            ED.settingChanges.push({
              playerId: cD.nm,
              settings: aD
            })
          }
        }
        for (const cD of DD.ym) {
          const DD = this.members.get(cD);
          var aD;
          if (DD) this.members.delete(cD), ED.removed.push({
            playerId: cD,
            name: null !== (aD = DD.name) && void 0 !== aD ? aD : void 0
          })
        }
        return ED
      }
      has(DD) {
        return this.members.has(DD)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(DD) {
        var ED, aD;
        return null !== (ED = null === (aD = this.members.get(DD)) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : void 0
      }
      getSettings(DD) {
        var ED;
        return null === (ED = this.members.get(DD)) || void 0 === ED ? void 0 : ED.settings
      }
      getSetting(DD, ED) {
        var aD;
        return null === (aD = this.members.get(DD)) || void 0 === aD ? void 0 : aD.settings[ED]
      }
      clear() {
        this.members.clear()
      }
    };
    let sD = {};

    function ID(DD) {
      return sD[DD]
    }
    const uD = new mD.b;

    function yD(DD) {
      return uD.add(DD)
    }

    function SD(DD) {
      uD.callEach(DD, "a roster listener")
    }(0, vD.j)(kD.$, (DD => {
      const ED = (0, TD.f)(kD.$, DD);
      if (void 0 === ED) return;
      const aD = ED.Tm.some((DD => {
          let {
            nm: ED,
            sm: aD
          } = DD;
          return null !== aD && nD.has(ED) && nD.getName(ED) !== aD
        })),
        {
          added: mD,
          removed: vD,
          settingChanges: sD
        } = nD.apply(ED),
        ID = new Set;
      for (const cD of sD)
        for (const DD in cD.settings) ID.add(DD);
      const uD = aD || mD.length > 0 || vD.length > 0;
      (uD || ID.has("hideNameSeed")) && function() {
        const DD = new Map;
        for (const ED of nD.ids()) {
          const aD = nD.getName(ED),
            cD = nD.getSetting(ED, "hideNameSeed");
          void 0 !== aD && void 0 !== cD && null !== cD && DD.set(aD, cD)
        }
        cD.d.replaceAll(DD)
      }(), SD({
        kind: "roster",
        members: uD,
        settings: ID
      })
    })), (0, vD.j)(kD.P, (DD => {
      const ED = (0, TD.f)(kD.P, DD);
      if (void 0 !== ED) {
        for (const {
            oa: DD,
            La: aD,
            xa: cD
          }
          of ED) sD[DD] = {
          ...sD[DD],
          [aD]: cD
        };
        SD({
          kind: "cosmetics",
          updates: ED
        })
      }
    })), (0, vD.e)((() => {
      nD.clear(), sD = {}, cD.d.clear(), SD({
        kind: "reset",
        resume: !1
      })
    })), (0, vD.f)((() => {
      nD.clear(), SD({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56333: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      packetTapSource: () => yD
    });
    var cD = aD(2797),
      mD = aD(44745),
      kD = aD(8559),
      TD = aD(45166),
      vD = aD(42683),
      nD = aD(25),
      sD = (aD(1815), aD(43105), aD(8576));

    function ID(DD) {
      const ED = DD.host(),
        aD = [],
        cD = [NaN, NaN, NaN];
      let kD = Number.MAX_SAFE_INTEGER,
        TD = !1;
      if (null !== ED && void 0 !== ED && ED.isCoreRunning)
        if (ED.api.readPosition(ED.api.localId, cD)) {
          TD = ED.chunks.isLoaded(cD[0], cD[1], cD[2]);
          const DD = ED.api.apiView;
          kD = Math.max(Math.abs(mD.r.localVel(DD, 0, 0)), Math.abs(mD.r.localVel(DD, 0, 1)), Math.abs(mD.r.localVel(DD, 0, 2))), TD || aD.push("the player's chunk isn't stored")
        } else aD.push("the local player hasn't spawned");
      else aD.push("no game session");
      const vD = DD.header();
      let ID = !0;
      if (DD.rendererBound()) {
        var uD, yD;
        const DD = null !== (uD = null === vD || void 0 === vD ? void 0 : vD.firstView) && void 0 !== uD ? uD : sD.pb.NotYet,
          ED = null !== (yD = null === vD || void 0 === vD ? void 0 : vD.renderPending) && void 0 !== yD ? yD : 0;
        DD === sD.pb.NotYet && (ID = !1, aD.push("the first view hasn't drawn")), 0 !== ED && (ID = !1, aD.push(`${ED} renderer jobs pending`))
      }
      const SD = TD ? 0 : 1;
      return {
        gameState: nD.d.get("gameState"),
        playerChunkReady: TD,
        pendingChunks: SD,
        pendingByQueue: {
          playerChunk: SD
        },
        sceneReady: ID,
        notReady: aD,
        playerPosition: cD,
        playerSpeed: kD
      }
    }
    const uD = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function yD(DD) {
      const ED = () => {
          const DD = (0, vD.e)();
          return null !== DD && void 0 !== DD && DD.isCoreRunning ? DD : null
        },
        aD = [0, 0, 0];
      return {
        loadState: () => {
          const aD = ID({
              host: vD.e,
              ...DD
            }),
            cD = ED(),
            [kD, TD, nD] = aD.playerPosition;
          let sD = 0;
          if (cD && Number.isFinite(kD) && Number.isFinite(TD) && Number.isFinite(nD))
            for (const [DD, ED, vD] of uD) cD.chunks.isLoaded(kD + DD * mD.E, TD + ED * mD.E, nD + vD * mD.E) || sD++;
          else sD = 1;
          return {
            ...aD,
            pendingChunks: sD,
            pendingByQueue: {
              ...aD.pendingByQueue,
              toRequest: sD,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.header()) || void 0 === aD ? void 0 : aD.tickIndex) && void 0 !== ED ? ED : null
        },
        pose: () => {
          const DD = ED();
          if (null === DD || void 0 === DD || !DD.api.readPosition(DD.api.localId, aD)) return null;
          const cD = DD.api.apiView;
          return {
            p: [aD[0], aD[1], aD[2]],
            h: mD.r.heading(cD, 0),
            pi: mD.r.pitch(cD, 0)
          }
        },
        eye: () => {
          const DD = ED();
          if (!DD) return null;
          const aD = DD.api.apiView;
          return [mD.r.aED(aD, 0, 0), mD.r.aED(aD, 0, 1), mD.r.aED(aD, 0, 2)]
        },
        look: DD => {
          const aD = ED();
          return !!aD && (aD.clientApi.turnCamera([DD[0], DD[1], DD[2]], 0), !0)
        },
        move: DD => {
          var aD;
          const cD = ED();
          return null !== (aD = null === cD || void 0 === cD ? void 0 : cD.padMove(DD.x, DD.y, DD.speed, DD.headingOffset, DD.padBits, 0)) && void 0 !== aD && aD
        },
        blockAt: (DD, aD, cD) => {
          const mD = ED();
          return mD ? mD.chunks.Ln(DD, aD, cD) : null
        },
        roomPlayers: () => TD.f.ids().length,
        otherPlayerNames: () => {
          var DD;
          const aD = null === (DD = ED()) || void 0 === DD ? void 0 : DD.api.localId;
          return TD.f.ids().filter((DD => +DD !== aD)).map((DD => TD.f.getName(DD))).filter((DD => !!DD))
        },
        clientOption: DD => cD.e.values[DD],
        onTicks: DD => (0, kD.E)((ED => {
          ED > 0 && DD()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);