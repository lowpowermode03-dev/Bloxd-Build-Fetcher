export const id = 212;
export const ids = [212, 294];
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
  45034: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      PlayerProfileAchievements: () => SZ,
      default: () => WZ
    });
    QZ(42554);
    var aZ = QZ(74),
      sZ = QZ(42144),
      GZ = QZ(1509),
      pZ = QZ(45036),
      yZ = QZ(45038),
      rZ = QZ(45046),
      NZ = QZ(1782),
      gZ = QZ(44955),
      IZ = QZ(45062),
      CZ = QZ(1599),
      KZ = QZ(42612),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        player: fZ,
        own: QZ,
        openOnKey: aZ
      } = ZZ;
      const sZ = (0, KZ.usePlayerAchievements)({
        ...(0, KZ.getPlayerAchievementsRequest)(fZ),
        achAll: !0
      });
      return (0, vZ.jsx)(qZ, {
        name: fZ.name,
        state: sZ,
        own: QZ,
        openOnKey: aZ
      })
    }

    function qZ(ZZ) {
      let {
        name: fZ,
        state: QZ,
        own: aZ = null,
        openOnKey: sZ = null
      } = ZZ;
      const {
        t: yZ
      } = (0, GZ.J)(), NZ = (0, gZ.c)(), KZ = "loaded" === QZ.status ? QZ.response : null, uZ = (0, rZ.i)(KZ, aZ), {
        snapshot: qZ
      } = uZ, zZ = {
        claims: uZ.claims,
        saveShowcase: uZ.saveShowcase,
        rarities: NZ,
        friends: null
      };
      return (0, vZ.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, vZ.jsx)(CZ.d, {
          children: yZ("achievements:playerAchievements", {
            name: fZ
          })
        }), qZ && (0, vZ.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, vZ.jsx)(pZ.b, {
            level: qZ.level
          })
        }), "loading" === QZ.status && (0, vZ.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === QZ.status || KZ && !qZ) && (0, vZ.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: yZ("achievements:loadFailed")
        }), qZ && (0, vZ.jsx)(IZ.c, {
          snapshot: qZ,
          context: zZ,
          openOnKey: sZ,
          tabsInMenuBar: !1
        })]
      })
    }
    var zZ = QZ(44979),
      hZ = QZ(42557),
      oZ = QZ(42598),
      nZ = QZ(45053),
      JZ = QZ(42620),
      cZ = QZ(1909),
      bZ = QZ(45078);

    function AZ(ZZ) {
      let {
        claim: fZ,
        onClaim: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: sZ
      } = (0, GZ.J)(), pZ = sZ.code, yZ = (0, bZ.i)(fZ.keys.join()), rZ = fZ.keys.length, NZ = rZ > 0, gZ = (0, oZ.P)(aZ, pZ, fZ.xp);
      let IZ = null;
      if (fZ.inGames > 0) {
        const ZZ = {
          count: fZ.inGames.toLocaleString(pZ)
        };
        IZ = null === fZ.inGameScope ? aZ(NZ ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ZZ) : aZ(NZ ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ZZ,
          game: (0, oZ.z)(aZ, fZ.inGameScope)
        })
      }
      return (0, vZ.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [rZ > 0 && (0, vZ.jsx)(cZ.k, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: yZ.claiming,
          onClick: () => {
            yZ.send((() => QZ(fZ.keys)))
          },
          children: [1 === rZ ? aZ("achievements:profileClaimOne") : aZ("achievements:profileClaimMany", {
            count: rZ.toLocaleString(pZ)
          }), ...null === gZ ? [] : [gZ]].join(" \xb7 ")
        }), yZ.failed && (0, vZ.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: aZ("achievements:claimFailed")
        }), null !== IZ && (0, vZ.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: IZ
        })]
      })
    }

    function WZ(ZZ) {
      let {
        player: fZ,
        isOwnProfile: QZ,
        onSettled: sZ
      } = ZZ;
      const GZ = (0, KZ.usePlayerAchievements)((0, KZ.getPlayerAchievementsRequest)(fZ)),
        pZ = (0, aZ.useRef)({
          name: fZ.name,
          state: GZ
        }),
        gZ = pZ.current,
        IZ = "loaded" === gZ.state.status && gZ.name !== fZ.name;
      ("loaded" === GZ.status || "failed" === GZ.status && !IZ) && (pZ.current = {
        name: fZ.name,
        state: GZ
      });
      const CZ = pZ.current.state,
        qZ = "loading" !== CZ.status;
      return (0, aZ.useEffect)((() => {
        qZ && sZ()
      }), [qZ, sZ]), (0, vZ.jsx)(SZ, {
        state: CZ,
        isOwnProfile: QZ,
        onClaim: yZ.b,
        onSeeAll: ZZ => {
          ! function(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            NZ.NotificationProvider.showCustomPopup({
              body: (0, vZ.jsx)(uZ, {
                player: ZZ,
                own: fZ,
                openOnKey: QZ
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(fZ, QZ ? rZ.c : null, ZZ)
        }
      })
    }

    function SZ(ZZ) {
      var fZ;
      let {
        state: QZ,
        isOwnProfile: aZ,
        onClaim: sZ,
        onSeeAll: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, GZ.J)(), rZ = (0, nZ.c)(), NZ = "loaded" === QZ.status ? QZ.response.achView : void 0;
      if (null === NZ || NZ && !(0, JZ.t)(NZ, aZ)) return null;
      const gZ = "loaded" === QZ.status && aZ ? QZ.response.achOwnClaimable : null;
      return (0, vZ.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, vZ.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: yZ("achievements:tab")
        }), "loading" === QZ.status && (0, vZ.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === QZ.status && (0, vZ.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: yZ("achievements:loadFailed")
        }), NZ && ((null !== (fZ = NZ.achXp) && void 0 !== fZ ? fZ : 0) > 0 || (0, JZ.p)(NZ) ? (0, vZ.jsx)(LZ, {
          view: NZ,
          isOwnProfile: aZ,
          claim: gZ && (0, JZ.e)(gZ, rZ),
          onClaim: sZ,
          onSeeAll: pZ
        }) : (0, vZ.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: yZ("achievements:noRecordYet")
        }))]
      })
    }

    function LZ(ZZ) {
      var fZ;
      let {
        view: QZ,
        isOwnProfile: yZ,
        claim: rZ,
        onClaim: NZ,
        onSeeAll: gZ
      } = ZZ;
      const {
        t: IZ,
        selectedLanguage: CZ
      } = (0, GZ.J)(), [KZ, uZ] = (0, aZ.useState)(!1), qZ = (0, hZ.g)(QZ.achShowcase), nZ = (0, JZ.l)(QZ), cZ = (0, JZ.h)(nZ.length), bZ = (0, JZ.c)(QZ);
      return (0, vZ.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [sZ.c && (0, vZ.jsx)(pZ.b, {
          level: (0, sZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0),
          totalXp: yZ ? QZ.achXp : void 0
        }), rZ && (0, vZ.jsx)(AZ, {
          claim: rZ,
          onClaim: NZ
        }), (qZ.length > 0 || yZ) && (0, vZ.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, vZ.jsx)(hZ.c, {
            showcase: qZ,
            showsEmptySlots: yZ,
            onPick: gZ
          }), yZ && 0 === qZ.length && (0, vZ.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: IZ("achievements:showcaseHint")
          })]
        }), nZ.length > 0 && (0, vZ.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (KZ ? nZ : nZ.slice(0, cZ)).map((ZZ => (0, vZ.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, vZ.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, oZ.z)(IZ, ZZ.achScope)
            }), (0, vZ.jsx)(zZ.c, {
              value: ZZ.achUnlocked,
              target: ZZ.achTotal,
              compact: !0
            })]
          }, ZZ.achScope)))
        }), cZ < nZ.length && (0, vZ.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": KZ,
          onClick: () => {
            uZ(!KZ)
          },
          children: KZ ? IZ("achievements:showLess") : IZ("achievements:moreGames", {
            count: (nZ.length - cZ).toLocaleString(CZ.code)
          })
        }), bZ.length > 0 && (0, vZ.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, vZ.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: IZ("achievements:latest")
          }), bZ.map(((ZZ, fZ) => {
            var QZ;
            return (0, vZ.jsx)(hZ.d, {
              unlock: ZZ,
              onPick: () => {
                gZ(ZZ.achKey)
              }
            }, null !== (QZ = ZZ.achKey) && void 0 !== QZ ? QZ : `secret${fZ}`)
          }))]
        }), (0, vZ.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            gZ(null)
          },
          children: IZ("achievements:seeAll")
        })]
      })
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
  39628: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(92),
      yZ = QZ(39633),
      rZ = QZ(39617),
      NZ = QZ(10958),
      gZ = QZ(5697),
      IZ = QZ(5467),
      CZ = QZ(1415),
      KZ = QZ(39635),
      vZ = QZ(1167),
      uZ = QZ(5703),
      qZ = QZ(1395);

    function zZ(ZZ) {
      let {
        tabs: fZ,
        value: QZ,
        onChange: aZ,
        ariaLabel: zZ,
        reselectable: hZ,
        rowRef: oZ,
        swipeable: nZ = !1,
        dropdown: JZ = !1
      } = ZZ;
      const cZ = (0, GZ.useRef)(null),
        bZ = null !== oZ && void 0 !== oZ ? oZ : cZ,
        {
          tabs: AZ,
          body: WZ,
          pageTabs: SZ
        } = (0, GZ.useContext)(rZ.f);
      (0, NZ.h)(WZ, nZ && null !== AZ, (ZZ => {
        const sZ = fZ.findIndex((ZZ => ZZ.value === QZ)),
          GZ = fZ[sZ + ZZ];
        void 0 !== GZ && aZ(GZ.value)
      }));
      const LZ = (0, vZ.o)(CZ.r),
        eZ = fZ.length > 1 && (LZ || JZ || SZ),
        MZ = SZ && fZ.length < 2;
      if ((0, KZ.d)(bZ, {
          attached: null !== AZ && !MZ
        }), (0, GZ.useLayoutEffect)((() => {
          const ZZ = bZ.current,
            fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".SegmentedToggleOptionSelected");
          ZZ && fZ && (0, uZ.c)(ZZ, fZ, "x")
        }), [QZ, AZ, bZ, eZ]), null === AZ || MZ) return null;
      const XZ = fZ.map((ZZ => ({
        value: ZZ.value,
        label: (0, qZ.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ZZ.value,
          children: [(0, qZ.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, qZ.jsx)(yZ.d, {
              icon: ZZ.icon
            })
          }), (0, qZ.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ZZ.label
          })]
        }),
        ariaLabel: ZZ.label
      })));
      return (0, pZ.createPortal)((0, qZ.jsxs)("div", {
        ref: bZ,
        className: sZ()({
          MenuBarTabsDropdown: eZ,
          MenuBarTabs: !eZ
        }),
        children: [eZ && (0, qZ.jsx)(gZ.c, {
          options: XZ,
          value: QZ,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ZZ => {
            aZ(ZZ.value)
          }
        }), !eZ && (0, qZ.jsx)(IZ.d, {
          options: XZ,
          value: QZ,
          padTabs: "2",
          ariaLabel: zZ,
          reselectable: hZ,
          onChange: aZ
        })]
      }), AZ)
    }
  },
  39635: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      let {
        attached: fZ = !0,
        onWheel: QZ
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ, (0, aZ.useEffect)((() => {
        if (!fZ) return;
        const QZ = ZZ.current;

        function aZ(ZZ) {
          var fZ;
          null === (fZ = sZ.current) || void 0 === fZ || fZ.call(sZ), Math.abs(ZZ.deltaY) <= Math.abs(ZZ.deltaX) || QZ.scrollWidth <= QZ.clientWidth || (ZZ.preventDefault(), QZ.scrollLeft += ZZ.deltaY)
        }
        return QZ.addEventListener("wheel", aZ, {
          passive: !1
        }), () => {
          QZ.removeEventListener("wheel", aZ)
        }
      }), [ZZ, fZ])
    }
  },
  39617: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      e: () => yZ,
      f: () => GZ,
      j: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(92);
    const GZ = (0, aZ.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      pZ = (0, aZ.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function yZ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      const QZ = (0, aZ.useContext)(GZ).page;
      return null === QZ ? null : (0, sZ.createPortal)(fZ, QZ)
    }

    function rZ(ZZ) {
      const fZ = (0, aZ.useContext)(pZ);
      (0, aZ.useLayoutEffect)((() => {
        if (ZZ) return fZ((ZZ => ZZ + 1)), () => {
          fZ((ZZ => ZZ - 1))
        }
      }), [ZZ, fZ])
    }
  },
  39633: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(1829),
      sZ = QZ(1395);

    function GZ(ZZ) {
      let {
        icon: fZ
      } = ZZ;
      return "string" === typeof fZ ? (0, sZ.jsx)(aZ.d, {
        name: fZ
      }) : (0, sZ.jsx)(fZ, {})
    }
  },
  10958: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      h: () => IZ
    });
    var aZ = QZ(74);
    const sZ = "data-tab-swipe-ignore",
      GZ = {
        [sZ]: ""
      },
      pZ = 60,
      yZ = 2.5,
      rZ = 700,
      NZ = 24,
      gZ = `input, textarea, select, [contenteditable], [${sZ}]`;

    function IZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ, (0, aZ.useEffect)((() => {
        const QZ = ZZ.current;
        if (!fZ || null === QZ) return;
        let aZ = null;
        const GZ = ZZ => {
            aZ = null;
            const fZ = ZZ.touches[0];
            1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
              x: fZ.clientX,
              y: fZ.clientY,
              time: ZZ.timeStamp,
              target: ZZ.target
            })
          },
          IZ = ZZ => {
            const fZ = aZ;
            if (aZ = null, null === fZ || ZZ.touches.length > 0 || ZZ.timeStamp - fZ.time > rZ) return;
            const GZ = ZZ.changedTouches[0],
              NZ = GZ.clientX - fZ.x,
              gZ = GZ.clientY - fZ.y;
            Math.abs(NZ) >= pZ && Math.abs(NZ) >= yZ * Math.abs(gZ) && ! function(ZZ, fZ) {
              for (let QZ = ZZ; null !== QZ && QZ !== fZ; QZ = QZ.parentElement)
                if (QZ.scrollWidth > QZ.clientWidth + 1) {
                  const ZZ = getComputedStyle(QZ).overflowX;
                  if ("auto" === ZZ || "scroll" === ZZ) return !0
                } return !1
            }(fZ.target, QZ) && sZ.current(NZ < 0 ? 1 : -1)
          },
          CZ = () => {
            aZ = null
          };
        return QZ.addEventListener("touchstart", GZ, {
          passive: !0
        }), QZ.addEventListener("touchend", IZ, {
          passive: !0
        }), QZ.addEventListener("touchcancel", CZ, {
          passive: !0
        }), () => {
          QZ.removeEventListener("touchstart", GZ), QZ.removeEventListener("touchend", IZ), QZ.removeEventListener("touchcancel", CZ)
        }
      }), [ZZ, fZ])
    }
  },
  13541: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(20),
      sZ = QZ(1756),
      GZ = QZ(116);
    const pZ = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function yZ() {
      return (0, GZ.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rZ = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ZZ, fZ) {
        var QZ;
        if (!this.deps.enabled()) return;
        const aZ = pZ[ZZ],
          sZ = null !== fZ && void 0 !== fZ ? fZ : aZ.pattern;
        if (null === sZ) return void console.warn("No vibration pattern for", ZZ);
        const GZ = this.deps.now();
        GZ - this.lastAnyAt < 40 && aZ.priority < this.playingPriority || GZ - (null !== (QZ = this.lastAt.get(ZZ)) && void 0 !== QZ ? QZ : -1 / 0) < aZ.minGapMs || GZ < this.playingUntil && aZ.priority < this.playingPriority || (this.lastAt.set(ZZ, GZ), this.lastAnyAt = GZ, this.playingUntil = GZ + sZ.reduce(((ZZ, fZ) => ZZ + fZ), 0), this.playingPriority = aZ.priority, this.deps.vibrate(sZ))
      }
    }({
      vibrate: ZZ => {
        navigator.vibrate([...ZZ])
      },
      now: () => performance.now(),
      enabled: () => yZ() && aZ.e.get("isTouchScreen") && aZ.e.get("clientEscMenuOptions").vibration && !(0, sZ.f)()
    })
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