export const id = 209;
export const ids = [209, 292];
export const modules = {
  41930: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      g: () => LV,
      i: () => RV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(4497),
      fV = FV(41940),
      KV = FV(41970),
      yV = FV(1565),
      IV = FV(41933),
      dV = FV(41961),
      XV = FV(1444);

    function MV(VV) {
      let {
        achievementKey: GV,
        unlockedAt: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, yV.D)(), KV = (0, lV.n)(GV), MV = fV.e.getDefinition(GV);
      if (!KV || !MV) return null;
      const LV = null === FV ? MV.title : `${MV.title}\n${kV("achievements:unlockedOn",{date:(0,dV.e)(iV.code,FV)})}`;
      return (0, XV.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LV,
        children: (0, XV.jsx)(IV.d, {
          scope: KV.scope,
          id: KV.name,
          locked: !1
        })
      })
    }

    function LV(VV) {
      var GV;
      let {
        unlock: FV,
        onPick: kV
      } = VV;
      const {
        t: iV
      } = (0, yV.D)(), lV = null === FV.achKey ? null : fV.e.getDefinition(FV.achKey);
      if (null !== FV.achKey && !lV) return null;
      const KV = null !== FV.achKey ? (0, XV.jsx)(MV, {
        achievementKey: FV.achKey,
        unlockedAt: FV.achUnlockedAt
      }) : (0, XV.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: iV("achievements:secretTitle"),
        children: (0, XV.jsx)(jV, {
          scope: FV.achScope
        })
      });
      return kV ? (0, XV.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (GV = null === lV || void 0 === lV ? void 0 : lV.title) && void 0 !== GV ? GV : iV("achievements:secretTitle"),
        onClick: kV,
        children: KV
      }) : KV
    }

    function jV(VV) {
      let {
        scope: GV
      } = VV;
      return (0, XV.jsx)(IV.d, {
        scope: GV,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function RV(VV) {
      return fV.e.getKnownKeys(VV)
    }

    function eV(VV) {
      let {
        showcase: GV,
        compact: FV = !1,
        showsEmptySlots: kV = !1,
        onPick: lV
      } = VV;
      const yV = RV(GV);
      return (0, XV.jsx)("div", {
        className: iV()("AchievementShowcaseBanner", {
          Compact: FV
        }),
        children: Array.from({
          length: kV ? KV.i : yV.length
        }, ((VV, GV) => {
          const kV = GV < yV.length ? yV[GV] : null,
            KV = null === kV ? null : fV.e.getDefinition(kV),
            IV = (0, XV.jsxs)(XV.Fragment, {
              children: [null !== kV && (0, XV.jsx)(MV, {
                achievementKey: kV,
                unlockedAt: null
              }), !FV && KV && (0, XV.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: KV.title
              })]
            });
          return lV && null !== kV && KV ? (0, XV.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": KV.title,
            onClick: () => {
              lV(kV)
            },
            children: IV
          }, kV) : (0, XV.jsx)("div", {
            className: iV()("AchievementShowcaseSlot", {
              Empty: null === KV
            }),
            children: IV
          }, null !== kV && void 0 !== kV ? kV : `empty${GV}`)
        }))
      })
    }
  },
  44485: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      PlayerProfileAchievements: () => cV,
      default: () => TV
    });
    FV(41924);
    var kV = FV(76),
      iV = FV(41541),
      lV = FV(1565),
      fV = FV(44489),
      KV = FV(44497),
      yV = FV(44506),
      IV = FV(1863),
      dV = FV(44403),
      XV = FV(44526),
      MV = FV(1683),
      LV = FV(41979),
      jV = FV(1444);

    function RV(VV) {
      let {
        player: GV,
        own: FV,
        openOnKey: kV
      } = VV;
      const iV = (0, LV.usePlayerAchievements)({
        ...(0, LV.getPlayerAchievementsRequest)(GV),
        achAll: !0
      });
      return (0, jV.jsx)(eV, {
        name: GV.name,
        state: iV,
        own: FV,
        openOnKey: kV
      })
    }

    function eV(VV) {
      let {
        name: GV,
        state: FV,
        own: kV = null,
        openOnKey: iV = null
      } = VV;
      const {
        t: KV
      } = (0, lV.D)(), IV = (0, dV.c)(), LV = "loaded" === FV.status ? FV.response : null, RV = (0, yV.i)(LV, kV), {
        snapshot: eV
      } = RV, gV = {
        claims: RV.claims,
        saveShowcase: RV.saveShowcase,
        rarities: IV,
        friends: null
      };
      return (0, jV.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, jV.jsx)(MV.d, {
          children: KV("achievements:playerAchievements", {
            name: GV
          })
        }), eV && (0, jV.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, jV.jsx)(fV.d, {
            level: eV.level
          })
        }), "loading" === FV.status && (0, jV.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === FV.status || LV && !eV) && (0, jV.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: KV("achievements:loadFailed")
        }), eV && (0, jV.jsx)(XV.b, {
          snapshot: eV,
          context: gV,
          openOnKey: iV,
          tabsInMenuBar: !1
        })]
      })
    }
    var gV = FV(44435),
      YV = FV(41930),
      wV = FV(41961),
      oV = FV(44522),
      OV = FV(41984),
      tV = FV(1979),
      qV = FV(44531);

    function AV(VV) {
      let {
        claim: GV,
        onClaim: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, lV.D)(), fV = iV.code, KV = (0, qV.e)(GV.keys.join()), yV = GV.keys.length, IV = yV > 0, dV = (0, wV.I)(kV, fV, GV.xp);
      let XV = null;
      if (GV.inGames > 0) {
        const VV = {
          count: GV.inGames.toLocaleString(fV)
        };
        XV = null === GV.inGameScope ? kV(IV ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", VV) : kV(IV ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...VV,
          game: (0, wV.t)(kV, GV.inGameScope)
        })
      }
      return (0, jV.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [yV > 0 && (0, jV.jsx)(tV.h, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: KV.claiming,
          onClick: () => {
            KV.send((() => FV(GV.keys)))
          },
          children: [1 === yV ? kV("achievements:profileClaimOne") : kV("achievements:profileClaimMany", {
            count: yV.toLocaleString(fV)
          }), ...null === dV ? [] : [dV]].join(" \xb7 ")
        }), KV.failed && (0, jV.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: kV("achievements:claimFailed")
        }), null !== XV && (0, jV.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: XV
        })]
      })
    }

    function TV(VV) {
      let {
        player: GV,
        isOwnProfile: FV
      } = VV;
      const kV = (0, LV.usePlayerAchievements)((0, LV.getPlayerAchievementsRequest)(GV));
      return (0, jV.jsx)(cV, {
        state: kV,
        isOwnProfile: FV,
        onClaim: KV.c,
        onSeeAll: VV => {
          ! function(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            IV.NotificationProvider.showCustomPopup({
              body: (0, jV.jsx)(RV, {
                player: VV,
                own: GV,
                openOnKey: FV
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(GV, FV ? yV.b : null, VV)
        }
      })
    }

    function cV(VV) {
      var GV;
      let {
        state: FV,
        isOwnProfile: kV,
        onClaim: iV,
        onSeeAll: fV
      } = VV;
      const {
        t: KV
      } = (0, lV.D)(), yV = (0, oV.e)(), IV = "loaded" === FV.status ? FV.response.achView : void 0;
      if (null === IV || IV && !(0, OV.p)(IV, kV)) return null;
      const dV = "loaded" === FV.status && kV ? FV.response.achOwnClaimable : null;
      return (0, jV.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, jV.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: KV("achievements:tab")
        }), "loading" === FV.status && (0, jV.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === FV.status && (0, jV.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: KV("achievements:loadFailed")
        }), IV && ((null !== (GV = IV.achXp) && void 0 !== GV ? GV : 0) > 0 || (0, OV.n)(IV) ? (0, jV.jsx)(pV, {
          view: IV,
          isOwnProfile: kV,
          claim: dV && (0, OV.g)(dV, yV),
          onClaim: iV,
          onSeeAll: fV
        }) : (0, jV.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: KV("achievements:noRecordYet")
        }))]
      })
    }

    function pV(VV) {
      var GV;
      let {
        view: FV,
        isOwnProfile: KV,
        claim: yV,
        onClaim: IV,
        onSeeAll: dV
      } = VV;
      const {
        t: XV,
        selectedLanguage: MV
      } = (0, lV.D)(), [LV, RV] = (0, kV.useState)(!1), eV = (0, YV.i)(FV.achShowcase), oV = (0, OV.m)(FV), tV = (0, OV.i)(oV.length), qV = (0, OV.d)(FV);
      return (0, jV.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [iV.b && (0, jV.jsx)(fV.d, {
          level: (0, iV.h)(null !== (GV = FV.achXp) && void 0 !== GV ? GV : 0),
          totalXp: KV ? FV.achXp : void 0
        }), yV && (0, jV.jsx)(AV, {
          claim: yV,
          onClaim: IV
        }), (eV.length > 0 || KV) && (0, jV.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, jV.jsx)(YV.e, {
            showcase: eV,
            showsEmptySlots: KV,
            onPick: dV
          }), KV && 0 === eV.length && (0, jV.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: XV("achievements:showcaseHint")
          })]
        }), oV.length > 0 && (0, jV.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (LV ? oV : oV.slice(0, tV)).map((VV => (0, jV.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, jV.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, wV.t)(XV, VV.achScope)
            }), (0, jV.jsx)(gV.e, {
              value: VV.achUnlocked,
              target: VV.achTotal,
              compact: !0
            })]
          }, VV.achScope)))
        }), tV < oV.length && (0, jV.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": LV,
          onClick: () => {
            RV(!LV)
          },
          children: LV ? XV("achievements:showLess") : XV("achievements:moreGames", {
            count: (oV.length - tV).toLocaleString(MV.code)
          })
        }), qV.length > 0 && (0, jV.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, jV.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: XV("achievements:latest")
          }), qV.map(((VV, GV) => {
            var FV;
            return (0, jV.jsx)(YV.g, {
              unlock: VV,
              onPick: () => {
                dV(VV.achKey)
              }
            }, null !== (FV = VV.achKey) && void 0 !== FV ? FV : `secret${GV}`)
          }))]
        }), (0, jV.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            dV(null)
          },
          children: XV("achievements:seeAll")
        })]
      })
    }
  },
  41984: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      g: () => yV,
      i: () => XV,
      m: () => IV,
      n: () => fV,
      p: () => KV
    });
    var kV = FV(41940),
      iV = FV(4500),
      lV = FV(4497);

    function fV(VV) {
      return VV.achRecent.length > 0 || VV.achSets.some((VV => VV.achUnlocked > 0))
    }

    function KV(VV, GV) {
      var FV;
      return GV || (null !== (FV = VV.achXp) && void 0 !== FV ? FV : 0) > 0 || fV(VV)
    }

    function yV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV.e;
      const fV = [],
        KV = [];
      let yV = 0;
      for (const kV of VV) {
        const VV = FV.getDefinition(kV);
        VV && FV.givesClaimAt(kV, GV) && (FV.isClaimableIn(kV, []) ? (fV.push(kV), yV += (0, iV.Q)(VV)) : KV.push((0, lV.n)(kV).scope))
      }
      if (0 === fV.length && 0 === KV.length) return null;
      const IV = new Set(KV);
      return {
        keys: fV,
        xp: yV,
        inGames: KV.length,
        inGameScope: 1 === IV.size ? [...IV][0] : null
      }
    }

    function IV(VV) {
      return VV.achSets.filter((VV => VV.achScope !== iV.V && VV.achUnlocked > 0)).sort(((VV, GV) => GV.achUnlocked - VV.achUnlocked || GV.achUnlocked / GV.achTotal - VV.achUnlocked / VV.achTotal))
    }
    const dV = 4;

    function XV(VV) {
      return VV > dV + 1 ? dV : VV
    }

    function MV(VV) {
      return VV.achRecent.filter((GV => null === GV.achKey || !VV.achShowcase.includes(GV.achKey)))
    }
  },
  39069: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(89),
      KV = FV(39073),
      yV = FV(39059),
      IV = FV(10465),
      dV = FV(5288),
      XV = FV(5086),
      MV = FV(1463),
      LV = FV(39077),
      jV = FV(1186),
      RV = FV(5293),
      eV = FV(1444);

    function gV(VV) {
      let {
        tabs: GV,
        value: FV,
        onChange: kV,
        ariaLabel: gV,
        reselectable: YV,
        rowRef: wV,
        swipeable: oV = !1,
        dropdown: OV = !1
      } = VV;
      const tV = (0, lV.useRef)(null),
        qV = null !== wV && void 0 !== wV ? wV : tV,
        {
          tabs: AV,
          body: TV,
          pageTabs: cV
        } = (0, lV.useContext)(yV.h);
      (0, IV.e)(TV, oV && null !== AV, (VV => {
        const iV = GV.findIndex((VV => VV.value === FV)),
          lV = GV[iV + VV];
        void 0 !== lV && kV(lV.value)
      }));
      const pV = (0, jV.g)(MV.v),
        aV = GV.length > 1 && (pV || OV || cV),
        BV = cV && GV.length < 2;
      if ((0, LV.b)(qV, {
          attached: null !== AV && !BV
        }), (0, lV.useLayoutEffect)((() => {
          const VV = qV.current,
            GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".SegmentedToggleOptionSelected");
          VV && GV && (0, RV.d)(VV, GV, "x")
        }), [FV, AV, qV, aV]), null === AV || BV) return null;
      const mV = GV.map((VV => ({
        value: VV.value,
        label: (0, eV.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": VV.value,
          children: [(0, eV.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, eV.jsx)(KV.d, {
              icon: VV.icon
            })
          }), (0, eV.jsx)("span", {
            className: "MenuBarTabLabel",
            children: VV.label
          })]
        }),
        ariaLabel: VV.label
      })));
      return (0, fV.createPortal)((0, eV.jsxs)("div", {
        ref: qV,
        className: iV()({
          MenuBarTabsDropdown: aV,
          MenuBarTabs: !aV
        }),
        children: [aV && (0, eV.jsx)(dV.b, {
          options: mV,
          value: FV,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: VV => {
            kV(VV.value)
          }
        }), !aV && (0, eV.jsx)(XV.c, {
          options: mV,
          value: FV,
          padTabs: "2",
          ariaLabel: gV,
          reselectable: YV,
          onChange: kV
        })]
      }), AV)
    }
  },
  39077: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(76);

    function iV(VV) {
      let {
        attached: GV = !0,
        onWheel: FV
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iV = (0, kV.useRef)(FV);
      iV.current = FV, (0, kV.useEffect)((() => {
        if (!GV) return;
        const FV = VV.current;

        function kV(VV) {
          var GV;
          null === (GV = iV.current) || void 0 === GV || GV.call(iV), Math.abs(VV.deltaY) <= Math.abs(VV.deltaX) || FV.scrollWidth <= FV.clientWidth || (VV.preventDefault(), FV.scrollLeft += VV.deltaY)
        }
        return FV.addEventListener("wheel", kV, {
          passive: !1
        }), () => {
          FV.removeEventListener("wheel", kV)
        }
      }), [VV, GV])
    }
  },
  39059: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      e: () => KV,
      h: () => lV,
      j: () => yV
    });
    var kV = FV(76),
      iV = FV(89);
    const lV = (0, kV.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      fV = (0, kV.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function KV(VV) {
      let {
        children: GV
      } = VV;
      const FV = (0, kV.useContext)(lV).page;
      return null === FV ? null : (0, iV.createPortal)(GV, FV)
    }

    function yV(VV) {
      const GV = (0, kV.useContext)(fV);
      (0, kV.useLayoutEffect)((() => {
        if (VV) return GV((VV => VV + 1)), () => {
          GV((VV => VV - 1))
        }
      }), [VV, GV])
    }
  },
  39073: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV
    });
    var kV = FV(1897),
      iV = FV(1444);

    function lV(VV) {
      let {
        icon: GV
      } = VV;
      return "string" === typeof GV ? (0, iV.jsx)(kV.e, {
        name: GV
      }) : (0, iV.jsx)(GV, {})
    }
  },
  10465: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      e: () => XV
    });
    var kV = FV(76);
    const iV = "data-tab-swipe-ignore",
      lV = {
        [iV]: ""
      },
      fV = 60,
      KV = 2.5,
      yV = 700,
      IV = 24,
      dV = `input, textarea, select, [contenteditable], [${iV}]`;

    function XV(VV, GV, FV) {
      const iV = (0, kV.useRef)(FV);
      iV.current = FV, (0, kV.useEffect)((() => {
        const FV = VV.current;
        if (!GV || null === FV) return;
        let kV = null;
        const lV = VV => {
            kV = null;
            const GV = VV.touches[0];
            1 !== VV.touches.length || !(VV.target instanceof Element) || GV.clientX < IV || GV.clientX > window.innerWidth - IV || null !== VV.target.closest(dV) || (kV = {
              x: GV.clientX,
              y: GV.clientY,
              time: VV.timeStamp,
              target: VV.target
            })
          },
          XV = VV => {
            const GV = kV;
            if (kV = null, null === GV || VV.touches.length > 0 || VV.timeStamp - GV.time > yV) return;
            const lV = VV.changedTouches[0],
              IV = lV.clientX - GV.x,
              dV = lV.clientY - GV.y;
            Math.abs(IV) >= fV && Math.abs(IV) >= KV * Math.abs(dV) && ! function(VV, GV) {
              for (let FV = VV; null !== FV && FV !== GV; FV = FV.parentElement)
                if (FV.scrollWidth > FV.clientWidth + 1) {
                  const VV = getComputedStyle(FV).overflowX;
                  if ("auto" === VV || "scroll" === VV) return !0
                } return !1
            }(GV.target, FV) && iV.current(IV < 0 ? 1 : -1)
          },
          MV = () => {
            kV = null
          };
        return FV.addEventListener("touchstart", lV, {
          passive: !0
        }), FV.addEventListener("touchend", XV, {
          passive: !0
        }), FV.addEventListener("touchcancel", MV, {
          passive: !0
        }), () => {
          FV.removeEventListener("touchstart", lV), FV.removeEventListener("touchend", XV), FV.removeEventListener("touchcancel", MV)
        }
      }), [VV, GV])
    }
  },
  13027: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      d: () => yV
    });
    var kV = FV(21),
      iV = FV(1837),
      lV = FV(116);
    const fV = {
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

    function KV() {
      return (0, lV.isMobile)() && "function" === typeof navigator.vibrate
    }
    const yV = new class {
      constructor(VV) {
        this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(VV, GV) {
        var FV;
        if (!this.deps.enabled()) return;
        const kV = fV[VV],
          iV = null !== GV && void 0 !== GV ? GV : kV.pattern;
        if (null === iV) return void console.warn("No vibration pattern for", VV);
        const lV = this.deps.now();
        lV - this.lastAnyAt < 40 && kV.priority < this.playingPriority || lV - (null !== (FV = this.lastAt.get(VV)) && void 0 !== FV ? FV : -1 / 0) < kV.minGapMs || lV < this.playingUntil && kV.priority < this.playingPriority || (this.lastAt.set(VV, lV), this.lastAnyAt = lV, this.playingUntil = lV + iV.reduce(((VV, GV) => VV + GV), 0), this.playingPriority = kV.priority, this.deps.vibrate(iV))
      }
    }({
      vibrate: VV => {
        navigator.vibrate([...VV])
      },
      now: () => performance.now(),
      enabled: () => KV() && kV.e.get("isTouchScreen") && kV.e.get("clientEscMenuOptions").vibration && !(0, iV.d)()
    })
  },
  39427: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = 10
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);