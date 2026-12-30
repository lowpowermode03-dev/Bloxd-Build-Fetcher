export const id = 214;
export const ids = [214, 298];
export const modules = {
  42408: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Dm,
      h: () => Fm,
      l: () => Vm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(5261),
      nm = Qm(42432),
      gm = Qm(42465),
      Ym = Qm(1469),
      cm = Qm(42416),
      Km = Qm(42456),
      ym = Qm(1375);

    function em(mm) {
      let {
        achievementKey: xm,
        unlockedAt: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, Ym.A)(), gm = (0, Om.m)(xm), em = nm.f.getDefinition(xm);
      if (!gm || !em) return null;
      const Fm = null === Qm ? em.title : `${em.title}\n${am("achievements:unlockedOn",{date:(0,Km.e)(Xm.code,Qm)})}`;
      return (0, ym.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Fm,
        children: (0, ym.jsx)(cm.e, {
          scope: gm.scope,
          id: gm.name,
          locked: !1
        })
      })
    }

    function Fm(mm) {
      var xm;
      let {
        unlock: Qm,
        onPick: am
      } = mm;
      const {
        t: Xm
      } = (0, Ym.A)(), Om = null === Qm.achKey ? null : nm.f.getDefinition(Qm.achKey);
      if (null !== Qm.achKey && !Om) return null;
      const gm = null !== Qm.achKey ? (0, ym.jsx)(em, {
        achievementKey: Qm.achKey,
        unlockedAt: Qm.achUnlockedAt
      }) : (0, ym.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Xm("achievements:secretTitle"),
        children: (0, ym.jsx)(bm, {
          scope: Qm.achScope
        })
      });
      return am ? (0, ym.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (xm = null === Om || void 0 === Om ? void 0 : Om.title) && void 0 !== xm ? xm : Xm("achievements:secretTitle"),
        onClick: am,
        children: gm
      }) : gm
    }

    function bm(mm) {
      let {
        scope: xm
      } = mm;
      return (0, ym.jsx)(cm.e, {
        scope: xm,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Vm(mm) {
      return nm.f.getKnownKeys(mm)
    }

    function Dm(mm) {
      let {
        showcase: xm,
        compact: Qm = !1,
        showsEmptySlots: am = !1,
        onPick: Om
      } = mm;
      const Ym = Vm(xm);
      return (0, ym.jsx)("div", {
        className: Xm()("AchievementShowcaseBanner", {
          Compact: Qm
        }),
        children: Array.from({
          length: am ? gm.g : Ym.length
        }, ((mm, xm) => {
          const am = xm < Ym.length ? Ym[xm] : null,
            gm = null === am ? null : nm.f.getDefinition(am),
            cm = (0, ym.jsxs)(ym.Fragment, {
              children: [null !== am && (0, ym.jsx)(em, {
                achievementKey: am,
                unlockedAt: null
              }), !Qm && gm && (0, ym.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: gm.title
              })]
            });
          return Om && null !== am && gm ? (0, ym.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": gm.title,
            onClick: () => {
              Om(am)
            },
            children: cm
          }, am) : (0, ym.jsx)("div", {
            className: Xm()("AchievementShowcaseSlot", {
              Empty: null === gm
            }),
            children: cm
          }, null !== am && void 0 !== am ? am : `empty${xm}`)
        }))
      })
    }
  },
  44911: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      PlayerProfileAchievements: () => Tm,
      default: () => Sm
    });
    Qm(42402);
    var am = Qm(54),
      Xm = Qm(42005),
      Om = Qm(1469),
      nm = Qm(44917),
      gm = Qm(44919),
      Ym = Qm(44926),
      cm = Qm(1805),
      Km = Qm(44831),
      ym = Qm(44945),
      em = Qm(1577),
      Fm = Qm(42472),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        player: xm,
        own: Qm,
        openOnKey: am
      } = mm;
      const Xm = (0, Fm.usePlayerAchievements)({
        ...(0, Fm.getPlayerAchievementsRequest)(xm),
        achAll: !0
      });
      return (0, bm.jsx)(Dm, {
        name: xm.name,
        state: Xm,
        own: Qm,
        openOnKey: am
      })
    }

    function Dm(mm) {
      let {
        name: xm,
        state: Qm,
        own: am = null,
        openOnKey: Xm = null
      } = mm;
      const {
        t: gm
      } = (0, Om.A)(), cm = (0, Km.c)(), Fm = "loaded" === Qm.status ? Qm.response : null, Vm = (0, Ym.e)(Fm, am), {
        snapshot: Dm
      } = Vm, um = {
        claims: Vm.claims,
        saveShowcase: Vm.saveShowcase,
        rarities: cm,
        friends: null
      };
      return (0, bm.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, bm.jsx)(em.c, {
          children: gm("achievements:playerAchievements", {
            name: xm
          })
        }), Dm && (0, bm.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, bm.jsx)(nm.d, {
            level: Dm.level
          })
        }), "loading" === Qm.status && (0, bm.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Qm.status || Fm && !Dm) && (0, bm.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: gm("achievements:loadFailed")
        }), Dm && (0, bm.jsx)(ym.b, {
          snapshot: Dm,
          context: um,
          openOnKey: Xm,
          tabsInMenuBar: !1
        })]
      })
    }
    var um = Qm(44851),
      Pm = Qm(42408),
      tm = Qm(42456),
      Jm = Qm(44943),
      Am = Qm(42480),
      Zm = Qm(1934),
      km = Qm(44953);

    function om(mm) {
      let {
        claim: xm,
        onClaim: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, Om.A)(), nm = Xm.code, gm = (0, km.i)(xm.keys.join()), Ym = xm.keys.length, cm = Ym > 0, Km = (0, tm.P)(am, nm, xm.xp);
      let ym = null;
      if (xm.inGames > 0) {
        const mm = {
          count: xm.inGames.toLocaleString(nm)
        };
        ym = null === xm.inGameScope ? am(cm ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", mm) : am(cm ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...mm,
          game: (0, tm.y)(am, xm.inGameScope)
        })
      }
      return (0, bm.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Ym > 0 && (0, bm.jsx)(Zm.l, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: gm.claiming,
          onClick: () => {
            gm.send((() => Qm(xm.keys)))
          },
          children: [1 === Ym ? am("achievements:profileClaimOne") : am("achievements:profileClaimMany", {
            count: Ym.toLocaleString(nm)
          }), ...null === Km ? [] : [Km]].join(" \xb7 ")
        }), gm.failed && (0, bm.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: am("achievements:claimFailed")
        }), null !== ym && (0, bm.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: ym
        })]
      })
    }

    function Sm(mm) {
      let {
        player: xm,
        isOwnProfile: Qm,
        onSettled: Xm
      } = mm;
      const Om = (0, Fm.usePlayerAchievements)((0, Fm.getPlayerAchievementsRequest)(xm)),
        nm = (0, am.useRef)({
          name: xm.name,
          state: Om
        }),
        Km = nm.current,
        ym = "loaded" === Km.state.status && Km.name !== xm.name;
      ("loaded" === Om.status || "failed" === Om.status && !ym) && (nm.current = {
        name: xm.name,
        state: Om
      });
      const em = nm.current.state,
        Dm = "loading" !== em.status;
      return (0, am.useEffect)((() => {
        Dm && Xm()
      }), [Dm, Xm]), (0, bm.jsx)(Tm, {
        state: em,
        isOwnProfile: Qm,
        onClaim: gm.d,
        onSeeAll: mm => {
          ! function(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            cm.NotificationProvider.showCustomPopup({
              body: (0, bm.jsx)(Vm, {
                player: mm,
                own: xm,
                openOnKey: Qm
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(xm, Qm ? Ym.c : null, mm)
        }
      })
    }

    function Tm(mm) {
      var xm;
      let {
        state: Qm,
        isOwnProfile: am,
        onClaim: Xm,
        onSeeAll: nm
      } = mm;
      const {
        t: gm
      } = (0, Om.A)(), Ym = (0, Jm.e)(), cm = "loaded" === Qm.status ? Qm.response.achView : void 0;
      if (null === cm || cm && !(0, Am.q)(cm, am)) return null;
      const Km = "loaded" === Qm.status && am ? Qm.response.achOwnClaimable : null;
      return (0, bm.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, bm.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: gm("achievementsTab:name")
        }), "loading" === Qm.status && (0, bm.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Qm.status && (0, bm.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gm("achievements:loadFailed")
        }), cm && ((null !== (xm = cm.achXp) && void 0 !== xm ? xm : 0) > 0 || (0, Am.o)(cm) ? (0, bm.jsx)(rm, {
          view: cm,
          isOwnProfile: am,
          claim: Km && (0, Am.g)(Km, Ym),
          onClaim: Xm,
          onSeeAll: nm
        }) : (0, bm.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gm("achievements:noRecordYet")
        }))]
      })
    }

    function rm(mm) {
      var xm;
      let {
        view: Qm,
        isOwnProfile: gm,
        claim: Ym,
        onClaim: cm,
        onSeeAll: Km
      } = mm;
      const {
        t: ym,
        selectedLanguage: em
      } = (0, Om.A)(), [Fm, Vm] = (0, am.useState)(!1), Dm = (0, Pm.l)(Qm.achShowcase), Jm = (0, Am.n)(Qm), Zm = (0, Am.j)(Jm.length), km = (0, Am.d)(Qm);
      return (0, bm.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Xm.b && (0, bm.jsx)(nm.d, {
          level: (0, Xm.n)(null !== (xm = Qm.achXp) && void 0 !== xm ? xm : 0),
          totalXp: gm ? Qm.achXp : void 0
        }), Ym && (0, bm.jsx)(om, {
          claim: Ym,
          onClaim: cm
        }), (Dm.length > 0 || gm) && (0, bm.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, bm.jsx)(Pm.d, {
            showcase: Dm,
            showsEmptySlots: gm,
            onPick: Km
          }), gm && 0 === Dm.length && (0, bm.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: ym("achievements:showcaseHint")
          })]
        }), Jm.length > 0 && (0, bm.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Fm ? Jm : Jm.slice(0, Zm)).map((mm => (0, bm.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, bm.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, tm.y)(ym, mm.achScope)
            }), (0, bm.jsx)(um.d, {
              value: mm.achUnlocked,
              target: mm.achTotal,
              compact: !0
            })]
          }, mm.achScope)))
        }), Zm < Jm.length && (0, bm.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Fm,
          onClick: () => {
            Vm(!Fm)
          },
          children: Fm ? ym("achievements:showLess") : ym("achievements:moreGames", {
            count: (Jm.length - Zm).toLocaleString(em.code)
          })
        }), km.length > 0 && (0, bm.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, bm.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: ym("achievements:latest")
          }), km.map(((mm, xm) => {
            var Qm;
            return (0, bm.jsx)(Pm.h, {
              unlock: mm,
              onPick: () => {
                Km(mm.achKey)
              }
            }, null !== (Qm = mm.achKey) && void 0 !== Qm ? Qm : `secret${xm}`)
          }))]
        }), (0, bm.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Km(null)
          },
          children: ym("achievements:seeAll")
        })]
      })
    }
  },
  42480: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      g: () => Ym,
      j: () => ym,
      n: () => cm,
      o: () => nm,
      q: () => gm
    });
    var am = Qm(42432),
      Xm = Qm(5268),
      Om = Qm(5261);

    function nm(mm) {
      return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
    }

    function gm(mm, xm) {
      var Qm;
      return xm || (null !== (Qm = mm.achXp) && void 0 !== Qm ? Qm : 0) > 0 || nm(mm)
    }

    function Ym(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.f;
      const nm = [],
        gm = [];
      let Ym = 0;
      for (const am of mm) {
        const mm = Qm.getDefinition(am);
        mm && Qm.givesClaimAt(am, xm) && (Qm.isClaimableIn(am, []) ? (nm.push(am), Ym += (0, Xm.X)(mm)) : gm.push((0, Om.m)(am).scope))
      }
      if (0 === nm.length && 0 === gm.length) return null;
      const cm = new Set(gm);
      return {
        keys: nm,
        xp: Ym,
        inGames: gm.length,
        inGameScope: 1 === cm.size ? [...cm][0] : null
      }
    }

    function cm(mm) {
      return mm.achSets.filter((mm => mm.achScope !== Xm._ && mm.achUnlocked > 0)).sort(((mm, xm) => xm.achUnlocked - mm.achUnlocked || xm.achUnlocked / xm.achTotal - mm.achUnlocked / mm.achTotal))
    }
    const Km = 4;

    function ym(mm) {
      return mm > Km + 1 ? Km : mm
    }

    function em(mm) {
      return mm.achRecent.filter((xm => null === xm.achKey || !mm.achShowcase.includes(xm.achKey)))
    }
  },
  39549: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(63),
      gm = Qm(39557),
      Ym = Qm(39539),
      cm = Qm(11161),
      Km = Qm(6111),
      ym = Qm(5911),
      em = Qm(1391),
      Fm = Qm(39562),
      bm = Qm(1136),
      Vm = Qm(6119),
      Dm = Qm(1375);

    function um(mm) {
      let {
        tabs: xm,
        value: Qm,
        onChange: am,
        ariaLabel: um,
        reselectable: Pm,
        rowRef: tm,
        swipeable: Jm = !1,
        dropdown: Am = !1
      } = mm;
      const Zm = (0, Om.useRef)(null),
        km = null !== tm && void 0 !== tm ? tm : Zm,
        {
          tabs: om,
          body: Sm,
          pageTabs: Tm
        } = (0, Om.useContext)(Ym.l);
      (0, cm.e)(Sm, Jm && null !== om, (mm => {
        const Xm = xm.findIndex((mm => mm.value === Qm)),
          Om = xm[Xm + mm];
        void 0 !== Om && am(Om.value)
      }));
      const rm = (0, bm.k)(em.v),
        dm = xm.length > 1 && (rm || Am || Tm),
        sm = Tm && xm.length < 2;
      if ((0, Fm.c)(km, {
          attached: null !== om && !sm
        }), (0, Om.useLayoutEffect)((() => {
          const mm = km.current,
            xm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".SegmentedToggleOptionSelected");
          mm && xm && (0, Vm.b)(mm, xm, "x")
        }), [Qm, om, km, dm]), null === om || sm) return null;
      const Gm = xm.map((mm => ({
        value: mm.value,
        label: (0, Dm.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": mm.value,
          children: [(0, Dm.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Dm.jsx)(gm.b, {
              icon: mm.icon
            })
          }), (0, Dm.jsx)("span", {
            className: "MenuBarTabLabel",
            children: mm.label
          })]
        }),
        ariaLabel: mm.label
      })));
      return (0, nm.createPortal)((0, Dm.jsxs)("div", {
        ref: km,
        className: Xm()({
          MenuBarTabsDropdown: dm,
          MenuBarTabs: !dm
        }),
        children: [dm && (0, Dm.jsx)(Km.c, {
          options: Gm,
          value: Qm,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: mm => {
            am(mm.value)
          }
        }), !dm && (0, Dm.jsx)(ym.d, {
          options: Gm,
          value: Qm,
          padTabs: "2",
          ariaLabel: um,
          reselectable: Pm,
          onChange: am
        })]
      }), om)
    }
  },
  39562: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(54);

    function Xm(mm) {
      let {
        attached: xm = !0,
        onWheel: Qm
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Xm = (0, am.useRef)(Qm);
      Xm.current = Qm, (0, am.useEffect)((() => {
        if (!xm) return;
        const Qm = mm.current;

        function am(mm) {
          var xm;
          null === (xm = Xm.current) || void 0 === xm || xm.call(Xm), Math.abs(mm.deltaY) <= Math.abs(mm.deltaX) || Qm.scrollWidth <= Qm.clientWidth || (mm.preventDefault(), Qm.scrollLeft += mm.deltaY)
        }
        return Qm.addEventListener("wheel", am, {
          passive: !1
        }), () => {
          Qm.removeEventListener("wheel", am)
        }
      }), [mm, xm])
    }
  },
  39539: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => gm,
      l: () => Om,
      m: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(63);
    const Om = (0, am.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      nm = (0, am.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function gm(mm) {
      let {
        children: xm
      } = mm;
      const Qm = (0, am.useContext)(Om).page;
      return null === Qm ? null : (0, Xm.createPortal)(xm, Qm)
    }

    function Ym(mm) {
      const xm = (0, am.useContext)(nm);
      (0, am.useLayoutEffect)((() => {
        if (mm) return xm((mm => mm + 1)), () => {
          xm((mm => mm - 1))
        }
      }), [mm, xm])
    }
  },
  39557: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(1835),
      Xm = Qm(1375);

    function Om(mm) {
      let {
        icon: xm
      } = mm;
      return "string" === typeof xm ? (0, Xm.jsx)(am.d, {
        name: xm
      }) : (0, Xm.jsx)(xm, {})
    }
  },
  11161: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      e: () => ym
    });
    var am = Qm(54);
    const Xm = "data-tab-swipe-ignore",
      Om = {
        [Xm]: ""
      },
      nm = 60,
      gm = 2.5,
      Ym = 700,
      cm = 24,
      Km = `input, textarea, select, [contenteditable], [${Xm}]`;

    function ym(mm, xm, Qm) {
      const Xm = (0, am.useRef)(Qm);
      Xm.current = Qm, (0, am.useEffect)((() => {
        const Qm = mm.current;
        if (!xm || null === Qm) return;
        let am = null;
        const Om = mm => {
            am = null;
            const xm = mm.touches[0];
            1 !== mm.touches.length || !(mm.target instanceof Element) || xm.clientX < cm || xm.clientX > window.innerWidth - cm || null !== mm.target.closest(Km) || (am = {
              x: xm.clientX,
              y: xm.clientY,
              time: mm.timeStamp,
              target: mm.target
            })
          },
          ym = mm => {
            const xm = am;
            if (am = null, null === xm || mm.touches.length > 0 || mm.timeStamp - xm.time > Ym) return;
            const Om = mm.changedTouches[0],
              cm = Om.clientX - xm.x,
              Km = Om.clientY - xm.y;
            Math.abs(cm) >= nm && Math.abs(cm) >= gm * Math.abs(Km) && ! function(mm, xm) {
              for (let Qm = mm; null !== Qm && Qm !== xm; Qm = Qm.parentElement)
                if (Qm.scrollWidth > Qm.clientWidth + 1) {
                  const mm = getComputedStyle(Qm).overflowX;
                  if ("auto" === mm || "scroll" === mm) return !0
                } return !1
            }(xm.target, Qm) && Xm.current(cm < 0 ? 1 : -1)
          },
          em = () => {
            am = null
          };
        return Qm.addEventListener("touchstart", Om, {
          passive: !0
        }), Qm.addEventListener("touchend", ym, {
          passive: !0
        }), Qm.addEventListener("touchcancel", em, {
          passive: !0
        }), () => {
          Qm.removeEventListener("touchstart", Om), Qm.removeEventListener("touchend", ym), Qm.removeEventListener("touchcancel", em)
        }
      }), [mm, xm])
    }
  },
  13700: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      f: () => Ym
    });
    var am = Qm(16),
      Xm = Qm(1747),
      Om = Qm(89);
    const nm = {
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

    function gm() {
      return (0, Om.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ym = new class {
      constructor(mm) {
        this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(mm, xm) {
        var Qm;
        if (!this.deps.enabled()) return;
        const am = nm[mm],
          Xm = null !== xm && void 0 !== xm ? xm : am.pattern;
        if (null === Xm) return void console.warn("No vibration pattern for", mm);
        const Om = this.deps.now();
        Om - this.lastAnyAt < 40 && am.priority < this.playingPriority || Om - (null !== (Qm = this.lastAt.get(mm)) && void 0 !== Qm ? Qm : -1 / 0) < am.minGapMs || Om < this.playingUntil && am.priority < this.playingPriority || (this.lastAt.set(mm, Om), this.lastAnyAt = Om, this.playingUntil = Om + Xm.reduce(((mm, xm) => mm + xm), 0), this.playingPriority = am.priority, this.deps.vibrate(Xm))
      }
    }({
      vibrate: mm => {
        navigator.vibrate([...mm])
      },
      now: () => performance.now(),
      enabled: () => gm() && am.e.get("isTouchScreen") && am.e.get("clientEscMenuOptions").vibration && !(0, Xm.g)()
    })
  },
  39912: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = 10
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);