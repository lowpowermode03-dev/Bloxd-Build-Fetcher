export const id = 187;
export const ids = [187];
export const modules = {
  10009: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      h: () => SI
    });
    var AI = eI(1905),
      XI = eI(9974),
      aI = eI(9985),
      KI = eI(9979);
    const SI = {
      save: KI.m,
      remove: KI.j
    };

    function fI(II, LI, eI) {
      return {
        async getPage(eI, aI) {
          const KI = await AI.b.getMatchHistory(II, LI, eI, aI);
          if (!(0, XI.k)(KI)) throw new Error("Social answered with no match history page");
          return KI
        },
        async getReport(aI) {
          const KI = await AI.b.getMatchReport(II, aI, eI ? null : LI);
          if (!(0, XI.r)(KI)) throw new Error("Social answered with no match report");
          return KI
        },
        saver: eI && (0, aI.c)(II.type) ? SI : null
      }
    }
  },
  9974: (II, LI, eI) => {
    eI.d(LI, {
      C: () => wI,
      D: () => nI,
      H: () => mI,
      c: () => hI,
      g: () => vI,
      j: () => UI,
      k: () => cI,
      n: () => dI,
      p: () => BI,
      r: () => JI,
      s: () => sI,
      t: () => zI,
      u: () => FI,
      v: () => WI,
      x: () => lI,
      y: () => pI,
      z: () => CI
    });
    var AI = eI(441),
      XI = eI(162),
      aI = eI(707),
      KI = eI(9947),
      SI = eI(139),
      fI = eI(146),
      GI = eI(9930),
      uI = eI(9911),
      yI = eI(9924);
    const TI = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      HI = {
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

    function vI(II) {
      const LI = null === II.team ? void 0 : (0, AI.jb)(II.team),
        eI = void 0 === LI ? null : (0, yI.c)(LI);
      return {
        result: II.result,
        resultKey: null === II.result ? null : TI[II.result],
        teamColour: eI,
        teamName: null === eI ? null : II.team,
        place: II.left ? null : II.place,
        kd: (aI = II.kills, KI = II.deaths, null === aI || null === KI ? null : {
          kills: aI,
          deaths: KI,
          ratio: 0 === KI ? 0 === aI ? "0.00" : null : (aI / KI).toFixed(2)
        }),
        stats: II.stats.flatMap((II => {
          const LI = (0, XI.b)(HI, II.key);
          return void 0 === LI ? [] : [{
            key: II.key,
            value: II.value,
            ...LI
          }]
        })),
        award: II.award,
        potg: null !== II.potgEntityId,
        saved: II.saved,
        left: II.left
      };
      var aI, KI
    }

    function cI(II) {
      return Array.isArray(null === II || void 0 === II ? void 0 : II.entries)
    }

    function JI(II) {
      const LI = II,
        eI = null === LI || void 0 === LI ? void 0 : LI.report;
      return void 0 !== (null === LI || void 0 === LI ? void 0 : LI.potg) && [null === eI || void 0 === eI ? void 0 : eI.players, null === eI || void 0 === eI ? void 0 : eI.winnerIndices, null === eI || void 0 === eI ? void 0 : eI.svpIndices, null === eI || void 0 === eI ? void 0 : eI.columns, null === eI || void 0 === eI ? void 0 : eI.advanced].every((II => Array.isArray(II)))
    }

    function BI(II) {
      return II instanceof aI.d && 435 === II.httpCode && (0, KI.i)(II.responseBody)
    }

    function hI(II) {
      const LI = Math.max(0, Math.round(II / 1e3)),
        eI = Math.floor(LI / 3600),
        AI = Math.floor(LI % 3600 / 60),
        XI = String(LI % 60).padStart(2, "0");
      return eI > 0 ? `${eI}:${String(AI).padStart(2,"0")}:${XI}` : `${AI}:${XI}`
    }

    function pI(II, LI, eI) {
      return (0, AI.Y)(II, LI, eI)
    }

    function zI(II) {
      var LI, eI;
      const AI = fI.d,
        aI = null !== (LI = (0, XI.b)(AI, II)) && void 0 !== LI ? LI : (0, XI.b)(AI, II.split("_")[0]);
      return null !== (eI = null === aI || void 0 === aI ? void 0 : aI.title) && void 0 !== eI ? eI : null
    }

    function dI(II, LI, eI) {
      return !LI && II + KI.e < eI
    }

    function CI(II, LI) {
      return null !== LI && void 0 !== LI ? LI : II
    }

    function wI(II, LI, eI) {
      var AI;
      const XI = null !== (AI = eI.saved.get(II)) && void 0 !== AI ? AI : LI;
      return null !== XI && eI.removed.has(XI) ? null : XI
    }

    function mI(II, LI) {
      const eI = wI(II.key, II.savedKey, LI),
        AI = null !== eI;
      return AI === II.saved && eI === II.savedKey ? II : {
        ...II,
        saved: AI,
        savedKey: eI
      }
    }

    function UI(II) {
      var LI, eI;
      const AI = null === II.ownerIndex ? void 0 : II.report.players[II.ownerIndex],
        XI = null === II.viewerIndex || II.viewerIndex === II.ownerIndex ? void 0 : II.report.players[II.viewerIndex];
      return (0, uI.l)(II.report, null !== (LI = null === AI || void 0 === AI ? void 0 : AI.id) && void 0 !== LI ? LI : null, null !== (eI = null === XI || void 0 === XI ? void 0 : XI.id) && void 0 !== eI ? eI : null)
    }

    function sI(II) {
      return null !== II.potg && null !== II.potg.playerIndex && II.potg.playerIndex === II.viewerIndex
    }

    function WI(II) {
      var LI, eI, AI, XI;
      const aI = null !== (LI = null === (eI = II.potg) || void 0 === eI ? void 0 : eI.playerIndex) && void 0 !== LI ? LI : null;
      return null === aI ? null : null !== (AI = null === (XI = II.report.players[aI]) || void 0 === XI ? void 0 : XI.name) && void 0 !== AI ? AI : null
    }

    function FI(II) {
      var LI;
      return null === II.potg ? null : null !== (LI = Reflect.get(II.potg, "entityId")) && void 0 !== LI ? LI : null
    }

    function lI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AI = (0, SI.d)(LI);
      return (0, GI.f)(AI, (0, GI.h)(II, null === eI ? {
        from: "start"
      } : {
        from: "playOfTheGame",
        followEntityId: eI
      }))
    }

    function nI(II) {
      return void 0 === II.highlights || !0 === II.savedMatchesHidden ? null : II.highlights
    }
  },
  9985: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => aI
    });
    var AI = eI(1160);

    function XI(II) {
      return null !== II && II !== AI.b.ANONYMOUS
    }

    function aI(II) {
      switch (II) {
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
  9979: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      f: () => yI,
      j: () => fI,
      m: () => SI,
      p: () => TI
    });
    var AI = eI(1905),
      XI = eI(1374),
      aI = eI(73),
      KI = eI(1570);
    async function SI(II) {
      try {
        return await AI.b.saveMatchHighlight(await XI.userContextManager.getCurrentUserContext(), II)
      } catch (LI) {
        return console.warn("Couldn't save the match", LI), {
          error: "failed"
        }
      }
    }
    async function fI(II) {
      try {
        return await AI.b.removeMatchHighlight(await XI.userContextManager.getCurrentUserContext(), II), !0
      } catch (LI) {
        return console.warn("Couldn't remove the saved match", LI), !1
      }
    }
    const GI = new class {
      constructor(II) {
        this.value = II, this.listeners = new KI.d
      }
      get() {
        return this.value
      }
      set(II) {
        this.value = II, this.listeners.forEach((II => {
          II()
        }))
      }
      subscribe(II) {
        return this.listeners.add(II)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function uI(II, LI) {
      const {
        saved: eI,
        removed: AI,
        version: XI
      } = GI.get(), aI = new Set(AI);
      aI.delete(LI), GI.set({
        saved: new Map(eI).set(II, LI),
        removed: aI,
        version: XI + 1
      })
    }

    function yI(II) {
      const {
        saved: LI,
        removed: eI,
        version: AI
      } = GI.get();
      GI.set({
        saved: LI,
        removed: new Set(eI).add(II),
        version: AI + 1
      })
    }

    function TI() {
      return function(II) {
        const [LI, eI] = (0, aI.useState)((() => II.get()));
        return (0, aI.useEffect)((() => {
          const LI = () => {
            eI((() => II.get()))
          };
          return LI(), II.subscribe(LI)
        }), [II]), LI
      }(GI)
    }
  },
  9996: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => AI
    });
    const AI = 3,
      XI = 20
  },
  9900: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);