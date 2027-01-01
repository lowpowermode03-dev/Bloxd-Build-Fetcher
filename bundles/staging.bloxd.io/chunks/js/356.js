export const id = 356;
export const ids = [356];
export const modules = {
  45277: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => rF
    });
    var IC = zC(81),
      wC = zC(98),
      cC = zC(1420),
      gC = zC.n(cC),
      yC = zC(5305),
      kC = zC(42832),
      GC = zC(1598),
      vC = zC(39807),
      pC = zC(2365),
      nC = zC(45281),
      MC = zC(45227),
      NC = zC(1992),
      iC = zC(1889),
      tC = zC(1918),
      JC = zC(45284),
      fC = zC(45218),
      UC = zC(450),
      SC = zC(156);
    const PC = 5;

    function WC(CC, FC, zC) {
      const IC = (0, SC.b)(CC.achHeld, FC);
      if (!IC) return null;
      const wC = IC.achNamed.map((FC => CC.achFriends[FC]));
      null !== IC.achWith && (wC.push(CC.achFriends[IC.achWith]), wC.sort(((CC, FC) => CC.achName.localeCompare(FC.achName))));
      const cC = CC => VC(CC, zC),
        gC = wC.some(cC),
        yC = gC ? IC.achCount - 1 : IC.achCount;
      if (0 === yC) return null;
      return {
        count: yC,
        named: wC.filter((CC => !cC(CC))).slice(0, PC),
        others: gC
      }
    }

    function VC(CC, FC) {
      return null !== FC && CC.achName.toLowerCase() === FC.toLowerCase()
    }
    var aC = zC(3999),
      HC = zC(3831),
      RC = zC(1473),
      OC = zC(2251),
      bC = zC(45292),
      xC = zC(1449);

    function ZC(CC) {
      let {
        friends: FC,
        achievementKey: zC,
        companion: wC
      } = CC;
      const {
        t: cC,
        selectedLanguage: yC
      } = (0, GC.D)(), {
        userContext: kC
      } = (0, RC.d)(), [vC, pC] = (0, IC.useState)(null), [nC, MC] = (0, IC.useState)(null), NC = (0, IC.useRef)(!0);
      (0, IC.useEffect)((() => (NC.current = !0, () => {
        NC.current = !1
      })), []);
      const iC = WC(FC, zC, wC);
      if (!iC) return null;
      const JC = (null === vC || void 0 === vC ? void 0 : vC.key) === zC ? EC(vC.friends, wC) : null,
        fC = JC && JC.length > 0 ? JC : null,
        UC = null !== fC && void 0 !== fC ? fC : iC.named,
        SC = fC ? 0 : iC.count - iC.named.length,
        PC = fC ? fC.length : iC.count;
      return (0, xC.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, xC.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, xC.jsx)(tC.d, {
            name: "user-group"
          }), QC(cC, PC.toLocaleString(yC.code), 1 === PC, iC.others)]
        }), UC.length > 0 && (0, xC.jsxs)("span", {
          className: gC()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== fC
          }),
          children: [UC.map((CC => (0, xC.jsx)(DC, {
            friend: CC
          }, CC.achName))), SC > 0 && (0, xC.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: nC === zC,
            onClick: () => {
              if (nC === zC) return;
              const CC = zC;
              MC(CC), (0, bC.c)(kC, CC).then((FC => {
                NC.current && FC && FC.length > 0 && pC({
                  key: CC,
                  friends: FC
                })
              })).catch((CC => {
                console.error("Failed to load an achievement's friends", CC), NC.current && OC.f.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                NC.current && MC((FC => FC === CC ? null : FC))
              }))
            },
            children: cC("achievements:friendsMore", {
              count: SC.toLocaleString(yC.code)
            })
          })]
        })]
      })
    }

    function EC(CC, FC) {
      return CC.filter((CC => !VC(CC, FC)))
    }

    function QC(CC, FC, zC, IC) {
      return IC ? zC ? CC("achievements:otherFriendsHaveOne") : CC("achievements:otherFriendsHaveMany", {
        count: FC
      }) : zC ? CC("achievements:friendsHaveOne") : CC("achievements:friendsHaveMany", {
        count: FC
      })
    }

    function DC(CC) {
      let {
        friend: FC
      } = CC;
      const zC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => () => {
        HC.c.release(zC)
      }), []), (0, xC.jsx)("button", {
        ref: zC,
        type: "button",
        className: "AchievementFriendName",
        [HC.g]: !0,
        onClick: () => {
          const CC = (0, aC.c)(FC.achName);
          HC.c.toggle(zC, {
            playerSocialPreview: null !== CC && void 0 !== CC ? CC : uC(FC),
            isFriend: !0,
            showLocation: void 0 !== CC,
            anchor: zC.current
          })
        },
        children: FC.achName
      })
    }

    function uC(CC) {
      return {
        isError: !1,
        name: CC.achName,
        urlId: CC.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: UC.c,
        location: {
          status: "offline"
        }
      }
    }
    var qC = zC(42800),
      dC = zC(45223),
      hC = zC(45271),
      TC = zC(45206),
      BC = zC(45237),
      XC = zC(42824),
      mC = zC(1644);

    function LC(CC) {
      let {
        badge: FC,
        snapshot: zC,
        context: wC,
        shownKey: cC,
        onShowTier: yC,
        onClose: kC,
        nowMs: vC
      } = CC;
      const {
        t: nC,
        selectedLanguage: iC
      } = (0, GC.D)(), UC = (0, MC.t)(FC, cC), SC = (0, MC.o)(FC, UC), PC = null === UC.unlockedAt, WC = (0, XC.j)(nC, UC), VC = PC ? UC : FC.next, aC = null === VC || null === VC.countsIn || VC.hidden ? null : (0, XC.i)(nC, VC.countsIn, VC.scope, VC.countsInMaxPerMinute), HC = wC.rarities.get(UC.key), RC = PC || UC.toClaim ? (0, XC.N)(nC, iC.code, UC.xp) : null, OC = (0, dC.l)(nC, iC.code, UC, vC), bC = (0, IC.useRef)(null), EC = (0, IC.useRef)(null), {
        after: QC
      } = (0, pC.j)(bC, "y", UC.key), DC = (0, IC.useRef)(!0);
      return (0, IC.useEffect)((() => {
        var CC;
        null === cC || DC.current || (null === (CC = EC.current) || void 0 === CC || CC.focus());
        DC.current = !1
      }), [cC]), (0, xC.jsxs)(mC.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: bC,
        className: gC()("AchievementCabinetDetail", (0, fC.d)(UC.difficulty), {
          MoreBelow: QC
        }),
        children: [(0, xC.jsx)(NC.V, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: nC("notifications:close"),
          onClick: kC,
          children: (0, xC.jsx)(tC.d, {
            name: "xmark"
          })
        }), (0, xC.jsxs)("div", {
          ref: EC,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, xC.jsx)(qC.b, {
            className: "AchievementCabinetDetailIcon",
            scope: UC.scope,
            id: UC.id,
            locked: PC,
            hidden: UC.hidden
          }), (0, xC.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, xC.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, XC.F)(nC, UC)
            }), (0, xC.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, xC.jsx)("span", {
                children: (0, XC.A)(nC, UC.scope)
              }), UC.tier && (0, xC.jsx)("span", {
                children: (0, XC.B)(nC, UC.tier)
              }), (0, xC.jsx)(fC.c, {
                difficulty: UC.difficulty
              }), null !== RC && (0, xC.jsx)("span", {
                children: RC
              }), UC.toClaim && (0, xC.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: nC("achievements:toClaimTag")
              }), null !== OC && (0, xC.jsx)("span", {
                children: OC
              })]
            })]
          })]
        }), (WC || null !== aC) && (0, xC.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [WC, null !== aC && (0, xC.jsx)(sC, {
            text: aC
          })]
        }), (0, xC.jsx)(lC, {
          view: UC
        }), HC && (0, xC.jsx)(BC.e, {
          rarity: HC
        }), null !== UC.companion && (0, xC.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, xC.jsx)(tC.d, {
            name: "user-group"
          }), nC("achievements:earnedWith", {
            name: UC.companion
          })]
        }), wC.friends && (0, xC.jsx)(ZC, {
          friends: wC.friends,
          achievementKey: UC.key,
          companion: UC.companion
        }), (wC.claims || wC.saveShowcase) && (0, xC.jsxs)("div", {
          className: gC()("AchievementCabinetDetailActions", {
            Hidden: PC
          }),
          children: [wC.claims && (0, xC.jsx)(JC.e, {
            badge: FC,
            claims: wC.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== FC.face.unlockedAt && wC.saveShowcase && (0, xC.jsx)(jC, {
            badge: FC,
            snapshot: zC,
            save: wC.saveShowcase
          })]
        }), SC.length > 0 && (0, xC.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: SC.map((CC => (0, xC.jsx)("li", {
            children: (0, xC.jsx)(eC, {
              view: CC,
              next: CC === FC.next,
              onPick: () => {
                yC(CC.key)
              }
            })
          }, CC.key)))
        })]
      })
    }

    function lC(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, GC.D)();
      return null !== FC.unlockedAt ? (0, xC.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: FC.undated ? zC("achievements:earned") : zC("achievements:unlockedOn", {
          date: (0, XC.e)(IC.code, FC.unlockedAt)
        })
      }) : FC.hidden ? (0, xC.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: zC("achievements:secretProgress")
      }) : FC.progress && (0, xC.jsx)(TC.b, {
        value: FC.progress.value,
        target: FC.progress.target
      })
    }

    function eC(CC) {
      let {
        view: FC,
        next: zC,
        onPick: IC
      } = CC;
      const {
        t: wC,
        selectedLanguage: cC
      } = (0, GC.D)(), yC = null === FC.unlockedAt, kC = yC ? (0, XC.N)(wC, cC.code, FC.xp) : FC.undated ? wC("achievements:earned") : (0, XC.e)(cC.code, FC.unlockedAt);
      return (0, xC.jsxs)("button", {
        type: "button",
        className: gC()("AchievementCabinetTier", (0, fC.d)(FC.difficulty), {
          Locked: yC,
          Next: zC
        }),
        onClick: IC,
        children: [(0, xC.jsx)(qC.b, {
          scope: FC.scope,
          id: FC.id,
          locked: yC,
          hidden: FC.hidden,
          lockBadge: !1
        }), (0, xC.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, xC.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, xC.jsx)("span", {
              children: (0, XC.F)(wC, FC)
            }), (0, xC.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, xC.jsx)(fC.c, {
                difficulty: FC.difficulty
              }), null !== kC && (0, xC.jsxs)("span", {
                children: [kC, FC.toClaim && (0, xC.jsxs)(xC.Fragment, {
                  children: [" \xb7 ", (0, xC.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: wC("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, xC.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, XC.j)(wC, FC)
          }), zC && (0, xC.jsx)(lC, {
            view: FC
          })]
        })]
      })
    }

    function sC(CC) {
      let {
        text: FC
      } = CC;
      return (0, xC.jsx)(iC.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, xC.jsx)("div", {
          className: "CircleInfoTooltip",
          children: FC
        }),
        children: (0, xC.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": FC,
          children: (0, xC.jsx)(tC.d, {
            name: "circle-question"
          })
        })
      })
    }

    function jC(CC) {
      let {
        badge: FC,
        snapshot: zC,
        save: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), [gC, yC] = (0, IC.useState)(!1), vC = (0, hC.g)(), [pC, nC] = (0, IC.useState)(null), JC = CC => (0, MC.b)(FC, CC), fC = zC.showcase.some(JC), UC = !fC && zC.showcase.length >= kC.g;
      return (0, xC.jsxs)(xC.Fragment, {
        children: [(0, xC.jsx)(iC.g, {
          tooltipInner: cC("achievements:showcaseFull"),
          hideTooltip: !UC,
          children: (0, xC.jsxs)(NC.bb, {
            className: "AchievementCabinetDetailAction",
            active: fC,
            disabled: UC || gC || vC,
            onClick: () => {
              const CC = FC.face.key;
              yC(!0), nC(null), wC(fC ? zC.showcase.filter((CC => !JC(CC))) : [...zC.showcase, CC]).catch((FC => {
                console.warn("Couldn't save the achievement showcase", FC), nC(CC)
              })).finally((() => {
                yC(!1)
              }))
            },
            children: [(0, xC.jsx)(tC.d, {
              name: "star"
            }), cC(fC ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), pC === FC.face.key && (0, xC.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: cC("achievements:showcaseFailed")
        })]
      })
    }
    var KC = zC(169);
    const YC = (0, IC.memo)((function(CC) {
      let {
        badge: FC,
        rarities: zC,
        picked: IC,
        onPick: wC,
        dragProps: cC,
        endsIn: yC = null,
        caption: kC = null
      } = CC;
      const {
        t: vC,
        selectedLanguage: pC
      } = (0, GC.D)(), {
        face: nC
      } = FC, NC = FC.tiers.length > 1, iC = zC.get(nC.key), tC = (0, MC.g)(FC), JC = null !== tC, fC = [(0, XC.F)(vC, nC), ...iC ? [(0, XC.w)(vC, pC.code, iC)] : [], ...JC ? [vC("achievements:toClaimTag")] : [], ...yC ? [(0, XC.r)(vC, pC.code, yC)] : [], ...null !== kC ? [kC] : []].join(" \xb7 ");
      return (0, xC.jsxs)("button", {
        ...cC,
        type: "button",
        className: gC()("AchievementCabinetBadge", {
          Picked: IC,
          ToClaim: JC
        }),
        "aria-pressed": IC,
        title: fC,
        onClick: CC => {
          wC(FC.key, CC.currentTarget)
        },
        children: [(0, xC.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, xC.jsx)(qC.b, {
            scope: nC.scope,
            id: nC.id,
            locked: null === nC.unlockedAt,
            hidden: nC.hidden,
            lockBadge: !1
          }), tC && (0, xC.jsx)("span", {
            className: gC()("AchievementCabinetBadgeClaim", {
              Here: tC.here
            })
          }), yC && (0, xC.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, XC.E)(vC, pC.code, yC)
          }), NC && (0, xC.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: FC.tiers.map((CC => (0, xC.jsx)("span", {
              className: gC()("AchievementCabinetBadgeTier", {
                Earned: null !== CC.unlockedAt,
                ToClaim: CC.toClaim
              })
            }, CC.key)))
          })]
        }), null !== kC && (0, xC.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: kC
        })]
      })
    }), rC);

    function rC(CC, FC) {
      let {
        endsIn: zC = null,
        ...IC
      } = CC, {
        endsIn: wC = null,
        ...cC
      } = FC;
      return (0, KC.Zc)(IC, cC) && (0, KC.Zc)(zC, wC)
    }
    var AC = zC(45231);

    function oC(CC) {
      let {
        snapshot: FC,
        set: zC,
        badges: IC,
        summary: wC,
        retiresAtMs: cC,
        nowMs: yC,
        rarities: kC,
        picked: vC,
        onPick: pC,
        dragProps: nC,
        sectionRef: MC
      } = CC;
      const {
        t: NC,
        selectedLanguage: iC
      } = (0, GC.D)(), JC = iC.code, fC = (0, AC.u)(FC, zC.scope), UC = null === cC || wC.mastered ? null : (0, dC.c)(cC, yC), SC = NC("achievements:toClaim", {
        count: wC.toClaim.toLocaleString(JC)
      });
      return (0, xC.jsxs)("section", {
        ref: MC,
        className: "AchievementCabinetShelf",
        children: [(0, xC.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [wC.mastered && (0, xC.jsx)(tC.d, {
            name: "crown"
          }), (0, xC.jsx)("span", {
            children: (0, XC.A)(NC, zC.scope)
          }), fC > 0 && (0, xC.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === fC ? NC("achievements:secretsEarnedOne") : NC("achievements:secretsEarnedMany", {
              count: fC.toLocaleString(JC)
            })
          }), UC && (0, xC.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, XC.r)(NC, JC, UC)
          }), (0, xC.jsx)("span", {
            className: gC()("AchievementCabinetShelfCount", {
              Mastered: wC.mastered
            }),
            children: NC("achievements:unlockedCount", {
              unlocked: wC.unlocked,
              total: wC.total
            })
          }), wC.toClaim > 0 && (0, xC.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: SC,
            "aria-label": SC,
            children: wC.toClaim.toLocaleString(JC)
          })]
        }), (0, xC.jsx)(mC.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: IC.map((CC => {
            const FC = (0, dC.d)(CC, yC);
            return (0, xC.jsx)(YC, {
              badge: CC,
              rarities: kC,
              picked: CC === vC,
              onPick: pC,
              dragProps: nC(CC),
              endsIn: null === FC || FC === cC ? null : (0, dC.c)(FC, yC)
            }, CC.key)
          }))
        })]
      })
    }

    function CF(CC) {
      let {
        groups: FC,
        rarities: zC,
        picked: IC,
        onPick: wC,
        dragProps: cC
      } = CC;
      const {
        t: gC,
        selectedLanguage: yC
      } = (0, GC.D)();
      return (0, xC.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, xC.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, xC.jsx)("span", {
            children: gC("achievements:limitedTime")
          })
        }), FC.map((CC => {
          var FC;
          let {
            set: kC,
            badges: GC
          } = CC;
          return (0, xC.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [kC && (0, xC.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, XC.A)(gC, kC.scope)
            }), (0, xC.jsx)(mC.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: GC.map((CC => {
                const FC = (0, dC.m)(CC.face.definition);
                return (0, xC.jsx)(YC, {
                  badge: CC,
                  rarities: zC,
                  picked: CC === IC,
                  onPick: wC,
                  dragProps: cC(CC),
                  caption: null === FC ? null : (0, XC.h)(yC.code, FC)
                }, CC.key)
              }))
            })]
          }, null !== (FC = null === kC || void 0 === kC ? void 0 : kC.scope) && void 0 !== FC ? FC : "")
        }))]
      })
    }
    var FF = zC(45294),
      zF = zC(39810);

    function IF(CC) {
      let {
        tabs: FC,
        onPick: zC
      } = CC;
      const wC = (0, IC.useRef)(null),
        cC = FC.map((CC => CC.value)).join(),
        {
          before: yC,
          after: kC
        } = (0, pC.j)(wC, "x", cC),
        GC = (CC, FC) => {
          const zC = wC.current,
            IC = CC * zC.clientWidth * .75,
            cC = (0, pC.f)(zC, "x", zC.scrollLeft + IC),
            gC = CC < 0 ? zC.firstElementChild : zC.lastElementChild;
          (CC < 0 ? !cC.before : !cC.after) && gC instanceof HTMLElement && document.activeElement === FC && CSS.supports("selector(:focus-visible)") && FC.matches(":focus-visible") && gC.focus({
            preventScroll: !0
          }), zC.scrollBy({
            left: IC,
            behavior: "smooth"
          })
        };
      return (0, xC.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [yC && (0, xC.jsx)(wF, {
          direction: -1,
          onClick: GC
        }), (0, xC.jsx)("div", {
          ref: wC,
          className: gC()("AchievementSetPicker", {
            FadeBefore: yC,
            FadeAfter: kC
          }),
          children: FC.map((CC => (0, xC.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: NC.jb,
            onClick: () => {
              zC(CC.value)
            },
            children: [(0, xC.jsx)(zF.d, {
              icon: CC.icon
            }), CC.label]
          }, CC.value)))
        }), kC && (0, xC.jsx)(wF, {
          direction: 1,
          onClick: GC
        })]
      })
    }

    function wF(CC) {
      let {
        direction: FC,
        onClick: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, xC.jsx)("button", {
        type: "button",
        className: gC()("AchievementSetPickerArrow", FC < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": IC(FC < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: CC => {
          zC(FC, CC.currentTarget)
        },
        children: (0, xC.jsx)(tC.d, {
          name: FC < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var cF = zC(45299);
    const gF = "Held";

    function yF(CC, FC, zC) {
      const IC = CC.scrollHeight - FC.offsetHeight - zC;
      return CC.scrollTop + CC.clientHeight - IC
    }

    function kF(CC) {
      return CC.classList.contains(gF)
    }

    function GF(CC) {
      CC.classList.remove(gF), CC.style.flexBasis = ""
    }

    function vF(CC, FC, zC) {
      const IC = yF(CC, FC, zC);
      return IC <= 0 ? null : Math.max(0, Math.ceil(IC - zC))
    }

    function pF(CC, FC) {
      null !== FC ? (CC.classList.add(gF), CC.style.flexBasis = `${FC}px`) : GF(CC)
    }

    function nF(CC, FC, zC) {
      if (!kF(FC)) return;
      const IC = vF(CC, FC, zC);
      (null === IC || IC < FC.offsetHeight) && pF(FC, IC)
    }

    function MF(CC, FC, zC) {
      const wC = (0, IC.useRef)(null),
        cC = (0, IC.useCallback)((() => parseFloat(getComputedStyle(FC.current).rowGap) || 0), [FC]),
        gC = (0, IC.useCallback)((() => {
          var FC, zC, IC;
          FC = CC.current, zC = wC.current, IC = cC(), zC.offsetHeight > 0 && pF(zC, vF(FC, zC, IC))
        }), [CC, cC]),
        yC = (0, IC.useCallback)((() => {
          GF(wC.current)
        }), []),
        kC = (0, IC.useCallback)((() => {
          kF(wC.current) && nF(CC.current, wC.current, cC())
        }), [CC, cC]);
      return (0, IC.useEffect)((() => {
        const IC = CC.current,
          gC = FC.current;
        if (null === IC || null === gC) return;
        let yC = 0;
        const kC = new ResizeObserver((() => {
          cancelAnimationFrame(yC), yC = requestAnimationFrame((() => {
            const CC = wC.current;
            null !== CC && kF(CC) && (window.matchMedia(zC).matches ? nF(IC, CC, cC()) : GF(CC))
          }))
        }));
        return kC.observe(IC), kC.observe(gC), () => {
          kC.disconnect(), cancelAnimationFrame(yC)
        }
      }), [CC, FC, zC, cC]), {
        spaceRef: wC,
        closing: gC,
        release: yC,
        onShelvesScroll: kC
      }
    }

    function NF(CC, FC, zC) {
      const IC = [...CC];
      return zC < IC.length ? [IC[FC], IC[zC]] = [IC[zC], IC[FC]] : IC.push(...IC.splice(FC, 1)), IC
    }

    function iF(CC, FC, zC) {
      const IC = CC.findIndex((CC => (0, MC.b)(FC, CC))),
        wC = [...CC];
      return -1 !== IC ? (wC[IC] = FC.face.key, NF(wC, IC, zC)) : (zC < wC.length ? wC[zC] = FC.face.key : wC.push(FC.face.key), wC)
    }

    function tF(CC, FC, zC) {
      let IC;
      if ("shelf" === FC.from) {
        if (null === FC.badge.face.unlockedAt || "off" === zC) return null;
        IC = iF(CC, FC.badge, zC)
      } else {
        if (FC.index < 0 || FC.index >= CC.length) return null;
        const {
          index: wC
        } = FC;
        IC = "off" === zC ? CC.filter(((CC, FC) => FC !== wC)) : NF(CC, wC, zC)
      }
      return IC.length === CC.length && IC.every(((FC, zC) => FC === CC[zC])) || IC.length > kC.g ? null : IC
    }
    const JF = 400,
      fF = 8,
      UF = 24,
      SF = 48,
      PF = .84,
      WF = 50,
      VF = "data-achievement-drop",
      aF = {
        phase: "idle"
      },
      HF = {
        type: "none"
      };

    function RF(CC, FC) {
      return {
        state: CC,
        effect: FC
      }
    }

    function OF(CC) {
      return RF(aF, "dragging" === CC.phase ? {
        type: "cancel"
      } : "pending" === CC.phase ? {
        type: "release"
      } : HF)
    }

    function bF(CC, FC, zC) {
      return Math.hypot(FC - CC.startX, zC - CC.startY) > fF
    }

    function xF(CC, FC) {
      switch (FC.type) {
        case "press": {
          if ("idle" !== CC.phase) return RF(CC, HF);
          const {
            pointerId: zC,
            x: IC,
            y: wC
          } = FC;
          return RF({
            phase: "pending",
            pointerId: zC,
            startX: IC,
            startY: wC,
            x: IC,
            y: wC
          }, {
            type: "wait"
          })
        }
        case "pointerDown":
          return "idle" === CC.phase || FC.pointerId === CC.pointerId ? RF(CC, HF) : OF(CC);
        case "move": {
          if ("idle" === CC.phase || FC.pointerId !== CC.pointerId) return RF(CC, HF);
          const {
            x: zC,
            y: IC
          } = FC;
          if ("pending" === CC.phase) return bF(CC, zC, IC) ? OF(CC) : RF({
            ...CC,
            x: zC,
            y: IC
          }, HF);
          const wC = CC.moved || bF(CC, zC, IC);
          return RF({
            ...CC,
            moved: wC
          }, {
            type: "drag",
            x: zC,
            y: IC,
            moved: wC
          })
        }
        case "hold":
          return "pending" !== CC.phase ? RF(CC, HF) : RF({
            phase: "dragging",
            pointerId: CC.pointerId,
            startX: CC.startX,
            startY: CC.startY,
            moved: !1
          }, {
            type: "pickUp",
            x: CC.x,
            y: CC.y
          });
        case "up":
          return "idle" === CC.phase || FC.pointerId !== CC.pointerId ? RF(CC, HF) : "pending" === CC.phase ? RF(aF, {
            type: "release"
          }) : RF(aF, CC.moved || bF(CC, FC.x, FC.y) ? {
            type: "drop",
            x: FC.x,
            y: FC.y
          } : {
            type: "tap"
          });
        case "cancel":
          return "idle" === CC.phase || void 0 !== FC.pointerId && FC.pointerId !== CC.pointerId ? RF(CC, HF) : OF(CC)
      }
    }

    function ZF(CC, FC, zC, IC) {
      const wC = Math.min(SF, (zC - FC) / 3);
      if (wC <= 0) return 0;
      const cC = CC < FC + wC ? -(FC + wC - CC) : CC > zC - wC ? CC - (zC - wC) : 0;
      if (0 === cC) return 0;
      const gC = Math.ceil(PF * Math.min(IC, WF) * Math.min(1, Math.abs(cC) / wC));
      return Math.sign(cC) * gC
    }

    function EF(CC) {
      return String(CC)
    }
    var QF = zC(14011);
    const DF = 600,
      uF = 150;

    function qF(CC, FC) {
      var zC, IC, wC;
      return "off" === (wC = null === (zC = document.elementFromPoint(CC, FC)) || void 0 === zC || null === (IC = zC.closest(`[${VF}]`)) || void 0 === IC ? void 0 : IC.getAttribute(VF)) || "row" === wC ? wC : null !== wC && void 0 !== wC && /^\d+$/.test(wC) ? Number(wC) : null
    }

    function dF(CC) {
      var FC, zC;
      const IC = null !== (FC = CC.querySelector(".AchievementIcon")) && void 0 !== FC ? FC : CC,
        wC = document.createElement("div");
      wC.className = "AchievementShowcaseTouchDragBadge", wC.style.fontSize = getComputedStyle(CC).fontSize, wC.append(IC.cloneNode(!0)), (null !== (zC = CC.closest(".AchievementCabinetView")) && void 0 !== zC ? zC : document.body).append(wC);
      const cC = wC.getBoundingClientRect();
      return {
        height: cC.height,
        moveTo: (CC, FC) => {
          wC.style.transform = `translate(${CC-cC.left-cC.width/2}px, ${FC-cC.top-cC.height/2}px)`
        },
        remove: () => {
          wC.remove()
        }
      }
    }

    function hF(CC) {
      const FC = new AbortController;
      window.addEventListener("click", (zC => {
        zC.target instanceof Node && CC.contains(zC.target) && (zC.preventDefault(), zC.stopPropagation()), FC.abort()
      }), {
        capture: !0,
        signal: FC.signal
      }), setTimeout((() => {
        FC.abort()
      }), DF)
    }

    function TF(CC, FC, zC, IC, wC, cC, gC) {
      let yC, kC = aF,
        GC = 0,
        vC = 0,
        pC = null,
        nC = {
          x: CC.clientX,
          y: CC.clientY
        },
        MC = !1,
        NC = !1;
      const iC = new AbortController,
        tC = CC.target instanceof Node && CC.target !== FC ? CC.target : null;
      null === tC || void 0 === tC || tC.addEventListener("touchmove", wC, {
        passive: !1,
        signal: iC.signal
      });
      const JC = () => {
          if (null === pC) return null;
          const CC = (FC = nC.x, zC = nC.y, IC = pC.height, {
            x: FC,
            y: zC - UF - IC / 2
          });
          var FC, zC, IC;
          pC.moveTo(CC.x, CC.y);
          const wC = qF(CC.x, CC.y);
          return NC = "number" === typeof wC || "row" === wC, "row" === wC ? null : wC
        },
        fC = (CC, FC) => {
          nC = {
            x: CC,
            y: FC
          }, cC().over(zC, JC())
        },
        UC = CC => {
          const FC = CC - vC;
          if (vC = CC, GC = requestAnimationFrame(UC), null === IC || !MC || NC) return;
          const zC = IC.getBoundingClientRect(),
            wC = IC.scrollTop;
          IC.scrollTop += ZF(nC.y, zC.top, zC.bottom, FC), IC.scrollTop !== wC && fC(nC.x, nC.y)
        },
        SC = CC => {
          var zC;
          clearTimeout(yC), cancelAnimationFrame(GC), iC.abort(), null === (zC = pC) || void 0 === zC || zC.remove(), pC = null, CC && hF(FC), gC()
        },
        PC = CC => {
          switch (CC.type) {
            case "none":
              return;
            case "wait":
              return void(yC = setTimeout((() => {
                WC({
                  type: "hold"
                })
              }), JF));
            case "release":
              return void SC(!1);
            case "pickUp":
              return QF.h.play("badgePickedUp"), pC = dF(FC), cC().pickUp(zC), fC(CC.x, CC.y), void(GC = requestAnimationFrame((CC => {
                vC = CC, UC(CC)
              })));
            case "drag":
              return MC = CC.moved, void fC(CC.x, CC.y);
            case "drop": {
              nC = {
                x: CC.x,
                y: CC.y
              };
              const FC = JC();
              return SC(!0), void cC().drop(zC, FC)
            }
            case "cancel":
              return SC(!0), void cC().cancel();
            case "tap":
              return SC(!1), cC().cancel(), FC.click(), void hF(FC)
          }
        },
        WC = CC => {
          const FC = xF(kC, CC);
          kC = FC.state, PC(FC.effect)
        },
        {
          signal: VC
        } = iC;
      return window.addEventListener("pointerdown", (CC => {
        WC({
          type: "pointerDown",
          pointerId: CC.pointerId
        })
      }), {
        capture: !0,
        signal: VC
      }), window.addEventListener("pointermove", (CC => {
        WC({
          type: "move",
          pointerId: CC.pointerId,
          x: CC.clientX,
          y: CC.clientY
        })
      }), {
        signal: VC
      }), window.addEventListener("pointerup", (CC => {
        WC({
          type: "up",
          pointerId: CC.pointerId,
          x: CC.clientX,
          y: CC.clientY
        })
      }), {
        signal: VC
      }), window.addEventListener("pointercancel", (CC => {
        WC({
          type: "cancel",
          pointerId: CC.pointerId
        })
      }), {
        signal: VC
      }), window.addEventListener("contextmenu", (CC => {
        CC.preventDefault()
      }), {
        capture: !0,
        signal: VC
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && WC({
          type: "cancel"
        })
      }), {
        signal: VC
      }), window.addEventListener("blur", (() => {
        WC({
          type: "cancel"
        })
      }), {
        signal: VC
      }), WC({
        type: "press",
        pointerId: CC.pointerId,
        x: CC.clientX,
        y: CC.clientY
      }), {
        dispatch: WC,
        dragging: () => "dragging" === kC.phase
      }
    }

    function BF(CC, FC) {
      const zC = (0, IC.useRef)(FC);
      zC.current = FC;
      const wC = (0, IC.useRef)(null),
        cC = (0, IC.useCallback)((() => {
          var CC;
          null === (CC = wC.current) || void 0 === CC || CC.dispatch({
            type: "cancel"
          })
        }), []);
      (0, IC.useEffect)((() => cC), [cC]);
      const gC = (0, IC.useRef)({
        swiped: !1,
        lastScrollAt: -1 / 0
      });
      (0, IC.useEffect)((() => {
        const FC = CC.current;
        if (null === FC) return;
        const zC = new AbortController,
          {
            signal: IC
          } = zC;
        return FC.addEventListener("scroll", (() => {
          gC.current.lastScrollAt = performance.now()
        }), {
          passive: !0,
          signal: IC
        }), FC.addEventListener("pointercancel", (() => {
          gC.current.swiped = !0
        }), {
          signal: IC
        }), window.addEventListener("pointerup", (() => {
          gC.current.swiped = !1
        }), {
          signal: IC
        }), () => {
          zC.abort()
        }
      }), [CC]);
      const yC = (0, IC.useCallback)((CC => {
          var FC;
          null !== (FC = wC.current) && void 0 !== FC && FC.dragging() && CC.cancelable && CC.preventDefault()
        }), []),
        kC = (0, IC.useCallback)((CC => {
          null === CC || void 0 === CC || CC.addEventListener("touchmove", yC, {
            passive: !1
          })
        }), [yC]);
      return {
        press: (0, IC.useCallback)(((FC, IC, cC) => {
          if (!FC.isPrimary || null !== wC.current) return;
          if (gC.current.swiped && performance.now() - gC.current.lastScrollAt < uF) return;
          const kC = TF(FC, IC, cC, CC.current, yC, (() => zC.current), (() => {
            wC.current === kC && (wC.current = null)
          }));
          wC.current = kC
        }), [CC, yC]),
        cancel: cC,
        scrollBlocker: kC
      }
    }

    function XF(CC) {
      CC.dataTransfer.effectAllowed = "move", CC.dataTransfer.setData("text/plain", "")
    }

    function mF(CC) {
      const {
        relatedTarget: FC,
        currentTarget: zC,
        clientX: IC,
        clientY: wC
      } = CC;
      if (FC instanceof Node) return !zC.contains(FC);
      const cC = zC.getBoundingClientRect();
      return IC < cC.left || IC >= cC.right || wC < cC.top || wC >= cC.bottom
    }

    function LF(CC, FC, zC) {
      const [wC, cC] = (0, IC.useState)(null), [gC, yC] = (0, IC.useState)(null), [kC, GC] = (0, IC.useState)((() => window.matchMedia("(pointer: fine)").matches)), vC = (0, IC.useRef)(void 0), pC = (0, IC.useCallback)((() => {
        clearTimeout(vC.current), cC(null), yC(null)
      }), []), nC = BF(zC, {
        pickUp: cC,
        over: (FC, zC) => {
          yC(null !== zC && null !== tF(CC, FC, zC) ? zC : null)
        },
        drop: (zC, IC) => {
          const wC = null === IC ? null : tF(CC, zC, IC);
          pC(), null !== wC && (null === FC || void 0 === FC || FC(wC))
        },
        cancel: pC
      }), MC = CC.join("\n"), {
        cancel: NC
      } = nC;
      (0, IC.useEffect)((() => {
        NC(), clearTimeout(vC.current), cC(null), yC(null)
      }), [MC, NC]);
      const iC = FC => null === wC ? null : tF(CC, wC, FC),
        tC = CC => ({
          [VF]: EF(CC),
          onDragOver: FC => {
            FC.currentTarget.contains(FC.target) && (FC.stopPropagation(), null !== iC(CC) ? (FC.preventDefault(), FC.dataTransfer.dropEffect = "move", yC(CC)) : yC(null))
          },
          onDragLeave: FC => {
            mF(FC) && yC((FC => FC === CC ? null : FC))
          },
          onDrop: zC => {
            zC.preventDefault(), zC.stopPropagation();
            const IC = iC(CC);
            pC(), null !== IC && (null === FC || void 0 === FC || FC(IC))
          }
        }),
        {
          press: JC,
          scrollBlocker: fC
        } = nC,
        UC = (0, IC.useCallback)((CC => ({
          ref: fC,
          draggable: kC,
          onPointerDown: FC => {
            GC("mouse" === FC.pointerType), "mouse" !== FC.pointerType && JC(FC.nativeEvent, FC.currentTarget, CC)
          },
          onDragStart: FC => {
            XF(FC), clearTimeout(vC.current), vC.current = setTimeout((() => {
              cC(CC)
            }))
          },
          onDragEnd: pC
        })), [fC, kC, JC, pC]),
        SC = (0, IC.useMemo)((() => {
          const CC = new WeakMap;
          return FC => {
            let zC = CC.get(FC);
            return void 0 === zC && (zC = UC({
              from: "shelf",
              badge: FC
            }), CC.set(FC, zC)), zC
          }
        }), [UC]);
      return {
        shelfBadge: CC => null !== FC && null !== CC.face.unlockedAt ? SC(CC) : void 0,
        slot: (CC, zC) => ({
          props: null === FC ? {} : {
            ...zC ? UC({
              from: "showcase",
              index: CC
            }) : {},
            ...tC(CC)
          },
          dragged: "showcase" === (null === wC || void 0 === wC ? void 0 : wC.from) && wC.index === CC,
          target: null !== iC(CC),
          over: gC === CC
        }),
        row: () => null === FC ? {} : {
          [VF]: EF("row"),
          onDragOver: CC => {
            CC.stopPropagation(), yC(null)
          },
          onDrop: CC => {
            CC.stopPropagation()
          }
        },
        off: () => null === FC ? {} : tC("off")
      }
    }
    const lF = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      eF = .6,
      sF = 120,
      jF = "creatorGames";

    function KF(CC, FC) {
      return FC.offsetHeight + (parseFloat(getComputedStyle(CC).rowGap) || 0)
    }

    function YF(CC, FC) {
      const [zC, wC] = (0, IC.useState)(null), cC = FC && !1 !== zC, {
        cabinet: gC,
        column: yC,
        showcase: kC,
        shelves: GC
      } = CC;
      (0, IC.useLayoutEffect)((() => {
        const CC = gC.current,
          FC = yC.current,
          zC = kC.current;
        if (null === CC || null === FC || null === zC) return;
        const IC = () => {
          const IC = window.matchMedia(lF).matches ? CC.clientHeight * eF : 0;
          wC(FC.clientHeight - IC - KF(FC, zC) >= sF)
        };
        IC();
        const cC = new ResizeObserver(IC);
        return cC.observe(FC), cC.observe(zC), () => {
          cC.disconnect()
        }
      }), [gC, yC, kC, cC]);
      const vC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => {
        if (null === zC) return;
        const CC = vC.current;
        if (vC.current = cC, !1 !== CC || !cC) return;
        const FC = yC.current,
          IC = kC.current,
          wC = GC.current,
          gC = null === wC || void 0 === wC ? void 0 : wC.querySelector(".AchievementCabinetBadge.Picked");
        if (FC && IC && wC && gC) {
          const CC = gC.getBoundingClientRect(),
            zC = wC.getBoundingClientRect().top - CC.top;
          zC > 0 && zC < KF(FC, IC) + CC.height && (wC.scrollTop -= zC)
        }
      }), [yC, kC, GC, cC, zC]), cC
    }

    function rF(CC) {
      let {
        snapshot: FC,
        context: zC,
        openOnKey: cC = null,
        tabsInMenuBar: NC
      } = CC;
      const {
        t: iC
      } = (0, GC.D)(), [tC, JC] = (0, IC.useState)(null), fC = (0, IC.useRef)(null), UC = (0, IC.useRef)(null), SC = (0, IC.useRef)(null), PC = (0, IC.useRef)(null), WC = (0, IC.useRef)(null), VC = (0, IC.useRef)(null), aC = (0, dC.r)(FC.shown.sets), HC = (0, IC.useMemo)((() => (0, MC.h)(FC, aC)), [FC, aC]), RC = HC.map((CC => CC.scope)).join(), OC = void 0 === FC.otherPlayer || null !== zC.saveShowcase, bC = YF({
        cabinet: WC,
        column: SC,
        showcase: PC,
        shelves: fC
      }, OC && FC.showcase.length > 0), ZC = (0, IC.useMemo)((() => (0, dC.h)(FC, aC)), [FC, aC]), {
        after: EC
      } = (0, pC.j)(fC, "y", `${RC}|${bC}|${ZC.length>0}`), {
        saveShowcase: QC
      } = zC, DC = (0, hC.g)(), uC = LF(FC.showcase, QC && !DC ? CC => {
        QC(CC).catch((CC => {
          console.warn("Couldn't save the achievement showcase", CC)
        }))
      } : null, fC), TC = (0, IC.useMemo)((() => HC.map((CC => ({
        set: CC,
        badges: (0, MC.s)(FC, CC, aC),
        summary: (0, AC.C)(FC, CC, aC),
        retiresAtMs: (0, dC.q)(CC)
      })))), [FC, HC, aC]), BC = (0, IC.useMemo)((() => [...TC, ...ZC].flatMap((CC => CC.badges))), [TC, ZC]), [mC] = (0, IC.useState)((() => null !== cC && (0, MC.e)(BC, cC) ? cC : null)), [lC, eC] = (0, IC.useState)((() => {
        const CC = null === mC ? null : (0, MC.e)(BC, mC);
        return null === mC || null === CC || CC.face.key === mC ? null : {
          badgeKey: CC.key,
          tierKey: mC
        }
      })), [sC, jC] = (0, IC.useState)(null !== mC), [KC, YC] = (0, IC.useState)((() => ({
        withRecord: FC.hasRecord,
        key: null !== mC && void 0 !== mC ? mC : (0, MC.m)(FC, TC[0].badges)
      })));
      !KC.withRecord && FC.hasRecord && YC({
        withRecord: !0,
        key: null !== mC && void 0 !== mC ? mC : (0, MC.m)(FC, TC[0].badges)
      }), (0, IC.useEffect)((() => {
        if (null === mC) return;
        const CC = requestAnimationFrame((() => {
          var CC;
          const FC = null === (CC = fC.current) || void 0 === CC ? void 0 : CC.querySelector(".AchievementCabinetBadge.Picked");
          null === FC || void 0 === FC || FC.scrollIntoView({
            block: window.matchMedia(lF).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(CC)
        }
      }), []);
      const rC = MF(fC, UC, lF),
        zF = rC.release,
        wF = null !== tC && void 0 !== tC ? tC : KC.key,
        gF = null === wF ? null : (0, MC.e)(BC, wF),
        yF = (0, IC.useCallback)(((CC, FC) => {
          zF(), JC(CC), eC(null), jC(!0), null !== FC && window.matchMedia(lF).matches && requestAnimationFrame((() => {
            FC.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [zF]),
        kF = TC.map((CC => {
          let {
            set: FC,
            summary: zC
          } = CC;
          return {
            value: FC.scope,
            icon: zC.mastered ? "crown" : FC.scope === yC.db ? "user" : "gamepad",
            label: (0, XC.A)(iC, FC.scope)
          }
        }));
      (0, cF.g)(FC).length > 0 && kF.push({
        value: jF,
        icon: "hammer",
        label: iC("achievements:creatorGames")
      });
      const GF = (0, nC.d)({
          pages: kF.map((CC => CC.value)),
          bodyRef: fC,
          innerRef: UC,
          tabsRef: VC,
          mountedCount: kF.length,
          lastMounted: null
        }),
        vF = CC => {
          if (CC !== jF) {
            var FC, zC;
            const IC = TC.find((FC => FC.set.scope === CC)).badges,
              wC = null !== (FC = (0, MC.j)(IC)) && void 0 !== FC ? FC : null === (zC = IC[0]) || void 0 === zC ? void 0 : zC.key;
            wC && (JC(wC), eC(null))
          }
          zF(), (0, wC.flushSync)((() => {
            jC(!1)
          })), GF.jumpTo(CC)
        },
        pF = OC && (0, xC.jsxs)("div", {
          ...uC.row(),
          ref: PC,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: kC.g
          }, ((CC, zC) => {
            const IC = zC < FC.showcase.length ? (0, AC.j)(FC, FC.showcase[zC]) : null,
              wC = uC.slot(zC, null !== IC),
              cC = {
                ...wC.props,
                className: gC()("AchievementCabinetShowcaseSlot", {
                  Dragged: wC.dragged,
                  DropTarget: wC.target,
                  DropOver: wC.over
                })
              };
            return IC ? (0, xC.jsx)("button", {
              ...cC,
              type: "button",
              onClick: CC => {
                yF(IC.key, bC ? null : CC.currentTarget)
              },
              children: (0, xC.jsx)(qC.b, {
                scope: IC.scope,
                id: IC.id,
                locked: !1
              })
            }, zC) : (0, xC.jsx)("span", {
              ...cC
            }, zC)
          })), (0, xC.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: iC("achievements:showcaseLabel")
          })]
        });
      return (0, xC.jsxs)("div", {
        ref: WC,
        className: gC()("AchievementCabinetView", {
          SheetOpen: sC && null !== gF
        }),
        children: [!NC && (0, xC.jsx)(IF, {
          tabs: kF,
          onPick: vF
        }), (0, xC.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, xC.jsxs)("div", {
            ...uC.off(),
            ref: SC,
            className: "AchievementCabinetShelvesColumn",
            children: [bC && pF, (0, xC.jsx)("div", {
              ...GF.scrollerProps,
              onScroll: () => {
                rC.onShelvesScroll(), GF.scrollerProps.onScroll()
              },
              ref: fC,
              className: gC()("AchievementCabinetShelves", {
                MoreBelow: EC
              }),
              children: (0, xC.jsxs)("div", {
                ref: UC,
                className: "AchievementCabinetShelvesInner",
                children: [NC && (0, xC.jsx)(vC.e, {
                  tabs: kF,
                  value: GF.lit,
                  ariaLabel: iC("achievementsTab:name"),
                  reselectable: !0,
                  onChange: vF,
                  rowRef: VC
                }), !bC && pF, TC.map((CC => {
                  let {
                    set: IC,
                    badges: wC,
                    summary: cC,
                    retiresAtMs: gC
                  } = CC;
                  return (0, xC.jsx)(oC, {
                    snapshot: FC,
                    set: IC,
                    badges: wC,
                    summary: cC,
                    retiresAtMs: gC,
                    nowMs: aC,
                    rarities: zC.rarities,
                    picked: gF,
                    onPick: yF,
                    dragProps: uC.shelfBadge,
                    sectionRef: GF.sectionRef(IC.scope)
                  }, IC.scope)
                })), ZC.length > 0 && (0, xC.jsx)(CF, {
                  groups: ZC,
                  rarities: zC.rarities,
                  picked: gF,
                  onPick: yF,
                  dragProps: uC.shelfBadge
                }), (0, xC.jsx)("div", {
                  ref: GF.sectionRef(jF),
                  children: (0, xC.jsx)(FF.d, {
                    snapshot: FC
                  })
                }), (0, xC.jsx)("div", {
                  ref: rC.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), gF && (0, xC.jsx)(LC, {
            badge: gF,
            snapshot: FC,
            context: zC,
            shownKey: (null === lC || void 0 === lC ? void 0 : lC.badgeKey) === gF.key ? lC.tierKey : null,
            onShowTier: CC => {
              eC({
                badgeKey: gF.key,
                tierKey: CC
              })
            },
            onClose: () => {
              rC.closing(), jC(!1)
            },
            nowMs: aC
          }, gF.key)]
        })]
      })
    }
  },
  45284: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC,
      e: () => vC,
      g: () => GC
    });
    var IC = zC(81),
      wC = zC(1598),
      cC = zC(1992),
      gC = zC(45227),
      yC = zC(42824),
      kC = zC(1449);

    function GC(CC) {
      const [FC, zC] = (0, IC.useState)(null), [wC, cC] = (0, IC.useState)(null);
      return {
        claiming: FC === CC,
        failed: wC === CC,
        send: FC => {
          zC(CC), cC(null), FC().catch((FC => {
            console.warn("Couldn't claim achievements", FC), cC(CC)
          })).finally((() => {
            zC((FC => FC === CC ? null : FC))
          }))
        }
      }
    }

    function vC(CC) {
      let {
        badge: FC,
        claims: zC,
        className: IC,
        failedClassName: vC
      } = CC;
      const {
        t: pC,
        selectedLanguage: nC
      } = (0, wC.D)(), MC = GC(FC.key), NC = (0, gC.g)(FC);
      return NC ? NC.here ? (0, kC.jsxs)(kC.Fragment, {
        children: [(0, kC.jsx)(cC.q, {
          className: IC,
          disabled: MC.claiming,
          onClick: () => {
            MC.send((() => zC.claim(NC.keys)))
          },
          children: [pC("achievements:claim"), ...(0, yC.K)(pC, nC.code, NC.xp, NC.rewards)].join(" \xb7 ")
        }), MC.failed && (0, kC.jsx)("span", {
          className: vC,
          children: pC("achievements:claimFailed")
        })]
      }) : (0, kC.jsx)(cC.q, {
        className: IC,
        disabled: !0,
        children: pC("achievements:claimIn", {
          game: (0, yC.A)(pC, FC.face.scope)
        })
      }) : null
    }

    function pC(CC) {
      let {
        snapshot: FC,
        claims: zC,
        className: IC,
        failedClassName: gC
      } = CC;
      const {
        t: yC,
        selectedLanguage: vC
      } = (0, wC.D)(), pC = GC("all"), nC = FC.claimable.length;
      return 0 === nC ? null : (0, kC.jsxs)(kC.Fragment, {
        children: [(0, kC.jsx)(cC.q, {
          className: IC,
          disabled: pC.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(nC)
          },
          onClick: () => {
            pC.send(zC.claimAll)
          },
          children: yC("achievements:claimAll", {
            count: nC.toLocaleString(vC.code)
          })
        }), pC.failed && (0, kC.jsx)("span", {
          className: gC,
          children: yC("achievements:claimFailed")
        })]
      })
    }
  },
  45294: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      h: () => MC
    });
    zC(45210);
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1644),
      kC = zC(42800),
      GC = zC(45206),
      vC = zC(42824),
      pC = zC(45299),
      nC = zC(1449);

    function MC() {
      const {
        t: CC
      } = (0, gC.D)();
      return (0, nC.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: CC("achievements:unverifiedHint"),
        children: CC("achievements:unverified")
      })
    }

    function NC(CC) {
      let {
        snapshot: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, gC.D)(), wC = IC.code, yC = (0, pC.g)(FC);
      return (0, nC.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, nC.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === yC.length ? zC("achievements:creatorGamesEmpty") : zC((0, vC.T)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), yC.map((CC => (0, nC.jsxs)("section", {
          className: cC()("AchievementCreatorGame", {
            Current: CC.current
          }),
          children: [(0, nC.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, nC.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: CC.name
            }), (0, nC.jsx)(MC, {}), (0, nC.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === CC.total ? zC("achievements:creatorUnlockedCount", {
                count: CC.unlocked.toLocaleString(wC)
              }) : zC("achievements:unlockedCount", {
                unlocked: CC.unlocked.toLocaleString(wC),
                total: CC.total.toLocaleString(wC)
              })
            })]
          }), CC.achievements.map((CC => (0, nC.jsx)(tC, {
            view: CC
          }, CC.key)))]
        }, CC.scope)))]
      })
    }
    const iC = (0, IC.memo)((function(CC) {
      let {
        snapshot: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)();
      return 0 === (0, pC.g)(FC).length ? null : (0, nC.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, nC.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: zC("achievements:creatorGames")
        }), (0, nC.jsx)(NC, {
          snapshot: FC
        })]
      })
    }));

    function tC(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, gC.D)(), wC = null === FC.unlockedAt;
      return (0, nC.jsxs)(yC.d, {
        level: 2,
        surface: wC ? "panel" : "card",
        className: cC()("AchievementRow", {
          Locked: wC
        }),
        children: [(0, nC.jsx)(kC.b, {
          className: "AchievementRowIcon",
          scope: FC.scope,
          id: FC.id,
          locked: wC
        }), (0, nC.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nC.jsx)("span", {
            className: "AchievementRowTitle",
            children: FC.title
          }), (0, nC.jsx)("span", {
            className: "AchievementRowDescription",
            children: FC.description
          }), (0, nC.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [FC.progress && (0, nC.jsx)(GC.b, {
              value: FC.progress.value,
              target: FC.progress.target
            }), null !== FC.unlockedAt && (0, nC.jsx)("span", {
              children: zC("achievements:unlockedOn", {
                date: (0, vC.e)(IC.code, FC.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45263: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(42367),
      gC = zC(1598),
      yC = zC(1918),
      kC = zC(42824),
      GC = zC(1449);

    function vC(CC) {
      let {
        level: FC,
        totalXp: zC,
        wide: IC = !1
      } = CC;
      const {
        t: vC,
        selectedLanguage: pC
      } = (0, gC.D)();
      if (!cC.b) return null;
      const nC = pC.code,
        MC = (0, kC.S)(vC, nC, FC);
      let NC;
      return IC ? NC = MC : void 0 !== zC && (NC = vC("achievements:xp", {
        xp: zC.toLocaleString(nC)
      })), (0, GC.jsxs)("div", {
        className: wC()("AchievementLevelChip", {
          Wide: IC
        }),
        title: MC,
        children: [(0, GC.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, cC.f)(FC.level)
          },
          children: [(0, GC.jsx)(yC.d, {
            name: "trophy"
          }), vC("achievements:accountLevel", {
            level: FC.level.toLocaleString(nC)
          })]
        }), (IC || void 0 !== NC) && (0, GC.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [IC && (0, GC.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, GC.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * FC.xpIntoLevel / FC.xpForNextLevel + "%"
              }
            })
          }), void 0 !== NC && (0, GC.jsx)("span", {
            className: "AchievementLevelChipText",
            children: NC
          })]
        })]
      })
    }
  },
  45266: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC
    });
    const IC = 64;
    var wC = zC(2052),
      cC = zC(1479),
      gC = zC(5406),
      yC = zC(42835);
    async function kC(CC) {
      const FC = await cC.userContextManager.getCurrentUserContext(),
        zC = [];
      try {
        for (let cC = 0; cC < CC.length; cC += IC) {
          const yC = {
              achKeys: CC.slice(cC, cC + IC)
            },
            kC = await wC.d.makeSocialApiRequest("/social/claim-achievements", FC, yC, {
              retries: 0
            });
          if (zC.push(...kC.achClaimed), kC.achPass) {
            const {
              achPassSeasonId: CC,
              achPassXp: zC,
              achPassGainedXp: IC
            } = kC.achPass;
            gC.c.noteClaimedXp(FC, CC, zC, IC)
          }
        }
      } finally {
        (0, yC.invalidatePlayerAchievements)()
      }
      return zC
    }
  },
  45271: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC,
      g: () => vC
    });
    var IC = zC(81),
      wC = zC(2052),
      cC = zC(1479),
      gC = zC(42835);
    let yC = 0;
    const kC = new Set;

    function GC(CC) {
      yC = CC;
      for (const FC of kC) FC()
    }

    function vC() {
      const [CC, FC] = (0, IC.useState)(yC > 0);
      return (0, IC.useEffect)((() => {
        const CC = () => {
          FC(yC > 0)
        };
        return CC(), kC.add(CC), () => {
          kC.delete(CC)
        }
      }), []), CC
    }
    async function pC(CC) {
      GC(yC + 1);
      try {
        const FC = {
            achKeys: [...CC]
          },
          zC = await wC.d.makeSocialApiRequest("/social/set-achievement-showcase", await cC.userContextManager.getCurrentUserContext(), FC, {
            retries: 0
          });
        return (0, gC.invalidatePlayerAchievements)(), zC.achShowcase
      } finally {
        GC(yC - 1)
      }
    }
  },
  45299: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      g: () => cC
    });
    var IC = zC(5296);

    function wC(CC, FC) {
      let zC = 0;
      for (const cC in CC.unlocks) {
        var wC;
        (null === (wC = (0, IC.h)(cC)) || void 0 === wC ? void 0 : wC.scope) === FC && zC++
      }
      return zC
    }

    function cC(CC) {
      const {
        creatorSet: FC
      } = CC, zC = [];
      if (FC) {
        const {
          scope: cC,
          name: gC
        } = FC.game, yC = FC.achievements.map((FC => {
          const zC = (0, IC.e)(cC, FC.id),
            wC = Object.hasOwn(CC.unlocks, zC) ? CC.unlocks[zC] : null,
            gC = Object.hasOwn(CC.counters, zC) ? CC.counters[zC] : 0;
          return {
            key: zC,
            scope: cC,
            id: FC.id,
            title: FC.title,
            description: FC.description,
            unlockedAt: wC,
            progress: null === wC && void 0 !== FC.target ? {
              value: Math.min(gC, FC.target),
              target: FC.target
            } : null
          }
        }));
        zC.push({
          scope: cC,
          name: gC,
          current: !0,
          unlocked: wC(CC, cC),
          total: yC.length,
          achievements: [...yC.filter((CC => null !== CC.unlockedAt)), ...yC.filter((CC => null === CC.unlockedAt))]
        })
      }
      for (const IC of CC.creatorGames) IC.scope !== (null === FC || void 0 === FC ? void 0 : FC.game.scope) && zC.push({
        scope: IC.scope,
        name: IC.name,
        current: !1,
        unlocked: wC(CC, IC.scope),
        total: null,
        achievements: []
      });
      return zC
    }

    function gC(CC, FC) {
      const zC = (0, IC.h)(FC);
      if (!zC || !(0, IC.g)(zC.scope)) return null;
      const [wC] = cC(CC), gC = null !== wC && void 0 !== wC && wC.current && wC.scope === zC.scope ? wC.achievements.find((CC => CC.key === FC)) : void 0;
      return gC ? {
        ...gC,
        gameName: wC.name
      } : null
    }
  },
  45292: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC,
      g: () => GC
    });
    var IC = zC(81),
      wC = zC(2052),
      cC = zC(1473);
    const gC = 6e4;
    let yC = null;

    function kC(CC, FC) {
      var zC;
      if ((null === (zC = yC) || void 0 === zC ? void 0 : zC.userContext) === CC && FC - yC.requestedAtMs < gC) return yC.response;
      const IC = wC.d.makeSocialApiRequest("/social/get-friends-achievements", CC, {}),
        cC = {
          userContext: CC,
          response: IC,
          requestedAtMs: FC
        };
      return yC = cC, IC.catch((() => {
        yC === cC && (yC = null)
      })), IC
    }

    function GC() {
      const {
        userContext: CC,
        isUserContextUpdating: FC
      } = (0, cC.d)(), [zC, wC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (FC) return;
        let zC = !0;
        return wC(null), kC(CC, Date.now()).then((CC => {
          zC && null !== CC.achHeld && wC(CC)
        })).catch((CC => {
          console.error("Failed to load friends' achievements", CC)
        })), () => {
          zC = !1
        }
      }), [FC, CC]), zC
    }
    let vC = null;

    function pC(CC, FC) {
      if (vC) return vC(FC);
      const zC = {
        achKey: FC
      };
      return wC.d.makeSocialApiRequest("/social/get-achievement-friends", CC, zC).then((CC => CC.achFriends))
    }
  },
  45268: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      g: () => pC,
      i: () => nC
    });
    var IC = zC(81),
      wC = zC(42808),
      cC = zC(45162),
      gC = zC(45266),
      yC = zC(45271),
      kC = zC(45231),
      GC = zC(45273);
    const vC = {
        saveShowcase: yC.e,
        claim: gC.c
      },
      pC = {
        achAll: !0
      };

    function nC(CC, FC) {
      const [zC, wC] = (0, IC.useState)(null), cC = (0, IC.useRef)(CC);
      (0, IC.useEffect)((() => {
        cC.current = CC
      }), [CC]);
      const gC = (0, GC.d)(),
        yC = (0, IC.useMemo)((() => {
          var FC;
          if (null === CC || void 0 === CC || !CC.achView || !CC.achAll) return null;
          const IC = (null === zC || void 0 === zC ? void 0 : zC.over) === CC ? zC : null,
            wC = null === (FC = CC.achOwnClaimable) || void 0 === FC ? void 0 : FC.filter((CC => !(null !== IC && void 0 !== IC && IC.claimed.includes(CC))));
          let cC;
          if (wC && CC.achOwnAll) cC = MC(CC, CC.achOwnAll, wC, gC);
          else {
            const FC = (0, kC.e)(CC.achView, CC.achAll, CC.achReleasedScopes);
            cC = wC ? NC(FC, wC, gC) : FC
          }
          return null !== IC && void 0 !== IC && IC.showcase ? {
            ...cC,
            showcase: IC.showcase
          } : cC
        }), [CC, zC, gC]);
      if (!FC) return {
        snapshot: yC,
        saveShowcase: null,
        claims: null
      };
      const vC = CC => {
          const FC = cC.current;
          FC && wC((zC => CC((null === zC || void 0 === zC ? void 0 : zC.over) === FC ? zC : {
            over: FC,
            showcase: null,
            claimed: []
          })))
        },
        pC = async CC => {
          if (CC.length > 0) {
            const zC = await FC.claim(CC);
            vC((CC => ({
              ...CC,
              claimed: [...CC.claimed, ...zC]
            })))
          }
        };
      return {
        snapshot: yC,
        saveShowcase: async CC => {
          const zC = await FC.saveShowcase(CC);
          vC((CC => ({
            ...CC,
            showcase: zC
          })))
        },
        claims: {
          claim: pC,
          claimAll: () => {
            var CC;
            return pC(null !== (CC = null === yC || void 0 === yC ? void 0 : yC.claimable) && void 0 !== CC ? CC : [])
          }
        }
      }
    }

    function MC(CC, FC, zC, IC) {
      var gC;
      const yC = {
        ...FC.achClaims
      };
      for (const wC of Object.keys(FC.achUnlocks)) Object.hasOwn(yC, wC) || zC.includes(wC) || (yC[wC] = 0);
      return (0, cC.d)({
        hasRecord: (null !== (gC = CC.achView.achXp) && void 0 !== gC ? gC : 0) > 0 || Object.keys(FC.achUnlocks).length > 0,
        releasedScopes: CC.achReleasedScopes,
        scopes: [],
        rewardScopes: [],
        unlocks: FC.achUnlocks,
        claims: yC,
        counters: FC.achCounters,
        showcase: CC.achView.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: {}
      }, wC.e, IC)
    }

    function NC(CC, FC, zC) {
      const IC = {
        ...CC.claims
      };
      for (const wC of FC) delete IC[wC];
      const cC = FC.filter((CC => wC.e.givesClaimAt(CC, zC))),
        gC = cC.filter((CC => wC.e.isClaimableIn(CC, [])));
      return {
        ...CC,
        hasRecord: CC.xp > 0 || Object.keys(CC.unlocks).length > 0,
        claims: IC,
        unclaimed: cC,
        claimable: gC
      }
    }
  },
  45273: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(81),
      wC = zC(45204),
      cC = zC(5401);

    function gC() {
      const [CC, FC] = (0, IC.useState)(cC.y);
      return (0, IC.useEffect)((() => (0, wC.b)((() => {
        FC((0, cC.y)())
      }))), []), CC
    }
  },
  45281: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(81);

    function wC(CC, FC) {
      if (FC) return CC.length - 1;
      const zC = CC.findLastIndex((CC => CC <= 1));
      return Math.max(0, zC)
    }

    function cC(CC) {
      let {
        pages: FC,
        bodyRef: zC,
        innerRef: cC,
        tabsRef: gC,
        mountedCount: yC,
        lastMounted: kC,
        placeFocused: GC
      } = CC;
      const vC = (0, IC.useRef)(new Map),
        [pC, nC] = (0, IC.useState)(null),
        MC = (0, IC.useRef)(pC),
        NC = (0, IC.useRef)(0),
        [iC, tC] = (0, IC.useState)(FC[0]),
        JC = null !== pC && void 0 !== pC ? pC : FC.includes(iC) ? iC : FC[0],
        fC = (0, IC.useRef)(GC);
      fC.current = GC;
      const UC = CC => {
          MC.current = CC, nC(CC)
        },
        SC = CC => {
          var FC;
          const IC = zC.current,
            wC = vC.current.get(CC);
          void 0 !== wC && (!0 !== (null === (FC = fC.current) || void 0 === FC ? void 0 : FC.call(fC, wC)) && (null === wC.previousElementSibling ? IC.scrollTop = 0 : wC.scrollIntoView({
            block: "start"
          })), NC.current = IC.scrollTop)
        },
        PC = () => {
          null !== MC.current && SC(MC.current)
        },
        WC = () => {
          const CC = zC.current,
            IC = CC.getBoundingClientRect().top,
            cC = FC.map((CC => {
              var FC, zC;
              return (null !== (FC = null === (zC = vC.current.get(CC)) || void 0 === zC ? void 0 : zC.getBoundingClientRect().top) && void 0 !== FC ? FC : 1 / 0) - IC
            })),
            gC = null === kC && CC.scrollTop + CC.clientHeight >= CC.scrollHeight - 1;
          tC(FC[wC(cC, gC)])
        },
        VC = () => {
          null !== MC.current && (UC(null), WC())
        };
      (0, IC.useLayoutEffect)((() => {
        null === MC.current || FC.includes(MC.current) || VC()
      })), (0, IC.useLayoutEffect)((() => {
        const CC = MC.current;
        null !== CC && (null === kC || FC.indexOf(kC) < FC.indexOf(CC)) && SC(CC)
      }), [yC]), (0, IC.useEffect)((() => {
        const CC = new ResizeObserver(PC);
        return CC.observe(zC.current), CC.observe(cC.current), () => {
          CC.disconnect()
        }
      }), []);
      const aC = (0, IC.useRef)(new Map);
      return {
        lit: JC,
        held: pC,
        jumpTo: CC => {
          UC(CC), SC(CC)
        },
        placeHeld: PC,
        sectionRef: CC => {
          let FC = aC.current.get(CC);
          return void 0 === FC && (FC = FC => {
            FC ? vC.current.set(CC, FC) : vC.current.delete(CC)
          }, aC.current.set(CC, FC)), FC
        },
        scrollerProps: {
          onScroll: () => {
            null === MC.current ? WC() : Math.abs(zC.current.scrollTop - NC.current) > 1 && VC()
          },
          onClick: CC => {
            var FC;
            null !== (FC = gC.current) && void 0 !== FC && FC.contains(CC.target) || VC()
          },
          onFocus: CC => {
            var FC;
            const zC = null === MC.current ? null : vC.current.get(MC.current);
            !zC || zC.contains(CC.target) || null !== (FC = gC.current) && void 0 !== FC && FC.contains(CC.target) || VC()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);