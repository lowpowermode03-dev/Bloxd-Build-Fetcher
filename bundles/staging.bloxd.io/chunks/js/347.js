export const id = 347;
export const ids = [347];
export const modules = {
  44317: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      h: () => Jk,
      i: () => Zk
    });
    var Qk = Gk(2581),
      hk = Gk(1544),
      ck = Gk(43995),
      xk = Gk(44002),
      Hk = Gk(44010);
    const Jk = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const mk = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Qk of kk.OQ) {
          let kk = this.members.get(Qk.KQ);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(Qk.KQ, kk), mk.added.push(Qk.KQ)), null !== Qk.bQ && (kk.name = Qk.bQ), null !== Qk.tQ || Qk.BQ.length > 0) {
            const Gk = null === Qk.tQ ? {} : JSON.parse(Qk.tQ);
            Object.assign(kk.settings, Gk);
            for (const mk of Qk.BQ) delete kk.settings[mk], Gk[mk] = void 0;
            mk.settingChanges.push({
              playerId: Qk.KQ,
              settings: Gk
            })
          }
        }
        for (const Qk of kk.NQ) {
          const kk = this.members.get(Qk);
          var Gk;
          if (kk) this.members.delete(Qk), mk.removed.push({
            playerId: Qk,
            name: null !== (Gk = kk.name) && void 0 !== Gk ? Gk : void 0
          })
        }
        return mk
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var mk, Gk;
        return null !== (mk = null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : void 0
      }
      getSettings(kk) {
        var mk;
        return null === (mk = this.members.get(kk)) || void 0 === mk ? void 0 : mk.settings
      }
      getSetting(kk, mk) {
        var Gk;
        return null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.settings[mk]
      }
      clear() {
        this.members.clear()
      }
    };
    let dk = {};

    function Zk(kk) {
      return dk[kk]
    }
    const jk = new hk.e;

    function Mk(kk) {
      return jk.add(kk)
    }

    function nk(kk) {
      jk.callEach(kk, "a roster listener")
    }(0, Hk.p)(ck.V, (kk => {
      const mk = (0, xk.d)(ck.V, kk);
      if (void 0 === mk) return;
      const Gk = mk.OQ.some((kk => {
          let {
            KQ: mk,
            bQ: Gk
          } = kk;
          return null !== Gk && Jk.has(mk) && Jk.getName(mk) !== Gk
        })),
        {
          added: hk,
          removed: Hk,
          settingChanges: dk
        } = Jk.apply(mk),
        Zk = new Set;
      for (const Qk of dk)
        for (const kk in Qk.settings) Zk.add(kk);
      const jk = Gk || hk.length > 0 || Hk.length > 0;
      (jk || Zk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const mk of Jk.ids()) {
          const Gk = Jk.getName(mk),
            Qk = Jk.getSetting(mk, "hideNameSeed");
          void 0 !== Gk && void 0 !== Qk && null !== Qk && kk.set(Gk, Qk)
        }
        Qk.d.replaceAll(kk)
      }(), nk({
        kind: "roster",
        members: jk,
        settings: Zk
      })
    })), (0, Hk.p)(ck.L, (kk => {
      const mk = (0, xk.d)(ck.L, kk);
      if (void 0 !== mk) {
        for (const {
            Wk: kk,
            Vk: Gk,
            zk: Qk
          }
          of mk) dk[kk] = {
          ...dk[kk],
          [Gk]: Qk
        };
        nk({
          kind: "cosmetics",
          updates: mk
        })
      }
    })), (0, Hk.h)((() => {
      Jk.clear(), dk = {}, Qk.d.clear(), nk({
        kind: "reset",
        resume: !1
      })
    })), (0, Hk.l)((() => {
      Jk.clear(), nk({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55372: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      packetTapSource: () => Mk
    });
    var Qk = Gk(2600),
      hk = Gk(43969),
      ck = Gk(7773),
      xk = Gk(44317),
      Hk = Gk(41787),
      Jk = Gk(19),
      dk = (Gk(1724), Gk(42333), Gk(7786));

    function Zk(kk) {
      const mk = kk.host(),
        Gk = [],
        Qk = [NaN, NaN, NaN];
      let ck = Number.MAX_SAFE_INTEGER,
        xk = !1;
      if (null !== mk && void 0 !== mk && mk.isCoreRunning)
        if (mk.api.readPosition(mk.api.localId, Qk)) {
          xk = mk.chunks.isLoaded(Qk[0], Qk[1], Qk[2]);
          const kk = mk.api.apiView;
          ck = Math.max(Math.abs(hk.r.localVel(kk, 0, 0)), Math.abs(hk.r.localVel(kk, 0, 1)), Math.abs(hk.r.localVel(kk, 0, 2))), xk || Gk.push("the player's chunk isn't stored")
        } else Gk.push("the local player hasn't spawned");
      else Gk.push("no game session");
      const Hk = kk.header();
      let Zk = !0;
      if (kk.rendererBound()) {
        var jk, Mk;
        const kk = null !== (jk = null === Hk || void 0 === Hk ? void 0 : Hk.firstView) && void 0 !== jk ? jk : dk.rb.NotYet,
          mk = null !== (Mk = null === Hk || void 0 === Hk ? void 0 : Hk.renderPending) && void 0 !== Mk ? Mk : 0;
        kk === dk.rb.NotYet && (Zk = !1, Gk.push("the first view hasn't drawn")), 0 !== mk && (Zk = !1, Gk.push(`${mk} renderer jobs pending`))
      }
      const nk = xk ? 0 : 1;
      return {
        gameState: Jk.b.get("gameState"),
        playerChunkReady: xk,
        pendingChunks: nk,
        pendingByQueue: {
          playerChunk: nk
        },
        sceneReady: Zk,
        notReady: Gk,
        playerPosition: Qk,
        playerSpeed: ck
      }
    }
    const jk = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Mk(kk) {
      const mk = () => {
          const kk = (0, Hk.i)();
          return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
        },
        Gk = [0, 0, 0];
      return {
        loadState: () => {
          const Gk = Zk({
              host: Hk.i,
              ...kk
            }),
            Qk = mk(),
            [ck, xk, Jk] = Gk.playerPosition;
          let dk = 0;
          if (Qk && Number.isFinite(ck) && Number.isFinite(xk) && Number.isFinite(Jk))
            for (const [kk, mk, Hk] of jk) Qk.chunks.isLoaded(ck + kk * hk.E, xk + mk * hk.E, Jk + Hk * hk.E) || dk++;
          else dk = 1;
          return {
            ...Gk,
            pendingChunks: dk,
            pendingByQueue: {
              ...Gk.pendingByQueue,
              toRequest: dk,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var mk, Gk;
          return null !== (mk = null === (Gk = kk.header()) || void 0 === Gk ? void 0 : Gk.tickIndex) && void 0 !== mk ? mk : null
        },
        pose: () => {
          const kk = mk();
          if (null === kk || void 0 === kk || !kk.api.readPosition(kk.api.localId, Gk)) return null;
          const Qk = kk.api.apiView;
          return {
            p: [Gk[0], Gk[1], Gk[2]],
            h: hk.r.heading(Qk, 0),
            pi: hk.r.pitch(Qk, 0)
          }
        },
        eye: () => {
          const kk = mk();
          if (!kk) return null;
          const Gk = kk.api.apiView;
          return [hk.r.emk(Gk, 0, 0), hk.r.emk(Gk, 0, 1), hk.r.emk(Gk, 0, 2)]
        },
        look: kk => {
          const Gk = mk();
          return !!Gk && (Gk.clientApi.turnCamera([kk[0], kk[1], kk[2]], 0), !0)
        },
        move: kk => {
          var Gk;
          const Qk = mk();
          return null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.padMove(kk.x, kk.y, kk.speed, kk.headingOffset, kk.padBits, 0)) && void 0 !== Gk && Gk
        },
        blockAt: (kk, Gk, Qk) => {
          const hk = mk();
          return hk ? hk.chunks.vH(kk, Gk, Qk) : null
        },
        roomPlayers: () => xk.h.ids().length,
        otherPlayerNames: () => {
          var kk;
          const Gk = null === (kk = mk()) || void 0 === kk ? void 0 : kk.api.localId;
          return xk.h.ids().filter((kk => +kk !== Gk)).map((kk => xk.h.getName(kk))).filter((kk => !!kk))
        },
        clientOption: kk => Qk.c.values[kk],
        onTicks: kk => (0, ck.B)((mk => {
          mk > 0 && kk()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);