export const id = 208;
export const ids = [208, 293];
export const modules = {
  42035: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => eF,
      f: () => CF,
      j: () => GF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(4422),
      ZF = yF(42056),
      pF = yF(42081),
      uF = yF(1469),
      HF = yF(42043),
      NF = yF(42075),
      rF = yF(1343);

    function AF(FF) {
      let {
        achievementKey: LF,
        unlockedAt: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, uF.H)(), pF = (0, UF.h)(LF), AF = ZF.d.getDefinition(LF);
      if (!pF || !AF) return null;
      const CF = null === yF ? AF.title : `${AF.title}\n${EF("achievements:unlockedOn",{date:(0,NF.c)(VF.code,yF)})}`;
      return (0, rF.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: CF,
        children: (0, rF.jsx)(HF.c, {
          scope: pF.scope,
          id: pF.name,
          locked: !1
        })
      })
    }

    function CF(FF) {
      var LF;
      let {
        unlock: yF,
        onPick: EF
      } = FF;
      const {
        t: VF
      } = (0, uF.H)(), UF = null === yF.achKey ? null : ZF.d.getDefinition(yF.achKey);
      if (null !== yF.achKey && !UF) return null;
      const pF = null !== yF.achKey ? (0, rF.jsx)(AF, {
        achievementKey: yF.achKey,
        unlockedAt: yF.achUnlockedAt
      }) : (0, rF.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: VF("achievements:secretTitle"),
        children: (0, rF.jsx)(JF, {
          scope: yF.achScope
        })
      });
      return EF ? (0, rF.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (LF = null === UF || void 0 === UF ? void 0 : UF.title) && void 0 !== LF ? LF : VF("achievements:secretTitle"),
        onClick: EF,
        children: pF
      }) : pF
    }

    function JF(FF) {
      let {
        scope: LF
      } = FF;
      return (0, rF.jsx)(HF.c, {
        scope: LF,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function GF(FF) {
      return ZF.d.getKnownKeys(FF)
    }

    function eF(FF) {
      let {
        showcase: LF,
        compact: yF = !1,
        showsEmptySlots: EF = !1,
        onPick: UF
      } = FF;
      const uF = GF(LF);
      return (0, rF.jsx)("div", {
        className: VF()("AchievementShowcaseBanner", {
          Compact: yF
        }),
        children: Array.from({
          length: EF ? pF.g : uF.length
        }, ((FF, LF) => {
          const EF = LF < uF.length ? uF[LF] : null,
            pF = null === EF ? null : ZF.d.getDefinition(EF),
            HF = (0, rF.jsxs)(rF.Fragment, {
              children: [null !== EF && (0, rF.jsx)(AF, {
                achievementKey: EF,
                unlockedAt: null
              }), !yF && pF && (0, rF.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: pF.title
              })]
            });
          return UF && null !== EF && pF ? (0, rF.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": pF.title,
            onClick: () => {
              UF(EF)
            },
            children: HF
          }, EF) : (0, rF.jsx)("div", {
            className: VF()("AchievementShowcaseSlot", {
              Empty: null === pF
            }),
            children: HF
          }, null !== EF && void 0 !== EF ? EF : `empty${LF}`)
        }))
      })
    }
  },
  44571: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      PlayerProfileAchievements: () => fF,
      default: () => gF
    });
    yF(42027);
    var EF = yF(70),
      VF = yF(41653),
      UF = yF(1469),
      ZF = yF(44580),
      pF = yF(44583),
      uF = yF(44585),
      HF = yF(1789),
      NF = yF(44509),
      rF = yF(44604),
      AF = yF(1583),
      CF = yF(42083),
      JF = yF(1343);

    function GF(FF) {
      let {
        player: LF,
        own: yF,
        openOnKey: EF
      } = FF;
      const VF = (0, CF.usePlayerAchievements)({
        ...(0, CF.getPlayerAchievementsRequest)(LF),
        achAll: !0
      });
      return (0, JF.jsx)(eF, {
        name: LF.name,
        state: VF,
        own: yF,
        openOnKey: EF
      })
    }

    function eF(FF) {
      let {
        name: LF,
        state: yF,
        own: EF = null,
        openOnKey: VF = null
      } = FF;
      const {
        t: pF
      } = (0, UF.H)(), HF = (0, NF.b)(), CF = "loaded" === yF.status ? yF.response : null, GF = (0, uF.j)(CF, EF), {
        snapshot: eF
      } = GF, bF = {
        claims: GF.claims,
        saveShowcase: GF.saveShowcase,
        rarities: HF,
        friends: null
      };
      return (0, JF.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, JF.jsx)(AF.e, {
          children: pF("achievements:playerAchievements", {
            name: LF
          })
        }), eF && (0, JF.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, JF.jsx)(ZF.d, {
            level: eF.level
          })
        }), "loading" === yF.status && (0, JF.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === yF.status || CF && !eF) && (0, JF.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: pF("achievements:loadFailed")
        }), eF && (0, JF.jsx)(rF.d, {
          snapshot: eF,
          context: bF,
          openOnKey: VF,
          tabsInMenuBar: !1
        })]
      })
    }
    var bF = yF(44533),
      vF = yF(42035),
      QF = yF(42075),
      MF = yF(44595),
      wF = yF(42089),
      aF = yF(1936),
      RF = yF(44611);

    function qF(FF) {
      let {
        claim: LF,
        onClaim: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, UF.H)(), ZF = VF.code, pF = (0, RF.k)(LF.keys.join()), uF = LF.keys.length, HF = uF > 0, NF = (0, QF.R)(EF, ZF, LF.xp);
      let rF = null;
      if (LF.inGames > 0) {
        const FF = {
          count: LF.inGames.toLocaleString(ZF)
        };
        rF = null === LF.inGameScope ? EF(HF ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", FF) : EF(HF ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...FF,
          game: (0, QF.B)(EF, LF.inGameScope)
        })
      }
      return (0, JF.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [uF > 0 && (0, JF.jsx)(aF.i, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: pF.claiming,
          onClick: () => {
            pF.send((() => yF(LF.keys)))
          },
          children: [1 === uF ? EF("achievements:profileClaimOne") : EF("achievements:profileClaimMany", {
            count: uF.toLocaleString(ZF)
          }), ...null === NF ? [] : [NF]].join(" \xb7 ")
        }), pF.failed && (0, JF.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: EF("achievements:claimFailed")
        }), null !== rF && (0, JF.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: rF
        })]
      })
    }

    function gF(FF) {
      let {
        player: LF,
        isOwnProfile: yF
      } = FF;
      const EF = (0, CF.usePlayerAchievements)((0, CF.getPlayerAchievementsRequest)(LF));
      return (0, JF.jsx)(fF, {
        state: EF,
        isOwnProfile: yF,
        onClaim: pF.c,
        onSeeAll: FF => {
          ! function(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            HF.NotificationProvider.showCustomPopup({
              body: (0, JF.jsx)(GF, {
                player: FF,
                own: LF,
                openOnKey: yF
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(LF, yF ? uF.e : null, FF)
        }
      })
    }

    function fF(FF) {
      var LF;
      let {
        state: yF,
        isOwnProfile: EF,
        onClaim: VF,
        onSeeAll: ZF
      } = FF;
      const {
        t: pF
      } = (0, UF.H)(), uF = (0, MF.b)(), HF = "loaded" === yF.status ? yF.response.achView : void 0;
      if (null === HF || HF && !(0, wF.n)(HF, EF)) return null;
      const NF = "loaded" === yF.status && EF ? yF.response.achOwnClaimable : null;
      return (0, JF.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, JF.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: pF("achievements:tab")
        }), "loading" === yF.status && (0, JF.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === yF.status && (0, JF.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: pF("achievements:loadFailed")
        }), HF && ((null !== (LF = HF.achXp) && void 0 !== LF ? LF : 0) > 0 || (0, wF.l)(HF) ? (0, JF.jsx)(tF, {
          view: HF,
          isOwnProfile: EF,
          claim: NF && (0, wF.e)(NF, uF),
          onClaim: VF,
          onSeeAll: ZF
        }) : (0, JF.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: pF("achievements:noRecordYet")
        }))]
      })
    }

    function tF(FF) {
      var LF;
      let {
        view: yF,
        isOwnProfile: pF,
        claim: uF,
        onClaim: HF,
        onSeeAll: NF
      } = FF;
      const {
        t: rF,
        selectedLanguage: AF
      } = (0, UF.H)(), [CF, GF] = (0, EF.useState)(!1), eF = (0, vF.j)(yF.achShowcase), MF = (0, wF.i)(yF), aF = (0, wF.g)(MF.length), RF = (0, wF.b)(yF);
      return (0, JF.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [VF.c && (0, JF.jsx)(ZF.d, {
          level: (0, VF.j)(null !== (LF = yF.achXp) && void 0 !== LF ? LF : 0),
          totalXp: pF ? yF.achXp : void 0
        }), uF && (0, JF.jsx)(qF, {
          claim: uF,
          onClaim: HF
        }), (eF.length > 0 || pF) && (0, JF.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, JF.jsx)(vF.e, {
            showcase: eF,
            showsEmptySlots: pF,
            onPick: NF
          }), pF && 0 === eF.length && (0, JF.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: rF("achievements:showcaseHint")
          })]
        }), MF.length > 0 && (0, JF.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (CF ? MF : MF.slice(0, aF)).map((FF => (0, JF.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, JF.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, QF.B)(rF, FF.achScope)
            }), (0, JF.jsx)(bF.b, {
              value: FF.achUnlocked,
              target: FF.achTotal,
              compact: !0
            })]
          }, FF.achScope)))
        }), aF < MF.length && (0, JF.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": CF,
          onClick: () => {
            GF(!CF)
          },
          children: CF ? rF("achievements:showLess") : rF("achievements:moreGames", {
            count: (MF.length - aF).toLocaleString(AF.code)
          })
        }), RF.length > 0 && (0, JF.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, JF.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: rF("achievements:latest")
          }), RF.map(((FF, LF) => {
            var yF;
            return (0, JF.jsx)(vF.f, {
              unlock: FF,
              onPick: () => {
                NF(FF.achKey)
              }
            }, null !== (yF = FF.achKey) && void 0 !== yF ? yF : `secret${LF}`)
          }))]
        }), (0, JF.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            NF(null)
          },
          children: rF("achievements:seeAll")
        })]
      })
    }
  },
  42089: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF,
      e: () => uF,
      g: () => rF,
      i: () => HF,
      l: () => ZF,
      n: () => pF
    });
    var EF = yF(42056),
      VF = yF(4427),
      UF = yF(4422);

    function ZF(FF) {
      return FF.achRecent.length > 0 || FF.achSets.some((FF => FF.achUnlocked > 0))
    }

    function pF(FF, LF) {
      var yF;
      return LF || (null !== (yF = FF.achXp) && void 0 !== yF ? yF : 0) > 0 || ZF(FF)
    }

    function uF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EF.d;
      const ZF = [],
        pF = [];
      let uF = 0;
      for (const EF of FF) {
        const FF = yF.getDefinition(EF);
        FF && yF.givesClaimAt(EF, LF) && (yF.isClaimableIn(EF, []) ? (ZF.push(EF), uF += (0, VF.nb)(FF)) : pF.push((0, UF.h)(EF).scope))
      }
      if (0 === ZF.length && 0 === pF.length) return null;
      const HF = new Set(pF);
      return {
        keys: ZF,
        xp: uF,
        inGames: pF.length,
        inGameScope: 1 === HF.size ? [...HF][0] : null
      }
    }

    function HF(FF) {
      return FF.achSets.filter((FF => FF.achScope !== VF.pb && FF.achUnlocked > 0)).sort(((FF, LF) => LF.achUnlocked - FF.achUnlocked || LF.achUnlocked / LF.achTotal - FF.achUnlocked / FF.achTotal))
    }
    const NF = 4;

    function rF(FF) {
      return FF > NF + 1 ? NF : FF
    }

    function AF(FF) {
      return FF.achRecent.filter((LF => null === LF.achKey || !FF.achShowcase.includes(LF.achKey)))
    }
  },
  39078: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(87),
      pF = yF(39083),
      uF = yF(39066),
      HF = yF(10395),
      NF = yF(5245),
      rF = yF(5022),
      AF = yF(1368),
      CF = yF(39091),
      JF = yF(1078),
      GF = yF(5255),
      eF = yF(1343);

    function bF(FF) {
      let {
        tabs: LF,
        value: yF,
        onChange: EF,
        ariaLabel: bF,
        reselectable: vF,
        rowRef: QF,
        swipeable: MF = !1,
        dropdown: wF = !1
      } = FF;
      const aF = (0, UF.useRef)(null),
        RF = null !== QF && void 0 !== QF ? QF : aF,
        {
          tabs: qF,
          body: gF,
          pageTabs: fF
        } = (0, UF.useContext)(uF.g);
      (0, HF.f)(gF, MF && null !== qF, (FF => {
        const VF = LF.findIndex((FF => FF.value === yF)),
          UF = LF[VF + FF];
        void 0 !== UF && EF(UF.value)
      }));
      const tF = (0, JF.l)(AF.u),
        XF = LF.length > 1 && (tF || wF || fF),
        kF = fF && LF.length < 2;
      if ((0, CF.d)(RF, {
          attached: null !== qF && !kF
        }), (0, UF.useLayoutEffect)((() => {
          const FF = RF.current,
            LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".SegmentedToggleOptionSelected");
          FF && LF && (0, GF.d)(FF, LF, "x")
        }), [yF, qF, RF, XF]), null === qF || kF) return null;
      const PF = LF.map((FF => ({
        value: FF.value,
        label: (0, eF.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": FF.value,
          children: [(0, eF.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, eF.jsx)(pF.c, {
              icon: FF.icon
            })
          }), (0, eF.jsx)("span", {
            className: "MenuBarTabLabel",
            children: FF.label
          })]
        }),
        ariaLabel: FF.label
      })));
      return (0, ZF.createPortal)((0, eF.jsxs)("div", {
        ref: RF,
        className: VF()({
          MenuBarTabsDropdown: XF,
          MenuBarTabs: !XF
        }),
        children: [XF && (0, eF.jsx)(NF.b, {
          options: PF,
          value: yF,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: FF => {
            EF(FF.value)
          }
        }), !XF && (0, eF.jsx)(rF.b, {
          options: PF,
          value: yF,
          padTabs: "2",
          ariaLabel: bF,
          reselectable: vF,
          onChange: EF
        })]
      }), qF)
    }
  },
  39091: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(70);

    function VF(FF) {
      let {
        attached: LF = !0,
        onWheel: yF
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const VF = (0, EF.useRef)(yF);
      VF.current = yF, (0, EF.useEffect)((() => {
        if (!LF) return;
        const yF = FF.current;

        function EF(FF) {
          var LF;
          null === (LF = VF.current) || void 0 === LF || LF.call(VF), Math.abs(FF.deltaY) <= Math.abs(FF.deltaX) || yF.scrollWidth <= yF.clientWidth || (FF.preventDefault(), yF.scrollLeft += FF.deltaY)
        }
        return yF.addEventListener("wheel", EF, {
          passive: !1
        }), () => {
          yF.removeEventListener("wheel", EF)
        }
      }), [FF, LF])
    }
  },
  39066: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      e: () => pF,
      g: () => UF,
      i: () => uF
    });
    var EF = yF(70),
      VF = yF(87);
    const UF = (0, EF.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      ZF = (0, EF.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function pF(FF) {
      let {
        children: LF
      } = FF;
      const yF = (0, EF.useContext)(UF).page;
      return null === yF ? null : (0, VF.createPortal)(LF, yF)
    }

    function uF(FF) {
      const LF = (0, EF.useContext)(ZF);
      (0, EF.useLayoutEffect)((() => {
        if (FF) return LF((FF => FF + 1)), () => {
          LF((FF => FF - 1))
        }
      }), [FF, LF])
    }
  },
  39083: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF
    });
    var EF = yF(1824),
      VF = yF(1343);

    function UF(FF) {
      let {
        icon: LF
      } = FF;
      return "string" === typeof LF ? (0, VF.jsx)(EF.b, {
        name: LF
      }) : (0, VF.jsx)(LF, {})
    }
  },
  10395: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      f: () => rF
    });
    var EF = yF(70);
    const VF = "data-tab-swipe-ignore",
      UF = {
        [VF]: ""
      },
      ZF = 60,
      pF = 2.5,
      uF = 700,
      HF = 24,
      NF = `input, textarea, select, [contenteditable], [${VF}]`;

    function rF(FF, LF, yF) {
      const VF = (0, EF.useRef)(yF);
      VF.current = yF, (0, EF.useEffect)((() => {
        const yF = FF.current;
        if (!LF || null === yF) return;
        let EF = null;
        const UF = FF => {
            EF = null;
            const LF = FF.touches[0];
            1 !== FF.touches.length || !(FF.target instanceof Element) || LF.clientX < HF || LF.clientX > window.innerWidth - HF || null !== FF.target.closest(NF) || (EF = {
              x: LF.clientX,
              y: LF.clientY,
              time: FF.timeStamp,
              target: FF.target
            })
          },
          rF = FF => {
            const LF = EF;
            if (EF = null, null === LF || FF.touches.length > 0 || FF.timeStamp - LF.time > uF) return;
            const UF = FF.changedTouches[0],
              HF = UF.clientX - LF.x,
              NF = UF.clientY - LF.y;
            Math.abs(HF) >= ZF && Math.abs(HF) >= pF * Math.abs(NF) && ! function(FF, LF) {
              for (let yF = FF; null !== yF && yF !== LF; yF = yF.parentElement)
                if (yF.scrollWidth > yF.clientWidth + 1) {
                  const FF = getComputedStyle(yF).overflowX;
                  if ("auto" === FF || "scroll" === FF) return !0
                } return !1
            }(LF.target, yF) && VF.current(HF < 0 ? 1 : -1)
          },
          AF = () => {
            EF = null
          };
        return yF.addEventListener("touchstart", UF, {
          passive: !0
        }), yF.addEventListener("touchend", rF, {
          passive: !0
        }), yF.addEventListener("touchcancel", AF, {
          passive: !0
        }), () => {
          yF.removeEventListener("touchstart", UF), yF.removeEventListener("touchend", rF), yF.removeEventListener("touchcancel", AF)
        }
      }), [FF, LF])
    }
  },
  12980: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => uF
    });
    var EF = yF(15),
      VF = yF(1765),
      UF = yF(104);
    const ZF = {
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

    function pF() {
      return (0, UF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const uF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, LF) {
        var yF;
        if (!this.deps.enabled()) return;
        const EF = ZF[FF],
          VF = null !== LF && void 0 !== LF ? LF : EF.pattern;
        if (null === VF) return void console.warn("No vibration pattern for", FF);
        const UF = this.deps.now();
        UF - this.lastAnyAt < 40 && EF.priority < this.playingPriority || UF - (null !== (yF = this.lastAt.get(FF)) && void 0 !== yF ? yF : -1 / 0) < EF.minGapMs || UF < this.playingUntil && EF.priority < this.playingPriority || (this.lastAt.set(FF, UF), this.lastAnyAt = UF, this.playingUntil = UF + VF.reduce(((FF, LF) => FF + LF), 0), this.playingPriority = EF.priority, this.deps.vibrate(VF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => pF() && EF.b.get("isTouchScreen") && EF.b.get("clientEscMenuOptions").vibration && !(0, VF.f)()
    })
  },
  39442: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = 10
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);