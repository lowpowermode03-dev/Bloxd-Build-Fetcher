export const id = 295;
export const ids = [294, 295, 317];
export const modules = {
  42557: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      d: () => KZ,
      g: () => uZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(4768),
      pZ = QZ(42574),
      yZ = QZ(42606),
      rZ = QZ(1509),
      NZ = QZ(42560),
      gZ = QZ(42598),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        achievementKey: fZ,
        unlockedAt: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: sZ
      } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
      if (!yZ || !CZ) return null;
      const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
      return (0, IZ.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: KZ,
        children: (0, IZ.jsx)(NZ.d, {
          scope: yZ.scope,
          id: yZ.name,
          locked: !1
        })
      })
    }

    function KZ(ZZ) {
      var fZ;
      let {
        unlock: QZ,
        onPick: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, rZ.J)(), GZ = null === QZ.achKey ? null : pZ.e.getDefinition(QZ.achKey);
      if (null !== QZ.achKey && !GZ) return null;
      const yZ = null !== QZ.achKey ? (0, IZ.jsx)(CZ, {
        achievementKey: QZ.achKey,
        unlockedAt: QZ.achUnlockedAt
      }) : (0, IZ.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sZ("achievements:secretTitle"),
        children: (0, IZ.jsx)(vZ, {
          scope: QZ.achScope
        })
      });
      return aZ ? (0, IZ.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.title) && void 0 !== fZ ? fZ : sZ("achievements:secretTitle"),
        onClick: aZ,
        children: yZ
      }) : yZ
    }

    function vZ(ZZ) {
      let {
        scope: fZ
      } = ZZ;
      return (0, IZ.jsx)(NZ.d, {
        scope: fZ,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function uZ(ZZ) {
      return pZ.e.getKnownKeys(ZZ)
    }

    function qZ(ZZ) {
      let {
        showcase: fZ,
        compact: QZ = !1,
        showsEmptySlots: aZ = !1,
        onPick: GZ
      } = ZZ;
      const rZ = uZ(fZ);
      return (0, IZ.jsx)("div", {
        className: sZ()("AchievementShowcaseBanner", {
          Compact: QZ
        }),
        children: Array.from({
          length: aZ ? yZ.c : rZ.length
        }, ((ZZ, fZ) => {
          const aZ = fZ < rZ.length ? rZ[fZ] : null,
            yZ = null === aZ ? null : pZ.e.getDefinition(aZ),
            NZ = (0, IZ.jsxs)(IZ.Fragment, {
              children: [null !== aZ && (0, IZ.jsx)(CZ, {
                achievementKey: aZ,
                unlockedAt: null
              }), !QZ && yZ && (0, IZ.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: yZ.title
              })]
            });
          return GZ && null !== aZ && yZ ? (0, IZ.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": yZ.title,
            onClick: () => {
              GZ(aZ)
            },
            children: NZ
          }, aZ) : (0, IZ.jsx)("div", {
            className: sZ()("AchievementShowcaseSlot", {
              Empty: null === yZ
            }),
            children: NZ
          }, null !== aZ && void 0 !== aZ ? aZ : `empty${fZ}`)
        }))
      })
    }
  },
  42551: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      ProfileCardAchievements: () => CZ,
      default: () => IZ
    });
    QZ(42554);
    var aZ = QZ(42144),
      sZ = QZ(1509),
      GZ = QZ(1829),
      pZ = QZ(42557),
      yZ = QZ(42598),
      rZ = QZ(42612),
      NZ = QZ(42620),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        player: fZ
      } = ZZ;
      const QZ = (0, rZ.usePlayerAchievements)((0, rZ.getPlayerAchievementsRequest)(fZ));
      return "loaded" === QZ.status && null !== QZ.response.achView && (0, NZ.t)(QZ.response.achView, !1) ? (0, gZ.jsx)(CZ, {
        view: QZ.response.achView
      }) : null
    }

    function CZ(ZZ) {
      var fZ;
      let {
        view: QZ
      } = ZZ;
      const {
        t: rZ,
        selectedLanguage: NZ
      } = (0, sZ.J)();
      if (!aZ.c && 0 === QZ.achShowcase.length) return null;
      const IZ = (0, aZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0);
      return (0, gZ.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [aZ.c && (0, gZ.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, yZ.R)(rZ, NZ.code, IZ),
          style: {
            color: (0, aZ.i)(IZ.level)
          },
          children: [(0, gZ.jsx)(GZ.d, {
            name: "trophy"
          }), rZ("achievements:accountLevel", {
            level: IZ.level.toLocaleString(NZ.code)
          })]
        }), (0, gZ.jsx)(pZ.c, {
          showcase: QZ.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42612: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      getPlayerAchievementsRequest: () => JZ,
      invalidatePlayerAchievements: () => uZ,
      prefetchPlayerAchievements: () => cZ,
      usePlayerAchievements: () => bZ
    });
    var aZ = QZ(74),
      sZ = QZ(2174),
      GZ = QZ.n(sZ),
      pZ = QZ(459),
      yZ = QZ(472),
      rZ = QZ(2379),
      NZ = QZ(1957),
      gZ = QZ(2195),
      IZ = QZ(2188),
      CZ = QZ(1422);
    const KZ = new(GZ())({
        ttl: 6e4,
        max: 100
      }),
      vZ = new Set;

    function uZ() {
      KZ.clear();
      for (const ZZ of vZ) ZZ()
    }

    function qZ(ZZ) {
      var fZ, QZ, aZ;
      return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
    }
    const zZ = new Set([420, 435]),
      hZ = new WeakSet;
    const oZ = 1500;

    function nZ(ZZ, fZ) {
      const QZ = qZ(fZ),
        aZ = KZ.get(QZ);
      if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
      const sZ = async function(ZZ, fZ) {
        try {
          return await ZZ()
        } catch (aZ) {
          var QZ;
          if (!(aZ instanceof pZ.e) || 429 !== aZ.httpCode) throw aZ;
          if (await (0, yZ.N)((0, gZ.k)(Math.max(oZ, null !== (QZ = aZ.retryAfterMs) && void 0 !== QZ ? QZ : 0))), !fZ()) throw hZ.add(aZ), aZ;
          return ZZ()
        }
      }((() => NZ.c.makeSocialApiRequest("/social/get-player-achievements", ZZ, fZ)), (() => {
        var ZZ;
        return (null === (ZZ = KZ.get(QZ)) || void 0 === ZZ ? void 0 : ZZ.response) === sZ
      })).then((ZZ => function(ZZ) {
        var fZ, QZ;
        return null === ZZ.achView ? ZZ : {
          ...ZZ,
          achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
          achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
        }
      }(ZZ)));
      return KZ.set(QZ, {
        userContext: ZZ,
        response: sZ
      }), sZ.catch((ZZ => {
        var fZ;
        ! function(ZZ) {
          ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
        }(ZZ), (null === (fZ = KZ.get(QZ)) || void 0 === fZ ? void 0 : fZ.response) === sZ && KZ.delete(QZ)
      })), sZ
    }

    function JZ(ZZ) {
      return ZZ.urlId ? {
        playerUrlId: ZZ.urlId
      } : {
        playerLowerCaseName: ZZ.name.toLowerCase()
      }
    }

    function cZ(ZZ, fZ) {
      nZ(ZZ, JZ(fZ))
    }

    function bZ(ZZ) {
      const {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, CZ.d)(), sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerUrlId, GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerLowerCaseName, pZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achScope, yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achAll, rZ = ZZ && qZ(ZZ), [NZ, gZ] = (0, aZ.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [IZ, KZ] = (0, aZ.useState)(0);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          KZ((ZZ => ZZ + 1))
        };
        return vZ.add(ZZ), () => {
          vZ.delete(ZZ)
        }
      }), []), (0, aZ.useEffect)((() => {
        if (null === rZ || QZ) return;
        let ZZ = !0;
        return gZ((ZZ => ZZ.key === rZ && ZZ.userContext === fZ && "loaded" === ZZ.state.status ? ZZ : {
          key: rZ,
          userContext: fZ,
          state: {
            status: "loading"
          }
        })), nZ(fZ, {
          playerUrlId: sZ,
          playerLowerCaseName: GZ,
          achScope: pZ,
          achAll: yZ
        }).then((QZ => {
          ZZ && gZ({
            key: rZ,
            userContext: fZ,
            state: {
              status: "loaded",
              response: QZ
            }
          })
        })).catch((QZ => {
          console.error("Failed to load player achievements", QZ), ZZ && gZ({
            key: rZ,
            userContext: fZ,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ZZ = !1
        }
      }), [rZ, QZ, fZ, IZ]), NZ.key === rZ ? NZ.state : {
        status: "loading"
      }
    }
  },
  42620: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      e: () => rZ,
      h: () => IZ,
      l: () => NZ,
      p: () => pZ,
      t: () => yZ
    });
    var aZ = QZ(42574),
      sZ = QZ(4775),
      GZ = QZ(4768);

    function pZ(ZZ) {
      return ZZ.achRecent.length > 0 || ZZ.achSets.some((ZZ => ZZ.achUnlocked > 0))
    }

    function yZ(ZZ, fZ) {
      var QZ;
      return fZ || (null !== (QZ = ZZ.achXp) && void 0 !== QZ ? QZ : 0) > 0 || pZ(ZZ)
    }

    function rZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.e;
      const pZ = [],
        yZ = [];
      let rZ = 0;
      for (const aZ of ZZ) {
        const ZZ = QZ.getDefinition(aZ);
        ZZ && QZ.givesClaimAt(aZ, fZ) && (QZ.isClaimableIn(aZ, []) ? (pZ.push(aZ), rZ += (0, sZ.ib)(ZZ)) : yZ.push((0, GZ.i)(aZ).scope))
      }
      if (0 === pZ.length && 0 === yZ.length) return null;
      const NZ = new Set(yZ);
      return {
        keys: pZ,
        xp: rZ,
        inGames: yZ.length,
        inGameScope: 1 === NZ.size ? [...NZ][0] : null
      }
    }

    function NZ(ZZ) {
      return ZZ.achSets.filter((ZZ => ZZ.achScope !== sZ.pb && ZZ.achUnlocked > 0)).sort(((ZZ, fZ) => fZ.achUnlocked - ZZ.achUnlocked || fZ.achUnlocked / fZ.achTotal - ZZ.achUnlocked / ZZ.achTotal))
    }
    const gZ = 4;

    function IZ(ZZ) {
      return ZZ > gZ + 1 ? gZ : ZZ
    }

    function CZ(ZZ) {
      return ZZ.achRecent.filter((fZ => null === fZ.achKey || !ZZ.achShowcase.includes(fZ.achKey)))
    }
  },
  42144: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => uZ,
      i: () => vZ,
      m: () => IZ
    });
    var aZ = QZ(39965);
    const sZ = !1,
      GZ = 12e3,
      pZ = 101,
      yZ = aZ.b,
      rZ = (() => {
        const ZZ = (GZ / 1e3) ** (1 / (pZ - 2)),
          fZ = 1e3 / yZ,
          QZ = [0, 0];
        for (let aZ = 2; aZ <= pZ; aZ++) QZ.push(QZ[aZ - 1] + Math.round(fZ * ZZ ** (aZ - 2)) * yZ);
        return QZ
      })();

    function NZ(ZZ) {
      return ZZ < pZ ? rZ[ZZ + 1] - rZ[ZZ] : GZ
    }

    function gZ(ZZ) {
      return ZZ <= pZ ? rZ[Math.max(ZZ, 1)] : rZ[pZ] + (ZZ - pZ) * GZ
    }

    function IZ(ZZ) {
      let fZ;
      if (ZZ >= rZ[pZ]) fZ = pZ + Math.floor((ZZ - rZ[pZ]) / GZ);
      else
        for (fZ = 1; rZ[fZ + 1] <= ZZ;) fZ++;
      return {
        level: fZ,
        xpIntoLevel: ZZ - gZ(fZ),
        xpForNextLevel: NZ(fZ)
      }
    }
    const CZ = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      KZ = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function vZ(ZZ) {
      return KZ[function(ZZ) {
        var fZ;
        return (null !== (fZ = CZ.findLast((fZ => {
          let [, QZ] = fZ;
          return ZZ >= QZ
        }))) && void 0 !== fZ ? fZ : CZ[0])[0]
      }(ZZ)]
    }
    const uZ = "trophy"
  },
  42606: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      c: () => yZ,
      e: () => CZ,
      f: () => NZ,
      j: () => KZ
    });
    var aZ = QZ(155),
      sZ = QZ(4768),
      GZ = QZ(4775),
      pZ = QZ(4761);
    const yZ = 3,
      rZ = 64,
      NZ = 20,
      gZ = 64,
      IZ = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function CZ() {
      return {
        unlocks: (0, aZ.j)(),
        claims: (0, aZ.j)(),
        counters: (0, aZ.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, aZ.j)(),
        companions: (0, aZ.j)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, aZ.j)(),
        schema: IZ,
        unknownFields: (0, aZ.j)()
      }
    }

    function KZ(ZZ) {
      const fZ = new Set(ZZ.filter((ZZ => {
          var fZ;
          return "string" === typeof ZZ && (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === GZ.pb
        }))),
        QZ = pZ.g.filter((ZZ => fZ.has(ZZ)));
      return [...new Set([...QZ, ...fZ])].slice(0, gZ)
    }
  },
  39965: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = 10
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);