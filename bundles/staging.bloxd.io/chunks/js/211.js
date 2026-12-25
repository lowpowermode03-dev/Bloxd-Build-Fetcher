export const id = 211;
export const ids = [211, 293];
export const modules = {
  42099: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Wt,
      h: () => Ut,
      i: () => it
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(4607),
      gt = Bt(42123),
      Lt = Bt(42143),
      Yt = Bt(1452),
      Dt = Bt(42105),
      dt = Bt(42139),
      xt = Bt(1338);

    function nt(tt) {
      let {
        achievementKey: rt,
        unlockedAt: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, Yt.B)(), Lt = (0, Nt.l)(rt), nt = gt.d.getDefinition(rt);
      if (!Lt || !nt) return null;
      const Ut = null === Bt ? nt.title : `${nt.title}\n${kt("achievements:unlockedOn",{date:(0,dt.c)(St.code,Bt)})}`;
      return (0, xt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ut,
        children: (0, xt.jsx)(Dt.c, {
          scope: Lt.scope,
          id: Lt.name,
          locked: !1
        })
      })
    }

    function Ut(tt) {
      var rt;
      let {
        unlock: Bt,
        onPick: kt
      } = tt;
      const {
        t: St
      } = (0, Yt.B)(), Nt = null === Bt.achKey ? null : gt.d.getDefinition(Bt.achKey);
      if (null !== Bt.achKey && !Nt) return null;
      const Lt = null !== Bt.achKey ? (0, xt.jsx)(nt, {
        achievementKey: Bt.achKey,
        unlockedAt: Bt.achUnlockedAt
      }) : (0, xt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: St("achievements:secretTitle"),
        children: (0, xt.jsx)(Mt, {
          scope: Bt.achScope
        })
      });
      return kt ? (0, xt.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.title) && void 0 !== rt ? rt : St("achievements:secretTitle"),
        onClick: kt,
        children: Lt
      }) : Lt
    }

    function Mt(tt) {
      let {
        scope: rt
      } = tt;
      return (0, xt.jsx)(Dt.c, {
        scope: rt,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function it(tt) {
      return gt.d.getKnownKeys(tt)
    }

    function Wt(tt) {
      let {
        showcase: rt,
        compact: Bt = !1,
        showsEmptySlots: kt = !1,
        onPick: Nt
      } = tt;
      const Yt = it(rt);
      return (0, xt.jsx)("div", {
        className: St()("AchievementShowcaseBanner", {
          Compact: Bt
        }),
        children: Array.from({
          length: kt ? Lt.e : Yt.length
        }, ((tt, rt) => {
          const kt = rt < Yt.length ? Yt[rt] : null,
            Lt = null === kt ? null : gt.d.getDefinition(kt),
            Dt = (0, xt.jsxs)(xt.Fragment, {
              children: [null !== kt && (0, xt.jsx)(nt, {
                achievementKey: kt,
                unlockedAt: null
              }), !Bt && Lt && (0, xt.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Lt.title
              })]
            });
          return Nt && null !== kt && Lt ? (0, xt.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Lt.title,
            onClick: () => {
              Nt(kt)
            },
            children: Dt
          }, kt) : (0, xt.jsx)("div", {
            className: St()("AchievementShowcaseSlot", {
              Empty: null === Lt
            }),
            children: Dt
          }, null !== kt && void 0 !== kt ? kt : `empty${rt}`)
        }))
      })
    }
  },
  44491: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      PlayerProfileAchievements: () => Pt,
      default: () => jt
    });
    Bt(42091);
    var kt = Bt(69),
      St = Bt(41701),
      Nt = Bt(1452),
      gt = Bt(44498),
      Lt = Bt(44502),
      Yt = Bt(44506),
      Dt = Bt(1781),
      dt = Bt(44422),
      xt = Bt(44521),
      nt = Bt(1577),
      Ut = Bt(42152),
      Mt = Bt(1338);

    function it(tt) {
      let {
        player: rt,
        own: Bt,
        openOnKey: kt
      } = tt;
      const St = (0, Ut.usePlayerAchievements)({
        ...(0, Ut.getPlayerAchievementsRequest)(rt),
        achAll: !0
      });
      return (0, Mt.jsx)(Wt, {
        name: rt.name,
        state: St,
        own: Bt,
        openOnKey: kt
      })
    }

    function Wt(tt) {
      let {
        name: rt,
        state: Bt,
        own: kt = null,
        openOnKey: St = null
      } = tt;
      const {
        t: Lt
      } = (0, Nt.B)(), Dt = (0, dt.d)(), Ut = "loaded" === Bt.status ? Bt.response : null, it = (0, Yt.g)(Ut, kt), {
        snapshot: Wt
      } = it, ft = {
        claims: it.claims,
        saveShowcase: it.saveShowcase,
        rarities: Dt,
        friends: null
      };
      return (0, Mt.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Mt.jsx)(nt.e, {
          children: Lt("achievements:playerAchievements", {
            name: rt
          })
        }), Wt && (0, Mt.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, Mt.jsx)(gt.b, {
            level: Wt.level
          })
        }), "loading" === Bt.status && (0, Mt.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Bt.status || Ut && !Wt) && (0, Mt.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Lt("achievements:loadFailed")
        }), Wt && (0, Mt.jsx)(xt.b, {
          snapshot: Wt,
          context: ft,
          openOnKey: St,
          tabsInMenuBar: !1
        })]
      })
    }
    var ft = Bt(44447),
      Kt = Bt(42099),
      Zt = Bt(42139),
      Xt = Bt(44513),
      Qt = Bt(42157),
      wt = Bt(1902),
      ht = Bt(44532);

    function Ot(tt) {
      let {
        claim: rt,
        onClaim: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, Nt.B)(), gt = St.code, Lt = (0, ht.j)(rt.keys.join()), Yt = rt.keys.length, Dt = Yt > 0, dt = (0, Zt.M)(kt, gt, rt.xp);
      let xt = null;
      if (rt.inGames > 0) {
        const tt = {
          count: rt.inGames.toLocaleString(gt)
        };
        xt = null === rt.inGameScope ? kt(Dt ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", tt) : kt(Dt ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...tt,
          game: (0, Zt.t)(kt, rt.inGameScope)
        })
      }
      return (0, Mt.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Yt > 0 && (0, Mt.jsx)(wt.l, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Lt.claiming,
          onClick: () => {
            Lt.send((() => Bt(rt.keys)))
          },
          children: [1 === Yt ? kt("achievements:profileClaimOne") : kt("achievements:profileClaimMany", {
            count: Yt.toLocaleString(gt)
          }), ...null === dt ? [] : [dt]].join(" \xb7 ")
        }), Lt.failed && (0, Mt.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: kt("achievements:claimFailed")
        }), null !== xt && (0, Mt.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: xt
        })]
      })
    }

    function jt(tt) {
      let {
        player: rt,
        isOwnProfile: Bt
      } = tt;
      const kt = (0, Ut.usePlayerAchievements)((0, Ut.getPlayerAchievementsRequest)(rt));
      return (0, Mt.jsx)(Pt, {
        state: kt,
        isOwnProfile: Bt,
        onClaim: Lt.d,
        onSeeAll: tt => {
          ! function(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Dt.NotificationProvider.showCustomPopup({
              body: (0, Mt.jsx)(it, {
                player: tt,
                own: rt,
                openOnKey: Bt
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(rt, Bt ? Yt.c : null, tt)
        }
      })
    }

    function Pt(tt) {
      var rt;
      let {
        state: Bt,
        isOwnProfile: kt,
        onClaim: St,
        onSeeAll: gt
      } = tt;
      const {
        t: Lt
      } = (0, Nt.B)(), Yt = (0, Xt.b)(), Dt = "loaded" === Bt.status ? Bt.response.achView : void 0;
      if (null === Dt || Dt && !(0, Qt.n)(Dt, kt)) return null;
      const dt = "loaded" === Bt.status && kt ? Bt.response.achOwnClaimable : null;
      return (0, Mt.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Mt.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Lt("achievements:tab")
        }), "loading" === Bt.status && (0, Mt.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Bt.status && (0, Mt.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Lt("achievements:loadFailed")
        }), Dt && ((null !== (rt = Dt.achXp) && void 0 !== rt ? rt : 0) > 0 || (0, Qt.k)(Dt) ? (0, Mt.jsx)(ct, {
          view: Dt,
          isOwnProfile: kt,
          claim: dt && (0, Qt.d)(dt, Yt),
          onClaim: St,
          onSeeAll: gt
        }) : (0, Mt.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Lt("achievements:noRecordYet")
        }))]
      })
    }

    function ct(tt) {
      var rt;
      let {
        view: Bt,
        isOwnProfile: Lt,
        claim: Yt,
        onClaim: Dt,
        onSeeAll: dt
      } = tt;
      const {
        t: xt,
        selectedLanguage: nt
      } = (0, Nt.B)(), [Ut, it] = (0, kt.useState)(!1), Wt = (0, Kt.i)(Bt.achShowcase), Xt = (0, Qt.h)(Bt), wt = (0, Qt.g)(Xt.length), ht = (0, Qt.b)(Bt);
      return (0, Mt.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [St.b && (0, Mt.jsx)(gt.b, {
          level: (0, St.m)(null !== (rt = Bt.achXp) && void 0 !== rt ? rt : 0),
          totalXp: Lt ? Bt.achXp : void 0
        }), Yt && (0, Mt.jsx)(Ot, {
          claim: Yt,
          onClaim: Dt
        }), (Wt.length > 0 || Lt) && (0, Mt.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Mt.jsx)(Kt.d, {
            showcase: Wt,
            showsEmptySlots: Lt,
            onPick: dt
          }), Lt && 0 === Wt.length && (0, Mt.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: xt("achievements:showcaseHint")
          })]
        }), Xt.length > 0 && (0, Mt.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Ut ? Xt : Xt.slice(0, wt)).map((tt => (0, Mt.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Mt.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Zt.t)(xt, tt.achScope)
            }), (0, Mt.jsx)(ft.c, {
              value: tt.achUnlocked,
              target: tt.achTotal,
              compact: !0
            })]
          }, tt.achScope)))
        }), wt < Xt.length && (0, Mt.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Ut,
          onClick: () => {
            it(!Ut)
          },
          children: Ut ? xt("achievements:showLess") : xt("achievements:moreGames", {
            count: (Xt.length - wt).toLocaleString(nt.code)
          })
        }), ht.length > 0 && (0, Mt.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Mt.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: xt("achievements:latest")
          }), ht.map(((tt, rt) => {
            var Bt;
            return (0, Mt.jsx)(Kt.h, {
              unlock: tt,
              onPick: () => {
                dt(tt.achKey)
              }
            }, null !== (Bt = tt.achKey) && void 0 !== Bt ? Bt : `secret${rt}`)
          }))]
        }), (0, Mt.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            dt(null)
          },
          children: xt("achievements:seeAll")
        })]
      })
    }
  },
  42157: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      d: () => Yt,
      g: () => xt,
      h: () => Dt,
      k: () => gt,
      n: () => Lt
    });
    var kt = Bt(42123),
      St = Bt(4610),
      Nt = Bt(4607);

    function gt(tt) {
      return tt.achRecent.length > 0 || tt.achSets.some((tt => tt.achUnlocked > 0))
    }

    function Lt(tt, rt) {
      var Bt;
      return rt || (null !== (Bt = tt.achXp) && void 0 !== Bt ? Bt : 0) > 0 || gt(tt)
    }

    function Yt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt.d;
      const gt = [],
        Lt = [];
      let Yt = 0;
      for (const kt of tt) {
        const tt = Bt.getDefinition(kt);
        tt && Bt.givesClaimAt(kt, rt) && (Bt.isClaimableIn(kt, []) ? (gt.push(kt), Yt += (0, St.Z)(tt)) : Lt.push((0, Nt.l)(kt).scope))
      }
      if (0 === gt.length && 0 === Lt.length) return null;
      const Dt = new Set(Lt);
      return {
        keys: gt,
        xp: Yt,
        inGames: Lt.length,
        inGameScope: 1 === Dt.size ? [...Dt][0] : null
      }
    }

    function Dt(tt) {
      return tt.achSets.filter((tt => tt.achScope !== St.db && tt.achUnlocked > 0)).sort(((tt, rt) => rt.achUnlocked - tt.achUnlocked || rt.achUnlocked / rt.achTotal - tt.achUnlocked / tt.achTotal))
    }
    const dt = 4;

    function xt(tt) {
      return tt > dt + 1 ? dt : tt
    }

    function nt(tt) {
      return tt.achRecent.filter((rt => null === rt.achKey || !tt.achShowcase.includes(rt.achKey)))
    }
  },
  39160: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(91),
      Lt = Bt(39169),
      Yt = Bt(39149),
      Dt = Bt(10700),
      dt = Bt(5453),
      xt = Bt(5200),
      nt = Bt(1357),
      Ut = Bt(39177),
      Mt = Bt(1117),
      it = Bt(5468),
      Wt = Bt(1338);

    function ft(tt) {
      let {
        tabs: rt,
        value: Bt,
        onChange: kt,
        ariaLabel: ft,
        reselectable: Kt,
        rowRef: Zt,
        swipeable: Xt = !1,
        dropdown: Qt = !1
      } = tt;
      const wt = (0, Nt.useRef)(null),
        ht = null !== Zt && void 0 !== Zt ? Zt : wt,
        {
          tabs: Ot,
          body: jt,
          pageTabs: Pt
        } = (0, Nt.useContext)(Yt.k);
      (0, Dt.d)(jt, Xt && null !== Ot, (tt => {
        const St = rt.findIndex((tt => tt.value === Bt)),
          Nt = rt[St + tt];
        void 0 !== Nt && kt(Nt.value)
      }));
      const ct = (0, Mt.n)(nt.v),
        bt = rt.length > 1 && (ct || Qt || Pt),
        mt = Pt && rt.length < 2;
      if ((0, Ut.c)(ht, {
          attached: null !== Ot && !mt
        }), (0, Nt.useLayoutEffect)((() => {
          const tt = ht.current,
            rt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SegmentedToggleOptionSelected");
          tt && rt && (0, it.e)(tt, rt, "x")
        }), [Bt, Ot, ht, bt]), null === Ot || mt) return null;
      const yt = rt.map((tt => ({
        value: tt.value,
        label: (0, Wt.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": tt.value,
          children: [(0, Wt.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Wt.jsx)(Lt.b, {
              icon: tt.icon
            })
          }), (0, Wt.jsx)("span", {
            className: "MenuBarTabLabel",
            children: tt.label
          })]
        }),
        ariaLabel: tt.label
      })));
      return (0, gt.createPortal)((0, Wt.jsxs)("div", {
        ref: ht,
        className: St()({
          MenuBarTabsDropdown: bt,
          MenuBarTabs: !bt
        }),
        children: [bt && (0, Wt.jsx)(dt.e, {
          options: yt,
          value: Bt,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: tt => {
            kt(tt.value)
          }
        }), !bt && (0, Wt.jsx)(xt.c, {
          options: yt,
          value: Bt,
          padTabs: "2",
          ariaLabel: ft,
          reselectable: Kt,
          onChange: kt
        })]
      }), Ot)
    }
  },
  39177: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(69);

    function St(tt) {
      let {
        attached: rt = !0,
        onWheel: Bt
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const St = (0, kt.useRef)(Bt);
      St.current = Bt, (0, kt.useEffect)((() => {
        if (!rt) return;
        const Bt = tt.current;

        function kt(tt) {
          var rt;
          null === (rt = St.current) || void 0 === rt || rt.call(St), Math.abs(tt.deltaY) <= Math.abs(tt.deltaX) || Bt.scrollWidth <= Bt.clientWidth || (tt.preventDefault(), Bt.scrollLeft += tt.deltaY)
        }
        return Bt.addEventListener("wheel", kt, {
          passive: !1
        }), () => {
          Bt.removeEventListener("wheel", kt)
        }
      }), [tt, rt])
    }
  },
  39149: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => Lt,
      k: () => Nt,
      o: () => Yt
    });
    var kt = Bt(69),
      St = Bt(91);
    const Nt = (0, kt.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      gt = (0, kt.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Lt(tt) {
      let {
        children: rt
      } = tt;
      const Bt = (0, kt.useContext)(Nt).page;
      return null === Bt ? null : (0, St.createPortal)(rt, Bt)
    }

    function Yt(tt) {
      const rt = (0, kt.useContext)(gt);
      (0, kt.useLayoutEffect)((() => {
        if (tt) return rt((tt => tt + 1)), () => {
          rt((tt => tt - 1))
        }
      }), [tt, rt])
    }
  },
  39169: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt
    });
    var kt = Bt(1815),
      St = Bt(1338);

    function Nt(tt) {
      let {
        icon: rt
      } = tt;
      return "string" === typeof rt ? (0, St.jsx)(kt.b, {
        name: rt
      }) : (0, St.jsx)(rt, {})
    }
  },
  10700: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => xt
    });
    var kt = Bt(69);
    const St = "data-tab-swipe-ignore",
      Nt = {
        [St]: ""
      },
      gt = 60,
      Lt = 2.5,
      Yt = 700,
      Dt = 24,
      dt = `input, textarea, select, [contenteditable], [${St}]`;

    function xt(tt, rt, Bt) {
      const St = (0, kt.useRef)(Bt);
      St.current = Bt, (0, kt.useEffect)((() => {
        const Bt = tt.current;
        if (!rt || null === Bt) return;
        let kt = null;
        const Nt = tt => {
            kt = null;
            const rt = tt.touches[0];
            1 !== tt.touches.length || !(tt.target instanceof Element) || rt.clientX < Dt || rt.clientX > window.innerWidth - Dt || null !== tt.target.closest(dt) || (kt = {
              x: rt.clientX,
              y: rt.clientY,
              time: tt.timeStamp,
              target: tt.target
            })
          },
          xt = tt => {
            const rt = kt;
            if (kt = null, null === rt || tt.touches.length > 0 || tt.timeStamp - rt.time > Yt) return;
            const Nt = tt.changedTouches[0],
              Dt = Nt.clientX - rt.x,
              dt = Nt.clientY - rt.y;
            Math.abs(Dt) >= gt && Math.abs(Dt) >= Lt * Math.abs(dt) && ! function(tt, rt) {
              for (let Bt = tt; null !== Bt && Bt !== rt; Bt = Bt.parentElement)
                if (Bt.scrollWidth > Bt.clientWidth + 1) {
                  const tt = getComputedStyle(Bt).overflowX;
                  if ("auto" === tt || "scroll" === tt) return !0
                } return !1
            }(rt.target, Bt) && St.current(Dt < 0 ? 1 : -1)
          },
          nt = () => {
            kt = null
          };
        return Bt.addEventListener("touchstart", Nt, {
          passive: !0
        }), Bt.addEventListener("touchend", xt, {
          passive: !0
        }), Bt.addEventListener("touchcancel", nt, {
          passive: !0
        }), () => {
          Bt.removeEventListener("touchstart", Nt), Bt.removeEventListener("touchend", xt), Bt.removeEventListener("touchcancel", nt)
        }
      }), [tt, rt])
    }
  },
  13329: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => Yt
    });
    var kt = Bt(13),
      St = Bt(1759),
      Nt = Bt(112);
    const gt = {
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

    function Lt() {
      return (0, Nt.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Yt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, rt) {
        var Bt;
        if (!this.deps.enabled()) return;
        const kt = gt[tt],
          St = null !== rt && void 0 !== rt ? rt : kt.pattern;
        if (null === St) return void console.warn("No vibration pattern for", tt);
        const Nt = this.deps.now();
        Nt - this.lastAnyAt < 40 && kt.priority < this.playingPriority || Nt - (null !== (Bt = this.lastAt.get(tt)) && void 0 !== Bt ? Bt : -1 / 0) < kt.minGapMs || Nt < this.playingUntil && kt.priority < this.playingPriority || (this.lastAt.set(tt, Nt), this.lastAnyAt = Nt, this.playingUntil = Nt + St.reduce(((tt, rt) => tt + rt), 0), this.playingPriority = kt.priority, this.deps.vibrate(St))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Lt() && kt.e.get("isTouchScreen") && kt.e.get("clientEscMenuOptions").vibration && !(0, St.e)()
    })
  },
  39491: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = 10
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);