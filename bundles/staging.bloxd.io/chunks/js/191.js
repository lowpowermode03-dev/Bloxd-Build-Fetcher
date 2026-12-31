export const id = 191;
export const ids = [191];
export const modules = {
  11072: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => ZU,
      E: () => IU,
      G: () => xU,
      J: () => rU,
      N: () => WU,
      O: () => qU,
      Q: () => zU,
      T: () => lU,
      e: () => CU,
      h: () => MU,
      j: () => RU,
      l: () => KU,
      m: () => fU,
      q: () => bU,
      r: () => VU,
      t: () => PU,
      u: () => TU,
      w: () => FU
    });
    var EU = aU(153),
      cU = aU(139),
      XU = aU(434),
      dU = aU(11034),
      HU = aU(118),
      sU = aU(125),
      hU = aU(11024),
      DU = aU(11003),
      vU = aU(11012);
    const AU = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      nU = {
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

    function MU(UU) {
      const pU = null === UU.team ? void 0 : (0, EU.kb)(UU.team),
        aU = void 0 === pU ? null : (0, vU.b)(pU);
      return {
        result: UU.result,
        resultKey: null === UU.result ? null : AU[UU.result],
        teamColour: aU,
        teamName: null === aU ? null : UU.team,
        place: UU.left ? null : UU.place,
        kd: (XU = UU.kills, dU = UU.deaths, null === XU || null === dU ? null : {
          kills: XU,
          deaths: dU,
          ratio: 0 === dU ? 0 === XU ? "0.00" : null : (XU / dU).toFixed(2)
        }),
        stats: UU.stats.flatMap((UU => {
          const pU = (0, cU.c)(nU, UU.key);
          return void 0 === pU ? [] : [{
            key: UU.key,
            value: UU.value,
            ...pU
          }]
        })),
        award: UU.award,
        potg: null !== UU.potgEntityId,
        saved: UU.saved,
        left: UU.left
      };
      var XU, dU
    }

    function KU(UU) {
      return Array.isArray(null === UU || void 0 === UU ? void 0 : UU.entries)
    }

    function VU(UU) {
      const pU = UU,
        aU = null === pU || void 0 === pU ? void 0 : pU.report;
      return void 0 !== (null === pU || void 0 === pU ? void 0 : pU.potg) && [null === aU || void 0 === aU ? void 0 : aU.players, null === aU || void 0 === aU ? void 0 : aU.winnerIndices, null === aU || void 0 === aU ? void 0 : aU.svpIndices, null === aU || void 0 === aU ? void 0 : aU.columns, null === aU || void 0 === aU ? void 0 : aU.advanced].every((UU => Array.isArray(UU)))
    }

    function bU(UU) {
      return UU instanceof XU.c && 435 === UU.httpCode && (0, dU.k)(UU.responseBody)
    }

    function CU(UU) {
      const pU = Math.max(0, Math.round(UU / 1e3)),
        aU = Math.floor(pU / 3600),
        EU = Math.floor(pU % 3600 / 60),
        cU = String(pU % 60).padStart(2, "0");
      return aU > 0 ? `${aU}:${String(EU).padStart(2,"0")}:${cU}` : `${EU}:${cU}`
    }

    function rU(UU, pU, aU) {
      return (0, EU.T)(UU, pU, aU)
    }

    function TU(UU) {
      var pU, aU;
      const EU = sU.e,
        XU = null !== (pU = (0, cU.c)(EU, UU)) && void 0 !== pU ? pU : (0, cU.c)(EU, UU.split("_")[0]);
      return null !== (aU = null === XU || void 0 === XU ? void 0 : XU.title) && void 0 !== aU ? aU : null
    }

    function fU(UU, pU, aU) {
      return !pU && UU + dU.g < aU
    }

    function WU(UU, pU) {
      return null !== pU && void 0 !== pU ? pU : UU
    }

    function qU(UU, pU, aU) {
      var EU;
      const cU = null !== (EU = aU.saved.get(UU)) && void 0 !== EU ? EU : pU;
      return null !== cU && aU.removed.has(cU) ? null : cU
    }

    function lU(UU, pU) {
      const aU = qU(UU.key, UU.savedKey, pU),
        EU = null !== aU;
      return EU === UU.saved && aU === UU.savedKey ? UU : {
        ...UU,
        saved: EU,
        savedKey: aU
      }
    }

    function RU(UU) {
      var pU;
      const aU = null === UU.viewerIndex || UU.viewerIndex === UU.ownerIndex ? void 0 : UU.report.players[UU.viewerIndex];
      return (0, DU.i)(UU.report, FU(UU), null !== (pU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : null)
    }

    function FU(UU) {
      var pU, aU;
      return null === UU.ownerIndex ? null : null !== (pU = null === (aU = UU.report.players[UU.ownerIndex]) || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : null
    }

    function PU(UU) {
      return null !== UU.potg && null !== UU.potg.playerIndex && UU.potg.playerIndex === UU.viewerIndex
    }

    function IU(UU) {
      var pU, aU, EU, cU;
      const XU = null !== (pU = null === (aU = UU.potg) || void 0 === aU ? void 0 : aU.playerIndex) && void 0 !== pU ? pU : null;
      return null === XU ? null : null !== (EU = null === (cU = UU.report.players[XU]) || void 0 === cU ? void 0 : cU.name) && void 0 !== EU ? EU : null
    }

    function ZU(UU) {
      var pU;
      return null === UU.potg ? null : null !== (pU = Reflect.get(UU.potg, "entityId")) && void 0 !== pU ? pU : null
    }

    function xU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, hU.e)((0, HU.e)(pU), (0, hU.k)(UU, aU))
    }

    function zU(UU) {
      return void 0 === UU.highlights || !0 === UU.savedMatchesHidden ? null : UU.highlights
    }
  },
  11108: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => bU,
      e: () => CU
    });
    var EU = aU(76),
      cU = aU(3945),
      XU = aU(11080),
      dU = aU(2056),
      HU = aU(11072),
      sU = aU(11086);
    const hU = {
      save: XU.i,
      remove: XU.g
    };

    function DU(UU) {
      const pU = new Error(`Social answered with no ${UU}`);
      return console.error(pU), pU
    }

    function vU(UU, pU, aU) {
      return {
        async getPage(aU, EU) {
          const cU = await dU.e.getMatchHistory(UU, pU, aU, EU);
          if (!(0, HU.l)(cU)) throw DU("match history page");
          return cU
        },
        async getReport(EU) {
          const cU = await dU.e.getMatchReport(UU, EU, aU ? null : pU);
          if (!(0, HU.r)(cU)) throw DU("match report");
          return cU
        },
        saver: aU && (0, sU.d)(UU.type) ? hU : null
      }
    }

    function AU() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const nU = [];

    function MU(UU) {
      return "ok" in UU && UU.ok && nU.unshift(UU.clip), UU
    }
    const KU = {
      save: UU => AU().then((pU => pU.labMatchSaver().save(UU))).then(MU),
      remove: UU => AU().then((pU => pU.labMatchSaver().remove(UU))).then((pU => {
        const aU = nU.findIndex((pU => pU.clipId === UU));
        return pU && aU >= 0 && nU.splice(aU, 1), pU
      }))
    };

    function VU() {
      const UU = Date.now();
      let pU = null;
      const aU = () => (pU ??= AU().then((pU => pU.labMatchHistorySource("matches", UU))), pU);
      return {
        getPage: (UU, pU) => aU().then((aU => aU.getPage(UU, pU))),
        getReport: UU => aU().then((pU => pU.getReport(UU))),
        saver: KU
      }
    }

    function bU(UU, pU, aU, EU) {
      return aU && EU ? VU() : vU(UU, pU, aU)
    }

    function CU(UU, pU) {
      const aU = (0, cU.c)("matchHistory") && UU,
        [dU, HU] = (0, EU.useState)(null),
        sU = (0, XU.m)().version;
      return (0, EU.useEffect)((() => {
        if (!aU) return;
        let UU = !1;
        return AU().then((pU => {
          UU || HU([...nU, ...pU.labSavedClips(Date.now())])
        }), (UU => {
          console.warn("Failed to load sample saved matches", UU)
        })), () => {
          UU = !0
        }
      }), [aU, sU]), aU ? {
        clips: dU,
        saver: KU,
        sample: aU
      } : {
        clips: pU,
        saver: UU ? hU : null,
        sample: aU
      }
    }
  },
  11086: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      e: () => XU
    });
    var EU = aU(1243);

    function cU(UU) {
      return null !== UU && UU !== EU.c.ANONYMOUS
    }

    function XU(UU) {
      switch (UU) {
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
  11080: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU,
      e: () => DU,
      g: () => HU,
      i: () => dU,
      m: () => vU
    });
    var EU = aU(2056),
      cU = aU(1484),
      XU = aU(5625);
    async function dU(UU) {
      try {
        return await EU.e.saveMatchHighlight(await cU.userContextManager.getCurrentUserContext(), UU)
      } catch (pU) {
        return console.warn("Couldn't save the match", pU), {
          error: "failed"
        }
      }
    }
    async function HU(UU) {
      try {
        return await EU.e.removeMatchHighlight(await cU.userContextManager.getCurrentUserContext(), UU), !0
      } catch (pU) {
        return console.warn("Couldn't remove the saved match", pU), !1
      }
    }
    const sU = new XU.c({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function hU(UU, pU) {
      const {
        saved: aU,
        removed: EU,
        version: cU
      } = sU.get(), XU = new Set(EU);
      XU.delete(pU), sU.set({
        saved: new Map(aU).set(UU, pU),
        removed: XU,
        version: cU + 1
      })
    }

    function DU(UU) {
      const {
        saved: pU,
        removed: aU,
        version: EU
      } = sU.get();
      sU.set({
        saved: pU,
        removed: new Set(aU).add(UU),
        version: EU + 1
      })
    }

    function vU() {
      return (0, XU.d)(sU)
    }
  },
  11103: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      d: () => EU
    });
    const EU = 3,
      cU = 20
  },
  10988: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);