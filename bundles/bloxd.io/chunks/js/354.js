export const id = 354;
export const ids = [354];
export const modules = {
  45352: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => LE
    });
    var cD = aD(70),
      mD = aD(85),
      kD = aD(1399),
      TD = aD.n(kD),
      vD = aD(5182),
      nD = aD(42857),
      sD = aD(1522),
      ID = aD(39860),
      uD = aD(2371),
      yD = aD(45356),
      SD = aD(45305),
      CD = aD(2012),
      FD = aD(1883),
      jD = aD(1911),
      VD = aD(45361),
      eD = aD(45292),
      bD = aD(409),
      WD = aD(140);
    const wD = 5;

    function MD(DD, ED) {
      return null !== ED && DD.achName.toLowerCase() === ED.toLowerCase()
    }
    var AD = aD(3979),
      PD = aD(3788),
      ND = aD(1454),
      GD = aD(2255),
      tD = aD(45366),
      KD = aD(1435);

    function HD(DD) {
      let {
        friends: ED,
        achievementKey: aD,
        companion: mD
      } = DD;
      const {
        t: kD,
        selectedLanguage: vD
      } = (0, sD.H)(), {
        userContext: nD
      } = (0, ND.d)(), [ID, uD] = (0, cD.useState)(null), [yD, SD] = (0, cD.useState)(null), CD = (0, cD.useRef)(!0);
      (0, cD.useEffect)((() => (CD.current = !0, () => {
        CD.current = !1
      })), []);
      const FD = function(DD, ED, aD) {
        const cD = (0, WD.b)(DD.achHeld, ED);
        if (!cD) return null;
        const mD = cD.achNamed.map((ED => DD.achFriends[ED]));
        null !== cD.achWith && (mD.push(DD.achFriends[cD.achWith]), mD.sort(((DD, ED) => DD.achName.localeCompare(ED.achName))));
        const kD = DD => MD(DD, aD),
          TD = mD.some(kD),
          vD = TD ? cD.achCount - 1 : cD.achCount;
        return 0 === vD ? null : {
          count: vD,
          named: mD.filter((DD => !kD(DD))).slice(0, wD),
          others: TD
        }
      }(ED, aD, mD);
      if (!FD) return null;
      const VD = (null === ID || void 0 === ID ? void 0 : ID.key) === aD ? function(DD, ED) {
          return DD.filter((DD => !MD(DD, ED)))
        }(ID.friends, mD) : null,
        eD = VD && VD.length > 0 ? VD : null,
        bD = null !== eD && void 0 !== eD ? eD : FD.named,
        AD = eD ? 0 : FD.count - FD.named.length,
        PD = eD ? eD.length : FD.count;
      return (0, KD.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, KD.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, KD.jsx)(jD.e, {
            name: "user-group"
          }), QD(kD, PD.toLocaleString(vD.code), 1 === PD, FD.others)]
        }), bD.length > 0 && (0, KD.jsxs)("span", {
          className: TD()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== eD
          }),
          children: [bD.map((DD => (0, KD.jsx)(rD, {
            friend: DD
          }, DD.achName))), AD > 0 && (0, KD.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: yD === aD,
            onClick: () => {
              if (yD === aD) return;
              const DD = aD;
              SD(DD), (0, tD.b)(nD, DD).then((ED => {
                CD.current && ED && ED.length > 0 && uD({
                  key: DD,
                  friends: ED
                })
              })).catch((DD => {
                console.error("Failed to load an achievement's friends", DD), CD.current && GD.h.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                CD.current && SD((ED => ED === DD ? null : ED))
              }))
            },
            children: kD("achievements:friendsMore", {
              count: AD.toLocaleString(vD.code)
            })
          })]
        })]
      })
    }

    function QD(DD, ED, aD, cD) {
      return cD ? aD ? DD("achievements:otherFriendsHaveOne") : DD("achievements:otherFriendsHaveMany", {
        count: ED
      }) : aD ? DD("achievements:friendsHaveOne") : DD("achievements:friendsHaveMany", {
        count: ED
      })
    }

    function rD(DD) {
      let {
        friend: ED
      } = DD;
      const aD = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => () => {
        PD.b.release(aD)
      }), []), (0, KD.jsx)("button", {
        ref: aD,
        type: "button",
        className: "AchievementFriendName",
        [PD.f]: !0,
        onClick: () => {
          const DD = (0, AD.b)(ED.achName);
          PD.b.toggle(aD, {
            playerSocialPreview: null !== DD && void 0 !== DD ? DD : qD(ED),
            isFriend: !0,
            showLocation: void 0 !== DD,
            anchor: aD.current
          })
        },
        children: ED.achName
      })
    }

    function qD(DD) {
      return {
        isError: !1,
        name: DD.achName,
        urlId: DD.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: bD.d,
        location: {
          status: "offline"
        }
      }
    }
    var BD = aD(42823),
      JD = aD(45297),
      RD = aD(45345),
      XD = aD(45283),
      oD = aD(45314),
      LD = aD(42854),
      xD = aD(1583);

    function iD(DD) {
      let {
        badge: ED,
        snapshot: aD,
        context: mD,
        shownKey: kD,
        onShowTier: vD,
        onClose: nD,
        nowMs: ID
      } = DD;
      const {
        t: yD,
        selectedLanguage: FD
      } = (0, sD.H)(), bD = (0, SD.v)(ED, kD), WD = (0, SD.o)(ED, bD), wD = null === bD.unlockedAt, MD = (0, LD.l)(yD, bD), AD = wD ? bD : ED.next, PD = null === AD || null === AD.countsIn || AD.hidden ? null : (0, LD.h)(yD, AD.countsIn, AD.scope, AD.countsInMaxPerMinute), ND = mD.rarities.get(bD.key), GD = wD || bD.toClaim ? (0, LD.M)(yD, FD.code, bD.xp) : null, tD = (0, JD.h)(yD, FD.code, bD, ID), QD = (0, cD.useRef)(null), rD = (0, cD.useRef)(null), {
        after: qD
      } = (0, uD.j)(QD, "y", bD.key), RD = (0, cD.useRef)(!0);
      return (0, cD.useEffect)((() => {
        var DD;
        null === kD || RD.current || (null === (DD = rD.current) || void 0 === DD || DD.focus());
        RD.current = !1
      }), [kD]), (0, KD.jsxs)(xD.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: QD,
        className: TD()("AchievementCabinetDetail", (0, eD.e)(bD.difficulty), {
          MoreBelow: qD
        }),
        children: [(0, KD.jsx)(CD.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: yD("notifications:close"),
          onClick: nD,
          children: (0, KD.jsx)(jD.e, {
            name: "xmark"
          })
        }), (0, KD.jsxs)("div", {
          ref: rD,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, KD.jsx)(BD.d, {
            className: "AchievementCabinetDetailIcon",
            scope: bD.scope,
            id: bD.id,
            locked: wD,
            hidden: bD.hidden
          }), (0, KD.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, KD.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, LD.E)(yD, bD)
            }), (0, KD.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, KD.jsx)("span", {
                children: (0, LD.w)(yD, bD.scope)
              }), bD.tier && (0, KD.jsx)("span", {
                children: (0, LD.x)(yD, bD.tier)
              }), (0, KD.jsx)(eD.c, {
                difficulty: bD.difficulty
              }), null !== GD && (0, KD.jsx)("span", {
                children: GD
              }), bD.toClaim && (0, KD.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: yD("achievements:toClaimTag")
              }), null !== tD && (0, KD.jsx)("span", {
                children: tD
              })]
            })]
          })]
        }), (MD || null !== PD) && (0, KD.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [MD, null !== PD && (0, KD.jsx)(lD, {
            text: PD
          })]
        }), (0, KD.jsx)(zD, {
          view: bD
        }), ND && (0, KD.jsx)(oD.d, {
          rarity: ND
        }), null !== bD.companion && (0, KD.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, KD.jsx)(jD.e, {
            name: "user-group"
          }), yD("achievements:earnedWith", {
            name: bD.companion
          })]
        }), mD.friends && (0, KD.jsx)(HD, {
          friends: mD.friends,
          achievementKey: bD.key,
          companion: bD.companion
        }), (mD.claims || mD.saveShowcase) && (0, KD.jsxs)("div", {
          className: TD()("AchievementCabinetDetailActions", {
            Hidden: wD
          }),
          children: [mD.claims && (0, KD.jsx)(VD.f, {
            badge: ED,
            claims: mD.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== ED.face.unlockedAt && mD.saveShowcase && (0, KD.jsx)(hD, {
            badge: ED,
            snapshot: aD,
            save: mD.saveShowcase
          })]
        }), WD.length > 0 && (0, KD.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: WD.map((DD => (0, KD.jsx)("li", {
            children: (0, KD.jsx)(fD, {
              view: DD,
              next: DD === ED.next,
              onPick: () => {
                vD(DD.key)
              }
            })
          }, DD.key)))
        })]
      })
    }

    function zD(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, sD.H)();
      return null !== ED.unlockedAt ? (0, KD.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: ED.undated ? aD("achievements:earned") : aD("achievements:unlockedOn", {
          date: (0, LD.c)(cD.code, ED.unlockedAt)
        })
      }) : ED.hidden ? (0, KD.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: aD("achievements:secretProgress")
      }) : ED.progress && (0, KD.jsx)(XD.e, {
        value: ED.progress.value,
        target: ED.progress.target
      })
    }

    function fD(DD) {
      let {
        view: ED,
        next: aD,
        onPick: cD
      } = DD;
      const {
        t: mD,
        selectedLanguage: kD
      } = (0, sD.H)(), vD = null === ED.unlockedAt, nD = vD ? (0, LD.M)(mD, kD.code, ED.xp) : ED.undated ? mD("achievements:earned") : (0, LD.c)(kD.code, ED.unlockedAt);
      return (0, KD.jsxs)("button", {
        type: "button",
        className: TD()("AchievementCabinetTier", (0, eD.e)(ED.difficulty), {
          Locked: vD,
          Next: aD
        }),
        onClick: cD,
        children: [(0, KD.jsx)(BD.d, {
          scope: ED.scope,
          id: ED.id,
          locked: vD,
          hidden: ED.hidden,
          lockBadge: !1
        }), (0, KD.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, KD.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, KD.jsx)("span", {
              children: (0, LD.E)(mD, ED)
            }), (0, KD.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, KD.jsx)(eD.c, {
                difficulty: ED.difficulty
              }), null !== nD && (0, KD.jsxs)("span", {
                children: [nD, ED.toClaim && (0, KD.jsxs)(KD.Fragment, {
                  children: [" \xb7 ", (0, KD.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: mD("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, KD.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, LD.l)(mD, ED)
          }), aD && (0, KD.jsx)(zD, {
            view: ED
          })]
        })]
      })
    }

    function lD(DD) {
      let {
        text: ED
      } = DD;
      return (0, KD.jsx)(FD.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, KD.jsx)("div", {
          className: "CircleInfoTooltip",
          children: ED
        }),
        children: (0, KD.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": ED,
          children: (0, KD.jsx)(jD.e, {
            name: "circle-question"
          })
        })
      })
    }

    function hD(DD) {
      let {
        badge: ED,
        snapshot: aD,
        save: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), [TD, vD] = (0, cD.useState)(!1), ID = (0, RD.d)(), [uD, yD] = (0, cD.useState)(null), VD = DD => (0, SD.b)(ED, DD), eD = aD.showcase.some(VD), bD = !eD && aD.showcase.length >= nD.c;
      return (0, KD.jsxs)(KD.Fragment, {
        children: [(0, KD.jsx)(FD.d, {
          tooltipInner: kD("achievements:showcaseFull"),
          hideTooltip: !bD,
          children: (0, KD.jsxs)(CD.Y, {
            className: "AchievementCabinetDetailAction",
            active: eD,
            disabled: bD || TD || ID,
            onClick: () => {
              const DD = ED.face.key;
              vD(!0), yD(null), mD(eD ? aD.showcase.filter((DD => !VD(DD))) : [...aD.showcase, DD]).catch((ED => {
                console.warn("Couldn't save the achievement showcase", ED), yD(DD)
              })).finally((() => {
                vD(!1)
              }))
            },
            children: [(0, KD.jsx)(jD.e, {
              name: "star"
            }), kD(eD ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), uD === ED.face.key && (0, KD.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: kD("achievements:showcaseFailed")
        })]
      })
    }
    var YD = aD(148);
    const UD = (0, cD.memo)((function(DD) {
      let {
        badge: ED,
        rarities: aD,
        picked: cD,
        onPick: mD,
        dragProps: kD,
        endsIn: vD = null,
        caption: nD = null
      } = DD;
      const {
        t: ID,
        selectedLanguage: uD
      } = (0, sD.H)(), {
        face: yD
      } = ED, CD = ED.tiers.length > 1, FD = aD.get(yD.key), jD = (0, SD.e)(ED), VD = null !== jD, eD = [(0, LD.E)(ID, yD), ...FD ? [(0, LD.v)(ID, uD.code, FD)] : [], ...VD ? [ID("achievements:toClaimTag")] : [], ...vD ? [(0, LD.r)(ID, uD.code, vD)] : [], ...null !== nD ? [nD] : []].join(" \xb7 ");
      return (0, KD.jsxs)("button", {
        ...kD,
        type: "button",
        className: TD()("AchievementCabinetBadge", {
          Picked: cD,
          ToClaim: VD
        }),
        "aria-pressed": cD,
        title: eD,
        onClick: DD => {
          mD(ED.key, DD.currentTarget)
        },
        children: [(0, KD.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, KD.jsx)(BD.d, {
            scope: yD.scope,
            id: yD.id,
            locked: null === yD.unlockedAt,
            hidden: yD.hidden,
            lockBadge: !1
          }), jD && (0, KD.jsx)("span", {
            className: TD()("AchievementCabinetBadgeClaim", {
              Here: jD.here
            })
          }), vD && (0, KD.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, LD.B)(ID, uD.code, vD)
          }), CD && (0, KD.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: ED.tiers.map((DD => (0, KD.jsx)("span", {
              className: TD()("AchievementCabinetBadgeTier", {
                Earned: null !== DD.unlockedAt,
                ToClaim: DD.toClaim
              })
            }, DD.key)))
          })]
        }), null !== nD && (0, KD.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: nD
        })]
      })
    }), pD);

    function pD(DD, ED) {
      let {
        endsIn: aD = null,
        ...cD
      } = DD, {
        endsIn: mD = null,
        ...kD
      } = ED;
      return (0, YD.cd)(cD, kD) && (0, YD.cd)(aD, mD)
    }
    var gD = aD(45309);

    function ZD(DD) {
      let {
        snapshot: ED,
        set: aD,
        badges: cD,
        summary: mD,
        retiresAtMs: kD,
        nowMs: vD,
        rarities: nD,
        picked: ID,
        onPick: uD,
        dragProps: yD,
        sectionRef: SD
      } = DD;
      const {
        t: CD,
        selectedLanguage: FD
      } = (0, sD.H)(), VD = FD.code, eD = (0, gD.n)(ED, aD.scope), bD = null === kD || mD.mastered ? null : (0, JD.c)(kD, vD), WD = CD("achievements:toClaim", {
        count: mD.toClaim.toLocaleString(VD)
      });
      return (0, KD.jsxs)("section", {
        ref: SD,
        className: "AchievementCabinetShelf",
        children: [(0, KD.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [mD.mastered && (0, KD.jsx)(jD.e, {
            name: "crown"
          }), (0, KD.jsx)("span", {
            children: (0, LD.w)(CD, aD.scope)
          }), eD > 0 && (0, KD.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === eD ? CD("achievements:secretsEarnedOne") : CD("achievements:secretsEarnedMany", {
              count: eD.toLocaleString(VD)
            })
          }), bD && (0, KD.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, LD.r)(CD, VD, bD)
          }), (0, KD.jsx)("span", {
            className: TD()("AchievementCabinetShelfCount", {
              Mastered: mD.mastered
            }),
            children: CD("achievements:unlockedCount", {
              unlocked: mD.unlocked,
              total: mD.total
            })
          }), mD.toClaim > 0 && (0, KD.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: WD,
            "aria-label": WD,
            children: mD.toClaim.toLocaleString(VD)
          })]
        }), (0, KD.jsx)(xD.c, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: cD.map((DD => {
            const ED = (0, JD.e)(DD, vD);
            return (0, KD.jsx)(UD, {
              badge: DD,
              rarities: nD,
              picked: DD === ID,
              onPick: uD,
              dragProps: yD(DD),
              endsIn: null === ED || ED === kD ? null : (0, JD.c)(ED, vD)
            }, DD.key)
          }))
        })]
      })
    }

    function OD(DD) {
      let {
        groups: ED,
        rarities: aD,
        picked: cD,
        onPick: mD,
        dragProps: kD
      } = DD;
      const {
        t: TD,
        selectedLanguage: vD
      } = (0, sD.H)();
      return (0, KD.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, KD.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, KD.jsx)("span", {
            children: TD("achievements:limitedTime")
          })
        }), ED.map((DD => {
          var ED;
          let {
            set: nD,
            badges: sD
          } = DD;
          return (0, KD.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [nD && (0, KD.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, LD.w)(TD, nD.scope)
            }), (0, KD.jsx)(xD.c, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: sD.map((DD => {
                const ED = (0, JD.j)(DD.face.definition);
                return (0, KD.jsx)(UD, {
                  badge: DD,
                  rarities: aD,
                  picked: DD === cD,
                  onPick: mD,
                  dragProps: kD(DD),
                  caption: null === ED ? null : (0, LD.d)(vD.code, ED)
                }, DD.key)
              }))
            })]
          }, null !== (ED = null === nD || void 0 === nD ? void 0 : nD.scope) && void 0 !== ED ? ED : "")
        }))]
      })
    }
    var dD = aD(45374),
      DE = aD(39866);

    function EE(DD) {
      let {
        tabs: ED,
        onPick: aD
      } = DD;
      const mD = (0, cD.useRef)(null),
        kD = ED.map((DD => DD.value)).join(),
        {
          before: vD,
          after: nD
        } = (0, uD.j)(mD, "x", kD),
        sD = (DD, ED) => {
          const aD = mD.current,
            cD = DD * aD.clientWidth * .75,
            kD = (0, uD.h)(aD, "x", aD.scrollLeft + cD),
            TD = DD < 0 ? aD.firstElementChild : aD.lastElementChild;
          (DD < 0 ? !kD.before : !kD.after) && TD instanceof HTMLElement && document.activeElement === ED && CSS.supports("selector(:focus-visible)") && ED.matches(":focus-visible") && TD.focus({
            preventScroll: !0
          }), aD.scrollBy({
            left: cD,
            behavior: "smooth"
          })
        };
      return (0, KD.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [vD && (0, KD.jsx)(aE, {
          direction: -1,
          onClick: sD
        }), (0, KD.jsx)("div", {
          ref: mD,
          className: TD()("AchievementSetPicker", {
            FadeBefore: vD,
            FadeAfter: nD
          }),
          children: ED.map((DD => (0, KD.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: CD.bb,
            onClick: () => {
              aD(DD.value)
            },
            children: [(0, KD.jsx)(DE.e, {
              icon: DD.icon
            }), DD.label]
          }, DD.value)))
        }), nD && (0, KD.jsx)(aE, {
          direction: 1,
          onClick: sD
        })]
      })
    }

    function aE(DD) {
      let {
        direction: ED,
        onClick: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, KD.jsx)("button", {
        type: "button",
        className: TD()("AchievementSetPickerArrow", ED < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": cD(ED < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: DD => {
          aD(ED, DD.currentTarget)
        },
        children: (0, KD.jsx)(jD.e, {
          name: ED < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var cE = aD(45381);
    const mE = "Held";

    function kE(DD) {
      return DD.classList.contains(mE)
    }

    function TE(DD) {
      DD.classList.remove(mE), DD.style.flexBasis = ""
    }

    function vE(DD, ED, aD) {
      const cD = function(DD, ED, aD) {
        const cD = DD.scrollHeight - ED.offsetHeight - aD;
        return DD.scrollTop + DD.clientHeight - cD
      }(DD, ED, aD);
      return cD <= 0 ? null : Math.max(0, Math.ceil(cD - aD))
    }

    function nE(DD, ED) {
      null !== ED ? (DD.classList.add(mE), DD.style.flexBasis = `${ED}px`) : TE(DD)
    }

    function sE(DD, ED, aD) {
      if (!kE(ED)) return;
      const cD = vE(DD, ED, aD);
      (null === cD || cD < ED.offsetHeight) && nE(ED, cD)
    }

    function IE(DD, ED, aD) {
      const mD = (0, cD.useRef)(null),
        kD = (0, cD.useCallback)((() => parseFloat(getComputedStyle(ED.current).rowGap) || 0), [ED]),
        TD = (0, cD.useCallback)((() => {
          var ED, aD, cD;
          ED = DD.current, aD = mD.current, cD = kD(), aD.offsetHeight > 0 && nE(aD, vE(ED, aD, cD))
        }), [DD, kD]),
        vD = (0, cD.useCallback)((() => {
          TE(mD.current)
        }), []),
        nD = (0, cD.useCallback)((() => {
          kE(mD.current) && sE(DD.current, mD.current, kD())
        }), [DD, kD]);
      return (0, cD.useEffect)((() => {
        const cD = DD.current,
          TD = ED.current;
        if (null === cD || null === TD) return;
        let vD = 0;
        const nD = new ResizeObserver((() => {
          cancelAnimationFrame(vD), vD = requestAnimationFrame((() => {
            const DD = mD.current;
            null !== DD && kE(DD) && (window.matchMedia(aD).matches ? sE(cD, DD, kD()) : TE(DD))
          }))
        }));
        return nD.observe(cD), nD.observe(TD), () => {
          nD.disconnect(), cancelAnimationFrame(vD)
        }
      }), [DD, ED, aD, kD]), {
        spaceRef: mD,
        closing: TD,
        release: vD,
        onShelvesScroll: nD
      }
    }

    function uE(DD, ED, aD) {
      const cD = [...DD];
      return aD < cD.length ? [cD[ED], cD[aD]] = [cD[aD], cD[ED]] : cD.push(...cD.splice(ED, 1)), cD
    }

    function yE(DD, ED, aD) {
      let cD;
      if ("shelf" === ED.from) {
        if (null === ED.badge.face.unlockedAt || "off" === aD) return null;
        cD = function(DD, ED, aD) {
          const cD = DD.findIndex((DD => (0, SD.b)(ED, DD))),
            mD = [...DD];
          return -1 !== cD ? (mD[cD] = ED.face.key, uE(mD, cD, aD)) : (aD < mD.length ? mD[aD] = ED.face.key : mD.push(ED.face.key), mD)
        }(DD, ED.badge, aD)
      } else {
        if (ED.index < 0 || ED.index >= DD.length) return null;
        const {
          index: mD
        } = ED;
        cD = "off" === aD ? DD.filter(((DD, ED) => ED !== mD)) : uE(DD, mD, aD)
      }
      return cD.length === DD.length && cD.every(((ED, aD) => ED === DD[aD])) || cD.length > nD.c ? null : cD
    }
    const SE = 400,
      CE = 8,
      FE = 24,
      jE = 48,
      VE = .84,
      eE = 50,
      bE = "data-achievement-drop",
      WE = {
        phase: "idle"
      },
      wE = {
        type: "none"
      };

    function ME(DD, ED) {
      return {
        state: DD,
        effect: ED
      }
    }

    function AE(DD) {
      return ME(WE, "dragging" === DD.phase ? {
        type: "cancel"
      } : "pending" === DD.phase ? {
        type: "release"
      } : wE)
    }

    function PE(DD, ED, aD) {
      return Math.hypot(ED - DD.startX, aD - DD.startY) > CE
    }

    function NE(DD) {
      return String(DD)
    }
    var GE = aD(13822);
    const tE = 600,
      KE = 150;

    function HE(DD, ED) {
      var aD, cD, mD;
      return "off" === (mD = null === (aD = document.elementFromPoint(DD, ED)) || void 0 === aD || null === (cD = aD.closest(`[${bE}]`)) || void 0 === cD ? void 0 : cD.getAttribute(bE)) || "row" === mD ? mD : null !== mD && void 0 !== mD && /^\d+$/.test(mD) ? Number(mD) : null
    }

    function QE(DD) {
      const ED = new AbortController;
      window.addEventListener("click", (aD => {
        aD.target instanceof Node && DD.contains(aD.target) && (aD.preventDefault(), aD.stopPropagation()), ED.abort()
      }), {
        capture: !0,
        signal: ED.signal
      }), setTimeout((() => {
        ED.abort()
      }), tE)
    }

    function rE(DD, ED, aD, cD, mD, kD, TD) {
      let vD, nD = WE,
        sD = 0,
        ID = 0,
        uD = null,
        yD = {
          x: DD.clientX,
          y: DD.clientY
        },
        SD = !1,
        CD = !1;
      const FD = new AbortController,
        jD = DD.target instanceof Node && DD.target !== ED ? DD.target : null;
      null === jD || void 0 === jD || jD.addEventListener("touchmove", mD, {
        passive: !1,
        signal: FD.signal
      });
      const VD = () => {
          if (null === uD) return null;
          const DD = (ED = yD.x, aD = yD.y, cD = uD.height, {
            x: ED,
            y: aD - FE - cD / 2
          });
          var ED, aD, cD;
          uD.moveTo(DD.x, DD.y);
          const mD = HE(DD.x, DD.y);
          return CD = "number" === typeof mD || "row" === mD, "row" === mD ? null : mD
        },
        eD = (DD, ED) => {
          yD = {
            x: DD,
            y: ED
          }, kD().over(aD, VD())
        },
        bD = DD => {
          const ED = DD - ID;
          if (ID = DD, sD = requestAnimationFrame(bD), null === cD || !SD || CD) return;
          const aD = cD.getBoundingClientRect(),
            mD = cD.scrollTop;
          cD.scrollTop += function(DD, ED, aD, cD) {
            const mD = Math.min(jE, (aD - ED) / 3);
            if (mD <= 0) return 0;
            const kD = DD < ED + mD ? -(ED + mD - DD) : DD > aD - mD ? DD - (aD - mD) : 0;
            if (0 === kD) return 0;
            const TD = Math.ceil(VE * Math.min(cD, eE) * Math.min(1, Math.abs(kD) / mD));
            return Math.sign(kD) * TD
          }(yD.y, aD.top, aD.bottom, ED), cD.scrollTop !== mD && eD(yD.x, yD.y)
        },
        WD = DD => {
          var aD;
          clearTimeout(vD), cancelAnimationFrame(sD), FD.abort(), null === (aD = uD) || void 0 === aD || aD.remove(), uD = null, DD && QE(ED), TD()
        },
        wD = DD => {
          switch (DD.type) {
            case "none":
              return;
            case "wait":
              return void(vD = setTimeout((() => {
                MD({
                  type: "hold"
                })
              }), SE));
            case "release":
              return void WD(!1);
            case "pickUp":
              return GE.i.play("badgePickedUp"), uD = function(DD) {
                var ED, aD;
                const cD = null !== (ED = DD.querySelector(".AchievementIcon")) && void 0 !== ED ? ED : DD,
                  mD = document.createElement("div");
                mD.className = "AchievementShowcaseTouchDragBadge", mD.style.fontSize = getComputedStyle(DD).fontSize, mD.append(cD.cloneNode(!0)), (null !== (aD = DD.closest(".AchievementCabinetView")) && void 0 !== aD ? aD : document.body).append(mD);
                const kD = mD.getBoundingClientRect();
                return {
                  height: kD.height,
                  moveTo: (DD, ED) => {
                    mD.style.transform = `translate(${DD-kD.left-kD.width/2}px, ${ED-kD.top-kD.height/2}px)`
                  },
                  remove: () => {
                    mD.remove()
                  }
                }
              }(ED), kD().pickUp(aD), eD(DD.x, DD.y), void(sD = requestAnimationFrame((DD => {
                ID = DD, bD(DD)
              })));
            case "drag":
              return SD = DD.moved, void eD(DD.x, DD.y);
            case "drop": {
              yD = {
                x: DD.x,
                y: DD.y
              };
              const ED = VD();
              return WD(!0), void kD().drop(aD, ED)
            }
            case "cancel":
              return WD(!0), void kD().cancel();
            case "tap":
              return WD(!1), kD().cancel(), ED.click(), void QE(ED)
          }
        },
        MD = DD => {
          const ED = function(DD, ED) {
            switch (ED.type) {
              case "press": {
                if ("idle" !== DD.phase) return ME(DD, wE);
                const {
                  pointerId: aD,
                  x: cD,
                  y: mD
                } = ED;
                return ME({
                  phase: "pending",
                  pointerId: aD,
                  startX: cD,
                  startY: mD,
                  x: cD,
                  y: mD
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === DD.phase || ED.pointerId === DD.pointerId ? ME(DD, wE) : AE(DD);
              case "move": {
                if ("idle" === DD.phase || ED.pointerId !== DD.pointerId) return ME(DD, wE);
                const {
                  x: aD,
                  y: cD
                } = ED;
                if ("pending" === DD.phase) return PE(DD, aD, cD) ? AE(DD) : ME({
                  ...DD,
                  x: aD,
                  y: cD
                }, wE);
                const mD = DD.moved || PE(DD, aD, cD);
                return ME({
                  ...DD,
                  moved: mD
                }, {
                  type: "drag",
                  x: aD,
                  y: cD,
                  moved: mD
                })
              }
              case "hold":
                return "pending" !== DD.phase ? ME(DD, wE) : ME({
                  phase: "dragging",
                  pointerId: DD.pointerId,
                  startX: DD.startX,
                  startY: DD.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: DD.x,
                  y: DD.y
                });
              case "up":
                return "idle" === DD.phase || ED.pointerId !== DD.pointerId ? ME(DD, wE) : "pending" === DD.phase ? ME(WE, {
                  type: "release"
                }) : ME(WE, DD.moved || PE(DD, ED.x, ED.y) ? {
                  type: "drop",
                  x: ED.x,
                  y: ED.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === DD.phase || void 0 !== ED.pointerId && ED.pointerId !== DD.pointerId ? ME(DD, wE) : AE(DD)
            }
          }(nD, DD);
          nD = ED.state, wD(ED.effect)
        },
        {
          signal: AD
        } = FD;
      return window.addEventListener("pointerdown", (DD => {
        MD({
          type: "pointerDown",
          pointerId: DD.pointerId
        })
      }), {
        capture: !0,
        signal: AD
      }), window.addEventListener("pointermove", (DD => {
        MD({
          type: "move",
          pointerId: DD.pointerId,
          x: DD.clientX,
          y: DD.clientY
        })
      }), {
        signal: AD
      }), window.addEventListener("pointerup", (DD => {
        MD({
          type: "up",
          pointerId: DD.pointerId,
          x: DD.clientX,
          y: DD.clientY
        })
      }), {
        signal: AD
      }), window.addEventListener("pointercancel", (DD => {
        MD({
          type: "cancel",
          pointerId: DD.pointerId
        })
      }), {
        signal: AD
      }), window.addEventListener("contextmenu", (DD => {
        DD.preventDefault()
      }), {
        capture: !0,
        signal: AD
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && MD({
          type: "cancel"
        })
      }), {
        signal: AD
      }), window.addEventListener("blur", (() => {
        MD({
          type: "cancel"
        })
      }), {
        signal: AD
      }), MD({
        type: "press",
        pointerId: DD.pointerId,
        x: DD.clientX,
        y: DD.clientY
      }), {
        dispatch: MD,
        dragging: () => "dragging" === nD.phase
      }
    }

    function qE(DD, ED, aD) {
      const [mD, kD] = (0, cD.useState)(null), [TD, vD] = (0, cD.useState)(null), [nD, sD] = (0, cD.useState)((() => window.matchMedia("(pointer: fine)").matches)), ID = (0, cD.useRef)(void 0), uD = (0, cD.useCallback)((() => {
        clearTimeout(ID.current), kD(null), vD(null)
      }), []), yD = function(DD, ED) {
        const aD = (0, cD.useRef)(ED);
        aD.current = ED;
        const mD = (0, cD.useRef)(null),
          kD = (0, cD.useCallback)((() => {
            var DD;
            null === (DD = mD.current) || void 0 === DD || DD.dispatch({
              type: "cancel"
            })
          }), []);
        (0, cD.useEffect)((() => kD), [kD]);
        const TD = (0, cD.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, cD.useEffect)((() => {
          const ED = DD.current;
          if (null === ED) return;
          const aD = new AbortController,
            {
              signal: cD
            } = aD;
          return ED.addEventListener("scroll", (() => {
            TD.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: cD
          }), ED.addEventListener("pointercancel", (() => {
            TD.current.swiped = !0
          }), {
            signal: cD
          }), window.addEventListener("pointerup", (() => {
            TD.current.swiped = !1
          }), {
            signal: cD
          }), () => {
            aD.abort()
          }
        }), [DD]);
        const vD = (0, cD.useCallback)((DD => {
            var ED;
            null !== (ED = mD.current) && void 0 !== ED && ED.dragging() && DD.cancelable && DD.preventDefault()
          }), []),
          nD = (0, cD.useCallback)((DD => {
            null === DD || void 0 === DD || DD.addEventListener("touchmove", vD, {
              passive: !1
            })
          }), [vD]);
        return {
          press: (0, cD.useCallback)(((ED, cD, kD) => {
            if (!ED.isPrimary || null !== mD.current) return;
            if (TD.current.swiped && performance.now() - TD.current.lastScrollAt < KE) return;
            const nD = rE(ED, cD, kD, DD.current, vD, (() => aD.current), (() => {
              mD.current === nD && (mD.current = null)
            }));
            mD.current = nD
          }), [DD, vD]),
          cancel: kD,
          scrollBlocker: nD
        }
      }(aD, {
        pickUp: kD,
        over: (ED, aD) => {
          vD(null !== aD && null !== yE(DD, ED, aD) ? aD : null)
        },
        drop: (aD, cD) => {
          const mD = null === cD ? null : yE(DD, aD, cD);
          uD(), null !== mD && (null === ED || void 0 === ED || ED(mD))
        },
        cancel: uD
      }), SD = DD.join("\n"), {
        cancel: CD
      } = yD;
      (0, cD.useEffect)((() => {
        CD(), clearTimeout(ID.current), kD(null), vD(null)
      }), [SD, CD]);
      const FD = ED => null === mD ? null : yE(DD, mD, ED),
        jD = DD => ({
          [bE]: NE(DD),
          onDragOver: ED => {
            ED.currentTarget.contains(ED.target) && (ED.stopPropagation(), null !== FD(DD) ? (ED.preventDefault(), ED.dataTransfer.dropEffect = "move", vD(DD)) : vD(null))
          },
          onDragLeave: ED => {
            (function(DD) {
              const {
                relatedTarget: ED,
                currentTarget: aD,
                clientX: cD,
                clientY: mD
              } = DD;
              if (ED instanceof Node) return !aD.contains(ED);
              const kD = aD.getBoundingClientRect();
              return cD < kD.left || cD >= kD.right || mD < kD.top || mD >= kD.bottom
            })(ED) && vD((ED => ED === DD ? null : ED))
          },
          onDrop: aD => {
            aD.preventDefault(), aD.stopPropagation();
            const cD = FD(DD);
            uD(), null !== cD && (null === ED || void 0 === ED || ED(cD))
          }
        }),
        {
          press: VD,
          scrollBlocker: eD
        } = yD,
        bD = (0, cD.useCallback)((DD => ({
          ref: eD,
          draggable: nD,
          onPointerDown: ED => {
            sD("mouse" === ED.pointerType), "mouse" !== ED.pointerType && VD(ED.nativeEvent, ED.currentTarget, DD)
          },
          onDragStart: ED => {
            ! function(DD) {
              DD.dataTransfer.effectAllowed = "move", DD.dataTransfer.setData("text/plain", "")
            }(ED), clearTimeout(ID.current), ID.current = setTimeout((() => {
              kD(DD)
            }))
          },
          onDragEnd: uD
        })), [eD, nD, VD, uD]),
        WD = (0, cD.useMemo)((() => {
          const DD = new WeakMap;
          return ED => {
            let aD = DD.get(ED);
            return void 0 === aD && (aD = bD({
              from: "shelf",
              badge: ED
            }), DD.set(ED, aD)), aD
          }
        }), [bD]);
      return {
        shelfBadge: DD => null !== ED && null !== DD.face.unlockedAt ? WD(DD) : void 0,
        slot: (DD, aD) => ({
          props: null === ED ? {} : {
            ...aD ? bD({
              from: "showcase",
              index: DD
            }) : {},
            ...jD(DD)
          },
          dragged: "showcase" === (null === mD || void 0 === mD ? void 0 : mD.from) && mD.index === DD,
          target: null !== FD(DD),
          over: TD === DD
        }),
        row: () => null === ED ? {} : {
          [bE]: NE("row"),
          onDragOver: DD => {
            DD.stopPropagation(), vD(null)
          },
          onDrop: DD => {
            DD.stopPropagation()
          }
        },
        off: () => null === ED ? {} : jD("off")
      }
    }
    const BE = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      JE = .6,
      RE = 120,
      XE = "creatorGames";

    function oE(DD, ED) {
      return ED.offsetHeight + (parseFloat(getComputedStyle(DD).rowGap) || 0)
    }

    function LE(DD) {
      let {
        snapshot: ED,
        context: aD,
        openOnKey: kD = null,
        tabsInMenuBar: CD
      } = DD;
      const {
        t: FD
      } = (0, sD.H)(), [jD, VD] = (0, cD.useState)(null), eD = (0, cD.useRef)(null), bD = (0, cD.useRef)(null), WD = (0, cD.useRef)(null), wD = (0, cD.useRef)(null), MD = (0, cD.useRef)(null), AD = (0, cD.useRef)(null), PD = (0, JD.q)(ED.shown.sets), ND = (0, cD.useMemo)((() => (0, SD.h)(ED, PD)), [ED, PD]), GD = ND.map((DD => DD.scope)).join(), tD = void 0 === ED.otherPlayer || null !== aD.saveShowcase, HD = function(DD, ED) {
        const [aD, mD] = (0, cD.useState)(null), kD = ED && !1 !== aD, {
          cabinet: TD,
          column: vD,
          showcase: nD,
          shelves: sD
        } = DD;
        (0, cD.useLayoutEffect)((() => {
          const DD = TD.current,
            ED = vD.current,
            aD = nD.current;
          if (null === DD || null === ED || null === aD) return;
          const cD = () => {
            const cD = window.matchMedia(BE).matches ? DD.clientHeight * JE : 0;
            mD(ED.clientHeight - cD - oE(ED, aD) >= RE)
          };
          cD();
          const kD = new ResizeObserver(cD);
          return kD.observe(ED), kD.observe(aD), () => {
            kD.disconnect()
          }
        }), [TD, vD, nD, kD]);
        const ID = (0, cD.useRef)(null);
        return (0, cD.useLayoutEffect)((() => {
          if (null === aD) return;
          const DD = ID.current;
          if (ID.current = kD, !1 !== DD || !kD) return;
          const ED = vD.current,
            cD = nD.current,
            mD = sD.current,
            TD = null === mD || void 0 === mD ? void 0 : mD.querySelector(".AchievementCabinetBadge.Picked");
          if (ED && cD && mD && TD) {
            const DD = TD.getBoundingClientRect(),
              aD = mD.getBoundingClientRect().top - DD.top;
            aD > 0 && aD < oE(ED, cD) + DD.height && (mD.scrollTop -= aD)
          }
        }), [vD, nD, sD, kD, aD]), kD
      }({
        cabinet: MD,
        column: WD,
        showcase: wD,
        shelves: eD
      }, tD && ED.showcase.length > 0), QD = (0, cD.useMemo)((() => (0, JD.f)(ED, PD)), [ED, PD]), {
        after: rD
      } = (0, uD.j)(eD, "y", `${GD}|${HD}|${QD.length>0}`), {
        saveShowcase: qD
      } = aD, XD = (0, RD.d)(), oD = qE(ED.showcase, qD && !XD ? DD => {
        qD(DD).catch((DD => {
          console.warn("Couldn't save the achievement showcase", DD)
        }))
      } : null, eD), xD = (0, cD.useMemo)((() => ND.map((DD => ({
        set: DD,
        badges: (0, SD.s)(ED, DD, PD),
        summary: (0, gD.s)(ED, DD, PD),
        retiresAtMs: (0, JD.n)(DD)
      })))), [ED, ND, PD]), zD = (0, cD.useMemo)((() => [...xD, ...QD].flatMap((DD => DD.badges))), [xD, QD]), [fD] = (0, cD.useState)((() => null !== kD && (0, SD.d)(zD, kD) ? kD : null)), [lD, hD] = (0, cD.useState)((() => {
        const DD = null === fD ? null : (0, SD.d)(zD, fD);
        return null === fD || null === DD || DD.face.key === fD ? null : {
          badgeKey: DD.key,
          tierKey: fD
        }
      })), [YD, UD] = (0, cD.useState)(null !== fD), [pD, DE] = (0, cD.useState)((() => ({
        withRecord: ED.hasRecord,
        key: null !== fD && void 0 !== fD ? fD : (0, SD.m)(ED, xD[0].badges)
      })));
      !pD.withRecord && ED.hasRecord && DE({
        withRecord: !0,
        key: null !== fD && void 0 !== fD ? fD : (0, SD.m)(ED, xD[0].badges)
      }), (0, cD.useEffect)((() => {
        if (null === fD) return;
        const DD = requestAnimationFrame((() => {
          var DD;
          const ED = null === (DD = eD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
          null === ED || void 0 === ED || ED.scrollIntoView({
            block: window.matchMedia(BE).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(DD)
        }
      }), []);
      const aE = IE(eD, bD, BE),
        mE = aE.release,
        kE = null !== jD && void 0 !== jD ? jD : pD.key,
        TE = null === kE ? null : (0, SD.d)(zD, kE),
        vE = (0, cD.useCallback)(((DD, ED) => {
          mE(), VD(DD), hD(null), UD(!0), null !== ED && window.matchMedia(BE).matches && requestAnimationFrame((() => {
            ED.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [mE]),
        nE = xD.map((DD => {
          let {
            set: ED,
            summary: aD
          } = DD;
          return {
            value: ED.scope,
            icon: aD.mastered ? "crown" : ED.scope === vD.db ? "user" : "gamepad",
            label: (0, LD.w)(FD, ED.scope)
          }
        }));
      (0, cE.e)(ED).length > 0 && nE.push({
        value: XE,
        icon: "hammer",
        label: FD("achievements:creatorGames")
      });
      const sE = (0, yD.d)({
          pages: nE.map((DD => DD.value)),
          bodyRef: eD,
          innerRef: bD,
          tabsRef: AD,
          mountedCount: nE.length,
          lastMounted: null
        }),
        uE = DD => {
          if (DD !== XE) {
            var ED, aD;
            const cD = xD.find((ED => ED.set.scope === DD)).badges,
              mD = null !== (ED = (0, SD.j)(cD)) && void 0 !== ED ? ED : null === (aD = cD[0]) || void 0 === aD ? void 0 : aD.key;
            mD && (VD(mD), hD(null))
          }
          mE(), (0, mD.flushSync)((() => {
            UD(!1)
          })), sE.jumpTo(DD)
        },
        yE = tD && (0, KD.jsxs)("div", {
          ...oD.row(),
          ref: wD,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: nD.c
          }, ((DD, aD) => {
            const cD = aD < ED.showcase.length ? (0, gD.g)(ED, ED.showcase[aD]) : null,
              mD = oD.slot(aD, null !== cD),
              kD = {
                ...mD.props,
                className: TD()("AchievementCabinetShowcaseSlot", {
                  Dragged: mD.dragged,
                  DropTarget: mD.target,
                  DropOver: mD.over
                })
              };
            return cD ? (0, KD.jsx)("button", {
              ...kD,
              type: "button",
              onClick: DD => {
                vE(cD.key, HD ? null : DD.currentTarget)
              },
              children: (0, KD.jsx)(BD.d, {
                scope: cD.scope,
                id: cD.id,
                locked: !1
              })
            }, aD) : (0, KD.jsx)("span", {
              ...kD
            }, aD)
          })), (0, KD.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: FD("achievements:showcaseLabel")
          })]
        });
      return (0, KD.jsxs)("div", {
        ref: MD,
        className: TD()("AchievementCabinetView", {
          SheetOpen: YD && null !== TE
        }),
        children: [!CD && (0, KD.jsx)(EE, {
          tabs: nE,
          onPick: uE
        }), (0, KD.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, KD.jsxs)("div", {
            ...oD.off(),
            ref: WD,
            className: "AchievementCabinetShelvesColumn",
            children: [HD && yE, (0, KD.jsx)("div", {
              ...sE.scrollerProps,
              onScroll: () => {
                aE.onShelvesScroll(), sE.scrollerProps.onScroll()
              },
              ref: eD,
              className: TD()("AchievementCabinetShelves", {
                MoreBelow: rD
              }),
              children: (0, KD.jsxs)("div", {
                ref: bD,
                className: "AchievementCabinetShelvesInner",
                children: [CD && (0, KD.jsx)(ID.b, {
                  tabs: nE,
                  value: sE.lit,
                  ariaLabel: FD("achievementsTab:name"),
                  reselectable: !0,
                  onChange: uE,
                  rowRef: AD
                }), !HD && yE, xD.map((DD => {
                  let {
                    set: cD,
                    badges: mD,
                    summary: kD,
                    retiresAtMs: TD
                  } = DD;
                  return (0, KD.jsx)(ZD, {
                    snapshot: ED,
                    set: cD,
                    badges: mD,
                    summary: kD,
                    retiresAtMs: TD,
                    nowMs: PD,
                    rarities: aD.rarities,
                    picked: TE,
                    onPick: vE,
                    dragProps: oD.shelfBadge,
                    sectionRef: sE.sectionRef(cD.scope)
                  }, cD.scope)
                })), QD.length > 0 && (0, KD.jsx)(OD, {
                  groups: QD,
                  rarities: aD.rarities,
                  picked: TE,
                  onPick: vE,
                  dragProps: oD.shelfBadge
                }), (0, KD.jsx)("div", {
                  ref: sE.sectionRef(XE),
                  children: (0, KD.jsx)(dD.e, {
                    snapshot: ED
                  })
                }), (0, KD.jsx)("div", {
                  ref: aE.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), TE && (0, KD.jsx)(iD, {
            badge: TE,
            snapshot: ED,
            context: aD,
            shownKey: (null === lD || void 0 === lD ? void 0 : lD.badgeKey) === TE.key ? lD.tierKey : null,
            onShowTier: DD => {
              hD({
                badgeKey: TE.key,
                tierKey: DD
              })
            },
            onClose: () => {
              aE.closing(), UD(!1)
            },
            nowMs: PD
          }, TE.key)]
        })]
      })
    }
  },
  45361: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD,
      f: () => ID,
      h: () => sD
    });
    var cD = aD(70),
      mD = aD(1522),
      kD = aD(2012),
      TD = aD(45305),
      vD = aD(42854),
      nD = aD(1435);

    function sD(DD) {
      const [ED, aD] = (0, cD.useState)(null), [mD, kD] = (0, cD.useState)(null);
      return {
        claiming: ED === DD,
        failed: mD === DD,
        send: ED => {
          aD(DD), kD(null), ED().catch((ED => {
            console.warn("Couldn't claim achievements", ED), kD(DD)
          })).finally((() => {
            aD((ED => ED === DD ? null : ED))
          }))
        }
      }
    }

    function ID(DD) {
      let {
        badge: ED,
        claims: aD,
        className: cD,
        failedClassName: ID
      } = DD;
      const {
        t: uD,
        selectedLanguage: yD
      } = (0, mD.H)(), SD = sD(ED.key), CD = (0, TD.e)(ED);
      return CD ? CD.here ? (0, nD.jsxs)(nD.Fragment, {
        children: [(0, nD.jsx)(kD.m, {
          className: cD,
          disabled: SD.claiming,
          onClick: () => {
            SD.send((() => aD.claim(CD.keys)))
          },
          children: [uD("achievements:claim"), ...(0, vD.I)(uD, yD.code, CD.xp, CD.rewards)].join(" \xb7 ")
        }), SD.failed && (0, nD.jsx)("span", {
          className: ID,
          children: uD("achievements:claimFailed")
        })]
      }) : (0, nD.jsx)(kD.m, {
        className: cD,
        disabled: !0,
        children: uD("achievements:claimIn", {
          game: (0, vD.w)(uD, ED.face.scope)
        })
      }) : null
    }

    function uD(DD) {
      let {
        snapshot: ED,
        claims: aD,
        className: cD,
        failedClassName: TD
      } = DD;
      const {
        t: vD,
        selectedLanguage: ID
      } = (0, mD.H)(), uD = sD("all"), yD = ED.claimable.length;
      return 0 === yD ? null : (0, nD.jsxs)(nD.Fragment, {
        children: [(0, nD.jsx)(kD.m, {
          className: cD,
          disabled: uD.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(yD)
          },
          onClick: () => {
            uD.send(aD.claimAll)
          },
          children: vD("achievements:claimAll", {
            count: yD.toLocaleString(ID.code)
          })
        }), uD.failed && (0, nD.jsx)("span", {
          className: TD,
          children: vD("achievements:claimFailed")
        })]
      })
    }
  },
  45374: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      i: () => SD
    });
    aD(45285);
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1583),
      nD = aD(42823),
      sD = aD(45283),
      ID = aD(42854),
      uD = aD(45381),
      yD = aD(1435);

    function SD() {
      const {
        t: DD
      } = (0, TD.H)();
      return (0, yD.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: DD("achievements:unverifiedHint"),
        children: DD("achievements:unverified")
      })
    }

    function CD(DD) {
      let {
        snapshot: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, TD.H)(), mD = cD.code, vD = (0, uD.e)(ED);
      return (0, yD.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, yD.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === vD.length ? aD("achievements:creatorGamesEmpty") : aD((0, ID.T)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), vD.map((DD => (0, yD.jsxs)("section", {
          className: kD()("AchievementCreatorGame", {
            Current: DD.current
          }),
          children: [(0, yD.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, yD.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: DD.name
            }), (0, yD.jsx)(SD, {}), (0, yD.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === DD.total ? aD("achievements:creatorUnlockedCount", {
                count: DD.unlocked.toLocaleString(mD)
              }) : aD("achievements:unlockedCount", {
                unlocked: DD.unlocked.toLocaleString(mD),
                total: DD.total.toLocaleString(mD)
              })
            })]
          }), DD.achievements.map((DD => (0, yD.jsx)(jD, {
            view: DD
          }, DD.key)))]
        }, DD.scope)))]
      })
    }
    const FD = (0, cD.memo)((function(DD) {
      let {
        snapshot: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)();
      return 0 === (0, uD.e)(ED).length ? null : (0, yD.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, yD.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: aD("achievements:creatorGames")
        }), (0, yD.jsx)(CD, {
          snapshot: ED
        })]
      })
    }));

    function jD(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, TD.H)(), mD = null === ED.unlockedAt;
      return (0, yD.jsxs)(vD.c, {
        level: 2,
        surface: mD ? "panel" : "card",
        className: kD()("AchievementRow", {
          Locked: mD
        }),
        children: [(0, yD.jsx)(nD.d, {
          className: "AchievementRowIcon",
          scope: ED.scope,
          id: ED.id,
          locked: mD
        }), (0, yD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, yD.jsx)("span", {
            className: "AchievementRowTitle",
            children: ED.title
          }), (0, yD.jsx)("span", {
            className: "AchievementRowDescription",
            children: ED.description
          }), (0, yD.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ED.progress && (0, yD.jsx)(sD.e, {
              value: ED.progress.value,
              target: ED.progress.target
            }), null !== ED.unlockedAt && (0, yD.jsx)("span", {
              children: aD("achievements:unlockedOn", {
                date: (0, ID.c)(cD.code, ED.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45337: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(42397),
      TD = aD(1522),
      vD = aD(1911),
      nD = aD(42854),
      sD = aD(1435);

    function ID(DD) {
      let {
        level: ED,
        totalXp: aD,
        wide: cD = !1
      } = DD;
      const {
        t: ID,
        selectedLanguage: uD
      } = (0, TD.H)();
      if (!kD.e) return null;
      const yD = uD.code,
        SD = (0, nD.S)(ID, yD, ED);
      let CD;
      return cD ? CD = SD : void 0 !== aD && (CD = ID("achievements:xp", {
        xp: aD.toLocaleString(yD)
      })), (0, sD.jsxs)("div", {
        className: mD()("AchievementLevelChip", {
          Wide: cD
        }),
        title: SD,
        children: [(0, sD.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, kD.k)(ED.level)
          },
          children: [(0, sD.jsx)(vD.e, {
            name: "trophy"
          }), ID("achievements:accountLevel", {
            level: ED.level.toLocaleString(yD)
          })]
        }), (cD || void 0 !== CD) && (0, sD.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [cD && (0, sD.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, sD.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * ED.xpIntoLevel / ED.xpForNextLevel + "%"
              }
            })
          }), void 0 !== CD && (0, sD.jsx)("span", {
            className: "AchievementLevelChipText",
            children: CD
          })]
        })]
      })
    }
  },
  45341: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD
    });
    const cD = 64;
    var mD = aD(2062),
      kD = aD(1456),
      TD = aD(5288),
      vD = aD(42866);
    async function nD(DD) {
      const ED = await kD.userContextManager.getCurrentUserContext(),
        aD = [];
      try {
        for (let kD = 0; kD < DD.length; kD += cD) {
          const vD = {
              achKeys: DD.slice(kD, kD + cD)
            },
            nD = await mD.b.makeSocialApiRequest("/social/claim-achievements", ED, vD, {
              retries: 0
            });
          if (aD.push(...nD.achClaimed), nD.achPass) {
            const {
              achPassSeasonId: DD,
              achPassXp: aD,
              achPassGainedXp: cD
            } = nD.achPass;
            TD.e.noteClaimedXp(ED, DD, aD, cD)
          }
        }
      } finally {
        (0, vD.invalidatePlayerAchievements)()
      }
      return aD
    }
  },
  45345: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD,
      d: () => ID
    });
    var cD = aD(70),
      mD = aD(2062),
      kD = aD(1456),
      TD = aD(42866);
    let vD = 0;
    const nD = new Set;

    function sD(DD) {
      vD = DD;
      for (const ED of nD) ED()
    }

    function ID() {
      const [DD, ED] = (0, cD.useState)(vD > 0);
      return (0, cD.useEffect)((() => {
        const DD = () => {
          ED(vD > 0)
        };
        return DD(), nD.add(DD), () => {
          nD.delete(DD)
        }
      }), []), DD
    }
    async function uD(DD) {
      sD(vD + 1);
      try {
        const ED = {
            achKeys: [...DD]
          },
          aD = await mD.b.makeSocialApiRequest("/social/set-achievement-showcase", await kD.userContextManager.getCurrentUserContext(), ED, {
            retries: 0
          });
        return (0, TD.invalidatePlayerAchievements)(), aD.achShowcase
      } finally {
        sD(vD - 1)
      }
    }
  },
  45381: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => kD
    });
    var cD = aD(5173);

    function mD(DD, ED) {
      let aD = 0;
      for (const kD in DD.unlocks) {
        var mD;
        (null === (mD = (0, cD.k)(kD)) || void 0 === mD ? void 0 : mD.scope) === ED && aD++
      }
      return aD
    }

    function kD(DD) {
      const {
        creatorSet: ED
      } = DD, aD = [];
      if (ED) {
        const {
          scope: kD,
          name: TD
        } = ED.game, vD = ED.achievements.map((ED => {
          const aD = (0, cD.f)(kD, ED.id),
            mD = Object.hasOwn(DD.unlocks, aD) ? DD.unlocks[aD] : null,
            TD = Object.hasOwn(DD.counters, aD) ? DD.counters[aD] : 0;
          return {
            key: aD,
            scope: kD,
            id: ED.id,
            title: ED.title,
            description: ED.description,
            unlockedAt: mD,
            progress: null === mD && void 0 !== ED.target ? {
              value: Math.min(TD, ED.target),
              target: ED.target
            } : null
          }
        }));
        aD.push({
          scope: kD,
          name: TD,
          current: !0,
          unlocked: mD(DD, kD),
          total: vD.length,
          achievements: [...vD.filter((DD => null !== DD.unlockedAt)), ...vD.filter((DD => null === DD.unlockedAt))]
        })
      }
      for (const cD of DD.creatorGames) cD.scope !== (null === ED || void 0 === ED ? void 0 : ED.game.scope) && aD.push({
        scope: cD.scope,
        name: cD.name,
        current: !1,
        unlocked: mD(DD, cD.scope),
        total: null,
        achievements: []
      });
      return aD
    }

    function TD(DD, ED) {
      const aD = (0, cD.k)(ED);
      if (!aD || !(0, cD.j)(aD.scope)) return null;
      const [mD] = kD(DD), TD = null !== mD && void 0 !== mD && mD.current && mD.scope === aD.scope ? mD.achievements.find((DD => DD.key === ED)) : void 0;
      return TD ? {
        ...TD,
        gameName: mD.name
      } : null
    }
  },
  45366: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      c: () => nD
    });
    var cD = aD(70),
      mD = aD(2062),
      kD = aD(1454);
    const TD = 6e4;
    let vD = null;

    function nD() {
      const {
        userContext: DD,
        isUserContextUpdating: ED
      } = (0, kD.d)(), [aD, nD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        if (ED) return;
        let aD = !0;
        return nD(null),
          function(DD, ED) {
            var aD;
            if ((null === (aD = vD) || void 0 === aD ? void 0 : aD.userContext) === DD && ED - vD.requestedAtMs < TD) return vD.response;
            const cD = mD.b.makeSocialApiRequest("/social/get-friends-achievements", DD, {}),
              kD = {
                userContext: DD,
                response: cD,
                requestedAtMs: ED
              };
            return vD = kD, cD.catch((() => {
              vD === kD && (vD = null)
            })), cD
          }(DD, Date.now()).then((DD => {
            aD && null !== DD.achHeld && nD(DD)
          })).catch((DD => {
            console.error("Failed to load friends' achievements", DD)
          })), () => {
            aD = !1
          }
      }), [ED, DD]), aD
    }
    let sD = null;

    function ID(DD, ED) {
      if (sD) return sD(ED);
      const aD = {
        achKey: ED
      };
      return mD.b.makeSocialApiRequest("/social/get-achievement-friends", DD, aD).then((DD => DD.achFriends))
    }
  },
  45343: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      e: () => uD,
      g: () => yD
    });
    var cD = aD(70),
      mD = aD(42840),
      kD = aD(45242),
      TD = aD(45341),
      vD = aD(45345),
      nD = aD(45309),
      sD = aD(45349);
    const ID = {
        saveShowcase: vD.b,
        claim: TD.c
      },
      uD = {
        achAll: !0
      };

    function yD(DD, ED) {
      const [aD, TD] = (0, cD.useState)(null), vD = (0, cD.useRef)(DD);
      (0, cD.useEffect)((() => {
        vD.current = DD
      }), [DD]);
      const ID = (0, sD.c)(),
        uD = (0, cD.useMemo)((() => {
          var ED;
          if (null === DD || void 0 === DD || !DD.achView || !DD.achAll) return null;
          const cD = (null === aD || void 0 === aD ? void 0 : aD.over) === DD ? aD : null,
            TD = null === (ED = DD.achOwnClaimable) || void 0 === ED ? void 0 : ED.filter((DD => !(null !== cD && void 0 !== cD && cD.claimed.includes(DD))));
          let vD;
          if (TD && DD.achOwnAll) vD = function(DD, ED, aD, cD) {
            var TD;
            const vD = {
              ...ED.achClaims
            };
            for (const mD of Object.keys(ED.achUnlocks)) Object.hasOwn(vD, mD) || aD.includes(mD) || (vD[mD] = 0);
            return (0, kD.d)({
              hasRecord: (null !== (TD = DD.achView.achXp) && void 0 !== TD ? TD : 0) > 0 || Object.keys(ED.achUnlocks).length > 0,
              releasedScopes: DD.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: ED.achUnlocks,
              claims: vD,
              counters: ED.achCounters,
              showcase: DD.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, mD.d, cD)
          }(DD, DD.achOwnAll, TD, ID);
          else {
            const ED = (0, nD.c)(DD.achView, DD.achAll, DD.achReleasedScopes);
            vD = TD ? function(DD, ED, aD) {
              const cD = {
                ...DD.claims
              };
              for (const mD of ED) delete cD[mD];
              const kD = ED.filter((DD => mD.d.givesClaimAt(DD, aD))),
                TD = kD.filter((DD => mD.d.isClaimableIn(DD, [])));
              return {
                ...DD,
                hasRecord: DD.xp > 0 || Object.keys(DD.unlocks).length > 0,
                claims: cD,
                unclaimed: kD,
                claimable: TD
              }
            }(ED, TD, ID) : ED
          }
          return null !== cD && void 0 !== cD && cD.showcase ? {
            ...vD,
            showcase: cD.showcase
          } : vD
        }), [DD, aD, ID]);
      if (!ED) return {
        snapshot: uD,
        saveShowcase: null,
        claims: null
      };
      const yD = DD => {
          const ED = vD.current;
          ED && TD((aD => DD((null === aD || void 0 === aD ? void 0 : aD.over) === ED ? aD : {
            over: ED,
            showcase: null,
            claimed: []
          })))
        },
        SD = async DD => {
          if (DD.length > 0) {
            const aD = await ED.claim(DD);
            yD((DD => ({
              ...DD,
              claimed: [...DD.claimed, ...aD]
            })))
          }
        };
      return {
        snapshot: uD,
        saveShowcase: async DD => {
          const aD = await ED.saveShowcase(DD);
          yD((DD => ({
            ...DD,
            showcase: aD
          })))
        },
        claims: {
          claim: SD,
          claimAll: () => {
            var DD;
            return SD(null !== (DD = null === uD || void 0 === uD ? void 0 : uD.claimable) && void 0 !== DD ? DD : [])
          }
        }
      }
    }
  },
  45349: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD
    });
    var cD = aD(70),
      mD = aD(45279),
      kD = aD(5279);

    function TD() {
      const [DD, ED] = (0, cD.useState)(kD.A);
      return (0, cD.useEffect)((() => (0, mD.d)((() => {
        ED((0, kD.A)())
      }))), []), DD
    }
  },
  45356: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(70);

    function mD(DD) {
      let {
        pages: ED,
        bodyRef: aD,
        innerRef: mD,
        tabsRef: kD,
        mountedCount: TD,
        lastMounted: vD,
        placeFocused: nD
      } = DD;
      const sD = (0, cD.useRef)(new Map),
        [ID, uD] = (0, cD.useState)(null),
        yD = (0, cD.useRef)(ID),
        SD = (0, cD.useRef)(0),
        [CD, FD] = (0, cD.useState)(ED[0]),
        jD = null !== ID && void 0 !== ID ? ID : ED.includes(CD) ? CD : ED[0],
        VD = (0, cD.useRef)(nD);
      VD.current = nD;
      const eD = DD => {
          yD.current = DD, uD(DD)
        },
        bD = DD => {
          var ED;
          const cD = aD.current,
            mD = sD.current.get(DD);
          void 0 !== mD && (!0 !== (null === (ED = VD.current) || void 0 === ED ? void 0 : ED.call(VD, mD)) && (null === mD.previousElementSibling ? cD.scrollTop = 0 : mD.scrollIntoView({
            block: "start"
          })), SD.current = cD.scrollTop)
        },
        WD = () => {
          null !== yD.current && bD(yD.current)
        },
        wD = () => {
          const DD = aD.current,
            cD = DD.getBoundingClientRect().top,
            mD = ED.map((DD => {
              var ED, aD;
              return (null !== (ED = null === (aD = sD.current.get(DD)) || void 0 === aD ? void 0 : aD.getBoundingClientRect().top) && void 0 !== ED ? ED : 1 / 0) - cD
            })),
            kD = null === vD && DD.scrollTop + DD.clientHeight >= DD.scrollHeight - 1;
          FD(ED[function(DD, ED) {
            if (ED) return DD.length - 1;
            const aD = DD.findLastIndex((DD => DD <= 1));
            return Math.max(0, aD)
          }(mD, kD)])
        },
        MD = () => {
          null !== yD.current && (eD(null), wD())
        };
      (0, cD.useLayoutEffect)((() => {
        null === yD.current || ED.includes(yD.current) || MD()
      })), (0, cD.useLayoutEffect)((() => {
        const DD = yD.current;
        null !== DD && (null === vD || ED.indexOf(vD) < ED.indexOf(DD)) && bD(DD)
      }), [TD]), (0, cD.useEffect)((() => {
        const DD = new ResizeObserver(WD);
        return DD.observe(aD.current), DD.observe(mD.current), () => {
          DD.disconnect()
        }
      }), []);
      const AD = (0, cD.useRef)(new Map);
      return {
        lit: jD,
        held: ID,
        jumpTo: DD => {
          eD(DD), bD(DD)
        },
        placeHeld: WD,
        sectionRef: DD => {
          let ED = AD.current.get(DD);
          return void 0 === ED && (ED = ED => {
            ED ? sD.current.set(DD, ED) : sD.current.delete(DD)
          }, AD.current.set(DD, ED)), ED
        },
        scrollerProps: {
          onScroll: () => {
            null === yD.current ? wD() : Math.abs(aD.current.scrollTop - SD.current) > 1 && MD()
          },
          onClick: DD => {
            var ED;
            null !== (ED = kD.current) && void 0 !== ED && ED.contains(DD.target) || MD()
          },
          onFocus: DD => {
            var ED;
            const aD = null === yD.current ? null : sD.current.get(yD.current);
            !aD || aD.contains(DD.target) || null !== (ED = kD.current) && void 0 !== ED && ED.contains(DD.target) || MD()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);