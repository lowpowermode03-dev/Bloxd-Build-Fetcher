export const id = 195;
export const ids = [195, 287];
export const modules = {
  41531: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => AE,
      f: () => LE,
      i: () => eE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(4435),
      lE = XE(41542),
      UE = XE(41570),
      DE = XE(1530),
      qE = XE(41536),
      CE = XE(41565),
      IE = XE(1412);

    function cE(EE) {
      let {
        achievementKey: mE,
        unlockedAt: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: OE
      } = (0, DE.F)(), UE = (0, pE.f)(mE), cE = lE.h.getDefinition(mE);
      if (!UE || !cE) return null;
      const LE = null === XE ? cE.title : `${cE.title}\n${uE("achievements:unlockedOn",{date:(0,CE.c)(OE.code,XE)})}`;
      return (0, IE.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LE,
        children: (0, IE.jsx)(qE.d, {
          scope: UE.scope,
          id: UE.name,
          locked: !1
        })
      })
    }

    function LE(EE) {
      var mE;
      let {
        unlock: XE,
        onPick: uE
      } = EE;
      const {
        t: OE
      } = (0, DE.F)(), pE = null === XE.achKey ? null : lE.h.getDefinition(XE.achKey);
      if (null !== XE.achKey && !pE) return null;
      const UE = null !== XE.achKey ? (0, IE.jsx)(cE, {
        achievementKey: XE.achKey,
        unlockedAt: XE.achUnlockedAt
      }) : (0, IE.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: OE("achievements:secretTitle"),
        children: (0, IE.jsx)(ME, {
          scope: XE.achScope
        })
      });
      return uE ? (0, IE.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (mE = null === pE || void 0 === pE ? void 0 : pE.title) && void 0 !== mE ? mE : OE("achievements:secretTitle"),
        onClick: uE,
        children: UE
      }) : UE
    }

    function ME(EE) {
      let {
        scope: mE
      } = EE;
      return (0, IE.jsx)(qE.d, {
        scope: mE,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function eE(EE) {
      return lE.h.getKnownKeys(EE)
    }

    function AE(EE) {
      let {
        showcase: mE,
        compact: XE = !1,
        showsEmptySlots: uE = !1,
        onPick: pE
      } = EE;
      const DE = eE(mE);
      return (0, IE.jsx)("div", {
        className: OE()("AchievementShowcaseBanner", {
          Compact: XE
        }),
        children: Array.from({
          length: uE ? UE.c : DE.length
        }, ((EE, mE) => {
          const uE = mE < DE.length ? DE[mE] : null,
            UE = null === uE ? null : lE.h.getDefinition(uE),
            qE = (0, IE.jsxs)(IE.Fragment, {
              children: [null !== uE && (0, IE.jsx)(cE, {
                achievementKey: uE,
                unlockedAt: null
              }), !XE && UE && (0, IE.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: UE.title
              })]
            });
          return pE && null !== uE && UE ? (0, IE.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": UE.title,
            onClick: () => {
              pE(uE)
            },
            children: qE
          }, uE) : (0, IE.jsx)("div", {
            className: OE()("AchievementShowcaseSlot", {
              Empty: null === UE
            }),
            children: qE
          }, null !== uE && void 0 !== uE ? uE : `empty${mE}`)
        }))
      })
    }
  },
  44036: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      PlayerProfileAchievements: () => zE,
      default: () => jE
    });
    XE(41524);
    var uE = XE(86),
      OE = XE(41164),
      pE = XE(1530),
      lE = XE(44045),
      UE = XE(44047),
      DE = XE(44052),
      qE = XE(1850),
      CE = XE(43976),
      IE = XE(44070),
      cE = XE(1640),
      LE = XE(41578),
      ME = XE(1412);

    function eE(EE) {
      let {
        player: mE,
        own: XE,
        openOnKey: uE
      } = EE;
      const OE = (0, LE.usePlayerAchievements)({
        ...(0, LE.getPlayerAchievementsRequest)(mE),
        achAll: !0
      });
      return (0, ME.jsx)(AE, {
        name: mE.name,
        state: OE,
        own: XE,
        openOnKey: uE
      })
    }

    function AE(EE) {
      let {
        name: mE,
        state: XE,
        own: uE = null,
        openOnKey: OE = null
      } = EE;
      const {
        t: UE
      } = (0, pE.F)(), qE = (0, CE.d)(), LE = "loaded" === XE.status ? XE.response : null, eE = (0, DE.g)(LE, uE), {
        snapshot: AE
      } = eE, PE = {
        claims: eE.claims,
        saveShowcase: eE.saveShowcase,
        rarities: qE,
        friends: null
      };
      return (0, ME.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, ME.jsx)(cE.b, {
          children: UE("achievements:playerAchievements", {
            name: mE
          })
        }), AE && (0, ME.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, ME.jsx)(lE.b, {
            level: AE.level
          })
        }), "loading" === XE.status && (0, ME.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === XE.status || LE && !AE) && (0, ME.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: UE("achievements:loadFailed")
        }), AE && (0, ME.jsx)(IE.b, {
          snapshot: AE,
          context: PE,
          openOnKey: OE,
          tabsInMenuBar: !1
        })]
      })
    }
    var PE = XE(44002),
      oE = XE(41531),
      JE = XE(41565),
      TE = XE(44062),
      yE = XE(41582),
      bE = XE(1991),
      HE = XE(44075);

    function hE(EE) {
      let {
        claim: mE,
        onClaim: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: OE
      } = (0, pE.F)(), lE = OE.code, UE = (0, HE.g)(mE.keys.join()), DE = mE.keys.length, qE = DE > 0, CE = (0, JE.S)(uE, lE, mE.xp);
      let IE = null;
      if (mE.inGames > 0) {
        const EE = {
          count: mE.inGames.toLocaleString(lE)
        };
        IE = null === mE.inGameScope ? uE(qE ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", EE) : uE(qE ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...EE,
          game: (0, JE.w)(uE, mE.inGameScope)
        })
      }
      return (0, ME.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [DE > 0 && (0, ME.jsx)(bE.o, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: UE.claiming,
          onClick: () => {
            UE.send((() => XE(mE.keys)))
          },
          children: [1 === DE ? uE("achievements:profileClaimOne") : uE("achievements:profileClaimMany", {
            count: DE.toLocaleString(lE)
          }), ...null === CE ? [] : [CE]].join(" \xb7 ")
        }), UE.failed && (0, ME.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: uE("achievements:claimFailed")
        }), null !== IE && (0, ME.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: IE
        })]
      })
    }

    function jE(EE) {
      let {
        player: mE,
        isOwnProfile: XE
      } = EE;
      const uE = (0, LE.usePlayerAchievements)((0, LE.getPlayerAchievementsRequest)(mE));
      return (0, ME.jsx)(zE, {
        state: uE,
        isOwnProfile: XE,
        onClaim: UE.b,
        onSeeAll: EE => {
          ! function(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            qE.NotificationProvider.showCustomPopup({
              body: (0, ME.jsx)(eE, {
                player: EE,
                own: mE,
                openOnKey: XE
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(mE, XE ? DE.c : null, EE)
        }
      })
    }

    function zE(EE) {
      var mE;
      let {
        state: XE,
        isOwnProfile: uE,
        onClaim: OE,
        onSeeAll: lE
      } = EE;
      const {
        t: UE
      } = (0, pE.F)(), DE = (0, TE.c)(), qE = "loaded" === XE.status ? XE.response.achView : void 0;
      if (null === qE || qE && !(0, yE.r)(qE, uE)) return null;
      const CE = "loaded" === XE.status && uE ? XE.response.achOwnClaimable : null;
      return (0, ME.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, ME.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: UE("achievements:tab")
        }), "loading" === XE.status && (0, ME.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === XE.status && (0, ME.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: UE("achievements:loadFailed")
        }), qE && ((null !== (mE = qE.achXp) && void 0 !== mE ? mE : 0) > 0 || (0, yE.n)(qE) ? (0, ME.jsx)(QE, {
          view: qE,
          isOwnProfile: uE,
          claim: CE && (0, yE.h)(CE, DE),
          onClaim: OE,
          onSeeAll: lE
        }) : (0, ME.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: UE("achievements:noRecordYet")
        }))]
      })
    }

    function QE(EE) {
      var mE;
      let {
        view: XE,
        isOwnProfile: UE,
        claim: DE,
        onClaim: qE,
        onSeeAll: CE
      } = EE;
      const {
        t: IE,
        selectedLanguage: cE
      } = (0, pE.F)(), [LE, eE] = (0, uE.useState)(!1), AE = (0, oE.i)(XE.achShowcase), TE = (0, yE.l)(XE), bE = (0, yE.k)(TE.length), HE = (0, yE.d)(XE);
      return (0, ME.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [OE.e && (0, ME.jsx)(lE.b, {
          level: (0, OE.p)(null !== (mE = XE.achXp) && void 0 !== mE ? mE : 0),
          totalXp: UE ? XE.achXp : void 0
        }), DE && (0, ME.jsx)(hE, {
          claim: DE,
          onClaim: qE
        }), (AE.length > 0 || UE) && (0, ME.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, ME.jsx)(oE.b, {
            showcase: AE,
            showsEmptySlots: UE,
            onPick: CE
          }), UE && 0 === AE.length && (0, ME.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: IE("achievements:showcaseHint")
          })]
        }), TE.length > 0 && (0, ME.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (LE ? TE : TE.slice(0, bE)).map((EE => (0, ME.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, ME.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, JE.w)(IE, EE.achScope)
            }), (0, ME.jsx)(PE.b, {
              value: EE.achUnlocked,
              target: EE.achTotal,
              compact: !0
            })]
          }, EE.achScope)))
        }), bE < TE.length && (0, ME.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": LE,
          onClick: () => {
            eE(!LE)
          },
          children: LE ? IE("achievements:showLess") : IE("achievements:moreGames", {
            count: (TE.length - bE).toLocaleString(cE.code)
          })
        }), HE.length > 0 && (0, ME.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, ME.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: IE("achievements:latest")
          }), HE.map(((EE, mE) => {
            var XE;
            return (0, ME.jsx)(oE.f, {
              unlock: EE,
              onPick: () => {
                CE(EE.achKey)
              }
            }, null !== (XE = EE.achKey) && void 0 !== XE ? XE : `secret${mE}`)
          }))]
        }), (0, ME.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            CE(null)
          },
          children: IE("achievements:seeAll")
        })]
      })
    }
  },
  41582: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => cE,
      h: () => DE,
      k: () => IE,
      l: () => qE,
      n: () => lE,
      r: () => UE
    });
    var uE = XE(41542),
      OE = XE(4444),
      pE = XE(4435);

    function lE(EE) {
      return EE.achRecent.length > 0 || EE.achSets.some((EE => EE.achUnlocked > 0))
    }

    function UE(EE, mE) {
      var XE;
      return mE || (null !== (XE = EE.achXp) && void 0 !== XE ? XE : 0) > 0 || lE(EE)
    }

    function DE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.h;
      const lE = [],
        UE = [];
      let DE = 0;
      for (const uE of EE) {
        const EE = XE.getDefinition(uE);
        EE && XE.givesClaimAt(uE, mE) && (XE.isClaimableIn(uE, []) ? (lE.push(uE), DE += (0, OE.$)(EE)) : UE.push((0, pE.f)(uE).scope))
      }
      if (0 === lE.length && 0 === UE.length) return null;
      const qE = new Set(UE);
      return {
        keys: lE,
        xp: DE,
        inGames: UE.length,
        inGameScope: 1 === qE.size ? [...qE][0] : null
      }
    }

    function qE(EE) {
      return EE.achSets.filter((EE => EE.achScope !== OE.bb && EE.achUnlocked > 0)).sort(((EE, mE) => mE.achUnlocked - EE.achUnlocked || mE.achUnlocked / mE.achTotal - EE.achUnlocked / EE.achTotal))
    }
    const CE = 4;

    function IE(EE) {
      return EE > CE + 1 ? CE : EE
    }

    function cE(EE) {
      return EE.achRecent.filter((mE => null === mE.achKey || !EE.achShowcase.includes(mE.achKey)))
    }
  },
  38594: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => PE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(105),
      UE = XE(38596),
      DE = XE(38587),
      qE = XE(10185),
      CE = XE(5262),
      IE = XE(5044),
      cE = XE(1433),
      LE = XE(38600),
      ME = XE(1184),
      eE = XE(5268),
      AE = XE(1412);

    function PE(EE) {
      let {
        tabs: mE,
        value: XE,
        onChange: uE,
        ariaLabel: PE,
        reselectable: oE,
        rowRef: JE,
        swipeable: TE = !1,
        dropdown: yE = !1
      } = EE;
      const bE = (0, pE.useRef)(null),
        HE = null !== JE && void 0 !== JE ? JE : bE,
        {
          tabs: hE,
          body: jE,
          pageTabs: zE
        } = (0, pE.useContext)(DE.f);
      (0, qE.f)(jE, TE && null !== hE, (EE => {
        const OE = mE.findIndex((EE => EE.value === XE)),
          pE = mE[OE + EE];
        void 0 !== pE && uE(pE.value)
      }));
      const QE = (0, ME.q)(cE.r) || yE || zE,
        SE = zE && mE.length < 2;
      if ((0, LE.d)(HE, {
          attached: null !== hE && !SE
        }), (0, pE.useLayoutEffect)((() => {
          const EE = HE.current,
            mE = null === EE || void 0 === EE ? void 0 : EE.querySelector(".SegmentedToggleOptionSelected");
          EE && mE && (0, eE.c)(EE, mE, "x")
        }), [XE, hE, HE, QE]), null === hE || SE) return null;
      const iE = mE.map((EE => ({
        value: EE.value,
        label: (0, AE.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": EE.value,
          children: [(0, AE.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, AE.jsx)(UE.b, {
              icon: EE.icon
            })
          }), (0, AE.jsx)("span", {
            className: "MenuBarTabLabel",
            children: EE.label
          })]
        }),
        ariaLabel: EE.label
      })));
      return (0, lE.createPortal)((0, AE.jsxs)("div", {
        ref: HE,
        className: OE()({
          MenuBarTabsDropdown: QE,
          MenuBarTabs: !QE
        }),
        children: [QE && (0, AE.jsx)(CE.e, {
          options: iE,
          value: XE,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: EE => {
            uE(EE.value)
          }
        }), !QE && (0, AE.jsx)(IE.c, {
          options: iE,
          value: XE,
          padTabs: "2",
          ariaLabel: PE,
          reselectable: oE,
          onChange: uE
        })]
      }), hE)
    }
  },
  38600: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(86);

    function OE(EE) {
      let {
        attached: mE = !0,
        onWheel: XE
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const OE = (0, uE.useRef)(XE);
      OE.current = XE, (0, uE.useEffect)((() => {
        if (!mE) return;
        const XE = EE.current;

        function uE(EE) {
          var mE;
          null === (mE = OE.current) || void 0 === mE || mE.call(OE), Math.abs(EE.deltaY) <= Math.abs(EE.deltaX) || XE.scrollWidth <= XE.clientWidth || (EE.preventDefault(), XE.scrollLeft += EE.deltaY)
        }
        return XE.addEventListener("wheel", uE, {
          passive: !1
        }), () => {
          XE.removeEventListener("wheel", uE)
        }
      }), [EE, mE])
    }
  },
  38587: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => UE,
      f: () => pE,
      j: () => DE
    });
    var uE = XE(86),
      OE = XE(105);
    const pE = (0, uE.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      lE = (0, uE.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function UE(EE) {
      let {
        children: mE
      } = EE;
      const XE = (0, uE.useContext)(pE).page;
      return null === XE ? null : (0, OE.createPortal)(mE, XE)
    }

    function DE(EE) {
      const mE = (0, uE.useContext)(lE);
      (0, uE.useLayoutEffect)((() => {
        if (EE) return mE((EE => EE + 1)), () => {
          mE((EE => EE - 1))
        }
      }), [EE, mE])
    }
  },
  38596: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE
    });
    var uE = XE(1897),
      OE = XE(1412);

    function pE(EE) {
      let {
        icon: mE
      } = EE;
      return "string" === typeof mE ? (0, OE.jsx)(uE.d, {
        name: mE
      }) : (0, OE.jsx)(mE, {})
    }
  },
  10185: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      f: () => IE
    });
    var uE = XE(86);
    const OE = "data-tab-swipe-ignore",
      pE = {
        [OE]: ""
      },
      lE = 60,
      UE = 2.5,
      DE = 700,
      qE = 24,
      CE = `input, textarea, select, [contenteditable], [${OE}]`;

    function IE(EE, mE, XE) {
      const OE = (0, uE.useRef)(XE);
      OE.current = XE, (0, uE.useEffect)((() => {
        const XE = EE.current;
        if (!mE || null === XE) return;
        let uE = null;
        const pE = EE => {
            uE = null;
            const mE = EE.touches[0];
            1 !== EE.touches.length || !(EE.target instanceof Element) || mE.clientX < qE || mE.clientX > window.innerWidth - qE || null !== EE.target.closest(CE) || (uE = {
              x: mE.clientX,
              y: mE.clientY,
              time: EE.timeStamp,
              target: EE.target
            })
          },
          IE = EE => {
            const mE = uE;
            if (uE = null, null === mE || EE.touches.length > 0 || EE.timeStamp - mE.time > DE) return;
            const pE = EE.changedTouches[0],
              qE = pE.clientX - mE.x,
              CE = pE.clientY - mE.y;
            Math.abs(qE) >= lE && Math.abs(qE) >= UE * Math.abs(CE) && ! function(EE, mE) {
              for (let XE = EE; null !== XE && XE !== mE; XE = XE.parentElement)
                if (XE.scrollWidth > XE.clientWidth + 1) {
                  const EE = getComputedStyle(XE).overflowX;
                  if ("auto" === EE || "scroll" === EE) return !0
                } return !1
            }(mE.target, XE) && OE.current(qE < 0 ? 1 : -1)
          },
          cE = () => {
            uE = null
          };
        return XE.addEventListener("touchstart", pE, {
          passive: !0
        }), XE.addEventListener("touchend", IE, {
          passive: !0
        }), XE.addEventListener("touchcancel", cE, {
          passive: !0
        }), () => {
          XE.removeEventListener("touchstart", pE), XE.removeEventListener("touchend", IE), XE.removeEventListener("touchcancel", cE)
        }
      }), [EE, mE])
    }
  },
  12769: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      i: () => DE
    });
    var uE = XE(25),
      OE = XE(1817),
      pE = XE(129);
    const lE = {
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

    function UE() {
      return (0, pE.isMobile)() && "function" === typeof navigator.vibrate
    }
    const DE = new class {
      constructor(EE) {
        this.deps = EE, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(EE, mE) {
        var XE;
        if (!this.deps.enabled()) return;
        const uE = lE[EE],
          OE = null !== mE && void 0 !== mE ? mE : uE.pattern;
        if (null === OE) return void console.warn("No vibration pattern for", EE);
        const pE = this.deps.now();
        pE - this.lastAnyAt < 40 && uE.priority < this.playingPriority || pE - (null !== (XE = this.lastAt.get(EE)) && void 0 !== XE ? XE : -1 / 0) < uE.minGapMs || pE < this.playingUntil && uE.priority < this.playingPriority || (this.lastAt.set(EE, pE), this.lastAnyAt = pE, this.playingUntil = pE + OE.reduce(((EE, mE) => EE + mE), 0), this.playingPriority = uE.priority, this.deps.vibrate(OE))
      }
    }({
      vibrate: EE => {
        navigator.vibrate([...EE])
      },
      now: () => performance.now(),
      enabled: () => UE() && uE.e.get("isTouchScreen") && uE.e.get("clientEscMenuOptions").vibration && !(0, OE.e)()
    })
  },
  38971: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = 10
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);