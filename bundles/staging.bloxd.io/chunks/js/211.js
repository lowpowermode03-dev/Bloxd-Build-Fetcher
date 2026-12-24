export const id = 211;
export const ids = [211, 293];
export const modules = {
  42026: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Qi,
      f: () => Di,
      i: () => Xi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(4724),
      mi = Ui(42039),
      li = Ui(42062),
      Gi = Ui(1470),
      Ii = Ui(42034),
      vi = Ui(42056),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        achievementKey: ui,
        unlockedAt: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, Gi.H)(), li = (0, Wi.k)(ui), Pi = mi.g.getDefinition(ui);
      if (!li || !Pi) return null;
      const Di = null === Ui ? Pi.title : `${Pi.title}\n${ei("achievements:unlockedOn",{date:(0,vi.e)(Ri.code,Ui)})}`;
      return (0, Si.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Di,
        children: (0, Si.jsx)(Ii.c, {
          scope: li.scope,
          id: li.name,
          locked: !1
        })
      })
    }

    function Di(ii) {
      var ui;
      let {
        unlock: Ui,
        onPick: ei
      } = ii;
      const {
        t: Ri
      } = (0, Gi.H)(), Wi = null === Ui.achKey ? null : mi.g.getDefinition(Ui.achKey);
      if (null !== Ui.achKey && !Wi) return null;
      const li = null !== Ui.achKey ? (0, Si.jsx)(Pi, {
        achievementKey: Ui.achKey,
        unlockedAt: Ui.achUnlockedAt
      }) : (0, Si.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ri("achievements:secretTitle"),
        children: (0, Si.jsx)(Zi, {
          scope: Ui.achScope
        })
      });
      return ei ? (0, Si.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.title) && void 0 !== ui ? ui : Ri("achievements:secretTitle"),
        onClick: ei,
        children: li
      }) : li
    }

    function Zi(ii) {
      let {
        scope: ui
      } = ii;
      return (0, Si.jsx)(Ii.c, {
        scope: ui,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Xi(ii) {
      return mi.g.getKnownKeys(ii)
    }

    function Qi(ii) {
      let {
        showcase: ui,
        compact: Ui = !1,
        showsEmptySlots: ei = !1,
        onPick: Wi
      } = ii;
      const Gi = Xi(ui);
      return (0, Si.jsx)("div", {
        className: Ri()("AchievementShowcaseBanner", {
          Compact: Ui
        }),
        children: Array.from({
          length: ei ? li.e : Gi.length
        }, ((ii, ui) => {
          const ei = ui < Gi.length ? Gi[ui] : null,
            li = null === ei ? null : mi.g.getDefinition(ei),
            Ii = (0, Si.jsxs)(Si.Fragment, {
              children: [null !== ei && (0, Si.jsx)(Pi, {
                achievementKey: ei,
                unlockedAt: null
              }), !Ui && li && (0, Si.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: li.title
              })]
            });
          return Wi && null !== ei && li ? (0, Si.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": li.title,
            onClick: () => {
              Wi(ei)
            },
            children: Ii
          }, ei) : (0, Si.jsx)("div", {
            className: Ri()("AchievementShowcaseSlot", {
              Empty: null === li
            }),
            children: Ii
          }, null !== ei && void 0 !== ei ? ei : `empty${ui}`)
        }))
      })
    }
  },
  44446: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      PlayerProfileAchievements: () => ri,
      default: () => gi
    });
    Ui(42023);
    var ei = Ui(80),
      Ri = Ui(41650),
      Wi = Ui(1470),
      mi = Ui(44448),
      li = Ui(44454),
      Gi = Ui(44463),
      Ii = Ui(1803),
      vi = Ui(44376),
      Si = Ui(44484),
      Pi = Ui(1590),
      Di = Ui(42068),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        player: ui,
        own: Ui,
        openOnKey: ei
      } = ii;
      const Ri = (0, Di.usePlayerAchievements)({
        ...(0, Di.getPlayerAchievementsRequest)(ui),
        achAll: !0
      });
      return (0, Zi.jsx)(Qi, {
        name: ui.name,
        state: Ri,
        own: Ui,
        openOnKey: ei
      })
    }

    function Qi(ii) {
      let {
        name: ui,
        state: Ui,
        own: ei = null,
        openOnKey: Ri = null
      } = ii;
      const {
        t: li
      } = (0, Wi.H)(), Ii = (0, vi.e)(), Di = "loaded" === Ui.status ? Ui.response : null, Xi = (0, Gi.e)(Di, ei), {
        snapshot: Qi
      } = Xi, zi = {
        claims: Xi.claims,
        saveShowcase: Xi.saveShowcase,
        rarities: Ii,
        friends: null
      };
      return (0, Zi.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Zi.jsx)(Pi.c, {
          children: li("achievements:playerAchievements", {
            name: ui
          })
        }), Qi && (0, Zi.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, Zi.jsx)(mi.c, {
            level: Qi.level
          })
        }), "loading" === Ui.status && (0, Zi.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Ui.status || Di && !Qi) && (0, Zi.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: li("achievements:loadFailed")
        }), Qi && (0, Zi.jsx)(Si.c, {
          snapshot: Qi,
          context: zi,
          openOnKey: Ri,
          tabsInMenuBar: !1
        })]
      })
    }
    var zi = Ui(44399),
      Yi = Ui(42026),
      di = Ui(42056),
      si = Ui(44481),
      Oi = Ui(42074),
      ti = Ui(1939),
      Ti = Ui(44496);

    function qi(ii) {
      let {
        claim: ui,
        onClaim: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, Wi.H)(), mi = Ri.code, li = (0, Ti.f)(ui.keys.join()), Gi = ui.keys.length, Ii = Gi > 0, vi = (0, di.S)(ei, mi, ui.xp);
      let Si = null;
      if (ui.inGames > 0) {
        const ii = {
          count: ui.inGames.toLocaleString(mi)
        };
        Si = null === ui.inGameScope ? ei(Ii ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ii) : ei(Ii ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ii,
          game: (0, di.B)(ei, ui.inGameScope)
        })
      }
      return (0, Zi.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Gi > 0 && (0, Zi.jsx)(ti.j, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: li.claiming,
          onClick: () => {
            li.send((() => Ui(ui.keys)))
          },
          children: [1 === Gi ? ei("achievements:profileClaimOne") : ei("achievements:profileClaimMany", {
            count: Gi.toLocaleString(mi)
          }), ...null === vi ? [] : [vi]].join(" \xb7 ")
        }), li.failed && (0, Zi.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: ei("achievements:claimFailed")
        }), null !== Si && (0, Zi.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Si
        })]
      })
    }

    function gi(ii) {
      let {
        player: ui,
        isOwnProfile: Ui
      } = ii;
      const ei = (0, Di.usePlayerAchievements)((0, Di.getPlayerAchievementsRequest)(ui));
      return (0, Zi.jsx)(ri, {
        state: ei,
        isOwnProfile: Ui,
        onClaim: li.c,
        onSeeAll: ii => {
          ! function(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Ii.NotificationProvider.showCustomPopup({
              body: (0, Zi.jsx)(Xi, {
                player: ii,
                own: ui,
                openOnKey: Ui
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(ui, Ui ? Gi.b : null, ii)
        }
      })
    }

    function ri(ii) {
      var ui;
      let {
        state: Ui,
        isOwnProfile: ei,
        onClaim: Ri,
        onSeeAll: mi
      } = ii;
      const {
        t: li
      } = (0, Wi.H)(), Gi = (0, si.d)(), Ii = "loaded" === Ui.status ? Ui.response.achView : void 0;
      if (null === Ii || Ii && !(0, Oi.l)(Ii, ei)) return null;
      const vi = "loaded" === Ui.status && ei ? Ui.response.achOwnClaimable : null;
      return (0, Zi.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Zi.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: li("achievements:tab")
        }), "loading" === Ui.status && (0, Zi.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Ui.status && (0, Zi.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: li("achievements:loadFailed")
        }), Ii && ((null !== (ui = Ii.achXp) && void 0 !== ui ? ui : 0) > 0 || (0, Oi.j)(Ii) ? (0, Zi.jsx)(ki, {
          view: Ii,
          isOwnProfile: ei,
          claim: vi && (0, Oi.e)(vi, Gi),
          onClaim: Ri,
          onSeeAll: mi
        }) : (0, Zi.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: li("achievements:noRecordYet")
        }))]
      })
    }

    function ki(ii) {
      var ui;
      let {
        view: Ui,
        isOwnProfile: li,
        claim: Gi,
        onClaim: Ii,
        onSeeAll: vi
      } = ii;
      const {
        t: Si,
        selectedLanguage: Pi
      } = (0, Wi.H)(), [Di, Xi] = (0, ei.useState)(!1), Qi = (0, Yi.i)(Ui.achShowcase), si = (0, Oi.g)(Ui), ti = (0, Oi.f)(si.length), Ti = (0, Oi.b)(Ui);
      return (0, Zi.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Ri.b && (0, Zi.jsx)(mi.c, {
          level: (0, Ri.l)(null !== (ui = Ui.achXp) && void 0 !== ui ? ui : 0),
          totalXp: li ? Ui.achXp : void 0
        }), Gi && (0, Zi.jsx)(qi, {
          claim: Gi,
          onClaim: Ii
        }), (Qi.length > 0 || li) && (0, Zi.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Zi.jsx)(Yi.b, {
            showcase: Qi,
            showsEmptySlots: li,
            onPick: vi
          }), li && 0 === Qi.length && (0, Zi.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Si("achievements:showcaseHint")
          })]
        }), si.length > 0 && (0, Zi.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Di ? si : si.slice(0, ti)).map((ii => (0, Zi.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Zi.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, di.B)(Si, ii.achScope)
            }), (0, Zi.jsx)(zi.d, {
              value: ii.achUnlocked,
              target: ii.achTotal,
              compact: !0
            })]
          }, ii.achScope)))
        }), ti < si.length && (0, Zi.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Di,
          onClick: () => {
            Xi(!Di)
          },
          children: Di ? Si("achievements:showLess") : Si("achievements:moreGames", {
            count: (si.length - ti).toLocaleString(Pi.code)
          })
        }), Ti.length > 0 && (0, Zi.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Zi.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Si("achievements:latest")
          }), Ti.map(((ii, ui) => {
            var Ui;
            return (0, Zi.jsx)(Yi.f, {
              unlock: ii,
              onPick: () => {
                vi(ii.achKey)
              }
            }, null !== (Ui = ii.achKey) && void 0 !== Ui ? Ui : `secret${ui}`)
          }))]
        }), (0, Zi.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            vi(null)
          },
          children: Si("achievements:seeAll")
        })]
      })
    }
  },
  42074: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      e: () => Gi,
      f: () => Si,
      g: () => Ii,
      j: () => mi,
      l: () => li
    });
    var ei = Ui(42039),
      Ri = Ui(4729),
      Wi = Ui(4724);

    function mi(ii) {
      return ii.achRecent.length > 0 || ii.achSets.some((ii => ii.achUnlocked > 0))
    }

    function li(ii, ui) {
      var Ui;
      return ui || (null !== (Ui = ii.achXp) && void 0 !== Ui ? Ui : 0) > 0 || mi(ii)
    }

    function Gi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei.g;
      const mi = [],
        li = [];
      let Gi = 0;
      for (const ei of ii) {
        const ii = Ui.getDefinition(ei);
        ii && Ui.givesClaimAt(ei, ui) && (Ui.isClaimableIn(ei, []) ? (mi.push(ei), Gi += (0, Ri.fb)(ii)) : li.push((0, Wi.k)(ei).scope))
      }
      if (0 === mi.length && 0 === li.length) return null;
      const Ii = new Set(li);
      return {
        keys: mi,
        xp: Gi,
        inGames: li.length,
        inGameScope: 1 === Ii.size ? [...Ii][0] : null
      }
    }

    function Ii(ii) {
      return ii.achSets.filter((ii => ii.achScope !== Ri.mb && ii.achUnlocked > 0)).sort(((ii, ui) => ui.achUnlocked - ii.achUnlocked || ui.achUnlocked / ui.achTotal - ii.achUnlocked / ii.achTotal))
    }
    const vi = 4;

    function Si(ii) {
      return ii > vi + 1 ? vi : ii
    }

    function Pi(ii) {
      return ii.achRecent.filter((ui => null === ui.achKey || !ii.achShowcase.includes(ui.achKey)))
    }
  },
  39098: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(96),
      li = Ui(39107),
      Gi = Ui(39089),
      Ii = Ui(10719),
      vi = Ui(5583),
      Si = Ui(5328),
      Pi = Ui(1390),
      Di = Ui(39110),
      Zi = Ui(1148),
      Xi = Ui(5591),
      Qi = Ui(1366);

    function zi(ii) {
      let {
        tabs: ui,
        value: Ui,
        onChange: ei,
        ariaLabel: zi,
        reselectable: Yi,
        rowRef: di,
        swipeable: si = !1,
        dropdown: Oi = !1
      } = ii;
      const ti = (0, Wi.useRef)(null),
        Ti = null !== di && void 0 !== di ? di : ti,
        {
          tabs: qi,
          body: gi,
          pageTabs: ri
        } = (0, Wi.useContext)(Gi.h);
      (0, Ii.f)(gi, si && null !== qi, (ii => {
        const Ri = ui.findIndex((ii => ii.value === Ui)),
          Wi = ui[Ri + ii];
        void 0 !== Wi && ei(Wi.value)
      }));
      const ki = (0, Zi.n)(Pi.v),
        ji = ui.length > 1 && (ki || Oi || ri),
        ni = ri && ui.length < 2;
      if ((0, Di.e)(Ti, {
          attached: null !== qi && !ni
        }), (0, Wi.useLayoutEffect)((() => {
          const ii = Ti.current,
            ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".SegmentedToggleOptionSelected");
          ii && ui && (0, Xi.c)(ii, ui, "x")
        }), [Ui, qi, Ti, ji]), null === qi || ni) return null;
      const Vi = ui.map((ii => ({
        value: ii.value,
        label: (0, Qi.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ii.value,
          children: [(0, Qi.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Qi.jsx)(li.b, {
              icon: ii.icon
            })
          }), (0, Qi.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ii.label
          })]
        }),
        ariaLabel: ii.label
      })));
      return (0, mi.createPortal)((0, Qi.jsxs)("div", {
        ref: Ti,
        className: Ri()({
          MenuBarTabsDropdown: ji,
          MenuBarTabs: !ji
        }),
        children: [ji && (0, Qi.jsx)(vi.e, {
          options: Vi,
          value: Ui,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ii => {
            ei(ii.value)
          }
        }), !ji && (0, Qi.jsx)(Si.e, {
          options: Vi,
          value: Ui,
          padTabs: "2",
          ariaLabel: zi,
          reselectable: Yi,
          onChange: ei
        })]
      }), qi)
    }
  },
  39110: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii) {
      let {
        attached: ui = !0,
        onWheel: Ui
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ri = (0, ei.useRef)(Ui);
      Ri.current = Ui, (0, ei.useEffect)((() => {
        if (!ui) return;
        const Ui = ii.current;

        function ei(ii) {
          var ui;
          null === (ui = Ri.current) || void 0 === ui || ui.call(Ri), Math.abs(ii.deltaY) <= Math.abs(ii.deltaX) || Ui.scrollWidth <= Ui.clientWidth || (ii.preventDefault(), Ui.scrollLeft += ii.deltaY)
        }
        return Ui.addEventListener("wheel", ei, {
          passive: !1
        }), () => {
          Ui.removeEventListener("wheel", ei)
        }
      }), [ii, ui])
    }
  },
  39089: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => li,
      h: () => Wi,
      l: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(96);
    const Wi = (0, ei.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      mi = (0, ei.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function li(ii) {
      let {
        children: ui
      } = ii;
      const Ui = (0, ei.useContext)(Wi).page;
      return null === Ui ? null : (0, Ri.createPortal)(ui, Ui)
    }

    function Gi(ii) {
      const ui = (0, ei.useContext)(mi);
      (0, ei.useLayoutEffect)((() => {
        if (ii) return ui((ii => ii + 1)), () => {
          ui((ii => ii - 1))
        }
      }), [ii, ui])
    }
  },
  39107: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi
    });
    var ei = Ui(1845),
      Ri = Ui(1366);

    function Wi(ii) {
      let {
        icon: ui
      } = ii;
      return "string" === typeof ui ? (0, Ri.jsx)(ei.e, {
        name: ui
      }) : (0, Ri.jsx)(ui, {})
    }
  },
  10719: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      f: () => Si
    });
    var ei = Ui(80);
    const Ri = "data-tab-swipe-ignore",
      Wi = {
        [Ri]: ""
      },
      mi = 60,
      li = 2.5,
      Gi = 700,
      Ii = 24,
      vi = `input, textarea, select, [contenteditable], [${Ri}]`;

    function Si(ii, ui, Ui) {
      const Ri = (0, ei.useRef)(Ui);
      Ri.current = Ui, (0, ei.useEffect)((() => {
        const Ui = ii.current;
        if (!ui || null === Ui) return;
        let ei = null;
        const Wi = ii => {
            ei = null;
            const ui = ii.touches[0];
            1 !== ii.touches.length || !(ii.target instanceof Element) || ui.clientX < Ii || ui.clientX > window.innerWidth - Ii || null !== ii.target.closest(vi) || (ei = {
              x: ui.clientX,
              y: ui.clientY,
              time: ii.timeStamp,
              target: ii.target
            })
          },
          Si = ii => {
            const ui = ei;
            if (ei = null, null === ui || ii.touches.length > 0 || ii.timeStamp - ui.time > Gi) return;
            const Wi = ii.changedTouches[0],
              Ii = Wi.clientX - ui.x,
              vi = Wi.clientY - ui.y;
            Math.abs(Ii) >= mi && Math.abs(Ii) >= li * Math.abs(vi) && ! function(ii, ui) {
              for (let Ui = ii; null !== Ui && Ui !== ui; Ui = Ui.parentElement)
                if (Ui.scrollWidth > Ui.clientWidth + 1) {
                  const ii = getComputedStyle(Ui).overflowX;
                  if ("auto" === ii || "scroll" === ii) return !0
                } return !1
            }(ui.target, Ui) && Ri.current(Ii < 0 ? 1 : -1)
          },
          Pi = () => {
            ei = null
          };
        return Ui.addEventListener("touchstart", Wi, {
          passive: !0
        }), Ui.addEventListener("touchend", Si, {
          passive: !0
        }), Ui.addEventListener("touchcancel", Pi, {
          passive: !0
        }), () => {
          Ui.removeEventListener("touchstart", Wi), Ui.removeEventListener("touchend", Si), Ui.removeEventListener("touchcancel", Pi)
        }
      }), [ii, ui])
    }
  },
  13405: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      h: () => Gi
    });
    var ei = Ui(22),
      Ri = Ui(1771),
      Wi = Ui(121);
    const mi = {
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

    function li() {
      return (0, Wi.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gi = new class {
      constructor(ii) {
        this.deps = ii, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ii, ui) {
        var Ui;
        if (!this.deps.enabled()) return;
        const ei = mi[ii],
          Ri = null !== ui && void 0 !== ui ? ui : ei.pattern;
        if (null === Ri) return void console.warn("No vibration pattern for", ii);
        const Wi = this.deps.now();
        Wi - this.lastAnyAt < 40 && ei.priority < this.playingPriority || Wi - (null !== (Ui = this.lastAt.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < ei.minGapMs || Wi < this.playingUntil && ei.priority < this.playingPriority || (this.lastAt.set(ii, Wi), this.lastAnyAt = Wi, this.playingUntil = Wi + Ri.reduce(((ii, ui) => ii + ui), 0), this.playingPriority = ei.priority, this.deps.vibrate(Ri))
      }
    }({
      vibrate: ii => {
        navigator.vibrate([...ii])
      },
      now: () => performance.now(),
      enabled: () => li() && ei.c.get("isTouchScreen") && ei.c.get("clientEscMenuOptions").vibration && !(0, Ri.d)()
    })
  },
  39455: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = 10
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);