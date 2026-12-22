export const id = 208;
export const ids = [208, 293];
export const modules = {
  41928: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      e: () => HI,
      i: () => cI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(4328),
      KI = eI(41942),
      SI = eI(41970),
      fI = eI(1438),
      GI = eI(41934),
      uI = eI(41964),
      yI = eI(1336);

    function TI(II) {
      let {
        achievementKey: LI,
        unlockedAt: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, fI.C)(), SI = (0, aI.l)(LI), TI = KI.d.getDefinition(LI);
      if (!SI || !TI) return null;
      const HI = null === eI ? TI.title : `${TI.title}\n${AI("achievements:unlockedOn",{date:(0,uI.c)(XI.code,eI)})}`;
      return (0, yI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: HI,
        children: (0, yI.jsx)(GI.d, {
          scope: SI.scope,
          id: SI.name,
          locked: !1
        })
      })
    }

    function HI(II) {
      var LI;
      let {
        unlock: eI,
        onPick: AI
      } = II;
      const {
        t: XI
      } = (0, fI.C)(), aI = null === eI.achKey ? null : KI.d.getDefinition(eI.achKey);
      if (null !== eI.achKey && !aI) return null;
      const SI = null !== eI.achKey ? (0, yI.jsx)(TI, {
        achievementKey: eI.achKey,
        unlockedAt: eI.achUnlockedAt
      }) : (0, yI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: XI("achievements:secretTitle"),
        children: (0, yI.jsx)(vI, {
          scope: eI.achScope
        })
      });
      return AI ? (0, yI.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (LI = null === aI || void 0 === aI ? void 0 : aI.title) && void 0 !== LI ? LI : XI("achievements:secretTitle"),
        onClick: AI,
        children: SI
      }) : SI
    }

    function vI(II) {
      let {
        scope: LI
      } = II;
      return (0, yI.jsx)(GI.d, {
        scope: LI,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function cI(II) {
      return KI.d.getKnownKeys(II)
    }

    function JI(II) {
      let {
        showcase: LI,
        compact: eI = !1,
        showsEmptySlots: AI = !1,
        onPick: aI
      } = II;
      const fI = cI(LI);
      return (0, yI.jsx)("div", {
        className: XI()("AchievementShowcaseBanner", {
          Compact: eI
        }),
        children: Array.from({
          length: AI ? SI.i : fI.length
        }, ((II, LI) => {
          const AI = LI < fI.length ? fI[LI] : null,
            SI = null === AI ? null : KI.d.getDefinition(AI),
            GI = (0, yI.jsxs)(yI.Fragment, {
              children: [null !== AI && (0, yI.jsx)(TI, {
                achievementKey: AI,
                unlockedAt: null
              }), !eI && SI && (0, yI.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: SI.title
              })]
            });
          return aI && null !== AI && SI ? (0, yI.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": SI.title,
            onClick: () => {
              aI(AI)
            },
            children: GI
          }, AI) : (0, yI.jsx)("div", {
            className: XI()("AchievementShowcaseSlot", {
              Empty: null === SI
            }),
            children: GI
          }, null !== AI && void 0 !== AI ? AI : `empty${LI}`)
        }))
      })
    }
  },
  44433: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      PlayerProfileAchievements: () => sI,
      default: () => UI
    });
    eI(41922);
    var AI = eI(73),
      XI = eI(41534),
      aI = eI(1438),
      KI = eI(44438),
      SI = eI(44444),
      fI = eI(44448),
      GI = eI(1736),
      uI = eI(44369),
      yI = eI(44465),
      TI = eI(1559),
      HI = eI(41975),
      vI = eI(1336);

    function cI(II) {
      let {
        player: LI,
        own: eI,
        openOnKey: AI
      } = II;
      const XI = (0, HI.usePlayerAchievements)({
        ...(0, HI.getPlayerAchievementsRequest)(LI),
        achAll: !0
      });
      return (0, vI.jsx)(JI, {
        name: LI.name,
        state: XI,
        own: eI,
        openOnKey: AI
      })
    }

    function JI(II) {
      let {
        name: LI,
        state: eI,
        own: AI = null,
        openOnKey: XI = null
      } = II;
      const {
        t: SI
      } = (0, aI.C)(), GI = (0, uI.e)(), HI = "loaded" === eI.status ? eI.response : null, cI = (0, fI.h)(HI, AI), {
        snapshot: JI
      } = cI, BI = {
        claims: cI.claims,
        saveShowcase: cI.saveShowcase,
        rarities: GI,
        friends: null
      };
      return (0, vI.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, vI.jsx)(TI.c, {
          children: SI("achievements:playerAchievements", {
            name: LI
          })
        }), JI && (0, vI.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, vI.jsx)(KI.e, {
            level: JI.level
          })
        }), "loading" === eI.status && (0, vI.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === eI.status || HI && !JI) && (0, vI.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: SI("achievements:loadFailed")
        }), JI && (0, vI.jsx)(yI.b, {
          snapshot: JI,
          context: BI,
          openOnKey: XI,
          tabsInMenuBar: !1
        })]
      })
    }
    var BI = eI(44387),
      hI = eI(41928),
      pI = eI(41964),
      zI = eI(44460),
      dI = eI(41982),
      CI = eI(1853),
      wI = eI(44469);

    function mI(II) {
      let {
        claim: LI,
        onClaim: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, aI.C)(), KI = XI.code, SI = (0, wI.h)(LI.keys.join()), fI = LI.keys.length, GI = fI > 0, uI = (0, pI.N)(AI, KI, LI.xp);
      let yI = null;
      if (LI.inGames > 0) {
        const II = {
          count: LI.inGames.toLocaleString(KI)
        };
        yI = null === LI.inGameScope ? AI(GI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : AI(GI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...II,
          game: (0, pI.x)(AI, LI.inGameScope)
        })
      }
      return (0, vI.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [fI > 0 && (0, vI.jsx)(CI.k, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: SI.claiming,
          onClick: () => {
            SI.send((() => eI(LI.keys)))
          },
          children: [1 === fI ? AI("achievements:profileClaimOne") : AI("achievements:profileClaimMany", {
            count: fI.toLocaleString(KI)
          }), ...null === uI ? [] : [uI]].join(" \xb7 ")
        }), SI.failed && (0, vI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: AI("achievements:claimFailed")
        }), null !== yI && (0, vI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: yI
        })]
      })
    }

    function UI(II) {
      let {
        player: LI,
        isOwnProfile: eI
      } = II;
      const AI = (0, HI.usePlayerAchievements)((0, HI.getPlayerAchievementsRequest)(LI));
      return (0, vI.jsx)(sI, {
        state: AI,
        isOwnProfile: eI,
        onClaim: SI.e,
        onSeeAll: II => {
          ! function(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            GI.NotificationProvider.showCustomPopup({
              body: (0, vI.jsx)(cI, {
                player: II,
                own: LI,
                openOnKey: eI
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(LI, eI ? fI.d : null, II)
        }
      })
    }

    function sI(II) {
      var LI;
      let {
        state: eI,
        isOwnProfile: AI,
        onClaim: XI,
        onSeeAll: KI
      } = II;
      const {
        t: SI
      } = (0, aI.C)(), fI = (0, zI.b)(), GI = "loaded" === eI.status ? eI.response.achView : void 0;
      if (null === GI || GI && !(0, dI.p)(GI, AI)) return null;
      const uI = "loaded" === eI.status && AI ? eI.response.achOwnClaimable : null;
      return (0, vI.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, vI.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: SI("achievements:tab")
        }), "loading" === eI.status && (0, vI.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === eI.status && (0, vI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: SI("achievements:loadFailed")
        }), GI && ((null !== (LI = GI.achXp) && void 0 !== LI ? LI : 0) > 0 || (0, dI.o)(GI) ? (0, vI.jsx)(WI, {
          view: GI,
          isOwnProfile: AI,
          claim: uI && (0, dI.g)(uI, fI),
          onClaim: XI,
          onSeeAll: KI
        }) : (0, vI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: SI("achievements:noRecordYet")
        }))]
      })
    }

    function WI(II) {
      var LI;
      let {
        view: eI,
        isOwnProfile: SI,
        claim: fI,
        onClaim: GI,
        onSeeAll: uI
      } = II;
      const {
        t: yI,
        selectedLanguage: TI
      } = (0, aI.C)(), [HI, cI] = (0, AI.useState)(!1), JI = (0, hI.i)(eI.achShowcase), zI = (0, dI.l)(eI), CI = (0, dI.i)(zI.length), wI = (0, dI.e)(eI);
      return (0, vI.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [XI.b && (0, vI.jsx)(KI.e, {
          level: (0, XI.e)(null !== (LI = eI.achXp) && void 0 !== LI ? LI : 0),
          totalXp: SI ? eI.achXp : void 0
        }), fI && (0, vI.jsx)(mI, {
          claim: fI,
          onClaim: GI
        }), (JI.length > 0 || SI) && (0, vI.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, vI.jsx)(hI.d, {
            showcase: JI,
            showsEmptySlots: SI,
            onPick: uI
          }), SI && 0 === JI.length && (0, vI.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: yI("achievements:showcaseHint")
          })]
        }), zI.length > 0 && (0, vI.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (HI ? zI : zI.slice(0, CI)).map((II => (0, vI.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, vI.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, pI.x)(yI, II.achScope)
            }), (0, vI.jsx)(BI.b, {
              value: II.achUnlocked,
              target: II.achTotal,
              compact: !0
            })]
          }, II.achScope)))
        }), CI < zI.length && (0, vI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": HI,
          onClick: () => {
            cI(!HI)
          },
          children: HI ? yI("achievements:showLess") : yI("achievements:moreGames", {
            count: (zI.length - CI).toLocaleString(TI.code)
          })
        }), wI.length > 0 && (0, vI.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, vI.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: yI("achievements:latest")
          }), wI.map(((II, LI) => {
            var eI;
            return (0, vI.jsx)(hI.e, {
              unlock: II,
              onPick: () => {
                uI(II.achKey)
              }
            }, null !== (eI = II.achKey) && void 0 !== eI ? eI : `secret${LI}`)
          }))]
        }), (0, vI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            uI(null)
          },
          children: yI("achievements:seeAll")
        })]
      })
    }
  },
  41982: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI,
      g: () => fI,
      i: () => yI,
      l: () => GI,
      o: () => KI,
      p: () => SI
    });
    var AI = eI(41942),
      XI = eI(4335),
      aI = eI(4328);

    function KI(II) {
      return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
    }

    function SI(II, LI) {
      var eI;
      return LI || (null !== (eI = II.achXp) && void 0 !== eI ? eI : 0) > 0 || KI(II)
    }

    function fI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI.d;
      const KI = [],
        SI = [];
      let fI = 0;
      for (const AI of II) {
        const II = eI.getDefinition(AI);
        II && eI.givesClaimAt(AI, LI) && (eI.isClaimableIn(AI, []) ? (KI.push(AI), fI += (0, XI.bb)(II)) : SI.push((0, aI.l)(AI).scope))
      }
      if (0 === KI.length && 0 === SI.length) return null;
      const GI = new Set(SI);
      return {
        keys: KI,
        xp: fI,
        inGames: SI.length,
        inGameScope: 1 === GI.size ? [...GI][0] : null
      }
    }

    function GI(II) {
      return II.achSets.filter((II => II.achScope !== XI.eb && II.achUnlocked > 0)).sort(((II, LI) => LI.achUnlocked - II.achUnlocked || LI.achUnlocked / LI.achTotal - II.achUnlocked / II.achTotal))
    }
    const uI = 4;

    function yI(II) {
      return II > uI + 1 ? uI : II
    }

    function TI(II) {
      return II.achRecent.filter((LI => null === LI.achKey || !II.achShowcase.includes(LI.achKey)))
    }
  },
  39005: (II, LI, eI) => {
    eI.d(LI, {
      e: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(97),
      SI = eI(39010),
      fI = eI(38995),
      GI = eI(10203),
      uI = eI(5136),
      yI = eI(4953),
      TI = eI(1360),
      HI = eI(39018),
      vI = eI(1114),
      cI = eI(5144),
      JI = eI(1336);

    function BI(II) {
      let {
        tabs: LI,
        value: eI,
        onChange: AI,
        ariaLabel: BI,
        reselectable: hI,
        rowRef: pI,
        swipeable: zI = !1,
        dropdown: dI = !1
      } = II;
      const CI = (0, aI.useRef)(null),
        wI = null !== pI && void 0 !== pI ? pI : CI,
        {
          tabs: mI,
          body: UI,
          pageTabs: sI
        } = (0, aI.useContext)(fI.h);
      (0, GI.d)(UI, zI && null !== mI, (II => {
        const XI = LI.findIndex((II => II.value === eI)),
          aI = LI[XI + II];
        void 0 !== aI && AI(aI.value)
      }));
      const WI = (0, vI.m)(TI.q),
        FI = LI.length > 1 && (WI || dI || sI),
        lI = sI && LI.length < 2;
      if ((0, HI.d)(wI, {
          attached: null !== mI && !lI
        }), (0, aI.useLayoutEffect)((() => {
          const II = wI.current,
            LI = null === II || void 0 === II ? void 0 : II.querySelector(".SegmentedToggleOptionSelected");
          II && LI && (0, cI.e)(II, LI, "x")
        }), [eI, mI, wI, FI]), null === mI || lI) return null;
      const nI = LI.map((II => ({
        value: II.value,
        label: (0, JI.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": II.value,
          children: [(0, JI.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, JI.jsx)(SI.e, {
              icon: II.icon
            })
          }), (0, JI.jsx)("span", {
            className: "MenuBarTabLabel",
            children: II.label
          })]
        }),
        ariaLabel: II.label
      })));
      return (0, KI.createPortal)((0, JI.jsxs)("div", {
        ref: wI,
        className: XI()({
          MenuBarTabsDropdown: FI,
          MenuBarTabs: !FI
        }),
        children: [FI && (0, JI.jsx)(uI.c, {
          options: nI,
          value: eI,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: II => {
            AI(II.value)
          }
        }), !FI && (0, JI.jsx)(yI.b, {
          options: nI,
          value: eI,
          padTabs: "2",
          ariaLabel: BI,
          reselectable: hI,
          onChange: AI
        })]
      }), mI)
    }
  },
  39018: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(73);

    function XI(II) {
      let {
        attached: LI = !0,
        onWheel: eI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const XI = (0, AI.useRef)(eI);
      XI.current = eI, (0, AI.useEffect)((() => {
        if (!LI) return;
        const eI = II.current;

        function AI(II) {
          var LI;
          null === (LI = XI.current) || void 0 === LI || LI.call(XI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || eI.scrollWidth <= eI.clientWidth || (II.preventDefault(), eI.scrollLeft += II.deltaY)
        }
        return eI.addEventListener("wheel", AI, {
          passive: !1
        }), () => {
          eI.removeEventListener("wheel", AI)
        }
      }), [II, LI])
    }
  },
  38995: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      f: () => SI,
      h: () => aI,
      k: () => fI
    });
    var AI = eI(73),
      XI = eI(97);
    const aI = (0, AI.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      KI = (0, AI.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function SI(II) {
      let {
        children: LI
      } = II;
      const eI = (0, AI.useContext)(aI).page;
      return null === eI ? null : (0, XI.createPortal)(LI, eI)
    }

    function fI(II) {
      const LI = (0, AI.useContext)(KI);
      (0, AI.useLayoutEffect)((() => {
        if (II) return LI((II => II + 1)), () => {
          LI((II => II - 1))
        }
      }), [II, LI])
    }
  },
  39010: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(1771),
      XI = eI(1336);

    function aI(II) {
      let {
        icon: LI
      } = II;
      return "string" === typeof LI ? (0, XI.jsx)(AI.d, {
        name: LI
      }) : (0, XI.jsx)(LI, {})
    }
  },
  10203: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => yI
    });
    var AI = eI(73);
    const XI = "data-tab-swipe-ignore",
      aI = {
        [XI]: ""
      },
      KI = 60,
      SI = 2.5,
      fI = 700,
      GI = 24,
      uI = `input, textarea, select, [contenteditable], [${XI}]`;

    function yI(II, LI, eI) {
      const XI = (0, AI.useRef)(eI);
      XI.current = eI, (0, AI.useEffect)((() => {
        const eI = II.current;
        if (!LI || null === eI) return;
        let AI = null;
        const aI = II => {
            AI = null;
            const LI = II.touches[0];
            1 !== II.touches.length || !(II.target instanceof Element) || LI.clientX < GI || LI.clientX > window.innerWidth - GI || null !== II.target.closest(uI) || (AI = {
              x: LI.clientX,
              y: LI.clientY,
              time: II.timeStamp,
              target: II.target
            })
          },
          yI = II => {
            const LI = AI;
            if (AI = null, null === LI || II.touches.length > 0 || II.timeStamp - LI.time > fI) return;
            const aI = II.changedTouches[0],
              GI = aI.clientX - LI.x,
              uI = aI.clientY - LI.y;
            Math.abs(GI) >= KI && Math.abs(GI) >= SI * Math.abs(uI) && ! function(II, LI) {
              for (let eI = II; null !== eI && eI !== LI; eI = eI.parentElement)
                if (eI.scrollWidth > eI.clientWidth + 1) {
                  const II = getComputedStyle(eI).overflowX;
                  if ("auto" === II || "scroll" === II) return !0
                } return !1
            }(LI.target, eI) && XI.current(GI < 0 ? 1 : -1)
          },
          TI = () => {
            AI = null
          };
        return eI.addEventListener("touchstart", aI, {
          passive: !0
        }), eI.addEventListener("touchend", yI, {
          passive: !0
        }), eI.addEventListener("touchcancel", TI, {
          passive: !0
        }), () => {
          eI.removeEventListener("touchstart", aI), eI.removeEventListener("touchend", yI), eI.removeEventListener("touchcancel", TI)
        }
      }), [II, LI])
    }
  },
  12827: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      h: () => fI
    });
    var AI = eI(26),
      XI = eI(1713),
      aI = eI(121);
    const KI = {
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

    function SI() {
      return (0, aI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, LI) {
        var eI;
        if (!this.deps.enabled()) return;
        const AI = KI[II],
          XI = null !== LI && void 0 !== LI ? LI : AI.pattern;
        if (null === XI) return void console.warn("No vibration pattern for", II);
        const aI = this.deps.now();
        aI - this.lastAnyAt < 40 && AI.priority < this.playingPriority || aI - (null !== (eI = this.lastAt.get(II)) && void 0 !== eI ? eI : -1 / 0) < AI.minGapMs || aI < this.playingUntil && AI.priority < this.playingPriority || (this.lastAt.set(II, aI), this.lastAnyAt = aI, this.playingUntil = aI + XI.reduce(((II, LI) => II + LI), 0), this.playingPriority = AI.priority, this.deps.vibrate(XI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => SI() && AI.e.get("isTouchScreen") && AI.e.get("clientEscMenuOptions").vibration && !(0, XI.g)()
    })
  },
  39339: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);