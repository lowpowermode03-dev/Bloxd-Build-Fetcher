export const id = 190;
export const ids = [190];
export const modules = {
  10510: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Dt,
      g: () => Lt
    });
    var kt = Bt(1960),
      St = Bt(10477),
      Nt = Bt(10488),
      gt = Bt(10480);
    const Lt = {
      save: gt.k,
      remove: gt.g
    };

    function Yt(tt) {
      const rt = new Error(`Social answered with no ${tt}`);
      return console.error(rt), rt
    }

    function Dt(tt, rt, Bt) {
      return {
        async getPage(Bt, Nt) {
          const gt = await kt.e.getMatchHistory(tt, rt, Bt, Nt);
          if (!(0, St.k)(gt)) throw Yt("match history page");
          return gt
        },
        async getReport(Nt) {
          const gt = await kt.e.getMatchReport(tt, Nt, Bt ? null : rt);
          if (!(0, St.q)(gt)) throw Yt("match report");
          return gt
        },
        saver: Bt && (0, Nt.b)(tt.type) ? Lt : null
      }
    }
  },
  10477: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => mt,
      C: () => bt,
      E: () => yt,
      H: () => Zt,
      J: () => wt,
      M: () => ht,
      O: () => Ft,
      R: () => Ot,
      c: () => Kt,
      d: () => Mt,
      g: () => jt,
      k: () => it,
      o: () => Qt,
      p: () => ft,
      q: () => Wt,
      t: () => ct,
      w: () => Xt,
      z: () => Pt
    });
    var kt = Bt(155),
      St = Bt(147),
      Nt = Bt(459),
      gt = Bt(10437),
      Lt = Bt(131),
      Yt = Bt(136),
      Dt = Bt(10426),
      dt = Bt(10406),
      xt = Bt(10414);
    const nt = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      Ut = {
        finalKills: {
          icon: "skull",
          labelKey: "postMatch:finalKills",
          shortLabelKey: "matchHistory:finalsShort"
        },
        bedKills: {
          icon: "bed",
          labelKey: "postMatch:bedsBroken",
          shortLabelKey: "matchHistory:bedsShort"
        }
      };

    function Mt(tt) {
      const rt = null === tt.team ? void 0 : (0, kt.bb)(tt.team),
        Bt = void 0 === rt ? null : (0, xt.e)(rt);
      return {
        result: tt.result,
        resultKey: null === tt.result ? null : nt[tt.result],
        teamColour: Bt,
        teamName: null === Bt ? null : tt.team,
        place: tt.left ? null : tt.place,
        kd: (Nt = tt.kills, gt = tt.deaths, null === Nt || null === gt ? null : {
          kills: Nt,
          deaths: gt,
          ratio: 0 === gt ? 0 === Nt ? "0.00" : null : (Nt / gt).toFixed(2)
        }),
        stats: tt.stats.flatMap((tt => {
          const rt = (0, St.c)(Ut, tt.key);
          return void 0 === rt ? [] : [{
            key: tt.key,
            value: tt.value,
            ...rt
          }]
        })),
        award: tt.award,
        potg: null !== tt.potgEntityId,
        saved: tt.saved,
        left: tt.left
      };
      var Nt, gt
    }

    function it(tt) {
      return Array.isArray(null === tt || void 0 === tt ? void 0 : tt.entries)
    }

    function Wt(tt) {
      const rt = tt,
        Bt = null === rt || void 0 === rt ? void 0 : rt.report;
      return void 0 !== (null === rt || void 0 === rt ? void 0 : rt.potg) && [null === Bt || void 0 === Bt ? void 0 : Bt.players, null === Bt || void 0 === Bt ? void 0 : Bt.winnerIndices, null === Bt || void 0 === Bt ? void 0 : Bt.svpIndices, null === Bt || void 0 === Bt ? void 0 : Bt.columns, null === Bt || void 0 === Bt ? void 0 : Bt.advanced].every((tt => Array.isArray(tt)))
    }

    function ft(tt) {
      return tt instanceof Nt.c && 435 === tt.httpCode && (0, gt.f)(tt.responseBody)
    }

    function Kt(tt) {
      const rt = Math.max(0, Math.round(tt / 1e3)),
        Bt = Math.floor(rt / 3600),
        kt = Math.floor(rt % 3600 / 60),
        St = String(rt % 60).padStart(2, "0");
      return Bt > 0 ? `${Bt}:${String(kt).padStart(2,"0")}:${St}` : `${kt}:${St}`
    }

    function Zt(tt, rt, Bt) {
      return (0, kt.O)(tt, rt, Bt)
    }

    function Xt(tt) {
      var rt, Bt;
      const kt = Yt.d,
        Nt = null !== (rt = (0, St.c)(kt, tt)) && void 0 !== rt ? rt : (0, St.c)(kt, tt.split("_")[0]);
      return null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.title) && void 0 !== Bt ? Bt : null
    }

    function Qt(tt, rt, Bt) {
      return !rt && tt + gt.e < Bt
    }

    function wt(tt, rt) {
      return null !== rt && void 0 !== rt ? rt : tt
    }

    function ht(tt, rt, Bt) {
      var kt;
      const St = null !== (kt = Bt.saved.get(tt)) && void 0 !== kt ? kt : rt;
      return null !== St && Bt.removed.has(St) ? null : St
    }

    function Ot(tt, rt) {
      const Bt = ht(tt.key, tt.savedKey, rt),
        kt = null !== Bt;
      return kt === tt.saved && Bt === tt.savedKey ? tt : {
        ...tt,
        saved: kt,
        savedKey: Bt
      }
    }

    function jt(tt) {
      var rt;
      const Bt = null === tt.viewerIndex || tt.viewerIndex === tt.ownerIndex ? void 0 : tt.report.players[tt.viewerIndex];
      return (0, dt.m)(tt.report, Pt(tt), null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : null)
    }

    function Pt(tt) {
      var rt, Bt;
      return null === tt.ownerIndex ? null : null !== (rt = null === (Bt = tt.report.players[tt.ownerIndex]) || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : null
    }

    function ct(tt) {
      return null !== tt.potg && null !== tt.potg.playerIndex && tt.potg.playerIndex === tt.viewerIndex
    }

    function bt(tt) {
      var rt, Bt, kt, St;
      const Nt = null !== (rt = null === (Bt = tt.potg) || void 0 === Bt ? void 0 : Bt.playerIndex) && void 0 !== rt ? rt : null;
      return null === Nt ? null : null !== (kt = null === (St = tt.report.players[Nt]) || void 0 === St ? void 0 : St.name) && void 0 !== kt ? kt : null
    }

    function mt(tt) {
      var rt;
      return null === tt.potg ? null : null !== (rt = Reflect.get(tt.potg, "entityId")) && void 0 !== rt ? rt : null
    }

    function yt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, Dt.f)((0, Lt.c)(rt), (0, Dt.l)(tt, Bt))
    }

    function Ft(tt) {
      return void 0 === tt.highlights || !0 === tt.savedMatchesHidden ? null : tt.highlights
    }
  },
  10488: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      d: () => Nt
    });
    var kt = Bt(1156);

    function St(tt) {
      return null !== tt && tt !== kt.c.ANONYMOUS
    }

    function Nt(tt) {
      switch (tt) {
        case "saved":
          return {
            saved: !0, disabled: !0, loading: !1, note: null
          };
        case "saving":
          return {
            saved: !1, disabled: !1, loading: !0, note: null
          };
        case "full":
          return {
            saved: !1, disabled: !1, loading: !1, note: {
              key: "matchHistory:savedFull"
            }
          };
        case "notKept":
          return {
            saved: !1, disabled: !0, loading: !1, note: {
              key: "matchHistory:saveNotKept"
            }
          };
        case "dailyLimit":
          return {
            saved: !1, disabled: !0, loading: !1, note: {
              key: "matchHistory:saveDailyLimit"
            }
          };
        case "failed":
          return {
            saved: !1, disabled: !1, loading: !1, note: {
              key: "matchHistory:saveFailed"
            }
          };
        case "idle":
          return {
            saved: !1, disabled: !1, loading: !1, note: null
          }
      }
    }
  },
  10480: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      e: () => xt,
      g: () => Yt,
      k: () => Lt,
      l: () => nt
    });
    var kt = Bt(1960),
      St = Bt(1375),
      Nt = Bt(69),
      gt = Bt(1588);
    async function Lt(tt) {
      try {
        return await kt.e.saveMatchHighlight(await St.userContextManager.getCurrentUserContext(), tt)
      } catch (rt) {
        return console.warn("Couldn't save the match", rt), {
          error: "failed"
        }
      }
    }
    async function Yt(tt) {
      try {
        return await kt.e.removeMatchHighlight(await St.userContextManager.getCurrentUserContext(), tt), !0
      } catch (rt) {
        return console.warn("Couldn't remove the saved match", rt), !1
      }
    }
    const Dt = new class {
      constructor(tt) {
        this.value = tt, this.listeners = new gt.d
      }
      get() {
        return this.value
      }
      set(tt) {
        this.value = tt, this.listeners.forEach((tt => {
          tt()
        }))
      }
      subscribe(tt) {
        return this.listeners.add(tt)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function dt(tt, rt) {
      const {
        saved: Bt,
        removed: kt,
        version: St
      } = Dt.get(), Nt = new Set(kt);
      Nt.delete(rt), Dt.set({
        saved: new Map(Bt).set(tt, rt),
        removed: Nt,
        version: St + 1
      })
    }

    function xt(tt) {
      const {
        saved: rt,
        removed: Bt,
        version: kt
      } = Dt.get();
      Dt.set({
        saved: rt,
        removed: new Set(Bt).add(tt),
        version: kt + 1
      })
    }

    function nt() {
      return function(tt) {
        const [rt, Bt] = (0, Nt.useState)((() => tt.get()));
        return (0, Nt.useEffect)((() => {
          const rt = () => {
            Bt((() => tt.get()))
          };
          return rt(), tt.subscribe(rt)
        }), [tt]), rt
      }(Dt)
    }
  },
  10501: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      f: () => kt
    });
    const kt = 3,
      St = 20
  },
  10388: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);