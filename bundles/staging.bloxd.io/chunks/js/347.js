export const id = 347;
export const ids = [347];
export const modules = {
  44857: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ,
      f: () => rZ,
      g: () => gZ
    });
    var aZ = QZ(2645),
      sZ = QZ(1610),
      GZ = QZ(44476),
      pZ = QZ(44481),
      yZ = QZ(44501);
    const rZ = new class {
      constructor() {
        this.members = new Map
      }
      apply(ZZ) {
        const fZ = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const aZ of ZZ.Ms) {
          let ZZ = this.members.get(aZ.Xs);
          if (ZZ || (ZZ = {
              name: null,
              settings: {}
            }, this.members.set(aZ.Xs, ZZ), fZ.added.push(aZ.Xs)), null !== aZ.ds && (ZZ.name = aZ.ds), null !== aZ.Es || aZ.Hs.length > 0) {
            const QZ = null === aZ.Es ? {} : JSON.parse(aZ.Es);
            Object.assign(ZZ.settings, QZ);
            for (const fZ of aZ.Hs) delete ZZ.settings[fZ], QZ[fZ] = void 0;
            fZ.settingChanges.push({
              playerId: aZ.Xs,
              settings: QZ
            })
          }
        }
        for (const aZ of ZZ.Ps) {
          const ZZ = this.members.get(aZ);
          var QZ;
          if (ZZ) this.members.delete(aZ), fZ.removed.push({
            playerId: aZ,
            name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
          })
        }
        return fZ
      }
      has(ZZ) {
        return this.members.has(ZZ)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ZZ) {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
      }
      getSettings(ZZ) {
        var fZ;
        return null === (fZ = this.members.get(ZZ)) || void 0 === fZ ? void 0 : fZ.settings
      }
      getSetting(ZZ, fZ) {
        var QZ;
        return null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.settings[fZ]
      }
      clear() {
        this.members.clear()
      }
    };
    let NZ = {};

    function gZ(ZZ) {
      return NZ[ZZ]
    }
    const IZ = new sZ.b;

    function CZ(ZZ) {
      return IZ.add(ZZ)
    }

    function KZ(ZZ) {
      IZ.callEach(ZZ, "a roster listener")
    }(0, yZ.n)(GZ.Z, (ZZ => {
      const fZ = (0, pZ.g)(GZ.Z, ZZ);
      if (void 0 === fZ) return;
      const QZ = fZ.Ms.some((ZZ => {
          let {
            Xs: fZ,
            ds: QZ
          } = ZZ;
          return null !== QZ && rZ.has(fZ) && rZ.getName(fZ) !== QZ
        })),
        {
          added: sZ,
          removed: yZ,
          settingChanges: NZ
        } = rZ.apply(fZ),
        gZ = new Set;
      for (const aZ of NZ)
        for (const ZZ in aZ.settings) gZ.add(ZZ);
      const IZ = QZ || sZ.length > 0 || yZ.length > 0;
      (IZ || gZ.has("hideNameSeed")) && function() {
        const ZZ = new Map;
        for (const fZ of rZ.ids()) {
          const QZ = rZ.getName(fZ),
            aZ = rZ.getSetting(fZ, "hideNameSeed");
          void 0 !== QZ && void 0 !== aZ && null !== aZ && ZZ.set(QZ, aZ)
        }
        aZ.b.replaceAll(ZZ)
      }(), KZ({
        kind: "roster",
        members: IZ,
        settings: gZ
      })
    })), (0, yZ.n)(GZ.L, (ZZ => {
      const fZ = (0, pZ.g)(GZ.L, ZZ);
      if (void 0 !== fZ) {
        for (const {
            nZ: ZZ,
            JZ: QZ,
            cZ: aZ
          }
          of fZ) NZ[ZZ] = {
          ...NZ[ZZ],
          [QZ]: aZ
        };
        KZ({
          kind: "cosmetics",
          updates: fZ
        })
      }
    })), (0, yZ.g)((() => {
      rZ.clear(), NZ = {}, aZ.b.clear(), KZ({
        kind: "reset",
        resume: !1
      })
    })), (0, yZ.k)((() => {
      rZ.clear(), KZ({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55948: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      packetTapSource: () => CZ
    });
    var aZ = QZ(2671),
      sZ = QZ(44456),
      GZ = QZ(8367),
      pZ = QZ(44857),
      yZ = QZ(42445),
      rZ = QZ(20),
      NZ = (QZ(1756), QZ(42878), QZ(8383));

    function gZ(ZZ) {
      const fZ = ZZ.host(),
        QZ = [],
        aZ = [NaN, NaN, NaN];
      let GZ = Number.MAX_SAFE_INTEGER,
        pZ = !1;
      if (null !== fZ && void 0 !== fZ && fZ.isCoreRunning)
        if (fZ.api.readPosition(fZ.api.localId, aZ)) {
          pZ = fZ.chunks.isLoaded(aZ[0], aZ[1], aZ[2]);
          const ZZ = fZ.api.apiView;
          GZ = Math.max(Math.abs(sZ.t.localVel(ZZ, 0, 0)), Math.abs(sZ.t.localVel(ZZ, 0, 1)), Math.abs(sZ.t.localVel(ZZ, 0, 2))), pZ || QZ.push("the player's chunk isn't stored")
        } else QZ.push("the local player hasn't spawned");
      else QZ.push("no game session");
      const yZ = ZZ.header();
      let gZ = !0;
      if (ZZ.rendererBound()) {
        var IZ, CZ;
        const ZZ = null !== (IZ = null === yZ || void 0 === yZ ? void 0 : yZ.firstView) && void 0 !== IZ ? IZ : NZ.yb.NotYet,
          fZ = null !== (CZ = null === yZ || void 0 === yZ ? void 0 : yZ.renderPending) && void 0 !== CZ ? CZ : 0;
        ZZ === NZ.yb.NotYet && (gZ = !1, QZ.push("the first view hasn't drawn")), 0 !== fZ && (gZ = !1, QZ.push(`${fZ} renderer jobs pending`))
      }
      const KZ = pZ ? 0 : 1;
      return {
        gameState: rZ.e.get("gameState"),
        playerChunkReady: pZ,
        pendingChunks: KZ,
        pendingByQueue: {
          playerChunk: KZ
        },
        sceneReady: gZ,
        notReady: QZ,
        playerPosition: aZ,
        playerSpeed: GZ
      }
    }
    const IZ = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function CZ(ZZ) {
      const fZ = () => {
          const ZZ = (0, yZ.h)();
          return null !== ZZ && void 0 !== ZZ && ZZ.isCoreRunning ? ZZ : null
        },
        QZ = [0, 0, 0];
      return {
        loadState: () => {
          const QZ = gZ({
              host: yZ.h,
              ...ZZ
            }),
            aZ = fZ(),
            [GZ, pZ, rZ] = QZ.playerPosition;
          let NZ = 0;
          if (aZ && Number.isFinite(GZ) && Number.isFinite(pZ) && Number.isFinite(rZ))
            for (const [ZZ, fZ, yZ] of IZ) aZ.chunks.isLoaded(GZ + ZZ * sZ.F, pZ + fZ * sZ.F, rZ + yZ * sZ.F) || NZ++;
          else NZ = 1;
          return {
            ...QZ,
            pendingChunks: NZ,
            pendingByQueue: {
              ...QZ.pendingByQueue,
              toRequest: NZ,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = ZZ.header()) || void 0 === QZ ? void 0 : QZ.tickIndex) && void 0 !== fZ ? fZ : null
        },
        pose: () => {
          const ZZ = fZ();
          if (null === ZZ || void 0 === ZZ || !ZZ.api.readPosition(ZZ.api.localId, QZ)) return null;
          const aZ = ZZ.api.apiView;
          return {
            p: [QZ[0], QZ[1], QZ[2]],
            h: sZ.t.heading(aZ, 0),
            pi: sZ.t.pitch(aZ, 0)
          }
        },
        eye: () => {
          const ZZ = fZ();
          if (!ZZ) return null;
          const QZ = ZZ.api.apiView;
          return [sZ.t.tZZ(QZ, 0, 0), sZ.t.tZZ(QZ, 0, 1), sZ.t.tZZ(QZ, 0, 2)]
        },
        look: ZZ => {
          const QZ = fZ();
          return !!QZ && (QZ.clientApi.turnCamera([ZZ[0], ZZ[1], ZZ[2]], 0), !0)
        },
        move: ZZ => {
          var QZ;
          const aZ = fZ();
          return null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.padMove(ZZ.x, ZZ.y, ZZ.speed, ZZ.headingOffset, ZZ.padBits, 0)) && void 0 !== QZ && QZ
        },
        blockAt: (ZZ, QZ, aZ) => {
          const sZ = fZ();
          return sZ ? sZ.chunks.ZI(ZZ, QZ, aZ) : null
        },
        roomPlayers: () => pZ.f.ids().length,
        otherPlayerNames: () => {
          var ZZ;
          const QZ = null === (ZZ = fZ()) || void 0 === ZZ ? void 0 : ZZ.api.localId;
          return pZ.f.ids().filter((ZZ => +ZZ !== QZ)).map((ZZ => pZ.f.getName(ZZ))).filter((ZZ => !!ZZ))
        },
        clientOption: ZZ => aZ.c.values[ZZ],
        onTicks: ZZ => (0, GZ.B)((fZ => {
          fZ > 0 && ZZ()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);