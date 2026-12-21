export const id = 344;
export const ids = [344];
export const modules = {
  44070: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => Nm
    });
    var uE = XE(86),
      OE = XE(105),
      pE = XE(1392),
      lE = XE.n(pE),
      UE = XE(4444),
      DE = XE(41570),
      qE = XE(1530),
      CE = XE(38594),
      IE = XE(7071),
      cE = XE(44073),
      LE = XE(44026),
      ME = XE(1991),
      eE = XE(1865),
      AE = XE(1897),
      PE = XE(44075),
      oE = XE(44011),
      JE = XE(735),
      TE = XE(170);
    const yE = 5;

    function bE(EE, mE) {
      return null !== mE && EE.achName.toLowerCase() === mE.toLowerCase()
    }
    var HE = XE(5513),
      hE = XE(4920),
      jE = XE(1441),
      zE = XE(2219),
      QE = XE(44082),
      SE = XE(1412);

    function iE(EE) {
      let {
        friends: mE,
        achievementKey: XE,
        companion: OE
      } = EE;
      const {
        t: pE,
        selectedLanguage: UE
      } = (0, qE.F)(), {
        userContext: DE
      } = (0, jE.d)(), [CE, IE] = (0, uE.useState)(null), [cE, LE] = (0, uE.useState)(null), ME = (0, uE.useRef)(!0);
      (0, uE.useEffect)((() => (ME.current = !0, () => {
        ME.current = !1
      })), []);
      const eE = function(EE, mE, XE) {
        const uE = (0, TE.e)(EE.achHeld, mE);
        if (!uE) return null;
        const OE = uE.achNamed.map((mE => EE.achFriends[mE]));
        null !== uE.achWith && (OE.push(EE.achFriends[uE.achWith]), OE.sort(((EE, mE) => EE.achName.localeCompare(mE.achName))));
        const pE = EE => bE(EE, XE),
          lE = OE.some(pE),
          UE = lE ? uE.achCount - 1 : uE.achCount;
        return 0 === UE ? null : {
          count: UE,
          named: OE.filter((EE => !pE(EE))).slice(0, yE),
          others: lE
        }
      }(mE, XE, OE);
      if (!eE) return null;
      const PE = (null === CE || void 0 === CE ? void 0 : CE.key) === XE ? function(EE, mE) {
          return EE.filter((EE => !bE(EE, mE)))
        }(CE.friends, OE) : null,
        oE = PE && PE.length > 0 ? PE : null,
        JE = null !== oE && void 0 !== oE ? oE : eE.named,
        HE = oE ? 0 : eE.count - eE.named.length,
        hE = oE ? oE.length : eE.count;
      return (0, SE.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, SE.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, SE.jsx)(AE.d, {
            name: "user-group"
          }), sE(pE, hE.toLocaleString(UE.code), 1 === hE, eE.others)]
        }), JE.length > 0 && (0, SE.jsxs)("span", {
          className: lE()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== oE
          }),
          children: [JE.map((EE => (0, SE.jsx)(RE, {
            friend: EE
          }, EE.achName))), HE > 0 && (0, SE.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: cE === XE,
            onClick: () => {
              if (cE === XE) return;
              const EE = XE;
              LE(EE), (0, QE.b)(DE, EE).then((mE => {
                ME.current && mE && mE.length > 0 && IE({
                  key: EE,
                  friends: mE
                })
              })).catch((EE => {
                console.error("Failed to load an achievement's friends", EE), ME.current && zE.g.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                ME.current && LE((mE => mE === EE ? null : mE))
              }))
            },
            children: pE("achievements:friendsMore", {
              count: HE.toLocaleString(UE.code)
            })
          })]
        })]
      })
    }

    function sE(EE, mE, XE, uE) {
      return uE ? XE ? EE("achievements:otherFriendsHaveOne") : EE("achievements:otherFriendsHaveMany", {
        count: mE
      }) : XE ? EE("achievements:friendsHaveOne") : EE("achievements:friendsHaveMany", {
        count: mE
      })
    }

    function RE(EE) {
      let {
        friend: mE
      } = EE;
      const XE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => () => {
        hE.d.release(XE)
      }), []), (0, SE.jsx)("button", {
        ref: XE,
        type: "button",
        className: "AchievementFriendName",
        [hE.h]: !0,
        onClick: () => {
          const EE = (0, HE.c)(mE.achName);
          hE.d.toggle(XE, {
            playerSocialPreview: null !== EE && void 0 !== EE ? EE : BE(mE),
            isFriend: !0,
            showLocation: void 0 !== EE,
            anchor: XE.current
          })
        },
        children: mE.achName
      })
    }

    function BE(EE) {
      return {
        isError: !1,
        name: EE.achName,
        urlId: EE.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: JE.e,
        location: {
          status: "offline"
        }
      }
    }
    var fE = XE(41536),
      KE = XE(44017),
      gE = XE(44059),
      WE = XE(44002),
      xE = XE(44034),
      NE = XE(41565),
      FE = XE(1607);

    function wE(EE) {
      let {
        badge: mE,
        snapshot: XE,
        context: OE,
        shownKey: pE,
        onShowTier: UE,
        onClose: DE,
        nowMs: CE
      } = EE;
      const {
        t: cE,
        selectedLanguage: eE
      } = (0, qE.F)(), JE = (0, LE.z)(mE, pE), TE = (0, LE.t)(mE, JE), yE = null === JE.unlockedAt, bE = (0, NE.k)(cE, JE), HE = yE ? JE : mE.next, hE = null === HE || null === HE.countsIn || HE.hidden ? null : (0, NE.g)(cE, HE.countsIn, HE.scope, HE.countsInMaxPerMinute), jE = OE.rarities.get(JE.key), zE = yE || JE.toClaim ? (0, NE.S)(cE, eE.code, JE.xp) : null, QE = (0, KE.h)(cE, eE.code, JE, CE), sE = (0, uE.useRef)(null), RE = (0, uE.useRef)(null), {
        after: BE
      } = (0, IE.g)(sE, "y", JE.key), gE = (0, uE.useRef)(!0);
      return (0, uE.useEffect)((() => {
        var EE;
        null === pE || gE.current || (null === (EE = RE.current) || void 0 === EE || EE.focus());
        gE.current = !1
      }), [pE]), (0, SE.jsxs)(FE.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: sE,
        className: lE()("AchievementCabinetDetail", (0, oE.g)(JE.difficulty), {
          MoreBelow: BE
        }),
        children: [(0, SE.jsx)(ME.P, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: cE("notifications:close"),
          onClick: DE,
          children: (0, SE.jsx)(AE.d, {
            name: "xmark"
          })
        }), (0, SE.jsxs)("div", {
          ref: RE,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, SE.jsx)(fE.d, {
            className: "AchievementCabinetDetailIcon",
            scope: JE.scope,
            id: JE.id,
            locked: yE,
            hidden: JE.hidden
          }), (0, SE.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, SE.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, NE.G)(cE, JE)
            }), (0, SE.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, SE.jsx)("span", {
                children: (0, NE.w)(cE, JE.scope)
              }), JE.tier && (0, SE.jsx)("span", {
                children: (0, NE.A)(cE, JE.tier)
              }), (0, SE.jsx)(oE.c, {
                difficulty: JE.difficulty
              }), null !== zE && (0, SE.jsx)("span", {
                children: zE
              }), JE.toClaim && (0, SE.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: cE("achievements:toClaimTag")
              }), null !== QE && (0, SE.jsx)("span", {
                children: QE
              })]
            })]
          })]
        }), (bE || null !== hE) && (0, SE.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [bE, null !== hE && (0, SE.jsx)(nE, {
            text: hE
          })]
        }), (0, SE.jsx)(GE, {
          view: JE
        }), jE && (0, SE.jsx)(xE.b, {
          rarity: jE
        }), null !== JE.companion && (0, SE.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, SE.jsx)(AE.d, {
            name: "user-group"
          }), cE("achievements:earnedWith", {
            name: JE.companion
          })]
        }), OE.friends && (0, SE.jsx)(iE, {
          friends: OE.friends,
          achievementKey: JE.key,
          companion: JE.companion
        }), (OE.claims || OE.saveShowcase) && (0, SE.jsxs)("div", {
          className: lE()("AchievementCabinetDetailActions", {
            Hidden: yE
          }),
          children: [OE.claims && (0, SE.jsx)(PE.f, {
            badge: mE,
            claims: OE.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== mE.face.unlockedAt && OE.saveShowcase && (0, SE.jsx)(VE, {
            badge: mE,
            snapshot: XE,
            save: OE.saveShowcase
          })]
        }), TE.length > 0 && (0, SE.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: TE.map((EE => (0, SE.jsx)("li", {
            children: (0, SE.jsx)(vE, {
              view: EE,
              next: EE === mE.next,
              onPick: () => {
                UE(EE.key)
              }
            })
          }, EE.key)))
        })]
      })
    }

    function GE(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, qE.F)();
      return null !== mE.unlockedAt ? (0, SE.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: mE.undated ? XE("achievements:earned") : XE("achievements:unlockedOn", {
          date: (0, NE.c)(uE.code, mE.unlockedAt)
        })
      }) : mE.hidden ? (0, SE.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: XE("achievements:secretProgress")
      }) : mE.progress && (0, SE.jsx)(WE.b, {
        value: mE.progress.value,
        target: mE.progress.target
      })
    }

    function vE(EE) {
      let {
        view: mE,
        next: XE,
        onPick: uE
      } = EE;
      const {
        t: OE,
        selectedLanguage: pE
      } = (0, qE.F)(), UE = null === mE.unlockedAt, DE = UE ? (0, NE.S)(OE, pE.code, mE.xp) : mE.undated ? OE("achievements:earned") : (0, NE.c)(pE.code, mE.unlockedAt);
      return (0, SE.jsxs)("button", {
        type: "button",
        className: lE()("AchievementCabinetTier", (0, oE.g)(mE.difficulty), {
          Locked: UE,
          Next: XE
        }),
        onClick: uE,
        children: [(0, SE.jsx)(fE.d, {
          scope: mE.scope,
          id: mE.id,
          locked: UE,
          hidden: mE.hidden,
          lockBadge: !1
        }), (0, SE.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, SE.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, SE.jsx)("span", {
              children: (0, NE.G)(OE, mE)
            }), (0, SE.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, SE.jsx)(oE.c, {
                difficulty: mE.difficulty
              }), null !== DE && (0, SE.jsxs)("span", {
                children: [DE, mE.toClaim && (0, SE.jsxs)(SE.Fragment, {
                  children: [" \xb7 ", (0, SE.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: OE("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, SE.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, NE.k)(OE, mE)
          }), XE && (0, SE.jsx)(GE, {
            view: mE
          })]
        })]
      })
    }

    function nE(EE) {
      let {
        text: mE
      } = EE;
      return (0, SE.jsx)(eE.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, SE.jsx)("div", {
          className: "CircleInfoTooltip",
          children: mE
        }),
        children: (0, SE.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": mE,
          children: (0, SE.jsx)(AE.d, {
            name: "circle-question"
          })
        })
      })
    }

    function VE(EE) {
      let {
        badge: mE,
        snapshot: XE,
        save: OE
      } = EE;
      const {
        t: pE
      } = (0, qE.F)(), [lE, UE] = (0, uE.useState)(!1), CE = (0, gE.g)(), [IE, cE] = (0, uE.useState)(null), PE = EE => (0, LE.d)(mE, EE), oE = XE.showcase.some(PE), JE = !oE && XE.showcase.length >= DE.c;
      return (0, SE.jsxs)(SE.Fragment, {
        children: [(0, SE.jsx)(eE.g, {
          tooltipInner: pE("achievements:showcaseFull"),
          hideTooltip: !JE,
          children: (0, SE.jsxs)(ME.V, {
            className: "AchievementCabinetDetailAction",
            active: oE,
            disabled: JE || lE || CE,
            onClick: () => {
              const EE = mE.face.key;
              UE(!0), cE(null), OE(oE ? XE.showcase.filter((EE => !PE(EE))) : [...XE.showcase, EE]).catch((mE => {
                console.warn("Couldn't save the achievement showcase", mE), cE(EE)
              })).finally((() => {
                UE(!1)
              }))
            },
            children: [(0, SE.jsx)(AE.d, {
              name: "star"
            }), pE(oE ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), IE === mE.face.key && (0, SE.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: pE("achievements:showcaseFailed")
        })]
      })
    }
    var YE = XE(460);
    const kE = (0, uE.memo)((function(EE) {
      let {
        badge: mE,
        rarities: XE,
        picked: uE,
        onPick: OE,
        dragProps: pE,
        endsIn: UE = null,
        caption: DE = null
      } = EE;
      const {
        t: CE,
        selectedLanguage: IE
      } = (0, qE.F)(), {
        face: cE
      } = mE, ME = mE.tiers.length > 1, eE = XE.get(cE.key), AE = (0, LE.h)(mE), PE = null !== AE, oE = [(0, NE.G)(CE, cE), ...eE ? [(0, NE.s)(CE, IE.code, eE)] : [], ...PE ? [CE("achievements:toClaimTag")] : [], ...UE ? [(0, NE.p)(CE, IE.code, UE)] : [], ...null !== DE ? [DE] : []].join(" \xb7 ");
      return (0, SE.jsxs)("button", {
        ...pE,
        type: "button",
        className: lE()("AchievementCabinetBadge", {
          Picked: uE,
          ToClaim: PE
        }),
        "aria-pressed": uE,
        title: oE,
        onClick: EE => {
          OE(mE.key, EE.currentTarget)
        },
        children: [(0, SE.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, SE.jsx)(fE.d, {
            scope: cE.scope,
            id: cE.id,
            locked: null === cE.unlockedAt,
            hidden: cE.hidden,
            lockBadge: !1
          }), AE && (0, SE.jsx)("span", {
            className: lE()("AchievementCabinetBadgeClaim", {
              Here: AE.here
            })
          }), UE && (0, SE.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, NE.D)(CE, IE.code, UE)
          }), ME && (0, SE.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: mE.tiers.map((EE => (0, SE.jsx)("span", {
              className: lE()("AchievementCabinetBadgeTier", {
                Earned: null !== EE.unlockedAt,
                ToClaim: EE.toClaim
              })
            }, EE.key)))
          })]
        }), null !== DE && (0, SE.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: DE
        })]
      })
    }), rE);

    function rE(EE, mE) {
      let {
        endsIn: XE = null,
        ...uE
      } = EE, {
        endsIn: OE = null,
        ...pE
      } = mE;
      return (0, YE.ad)(uE, pE) && (0, YE.ad)(XE, OE)
    }
    var ZE = XE(44028);

    function dE(EE) {
      let {
        snapshot: mE,
        set: XE,
        badges: uE,
        summary: OE,
        retiresAtMs: pE,
        nowMs: UE,
        rarities: DE,
        picked: CE,
        onPick: IE,
        dragProps: cE,
        sectionRef: LE
      } = EE;
      const {
        t: ME,
        selectedLanguage: eE
      } = (0, qE.F)(), PE = eE.code, oE = (0, ZE.r)(mE, XE.scope), JE = null === pE || OE.mastered ? null : (0, KE.d)(pE, UE), TE = ME("achievements:toClaim", {
        count: OE.toClaim.toLocaleString(PE)
      });
      return (0, SE.jsxs)("section", {
        ref: LE,
        className: "AchievementCabinetShelf",
        children: [(0, SE.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [OE.mastered && (0, SE.jsx)(AE.d, {
            name: "crown"
          }), (0, SE.jsx)("span", {
            children: (0, NE.w)(ME, XE.scope)
          }), oE > 0 && (0, SE.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === oE ? ME("achievements:secretsEarnedOne") : ME("achievements:secretsEarnedMany", {
              count: oE.toLocaleString(PE)
            })
          }), JE && (0, SE.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, NE.p)(ME, PE, JE)
          }), (0, SE.jsx)("span", {
            className: lE()("AchievementCabinetShelfCount", {
              Mastered: OE.mastered
            }),
            children: ME("achievements:unlockedCount", {
              unlocked: OE.unlocked,
              total: OE.total
            })
          }), OE.toClaim > 0 && (0, SE.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: TE,
            "aria-label": TE,
            children: OE.toClaim.toLocaleString(PE)
          })]
        }), (0, SE.jsx)(FE.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: uE.map((EE => {
            const mE = (0, KE.f)(EE, UE);
            return (0, SE.jsx)(kE, {
              badge: EE,
              rarities: DE,
              picked: EE === CE,
              onPick: IE,
              dragProps: cE(EE),
              endsIn: null === mE || mE === pE ? null : (0, KE.d)(mE, UE)
            }, EE.key)
          }))
        })]
      })
    }

    function aE(EE) {
      let {
        groups: mE,
        rarities: XE,
        picked: uE,
        onPick: OE,
        dragProps: pE
      } = EE;
      const {
        t: lE,
        selectedLanguage: UE
      } = (0, qE.F)();
      return (0, SE.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, SE.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, SE.jsx)("span", {
            children: lE("achievements:limitedTime")
          })
        }), mE.map((EE => {
          var mE;
          let {
            set: DE,
            badges: qE
          } = EE;
          return (0, SE.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [DE && (0, SE.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, NE.w)(lE, DE.scope)
            }), (0, SE.jsx)(FE.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: qE.map((EE => {
                const mE = (0, KE.l)(EE.face.definition);
                return (0, SE.jsx)(kE, {
                  badge: EE,
                  rarities: XE,
                  picked: EE === uE,
                  onPick: OE,
                  dragProps: pE(EE),
                  caption: null === mE ? null : (0, NE.d)(UE.code, mE)
                }, EE.key)
              }))
            })]
          }, null !== (mE = null === DE || void 0 === DE ? void 0 : DE.scope) && void 0 !== mE ? mE : "")
        }))]
      })
    }
    var tE = XE(44085),
      Em = XE(38596);

    function mm(EE) {
      let {
        tabs: mE,
        onPick: XE
      } = EE;
      const OE = (0, uE.useRef)(null),
        pE = mE.map((EE => EE.value)).join(),
        {
          before: UE,
          after: DE
        } = (0, IE.g)(OE, "x", pE),
        qE = (EE, mE) => {
          const XE = OE.current,
            uE = EE * XE.clientWidth * .75,
            pE = (0, IE.d)(XE, "x", XE.scrollLeft + uE),
            lE = EE < 0 ? XE.firstElementChild : XE.lastElementChild;
          (EE < 0 ? !pE.before : !pE.after) && lE instanceof HTMLElement && document.activeElement === mE && mE.matches(":focus-visible") && lE.focus({
            preventScroll: !0
          }), XE.scrollBy({
            left: uE,
            behavior: "smooth"
          })
        };
      return (0, SE.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [UE && (0, SE.jsx)(Xm, {
          direction: -1,
          onClick: qE
        }), (0, SE.jsx)("div", {
          ref: OE,
          className: lE()("AchievementSetPicker", {
            FadeBefore: UE,
            FadeAfter: DE
          }),
          children: mE.map((EE => (0, SE.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: ME.cb,
            onClick: () => {
              XE(EE.value)
            },
            children: [(0, SE.jsx)(Em.b, {
              icon: EE.icon
            }), EE.label]
          }, EE.value)))
        }), DE && (0, SE.jsx)(Xm, {
          direction: 1,
          onClick: qE
        })]
      })
    }

    function Xm(EE) {
      let {
        direction: mE,
        onClick: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, SE.jsx)("button", {
        type: "button",
        className: lE()("AchievementSetPickerArrow", mE < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": uE(mE < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: EE => {
          XE(mE, EE.currentTarget)
        },
        children: (0, SE.jsx)(AE.d, {
          name: mE < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var um = XE(44088);
    const Om = "Held";

    function pm(EE) {
      return EE.classList.contains(Om)
    }

    function lm(EE) {
      EE.classList.remove(Om), EE.style.flexBasis = ""
    }

    function Um(EE, mE, XE) {
      const uE = function(EE, mE, XE) {
        const uE = EE.scrollHeight - mE.offsetHeight - XE;
        return EE.scrollTop + EE.clientHeight - uE
      }(EE, mE, XE);
      return uE <= 0 ? null : Math.max(0, Math.ceil(uE - XE))
    }

    function Dm(EE, mE) {
      null !== mE ? (EE.classList.add(Om), EE.style.flexBasis = `${mE}px`) : lm(EE)
    }

    function qm(EE, mE, XE) {
      if (!pm(mE)) return;
      const uE = Um(EE, mE, XE);
      (null === uE || uE < mE.offsetHeight) && Dm(mE, uE)
    }

    function Cm(EE, mE, XE) {
      const OE = (0, uE.useRef)(null),
        pE = (0, uE.useCallback)((() => parseFloat(getComputedStyle(mE.current).rowGap) || 0), [mE]),
        lE = (0, uE.useCallback)((() => {
          var mE, XE, uE;
          mE = EE.current, XE = OE.current, uE = pE(), XE.offsetHeight > 0 && Dm(XE, Um(mE, XE, uE))
        }), [EE, pE]),
        UE = (0, uE.useCallback)((() => {
          lm(OE.current)
        }), []),
        DE = (0, uE.useCallback)((() => {
          pm(OE.current) && qm(EE.current, OE.current, pE())
        }), [EE, pE]);
      return (0, uE.useEffect)((() => {
        const uE = EE.current,
          lE = mE.current;
        if (null === uE || null === lE) return;
        let UE = 0;
        const DE = new ResizeObserver((() => {
          cancelAnimationFrame(UE), UE = requestAnimationFrame((() => {
            const EE = OE.current;
            null !== EE && pm(EE) && (window.matchMedia(XE).matches ? qm(uE, EE, pE()) : lm(EE))
          }))
        }));
        return DE.observe(uE), DE.observe(lE), () => {
          DE.disconnect(), cancelAnimationFrame(UE)
        }
      }), [EE, mE, XE, pE]), {
        spaceRef: OE,
        closing: lE,
        release: UE,
        onShelvesScroll: DE
      }
    }

    function Im(EE, mE, XE) {
      const uE = [...EE];
      return XE < uE.length ? [uE[mE], uE[XE]] = [uE[XE], uE[mE]] : uE.push(...uE.splice(mE, 1)), uE
    }

    function cm(EE, mE, XE) {
      let uE;
      if ("shelf" === mE.from) {
        if (null === mE.badge.face.unlockedAt || "off" === XE) return null;
        uE = function(EE, mE, XE) {
          const uE = EE.findIndex((EE => (0, LE.d)(mE, EE))),
            OE = [...EE];
          return -1 !== uE ? (OE[uE] = mE.face.key, Im(OE, uE, XE)) : (XE < OE.length ? OE[XE] = mE.face.key : OE.push(mE.face.key), OE)
        }(EE, mE.badge, XE)
      } else {
        if (mE.index < 0 || mE.index >= EE.length) return null;
        const {
          index: OE
        } = mE;
        uE = "off" === XE ? EE.filter(((EE, mE) => mE !== OE)) : Im(EE, OE, XE)
      }
      return uE.length === EE.length && uE.every(((mE, XE) => mE === EE[XE])) || uE.length > DE.c ? null : uE
    }
    const Lm = 400,
      Mm = 8,
      em = 24,
      Am = 48,
      Pm = .84,
      om = 50,
      Jm = "data-achievement-drop",
      Tm = {
        phase: "idle"
      },
      ym = {
        type: "none"
      };

    function bm(EE, mE) {
      return {
        state: EE,
        effect: mE
      }
    }

    function Hm(EE) {
      return bm(Tm, "dragging" === EE.phase ? {
        type: "cancel"
      } : "pending" === EE.phase ? {
        type: "release"
      } : ym)
    }

    function hm(EE, mE, XE) {
      return Math.hypot(mE - EE.startX, XE - EE.startY) > Mm
    }

    function jm(EE) {
      return String(EE)
    }
    var zm = XE(12769);
    const Qm = 600,
      Sm = 150;

    function im(EE, mE) {
      var XE, uE, OE;
      return "off" === (OE = null === (XE = document.elementFromPoint(EE, mE)) || void 0 === XE || null === (uE = XE.closest(`[${Jm}]`)) || void 0 === uE ? void 0 : uE.getAttribute(Jm)) || "row" === OE ? OE : null !== OE && void 0 !== OE && /^\d+$/.test(OE) ? Number(OE) : null
    }

    function sm(EE) {
      const mE = new AbortController;
      window.addEventListener("click", (XE => {
        XE.target instanceof Node && EE.contains(XE.target) && (XE.preventDefault(), XE.stopPropagation()), mE.abort()
      }), {
        capture: !0,
        signal: mE.signal
      }), setTimeout((() => {
        mE.abort()
      }), Qm)
    }

    function Rm(EE, mE, XE, uE, OE, pE, lE) {
      let UE, DE = Tm,
        qE = 0,
        CE = 0,
        IE = null,
        cE = {
          x: EE.clientX,
          y: EE.clientY
        },
        LE = !1,
        ME = !1;
      const eE = new AbortController,
        AE = EE.target instanceof Node && EE.target !== mE ? EE.target : null;
      null === AE || void 0 === AE || AE.addEventListener("touchmove", OE, {
        passive: !1,
        signal: eE.signal
      });
      const PE = () => {
          if (null === IE) return null;
          const EE = (mE = cE.x, XE = cE.y, uE = IE.height, {
            x: mE,
            y: XE - em - uE / 2
          });
          var mE, XE, uE;
          IE.moveTo(EE.x, EE.y);
          const OE = im(EE.x, EE.y);
          return ME = "number" === typeof OE || "row" === OE, "row" === OE ? null : OE
        },
        oE = (EE, mE) => {
          cE = {
            x: EE,
            y: mE
          }, pE().over(XE, PE())
        },
        JE = EE => {
          const mE = EE - CE;
          if (CE = EE, qE = requestAnimationFrame(JE), null === uE || !LE || ME) return;
          const XE = uE.getBoundingClientRect(),
            OE = uE.scrollTop;
          uE.scrollTop += function(EE, mE, XE, uE) {
            const OE = Math.min(Am, (XE - mE) / 3);
            if (OE <= 0) return 0;
            const pE = EE < mE + OE ? -(mE + OE - EE) : EE > XE - OE ? EE - (XE - OE) : 0;
            if (0 === pE) return 0;
            const lE = Math.ceil(Pm * Math.min(uE, om) * Math.min(1, Math.abs(pE) / OE));
            return Math.sign(pE) * lE
          }(cE.y, XE.top, XE.bottom, mE), uE.scrollTop !== OE && oE(cE.x, cE.y)
        },
        TE = EE => {
          var XE;
          clearTimeout(UE), cancelAnimationFrame(qE), eE.abort(), null === (XE = IE) || void 0 === XE || XE.remove(), IE = null, EE && sm(mE), lE()
        },
        yE = EE => {
          switch (EE.type) {
            case "none":
              return;
            case "wait":
              return void(UE = setTimeout((() => {
                bE({
                  type: "hold"
                })
              }), Lm));
            case "release":
              return void TE(!1);
            case "pickUp":
              return zm.i.play("badgePickedUp"), IE = function(EE) {
                var mE, XE;
                const uE = null !== (mE = EE.querySelector(".AchievementIcon")) && void 0 !== mE ? mE : EE,
                  OE = document.createElement("div");
                OE.className = "AchievementShowcaseTouchDragBadge", OE.style.fontSize = getComputedStyle(EE).fontSize, OE.append(uE.cloneNode(!0)), (null !== (XE = EE.closest(".AchievementCabinetView")) && void 0 !== XE ? XE : document.body).append(OE);
                const pE = OE.getBoundingClientRect();
                return {
                  height: pE.height,
                  moveTo: (EE, mE) => {
                    OE.style.transform = `translate(${EE-pE.left-pE.width/2}px, ${mE-pE.top-pE.height/2}px)`
                  },
                  remove: () => {
                    OE.remove()
                  }
                }
              }(mE), pE().pickUp(XE), oE(EE.x, EE.y), void(qE = requestAnimationFrame((EE => {
                CE = EE, JE(EE)
              })));
            case "drag":
              return LE = EE.moved, void oE(EE.x, EE.y);
            case "drop": {
              cE = {
                x: EE.x,
                y: EE.y
              };
              const mE = PE();
              return TE(!0), void pE().drop(XE, mE)
            }
            case "cancel":
              return TE(!0), void pE().cancel();
            case "tap":
              return TE(!1), pE().cancel(), mE.click(), void sm(mE)
          }
        },
        bE = EE => {
          const mE = function(EE, mE) {
            switch (mE.type) {
              case "press": {
                if ("idle" !== EE.phase) return bm(EE, ym);
                const {
                  pointerId: XE,
                  x: uE,
                  y: OE
                } = mE;
                return bm({
                  phase: "pending",
                  pointerId: XE,
                  startX: uE,
                  startY: OE,
                  x: uE,
                  y: OE
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === EE.phase || mE.pointerId === EE.pointerId ? bm(EE, ym) : Hm(EE);
              case "move": {
                if ("idle" === EE.phase || mE.pointerId !== EE.pointerId) return bm(EE, ym);
                const {
                  x: XE,
                  y: uE
                } = mE;
                if ("pending" === EE.phase) return hm(EE, XE, uE) ? Hm(EE) : bm({
                  ...EE,
                  x: XE,
                  y: uE
                }, ym);
                const OE = EE.moved || hm(EE, XE, uE);
                return bm({
                  ...EE,
                  moved: OE
                }, {
                  type: "drag",
                  x: XE,
                  y: uE,
                  moved: OE
                })
              }
              case "hold":
                return "pending" !== EE.phase ? bm(EE, ym) : bm({
                  phase: "dragging",
                  pointerId: EE.pointerId,
                  startX: EE.startX,
                  startY: EE.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: EE.x,
                  y: EE.y
                });
              case "up":
                return "idle" === EE.phase || mE.pointerId !== EE.pointerId ? bm(EE, ym) : "pending" === EE.phase ? bm(Tm, {
                  type: "release"
                }) : bm(Tm, EE.moved || hm(EE, mE.x, mE.y) ? {
                  type: "drop",
                  x: mE.x,
                  y: mE.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === EE.phase || void 0 !== mE.pointerId && mE.pointerId !== EE.pointerId ? bm(EE, ym) : Hm(EE)
            }
          }(DE, EE);
          DE = mE.state, yE(mE.effect)
        },
        {
          signal: HE
        } = eE;
      return window.addEventListener("pointerdown", (EE => {
        bE({
          type: "pointerDown",
          pointerId: EE.pointerId
        })
      }), {
        capture: !0,
        signal: HE
      }), window.addEventListener("pointermove", (EE => {
        bE({
          type: "move",
          pointerId: EE.pointerId,
          x: EE.clientX,
          y: EE.clientY
        })
      }), {
        signal: HE
      }), window.addEventListener("pointerup", (EE => {
        bE({
          type: "up",
          pointerId: EE.pointerId,
          x: EE.clientX,
          y: EE.clientY
        })
      }), {
        signal: HE
      }), window.addEventListener("pointercancel", (EE => {
        bE({
          type: "cancel",
          pointerId: EE.pointerId
        })
      }), {
        signal: HE
      }), window.addEventListener("contextmenu", (EE => {
        EE.preventDefault()
      }), {
        capture: !0,
        signal: HE
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && bE({
          type: "cancel"
        })
      }), {
        signal: HE
      }), window.addEventListener("blur", (() => {
        bE({
          type: "cancel"
        })
      }), {
        signal: HE
      }), bE({
        type: "press",
        pointerId: EE.pointerId,
        x: EE.clientX,
        y: EE.clientY
      }), {
        dispatch: bE,
        dragging: () => "dragging" === DE.phase
      }
    }

    function Bm(EE, mE, XE) {
      const [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(null), [DE, qE] = (0, uE.useState)((() => window.matchMedia("(pointer: fine)").matches)), CE = (0, uE.useRef)(void 0), IE = (0, uE.useCallback)((() => {
        clearTimeout(CE.current), pE(null), UE(null)
      }), []), cE = function(EE, mE) {
        const XE = (0, uE.useRef)(mE);
        XE.current = mE;
        const OE = (0, uE.useRef)(null),
          pE = (0, uE.useCallback)((() => {
            var EE;
            null === (EE = OE.current) || void 0 === EE || EE.dispatch({
              type: "cancel"
            })
          }), []);
        (0, uE.useEffect)((() => pE), [pE]);
        const lE = (0, uE.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, uE.useEffect)((() => {
          const mE = EE.current;
          if (null === mE) return;
          const XE = new AbortController,
            {
              signal: uE
            } = XE;
          return mE.addEventListener("scroll", (() => {
            lE.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: uE
          }), mE.addEventListener("pointercancel", (() => {
            lE.current.swiped = !0
          }), {
            signal: uE
          }), window.addEventListener("pointerup", (() => {
            lE.current.swiped = !1
          }), {
            signal: uE
          }), () => {
            XE.abort()
          }
        }), [EE]);
        const UE = (0, uE.useCallback)((EE => {
            var mE;
            null !== (mE = OE.current) && void 0 !== mE && mE.dragging() && EE.cancelable && EE.preventDefault()
          }), []),
          DE = (0, uE.useCallback)((EE => {
            null === EE || void 0 === EE || EE.addEventListener("touchmove", UE, {
              passive: !1
            })
          }), [UE]);
        return {
          press: (0, uE.useCallback)(((mE, uE, pE) => {
            if (!mE.isPrimary || null !== OE.current) return;
            if (lE.current.swiped && performance.now() - lE.current.lastScrollAt < Sm) return;
            const DE = Rm(mE, uE, pE, EE.current, UE, (() => XE.current), (() => {
              OE.current === DE && (OE.current = null)
            }));
            OE.current = DE
          }), [EE, UE]),
          cancel: pE,
          scrollBlocker: DE
        }
      }(XE, {
        pickUp: pE,
        over: (mE, XE) => {
          UE(null !== XE && null !== cm(EE, mE, XE) ? XE : null)
        },
        drop: (XE, uE) => {
          const OE = null === uE ? null : cm(EE, XE, uE);
          IE(), null !== OE && (null === mE || void 0 === mE || mE(OE))
        },
        cancel: IE
      }), LE = EE.join("\n"), {
        cancel: ME
      } = cE;
      (0, uE.useEffect)((() => {
        ME(), clearTimeout(CE.current), pE(null), UE(null)
      }), [LE, ME]);
      const eE = mE => null === OE ? null : cm(EE, OE, mE),
        AE = EE => ({
          [Jm]: jm(EE),
          onDragOver: mE => {
            mE.currentTarget.contains(mE.target) && (mE.stopPropagation(), null !== eE(EE) ? (mE.preventDefault(), mE.dataTransfer.dropEffect = "move", UE(EE)) : UE(null))
          },
          onDragLeave: mE => {
            (function(EE) {
              const {
                relatedTarget: mE,
                currentTarget: XE,
                clientX: uE,
                clientY: OE
              } = EE;
              if (mE instanceof Node) return !XE.contains(mE);
              const pE = XE.getBoundingClientRect();
              return uE < pE.left || uE >= pE.right || OE < pE.top || OE >= pE.bottom
            })(mE) && UE((mE => mE === EE ? null : mE))
          },
          onDrop: XE => {
            XE.preventDefault(), XE.stopPropagation();
            const uE = eE(EE);
            IE(), null !== uE && (null === mE || void 0 === mE || mE(uE))
          }
        }),
        {
          press: PE,
          scrollBlocker: oE
        } = cE,
        JE = (0, uE.useCallback)((EE => ({
          ref: oE,
          draggable: DE,
          onPointerDown: mE => {
            qE("mouse" === mE.pointerType), "mouse" !== mE.pointerType && PE(mE.nativeEvent, mE.currentTarget, EE)
          },
          onDragStart: mE => {
            ! function(EE) {
              EE.dataTransfer.effectAllowed = "move", EE.dataTransfer.setData("text/plain", "")
            }(mE), clearTimeout(CE.current), CE.current = setTimeout((() => {
              pE(EE)
            }))
          },
          onDragEnd: IE
        })), [oE, DE, PE, IE]),
        TE = (0, uE.useMemo)((() => {
          const EE = new WeakMap;
          return mE => {
            let XE = EE.get(mE);
            return void 0 === XE && (XE = JE({
              from: "shelf",
              badge: mE
            }), EE.set(mE, XE)), XE
          }
        }), [JE]);
      return {
        shelfBadge: EE => null !== mE && null !== EE.face.unlockedAt ? TE(EE) : void 0,
        slot: (EE, XE) => ({
          props: null === mE ? {} : {
            ...XE ? JE({
              from: "showcase",
              index: EE
            }) : {},
            ...AE(EE)
          },
          dragged: "showcase" === (null === OE || void 0 === OE ? void 0 : OE.from) && OE.index === EE,
          target: null !== eE(EE),
          over: lE === EE
        }),
        row: () => null === mE ? {} : {
          [Jm]: jm("row"),
          onDragOver: EE => {
            EE.stopPropagation(), UE(null)
          },
          onDrop: EE => {
            EE.stopPropagation()
          }
        },
        off: () => null === mE ? {} : AE("off")
      }
    }
    const fm = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      Km = .6,
      gm = 120,
      Wm = "creatorGames";

    function xm(EE, mE) {
      return mE.offsetHeight + (parseFloat(getComputedStyle(EE).rowGap) || 0)
    }

    function Nm(EE) {
      let {
        snapshot: mE,
        context: XE,
        openOnKey: pE = null,
        tabsInMenuBar: ME
      } = EE;
      const {
        t: eE
      } = (0, qE.F)(), [AE, PE] = (0, uE.useState)(null), oE = (0, uE.useRef)(null), JE = (0, uE.useRef)(null), TE = (0, uE.useRef)(null), yE = (0, uE.useRef)(null), bE = (0, uE.useRef)(null), HE = (0, uE.useRef)(null), hE = (0, KE.o)(mE.shown.sets), jE = (0, uE.useMemo)((() => (0, LE.k)(mE, hE)), [mE, hE]), zE = jE.map((EE => EE.scope)).join(), QE = void 0 === mE.otherPlayer || null !== XE.saveShowcase, iE = function(EE, mE) {
        const [XE, OE] = (0, uE.useState)(null), pE = mE && !1 !== XE, {
          cabinet: lE,
          column: UE,
          showcase: DE,
          shelves: qE
        } = EE;
        (0, uE.useLayoutEffect)((() => {
          const EE = lE.current,
            mE = UE.current,
            XE = DE.current;
          if (null === EE || null === mE || null === XE) return;
          const uE = () => {
            const uE = window.matchMedia(fm).matches ? EE.clientHeight * Km : 0;
            OE(mE.clientHeight - uE - xm(mE, XE) >= gm)
          };
          uE();
          const pE = new ResizeObserver(uE);
          return pE.observe(mE), pE.observe(XE), () => {
            pE.disconnect()
          }
        }), [lE, UE, DE, pE]);
        const CE = (0, uE.useRef)(null);
        return (0, uE.useLayoutEffect)((() => {
          if (null === XE) return;
          const EE = CE.current;
          if (CE.current = pE, !1 !== EE || !pE) return;
          const mE = UE.current,
            uE = DE.current,
            OE = qE.current,
            lE = null === OE || void 0 === OE ? void 0 : OE.querySelector(".AchievementCabinetBadge.Picked");
          if (mE && uE && OE && lE) {
            const EE = lE.getBoundingClientRect(),
              XE = OE.getBoundingClientRect().top - EE.top;
            XE > 0 && XE < xm(mE, uE) + EE.height && (OE.scrollTop -= XE)
          }
        }), [UE, DE, qE, pE, XE]), pE
      }({
        cabinet: bE,
        column: TE,
        showcase: yE,
        shelves: oE
      }, QE && mE.showcase.length > 0), sE = (0, uE.useMemo)((() => (0, KE.g)(mE, hE)), [mE, hE]), {
        after: RE
      } = (0, IE.g)(oE, "y", `${zE}|${iE}|${sE.length>0}`), {
        saveShowcase: BE
      } = XE, WE = (0, gE.g)(), xE = Bm(mE.showcase, BE && !WE ? EE => {
        BE(EE).catch((EE => {
          console.warn("Couldn't save the achievement showcase", EE)
        }))
      } : null, oE), FE = (0, uE.useMemo)((() => jE.map((EE => ({
        set: EE,
        badges: (0, LE.v)(mE, EE, hE),
        summary: (0, ZE.w)(mE, EE, hE),
        retiresAtMs: (0, KE.m)(EE)
      })))), [mE, jE, hE]), GE = (0, uE.useMemo)((() => [...FE, ...sE].flatMap((EE => EE.badges))), [FE, sE]), [vE] = (0, uE.useState)((() => null !== pE && (0, LE.f)(GE, pE) ? pE : null)), [nE, VE] = (0, uE.useState)((() => {
        const EE = null === vE ? null : (0, LE.f)(GE, vE);
        return null === vE || null === EE || EE.face.key === vE ? null : {
          badgeKey: EE.key,
          tierKey: vE
        }
      })), [YE, kE] = (0, uE.useState)(null !== vE), [rE, Em] = (0, uE.useState)((() => ({
        withRecord: mE.hasRecord,
        key: null !== vE && void 0 !== vE ? vE : (0, LE.p)(mE, FE[0].badges)
      })));
      !rE.withRecord && mE.hasRecord && Em({
        withRecord: !0,
        key: null !== vE && void 0 !== vE ? vE : (0, LE.p)(mE, FE[0].badges)
      }), (0, uE.useEffect)((() => {
        if (null === vE) return;
        const EE = requestAnimationFrame((() => {
          var EE;
          const mE = null === (EE = oE.current) || void 0 === EE ? void 0 : EE.querySelector(".AchievementCabinetBadge.Picked");
          null === mE || void 0 === mE || mE.scrollIntoView({
            block: window.matchMedia(fm).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(EE)
        }
      }), []);
      const Xm = Cm(oE, JE, fm),
        Om = Xm.release,
        pm = null !== AE && void 0 !== AE ? AE : rE.key,
        lm = null === pm ? null : (0, LE.f)(GE, pm),
        Um = (0, uE.useCallback)(((EE, mE) => {
          Om(), PE(EE), VE(null), kE(!0), null !== mE && window.matchMedia(fm).matches && requestAnimationFrame((() => {
            mE.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [Om]),
        Dm = FE.map((EE => {
          let {
            set: mE,
            summary: XE
          } = EE;
          return {
            value: mE.scope,
            icon: XE.mastered ? "crown" : mE.scope === UE.bb ? "user" : "gamepad",
            label: (0, NE.w)(eE, mE.scope)
          }
        }));
      (0, um.h)(mE).length > 0 && Dm.push({
        value: Wm,
        icon: "hammer",
        label: eE("achievements:creatorGames")
      });
      const qm = (0, cE.e)({
          pages: Dm.map((EE => EE.value)),
          bodyRef: oE,
          innerRef: JE,
          tabsRef: HE,
          mountedCount: Dm.length,
          lastMounted: null
        }),
        Im = EE => {
          if (EE !== Wm) {
            var mE, XE;
            const uE = FE.find((mE => mE.set.scope === EE)).badges,
              OE = null !== (mE = (0, LE.m)(uE)) && void 0 !== mE ? mE : null === (XE = uE[0]) || void 0 === XE ? void 0 : XE.key;
            OE && (PE(OE), VE(null))
          }
          Om(), (0, OE.flushSync)((() => {
            kE(!1)
          })), qm.jumpTo(EE)
        },
        cm = QE && (0, SE.jsxs)("div", {
          ...xE.row(),
          ref: yE,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: DE.c
          }, ((EE, XE) => {
            const uE = XE < mE.showcase.length ? (0, ZE.h)(mE, mE.showcase[XE]) : null,
              OE = xE.slot(XE, null !== uE),
              pE = {
                ...OE.props,
                className: lE()("AchievementCabinetShowcaseSlot", {
                  Dragged: OE.dragged,
                  DropTarget: OE.target,
                  DropOver: OE.over
                })
              };
            return uE ? (0, SE.jsx)("button", {
              ...pE,
              type: "button",
              onClick: EE => {
                Um(uE.key, iE ? null : EE.currentTarget)
              },
              children: (0, SE.jsx)(fE.d, {
                scope: uE.scope,
                id: uE.id,
                locked: !1
              })
            }, XE) : (0, SE.jsx)("span", {
              ...pE
            }, XE)
          })), (0, SE.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: eE("achievements:showcaseLabel")
          })]
        });
      return (0, SE.jsxs)("div", {
        ref: bE,
        className: lE()("AchievementCabinetView", {
          SheetOpen: YE && null !== lm
        }),
        children: [!ME && (0, SE.jsx)(mm, {
          tabs: Dm,
          onPick: Im
        }), (0, SE.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, SE.jsxs)("div", {
            ...xE.off(),
            ref: TE,
            className: "AchievementCabinetShelvesColumn",
            children: [iE && cm, (0, SE.jsx)("div", {
              ...qm.scrollerProps,
              onScroll: () => {
                Xm.onShelvesScroll(), qm.scrollerProps.onScroll()
              },
              ref: oE,
              className: lE()("AchievementCabinetShelves", {
                MoreBelow: RE
              }),
              children: (0, SE.jsxs)("div", {
                ref: JE,
                className: "AchievementCabinetShelvesInner",
                children: [ME && (0, SE.jsx)(CE.d, {
                  tabs: Dm,
                  value: qm.lit,
                  ariaLabel: eE("achievements:tab"),
                  reselectable: !0,
                  onChange: Im,
                  rowRef: HE
                }), !iE && cm, FE.map((EE => {
                  let {
                    set: uE,
                    badges: OE,
                    summary: pE,
                    retiresAtMs: lE
                  } = EE;
                  return (0, SE.jsx)(dE, {
                    snapshot: mE,
                    set: uE,
                    badges: OE,
                    summary: pE,
                    retiresAtMs: lE,
                    nowMs: hE,
                    rarities: XE.rarities,
                    picked: lm,
                    onPick: Um,
                    dragProps: xE.shelfBadge,
                    sectionRef: qm.sectionRef(uE.scope)
                  }, uE.scope)
                })), sE.length > 0 && (0, SE.jsx)(aE, {
                  groups: sE,
                  rarities: XE.rarities,
                  picked: lm,
                  onPick: Um,
                  dragProps: xE.shelfBadge
                }), (0, SE.jsx)("div", {
                  ref: qm.sectionRef(Wm),
                  children: (0, SE.jsx)(tE.b, {
                    snapshot: mE
                  })
                }), (0, SE.jsx)("div", {
                  ref: Xm.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), lm && (0, SE.jsx)(wE, {
            badge: lm,
            snapshot: mE,
            context: XE,
            shownKey: (null === nE || void 0 === nE ? void 0 : nE.badgeKey) === lm.key ? nE.tierKey : null,
            onShowTier: EE => {
              VE({
                badgeKey: lm.key,
                tierKey: EE
              })
            },
            onClose: () => {
              Xm.closing(), kE(!1)
            },
            nowMs: hE
          }, lm.key)]
        })]
      })
    }
  },
  44075: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => IE,
      f: () => CE,
      g: () => qE
    });
    var uE = XE(86),
      OE = XE(1530),
      pE = XE(1991),
      lE = XE(44026),
      UE = XE(41565),
      DE = XE(1412);

    function qE(EE) {
      const [mE, XE] = (0, uE.useState)(null), [OE, pE] = (0, uE.useState)(null);
      return {
        claiming: mE === EE,
        failed: OE === EE,
        send: mE => {
          XE(EE), pE(null), mE().catch((mE => {
            console.warn("Couldn't claim achievements", mE), pE(EE)
          })).finally((() => {
            XE((mE => mE === EE ? null : mE))
          }))
        }
      }
    }

    function CE(EE) {
      let {
        badge: mE,
        claims: XE,
        className: uE,
        failedClassName: CE
      } = EE;
      const {
        t: IE,
        selectedLanguage: cE
      } = (0, OE.F)(), LE = qE(mE.key), ME = (0, lE.h)(mE);
      return ME ? ME.here ? (0, DE.jsxs)(DE.Fragment, {
        children: [(0, DE.jsx)(pE.o, {
          className: uE,
          disabled: LE.claiming,
          onClick: () => {
            LE.send((() => XE.claim(ME.keys)))
          },
          children: [IE("achievements:claim"), ...(0, UE.N)(IE, cE.code, ME.xp, ME.rewards)].join(" \xb7 ")
        }), LE.failed && (0, DE.jsx)("span", {
          className: CE,
          children: IE("achievements:claimFailed")
        })]
      }) : (0, DE.jsx)(pE.o, {
        className: uE,
        disabled: !0,
        children: IE("achievements:claimIn", {
          game: (0, UE.w)(IE, mE.face.scope)
        })
      }) : null
    }

    function IE(EE) {
      let {
        snapshot: mE,
        claims: XE,
        className: uE,
        failedClassName: lE
      } = EE;
      const {
        t: UE,
        selectedLanguage: CE
      } = (0, OE.F)(), IE = qE("all"), cE = mE.claimable.length;
      return 0 === cE ? null : (0, DE.jsxs)(DE.Fragment, {
        children: [(0, DE.jsx)(pE.o, {
          className: uE,
          disabled: IE.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(cE)
          },
          onClick: () => {
            IE.send(XE.claimAll)
          },
          children: UE("achievements:claimAll", {
            count: cE.toLocaleString(CE.code)
          })
        }), IE.failed && (0, DE.jsx)("span", {
          className: lE,
          children: UE("achievements:claimFailed")
        })]
      })
    }
  },
  44085: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      d: () => LE
    });
    XE(44007);
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1607),
      DE = XE(41536),
      qE = XE(44002),
      CE = XE(41565),
      IE = XE(44088),
      cE = XE(1412);

    function LE() {
      const {
        t: EE
      } = (0, lE.F)();
      return (0, cE.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: EE("achievements:unverifiedHint"),
        children: EE("achievements:unverified")
      })
    }

    function ME(EE) {
      let {
        snapshot: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, lE.F)(), OE = uE.code, UE = (0, IE.h)(mE);
      return (0, cE.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, cE.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === UE.length ? XE("achievements:creatorGamesEmpty") : XE((0, CE.X)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), UE.map((EE => (0, cE.jsxs)("section", {
          className: pE()("AchievementCreatorGame", {
            Current: EE.current
          }),
          children: [(0, cE.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, cE.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: EE.name
            }), (0, cE.jsx)(LE, {}), (0, cE.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === EE.total ? XE("achievements:creatorUnlockedCount", {
                count: EE.unlocked.toLocaleString(OE)
              }) : XE("achievements:unlockedCount", {
                unlocked: EE.unlocked.toLocaleString(OE),
                total: EE.total.toLocaleString(OE)
              })
            })]
          }), EE.achievements.map((EE => (0, cE.jsx)(AE, {
            view: EE
          }, EE.key)))]
        }, EE.scope)))]
      })
    }
    const eE = (0, uE.memo)((function(EE) {
      let {
        snapshot: mE
      } = EE;
      const {
        t: XE
      } = (0, lE.F)();
      return 0 === (0, IE.h)(mE).length ? null : (0, cE.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, cE.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: XE("achievements:creatorGames")
        }), (0, cE.jsx)(ME, {
          snapshot: mE
        })]
      })
    }));

    function AE(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, lE.F)(), OE = null === mE.unlockedAt;
      return (0, cE.jsxs)(UE.e, {
        level: 2,
        surface: OE ? "panel" : "card",
        className: pE()("AchievementRow", {
          Locked: OE
        }),
        children: [(0, cE.jsx)(DE.d, {
          className: "AchievementRowIcon",
          scope: mE.scope,
          id: mE.id,
          locked: OE
        }), (0, cE.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, cE.jsx)("span", {
            className: "AchievementRowTitle",
            children: mE.title
          }), (0, cE.jsx)("span", {
            className: "AchievementRowDescription",
            children: mE.description
          }), (0, cE.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [mE.progress && (0, cE.jsx)(qE.b, {
              value: mE.progress.value,
              target: mE.progress.target
            }), null !== mE.unlockedAt && (0, cE.jsx)("span", {
              children: XE("achievements:unlockedOn", {
                date: (0, CE.c)(uE.code, mE.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44045: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(41164),
      lE = XE(1530),
      UE = XE(1897),
      DE = XE(41565),
      qE = XE(1412);

    function CE(EE) {
      let {
        level: mE,
        totalXp: XE,
        wide: uE = !1
      } = EE;
      const {
        t: CE,
        selectedLanguage: IE
      } = (0, lE.F)();
      if (!pE.e) return null;
      const cE = IE.code,
        LE = (0, DE.V)(CE, cE, mE);
      let ME;
      return uE ? ME = LE : void 0 !== XE && (ME = CE("achievements:xp", {
        xp: XE.toLocaleString(cE)
      })), (0, qE.jsxs)("div", {
        className: OE()("AchievementLevelChip", {
          Wide: uE
        }),
        title: LE,
        children: [(0, qE.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, pE.l)(mE.level)
          },
          children: [(0, qE.jsx)(UE.d, {
            name: "trophy"
          }), CE("achievements:accountLevel", {
            level: mE.level.toLocaleString(cE)
          })]
        }), (uE || void 0 !== ME) && (0, qE.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [uE && (0, qE.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, qE.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * mE.xpIntoLevel / mE.xpForNextLevel + "%"
              }
            })
          }), void 0 !== ME && (0, qE.jsx)("span", {
            className: "AchievementLevelChipText",
            children: ME
          })]
        })]
      })
    }
  },
  44047: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE
    });
    const uE = 64;
    var OE = XE(2032),
      pE = XE(1448),
      lE = XE(5342),
      UE = XE(41578);
    async function DE(EE) {
      const mE = await pE.userContextManager.getCurrentUserContext(),
        XE = [];
      try {
        for (let pE = 0; pE < EE.length; pE += uE) {
          const UE = {
              achKeys: EE.slice(pE, pE + uE)
            },
            DE = await OE.b.makeSocialApiRequest("/social/claim-achievements", mE, UE, {
              retries: 0
            });
          if (XE.push(...DE.achClaimed), DE.achPass) {
            const {
              achPassSeasonId: EE,
              achPassXp: XE,
              achPassGainedXp: uE
            } = DE.achPass;
            lE.b.noteClaimedXp(mE, EE, XE, uE)
          }
        }
      } finally {
        (0, UE.invalidatePlayerAchievements)()
      }
      return XE
    }
  },
  44059: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      g: () => CE
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(1448),
      lE = XE(41578);
    let UE = 0;
    const DE = new Set;

    function qE(EE) {
      UE = EE;
      for (const mE of DE) mE()
    }

    function CE() {
      const [EE, mE] = (0, uE.useState)(UE > 0);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          mE(UE > 0)
        };
        return EE(), DE.add(EE), () => {
          DE.delete(EE)
        }
      }), []), EE
    }
    async function IE(EE) {
      qE(UE + 1);
      try {
        const mE = {
            achKeys: [...EE]
          },
          XE = await OE.b.makeSocialApiRequest("/social/set-achievement-showcase", await pE.userContextManager.getCurrentUserContext(), mE, {
            retries: 0
          });
        return (0, lE.invalidatePlayerAchievements)(), XE.achShowcase
      } finally {
        qE(UE - 1)
      }
    }
  },
  44088: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      h: () => pE
    });
    var uE = XE(4435);

    function OE(EE, mE) {
      let XE = 0;
      for (const pE in EE.unlocks) {
        var OE;
        (null === (OE = (0, uE.f)(pE)) || void 0 === OE ? void 0 : OE.scope) === mE && XE++
      }
      return XE
    }

    function pE(EE) {
      const {
        creatorSet: mE
      } = EE, XE = [];
      if (mE) {
        const {
          scope: pE,
          name: lE
        } = mE.game, UE = mE.achievements.map((mE => {
          const XE = (0, uE.c)(pE, mE.id),
            OE = Object.hasOwn(EE.unlocks, XE) ? EE.unlocks[XE] : null,
            lE = Object.hasOwn(EE.counters, XE) ? EE.counters[XE] : 0;
          return {
            key: XE,
            scope: pE,
            id: mE.id,
            title: mE.title,
            description: mE.description,
            unlockedAt: OE,
            progress: null === OE && void 0 !== mE.target ? {
              value: Math.min(lE, mE.target),
              target: mE.target
            } : null
          }
        }));
        XE.push({
          scope: pE,
          name: lE,
          current: !0,
          unlocked: OE(EE, pE),
          total: UE.length,
          achievements: [...UE.filter((EE => null !== EE.unlockedAt)), ...UE.filter((EE => null === EE.unlockedAt))]
        })
      }
      for (const uE of EE.creatorGames) uE.scope !== (null === mE || void 0 === mE ? void 0 : mE.game.scope) && XE.push({
        scope: uE.scope,
        name: uE.name,
        current: !1,
        unlocked: OE(EE, uE.scope),
        total: null,
        achievements: []
      });
      return XE
    }

    function lE(EE, mE) {
      const XE = (0, uE.f)(mE);
      if (!XE || !(0, uE.e)(XE.scope)) return null;
      const [OE] = pE(EE), lE = null !== OE && void 0 !== OE && OE.current && OE.scope === XE.scope ? OE.achievements.find((EE => EE.key === mE)) : void 0;
      return lE ? {
        ...lE,
        gameName: OE.name
      } : null
    }
  },
  44082: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE,
      d: () => DE
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(1441);
    const lE = 6e4;
    let UE = null;

    function DE() {
      const {
        userContext: EE,
        isUserContextUpdating: mE
      } = (0, pE.d)(), [XE, DE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        if (mE) return;
        let XE = !0;
        return DE(null),
          function(EE, mE) {
            var XE;
            if ((null === (XE = UE) || void 0 === XE ? void 0 : XE.userContext) === EE && mE - UE.requestedAtMs < lE) return UE.response;
            const uE = OE.b.makeSocialApiRequest("/social/get-friends-achievements", EE, {}),
              pE = {
                userContext: EE,
                response: uE,
                requestedAtMs: mE
              };
            return UE = pE, uE.catch((() => {
              UE === pE && (UE = null)
            })), uE
          }(EE, Date.now()).then((EE => {
            XE && null !== EE.achHeld && DE(EE)
          })).catch((EE => {
            console.error("Failed to load friends' achievements", EE)
          })), () => {
            XE = !1
          }
      }), [mE, EE]), XE
    }
    let qE = null;

    function CE(EE, mE) {
      if (qE) return qE(mE);
      const XE = {
        achKey: mE
      };
      return OE.b.makeSocialApiRequest("/social/get-achievement-friends", EE, XE).then((EE => EE.achFriends))
    }
  },
  44052: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      e: () => IE,
      g: () => cE
    });
    var uE = XE(86),
      OE = XE(41542),
      pE = XE(43949),
      lE = XE(44047),
      UE = XE(44059),
      DE = XE(44028),
      qE = XE(44062);
    const CE = {
        saveShowcase: UE.e,
        claim: lE.b
      },
      IE = {
        achAll: !0
      };

    function cE(EE, mE) {
      const [XE, lE] = (0, uE.useState)(null), UE = (0, uE.useRef)(EE);
      (0, uE.useEffect)((() => {
        UE.current = EE
      }), [EE]);
      const CE = (0, qE.c)(),
        IE = (0, uE.useMemo)((() => {
          var mE;
          if (null === EE || void 0 === EE || !EE.achView || !EE.achAll) return null;
          const uE = (null === XE || void 0 === XE ? void 0 : XE.over) === EE ? XE : null,
            lE = null === (mE = EE.achOwnClaimable) || void 0 === mE ? void 0 : mE.filter((EE => !(null !== uE && void 0 !== uE && uE.claimed.includes(EE))));
          let UE;
          if (lE && EE.achOwnAll) UE = function(EE, mE, XE, uE) {
            var lE;
            const UE = {
              ...mE.achClaims
            };
            for (const OE of Object.keys(mE.achUnlocks)) Object.hasOwn(UE, OE) || XE.includes(OE) || (UE[OE] = 0);
            return (0, pE.c)({
              hasRecord: (null !== (lE = EE.achView.achXp) && void 0 !== lE ? lE : 0) > 0 || Object.keys(mE.achUnlocks).length > 0,
              releasedScopes: EE.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: mE.achUnlocks,
              claims: UE,
              counters: mE.achCounters,
              showcase: EE.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, OE.h, uE)
          }(EE, EE.achOwnAll, lE, CE);
          else {
            const mE = (0, DE.b)(EE.achView, EE.achAll, EE.achReleasedScopes);
            UE = lE ? function(EE, mE, XE) {
              const uE = {
                ...EE.claims
              };
              for (const OE of mE) delete uE[OE];
              const pE = mE.filter((EE => OE.h.givesClaimAt(EE, XE))),
                lE = pE.filter((EE => OE.h.isClaimableIn(EE, [])));
              return {
                ...EE,
                hasRecord: EE.xp > 0 || Object.keys(EE.unlocks).length > 0,
                claims: uE,
                unclaimed: pE,
                claimable: lE
              }
            }(mE, lE, CE) : mE
          }
          return null !== uE && void 0 !== uE && uE.showcase ? {
            ...UE,
            showcase: uE.showcase
          } : UE
        }), [EE, XE, CE]);
      if (!mE) return {
        snapshot: IE,
        saveShowcase: null,
        claims: null
      };
      const cE = EE => {
          const mE = UE.current;
          mE && lE((XE => EE((null === XE || void 0 === XE ? void 0 : XE.over) === mE ? XE : {
            over: mE,
            showcase: null,
            claimed: []
          })))
        },
        LE = async EE => {
          if (EE.length > 0) {
            const XE = await mE.claim(EE);
            cE((EE => ({
              ...EE,
              claimed: [...EE.claimed, ...XE]
            })))
          }
        };
      return {
        snapshot: IE,
        saveShowcase: async EE => {
          const XE = await mE.saveShowcase(EE);
          cE((EE => ({
            ...EE,
            showcase: XE
          })))
        },
        claims: {
          claim: LE,
          claimAll: () => {
            var EE;
            return LE(null !== (EE = null === IE || void 0 === IE ? void 0 : IE.claimable) && void 0 !== EE ? EE : [])
          }
        }
      }
    }
  },
  44062: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(86),
      OE = XE(43993),
      pE = XE(5164);

    function lE() {
      const [EE, mE] = (0, uE.useState)(pE.C);
      return (0, uE.useEffect)((() => (0, OE.c)((() => {
        mE((0, pE.C)())
      }))), []), EE
    }
  },
  44073: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE
    });
    var uE = XE(86);

    function OE(EE) {
      let {
        pages: mE,
        bodyRef: XE,
        innerRef: OE,
        tabsRef: pE,
        mountedCount: lE,
        lastMounted: UE,
        placeFocused: DE
      } = EE;
      const qE = (0, uE.useRef)(new Map),
        [CE, IE] = (0, uE.useState)(null),
        cE = (0, uE.useRef)(CE),
        LE = (0, uE.useRef)(0),
        [ME, eE] = (0, uE.useState)(mE[0]),
        AE = null !== CE && void 0 !== CE ? CE : mE.includes(ME) ? ME : mE[0],
        PE = (0, uE.useRef)(DE);
      PE.current = DE;
      const oE = EE => {
          cE.current = EE, IE(EE)
        },
        JE = EE => {
          var mE;
          const uE = XE.current,
            OE = qE.current.get(EE);
          void 0 !== OE && (!0 !== (null === (mE = PE.current) || void 0 === mE ? void 0 : mE.call(PE, OE)) && (null === OE.previousElementSibling ? uE.scrollTop = 0 : OE.scrollIntoView({
            block: "start"
          })), LE.current = uE.scrollTop)
        },
        TE = () => {
          null !== cE.current && JE(cE.current)
        },
        yE = () => {
          const EE = XE.current,
            uE = EE.getBoundingClientRect().top,
            OE = mE.map((EE => {
              var mE, XE;
              return (null !== (mE = null === (XE = qE.current.get(EE)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().top) && void 0 !== mE ? mE : 1 / 0) - uE
            })),
            pE = null === UE && EE.scrollTop + EE.clientHeight >= EE.scrollHeight - 1;
          eE(mE[function(EE, mE) {
            if (mE) return EE.length - 1;
            const XE = EE.findLastIndex((EE => EE <= 1));
            return Math.max(0, XE)
          }(OE, pE)])
        },
        bE = () => {
          null !== cE.current && (oE(null), yE())
        };
      (0, uE.useLayoutEffect)((() => {
        null === cE.current || mE.includes(cE.current) || bE()
      })), (0, uE.useLayoutEffect)((() => {
        const EE = cE.current;
        null !== EE && (null === UE || mE.indexOf(UE) < mE.indexOf(EE)) && JE(EE)
      }), [lE]), (0, uE.useEffect)((() => {
        const EE = new ResizeObserver(TE);
        return EE.observe(XE.current), EE.observe(OE.current), () => {
          EE.disconnect()
        }
      }), []);
      const HE = (0, uE.useRef)(new Map);
      return {
        lit: AE,
        held: CE,
        jumpTo: EE => {
          oE(EE), JE(EE)
        },
        placeHeld: TE,
        sectionRef: EE => {
          let mE = HE.current.get(EE);
          return void 0 === mE && (mE = mE => {
            mE ? qE.current.set(EE, mE) : qE.current.delete(EE)
          }, HE.current.set(EE, mE)), mE
        },
        scrollerProps: {
          onScroll: () => {
            null === cE.current ? yE() : Math.abs(XE.current.scrollTop - LE.current) > 1 && bE()
          },
          onClick: EE => {
            var mE;
            null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
          },
          onFocus: EE => {
            var mE;
            const XE = null === cE.current ? null : qE.current.get(cE.current);
            !XE || XE.contains(EE.target) || null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);