export const id = 213;
export const ids = [213, 296];
export const modules = {
  42591: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => tw,
      e: () => mw,
      f: () => Yw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(5183),
      vw = xw(42611),
      Ow = xw(42630),
      Ww = xw(1567),
      Sw = xw(42597),
      Cw = xw(42626),
      Hw = xw(1446);

    function bw(ww) {
      let {
        achievementKey: dw,
        unlockedAt: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, Ww.I)(), Ow = (0, ow.k)(dw), bw = vw.h.getDefinition(dw);
      if (!Ow || !bw) return null;
      const mw = null === xw ? bw.title : `${bw.title}\n${sw("achievements:unlockedOn",{date:(0,Cw.c)(Kw.code,xw)})}`;
      return (0, Hw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: mw,
        children: (0, Hw.jsx)(Sw.c, {
          scope: Ow.scope,
          id: Ow.name,
          locked: !1
        })
      })
    }

    function mw(ww) {
      var dw;
      let {
        unlock: xw,
        onPick: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ww.I)(), ow = null === xw.achKey ? null : vw.h.getDefinition(xw.achKey);
      if (null !== xw.achKey && !ow) return null;
      const Ow = null !== xw.achKey ? (0, Hw.jsx)(bw, {
        achievementKey: xw.achKey,
        unlockedAt: xw.achUnlockedAt
      }) : (0, Hw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Kw("achievements:secretTitle"),
        children: (0, Hw.jsx)(Dw, {
          scope: xw.achScope
        })
      });
      return sw ? (0, Hw.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (dw = null === ow || void 0 === ow ? void 0 : ow.title) && void 0 !== dw ? dw : Kw("achievements:secretTitle"),
        onClick: sw,
        children: Ow
      }) : Ow
    }

    function Dw(ww) {
      let {
        scope: dw
      } = ww;
      return (0, Hw.jsx)(Sw.c, {
        scope: dw,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Yw(ww) {
      return vw.h.getKnownKeys(ww)
    }

    function tw(ww) {
      let {
        showcase: dw,
        compact: xw = !1,
        showsEmptySlots: sw = !1,
        onPick: ow
      } = ww;
      const Ww = Yw(dw);
      return (0, Hw.jsx)("div", {
        className: Kw()("AchievementShowcaseBanner", {
          Compact: xw
        }),
        children: Array.from({
          length: sw ? Ow.e : Ww.length
        }, ((ww, dw) => {
          const sw = dw < Ww.length ? Ww[dw] : null,
            Ow = null === sw ? null : vw.h.getDefinition(sw),
            Sw = (0, Hw.jsxs)(Hw.Fragment, {
              children: [null !== sw && (0, Hw.jsx)(bw, {
                achievementKey: sw,
                unlockedAt: null
              }), !xw && Ow && (0, Hw.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ow.title
              })]
            });
          return ow && null !== sw && Ow ? (0, Hw.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ow.title,
            onClick: () => {
              ow(sw)
            },
            children: Sw
          }, sw) : (0, Hw.jsx)("div", {
            className: Kw()("AchievementShowcaseSlot", {
              Empty: null === Ow
            }),
            children: Sw
          }, null !== sw && void 0 !== sw ? sw : `empty${dw}`)
        }))
      })
    }
  },
  45029: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      PlayerProfileAchievements: () => Jw,
      default: () => fw
    });
    xw(42584);
    var sw = xw(66),
      Kw = xw(42175),
      ow = xw(1567),
      vw = xw(45031),
      Ow = xw(45040),
      Ww = xw(45049),
      Sw = xw(1897),
      Cw = xw(44957),
      Hw = xw(45061),
      bw = xw(1685),
      mw = xw(42638),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        player: dw,
        own: xw,
        openOnKey: sw
      } = ww;
      const Kw = (0, mw.usePlayerAchievements)({
        ...(0, mw.getPlayerAchievementsRequest)(dw),
        achAll: !0
      });
      return (0, Dw.jsx)(tw, {
        name: dw.name,
        state: Kw,
        own: xw,
        openOnKey: sw
      })
    }

    function tw(ww) {
      let {
        name: dw,
        state: xw,
        own: sw = null,
        openOnKey: Kw = null
      } = ww;
      const {
        t: Ow
      } = (0, ow.I)(), Sw = (0, Cw.c)(), mw = "loaded" === xw.status ? xw.response : null, Yw = (0, Ww.l)(mw, sw), {
        snapshot: tw
      } = Yw, Mw = {
        claims: Yw.claims,
        saveShowcase: Yw.saveShowcase,
        rarities: Sw,
        friends: null
      };
      return (0, Dw.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Dw.jsx)(bw.d, {
          children: Ow("achievements:playerAchievements", {
            name: dw
          })
        }), tw && (0, Dw.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, Dw.jsx)(vw.e, {
            level: tw.level
          })
        }), "loading" === xw.status && (0, Dw.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === xw.status || mw && !tw) && (0, Dw.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Ow("achievements:loadFailed")
        }), tw && (0, Dw.jsx)(Hw.d, {
          snapshot: tw,
          context: Mw,
          openOnKey: Kw,
          tabsInMenuBar: !1
        })]
      })
    }
    var Mw = xw(44979),
      nw = xw(42591),
      Vw = xw(42626),
      Iw = xw(45059),
      Nw = xw(42644),
      Pw = xw(2053),
      yw = xw(45069);

    function Ew(ww) {
      let {
        claim: dw,
        onClaim: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, ow.I)(), vw = Kw.code, Ow = (0, yw.g)(dw.keys.join()), Ww = dw.keys.length, Sw = Ww > 0, Cw = (0, Vw.M)(sw, vw, dw.xp);
      let Hw = null;
      if (dw.inGames > 0) {
        const ww = {
          count: dw.inGames.toLocaleString(vw)
        };
        Hw = null === dw.inGameScope ? sw(Sw ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ww) : sw(Sw ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ww,
          game: (0, Vw.z)(sw, dw.inGameScope)
        })
      }
      return (0, Dw.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Ww > 0 && (0, Dw.jsx)(Pw.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Ow.claiming,
          onClick: () => {
            Ow.send((() => xw(dw.keys)))
          },
          children: [1 === Ww ? sw("achievements:profileClaimOne") : sw("achievements:profileClaimMany", {
            count: Ww.toLocaleString(vw)
          }), ...null === Cw ? [] : [Cw]].join(" \xb7 ")
        }), Ow.failed && (0, Dw.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: sw("achievements:claimFailed")
        }), null !== Hw && (0, Dw.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Hw
        })]
      })
    }

    function fw(ww) {
      let {
        player: dw,
        isOwnProfile: xw,
        onSettled: Kw
      } = ww;
      const ow = (0, mw.usePlayerAchievements)((0, mw.getPlayerAchievementsRequest)(dw)),
        vw = (0, sw.useRef)({
          name: dw.name,
          state: ow
        }),
        Cw = vw.current,
        Hw = "loaded" === Cw.state.status && Cw.name !== dw.name;
      ("loaded" === ow.status || "failed" === ow.status && !Hw) && (vw.current = {
        name: dw.name,
        state: ow
      });
      const bw = vw.current.state,
        tw = "loading" !== bw.status;
      return (0, sw.useEffect)((() => {
        tw && Kw()
      }), [tw, Kw]), (0, Dw.jsx)(Jw, {
        state: bw,
        isOwnProfile: xw,
        onClaim: Ow.e,
        onSeeAll: ww => {
          ! function(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Sw.NotificationProvider.showCustomPopup({
              body: (0, Dw.jsx)(Yw, {
                player: ww,
                own: dw,
                openOnKey: xw
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(dw, xw ? Ww.e : null, ww)
        }
      })
    }

    function Jw(ww) {
      var dw;
      let {
        state: xw,
        isOwnProfile: sw,
        onClaim: Kw,
        onSeeAll: vw
      } = ww;
      const {
        t: Ow
      } = (0, ow.I)(), Ww = (0, Iw.b)(), Sw = "loaded" === xw.status ? xw.response.achView : void 0;
      if (null === Sw || Sw && !(0, Nw.s)(Sw, sw)) return null;
      const Cw = "loaded" === xw.status && sw ? xw.response.achOwnClaimable : null;
      return (0, Dw.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Dw.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Ow("achievementsTab:name")
        }), "loading" === xw.status && (0, Dw.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === xw.status && (0, Dw.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ow("achievements:loadFailed")
        }), Sw && ((null !== (dw = Sw.achXp) && void 0 !== dw ? dw : 0) > 0 || (0, Nw.q)(Sw) ? (0, Dw.jsx)(pw, {
          view: Sw,
          isOwnProfile: sw,
          claim: Cw && (0, Nw.f)(Cw, Ww),
          onClaim: Kw,
          onSeeAll: vw
        }) : (0, Dw.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ow("achievements:noRecordYet")
        }))]
      })
    }

    function pw(ww) {
      var dw;
      let {
        view: xw,
        isOwnProfile: Ow,
        claim: Ww,
        onClaim: Sw,
        onSeeAll: Cw
      } = ww;
      const {
        t: Hw,
        selectedLanguage: bw
      } = (0, ow.I)(), [mw, Yw] = (0, sw.useState)(!1), tw = (0, nw.f)(xw.achShowcase), Iw = (0, Nw.m)(xw), Pw = (0, Nw.i)(Iw.length), yw = (0, Nw.c)(xw);
      return (0, Dw.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Kw.c && (0, Dw.jsx)(vw.e, {
          level: (0, Kw.j)(null !== (dw = xw.achXp) && void 0 !== dw ? dw : 0),
          totalXp: Ow ? xw.achXp : void 0
        }), Ww && (0, Dw.jsx)(Ew, {
          claim: Ww,
          onClaim: Sw
        }), (tw.length > 0 || Ow) && (0, Dw.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Dw.jsx)(nw.d, {
            showcase: tw,
            showsEmptySlots: Ow,
            onPick: Cw
          }), Ow && 0 === tw.length && (0, Dw.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Hw("achievements:showcaseHint")
          })]
        }), Iw.length > 0 && (0, Dw.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (mw ? Iw : Iw.slice(0, Pw)).map((ww => (0, Dw.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Dw.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Vw.z)(Hw, ww.achScope)
            }), (0, Dw.jsx)(Mw.e, {
              value: ww.achUnlocked,
              target: ww.achTotal,
              compact: !0
            })]
          }, ww.achScope)))
        }), Pw < Iw.length && (0, Dw.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": mw,
          onClick: () => {
            Yw(!mw)
          },
          children: mw ? Hw("achievements:showLess") : Hw("achievements:moreGames", {
            count: (Iw.length - Pw).toLocaleString(bw.code)
          })
        }), yw.length > 0 && (0, Dw.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Dw.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Hw("achievements:latest")
          }), yw.map(((ww, dw) => {
            var xw;
            return (0, Dw.jsx)(nw.e, {
              unlock: ww,
              onPick: () => {
                Cw(ww.achKey)
              }
            }, null !== (xw = ww.achKey) && void 0 !== xw ? xw : `secret${dw}`)
          }))]
        }), (0, Dw.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Cw(null)
          },
          children: Hw("achievements:seeAll")
        })]
      })
    }
  },
  42644: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw,
      f: () => Ww,
      i: () => Hw,
      m: () => Sw,
      q: () => vw,
      s: () => Ow
    });
    var sw = xw(42611),
      Kw = xw(5185),
      ow = xw(5183);

    function vw(ww) {
      return ww.achRecent.length > 0 || ww.achSets.some((ww => ww.achUnlocked > 0))
    }

    function Ow(ww, dw) {
      var xw;
      return dw || (null !== (xw = ww.achXp) && void 0 !== xw ? xw : 0) > 0 || vw(ww)
    }

    function Ww(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sw.h;
      const vw = [],
        Ow = [];
      let Ww = 0;
      for (const sw of ww) {
        const ww = xw.getDefinition(sw);
        ww && xw.givesClaimAt(sw, dw) && (xw.isClaimableIn(sw, []) ? (vw.push(sw), Ww += (0, Kw.pb)(ww)) : Ow.push((0, ow.k)(sw).scope))
      }
      if (0 === vw.length && 0 === Ow.length) return null;
      const Sw = new Set(Ow);
      return {
        keys: vw,
        xp: Ww,
        inGames: Ow.length,
        inGameScope: 1 === Sw.size ? [...Sw][0] : null
      }
    }

    function Sw(ww) {
      return ww.achSets.filter((ww => ww.achScope !== Kw.vb && ww.achUnlocked > 0)).sort(((ww, dw) => dw.achUnlocked - ww.achUnlocked || dw.achUnlocked / dw.achTotal - ww.achUnlocked / ww.achTotal))
    }
    const Cw = 4;

    function Hw(ww) {
      return ww > Cw + 1 ? Cw : ww
    }

    function bw(ww) {
      return ww.achRecent.filter((dw => null === dw.achKey || !ww.achShowcase.includes(dw.achKey)))
    }
  },
  39674: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(77),
      Ow = xw(39680),
      Ww = xw(39662),
      Sw = xw(11070),
      Cw = xw(5981),
      Hw = xw(5756),
      bw = xw(1470),
      mw = xw(39689),
      Dw = xw(1189),
      Yw = xw(5990),
      tw = xw(1446);

    function Mw(ww) {
      let {
        tabs: dw,
        value: xw,
        onChange: sw,
        ariaLabel: Mw,
        reselectable: nw,
        rowRef: Vw,
        swipeable: Iw = !1,
        dropdown: Nw = !1
      } = ww;
      const Pw = (0, ow.useRef)(null),
        yw = null !== Vw && void 0 !== Vw ? Vw : Pw,
        {
          tabs: Ew,
          body: fw,
          pageTabs: Jw
        } = (0, ow.useContext)(Ww.k);
      (0, Sw.f)(fw, Iw && null !== Ew, (ww => {
        const Kw = dw.findIndex((ww => ww.value === xw)),
          ow = dw[Kw + ww];
        void 0 !== ow && sw(ow.value)
      }));
      const pw = (0, Dw.j)(bw.l),
        Tw = dw.length > 1 && (pw || Nw || Jw),
        Uw = Jw && dw.length < 2;
      if ((0, mw.c)(yw, {
          attached: null !== Ew && !Uw
        }), (0, ow.useLayoutEffect)((() => {
          const ww = yw.current,
            dw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SegmentedToggleOptionSelected");
          ww && dw && (0, Yw.e)(ww, dw, "x")
        }), [xw, Ew, yw, Tw]), null === Ew || Uw) return null;
      const iw = dw.map((ww => ({
        value: ww.value,
        label: (0, tw.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ww.value,
          children: [(0, tw.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, tw.jsx)(Ow.d, {
              icon: ww.icon
            })
          }), (0, tw.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ww.label
          })]
        }),
        ariaLabel: ww.label
      })));
      return (0, vw.createPortal)((0, tw.jsxs)("div", {
        ref: yw,
        className: Kw()({
          MenuBarTabsDropdown: Tw,
          MenuBarTabs: !Tw
        }),
        children: [Tw && (0, tw.jsx)(Cw.c, {
          options: iw,
          value: xw,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ww => {
            sw(ww.value)
          }
        }), !Tw && (0, tw.jsx)(Hw.b, {
          options: iw,
          value: xw,
          padTabs: "2",
          ariaLabel: Mw,
          reselectable: nw,
          onChange: sw
        })]
      }), Ew)
    }
  },
  39689: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(66);

    function Kw(ww) {
      let {
        attached: dw = !0,
        onWheel: xw
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Kw = (0, sw.useRef)(xw);
      Kw.current = xw, (0, sw.useEffect)((() => {
        if (!dw) return;
        const xw = ww.current;

        function sw(ww) {
          var dw;
          null === (dw = Kw.current) || void 0 === dw || dw.call(Kw), Math.abs(ww.deltaY) <= Math.abs(ww.deltaX) || xw.scrollWidth <= xw.clientWidth || (ww.preventDefault(), xw.scrollLeft += ww.deltaY)
        }
        return xw.addEventListener("wheel", sw, {
          passive: !1
        }), () => {
          xw.removeEventListener("wheel", sw)
        }
      }), [ww, dw])
    }
  },
  39662: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      h: () => Ow,
      k: () => ow,
      l: () => Ww
    });
    var sw = xw(66),
      Kw = xw(77);
    const ow = (0, sw.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      vw = (0, sw.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Ow(ww) {
      let {
        children: dw
      } = ww;
      const xw = (0, sw.useContext)(ow).page;
      return null === xw ? null : (0, Kw.createPortal)(dw, xw)
    }

    function Ww(ww) {
      const dw = (0, sw.useContext)(vw);
      (0, sw.useLayoutEffect)((() => {
        if (ww) return dw((ww => ww + 1)), () => {
          dw((ww => ww - 1))
        }
      }), [ww, dw])
    }
  },
  39680: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow
    });
    var sw = xw(1943),
      Kw = xw(1446);

    function ow(ww) {
      let {
        icon: dw
      } = ww;
      return "string" === typeof dw ? (0, Kw.jsx)(sw.b, {
        name: dw
      }) : (0, Kw.jsx)(dw, {})
    }
  },
  11070: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => Hw
    });
    var sw = xw(66);
    const Kw = "data-tab-swipe-ignore",
      ow = {
        [Kw]: ""
      },
      vw = 60,
      Ow = 2.5,
      Ww = 700,
      Sw = 24,
      Cw = `input, textarea, select, [contenteditable], [${Kw}]`;

    function Hw(ww, dw, xw) {
      const Kw = (0, sw.useRef)(xw);
      Kw.current = xw, (0, sw.useEffect)((() => {
        const xw = ww.current;
        if (!dw || null === xw) return;
        let sw = null;
        const ow = ww => {
            sw = null;
            const dw = ww.touches[0];
            1 !== ww.touches.length || !(ww.target instanceof Element) || dw.clientX < Sw || dw.clientX > window.innerWidth - Sw || null !== ww.target.closest(Cw) || (sw = {
              x: dw.clientX,
              y: dw.clientY,
              time: ww.timeStamp,
              target: ww.target
            })
          },
          Hw = ww => {
            const dw = sw;
            if (sw = null, null === dw || ww.touches.length > 0 || ww.timeStamp - dw.time > Ww) return;
            const ow = ww.changedTouches[0],
              Sw = ow.clientX - dw.x,
              Cw = ow.clientY - dw.y;
            Math.abs(Sw) >= vw && Math.abs(Sw) >= Ow * Math.abs(Cw) && ! function(ww, dw) {
              for (let xw = ww; null !== xw && xw !== dw; xw = xw.parentElement)
                if (xw.scrollWidth > xw.clientWidth + 1) {
                  const ww = getComputedStyle(xw).overflowX;
                  if ("auto" === ww || "scroll" === ww) return !0
                } return !1
            }(dw.target, xw) && Kw.current(Sw < 0 ? 1 : -1)
          },
          bw = () => {
            sw = null
          };
        return xw.addEventListener("touchstart", ow, {
          passive: !0
        }), xw.addEventListener("touchend", Hw, {
          passive: !0
        }), xw.addEventListener("touchcancel", bw, {
          passive: !0
        }), () => {
          xw.removeEventListener("touchstart", ow), xw.removeEventListener("touchend", Hw), xw.removeEventListener("touchcancel", bw)
        }
      }), [ww, dw])
    }
  },
  13685: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      h: () => Ww
    });
    var sw = xw(14),
      Kw = xw(1847),
      ow = xw(106);
    const vw = {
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

    function Ow() {
      return (0, ow.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ww = new class {
      constructor(ww) {
        this.deps = ww, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ww, dw) {
        var xw;
        if (!this.deps.enabled()) return;
        const sw = vw[ww],
          Kw = null !== dw && void 0 !== dw ? dw : sw.pattern;
        if (null === Kw) return void console.warn("No vibration pattern for", ww);
        const ow = this.deps.now();
        ow - this.lastAnyAt < 40 && sw.priority < this.playingPriority || ow - (null !== (xw = this.lastAt.get(ww)) && void 0 !== xw ? xw : -1 / 0) < sw.minGapMs || ow < this.playingUntil && sw.priority < this.playingPriority || (this.lastAt.set(ww, ow), this.lastAnyAt = ow, this.playingUntil = ow + Kw.reduce(((ww, dw) => ww + dw), 0), this.playingPriority = sw.priority, this.deps.vibrate(Kw))
      }
    }({
      vibrate: ww => {
        navigator.vibrate([...ww])
      },
      now: () => performance.now(),
      enabled: () => Ow() && sw.c.get("isTouchScreen") && sw.c.get("clientEscMenuOptions").vibration && !(0, Kw.f)()
    })
  },
  40047: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = 10
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);