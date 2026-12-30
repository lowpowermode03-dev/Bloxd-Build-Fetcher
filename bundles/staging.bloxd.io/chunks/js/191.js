export const id = 191;
export const ids = [191];
export const modules = {
  10943: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => HD,
      C: () => KD,
      G: () => QD,
      H: () => bD,
      I: () => MD,
      M: () => AD,
      N: () => rD,
      R: () => PD,
      d: () => eD,
      e: () => CD,
      f: () => ND,
      i: () => FD,
      k: () => wD,
      m: () => VD,
      q: () => jD,
      t: () => tD,
      u: () => WD,
      w: () => GD
    });
    var cD = aD(148),
      mD = aD(140),
      kD = aD(412),
      TD = aD(10905),
      vD = aD(120),
      nD = aD(128),
      sD = aD(10901),
      ID = aD(10880),
      uD = aD(10894);
    const yD = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      SD = {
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

    function CD(DD) {
      const ED = null === DD.team ? void 0 : (0, cD.gb)(DD.team),
        aD = void 0 === ED ? null : (0, uD.e)(ED);
      return {
        result: DD.result,
        resultKey: null === DD.result ? null : yD[DD.result],
        teamColour: aD,
        teamName: null === aD ? null : DD.team,
        place: DD.left ? null : DD.place,
        kd: (kD = DD.kills, TD = DD.deaths, null === kD || null === TD ? null : {
          kills: kD,
          deaths: TD,
          ratio: 0 === TD ? 0 === kD ? "0.00" : null : (kD / TD).toFixed(2)
        }),
        stats: DD.stats.flatMap((DD => {
          const ED = (0, mD.b)(SD, DD.key);
          return void 0 === ED ? [] : [{
            key: DD.key,
            value: DD.value,
            ...ED
          }]
        })),
        award: DD.award,
        potg: null !== DD.potgEntityId,
        saved: DD.saved,
        left: DD.left
      };
      var kD, TD
    }

    function FD(DD) {
      return Array.isArray(null === DD || void 0 === DD ? void 0 : DD.entries)
    }

    function jD(DD) {
      const ED = DD,
        aD = null === ED || void 0 === ED ? void 0 : ED.report;
      return void 0 !== (null === ED || void 0 === ED ? void 0 : ED.potg) && [null === aD || void 0 === aD ? void 0 : aD.players, null === aD || void 0 === aD ? void 0 : aD.winnerIndices, null === aD || void 0 === aD ? void 0 : aD.svpIndices, null === aD || void 0 === aD ? void 0 : aD.columns, null === aD || void 0 === aD ? void 0 : aD.advanced].every((DD => Array.isArray(DD)))
    }

    function VD(DD) {
      return DD instanceof kD.e && 435 === DD.httpCode && (0, TD.k)(DD.responseBody)
    }

    function eD(DD) {
      const ED = Math.max(0, Math.round(DD / 1e3)),
        aD = Math.floor(ED / 3600),
        cD = Math.floor(ED % 3600 / 60),
        mD = String(ED % 60).padStart(2, "0");
      return aD > 0 ? `${aD}:${String(cD).padStart(2,"0")}:${mD}` : `${cD}:${mD}`
    }

    function bD(DD, ED, aD) {
      return (0, cD.U)(DD, ED, aD)
    }

    function WD(DD) {
      var ED, aD;
      const cD = nD.c,
        kD = null !== (ED = (0, mD.b)(cD, DD)) && void 0 !== ED ? ED : (0, mD.b)(cD, DD.split("_")[0]);
      return null !== (aD = null === kD || void 0 === kD ? void 0 : kD.title) && void 0 !== aD ? aD : null
    }

    function wD(DD, ED, aD) {
      return !ED && DD + TD.g < aD
    }

    function MD(DD, ED) {
      return null !== ED && void 0 !== ED ? ED : DD
    }

    function AD(DD, ED, aD) {
      var cD;
      const mD = null !== (cD = aD.saved.get(DD)) && void 0 !== cD ? cD : ED;
      return null !== mD && aD.removed.has(mD) ? null : mD
    }

    function PD(DD, ED) {
      const aD = AD(DD.key, DD.savedKey, ED),
        cD = null !== aD;
      return cD === DD.saved && aD === DD.savedKey ? DD : {
        ...DD,
        saved: cD,
        savedKey: aD
      }
    }

    function ND(DD) {
      var ED;
      const aD = null === DD.viewerIndex || DD.viewerIndex === DD.ownerIndex ? void 0 : DD.report.players[DD.viewerIndex];
      return (0, ID.k)(DD.report, GD(DD), null !== (ED = null === aD || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : null)
    }

    function GD(DD) {
      var ED, aD;
      return null === DD.ownerIndex ? null : null !== (ED = null === (aD = DD.report.players[DD.ownerIndex]) || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : null
    }

    function tD(DD) {
      return null !== DD.potg && null !== DD.potg.playerIndex && DD.potg.playerIndex === DD.viewerIndex
    }

    function KD(DD) {
      var ED, aD, cD, mD;
      const kD = null !== (ED = null === (aD = DD.potg) || void 0 === aD ? void 0 : aD.playerIndex) && void 0 !== ED ? ED : null;
      return null === kD ? null : null !== (cD = null === (mD = DD.report.players[kD]) || void 0 === mD ? void 0 : mD.name) && void 0 !== cD ? cD : null
    }

    function HD(DD) {
      var ED;
      return null === DD.potg ? null : null !== (ED = Reflect.get(DD.potg, "entityId")) && void 0 !== ED ? ED : null
    }

    function QD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, sD.c)((0, vD.e)(ED), (0, sD.i)(DD, aD))
    }

    function rD(DD) {
      return void 0 === DD.highlights || !0 === DD.savedMatchesHidden ? null : DD.highlights
    }
  },
  10974: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      f: () => jD
    });
    var cD = aD(70),
      mD = aD(3966),
      kD = aD(10946),
      TD = aD(2062),
      vD = aD(10943),
      nD = aD(10953);
    const sD = {
      save: kD.k,
      remove: kD.h
    };

    function ID(DD) {
      const ED = new Error(`Social answered with no ${DD}`);
      return console.error(ED), ED
    }

    function uD() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const yD = [];

    function SD(DD) {
      return "ok" in DD && DD.ok && yD.unshift(DD.clip), DD
    }
    const CD = {
      save: DD => uD().then((ED => ED.labMatchSaver().save(DD))).then(SD),
      remove: DD => uD().then((ED => ED.labMatchSaver().remove(DD))).then((ED => {
        const aD = yD.findIndex((ED => ED.clipId === DD));
        return ED && aD >= 0 && yD.splice(aD, 1), ED
      }))
    };

    function FD(DD, ED, aD, cD) {
      return aD && cD ? function() {
        const DD = Date.now();
        let ED = null;
        const aD = () => (ED ??= uD().then((ED => ED.labMatchHistorySource("matches", DD))), ED);
        return {
          getPage: (DD, ED) => aD().then((aD => aD.getPage(DD, ED))),
          getReport: DD => aD().then((ED => ED.getReport(DD))),
          saver: CD
        }
      }() : function(DD, ED, aD) {
        return {
          async getPage(aD, cD) {
            const mD = await TD.b.getMatchHistory(DD, ED, aD, cD);
            if (!(0, vD.i)(mD)) throw ID("match history page");
            return mD
          },
          async getReport(cD) {
            const mD = await TD.b.getMatchReport(DD, cD, aD ? null : ED);
            if (!(0, vD.q)(mD)) throw ID("match report");
            return mD
          },
          saver: aD && (0, nD.b)(DD.type) ? sD : null
        }
      }(DD, ED, aD)
    }

    function jD(DD, ED) {
      const aD = (0, mD.g)("matchHistory") && DD,
        [TD, vD] = (0, cD.useState)(null),
        nD = (0, kD.o)().version;
      return (0, cD.useEffect)((() => {
        if (!aD) return;
        let DD = !1;
        return uD().then((ED => {
          DD || vD([...yD, ...ED.labSavedClips(Date.now())])
        }), (DD => {
          console.warn("Failed to load sample saved matches", DD)
        })), () => {
          DD = !0
        }
      }), [aD, nD]), aD ? {
        clips: TD,
        saver: CD,
        sample: aD
      } : {
        clips: ED,
        saver: DD ? sD : null,
        sample: aD
      }
    }
  },
  10953: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      e: () => kD
    });
    var cD = aD(1222);

    function mD(DD) {
      return null !== DD && DD !== cD.e.ANONYMOUS
    }

    function kD(DD) {
      switch (DD) {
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
  10946: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD,
      g: () => ID,
      h: () => vD,
      k: () => TD,
      o: () => uD
    });
    var cD = aD(2062),
      mD = aD(1456),
      kD = aD(7321);
    async function TD(DD) {
      try {
        return await cD.b.saveMatchHighlight(await mD.userContextManager.getCurrentUserContext(), DD)
      } catch (ED) {
        return console.warn("Couldn't save the match", ED), {
          error: "failed"
        }
      }
    }
    async function vD(DD) {
      try {
        return await cD.b.removeMatchHighlight(await mD.userContextManager.getCurrentUserContext(), DD), !0
      } catch (ED) {
        return console.warn("Couldn't remove the saved match", ED), !1
      }
    }
    const nD = new kD.e({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function sD(DD, ED) {
      const {
        saved: aD,
        removed: cD,
        version: mD
      } = nD.get(), kD = new Set(cD);
      kD.delete(ED), nD.set({
        saved: new Map(aD).set(DD, ED),
        removed: kD,
        version: mD + 1
      })
    }

    function ID(DD) {
      const {
        saved: ED,
        removed: aD,
        version: cD
      } = nD.get();
      nD.set({
        saved: ED,
        removed: new Set(aD).add(DD),
        version: cD + 1
      })
    }

    function uD() {
      return (0, kD.i)(nD)
    }
  },
  10964: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => cD
    });
    const cD = 3,
      mD = 20
  },
  10867: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);