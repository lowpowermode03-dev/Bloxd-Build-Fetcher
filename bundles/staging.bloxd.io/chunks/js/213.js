export const id = 213;
export const ids = [213, 296];
export const modules = {
  42504: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => RK,
      d: () => sK,
      g: () => tK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(5207),
      XK = iK(42516),
      VK = iK(42543),
      rK = iK(1496),
      QK = iK(42506),
      WK = iK(42540),
      UK = iK(1368);

    function vK(KK) {
      let {
        achievementKey: wK,
        unlockedAt: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, rK.C)(), VK = (0, AK.j)(wK), vK = XK.e.getDefinition(wK);
      if (!VK || !vK) return null;
      const sK = null === iK ? vK.title : `${vK.title}\n${pK("achievements:unlockedOn",{date:(0,WK.c)(aK.code,iK)})}`;
      return (0, UK.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sK,
        children: (0, UK.jsx)(QK.d, {
          scope: VK.scope,
          id: VK.name,
          locked: !1
        })
      })
    }

    function sK(KK) {
      var wK;
      let {
        unlock: iK,
        onPick: pK
      } = KK;
      const {
        t: aK
      } = (0, rK.C)(), AK = null === iK.achKey ? null : XK.e.getDefinition(iK.achKey);
      if (null !== iK.achKey && !AK) return null;
      const VK = null !== iK.achKey ? (0, UK.jsx)(vK, {
        achievementKey: iK.achKey,
        unlockedAt: iK.achUnlockedAt
      }) : (0, UK.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: aK("achievements:secretTitle"),
        children: (0, UK.jsx)(jK, {
          scope: iK.achScope
        })
      });
      return pK ? (0, UK.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (wK = null === AK || void 0 === AK ? void 0 : AK.title) && void 0 !== wK ? wK : aK("achievements:secretTitle"),
        onClick: pK,
        children: VK
      }) : VK
    }

    function jK(KK) {
      let {
        scope: wK
      } = KK;
      return (0, UK.jsx)(QK.d, {
        scope: wK,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function tK(KK) {
      return XK.e.getKnownKeys(KK)
    }

    function RK(KK) {
      let {
        showcase: wK,
        compact: iK = !1,
        showsEmptySlots: pK = !1,
        onPick: AK
      } = KK;
      const rK = tK(wK);
      return (0, UK.jsx)("div", {
        className: aK()("AchievementShowcaseBanner", {
          Compact: iK
        }),
        children: Array.from({
          length: pK ? VK.f : rK.length
        }, ((KK, wK) => {
          const pK = wK < rK.length ? rK[wK] : null,
            VK = null === pK ? null : XK.e.getDefinition(pK),
            QK = (0, UK.jsxs)(UK.Fragment, {
              children: [null !== pK && (0, UK.jsx)(vK, {
                achievementKey: pK,
                unlockedAt: null
              }), !iK && VK && (0, UK.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: VK.title
              })]
            });
          return AK && null !== pK && VK ? (0, UK.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": VK.title,
            onClick: () => {
              AK(pK)
            },
            children: QK
          }, pK) : (0, UK.jsx)("div", {
            className: aK()("AchievementShowcaseSlot", {
              Empty: null === VK
            }),
            children: QK
          }, null !== pK && void 0 !== pK ? pK : `empty${wK}`)
        }))
      })
    }
  },
  44979: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      PlayerProfileAchievements: () => hK,
      default: () => HK
    });
    iK(42496);
    var pK = iK(59),
      aK = iK(42099),
      AK = iK(1496),
      XK = iK(44983),
      VK = iK(44985),
      rK = iK(44990),
      QK = iK(1854),
      WK = iK(44911),
      UK = iK(45008),
      vK = iK(1606),
      sK = iK(42552),
      jK = iK(1368);

    function tK(KK) {
      let {
        player: wK,
        own: iK,
        openOnKey: pK
      } = KK;
      const aK = (0, sK.usePlayerAchievements)({
        ...(0, sK.getPlayerAchievementsRequest)(wK),
        achAll: !0
      });
      return (0, jK.jsx)(RK, {
        name: wK.name,
        state: aK,
        own: iK,
        openOnKey: pK
      })
    }

    function RK(KK) {
      let {
        name: wK,
        state: iK,
        own: pK = null,
        openOnKey: aK = null
      } = KK;
      const {
        t: VK
      } = (0, AK.C)(), QK = (0, WK.b)(), sK = "loaded" === iK.status ? iK.response : null, tK = (0, rK.j)(sK, pK), {
        snapshot: RK
      } = tK, cK = {
        claims: tK.claims,
        saveShowcase: tK.saveShowcase,
        rarities: QK,
        friends: null
      };
      return (0, jK.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, jK.jsx)(vK.d, {
          children: VK("achievements:playerAchievements", {
            name: wK
          })
        }), RK && (0, jK.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, jK.jsx)(XK.c, {
            level: RK.level
          })
        }), "loading" === iK.status && (0, jK.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === iK.status || sK && !RK) && (0, jK.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: VK("achievements:loadFailed")
        }), RK && (0, jK.jsx)(UK.b, {
          snapshot: RK,
          context: cK,
          openOnKey: aK,
          tabsInMenuBar: !1
        })]
      })
    }
    var cK = iK(44932),
      PK = iK(42504),
      uK = iK(42540),
      YK = iK(45001),
      qK = iK(42556),
      gK = iK(1974),
      IK = iK(45020);

    function LK(KK) {
      let {
        claim: wK,
        onClaim: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, AK.C)(), XK = aK.code, VK = (0, IK.i)(wK.keys.join()), rK = wK.keys.length, QK = rK > 0, WK = (0, uK.P)(pK, XK, wK.xp);
      let UK = null;
      if (wK.inGames > 0) {
        const KK = {
          count: wK.inGames.toLocaleString(XK)
        };
        UK = null === wK.inGameScope ? pK(QK ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", KK) : pK(QK ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...KK,
          game: (0, uK.w)(pK, wK.inGameScope)
        })
      }
      return (0, jK.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [rK > 0 && (0, jK.jsx)(gK.k, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: VK.claiming,
          onClick: () => {
            VK.send((() => iK(wK.keys)))
          },
          children: [1 === rK ? pK("achievements:profileClaimOne") : pK("achievements:profileClaimMany", {
            count: rK.toLocaleString(XK)
          }), ...null === WK ? [] : [WK]].join(" \xb7 ")
        }), VK.failed && (0, jK.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: pK("achievements:claimFailed")
        }), null !== UK && (0, jK.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: UK
        })]
      })
    }

    function HK(KK) {
      let {
        player: wK,
        isOwnProfile: iK,
        onSettled: aK
      } = KK;
      const AK = (0, sK.usePlayerAchievements)((0, sK.getPlayerAchievementsRequest)(wK)),
        XK = (0, pK.useRef)({
          name: wK.name,
          state: AK
        }),
        WK = XK.current,
        UK = "loaded" === WK.state.status && WK.name !== wK.name;
      ("loaded" === AK.status || "failed" === AK.status && !UK) && (XK.current = {
        name: wK.name,
        state: AK
      });
      const vK = XK.current.state,
        RK = "loading" !== vK.status;
      return (0, pK.useEffect)((() => {
        RK && aK()
      }), [RK, aK]), (0, jK.jsx)(hK, {
        state: vK,
        isOwnProfile: iK,
        onClaim: VK.d,
        onSeeAll: KK => {
          ! function(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            QK.NotificationProvider.showCustomPopup({
              body: (0, jK.jsx)(tK, {
                player: KK,
                own: wK,
                openOnKey: iK
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(wK, iK ? rK.d : null, KK)
        }
      })
    }

    function hK(KK) {
      var wK;
      let {
        state: iK,
        isOwnProfile: pK,
        onClaim: aK,
        onSeeAll: XK
      } = KK;
      const {
        t: VK
      } = (0, AK.C)(), rK = (0, YK.b)(), QK = "loaded" === iK.status ? iK.response.achView : void 0;
      if (null === QK || QK && !(0, qK.t)(QK, pK)) return null;
      const WK = "loaded" === iK.status && pK ? iK.response.achOwnClaimable : null;
      return (0, jK.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, jK.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: VK("achievementsTab:name")
        }), "loading" === iK.status && (0, jK.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === iK.status && (0, jK.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: VK("achievements:loadFailed")
        }), QK && ((null !== (wK = QK.achXp) && void 0 !== wK ? wK : 0) > 0 || (0, qK.p)(QK) ? (0, jK.jsx)(NK, {
          view: QK,
          isOwnProfile: pK,
          claim: WK && (0, qK.f)(WK, rK),
          onClaim: aK,
          onSeeAll: XK
        }) : (0, jK.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: VK("achievements:noRecordYet")
        }))]
      })
    }

    function NK(KK) {
      var wK;
      let {
        view: iK,
        isOwnProfile: VK,
        claim: rK,
        onClaim: QK,
        onSeeAll: WK
      } = KK;
      const {
        t: UK,
        selectedLanguage: vK
      } = (0, AK.C)(), [sK, tK] = (0, pK.useState)(!1), RK = (0, PK.g)(iK.achShowcase), YK = (0, qK.n)(iK), gK = (0, qK.j)(YK.length), IK = (0, qK.e)(iK);
      return (0, jK.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [aK.c && (0, jK.jsx)(XK.c, {
          level: (0, aK.f)(null !== (wK = iK.achXp) && void 0 !== wK ? wK : 0),
          totalXp: VK ? iK.achXp : void 0
        }), rK && (0, jK.jsx)(LK, {
          claim: rK,
          onClaim: QK
        }), (RK.length > 0 || VK) && (0, jK.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, jK.jsx)(PK.b, {
            showcase: RK,
            showsEmptySlots: VK,
            onPick: WK
          }), VK && 0 === RK.length && (0, jK.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: UK("achievements:showcaseHint")
          })]
        }), YK.length > 0 && (0, jK.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (sK ? YK : YK.slice(0, gK)).map((KK => (0, jK.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, jK.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, uK.w)(UK, KK.achScope)
            }), (0, jK.jsx)(cK.b, {
              value: KK.achUnlocked,
              target: KK.achTotal,
              compact: !0
            })]
          }, KK.achScope)))
        }), gK < YK.length && (0, jK.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": sK,
          onClick: () => {
            tK(!sK)
          },
          children: sK ? UK("achievements:showLess") : UK("achievements:moreGames", {
            count: (YK.length - gK).toLocaleString(vK.code)
          })
        }), IK.length > 0 && (0, jK.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, jK.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: UK("achievements:latest")
          }), IK.map(((KK, wK) => {
            var iK;
            return (0, jK.jsx)(PK.d, {
              unlock: KK,
              onPick: () => {
                WK(KK.achKey)
              }
            }, null !== (iK = KK.achKey) && void 0 !== iK ? iK : `secret${wK}`)
          }))]
        }), (0, jK.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            WK(null)
          },
          children: UK("achievements:seeAll")
        })]
      })
    }
  },
  42556: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      f: () => rK,
      j: () => UK,
      n: () => QK,
      p: () => XK,
      t: () => VK
    });
    var pK = iK(42516),
      aK = iK(5213),
      AK = iK(5207);

    function XK(KK) {
      return KK.achRecent.length > 0 || KK.achSets.some((KK => KK.achUnlocked > 0))
    }

    function VK(KK, wK) {
      var iK;
      return wK || (null !== (iK = KK.achXp) && void 0 !== iK ? iK : 0) > 0 || XK(KK)
    }

    function rK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pK.e;
      const XK = [],
        VK = [];
      let rK = 0;
      for (const pK of KK) {
        const KK = iK.getDefinition(pK);
        KK && iK.givesClaimAt(pK, wK) && (iK.isClaimableIn(pK, []) ? (XK.push(pK), rK += (0, aK.Q)(KK)) : VK.push((0, AK.j)(pK).scope))
      }
      if (0 === XK.length && 0 === VK.length) return null;
      const QK = new Set(VK);
      return {
        keys: XK,
        xp: rK,
        inGames: VK.length,
        inGameScope: 1 === QK.size ? [...QK][0] : null
      }
    }

    function QK(KK) {
      return KK.achSets.filter((KK => KK.achScope !== aK.V && KK.achUnlocked > 0)).sort(((KK, wK) => wK.achUnlocked - KK.achUnlocked || wK.achUnlocked / wK.achTotal - KK.achUnlocked / KK.achTotal))
    }
    const WK = 4;

    function UK(KK) {
      return KK > WK + 1 ? WK : KK
    }

    function vK(KK) {
      return KK.achRecent.filter((wK => null === wK.achKey || !KK.achShowcase.includes(wK.achKey)))
    }
  },
  39597: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(78),
      VK = iK(39602),
      rK = iK(39588),
      QK = iK(11284),
      WK = iK(6021),
      UK = iK(5819),
      vK = iK(1388),
      sK = iK(39604),
      jK = iK(1135),
      tK = iK(6033),
      RK = iK(1368);

    function cK(KK) {
      let {
        tabs: wK,
        value: iK,
        onChange: pK,
        ariaLabel: cK,
        reselectable: PK,
        rowRef: uK,
        swipeable: YK = !1,
        dropdown: qK = !1
      } = KK;
      const gK = (0, AK.useRef)(null),
        IK = null !== uK && void 0 !== uK ? uK : gK,
        {
          tabs: LK,
          body: HK,
          pageTabs: hK
        } = (0, AK.useContext)(rK.j);
      (0, QK.e)(HK, YK && null !== LK, (KK => {
        const aK = wK.findIndex((KK => KK.value === iK)),
          AK = wK[aK + KK];
        void 0 !== AK && pK(AK.value)
      }));
      const NK = (0, jK.l)(vK.s),
        bK = wK.length > 1 && (NK || qK || hK),
        CK = hK && wK.length < 2;
      if ((0, sK.b)(IK, {
          attached: null !== LK && !CK
        }), (0, AK.useLayoutEffect)((() => {
          const KK = IK.current,
            wK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".SegmentedToggleOptionSelected");
          KK && wK && (0, tK.c)(KK, wK, "x")
        }), [iK, LK, IK, bK]), null === LK || CK) return null;
      const DK = wK.map((KK => ({
        value: KK.value,
        label: (0, RK.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": KK.value,
          children: [(0, RK.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, RK.jsx)(VK.b, {
              icon: KK.icon
            })
          }), (0, RK.jsx)("span", {
            className: "MenuBarTabLabel",
            children: KK.label
          })]
        }),
        ariaLabel: KK.label
      })));
      return (0, XK.createPortal)((0, RK.jsxs)("div", {
        ref: IK,
        className: aK()({
          MenuBarTabsDropdown: bK,
          MenuBarTabs: !bK
        }),
        children: [bK && (0, RK.jsx)(WK.d, {
          options: DK,
          value: iK,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: KK => {
            pK(KK.value)
          }
        }), !bK && (0, RK.jsx)(UK.e, {
          options: DK,
          value: iK,
          padTabs: "2",
          ariaLabel: cK,
          reselectable: PK,
          onChange: pK
        })]
      }), LK)
    }
  },
  39604: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(59);

    function aK(KK) {
      let {
        attached: wK = !0,
        onWheel: iK
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aK = (0, pK.useRef)(iK);
      aK.current = iK, (0, pK.useEffect)((() => {
        if (!wK) return;
        const iK = KK.current;

        function pK(KK) {
          var wK;
          null === (wK = aK.current) || void 0 === wK || wK.call(aK), Math.abs(KK.deltaY) <= Math.abs(KK.deltaX) || iK.scrollWidth <= iK.clientWidth || (KK.preventDefault(), iK.scrollLeft += KK.deltaY)
        }
        return iK.addEventListener("wheel", pK, {
          passive: !1
        }), () => {
          iK.removeEventListener("wheel", pK)
        }
      }), [KK, wK])
    }
  },
  39588: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => VK,
      j: () => AK,
      n: () => rK
    });
    var pK = iK(59),
      aK = iK(78);
    const AK = (0, pK.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      XK = (0, pK.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function VK(KK) {
      let {
        children: wK
      } = KK;
      const iK = (0, pK.useContext)(AK).page;
      return null === iK ? null : (0, aK.createPortal)(wK, iK)
    }

    function rK(KK) {
      const wK = (0, pK.useContext)(XK);
      (0, pK.useLayoutEffect)((() => {
        if (KK) return wK((KK => KK + 1)), () => {
          wK((KK => KK - 1))
        }
      }), [KK, wK])
    }
  },
  39602: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK
    });
    var pK = iK(1884),
      aK = iK(1368);

    function AK(KK) {
      let {
        icon: wK
      } = KK;
      return "string" === typeof wK ? (0, aK.jsx)(pK.b, {
        name: wK
      }) : (0, aK.jsx)(wK, {})
    }
  },
  11284: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => UK
    });
    var pK = iK(59);
    const aK = "data-tab-swipe-ignore",
      AK = {
        [aK]: ""
      },
      XK = 60,
      VK = 2.5,
      rK = 700,
      QK = 24,
      WK = `input, textarea, select, [contenteditable], [${aK}]`;

    function UK(KK, wK, iK) {
      const aK = (0, pK.useRef)(iK);
      aK.current = iK, (0, pK.useEffect)((() => {
        const iK = KK.current;
        if (!wK || null === iK) return;
        let pK = null;
        const AK = KK => {
            pK = null;
            const wK = KK.touches[0];
            1 !== KK.touches.length || !(KK.target instanceof Element) || wK.clientX < QK || wK.clientX > window.innerWidth - QK || null !== KK.target.closest(WK) || (pK = {
              x: wK.clientX,
              y: wK.clientY,
              time: KK.timeStamp,
              target: KK.target
            })
          },
          UK = KK => {
            const wK = pK;
            if (pK = null, null === wK || KK.touches.length > 0 || KK.timeStamp - wK.time > rK) return;
            const AK = KK.changedTouches[0],
              QK = AK.clientX - wK.x,
              WK = AK.clientY - wK.y;
            Math.abs(QK) >= XK && Math.abs(QK) >= VK * Math.abs(WK) && ! function(KK, wK) {
              for (let iK = KK; null !== iK && iK !== wK; iK = iK.parentElement)
                if (iK.scrollWidth > iK.clientWidth + 1) {
                  const KK = getComputedStyle(iK).overflowX;
                  if ("auto" === KK || "scroll" === KK) return !0
                } return !1
            }(wK.target, iK) && aK.current(QK < 0 ? 1 : -1)
          },
          vK = () => {
            pK = null
          };
        return iK.addEventListener("touchstart", AK, {
          passive: !0
        }), iK.addEventListener("touchend", UK, {
          passive: !0
        }), iK.addEventListener("touchcancel", vK, {
          passive: !0
        }), () => {
          iK.removeEventListener("touchstart", AK), iK.removeEventListener("touchend", UK), iK.removeEventListener("touchcancel", vK)
        }
      }), [KK, wK])
    }
  },
  13919: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      i: () => rK
    });
    var pK = iK(26),
      aK = iK(1787),
      AK = iK(96);
    const XK = {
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

    function VK() {
      return (0, AK.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rK = new class {
      constructor(KK) {
        this.deps = KK, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(KK, wK) {
        var iK;
        if (!this.deps.enabled()) return;
        const pK = XK[KK],
          aK = null !== wK && void 0 !== wK ? wK : pK.pattern;
        if (null === aK) return void console.warn("No vibration pattern for", KK);
        const AK = this.deps.now();
        AK - this.lastAnyAt < 40 && pK.priority < this.playingPriority || AK - (null !== (iK = this.lastAt.get(KK)) && void 0 !== iK ? iK : -1 / 0) < pK.minGapMs || AK < this.playingUntil && pK.priority < this.playingPriority || (this.lastAt.set(KK, AK), this.lastAnyAt = AK, this.playingUntil = AK + aK.reduce(((KK, wK) => KK + wK), 0), this.playingPriority = pK.priority, this.deps.vibrate(aK))
      }
    }({
      vibrate: KK => {
        navigator.vibrate([...KK])
      },
      now: () => performance.now(),
      enabled: () => VK() && pK.e.get("isTouchScreen") && pK.e.get("clientEscMenuOptions").vibration && !(0, aK.f)()
    })
  },
  39971: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = 10
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);