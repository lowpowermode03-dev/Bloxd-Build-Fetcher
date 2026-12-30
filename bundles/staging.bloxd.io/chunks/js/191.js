export const id = 191;
export const ids = [191];
export const modules = {
  10923: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => dm,
      E: () => Gm,
      H: () => tm,
      K: () => Zm,
      O: () => km,
      S: () => fm,
      U: () => om,
      c: () => Pm,
      e: () => bm,
      h: () => Sm,
      k: () => Vm,
      l: () => Am,
      n: () => um,
      p: () => Dm,
      r: () => rm,
      u: () => Jm,
      w: () => Tm,
      z: () => sm
    });
    var am = Qm(135),
      Xm = Qm(123),
      Om = Qm(433),
      nm = Qm(10870),
      gm = Qm(104),
      Ym = Qm(110),
      cm = Qm(10860),
      Km = Qm(10845),
      ym = Qm(10850);
    const em = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      Fm = {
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

    function bm(mm) {
      const xm = null === mm.team ? void 0 : (0, am.Z)(mm.team),
        Qm = void 0 === xm ? null : (0, ym.e)(xm);
      return {
        result: mm.result,
        resultKey: null === mm.result ? null : em[mm.result],
        teamColour: Qm,
        teamName: null === Qm ? null : mm.team,
        place: mm.left ? null : mm.place,
        kd: (Om = mm.kills, nm = mm.deaths, null === Om || null === nm ? null : {
          kills: Om,
          deaths: nm,
          ratio: 0 === nm ? 0 === Om ? "0.00" : null : (Om / nm).toFixed(2)
        }),
        stats: mm.stats.flatMap((mm => {
          const xm = (0, Xm.b)(Fm, mm.key);
          return void 0 === xm ? [] : [{
            key: mm.key,
            value: mm.value,
            ...xm
          }]
        })),
        award: mm.award,
        potg: null !== mm.potgEntityId,
        saved: mm.saved,
        left: mm.left
      };
      var Om, nm
    }

    function Vm(mm) {
      return Array.isArray(null === mm || void 0 === mm ? void 0 : mm.entries)
    }

    function Dm(mm) {
      const xm = mm,
        Qm = null === xm || void 0 === xm ? void 0 : xm.report;
      return void 0 !== (null === xm || void 0 === xm ? void 0 : xm.potg) && [null === Qm || void 0 === Qm ? void 0 : Qm.players, null === Qm || void 0 === Qm ? void 0 : Qm.winnerIndices, null === Qm || void 0 === Qm ? void 0 : Qm.svpIndices, null === Qm || void 0 === Qm ? void 0 : Qm.columns, null === Qm || void 0 === Qm ? void 0 : Qm.advanced].every((mm => Array.isArray(mm)))
    }

    function um(mm) {
      return mm instanceof Om.d && 435 === mm.httpCode && (0, nm.h)(mm.responseBody)
    }

    function Pm(mm) {
      const xm = Math.max(0, Math.round(mm / 1e3)),
        Qm = Math.floor(xm / 3600),
        am = Math.floor(xm % 3600 / 60),
        Xm = String(xm % 60).padStart(2, "0");
      return Qm > 0 ? `${Qm}:${String(am).padStart(2,"0")}:${Xm}` : `${am}:${Xm}`
    }

    function tm(mm, xm, Qm) {
      return (0, am.K)(mm, xm, Qm)
    }

    function Jm(mm) {
      var xm, Qm;
      const am = Ym.c,
        Om = null !== (xm = (0, Xm.b)(am, mm)) && void 0 !== xm ? xm : (0, Xm.b)(am, mm.split("_")[0]);
      return null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.title) && void 0 !== Qm ? Qm : null
    }

    function Am(mm, xm, Qm) {
      return !xm && mm + nm.g < Qm
    }

    function Zm(mm, xm) {
      return null !== xm && void 0 !== xm ? xm : mm
    }

    function km(mm, xm, Qm) {
      var am;
      const Xm = null !== (am = Qm.saved.get(mm)) && void 0 !== am ? am : xm;
      return null !== Xm && Qm.removed.has(Xm) ? null : Xm
    }

    function om(mm, xm) {
      const Qm = km(mm.key, mm.savedKey, xm),
        am = null !== Qm;
      return am === mm.saved && Qm === mm.savedKey ? mm : {
        ...mm,
        saved: am,
        savedKey: Qm
      }
    }

    function Sm(mm) {
      var xm;
      const Qm = null === mm.viewerIndex || mm.viewerIndex === mm.ownerIndex ? void 0 : mm.report.players[mm.viewerIndex];
      return (0, Km.k)(mm.report, Tm(mm), null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : null)
    }

    function Tm(mm) {
      var xm, Qm;
      return null === mm.ownerIndex ? null : null !== (xm = null === (Qm = mm.report.players[mm.ownerIndex]) || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : null
    }

    function rm(mm) {
      return null !== mm.potg && null !== mm.potg.playerIndex && mm.potg.playerIndex === mm.viewerIndex
    }

    function dm(mm) {
      var xm, Qm, am, Xm;
      const Om = null !== (xm = null === (Qm = mm.potg) || void 0 === Qm ? void 0 : Qm.playerIndex) && void 0 !== xm ? xm : null;
      return null === Om ? null : null !== (am = null === (Xm = mm.report.players[Om]) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== am ? am : null
    }

    function sm(mm) {
      var xm;
      return null === mm.potg ? null : null !== (xm = Reflect.get(mm.potg, "entityId")) && void 0 !== xm ? xm : null
    }

    function Gm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, cm.h)((0, gm.d)(xm), (0, cm.n)(mm, Qm))
    }

    function fm(mm) {
      return void 0 === mm.highlights || !0 === mm.savedMatchesHidden ? null : mm.highlights
    }
  },
  10953: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Vm,
      f: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(3937),
      Om = Qm(10926),
      nm = Qm(1994),
      gm = Qm(10923),
      Ym = Qm(10931);
    const cm = {
      save: Om.l,
      remove: Om.k
    };

    function Km(mm) {
      const xm = new Error(`Social answered with no ${mm}`);
      return console.error(xm), xm
    }

    function ym() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const em = [];

    function Fm(mm) {
      return "ok" in mm && mm.ok && em.unshift(mm.clip), mm
    }
    const bm = {
      save: mm => ym().then((xm => xm.labMatchSaver().save(mm))).then(Fm),
      remove: mm => ym().then((xm => xm.labMatchSaver().remove(mm))).then((xm => {
        const Qm = em.findIndex((xm => xm.clipId === mm));
        return xm && Qm >= 0 && em.splice(Qm, 1), xm
      }))
    };

    function Vm(mm, xm, Qm, am) {
      return Qm && am ? function() {
        const mm = Date.now();
        let xm = null;
        const Qm = () => (xm ??= ym().then((xm => xm.labMatchHistorySource("matches", mm))), xm);
        return {
          getPage: (mm, xm) => Qm().then((Qm => Qm.getPage(mm, xm))),
          getReport: mm => Qm().then((xm => xm.getReport(mm))),
          saver: bm
        }
      }() : function(mm, xm, Qm) {
        return {
          async getPage(Qm, am) {
            const Xm = await nm.b.getMatchHistory(mm, xm, Qm, am);
            if (!(0, gm.k)(Xm)) throw Km("match history page");
            return Xm
          },
          async getReport(am) {
            const Xm = await nm.b.getMatchReport(mm, am, Qm ? null : xm);
            if (!(0, gm.p)(Xm)) throw Km("match report");
            return Xm
          },
          saver: Qm && (0, Ym.b)(mm.type) ? cm : null
        }
      }(mm, xm, Qm)
    }

    function Dm(mm, xm) {
      const Qm = (0, Xm.g)("matchHistory") && mm,
        [nm, gm] = (0, am.useState)(null),
        Ym = (0, Om.o)().version;
      return (0, am.useEffect)((() => {
        if (!Qm) return;
        let mm = !1;
        return ym().then((xm => {
          mm || gm([...em, ...xm.labSavedClips(Date.now())])
        }), (mm => {
          console.warn("Failed to load sample saved matches", mm)
        })), () => {
          mm = !0
        }
      }), [Qm, Ym]), Qm ? {
        clips: nm,
        saver: bm,
        sample: Qm
      } : {
        clips: xm,
        saver: mm ? cm : null,
        sample: Qm
      }
    }
  },
  10931: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      f: () => Om
    });
    var am = Qm(1165);

    function Xm(mm) {
      return null !== mm && mm !== am.b.ANONYMOUS
    }

    function Om(mm) {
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
  10926: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      h: () => Km,
      k: () => gm,
      l: () => nm,
      o: () => ym
    });
    var am = Qm(1994),
      Xm = Qm(1397),
      Om = Qm(7239);
    async function nm(mm) {
      try {
        return await am.b.saveMatchHighlight(await Xm.userContextManager.getCurrentUserContext(), mm)
      } catch (xm) {
        return console.warn("Couldn't save the match", xm), {
          error: "failed"
        }
      }
    }
    async function gm(mm) {
      try {
        return await am.b.removeMatchHighlight(await Xm.userContextManager.getCurrentUserContext(), mm), !0
      } catch (xm) {
        return console.warn("Couldn't remove the saved match", xm), !1
      }
    }
    const Ym = new Om.e({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function cm(mm, xm) {
      const {
        saved: Qm,
        removed: am,
        version: Xm
      } = Ym.get(), Om = new Set(am);
      Om.delete(xm), Ym.set({
        saved: new Map(Qm).set(mm, xm),
        removed: Om,
        version: Xm + 1
      })
    }

    function Km(mm) {
      const {
        saved: xm,
        removed: Qm,
        version: am
      } = Ym.get();
      Ym.set({
        saved: xm,
        removed: new Set(Qm).add(mm),
        version: am + 1
      })
    }

    function ym() {
      return (0, Om.g)(Ym)
    }
  },
  10940: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => am
    });
    const am = 3,
      Xm = 20
  },
  10823: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);