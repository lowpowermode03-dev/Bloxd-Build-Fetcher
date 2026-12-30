export const id = 352;
export const ids = [352];
export const modules = {
  45008: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => Zw
    });
    var pK = iK(59),
      aK = iK(78),
      AK = iK(1340),
      XK = iK.n(AK),
      VK = iK(5213),
      rK = iK(42543),
      QK = iK(1496),
      WK = iK(39597),
      UK = iK(2357),
      vK = iK(45012),
      sK = iK(44956),
      jK = iK(1974),
      tK = iK(1862),
      RK = iK(1884),
      cK = iK(45020),
      PK = iK(44942),
      uK = iK(407),
      YK = iK(137);
    const qK = 5;

    function gK(KK, wK) {
      return null !== wK && KK.achName.toLowerCase() === wK.toLowerCase()
    }
    var IK = iK(3931),
      LK = iK(3765),
      HK = iK(1397),
      hK = iK(2219),
      NK = iK(45025),
      bK = iK(1368);

    function CK(KK) {
      let {
        friends: wK,
        achievementKey: iK,
        companion: aK
      } = KK;
      const {
        t: AK,
        selectedLanguage: VK
      } = (0, QK.C)(), {
        userContext: rK
      } = (0, HK.c)(), [WK, UK] = (0, pK.useState)(null), [vK, sK] = (0, pK.useState)(null), jK = (0, pK.useRef)(!0);
      (0, pK.useEffect)((() => (jK.current = !0, () => {
        jK.current = !1
      })), []);
      const tK = function(KK, wK, iK) {
        const pK = (0, YK.b)(KK.achHeld, wK);
        if (!pK) return null;
        const aK = pK.achNamed.map((wK => KK.achFriends[wK]));
        null !== pK.achWith && (aK.push(KK.achFriends[pK.achWith]), aK.sort(((KK, wK) => KK.achName.localeCompare(wK.achName))));
        const AK = KK => gK(KK, iK),
          XK = aK.some(AK),
          VK = XK ? pK.achCount - 1 : pK.achCount;
        return 0 === VK ? null : {
          count: VK,
          named: aK.filter((KK => !AK(KK))).slice(0, qK),
          others: XK
        }
      }(wK, iK, aK);
      if (!tK) return null;
      const cK = (null === WK || void 0 === WK ? void 0 : WK.key) === iK ? function(KK, wK) {
          return KK.filter((KK => !gK(KK, wK)))
        }(WK.friends, aK) : null,
        PK = cK && cK.length > 0 ? cK : null,
        uK = null !== PK && void 0 !== PK ? PK : tK.named,
        IK = PK ? 0 : tK.count - tK.named.length,
        LK = PK ? PK.length : tK.count;
      return (0, bK.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, bK.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, bK.jsx)(RK.b, {
            name: "user-group"
          }), DK(AK, LK.toLocaleString(VK.code), 1 === LK, tK.others)]
        }), uK.length > 0 && (0, bK.jsxs)("span", {
          className: XK()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== PK
          }),
          children: [uK.map((KK => (0, bK.jsx)(JK, {
            friend: KK
          }, KK.achName))), IK > 0 && (0, bK.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: vK === iK,
            onClick: () => {
              if (vK === iK) return;
              const KK = iK;
              sK(KK), (0, NK.e)(rK, KK).then((wK => {
                jK.current && wK && wK.length > 0 && UK({
                  key: KK,
                  friends: wK
                })
              })).catch((KK => {
                console.error("Failed to load an achievement's friends", KK), jK.current && hK.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                jK.current && sK((wK => wK === KK ? null : wK))
              }))
            },
            children: AK("achievements:friendsMore", {
              count: IK.toLocaleString(VK.code)
            })
          })]
        })]
      })
    }

    function DK(KK, wK, iK, pK) {
      return pK ? iK ? KK("achievements:otherFriendsHaveOne") : KK("achievements:otherFriendsHaveMany", {
        count: wK
      }) : iK ? KK("achievements:friendsHaveOne") : KK("achievements:friendsHaveMany", {
        count: wK
      })
    }

    function JK(KK) {
      let {
        friend: wK
      } = KK;
      const iK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => () => {
        LK.c.release(iK)
      }), []), (0, bK.jsx)("button", {
        ref: iK,
        type: "button",
        className: "AchievementFriendName",
        [LK.e]: !0,
        onClick: () => {
          const KK = (0, IK.b)(wK.achName);
          LK.c.toggle(iK, {
            playerSocialPreview: null !== KK && void 0 !== KK ? KK : MK(wK),
            isFriend: !0,
            showLocation: void 0 !== KK,
            anchor: iK.current
          })
        },
        children: wK.achName
      })
    }

    function MK(KK) {
      return {
        isError: !1,
        name: KK.achName,
        urlId: KK.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: uK.b,
        location: {
          status: "offline"
        }
      }
    }
    var OK = iK(42506),
      dK = iK(44950),
      fK = iK(44992),
      eK = iK(44932),
      oK = iK(44962),
      FK = iK(42540),
      ZK = iK(1574);

    function xK(KK) {
      let {
        badge: wK,
        snapshot: iK,
        context: aK,
        shownKey: AK,
        onShowTier: VK,
        onClose: rK,
        nowMs: WK
      } = KK;
      const {
        t: vK,
        selectedLanguage: tK
      } = (0, QK.C)(), uK = (0, sK.u)(wK, AK), YK = (0, sK.q)(wK, uK), qK = null === uK.unlockedAt, gK = (0, FK.j)(vK, uK), IK = qK ? uK : wK.next, LK = null === IK || null === IK.countsIn || IK.hidden ? null : (0, FK.f)(vK, IK.countsIn, IK.scope, IK.countsInMaxPerMinute), HK = aK.rarities.get(uK.key), hK = qK || uK.toClaim ? (0, FK.P)(vK, tK.code, uK.xp) : null, NK = (0, dK.i)(vK, tK.code, uK, WK), DK = (0, pK.useRef)(null), JK = (0, pK.useRef)(null), {
        after: MK
      } = (0, UK.f)(DK, "y", uK.key), fK = (0, pK.useRef)(!0);
      return (0, pK.useEffect)((() => {
        var KK;
        null === AK || fK.current || (null === (KK = JK.current) || void 0 === KK || KK.focus());
        fK.current = !1
      }), [AK]), (0, bK.jsxs)(ZK.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: DK,
        className: XK()("AchievementCabinetDetail", (0, PK.e)(uK.difficulty), {
          MoreBelow: MK
        }),
        children: [(0, bK.jsx)(jK.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: vK("notifications:close"),
          onClick: rK,
          children: (0, bK.jsx)(RK.b, {
            name: "xmark"
          })
        }), (0, bK.jsxs)("div", {
          ref: JK,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, bK.jsx)(OK.d, {
            className: "AchievementCabinetDetailIcon",
            scope: uK.scope,
            id: uK.id,
            locked: qK,
            hidden: uK.hidden
          }), (0, bK.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, bK.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, FK.F)(vK, uK)
            }), (0, bK.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, bK.jsx)("span", {
                children: (0, FK.w)(vK, uK.scope)
              }), uK.tier && (0, bK.jsx)("span", {
                children: (0, FK.y)(vK, uK.tier)
              }), (0, bK.jsx)(PK.d, {
                difficulty: uK.difficulty
              }), null !== hK && (0, bK.jsx)("span", {
                children: hK
              }), uK.toClaim && (0, bK.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: vK("achievements:toClaimTag")
              }), null !== NK && (0, bK.jsx)("span", {
                children: NK
              })]
            })]
          })]
        }), (gK || null !== LK) && (0, bK.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [gK, null !== LK && (0, bK.jsx)(SK, {
            text: LK
          })]
        }), (0, bK.jsx)(yK, {
          view: uK
        }), HK && (0, bK.jsx)(oK.c, {
          rarity: HK
        }), null !== uK.companion && (0, bK.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, bK.jsx)(RK.b, {
            name: "user-group"
          }), vK("achievements:earnedWith", {
            name: uK.companion
          })]
        }), aK.friends && (0, bK.jsx)(CK, {
          friends: aK.friends,
          achievementKey: uK.key,
          companion: uK.companion
        }), (aK.claims || aK.saveShowcase) && (0, bK.jsxs)("div", {
          className: XK()("AchievementCabinetDetailActions", {
            Hidden: qK
          }),
          children: [aK.claims && (0, bK.jsx)(cK.f, {
            badge: wK,
            claims: aK.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== wK.face.unlockedAt && aK.saveShowcase && (0, bK.jsx)(mK, {
            badge: wK,
            snapshot: iK,
            save: aK.saveShowcase
          })]
        }), YK.length > 0 && (0, bK.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: YK.map((KK => (0, bK.jsx)("li", {
            children: (0, bK.jsx)(zK, {
              view: KK,
              next: KK === wK.next,
              onPick: () => {
                VK(KK.key)
              }
            })
          }, KK.key)))
        })]
      })
    }

    function yK(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, QK.C)();
      return null !== wK.unlockedAt ? (0, bK.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: wK.undated ? iK("achievements:earned") : iK("achievements:unlockedOn", {
          date: (0, FK.c)(pK.code, wK.unlockedAt)
        })
      }) : wK.hidden ? (0, bK.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: iK("achievements:secretProgress")
      }) : wK.progress && (0, bK.jsx)(eK.b, {
        value: wK.progress.value,
        target: wK.progress.target
      })
    }

    function zK(KK) {
      let {
        view: wK,
        next: iK,
        onPick: pK
      } = KK;
      const {
        t: aK,
        selectedLanguage: AK
      } = (0, QK.C)(), VK = null === wK.unlockedAt, rK = VK ? (0, FK.P)(aK, AK.code, wK.xp) : wK.undated ? aK("achievements:earned") : (0, FK.c)(AK.code, wK.unlockedAt);
      return (0, bK.jsxs)("button", {
        type: "button",
        className: XK()("AchievementCabinetTier", (0, PK.e)(wK.difficulty), {
          Locked: VK,
          Next: iK
        }),
        onClick: pK,
        children: [(0, bK.jsx)(OK.d, {
          scope: wK.scope,
          id: wK.id,
          locked: VK,
          hidden: wK.hidden,
          lockBadge: !1
        }), (0, bK.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, bK.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, bK.jsx)("span", {
              children: (0, FK.F)(aK, wK)
            }), (0, bK.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, bK.jsx)(PK.d, {
                difficulty: wK.difficulty
              }), null !== rK && (0, bK.jsxs)("span", {
                children: [rK, wK.toClaim && (0, bK.jsxs)(bK.Fragment, {
                  children: [" \xb7 ", (0, bK.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: aK("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, bK.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, FK.j)(aK, wK)
          }), iK && (0, bK.jsx)(yK, {
            view: wK
          })]
        })]
      })
    }

    function SK(KK) {
      let {
        text: wK
      } = KK;
      return (0, bK.jsx)(tK.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, bK.jsx)("div", {
          className: "CircleInfoTooltip",
          children: wK
        }),
        children: (0, bK.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": wK,
          children: (0, bK.jsx)(RK.b, {
            name: "circle-question"
          })
        })
      })
    }

    function mK(KK) {
      let {
        badge: wK,
        snapshot: iK,
        save: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), [XK, VK] = (0, pK.useState)(!1), WK = (0, fK.i)(), [UK, vK] = (0, pK.useState)(null), cK = KK => (0, sK.b)(wK, KK), PK = iK.showcase.some(cK), uK = !PK && iK.showcase.length >= rK.f;
      return (0, bK.jsxs)(bK.Fragment, {
        children: [(0, bK.jsx)(tK.d, {
          tooltipInner: AK("achievements:showcaseFull"),
          hideTooltip: !uK,
          children: (0, bK.jsxs)(jK._, {
            className: "AchievementCabinetDetailAction",
            active: PK,
            disabled: uK || XK || WK,
            onClick: () => {
              const KK = wK.face.key;
              VK(!0), vK(null), aK(PK ? iK.showcase.filter((KK => !cK(KK))) : [...iK.showcase, KK]).catch((wK => {
                console.warn("Couldn't save the achievement showcase", wK), vK(KK)
              })).finally((() => {
                VK(!1)
              }))
            },
            children: [(0, bK.jsx)(RK.b, {
              name: "star"
            }), AK(PK ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), UK === wK.face.key && (0, bK.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: AK("achievements:showcaseFailed")
        })]
      })
    }
    var TK = iK(146);
    const GK = (0, pK.memo)((function(KK) {
      let {
        badge: wK,
        rarities: iK,
        picked: pK,
        onPick: aK,
        dragProps: AK,
        endsIn: VK = null,
        caption: rK = null
      } = KK;
      const {
        t: WK,
        selectedLanguage: UK
      } = (0, QK.C)(), {
        face: vK
      } = wK, jK = wK.tiers.length > 1, tK = iK.get(vK.key), RK = (0, sK.i)(wK), cK = null !== RK, PK = [(0, FK.F)(WK, vK), ...tK ? [(0, FK.v)(WK, UK.code, tK)] : [], ...cK ? [WK("achievements:toClaimTag")] : [], ...VK ? [(0, FK.n)(WK, UK.code, VK)] : [], ...null !== rK ? [rK] : []].join(" \xb7 ");
      return (0, bK.jsxs)("button", {
        ...AK,
        type: "button",
        className: XK()("AchievementCabinetBadge", {
          Picked: pK,
          ToClaim: cK
        }),
        "aria-pressed": pK,
        title: PK,
        onClick: KK => {
          aK(wK.key, KK.currentTarget)
        },
        children: [(0, bK.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, bK.jsx)(OK.d, {
            scope: vK.scope,
            id: vK.id,
            locked: null === vK.unlockedAt,
            hidden: vK.hidden,
            lockBadge: !1
          }), RK && (0, bK.jsx)("span", {
            className: XK()("AchievementCabinetBadgeClaim", {
              Here: RK.here
            })
          }), VK && (0, bK.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, FK.B)(WK, UK.code, VK)
          }), jK && (0, bK.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: wK.tiers.map((KK => (0, bK.jsx)("span", {
              className: XK()("AchievementCabinetBadgeTier", {
                Earned: null !== KK.unlockedAt,
                ToClaim: KK.toClaim
              })
            }, KK.key)))
          })]
        }), null !== rK && (0, bK.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: rK
        })]
      })
    }), EK);

    function EK(KK, wK) {
      let {
        endsIn: iK = null,
        ...pK
      } = KK, {
        endsIn: aK = null,
        ...AK
      } = wK;
      return (0, TK.Vc)(pK, AK) && (0, TK.Vc)(iK, aK)
    }
    var kK = iK(44958);

    function lK(KK) {
      let {
        snapshot: wK,
        set: iK,
        badges: pK,
        summary: aK,
        retiresAtMs: AK,
        nowMs: VK,
        rarities: rK,
        picked: WK,
        onPick: UK,
        dragProps: vK,
        sectionRef: sK
      } = KK;
      const {
        t: jK,
        selectedLanguage: tK
      } = (0, QK.C)(), cK = tK.code, PK = (0, kK.u)(wK, iK.scope), uK = null === AK || aK.mastered ? null : (0, dK.c)(AK, VK), YK = jK("achievements:toClaim", {
        count: aK.toClaim.toLocaleString(cK)
      });
      return (0, bK.jsxs)("section", {
        ref: sK,
        className: "AchievementCabinetShelf",
        children: [(0, bK.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [aK.mastered && (0, bK.jsx)(RK.b, {
            name: "crown"
          }), (0, bK.jsx)("span", {
            children: (0, FK.w)(jK, iK.scope)
          }), PK > 0 && (0, bK.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === PK ? jK("achievements:secretsEarnedOne") : jK("achievements:secretsEarnedMany", {
              count: PK.toLocaleString(cK)
            })
          }), uK && (0, bK.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, FK.n)(jK, cK, uK)
          }), (0, bK.jsx)("span", {
            className: XK()("AchievementCabinetShelfCount", {
              Mastered: aK.mastered
            }),
            children: jK("achievements:unlockedCount", {
              unlocked: aK.unlocked,
              total: aK.total
            })
          }), aK.toClaim > 0 && (0, bK.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: YK,
            "aria-label": YK,
            children: aK.toClaim.toLocaleString(cK)
          })]
        }), (0, bK.jsx)(ZK.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: pK.map((KK => {
            const wK = (0, dK.g)(KK, VK);
            return (0, bK.jsx)(GK, {
              badge: KK,
              rarities: rK,
              picked: KK === WK,
              onPick: UK,
              dragProps: vK(KK),
              endsIn: null === wK || wK === AK ? null : (0, dK.c)(wK, VK)
            }, KK.key)
          }))
        })]
      })
    }

    function nK(KK) {
      let {
        groups: wK,
        rarities: iK,
        picked: pK,
        onPick: aK,
        dragProps: AK
      } = KK;
      const {
        t: XK,
        selectedLanguage: VK
      } = (0, QK.C)();
      return (0, bK.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, bK.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, bK.jsx)("span", {
            children: XK("achievements:limitedTime")
          })
        }), wK.map((KK => {
          var wK;
          let {
            set: rK,
            badges: QK
          } = KK;
          return (0, bK.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [rK && (0, bK.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, FK.w)(XK, rK.scope)
            }), (0, bK.jsx)(ZK.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: QK.map((KK => {
                const wK = (0, dK.m)(KK.face.definition);
                return (0, bK.jsx)(GK, {
                  badge: KK,
                  rarities: iK,
                  picked: KK === pK,
                  onPick: aK,
                  dragProps: AK(KK),
                  caption: null === wK ? null : (0, FK.e)(VK.code, wK)
                }, KK.key)
              }))
            })]
          }, null !== (wK = null === rK || void 0 === rK ? void 0 : rK.scope) && void 0 !== wK ? wK : "")
        }))]
      })
    }
    var BK = iK(45027),
      Kw = iK(39602);

    function ww(KK) {
      let {
        tabs: wK,
        onPick: iK
      } = KK;
      const aK = (0, pK.useRef)(null),
        AK = wK.map((KK => KK.value)).join(),
        {
          before: VK,
          after: rK
        } = (0, UK.f)(aK, "x", AK),
        QK = (KK, wK) => {
          const iK = aK.current,
            pK = KK * iK.clientWidth * .75,
            AK = (0, UK.d)(iK, "x", iK.scrollLeft + pK),
            XK = KK < 0 ? iK.firstElementChild : iK.lastElementChild;
          (KK < 0 ? !AK.before : !AK.after) && XK instanceof HTMLElement && document.activeElement === wK && wK.matches(":focus-visible") && XK.focus({
            preventScroll: !0
          }), iK.scrollBy({
            left: pK,
            behavior: "smooth"
          })
        };
      return (0, bK.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [VK && (0, bK.jsx)(iw, {
          direction: -1,
          onClick: QK
        }), (0, bK.jsx)("div", {
          ref: aK,
          className: XK()("AchievementSetPicker", {
            FadeBefore: VK,
            FadeAfter: rK
          }),
          children: wK.map((KK => (0, bK.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: jK.gb,
            onClick: () => {
              iK(KK.value)
            },
            children: [(0, bK.jsx)(Kw.b, {
              icon: KK.icon
            }), KK.label]
          }, KK.value)))
        }), rK && (0, bK.jsx)(iw, {
          direction: 1,
          onClick: QK
        })]
      })
    }

    function iw(KK) {
      let {
        direction: wK,
        onClick: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, bK.jsx)("button", {
        type: "button",
        className: XK()("AchievementSetPickerArrow", wK < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": pK(wK < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: KK => {
          iK(wK, KK.currentTarget)
        },
        children: (0, bK.jsx)(RK.b, {
          name: wK < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var pw = iK(45032);
    const aw = "Held";

    function Aw(KK) {
      return KK.classList.contains(aw)
    }

    function Xw(KK) {
      KK.classList.remove(aw), KK.style.flexBasis = ""
    }

    function Vw(KK, wK, iK) {
      const pK = function(KK, wK, iK) {
        const pK = KK.scrollHeight - wK.offsetHeight - iK;
        return KK.scrollTop + KK.clientHeight - pK
      }(KK, wK, iK);
      return pK <= 0 ? null : Math.max(0, Math.ceil(pK - iK))
    }

    function rw(KK, wK) {
      null !== wK ? (KK.classList.add(aw), KK.style.flexBasis = `${wK}px`) : Xw(KK)
    }

    function Qw(KK, wK, iK) {
      if (!Aw(wK)) return;
      const pK = Vw(KK, wK, iK);
      (null === pK || pK < wK.offsetHeight) && rw(wK, pK)
    }

    function Ww(KK, wK, iK) {
      const aK = (0, pK.useRef)(null),
        AK = (0, pK.useCallback)((() => parseFloat(getComputedStyle(wK.current).rowGap) || 0), [wK]),
        XK = (0, pK.useCallback)((() => {
          var wK, iK, pK;
          wK = KK.current, iK = aK.current, pK = AK(), iK.offsetHeight > 0 && rw(iK, Vw(wK, iK, pK))
        }), [KK, AK]),
        VK = (0, pK.useCallback)((() => {
          Xw(aK.current)
        }), []),
        rK = (0, pK.useCallback)((() => {
          Aw(aK.current) && Qw(KK.current, aK.current, AK())
        }), [KK, AK]);
      return (0, pK.useEffect)((() => {
        const pK = KK.current,
          XK = wK.current;
        if (null === pK || null === XK) return;
        let VK = 0;
        const rK = new ResizeObserver((() => {
          cancelAnimationFrame(VK), VK = requestAnimationFrame((() => {
            const KK = aK.current;
            null !== KK && Aw(KK) && (window.matchMedia(iK).matches ? Qw(pK, KK, AK()) : Xw(KK))
          }))
        }));
        return rK.observe(pK), rK.observe(XK), () => {
          rK.disconnect(), cancelAnimationFrame(VK)
        }
      }), [KK, wK, iK, AK]), {
        spaceRef: aK,
        closing: XK,
        release: VK,
        onShelvesScroll: rK
      }
    }

    function Uw(KK, wK, iK) {
      const pK = [...KK];
      return iK < pK.length ? [pK[wK], pK[iK]] = [pK[iK], pK[wK]] : pK.push(...pK.splice(wK, 1)), pK
    }

    function vw(KK, wK, iK) {
      let pK;
      if ("shelf" === wK.from) {
        if (null === wK.badge.face.unlockedAt || "off" === iK) return null;
        pK = function(KK, wK, iK) {
          const pK = KK.findIndex((KK => (0, sK.b)(wK, KK))),
            aK = [...KK];
          return -1 !== pK ? (aK[pK] = wK.face.key, Uw(aK, pK, iK)) : (iK < aK.length ? aK[iK] = wK.face.key : aK.push(wK.face.key), aK)
        }(KK, wK.badge, iK)
      } else {
        if (wK.index < 0 || wK.index >= KK.length) return null;
        const {
          index: aK
        } = wK;
        pK = "off" === iK ? KK.filter(((KK, wK) => wK !== aK)) : Uw(KK, aK, iK)
      }
      return pK.length === KK.length && pK.every(((wK, iK) => wK === KK[iK])) || pK.length > rK.f ? null : pK
    }
    const sw = 400,
      jw = 8,
      tw = 24,
      Rw = 48,
      Pw = .84,
      uw = 50,
      Yw = "data-achievement-drop",
      qw = {
        phase: "idle"
      },
      gw = {
        type: "none"
      };

    function Iw(KK, wK) {
      return {
        state: KK,
        effect: wK
      }
    }

    function Lw(KK) {
      return Iw(qw, "dragging" === KK.phase ? {
        type: "cancel"
      } : "pending" === KK.phase ? {
        type: "release"
      } : gw)
    }

    function Hw(KK, wK, iK) {
      return Math.hypot(wK - KK.startX, iK - KK.startY) > jw
    }

    function hw(KK) {
      return String(KK)
    }
    var Nw = iK(13919);
    const bw = 600,
      Cw = 150;

    function Dw(KK, wK) {
      var iK, pK, aK;
      return "off" === (aK = null === (iK = document.elementFromPoint(KK, wK)) || void 0 === iK || null === (pK = iK.closest(`[${Yw}]`)) || void 0 === pK ? void 0 : pK.getAttribute(Yw)) || "row" === aK ? aK : null !== aK && void 0 !== aK && /^\d+$/.test(aK) ? Number(aK) : null
    }

    function Jw(KK) {
      const wK = new AbortController;
      window.addEventListener("click", (iK => {
        iK.target instanceof Node && KK.contains(iK.target) && (iK.preventDefault(), iK.stopPropagation()), wK.abort()
      }), {
        capture: !0,
        signal: wK.signal
      }), setTimeout((() => {
        wK.abort()
      }), bw)
    }

    function Mw(KK, wK, iK, pK, aK, AK, XK) {
      let VK, rK = qw,
        QK = 0,
        WK = 0,
        UK = null,
        vK = {
          x: KK.clientX,
          y: KK.clientY
        },
        sK = !1,
        jK = !1;
      const tK = new AbortController,
        RK = KK.target instanceof Node && KK.target !== wK ? KK.target : null;
      null === RK || void 0 === RK || RK.addEventListener("touchmove", aK, {
        passive: !1,
        signal: tK.signal
      });
      const cK = () => {
          if (null === UK) return null;
          const KK = (wK = vK.x, iK = vK.y, pK = UK.height, {
            x: wK,
            y: iK - tw - pK / 2
          });
          var wK, iK, pK;
          UK.moveTo(KK.x, KK.y);
          const aK = Dw(KK.x, KK.y);
          return jK = "number" === typeof aK || "row" === aK, "row" === aK ? null : aK
        },
        PK = (KK, wK) => {
          vK = {
            x: KK,
            y: wK
          }, AK().over(iK, cK())
        },
        uK = KK => {
          const wK = KK - WK;
          if (WK = KK, QK = requestAnimationFrame(uK), null === pK || !sK || jK) return;
          const iK = pK.getBoundingClientRect(),
            aK = pK.scrollTop;
          pK.scrollTop += function(KK, wK, iK, pK) {
            const aK = Math.min(Rw, (iK - wK) / 3);
            if (aK <= 0) return 0;
            const AK = KK < wK + aK ? -(wK + aK - KK) : KK > iK - aK ? KK - (iK - aK) : 0;
            if (0 === AK) return 0;
            const XK = Math.ceil(Pw * Math.min(pK, uw) * Math.min(1, Math.abs(AK) / aK));
            return Math.sign(AK) * XK
          }(vK.y, iK.top, iK.bottom, wK), pK.scrollTop !== aK && PK(vK.x, vK.y)
        },
        YK = KK => {
          var iK;
          clearTimeout(VK), cancelAnimationFrame(QK), tK.abort(), null === (iK = UK) || void 0 === iK || iK.remove(), UK = null, KK && Jw(wK), XK()
        },
        qK = KK => {
          switch (KK.type) {
            case "none":
              return;
            case "wait":
              return void(VK = setTimeout((() => {
                gK({
                  type: "hold"
                })
              }), sw));
            case "release":
              return void YK(!1);
            case "pickUp":
              return Nw.i.play("badgePickedUp"), UK = function(KK) {
                var wK, iK;
                const pK = null !== (wK = KK.querySelector(".AchievementIcon")) && void 0 !== wK ? wK : KK,
                  aK = document.createElement("div");
                aK.className = "AchievementShowcaseTouchDragBadge", aK.style.fontSize = getComputedStyle(KK).fontSize, aK.append(pK.cloneNode(!0)), (null !== (iK = KK.closest(".AchievementCabinetView")) && void 0 !== iK ? iK : document.body).append(aK);
                const AK = aK.getBoundingClientRect();
                return {
                  height: AK.height,
                  moveTo: (KK, wK) => {
                    aK.style.transform = `translate(${KK-AK.left-AK.width/2}px, ${wK-AK.top-AK.height/2}px)`
                  },
                  remove: () => {
                    aK.remove()
                  }
                }
              }(wK), AK().pickUp(iK), PK(KK.x, KK.y), void(QK = requestAnimationFrame((KK => {
                WK = KK, uK(KK)
              })));
            case "drag":
              return sK = KK.moved, void PK(KK.x, KK.y);
            case "drop": {
              vK = {
                x: KK.x,
                y: KK.y
              };
              const wK = cK();
              return YK(!0), void AK().drop(iK, wK)
            }
            case "cancel":
              return YK(!0), void AK().cancel();
            case "tap":
              return YK(!1), AK().cancel(), wK.click(), void Jw(wK)
          }
        },
        gK = KK => {
          const wK = function(KK, wK) {
            switch (wK.type) {
              case "press": {
                if ("idle" !== KK.phase) return Iw(KK, gw);
                const {
                  pointerId: iK,
                  x: pK,
                  y: aK
                } = wK;
                return Iw({
                  phase: "pending",
                  pointerId: iK,
                  startX: pK,
                  startY: aK,
                  x: pK,
                  y: aK
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === KK.phase || wK.pointerId === KK.pointerId ? Iw(KK, gw) : Lw(KK);
              case "move": {
                if ("idle" === KK.phase || wK.pointerId !== KK.pointerId) return Iw(KK, gw);
                const {
                  x: iK,
                  y: pK
                } = wK;
                if ("pending" === KK.phase) return Hw(KK, iK, pK) ? Lw(KK) : Iw({
                  ...KK,
                  x: iK,
                  y: pK
                }, gw);
                const aK = KK.moved || Hw(KK, iK, pK);
                return Iw({
                  ...KK,
                  moved: aK
                }, {
                  type: "drag",
                  x: iK,
                  y: pK,
                  moved: aK
                })
              }
              case "hold":
                return "pending" !== KK.phase ? Iw(KK, gw) : Iw({
                  phase: "dragging",
                  pointerId: KK.pointerId,
                  startX: KK.startX,
                  startY: KK.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: KK.x,
                  y: KK.y
                });
              case "up":
                return "idle" === KK.phase || wK.pointerId !== KK.pointerId ? Iw(KK, gw) : "pending" === KK.phase ? Iw(qw, {
                  type: "release"
                }) : Iw(qw, KK.moved || Hw(KK, wK.x, wK.y) ? {
                  type: "drop",
                  x: wK.x,
                  y: wK.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === KK.phase || void 0 !== wK.pointerId && wK.pointerId !== KK.pointerId ? Iw(KK, gw) : Lw(KK)
            }
          }(rK, KK);
          rK = wK.state, qK(wK.effect)
        },
        {
          signal: IK
        } = tK;
      return window.addEventListener("pointerdown", (KK => {
        gK({
          type: "pointerDown",
          pointerId: KK.pointerId
        })
      }), {
        capture: !0,
        signal: IK
      }), window.addEventListener("pointermove", (KK => {
        gK({
          type: "move",
          pointerId: KK.pointerId,
          x: KK.clientX,
          y: KK.clientY
        })
      }), {
        signal: IK
      }), window.addEventListener("pointerup", (KK => {
        gK({
          type: "up",
          pointerId: KK.pointerId,
          x: KK.clientX,
          y: KK.clientY
        })
      }), {
        signal: IK
      }), window.addEventListener("pointercancel", (KK => {
        gK({
          type: "cancel",
          pointerId: KK.pointerId
        })
      }), {
        signal: IK
      }), window.addEventListener("contextmenu", (KK => {
        KK.preventDefault()
      }), {
        capture: !0,
        signal: IK
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && gK({
          type: "cancel"
        })
      }), {
        signal: IK
      }), window.addEventListener("blur", (() => {
        gK({
          type: "cancel"
        })
      }), {
        signal: IK
      }), gK({
        type: "press",
        pointerId: KK.pointerId,
        x: KK.clientX,
        y: KK.clientY
      }), {
        dispatch: gK,
        dragging: () => "dragging" === rK.phase
      }
    }

    function Ow(KK, wK, iK) {
      const [aK, AK] = (0, pK.useState)(null), [XK, VK] = (0, pK.useState)(null), [rK, QK] = (0, pK.useState)((() => window.matchMedia("(pointer: fine)").matches)), WK = (0, pK.useRef)(void 0), UK = (0, pK.useCallback)((() => {
        clearTimeout(WK.current), AK(null), VK(null)
      }), []), vK = function(KK, wK) {
        const iK = (0, pK.useRef)(wK);
        iK.current = wK;
        const aK = (0, pK.useRef)(null),
          AK = (0, pK.useCallback)((() => {
            var KK;
            null === (KK = aK.current) || void 0 === KK || KK.dispatch({
              type: "cancel"
            })
          }), []);
        (0, pK.useEffect)((() => AK), [AK]);
        const XK = (0, pK.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, pK.useEffect)((() => {
          const wK = KK.current;
          if (null === wK) return;
          const iK = new AbortController,
            {
              signal: pK
            } = iK;
          return wK.addEventListener("scroll", (() => {
            XK.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: pK
          }), wK.addEventListener("pointercancel", (() => {
            XK.current.swiped = !0
          }), {
            signal: pK
          }), window.addEventListener("pointerup", (() => {
            XK.current.swiped = !1
          }), {
            signal: pK
          }), () => {
            iK.abort()
          }
        }), [KK]);
        const VK = (0, pK.useCallback)((KK => {
            var wK;
            null !== (wK = aK.current) && void 0 !== wK && wK.dragging() && KK.cancelable && KK.preventDefault()
          }), []),
          rK = (0, pK.useCallback)((KK => {
            null === KK || void 0 === KK || KK.addEventListener("touchmove", VK, {
              passive: !1
            })
          }), [VK]);
        return {
          press: (0, pK.useCallback)(((wK, pK, AK) => {
            if (!wK.isPrimary || null !== aK.current) return;
            if (XK.current.swiped && performance.now() - XK.current.lastScrollAt < Cw) return;
            const rK = Mw(wK, pK, AK, KK.current, VK, (() => iK.current), (() => {
              aK.current === rK && (aK.current = null)
            }));
            aK.current = rK
          }), [KK, VK]),
          cancel: AK,
          scrollBlocker: rK
        }
      }(iK, {
        pickUp: AK,
        over: (wK, iK) => {
          VK(null !== iK && null !== vw(KK, wK, iK) ? iK : null)
        },
        drop: (iK, pK) => {
          const aK = null === pK ? null : vw(KK, iK, pK);
          UK(), null !== aK && (null === wK || void 0 === wK || wK(aK))
        },
        cancel: UK
      }), sK = KK.join("\n"), {
        cancel: jK
      } = vK;
      (0, pK.useEffect)((() => {
        jK(), clearTimeout(WK.current), AK(null), VK(null)
      }), [sK, jK]);
      const tK = wK => null === aK ? null : vw(KK, aK, wK),
        RK = KK => ({
          [Yw]: hw(KK),
          onDragOver: wK => {
            wK.currentTarget.contains(wK.target) && (wK.stopPropagation(), null !== tK(KK) ? (wK.preventDefault(), wK.dataTransfer.dropEffect = "move", VK(KK)) : VK(null))
          },
          onDragLeave: wK => {
            (function(KK) {
              const {
                relatedTarget: wK,
                currentTarget: iK,
                clientX: pK,
                clientY: aK
              } = KK;
              if (wK instanceof Node) return !iK.contains(wK);
              const AK = iK.getBoundingClientRect();
              return pK < AK.left || pK >= AK.right || aK < AK.top || aK >= AK.bottom
            })(wK) && VK((wK => wK === KK ? null : wK))
          },
          onDrop: iK => {
            iK.preventDefault(), iK.stopPropagation();
            const pK = tK(KK);
            UK(), null !== pK && (null === wK || void 0 === wK || wK(pK))
          }
        }),
        {
          press: cK,
          scrollBlocker: PK
        } = vK,
        uK = (0, pK.useCallback)((KK => ({
          ref: PK,
          draggable: rK,
          onPointerDown: wK => {
            QK("mouse" === wK.pointerType), "mouse" !== wK.pointerType && cK(wK.nativeEvent, wK.currentTarget, KK)
          },
          onDragStart: wK => {
            ! function(KK) {
              KK.dataTransfer.effectAllowed = "move", KK.dataTransfer.setData("text/plain", "")
            }(wK), clearTimeout(WK.current), WK.current = setTimeout((() => {
              AK(KK)
            }))
          },
          onDragEnd: UK
        })), [PK, rK, cK, UK]),
        YK = (0, pK.useMemo)((() => {
          const KK = new WeakMap;
          return wK => {
            let iK = KK.get(wK);
            return void 0 === iK && (iK = uK({
              from: "shelf",
              badge: wK
            }), KK.set(wK, iK)), iK
          }
        }), [uK]);
      return {
        shelfBadge: KK => null !== wK && null !== KK.face.unlockedAt ? YK(KK) : void 0,
        slot: (KK, iK) => ({
          props: null === wK ? {} : {
            ...iK ? uK({
              from: "showcase",
              index: KK
            }) : {},
            ...RK(KK)
          },
          dragged: "showcase" === (null === aK || void 0 === aK ? void 0 : aK.from) && aK.index === KK,
          target: null !== tK(KK),
          over: XK === KK
        }),
        row: () => null === wK ? {} : {
          [Yw]: hw("row"),
          onDragOver: KK => {
            KK.stopPropagation(), VK(null)
          },
          onDrop: KK => {
            KK.stopPropagation()
          }
        },
        off: () => null === wK ? {} : RK("off")
      }
    }
    const dw = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      fw = .6,
      ew = 120,
      ow = "creatorGames";

    function Fw(KK, wK) {
      return wK.offsetHeight + (parseFloat(getComputedStyle(KK).rowGap) || 0)
    }

    function Zw(KK) {
      let {
        snapshot: wK,
        context: iK,
        openOnKey: AK = null,
        tabsInMenuBar: jK
      } = KK;
      const {
        t: tK
      } = (0, QK.C)(), [RK, cK] = (0, pK.useState)(null), PK = (0, pK.useRef)(null), uK = (0, pK.useRef)(null), YK = (0, pK.useRef)(null), qK = (0, pK.useRef)(null), gK = (0, pK.useRef)(null), IK = (0, pK.useRef)(null), LK = (0, dK.q)(wK.shown.sets), HK = (0, pK.useMemo)((() => (0, sK.k)(wK, LK)), [wK, LK]), hK = HK.map((KK => KK.scope)).join(), NK = void 0 === wK.otherPlayer || null !== iK.saveShowcase, CK = function(KK, wK) {
        const [iK, aK] = (0, pK.useState)(null), AK = wK && !1 !== iK, {
          cabinet: XK,
          column: VK,
          showcase: rK,
          shelves: QK
        } = KK;
        (0, pK.useLayoutEffect)((() => {
          const KK = XK.current,
            wK = VK.current,
            iK = rK.current;
          if (null === KK || null === wK || null === iK) return;
          const pK = () => {
            const pK = window.matchMedia(dw).matches ? KK.clientHeight * fw : 0;
            aK(wK.clientHeight - pK - Fw(wK, iK) >= ew)
          };
          pK();
          const AK = new ResizeObserver(pK);
          return AK.observe(wK), AK.observe(iK), () => {
            AK.disconnect()
          }
        }), [XK, VK, rK, AK]);
        const WK = (0, pK.useRef)(null);
        return (0, pK.useLayoutEffect)((() => {
          if (null === iK) return;
          const KK = WK.current;
          if (WK.current = AK, !1 !== KK || !AK) return;
          const wK = VK.current,
            pK = rK.current,
            aK = QK.current,
            XK = null === aK || void 0 === aK ? void 0 : aK.querySelector(".AchievementCabinetBadge.Picked");
          if (wK && pK && aK && XK) {
            const KK = XK.getBoundingClientRect(),
              iK = aK.getBoundingClientRect().top - KK.top;
            iK > 0 && iK < Fw(wK, pK) + KK.height && (aK.scrollTop -= iK)
          }
        }), [VK, rK, QK, AK, iK]), AK
      }({
        cabinet: gK,
        column: YK,
        showcase: qK,
        shelves: PK
      }, NK && wK.showcase.length > 0), DK = (0, pK.useMemo)((() => (0, dK.h)(wK, LK)), [wK, LK]), {
        after: JK
      } = (0, UK.f)(PK, "y", `${hK}|${CK}|${DK.length>0}`), {
        saveShowcase: MK
      } = iK, eK = (0, fK.i)(), oK = Ow(wK.showcase, MK && !eK ? KK => {
        MK(KK).catch((KK => {
          console.warn("Couldn't save the achievement showcase", KK)
        }))
      } : null, PK), ZK = (0, pK.useMemo)((() => HK.map((KK => ({
        set: KK,
        badges: (0, sK.r)(wK, KK, LK),
        summary: (0, kK.y)(wK, KK, LK),
        retiresAtMs: (0, dK.n)(KK)
      })))), [wK, HK, LK]), yK = (0, pK.useMemo)((() => [...ZK, ...DK].flatMap((KK => KK.badges))), [ZK, DK]), [zK] = (0, pK.useState)((() => null !== AK && (0, sK.g)(yK, AK) ? AK : null)), [SK, mK] = (0, pK.useState)((() => {
        const KK = null === zK ? null : (0, sK.g)(yK, zK);
        return null === zK || null === KK || KK.face.key === zK ? null : {
          badgeKey: KK.key,
          tierKey: zK
        }
      })), [TK, GK] = (0, pK.useState)(null !== zK), [EK, Kw] = (0, pK.useState)((() => ({
        withRecord: wK.hasRecord,
        key: null !== zK && void 0 !== zK ? zK : (0, sK.m)(wK, ZK[0].badges)
      })));
      !EK.withRecord && wK.hasRecord && Kw({
        withRecord: !0,
        key: null !== zK && void 0 !== zK ? zK : (0, sK.m)(wK, ZK[0].badges)
      }), (0, pK.useEffect)((() => {
        if (null === zK) return;
        const KK = requestAnimationFrame((() => {
          var KK;
          const wK = null === (KK = PK.current) || void 0 === KK ? void 0 : KK.querySelector(".AchievementCabinetBadge.Picked");
          null === wK || void 0 === wK || wK.scrollIntoView({
            block: window.matchMedia(dw).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(KK)
        }
      }), []);
      const iw = Ww(PK, uK, dw),
        aw = iw.release,
        Aw = null !== RK && void 0 !== RK ? RK : EK.key,
        Xw = null === Aw ? null : (0, sK.g)(yK, Aw),
        Vw = (0, pK.useCallback)(((KK, wK) => {
          aw(), cK(KK), mK(null), GK(!0), null !== wK && window.matchMedia(dw).matches && requestAnimationFrame((() => {
            wK.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [aw]),
        rw = ZK.map((KK => {
          let {
            set: wK,
            summary: iK
          } = KK;
          return {
            value: wK.scope,
            icon: iK.mastered ? "crown" : wK.scope === VK.V ? "user" : "gamepad",
            label: (0, FK.w)(tK, wK.scope)
          }
        }));
      (0, pw.i)(wK).length > 0 && rw.push({
        value: ow,
        icon: "hammer",
        label: tK("achievements:creatorGames")
      });
      const Qw = (0, vK.c)({
          pages: rw.map((KK => KK.value)),
          bodyRef: PK,
          innerRef: uK,
          tabsRef: IK,
          mountedCount: rw.length,
          lastMounted: null
        }),
        Uw = KK => {
          if (KK !== ow) {
            var wK, iK;
            const pK = ZK.find((wK => wK.set.scope === KK)).badges,
              aK = null !== (wK = (0, sK.l)(pK)) && void 0 !== wK ? wK : null === (iK = pK[0]) || void 0 === iK ? void 0 : iK.key;
            aK && (cK(aK), mK(null))
          }
          aw(), (0, aK.flushSync)((() => {
            GK(!1)
          })), Qw.jumpTo(KK)
        },
        vw = NK && (0, bK.jsxs)("div", {
          ...oK.row(),
          ref: qK,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: rK.f
          }, ((KK, iK) => {
            const pK = iK < wK.showcase.length ? (0, kK.i)(wK, wK.showcase[iK]) : null,
              aK = oK.slot(iK, null !== pK),
              AK = {
                ...aK.props,
                className: XK()("AchievementCabinetShowcaseSlot", {
                  Dragged: aK.dragged,
                  DropTarget: aK.target,
                  DropOver: aK.over
                })
              };
            return pK ? (0, bK.jsx)("button", {
              ...AK,
              type: "button",
              onClick: KK => {
                Vw(pK.key, CK ? null : KK.currentTarget)
              },
              children: (0, bK.jsx)(OK.d, {
                scope: pK.scope,
                id: pK.id,
                locked: !1
              })
            }, iK) : (0, bK.jsx)("span", {
              ...AK
            }, iK)
          })), (0, bK.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: tK("achievements:showcaseLabel")
          })]
        });
      return (0, bK.jsxs)("div", {
        ref: gK,
        className: XK()("AchievementCabinetView", {
          SheetOpen: TK && null !== Xw
        }),
        children: [!jK && (0, bK.jsx)(ww, {
          tabs: rw,
          onPick: Uw
        }), (0, bK.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, bK.jsxs)("div", {
            ...oK.off(),
            ref: YK,
            className: "AchievementCabinetShelvesColumn",
            children: [CK && vw, (0, bK.jsx)("div", {
              ...Qw.scrollerProps,
              onScroll: () => {
                iw.onShelvesScroll(), Qw.scrollerProps.onScroll()
              },
              ref: PK,
              className: XK()("AchievementCabinetShelves", {
                MoreBelow: JK
              }),
              children: (0, bK.jsxs)("div", {
                ref: uK,
                className: "AchievementCabinetShelvesInner",
                children: [jK && (0, bK.jsx)(WK.c, {
                  tabs: rw,
                  value: Qw.lit,
                  ariaLabel: tK("achievementsTab:name"),
                  reselectable: !0,
                  onChange: Uw,
                  rowRef: IK
                }), !CK && vw, ZK.map((KK => {
                  let {
                    set: pK,
                    badges: aK,
                    summary: AK,
                    retiresAtMs: XK
                  } = KK;
                  return (0, bK.jsx)(lK, {
                    snapshot: wK,
                    set: pK,
                    badges: aK,
                    summary: AK,
                    retiresAtMs: XK,
                    nowMs: LK,
                    rarities: iK.rarities,
                    picked: Xw,
                    onPick: Vw,
                    dragProps: oK.shelfBadge,
                    sectionRef: Qw.sectionRef(pK.scope)
                  }, pK.scope)
                })), DK.length > 0 && (0, bK.jsx)(nK, {
                  groups: DK,
                  rarities: iK.rarities,
                  picked: Xw,
                  onPick: Vw,
                  dragProps: oK.shelfBadge
                }), (0, bK.jsx)("div", {
                  ref: Qw.sectionRef(ow),
                  children: (0, bK.jsx)(BK.e, {
                    snapshot: wK
                  })
                }), (0, bK.jsx)("div", {
                  ref: iw.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Xw && (0, bK.jsx)(xK, {
            badge: Xw,
            snapshot: wK,
            context: iK,
            shownKey: (null === SK || void 0 === SK ? void 0 : SK.badgeKey) === Xw.key ? SK.tierKey : null,
            onShowTier: KK => {
              mK({
                badgeKey: Xw.key,
                tierKey: KK
              })
            },
            onClose: () => {
              iw.closing(), GK(!1)
            },
            nowMs: LK
          }, Xw.key)]
        })]
      })
    }
  },
  45020: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      f: () => WK,
      i: () => QK
    });
    var pK = iK(59),
      aK = iK(1496),
      AK = iK(1974),
      XK = iK(44956),
      VK = iK(42540),
      rK = iK(1368);

    function QK(KK) {
      const [wK, iK] = (0, pK.useState)(null), [aK, AK] = (0, pK.useState)(null);
      return {
        claiming: wK === KK,
        failed: aK === KK,
        send: wK => {
          iK(KK), AK(null), wK().catch((wK => {
            console.warn("Couldn't claim achievements", wK), AK(KK)
          })).finally((() => {
            iK((wK => wK === KK ? null : wK))
          }))
        }
      }
    }

    function WK(KK) {
      let {
        badge: wK,
        claims: iK,
        className: pK,
        failedClassName: WK
      } = KK;
      const {
        t: UK,
        selectedLanguage: vK
      } = (0, aK.C)(), sK = QK(wK.key), jK = (0, XK.i)(wK);
      return jK ? jK.here ? (0, rK.jsxs)(rK.Fragment, {
        children: [(0, rK.jsx)(AK.k, {
          className: pK,
          disabled: sK.claiming,
          onClick: () => {
            sK.send((() => iK.claim(jK.keys)))
          },
          children: [UK("achievements:claim"), ...(0, VK.K)(UK, vK.code, jK.xp, jK.rewards)].join(" \xb7 ")
        }), sK.failed && (0, rK.jsx)("span", {
          className: WK,
          children: UK("achievements:claimFailed")
        })]
      }) : (0, rK.jsx)(AK.k, {
        className: pK,
        disabled: !0,
        children: UK("achievements:claimIn", {
          game: (0, VK.w)(UK, wK.face.scope)
        })
      }) : null
    }

    function UK(KK) {
      let {
        snapshot: wK,
        claims: iK,
        className: pK,
        failedClassName: XK
      } = KK;
      const {
        t: VK,
        selectedLanguage: WK
      } = (0, aK.C)(), UK = QK("all"), vK = wK.claimable.length;
      return 0 === vK ? null : (0, rK.jsxs)(rK.Fragment, {
        children: [(0, rK.jsx)(AK.k, {
          className: pK,
          disabled: UK.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(vK)
          },
          onClick: () => {
            UK.send(iK.claimAll)
          },
          children: VK("achievements:claimAll", {
            count: vK.toLocaleString(WK.code)
          })
        }), UK.failed && (0, rK.jsx)("span", {
          className: XK,
          children: VK("achievements:claimFailed")
        })]
      })
    }
  },
  45027: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK,
      f: () => sK
    });
    iK(44935);
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1574),
      rK = iK(42506),
      QK = iK(44932),
      WK = iK(42540),
      UK = iK(45032),
      vK = iK(1368);

    function sK() {
      const {
        t: KK
      } = (0, XK.C)();
      return (0, vK.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: KK("achievements:unverifiedHint"),
        children: KK("achievements:unverified")
      })
    }

    function jK(KK) {
      let {
        snapshot: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, XK.C)(), aK = pK.code, VK = (0, UK.i)(wK);
      return (0, vK.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, vK.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === VK.length ? iK("achievements:creatorGamesEmpty") : iK((0, WK.U)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), VK.map((KK => (0, vK.jsxs)("section", {
          className: AK()("AchievementCreatorGame", {
            Current: KK.current
          }),
          children: [(0, vK.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, vK.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: KK.name
            }), (0, vK.jsx)(sK, {}), (0, vK.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === KK.total ? iK("achievements:creatorUnlockedCount", {
                count: KK.unlocked.toLocaleString(aK)
              }) : iK("achievements:unlockedCount", {
                unlocked: KK.unlocked.toLocaleString(aK),
                total: KK.total.toLocaleString(aK)
              })
            })]
          }), KK.achievements.map((KK => (0, vK.jsx)(RK, {
            view: KK
          }, KK.key)))]
        }, KK.scope)))]
      })
    }
    const tK = (0, pK.memo)((function(KK) {
      let {
        snapshot: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)();
      return 0 === (0, UK.i)(wK).length ? null : (0, vK.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, vK.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: iK("achievements:creatorGames")
        }), (0, vK.jsx)(jK, {
          snapshot: wK
        })]
      })
    }));

    function RK(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, XK.C)(), aK = null === wK.unlockedAt;
      return (0, vK.jsxs)(VK.d, {
        level: 2,
        surface: aK ? "panel" : "card",
        className: AK()("AchievementRow", {
          Locked: aK
        }),
        children: [(0, vK.jsx)(rK.d, {
          className: "AchievementRowIcon",
          scope: wK.scope,
          id: wK.id,
          locked: aK
        }), (0, vK.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, vK.jsx)("span", {
            className: "AchievementRowTitle",
            children: wK.title
          }), (0, vK.jsx)("span", {
            className: "AchievementRowDescription",
            children: wK.description
          }), (0, vK.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [wK.progress && (0, vK.jsx)(QK.b, {
              value: wK.progress.value,
              target: wK.progress.target
            }), null !== wK.unlockedAt && (0, vK.jsx)("span", {
              children: iK("achievements:unlockedOn", {
                date: (0, WK.c)(pK.code, wK.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44983: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(42099),
      XK = iK(1496),
      VK = iK(1884),
      rK = iK(42540),
      QK = iK(1368);

    function WK(KK) {
      let {
        level: wK,
        totalXp: iK,
        wide: pK = !1
      } = KK;
      const {
        t: WK,
        selectedLanguage: UK
      } = (0, XK.C)();
      if (!AK.c) return null;
      const vK = UK.code,
        sK = (0, rK.S)(WK, vK, wK);
      let jK;
      return pK ? jK = sK : void 0 !== iK && (jK = WK("achievements:xp", {
        xp: iK.toLocaleString(vK)
      })), (0, QK.jsxs)("div", {
        className: aK()("AchievementLevelChip", {
          Wide: pK
        }),
        title: sK,
        children: [(0, QK.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, AK.e)(wK.level)
          },
          children: [(0, QK.jsx)(VK.b, {
            name: "trophy"
          }), WK("achievements:accountLevel", {
            level: wK.level.toLocaleString(vK)
          })]
        }), (pK || void 0 !== jK) && (0, QK.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [pK && (0, QK.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, QK.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * wK.xpIntoLevel / wK.xpForNextLevel + "%"
              }
            })
          }), void 0 !== jK && (0, QK.jsx)("span", {
            className: "AchievementLevelChipText",
            children: jK
          })]
        })]
      })
    }
  },
  44985: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    const pK = 64;
    var aK = iK(2018),
      AK = iK(1403),
      XK = iK(5309),
      VK = iK(42552);
    async function rK(KK) {
      const wK = await AK.userContextManager.getCurrentUserContext(),
        iK = [];
      try {
        for (let AK = 0; AK < KK.length; AK += pK) {
          const VK = {
              achKeys: KK.slice(AK, AK + pK)
            },
            rK = await aK.e.makeSocialApiRequest("/social/claim-achievements", wK, VK, {
              retries: 0
            });
          if (iK.push(...rK.achClaimed), rK.achPass) {
            const {
              achPassSeasonId: KK,
              achPassXp: iK,
              achPassGainedXp: pK
            } = rK.achPass;
            XK.c.noteClaimedXp(wK, KK, iK, pK)
          }
        }
      } finally {
        (0, VK.invalidatePlayerAchievements)()
      }
      return iK
    }
  },
  44992: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      i: () => WK
    });
    var pK = iK(59),
      aK = iK(2018),
      AK = iK(1403),
      XK = iK(42552);
    let VK = 0;
    const rK = new Set;

    function QK(KK) {
      VK = KK;
      for (const wK of rK) wK()
    }

    function WK() {
      const [KK, wK] = (0, pK.useState)(VK > 0);
      return (0, pK.useEffect)((() => {
        const KK = () => {
          wK(VK > 0)
        };
        return KK(), rK.add(KK), () => {
          rK.delete(KK)
        }
      }), []), KK
    }
    async function UK(KK) {
      QK(VK + 1);
      try {
        const wK = {
            achKeys: [...KK]
          },
          iK = await aK.e.makeSocialApiRequest("/social/set-achievement-showcase", await AK.userContextManager.getCurrentUserContext(), wK, {
            retries: 0
          });
        return (0, XK.invalidatePlayerAchievements)(), iK.achShowcase
      } finally {
        QK(VK - 1)
      }
    }
  },
  45032: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      i: () => AK
    });
    var pK = iK(5207);

    function aK(KK, wK) {
      let iK = 0;
      for (const AK in KK.unlocks) {
        var aK;
        (null === (aK = (0, pK.j)(AK)) || void 0 === aK ? void 0 : aK.scope) === wK && iK++
      }
      return iK
    }

    function AK(KK) {
      const {
        creatorSet: wK
      } = KK, iK = [];
      if (wK) {
        const {
          scope: AK,
          name: XK
        } = wK.game, VK = wK.achievements.map((wK => {
          const iK = (0, pK.e)(AK, wK.id),
            aK = Object.hasOwn(KK.unlocks, iK) ? KK.unlocks[iK] : null,
            XK = Object.hasOwn(KK.counters, iK) ? KK.counters[iK] : 0;
          return {
            key: iK,
            scope: AK,
            id: wK.id,
            title: wK.title,
            description: wK.description,
            unlockedAt: aK,
            progress: null === aK && void 0 !== wK.target ? {
              value: Math.min(XK, wK.target),
              target: wK.target
            } : null
          }
        }));
        iK.push({
          scope: AK,
          name: XK,
          current: !0,
          unlocked: aK(KK, AK),
          total: VK.length,
          achievements: [...VK.filter((KK => null !== KK.unlockedAt)), ...VK.filter((KK => null === KK.unlockedAt))]
        })
      }
      for (const pK of KK.creatorGames) pK.scope !== (null === wK || void 0 === wK ? void 0 : wK.game.scope) && iK.push({
        scope: pK.scope,
        name: pK.name,
        current: !1,
        unlocked: aK(KK, pK.scope),
        total: null,
        achievements: []
      });
      return iK
    }

    function XK(KK, wK) {
      const iK = (0, pK.j)(wK);
      if (!iK || !(0, pK.i)(iK.scope)) return null;
      const [aK] = AK(KK), XK = null !== aK && void 0 !== aK && aK.current && aK.scope === iK.scope ? aK.achievements.find((KK => KK.key === wK)) : void 0;
      return XK ? {
        ...XK,
        gameName: aK.name
      } : null
    }
  },
  45025: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      h: () => rK
    });
    var pK = iK(59),
      aK = iK(2018),
      AK = iK(1397);
    const XK = 6e4;
    let VK = null;

    function rK() {
      const {
        userContext: KK,
        isUserContextUpdating: wK
      } = (0, AK.c)(), [iK, rK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        if (wK) return;
        let iK = !0;
        return rK(null),
          function(KK, wK) {
            var iK;
            if ((null === (iK = VK) || void 0 === iK ? void 0 : iK.userContext) === KK && wK - VK.requestedAtMs < XK) return VK.response;
            const pK = aK.e.makeSocialApiRequest("/social/get-friends-achievements", KK, {}),
              AK = {
                userContext: KK,
                response: pK,
                requestedAtMs: wK
              };
            return VK = AK, pK.catch((() => {
              VK === AK && (VK = null)
            })), pK
          }(KK, Date.now()).then((KK => {
            iK && null !== KK.achHeld && rK(KK)
          })).catch((KK => {
            console.error("Failed to load friends' achievements", KK)
          })), () => {
            iK = !1
          }
      }), [wK, KK]), iK
    }
    let QK = null;

    function WK(KK, wK) {
      if (QK) return QK(wK);
      const iK = {
        achKey: wK
      };
      return aK.e.makeSocialApiRequest("/social/get-achievement-friends", KK, iK).then((KK => KK.achFriends))
    }
  },
  44990: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      h: () => UK,
      j: () => vK
    });
    var pK = iK(59),
      aK = iK(42516),
      AK = iK(44889),
      XK = iK(44985),
      VK = iK(44992),
      rK = iK(44958),
      QK = iK(45001);
    const WK = {
        saveShowcase: VK.e,
        claim: XK.d
      },
      UK = {
        achAll: !0
      };

    function vK(KK, wK) {
      const [iK, XK] = (0, pK.useState)(null), VK = (0, pK.useRef)(KK);
      (0, pK.useEffect)((() => {
        VK.current = KK
      }), [KK]);
      const WK = (0, QK.b)(),
        UK = (0, pK.useMemo)((() => {
          var wK;
          if (null === KK || void 0 === KK || !KK.achView || !KK.achAll) return null;
          const pK = (null === iK || void 0 === iK ? void 0 : iK.over) === KK ? iK : null,
            XK = null === (wK = KK.achOwnClaimable) || void 0 === wK ? void 0 : wK.filter((KK => !(null !== pK && void 0 !== pK && pK.claimed.includes(KK))));
          let VK;
          if (XK && KK.achOwnAll) VK = function(KK, wK, iK, pK) {
            var XK;
            const VK = {
              ...wK.achClaims
            };
            for (const aK of Object.keys(wK.achUnlocks)) Object.hasOwn(VK, aK) || iK.includes(aK) || (VK[aK] = 0);
            return (0, AK.d)({
              hasRecord: (null !== (XK = KK.achView.achXp) && void 0 !== XK ? XK : 0) > 0 || Object.keys(wK.achUnlocks).length > 0,
              releasedScopes: KK.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: wK.achUnlocks,
              claims: VK,
              counters: wK.achCounters,
              showcase: KK.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, aK.e, pK)
          }(KK, KK.achOwnAll, XK, WK);
          else {
            const wK = (0, rK.e)(KK.achView, KK.achAll, KK.achReleasedScopes);
            VK = XK ? function(KK, wK, iK) {
              const pK = {
                ...KK.claims
              };
              for (const aK of wK) delete pK[aK];
              const AK = wK.filter((KK => aK.e.givesClaimAt(KK, iK))),
                XK = AK.filter((KK => aK.e.isClaimableIn(KK, [])));
              return {
                ...KK,
                hasRecord: KK.xp > 0 || Object.keys(KK.unlocks).length > 0,
                claims: pK,
                unclaimed: AK,
                claimable: XK
              }
            }(wK, XK, WK) : wK
          }
          return null !== pK && void 0 !== pK && pK.showcase ? {
            ...VK,
            showcase: pK.showcase
          } : VK
        }), [KK, iK, WK]);
      if (!wK) return {
        snapshot: UK,
        saveShowcase: null,
        claims: null
      };
      const vK = KK => {
          const wK = VK.current;
          wK && XK((iK => KK((null === iK || void 0 === iK ? void 0 : iK.over) === wK ? iK : {
            over: wK,
            showcase: null,
            claimed: []
          })))
        },
        sK = async KK => {
          if (KK.length > 0) {
            const iK = await wK.claim(KK);
            vK((KK => ({
              ...KK,
              claimed: [...KK.claimed, ...iK]
            })))
          }
        };
      return {
        snapshot: UK,
        saveShowcase: async KK => {
          const iK = await wK.saveShowcase(KK);
          vK((KK => ({
            ...KK,
            showcase: iK
          })))
        },
        claims: {
          claim: sK,
          claimAll: () => {
            var KK;
            return sK(null !== (KK = null === UK || void 0 === UK ? void 0 : UK.claimable) && void 0 !== KK ? KK : [])
          }
        }
      }
    }
  },
  45001: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(59),
      aK = iK(44930),
      AK = iK(5300);

    function XK() {
      const [KK, wK] = (0, pK.useState)(AK.B);
      return (0, pK.useEffect)((() => (0, aK.b)((() => {
        wK((0, AK.B)())
      }))), []), KK
    }
  },
  45012: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(59);

    function aK(KK) {
      let {
        pages: wK,
        bodyRef: iK,
        innerRef: aK,
        tabsRef: AK,
        mountedCount: XK,
        lastMounted: VK,
        placeFocused: rK
      } = KK;
      const QK = (0, pK.useRef)(new Map),
        [WK, UK] = (0, pK.useState)(null),
        vK = (0, pK.useRef)(WK),
        sK = (0, pK.useRef)(0),
        [jK, tK] = (0, pK.useState)(wK[0]),
        RK = null !== WK && void 0 !== WK ? WK : wK.includes(jK) ? jK : wK[0],
        cK = (0, pK.useRef)(rK);
      cK.current = rK;
      const PK = KK => {
          vK.current = KK, UK(KK)
        },
        uK = KK => {
          var wK;
          const pK = iK.current,
            aK = QK.current.get(KK);
          void 0 !== aK && (!0 !== (null === (wK = cK.current) || void 0 === wK ? void 0 : wK.call(cK, aK)) && (null === aK.previousElementSibling ? pK.scrollTop = 0 : aK.scrollIntoView({
            block: "start"
          })), sK.current = pK.scrollTop)
        },
        YK = () => {
          null !== vK.current && uK(vK.current)
        },
        qK = () => {
          const KK = iK.current,
            pK = KK.getBoundingClientRect().top,
            aK = wK.map((KK => {
              var wK, iK;
              return (null !== (wK = null === (iK = QK.current.get(KK)) || void 0 === iK ? void 0 : iK.getBoundingClientRect().top) && void 0 !== wK ? wK : 1 / 0) - pK
            })),
            AK = null === VK && KK.scrollTop + KK.clientHeight >= KK.scrollHeight - 1;
          tK(wK[function(KK, wK) {
            if (wK) return KK.length - 1;
            const iK = KK.findLastIndex((KK => KK <= 1));
            return Math.max(0, iK)
          }(aK, AK)])
        },
        gK = () => {
          null !== vK.current && (PK(null), qK())
        };
      (0, pK.useLayoutEffect)((() => {
        null === vK.current || wK.includes(vK.current) || gK()
      })), (0, pK.useLayoutEffect)((() => {
        const KK = vK.current;
        null !== KK && (null === VK || wK.indexOf(VK) < wK.indexOf(KK)) && uK(KK)
      }), [XK]), (0, pK.useEffect)((() => {
        const KK = new ResizeObserver(YK);
        return KK.observe(iK.current), KK.observe(aK.current), () => {
          KK.disconnect()
        }
      }), []);
      const IK = (0, pK.useRef)(new Map);
      return {
        lit: RK,
        held: WK,
        jumpTo: KK => {
          PK(KK), uK(KK)
        },
        placeHeld: YK,
        sectionRef: KK => {
          let wK = IK.current.get(KK);
          return void 0 === wK && (wK = wK => {
            wK ? QK.current.set(KK, wK) : QK.current.delete(KK)
          }, IK.current.set(KK, wK)), wK
        },
        scrollerProps: {
          onScroll: () => {
            null === vK.current ? qK() : Math.abs(iK.current.scrollTop - sK.current) > 1 && gK()
          },
          onClick: KK => {
            var wK;
            null !== (wK = AK.current) && void 0 !== wK && wK.contains(KK.target) || gK()
          },
          onFocus: KK => {
            var wK;
            const iK = null === vK.current ? null : QK.current.get(vK.current);
            !iK || iK.contains(KK.target) || null !== (wK = AK.current) && void 0 !== wK && wK.contains(KK.target) || gK()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);