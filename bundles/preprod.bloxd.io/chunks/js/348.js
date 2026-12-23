export const id = 348;
export const ids = [348];
export const modules = {
  44526: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => ZG
    });
    var kV = FV(76),
      iV = FV(89),
      lV = FV(1414),
      fV = FV.n(lV),
      KV = FV(4500),
      yV = FV(41970),
      IV = FV(1565),
      dV = FV(39069),
      XV = FV(7080),
      MV = FV(44528),
      LV = FV(44458),
      jV = FV(1979),
      RV = FV(1878),
      eV = FV(1897),
      gV = FV(44531),
      YV = FV(44450),
      wV = FV(448),
      oV = FV(162);
    const OV = 5;

    function tV(VV, GV) {
      return null !== GV && VV.achName.toLowerCase() === GV.toLowerCase()
    }
    var qV = FV(5580),
      AV = FV(4973),
      TV = FV(1472),
      cV = FV(2235),
      pV = FV(44537),
      aV = FV(1444);

    function BV(VV) {
      let {
        friends: GV,
        achievementKey: FV,
        companion: iV
      } = VV;
      const {
        t: lV,
        selectedLanguage: KV
      } = (0, IV.D)(), {
        userContext: yV
      } = (0, TV.e)(), [dV, XV] = (0, kV.useState)(null), [MV, LV] = (0, kV.useState)(null), jV = (0, kV.useRef)(!0);
      (0, kV.useEffect)((() => (jV.current = !0, () => {
        jV.current = !1
      })), []);
      const RV = function(VV, GV, FV) {
        const kV = (0, oV.d)(VV.achHeld, GV);
        if (!kV) return null;
        const iV = kV.achNamed.map((GV => VV.achFriends[GV]));
        null !== kV.achWith && (iV.push(VV.achFriends[kV.achWith]), iV.sort(((VV, GV) => VV.achName.localeCompare(GV.achName))));
        const lV = VV => tV(VV, FV),
          fV = iV.some(lV),
          KV = fV ? kV.achCount - 1 : kV.achCount;
        return 0 === KV ? null : {
          count: KV,
          named: iV.filter((VV => !lV(VV))).slice(0, OV),
          others: fV
        }
      }(GV, FV, iV);
      if (!RV) return null;
      const gV = (null === dV || void 0 === dV ? void 0 : dV.key) === FV ? function(VV, GV) {
          return VV.filter((VV => !tV(VV, GV)))
        }(dV.friends, iV) : null,
        YV = gV && gV.length > 0 ? gV : null,
        wV = null !== YV && void 0 !== YV ? YV : RV.named,
        qV = YV ? 0 : RV.count - RV.named.length,
        AV = YV ? YV.length : RV.count;
      return (0, aV.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, aV.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, aV.jsx)(eV.e, {
            name: "user-group"
          }), mV(lV, AV.toLocaleString(KV.code), 1 === AV, RV.others)]
        }), wV.length > 0 && (0, aV.jsxs)("span", {
          className: fV()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== YV
          }),
          children: [wV.map((VV => (0, aV.jsx)(DV, {
            friend: VV
          }, VV.achName))), qV > 0 && (0, aV.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: MV === FV,
            onClick: () => {
              if (MV === FV) return;
              const VV = FV;
              LV(VV), (0, pV.e)(yV, VV).then((GV => {
                jV.current && GV && GV.length > 0 && XV({
                  key: VV,
                  friends: GV
                })
              })).catch((VV => {
                console.error("Failed to load an achievement's friends", VV), jV.current && cV.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                jV.current && LV((GV => GV === VV ? null : GV))
              }))
            },
            children: lV("achievements:friendsMore", {
              count: qV.toLocaleString(KV.code)
            })
          })]
        })]
      })
    }

    function mV(VV, GV, FV, kV) {
      return kV ? FV ? VV("achievements:otherFriendsHaveOne") : VV("achievements:otherFriendsHaveMany", {
        count: GV
      }) : FV ? VV("achievements:friendsHaveOne") : VV("achievements:friendsHaveMany", {
        count: GV
      })
    }

    function DV(VV) {
      let {
        friend: GV
      } = VV;
      const FV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => () => {
        AV.c.release(FV)
      }), []), (0, aV.jsx)("button", {
        ref: FV,
        type: "button",
        className: "AchievementFriendName",
        [AV.f]: !0,
        onClick: () => {
          const VV = (0, qV.c)(GV.achName);
          AV.c.toggle(FV, {
            playerSocialPreview: null !== VV && void 0 !== VV ? VV : CV(GV),
            isFriend: !0,
            showLocation: void 0 !== VV,
            anchor: FV.current
          })
        },
        children: GV.achName
      })
    }

    function CV(VV) {
      return {
        isError: !1,
        name: VV.achName,
        urlId: VV.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: wV.e,
        location: {
          status: "offline"
        }
      }
    }
    var UV = FV(41933),
      JV = FV(44455),
      EV = FV(44514),
      uV = FV(44435),
      rV = FV(44465),
      ZV = FV(41961),
      WV = FV(1649);

    function vV(VV) {
      let {
        badge: GV,
        snapshot: FV,
        context: iV,
        shownKey: lV,
        onShowTier: KV,
        onClose: yV,
        nowMs: dV
      } = VV;
      const {
        t: MV,
        selectedLanguage: RV
      } = (0, IV.D)(), wV = (0, LV.x)(GV, lV), oV = (0, LV.v)(GV, wV), OV = null === wV.unlockedAt, tV = (0, ZV.l)(MV, wV), qV = OV ? wV : GV.next, AV = null === qV || null === qV.countsIn || qV.hidden ? null : (0, ZV.h)(MV, qV.countsIn, qV.scope, qV.countsInMaxPerMinute), TV = iV.rarities.get(wV.key), cV = OV || wV.toClaim ? (0, ZV.I)(MV, RV.code, wV.xp) : null, pV = (0, JV.i)(MV, RV.code, wV, dV), mV = (0, kV.useRef)(null), DV = (0, kV.useRef)(null), {
        after: CV
      } = (0, XV.g)(mV, "y", wV.key), EV = (0, kV.useRef)(!0);
      return (0, kV.useEffect)((() => {
        var VV;
        null === lV || EV.current || (null === (VV = DV.current) || void 0 === VV || VV.focus());
        EV.current = !1
      }), [lV]), (0, aV.jsxs)(WV.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: mV,
        className: fV()("AchievementCabinetDetail", (0, YV.h)(wV.difficulty), {
          MoreBelow: CV
        }),
        children: [(0, aV.jsx)(jV.N, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: MV("notifications:close"),
          onClick: yV,
          children: (0, aV.jsx)(eV.e, {
            name: "xmark"
          })
        }), (0, aV.jsxs)("div", {
          ref: DV,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, aV.jsx)(UV.d, {
            className: "AchievementCabinetDetailIcon",
            scope: wV.scope,
            id: wV.id,
            locked: OV,
            hidden: wV.hidden
          }), (0, aV.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, aV.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, ZV.x)(MV, wV)
            }), (0, aV.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, aV.jsx)("span", {
                children: (0, ZV.t)(MV, wV.scope)
              }), wV.tier && (0, aV.jsx)("span", {
                children: (0, ZV.v)(MV, wV.tier)
              }), (0, aV.jsx)(YV.d, {
                difficulty: wV.difficulty
              }), null !== cV && (0, aV.jsx)("span", {
                children: cV
              }), wV.toClaim && (0, aV.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: MV("achievements:toClaimTag")
              }), null !== pV && (0, aV.jsx)("span", {
                children: pV
              })]
            })]
          })]
        }), (tV || null !== AV) && (0, aV.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [tV, null !== AV && (0, aV.jsx)(HV, {
            text: AV
          })]
        }), (0, aV.jsx)(SV, {
          view: wV
        }), TV && (0, aV.jsx)(rV.b, {
          rarity: TV
        }), null !== wV.companion && (0, aV.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, aV.jsx)(eV.e, {
            name: "user-group"
          }), MV("achievements:earnedWith", {
            name: wV.companion
          })]
        }), iV.friends && (0, aV.jsx)(BV, {
          friends: iV.friends,
          achievementKey: wV.key,
          companion: wV.companion
        }), (iV.claims || iV.saveShowcase) && (0, aV.jsxs)("div", {
          className: fV()("AchievementCabinetDetailActions", {
            Hidden: OV
          }),
          children: [iV.claims && (0, aV.jsx)(gV.c, {
            badge: GV,
            claims: iV.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== GV.face.unlockedAt && iV.saveShowcase && (0, aV.jsx)(nV, {
            badge: GV,
            snapshot: FV,
            save: iV.saveShowcase
          })]
        }), oV.length > 0 && (0, aV.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: oV.map((VV => (0, aV.jsx)("li", {
            children: (0, aV.jsx)(PV, {
              view: VV,
              next: VV === GV.next,
              onPick: () => {
                KV(VV.key)
              }
            })
          }, VV.key)))
        })]
      })
    }

    function SV(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, IV.D)();
      return null !== GV.unlockedAt ? (0, aV.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: GV.undated ? FV("achievements:earned") : FV("achievements:unlockedOn", {
          date: (0, ZV.e)(kV.code, GV.unlockedAt)
        })
      }) : GV.hidden ? (0, aV.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: FV("achievements:secretProgress")
      }) : GV.progress && (0, aV.jsx)(uV.e, {
        value: GV.progress.value,
        target: GV.progress.target
      })
    }

    function PV(VV) {
      let {
        view: GV,
        next: FV,
        onPick: kV
      } = VV;
      const {
        t: iV,
        selectedLanguage: lV
      } = (0, IV.D)(), KV = null === GV.unlockedAt, yV = KV ? (0, ZV.I)(iV, lV.code, GV.xp) : GV.undated ? iV("achievements:earned") : (0, ZV.e)(lV.code, GV.unlockedAt);
      return (0, aV.jsxs)("button", {
        type: "button",
        className: fV()("AchievementCabinetTier", (0, YV.h)(GV.difficulty), {
          Locked: KV,
          Next: FV
        }),
        onClick: kV,
        children: [(0, aV.jsx)(UV.d, {
          scope: GV.scope,
          id: GV.id,
          locked: KV,
          hidden: GV.hidden,
          lockBadge: !1
        }), (0, aV.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, aV.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, aV.jsx)("span", {
              children: (0, ZV.x)(iV, GV)
            }), (0, aV.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, aV.jsx)(YV.d, {
                difficulty: GV.difficulty
              }), null !== yV && (0, aV.jsxs)("span", {
                children: [yV, GV.toClaim && (0, aV.jsxs)(aV.Fragment, {
                  children: [" \xb7 ", (0, aV.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: iV("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, aV.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, ZV.l)(iV, GV)
          }), FV && (0, aV.jsx)(SV, {
            view: GV
          })]
        })]
      })
    }

    function HV(VV) {
      let {
        text: GV
      } = VV;
      return (0, aV.jsx)(RV.i, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, aV.jsx)("div", {
          className: "CircleInfoTooltip",
          children: GV
        }),
        children: (0, aV.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": GV,
          children: (0, aV.jsx)(eV.e, {
            name: "circle-question"
          })
        })
      })
    }

    function nV(VV) {
      let {
        badge: GV,
        snapshot: FV,
        save: iV
      } = VV;
      const {
        t: lV
      } = (0, IV.D)(), [fV, KV] = (0, kV.useState)(!1), dV = (0, EV.c)(), [XV, MV] = (0, kV.useState)(null), gV = VV => (0, LV.e)(GV, VV), YV = FV.showcase.some(gV), wV = !YV && FV.showcase.length >= yV.i;
      return (0, aV.jsxs)(aV.Fragment, {
        children: [(0, aV.jsx)(RV.i, {
          tooltipInner: lV("achievements:showcaseFull"),
          hideTooltip: !wV,
          children: (0, aV.jsxs)(jV.W, {
            className: "AchievementCabinetDetailAction",
            active: YV,
            disabled: wV || fV || dV,
            onClick: () => {
              const VV = GV.face.key;
              KV(!0), MV(null), iV(YV ? FV.showcase.filter((VV => !gV(VV))) : [...FV.showcase, VV]).catch((GV => {
                console.warn("Couldn't save the achievement showcase", GV), MV(VV)
              })).finally((() => {
                KV(!1)
              }))
            },
            children: [(0, aV.jsx)(eV.e, {
              name: "star"
            }), lV(YV ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), XV === GV.face.key && (0, aV.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: lV("achievements:showcaseFailed")
        })]
      })
    }
    var xV = FV(169);
    const sV = (0, kV.memo)((function(VV) {
      let {
        badge: GV,
        rarities: FV,
        picked: kV,
        onPick: iV,
        dragProps: lV,
        endsIn: KV = null,
        caption: yV = null
      } = VV;
      const {
        t: dV,
        selectedLanguage: XV
      } = (0, IV.D)(), {
        face: MV
      } = GV, jV = GV.tiers.length > 1, RV = FV.get(MV.key), eV = (0, LV.l)(GV), gV = null !== eV, YV = [(0, ZV.x)(dV, MV), ...RV ? [(0, ZV.s)(dV, XV.code, RV)] : [], ...gV ? [dV("achievements:toClaimTag")] : [], ...KV ? [(0, ZV.q)(dV, XV.code, KV)] : [], ...null !== yV ? [yV] : []].join(" \xb7 ");
      return (0, aV.jsxs)("button", {
        ...lV,
        type: "button",
        className: fV()("AchievementCabinetBadge", {
          Picked: kV,
          ToClaim: gV
        }),
        "aria-pressed": kV,
        title: YV,
        onClick: VV => {
          iV(GV.key, VV.currentTarget)
        },
        children: [(0, aV.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, aV.jsx)(UV.d, {
            scope: MV.scope,
            id: MV.id,
            locked: null === MV.unlockedAt,
            hidden: MV.hidden,
            lockBadge: !1
          }), eV && (0, aV.jsx)("span", {
            className: fV()("AchievementCabinetBadgeClaim", {
              Here: eV.here
            })
          }), KV && (0, aV.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, ZV.w)(dV, XV.code, KV)
          }), jV && (0, aV.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: GV.tiers.map((VV => (0, aV.jsx)("span", {
              className: fV()("AchievementCabinetBadgeTier", {
                Earned: null !== VV.unlockedAt,
                ToClaim: VV.toClaim
              })
            }, VV.key)))
          })]
        }), null !== yV && (0, aV.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: yV
        })]
      })
    }), NV);

    function NV(VV, GV) {
      let {
        endsIn: FV = null,
        ...kV
      } = VV, {
        endsIn: iV = null,
        ...lV
      } = GV;
      return (0, xV.Rc)(kV, lV) && (0, xV.Rc)(FV, iV)
    }
    var zV = FV(44462);

    function bV(VV) {
      let {
        snapshot: GV,
        set: FV,
        badges: kV,
        summary: iV,
        retiresAtMs: lV,
        nowMs: KV,
        rarities: yV,
        picked: dV,
        onPick: XV,
        dragProps: MV,
        sectionRef: LV
      } = VV;
      const {
        t: jV,
        selectedLanguage: RV
      } = (0, IV.D)(), gV = RV.code, YV = (0, zV.s)(GV, FV.scope), wV = null === lV || iV.mastered ? null : (0, JV.c)(lV, KV), oV = jV("achievements:toClaim", {
        count: iV.toClaim.toLocaleString(gV)
      });
      return (0, aV.jsxs)("section", {
        ref: LV,
        className: "AchievementCabinetShelf",
        children: [(0, aV.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [iV.mastered && (0, aV.jsx)(eV.e, {
            name: "crown"
          }), (0, aV.jsx)("span", {
            children: (0, ZV.t)(jV, FV.scope)
          }), YV > 0 && (0, aV.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === YV ? jV("achievements:secretsEarnedOne") : jV("achievements:secretsEarnedMany", {
              count: YV.toLocaleString(gV)
            })
          }), wV && (0, aV.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, ZV.q)(jV, gV, wV)
          }), (0, aV.jsx)("span", {
            className: fV()("AchievementCabinetShelfCount", {
              Mastered: iV.mastered
            }),
            children: jV("achievements:unlockedCount", {
              unlocked: iV.unlocked,
              total: iV.total
            })
          }), iV.toClaim > 0 && (0, aV.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: oV,
            "aria-label": oV,
            children: iV.toClaim.toLocaleString(gV)
          })]
        }), (0, aV.jsx)(WV.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: kV.map((VV => {
            const GV = (0, JV.e)(VV, KV);
            return (0, aV.jsx)(sV, {
              badge: VV,
              rarities: yV,
              picked: VV === dV,
              onPick: XV,
              dragProps: MV(VV),
              endsIn: null === GV || GV === lV ? null : (0, JV.c)(GV, KV)
            }, VV.key)
          }))
        })]
      })
    }

    function hV(VV) {
      let {
        groups: GV,
        rarities: FV,
        picked: kV,
        onPick: iV,
        dragProps: lV
      } = VV;
      const {
        t: fV,
        selectedLanguage: KV
      } = (0, IV.D)();
      return (0, aV.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, aV.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, aV.jsx)("span", {
            children: fV("achievements:limitedTime")
          })
        }), GV.map((VV => {
          var GV;
          let {
            set: yV,
            badges: IV
          } = VV;
          return (0, aV.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [yV && (0, aV.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, ZV.t)(fV, yV.scope)
            }), (0, aV.jsx)(WV.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: IV.map((VV => {
                const GV = (0, JV.k)(VV.face.definition);
                return (0, aV.jsx)(sV, {
                  badge: VV,
                  rarities: FV,
                  picked: VV === kV,
                  onPick: iV,
                  dragProps: lV(VV),
                  caption: null === GV ? null : (0, ZV.g)(KV.code, GV)
                }, VV.key)
              }))
            })]
          }, null !== (GV = null === yV || void 0 === yV ? void 0 : yV.scope) && void 0 !== GV ? GV : "")
        }))]
      })
    }
    var QV = FV(44539),
      VG = FV(39073);

    function GG(VV) {
      let {
        tabs: GV,
        onPick: FV
      } = VV;
      const iV = (0, kV.useRef)(null),
        lV = GV.map((VV => VV.value)).join(),
        {
          before: KV,
          after: yV
        } = (0, XV.g)(iV, "x", lV),
        IV = (VV, GV) => {
          const FV = iV.current,
            kV = VV * FV.clientWidth * .75,
            lV = (0, XV.c)(FV, "x", FV.scrollLeft + kV),
            fV = VV < 0 ? FV.firstElementChild : FV.lastElementChild;
          (VV < 0 ? !lV.before : !lV.after) && fV instanceof HTMLElement && document.activeElement === GV && GV.matches(":focus-visible") && fV.focus({
            preventScroll: !0
          }), FV.scrollBy({
            left: kV,
            behavior: "smooth"
          })
        };
      return (0, aV.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [KV && (0, aV.jsx)(FG, {
          direction: -1,
          onClick: IV
        }), (0, aV.jsx)("div", {
          ref: iV,
          className: fV()("AchievementSetPicker", {
            FadeBefore: KV,
            FadeAfter: yV
          }),
          children: GV.map((VV => (0, aV.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: jV.gb,
            onClick: () => {
              FV(VV.value)
            },
            children: [(0, aV.jsx)(VG.d, {
              icon: VV.icon
            }), VV.label]
          }, VV.value)))
        }), yV && (0, aV.jsx)(FG, {
          direction: 1,
          onClick: IV
        })]
      })
    }

    function FG(VV) {
      let {
        direction: GV,
        onClick: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, aV.jsx)("button", {
        type: "button",
        className: fV()("AchievementSetPickerArrow", GV < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": kV(GV < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: VV => {
          FV(GV, VV.currentTarget)
        },
        children: (0, aV.jsx)(eV.e, {
          name: GV < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var kG = FV(44546);
    const iG = "Held";

    function lG(VV) {
      return VV.classList.contains(iG)
    }

    function fG(VV) {
      VV.classList.remove(iG), VV.style.flexBasis = ""
    }

    function KG(VV, GV, FV) {
      const kV = function(VV, GV, FV) {
        const kV = VV.scrollHeight - GV.offsetHeight - FV;
        return VV.scrollTop + VV.clientHeight - kV
      }(VV, GV, FV);
      return kV <= 0 ? null : Math.max(0, Math.ceil(kV - FV))
    }

    function yG(VV, GV) {
      null !== GV ? (VV.classList.add(iG), VV.style.flexBasis = `${GV}px`) : fG(VV)
    }

    function IG(VV, GV, FV) {
      if (!lG(GV)) return;
      const kV = KG(VV, GV, FV);
      (null === kV || kV < GV.offsetHeight) && yG(GV, kV)
    }

    function dG(VV, GV, FV) {
      const iV = (0, kV.useRef)(null),
        lV = (0, kV.useCallback)((() => parseFloat(getComputedStyle(GV.current).rowGap) || 0), [GV]),
        fV = (0, kV.useCallback)((() => {
          var GV, FV, kV;
          GV = VV.current, FV = iV.current, kV = lV(), FV.offsetHeight > 0 && yG(FV, KG(GV, FV, kV))
        }), [VV, lV]),
        KV = (0, kV.useCallback)((() => {
          fG(iV.current)
        }), []),
        yV = (0, kV.useCallback)((() => {
          lG(iV.current) && IG(VV.current, iV.current, lV())
        }), [VV, lV]);
      return (0, kV.useEffect)((() => {
        const kV = VV.current,
          fV = GV.current;
        if (null === kV || null === fV) return;
        let KV = 0;
        const yV = new ResizeObserver((() => {
          cancelAnimationFrame(KV), KV = requestAnimationFrame((() => {
            const VV = iV.current;
            null !== VV && lG(VV) && (window.matchMedia(FV).matches ? IG(kV, VV, lV()) : fG(VV))
          }))
        }));
        return yV.observe(kV), yV.observe(fV), () => {
          yV.disconnect(), cancelAnimationFrame(KV)
        }
      }), [VV, GV, FV, lV]), {
        spaceRef: iV,
        closing: fV,
        release: KV,
        onShelvesScroll: yV
      }
    }

    function XG(VV, GV, FV) {
      const kV = [...VV];
      return FV < kV.length ? [kV[GV], kV[FV]] = [kV[FV], kV[GV]] : kV.push(...kV.splice(GV, 1)), kV
    }

    function MG(VV, GV, FV) {
      let kV;
      if ("shelf" === GV.from) {
        if (null === GV.badge.face.unlockedAt || "off" === FV) return null;
        kV = function(VV, GV, FV) {
          const kV = VV.findIndex((VV => (0, LV.e)(GV, VV))),
            iV = [...VV];
          return -1 !== kV ? (iV[kV] = GV.face.key, XG(iV, kV, FV)) : (FV < iV.length ? iV[FV] = GV.face.key : iV.push(GV.face.key), iV)
        }(VV, GV.badge, FV)
      } else {
        if (GV.index < 0 || GV.index >= VV.length) return null;
        const {
          index: iV
        } = GV;
        kV = "off" === FV ? VV.filter(((VV, GV) => GV !== iV)) : XG(VV, iV, FV)
      }
      return kV.length === VV.length && kV.every(((GV, FV) => GV === VV[FV])) || kV.length > yV.i ? null : kV
    }
    const LG = 400,
      jG = 8,
      RG = 24,
      eG = 48,
      gG = .84,
      YG = 50,
      wG = "data-achievement-drop",
      oG = {
        phase: "idle"
      },
      OG = {
        type: "none"
      };

    function tG(VV, GV) {
      return {
        state: VV,
        effect: GV
      }
    }

    function qG(VV) {
      return tG(oG, "dragging" === VV.phase ? {
        type: "cancel"
      } : "pending" === VV.phase ? {
        type: "release"
      } : OG)
    }

    function AG(VV, GV, FV) {
      return Math.hypot(GV - VV.startX, FV - VV.startY) > jG
    }

    function TG(VV) {
      return String(VV)
    }
    var cG = FV(13027);
    const pG = 600,
      aG = 150;

    function BG(VV, GV) {
      var FV, kV, iV;
      return "off" === (iV = null === (FV = document.elementFromPoint(VV, GV)) || void 0 === FV || null === (kV = FV.closest(`[${wG}]`)) || void 0 === kV ? void 0 : kV.getAttribute(wG)) || "row" === iV ? iV : null !== iV && void 0 !== iV && /^\d+$/.test(iV) ? Number(iV) : null
    }

    function mG(VV) {
      const GV = new AbortController;
      window.addEventListener("click", (FV => {
        FV.target instanceof Node && VV.contains(FV.target) && (FV.preventDefault(), FV.stopPropagation()), GV.abort()
      }), {
        capture: !0,
        signal: GV.signal
      }), setTimeout((() => {
        GV.abort()
      }), pG)
    }

    function DG(VV, GV, FV, kV, iV, lV, fV) {
      let KV, yV = oG,
        IV = 0,
        dV = 0,
        XV = null,
        MV = {
          x: VV.clientX,
          y: VV.clientY
        },
        LV = !1,
        jV = !1;
      const RV = new AbortController,
        eV = VV.target instanceof Node && VV.target !== GV ? VV.target : null;
      null === eV || void 0 === eV || eV.addEventListener("touchmove", iV, {
        passive: !1,
        signal: RV.signal
      });
      const gV = () => {
          if (null === XV) return null;
          const VV = (GV = MV.x, FV = MV.y, kV = XV.height, {
            x: GV,
            y: FV - RG - kV / 2
          });
          var GV, FV, kV;
          XV.moveTo(VV.x, VV.y);
          const iV = BG(VV.x, VV.y);
          return jV = "number" === typeof iV || "row" === iV, "row" === iV ? null : iV
        },
        YV = (VV, GV) => {
          MV = {
            x: VV,
            y: GV
          }, lV().over(FV, gV())
        },
        wV = VV => {
          const GV = VV - dV;
          if (dV = VV, IV = requestAnimationFrame(wV), null === kV || !LV || jV) return;
          const FV = kV.getBoundingClientRect(),
            iV = kV.scrollTop;
          kV.scrollTop += function(VV, GV, FV, kV) {
            const iV = Math.min(eG, (FV - GV) / 3);
            if (iV <= 0) return 0;
            const lV = VV < GV + iV ? -(GV + iV - VV) : VV > FV - iV ? VV - (FV - iV) : 0;
            if (0 === lV) return 0;
            const fV = Math.ceil(gG * Math.min(kV, YG) * Math.min(1, Math.abs(lV) / iV));
            return Math.sign(lV) * fV
          }(MV.y, FV.top, FV.bottom, GV), kV.scrollTop !== iV && YV(MV.x, MV.y)
        },
        oV = VV => {
          var FV;
          clearTimeout(KV), cancelAnimationFrame(IV), RV.abort(), null === (FV = XV) || void 0 === FV || FV.remove(), XV = null, VV && mG(GV), fV()
        },
        OV = VV => {
          switch (VV.type) {
            case "none":
              return;
            case "wait":
              return void(KV = setTimeout((() => {
                tV({
                  type: "hold"
                })
              }), LG));
            case "release":
              return void oV(!1);
            case "pickUp":
              return cG.d.play("badgePickedUp"), XV = function(VV) {
                var GV, FV;
                const kV = null !== (GV = VV.querySelector(".AchievementIcon")) && void 0 !== GV ? GV : VV,
                  iV = document.createElement("div");
                iV.className = "AchievementShowcaseTouchDragBadge", iV.style.fontSize = getComputedStyle(VV).fontSize, iV.append(kV.cloneNode(!0)), (null !== (FV = VV.closest(".AchievementCabinetView")) && void 0 !== FV ? FV : document.body).append(iV);
                const lV = iV.getBoundingClientRect();
                return {
                  height: lV.height,
                  moveTo: (VV, GV) => {
                    iV.style.transform = `translate(${VV-lV.left-lV.width/2}px, ${GV-lV.top-lV.height/2}px)`
                  },
                  remove: () => {
                    iV.remove()
                  }
                }
              }(GV), lV().pickUp(FV), YV(VV.x, VV.y), void(IV = requestAnimationFrame((VV => {
                dV = VV, wV(VV)
              })));
            case "drag":
              return LV = VV.moved, void YV(VV.x, VV.y);
            case "drop": {
              MV = {
                x: VV.x,
                y: VV.y
              };
              const GV = gV();
              return oV(!0), void lV().drop(FV, GV)
            }
            case "cancel":
              return oV(!0), void lV().cancel();
            case "tap":
              return oV(!1), lV().cancel(), GV.click(), void mG(GV)
          }
        },
        tV = VV => {
          const GV = function(VV, GV) {
            switch (GV.type) {
              case "press": {
                if ("idle" !== VV.phase) return tG(VV, OG);
                const {
                  pointerId: FV,
                  x: kV,
                  y: iV
                } = GV;
                return tG({
                  phase: "pending",
                  pointerId: FV,
                  startX: kV,
                  startY: iV,
                  x: kV,
                  y: iV
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === VV.phase || GV.pointerId === VV.pointerId ? tG(VV, OG) : qG(VV);
              case "move": {
                if ("idle" === VV.phase || GV.pointerId !== VV.pointerId) return tG(VV, OG);
                const {
                  x: FV,
                  y: kV
                } = GV;
                if ("pending" === VV.phase) return AG(VV, FV, kV) ? qG(VV) : tG({
                  ...VV,
                  x: FV,
                  y: kV
                }, OG);
                const iV = VV.moved || AG(VV, FV, kV);
                return tG({
                  ...VV,
                  moved: iV
                }, {
                  type: "drag",
                  x: FV,
                  y: kV,
                  moved: iV
                })
              }
              case "hold":
                return "pending" !== VV.phase ? tG(VV, OG) : tG({
                  phase: "dragging",
                  pointerId: VV.pointerId,
                  startX: VV.startX,
                  startY: VV.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: VV.x,
                  y: VV.y
                });
              case "up":
                return "idle" === VV.phase || GV.pointerId !== VV.pointerId ? tG(VV, OG) : "pending" === VV.phase ? tG(oG, {
                  type: "release"
                }) : tG(oG, VV.moved || AG(VV, GV.x, GV.y) ? {
                  type: "drop",
                  x: GV.x,
                  y: GV.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === VV.phase || void 0 !== GV.pointerId && GV.pointerId !== VV.pointerId ? tG(VV, OG) : qG(VV)
            }
          }(yV, VV);
          yV = GV.state, OV(GV.effect)
        },
        {
          signal: qV
        } = RV;
      return window.addEventListener("pointerdown", (VV => {
        tV({
          type: "pointerDown",
          pointerId: VV.pointerId
        })
      }), {
        capture: !0,
        signal: qV
      }), window.addEventListener("pointermove", (VV => {
        tV({
          type: "move",
          pointerId: VV.pointerId,
          x: VV.clientX,
          y: VV.clientY
        })
      }), {
        signal: qV
      }), window.addEventListener("pointerup", (VV => {
        tV({
          type: "up",
          pointerId: VV.pointerId,
          x: VV.clientX,
          y: VV.clientY
        })
      }), {
        signal: qV
      }), window.addEventListener("pointercancel", (VV => {
        tV({
          type: "cancel",
          pointerId: VV.pointerId
        })
      }), {
        signal: qV
      }), window.addEventListener("contextmenu", (VV => {
        VV.preventDefault()
      }), {
        capture: !0,
        signal: qV
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && tV({
          type: "cancel"
        })
      }), {
        signal: qV
      }), window.addEventListener("blur", (() => {
        tV({
          type: "cancel"
        })
      }), {
        signal: qV
      }), tV({
        type: "press",
        pointerId: VV.pointerId,
        x: VV.clientX,
        y: VV.clientY
      }), {
        dispatch: tV,
        dragging: () => "dragging" === yV.phase
      }
    }

    function CG(VV, GV, FV) {
      const [iV, lV] = (0, kV.useState)(null), [fV, KV] = (0, kV.useState)(null), [yV, IV] = (0, kV.useState)((() => window.matchMedia("(pointer: fine)").matches)), dV = (0, kV.useRef)(void 0), XV = (0, kV.useCallback)((() => {
        clearTimeout(dV.current), lV(null), KV(null)
      }), []), MV = function(VV, GV) {
        const FV = (0, kV.useRef)(GV);
        FV.current = GV;
        const iV = (0, kV.useRef)(null),
          lV = (0, kV.useCallback)((() => {
            var VV;
            null === (VV = iV.current) || void 0 === VV || VV.dispatch({
              type: "cancel"
            })
          }), []);
        (0, kV.useEffect)((() => lV), [lV]);
        const fV = (0, kV.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, kV.useEffect)((() => {
          const GV = VV.current;
          if (null === GV) return;
          const FV = new AbortController,
            {
              signal: kV
            } = FV;
          return GV.addEventListener("scroll", (() => {
            fV.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: kV
          }), GV.addEventListener("pointercancel", (() => {
            fV.current.swiped = !0
          }), {
            signal: kV
          }), window.addEventListener("pointerup", (() => {
            fV.current.swiped = !1
          }), {
            signal: kV
          }), () => {
            FV.abort()
          }
        }), [VV]);
        const KV = (0, kV.useCallback)((VV => {
            var GV;
            null !== (GV = iV.current) && void 0 !== GV && GV.dragging() && VV.cancelable && VV.preventDefault()
          }), []),
          yV = (0, kV.useCallback)((VV => {
            null === VV || void 0 === VV || VV.addEventListener("touchmove", KV, {
              passive: !1
            })
          }), [KV]);
        return {
          press: (0, kV.useCallback)(((GV, kV, lV) => {
            if (!GV.isPrimary || null !== iV.current) return;
            if (fV.current.swiped && performance.now() - fV.current.lastScrollAt < aG) return;
            const yV = DG(GV, kV, lV, VV.current, KV, (() => FV.current), (() => {
              iV.current === yV && (iV.current = null)
            }));
            iV.current = yV
          }), [VV, KV]),
          cancel: lV,
          scrollBlocker: yV
        }
      }(FV, {
        pickUp: lV,
        over: (GV, FV) => {
          KV(null !== FV && null !== MG(VV, GV, FV) ? FV : null)
        },
        drop: (FV, kV) => {
          const iV = null === kV ? null : MG(VV, FV, kV);
          XV(), null !== iV && (null === GV || void 0 === GV || GV(iV))
        },
        cancel: XV
      }), LV = VV.join("\n"), {
        cancel: jV
      } = MV;
      (0, kV.useEffect)((() => {
        jV(), clearTimeout(dV.current), lV(null), KV(null)
      }), [LV, jV]);
      const RV = GV => null === iV ? null : MG(VV, iV, GV),
        eV = VV => ({
          [wG]: TG(VV),
          onDragOver: GV => {
            GV.currentTarget.contains(GV.target) && (GV.stopPropagation(), null !== RV(VV) ? (GV.preventDefault(), GV.dataTransfer.dropEffect = "move", KV(VV)) : KV(null))
          },
          onDragLeave: GV => {
            (function(VV) {
              const {
                relatedTarget: GV,
                currentTarget: FV,
                clientX: kV,
                clientY: iV
              } = VV;
              if (GV instanceof Node) return !FV.contains(GV);
              const lV = FV.getBoundingClientRect();
              return kV < lV.left || kV >= lV.right || iV < lV.top || iV >= lV.bottom
            })(GV) && KV((GV => GV === VV ? null : GV))
          },
          onDrop: FV => {
            FV.preventDefault(), FV.stopPropagation();
            const kV = RV(VV);
            XV(), null !== kV && (null === GV || void 0 === GV || GV(kV))
          }
        }),
        {
          press: gV,
          scrollBlocker: YV
        } = MV,
        wV = (0, kV.useCallback)((VV => ({
          ref: YV,
          draggable: yV,
          onPointerDown: GV => {
            IV("mouse" === GV.pointerType), "mouse" !== GV.pointerType && gV(GV.nativeEvent, GV.currentTarget, VV)
          },
          onDragStart: GV => {
            ! function(VV) {
              VV.dataTransfer.effectAllowed = "move", VV.dataTransfer.setData("text/plain", "")
            }(GV), clearTimeout(dV.current), dV.current = setTimeout((() => {
              lV(VV)
            }))
          },
          onDragEnd: XV
        })), [YV, yV, gV, XV]),
        oV = (0, kV.useMemo)((() => {
          const VV = new WeakMap;
          return GV => {
            let FV = VV.get(GV);
            return void 0 === FV && (FV = wV({
              from: "shelf",
              badge: GV
            }), VV.set(GV, FV)), FV
          }
        }), [wV]);
      return {
        shelfBadge: VV => null !== GV && null !== VV.face.unlockedAt ? oV(VV) : void 0,
        slot: (VV, FV) => ({
          props: null === GV ? {} : {
            ...FV ? wV({
              from: "showcase",
              index: VV
            }) : {},
            ...eV(VV)
          },
          dragged: "showcase" === (null === iV || void 0 === iV ? void 0 : iV.from) && iV.index === VV,
          target: null !== RV(VV),
          over: fV === VV
        }),
        row: () => null === GV ? {} : {
          [wG]: TG("row"),
          onDragOver: VV => {
            VV.stopPropagation(), KV(null)
          },
          onDrop: VV => {
            VV.stopPropagation()
          }
        },
        off: () => null === GV ? {} : eV("off")
      }
    }
    const UG = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      JG = .6,
      EG = 120,
      uG = "creatorGames";

    function rG(VV, GV) {
      return GV.offsetHeight + (parseFloat(getComputedStyle(VV).rowGap) || 0)
    }

    function ZG(VV) {
      let {
        snapshot: GV,
        context: FV,
        openOnKey: lV = null,
        tabsInMenuBar: jV
      } = VV;
      const {
        t: RV
      } = (0, IV.D)(), [eV, gV] = (0, kV.useState)(null), YV = (0, kV.useRef)(null), wV = (0, kV.useRef)(null), oV = (0, kV.useRef)(null), OV = (0, kV.useRef)(null), tV = (0, kV.useRef)(null), qV = (0, kV.useRef)(null), AV = (0, JV.p)(GV.shown.sets), TV = (0, kV.useMemo)((() => (0, LV.p)(GV, AV)), [GV, AV]), cV = TV.map((VV => VV.scope)).join(), pV = void 0 === GV.otherPlayer || null !== FV.saveShowcase, BV = function(VV, GV) {
        const [FV, iV] = (0, kV.useState)(null), lV = GV && !1 !== FV, {
          cabinet: fV,
          column: KV,
          showcase: yV,
          shelves: IV
        } = VV;
        (0, kV.useLayoutEffect)((() => {
          const VV = fV.current,
            GV = KV.current,
            FV = yV.current;
          if (null === VV || null === GV || null === FV) return;
          const kV = () => {
            const kV = window.matchMedia(UG).matches ? VV.clientHeight * JG : 0;
            iV(GV.clientHeight - kV - rG(GV, FV) >= EG)
          };
          kV();
          const lV = new ResizeObserver(kV);
          return lV.observe(GV), lV.observe(FV), () => {
            lV.disconnect()
          }
        }), [fV, KV, yV, lV]);
        const dV = (0, kV.useRef)(null);
        return (0, kV.useLayoutEffect)((() => {
          if (null === FV) return;
          const VV = dV.current;
          if (dV.current = lV, !1 !== VV || !lV) return;
          const GV = KV.current,
            kV = yV.current,
            iV = IV.current,
            fV = null === iV || void 0 === iV ? void 0 : iV.querySelector(".AchievementCabinetBadge.Picked");
          if (GV && kV && iV && fV) {
            const VV = fV.getBoundingClientRect(),
              FV = iV.getBoundingClientRect().top - VV.top;
            FV > 0 && FV < rG(GV, kV) + VV.height && (iV.scrollTop -= FV)
          }
        }), [KV, yV, IV, lV, FV]), lV
      }({
        cabinet: tV,
        column: oV,
        showcase: OV,
        shelves: YV
      }, pV && GV.showcase.length > 0), mV = (0, kV.useMemo)((() => (0, JV.h)(GV, AV)), [GV, AV]), {
        after: DV
      } = (0, XV.g)(YV, "y", `${cV}|${BV}|${mV.length>0}`), {
        saveShowcase: CV
      } = FV, uV = (0, EV.c)(), rV = CG(GV.showcase, CV && !uV ? VV => {
        CV(VV).catch((VV => {
          console.warn("Couldn't save the achievement showcase", VV)
        }))
      } : null, YV), WV = (0, kV.useMemo)((() => TV.map((VV => ({
        set: VV,
        badges: (0, LV.w)(GV, VV, AV),
        summary: (0, zV.x)(GV, VV, AV),
        retiresAtMs: (0, JV.o)(VV)
      })))), [GV, TV, AV]), SV = (0, kV.useMemo)((() => [...WV, ...mV].flatMap((VV => VV.badges))), [WV, mV]), [PV] = (0, kV.useState)((() => null !== lV && (0, LV.k)(SV, lV) ? lV : null)), [HV, nV] = (0, kV.useState)((() => {
        const VV = null === PV ? null : (0, LV.k)(SV, PV);
        return null === PV || null === VV || VV.face.key === PV ? null : {
          badgeKey: VV.key,
          tierKey: PV
        }
      })), [xV, sV] = (0, kV.useState)(null !== PV), [NV, VG] = (0, kV.useState)((() => ({
        withRecord: GV.hasRecord,
        key: null !== PV && void 0 !== PV ? PV : (0, LV.u)(GV, WV[0].badges)
      })));
      !NV.withRecord && GV.hasRecord && VG({
        withRecord: !0,
        key: null !== PV && void 0 !== PV ? PV : (0, LV.u)(GV, WV[0].badges)
      }), (0, kV.useEffect)((() => {
        if (null === PV) return;
        const VV = requestAnimationFrame((() => {
          var VV;
          const GV = null === (VV = YV.current) || void 0 === VV ? void 0 : VV.querySelector(".AchievementCabinetBadge.Picked");
          null === GV || void 0 === GV || GV.scrollIntoView({
            block: window.matchMedia(UG).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(VV)
        }
      }), []);
      const FG = dG(YV, wV, UG),
        iG = FG.release,
        lG = null !== eV && void 0 !== eV ? eV : NV.key,
        fG = null === lG ? null : (0, LV.k)(SV, lG),
        KG = (0, kV.useCallback)(((VV, GV) => {
          iG(), gV(VV), nV(null), sV(!0), null !== GV && window.matchMedia(UG).matches && requestAnimationFrame((() => {
            GV.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [iG]),
        yG = WV.map((VV => {
          let {
            set: GV,
            summary: FV
          } = VV;
          return {
            value: GV.scope,
            icon: FV.mastered ? "crown" : GV.scope === KV.V ? "user" : "gamepad",
            label: (0, ZV.t)(RV, GV.scope)
          }
        }));
      (0, kG.c)(GV).length > 0 && yG.push({
        value: uG,
        icon: "hammer",
        label: RV("achievements:creatorGames")
      });
      const IG = (0, MV.c)({
          pages: yG.map((VV => VV.value)),
          bodyRef: YV,
          innerRef: wV,
          tabsRef: qV,
          mountedCount: yG.length,
          lastMounted: null
        }),
        XG = VV => {
          if (VV !== uG) {
            var GV, FV;
            const kV = WV.find((GV => GV.set.scope === VV)).badges,
              iV = null !== (GV = (0, LV.t)(kV)) && void 0 !== GV ? GV : null === (FV = kV[0]) || void 0 === FV ? void 0 : FV.key;
            iV && (gV(iV), nV(null))
          }
          iG(), (0, iV.flushSync)((() => {
            sV(!1)
          })), IG.jumpTo(VV)
        },
        MG = pV && (0, aV.jsxs)("div", {
          ...rV.row(),
          ref: OV,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: yV.i
          }, ((VV, FV) => {
            const kV = FV < GV.showcase.length ? (0, zV.i)(GV, GV.showcase[FV]) : null,
              iV = rV.slot(FV, null !== kV),
              lV = {
                ...iV.props,
                className: fV()("AchievementCabinetShowcaseSlot", {
                  Dragged: iV.dragged,
                  DropTarget: iV.target,
                  DropOver: iV.over
                })
              };
            return kV ? (0, aV.jsx)("button", {
              ...lV,
              type: "button",
              onClick: VV => {
                KG(kV.key, BV ? null : VV.currentTarget)
              },
              children: (0, aV.jsx)(UV.d, {
                scope: kV.scope,
                id: kV.id,
                locked: !1
              })
            }, FV) : (0, aV.jsx)("span", {
              ...lV
            }, FV)
          })), (0, aV.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: RV("achievements:showcaseLabel")
          })]
        });
      return (0, aV.jsxs)("div", {
        ref: tV,
        className: fV()("AchievementCabinetView", {
          SheetOpen: xV && null !== fG
        }),
        children: [!jV && (0, aV.jsx)(GG, {
          tabs: yG,
          onPick: XG
        }), (0, aV.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, aV.jsxs)("div", {
            ...rV.off(),
            ref: oV,
            className: "AchievementCabinetShelvesColumn",
            children: [BV && MG, (0, aV.jsx)("div", {
              ...IG.scrollerProps,
              onScroll: () => {
                FG.onShelvesScroll(), IG.scrollerProps.onScroll()
              },
              ref: YV,
              className: fV()("AchievementCabinetShelves", {
                MoreBelow: DV
              }),
              children: (0, aV.jsxs)("div", {
                ref: wV,
                className: "AchievementCabinetShelvesInner",
                children: [jV && (0, aV.jsx)(dV.d, {
                  tabs: yG,
                  value: IG.lit,
                  ariaLabel: RV("achievements:tab"),
                  reselectable: !0,
                  onChange: XG,
                  rowRef: qV
                }), !BV && MG, WV.map((VV => {
                  let {
                    set: kV,
                    badges: iV,
                    summary: lV,
                    retiresAtMs: fV
                  } = VV;
                  return (0, aV.jsx)(bV, {
                    snapshot: GV,
                    set: kV,
                    badges: iV,
                    summary: lV,
                    retiresAtMs: fV,
                    nowMs: AV,
                    rarities: FV.rarities,
                    picked: fG,
                    onPick: KG,
                    dragProps: rV.shelfBadge,
                    sectionRef: IG.sectionRef(kV.scope)
                  }, kV.scope)
                })), mV.length > 0 && (0, aV.jsx)(hV, {
                  groups: mV,
                  rarities: FV.rarities,
                  picked: fG,
                  onPick: KG,
                  dragProps: rV.shelfBadge
                }), (0, aV.jsx)("div", {
                  ref: IG.sectionRef(uG),
                  children: (0, aV.jsx)(QV.c, {
                    snapshot: GV
                  })
                }), (0, aV.jsx)("div", {
                  ref: FG.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), fG && (0, aV.jsx)(vV, {
            badge: fG,
            snapshot: GV,
            context: FV,
            shownKey: (null === HV || void 0 === HV ? void 0 : HV.badgeKey) === fG.key ? HV.tierKey : null,
            onShowTier: VV => {
              nV({
                badgeKey: fG.key,
                tierKey: VV
              })
            },
            onClose: () => {
              FG.closing(), sV(!1)
            },
            nowMs: AV
          }, fG.key)]
        })]
      })
    }
  },
  44531: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      c: () => dV,
      e: () => IV
    });
    var kV = FV(76),
      iV = FV(1565),
      lV = FV(1979),
      fV = FV(44458),
      KV = FV(41961),
      yV = FV(1444);

    function IV(VV) {
      const [GV, FV] = (0, kV.useState)(null), [iV, lV] = (0, kV.useState)(null);
      return {
        claiming: GV === VV,
        failed: iV === VV,
        send: GV => {
          FV(VV), lV(null), GV().catch((GV => {
            console.warn("Couldn't claim achievements", GV), lV(VV)
          })).finally((() => {
            FV((GV => GV === VV ? null : GV))
          }))
        }
      }
    }

    function dV(VV) {
      let {
        badge: GV,
        claims: FV,
        className: kV,
        failedClassName: dV
      } = VV;
      const {
        t: XV,
        selectedLanguage: MV
      } = (0, iV.D)(), LV = IV(GV.key), jV = (0, fV.l)(GV);
      return jV ? jV.here ? (0, yV.jsxs)(yV.Fragment, {
        children: [(0, yV.jsx)(lV.h, {
          className: kV,
          disabled: LV.claiming,
          onClick: () => {
            LV.send((() => FV.claim(jV.keys)))
          },
          children: [XV("achievements:claim"), ...(0, KV.D)(XV, MV.code, jV.xp, jV.rewards)].join(" \xb7 ")
        }), LV.failed && (0, yV.jsx)("span", {
          className: dV,
          children: XV("achievements:claimFailed")
        })]
      }) : (0, yV.jsx)(lV.h, {
        className: kV,
        disabled: !0,
        children: XV("achievements:claimIn", {
          game: (0, KV.t)(XV, GV.face.scope)
        })
      }) : null
    }

    function XV(VV) {
      let {
        snapshot: GV,
        claims: FV,
        className: kV,
        failedClassName: fV
      } = VV;
      const {
        t: KV,
        selectedLanguage: dV
      } = (0, iV.D)(), XV = IV("all"), MV = GV.claimable.length;
      return 0 === MV ? null : (0, yV.jsxs)(yV.Fragment, {
        children: [(0, yV.jsx)(lV.h, {
          className: kV,
          disabled: XV.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(MV)
          },
          onClick: () => {
            XV.send(FV.claimAll)
          },
          children: KV("achievements:claimAll", {
            count: MV.toLocaleString(dV.code)
          })
        }), XV.failed && (0, yV.jsx)("span", {
          className: fV,
          children: KV("achievements:claimFailed")
        })]
      })
    }
  },
  44539: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => RV,
      e: () => LV
    });
    FV(44444);
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1649),
      yV = FV(41933),
      IV = FV(44435),
      dV = FV(41961),
      XV = FV(44546),
      MV = FV(1444);

    function LV() {
      const {
        t: VV
      } = (0, fV.D)();
      return (0, MV.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: VV("achievements:unverifiedHint"),
        children: VV("achievements:unverified")
      })
    }

    function jV(VV) {
      let {
        snapshot: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, fV.D)(), iV = kV.code, KV = (0, XV.c)(GV);
      return (0, MV.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, MV.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === KV.length ? FV("achievements:creatorGamesEmpty") : FV((0, dV.N)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), KV.map((VV => (0, MV.jsxs)("section", {
          className: lV()("AchievementCreatorGame", {
            Current: VV.current
          }),
          children: [(0, MV.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, MV.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: VV.name
            }), (0, MV.jsx)(LV, {}), (0, MV.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === VV.total ? FV("achievements:creatorUnlockedCount", {
                count: VV.unlocked.toLocaleString(iV)
              }) : FV("achievements:unlockedCount", {
                unlocked: VV.unlocked.toLocaleString(iV),
                total: VV.total.toLocaleString(iV)
              })
            })]
          }), VV.achievements.map((VV => (0, MV.jsx)(eV, {
            view: VV
          }, VV.key)))]
        }, VV.scope)))]
      })
    }
    const RV = (0, kV.memo)((function(VV) {
      let {
        snapshot: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)();
      return 0 === (0, XV.c)(GV).length ? null : (0, MV.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, MV.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: FV("achievements:creatorGames")
        }), (0, MV.jsx)(jV, {
          snapshot: GV
        })]
      })
    }));

    function eV(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, fV.D)(), iV = null === GV.unlockedAt;
      return (0, MV.jsxs)(KV.e, {
        level: 2,
        surface: iV ? "panel" : "card",
        className: lV()("AchievementRow", {
          Locked: iV
        }),
        children: [(0, MV.jsx)(yV.d, {
          className: "AchievementRowIcon",
          scope: GV.scope,
          id: GV.id,
          locked: iV
        }), (0, MV.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, MV.jsx)("span", {
            className: "AchievementRowTitle",
            children: GV.title
          }), (0, MV.jsx)("span", {
            className: "AchievementRowDescription",
            children: GV.description
          }), (0, MV.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [GV.progress && (0, MV.jsx)(IV.e, {
              value: GV.progress.value,
              target: GV.progress.target
            }), null !== GV.unlockedAt && (0, MV.jsx)("span", {
              children: FV("achievements:unlockedOn", {
                date: (0, dV.e)(kV.code, GV.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44489: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(41541),
      fV = FV(1565),
      KV = FV(1897),
      yV = FV(41961),
      IV = FV(1444);

    function dV(VV) {
      let {
        level: GV,
        totalXp: FV,
        wide: kV = !1
      } = VV;
      const {
        t: dV,
        selectedLanguage: XV
      } = (0, fV.D)();
      if (!lV.b) return null;
      const MV = XV.code,
        LV = (0, yV.L)(dV, MV, GV);
      let jV;
      return kV ? jV = LV : void 0 !== FV && (jV = dV("achievements:xp", {
        xp: FV.toLocaleString(MV)
      })), (0, IV.jsxs)("div", {
        className: iV()("AchievementLevelChip", {
          Wide: kV
        }),
        title: LV,
        children: [(0, IV.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, lV.e)(GV.level)
          },
          children: [(0, IV.jsx)(KV.e, {
            name: "trophy"
          }), dV("achievements:accountLevel", {
            level: GV.level.toLocaleString(MV)
          })]
        }), (kV || void 0 !== jV) && (0, IV.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [kV && (0, IV.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, IV.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * GV.xpIntoLevel / GV.xpForNextLevel + "%"
              }
            })
          }), void 0 !== jV && (0, IV.jsx)("span", {
            className: "AchievementLevelChipText",
            children: jV
          })]
        })]
      })
    }
  },
  44497: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    const kV = 64;
    var iV = FV(2019),
      lV = FV(1475),
      fV = FV(5387),
      KV = FV(41979);
    async function yV(VV) {
      const GV = await lV.userContextManager.getCurrentUserContext(),
        FV = [];
      try {
        for (let lV = 0; lV < VV.length; lV += kV) {
          const KV = {
              achKeys: VV.slice(lV, lV + kV)
            },
            yV = await iV.e.makeSocialApiRequest("/social/claim-achievements", GV, KV, {
              retries: 0
            });
          if (FV.push(...yV.achClaimed), yV.achPass) {
            const {
              achPassSeasonId: VV,
              achPassXp: FV,
              achPassGainedXp: kV
            } = yV.achPass;
            fV.b.noteClaimedXp(GV, VV, FV, kV)
          }
        }
      } finally {
        (0, KV.invalidatePlayerAchievements)()
      }
      return FV
    }
  },
  44514: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      c: () => dV
    });
    var kV = FV(76),
      iV = FV(2019),
      lV = FV(1475),
      fV = FV(41979);
    let KV = 0;
    const yV = new Set;

    function IV(VV) {
      KV = VV;
      for (const GV of yV) GV()
    }

    function dV() {
      const [VV, GV] = (0, kV.useState)(KV > 0);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          GV(KV > 0)
        };
        return VV(), yV.add(VV), () => {
          yV.delete(VV)
        }
      }), []), VV
    }
    async function XV(VV) {
      IV(KV + 1);
      try {
        const GV = {
            achKeys: [...VV]
          },
          FV = await iV.e.makeSocialApiRequest("/social/set-achievement-showcase", await lV.userContextManager.getCurrentUserContext(), GV, {
            retries: 0
          });
        return (0, fV.invalidatePlayerAchievements)(), FV.achShowcase
      } finally {
        IV(KV - 1)
      }
    }
  },
  44546: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => lV
    });
    var kV = FV(4497);

    function iV(VV, GV) {
      let FV = 0;
      for (const lV in VV.unlocks) {
        var iV;
        (null === (iV = (0, kV.n)(lV)) || void 0 === iV ? void 0 : iV.scope) === GV && FV++
      }
      return FV
    }

    function lV(VV) {
      const {
        creatorSet: GV
      } = VV, FV = [];
      if (GV) {
        const {
          scope: lV,
          name: fV
        } = GV.game, KV = GV.achievements.map((GV => {
          const FV = (0, kV.g)(lV, GV.id),
            iV = Object.hasOwn(VV.unlocks, FV) ? VV.unlocks[FV] : null,
            fV = Object.hasOwn(VV.counters, FV) ? VV.counters[FV] : 0;
          return {
            key: FV,
            scope: lV,
            id: GV.id,
            title: GV.title,
            description: GV.description,
            unlockedAt: iV,
            progress: null === iV && void 0 !== GV.target ? {
              value: Math.min(fV, GV.target),
              target: GV.target
            } : null
          }
        }));
        FV.push({
          scope: lV,
          name: fV,
          current: !0,
          unlocked: iV(VV, lV),
          total: KV.length,
          achievements: [...KV.filter((VV => null !== VV.unlockedAt)), ...KV.filter((VV => null === VV.unlockedAt))]
        })
      }
      for (const kV of VV.creatorGames) kV.scope !== (null === GV || void 0 === GV ? void 0 : GV.game.scope) && FV.push({
        scope: kV.scope,
        name: kV.name,
        current: !1,
        unlocked: iV(VV, kV.scope),
        total: null,
        achievements: []
      });
      return FV
    }

    function fV(VV, GV) {
      const FV = (0, kV.n)(GV);
      if (!FV || !(0, kV.j)(FV.scope)) return null;
      const [iV] = lV(VV), fV = null !== iV && void 0 !== iV && iV.current && iV.scope === FV.scope ? iV.achievements.find((VV => VV.key === GV)) : void 0;
      return fV ? {
        ...fV,
        gameName: iV.name
      } : null
    }
  },
  44537: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      h: () => yV
    });
    var kV = FV(76),
      iV = FV(2019),
      lV = FV(1472);
    const fV = 6e4;
    let KV = null;

    function yV() {
      const {
        userContext: VV,
        isUserContextUpdating: GV
      } = (0, lV.e)(), [FV, yV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        if (GV) return;
        let FV = !0;
        return yV(null),
          function(VV, GV) {
            var FV;
            if ((null === (FV = KV) || void 0 === FV ? void 0 : FV.userContext) === VV && GV - KV.requestedAtMs < fV) return KV.response;
            const kV = iV.e.makeSocialApiRequest("/social/get-friends-achievements", VV, {}),
              lV = {
                userContext: VV,
                response: kV,
                requestedAtMs: GV
              };
            return KV = lV, kV.catch((() => {
              KV === lV && (KV = null)
            })), kV
          }(VV, Date.now()).then((VV => {
            FV && null !== VV.achHeld && yV(VV)
          })).catch((VV => {
            console.error("Failed to load friends' achievements", VV)
          })), () => {
            FV = !1
          }
      }), [GV, VV]), FV
    }
    let IV = null;

    function dV(VV, GV) {
      if (IV) return IV(GV);
      const FV = {
        achKey: GV
      };
      return iV.e.makeSocialApiRequest("/social/get-achievement-friends", VV, FV).then((VV => VV.achFriends))
    }
  },
  44506: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      f: () => XV,
      i: () => MV
    });
    var kV = FV(76),
      iV = FV(41940),
      lV = FV(44374),
      fV = FV(44497),
      KV = FV(44514),
      yV = FV(44462),
      IV = FV(44522);
    const dV = {
        saveShowcase: KV.b,
        claim: fV.c
      },
      XV = {
        achAll: !0
      };

    function MV(VV, GV) {
      const [FV, fV] = (0, kV.useState)(null), KV = (0, kV.useRef)(VV);
      (0, kV.useEffect)((() => {
        KV.current = VV
      }), [VV]);
      const dV = (0, IV.e)(),
        XV = (0, kV.useMemo)((() => {
          var GV;
          if (null === VV || void 0 === VV || !VV.achView || !VV.achAll) return null;
          const kV = (null === FV || void 0 === FV ? void 0 : FV.over) === VV ? FV : null,
            fV = null === (GV = VV.achOwnClaimable) || void 0 === GV ? void 0 : GV.filter((VV => !(null !== kV && void 0 !== kV && kV.claimed.includes(VV))));
          let KV;
          if (fV && VV.achOwnAll) KV = function(VV, GV, FV, kV) {
            var fV;
            const KV = {
              ...GV.achClaims
            };
            for (const iV of Object.keys(GV.achUnlocks)) Object.hasOwn(KV, iV) || FV.includes(iV) || (KV[iV] = 0);
            return (0, lV.b)({
              hasRecord: (null !== (fV = VV.achView.achXp) && void 0 !== fV ? fV : 0) > 0 || Object.keys(GV.achUnlocks).length > 0,
              releasedScopes: VV.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: GV.achUnlocks,
              claims: KV,
              counters: GV.achCounters,
              showcase: VV.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, iV.e, kV)
          }(VV, VV.achOwnAll, fV, dV);
          else {
            const GV = (0, yV.e)(VV.achView, VV.achAll, VV.achReleasedScopes);
            KV = fV ? function(VV, GV, FV) {
              const kV = {
                ...VV.claims
              };
              for (const iV of GV) delete kV[iV];
              const lV = GV.filter((VV => iV.e.givesClaimAt(VV, FV))),
                fV = lV.filter((VV => iV.e.isClaimableIn(VV, [])));
              return {
                ...VV,
                hasRecord: VV.xp > 0 || Object.keys(VV.unlocks).length > 0,
                claims: kV,
                unclaimed: lV,
                claimable: fV
              }
            }(GV, fV, dV) : GV
          }
          return null !== kV && void 0 !== kV && kV.showcase ? {
            ...KV,
            showcase: kV.showcase
          } : KV
        }), [VV, FV, dV]);
      if (!GV) return {
        snapshot: XV,
        saveShowcase: null,
        claims: null
      };
      const MV = VV => {
          const GV = KV.current;
          GV && fV((FV => VV((null === FV || void 0 === FV ? void 0 : FV.over) === GV ? FV : {
            over: GV,
            showcase: null,
            claimed: []
          })))
        },
        LV = async VV => {
          if (VV.length > 0) {
            const FV = await GV.claim(VV);
            MV((VV => ({
              ...VV,
              claimed: [...VV.claimed, ...FV]
            })))
          }
        };
      return {
        snapshot: XV,
        saveShowcase: async VV => {
          const FV = await GV.saveShowcase(VV);
          MV((VV => ({
            ...VV,
            showcase: FV
          })))
        },
        claims: {
          claim: LV,
          claimAll: () => {
            var VV;
            return LV(null !== (VV = null === XV || void 0 === XV ? void 0 : XV.claimable) && void 0 !== VV ? VV : [])
          }
        }
      }
    }
  },
  44522: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(76),
      iV = FV(44426),
      lV = FV(5190);

    function fV() {
      const [VV, GV] = (0, kV.useState)(lV.u);
      return (0, kV.useEffect)((() => (0, iV.b)((() => {
        GV((0, lV.u)())
      }))), []), VV
    }
  },
  44528: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(76);

    function iV(VV) {
      let {
        pages: GV,
        bodyRef: FV,
        innerRef: iV,
        tabsRef: lV,
        mountedCount: fV,
        lastMounted: KV,
        placeFocused: yV
      } = VV;
      const IV = (0, kV.useRef)(new Map),
        [dV, XV] = (0, kV.useState)(null),
        MV = (0, kV.useRef)(dV),
        LV = (0, kV.useRef)(0),
        [jV, RV] = (0, kV.useState)(GV[0]),
        eV = null !== dV && void 0 !== dV ? dV : GV.includes(jV) ? jV : GV[0],
        gV = (0, kV.useRef)(yV);
      gV.current = yV;
      const YV = VV => {
          MV.current = VV, XV(VV)
        },
        wV = VV => {
          var GV;
          const kV = FV.current,
            iV = IV.current.get(VV);
          void 0 !== iV && (!0 !== (null === (GV = gV.current) || void 0 === GV ? void 0 : GV.call(gV, iV)) && (null === iV.previousElementSibling ? kV.scrollTop = 0 : iV.scrollIntoView({
            block: "start"
          })), LV.current = kV.scrollTop)
        },
        oV = () => {
          null !== MV.current && wV(MV.current)
        },
        OV = () => {
          const VV = FV.current,
            kV = VV.getBoundingClientRect().top,
            iV = GV.map((VV => {
              var GV, FV;
              return (null !== (GV = null === (FV = IV.current.get(VV)) || void 0 === FV ? void 0 : FV.getBoundingClientRect().top) && void 0 !== GV ? GV : 1 / 0) - kV
            })),
            lV = null === KV && VV.scrollTop + VV.clientHeight >= VV.scrollHeight - 1;
          RV(GV[function(VV, GV) {
            if (GV) return VV.length - 1;
            const FV = VV.findLastIndex((VV => VV <= 1));
            return Math.max(0, FV)
          }(iV, lV)])
        },
        tV = () => {
          null !== MV.current && (YV(null), OV())
        };
      (0, kV.useLayoutEffect)((() => {
        null === MV.current || GV.includes(MV.current) || tV()
      })), (0, kV.useLayoutEffect)((() => {
        const VV = MV.current;
        null !== VV && (null === KV || GV.indexOf(KV) < GV.indexOf(VV)) && wV(VV)
      }), [fV]), (0, kV.useEffect)((() => {
        const VV = new ResizeObserver(oV);
        return VV.observe(FV.current), VV.observe(iV.current), () => {
          VV.disconnect()
        }
      }), []);
      const qV = (0, kV.useRef)(new Map);
      return {
        lit: eV,
        held: dV,
        jumpTo: VV => {
          YV(VV), wV(VV)
        },
        placeHeld: oV,
        sectionRef: VV => {
          let GV = qV.current.get(VV);
          return void 0 === GV && (GV = GV => {
            GV ? IV.current.set(VV, GV) : IV.current.delete(VV)
          }, qV.current.set(VV, GV)), GV
        },
        scrollerProps: {
          onScroll: () => {
            null === MV.current ? OV() : Math.abs(FV.current.scrollTop - LV.current) > 1 && tV()
          },
          onClick: VV => {
            var GV;
            null !== (GV = lV.current) && void 0 !== GV && GV.contains(VV.target) || tV()
          },
          onFocus: VV => {
            var GV;
            const FV = null === MV.current ? null : IV.current.get(MV.current);
            !FV || FV.contains(VV.target) || null !== (GV = lV.current) && void 0 !== GV && GV.contains(VV.target) || tV()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);