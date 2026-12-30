export const id = 190;
export const ids = [190];
export const modules = {
  11053: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => CK,
      C: () => bK,
      G: () => DK,
      K: () => uK,
      N: () => gK,
      Q: () => IK,
      T: () => JK,
      V: () => LK,
      c: () => PK,
      e: () => jK,
      h: () => HK,
      i: () => tK,
      l: () => qK,
      p: () => cK,
      r: () => RK,
      s: () => NK,
      w: () => YK,
      y: () => hK
    });
    var pK = iK(146),
      aK = iK(137),
      AK = iK(414),
      XK = iK(11004),
      VK = iK(110),
      rK = iK(117),
      QK = iK(10993),
      WK = iK(10973),
      UK = iK(10979);
    const vK = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      sK = {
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

    function jK(KK) {
      const wK = null === KK.team ? void 0 : (0, pK.db)(KK.team),
        iK = void 0 === wK ? null : (0, UK.d)(wK);
      return {
        result: KK.result,
        resultKey: null === KK.result ? null : vK[KK.result],
        teamColour: iK,
        teamName: null === iK ? null : KK.team,
        place: KK.left ? null : KK.place,
        kd: (AK = KK.kills, XK = KK.deaths, null === AK || null === XK ? null : {
          kills: AK,
          deaths: XK,
          ratio: 0 === XK ? 0 === AK ? "0.00" : null : (AK / XK).toFixed(2)
        }),
        stats: KK.stats.flatMap((KK => {
          const wK = (0, aK.b)(sK, KK.key);
          return void 0 === wK ? [] : [{
            key: KK.key,
            value: KK.value,
            ...wK
          }]
        })),
        award: KK.award,
        potg: null !== KK.potgEntityId,
        saved: KK.saved,
        left: KK.left
      };
      var AK, XK
    }

    function tK(KK) {
      return Array.isArray(null === KK || void 0 === KK ? void 0 : KK.entries)
    }

    function RK(KK) {
      const wK = KK,
        iK = null === wK || void 0 === wK ? void 0 : wK.report;
      return void 0 !== (null === wK || void 0 === wK ? void 0 : wK.potg) && [null === iK || void 0 === iK ? void 0 : iK.players, null === iK || void 0 === iK ? void 0 : iK.winnerIndices, null === iK || void 0 === iK ? void 0 : iK.svpIndices, null === iK || void 0 === iK ? void 0 : iK.columns, null === iK || void 0 === iK ? void 0 : iK.advanced].every((KK => Array.isArray(KK)))
    }

    function cK(KK) {
      return KK instanceof AK.b && 435 === KK.httpCode && (0, XK.g)(KK.responseBody)
    }

    function PK(KK) {
      const wK = Math.max(0, Math.round(KK / 1e3)),
        iK = Math.floor(wK / 3600),
        pK = Math.floor(wK % 3600 / 60),
        aK = String(wK % 60).padStart(2, "0");
      return iK > 0 ? `${iK}:${String(pK).padStart(2,"0")}:${aK}` : `${pK}:${aK}`
    }

    function uK(KK, wK, iK) {
      return (0, pK.T)(KK, wK, iK)
    }

    function YK(KK) {
      var wK, iK;
      const pK = rK.d,
        AK = null !== (wK = (0, aK.b)(pK, KK)) && void 0 !== wK ? wK : (0, aK.b)(pK, KK.split("_")[0]);
      return null !== (iK = null === AK || void 0 === AK ? void 0 : AK.title) && void 0 !== iK ? iK : null
    }

    function qK(KK, wK, iK) {
      return !wK && KK + XK.f < iK
    }

    function gK(KK, wK) {
      return null !== wK && void 0 !== wK ? wK : KK
    }

    function IK(KK, wK, iK) {
      var pK;
      const aK = null !== (pK = iK.saved.get(KK)) && void 0 !== pK ? pK : wK;
      return null !== aK && iK.removed.has(aK) ? null : aK
    }

    function LK(KK, wK) {
      const iK = IK(KK.key, KK.savedKey, wK),
        pK = null !== iK;
      return pK === KK.saved && iK === KK.savedKey ? KK : {
        ...KK,
        saved: pK,
        savedKey: iK
      }
    }

    function HK(KK) {
      var wK;
      const iK = null === KK.viewerIndex || KK.viewerIndex === KK.ownerIndex ? void 0 : KK.report.players[KK.viewerIndex];
      return (0, WK.i)(KK.report, hK(KK), null !== (wK = null === iK || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : null)
    }

    function hK(KK) {
      var wK, iK;
      return null === KK.ownerIndex ? null : null !== (wK = null === (iK = KK.report.players[KK.ownerIndex]) || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : null
    }

    function NK(KK) {
      return null !== KK.potg && null !== KK.potg.playerIndex && KK.potg.playerIndex === KK.viewerIndex
    }

    function bK(KK) {
      var wK, iK, pK, aK;
      const AK = null !== (wK = null === (iK = KK.potg) || void 0 === iK ? void 0 : iK.playerIndex) && void 0 !== wK ? wK : null;
      return null === AK ? null : null !== (pK = null === (aK = KK.report.players[AK]) || void 0 === aK ? void 0 : aK.name) && void 0 !== pK ? pK : null
    }

    function CK(KK) {
      var wK;
      return null === KK.potg ? null : null !== (wK = Reflect.get(KK.potg, "entityId")) && void 0 !== wK ? wK : null
    }

    function DK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, QK.d)((0, VK.d)(wK), (0, QK.h)(KK, iK))
    }

    function JK(KK) {
      return void 0 === KK.highlights || !0 === KK.savedMatchesHidden ? null : KK.highlights
    }
  },
  11095: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => tK,
      f: () => RK
    });
    var pK = iK(59),
      aK = iK(3920),
      AK = iK(11062),
      XK = iK(2018),
      VK = iK(11053),
      rK = iK(11071);
    const QK = {
      save: AK.h,
      remove: AK.f
    };

    function WK(KK) {
      const wK = new Error(`Social answered with no ${KK}`);
      return console.error(wK), wK
    }

    function UK() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const vK = [];

    function sK(KK) {
      return "ok" in KK && KK.ok && vK.unshift(KK.clip), KK
    }
    const jK = {
      save: KK => UK().then((wK => wK.labMatchSaver().save(KK))).then(sK),
      remove: KK => UK().then((wK => wK.labMatchSaver().remove(KK))).then((wK => {
        const iK = vK.findIndex((wK => wK.clipId === KK));
        return wK && iK >= 0 && vK.splice(iK, 1), wK
      }))
    };

    function tK(KK, wK, iK, pK) {
      return iK && pK ? function() {
        const KK = Date.now();
        let wK = null;
        const iK = () => (wK ??= UK().then((wK => wK.labMatchHistorySource("matches", KK))), wK);
        return {
          getPage: (KK, wK) => iK().then((iK => iK.getPage(KK, wK))),
          getReport: KK => iK().then((wK => wK.getReport(KK))),
          saver: jK
        }
      }() : function(KK, wK, iK) {
        return {
          async getPage(iK, pK) {
            const aK = await XK.e.getMatchHistory(KK, wK, iK, pK);
            if (!(0, VK.i)(aK)) throw WK("match history page");
            return aK
          },
          async getReport(pK) {
            const aK = await XK.e.getMatchReport(KK, pK, iK ? null : wK);
            if (!(0, VK.r)(aK)) throw WK("match report");
            return aK
          },
          saver: iK && (0, rK.b)(KK.type) ? QK : null
        }
      }(KK, wK, iK)
    }

    function RK(KK, wK) {
      const iK = (0, aK.h)("matchHistory") && KK,
        [XK, VK] = (0, pK.useState)(null),
        rK = (0, AK.l)().version;
      return (0, pK.useEffect)((() => {
        if (!iK) return;
        let KK = !1;
        return UK().then((wK => {
          KK || VK([...vK, ...wK.labSavedClips(Date.now())])
        }), (KK => {
          console.warn("Failed to load sample saved matches", KK)
        })), () => {
          KK = !0
        }
      }), [iK, rK]), iK ? {
        clips: XK,
        saver: jK,
        sample: iK
      } : {
        clips: wK,
        saver: KK ? QK : null,
        sample: iK
      }
    }
  },
  11071: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    var pK = iK(1170);

    function aK(KK) {
      return null !== KK && KK !== pK.b.ANONYMOUS
    }

    function AK(KK) {
      switch (KK) {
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
  11062: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      e: () => UK,
      f: () => rK,
      h: () => VK,
      l: () => vK
    });
    var pK = iK(2018),
      aK = iK(1403),
      AK = iK(59),
      XK = iK(1612);
    async function VK(KK) {
      try {
        return await pK.e.saveMatchHighlight(await aK.userContextManager.getCurrentUserContext(), KK)
      } catch (wK) {
        return console.warn("Couldn't save the match", wK), {
          error: "failed"
        }
      }
    }
    async function rK(KK) {
      try {
        return await pK.e.removeMatchHighlight(await aK.userContextManager.getCurrentUserContext(), KK), !0
      } catch (wK) {
        return console.warn("Couldn't remove the saved match", wK), !1
      }
    }
    const QK = new class {
      constructor(KK) {
        this.value = KK, this.listeners = new XK.b
      }
      get() {
        return this.value
      }
      set(KK) {
        this.value = KK, this.listeners.forEach((KK => {
          KK()
        }))
      }
      subscribe(KK) {
        return this.listeners.add(KK)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function WK(KK, wK) {
      const {
        saved: iK,
        removed: pK,
        version: aK
      } = QK.get(), AK = new Set(pK);
      AK.delete(wK), QK.set({
        saved: new Map(iK).set(KK, wK),
        removed: AK,
        version: aK + 1
      })
    }

    function UK(KK) {
      const {
        saved: wK,
        removed: iK,
        version: pK
      } = QK.get();
      QK.set({
        saved: wK,
        removed: new Set(iK).add(KK),
        version: pK + 1
      })
    }

    function vK() {
      return function(KK) {
        const [wK, iK] = (0, AK.useState)((() => KK.get()));
        return (0, AK.useEffect)((() => {
          const wK = () => {
            iK((() => KK.get()))
          };
          return wK(), KK.subscribe(wK)
        }), [KK]), wK
      }(QK)
    }
  },
  11079: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => pK
    });
    const pK = 3,
      aK = 20
  },
  10956: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);