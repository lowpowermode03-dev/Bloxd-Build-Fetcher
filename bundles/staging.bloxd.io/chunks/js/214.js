export const id = 214;
export const ids = [214, 298];
export const modules = {
  42814: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      f: () => SD,
      j: () => FD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(5173),
      TD = aD(42840),
      vD = aD(42857),
      nD = aD(1522),
      sD = aD(42823),
      ID = aD(42854),
      uD = aD(1435);

    function yD(DD) {
      let {
        achievementKey: ED,
        unlockedAt: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, nD.H)(), vD = (0, kD.k)(ED), yD = TD.d.getDefinition(ED);
      if (!vD || !yD) return null;
      const SD = null === aD ? yD.title : `${yD.title}\n${cD("achievements:unlockedOn",{date:(0,ID.c)(mD.code,aD)})}`;
      return (0, uD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: SD,
        children: (0, uD.jsx)(sD.d, {
          scope: vD.scope,
          id: vD.name,
          locked: !1
        })
      })
    }

    function SD(DD) {
      var ED;
      let {
        unlock: aD,
        onPick: cD
      } = DD;
      const {
        t: mD
      } = (0, nD.H)(), kD = null === aD.achKey ? null : TD.d.getDefinition(aD.achKey);
      if (null !== aD.achKey && !kD) return null;
      const vD = null !== aD.achKey ? (0, uD.jsx)(yD, {
        achievementKey: aD.achKey,
        unlockedAt: aD.achUnlockedAt
      }) : (0, uD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: mD("achievements:secretTitle"),
        children: (0, uD.jsx)(CD, {
          scope: aD.achScope
        })
      });
      return cD ? (0, uD.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (ED = null === kD || void 0 === kD ? void 0 : kD.title) && void 0 !== ED ? ED : mD("achievements:secretTitle"),
        onClick: cD,
        children: vD
      }) : vD
    }

    function CD(DD) {
      let {
        scope: ED
      } = DD;
      return (0, uD.jsx)(sD.d, {
        scope: ED,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function FD(DD) {
      return TD.d.getKnownKeys(DD)
    }

    function jD(DD) {
      let {
        showcase: ED,
        compact: aD = !1,
        showsEmptySlots: cD = !1,
        onPick: kD
      } = DD;
      const nD = FD(ED);
      return (0, uD.jsx)("div", {
        className: mD()("AchievementShowcaseBanner", {
          Compact: aD
        }),
        children: Array.from({
          length: cD ? vD.c : nD.length
        }, ((DD, ED) => {
          const cD = ED < nD.length ? nD[ED] : null,
            vD = null === cD ? null : TD.d.getDefinition(cD),
            sD = (0, uD.jsxs)(uD.Fragment, {
              children: [null !== cD && (0, uD.jsx)(yD, {
                achievementKey: cD,
                unlockedAt: null
              }), !aD && vD && (0, uD.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: vD.title
              })]
            });
          return kD && null !== cD && vD ? (0, uD.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": vD.title,
            onClick: () => {
              kD(cD)
            },
            children: sD
          }, cD) : (0, uD.jsx)("div", {
            className: mD()("AchievementShowcaseSlot", {
              Empty: null === vD
            }),
            children: sD
          }, null !== cD && void 0 !== cD ? cD : `empty${ED}`)
        }))
      })
    }
  },
  45330: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      PlayerProfileAchievements: () => GD,
      default: () => ND
    });
    aD(42806);
    var cD = aD(70),
      mD = aD(42397),
      kD = aD(1522),
      TD = aD(45337),
      vD = aD(45341),
      nD = aD(45343),
      sD = aD(1870),
      ID = aD(45263),
      uD = aD(45352),
      yD = aD(1642),
      SD = aD(42866),
      CD = aD(1435);

    function FD(DD) {
      let {
        player: ED,
        own: aD,
        openOnKey: cD
      } = DD;
      const mD = (0, SD.usePlayerAchievements)({
        ...(0, SD.getPlayerAchievementsRequest)(ED),
        achAll: !0
      });
      return (0, CD.jsx)(jD, {
        name: ED.name,
        state: mD,
        own: aD,
        openOnKey: cD
      })
    }

    function jD(DD) {
      let {
        name: ED,
        state: aD,
        own: cD = null,
        openOnKey: mD = null
      } = DD;
      const {
        t: vD
      } = (0, kD.H)(), sD = (0, ID.d)(), SD = "loaded" === aD.status ? aD.response : null, FD = (0, nD.g)(SD, cD), {
        snapshot: jD
      } = FD, VD = {
        claims: FD.claims,
        saveShowcase: FD.saveShowcase,
        rarities: sD,
        friends: null
      };
      return (0, CD.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, CD.jsx)(yD.e, {
          children: vD("achievements:playerAchievements", {
            name: ED
          })
        }), jD && (0, CD.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, CD.jsx)(TD.d, {
            level: jD.level
          })
        }), "loading" === aD.status && (0, CD.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === aD.status || SD && !jD) && (0, CD.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: vD("achievements:loadFailed")
        }), jD && (0, CD.jsx)(uD.b, {
          snapshot: jD,
          context: VD,
          openOnKey: mD,
          tabsInMenuBar: !1
        })]
      })
    }
    var VD = aD(45283),
      eD = aD(42814),
      bD = aD(42854),
      WD = aD(45349),
      wD = aD(42868),
      MD = aD(2012),
      AD = aD(45361);

    function PD(DD) {
      let {
        claim: ED,
        onClaim: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, kD.H)(), TD = mD.code, vD = (0, AD.h)(ED.keys.join()), nD = ED.keys.length, sD = nD > 0, ID = (0, bD.M)(cD, TD, ED.xp);
      let uD = null;
      if (ED.inGames > 0) {
        const DD = {
          count: ED.inGames.toLocaleString(TD)
        };
        uD = null === ED.inGameScope ? cD(sD ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", DD) : cD(sD ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...DD,
          game: (0, bD.w)(cD, ED.inGameScope)
        })
      }
      return (0, CD.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [nD > 0 && (0, CD.jsx)(MD.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: vD.claiming,
          onClick: () => {
            vD.send((() => aD(ED.keys)))
          },
          children: [1 === nD ? cD("achievements:profileClaimOne") : cD("achievements:profileClaimMany", {
            count: nD.toLocaleString(TD)
          }), ...null === ID ? [] : [ID]].join(" \xb7 ")
        }), vD.failed && (0, CD.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: cD("achievements:claimFailed")
        }), null !== uD && (0, CD.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: uD
        })]
      })
    }

    function ND(DD) {
      let {
        player: ED,
        isOwnProfile: aD,
        onSettled: mD
      } = DD;
      const kD = (0, SD.usePlayerAchievements)((0, SD.getPlayerAchievementsRequest)(ED)),
        TD = (0, cD.useRef)({
          name: ED.name,
          state: kD
        }),
        ID = TD.current,
        uD = "loaded" === ID.state.status && ID.name !== ED.name;
      ("loaded" === kD.status || "failed" === kD.status && !uD) && (TD.current = {
        name: ED.name,
        state: kD
      });
      const yD = TD.current.state,
        jD = "loading" !== yD.status;
      return (0, cD.useEffect)((() => {
        jD && mD()
      }), [jD, mD]), (0, CD.jsx)(GD, {
        state: yD,
        isOwnProfile: aD,
        onClaim: vD.c,
        onSeeAll: DD => {
          ! function(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            sD.NotificationProvider.showCustomPopup({
              body: (0, CD.jsx)(FD, {
                player: DD,
                own: ED,
                openOnKey: aD
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(ED, aD ? nD.b : null, DD)
        }
      })
    }

    function GD(DD) {
      var ED;
      let {
        state: aD,
        isOwnProfile: cD,
        onClaim: mD,
        onSeeAll: TD
      } = DD;
      const {
        t: vD
      } = (0, kD.H)(), nD = (0, WD.c)(), sD = "loaded" === aD.status ? aD.response.achView : void 0;
      if (null === sD || sD && !(0, wD.k)(sD, cD)) return null;
      const ID = "loaded" === aD.status && cD ? aD.response.achOwnClaimable : null;
      return (0, CD.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, CD.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: vD("achievementsTab:name")
        }), "loading" === aD.status && (0, CD.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === aD.status && (0, CD.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: vD("achievements:loadFailed")
        }), sD && ((null !== (ED = sD.achXp) && void 0 !== ED ? ED : 0) > 0 || (0, wD.j)(sD) ? (0, CD.jsx)(tD, {
          view: sD,
          isOwnProfile: cD,
          claim: ID && (0, wD.d)(ID, nD),
          onClaim: mD,
          onSeeAll: TD
        }) : (0, CD.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: vD("achievements:noRecordYet")
        }))]
      })
    }

    function tD(DD) {
      var ED;
      let {
        view: aD,
        isOwnProfile: vD,
        claim: nD,
        onClaim: sD,
        onSeeAll: ID
      } = DD;
      const {
        t: uD,
        selectedLanguage: yD
      } = (0, kD.H)(), [SD, FD] = (0, cD.useState)(!1), jD = (0, eD.j)(aD.achShowcase), WD = (0, wD.i)(aD), MD = (0, wD.g)(WD.length), AD = (0, wD.c)(aD);
      return (0, CD.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [mD.e && (0, CD.jsx)(TD.d, {
          level: (0, mD.o)(null !== (ED = aD.achXp) && void 0 !== ED ? ED : 0),
          totalXp: vD ? aD.achXp : void 0
        }), nD && (0, CD.jsx)(PD, {
          claim: nD,
          onClaim: sD
        }), (jD.length > 0 || vD) && (0, CD.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, CD.jsx)(eD.c, {
            showcase: jD,
            showsEmptySlots: vD,
            onPick: ID
          }), vD && 0 === jD.length && (0, CD.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: uD("achievements:showcaseHint")
          })]
        }), WD.length > 0 && (0, CD.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (SD ? WD : WD.slice(0, MD)).map((DD => (0, CD.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, CD.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, bD.w)(uD, DD.achScope)
            }), (0, CD.jsx)(VD.e, {
              value: DD.achUnlocked,
              target: DD.achTotal,
              compact: !0
            })]
          }, DD.achScope)))
        }), MD < WD.length && (0, CD.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": SD,
          onClick: () => {
            FD(!SD)
          },
          children: SD ? uD("achievements:showLess") : uD("achievements:moreGames", {
            count: (WD.length - MD).toLocaleString(yD.code)
          })
        }), AD.length > 0 && (0, CD.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, CD.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: uD("achievements:latest")
          }), AD.map(((DD, ED) => {
            var aD;
            return (0, CD.jsx)(eD.f, {
              unlock: DD,
              onPick: () => {
                ID(DD.achKey)
              }
            }, null !== (aD = DD.achKey) && void 0 !== aD ? aD : `secret${ED}`)
          }))]
        }), (0, CD.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            ID(null)
          },
          children: uD("achievements:seeAll")
        })]
      })
    }
  },
  42868: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      d: () => nD,
      g: () => uD,
      i: () => sD,
      j: () => TD,
      k: () => vD
    });
    var cD = aD(42840),
      mD = aD(5182),
      kD = aD(5173);

    function TD(DD) {
      return DD.achRecent.length > 0 || DD.achSets.some((DD => DD.achUnlocked > 0))
    }

    function vD(DD, ED) {
      var aD;
      return ED || (null !== (aD = DD.achXp) && void 0 !== aD ? aD : 0) > 0 || TD(DD)
    }

    function nD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD.d;
      const TD = [],
        vD = [];
      let nD = 0;
      for (const cD of DD) {
        const DD = aD.getDefinition(cD);
        DD && aD.givesClaimAt(cD, ED) && (aD.isClaimableIn(cD, []) ? (TD.push(cD), nD += (0, mD._)(DD)) : vD.push((0, kD.k)(cD).scope))
      }
      if (0 === TD.length && 0 === vD.length) return null;
      const sD = new Set(vD);
      return {
        keys: TD,
        xp: nD,
        inGames: vD.length,
        inGameScope: 1 === sD.size ? [...sD][0] : null
      }
    }

    function sD(DD) {
      return DD.achSets.filter((DD => DD.achScope !== mD.db && DD.achUnlocked > 0)).sort(((DD, ED) => ED.achUnlocked - DD.achUnlocked || ED.achUnlocked / ED.achTotal - DD.achUnlocked / DD.achTotal))
    }
    const ID = 4;

    function uD(DD) {
      return DD > ID + 1 ? ID : DD
    }

    function yD(DD) {
      return DD.achRecent.filter((ED => null === ED.achKey || !DD.achShowcase.includes(ED.achKey)))
    }
  },
  39860: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(85),
      vD = aD(39866),
      nD = aD(39844),
      sD = aD(11187),
      ID = aD(6082),
      uD = aD(5867),
      yD = aD(1450),
      SD = aD(39868),
      CD = aD(1170),
      FD = aD(6087),
      jD = aD(1435);

    function VD(DD) {
      let {
        tabs: ED,
        value: aD,
        onChange: cD,
        ariaLabel: VD,
        reselectable: eD,
        rowRef: bD,
        swipeable: WD = !1,
        dropdown: wD = !1
      } = DD;
      const MD = (0, kD.useRef)(null),
        AD = null !== bD && void 0 !== bD ? bD : MD,
        {
          tabs: PD,
          body: ND,
          pageTabs: GD
        } = (0, kD.useContext)(nD.m);
      (0, sD.i)(ND, WD && null !== PD, (DD => {
        const mD = ED.findIndex((DD => DD.value === aD)),
          kD = ED[mD + DD];
        void 0 !== kD && cD(kD.value)
      }));
      const tD = (0, CD.k)(yD.o),
        KD = ED.length > 1 && (tD || wD || GD),
        HD = GD && ED.length < 2;
      if ((0, SD.b)(AD, {
          attached: null !== PD && !HD
        }), (0, kD.useLayoutEffect)((() => {
          const DD = AD.current,
            ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SegmentedToggleOptionSelected");
          DD && ED && (0, FD.b)(DD, ED, "x")
        }), [aD, PD, AD, KD]), null === PD || HD) return null;
      const QD = ED.map((DD => ({
        value: DD.value,
        label: (0, jD.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": DD.value,
          children: [(0, jD.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, jD.jsx)(vD.e, {
              icon: DD.icon
            })
          }), (0, jD.jsx)("span", {
            className: "MenuBarTabLabel",
            children: DD.label
          })]
        }),
        ariaLabel: DD.label
      })));
      return (0, TD.createPortal)((0, jD.jsxs)("div", {
        ref: AD,
        className: mD()({
          MenuBarTabsDropdown: KD,
          MenuBarTabs: !KD
        }),
        children: [KD && (0, jD.jsx)(ID.c, {
          options: QD,
          value: aD,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: DD => {
            cD(DD.value)
          }
        }), !KD && (0, jD.jsx)(uD.c, {
          options: QD,
          value: aD,
          padTabs: "2",
          ariaLabel: VD,
          reselectable: eD,
          onChange: cD
        })]
      }), PD)
    }
  },
  39868: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    var cD = aD(70);

    function mD(DD) {
      let {
        attached: ED = !0,
        onWheel: aD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const mD = (0, cD.useRef)(aD);
      mD.current = aD, (0, cD.useEffect)((() => {
        if (!ED) return;
        const aD = DD.current;

        function cD(DD) {
          var ED;
          null === (ED = mD.current) || void 0 === ED || ED.call(mD), Math.abs(DD.deltaY) <= Math.abs(DD.deltaX) || aD.scrollWidth <= aD.clientWidth || (DD.preventDefault(), aD.scrollLeft += DD.deltaY)
        }
        return aD.addEventListener("wheel", cD, {
          passive: !1
        }), () => {
          aD.removeEventListener("wheel", cD)
        }
      }), [DD, ED])
    }
  },
  39844: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => vD,
      m: () => kD,
      p: () => nD
    });
    var cD = aD(70),
      mD = aD(85);
    const kD = (0, cD.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      TD = (0, cD.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function vD(DD) {
      let {
        children: ED
      } = DD;
      const aD = (0, cD.useContext)(kD).page;
      return null === aD ? null : (0, mD.createPortal)(ED, aD)
    }

    function nD(DD) {
      const ED = (0, cD.useContext)(TD);
      (0, cD.useLayoutEffect)((() => {
        if (DD) return ED((DD => DD + 1)), () => {
          ED((DD => DD - 1))
        }
      }), [DD, ED])
    }
  },
  39866: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(1911),
      mD = aD(1435);

    function kD(DD) {
      let {
        icon: ED
      } = DD;
      return "string" === typeof ED ? (0, mD.jsx)(cD.e, {
        name: ED
      }) : (0, mD.jsx)(ED, {})
    }
  },
  11187: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => uD
    });
    var cD = aD(70);
    const mD = "data-tab-swipe-ignore",
      kD = {
        [mD]: ""
      },
      TD = 60,
      vD = 2.5,
      nD = 700,
      sD = 24,
      ID = `input, textarea, select, [contenteditable], [${mD}]`;

    function uD(DD, ED, aD) {
      const mD = (0, cD.useRef)(aD);
      mD.current = aD, (0, cD.useEffect)((() => {
        const aD = DD.current;
        if (!ED || null === aD) return;
        let cD = null;
        const kD = DD => {
            cD = null;
            const ED = DD.touches[0];
            1 !== DD.touches.length || !(DD.target instanceof Element) || ED.clientX < sD || ED.clientX > window.innerWidth - sD || null !== DD.target.closest(ID) || (cD = {
              x: ED.clientX,
              y: ED.clientY,
              time: DD.timeStamp,
              target: DD.target
            })
          },
          uD = DD => {
            const ED = cD;
            if (cD = null, null === ED || DD.touches.length > 0 || DD.timeStamp - ED.time > nD) return;
            const kD = DD.changedTouches[0],
              sD = kD.clientX - ED.x,
              ID = kD.clientY - ED.y;
            Math.abs(sD) >= TD && Math.abs(sD) >= vD * Math.abs(ID) && ! function(DD, ED) {
              for (let aD = DD; null !== aD && aD !== ED; aD = aD.parentElement)
                if (aD.scrollWidth > aD.clientWidth + 1) {
                  const DD = getComputedStyle(aD).overflowX;
                  if ("auto" === DD || "scroll" === DD) return !0
                } return !1
            }(ED.target, aD) && mD.current(sD < 0 ? 1 : -1)
          },
          yD = () => {
            cD = null
          };
        return aD.addEventListener("touchstart", kD, {
          passive: !0
        }), aD.addEventListener("touchend", uD, {
          passive: !0
        }), aD.addEventListener("touchcancel", yD, {
          passive: !0
        }), () => {
          aD.removeEventListener("touchstart", kD), aD.removeEventListener("touchend", uD), aD.removeEventListener("touchcancel", yD)
        }
      }), [DD, ED])
    }
  },
  13822: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => nD
    });
    var cD = aD(25),
      mD = aD(1815),
      kD = aD(104);
    const TD = {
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

    function vD() {
      return (0, kD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const nD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, ED) {
        var aD;
        if (!this.deps.enabled()) return;
        const cD = TD[DD],
          mD = null !== ED && void 0 !== ED ? ED : cD.pattern;
        if (null === mD) return void console.warn("No vibration pattern for", DD);
        const kD = this.deps.now();
        kD - this.lastAnyAt < 40 && cD.priority < this.playingPriority || kD - (null !== (aD = this.lastAt.get(DD)) && void 0 !== aD ? aD : -1 / 0) < cD.minGapMs || kD < this.playingUntil && cD.priority < this.playingPriority || (this.lastAt.set(DD, kD), this.lastAnyAt = kD, this.playingUntil = kD + mD.reduce(((DD, ED) => DD + ED), 0), this.playingPriority = cD.priority, this.deps.vibrate(mD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => vD() && cD.d.get("isTouchScreen") && cD.d.get("clientEscMenuOptions").vibration && !(0, mD.f)()
    })
  },
  40229: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = 10
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);