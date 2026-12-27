export const id = 189;
export const ids = [189];
export const modules = {
  10707: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => nZ,
      B: () => SZ,
      F: () => MZ,
      G: () => eZ,
      K: () => XZ,
      M: () => oZ,
      N: () => cZ,
      Q: () => bZ,
      T: () => dZ,
      U: () => AZ,
      c: () => hZ,
      f: () => vZ,
      j: () => WZ,
      m: () => uZ,
      q: () => JZ,
      r: () => zZ,
      v: () => qZ,
      z: () => LZ
    });
    var aZ = QZ(167),
      sZ = QZ(155),
      GZ = QZ(459),
      pZ = QZ(10654),
      yZ = QZ(137),
      rZ = QZ(143),
      NZ = QZ(10645),
      gZ = QZ(10630),
      IZ = QZ(10638);
    const CZ = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      KZ = {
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

    function vZ(ZZ) {
      const fZ = null === ZZ.team ? void 0 : (0, aZ.mb)(ZZ.team),
        QZ = void 0 === fZ ? null : (0, IZ.b)(fZ);
      return {
        result: ZZ.result,
        resultKey: null === ZZ.result ? null : CZ[ZZ.result],
        teamColour: QZ,
        teamName: null === QZ ? null : ZZ.team,
        place: ZZ.left ? null : ZZ.place,
        kd: (GZ = ZZ.kills, pZ = ZZ.deaths, null === GZ || null === pZ ? null : {
          kills: GZ,
          deaths: pZ,
          ratio: 0 === pZ ? 0 === GZ ? "0.00" : null : (GZ / pZ).toFixed(2)
        }),
        stats: ZZ.stats.flatMap((ZZ => {
          const fZ = (0, sZ.e)(KZ, ZZ.key);
          return void 0 === fZ ? [] : [{
            key: ZZ.key,
            value: ZZ.value,
            ...fZ
          }]
        })),
        award: ZZ.award,
        potg: null !== ZZ.potgEntityId,
        saved: ZZ.saved,
        left: ZZ.left
      };
      var GZ, pZ
    }

    function uZ(ZZ) {
      return Array.isArray(null === ZZ || void 0 === ZZ ? void 0 : ZZ.entries)
    }

    function qZ(ZZ) {
      const fZ = ZZ,
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.report;
      return void 0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.potg) && [null === QZ || void 0 === QZ ? void 0 : QZ.players, null === QZ || void 0 === QZ ? void 0 : QZ.winnerIndices, null === QZ || void 0 === QZ ? void 0 : QZ.svpIndices, null === QZ || void 0 === QZ ? void 0 : QZ.columns, null === QZ || void 0 === QZ ? void 0 : QZ.advanced].every((ZZ => Array.isArray(ZZ)))
    }

    function zZ(ZZ) {
      return ZZ instanceof GZ.e && 435 === ZZ.httpCode && (0, pZ.j)(ZZ.responseBody)
    }

    function hZ(ZZ) {
      const fZ = Math.max(0, Math.round(ZZ / 1e3)),
        QZ = Math.floor(fZ / 3600),
        aZ = Math.floor(fZ % 3600 / 60),
        sZ = String(fZ % 60).padStart(2, "0");
      return QZ > 0 ? `${QZ}:${String(aZ).padStart(2,"0")}:${sZ}` : `${aZ}:${sZ}`
    }

    function oZ(ZZ, fZ, QZ) {
      return (0, aZ.W)(ZZ, fZ, QZ)
    }

    function nZ(ZZ) {
      var fZ, QZ;
      const aZ = rZ.e,
        GZ = null !== (fZ = (0, sZ.e)(aZ, ZZ)) && void 0 !== fZ ? fZ : (0, sZ.e)(aZ, ZZ.split("_")[0]);
      return null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.title) && void 0 !== QZ ? QZ : null
    }

    function JZ(ZZ, fZ, QZ) {
      return !fZ && ZZ + pZ.f < QZ
    }

    function cZ(ZZ, fZ) {
      return null !== fZ && void 0 !== fZ ? fZ : ZZ
    }

    function bZ(ZZ, fZ, QZ) {
      var aZ;
      const sZ = null !== (aZ = QZ.saved.get(ZZ)) && void 0 !== aZ ? aZ : fZ;
      return null !== sZ && QZ.removed.has(sZ) ? null : sZ
    }

    function AZ(ZZ, fZ) {
      const QZ = bZ(ZZ.key, ZZ.savedKey, fZ),
        aZ = null !== QZ;
      return aZ === ZZ.saved && QZ === ZZ.savedKey ? ZZ : {
        ...ZZ,
        saved: aZ,
        savedKey: QZ
      }
    }

    function WZ(ZZ) {
      var fZ;
      const QZ = null === ZZ.viewerIndex || ZZ.viewerIndex === ZZ.ownerIndex ? void 0 : ZZ.report.players[ZZ.viewerIndex];
      return (0, gZ.g)(ZZ.report, SZ(ZZ), null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null)
    }

    function SZ(ZZ) {
      var fZ, QZ;
      return null === ZZ.ownerIndex ? null : null !== (fZ = null === (QZ = ZZ.report.players[ZZ.ownerIndex]) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null
    }

    function LZ(ZZ) {
      return null !== ZZ.potg && null !== ZZ.potg.playerIndex && ZZ.potg.playerIndex === ZZ.viewerIndex
    }

    function eZ(ZZ) {
      var fZ, QZ, aZ, sZ;
      const GZ = null !== (fZ = null === (QZ = ZZ.potg) || void 0 === QZ ? void 0 : QZ.playerIndex) && void 0 !== fZ ? fZ : null;
      return null === GZ ? null : null !== (aZ = null === (sZ = ZZ.report.players[GZ]) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : null
    }

    function MZ(ZZ) {
      var fZ;
      return null === ZZ.potg ? null : null !== (fZ = Reflect.get(ZZ.potg, "entityId")) && void 0 !== fZ ? fZ : null
    }

    function XZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, NZ.i)((0, yZ.d)(fZ), (0, NZ.m)(ZZ, QZ))
    }

    function dZ(ZZ) {
      return void 0 === ZZ.highlights || !0 === ZZ.savedMatchesHidden ? null : ZZ.highlights
    }
  },
  10735: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      g: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(10740),
      GZ = QZ(10713),
      pZ = QZ(1957),
      yZ = QZ(10707),
      rZ = QZ(10719);
    const NZ = {
      save: GZ.g,
      remove: GZ.d
    };

    function gZ(ZZ) {
      const fZ = new Error(`Social answered with no ${ZZ}`);
      return console.error(fZ), fZ
    }

    function IZ() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const CZ = [];

    function KZ(ZZ) {
      return "ok" in ZZ && ZZ.ok && CZ.unshift(ZZ.clip), ZZ
    }
    const vZ = {
      save: ZZ => IZ().then((fZ => fZ.labMatchSaver().save(ZZ))).then(KZ),
      remove: ZZ => IZ().then((fZ => fZ.labMatchSaver().remove(ZZ))).then((fZ => {
        const QZ = CZ.findIndex((fZ => fZ.clipId === ZZ));
        return fZ && QZ >= 0 && CZ.splice(QZ, 1), fZ
      }))
    };

    function uZ(ZZ, fZ, QZ, aZ) {
      return QZ && aZ ? function() {
        const ZZ = Date.now();
        let fZ = null;
        const QZ = () => (fZ ??= IZ().then((fZ => fZ.labMatchHistorySource("matches", ZZ))), fZ);
        return {
          getPage: (ZZ, fZ) => QZ().then((QZ => QZ.getPage(ZZ, fZ))),
          getReport: ZZ => QZ().then((fZ => fZ.getReport(ZZ))),
          saver: vZ
        }
      }() : function(ZZ, fZ, QZ) {
        return {
          async getPage(QZ, aZ) {
            const sZ = await pZ.c.getMatchHistory(ZZ, fZ, QZ, aZ);
            if (!(0, yZ.m)(sZ)) throw gZ("match history page");
            return sZ
          },
          async getReport(aZ) {
            const sZ = await pZ.c.getMatchReport(ZZ, aZ, QZ ? null : fZ);
            if (!(0, yZ.v)(sZ)) throw gZ("match report");
            return sZ
          },
          saver: QZ && (0, rZ.e)(ZZ.type) ? NZ : null
        }
      }(ZZ, fZ, QZ)
    }

    function qZ(ZZ, fZ) {
      const QZ = (0, sZ.b)("matchHistory") && ZZ,
        [pZ, yZ] = (0, aZ.useState)(null),
        rZ = (0, GZ.k)().version;
      return (0, aZ.useEffect)((() => {
        if (!QZ) return;
        let ZZ = !1;
        return IZ().then((fZ => {
          ZZ || yZ([...CZ, ...fZ.labSavedClips(Date.now())])
        }), (ZZ => {
          console.warn("Failed to load sample saved matches", ZZ)
        })), () => {
          ZZ = !0
        }
      }), [QZ, rZ]), QZ ? {
        clips: pZ,
        saver: vZ,
        sample: QZ
      } : {
        clips: fZ,
        saver: ZZ ? NZ : null,
        sample: QZ
      }
    }
  },
  10719: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ,
      h: () => GZ
    });
    var aZ = QZ(1203);

    function sZ(ZZ) {
      return null !== ZZ && ZZ !== aZ.e.ANONYMOUS
    }

    function GZ(ZZ) {
      switch (ZZ) {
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
  10713: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ,
      c: () => IZ,
      d: () => rZ,
      g: () => yZ,
      k: () => CZ
    });
    var aZ = QZ(1957),
      sZ = QZ(1428),
      GZ = QZ(74),
      pZ = QZ(1610);
    async function yZ(ZZ) {
      try {
        return await aZ.c.saveMatchHighlight(await sZ.userContextManager.getCurrentUserContext(), ZZ)
      } catch (fZ) {
        return console.warn("Couldn't save the match", fZ), {
          error: "failed"
        }
      }
    }
    async function rZ(ZZ) {
      try {
        return await aZ.c.removeMatchHighlight(await sZ.userContextManager.getCurrentUserContext(), ZZ), !0
      } catch (fZ) {
        return console.warn("Couldn't remove the saved match", fZ), !1
      }
    }
    const NZ = new class {
      constructor(ZZ) {
        this.value = ZZ, this.listeners = new pZ.b
      }
      get() {
        return this.value
      }
      set(ZZ) {
        this.value = ZZ, this.listeners.forEach((ZZ => {
          ZZ()
        }))
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function gZ(ZZ, fZ) {
      const {
        saved: QZ,
        removed: aZ,
        version: sZ
      } = NZ.get(), GZ = new Set(aZ);
      GZ.delete(fZ), NZ.set({
        saved: new Map(QZ).set(ZZ, fZ),
        removed: GZ,
        version: sZ + 1
      })
    }

    function IZ(ZZ) {
      const {
        saved: fZ,
        removed: QZ,
        version: aZ
      } = NZ.get();
      NZ.set({
        saved: fZ,
        removed: new Set(QZ).add(ZZ),
        version: aZ + 1
      })
    }

    function CZ() {
      return function(ZZ) {
        const [fZ, QZ] = (0, GZ.useState)((() => ZZ.get()));
        return (0, GZ.useEffect)((() => {
          const fZ = () => {
            QZ((() => ZZ.get()))
          };
          return fZ(), ZZ.subscribe(fZ)
        }), [ZZ]), fZ
      }(NZ)
    }
  },
  10740: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ
    });
    var aZ = QZ(7033),
      sZ = QZ(7029);
    const GZ = (0, QZ(7022).e)({
      id: "seed",
      title: "Sample data",
      linkedOnly: !0,
      options: {
        matchHistory: (0, sZ.o)({
          label: "Match history",
          hint: "Your profile shows sample matches and saved matches",
          default: !1
        })
      }
    });

    function pZ(ZZ) {
      (0, aZ.e)(GZ);
      return !1
    }
  },
  10728: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => aZ
    });
    const aZ = 3,
      sZ = 20
  },
  10609: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);