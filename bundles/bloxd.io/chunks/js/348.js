export const id = 348;
export const ids = [348];
export const modules = {
  44349: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      g: () => Yt,
      j: () => dt
    });
    var kt = Bt(2579),
      St = Bt(1588),
      Nt = Bt(44e3),
      gt = Bt(44005),
      Lt = Bt(44019);
    const Yt = new class {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const rt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kt of tt.qS) {
          let tt = this.members.get(kt.zS);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(kt.zS, tt), rt.added.push(kt.zS)), null !== kt.lS && (tt.name = kt.lS), null !== kt.oS || kt.eS.length > 0) {
            const Bt = null === kt.oS ? {} : JSON.parse(kt.oS);
            Object.assign(tt.settings, Bt);
            for (const rt of kt.eS) delete tt.settings[rt], Bt[rt] = void 0;
            rt.settingChanges.push({
              playerId: kt.zS,
              settings: Bt
            })
          }
        }
        for (const kt of tt.HS) {
          const tt = this.members.get(kt);
          var Bt;
          if (tt) this.members.delete(kt), rt.removed.push({
            playerId: kt,
            name: null !== (Bt = tt.name) && void 0 !== Bt ? Bt : void 0
          })
        }
        return rt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var rt, Bt;
        return null !== (rt = null === (Bt = this.members.get(tt)) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : void 0
      }
      getSettings(tt) {
        var rt;
        return null === (rt = this.members.get(tt)) || void 0 === rt ? void 0 : rt.settings
      }
      getSetting(tt, rt) {
        var Bt;
        return null === (Bt = this.members.get(tt)) || void 0 === Bt ? void 0 : Bt.settings[rt]
      }
      clear() {
        this.members.clear()
      }
    };
    let Dt = {};

    function dt(tt) {
      return Dt[tt]
    }
    const xt = new St.d;

    function nt(tt) {
      return xt.add(tt)
    }

    function Ut(tt) {
      xt.callEach(tt, "a roster listener")
    }(0, Lt.h)(Nt.eb, (tt => {
      const rt = (0, gt.e)(Nt.eb, tt);
      if (void 0 === rt) return;
      const Bt = rt.qS.some((tt => {
          let {
            zS: rt,
            lS: Bt
          } = tt;
          return null !== Bt && Yt.has(rt) && Yt.getName(rt) !== Bt
        })),
        {
          added: St,
          removed: Lt,
          settingChanges: Dt
        } = Yt.apply(rt),
        dt = new Set;
      for (const kt of Dt)
        for (const tt in kt.settings) dt.add(tt);
      const xt = Bt || St.length > 0 || Lt.length > 0;
      (xt || dt.has("hideNameSeed")) && function() {
        const tt = new Map;
        for (const rt of Yt.ids()) {
          const Bt = Yt.getName(rt),
            kt = Yt.getSetting(rt, "hideNameSeed");
          void 0 !== Bt && void 0 !== kt && null !== kt && tt.set(Bt, kt)
        }
        kt.c.replaceAll(tt)
      }(), Ut({
        kind: "roster",
        members: xt,
        settings: dt
      })
    })), (0, Lt.h)(Nt.T, (tt => {
      const rt = (0, gt.e)(Nt.T, tt);
      if (void 0 !== rt) {
        for (const {
            nB: tt,
            UB: Bt,
            iB: kt
          }
          of rt) Dt[tt] = {
          ...Dt[tt],
          [Bt]: kt
        };
        Ut({
          kind: "cosmetics",
          updates: rt
        })
      }
    })), (0, Lt.c)((() => {
      Yt.clear(), Dt = {}, kt.c.clear(), Ut({
        kind: "reset",
        resume: !1
      })
    })), (0, Lt.e)((() => {
      Yt.clear(), Ut({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55421: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      packetTapSource: () => nt
    });
    var kt = Bt(2600),
      St = Bt(43977),
      Nt = Bt(8079),
      gt = Bt(44349),
      Lt = Bt(41968),
      Yt = Bt(13),
      Dt = (Bt(1759), Bt(42423), Bt(8087));

    function dt(tt) {
      const rt = tt.host(),
        Bt = [],
        kt = [NaN, NaN, NaN];
      let Nt = Number.MAX_SAFE_INTEGER,
        gt = !1;
      if (null !== rt && void 0 !== rt && rt.isCoreRunning)
        if (rt.api.readPosition(rt.api.localId, kt)) {
          gt = rt.chunks.isLoaded(kt[0], kt[1], kt[2]);
          const tt = rt.api.apiView;
          Nt = Math.max(Math.abs(St.u.localVel(tt, 0, 0)), Math.abs(St.u.localVel(tt, 0, 1)), Math.abs(St.u.localVel(tt, 0, 2))), gt || Bt.push("the player's chunk isn't stored")
        } else Bt.push("the local player hasn't spawned");
      else Bt.push("no game session");
      const Lt = tt.header();
      let dt = !0;
      if (tt.rendererBound()) {
        var xt, nt;
        const tt = null !== (xt = null === Lt || void 0 === Lt ? void 0 : Lt.firstView) && void 0 !== xt ? xt : Dt.$.NotYet,
          rt = null !== (nt = null === Lt || void 0 === Lt ? void 0 : Lt.renderPending) && void 0 !== nt ? nt : 0;
        tt === Dt.$.NotYet && (dt = !1, Bt.push("the first view hasn't drawn")), 0 !== rt && (dt = !1, Bt.push(`${rt} renderer jobs pending`))
      }
      const Ut = gt ? 0 : 1;
      return {
        gameState: Yt.e.get("gameState"),
        playerChunkReady: gt,
        pendingChunks: Ut,
        pendingByQueue: {
          playerChunk: Ut
        },
        sceneReady: dt,
        notReady: Bt,
        playerPosition: kt,
        playerSpeed: Nt
      }
    }
    const xt = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function nt(tt) {
      const rt = () => {
          const tt = (0, Lt.l)();
          return null !== tt && void 0 !== tt && tt.isCoreRunning ? tt : null
        },
        Bt = [0, 0, 0];
      return {
        loadState: () => {
          const Bt = dt({
              host: Lt.l,
              ...tt
            }),
            kt = rt(),
            [Nt, gt, Yt] = Bt.playerPosition;
          let Dt = 0;
          if (kt && Number.isFinite(Nt) && Number.isFinite(gt) && Number.isFinite(Yt))
            for (const [tt, rt, Lt] of xt) kt.chunks.isLoaded(Nt + tt * St.C, gt + rt * St.C, Yt + Lt * St.C) || Dt++;
          else Dt = 1;
          return {
            ...Bt,
            pendingChunks: Dt,
            pendingByQueue: {
              ...Bt.pendingByQueue,
              toRequest: Dt,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var rt, Bt;
          return null !== (rt = null === (Bt = tt.header()) || void 0 === Bt ? void 0 : Bt.tickIndex) && void 0 !== rt ? rt : null
        },
        pose: () => {
          const tt = rt();
          if (null === tt || void 0 === tt || !tt.api.readPosition(tt.api.localId, Bt)) return null;
          const kt = tt.api.apiView;
          return {
            p: [Bt[0], Bt[1], Bt[2]],
            h: St.u.heading(kt, 0),
            pi: St.u.pitch(kt, 0)
          }
        },
        eye: () => {
          const tt = rt();
          if (!tt) return null;
          const Bt = tt.api.apiView;
          return [St.u.Rtt(Bt, 0, 0), St.u.Rtt(Bt, 0, 1), St.u.Rtt(Bt, 0, 2)]
        },
        look: tt => {
          const Bt = rt();
          return !!Bt && (Bt.clientApi.turnCamera([tt[0], tt[1], tt[2]], 0), !0)
        },
        move: tt => {
          var Bt;
          const kt = rt();
          return null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.padMove(tt.x, tt.y, tt.speed, tt.headingOffset, tt.padBits, 0)) && void 0 !== Bt && Bt
        },
        blockAt: (tt, Bt, kt) => {
          const St = rt();
          return St ? St.chunks.Id(tt, Bt, kt) : null
        },
        roomPlayers: () => gt.g.ids().length,
        otherPlayerNames: () => {
          var tt;
          const Bt = null === (tt = rt()) || void 0 === tt ? void 0 : tt.api.localId;
          return gt.g.ids().filter((tt => +tt !== Bt)).map((tt => gt.g.getName(tt))).filter((tt => !!tt))
        },
        clientOption: tt => kt.c.values[tt],
        onTicks: tt => (0, Nt.y)((rt => {
          rt > 0 && tt()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);