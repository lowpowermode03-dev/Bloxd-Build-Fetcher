export const id = 356;
export const ids = [356];
export const modules = {
  45519: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => wp
    });
    var EU = aU(76),
      cU = aU(89),
      XU = aU(1423),
      dU = aU.n(XU),
      HU = aU(5324),
      sU = aU(43092),
      hU = aU(1609),
      DU = aU(40115),
      vU = aU(2378),
      AU = aU(45521),
      nU = aU(45461),
      MU = aU(2018),
      KU = aU(1906),
      VU = aU(1932),
      bU = aU(45529),
      CU = aU(45454),
      rU = aU(428),
      TU = aU(139);
    const fU = 5;

    function WU(UU, pU, aU) {
      const EU = (0, TU.c)(UU.achHeld, pU);
      if (!EU) return null;
      const cU = EU.achNamed.map((pU => UU.achFriends[pU]));
      null !== EU.achWith && (cU.push(UU.achFriends[EU.achWith]), cU.sort(((UU, pU) => UU.achName.localeCompare(pU.achName))));
      const XU = UU => qU(UU, aU),
        dU = cU.some(XU),
        HU = dU ? EU.achCount - 1 : EU.achCount;
      if (0 === HU) return null;
      return {
        count: HU,
        named: cU.filter((UU => !XU(UU))).slice(0, fU),
        others: dU
      }
    }

    function qU(UU, pU) {
      return null !== pU && UU.achName.toLowerCase() === pU.toLowerCase()
    }
    var lU = aU(3986),
      RU = aU(3802),
      FU = aU(1482),
      PU = aU(2265),
      IU = aU(45538),
      ZU = aU(1455);

    function xU(UU) {
      let {
        friends: pU,
        achievementKey: aU,
        companion: cU
      } = UU;
      const {
        t: XU,
        selectedLanguage: HU
      } = (0, hU.J)(), {
        userContext: sU
      } = (0, FU.d)(), [DU, vU] = (0, EU.useState)(null), [AU, nU] = (0, EU.useState)(null), MU = (0, EU.useRef)(!0);
      (0, EU.useEffect)((() => (MU.current = !0, () => {
        MU.current = !1
      })), []);
      const KU = WU(pU, aU, cU);
      if (!KU) return null;
      const bU = (null === DU || void 0 === DU ? void 0 : DU.key) === aU ? zU(DU.friends, cU) : null,
        CU = bU && bU.length > 0 ? bU : null,
        rU = null !== CU && void 0 !== CU ? CU : KU.named,
        TU = CU ? 0 : KU.count - KU.named.length,
        fU = CU ? CU.length : KU.count;
      return (0, ZU.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, ZU.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, ZU.jsx)(VU.d, {
            name: "user-group"
          }), BU(XU, fU.toLocaleString(HU.code), 1 === fU, KU.others)]
        }), rU.length > 0 && (0, ZU.jsxs)("span", {
          className: dU()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== CU
          }),
          children: [rU.map((UU => (0, ZU.jsx)(uU, {
            friend: UU
          }, UU.achName))), TU > 0 && (0, ZU.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: AU === aU,
            onClick: () => {
              if (AU === aU) return;
              const UU = aU;
              nU(UU), (0, IU.c)(sU, UU).then((pU => {
                MU.current && pU && pU.length > 0 && vU({
                  key: UU,
                  friends: pU
                })
              })).catch((UU => {
                console.error("Failed to load an achievement's friends", UU), MU.current && PU.k.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                MU.current && nU((pU => pU === UU ? null : pU))
              }))
            },
            children: XU("achievements:friendsMore", {
              count: TU.toLocaleString(HU.code)
            })
          })]
        })]
      })
    }

    function zU(UU, pU) {
      return UU.filter((UU => !qU(UU, pU)))
    }

    function BU(UU, pU, aU, EU) {
      return EU ? aU ? UU("achievements:otherFriendsHaveOne") : UU("achievements:otherFriendsHaveMany", {
        count: pU
      }) : aU ? UU("achievements:friendsHaveOne") : UU("achievements:friendsHaveMany", {
        count: pU
      })
    }

    function uU(UU) {
      let {
        friend: pU
      } = UU;
      const aU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => () => {
        RU.d.release(aU)
      }), []), (0, ZU.jsx)("button", {
        ref: aU,
        type: "button",
        className: "AchievementFriendName",
        [RU.h]: !0,
        onClick: () => {
          const UU = (0, lU.e)(pU.achName);
          RU.d.toggle(aU, {
            playerSocialPreview: null !== UU && void 0 !== UU ? UU : YU(pU),
            isFriend: !0,
            showLocation: void 0 !== UU,
            anchor: aU.current
          })
        },
        children: pU.achName
      })
    }

    function YU(UU) {
      return {
        isError: !1,
        name: UU.achName,
        urlId: UU.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: rU.b,
        location: {
          status: "offline"
        }
      }
    }
    var NU = aU(43058),
      LU = aU(45457),
      GU = aU(45508),
      SU = aU(45444),
      iU = aU(45470),
      jU = aU(43085),
      eU = aU(1651);

    function QU(UU) {
      let {
        badge: pU,
        snapshot: aU,
        context: cU,
        shownKey: XU,
        onShowTier: HU,
        onClose: sU,
        nowMs: DU
      } = UU;
      const {
        t: AU,
        selectedLanguage: KU
      } = (0, hU.J)(), rU = (0, nU.w)(pU, XU), TU = (0, nU.r)(pU, rU), fU = null === rU.unlockedAt, WU = (0, jU.l)(AU, rU), qU = fU ? rU : pU.next, lU = null === qU || null === qU.countsIn || qU.hidden ? null : (0, jU.j)(AU, qU.countsIn, qU.scope, qU.countsInMaxPerMinute), RU = cU.rarities.get(rU.key), FU = fU || rU.toClaim ? (0, jU.V)(AU, KU.code, rU.xp) : null, PU = (0, LU.l)(AU, KU.code, rU, DU), IU = (0, EU.useRef)(null), zU = (0, EU.useRef)(null), {
        after: BU
      } = (0, vU.i)(IU, "y", rU.key), uU = (0, EU.useRef)(!0);
      return (0, EU.useEffect)((() => {
        var UU;
        null === XU || uU.current || (null === (UU = zU.current) || void 0 === UU || UU.focus());
        uU.current = !1
      }), [XU]), (0, ZU.jsxs)(eU.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: IU,
        className: dU()("AchievementCabinetDetail", (0, CU.f)(rU.difficulty), {
          MoreBelow: BU
        }),
        children: [(0, ZU.jsx)(MU.K, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: AU("notifications:close"),
          onClick: sU,
          children: (0, ZU.jsx)(VU.d, {
            name: "xmark"
          })
        }), (0, ZU.jsxs)("div", {
          ref: zU,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, ZU.jsx)(NU.d, {
            className: "AchievementCabinetDetailIcon",
            scope: rU.scope,
            id: rU.id,
            locked: fU,
            hidden: rU.hidden
          }), (0, ZU.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, ZU.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, jU.K)(AU, rU)
            }), (0, ZU.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, ZU.jsx)("span", {
                children: (0, jU.C)(AU, rU.scope)
              }), rU.tier && (0, ZU.jsx)("span", {
                children: (0, jU.D)(AU, rU.tier)
              }), (0, ZU.jsx)(CU.d, {
                difficulty: rU.difficulty
              }), null !== FU && (0, ZU.jsx)("span", {
                children: FU
              }), rU.toClaim && (0, ZU.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: AU("achievements:toClaimTag")
              }), null !== PU && (0, ZU.jsx)("span", {
                children: PU
              })]
            })]
          })]
        }), (WU || null !== lU) && (0, ZU.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [WU, null !== lU && (0, ZU.jsx)(yU, {
            text: lU
          })]
        }), (0, ZU.jsx)(tU, {
          view: rU
        }), RU && (0, ZU.jsx)(iU.c, {
          rarity: RU
        }), null !== rU.companion && (0, ZU.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, ZU.jsx)(VU.d, {
            name: "user-group"
          }), AU("achievements:earnedWith", {
            name: rU.companion
          })]
        }), cU.friends && (0, ZU.jsx)(xU, {
          friends: cU.friends,
          achievementKey: rU.key,
          companion: rU.companion
        }), (cU.claims || cU.saveShowcase) && (0, ZU.jsxs)("div", {
          className: dU()("AchievementCabinetDetailActions", {
            Hidden: fU
          }),
          children: [cU.claims && (0, ZU.jsx)(bU.f, {
            badge: pU,
            claims: cU.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== pU.face.unlockedAt && cU.saveShowcase && (0, ZU.jsx)(kU, {
            badge: pU,
            snapshot: aU,
            save: cU.saveShowcase
          })]
        }), TU.length > 0 && (0, ZU.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: TU.map((UU => (0, ZU.jsx)("li", {
            children: (0, ZU.jsx)(JU, {
              view: UU,
              next: UU === pU.next,
              onPick: () => {
                HU(UU.key)
              }
            })
          }, UU.key)))
        })]
      })
    }

    function tU(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, hU.J)();
      return null !== pU.unlockedAt ? (0, ZU.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: pU.undated ? aU("achievements:earned") : aU("achievements:unlockedOn", {
          date: (0, jU.b)(EU.code, pU.unlockedAt)
        })
      }) : pU.hidden ? (0, ZU.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: aU("achievements:secretProgress")
      }) : pU.progress && (0, ZU.jsx)(SU.d, {
        value: pU.progress.value,
        target: pU.progress.target
      })
    }

    function JU(UU) {
      let {
        view: pU,
        next: aU,
        onPick: EU
      } = UU;
      const {
        t: cU,
        selectedLanguage: XU
      } = (0, hU.J)(), HU = null === pU.unlockedAt, sU = HU ? (0, jU.V)(cU, XU.code, pU.xp) : pU.undated ? cU("achievements:earned") : (0, jU.b)(XU.code, pU.unlockedAt);
      return (0, ZU.jsxs)("button", {
        type: "button",
        className: dU()("AchievementCabinetTier", (0, CU.f)(pU.difficulty), {
          Locked: HU,
          Next: aU
        }),
        onClick: EU,
        children: [(0, ZU.jsx)(NU.d, {
          scope: pU.scope,
          id: pU.id,
          locked: HU,
          hidden: pU.hidden,
          lockBadge: !1
        }), (0, ZU.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, ZU.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, ZU.jsx)("span", {
              children: (0, jU.K)(cU, pU)
            }), (0, ZU.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, ZU.jsx)(CU.d, {
                difficulty: pU.difficulty
              }), null !== sU && (0, ZU.jsxs)("span", {
                children: [sU, pU.toClaim && (0, ZU.jsxs)(ZU.Fragment, {
                  children: [" \xb7 ", (0, ZU.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: cU("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, ZU.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, jU.l)(cU, pU)
          }), aU && (0, ZU.jsx)(tU, {
            view: pU
          })]
        })]
      })
    }

    function yU(UU) {
      let {
        text: pU
      } = UU;
      return (0, ZU.jsx)(KU.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, ZU.jsx)("div", {
          className: "CircleInfoTooltip",
          children: pU
        }),
        children: (0, ZU.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": pU,
          children: (0, ZU.jsx)(VU.d, {
            name: "circle-question"
          })
        })
      })
    }

    function kU(UU) {
      let {
        badge: pU,
        snapshot: aU,
        save: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), [dU, HU] = (0, EU.useState)(!1), DU = (0, GU.f)(), [vU, AU] = (0, EU.useState)(null), bU = UU => (0, nU.b)(pU, UU), CU = aU.showcase.some(bU), rU = !CU && aU.showcase.length >= sU.f;
      return (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsx)(KU.g, {
          tooltipInner: XU("achievements:showcaseFull"),
          hideTooltip: !rU,
          children: (0, ZU.jsxs)(MU.V, {
            className: "AchievementCabinetDetailAction",
            active: CU,
            disabled: rU || dU || DU,
            onClick: () => {
              const UU = pU.face.key;
              HU(!0), AU(null), cU(CU ? aU.showcase.filter((UU => !bU(UU))) : [...aU.showcase, UU]).catch((pU => {
                console.warn("Couldn't save the achievement showcase", pU), AU(UU)
              })).finally((() => {
                HU(!1)
              }))
            },
            children: [(0, ZU.jsx)(VU.d, {
              name: "star"
            }), XU(CU ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), vU === pU.face.key && (0, ZU.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: XU("achievements:showcaseFailed")
        })]
      })
    }
    var oU = aU(153);
    const gU = (0, EU.memo)((function(UU) {
      let {
        badge: pU,
        rarities: aU,
        picked: EU,
        onPick: cU,
        dragProps: XU,
        endsIn: HU = null,
        caption: sU = null
      } = UU;
      const {
        t: DU,
        selectedLanguage: vU
      } = (0, hU.J)(), {
        face: AU
      } = pU, MU = pU.tiers.length > 1, KU = aU.get(AU.key), VU = (0, nU.g)(pU), bU = null !== VU, CU = [(0, jU.K)(DU, AU), ...KU ? [(0, jU.y)(DU, vU.code, KU)] : [], ...bU ? [DU("achievements:toClaimTag")] : [], ...HU ? [(0, jU.t)(DU, vU.code, HU)] : [], ...null !== sU ? [sU] : []].join(" \xb7 ");
      return (0, ZU.jsxs)("button", {
        ...XU,
        type: "button",
        className: dU()("AchievementCabinetBadge", {
          Picked: EU,
          ToClaim: bU
        }),
        "aria-pressed": EU,
        title: CU,
        onClick: UU => {
          cU(pU.key, UU.currentTarget)
        },
        children: [(0, ZU.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, ZU.jsx)(NU.d, {
            scope: AU.scope,
            id: AU.id,
            locked: null === AU.unlockedAt,
            hidden: AU.hidden,
            lockBadge: !1
          }), VU && (0, ZU.jsx)("span", {
            className: dU()("AchievementCabinetBadgeClaim", {
              Here: VU.here
            })
          }), HU && (0, ZU.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, jU.H)(DU, vU.code, HU)
          }), MU && (0, ZU.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: pU.tiers.map((UU => (0, ZU.jsx)("span", {
              className: dU()("AchievementCabinetBadgeTier", {
                Earned: null !== UU.unlockedAt,
                ToClaim: UU.toClaim
              })
            }, UU.key)))
          })]
        }), null !== sU && (0, ZU.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: sU
        })]
      })
    }), mU);

    function mU(UU, pU) {
      let {
        endsIn: aU = null,
        ...EU
      } = UU, {
        endsIn: cU = null,
        ...XU
      } = pU;
      return (0, oU.pd)(EU, XU) && (0, oU.pd)(aU, cU)
    }
    var wU = aU(45465);

    function OU(UU) {
      let {
        snapshot: pU,
        set: aU,
        badges: EU,
        summary: cU,
        retiresAtMs: XU,
        nowMs: HU,
        rarities: sU,
        picked: DU,
        onPick: vU,
        dragProps: AU,
        sectionRef: nU
      } = UU;
      const {
        t: MU,
        selectedLanguage: KU
      } = (0, hU.J)(), bU = KU.code, CU = (0, wU.v)(pU, aU.scope), rU = null === XU || cU.mastered ? null : (0, LU.b)(XU, HU), TU = MU("achievements:toClaim", {
        count: cU.toClaim.toLocaleString(bU)
      });
      return (0, ZU.jsxs)("section", {
        ref: nU,
        className: "AchievementCabinetShelf",
        children: [(0, ZU.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [cU.mastered && (0, ZU.jsx)(VU.d, {
            name: "crown"
          }), (0, ZU.jsx)("span", {
            children: (0, jU.C)(MU, aU.scope)
          }), CU > 0 && (0, ZU.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === CU ? MU("achievements:secretsEarnedOne") : MU("achievements:secretsEarnedMany", {
              count: CU.toLocaleString(bU)
            })
          }), rU && (0, ZU.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, jU.t)(MU, bU, rU)
          }), (0, ZU.jsx)("span", {
            className: dU()("AchievementCabinetShelfCount", {
              Mastered: cU.mastered
            }),
            children: MU("achievements:unlockedCount", {
              unlocked: cU.unlocked,
              total: cU.total
            })
          }), cU.toClaim > 0 && (0, ZU.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: TU,
            "aria-label": TU,
            children: cU.toClaim.toLocaleString(bU)
          })]
        }), (0, ZU.jsx)(eU.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: EU.map((UU => {
            const pU = (0, LU.e)(UU, HU);
            return (0, ZU.jsx)(gU, {
              badge: UU,
              rarities: sU,
              picked: UU === DU,
              onPick: vU,
              dragProps: AU(UU),
              endsIn: null === pU || pU === XU ? null : (0, LU.b)(pU, HU)
            }, UU.key)
          }))
        })]
      })
    }

    function Up(UU) {
      let {
        groups: pU,
        rarities: aU,
        picked: EU,
        onPick: cU,
        dragProps: XU
      } = UU;
      const {
        t: dU,
        selectedLanguage: HU
      } = (0, hU.J)();
      return (0, ZU.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, ZU.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, ZU.jsx)("span", {
            children: dU("achievements:limitedTime")
          })
        }), pU.map((UU => {
          var pU;
          let {
            set: sU,
            badges: hU
          } = UU;
          return (0, ZU.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [sU && (0, ZU.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, jU.C)(dU, sU.scope)
            }), (0, ZU.jsx)(eU.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: hU.map((UU => {
                const pU = (0, LU.o)(UU.face.definition);
                return (0, ZU.jsx)(gU, {
                  badge: UU,
                  rarities: aU,
                  picked: UU === EU,
                  onPick: cU,
                  dragProps: XU(UU),
                  caption: null === pU ? null : (0, jU.f)(HU.code, pU)
                }, UU.key)
              }))
            })]
          }, null !== (pU = null === sU || void 0 === sU ? void 0 : sU.scope) && void 0 !== pU ? pU : "")
        }))]
      })
    }
    var pp = aU(45547),
      ap = aU(40119);

    function Ep(UU) {
      let {
        tabs: pU,
        onPick: aU
      } = UU;
      const cU = (0, EU.useRef)(null),
        XU = pU.map((UU => UU.value)).join(),
        {
          before: HU,
          after: sU
        } = (0, vU.i)(cU, "x", XU),
        hU = (UU, pU) => {
          const aU = cU.current,
            EU = UU * aU.clientWidth * .75,
            XU = (0, vU.f)(aU, "x", aU.scrollLeft + EU),
            dU = UU < 0 ? aU.firstElementChild : aU.lastElementChild;
          (UU < 0 ? !XU.before : !XU.after) && dU instanceof HTMLElement && document.activeElement === pU && CSS.supports("selector(:focus-visible)") && pU.matches(":focus-visible") && dU.focus({
            preventScroll: !0
          }), aU.scrollBy({
            left: EU,
            behavior: "smooth"
          })
        };
      return (0, ZU.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [HU && (0, ZU.jsx)(cp, {
          direction: -1,
          onClick: hU
        }), (0, ZU.jsx)("div", {
          ref: cU,
          className: dU()("AchievementSetPicker", {
            FadeBefore: HU,
            FadeAfter: sU
          }),
          children: pU.map((UU => (0, ZU.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: MU.$,
            onClick: () => {
              aU(UU.value)
            },
            children: [(0, ZU.jsx)(ap.d, {
              icon: UU.icon
            }), UU.label]
          }, UU.value)))
        }), sU && (0, ZU.jsx)(cp, {
          direction: 1,
          onClick: hU
        })]
      })
    }

    function cp(UU) {
      let {
        direction: pU,
        onClick: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, ZU.jsx)("button", {
        type: "button",
        className: dU()("AchievementSetPickerArrow", pU < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": EU(pU < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: UU => {
          aU(pU, UU.currentTarget)
        },
        children: (0, ZU.jsx)(VU.d, {
          name: pU < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Xp = aU(45555);
    const dp = "Held";

    function Hp(UU, pU, aU) {
      const EU = UU.scrollHeight - pU.offsetHeight - aU;
      return UU.scrollTop + UU.clientHeight - EU
    }

    function sp(UU) {
      return UU.classList.contains(dp)
    }

    function hp(UU) {
      UU.classList.remove(dp), UU.style.flexBasis = ""
    }

    function Dp(UU, pU, aU) {
      const EU = Hp(UU, pU, aU);
      return EU <= 0 ? null : Math.max(0, Math.ceil(EU - aU))
    }

    function vp(UU, pU) {
      null !== pU ? (UU.classList.add(dp), UU.style.flexBasis = `${pU}px`) : hp(UU)
    }

    function Ap(UU, pU, aU) {
      if (!sp(pU)) return;
      const EU = Dp(UU, pU, aU);
      (null === EU || EU < pU.offsetHeight) && vp(pU, EU)
    }

    function np(UU, pU, aU) {
      const cU = (0, EU.useRef)(null),
        XU = (0, EU.useCallback)((() => parseFloat(getComputedStyle(pU.current).rowGap) || 0), [pU]),
        dU = (0, EU.useCallback)((() => {
          var pU, aU, EU;
          pU = UU.current, aU = cU.current, EU = XU(), aU.offsetHeight > 0 && vp(aU, Dp(pU, aU, EU))
        }), [UU, XU]),
        HU = (0, EU.useCallback)((() => {
          hp(cU.current)
        }), []),
        sU = (0, EU.useCallback)((() => {
          sp(cU.current) && Ap(UU.current, cU.current, XU())
        }), [UU, XU]);
      return (0, EU.useEffect)((() => {
        const EU = UU.current,
          dU = pU.current;
        if (null === EU || null === dU) return;
        let HU = 0;
        const sU = new ResizeObserver((() => {
          cancelAnimationFrame(HU), HU = requestAnimationFrame((() => {
            const UU = cU.current;
            null !== UU && sp(UU) && (window.matchMedia(aU).matches ? Ap(EU, UU, XU()) : hp(UU))
          }))
        }));
        return sU.observe(EU), sU.observe(dU), () => {
          sU.disconnect(), cancelAnimationFrame(HU)
        }
      }), [UU, pU, aU, XU]), {
        spaceRef: cU,
        closing: dU,
        release: HU,
        onShelvesScroll: sU
      }
    }

    function Mp(UU, pU, aU) {
      const EU = [...UU];
      return aU < EU.length ? [EU[pU], EU[aU]] = [EU[aU], EU[pU]] : EU.push(...EU.splice(pU, 1)), EU
    }

    function Kp(UU, pU, aU) {
      const EU = UU.findIndex((UU => (0, nU.b)(pU, UU))),
        cU = [...UU];
      return -1 !== EU ? (cU[EU] = pU.face.key, Mp(cU, EU, aU)) : (aU < cU.length ? cU[aU] = pU.face.key : cU.push(pU.face.key), cU)
    }

    function Vp(UU, pU, aU) {
      let EU;
      if ("shelf" === pU.from) {
        if (null === pU.badge.face.unlockedAt || "off" === aU) return null;
        EU = Kp(UU, pU.badge, aU)
      } else {
        if (pU.index < 0 || pU.index >= UU.length) return null;
        const {
          index: cU
        } = pU;
        EU = "off" === aU ? UU.filter(((UU, pU) => pU !== cU)) : Mp(UU, cU, aU)
      }
      return EU.length === UU.length && EU.every(((pU, aU) => pU === UU[aU])) || EU.length > sU.f ? null : EU
    }
    const bp = 400,
      Cp = 8,
      rp = 24,
      Tp = 48,
      fp = .84,
      Wp = 50,
      qp = "data-achievement-drop",
      lp = {
        phase: "idle"
      },
      Rp = {
        type: "none"
      };

    function Fp(UU, pU) {
      return {
        state: UU,
        effect: pU
      }
    }

    function Pp(UU) {
      return Fp(lp, "dragging" === UU.phase ? {
        type: "cancel"
      } : "pending" === UU.phase ? {
        type: "release"
      } : Rp)
    }

    function Ip(UU, pU, aU) {
      return Math.hypot(pU - UU.startX, aU - UU.startY) > Cp
    }

    function Zp(UU, pU) {
      switch (pU.type) {
        case "press": {
          if ("idle" !== UU.phase) return Fp(UU, Rp);
          const {
            pointerId: aU,
            x: EU,
            y: cU
          } = pU;
          return Fp({
            phase: "pending",
            pointerId: aU,
            startX: EU,
            startY: cU,
            x: EU,
            y: cU
          }, {
            type: "wait"
          })
        }
        case "pointerDown":
          return "idle" === UU.phase || pU.pointerId === UU.pointerId ? Fp(UU, Rp) : Pp(UU);
        case "move": {
          if ("idle" === UU.phase || pU.pointerId !== UU.pointerId) return Fp(UU, Rp);
          const {
            x: aU,
            y: EU
          } = pU;
          if ("pending" === UU.phase) return Ip(UU, aU, EU) ? Pp(UU) : Fp({
            ...UU,
            x: aU,
            y: EU
          }, Rp);
          const cU = UU.moved || Ip(UU, aU, EU);
          return Fp({
            ...UU,
            moved: cU
          }, {
            type: "drag",
            x: aU,
            y: EU,
            moved: cU
          })
        }
        case "hold":
          return "pending" !== UU.phase ? Fp(UU, Rp) : Fp({
            phase: "dragging",
            pointerId: UU.pointerId,
            startX: UU.startX,
            startY: UU.startY,
            moved: !1
          }, {
            type: "pickUp",
            x: UU.x,
            y: UU.y
          });
        case "up":
          return "idle" === UU.phase || pU.pointerId !== UU.pointerId ? Fp(UU, Rp) : "pending" === UU.phase ? Fp(lp, {
            type: "release"
          }) : Fp(lp, UU.moved || Ip(UU, pU.x, pU.y) ? {
            type: "drop",
            x: pU.x,
            y: pU.y
          } : {
            type: "tap"
          });
        case "cancel":
          return "idle" === UU.phase || void 0 !== pU.pointerId && pU.pointerId !== UU.pointerId ? Fp(UU, Rp) : Pp(UU)
      }
    }

    function xp(UU, pU, aU, EU) {
      const cU = Math.min(Tp, (aU - pU) / 3);
      if (cU <= 0) return 0;
      const XU = UU < pU + cU ? -(pU + cU - UU) : UU > aU - cU ? UU - (aU - cU) : 0;
      if (0 === XU) return 0;
      const dU = Math.ceil(fp * Math.min(EU, Wp) * Math.min(1, Math.abs(XU) / cU));
      return Math.sign(XU) * dU
    }

    function zp(UU) {
      return String(UU)
    }
    var Bp = aU(14002);
    const Yp = 600,
      Np = 150;

    function Lp(UU, pU) {
      var aU, EU, cU;
      return "off" === (cU = null === (aU = document.elementFromPoint(UU, pU)) || void 0 === aU || null === (EU = aU.closest(`[${qp}]`)) || void 0 === EU ? void 0 : EU.getAttribute(qp)) || "row" === cU ? cU : null !== cU && void 0 !== cU && /^\d+$/.test(cU) ? Number(cU) : null
    }

    function Gp(UU) {
      var pU, aU;
      const EU = null !== (pU = UU.querySelector(".AchievementIcon")) && void 0 !== pU ? pU : UU,
        cU = document.createElement("div");
      cU.className = "AchievementShowcaseTouchDragBadge", cU.style.fontSize = getComputedStyle(UU).fontSize, cU.append(EU.cloneNode(!0)), (null !== (aU = UU.closest(".AchievementCabinetView")) && void 0 !== aU ? aU : document.body).append(cU);
      const XU = cU.getBoundingClientRect();
      return {
        height: XU.height,
        moveTo: (UU, pU) => {
          cU.style.transform = `translate(${UU-XU.left-XU.width/2}px, ${pU-XU.top-XU.height/2}px)`
        },
        remove: () => {
          cU.remove()
        }
      }
    }

    function Sp(UU) {
      const pU = new AbortController;
      window.addEventListener("click", (aU => {
        aU.target instanceof Node && UU.contains(aU.target) && (aU.preventDefault(), aU.stopPropagation()), pU.abort()
      }), {
        capture: !0,
        signal: pU.signal
      }), setTimeout((() => {
        pU.abort()
      }), Yp)
    }

    function ip(UU, pU, aU, EU, cU, XU, dU) {
      let HU, sU = lp,
        hU = 0,
        DU = 0,
        vU = null,
        AU = {
          x: UU.clientX,
          y: UU.clientY
        },
        nU = !1,
        MU = !1;
      const KU = new AbortController,
        VU = UU.target instanceof Node && UU.target !== pU ? UU.target : null;
      null === VU || void 0 === VU || VU.addEventListener("touchmove", cU, {
        passive: !1,
        signal: KU.signal
      });
      const bU = () => {
          if (null === vU) return null;
          const UU = (pU = AU.x, aU = AU.y, EU = vU.height, {
            x: pU,
            y: aU - rp - EU / 2
          });
          var pU, aU, EU;
          vU.moveTo(UU.x, UU.y);
          const cU = Lp(UU.x, UU.y);
          return MU = "number" === typeof cU || "row" === cU, "row" === cU ? null : cU
        },
        CU = (UU, pU) => {
          AU = {
            x: UU,
            y: pU
          }, XU().over(aU, bU())
        },
        rU = UU => {
          const pU = UU - DU;
          if (DU = UU, hU = requestAnimationFrame(rU), null === EU || !nU || MU) return;
          const aU = EU.getBoundingClientRect(),
            cU = EU.scrollTop;
          EU.scrollTop += xp(AU.y, aU.top, aU.bottom, pU), EU.scrollTop !== cU && CU(AU.x, AU.y)
        },
        TU = UU => {
          var aU;
          clearTimeout(HU), cancelAnimationFrame(hU), KU.abort(), null === (aU = vU) || void 0 === aU || aU.remove(), vU = null, UU && Sp(pU), dU()
        },
        fU = UU => {
          switch (UU.type) {
            case "none":
              return;
            case "wait":
              return void(HU = setTimeout((() => {
                WU({
                  type: "hold"
                })
              }), bp));
            case "release":
              return void TU(!1);
            case "pickUp":
              return Bp.f.play("badgePickedUp"), vU = Gp(pU), XU().pickUp(aU), CU(UU.x, UU.y), void(hU = requestAnimationFrame((UU => {
                DU = UU, rU(UU)
              })));
            case "drag":
              return nU = UU.moved, void CU(UU.x, UU.y);
            case "drop": {
              AU = {
                x: UU.x,
                y: UU.y
              };
              const pU = bU();
              return TU(!0), void XU().drop(aU, pU)
            }
            case "cancel":
              return TU(!0), void XU().cancel();
            case "tap":
              return TU(!1), XU().cancel(), pU.click(), void Sp(pU)
          }
        },
        WU = UU => {
          const pU = Zp(sU, UU);
          sU = pU.state, fU(pU.effect)
        },
        {
          signal: qU
        } = KU;
      return window.addEventListener("pointerdown", (UU => {
        WU({
          type: "pointerDown",
          pointerId: UU.pointerId
        })
      }), {
        capture: !0,
        signal: qU
      }), window.addEventListener("pointermove", (UU => {
        WU({
          type: "move",
          pointerId: UU.pointerId,
          x: UU.clientX,
          y: UU.clientY
        })
      }), {
        signal: qU
      }), window.addEventListener("pointerup", (UU => {
        WU({
          type: "up",
          pointerId: UU.pointerId,
          x: UU.clientX,
          y: UU.clientY
        })
      }), {
        signal: qU
      }), window.addEventListener("pointercancel", (UU => {
        WU({
          type: "cancel",
          pointerId: UU.pointerId
        })
      }), {
        signal: qU
      }), window.addEventListener("contextmenu", (UU => {
        UU.preventDefault()
      }), {
        capture: !0,
        signal: qU
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && WU({
          type: "cancel"
        })
      }), {
        signal: qU
      }), window.addEventListener("blur", (() => {
        WU({
          type: "cancel"
        })
      }), {
        signal: qU
      }), WU({
        type: "press",
        pointerId: UU.pointerId,
        x: UU.clientX,
        y: UU.clientY
      }), {
        dispatch: WU,
        dragging: () => "dragging" === sU.phase
      }
    }

    function jp(UU, pU) {
      const aU = (0, EU.useRef)(pU);
      aU.current = pU;
      const cU = (0, EU.useRef)(null),
        XU = (0, EU.useCallback)((() => {
          var UU;
          null === (UU = cU.current) || void 0 === UU || UU.dispatch({
            type: "cancel"
          })
        }), []);
      (0, EU.useEffect)((() => XU), [XU]);
      const dU = (0, EU.useRef)({
        swiped: !1,
        lastScrollAt: -1 / 0
      });
      (0, EU.useEffect)((() => {
        const pU = UU.current;
        if (null === pU) return;
        const aU = new AbortController,
          {
            signal: EU
          } = aU;
        return pU.addEventListener("scroll", (() => {
          dU.current.lastScrollAt = performance.now()
        }), {
          passive: !0,
          signal: EU
        }), pU.addEventListener("pointercancel", (() => {
          dU.current.swiped = !0
        }), {
          signal: EU
        }), window.addEventListener("pointerup", (() => {
          dU.current.swiped = !1
        }), {
          signal: EU
        }), () => {
          aU.abort()
        }
      }), [UU]);
      const HU = (0, EU.useCallback)((UU => {
          var pU;
          null !== (pU = cU.current) && void 0 !== pU && pU.dragging() && UU.cancelable && UU.preventDefault()
        }), []),
        sU = (0, EU.useCallback)((UU => {
          null === UU || void 0 === UU || UU.addEventListener("touchmove", HU, {
            passive: !1
          })
        }), [HU]);
      return {
        press: (0, EU.useCallback)(((pU, EU, XU) => {
          if (!pU.isPrimary || null !== cU.current) return;
          if (dU.current.swiped && performance.now() - dU.current.lastScrollAt < Np) return;
          const sU = ip(pU, EU, XU, UU.current, HU, (() => aU.current), (() => {
            cU.current === sU && (cU.current = null)
          }));
          cU.current = sU
        }), [UU, HU]),
        cancel: XU,
        scrollBlocker: sU
      }
    }

    function ep(UU) {
      UU.dataTransfer.effectAllowed = "move", UU.dataTransfer.setData("text/plain", "")
    }

    function Qp(UU) {
      const {
        relatedTarget: pU,
        currentTarget: aU,
        clientX: EU,
        clientY: cU
      } = UU;
      if (pU instanceof Node) return !aU.contains(pU);
      const XU = aU.getBoundingClientRect();
      return EU < XU.left || EU >= XU.right || cU < XU.top || cU >= XU.bottom
    }

    function tp(UU, pU, aU) {
      const [cU, XU] = (0, EU.useState)(null), [dU, HU] = (0, EU.useState)(null), [sU, hU] = (0, EU.useState)((() => window.matchMedia("(pointer: fine)").matches)), DU = (0, EU.useRef)(void 0), vU = (0, EU.useCallback)((() => {
        clearTimeout(DU.current), XU(null), HU(null)
      }), []), AU = jp(aU, {
        pickUp: XU,
        over: (pU, aU) => {
          HU(null !== aU && null !== Vp(UU, pU, aU) ? aU : null)
        },
        drop: (aU, EU) => {
          const cU = null === EU ? null : Vp(UU, aU, EU);
          vU(), null !== cU && (null === pU || void 0 === pU || pU(cU))
        },
        cancel: vU
      }), nU = UU.join("\n"), {
        cancel: MU
      } = AU;
      (0, EU.useEffect)((() => {
        MU(), clearTimeout(DU.current), XU(null), HU(null)
      }), [nU, MU]);
      const KU = pU => null === cU ? null : Vp(UU, cU, pU),
        VU = UU => ({
          [qp]: zp(UU),
          onDragOver: pU => {
            pU.currentTarget.contains(pU.target) && (pU.stopPropagation(), null !== KU(UU) ? (pU.preventDefault(), pU.dataTransfer.dropEffect = "move", HU(UU)) : HU(null))
          },
          onDragLeave: pU => {
            Qp(pU) && HU((pU => pU === UU ? null : pU))
          },
          onDrop: aU => {
            aU.preventDefault(), aU.stopPropagation();
            const EU = KU(UU);
            vU(), null !== EU && (null === pU || void 0 === pU || pU(EU))
          }
        }),
        {
          press: bU,
          scrollBlocker: CU
        } = AU,
        rU = (0, EU.useCallback)((UU => ({
          ref: CU,
          draggable: sU,
          onPointerDown: pU => {
            hU("mouse" === pU.pointerType), "mouse" !== pU.pointerType && bU(pU.nativeEvent, pU.currentTarget, UU)
          },
          onDragStart: pU => {
            ep(pU), clearTimeout(DU.current), DU.current = setTimeout((() => {
              XU(UU)
            }))
          },
          onDragEnd: vU
        })), [CU, sU, bU, vU]),
        TU = (0, EU.useMemo)((() => {
          const UU = new WeakMap;
          return pU => {
            let aU = UU.get(pU);
            return void 0 === aU && (aU = rU({
              from: "shelf",
              badge: pU
            }), UU.set(pU, aU)), aU
          }
        }), [rU]);
      return {
        shelfBadge: UU => null !== pU && null !== UU.face.unlockedAt ? TU(UU) : void 0,
        slot: (UU, aU) => ({
          props: null === pU ? {} : {
            ...aU ? rU({
              from: "showcase",
              index: UU
            }) : {},
            ...VU(UU)
          },
          dragged: "showcase" === (null === cU || void 0 === cU ? void 0 : cU.from) && cU.index === UU,
          target: null !== KU(UU),
          over: dU === UU
        }),
        row: () => null === pU ? {} : {
          [qp]: zp("row"),
          onDragOver: UU => {
            UU.stopPropagation(), HU(null)
          },
          onDrop: UU => {
            UU.stopPropagation()
          }
        },
        off: () => null === pU ? {} : VU("off")
      }
    }
    const Jp = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      yp = .6,
      kp = 120,
      op = "creatorGames";

    function gp(UU, pU) {
      return pU.offsetHeight + (parseFloat(getComputedStyle(UU).rowGap) || 0)
    }

    function mp(UU, pU) {
      const [aU, cU] = (0, EU.useState)(null), XU = pU && !1 !== aU, {
        cabinet: dU,
        column: HU,
        showcase: sU,
        shelves: hU
      } = UU;
      (0, EU.useLayoutEffect)((() => {
        const UU = dU.current,
          pU = HU.current,
          aU = sU.current;
        if (null === UU || null === pU || null === aU) return;
        const EU = () => {
          const EU = window.matchMedia(Jp).matches ? UU.clientHeight * yp : 0;
          cU(pU.clientHeight - EU - gp(pU, aU) >= kp)
        };
        EU();
        const XU = new ResizeObserver(EU);
        return XU.observe(pU), XU.observe(aU), () => {
          XU.disconnect()
        }
      }), [dU, HU, sU, XU]);
      const DU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => {
        if (null === aU) return;
        const UU = DU.current;
        if (DU.current = XU, !1 !== UU || !XU) return;
        const pU = HU.current,
          EU = sU.current,
          cU = hU.current,
          dU = null === cU || void 0 === cU ? void 0 : cU.querySelector(".AchievementCabinetBadge.Picked");
        if (pU && EU && cU && dU) {
          const UU = dU.getBoundingClientRect(),
            aU = cU.getBoundingClientRect().top - UU.top;
          aU > 0 && aU < gp(pU, EU) + UU.height && (cU.scrollTop -= aU)
        }
      }), [HU, sU, hU, XU, aU]), XU
    }

    function wp(UU) {
      let {
        snapshot: pU,
        context: aU,
        openOnKey: XU = null,
        tabsInMenuBar: MU
      } = UU;
      const {
        t: KU
      } = (0, hU.J)(), [VU, bU] = (0, EU.useState)(null), CU = (0, EU.useRef)(null), rU = (0, EU.useRef)(null), TU = (0, EU.useRef)(null), fU = (0, EU.useRef)(null), WU = (0, EU.useRef)(null), qU = (0, EU.useRef)(null), lU = (0, LU.r)(pU.shown.sets), RU = (0, EU.useMemo)((() => (0, nU.j)(pU, lU)), [pU, lU]), FU = RU.map((UU => UU.scope)).join(), PU = void 0 === pU.otherPlayer || null !== aU.saveShowcase, IU = mp({
        cabinet: WU,
        column: TU,
        showcase: fU,
        shelves: CU
      }, PU && pU.showcase.length > 0), xU = (0, EU.useMemo)((() => (0, LU.h)(pU, lU)), [pU, lU]), {
        after: zU
      } = (0, vU.i)(CU, "y", `${FU}|${IU}|${xU.length>0}`), {
        saveShowcase: BU
      } = aU, uU = (0, GU.f)(), YU = tp(pU.showcase, BU && !uU ? UU => {
        BU(UU).catch((UU => {
          console.warn("Couldn't save the achievement showcase", UU)
        }))
      } : null, CU), SU = (0, EU.useMemo)((() => RU.map((UU => ({
        set: UU,
        badges: (0, nU.t)(pU, UU, lU),
        summary: (0, wU.B)(pU, UU, lU),
        retiresAtMs: (0, LU.p)(UU)
      })))), [pU, RU, lU]), iU = (0, EU.useMemo)((() => [...SU, ...xU].flatMap((UU => UU.badges))), [SU, xU]), [eU] = (0, EU.useState)((() => null !== XU && (0, nU.f)(iU, XU) ? XU : null)), [tU, JU] = (0, EU.useState)((() => {
        const UU = null === eU ? null : (0, nU.f)(iU, eU);
        return null === eU || null === UU || UU.face.key === eU ? null : {
          badgeKey: UU.key,
          tierKey: eU
        }
      })), [yU, kU] = (0, EU.useState)(null !== eU), [oU, gU] = (0, EU.useState)((() => ({
        withRecord: pU.hasRecord,
        key: null !== eU && void 0 !== eU ? eU : (0, nU.n)(pU, SU[0].badges)
      })));
      !oU.withRecord && pU.hasRecord && gU({
        withRecord: !0,
        key: null !== eU && void 0 !== eU ? eU : (0, nU.n)(pU, SU[0].badges)
      }), (0, EU.useEffect)((() => {
        if (null === eU) return;
        const UU = requestAnimationFrame((() => {
          var UU;
          const pU = null === (UU = CU.current) || void 0 === UU ? void 0 : UU.querySelector(".AchievementCabinetBadge.Picked");
          null === pU || void 0 === pU || pU.scrollIntoView({
            block: window.matchMedia(Jp).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(UU)
        }
      }), []);
      const mU = np(CU, rU, Jp),
        ap = mU.release,
        cp = null !== VU && void 0 !== VU ? VU : oU.key,
        dp = null === cp ? null : (0, nU.f)(iU, cp),
        Hp = (0, EU.useCallback)(((UU, pU) => {
          ap(), bU(UU), JU(null), kU(!0), null !== pU && window.matchMedia(Jp).matches && requestAnimationFrame((() => {
            pU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [ap]),
        sp = SU.map((UU => {
          let {
            set: pU,
            summary: aU
          } = UU;
          return {
            value: pU.scope,
            icon: aU.mastered ? "crown" : pU.scope === HU.fb ? "user" : "gamepad",
            label: (0, jU.C)(KU, pU.scope)
          }
        }));
      (0, Xp.c)(pU).length > 0 && sp.push({
        value: op,
        icon: "hammer",
        label: KU("achievements:creatorGames")
      });
      const hp = (0, AU.d)({
          pages: sp.map((UU => UU.value)),
          bodyRef: CU,
          innerRef: rU,
          tabsRef: qU,
          mountedCount: sp.length,
          lastMounted: null
        }),
        Dp = UU => {
          if (UU !== op) {
            var pU, aU;
            const EU = SU.find((pU => pU.set.scope === UU)).badges,
              cU = null !== (pU = (0, nU.k)(EU)) && void 0 !== pU ? pU : null === (aU = EU[0]) || void 0 === aU ? void 0 : aU.key;
            cU && (bU(cU), JU(null))
          }
          ap(), (0, cU.flushSync)((() => {
            kU(!1)
          })), hp.jumpTo(UU)
        },
        vp = PU && (0, ZU.jsxs)("div", {
          ...YU.row(),
          ref: fU,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: sU.f
          }, ((UU, aU) => {
            const EU = aU < pU.showcase.length ? (0, wU.k)(pU, pU.showcase[aU]) : null,
              cU = YU.slot(aU, null !== EU),
              XU = {
                ...cU.props,
                className: dU()("AchievementCabinetShowcaseSlot", {
                  Dragged: cU.dragged,
                  DropTarget: cU.target,
                  DropOver: cU.over
                })
              };
            return EU ? (0, ZU.jsx)("button", {
              ...XU,
              type: "button",
              onClick: UU => {
                Hp(EU.key, IU ? null : UU.currentTarget)
              },
              children: (0, ZU.jsx)(NU.d, {
                scope: EU.scope,
                id: EU.id,
                locked: !1
              })
            }, aU) : (0, ZU.jsx)("span", {
              ...XU
            }, aU)
          })), (0, ZU.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: KU("achievements:showcaseLabel")
          })]
        });
      return (0, ZU.jsxs)("div", {
        ref: WU,
        className: dU()("AchievementCabinetView", {
          SheetOpen: yU && null !== dp
        }),
        children: [!MU && (0, ZU.jsx)(Ep, {
          tabs: sp,
          onPick: Dp
        }), (0, ZU.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, ZU.jsxs)("div", {
            ...YU.off(),
            ref: TU,
            className: "AchievementCabinetShelvesColumn",
            children: [IU && vp, (0, ZU.jsx)("div", {
              ...hp.scrollerProps,
              onScroll: () => {
                mU.onShelvesScroll(), hp.scrollerProps.onScroll()
              },
              ref: CU,
              className: dU()("AchievementCabinetShelves", {
                MoreBelow: zU
              }),
              children: (0, ZU.jsxs)("div", {
                ref: rU,
                className: "AchievementCabinetShelvesInner",
                children: [MU && (0, ZU.jsx)(DU.c, {
                  tabs: sp,
                  value: hp.lit,
                  ariaLabel: KU("achievementsTab:name"),
                  reselectable: !0,
                  onChange: Dp,
                  rowRef: qU
                }), !IU && vp, SU.map((UU => {
                  let {
                    set: EU,
                    badges: cU,
                    summary: XU,
                    retiresAtMs: dU
                  } = UU;
                  return (0, ZU.jsx)(OU, {
                    snapshot: pU,
                    set: EU,
                    badges: cU,
                    summary: XU,
                    retiresAtMs: dU,
                    nowMs: lU,
                    rarities: aU.rarities,
                    picked: dp,
                    onPick: Hp,
                    dragProps: YU.shelfBadge,
                    sectionRef: hp.sectionRef(EU.scope)
                  }, EU.scope)
                })), xU.length > 0 && (0, ZU.jsx)(Up, {
                  groups: xU,
                  rarities: aU.rarities,
                  picked: dp,
                  onPick: Hp,
                  dragProps: YU.shelfBadge
                }), (0, ZU.jsx)("div", {
                  ref: hp.sectionRef(op),
                  children: (0, ZU.jsx)(pp.c, {
                    snapshot: pU
                  })
                }), (0, ZU.jsx)("div", {
                  ref: mU.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), dp && (0, ZU.jsx)(QU, {
            badge: dp,
            snapshot: pU,
            context: aU,
            shownKey: (null === tU || void 0 === tU ? void 0 : tU.badgeKey) === dp.key ? tU.tierKey : null,
            onShowTier: UU => {
              JU({
                badgeKey: dp.key,
                tierKey: UU
              })
            },
            onClose: () => {
              mU.closing(), kU(!1)
            },
            nowMs: lU
          }, dp.key)]
        })]
      })
    }
  },
  45529: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => vU,
      f: () => DU,
      g: () => hU
    });
    var EU = aU(76),
      cU = aU(1609),
      XU = aU(2018),
      dU = aU(45461),
      HU = aU(43085),
      sU = aU(1455);

    function hU(UU) {
      const [pU, aU] = (0, EU.useState)(null), [cU, XU] = (0, EU.useState)(null);
      return {
        claiming: pU === UU,
        failed: cU === UU,
        send: pU => {
          aU(UU), XU(null), pU().catch((pU => {
            console.warn("Couldn't claim achievements", pU), XU(UU)
          })).finally((() => {
            aU((pU => pU === UU ? null : pU))
          }))
        }
      }
    }

    function DU(UU) {
      let {
        badge: pU,
        claims: aU,
        className: EU,
        failedClassName: DU
      } = UU;
      const {
        t: vU,
        selectedLanguage: AU
      } = (0, cU.J)(), nU = hU(pU.key), MU = (0, dU.g)(pU);
      return MU ? MU.here ? (0, sU.jsxs)(sU.Fragment, {
        children: [(0, sU.jsx)(XU.j, {
          className: EU,
          disabled: nU.claiming,
          onClick: () => {
            nU.send((() => aU.claim(MU.keys)))
          },
          children: [vU("achievements:claim"), ...(0, HU.R)(vU, AU.code, MU.xp, MU.rewards)].join(" \xb7 ")
        }), nU.failed && (0, sU.jsx)("span", {
          className: DU,
          children: vU("achievements:claimFailed")
        })]
      }) : (0, sU.jsx)(XU.j, {
        className: EU,
        disabled: !0,
        children: vU("achievements:claimIn", {
          game: (0, HU.C)(vU, pU.face.scope)
        })
      }) : null
    }

    function vU(UU) {
      let {
        snapshot: pU,
        claims: aU,
        className: EU,
        failedClassName: dU
      } = UU;
      const {
        t: HU,
        selectedLanguage: DU
      } = (0, cU.J)(), vU = hU("all"), AU = pU.claimable.length;
      return 0 === AU ? null : (0, sU.jsxs)(sU.Fragment, {
        children: [(0, sU.jsx)(XU.j, {
          className: EU,
          disabled: vU.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(AU)
          },
          onClick: () => {
            vU.send(aU.claimAll)
          },
          children: HU("achievements:claimAll", {
            count: AU.toLocaleString(DU.code)
          })
        }), vU.failed && (0, sU.jsx)("span", {
          className: dU,
          children: HU("achievements:claimFailed")
        })]
      })
    }
  },
  45547: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      d: () => nU
    });
    aU(45450);
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1651),
      sU = aU(43058),
      hU = aU(45444),
      DU = aU(43085),
      vU = aU(45555),
      AU = aU(1455);

    function nU() {
      const {
        t: UU
      } = (0, dU.J)();
      return (0, AU.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: UU("achievements:unverifiedHint"),
        children: UU("achievements:unverified")
      })
    }

    function MU(UU) {
      let {
        snapshot: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, dU.J)(), cU = EU.code, HU = (0, vU.c)(pU);
      return (0, AU.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AU.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === HU.length ? aU("achievements:creatorGamesEmpty") : aU((0, DU.ab)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), HU.map((UU => (0, AU.jsxs)("section", {
          className: XU()("AchievementCreatorGame", {
            Current: UU.current
          }),
          children: [(0, AU.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AU.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: UU.name
            }), (0, AU.jsx)(nU, {}), (0, AU.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === UU.total ? aU("achievements:creatorUnlockedCount", {
                count: UU.unlocked.toLocaleString(cU)
              }) : aU("achievements:unlockedCount", {
                unlocked: UU.unlocked.toLocaleString(cU),
                total: UU.total.toLocaleString(cU)
              })
            })]
          }), UU.achievements.map((UU => (0, AU.jsx)(VU, {
            view: UU
          }, UU.key)))]
        }, UU.scope)))]
      })
    }
    const KU = (0, EU.memo)((function(UU) {
      let {
        snapshot: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)();
      return 0 === (0, vU.c)(pU).length ? null : (0, AU.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AU.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: aU("achievements:creatorGames")
        }), (0, AU.jsx)(MU, {
          snapshot: pU
        })]
      })
    }));

    function VU(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, dU.J)(), cU = null === pU.unlockedAt;
      return (0, AU.jsxs)(HU.e, {
        level: 2,
        surface: cU ? "panel" : "card",
        className: XU()("AchievementRow", {
          Locked: cU
        }),
        children: [(0, AU.jsx)(sU.d, {
          className: "AchievementRowIcon",
          scope: pU.scope,
          id: pU.id,
          locked: cU
        }), (0, AU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AU.jsx)("span", {
            className: "AchievementRowTitle",
            children: pU.title
          }), (0, AU.jsx)("span", {
            className: "AchievementRowDescription",
            children: pU.description
          }), (0, AU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [pU.progress && (0, AU.jsx)(hU.d, {
              value: pU.progress.value,
              target: pU.progress.target
            }), null !== pU.unlockedAt && (0, AU.jsx)("span", {
              children: aU("achievements:unlockedOn", {
                date: (0, DU.b)(EU.code, pU.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45488: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(42606),
      dU = aU(1609),
      HU = aU(1932),
      sU = aU(43085),
      hU = aU(1455);

    function DU(UU) {
      let {
        level: pU,
        totalXp: aU,
        wide: EU = !1
      } = UU;
      const {
        t: DU,
        selectedLanguage: vU
      } = (0, dU.J)();
      if (!XU.e) return null;
      const AU = vU.code,
        nU = (0, sU._)(DU, AU, pU);
      let MU;
      return EU ? MU = nU : void 0 !== aU && (MU = DU("achievements:xp", {
        xp: aU.toLocaleString(AU)
      })), (0, hU.jsxs)("div", {
        className: cU()("AchievementLevelChip", {
          Wide: EU
        }),
        title: nU,
        children: [(0, hU.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, XU.j)(pU.level)
          },
          children: [(0, hU.jsx)(HU.d, {
            name: "trophy"
          }), DU("achievements:accountLevel", {
            level: pU.level.toLocaleString(AU)
          })]
        }), (EU || void 0 !== MU) && (0, hU.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [EU && (0, hU.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, hU.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * pU.xpIntoLevel / pU.xpForNextLevel + "%"
              }
            })
          }), void 0 !== MU && (0, hU.jsx)("span", {
            className: "AchievementLevelChipText",
            children: MU
          })]
        })]
      })
    }
  },
  45490: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU
    });
    const EU = 64;
    var cU = aU(2056),
      XU = aU(1484),
      dU = aU(5414),
      HU = aU(43099);
    async function sU(UU) {
      const pU = await XU.userContextManager.getCurrentUserContext(),
        aU = [];
      try {
        for (let XU = 0; XU < UU.length; XU += EU) {
          const HU = {
              achKeys: UU.slice(XU, XU + EU)
            },
            sU = await cU.e.makeSocialApiRequest("/social/claim-achievements", pU, HU, {
              retries: 0
            });
          if (aU.push(...sU.achClaimed), sU.achPass) {
            const {
              achPassSeasonId: UU,
              achPassXp: aU,
              achPassGainedXp: EU
            } = sU.achPass;
            dU.b.noteClaimedXp(pU, UU, aU, EU)
          }
        }
      } finally {
        (0, HU.invalidatePlayerAchievements)()
      }
      return aU
    }
  },
  45508: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU,
      f: () => DU
    });
    var EU = aU(76),
      cU = aU(2056),
      XU = aU(1484),
      dU = aU(43099);
    let HU = 0;
    const sU = new Set;

    function hU(UU) {
      HU = UU;
      for (const pU of sU) pU()
    }

    function DU() {
      const [UU, pU] = (0, EU.useState)(HU > 0);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          pU(HU > 0)
        };
        return UU(), sU.add(UU), () => {
          sU.delete(UU)
        }
      }), []), UU
    }
    async function vU(UU) {
      hU(HU + 1);
      try {
        const pU = {
            achKeys: [...UU]
          },
          aU = await cU.e.makeSocialApiRequest("/social/set-achievement-showcase", await XU.userContextManager.getCurrentUserContext(), pU, {
            retries: 0
          });
        return (0, dU.invalidatePlayerAchievements)(), aU.achShowcase
      } finally {
        hU(HU - 1)
      }
    }
  },
  45555: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => XU
    });
    var EU = aU(5320);

    function cU(UU, pU) {
      let aU = 0;
      for (const XU in UU.unlocks) {
        var cU;
        (null === (cU = (0, EU.l)(XU)) || void 0 === cU ? void 0 : cU.scope) === pU && aU++
      }
      return aU
    }

    function XU(UU) {
      const {
        creatorSet: pU
      } = UU, aU = [];
      if (pU) {
        const {
          scope: XU,
          name: dU
        } = pU.game, HU = pU.achievements.map((pU => {
          const aU = (0, EU.g)(XU, pU.id),
            cU = Object.hasOwn(UU.unlocks, aU) ? UU.unlocks[aU] : null,
            dU = Object.hasOwn(UU.counters, aU) ? UU.counters[aU] : 0;
          return {
            key: aU,
            scope: XU,
            id: pU.id,
            title: pU.title,
            description: pU.description,
            unlockedAt: cU,
            progress: null === cU && void 0 !== pU.target ? {
              value: Math.min(dU, pU.target),
              target: pU.target
            } : null
          }
        }));
        aU.push({
          scope: XU,
          name: dU,
          current: !0,
          unlocked: cU(UU, XU),
          total: HU.length,
          achievements: [...HU.filter((UU => null !== UU.unlockedAt)), ...HU.filter((UU => null === UU.unlockedAt))]
        })
      }
      for (const EU of UU.creatorGames) EU.scope !== (null === pU || void 0 === pU ? void 0 : pU.game.scope) && aU.push({
        scope: EU.scope,
        name: EU.name,
        current: !1,
        unlocked: cU(UU, EU.scope),
        total: null,
        achievements: []
      });
      return aU
    }

    function dU(UU, pU) {
      const aU = (0, EU.l)(pU);
      if (!aU || !(0, EU.k)(aU.scope)) return null;
      const [cU] = XU(UU), dU = null !== cU && void 0 !== cU && cU.current && cU.scope === aU.scope ? cU.achievements.find((UU => UU.key === pU)) : void 0;
      return dU ? {
        ...dU,
        gameName: cU.name
      } : null
    }
  },
  45538: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU,
      g: () => hU
    });
    var EU = aU(76),
      cU = aU(2056),
      XU = aU(1482);
    const dU = 6e4;
    let HU = null;

    function sU(UU, pU) {
      var aU;
      if ((null === (aU = HU) || void 0 === aU ? void 0 : aU.userContext) === UU && pU - HU.requestedAtMs < dU) return HU.response;
      const EU = cU.e.makeSocialApiRequest("/social/get-friends-achievements", UU, {}),
        XU = {
          userContext: UU,
          response: EU,
          requestedAtMs: pU
        };
      return HU = XU, EU.catch((() => {
        HU === XU && (HU = null)
      })), EU
    }

    function hU() {
      const {
        userContext: UU,
        isUserContextUpdating: pU
      } = (0, XU.d)(), [aU, cU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (pU) return;
        let aU = !0;
        return cU(null), sU(UU, Date.now()).then((UU => {
          aU && null !== UU.achHeld && cU(UU)
        })).catch((UU => {
          console.error("Failed to load friends' achievements", UU)
        })), () => {
          aU = !1
        }
      }), [pU, UU]), aU
    }
    let DU = null;

    function vU(UU, pU) {
      if (DU) return DU(pU);
      const aU = {
        achKey: pU
      };
      return cU.e.makeSocialApiRequest("/social/get-achievement-friends", UU, aU).then((UU => UU.achFriends))
    }
  },
  45499: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      f: () => vU,
      g: () => AU
    });
    var EU = aU(76),
      cU = aU(43069),
      XU = aU(45396),
      dU = aU(45490),
      HU = aU(45508),
      sU = aU(45465),
      hU = aU(45516);
    const DU = {
        saveShowcase: HU.c,
        claim: dU.c
      },
      vU = {
        achAll: !0
      };

    function AU(UU, pU) {
      const [aU, cU] = (0, EU.useState)(null), XU = (0, EU.useRef)(UU);
      (0, EU.useEffect)((() => {
        XU.current = UU
      }), [UU]);
      const dU = (0, hU.e)(),
        HU = (0, EU.useMemo)((() => {
          var pU;
          if (null === UU || void 0 === UU || !UU.achView || !UU.achAll) return null;
          const EU = (null === aU || void 0 === aU ? void 0 : aU.over) === UU ? aU : null,
            cU = null === (pU = UU.achOwnClaimable) || void 0 === pU ? void 0 : pU.filter((UU => !(null !== EU && void 0 !== EU && EU.claimed.includes(UU))));
          let XU;
          if (cU && UU.achOwnAll) XU = nU(UU, UU.achOwnAll, cU, dU);
          else {
            const pU = (0, sU.d)(UU.achView, UU.achAll, UU.achReleasedScopes);
            XU = cU ? MU(pU, cU, dU) : pU
          }
          return null !== EU && void 0 !== EU && EU.showcase ? {
            ...XU,
            showcase: EU.showcase
          } : XU
        }), [UU, aU, dU]);
      if (!pU) return {
        snapshot: HU,
        saveShowcase: null,
        claims: null
      };
      const DU = UU => {
          const pU = XU.current;
          pU && cU((aU => UU((null === aU || void 0 === aU ? void 0 : aU.over) === pU ? aU : {
            over: pU,
            showcase: null,
            claimed: []
          })))
        },
        vU = async UU => {
          if (UU.length > 0) {
            const aU = await pU.claim(UU);
            DU((UU => ({
              ...UU,
              claimed: [...UU.claimed, ...aU]
            })))
          }
        };
      return {
        snapshot: HU,
        saveShowcase: async UU => {
          const aU = await pU.saveShowcase(UU);
          DU((UU => ({
            ...UU,
            showcase: aU
          })))
        },
        claims: {
          claim: vU,
          claimAll: () => {
            var UU;
            return vU(null !== (UU = null === HU || void 0 === HU ? void 0 : HU.claimable) && void 0 !== UU ? UU : [])
          }
        }
      }
    }

    function nU(UU, pU, aU, EU) {
      var dU;
      const HU = {
        ...pU.achClaims
      };
      for (const cU of Object.keys(pU.achUnlocks)) Object.hasOwn(HU, cU) || aU.includes(cU) || (HU[cU] = 0);
      return (0, XU.b)({
        hasRecord: (null !== (dU = UU.achView.achXp) && void 0 !== dU ? dU : 0) > 0 || Object.keys(pU.achUnlocks).length > 0,
        releasedScopes: UU.achReleasedScopes,
        scopes: [],
        rewardScopes: [],
        unlocks: pU.achUnlocks,
        claims: HU,
        counters: pU.achCounters,
        showcase: UU.achView.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: {}
      }, cU.h, EU)
    }

    function MU(UU, pU, aU) {
      const EU = {
        ...UU.claims
      };
      for (const cU of pU) delete EU[cU];
      const XU = pU.filter((UU => cU.h.givesClaimAt(UU, aU))),
        dU = XU.filter((UU => cU.h.isClaimableIn(UU, [])));
      return {
        ...UU,
        hasRecord: UU.xp > 0 || Object.keys(UU.unlocks).length > 0,
        claims: EU,
        unclaimed: XU,
        claimable: dU
      }
    }
  },
  45516: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(76),
      cU = aU(45437),
      XU = aU(5405);

    function dU() {
      const [UU, pU] = (0, EU.useState)(XU.A);
      return (0, EU.useEffect)((() => (0, cU.c)((() => {
        pU((0, XU.A)())
      }))), []), UU
    }
  },
  45521: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(76);

    function cU(UU, pU) {
      if (pU) return UU.length - 1;
      const aU = UU.findLastIndex((UU => UU <= 1));
      return Math.max(0, aU)
    }

    function XU(UU) {
      let {
        pages: pU,
        bodyRef: aU,
        innerRef: XU,
        tabsRef: dU,
        mountedCount: HU,
        lastMounted: sU,
        placeFocused: hU
      } = UU;
      const DU = (0, EU.useRef)(new Map),
        [vU, AU] = (0, EU.useState)(null),
        nU = (0, EU.useRef)(vU),
        MU = (0, EU.useRef)(0),
        [KU, VU] = (0, EU.useState)(pU[0]),
        bU = null !== vU && void 0 !== vU ? vU : pU.includes(KU) ? KU : pU[0],
        CU = (0, EU.useRef)(hU);
      CU.current = hU;
      const rU = UU => {
          nU.current = UU, AU(UU)
        },
        TU = UU => {
          var pU;
          const EU = aU.current,
            cU = DU.current.get(UU);
          void 0 !== cU && (!0 !== (null === (pU = CU.current) || void 0 === pU ? void 0 : pU.call(CU, cU)) && (null === cU.previousElementSibling ? EU.scrollTop = 0 : cU.scrollIntoView({
            block: "start"
          })), MU.current = EU.scrollTop)
        },
        fU = () => {
          null !== nU.current && TU(nU.current)
        },
        WU = () => {
          const UU = aU.current,
            EU = UU.getBoundingClientRect().top,
            XU = pU.map((UU => {
              var pU, aU;
              return (null !== (pU = null === (aU = DU.current.get(UU)) || void 0 === aU ? void 0 : aU.getBoundingClientRect().top) && void 0 !== pU ? pU : 1 / 0) - EU
            })),
            dU = null === sU && UU.scrollTop + UU.clientHeight >= UU.scrollHeight - 1;
          VU(pU[cU(XU, dU)])
        },
        qU = () => {
          null !== nU.current && (rU(null), WU())
        };
      (0, EU.useLayoutEffect)((() => {
        null === nU.current || pU.includes(nU.current) || qU()
      })), (0, EU.useLayoutEffect)((() => {
        const UU = nU.current;
        null !== UU && (null === sU || pU.indexOf(sU) < pU.indexOf(UU)) && TU(UU)
      }), [HU]), (0, EU.useEffect)((() => {
        const UU = new ResizeObserver(fU);
        return UU.observe(aU.current), UU.observe(XU.current), () => {
          UU.disconnect()
        }
      }), []);
      const lU = (0, EU.useRef)(new Map);
      return {
        lit: bU,
        held: vU,
        jumpTo: UU => {
          rU(UU), TU(UU)
        },
        placeHeld: fU,
        sectionRef: UU => {
          let pU = lU.current.get(UU);
          return void 0 === pU && (pU = pU => {
            pU ? DU.current.set(UU, pU) : DU.current.delete(UU)
          }, lU.current.set(UU, pU)), pU
        },
        scrollerProps: {
          onScroll: () => {
            null === nU.current ? WU() : Math.abs(aU.current.scrollTop - MU.current) > 1 && qU()
          },
          onClick: UU => {
            var pU;
            null !== (pU = dU.current) && void 0 !== pU && pU.contains(UU.target) || qU()
          },
          onFocus: UU => {
            var pU;
            const aU = null === nU.current ? null : DU.current.get(nU.current);
            !aU || aU.contains(UU.target) || null !== (pU = dU.current) && void 0 !== pU && pU.contains(UU.target) || qU()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);