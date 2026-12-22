export const id = 208;
export const ids = [208, 293];
export const modules = {
  41903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Uk,
      d: () => nk,
      f: () => Xk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(4454),
      xk = Gk(41925),
      Hk = Gk(41946),
      Jk = Gk(1424),
      dk = Gk(41908),
      Zk = Gk(41939),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        achievementKey: mk,
        unlockedAt: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, Jk.F)(), Hk = (0, ck.j)(mk), Mk = xk.d.getDefinition(mk);
      if (!Hk || !Mk) return null;
      const nk = null === Gk ? Mk.title : `${Mk.title}\n${Qk("achievements:unlockedOn",{date:(0,Zk.e)(hk.code,Gk)})}`;
      return (0, jk.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: nk,
        children: (0, jk.jsx)(dk.e, {
          scope: Hk.scope,
          id: Hk.name,
          locked: !1
        })
      })
    }

    function nk(kk) {
      var mk;
      let {
        unlock: Gk,
        onPick: Qk
      } = kk;
      const {
        t: hk
      } = (0, Jk.F)(), ck = null === Gk.achKey ? null : xk.d.getDefinition(Gk.achKey);
      if (null !== Gk.achKey && !ck) return null;
      const Hk = null !== Gk.achKey ? (0, jk.jsx)(Mk, {
        achievementKey: Gk.achKey,
        unlockedAt: Gk.achUnlockedAt
      }) : (0, jk.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: hk("achievements:secretTitle"),
        children: (0, jk.jsx)(ek, {
          scope: Gk.achScope
        })
      });
      return Qk ? (0, jk.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (mk = null === ck || void 0 === ck ? void 0 : ck.title) && void 0 !== mk ? mk : hk("achievements:secretTitle"),
        onClick: Qk,
        children: Hk
      }) : Hk
    }

    function ek(kk) {
      let {
        scope: mk
      } = kk;
      return (0, jk.jsx)(dk.e, {
        scope: mk,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Xk(kk) {
      return xk.d.getKnownKeys(kk)
    }

    function Uk(kk) {
      let {
        showcase: mk,
        compact: Gk = !1,
        showsEmptySlots: Qk = !1,
        onPick: ck
      } = kk;
      const Jk = Xk(mk);
      return (0, jk.jsx)("div", {
        className: hk()("AchievementShowcaseBanner", {
          Compact: Gk
        }),
        children: Array.from({
          length: Qk ? Hk.h : Jk.length
        }, ((kk, mk) => {
          const Qk = mk < Jk.length ? Jk[mk] : null,
            Hk = null === Qk ? null : xk.d.getDefinition(Qk),
            dk = (0, jk.jsxs)(jk.Fragment, {
              children: [null !== Qk && (0, jk.jsx)(Mk, {
                achievementKey: Qk,
                unlockedAt: null
              }), !Gk && Hk && (0, jk.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Hk.title
              })]
            });
          return ck && null !== Qk && Hk ? (0, jk.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Hk.title,
            onClick: () => {
              ck(Qk)
            },
            children: dk
          }, Qk) : (0, jk.jsx)("div", {
            className: hk()("AchievementShowcaseSlot", {
              Empty: null === Hk
            }),
            children: dk
          }, null !== Qk && void 0 !== Qk ? Qk : `empty${mk}`)
        }))
      })
    }
  },
  44479: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      PlayerProfileAchievements: () => Ik,
      default: () => ik
    });
    Gk(41897);
    var Qk = Gk(68),
      hk = Gk(41512),
      ck = Gk(1424),
      xk = Gk(44487),
      Hk = Gk(44489),
      Jk = Gk(44497),
      dk = Gk(1757),
      Zk = Gk(44413),
      jk = Gk(44511),
      Mk = Gk(1533),
      nk = Gk(41951),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        player: mk,
        own: Gk,
        openOnKey: Qk
      } = kk;
      const hk = (0, nk.usePlayerAchievements)({
        ...(0, nk.getPlayerAchievementsRequest)(mk),
        achAll: !0
      });
      return (0, ek.jsx)(Uk, {
        name: mk.name,
        state: hk,
        own: Gk,
        openOnKey: Qk
      })
    }

    function Uk(kk) {
      let {
        name: mk,
        state: Gk,
        own: Qk = null,
        openOnKey: hk = null
      } = kk;
      const {
        t: Hk
      } = (0, ck.F)(), dk = (0, Zk.c)(), nk = "loaded" === Gk.status ? Gk.response : null, Xk = (0, Jk.j)(nk, Qk), {
        snapshot: Uk
      } = Xk, gk = {
        claims: Xk.claims,
        saveShowcase: Xk.saveShowcase,
        rarities: dk,
        friends: null
      };
      return (0, ek.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, ek.jsx)(Mk.d, {
          children: Hk("achievements:playerAchievements", {
            name: mk
          })
        }), Uk && (0, ek.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, ek.jsx)(xk.d, {
            level: Uk.level
          })
        }), "loading" === Gk.status && (0, ek.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Gk.status || nk && !Uk) && (0, ek.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Hk("achievements:loadFailed")
        }), Uk && (0, ek.jsx)(jk.e, {
          snapshot: Uk,
          context: gk,
          openOnKey: hk,
          tabsInMenuBar: !1
        })]
      })
    }
    var gk = Gk(44436),
      lk = Gk(41903),
      pk = Gk(41939),
      qk = Gk(44504),
      Ck = Gk(41958),
      Rk = Gk(1913),
      Pk = Gk(44527);

    function Lk(kk) {
      let {
        claim: mk,
        onClaim: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, ck.F)(), xk = hk.code, Hk = (0, Pk.f)(mk.keys.join()), Jk = mk.keys.length, dk = Jk > 0, Zk = (0, pk.J)(Qk, xk, mk.xp);
      let jk = null;
      if (mk.inGames > 0) {
        const kk = {
          count: mk.inGames.toLocaleString(xk)
        };
        jk = null === mk.inGameScope ? Qk(dk ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", kk) : Qk(dk ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...kk,
          game: (0, pk.s)(Qk, mk.inGameScope)
        })
      }
      return (0, ek.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Jk > 0 && (0, ek.jsx)(Rk.k, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Hk.claiming,
          onClick: () => {
            Hk.send((() => Gk(mk.keys)))
          },
          children: [1 === Jk ? Qk("achievements:profileClaimOne") : Qk("achievements:profileClaimMany", {
            count: Jk.toLocaleString(xk)
          }), ...null === Zk ? [] : [Zk]].join(" \xb7 ")
        }), Hk.failed && (0, ek.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Qk("achievements:claimFailed")
        }), null !== jk && (0, ek.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: jk
        })]
      })
    }

    function ik(kk) {
      let {
        player: mk,
        isOwnProfile: Gk
      } = kk;
      const Qk = (0, nk.usePlayerAchievements)((0, nk.getPlayerAchievementsRequest)(mk));
      return (0, ek.jsx)(Ik, {
        state: Qk,
        isOwnProfile: Gk,
        onClaim: Hk.b,
        onSeeAll: kk => {
          ! function(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            dk.NotificationProvider.showCustomPopup({
              body: (0, ek.jsx)(Xk, {
                player: kk,
                own: mk,
                openOnKey: Gk
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(mk, Gk ? Jk.d : null, kk)
        }
      })
    }

    function Ik(kk) {
      var mk;
      let {
        state: Gk,
        isOwnProfile: Qk,
        onClaim: hk,
        onSeeAll: xk
      } = kk;
      const {
        t: Hk
      } = (0, ck.F)(), Jk = (0, qk.c)(), dk = "loaded" === Gk.status ? Gk.response.achView : void 0;
      if (null === dk || dk && !(0, Ck.n)(dk, Qk)) return null;
      const Zk = "loaded" === Gk.status && Qk ? Gk.response.achOwnClaimable : null;
      return (0, ek.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, ek.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Hk("achievements:tab")
        }), "loading" === Gk.status && (0, ek.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Gk.status && (0, ek.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Hk("achievements:loadFailed")
        }), dk && ((null !== (mk = dk.achXp) && void 0 !== mk ? mk : 0) > 0 || (0, Ck.k)(dk) ? (0, ek.jsx)(Tk, {
          view: dk,
          isOwnProfile: Qk,
          claim: Zk && (0, Ck.e)(Zk, Jk),
          onClaim: hk,
          onSeeAll: xk
        }) : (0, ek.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Hk("achievements:noRecordYet")
        }))]
      })
    }

    function Tk(kk) {
      var mk;
      let {
        view: Gk,
        isOwnProfile: Hk,
        claim: Jk,
        onClaim: dk,
        onSeeAll: Zk
      } = kk;
      const {
        t: jk,
        selectedLanguage: Mk
      } = (0, ck.F)(), [nk, Xk] = (0, Qk.useState)(!1), Uk = (0, lk.f)(Gk.achShowcase), qk = (0, Ck.i)(Gk), Rk = (0, Ck.f)(qk.length), Pk = (0, Ck.d)(Gk);
      return (0, ek.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [hk.c && (0, ek.jsx)(xk.d, {
          level: (0, hk.g)(null !== (mk = Gk.achXp) && void 0 !== mk ? mk : 0),
          totalXp: Hk ? Gk.achXp : void 0
        }), Jk && (0, ek.jsx)(Lk, {
          claim: Jk,
          onClaim: dk
        }), (Uk.length > 0 || Hk) && (0, ek.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, ek.jsx)(lk.b, {
            showcase: Uk,
            showsEmptySlots: Hk,
            onPick: Zk
          }), Hk && 0 === Uk.length && (0, ek.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: jk("achievements:showcaseHint")
          })]
        }), qk.length > 0 && (0, ek.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (nk ? qk : qk.slice(0, Rk)).map((kk => (0, ek.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, ek.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, pk.s)(jk, kk.achScope)
            }), (0, ek.jsx)(gk.d, {
              value: kk.achUnlocked,
              target: kk.achTotal,
              compact: !0
            })]
          }, kk.achScope)))
        }), Rk < qk.length && (0, ek.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": nk,
          onClick: () => {
            Xk(!nk)
          },
          children: nk ? jk("achievements:showLess") : jk("achievements:moreGames", {
            count: (qk.length - Rk).toLocaleString(Mk.code)
          })
        }), Pk.length > 0 && (0, ek.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, ek.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: jk("achievements:latest")
          }), Pk.map(((kk, mk) => {
            var Gk;
            return (0, ek.jsx)(lk.d, {
              unlock: kk,
              onPick: () => {
                Zk(kk.achKey)
              }
            }, null !== (Gk = kk.achKey) && void 0 !== Gk ? Gk : `secret${mk}`)
          }))]
        }), (0, ek.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Zk(null)
          },
          children: jk("achievements:seeAll")
        })]
      })
    }
  },
  41958: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      e: () => Jk,
      f: () => jk,
      i: () => dk,
      k: () => xk,
      n: () => Hk
    });
    var Qk = Gk(41925),
      hk = Gk(4458),
      ck = Gk(4454);

    function xk(kk) {
      return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
    }

    function Hk(kk, mk) {
      var Gk;
      return mk || (null !== (Gk = kk.achXp) && void 0 !== Gk ? Gk : 0) > 0 || xk(kk)
    }

    function Jk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk.d;
      const xk = [],
        Hk = [];
      let Jk = 0;
      for (const Qk of kk) {
        const kk = Gk.getDefinition(Qk);
        kk && Gk.givesClaimAt(Qk, mk) && (Gk.isClaimableIn(Qk, []) ? (xk.push(Qk), Jk += (0, hk.Y)(kk)) : Hk.push((0, ck.j)(Qk).scope))
      }
      if (0 === xk.length && 0 === Hk.length) return null;
      const dk = new Set(Hk);
      return {
        keys: xk,
        xp: Jk,
        inGames: Hk.length,
        inGameScope: 1 === dk.size ? [...dk][0] : null
      }
    }

    function dk(kk) {
      return kk.achSets.filter((kk => kk.achScope !== hk.cb && kk.achUnlocked > 0)).sort(((kk, mk) => mk.achUnlocked - kk.achUnlocked || mk.achUnlocked / mk.achTotal - kk.achUnlocked / kk.achTotal))
    }
    const Zk = 4;

    function jk(kk) {
      return kk > Zk + 1 ? Zk : kk
    }

    function Mk(kk) {
      return kk.achRecent.filter((mk => null === mk.achKey || !kk.achShowcase.includes(mk.achKey)))
    }
  },
  38949: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(87),
      Hk = Gk(38952),
      Jk = Gk(38935),
      dk = Gk(10438),
      Zk = Gk(5296),
      jk = Gk(5066),
      Mk = Gk(1347),
      nk = Gk(38955),
      ek = Gk(1111),
      Xk = Gk(5306),
      Uk = Gk(1322);

    function gk(kk) {
      let {
        tabs: mk,
        value: Gk,
        onChange: Qk,
        ariaLabel: gk,
        reselectable: lk,
        rowRef: pk,
        swipeable: qk = !1,
        dropdown: Ck = !1
      } = kk;
      const Rk = (0, ck.useRef)(null),
        Pk = null !== pk && void 0 !== pk ? pk : Rk,
        {
          tabs: Lk,
          body: ik,
          pageTabs: Ik
        } = (0, ck.useContext)(Jk.h);
      (0, dk.d)(ik, qk && null !== Lk, (kk => {
        const hk = mk.findIndex((kk => kk.value === Gk)),
          ck = mk[hk + kk];
        void 0 !== ck && Qk(ck.value)
      }));
      const Tk = (0, ek.i)(Mk.s),
        vk = mk.length > 1 && (Tk || Ck || Ik),
        Sk = Ik && mk.length < 2;
      if ((0, nk.d)(Pk, {
          attached: null !== Lk && !Sk
        }), (0, ck.useLayoutEffect)((() => {
          const kk = Pk.current,
            mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SegmentedToggleOptionSelected");
          kk && mk && (0, Xk.c)(kk, mk, "x")
        }), [Gk, Lk, Pk, vk]), null === Lk || Sk) return null;
      const uk = mk.map((kk => ({
        value: kk.value,
        label: (0, Uk.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": kk.value,
          children: [(0, Uk.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Uk.jsx)(Hk.d, {
              icon: kk.icon
            })
          }), (0, Uk.jsx)("span", {
            className: "MenuBarTabLabel",
            children: kk.label
          })]
        }),
        ariaLabel: kk.label
      })));
      return (0, xk.createPortal)((0, Uk.jsxs)("div", {
        ref: Pk,
        className: hk()({
          MenuBarTabsDropdown: vk,
          MenuBarTabs: !vk
        }),
        children: [vk && (0, Uk.jsx)(Zk.b, {
          options: uk,
          value: Gk,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: kk => {
            Qk(kk.value)
          }
        }), !vk && (0, Uk.jsx)(jk.d, {
          options: uk,
          value: Gk,
          padTabs: "2",
          ariaLabel: gk,
          reselectable: lk,
          onChange: Qk
        })]
      }), Lk)
    }
  },
  38955: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(68);

    function hk(kk) {
      let {
        attached: mk = !0,
        onWheel: Gk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const hk = (0, Qk.useRef)(Gk);
      hk.current = Gk, (0, Qk.useEffect)((() => {
        if (!mk) return;
        const Gk = kk.current;

        function Qk(kk) {
          var mk;
          null === (mk = hk.current) || void 0 === mk || mk.call(hk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || Gk.scrollWidth <= Gk.clientWidth || (kk.preventDefault(), Gk.scrollLeft += kk.deltaY)
        }
        return Gk.addEventListener("wheel", Qk, {
          passive: !1
        }), () => {
          Gk.removeEventListener("wheel", Qk)
        }
      }), [kk, mk])
    }
  },
  38935: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => Hk,
      h: () => ck,
      l: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(87);
    const ck = (0, Qk.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      xk = (0, Qk.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Hk(kk) {
      let {
        children: mk
      } = kk;
      const Gk = (0, Qk.useContext)(ck).page;
      return null === Gk ? null : (0, hk.createPortal)(mk, Gk)
    }

    function Jk(kk) {
      const mk = (0, Qk.useContext)(xk);
      (0, Qk.useLayoutEffect)((() => {
        if (kk) return mk((kk => kk + 1)), () => {
          mk((kk => kk - 1))
        }
      }), [kk, mk])
    }
  },
  38952: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck
    });
    var Qk = Gk(1807),
      hk = Gk(1322);

    function ck(kk) {
      let {
        icon: mk
      } = kk;
      return "string" === typeof mk ? (0, hk.jsx)(Qk.c, {
        name: mk
      }) : (0, hk.jsx)(mk, {})
    }
  },
  10438: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => jk
    });
    var Qk = Gk(68);
    const hk = "data-tab-swipe-ignore",
      ck = {
        [hk]: ""
      },
      xk = 60,
      Hk = 2.5,
      Jk = 700,
      dk = 24,
      Zk = `input, textarea, select, [contenteditable], [${hk}]`;

    function jk(kk, mk, Gk) {
      const hk = (0, Qk.useRef)(Gk);
      hk.current = Gk, (0, Qk.useEffect)((() => {
        const Gk = kk.current;
        if (!mk || null === Gk) return;
        let Qk = null;
        const ck = kk => {
            Qk = null;
            const mk = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || mk.clientX < dk || mk.clientX > window.innerWidth - dk || null !== kk.target.closest(Zk) || (Qk = {
              x: mk.clientX,
              y: mk.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          jk = kk => {
            const mk = Qk;
            if (Qk = null, null === mk || kk.touches.length > 0 || kk.timeStamp - mk.time > Jk) return;
            const ck = kk.changedTouches[0],
              dk = ck.clientX - mk.x,
              Zk = ck.clientY - mk.y;
            Math.abs(dk) >= xk && Math.abs(dk) >= Hk * Math.abs(Zk) && ! function(kk, mk) {
              for (let Gk = kk; null !== Gk && Gk !== mk; Gk = Gk.parentElement)
                if (Gk.scrollWidth > Gk.clientWidth + 1) {
                  const kk = getComputedStyle(Gk).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(mk.target, Gk) && hk.current(dk < 0 ? 1 : -1)
          },
          Mk = () => {
            Qk = null
          };
        return Gk.addEventListener("touchstart", ck, {
          passive: !0
        }), Gk.addEventListener("touchend", jk, {
          passive: !0
        }), Gk.addEventListener("touchcancel", Mk, {
          passive: !0
        }), () => {
          Gk.removeEventListener("touchstart", ck), Gk.removeEventListener("touchend", jk), Gk.removeEventListener("touchcancel", Mk)
        }
      }), [kk, mk])
    }
  },
  12999: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      d: () => Jk
    });
    var Qk = Gk(19),
      hk = Gk(1724),
      ck = Gk(110);
    const xk = {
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

    function Hk() {
      return (0, ck.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Jk = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, mk) {
        var Gk;
        if (!this.deps.enabled()) return;
        const Qk = xk[kk],
          hk = null !== mk && void 0 !== mk ? mk : Qk.pattern;
        if (null === hk) return void console.warn("No vibration pattern for", kk);
        const ck = this.deps.now();
        ck - this.lastAnyAt < 40 && Qk.priority < this.playingPriority || ck - (null !== (Gk = this.lastAt.get(kk)) && void 0 !== Gk ? Gk : -1 / 0) < Qk.minGapMs || ck < this.playingUntil && Qk.priority < this.playingPriority || (this.lastAt.set(kk, ck), this.lastAnyAt = ck, this.playingUntil = ck + hk.reduce(((kk, mk) => kk + mk), 0), this.playingPriority = Qk.priority, this.deps.vibrate(hk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => Hk() && Qk.b.get("isTouchScreen") && Qk.b.get("clientEscMenuOptions").vibration && !(0, hk.g)()
    })
  },
  39283: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = 10
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);