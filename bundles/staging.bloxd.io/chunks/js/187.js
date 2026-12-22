export const id = 187;
export const ids = [187];
export const modules = {
  10194: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      d: () => ZF
    });
    var EF = yF(1984),
      VF = yF(10176),
      UF = yF(10172);
    const ZF = {
      save: UF.h,
      remove: UF.f
    };

    function pF(FF, LF, yF) {
      return {
        getPage: (yF, VF) => EF.b.getMatchHistory(FF, LF, yF, VF),
        getReport: VF => EF.b.getMatchReport(FF, VF, yF ? null : LF),
        saver: yF && (0, VF.c)(FF.type) ? ZF : null
      }
    }
  },
  10166: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => fF,
      E: () => bF,
      I: () => MF,
      K: () => wF,
      N: () => tF,
      O: () => aF,
      e: () => eF,
      f: () => JF,
      i: () => RF,
      k: () => QF,
      o: () => GF,
      r: () => qF,
      t: () => vF,
      x: () => gF
    });
    var EF = yF(439),
      VF = yF(144),
      UF = yF(683),
      ZF = yF(10135),
      pF = yF(120),
      uF = yF(126),
      HF = yF(10128),
      NF = yF(10098),
      rF = yF(10116);
    const AF = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      CF = {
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

    function JF(FF) {
      const LF = null === FF.team ? void 0 : (0, EF.gb)(FF.team),
        yF = void 0 === LF ? null : (0, rF.d)(LF);
      return {
        result: FF.result,
        resultKey: null === FF.result ? null : AF[FF.result],
        teamColour: yF,
        teamName: null === yF ? null : FF.team,
        place: FF.left ? null : FF.place,
        kd: (UF = FF.kills, ZF = FF.deaths, null === UF || null === ZF ? null : {
          kills: UF,
          deaths: ZF,
          ratio: 0 === ZF ? 0 === UF ? "0.00" : null : (UF / ZF).toFixed(2)
        }),
        stats: FF.stats.flatMap((FF => {
          const LF = (0, VF.b)(CF, FF.key);
          return void 0 === LF ? [] : [{
            key: FF.key,
            value: FF.value,
            ...LF
          }]
        })),
        award: FF.award,
        potg: null !== FF.potgEntityId,
        saved: FF.saved,
        left: FF.left
      };
      var UF, ZF
    }

    function GF(FF) {
      return FF instanceof UF.d && 435 === FF.httpCode && (0, ZF.k)(FF.responseBody)
    }

    function eF(FF) {
      const LF = Math.max(0, Math.round(FF / 1e3)),
        yF = Math.floor(LF / 3600),
        EF = Math.floor(LF % 3600 / 60),
        VF = String(LF % 60).padStart(2, "0");
      return yF > 0 ? `${yF}:${String(EF).padStart(2,"0")}:${VF}` : `${EF}:${VF}`
    }

    function bF(FF, LF, yF) {
      return (0, EF.T)(FF, LF, yF)
    }

    function vF(FF) {
      var LF, yF;
      const EF = uF.b,
        UF = null !== (LF = (0, VF.b)(EF, FF)) && void 0 !== LF ? LF : (0, VF.b)(EF, FF.split("_")[0]);
      return null !== (yF = null === UF || void 0 === UF ? void 0 : UF.title) && void 0 !== yF ? yF : null
    }

    function QF(FF, LF, yF) {
      return !LF && FF + ZF.g < yF
    }

    function MF(FF, LF) {
      return null !== LF && void 0 !== LF ? LF : FF
    }

    function wF(FF, LF, yF) {
      var EF;
      const VF = null !== (EF = yF.saved.get(FF)) && void 0 !== EF ? EF : LF;
      return null !== VF && yF.removed.has(VF) ? null : VF
    }

    function aF(FF, LF) {
      const yF = wF(FF.key, FF.savedKey, LF),
        EF = null !== yF;
      return EF === FF.saved && yF === FF.savedKey ? FF : {
        ...FF,
        saved: EF,
        savedKey: yF
      }
    }

    function RF(FF) {
      var LF, yF;
      const EF = null === FF.ownerIndex ? void 0 : FF.br.players[FF.ownerIndex],
        VF = null === FF.viewerIndex || FF.viewerIndex === FF.ownerIndex ? void 0 : FF.br.players[FF.viewerIndex];
      return (0, NF.j)(FF.br, null !== (LF = null === EF || void 0 === EF ? void 0 : EF.id) && void 0 !== LF ? LF : null, null !== (yF = null === VF || void 0 === VF ? void 0 : VF.id) && void 0 !== yF ? yF : null)
    }

    function qF(FF) {
      return null !== FF.potg && null !== FF.potg.playerIndex && FF.potg.playerIndex === FF.viewerIndex
    }

    function gF(FF) {
      var LF, yF, EF, VF;
      const UF = null !== (LF = null === (yF = FF.potg) || void 0 === yF ? void 0 : yF.playerIndex) && void 0 !== LF ? LF : null;
      return null === UF ? null : null !== (EF = null === (VF = FF.br.players[UF]) || void 0 === VF ? void 0 : VF.name) && void 0 !== EF ? EF : null
    }

    function fF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const EF = (0, pF.e)(LF);
      return (0, HF.g)(EF, (0, HF.m)(FF, null === yF ? {
        from: "start"
      } : {
        from: "playOfTheGame",
        followEntityId: yF
      }))
    }

    function tF(FF) {
      return void 0 === FF.highlights || !0 === FF.savedMatchesHidden ? null : FF.highlights
    }
  },
  10176: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      d: () => UF
    });
    var EF = yF(1121);

    function VF(FF) {
      return null !== FF && FF !== EF.d.ANONYMOUS
    }

    function UF(FF) {
      switch (FF) {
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
  10172: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      d: () => rF,
      f: () => uF,
      h: () => pF,
      i: () => AF
    });
    var EF = yF(1984),
      VF = yF(1379),
      UF = yF(70),
      ZF = yF(1600);
    async function pF(FF) {
      try {
        return await EF.b.saveMatchHighlight(await VF.userContextManager.getCurrentUserContext(), FF)
      } catch (LF) {
        return console.warn("Couldn't save the match", LF), {
          error: "failed"
        }
      }
    }
    async function uF(FF) {
      try {
        return await EF.b.removeMatchHighlight(await VF.userContextManager.getCurrentUserContext(), FF), !0
      } catch (LF) {
        return console.warn("Couldn't remove the saved match", LF), !1
      }
    }
    const HF = new class {
      constructor(FF) {
        this.value = FF, this.listeners = new ZF.d
      }
      get() {
        return this.value
      }
      set(FF) {
        this.value = FF, this.listeners.forEach((FF => {
          FF()
        }))
      }
      subscribe(FF) {
        return this.listeners.add(FF)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function NF(FF, LF) {
      const {
        saved: yF,
        removed: EF,
        version: VF
      } = HF.get(), UF = new Set(EF);
      UF.delete(LF), HF.set({
        saved: new Map(yF).set(FF, LF),
        removed: UF,
        version: VF + 1
      })
    }

    function rF(FF) {
      const {
        saved: LF,
        removed: yF,
        version: EF
      } = HF.get();
      HF.set({
        saved: LF,
        removed: new Set(yF).add(FF),
        version: EF + 1
      })
    }

    function AF() {
      return function(FF) {
        const [LF, yF] = (0, UF.useState)((() => FF.get()));
        return (0, UF.useEffect)((() => {
          const LF = () => {
            yF((() => FF.get()))
          };
          return LF(), FF.subscribe(LF)
        }), [FF]), LF
      }(HF)
    }
  },
  10183: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      f: () => EF
    });
    const EF = 3,
      VF = 20
  },
  10084: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);