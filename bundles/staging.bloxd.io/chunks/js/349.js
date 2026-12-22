export const id = 349;
export const ids = [349];
export const modules = {
  44604: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => hL
    });
    var EF = yF(70),
      VF = yF(87),
      UF = yF(1302),
      ZF = yF.n(UF),
      pF = yF(4427),
      uF = yF(42081),
      HF = yF(1469),
      NF = yF(39078),
      rF = yF(7046),
      AF = yF(44607),
      CF = yF(44553),
      JF = yF(1936),
      GF = yF(1803),
      eF = yF(1824),
      bF = yF(44611),
      vF = yF(44543),
      QF = yF(681),
      MF = yF(144);
    const wF = 5;

    function aF(FF, LF) {
      return null !== LF && FF.achName.toLowerCase() === LF.toLowerCase()
    }
    var RF = yF(5555),
      qF = yF(4892),
      gF = yF(1374),
      fF = yF(2194),
      tF = yF(44617),
      XF = yF(1343);

    function kF(FF) {
      let {
        friends: LF,
        achievementKey: yF,
        companion: VF
      } = FF;
      const {
        t: UF,
        selectedLanguage: pF
      } = (0, HF.H)(), {
        userContext: uF
      } = (0, gF.e)(), [NF, rF] = (0, EF.useState)(null), [AF, CF] = (0, EF.useState)(null), JF = (0, EF.useRef)(!0);
      (0, EF.useEffect)((() => (JF.current = !0, () => {
        JF.current = !1
      })), []);
      const GF = function(FF, LF, yF) {
        const EF = (0, MF.b)(FF.achHeld, LF);
        if (!EF) return null;
        const VF = EF.achNamed.map((LF => FF.achFriends[LF]));
        null !== EF.achWith && (VF.push(FF.achFriends[EF.achWith]), VF.sort(((FF, LF) => FF.achName.localeCompare(LF.achName))));
        const UF = FF => aF(FF, yF),
          ZF = VF.some(UF),
          pF = ZF ? EF.achCount - 1 : EF.achCount;
        return 0 === pF ? null : {
          count: pF,
          named: VF.filter((FF => !UF(FF))).slice(0, wF),
          others: ZF
        }
      }(LF, yF, VF);
      if (!GF) return null;
      const bF = (null === NF || void 0 === NF ? void 0 : NF.key) === yF ? function(FF, LF) {
          return FF.filter((FF => !aF(FF, LF)))
        }(NF.friends, VF) : null,
        vF = bF && bF.length > 0 ? bF : null,
        QF = null !== vF && void 0 !== vF ? vF : GF.named,
        RF = vF ? 0 : GF.count - GF.named.length,
        qF = vF ? vF.length : GF.count;
      return (0, XF.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, XF.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, XF.jsx)(eF.b, {
            name: "user-group"
          }), PF(UF, qF.toLocaleString(pF.code), 1 === qF, GF.others)]
        }), QF.length > 0 && (0, XF.jsxs)("span", {
          className: ZF()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== vF
          }),
          children: [QF.map((FF => (0, XF.jsx)(nF, {
            friend: FF
          }, FF.achName))), RF > 0 && (0, XF.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: AF === yF,
            onClick: () => {
              if (AF === yF) return;
              const FF = yF;
              CF(FF), (0, tF.b)(uF, FF).then((LF => {
                JF.current && LF && LF.length > 0 && rF({
                  key: FF,
                  friends: LF
                })
              })).catch((FF => {
                console.error("Failed to load an achievement's friends", FF), JF.current && fF.g.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                JF.current && CF((LF => LF === FF ? null : LF))
              }))
            },
            children: UF("achievements:friendsMore", {
              count: RF.toLocaleString(pF.code)
            })
          })]
        })]
      })
    }

    function PF(FF, LF, yF, EF) {
      return EF ? yF ? FF("achievements:otherFriendsHaveOne") : FF("achievements:otherFriendsHaveMany", {
        count: LF
      }) : yF ? FF("achievements:friendsHaveOne") : FF("achievements:friendsHaveMany", {
        count: LF
      })
    }

    function nF(FF) {
      let {
        friend: LF
      } = FF;
      const yF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => () => {
        qF.e.release(yF)
      }), []), (0, XF.jsx)("button", {
        ref: yF,
        type: "button",
        className: "AchievementFriendName",
        [qF.f]: !0,
        onClick: () => {
          const FF = (0, RF.d)(LF.achName);
          qF.e.toggle(yF, {
            playerSocialPreview: null !== FF && void 0 !== FF ? FF : IF(LF),
            isFriend: !0,
            showLocation: void 0 !== FF,
            anchor: yF.current
          })
        },
        children: LF.achName
      })
    }

    function IF(FF) {
      return {
        isError: !1,
        name: FF.achName,
        urlId: FF.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: QF.b,
        location: {
          status: "offline"
        }
      }
    }
    var DF = yF(42043),
      WF = yF(44548),
      KF = yF(44593),
      cF = yF(44533),
      mF = yF(44568),
      hF = yF(42075),
      zF = yF(1546);

    function BF(FF) {
      let {
        badge: LF,
        snapshot: yF,
        context: VF,
        shownKey: UF,
        onShowTier: pF,
        onClose: uF,
        nowMs: NF
      } = FF;
      const {
        t: AF,
        selectedLanguage: GF
      } = (0, HF.H)(), QF = (0, CF.x)(LF, UF), MF = (0, CF.t)(LF, QF), wF = null === QF.unlockedAt, aF = (0, hF.l)(AF, QF), RF = wF ? QF : LF.next, qF = null === RF || null === RF.countsIn || RF.hidden ? null : (0, hF.i)(AF, RF.countsIn, RF.scope, RF.countsInMaxPerMinute), gF = VF.rarities.get(QF.key), fF = wF || QF.toClaim ? (0, hF.R)(AF, GF.code, QF.xp) : null, tF = (0, WF.n)(AF, GF.code, QF, NF), PF = (0, EF.useRef)(null), nF = (0, EF.useRef)(null), {
        after: IF
      } = (0, rF.d)(PF, "y", QF.key), KF = (0, EF.useRef)(!0);
      return (0, EF.useEffect)((() => {
        var FF;
        null === UF || KF.current || (null === (FF = nF.current) || void 0 === FF || FF.focus());
        KF.current = !1
      }), [UF]), (0, XF.jsxs)(zF.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: PF,
        className: ZF()("AchievementCabinetDetail", (0, vF.d)(QF.difficulty), {
          MoreBelow: IF
        }),
        children: [(0, XF.jsx)(JF.I, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: AF("notifications:close"),
          onClick: uF,
          children: (0, XF.jsx)(eF.b, {
            name: "xmark"
          })
        }), (0, XF.jsxs)("div", {
          ref: nF,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, XF.jsx)(DF.c, {
            className: "AchievementCabinetDetailIcon",
            scope: QF.scope,
            id: QF.id,
            locked: wF,
            hidden: QF.hidden
          }), (0, XF.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, XF.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, hF.J)(AF, QF)
            }), (0, XF.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, XF.jsx)("span", {
                children: (0, hF.B)(AF, QF.scope)
              }), QF.tier && (0, XF.jsx)("span", {
                children: (0, hF.D)(AF, QF.tier)
              }), (0, XF.jsx)(vF.b, {
                difficulty: QF.difficulty
              }), null !== fF && (0, XF.jsx)("span", {
                children: fF
              }), QF.toClaim && (0, XF.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: AF("achievements:toClaimTag")
              }), null !== tF && (0, XF.jsx)("span", {
                children: tF
              })]
            })]
          })]
        }), (aF || null !== qF) && (0, XF.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [aF, null !== qF && (0, XF.jsx)(SF, {
            text: qF
          })]
        }), (0, XF.jsx)(oF, {
          view: QF
        }), gF && (0, XF.jsx)(mF.d, {
          rarity: gF
        }), null !== QF.companion && (0, XF.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, XF.jsx)(eF.b, {
            name: "user-group"
          }), AF("achievements:earnedWith", {
            name: QF.companion
          })]
        }), VF.friends && (0, XF.jsx)(kF, {
          friends: VF.friends,
          achievementKey: QF.key,
          companion: QF.companion
        }), (VF.claims || VF.saveShowcase) && (0, XF.jsxs)("div", {
          className: ZF()("AchievementCabinetDetailActions", {
            Hidden: wF
          }),
          children: [VF.claims && (0, XF.jsx)(bF.h, {
            badge: LF,
            claims: VF.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== LF.face.unlockedAt && VF.saveShowcase && (0, XF.jsx)(lF, {
            badge: LF,
            snapshot: yF,
            save: VF.saveShowcase
          })]
        }), MF.length > 0 && (0, XF.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: MF.map((FF => (0, XF.jsx)("li", {
            children: (0, XF.jsx)(sF, {
              view: FF,
              next: FF === LF.next,
              onPick: () => {
                pF(FF.key)
              }
            })
          }, FF.key)))
        })]
      })
    }

    function oF(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, HF.H)();
      return null !== LF.unlockedAt ? (0, XF.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: LF.undated ? yF("achievements:earned") : yF("achievements:unlockedOn", {
          date: (0, hF.c)(EF.code, LF.unlockedAt)
        })
      }) : LF.hidden ? (0, XF.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: yF("achievements:secretProgress")
      }) : LF.progress && (0, XF.jsx)(cF.b, {
        value: LF.progress.value,
        target: LF.progress.target
      })
    }

    function sF(FF) {
      let {
        view: LF,
        next: yF,
        onPick: EF
      } = FF;
      const {
        t: VF,
        selectedLanguage: UF
      } = (0, HF.H)(), pF = null === LF.unlockedAt, uF = pF ? (0, hF.R)(VF, UF.code, LF.xp) : LF.undated ? VF("achievements:earned") : (0, hF.c)(UF.code, LF.unlockedAt);
      return (0, XF.jsxs)("button", {
        type: "button",
        className: ZF()("AchievementCabinetTier", (0, vF.d)(LF.difficulty), {
          Locked: pF,
          Next: yF
        }),
        onClick: EF,
        children: [(0, XF.jsx)(DF.c, {
          scope: LF.scope,
          id: LF.id,
          locked: pF,
          hidden: LF.hidden,
          lockBadge: !1
        }), (0, XF.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, XF.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, XF.jsx)("span", {
              children: (0, hF.J)(VF, LF)
            }), (0, XF.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, XF.jsx)(vF.b, {
                difficulty: LF.difficulty
              }), null !== uF && (0, XF.jsxs)("span", {
                children: [uF, LF.toClaim && (0, XF.jsxs)(XF.Fragment, {
                  children: [" \xb7 ", (0, XF.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: VF("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, XF.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, hF.l)(VF, LF)
          }), yF && (0, XF.jsx)(oF, {
            view: LF
          })]
        })]
      })
    }

    function SF(FF) {
      let {
        text: LF
      } = FF;
      return (0, XF.jsx)(GF.e, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, XF.jsx)("div", {
          className: "CircleInfoTooltip",
          children: LF
        }),
        children: (0, XF.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": LF,
          children: (0, XF.jsx)(eF.b, {
            name: "circle-question"
          })
        })
      })
    }

    function lF(FF) {
      let {
        badge: LF,
        snapshot: yF,
        save: VF
      } = FF;
      const {
        t: UF
      } = (0, HF.H)(), [ZF, pF] = (0, EF.useState)(!1), NF = (0, KF.d)(), [rF, AF] = (0, EF.useState)(null), bF = FF => (0, CF.c)(LF, FF), vF = yF.showcase.some(bF), QF = !vF && yF.showcase.length >= uF.g;
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(GF.e, {
          tooltipInner: UF("achievements:showcaseFull"),
          hideTooltip: !QF,
          children: (0, XF.jsxs)(JF.R, {
            className: "AchievementCabinetDetailAction",
            active: vF,
            disabled: QF || ZF || NF,
            onClick: () => {
              const FF = LF.face.key;
              pF(!0), AF(null), VF(vF ? yF.showcase.filter((FF => !bF(FF))) : [...yF.showcase, FF]).catch((LF => {
                console.warn("Couldn't save the achievement showcase", LF), AF(FF)
              })).finally((() => {
                pF(!1)
              }))
            },
            children: [(0, XF.jsx)(eF.b, {
              name: "star"
            }), UF(vF ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), rF === LF.face.key && (0, XF.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: UF("achievements:showcaseFailed")
        })]
      })
    }
    var OF = yF(439);
    const jF = (0, EF.memo)((function(FF) {
      let {
        badge: LF,
        rarities: yF,
        picked: EF,
        onPick: VF,
        dragProps: UF,
        endsIn: pF = null,
        caption: uF = null
      } = FF;
      const {
        t: NF,
        selectedLanguage: rF
      } = (0, HF.H)(), {
        face: AF
      } = LF, JF = LF.tiers.length > 1, GF = yF.get(AF.key), eF = (0, CF.i)(LF), bF = null !== eF, vF = [(0, hF.J)(NF, AF), ...GF ? [(0, hF.x)(NF, rF.code, GF)] : [], ...bF ? [NF("achievements:toClaimTag")] : [], ...pF ? [(0, hF.p)(NF, rF.code, pF)] : [], ...null !== uF ? [uF] : []].join(" \xb7 ");
      return (0, XF.jsxs)("button", {
        ...UF,
        type: "button",
        className: ZF()("AchievementCabinetBadge", {
          Picked: EF,
          ToClaim: bF
        }),
        "aria-pressed": EF,
        title: vF,
        onClick: FF => {
          VF(LF.key, FF.currentTarget)
        },
        children: [(0, XF.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, XF.jsx)(DF.c, {
            scope: AF.scope,
            id: AF.id,
            locked: null === AF.unlockedAt,
            hidden: AF.hidden,
            lockBadge: !1
          }), eF && (0, XF.jsx)("span", {
            className: ZF()("AchievementCabinetBadgeClaim", {
              Here: eF.here
            })
          }), pF && (0, XF.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, hF.G)(NF, rF.code, pF)
          }), JF && (0, XF.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: LF.tiers.map((FF => (0, XF.jsx)("span", {
              className: ZF()("AchievementCabinetBadgeTier", {
                Earned: null !== FF.unlockedAt,
                ToClaim: FF.toClaim
              })
            }, FF.key)))
          })]
        }), null !== uF && (0, XF.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: uF
        })]
      })
    }), YF);

    function YF(FF, LF) {
      let {
        endsIn: yF = null,
        ...EF
      } = FF, {
        endsIn: VF = null,
        ...UF
      } = LF;
      return (0, OF.dd)(EF, UF) && (0, OF.dd)(yF, VF)
    }
    var xF = yF(44561);

    function TF(FF) {
      let {
        snapshot: LF,
        set: yF,
        badges: EF,
        summary: VF,
        retiresAtMs: UF,
        nowMs: pF,
        rarities: uF,
        picked: NF,
        onPick: rF,
        dragProps: AF,
        sectionRef: CF
      } = FF;
      const {
        t: JF,
        selectedLanguage: GF
      } = (0, HF.H)(), bF = GF.code, vF = (0, xF.s)(LF, yF.scope), QF = null === UF || VF.mastered ? null : (0, WF.d)(UF, pF), MF = JF("achievements:toClaim", {
        count: VF.toClaim.toLocaleString(bF)
      });
      return (0, XF.jsxs)("section", {
        ref: CF,
        className: "AchievementCabinetShelf",
        children: [(0, XF.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [VF.mastered && (0, XF.jsx)(eF.b, {
            name: "crown"
          }), (0, XF.jsx)("span", {
            children: (0, hF.B)(JF, yF.scope)
          }), vF > 0 && (0, XF.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === vF ? JF("achievements:secretsEarnedOne") : JF("achievements:secretsEarnedMany", {
              count: vF.toLocaleString(bF)
            })
          }), QF && (0, XF.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, hF.p)(JF, bF, QF)
          }), (0, XF.jsx)("span", {
            className: ZF()("AchievementCabinetShelfCount", {
              Mastered: VF.mastered
            }),
            children: JF("achievements:unlockedCount", {
              unlocked: VF.unlocked,
              total: VF.total
            })
          }), VF.toClaim > 0 && (0, XF.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: MF,
            "aria-label": MF,
            children: VF.toClaim.toLocaleString(bF)
          })]
        }), (0, XF.jsx)(zF.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: EF.map((FF => {
            const LF = (0, WF.h)(FF, pF);
            return (0, XF.jsx)(jF, {
              badge: FF,
              rarities: uF,
              picked: FF === NF,
              onPick: rF,
              dragProps: AF(FF),
              endsIn: null === LF || LF === UF ? null : (0, WF.d)(LF, pF)
            }, FF.key)
          }))
        })]
      })
    }

    function iF(FF) {
      let {
        groups: LF,
        rarities: yF,
        picked: EF,
        onPick: VF,
        dragProps: UF
      } = FF;
      const {
        t: ZF,
        selectedLanguage: pF
      } = (0, HF.H)();
      return (0, XF.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, XF.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, XF.jsx)("span", {
            children: ZF("achievements:limitedTime")
          })
        }), LF.map((FF => {
          var LF;
          let {
            set: uF,
            badges: HF
          } = FF;
          return (0, XF.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [uF && (0, XF.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, hF.B)(ZF, uF.scope)
            }), (0, XF.jsx)(zF.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: HF.map((FF => {
                const LF = (0, WF.q)(FF.face.definition);
                return (0, XF.jsx)(jF, {
                  badge: FF,
                  rarities: yF,
                  picked: FF === EF,
                  onPick: VF,
                  dragProps: UF(FF),
                  caption: null === LF ? null : (0, hF.e)(pF.code, LF)
                }, FF.key)
              }))
            })]
          }, null !== (LF = null === uF || void 0 === uF ? void 0 : uF.scope) && void 0 !== LF ? LF : "")
        }))]
      })
    }
    var dF = yF(44623),
      FL = yF(39083);

    function LL(FF) {
      let {
        tabs: LF,
        onPick: yF
      } = FF;
      const VF = (0, EF.useRef)(null),
        UF = LF.map((FF => FF.value)).join(),
        {
          before: pF,
          after: uF
        } = (0, rF.d)(VF, "x", UF),
        HF = (FF, LF) => {
          const yF = VF.current,
            EF = FF * yF.clientWidth * .75,
            UF = (0, rF.b)(yF, "x", yF.scrollLeft + EF),
            ZF = FF < 0 ? yF.firstElementChild : yF.lastElementChild;
          (FF < 0 ? !UF.before : !UF.after) && ZF instanceof HTMLElement && document.activeElement === LF && LF.matches(":focus-visible") && ZF.focus({
            preventScroll: !0
          }), yF.scrollBy({
            left: EF,
            behavior: "smooth"
          })
        };
      return (0, XF.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [pF && (0, XF.jsx)(yL, {
          direction: -1,
          onClick: HF
        }), (0, XF.jsx)("div", {
          ref: VF,
          className: ZF()("AchievementSetPicker", {
            FadeBefore: pF,
            FadeAfter: uF
          }),
          children: LF.map((FF => (0, XF.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: JF._,
            onClick: () => {
              yF(FF.value)
            },
            children: [(0, XF.jsx)(FL.c, {
              icon: FF.icon
            }), FF.label]
          }, FF.value)))
        }), uF && (0, XF.jsx)(yL, {
          direction: 1,
          onClick: HF
        })]
      })
    }

    function yL(FF) {
      let {
        direction: LF,
        onClick: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)();
      return (0, XF.jsx)("button", {
        type: "button",
        className: ZF()("AchievementSetPickerArrow", LF < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": EF(LF < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: FF => {
          yF(LF, FF.currentTarget)
        },
        children: (0, XF.jsx)(eF.b, {
          name: LF < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var EL = yF(44630);
    const VL = "Held";

    function UL(FF) {
      return FF.classList.contains(VL)
    }

    function ZL(FF) {
      FF.classList.remove(VL), FF.style.flexBasis = ""
    }

    function pL(FF, LF, yF) {
      const EF = function(FF, LF, yF) {
        const EF = FF.scrollHeight - LF.offsetHeight - yF;
        return FF.scrollTop + FF.clientHeight - EF
      }(FF, LF, yF);
      return EF <= 0 ? null : Math.max(0, Math.ceil(EF - yF))
    }

    function uL(FF, LF) {
      null !== LF ? (FF.classList.add(VL), FF.style.flexBasis = `${LF}px`) : ZL(FF)
    }

    function HL(FF, LF, yF) {
      if (!UL(LF)) return;
      const EF = pL(FF, LF, yF);
      (null === EF || EF < LF.offsetHeight) && uL(LF, EF)
    }

    function NL(FF, LF, yF) {
      const VF = (0, EF.useRef)(null),
        UF = (0, EF.useCallback)((() => parseFloat(getComputedStyle(LF.current).rowGap) || 0), [LF]),
        ZF = (0, EF.useCallback)((() => {
          var LF, yF, EF;
          LF = FF.current, yF = VF.current, EF = UF(), yF.offsetHeight > 0 && uL(yF, pL(LF, yF, EF))
        }), [FF, UF]),
        pF = (0, EF.useCallback)((() => {
          ZL(VF.current)
        }), []),
        uF = (0, EF.useCallback)((() => {
          UL(VF.current) && HL(FF.current, VF.current, UF())
        }), [FF, UF]);
      return (0, EF.useEffect)((() => {
        const EF = FF.current,
          ZF = LF.current;
        if (null === EF || null === ZF) return;
        let pF = 0;
        const uF = new ResizeObserver((() => {
          cancelAnimationFrame(pF), pF = requestAnimationFrame((() => {
            const FF = VF.current;
            null !== FF && UL(FF) && (window.matchMedia(yF).matches ? HL(EF, FF, UF()) : ZL(FF))
          }))
        }));
        return uF.observe(EF), uF.observe(ZF), () => {
          uF.disconnect(), cancelAnimationFrame(pF)
        }
      }), [FF, LF, yF, UF]), {
        spaceRef: VF,
        closing: ZF,
        release: pF,
        onShelvesScroll: uF
      }
    }

    function rL(FF, LF, yF) {
      const EF = [...FF];
      return yF < EF.length ? [EF[LF], EF[yF]] = [EF[yF], EF[LF]] : EF.push(...EF.splice(LF, 1)), EF
    }

    function AL(FF, LF, yF) {
      let EF;
      if ("shelf" === LF.from) {
        if (null === LF.badge.face.unlockedAt || "off" === yF) return null;
        EF = function(FF, LF, yF) {
          const EF = FF.findIndex((FF => (0, CF.c)(LF, FF))),
            VF = [...FF];
          return -1 !== EF ? (VF[EF] = LF.face.key, rL(VF, EF, yF)) : (yF < VF.length ? VF[yF] = LF.face.key : VF.push(LF.face.key), VF)
        }(FF, LF.badge, yF)
      } else {
        if (LF.index < 0 || LF.index >= FF.length) return null;
        const {
          index: VF
        } = LF;
        EF = "off" === yF ? FF.filter(((FF, LF) => LF !== VF)) : rL(FF, VF, yF)
      }
      return EF.length === FF.length && EF.every(((LF, yF) => LF === FF[yF])) || EF.length > uF.g ? null : EF
    }
    const CL = 400,
      JL = 8,
      GL = 24,
      eL = 48,
      bL = .84,
      vL = 50,
      QL = "data-achievement-drop",
      ML = {
        phase: "idle"
      },
      wL = {
        type: "none"
      };

    function aL(FF, LF) {
      return {
        state: FF,
        effect: LF
      }
    }

    function RL(FF) {
      return aL(ML, "dragging" === FF.phase ? {
        type: "cancel"
      } : "pending" === FF.phase ? {
        type: "release"
      } : wL)
    }

    function qL(FF, LF, yF) {
      return Math.hypot(LF - FF.startX, yF - FF.startY) > JL
    }

    function gL(FF) {
      return String(FF)
    }
    var fL = yF(12980);
    const tL = 600,
      XL = 150;

    function kL(FF, LF) {
      var yF, EF, VF;
      return "off" === (VF = null === (yF = document.elementFromPoint(FF, LF)) || void 0 === yF || null === (EF = yF.closest(`[${QL}]`)) || void 0 === EF ? void 0 : EF.getAttribute(QL)) || "row" === VF ? VF : null !== VF && void 0 !== VF && /^\d+$/.test(VF) ? Number(VF) : null
    }

    function PL(FF) {
      const LF = new AbortController;
      window.addEventListener("click", (yF => {
        yF.target instanceof Node && FF.contains(yF.target) && (yF.preventDefault(), yF.stopPropagation()), LF.abort()
      }), {
        capture: !0,
        signal: LF.signal
      }), setTimeout((() => {
        LF.abort()
      }), tL)
    }

    function nL(FF, LF, yF, EF, VF, UF, ZF) {
      let pF, uF = ML,
        HF = 0,
        NF = 0,
        rF = null,
        AF = {
          x: FF.clientX,
          y: FF.clientY
        },
        CF = !1,
        JF = !1;
      const GF = new AbortController,
        eF = FF.target instanceof Node && FF.target !== LF ? FF.target : null;
      null === eF || void 0 === eF || eF.addEventListener("touchmove", VF, {
        passive: !1,
        signal: GF.signal
      });
      const bF = () => {
          if (null === rF) return null;
          const FF = (LF = AF.x, yF = AF.y, EF = rF.height, {
            x: LF,
            y: yF - GL - EF / 2
          });
          var LF, yF, EF;
          rF.moveTo(FF.x, FF.y);
          const VF = kL(FF.x, FF.y);
          return JF = "number" === typeof VF || "row" === VF, "row" === VF ? null : VF
        },
        vF = (FF, LF) => {
          AF = {
            x: FF,
            y: LF
          }, UF().over(yF, bF())
        },
        QF = FF => {
          const LF = FF - NF;
          if (NF = FF, HF = requestAnimationFrame(QF), null === EF || !CF || JF) return;
          const yF = EF.getBoundingClientRect(),
            VF = EF.scrollTop;
          EF.scrollTop += function(FF, LF, yF, EF) {
            const VF = Math.min(eL, (yF - LF) / 3);
            if (VF <= 0) return 0;
            const UF = FF < LF + VF ? -(LF + VF - FF) : FF > yF - VF ? FF - (yF - VF) : 0;
            if (0 === UF) return 0;
            const ZF = Math.ceil(bL * Math.min(EF, vL) * Math.min(1, Math.abs(UF) / VF));
            return Math.sign(UF) * ZF
          }(AF.y, yF.top, yF.bottom, LF), EF.scrollTop !== VF && vF(AF.x, AF.y)
        },
        MF = FF => {
          var yF;
          clearTimeout(pF), cancelAnimationFrame(HF), GF.abort(), null === (yF = rF) || void 0 === yF || yF.remove(), rF = null, FF && PL(LF), ZF()
        },
        wF = FF => {
          switch (FF.type) {
            case "none":
              return;
            case "wait":
              return void(pF = setTimeout((() => {
                aF({
                  type: "hold"
                })
              }), CL));
            case "release":
              return void MF(!1);
            case "pickUp":
              return fL.g.play("badgePickedUp"), rF = function(FF) {
                var LF, yF;
                const EF = null !== (LF = FF.querySelector(".AchievementIcon")) && void 0 !== LF ? LF : FF,
                  VF = document.createElement("div");
                VF.className = "AchievementShowcaseTouchDragBadge", VF.style.fontSize = getComputedStyle(FF).fontSize, VF.append(EF.cloneNode(!0)), (null !== (yF = FF.closest(".AchievementCabinetView")) && void 0 !== yF ? yF : document.body).append(VF);
                const UF = VF.getBoundingClientRect();
                return {
                  height: UF.height,
                  moveTo: (FF, LF) => {
                    VF.style.transform = `translate(${FF-UF.left-UF.width/2}px, ${LF-UF.top-UF.height/2}px)`
                  },
                  remove: () => {
                    VF.remove()
                  }
                }
              }(LF), UF().pickUp(yF), vF(FF.x, FF.y), void(HF = requestAnimationFrame((FF => {
                NF = FF, QF(FF)
              })));
            case "drag":
              return CF = FF.moved, void vF(FF.x, FF.y);
            case "drop": {
              AF = {
                x: FF.x,
                y: FF.y
              };
              const LF = bF();
              return MF(!0), void UF().drop(yF, LF)
            }
            case "cancel":
              return MF(!0), void UF().cancel();
            case "tap":
              return MF(!1), UF().cancel(), LF.click(), void PL(LF)
          }
        },
        aF = FF => {
          const LF = function(FF, LF) {
            switch (LF.type) {
              case "press": {
                if ("idle" !== FF.phase) return aL(FF, wL);
                const {
                  pointerId: yF,
                  x: EF,
                  y: VF
                } = LF;
                return aL({
                  phase: "pending",
                  pointerId: yF,
                  startX: EF,
                  startY: VF,
                  x: EF,
                  y: VF
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === FF.phase || LF.pointerId === FF.pointerId ? aL(FF, wL) : RL(FF);
              case "move": {
                if ("idle" === FF.phase || LF.pointerId !== FF.pointerId) return aL(FF, wL);
                const {
                  x: yF,
                  y: EF
                } = LF;
                if ("pending" === FF.phase) return qL(FF, yF, EF) ? RL(FF) : aL({
                  ...FF,
                  x: yF,
                  y: EF
                }, wL);
                const VF = FF.moved || qL(FF, yF, EF);
                return aL({
                  ...FF,
                  moved: VF
                }, {
                  type: "drag",
                  x: yF,
                  y: EF,
                  moved: VF
                })
              }
              case "hold":
                return "pending" !== FF.phase ? aL(FF, wL) : aL({
                  phase: "dragging",
                  pointerId: FF.pointerId,
                  startX: FF.startX,
                  startY: FF.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: FF.x,
                  y: FF.y
                });
              case "up":
                return "idle" === FF.phase || LF.pointerId !== FF.pointerId ? aL(FF, wL) : "pending" === FF.phase ? aL(ML, {
                  type: "release"
                }) : aL(ML, FF.moved || qL(FF, LF.x, LF.y) ? {
                  type: "drop",
                  x: LF.x,
                  y: LF.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === FF.phase || void 0 !== LF.pointerId && LF.pointerId !== FF.pointerId ? aL(FF, wL) : RL(FF)
            }
          }(uF, FF);
          uF = LF.state, wF(LF.effect)
        },
        {
          signal: RF
        } = GF;
      return window.addEventListener("pointerdown", (FF => {
        aF({
          type: "pointerDown",
          pointerId: FF.pointerId
        })
      }), {
        capture: !0,
        signal: RF
      }), window.addEventListener("pointermove", (FF => {
        aF({
          type: "move",
          pointerId: FF.pointerId,
          x: FF.clientX,
          y: FF.clientY
        })
      }), {
        signal: RF
      }), window.addEventListener("pointerup", (FF => {
        aF({
          type: "up",
          pointerId: FF.pointerId,
          x: FF.clientX,
          y: FF.clientY
        })
      }), {
        signal: RF
      }), window.addEventListener("pointercancel", (FF => {
        aF({
          type: "cancel",
          pointerId: FF.pointerId
        })
      }), {
        signal: RF
      }), window.addEventListener("contextmenu", (FF => {
        FF.preventDefault()
      }), {
        capture: !0,
        signal: RF
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && aF({
          type: "cancel"
        })
      }), {
        signal: RF
      }), window.addEventListener("blur", (() => {
        aF({
          type: "cancel"
        })
      }), {
        signal: RF
      }), aF({
        type: "press",
        pointerId: FF.pointerId,
        x: FF.clientX,
        y: FF.clientY
      }), {
        dispatch: aF,
        dragging: () => "dragging" === uF.phase
      }
    }

    function IL(FF, LF, yF) {
      const [VF, UF] = (0, EF.useState)(null), [ZF, pF] = (0, EF.useState)(null), [uF, HF] = (0, EF.useState)((() => window.matchMedia("(pointer: fine)").matches)), NF = (0, EF.useRef)(void 0), rF = (0, EF.useCallback)((() => {
        clearTimeout(NF.current), UF(null), pF(null)
      }), []), AF = function(FF, LF) {
        const yF = (0, EF.useRef)(LF);
        yF.current = LF;
        const VF = (0, EF.useRef)(null),
          UF = (0, EF.useCallback)((() => {
            var FF;
            null === (FF = VF.current) || void 0 === FF || FF.dispatch({
              type: "cancel"
            })
          }), []);
        (0, EF.useEffect)((() => UF), [UF]);
        const ZF = (0, EF.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, EF.useEffect)((() => {
          const LF = FF.current;
          if (null === LF) return;
          const yF = new AbortController,
            {
              signal: EF
            } = yF;
          return LF.addEventListener("scroll", (() => {
            ZF.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: EF
          }), LF.addEventListener("pointercancel", (() => {
            ZF.current.swiped = !0
          }), {
            signal: EF
          }), window.addEventListener("pointerup", (() => {
            ZF.current.swiped = !1
          }), {
            signal: EF
          }), () => {
            yF.abort()
          }
        }), [FF]);
        const pF = (0, EF.useCallback)((FF => {
            var LF;
            null !== (LF = VF.current) && void 0 !== LF && LF.dragging() && FF.cancelable && FF.preventDefault()
          }), []),
          uF = (0, EF.useCallback)((FF => {
            null === FF || void 0 === FF || FF.addEventListener("touchmove", pF, {
              passive: !1
            })
          }), [pF]);
        return {
          press: (0, EF.useCallback)(((LF, EF, UF) => {
            if (!LF.isPrimary || null !== VF.current) return;
            if (ZF.current.swiped && performance.now() - ZF.current.lastScrollAt < XL) return;
            const uF = nL(LF, EF, UF, FF.current, pF, (() => yF.current), (() => {
              VF.current === uF && (VF.current = null)
            }));
            VF.current = uF
          }), [FF, pF]),
          cancel: UF,
          scrollBlocker: uF
        }
      }(yF, {
        pickUp: UF,
        over: (LF, yF) => {
          pF(null !== yF && null !== AL(FF, LF, yF) ? yF : null)
        },
        drop: (yF, EF) => {
          const VF = null === EF ? null : AL(FF, yF, EF);
          rF(), null !== VF && (null === LF || void 0 === LF || LF(VF))
        },
        cancel: rF
      }), CF = FF.join("\n"), {
        cancel: JF
      } = AF;
      (0, EF.useEffect)((() => {
        JF(), clearTimeout(NF.current), UF(null), pF(null)
      }), [CF, JF]);
      const GF = LF => null === VF ? null : AL(FF, VF, LF),
        eF = FF => ({
          [QL]: gL(FF),
          onDragOver: LF => {
            LF.currentTarget.contains(LF.target) && (LF.stopPropagation(), null !== GF(FF) ? (LF.preventDefault(), LF.dataTransfer.dropEffect = "move", pF(FF)) : pF(null))
          },
          onDragLeave: LF => {
            (function(FF) {
              const {
                relatedTarget: LF,
                currentTarget: yF,
                clientX: EF,
                clientY: VF
              } = FF;
              if (LF instanceof Node) return !yF.contains(LF);
              const UF = yF.getBoundingClientRect();
              return EF < UF.left || EF >= UF.right || VF < UF.top || VF >= UF.bottom
            })(LF) && pF((LF => LF === FF ? null : LF))
          },
          onDrop: yF => {
            yF.preventDefault(), yF.stopPropagation();
            const EF = GF(FF);
            rF(), null !== EF && (null === LF || void 0 === LF || LF(EF))
          }
        }),
        {
          press: bF,
          scrollBlocker: vF
        } = AF,
        QF = (0, EF.useCallback)((FF => ({
          ref: vF,
          draggable: uF,
          onPointerDown: LF => {
            HF("mouse" === LF.pointerType), "mouse" !== LF.pointerType && bF(LF.nativeEvent, LF.currentTarget, FF)
          },
          onDragStart: LF => {
            ! function(FF) {
              FF.dataTransfer.effectAllowed = "move", FF.dataTransfer.setData("text/plain", "")
            }(LF), clearTimeout(NF.current), NF.current = setTimeout((() => {
              UF(FF)
            }))
          },
          onDragEnd: rF
        })), [vF, uF, bF, rF]),
        MF = (0, EF.useMemo)((() => {
          const FF = new WeakMap;
          return LF => {
            let yF = FF.get(LF);
            return void 0 === yF && (yF = QF({
              from: "shelf",
              badge: LF
            }), FF.set(LF, yF)), yF
          }
        }), [QF]);
      return {
        shelfBadge: FF => null !== LF && null !== FF.face.unlockedAt ? MF(FF) : void 0,
        slot: (FF, yF) => ({
          props: null === LF ? {} : {
            ...yF ? QF({
              from: "showcase",
              index: FF
            }) : {},
            ...eF(FF)
          },
          dragged: "showcase" === (null === VF || void 0 === VF ? void 0 : VF.from) && VF.index === FF,
          target: null !== GF(FF),
          over: ZF === FF
        }),
        row: () => null === LF ? {} : {
          [QL]: gL("row"),
          onDragOver: FF => {
            FF.stopPropagation(), pF(null)
          },
          onDrop: FF => {
            FF.stopPropagation()
          }
        },
        off: () => null === LF ? {} : eF("off")
      }
    }
    const DL = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      WL = .6,
      KL = 120,
      cL = "creatorGames";

    function mL(FF, LF) {
      return LF.offsetHeight + (parseFloat(getComputedStyle(FF).rowGap) || 0)
    }

    function hL(FF) {
      let {
        snapshot: LF,
        context: yF,
        openOnKey: UF = null,
        tabsInMenuBar: JF
      } = FF;
      const {
        t: GF
      } = (0, HF.H)(), [eF, bF] = (0, EF.useState)(null), vF = (0, EF.useRef)(null), QF = (0, EF.useRef)(null), MF = (0, EF.useRef)(null), wF = (0, EF.useRef)(null), aF = (0, EF.useRef)(null), RF = (0, EF.useRef)(null), qF = (0, WF.x)(LF.shown.sets), gF = (0, EF.useMemo)((() => (0, CF.l)(LF, qF)), [LF, qF]), fF = gF.map((FF => FF.scope)).join(), tF = void 0 === LF.otherPlayer || null !== yF.saveShowcase, kF = function(FF, LF) {
        const [yF, VF] = (0, EF.useState)(null), UF = LF && !1 !== yF, {
          cabinet: ZF,
          column: pF,
          showcase: uF,
          shelves: HF
        } = FF;
        (0, EF.useLayoutEffect)((() => {
          const FF = ZF.current,
            LF = pF.current,
            yF = uF.current;
          if (null === FF || null === LF || null === yF) return;
          const EF = () => {
            const EF = window.matchMedia(DL).matches ? FF.clientHeight * WL : 0;
            VF(LF.clientHeight - EF - mL(LF, yF) >= KL)
          };
          EF();
          const UF = new ResizeObserver(EF);
          return UF.observe(LF), UF.observe(yF), () => {
            UF.disconnect()
          }
        }), [ZF, pF, uF, UF]);
        const NF = (0, EF.useRef)(null);
        return (0, EF.useLayoutEffect)((() => {
          if (null === yF) return;
          const FF = NF.current;
          if (NF.current = UF, !1 !== FF || !UF) return;
          const LF = pF.current,
            EF = uF.current,
            VF = HF.current,
            ZF = null === VF || void 0 === VF ? void 0 : VF.querySelector(".AchievementCabinetBadge.Picked");
          if (LF && EF && VF && ZF) {
            const FF = ZF.getBoundingClientRect(),
              yF = VF.getBoundingClientRect().top - FF.top;
            yF > 0 && yF < mL(LF, EF) + FF.height && (VF.scrollTop -= yF)
          }
        }), [pF, uF, HF, UF, yF]), UF
      }({
        cabinet: aF,
        column: MF,
        showcase: wF,
        shelves: vF
      }, tF && LF.showcase.length > 0), PF = (0, EF.useMemo)((() => (0, WF.l)(LF, qF)), [LF, qF]), {
        after: nF
      } = (0, rF.d)(vF, "y", `${fF}|${kF}|${PF.length>0}`), {
        saveShowcase: IF
      } = yF, cF = (0, KF.d)(), mF = IL(LF.showcase, IF && !cF ? FF => {
        IF(FF).catch((FF => {
          console.warn("Couldn't save the achievement showcase", FF)
        }))
      } : null, vF), zF = (0, EF.useMemo)((() => gF.map((FF => ({
        set: FF,
        badges: (0, CF.w)(LF, FF, qF),
        summary: (0, xF.v)(LF, FF, qF),
        retiresAtMs: (0, WF.u)(FF)
      })))), [LF, gF, qF]), oF = (0, EF.useMemo)((() => [...zF, ...PF].flatMap((FF => FF.badges))), [zF, PF]), [sF] = (0, EF.useState)((() => null !== UF && (0, CF.f)(oF, UF) ? UF : null)), [SF, lF] = (0, EF.useState)((() => {
        const FF = null === sF ? null : (0, CF.f)(oF, sF);
        return null === sF || null === FF || FF.face.key === sF ? null : {
          badgeKey: FF.key,
          tierKey: sF
        }
      })), [OF, jF] = (0, EF.useState)(null !== sF), [YF, FL] = (0, EF.useState)((() => ({
        withRecord: LF.hasRecord,
        key: null !== sF && void 0 !== sF ? sF : (0, CF.q)(LF, zF[0].badges)
      })));
      !YF.withRecord && LF.hasRecord && FL({
        withRecord: !0,
        key: null !== sF && void 0 !== sF ? sF : (0, CF.q)(LF, zF[0].badges)
      }), (0, EF.useEffect)((() => {
        if (null === sF) return;
        const FF = requestAnimationFrame((() => {
          var FF;
          const LF = null === (FF = vF.current) || void 0 === FF ? void 0 : FF.querySelector(".AchievementCabinetBadge.Picked");
          null === LF || void 0 === LF || LF.scrollIntoView({
            block: window.matchMedia(DL).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(FF)
        }
      }), []);
      const yL = NL(vF, QF, DL),
        VL = yL.release,
        UL = null !== eF && void 0 !== eF ? eF : YF.key,
        ZL = null === UL ? null : (0, CF.f)(oF, UL),
        pL = (0, EF.useCallback)(((FF, LF) => {
          VL(), bF(FF), lF(null), jF(!0), null !== LF && window.matchMedia(DL).matches && requestAnimationFrame((() => {
            LF.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [VL]),
        uL = zF.map((FF => {
          let {
            set: LF,
            summary: yF
          } = FF;
          return {
            value: LF.scope,
            icon: yF.mastered ? "crown" : LF.scope === pF.pb ? "user" : "gamepad",
            label: (0, hF.B)(GF, LF.scope)
          }
        }));
      (0, EL.h)(LF).length > 0 && uL.push({
        value: cL,
        icon: "hammer",
        label: GF("achievements:creatorGames")
      });
      const HL = (0, AF.b)({
          pages: uL.map((FF => FF.value)),
          bodyRef: vF,
          innerRef: QF,
          tabsRef: RF,
          mountedCount: uL.length,
          lastMounted: null
        }),
        rL = FF => {
          if (FF !== cL) {
            var LF, yF;
            const EF = zF.find((LF => LF.set.scope === FF)).badges,
              VF = null !== (LF = (0, CF.p)(EF)) && void 0 !== LF ? LF : null === (yF = EF[0]) || void 0 === yF ? void 0 : yF.key;
            VF && (bF(VF), lF(null))
          }
          VL(), (0, VF.flushSync)((() => {
            jF(!1)
          })), HL.jumpTo(FF)
        },
        AL = tF && (0, XF.jsxs)("div", {
          ...mF.row(),
          ref: wF,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: uF.g
          }, ((FF, yF) => {
            const EF = yF < LF.showcase.length ? (0, xF.h)(LF, LF.showcase[yF]) : null,
              VF = mF.slot(yF, null !== EF),
              UF = {
                ...VF.props,
                className: ZF()("AchievementCabinetShowcaseSlot", {
                  Dragged: VF.dragged,
                  DropTarget: VF.target,
                  DropOver: VF.over
                })
              };
            return EF ? (0, XF.jsx)("button", {
              ...UF,
              type: "button",
              onClick: FF => {
                pL(EF.key, kF ? null : FF.currentTarget)
              },
              children: (0, XF.jsx)(DF.c, {
                scope: EF.scope,
                id: EF.id,
                locked: !1
              })
            }, yF) : (0, XF.jsx)("span", {
              ...UF
            }, yF)
          })), (0, XF.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: GF("achievements:showcaseLabel")
          })]
        });
      return (0, XF.jsxs)("div", {
        ref: aF,
        className: ZF()("AchievementCabinetView", {
          SheetOpen: OF && null !== ZL
        }),
        children: [!JF && (0, XF.jsx)(LL, {
          tabs: uL,
          onPick: rL
        }), (0, XF.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, XF.jsxs)("div", {
            ...mF.off(),
            ref: MF,
            className: "AchievementCabinetShelvesColumn",
            children: [kF && AL, (0, XF.jsx)("div", {
              ...HL.scrollerProps,
              onScroll: () => {
                yL.onShelvesScroll(), HL.scrollerProps.onScroll()
              },
              ref: vF,
              className: ZF()("AchievementCabinetShelves", {
                MoreBelow: nF
              }),
              children: (0, XF.jsxs)("div", {
                ref: QF,
                className: "AchievementCabinetShelvesInner",
                children: [JF && (0, XF.jsx)(NF.b, {
                  tabs: uL,
                  value: HL.lit,
                  ariaLabel: GF("achievements:tab"),
                  reselectable: !0,
                  onChange: rL,
                  rowRef: RF
                }), !kF && AL, zF.map((FF => {
                  let {
                    set: EF,
                    badges: VF,
                    summary: UF,
                    retiresAtMs: ZF
                  } = FF;
                  return (0, XF.jsx)(TF, {
                    snapshot: LF,
                    set: EF,
                    badges: VF,
                    summary: UF,
                    retiresAtMs: ZF,
                    nowMs: qF,
                    rarities: yF.rarities,
                    picked: ZL,
                    onPick: pL,
                    dragProps: mF.shelfBadge,
                    sectionRef: HL.sectionRef(EF.scope)
                  }, EF.scope)
                })), PF.length > 0 && (0, XF.jsx)(iF, {
                  groups: PF,
                  rarities: yF.rarities,
                  picked: ZL,
                  onPick: pL,
                  dragProps: mF.shelfBadge
                }), (0, XF.jsx)("div", {
                  ref: HL.sectionRef(cL),
                  children: (0, XF.jsx)(dF.e, {
                    snapshot: LF
                  })
                }), (0, XF.jsx)("div", {
                  ref: yL.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), ZL && (0, XF.jsx)(BF, {
            badge: ZL,
            snapshot: LF,
            context: yF,
            shownKey: (null === SF || void 0 === SF ? void 0 : SF.badgeKey) === ZL.key ? SF.tierKey : null,
            onShowTier: FF => {
              lF({
                badgeKey: ZL.key,
                tierKey: FF
              })
            },
            onClose: () => {
              yL.closing(), jF(!1)
            },
            nowMs: qF
          }, ZL.key)]
        })]
      })
    }
  },
  44611: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      h: () => NF,
      k: () => HF
    });
    var EF = yF(70),
      VF = yF(1469),
      UF = yF(1936),
      ZF = yF(44553),
      pF = yF(42075),
      uF = yF(1343);

    function HF(FF) {
      const [LF, yF] = (0, EF.useState)(null), [VF, UF] = (0, EF.useState)(null);
      return {
        claiming: LF === FF,
        failed: VF === FF,
        send: LF => {
          yF(FF), UF(null), LF().catch((LF => {
            console.warn("Couldn't claim achievements", LF), UF(FF)
          })).finally((() => {
            yF((LF => LF === FF ? null : LF))
          }))
        }
      }
    }

    function NF(FF) {
      let {
        badge: LF,
        claims: yF,
        className: EF,
        failedClassName: NF
      } = FF;
      const {
        t: rF,
        selectedLanguage: AF
      } = (0, VF.H)(), CF = HF(LF.key), JF = (0, ZF.i)(LF);
      return JF ? JF.here ? (0, uF.jsxs)(uF.Fragment, {
        children: [(0, uF.jsx)(UF.i, {
          className: EF,
          disabled: CF.claiming,
          onClick: () => {
            CF.send((() => yF.claim(JF.keys)))
          },
          children: [rF("achievements:claim"), ...(0, pF.N)(rF, AF.code, JF.xp, JF.rewards)].join(" \xb7 ")
        }), CF.failed && (0, uF.jsx)("span", {
          className: NF,
          children: rF("achievements:claimFailed")
        })]
      }) : (0, uF.jsx)(UF.i, {
        className: EF,
        disabled: !0,
        children: rF("achievements:claimIn", {
          game: (0, pF.B)(rF, LF.face.scope)
        })
      }) : null
    }

    function rF(FF) {
      let {
        snapshot: LF,
        claims: yF,
        className: EF,
        failedClassName: ZF
      } = FF;
      const {
        t: pF,
        selectedLanguage: NF
      } = (0, VF.H)(), rF = HF("all"), AF = LF.claimable.length;
      return 0 === AF ? null : (0, uF.jsxs)(uF.Fragment, {
        children: [(0, uF.jsx)(UF.i, {
          className: EF,
          disabled: rF.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(AF)
          },
          onClick: () => {
            rF.send(yF.claimAll)
          },
          children: pF("achievements:claimAll", {
            count: AF.toLocaleString(NF.code)
          })
        }), rF.failed && (0, uF.jsx)("span", {
          className: ZF,
          children: pF("achievements:claimFailed")
        })]
      })
    }
  },
  44623: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => GF,
      f: () => CF
    });
    yF(44541);
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1546),
      uF = yF(42043),
      HF = yF(44533),
      NF = yF(42075),
      rF = yF(44630),
      AF = yF(1343);

    function CF() {
      const {
        t: FF
      } = (0, ZF.H)();
      return (0, AF.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: FF("achievements:unverifiedHint"),
        children: FF("achievements:unverified")
      })
    }

    function JF(FF) {
      let {
        snapshot: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, ZF.H)(), VF = EF.code, pF = (0, rF.h)(LF);
      return (0, AF.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AF.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === pF.length ? yF("achievements:creatorGamesEmpty") : yF((0, NF._)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), pF.map((FF => (0, AF.jsxs)("section", {
          className: UF()("AchievementCreatorGame", {
            Current: FF.current
          }),
          children: [(0, AF.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AF.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: FF.name
            }), (0, AF.jsx)(CF, {}), (0, AF.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === FF.total ? yF("achievements:creatorUnlockedCount", {
                count: FF.unlocked.toLocaleString(VF)
              }) : yF("achievements:unlockedCount", {
                unlocked: FF.unlocked.toLocaleString(VF),
                total: FF.total.toLocaleString(VF)
              })
            })]
          }), FF.achievements.map((FF => (0, AF.jsx)(eF, {
            view: FF
          }, FF.key)))]
        }, FF.scope)))]
      })
    }
    const GF = (0, EF.memo)((function(FF) {
      let {
        snapshot: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)();
      return 0 === (0, rF.h)(LF).length ? null : (0, AF.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AF.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: yF("achievements:creatorGames")
        }), (0, AF.jsx)(JF, {
          snapshot: LF
        })]
      })
    }));

    function eF(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, ZF.H)(), VF = null === LF.unlockedAt;
      return (0, AF.jsxs)(pF.d, {
        level: 2,
        surface: VF ? "panel" : "card",
        className: UF()("AchievementRow", {
          Locked: VF
        }),
        children: [(0, AF.jsx)(uF.c, {
          className: "AchievementRowIcon",
          scope: LF.scope,
          id: LF.id,
          locked: VF
        }), (0, AF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AF.jsx)("span", {
            className: "AchievementRowTitle",
            children: LF.title
          }), (0, AF.jsx)("span", {
            className: "AchievementRowDescription",
            children: LF.description
          }), (0, AF.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [LF.progress && (0, AF.jsx)(HF.b, {
              value: LF.progress.value,
              target: LF.progress.target
            }), null !== LF.unlockedAt && (0, AF.jsx)("span", {
              children: yF("achievements:unlockedOn", {
                date: (0, NF.c)(EF.code, LF.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44580: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(41653),
      ZF = yF(1469),
      pF = yF(1824),
      uF = yF(42075),
      HF = yF(1343);

    function NF(FF) {
      let {
        level: LF,
        totalXp: yF,
        wide: EF = !1
      } = FF;
      const {
        t: NF,
        selectedLanguage: rF
      } = (0, ZF.H)();
      if (!UF.c) return null;
      const AF = rF.code,
        CF = (0, uF.Y)(NF, AF, LF);
      let JF;
      return EF ? JF = CF : void 0 !== yF && (JF = NF("achievements:xp", {
        xp: yF.toLocaleString(AF)
      })), (0, HF.jsxs)("div", {
        className: VF()("AchievementLevelChip", {
          Wide: EF
        }),
        title: CF,
        children: [(0, HF.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, UF.f)(LF.level)
          },
          children: [(0, HF.jsx)(pF.b, {
            name: "trophy"
          }), NF("achievements:accountLevel", {
            level: LF.level.toLocaleString(AF)
          })]
        }), (EF || void 0 !== JF) && (0, HF.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [EF && (0, HF.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, HF.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * LF.xpIntoLevel / LF.xpForNextLevel + "%"
              }
            })
          }), void 0 !== JF && (0, HF.jsx)("span", {
            className: "AchievementLevelChipText",
            children: JF
          })]
        })]
      })
    }
  },
  44583: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF
    });
    const EF = 64;
    var VF = yF(1984),
      UF = yF(1379),
      ZF = yF(5356),
      pF = yF(42083);
    async function uF(FF) {
      const LF = await UF.userContextManager.getCurrentUserContext(),
        yF = [];
      try {
        for (let UF = 0; UF < FF.length; UF += EF) {
          const pF = {
              achKeys: FF.slice(UF, UF + EF)
            },
            uF = await VF.b.makeSocialApiRequest("/social/claim-achievements", LF, pF, {
              retries: 0
            });
          if (yF.push(...uF.achClaimed), uF.achPass) {
            const {
              achPassSeasonId: FF,
              achPassXp: yF,
              achPassGainedXp: EF
            } = uF.achPass;
            ZF.d.noteClaimedXp(LF, FF, yF, EF)
          }
        }
      } finally {
        (0, pF.invalidatePlayerAchievements)()
      }
      return yF
    }
  },
  44593: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      d: () => NF
    });
    var EF = yF(70),
      VF = yF(1984),
      UF = yF(1379),
      ZF = yF(42083);
    let pF = 0;
    const uF = new Set;

    function HF(FF) {
      pF = FF;
      for (const LF of uF) LF()
    }

    function NF() {
      const [FF, LF] = (0, EF.useState)(pF > 0);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          LF(pF > 0)
        };
        return FF(), uF.add(FF), () => {
          uF.delete(FF)
        }
      }), []), FF
    }
    async function rF(FF) {
      HF(pF + 1);
      try {
        const LF = {
            achKeys: [...FF]
          },
          yF = await VF.b.makeSocialApiRequest("/social/set-achievement-showcase", await UF.userContextManager.getCurrentUserContext(), LF, {
            retries: 0
          });
        return (0, ZF.invalidatePlayerAchievements)(), yF.achShowcase
      } finally {
        HF(pF - 1)
      }
    }
  },
  44630: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => UF
    });
    var EF = yF(4422);

    function VF(FF, LF) {
      let yF = 0;
      for (const UF in FF.unlocks) {
        var VF;
        (null === (VF = (0, EF.h)(UF)) || void 0 === VF ? void 0 : VF.scope) === LF && yF++
      }
      return yF
    }

    function UF(FF) {
      const {
        creatorSet: LF
      } = FF, yF = [];
      if (LF) {
        const {
          scope: UF,
          name: ZF
        } = LF.game, pF = LF.achievements.map((LF => {
          const yF = (0, EF.d)(UF, LF.id),
            VF = Object.hasOwn(FF.unlocks, yF) ? FF.unlocks[yF] : null,
            ZF = Object.hasOwn(FF.counters, yF) ? FF.counters[yF] : 0;
          return {
            key: yF,
            scope: UF,
            id: LF.id,
            title: LF.title,
            description: LF.description,
            unlockedAt: VF,
            progress: null === VF && void 0 !== LF.target ? {
              value: Math.min(ZF, LF.target),
              target: LF.target
            } : null
          }
        }));
        yF.push({
          scope: UF,
          name: ZF,
          current: !0,
          unlocked: VF(FF, UF),
          total: pF.length,
          achievements: [...pF.filter((FF => null !== FF.unlockedAt)), ...pF.filter((FF => null === FF.unlockedAt))]
        })
      }
      for (const EF of FF.creatorGames) EF.scope !== (null === LF || void 0 === LF ? void 0 : LF.game.scope) && yF.push({
        scope: EF.scope,
        name: EF.name,
        current: !1,
        unlocked: VF(FF, EF.scope),
        total: null,
        achievements: []
      });
      return yF
    }

    function ZF(FF, LF) {
      const yF = (0, EF.h)(LF);
      if (!yF || !(0, EF.e)(yF.scope)) return null;
      const [VF] = UF(FF), ZF = null !== VF && void 0 !== VF && VF.current && VF.scope === yF.scope ? VF.achievements.find((FF => FF.key === LF)) : void 0;
      return ZF ? {
        ...ZF,
        gameName: VF.name
      } : null
    }
  },
  44617: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      e: () => uF
    });
    var EF = yF(70),
      VF = yF(1984),
      UF = yF(1374);
    const ZF = 6e4;
    let pF = null;

    function uF() {
      const {
        userContext: FF,
        isUserContextUpdating: LF
      } = (0, UF.e)(), [yF, uF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        if (LF) return;
        let yF = !0;
        return uF(null),
          function(FF, LF) {
            var yF;
            if ((null === (yF = pF) || void 0 === yF ? void 0 : yF.userContext) === FF && LF - pF.requestedAtMs < ZF) return pF.response;
            const EF = VF.b.makeSocialApiRequest("/social/get-friends-achievements", FF, {}),
              UF = {
                userContext: FF,
                response: EF,
                requestedAtMs: LF
              };
            return pF = UF, EF.catch((() => {
              pF === UF && (pF = null)
            })), EF
          }(FF, Date.now()).then((FF => {
            yF && null !== FF.achHeld && uF(FF)
          })).catch((FF => {
            console.error("Failed to load friends' achievements", FF)
          })), () => {
            yF = !1
          }
      }), [LF, FF]), yF
    }
    let HF = null;

    function NF(FF, LF) {
      if (HF) return HF(LF);
      const yF = {
        achKey: LF
      };
      return VF.b.makeSocialApiRequest("/social/get-achievement-friends", FF, yF).then((FF => FF.achFriends))
    }
  },
  44585: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      h: () => rF,
      j: () => AF
    });
    var EF = yF(70),
      VF = yF(42056),
      UF = yF(44490),
      ZF = yF(44583),
      pF = yF(44593),
      uF = yF(44561),
      HF = yF(44595);
    const NF = {
        saveShowcase: pF.b,
        claim: ZF.c
      },
      rF = {
        achAll: !0
      };

    function AF(FF, LF) {
      const [yF, ZF] = (0, EF.useState)(null), pF = (0, EF.useRef)(FF);
      (0, EF.useEffect)((() => {
        pF.current = FF
      }), [FF]);
      const NF = (0, HF.b)(),
        rF = (0, EF.useMemo)((() => {
          var LF;
          if (null === FF || void 0 === FF || !FF.achView || !FF.achAll) return null;
          const EF = (null === yF || void 0 === yF ? void 0 : yF.over) === FF ? yF : null,
            ZF = null === (LF = FF.achOwnClaimable) || void 0 === LF ? void 0 : LF.filter((FF => !(null !== EF && void 0 !== EF && EF.claimed.includes(FF))));
          let pF;
          if (ZF && FF.achOwnAll) pF = function(FF, LF, yF, EF) {
            var ZF;
            const pF = {
              ...LF.achClaims
            };
            for (const VF of Object.keys(LF.achUnlocks)) Object.hasOwn(pF, VF) || yF.includes(VF) || (pF[VF] = 0);
            return (0, UF.e)({
              hasRecord: (null !== (ZF = FF.achView.achXp) && void 0 !== ZF ? ZF : 0) > 0 || Object.keys(LF.achUnlocks).length > 0,
              releasedScopes: FF.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: LF.achUnlocks,
              claims: pF,
              counters: LF.achCounters,
              showcase: FF.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, VF.d, EF)
          }(FF, FF.achOwnAll, ZF, NF);
          else {
            const LF = (0, uF.b)(FF.achView, FF.achAll, FF.achReleasedScopes);
            pF = ZF ? function(FF, LF, yF) {
              const EF = {
                ...FF.claims
              };
              for (const VF of LF) delete EF[VF];
              const UF = LF.filter((FF => VF.d.givesClaimAt(FF, yF))),
                ZF = UF.filter((FF => VF.d.isClaimableIn(FF, [])));
              return {
                ...FF,
                hasRecord: FF.xp > 0 || Object.keys(FF.unlocks).length > 0,
                claims: EF,
                unclaimed: UF,
                claimable: ZF
              }
            }(LF, ZF, NF) : LF
          }
          return null !== EF && void 0 !== EF && EF.showcase ? {
            ...pF,
            showcase: EF.showcase
          } : pF
        }), [FF, yF, NF]);
      if (!LF) return {
        snapshot: rF,
        saveShowcase: null,
        claims: null
      };
      const AF = FF => {
          const LF = pF.current;
          LF && ZF((yF => FF((null === yF || void 0 === yF ? void 0 : yF.over) === LF ? yF : {
            over: LF,
            showcase: null,
            claimed: []
          })))
        },
        CF = async FF => {
          if (FF.length > 0) {
            const yF = await LF.claim(FF);
            AF((FF => ({
              ...FF,
              claimed: [...FF.claimed, ...yF]
            })))
          }
        };
      return {
        snapshot: rF,
        saveShowcase: async FF => {
          const yF = await LF.saveShowcase(FF);
          AF((FF => ({
            ...FF,
            showcase: yF
          })))
        },
        claims: {
          claim: CF,
          claimAll: () => {
            var FF;
            return CF(null !== (FF = null === rF || void 0 === rF ? void 0 : rF.claimable) && void 0 !== FF ? FF : [])
          }
        }
      }
    }
  },
  44595: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF
    });
    var EF = yF(70),
      VF = yF(44524),
      UF = yF(5131);

    function ZF() {
      const [FF, LF] = (0, EF.useState)(UF.C);
      return (0, EF.useEffect)((() => (0, VF.e)((() => {
        LF((0, UF.C)())
      }))), []), FF
    }
  },
  44607: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(70);

    function VF(FF) {
      let {
        pages: LF,
        bodyRef: yF,
        innerRef: VF,
        tabsRef: UF,
        mountedCount: ZF,
        lastMounted: pF,
        placeFocused: uF
      } = FF;
      const HF = (0, EF.useRef)(new Map),
        [NF, rF] = (0, EF.useState)(null),
        AF = (0, EF.useRef)(NF),
        CF = (0, EF.useRef)(0),
        [JF, GF] = (0, EF.useState)(LF[0]),
        eF = null !== NF && void 0 !== NF ? NF : LF.includes(JF) ? JF : LF[0],
        bF = (0, EF.useRef)(uF);
      bF.current = uF;
      const vF = FF => {
          AF.current = FF, rF(FF)
        },
        QF = FF => {
          var LF;
          const EF = yF.current,
            VF = HF.current.get(FF);
          void 0 !== VF && (!0 !== (null === (LF = bF.current) || void 0 === LF ? void 0 : LF.call(bF, VF)) && (null === VF.previousElementSibling ? EF.scrollTop = 0 : VF.scrollIntoView({
            block: "start"
          })), CF.current = EF.scrollTop)
        },
        MF = () => {
          null !== AF.current && QF(AF.current)
        },
        wF = () => {
          const FF = yF.current,
            EF = FF.getBoundingClientRect().top,
            VF = LF.map((FF => {
              var LF, yF;
              return (null !== (LF = null === (yF = HF.current.get(FF)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().top) && void 0 !== LF ? LF : 1 / 0) - EF
            })),
            UF = null === pF && FF.scrollTop + FF.clientHeight >= FF.scrollHeight - 1;
          GF(LF[function(FF, LF) {
            if (LF) return FF.length - 1;
            const yF = FF.findLastIndex((FF => FF <= 1));
            return Math.max(0, yF)
          }(VF, UF)])
        },
        aF = () => {
          null !== AF.current && (vF(null), wF())
        };
      (0, EF.useLayoutEffect)((() => {
        null === AF.current || LF.includes(AF.current) || aF()
      })), (0, EF.useLayoutEffect)((() => {
        const FF = AF.current;
        null !== FF && (null === pF || LF.indexOf(pF) < LF.indexOf(FF)) && QF(FF)
      }), [ZF]), (0, EF.useEffect)((() => {
        const FF = new ResizeObserver(MF);
        return FF.observe(yF.current), FF.observe(VF.current), () => {
          FF.disconnect()
        }
      }), []);
      const RF = (0, EF.useRef)(new Map);
      return {
        lit: eF,
        held: NF,
        jumpTo: FF => {
          vF(FF), QF(FF)
        },
        placeHeld: MF,
        sectionRef: FF => {
          let LF = RF.current.get(FF);
          return void 0 === LF && (LF = LF => {
            LF ? HF.current.set(FF, LF) : HF.current.delete(FF)
          }, RF.current.set(FF, LF)), LF
        },
        scrollerProps: {
          onScroll: () => {
            null === AF.current ? wF() : Math.abs(yF.current.scrollTop - CF.current) > 1 && aF()
          },
          onClick: FF => {
            var LF;
            null !== (LF = UF.current) && void 0 !== LF && LF.contains(FF.target) || aF()
          },
          onFocus: FF => {
            var LF;
            const yF = null === AF.current ? null : HF.current.get(AF.current);
            !yF || yF.contains(FF.target) || null !== (LF = UF.current) && void 0 !== LF && LF.contains(FF.target) || aF()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);