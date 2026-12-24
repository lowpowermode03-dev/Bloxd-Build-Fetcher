export const id = 190;
export const ids = [190];
export const modules = {
  10507: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii,
      f: () => li
    });
    var ei = Ui(1996),
      Ri = Ui(10480),
      Wi = Ui(10489),
      mi = Ui(10486);
    const li = {
      save: mi.p,
      remove: mi.m
    };

    function Gi(ii) {
      const ui = new Error(`Social answered with no ${ii}`);
      return console.error(ui), ui
    }

    function Ii(ii, ui, Ui) {
      return {
        async getPage(Ui, Wi) {
          const mi = await ei.d.getMatchHistory(ii, ui, Ui, Wi);
          if (!(0, Ri.h)(mi)) throw Gi("match history page");
          return mi
        },
        async getReport(Wi) {
          const mi = await ei.d.getMatchReport(ii, Wi, Ui ? null : ui);
          if (!(0, Ri.q)(mi)) throw Gi("match report");
          return mi
        },
        saver: Ui && (0, Wi.d)(ii.type) ? li : null
      }
    }
  },
  10480: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Vi,
      C: () => di,
      E: () => ti,
      H: () => Ti,
      I: () => Hi,
      J: () => qi,
      b: () => Yi,
      e: () => Zi,
      g: () => gi,
      h: () => Xi,
      k: () => Oi,
      o: () => zi,
      q: () => Qi,
      s: () => ki,
      v: () => si,
      x: () => ri,
      y: () => ni,
      z: () => ji
    });
    var ei = Ui(171),
      Ri = Ui(159),
      Wi = Ui(433),
      mi = Ui(10443),
      li = Ui(138),
      Gi = Ui(143),
      Ii = Ui(10430),
      vi = Ui(10405),
      Si = Ui(10417);
    const Pi = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      Di = {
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

    function Zi(ii) {
      const ui = null === ii.team ? void 0 : (0, ei.lb)(ii.team),
        Ui = void 0 === ui ? null : (0, Si.e)(ui);
      return {
        result: ii.result,
        resultKey: null === ii.result ? null : Pi[ii.result],
        teamColour: Ui,
        teamName: null === Ui ? null : ii.team,
        place: ii.left ? null : ii.place,
        kd: (Wi = ii.kills, mi = ii.deaths, null === Wi || null === mi ? null : {
          kills: Wi,
          deaths: mi,
          ratio: 0 === mi ? 0 === Wi ? "0.00" : null : (Wi / mi).toFixed(2)
        }),
        stats: ii.stats.flatMap((ii => {
          const ui = (0, Ri.e)(Di, ii.key);
          return void 0 === ui ? [] : [{
            key: ii.key,
            value: ii.value,
            ...ui
          }]
        })),
        award: ii.award,
        potg: null !== ii.potgEntityId,
        saved: ii.saved,
        left: ii.left
      };
      var Wi, mi
    }

    function Xi(ii) {
      return Array.isArray(null === ii || void 0 === ii ? void 0 : ii.entries)
    }

    function Qi(ii) {
      const ui = ii,
        Ui = null === ui || void 0 === ui ? void 0 : ui.report;
      return void 0 !== (null === ui || void 0 === ui ? void 0 : ui.potg) && [null === Ui || void 0 === Ui ? void 0 : Ui.players, null === Ui || void 0 === Ui ? void 0 : Ui.winnerIndices, null === Ui || void 0 === Ui ? void 0 : Ui.svpIndices, null === Ui || void 0 === Ui ? void 0 : Ui.columns, null === Ui || void 0 === Ui ? void 0 : Ui.advanced].every((ii => Array.isArray(ii)))
    }

    function zi(ii) {
      return ii instanceof Wi.d && 435 === ii.httpCode && (0, mi.k)(ii.responseBody)
    }

    function Yi(ii) {
      const ui = Math.max(0, Math.round(ii / 1e3)),
        Ui = Math.floor(ui / 3600),
        ei = Math.floor(ui % 3600 / 60),
        Ri = String(ui % 60).padStart(2, "0");
      return Ui > 0 ? `${Ui}:${String(ei).padStart(2,"0")}:${Ri}` : `${ei}:${Ri}`
    }

    function di(ii, ui, Ui) {
      return (0, ei.W)(ii, ui, Ui)
    }

    function si(ii) {
      var ui, Ui;
      const ei = Gi.d,
        Wi = null !== (ui = (0, Ri.e)(ei, ii)) && void 0 !== ui ? ui : (0, Ri.e)(ei, ii.split("_")[0]);
      return null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.title) && void 0 !== Ui ? Ui : null
    }

    function Oi(ii, ui, Ui) {
      return !ui && ii + mi.i < Ui
    }

    function ti(ii, ui) {
      return null !== ui && void 0 !== ui ? ui : ii
    }

    function Ti(ii, ui, Ui) {
      var ei;
      const Ri = null !== (ei = Ui.saved.get(ii)) && void 0 !== ei ? ei : ui;
      return null !== Ri && Ui.removed.has(Ri) ? null : Ri
    }

    function qi(ii, ui) {
      const Ui = Ti(ii.key, ii.savedKey, ui),
        ei = null !== Ui;
      return ei === ii.saved && Ui === ii.savedKey ? ii : {
        ...ii,
        saved: ei,
        savedKey: Ui
      }
    }

    function gi(ii) {
      var ui;
      const Ui = null === ii.viewerIndex || ii.viewerIndex === ii.ownerIndex ? void 0 : ii.report.players[ii.viewerIndex];
      return (0, vi.h)(ii.report, ri(ii), null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null)
    }

    function ri(ii) {
      var ui, Ui;
      return null === ii.ownerIndex ? null : null !== (ui = null === (Ui = ii.report.players[ii.ownerIndex]) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null
    }

    function ki(ii) {
      return null !== ii.potg && null !== ii.potg.playerIndex && ii.potg.playerIndex === ii.viewerIndex
    }

    function ji(ii) {
      var ui, Ui, ei, Ri;
      const Wi = null !== (ui = null === (Ui = ii.potg) || void 0 === Ui ? void 0 : Ui.playerIndex) && void 0 !== ui ? ui : null;
      return null === Wi ? null : null !== (ei = null === (Ri = ii.report.players[Wi]) || void 0 === Ri ? void 0 : Ri.name) && void 0 !== ei ? ei : null
    }

    function ni(ii) {
      var ui;
      return null === ii.potg ? null : null !== (ui = Reflect.get(ii.potg, "entityId")) && void 0 !== ui ? ui : null
    }

    function Vi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, Ii.h)((0, li.b)(ui), (0, Ii.o)(ii, Ui))
    }

    function Hi(ii) {
      return void 0 === ii.highlights || !0 === ii.savedMatchesHidden ? null : ii.highlights
    }
  },
  10489: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      h: () => Wi
    });
    var ei = Ui(1182);

    function Ri(ii) {
      return null !== ii && ii !== ei.d.ANONYMOUS
    }

    function Wi(ii) {
      switch (ii) {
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
  10486: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      i: () => Si,
      m: () => Gi,
      p: () => li,
      q: () => Pi
    });
    var ei = Ui(1996),
      Ri = Ui(1399),
      Wi = Ui(80),
      mi = Ui(1605);
    async function li(ii) {
      try {
        return await ei.d.saveMatchHighlight(await Ri.userContextManager.getCurrentUserContext(), ii)
      } catch (ui) {
        return console.warn("Couldn't save the match", ui), {
          error: "failed"
        }
      }
    }
    async function Gi(ii) {
      try {
        return await ei.d.removeMatchHighlight(await Ri.userContextManager.getCurrentUserContext(), ii), !0
      } catch (ui) {
        return console.warn("Couldn't remove the saved match", ui), !1
      }
    }
    const Ii = new class {
      constructor(ii) {
        this.value = ii, this.listeners = new mi.b
      }
      get() {
        return this.value
      }
      set(ii) {
        this.value = ii, this.listeners.forEach((ii => {
          ii()
        }))
      }
      subscribe(ii) {
        return this.listeners.add(ii)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function vi(ii, ui) {
      const {
        saved: Ui,
        removed: ei,
        version: Ri
      } = Ii.get(), Wi = new Set(ei);
      Wi.delete(ui), Ii.set({
        saved: new Map(Ui).set(ii, ui),
        removed: Wi,
        version: Ri + 1
      })
    }

    function Si(ii) {
      const {
        saved: ui,
        removed: Ui,
        version: ei
      } = Ii.get();
      Ii.set({
        saved: ui,
        removed: new Set(Ui).add(ii),
        version: ei + 1
      })
    }

    function Pi() {
      return function(ii) {
        const [ui, Ui] = (0, Wi.useState)((() => ii.get()));
        return (0, Wi.useEffect)((() => {
          const ui = () => {
            Ui((() => ii.get()))
          };
          return ui(), ii.subscribe(ui)
        }), [ii]), ui
      }(Ii)
    }
  },
  10495: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      g: () => ei
    });
    const ei = 3,
      Ri = 20
  },
  10390: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);