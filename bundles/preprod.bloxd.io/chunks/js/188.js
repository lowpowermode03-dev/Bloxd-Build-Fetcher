export const id = 188;
export const ids = [188];
export const modules = {
  10278: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      d: () => KV
    });
    var kV = FV(2019),
      iV = FV(10237),
      lV = FV(10247),
      fV = FV(10242);
    const KV = {
      save: fV.j,
      remove: fV.h
    };

    function yV(VV) {
      const GV = new Error(`Social answered with no ${VV}`);
      return console.error(GV), GV
    }

    function IV(VV, GV, FV) {
      return {
        async getPage(FV, lV) {
          const fV = await kV.e.getMatchHistory(VV, GV, FV, lV);
          if (!(0, iV.n)(fV)) throw yV("match history page");
          return fV
        },
        async getReport(lV) {
          const fV = await kV.e.getMatchReport(VV, lV, FV ? null : GV);
          if (!(0, iV.s)(fV)) throw yV("match report");
          return fV
        },
        saver: FV && (0, lV.c)(VV.type) ? KV : null
      }
    }
  },
  10237: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => aV,
      C: () => pV,
      F: () => BV,
      G: () => wV,
      K: () => tV,
      O: () => qV,
      Q: () => mV,
      T: () => AV,
      c: () => YV,
      g: () => jV,
      k: () => TV,
      n: () => RV,
      p: () => OV,
      r: () => gV,
      s: () => eV,
      v: () => cV,
      y: () => oV
    });
    var kV = FV(169),
      iV = FV(162),
      lV = FV(453),
      fV = FV(10212),
      KV = FV(138),
      yV = FV(146),
      IV = FV(10203),
      dV = FV(10189),
      XV = FV(10196);
    const MV = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      LV = {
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

    function jV(VV) {
      const GV = null === VV.team ? void 0 : (0, kV.hb)(VV.team),
        FV = void 0 === GV ? null : (0, XV.d)(GV);
      return {
        result: VV.result,
        resultKey: null === VV.result ? null : MV[VV.result],
        teamColour: FV,
        teamName: null === FV ? null : VV.team,
        place: VV.left ? null : VV.place,
        kd: (lV = VV.kills, fV = VV.deaths, null === lV || null === fV ? null : {
          kills: lV,
          deaths: fV,
          ratio: 0 === fV ? 0 === lV ? "0.00" : null : (lV / fV).toFixed(2)
        }),
        stats: VV.stats.flatMap((VV => {
          const GV = (0, iV.d)(LV, VV.key);
          return void 0 === GV ? [] : [{
            key: VV.key,
            value: VV.value,
            ...GV
          }]
        })),
        award: VV.award,
        potg: null !== VV.potgEntityId,
        saved: VV.saved,
        left: VV.left
      };
      var lV, fV
    }

    function RV(VV) {
      return Array.isArray(null === VV || void 0 === VV ? void 0 : VV.entries)
    }

    function eV(VV) {
      const GV = VV,
        FV = null === GV || void 0 === GV ? void 0 : GV.report;
      return void 0 !== (null === GV || void 0 === GV ? void 0 : GV.potg) && [null === FV || void 0 === FV ? void 0 : FV.players, null === FV || void 0 === FV ? void 0 : FV.winnerIndices, null === FV || void 0 === FV ? void 0 : FV.svpIndices, null === FV || void 0 === FV ? void 0 : FV.columns, null === FV || void 0 === FV ? void 0 : FV.advanced].every((VV => Array.isArray(VV)))
    }

    function gV(VV) {
      return VV instanceof lV.e && 435 === VV.httpCode && (0, fV.g)(VV.responseBody)
    }

    function YV(VV) {
      const GV = Math.max(0, Math.round(VV / 1e3)),
        FV = Math.floor(GV / 3600),
        kV = Math.floor(GV % 3600 / 60),
        iV = String(GV % 60).padStart(2, "0");
      return FV > 0 ? `${FV}:${String(kV).padStart(2,"0")}:${iV}` : `${kV}:${iV}`
    }

    function wV(VV, GV, FV) {
      return (0, kV.R)(VV, GV, FV)
    }

    function oV(VV) {
      var GV, FV;
      const kV = yV.d,
        lV = null !== (GV = (0, iV.d)(kV, VV)) && void 0 !== GV ? GV : (0, iV.d)(kV, VV.split("_")[0]);
      return null !== (FV = null === lV || void 0 === lV ? void 0 : lV.title) && void 0 !== FV ? FV : null
    }

    function OV(VV, GV, FV) {
      return !GV && VV + fV.e < FV
    }

    function tV(VV, GV) {
      return null !== GV && void 0 !== GV ? GV : VV
    }

    function qV(VV, GV, FV) {
      var kV;
      const iV = null !== (kV = FV.saved.get(VV)) && void 0 !== kV ? kV : GV;
      return null !== iV && FV.removed.has(iV) ? null : iV
    }

    function AV(VV, GV) {
      const FV = qV(VV.key, VV.savedKey, GV),
        kV = null !== FV;
      return kV === VV.saved && FV === VV.savedKey ? VV : {
        ...VV,
        saved: kV,
        savedKey: FV
      }
    }

    function TV(VV) {
      var GV, FV;
      const kV = null === VV.ownerIndex ? void 0 : VV.report.players[VV.ownerIndex],
        iV = null === VV.viewerIndex || VV.viewerIndex === VV.ownerIndex ? void 0 : VV.report.players[VV.viewerIndex];
      return (0, dV.j)(VV.report, null !== (GV = null === kV || void 0 === kV ? void 0 : kV.id) && void 0 !== GV ? GV : null, null !== (FV = null === iV || void 0 === iV ? void 0 : iV.id) && void 0 !== FV ? FV : null)
    }

    function cV(VV) {
      return null !== VV.potg && null !== VV.potg.playerIndex && VV.potg.playerIndex === VV.viewerIndex
    }

    function pV(VV) {
      var GV, FV, kV, iV;
      const lV = null !== (GV = null === (FV = VV.potg) || void 0 === FV ? void 0 : FV.playerIndex) && void 0 !== GV ? GV : null;
      return null === lV ? null : null !== (kV = null === (iV = VV.report.players[lV]) || void 0 === iV ? void 0 : iV.name) && void 0 !== kV ? kV : null
    }

    function aV(VV) {
      var GV;
      return null === VV.potg ? null : null !== (GV = Reflect.get(VV.potg, "entityId")) && void 0 !== GV ? GV : null
    }

    function BV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kV = (0, KV.b)(GV);
      return (0, IV.h)(kV, (0, IV.m)(VV, null === FV ? {
        from: "start"
      } : {
        from: "playOfTheGame",
        followEntityId: FV
      }))
    }

    function mV(VV) {
      return void 0 === VV.highlights || !0 === VV.savedMatchesHidden ? null : VV.highlights
    }
  },
  10247: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      d: () => lV
    });
    var kV = FV(1227);

    function iV(VV) {
      return null !== VV && VV !== kV.d.ANONYMOUS
    }

    function lV(VV) {
      switch (VV) {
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
  10242: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      g: () => XV,
      h: () => yV,
      j: () => KV,
      n: () => MV
    });
    var kV = FV(2019),
      iV = FV(1475),
      lV = FV(76),
      fV = FV(1692);
    async function KV(VV) {
      try {
        return await kV.e.saveMatchHighlight(await iV.userContextManager.getCurrentUserContext(), VV)
      } catch (GV) {
        return console.warn("Couldn't save the match", GV), {
          error: "failed"
        }
      }
    }
    async function yV(VV) {
      try {
        return await kV.e.removeMatchHighlight(await iV.userContextManager.getCurrentUserContext(), VV), !0
      } catch (GV) {
        return console.warn("Couldn't remove the saved match", GV), !1
      }
    }
    const IV = new class {
      constructor(VV) {
        this.value = VV, this.listeners = new fV.b
      }
      get() {
        return this.value
      }
      set(VV) {
        this.value = VV, this.listeners.forEach((VV => {
          VV()
        }))
      }
      subscribe(VV) {
        return this.listeners.add(VV)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function dV(VV, GV) {
      const {
        saved: FV,
        removed: kV,
        version: iV
      } = IV.get(), lV = new Set(kV);
      lV.delete(GV), IV.set({
        saved: new Map(FV).set(VV, GV),
        removed: lV,
        version: iV + 1
      })
    }

    function XV(VV) {
      const {
        saved: GV,
        removed: FV,
        version: kV
      } = IV.get();
      IV.set({
        saved: GV,
        removed: new Set(FV).add(VV),
        version: kV + 1
      })
    }

    function MV() {
      return function(VV) {
        const [GV, FV] = (0, lV.useState)((() => VV.get()));
        return (0, lV.useEffect)((() => {
          const GV = () => {
            FV((() => VV.get()))
          };
          return GV(), VV.subscribe(GV)
        }), [VV]), GV
      }(IV)
    }
  },
  10263: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      g: () => kV
    });
    const kV = 3,
      iV = 20
  },
  10176: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);