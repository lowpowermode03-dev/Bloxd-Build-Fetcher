export const id = 350;
export const ids = [350];
export const modules = {
  44799: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      f: () => Zh,
      h: () => nh
    });
    var xh = Bh(2647),
      Vh = Bh(1587),
      kh = Bh(44411),
      Oh = Bh(44414),
      vh = Bh(44431);
    const Zh = new class {
      constructor() {
        this.members = new Map
      }
      apply(hh) {
        const bh = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const xh of hh.WO) {
          let hh = this.members.get(xh.HO);
          if (hh || (hh = {
              name: null,
              settings: {}
            }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
            const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
            Object.assign(hh.settings, Bh);
            for (const bh of xh.XO) delete hh.settings[bh], Bh[bh] = void 0;
            bh.settingChanges.push({
              playerId: xh.HO,
              settings: Bh
            })
          }
        }
        for (const xh of hh.KO) {
          const hh = this.members.get(xh);
          var Bh;
          if (hh) this.members.delete(xh), bh.removed.push({
            playerId: xh,
            name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
          })
        }
        return bh
      }
      has(hh) {
        return this.members.has(hh)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(hh) {
        var bh, Bh;
        return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
      }
      getSettings(hh) {
        var bh;
        return null === (bh = this.members.get(hh)) || void 0 === bh ? void 0 : bh.settings
      }
      getSetting(hh, bh) {
        var Bh;
        return null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.settings[bh]
      }
      clear() {
        this.members.clear()
      }
    };
    let Rh = {};

    function nh(hh) {
      return Rh[hh]
    }
    const oh = new Vh.b;

    function Wh(hh) {
      return oh.add(hh)
    }

    function Th(hh) {
      oh.callEach(hh, "a roster listener")
    }(0, vh.f)(kh.bb, (hh => {
      const bh = (0, Oh.c)(kh.bb, hh);
      if (void 0 === bh) return;
      const Bh = bh.WO.some((hh => {
          let {
            HO: bh,
            tO: Bh
          } = hh;
          return null !== Bh && Zh.has(bh) && Zh.getName(bh) !== Bh
        })),
        {
          added: Vh,
          removed: vh,
          settingChanges: Rh
        } = Zh.apply(bh),
        nh = new Set;
      for (const xh of Rh)
        for (const hh in xh.settings) nh.add(hh);
      const oh = Bh || Vh.length > 0 || vh.length > 0;
      (oh || nh.has("hideNameSeed")) && function() {
        const hh = new Map;
        for (const bh of Zh.ids()) {
          const Bh = Zh.getName(bh),
            xh = Zh.getSetting(bh, "hideNameSeed");
          void 0 !== Bh && void 0 !== xh && null !== xh && hh.set(Bh, xh)
        }
        xh.e.replaceAll(hh)
      }(), Th({
        kind: "roster",
        members: oh,
        settings: nh
      })
    })), (0, vh.f)(kh.N, (hh => {
      const bh = (0, Oh.c)(kh.N, hh);
      if (void 0 !== bh) {
        for (const {
            ZV: hh,
            RV: Bh,
            nV: xh
          }
          of bh) Rh[hh] = {
          ...Rh[hh],
          [Bh]: xh
        };
        Th({
          kind: "cosmetics",
          updates: bh
        })
      }
    })), (0, vh.d)((() => {
      Zh.clear(), Rh = {}, xh.e.clear(), Th({
        kind: "reset",
        resume: !1
      })
    })), (0, vh.e)((() => {
      Zh.clear(), Th({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56069: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      packetTapSource: () => Wh
    });
    var xh = Bh(2678),
      Vh = Bh(44382),
      kh = Bh(8378),
      Oh = Bh(44799),
      vh = Bh(42390),
      Zh = Bh(19),
      Rh = (Bh(1748), Bh(42815), Bh(8389));

    function nh(hh) {
      const bh = hh.host(),
        Bh = [],
        xh = [NaN, NaN, NaN];
      let kh = Number.MAX_SAFE_INTEGER,
        Oh = !1;
      if (null !== bh && void 0 !== bh && bh.isCoreRunning)
        if (bh.api.readPosition(bh.api.localId, xh)) {
          Oh = bh.chunks.isLoaded(xh[0], xh[1], xh[2]);
          const hh = bh.api.apiView;
          kh = Math.max(Math.abs(Vh.r.localVel(hh, 0, 0)), Math.abs(Vh.r.localVel(hh, 0, 1)), Math.abs(Vh.r.localVel(hh, 0, 2))), Oh || Bh.push("the player's chunk isn't stored")
        } else Bh.push("the local player hasn't spawned");
      else Bh.push("no game session");
      const vh = hh.header();
      let nh = !0;
      if (hh.rendererBound()) {
        var oh, Wh;
        const hh = null !== (oh = null === vh || void 0 === vh ? void 0 : vh.firstView) && void 0 !== oh ? oh : Rh.ob.NotYet,
          bh = null !== (Wh = null === vh || void 0 === vh ? void 0 : vh.renderPending) && void 0 !== Wh ? Wh : 0;
        hh === Rh.ob.NotYet && (nh = !1, Bh.push("the first view hasn't drawn")), 0 !== bh && (nh = !1, Bh.push(`${bh} renderer jobs pending`))
      }
      const Th = Oh ? 0 : 1;
      return {
        gameState: Zh.d.get("gameState"),
        playerChunkReady: Oh,
        pendingChunks: Th,
        pendingByQueue: {
          playerChunk: Th
        },
        sceneReady: nh,
        notReady: Bh,
        playerPosition: xh,
        playerSpeed: kh
      }
    }
    const oh = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Wh(hh) {
      const bh = () => {
          const hh = (0, vh.h)();
          return null !== hh && void 0 !== hh && hh.isCoreRunning ? hh : null
        },
        Bh = [0, 0, 0];
      return {
        loadState: () => {
          const Bh = nh({
              host: vh.h,
              ...hh
            }),
            xh = bh(),
            [kh, Oh, Zh] = Bh.playerPosition;
          let Rh = 0;
          if (xh && Number.isFinite(kh) && Number.isFinite(Oh) && Number.isFinite(Zh))
            for (const [hh, bh, vh] of oh) xh.chunks.isLoaded(kh + hh * Vh.w, Oh + bh * Vh.w, Zh + vh * Vh.w) || Rh++;
          else Rh = 1;
          return {
            ...Bh,
            pendingChunks: Rh,
            pendingByQueue: {
              ...Bh.pendingByQueue,
              toRequest: Rh,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.header()) || void 0 === Bh ? void 0 : Bh.tickIndex) && void 0 !== bh ? bh : null
        },
        pose: () => {
          const hh = bh();
          if (null === hh || void 0 === hh || !hh.api.readPosition(hh.api.localId, Bh)) return null;
          const xh = hh.api.apiView;
          return {
            p: [Bh[0], Bh[1], Bh[2]],
            h: Vh.r.heading(xh, 0),
            pi: Vh.r.pitch(xh, 0)
          }
        },
        eye: () => {
          const hh = bh();
          if (!hh) return null;
          const Bh = hh.api.apiView;
          return [Vh.r.Lbh(Bh, 0, 0), Vh.r.Lbh(Bh, 0, 1), Vh.r.Lbh(Bh, 0, 2)]
        },
        look: hh => {
          const Bh = bh();
          return !!Bh && (Bh.clientApi.turnCamera([hh[0], hh[1], hh[2]], 0), !0)
        },
        move: hh => {
          var Bh;
          const xh = bh();
          return null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.padMove(hh.x, hh.y, hh.speed, hh.headingOffset, hh.padBits, 0)) && void 0 !== Bh && Bh
        },
        blockAt: (hh, Bh, xh) => {
          const Vh = bh();
          return Vh ? Vh.chunks.iZ(hh, Bh, xh) : null
        },
        roomPlayers: () => Oh.f.ids().length,
        otherPlayerNames: () => {
          var hh;
          const Bh = null === (hh = bh()) || void 0 === hh ? void 0 : hh.api.localId;
          return Oh.f.ids().filter((hh => +hh !== Bh)).map((hh => Oh.f.getName(hh))).filter((hh => !!hh))
        },
        clientOption: hh => xh.c.values[hh],
        onTicks: hh => (0, kh.u)((bh => {
          bh > 0 && hh()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);