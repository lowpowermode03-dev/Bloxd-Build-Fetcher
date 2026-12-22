export const id = 187;
export const ids = [187];
export const modules = {
  10247: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      i: () => xk
    });
    var Qk = Gk(1958),
      hk = Gk(10220),
      ck = Gk(10216);
    const xk = {
      save: ck.k,
      remove: ck.h
    };

    function Hk(kk, mk, Gk) {
      return {
        getPage: (Gk, hk) => Qk.b.getMatchHistory(kk, mk, Gk, hk),
        getReport: hk => Qk.b.getMatchReport(kk, hk, Gk ? null : mk),
        saver: Gk && (0, hk.d)(kk.type) ? xk : null
      }
    }
  },
  10211: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => ik,
      B: () => Ik,
      D: () => gk,
      G: () => qk,
      H: () => Ck,
      J: () => Tk,
      L: () => Rk,
      e: () => Uk,
      h: () => ek,
      l: () => Pk,
      n: () => pk,
      o: () => Xk,
      s: () => Lk,
      w: () => lk
    });
    var Qk = Gk(450),
      hk = Gk(151),
      ck = Gk(730),
      xk = Gk(10177),
      Hk = Gk(128),
      Jk = Gk(131),
      dk = Gk(10163),
      Zk = Gk(10139),
      jk = Gk(10156);
    const Mk = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      nk = {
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

    function ek(kk) {
      const mk = null === kk.team ? void 0 : (0, Qk.fb)(kk.team),
        Gk = void 0 === mk ? null : (0, jk.c)(mk);
      return {
        result: kk.result,
        resultKey: null === kk.result ? null : Mk[kk.result],
        teamColour: Gk,
        teamName: null === Gk ? null : kk.team,
        place: kk.left ? null : kk.place,
        kd: (ck = kk.kills, xk = kk.deaths, null === ck || null === xk ? null : {
          kills: ck,
          deaths: xk,
          ratio: 0 === xk ? 0 === ck ? "0.00" : null : (ck / xk).toFixed(2)
        }),
        stats: kk.stats.flatMap((kk => {
          const mk = (0, hk.e)(nk, kk.key);
          return void 0 === mk ? [] : [{
            key: kk.key,
            value: kk.value,
            ...mk
          }]
        })),
        award: kk.award,
        potg: null !== kk.potgEntityId,
        saved: kk.saved,
        left: kk.left
      };
      var ck, xk
    }

    function Xk(kk) {
      return kk instanceof ck.b && 435 === kk.httpCode && (0, xk.i)(kk.responseBody)
    }

    function Uk(kk) {
      const mk = Math.max(0, Math.round(kk / 1e3)),
        Gk = Math.floor(mk / 3600),
        Qk = Math.floor(mk % 3600 / 60),
        hk = String(mk % 60).padStart(2, "0");
      return Gk > 0 ? `${Gk}:${String(Qk).padStart(2,"0")}:${hk}` : `${Qk}:${hk}`
    }

    function gk(kk, mk, Gk) {
      return (0, Qk.V)(kk, mk, Gk)
    }

    function lk(kk) {
      var mk, Gk;
      const Qk = Jk.e,
        ck = null !== (mk = (0, hk.e)(Qk, kk)) && void 0 !== mk ? mk : (0, hk.e)(Qk, kk.split("_")[0]);
      return null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.title) && void 0 !== Gk ? Gk : null
    }

    function pk(kk, mk, Gk) {
      return !mk && kk + xk.f < Gk
    }

    function qk(kk, mk) {
      return null !== mk && void 0 !== mk ? mk : kk
    }

    function Ck(kk, mk, Gk) {
      var Qk;
      const hk = null !== (Qk = Gk.saved.get(kk)) && void 0 !== Qk ? Qk : mk;
      return null !== hk && Gk.removed.has(hk) ? null : hk
    }

    function Rk(kk, mk) {
      const Gk = Ck(kk.key, kk.savedKey, mk),
        Qk = null !== Gk;
      return Qk === kk.saved && Gk === kk.savedKey ? kk : {
        ...kk,
        saved: Qk,
        savedKey: Gk
      }
    }

    function Pk(kk) {
      var mk, Gk;
      const Qk = null === kk.ownerIndex ? void 0 : kk.Ej.players[kk.ownerIndex],
        hk = null === kk.viewerIndex || kk.viewerIndex === kk.ownerIndex ? void 0 : kk.Ej.players[kk.viewerIndex];
      return (0, Zk.n)(kk.Ej, null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.id) && void 0 !== mk ? mk : null, null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.id) && void 0 !== Gk ? Gk : null)
    }

    function Lk(kk) {
      return null !== kk.potg && null !== kk.potg.playerIndex && kk.potg.playerIndex === kk.viewerIndex
    }

    function ik(kk) {
      var mk, Gk, Qk, hk;
      const ck = null !== (mk = null === (Gk = kk.potg) || void 0 === Gk ? void 0 : Gk.playerIndex) && void 0 !== mk ? mk : null;
      return null === ck ? null : null !== (Qk = null === (hk = kk.Ej.players[ck]) || void 0 === hk ? void 0 : hk.name) && void 0 !== Qk ? Qk : null
    }

    function Ik(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Qk = (0, Hk.b)(mk);
      return (0, dk.e)(Qk, (0, dk.m)(kk, null === Gk ? {
        from: "start"
      } : {
        from: "playOfTheGame",
        followEntityId: Gk
      }))
    }

    function Tk(kk) {
      return void 0 === kk.highlights || !0 === kk.savedMatchesHidden ? null : kk.highlights
    }
  },
  10220: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      f: () => ck
    });
    var Qk = Gk(1143);

    function hk(kk) {
      return null !== kk && kk !== Qk.e.ANONYMOUS
    }

    function ck(kk) {
      switch (kk) {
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
  10216: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      g: () => jk,
      h: () => Jk,
      k: () => Hk,
      l: () => Mk
    });
    var Qk = Gk(1958),
      hk = Gk(1362),
      ck = Gk(68),
      xk = Gk(1544);
    async function Hk(kk) {
      try {
        return await Qk.b.saveMatchHighlight(await hk.userContextManager.getCurrentUserContext(), kk)
      } catch (mk) {
        return console.warn("Couldn't save the match", mk), {
          error: "failed"
        }
      }
    }
    async function Jk(kk) {
      try {
        return await Qk.b.removeMatchHighlight(await hk.userContextManager.getCurrentUserContext(), kk), !0
      } catch (mk) {
        return console.warn("Couldn't remove the saved match", mk), !1
      }
    }
    const dk = new class {
      constructor(kk) {
        this.value = kk, this.listeners = new xk.e
      }
      get() {
        return this.value
      }
      set(kk) {
        this.value = kk, this.listeners.forEach((kk => {
          kk()
        }))
      }
      subscribe(kk) {
        return this.listeners.add(kk)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function Zk(kk, mk) {
      const {
        saved: Gk,
        removed: Qk,
        version: hk
      } = dk.get(), ck = new Set(Qk);
      ck.delete(mk), dk.set({
        saved: new Map(Gk).set(kk, mk),
        removed: ck,
        version: hk + 1
      })
    }

    function jk(kk) {
      const {
        saved: mk,
        removed: Gk,
        version: Qk
      } = dk.get();
      dk.set({
        saved: mk,
        removed: new Set(Gk).add(kk),
        version: Qk + 1
      })
    }

    function Mk() {
      return function(kk) {
        const [mk, Gk] = (0, ck.useState)((() => kk.get()));
        return (0, ck.useEffect)((() => {
          const mk = () => {
            Gk((() => kk.get()))
          };
          return mk(), kk.subscribe(mk)
        }), [kk]), mk
      }(dk)
    }
  },
  10236: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      g: () => Qk
    });
    const Qk = 3,
      hk = 20
  },
  10118: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);