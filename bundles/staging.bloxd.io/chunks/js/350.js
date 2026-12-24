export const id = 350;
export const ids = [350];
export const modules = {
  44484: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Fu
    });
    var ei = Ui(80),
      Ri = Ui(96),
      Wi = Ui(1320),
      mi = Ui.n(Wi),
      li = Ui(4729),
      Gi = Ui(42062),
      Ii = Ui(1470),
      vi = Ui(39098),
      Si = Ui(7335),
      Pi = Ui(44491),
      Di = Ui(44423),
      Zi = Ui(1939),
      Xi = Ui(1815),
      Qi = Ui(1845),
      zi = Ui(44496),
      Yi = Ui(44410),
      di = Ui(424),
      si = Ui(159);
    const Oi = 5;

    function ti(ii, ui) {
      return null !== ui && ii.achName.toLowerCase() === ui.toLowerCase()
    }
    var Ti = Ui(5855),
      qi = Ui(5197),
      gi = Ui(1397),
      ri = Ui(2209),
      ki = Ui(44505),
      ji = Ui(1366);

    function ni(ii) {
      let {
        friends: ui,
        achievementKey: Ui,
        companion: Ri
      } = ii;
      const {
        t: Wi,
        selectedLanguage: li
      } = (0, Ii.H)(), {
        userContext: Gi
      } = (0, gi.d)(), [vi, Si] = (0, ei.useState)(null), [Pi, Di] = (0, ei.useState)(null), Zi = (0, ei.useRef)(!0);
      (0, ei.useEffect)((() => (Zi.current = !0, () => {
        Zi.current = !1
      })), []);
      const Xi = function(ii, ui, Ui) {
        const ei = (0, si.e)(ii.achHeld, ui);
        if (!ei) return null;
        const Ri = ei.achNamed.map((ui => ii.achFriends[ui]));
        null !== ei.achWith && (Ri.push(ii.achFriends[ei.achWith]), Ri.sort(((ii, ui) => ii.achName.localeCompare(ui.achName))));
        const Wi = ii => ti(ii, Ui),
          mi = Ri.some(Wi),
          li = mi ? ei.achCount - 1 : ei.achCount;
        return 0 === li ? null : {
          count: li,
          named: Ri.filter((ii => !Wi(ii))).slice(0, Oi),
          others: mi
        }
      }(ui, Ui, Ri);
      if (!Xi) return null;
      const zi = (null === vi || void 0 === vi ? void 0 : vi.key) === Ui ? function(ii, ui) {
          return ii.filter((ii => !ti(ii, ui)))
        }(vi.friends, Ri) : null,
        Yi = zi && zi.length > 0 ? zi : null,
        di = null !== Yi && void 0 !== Yi ? Yi : Xi.named,
        Ti = Yi ? 0 : Xi.count - Xi.named.length,
        qi = Yi ? Yi.length : Xi.count;
      return (0, ji.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, ji.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, ji.jsx)(Qi.e, {
            name: "user-group"
          }), Vi(Wi, qi.toLocaleString(li.code), 1 === qi, Xi.others)]
        }), di.length > 0 && (0, ji.jsxs)("span", {
          className: mi()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Yi
          }),
          children: [di.map((ii => (0, ji.jsx)(Hi, {
            friend: ii
          }, ii.achName))), Ti > 0 && (0, ji.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Pi === Ui,
            onClick: () => {
              if (Pi === Ui) return;
              const ii = Ui;
              Di(ii), (0, ki.b)(Gi, ii).then((ui => {
                Zi.current && ui && ui.length > 0 && Si({
                  key: ii,
                  friends: ui
                })
              })).catch((ii => {
                console.error("Failed to load an achievement's friends", ii), Zi.current && ri.h.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Zi.current && Di((ui => ui === ii ? null : ui))
              }))
            },
            children: Wi("achievements:friendsMore", {
              count: Ti.toLocaleString(li.code)
            })
          })]
        })]
      })
    }

    function Vi(ii, ui, Ui, ei) {
      return ei ? Ui ? ii("achievements:otherFriendsHaveOne") : ii("achievements:otherFriendsHaveMany", {
        count: ui
      }) : Ui ? ii("achievements:friendsHaveOne") : ii("achievements:friendsHaveMany", {
        count: ui
      })
    }

    function Hi(ii) {
      let {
        friend: ui
      } = ii;
      const Ui = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => () => {
        qi.c.release(Ui)
      }), []), (0, ji.jsx)("button", {
        ref: Ui,
        type: "button",
        className: "AchievementFriendName",
        [qi.g]: !0,
        onClick: () => {
          const ii = (0, Ti.e)(ui.achName);
          qi.c.toggle(Ui, {
            playerSocialPreview: null !== ii && void 0 !== ii ? ii : Ei(ui),
            isFriend: !0,
            showLocation: void 0 !== ii,
            anchor: Ui.current
          })
        },
        children: ui.achName
      })
    }

    function Ei(ii) {
      return {
        isError: !1,
        name: ii.achName,
        urlId: ii.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: di.d,
        location: {
          status: "offline"
        }
      }
    }
    var fi = Ui(42034),
      Ni = Ui(44418),
      yi = Ui(44472),
      Ki = Ui(44399),
      ci = Ui(44433),
      oi = Ui(42056),
      Fi = Ui(1557);

    function xi(ii) {
      let {
        badge: ui,
        snapshot: Ui,
        context: Ri,
        shownKey: Wi,
        onShowTier: li,
        onClose: Gi,
        nowMs: vi
      } = ii;
      const {
        t: Pi,
        selectedLanguage: Xi
      } = (0, Ii.H)(), di = (0, Di.B)(ui, Wi), si = (0, Di.y)(ui, di), Oi = null === di.unlockedAt, ti = (0, oi.n)(Pi, di), Ti = Oi ? di : ui.next, qi = null === Ti || null === Ti.countsIn || Ti.hidden ? null : (0, oi.j)(Pi, Ti.countsIn, Ti.scope, Ti.countsInMaxPerMinute), gi = Ri.rarities.get(di.key), ri = Oi || di.toClaim ? (0, oi.S)(Pi, Xi.code, di.xp) : null, ki = (0, Ni.g)(Pi, Xi.code, di, vi), Vi = (0, ei.useRef)(null), Hi = (0, ei.useRef)(null), {
        after: Ei
      } = (0, Si.e)(Vi, "y", di.key), yi = (0, ei.useRef)(!0);
      return (0, ei.useEffect)((() => {
        var ii;
        null === Wi || yi.current || (null === (ii = Hi.current) || void 0 === ii || ii.focus());
        yi.current = !1
      }), [Wi]), (0, ji.jsxs)(Fi.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: Vi,
        className: mi()("AchievementCabinetDetail", (0, Yi.g)(di.difficulty), {
          MoreBelow: Ei
        }),
        children: [(0, ji.jsx)(Zi.N, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Pi("notifications:close"),
          onClick: Gi,
          children: (0, ji.jsx)(Qi.e, {
            name: "xmark"
          })
        }), (0, ji.jsxs)("div", {
          ref: Hi,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, ji.jsx)(fi.c, {
            className: "AchievementCabinetDetailIcon",
            scope: di.scope,
            id: di.id,
            locked: Oi,
            hidden: di.hidden
          }), (0, ji.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, ji.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, oi.I)(Pi, di)
            }), (0, ji.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, ji.jsx)("span", {
                children: (0, oi.B)(Pi, di.scope)
              }), di.tier && (0, ji.jsx)("span", {
                children: (0, oi.F)(Pi, di.tier)
              }), (0, ji.jsx)(Yi.e, {
                difficulty: di.difficulty
              }), null !== ri && (0, ji.jsx)("span", {
                children: ri
              }), di.toClaim && (0, ji.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Pi("achievements:toClaimTag")
              }), null !== ki && (0, ji.jsx)("span", {
                children: ki
              })]
            })]
          })]
        }), (ti || null !== qi) && (0, ji.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [ti, null !== qi && (0, ji.jsx)(Mi, {
            text: qi
          })]
        }), (0, ji.jsx)(ai, {
          view: di
        }), gi && (0, ji.jsx)(ci.c, {
          rarity: gi
        }), null !== di.companion && (0, ji.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, ji.jsx)(Qi.e, {
            name: "user-group"
          }), Pi("achievements:earnedWith", {
            name: di.companion
          })]
        }), Ri.friends && (0, ji.jsx)(ni, {
          friends: Ri.friends,
          achievementKey: di.key,
          companion: di.companion
        }), (Ri.claims || Ri.saveShowcase) && (0, ji.jsxs)("div", {
          className: mi()("AchievementCabinetDetailActions", {
            Hidden: Oi
          }),
          children: [Ri.claims && (0, ji.jsx)(zi.e, {
            badge: ui,
            claims: Ri.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== ui.face.unlockedAt && Ri.saveShowcase && (0, ji.jsx)(bi, {
            badge: ui,
            snapshot: Ui,
            save: Ri.saveShowcase
          })]
        }), si.length > 0 && (0, ji.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: si.map((ii => (0, ji.jsx)("li", {
            children: (0, ji.jsx)(Ai, {
              view: ii,
              next: ii === ui.next,
              onPick: () => {
                li(ii.key)
              }
            })
          }, ii.key)))
        })]
      })
    }

    function ai(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, Ii.H)();
      return null !== ui.unlockedAt ? (0, ji.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: ui.undated ? Ui("achievements:earned") : Ui("achievements:unlockedOn", {
          date: (0, oi.e)(ei.code, ui.unlockedAt)
        })
      }) : ui.hidden ? (0, ji.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Ui("achievements:secretProgress")
      }) : ui.progress && (0, ji.jsx)(Ki.d, {
        value: ui.progress.value,
        target: ui.progress.target
      })
    }

    function Ai(ii) {
      let {
        view: ui,
        next: Ui,
        onPick: ei
      } = ii;
      const {
        t: Ri,
        selectedLanguage: Wi
      } = (0, Ii.H)(), li = null === ui.unlockedAt, Gi = li ? (0, oi.S)(Ri, Wi.code, ui.xp) : ui.undated ? Ri("achievements:earned") : (0, oi.e)(Wi.code, ui.unlockedAt);
      return (0, ji.jsxs)("button", {
        type: "button",
        className: mi()("AchievementCabinetTier", (0, Yi.g)(ui.difficulty), {
          Locked: li,
          Next: Ui
        }),
        onClick: ei,
        children: [(0, ji.jsx)(fi.c, {
          scope: ui.scope,
          id: ui.id,
          locked: li,
          hidden: ui.hidden,
          lockBadge: !1
        }), (0, ji.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, ji.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, ji.jsx)("span", {
              children: (0, oi.I)(Ri, ui)
            }), (0, ji.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, ji.jsx)(Yi.e, {
                difficulty: ui.difficulty
              }), null !== Gi && (0, ji.jsxs)("span", {
                children: [Gi, ui.toClaim && (0, ji.jsxs)(ji.Fragment, {
                  children: [" \xb7 ", (0, ji.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Ri("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, ji.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, oi.n)(Ri, ui)
          }), Ui && (0, ji.jsx)(ai, {
            view: ui
          })]
        })]
      })
    }

    function Mi(ii) {
      let {
        text: ui
      } = ii;
      return (0, ji.jsx)(Xi.i, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, ji.jsx)("div", {
          className: "CircleInfoTooltip",
          children: ui
        }),
        children: (0, ji.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": ui,
          children: (0, ji.jsx)(Qi.e, {
            name: "circle-question"
          })
        })
      })
    }

    function bi(ii) {
      let {
        badge: ui,
        snapshot: Ui,
        save: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Ii.H)(), [mi, li] = (0, ei.useState)(!1), vi = (0, yi.e)(), [Si, Pi] = (0, ei.useState)(null), zi = ii => (0, Di.d)(ui, ii), Yi = Ui.showcase.some(zi), di = !Yi && Ui.showcase.length >= Gi.e;
      return (0, ji.jsxs)(ji.Fragment, {
        children: [(0, ji.jsx)(Xi.i, {
          tooltipInner: Wi("achievements:showcaseFull"),
          hideTooltip: !di,
          children: (0, ji.jsxs)(Zi.U, {
            className: "AchievementCabinetDetailAction",
            active: Yi,
            disabled: di || mi || vi,
            onClick: () => {
              const ii = ui.face.key;
              li(!0), Pi(null), Ri(Yi ? Ui.showcase.filter((ii => !zi(ii))) : [...Ui.showcase, ii]).catch((ui => {
                console.warn("Couldn't save the achievement showcase", ui), Pi(ii)
              })).finally((() => {
                li(!1)
              }))
            },
            children: [(0, ji.jsx)(Qi.e, {
              name: "star"
            }), Wi(Yi ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Si === ui.face.key && (0, ji.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Wi("achievements:showcaseFailed")
        })]
      })
    }
    var Ji = Ui(171);
    const wi = (0, ei.memo)((function(ii) {
      let {
        badge: ui,
        rarities: Ui,
        picked: ei,
        onPick: Ri,
        dragProps: Wi,
        endsIn: li = null,
        caption: Gi = null
      } = ii;
      const {
        t: vi,
        selectedLanguage: Si
      } = (0, Ii.H)(), {
        face: Pi
      } = ui, Zi = ui.tiers.length > 1, Xi = Ui.get(Pi.key), Qi = (0, Di.l)(ui), zi = null !== Qi, Yi = [(0, oi.I)(vi, Pi), ...Xi ? [(0, oi.z)(vi, Si.code, Xi)] : [], ...zi ? [vi("achievements:toClaimTag")] : [], ...li ? [(0, oi.s)(vi, Si.code, li)] : [], ...null !== Gi ? [Gi] : []].join(" \xb7 ");
      return (0, ji.jsxs)("button", {
        ...Wi,
        type: "button",
        className: mi()("AchievementCabinetBadge", {
          Picked: ei,
          ToClaim: zi
        }),
        "aria-pressed": ei,
        title: Yi,
        onClick: ii => {
          Ri(ui.key, ii.currentTarget)
        },
        children: [(0, ji.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, ji.jsx)(fi.c, {
            scope: Pi.scope,
            id: Pi.id,
            locked: null === Pi.unlockedAt,
            hidden: Pi.hidden,
            lockBadge: !1
          }), Qi && (0, ji.jsx)("span", {
            className: mi()("AchievementCabinetBadgeClaim", {
              Here: Qi.here
            })
          }), li && (0, ji.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, oi.G)(vi, Si.code, li)
          }), Zi && (0, ji.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: ui.tiers.map((ii => (0, ji.jsx)("span", {
              className: mi()("AchievementCabinetBadgeTier", {
                Earned: null !== ii.unlockedAt,
                ToClaim: ii.toClaim
              })
            }, ii.key)))
          })]
        }), null !== Gi && (0, ji.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Gi
        })]
      })
    }), Bi);

    function Bi(ii, ui) {
      let {
        endsIn: Ui = null,
        ...ei
      } = ii, {
        endsIn: Ri = null,
        ...Wi
      } = ui;
      return (0, Ji.nd)(ei, Wi) && (0, Ji.nd)(Ui, Ri)
    }
    var Li = Ui(44425);

    function Ci(ii) {
      let {
        snapshot: ui,
        set: Ui,
        badges: ei,
        summary: Ri,
        retiresAtMs: Wi,
        nowMs: li,
        rarities: Gi,
        picked: vi,
        onPick: Si,
        dragProps: Pi,
        sectionRef: Di
      } = ii;
      const {
        t: Zi,
        selectedLanguage: Xi
      } = (0, Ii.H)(), zi = Xi.code, Yi = (0, Li.x)(ui, Ui.scope), di = null === Wi || Ri.mastered ? null : (0, Ni.c)(Wi, li), si = Zi("achievements:toClaim", {
        count: Ri.toClaim.toLocaleString(zi)
      });
      return (0, ji.jsxs)("section", {
        ref: Di,
        className: "AchievementCabinetShelf",
        children: [(0, ji.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Ri.mastered && (0, ji.jsx)(Qi.e, {
            name: "crown"
          }), (0, ji.jsx)("span", {
            children: (0, oi.B)(Zi, Ui.scope)
          }), Yi > 0 && (0, ji.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Yi ? Zi("achievements:secretsEarnedOne") : Zi("achievements:secretsEarnedMany", {
              count: Yi.toLocaleString(zi)
            })
          }), di && (0, ji.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, oi.s)(Zi, zi, di)
          }), (0, ji.jsx)("span", {
            className: mi()("AchievementCabinetShelfCount", {
              Mastered: Ri.mastered
            }),
            children: Zi("achievements:unlockedCount", {
              unlocked: Ri.unlocked,
              total: Ri.total
            })
          }), Ri.toClaim > 0 && (0, ji.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: si,
            "aria-label": si,
            children: Ri.toClaim.toLocaleString(zi)
          })]
        }), (0, ji.jsx)(Fi.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: ei.map((ii => {
            const ui = (0, Ni.d)(ii, li);
            return (0, ji.jsx)(wi, {
              badge: ii,
              rarities: Gi,
              picked: ii === vi,
              onPick: Si,
              dragProps: Pi(ii),
              endsIn: null === ui || ui === Wi ? null : (0, Ni.c)(ui, li)
            }, ii.key)
          }))
        })]
      })
    }

    function iu(ii) {
      let {
        groups: ui,
        rarities: Ui,
        picked: ei,
        onPick: Ri,
        dragProps: Wi
      } = ii;
      const {
        t: mi,
        selectedLanguage: li
      } = (0, Ii.H)();
      return (0, ji.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, ji.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, ji.jsx)("span", {
            children: mi("achievements:limitedTime")
          })
        }), ui.map((ii => {
          var ui;
          let {
            set: Gi,
            badges: Ii
          } = ii;
          return (0, ji.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Gi && (0, ji.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, oi.B)(mi, Gi.scope)
            }), (0, ji.jsx)(Fi.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Ii.map((ii => {
                const ui = (0, Ni.k)(ii.face.definition);
                return (0, ji.jsx)(wi, {
                  badge: ii,
                  rarities: Ui,
                  picked: ii === ei,
                  onPick: Ri,
                  dragProps: Wi(ii),
                  caption: null === ui ? null : (0, oi.g)(li.code, ui)
                }, ii.key)
              }))
            })]
          }, null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.scope) && void 0 !== ui ? ui : "")
        }))]
      })
    }
    var uu = Ui(44513),
      Uu = Ui(39107);

    function eu(ii) {
      let {
        tabs: ui,
        onPick: Ui
      } = ii;
      const Ri = (0, ei.useRef)(null),
        Wi = ui.map((ii => ii.value)).join(),
        {
          before: li,
          after: Gi
        } = (0, Si.e)(Ri, "x", Wi),
        Ii = (ii, ui) => {
          const Ui = Ri.current,
            ei = ii * Ui.clientWidth * .75,
            Wi = (0, Si.d)(Ui, "x", Ui.scrollLeft + ei),
            mi = ii < 0 ? Ui.firstElementChild : Ui.lastElementChild;
          (ii < 0 ? !Wi.before : !Wi.after) && mi instanceof HTMLElement && document.activeElement === ui && ui.matches(":focus-visible") && mi.focus({
            preventScroll: !0
          }), Ui.scrollBy({
            left: ei,
            behavior: "smooth"
          })
        };
      return (0, ji.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [li && (0, ji.jsx)(Ru, {
          direction: -1,
          onClick: Ii
        }), (0, ji.jsx)("div", {
          ref: Ri,
          className: mi()("AchievementSetPicker", {
            FadeBefore: li,
            FadeAfter: Gi
          }),
          children: ui.map((ii => (0, ji.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: Zi.$,
            onClick: () => {
              Ui(ii.value)
            },
            children: [(0, ji.jsx)(Uu.b, {
              icon: ii.icon
            }), ii.label]
          }, ii.value)))
        }), Gi && (0, ji.jsx)(Ru, {
          direction: 1,
          onClick: Ii
        })]
      })
    }

    function Ru(ii) {
      let {
        direction: ui,
        onClick: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)();
      return (0, ji.jsx)("button", {
        type: "button",
        className: mi()("AchievementSetPickerArrow", ui < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": ei(ui < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ii => {
          Ui(ui, ii.currentTarget)
        },
        children: (0, ji.jsx)(Qi.e, {
          name: ui < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Wu = Ui(44517);
    const mu = "Held";

    function lu(ii) {
      return ii.classList.contains(mu)
    }

    function Gu(ii) {
      ii.classList.remove(mu), ii.style.flexBasis = ""
    }

    function Iu(ii, ui, Ui) {
      const ei = function(ii, ui, Ui) {
        const ei = ii.scrollHeight - ui.offsetHeight - Ui;
        return ii.scrollTop + ii.clientHeight - ei
      }(ii, ui, Ui);
      return ei <= 0 ? null : Math.max(0, Math.ceil(ei - Ui))
    }

    function vu(ii, ui) {
      null !== ui ? (ii.classList.add(mu), ii.style.flexBasis = `${ui}px`) : Gu(ii)
    }

    function Su(ii, ui, Ui) {
      if (!lu(ui)) return;
      const ei = Iu(ii, ui, Ui);
      (null === ei || ei < ui.offsetHeight) && vu(ui, ei)
    }

    function Pu(ii, ui, Ui) {
      const Ri = (0, ei.useRef)(null),
        Wi = (0, ei.useCallback)((() => parseFloat(getComputedStyle(ui.current).rowGap) || 0), [ui]),
        mi = (0, ei.useCallback)((() => {
          var ui, Ui, ei;
          ui = ii.current, Ui = Ri.current, ei = Wi(), Ui.offsetHeight > 0 && vu(Ui, Iu(ui, Ui, ei))
        }), [ii, Wi]),
        li = (0, ei.useCallback)((() => {
          Gu(Ri.current)
        }), []),
        Gi = (0, ei.useCallback)((() => {
          lu(Ri.current) && Su(ii.current, Ri.current, Wi())
        }), [ii, Wi]);
      return (0, ei.useEffect)((() => {
        const ei = ii.current,
          mi = ui.current;
        if (null === ei || null === mi) return;
        let li = 0;
        const Gi = new ResizeObserver((() => {
          cancelAnimationFrame(li), li = requestAnimationFrame((() => {
            const ii = Ri.current;
            null !== ii && lu(ii) && (window.matchMedia(Ui).matches ? Su(ei, ii, Wi()) : Gu(ii))
          }))
        }));
        return Gi.observe(ei), Gi.observe(mi), () => {
          Gi.disconnect(), cancelAnimationFrame(li)
        }
      }), [ii, ui, Ui, Wi]), {
        spaceRef: Ri,
        closing: mi,
        release: li,
        onShelvesScroll: Gi
      }
    }

    function Du(ii, ui, Ui) {
      const ei = [...ii];
      return Ui < ei.length ? [ei[ui], ei[Ui]] = [ei[Ui], ei[ui]] : ei.push(...ei.splice(ui, 1)), ei
    }

    function Zu(ii, ui, Ui) {
      let ei;
      if ("shelf" === ui.from) {
        if (null === ui.badge.face.unlockedAt || "off" === Ui) return null;
        ei = function(ii, ui, Ui) {
          const ei = ii.findIndex((ii => (0, Di.d)(ui, ii))),
            Ri = [...ii];
          return -1 !== ei ? (Ri[ei] = ui.face.key, Du(Ri, ei, Ui)) : (Ui < Ri.length ? Ri[Ui] = ui.face.key : Ri.push(ui.face.key), Ri)
        }(ii, ui.badge, Ui)
      } else {
        if (ui.index < 0 || ui.index >= ii.length) return null;
        const {
          index: Ri
        } = ui;
        ei = "off" === Ui ? ii.filter(((ii, ui) => ui !== Ri)) : Du(ii, Ri, Ui)
      }
      return ei.length === ii.length && ei.every(((ui, Ui) => ui === ii[Ui])) || ei.length > Gi.e ? null : ei
    }
    const Xu = 400,
      Qu = 8,
      zu = 24,
      Yu = 48,
      du = .84,
      su = 50,
      Ou = "data-achievement-drop",
      tu = {
        phase: "idle"
      },
      Tu = {
        type: "none"
      };

    function qu(ii, ui) {
      return {
        state: ii,
        effect: ui
      }
    }

    function hu(ii) {
      return qu(tu, "dragging" === ii.phase ? {
        type: "cancel"
      } : "pending" === ii.phase ? {
        type: "release"
      } : Tu)
    }

    function gu(ii, ui, Ui) {
      return Math.hypot(ui - ii.startX, Ui - ii.startY) > Qu
    }

    function ru(ii) {
      return String(ii)
    }
    var ku = Ui(13405);
    const ju = 600,
      nu = 150;

    function Vu(ii, ui) {
      var Ui, ei, Ri;
      return "off" === (Ri = null === (Ui = document.elementFromPoint(ii, ui)) || void 0 === Ui || null === (ei = Ui.closest(`[${Ou}]`)) || void 0 === ei ? void 0 : ei.getAttribute(Ou)) || "row" === Ri ? Ri : null !== Ri && void 0 !== Ri && /^\d+$/.test(Ri) ? Number(Ri) : null
    }

    function Hu(ii) {
      const ui = new AbortController;
      window.addEventListener("click", (Ui => {
        Ui.target instanceof Node && ii.contains(Ui.target) && (Ui.preventDefault(), Ui.stopPropagation()), ui.abort()
      }), {
        capture: !0,
        signal: ui.signal
      }), setTimeout((() => {
        ui.abort()
      }), ju)
    }

    function Eu(ii, ui, Ui, ei, Ri, Wi, mi) {
      let li, Gi = tu,
        Ii = 0,
        vi = 0,
        Si = null,
        Pi = {
          x: ii.clientX,
          y: ii.clientY
        },
        Di = !1,
        Zi = !1;
      const Xi = new AbortController,
        Qi = ii.target instanceof Node && ii.target !== ui ? ii.target : null;
      null === Qi || void 0 === Qi || Qi.addEventListener("touchmove", Ri, {
        passive: !1,
        signal: Xi.signal
      });
      const zi = () => {
          if (null === Si) return null;
          const ii = (ui = Pi.x, Ui = Pi.y, ei = Si.height, {
            x: ui,
            y: Ui - zu - ei / 2
          });
          var ui, Ui, ei;
          Si.moveTo(ii.x, ii.y);
          const Ri = Vu(ii.x, ii.y);
          return Zi = "number" === typeof Ri || "row" === Ri, "row" === Ri ? null : Ri
        },
        Yi = (ii, ui) => {
          Pi = {
            x: ii,
            y: ui
          }, Wi().over(Ui, zi())
        },
        di = ii => {
          const ui = ii - vi;
          if (vi = ii, Ii = requestAnimationFrame(di), null === ei || !Di || Zi) return;
          const Ui = ei.getBoundingClientRect(),
            Ri = ei.scrollTop;
          ei.scrollTop += function(ii, ui, Ui, ei) {
            const Ri = Math.min(Yu, (Ui - ui) / 3);
            if (Ri <= 0) return 0;
            const Wi = ii < ui + Ri ? -(ui + Ri - ii) : ii > Ui - Ri ? ii - (Ui - Ri) : 0;
            if (0 === Wi) return 0;
            const mi = Math.ceil(du * Math.min(ei, su) * Math.min(1, Math.abs(Wi) / Ri));
            return Math.sign(Wi) * mi
          }(Pi.y, Ui.top, Ui.bottom, ui), ei.scrollTop !== Ri && Yi(Pi.x, Pi.y)
        },
        si = ii => {
          var Ui;
          clearTimeout(li), cancelAnimationFrame(Ii), Xi.abort(), null === (Ui = Si) || void 0 === Ui || Ui.remove(), Si = null, ii && Hu(ui), mi()
        },
        Oi = ii => {
          switch (ii.type) {
            case "none":
              return;
            case "wait":
              return void(li = setTimeout((() => {
                ti({
                  type: "hold"
                })
              }), Xu));
            case "release":
              return void si(!1);
            case "pickUp":
              return ku.h.play("badgePickedUp"), Si = function(ii) {
                var ui, Ui;
                const ei = null !== (ui = ii.querySelector(".AchievementIcon")) && void 0 !== ui ? ui : ii,
                  Ri = document.createElement("div");
                Ri.className = "AchievementShowcaseTouchDragBadge", Ri.style.fontSize = getComputedStyle(ii).fontSize, Ri.append(ei.cloneNode(!0)), (null !== (Ui = ii.closest(".AchievementCabinetView")) && void 0 !== Ui ? Ui : document.body).append(Ri);
                const Wi = Ri.getBoundingClientRect();
                return {
                  height: Wi.height,
                  moveTo: (ii, ui) => {
                    Ri.style.transform = `translate(${ii-Wi.left-Wi.width/2}px, ${ui-Wi.top-Wi.height/2}px)`
                  },
                  remove: () => {
                    Ri.remove()
                  }
                }
              }(ui), Wi().pickUp(Ui), Yi(ii.x, ii.y), void(Ii = requestAnimationFrame((ii => {
                vi = ii, di(ii)
              })));
            case "drag":
              return Di = ii.moved, void Yi(ii.x, ii.y);
            case "drop": {
              Pi = {
                x: ii.x,
                y: ii.y
              };
              const ui = zi();
              return si(!0), void Wi().drop(Ui, ui)
            }
            case "cancel":
              return si(!0), void Wi().cancel();
            case "tap":
              return si(!1), Wi().cancel(), ui.click(), void Hu(ui)
          }
        },
        ti = ii => {
          const ui = function(ii, ui) {
            switch (ui.type) {
              case "press": {
                if ("idle" !== ii.phase) return qu(ii, Tu);
                const {
                  pointerId: Ui,
                  x: ei,
                  y: Ri
                } = ui;
                return qu({
                  phase: "pending",
                  pointerId: Ui,
                  startX: ei,
                  startY: Ri,
                  x: ei,
                  y: Ri
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ii.phase || ui.pointerId === ii.pointerId ? qu(ii, Tu) : hu(ii);
              case "move": {
                if ("idle" === ii.phase || ui.pointerId !== ii.pointerId) return qu(ii, Tu);
                const {
                  x: Ui,
                  y: ei
                } = ui;
                if ("pending" === ii.phase) return gu(ii, Ui, ei) ? hu(ii) : qu({
                  ...ii,
                  x: Ui,
                  y: ei
                }, Tu);
                const Ri = ii.moved || gu(ii, Ui, ei);
                return qu({
                  ...ii,
                  moved: Ri
                }, {
                  type: "drag",
                  x: Ui,
                  y: ei,
                  moved: Ri
                })
              }
              case "hold":
                return "pending" !== ii.phase ? qu(ii, Tu) : qu({
                  phase: "dragging",
                  pointerId: ii.pointerId,
                  startX: ii.startX,
                  startY: ii.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: ii.x,
                  y: ii.y
                });
              case "up":
                return "idle" === ii.phase || ui.pointerId !== ii.pointerId ? qu(ii, Tu) : "pending" === ii.phase ? qu(tu, {
                  type: "release"
                }) : qu(tu, ii.moved || gu(ii, ui.x, ui.y) ? {
                  type: "drop",
                  x: ui.x,
                  y: ui.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ii.phase || void 0 !== ui.pointerId && ui.pointerId !== ii.pointerId ? qu(ii, Tu) : hu(ii)
            }
          }(Gi, ii);
          Gi = ui.state, Oi(ui.effect)
        },
        {
          signal: Ti
        } = Xi;
      return window.addEventListener("pointerdown", (ii => {
        ti({
          type: "pointerDown",
          pointerId: ii.pointerId
        })
      }), {
        capture: !0,
        signal: Ti
      }), window.addEventListener("pointermove", (ii => {
        ti({
          type: "move",
          pointerId: ii.pointerId,
          x: ii.clientX,
          y: ii.clientY
        })
      }), {
        signal: Ti
      }), window.addEventListener("pointerup", (ii => {
        ti({
          type: "up",
          pointerId: ii.pointerId,
          x: ii.clientX,
          y: ii.clientY
        })
      }), {
        signal: Ti
      }), window.addEventListener("pointercancel", (ii => {
        ti({
          type: "cancel",
          pointerId: ii.pointerId
        })
      }), {
        signal: Ti
      }), window.addEventListener("contextmenu", (ii => {
        ii.preventDefault()
      }), {
        capture: !0,
        signal: Ti
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && ti({
          type: "cancel"
        })
      }), {
        signal: Ti
      }), window.addEventListener("blur", (() => {
        ti({
          type: "cancel"
        })
      }), {
        signal: Ti
      }), ti({
        type: "press",
        pointerId: ii.pointerId,
        x: ii.clientX,
        y: ii.clientY
      }), {
        dispatch: ti,
        dragging: () => "dragging" === Gi.phase
      }
    }

    function fu(ii, ui, Ui) {
      const [Ri, Wi] = (0, ei.useState)(null), [mi, li] = (0, ei.useState)(null), [Gi, Ii] = (0, ei.useState)((() => window.matchMedia("(pointer: fine)").matches)), vi = (0, ei.useRef)(void 0), Si = (0, ei.useCallback)((() => {
        clearTimeout(vi.current), Wi(null), li(null)
      }), []), Pi = function(ii, ui) {
        const Ui = (0, ei.useRef)(ui);
        Ui.current = ui;
        const Ri = (0, ei.useRef)(null),
          Wi = (0, ei.useCallback)((() => {
            var ii;
            null === (ii = Ri.current) || void 0 === ii || ii.dispatch({
              type: "cancel"
            })
          }), []);
        (0, ei.useEffect)((() => Wi), [Wi]);
        const mi = (0, ei.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, ei.useEffect)((() => {
          const ui = ii.current;
          if (null === ui) return;
          const Ui = new AbortController,
            {
              signal: ei
            } = Ui;
          return ui.addEventListener("scroll", (() => {
            mi.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: ei
          }), ui.addEventListener("pointercancel", (() => {
            mi.current.swiped = !0
          }), {
            signal: ei
          }), window.addEventListener("pointerup", (() => {
            mi.current.swiped = !1
          }), {
            signal: ei
          }), () => {
            Ui.abort()
          }
        }), [ii]);
        const li = (0, ei.useCallback)((ii => {
            var ui;
            null !== (ui = Ri.current) && void 0 !== ui && ui.dragging() && ii.cancelable && ii.preventDefault()
          }), []),
          Gi = (0, ei.useCallback)((ii => {
            null === ii || void 0 === ii || ii.addEventListener("touchmove", li, {
              passive: !1
            })
          }), [li]);
        return {
          press: (0, ei.useCallback)(((ui, ei, Wi) => {
            if (!ui.isPrimary || null !== Ri.current) return;
            if (mi.current.swiped && performance.now() - mi.current.lastScrollAt < nu) return;
            const Gi = Eu(ui, ei, Wi, ii.current, li, (() => Ui.current), (() => {
              Ri.current === Gi && (Ri.current = null)
            }));
            Ri.current = Gi
          }), [ii, li]),
          cancel: Wi,
          scrollBlocker: Gi
        }
      }(Ui, {
        pickUp: Wi,
        over: (ui, Ui) => {
          li(null !== Ui && null !== Zu(ii, ui, Ui) ? Ui : null)
        },
        drop: (Ui, ei) => {
          const Ri = null === ei ? null : Zu(ii, Ui, ei);
          Si(), null !== Ri && (null === ui || void 0 === ui || ui(Ri))
        },
        cancel: Si
      }), Di = ii.join("\n"), {
        cancel: Zi
      } = Pi;
      (0, ei.useEffect)((() => {
        Zi(), clearTimeout(vi.current), Wi(null), li(null)
      }), [Di, Zi]);
      const Xi = ui => null === Ri ? null : Zu(ii, Ri, ui),
        Qi = ii => ({
          [Ou]: ru(ii),
          onDragOver: ui => {
            ui.currentTarget.contains(ui.target) && (ui.stopPropagation(), null !== Xi(ii) ? (ui.preventDefault(), ui.dataTransfer.dropEffect = "move", li(ii)) : li(null))
          },
          onDragLeave: ui => {
            (function(ii) {
              const {
                relatedTarget: ui,
                currentTarget: Ui,
                clientX: ei,
                clientY: Ri
              } = ii;
              if (ui instanceof Node) return !Ui.contains(ui);
              const Wi = Ui.getBoundingClientRect();
              return ei < Wi.left || ei >= Wi.right || Ri < Wi.top || Ri >= Wi.bottom
            })(ui) && li((ui => ui === ii ? null : ui))
          },
          onDrop: Ui => {
            Ui.preventDefault(), Ui.stopPropagation();
            const ei = Xi(ii);
            Si(), null !== ei && (null === ui || void 0 === ui || ui(ei))
          }
        }),
        {
          press: zi,
          scrollBlocker: Yi
        } = Pi,
        di = (0, ei.useCallback)((ii => ({
          ref: Yi,
          draggable: Gi,
          onPointerDown: ui => {
            Ii("mouse" === ui.pointerType), "mouse" !== ui.pointerType && zi(ui.nativeEvent, ui.currentTarget, ii)
          },
          onDragStart: ui => {
            ! function(ii) {
              ii.dataTransfer.effectAllowed = "move", ii.dataTransfer.setData("text/plain", "")
            }(ui), clearTimeout(vi.current), vi.current = setTimeout((() => {
              Wi(ii)
            }))
          },
          onDragEnd: Si
        })), [Yi, Gi, zi, Si]),
        si = (0, ei.useMemo)((() => {
          const ii = new WeakMap;
          return ui => {
            let Ui = ii.get(ui);
            return void 0 === Ui && (Ui = di({
              from: "shelf",
              badge: ui
            }), ii.set(ui, Ui)), Ui
          }
        }), [di]);
      return {
        shelfBadge: ii => null !== ui && null !== ii.face.unlockedAt ? si(ii) : void 0,
        slot: (ii, Ui) => ({
          props: null === ui ? {} : {
            ...Ui ? di({
              from: "showcase",
              index: ii
            }) : {},
            ...Qi(ii)
          },
          dragged: "showcase" === (null === Ri || void 0 === Ri ? void 0 : Ri.from) && Ri.index === ii,
          target: null !== Xi(ii),
          over: mi === ii
        }),
        row: () => null === ui ? {} : {
          [Ou]: ru("row"),
          onDragOver: ii => {
            ii.stopPropagation(), li(null)
          },
          onDrop: ii => {
            ii.stopPropagation()
          }
        },
        off: () => null === ui ? {} : Qi("off")
      }
    }
    const Nu = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      yu = .6,
      Ku = 120,
      cu = "creatorGames";

    function ou(ii, ui) {
      return ui.offsetHeight + (parseFloat(getComputedStyle(ii).rowGap) || 0)
    }

    function Fu(ii) {
      let {
        snapshot: ui,
        context: Ui,
        openOnKey: Wi = null,
        tabsInMenuBar: Zi
      } = ii;
      const {
        t: Xi
      } = (0, Ii.H)(), [Qi, zi] = (0, ei.useState)(null), Yi = (0, ei.useRef)(null), di = (0, ei.useRef)(null), si = (0, ei.useRef)(null), Oi = (0, ei.useRef)(null), ti = (0, ei.useRef)(null), Ti = (0, ei.useRef)(null), qi = (0, Ni.p)(ui.shown.sets), gi = (0, ei.useMemo)((() => (0, Di.o)(ui, qi)), [ui, qi]), ri = gi.map((ii => ii.scope)).join(), ki = void 0 === ui.otherPlayer || null !== Ui.saveShowcase, ni = function(ii, ui) {
        const [Ui, Ri] = (0, ei.useState)(null), Wi = ui && !1 !== Ui, {
          cabinet: mi,
          column: li,
          showcase: Gi,
          shelves: Ii
        } = ii;
        (0, ei.useLayoutEffect)((() => {
          const ii = mi.current,
            ui = li.current,
            Ui = Gi.current;
          if (null === ii || null === ui || null === Ui) return;
          const ei = () => {
            const ei = window.matchMedia(Nu).matches ? ii.clientHeight * yu : 0;
            Ri(ui.clientHeight - ei - ou(ui, Ui) >= Ku)
          };
          ei();
          const Wi = new ResizeObserver(ei);
          return Wi.observe(ui), Wi.observe(Ui), () => {
            Wi.disconnect()
          }
        }), [mi, li, Gi, Wi]);
        const vi = (0, ei.useRef)(null);
        return (0, ei.useLayoutEffect)((() => {
          if (null === Ui) return;
          const ii = vi.current;
          if (vi.current = Wi, !1 !== ii || !Wi) return;
          const ui = li.current,
            ei = Gi.current,
            Ri = Ii.current,
            mi = null === Ri || void 0 === Ri ? void 0 : Ri.querySelector(".AchievementCabinetBadge.Picked");
          if (ui && ei && Ri && mi) {
            const ii = mi.getBoundingClientRect(),
              Ui = Ri.getBoundingClientRect().top - ii.top;
            Ui > 0 && Ui < ou(ui, ei) + ii.height && (Ri.scrollTop -= Ui)
          }
        }), [li, Gi, Ii, Wi, Ui]), Wi
      }({
        cabinet: ti,
        column: si,
        showcase: Oi,
        shelves: Yi
      }, ki && ui.showcase.length > 0), Vi = (0, ei.useMemo)((() => (0, Ni.e)(ui, qi)), [ui, qi]), {
        after: Hi
      } = (0, Si.e)(Yi, "y", `${ri}|${ni}|${Vi.length>0}`), {
        saveShowcase: Ei
      } = Ui, Ki = (0, yi.e)(), ci = fu(ui.showcase, Ei && !Ki ? ii => {
        Ei(ii).catch((ii => {
          console.warn("Couldn't save the achievement showcase", ii)
        }))
      } : null, Yi), Fi = (0, ei.useMemo)((() => gi.map((ii => ({
        set: ii,
        badges: (0, Di.z)(ui, ii, qi),
        summary: (0, Li.A)(ui, ii, qi),
        retiresAtMs: (0, Ni.l)(ii)
      })))), [ui, gi, qi]), ai = (0, ei.useMemo)((() => [...Fi, ...Vi].flatMap((ii => ii.badges))), [Fi, Vi]), [Ai] = (0, ei.useState)((() => null !== Wi && (0, Di.i)(ai, Wi) ? Wi : null)), [Mi, bi] = (0, ei.useState)((() => {
        const ii = null === Ai ? null : (0, Di.i)(ai, Ai);
        return null === Ai || null === ii || ii.face.key === Ai ? null : {
          badgeKey: ii.key,
          tierKey: Ai
        }
      })), [Ji, wi] = (0, ei.useState)(null !== Ai), [Bi, Uu] = (0, ei.useState)((() => ({
        withRecord: ui.hasRecord,
        key: null !== Ai && void 0 !== Ai ? Ai : (0, Di.w)(ui, Fi[0].badges)
      })));
      !Bi.withRecord && ui.hasRecord && Uu({
        withRecord: !0,
        key: null !== Ai && void 0 !== Ai ? Ai : (0, Di.w)(ui, Fi[0].badges)
      }), (0, ei.useEffect)((() => {
        if (null === Ai) return;
        const ii = requestAnimationFrame((() => {
          var ii;
          const ui = null === (ii = Yi.current) || void 0 === ii ? void 0 : ii.querySelector(".AchievementCabinetBadge.Picked");
          null === ui || void 0 === ui || ui.scrollIntoView({
            block: window.matchMedia(Nu).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ii)
        }
      }), []);
      const Ru = Pu(Yi, di, Nu),
        mu = Ru.release,
        lu = null !== Qi && void 0 !== Qi ? Qi : Bi.key,
        Gu = null === lu ? null : (0, Di.i)(ai, lu),
        Iu = (0, ei.useCallback)(((ii, ui) => {
          mu(), zi(ii), bi(null), wi(!0), null !== ui && window.matchMedia(Nu).matches && requestAnimationFrame((() => {
            ui.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [mu]),
        vu = Fi.map((ii => {
          let {
            set: ui,
            summary: Ui
          } = ii;
          return {
            value: ui.scope,
            icon: Ui.mastered ? "crown" : ui.scope === li.mb ? "user" : "gamepad",
            label: (0, oi.B)(Xi, ui.scope)
          }
        }));
      (0, Wu.h)(ui).length > 0 && vu.push({
        value: cu,
        icon: "hammer",
        label: Xi("achievements:creatorGames")
      });
      const Su = (0, Pi.b)({
          pages: vu.map((ii => ii.value)),
          bodyRef: Yi,
          innerRef: di,
          tabsRef: Ti,
          mountedCount: vu.length,
          lastMounted: null
        }),
        Du = ii => {
          if (ii !== cu) {
            var ui, Ui;
            const ei = Fi.find((ui => ui.set.scope === ii)).badges,
              Ri = null !== (ui = (0, Di.s)(ei)) && void 0 !== ui ? ui : null === (Ui = ei[0]) || void 0 === Ui ? void 0 : Ui.key;
            Ri && (zi(Ri), bi(null))
          }
          mu(), (0, Ri.flushSync)((() => {
            wi(!1)
          })), Su.jumpTo(ii)
        },
        Zu = ki && (0, ji.jsxs)("div", {
          ...ci.row(),
          ref: Oi,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Gi.e
          }, ((ii, Ui) => {
            const ei = Ui < ui.showcase.length ? (0, Li.k)(ui, ui.showcase[Ui]) : null,
              Ri = ci.slot(Ui, null !== ei),
              Wi = {
                ...Ri.props,
                className: mi()("AchievementCabinetShowcaseSlot", {
                  Dragged: Ri.dragged,
                  DropTarget: Ri.target,
                  DropOver: Ri.over
                })
              };
            return ei ? (0, ji.jsx)("button", {
              ...Wi,
              type: "button",
              onClick: ii => {
                Iu(ei.key, ni ? null : ii.currentTarget)
              },
              children: (0, ji.jsx)(fi.c, {
                scope: ei.scope,
                id: ei.id,
                locked: !1
              })
            }, Ui) : (0, ji.jsx)("span", {
              ...Wi
            }, Ui)
          })), (0, ji.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Xi("achievements:showcaseLabel")
          })]
        });
      return (0, ji.jsxs)("div", {
        ref: ti,
        className: mi()("AchievementCabinetView", {
          SheetOpen: Ji && null !== Gu
        }),
        children: [!Zi && (0, ji.jsx)(eu, {
          tabs: vu,
          onPick: Du
        }), (0, ji.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, ji.jsxs)("div", {
            ...ci.off(),
            ref: si,
            className: "AchievementCabinetShelvesColumn",
            children: [ni && Zu, (0, ji.jsx)("div", {
              ...Su.scrollerProps,
              onScroll: () => {
                Ru.onShelvesScroll(), Su.scrollerProps.onScroll()
              },
              ref: Yi,
              className: mi()("AchievementCabinetShelves", {
                MoreBelow: Hi
              }),
              children: (0, ji.jsxs)("div", {
                ref: di,
                className: "AchievementCabinetShelvesInner",
                children: [Zi && (0, ji.jsx)(vi.d, {
                  tabs: vu,
                  value: Su.lit,
                  ariaLabel: Xi("achievements:tab"),
                  reselectable: !0,
                  onChange: Du,
                  rowRef: Ti
                }), !ni && Zu, Fi.map((ii => {
                  let {
                    set: ei,
                    badges: Ri,
                    summary: Wi,
                    retiresAtMs: mi
                  } = ii;
                  return (0, ji.jsx)(Ci, {
                    snapshot: ui,
                    set: ei,
                    badges: Ri,
                    summary: Wi,
                    retiresAtMs: mi,
                    nowMs: qi,
                    rarities: Ui.rarities,
                    picked: Gu,
                    onPick: Iu,
                    dragProps: ci.shelfBadge,
                    sectionRef: Su.sectionRef(ei.scope)
                  }, ei.scope)
                })), Vi.length > 0 && (0, ji.jsx)(iu, {
                  groups: Vi,
                  rarities: Ui.rarities,
                  picked: Gu,
                  onPick: Iu,
                  dragProps: ci.shelfBadge
                }), (0, ji.jsx)("div", {
                  ref: Su.sectionRef(cu),
                  children: (0, ji.jsx)(uu.c, {
                    snapshot: ui
                  })
                }), (0, ji.jsx)("div", {
                  ref: Ru.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), Gu && (0, ji.jsx)(xi, {
            badge: Gu,
            snapshot: ui,
            context: Ui,
            shownKey: (null === Mi || void 0 === Mi ? void 0 : Mi.badgeKey) === Gu.key ? Mi.tierKey : null,
            onShowTier: ii => {
              bi({
                badgeKey: Gu.key,
                tierKey: ii
              })
            },
            onClose: () => {
              Ru.closing(), wi(!1)
            },
            nowMs: qi
          }, Gu.key)]
        })]
      })
    }
  },
  44496: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si,
      e: () => vi,
      f: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1470),
      Wi = Ui(1939),
      mi = Ui(44423),
      li = Ui(42056),
      Gi = Ui(1366);

    function Ii(ii) {
      const [ui, Ui] = (0, ei.useState)(null), [Ri, Wi] = (0, ei.useState)(null);
      return {
        claiming: ui === ii,
        failed: Ri === ii,
        send: ui => {
          Ui(ii), Wi(null), ui().catch((ui => {
            console.warn("Couldn't claim achievements", ui), Wi(ii)
          })).finally((() => {
            Ui((ui => ui === ii ? null : ui))
          }))
        }
      }
    }

    function vi(ii) {
      let {
        badge: ui,
        claims: Ui,
        className: ei,
        failedClassName: vi
      } = ii;
      const {
        t: Si,
        selectedLanguage: Pi
      } = (0, Ri.H)(), Di = Ii(ui.key), Zi = (0, mi.l)(ui);
      return Zi ? Zi.here ? (0, Gi.jsxs)(Gi.Fragment, {
        children: [(0, Gi.jsx)(Wi.j, {
          className: ei,
          disabled: Di.claiming,
          onClick: () => {
            Di.send((() => Ui.claim(Zi.keys)))
          },
          children: [Si("achievements:claim"), ...(0, li.O)(Si, Pi.code, Zi.xp, Zi.rewards)].join(" \xb7 ")
        }), Di.failed && (0, Gi.jsx)("span", {
          className: vi,
          children: Si("achievements:claimFailed")
        })]
      }) : (0, Gi.jsx)(Wi.j, {
        className: ei,
        disabled: !0,
        children: Si("achievements:claimIn", {
          game: (0, li.B)(Si, ui.face.scope)
        })
      }) : null
    }

    function Si(ii) {
      let {
        snapshot: ui,
        claims: Ui,
        className: ei,
        failedClassName: mi
      } = ii;
      const {
        t: li,
        selectedLanguage: vi
      } = (0, Ri.H)(), Si = Ii("all"), Pi = ui.claimable.length;
      return 0 === Pi ? null : (0, Gi.jsxs)(Gi.Fragment, {
        children: [(0, Gi.jsx)(Wi.j, {
          className: ei,
          disabled: Si.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Pi)
          },
          onClick: () => {
            Si.send(Ui.claimAll)
          },
          children: li("achievements:claimAll", {
            count: Pi.toLocaleString(vi.code)
          })
        }), Si.failed && (0, Gi.jsx)("span", {
          className: mi,
          children: li("achievements:claimFailed")
        })]
      })
    }
  },
  44513: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Xi,
      e: () => Di
    });
    Ui(44408);
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1557),
      Gi = Ui(42034),
      Ii = Ui(44399),
      vi = Ui(42056),
      Si = Ui(44517),
      Pi = Ui(1366);

    function Di() {
      const {
        t: ii
      } = (0, mi.H)();
      return (0, Pi.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ii("achievements:unverifiedHint"),
        children: ii("achievements:unverified")
      })
    }

    function Zi(ii) {
      let {
        snapshot: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, mi.H)(), Ri = ei.code, li = (0, Si.h)(ui);
      return (0, Pi.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Pi.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === li.length ? Ui("achievements:creatorGamesEmpty") : Ui((0, vi._)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), li.map((ii => (0, Pi.jsxs)("section", {
          className: Wi()("AchievementCreatorGame", {
            Current: ii.current
          }),
          children: [(0, Pi.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Pi.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ii.name
            }), (0, Pi.jsx)(Di, {}), (0, Pi.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ii.total ? Ui("achievements:creatorUnlockedCount", {
                count: ii.unlocked.toLocaleString(Ri)
              }) : Ui("achievements:unlockedCount", {
                unlocked: ii.unlocked.toLocaleString(Ri),
                total: ii.total.toLocaleString(Ri)
              })
            })]
          }), ii.achievements.map((ii => (0, Pi.jsx)(Qi, {
            view: ii
          }, ii.key)))]
        }, ii.scope)))]
      })
    }
    const Xi = (0, ei.memo)((function(ii) {
      let {
        snapshot: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)();
      return 0 === (0, Si.h)(ui).length ? null : (0, Pi.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Pi.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Ui("achievements:creatorGames")
        }), (0, Pi.jsx)(Zi, {
          snapshot: ui
        })]
      })
    }));

    function Qi(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, mi.H)(), Ri = null === ui.unlockedAt;
      return (0, Pi.jsxs)(li.e, {
        level: 2,
        surface: Ri ? "panel" : "card",
        className: Wi()("AchievementRow", {
          Locked: Ri
        }),
        children: [(0, Pi.jsx)(Gi.c, {
          className: "AchievementRowIcon",
          scope: ui.scope,
          id: ui.id,
          locked: Ri
        }), (0, Pi.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Pi.jsx)("span", {
            className: "AchievementRowTitle",
            children: ui.title
          }), (0, Pi.jsx)("span", {
            className: "AchievementRowDescription",
            children: ui.description
          }), (0, Pi.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ui.progress && (0, Pi.jsx)(Ii.d, {
              value: ui.progress.value,
              target: ui.progress.target
            }), null !== ui.unlockedAt && (0, Pi.jsx)("span", {
              children: Ui("achievements:unlockedOn", {
                date: (0, vi.e)(ei.code, ui.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44448: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(41650),
      mi = Ui(1470),
      li = Ui(1845),
      Gi = Ui(42056),
      Ii = Ui(1366);

    function vi(ii) {
      let {
        level: ui,
        totalXp: Ui,
        wide: ei = !1
      } = ii;
      const {
        t: vi,
        selectedLanguage: Si
      } = (0, mi.H)();
      if (!Wi.b) return null;
      const Pi = Si.code,
        Di = (0, Gi.Z)(vi, Pi, ui);
      let Zi;
      return ei ? Zi = Di : void 0 !== Ui && (Zi = vi("achievements:xp", {
        xp: Ui.toLocaleString(Pi)
      })), (0, Ii.jsxs)("div", {
        className: Ri()("AchievementLevelChip", {
          Wide: ei
        }),
        title: Di,
        children: [(0, Ii.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Wi.i)(ui.level)
          },
          children: [(0, Ii.jsx)(li.e, {
            name: "trophy"
          }), vi("achievements:accountLevel", {
            level: ui.level.toLocaleString(Pi)
          })]
        }), (ei || void 0 !== Zi) && (0, Ii.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [ei && (0, Ii.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Ii.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * ui.xpIntoLevel / ui.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Zi && (0, Ii.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Zi
          })]
        })]
      })
    }
  },
  44454: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    const ei = 64;
    var Ri = Ui(1996),
      Wi = Ui(1399),
      mi = Ui(5476),
      li = Ui(42068);
    async function Gi(ii) {
      const ui = await Wi.userContextManager.getCurrentUserContext(),
        Ui = [];
      try {
        for (let Wi = 0; Wi < ii.length; Wi += ei) {
          const li = {
              achKeys: ii.slice(Wi, Wi + ei)
            },
            Gi = await Ri.d.makeSocialApiRequest("/social/claim-achievements", ui, li, {
              retries: 0
            });
          if (Ui.push(...Gi.achClaimed), Gi.achPass) {
            const {
              achPassSeasonId: ii,
              achPassXp: Ui,
              achPassGainedXp: ei
            } = Gi.achPass;
            mi.b.noteClaimedXp(ui, ii, Ui, ei)
          }
        }
      } finally {
        (0, li.invalidatePlayerAchievements)()
      }
      return Ui
    }
  },
  44472: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      e: () => vi
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(1399),
      mi = Ui(42068);
    let li = 0;
    const Gi = new Set;

    function Ii(ii) {
      li = ii;
      for (const ui of Gi) ui()
    }

    function vi() {
      const [ii, ui] = (0, ei.useState)(li > 0);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          ui(li > 0)
        };
        return ii(), Gi.add(ii), () => {
          Gi.delete(ii)
        }
      }), []), ii
    }
    async function Si(ii) {
      Ii(li + 1);
      try {
        const ui = {
            achKeys: [...ii]
          },
          Ui = await Ri.d.makeSocialApiRequest("/social/set-achievement-showcase", await Wi.userContextManager.getCurrentUserContext(), ui, {
            retries: 0
          });
        return (0, mi.invalidatePlayerAchievements)(), Ui.achShowcase
      } finally {
        Ii(li - 1)
      }
    }
  },
  44517: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      h: () => Wi
    });
    var ei = Ui(4724);

    function Ri(ii, ui) {
      let Ui = 0;
      for (const Wi in ii.unlocks) {
        var Ri;
        (null === (Ri = (0, ei.k)(Wi)) || void 0 === Ri ? void 0 : Ri.scope) === ui && Ui++
      }
      return Ui
    }

    function Wi(ii) {
      const {
        creatorSet: ui
      } = ii, Ui = [];
      if (ui) {
        const {
          scope: Wi,
          name: mi
        } = ui.game, li = ui.achievements.map((ui => {
          const Ui = (0, ei.c)(Wi, ui.id),
            Ri = Object.hasOwn(ii.unlocks, Ui) ? ii.unlocks[Ui] : null,
            mi = Object.hasOwn(ii.counters, Ui) ? ii.counters[Ui] : 0;
          return {
            key: Ui,
            scope: Wi,
            id: ui.id,
            title: ui.title,
            description: ui.description,
            unlockedAt: Ri,
            progress: null === Ri && void 0 !== ui.target ? {
              value: Math.min(mi, ui.target),
              target: ui.target
            } : null
          }
        }));
        Ui.push({
          scope: Wi,
          name: mi,
          current: !0,
          unlocked: Ri(ii, Wi),
          total: li.length,
          achievements: [...li.filter((ii => null !== ii.unlockedAt)), ...li.filter((ii => null === ii.unlockedAt))]
        })
      }
      for (const ei of ii.creatorGames) ei.scope !== (null === ui || void 0 === ui ? void 0 : ui.game.scope) && Ui.push({
        scope: ei.scope,
        name: ei.name,
        current: !1,
        unlocked: Ri(ii, ei.scope),
        total: null,
        achievements: []
      });
      return Ui
    }

    function mi(ii, ui) {
      const Ui = (0, ei.k)(ui);
      if (!Ui || !(0, ei.g)(Ui.scope)) return null;
      const [Ri] = Wi(ii), mi = null !== Ri && void 0 !== Ri && Ri.current && Ri.scope === Ui.scope ? Ri.achievements.find((ii => ii.key === ui)) : void 0;
      return mi ? {
        ...mi,
        gameName: Ri.name
      } : null
    }
  },
  44505: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      f: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(1397);
    const mi = 6e4;
    let li = null;

    function Gi() {
      const {
        userContext: ii,
        isUserContextUpdating: ui
      } = (0, Wi.d)(), [Ui, Gi] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        if (ui) return;
        let Ui = !0;
        return Gi(null),
          function(ii, ui) {
            var Ui;
            if ((null === (Ui = li) || void 0 === Ui ? void 0 : Ui.userContext) === ii && ui - li.requestedAtMs < mi) return li.response;
            const ei = Ri.d.makeSocialApiRequest("/social/get-friends-achievements", ii, {}),
              Wi = {
                userContext: ii,
                response: ei,
                requestedAtMs: ui
              };
            return li = Wi, ei.catch((() => {
              li === Wi && (li = null)
            })), ei
          }(ii, Date.now()).then((ii => {
            Ui && null !== ii.achHeld && Gi(ii)
          })).catch((ii => {
            console.error("Failed to load friends' achievements", ii)
          })), () => {
            Ui = !1
          }
      }), [ui, ii]), Ui
    }
    let Ii = null;

    function vi(ii, ui) {
      if (Ii) return Ii(ui);
      const Ui = {
        achKey: ui
      };
      return Ri.d.makeSocialApiRequest("/social/get-achievement-friends", ii, Ui).then((ii => ii.achFriends))
    }
  },
  44463: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      c: () => Si,
      e: () => Pi
    });
    var ei = Ui(80),
      Ri = Ui(42039),
      Wi = Ui(44350),
      mi = Ui(44454),
      li = Ui(44472),
      Gi = Ui(44425),
      Ii = Ui(44481);
    const vi = {
        saveShowcase: li.d,
        claim: mi.c
      },
      Si = {
        achAll: !0
      };

    function Pi(ii, ui) {
      const [Ui, mi] = (0, ei.useState)(null), li = (0, ei.useRef)(ii);
      (0, ei.useEffect)((() => {
        li.current = ii
      }), [ii]);
      const vi = (0, Ii.d)(),
        Si = (0, ei.useMemo)((() => {
          var ui;
          if (null === ii || void 0 === ii || !ii.achView || !ii.achAll) return null;
          const ei = (null === Ui || void 0 === Ui ? void 0 : Ui.over) === ii ? Ui : null,
            mi = null === (ui = ii.achOwnClaimable) || void 0 === ui ? void 0 : ui.filter((ii => !(null !== ei && void 0 !== ei && ei.claimed.includes(ii))));
          let li;
          if (mi && ii.achOwnAll) li = function(ii, ui, Ui, ei) {
            var mi;
            const li = {
              ...ui.achClaims
            };
            for (const Ri of Object.keys(ui.achUnlocks)) Object.hasOwn(li, Ri) || Ui.includes(Ri) || (li[Ri] = 0);
            return (0, Wi.e)({
              hasRecord: (null !== (mi = ii.achView.achXp) && void 0 !== mi ? mi : 0) > 0 || Object.keys(ui.achUnlocks).length > 0,
              releasedScopes: ii.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: ui.achUnlocks,
              claims: li,
              counters: ui.achCounters,
              showcase: ii.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, Ri.g, ei)
          }(ii, ii.achOwnAll, mi, vi);
          else {
            const ui = (0, Gi.d)(ii.achView, ii.achAll, ii.achReleasedScopes);
            li = mi ? function(ii, ui, Ui) {
              const ei = {
                ...ii.claims
              };
              for (const Ri of ui) delete ei[Ri];
              const Wi = ui.filter((ii => Ri.g.givesClaimAt(ii, Ui))),
                mi = Wi.filter((ii => Ri.g.isClaimableIn(ii, [])));
              return {
                ...ii,
                hasRecord: ii.xp > 0 || Object.keys(ii.unlocks).length > 0,
                claims: ei,
                unclaimed: Wi,
                claimable: mi
              }
            }(ui, mi, vi) : ui
          }
          return null !== ei && void 0 !== ei && ei.showcase ? {
            ...li,
            showcase: ei.showcase
          } : li
        }), [ii, Ui, vi]);
      if (!ui) return {
        snapshot: Si,
        saveShowcase: null,
        claims: null
      };
      const Pi = ii => {
          const ui = li.current;
          ui && mi((Ui => ii((null === Ui || void 0 === Ui ? void 0 : Ui.over) === ui ? Ui : {
            over: ui,
            showcase: null,
            claimed: []
          })))
        },
        Di = async ii => {
          if (ii.length > 0) {
            const Ui = await ui.claim(ii);
            Pi((ii => ({
              ...ii,
              claimed: [...ii.claimed, ...Ui]
            })))
          }
        };
      return {
        snapshot: Si,
        saveShowcase: async ii => {
          const Ui = await ui.saveShowcase(ii);
          Pi((ii => ({
            ...ii,
            showcase: Ui
          })))
        },
        claims: {
          claim: Di,
          claimAll: () => {
            var ii;
            return Di(null !== (ii = null === Si || void 0 === Si ? void 0 : Si.claimable) && void 0 !== ii ? ii : [])
          }
        }
      }
    }
  },
  44481: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(80),
      Ri = Ui(44394),
      Wi = Ui(5450);

    function mi() {
      const [ii, ui] = (0, ei.useState)(Wi.z);
      return (0, ei.useEffect)((() => (0, Ri.d)((() => {
        ui((0, Wi.z)())
      }))), []), ii
    }
  },
  44491: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii) {
      let {
        pages: ui,
        bodyRef: Ui,
        innerRef: Ri,
        tabsRef: Wi,
        mountedCount: mi,
        lastMounted: li,
        placeFocused: Gi
      } = ii;
      const Ii = (0, ei.useRef)(new Map),
        [vi, Si] = (0, ei.useState)(null),
        Pi = (0, ei.useRef)(vi),
        Di = (0, ei.useRef)(0),
        [Zi, Xi] = (0, ei.useState)(ui[0]),
        Qi = null !== vi && void 0 !== vi ? vi : ui.includes(Zi) ? Zi : ui[0],
        zi = (0, ei.useRef)(Gi);
      zi.current = Gi;
      const Yi = ii => {
          Pi.current = ii, Si(ii)
        },
        di = ii => {
          var ui;
          const ei = Ui.current,
            Ri = Ii.current.get(ii);
          void 0 !== Ri && (!0 !== (null === (ui = zi.current) || void 0 === ui ? void 0 : ui.call(zi, Ri)) && (null === Ri.previousElementSibling ? ei.scrollTop = 0 : Ri.scrollIntoView({
            block: "start"
          })), Di.current = ei.scrollTop)
        },
        si = () => {
          null !== Pi.current && di(Pi.current)
        },
        Oi = () => {
          const ii = Ui.current,
            ei = ii.getBoundingClientRect().top,
            Ri = ui.map((ii => {
              var ui, Ui;
              return (null !== (ui = null === (Ui = Ii.current.get(ii)) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect().top) && void 0 !== ui ? ui : 1 / 0) - ei
            })),
            Wi = null === li && ii.scrollTop + ii.clientHeight >= ii.scrollHeight - 1;
          Xi(ui[function(ii, ui) {
            if (ui) return ii.length - 1;
            const Ui = ii.findLastIndex((ii => ii <= 1));
            return Math.max(0, Ui)
          }(Ri, Wi)])
        },
        ti = () => {
          null !== Pi.current && (Yi(null), Oi())
        };
      (0, ei.useLayoutEffect)((() => {
        null === Pi.current || ui.includes(Pi.current) || ti()
      })), (0, ei.useLayoutEffect)((() => {
        const ii = Pi.current;
        null !== ii && (null === li || ui.indexOf(li) < ui.indexOf(ii)) && di(ii)
      }), [mi]), (0, ei.useEffect)((() => {
        const ii = new ResizeObserver(si);
        return ii.observe(Ui.current), ii.observe(Ri.current), () => {
          ii.disconnect()
        }
      }), []);
      const Ti = (0, ei.useRef)(new Map);
      return {
        lit: Qi,
        held: vi,
        jumpTo: ii => {
          Yi(ii), di(ii)
        },
        placeHeld: si,
        sectionRef: ii => {
          let ui = Ti.current.get(ii);
          return void 0 === ui && (ui = ui => {
            ui ? Ii.current.set(ii, ui) : Ii.current.delete(ii)
          }, Ti.current.set(ii, ui)), ui
        },
        scrollerProps: {
          onScroll: () => {
            null === Pi.current ? Oi() : Math.abs(Ui.current.scrollTop - Di.current) > 1 && ti()
          },
          onClick: ii => {
            var ui;
            null !== (ui = Wi.current) && void 0 !== ui && ui.contains(ii.target) || ti()
          },
          onFocus: ii => {
            var ui;
            const Ui = null === Pi.current ? null : Ii.current.get(Pi.current);
            !Ui || Ui.contains(ii.target) || null !== (ui = Wi.current) && void 0 !== ui && ui.contains(ii.target) || ti()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);