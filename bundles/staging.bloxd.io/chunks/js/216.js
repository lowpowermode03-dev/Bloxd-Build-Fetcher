export const id = 216;
export const ids = [216, 299];
export const modules = {
  43054: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      f: () => nU,
      j: () => KU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(5320),
      dU = aU(43069),
      HU = aU(43092),
      sU = aU(1609),
      hU = aU(43058),
      DU = aU(43085),
      vU = aU(1455);

    function AU(UU) {
      let {
        achievementKey: pU,
        unlockedAt: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, sU.J)(), HU = (0, XU.l)(pU), AU = dU.h.getDefinition(pU);
      if (!HU || !AU) return null;
      const nU = null === aU ? AU.title : `${AU.title}\n${EU("achievements:unlockedOn",{date:(0,DU.b)(cU.code,aU)})}`;
      return (0, vU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: nU,
        children: (0, vU.jsx)(hU.d, {
          scope: HU.scope,
          id: HU.name,
          locked: !1
        })
      })
    }

    function nU(UU) {
      var pU;
      let {
        unlock: aU,
        onPick: EU
      } = UU;
      const {
        t: cU
      } = (0, sU.J)(), XU = null === aU.achKey ? null : dU.h.getDefinition(aU.achKey);
      if (null !== aU.achKey && !XU) return null;
      const HU = null !== aU.achKey ? (0, vU.jsx)(AU, {
        achievementKey: aU.achKey,
        unlockedAt: aU.achUnlockedAt
      }) : (0, vU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: cU("achievements:secretTitle"),
        children: (0, vU.jsx)(MU, {
          scope: aU.achScope
        })
      });
      return EU ? (0, vU.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (pU = null === XU || void 0 === XU ? void 0 : XU.title) && void 0 !== pU ? pU : cU("achievements:secretTitle"),
        onClick: EU,
        children: HU
      }) : HU
    }

    function MU(UU) {
      let {
        scope: pU
      } = UU;
      return (0, vU.jsx)(hU.d, {
        scope: pU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function KU(UU) {
      return dU.h.getKnownKeys(UU)
    }

    function VU(UU) {
      let {
        showcase: pU,
        compact: aU = !1,
        showsEmptySlots: EU = !1,
        onPick: XU
      } = UU;
      const sU = KU(pU);
      return (0, vU.jsx)("div", {
        className: cU()("AchievementShowcaseBanner", {
          Compact: aU
        }),
        children: Array.from({
          length: EU ? HU.f : sU.length
        }, ((UU, pU) => {
          const EU = pU < sU.length ? sU[pU] : null,
            HU = null === EU ? null : dU.h.getDefinition(EU),
            hU = (0, vU.jsxs)(vU.Fragment, {
              children: [null !== EU && (0, vU.jsx)(AU, {
                achievementKey: EU,
                unlockedAt: null
              }), !aU && HU && (0, vU.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: HU.title
              })]
            });
          return XU && null !== EU && HU ? (0, vU.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": HU.title,
            onClick: () => {
              XU(EU)
            },
            children: hU
          }, EU) : (0, vU.jsx)("div", {
            className: cU()("AchievementShowcaseSlot", {
              Empty: null === HU
            }),
            children: hU
          }, null !== EU && void 0 !== EU ? EU : `empty${pU}`)
        }))
      })
    }
  },
  45486: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      PlayerProfileAchievements: () => PU,
      default: () => FU
    });
    aU(43047);
    var EU = aU(76),
      cU = aU(42606),
      XU = aU(1609),
      dU = aU(45488),
      HU = aU(45490),
      sU = aU(45499),
      hU = aU(1897),
      DU = aU(45423),
      vU = aU(45519),
      AU = aU(1702),
      nU = aU(43099),
      MU = aU(1455);

    function KU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      hU.NotificationProvider.showCustomPopup({
        body: (0, MU.jsx)(VU, {
          player: UU,
          own: pU,
          openOnKey: aU
        }),
        middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
      })
    }

    function VU(UU) {
      let {
        player: pU,
        own: aU,
        openOnKey: EU
      } = UU;
      const cU = (0, nU.usePlayerAchievements)({
        ...(0, nU.getPlayerAchievementsRequest)(pU),
        achAll: !0
      });
      return (0, MU.jsx)(bU, {
        name: pU.name,
        state: cU,
        own: aU,
        openOnKey: EU
      })
    }

    function bU(UU) {
      let {
        name: pU,
        state: aU,
        own: EU = null,
        openOnKey: cU = null
      } = UU;
      const {
        t: HU
      } = (0, XU.J)(), hU = (0, DU.b)(), nU = "loaded" === aU.status ? aU.response : null, KU = (0, sU.g)(nU, EU), {
        snapshot: VU
      } = KU, bU = {
        claims: KU.claims,
        saveShowcase: KU.saveShowcase,
        rarities: hU,
        friends: null
      };
      return (0, MU.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, MU.jsx)(AU.c, {
          children: HU("achievements:playerAchievements", {
            name: pU
          })
        }), VU && (0, MU.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, MU.jsx)(dU.e, {
            level: VU.level
          })
        }), "loading" === aU.status && (0, MU.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === aU.status || nU && !VU) && (0, MU.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: HU("achievements:loadFailed")
        }), VU && (0, MU.jsx)(vU.d, {
          snapshot: VU,
          context: bU,
          openOnKey: cU,
          tabsInMenuBar: !1
        })]
      })
    }
    var CU = aU(45444),
      rU = aU(43054),
      TU = aU(43085),
      fU = aU(45516),
      WU = aU(43101),
      qU = aU(2018),
      lU = aU(45529);

    function RU(UU) {
      let {
        claim: pU,
        onClaim: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, XU.J)(), dU = cU.code, HU = (0, lU.g)(pU.keys.join()), sU = pU.keys.length, hU = sU > 0, DU = (0, TU.V)(EU, dU, pU.xp);
      let vU = null;
      if (pU.inGames > 0) {
        const UU = {
          count: pU.inGames.toLocaleString(dU)
        };
        vU = null === pU.inGameScope ? EU(hU ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", UU) : EU(hU ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...UU,
          game: (0, TU.C)(EU, pU.inGameScope)
        })
      }
      return (0, MU.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [sU > 0 && (0, MU.jsx)(qU.j, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: HU.claiming,
          onClick: () => {
            HU.send((() => aU(pU.keys)))
          },
          children: [1 === sU ? EU("achievements:profileClaimOne") : EU("achievements:profileClaimMany", {
            count: sU.toLocaleString(dU)
          }), ...null === DU ? [] : [DU]].join(" \xb7 ")
        }), HU.failed && (0, MU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: EU("achievements:claimFailed")
        }), null !== vU && (0, MU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: vU
        })]
      })
    }

    function FU(UU) {
      let {
        player: pU,
        isOwnProfile: aU,
        onSettled: cU
      } = UU;
      const XU = (0, nU.usePlayerAchievements)((0, nU.getPlayerAchievementsRequest)(pU)),
        dU = (0, EU.useRef)({
          name: pU.name,
          state: XU
        }),
        hU = dU.current,
        DU = "loaded" === hU.state.status && hU.name !== pU.name;
      ("loaded" === XU.status || "failed" === XU.status && !DU) && (dU.current = {
        name: pU.name,
        state: XU
      });
      const vU = dU.current.state,
        AU = "loading" !== vU.status;
      return (0, EU.useEffect)((() => {
        AU && cU()
      }), [AU, cU]), (0, MU.jsx)(PU, {
        state: vU,
        isOwnProfile: aU,
        onClaim: HU.c,
        onSeeAll: UU => {
          KU(pU, aU ? sU.e : null, UU)
        }
      })
    }

    function PU(UU) {
      var pU;
      let {
        state: aU,
        isOwnProfile: EU,
        onClaim: cU,
        onSeeAll: dU
      } = UU;
      const {
        t: HU
      } = (0, XU.J)(), sU = (0, fU.e)(), hU = "loaded" === aU.status ? aU.response.achView : void 0;
      if (null === hU || hU && !(0, WU.o)(hU, EU)) return null;
      const DU = "loaded" === aU.status && EU ? aU.response.achOwnClaimable : null;
      return (0, MU.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, MU.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: HU("achievementsTab:name")
        }), "loading" === aU.status && (0, MU.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === aU.status && (0, MU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: HU("achievements:loadFailed")
        }), hU && ((null !== (pU = hU.achXp) && void 0 !== pU ? pU : 0) > 0 || (0, WU.n)(hU) ? (0, MU.jsx)(IU, {
          view: hU,
          isOwnProfile: EU,
          claim: DU && (0, WU.f)(DU, sU),
          onClaim: cU,
          onSeeAll: dU
        }) : (0, MU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: HU("achievements:noRecordYet")
        }))]
      })
    }

    function IU(UU) {
      var pU;
      let {
        view: aU,
        isOwnProfile: HU,
        claim: sU,
        onClaim: hU,
        onSeeAll: DU
      } = UU;
      const {
        t: vU,
        selectedLanguage: AU
      } = (0, XU.J)(), [nU, KU] = (0, EU.useState)(!1), VU = (0, rU.j)(aU.achShowcase), bU = (0, WU.j)(aU), fU = (0, WU.h)(bU.length), qU = (0, WU.e)(aU);
      return (0, MU.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [cU.e && (0, MU.jsx)(dU.e, {
          level: (0, cU.m)(null !== (pU = aU.achXp) && void 0 !== pU ? pU : 0),
          totalXp: HU ? aU.achXp : void 0
        }), sU && (0, MU.jsx)(RU, {
          claim: sU,
          onClaim: hU
        }), (VU.length > 0 || HU) && (0, MU.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, MU.jsx)(rU.b, {
            showcase: VU,
            showsEmptySlots: HU,
            onPick: DU
          }), HU && 0 === VU.length && (0, MU.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: vU("achievements:showcaseHint")
          })]
        }), bU.length > 0 && (0, MU.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (nU ? bU : bU.slice(0, fU)).map((UU => (0, MU.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, MU.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, TU.C)(vU, UU.achScope)
            }), (0, MU.jsx)(CU.d, {
              value: UU.achUnlocked,
              target: UU.achTotal,
              compact: !0
            })]
          }, UU.achScope)))
        }), fU < bU.length && (0, MU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": nU,
          onClick: () => {
            KU(!nU)
          },
          children: nU ? vU("achievements:showLess") : vU("achievements:moreGames", {
            count: (bU.length - fU).toLocaleString(AU.code)
          })
        }), qU.length > 0 && (0, MU.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, MU.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: vU("achievements:latest")
          }), qU.map(((UU, pU) => {
            var aU;
            return (0, MU.jsx)(rU.f, {
              unlock: UU,
              onPick: () => {
                DU(UU.achKey)
              }
            }, null !== (aU = UU.achKey) && void 0 !== aU ? aU : `secret${pU}`)
          }))]
        }), (0, MU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            DU(null)
          },
          children: vU("achievements:seeAll")
        })]
      })
    }
  },
  43101: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      f: () => sU,
      h: () => vU,
      j: () => hU,
      n: () => dU,
      o: () => HU
    });
    var EU = aU(43069),
      cU = aU(5324),
      XU = aU(5320);

    function dU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function HU(UU, pU) {
      var aU;
      return pU || (null !== (aU = UU.achXp) && void 0 !== aU ? aU : 0) > 0 || dU(UU)
    }

    function sU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU.h;
      const dU = [],
        HU = [];
      let sU = 0;
      for (const EU of UU) {
        const UU = aU.getDefinition(EU);
        UU && aU.givesClaimAt(EU, pU) && (aU.isClaimableIn(EU, []) ? (dU.push(EU), sU += (0, cU.bb)(UU)) : HU.push((0, XU.l)(EU).scope))
      }
      if (0 === dU.length && 0 === HU.length) return null;
      const hU = new Set(HU);
      return {
        keys: dU,
        xp: sU,
        inGames: HU.length,
        inGameScope: 1 === hU.size ? [...hU][0] : null
      }
    }

    function hU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== cU.fb && UU.achUnlocked > 0)).sort(((UU, pU) => pU.achUnlocked - UU.achUnlocked || pU.achUnlocked / pU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const DU = 4;

    function vU(UU) {
      return UU > DU + 1 ? DU : UU
    }

    function AU(UU) {
      return UU.achRecent.filter((pU => null === pU.achKey || !UU.achShowcase.includes(pU.achKey)))
    }
  },
  40115: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(89),
      HU = aU(40119),
      sU = aU(40102),
      hU = aU(11328),
      DU = aU(6170),
      vU = aU(5980),
      AU = aU(1473),
      nU = aU(40127),
      MU = aU(1199),
      KU = aU(6185),
      VU = aU(1455);

    function bU(UU) {
      let {
        tabs: pU,
        value: aU,
        onChange: EU,
        ariaLabel: bU,
        reselectable: CU,
        rowRef: rU,
        swipeable: TU = !1,
        dropdown: fU = !1
      } = UU;
      const WU = (0, XU.useRef)(null),
        qU = null !== rU && void 0 !== rU ? rU : WU,
        {
          tabs: lU,
          body: RU,
          pageTabs: FU
        } = (0, XU.useContext)(sU.g);
      (0, hU.h)(RU, TU && null !== lU, (UU => {
        const cU = pU.findIndex((UU => UU.value === aU)),
          XU = pU[cU + UU];
        void 0 !== XU && EU(XU.value)
      }));
      const PU = (0, MU.m)(AU.v),
        IU = pU.length > 1 && (PU || fU || FU),
        ZU = FU && pU.length < 2;
      if ((0, nU.b)(qU, {
          attached: null !== lU && !ZU
        }), (0, XU.useLayoutEffect)((() => {
          const UU = qU.current,
            pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SegmentedToggleOptionSelected");
          UU && pU && (0, KU.d)(UU, pU, "x")
        }), [aU, lU, qU, IU]), null === lU || ZU) return null;
      const xU = pU.map((UU => ({
        value: UU.value,
        label: (0, VU.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": UU.value,
          children: [(0, VU.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, VU.jsx)(HU.d, {
              icon: UU.icon
            })
          }), (0, VU.jsx)("span", {
            className: "MenuBarTabLabel",
            children: UU.label
          })]
        }),
        ariaLabel: UU.label
      })));
      return (0, dU.createPortal)((0, VU.jsxs)("div", {
        ref: qU,
        className: cU()({
          MenuBarTabsDropdown: IU,
          MenuBarTabs: !IU
        }),
        children: [IU && (0, VU.jsx)(DU.d, {
          options: xU,
          value: aU,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: UU => {
            EU(UU.value)
          }
        }), !IU && (0, VU.jsx)(vU.e, {
          options: xU,
          value: aU,
          padTabs: "2",
          ariaLabel: bU,
          reselectable: CU,
          onChange: EU
        })]
      }), lU)
    }
  },
  40127: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU) {
      let {
        attached: pU = !0,
        onWheel: aU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        if (!pU) return;
        const aU = UU.current;

        function EU(UU) {
          var pU;
          null === (pU = cU.current) || void 0 === pU || pU.call(cU), Math.abs(UU.deltaY) <= Math.abs(UU.deltaX) || aU.scrollWidth <= aU.clientWidth || (UU.preventDefault(), aU.scrollLeft += UU.deltaY)
        }
        return aU.addEventListener("wheel", EU, {
          passive: !1
        }), () => {
          aU.removeEventListener("wheel", EU)
        }
      }), [UU, pU])
    }
  },
  40102: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => HU,
      g: () => XU,
      j: () => sU
    });
    var EU = aU(76),
      cU = aU(89);
    const XU = (0, EU.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      dU = (0, EU.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function HU(UU) {
      let {
        children: pU
      } = UU;
      const aU = (0, EU.useContext)(XU).page;
      return null === aU ? null : (0, cU.createPortal)(pU, aU)
    }

    function sU(UU) {
      const pU = (0, EU.useContext)(dU);
      (0, EU.useLayoutEffect)((() => {
        if (UU) return pU((UU => UU + 1)), () => {
          pU((UU => UU - 1))
        }
      }), [UU, pU])
    }
  },
  40119: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(1932),
      cU = aU(1455);

    function XU(UU) {
      let {
        icon: pU
      } = UU;
      return "string" === typeof pU ? (0, cU.jsx)(EU.d, {
        name: pU
      }) : (0, cU.jsx)(pU, {})
    }
  },
  11328: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => AU
    });
    var EU = aU(76);
    const cU = "data-tab-swipe-ignore",
      XU = {
        [cU]: ""
      },
      dU = 60,
      HU = 2.5,
      sU = 700,
      hU = 24,
      DU = `input, textarea, select, [contenteditable], [${cU}]`;

    function vU(UU, pU) {
      for (let aU = UU; null !== aU && aU !== pU; aU = aU.parentElement)
        if (aU.scrollWidth > aU.clientWidth + 1) {
          const UU = getComputedStyle(aU).overflowX;
          if ("auto" === UU || "scroll" === UU) return !0
        } return !1
    }

    function AU(UU, pU, aU) {
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        const aU = UU.current;
        if (!pU || null === aU) return;
        let EU = null;
        const XU = UU => {
            EU = null;
            const pU = UU.touches[0];
            1 !== UU.touches.length || !(UU.target instanceof Element) || pU.clientX < hU || pU.clientX > window.innerWidth - hU || null !== UU.target.closest(DU) || (EU = {
              x: pU.clientX,
              y: pU.clientY,
              time: UU.timeStamp,
              target: UU.target
            })
          },
          AU = UU => {
            const pU = EU;
            if (EU = null, null === pU || UU.touches.length > 0 || UU.timeStamp - pU.time > sU) return;
            const XU = UU.changedTouches[0],
              hU = XU.clientX - pU.x,
              DU = XU.clientY - pU.y;
            Math.abs(hU) >= dU && Math.abs(hU) >= HU * Math.abs(DU) && !vU(pU.target, aU) && cU.current(hU < 0 ? 1 : -1)
          },
          nU = () => {
            EU = null
          };
        return aU.addEventListener("touchstart", XU, {
          passive: !0
        }), aU.addEventListener("touchend", AU, {
          passive: !0
        }), aU.addEventListener("touchcancel", nU, {
          passive: !0
        }), () => {
          aU.removeEventListener("touchstart", XU), aU.removeEventListener("touchend", AU), aU.removeEventListener("touchcancel", nU)
        }
      }), [UU, pU])
    }
  },
  14002: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => sU
    });
    var EU = aU(28),
      cU = aU(1846),
      XU = aU(106);
    const dU = {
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

    function HU() {
      return (0, XU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const sU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, pU) {
        var aU;
        if (!this.deps.enabled()) return;
        const EU = dU[UU],
          cU = null !== pU && void 0 !== pU ? pU : EU.pattern;
        if (null === cU) return void console.warn("No vibration pattern for", UU);
        const XU = this.deps.now();
        XU - this.lastAnyAt < 40 && EU.priority < this.playingPriority || XU - (null !== (aU = this.lastAt.get(UU)) && void 0 !== aU ? aU : -1 / 0) < EU.minGapMs || XU < this.playingUntil && EU.priority < this.playingPriority || (this.lastAt.set(UU, XU), this.lastAnyAt = XU, this.playingUntil = XU + cU.reduce(((UU, pU) => UU + pU), 0), this.playingPriority = EU.priority, this.deps.vibrate(cU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => HU() && EU.e.get("isTouchScreen") && EU.e.get("clientEscMenuOptions").vibration && !(0, cU.f)()
    })
  },
  40494: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);