export const id = 216;
export const ids = [216, 299];
export const modules = {
  42798: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => tC,
      f: () => MC,
      j: () => iC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(5296),
      gC = zC(42808),
      yC = zC(42832),
      kC = zC(1598),
      GC = zC(42800),
      vC = zC(42824),
      pC = zC(1449);

    function nC(CC) {
      let {
        achievementKey: FC,
        unlockedAt: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, kC.D)(), yC = (0, cC.h)(FC), nC = gC.e.getDefinition(FC);
      if (!yC || !nC) return null;
      const MC = null === zC ? nC.title : `${nC.title}\n${IC("achievements:unlockedOn",{date:(0,vC.e)(wC.code,zC)})}`;
      return (0, pC.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: MC,
        children: (0, pC.jsx)(GC.b, {
          scope: yC.scope,
          id: yC.name,
          locked: !1
        })
      })
    }

    function MC(CC) {
      var FC;
      let {
        unlock: zC,
        onPick: IC
      } = CC;
      const {
        t: wC
      } = (0, kC.D)(), cC = null === zC.achKey ? null : gC.e.getDefinition(zC.achKey);
      if (null !== zC.achKey && !cC) return null;
      const yC = null !== zC.achKey ? (0, pC.jsx)(nC, {
        achievementKey: zC.achKey,
        unlockedAt: zC.achUnlockedAt
      }) : (0, pC.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: wC("achievements:secretTitle"),
        children: (0, pC.jsx)(NC, {
          scope: zC.achScope
        })
      });
      return IC ? (0, pC.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (FC = null === cC || void 0 === cC ? void 0 : cC.title) && void 0 !== FC ? FC : wC("achievements:secretTitle"),
        onClick: IC,
        children: yC
      }) : yC
    }

    function NC(CC) {
      let {
        scope: FC
      } = CC;
      return (0, pC.jsx)(GC.b, {
        scope: FC,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function iC(CC) {
      return gC.e.getKnownKeys(CC)
    }

    function tC(CC) {
      let {
        showcase: FC,
        compact: zC = !1,
        showsEmptySlots: IC = !1,
        onPick: cC
      } = CC;
      const kC = iC(FC);
      return (0, pC.jsx)("div", {
        className: wC()("AchievementShowcaseBanner", {
          Compact: zC
        }),
        children: Array.from({
          length: IC ? yC.g : kC.length
        }, ((CC, FC) => {
          const IC = FC < kC.length ? kC[FC] : null,
            yC = null === IC ? null : gC.e.getDefinition(IC),
            GC = (0, pC.jsxs)(pC.Fragment, {
              children: [null !== IC && (0, pC.jsx)(nC, {
                achievementKey: IC,
                unlockedAt: null
              }), !zC && yC && (0, pC.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: yC.title
              })]
            });
          return cC && null !== IC && yC ? (0, pC.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": yC.title,
            onClick: () => {
              cC(IC)
            },
            children: GC
          }, IC) : (0, pC.jsx)("div", {
            className: wC()("AchievementShowcaseSlot", {
              Empty: null === yC
            }),
            children: GC
          }, null !== IC && void 0 !== IC ? IC : `empty${FC}`)
        }))
      })
    }
  },
  45259: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      PlayerProfileAchievements: () => OC,
      default: () => RC
    });
    zC(42790);
    var IC = zC(81),
      wC = zC(42367),
      cC = zC(1598),
      gC = zC(45263),
      yC = zC(45266),
      kC = zC(45268),
      GC = zC(1874),
      vC = zC(45185),
      pC = zC(45277),
      nC = zC(1692),
      MC = zC(42835),
      NC = zC(1449);

    function iC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      GC.NotificationProvider.showCustomPopup({
        body: (0, NC.jsx)(tC, {
          player: CC,
          own: FC,
          openOnKey: zC
        }),
        middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
      })
    }

    function tC(CC) {
      let {
        player: FC,
        own: zC,
        openOnKey: IC
      } = CC;
      const wC = (0, MC.usePlayerAchievements)({
        ...(0, MC.getPlayerAchievementsRequest)(FC),
        achAll: !0
      });
      return (0, NC.jsx)(JC, {
        name: FC.name,
        state: wC,
        own: zC,
        openOnKey: IC
      })
    }

    function JC(CC) {
      let {
        name: FC,
        state: zC,
        own: IC = null,
        openOnKey: wC = null
      } = CC;
      const {
        t: yC
      } = (0, cC.D)(), GC = (0, vC.d)(), MC = "loaded" === zC.status ? zC.response : null, iC = (0, kC.i)(MC, IC), {
        snapshot: tC
      } = iC, JC = {
        claims: iC.claims,
        saveShowcase: iC.saveShowcase,
        rarities: GC,
        friends: null
      };
      return (0, NC.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, NC.jsx)(nC.c, {
          children: yC("achievements:playerAchievements", {
            name: FC
          })
        }), tC && (0, NC.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, NC.jsx)(gC.d, {
            level: tC.level
          })
        }), "loading" === zC.status && (0, NC.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === zC.status || MC && !tC) && (0, NC.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: yC("achievements:loadFailed")
        }), tC && (0, NC.jsx)(pC.c, {
          snapshot: tC,
          context: JC,
          openOnKey: wC,
          tabsInMenuBar: !1
        })]
      })
    }
    var fC = zC(45206),
      UC = zC(42798),
      SC = zC(42824),
      PC = zC(45273),
      WC = zC(42837),
      VC = zC(1992),
      aC = zC(45284);

    function HC(CC) {
      let {
        claim: FC,
        onClaim: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, cC.D)(), gC = wC.code, yC = (0, aC.g)(FC.keys.join()), kC = FC.keys.length, GC = kC > 0, vC = (0, SC.N)(IC, gC, FC.xp);
      let pC = null;
      if (FC.inGames > 0) {
        const CC = {
          count: FC.inGames.toLocaleString(gC)
        };
        pC = null === FC.inGameScope ? IC(GC ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", CC) : IC(GC ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...CC,
          game: (0, SC.A)(IC, FC.inGameScope)
        })
      }
      return (0, NC.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [kC > 0 && (0, NC.jsx)(VC.q, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: yC.claiming,
          onClick: () => {
            yC.send((() => zC(FC.keys)))
          },
          children: [1 === kC ? IC("achievements:profileClaimOne") : IC("achievements:profileClaimMany", {
            count: kC.toLocaleString(gC)
          }), ...null === vC ? [] : [vC]].join(" \xb7 ")
        }), yC.failed && (0, NC.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: IC("achievements:claimFailed")
        }), null !== pC && (0, NC.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: pC
        })]
      })
    }

    function RC(CC) {
      let {
        player: FC,
        isOwnProfile: zC,
        onSettled: wC
      } = CC;
      const cC = (0, MC.usePlayerAchievements)((0, MC.getPlayerAchievementsRequest)(FC)),
        gC = (0, IC.useRef)({
          name: FC.name,
          state: cC
        }),
        GC = gC.current,
        vC = "loaded" === GC.state.status && GC.name !== FC.name;
      ("loaded" === cC.status || "failed" === cC.status && !vC) && (gC.current = {
        name: FC.name,
        state: cC
      });
      const pC = gC.current.state,
        nC = "loading" !== pC.status;
      return (0, IC.useEffect)((() => {
        nC && wC()
      }), [nC, wC]), (0, NC.jsx)(OC, {
        state: pC,
        isOwnProfile: zC,
        onClaim: yC.c,
        onSeeAll: CC => {
          iC(FC, zC ? kC.e : null, CC)
        }
      })
    }

    function OC(CC) {
      var FC;
      let {
        state: zC,
        isOwnProfile: IC,
        onClaim: wC,
        onSeeAll: gC
      } = CC;
      const {
        t: yC
      } = (0, cC.D)(), kC = (0, PC.d)(), GC = "loaded" === zC.status ? zC.response.achView : void 0;
      if (null === GC || GC && !(0, WC.q)(GC, IC)) return null;
      const vC = "loaded" === zC.status && IC ? zC.response.achOwnClaimable : null;
      return (0, NC.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, NC.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: yC("achievementsTab:name")
        }), "loading" === zC.status && (0, NC.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === zC.status && (0, NC.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: yC("achievements:loadFailed")
        }), GC && ((null !== (FC = GC.achXp) && void 0 !== FC ? FC : 0) > 0 || (0, WC.n)(GC) ? (0, NC.jsx)(bC, {
          view: GC,
          isOwnProfile: IC,
          claim: vC && (0, WC.e)(vC, kC),
          onClaim: wC,
          onSeeAll: gC
        }) : (0, NC.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: yC("achievements:noRecordYet")
        }))]
      })
    }

    function bC(CC) {
      var FC;
      let {
        view: zC,
        isOwnProfile: yC,
        claim: kC,
        onClaim: GC,
        onSeeAll: vC
      } = CC;
      const {
        t: pC,
        selectedLanguage: nC
      } = (0, cC.D)(), [MC, iC] = (0, IC.useState)(!1), tC = (0, UC.j)(zC.achShowcase), JC = (0, WC.k)(zC), PC = (0, WC.h)(JC.length), VC = (0, WC.b)(zC);
      return (0, NC.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [wC.b && (0, NC.jsx)(gC.d, {
          level: (0, wC.j)(null !== (FC = zC.achXp) && void 0 !== FC ? FC : 0),
          totalXp: yC ? zC.achXp : void 0
        }), kC && (0, NC.jsx)(HC, {
          claim: kC,
          onClaim: GC
        }), (tC.length > 0 || yC) && (0, NC.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, NC.jsx)(UC.b, {
            showcase: tC,
            showsEmptySlots: yC,
            onPick: vC
          }), yC && 0 === tC.length && (0, NC.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: pC("achievements:showcaseHint")
          })]
        }), JC.length > 0 && (0, NC.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (MC ? JC : JC.slice(0, PC)).map((CC => (0, NC.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, NC.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, SC.A)(pC, CC.achScope)
            }), (0, NC.jsx)(fC.b, {
              value: CC.achUnlocked,
              target: CC.achTotal,
              compact: !0
            })]
          }, CC.achScope)))
        }), PC < JC.length && (0, NC.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": MC,
          onClick: () => {
            iC(!MC)
          },
          children: MC ? pC("achievements:showLess") : pC("achievements:moreGames", {
            count: (JC.length - PC).toLocaleString(nC.code)
          })
        }), VC.length > 0 && (0, NC.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, NC.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: pC("achievements:latest")
          }), VC.map(((CC, FC) => {
            var zC;
            return (0, NC.jsx)(UC.f, {
              unlock: CC,
              onPick: () => {
                vC(CC.achKey)
              }
            }, null !== (zC = CC.achKey) && void 0 !== zC ? zC : `secret${FC}`)
          }))]
        }), (0, NC.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            vC(null)
          },
          children: pC("achievements:seeAll")
        })]
      })
    }
  },
  42837: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      e: () => kC,
      h: () => pC,
      k: () => GC,
      n: () => gC,
      q: () => yC
    });
    var IC = zC(42808),
      wC = zC(5305),
      cC = zC(5296);

    function gC(CC) {
      return CC.achRecent.length > 0 || CC.achSets.some((CC => CC.achUnlocked > 0))
    }

    function yC(CC, FC) {
      var zC;
      return FC || (null !== (zC = CC.achXp) && void 0 !== zC ? zC : 0) > 0 || gC(CC)
    }

    function kC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IC.e;
      const gC = [],
        yC = [];
      let kC = 0;
      for (const IC of CC) {
        const CC = zC.getDefinition(IC);
        CC && zC.givesClaimAt(IC, FC) && (zC.isClaimableIn(IC, []) ? (gC.push(IC), kC += (0, wC.X)(CC)) : yC.push((0, cC.h)(IC).scope))
      }
      if (0 === gC.length && 0 === yC.length) return null;
      const GC = new Set(yC);
      return {
        keys: gC,
        xp: kC,
        inGames: yC.length,
        inGameScope: 1 === GC.size ? [...GC][0] : null
      }
    }

    function GC(CC) {
      return CC.achSets.filter((CC => CC.achScope !== wC.db && CC.achUnlocked > 0)).sort(((CC, FC) => FC.achUnlocked - CC.achUnlocked || FC.achUnlocked / FC.achTotal - CC.achUnlocked / CC.achTotal))
    }
    const vC = 4;

    function pC(CC) {
      return CC > vC + 1 ? vC : CC
    }

    function nC(CC) {
      return CC.achRecent.filter((FC => null === FC.achKey || !CC.achShowcase.includes(FC.achKey)))
    }
  },
  39807: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(98),
      yC = zC(39810),
      kC = zC(39800),
      GC = zC(11454),
      vC = zC(6171),
      pC = zC(5950),
      nC = zC(1470),
      MC = zC(39817),
      NC = zC(1245),
      iC = zC(6182),
      tC = zC(1449);

    function JC(CC) {
      let {
        tabs: FC,
        value: zC,
        onChange: IC,
        ariaLabel: JC,
        reselectable: fC,
        rowRef: UC,
        swipeable: SC = !1,
        dropdown: PC = !1
      } = CC;
      const WC = (0, cC.useRef)(null),
        VC = null !== UC && void 0 !== UC ? UC : WC,
        {
          tabs: aC,
          body: HC,
          pageTabs: RC
        } = (0, cC.useContext)(kC.g);
      (0, GC.f)(HC, SC && null !== aC, (CC => {
        const wC = FC.findIndex((CC => CC.value === zC)),
          cC = FC[wC + CC];
        void 0 !== cC && IC(cC.value)
      }));
      const OC = (0, NC.q)(nC.t),
        bC = FC.length > 1 && (OC || PC || RC),
        xC = RC && FC.length < 2;
      if ((0, MC.b)(VC, {
          attached: null !== aC && !xC
        }), (0, cC.useLayoutEffect)((() => {
          const CC = VC.current,
            FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".SegmentedToggleOptionSelected");
          CC && FC && (0, iC.e)(CC, FC, "x")
        }), [zC, aC, VC, bC]), null === aC || xC) return null;
      const ZC = FC.map((CC => ({
        value: CC.value,
        label: (0, tC.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": CC.value,
          children: [(0, tC.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, tC.jsx)(yC.d, {
              icon: CC.icon
            })
          }), (0, tC.jsx)("span", {
            className: "MenuBarTabLabel",
            children: CC.label
          })]
        }),
        ariaLabel: CC.label
      })));
      return (0, gC.createPortal)((0, tC.jsxs)("div", {
        ref: VC,
        className: wC()({
          MenuBarTabsDropdown: bC,
          MenuBarTabs: !bC
        }),
        children: [bC && (0, tC.jsx)(vC.d, {
          options: ZC,
          value: zC,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: CC => {
            IC(CC.value)
          }
        }), !bC && (0, tC.jsx)(pC.d, {
          options: ZC,
          value: zC,
          padTabs: "2",
          ariaLabel: JC,
          reselectable: fC,
          onChange: IC
        })]
      }), aC)
    }
  },
  39817: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(81);

    function wC(CC) {
      let {
        attached: FC = !0,
        onWheel: zC
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        if (!FC) return;
        const zC = CC.current;

        function IC(CC) {
          var FC;
          null === (FC = wC.current) || void 0 === FC || FC.call(wC), Math.abs(CC.deltaY) <= Math.abs(CC.deltaX) || zC.scrollWidth <= zC.clientWidth || (CC.preventDefault(), zC.scrollLeft += CC.deltaY)
        }
        return zC.addEventListener("wheel", IC, {
          passive: !1
        }), () => {
          zC.removeEventListener("wheel", IC)
        }
      }), [CC, FC])
    }
  },
  39800: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      f: () => yC,
      g: () => cC,
      i: () => kC
    });
    var IC = zC(81),
      wC = zC(98);
    const cC = (0, IC.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      gC = (0, IC.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function yC(CC) {
      let {
        children: FC
      } = CC;
      const zC = (0, IC.useContext)(cC).page;
      return null === zC ? null : (0, wC.createPortal)(FC, zC)
    }

    function kC(CC) {
      const FC = (0, IC.useContext)(gC);
      (0, IC.useLayoutEffect)((() => {
        if (CC) return FC((CC => CC + 1)), () => {
          FC((CC => CC - 1))
        }
      }), [CC, FC])
    }
  },
  39810: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(1918),
      wC = zC(1449);

    function cC(CC) {
      let {
        icon: FC
      } = CC;
      return "string" === typeof FC ? (0, wC.jsx)(IC.d, {
        name: FC
      }) : (0, wC.jsx)(FC, {})
    }
  },
  11454: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      f: () => nC
    });
    var IC = zC(81);
    const wC = "data-tab-swipe-ignore",
      cC = {
        [wC]: ""
      },
      gC = 60,
      yC = 2.5,
      kC = 700,
      GC = 24,
      vC = `input, textarea, select, [contenteditable], [${wC}]`;

    function pC(CC, FC) {
      for (let zC = CC; null !== zC && zC !== FC; zC = zC.parentElement)
        if (zC.scrollWidth > zC.clientWidth + 1) {
          const CC = getComputedStyle(zC).overflowX;
          if ("auto" === CC || "scroll" === CC) return !0
        } return !1
    }

    function nC(CC, FC, zC) {
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        const zC = CC.current;
        if (!FC || null === zC) return;
        let IC = null;
        const cC = CC => {
            IC = null;
            const FC = CC.touches[0];
            1 !== CC.touches.length || !(CC.target instanceof Element) || FC.clientX < GC || FC.clientX > window.innerWidth - GC || null !== CC.target.closest(vC) || (IC = {
              x: FC.clientX,
              y: FC.clientY,
              time: CC.timeStamp,
              target: CC.target
            })
          },
          nC = CC => {
            const FC = IC;
            if (IC = null, null === FC || CC.touches.length > 0 || CC.timeStamp - FC.time > kC) return;
            const cC = CC.changedTouches[0],
              GC = cC.clientX - FC.x,
              vC = cC.clientY - FC.y;
            Math.abs(GC) >= gC && Math.abs(GC) >= yC * Math.abs(vC) && !pC(FC.target, zC) && wC.current(GC < 0 ? 1 : -1)
          },
          MC = () => {
            IC = null
          };
        return zC.addEventListener("touchstart", cC, {
          passive: !0
        }), zC.addEventListener("touchend", nC, {
          passive: !0
        }), zC.addEventListener("touchcancel", MC, {
          passive: !0
        }), () => {
          zC.removeEventListener("touchstart", cC), zC.removeEventListener("touchend", nC), zC.removeEventListener("touchcancel", MC)
        }
      }), [CC, FC])
    }
  },
  14011: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => kC
    });
    var IC = zC(29),
      wC = zC(1817),
      cC = zC(119);
    const gC = {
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

    function yC() {
      return (0, cC.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kC = new class {
      constructor(CC) {
        this.deps = CC, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(CC, FC) {
        var zC;
        if (!this.deps.enabled()) return;
        const IC = gC[CC],
          wC = null !== FC && void 0 !== FC ? FC : IC.pattern;
        if (null === wC) return void console.warn("No vibration pattern for", CC);
        const cC = this.deps.now();
        cC - this.lastAnyAt < 40 && IC.priority < this.playingPriority || cC - (null !== (zC = this.lastAt.get(CC)) && void 0 !== zC ? zC : -1 / 0) < IC.minGapMs || cC < this.playingUntil && IC.priority < this.playingPriority || (this.lastAt.set(CC, cC), this.lastAnyAt = cC, this.playingUntil = cC + wC.reduce(((CC, FC) => CC + FC), 0), this.playingPriority = IC.priority, this.deps.vibrate(wC))
      }
    }({
      vibrate: CC => {
        navigator.vibrate([...CC])
      },
      now: () => performance.now(),
      enabled: () => yC() && IC.b.get("isTouchScreen") && IC.b.get("clientEscMenuOptions").vibration && !(0, wC.e)()
    })
  },
  40189: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = 10
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);