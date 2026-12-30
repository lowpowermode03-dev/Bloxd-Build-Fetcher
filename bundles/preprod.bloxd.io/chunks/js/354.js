export const id = 354;
export const ids = [354];
export const modules = {
  44945: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Bx
    });
    var am = Qm(54),
      Xm = Qm(63),
      Om = Qm(1349),
      nm = Qm.n(Om),
      gm = Qm(5268),
      Ym = Qm(42465),
      cm = Qm(1469),
      Km = Qm(39549),
      ym = Qm(2325),
      em = Qm(44947),
      Fm = Qm(44875),
      bm = Qm(1934),
      Vm = Qm(1809),
      Dm = Qm(1835),
      um = Qm(44953),
      Pm = Qm(44864),
      tm = Qm(428),
      Jm = Qm(123);
    const Am = 5;

    function Zm(mm, xm) {
      return null !== xm && mm.achName.toLowerCase() === xm.toLowerCase()
    }
    var km = Qm(3947),
      om = Qm(3780),
      Sm = Qm(1394),
      Tm = Qm(2196),
      rm = Qm(44955),
      dm = Qm(1375);

    function sm(mm) {
      let {
        friends: xm,
        achievementKey: Qm,
        companion: Xm
      } = mm;
      const {
        t: Om,
        selectedLanguage: gm
      } = (0, cm.A)(), {
        userContext: Ym
      } = (0, Sm.d)(), [Km, ym] = (0, am.useState)(null), [em, Fm] = (0, am.useState)(null), bm = (0, am.useRef)(!0);
      (0, am.useEffect)((() => (bm.current = !0, () => {
        bm.current = !1
      })), []);
      const Vm = function(mm, xm, Qm) {
        const am = (0, Jm.b)(mm.achHeld, xm);
        if (!am) return null;
        const Xm = am.achNamed.map((xm => mm.achFriends[xm]));
        null !== am.achWith && (Xm.push(mm.achFriends[am.achWith]), Xm.sort(((mm, xm) => mm.achName.localeCompare(xm.achName))));
        const Om = mm => Zm(mm, Qm),
          nm = Xm.some(Om),
          gm = nm ? am.achCount - 1 : am.achCount;
        return 0 === gm ? null : {
          count: gm,
          named: Xm.filter((mm => !Om(mm))).slice(0, Am),
          others: nm
        }
      }(xm, Qm, Xm);
      if (!Vm) return null;
      const um = (null === Km || void 0 === Km ? void 0 : Km.key) === Qm ? function(mm, xm) {
          return mm.filter((mm => !Zm(mm, xm)))
        }(Km.friends, Xm) : null,
        Pm = um && um.length > 0 ? um : null,
        tm = null !== Pm && void 0 !== Pm ? Pm : Vm.named,
        km = Pm ? 0 : Vm.count - Vm.named.length,
        om = Pm ? Pm.length : Vm.count;
      return (0, dm.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, dm.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, dm.jsx)(Dm.d, {
            name: "user-group"
          }), Gm(Om, om.toLocaleString(gm.code), 1 === om, Vm.others)]
        }), tm.length > 0 && (0, dm.jsxs)("span", {
          className: nm()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Pm
          }),
          children: [tm.map((mm => (0, dm.jsx)(fm, {
            friend: mm
          }, mm.achName))), km > 0 && (0, dm.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: em === Qm,
            onClick: () => {
              if (em === Qm) return;
              const mm = Qm;
              Fm(mm), (0, rm.b)(Ym, mm).then((xm => {
                bm.current && xm && xm.length > 0 && ym({
                  key: mm,
                  friends: xm
                })
              })).catch((mm => {
                console.error("Failed to load an achievement's friends", mm), bm.current && Tm.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                bm.current && Fm((xm => xm === mm ? null : xm))
              }))
            },
            children: Om("achievements:friendsMore", {
              count: km.toLocaleString(gm.code)
            })
          })]
        })]
      })
    }

    function Gm(mm, xm, Qm, am) {
      return am ? Qm ? mm("achievements:otherFriendsHaveOne") : mm("achievements:otherFriendsHaveMany", {
        count: xm
      }) : Qm ? mm("achievements:friendsHaveOne") : mm("achievements:friendsHaveMany", {
        count: xm
      })
    }

    function fm(mm) {
      let {
        friend: xm
      } = mm;
      const Qm = (0, am.useRef)(null);
      return (0, am.useEffect)((() => () => {
        om.c.release(Qm)
      }), []), (0, dm.jsx)("button", {
        ref: Qm,
        type: "button",
        className: "AchievementFriendName",
        [om.f]: !0,
        onClick: () => {
          const mm = (0, km.d)(xm.achName);
          om.c.toggle(Qm, {
            playerSocialPreview: null !== mm && void 0 !== mm ? mm : hm(xm),
            isFriend: !0,
            showLocation: void 0 !== mm,
            anchor: Qm.current
          })
        },
        children: xm.achName
      })
    }

    function hm(mm) {
      return {
        isError: !1,
        name: mm.achName,
        urlId: mm.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: tm.b,
        location: {
          status: "offline"
        }
      }
    }
    var Um = Qm(42416),
      Nm = Qm(44869),
      wm = Qm(44935),
      Im = Qm(44851),
      Em = Qm(44890),
      Bm = Qm(42456),
      pm = Qm(1523);

    function lm(mm) {
      let {
        badge: xm,
        snapshot: Qm,
        context: Xm,
        shownKey: Om,
        onShowTier: gm,
        onClose: Ym,
        nowMs: Km
      } = mm;
      const {
        t: em,
        selectedLanguage: Vm
      } = (0, cm.A)(), tm = (0, Fm.y)(xm, Om), Jm = (0, Fm.r)(xm, tm), Am = null === tm.unlockedAt, Zm = (0, Bm.n)(em, tm), km = Am ? tm : xm.next, om = null === km || null === km.countsIn || km.hidden ? null : (0, Bm.j)(em, km.countsIn, km.scope, km.countsInMaxPerMinute), Sm = Xm.rarities.get(tm.key), Tm = Am || tm.toClaim ? (0, Bm.P)(em, Vm.code, tm.xp) : null, rm = (0, Nm.i)(em, Vm.code, tm, Km), Gm = (0, am.useRef)(null), fm = (0, am.useRef)(null), {
        after: hm
      } = (0, ym.i)(Gm, "y", tm.key), wm = (0, am.useRef)(!0);
      return (0, am.useEffect)((() => {
        var mm;
        null === Om || wm.current || (null === (mm = fm.current) || void 0 === mm || mm.focus());
        wm.current = !1
      }), [Om]), (0, dm.jsxs)(pm.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Gm,
        className: nm()("AchievementCabinetDetail", (0, Pm.f)(tm.difficulty), {
          MoreBelow: hm
        }),
        children: [(0, dm.jsx)(bm.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: em("notifications:close"),
          onClick: Ym,
          children: (0, dm.jsx)(Dm.d, {
            name: "xmark"
          })
        }), (0, dm.jsxs)("div", {
          ref: fm,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, dm.jsx)(Um.e, {
            className: "AchievementCabinetDetailIcon",
            scope: tm.scope,
            id: tm.id,
            locked: Am,
            hidden: tm.hidden
          }), (0, dm.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, dm.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Bm.G)(em, tm)
            }), (0, dm.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, dm.jsx)("span", {
                children: (0, Bm.y)(em, tm.scope)
              }), tm.tier && (0, dm.jsx)("span", {
                children: (0, Bm.C)(em, tm.tier)
              }), (0, dm.jsx)(Pm.e, {
                difficulty: tm.difficulty
              }), null !== Tm && (0, dm.jsx)("span", {
                children: Tm
              }), tm.toClaim && (0, dm.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: em("achievements:toClaimTag")
              }), null !== rm && (0, dm.jsx)("span", {
                children: rm
              })]
            })]
          })]
        }), (Zm || null !== om) && (0, dm.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Zm, null !== om && (0, dm.jsx)(Wm, {
            text: om
          })]
        }), (0, dm.jsx)(Mm, {
          view: tm
        }), Sm && (0, dm.jsx)(Em.c, {
          rarity: Sm
        }), null !== tm.companion && (0, dm.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, dm.jsx)(Dm.d, {
            name: "user-group"
          }), em("achievements:earnedWith", {
            name: tm.companion
          })]
        }), Xm.friends && (0, dm.jsx)(sm, {
          friends: Xm.friends,
          achievementKey: tm.key,
          companion: tm.companion
        }), (Xm.claims || Xm.saveShowcase) && (0, dm.jsxs)("div", {
          className: nm()("AchievementCabinetDetailActions", {
            Hidden: Am
          }),
          children: [Xm.claims && (0, dm.jsx)(um.g, {
            badge: xm,
            claims: Xm.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== xm.face.unlockedAt && Xm.saveShowcase && (0, dm.jsx)(jm, {
            badge: xm,
            snapshot: Qm,
            save: Xm.saveShowcase
          })]
        }), Jm.length > 0 && (0, dm.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Jm.map((mm => (0, dm.jsx)("li", {
            children: (0, dm.jsx)(im, {
              view: mm,
              next: mm === xm.next,
              onPick: () => {
                gm(mm.key)
              }
            })
          }, mm.key)))
        })]
      })
    }

    function Mm(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, cm.A)();
      return null !== xm.unlockedAt ? (0, dm.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: xm.undated ? Qm("achievements:earned") : Qm("achievements:unlockedOn", {
          date: (0, Bm.e)(am.code, xm.unlockedAt)
        })
      }) : xm.hidden ? (0, dm.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Qm("achievements:secretProgress")
      }) : xm.progress && (0, dm.jsx)(Im.d, {
        value: xm.progress.value,
        target: xm.progress.target
      })
    }

    function im(mm) {
      let {
        view: xm,
        next: Qm,
        onPick: am
      } = mm;
      const {
        t: Xm,
        selectedLanguage: Om
      } = (0, cm.A)(), gm = null === xm.unlockedAt, Ym = gm ? (0, Bm.P)(Xm, Om.code, xm.xp) : xm.undated ? Xm("achievements:earned") : (0, Bm.e)(Om.code, xm.unlockedAt);
      return (0, dm.jsxs)("button", {
        type: "button",
        className: nm()("AchievementCabinetTier", (0, Pm.f)(xm.difficulty), {
          Locked: gm,
          Next: Qm
        }),
        onClick: am,
        children: [(0, dm.jsx)(Um.e, {
          scope: xm.scope,
          id: xm.id,
          locked: gm,
          hidden: xm.hidden,
          lockBadge: !1
        }), (0, dm.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, dm.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, dm.jsx)("span", {
              children: (0, Bm.G)(Xm, xm)
            }), (0, dm.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, dm.jsx)(Pm.e, {
                difficulty: xm.difficulty
              }), null !== Ym && (0, dm.jsxs)("span", {
                children: [Ym, xm.toClaim && (0, dm.jsxs)(dm.Fragment, {
                  children: [" \xb7 ", (0, dm.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Xm("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, dm.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Bm.n)(Xm, xm)
          }), Qm && (0, dm.jsx)(Mm, {
            view: xm
          })]
        })]
      })
    }

    function Wm(mm) {
      let {
        text: xm
      } = mm;
      return (0, dm.jsx)(Vm.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, dm.jsx)("div", {
          className: "CircleInfoTooltip",
          children: xm
        }),
        children: (0, dm.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": xm,
          children: (0, dm.jsx)(Dm.d, {
            name: "circle-question"
          })
        })
      })
    }

    function jm(mm) {
      let {
        badge: xm,
        snapshot: Qm,
        save: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), [nm, gm] = (0, am.useState)(!1), Km = (0, wm.d)(), [ym, em] = (0, am.useState)(null), um = mm => (0, Fm.c)(xm, mm), Pm = Qm.showcase.some(um), tm = !Pm && Qm.showcase.length >= Ym.g;
      return (0, dm.jsxs)(dm.Fragment, {
        children: [(0, dm.jsx)(Vm.g, {
          tooltipInner: Om("achievements:showcaseFull"),
          hideTooltip: !tm,
          children: (0, dm.jsxs)(bm._, {
            className: "AchievementCabinetDetailAction",
            active: Pm,
            disabled: tm || nm || Km,
            onClick: () => {
              const mm = xm.face.key;
              gm(!0), em(null), Xm(Pm ? Qm.showcase.filter((mm => !um(mm))) : [...Qm.showcase, mm]).catch((xm => {
                console.warn("Couldn't save the achievement showcase", xm), em(mm)
              })).finally((() => {
                gm(!1)
              }))
            },
            children: [(0, dm.jsx)(Dm.d, {
              name: "star"
            }), Om(Pm ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), ym === xm.face.key && (0, dm.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Om("achievements:showcaseFailed")
        })]
      })
    }
    var qm = Qm(135);
    const zm = (0, am.memo)((function(mm) {
      let {
        badge: xm,
        rarities: Qm,
        picked: am,
        onPick: Xm,
        dragProps: Om,
        endsIn: gm = null,
        caption: Ym = null
      } = mm;
      const {
        t: Km,
        selectedLanguage: ym
      } = (0, cm.A)(), {
        face: em
      } = xm, bm = xm.tiers.length > 1, Vm = Qm.get(em.key), Dm = (0, Fm.i)(xm), um = null !== Dm, Pm = [(0, Bm.G)(Km, em), ...Vm ? [(0, Bm.v)(Km, ym.code, Vm)] : [], ...um ? [Km("achievements:toClaimTag")] : [], ...gm ? [(0, Bm.p)(Km, ym.code, gm)] : [], ...null !== Ym ? [Ym] : []].join(" \xb7 ");
      return (0, dm.jsxs)("button", {
        ...Om,
        type: "button",
        className: nm()("AchievementCabinetBadge", {
          Picked: am,
          ToClaim: um
        }),
        "aria-pressed": am,
        title: Pm,
        onClick: mm => {
          Xm(xm.key, mm.currentTarget)
        },
        children: [(0, dm.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, dm.jsx)(Um.e, {
            scope: em.scope,
            id: em.id,
            locked: null === em.unlockedAt,
            hidden: em.hidden,
            lockBadge: !1
          }), Dm && (0, dm.jsx)("span", {
            className: nm()("AchievementCabinetBadgeClaim", {
              Here: Dm.here
            })
          }), gm && (0, dm.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Bm.F)(Km, ym.code, gm)
          }), bm && (0, dm.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: xm.tiers.map((mm => (0, dm.jsx)("span", {
              className: nm()("AchievementCabinetBadgeTier", {
                Earned: null !== mm.unlockedAt,
                ToClaim: mm.toClaim
              })
            }, mm.key)))
          })]
        }), null !== Ym && (0, dm.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Ym
        })]
      })
    }), Lm);

    function Lm(mm, xm) {
      let {
        endsIn: Qm = null,
        ...am
      } = mm, {
        endsIn: Xm = null,
        ...Om
      } = xm;
      return (0, qm.Xc)(am, Om) && (0, qm.Xc)(Qm, Xm)
    }
    var Cm = Qm(44884);

    function Rm(mm) {
      let {
        snapshot: xm,
        set: Qm,
        badges: am,
        summary: Xm,
        retiresAtMs: Om,
        nowMs: gm,
        rarities: Ym,
        picked: Km,
        onPick: ym,
        dragProps: em,
        sectionRef: Fm
      } = mm;
      const {
        t: bm,
        selectedLanguage: Vm
      } = (0, cm.A)(), um = Vm.code, Pm = (0, Cm.w)(xm, Qm.scope), tm = null === Om || Xm.mastered ? null : (0, Nm.b)(Om, gm), Jm = bm("achievements:toClaim", {
        count: Xm.toClaim.toLocaleString(um)
      });
      return (0, dm.jsxs)("section", {
        ref: Fm,
        className: "AchievementCabinetShelf",
        children: [(0, dm.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Xm.mastered && (0, dm.jsx)(Dm.d, {
            name: "crown"
          }), (0, dm.jsx)("span", {
            children: (0, Bm.y)(bm, Qm.scope)
          }), Pm > 0 && (0, dm.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Pm ? bm("achievements:secretsEarnedOne") : bm("achievements:secretsEarnedMany", {
              count: Pm.toLocaleString(um)
            })
          }), tm && (0, dm.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, Bm.p)(bm, um, tm)
          }), (0, dm.jsx)("span", {
            className: nm()("AchievementCabinetShelfCount", {
              Mastered: Xm.mastered
            }),
            children: bm("achievements:unlockedCount", {
              unlocked: Xm.unlocked,
              total: Xm.total
            })
          }), Xm.toClaim > 0 && (0, dm.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: Jm,
            "aria-label": Jm,
            children: Xm.toClaim.toLocaleString(um)
          })]
        }), (0, dm.jsx)(pm.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: am.map((mm => {
            const xm = (0, Nm.c)(mm, gm);
            return (0, dm.jsx)(zm, {
              badge: mm,
              rarities: Ym,
              picked: mm === Km,
              onPick: ym,
              dragProps: em(mm),
              endsIn: null === xm || xm === Om ? null : (0, Nm.b)(xm, gm)
            }, mm.key)
          }))
        })]
      })
    }

    function Hm(mm) {
      let {
        groups: xm,
        rarities: Qm,
        picked: am,
        onPick: Xm,
        dragProps: Om
      } = mm;
      const {
        t: nm,
        selectedLanguage: gm
      } = (0, cm.A)();
      return (0, dm.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, dm.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, dm.jsx)("span", {
            children: nm("achievements:limitedTime")
          })
        }), xm.map((mm => {
          var xm;
          let {
            set: Ym,
            badges: cm
          } = mm;
          return (0, dm.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Ym && (0, dm.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Bm.y)(nm, Ym.scope)
            }), (0, dm.jsx)(pm.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: cm.map((mm => {
                const xm = (0, Nm.l)(mm.face.definition);
                return (0, dm.jsx)(zm, {
                  badge: mm,
                  rarities: Qm,
                  picked: mm === am,
                  onPick: Xm,
                  dragProps: Om(mm),
                  caption: null === xm ? null : (0, Bm.h)(gm.code, xm)
                }, mm.key)
              }))
            })]
          }, null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.scope) && void 0 !== xm ? xm : "")
        }))]
      })
    }
    var mx = Qm(44960),
      xx = Qm(39557);

    function Qx(mm) {
      let {
        tabs: xm,
        onPick: Qm
      } = mm;
      const Xm = (0, am.useRef)(null),
        Om = xm.map((mm => mm.value)).join(),
        {
          before: gm,
          after: Ym
        } = (0, ym.i)(Xm, "x", Om),
        cm = (mm, xm) => {
          const Qm = Xm.current,
            am = mm * Qm.clientWidth * .75,
            Om = (0, ym.h)(Qm, "x", Qm.scrollLeft + am),
            nm = mm < 0 ? Qm.firstElementChild : Qm.lastElementChild;
          (mm < 0 ? !Om.before : !Om.after) && nm instanceof HTMLElement && document.activeElement === xm && CSS.supports("selector(:focus-visible)") && xm.matches(":focus-visible") && nm.focus({
            preventScroll: !0
          }), Qm.scrollBy({
            left: am,
            behavior: "smooth"
          })
        };
      return (0, dm.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [gm && (0, dm.jsx)(ax, {
          direction: -1,
          onClick: cm
        }), (0, dm.jsx)("div", {
          ref: Xm,
          className: nm()("AchievementSetPicker", {
            FadeBefore: gm,
            FadeAfter: Ym
          }),
          children: xm.map((mm => (0, dm.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: bm.hb,
            onClick: () => {
              Qm(mm.value)
            },
            children: [(0, dm.jsx)(xx.b, {
              icon: mm.icon
            }), mm.label]
          }, mm.value)))
        }), Ym && (0, dm.jsx)(ax, {
          direction: 1,
          onClick: cm
        })]
      })
    }

    function ax(mm) {
      let {
        direction: xm,
        onClick: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, dm.jsx)("button", {
        type: "button",
        className: nm()("AchievementSetPickerArrow", xm < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": am(xm < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: mm => {
          Qm(xm, mm.currentTarget)
        },
        children: (0, dm.jsx)(Dm.d, {
          name: xm < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Xx = Qm(44964);
    const Ox = "Held";

    function nx(mm) {
      return mm.classList.contains(Ox)
    }

    function gx(mm) {
      mm.classList.remove(Ox), mm.style.flexBasis = ""
    }

    function Yx(mm, xm, Qm) {
      const am = function(mm, xm, Qm) {
        const am = mm.scrollHeight - xm.offsetHeight - Qm;
        return mm.scrollTop + mm.clientHeight - am
      }(mm, xm, Qm);
      return am <= 0 ? null : Math.max(0, Math.ceil(am - Qm))
    }

    function vx(mm, xm) {
      null !== xm ? (mm.classList.add(Ox), mm.style.flexBasis = `${xm}px`) : gx(mm)
    }

    function cx(mm, xm, Qm) {
      if (!nx(xm)) return;
      const am = Yx(mm, xm, Qm);
      (null === am || am < xm.offsetHeight) && vx(xm, am)
    }

    function Kx(mm, xm, Qm) {
      const Xm = (0, am.useRef)(null),
        Om = (0, am.useCallback)((() => parseFloat(getComputedStyle(xm.current).rowGap) || 0), [xm]),
        nm = (0, am.useCallback)((() => {
          var xm, Qm, am;
          xm = mm.current, Qm = Xm.current, am = Om(), Qm.offsetHeight > 0 && vx(Qm, Yx(xm, Qm, am))
        }), [mm, Om]),
        gm = (0, am.useCallback)((() => {
          gx(Xm.current)
        }), []),
        Ym = (0, am.useCallback)((() => {
          nx(Xm.current) && cx(mm.current, Xm.current, Om())
        }), [mm, Om]);
      return (0, am.useEffect)((() => {
        const am = mm.current,
          nm = xm.current;
        if (null === am || null === nm) return;
        let gm = 0;
        const Ym = new ResizeObserver((() => {
          cancelAnimationFrame(gm), gm = requestAnimationFrame((() => {
            const mm = Xm.current;
            null !== mm && nx(mm) && (window.matchMedia(Qm).matches ? cx(am, mm, Om()) : gx(mm))
          }))
        }));
        return Ym.observe(am), Ym.observe(nm), () => {
          Ym.disconnect(), cancelAnimationFrame(gm)
        }
      }), [mm, xm, Qm, Om]), {
        spaceRef: Xm,
        closing: nm,
        release: gm,
        onShelvesScroll: Ym
      }
    }

    function yx(mm, xm, Qm) {
      const am = [...mm];
      return Qm < am.length ? [am[xm], am[Qm]] = [am[Qm], am[xm]] : am.push(...am.splice(xm, 1)), am
    }

    function ex(mm, xm, Qm) {
      let am;
      if ("shelf" === xm.from) {
        if (null === xm.badge.face.unlockedAt || "off" === Qm) return null;
        am = function(mm, xm, Qm) {
          const am = mm.findIndex((mm => (0, Fm.c)(xm, mm))),
            Xm = [...mm];
          return -1 !== am ? (Xm[am] = xm.face.key, yx(Xm, am, Qm)) : (Qm < Xm.length ? Xm[Qm] = xm.face.key : Xm.push(xm.face.key), Xm)
        }(mm, xm.badge, Qm)
      } else {
        if (xm.index < 0 || xm.index >= mm.length) return null;
        const {
          index: Xm
        } = xm;
        am = "off" === Qm ? mm.filter(((mm, xm) => xm !== Xm)) : yx(mm, Xm, Qm)
      }
      return am.length === mm.length && am.every(((xm, Qm) => xm === mm[Qm])) || am.length > Ym.g ? null : am
    }
    const Fx = 400,
      bx = 8,
      Vx = 24,
      Dx = 48,
      ux = .84,
      Px = 50,
      tx = "data-achievement-drop",
      Jx = {
        phase: "idle"
      },
      Ax = {
        type: "none"
      };

    function Zx(mm, xm) {
      return {
        state: mm,
        effect: xm
      }
    }

    function kx(mm) {
      return Zx(Jx, "dragging" === mm.phase ? {
        type: "cancel"
      } : "pending" === mm.phase ? {
        type: "release"
      } : Ax)
    }

    function ox(mm, xm, Qm) {
      return Math.hypot(xm - mm.startX, Qm - mm.startY) > bx
    }

    function Sx(mm) {
      return String(mm)
    }
    var Tx = Qm(13700);
    const rx = 600,
      dx = 150;

    function sx(mm, xm) {
      var Qm, am, Xm;
      return "off" === (Xm = null === (Qm = document.elementFromPoint(mm, xm)) || void 0 === Qm || null === (am = Qm.closest(`[${tx}]`)) || void 0 === am ? void 0 : am.getAttribute(tx)) || "row" === Xm ? Xm : null !== Xm && void 0 !== Xm && /^\d+$/.test(Xm) ? Number(Xm) : null
    }

    function Gx(mm) {
      const xm = new AbortController;
      window.addEventListener("click", (Qm => {
        Qm.target instanceof Node && mm.contains(Qm.target) && (Qm.preventDefault(), Qm.stopPropagation()), xm.abort()
      }), {
        capture: !0,
        signal: xm.signal
      }), setTimeout((() => {
        xm.abort()
      }), rx)
    }

    function fx(mm, xm, Qm, am, Xm, Om, nm) {
      let gm, Ym = Jx,
        cm = 0,
        Km = 0,
        ym = null,
        em = {
          x: mm.clientX,
          y: mm.clientY
        },
        Fm = !1,
        bm = !1;
      const Vm = new AbortController,
        Dm = mm.target instanceof Node && mm.target !== xm ? mm.target : null;
      null === Dm || void 0 === Dm || Dm.addEventListener("touchmove", Xm, {
        passive: !1,
        signal: Vm.signal
      });
      const um = () => {
          if (null === ym) return null;
          const mm = (xm = em.x, Qm = em.y, am = ym.height, {
            x: xm,
            y: Qm - Vx - am / 2
          });
          var xm, Qm, am;
          ym.moveTo(mm.x, mm.y);
          const Xm = sx(mm.x, mm.y);
          return bm = "number" === typeof Xm || "row" === Xm, "row" === Xm ? null : Xm
        },
        Pm = (mm, xm) => {
          em = {
            x: mm,
            y: xm
          }, Om().over(Qm, um())
        },
        tm = mm => {
          const xm = mm - Km;
          if (Km = mm, cm = requestAnimationFrame(tm), null === am || !Fm || bm) return;
          const Qm = am.getBoundingClientRect(),
            Xm = am.scrollTop;
          am.scrollTop += function(mm, xm, Qm, am) {
            const Xm = Math.min(Dx, (Qm - xm) / 3);
            if (Xm <= 0) return 0;
            const Om = mm < xm + Xm ? -(xm + Xm - mm) : mm > Qm - Xm ? mm - (Qm - Xm) : 0;
            if (0 === Om) return 0;
            const nm = Math.ceil(ux * Math.min(am, Px) * Math.min(1, Math.abs(Om) / Xm));
            return Math.sign(Om) * nm
          }(em.y, Qm.top, Qm.bottom, xm), am.scrollTop !== Xm && Pm(em.x, em.y)
        },
        Jm = mm => {
          var Qm;
          clearTimeout(gm), cancelAnimationFrame(cm), Vm.abort(), null === (Qm = ym) || void 0 === Qm || Qm.remove(), ym = null, mm && Gx(xm), nm()
        },
        Am = mm => {
          switch (mm.type) {
            case "none":
              return;
            case "wait":
              return void(gm = setTimeout((() => {
                Zm({
                  type: "hold"
                })
              }), Fx));
            case "release":
              return void Jm(!1);
            case "pickUp":
              return Tx.f.play("badgePickedUp"), ym = function(mm) {
                var xm, Qm;
                const am = null !== (xm = mm.querySelector(".AchievementIcon")) && void 0 !== xm ? xm : mm,
                  Xm = document.createElement("div");
                Xm.className = "AchievementShowcaseTouchDragBadge", Xm.style.fontSize = getComputedStyle(mm).fontSize, Xm.append(am.cloneNode(!0)), (null !== (Qm = mm.closest(".AchievementCabinetView")) && void 0 !== Qm ? Qm : document.body).append(Xm);
                const Om = Xm.getBoundingClientRect();
                return {
                  height: Om.height,
                  moveTo: (mm, xm) => {
                    Xm.style.transform = `translate(${mm-Om.left-Om.width/2}px, ${xm-Om.top-Om.height/2}px)`
                  },
                  remove: () => {
                    Xm.remove()
                  }
                }
              }(xm), Om().pickUp(Qm), Pm(mm.x, mm.y), void(cm = requestAnimationFrame((mm => {
                Km = mm, tm(mm)
              })));
            case "drag":
              return Fm = mm.moved, void Pm(mm.x, mm.y);
            case "drop": {
              em = {
                x: mm.x,
                y: mm.y
              };
              const xm = um();
              return Jm(!0), void Om().drop(Qm, xm)
            }
            case "cancel":
              return Jm(!0), void Om().cancel();
            case "tap":
              return Jm(!1), Om().cancel(), xm.click(), void Gx(xm)
          }
        },
        Zm = mm => {
          const xm = function(mm, xm) {
            switch (xm.type) {
              case "press": {
                if ("idle" !== mm.phase) return Zx(mm, Ax);
                const {
                  pointerId: Qm,
                  x: am,
                  y: Xm
                } = xm;
                return Zx({
                  phase: "pending",
                  pointerId: Qm,
                  startX: am,
                  startY: Xm,
                  x: am,
                  y: Xm
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === mm.phase || xm.pointerId === mm.pointerId ? Zx(mm, Ax) : kx(mm);
              case "move": {
                if ("idle" === mm.phase || xm.pointerId !== mm.pointerId) return Zx(mm, Ax);
                const {
                  x: Qm,
                  y: am
                } = xm;
                if ("pending" === mm.phase) return ox(mm, Qm, am) ? kx(mm) : Zx({
                  ...mm,
                  x: Qm,
                  y: am
                }, Ax);
                const Xm = mm.moved || ox(mm, Qm, am);
                return Zx({
                  ...mm,
                  moved: Xm
                }, {
                  type: "drag",
                  x: Qm,
                  y: am,
                  moved: Xm
                })
              }
              case "hold":
                return "pending" !== mm.phase ? Zx(mm, Ax) : Zx({
                  phase: "dragging",
                  pointerId: mm.pointerId,
                  startX: mm.startX,
                  startY: mm.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: mm.x,
                  y: mm.y
                });
              case "up":
                return "idle" === mm.phase || xm.pointerId !== mm.pointerId ? Zx(mm, Ax) : "pending" === mm.phase ? Zx(Jx, {
                  type: "release"
                }) : Zx(Jx, mm.moved || ox(mm, xm.x, xm.y) ? {
                  type: "drop",
                  x: xm.x,
                  y: xm.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === mm.phase || void 0 !== xm.pointerId && xm.pointerId !== mm.pointerId ? Zx(mm, Ax) : kx(mm)
            }
          }(Ym, mm);
          Ym = xm.state, Am(xm.effect)
        },
        {
          signal: km
        } = Vm;
      return window.addEventListener("pointerdown", (mm => {
        Zm({
          type: "pointerDown",
          pointerId: mm.pointerId
        })
      }), {
        capture: !0,
        signal: km
      }), window.addEventListener("pointermove", (mm => {
        Zm({
          type: "move",
          pointerId: mm.pointerId,
          x: mm.clientX,
          y: mm.clientY
        })
      }), {
        signal: km
      }), window.addEventListener("pointerup", (mm => {
        Zm({
          type: "up",
          pointerId: mm.pointerId,
          x: mm.clientX,
          y: mm.clientY
        })
      }), {
        signal: km
      }), window.addEventListener("pointercancel", (mm => {
        Zm({
          type: "cancel",
          pointerId: mm.pointerId
        })
      }), {
        signal: km
      }), window.addEventListener("contextmenu", (mm => {
        mm.preventDefault()
      }), {
        capture: !0,
        signal: km
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Zm({
          type: "cancel"
        })
      }), {
        signal: km
      }), window.addEventListener("blur", (() => {
        Zm({
          type: "cancel"
        })
      }), {
        signal: km
      }), Zm({
        type: "press",
        pointerId: mm.pointerId,
        x: mm.clientX,
        y: mm.clientY
      }), {
        dispatch: Zm,
        dragging: () => "dragging" === Ym.phase
      }
    }

    function hx(mm, xm, Qm) {
      const [Xm, Om] = (0, am.useState)(null), [nm, gm] = (0, am.useState)(null), [Ym, cm] = (0, am.useState)((() => window.matchMedia("(pointer: fine)").matches)), Km = (0, am.useRef)(void 0), ym = (0, am.useCallback)((() => {
        clearTimeout(Km.current), Om(null), gm(null)
      }), []), em = function(mm, xm) {
        const Qm = (0, am.useRef)(xm);
        Qm.current = xm;
        const Xm = (0, am.useRef)(null),
          Om = (0, am.useCallback)((() => {
            var mm;
            null === (mm = Xm.current) || void 0 === mm || mm.dispatch({
              type: "cancel"
            })
          }), []);
        (0, am.useEffect)((() => Om), [Om]);
        const nm = (0, am.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, am.useEffect)((() => {
          const xm = mm.current;
          if (null === xm) return;
          const Qm = new AbortController,
            {
              signal: am
            } = Qm;
          return xm.addEventListener("scroll", (() => {
            nm.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: am
          }), xm.addEventListener("pointercancel", (() => {
            nm.current.swiped = !0
          }), {
            signal: am
          }), window.addEventListener("pointerup", (() => {
            nm.current.swiped = !1
          }), {
            signal: am
          }), () => {
            Qm.abort()
          }
        }), [mm]);
        const gm = (0, am.useCallback)((mm => {
            var xm;
            null !== (xm = Xm.current) && void 0 !== xm && xm.dragging() && mm.cancelable && mm.preventDefault()
          }), []),
          Ym = (0, am.useCallback)((mm => {
            null === mm || void 0 === mm || mm.addEventListener("touchmove", gm, {
              passive: !1
            })
          }), [gm]);
        return {
          press: (0, am.useCallback)(((xm, am, Om) => {
            if (!xm.isPrimary || null !== Xm.current) return;
            if (nm.current.swiped && performance.now() - nm.current.lastScrollAt < dx) return;
            const Ym = fx(xm, am, Om, mm.current, gm, (() => Qm.current), (() => {
              Xm.current === Ym && (Xm.current = null)
            }));
            Xm.current = Ym
          }), [mm, gm]),
          cancel: Om,
          scrollBlocker: Ym
        }
      }(Qm, {
        pickUp: Om,
        over: (xm, Qm) => {
          gm(null !== Qm && null !== ex(mm, xm, Qm) ? Qm : null)
        },
        drop: (Qm, am) => {
          const Xm = null === am ? null : ex(mm, Qm, am);
          ym(), null !== Xm && (null === xm || void 0 === xm || xm(Xm))
        },
        cancel: ym
      }), Fm = mm.join("\n"), {
        cancel: bm
      } = em;
      (0, am.useEffect)((() => {
        bm(), clearTimeout(Km.current), Om(null), gm(null)
      }), [Fm, bm]);
      const Vm = xm => null === Xm ? null : ex(mm, Xm, xm),
        Dm = mm => ({
          [tx]: Sx(mm),
          onDragOver: xm => {
            xm.currentTarget.contains(xm.target) && (xm.stopPropagation(), null !== Vm(mm) ? (xm.preventDefault(), xm.dataTransfer.dropEffect = "move", gm(mm)) : gm(null))
          },
          onDragLeave: xm => {
            (function(mm) {
              const {
                relatedTarget: xm,
                currentTarget: Qm,
                clientX: am,
                clientY: Xm
              } = mm;
              if (xm instanceof Node) return !Qm.contains(xm);
              const Om = Qm.getBoundingClientRect();
              return am < Om.left || am >= Om.right || Xm < Om.top || Xm >= Om.bottom
            })(xm) && gm((xm => xm === mm ? null : xm))
          },
          onDrop: Qm => {
            Qm.preventDefault(), Qm.stopPropagation();
            const am = Vm(mm);
            ym(), null !== am && (null === xm || void 0 === xm || xm(am))
          }
        }),
        {
          press: um,
          scrollBlocker: Pm
        } = em,
        tm = (0, am.useCallback)((mm => ({
          ref: Pm,
          draggable: Ym,
          onPointerDown: xm => {
            cm("mouse" === xm.pointerType), "mouse" !== xm.pointerType && um(xm.nativeEvent, xm.currentTarget, mm)
          },
          onDragStart: xm => {
            ! function(mm) {
              mm.dataTransfer.effectAllowed = "move", mm.dataTransfer.setData("text/plain", "")
            }(xm), clearTimeout(Km.current), Km.current = setTimeout((() => {
              Om(mm)
            }))
          },
          onDragEnd: ym
        })), [Pm, Ym, um, ym]),
        Jm = (0, am.useMemo)((() => {
          const mm = new WeakMap;
          return xm => {
            let Qm = mm.get(xm);
            return void 0 === Qm && (Qm = tm({
              from: "shelf",
              badge: xm
            }), mm.set(xm, Qm)), Qm
          }
        }), [tm]);
      return {
        shelfBadge: mm => null !== xm && null !== mm.face.unlockedAt ? Jm(mm) : void 0,
        slot: (mm, Qm) => ({
          props: null === xm ? {} : {
            ...Qm ? tm({
              from: "showcase",
              index: mm
            }) : {},
            ...Dm(mm)
          },
          dragged: "showcase" === (null === Xm || void 0 === Xm ? void 0 : Xm.from) && Xm.index === mm,
          target: null !== Vm(mm),
          over: nm === mm
        }),
        row: () => null === xm ? {} : {
          [tx]: Sx("row"),
          onDragOver: mm => {
            mm.stopPropagation(), gm(null)
          },
          onDrop: mm => {
            mm.stopPropagation()
          }
        },
        off: () => null === xm ? {} : Dm("off")
      }
    }
    const Ux = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      Nx = .6,
      wx = 120,
      Ix = "creatorGames";

    function Ex(mm, xm) {
      return xm.offsetHeight + (parseFloat(getComputedStyle(mm).rowGap) || 0)
    }

    function Bx(mm) {
      let {
        snapshot: xm,
        context: Qm,
        openOnKey: Om = null,
        tabsInMenuBar: bm
      } = mm;
      const {
        t: Vm
      } = (0, cm.A)(), [Dm, um] = (0, am.useState)(null), Pm = (0, am.useRef)(null), tm = (0, am.useRef)(null), Jm = (0, am.useRef)(null), Am = (0, am.useRef)(null), Zm = (0, am.useRef)(null), km = (0, am.useRef)(null), om = (0, Nm.q)(xm.shown.sets), Sm = (0, am.useMemo)((() => (0, Fm.m)(xm, om)), [xm, om]), Tm = Sm.map((mm => mm.scope)).join(), rm = void 0 === xm.otherPlayer || null !== Qm.saveShowcase, sm = function(mm, xm) {
        const [Qm, Xm] = (0, am.useState)(null), Om = xm && !1 !== Qm, {
          cabinet: nm,
          column: gm,
          showcase: Ym,
          shelves: cm
        } = mm;
        (0, am.useLayoutEffect)((() => {
          const mm = nm.current,
            xm = gm.current,
            Qm = Ym.current;
          if (null === mm || null === xm || null === Qm) return;
          const am = () => {
            const am = window.matchMedia(Ux).matches ? mm.clientHeight * Nx : 0;
            Xm(xm.clientHeight - am - Ex(xm, Qm) >= wx)
          };
          am();
          const Om = new ResizeObserver(am);
          return Om.observe(xm), Om.observe(Qm), () => {
            Om.disconnect()
          }
        }), [nm, gm, Ym, Om]);
        const Km = (0, am.useRef)(null);
        return (0, am.useLayoutEffect)((() => {
          if (null === Qm) return;
          const mm = Km.current;
          if (Km.current = Om, !1 !== mm || !Om) return;
          const xm = gm.current,
            am = Ym.current,
            Xm = cm.current,
            nm = null === Xm || void 0 === Xm ? void 0 : Xm.querySelector(".AchievementCabinetBadge.Picked");
          if (xm && am && Xm && nm) {
            const mm = nm.getBoundingClientRect(),
              Qm = Xm.getBoundingClientRect().top - mm.top;
            Qm > 0 && Qm < Ex(xm, am) + mm.height && (Xm.scrollTop -= Qm)
          }
        }), [gm, Ym, cm, Om, Qm]), Om
      }({
        cabinet: Zm,
        column: Jm,
        showcase: Am,
        shelves: Pm
      }, rm && xm.showcase.length > 0), Gm = (0, am.useMemo)((() => (0, Nm.e)(xm, om)), [xm, om]), {
        after: fm
      } = (0, ym.i)(Pm, "y", `${Tm}|${sm}|${Gm.length>0}`), {
        saveShowcase: hm
      } = Qm, Im = (0, wm.d)(), Em = hx(xm.showcase, hm && !Im ? mm => {
        hm(mm).catch((mm => {
          console.warn("Couldn't save the achievement showcase", mm)
        }))
      } : null, Pm), pm = (0, am.useMemo)((() => Sm.map((mm => ({
        set: mm,
        badges: (0, Fm.v)(xm, mm, om),
        summary: (0, Cm.C)(xm, mm, om),
        retiresAtMs: (0, Nm.o)(mm)
      })))), [xm, Sm, om]), Mm = (0, am.useMemo)((() => [...pm, ...Gm].flatMap((mm => mm.badges))), [pm, Gm]), [im] = (0, am.useState)((() => null !== Om && (0, Fm.e)(Mm, Om) ? Om : null)), [Wm, jm] = (0, am.useState)((() => {
        const mm = null === im ? null : (0, Fm.e)(Mm, im);
        return null === im || null === mm || mm.face.key === im ? null : {
          badgeKey: mm.key,
          tierKey: im
        }
      })), [qm, zm] = (0, am.useState)(null !== im), [Lm, xx] = (0, am.useState)((() => ({
        withRecord: xm.hasRecord,
        key: null !== im && void 0 !== im ? im : (0, Fm.p)(xm, pm[0].badges)
      })));
      !Lm.withRecord && xm.hasRecord && xx({
        withRecord: !0,
        key: null !== im && void 0 !== im ? im : (0, Fm.p)(xm, pm[0].badges)
      }), (0, am.useEffect)((() => {
        if (null === im) return;
        const mm = requestAnimationFrame((() => {
          var mm;
          const xm = null === (mm = Pm.current) || void 0 === mm ? void 0 : mm.querySelector(".AchievementCabinetBadge.Picked");
          null === xm || void 0 === xm || xm.scrollIntoView({
            block: window.matchMedia(Ux).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(mm)
        }
      }), []);
      const ax = Kx(Pm, tm, Ux),
        Ox = ax.release,
        nx = null !== Dm && void 0 !== Dm ? Dm : Lm.key,
        gx = null === nx ? null : (0, Fm.e)(Mm, nx),
        Yx = (0, am.useCallback)(((mm, xm) => {
          Ox(), um(mm), jm(null), zm(!0), null !== xm && window.matchMedia(Ux).matches && requestAnimationFrame((() => {
            xm.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [Ox]),
        vx = pm.map((mm => {
          let {
            set: xm,
            summary: Qm
          } = mm;
          return {
            value: xm.scope,
            icon: Qm.mastered ? "crown" : xm.scope === gm._ ? "user" : "gamepad",
            label: (0, Bm.y)(Vm, xm.scope)
          }
        }));
      (0, Xx.f)(xm).length > 0 && vx.push({
        value: Ix,
        icon: "hammer",
        label: Vm("achievements:creatorGames")
      });
      const cx = (0, em.e)({
          pages: vx.map((mm => mm.value)),
          bodyRef: Pm,
          innerRef: tm,
          tabsRef: km,
          mountedCount: vx.length,
          lastMounted: null
        }),
        yx = mm => {
          if (mm !== Ix) {
            var xm, Qm;
            const am = pm.find((xm => xm.set.scope === mm)).badges,
              Xm = null !== (xm = (0, Fm.n)(am)) && void 0 !== xm ? xm : null === (Qm = am[0]) || void 0 === Qm ? void 0 : Qm.key;
            Xm && (um(Xm), jm(null))
          }
          Ox(), (0, Xm.flushSync)((() => {
            zm(!1)
          })), cx.jumpTo(mm)
        },
        ex = rm && (0, dm.jsxs)("div", {
          ...Em.row(),
          ref: Am,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Ym.g
          }, ((mm, Qm) => {
            const am = Qm < xm.showcase.length ? (0, Cm.l)(xm, xm.showcase[Qm]) : null,
              Xm = Em.slot(Qm, null !== am),
              Om = {
                ...Xm.props,
                className: nm()("AchievementCabinetShowcaseSlot", {
                  Dragged: Xm.dragged,
                  DropTarget: Xm.target,
                  DropOver: Xm.over
                })
              };
            return am ? (0, dm.jsx)("button", {
              ...Om,
              type: "button",
              onClick: mm => {
                Yx(am.key, sm ? null : mm.currentTarget)
              },
              children: (0, dm.jsx)(Um.e, {
                scope: am.scope,
                id: am.id,
                locked: !1
              })
            }, Qm) : (0, dm.jsx)("span", {
              ...Om
            }, Qm)
          })), (0, dm.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Vm("achievements:showcaseLabel")
          })]
        });
      return (0, dm.jsxs)("div", {
        ref: Zm,
        className: nm()("AchievementCabinetView", {
          SheetOpen: qm && null !== gx
        }),
        children: [!bm && (0, dm.jsx)(Qx, {
          tabs: vx,
          onPick: yx
        }), (0, dm.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, dm.jsxs)("div", {
            ...Em.off(),
            ref: Jm,
            className: "AchievementCabinetShelvesColumn",
            children: [sm && ex, (0, dm.jsx)("div", {
              ...cx.scrollerProps,
              onScroll: () => {
                ax.onShelvesScroll(), cx.scrollerProps.onScroll()
              },
              ref: Pm,
              className: nm()("AchievementCabinetShelves", {
                MoreBelow: fm
              }),
              children: (0, dm.jsxs)("div", {
                ref: tm,
                className: "AchievementCabinetShelvesInner",
                children: [bm && (0, dm.jsx)(Km.d, {
                  tabs: vx,
                  value: cx.lit,
                  ariaLabel: Vm("achievementsTab:name"),
                  reselectable: !0,
                  onChange: yx,
                  rowRef: km
                }), !sm && ex, pm.map((mm => {
                  let {
                    set: am,
                    badges: Xm,
                    summary: Om,
                    retiresAtMs: nm
                  } = mm;
                  return (0, dm.jsx)(Rm, {
                    snapshot: xm,
                    set: am,
                    badges: Xm,
                    summary: Om,
                    retiresAtMs: nm,
                    nowMs: om,
                    rarities: Qm.rarities,
                    picked: gx,
                    onPick: Yx,
                    dragProps: Em.shelfBadge,
                    sectionRef: cx.sectionRef(am.scope)
                  }, am.scope)
                })), Gm.length > 0 && (0, dm.jsx)(Hm, {
                  groups: Gm,
                  rarities: Qm.rarities,
                  picked: gx,
                  onPick: Yx,
                  dragProps: Em.shelfBadge
                }), (0, dm.jsx)("div", {
                  ref: cx.sectionRef(Ix),
                  children: (0, dm.jsx)(mx.c, {
                    snapshot: xm
                  })
                }), (0, dm.jsx)("div", {
                  ref: ax.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), gx && (0, dm.jsx)(lm, {
            badge: gx,
            snapshot: xm,
            context: Qm,
            shownKey: (null === Wm || void 0 === Wm ? void 0 : Wm.badgeKey) === gx.key ? Wm.tierKey : null,
            onShowTier: mm => {
              jm({
                badgeKey: gx.key,
                tierKey: mm
              })
            },
            onClose: () => {
              ax.closing(), zm(!1)
            },
            nowMs: om
          }, gx.key)]
        })]
      })
    }
  },
  44953: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => ym,
      g: () => Km,
      i: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1469),
      Om = Qm(1934),
      nm = Qm(44875),
      gm = Qm(42456),
      Ym = Qm(1375);

    function cm(mm) {
      const [xm, Qm] = (0, am.useState)(null), [Xm, Om] = (0, am.useState)(null);
      return {
        claiming: xm === mm,
        failed: Xm === mm,
        send: xm => {
          Qm(mm), Om(null), xm().catch((xm => {
            console.warn("Couldn't claim achievements", xm), Om(mm)
          })).finally((() => {
            Qm((xm => xm === mm ? null : xm))
          }))
        }
      }
    }

    function Km(mm) {
      let {
        badge: xm,
        claims: Qm,
        className: am,
        failedClassName: Km
      } = mm;
      const {
        t: ym,
        selectedLanguage: em
      } = (0, Xm.A)(), Fm = cm(xm.key), bm = (0, nm.i)(xm);
      return bm ? bm.here ? (0, Ym.jsxs)(Ym.Fragment, {
        children: [(0, Ym.jsx)(Om.l, {
          className: am,
          disabled: Fm.claiming,
          onClick: () => {
            Fm.send((() => Qm.claim(bm.keys)))
          },
          children: [ym("achievements:claim"), ...(0, gm.K)(ym, em.code, bm.xp, bm.rewards)].join(" \xb7 ")
        }), Fm.failed && (0, Ym.jsx)("span", {
          className: Km,
          children: ym("achievements:claimFailed")
        })]
      }) : (0, Ym.jsx)(Om.l, {
        className: am,
        disabled: !0,
        children: ym("achievements:claimIn", {
          game: (0, gm.y)(ym, xm.face.scope)
        })
      }) : null
    }

    function ym(mm) {
      let {
        snapshot: xm,
        claims: Qm,
        className: am,
        failedClassName: nm
      } = mm;
      const {
        t: gm,
        selectedLanguage: Km
      } = (0, Xm.A)(), ym = cm("all"), em = xm.claimable.length;
      return 0 === em ? null : (0, Ym.jsxs)(Ym.Fragment, {
        children: [(0, Ym.jsx)(Om.l, {
          className: am,
          disabled: ym.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(em)
          },
          onClick: () => {
            ym.send(Qm.claimAll)
          },
          children: gm("achievements:claimAll", {
            count: em.toLocaleString(Km.code)
          })
        }), ym.failed && (0, Ym.jsx)("span", {
          className: nm,
          children: gm("achievements:claimFailed")
        })]
      })
    }
  },
  44960: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Vm,
      g: () => Fm
    });
    Qm(44855);
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1523),
      Ym = Qm(42416),
      cm = Qm(44851),
      Km = Qm(42456),
      ym = Qm(44964),
      em = Qm(1375);

    function Fm() {
      const {
        t: mm
      } = (0, nm.A)();
      return (0, em.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: mm("achievements:unverifiedHint"),
        children: mm("achievements:unverified")
      })
    }

    function bm(mm) {
      let {
        snapshot: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, nm.A)(), Xm = am.code, gm = (0, ym.f)(xm);
      return (0, em.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, em.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gm.length ? Qm("achievements:creatorGamesEmpty") : Qm((0, Km.Y)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), gm.map((mm => (0, em.jsxs)("section", {
          className: Om()("AchievementCreatorGame", {
            Current: mm.current
          }),
          children: [(0, em.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, em.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: mm.name
            }), (0, em.jsx)(Fm, {}), (0, em.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === mm.total ? Qm("achievements:creatorUnlockedCount", {
                count: mm.unlocked.toLocaleString(Xm)
              }) : Qm("achievements:unlockedCount", {
                unlocked: mm.unlocked.toLocaleString(Xm),
                total: mm.total.toLocaleString(Xm)
              })
            })]
          }), mm.achievements.map((mm => (0, em.jsx)(Dm, {
            view: mm
          }, mm.key)))]
        }, mm.scope)))]
      })
    }
    const Vm = (0, am.memo)((function(mm) {
      let {
        snapshot: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)();
      return 0 === (0, ym.f)(xm).length ? null : (0, em.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, em.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Qm("achievements:creatorGames")
        }), (0, em.jsx)(bm, {
          snapshot: xm
        })]
      })
    }));

    function Dm(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, nm.A)(), Xm = null === xm.unlockedAt;
      return (0, em.jsxs)(gm.e, {
        level: 2,
        surface: Xm ? "panel" : "card",
        className: Om()("AchievementRow", {
          Locked: Xm
        }),
        children: [(0, em.jsx)(Ym.e, {
          className: "AchievementRowIcon",
          scope: xm.scope,
          id: xm.id,
          locked: Xm
        }), (0, em.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, em.jsx)("span", {
            className: "AchievementRowTitle",
            children: xm.title
          }), (0, em.jsx)("span", {
            className: "AchievementRowDescription",
            children: xm.description
          }), (0, em.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [xm.progress && (0, em.jsx)(cm.d, {
              value: xm.progress.value,
              target: xm.progress.target
            }), null !== xm.unlockedAt && (0, em.jsx)("span", {
              children: Qm("achievements:unlockedOn", {
                date: (0, Km.e)(am.code, xm.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44917: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(42005),
      nm = Qm(1469),
      gm = Qm(1835),
      Ym = Qm(42456),
      cm = Qm(1375);

    function Km(mm) {
      let {
        level: xm,
        totalXp: Qm,
        wide: am = !1
      } = mm;
      const {
        t: Km,
        selectedLanguage: ym
      } = (0, nm.A)();
      if (!Om.b) return null;
      const em = ym.code,
        Fm = (0, Ym.V)(Km, em, xm);
      let bm;
      return am ? bm = Fm : void 0 !== Qm && (bm = Km("achievements:xp", {
        xp: Qm.toLocaleString(em)
      })), (0, cm.jsxs)("div", {
        className: Xm()("AchievementLevelChip", {
          Wide: am
        }),
        title: Fm,
        children: [(0, cm.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Om.j)(xm.level)
          },
          children: [(0, cm.jsx)(gm.d, {
            name: "trophy"
          }), Km("achievements:accountLevel", {
            level: xm.level.toLocaleString(em)
          })]
        }), (am || void 0 !== bm) && (0, cm.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [am && (0, cm.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, cm.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * xm.xpIntoLevel / xm.xpForNextLevel + "%"
              }
            })
          }), void 0 !== bm && (0, cm.jsx)("span", {
            className: "AchievementLevelChipText",
            children: bm
          })]
        })]
      })
    }
  },
  44919: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym
    });
    const am = 64;
    var Xm = Qm(1994),
      Om = Qm(1397),
      nm = Qm(5364),
      gm = Qm(42472);
    async function Ym(mm) {
      const xm = await Om.userContextManager.getCurrentUserContext(),
        Qm = [];
      try {
        for (let Om = 0; Om < mm.length; Om += am) {
          const gm = {
              achKeys: mm.slice(Om, Om + am)
            },
            Ym = await Xm.b.makeSocialApiRequest("/social/claim-achievements", xm, gm, {
              retries: 0
            });
          if (Qm.push(...Ym.achClaimed), Ym.achPass) {
            const {
              achPassSeasonId: mm,
              achPassXp: Qm,
              achPassGainedXp: am
            } = Ym.achPass;
            nm.b.noteClaimedXp(xm, mm, Qm, am)
          }
        }
      } finally {
        (0, gm.invalidatePlayerAchievements)()
      }
      return Qm
    }
  },
  44935: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      d: () => Km
    });
    var am = Qm(54),
      Xm = Qm(1994),
      Om = Qm(1397),
      nm = Qm(42472);
    let gm = 0;
    const Ym = new Set;

    function cm(mm) {
      gm = mm;
      for (const xm of Ym) xm()
    }

    function Km() {
      const [mm, xm] = (0, am.useState)(gm > 0);
      return (0, am.useEffect)((() => {
        const mm = () => {
          xm(gm > 0)
        };
        return mm(), Ym.add(mm), () => {
          Ym.delete(mm)
        }
      }), []), mm
    }
    async function ym(mm) {
      cm(gm + 1);
      try {
        const xm = {
            achKeys: [...mm]
          },
          Qm = await Xm.b.makeSocialApiRequest("/social/set-achievement-showcase", await Om.userContextManager.getCurrentUserContext(), xm, {
            retries: 0
          });
        return (0, nm.invalidatePlayerAchievements)(), Qm.achShowcase
      } finally {
        cm(gm - 1)
      }
    }
  },
  44964: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      f: () => Om
    });
    var am = Qm(5261);

    function Xm(mm, xm) {
      let Qm = 0;
      for (const Om in mm.unlocks) {
        var Xm;
        (null === (Xm = (0, am.m)(Om)) || void 0 === Xm ? void 0 : Xm.scope) === xm && Qm++
      }
      return Qm
    }

    function Om(mm) {
      const {
        creatorSet: xm
      } = mm, Qm = [];
      if (xm) {
        const {
          scope: Om,
          name: nm
        } = xm.game, gm = xm.achievements.map((xm => {
          const Qm = (0, am.h)(Om, xm.id),
            Xm = Object.hasOwn(mm.unlocks, Qm) ? mm.unlocks[Qm] : null,
            nm = Object.hasOwn(mm.counters, Qm) ? mm.counters[Qm] : 0;
          return {
            key: Qm,
            scope: Om,
            id: xm.id,
            title: xm.title,
            description: xm.description,
            unlockedAt: Xm,
            progress: null === Xm && void 0 !== xm.target ? {
              value: Math.min(nm, xm.target),
              target: xm.target
            } : null
          }
        }));
        Qm.push({
          scope: Om,
          name: nm,
          current: !0,
          unlocked: Xm(mm, Om),
          total: gm.length,
          achievements: [...gm.filter((mm => null !== mm.unlockedAt)), ...gm.filter((mm => null === mm.unlockedAt))]
        })
      }
      for (const am of mm.creatorGames) am.scope !== (null === xm || void 0 === xm ? void 0 : xm.game.scope) && Qm.push({
        scope: am.scope,
        name: am.name,
        current: !1,
        unlocked: Xm(mm, am.scope),
        total: null,
        achievements: []
      });
      return Qm
    }

    function nm(mm, xm) {
      const Qm = (0, am.m)(xm);
      if (!Qm || !(0, am.j)(Qm.scope)) return null;
      const [Xm] = Om(mm), nm = null !== Xm && void 0 !== Xm && Xm.current && Xm.scope === Qm.scope ? Xm.achievements.find((mm => mm.key === xm)) : void 0;
      return nm ? {
        ...nm,
        gameName: Xm.name
      } : null
    }
  },
  44955: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      d: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(1994),
      Om = Qm(1394);
    const nm = 6e4;
    let gm = null;

    function Ym() {
      const {
        userContext: mm,
        isUserContextUpdating: xm
      } = (0, Om.d)(), [Qm, Ym] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        if (xm) return;
        let Qm = !0;
        return Ym(null),
          function(mm, xm) {
            var Qm;
            if ((null === (Qm = gm) || void 0 === Qm ? void 0 : Qm.userContext) === mm && xm - gm.requestedAtMs < nm) return gm.response;
            const am = Xm.b.makeSocialApiRequest("/social/get-friends-achievements", mm, {}),
              Om = {
                userContext: mm,
                response: am,
                requestedAtMs: xm
              };
            return gm = Om, am.catch((() => {
              gm === Om && (gm = null)
            })), am
          }(mm, Date.now()).then((mm => {
            Qm && null !== mm.achHeld && Ym(mm)
          })).catch((mm => {
            console.error("Failed to load friends' achievements", mm)
          })), () => {
            Qm = !1
          }
      }), [xm, mm]), Qm
    }
    let cm = null;

    function Km(mm, xm) {
      if (cm) return cm(xm);
      const Qm = {
        achKey: xm
      };
      return Xm.b.makeSocialApiRequest("/social/get-achievement-friends", mm, Qm).then((mm => mm.achFriends))
    }
  },
  44926: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      d: () => ym,
      e: () => em
    });
    var am = Qm(54),
      Xm = Qm(42432),
      Om = Qm(44807),
      nm = Qm(44919),
      gm = Qm(44935),
      Ym = Qm(44884),
      cm = Qm(44943);
    const Km = {
        saveShowcase: gm.c,
        claim: nm.d
      },
      ym = {
        achAll: !0
      };

    function em(mm, xm) {
      const [Qm, nm] = (0, am.useState)(null), gm = (0, am.useRef)(mm);
      (0, am.useEffect)((() => {
        gm.current = mm
      }), [mm]);
      const Km = (0, cm.e)(),
        ym = (0, am.useMemo)((() => {
          var xm;
          if (null === mm || void 0 === mm || !mm.achView || !mm.achAll) return null;
          const am = (null === Qm || void 0 === Qm ? void 0 : Qm.over) === mm ? Qm : null,
            nm = null === (xm = mm.achOwnClaimable) || void 0 === xm ? void 0 : xm.filter((mm => !(null !== am && void 0 !== am && am.claimed.includes(mm))));
          let gm;
          if (nm && mm.achOwnAll) gm = function(mm, xm, Qm, am) {
            var nm;
            const gm = {
              ...xm.achClaims
            };
            for (const Xm of Object.keys(xm.achUnlocks)) Object.hasOwn(gm, Xm) || Qm.includes(Xm) || (gm[Xm] = 0);
            return (0, Om.c)({
              hasRecord: (null !== (nm = mm.achView.achXp) && void 0 !== nm ? nm : 0) > 0 || Object.keys(xm.achUnlocks).length > 0,
              releasedScopes: mm.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: xm.achUnlocks,
              claims: gm,
              counters: xm.achCounters,
              showcase: mm.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, Xm.f, am)
          }(mm, mm.achOwnAll, nm, Km);
          else {
            const xm = (0, Ym.e)(mm.achView, mm.achAll, mm.achReleasedScopes);
            gm = nm ? function(mm, xm, Qm) {
              const am = {
                ...mm.claims
              };
              for (const Xm of xm) delete am[Xm];
              const Om = xm.filter((mm => Xm.f.givesClaimAt(mm, Qm))),
                nm = Om.filter((mm => Xm.f.isClaimableIn(mm, [])));
              return {
                ...mm,
                hasRecord: mm.xp > 0 || Object.keys(mm.unlocks).length > 0,
                claims: am,
                unclaimed: Om,
                claimable: nm
              }
            }(xm, nm, Km) : xm
          }
          return null !== am && void 0 !== am && am.showcase ? {
            ...gm,
            showcase: am.showcase
          } : gm
        }), [mm, Qm, Km]);
      if (!xm) return {
        snapshot: ym,
        saveShowcase: null,
        claims: null
      };
      const em = mm => {
          const xm = gm.current;
          xm && nm((Qm => mm((null === Qm || void 0 === Qm ? void 0 : Qm.over) === xm ? Qm : {
            over: xm,
            showcase: null,
            claimed: []
          })))
        },
        Fm = async mm => {
          if (mm.length > 0) {
            const Qm = await xm.claim(mm);
            em((mm => ({
              ...mm,
              claimed: [...mm.claimed, ...Qm]
            })))
          }
        };
      return {
        snapshot: ym,
        saveShowcase: async mm => {
          const Qm = await xm.saveShowcase(mm);
          em((mm => ({
            ...mm,
            showcase: Qm
          })))
        },
        claims: {
          claim: Fm,
          claimAll: () => {
            var mm;
            return Fm(null !== (mm = null === ym || void 0 === ym ? void 0 : ym.claimable) && void 0 !== mm ? mm : [])
          }
        }
      }
    }
  },
  44943: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(54),
      Xm = Qm(44848),
      Om = Qm(5355);

    function nm() {
      const [mm, xm] = (0, am.useState)(Om.v);
      return (0, am.useEffect)((() => (0, Xm.d)((() => {
        xm((0, Om.v)())
      }))), []), mm
    }
  },
  44947: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(54);

    function Xm(mm) {
      let {
        pages: xm,
        bodyRef: Qm,
        innerRef: Xm,
        tabsRef: Om,
        mountedCount: nm,
        lastMounted: gm,
        placeFocused: Ym
      } = mm;
      const cm = (0, am.useRef)(new Map),
        [Km, ym] = (0, am.useState)(null),
        em = (0, am.useRef)(Km),
        Fm = (0, am.useRef)(0),
        [bm, Vm] = (0, am.useState)(xm[0]),
        Dm = null !== Km && void 0 !== Km ? Km : xm.includes(bm) ? bm : xm[0],
        um = (0, am.useRef)(Ym);
      um.current = Ym;
      const Pm = mm => {
          em.current = mm, ym(mm)
        },
        tm = mm => {
          var xm;
          const am = Qm.current,
            Xm = cm.current.get(mm);
          void 0 !== Xm && (!0 !== (null === (xm = um.current) || void 0 === xm ? void 0 : xm.call(um, Xm)) && (null === Xm.previousElementSibling ? am.scrollTop = 0 : Xm.scrollIntoView({
            block: "start"
          })), Fm.current = am.scrollTop)
        },
        Jm = () => {
          null !== em.current && tm(em.current)
        },
        Am = () => {
          const mm = Qm.current,
            am = mm.getBoundingClientRect().top,
            Xm = xm.map((mm => {
              var xm, Qm;
              return (null !== (xm = null === (Qm = cm.current.get(mm)) || void 0 === Qm ? void 0 : Qm.getBoundingClientRect().top) && void 0 !== xm ? xm : 1 / 0) - am
            })),
            Om = null === gm && mm.scrollTop + mm.clientHeight >= mm.scrollHeight - 1;
          Vm(xm[function(mm, xm) {
            if (xm) return mm.length - 1;
            const Qm = mm.findLastIndex((mm => mm <= 1));
            return Math.max(0, Qm)
          }(Xm, Om)])
        },
        Zm = () => {
          null !== em.current && (Pm(null), Am())
        };
      (0, am.useLayoutEffect)((() => {
        null === em.current || xm.includes(em.current) || Zm()
      })), (0, am.useLayoutEffect)((() => {
        const mm = em.current;
        null !== mm && (null === gm || xm.indexOf(gm) < xm.indexOf(mm)) && tm(mm)
      }), [nm]), (0, am.useEffect)((() => {
        const mm = new ResizeObserver(Jm);
        return mm.observe(Qm.current), mm.observe(Xm.current), () => {
          mm.disconnect()
        }
      }), []);
      const km = (0, am.useRef)(new Map);
      return {
        lit: Dm,
        held: Km,
        jumpTo: mm => {
          Pm(mm), tm(mm)
        },
        placeHeld: Jm,
        sectionRef: mm => {
          let xm = km.current.get(mm);
          return void 0 === xm && (xm = xm => {
            xm ? cm.current.set(mm, xm) : cm.current.delete(mm)
          }, km.current.set(mm, xm)), xm
        },
        scrollerProps: {
          onScroll: () => {
            null === em.current ? Am() : Math.abs(Qm.current.scrollTop - Fm.current) > 1 && Zm()
          },
          onClick: mm => {
            var xm;
            null !== (xm = Om.current) && void 0 !== xm && xm.contains(mm.target) || Zm()
          },
          onFocus: mm => {
            var xm;
            const Qm = null === em.current ? null : cm.current.get(em.current);
            !Qm || Qm.contains(mm.target) || null !== (xm = Om.current) && void 0 !== xm && xm.contains(mm.target) || Zm()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);