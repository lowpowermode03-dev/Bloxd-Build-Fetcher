export const id = 191;
export const ids = [191];
export const modules = {
  11175: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => RC,
      E: () => xC,
      G: () => bC,
      K: () => ZC,
      O: () => UC,
      P: () => WC,
      S: () => VC,
      W: () => EC,
      Y: () => aC,
      e: () => fC,
      g: () => NC,
      i: () => HC,
      l: () => iC,
      n: () => PC,
      p: () => JC,
      r: () => tC,
      u: () => OC,
      y: () => SC
    });
    var IC = zC(169),
      wC = zC(156),
      cC = zC(453),
      gC = zC(11126),
      yC = zC(134),
      kC = zC(142),
      GC = zC(11122),
      vC = zC(11098),
      pC = zC(11110);
    const nC = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      MC = {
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

    function NC(CC) {
      const FC = null === CC.team ? void 0 : (0, IC.hb)(CC.team),
        zC = void 0 === FC ? null : (0, pC.d)(FC);
      return {
        result: CC.result,
        resultKey: null === CC.result ? null : nC[CC.result],
        teamColour: zC,
        teamName: null === zC ? null : CC.team,
        place: CC.left ? null : CC.place,
        kd: (cC = CC.kills, gC = CC.deaths, null === cC || null === gC ? null : {
          kills: cC,
          deaths: gC,
          ratio: 0 === gC ? 0 === cC ? "0.00" : null : (cC / gC).toFixed(2)
        }),
        stats: CC.stats.flatMap((CC => {
          const FC = (0, wC.b)(MC, CC.key);
          return void 0 === FC ? [] : [{
            key: CC.key,
            value: CC.value,
            ...FC
          }]
        })),
        award: CC.award,
        potg: null !== CC.potgEntityId,
        saved: CC.saved,
        left: CC.left
      };
      var cC, gC
    }

    function iC(CC) {
      return Array.isArray(null === CC || void 0 === CC ? void 0 : CC.entries)
    }

    function tC(CC) {
      const FC = CC,
        zC = null === FC || void 0 === FC ? void 0 : FC.report;
      return void 0 !== (null === FC || void 0 === FC ? void 0 : FC.potg) && [null === zC || void 0 === zC ? void 0 : zC.players, null === zC || void 0 === zC ? void 0 : zC.winnerIndices, null === zC || void 0 === zC ? void 0 : zC.svpIndices, null === zC || void 0 === zC ? void 0 : zC.columns, null === zC || void 0 === zC ? void 0 : zC.advanced].every((CC => Array.isArray(CC)))
    }

    function JC(CC) {
      return CC instanceof cC.b && 435 === CC.httpCode && (0, gC.j)(CC.responseBody)
    }

    function fC(CC) {
      const FC = Math.max(0, Math.round(CC / 1e3)),
        zC = Math.floor(FC / 3600),
        IC = Math.floor(FC % 3600 / 60),
        wC = String(FC % 60).padStart(2, "0");
      return zC > 0 ? `${zC}:${String(IC).padStart(2,"0")}:${wC}` : `${IC}:${wC}`
    }

    function UC(CC, FC, zC) {
      return (0, IC.Y)(CC, FC, zC)
    }

    function SC(CC) {
      var FC, zC;
      const IC = kC.e,
        cC = null !== (FC = (0, wC.b)(IC, CC)) && void 0 !== FC ? FC : (0, wC.b)(IC, CC.split("_")[0]);
      return null !== (zC = null === cC || void 0 === cC ? void 0 : cC.title) && void 0 !== zC ? zC : null
    }

    function PC(CC, FC, zC) {
      return !FC && CC + gC.g < zC
    }

    function WC(CC, FC) {
      return null !== FC && void 0 !== FC ? FC : CC
    }

    function VC(CC, FC, zC) {
      var IC;
      const wC = null !== (IC = zC.saved.get(CC)) && void 0 !== IC ? IC : FC;
      return null !== wC && zC.removed.has(wC) ? null : wC
    }

    function aC(CC, FC) {
      const zC = VC(CC.key, CC.savedKey, FC),
        IC = null !== zC;
      return IC === CC.saved && zC === CC.savedKey ? CC : {
        ...CC,
        saved: IC,
        savedKey: zC
      }
    }

    function HC(CC) {
      var FC;
      const zC = null === CC.viewerIndex || CC.viewerIndex === CC.ownerIndex ? void 0 : CC.report.players[CC.viewerIndex];
      return (0, vC.l)(CC.report, RC(CC), null !== (FC = null === zC || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : null)
    }

    function RC(CC) {
      var FC, zC;
      return null === CC.ownerIndex ? null : null !== (FC = null === (zC = CC.report.players[CC.ownerIndex]) || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : null
    }

    function OC(CC) {
      return null !== CC.potg && null !== CC.potg.playerIndex && CC.potg.playerIndex === CC.viewerIndex
    }

    function bC(CC) {
      var FC, zC, IC, wC;
      const cC = null !== (FC = null === (zC = CC.potg) || void 0 === zC ? void 0 : zC.playerIndex) && void 0 !== FC ? FC : null;
      return null === cC ? null : null !== (IC = null === (wC = CC.report.players[cC]) || void 0 === wC ? void 0 : wC.name) && void 0 !== IC ? IC : null
    }

    function xC(CC) {
      var FC;
      return null === CC.potg ? null : null !== (FC = Reflect.get(CC.potg, "entityId")) && void 0 !== FC ? FC : null
    }

    function ZC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, GC.e)((0, yC.c)(FC), (0, GC.j)(CC, zC))
    }

    function EC(CC) {
      return void 0 === CC.highlights || !0 === CC.savedMatchesHidden ? null : CC.highlights
    }
  },
  11218: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => JC,
      e: () => fC
    });
    var IC = zC(81),
      wC = zC(3969),
      cC = zC(11184),
      gC = zC(2052),
      yC = zC(11175),
      kC = zC(11192);
    const GC = {
      save: cC.i,
      remove: cC.h
    };

    function vC(CC) {
      const FC = new Error(`Social answered with no ${CC}`);
      return console.error(FC), FC
    }

    function pC(CC, FC, zC) {
      return {
        async getPage(zC, IC) {
          const wC = await gC.d.getMatchHistory(CC, FC, zC, IC);
          if (!(0, yC.l)(wC)) throw vC("match history page");
          return wC
        },
        async getReport(IC) {
          const wC = await gC.d.getMatchReport(CC, IC, zC ? null : FC);
          if (!(0, yC.r)(wC)) throw vC("match report");
          return wC
        },
        saver: zC && (0, kC.e)(CC.type) ? GC : null
      }
    }

    function nC() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const MC = [];

    function NC(CC) {
      return "ok" in CC && CC.ok && MC.unshift(CC.clip), CC
    }
    const iC = {
      save: CC => nC().then((FC => FC.labMatchSaver().save(CC))).then(NC),
      remove: CC => nC().then((FC => FC.labMatchSaver().remove(CC))).then((FC => {
        const zC = MC.findIndex((FC => FC.clipId === CC));
        return FC && zC >= 0 && MC.splice(zC, 1), FC
      }))
    };

    function tC() {
      const CC = Date.now();
      let FC = null;
      const zC = () => (FC ??= nC().then((FC => FC.labMatchHistorySource("matches", CC))), FC);
      return {
        getPage: (CC, FC) => zC().then((zC => zC.getPage(CC, FC))),
        getReport: CC => zC().then((FC => FC.getReport(CC))),
        saver: iC
      }
    }

    function JC(CC, FC, zC, IC) {
      return zC && IC ? tC() : pC(CC, FC, zC)
    }

    function fC(CC, FC) {
      const zC = (0, wC.d)("matchHistory") && CC,
        [gC, yC] = (0, IC.useState)(null),
        kC = (0, cC.m)().version;
      return (0, IC.useEffect)((() => {
        if (!zC) return;
        let CC = !1;
        return nC().then((FC => {
          CC || yC([...MC, ...FC.labSavedClips(Date.now())])
        }), (CC => {
          console.warn("Failed to load sample saved matches", CC)
        })), () => {
          CC = !0
        }
      }), [zC, kC]), zC ? {
        clips: gC,
        saver: iC,
        sample: zC
      } : {
        clips: FC,
        saver: CC ? GC : null,
        sample: zC
      }
    }
  },
  11192: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      g: () => cC
    });
    var IC = zC(1289);

    function wC(CC) {
      return null !== CC && CC !== IC.e.ANONYMOUS
    }

    function cC(CC) {
      switch (CC) {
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
  11184: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      f: () => vC,
      h: () => yC,
      i: () => gC,
      m: () => pC
    });
    var IC = zC(2052),
      wC = zC(1479),
      cC = zC(5607);
    async function gC(CC) {
      try {
        return await IC.d.saveMatchHighlight(await wC.userContextManager.getCurrentUserContext(), CC)
      } catch (FC) {
        return console.warn("Couldn't save the match", FC), {
          error: "failed"
        }
      }
    }
    async function yC(CC) {
      try {
        return await IC.d.removeMatchHighlight(await wC.userContextManager.getCurrentUserContext(), CC), !0
      } catch (FC) {
        return console.warn("Couldn't remove the saved match", FC), !1
      }
    }
    const kC = new cC.d({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function GC(CC, FC) {
      const {
        saved: zC,
        removed: IC,
        version: wC
      } = kC.get(), cC = new Set(IC);
      cC.delete(FC), kC.set({
        saved: new Map(zC).set(CC, FC),
        removed: cC,
        version: wC + 1
      })
    }

    function vC(CC) {
      const {
        saved: FC,
        removed: zC,
        version: IC
      } = kC.get();
      kC.set({
        saved: FC,
        removed: new Set(zC).add(CC),
        version: IC + 1
      })
    }

    function pC() {
      return (0, cC.h)(kC)
    }
  },
  11209: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => IC
    });
    const IC = 3,
      wC = 20
  },
  11083: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);