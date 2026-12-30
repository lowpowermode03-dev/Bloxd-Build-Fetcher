export const id = 190;
export const ids = [190];
export const modules = {
  10934: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => sm,
      E: () => Km,
      I: () => Qm,
      K: () => nm,
      O: () => qm,
      c: () => Nm,
      d: () => km,
      g: () => cm,
      i: () => Rm,
      k: () => Mm,
      l: () => Im,
      p: () => lm,
      r: () => tm,
      s: () => pm,
      v: () => Xm,
      w: () => Zm,
      y: () => jm,
      z: () => Cm
    });
    var dm = Um(151),
      xm = Um(135),
      Am = Um(454),
      Dm = Um(10888),
      Bm = Um(115),
      Pm = Um(121),
      Lm = Um(10877),
      Fm = Um(10854),
      hm = Um(10866);
    const bm = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      am = {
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

    function km(mm) {
      const Hm = null === mm.team ? void 0 : (0, dm.$)(mm.team),
        Um = void 0 === Hm ? null : (0, hm.b)(Hm);
      return {
        result: mm.result,
        resultKey: null === mm.result ? null : bm[mm.result],
        teamColour: Um,
        teamName: null === Um ? null : mm.team,
        place: mm.left ? null : mm.place,
        kd: (Am = mm.kills, Dm = mm.deaths, null === Am || null === Dm ? null : {
          kills: Am,
          deaths: Dm,
          ratio: 0 === Dm ? 0 === Am ? "0.00" : null : (Am / Dm).toFixed(2)
        }),
        stats: mm.stats.flatMap((mm => {
          const Hm = (0, xm.c)(am, mm.key);
          return void 0 === Hm ? [] : [{
            key: mm.key,
            value: mm.value,
            ...Hm
          }]
        })),
        award: mm.award,
        potg: null !== mm.potgEntityId,
        saved: mm.saved,
        left: mm.left
      };
      var Am, Dm
    }

    function Rm(mm) {
      return Array.isArray(null === mm || void 0 === mm ? void 0 : mm.entries)
    }

    function lm(mm) {
      const Hm = mm,
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.report;
      return void 0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.potg) && [null === Um || void 0 === Um ? void 0 : Um.players, null === Um || void 0 === Um ? void 0 : Um.winnerIndices, null === Um || void 0 === Um ? void 0 : Um.svpIndices, null === Um || void 0 === Um ? void 0 : Um.columns, null === Um || void 0 === Um ? void 0 : Um.advanced].every((mm => Array.isArray(mm)))
    }

    function Im(mm) {
      return mm instanceof Am.b && 435 === mm.httpCode && (0, Dm.i)(mm.responseBody)
    }

    function Nm(mm) {
      const Hm = Math.max(0, Math.round(mm / 1e3)),
        Um = Math.floor(Hm / 3600),
        dm = Math.floor(Hm % 3600 / 60),
        xm = String(Hm % 60).padStart(2, "0");
      return Um > 0 ? `${Um}:${String(dm).padStart(2,"0")}:${xm}` : `${dm}:${xm}`
    }

    function sm(mm, Hm, Um) {
      return (0, dm.O)(mm, Hm, Um)
    }

    function pm(mm) {
      var Hm, Um;
      const dm = Pm.b,
        Am = null !== (Hm = (0, xm.c)(dm, mm)) && void 0 !== Hm ? Hm : (0, xm.c)(dm, mm.split("_")[0]);
      return null !== (Um = null === Am || void 0 === Am ? void 0 : Am.title) && void 0 !== Um ? Um : null
    }

    function Mm(mm, Hm, Um) {
      return !Hm && mm + Dm.h < Um
    }

    function Km(mm, Hm) {
      return null !== Hm && void 0 !== Hm ? Hm : mm
    }

    function Qm(mm, Hm, Um) {
      var dm;
      const xm = null !== (dm = Um.saved.get(mm)) && void 0 !== dm ? dm : Hm;
      return null !== xm && Um.removed.has(xm) ? null : xm
    }

    function qm(mm, Hm) {
      const Um = Qm(mm.key, mm.savedKey, Hm),
        dm = null !== Um;
      return dm === mm.saved && Um === mm.savedKey ? mm : {
        ...mm,
        saved: dm,
        savedKey: Um
      }
    }

    function cm(mm) {
      var Hm;
      const Um = null === mm.viewerIndex || mm.viewerIndex === mm.ownerIndex ? void 0 : mm.report.players[mm.viewerIndex];
      return (0, Fm.j)(mm.report, Xm(mm), null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : null)
    }

    function Xm(mm) {
      var Hm, Um;
      return null === mm.ownerIndex ? null : null !== (Hm = null === (Um = mm.report.players[mm.ownerIndex]) || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : null
    }

    function tm(mm) {
      return null !== mm.potg && null !== mm.potg.playerIndex && mm.potg.playerIndex === mm.viewerIndex
    }

    function jm(mm) {
      var Hm, Um, dm, xm;
      const Am = null !== (Hm = null === (Um = mm.potg) || void 0 === Um ? void 0 : Um.playerIndex) && void 0 !== Hm ? Hm : null;
      return null === Am ? null : null !== (dm = null === (xm = mm.report.players[Am]) || void 0 === xm ? void 0 : xm.name) && void 0 !== dm ? dm : null
    }

    function Zm(mm) {
      var Hm;
      return null === mm.potg ? null : null !== (Hm = Reflect.get(mm.potg, "entityId")) && void 0 !== Hm ? Hm : null
    }

    function Cm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, Lm.e)((0, Bm.c)(Hm), (0, Lm.m)(mm, Um))
    }

    function nm(mm) {
      return void 0 === mm.highlights || !0 === mm.savedMatchesHidden ? null : mm.highlights
    }
  },
  10972: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Rm,
      g: () => lm
    });
    var dm = Um(50),
      xm = Um(3926),
      Am = Um(10938),
      Dm = Um(1988),
      Bm = Um(10934),
      Pm = Um(10944);
    const Lm = {
      save: Am.n,
      remove: Am.l
    };

    function Fm(mm) {
      const Hm = new Error(`Social answered with no ${mm}`);
      return console.error(Hm), Hm
    }

    function hm() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const bm = [];

    function am(mm) {
      return "ok" in mm && mm.ok && bm.unshift(mm.clip), mm
    }
    const km = {
      save: mm => hm().then((Hm => Hm.labMatchSaver().save(mm))).then(am),
      remove: mm => hm().then((Hm => Hm.labMatchSaver().remove(mm))).then((Hm => {
        const Um = bm.findIndex((Hm => Hm.clipId === mm));
        return Hm && Um >= 0 && bm.splice(Um, 1), Hm
      }))
    };

    function Rm(mm, Hm, Um, dm) {
      return Um && dm ? function() {
        const mm = Date.now();
        let Hm = null;
        const Um = () => (Hm ??= hm().then((Hm => Hm.labMatchHistorySource("matches", mm))), Hm);
        return {
          getPage: (mm, Hm) => Um().then((Um => Um.getPage(mm, Hm))),
          getReport: mm => Um().then((Hm => Hm.getReport(mm))),
          saver: km
        }
      }() : function(mm, Hm, Um) {
        return {
          async getPage(Um, dm) {
            const xm = await Dm.d.getMatchHistory(mm, Hm, Um, dm);
            if (!(0, Bm.i)(xm)) throw Fm("match history page");
            return xm
          },
          async getReport(dm) {
            const xm = await Dm.d.getMatchReport(mm, dm, Um ? null : Hm);
            if (!(0, Bm.p)(xm)) throw Fm("match report");
            return xm
          },
          saver: Um && (0, Pm.e)(mm.type) ? Lm : null
        }
      }(mm, Hm, Um)
    }

    function lm(mm, Hm) {
      const Um = (0, xm.f)("matchHistory") && mm,
        [Dm, Bm] = (0, dm.useState)(null),
        Pm = (0, Am.p)().version;
      return (0, dm.useEffect)((() => {
        if (!Um) return;
        let mm = !1;
        return hm().then((Hm => {
          mm || Bm([...bm, ...Hm.labSavedClips(Date.now())])
        }), (mm => {
          console.warn("Failed to load sample saved matches", mm)
        })), () => {
          mm = !0
        }
      }), [Um, Pm]), Um ? {
        clips: Dm,
        saver: km,
        sample: Um
      } : {
        clips: Hm,
        saver: mm ? Lm : null,
        sample: Um
      }
    }
  },
  10944: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => Am
    });
    var dm = Um(1176);

    function xm(mm) {
      return null !== mm && mm !== dm.b.ANONYMOUS
    }

    function Am(mm) {
      switch (mm) {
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
  10938: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      h: () => hm,
      l: () => Pm,
      n: () => Bm,
      p: () => bm
    });
    var dm = Um(1988),
      xm = Um(1385),
      Am = Um(50),
      Dm = Um(1597);
    async function Bm(mm) {
      try {
        return await dm.d.saveMatchHighlight(await xm.userContextManager.getCurrentUserContext(), mm)
      } catch (Hm) {
        return console.warn("Couldn't save the match", Hm), {
          error: "failed"
        }
      }
    }
    async function Pm(mm) {
      try {
        return await dm.d.removeMatchHighlight(await xm.userContextManager.getCurrentUserContext(), mm), !0
      } catch (Hm) {
        return console.warn("Couldn't remove the saved match", Hm), !1
      }
    }
    const Lm = new class {
      constructor(mm) {
        this.value = mm, this.listeners = new Dm.d
      }
      get() {
        return this.value
      }
      set(mm) {
        this.value = mm, this.listeners.forEach((mm => {
          mm()
        }))
      }
      subscribe(mm) {
        return this.listeners.add(mm)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function Fm(mm, Hm) {
      const {
        saved: Um,
        removed: dm,
        version: xm
      } = Lm.get(), Am = new Set(dm);
      Am.delete(Hm), Lm.set({
        saved: new Map(Um).set(mm, Hm),
        removed: Am,
        version: xm + 1
      })
    }

    function hm(mm) {
      const {
        saved: Hm,
        removed: Um,
        version: dm
      } = Lm.get();
      Lm.set({
        saved: Hm,
        removed: new Set(Um).add(mm),
        version: dm + 1
      })
    }

    function bm() {
      return function(mm) {
        const [Hm, Um] = (0, Am.useState)((() => mm.get()));
        return (0, Am.useEffect)((() => {
          const Hm = () => {
            Um((() => mm.get()))
          };
          return Hm(), mm.subscribe(Hm)
        }), [mm]), Hm
      }(Lm)
    }
  },
  10961: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    });
    const dm = 3,
      xm = 20
  },
  10838: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);