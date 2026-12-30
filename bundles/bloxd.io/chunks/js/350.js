export const id = 350;
export const ids = [350];
export const modules = {
  44852: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      g: () => Ww,
      h: () => Cw
    });
    var sw = xw(2831),
      Kw = xw(1691),
      ow = xw(44466),
      vw = xw(44471),
      Ow = xw(44487);
    const Ww = new class {
      constructor() {
        this.members = new Map
      }
      apply(ww) {
        const dw = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const sw of ww.av) {
          let ww = this.members.get(sw.Av);
          if (ww || (ww = {
              name: null,
              settings: {}
            }, this.members.set(sw.Av, ww), dw.added.push(sw.Av)), null !== sw.jv && (ww.name = sw.jv), null !== sw.hv || sw.qv.length > 0) {
            const xw = null === sw.hv ? {} : JSON.parse(sw.hv);
            Object.assign(ww.settings, xw);
            for (const dw of sw.qv) delete ww.settings[dw], xw[dw] = void 0;
            dw.settingChanges.push({
              playerId: sw.Av,
              settings: xw
            })
          }
        }
        for (const sw of ww.uv) {
          const ww = this.members.get(sw);
          var xw;
          if (ww) this.members.delete(sw), dw.removed.push({
            playerId: sw,
            name: null !== (xw = ww.name) && void 0 !== xw ? xw : void 0
          })
        }
        return dw
      }
      has(ww) {
        return this.members.has(ww)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ww) {
        var dw, xw;
        return null !== (dw = null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : void 0
      }
      getSettings(ww) {
        var dw;
        return null === (dw = this.members.get(ww)) || void 0 === dw ? void 0 : dw.settings
      }
      getSetting(ww, dw) {
        var xw;
        return null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.settings[dw]
      }
      clear() {
        this.members.clear()
      }
    };
    let Sw = {};

    function Cw(ww) {
      return Sw[ww]
    }
    const Hw = new Kw.e;

    function bw(ww) {
      return Hw.add(ww)
    }

    function mw(ww) {
      Hw.callEach(ww, "a roster listener")
    }(0, Ow.l)(ow.Z, (ww => {
      const dw = (0, vw.d)(ow.Z, ww);
      if (void 0 === dw) return;
      const xw = dw.av.some((ww => {
          let {
            Av: dw,
            jv: xw
          } = ww;
          return null !== xw && Ww.has(dw) && Ww.getName(dw) !== xw
        })),
        {
          added: Kw,
          removed: Ow,
          settingChanges: Sw
        } = Ww.apply(dw),
        Cw = new Set;
      for (const sw of Sw)
        for (const ww in sw.settings) Cw.add(ww);
      const Hw = xw || Kw.length > 0 || Ow.length > 0;
      (Hw || Cw.has("hideNameSeed")) && function() {
        const ww = new Map;
        for (const dw of Ww.ids()) {
          const xw = Ww.getName(dw),
            sw = Ww.getSetting(dw, "hideNameSeed");
          void 0 !== xw && void 0 !== sw && null !== sw && ww.set(xw, sw)
        }
        sw.d.replaceAll(ww)
      }(), mw({
        kind: "roster",
        members: Hw,
        settings: Cw
      })
    })), (0, Ow.l)(ow.K, (ww => {
      const dw = (0, vw.d)(ow.K, ww);
      if (void 0 !== dw) {
        for (const {
            MK: ww,
            nK: xw,
            VK: sw
          }
          of dw) Sw[ww] = {
          ...Sw[ww],
          [xw]: sw
        };
        mw({
          kind: "cosmetics",
          updates: dw
        })
      }
    })), (0, Ow.h)((() => {
      Ww.clear(), Sw = {}, sw.d.clear(), mw({
        kind: "reset",
        resume: !1
      })
    })), (0, Ow.j)((() => {
      Ww.clear(), mw({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55950: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      packetTapSource: () => bw
    });
    var sw = xw(2849),
      Kw = xw(44435),
      ow = xw(8507),
      vw = xw(44852),
      Ow = xw(42468),
      Ww = xw(14),
      Sw = (xw(1847), xw(42862), xw(8524));

    function Cw(ww) {
      const dw = ww.host(),
        xw = [],
        sw = [NaN, NaN, NaN];
      let ow = Number.MAX_SAFE_INTEGER,
        vw = !1;
      if (null !== dw && void 0 !== dw && dw.isCoreRunning)
        if (dw.api.readPosition(dw.api.localId, sw)) {
          vw = dw.chunks.isLoaded(sw[0], sw[1], sw[2]);
          const ww = dw.api.apiView;
          ow = Math.max(Math.abs(Kw.u.localVel(ww, 0, 0)), Math.abs(Kw.u.localVel(ww, 0, 1)), Math.abs(Kw.u.localVel(ww, 0, 2))), vw || xw.push("the player's chunk isn't stored")
        } else xw.push("the local player hasn't spawned");
      else xw.push("no game session");
      const Ow = ww.header();
      let Cw = !0;
      if (ww.rendererBound()) {
        var Hw, bw;
        const ww = null !== (Hw = null === Ow || void 0 === Ow ? void 0 : Ow.firstView) && void 0 !== Hw ? Hw : Sw.pb.NotYet,
          dw = null !== (bw = null === Ow || void 0 === Ow ? void 0 : Ow.renderPending) && void 0 !== bw ? bw : 0;
        ww === Sw.pb.NotYet && (Cw = !1, xw.push("the first view hasn't drawn")), 0 !== dw && (Cw = !1, xw.push(`${dw} renderer jobs pending`))
      }
      const mw = vw ? 0 : 1;
      return {
        gameState: Ww.c.get("gameState"),
        playerChunkReady: vw,
        pendingChunks: mw,
        pendingByQueue: {
          playerChunk: mw
        },
        sceneReady: Cw,
        notReady: xw,
        playerPosition: sw,
        playerSpeed: ow
      }
    }
    const Hw = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bw(ww) {
      const dw = () => {
          const ww = (0, Ow.i)();
          return null !== ww && void 0 !== ww && ww.isCoreRunning ? ww : null
        },
        xw = [0, 0, 0];
      return {
        loadState: () => {
          const xw = Cw({
              host: Ow.i,
              ...ww
            }),
            sw = dw(),
            [ow, vw, Ww] = xw.playerPosition;
          let Sw = 0;
          if (sw && Number.isFinite(ow) && Number.isFinite(vw) && Number.isFinite(Ww))
            for (const [ww, dw, Ow] of Hw) sw.chunks.isLoaded(ow + ww * Kw.H, vw + dw * Kw.H, Ww + Ow * Kw.H) || Sw++;
          else Sw = 1;
          return {
            ...xw,
            pendingChunks: Sw,
            pendingByQueue: {
              ...xw.pendingByQueue,
              toRequest: Sw,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.header()) || void 0 === xw ? void 0 : xw.tickIndex) && void 0 !== dw ? dw : null
        },
        pose: () => {
          const ww = dw();
          if (null === ww || void 0 === ww || !ww.api.readPosition(ww.api.localId, xw)) return null;
          const sw = ww.api.apiView;
          return {
            p: [xw[0], xw[1], xw[2]],
            h: Kw.u.heading(sw, 0),
            pi: Kw.u.pitch(sw, 0)
          }
        },
        eye: () => {
          const ww = dw();
          if (!ww) return null;
          const xw = ww.api.apiView;
          return [Kw.u.Vdw(xw, 0, 0), Kw.u.Vdw(xw, 0, 1), Kw.u.Vdw(xw, 0, 2)]
        },
        look: ww => {
          const xw = dw();
          return !!xw && (xw.clientApi.turnCamera([ww[0], ww[1], ww[2]], 0), !0)
        },
        move: ww => {
          var xw;
          const sw = dw();
          return null !== (xw = null === sw || void 0 === sw ? void 0 : sw.padMove(ww.x, ww.y, ww.speed, ww.headingOffset, ww.padBits, 0)) && void 0 !== xw && xw
        },
        blockAt: (ww, xw, sw) => {
          const Kw = dw();
          return Kw ? Kw.chunks.eW(ww, xw, sw) : null
        },
        roomPlayers: () => vw.g.ids().length,
        otherPlayerNames: () => {
          var ww;
          const xw = null === (ww = dw()) || void 0 === ww ? void 0 : ww.api.localId;
          return vw.g.ids().filter((ww => +ww !== xw)).map((ww => vw.g.getName(ww))).filter((ww => !!ww))
        },
        clientOption: ww => sw.c.values[ww],
        onTicks: ww => (0, ow.C)((dw => {
          dw > 0 && ww()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);