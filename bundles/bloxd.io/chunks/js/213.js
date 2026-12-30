export const id = 213;
export const ids = [213, 296];
export const modules = {
  42849: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      e: () => am,
      h: () => Rm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(5127),
      Dm = Um(42873),
      Bm = Um(42894),
      Pm = Um(1471),
      Lm = Um(42858),
      Fm = Um(42888),
      hm = Um(1361);

    function bm(mm) {
      let {
        achievementKey: Hm,
        unlockedAt: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, Pm.I)(), Bm = (0, Am.m)(Hm), bm = Dm.i.getDefinition(Hm);
      if (!Bm || !bm) return null;
      const am = null === Um ? bm.title : `${bm.title}\n${dm("achievements:unlockedOn",{date:(0,Fm.d)(xm.code,Um)})}`;
      return (0, hm.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: am,
        children: (0, hm.jsx)(Lm.d, {
          scope: Bm.scope,
          id: Bm.name,
          locked: !1
        })
      })
    }

    function am(mm) {
      var Hm;
      let {
        unlock: Um,
        onPick: dm
      } = mm;
      const {
        t: xm
      } = (0, Pm.I)(), Am = null === Um.achKey ? null : Dm.i.getDefinition(Um.achKey);
      if (null !== Um.achKey && !Am) return null;
      const Bm = null !== Um.achKey ? (0, hm.jsx)(bm, {
        achievementKey: Um.achKey,
        unlockedAt: Um.achUnlockedAt
      }) : (0, hm.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xm("achievements:secretTitle"),
        children: (0, hm.jsx)(km, {
          scope: Um.achScope
        })
      });
      return dm ? (0, hm.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.title) && void 0 !== Hm ? Hm : xm("achievements:secretTitle"),
        onClick: dm,
        children: Bm
      }) : Bm
    }

    function km(mm) {
      let {
        scope: Hm
      } = mm;
      return (0, hm.jsx)(Lm.d, {
        scope: Hm,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Rm(mm) {
      return Dm.i.getKnownKeys(mm)
    }

    function lm(mm) {
      let {
        showcase: Hm,
        compact: Um = !1,
        showsEmptySlots: dm = !1,
        onPick: Am
      } = mm;
      const Pm = Rm(Hm);
      return (0, hm.jsx)("div", {
        className: xm()("AchievementShowcaseBanner", {
          Compact: Um
        }),
        children: Array.from({
          length: dm ? Bm.f : Pm.length
        }, ((mm, Hm) => {
          const dm = Hm < Pm.length ? Pm[Hm] : null,
            Bm = null === dm ? null : Dm.i.getDefinition(dm),
            Lm = (0, hm.jsxs)(hm.Fragment, {
              children: [null !== dm && (0, hm.jsx)(bm, {
                achievementKey: dm,
                unlockedAt: null
              }), !Um && Bm && (0, hm.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Bm.title
              })]
            });
          return Am && null !== dm && Bm ? (0, hm.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Bm.title,
            onClick: () => {
              Am(dm)
            },
            children: Lm
          }, dm) : (0, hm.jsx)("div", {
            className: xm()("AchievementShowcaseSlot", {
              Empty: null === Bm
            }),
            children: Lm
          }, null !== dm && void 0 !== dm ? dm : `empty${Hm}`)
        }))
      })
    }
  },
  45312: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      PlayerProfileAchievements: () => Xm,
      default: () => cm
    });
    Um(42846);
    var dm = Um(50),
      xm = Um(42411),
      Am = Um(1471),
      Dm = Um(45319),
      Bm = Um(45321),
      Pm = Um(45330),
      Lm = Um(1814),
      Fm = Um(45229),
      hm = Um(45349),
      bm = Um(1585),
      am = Um(42899),
      km = Um(1361);

    function Rm(mm) {
      let {
        player: Hm,
        own: Um,
        openOnKey: dm
      } = mm;
      const xm = (0, am.usePlayerAchievements)({
        ...(0, am.getPlayerAchievementsRequest)(Hm),
        achAll: !0
      });
      return (0, km.jsx)(lm, {
        name: Hm.name,
        state: xm,
        own: Um,
        openOnKey: dm
      })
    }

    function lm(mm) {
      let {
        name: Hm,
        state: Um,
        own: dm = null,
        openOnKey: xm = null
      } = mm;
      const {
        t: Bm
      } = (0, Am.I)(), Lm = (0, Fm.e)(), am = "loaded" === Um.status ? Um.response : null, Rm = (0, Pm.g)(am, dm), {
        snapshot: lm
      } = Rm, Im = {
        claims: Rm.claims,
        saveShowcase: Rm.saveShowcase,
        rarities: Lm,
        friends: null
      };
      return (0, km.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, km.jsx)(bm.b, {
          children: Bm("achievements:playerAchievements", {
            name: Hm
          })
        }), lm && (0, km.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, km.jsx)(Dm.c, {
            level: lm.level
          })
        }), "loading" === Um.status && (0, km.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Um.status || am && !lm) && (0, km.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Bm("achievements:loadFailed")
        }), lm && (0, km.jsx)(hm.d, {
          snapshot: lm,
          context: Im,
          openOnKey: xm,
          tabsInMenuBar: !1
        })]
      })
    }
    var Im = Um(45258),
      Nm = Um(42849),
      sm = Um(42888),
      pm = Um(45345),
      Mm = Um(42906),
      Km = Um(1946),
      Qm = Um(45356);

    function qm(mm) {
      let {
        claim: Hm,
        onClaim: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, Am.I)(), Dm = xm.code, Bm = (0, Qm.h)(Hm.keys.join()), Pm = Hm.keys.length, Lm = Pm > 0, Fm = (0, sm.Q)(dm, Dm, Hm.xp);
      let hm = null;
      if (Hm.inGames > 0) {
        const mm = {
          count: Hm.inGames.toLocaleString(Dm)
        };
        hm = null === Hm.inGameScope ? dm(Lm ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", mm) : dm(Lm ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...mm,
          game: (0, sm.A)(dm, Hm.inGameScope)
        })
      }
      return (0, km.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Pm > 0 && (0, km.jsx)(Km.h, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Bm.claiming,
          onClick: () => {
            Bm.send((() => Um(Hm.keys)))
          },
          children: [1 === Pm ? dm("achievements:profileClaimOne") : dm("achievements:profileClaimMany", {
            count: Pm.toLocaleString(Dm)
          }), ...null === Fm ? [] : [Fm]].join(" \xb7 ")
        }), Bm.failed && (0, km.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: dm("achievements:claimFailed")
        }), null !== hm && (0, km.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: hm
        })]
      })
    }

    function cm(mm) {
      let {
        player: Hm,
        isOwnProfile: Um,
        onSettled: xm
      } = mm;
      const Am = (0, am.usePlayerAchievements)((0, am.getPlayerAchievementsRequest)(Hm)),
        Dm = (0, dm.useRef)({
          name: Hm.name,
          state: Am
        }),
        Fm = Dm.current,
        hm = "loaded" === Fm.state.status && Fm.name !== Hm.name;
      ("loaded" === Am.status || "failed" === Am.status && !hm) && (Dm.current = {
        name: Hm.name,
        state: Am
      });
      const bm = Dm.current.state,
        lm = "loading" !== bm.status;
      return (0, dm.useEffect)((() => {
        lm && xm()
      }), [lm, xm]), (0, km.jsx)(Xm, {
        state: bm,
        isOwnProfile: Um,
        onClaim: Bm.c,
        onSeeAll: mm => {
          ! function(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Lm.NotificationProvider.showCustomPopup({
              body: (0, km.jsx)(Rm, {
                player: mm,
                own: Hm,
                openOnKey: Um
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Hm, Um ? Pm.d : null, mm)
        }
      })
    }

    function Xm(mm) {
      var Hm;
      let {
        state: Um,
        isOwnProfile: dm,
        onClaim: xm,
        onSeeAll: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Am.I)(), Pm = (0, pm.d)(), Lm = "loaded" === Um.status ? Um.response.achView : void 0;
      if (null === Lm || Lm && !(0, Mm.q)(Lm, dm)) return null;
      const Fm = "loaded" === Um.status && dm ? Um.response.achOwnClaimable : null;
      return (0, km.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, km.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Bm("achievementsTab:name")
        }), "loading" === Um.status && (0, km.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Um.status && (0, km.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Bm("achievements:loadFailed")
        }), Lm && ((null !== (Hm = Lm.achXp) && void 0 !== Hm ? Hm : 0) > 0 || (0, Mm.n)(Lm) ? (0, km.jsx)(tm, {
          view: Lm,
          isOwnProfile: dm,
          claim: Fm && (0, Mm.f)(Fm, Pm),
          onClaim: xm,
          onSeeAll: Dm
        }) : (0, km.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Bm("achievements:noRecordYet")
        }))]
      })
    }

    function tm(mm) {
      var Hm;
      let {
        view: Um,
        isOwnProfile: Bm,
        claim: Pm,
        onClaim: Lm,
        onSeeAll: Fm
      } = mm;
      const {
        t: hm,
        selectedLanguage: bm
      } = (0, Am.I)(), [am, Rm] = (0, dm.useState)(!1), lm = (0, Nm.h)(Um.achShowcase), pm = (0, Mm.j)(Um), Km = (0, Mm.i)(pm.length), Qm = (0, Mm.c)(Um);
      return (0, km.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [xm.e && (0, km.jsx)(Dm.c, {
          level: (0, xm.o)(null !== (Hm = Um.achXp) && void 0 !== Hm ? Hm : 0),
          totalXp: Bm ? Um.achXp : void 0
        }), Pm && (0, km.jsx)(qm, {
          claim: Pm,
          onClaim: Lm
        }), (lm.length > 0 || Bm) && (0, km.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, km.jsx)(Nm.b, {
            showcase: lm,
            showsEmptySlots: Bm,
            onPick: Fm
          }), Bm && 0 === lm.length && (0, km.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: hm("achievements:showcaseHint")
          })]
        }), pm.length > 0 && (0, km.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (am ? pm : pm.slice(0, Km)).map((mm => (0, km.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, km.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, sm.A)(hm, mm.achScope)
            }), (0, km.jsx)(Im.d, {
              value: mm.achUnlocked,
              target: mm.achTotal,
              compact: !0
            })]
          }, mm.achScope)))
        }), Km < pm.length && (0, km.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": am,
          onClick: () => {
            Rm(!am)
          },
          children: am ? hm("achievements:showLess") : hm("achievements:moreGames", {
            count: (pm.length - Km).toLocaleString(bm.code)
          })
        }), Qm.length > 0 && (0, km.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, km.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: hm("achievements:latest")
          }), Qm.map(((mm, Hm) => {
            var Um;
            return (0, km.jsx)(Nm.e, {
              unlock: mm,
              onPick: () => {
                Fm(mm.achKey)
              }
            }, null !== (Um = mm.achKey) && void 0 !== Um ? Um : `secret${Hm}`)
          }))]
        }), (0, km.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Fm(null)
          },
          children: hm("achievements:seeAll")
        })]
      })
    }
  },
  42906: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      f: () => Pm,
      i: () => hm,
      j: () => Lm,
      n: () => Dm,
      q: () => Bm
    });
    var dm = Um(42873),
      xm = Um(5132),
      Am = Um(5127);

    function Dm(mm) {
      return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
    }

    function Bm(mm, Hm) {
      var Um;
      return Hm || (null !== (Um = mm.achXp) && void 0 !== Um ? Um : 0) > 0 || Dm(mm)
    }

    function Pm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dm.i;
      const Dm = [],
        Bm = [];
      let Pm = 0;
      for (const dm of mm) {
        const mm = Um.getDefinition(dm);
        mm && Um.givesClaimAt(dm, Hm) && (Um.isClaimableIn(dm, []) ? (Dm.push(dm), Pm += (0, xm.Z)(mm)) : Bm.push((0, Am.m)(dm).scope))
      }
      if (0 === Dm.length && 0 === Bm.length) return null;
      const Lm = new Set(Bm);
      return {
        keys: Dm,
        xp: Pm,
        inGames: Bm.length,
        inGameScope: 1 === Lm.size ? [...Lm][0] : null
      }
    }

    function Lm(mm) {
      return mm.achSets.filter((mm => mm.achScope !== xm.cb && mm.achUnlocked > 0)).sort(((mm, Hm) => Hm.achUnlocked - mm.achUnlocked || Hm.achUnlocked / Hm.achTotal - mm.achUnlocked / mm.achTotal))
    }
    const Fm = 4;

    function hm(mm) {
      return mm > Fm + 1 ? Fm : mm
    }

    function bm(mm) {
      return mm.achRecent.filter((Hm => null === Hm.achKey || !mm.achShowcase.includes(Hm.achKey)))
    }
  },
  39830: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(65),
      Bm = Um(39833),
      Pm = Um(39822),
      Lm = Um(11155),
      Fm = Um(5958),
      hm = Um(5755),
      bm = Um(1373),
      am = Um(39837),
      km = Um(1140),
      Rm = Um(5969),
      lm = Um(1361);

    function Im(mm) {
      let {
        tabs: Hm,
        value: Um,
        onChange: dm,
        ariaLabel: Im,
        reselectable: Nm,
        rowRef: sm,
        swipeable: pm = !1,
        dropdown: Mm = !1
      } = mm;
      const Km = (0, Am.useRef)(null),
        Qm = null !== sm && void 0 !== sm ? sm : Km,
        {
          tabs: qm,
          body: cm,
          pageTabs: Xm
        } = (0, Am.useContext)(Pm.f);
      (0, Lm.h)(cm, pm && null !== qm, (mm => {
        const xm = Hm.findIndex((mm => mm.value === Um)),
          Am = Hm[xm + mm];
        void 0 !== Am && dm(Am.value)
      }));
      const tm = (0, km.l)(bm.t),
        jm = Hm.length > 1 && (tm || Mm || Xm),
        Zm = Xm && Hm.length < 2;
      if ((0, am.b)(Qm, {
          attached: null !== qm && !Zm
        }), (0, Am.useLayoutEffect)((() => {
          const mm = Qm.current,
            Hm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".SegmentedToggleOptionSelected");
          mm && Hm && (0, Rm.d)(mm, Hm, "x")
        }), [Um, qm, Qm, jm]), null === qm || Zm) return null;
      const Cm = Hm.map((mm => ({
        value: mm.value,
        label: (0, lm.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": mm.value,
          children: [(0, lm.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, lm.jsx)(Bm.d, {
              icon: mm.icon
            })
          }), (0, lm.jsx)("span", {
            className: "MenuBarTabLabel",
            children: mm.label
          })]
        }),
        ariaLabel: mm.label
      })));
      return (0, Dm.createPortal)((0, lm.jsxs)("div", {
        ref: Qm,
        className: xm()({
          MenuBarTabsDropdown: jm,
          MenuBarTabs: !jm
        }),
        children: [jm && (0, lm.jsx)(Fm.d, {
          options: Cm,
          value: Um,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: mm => {
            dm(mm.value)
          }
        }), !jm && (0, lm.jsx)(hm.e, {
          options: Cm,
          value: Um,
          padTabs: "2",
          ariaLabel: Im,
          reselectable: Nm,
          onChange: dm
        })]
      }), qm)
    }
  },
  39837: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(50);

    function xm(mm) {
      let {
        attached: Hm = !0,
        onWheel: Um
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xm = (0, dm.useRef)(Um);
      xm.current = Um, (0, dm.useEffect)((() => {
        if (!Hm) return;
        const Um = mm.current;

        function dm(mm) {
          var Hm;
          null === (Hm = xm.current) || void 0 === Hm || Hm.call(xm), Math.abs(mm.deltaY) <= Math.abs(mm.deltaX) || Um.scrollWidth <= Um.clientWidth || (mm.preventDefault(), Um.scrollLeft += mm.deltaY)
        }
        return Um.addEventListener("wheel", dm, {
          passive: !1
        }), () => {
          Um.removeEventListener("wheel", dm)
        }
      }), [mm, Hm])
    }
  },
  39822: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      e: () => Bm,
      f: () => Am,
      j: () => Pm
    });
    var dm = Um(50),
      xm = Um(65);
    const Am = (0, dm.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      Dm = (0, dm.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Bm(mm) {
      let {
        children: Hm
      } = mm;
      const Um = (0, dm.useContext)(Am).page;
      return null === Um ? null : (0, xm.createPortal)(Hm, Um)
    }

    function Pm(mm) {
      const Hm = (0, dm.useContext)(Dm);
      (0, dm.useLayoutEffect)((() => {
        if (mm) return Hm((mm => mm + 1)), () => {
          Hm((mm => mm - 1))
        }
      }), [mm, Hm])
    }
  },
  39833: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am
    });
    var dm = Um(1844),
      xm = Um(1361);

    function Am(mm) {
      let {
        icon: Hm
      } = mm;
      return "string" === typeof Hm ? (0, xm.jsx)(dm.d, {
        name: Hm
      }) : (0, xm.jsx)(Hm, {})
    }
  },
  11155: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => hm
    });
    var dm = Um(50);
    const xm = "data-tab-swipe-ignore",
      Am = {
        [xm]: ""
      },
      Dm = 60,
      Bm = 2.5,
      Pm = 700,
      Lm = 24,
      Fm = `input, textarea, select, [contenteditable], [${xm}]`;

    function hm(mm, Hm, Um) {
      const xm = (0, dm.useRef)(Um);
      xm.current = Um, (0, dm.useEffect)((() => {
        const Um = mm.current;
        if (!Hm || null === Um) return;
        let dm = null;
        const Am = mm => {
            dm = null;
            const Hm = mm.touches[0];
            1 !== mm.touches.length || !(mm.target instanceof Element) || Hm.clientX < Lm || Hm.clientX > window.innerWidth - Lm || null !== mm.target.closest(Fm) || (dm = {
              x: Hm.clientX,
              y: Hm.clientY,
              time: mm.timeStamp,
              target: mm.target
            })
          },
          hm = mm => {
            const Hm = dm;
            if (dm = null, null === Hm || mm.touches.length > 0 || mm.timeStamp - Hm.time > Pm) return;
            const Am = mm.changedTouches[0],
              Lm = Am.clientX - Hm.x,
              Fm = Am.clientY - Hm.y;
            Math.abs(Lm) >= Dm && Math.abs(Lm) >= Bm * Math.abs(Fm) && ! function(mm, Hm) {
              for (let Um = mm; null !== Um && Um !== Hm; Um = Um.parentElement)
                if (Um.scrollWidth > Um.clientWidth + 1) {
                  const mm = getComputedStyle(Um).overflowX;
                  if ("auto" === mm || "scroll" === mm) return !0
                } return !1
            }(Hm.target, Um) && xm.current(Lm < 0 ? 1 : -1)
          },
          bm = () => {
            dm = null
          };
        return Um.addEventListener("touchstart", Am, {
          passive: !0
        }), Um.addEventListener("touchend", hm, {
          passive: !0
        }), Um.addEventListener("touchcancel", bm, {
          passive: !0
        }), () => {
          Um.removeEventListener("touchstart", Am), Um.removeEventListener("touchend", hm), Um.removeEventListener("touchcancel", bm)
        }
      }), [mm, Hm])
    }
  },
  13804: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      g: () => Pm
    });
    var dm = Um(14),
      xm = Um(1762),
      Am = Um(92);
    const Dm = {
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

    function Bm() {
      return (0, Am.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Pm = new class {
      constructor(mm) {
        this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(mm, Hm) {
        var Um;
        if (!this.deps.enabled()) return;
        const dm = Dm[mm],
          xm = null !== Hm && void 0 !== Hm ? Hm : dm.pattern;
        if (null === xm) return void console.warn("No vibration pattern for", mm);
        const Am = this.deps.now();
        Am - this.lastAnyAt < 40 && dm.priority < this.playingPriority || Am - (null !== (Um = this.lastAt.get(mm)) && void 0 !== Um ? Um : -1 / 0) < dm.minGapMs || Am < this.playingUntil && dm.priority < this.playingPriority || (this.lastAt.set(mm, Am), this.lastAnyAt = Am, this.playingUntil = Am + xm.reduce(((mm, Hm) => mm + Hm), 0), this.playingPriority = dm.priority, this.deps.vibrate(xm))
      }
    }({
      vibrate: mm => {
        navigator.vibrate([...mm])
      },
      now: () => performance.now(),
      enabled: () => Bm() && dm.d.get("isTouchScreen") && dm.d.get("clientEscMenuOptions").vibration && !(0, xm.d)()
    })
  },
  40201: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = 10
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);