export const id = 352;
export const ids = [352];
export const modules = {
  45349: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => SH
    });
    var dm = Um(50),
      xm = Um(65),
      Am = Um(1319),
      Dm = Um.n(Am),
      Bm = Um(5132),
      Pm = Um(42894),
      Lm = Um(1471),
      Fm = Um(39830),
      hm = Um(2333),
      bm = Um(45354),
      am = Um(45284),
      km = Um(1946),
      Rm = Um(1822),
      lm = Um(1844),
      Im = Um(45356),
      Nm = Um(45273),
      sm = Um(451),
      pm = Um(135);
    const Mm = 5;

    function Km(mm, Hm) {
      return null !== Hm && mm.achName.toLowerCase() === Hm.toLowerCase()
    }
    var Qm = Um(3935),
      qm = Um(3757),
      cm = Um(1376),
      Xm = Um(2202),
      tm = Um(45362),
      jm = Um(1361);

    function Zm(mm) {
      let {
        friends: Hm,
        achievementKey: Um,
        companion: xm
      } = mm;
      const {
        t: Am,
        selectedLanguage: Bm
      } = (0, Lm.I)(), {
        userContext: Pm
      } = (0, cm.e)(), [Fm, hm] = (0, dm.useState)(null), [bm, am] = (0, dm.useState)(null), km = (0, dm.useRef)(!0);
      (0, dm.useEffect)((() => (km.current = !0, () => {
        km.current = !1
      })), []);
      const Rm = function(mm, Hm, Um) {
        const dm = (0, pm.c)(mm.achHeld, Hm);
        if (!dm) return null;
        const xm = dm.achNamed.map((Hm => mm.achFriends[Hm]));
        null !== dm.achWith && (xm.push(mm.achFriends[dm.achWith]), xm.sort(((mm, Hm) => mm.achName.localeCompare(Hm.achName))));
        const Am = mm => Km(mm, Um),
          Dm = xm.some(Am),
          Bm = Dm ? dm.achCount - 1 : dm.achCount;
        return 0 === Bm ? null : {
          count: Bm,
          named: xm.filter((mm => !Am(mm))).slice(0, Mm),
          others: Dm
        }
      }(Hm, Um, xm);
      if (!Rm) return null;
      const Im = (null === Fm || void 0 === Fm ? void 0 : Fm.key) === Um ? function(mm, Hm) {
          return mm.filter((mm => !Km(mm, Hm)))
        }(Fm.friends, xm) : null,
        Nm = Im && Im.length > 0 ? Im : null,
        sm = null !== Nm && void 0 !== Nm ? Nm : Rm.named,
        Qm = Nm ? 0 : Rm.count - Rm.named.length,
        qm = Nm ? Nm.length : Rm.count;
      return (0, jm.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, jm.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, jm.jsx)(lm.d, {
            name: "user-group"
          }), Cm(Am, qm.toLocaleString(Bm.code), 1 === qm, Rm.others)]
        }), sm.length > 0 && (0, jm.jsxs)("span", {
          className: Dm()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Nm
          }),
          children: [sm.map((mm => (0, jm.jsx)(nm, {
            friend: mm
          }, mm.achName))), Qm > 0 && (0, jm.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: bm === Um,
            onClick: () => {
              if (bm === Um) return;
              const mm = Um;
              am(mm), (0, tm.e)(Pm, mm).then((Hm => {
                km.current && Hm && Hm.length > 0 && hm({
                  key: mm,
                  friends: Hm
                })
              })).catch((mm => {
                console.error("Failed to load an achievement's friends", mm), km.current && Xm.h.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                km.current && am((Hm => Hm === mm ? null : Hm))
              }))
            },
            children: Am("achievements:friendsMore", {
              count: Qm.toLocaleString(Bm.code)
            })
          })]
        })]
      })
    }

    function Cm(mm, Hm, Um, dm) {
      return dm ? Um ? mm("achievements:otherFriendsHaveOne") : mm("achievements:otherFriendsHaveMany", {
        count: Hm
      }) : Um ? mm("achievements:friendsHaveOne") : mm("achievements:friendsHaveMany", {
        count: Hm
      })
    }

    function nm(mm) {
      let {
        friend: Hm
      } = mm;
      const Um = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => () => {
        qm.d.release(Um)
      }), []), (0, jm.jsx)("button", {
        ref: Um,
        type: "button",
        className: "AchievementFriendName",
        [qm.e]: !0,
        onClick: () => {
          const mm = (0, Qm.e)(Hm.achName);
          qm.d.toggle(Um, {
            playerSocialPreview: null !== mm && void 0 !== mm ? mm : om(Hm),
            isFriend: !0,
            showLocation: void 0 !== mm,
            anchor: Um.current
          })
        },
        children: Hm.achName
      })
    }

    function om(mm) {
      return {
        isError: !1,
        name: mm.achName,
        urlId: mm.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: sm.e,
        location: {
          status: "offline"
        }
      }
    }
    var zm = Um(42858),
      Jm = Um(45276),
      um = Um(45338),
      Tm = Um(45258),
      em = Um(45295),
      Sm = Um(42888),
      rm = Um(1544);

    function gm(mm) {
      let {
        badge: Hm,
        snapshot: Um,
        context: xm,
        shownKey: Am,
        onShowTier: Bm,
        onClose: Pm,
        nowMs: Fm
      } = mm;
      const {
        t: bm,
        selectedLanguage: Rm
      } = (0, Lm.I)(), sm = (0, am.A)(Hm, Am), pm = (0, am.u)(Hm, sm), Mm = null === sm.unlockedAt, Km = (0, Sm.k)(bm, sm), Qm = Mm ? sm : Hm.next, qm = null === Qm || null === Qm.countsIn || Qm.hidden ? null : (0, Sm.i)(bm, Qm.countsIn, Qm.scope, Qm.countsInMaxPerMinute), cm = xm.rarities.get(sm.key), Xm = Mm || sm.toClaim ? (0, Sm.Q)(bm, Rm.code, sm.xp) : null, tm = (0, Jm.k)(bm, Rm.code, sm, Fm), Cm = (0, dm.useRef)(null), nm = (0, dm.useRef)(null), {
        after: om
      } = (0, hm.l)(Cm, "y", sm.key), um = (0, dm.useRef)(!0);
      return (0, dm.useEffect)((() => {
        var mm;
        null === Am || um.current || (null === (mm = nm.current) || void 0 === mm || mm.focus());
        um.current = !1
      }), [Am]), (0, jm.jsxs)(rm.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Cm,
        className: Dm()("AchievementCabinetDetail", (0, Nm.e)(sm.difficulty), {
          MoreBelow: om
        }),
        children: [(0, jm.jsx)(km.N, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: bm("notifications:close"),
          onClick: Pm,
          children: (0, jm.jsx)(lm.d, {
            name: "xmark"
          })
        }), (0, jm.jsxs)("div", {
          ref: nm,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, jm.jsx)(zm.d, {
            className: "AchievementCabinetDetailIcon",
            scope: sm.scope,
            id: sm.id,
            locked: Mm,
            hidden: sm.hidden
          }), (0, jm.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, jm.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Sm.D)(bm, sm)
            }), (0, jm.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, jm.jsx)("span", {
                children: (0, Sm.A)(bm, sm.scope)
              }), sm.tier && (0, jm.jsx)("span", {
                children: (0, Sm.B)(bm, sm.tier)
              }), (0, jm.jsx)(Nm.c, {
                difficulty: sm.difficulty
              }), null !== Xm && (0, jm.jsx)("span", {
                children: Xm
              }), sm.toClaim && (0, jm.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: bm("achievements:toClaimTag")
              }), null !== tm && (0, jm.jsx)("span", {
                children: tm
              })]
            })]
          })]
        }), (Km || null !== qm) && (0, jm.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Km, null !== qm && (0, jm.jsx)(Vm, {
            text: qm
          })]
        }), (0, jm.jsx)(ym, {
          view: sm
        }), cm && (0, jm.jsx)(em.b, {
          rarity: cm
        }), null !== sm.companion && (0, jm.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, jm.jsx)(lm.d, {
            name: "user-group"
          }), bm("achievements:earnedWith", {
            name: sm.companion
          })]
        }), xm.friends && (0, jm.jsx)(Zm, {
          friends: xm.friends,
          achievementKey: sm.key,
          companion: sm.companion
        }), (xm.claims || xm.saveShowcase) && (0, jm.jsxs)("div", {
          className: Dm()("AchievementCabinetDetailActions", {
            Hidden: Mm
          }),
          children: [xm.claims && (0, jm.jsx)(Im.e, {
            badge: Hm,
            claims: xm.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Hm.face.unlockedAt && xm.saveShowcase && (0, jm.jsx)(Wm, {
            badge: Hm,
            snapshot: Um,
            save: xm.saveShowcase
          })]
        }), pm.length > 0 && (0, jm.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: pm.map((mm => (0, jm.jsx)("li", {
            children: (0, jm.jsx)(Em, {
              view: mm,
              next: mm === Hm.next,
              onPick: () => {
                Bm(mm.key)
              }
            })
          }, mm.key)))
        })]
      })
    }

    function ym(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Lm.I)();
      return null !== Hm.unlockedAt ? (0, jm.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Hm.undated ? Um("achievements:earned") : Um("achievements:unlockedOn", {
          date: (0, Sm.d)(dm.code, Hm.unlockedAt)
        })
      }) : Hm.hidden ? (0, jm.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Um("achievements:secretProgress")
      }) : Hm.progress && (0, jm.jsx)(Tm.d, {
        value: Hm.progress.value,
        target: Hm.progress.target
      })
    }

    function Em(mm) {
      let {
        view: Hm,
        next: Um,
        onPick: dm
      } = mm;
      const {
        t: xm,
        selectedLanguage: Am
      } = (0, Lm.I)(), Bm = null === Hm.unlockedAt, Pm = Bm ? (0, Sm.Q)(xm, Am.code, Hm.xp) : Hm.undated ? xm("achievements:earned") : (0, Sm.d)(Am.code, Hm.unlockedAt);
      return (0, jm.jsxs)("button", {
        type: "button",
        className: Dm()("AchievementCabinetTier", (0, Nm.e)(Hm.difficulty), {
          Locked: Bm,
          Next: Um
        }),
        onClick: dm,
        children: [(0, jm.jsx)(zm.d, {
          scope: Hm.scope,
          id: Hm.id,
          locked: Bm,
          hidden: Hm.hidden,
          lockBadge: !1
        }), (0, jm.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, jm.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, jm.jsx)("span", {
              children: (0, Sm.D)(xm, Hm)
            }), (0, jm.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, jm.jsx)(Nm.c, {
                difficulty: Hm.difficulty
              }), null !== Pm && (0, jm.jsxs)("span", {
                children: [Pm, Hm.toClaim && (0, jm.jsxs)(jm.Fragment, {
                  children: [" \xb7 ", (0, jm.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: xm("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, jm.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Sm.k)(xm, Hm)
          }), Um && (0, jm.jsx)(ym, {
            view: Hm
          })]
        })]
      })
    }

    function Vm(mm) {
      let {
        text: Hm
      } = mm;
      return (0, jm.jsx)(Rm.d, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, jm.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Hm
        }),
        children: (0, jm.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Hm,
          children: (0, jm.jsx)(lm.d, {
            name: "circle-question"
          })
        })
      })
    }

    function Wm(mm) {
      let {
        badge: Hm,
        snapshot: Um,
        save: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), [Dm, Bm] = (0, dm.useState)(!1), Fm = (0, um.g)(), [hm, bm] = (0, dm.useState)(null), Im = mm => (0, am.c)(Hm, mm), Nm = Um.showcase.some(Im), sm = !Nm && Um.showcase.length >= Pm.f;
      return (0, jm.jsxs)(jm.Fragment, {
        children: [(0, jm.jsx)(Rm.d, {
          tooltipInner: Am("achievements:showcaseFull"),
          hideTooltip: !sm,
          children: (0, jm.jsxs)(km.X, {
            className: "AchievementCabinetDetailAction",
            active: Nm,
            disabled: sm || Dm || Fm,
            onClick: () => {
              const mm = Hm.face.key;
              Bm(!0), bm(null), xm(Nm ? Um.showcase.filter((mm => !Im(mm))) : [...Um.showcase, mm]).catch((Hm => {
                console.warn("Couldn't save the achievement showcase", Hm), bm(mm)
              })).finally((() => {
                Bm(!1)
              }))
            },
            children: [(0, jm.jsx)(lm.d, {
              name: "star"
            }), Am(Nm ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), hm === Hm.face.key && (0, jm.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Am("achievements:showcaseFailed")
        })]
      })
    }
    var Om = Um(151);
    const fm = (0, dm.memo)((function(mm) {
      let {
        badge: Hm,
        rarities: Um,
        picked: dm,
        onPick: xm,
        dragProps: Am,
        endsIn: Bm = null,
        caption: Pm = null
      } = mm;
      const {
        t: Fm,
        selectedLanguage: hm
      } = (0, Lm.I)(), {
        face: bm
      } = Hm, km = Hm.tiers.length > 1, Rm = Um.get(bm.key), lm = (0, am.l)(Hm), Im = null !== lm, Nm = [(0, Sm.D)(Fm, bm), ...Rm ? [(0, Sm.w)(Fm, hm.code, Rm)] : [], ...Im ? [Fm("achievements:toClaimTag")] : [], ...Bm ? [(0, Sm.s)(Fm, hm.code, Bm)] : [], ...null !== Pm ? [Pm] : []].join(" \xb7 ");
      return (0, jm.jsxs)("button", {
        ...Am,
        type: "button",
        className: Dm()("AchievementCabinetBadge", {
          Picked: dm,
          ToClaim: Im
        }),
        "aria-pressed": dm,
        title: Nm,
        onClick: mm => {
          xm(Hm.key, mm.currentTarget)
        },
        children: [(0, jm.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, jm.jsx)(zm.d, {
            scope: bm.scope,
            id: bm.id,
            locked: null === bm.unlockedAt,
            hidden: bm.hidden,
            lockBadge: !1
          }), lm && (0, jm.jsx)("span", {
            className: Dm()("AchievementCabinetBadgeClaim", {
              Here: lm.here
            })
          }), Bm && (0, jm.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Sm.C)(Fm, hm.code, Bm)
          }), km && (0, jm.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Hm.tiers.map((mm => (0, jm.jsx)("span", {
              className: Dm()("AchievementCabinetBadgeTier", {
                Earned: null !== mm.unlockedAt,
                ToClaim: mm.toClaim
              })
            }, mm.key)))
          })]
        }), null !== Pm && (0, jm.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Pm
        })]
      })
    }), Gm);

    function Gm(mm, Hm) {
      let {
        endsIn: Um = null,
        ...dm
      } = mm, {
        endsIn: xm = null,
        ...Am
      } = Hm;
      return (0, Om.Vc)(dm, Am) && (0, Om.Vc)(Um, xm)
    }
    var wm = Um(45289);

    function Ym(mm) {
      let {
        snapshot: Hm,
        set: Um,
        badges: dm,
        summary: xm,
        retiresAtMs: Am,
        nowMs: Bm,
        rarities: Pm,
        picked: Fm,
        onPick: hm,
        dragProps: bm,
        sectionRef: am
      } = mm;
      const {
        t: km,
        selectedLanguage: Rm
      } = (0, Lm.I)(), Im = Rm.code, Nm = (0, wm.B)(Hm, Um.scope), sm = null === Am || xm.mastered ? null : (0, Jm.e)(Am, Bm), pm = km("achievements:toClaim", {
        count: xm.toClaim.toLocaleString(Im)
      });
      return (0, jm.jsxs)("section", {
        ref: am,
        className: "AchievementCabinetShelf",
        children: [(0, jm.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [xm.mastered && (0, jm.jsx)(lm.d, {
            name: "crown"
          }), (0, jm.jsx)("span", {
            children: (0, Sm.A)(km, Um.scope)
          }), Nm > 0 && (0, jm.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Nm ? km("achievements:secretsEarnedOne") : km("achievements:secretsEarnedMany", {
              count: Nm.toLocaleString(Im)
            })
          }), sm && (0, jm.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, Sm.s)(km, Im, sm)
          }), (0, jm.jsx)("span", {
            className: Dm()("AchievementCabinetShelfCount", {
              Mastered: xm.mastered
            }),
            children: km("achievements:unlockedCount", {
              unlocked: xm.unlocked,
              total: xm.total
            })
          }), xm.toClaim > 0 && (0, jm.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: pm,
            "aria-label": pm,
            children: xm.toClaim.toLocaleString(Im)
          })]
        }), (0, jm.jsx)(rm.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: dm.map((mm => {
            const Hm = (0, Jm.g)(mm, Bm);
            return (0, jm.jsx)(fm, {
              badge: mm,
              rarities: Pm,
              picked: mm === Fm,
              onPick: hm,
              dragProps: bm(mm),
              endsIn: null === Hm || Hm === Am ? null : (0, Jm.e)(Hm, Bm)
            }, mm.key)
          }))
        })]
      })
    }

    function im(mm) {
      let {
        groups: Hm,
        rarities: Um,
        picked: dm,
        onPick: xm,
        dragProps: Am
      } = mm;
      const {
        t: Dm,
        selectedLanguage: Bm
      } = (0, Lm.I)();
      return (0, jm.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, jm.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, jm.jsx)("span", {
            children: Dm("achievements:limitedTime")
          })
        }), Hm.map((mm => {
          var Hm;
          let {
            set: Pm,
            badges: Lm
          } = mm;
          return (0, jm.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Pm && (0, jm.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Sm.A)(Dm, Pm.scope)
            }), (0, jm.jsx)(rm.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Lm.map((mm => {
                const Hm = (0, Jm.n)(mm.face.definition);
                return (0, jm.jsx)(fm, {
                  badge: mm,
                  rarities: Um,
                  picked: mm === dm,
                  onPick: xm,
                  dragProps: Am(mm),
                  caption: null === Hm ? null : (0, Sm.f)(Bm.code, Hm)
                }, mm.key)
              }))
            })]
          }, null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.scope) && void 0 !== Hm ? Hm : "")
        }))]
      })
    }
    var mH = Um(45369),
      HH = Um(39833);

    function UH(mm) {
      let {
        tabs: Hm,
        onPick: Um
      } = mm;
      const xm = (0, dm.useRef)(null),
        Am = Hm.map((mm => mm.value)).join(),
        {
          before: Bm,
          after: Pm
        } = (0, hm.l)(xm, "x", Am),
        Lm = (mm, Hm) => {
          const Um = xm.current,
            dm = mm * Um.clientWidth * .75,
            Am = (0, hm.i)(Um, "x", Um.scrollLeft + dm),
            Dm = mm < 0 ? Um.firstElementChild : Um.lastElementChild;
          (mm < 0 ? !Am.before : !Am.after) && Dm instanceof HTMLElement && document.activeElement === Hm && CSS.supports("selector(:focus-visible)") && Hm.matches(":focus-visible") && Dm.focus({
            preventScroll: !0
          }), Um.scrollBy({
            left: dm,
            behavior: "smooth"
          })
        };
      return (0, jm.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Bm && (0, jm.jsx)(dH, {
          direction: -1,
          onClick: Lm
        }), (0, jm.jsx)("div", {
          ref: xm,
          className: Dm()("AchievementSetPicker", {
            FadeBefore: Bm,
            FadeAfter: Pm
          }),
          children: Hm.map((mm => (0, jm.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: km.eb,
            onClick: () => {
              Um(mm.value)
            },
            children: [(0, jm.jsx)(HH.d, {
              icon: mm.icon
            }), mm.label]
          }, mm.value)))
        }), Pm && (0, jm.jsx)(dH, {
          direction: 1,
          onClick: Lm
        })]
      })
    }

    function dH(mm) {
      let {
        direction: Hm,
        onClick: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, jm.jsx)("button", {
        type: "button",
        className: Dm()("AchievementSetPickerArrow", Hm < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": dm(Hm < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: mm => {
          Um(Hm, mm.currentTarget)
        },
        children: (0, jm.jsx)(lm.d, {
          name: Hm < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var xH = Um(45374);
    const AH = "Held";

    function DH(mm) {
      return mm.classList.contains(AH)
    }

    function BH(mm) {
      mm.classList.remove(AH), mm.style.flexBasis = ""
    }

    function PH(mm, Hm, Um) {
      const dm = function(mm, Hm, Um) {
        const dm = mm.scrollHeight - Hm.offsetHeight - Um;
        return mm.scrollTop + mm.clientHeight - dm
      }(mm, Hm, Um);
      return dm <= 0 ? null : Math.max(0, Math.ceil(dm - Um))
    }

    function LH(mm, Hm) {
      null !== Hm ? (mm.classList.add(AH), mm.style.flexBasis = `${Hm}px`) : BH(mm)
    }

    function FH(mm, Hm, Um) {
      if (!DH(Hm)) return;
      const dm = PH(mm, Hm, Um);
      (null === dm || dm < Hm.offsetHeight) && LH(Hm, dm)
    }

    function hH(mm, Hm, Um) {
      const xm = (0, dm.useRef)(null),
        Am = (0, dm.useCallback)((() => parseFloat(getComputedStyle(Hm.current).rowGap) || 0), [Hm]),
        Dm = (0, dm.useCallback)((() => {
          var Hm, Um, dm;
          Hm = mm.current, Um = xm.current, dm = Am(), Um.offsetHeight > 0 && LH(Um, PH(Hm, Um, dm))
        }), [mm, Am]),
        Bm = (0, dm.useCallback)((() => {
          BH(xm.current)
        }), []),
        Pm = (0, dm.useCallback)((() => {
          DH(xm.current) && FH(mm.current, xm.current, Am())
        }), [mm, Am]);
      return (0, dm.useEffect)((() => {
        const dm = mm.current,
          Dm = Hm.current;
        if (null === dm || null === Dm) return;
        let Bm = 0;
        const Pm = new ResizeObserver((() => {
          cancelAnimationFrame(Bm), Bm = requestAnimationFrame((() => {
            const mm = xm.current;
            null !== mm && DH(mm) && (window.matchMedia(Um).matches ? FH(dm, mm, Am()) : BH(mm))
          }))
        }));
        return Pm.observe(dm), Pm.observe(Dm), () => {
          Pm.disconnect(), cancelAnimationFrame(Bm)
        }
      }), [mm, Hm, Um, Am]), {
        spaceRef: xm,
        closing: Dm,
        release: Bm,
        onShelvesScroll: Pm
      }
    }

    function bH(mm, Hm, Um) {
      const dm = [...mm];
      return Um < dm.length ? [dm[Hm], dm[Um]] = [dm[Um], dm[Hm]] : dm.push(...dm.splice(Hm, 1)), dm
    }

    function aH(mm, Hm, Um) {
      let dm;
      if ("shelf" === Hm.from) {
        if (null === Hm.badge.face.unlockedAt || "off" === Um) return null;
        dm = function(mm, Hm, Um) {
          const dm = mm.findIndex((mm => (0, am.c)(Hm, mm))),
            xm = [...mm];
          return -1 !== dm ? (xm[dm] = Hm.face.key, bH(xm, dm, Um)) : (Um < xm.length ? xm[Um] = Hm.face.key : xm.push(Hm.face.key), xm)
        }(mm, Hm.badge, Um)
      } else {
        if (Hm.index < 0 || Hm.index >= mm.length) return null;
        const {
          index: xm
        } = Hm;
        dm = "off" === Um ? mm.filter(((mm, Hm) => Hm !== xm)) : bH(mm, xm, Um)
      }
      return dm.length === mm.length && dm.every(((Hm, Um) => Hm === mm[Um])) || dm.length > Pm.f ? null : dm
    }
    const kH = 400,
      RH = 8,
      lH = 24,
      IH = 48,
      NH = .84,
      sH = 50,
      pH = "data-achievement-drop",
      MH = {
        phase: "idle"
      },
      KH = {
        type: "none"
      };

    function QH(mm, Hm) {
      return {
        state: mm,
        effect: Hm
      }
    }

    function qH(mm) {
      return QH(MH, "dragging" === mm.phase ? {
        type: "cancel"
      } : "pending" === mm.phase ? {
        type: "release"
      } : KH)
    }

    function cH(mm, Hm, Um) {
      return Math.hypot(Hm - mm.startX, Um - mm.startY) > RH
    }

    function vH(mm) {
      return String(mm)
    }
    var XH = Um(13804);
    const tH = 600,
      jH = 150;

    function ZH(mm, Hm) {
      var Um, dm, xm;
      return "off" === (xm = null === (Um = document.elementFromPoint(mm, Hm)) || void 0 === Um || null === (dm = Um.closest(`[${pH}]`)) || void 0 === dm ? void 0 : dm.getAttribute(pH)) || "row" === xm ? xm : null !== xm && void 0 !== xm && /^\d+$/.test(xm) ? Number(xm) : null
    }

    function CH(mm) {
      const Hm = new AbortController;
      window.addEventListener("click", (Um => {
        Um.target instanceof Node && mm.contains(Um.target) && (Um.preventDefault(), Um.stopPropagation()), Hm.abort()
      }), {
        capture: !0,
        signal: Hm.signal
      }), setTimeout((() => {
        Hm.abort()
      }), tH)
    }

    function nH(mm, Hm, Um, dm, xm, Am, Dm) {
      let Bm, Pm = MH,
        Lm = 0,
        Fm = 0,
        hm = null,
        bm = {
          x: mm.clientX,
          y: mm.clientY
        },
        am = !1,
        km = !1;
      const Rm = new AbortController,
        lm = mm.target instanceof Node && mm.target !== Hm ? mm.target : null;
      null === lm || void 0 === lm || lm.addEventListener("touchmove", xm, {
        passive: !1,
        signal: Rm.signal
      });
      const Im = () => {
          if (null === hm) return null;
          const mm = (Hm = bm.x, Um = bm.y, dm = hm.height, {
            x: Hm,
            y: Um - lH - dm / 2
          });
          var Hm, Um, dm;
          hm.moveTo(mm.x, mm.y);
          const xm = ZH(mm.x, mm.y);
          return km = "number" === typeof xm || "row" === xm, "row" === xm ? null : xm
        },
        Nm = (mm, Hm) => {
          bm = {
            x: mm,
            y: Hm
          }, Am().over(Um, Im())
        },
        sm = mm => {
          const Hm = mm - Fm;
          if (Fm = mm, Lm = requestAnimationFrame(sm), null === dm || !am || km) return;
          const Um = dm.getBoundingClientRect(),
            xm = dm.scrollTop;
          dm.scrollTop += function(mm, Hm, Um, dm) {
            const xm = Math.min(IH, (Um - Hm) / 3);
            if (xm <= 0) return 0;
            const Am = mm < Hm + xm ? -(Hm + xm - mm) : mm > Um - xm ? mm - (Um - xm) : 0;
            if (0 === Am) return 0;
            const Dm = Math.ceil(NH * Math.min(dm, sH) * Math.min(1, Math.abs(Am) / xm));
            return Math.sign(Am) * Dm
          }(bm.y, Um.top, Um.bottom, Hm), dm.scrollTop !== xm && Nm(bm.x, bm.y)
        },
        pm = mm => {
          var Um;
          clearTimeout(Bm), cancelAnimationFrame(Lm), Rm.abort(), null === (Um = hm) || void 0 === Um || Um.remove(), hm = null, mm && CH(Hm), Dm()
        },
        Mm = mm => {
          switch (mm.type) {
            case "none":
              return;
            case "wait":
              return void(Bm = setTimeout((() => {
                Km({
                  type: "hold"
                })
              }), kH));
            case "release":
              return void pm(!1);
            case "pickUp":
              return XH.g.play("badgePickedUp"), hm = function(mm) {
                var Hm, Um;
                const dm = null !== (Hm = mm.querySelector(".AchievementIcon")) && void 0 !== Hm ? Hm : mm,
                  xm = document.createElement("div");
                xm.className = "AchievementShowcaseTouchDragBadge", xm.style.fontSize = getComputedStyle(mm).fontSize, xm.append(dm.cloneNode(!0)), (null !== (Um = mm.closest(".AchievementCabinetView")) && void 0 !== Um ? Um : document.body).append(xm);
                const Am = xm.getBoundingClientRect();
                return {
                  height: Am.height,
                  moveTo: (mm, Hm) => {
                    xm.style.transform = `translate(${mm-Am.left-Am.width/2}px, ${Hm-Am.top-Am.height/2}px)`
                  },
                  remove: () => {
                    xm.remove()
                  }
                }
              }(Hm), Am().pickUp(Um), Nm(mm.x, mm.y), void(Lm = requestAnimationFrame((mm => {
                Fm = mm, sm(mm)
              })));
            case "drag":
              return am = mm.moved, void Nm(mm.x, mm.y);
            case "drop": {
              bm = {
                x: mm.x,
                y: mm.y
              };
              const Hm = Im();
              return pm(!0), void Am().drop(Um, Hm)
            }
            case "cancel":
              return pm(!0), void Am().cancel();
            case "tap":
              return pm(!1), Am().cancel(), Hm.click(), void CH(Hm)
          }
        },
        Km = mm => {
          const Hm = function(mm, Hm) {
            switch (Hm.type) {
              case "press": {
                if ("idle" !== mm.phase) return QH(mm, KH);
                const {
                  pointerId: Um,
                  x: dm,
                  y: xm
                } = Hm;
                return QH({
                  phase: "pending",
                  pointerId: Um,
                  startX: dm,
                  startY: xm,
                  x: dm,
                  y: xm
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === mm.phase || Hm.pointerId === mm.pointerId ? QH(mm, KH) : qH(mm);
              case "move": {
                if ("idle" === mm.phase || Hm.pointerId !== mm.pointerId) return QH(mm, KH);
                const {
                  x: Um,
                  y: dm
                } = Hm;
                if ("pending" === mm.phase) return cH(mm, Um, dm) ? qH(mm) : QH({
                  ...mm,
                  x: Um,
                  y: dm
                }, KH);
                const xm = mm.moved || cH(mm, Um, dm);
                return QH({
                  ...mm,
                  moved: xm
                }, {
                  type: "drag",
                  x: Um,
                  y: dm,
                  moved: xm
                })
              }
              case "hold":
                return "pending" !== mm.phase ? QH(mm, KH) : QH({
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
                return "idle" === mm.phase || Hm.pointerId !== mm.pointerId ? QH(mm, KH) : "pending" === mm.phase ? QH(MH, {
                  type: "release"
                }) : QH(MH, mm.moved || cH(mm, Hm.x, Hm.y) ? {
                  type: "drop",
                  x: Hm.x,
                  y: Hm.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === mm.phase || void 0 !== Hm.pointerId && Hm.pointerId !== mm.pointerId ? QH(mm, KH) : qH(mm)
            }
          }(Pm, mm);
          Pm = Hm.state, Mm(Hm.effect)
        },
        {
          signal: Qm
        } = Rm;
      return window.addEventListener("pointerdown", (mm => {
        Km({
          type: "pointerDown",
          pointerId: mm.pointerId
        })
      }), {
        capture: !0,
        signal: Qm
      }), window.addEventListener("pointermove", (mm => {
        Km({
          type: "move",
          pointerId: mm.pointerId,
          x: mm.clientX,
          y: mm.clientY
        })
      }), {
        signal: Qm
      }), window.addEventListener("pointerup", (mm => {
        Km({
          type: "up",
          pointerId: mm.pointerId,
          x: mm.clientX,
          y: mm.clientY
        })
      }), {
        signal: Qm
      }), window.addEventListener("pointercancel", (mm => {
        Km({
          type: "cancel",
          pointerId: mm.pointerId
        })
      }), {
        signal: Qm
      }), window.addEventListener("contextmenu", (mm => {
        mm.preventDefault()
      }), {
        capture: !0,
        signal: Qm
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Km({
          type: "cancel"
        })
      }), {
        signal: Qm
      }), window.addEventListener("blur", (() => {
        Km({
          type: "cancel"
        })
      }), {
        signal: Qm
      }), Km({
        type: "press",
        pointerId: mm.pointerId,
        x: mm.clientX,
        y: mm.clientY
      }), {
        dispatch: Km,
        dragging: () => "dragging" === Pm.phase
      }
    }

    function oH(mm, Hm, Um) {
      const [xm, Am] = (0, dm.useState)(null), [Dm, Bm] = (0, dm.useState)(null), [Pm, Lm] = (0, dm.useState)((() => window.matchMedia("(pointer: fine)").matches)), Fm = (0, dm.useRef)(void 0), hm = (0, dm.useCallback)((() => {
        clearTimeout(Fm.current), Am(null), Bm(null)
      }), []), bm = function(mm, Hm) {
        const Um = (0, dm.useRef)(Hm);
        Um.current = Hm;
        const xm = (0, dm.useRef)(null),
          Am = (0, dm.useCallback)((() => {
            var mm;
            null === (mm = xm.current) || void 0 === mm || mm.dispatch({
              type: "cancel"
            })
          }), []);
        (0, dm.useEffect)((() => Am), [Am]);
        const Dm = (0, dm.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, dm.useEffect)((() => {
          const Hm = mm.current;
          if (null === Hm) return;
          const Um = new AbortController,
            {
              signal: dm
            } = Um;
          return Hm.addEventListener("scroll", (() => {
            Dm.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: dm
          }), Hm.addEventListener("pointercancel", (() => {
            Dm.current.swiped = !0
          }), {
            signal: dm
          }), window.addEventListener("pointerup", (() => {
            Dm.current.swiped = !1
          }), {
            signal: dm
          }), () => {
            Um.abort()
          }
        }), [mm]);
        const Bm = (0, dm.useCallback)((mm => {
            var Hm;
            null !== (Hm = xm.current) && void 0 !== Hm && Hm.dragging() && mm.cancelable && mm.preventDefault()
          }), []),
          Pm = (0, dm.useCallback)((mm => {
            null === mm || void 0 === mm || mm.addEventListener("touchmove", Bm, {
              passive: !1
            })
          }), [Bm]);
        return {
          press: (0, dm.useCallback)(((Hm, dm, Am) => {
            if (!Hm.isPrimary || null !== xm.current) return;
            if (Dm.current.swiped && performance.now() - Dm.current.lastScrollAt < jH) return;
            const Pm = nH(Hm, dm, Am, mm.current, Bm, (() => Um.current), (() => {
              xm.current === Pm && (xm.current = null)
            }));
            xm.current = Pm
          }), [mm, Bm]),
          cancel: Am,
          scrollBlocker: Pm
        }
      }(Um, {
        pickUp: Am,
        over: (Hm, Um) => {
          Bm(null !== Um && null !== aH(mm, Hm, Um) ? Um : null)
        },
        drop: (Um, dm) => {
          const xm = null === dm ? null : aH(mm, Um, dm);
          hm(), null !== xm && (null === Hm || void 0 === Hm || Hm(xm))
        },
        cancel: hm
      }), am = mm.join("\n"), {
        cancel: km
      } = bm;
      (0, dm.useEffect)((() => {
        km(), clearTimeout(Fm.current), Am(null), Bm(null)
      }), [am, km]);
      const Rm = Hm => null === xm ? null : aH(mm, xm, Hm),
        lm = mm => ({
          [pH]: vH(mm),
          onDragOver: Hm => {
            Hm.currentTarget.contains(Hm.target) && (Hm.stopPropagation(), null !== Rm(mm) ? (Hm.preventDefault(), Hm.dataTransfer.dropEffect = "move", Bm(mm)) : Bm(null))
          },
          onDragLeave: Hm => {
            (function(mm) {
              const {
                relatedTarget: Hm,
                currentTarget: Um,
                clientX: dm,
                clientY: xm
              } = mm;
              if (Hm instanceof Node) return !Um.contains(Hm);
              const Am = Um.getBoundingClientRect();
              return dm < Am.left || dm >= Am.right || xm < Am.top || xm >= Am.bottom
            })(Hm) && Bm((Hm => Hm === mm ? null : Hm))
          },
          onDrop: Um => {
            Um.preventDefault(), Um.stopPropagation();
            const dm = Rm(mm);
            hm(), null !== dm && (null === Hm || void 0 === Hm || Hm(dm))
          }
        }),
        {
          press: Im,
          scrollBlocker: Nm
        } = bm,
        sm = (0, dm.useCallback)((mm => ({
          ref: Nm,
          draggable: Pm,
          onPointerDown: Hm => {
            Lm("mouse" === Hm.pointerType), "mouse" !== Hm.pointerType && Im(Hm.nativeEvent, Hm.currentTarget, mm)
          },
          onDragStart: Hm => {
            ! function(mm) {
              mm.dataTransfer.effectAllowed = "move", mm.dataTransfer.setData("text/plain", "")
            }(Hm), clearTimeout(Fm.current), Fm.current = setTimeout((() => {
              Am(mm)
            }))
          },
          onDragEnd: hm
        })), [Nm, Pm, Im, hm]),
        pm = (0, dm.useMemo)((() => {
          const mm = new WeakMap;
          return Hm => {
            let Um = mm.get(Hm);
            return void 0 === Um && (Um = sm({
              from: "shelf",
              badge: Hm
            }), mm.set(Hm, Um)), Um
          }
        }), [sm]);
      return {
        shelfBadge: mm => null !== Hm && null !== mm.face.unlockedAt ? pm(mm) : void 0,
        slot: (mm, Um) => ({
          props: null === Hm ? {} : {
            ...Um ? sm({
              from: "showcase",
              index: mm
            }) : {},
            ...lm(mm)
          },
          dragged: "showcase" === (null === xm || void 0 === xm ? void 0 : xm.from) && xm.index === mm,
          target: null !== Rm(mm),
          over: Dm === mm
        }),
        row: () => null === Hm ? {} : {
          [pH]: vH("row"),
          onDragOver: mm => {
            mm.stopPropagation(), Bm(null)
          },
          onDrop: mm => {
            mm.stopPropagation()
          }
        },
        off: () => null === Hm ? {} : lm("off")
      }
    }
    const zH = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      JH = .6,
      uH = 120,
      TH = "creatorGames";

    function eH(mm, Hm) {
      return Hm.offsetHeight + (parseFloat(getComputedStyle(mm).rowGap) || 0)
    }

    function SH(mm) {
      let {
        snapshot: Hm,
        context: Um,
        openOnKey: Am = null,
        tabsInMenuBar: km
      } = mm;
      const {
        t: Rm
      } = (0, Lm.I)(), [lm, Im] = (0, dm.useState)(null), Nm = (0, dm.useRef)(null), sm = (0, dm.useRef)(null), pm = (0, dm.useRef)(null), Mm = (0, dm.useRef)(null), Km = (0, dm.useRef)(null), Qm = (0, dm.useRef)(null), qm = (0, Jm.q)(Hm.shown.sets), cm = (0, dm.useMemo)((() => (0, am.n)(Hm, qm)), [Hm, qm]), Xm = cm.map((mm => mm.scope)).join(), tm = void 0 === Hm.otherPlayer || null !== Um.saveShowcase, Zm = function(mm, Hm) {
        const [Um, xm] = (0, dm.useState)(null), Am = Hm && !1 !== Um, {
          cabinet: Dm,
          column: Bm,
          showcase: Pm,
          shelves: Lm
        } = mm;
        (0, dm.useLayoutEffect)((() => {
          const mm = Dm.current,
            Hm = Bm.current,
            Um = Pm.current;
          if (null === mm || null === Hm || null === Um) return;
          const dm = () => {
            const dm = window.matchMedia(zH).matches ? mm.clientHeight * JH : 0;
            xm(Hm.clientHeight - dm - eH(Hm, Um) >= uH)
          };
          dm();
          const Am = new ResizeObserver(dm);
          return Am.observe(Hm), Am.observe(Um), () => {
            Am.disconnect()
          }
        }), [Dm, Bm, Pm, Am]);
        const Fm = (0, dm.useRef)(null);
        return (0, dm.useLayoutEffect)((() => {
          if (null === Um) return;
          const mm = Fm.current;
          if (Fm.current = Am, !1 !== mm || !Am) return;
          const Hm = Bm.current,
            dm = Pm.current,
            xm = Lm.current,
            Dm = null === xm || void 0 === xm ? void 0 : xm.querySelector(".AchievementCabinetBadge.Picked");
          if (Hm && dm && xm && Dm) {
            const mm = Dm.getBoundingClientRect(),
              Um = xm.getBoundingClientRect().top - mm.top;
            Um > 0 && Um < eH(Hm, dm) + mm.height && (xm.scrollTop -= Um)
          }
        }), [Bm, Pm, Lm, Am, Um]), Am
      }({
        cabinet: Km,
        column: pm,
        showcase: Mm,
        shelves: Nm
      }, tm && Hm.showcase.length > 0), Cm = (0, dm.useMemo)((() => (0, Jm.j)(Hm, qm)), [Hm, qm]), {
        after: nm
      } = (0, hm.l)(Nm, "y", `${Xm}|${Zm}|${Cm.length>0}`), {
        saveShowcase: om
      } = Um, Tm = (0, um.g)(), em = oH(Hm.showcase, om && !Tm ? mm => {
        om(mm).catch((mm => {
          console.warn("Couldn't save the achievement showcase", mm)
        }))
      } : null, Nm), rm = (0, dm.useMemo)((() => cm.map((mm => ({
        set: mm,
        badges: (0, am.x)(Hm, mm, qm),
        summary: (0, wm.I)(Hm, mm, qm),
        retiresAtMs: (0, Jm.o)(mm)
      })))), [Hm, cm, qm]), ym = (0, dm.useMemo)((() => [...rm, ...Cm].flatMap((mm => mm.badges))), [rm, Cm]), [Em] = (0, dm.useState)((() => null !== Am && (0, am.i)(ym, Am) ? Am : null)), [Vm, Wm] = (0, dm.useState)((() => {
        const mm = null === Em ? null : (0, am.i)(ym, Em);
        return null === Em || null === mm || mm.face.key === Em ? null : {
          badgeKey: mm.key,
          tierKey: Em
        }
      })), [Om, fm] = (0, dm.useState)(null !== Em), [Gm, HH] = (0, dm.useState)((() => ({
        withRecord: Hm.hasRecord,
        key: null !== Em && void 0 !== Em ? Em : (0, am.t)(Hm, rm[0].badges)
      })));
      !Gm.withRecord && Hm.hasRecord && HH({
        withRecord: !0,
        key: null !== Em && void 0 !== Em ? Em : (0, am.t)(Hm, rm[0].badges)
      }), (0, dm.useEffect)((() => {
        if (null === Em) return;
        const mm = requestAnimationFrame((() => {
          var mm;
          const Hm = null === (mm = Nm.current) || void 0 === mm ? void 0 : mm.querySelector(".AchievementCabinetBadge.Picked");
          null === Hm || void 0 === Hm || Hm.scrollIntoView({
            block: window.matchMedia(zH).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(mm)
        }
      }), []);
      const dH = hH(Nm, sm, zH),
        AH = dH.release,
        DH = null !== lm && void 0 !== lm ? lm : Gm.key,
        BH = null === DH ? null : (0, am.i)(ym, DH),
        PH = (0, dm.useCallback)(((mm, Hm) => {
          AH(), Im(mm), Wm(null), fm(!0), null !== Hm && window.matchMedia(zH).matches && requestAnimationFrame((() => {
            Hm.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [AH]),
        LH = rm.map((mm => {
          let {
            set: Hm,
            summary: Um
          } = mm;
          return {
            value: Hm.scope,
            icon: Um.mastered ? "crown" : Hm.scope === Bm.cb ? "user" : "gamepad",
            label: (0, Sm.A)(Rm, Hm.scope)
          }
        }));
      (0, xH.f)(Hm).length > 0 && LH.push({
        value: TH,
        icon: "hammer",
        label: Rm("achievements:creatorGames")
      });
      const FH = (0, bm.b)({
          pages: LH.map((mm => mm.value)),
          bodyRef: Nm,
          innerRef: sm,
          tabsRef: Qm,
          mountedCount: LH.length,
          lastMounted: null
        }),
        bH = mm => {
          if (mm !== TH) {
            var Hm, Um;
            const dm = rm.find((Hm => Hm.set.scope === mm)).badges,
              xm = null !== (Hm = (0, am.q)(dm)) && void 0 !== Hm ? Hm : null === (Um = dm[0]) || void 0 === Um ? void 0 : Um.key;
            xm && (Im(xm), Wm(null))
          }
          AH(), (0, xm.flushSync)((() => {
            fm(!1)
          })), FH.jumpTo(mm)
        },
        aH = tm && (0, jm.jsxs)("div", {
          ...em.row(),
          ref: Mm,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Pm.f
          }, ((mm, Um) => {
            const dm = Um < Hm.showcase.length ? (0, wm.l)(Hm, Hm.showcase[Um]) : null,
              xm = em.slot(Um, null !== dm),
              Am = {
                ...xm.props,
                className: Dm()("AchievementCabinetShowcaseSlot", {
                  Dragged: xm.dragged,
                  DropTarget: xm.target,
                  DropOver: xm.over
                })
              };
            return dm ? (0, jm.jsx)("button", {
              ...Am,
              type: "button",
              onClick: mm => {
                PH(dm.key, Zm ? null : mm.currentTarget)
              },
              children: (0, jm.jsx)(zm.d, {
                scope: dm.scope,
                id: dm.id,
                locked: !1
              })
            }, Um) : (0, jm.jsx)("span", {
              ...Am
            }, Um)
          })), (0, jm.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Rm("achievements:showcaseLabel")
          })]
        });
      return (0, jm.jsxs)("div", {
        ref: Km,
        className: Dm()("AchievementCabinetView", {
          SheetOpen: Om && null !== BH
        }),
        children: [!km && (0, jm.jsx)(UH, {
          tabs: LH,
          onPick: bH
        }), (0, jm.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, jm.jsxs)("div", {
            ...em.off(),
            ref: pm,
            className: "AchievementCabinetShelvesColumn",
            children: [Zm && aH, (0, jm.jsx)("div", {
              ...FH.scrollerProps,
              onScroll: () => {
                dH.onShelvesScroll(), FH.scrollerProps.onScroll()
              },
              ref: Nm,
              className: Dm()("AchievementCabinetShelves", {
                MoreBelow: nm
              }),
              children: (0, jm.jsxs)("div", {
                ref: sm,
                className: "AchievementCabinetShelvesInner",
                children: [km && (0, jm.jsx)(Fm.c, {
                  tabs: LH,
                  value: FH.lit,
                  ariaLabel: Rm("achievementsTab:name"),
                  reselectable: !0,
                  onChange: bH,
                  rowRef: Qm
                }), !Zm && aH, rm.map((mm => {
                  let {
                    set: dm,
                    badges: xm,
                    summary: Am,
                    retiresAtMs: Dm
                  } = mm;
                  return (0, jm.jsx)(Ym, {
                    snapshot: Hm,
                    set: dm,
                    badges: xm,
                    summary: Am,
                    retiresAtMs: Dm,
                    nowMs: qm,
                    rarities: Um.rarities,
                    picked: BH,
                    onPick: PH,
                    dragProps: em.shelfBadge,
                    sectionRef: FH.sectionRef(dm.scope)
                  }, dm.scope)
                })), Cm.length > 0 && (0, jm.jsx)(im, {
                  groups: Cm,
                  rarities: Um.rarities,
                  picked: BH,
                  onPick: PH,
                  dragProps: em.shelfBadge
                }), (0, jm.jsx)("div", {
                  ref: FH.sectionRef(TH),
                  children: (0, jm.jsx)(mH.c, {
                    snapshot: Hm
                  })
                }), (0, jm.jsx)("div", {
                  ref: dH.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), BH && (0, jm.jsx)(gm, {
            badge: BH,
            snapshot: Hm,
            context: Um,
            shownKey: (null === Vm || void 0 === Vm ? void 0 : Vm.badgeKey) === BH.key ? Vm.tierKey : null,
            onShowTier: mm => {
              Wm({
                badgeKey: BH.key,
                tierKey: mm
              })
            },
            onClose: () => {
              dH.closing(), fm(!1)
            },
            nowMs: qm
          }, BH.key)]
        })]
      })
    }
  },
  45356: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm,
      e: () => Fm,
      h: () => Lm
    });
    var dm = Um(50),
      xm = Um(1471),
      Am = Um(1946),
      Dm = Um(45284),
      Bm = Um(42888),
      Pm = Um(1361);

    function Lm(mm) {
      const [Hm, Um] = (0, dm.useState)(null), [xm, Am] = (0, dm.useState)(null);
      return {
        claiming: Hm === mm,
        failed: xm === mm,
        send: Hm => {
          Um(mm), Am(null), Hm().catch((Hm => {
            console.warn("Couldn't claim achievements", Hm), Am(mm)
          })).finally((() => {
            Um((Hm => Hm === mm ? null : Hm))
          }))
        }
      }
    }

    function Fm(mm) {
      let {
        badge: Hm,
        claims: Um,
        className: dm,
        failedClassName: Fm
      } = mm;
      const {
        t: hm,
        selectedLanguage: bm
      } = (0, xm.I)(), am = Lm(Hm.key), km = (0, Dm.l)(Hm);
      return km ? km.here ? (0, Pm.jsxs)(Pm.Fragment, {
        children: [(0, Pm.jsx)(Am.h, {
          className: dm,
          disabled: am.claiming,
          onClick: () => {
            am.send((() => Um.claim(km.keys)))
          },
          children: [hm("achievements:claim"), ...(0, Bm.K)(hm, bm.code, km.xp, km.rewards)].join(" \xb7 ")
        }), am.failed && (0, Pm.jsx)("span", {
          className: Fm,
          children: hm("achievements:claimFailed")
        })]
      }) : (0, Pm.jsx)(Am.h, {
        className: dm,
        disabled: !0,
        children: hm("achievements:claimIn", {
          game: (0, Bm.A)(hm, Hm.face.scope)
        })
      }) : null
    }

    function hm(mm) {
      let {
        snapshot: Hm,
        claims: Um,
        className: dm,
        failedClassName: Dm
      } = mm;
      const {
        t: Bm,
        selectedLanguage: Fm
      } = (0, xm.I)(), hm = Lm("all"), bm = Hm.claimable.length;
      return 0 === bm ? null : (0, Pm.jsxs)(Pm.Fragment, {
        children: [(0, Pm.jsx)(Am.h, {
          className: dm,
          disabled: hm.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(bm)
          },
          onClick: () => {
            hm.send(Um.claimAll)
          },
          children: Bm("achievements:claimAll", {
            count: bm.toLocaleString(Fm.code)
          })
        }), hm.failed && (0, Pm.jsx)("span", {
          className: Dm,
          children: Bm("achievements:claimFailed")
        })]
      })
    }
  },
  45369: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      f: () => am
    });
    Um(45264);
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1544),
      Pm = Um(42858),
      Lm = Um(45258),
      Fm = Um(42888),
      hm = Um(45374),
      bm = Um(1361);

    function am() {
      const {
        t: mm
      } = (0, Dm.I)();
      return (0, bm.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: mm("achievements:unverifiedHint"),
        children: mm("achievements:unverified")
      })
    }

    function km(mm) {
      let {
        snapshot: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Dm.I)(), xm = dm.code, Bm = (0, hm.f)(Hm);
      return (0, bm.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, bm.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Bm.length ? Um("achievements:creatorGamesEmpty") : Um((0, Fm.Y)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Bm.map((mm => (0, bm.jsxs)("section", {
          className: Am()("AchievementCreatorGame", {
            Current: mm.current
          }),
          children: [(0, bm.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, bm.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: mm.name
            }), (0, bm.jsx)(am, {}), (0, bm.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === mm.total ? Um("achievements:creatorUnlockedCount", {
                count: mm.unlocked.toLocaleString(xm)
              }) : Um("achievements:unlockedCount", {
                unlocked: mm.unlocked.toLocaleString(xm),
                total: mm.total.toLocaleString(xm)
              })
            })]
          }), mm.achievements.map((mm => (0, bm.jsx)(lm, {
            view: mm
          }, mm.key)))]
        }, mm.scope)))]
      })
    }
    const Rm = (0, dm.memo)((function(mm) {
      let {
        snapshot: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)();
      return 0 === (0, hm.f)(Hm).length ? null : (0, bm.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, bm.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Um("achievements:creatorGames")
        }), (0, bm.jsx)(km, {
          snapshot: Hm
        })]
      })
    }));

    function lm(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Dm.I)(), xm = null === Hm.unlockedAt;
      return (0, bm.jsxs)(Bm.d, {
        level: 2,
        surface: xm ? "panel" : "card",
        className: Am()("AchievementRow", {
          Locked: xm
        }),
        children: [(0, bm.jsx)(Pm.d, {
          className: "AchievementRowIcon",
          scope: Hm.scope,
          id: Hm.id,
          locked: xm
        }), (0, bm.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bm.jsx)("span", {
            className: "AchievementRowTitle",
            children: Hm.title
          }), (0, bm.jsx)("span", {
            className: "AchievementRowDescription",
            children: Hm.description
          }), (0, bm.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Hm.progress && (0, bm.jsx)(Lm.d, {
              value: Hm.progress.value,
              target: Hm.progress.target
            }), null !== Hm.unlockedAt && (0, bm.jsx)("span", {
              children: Um("achievements:unlockedOn", {
                date: (0, Fm.d)(dm.code, Hm.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45319: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(42411),
      Dm = Um(1471),
      Bm = Um(1844),
      Pm = Um(42888),
      Lm = Um(1361);

    function Fm(mm) {
      let {
        level: Hm,
        totalXp: Um,
        wide: dm = !1
      } = mm;
      const {
        t: Fm,
        selectedLanguage: hm
      } = (0, Dm.I)();
      if (!Am.e) return null;
      const bm = hm.code,
        am = (0, Pm.W)(Fm, bm, Hm);
      let km;
      return dm ? km = am : void 0 !== Um && (km = Fm("achievements:xp", {
        xp: Um.toLocaleString(bm)
      })), (0, Lm.jsxs)("div", {
        className: xm()("AchievementLevelChip", {
          Wide: dm
        }),
        title: am,
        children: [(0, Lm.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Am.m)(Hm.level)
          },
          children: [(0, Lm.jsx)(Bm.d, {
            name: "trophy"
          }), Fm("achievements:accountLevel", {
            level: Hm.level.toLocaleString(bm)
          })]
        }), (dm || void 0 !== km) && (0, Lm.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [dm && (0, Lm.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Lm.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Hm.xpIntoLevel / Hm.xpForNextLevel + "%"
              }
            })
          }), void 0 !== km && (0, Lm.jsx)("span", {
            className: "AchievementLevelChipText",
            children: km
          })]
        })]
      })
    }
  },
  45321: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm
    });
    const dm = 64;
    var xm = Um(1988),
      Am = Um(1385),
      Dm = Um(5218),
      Bm = Um(42899);
    async function Pm(mm) {
      const Hm = await Am.userContextManager.getCurrentUserContext(),
        Um = [];
      try {
        for (let Am = 0; Am < mm.length; Am += dm) {
          const Bm = {
              achKeys: mm.slice(Am, Am + dm)
            },
            Pm = await xm.d.makeSocialApiRequest("/social/claim-achievements", Hm, Bm, {
              retries: 0
            });
          if (Um.push(...Pm.achClaimed), Pm.achPass) {
            const {
              achPassSeasonId: mm,
              achPassXp: Um,
              achPassGainedXp: dm
            } = Pm.achPass;
            Dm.c.noteClaimedXp(Hm, mm, Um, dm)
          }
        }
      } finally {
        (0, Bm.invalidatePlayerAchievements)()
      }
      return Um
    }
  },
  45338: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm,
      g: () => Fm
    });
    var dm = Um(50),
      xm = Um(1988),
      Am = Um(1385),
      Dm = Um(42899);
    let Bm = 0;
    const Pm = new Set;

    function Lm(mm) {
      Bm = mm;
      for (const Hm of Pm) Hm()
    }

    function Fm() {
      const [mm, Hm] = (0, dm.useState)(Bm > 0);
      return (0, dm.useEffect)((() => {
        const mm = () => {
          Hm(Bm > 0)
        };
        return mm(), Pm.add(mm), () => {
          Pm.delete(mm)
        }
      }), []), mm
    }
    async function hm(mm) {
      Lm(Bm + 1);
      try {
        const Hm = {
            achKeys: [...mm]
          },
          Um = await xm.d.makeSocialApiRequest("/social/set-achievement-showcase", await Am.userContextManager.getCurrentUserContext(), Hm, {
            retries: 0
          });
        return (0, Dm.invalidatePlayerAchievements)(), Um.achShowcase
      } finally {
        Lm(Bm - 1)
      }
    }
  },
  45374: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      f: () => Am
    });
    var dm = Um(5127);

    function xm(mm, Hm) {
      let Um = 0;
      for (const Am in mm.unlocks) {
        var xm;
        (null === (xm = (0, dm.m)(Am)) || void 0 === xm ? void 0 : xm.scope) === Hm && Um++
      }
      return Um
    }

    function Am(mm) {
      const {
        creatorSet: Hm
      } = mm, Um = [];
      if (Hm) {
        const {
          scope: Am,
          name: Dm
        } = Hm.game, Bm = Hm.achievements.map((Hm => {
          const Um = (0, dm.h)(Am, Hm.id),
            xm = Object.hasOwn(mm.unlocks, Um) ? mm.unlocks[Um] : null,
            Dm = Object.hasOwn(mm.counters, Um) ? mm.counters[Um] : 0;
          return {
            key: Um,
            scope: Am,
            id: Hm.id,
            title: Hm.title,
            description: Hm.description,
            unlockedAt: xm,
            progress: null === xm && void 0 !== Hm.target ? {
              value: Math.min(Dm, Hm.target),
              target: Hm.target
            } : null
          }
        }));
        Um.push({
          scope: Am,
          name: Dm,
          current: !0,
          unlocked: xm(mm, Am),
          total: Bm.length,
          achievements: [...Bm.filter((mm => null !== mm.unlockedAt)), ...Bm.filter((mm => null === mm.unlockedAt))]
        })
      }
      for (const dm of mm.creatorGames) dm.scope !== (null === Hm || void 0 === Hm ? void 0 : Hm.game.scope) && Um.push({
        scope: dm.scope,
        name: dm.name,
        current: !1,
        unlocked: xm(mm, dm.scope),
        total: null,
        achievements: []
      });
      return Um
    }

    function Dm(mm, Hm) {
      const Um = (0, dm.m)(Hm);
      if (!Um || !(0, dm.j)(Um.scope)) return null;
      const [xm] = Am(mm), Dm = null !== xm && void 0 !== xm && xm.current && xm.scope === Um.scope ? xm.achievements.find((mm => mm.key === Hm)) : void 0;
      return Dm ? {
        ...Dm,
        gameName: xm.name
      } : null
    }
  },
  45362: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      h: () => Pm
    });
    var dm = Um(50),
      xm = Um(1988),
      Am = Um(1376);
    const Dm = 6e4;
    let Bm = null;

    function Pm() {
      const {
        userContext: mm,
        isUserContextUpdating: Hm
      } = (0, Am.e)(), [Um, Pm] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        if (Hm) return;
        let Um = !0;
        return Pm(null),
          function(mm, Hm) {
            var Um;
            if ((null === (Um = Bm) || void 0 === Um ? void 0 : Um.userContext) === mm && Hm - Bm.requestedAtMs < Dm) return Bm.response;
            const dm = xm.d.makeSocialApiRequest("/social/get-friends-achievements", mm, {}),
              Am = {
                userContext: mm,
                response: dm,
                requestedAtMs: Hm
              };
            return Bm = Am, dm.catch((() => {
              Bm === Am && (Bm = null)
            })), dm
          }(mm, Date.now()).then((mm => {
            Um && null !== mm.achHeld && Pm(mm)
          })).catch((mm => {
            console.error("Failed to load friends' achievements", mm)
          })), () => {
            Um = !1
          }
      }), [Hm, mm]), Um
    }
    let Lm = null;

    function Fm(mm, Hm) {
      if (Lm) return Lm(Hm);
      const Um = {
        achKey: Hm
      };
      return xm.d.makeSocialApiRequest("/social/get-achievement-friends", mm, Um).then((mm => mm.achFriends))
    }
  },
  45330: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      f: () => hm,
      g: () => bm
    });
    var dm = Um(50),
      xm = Um(42873),
      Am = Um(45204),
      Dm = Um(45321),
      Bm = Um(45338),
      Pm = Um(45289),
      Lm = Um(45345);
    const Fm = {
        saveShowcase: Bm.c,
        claim: Dm.c
      },
      hm = {
        achAll: !0
      };

    function bm(mm, Hm) {
      const [Um, Dm] = (0, dm.useState)(null), Bm = (0, dm.useRef)(mm);
      (0, dm.useEffect)((() => {
        Bm.current = mm
      }), [mm]);
      const Fm = (0, Lm.d)(),
        hm = (0, dm.useMemo)((() => {
          var Hm;
          if (null === mm || void 0 === mm || !mm.achView || !mm.achAll) return null;
          const dm = (null === Um || void 0 === Um ? void 0 : Um.over) === mm ? Um : null,
            Dm = null === (Hm = mm.achOwnClaimable) || void 0 === Hm ? void 0 : Hm.filter((mm => !(null !== dm && void 0 !== dm && dm.claimed.includes(mm))));
          let Bm;
          if (Dm && mm.achOwnAll) Bm = function(mm, Hm, Um, dm) {
            var Dm;
            const Bm = {
              ...Hm.achClaims
            };
            for (const xm of Object.keys(Hm.achUnlocks)) Object.hasOwn(Bm, xm) || Um.includes(xm) || (Bm[xm] = 0);
            return (0, Am.d)({
              hasRecord: (null !== (Dm = mm.achView.achXp) && void 0 !== Dm ? Dm : 0) > 0 || Object.keys(Hm.achUnlocks).length > 0,
              releasedScopes: mm.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: Hm.achUnlocks,
              claims: Bm,
              counters: Hm.achCounters,
              showcase: mm.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, xm.i, dm)
          }(mm, mm.achOwnAll, Dm, Fm);
          else {
            const Hm = (0, Pm.e)(mm.achView, mm.achAll, mm.achReleasedScopes);
            Bm = Dm ? function(mm, Hm, Um) {
              const dm = {
                ...mm.claims
              };
              for (const xm of Hm) delete dm[xm];
              const Am = Hm.filter((mm => xm.i.givesClaimAt(mm, Um))),
                Dm = Am.filter((mm => xm.i.isClaimableIn(mm, [])));
              return {
                ...mm,
                hasRecord: mm.xp > 0 || Object.keys(mm.unlocks).length > 0,
                claims: dm,
                unclaimed: Am,
                claimable: Dm
              }
            }(Hm, Dm, Fm) : Hm
          }
          return null !== dm && void 0 !== dm && dm.showcase ? {
            ...Bm,
            showcase: dm.showcase
          } : Bm
        }), [mm, Um, Fm]);
      if (!Hm) return {
        snapshot: hm,
        saveShowcase: null,
        claims: null
      };
      const bm = mm => {
          const Hm = Bm.current;
          Hm && Dm((Um => mm((null === Um || void 0 === Um ? void 0 : Um.over) === Hm ? Um : {
            over: Hm,
            showcase: null,
            claimed: []
          })))
        },
        am = async mm => {
          if (mm.length > 0) {
            const Um = await Hm.claim(mm);
            bm((mm => ({
              ...mm,
              claimed: [...mm.claimed, ...Um]
            })))
          }
        };
      return {
        snapshot: hm,
        saveShowcase: async mm => {
          const Um = await Hm.saveShowcase(mm);
          bm((mm => ({
            ...mm,
            showcase: Um
          })))
        },
        claims: {
          claim: am,
          claimAll: () => {
            var mm;
            return am(null !== (mm = null === hm || void 0 === hm ? void 0 : hm.claimable) && void 0 !== mm ? mm : [])
          }
        }
      }
    }
  },
  45345: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    var dm = Um(50),
      xm = Um(45255),
      Am = Um(5212);

    function Dm() {
      const [mm, Hm] = (0, dm.useState)(Am.L);
      return (0, dm.useEffect)((() => (0, xm.d)((() => {
        Hm((0, Am.L)())
      }))), []), mm
    }
  },
  45354: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(50);

    function xm(mm) {
      let {
        pages: Hm,
        bodyRef: Um,
        innerRef: xm,
        tabsRef: Am,
        mountedCount: Dm,
        lastMounted: Bm,
        placeFocused: Pm
      } = mm;
      const Lm = (0, dm.useRef)(new Map),
        [Fm, hm] = (0, dm.useState)(null),
        bm = (0, dm.useRef)(Fm),
        am = (0, dm.useRef)(0),
        [km, Rm] = (0, dm.useState)(Hm[0]),
        lm = null !== Fm && void 0 !== Fm ? Fm : Hm.includes(km) ? km : Hm[0],
        Im = (0, dm.useRef)(Pm);
      Im.current = Pm;
      const Nm = mm => {
          bm.current = mm, hm(mm)
        },
        sm = mm => {
          var Hm;
          const dm = Um.current,
            xm = Lm.current.get(mm);
          void 0 !== xm && (!0 !== (null === (Hm = Im.current) || void 0 === Hm ? void 0 : Hm.call(Im, xm)) && (null === xm.previousElementSibling ? dm.scrollTop = 0 : xm.scrollIntoView({
            block: "start"
          })), am.current = dm.scrollTop)
        },
        pm = () => {
          null !== bm.current && sm(bm.current)
        },
        Mm = () => {
          const mm = Um.current,
            dm = mm.getBoundingClientRect().top,
            xm = Hm.map((mm => {
              var Hm, Um;
              return (null !== (Hm = null === (Um = Lm.current.get(mm)) || void 0 === Um ? void 0 : Um.getBoundingClientRect().top) && void 0 !== Hm ? Hm : 1 / 0) - dm
            })),
            Am = null === Bm && mm.scrollTop + mm.clientHeight >= mm.scrollHeight - 1;
          Rm(Hm[function(mm, Hm) {
            if (Hm) return mm.length - 1;
            const Um = mm.findLastIndex((mm => mm <= 1));
            return Math.max(0, Um)
          }(xm, Am)])
        },
        Km = () => {
          null !== bm.current && (Nm(null), Mm())
        };
      (0, dm.useLayoutEffect)((() => {
        null === bm.current || Hm.includes(bm.current) || Km()
      })), (0, dm.useLayoutEffect)((() => {
        const mm = bm.current;
        null !== mm && (null === Bm || Hm.indexOf(Bm) < Hm.indexOf(mm)) && sm(mm)
      }), [Dm]), (0, dm.useEffect)((() => {
        const mm = new ResizeObserver(pm);
        return mm.observe(Um.current), mm.observe(xm.current), () => {
          mm.disconnect()
        }
      }), []);
      const Qm = (0, dm.useRef)(new Map);
      return {
        lit: lm,
        held: Fm,
        jumpTo: mm => {
          Nm(mm), sm(mm)
        },
        placeHeld: pm,
        sectionRef: mm => {
          let Hm = Qm.current.get(mm);
          return void 0 === Hm && (Hm = Hm => {
            Hm ? Lm.current.set(mm, Hm) : Lm.current.delete(mm)
          }, Qm.current.set(mm, Hm)), Hm
        },
        scrollerProps: {
          onScroll: () => {
            null === bm.current ? Mm() : Math.abs(Um.current.scrollTop - am.current) > 1 && Km()
          },
          onClick: mm => {
            var Hm;
            null !== (Hm = Am.current) && void 0 !== Hm && Hm.contains(mm.target) || Km()
          },
          onFocus: mm => {
            var Hm;
            const Um = null === bm.current ? null : Lm.current.get(bm.current);
            !Um || Um.contains(mm.target) || null !== (Hm = Am.current) && void 0 !== Hm && Hm.contains(mm.target) || Km()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);