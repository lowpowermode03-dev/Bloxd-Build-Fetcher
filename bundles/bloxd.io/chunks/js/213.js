export const id = 213;
export const ids = [213, 296];
export const modules = {
  42519: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => fh,
      c: () => Th,
      g: () => th
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(5049),
      Oh = Bh(42542),
      vh = Bh(42566),
      Zh = Bh(1467),
      Rh = Bh(42527),
      nh = Bh(42561),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        achievementKey: bh,
        unlockedAt: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, Zh.D)(), vh = (0, kh.q)(bh), Wh = Oh.e.getDefinition(bh);
      if (!vh || !Wh) return null;
      const Th = null === Bh ? Wh.title : `${Wh.title}\n${xh("achievements:unlockedOn",{date:(0,nh.b)(Vh.code,Bh)})}`;
      return (0, oh.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Th,
        children: (0, oh.jsx)(Rh.e, {
          scope: vh.scope,
          id: vh.name,
          locked: !1
        })
      })
    }

    function Th(hh) {
      var bh;
      let {
        unlock: Bh,
        onPick: xh
      } = hh;
      const {
        t: Vh
      } = (0, Zh.D)(), kh = null === Bh.achKey ? null : Oh.e.getDefinition(Bh.achKey);
      if (null !== Bh.achKey && !kh) return null;
      const vh = null !== Bh.achKey ? (0, oh.jsx)(Wh, {
        achievementKey: Bh.achKey,
        unlockedAt: Bh.achUnlockedAt
      }) : (0, oh.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Vh("achievements:secretTitle"),
        children: (0, oh.jsx)(Hh, {
          scope: Bh.achScope
        })
      });
      return xh ? (0, oh.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (bh = null === kh || void 0 === kh ? void 0 : kh.title) && void 0 !== bh ? bh : Vh("achievements:secretTitle"),
        onClick: xh,
        children: vh
      }) : vh
    }

    function Hh(hh) {
      let {
        scope: bh
      } = hh;
      return (0, oh.jsx)(Rh.e, {
        scope: bh,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function th(hh) {
      return Oh.e.getKnownKeys(hh)
    }

    function fh(hh) {
      let {
        showcase: bh,
        compact: Bh = !1,
        showsEmptySlots: xh = !1,
        onPick: kh
      } = hh;
      const Zh = th(bh);
      return (0, oh.jsx)("div", {
        className: Vh()("AchievementShowcaseBanner", {
          Compact: Bh
        }),
        children: Array.from({
          length: xh ? vh.d : Zh.length
        }, ((hh, bh) => {
          const xh = bh < Zh.length ? Zh[bh] : null,
            vh = null === xh ? null : Oh.e.getDefinition(xh),
            Rh = (0, oh.jsxs)(oh.Fragment, {
              children: [null !== xh && (0, oh.jsx)(Wh, {
                achievementKey: xh,
                unlockedAt: null
              }), !Bh && vh && (0, oh.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: vh.title
              })]
            });
          return kh && null !== xh && vh ? (0, oh.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": vh.title,
            onClick: () => {
              kh(xh)
            },
            children: Rh
          }, xh) : (0, oh.jsx)("div", {
            className: Vh()("AchievementShowcaseSlot", {
              Empty: null === vh
            }),
            children: Rh
          }, null !== xh && void 0 !== xh ? xh : `empty${bh}`)
        }))
      })
    }
  },
  44942: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      PlayerProfileAchievements: () => Lh,
      default: () => Qh
    });
    Bh(42515);
    var xh = Bh(52),
      Vh = Bh(42090),
      kh = Bh(1467),
      Oh = Bh(44951),
      vh = Bh(44953),
      Zh = Bh(44958),
      Rh = Bh(1804),
      nh = Bh(44888),
      oh = Bh(44978),
      Wh = Bh(1569),
      Th = Bh(42568),
      Hh = Bh(1364);

    function th(hh) {
      let {
        player: bh,
        own: Bh,
        openOnKey: xh
      } = hh;
      const Vh = (0, Th.usePlayerAchievements)({
        ...(0, Th.getPlayerAchievementsRequest)(bh),
        achAll: !0
      });
      return (0, Hh.jsx)(fh, {
        name: bh.name,
        state: Vh,
        own: Bh,
        openOnKey: xh
      })
    }

    function fh(hh) {
      let {
        name: bh,
        state: Bh,
        own: xh = null,
        openOnKey: Vh = null
      } = hh;
      const {
        t: vh
      } = (0, kh.D)(), Rh = (0, nh.c)(), Th = "loaded" === Bh.status ? Bh.response : null, th = (0, Zh.g)(Th, xh), {
        snapshot: fh
      } = th, Xh = {
        claims: th.claims,
        saveShowcase: th.saveShowcase,
        rarities: Rh,
        friends: null
      };
      return (0, Hh.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Hh.jsx)(Wh.e, {
          children: vh("achievements:playerAchievements", {
            name: bh
          })
        }), fh && (0, Hh.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, Hh.jsx)(Oh.e, {
            level: fh.level
          })
        }), "loading" === Bh.status && (0, Hh.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Bh.status || Th && !fh) && (0, Hh.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: vh("achievements:loadFailed")
        }), fh && (0, Hh.jsx)(oh.e, {
          snapshot: fh,
          context: Xh,
          openOnKey: Vh,
          tabsInMenuBar: !1
        })]
      })
    }
    var Xh = Bh(44902),
      Kh = Bh(42519),
      mh = Bh(42561),
      wh = Bh(44969),
      lh = Bh(42577),
      Ch = Bh(1924),
      ih = Bh(44996);

    function Yh(hh) {
      let {
        claim: bh,
        onClaim: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, kh.D)(), Oh = Vh.code, vh = (0, ih.h)(bh.keys.join()), Zh = bh.keys.length, Rh = Zh > 0, nh = (0, mh.J)(xh, Oh, bh.xp);
      let oh = null;
      if (bh.inGames > 0) {
        const hh = {
          count: bh.inGames.toLocaleString(Oh)
        };
        oh = null === bh.inGameScope ? xh(Rh ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", hh) : xh(Rh ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...hh,
          game: (0, mh.t)(xh, bh.inGameScope)
        })
      }
      return (0, Hh.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Zh > 0 && (0, Hh.jsx)(Ch.l, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: vh.claiming,
          onClick: () => {
            vh.send((() => Bh(bh.keys)))
          },
          children: [1 === Zh ? xh("achievements:profileClaimOne") : xh("achievements:profileClaimMany", {
            count: Zh.toLocaleString(Oh)
          }), ...null === nh ? [] : [nh]].join(" \xb7 ")
        }), vh.failed && (0, Hh.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: xh("achievements:claimFailed")
        }), null !== oh && (0, Hh.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: oh
        })]
      })
    }

    function Qh(hh) {
      let {
        player: bh,
        isOwnProfile: Bh,
        onSettled: Vh
      } = hh;
      const kh = (0, Th.usePlayerAchievements)((0, Th.getPlayerAchievementsRequest)(bh)),
        Oh = (0, xh.useRef)({
          name: bh.name,
          state: kh
        }),
        nh = Oh.current,
        oh = "loaded" === nh.state.status && nh.name !== bh.name;
      ("loaded" === kh.status || "failed" === kh.status && !oh) && (Oh.current = {
        name: bh.name,
        state: kh
      });
      const Wh = Oh.current.state,
        fh = "loading" !== Wh.status;
      return (0, xh.useEffect)((() => {
        fh && Vh()
      }), [fh, Vh]), (0, Hh.jsx)(Lh, {
        state: Wh,
        isOwnProfile: Bh,
        onClaim: vh.e,
        onSeeAll: hh => {
          ! function(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Rh.NotificationProvider.showCustomPopup({
              body: (0, Hh.jsx)(th, {
                player: hh,
                own: bh,
                openOnKey: Bh
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(bh, Bh ? Zh.b : null, hh)
        }
      })
    }

    function Lh(hh) {
      var bh;
      let {
        state: Bh,
        isOwnProfile: xh,
        onClaim: Vh,
        onSeeAll: Oh
      } = hh;
      const {
        t: vh
      } = (0, kh.D)(), Zh = (0, wh.d)(), Rh = "loaded" === Bh.status ? Bh.response.achView : void 0;
      if (null === Rh || Rh && !(0, lh.l)(Rh, xh)) return null;
      const nh = "loaded" === Bh.status && xh ? Bh.response.achOwnClaimable : null;
      return (0, Hh.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Hh.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: vh("achievementsTab:name")
        }), "loading" === Bh.status && (0, Hh.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Bh.status && (0, Hh.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: vh("achievements:loadFailed")
        }), Rh && ((null !== (bh = Rh.achXp) && void 0 !== bh ? bh : 0) > 0 || (0, lh.h)(Rh) ? (0, Hh.jsx)(ph, {
          view: Rh,
          isOwnProfile: xh,
          claim: nh && (0, lh.d)(nh, Zh),
          onClaim: Vh,
          onSeeAll: Oh
        }) : (0, Hh.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: vh("achievements:noRecordYet")
        }))]
      })
    }

    function ph(hh) {
      var bh;
      let {
        view: Bh,
        isOwnProfile: vh,
        claim: Zh,
        onClaim: Rh,
        onSeeAll: nh
      } = hh;
      const {
        t: oh,
        selectedLanguage: Wh
      } = (0, kh.D)(), [Th, th] = (0, xh.useState)(!1), fh = (0, Kh.g)(Bh.achShowcase), wh = (0, lh.f)(Bh), Ch = (0, lh.e)(wh.length), ih = (0, lh.b)(Bh);
      return (0, Hh.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Vh.c && (0, Hh.jsx)(Oh.e, {
          level: (0, Vh.j)(null !== (bh = Bh.achXp) && void 0 !== bh ? bh : 0),
          totalXp: vh ? Bh.achXp : void 0
        }), Zh && (0, Hh.jsx)(Yh, {
          claim: Zh,
          onClaim: Rh
        }), (fh.length > 0 || vh) && (0, Hh.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Hh.jsx)(Kh.b, {
            showcase: fh,
            showsEmptySlots: vh,
            onPick: nh
          }), vh && 0 === fh.length && (0, Hh.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: oh("achievements:showcaseHint")
          })]
        }), wh.length > 0 && (0, Hh.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Th ? wh : wh.slice(0, Ch)).map((hh => (0, Hh.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Hh.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, mh.t)(oh, hh.achScope)
            }), (0, Hh.jsx)(Xh.e, {
              value: hh.achUnlocked,
              target: hh.achTotal,
              compact: !0
            })]
          }, hh.achScope)))
        }), Ch < wh.length && (0, Hh.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Th,
          onClick: () => {
            th(!Th)
          },
          children: Th ? oh("achievements:showLess") : oh("achievements:moreGames", {
            count: (wh.length - Ch).toLocaleString(Wh.code)
          })
        }), ih.length > 0 && (0, Hh.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Hh.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: oh("achievements:latest")
          }), ih.map(((hh, bh) => {
            var Bh;
            return (0, Hh.jsx)(Kh.c, {
              unlock: hh,
              onPick: () => {
                nh(hh.achKey)
              }
            }, null !== (Bh = hh.achKey) && void 0 !== Bh ? Bh : `secret${bh}`)
          }))]
        }), (0, Hh.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            nh(null)
          },
          children: oh("achievements:seeAll")
        })]
      })
    }
  },
  42577: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh,
      d: () => Zh,
      e: () => oh,
      f: () => Rh,
      h: () => Oh,
      l: () => vh
    });
    var xh = Bh(42542),
      Vh = Bh(5052),
      kh = Bh(5049);

    function Oh(hh) {
      return hh.achRecent.length > 0 || hh.achSets.some((hh => hh.achUnlocked > 0))
    }

    function vh(hh, bh) {
      var Bh;
      return bh || (null !== (Bh = hh.achXp) && void 0 !== Bh ? Bh : 0) > 0 || Oh(hh)
    }

    function Zh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh.e;
      const Oh = [],
        vh = [];
      let Zh = 0;
      for (const xh of hh) {
        const hh = Bh.getDefinition(xh);
        hh && Bh.givesClaimAt(xh, bh) && (Bh.isClaimableIn(xh, []) ? (Oh.push(xh), Zh += (0, Vh.mb)(hh)) : vh.push((0, kh.q)(xh).scope))
      }
      if (0 === Oh.length && 0 === vh.length) return null;
      const Rh = new Set(vh);
      return {
        keys: Oh,
        xp: Zh,
        inGames: vh.length,
        inGameScope: 1 === Rh.size ? [...Rh][0] : null
      }
    }

    function Rh(hh) {
      return hh.achSets.filter((hh => hh.achScope !== Vh.qb && hh.achUnlocked > 0)).sort(((hh, bh) => bh.achUnlocked - hh.achUnlocked || bh.achUnlocked / bh.achTotal - hh.achUnlocked / hh.achTotal))
    }
    const nh = 4;

    function oh(hh) {
      return hh > nh + 1 ? nh : hh
    }

    function Wh(hh) {
      return hh.achRecent.filter((bh => null === bh.achKey || !hh.achShowcase.includes(bh.achKey)))
    }
  },
  39557: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(66),
      vh = Bh(39561),
      Zh = Bh(39551),
      Rh = Bh(10981),
      nh = Bh(5858),
      oh = Bh(5662),
      Wh = Bh(1384),
      Th = Bh(39563),
      Hh = Bh(1114),
      th = Bh(5869),
      fh = Bh(1364);

    function Xh(hh) {
      let {
        tabs: bh,
        value: Bh,
        onChange: xh,
        ariaLabel: Xh,
        reselectable: Kh,
        rowRef: mh,
        swipeable: wh = !1,
        dropdown: lh = !1
      } = hh;
      const Ch = (0, kh.useRef)(null),
        ih = null !== mh && void 0 !== mh ? mh : Ch,
        {
          tabs: Yh,
          body: Qh,
          pageTabs: Lh
        } = (0, kh.useContext)(Zh.f);
      (0, Rh.f)(Qh, wh && null !== Yh, (hh => {
        const Vh = bh.findIndex((hh => hh.value === Bh)),
          kh = bh[Vh + hh];
        void 0 !== kh && xh(kh.value)
      }));
      const ph = (0, Hh.k)(Wh.s),
        dh = bh.length > 1 && (ph || lh || Lh),
        Ih = Lh && bh.length < 2;
      if ((0, Th.e)(ih, {
          attached: null !== Yh && !Ih
        }), (0, kh.useLayoutEffect)((() => {
          const hh = ih.current,
            bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".SegmentedToggleOptionSelected");
          hh && bh && (0, th.c)(hh, bh, "x")
        }), [Bh, Yh, ih, dh]), null === Yh || Ih) return null;
      const Jh = bh.map((hh => ({
        value: hh.value,
        label: (0, fh.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": hh.value,
          children: [(0, fh.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, fh.jsx)(vh.c, {
              icon: hh.icon
            })
          }), (0, fh.jsx)("span", {
            className: "MenuBarTabLabel",
            children: hh.label
          })]
        }),
        ariaLabel: hh.label
      })));
      return (0, Oh.createPortal)((0, fh.jsxs)("div", {
        ref: ih,
        className: Vh()({
          MenuBarTabsDropdown: dh,
          MenuBarTabs: !dh
        }),
        children: [dh && (0, fh.jsx)(nh.e, {
          options: Jh,
          value: Bh,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: hh => {
            xh(hh.value)
          }
        }), !dh && (0, fh.jsx)(oh.d, {
          options: Jh,
          value: Bh,
          padTabs: "2",
          ariaLabel: Xh,
          reselectable: Kh,
          onChange: xh
        })]
      }), Yh)
    }
  },
  39563: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh) {
      let {
        attached: bh = !0,
        onWheel: Bh
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh, (0, xh.useEffect)((() => {
        if (!bh) return;
        const Bh = hh.current;

        function xh(hh) {
          var bh;
          null === (bh = Vh.current) || void 0 === bh || bh.call(Vh), Math.abs(hh.deltaY) <= Math.abs(hh.deltaX) || Bh.scrollWidth <= Bh.clientWidth || (hh.preventDefault(), Bh.scrollLeft += hh.deltaY)
        }
        return Bh.addEventListener("wheel", xh, {
          passive: !1
        }), () => {
          Bh.removeEventListener("wheel", xh)
        }
      }), [hh, bh])
    }
  },
  39551: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      e: () => vh,
      f: () => kh,
      j: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(66);
    const kh = (0, xh.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      Oh = (0, xh.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function vh(hh) {
      let {
        children: bh
      } = hh;
      const Bh = (0, xh.useContext)(kh).page;
      return null === Bh ? null : (0, Vh.createPortal)(bh, Bh)
    }

    function Zh(hh) {
      const bh = (0, xh.useContext)(Oh);
      (0, xh.useLayoutEffect)((() => {
        if (hh) return bh((hh => hh + 1)), () => {
          bh((hh => hh - 1))
        }
      }), [hh, bh])
    }
  },
  39561: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh
    });
    var xh = Bh(1835),
      Vh = Bh(1364);

    function kh(hh) {
      let {
        icon: bh
      } = hh;
      return "string" === typeof bh ? (0, Vh.jsx)(xh.b, {
        name: bh
      }) : (0, Vh.jsx)(bh, {})
    }
  },
  10981: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      f: () => oh
    });
    var xh = Bh(52);
    const Vh = "data-tab-swipe-ignore",
      kh = {
        [Vh]: ""
      },
      Oh = 60,
      vh = 2.5,
      Zh = 700,
      Rh = 24,
      nh = `input, textarea, select, [contenteditable], [${Vh}]`;

    function oh(hh, bh, Bh) {
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh, (0, xh.useEffect)((() => {
        const Bh = hh.current;
        if (!bh || null === Bh) return;
        let xh = null;
        const kh = hh => {
            xh = null;
            const bh = hh.touches[0];
            1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
              x: bh.clientX,
              y: bh.clientY,
              time: hh.timeStamp,
              target: hh.target
            })
          },
          oh = hh => {
            const bh = xh;
            if (xh = null, null === bh || hh.touches.length > 0 || hh.timeStamp - bh.time > Zh) return;
            const kh = hh.changedTouches[0],
              Rh = kh.clientX - bh.x,
              nh = kh.clientY - bh.y;
            Math.abs(Rh) >= Oh && Math.abs(Rh) >= vh * Math.abs(nh) && ! function(hh, bh) {
              for (let Bh = hh; null !== Bh && Bh !== bh; Bh = Bh.parentElement)
                if (Bh.scrollWidth > Bh.clientWidth + 1) {
                  const hh = getComputedStyle(Bh).overflowX;
                  if ("auto" === hh || "scroll" === hh) return !0
                } return !1
            }(bh.target, Bh) && Vh.current(Rh < 0 ? 1 : -1)
          },
          Wh = () => {
            xh = null
          };
        return Bh.addEventListener("touchstart", kh, {
          passive: !0
        }), Bh.addEventListener("touchend", oh, {
          passive: !0
        }), Bh.addEventListener("touchcancel", Wh, {
          passive: !0
        }), () => {
          Bh.removeEventListener("touchstart", kh), Bh.removeEventListener("touchend", oh), Bh.removeEventListener("touchcancel", Wh)
        }
      }), [hh, bh])
    }
  },
  13667: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Zh
    });
    var xh = Bh(19),
      Vh = Bh(1748),
      kh = Bh(87);
    const Oh = {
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

    function vh() {
      return (0, kh.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Zh = new class {
      constructor(hh) {
        this.deps = hh, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(hh, bh) {
        var Bh;
        if (!this.deps.enabled()) return;
        const xh = Oh[hh],
          Vh = null !== bh && void 0 !== bh ? bh : xh.pattern;
        if (null === Vh) return void console.warn("No vibration pattern for", hh);
        const kh = this.deps.now();
        kh - this.lastAnyAt < 40 && xh.priority < this.playingPriority || kh - (null !== (Bh = this.lastAt.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < xh.minGapMs || kh < this.playingUntil && xh.priority < this.playingPriority || (this.lastAt.set(hh, kh), this.lastAnyAt = kh, this.playingUntil = kh + Vh.reduce(((hh, bh) => hh + bh), 0), this.playingPriority = xh.priority, this.deps.vibrate(Vh))
      }
    }({
      vibrate: hh => {
        navigator.vibrate([...hh])
      },
      now: () => performance.now(),
      enabled: () => vh() && xh.d.get("isTouchScreen") && xh.d.get("clientEscMenuOptions").vibration && !(0, Vh.e)()
    })
  },
  39936: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = 10
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);