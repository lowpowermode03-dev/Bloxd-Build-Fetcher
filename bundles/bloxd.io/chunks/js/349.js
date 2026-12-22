export const id = 349;
export const ids = [349];
export const modules = {
  44465: (II, LI, eI) => {
    eI.d(LI, {
      b: () => iL
    });
    var AI = eI(73),
      XI = eI(97),
      aI = eI(1309),
      KI = eI.n(aI),
      SI = eI(4335),
      fI = eI(41970),
      GI = eI(1438),
      uI = eI(39005),
      yI = eI(6877),
      TI = eI(44467),
      HI = eI(44418),
      vI = eI(1853),
      cI = eI(1745),
      JI = eI(1771),
      BI = eI(44469),
      hI = eI(44401),
      pI = eI(703),
      zI = eI(162);
    const dI = 5;

    function CI(II, LI) {
      return null !== LI && II.achName.toLowerCase() === LI.toLowerCase()
    }
    var wI = eI(5423),
      mI = eI(4812),
      UI = eI(1367),
      sI = eI(2120),
      WI = eI(44471),
      FI = eI(1336);

    function lI(II) {
      let {
        friends: LI,
        achievementKey: eI,
        companion: XI
      } = II;
      const {
        t: aI,
        selectedLanguage: SI
      } = (0, GI.C)(), {
        userContext: fI
      } = (0, UI.d)(), [uI, yI] = (0, AI.useState)(null), [TI, HI] = (0, AI.useState)(null), vI = (0, AI.useRef)(!0);
      (0, AI.useEffect)((() => (vI.current = !0, () => {
        vI.current = !1
      })), []);
      const cI = function(II, LI, eI) {
        const AI = (0, zI.b)(II.achHeld, LI);
        if (!AI) return null;
        const XI = AI.achNamed.map((LI => II.achFriends[LI]));
        null !== AI.achWith && (XI.push(II.achFriends[AI.achWith]), XI.sort(((II, LI) => II.achName.localeCompare(LI.achName))));
        const aI = II => CI(II, eI),
          KI = XI.some(aI),
          SI = KI ? AI.achCount - 1 : AI.achCount;
        return 0 === SI ? null : {
          count: SI,
          named: XI.filter((II => !aI(II))).slice(0, dI),
          others: KI
        }
      }(LI, eI, XI);
      if (!cI) return null;
      const BI = (null === uI || void 0 === uI ? void 0 : uI.key) === eI ? function(II, LI) {
          return II.filter((II => !CI(II, LI)))
        }(uI.friends, XI) : null,
        hI = BI && BI.length > 0 ? BI : null,
        pI = null !== hI && void 0 !== hI ? hI : cI.named,
        wI = hI ? 0 : cI.count - cI.named.length,
        mI = hI ? hI.length : cI.count;
      return (0, FI.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, FI.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, FI.jsx)(JI.d, {
            name: "user-group"
          }), nI(aI, mI.toLocaleString(SI.code), 1 === mI, cI.others)]
        }), pI.length > 0 && (0, FI.jsxs)("span", {
          className: KI()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== hI
          }),
          children: [pI.map((II => (0, FI.jsx)(DI, {
            friend: II
          }, II.achName))), wI > 0 && (0, FI.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: TI === eI,
            onClick: () => {
              if (TI === eI) return;
              const II = eI;
              HI(II), (0, WI.e)(fI, II).then((LI => {
                vI.current && LI && LI.length > 0 && yI({
                  key: II,
                  friends: LI
                })
              })).catch((II => {
                console.error("Failed to load an achievement's friends", II), vI.current && sI.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                vI.current && HI((LI => LI === II ? null : LI))
              }))
            },
            children: aI("achievements:friendsMore", {
              count: wI.toLocaleString(SI.code)
            })
          })]
        })]
      })
    }

    function nI(II, LI, eI, AI) {
      return AI ? eI ? II("achievements:otherFriendsHaveOne") : II("achievements:otherFriendsHaveMany", {
        count: LI
      }) : eI ? II("achievements:friendsHaveOne") : II("achievements:friendsHaveMany", {
        count: LI
      })
    }

    function DI(II) {
      let {
        friend: LI
      } = II;
      const eI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => () => {
        mI.c.release(eI)
      }), []), (0, FI.jsx)("button", {
        ref: eI,
        type: "button",
        className: "AchievementFriendName",
        [mI.e]: !0,
        onClick: () => {
          const II = (0, wI.e)(LI.achName);
          mI.c.toggle(eI, {
            playerSocialPreview: null !== II && void 0 !== II ? II : OI(LI),
            isFriend: !0,
            showLocation: void 0 !== II,
            anchor: eI.current
          })
        },
        children: LI.achName
      })
    }

    function OI(II) {
      return {
        isError: !1,
        name: II.achName,
        urlId: II.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: pI.c,
        location: {
          status: "offline"
        }
      }
    }
    var MI = eI(41934),
      NI = eI(44410),
      ZI = eI(44453),
      jI = eI(44387),
      QI = eI(44429),
      iI = eI(41964),
      VI = eI(1533);

    function EI(II) {
      let {
        badge: LI,
        snapshot: eI,
        context: XI,
        shownKey: aI,
        onShowTier: SI,
        onClose: fI,
        nowMs: uI
      } = II;
      const {
        t: TI,
        selectedLanguage: cI
      } = (0, GI.C)(), pI = (0, HI.C)(LI, aI), zI = (0, HI.x)(LI, pI), dI = null === pI.unlockedAt, CI = (0, iI.k)(TI, pI), wI = dI ? pI : LI.next, mI = null === wI || null === wI.countsIn || wI.hidden ? null : (0, iI.h)(TI, wI.countsIn, wI.scope, wI.countsInMaxPerMinute), UI = XI.rarities.get(pI.key), sI = dI || pI.toClaim ? (0, iI.N)(TI, cI.code, pI.xp) : null, WI = (0, NI.l)(TI, cI.code, pI, uI), nI = (0, AI.useRef)(null), DI = (0, AI.useRef)(null), {
        after: OI
      } = (0, yI.g)(nI, "y", pI.key), ZI = (0, AI.useRef)(!0);
      return (0, AI.useEffect)((() => {
        var II;
        null === aI || ZI.current || (null === (II = DI.current) || void 0 === II || II.focus());
        ZI.current = !1
      }), [aI]), (0, FI.jsxs)(VI.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: nI,
        className: KI()("AchievementCabinetDetail", (0, hI.e)(pI.difficulty), {
          MoreBelow: OI
        }),
        children: [(0, FI.jsx)(vI.N, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: TI("notifications:close"),
          onClick: fI,
          children: (0, FI.jsx)(JI.d, {
            name: "xmark"
          })
        }), (0, FI.jsxs)("div", {
          ref: DI,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, FI.jsx)(MI.d, {
            className: "AchievementCabinetDetailIcon",
            scope: pI.scope,
            id: pI.id,
            locked: dI,
            hidden: pI.hidden
          }), (0, FI.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, FI.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, iI.C)(TI, pI)
            }), (0, FI.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, FI.jsx)("span", {
                children: (0, iI.x)(TI, pI.scope)
              }), pI.tier && (0, FI.jsx)("span", {
                children: (0, iI.z)(TI, pI.tier)
              }), (0, FI.jsx)(hI.d, {
                difficulty: pI.difficulty
              }), null !== sI && (0, FI.jsx)("span", {
                children: sI
              }), pI.toClaim && (0, FI.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: TI("achievements:toClaimTag")
              }), null !== WI && (0, FI.jsx)("span", {
                children: WI
              })]
            })]
          })]
        }), (CI || null !== mI) && (0, FI.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [CI, null !== mI && (0, FI.jsx)(rI, {
            text: mI
          })]
        }), (0, FI.jsx)(xI, {
          view: pI
        }), UI && (0, FI.jsx)(QI.c, {
          rarity: UI
        }), null !== pI.companion && (0, FI.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, FI.jsx)(JI.d, {
            name: "user-group"
          }), TI("achievements:earnedWith", {
            name: pI.companion
          })]
        }), XI.friends && (0, FI.jsx)(lI, {
          friends: XI.friends,
          achievementKey: pI.key,
          companion: pI.companion
        }), (XI.claims || XI.saveShowcase) && (0, FI.jsxs)("div", {
          className: KI()("AchievementCabinetDetailActions", {
            Hidden: dI
          }),
          children: [XI.claims && (0, FI.jsx)(BI.e, {
            badge: LI,
            claims: XI.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== LI.face.unlockedAt && XI.saveShowcase && (0, FI.jsx)(RI, {
            badge: LI,
            snapshot: eI,
            save: XI.saveShowcase
          })]
        }), zI.length > 0 && (0, FI.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: zI.map((II => (0, FI.jsx)("li", {
            children: (0, FI.jsx)(YI, {
              view: II,
              next: II === LI.next,
              onPick: () => {
                SI(II.key)
              }
            })
          }, II.key)))
        })]
      })
    }

    function xI(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, GI.C)();
      return null !== LI.unlockedAt ? (0, FI.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: LI.undated ? eI("achievements:earned") : eI("achievements:unlockedOn", {
          date: (0, iI.c)(AI.code, LI.unlockedAt)
        })
      }) : LI.hidden ? (0, FI.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: eI("achievements:secretProgress")
      }) : LI.progress && (0, FI.jsx)(jI.b, {
        value: LI.progress.value,
        target: LI.progress.target
      })
    }

    function YI(II) {
      let {
        view: LI,
        next: eI,
        onPick: AI
      } = II;
      const {
        t: XI,
        selectedLanguage: aI
      } = (0, GI.C)(), SI = null === LI.unlockedAt, fI = SI ? (0, iI.N)(XI, aI.code, LI.xp) : LI.undated ? XI("achievements:earned") : (0, iI.c)(aI.code, LI.unlockedAt);
      return (0, FI.jsxs)("button", {
        type: "button",
        className: KI()("AchievementCabinetTier", (0, hI.e)(LI.difficulty), {
          Locked: SI,
          Next: eI
        }),
        onClick: AI,
        children: [(0, FI.jsx)(MI.d, {
          scope: LI.scope,
          id: LI.id,
          locked: SI,
          hidden: LI.hidden,
          lockBadge: !1
        }), (0, FI.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, FI.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, FI.jsx)("span", {
              children: (0, iI.C)(XI, LI)
            }), (0, FI.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, FI.jsx)(hI.d, {
                difficulty: LI.difficulty
              }), null !== fI && (0, FI.jsxs)("span", {
                children: [fI, LI.toClaim && (0, FI.jsxs)(FI.Fragment, {
                  children: [" \xb7 ", (0, FI.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: XI("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, FI.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, iI.k)(XI, LI)
          }), eI && (0, FI.jsx)(xI, {
            view: LI
          })]
        })]
      })
    }

    function rI(II) {
      let {
        text: LI
      } = II;
      return (0, FI.jsx)(cI.c, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, FI.jsx)("div", {
          className: "CircleInfoTooltip",
          children: LI
        }),
        children: (0, FI.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": LI,
          children: (0, FI.jsx)(JI.d, {
            name: "circle-question"
          })
        })
      })
    }

    function RI(II) {
      let {
        badge: LI,
        snapshot: eI,
        save: XI
      } = II;
      const {
        t: aI
      } = (0, GI.C)(), [KI, SI] = (0, AI.useState)(!1), uI = (0, ZI.e)(), [yI, TI] = (0, AI.useState)(null), BI = II => (0, HI.c)(LI, II), hI = eI.showcase.some(BI), pI = !hI && eI.showcase.length >= fI.i;
      return (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsx)(cI.c, {
          tooltipInner: aI("achievements:showcaseFull"),
          hideTooltip: !pI,
          children: (0, FI.jsxs)(vI.W, {
            className: "AchievementCabinetDetailAction",
            active: hI,
            disabled: pI || KI || uI,
            onClick: () => {
              const II = LI.face.key;
              SI(!0), TI(null), XI(hI ? eI.showcase.filter((II => !BI(II))) : [...eI.showcase, II]).catch((LI => {
                console.warn("Couldn't save the achievement showcase", LI), TI(II)
              })).finally((() => {
                SI(!1)
              }))
            },
            children: [(0, FI.jsx)(JI.d, {
              name: "star"
            }), aI(hI ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), yI === LI.face.key && (0, FI.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: aI("achievements:showcaseFailed")
        })]
      })
    }
    var qI = eI(441);
    const tI = (0, AI.memo)((function(II) {
      let {
        badge: LI,
        rarities: eI,
        picked: AI,
        onPick: XI,
        dragProps: aI,
        endsIn: SI = null,
        caption: fI = null
      } = II;
      const {
        t: uI,
        selectedLanguage: yI
      } = (0, GI.C)(), {
        face: TI
      } = LI, vI = LI.tiers.length > 1, cI = eI.get(TI.key), JI = (0, HI.j)(LI), BI = null !== JI, hI = [(0, iI.C)(uI, TI), ...cI ? [(0, iI.t)(uI, yI.code, cI)] : [], ...BI ? [uI("achievements:toClaimTag")] : [], ...SI ? [(0, iI.o)(uI, yI.code, SI)] : [], ...null !== fI ? [fI] : []].join(" \xb7 ");
      return (0, FI.jsxs)("button", {
        ...aI,
        type: "button",
        className: KI()("AchievementCabinetBadge", {
          Picked: AI,
          ToClaim: BI
        }),
        "aria-pressed": AI,
        title: hI,
        onClick: II => {
          XI(LI.key, II.currentTarget)
        },
        children: [(0, FI.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, FI.jsx)(MI.d, {
            scope: TI.scope,
            id: TI.id,
            locked: null === TI.unlockedAt,
            hidden: TI.hidden,
            lockBadge: !1
          }), JI && (0, FI.jsx)("span", {
            className: KI()("AchievementCabinetBadgeClaim", {
              Here: JI.here
            })
          }), SI && (0, FI.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, iI.A)(uI, yI.code, SI)
          }), vI && (0, FI.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: LI.tiers.map((II => (0, FI.jsx)("span", {
              className: KI()("AchievementCabinetBadgeTier", {
                Earned: null !== II.unlockedAt,
                ToClaim: II.toClaim
              })
            }, II.key)))
          })]
        }), null !== fI && (0, FI.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: fI
        })]
      })
    }), gI);

    function gI(II, LI) {
      let {
        endsIn: eI = null,
        ...AI
      } = II, {
        endsIn: XI = null,
        ...aI
      } = LI;
      return (0, qI.id)(AI, aI) && (0, qI.id)(eI, XI)
    }
    var PI = eI(44423);

    function bI(II) {
      let {
        snapshot: LI,
        set: eI,
        badges: AI,
        summary: XI,
        retiresAtMs: aI,
        nowMs: SI,
        rarities: fI,
        picked: uI,
        onPick: yI,
        dragProps: TI,
        sectionRef: HI
      } = II;
      const {
        t: vI,
        selectedLanguage: cI
      } = (0, GI.C)(), BI = cI.code, hI = (0, PI.n)(LI, eI.scope), pI = null === aI || XI.mastered ? null : (0, NI.b)(aI, SI), zI = vI("achievements:toClaim", {
        count: XI.toClaim.toLocaleString(BI)
      });
      return (0, FI.jsxs)("section", {
        ref: HI,
        className: "AchievementCabinetShelf",
        children: [(0, FI.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [XI.mastered && (0, FI.jsx)(JI.d, {
            name: "crown"
          }), (0, FI.jsx)("span", {
            children: (0, iI.x)(vI, eI.scope)
          }), hI > 0 && (0, FI.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === hI ? vI("achievements:secretsEarnedOne") : vI("achievements:secretsEarnedMany", {
              count: hI.toLocaleString(BI)
            })
          }), pI && (0, FI.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, iI.o)(vI, BI, pI)
          }), (0, FI.jsx)("span", {
            className: KI()("AchievementCabinetShelfCount", {
              Mastered: XI.mastered
            }),
            children: vI("achievements:unlockedCount", {
              unlocked: XI.unlocked,
              total: XI.total
            })
          }), XI.toClaim > 0 && (0, FI.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: zI,
            "aria-label": zI,
            children: XI.toClaim.toLocaleString(BI)
          })]
        }), (0, FI.jsx)(VI.b, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: AI.map((II => {
            const LI = (0, NI.e)(II, SI);
            return (0, FI.jsx)(tI, {
              badge: II,
              rarities: fI,
              picked: II === uI,
              onPick: yI,
              dragProps: TI(II),
              endsIn: null === LI || LI === aI ? null : (0, NI.b)(LI, SI)
            }, II.key)
          }))
        })]
      })
    }

    function kI(II) {
      let {
        groups: LI,
        rarities: eI,
        picked: AI,
        onPick: XI,
        dragProps: aI
      } = II;
      const {
        t: KI,
        selectedLanguage: SI
      } = (0, GI.C)();
      return (0, FI.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, FI.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, FI.jsx)("span", {
            children: KI("achievements:limitedTime")
          })
        }), LI.map((II => {
          var LI;
          let {
            set: fI,
            badges: GI
          } = II;
          return (0, FI.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [fI && (0, FI.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, iI.x)(KI, fI.scope)
            }), (0, FI.jsx)(VI.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: GI.map((II => {
                const LI = (0, NI.m)(II.face.definition);
                return (0, FI.jsx)(tI, {
                  badge: II,
                  rarities: eI,
                  picked: II === AI,
                  onPick: XI,
                  dragProps: aI(II),
                  caption: null === LI ? null : (0, iI.e)(SI.code, LI)
                }, II.key)
              }))
            })]
          }, null !== (LI = null === fI || void 0 === fI ? void 0 : fI.scope) && void 0 !== LI ? LI : "")
        }))]
      })
    }
    var oI = eI(44475),
      IL = eI(39010);

    function LL(II) {
      let {
        tabs: LI,
        onPick: eI
      } = II;
      const XI = (0, AI.useRef)(null),
        aI = LI.map((II => II.value)).join(),
        {
          before: SI,
          after: fI
        } = (0, yI.g)(XI, "x", aI),
        GI = (II, LI) => {
          const eI = XI.current,
            AI = II * eI.clientWidth * .75,
            aI = (0, yI.e)(eI, "x", eI.scrollLeft + AI),
            KI = II < 0 ? eI.firstElementChild : eI.lastElementChild;
          (II < 0 ? !aI.before : !aI.after) && KI instanceof HTMLElement && document.activeElement === LI && LI.matches(":focus-visible") && KI.focus({
            preventScroll: !0
          }), eI.scrollBy({
            left: AI,
            behavior: "smooth"
          })
        };
      return (0, FI.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [SI && (0, FI.jsx)(eL, {
          direction: -1,
          onClick: GI
        }), (0, FI.jsx)("div", {
          ref: XI,
          className: KI()("AchievementSetPicker", {
            FadeBefore: SI,
            FadeAfter: fI
          }),
          children: LI.map((II => (0, FI.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: vI.bb,
            onClick: () => {
              eI(II.value)
            },
            children: [(0, FI.jsx)(IL.e, {
              icon: II.icon
            }), II.label]
          }, II.value)))
        }), fI && (0, FI.jsx)(eL, {
          direction: 1,
          onClick: GI
        })]
      })
    }

    function eL(II) {
      let {
        direction: LI,
        onClick: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, FI.jsx)("button", {
        type: "button",
        className: KI()("AchievementSetPickerArrow", LI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": AI(LI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: II => {
          eI(LI, II.currentTarget)
        },
        children: (0, FI.jsx)(JI.d, {
          name: LI < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var AL = eI(44477);
    const XL = "Held";

    function aL(II) {
      return II.classList.contains(XL)
    }

    function KL(II) {
      II.classList.remove(XL), II.style.flexBasis = ""
    }

    function SL(II, LI, eI) {
      const AI = function(II, LI, eI) {
        const AI = II.scrollHeight - LI.offsetHeight - eI;
        return II.scrollTop + II.clientHeight - AI
      }(II, LI, eI);
      return AI <= 0 ? null : Math.max(0, Math.ceil(AI - eI))
    }

    function fL(II, LI) {
      null !== LI ? (II.classList.add(XL), II.style.flexBasis = `${LI}px`) : KL(II)
    }

    function GL(II, LI, eI) {
      if (!aL(LI)) return;
      const AI = SL(II, LI, eI);
      (null === AI || AI < LI.offsetHeight) && fL(LI, AI)
    }

    function uL(II, LI, eI) {
      const XI = (0, AI.useRef)(null),
        aI = (0, AI.useCallback)((() => parseFloat(getComputedStyle(LI.current).rowGap) || 0), [LI]),
        KI = (0, AI.useCallback)((() => {
          var LI, eI, AI;
          LI = II.current, eI = XI.current, AI = aI(), eI.offsetHeight > 0 && fL(eI, SL(LI, eI, AI))
        }), [II, aI]),
        SI = (0, AI.useCallback)((() => {
          KL(XI.current)
        }), []),
        fI = (0, AI.useCallback)((() => {
          aL(XI.current) && GL(II.current, XI.current, aI())
        }), [II, aI]);
      return (0, AI.useEffect)((() => {
        const AI = II.current,
          KI = LI.current;
        if (null === AI || null === KI) return;
        let SI = 0;
        const fI = new ResizeObserver((() => {
          cancelAnimationFrame(SI), SI = requestAnimationFrame((() => {
            const II = XI.current;
            null !== II && aL(II) && (window.matchMedia(eI).matches ? GL(AI, II, aI()) : KL(II))
          }))
        }));
        return fI.observe(AI), fI.observe(KI), () => {
          fI.disconnect(), cancelAnimationFrame(SI)
        }
      }), [II, LI, eI, aI]), {
        spaceRef: XI,
        closing: KI,
        release: SI,
        onShelvesScroll: fI
      }
    }

    function yL(II, LI, eI) {
      const AI = [...II];
      return eI < AI.length ? [AI[LI], AI[eI]] = [AI[eI], AI[LI]] : AI.push(...AI.splice(LI, 1)), AI
    }

    function TL(II, LI, eI) {
      let AI;
      if ("shelf" === LI.from) {
        if (null === LI.badge.face.unlockedAt || "off" === eI) return null;
        AI = function(II, LI, eI) {
          const AI = II.findIndex((II => (0, HI.c)(LI, II))),
            XI = [...II];
          return -1 !== AI ? (XI[AI] = LI.face.key, yL(XI, AI, eI)) : (eI < XI.length ? XI[eI] = LI.face.key : XI.push(LI.face.key), XI)
        }(II, LI.badge, eI)
      } else {
        if (LI.index < 0 || LI.index >= II.length) return null;
        const {
          index: XI
        } = LI;
        AI = "off" === eI ? II.filter(((II, LI) => LI !== XI)) : yL(II, XI, eI)
      }
      return AI.length === II.length && AI.every(((LI, eI) => LI === II[eI])) || AI.length > fI.i ? null : AI
    }
    const HL = 400,
      vL = 8,
      cL = 24,
      JL = 48,
      BL = .84,
      hL = 50,
      pL = "data-achievement-drop",
      zL = {
        phase: "idle"
      },
      dL = {
        type: "none"
      };

    function CL(II, LI) {
      return {
        state: II,
        effect: LI
      }
    }

    function wL(II) {
      return CL(zL, "dragging" === II.phase ? {
        type: "cancel"
      } : "pending" === II.phase ? {
        type: "release"
      } : dL)
    }

    function mL(II, LI, eI) {
      return Math.hypot(LI - II.startX, eI - II.startY) > vL
    }

    function UL(II) {
      return String(II)
    }
    var sL = eI(12827);
    const WL = 600,
      FL = 150;

    function lL(II, LI) {
      var eI, AI, XI;
      return "off" === (XI = null === (eI = document.elementFromPoint(II, LI)) || void 0 === eI || null === (AI = eI.closest(`[${pL}]`)) || void 0 === AI ? void 0 : AI.getAttribute(pL)) || "row" === XI ? XI : null !== XI && void 0 !== XI && /^\d+$/.test(XI) ? Number(XI) : null
    }

    function nL(II) {
      const LI = new AbortController;
      window.addEventListener("click", (eI => {
        eI.target instanceof Node && II.contains(eI.target) && (eI.preventDefault(), eI.stopPropagation()), LI.abort()
      }), {
        capture: !0,
        signal: LI.signal
      }), setTimeout((() => {
        LI.abort()
      }), WL)
    }

    function DL(II, LI, eI, AI, XI, aI, KI) {
      let SI, fI = zL,
        GI = 0,
        uI = 0,
        yI = null,
        TI = {
          x: II.clientX,
          y: II.clientY
        },
        HI = !1,
        vI = !1;
      const cI = new AbortController,
        JI = II.target instanceof Node && II.target !== LI ? II.target : null;
      null === JI || void 0 === JI || JI.addEventListener("touchmove", XI, {
        passive: !1,
        signal: cI.signal
      });
      const BI = () => {
          if (null === yI) return null;
          const II = (LI = TI.x, eI = TI.y, AI = yI.height, {
            x: LI,
            y: eI - cL - AI / 2
          });
          var LI, eI, AI;
          yI.moveTo(II.x, II.y);
          const XI = lL(II.x, II.y);
          return vI = "number" === typeof XI || "row" === XI, "row" === XI ? null : XI
        },
        hI = (II, LI) => {
          TI = {
            x: II,
            y: LI
          }, aI().over(eI, BI())
        },
        pI = II => {
          const LI = II - uI;
          if (uI = II, GI = requestAnimationFrame(pI), null === AI || !HI || vI) return;
          const eI = AI.getBoundingClientRect(),
            XI = AI.scrollTop;
          AI.scrollTop += function(II, LI, eI, AI) {
            const XI = Math.min(JL, (eI - LI) / 3);
            if (XI <= 0) return 0;
            const aI = II < LI + XI ? -(LI + XI - II) : II > eI - XI ? II - (eI - XI) : 0;
            if (0 === aI) return 0;
            const KI = Math.ceil(BL * Math.min(AI, hL) * Math.min(1, Math.abs(aI) / XI));
            return Math.sign(aI) * KI
          }(TI.y, eI.top, eI.bottom, LI), AI.scrollTop !== XI && hI(TI.x, TI.y)
        },
        zI = II => {
          var eI;
          clearTimeout(SI), cancelAnimationFrame(GI), cI.abort(), null === (eI = yI) || void 0 === eI || eI.remove(), yI = null, II && nL(LI), KI()
        },
        dI = II => {
          switch (II.type) {
            case "none":
              return;
            case "wait":
              return void(SI = setTimeout((() => {
                CI({
                  type: "hold"
                })
              }), HL));
            case "release":
              return void zI(!1);
            case "pickUp":
              return sL.h.play("badgePickedUp"), yI = function(II) {
                var LI, eI;
                const AI = null !== (LI = II.querySelector(".AchievementIcon")) && void 0 !== LI ? LI : II,
                  XI = document.createElement("div");
                XI.className = "AchievementShowcaseTouchDragBadge", XI.style.fontSize = getComputedStyle(II).fontSize, XI.append(AI.cloneNode(!0)), (null !== (eI = II.closest(".AchievementCabinetView")) && void 0 !== eI ? eI : document.body).append(XI);
                const aI = XI.getBoundingClientRect();
                return {
                  height: aI.height,
                  moveTo: (II, LI) => {
                    XI.style.transform = `translate(${II-aI.left-aI.width/2}px, ${LI-aI.top-aI.height/2}px)`
                  },
                  remove: () => {
                    XI.remove()
                  }
                }
              }(LI), aI().pickUp(eI), hI(II.x, II.y), void(GI = requestAnimationFrame((II => {
                uI = II, pI(II)
              })));
            case "drag":
              return HI = II.moved, void hI(II.x, II.y);
            case "drop": {
              TI = {
                x: II.x,
                y: II.y
              };
              const LI = BI();
              return zI(!0), void aI().drop(eI, LI)
            }
            case "cancel":
              return zI(!0), void aI().cancel();
            case "tap":
              return zI(!1), aI().cancel(), LI.click(), void nL(LI)
          }
        },
        CI = II => {
          const LI = function(II, LI) {
            switch (LI.type) {
              case "press": {
                if ("idle" !== II.phase) return CL(II, dL);
                const {
                  pointerId: eI,
                  x: AI,
                  y: XI
                } = LI;
                return CL({
                  phase: "pending",
                  pointerId: eI,
                  startX: AI,
                  startY: XI,
                  x: AI,
                  y: XI
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === II.phase || LI.pointerId === II.pointerId ? CL(II, dL) : wL(II);
              case "move": {
                if ("idle" === II.phase || LI.pointerId !== II.pointerId) return CL(II, dL);
                const {
                  x: eI,
                  y: AI
                } = LI;
                if ("pending" === II.phase) return mL(II, eI, AI) ? wL(II) : CL({
                  ...II,
                  x: eI,
                  y: AI
                }, dL);
                const XI = II.moved || mL(II, eI, AI);
                return CL({
                  ...II,
                  moved: XI
                }, {
                  type: "drag",
                  x: eI,
                  y: AI,
                  moved: XI
                })
              }
              case "hold":
                return "pending" !== II.phase ? CL(II, dL) : CL({
                  phase: "dragging",
                  pointerId: II.pointerId,
                  startX: II.startX,
                  startY: II.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: II.x,
                  y: II.y
                });
              case "up":
                return "idle" === II.phase || LI.pointerId !== II.pointerId ? CL(II, dL) : "pending" === II.phase ? CL(zL, {
                  type: "release"
                }) : CL(zL, II.moved || mL(II, LI.x, LI.y) ? {
                  type: "drop",
                  x: LI.x,
                  y: LI.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === II.phase || void 0 !== LI.pointerId && LI.pointerId !== II.pointerId ? CL(II, dL) : wL(II)
            }
          }(fI, II);
          fI = LI.state, dI(LI.effect)
        },
        {
          signal: wI
        } = cI;
      return window.addEventListener("pointerdown", (II => {
        CI({
          type: "pointerDown",
          pointerId: II.pointerId
        })
      }), {
        capture: !0,
        signal: wI
      }), window.addEventListener("pointermove", (II => {
        CI({
          type: "move",
          pointerId: II.pointerId,
          x: II.clientX,
          y: II.clientY
        })
      }), {
        signal: wI
      }), window.addEventListener("pointerup", (II => {
        CI({
          type: "up",
          pointerId: II.pointerId,
          x: II.clientX,
          y: II.clientY
        })
      }), {
        signal: wI
      }), window.addEventListener("pointercancel", (II => {
        CI({
          type: "cancel",
          pointerId: II.pointerId
        })
      }), {
        signal: wI
      }), window.addEventListener("contextmenu", (II => {
        II.preventDefault()
      }), {
        capture: !0,
        signal: wI
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && CI({
          type: "cancel"
        })
      }), {
        signal: wI
      }), window.addEventListener("blur", (() => {
        CI({
          type: "cancel"
        })
      }), {
        signal: wI
      }), CI({
        type: "press",
        pointerId: II.pointerId,
        x: II.clientX,
        y: II.clientY
      }), {
        dispatch: CI,
        dragging: () => "dragging" === fI.phase
      }
    }

    function OL(II, LI, eI) {
      const [XI, aI] = (0, AI.useState)(null), [KI, SI] = (0, AI.useState)(null), [fI, GI] = (0, AI.useState)((() => window.matchMedia("(pointer: fine)").matches)), uI = (0, AI.useRef)(void 0), yI = (0, AI.useCallback)((() => {
        clearTimeout(uI.current), aI(null), SI(null)
      }), []), TI = function(II, LI) {
        const eI = (0, AI.useRef)(LI);
        eI.current = LI;
        const XI = (0, AI.useRef)(null),
          aI = (0, AI.useCallback)((() => {
            var II;
            null === (II = XI.current) || void 0 === II || II.dispatch({
              type: "cancel"
            })
          }), []);
        (0, AI.useEffect)((() => aI), [aI]);
        const KI = (0, AI.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, AI.useEffect)((() => {
          const LI = II.current;
          if (null === LI) return;
          const eI = new AbortController,
            {
              signal: AI
            } = eI;
          return LI.addEventListener("scroll", (() => {
            KI.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: AI
          }), LI.addEventListener("pointercancel", (() => {
            KI.current.swiped = !0
          }), {
            signal: AI
          }), window.addEventListener("pointerup", (() => {
            KI.current.swiped = !1
          }), {
            signal: AI
          }), () => {
            eI.abort()
          }
        }), [II]);
        const SI = (0, AI.useCallback)((II => {
            var LI;
            null !== (LI = XI.current) && void 0 !== LI && LI.dragging() && II.cancelable && II.preventDefault()
          }), []),
          fI = (0, AI.useCallback)((II => {
            null === II || void 0 === II || II.addEventListener("touchmove", SI, {
              passive: !1
            })
          }), [SI]);
        return {
          press: (0, AI.useCallback)(((LI, AI, aI) => {
            if (!LI.isPrimary || null !== XI.current) return;
            if (KI.current.swiped && performance.now() - KI.current.lastScrollAt < FL) return;
            const fI = DL(LI, AI, aI, II.current, SI, (() => eI.current), (() => {
              XI.current === fI && (XI.current = null)
            }));
            XI.current = fI
          }), [II, SI]),
          cancel: aI,
          scrollBlocker: fI
        }
      }(eI, {
        pickUp: aI,
        over: (LI, eI) => {
          SI(null !== eI && null !== TL(II, LI, eI) ? eI : null)
        },
        drop: (eI, AI) => {
          const XI = null === AI ? null : TL(II, eI, AI);
          yI(), null !== XI && (null === LI || void 0 === LI || LI(XI))
        },
        cancel: yI
      }), HI = II.join("\n"), {
        cancel: vI
      } = TI;
      (0, AI.useEffect)((() => {
        vI(), clearTimeout(uI.current), aI(null), SI(null)
      }), [HI, vI]);
      const cI = LI => null === XI ? null : TL(II, XI, LI),
        JI = II => ({
          [pL]: UL(II),
          onDragOver: LI => {
            LI.currentTarget.contains(LI.target) && (LI.stopPropagation(), null !== cI(II) ? (LI.preventDefault(), LI.dataTransfer.dropEffect = "move", SI(II)) : SI(null))
          },
          onDragLeave: LI => {
            (function(II) {
              const {
                relatedTarget: LI,
                currentTarget: eI,
                clientX: AI,
                clientY: XI
              } = II;
              if (LI instanceof Node) return !eI.contains(LI);
              const aI = eI.getBoundingClientRect();
              return AI < aI.left || AI >= aI.right || XI < aI.top || XI >= aI.bottom
            })(LI) && SI((LI => LI === II ? null : LI))
          },
          onDrop: eI => {
            eI.preventDefault(), eI.stopPropagation();
            const AI = cI(II);
            yI(), null !== AI && (null === LI || void 0 === LI || LI(AI))
          }
        }),
        {
          press: BI,
          scrollBlocker: hI
        } = TI,
        pI = (0, AI.useCallback)((II => ({
          ref: hI,
          draggable: fI,
          onPointerDown: LI => {
            GI("mouse" === LI.pointerType), "mouse" !== LI.pointerType && BI(LI.nativeEvent, LI.currentTarget, II)
          },
          onDragStart: LI => {
            ! function(II) {
              II.dataTransfer.effectAllowed = "move", II.dataTransfer.setData("text/plain", "")
            }(LI), clearTimeout(uI.current), uI.current = setTimeout((() => {
              aI(II)
            }))
          },
          onDragEnd: yI
        })), [hI, fI, BI, yI]),
        zI = (0, AI.useMemo)((() => {
          const II = new WeakMap;
          return LI => {
            let eI = II.get(LI);
            return void 0 === eI && (eI = pI({
              from: "shelf",
              badge: LI
            }), II.set(LI, eI)), eI
          }
        }), [pI]);
      return {
        shelfBadge: II => null !== LI && null !== II.face.unlockedAt ? zI(II) : void 0,
        slot: (II, eI) => ({
          props: null === LI ? {} : {
            ...eI ? pI({
              from: "showcase",
              index: II
            }) : {},
            ...JI(II)
          },
          dragged: "showcase" === (null === XI || void 0 === XI ? void 0 : XI.from) && XI.index === II,
          target: null !== cI(II),
          over: KI === II
        }),
        row: () => null === LI ? {} : {
          [pL]: UL("row"),
          onDragOver: II => {
            II.stopPropagation(), SI(null)
          },
          onDrop: II => {
            II.stopPropagation()
          }
        },
        off: () => null === LI ? {} : JI("off")
      }
    }
    const ML = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      NL = .6,
      ZL = 120,
      jL = "creatorGames";

    function QL(II, LI) {
      return LI.offsetHeight + (parseFloat(getComputedStyle(II).rowGap) || 0)
    }

    function iL(II) {
      let {
        snapshot: LI,
        context: eI,
        openOnKey: aI = null,
        tabsInMenuBar: vI
      } = II;
      const {
        t: cI
      } = (0, GI.C)(), [JI, BI] = (0, AI.useState)(null), hI = (0, AI.useRef)(null), pI = (0, AI.useRef)(null), zI = (0, AI.useRef)(null), dI = (0, AI.useRef)(null), CI = (0, AI.useRef)(null), wI = (0, AI.useRef)(null), mI = (0, NI.r)(LI.shown.sets), UI = (0, AI.useMemo)((() => (0, HI.n)(LI, mI)), [LI, mI]), sI = UI.map((II => II.scope)).join(), WI = void 0 === LI.otherPlayer || null !== eI.saveShowcase, lI = function(II, LI) {
        const [eI, XI] = (0, AI.useState)(null), aI = LI && !1 !== eI, {
          cabinet: KI,
          column: SI,
          showcase: fI,
          shelves: GI
        } = II;
        (0, AI.useLayoutEffect)((() => {
          const II = KI.current,
            LI = SI.current,
            eI = fI.current;
          if (null === II || null === LI || null === eI) return;
          const AI = () => {
            const AI = window.matchMedia(ML).matches ? II.clientHeight * NL : 0;
            XI(LI.clientHeight - AI - QL(LI, eI) >= ZL)
          };
          AI();
          const aI = new ResizeObserver(AI);
          return aI.observe(LI), aI.observe(eI), () => {
            aI.disconnect()
          }
        }), [KI, SI, fI, aI]);
        const uI = (0, AI.useRef)(null);
        return (0, AI.useLayoutEffect)((() => {
          if (null === eI) return;
          const II = uI.current;
          if (uI.current = aI, !1 !== II || !aI) return;
          const LI = SI.current,
            AI = fI.current,
            XI = GI.current,
            KI = null === XI || void 0 === XI ? void 0 : XI.querySelector(".AchievementCabinetBadge.Picked");
          if (LI && AI && XI && KI) {
            const II = KI.getBoundingClientRect(),
              eI = XI.getBoundingClientRect().top - II.top;
            eI > 0 && eI < QL(LI, AI) + II.height && (XI.scrollTop -= eI)
          }
        }), [SI, fI, GI, aI, eI]), aI
      }({
        cabinet: CI,
        column: zI,
        showcase: dI,
        shelves: hI
      }, WI && LI.showcase.length > 0), nI = (0, AI.useMemo)((() => (0, NI.h)(LI, mI)), [LI, mI]), {
        after: DI
      } = (0, yI.g)(hI, "y", `${sI}|${lI}|${nI.length>0}`), {
        saveShowcase: OI
      } = eI, jI = (0, ZI.e)(), QI = OL(LI.showcase, OI && !jI ? II => {
        OI(II).catch((II => {
          console.warn("Couldn't save the achievement showcase", II)
        }))
      } : null, hI), VI = (0, AI.useMemo)((() => UI.map((II => ({
        set: II,
        badges: (0, HI.y)(LI, II, mI),
        summary: (0, PI.r)(LI, II, mI),
        retiresAtMs: (0, NI.n)(II)
      })))), [LI, UI, mI]), xI = (0, AI.useMemo)((() => [...VI, ...nI].flatMap((II => II.badges))), [VI, nI]), [YI] = (0, AI.useState)((() => null !== aI && (0, HI.f)(xI, aI) ? aI : null)), [rI, RI] = (0, AI.useState)((() => {
        const II = null === YI ? null : (0, HI.f)(xI, YI);
        return null === YI || null === II || II.face.key === YI ? null : {
          badgeKey: II.key,
          tierKey: YI
        }
      })), [qI, tI] = (0, AI.useState)(null !== YI), [gI, IL] = (0, AI.useState)((() => ({
        withRecord: LI.hasRecord,
        key: null !== YI && void 0 !== YI ? YI : (0, HI.u)(LI, VI[0].badges)
      })));
      !gI.withRecord && LI.hasRecord && IL({
        withRecord: !0,
        key: null !== YI && void 0 !== YI ? YI : (0, HI.u)(LI, VI[0].badges)
      }), (0, AI.useEffect)((() => {
        if (null === YI) return;
        const II = requestAnimationFrame((() => {
          var II;
          const LI = null === (II = hI.current) || void 0 === II ? void 0 : II.querySelector(".AchievementCabinetBadge.Picked");
          null === LI || void 0 === LI || LI.scrollIntoView({
            block: window.matchMedia(ML).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(II)
        }
      }), []);
      const eL = uL(hI, pI, ML),
        XL = eL.release,
        aL = null !== JI && void 0 !== JI ? JI : gI.key,
        KL = null === aL ? null : (0, HI.f)(xI, aL),
        SL = (0, AI.useCallback)(((II, LI) => {
          XL(), BI(II), RI(null), tI(!0), null !== LI && window.matchMedia(ML).matches && requestAnimationFrame((() => {
            LI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [XL]),
        fL = VI.map((II => {
          let {
            set: LI,
            summary: eI
          } = II;
          return {
            value: LI.scope,
            icon: eI.mastered ? "crown" : LI.scope === SI.eb ? "user" : "gamepad",
            label: (0, iI.x)(cI, LI.scope)
          }
        }));
      (0, AL.g)(LI).length > 0 && fL.push({
        value: jL,
        icon: "hammer",
        label: cI("achievements:creatorGames")
      });
      const GL = (0, TI.e)({
          pages: fL.map((II => II.value)),
          bodyRef: hI,
          innerRef: pI,
          tabsRef: wI,
          mountedCount: fL.length,
          lastMounted: null
        }),
        yL = II => {
          if (II !== jL) {
            var LI, eI;
            const AI = VI.find((LI => LI.set.scope === II)).badges,
              XI = null !== (LI = (0, HI.r)(AI)) && void 0 !== LI ? LI : null === (eI = AI[0]) || void 0 === eI ? void 0 : eI.key;
            XI && (BI(XI), RI(null))
          }
          XL(), (0, XI.flushSync)((() => {
            tI(!1)
          })), GL.jumpTo(II)
        },
        TL = WI && (0, FI.jsxs)("div", {
          ...QI.row(),
          ref: dI,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: fI.i
          }, ((II, eI) => {
            const AI = eI < LI.showcase.length ? (0, PI.i)(LI, LI.showcase[eI]) : null,
              XI = QI.slot(eI, null !== AI),
              aI = {
                ...XI.props,
                className: KI()("AchievementCabinetShowcaseSlot", {
                  Dragged: XI.dragged,
                  DropTarget: XI.target,
                  DropOver: XI.over
                })
              };
            return AI ? (0, FI.jsx)("button", {
              ...aI,
              type: "button",
              onClick: II => {
                SL(AI.key, lI ? null : II.currentTarget)
              },
              children: (0, FI.jsx)(MI.d, {
                scope: AI.scope,
                id: AI.id,
                locked: !1
              })
            }, eI) : (0, FI.jsx)("span", {
              ...aI
            }, eI)
          })), (0, FI.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: cI("achievements:showcaseLabel")
          })]
        });
      return (0, FI.jsxs)("div", {
        ref: CI,
        className: KI()("AchievementCabinetView", {
          SheetOpen: qI && null !== KL
        }),
        children: [!vI && (0, FI.jsx)(LL, {
          tabs: fL,
          onPick: yL
        }), (0, FI.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, FI.jsxs)("div", {
            ...QI.off(),
            ref: zI,
            className: "AchievementCabinetShelvesColumn",
            children: [lI && TL, (0, FI.jsx)("div", {
              ...GL.scrollerProps,
              onScroll: () => {
                eL.onShelvesScroll(), GL.scrollerProps.onScroll()
              },
              ref: hI,
              className: KI()("AchievementCabinetShelves", {
                MoreBelow: DI
              }),
              children: (0, FI.jsxs)("div", {
                ref: pI,
                className: "AchievementCabinetShelvesInner",
                children: [vI && (0, FI.jsx)(uI.e, {
                  tabs: fL,
                  value: GL.lit,
                  ariaLabel: cI("achievements:tab"),
                  reselectable: !0,
                  onChange: yL,
                  rowRef: wI
                }), !lI && TL, VI.map((II => {
                  let {
                    set: AI,
                    badges: XI,
                    summary: aI,
                    retiresAtMs: KI
                  } = II;
                  return (0, FI.jsx)(bI, {
                    snapshot: LI,
                    set: AI,
                    badges: XI,
                    summary: aI,
                    retiresAtMs: KI,
                    nowMs: mI,
                    rarities: eI.rarities,
                    picked: KL,
                    onPick: SL,
                    dragProps: QI.shelfBadge,
                    sectionRef: GL.sectionRef(AI.scope)
                  }, AI.scope)
                })), nI.length > 0 && (0, FI.jsx)(kI, {
                  groups: nI,
                  rarities: eI.rarities,
                  picked: KL,
                  onPick: SL,
                  dragProps: QI.shelfBadge
                }), (0, FI.jsx)("div", {
                  ref: GL.sectionRef(jL),
                  children: (0, FI.jsx)(oI.c, {
                    snapshot: LI
                  })
                }), (0, FI.jsx)("div", {
                  ref: eL.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), KL && (0, FI.jsx)(EI, {
            badge: KL,
            snapshot: LI,
            context: eI,
            shownKey: (null === rI || void 0 === rI ? void 0 : rI.badgeKey) === KL.key ? rI.tierKey : null,
            onShowTier: II => {
              RI({
                badgeKey: KL.key,
                tierKey: II
              })
            },
            onClose: () => {
              eL.closing(), tI(!1)
            },
            nowMs: mI
          }, KL.key)]
        })]
      })
    }
  },
  44469: (II, LI, eI) => {
    eI.d(LI, {
      d: () => yI,
      e: () => uI,
      h: () => GI
    });
    var AI = eI(73),
      XI = eI(1438),
      aI = eI(1853),
      KI = eI(44418),
      SI = eI(41964),
      fI = eI(1336);

    function GI(II) {
      const [LI, eI] = (0, AI.useState)(null), [XI, aI] = (0, AI.useState)(null);
      return {
        claiming: LI === II,
        failed: XI === II,
        send: LI => {
          eI(II), aI(null), LI().catch((LI => {
            console.warn("Couldn't claim achievements", LI), aI(II)
          })).finally((() => {
            eI((LI => LI === II ? null : LI))
          }))
        }
      }
    }

    function uI(II) {
      let {
        badge: LI,
        claims: eI,
        className: AI,
        failedClassName: uI
      } = II;
      const {
        t: yI,
        selectedLanguage: TI
      } = (0, XI.C)(), HI = GI(LI.key), vI = (0, KI.j)(LI);
      return vI ? vI.here ? (0, fI.jsxs)(fI.Fragment, {
        children: [(0, fI.jsx)(aI.k, {
          className: AI,
          disabled: HI.claiming,
          onClick: () => {
            HI.send((() => eI.claim(vI.keys)))
          },
          children: [yI("achievements:claim"), ...(0, SI.H)(yI, TI.code, vI.xp, vI.rewards)].join(" \xb7 ")
        }), HI.failed && (0, fI.jsx)("span", {
          className: uI,
          children: yI("achievements:claimFailed")
        })]
      }) : (0, fI.jsx)(aI.k, {
        className: AI,
        disabled: !0,
        children: yI("achievements:claimIn", {
          game: (0, SI.x)(yI, LI.face.scope)
        })
      }) : null
    }

    function yI(II) {
      let {
        snapshot: LI,
        claims: eI,
        className: AI,
        failedClassName: KI
      } = II;
      const {
        t: SI,
        selectedLanguage: uI
      } = (0, XI.C)(), yI = GI("all"), TI = LI.claimable.length;
      return 0 === TI ? null : (0, fI.jsxs)(fI.Fragment, {
        children: [(0, fI.jsx)(aI.k, {
          className: AI,
          disabled: yI.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(TI)
          },
          onClick: () => {
            yI.send(eI.claimAll)
          },
          children: SI("achievements:claimAll", {
            count: TI.toLocaleString(uI.code)
          })
        }), yI.failed && (0, fI.jsx)("span", {
          className: KI,
          children: SI("achievements:claimFailed")
        })]
      })
    }
  },
  44475: (II, LI, eI) => {
    eI.d(LI, {
      c: () => cI,
      d: () => HI
    });
    eI(44396);
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1533),
      fI = eI(41934),
      GI = eI(44387),
      uI = eI(41964),
      yI = eI(44477),
      TI = eI(1336);

    function HI() {
      const {
        t: II
      } = (0, KI.C)();
      return (0, TI.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: II("achievements:unverifiedHint"),
        children: II("achievements:unverified")
      })
    }

    function vI(II) {
      let {
        snapshot: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, KI.C)(), XI = AI.code, SI = (0, yI.g)(LI);
      return (0, TI.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, TI.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === SI.length ? eI("achievements:creatorGamesEmpty") : eI((0, uI.W)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), SI.map((II => (0, TI.jsxs)("section", {
          className: aI()("AchievementCreatorGame", {
            Current: II.current
          }),
          children: [(0, TI.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, TI.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: II.name
            }), (0, TI.jsx)(HI, {}), (0, TI.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === II.total ? eI("achievements:creatorUnlockedCount", {
                count: II.unlocked.toLocaleString(XI)
              }) : eI("achievements:unlockedCount", {
                unlocked: II.unlocked.toLocaleString(XI),
                total: II.total.toLocaleString(XI)
              })
            })]
          }), II.achievements.map((II => (0, TI.jsx)(JI, {
            view: II
          }, II.key)))]
        }, II.scope)))]
      })
    }
    const cI = (0, AI.memo)((function(II) {
      let {
        snapshot: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)();
      return 0 === (0, yI.g)(LI).length ? null : (0, TI.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, TI.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: eI("achievements:creatorGames")
        }), (0, TI.jsx)(vI, {
          snapshot: LI
        })]
      })
    }));

    function JI(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, KI.C)(), XI = null === LI.unlockedAt;
      return (0, TI.jsxs)(SI.b, {
        level: 2,
        surface: XI ? "panel" : "card",
        className: aI()("AchievementRow", {
          Locked: XI
        }),
        children: [(0, TI.jsx)(fI.d, {
          className: "AchievementRowIcon",
          scope: LI.scope,
          id: LI.id,
          locked: XI
        }), (0, TI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, TI.jsx)("span", {
            className: "AchievementRowTitle",
            children: LI.title
          }), (0, TI.jsx)("span", {
            className: "AchievementRowDescription",
            children: LI.description
          }), (0, TI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [LI.progress && (0, TI.jsx)(GI.b, {
              value: LI.progress.value,
              target: LI.progress.target
            }), null !== LI.unlockedAt && (0, TI.jsx)("span", {
              children: eI("achievements:unlockedOn", {
                date: (0, uI.c)(AI.code, LI.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44438: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(41534),
      KI = eI(1438),
      SI = eI(1771),
      fI = eI(41964),
      GI = eI(1336);

    function uI(II) {
      let {
        level: LI,
        totalXp: eI,
        wide: AI = !1
      } = II;
      const {
        t: uI,
        selectedLanguage: yI
      } = (0, KI.C)();
      if (!aI.b) return null;
      const TI = yI.code,
        HI = (0, fI.U)(uI, TI, LI);
      let vI;
      return AI ? vI = HI : void 0 !== eI && (vI = uI("achievements:xp", {
        xp: eI.toLocaleString(TI)
      })), (0, GI.jsxs)("div", {
        className: XI()("AchievementLevelChip", {
          Wide: AI
        }),
        title: HI,
        children: [(0, GI.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, aI.d)(LI.level)
          },
          children: [(0, GI.jsx)(SI.d, {
            name: "trophy"
          }), uI("achievements:accountLevel", {
            level: LI.level.toLocaleString(TI)
          })]
        }), (AI || void 0 !== vI) && (0, GI.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [AI && (0, GI.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, GI.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * LI.xpIntoLevel / LI.xpForNextLevel + "%"
              }
            })
          }), void 0 !== vI && (0, GI.jsx)("span", {
            className: "AchievementLevelChipText",
            children: vI
          })]
        })]
      })
    }
  },
  44444: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI
    });
    const AI = 64;
    var XI = eI(1905),
      aI = eI(1374),
      KI = eI(5236),
      SI = eI(41975);
    async function fI(II) {
      const LI = await aI.userContextManager.getCurrentUserContext(),
        eI = [];
      try {
        for (let aI = 0; aI < II.length; aI += AI) {
          const SI = {
              achKeys: II.slice(aI, aI + AI)
            },
            fI = await XI.b.makeSocialApiRequest("/social/claim-achievements", LI, SI, {
              retries: 0
            });
          if (eI.push(...fI.achClaimed), fI.achPass) {
            const {
              achPassSeasonId: II,
              achPassXp: eI,
              achPassGainedXp: AI
            } = fI.achPass;
            KI.c.noteClaimedXp(LI, II, eI, AI)
          }
        }
      } finally {
        (0, SI.invalidatePlayerAchievements)()
      }
      return eI
    }
  },
  44453: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      e: () => uI
    });
    var AI = eI(73),
      XI = eI(1905),
      aI = eI(1374),
      KI = eI(41975);
    let SI = 0;
    const fI = new Set;

    function GI(II) {
      SI = II;
      for (const LI of fI) LI()
    }

    function uI() {
      const [II, LI] = (0, AI.useState)(SI > 0);
      return (0, AI.useEffect)((() => {
        const II = () => {
          LI(SI > 0)
        };
        return II(), fI.add(II), () => {
          fI.delete(II)
        }
      }), []), II
    }
    async function yI(II) {
      GI(SI + 1);
      try {
        const LI = {
            achKeys: [...II]
          },
          eI = await XI.b.makeSocialApiRequest("/social/set-achievement-showcase", await aI.userContextManager.getCurrentUserContext(), LI, {
            retries: 0
          });
        return (0, KI.invalidatePlayerAchievements)(), eI.achShowcase
      } finally {
        GI(SI - 1)
      }
    }
  },
  44477: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => aI
    });
    var AI = eI(4328);

    function XI(II, LI) {
      let eI = 0;
      for (const aI in II.unlocks) {
        var XI;
        (null === (XI = (0, AI.l)(aI)) || void 0 === XI ? void 0 : XI.scope) === LI && eI++
      }
      return eI
    }

    function aI(II) {
      const {
        creatorSet: LI
      } = II, eI = [];
      if (LI) {
        const {
          scope: aI,
          name: KI
        } = LI.game, SI = LI.achievements.map((LI => {
          const eI = (0, AI.g)(aI, LI.id),
            XI = Object.hasOwn(II.unlocks, eI) ? II.unlocks[eI] : null,
            KI = Object.hasOwn(II.counters, eI) ? II.counters[eI] : 0;
          return {
            key: eI,
            scope: aI,
            id: LI.id,
            title: LI.title,
            description: LI.description,
            unlockedAt: XI,
            progress: null === XI && void 0 !== LI.target ? {
              value: Math.min(KI, LI.target),
              target: LI.target
            } : null
          }
        }));
        eI.push({
          scope: aI,
          name: KI,
          current: !0,
          unlocked: XI(II, aI),
          total: SI.length,
          achievements: [...SI.filter((II => null !== II.unlockedAt)), ...SI.filter((II => null === II.unlockedAt))]
        })
      }
      for (const AI of II.creatorGames) AI.scope !== (null === LI || void 0 === LI ? void 0 : LI.game.scope) && eI.push({
        scope: AI.scope,
        name: AI.name,
        current: !1,
        unlocked: XI(II, AI.scope),
        total: null,
        achievements: []
      });
      return eI
    }

    function KI(II, LI) {
      const eI = (0, AI.l)(LI);
      if (!eI || !(0, AI.k)(eI.scope)) return null;
      const [XI] = aI(II), KI = null !== XI && void 0 !== XI && XI.current && XI.scope === eI.scope ? XI.achievements.find((II => II.key === LI)) : void 0;
      return KI ? {
        ...KI,
        gameName: XI.name
      } : null
    }
  },
  44471: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      f: () => fI
    });
    var AI = eI(73),
      XI = eI(1905),
      aI = eI(1367);
    const KI = 6e4;
    let SI = null;

    function fI() {
      const {
        userContext: II,
        isUserContextUpdating: LI
      } = (0, aI.d)(), [eI, fI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        if (LI) return;
        let eI = !0;
        return fI(null),
          function(II, LI) {
            var eI;
            if ((null === (eI = SI) || void 0 === eI ? void 0 : eI.userContext) === II && LI - SI.requestedAtMs < KI) return SI.response;
            const AI = XI.b.makeSocialApiRequest("/social/get-friends-achievements", II, {}),
              aI = {
                userContext: II,
                response: AI,
                requestedAtMs: LI
              };
            return SI = aI, AI.catch((() => {
              SI === aI && (SI = null)
            })), AI
          }(II, Date.now()).then((II => {
            eI && null !== II.achHeld && fI(II)
          })).catch((II => {
            console.error("Failed to load friends' achievements", II)
          })), () => {
            eI = !1
          }
      }), [LI, II]), eI
    }
    let GI = null;

    function uI(II, LI) {
      if (GI) return GI(LI);
      const eI = {
        achKey: LI
      };
      return XI.b.makeSocialApiRequest("/social/get-achievement-friends", II, eI).then((II => II.achFriends))
    }
  },
  44448: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      g: () => yI,
      h: () => TI
    });
    var AI = eI(73),
      XI = eI(41942),
      aI = eI(44344),
      KI = eI(44444),
      SI = eI(44453),
      fI = eI(44423),
      GI = eI(44460);
    const uI = {
        saveShowcase: SI.c,
        claim: KI.e
      },
      yI = {
        achAll: !0
      };

    function TI(II, LI) {
      const [eI, KI] = (0, AI.useState)(null), SI = (0, AI.useRef)(II);
      (0, AI.useEffect)((() => {
        SI.current = II
      }), [II]);
      const uI = (0, GI.b)(),
        yI = (0, AI.useMemo)((() => {
          var LI;
          if (null === II || void 0 === II || !II.achView || !II.achAll) return null;
          const AI = (null === eI || void 0 === eI ? void 0 : eI.over) === II ? eI : null,
            KI = null === (LI = II.achOwnClaimable) || void 0 === LI ? void 0 : LI.filter((II => !(null !== AI && void 0 !== AI && AI.claimed.includes(II))));
          let SI;
          if (KI && II.achOwnAll) SI = function(II, LI, eI, AI) {
            var KI;
            const SI = {
              ...LI.achClaims
            };
            for (const XI of Object.keys(LI.achUnlocks)) Object.hasOwn(SI, XI) || eI.includes(XI) || (SI[XI] = 0);
            return (0, aI.e)({
              hasRecord: (null !== (KI = II.achView.achXp) && void 0 !== KI ? KI : 0) > 0 || Object.keys(LI.achUnlocks).length > 0,
              releasedScopes: II.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: LI.achUnlocks,
              claims: SI,
              counters: LI.achCounters,
              showcase: II.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, XI.d, AI)
          }(II, II.achOwnAll, KI, uI);
          else {
            const LI = (0, fI.b)(II.achView, II.achAll, II.achReleasedScopes);
            SI = KI ? function(II, LI, eI) {
              const AI = {
                ...II.claims
              };
              for (const XI of LI) delete AI[XI];
              const aI = LI.filter((II => XI.d.givesClaimAt(II, eI))),
                KI = aI.filter((II => XI.d.isClaimableIn(II, [])));
              return {
                ...II,
                hasRecord: II.xp > 0 || Object.keys(II.unlocks).length > 0,
                claims: AI,
                unclaimed: aI,
                claimable: KI
              }
            }(LI, KI, uI) : LI
          }
          return null !== AI && void 0 !== AI && AI.showcase ? {
            ...SI,
            showcase: AI.showcase
          } : SI
        }), [II, eI, uI]);
      if (!LI) return {
        snapshot: yI,
        saveShowcase: null,
        claims: null
      };
      const TI = II => {
          const LI = SI.current;
          LI && KI((eI => II((null === eI || void 0 === eI ? void 0 : eI.over) === LI ? eI : {
            over: LI,
            showcase: null,
            claimed: []
          })))
        },
        HI = async II => {
          if (II.length > 0) {
            const eI = await LI.claim(II);
            TI((II => ({
              ...II,
              claimed: [...II.claimed, ...eI]
            })))
          }
        };
      return {
        snapshot: yI,
        saveShowcase: async II => {
          const eI = await LI.saveShowcase(II);
          TI((II => ({
            ...II,
            showcase: eI
          })))
        },
        claims: {
          claim: HI,
          claimAll: () => {
            var II;
            return HI(null !== (II = null === yI || void 0 === yI ? void 0 : yI.claimable) && void 0 !== II ? II : [])
          }
        }
      }
    }
  },
  44460: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(73),
      XI = eI(44382),
      aI = eI(5054);

    function KI() {
      const [II, LI] = (0, AI.useState)(aI.r);
      return (0, AI.useEffect)((() => (0, XI.d)((() => {
        LI((0, aI.r)())
      }))), []), II
    }
  },
  44467: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(73);

    function XI(II) {
      let {
        pages: LI,
        bodyRef: eI,
        innerRef: XI,
        tabsRef: aI,
        mountedCount: KI,
        lastMounted: SI,
        placeFocused: fI
      } = II;
      const GI = (0, AI.useRef)(new Map),
        [uI, yI] = (0, AI.useState)(null),
        TI = (0, AI.useRef)(uI),
        HI = (0, AI.useRef)(0),
        [vI, cI] = (0, AI.useState)(LI[0]),
        JI = null !== uI && void 0 !== uI ? uI : LI.includes(vI) ? vI : LI[0],
        BI = (0, AI.useRef)(fI);
      BI.current = fI;
      const hI = II => {
          TI.current = II, yI(II)
        },
        pI = II => {
          var LI;
          const AI = eI.current,
            XI = GI.current.get(II);
          void 0 !== XI && (!0 !== (null === (LI = BI.current) || void 0 === LI ? void 0 : LI.call(BI, XI)) && (null === XI.previousElementSibling ? AI.scrollTop = 0 : XI.scrollIntoView({
            block: "start"
          })), HI.current = AI.scrollTop)
        },
        zI = () => {
          null !== TI.current && pI(TI.current)
        },
        dI = () => {
          const II = eI.current,
            AI = II.getBoundingClientRect().top,
            XI = LI.map((II => {
              var LI, eI;
              return (null !== (LI = null === (eI = GI.current.get(II)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().top) && void 0 !== LI ? LI : 1 / 0) - AI
            })),
            aI = null === SI && II.scrollTop + II.clientHeight >= II.scrollHeight - 1;
          cI(LI[function(II, LI) {
            if (LI) return II.length - 1;
            const eI = II.findLastIndex((II => II <= 1));
            return Math.max(0, eI)
          }(XI, aI)])
        },
        CI = () => {
          null !== TI.current && (hI(null), dI())
        };
      (0, AI.useLayoutEffect)((() => {
        null === TI.current || LI.includes(TI.current) || CI()
      })), (0, AI.useLayoutEffect)((() => {
        const II = TI.current;
        null !== II && (null === SI || LI.indexOf(SI) < LI.indexOf(II)) && pI(II)
      }), [KI]), (0, AI.useEffect)((() => {
        const II = new ResizeObserver(zI);
        return II.observe(eI.current), II.observe(XI.current), () => {
          II.disconnect()
        }
      }), []);
      const wI = (0, AI.useRef)(new Map);
      return {
        lit: JI,
        held: uI,
        jumpTo: II => {
          hI(II), pI(II)
        },
        placeHeld: zI,
        sectionRef: II => {
          let LI = wI.current.get(II);
          return void 0 === LI && (LI = LI => {
            LI ? GI.current.set(II, LI) : GI.current.delete(II)
          }, wI.current.set(II, LI)), LI
        },
        scrollerProps: {
          onScroll: () => {
            null === TI.current ? dI() : Math.abs(eI.current.scrollTop - HI.current) > 1 && CI()
          },
          onClick: II => {
            var LI;
            null !== (LI = aI.current) && void 0 !== LI && LI.contains(II.target) || CI()
          },
          onFocus: II => {
            var LI;
            const eI = null === TI.current ? null : GI.current.get(TI.current);
            !eI || eI.contains(II.target) || null !== (LI = aI.current) && void 0 !== LI && LI.contains(II.target) || CI()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);